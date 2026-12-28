(function() {
  var RELAY = "wss://sofa-games.vivekjitparekh123.workers.dev";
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
  var h = (location.hash || "").slice(1).toUpperCase().replace(/[^A-Z]/g, "").slice(0, 4), code = h.length == 4 ? h : "", show = GAME == "show", tvb = /Tizen|SMART-?TV|Web0S|WebOS|HbbTV|BRAVIA|Google ?TV|Android ?TV|CrKey|Roku|NetCast|VIDAA|Viera|PhilipsTV/i.test(navigator.userAgent) || /\bAFT[A-Z]/.test(navigator.userAgent), role = "";
  try {
    role = JSON.parse(get("sofa1") || "{}").role || "";
  } catch (e) {
  }
  var bare = function() {
    try {
      history.replaceState(history.state, "", location.pathname);
    } catch (e) {
    }
  };
  if (show && !tvb && code && get("sofa-host") == code && role != "tv") {
    code = "";
    bare();
  }
  var idle = show && !tvb && !code, host = !idle && (!code || get("sofa-host") == code);
  if (!code && !idle) {
    code = get("sofa-host") || mk();
    set("sofa-host", code);
    try {
      history.replaceState(null, "", "#" + code);
    } catch (e) {
      location.hash = code;
    }
  }
  try {
    RELAY = localStorage.getItem("sofa-relay") || RELAY;
  } catch (e) {
  }
  if (RELAY == "off") RELAY = "";
  var only = /[?&]relay\b/.test(location.search);
  try {
    only = only || sessionStorage.getItem("sofa-only") == "1";
    if (only) sessionStorage.setItem("sofa-only", "1");
  } catch (e) {
  }
  only = only && !!RELAY;
  var my = {}, all = {}, cb = null, open = false, peer = null, conn = null, conns = {}, dirty = false, last = 0, best = 1e9, me = "", st = "Connecting…", seq = 0, rs = 0;
  var P = window.PARTY = {
    code,
    host,
    joined: !host && !idle,
    count: 0,
    url: "",
    open: sheet,
    ask,
    join: function(c) {
      try {
        history.replaceState(history.state, "", location.pathname + "#" + c);
      } catch (e) {
      }
      location.reload();
    },
    status: function() {
      return st;
    },
    why: function() {
      return navigator.onLine === false ? "off" : why;
    },
    route: function() {
      return open && conn ? conn.net ? "net" : "direct" : "";
    },
    linked: function() {
      return open;
    },
    /* the whole party moves between the two games together, keeping the same letters. A phone can ask, the TV decides */
    move: function(g) {
      if (host) {
        my.gt = g;
        dirty = true;
        send(true);
        setTimeout(function() {
          leave(g);
        }, 900);
      } else {
        my.mv = g;
        dirty = true;
      }
    },
    /* start being the TV: opens this device's own party */
    hostUp: function() {
      if (host) return;
      var c = get("sofa-host") || mk();
      set("sofa-host", c);
      try {
        history.replaceState(history.state, "", location.pathname + "#" + c);
      } catch (e) {
      }
      if (!idle) {
        location.reload();
        return;
      }
      idle = false;
      host = true;
      code = c;
      P.code = c;
      P.host = true;
      ID = "sofa-" + GAME + "-" + c;
      mkQR();
      claim();
      startHost();
    }
  };
  window.IS_TV = tvb;
  var gone = 0, OTHER = show ? "race" : "show", DIR = { race: "racing", show: "showdown" };
  function leave(g) {
    if (gone || !DIR[g] || g == GAME) return;
    gone = 1;
    try {
      P.onleave && P.onleave(g);
    } catch (e) {
    }
    location.replace(new URL("../" + DIR[g] + "/", location.href.split("#")[0]).href + "#" + code);
  }
  addEventListener("pageshow", function(e) {
    if (e.persisted) location.reload();
  });
  var fire = function() {
    var l = [], n = 0;
    for (var k in all) {
      if (k != me) {
        l.push({ peer: k, by: null, sameTab: false, isMe: false, kind: "viewer", presence: all[k] });
        n++;
      }
    }
    P.count = n;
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
  var clean = function(d) {
    return d && typeof d == "object" ? d : {};
  };
  var tries = 0, hs = null, hopen = false;
  function heardFrom(c, d) {
    if (!d) return;
    var id = c.peer, k = conns[id];
    if (d.t) {
      try {
        c.send({ t: d.t, h: real() });
      } catch (e) {
      }
      return;
    }
    if (!d.p) return;
    if (!k) {
      if (Object.keys(conns).length > 19) {
        if (!c.no) {
          c.no = 1;
          try {
            c.send({ full: 1 });
          } catch (e) {
          }
          setTimeout(function() {
            c.no = 0;
            c.close();
          }, 400);
        }
        return;
      }
      k = conns[id] = { c, q: 0 };
    }
    k.c = c;
    if (d.q < k.q) return;
    k.q = d.q;
    k.at = real();
    all[id] = clean(d.p);
    if (all[id].mv && !my.gt) P.move(all[id].mv);
    dirty = true;
    fire();
  }
  function goneFrom(c) {
    var k = conns[c.peer];
    if (!k || k.c != c) return;
    delete conns[c.peer];
    delete all[c.peer];
    dirty = true;
    fire();
  }
  function opened() {
    st = "Party is open";
    open = true;
    tries = 0;
    paint();
  }
  function startHost() {
    me = "h";
    relayHost();
    peer = new Peer(ID, cfg());
    peer.on("open", function() {
      hopen = true;
      opened();
    });
    peer.on("connection", function(c) {
      c.on("open", function() {
        dirty = true;
      });
      c.on("data", function(d) {
        heardFrom(c, d);
      });
      c.on("close", function() {
        goneFrom(c);
      });
      c.on("error", function() {
        goneFrom(c);
      });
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
        peer.destroy();
        if (++tries > 26 && !open) {
          set("sofa-host", mk());
          bare();
          location.reload();
          return;
        }
        if (!open) {
          st = "Reopening the party…";
          paint();
        }
        setTimeout(startHost, 2500);
      } else if (e.type == "network" || e.type == "server-error" || e.type == "socket-error") {
        if (!open) {
          st = "No internet connection to open the party";
          paint();
        }
        if (!hopen) {
          peer.destroy();
          setTimeout(startHost, 4e3);
        }
      }
    });
  }
  function relayHost() {
    if (!RELAY || hs) return;
    var key = get("sofa-key");
    if (!key) {
      key = mk() + mk() + mk();
      set("sofa-key", key);
    }
    var g = {}, w;
    try {
      w = hs = new WebSocket(RELAY + "/" + ID + "?role=host&key=" + key);
    } catch (e) {
      return;
    }
    var put = function(m) {
      if (w.readyState == 1) w.send(JSON.stringify(m));
    }, guest = function(id) {
      return g[id] || (g[id] = { peer: id, net: 1, open: true, send: function(m) {
        put({ to: id, m });
      }, close: function() {
        put({ to: id, x: 1 });
      } });
    };
    w.cast = function(m) {
      if (w.readyState == 1 && w.bufferedAmount < 6e4) w.send(JSON.stringify({ m }));
    };
    w.onopen = function() {
      w.ok = 1;
      if (!open) opened();
    };
    w.onmessage = function(e) {
      if (e.data == "pong") return;
      var d;
      try {
        d = JSON.parse(e.data);
      } catch (x) {
        return;
      }
      if (d.o) {
        guest(d.o);
        dirty = true;
      } else if (d.x) {
        if (g[d.x]) {
          goneFrom(g[d.x]);
          delete g[d.x];
        }
      } else if (d.f) heardFrom(guest(d.f), d.m);
    };
    w.onclose = function(e) {
      if (hs == w) hs = null;
      for (var k in g) goneFrom(g[k]);
      if (!P.gone && e.code != 4e3) setTimeout(relayHost, w.ok ? 1500 : 8e3);
    };
  }
  setInterval(function() {
    [hs, rc && rc.w].forEach(function(w) {
      if (w && w.readyState == 1) w.send("ping");
    });
  }, 25e3);
  var full = 0, heard = 0, dc = null, rc = null, rt = 0, lt = 0, why = "", stuck = 0, was = 0, rid = "r" + mk() + mk() + mk();
  try {
    was = sessionStorage.getItem("sofa-was") == code ? 1 : 0;
  } catch (e) {
  }
  var way = function(v) {
    try {
      if (v) sessionStorage.setItem("sofa-way", v);
      return sessionStorage.getItem("sofa-way");
    } catch (e) {
    }
  };
  var again = function(ms) {
    clearTimeout(lt);
    lt = setTimeout(link, ms);
  };
  function up(c, w) {
    if (conn && conn != c && conn.open) {
      if (w == "net") {
        c.close();
        return;
      }
      var o = conn;
      conn = null;
      o.close();
    }
    clearTimeout(rt);
    rt = 0;
    clearTimeout(lt);
    if (rc && rc != c) {
      var x = rc;
      rc = null;
      x.close();
    }
    conn = c;
    me = c.me;
    open = true;
    was = 1;
    stuck = 0;
    why = "";
    try {
      sessionStorage.setItem("sofa-was", code);
    } catch (e) {
    }
    best = 1e9;
    rs = 0;
    heard = real();
    way(w);
    st = "You are in the party";
    paint();
    var n = 0, ping = function() {
      if (conn != c || !c.open || n++ > 9) return;
      try {
        c.send({ t: real() });
      } catch (e) {
      }
      setTimeout(ping, n < 6 ? 180 : 900);
    };
    ping();
    send(true);
  }
  function got(c, d) {
    if (conn != c || !d) return;
    heard = real();
    if (d.full) {
      full = real();
      return;
    }
    if (d.t) {
      var r = real() - d.t;
      if (r < best) {
        best = r;
        off = Math.round(d.h + r / 2 - real());
      }
      return;
    }
    if (d.a) {
      if (d.q < rs) return;
      rs = d.q;
      var o = {};
      d.a.forEach(function(x) {
        o[x[0]] = clean(x[1]);
      });
      all = o;
      if (o.h && o.h.gt) leave(o.h.gt);
      fire();
    }
  }
  function down(c) {
    if (conn != c) return;
    conn = null;
    open = false;
    all = {};
    var f = full;
    full = 0;
    if (f) {
      why = "full";
      st = "This party is full";
    } else st = "Reconnecting…";
    fire();
    again(f ? 15e3 : 600);
  }
  setInterval(function() {
    if (host || !conn || real() - heard < 6e3) return;
    var c = conn;
    down(c);
    try {
      c.close();
    } catch (e) {
    }
    if (peer && !peer.destroyed && peer.disconnected) try {
      peer.reconnect();
    } catch (e) {
    }
  }, 1500);
  var miss = 0;
  function look() {
    if (++miss % 2 || !peer || peer.destroyed) return;
    try {
      var x = peer.connect("sofa-" + OTHER + "-" + code, { reliable: false, serialization: "json" });
      x.on("open", function() {
        leave(OTHER);
      });
    } catch (e) {
    }
  }
  function lookNet() {
    try {
      var w = new WebSocket(RELAY + "/sofa-" + OTHER + "-" + code + "?id=" + rid + "x");
      w.onmessage = function(e) {
        if (e.data == '{"h":1}' && !open) leave(OTHER);
        w.close();
      };
    } catch (e) {
    }
  }
  function startJoin() {
    link();
    peer = new Peer(void 0, cfg());
    peer.on("open", function() {
      if (why == "off") why = "";
      if (!open) direct();
    });
    peer.on("error", function(e) {
      if (e.type == "peer-unavailable") {
        if (("" + e.message).indexOf("sofa-" + OTHER) >= 0) return;
        dc = null;
        if (open) return;
        why = "tv";
        st = "Waiting for the TV to open the game…";
        paint();
        look();
        again(2e3);
      } else {
        if (!open) {
          st = "Trying to connect…";
          if (e.type == "network") why = "off";
          paint();
        }
        if (peer.destroyed || e.type == "network" || e.type == "server-error" || e.type == "socket-error") {
          try {
            peer.destroy();
          } catch (x) {
          }
          setTimeout(startJoin, 3e3);
        }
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
    if (open || P.gone) return;
    direct();
    if (!rt) rt = setTimeout(function() {
      rt = 0;
      net();
    }, only || way() == "net" ? 0 : was ? 900 : 2500);
  }
  function direct() {
    if (only || !peer || peer.destroyed || !peer.open || dc) return;
    var c;
    try {
      c = dc = peer.connect(ID, { reliable: false, serialization: "json" });
    } catch (e) {
      return;
    }
    if (!c) {
      dc = null;
      return;
    }
    c.me = peer.id;
    c.on("open", function() {
      if (dc == c) dc = null;
      up(c, "direct");
    });
    c.on("data", function(d) {
      got(c, d);
    });
    var end = function() {
      if (dc == c) dc = null;
      down(c);
    };
    c.on("close", end);
    c.on("error", end);
    setTimeout(function() {
      if (dc != c || c.open) return;
      dc = null;
      try {
        c.close();
      } catch (e) {
      }
      if (open) return;
      if (!was || ++stuck > 4) {
        why = "net";
        st = "This Wi-Fi is blocking the game";
      } else {
        why = "tv";
        st = "Waiting for the TV to open the game…";
      }
      paint();
      again(300);
    }, 8e3);
  }
  function net() {
    if (!RELAY || rc || open || P.gone) return;
    var id = peer && !peer.destroyed && peer.id || rid, w;
    try {
      w = new WebSocket(RELAY + "/" + ID + "?id=" + id);
    } catch (e) {
      return;
    }
    var c = rc = { w, net: 1, me: id, open: false, send: function(m) {
      if (w.readyState == 1) w.send(JSON.stringify(m));
    }, close: function() {
      if (rc == c) rc = null;
      c.open = false;
      try {
        w.close();
      } catch (e) {
      }
    } }, lk = 0;
    w.onmessage = function(e) {
      if (e.data == "pong") return;
      var d;
      try {
        d = JSON.parse(e.data);
      } catch (x) {
        return;
      }
      if (d.h === 1) {
        clearInterval(lk);
        if (rc == c && !c.open) {
          c.open = true;
          up(c, "net");
        }
      } else if (d.h === 0) {
        c.open = false;
        clearInterval(lk);
        lk = setInterval(function() {
          if (!open && rc == c) lookNet();
          else clearInterval(lk);
        }, 6e3);
        if (conn == c) down(c);
        if (!open) {
          why = "tv";
          st = "Waiting for the TV to open the game…";
          paint();
        }
      } else if (d.m) got(c, d.m);
    };
    w.onclose = function() {
      clearInterval(lk);
      if (rc == c) rc = null;
      c.open = false;
      if (conn == c) down(c);
      else if (!open && !P.gone) again(2500);
    };
  }
  var wake = function() {
    if (host || idle || P.gone) return;
    if (!open) {
      dc = null;
      miss = 0;
      again(100);
    } else if (real() - heard > 2500) {
      var c = conn;
      down(c);
      try {
        c.close();
      } catch (e) {
      }
      again(100);
    }
  };
  addEventListener("online", wake);
  document.addEventListener("visibilitychange", function() {
    if (!document.hidden) setTimeout(wake, 400);
  });
  try {
    navigator.connection && navigator.connection.addEventListener("change", function() {
      setTimeout(wake, 600);
    });
  } catch (e) {
  }
  var lastN = 0, dn = false;
  function send(f) {
    var n = real();
    if (!f && n - last < 70) return;
    if (host) {
      if (!dirty && !dn && n - last < 1e3) return;
      var a = [], k, m, c, nn = 0;
      all.h = my;
      for (k in all) a.push([k, all[k]]);
      m = { a, q: ++seq };
      if (dirty || n - last >= 1e3 || f) {
        last = n;
        if (dirty) dn = true;
        dirty = false;
        for (k in conns) {
          c = conns[k].c;
          if (c.net) continue;
          if (c.open && (!c.dataChannel || c.dataChannel.bufferedAmount < 6e4)) try {
            c.send(m);
          } catch (e) {
          }
        }
      }
      for (k in conns) if (conns[k].c.net) nn++;
      if (!nn) {
        dn = false;
      } else if (dn && n - lastN > 95 || n - lastN > 1e3 || f) {
        lastN = n;
        dn = false;
        if (hs) hs.cast(m);
      }
    } else if (conn && conn.open && (dirty || n - last > 1e3) && (f || !conn.net || n - last > 95)) {
      last = n;
      dirty = false;
      try {
        conn.send({ p: my, q: ++seq });
      } catch (e) {
      }
    }
  }
  setInterval(send, 25);
  setInterval(function() {
    var n = real(), k;
    if (host) {
      for (k in conns) if (conns[k].at && n - conns[k].at > 9e3) {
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
  window.claude = { use: function(n) {
    return Promise.resolve(n == "room" ? room : null);
  } };
  function mkQR() {
    P.url = location.origin + location.pathname + "#" + code;
    var q = qrcode(0, "M");
    q.addData(P.url);
    q.make();
    var n = q.getModuleCount(), d = "";
    for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) if (q.isDark(y, x)) d += "M" + x + " " + y + "h1v1h-1z";
    window.QR = '<svg viewBox="-3 -3 ' + (n + 6) + " " + (n + 6) + '" shape-rendering="crispEdges"><path fill="#fff" d="M-3-3h' + (n + 6) + "v" + (n + 6) + "h-" + (n + 6) + 'z"/><path fill="#000" d="' + d + '"/></svg>';
  }
  if (code) mkQR();
  var bc = null;
  function claim() {
    try {
      bc = bc || new BroadcastChannel("sofa-" + GAME + (host ? "-tv" : "-play"));
      var t = "" + Math.random();
      bc.postMessage(t);
      bc.onmessage = function(e) {
        if (e.data == t || P.gone) return;
        P.gone = true;
        open = false;
        conn = null;
        try {
          peer.destroy();
        } catch (x) {
        }
        if (rc) rc.close();
        if (hs) hs.close();
        all = {};
        fire();
        var o = document.createElement("div");
        o.className = "party";
        o.innerHTML = "<div><h2>Playing in your other tab</h2><p>You can close this one.</p><button>Play here instead</button></div>";
        o.querySelector("button").onclick = function() {
          location.reload();
        };
        document.body.appendChild(o);
      };
    } catch (e) {
    }
  }
  function ask() {
    if (el) return;
    el = document.createElement("div");
    el.className = "party";
    el.innerHTML = `<div><h2>Join the party</h2><p>Point your camera at the square on the TV or your friend's phone, or type the 4 letters next to it.</p><input class="pi" maxlength="4" autocapitalize="characters" autocomplete="off" autocorrect="off" spellcheck="false" aria-label="Party letters" placeholder="ABCD"><p class="pe"></p><button class="pg">Join</button><button class="px">Cancel</button></div>`;
    document.body.appendChild(el);
    var i = el.querySelector(".pi"), shut = function() {
      el.remove();
      el = null;
    }, go = function() {
      var c = i.value.toUpperCase().replace(/[^A-Z]/g, "");
      if (c.length != 4) {
        el.querySelector(".pe").textContent = "It is 4 letters, shown next to the square.";
        return;
      }
      if (c == code && !host) {
        shut();
        return;
      }
      P.join(c);
    };
    el.addEventListener("click", function(e) {
      e.stopPropagation();
      if (e.target.className == "pg") go();
      else if (e.target == el || e.target.className == "px") shut();
    });
    ["pointerdown", "pointerup", "keydown"].forEach(function(t) {
      el.addEventListener(t, function(e) {
        e.stopPropagation();
        if (t == "keydown" && e.key == "Enter") go();
      });
    });
    i.focus();
  }
  var el = null;
  function paint() {
    if (el && el.querySelector(".ps")) {
      el.querySelector(".ps").textContent = open ? (P.count ? P.count + " in so far" : "") + (P.route() == "net" ? ". Connected through the backup route." : "") : st;
    }
  }
  function sheet(cb2) {
    if (el) return;
    el = document.createElement("div");
    el.className = "party";
    el.innerHTML = '<div><h2>Scan to join</h2><div class="pq">' + window.QR + '</div><p>or type these letters</p><div class="pc"></div><p class="pu"></p><p class="ps"></p><button>Close</button></div>';
    el.querySelector(".pc").textContent = code;
    el.querySelector(".pu").textContent = "at " + P.url.replace(/^https?:\/\//, "").split("#")[0];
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
  css.textContent += ".pc,.pi{font:800 44px/1.1 system-ui,sans-serif;letter-spacing:.18em;text-indent:.18em;color:#15171c}.pi{width:100%;text-align:center;text-transform:uppercase;border:3px solid #15171c;border-radius:12px;padding:8px;background:#fff}.party .pe{color:#b3200f;font-weight:700}.party .px{background:#e7e3da!important;color:#15171c!important}@media(max-height:460px){.pc,.pi{font-size:28px}}";
  document.head.appendChild(css);
  if (code) claim();
  if (host) startHost();
  else if (!idle) startJoin();
  addEventListener("hashchange", function() {
    var c = location.hash.slice(1).toUpperCase();
    if (c.length == 4 && c != code) location.reload();
  });
})();
