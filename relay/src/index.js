/* Backup route for Sofa games.
   Phones normally talk straight to the TV. Some Wi-Fi networks block that, so those phones talk through this instead.
   One room per party. Nothing is stored: messages are passed on and forgotten. */
import { DurableObject } from 'cloudflare:workers';

const MAX_GUESTS = 24, MAX_BYTES = 65536;
const say = (ws, o) => { try { ws.send(typeof o == 'string' ? o : JSON.stringify(o)) } catch (e) {} };

export class Room extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    /* keep-alive pings are answered without waking the room, so they cost nothing */
    ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair('ping', 'pong'));
  }
  host(not) { return this.ctx.getWebSockets('host').find(w => w != not && w.readyState == 1) }
  guests() { return this.ctx.getWebSockets('guest').filter(w => w.readyState == 1) }
  async fetch(req) {
    const u = new URL(req.url), [client, server] = Object.values(new WebSocketPair());
    if (u.searchParams.get('role') == 'host') {
      const key = String(u.searchParams.get('key') || '').slice(0, 40), old = this.host();
      /* only the screen that opened the party can take it back */
      if (old && old.deserializeAttachment().key != key) return new Response('That party is already open', { status: 409 });
      this.ctx.acceptWebSocket(server, ['host']);
      server.serializeAttachment({ host: 1, key });
      if (old) old.close(4000, 'replaced');
      for (const g of this.guests()) { say(server, { o: g.deserializeAttachment().id }); say(g, { h: 1 }) }
    } else {
      const id = String(u.searchParams.get('id') || '').replace(/[^\w-]/g, '').slice(0, 40);
      if (!id) return new Response('Missing id', { status: 400 });
      const same = this.ctx.getWebSockets('i:' + id);
      if (!same.length && this.guests().length >= MAX_GUESTS) return new Response('Party is full', { status: 429 });
      this.ctx.acceptWebSocket(server, ['guest', 'i:' + id]);
      server.serializeAttachment({ id });
      for (const w of same) w.close(4000, 'replaced');
      const h = this.host();
      if (h) say(h, { o: id });
      say(server, { h: h ? 1 : 0 });
    }
    return new Response(null, { status: 101, webSocket: client });
  }
  webSocketMessage(ws, msg) {
    if (typeof msg != 'string' || msg.length > MAX_BYTES) return;
    const me = ws.deserializeAttachment();
    if (!me.host) { const h = this.host(); if (h) say(h, `{"f":${JSON.stringify(me.id)},"m":${msg}}`); return }
    let d; try { d = JSON.parse(msg) } catch (e) { return }
    if (d.to) { const g = this.ctx.getWebSockets('i:' + d.to).find(w => w.readyState == 1); if (g) d.x ? g.close(4001, 'left') : say(g, { m: d.m }) }
    else for (const g of this.guests()) say(g, msg);
  }
  webSocketClose(ws) { this.left(ws) }
  webSocketError(ws) { this.left(ws) }
  left(ws) {
    const me = ws.deserializeAttachment(); try { ws.close() } catch (e) {}
    if (me.host) { if (!this.host(ws)) for (const g of this.guests()) say(g, { h: 0 }) }
    else if (!this.ctx.getWebSockets('i:' + me.id).some(w => w != ws && w.readyState == 1)) { const h = this.host(); if (h) say(h, { x: me.id }) }
  }
}

const page = (body, type) => new Response(body, { headers: { 'Content-Type': type + '; charset=utf-8', 'Access-Control-Allow-Origin': '*' } });

export default {
  async fetch(req, env) {
    const u = new URL(req.url), room = u.pathname.slice(1), ok = (env.ALLOW || '').split(',').map(s => s.trim()).filter(Boolean);
    if (req.headers.get('Upgrade') == 'websocket') {
      /* only our own website may use it, so nobody else can use up the free allowance */
      const from = req.headers.get('Origin') || '';
      if (ok.length && !ok.includes(from)) return new Response('Not allowed', { status: 403 });
      if (!/^sofa-(show|race)-[A-Z]{4}$/.test(room)) return new Response('No such party', { status: 404 });
      return env.ROOM.get(env.ROOM.idFromName(room)).fetch(req);
    }
    /* for testing: the real game inside a frame, joining only through this relay. Open /sofa-phone#ABCD */
    if (room == 'sofa-phone' && env.SITE) return page(`<!DOCTYPE html><title>Test phone</title><body style="margin:0"><script>document.body.innerHTML='<iframe style="border:0;width:100vw;height:100vh" src="${env.SITE}/showdown/?relay#'+location.hash.replace(/[^A-Za-z]/g,'')+'"></iframe>'</script>`, 'text/html');
    if (room.startsWith('sofa-') || !env.SITE) return page('Sofa games relay is running.', 'text/plain');
    /* this address briefly held a copy of the game: clear what that copy saved, then send everyone to the real one */
    if (room == 'sw.js') return page("self.addEventListener('install',()=>self.skipWaiting());self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.map(n=>caches.delete(n)))).then(()=>self.registration.unregister()).then(()=>self.clients.matchAll()).then(c=>c.forEach(w=>w.navigate(w.url)))));", 'text/javascript');
    return Response.redirect(env.SITE + u.pathname + u.search, 302);
  }
};
