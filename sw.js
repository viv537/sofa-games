/* keeps the game on the device so it opens instantly and works offline for practice.
   Pages always come from the internet first, so updates arrive straight away. */
var V='f6685790',FILES=['showdown/','racing/','about/','manifest.webmanifest','lib/peerjs.min.js?v=c2c48b56','lib/qrcode.js?v=6e6189e2','lib/net.js?v=11eac6a4','racing/three.min.js?v=eb854986','racing/world.js?v=cdb57c0a','racing/game.js?v=c229ad34','showdown/game.js?v=23cc68e4','fonts/archivo-italic.woff2','fonts/archivo.woff2','fonts/baloo-500.woff2','fonts/baloo-700.woff2','fonts/baloo-800.woff2','fonts/titan.woff2','icons/icon-192.png','icons/icon-180.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open('sofa-'+V).then(function(c){return Promise.all(FILES.map(function(f){return c.add(new Request(f,{cache:'reload'})).catch(function(){})}))}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n.indexOf('sofa-')===0&&n!=='sofa-'+V}).map(function(n){return caches.delete(n)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){var r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
var page=r.mode==='navigate'||/\/$|\.html$/.test(u.pathname),find=function(){return caches.match(r,{ignoreSearch:page})};
if(page){e.respondWith(new Promise(function(ok,no){var t=setTimeout(function(){find().then(function(c){if(c)ok(c)})},4000);fetch(r).then(function(x){clearTimeout(t);if(x.ok){var y=x.clone();caches.open('sofa-'+V).then(function(c){c.put(u.origin+u.pathname,y)})}ok(x)},function(){clearTimeout(t);find().then(function(c){c?ok(c):no(new Error('offline'))})})}));return}
/* everything else carries a version in its name, so a saved copy is always the right one */
e.respondWith(find().then(function(c){return c||fetch(r)}))});
