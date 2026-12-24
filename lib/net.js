(function() {
  var GAME = document.documentElement.getAttribute("data-game") || "x", real = Date.now.bind(Date), off = 0;
  Date.now = function() {
    return real() + off;
  };
  var AB = "BCDFGHJKLMNPQRSTVWXZ", mk = function() {
    for (var s = "", i = 0; i < 4; i++) s += AB[Math.floor(Math.random() * AB.length)];
    return s;
  };
  var get = function(k) {
    try {
      return localStorage.getItem(k);
    } catch (e) {
      return null;
    }
  }, set = function(k, v) {
    try {
      localStorage.setItem(k, v);
    } catch (e) {
    }
  };
  var h = (location.hash || "").slice(1).toUpperCase().replace(/[^A-Z]/g, "").slice(0, 4), code = h.length == 4 ? h : "", host = !code || get("sofa-host") == code;
  if (!code) {
    code = get("sofa-host") || mk();
    set("sofa-host", code);
    try {
      history.replaceState(null, "", "#" + code);
    } catch (e) {
      location.hash = code;
    }
  }
  var my = {}, all = {}, cb = null, open = false, peer = null, conn = null, conns = {}, dirty = false, last = 0, best = 1e9, me = "", st = "Connecting…", seq = 0, rs = 0;
  var P = window.PARTY = { code, host, joined: !host, count: 0, url: location.href.split("#")[0] + "#" + code, open: sheet, status: function() {
    return st;
  } };
  window.IS_TV = /Tizen|SMART-?TV|Web0S|HbbTV/i.test(navigator.userAgent);
  var fire = function() {
    var l = [], n2 = 0;
    for (var k in all) {
      if (k != me) {
        l.push({ peer: k, by: null, sameTab: false, isMe: false, kind: "viewer", presence: all[k] });
        n2++;
      }
    }
    P.count = n2;
    if (cb) cb({ peers: l.concat([{ peer: me || "me", sameTab: true, isMe: true, kind: "viewer", presence: my }]) });
    paint();
  };
  var cfg = function() {
    var c = get("sofa-peercfg");
    try {
      c = c && JSON.parse(c);
    } catch (e) {
      c = null;
    }
    return c || {};
  };
  var ID = "sofa-" + GAME + "-" + code;
  var clean = function(d2) {
    return d2 && typeof d2 == "object" ? d2 : {};
  };
  function startHost() {
    me = "h";
    peer = new Peer(ID, cfg());
    peer.on("open", function() {
      st = "Party is open";
      open = true;
      paint();
    });
    peer.on("connection", function(c) {
      c.on("open", function() {
        if (Object.keys(conns).length > 19) {
          c.close();
          return;
        }
        conns[c.peer] = { c, q: 0 };
        dirty = true;
      });
      c.on("data", function(d2) {
        if (!d2) return;
        if (d2.t) {
          try {
            c.send({ t: d2.t, h: real() });
          } catch (e) {
          }
          return;
        }
        if (d2.p && conns[c.peer]) {
          if (d2.q < conns[c.peer].q) return;
          conns[c.peer].q = d2.q;
          conns[c.peer].at = real();
          all[c.peer] = clean(d2.p);
          dirty = true;
          fire();
        }
      });
      var bye = function() {
        delete conns[c.peer];
        delete all[c.peer];
        dirty = true;
        fire();
      };
      c.on("close", bye);
      c.on("error", bye);
    });
    peer.on("disconnected", function() {
      if (!peer.destroyed) setTimeout(function() {
        try {
          peer.reconnect();
        } catch (e) {
        }
      }, 1500);
    });
    peer.on("error", function(e) {
      if (e.type == "unavailable-id") {
        st = "Reopening the party…";
        paint();
        peer.destroy();
        setTimeout(startHost, 2500);
      } else if (e.type == "network" || e.type == "server-error" || e.type == "socket-error") {
        st = "No internet connection to open the party";
        paint();
        if (!open) {
          peer.destroy();
          setTimeout(startHost, 4e3);
        }
      }
    });
  }
  var heard = 0;
  if (!host) setInterval(function() {
    if (!conn || real() - heard < (open ? 7e3 : 8e3)) return;
    var c = conn;
    conn = null;
    open = false;
    st = "Reconnecting…";
    try {
      c.close();
    } catch (e) {
    }
    if (peer && !peer.destroyed && peer.disconnected) try {
      peer.reconnect();
    } catch (e) {
    }
    fire();
    setTimeout(link, 300);
  }, 1500);
  function startJoin() {
    peer = new Peer(void 0, cfg());
    peer.on("open", function(id) {
      me = id;
      link();
    });
    peer.on("error", function(e) {
      st = e.type == "peer-unavailable" ? "Waiting for the host to open the game…" : "Trying to connect…";
      paint();
      if (e.type == "peer-unavailable") setTimeout(link, 2e3);
      else if (peer.destroyed || e.type == "network" || e.type == "server-error" || e.type == "socket-error") {
        try {
          peer.destroy();
        } catch (x2) {
        }
        setTimeout(startJoin, 3e3);
      }
    });
    peer.on("disconnected", function() {
      setTimeout(function() {
        try {
          if (!peer.destroyed) peer.reconnect();
        } catch (e) {
        }
      }, 1500);
    });
  }
  function link() {
    if (!peer || peer.destroyed || conn && conn.open) return;
    heard = real();
    var c = conn = peer.connect(ID, { reliable: false, serialization: "json" });
    c.on("open", function() {
      st = "You are in the party";
      open = true;
      best = 1e9;
      rs = 0;
      paint();
      var n2 = 0, ping = function() {
        if (!c.open || n2++ > 9) return;
        c.send({ t: real() });
        setTimeout(ping, n2 < 6 ? 180 : 900);
      };
      ping();
      send(true);
    });
    c.on("data", function(d2) {
      if (conn != c || !d2) return;
      heard = real();
      if (d2.t) {
        var r = real() - d2.t;
        if (r < best) {
          best = r;
          off = Math.round(d2.h + r / 2 - real());
        }
        return;
      }
      if (d2.a) {
        if (d2.q < rs) return;
        rs = d2.q;
        var o = {};
        d2.a.forEach(function(x2) {
          o[x2[0]] = clean(x2[1]);
        });
        all = o;
        fire();
      }
    });
    var again = function() {
      if (conn != c) return;
      conn = null;
      open = false;
      all = {};
      st = "Reconnecting…";
      fire();
      setTimeout(link, 1500);
    };
    c.on("close", again);
    c.on("error", again);
  }
  function send(f) {
    var n2 = real();
    if (!f && n2 - last < 70) return;
    if (host) {
      if (!dirty && n2 - last < 1e3) return;
      last = n2;
      dirty = false;
      all.h = my;
      var a = [];
      for (var k in all) a.push([k, all[k]]);
      var m = { a, q: ++seq };
      for (var k2 in conns) {
        var c = conns[k2].c;
        if (c.open && (!c.dataChannel || c.dataChannel.bufferedAmount < 6e4)) try {
          c.send(m);
        } catch (e) {
        }
      }
    } else if (conn && conn.open && (dirty || n2 - last > 1e3)) {
      last = n2;
      dirty = false;
      try {
        conn.send({ p: my, q: ++seq });
      } catch (e) {
      }
    }
  }
  setInterval(send, 25);
  setInterval(function() {
    var n2 = real(), k;
    if (host) {
      for (k in conns) if (conns[k].at && n2 - conns[k].at > 9e3) {
        try {
          conns[k].c.close();
        } catch (e) {
        }
        delete conns[k];
        delete all[k];
        dirty = true;
        fire();
      }
    }
  }, 2500);
  var room = { presence: function(p) {
    for (var k in p) if (p[k] === null) delete my[k];
    else my[k] = p[k];
    dirty = true;
    return Promise.resolve();
  }, onPeers: function(f) {
    cb = f;
    setTimeout(fire, 0);
    return function() {
      cb = null;
    };
  }, emit: function() {
    return Promise.resolve();
  }, on: function() {
    return function() {
    };
  }, peers: function() {
    return [];
  }, connected: function() {
    return open;
  } };
  window.claude = { use: function(n2) {
    return Promise.resolve(n2 == "room" ? room : null);
  } };
  var q = qrcode(0, "M");
  q.addData(P.url);
  q.make();
  var n = q.getModuleCount(), d = "";
  for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) if (q.isDark(y, x)) d += "M" + x + " " + y + "h1v1h-1z";
  window.QR = '<svg viewBox="-1 -1 ' + (n + 2) + " " + (n + 2) + '"><path fill="#12151b" d="' + d + '"/></svg>';
  var el = null;
  function paint() {
    if (el) {
      el.querySelector(".ps").textContent = st + (host || open ? ". " + P.count + (P.count == 1 ? " other device" : " other devices") + " here." : "");
    }
  }
  function sheet(cb2) {
    if (el) return;
    el = document.createElement("div");
    el.className = "party";
    el.innerHTML = '<div><h2>Scan to join</h2><div class="pq">' + window.QR + '</div><p>or open <b class="pu"></b></p><p class="ps"></p><button>Close</button></div>';
    el.querySelector(".pu").textContent = P.url.replace(/^https?:\/\//, "");
    document.body.appendChild(el);
    el.addEventListener("click", function(e) {
      e.stopPropagation();
      if (e.target == el || e.target.tagName == "BUTTON") {
        el.remove();
        el = null;
        if (typeof cb2 == "function") cb2();
      }
    });
    ["pointerdown", "pointerup"].forEach(function(t) {
      el.addEventListener(t, function(e) {
        e.stopPropagation();
      });
    });
    paint();
  }
  var css = document.createElement("style");
  css.textContent = ".party{position:fixed;top:0;left:0;right:0;bottom:0;z-index:50;background:rgba(10,10,14,.82);display:flex;align-items:center;justify-content:center;padding:16px;overflow:auto;color:#15171c}.party>div{background:#fff;border-radius:20px;padding:18px 22px;text-align:center;max-width:460px;margin:auto}.party h2{color:#15171c;font-size:28px;margin:0 0 6px}.party p{margin:6px 0;font-size:16px;overflow-wrap:anywhere;color:#15171c}.pq svg{width:min(50vh,72vw,340px);display:block;margin:auto}.party button{background:#15171c!important;color:#fff!important;box-shadow:none;width:100%;border:0;border-radius:12px;min-height:48px;font-size:17px;font-weight:700;margin-top:8px}";
  css.textContent += "@media(max-height:460px){.party{padding:6px}.party>div{padding:8px 18px}.party h2{font-size:20px;margin:0}.party p{margin:2px 0;font-size:14px}.party button{min-height:40px;margin-top:4px}.pq svg{width:44vh}}";
  document.head.appendChild(css);
  if (host) startHost();
  else startJoin();
  addEventListener("hashchange", function() {
    var c = location.hash.slice(1).toUpperCase();
    if (c.length == 4 && c != code) location.reload();
  });
})();
