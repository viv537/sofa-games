var _a;
{
  let liveUI2 = function() {
    {
      const t = $("[data-a=twist]");
      if (t) {
        t.style.display = noTwist() ? "" : "none";
        const l2 = barred ? "Twist is blocked on this phone. Use the thumb wheel" : "Tap to switch on twist steering";
        if (t.textContent != l2) t.textContent = l2;
      }
    }
    if (busy || follow()) return;
    const i = invite();
    if (i && i.p.race != left && (scr == "tv" || S.tv && scr == "results" && !(R.pl && R.pl[R.ix + 1]))) {
      go(i.r, false);
      return;
    }
    if (i && i.p.race != left && window.PARTY && S.name && (scr == "home" || scr == "crew" || scr == "results" && !(R.pl && R.pl[R.ix + 1] && !R.solo) || scr == "setup" || scr == "code" || (scr == "me" || scr == "ctl") && !typing() && i.r.start - Date.now() < 7e3) && (PARTY.joined || nt())) {
      go(i.r, true);
      return;
    }
    const jn = $("#jn"), mb = $("[data-a=mv]");
    if (mb && scr == "home") mb.style.display = noTV() || !PARTY.linked() || i && racing(i.p.race) ? "none" : "";
    {
      const q = $("[data-a=racego]");
      if (q) q.style.display = i && racing(i.p.race) || !PARTY.linked() ? "none" : "";
    }
    if (jn) {
      const h = PARTY.linked() && i && racing(i.p.race) ? "<b>The race is on.</b> Tap Join to get back in." : PARTY.linked() ? `<b>You're in${S.name ? ", " + esc(S.name) : ""}!</b> The race starts by itself. Keep this screen open.` : `<b>${PARTY.why() == "full" ? "This party is full" : PARTY.why() == "net" ? "Turn off Wi-Fi on this phone" : PARTY.why() == "off" ? "No internet on this phone" : PARTY.why() == "tv" ? "Waiting for the race screen" : "Connecting…"}</b><br>${PARTY.why() == "full" ? "20 phones is the most it can take. You'll join by yourself if someone leaves." : PARTY.why() == "net" ? "This Wi-Fi is blocking the game. Mobile data will work. Turn Wi-Fi off, then come back here and you'll join by yourself." : PARTY.why() == "off" ? "Turn on Wi-Fi or mobile data. You'll join by yourself." : PARTY.why() == "tv" ? "Check the game is still open on the screen you scanned. You will join by yourself." : "One moment."}`;
      if (jn.dataset.h != h) {
        jn.dataset.h = h;
        jn.innerHTML = h;
      }
    }
    const e = $("#live");
    if (!e) return;
    const l = racers(), k = [scr, !!room, l.map((p) => p.n + p.av), i && i.p.race + " " + i.late].join();
    if (e.dataset.k == k) return;
    e.dataset.k = k;
    const chips = l.map((p) => `<span class="chip"><i style="background:${COL[p.av]}"></i>${esc(p.n)}</span>`).join("");
    e.innerHTML = (i && scr == "tv" ? `<button class="hot" style="width:100%" data-a="joinlive">Watch the race</button>` : i ? `<button class="hot" style="width:100%" data-a="joinlive">${i.late ? `Join the ${i.r.mode > 4 ? "cup" : "race"} in progress` : `${esc(i.p.n)} is starting ${i.r.mode > 4 ? `the ${plan(i.r.mode).length}-race cup` : TR[i.r.mode].n}. Join!`}</button>` : "") + (scr == "results" ? "" : `<p class="note">${room ? scr == "crew" ? l.length ? `${l.length + 1} drivers in, counting you` : "Just you so far. Friends appear here as they join." : l.length ? scr == "tv" ? `<b>${l.length} in</b>` : "Racing with you:" : scr == "tv" ? "Nobody in yet. Names appear here." : "Other drivers appear here when they join." : "No live link here, so you will race computer rivals. With a race code, everyone starts together on the same track."}</p>${chips ? `<div class="row">${chips}</div>` : ""}`);
  }, trim2 = function(e) {
    if (!(R.watch || R.me.fin) || performance.now() - R.b0 < 12e3 || e < 20 || cut(R.code)[R.ix]) return;
    const f = [...peers.values()].filter(same).map((p) => p.f);
    if (R.me) f.push(R.me.fin);
    for (const x of away()) f.push(0);
    if (!linked()) f.push(0);
    const d = f.filter((x) => x);
    R.wait = null;
    if (!d.length) return;
    const end = Math.min(...d) + 50, l = R.q.lim;
    if (d.length == f.length) {
      if (l - e > 10) cut(R.code)[R.ix] = +(l - e - 7).toFixed(1);
    } else if (e >= end && l - e > 3) cut(R.code)[R.ix] = +(l - e - 1).toFixed(1);
    else R.wait = Math.min(end, l) - e;
  }, begin2 = function(o, me, ix = 0) {
    const pl = plan(o.mode), q = pl[ix];
    if (!o.attract) {
      S.pl[q.ti] = (S.pl[q.ti] || 0) + 1;
      S.track = q.ti;
    }
    world(q.ti);
    R = { ...o, bi: o.bots, pl, ix, q, t: TR[q.ti], laps: q.laps, t0: o.solo || o.attract ? o.start : o.start + off(o.code, pl, ix) * 1e3, b0: performance.now(), last: performance.now(), acc: 0, said: 99, watch: !me };
    const t = R.t, n = NB[o.bots];
    o.attract ? RK = [] : mixRivals((o.code || o.sid) % 1e9, ix, n);
    R.bots = Array.from({ length: n }, (_, b) => ({ id: "b" + b, n: BN[b], av: (b * 3 + 4) % 16, fin: o.attract ? 1e9 : botFin(t, o.lvl, b, n, q.laps), s: 0, x: 0, z: 0, sp: 0 }));
    if (!o.attract && (!S.cup || S.cup.id != (o.code || o.sid) || o.code && S.cup.st != o.start)) S.cup = { id: o.code || o.sid, st: o.start, g: 0, tab: {}, done: [] };
    if (me) {
      R.me = { x: 0, z: 0, y: 0, h: 0, m: 0, v: 0, i: 0, ls: 0, prog: 0, st: 0, yaw: 0, ni: 1, bt: 0, hc: 0, dr: 0, roll: 0, pit: 0, sp: 0, stuck: 0, wr: 0, lp: 1, lat: 0, cu: 0, cb: 0, tw: 0, ts: 0, rk: -99, rx: 0 };
      grid2();
      const m = R.me;
      let bk2 = S.pos && S.pos.st == o.start ? S.pos : null;
      if (!(bk2 && bk2.c == o.code && bk2.ix == ix) && o.code && clock() > 14) {
        const l = [...peers.values()].filter((p) => same(p) && !p.f).map((p) => p.s), mx = Math.max(ahead() * 0.3, 0), q2 = l.filter((s2) => s2 > mx), s = (q2.length ? Math.min(...q2) : ahead() * 0.7) - 10;
        if (s > 20) {
          bk2 = { c: o.code, ix, s };
          setTimeout(() => say("You start with the back markers", 2200), 900);
        }
      }
      if (bk2 && o.code && bk2.c == o.code && bk2.ix == ix && clock() > 2) {
        const a = at(t, bk2.s);
        Object.assign(m, { x: a.x, z: a.z, px: a.x, pz: a.z, y: a.y, py: a.y, h: a.h, ph: a.h, m: a.h, i: a.i, ls: (bk2.s % t.L + t.L) % t.L, prog: bk2.s, lat: 0, lp: Math.max(1, Math.floor(bk2.s / t.L) + 1), fin: bk2.f || 0, v: bk2.f ? 20 : 12 });
        if (bk2.f) R.endAt = performance.now();
      }
      Object.assign(cl, { h: m.h, snap: 1 });
    } else cl.snap = 1;
    R.cs = {};
    thumbV = 0;
    tC = 0;
    ZB = [];
    for (const k in B) B[k] = 0;
    shot = { k: "chase", f: 0, t: 0 };
    hud.hidden = !!o.attract;
    if (!o.attract) hudDraw2();
    size2();
    tx(1);
  }, grid2 = function() {
    const m = R.me, t = R.t, ids = [S.uid, ...[...peers.values()].filter(same).map((p) => p.u)].sort(byGrid), k = R.code && !room ? hsh(S.uid.charCodeAt(0) * 31 + S.uid.charCodeAt(3), S.uid.charCodeAt(5)) * 13 | 0 : ids.indexOf(S.uid), n = R.bots.length, s = -8 - n * 4.6 - 4 - Math.floor(k / 3) * 7, l = (k % 3 - 1) * 4.6, a = at(t, s);
    Object.assign(m, { x: a.x - Math.cos(a.h) * l, z: a.z + Math.sin(a.h) * l, y: a.y, h: a.h, m: a.h, i: a.i, ls: (s % t.L + t.L) % t.L, prog: s, lat: l, v: 0 });
    m.px = m.x;
    m.pz = m.z;
    m.ph = m.h;
    m.py = m.y;
  }, phys2 = function(d) {
    const m = R.me, t = R.t, e = clock(), go2 = e > 0;
    m.px = m.x;
    m.pz = m.z;
    m.ph = m.h + m.yaw;
    m.py = m.y;
    let st = clamp(steerIn(), -1, 1), thr = go2 && (S.auto || B.go || K.ArrowUp || K.KeyW) ? 1 : 0, br = go2 && (B.br || K.ArrowDown || K.KeyS) ? 1 : 0, hb = go2 && (B.dr || K.Space);
    const la = at(t, m.ls + 6 + m.v * 0.42), ang = wrapA(Math.atan2(la.x - m.x, la.z - m.z) - m.h), au = clamp(-ang * 3.4, -1, 1);
    let vl = 99;
    for (let k = 0; k < 20; k++) vl = Math.min(vl, Math.sqrt(t.v[(m.i + k) % t.N] ** 2 * 1.1 + 2 * 22 * k * t.ds));
    if (m.fin) {
      st = au;
      thr = m.v < 24 ? 0.6 : 0;
      br = hb = 0;
    } else if (m.rk > 0) {
      st = au;
      thr = 1;
      br = hb = 0;
    } else {
      const [A, Z, C, D] = HELP[S.hl], w = Math.max(clamp((Math.abs(m.lat) - 1) / 4.5, A, Z) * (hb ? 0.6 : 1), clamp(m.rk + 1.5, 0, 1) * 0.9);
      if (m.rk > -1.2 && m.v > vl) {
        thr = 0;
        br = Math.max(br, 0.8);
      }
      st = clamp(st * (1 - w * C) + au * w * D, -1, 1);
      if (S.hl > 1) {
        vl *= 0.92;
        if (m.v > vl && m.bt <= 0) {
          thr = 0;
          if (m.v > vl * 1.05) br = Math.max(br, 0.7);
        }
      }
    }
    m.st += (st - m.st) * Math.min(1, d * (Math.abs(st) > Math.abs(m.st) ? 10 : 14));
    const al = Math.abs(m.lat), off2 = al > W + 0.9, bo = B.bo || K.ShiftLeft || K.ShiftRight || K.KeyE;
    if (bo && !m.bh && go2 && !m.fin && m.ni > 0 && m.bt < 0.3) {
      m.ni--;
      m.bt = 1.9;
      shake = 0.5;
      beep(190, 0.5);
      beep(380, 0.45, 0.05);
      beep(760, 0.4, 0.12);
      say("Boost!", 700);
    }
    m.bh = bo;
    m.bt = Math.max(0, m.bt - d);
    const ny = m.bt > 0;
    m.ny = ny || m.rk > 0;
    if (ny && !br) thr = 1;
    if (m.rk > 0 && m.rk <= d && m.rx < 3) {
      let k = 0;
      for (let j = 0; j < 16; j++) k = Math.max(k, Math.abs(t.k[(m.i + j) % t.N]));
      if (k > 0.011) {
        m.rk += d;
        m.rx += d;
      }
    }
    m.rk = Math.max(-99, m.rk - d);
    if (e > 6 && !m.fin && !R.solo) {
      const gap = ahead() - m.prog;
      m.cu += (clamp((gap - 35) / (t.L * 0.2), 0, 1) - m.cu) * Math.min(1, d * 0.8);
      if (m.rk > 0) {
        if (gap < t.L * 0.14) m.rk = Math.min(m.rk, 0.9);
      } else if (gap > t.L * 0.28 && m.rk < -15 && e > 16) {
        m.rk = 5;
        m.rx = 0;
        m.bt = 0;
        shake = 0.7;
        beep(140, 0.9);
        beep(280, 0.8, 0.05);
        beep(560, 0.7, 0.12);
        beep(1120, 0.6, 0.22);
        say("ROCKET!", 2200);
      }
      if (m.cu > 0.45 && m.ni < 1 && m.bt <= 0) {
        m.cb += d;
        if (m.cb > 9) {
          m.cb = 0;
          m.ni = 1;
          beep(880, 0.12);
          beep(1320, 0.16, 0.07);
          say("Free boost!", 1100);
        }
      } else m.cb = 0;
    } else m.cu = 0;
    const tw = go2 && !m.fin && !off2 && towed(m);
    m.tw = clamp(m.tw + (tw ? d / 0.55 : -d / 0.4), 0, 1);
    if (m.tw == 1 && !m.ts) {
      m.ts = 1;
      if (performance.now() - tws > 5e3) {
        tws = performance.now();
        say("Slipstream!", 700);
      }
    } else if (m.tw == 0) m.ts = 0;
    const rk = m.rk > 0;
    let top = rk ? 82 : ny ? 74 : 57 + m.cu * 8 + m.tw * 6;
    if (off2 && !rk) top = ny ? 34 : 17;
    const ax = thr * (rk ? 60 : ny ? 38 : 19 + m.cu * 7 + m.tw * 5) * clamp(1 - (m.v / (top * 1.03)) ** 2, m.v > top ? -1 : 0, 1) - (m.v > top ? (m.v - top) * (off2 ? 2.6 : 1.3) : 0) - br * (m.v > 0.5 ? 33.2 : 9) - (thr || br ? 0 : 3) - (hb && m.v > 3 ? 7 : 0);
    m.v = clamp(m.v + ax * d, br && !thr ? -7 : m.v < 0 ? -7 : 0, rk ? 82 : 76);
    if (rk && m.rk < 1) m.v = Math.max(Math.min(m.v, Math.max(30, Math.min(50, vl))), m.v - 55 * d);
    const gp = t.G * 1.3 * (1 + m.cu * 0.1) * (off2 ? 0.6 : 1) * (br ? 1.16 : thr ? 0.96 : 1.05), lim = Math.min(1.9, gp / Math.max(9, Math.abs(m.v)) * (hb ? 1.6 : 1)), wr = -m.st * lim * clamp(m.v / 7, -1, 1);
    m.w = (m.w || 0) + (wr - (m.w || 0)) * Math.min(1, d * (hb ? 7 : 11));
    m.h += m.w * d;
    const grab = (hb ? 2.1 : off2 ? 5 : 11) * (t.grip * 0.6 + 0.4);
    m.m = m.h + wrapA(m.m - m.h) * Math.exp(-d * grab);
    const sl = wrapA(m.h - m.m);
    m.slide = Math.abs(sl) * clamp(m.v / 12, 0, 1);
    m.v -= m.v * Math.abs(sl) * 0.32 * d;
    m.yaw += (sl * 0.55 - m.yaw) * Math.min(1, d * 8);
    if (rk) {
      const a = at(t, m.ls + m.v * d), l = m.lat * Math.exp(-2.2 * d);
      m.x = a.x - Math.cos(a.h) * l;
      m.z = a.z + Math.sin(a.h) * l;
      m.h += wrapA(a.h - m.h) * Math.min(1, d * 9);
      m.m = m.h;
      m.w = 0;
    } else {
      m.x += Math.sin(m.m) * m.v * d;
      m.z += Math.cos(m.m) * m.v * d;
    }
    let q = near(t, m.x, m.z, m.i);
    if (Math.abs(q.lat) > EDGE) {
      const x = Math.sign(q.lat) * EDGE - q.lat;
      m.x -= Math.cos(q.h) * x;
      m.z += Math.sin(q.h) * x;
      const inw = Math.abs(wrapA(m.m - q.h));
      m.hc -= d;
      m.v *= 1 - 0.5 * d;
      if (inw > 0.05 && m.v > 10) {
        if (m.hc <= 0) {
          m.v *= 1 - clamp(inw * 1.28, 0.05, 0.52) * (1 - m.cu * 0.5);
          m.hc = 0.35;
          bump(inw * m.v / 14 + 0.2);
        }
        m.h += wrapA(q.h - m.h) * d * 5;
        m.m += wrapA(q.h - m.m) * d * 9;
      }
      q = near(t, m.x, m.z, q.i);
    }
    let ds = q.s - m.ls;
    if (ds > t.L / 2) ds -= t.L;
    if (ds < -t.L / 2) ds += t.L;
    m.prog += ds;
    m.ls = q.s;
    m.i = q.i;
    m.lat = q.lat;
    m.y += (q.y - (Math.abs(q.lat) > W + 1 ? 0.12 : 0) - m.y) * Math.min(1, d * 16);
    m.roll += (-m.w * m.v * 22e-4 - m.roll) * Math.min(1, d * 7);
    m.pit += (Math.atan(q.g) * Math.cos(m.h - q.h) - ax * 16e-4 * -1 - m.pit) * Math.min(1, d * 8);
    m.sp += m.v * d / 0.44;
    if (off2 && m.v > 8) shake = Math.max(shake, 0.22);
    const hit = (x, z, v) => {
      const dx = m.x - x, dz = m.z - z, l = Math.hypot(dx, dz);
      if (l < 2.7 && l > 0.01 && !(m.rk > 0)) {
        bump(Math.abs(m.v - v) / 16 + 0.2);
        m.x += dx / l * (2.7 - l) * 0.7;
        m.z += dz / l * (2.7 - l) * 0.7;
        if (dx * Math.sin(m.h) + dz * Math.cos(m.h) < 0) m.v = Math.min(m.v, Math.max(v, 8) + 2);
        shake = Math.min(1, shake + 0.12);
      }
    };
    if (e > 1.5) {
      for (const b of R.bots) hit(b.x, b.z, b.v || 20);
      for (const p of peers.values()) if (same(p) && p.x) hit(p.x, p.z, p.v);
    }
    m.wr = Math.cos(m.h - q.h) < -0.3 && m.v > 4 ? m.wr + d : 0;
    m.stuck = thr && Math.abs(m.v) < 2.5 && e > 4 ? m.stuck + d : m.wr > 3 ? 9 : 0;
    if (m.stuck > 2) {
      const a = at(t, m.ls);
      m.x = m.px = a.x;
      m.z = m.pz = a.z;
      m.h = m.m = a.h;
      m.ph = a.h;
      m.yaw = m.w = 0;
      m.v = 10;
      m.stuck = m.wr = 0;
      say("Back on track", 900);
    }
    for (const c of WD.pk) {
      if (!c.off && (c.x - m.x) ** 2 + (c.z - m.z) ** 2 < 4.6) {
        c.off = performance.now() + 6e3;
        if (m.ni < 3) {
          m.ni++;
          beep(880, 0.12);
          beep(1320, 0.16, 0.07);
          say("+1 boost", 600);
        } else beep(500, 0.08);
      }
    }
    const lp = Math.floor(m.prog / t.L) + 1;
    if (lp > m.lp && lp <= R.laps) {
      m.lp = lp;
      say(lp == R.laps ? "Final lap" : "Lap " + lp, 1300);
      beep(880, 0.2);
    }
    if (!m.fin && m.prog >= R.laps * t.L) {
      m.fin = +e.toFixed(2);
      if (R.code && e <= R.q.lim - cut(R.code)[R.ix] + 0.6) {
        const f = S.cup.fs = S.cup.fs || [0, 0, 0, 0, 0];
        f[R.ix] = m.fin;
      }
      [523, 659, 784, 1047].forEach((f, i) => beep(f, 0.3, i * 0.1));
      const k = R.q.ti + "_" + R.laps;
      if (!S.best[k] || e < S.best[k]) {
        S.best[k] = +e.toFixed(2);
        R.pb = 1;
      }
      save();
      tx(1);
      R.endAt = performance.now() + 3200;
      say("Finish!", 2800);
    }
  }, award2 = function() {
    if (R.attract || S.cup.done.includes(R.ix)) return;
    const C = S.cup, good = R.solo || clock() - (R.q.lim - cut(R.code)[R.ix]) < 2.5 && linked() && !away().length;
    C.bad = C.bad || {};
    if (R.me) S.nr = (S.nr || 0) + 1;
    R.final = list(true);
    const n = tally(R.final);
    addUp(n, 1);
    if (good) C.g = (C.g || 0) + 1;
    else C.bad[R.ix] = n;
    for (let j = 0; j < R.ix; j++) if (!C.done.includes(j) && !C.bad[j] && !R.solo) C.bad[j] = {};
    C.done.push(R.ix);
    save();
  }, hudDraw2 = function() {
    hud.className = (R.watch ? "watch " : PC ? "pc " : "") + (tiltOK() ? "tilt" : "thumb");
    hud.innerHTML = `<div id="bang"></div>${R.watch ? `<button id="skp" data-a="endrace" hidden>${R.pl[R.ix + 1] ? "Skip to the next race" : "Skip to the results"}</button>` : ""}<button class="back" data-a="quit" aria-label="Back">${arrow}</button><div class="tl"><b id="pos"></b><div><span id="lap"></span><span id="tim"></span></div></div><div id="tower"></div><canvas id="map" width="208" height="208"></canvas><div id="tags"></div><div id="mid"></div><div id="sub"></div><div id="spd"><b></b><small>km/h</small><i><u></u><u></u><u></u></i></div><div id="fps"></div>${wsvg("wheel")}<button class="p" id="bgo" data-b="go" ${S.auto ? 'style="opacity:.35"' : ""}>${S.auto ? "Auto" : "Go"}</button><button class="p" id="bbo" data-b="bo">Boost</button><button class="p" id="bdr" data-b="dr">Drift${PC ? "<small>Space</small>" : ""}</button><button class="p" id="bbr" data-b="br">Brake</button>${R.me && (S.nr || 0) < 2 ? tipsH() : ""}`;
    hud.classList.toggle("new", !!R.me && (S.nr || 0) < 3);
    hud.classList.toggle("sm", Math.max(innerWidth, innerHeight) < 640);
    const c = $("#map"), k = R.watch ? 416 : 208;
    c.width = c.height = k;
    R.base = cvs(k, k, (g) => {
      g.scale(k / 208, k / 208);
      g.beginPath();
      R.t.pt.forEach((p, i) => {
        const q2 = R.t.mp(p.x, p.z);
        i ? g.lineTo(...q2) : g.moveTo(...q2);
      });
      g.closePath();
      g.lineJoin = "round";
      g.lineWidth = 13;
      g.strokeStyle = "rgba(8,10,14,.75)";
      g.stroke();
      g.lineWidth = 6;
      g.strokeStyle = "#f3f4f6";
      g.stroke();
      const q = R.t.mp(R.t.pt[0].x, R.t.pt[0].z);
      g.fillStyle = "#f04a23";
      g.fillRect(q[0] - 3, q[1] - 8, 6, 16);
    });
    R.mapK = k / 208;
    R.txt = {};
  }, hudTick2 = function(n) {
    var _a2;
    {
      const k = tiltOK();
      if (R.tk !== k) {
        R.tk = k;
        hud.classList.toggle("tilt", k);
        hud.classList.toggle("thumb", !k);
        if (rot) size2();
      }
    }
    if (!tiltOK() && R.me) {
      const v = (steerIn() * 85).toFixed(0);
      if (R.txt.wh !== v) {
        R.txt.wh = v;
        $("#wheel").style.transform = `rotate(${v}deg)`;
      }
    }
    const e = clock(), t = R.t, m = R.me;
    if (n - mapAt > 110) {
      mapAt = n;
      const c = $("#map").getContext("2d"), k = R.mapK;
      c.setTransform(1, 0, 0, 1, 0, 0);
      c.clearRect(0, 0, 208 * k, 208 * k);
      c.drawImage(R.base, 0, 0);
      c.setTransform(k, 0, 0, k, 0, 0);
      const l2 = R.lst || [];
      for (let i2 = l2.length; i2--; ) {
        const x = l2[i2], q = t.mp(x.o.x, x.o.z), r = x.me ? 9 : R.watch ? 6.5 : 6;
        c.beginPath();
        c.arc(q[0], q[1], r, 0, 7);
        c.fillStyle = COL[x.av];
        c.fill();
        c.lineWidth = 2.2;
        c.strokeStyle = x.me ? "#fff" : x.live || R.watch ? "#fff" : "#15171c";
        c.stroke();
      }
    }
    if (m) {
      put("#spd b", "" + Math.round(Math.abs(m.v) * 4.4));
      if (R.txt.ni !== m.ni) {
        R.txt.ni = m.ni;
        document.querySelectorAll("#spd u").forEach((u, i2) => u.className = i2 < m.ni ? "on" : "");
        const b = $("#bbo");
        b.classList.toggle("rdy", m.ni > 0);
        b.innerHTML = (m.ni ? `Boost ${m.ni}` : "Boost") + (PC ? "<small>Shift</small>" : "");
      }
    }
    if (R.watch || racers().length) {
      const T = $("#tags"), L = (R.lst || []).filter((x) => !x.me && (R.watch || x.live)), cw = VW, ch = VH;
      while (T.children.length < L.length) T.appendChild(document.createElement("span"));
      for (let i2 = 0; i2 < T.children.length; i2++) {
        const s2 = T.children[i2], x = L[i2];
        let on = !!x && x.o.x !== 0;
        if (on) {
          V3.set(x.o.x, (x.o.y || 0) + 2.7, x.o.z);
          const ds = V3.distanceTo(cam.position);
          V3.project(cam);
          on = V3.z < 1 && Math.abs(V3.x) < 1 && Math.abs(V3.y) < 1 && ds < (R.watch ? 900 : 110) && ds > 5;
        }
        s2.style.display = on ? "" : "none";
        if (on) {
          if (s2.textContent != x.n) s2.textContent = x.n;
          s2.style.transform = `translate(${((V3.x + 1) / 2 * cw).toFixed(0)}px,${((1 - V3.y) / 2 * ch).toFixed(0)}px) translate(-50%,-100%)`;
        }
      }
    }
    if (n - hudAt < 160) return;
    hudAt = n;
    const l = R.lst = list(), i = l.findIndex((x) => x.me) + 1;
    if (m) {
      put("#pos", ord(i));
      put("#lap", `Lap ${clamp(Math.floor(m.prog / t.L) + 1, 1, R.laps)}/${R.laps}`);
      if (m.wr > 1) say("Wrong way", 300);
    } else {
      put("#pos", R.mode > 4 ? `Race ${R.ix + 1} of ${R.pl.length}` : t.n);
      put("#lap", l[0] ? `Lap ${clamp(Math.floor(l[0].s / t.L) + 1, 1, R.laps)}/${R.laps}` : "");
    }
    put("#fps", S.fps ? `${fps.toFixed(0)} fps, ${cpu.toFixed(1)} ms, ${pr.toFixed(2)}x` : "");
    put("#tim", e > 0 ? fmt((m == null ? void 0 : m.fin) || e) : "");
    const rows = R.watch ? l : l.some((x) => x.live) ? l.slice(0, 13) : [], h = rows.map((x, j) => `<div${x.me ? ' class="me"' : ""}><em>${j + 1}</em><i style="background:${COL[x.av]}"></i><span>${esc(x.n)}</span>${R.watch ? `<small>${x.f ? fmt(x.f) : j && e > 3 ? "+" + ((l[0].s - x.s) / 30).toFixed(1) : ""}</small>` : ""}</div>`).join("");
    if (R.txt.tw !== h) {
      R.txt.tw = h;
      $("#tower").innerHTML = h;
      $("#tower").style.setProperty("--n", Math.max(rows.length, 8));
    }
    const s = Math.ceil(-e);
    R.ul = linked() ? 0 : R.ul || n;
    put("#sub", e < 0 && m && noTwist() && !barred ? "Tap the road to switch on twist steering" : R.ul && n - R.ul > 3e3 && !R.solo ? "Lost the others. Reconnecting…" : e < 0 && R.ix == 0 && R.code && !window.PARTY ? `Race code ${R.code}` : e < 0 ? `${t.n}${R.mode > 4 && !R.watch ? `, race ${R.ix + 1} of ${R.pl.length}` : ""}` : (m == null ? void 0 : m.fin) && !R.solo && n > R.endAt ? `You finished in ${fmt(m.fin)}. ${R.ix < R.pl.length - 1 ? "Next race" : "Results"} ${R.wait ? "when the others finish, or in" : "in"} ${Math.max(0, Math.ceil(R.wait || R.q.lim - cut(R.code)[R.ix] - e))}s` : m && !m.fin && (S.nr || 0) < 3 && m.ni && !m.ny && e > 4 && n > sayT ? PC ? "Press Shift for a burst of speed" : "Tap Boost for a burst of speed" : "");
    {
      const k = $("#tips");
      if (k && (e > 0.6 || tiltOK() != ((_a2 = k.t) != null ? _a2 : k.t = tiltOK()))) {
        if (e > 0.6) k.remove();
        else k.outerHTML = tipsH();
      }
    }
    if (e < 0) {
      if (s != R.said) {
        R.said = s;
        if (s <= 3) beep(440, 0.18);
      }
      say("" + s, 500);
    } else if (R.said != 0) {
      R.said = 0;
      if (e < 2) {
        say("Go!", 900);
        beep(880, 0.5);
      }
    } else if (n > sayT && $("#mid").textContent) $("#mid").textContent = "";
  }, direct2 = function(n, l) {
    var _a2, _b, _c;
    if (n > shot.t) {
      const j = shot.i = (((_a2 = shot.i) != null ? _a2 : -1) + 1) % SH.length;
      shot.k = clock() < 4 ? "heli" : SH[j];
      shot.t = n + (shot.k == "whole" ? 6500 : 7500);
      let b = 0, g = 1e9;
      for (let i = 0; i < l.length - 1; i++) {
        const d = l[i].s - l[i + 1].s;
        if (!l[i + 1].f && d > 1 && d * (l[i + 1].live || l[i].live ? 0.4 : 1) + i * 1.5 + Math.random() * 8 < g) {
          g = d + i * 1.5;
          b = i + 1;
        }
      }
      shot.f = j % 3 ? (_b = l[b]) == null ? void 0 : _b.k : (_c = l[0]) == null ? void 0 : _c.k;
      cl.snap = 1;
      shot.p = null;
    }
    return l.find((x) => x.k == shot.f) || l[0];
  }, frame2 = function(n) {
    requestAnimationFrame(frame2);
    const J0 = performance.now();
    if (!WD || !R.t) return;
    const raw = (n - R.last) / 1e3, d = Math.min(0.1, Math.max(1e-3, raw));
    R.last = n;
    if (R.solo && raw > 1) R.t0 += raw * 1e3;
    quality(raw, n);
    const t = R.t, e = clock(), c = WD.cars, nb = R.bots.length;
    let idx = 0;
    const paint = (i, av) => {
      if (R.cs[i] !== av) {
        R.cs[i] = av;
        c.paint.setColorAt(i, lc(COL[av]));
        c.paint.instanceColor.needsUpdate = true;
      }
    };
    for (let i = 0; i < nb; i++) {
      const b = R.bots[i], s = botS(t, R.lvl, i, nb, e), l = botLat(t, i, s, e), a = at(t, s), l2 = botLat(t, i, s + 3, e);
      b.v = (s - b.s) / d;
      b.s = s;
      b.x = a.x - Math.cos(a.h) * l;
      b.z = a.z + Math.sin(a.h) * l;
      b.y = a.y;
      b.h = a.h - Math.atan((l2 - l) / 3);
      b.sp += clamp(b.v, 0, 60) * d / 0.44;
      setCar(c, idx, b.x, b.y, b.z, b.h, Math.atan(a.g), clamp(t.k[a.i] * b.v * -0.05, -0.06, 0.06), clamp(-t.k[a.i] * 14, -1, 1), b.sp);
      paint(idx++, b.av);
    }
    for (const p of peers.values()) {
      if (!same(p) || idx > 21) continue;
      if (p.rk != R.code + "_" + R.ix) {
        p.rk = R.code + "_" + R.ix;
        p.x = p.tx;
        p.z = p.tz;
        p.h = p.th;
        p.i = -1;
        p.sp = 0;
      }
      const ag = Math.min(0.45, (n - p.at) / 1e3 + 0.03), X = p.tx + Math.sin(p.th) * p.v * ag, Z = p.tz + Math.cos(p.th) * p.v * ag, f2 = 1 - Math.exp(-d * 11);
      const far = (p.x - X) ** 2 + (p.z - Z) ** 2 > 900;
      if (far) {
        p.x = X;
        p.z = Z;
        p.i = -1;
      }
      p.x += (X - p.x) * f2;
      p.z += (Z - p.z) * f2;
      p.h += wrapA(p.th - p.h) * f2;
      const q = near(t, p.x, p.z, p.i);
      p.i = q.i;
      p.y = q.y;
      p.sp = (p.sp || 0) + p.v * d / 0.44;
      setCar(c, idx, p.x, q.y, p.z, p.h, Math.atan(q.g), 0, p.st || 0, p.sp);
      paint(idx++, p.av);
    }
    const m = R.me;
    let fx, fy, fz, fh;
    if (m) {
      if (e < 0 && R.code) grid2();
      R.acc += d;
      let k = 0;
      while (R.acc >= 1 / 90 && k++ < 9) {
        phys2(1 / 90);
        R.acc -= 1 / 90;
      }
      if (k >= 9) R.acc = 0;
      const u = R.acc * 90;
      fx = mix(m.px, m.x, u);
      fz = mix(m.pz, m.z, u);
      fy = mix(m.py, m.y, u);
      fh = m.ph + wrapA(m.h + m.yaw - m.ph) * u;
      setCar(c, idx, fx, fy, fz, fh, m.pit, m.roll, m.st, m.sp);
      paint(idx++, S.av);
      if (m.slide > 0.14 && m.v > 12 || Math.abs(m.lat) > W + 1 && m.v > 12) {
        for (const s of [-1, 1]) if (Math.random() < 0.6) smoke(fx - Math.sin(fh) * 1.7 + Math.cos(fh) * s, fy, fz - Math.cos(fh) * 1.7 - Math.sin(fh) * s);
      }
      engine(Math.abs(m.v) * 0.8, m.slide > 0.14 ? 1 : 0, scr == "race");
    } else engine(0, 0, false);
    for (let i = idx; i < c.n; i++) if (R.cs[i] != -1) {
      R.cs[i] = -1;
      hideCar(c, i);
    }
    flushCars(c);
    {
      const p = WD.smk.geometry.attributes.position;
      for (let i = 0; i < WD.SN; i++) p.setY(i, p.getY(i) + d * 1.3);
      p.needsUpdate = true;
    }
    if (WD.sc.userData.sea) {
      const s = WD.sc.userData.sea.offset;
      s.x = n / 6e4;
      s.y = n / 9e4;
    }
    const own = m && !(m.fin && R.endAt && n > R.endAt && !R.solo);
    let K1 = own ? "own" : "chase", x = fx, y = fy, z = fz, h = fh, v = m ? m.v : 28;
    if (!own) {
      const l = R.lst || (R.lst = list());
      let f2;
      if (R.attract) {
        R.lst = null;
        f2 = { o: R.bots[Math.floor(n / 9e3) % nb] };
        if (shot.b != f2.o) {
          shot.b = f2.o;
          cl.snap = 1;
        }
        K1 = "chase";
      } else {
        if (!R.watch || scr != "race") R.lst = list();
        f2 = direct2(n, R.lst || l);
        K1 = hyp ? "whole" : shot.k;
      }
      if (!f2) f2 = { o: { x: t.pt[0].x, y: 0, z: t.pt[0].z, h: t.tan[0].h } };
      ({ x, z } = f2.o);
      y = f2.o.y || 0;
      h = f2.o.h || 0;
      if (f2.me && m) ({ x, z, y } = m);
    }
    const sn = cl.snap;
    cl.snap = 0;
    if (sn) cl.h = h;
    cl.h += wrapA((own ? h - m.yaw * 0.6 : h) - cl.h) * (1 - Math.exp(-d * (own ? 7.5 : 4)));
    shake *= Math.exp(-d * 6);
    let px, py, pz, lx = x, ly = y + 1, lz = z, fv = 62;
    if (K1 == "own" || K1 == "chase") {
      const D = own ? 6.7 + clamp(v, 0, 76) * 0.02 : 9 + Math.sin(n / 2600) * 1.2, sw = own ? 0 : R.attract ? Math.sin(n / 5200) * 0.95 : Math.sin(n / 3300) * 0.35;
      px = x - Math.sin(cl.h + sw) * D;
      pz = z - Math.cos(cl.h + sw) * D;
      py = y + (own ? 2.35 : 2.2);
      lx = x + Math.sin(cl.h + sw * 0.2) * (own ? 9 : 4);
      lz = z + Math.cos(cl.h + sw * 0.2) * (own ? 9 : 4);
      ly = y + (own ? 1.35 : R.attract ? 2.1 : 1);
      fv = own ? 60 + clamp(v, 0, 76) * 0.22 + (m.ny ? 10 : 0) : 54;
    } else if (K1 == "heli") {
      const a = n / 9e3;
      px = x + Math.sin(a) * 24;
      pz = z + Math.cos(a) * 24;
      py = y + 19;
      fv = 58;
    } else if (K1 == "front") {
      px = x + Math.sin(h + 0.35) * 8;
      pz = z + Math.cos(h + 0.35) * 8;
      py = y + 1.5;
      fv = 50;
    } else if (K1 == "side") {
      if (!shot.p) {
        const a = at(t, near(t, x, z, -1).s + 62), l = (a.i % 2 ? 1 : -1) * (EDGE + 2.6);
        shot.p = [a.x - Math.cos(a.h) * l, a.y + 6.6, a.z + Math.sin(a.h) * l];
      }
      [px, py, pz] = shot.p;
      const ds = Math.hypot(px - x, pz - z);
      fv = clamp(1500 / Math.max(ds, 14), 16, 62);
      if (ds > 95) shot.t = 0;
    } else {
      const S0 = t.mid[2];
      px = t.mid[0];
      pz = t.mid[1] - S0 * 0.62;
      py = S0 * 1.02;
      lx = t.mid[0];
      ly = 0;
      lz = t.mid[1] - S0 * 0.04;
      fv = cam.aspect > 1.5 ? 46 : 58;
    }
    if (!own && (K1 == "chase" || K1 == "front")) {
      let q = 9;
      const nb2 = (b) => {
        if (b.x && Math.hypot(b.x - x, b.z - z) > 0.6) q = Math.min(q, Math.hypot(b.x - px, b.z - pz));
      };
      R.bots.forEach(nb2);
      for (const b of peers.values()) if (same(b)) nb2(b);
      if (q < 8) py += (8 - q) * 0.75;
    }
    const f = sn || K1 == "own" || K1 == "side" || K1 == "whole" ? 1 : 1 - Math.exp(-d * 7);
    cl.x += (px - cl.x) * f;
    cl.y += (py - cl.y) * (K1 == "own" && !sn ? 1 - Math.exp(-d * 14) : f);
    cl.z += (pz - cl.z) * f;
    cam.position.set(cl.x + (Math.random() - 0.5) * shake * 0.16, cl.y + (Math.random() - 0.5) * shake * 0.16, cl.z);
    cam.lookAt(lx, ly, lz);
    if (own) cam.rotateZ(clamp(m.w || 0, -1, 1) * -0.016);
    const nf = sn ? fv : cam.fov + (fv - cam.fov) * Math.min(1, d * 5);
    if (Math.abs(cam.fov - nf) > 0.02) {
      cam.fov = nf;
      cam.updateProjectionMatrix();
    }
    WD.sky.position.copy(cam.position);
    WD.sky.updateMatrix();
    WD.sky.updateMatrixWorld(true);
    if (WD.sc.fog) WD.sc.fog.far = K1 == "whole" ? 2400 : 980, WD.sc.fog.near = K1 == "whole" ? 600 : 130;
    {
      const o = dm3;
      for (let i = 0; i < WD.pk.length; i++) {
        const c2 = WD.pk[i];
        if (c2.off && n > c2.off) c2.off = 0;
        o.position.set(c2.x, c2.off ? -90 : c2.y + 1.05 + Math.sin(n / 420 + i) * 0.12, c2.z);
        o.rotation.y = n / 520 + i;
        o.updateMatrix();
        WD.can.setMatrixAt(i, o.matrix);
      }
      WD.can.instanceMatrix.needsUpdate = true;
      const L = WD.line, on = own && S.line && !m.fin;
      L.visible = on;
      if (on) {
        for (let i = 0; i < WD.NL; i++) {
          const D = 5 + i * 4.6 + (4.6 - (m.prog % 4.6 + 4.6) % 4.6), a = at(t, m.ls + D), l = t.line[a.i], vt = t.v[a.i] * 1.03, v2 = m.v * m.v, hot = v2 > vt * vt + 2 * 27 * D, warm = v2 > vt * vt + 2 * 15 * D;
          o.position.set(a.x - Math.cos(a.h) * l, a.y + 0.16, a.z + Math.sin(a.h) * l);
          o.rotation.set(-Math.atan(a.g), a.h, 0, "YXZ");
          o.updateMatrix();
          L.setMatrixAt(i, o.matrix);
          L.setColorAt(i, hot ? LC[2] : warm ? LC[1] : LC[0]);
        }
        o.rotation.set(0, 0, 0);
        L.instanceMatrix.needsUpdate = L.instanceColor.needsUpdate = true;
      }
      const F = WD.flame;
      F.visible = !!(own && m.ny);
      if (F.visible) {
        F.position.set(fx, fy + 0.02, fz);
        F.rotation.set(-m.pit, fh, 0, "YXZ");
        F.scale.set(CS, CS, CS * (0.85 + Math.random() * 0.4));
      }
    }
    ren.render(WD.sc, cam);
    cpu += (performance.now() - J0 - cpu) * 0.05;
    if (!hud.hidden) hudTick2(n);
    if (room) tx();
    const dg = $("#dial g");
    if (dg) dg.setAttribute("transform", `rotate(${((tiltOK() ? (hold - pageA() + 540) % 360 - 180 : 0) + steerIn() * 85).toFixed(1)} 50 50)`);
    if (n - (frame2.l || 0) > 600) {
      frame2.l = n;
      liveUI2();
      if (R.me && R.code && scr == "race" && e > 0) {
        S.pos = { c: R.code, st: R.start, ix: R.ix, s: +R.me.prog.toFixed(1), f: R.me.fin || 0 };
        save();
      }
    }
    if (R.code && !R.solo && R.pl) R.t0 = R.start + off(R.code, R.pl, R.ix) * 1e3;
    {
      const k = $("#skp");
      if (k) k.hidden = !(R.watch && R.code && (R.lst || []).some((x2) => x2.live && x2.f));
    }
    if (scr == "race" && !R.attract && !busy) {
      if (R.solo) {
        if (m.fin && n > R.endAt) {
          award2();
          scr = "results";
          hud.hidden = true;
          size2();
          draw2();
        }
      } else if (trim2(e), e > R.q.lim - cut(R.code)[R.ix]) {
        award2();
        R.shown = 1;
        scr = "results";
        hud.hidden = true;
        size2();
        draw2();
      }
    }
    if (scr == "results" && R.shown && !R.solo) {
      const nx = R.pl[R.ix + 1];
      if (nx) {
        const w = Math.ceil((R.start + off(R.code, R.pl, R.ix + 1) * 1e3 - Date.now()) / 1e3);
        const q = $("#next");
        if (q) q.textContent = `${TR[nx.ti].n} starts in ${w}s`;
        if (w <= 13 && performance.now() - cutAt > 500) {
          const o = R;
          scr = "race";
          begin2({ code: o.code, start: o.start, mode: o.mode, lvl: o.lvl, bots: o.bi }, !o.watch, o.ix + 1);
          draw2();
        }
      }
    }
  }, size2 = function() {
    const w = bw = box.clientWidth || innerWidth, h = bh = box.clientHeight || innerHeight, g = $("#stage"), s = g.style;
    const r0 = rot;
    rot = !hud.hidden && h > w && FINGERS ? tiltOK() && (hold - pageA() + 360) % 360 == 270 ? -1 : 1 : 0;
    if (rot != r0 && thumbV) {
      thumbV = 0;
      ptr.forEach((p) => p.o = null);
    }
    const a = rot ? h : w, b = rot ? w : h;
    VW = a;
    VH = b;
    g.className = rot ? rot > 0 ? "rot" : "rot tor" : "";
    s.width = a + "px";
    s.height = b + "px";
    s.setProperty("--h", b + "px");
    s.transform = rot > 0 ? `translateX(${w}px) rotate(90deg)` : rot ? `translateY(${h}px) rotate(-90deg)` : "none";
    ren.setPixelRatio(pr);
    ren.setSize(a, b, false);
    cam.aspect = a / b;
    cam.updateProjectionMatrix();
  }, draw2 = function() {
    var _a2, _b, _c;
    let h = "";
    if (scr == "race") {
      ui.style.display = "none";
      ui.innerHTML = "";
      return;
    }
    ui.style.display = "";
    if (scr == "home" && window.PARTY && PARTY.joined) h = `<div class="home"><h1>Sofa Grand Prix</h1><div class="menu"><p class="tvp" id="jn"></p>${btn("twist", "Tap to switch on twist steering", "hot")}${btn("to", "Change car or steering", "", "me")}${btn("racego", "Start the race for everyone")}${noTV() ? "" : btn("mv", "Everyone back to the other games")}<div id="live"></div></div></div>`;
    else if (scr == "home") h = `<div class="home"><h1>Sofa Grand Prix</h1><div class="menu">${window.PARTY ? btn("crew", "Race friends<small>Everyone drives on their own phone</small>", "hot") + btn("joinp", "Join a friend<small>Type the 4 letters on their screen</small>") + btn("prac", "Practise on my own") + `<div class="row nw">${btn("tv", "This is the TV")}${btn("to", "Settings", "", "me")}</div>` : `<a class="go1" href="https://viv537.github.io/sofa-games/racing/" target="_blank" rel="noopener">Race friends<small>Opens the full game. Nobody needs a Claude account.</small></a>${btn("to", "Practise here on my own", "", "setup")}${btn("to", "Settings", "", "me")}`}${SHOW ? btn("games", "Back to the party games", "txt") : ""}</div></div>`;
    const who = `<input id="name" maxlength="12" autocomplete="off" placeholder="Your name" aria-label="Your name" value="${esc(S.name)}">${msg ? `<p class="err">${msg}</p>` : ""}<div class="avs">${COL.map((c, i) => `<button data-a="av" data-v="${i}" aria-label="Car colour ${i + 1}" aria-pressed="${i == S.av}" style="background:${c}"></button>`).join("")}</div>`;
    if (scr == "me" && short()) h = sheet("Your car", `<p class="note">Type your name and pick a colour.</p>${who}${btn("next", "Next", "hot")}`);
    else if (scr == "me") h = sheet("Settings", `${who}<p class="lbl">Steering</p>${PC ? '<p class="note">Use the arrow keys, or hold the mouse button to go and slide it left or right to steer. Space drifts, Shift boosts.</p>' : `<div class="seg">${btn("tilt", "Twist the phone", S.ctl == "tilt" ? "on" : "")}${btn("thumb", "Thumb wheel", S.ctl == "thumb" ? "on" : "")}</div>`}${S.ctl == "tilt" || tmsg ? `<div class="row nw">${wsvg("dial")}<p class="note">${tmsg || "Hold the phone sideways and twist it like a steering wheel."}</p></div>` : ""}${S.ctl == "tilt" && !PC ? `<p class="lbl">How far you need to twist</p>${seg("sens", ["A lot", "Medium", "A little"], S.sens)}` : ""}${btn("back", "Done", "hot")}${adv ? `<p class="lbl">Help with driving</p>${seg("hl", ["A little", "Normal", "Steer and brake"], S.hl)}<div class="seg">${btn("tog", `Racing line ${S.line ? "on" : "off"}`, S.line ? "on" : "", "line")}${btn("tog", `Auto go ${S.auto ? "on" : "off"}`, S.auto ? "on" : "", "auto")}</div><p class="note">For little ones: Steer and brake, with Auto go on.</p><p class="lbl">Sound and feel</p><div class="seg">${btn("tog", `Sound ${S.mute ? "off" : "on"}`, S.mute ? "" : "on", "mute")}${navigator.vibrate ? btn("tog", `Vibration ${S.vib ? "on" : "off"}`, S.vib ? "on" : "", "vib") : ""}</div><p class="lbl">Graphics</p>${seg("gfx", ["Smoothest", "Balanced", "Best looking"], S.gfx)}<div class="seg">${btn("tog", `Show frame rate ${S.fps ? "on" : "off"}`, S.fps ? "on" : "", "fps")}</div>${window.PARTY ? '<p class="note"><a href="../about/">Privacy and credits</a></p>' : ""}` : btn("adv", "More settings")}`);
    if (scr == "ctl") h = sheet("How do you want to steer?", S.ctl == "tilt" && tmsg ? `<div class="row nw">${wsvg("dial")}<p class="note">${tmsg}</p></div>${btn("ctlgo", "I'm ready", "hot")}${btn("pick", "Use my thumb instead", "", "thumb")}` : `<div class="two">${`<button data-a="pick" data-v="tilt" class="way">${PH}<b>Twist the phone</b><small>Hold it sideways, like a steering wheel. Most fun.</small></button><button data-a="pick" data-v="thumb" class="way">${TH}<b>Use my thumb</b><small>Drag a wheel on the screen.</small></button>`}</div>${tmsg ? `<p class="err">${tmsg}</p>` : ""}<p class="note">You can change this later in Settings.</p>`);
    if (scr == "setup") h = sheet(!nt() && !(window.PARTY && (PARTY.joined || S.tv)) ? "Practise" : "Track and rivals", `<div class="two"><button data-a="mode" data-v="5" class="cup" aria-pressed="${S.mode == 5}"><b>3 races</b><small>A new mix of tracks each time</small></button><button data-a="mode" data-v="6" class="cup" aria-pressed="${S.mode == 6}"><b>5 races</b><small>Every track, ${LAPS} laps each</small></button></div><div class="trk">${TR.map(mini).join("")}</div><p class="lbl">Computer rivals</p>${seg("bots", ["None", "5", "9"], S.bots)}${seg("lvl", ["Easy", "Medium", "Hard"], S.lvl)}${nt() ? btn("back", "Done", "hot") : window.PARTY && (PARTY.joined || S.tv) ? btn("all", "Start for everyone", "hot") + btn("solo", "Practise on my own") : btn("solo", "Start", "hot")}${window.PARTY && (PARTY.joined || S.tv) ? '<div id="live"></div>' : ""}${btn("to", "Settings", "", "me")}`);
    if (scr == "code") h = sheet("Join a race", `<input id="code" inputmode="numeric" maxlength="5" placeholder="00000" aria-label="Race code" autocomplete="off">${msg ? `<p class="err">${msg}</p>` : ""}${btn("join", "Drive", "hot")}${btn("watch", "Watch on this screen")}<div id="live"></div>`);
    if (scr == "crew") h = `<div class="tvw crew"><div class="row nw">${bk}<h1>Race your friends</h1></div><div class="tvg"><div class="cq"><div class="qr">${window.QR || ""}</div><p class="ltr">${PARTY.code}</p></div><div><p class="note">Friends scan this square with their camera.</p>${btn("share", tmsg || "Or send them the link")}${btn("twist", "Tap to switch on twist steering", "hot")}<div id="live"></div>${S.mode < 5 ? btn("crewgo", `Start: ${TR[S.mode].n}`, "hot") : `<div class="two">${btn("crewgo", "Start 3 races", "hot", "5")}${btn("crewgo", "Start 5 races", "", "6")}</div>`}<div class="row">${btn("to", "Track and rivals", "", "setup")}${btn("to", "Settings", "", "me")}</div><p class="note">Keep this page open: your phone runs the race.</p></div></div></div>`;
    if (scr == "tv") h = `<div class="tvw"><div class="row">${bk}<h1>Sofa Grand Prix</h1></div><div class="tvg"><div class="qr">${window.QR || ""}</div><div><ol class="stp"><li><span>Point your phone's camera at the square${window.PARTY ? `, or type <b class="cd4">${PARTY.code}</b>` : ""}</span></li><li><span>Pick your car and how you steer</span></li><li><span>When everyone's in, start the race</span></li></ol><div id="live"></div><div class="row">${btn("tvstart", "Start 3 races", "hot", "5")}${btn("tvstart", "Start 5 races", "", "6")}${window.PARTY ? btn("mv", "Other games") : btn("to", "Watch with a code", "", "code")}</div></div></div></div>`;
    if (scr == "results") {
      const f = R.final || list(true), i = f.findIndex((x) => x.me) + 1, nx = R.pl[R.ix + 1], cup = R.mode > 4, T = cup ? table() : [], pi = T.findIndex((x) => x.me) + 1, over2 = cup && !nx;
      h = sheet(over2 ? ((_a2 = T[0]) == null ? void 0 : _a2.me) && T[0].p ? "You win the cup!" : `${esc(((_b = T[0]) == null ? void 0 : _b.p) ? T[0].n : "Nobody")} wins the cup!` : R.watch ? ((_c = f[0]) == null ? void 0 : _c.f) ? `${esc(f[0].n)} wins at ${R.t.n}` : "Nobody finished" : R.me.fin ? `${ord(i)}, ${fmt(R.me.fin)}` : "Not finished this time", `${nx && !R.solo ? `<div class="row"><p id="next" class="nxt" style="flex:1"></p>${btn("skipnext", "Start next race now", "hot")}</div>` : ""}${R.solo && nx ? btn("nextsolo", `Next: ${TR[nx.ti].n}`, "hot") : ""}${R.pb ? "<p><b>Your best time yet on this track!</b></p>" : ""}${over2 && !R.watch && pi ? `<p>You finished ${ord(pi)} overall with ${T[pi - 1].p} points.</p>` : ""}<div class="${cup && R.watch ? "side" : ""}"><div>${over2 && !R.watch ? "" : `${cup ? `<p class="lbl">Race ${R.ix + 1} result</p>` : ""}${rowsH(f, (x, j) => x.f ? fmt(x.f) + (cup ? ` <u>+${PTS[j] || 1}</u>` : "") : "not finished")}`}</div>${cup ? `<div><p class="lbl">${over2 ? "Final standings" : "Cup standings"}</p>${rowsH(T, (x) => x.p + " pts")}</div>` : ""}</div>${R.solo ? nx ? "" : btn("solo", "Go again", "hot") : nx ? "" : btn("all", "Start another for everyone", "hot") + (window.PARTY && !noTV() ? btn("mv", "Everyone back to the other games") : "")}${R.solo || !nx ? btn("to", "Change track or rivals", "", "setup") : ""}<div id="live"></div>`, R.watch ? "wide" : "");
    }
    const y = ui.scrollTop;
    ui.innerHTML = h;
    ui.scrollTop = y;
    liveUI2();
  };
  var liveUI = liveUI2, trim = trim2, begin = begin2, grid = grid2, phys = phys2, award = award2, hudDraw = hudDraw2, hudTick = hudTick2, direct = direct2, frame = frame2, size = size2, draw = draw2;
  const $ = (s) => document.querySelector(s), ui = $("#ui"), hud = $("#hud"), esc = (s) => String(s).replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
  const COL = ["#c8102e", "#1763c6", "#f2a900", "#eef0f2", "#22252b", "#0f8a5f", "#ff6a13", "#7a35c2", "#18a7b5", "#e8488b", "#7fae1b", "#8c5a2b", "#5b6b7d", "#ffd9a0", "#9fd3ff", "#4a0f1c"], BN = ["Marlow", "Vega", "Okoye", "Lindqvist", "Rossi", "Tanaka", "Brandt", "Silva", "Novak"], PTS = [20, 17, 15, 13, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1];
  let S = { name: "", av: 0, uid: Math.random().toString(36).slice(2, 10), ctl: "thumb", sens: 1, vib: true, auto: false, help: true, mute: false, track: 3, mode: 5, pl: [1, 1, 1, 0, 0], lvl: 1, bots: 1, best: {}, cup: null, hl: 0, line: true, gfx: 1, fps: false };
  try {
    S = { ...S, ...JSON.parse(localStorage.getItem("sofagp2") || "{}") };
  } catch (e) {
  }
  if (!S.v3) {
    S.v3 = 1;
    S.hl = 0;
    S.best = {};
    S.cup = null;
    S.lvl = Math.max(1, S.lvl);
  }
  if (!S.v6) {
    S.v6 = 1;
    S.mode = 5;
    S.track = 3;
    S.pl = [1, 1, 1, 0, 0];
  }
  if (!S.v5) {
    S.v5 = 1;
    S.hl = Math.max(1, S.hl);
    if (S.pre) S.pre.hl = 1;
  }
  if (!S.v4) {
    S.v4 = 1;
    if (S.pre) S.auto = false;
  }
  const save = () => {
    try {
      localStorage.setItem("sofagp2", JSON.stringify(S));
    } catch (e) {
    }
  };
  const NB = [0, 5, 9], SK = [[0.74, 0.86], [0.86, 0.98], [0.97, 1.07]];
  let RK = [];
  const mixRivals = (seed, ix, n) => {
    const g = rng(seed), a = Array.from({ length: n }, (_, i) => i);
    for (let i = n - 1; i > 0; i--) {
      const j = Math.floor(g() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    RK = a.map((_, b) => a[(b + ix) % n]);
  };
  const skill = (l, b, n) => {
    var _a2;
    return SK[l][0] + (SK[l][1] - SK[l][0]) * (n > 1 ? ((_a2 = RK[b]) != null ? _a2 : b) / (n - 1) : 0.5);
  };
  const botS = (t, l, b, n, e) => {
    const g = -8 - b * 4.6;
    if (e <= 0) return g;
    const T = Math.max(0, (e - 1.9 * (1 - Math.exp(-e / 1.9))) * skill(l, b, n) * (1 + 0.01 * Math.sin(e / 9 + b * 2))), lp = Math.floor(T / t.lap), r = T - lp * t.lap;
    let a = 0, c = t.N;
    while (c - a > 1) {
      const m = a + c >> 1;
      t.tm[m] <= r ? a = m : c = m;
    }
    return lp * t.L + (a + (r - t.tm[a]) / (t.tm[a + 1] - t.tm[a])) * t.ds + g;
  };
  const botLat = (t, b, s, e) => {
    const g = sst(0, 5, e), a = at(t, s).i;
    return (b % 2 ? 1 : -1) * 3.2 * (1 - g) + g * (t.wide[a] * -0.62 + Math.sin(s / 61 + b * 1.9) * 2.6);
  };
  const botFin = (t, l, b, n, laps) => {
    let a = 0, c = 900;
    for (let i = 0; i < 32; i++) {
      const m = (a + c) / 2;
      botS(t, l, b, n, m) >= laps * t.L ? c = m : a = m;
    }
    return c;
  };
  const ren = new THREE.WebGLRenderer({ canvas: $("#gl"), antialias: true, powerPreference: "high-performance" });
  ren.outputEncoding = THREE.sRGBEncoding;
  ren.toneMapping = THREE.ACESFilmicToneMapping;
  ren.toneMappingExposure = 1.02;
  ren.info.autoReset = true;
  const PR = () => Math.min(devicePixelRatio || 1, [1, 1.3, 1.75][S.gfx]);
  let pr = PR(), fT = 0, fN = 0, fHold = 0, prev = 0, same0 = 0, capd = false, fps = 0, cpu = 0, VW = 1, VH = 1;
  ren.setPixelRatio(pr);
  const quality = (dt, n) => {
    if (dt > 0.25) return;
    fT += dt;
    if (++fN < 36) return;
    const a = fT / fN * 1e3;
    fT = fN = 0;
    fps = 1e3 / a;
    if (n < fHold || capd || scr != "race") return;
    if (prev && a > prev * 0.92) {
      if (++same0 > 1) {
        capd = true;
        pr = PR();
        size2();
        return;
      }
    } else if (prev) same0 = 0;
    if (a > 18.6 && pr > 0.7) {
      prev = a;
      pr = Math.max(0.7, pr * (a > 28 ? 0.75 : 0.87));
      fHold = n + 450;
      size2();
    } else prev = 0;
  };
  const cam = new THREE.PerspectiveCamera(66, 1, 0.35, 2600);
  let WD = null, wti = -1;
  const world = (ti) => {
    if (wti == ti && WD) return;
    WD == null ? void 0 : WD.dispose();
    WD = makeWorld(ti, ren, 24, S.gfx);
    wti = ti;
    for (let i = 0; i < 24; i++) {
      WD.cars.paint.setColorAt(i, lc("#fff"));
      hideCar(WD.cars, i);
    }
    flushCars(WD.cars);
    const fc = [];
    WD.sc.traverse((o) => {
      if (o.frustumCulled) {
        fc.push(o);
        o.frustumCulled = false;
      }
    });
    WD.line.visible = WD.flame.visible = true;
    ren.render(WD.sc, cam);
    WD.line.visible = WD.flame.visible = false;
    fc.forEach((o) => o.frustumCulled = true);
    fHold = performance.now() + 1200;
    fT = fN = prev = same0 = 0;
  };
  let ac, o1, o2, eg, ng;
  const audio = () => {
    try {
      if (!ac) {
        ac = new (window.AudioContext || webkitAudioContext)();
        const f = ac.createBiquadFilter();
        f.type = "lowpass";
        f.frequency.value = 620;
        eg = ac.createGain();
        eg.gain.value = 0;
        o1 = ac.createOscillator();
        o1.type = "sawtooth";
        o2 = ac.createOscillator();
        o2.type = "square";
        const g2 = ac.createGain();
        g2.gain.value = 0.35;
        o1.connect(f);
        o2.connect(g2).connect(f);
        f.connect(eg).connect(ac.destination);
        o1.start();
        o2.start();
        const b = ac.createBuffer(1, ac.sampleRate, ac.sampleRate), d = b.getChannelData(0);
        for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
        const n = ac.createBufferSource();
        n.buffer = b;
        n.loop = true;
        const bf = ac.createBiquadFilter();
        bf.type = "bandpass";
        bf.frequency.value = 1500;
        ng = ac.createGain();
        ng.gain.value = 0;
        n.connect(bf).connect(ng).connect(ac.destination);
        n.start();
      }
      ac.resume();
    } catch (e) {
    }
  };
  const beep = (f, d = 0.14, w = 0) => {
    if (!ac || S.mute) return;
    const o = ac.createOscillator(), g = ac.createGain(), s = ac.currentTime + w;
    o.type = "triangle";
    o.frequency.value = f;
    g.gain.setValueAtTime(0.2, s);
    g.gain.exponentialRampToValueAtTime(1e-3, s + d);
    o.connect(g).connect(ac.destination);
    o.start(s);
    o.stop(s + d);
  };
  const engine = (v, skid, on) => {
    if (!eg) return;
    const m = S.mute || !on, gr = [0, 13, 22, 31, 40, 60];
    let k = 1;
    while (v > gr[k] && k < 5) k++;
    const u = clamp((v - gr[k - 1]) / (gr[k] - gr[k - 1]), 0, 1), f = 52 + k * 7 + u * (74 - k * 4), T = ac.currentTime;
    o1.frequency.setTargetAtTime(f, T, 0.04);
    o2.frequency.setTargetAtTime(f / 2, T, 0.04);
    eg.gain.setTargetAtTime(m ? 0 : 0.03 + u * 0.012, T, 0.05);
    ng.gain.setTargetAtTime(m ? 0 : skid * 0.055, T, 0.05);
  };
  const MQ = (q) => matchMedia(q).matches, TCH = "ontouchstart" in window || navigator.maxTouchPoints > 0, PC = !window.IS_TV && !/Android|iPhone|iPad|iPod|Mobile|Tizen|Web0S|TV/i.test(navigator.userAgent) && (!TCH || MQ("(pointer:fine)") && MQ("(hover:hover)")), FINGERS = TCH && !PC;
  let tiltV = 0, tiltAt = -1e9, tC = 0, thumbV = 0, rot = 0, tmsg = "", perms = null, pst = "";
  const K = {}, B = {};
  let hold = 0, holdN = 0, axis = 90, axN = 0;
  const pageA = () => {
    var _a2, _b, _c;
    return (((_c = (_b = (_a2 = screen.orientation) == null ? void 0 : _a2.angle) != null ? _b : window.orientation) != null ? _c : 0) % 360 + 360) % 360;
  };
  const holding = (ux, uy, n) => {
    const L = Math.hypot(ux, uy), on = !hud.hidden, go2 = clock() > 0, D = (pageA() + rot * 90 + 360) % 360;
    if (on && D % 180 != axis) {
      if (!axN) axN = n;
      if (n - axN > (go2 ? 1200 : 300)) {
        axis = D % 180;
        axN = 0;
      }
    } else axN = 0;
    const list2 = on ? [axis, axis + 180] : [0, 90, 180, 270], c = (o) => ux * Math.sin(o * PI / 180) + uy * Math.cos(o * PI / 180);
    let b = list2.includes(D) ? D : list2.includes(hold) ? hold : list2[0];
    if (L > 0.25) {
      for (const o of list2) if (c(o) > c(b) + 0.02) b = o;
    }
    if (!list2.includes(hold)) {
      hold = b;
      holdN = 0;
      if (on) size2();
      return;
    }
    if (b == hold || L > 0.25 && (c(b) - c(hold)) / L < (on ? 0.7 : 0.35)) {
      holdN = 0;
      return;
    }
    if (!holdN) holdN = n;
    if (n - holdN > (on && go2 ? 600 : 120)) {
      hold = b;
      holdN = 0;
      if (on) size2();
    }
  };
  let ZB = [];
  const zero = (n) => {
    const q = (ms) => {
      const l = ZB.filter((x) => n - x[0] < ms).map((x) => x[1]).sort((a, b) => a - b);
      return l.length < 8 ? null : [l[l.length >> 1], l[Math.floor(l.length * 0.9)] - l[Math.floor(l.length * 0.1)]];
    }, s = q(1200), w = q(3e3);
    return s && s[1] < 4 ? s[0] : w ? w[0] * clamp((14 - w[1]) / 10, 0, 1) : 0;
  };
  addEventListener("deviceorientation", (e) => {
    if (e.beta == null || e.gamma == null) return;
    const n = performance.now(), b = e.beta * PI / 180, g = e.gamma * PI / 180, ux = -Math.cos(b) * Math.sin(g), uy = Math.sin(b);
    holding(ux, uy, n);
    const o = hold * PI / 180;
    const r = ux * Math.cos(o) - uy * Math.sin(o), raw = -Math.asin(clamp(r / Math.max(0.42, Math.hypot(ux, uy)), -1, 1)) * 180 / PI;
    if (R.me && clock() < 0) {
      if (Math.abs(raw) < 30) ZB.push([n, raw]);
      while (ZB.length && n - ZB[0][0] > 3e3) ZB.shift();
      tC = clamp(zero(n), -12, 12);
    }
    const a = hud.hidden ? raw : raw - tC, m = Math.abs(a), v = m < 1.5 ? 0 : Math.sign(a) * Math.pow(clamp((m - 1.5) / [36, 26, 18][S.sens], 0, 1), 1.15);
    tiltV += (v - tiltV) * 0.6;
    tiltAt = n;
  });
  const tiltOK = () => S.ctl == "tilt" && performance.now() - tiltAt < 1500;
  const steerIn = () => {
    const k = (K.ArrowRight || K.KeyD ? 1 : 0) - (K.ArrowLeft || K.KeyA ? 1 : 0);
    return k || (tiltOK() ? tiltV : thumbV);
  };
  let asked = 0, barred = 0;
  const DO = window.DeviceOrientationEvent, noTwist = () => S.ctl == "tilt" && !!(DO == null ? void 0 : DO.requestPermission) && performance.now() - Math.max(tiltAt, 0) > 1500, reask = () => {
    if (scr == "ctl" || asked || !noTwist()) return;
    asked = 1;
    DO.requestPermission().then((r) => {
      barred = r != "granted";
    }, () => {
      asked = 0;
    });
  };
  if (S.ctl == "tilt" && (DO == null ? void 0 : DO.requestPermission)) try {
    DO.requestPermission().then((r) => {
      if (r == "granted") asked = 1;
    }, () => {
    });
  } catch (e) {
  }
  for (const k of ["click", "touchend"]) addEventListener(k, reask, true);
  const FUN = () => {
    if (!S.pre) S.pre = { auto: S.auto, hl: S.hl };
    S.auto = false;
    S.hl = 1;
    S.sens = 1;
    S.line = true;
  };
  async function tiltOn() {
    asked = 1;
    tmsg = "Checking…";
    draw2();
    const no = "Twist steering is not available here. It works when the link is open in Safari or Chrome, not inside the Claude app. The thumb wheel works everywhere.";
    try {
      if (perms && pst != "granted") {
        pst = await perms.state("motion");
        if (pst == "unavailable") throw 0;
        if (pst != "granted") {
          S.ctl = "tilt";
          save();
          await perms.request(["motion"]);
          pst = await perms.state("motion");
        }
      }
      const D = window.DeviceOrientationEvent;
      if (D == null ? void 0 : D.requestPermission) {
        if (await D.requestPermission() != "granted") {
          tmsg = "Motion is blocked for this page. Close Safari completely, open the link again, tap Twist the phone, then Allow.";
          S.ctl = "thumb";
          draw2();
          return;
        }
      }
      const t0 = performance.now();
      await new Promise((r) => setTimeout(r, 1300));
      if (tiltAt < t0) throw 0;
      S.ctl = "tilt";
      FUN();
      tmsg = "All set, with a little steering help. Hold it sideways, twist it like a wheel, and hold Go to accelerate. Try it now.";
    } catch (e) {
      S.ctl = "thumb";
      tmsg = no;
    }
    save();
    draw2();
  }
  let nick = "", room = null, peers = /* @__PURE__ */ new Map(), lastTx = 0;
  const num = (v, a, b) => typeof v == "number" && isFinite(v) ? clamp(v, a, b) : 0;
  (async () => {
    var _a2;
    try {
      perms = await ((_a2 = window.claude) == null ? void 0 : _a2.use("permissions"));
      if (perms) pst = await perms.state("motion");
    } catch (e) {
    }
  })();
  (async () => {
    var _a2;
    try {
      room = await ((_a2 = window.claude) == null ? void 0 : _a2.use("room"));
      if (!room) return;
      room.onPeers((c) => {
        var _a3;
        const seen = /* @__PURE__ */ new Set();
        for (const p of c.peers) {
          if (p.sameTab || p.kind != "viewer") continue;
          const d = (_a3 = p.presence) == null ? void 0 : _a3.k;
          if (d && d.u == S.uid && p.peer != "h" && window.PARTY && PARTY.joined) continue;
          seen.add(p.peer);
          const o = peers.get(p.peer) || { x: 0, z: 0, h: 0, v: 0, i: -1 };
          peers.set(p.peer, o);
          if (!d || typeof d != "object") continue;
          const x = num(d.x, -700, 700), z = num(d.z, -700, 700);
          if (x !== o.tx || z !== o.tz) {
            o.tx = x;
            o.tz = z;
            o.th = num(d.h, -9, 9);
            o.v = num(d.v, -10, 70);
            o.at = performance.now();
          }
          Object.assign(o, { u: String(d.u || p.peer).slice(0, 12), av: Math.floor(num(d.a, 0, 15)), n: String(d.n || "Driver").slice(0, 12), code: num(d.c, 0, 999999), ix: num(d.i, 0, 4), s: num(d.s, -90, 9999), f: num(d.f, 0, 3600), st: num(d.t, -1, 1), w: !!d.w, hs: !!d.hs, race: num(d.r, 0, 999999), fs: Array.isArray(d.fs) ? [0, 1, 2, 3, 4].map((i) => num(d.fs[i], 0, 900)) : null, cs: d.cs && Array.isArray(d.cs.t) ? { id: d.cs.id, n: num(d.cs.n, 0, 5), g: num(d.cs.g, 0, 5), t: d.cs.t.slice(0, 30).filter(Array.isArray).map((x2) => [String(x2[0]), String(x2[1]).slice(0, 12), Math.floor(num(x2[2], 0, 15)), num(x2[3], 0, 999), num(x2[4], 0, 9)]) } : null });
          if (same(o)) SEEN.set(o.u, { u: o.u, n: o.n, av: o.av, s: o.s, f: o.f, c: o.code, ix: o.ix, at: performance.now() });
          if (d.rk && !o.rkt && R.watch && same(o)) say(o.n + " is on a rocket!", 1800);
          o.rkt = !!d.rk;
          if (o.race && Array.isArray(d.q)) {
            const c2 = cut(o.race);
            for (let i = 0; i < 5; i++) {
              const v = num(d.q[i], 0, 900);
              if (v > c2[i]) {
                c2[i] = v;
                cutAt = performance.now();
              }
            }
          }
        }
        for (const k of peers.keys()) if (!seen.has(k)) peers.delete(k);
        {
          const q = racers().map((p) => [p.u, p]), c2 = {};
          if (S.name && !S.tv) q.push([S.uid, 0]);
          q.sort((a, b) => a[0] < b[0] ? -1 : 1);
          nick = "";
          for (const [u, p] of q) {
            const k = (p ? p.n : S.name).toLowerCase();
            c2[k] = (c2[k] || 0) + 1;
            if (c2[k] < 2) continue;
            if (p) {
              p.n = p.n.slice(0, 10) + " " + c2[k];
              const x = SEEN.get(u);
              if (x) x.n = p.n;
            } else nick = S.name.slice(0, 10) + " " + c2[k];
          }
        }
        liveUI2();
        adopt();
      }, () => {
        room = null;
        nick = "";
        peers.clear();
        liveUI2();
      });
      tx(1);
    } catch (e) {
      room = null;
    }
  })();
  const tx = (f) => {
    const n = performance.now();
    if (!room || !f && n - lastTx < 75) return;
    lastTx = n;
    const k = { n: S.name || "Driver", a: S.av, u: S.uid };
    if (nt()) k.hs = 1;
    if (R.code) {
      k.c = R.code;
      k.i = R.ix;
      if (R.me) {
        const m = R.me;
        Object.assign(k, { x: +m.x.toFixed(2), z: +m.z.toFixed(2), h: +wrapA(m.h + m.yaw).toFixed(3), v: +m.v.toFixed(1), s: +m.prog.toFixed(1), f: m.fin || 0, t: +m.st.toFixed(2) });
        if (m.rk > 0) k.rk = 1;
      } else k.w = 1;
      {
        if (scr == "results" && R.mode > 4 && S.cup && (k.w || k.hs || better())) k.cs = { id: S.cup.id, n: Math.max(-1, ...S.cup.done) + 1, g: S.cup.g || 0, t: Object.entries(S.cup.tab).map(([a, x]) => [a, x.n, x.av, x.p, x.w]) };
      }
      k.r = R.code;
      k.q = cut(R.code);
      if (R.me && S.cup && S.cup.id == R.code && S.cup.fs) k.fs = S.cup.fs;
    } else if (S.tv) k.w = 1;
    room.presence({ k }).catch(() => {
    });
  };
  let ntv = "";
  try {
    ntv = sessionStorage.getItem("sofaNt") || "";
  } catch (e) {
  }
  const setNt = (v) => {
    ntv = v;
    try {
      v ? sessionStorage.setItem("sofaNt", v) : sessionStorage.removeItem("sofaNt");
    } catch (e) {
    }
  }, nt = () => !!(ntv && window.PARTY && PARTY.host && !S.tv), noTV = () => nt() || [...peers.values()].some((p) => p.hs);
  const SEEN = /* @__PURE__ */ new Map(), gone = () => {
    const l = [];
    if (R.code) {
      for (const x of SEEN.values()) if (x.c == R.code && x.ix == R.ix && x.u != S.uid && ![...peers.values()].some((p) => p.u == x.u)) l.push(x);
    }
    return l;
  }, away = () => gone().filter((x) => !x.f && performance.now() - x.at < 25e3);
  const linked = () => !window.PARTY || !PARTY.joined || PARTY.linked() && peers.has("h"), amHost = () => R.watch || nt(), boss = () => window.PARTY && PARTY.joined ? peers.get("h") : null;
  const racers = () => [...peers.values()].filter((p) => p.n && !p.w), same = (p) => R.code && p.code == R.code && p.ix == R.ix && !p.w;
  const typing = () => {
    var _a2;
    return ((_a2 = document.activeElement) == null ? void 0 : _a2.tagName) == "INPUT";
  };
  const full = () => (S.cup.g || 0) >= R.ix + 1, better = () => {
    const h = boss();
    return !!(h && h.cs && S.cup && h.cs.id == S.cup.id && full() && h.cs.g < S.cup.g);
  };
  const tally = (l) => {
    const c = {};
    l.forEach((x, i) => c[x.k] = [x.f || x.s > R.t.L * 0.5 ? PTS[i] || 1 : 0, i ? 0 : 1, x.n, x.av]);
    return c;
  }, addUp = (c, q) => {
    const T = S.cup.tab;
    for (const k in c) {
      const [p, w, n, av] = c[k], o = T[k] = T[k] || { p: 0, w: 0 };
      o.p += q * p;
      o.w += q * w;
      o.n = n;
      o.av = av;
      o.me = k == S.uid;
      if (q < 0 && o.p <= 0 && o.w <= 0) delete T[k];
    }
  };
  const past = (j) => {
    var _a2, _b;
    const q = R.pl[j], n = NB[R.bi], k0 = RK, E = q.lim - cut(R.code)[j] + 0.6, l = [], mine = (_a2 = S.cup.fs) == null ? void 0 : _a2[j];
    mixRivals(R.code % 1e9, j, n);
    for (let b = 0; b < n; b++) l.push({ k: "b" + b, n: BN[b], av: (b * 3 + 4) % 16, f: botFin(TR[q.ti], R.lvl, b, n, q.laps) });
    RK = k0;
    if (R.me && mine && mine <= E) l.push({ k: S.uid, n: nick || S.name, av: S.av, f: mine, me: 1 });
    for (const p of racers()) if (p.race == R.code && ((_b = p.fs) == null ? void 0 : _b[j]) && p.fs[j] <= E) l.push({ k: p.u, n: p.n, av: p.av, f: p.fs[j], live: 1 });
    return l.sort((a, b) => a.f - b.f);
  };
  const mend = (H) => {
    const B2 = S.cup.bad || {};
    let ch = 0;
    for (const j of Object.keys(B2)) {
      const cur = +j == R.ix;
      if (!H && !cur || !R.pl[j]) continue;
      const l = cur ? list(true) : past(+j), k = JSON.stringify(l.filter((x) => x.f && (x.me || x.live)).map((x) => [x.k, x.f]));
      if (k == "[]" || mend[R.code + "_" + j] == k) continue;
      mend[R.code + "_" + j] = k;
      const n = tally(l);
      if (JSON.stringify(n) == JSON.stringify(B2[j])) continue;
      ch = 1;
      if (cur) R.final = l;
      if (H) {
        addUp(B2[j], -1);
        addUp(n, 1);
      }
      B2[j] = n;
    }
    if (ch) {
      save();
      draw2();
    }
  };
  const adopt = () => {
    if (scr != "results" || R.solo || !R.code || !S.cup) return;
    const H = amHost(), L = [...peers.values()];
    let c = null;
    if (H) {
      if (!full()) c = L.map((p) => p.cs).find((c2) => c2 && c2.id == S.cup.id && c2.n == R.ix + 1 && c2.g >= c2.n);
    } else if (!better()) {
      const hs = L.some((p) => p.hs);
      c = L.filter((p) => hs ? p.hs : p.w).map((p) => p.cs).find((c2) => c2 && c2.id == S.cup.id && c2.n >= R.ix + 1);
    }
    if (c) {
      const k = S.cup.id + "_" + R.ix + JSON.stringify(c.t);
      if (adopt.k != k || S.cup.g != c.g) {
        adopt.k = k;
        const t = {};
        for (const x of c.t) t[x[0]] = { n: x[1], av: x[2], p: x[3], w: x[4], me: x[0] == S.uid };
        if (!H && !t[S.uid] && S.cup.tab[S.uid]) t[S.uid] = S.cup.tab[S.uid];
        S.cup.tab = t;
        S.cup.g = c.g;
        if (H) S.cup.bad = {};
        save();
        draw2();
      }
    }
    mend(H);
  };
  const invite = () => {
    const b = boss();
    for (const p of [...peers.values()].sort((a, c) => (c == b) - (a == b) || (a.race == left) - (c.race == left))) if (p.race && p.race != R.code) {
      const r = rd(p.race);
      if (r && !over(r)) return { p, r, late: r.start < Date.now() + 1500 };
    }
    return null;
  };
  const racing = (c) => [...peers.values()].some((p) => !p.w && p.code == c), follow = () => {
    if (S.tv && R.watch && R.code && (scr == "race" || scr == "results") && !racers().some(same)) for (const p of racers()) {
      const r2 = p.race && p.race != R.code ? rd(p.race) : null;
      if (r2 && !over(r2) && r2.start > R.start) {
        go(r2, false);
        return true;
      }
    }
    const b = boss();
    if (!b || !b.race || b.race == R.code || !R.code || R.solo || R.attract || scr != "race" && scr != "results") return false;
    const r = rd(b.race);
    if (!r || over(r) || r.start < R.start - 15e3) return false;
    go(r, !R.watch);
    return true;
  };
  const HR = 36e5, GAP = 26, LAPS = 4, LIM = (i) => Math.ceil(TR[i].lap * LAPS / 0.6) + 4;
  const CUPS = [[1, 0, 2], [3, 0, 1], [0, 4, 1], [2, 3, 0], [4, 2, 0], [3, 0, 4], [1, 3, 2], [4, 1, 2], [3, 1, 4], [4, 2, 3], [0, 3, 1, 4, 2]];
  const plan = (m) => {
    if (m < 5) return [{ ti: m, laps: LAPS, off: 0, lim: LIM(m) }];
    let o = 0;
    return (CUPS[m - 5] || CUPS[0]).map((ti) => {
      const r = { ti, laps: LAPS, off: o, lim: LIM(ti) };
      o += r.lim + GAP;
      return r;
    });
  };
  const modeNow = () => {
    if (S.mode < 5) return S.mode;
    if (S.mode == 6) return 15;
    const c = CUPS.slice(0, 10).map((l, i) => [l.reduce((a, t) => a + (S.pl[t] || 0), 0) + Math.random() * 0.5, i]).sort((a, b) => a[0] - b[0]);
    return 5 + c[0][1];
  };
  const enc = (mode, lvl, bots) => mode * 9 + lvl * 3 + bots, dec = (v) => ({ mode: Math.floor(v / 9), lvl: Math.floor(v / 3) % 3, bots: v % 3 });
  const mkc = (lead) => {
    const start = Math.ceil((Date.now() + lead * 1e3) / 1e4) * 1e4, v = enc(modeNow(), S.lvl, S.bots);
    return { code: 1e4 + start % HR / 1e4 * 250 + v, start, ...dec(v) };
  };
  const rd = (c) => {
    const v = c - 1e4;
    if (!(v >= 0 && v < 9e4) || v % 250 > 143) return null;
    let start = Math.floor(Date.now() / HR) * HR + Math.floor(v / 250) * 1e4;
    if (start - Date.now() > HR / 2) start -= HR;
    if (Date.now() - start > HR / 2) start += HR;
    const o = { code: c, start, ...dec(v % 250) }, p = plan(o.mode), z = p[p.length - 1], e = (Date.now() - start) / 1e3;
    return e < -150 || e > z.off + z.lim ? null : o;
  };
  let cutAt = 0;
  const CUT = {}, cut = (c) => {
    let x = CUT[c];
    if (!x || Date.now() - x.at > 24e5) {
      x = CUT[c] = [0, 0, 0, 0, 0];
      x.at = Date.now();
    }
    return x;
  }, off = (c, p, i) => p[i].off - (c ? cut(c).slice(0, i).reduce((a, b) => a + b, 0) : 0), over = (o) => {
    const p = plan(o.mode), i = p.length - 1;
    return (Date.now() - o.start) / 1e3 > off(o.code, p, i) + p[i].lim - cut(o.code)[i];
  };
  let left = 0, R = {}, scr = "home", msg = "", hyp = 0, busy = 0;
  const cl = { x: 0, y: 9, z: 0, lx: 0, ly: 0, lz: 0, h: 0 };
  let shot = { k: "chase", f: 0, t: 0 };
  const clock = () => (Date.now() - R.t0) / 1e3;
  const byGrid = (a, b) => {
    const p = (u) => R.ix && S.cup.tab[u] ? S.cup.tab[u].p : 0, h = (u) => {
      let x = R.code * 7 + R.ix * 131;
      for (let i = 0; i < u.length; i++) x = (x * 31 + u.charCodeAt(i)) % 1000003;
      return x;
    };
    return p(a) - p(b) || h(a) - h(b) || (a < b ? -1 : 1);
  };
  const attract = () => begin2({ attract: 1, mode: S.mode < 5 ? S.mode : S.track % 5, lvl: 1, bots: 2, start: Date.now() - 2e4, code: 0 }, false);
  let shake = 0;
  let hapL = null, bumpAt = 0, tws = 0;
  const tick = () => {
    try {
      if (!hapL) {
        hapL = document.createElement("label");
        hapL.setAttribute("aria-hidden", "true");
        hapL.style.cssText = "position:fixed;left:-99px;top:0;width:1px;height:1px;overflow:hidden;opacity:0;pointer-events:none";
        hapL.innerHTML = '<input type="checkbox" switch tabindex="-1">';
        hapL.addEventListener("click", (e) => e.stopPropagation());
        document.body.appendChild(hapL);
      }
      hapL.click();
    } catch (e) {
    }
  };
  const crunch = (k) => {
    if (!ac || S.mute) return;
    try {
      const T = ac.currentTime, n = ac.createBuffer(1, ac.sampleRate * 0.25, ac.sampleRate), d = n.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3);
      const q = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
      q.buffer = n;
      f.type = "lowpass";
      f.frequency.value = 500 + k * 1300;
      g.gain.value = 0.25 + k * 0.45;
      q.connect(f).connect(g).connect(ac.destination);
      q.start(T);
    } catch (e) {
    }
    beep(150, 0.12);
  };
  const HELP = [[0.1, 0.84, 0.53, 1.05], [0.42, 1, 0.69, 1.34], [0.52, 1, 0.78, 1.46]];
  const bump = (k) => {
    const n = performance.now();
    if (n - bumpAt < 320) return;
    bumpAt = n;
    k = clamp(k, 0.15, 1);
    shake = Math.max(shake, 0.35 + k * 0.65);
    crunch(k);
    const b = $("#bang");
    if (b) {
      b.style.transition = "none";
      b.style.opacity = 0.35 + k * 0.6;
      b.offsetWidth;
      b.style.transition = "opacity .45s";
      b.style.opacity = 0;
    }
    if (!S.vib) return;
    if (navigator.vibrate) navigator.vibrate(k > 0.55 ? [80, 30, 70] : Math.round(35 + k * 50));
    else for (let i = 0; i < (k > 0.55 ? 3 : 1); i++) setTimeout(tick, i * 70);
  };
  const ahead = () => {
    let s = 0, k = 0;
    for (const p of peers.values()) if (same(p)) {
      k = 1;
      s = Math.max(s, p.f ? R.laps * R.t.L : p.s);
    }
    if (!k) for (const b of R.bots) s = Math.max(s, b.s);
    return Math.min(s, R.laps * R.t.L);
  };
  const towed = (m) => {
    if (m.v < 22) return 0;
    const q = (x, z, v) => {
      const dx = x - m.x, dz = z - m.z;
      if (dx * dx + dz * dz > 700 || v < 15) return 0;
      const f = dx * Math.sin(m.h) + dz * Math.cos(m.h), l = dx * Math.cos(m.h) - dz * Math.sin(m.h);
      return f > 3.2 && f < 25 && Math.abs(l) < 2.1;
    };
    for (const b of R.bots) if (q(b.x, b.z, b.v || 0)) return 1;
    for (const p of peers.values()) if (same(p) && !p.f && q(p.x, p.z, p.v)) return 1;
    return 0;
  };
  let sayT = 0;
  const say = (s, ms) => {
    const e = $("#mid");
    if (e && e.textContent != s) e.textContent = s;
    sayT = performance.now() + ms;
  };
  const list = (fin) => {
    const E = R.code ? R.q.lim - cut(R.code)[R.ix] : 1e9, e = fin ? Math.min(clock(), E) : clock(), l = R.bots.map((b) => ({ k: b.id, n: b.n, av: b.av, s: b.s, f: e >= b.fin || fin && R.solo ? b.fin : 0, o: b }));
    if (R.me) l.push({ k: S.uid, n: nick || S.name || "You", av: S.av, s: R.me.prog, f: R.me.fin || 0, me: 1, o: R.me });
    if (!R.solo) {
      for (const p of peers.values()) if (same(p)) l.push({ k: p.u, n: p.n, av: p.av, s: p.s, f: p.f, live: 1, o: p });
    }
    if (fin && !R.solo) {
      for (const x of gone()) if (x.f) l.push({ k: x.u, n: x.n, av: x.av, s: x.s, f: x.f, live: 1, o: x });
    }
    if (fin && R.code) {
      for (const x of l) if (x.f > E + 0.6) x.f = 0;
    }
    return l.sort((a, b) => a.f && b.f ? a.f - b.f || (a.k < b.k ? -1 : 1) : a.f ? -1 : b.f ? 1 : b.s - a.s);
  };
  const table = () => Object.values(S.cup.tab).sort((a, b) => b.p - a.p || b.w - a.w);
  const ord = (n) => n + (["th", "st", "nd", "rd"][n % 100 > 10 && n % 100 < 14 ? 0 : n % 10] || "th"), fmt = (s) => Math.floor(s / 60) + ":" + (s % 60 < 10 ? "0" : "") + (s % 60).toFixed(1);
  const arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 4L7 12l8 8"/></svg>';
  const wsvg = (id) => `<svg id="${id}" viewBox="0 0 100 100"><g><path d="M50 7a43 43 0 1 1-.01 0z" fill="rgba(10,12,16,.35)" stroke="#15171c" stroke-width="12"/><path d="M50 7a43 43 0 1 1-.01 0z" fill="none" stroke="#3a3f48" stroke-width="2"/><path d="M13 52l24-6h26l24 6-24 10-6 28H43l-6-28z" fill="#1d2026" stroke="#3a3f48"/><circle cx="50" cy="55" r="9" fill="#f04a23"/><rect x="45" y="1" width="10" height="12" rx="2" fill="#f04a23"/></g></svg>`;
  const put = (id, s) => {
    if (R.txt[id] !== s) {
      R.txt[id] = s;
      const e = $(id);
      if (e) e.textContent = s;
    }
  };
  let hudAt = 0, mapAt = 0;
  const V3 = new THREE.Vector3();
  const SH = ["chase", "heli", "side", "chase", "whole", "front"];
  const smoke = (x, y, z) => {
    const p = WD.smk.geometry.attributes.position, i = WD.si = (WD.si + 1) % WD.SN;
    p.setXYZ(i, x + (Math.random() - 0.5) * 0.5, y + 0.25, z + (Math.random() - 0.5) * 0.5);
  };
  const dm3 = new THREE.Object3D(), LC = [lc(3526783), lc(16760878), lc(16722458)];
  const box = document.createElement("div");
  box.style.cssText = "position:fixed;left:0;top:0;right:0;bottom:0;visibility:hidden;pointer-events:none;z-index:-1";
  document.body.appendChild(box);
  let bw = 0, bh = 0;
  const unzoom = () => {
    const v = window.visualViewport, m = $("meta[name=viewport]");
    if (!v || v.scale < 1.02 || scr != "race" || unzoom.t) return;
    unzoom.t = 1;
    const c = m.content;
    m.content = c + ",minimum-scale=1,user-scalable=no";
    setTimeout(() => {
      m.content = c;
      unzoom.t = 0;
    }, 400);
  };
  const fit = () => {
    if (scr == "race" && (scrollX || scrollY)) scrollTo(0, 0);
    unzoom();
    if (box.clientWidth != bw || box.clientHeight != bh) size2();
  };
  for (const k of ["resize", "orientationchange", "pageshow"]) addEventListener(k, () => [0, 120, 400, 1e3].forEach((t) => setTimeout(fit, t)));
  (_a = window.visualViewport) == null ? void 0 : _a.addEventListener("resize", () => setTimeout(fit, 60));
  setInterval(fit, 300);
  const np = { passive: false }, race = () => scr == "race" && !R.watch && !R.attract;
  for (const k of ["gesturestart", "gesturechange"]) document.addEventListener(k, (e) => e.preventDefault(), np);
  document.addEventListener("touchstart", (e) => {
    if (race() && !e.target.closest("[data-a]") && e.cancelable) e.preventDefault();
  }, np);
  document.addEventListener("touchmove", (e) => {
    if ((race() || e.touches.length > 1) && e.cancelable) e.preventDefault();
  }, np);
  document.addEventListener("dblclick", (e) => e.preventDefault());
  const arm = () => {
    try {
      if (!(history.state && history.state.sofa)) history.pushState({ sofa: 1 }, "");
    } catch (e) {
    }
  };
  addEventListener("click", arm);
  addEventListener("popstate", () => {
    if (scr == "home") return;
    const q = document.querySelector(".party button");
    if (q) q.click();
    else if (scr == "race") say("Tap the arrow to leave", 1500);
    else {
      act.back();
      draw2();
    }
    arm();
  });
  $("#gl").addEventListener("webglcontextlost", (e) => {
    e.preventDefault();
    let n = 0;
    try {
      n = +sessionStorage.getItem("gl") || 0;
      sessionStorage.setItem("gl", n + 1);
    } catch (x) {
    }
    if (n > 2) return;
    S.gfx = 0;
    save();
    const go2 = () => document.hidden ? document.addEventListener("visibilitychange", go2, { once: true }) : location.reload();
    setTimeout(go2, 300);
  });
  const rot13 = (t) => t.replace(/[a-z]/g, (c) => String.fromCharCode((c.charCodeAt(0) - 84) % 26 + 97)), okName = (n) => {
    const t = rot13(n.toLowerCase().replace(/[013457$@!|]/g, (c) => ({ 0: "o", 1: "i", 3: "e", 4: "a", 5: "s", 7: "t", "$": "s", "@": "a", "!": "i", "|": "i" })[c]));
    return !/shpx|phag|avttre|avttn|snttbg|onfgneq|juber|fyhg|qvpxurnq|ergneq|fcnfgvp|uvgyre|ovgpu/.test(t.replace(/[^a-z]/g, "")) && !t.split(/[^a-z]+/).some((w) => /^(fuvg|fuvggl|fuvgurnq|jnax|jnaxre|cvff|cvffrq|cvffsyncf|chffl|cbea|cnxv|xvxr|gjng|pbpx|encvfg|cnrqb|crqb)$/.test(w));
  };
  const btn = (a, t, c = "", v = "") => `<button data-a="${a}" data-v="${v}" class="${c}">${t}</button>`, bk = `<button class="back" data-a="back" aria-label="Back">${arrow}</button>`;
  const sheet = (h, b, k = "") => `<div class="wrap"><div class="sheet ${k}"><div class="row">${bk}<h2>${h}</h2></div>${b}</div></div>`;
  const mini = (t, i) => `<button data-a="mode" data-v="${i}" class="tk" aria-pressed="${S.mode == i}"><svg viewBox="0 0 208 208"><polygon points="${t.pt.filter((_, j) => j % 3 == 0).map((p) => t.mp(p.x, p.z).map((v) => v.toFixed(0)).join()).join(" ")}" fill="none" stroke="${t.c}" stroke-width="13" stroke-linejoin="round"/></svg><b>${t.n}</b><small>${S.best[i + "_" + LAPS] ? "Best " + fmt(S.best[i + "_" + LAPS]) : LAPS + " laps"}</small></button>`;
  const PH = '<svg viewBox="0 0 120 90" class="pic" aria-hidden="true"><g class="tw"><rect x="16" y="22" width="88" height="46" rx="9" fill="#0b0d12" stroke="#f3f4f6" stroke-width="4"/><path d="M60 30l-9 32h18z" fill="#59606c"/><path d="M60 34v6M60 46v6M60 57v4" stroke="#f3f4f6" stroke-width="2.4"/><rect x="51" y="50" width="18" height="10" rx="3" fill="#f04a23"/></g></svg>', TH = '<svg viewBox="0 0 120 90" class="pic" aria-hidden="true"><g class="tw"><circle cx="60" cy="45" r="30" fill="none" stroke="#f3f4f6" stroke-width="8"/><path d="M32 42h56M60 46v28" stroke="#f3f4f6" stroke-width="7"/><circle cx="60" cy="45" r="8" fill="#f04a23"/></g></svg>';
  const LINE = `<svg viewBox="0 0 120 90" class="pic" aria-hidden="true"><path d="M20 84Q30 30 104 20" fill="none" stroke="#35d07f" stroke-width="9" stroke-dasharray="14 9"/><path d="M34 50Q48 27 104 20" fill="none" stroke="#ff2a1a" stroke-width="9" stroke-dasharray="14 9"/></svg>`;
  const tipsH = () => PC ? `<div id="tips" class="pc"><div><span class="cap"><kbd>←</kbd><kbd>→</kbd></span><b>Steer</b></div><div><span class="cap"><kbd>↑</kbd><kbd>↓</kbd></span><b>Go and brake</b></div><div>${LINE}<b>Line goes red? Brake!</b></div><p><span>Or hold the mouse button to go, and slide it left or right to steer</span></p></div>` : `<div id="tips" class="${Math.max(innerWidth, innerHeight) < 780 ? Math.max(innerWidth, innerHeight) < 640 ? "nar xs" : "nar" : ""}"><div>${tiltOK() ? PH : TH}<b>${tiltOK() ? "Twist the phone to steer" : "Drag the wheel to steer"}</b></div><div><span class="gob">Go</span><b>${S.auto ? "Your car drives by itself" : "Hold Go with your thumb"}</b></div><div>${LINE}<b>Line goes red? Brake!</b></div></div>`;
  const seg = (a, l, cur, off2 = 0) => `<div class="seg">${l.map((x, i) => btn(a, x, cur == i + off2 ? "on" : "", i + off2)).join("")}</div>`;
  const rowsH = (l, f, w = l.length > (R.watch ? 11 : 9)) => `<div class="tab ${w ? "two" : ""}" style="--r:${w ? Math.ceil(l.length / 2) : Math.max(6, l.length)}">${l.map((x, j) => `<div class="${x.me ? "me" : ""}"><em>${j + 1}</em><i style="background:${COL[x.av]}"></i><span>${esc(x.n)}</span><b>${f(x, j)}</b></div>`).join("")}</div>`;
  const load = (f) => {
    busy = 1;
    $("#load").hidden = false;
    requestAnimationFrame(() => setTimeout(() => {
      try {
        f();
      } finally {
        busy = 0;
        $("#load").hidden = true;
      }
    }, 30));
  };
  const go = (o, me) => {
    var _a2;
    audio();
    S.tv = scr == "tv" || S.tv && !me;
    scr = "race";
    msg = "";
    draw2();
    load(() => {
      let ix = 0;
      if (!o.solo) {
        const p = plan(o.mode), e = (Date.now() - o.start) / 1e3;
        while (ix < p.length - 1 && e > off(o.code, p, ix) + p[ix].lim - cut(o.code)[ix]) ix++;
      }
      begin2(o, me, ix);
      size2();
    });
    try {
      (_a2 = navigator.wakeLock) == null ? void 0 : _a2.request("screen").catch(() => {
      });
    } catch (e) {
    }
  };
  let from = "home", adv = 0, ask = 0, prac = 0;
  const SHOW = window.PARTY ? "../showdown/" : /\/racing\//.test(location.pathname) ? "../index.html" : "";
  const short = () => ask || !S.sc && TOUCH;
  const need = (d, nm) => {
    from = d;
    tmsg = "";
    msg = "";
    ask = nm && !S.name ? 1 : 0;
    scr = ask ? "me" : !S.sc && TOUCH ? "ctl" : d;
  }, TOUCH = FINGERS;
  const lobbyTV = () => {
    try {
      return window.PARTY && PARTY.host && JSON.parse(localStorage.getItem("sofa1") || "{}").role == "tv";
    } catch (e) {
      return false;
    }
  };
  const readName = () => {
    const e = $("#name");
    if (e) {
      const v = e.value.trim();
      msg = "";
      if (!okName(v)) {
        msg = "Pick a friendlier name. Everyone will see it.";
        e.value = "";
      } else if (v || !S.name) S.name = v;
      save();
    }
  }, toAttract = () => {
    if (!R.attract) load(attract);
  };
  const awake = () => {
    var _a2;
    try {
      (_a2 = navigator.wakeLock) == null ? void 0 : _a2.request("screen").catch(() => {
      });
    } catch (e) {
    }
  };
  const PARTY_IN = () => !!(window.PARTY && PARTY.joined);
  const act = {
    crew() {
      S.tv = false;
      if (!ntv) setNt("1");
      need("crew", 1);
      awake();
      toAttract();
      tx(1);
    },
    crewgo(v) {
      if (v) S.mode = +v;
      tmsg = "";
      if (!S.name) {
        act.crew();
        return;
      }
      const i = invite();
      if (i && i.p.race != left) {
        act.joinlive();
        return;
      }
      go(mkc(15), true);
    },
    share() {
      const u = PARTY.url, t = "Race me! Tap to join:";
      if (navigator.share) navigator.share({ title: "Sofa Grand Prix", text: t, url: u }).catch(() => {
      });
      else {
        const ok = () => {
          tmsg = "Link copied. Now paste it to your friends";
          if (scr == "crew") draw2();
        };
        navigator.clipboard ? navigator.clipboard.writeText(u).then(ok, () => PARTY.open()) : PARTY.open();
      }
    },
    next() {
      if (!S.name || msg) {
        msg = msg || "Type your name first.";
        return;
      }
      need(from, 1);
      toAttract();
    },
    pick(v) {
      if (v == "thumb") {
        act.thumb();
        act.ctlgo();
      } else tiltOn();
    },
    ctlgo() {
      S.sc = 1;
      tmsg = "";
      scr = from;
      toAttract();
      tx(1);
    },
    adv() {
      adv = 1;
    },
    twist() {
      if (barred) {
        S.ctl = "thumb";
        barred = 0;
      }
    },
    prac() {
      need("setup");
      toAttract();
    },
    games() {
      save();
      location.href = SHOW;
    },
    to(v) {
      ask = 0;
      if (v == "me") from = scr;
      scr = v;
      msg = "";
      tmsg = "";
      toAttract();
    },
    back() {
      if (scr == "results" && R.code) left = R.code;
      if (prac && SHOW && (scr == "setup" || scr == "ctl")) {
        act.games();
        return;
      }
      if (scr == "tv" && lobbyTV()) {
        PARTY.move("show");
        return;
      }
      if (S.tv && window.PARTY && PARTY.host && scr != "tv") {
        scr = "tv";
        msg = "";
        toAttract();
        tx(1);
        return;
      }
      if (scr == "crew" && ntv == "show") {
        setNt("");
        location.href = SHOW;
        return;
      }
      if (scr == "crew") setNt("");
      if (nt() && (scr == "setup" || scr == "results")) {
        scr = "crew";
        msg = "";
        tmsg = "";
        toAttract();
        tx(1);
        return;
      }
      if (scr == "ctl" || scr == "me" && short()) {
        scr = PARTY_IN() ? "me" : "home";
        if (scr == "home") setNt("");
        msg = "";
        tmsg = "";
        toAttract();
        return;
      }
      if (scr == "me") adv = 0;
      scr = scr == "me" ? from : "home";
      if (scr == "home") S.tv = false;
      if (scr == "results") scr = "setup";
      msg = "";
      tmsg = "";
      toAttract();
      tx(1);
    },
    party() {
      PARTY.open();
    },
    joinp() {
      PARTY.ask();
    },
    tv() {
      setNt("");
      S.tv = true;
      scr = "tv";
      toAttract();
      tx(1);
    },
    av(v) {
      S.av = +v;
    },
    tilt() {
      tiltOn();
    },
    thumb() {
      S.ctl = "thumb";
      tmsg = "";
      if (S.pre) {
        S.auto = S.pre.auto;
        S.hl = S.pre.hl;
        S.pre = null;
      }
    },
    sens(v) {
      S.sens = +v;
    },
    hl(v) {
      S.hl = +v;
    },
    gfx(v) {
      S.gfx = +v;
      pr = PR();
      capd = false;
      wti = -1;
      load(() => {
        attract();
        size2();
      });
    },
    tog(v) {
      S[v] = !S[v];
    },
    mode(v) {
      S.mode = +v;
      if (v < 5) {
        S.track = +v;
        load(attract);
      }
    },
    lvl(v) {
      S.lvl = +v;
    },
    bots(v) {
      S.bots = +v;
    },
    solo() {
      go({ solo: 1, sid: Date.now(), code: 0, mode: modeNow(), lvl: S.lvl, bots: S.bots, start: Date.now() + 5600 }, true);
    },
    nextsolo() {
      const o = R;
      scr = "race";
      load(() => {
        begin2({ solo: 1, sid: o.sid, code: 0, mode: o.mode, lvl: o.lvl, bots: o.bi, start: Date.now() + 4600 }, true, o.ix + 1);
        size2();
      });
    },
    all() {
      const t = S.tv && R.watch, i = invite();
      if (i && racing(i.p.race)) {
        act.joinlive();
        return;
      }
      go(mkc(scr == "results" || window.PARTY && PARTY.count ? 15 : 38), !t);
    },
    tvstart(v) {
      S.mode = +v || 5;
      go(mkc(window.PARTY && PARTY.count ? 15 : 45), false);
    },
    racego() {
      const i = invite();
      if (i && racing(i.p.race)) {
        act.joinlive();
        return;
      }
      if (S.mode < 5) S.mode = 5;
      go(mkc(15), true);
    },
    mv() {
      PARTY.move("show");
    },
    join() {
      const r = rd(+$("#code").value);
      r ? go(r, true) : msg = "That code isn't live. Ask for a new one.";
    },
    watch() {
      const r = rd(+$("#code").value);
      r ? go(r, false) : msg = "That code isn't live. Ask for a new one.";
    },
    joinlive() {
      const i = invite();
      left = 0;
      if (i) go(i.r, !(scr == "tv" || R.watch && !R.attract));
    },
    endrace() {
      const c = cut(R.code);
      c[R.ix] = Math.max(c[R.ix], +(R.q.lim - clock() - 0.4).toFixed(1));
      tx(1);
    },
    skipnext() {
      const c = cut(R.code);
      c[R.ix] = Math.max(c[R.ix], +(R.q.lim + GAP - (Date.now() - R.start) / 1e3 + off(R.code, R.pl, R.ix) - 6).toFixed(1));
      cutAt = performance.now();
      tx(1);
    },
    quit() {
      left = R.code;
      const tv = S.tv, s = R.solo;
      scr = tv ? "tv" : nt() ? "crew" : s ? "setup" : "home";
      hud.hidden = true;
      size2();
      load(attract);
    }
  };
  addEventListener("click", (e) => {
    const b = e.target.closest("[data-a]");
    if (!b) {
      if (scr == "race" && R.watch && !R.attract) {
        hyp ^= 1;
        cl.snap = 1;
        shot.t = 0;
      }
      return;
    }
    audio();
    readName();
    act[b.dataset.a](b.dataset.v);
    save();
    draw2();
  });
  addEventListener("change", (e) => {
    if (e.target.id == "name" && okName(e.target.value)) readName();
  });
  addEventListener("keydown", (e) => {
    if (e.target.tagName == "INPUT") {
      if (e.key == "Enter" && e.target.id == "code") $("[data-a=join]").click();
      return;
    }
    K[e.code] = 1;
    if (scr == "race" && /Arrow|Space/.test(e.code)) e.preventDefault();
    if (e.code == "Escape" && scr == "race") $("[data-a=quit]").click();
  });
  addEventListener("keyup", (e) => K[e.code] = 0);
  addEventListener("blur", () => {
    for (const k in K) K[k] = 0;
  });
  const along = (e) => rot ? e.clientY * rot : e.clientX, ptr = /* @__PURE__ */ new Map();
  hud.addEventListener("pointerdown", (e) => {
    const b = e.target.closest("[data-b]"), w = e.target.closest("#wheel");
    if (b) {
      e.preventDefault();
      B[b.dataset.b] = 1;
      b.classList.add("dn");
      ptr.set(e.pointerId, { b });
    } else if (w) {
      e.preventDefault();
      ptr.set(e.pointerId, { w: 1, o: along(e) });
    }
    audio();
  });
  addEventListener("pointermove", (e) => {
    var _a2;
    const p = ptr.get(e.pointerId);
    if (p == null ? void 0 : p.w) {
      (_a2 = p.o) != null ? _a2 : p.o = along(e);
      const v = (along(e) - p.o) / (p.m ? 120 : 52);
      thumbV = clamp(Math.sign(v) * Math.pow(Math.min(1, Math.abs(v)), 1.25), -1, 1);
    }
  });
  if (PC) addEventListener("pointerdown", (e) => {
    if (e.pointerType != "mouse" || e.button || !race() || e.target.closest("[data-a],#bbo,#bdr,#bbr,.party")) return;
    e.preventDefault();
    const b = $("#bgo");
    B.go = 1;
    b.classList.add("dn");
    ptr.set(e.pointerId, { w: 1, m: 1, b, o: along(e) });
    audio();
  });
  const up = (e) => {
    const p = ptr.get(e.pointerId);
    if (!p) return;
    ptr.delete(e.pointerId);
    if (p.b) {
      B[p.b.dataset.b] = 0;
      p.b.classList.remove("dn");
    }
    if (p.w) thumbV = 0;
  };
  addEventListener("pointerup", up);
  addEventListener("pointercancel", up);
  addEventListener("contextmenu", (e) => {
    if (e.target.tagName != "INPUT") e.preventDefault();
  });
  try {
    if (sessionStorage.getItem("sofaTv")) {
      sessionStorage.removeItem("sofaTv");
      S.tv = true;
      scr = "tv";
      save();
    } else if (window.PARTY) {
      if (PARTY.host && S.tv) scr = "tv";
      else S.tv = false;
      if (nt()) {
        if (S.name) scr = "crew";
        else {
          from = "crew";
          ask = 1;
          scr = "me";
        }
      }
    }
  } catch (e) {
  }
  if (S.sc == null && (S.ctl == "tilt" || Object.keys(S.best).length)) S.sc = 1;
  if (window.PARTY) {
    const v = (t) => (t.match(/game\.js\?v=(\w+)/) || [])[1], mine = v(document.documentElement.innerHTML);
    let nw = "";
    setInterval(async () => {
      try {
        if (!nw && mine) {
          const t = v(await (await fetch(location.pathname, { cache: "reload" })).text());
          if (t && t != mine && sessionStorage.getItem("upd") != t) nw = t;
        }
        if (nw && !busy && (scr == "home" || scr == "tv") && !document.querySelector(".party")) {
          sessionStorage.setItem("upd", nw);
          if (scr == "tv") sessionStorage.setItem("sofaTv", 1);
          save();
          location.reload();
        }
      } catch (e) {
      }
    }, 45e3);
  }
  if (window.PARTY) setInterval(() => {
    if (scr != "race") liveUI2();
  }, 1e3);
  if (window.PARTY) PARTY.onleave = () => {
    const o = JSON.parse(localStorage.getItem("sofa1") || "{}");
    if (PARTY.host) {
      o.role = "tv";
      o.hp = !S.tv && !!S.name;
      if (S.name && !o.name) o.name = S.name;
    } else {
      o.role = "phone";
      o.solo = 0;
      if (S.name) {
        o.name = S.name;
        o.av = S.av;
        o.avp = 1;
        o.pc = PARTY.code;
      }
    }
    localStorage.setItem("sofa1", JSON.stringify(o));
  };
  addEventListener("visibilitychange", () => {
    var _a2;
    if (!document.hidden && scr != "home") try {
      (_a2 = navigator.wakeLock) == null ? void 0 : _a2.request("screen").catch(() => {
      });
    } catch (e) {
    }
  });
  if (window.IS_TV) {
    S.gfx = 0;
    pr = PR();
    S.tv = true;
    scr = "tv";
  } else if (window.PARTY && PARTY.joined && (!S.name || !S.sc && TOUCH)) {
    if (!S.name) S.av = Math.floor(Math.random() * 16);
    need("home", 1);
  }
  try {
    prac = sessionStorage.getItem("sofaPrac") == "1" ? 1 : 0;
    sessionStorage.removeItem("sofaPrac");
    if (prac) {
      if (window.PARTY && PARTY.joined || window.IS_TV) prac = 0;
      else {
        S.tv = false;
        setNt("");
        need("setup");
      }
    }
  } catch (e) {
  }
  draw2();
  load(() => {
    attract();
    size2();
    requestAnimationFrame(frame2);
  });
}
