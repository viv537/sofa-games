{
  let bowls2 = function(c, i, el) {
    const [g, w, h] = CV(el), o = BWL(c)(i), J = o.J, B = [...o.H], col = COL[S.av], t0 = performance.now(), NB = 3;
    let th = 0, cur = null, aim = null, curl = 1, lt = 0, cy = -3.4, ht = 2.1, idle = 0, fin2 = false;
    const bt = document.createElement("button");
    bt.className = "curl";
    const sb = () => bt.textContent = curl > 0 ? "Bends left ↰" : "Bends right ↱";
    sb();
    el.appendChild(bt);
    bt.onpointerdown = (e) => {
      e.stopPropagation();
      e.preventDefault();
      curl *= -1;
      sb();
    };
    const mine = () => B.filter((b) => !b.house), D = (b) => Math.max(0, Math.hypot(b.x - J.x, b.y - J.y) - b.r - J.r);
    drag(el, (dx, dy) => {
      if (cur || th >= NB || dy < h * 0.05) return;
      const p = Math.min(1, dy / (h * 0.42)), dist = 9 + p * 27, v = Math.sqrt(2 * 3 * dist), a = Math.atan2(-dx / w * 0.62, 1);
      th++;
      cur = { x: 0, y: 0, r: 0.24, m: 1, vx: Math.sin(a) * v, vy: Math.cos(a) * v, v0: v, cu: -curl };
      B.push(cur);
      beep(170, 0.12);
    }, (dx, dy) => aim = dy > 4 ? [dx, dy] : null);
    const save2 = () => {
      const r = rec(c);
      (r.h = r.h || {})[i] = headOf(J, mine());
    }, close = () => {
      if (fin2) return;
      fin2 = true;
      save2();
      const m = mine().map(D).sort((a, b) => a - b), hs = Math.min(...o.H.map(D)), sh = m.filter((d) => d < hs).length;
      if (!m.length) return put(c, i, "You didn't bowl", 0);
      put(c, i, `${m[0] < 1 ? Math.round(m[0] * 100) + " cm" : m[0].toFixed(1) + " m"} from the white ball${sh ? `, ${sh} nearer than the greys` : ""}`, clamp(100 - m[0] * 28, 0, 100) + sh * 20);
    };
    Z = { c, i, el, up: null, end: close, tick() {
      const v = (performance.now() - t0) / 1e3, d = Math.min(0.05, v - lt);
      lt = v;
      let mv = 0;
      for (let k = 0; k < 4; k++) {
        const q = d / 4;
        for (const b of [...B, J]) {
          const s = roll(b, q, b == J ? 2.4 : 3);
          mv = Math.max(mv, s);
          if (b == cur && s > 0.2) {
            const f = 0.62 * Math.pow(1 - Math.min(1, s / b.v0), 0.7) * b.cu, l = Math.hypot(b.vx, b.vy);
            const nx = b.vy / l, ny = -b.vx / l;
            b.vx += nx * f * q;
            b.vy += ny * f * q;
          }
        }
        for (let a = 0; a < B.length; a++) {
          if (bump(B[a], J, 0.7) > 0.3) beep(1300, 0.05);
          for (let b = a + 1; b < B.length; b++) if (bump(B[a], B[b], 0.85) > 0.3) beep(700, 0.06);
        }
      }
      if (cur && mv == 0) {
        idle += d;
        if (idle > 0.7) {
          cur = null;
          idle = 0;
          save2();
          const m2 = mine();
          if (m2.length && D(m2[m2.length - 1]) < 0.6) tada();
        }
      }
      const T2 = cur ? Math.max(-3.4, Math.min(cur.y - 5.2, J.y - 6.4)) : th >= NB ? J.y - 6.4 : -3.4, TH = cur && cur.y > J.y - 12 || th >= NB ? 3.3 : 2.1;
      cy += (T2 - cy) * Math.min(1, d * 3.4);
      ht += (TH - ht) * Math.min(1, d * 2.4);
      const P = persp(w, h, cy, ht);
      lawn(g, w, h, P, cy);
      if (aim && !cur) {
        const p = Math.min(1, aim[1] / (h * 0.42)), a = Math.atan2(-aim[0] / w * 0.62, 1), L = 9 + p * 27;
        g.strokeStyle = "#fff";
        g.lineWidth = 5;
        g.setLineDash([3, 11]);
        g.beginPath();
        const q = P(0, 0), e = P(Math.sin(a) * L * 0.55, Math.cos(a) * L * 0.55);
        g.moveTo(q[0], q[1]);
        g.lineTo(e[0], e[1]);
        g.stroke();
        g.setLineDash([]);
        g.fillStyle = "rgba(43,11,13,.55)";
        g.fillRect(14, h * 0.3, 16, h * 0.5);
        g.fillStyle = "#ffc629";
        g.fillRect(14, h * 0.8 - h * 0.5 * p, 16, h * 0.5 * p);
        const need = (J.y - 9) / 27;
        g.fillStyle = "#fff";
        g.fillRect(9, h * 0.8 - h * 0.5 * need - 1.5, 26, 3);
      }
      const all = [...B.map((b) => [b, b.house ? "#3a3d46" : col]), [J, 0]];
      if (!cur && th < NB) all.push([{ x: 0, y: 0, r: 0.24 }, col]);
      all.sort((a, b) => b[0].y - a[0].y);
      for (const [b, k] of all) {
        if (b.y < cy + 0.75 || Math.abs(b.x) > 14) continue;
        const q = P(b.x, b.y);
        if (b == J) {
          const R = b.r * q[2];
          shade(g, q[0], q[1], R * 1.1, R * 0.4);
          orb(g, q[0], q[1] - R, R, "#fff", "#d8cf9a");
          g.strokeStyle = "rgba(255,198,41,.9)";
          g.lineWidth = 2;
          g.beginPath();
          g.ellipse(q[0], q[1], R * 3.4, R * 1.1, 0, 0, 7);
          g.stroke();
        } else wood(g, q, b.r, k);
      }
      g.fillStyle = "#fff";
      g.strokeStyle = "rgba(20,40,20,.7)";
      g.lineWidth = 5;
      g.lineJoin = "round";
      const tx = (s, x, y, z) => {
        g.font = `800 ${z}px "Baloo 2",sans-serif`;
        g.strokeText(s, x, y);
        g.fillText(s, x, y);
      };
      tx(`${NB - th} ${NB - th == 1 ? "bowl" : "bowls"} left`, w / 2, 28, 20);
      const m = mine().map(D);
      if (m.length && !cur) {
        const b = Math.min(...m);
        tx(b < 1 ? `Best: ${Math.round(b * 100)} cm` : `Best: ${b.toFixed(1)} m`, w / 2, 54, 18);
      } else if (!th && !aim && v > 0.5) tx("Pull back, aim, then let go", w / 2, h * 0.62, 17);
      bt.style.display = cur || th >= NB ? "none" : "";
      if (th >= NB && !cur && !fin2 && (idle += d) > 1.2) close();
    } };
  }, aimBowl2 = function(c, i, el, onTV) {
    const [g, w, h] = CV(el), J = BWL(c)(i).J;
    let aim = null, curl = 1;
    const t0 = performance.now(), bt = document.createElement("button");
    bt.className = "curl";
    const sb = () => bt.textContent = curl > 0 ? "Bends left ↰" : "Bends right ↱";
    sb();
    el.appendChild(bt);
    bt.onpointerdown = (e) => {
      e.stopPropagation();
      e.preventDefault();
      curl *= -1;
      sb();
    };
    drag(el, (dx, dy) => {
      if (shotOf(c, i) || dy < h * 0.05) return;
      const q = rec(c);
      (q.shot = q.shot || {})[i] = [+Math.atan2(-dx / w * 0.62, 1).toFixed(3), +Math.min(1, dy / (h * 0.42)).toFixed(3), -curl];
      beep(170, 0.12);
      save();
      if (!onTV) K = "";
    }, (dx, dy) => aim = dy > 4 ? [dx, dy] : null);
    return () => {
      const v = (performance.now() - t0) / 1e3, P = persp(w, h, -3.4, 2.1);
      lawn(g, w, h, P, -3.4);
      if (aim) {
        const p = Math.min(1, aim[1] / (h * 0.42)), a = Math.atan2(-aim[0] / w * 0.62, 1), L = 9 + p * 27;
        g.strokeStyle = "#fff";
        g.lineWidth = 5;
        g.setLineDash([3, 11]);
        g.beginPath();
        const q = P(0, 0), e = P(Math.sin(a) * L * 0.55, Math.cos(a) * L * 0.55);
        g.moveTo(q[0], q[1]);
        g.lineTo(e[0], e[1]);
        g.stroke();
        g.setLineDash([]);
        g.fillStyle = "rgba(43,11,13,.55)";
        g.fillRect(14, h * 0.3, 16, h * 0.5);
        g.fillStyle = "#ffc629";
        g.fillRect(14, h * 0.8 - h * 0.5 * p, 16, h * 0.5 * p);
        g.fillStyle = "#fff";
        g.fillRect(9, h * 0.8 - h * 0.5 * (J.y - 9) / 27 - 1.5, 26, 3);
      }
      const j = P(J.x, J.y), R = J.r * j[2];
      orb(g, j[0], j[1] - R, R, "#fff", "#d8cf9a");
      g.strokeStyle = "rgba(255,198,41,.95)";
      g.lineWidth = 2;
      g.beginPath();
      g.ellipse(j[0], j[1], R * 3.4, R * 1.1, 0, 0, 7);
      g.stroke();
      wood(g, P(0, 0), 0.24, COL[S.av]);
      g.fillStyle = "#fff";
      g.strokeStyle = "rgba(20,40,20,.7)";
      g.lineWidth = 5;
      g.lineJoin = "round";
      const tx = (s, y, z) => {
        g.font = `800 ${z}px "Baloo 2",sans-serif`;
        g.strokeText(s, w / 2, y);
        g.fillText(s, w / 2, y);
      };
      tx("One bowl. Make it count!", 30, 21);
      if (!aim && v > 0.4) tx("Pull back, aim, then let go", h * 0.62, 17);
    };
  }, greenTV2 = function(c, i, el) {
    const q = aqid(c, i), J = BWL(c)(i).J, hs = S.hp && S.name;
    let A = hs && !shotOf(c, i) ? aimBowl2(c, i, el, 1) : null, g, w, h, st = "wait", Q = [], B = [], t0 = 0, lt = performance.now(), fin2 = false, still = 0, now2 = "";
    const begin = () => {
      [g, w, h] = CV(el);
      el.onpointerdown = el.onpointermove = el.onpointerup = null;
    };
    if (!A) begin();
    const field = () => [...inr(c).map((p) => ({ u: p.u, n: p.n, av: p.av, p: p.p, s: p.sq == q ? p.so : null })), ...hs ? [{ u: "me", n: S.name, av: S.av, p: total(), s: shotOf(c, i) }] : []];
    const D = (b) => Math.max(0, Math.hypot(b.x - J.x, b.y - J.y) - b.r - J.r);
    let all = [];
    const close = () => {
      if (fin2) return;
      fin2 = true;
      const L = B.map((b) => [b, D(b)]).sort((a, b) => a[1] - b[1]), r = {};
      for (const f of all.length ? all : field()) r[f.u] = [0, -1, 0, 0];
      L.forEach(([b, d], k) => r[b.u] = [Math.round(clamp(100 - d * 20, 5, 100) + ([60, 40, 20][k] || 0)), Math.round(d * 100), +(b.x - J.x).toFixed(2), +(b.y - J.y).toFixed(2)]);
      if (hs) {
        const m = r.me;
        delete r.me;
        r[S.uid] = m || [0, -1, 0, 0];
      }
      tada();
      takeRes(c, { q, r });
    };
    Z = { c, i, el, up: null, end: close, tick() {
      const n = performance.now();
      let d = Math.min(0.12, (n - lt) / 1e3);
      lt = n;
      const a = at(c);
      if (c.hold != null) d = 0;
      if (st == "wait") {
        const F = field(), rd2 = F.filter((f) => f.s).length;
        if (rd2 == F.length && a.el > 1 || a.el > 15) {
          all = F;
          Q = F.filter((f) => f.s).sort((x, y) => y.p - x.p);
          if (A) {
            A = null;
          }
          begin();
          st = "roll";
          t0 = 0.3;
        } else if (A && !shotOf(c, i)) return A();
        else if (A) {
          A = null;
          begin();
        }
      }
      if (st == "roll") {
        t0 -= d;
        if (Q.length && t0 <= 0) {
          const f = Q.shift(), v = Math.sqrt(6 * (9 + f.s[1] * 27));
          B.push({ u: f.u, n: f.n, col: COL[f.av], x: 0, y: 0, r: 0.24, m: 1, vx: Math.sin(f.s[0]) * v, vy: Math.cos(f.s[0]) * v, v0: v, cu: f.s[2], go: 1 });
          now2 = f.n;
          t0 = Q.length > 7 ? 1.05 : 1.6;
          beep(170, 0.12);
        }
        let mv = 0;
        for (let k = 0; k < 6; k++) {
          const e = d / 6;
          for (const b of [...B, J]) {
            const s = roll(b, e, b == J ? 2.4 : 3);
            mv = Math.max(mv, s);
            if (b != J && b.go && s > 0.2) {
              const f = 0.62 * Math.pow(1 - Math.min(1, s / b.v0), 0.7) * b.cu, l = Math.hypot(b.vx, b.vy), nx = b.vy / l, ny = -b.vx / l;
              b.vx += nx * f * e;
              b.vy += ny * f * e;
            } else if (b != J && !s) b.go = 0;
          }
          for (let x = 0; x < B.length; x++) {
            if (bump(B[x], J, 0.7) > 0.3) beep(1300, 0.05);
            for (let y = x + 1; y < B.length; y++) if (bump(B[x], B[y], 0.85) > 0.3) {
              beep(700, 0.06);
              B[y].go = B[x].go = 0;
            }
          }
        }
        if (!Q.length && !mv && d && (still += d) > 1.1) return close();
      }
      const cy = J.y - 10.5, P = persp(w, h, cy, 3.7, 0.16);
      lawn(g, w, h, P, cy);
      const O = [...B, J].filter((b) => b.y > cy + 0.8 && Math.abs(b.x) < 14).sort((x, y) => y.y - x.y), best = [...B].filter((b) => !b.vy).sort((x, y) => D(x) - D(y)).slice(0, 3);
      for (const b of O) {
        const z = P(b.x, b.y);
        if (b == J) {
          const R = b.r * z[2];
          shade(g, z[0], z[1], R * 1.1, R * 0.4);
          orb(g, z[0], z[1] - R, R, "#fff", "#d8cf9a");
        } else wood(g, z, b.r, b.col);
      }
      g.lineJoin = "round";
      const tx = (s, x, y, z) => {
        g.font = `800 ${z}px "Baloo 2",sans-serif`;
        g.strokeStyle = "rgba(20,40,20,.8)";
        g.lineWidth = z / 4;
        g.strokeText(s, x, y);
        g.fillStyle = "#fff";
        g.fillText(s, x, y);
      }, f1 = Math.max(15, Math.min(w * 0.022, h * 0.06));
      for (const b of O) if (b != J && (b.vy || best.includes(b))) {
        const z = P(b.x, b.y);
        tx(b.n, z[0], z[1] - b.r * z[2] * 2 - 6, f1);
      }
      if (st == "wait") {
        const F = field();
        tx(`${F.filter((f) => f.s).length} of ${F.length} ready`, w / 2, h * 0.62, f1 * 2);
        tx("Everyone, bowl on your phone", w / 2, h * 0.75, f1 * 1.2);
      } else {
        if (B.some((b) => b.go)) tx("Bowling: " + now2, w / 2, h * 0.13, f1 * 1.4);
        if (best[0] && D(best[0]) < 9) tx(`Closest: ${best[0].n}, ${D(best[0]) < 1 ? Math.round(D(best[0]) * 100) + " cm" : D(best[0]).toFixed(1) + " m"}`, w / 2, h - 14, f1 * 1.3);
      }
    } };
  }, aimPhone2 = function(c, i, el) {
    const A = aimBowl2(c, i, el);
    Z = { c, i, el, up: null, end() {
    }, tick() {
      if (!shotOf(c, i)) A();
    } };
  }, headView2 = function(cv, c, i) {
    var _a, _b;
    const w = cv.clientWidth, h = cv.clientHeight, k = Math.min(devicePixelRatio || 1, 2);
    if (!w) return;
    cv.width = w * k;
    cv.height = h * k;
    const g = cv.getContext("2d");
    g.scale(k, k);
    g.textAlign = "center";
    const R = Math.min(w, h) / 2, s = R / 3.4;
    g.fillStyle = "#4aa650";
    g.fillRect(0, 0, w, h);
    for (let n = 0; n < w / s + 1; n += 2) {
      g.fillStyle = "#56b45a";
      g.fillRect(n * s, 0, s, h);
    }
    g.strokeStyle = "rgba(255,255,255,.5)";
    g.lineWidth = 2;
    for (const d of [1, 2, 3]) {
      g.beginPath();
      g.arc(w / 2, h / 2, d * s, 0, 7);
      g.stroke();
    }
    orb(g, w / 2, h / 2, s * 0.16, "#fff", "#d8cf9a");
    const L = [];
    const me = (_b = (_a = S.done[key(c)]) == null ? void 0 : _a.h) == null ? void 0 : _b[i];
    if (c.sg) {
      const b = c.br && c.br.q == aqid(c, i) ? c.br.r : {};
      for (const [n, a, u] of [...[...onl.values()].map((p) => [p.n, p.av, p.u]), [S.name, S.av, S.uid]]) if (b[u] && b[u][1] >= 0) L.push([n, a, [[b[u][2], b[u][3]]]]);
      L.sort((x, y) => Math.hypot(...y[2][0]) - Math.hypot(...x[2][0]));
    } else if (me && S.name) L.push([S.name, S.av, me]);
    if (!c.sg) {
      for (const p of onl.values()) if (p.h && p.hc == c.start % 1e9 && p.hi == i) L.push([p.n, p.av, p.h]);
    }
    let best = null;
    for (const [n, a, l] of L) for (const q of l) {
      const d = Math.hypot(q[0], q[1]);
      if (!best || d < best[0]) best = [d, n, q];
    }
    for (const [n, a, l] of L) l.forEach((q, j) => {
      let x = q[0], y = q[1];
      const m = Math.max(Math.abs(x) * s / (w / 2 - 16), Math.abs(y) * s / (h / 2 - 22), 1);
      x /= m;
      y /= m;
      const X = w / 2 + x * s, Y = h / 2 - y * s;
      orb(g, X, Y, s * 0.24, shadeC(COL[a], 1.4), shadeC(COL[a], 0.5));
      if (c.sg ? L.length - L.findIndex((z) => z[0] == n && z[2] == l) <= 4 || n == S.name : !j || best && best[2] == q) {
        g.font = '800 14px "Baloo 2",sans-serif';
        g.strokeStyle = "rgba(20,40,20,.8)";
        g.lineWidth = 4;
        g.strokeText(n, X, Y - s * 0.3 - 3);
        g.fillStyle = "#fff";
        g.fillText(n, X, Y - s * 0.3 - 3);
      }
    });
    return best;
  }, mount2 = function(c, i, el) {
    if (c.type == 6) return c.sg ? (S.role == "tv" ? greenTV2 : aimPhone2)(c, i, el) : bowls2(c, i, el);
    const g = fg(c, i), r = rng(fgi(c, i) * 31 + Math.floor(c.start / 1e4) % 360 + (S.role == "tv" ? 5e3 : 0));
    r();
    const t0 = performance.now(), x = g[3], y = g[4], t = () => (performance.now() - t0) / 1e3;
    let over = false, ti = null, en = null;
    const done = (s, p) => {
      if (over) return;
      over = true;
      put(c, i, s, clamp(p, 0, 100));
    };
    const fast = (b = 0) => Math.max(30, 100 - Math.max(0, t() - 1 - b) * 9);
    const H = (s, k = "") => {
      el.className = "gz " + k;
      el.innerHTML = s;
    }, on = (f) => el.onpointerdown = (e) => {
      e.preventDefault();
      f(e);
    }, pad = (s, k = "") => H(`<button class="pad ${k}" id="pd">${s}</button>`), P = (s) => {
      const e = el.querySelector("#pd");
      if (e && e.textContent != s) e.textContent = s;
    };
    const grid = (items, f) => {
      const w = el.clientWidth || 340, h = el.clientHeight || 300, n = items.length;
      let bc = 1, bs = 0;
      for (let k = 1; k <= n; k++) {
        const s = Math.min(w / k, h / Math.ceil(n / k));
        if (s > bs) {
          bs = s;
          bc = k;
        }
      }
      H(`<div class="gg" style="grid-template-columns:repeat(${bc},1fr);font-size:${Math.min(bs * 0.56, 64)}px">${items.map((v, j) => `<button data-j="${j}">${v}</button>`).join("")}</div>`);
      on((e) => {
        const b = e.target.closest("[data-j]");
        if (b) f(+b.dataset.j, b);
      });
    };
    const run = (ask, n = 5) => {
      let k = 0, ok = 0;
      const nx = () => {
        if (k == n) return done(`${ok} out of ${n} in ${t().toFixed(1)}s`, ok / n * Math.max(50, 100 - Math.max(0, t() - 4) * 7) * (ok < n ? 0.8 : 1));
        const q = ask(k);
        H(`<div class="ask">${q[0]}</div><div class="ch ${q[3] || ""}">${q[1].map((v, j) => `<button data-j="${j}" class="c${j % 4}">${v}</button>`).join("")}</div>`);
      };
      on((e) => {
        const b = e.target.closest("[data-j]");
        if (!b || over) return;
        const q = ask(k);
        if (+b.dataset.j == q[2]) ok++;
        k++;
        nx();
      });
      en = () => done(`${ok} out of ${n}`, ok / n * 60);
      nx();
    };
    const E = {
      stop() {
        pad("");
        on(() => {
          const v = t();
          if (v > 0.3) {
            const d = v - x;
            done(`${v.toFixed(2)}s, target ${x}`, 100 - Math.abs(d) * 80);
          }
        });
        ti = (v) => P(v < 1.4 ? (y ? x - v : v).toFixed(1) : "Tap to stop");
      },
      react() {
        const go = 2 + r() * 4.5;
        let lit = 0, last = -1;
        pad("Wait…", "wait");
        on(() => {
          if (!lit) return done("Too early!", 0);
          const m = Math.round(performance.now() - lit);
          done(m + " milliseconds", 100 - (m - 260) / 5.5);
        });
        ti = (v) => {
          if (lit) return;
          if (v >= go) {
            lit = performance.now();
            P(y || "Tap!");
            if (!y) el.querySelector("#pd").className = "pad go";
          } else if (x) {
            const n = Math.floor(v / 0.75);
            if (n != last) {
              last = n;
              P(x[(n * 3 + fgi(c, i)) % x.length]);
            }
          }
        };
      },
      mash() {
        let n = 0;
        pad("Tap!");
        on(() => {
          if (t() < 8) P(++n);
        });
        ti = (v) => {
          if (v >= 8) done(n + " taps", n * 1.5);
        };
        en = () => done(n + " taps", n * 1.5);
      },
      exact() {
        let n = 0, l = 0;
        pad("Tap");
        on(() => {
          n++;
          l = t();
        });
        const f = () => done(`${n} taps, target ${x}`, n == x ? 100 - clamp((l - x * 0.16) * 5, 0, 20) : n ? 85 - Math.abs(n - x) * 15 : 0);
        ti = (v) => {
          if (n && v - l > 1.6) f();
        };
        en = f;
      },
      lr() {
        let n = 0, s = -1;
        H('<div class="ch two"><button data-j="0" class="c0">Left</button><button data-j="1" class="c1">Right</button></div>');
        on((e) => {
          const b = e.target.closest("[data-j]");
          if (b && +b.dataset.j != s && t() < 8) {
            s = +b.dataset.j;
            n++;
          }
        });
        ti = (v) => {
          if (v >= 8) done(n + " swaps", n * 2);
        };
        en = () => done(n + " swaps", n * 2);
      },
      odd() {
        const n = 60, k = Math.floor(r() * n);
        let bad = 0;
        grid(Array.from({ length: n }, (_, j) => j == k ? y : x), (j, b) => {
          if (j == k) done(`Found it in ${t().toFixed(1)}s`, fast(1.5) - bad * 20);
          else {
            bad++;
            b.style.opacity = 0.2;
          }
        });
      },
      find() {
        const p = y, n = 72, k = Math.floor(r() * n);
        let bad = 0;
        grid(Array.from({ length: n }, (_, j) => j == k ? x : p[Math.floor(r() * p.length)]), (j, b) => {
          if (j == k) done(`Found it in ${t().toFixed(1)}s`, fast(1.5) - bad * 20);
          else {
            bad++;
            b.style.opacity = 0.2;
          }
        });
      },
      count() {
        const n = 9 + Math.floor(r() * 9), d = 9 + Math.floor(r() * 8), o = shuf([n, n - 1, n + 1, n + (r() < 0.5 ? 2 : -2)], r), z = shuf([...Array(n).fill(x), ...Array(d).fill(y)], r);
        grid(z, () => {
        });
        let s = 0;
        ti = (v) => {
          if (v > 4 && !s) {
            s = 1;
            H(`<div class="ask">How many?</div><div class="ch">${o.map((q, j) => `<button data-j="${j}" class="c${j}">${q}</button>`).join("")}</div>`);
            on((e) => {
              const b = e.target.closest("[data-j]");
              if (b) {
                const q = o[b.dataset.j];
                done(`You said ${q}, it was ${n}`, q == n ? fast(3.5) : Math.abs(q - n) == 1 ? 30 : 0);
              }
            });
          }
        };
      },
      flash() {
        const mk2 = () => {
          let s2 = "" + (1 + Math.floor(r() * 9));
          while (s2.length < x) s2 += Math.floor(r() * 10);
          return s2;
        }, a = mk2(), v3 = [0, 1, 2].map((q) => {
          const d = [...a], k = 1 + q % (x - 1);
          d[k] = (+d[k] + 1 + Math.floor(r() * 8)) % 10;
          if (q == 2) d[x - 1] = (+d[x - 1] + 3) % 10;
          return d.join("");
        }), o = shuf([.../* @__PURE__ */ new Set([a, ...v3])], r);
        H(`<div class="ask" style="font-size:min(17vw,30vh,120px)">${a}</div>`);
        let s = 0;
        ti = (v) => {
          if (v > 2.4 && !s) {
            s = 1;
            H(`<div class="ask">Which was it?</div><div class="ch">${o.map((q, j) => `<button data-j="${j}" class="c${j}">${q}</button>`).join("")}</div>`);
            on((e) => {
              const b = e.target.closest("[data-j]");
              if (b) done(o[b.dataset.j] == a ? "Spot on: " + a : "It was " + a, o[b.dataset.j] == a ? fast(2) : 0);
            });
          }
        };
      },
      ink() {
        const N = ["Red", "Blue", "Green", "Yellow"], C = ["#ff5540", "#54c3f1", "#3ddc84", "#ffd84a"], q = Array.from({ length: 5 }, () => {
          const a = Math.floor(r() * 4);
          return [a, (a + 1 + Math.floor(r() * 3)) % 4];
        });
        run((k) => [`<span class="inkw" style="color:${C[q[k][1]]}">${N[q[k][0]]}</span>`, N, x ? q[k][0] : q[k][1], "plain"]);
      },
      sum() {
        const q = Array.from({ length: 5 }, () => {
          let a = 2 + Math.floor(r() * (x == "×" ? 8 : 18)), b = 2 + Math.floor(r() * (x == "×" ? 7 : 12));
          if (x == "−" && b > a) [a, b] = [b, a];
          const v = x == "+" ? a + b : x == "−" ? a - b : a * b, o = shuf([v, v + 1 + Math.floor(r() * 3), v > 1 ? v - 1 : v + 5, v + 10], r);
          return [`${a} ${x} ${b}`, o, o.indexOf(v)];
        });
        run((k) => q[k]);
      },
      big() {
        const q = Array.from({ length: 5 }, () => {
          const a = 100 + Math.floor(r() * 899), b = a + (r() < 0.5 ? -1 : 1) * (1 + Math.floor(r() * 40));
          return ["Which is bigger?", [a, b], a > b ? 0 : 1, "two"];
        });
        run((k) => q[k]);
      },
      order() {
        let k = 0, bad = 0;
        const o = shuf(x[0] === 2 && x[1] === 4 ? [...x, 3, 7, 9, 13] : x, r);
        grid(o, (j, b) => {
          if (b.dataset.x) return;
          if (o[j] == x[k]) {
            b.dataset.x = 1;
            b.style.opacity = 0.2;
            if (++k == x.length) done(`Done in ${t().toFixed(1)}s`, 100 - Math.max(0, t() - 3) * 8 - bad * 8);
          } else {
            bad++;
            b.classList.remove("sh");
            b.offsetWidth;
            b.classList.add("sh");
          }
        });
        en = () => done(`Got ${k} of ${x.length}`, k / x.length * 50);
      },
      fill() {
        let h = 0, v = 0, d = 0;
        H('<div class="glass"><i></i></div><p>Hold anywhere</p>', "fl");
        const b = el.querySelector("i"), f = () => {
          const s = v > 100 ? "Spilled!" : `${v.toFixed(0)}% full, target ${x == 99 ? "100" : x}%`;
          done(s, v > 100 ? 0 : 100 - Math.abs(v - (x == 99 ? 100 : x)) * 4);
        };
        on(() => {
          h = 1;
          d = performance.now();
        });
        ti = () => {
          if (h) {
            v = ((performance.now() - d) / 1e3) ** 1.35 * 24;
            b.style.height = Math.min(v, 100) + "%";
            if (v > 104) f();
          }
        };
        Z.up = () => {
          if (h) f();
        };
        en = () => v ? f() : done("Never poured", 0);
      },
      slide() {
        H('<div class="rail"><b></b><i></i></div><p>Tap to stop</p>', "fl");
        const m = el.querySelector("i");
        let p = 0;
        ti = (v) => {
          p = 0.5 - 0.5 * Math.cos(v * x * PI2);
          m.style.left = p * 100 + "%";
        };
        on(() => {
          const d = Math.abs(p - 0.5) * 200;
          done(d < 2 ? "Dead centre!" : d.toFixed(0) + "% off", 100 - d * 2);
        });
      },
      tf() {
        const q = shuf(x, r);
        run((k) => [q[k][0] + "?", ["True", "False"], q[k][1] ? 0 : 1, "two"]);
      },
      simon() {
        const q = Array.from({ length: x }, () => Math.floor(r() * 4));
        let k = 0;
        H('<div class="ch si">' + [0, 1, 2, 3].map((j) => `<button data-j="${j}" class="c${j}"></button>`).join("") + "</div>");
        const B = [...el.querySelectorAll("button")], st = 0.62;
        let rdy = 0;
        ti = (v) => {
          if (rdy) return;
          const n = Math.floor((v - 0.5) / st), f = (v - 0.5) / st - n;
          B.forEach((b, j) => b.classList.toggle("lit", v > 0.5 && n < x && q[n] == j && f < 0.72));
          if (v > 0.5 + x * st) {
            rdy = 1;
            B.forEach((b) => {
              b.classList.remove("lit");
              b.textContent = "?";
            });
          }
        };
        on((e) => {
          const b = e.target.closest("[data-j]");
          if (!b || !rdy) return;
          if (+b.dataset.j != q[k]) return done(`Got ${k} of ${x}`, k / x * 50);
          b.classList.add("lit");
          setTimeout(() => b.classList.remove("lit"), 130);
          if (++k == x) done("Perfect copy", fast(x * st));
        });
        en = () => done(`Got ${k} of ${x}`, k / x * 50);
      },
      whack() {
        let n = 0, bad = 0, last = -1;
        const w = Array.from({ length: 14 }, () => [Math.floor(r() * 9), r() < 0.3]), A = [0.4];
        for (let q = 0; q < 14; q++) A.push(A[q] + 0.78 - 0.02 * q);
        for (let q = 1; q < 14; q++) if (w[q][0] == w[q - 1][0]) w[q][0] = (w[q][0] + 4) % 9;
        const tot = w.filter((q) => !q[1]).length;
        grid(Array(9).fill("&nbsp;"), (j, b) => {
          if (b.textContent == x) {
            n++;
            b.innerHTML = "💥";
          } else if (b.textContent == y) {
            bad++;
            b.innerHTML = "❌";
          }
        });
        const B = [...el.querySelectorAll("button")], f = () => done(`${n} of ${tot}${bad ? `, ${bad} oops` : ""}`, n / tot * 100 - bad * 20);
        ti = (v) => {
          let k = -1;
          while (k < 14 && v >= A[k + 1]) k++;
          if (k != last && k >= 0) {
            last = k;
            B.forEach((b) => b.innerHTML = "&nbsp;");
            if (k < 14) B[w[k][0]].textContent = w[k][1] ? y : x;
            else f();
          }
        };
        en = f;
      },
      split() {
        H('<div class="rail big"><i style="display:none"></i></div><p>Tap the line</p>', "fl");
        const R = el.querySelector(".rail");
        on((e) => {
          if (!e.target.closest(".rail")) return;
          const b = R.getBoundingClientRect(), p = (e.clientX - b.left) / b.width, d = Math.abs(p - x) * 100;
          done(`${(p * 100).toFixed(1)}% along, target ${(x * 100).toFixed(1)}%`, 100 - Math.max(0, d - 0.4) * 8);
        });
      },
      jumble() {
        let s = x[0], k = 0;
        while ((s == x[0] || s[0] == x[0][0]) && k++ < 30) s = shuf([...x[0]], r).join("");
        const o = shuf(x, r);
        H(`<div class="ask" style="letter-spacing:.12em">${s}</div><div class="ch">${o.map((q, j) => `<button data-j="${j}" class="c${j}">${q}</button>`).join("")}</div>`);
        on((e) => {
          const b = e.target.closest("[data-j]");
          if (b) {
            const ok = o[b.dataset.j] == x[0];
            done(ok ? `Right in ${t().toFixed(1)}s` : "It was " + x[0], ok ? fast() : 0);
          }
        });
      },
      rps() {
        const h = ["✊", "✋", "✌️"], q = Array.from({ length: 5 }, () => Math.floor(r() * 3));
        run((k) => [`<span class="emo">${h[q[k]]}</span>`, h, (q[k] + (x ? 2 : 1)) % 3, "three em"]);
      },
      arrow() {
        const h = ["⬆️", "⬇️", "⬅️", "➡️"], q = Array.from({ length: 5 }, () => Math.floor(r() * 4));
        run((k) => [`<span class="emo">${h[q[k]]}</span>`, ["Up", "Down", "Left", "Right"], x ? q[k] ^ 1 : q[k], "plain"]);
      },
      still() {
        pad("Don’t touch", "wait");
        on(() => done("You touched it!", 0));
        ti = (v) => {
          P(v < 2.6 ? "Don’t touch" : v < 4.4 ? "Free chocolate, tap here" : v < 6.2 ? "TAP NOW!" : "Nearly there");
          el.querySelector("#pd").className = v >= 4.4 && v < 6.2 ? "pad go" : "pad wait";
          if (v > 8) done("Nerves of steel", 100);
        };
        en = () => done("Nerves of steel", 100);
      },
      beat() {
        const b = [];
        pad("Tap");
        const f = () => {
          if (b.length < 2) return done("Not enough taps", 0);
          let e = 0;
          for (let q = 1; q < b.length; q++) e += Math.abs(b[q] - b[q - 1] - 1);
          e /= b.length - 1;
          done(`${e.toFixed(2)}s off the beat`, (100 - Math.max(0, e - 0.025) * 320) * (b.length / 6));
        };
        on(() => {
          b.push(t());
          P(b.length + " of 6");
          if (b.length == 6) f();
        });
        en = f;
      },
      press() {
        let h = 0;
        pad("Hold here", "wait");
        on(() => {
          if (!h) {
            h = performance.now();
            P("Holding…");
          }
        });
        Z.up = () => {
          if (h) {
            const v = (performance.now() - h) / 1e3;
            done(`${v.toFixed(2)}s, target ${x}`, 100 - Math.abs(v - x) * 75);
          }
        };
        en = () => done(h ? "Held too long" : "Never pressed", 0);
      }
    };
    Z = { c, i, el, up: null };
    if (SPORT[g[0]]) {
      const q = SPORT[g[0]](el, g, r, done, t, x);
      ti = (v) => q.tick(v);
      en = () => q.end();
    } else E[g[0]]();
    Z.tick = () => !over && (ti == null ? void 0 : ti(t()));
    Z.end = () => {
      if (!over) en ? en() : done("Out of time", 0);
    };
  }, tune2 = function(i, vol, id, then) {
    stopTune();
    if (!ac || ac.state != "running" || !loud()) return false;
    const [, bpm, str] = i, q = 60 / bpm, g = ac.createGain();
    g.gain.value = vol;
    g.connect(ac.destination);
    let t = ac.currentTime + 0.12, b = 0;
    const v = (f, at2, d, type, a) => {
      const o = ac.createOscillator(), e = ac.createGain();
      o.type = type;
      o.frequency.value = f;
      e.gain.setValueAtTime(0, at2);
      e.gain.linearRampToValueAtTime(a, at2 + 0.012);
      e.gain.exponentialRampToValueAtTime(1e-3, at2 + d);
      o.connect(e).connect(g);
      o.start(at2);
      o.stop(at2 + d + 0.05);
    };
    for (const [n, l] of notes(str)) {
      const f = 440 * Math.pow(2, (n + 12 - 69) / 12), d = Math.max(0.5, l * q * 1.5);
      v(f, t, d, "sine", 0.55);
      v(f * 3.01, t, d * 0.35, "sine", 0.13);
      v(f * 2, t, d * 0.6, "triangle", 0.12);
      if (l >= 1) v(f / 4, t, l * q * 0.95, "triangle", 0.3);
      t += l * q;
      b += l;
    }
    for (let k = 0; k < b; k++) shake(0.12 + k * q, k % 2 ? 0.2 : 0.34, g);
    mus = { g, id, t: setTimeout(() => {
      if (mus && mus.g == g) {
        mus = null;
        then && then();
      }
    }, (t - ac.currentTime + 0.5) * 1e3) };
    return true;
  }, music2 = function(c, a) {
    if (!ac) return;
    let w = "";
    if (c && tuney(c) && a.s == "q" && (a.f == 0 || mus)) w = "q" + c.start + a.i;
    else if (S.role == "tv" && S.music !== false && (!c || a.s != "q")) w = "bg";
    const h = mus ? mus.id : "";
    if (w == h) return;
    if (!w) return stopTune();
    if (w == "bg") tune2(XMAS ? TU[trk++ % 8] : FM[1][trk++ % FM[1].length], 0.075, "bg");
    else if (a.f == 0 && music2.k != w && tune2(((L) => L[qs(c)[a.i] % L.length])(c.type == 8 ? FT : TU), 0.34, w)) music2.k = w;
  }, phone2 = function() {
    var _a;
    const c = S.cur, a = c && at(c), hd = `<header>${bk}${av(S.av)}${c && isBoss() && c.type != 5 && a.s != "end" ? "" : `<span>${esc(S.name)}</span>`}<span class="sp"></span>${c && isBoss() && c.type != 5 && a.s != "end" ? btn("rc", tvP ? "Carry on" : "Pause", "quiet pz", "pause:") : ""}<span class="score">${total()} pts</span></header>`;
    let m = "";
    if (!S.name || sub == "me") return `<div class="ph"><header>${bk}</header><div class="mid"><h2>Who's playing?</h2><input id="name" maxlength="14" placeholder="Your name" aria-label="Your name" autocomplete="off" value="${esc(S.name)}"><p class="err">${msg}</p>${avs()}${btn("named", "That's me", "main")}</div></div>`;
    if (!c && S.solo) return `<div class="ph">${hd}<div class="mid"><h2>Practise</h2><p>Just you, on this phone. These points don't count.</p><div class="rcg"><button data-a="cars" data-v="1" class="gt1 ink">${ico("race")}<b>Racing</b></button>${[4, ...ORDR].filter((i) => i != 5).map((i) => `<button data-a="solo" data-v="${i}" class="gt1 ${TC[i]}">${ico(i)}<b>${T[i].n}</b></button>`).join("")}</div></div></div>`;
    if (!c && fin) {
      const m2 = fin.find((q) => q[0] == S.uid);
      return `<div class="ph">${hd}<div class="mid"><p>Final result</p>${m2 ? `<div class="big num pop">${ORD(m2[3])}</div><h2>${m2[3] == 1 && m2[2] ? fin.filter((q) => q[3] == 1).length > 1 ? "Joint winner!" : "You won!" : "out of " + fin.length}</h2><p>${m2[2]} points</p>` : ""}<div class="lb">${fin.slice(0, 8).map((q) => `<span${q[0] == S.uid ? ' class="me"' : ""}>${q[3]}. ${esc(q[1])} <b>${q[2]}</b></span>`).join("")}</div>${isBoss() ? `<div class="row" style="justify-content:center">${rb("menu", "Keep playing", "main")}${rstB()}</div>` : ""}</div></div>`;
    }
    if (!c && WEB) {
      const on = PARTY.linked(), L = [...onl.values()], B = isBoss() && tvS != "round";
      return `<div class="ph">${hd}<div class="mid wait1">${tvC && tvC == S.left && on ? btn("resume", "Get back in", "main") : ""}${on && tvN != null ? B ? ctrl() : `<div class="me1">${av(S.av)}</div><h2>You're in, ${esc(S.name)}!</h2><p>${tvS == "round" ? "A round is on right now. You'll be in the next one." : `${((b) => tvN ? esc(tvN) + " picks" : b ? esc(b.n) + " picks" : "Someone picks")([...onl.values()].find((p) => p.u == boss))} the game. Keep this screen open.`}</p>` : on ? `<h2>You're in!</h2><p>Waiting for the TV to open the game.</p>` : lost() ? help() : `<h2>${linkAt ? "Reconnecting…" : "Joining party " + PARTY.code}</h2><p>One moment.</p>`}${on && tvN != null ? `<p><b>Who's in: ${L.length + 1}</b></p><div class="pls">${chip({ n: S.name, av: S.av }, 1)}${L.map((p) => chip(p)).join("")}</div>${!B && tvS != "round" && boss ? btn("rc", "Let me pick the games", "quiet", "boss:") : ""}` : ""}</div><div class="row">${btn("me", "Change name", "quiet")}<span class="sp"></span>${on && !B ? btn("party", "Add a player", "quiet") : ""}</div></div>`;
    }
    if (!c) return `<div class="ph">${hd}<div class="mid">${live(S.prev) ? btn("resume", "Get back in", "main") : ""}<h2>Type the code on the TV</h2><input id="code" inputmode="numeric" maxlength="5" placeholder="00000" aria-label="Round code" autocomplete="off"><p class="err">${msg}</p>${btn("join", "Join the round", "main")}<p>${window.PARTY ? "You will join by yourself when the TV starts a round." : "Every round has a new code. Your points carry over."}</p></div><div class="row">${btn("me", "Change name", "quiet")}<span class="sp"></span>${btn("fresh", show ? "Tap again to wipe score" : "Reset score", "quiet")}</div></div>`;
    if (a.s == "lobby") m = `<div class="intro"><div class="iw">${demo(c.type)}</div><div class="it"><h2>${T[c.type].n}</h2><p>${CAP[c.type]}</p>${c.x == 2 ? '<p class="dbl">Final round: double points!</p>' : ""}<div class="big num" id="cd"></div>${S.solo || window.PARTY ? "" : `<p>Does this match the TV's countdown? If not, nudge it.</p><div class="row" style="justify-content:center">${btn("nudge", "Slower", "quiet", "500")}${btn("nudge", "Faster", "quiet", "-500")}</div>`}</div></div>`;
    else if (a.s == "end") {
      let p = 0;
      for (const i in rec(c).p) p += rec(c).p[i];
      m = `<div class="mid"><p>You scored</p><div class="big num pop">${p}</div>${S.solo ? btn("solo", "Play it again", "main", c.type) + btn("back", "Pick another round") : `<h2>${total()} points in total</h2>${lbH(5)}${isBoss() ? `<div class="row" style="justify-content:center">${tvS == "bar" ? rb("raise", "Raise the bar", "main") : tvM ? rb("mixnow", "Start the next one now", "main") + rb("mixoff", "Stop the mix") : rb("menu", "Next game", "main")}${rb("finish", "See who won")}</div>` : onl.size || window.PARTY ? `<p>${tvM ? "The next round starts by itself." : ((b) => tvN ? `${esc(tvN)} picks the next game.` : b ? `${esc(b.n)} picks the next game.` : "Look up at the TV.")([...onl.values()].find((p2) => p2.u == boss))}</p>` : btn("next", "Enter the next code", "main")}`}</div>`;
    } else if (a.s == "imp") {
      const I = imp(c), r = rec(c);
      const my = c.im ? c.im.indexOf(S.uid) + 1 : 0;
      if (my && !r.me) r.me = my;
      m = !peek && c.im && !my ? `<div class="mid"><h2>You're in the next one</h2><p>The words for this one are already dealt. For now, listen to the clues and help spot who's bluffing.</p></div>` : !peek && my ? `<div class="mid"><h2>${tvW ? "Did you catch them?" : "Your secret word"}</h2>${tvW ? r.a[0] != null ? `<div class="big num pop">+${r.p[0]}</div>` : `<div class="row" style="justify-content:center">${btn("caught", "Yes, caught", "main", "1")}${btn("caught", "No, got away", "", "0")}</div>` : `<p>One of you is the imposter and has no word.</p>${btn("num", "Peek at my word", "main", my)}${c.sub > c.im.length ? `<p>No phone? Peek here, one number each:</p><div class="nums">${Array.from({ length: c.sub - c.im.length }, (_, i) => btn("num", c.im.length + i + 1, "", c.im.length + i + 1)).join("")}</div>` : ""}<p>Take turns to say one word about it. Then all point at who you suspect.</p>`}${isBoss() ? `<div class="row" style="justify-content:center">${tvW ? rb("go", "Play again", "quiet", 5) + rb("menu", "Next game", "quiet") : rb("reveal", "We have voted. Reveal!", "main")}</div>` : ""}</div>` : !peek ? `<div class="mid"><h2>${r.me ? "Whose turn to peek?" : "Tap your number"}</h2><p>${r.me ? `You are number ${r.me}. Someone without a phone can tap theirs.` : "Count round the room out loud: one, two, three…"}</p><div class="nums">${Array.from({ length: c.sub }, (_, i) => btn("num", i + 1, r.me == i + 1 ? "main" : "", i + 1)).join("")}</div>${r.me ? `<h2 style="margin-top:14px">After the TV reveal</h2>${r.a[0] != null ? `<p>+${r.p[0]} points</p>` : `<div class="row" style="justify-content:center">${btn("caught", "Imposter caught", "", "1")}${btn("caught", "Imposter got away", "", "0")}</div>`}${WEB ? "" : btn("next", "Enter the next code", "quiet")}` : ""}</div>` : `<div class="mid"><h2>${c.im && c.im[peek - 1] == S.uid ? "Hold to peek" : `Number ${peek}, hold to peek`}</h2><p>Don't let anyone see.</p><button class="pad wait" id="peek">Hold here</button>${btn("hide", "Done", "main")}</div>`;
    } else {
      const i = a.i;
      if (qz(c)) {
        const it = item(c, i);
        m = `${timer()}<div class="mid" style="flex:none">${a.f ? res(c, a) : `<h2 ${emoQ(it.q[0]) ? 'class="emo"' : ""}>${tuney(c) ? T[c.type].n : esc(it.q[0])}</h2>`}</div>${optsH(it, c, a)}`;
      } else if (c.type == 2) {
        const q = item(c, i).q, v = ans(c, i);
        m = `${timer()}<div class="mid">${a.f == 2 ? `<p>The answer is</p><div class="big num">${q[1]}</div><p>${v == null ? "" : "You said " + v}</p>${res(c, a)}` : `<h2>${q[0]}</h2>${v != null ? `<p>You said</p><div class="big num">${v}</div>` : a.f == 1 ? "<p>Out of time</p>" : slider(q)}`}</div>`;
      } else if (c.type == 3) {
        const q = item(c, i).q, v = (_a = ans(c, i)) == null ? void 0 : _a.s;
        m = a.f == 2 && linked() && v != null && ans(c, i).w != null ? `${timer()}<div class="mid"><h2>${sides(c, i)[v] > sides(c, i)[1 - v] ? "You were on the bigger side" : sides(c, i)[0] == sides(c, i)[1] ? "It's a tie!" : "You were outnumbered"}</h2>${pts(c, i) ? res(c, a) : "<p>No points this time.</p>"}</div>` : a.f == 1 ? v == null ? `<div class="mid"><h2>No pick. Hold up your hands instead!</h2></div>` : `<div class="hold big c${v}">${q[v]}</div>` : a.f == 2 ? `${timer()}<div class="mid"><h2>Were you on the bigger side?</h2>${v == null ? "<p>You need to pick a side to score.</p>" : ans(c, i).w != null ? res(c, a) : linked() ? "<p>Counting the sides…</p>" : `<div class="opts" style="max-height:140px">${btn("crowd", "Yes", "opt c0", "1")}${btn("crowd", "No", "opt c1", "0")}</div><p>Honesty counts. Everyone saw your phone.</p>`}</div>` : `${timer()}<div class="mid"><h2>Pick a side</h2></div><div class="opts" style="grid-template-columns:1fr">${q.map((o, j) => `<button data-a="side" data-v="${j}" class="opt c${j} ${v == null ? "" : v == j ? "sel" : "no"}">${o}</button>`).join("")}</div>`;
      } else if (c.type == 6) m = timer() + bwH(c, a);
      else m = timer() + (a.f == 2 ? padH(c, a).replace("</div>", `</div><p>Game ${a.i + 1} of 15</p>`) : padH(c, a));
    }
    return `<div class="ph">${hd}${c && a.s == "q" && a.f == 0 && last2(c, a.i) ? DBL : ""}${m}${c && (c.hold != null || !S.solo && tvP) ? `<div class="pzd"><h2>Paused</h2>${isBoss() && tvP ? rb("pause", "Carry on", "main") : "<p>Back in a moment.</p>"}</div>` : ""}</div>`;
  }, tv2 = function() {
    const c = S.cur, a = c && at(c), hs = S.hp && S.name;
    const hd = (x = "", nb) => `<header>${nb ? "" : bk}${hs ? `<span class="pill">${esc(S.name)}: ${total()}</span>` : ""}<span id="st">${x}</span><span id="cnt"></span><span class="sp"></span>${window.PARTY && c ? btn("party", "Add a player", "quiet") : ""}${c && c.type != 5 && a.s != "end" ? btn("pause", S.pz ? "Carry on" : "Pause", "quiet") : ""}${!c && live(S.prev) ? btn("resume", "Carry on with " + T[S.prev.type].n, "main") : ""}</header>`;
    const W = (b2) => `<div class="tv">${b2}${c && S.pz ? `<div class="pzd"><h2>Paused</h2>${btn("pause", "Carry on", "main")}</div>` : ""}</div>`, tall = innerHeight > innerWidth && !window.IS_TV && !S.up;
    if (tall && sub != "setup" && (!c || a.s != "q")) return `<div class="ph"><header>${bk}</header><div class="mid"><svg class="turn" viewBox="0 0 120 90"><rect x="8" y="8" width="104" height="66" rx="6" fill="#2b0b0d"/><rect x="13" y="13" width="94" height="56" rx="2" fill="#ffc629"/><path d="M40 82h40" stroke="#2b0b0d" stroke-width="7" stroke-linecap="round"/><rect x="36" y="26" width="48" height="28" rx="5" fill="#d92f1f" stroke="#2b0b0d" stroke-width="4"/></svg><h2>Turn this phone sideways</h2><p>The TV copies the shape of your phone, so sideways fills the whole screen.</p><p>Nothing happening? Turn off rotation lock in Control Centre. If it still stays upright, open the game in Safari instead of the Claude app.</p>${btn("up", "Carry on upright", "quiet")}</div></div>`;
    if (sub == "set") return W(hd("") + `<div class="q">${sets()}</div>`);
    if (sub == "setup") return `<div class="ph"><header>${bk}</header><div class="mid"><h2>Show this phone on the TV</h2><ol class="stp"><li><span>Turn on screen mirroring. On iPhone it's in Control Centre. On Samsung it's called Smart View.</span></li><li><span>Pick your character. You can still play: tap answers right here.</span></li><li><span>Press start and turn this phone sideways.</span></li></ol><input id="name" maxlength="14" placeholder="Your name" aria-label="Your name" value="${esc(S.name)}"><p class="err">${msg}</p>${avs()}${btn("tvgo", "Start the party", "main")}${btn("tvonly", "I'm not playing, just showing", "quiet")}</div></div>`;
    if (!c) {
      if (sub == "bar") {
        const L = stand(), known = onl.size > 0, mx = known ? Math.max(...L.map((b2) => b2.p), 10) : S.tvr.reduce((s, t) => s + T[t].max, 0) || 800, V = known ? Math.round(bar * mx) : Math.round(bar * mx / 10) * 10, up = L.filter((b2) => b2.p > V), win = known && up.length && up.every((b2) => b2.p == up[0].p);
        return W(hd() + (win ? `<div class="q"><p style="font-size:1.3em">${up.length > 1 ? "They cannot be split" : "Last one standing"}</p><h2 class="pop" style="font-size:clamp(44px,15vmin,150px);color:var(--y)">${up.map((b2) => esc(b2.n)).join(" and ")}</h2><div class="win">${up.map((b2) => {
          var _a;
          return av((_a = b2.av) != null ? _a : 0);
        }).join("")}</div><p style="font-size:1.3em">takes the crown with ${up[0].p} points</p></div>` : `<div class="q"><p style="font-size:1.3em">Everyone on your feet. Stay standing if you have more than</p><div class="big num pop" style="font-size:clamp(56px,24vmin,260px);color:var(--y)">${V}</div>${known ? `<p style="font-size:1.2em"><b>${up.length} still standing</b></p><div class="lb">${up.map((b2) => `<span>${esc(b2.n)}</span>`).join("")}</div>` : '<p style="font-size:1.3em">Last one standing takes the crown.</p>'}</div>`) + `<div class="row" style="justify-content:center">${btn("low", "Lower it a touch", "quiet")}${win ? "" : btn("raise", "Raise the bar", "main")}${btn("finish", "See who won")}${btn("menu", "All games")}</div>`);
      }
      if (sub == "lobby" && WEB) {
        const L = [...S.hp && S.name ? [{ n: S.name, av: S.av }] : [], ...onl.values()], ok = PARTY.linked(), w = naming(), b2 = [...onl.values()].find((p) => p.u == boss), url = `<b class="url">${SITE}</b>`;
        return W(hd('<b class="lg">Sofa Showdown</b>', window.IS_TV) + `<div class="lby"><div class="lq"><div class="qw">${window.QR || ""}</div></div><div class="lr">${L.length || w ? `<h2>${L.length ? `Who's in: ${L.length}` : "Someone is joining"}</h2><div class="pls big1 ${L.length > 8 ? "many" : ""}">${L.map((p) => chip(p)).join("")}${w ? `<div class="pl ghost"><b>${w} typing ${w == 1 ? "a name" : "names"}…</b></div>` : ""}</div>` : `<h2>${ok ? "Everyone, get your phones out" : "Opening the party…"}</h2><ol class="stp"><li><span>Open your phone's camera</span></li><li><span>Point it at the square</span></li><li><span>Tap the link that pops up</span></li></ol>${!ok && performance.now() - born > 9e3 ? '<p class="err">This screen has no internet. Check its connection.</p>' : ""}`}<div class="nocam"><span>No camera? On your phone go to ${url} and type</span><div class="pcode">${PARTY.code}</div></div></div></div><div class="row" style="justify-content:center">${btn("menu", "Choose a game", L.length ? "main" : "quiet")}${S.tvr.length ? btn("board", "Leaderboard", "quiet") : ""}${btn("sett", "Settings", "quiet")}${window.IS_TV ? "" : btn("notv", "Not the TV?", "quiet")}${b2 ? `<b class="nx">${esc(b2.n)} can also pick on their phone</b>` : ""}</div>`);
      }
      if (sub == "win") {
        const L = finl(), W1 = L.filter((b2) => b2.k == 1 && b2.p), pod = [L[1], L[0], L[2]].filter((b2) => b2 && b2.p);
        return W(hd("Final result") + (W1.length ? `<div class="fin"><h2 class="pop">${W1.length > 1 ? "It is a tie: " : ""}${W1.map((b2) => esc(b2.n)).join(" and ")} ${W1.length > 1 ? "win" : "wins"}!</h2><div class="pod">${pod.map((b2) => {
          var _a;
          return `<div class="p${b2.k}">${av((_a = b2.av) != null ? _a : 0)}<b>${esc(b2.n)}</b><div><em>${ORD(b2.k)}</em>${b2.p}</div></div>`;
        }).join("")}</div><div class="lb">${L.slice(3, 20).map((b2) => `<span>${b2.k}. ${esc(b2.n)} <b>${b2.p}</b></span>`).join("")}</div></div>${[...Array(26)].map((_, i2) => `<i class="cf" style="left:${i2 * 37 % 100}%;background:${COL[i2 % 16]};animation-delay:${-(i2 * 0.43) % 5}s"></i>`).join("")}` : '<div class="q"><h2>No scores yet</h2><p>Play a round first.</p></div>') + `<div class="row" style="justify-content:center">${btn("menu", "Keep playing", "main")}${btn("board", "Leaderboard")}${btn("newgame", show ? "Tap again: all scores to zero" : "Reset scores", "quiet")}</div>`);
      }
      if (sub == "board" && WEB && !S.be) {
        const L = stand().slice(0, 20), k = L.length > 7 ? 2 : 1;
        return W(hd() + `<h2>${L[0] && L[0].p ? L[1] && L[1].p == L[0].p ? "Neck and neck at the top" : esc(L[0].n) + " is in the lead" : "Leaderboard"}</h2>${L.length ? `<div class="brd" style="--r:${Math.max(5, Math.ceil(L.length / k))};--k:${k}">${L.map((b2) => {
          var _a;
          return `<div class="${b2.p && b2.p == L[0].p ? "top" : ""}"><em>${1 + L.filter((q) => q.p > b2.p).length}</em>${av((_a = b2.av) != null ? _a : 0)}<span>${esc(b2.n)}</span><b>${b2.p}</b></div>`;
        }).join("")}</div>` : '<div class="q"><p>Nobody is in yet. Names and scores show up here.</p></div>'}<div class="row" style="justify-content:center">${btn("menu", "All games", "main")}${btn("finish", "See who won")}${btn("be", "Add someone with no phone", "quiet")}</div>`);
      }
      if (sub == "board") {
        const L = stand();
        return W(hd() + `<h2>${L[0] && L[0].p ? esc(L[0].n) + " is in the lead" : "Leaderboard"}</h2><p>${WEB ? "Phones fill in their own scores. For anyone without one, add their name and type their points." : "Add each player once, then type in their total from their phone. It stays saved on this phone."}</p><div class="board">${L.map((b2, k) => {
          var _a;
          return `<div class="r"><span class="rk">${k + 1}</span>${av((_a = b2.av) != null ? _a : k % 16)}<span class="nm"><b>${esc(b2.n)}</b>${b2.f ? `<small>Frenzy ${b2.f}</small>` : ""}</span>${b2.i < 0 || b2.live ? `<b class="sc">${b2.p}</b>` : `<input data-b="${b2.i}" inputmode="numeric" aria-label="Score for ${esc(b2.n)}" value="${b2.p}">`}${b2.i < 0 || b2.live ? "<span></span>" : `<button data-a="delb" data-v="${b2.i}" class="quiet" aria-label="Remove ${esc(b2.n)}">×</button>`}</div>`;
        }).join("")}</div><div class="row"><div class="sp"><input id="bn" maxlength="14" placeholder="Add a player" aria-label="Add a player"></div>${btn("addb", "Add", "main")}${btn("menu", "All games")}</div>`);
      }
      if (sub == "impn") return W(hd() + `<div class="q"><h2>How many of you are playing Imposter?</h2><div class="row">${btn("n", "−", "", "-1")}<span class="big num" style="min-width:2ch">${S.n}</span>${btn("n", "+", "", "1")}</div><p>${S.hp ? "Count yourself in. You'll peek on someone else's phone, because this one is on the TV." : "Count everyone. Anyone without a phone can peek on a friend's."}</p>${btn("go", "Start Imposter", "main", "5")}</div>`);
      const tile = (i2) => `<button data-a="${i2 == 5 ? "impn" : "go"}" data-v="${i2}" class="${TC[i2]}">${ico(i2)}<span><b>${T[i2].n}</b><small>${T[i2].d}</small></span></button>`;
      return W(hd() + `<h2>Choose a game</h2><div class="wd mw"><div class="gms"><div class="top3">${WEB ? `<button data-a="race" data-v="" class="ink">${ico("race")}<span><b>Racing</b><small>3D cars. Your phone is the wheel.</small></span></button>` : `<button data-a="bar" data-v="" class="ink">${ico("any")}<span><b>Last one standing</b><small>Stand up, scores out loud.</small></span></button>`}${tile(4)}<button data-a="mix" data-v="" class="c0">${ico("mix")}<span><b>Party mix</b><small>Eight rounds back to back, one winner.</small></span></button></div><div class="rounds n${ORDR.length}">${ORDR.map(tile).join("")}</div></div><div class="jn" data-a="${WEB ? "lobby" : "none"}"><div class="qw">${window.QR || QR}</div><b>${WEB ? PARTY.code : "Scan to join"}</b><span>${onl.size ? `${onl.size} ${onl.size == 1 ? "phone" : "phones"} in` : "Any time, even mid-round"}</span></div></div><div class="row">${btn("board", "Leaderboard")}${btn("finish", "See who won")}<span class="sp"></span>${btn("sett", "Settings", "quiet")}${btn("newgame", show ? "Tap again: all scores to zero" : "Reset scores", "quiet")}</div>`);
    }
    const qr = `<div class="qr">${window.QR || QR}Scan to join</div>`;
    if (a.s == "lobby") return W(hd() + `<div class="lob"><div class="iw">${demo(c.type)}</div><div><h2>${T[c.type].n}</h2><p>${CAP[c.type]}</p>${c.x == 2 ? '<p class="dbl">Final round: double points!</p>' : ""}${WEB ? "" : `<p>On your phone, type <b class="url">${c.code}</b></p>`}<div class="big code" id="cd"></div>${btn("more", "Need more time?", "quiet")}</div><div class="qr sm">${window.QR || QR}<span>Not in yet?</span><b>${WEB ? PARTY.code : c.code}</b></div></div>`);
    if (a.s == "end") {
      return W(hd() + `<div class="q rend">${((st2) => st2 ? `<p>${T[c.type].n} winner</p><div class="win">${av(st2.win.av)}</div><h2 class="pop" style="color:var(--y)">${esc(st2.win.n)}</h2><p><b>+${st2.win.g} points</b></p>${st2.up ? `<p>Biggest climb: ${esc(st2.up.n)}, up ${st2.up.d} places</p>` : ""}` : '<h2 class="pop">Round over!</h2><p style="font-size:1.3em">Your new total is on your phone.</p>')(story(c))}${lbH(16)}</div><div class="row" style="justify-content:center">${S.mix ? `<b class="nx">${S.mix.i + 1 < S.mix.q.length ? "Next: " + T[S.mix.q[S.mix.i + 1]].n + (S.mix.i + 2 == S.mix.q.length ? ", double points," : "") : "Next: the final showdown"} in <span id="mx"></span></b>${btn("mixnow", "Start now", "main")}${btn("mixoff", "Stop the mix", "quiet")}${btn("finish", "See who won", "quiet")}` : btn("menu", "Next game", "main") + btn("board", "Leaderboard") + btn("finish", "See who won")}</div>`);
    }
    if (a.s == "imp") {
      const I = imp(c);
      return W(hd("Imposter") + (show ? `<div class="q"><p style="font-size:1.3em">The secret word was</p><h2>${I.word}</h2><p style="font-size:1.3em">and the imposter was</p><div class="big num pop" style="color:var(--y)">${((p) => p ? esc(p.n) : "Number " + I.who)(c.im && [...onl.values()].find((p) => p.u == c.im[I.who - 1]))}</div><p>Did you catch them? Answer on your phone.</p><p class="sm1">Caught: 200 points each. Got away: 400 to the imposter.</p>${hs && ans(c, 0) == null ? `<div class="row">${esc(S.name)} scored ${btn("imph", "0", "", "0")}${btn("imph", "200", "", "200")}${btn("imph", "400", "", "400")}</div>` : ""}</div><div class="row" style="justify-content:center">${btn("impn", "Play again", "main")}${btn("menu", "All games")}</div>` : `<div class="lob"><div class="iw">${demo(5)}</div><div><ol class="stp"><li><span>Peek at the word on your phone. One of you won't have it.</span></li><li><span>Take turns to say one word about it.</span></li><li><span>Count to three and all point at the imposter.</span></li></ol>${WEB ? "" : `<p>Type this code, then tap your number</p><div class="big code">${c.code}</div>`}<div class="row" style="margin-top:10px">${btn("reveal", "We have voted. Reveal!", "main")}</div></div>${WEB ? `<div class="qr sm">${window.QR || QR}<span>Not in yet?</span><b>${PARTY.code}</b></div>` : ""}</div>`));
    }
    const i = a.i, st = `${c.type == 4 ? "Game" : c.type == 6 ? "Bowl" : "Question"} ${i + 1} of ${T[c.type].k}`, lk = hs && ans(c, i) != null ? ` · ${esc(S.name)} is locked in` : "";
    let b = "";
    if (qz(c)) {
      const it = item(c, i);
      b = `<div class="q"><h2 class="${emoQ(it.q[0]) ? "emo" : ""}">${tuney(c) ? a.f ? esc(it.q[0]) : NOTE + T[c.type].n : esc(it.q[0])}</h2>${a.f ? '<p class="gos" id="big"></p>' : ""}</div>${optsH(it, c, a, 1)}`;
    } else if (c.type == 2) {
      const q = item(c, i).q, v = ans(c, i);
      b = `<div class="q"><h2>${q[0]}</h2>${a.f == 0 ? `<p style="font-size:1.3em">Between ${q[2]} and ${q[3]}. Lock in your guess.</p>` : a.f == 1 ? hs ? v == null ? `<p>Phones are locked. ${esc(S.name)}, quick, your guess!</p>${slider(q)}` : `<p>${esc(S.name)} says</p><div class="big num">${v}</div>` : '<p style="font-size:1.3em">Time is up. Drum roll…</p>' : `<div class="big num pop" style="font-size:clamp(70px,28vmin,260px);color:var(--y)">${q[1]}</div><p class="gos" id="big"></p>${hs ? `<p>${esc(S.name)} +${pts(c, i)}</p>` : ""}`}</div>`;
    } else if (c.type == 3) {
      const q = item(c, i).q, v = ans(c, i);
      b = (a.f == 1 ? `<div class="q"><h2 class="pop huge">Hold up your phones!</h2>${hs ? `<h2>${esc(S.name)}: ${v ? q[v.s] : "no pick"}</h2>` : ""}</div>` : a.f == 2 ? `<div class="q"><h2>${linked() ? ((n) => n[0] == n[1] ? `It's a tie: ${n[0]} each` : `${Math.max(...n)} to ${Math.min(...n)} for ${q[n[0] > n[1] ? 0 : 1]}`)(sides(c, i)) : "Count them. Which side won?"}</h2><p style="font-size:1.3em">${linked() && sides(c, i)[0] == sides(c, i)[1] ? `Everyone gets ${last2(c, i) || c.x == 2 ? 200 : 100} points.` : `${last2(c, i) || c.x == 2 ? 200 : 100} points each for the bigger side.`}</p>${hs && v && !linked() ? v.w == null ? `<div class="row">${esc(S.name)} on the bigger side? ${btn("crowd", "Yes", "main", "1")}${btn("crowd", "No", "", "0")}</div>` : `<p>${esc(S.name)} +${pts(c, i)}</p>` : ""}</div>` : `<div class="q"><h2>Which side are you on?</h2></div>`) + `<div class="opts" style="max-height:38vh">${q.map((o, j) => `<button data-a="side" data-v="${j}" class="opt c${j}">${o}</button>`).join("")}</div>`;
    } else if (c.type == 6) b = bwH(c, a, 1);
    else b = hs ? padH(c, a, 1) : a.f == 2 ? `<div class="mid"><h2 id="big">How did you do?</h2>${lbH(16)}</div>` : padH(c, a).replace(/<p class="gt">.*$/s, `<div class="mid"><h2>${fg(c, i)[1]}</h2><p>Eyes on your phones!</p><div id="who"></div></div>`);
    const sd = onl.size > 1 && c.type != 4 && c.type != 6;
    return W(hd(st + ((c.type < 4 || c.type > 6) && a.f == 0 ? lk : "")) + timer() + (a.f == 0 && last2(c, i) ? DBL : "") + (sd ? `<div class="wd"><div class="mn">${b}</div><aside id="as"></aside></div>` : b));
  }, draw2 = function() {
    const keep = [...app.querySelectorAll("input[id]:not([type=range])")].map((e) => [e.id, e.value, e == document.activeElement]);
    paintAll2();
    for (const [i, v, f] of keep) {
      const e = document.getElementById(i);
      if (e && v && (i != "bn" || !S.board.some((b) => b.n == v.trim()))) e.value = v;
      if (e && f) e.focus();
    }
  }, paintAll2 = function() {
    document.documentElement.classList.toggle("calm", !!S.calm);
    app.innerHTML = S.role == "home" ? sub == "start" ? startH() : sub == "set" ? `<div class="ph"><header>${bk}</header><div class="mid">${sets()}</div></div>` : homeH() : S.role == "tv" ? tv2() : phone2();
  }, pace2 = function(c, a) {
    var _a;
    if (S.role != "tv" || !c || c.type == 5 || a.s == "end") return;
    if (S.pz && c.hold == null && !(a.s == "q" && (c.type == 4 || c.type == 6) && a.f == 1)) {
      c.hold = el0(c);
      K = "";
      save();
    }
    if (!S.pz && c.hold != null) {
      c.sh = c.hold - (now() - c.start);
      delete c.hold;
      K = "";
      save();
    }
    if (c.hold != null || !onl.size) return;
    const P = inr(c), jump = (to) => {
      if (a.left > to + 0.3) c.sh = (c.sh || 0) + (a.left - to) * 1e3;
    };
    if (a.s == "lobby") {
      if (P.length == onl.size && a.left < 40 && !c.more) jump(11);
      return;
    }
    if (c.type == 6 && c.sg == null && a.s == "q") {
      c.sg = P.length > 1 ? 1 : 0;
      save();
    }
    if (!P.length) return;
    const h = S.hp && S.name, go = c.type == 4 || c.type == 6 ? 1 : 0;
    if (c.type == 4 && a.f == 0 && a.el > 1.5) {
      const q = aqid(c, a.i);
      if (P.every((p) => p.rd == q) && (!h || S.rdy == q)) jump(1.5);
    }
    if (a.f == go && a.el > 1) {
      const q = aqid(c, a.i);
      if ((P.every((p) => p.aq == q) || c.sg && ((_a = c.br) == null ? void 0 : _a.q) == q && P.filter((p) => p.aq == q).length >= P.length - 1) && (!h || ans(c, a.i) != null || c.type == 2)) jump(0.8);
    } else if (c.type == 2 && a.f == 1 && (h ? ans(c, a.i) != null && a.el > 1 : a.el > 2.2)) jump(0.1);
    else if (c.type == 3 && linked() && (a.f == 1 ? a.el > 5.5 : a.f == 2 && a.el > 7)) jump(0.1);
  }, gossip2 = function(c, a) {
    const q = aqid(c, a.i), L = [...onl.values()].filter((p) => p.aq == q).map((p) => [p.n, p.lp, p.lv]);
    if (S.hp && S.name && ans(c, a.i) != null) L.push([S.name, pts(c, a.i), +ans(c, a.i) || 0]);
    if (L.length < 2) return "";
    L.sort((x, y) => y[1] - x[1]);
    const n = L.filter((x) => x[1] > 0).length, t = L[0][0];
    if (qz(c)) return n ? `${n == L.length ? "Everyone" : n + " of " + L.length} got it. Fastest: ${t}` : "Nobody got that one!";
    if (c.type == 2) return `Closest: ${t} with ${L[0][2]}`;
    if (c.type == 4 || c.type == 6) return L[0][1] ? `Best: ${t}, +${L[0][1]}` : "Nobody scored!";
    return "";
  }, loop2 = function() {
    var _a, _b, _c;
    const c = S.cur;
    if (c) pace2(c, at(c));
    const a = c && at(c);
    const q = a ? a.i + "_" + a.f + c.code : "";
    if (q != pq) {
      pq = q;
      pick = null;
      if (S.role == "tv" && a) {
        if (a.s == "lobby" || a.s == "q" && a.i == 0 && a.f == 0 && ((_a = S.base) == null ? void 0 : _a.code) != c.code) snap(c);
        if (a.s == "end") mixAt = Date.now() + 14e3;
      }
      if (a && a.s == "end") {
        tada();
        if (S.role == "tv" && !c.cnt) {
          c.cnt = 1;
          S.tvr.push(c.type);
          bar = 0.1;
          save();
        }
      } else if (a && a.s == "q") {
        a.f == 0 ? beep(440, 0.2) : a.f == T[c.type].ph.length - 1 ? tada() : beep(880, 0.3);
      }
    }
    const k = vk();
    if (k != K) {
      K = k;
      draw2();
    }
    if (a && a.s == "end" && S.role == "tv" && S.mix) {
      const w = Math.ceil((mixAt - Date.now()) / 1e3), e = $("#mx");
      if (e) e.textContent = Math.max(0, w);
      if (w <= 0) {
        mixGo();
        return requestAnimationFrame(loop2);
      }
    }
    if (a) {
      const l = Math.ceil(a.left);
      const cd = $("#cd");
      if (cd) cd.textContent = l;
      const as = $("#as");
      if (as) {
        const q1 = a.s == "q" && a.f == 0 ? aqid(c, a.i) : -1, h = stand().slice(0, 10).map((b, i) => {
          var _a2;
          return `<div class="${q1 >= 0 && (b.i < 0 ? ans(c, a.i) != null : [...onl.values()].some((p) => p.u == b.pid && p.aq == q1)) ? "ok" : ""}"><em>${i + 1}</em>${av((_a2 = b.av) != null ? _a2 : 0)}<span>${esc(b.n)}</span><b>${b.p}</b></div>`;
        }).join("");
        if (as.k != h) {
          as.k = h;
          as.innerHTML = h;
          as.style.setProperty("--n", Math.max(7, Math.min(10, stand().length)));
        }
      }
      const wh = $("#who");
      if (wh) {
        const q2 = aqid(c, a.i), h = inr(c).map((p) => {
          var _a2;
          return `<div class="${p.aq == q2 ? "ok" : ""}">${av((_a2 = p.av) != null ? _a2 : 0)}<b>${esc(p.n)}</b></div>`;
        }).join("");
        if (wh.k != h) {
          wh.k = h;
          wh.className = inr(c).length > 7 ? "many" : "";
          wh.innerHTML = h;
        }
      }
      const ct = $("#cnt");
      if (ct) {
        let x = "";
        if (c.hold != null) x = "Paused";
        else if (a.s == "q" && a.f == T[c.type].ph.length - 1 && onl.size) x = gossip2(c, a);
        else if (onl.size && a.s == "lobby") x = ((n) => `${n} ${n == 1 ? "player" : "players"} ready`)(onl.size + (S.hp ? 1 : 0));
        else if (onl.size && a.s == "q" && c.type != 6 && a.f == (c.type == 4 ? 1 : 0)) {
          const q2 = aqid(c, a.i);
          let k2 = S.hp && ans(c, a.i) != null ? 1 : 0;
          for (const p of onl.values()) if (p.aq == q2) k2++;
          x = `${k2} of ${onl.size + (S.hp ? 1 : 0)} ${c.type == 4 ? "done" : "answered"}`;
        }
        if (onl.size && a.s == "q" && c.type == 4 && a.f == 0 && c.hold == null) {
          const q2 = aqid(c, a.i), P = inr(c), h = S.hp && S.name ? 1 : 0;
          x = `${P.filter((p) => p.rd == q2).length + (h && S.rdy == q2 ? 1 : 0)} of ${P.length + h} ready`;
        }
        const bg = $("#big");
        if (bg) {
          if (x && c.hold == null && bg.textContent != x) bg.textContent = x;
          x = "";
        }
        if (c.hold != null) x = "";
        if (ct.textContent != x) ct.textContent = x;
      }
      const tb = $("#tb");
      if (tb) tb.style.transform = `scaleX(${a.left / a.dur})`;
      if (l != ls) {
        ls = l;
        if (l <= 3 && l > 0 && (a.s == "lobby" || a.f == 0) && c.type != 7) {
          beep(660, 0.08);
          shake(0, 0.1);
        }
      }
      if (c.type == 3 && a.s == "q" && a.f == 2 && a.el > 0.6 && linked()) {
        const v = ans(c, a.i);
        if (v && v.w == null) {
          const n = sides(c, a.i), w = n[v.s] >= n[1 - v.s] ? 1 : 0;
          put(c, a.i, { ...v, w }, w * 100);
        }
      }
      const hc = $("#head");
      if (hc && c.type == 6 && a.s == "q" && hc.dataset.k != onlv + (((_b = c.br) == null ? void 0 : _b.q) || "")) {
        hc.dataset.k = onlv + (((_c = c.br) == null ? void 0 : _c.q) || "");
        headView2(hc, c, a.i);
      }
      if ((c.type == 4 || c.type == 6) && a.s == "q" && a.f == 1) {
        const g = $("#gz");
        if (g) {
          if (!Z || Z.el != g) mount2(c, a.i, g);
          if (a.left < 0.4) Z.end();
          else Z.tick();
        }
      } else {
        if (Z && Z.c == c && ans(c, Z.i) == null) Z.end();
        Z = null;
      }
    }
    music2(c, a);
    requestAnimationFrame(loop2);
  };
  var bowls = bowls2, aimBowl = aimBowl2, greenTV = greenTV2, aimPhone = aimPhone2, headView = headView2, mount = mount2, tune = tune2, music = music2, phone = phone2, tv = tv2, draw = draw2, paintAll = paintAll2, pace = pace2, gossip = gossip2, loop = loop2;
  const QR = '<svg viewBox="0 0 37 37"><path stroke="#2b0b0d" d="M2 2.5h7m4 0h11m1 0h1m2 0h7m-33 1h1m5 0h1m4 0h1m1 0h3m1 0h1m6 0h1m1 0h1m5 0h1m-33 1h1m1 0h3m1 0h1m1 0h1m1 0h1m2 0h1m2 0h3m1 0h2m4 0h1m1 0h3m1 0h1m-33 1h1m1 0h3m1 0h1m1 0h3m3 0h3m3 0h1m1 0h1m3 0h1m1 0h3m1 0h1m-33 1h1m1 0h3m1 0h1m1 0h2m2 0h1m2 0h1m1 0h2m2 0h1m1 0h2m1 0h1m1 0h3m1 0h1m-33 1h1m5 0h1m1 0h6m1 0h2m1 0h1m1 0h3m3 0h1m5 0h1m-33 1h7m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h7m-25 1h2m2 0h1m2 0h1m5 0h4m-25 1h1m1 0h5m2 0h2m2 0h5m2 0h1m3 0h1m1 0h5m-28 1h1m1 0h1m1 0h1m2 0h1m1 0h1m5 0h4m1 0h1m2 0h2m1 0h2m-31 1h2m2 0h4m2 0h2m3 0h2m1 0h1m3 0h1m2 0h1m2 0h1m1 0h2m-31 1h4m3 0h1m2 0h2m1 0h2m3 0h1m1 0h1m3 0h1m2 0h5m-33 1h1m5 0h2m2 0h2m3 0h1m2 0h1m2 0h2m5 0h2m2 0h1m-33 1h4m1 0h1m2 0h2m1 0h6m3 0h1m4 0h2m3 0h3m-32 1h1m2 0h1m1 0h1m1 0h1m1 0h1m6 0h1m1 0h1m2 0h1m2 0h5m1 0h1m-32 1h3m2 0h1m5 0h1m1 0h2m1 0h1m1 0h4m2 0h3m2 0h2m-30 1h3m2 0h2m3 0h1m4 0h2m1 0h2m1 0h1m2 0h1m1 0h2m3 0h1m-33 1h1m2 0h3m2 0h14m1 0h1m2 0h2m1 0h2m1 0h1m-33 1h1m2 0h1m2 0h2m7 0h3m2 0h3m2 0h1m1 0h2m1 0h2m-30 1h2m3 0h7m2 0h3m2 0h1m2 0h2m1 0h6m-28 1h2m1 0h2m3 0h2m1 0h1m5 0h1m2 0h1m1 0h1m1 0h1m2 0h1m-33 1h2m1 0h1m3 0h4m1 0h2m1 0h1m2 0h1m2 0h1m1 0h1m2 0h1m2 0h1m2 0h1m-33 1h1m1 0h1m1 0h1m1 0h2m2 0h2m2 0h3m1 0h1m2 0h1m2 0h1m2 0h2m2 0h1m-32 1h1m1 0h3m2 0h1m4 0h1m1 0h2m5 0h2m1 0h8m-32 1h1m2 0h4m3 0h6m1 0h1m4 0h7m1 0h1m-23 1h1m1 0h1m1 0h3m3 0h3m3 0h1m3 0h1m1 0h1m1 0h1m-33 1h7m2 0h2m1 0h1m1 0h2m2 0h1m1 0h5m1 0h1m1 0h1m1 0h2m-32 1h1m5 0h1m1 0h1m1 0h1m2 0h4m2 0h6m3 0h3m-31 1h1m1 0h3m1 0h1m1 0h2m2 0h1m2 0h1m2 0h2m2 0h1m1 0h6m2 0h1m-33 1h1m1 0h3m1 0h1m1 0h3m1 0h1m1 0h3m7 0h2m2 0h5m-33 1h1m1 0h3m1 0h1m1 0h1m5 0h1m2 0h2m1 0h2m1 0h1m2 0h2m1 0h2m-31 1h1m5 0h1m4 0h1m1 0h2m1 0h1m2 0h4m2 0h1m2 0h3m-31 1h7m1 0h1m3 0h2m2 0h2m5 0h5m1 0h3"/></svg>';
  const QUIZ = [
    ["How many legs does a lobster have, counting its claws?", "10", "6", "8", "14"],
    ["Which planet spins on its side?", "Uranus", "Saturn", "Mars", "Jupiter"],
    ["What is a group of crows called?", "A murder", "A gang", "A pack", "A parliament"],
    ["Which country gives London the Trafalgar Square Christmas tree?", "Norway", "Finland", "Canada", "Austria"],
    ["What is a baby kangaroo called?", "A joey", "A cub", "A kit", "A calf"],
    ["What is the capital of Australia?", "Canberra", "Sydney", "Melbourne", "Perth"],
    ["Which fruit wears its seeds on the outside?", "Strawberry", "Raspberry", "Kiwi", "Fig"],
    ["How many players does a basketball team have on court?", "5", "6", "7", "11"],
    ["In The Twelve Days of Christmas, how many lords are leaping?", "10", "9", "11", "12"],
    ["Which is the largest ocean?", "Pacific", "Atlantic", "Indian", "Arctic"],
    ["Which spice usually costs the most by weight?", "Saffron", "Cinnamon", "Vanilla", "Cardamom"],
    ["How many hearts does an octopus have?", "3", "1", "2", "8"],
    ["Which country is home to Machu Picchu?", "Peru", "Mexico", "Chile", "Brazil"],
    ["How many sides does a dodecagon have?", "12", "10", "14", "20"],
    ["In which sport would you bowl a googly?", "Cricket", "Tenpin bowling", "Lawn bowls", "Rounders"],
    ["Which bird can fly backwards?", "Hummingbird", "Kingfisher", "Swift", "Owl"],
    ["What is the hardest natural material here?", "Diamond", "Steel", "Granite", "Gold"],
    ["How many squares are in the 8 by 8 grid of a chessboard?", "64", "48", "72", "100"],
    ["Which one is NOT one of Santa's reindeer?", "Bouncer", "Vixen", "Cupid", "Comet"],
    ["Which gas do plants take in to make food?", "Carbon dioxide", "Oxygen", "Helium", "Nitrogen"],
    ["Which of these mammals lays eggs?", "Platypus", "Kangaroo", "Hedgehog", "Bat"],
    ["Which country has the most people?", "India", "China", "USA", "Indonesia"],
    ["Where is the longest bone in your body?", "Thigh", "Upper arm", "Shin", "Back"],
    ["How many strings does a violin have?", "4", "5", "6", "3"],
    ["Which metal is liquid at room temperature?", "Mercury", "Lead", "Tin", "Zinc"],
    ["In which country did tea drinking begin?", "China", "India", "England", "Turkey"],
    ["How many points is the black ball worth in snooker?", "7", "5", "6", "8"],
    ["Which is the largest animal of all?", "Blue whale", "Elephant", "Great white shark", "Giant squid"],
    ["Which city hosted the 2012 Olympics?", "London", "Paris", "Beijing", "Rio"],
    ["Which instrument usually has 47 strings and seven pedals?", "Harp", "Piano", "Cello", "Zither"],
    ["What is hummus mainly made from?", "Chickpeas", "Lentils", "Aubergine", "Butter beans"],
    ["Which planet has the Great Red Spot?", "Jupiter", "Mars", "Saturn", "Neptune"],
    ["Which country has the most lakes?", "Canada", "Finland", "USA", "Russia"],
    ["Who painted the Mona Lisa?", "Leonardo da Vinci", "Michelangelo", "Van Gogh", "Picasso"],
    ["How many official time zones does China use?", "1", "2", "3", "5"],
    ["Which language has the most native speakers?", "Mandarin", "English", "Spanish", "Hindi"],
    ["How many cards are in a pack without jokers?", "52", "50", "54", "48"],
    ["Diwali is known as the festival of what?", "Lights", "Snow", "Kites", "Drums"],
    ["What is the smallest prime number?", "2", "1", "3", "0"],
    ["What is a baby hare called?", "A leveret", "A kit", "A fawn", "A cub"],
    ["Which is the smallest country in the world?", "Vatican City", "Monaco", "Malta", "San Marino"],
    ["Which blood type can be given to almost anyone?", "O negative", "AB positive", "A positive", "B negative"],
    ["Which country invented paper?", "China", "Egypt", "Greece", "India"],
    ["What colour is a polar bear's skin?", "Black", "White", "Pink", "Grey"],
    ["Which pasta is named after little ears?", "Orecchiette", "Farfalle", "Penne", "Rigatoni"],
    ["Which river runs through Paris?", "Seine", "Rhône", "Loire", "Danube"],
    ["Which country gave the Statue of Liberty to the USA?", "France", "Britain", "Spain", "Italy"],
    ["Who wrote A Christmas Carol?", "Charles Dickens", "Roald Dahl", "Jane Austen", "Beatrix Potter"],
    ["In A Christmas Carol, how many ghosts visit Scrooge, counting Marley?", "4", "3", "5", "2"],
    ["How many zeros are in one billion?", "9", "6", "12", "8"],
    ["Which country's flag is not a rectangle or a square?", "Nepal", "Bhutan", "Switzerland", "Qatar"],
    ["What is a group of flamingos called?", "A flamboyance", "A blush", "A tutu", "A parade"],
    ["Which nut is used to make marzipan?", "Almond", "Hazelnut", "Walnut", "Cashew"],
    ["Which Shakespeare play has the line 'To be, or not to be'?", "Hamlet", "Macbeth", "Othello", "Romeo and Juliet"],
    ["What is the longest river in the UK?", "Severn", "Thames", "Trent", "Mersey"],
    ["What is the highest mountain in the UK?", "Ben Nevis", "Snowdon", "Scafell Pike", "Slieve Donard"],
    ["Which planet is closest to the Sun?", "Mercury", "Venus", "Mars", "Earth"],
    ["How many wives did Henry VIII have?", "6", "5", "7", "8"],
    ["Which chess piece can only move diagonally?", "Bishop", "Rook", "Knight", "Queen"],
    ["In which sport does 'love' mean zero?", "Tennis", "Golf", "Cricket", "Hockey"],
    ["What was Disney's first full-length animated film?", "Snow White", "Pinocchio", "Bambi", "Cinderella"],
    ["Which bird lays the biggest eggs?", "Ostrich", "Emu", "Albatross", "Golden eagle"],
    ["What does a cartographer make?", "Maps", "Cartoons", "Boxes", "Carriages"],
    ["In which country is KFC a popular Christmas dinner?", "Japan", "Brazil", "Germany", "Canada"],
    ["Which reindeer is named first in The Night Before Christmas?", "Dasher", "Dancer", "Rudolph", "Blitzen"],
    ["In Home Alone, where is Kevin's family flying to?", "Paris", "London", "Rome", "Florida"],
    ["What is a baby swan called?", "A cygnet", "A gosling", "A pullet", "A squab"],
    ["Which of these is NOT a fruit to a botanist?", "Rhubarb", "Cucumber", "Pumpkin", "Tomato"],
    ["About how much of an adult's body is water?", "60%", "30%", "80%", "95%"],
    ["What is sushi rice seasoned with?", "Vinegar", "Soy sauce", "Lemon juice", "Fish sauce"],
    ["Which Indian city is the home of Bollywood?", "Mumbai", "Delhi", "Kolkata", "Chennai"],
    ["In which city is the Taj Mahal?", "Agra", "Delhi", "Jaipur", "Mumbai"],
    ["How many balls make up a cricket over?", "6", "5", "8", "10"],
    ["Which animal can reach the highest speed?", "Peregrine falcon", "Cheetah", "Sailfish", "Golden eagle"],
    ["Which temperature is the same in Celsius and Fahrenheit?", "Minus 40", "Zero", "Minus 18", "100"],
    ["Which letter is in no US state name?", "Q", "Z", "X", "J"]
  ];
  const EMO = [
    ["🦁👑", "The Lion King", "Madagascar", "The Jungle Book", "Narnia"],
    ["🕷️👨", "Spider-Man", "Ant-Man", "Batman", "Charlotte's Web"],
    ["❄️👸⛄", "Frozen", "The Snowman", "Ice Age", "Snow White"],
    ["🏠😱👦", "Home Alone", "Matilda", "Stuart Little", "Monster House"],
    ["🐟🔍", "Finding Nemo", "Shark Tale", "Jaws", "The Little Mermaid"],
    ["🚢🧊💔", "Titanic", "Moana", "Happy Feet", "Life of Pi"],
    ["🦈🏖️", "Jaws", "Baywatch", "Free Willy", "Shark Tale"],
    ["🤠🚀🧸", "Toy Story", "Cars", "Paddington", "The Lego Movie"],
    ["🐼🥋", "Kung Fu Panda", "The Karate Kid", "Mulan", "Zootopia"],
    ["👻🚫", "Ghostbusters", "Casper", "Monsters, Inc.", "Coco"],
    ["🦖🏝️", "Jurassic Park", "Godzilla", "King Kong", "Ice Age"],
    ["🎈🏠👴", "Up", "Coco", "Big", "The Wizard of Oz"],
    ["🐀👨‍🍳", "Ratatouille", "Stuart Little", "Chicken Run", "Flushed Away"],
    ["🍫🏭👦", "Charlie and the Chocolate Factory", "Matilda", "Oliver!", "Elf"],
    ["🧙‍♂️⚡🏰", "Harry Potter", "Frankenstein", "The Hobbit", "Shrek"],
    ["🚂❄️🎅", "The Polar Express", "Elf", "The Grinch", "Arthur Christmas"],
    ["🧜‍♀️🌊", "The Little Mermaid", "Moana", "Luca", "Finding Dory"],
    ["🐻🧥🇬🇧", "Paddington", "The Jungle Book", "Brother Bear", "Mary Poppins"],
    ["🤖🌱", "WALL-E", "Big Hero 6", "Transformers", "The Lorax"],
    ["👠🎃🕛", "Cinderella", "Tangled", "The Wizard of Oz", "Hocus Pocus"],
    ["🧞🪔", "Aladdin", "Mulan", "Hercules", "Encanto"],
    ["🦍🏙️", "King Kong", "Tarzan", "Godzilla", "Sing"],
    ["🐘🪶", "Dumbo", "The Jungle Book", "Bambi", "Horton Hears a Who!"],
    ["🏴‍☠️🌊", "Pirates of the Caribbean", "Peter Pan", "The Goonies", "Moana"],
    ["👽🚲🌕", "E.T.", "WALL-E", "The Iron Giant", "Men in Black"],
    ["🐷🕸️", "Charlotte's Web", "Babe", "Chicken Run", "Sing"],
    ["🦇🌃🦸", "Batman", "Spider-Man", "Superman", "Ant-Man"],
    ["💍🌋", "The Lord of the Rings", "How to Train Your Dragon", "Shrek", "Aladdin"],
    ["🚗⚡🏁", "Cars", "Planes", "Transformers", "Bee Movie"],
    ["🐝⚖️", "Bee Movie", "Ratatouille", "Zootopia", "Madagascar"],
    ["👨‍👩‍👧‍👦💥🦸", "The Incredibles", "Megamind", "Big Hero 6", "Despicable Me"],
    ["🍌💛👓", "Minions", "Madagascar", "Trolls", "Sing"],
    ["👹🧅🐴", "Shrek", "The Gruffalo", "Trolls", "Beauty and the Beast"],
    ["🌹👹👸", "Beauty and the Beast", "Shrek", "Cinderella", "Tangled"],
    ["👶💼🍼", "The Boss Baby", "Storks", "Monsters, Inc.", "Elf"],
    ["🐧💃", "Happy Feet", "Surf's Up", "Madagascar", "Ice Age"],
    ["🎩🐇⏰", "Alice in Wonderland", "Peter Rabbit", "Mary Poppins", "The Wizard of Oz"],
    ["🚀🥔👨", "The Martian", "Interstellar", "Gravity", "Apollo 13"],
    ["🕶️💊", "The Matrix", "Men in Black", "Inception", "Tron"],
    ["🏢💥🎄", "Die Hard", "Home Alone", "Gremlins", "Elf"],
    ["🧝🗽", "Elf", "The Grinch", "Arthur Christmas", "Home Alone"],
    ["💚🎁😠", "The Grinch", "Shrek", "Elf", "Scrooge"],
    ["🌊🛶🐔", "Moana", "Chicken Run", "Pocahontas", "Life of Pi"],
    ["💀🎸", "Coco", "School of Rock", "Corpse Bride", "Casper"],
    ["☂️👜🎶", "Mary Poppins", "Nanny McPhee", "Matilda", "Annie"]
  ];
  const NUM = [
    ["How many bones are in an adult human body?", 206, 100, 400, 1],
    ["How tall is the Eiffel Tower, in metres?", 330, 100, 600, 5],
    ["What year did the first iPhone go on sale?", 2007, 1995, 2015, 1],
    ["How long is a marathon, to the nearest kilometre?", 42, 20, 80, 1],
    ["How many countries are members of the United Nations?", 193, 100, 300, 1],
    ["How many teeth does a full adult mouth have?", 32, 16, 60, 1],
    ["How high is Everest, in metres?", 8849, 5e3, 12e3, 50],
    ["What year did the Titanic sink?", 1912, 1880, 1950, 1],
    ["For how many full years was Elizabeth II queen?", 70, 30, 100, 1],
    ["How many dots are there on a pair of dice?", 42, 20, 80, 1],
    ["How many minutes are in a day?", 1440, 500, 3e3, 10],
    ["How many London Underground stations are there?", 272, 100, 500, 1],
    ["What year did people first walk on the Moon?", 1969, 1940, 1990, 1],
    ["What is the classic maximum break in snooker?", 147, 50, 250, 1],
    ["Count every gift in The Twelve Days of Christmas. How many?", 364, 50, 600, 1],
    ["How many keys are on a standard piano?", 88, 40, 150, 1],
    ["What year did the Channel Tunnel open?", 1994, 1970, 2010, 1],
    ["How many squares are on a Scrabble board?", 225, 100, 400, 1],
    ["What year was the World Wide Web first proposed?", 1989, 1965, 2005, 1],
    ["How many tiles are in an English Scrabble set?", 100, 50, 200, 1],
    ["How many floors does the Burj Khalifa have?", 163, 80, 250, 1],
    ["Water boils at how many degrees Fahrenheit?", 212, 100, 400, 1],
    ["How many seconds are in an hour?", 3600, 1e3, 6e3, 50],
    ["How many states are in the USA?", 50, 30, 80, 1],
    ["What year did the Berlin Wall come down?", 1989, 1960, 2010, 1],
    ["How many days does the Moon take to go round Earth?", 27, 5, 60, 1],
    ["How many chromosomes are in a normal human cell?", 46, 10, 100, 1],
    ["What year did the first Harry Potter book come out?", 1997, 1980, 2010, 1],
    ["How tall is the tower Big Ben hangs in, in metres?", 96, 40, 200, 1],
    ["How many hours are in a week?", 168, 80, 250, 1],
    ["What year did The Beatles release Love Me Do?", 1962, 1950, 1975, 1],
    ["How many tiles are in a standard set of dominoes?", 28, 10, 60, 1],
    ["How many feet are in a mile?", 5280, 2e3, 8e3, 20],
    ["How many balls start on a snooker table, counting the white?", 22, 10, 40, 1],
    ["How many MPs sit in the House of Commons?", 650, 300, 1e3, 5],
    ["The first text message said Merry Christmas. What year was it sent?", 1992, 1975, 2005, 1],
    ["How many years did the Hundred Years' War last?", 116, 50, 200, 1]
  ];
  const SPLIT = [
    ["Beach", "Mountains"],
    ["Tea", "Coffee"],
    ["Early bird", "Night owl"],
    ["Always too hot", "Always too cold"],
    ["Fight one horse-sized duck", "Fight 100 duck-sized horses"],
    ["Roast potatoes", "Chips"],
    ["Talk to animals", "Speak every language"],
    ["Phone call", "Text"],
    ["Lose your phone", "Lose your keys"],
    ["Be invisible", "Be able to fly"],
    ["Crunchy peanut butter", "Smooth peanut butter"],
    ["Sing in public", "Dance in public"],
    ["Go to the past", "Go to the future"],
    ["Cook", "Wash up"],
    ["Sweet popcorn", "Salty popcorn"],
    ["Never eat cheese again", "Never eat chocolate again"],
    ["Window seat", "Aisle seat"],
    ["Cats", "Dogs"],
    ["Always arrive an hour early", "Always arrive 20 minutes late"],
    ["Have a pause button", "Have a rewind button"],
    ["Camping", "Hotel"],
    ["Save the best bite for last", "Eat the best bite first"],
    ["Live in a treehouse", "Live on a boat"],
    ["Win every argument", "Win every board game"],
    ["Christmas Eve", "Christmas Day"],
    ["Turkey", "Any other roast"],
    ["Real tree", "Fake tree"],
    ["Open presents slowly", "Rip them open"],
    ["No phone for a year", "No TV for a year"],
    ["Bath", "Shower"],
    ["Read the book", "Watch the film"],
    ["Give up sweet food", "Give up salty food"],
    ["Be the funniest person here", "Be the cleverest person here"],
    ["Always sing instead of talk", "Always dance instead of walk"],
    ["Curry", "Pizza"],
    ["Sprouts: yes please", "Sprouts: no thanks"],
    ["Drive", "Be the passenger"],
    ["Free flights for life", "Free food for life"],
    ["Be famous", "Be rich"],
    ["Stay up all night", "Get up at 4am"]
  ];
  const WORDS = ["Airport", "Wedding", "Snowman", "Supermarket", "Dentist", "Pizza", "Swimming pool", "Football match", "Birthday cake", "Elephant", "School", "Umbrella", "Cinema", "Campfire", "Barbecue", "Hairdresser", "Spaghetti", "Zoo", "Train", "Library", "Ice cream", "Pirate", "Karaoke", "Castle", "Pyjamas", "Traffic jam", "Haunted house", "Lawnmower", "Penguin", "Beach", "Moon", "Fireworks", "Museum", "Bath", "Sandwich", "Gym", "Farm", "Robot", "Hospital", "Theme park", "Submarine", "Volcano", "Bakery", "Chess", "Camel", "Passport", "Picnic", "Skiing", "Toothbrush", "Dinosaur", "Ghost", "Jungle", "Circus", "Taxi", "Rainbow", "Honey", "Sunglasses", "Lighthouse", "Popcorn", "Roller coaster"];
  const T = [
    { n: "Quick quiz", d: "Tap the answer, fast.", k: 8, ph: [12, 8], max: 800, packs: 5 },
    { n: "Emoji flicks", d: "Name the film.", k: 8, ph: [12, 8], max: 800, packs: 3 },
    { n: "Closest wins", d: "Guess the number.", k: 6, ph: [18, 7, 9], max: 600, packs: 4 },
    { n: "Split the room", d: "This or that?", k: 6, ph: [12, 8, 9], max: 600, packs: 4 },
    { n: "Frenzy", d: "15 quick mini-games in a row.", k: 15, ph: [9, 10, 4], max: 1500, packs: 10 },
    { n: "Imposter", d: "Who's bluffing?", k: 1, ph: [1], max: 400, packs: 1 },
    { n: "Bowls", d: "Nearest the white ball.", k: 4, ph: [9, 42, 8], max: 640, packs: 3 },
    { n: "Name that carol", d: "Christmas tunes.", k: 8, ph: [15, 8], max: 800, packs: 2 },
    { n: "Name that tune", d: "World-famous tunes.", k: 8, ph: [15, 8], max: 800, packs: 2 },
    { n: "Pop songs", d: "Chart hits and singers.", k: 8, ph: [12, 8], max: 800, packs: 2 }
  ];
  const JB = "e e e2 e e e2 e g c1.5 d.5 e4 f f f1.5 f.5 f e e e.5 e.5", TU = [
    ["Jingle Bells", 196, JB + " e d d e d2 g2 " + JB + " g g f d c4"],
    ["We Wish You a Merry Christmas", 168, "g, c c.5 d.5 c.5 b,.5 a, a, a, d d.5 e.5 d.5 c.5 b, g, g, e e.5 f.5 e.5 d.5 c a, g,.5 g,.5 a, d b, c2"],
    ["Silent Night", 96, "g1.5 a.5 g e3 g1.5 a.5 g e3 d'2 d' b3 c'2 c' g3 a2 a c'1.5 b.5 a g1.5 a.5 g e3"],
    ["Deck the Halls", 176, "g1.5 f.5 e d c d e c d.5 e.5 f.5 d.5 e1.5 d.5 c b, c2 g1.5 f.5 e d c d e c d.5 e.5 f.5 d.5 e1.5 d.5 c b, c2"],
    ["The Twelve Days of Christmas", 120, "c.5 c.5 f f.5 f.5 f e.5 f.5 g.5 a.5 _b.5 g.5 a2 _b.5 c' d'.5 _b.5 a.5 f g f2"],
    ["Joy to the World", 132, "c'2 b1.5 a.5 g3 f e2 d2 c3 g a3 a b3 b c'3"],
    ["O Christmas Tree", 116, "g, c.75 c.25 c1.5 d.5 e.75 e.25 e1.5 e.5 d.5 e.5 f b, d c g, c.75 c.25 c1.5 d.5 e.75 e.25 e1.5 e.5 d.5 e.5 f b, d c"],
    ["Good King Wenceslas", 168, "c c c d c c g,2 a, g, a, b, c2 c2 c c c d c c g,2 a, g, a, b, c2 c2"],
    ["O Come, All Ye Faithful", 132, "c c2 g, c d2 g,2 e d e f e2 d c c2 b, a, b, c d e b,2 a,1.5 g,.5 g,3"],
    ["Hark! The Herald Angels Sing", 138, "g, c c1.5 b,.5 c e e d g g g1.5 f.5 e d e2 g, c c1.5 b,.5 c e e d g d d1.5 b,.5 b, a, g,2"],
    ["God Rest Ye Merry, Gentlemen", 168, "e e b b a g #f e d e #f g a b3 e e b b a g #f e d e #f g a b3"],
    ["The First Noel", 112, "e.5 d.5 c1.5 d.5 e.5 f.5 g2 a.5 b.5 c' b a g2 a.5 b.5 c' b a g a b c' g f e2"],
    ["Auld Lang Syne", 116, "g, c1.5 c.5 c e d1.5 c.5 d e c1.5 c.5 e g a3 a g1.5 e.5 e c d1.5 c.5 d e c1.5 a,.5 a, g, c3"],
    ["In the Bleak Midwinter", 96, "e1.5 f.5 g e d2 c2 d1.5 e.5 d a, d4 e1.5 f.5 g e d2 c2 d e d1.5 c.5 c4"],
    ["Ding Dong Merrily on High", 176, "c c d.5 c.5 b,.5 a,.5 g,3 g, a, c c b, c2 c2 c c d.5 c.5 b,.5 a,.5 g,3 g, a, c c b, c2 c2"],
    ["While Shepherds Watched", 116, "c e1.5 d.5 c f f e d2 e g g #f g3"],
    ["We Three Kings", 176, "b2 a g2 e #f g #f e3 b2 a g2 e #f g #f e3 g2 g a2 a b2 b d' c' b a b a g2 #f e3"],
    ["Good Christian Men, Rejoice", 190, "f f2 f a2 _b c'2 d' c'2 c' f2 f a2 _b c'2 d' c'3 c'2 d' c'2 _b a2 g f3 f3"],
    ["Sussex Carol", 190, "d' d'2 b c'2 d' b a g a2 #f g2 g a b c' b2 a g2 d' d'2 b c'2 d' b a g a2 #f g2 g a b c' b2 a g3"],
    ["O Come, O Come, Emmanuel", 126, "e g b b b a c' b a g2 a b g e g a #f e d e3"],
    ["Angels from the Realms of Glory", 150, "a a a c' c'1.5 _b.5 a2 a g a c' a1.5 g.5 f2 c'2 d'.5 c'.5 _b.5 a.5 _b2 c'.5 _b.5 a.5 g.5 a2 _b.5 a.5 g.5 f.5 g1.5 c.5 c2"],
    ["O Holy Night", 150, "e2 e e g3 g a a f a c'4 g g e d c2 e f g2 f d c4"],
    ["Carol of the Bells", 176, "_b a.5 _b.5 g _b a.5 _b.5 g _b a.5 _b.5 g _b a.5 _b.5 g d' c'.5 d'.5 _b d' c'.5 d'.5 _b d' c'.5 d'.5 _b d' c'.5 d'.5 _b"],
    ["Dance of the Sugar Plum Fairy", 92, "g'.25 e'.25 g'.5 #f'.5 #d'.5 e'.5 d'.25 d'.25 d'.5 #c'.25 #c'.25 #c'.5 c'.25 c'.25 c'.5 b.25 e'.25 c'.25 e'.25 b1.5 g.25 e.25 g.5 #f.5 c'.5 b.5 g'.25 g'.25 g'.5 #f'.25 #f'.25 #f'.5 e'.25 e'.25 e'.5"],
    ["What Child Is This?", 150, "a, c2 d e1.5 f.5 e d2 b, g,1.5 a,.5 b, c2 a, a,1.5 #g,.5 a, b,2 #g, e,2"],
    ["Once in Royal David's City", 112, "g, b, c1.5 c.5 c.5 b,.5 c.5 d.5 d c c e g1.5 g.5 g2 g, b, c1.5 c.5 c.5 b,.5 c.5 d.5 d c"],
    ["Hallelujah Chorus", 116, "c'1.5 g.5 a.5 g1.5 c'1.5 g.5 a.5 g1.5 c'1.5 g.5 a.5 g1.5 c'1.5 g.5 a.5 g1.5"]
  ];
  const nmT = (L, a) => L.map((t, i) => [t[0], t[0], ...a.map((k) => L[(i + k) % L.length][0])]), CAR = nmT(TU, [4, 9, 14]);
  const FM = [
    [
      ["Happy Birthday", 120, "g,.75 g,.25 a, g, c b,2 g,.75 g,.25 a, g, d c2 g,.75 g,.25 g e c b, a, f.75 f.25 e c d c2"],
      ["Twinkle, Twinkle, Little Star", 132, "c c g g a a g2 f f e e d d c2 g g f f e e d2"],
      ["Row, Row, Row Your Boat", 270, "c3 c3 c2 d e3 e2 d e2 f g6 c' c' c' g g g e e e c c c g2 f e2 d c6"],
      ["London Bridge Is Falling Down", 150, "g1.5 a.5 g f e f g2 d e f2 e f g2 g1.5 a.5 g f e f g2 d2 g2 e c3"],
      ["Old MacDonald Had a Farm", 160, "c c c g, a, a, g,2 e e d d c3 g, c c c g, a, a, g,2 e e d d c3"],
      ["Frère Jacques", 140, "c d e c c d e c e f g2 e f g2 g.5 a.5 g.5 f.5 e c g.5 a.5 g.5 f.5 e c c g, c2 c g, c2"],
      ["Pop Goes the Weasel", 290, "c2 c d2 d e g e c2 g, c2 c d2 d e3 c2 g, c2 c d2 d e g e c3 a3 d2 f e3 c3"],
      ["Three Blind Mice", 150, "e2 d2 c4 e2 d2 c4 g2 f f e4 g2 f f e4"],
      ["The Wheels on the Bus", 150, "g, c c.5 c.5 c e g e c2 d b,2 g, g e2 c2 g, c c.5 c.5 c e g e c2"],
      ["She'll Be Coming Round the Mountain", 168, "g,.5 a,.5 c c c c a, g, e, g, c4 c.5 d.5 e e e e g e d c d4"],
      ["When the Saints Go Marching In", 184, "c e f g4 c e f g4 c e f g2 e2 c2 e2 d4 e e d c3 c e2 g2 g f3 e f g2 e2 c2 d2 c4"],
      ["Yankee Doodle", 168, "c c d e c e d g, c c d e c2 b, g, c c d e f e d c b, g, a, b, c2 c2"],
      ["Oh! Susanna", 112, "c.25 d.25 e.5 g.5 g.75 a.25 g.5 e.5 c.5 d.5 e.5 e.5 d.5 c.5 d1.5 c.25 d.25 e.5 g.5 g.75 a.25 g.5 e.5 c.5 d.5 e.5 e.5 d.5 d.5 c2"],
      ["My Bonnie Lies over the Ocean", 160, "g, e1.5 d.5 c d c a, g, e,4 g, e1.5 d.5 c c b, c d5"],
      ["Daisy Bell (Bicycle Made for Two)", 190, "g3 e3 c3 g,3 a, b, c a,2 c g,6 d3 g3 e3 c3 a, b, c d2 e d5"]
    ],
    [
      ["Beethoven: Ode to Joy", 132, "e e f g g f e d c c d e e1.5 d.5 d2 e e f g g f e d c c d e d1.5 c.5 c2"],
      ["Beethoven: Für Elise", 84, "e'.25 #d'.25 e'.25 #d'.25 e'.25 b.25 d'.25 c'.25 a.75 c.25 e.25 a.25 b.75 e.25 #g.25 b.25 c'.75 e.25 e'.25 #d'.25 e'.25 #d'.25 e'.25 b.25 d'.25 c'.25 a.75 c.25 e.25 a.25 b.75 e.25 c'.25 b.25 a"],
      ["Beethoven's Fifth Symphony", 208, "g g g _e4 f f f d5 g g g _e _a _a _a g _e' _e' _e' c'4 g g g d _a _a _a g f' f' f' d'4"],
      ["Mozart: Eine kleine Nachtmusik", 138, "c'1.5 g.5 c'1.5 g.5 c'.5 g.5 c'.5 e'.5 g'2 f'1.5 d'.5 f'1.5 d'.5 f'.5 d'.5 b.5 d'.5 g2"],
      ["Mozart: Turkish March", 120, "#f.25 e.25 #d.25 e.25 g a.25 g.25 #f.25 g.25 b c'.25 b.25 #a.25 b.25 #f'.25 e'.25 #d'.25 e'.25 #f'.25 e'.25 #d'.25 e'.25 g'2"],
      ["Offenbach: The Can-Can", 152, "c2 d.5 f.5 e.5 d.5 g g g.5 a.5 e.5 f.5 d d d.5 f.5 e.5 d.5 c.5 c'.5 b.5 a.5 g.5 f.5 e.5 d.5 c2 d.5 f.5 e.5 d.5 g g g.5 a.5 e.5 f.5 d d d.5 f.5 e.5 d.5 c.5 g.5 d.5 e.5 c"],
      ["Rossini: William Tell Overture", 152, "g.25 g.25 g.5 g.25 g.25 g.5 g.25 g.25 c'.5 d'.5 e'.5 g.25 g.25 g.5 g.25 g.25 c'.5 e'.25 e'.25 d'.5 b.5 g.5 g.25 g.25 g.5 g.25 g.25 g.5 g.25 g.25 c'.5 d'.5 e'.5"],
      ["Strauss: The Blue Danube", 176, "c c e g g2 g' g'2 e' e'2 c c e g g2 g' g'2 f' f'2 b, b, d a a2 a' a'2 f' f'2"],
      ["Tchaikovsky: Swan Lake", 112, "e'2 a.5 b.5 c'.5 d'.5 e'1.5 c'.5 e'1.5 c'.5 e'1.5 a.5 c'.5 a.5 f.5 c'.5 a2"],
      ["Grieg: In the Hall of the Mountain King", 132, "a,.5 b,.5 c.5 d.5 e.5 c.5 e #d.5 b,.5 #d d.5 _b,.5 d a,.5 b,.5 c.5 d.5 e.5 c.5 e.5 a.5 g.5 e.5 c.5 e.5 g2"],
      ["Grieg: Morning", 230, "g e d c d e g e d c d.5 e.5 d.5 e.5 g e g a e a g e d c"],
      ["Vivaldi: Spring", 104, "c.5 e.5 e.5 e.5 d.25 c.25 g1.5 g.25 f.25 e.5 e.5 e.5 d.25 c.25 g1.5 g.25 f.25 e.5 f.25 g.25 f.5 e.5 d"],
      ["Pachelbel's Canon", 140, "e'2 d'2 c'2 b2 a2 g2 a2 b2 c'2 b2 a2 g2 f2 e2 f2 d2"],
      ["Wagner: Ride of the Valkyries", 290, "a,1.5 e,.5 a, c3 a,3 c1.5 a,.5 c e3 c3 e1.5 c.5 e g3 g,3 c1.5 g,.5 c e5"],
      ["Brahms' Lullaby", 120, "e.5 e.5 g1.5 e.5 e e.5 e.5 g2 e.5 g.5 c' b1.5 a.5 a g d.5 e.5 f d d.5 e.5 f2 d.5 f.5 b.5 a.5 g b c'2"],
      ["Bizet: Toreador Song", 112, "g a.75 g.25 e e e.75 d.25 e.75 f.25 e2 f d.75 g.25 e2 c a,.75 d.25 g,2"],
      ["Verdi: La donna è mobile", 150, "e e e g1.5 f.5 d d d d f1.5 e.5 c e e e g1.5 f.5 d d d d f1.5 e.5 c"]
    ],
    [
      ["God Save the King", 108, "c c d b,1.5 c.5 d e e f e1.5 d.5 c d c b, c3"],
      ["La Marseillaise", 124, "g,.25 g,.75 g,.25 c c d d g1.5 e.5 c.75 c.25 e.75 c.25 a, f2 d.75 b,.25 c2"],
      ["The Star-Spangled Banner", 104, "g.75 e.25 c e g c'2 e'.75 d'.25 c' e #f g2"],
      ["Land of Hope and Glory", 104, "c'2 b.5 c'.5 d' a2 g2 f2 e.5 f.5 g d4"],
      ["Scotland the Brave", 152, "c2 c1.5 d.5 e c e g c'2 c'1.5 b.5 c' g e c f2 a1.5 f.5 e g e c d2"],
      ["Amazing Grace", 104, "g, c2 e.5 c.5 e2 d c2 a, g,2 g, c2 e.5 c.5 e2 d g4"],
      ["Danny Boy", 100, "b,.5 c.5 d.5 e1.5 d.5 e.5 a.5 g.5 e.5 d.5 c.5 a,1.5 c.5 e.5 f.5 g1.5 a.5 g.5 e.5 c.5 e.5 d2"],
      ["Swing Low, Sweet Chariot", 112, "e c2 e.5 c.5 c.5 a,.5 g,2 c.5 c.5 c.5 c.5 e g g3"],
      ["What Shall We Do with the Drunken Sailor?", 168, "a a.5 a.5 a a.5 a.5 a d f a g g.5 g.5 g g.5 g.5 g c e g a a.5 a.5 a a.5 a.5 a b c' d' c' a g e d2 d2"],
      ["The Sailor's Hornpipe", 176, "c'.5 b.5 c' c c g.5 f.5 e.5 g.5 c' c'.5 e'.5 d'.5 c'.5 d' d d d.5 c.5 b,.5 d.5 g"],
      ["Korobeiniki, the falling blocks song", 150, "e' b.5 c'.5 d' c'.5 b.5 a a.5 c'.5 e' d'.5 c'.5 b1.5 c'.5 d' e' c' a a2"],
      ["The Entertainer", 92, "d.25 #d.25 e.25 c'.5 e.25 c'.5 e.25 c'1.25 c'.25 d'.25 #d'.25 e'.25 c'.25 d'.25 e'.5 b.25 d'.5 c'"],
      ["La Cucaracha", 176, "c.5 c.5 c.5 f1.5 a c.5 c.5 c.5 f1.5 a2 f f.5 e.5 e.5 d.5 d.5 c1.5 c.5 c.5 c.5 e1.5 g c.5 c.5 c.5 e1.5 g2"],
      ["Here Comes the Bride", 150, "c2 f1.5 f.5 f3 c2 g1.5 e.5 f3 c2 f1.5 _b.5 _b2 a1.5 g.5 f2 e1.5 f.5 g3"],
      ["Camptown Races", 184, "g g e g a g e2 e d3 e d3 g g e g a g e2 d e d c3"],
      ["Auld Lang Syne", 116, "g, c1.5 c.5 c e d1.5 c.5 d e c1.5 c.5 e g a3 a g1.5 e.5 e c d1.5 c.5 d e c1.5 a,.5 a, g, c3"]
    ]
  ], FT = FM.flat().map((t) => {
    const d = t[2].split(" ").reduce((v, x) => v + +(x.match(/[\d.]+$/) || [1])[0], 0) * 60 / t[1];
    return d < 7.5 ? [t[0], t[1], t[2] + " " + t[2]] : t;
  }), FQ = FM.flatMap((l) => nmT(l, [4, 7, 11]));
  const POP = [
    ["💃👸", "Dancing Queen", "Girls Just Want to Have Fun", "Bad Romance", "Material Girl"],
    ["🚀👨", "Rocket Man", "Starman", "Piano Man", "Space Oddity"],
    ["💛🚢🌊", "Yellow Submarine", "Sailing", "My Heart Will Go On", "Under the Sea"],
    ["☂️☂️☂️", "Umbrella", "Purple Rain", "It's Raining Men", "Set Fire to the Rain"],
    ["🔥🌧️", "Set Fire to the Rain", "Firework", "Umbrella", "Purple Rain"],
    ["💜🌧️", "Purple Rain", "Yellow", "Set Fire to the Rain", "It's Raining Men"],
    ["👁️🐅", "Eye of the Tiger", "Hungry Like the Wolf", "Bad Guy", "Roar"],
    ["🐺🍽️", "Hungry Like the Wolf", "Who Let the Dogs Out", "Thriller", "Eye of the Tiger"],
    ["🚪🐕❓", "Who Let the Dogs Out", "Hound Dog", "Hungry Like the Wolf", "Black Dog"],
    ["👉☀️", "Here Comes the Sun", "Walking on Sunshine", "Island in the Sun", "Blinding Lights"],
    ["🚶☀️", "Walking on Sunshine", "Here Comes the Sun", "Walk This Way", "Mr. Blue Sky"],
    ["💡💡🙈", "Blinding Lights", "Dancing in the Dark", "Mr. Brightside", "Diamonds"],
    ["🎹👨", "Piano Man", "Rocket Man", "Your Song", "Man in the Mirror"],
    ["🌉🌊😟", "Bridge over Troubled Water", "Waterloo", "Sailing", "Under the Bridge"],
    ["🪜☁️", "Stairway to Heaven", "Highway to Hell", "Mr. Blue Sky", "Tears in Heaven"],
    ["🛣️😈", "Highway to Hell", "Stairway to Heaven", "Bad Guy", "Road to Nowhere"],
    ["👶☝️➕🕐", "Baby One More Time", "Ice Ice Baby", "Baby Shark", "Rock Around the Clock"],
    ["🧊🧊👶", "Ice Ice Baby", "Baby One More Time", "Cold as Ice", "Let It Go"],
    ["👧☁️💎", "Lucy in the Sky with Diamonds", "Material Girl", "Uptown Girl", "Diamonds"],
    ["🧟🌕🕺", "Thriller", "Billie Jean", "Dancing in the Dark", "Hungry Like the Wolf"],
    ["🪞👨", "Man in the Mirror", "Piano Man", "Billie Jean", "Rocket Man"],
    ["⬆️🏙️👧", "Uptown Girl", "Downtown", "American Girl", "Material Girl"],
    ["⬆️🏙️🎸🕺", "Uptown Funk", "Downtown", "Shake It Off", "Dancing in the Street"],
    ["↗️🌈", "Over the Rainbow", "Firework", "Mr. Blue Sky", "What a Wonderful World"],
    ["🎄🎁➡️🫵", "All I Want for Christmas Is You", "Driving Home for Christmas", "Santa Baby", "Merry Xmas Everybody"],
    ["⏪🎄❤️🎁", "Last Christmas", "Santa Baby", "Driving Home for Christmas", "Stay Another Day"],
    ["🚗🏠🎄", "Driving Home for Christmas", "Last Christmas", "Step into Christmas", "Merry Xmas Everybody"],
    ["👶🦈", "Baby Shark", "Under the Sea", "Ice Ice Baby", "Yellow Submarine"],
    ["🔺⭕🟦🫵", "Shape of You", "Perfect", "Circles", "Someone You Loved"],
    ["🏰⛰️", "Castle on the Hill", "Viva la Vida", "Shape of You", "Running Up That Hill"],
    ["🏃‍♀️⬆️⛰️", "Running Up That Hill", "Castle on the Hill", "Run the World", "Walk This Way"],
    ["💐🙋‍♀️", "Flowers", "Watermelon Sugar", "Kiss from a Rose", "Diamonds"],
    ["🍉🍬", "Watermelon Sugar", "Strawberry Fields Forever", "Cake by the Ocean", "Sugar, Sugar"],
    ["🍰🌊", "Cake by the Ocean", "Watermelon Sugar", "Under the Sea", "Sugar, Sugar"],
    ["🍓🌾♾️", "Strawberry Fields Forever", "Fields of Gold", "Watermelon Sugar", "Flowers"],
    ["3️⃣🐦🐦🐦", "Three Little Birds", "Blackbird", "Rockin' Robin", "Free Bird"],
    ["📞🫵🤷‍♀️", "Call Me Maybe", "Hello", "Telephone", "Ring My Bell"],
    ["5️⃣0️⃣0️⃣🚶‍♂️", "I'm Gonna Be (500 Miles)", "Walk This Way", "Road to Nowhere", "Walking on Sunshine"],
    ["❄️👸🤷‍♀️", "Let It Go", "How Far I'll Go", "Cold as Ice", "Dancing Queen"],
    ["⬇️🌊🦀", "Under the Sea", "How Far I'll Go", "Baby Shark", "Cake by the Ocean"],
    ["👋🆕🌍", "A Whole New World", "What a Wonderful World", "Let It Go", "We Are the World"],
    ["🦁😴🌙", "The Lion Sleeps Tonight", "Roar", "Eye of the Tiger", "Circle of Life"],
    ["👨🔵☁️", "Mr. Blue Sky", "Mr. Brightside", "Over the Rainbow", "Rocket Man"],
    ["🎆🎆👩", "Firework", "Set Fire to the Rain", "Diamonds", "Flowers"],
    ["Who sang Rolling in the Deep?", "Adele", "Amy Winehouse", "Duffy", "Dua Lipa"],
    ["Which band made Bohemian Rhapsody?", "Queen", "The Beatles", "Led Zeppelin", "Pink Floyd"],
    ["Which band made Wonderwall?", "Oasis", "Blur", "Pulp", "Coldplay"],
    ["Which group made Mamma Mia?", "ABBA", "Boney M.", "Bee Gees", "Blondie"],
    ["Who sang I Will Always Love You in The Bodyguard?", "Whitney Houston", "Celine Dion", "Mariah Carey", "Aretha Franklin"],
    ["Who wrote I Will Always Love You?", "Dolly Parton", "Whitney Houston", "Carole King", "Stevie Nicks"],
    ["Who sang Shake It Off?", "Taylor Swift", "Katy Perry", "Ariana Grande", "Kelly Clarkson"],
    ["Which girl group sang Wannabe?", "Spice Girls", "Girls Aloud", "Sugababes", "Destiny's Child"],
    ["Which band made Livin' on a Prayer?", "Bon Jovi", "Guns N' Roses", "Aerosmith", "Journey"],
    ["Which band made Don't Stop Believin'?", "Journey", "Foreigner", "Toto", "Bon Jovi"],
    ["Which band had a hit with Africa in 1982?", "Toto", "Journey", "Genesis", "Duran Duran"],
    ["Who sang Sweet Caroline?", "Neil Diamond", "Barry Manilow", "Tom Jones", "Billy Joel"],
    ["Who sang Angels in 1997?", "Robbie Williams", "Gary Barlow", "Ronan Keating", "George Michael"],
    ["Who sang Someone You Loved?", "Lewis Capaldi", "Sam Smith", "Ed Sheeran", "George Ezra"],
    ["Who sang As It Was?", "Harry Styles", "Niall Horan", "Shawn Mendes", "Olly Murs"],
    ["Who sang Don't Start Now?", "Dua Lipa", "Rita Ora", "Jess Glynne", "Ellie Goulding"],
    ["Who sang Can't Get You Out of My Head?", "Kylie Minogue", "Sophie Ellis-Bextor", "Madonna", "Geri Halliwell"],
    ["Who sang Billie Jean?", "Michael Jackson", "Prince", "Stevie Wonder", "Lionel Richie"],
    ["Who sang All Night Long (All Night)?", "Lionel Richie", "Michael Jackson", "Marvin Gaye", "Barry White"],
    ["Who sang Superstition?", "Stevie Wonder", "James Brown", "Marvin Gaye", "Prince"],
    ["Who had a 1967 hit with Respect?", "Aretha Franklin", "Diana Ross", "Tina Turner", "Etta James"],
    ["Who sang It's Not Unusual?", "Tom Jones", "Engelbert Humperdinck", "Cliff Richard", "Elvis Presley"],
    ["Who sang Crazy in Love with Jay-Z?", "Beyoncé", "Rihanna", "Alicia Keys", "Mariah Carey"],
    ["Which band made Viva la Vida?", "Coldplay", "Keane", "Snow Patrol", "U2"],
    ["Which band made Mr. Brightside?", "The Killers", "Arctic Monkeys", "Kings of Leon", "Franz Ferdinand"],
    ["Which boy band sang I Want It That Way?", "Backstreet Boys", "Westlife", "NSYNC", "Boyzone"],
    ["Which boy band sang Back for Good?", "Take That", "Boyzone", "East 17", "Westlife"],
    ["Which boy band sang What Makes You Beautiful?", "One Direction", "JLS", "The Wanted", "Union J"],
    ["Who sang Espresso?", "Sabrina Carpenter", "Chappell Roan", "Billie Eilish", "Olivia Rodrigo"],
    ["Who sang Bad Guy in 2019?", "Billie Eilish", "Lorde", "Halsey", "Ariana Grande"],
    ["Who sang Drivers License?", "Olivia Rodrigo", "Sabrina Carpenter", "Tate McRae", "Billie Eilish"],
    ["Which K-pop group sang Dynamite?", "BTS", "BLACKPINK", "EXO", "Stray Kids"],
    ["Which film is the song Golden by HUNTR/X from?", "KPop Demon Hunters", "Wicked", "Moana 2", "Barbie"],
    ["Which band made Merry Xmas Everybody?", "Slade", "Wizzard", "Mud", "T. Rex"],
    ["Who sang Fairytale of New York with The Pogues?", "Kirsty MacColl", "Sinéad O'Connor", "Annie Lennox", "Kate Bush"],
    ["Which song from Slumdog Millionaire won an Oscar?", "Jai Ho", "Naatu Naatu", "Chaiyya Chaiyya", "Tum Hi Ho"],
    ["Which film is the song Naatu Naatu from?", "RRR", "Baahubali", "Pathaan", "Dangal"],
    ["Who sang Freed from Desire?", "Gala", "Corona", "Whigfield", "Robin S"],
    ["Who sang What Is Love in 1993?", "Haddaway", "Snap!", "Dr. Alban", "Ace of Base"],
    ["Who sang Dancing in the Dark?", "Bruce Springsteen", "Bryan Adams", "Tom Petty", "Billy Idol"],
    ["Who sang Girls Just Want to Have Fun in 1983?", "Cyndi Lauper", "Madonna", "Kim Wilde", "Bananarama"],
    ["Who sang Hips Don't Lie?", "Shakira", "Jennifer Lopez", "Beyoncé", "Gloria Estefan"],
    ["Who sings Let It Go as Elsa in Frozen?", "Idina Menzel", "Kristen Bell", "Demi Lovato", "Auli'i Cravalho"]
  ];
  const $ = (s) => document.querySelector(s), app = $("#app"), esc = (s) => String(s).replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
  const blank = () => ({ role: "home", name: "", av: 0, nudge: 0, cur: null, prev: null, solo: 0, done: {}, used: T.map(() => 0), tvr: [], hp: true, board: [], n: 15, last: 0 });
  let S = blank();
  try {
    S = { ...S, ...JSON.parse(localStorage.getItem("sofa1") || "{}") };
  } catch (e) {
  }
  if (!S.gid) S.gid = 0;
  if (!S.uid) S.uid = Math.random().toString(36).slice(2, 10);
  while (S.used.length < T.length) S.used.push(0);
  if (Date.now() - S.last > 216e5) {
    S.cur = null;
    S.prev = null;
    S.role = "home";
    if (window.PARTY) {
      S.board = [];
      S.done = {};
      S.gid = 0;
      S.mix = null;
      S.pm = null;
    }
  }
  const XMAS = ((d) => {
    const m = d.getMonth(), n = d.getDate();
    return m == 11 || m == 10 && n > 14 || m == 0 && n < 7;
  })(/* @__PURE__ */ new Date()), XQ = /christmas|santa|reindeer|scrooge|snowman|grinch|twelve days|polar express|advent|mince pie|🎅|🎄/i;
  const rot = (t) => t.replace(/[a-z]/g, (c) => String.fromCharCode((c.charCodeAt(0) - 84) % 26 + 97)), okName = (n) => {
    const t = rot(n.toLowerCase().replace(/[013457$@!|]/g, (c) => ({ 0: "o", 1: "i", 3: "e", 4: "a", 5: "s", 7: "t", "$": "s", "@": "a", "!": "i", "|": "i" })[c]));
    return !/shpx|phag|avttre|avttn|snttbg|onfgneq|juber|fyhg|qvpxurnq|ergneq|fcnfgvp|uvgyre|ovgpu/.test(t.replace(/[^a-z]/g, "")) && !t.split(/[^a-z]+/).some((w) => /^(fuvg|fuvggl|fuvgurnq|jnax|jnaxre|cvff|cvffrq|cvffsyncf|chffl|cbea|cnxv|xvxr|gjng|pbpx|encvfg|cnrqb|crqb)$/.test(w));
  };
  let save = () => {
    S.last = Date.now();
    try {
      localStorage.setItem("sofa1", JSON.stringify(S));
    } catch (e) {
    }
  };
  const rng = (a) => () => {
    a = a + 1831565813 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
  const now = () => Date.now() + (S.role == "phone" ? S.nudge : 0);
  const HR = 36e5, mk = (type, sub2, lead) => {
    const start2 = Math.ceil((Date.now() + lead * 1e3) / 1e4) * 1e4, slot = start2 % HR / 1e4;
    return { code: 1e4 + slot * 250 + (type == 6 ? 205 : type == 7 ? 240 : type == 8 ? 242 : type == 9 ? 244 : type * 41) + sub2, start: start2, type, sub: sub2 };
  };
  const rd = (c, any) => {
    const v = c - 1e4;
    if (!(v >= 0 && v < 9e4)) return null;
    const slot = Math.floor(v / 250), r = v % 250, sub2 = r % 41;
    let type = Math.floor(r / 41);
    if (type > 5 || type < 5 && sub2 >= T[type].packs) return null;
    if (type == 5 && sub2 < 3) type = 6;
    else if (type == 5 && sub2 > 34) return sub2 < 41 ? mkrd(c, slot, 7 + (sub2 - 35 >> 1), (sub2 - 35) % 2, any) : null;
    return mkrd(c, slot, type, sub2, any);
  };
  const mkrd = (c, slot, type, sub2, any) => {
    let start2 = Math.floor(now() / HR) * HR + slot * 1e4;
    if (start2 - now() > HR / 2) start2 -= HR;
    if (now() - start2 > HR / 2) start2 += HR;
    const e = now() - start2;
    if (!any && (e < -18e4 || type != 5 && e > len(type) * 1e3 + 15e4)) return null;
    return { code: c, start: start2, type, sub: sub2 };
  };
  const per = (t) => T[t].ph.reduce((a, b) => a + b), len = (t) => per(t) * T[t].k;
  const el0 = (c) => c.hold != null ? c.hold : now() - c.start + (c.sh || 0);
  const GO = { odd: 14, find: 14, count: 11, hoops: 20, golf: 20, pins: 17, darts: 14, pens: 18 }, go4 = (c, i) => GO[fg(c, i)[0]] || 10;
  const at = (c) => {
    const e = el0(c) / 1e3;
    if (c.type == 5) return { s: "imp" };
    if (e < 0) return { s: "lobby", left: -e };
    if (c.type == 4) {
      let r2 = e, i2 = 0;
      for (; i2 < 15; i2++) {
        const p2 = [9, go4(c, i2), 4];
        for (let f2 = 0; f2 < 3; f2++) {
          if (r2 < p2[f2]) return { s: "q", i: i2, f: f2, el: r2, left: p2[f2] - r2, dur: p2[f2] };
          r2 -= p2[f2];
        }
      }
      return { s: "end" };
    }
    if (e >= len(c.type)) return { s: "end" };
    const p = per(c.type), i = Math.floor(e / p);
    let r = e - i * p, f = 0;
    while (r >= T[c.type].ph[f]) r -= T[c.type].ph[f++];
    return { s: "q", i, f, el: r, left: T[c.type].ph[f] - r, dur: T[c.type].ph[f] };
  };
  const mixUp = (a, r) => {
    a = [...a];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const BANK = (t) => [QUIZ, EMO, NUM, SPLIT, , , , CAR, FQ, POP][t];
  const SP = ["hoops", "golf", "pins", "darts", "pens"], POOL = (t) => {
    var _a;
    return t == 4 ? FG.length : ((_a = BANK(t)) == null ? void 0 : _a.length) || 0;
  };
  const pickQ = (t, seen, r) => {
    const N = POOL(t), k = T[t].k, all = mixUp(Array.from({ length: N }, (_, i) => i).filter((i) => XMAS || t == 4 || !XQ.test(BANK(t)[i][0] + BANK(t)[i][1])), r), l = [...all.filter((i) => !seen.includes(i)), ...all.filter((i) => seen.includes(i))];
    if (t != 4) return l.slice(0, k);
    const o = [], by = {};
    for (const i of l) (by[FG[i][0]] = by[FG[i][0]] || []).push(i);
    const kinds = (f) => Object.keys(by).filter(f).map((e) => [Math.pow(r(), 1 / Math.sqrt(Math.max(0.02, by[e].filter((i) => !seen.includes(i)).length))), e]).sort((a, b) => b[0] - a[0]);
    for (const [, e] of kinds((e2) => SP.includes(e2)).slice(0, 4)) o.push(by[e][0]);
    for (const [, e] of kinds((e2) => !SP.includes(e2)).slice(0, k - 4)) o.push(by[e][0]);
    const sp = mixUp(o.slice(0, 4), r), q = mixUp(o.slice(4), r), at4 = [1, 4, 8, 12].map((b) => b + Math.floor(r() * 2));
    sp.forEach((v, j) => q.splice(at4[j], 0, v));
    return q;
  };
  const qs = (c) => c.q || (c.q = pickQ(c.type, [], rng(Math.floor(c.start / 1e4) * 7 + c.type * 131)));
  const draw4 = (c) => {
    if (!POOL(c.type) || !window.PARTY || !onl.size) return;
    S.seen = S.seen || {};
    let u = S.seen[c.type] || [];
    if (POOL(c.type) - u.length < T[c.type].k) u = u.slice(-Math.floor(POOL(c.type) / 3));
    c.q = pickQ(c.type, u, Math.random);
    S.seen[c.type] = [...u.filter((i) => !c.q.includes(i)), ...c.q];
  };
  const item = (c, i) => {
    const b = BANK(c.type), ix = qs(c)[i] % b.length, q = b[ix];
    if (!qz(c)) return { q };
    const o = [1, 2, 3, 4], r = rng(ix * 97 + c.type * 13 + Math.floor(c.start / 1e4) % 360 * 1009 + 5);
    for (let j = 3; j > 0; j--) {
      const k = Math.floor(r() * (j + 1));
      [o[j], o[k]] = [o[k], o[j]];
    }
    return { q, o: o.map((x) => q[x]), ok: o.indexOf(1) };
  };
  const imp = (c) => {
    const r = rng(c.start / 1e4 % 360 * 13 + c.sub);
    r();
    return { who: 1 + Math.floor(r() * c.sub), word: WORDS[Math.floor(r() * WORDS.length)] };
  };
  const qz = (c) => c.type < 2 || c.type > 6, tuney = (c) => c.type == 7 || c.type == 8, emoQ = (q) => !/[A-Za-z]/.test(q);
  const key = (c) => c.start + "_" + c.type, rec = (c) => S.done[key(c)] || (S.done[key(c)] = { a: {}, p: {} });
  const last2 = (c, i) => c.type != 5 && i == T[c.type].k - 1 && (c.x || 1) < 2;
  const put = (c, i, a, p) => {
    const r = rec(c);
    r.a[i] = a;
    r.p[i] = Math.round(p * (last2(c, i) ? 2 : c.x || 1));
    save();
  };
  const ans = (c, i) => {
    var _a;
    return (_a = S.done[key(c)]) == null ? void 0 : _a.a[i];
  }, pts = (c, i) => {
    var _a, _b;
    return (_b = (_a = S.done[key(c)]) == null ? void 0 : _a.p[i]) != null ? _b : 0;
  };
  const total = () => {
    let t = 0;
    for (const k in S.done) if (S.solo ? S.cur && k == key(S.cur) : 1) for (const i in S.done[k].p) t += S.done[k].p[i];
    const c = S.cur;
    if (c) {
      const a = at(c);
      if (a.s == "q" && a.f < T[c.type].ph.length - 1) t -= pts(c, a.i);
    }
    return t;
  };
  const PI2 = Math.PI * 2, clamp = (v, a, b) => v < a ? a : v > b ? b : v;
  const FG = [
    ...[3, 4, 5, 6, 7, 8].map((x) => ["stop", `Stop the clock at exactly ${x} seconds`, "The numbers vanish quickly. Keep counting.", x]),
    ...[5, 7].map((x) => ["stop", `Stop the countdown from ${x} at exactly zero`, "The numbers vanish. Count down in your head.", x, 1]),
    ["react", "Wait for green, then tap", "Too early scores nothing."],
    ["react", "Tap when the word NOW appears", "Other words will try to trick you.", ["NO", "NEW", "NOT", "KNOW", "SNOW"], "NOW"],
    ...[["🦁", ["🐯", "🐻", "🐶", "🐱"]], ["🍕", ["🍔", "🌮", "🍩", "🥪"]], ["🎅", ["⛄", "🎄", "🤶", "🎁"]], ["👻", ["💀", "🎃", "🤖", "👽"]], ["🐸", ["🐢", "🦎", "🐍", "🥝"]], ["⚽", ["🏀", "🏐", "🎱", "⚾"]], ["🦄", ["🐴", "🦓", "🐮", "🐷"]], ["🚀", ["✈️", "🚁", "🛸", "🚂"]]].map(([a, b]) => ["react", `Tap when you see ${a}`, "Ignore everything else.", b, a]),
    ["mash", "Tap as fast as you can", "Eight seconds. Go wild."],
    ...[13, 17, 23, 31].map((n) => ["exact", `Tap exactly ${n} times, then stop`, "No counter to help you. Faster scores more.", n]),
    ["lr", "Left, right, left, right", "Swap sides on every tap. As many as you can."],
    ...[["🔒", "🔓"], ["🔍", "🔎"], ["🌖", "🌔"], ["😀", "😃"], ["😄", "😁"], ["🕐", "🕑"], ["🙂", "🙃"], ["🐪", "🐫"], ["🐁", "🐀"], ["😮", "😯"], ["🕗", "🕘"], ["🍏", "🍐"], ["🚌", "🚎"], ["🐥", "🐤"], ["😗", "😙"], ["🎾", "🥎"], ["👈", "👉"]].map(([a, b]) => ["odd", "Find the odd one out", "They look the same, but one is different.", a, b]),
    ...[["🦁", ["🐯", "🐱", "🐻", "🦊", "🐹"]], ["🎅", ["🤶", "👴", "🧔", "👵", "👲"]], ["🍌", ["🌽", "🍋", "🧀", "🌙", "⭐"]], ["👑", ["🏆", "🔔", "🏅", "🌟", "🎩"]], ["🐙", ["🦑", "🦀", "🦐", "🐡", "🦞"]], ["🚲", ["🛵", "🏍", "🛴", "🚜", "🛒"]], ["🎸", ["🎻", "🎷", "🎺", "🏏", "🪓"]], ["🧦", ["🧤", "🧣", "👢", "👖", "🎿"]], ["🦖", ["🐊", "🐉", "🦎", "🐢", "🐸"]], ["🍦", ["🍨", "🍧", "🧁", "🍰", "🍡"]]].map(([a, l]) => ["find", `Find the ${a}`, "One is hiding among lots of lookalikes.", a, l]),
    ...[["🐑", "🐐"], ["🍪", "🥯"], ["🎈", "🔴"], ["🐝", "🐞"], ["⭐", "🌟"], ["🍎", "🍅"], ["🐟", "🐠"], ["🎁", "🧧"], ["🦋", "🐦"], ["🍩", "🥯"], ["🚗", "🚕"], ["🐸", "🐢"]].map(([a, b]) => ["count", `How many ${a}?`, `You get four seconds to look. Don't count the ${b}!`, a, b]),
    ...[4, 5, 6, 7].map((n) => ["flash", `Remember a ${n}-digit number`, "Look hard. It will vanish.", n]),
    ["ink", "Tap the colour of the ink", "Ignore what the word says. Five in a row.", 0],
    ["ink", "Tap the colour the word says", "Ignore the ink. Five in a row.", 1],
    ["sum", "Quick adding", "Five sums, as fast as you can.", "+"],
    ["sum", "Quick taking away", "Five sums, as fast as you can.", "−"],
    ["sum", "Quick times tables", "Five sums, as fast as you can.", "×"],
    ["big", "Tap the bigger number", "Five in a row."],
    ["order", "Tap 1 to 9 in order", "Fast as you can.", [1, 2, 3, 4, 5, 6, 7, 8, 9]],
    ["order", "Tap 9 down to 1", "Backwards. Fast as you can.", [9, 8, 7, 6, 5, 4, 3, 2, 1]],
    ["order", "Tap A to I in order", "Fast as you can.", [..."ABCDEFGHI"]],
    ["order", "Tap the even numbers going up", "2, 4, 6…", [2, 4, 6, 8, 10, 12, 14, 16]],
    ...["CRACKER", "CHAMPION", "PUDDING", "FAMILY", "REINDEER", "CHOCOLATE", "TREASURE"].map((w) => ["order", "Spell " + w, "Tap the letters in order.", [...w]]),
    ...[[50, "half way"], [75, "three quarters full"], [90, "nearly full"]].map(([n, s]) => ["fill", `Fill the glass until it's ${s}`, "Hold to pour. Let go to stop.", n]),
    ["fill", "Fill it to the very top, no spilling", "Hold to pour. Spill and you score nothing.", 99],
    ...[["slow", 0.7], ["quick", 1.15], ["crazy fast", 1.8]].map(([s, v]) => ["slide", `Stop the ${s} marker in the middle`, "One tap. Make it count.", v]),
    ...[["animals", [["Bats are completely blind", 0], ["A cow's stomach has four chambers", 1], ["Sharks are mammals", 0], ["Snails have teeth", 1], ["Koalas are bears", 0]]], ["food", [["A tomato is a fruit", 1], ["Peanuts grow underground", 1], ["Popcorn is made from rice", 0], ["Carrots can be purple", 1], ["Tofu is made from milk", 0]]], ["space", [["The Sun is a star", 1], ["The Moon is bigger than Earth", 0], ["Mars is called the Red Planet", 1], ["Only Saturn has rings", 0], ["A day on Venus lasts longer than its year", 1]]], ["your body", [["Your heart is a muscle", 1], ["Adults have more bones than babies", 0], ["Your skin is an organ", 1], ["You have five lungs", 0], ["Fingernails are made of keratin", 1]]], ["the world", [["Africa is a country", 0], ["Big Ben is a bell", 1], ["Iceland is in Europe", 1], ["The Amazon is in Africa", 0], ["Japan is made of islands", 1]]], ["Christmas", [["Boxing Day is on 27 December", 0], ["Christmas crackers were invented in Britain", 1], ["Turkeys first came from Turkey", 0], ["Rudolph has a red nose", 1], ["Mistletoe is a type of fish", 0]]]].map(([n, q]) => ["tf", `True or false: ${n}`, "Five in a row, fast.", q]),
    ...[3, 4, 5].map((n) => ["simon", `Copy the pattern: ${n} steps`, "Watch, then repeat.", n]),
    ...[["🐹", "💣"], ["👻", "🐱"], ["🎅", "💣"], ["🧟", "👵"], ["🦆", "🐱"], ["🦟", "🦋"]].map(([a, b]) => ["whack", `Bop every ${a}, but not the ${b}`, "They get faster and faster.", a, b]),
    ...[[1 / 2, "half way"], [1 / 3, "one third"], [1 / 4, "one quarter"], [2 / 3, "two thirds"]].map(([x, s]) => ["split", `Tap ${s} along the line`, "From the left. One tap only.", x]),
    ...[["PLANET", "PLENTY", "PARROT", "PICNIC"], ["MONKEY", "DONKEY", "MARKET", "MITTEN"], ["CHEESE", "CHERRY", "CHANCE", "CIRCLE"], ["ROCKET", "RACKET", "RABBIT", "RIBBON"], ["WINTER", "WINDOW", "WINNER", "WONDER"], ["PIRATE", "PARENT", "PALACE", "PENCIL"], ["DRAGON", "DOCTOR", "DINNER", "DANCER"], ["CASTLE", "CANDLE", "CAMERA", "CARROT"], ["SPIDER", "SILVER", "SUMMER", "SPRING"], ["BUTTER", "BOTTLE", "BUBBLE", "BASKET"]].map((w) => ["jumble", "Unscramble the word", "Pick the right one, fast.", w]),
    ["rps", "Rock, paper, scissors: win!", "Beat the hand you see. Five in a row.", 0],
    ["rps", "Rock, paper, scissors: LOSE!", "Lose to the hand you see. Five in a row.", 1],
    ["arrow", "Tap the way the arrow points", "Five in a row.", 0],
    ["arrow", "Tap the OPPOSITE of the arrow", "Five in a row.", 1],
    ["still", "Do nothing at all", "Seriously. Do not touch the screen."],
    ["beat", "Tap once every second", "Six steady taps. Feel the beat."],
    ["hoops", "Hoops: shoot!", "Twenty seconds. It starts moving once you warm up.", 0],
    ["hoops", "Moving hoop", "Lead your shot. Last five seconds count double.", 1],
    ["hoops", "Tiny moving hoop", "Small target, steady hands.", 2],
    ["hoops", "Hoops: figure of eight", "It goes up, down and sideways.", 3],
    ["hoops", "Hoops: faster every basket", "The better you are, the quicker it gets.", 4],
    ...[["The straight one", "Mind the planks."], ["The sliding gate", "Time it right."], ["The dogleg", "Bounce it off the wall."], ["The windmill", "Wait for your gap."], ["Two gates", "They slide opposite ways."], ["The pinball", "Pick a path through the posts."]].map(([n, h], k) => ["golf", "Mini golf: " + n.toLowerCase(), h + " Fewest putts wins.", k]),
    ["pins", "Ten-pin bowling", "Two balls. Pull back and let go.", 0],
    ["pins", "Ten-pin: pick up the split", "Three balls for three pins.", 1],
    ["pins", "Ten-pin: the sliding rack", "The pins will not wait for you. Two balls.", 2],
    ["darts", "Darts: tap to throw", "Four darts. Tap when the aim is over the bull.", 0],
    ["darts", "Darts: moving board", "Four darts at a drifting board.", 1],
    ["darts", "Darts: shrinking board", "Four darts. Do not hang about.", 2],
    ["pens", "Penalty shoot-out", "Five shots. Beat the keeper.", 0],
    ["pens", "Penalties: the big keeper", "Five shots. He guesses well.", 1],
    ["pens", "Hit the moving target", "Five shots at a ring that will not sit still.", 2],
    ...[2, 3, 4, 5].map((x) => ["press", `Hold your finger down for exactly ${x} seconds`, "No clock. Trust yourself.", x])
  ];
  const fgi = (c, i) => qs(c)[i] % FG.length, fg = (c, i) => FG[fgi(c, i)];
  const shuf = (a, r) => {
    a = [...a];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  let Z = null;
  const CV = (el) => {
    el.className = "gz cz";
    el.innerHTML = "<canvas></canvas>";
    const c = el.firstChild, w = el.clientWidth || 340, h = el.clientHeight || 300, k = Math.min(devicePixelRatio || 1, 2, Math.sqrt(8e5 / (w * h)));
    c.width = w * k;
    c.height = h * k;
    const g = c.getContext("2d", { alpha: false });
    g.scale(k, k);
    g.lineCap = "round";
    g.textAlign = "center";
    g.font = '800 18px "Baloo 2",sans-serif';
    return [g, w, h];
  };
  const layer = (w, h, f) => {
    const k = Math.min(devicePixelRatio || 1, 2, Math.sqrt(8e5 / (w * h))), c = document.createElement("canvas");
    c.width = Math.ceil(w * k);
    c.height = Math.ceil(h * k);
    const g = c.getContext("2d");
    g.scale(k, k);
    f(g);
    return c;
  };
  const orb = (g, x, y, r, a, b) => {
    const l = g.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r);
    l.addColorStop(0, a);
    l.addColorStop(1, b);
    g.fillStyle = l;
    g.beginPath();
    g.arc(x, y, Math.max(r, 0.5), 0, 7);
    g.fill();
  };
  const shade = (g, x, y, rx, ry) => {
    g.fillStyle = "rgba(20,8,8,.3)";
    g.beginPath();
    g.ellipse(x, y, Math.max(rx, 0.5), Math.max(ry, 0.3), 0, 0, 7);
    g.fill();
  };
  const drag = (el, f, m) => {
    let s = null;
    el.onpointerdown = (e) => {
      e.preventDefault();
      try {
        el.setPointerCapture(e.pointerId);
      } catch (x) {
      }
      s = { x: e.clientX, y: e.clientY, t: performance.now(), l: [] };
    };
    el.onpointermove = (e) => {
      if (!s) return;
      const n = performance.now();
      s.l.push([e.clientX, e.clientY, n]);
      while (s.l.length > 2 && n - s.l[0][2] > 160) s.l.shift();
      m == null ? void 0 : m(e.clientX - s.x, e.clientY - s.y);
    };
    el.onpointerup = el.onpointercancel = (e) => {
      if (!s) return;
      const o = s, a = o.l[0] || [o.x, o.y, o.t];
      s = null;
      m == null ? void 0 : m(0, 0);
      f(e.clientX - o.x, e.clientY - o.y, Math.max(0.03, (performance.now() - a[2]) / 1e3), Math.hypot(e.clientX - a[0], e.clientY - a[1]));
    };
  };
  const bump = (a, b, e = 0.8) => {
    const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy), R = a.r + b.r;
    if (d >= R || d < 1e-6) return 0;
    const nx = dx / d, ny = dy / d, M = a.m + b.m, o = R - d;
    a.x -= nx * o * b.m / M;
    a.y -= ny * o * b.m / M;
    b.x += nx * o * a.m / M;
    b.y += ny * o * a.m / M;
    const v = (a.vx - b.vx) * nx + (a.vy - b.vy) * ny;
    if (v <= 0) return 0;
    const j = (1 + e) * v / M;
    a.vx -= j * b.m * nx;
    a.vy -= j * b.m * ny;
    b.vx += j * a.m * nx;
    b.vy += j * a.m * ny;
    return v;
  };
  const roll = (b, d, a) => {
    const v = Math.hypot(b.vx, b.vy);
    if (v <= a * d) {
      b.vx = b.vy = 0;
      return 0;
    }
    const k = 1 - a * d / v;
    b.vx *= k;
    b.vy *= k;
    b.x += b.vx * d;
    b.y += b.vy * d;
    return v * k;
  };
  const SPORT = {
    hoops(el, g0, r, done, t, x) {
      const [g, w, h] = CV(el), rw = Math.min(w, h * 1.15) * (x == 2 ? 0.15 : 0.21), RY = h * 0.31, R = Math.min(w, h * 1.15) * 0.088, by = h * 0.85, FL = 0.6;
      const bg = layer(w, h, (g2) => {
        const b = g2.createLinearGradient(0, 0, 0, h);
        b.addColorStop(0, "#3b1a4a");
        b.addColorStop(0.64, "#7a2e58");
        b.addColorStop(0.645, "#d08c4a");
        b.addColorStop(1, "#a86630");
        g2.fillStyle = b;
        g2.fillRect(0, 0, w, h);
        g2.fillStyle = "rgba(255,220,180,.13)";
        for (let i = 0; i < 60; i++) {
          g2.beginPath();
          g2.arc(i * 97 % w, h * (0.4 + i * 53 % 22 / 100), h * 0.018, 0, 7);
          g2.fill();
        }
        g2.strokeStyle = "rgba(120,60,25,.35)";
        g2.lineWidth = 2;
        for (let i = -9; i < 10; i++) {
          g2.beginPath();
          g2.moveTo(w / 2 + i * w * 0.06, h * 0.645);
          g2.lineTo(w / 2 + i * w * 0.2, h);
          g2.stroke();
        }
        g2.strokeStyle = "rgba(255,243,220,.6)";
        g2.lineWidth = 4;
        g2.beginPath();
        g2.ellipse(w / 2, h * 0.99, w * 0.36, h * 0.18, 0, Math.PI, Math.PI * 2);
        g2.stroke();
      });
      const S1 = R * 1.6, ball = layer(S1 * 2 + 4, S1 * 2 + 4, (g2) => {
        const c = S1 + 2;
        orb(g2, c, c, S1, "#ffb862", "#c2531a");
        g2.strokeStyle = "rgba(50,20,10,.75)";
        g2.lineWidth = S1 * 0.055;
        g2.beginPath();
        g2.arc(c, c, S1, 0, 7);
        g2.moveTo(c - S1, c);
        g2.lineTo(c + S1, c);
        g2.moveTo(c, c - S1);
        g2.lineTo(c, c + S1);
        g2.stroke();
        g2.beginPath();
        g2.arc(c - S1 * 1.15, c, S1 * 0.85, -0.95, 0.95);
        g2.stroke();
        g2.beginPath();
        g2.arc(c + S1 * 1.15, c, S1 * 0.85, 2.2, 4.08);
        g2.stroke();
      });
      const board = layer(rw * 2.6, rw * 1.7, (g2) => {
        g2.fillStyle = "#fff3dc";
        g2.fillRect(rw * 0.1, rw * 0.1, rw * 2.4, rw * 1.45);
        g2.strokeStyle = "#d92f1f";
        g2.lineWidth = rw * 0.06;
        g2.strokeRect(rw * 0.1, rw * 0.1, rw * 2.4, rw * 1.45);
        g2.strokeRect(rw * 0.85, rw * 0.75, rw * 0.9, rw * 0.62);
      });
      let ph = 0;
      const spd = () => [n < 3 ? 0 : Math.min(1.3, 0.5 + n * 0.06), 1.25, 0.9, 1.15, 0.7 + n * 0.13][x], pos = (q) => x == 3 ? [w / 2 + Math.sin(q) * w * 0.27, RY + Math.sin(q * 2) * h * 0.085] : [w / 2 + Math.sin(q) * w * [0.24, 0.29, 0.2, 0, 0.27][x], RY];
      let B = [], F = [], n = 0, sc = 0, sh = 0, rd2 = 0, lt = 0, net = 0, row = 0, fg2 = null;
      const GOT = 20;
      const shoot = (dx, dy) => {
        const v = t();
        if (v < rd2 || -dy < h * 0.07) return false;
        rd2 = v + 0.2;
        sh++;
        B.push({ u: 0, x0: w / 2 + (fg2 ? fg2[0] : 0), y0: by + (fg2 ? fg2[1] : 0), k: dx / -dy, st: 0, x: 0, y: 0, vx: 0, vy: 0, a: 0 });
        fg2 = null;
        return true;
      };
      let s0 = null;
      el.onpointerdown = (e) => {
        e.preventDefault();
        try {
          el.setPointerCapture(e.pointerId);
        } catch (z) {
        }
        s0 = [e.clientX, e.clientY];
      };
      el.onpointermove = (e) => {
        if (!s0) return;
        const dx = e.clientX - s0[0], dy = e.clientY - s0[1];
        fg2 = [clamp(dx, -w * 0.3, w * 0.3) * 0.55, clamp(dy, -h * 0.2, h * 0.08) * 0.55];
        if (-dy > h * 0.2 && shoot(dx, dy)) s0 = null;
      };
      el.onpointerup = el.onpointercancel = (e) => {
        if (!s0) return;
        const dx = e.clientX - s0[0], dy = e.clientY - s0[1];
        s0 = null;
        if (!shoot(dx, dy)) fg2 = null;
      };
      const say2 = (s, X, Y) => {
        F.push({ s, X, Y, l: 0.9 });
      };
      return { tick(v) {
        const d = Math.min(0.1, v - lt);
        lt = v;
        ph += d * spd();
        const [hx, ry] = pos(ph);
        g.drawImage(bg, 0, 0, w, h);
        g.fillStyle = "rgba(30,10,10,.25)";
        g.beginPath();
        g.ellipse(hx, h * 0.67, rw * 0.8, h * 0.012, 0, 0, 7);
        g.fill();
        g.fillStyle = "#4a3a55";
        g.fillRect(hx - rw * 0.06, ry - rw * 0.2, rw * 0.12, h * 0.66 - ry + rw * 0.2);
        g.drawImage(board, hx - rw * 1.3, ry - rw * 1.5, rw * 2.6, rw * 1.7);
        const last = v > GOT - 5, rim = (a, b) => {
          g.strokeStyle = last ? "#ffc629" : "#ff5a2a";
          g.lineWidth = rw * 0.1;
          g.beginPath();
          g.ellipse(hx, ry, rw * 0.6, rw * 0.15, 0, a, b);
          g.stroke();
        }, db = (b, s) => {
          const q = (S1 * 2 + 4) * s / 1.6;
          g.save();
          g.translate(b.x, b.y);
          g.rotate(b.a);
          g.drawImage(ball, -q / 2, -q / 2, q, q);
          g.restore();
        };
        rim(Math.PI, Math.PI * 2);
        for (const b of B) {
          if (b.st == 0) {
            b.u += d / FL;
            const u = Math.min(1, b.u), tx = b.x0 + b.k * (b.y0 - ry);
            b.x = b.x0 + (tx - b.x0) * u;
            b.y = b.y0 + (ry - b.y0) * u - h * 0.36 * 4 * u * (1 - u) * 0.5;
            b.a += d * 7;
            if (b.u >= 1) {
              const o = (b.x - hx) / rw, ao = Math.abs(o);
              if (ao < 0.43) {
                b.st = 1;
                const sw = ao < 0.2;
                row++;
                n++;
                const p = (sw ? 7 : 5) * (last ? 2 : 1);
                sc += p;
                b.x = hx + o * rw * 0.5;
                b.vx = 0;
                b.vy = h * 0.8;
                net = v + 0.35;
                say2((sw ? "Swish!" : "In!") + (last ? " x2" : ""), hx, ry - rw * 1.7);
                beep(sw ? 1047 : 880, 0.18);
                beep(sw ? 1568 : 1175, 0.2, 0.07);
              } else {
                b.st = 2;
                row = 0;
                const near2 = ao < 0.85;
                b.vx = (Math.sign(o) || 1) * w * (near2 ? 0.35 : 0.12);
                b.vy = near2 ? -h * 0.55 : h * 0.2;
                if (near2) beep(200, 0.1);
              }
            }
          } else {
            b.vy += h * 2.6 * d;
            b.x += b.vx * d;
            b.y += b.vy * d;
            b.a += d * 5;
          }
          if (b.st == 1 && b.y < ry + rw * 0.75) db(b, 1);
        }
        g.strokeStyle = "rgba(255,255,255,.9)";
        g.lineWidth = 1.8;
        const nl = net > v ? 1.3 : 1, sway = net > v ? Math.sin(v * 40) * rw * 0.04 : 0;
        g.beginPath();
        for (let i = 0; i <= 6; i++) {
          const a = -0.57 + i * 0.19;
          for (const z of [-0.13, 0.13]) {
            g.moveTo(hx + a * rw, ry + rw * 0.06);
            g.lineTo(hx + (a * 0.55 + z) * rw + sway, ry + rw * 0.72 * nl);
          }
        }
        g.stroke();
        rim(0, Math.PI);
        B = B.filter((b) => b.y < h + R * 3);
        for (const b of B) if (b.st != 1 || b.y >= ry + rw * 0.75) db(b, b.st ? 1 : 1.6 - 0.6 * Math.min(1, b.u));
        if (v >= rd2) {
          const f = fg2 || [0, 0];
          shade(g, w / 2 + f[0], by + S1 * 0.95, S1 * 0.9, S1 * 0.18);
          db({ x: w / 2 + f[0], y: by + f[1], a: 0 }, 1.6);
        }
        g.fillStyle = "#fff";
        g.font = `800 ${Math.max(21, h * 0.065)}px "Titan One",sans-serif`;
        g.textAlign = "left";
        g.fillText(n, 14, h * 0.09 + 8);
        g.textAlign = "center";
        for (const f of F) {
          f.l -= d;
          f.Y -= d * h * 0.12;
          g.globalAlpha = Math.max(0, Math.min(1, f.l * 2));
          g.fillStyle = "#ffc629";
          g.fillText(f.s, f.X, f.Y);
        }
        g.globalAlpha = 1;
        F = F.filter((f) => f.l > 0);
        g.fillStyle = "#fff";
        if (!sh && v > 0.5) {
          g.font = '800 18px "Baloo 2",sans-serif';
          g.fillText("Flick the ball at the hoop", w / 2, h * 0.6);
        } else if (last) {
          g.font = `800 ${Math.max(16, h * 0.045)}px "Baloo 2",sans-serif`;
          g.fillStyle = "#ffc629";
          g.fillText("Double points!", w / 2, h * 0.6);
        } else if (row > 2) {
          g.font = '800 18px "Baloo 2",sans-serif';
          g.fillText(row + " in a row!", w / 2, h * 0.6);
        }
      }, end() {
        done(`${n} ${n == 1 ? "basket" : "baskets"} from ${sh}`, sc * 0.5);
      } };
    },
    golf(el, g0, r, done, t, x) {
      const [g, w, h] = CV(el), ls2 = w > h, s = ls2 ? Math.min(w / 160, h / 108) : Math.min(w / 108, h / 160), ox = (w - (ls2 ? 150 : 100) * s) / 2, oy = (h - (ls2 ? 100 : 150) * s) / 2, P = (a, b2) => ls2 ? [ox + (150 - b2) * s, oy + a * s] : [ox + a * s, oy + b2 * s], V = (dx, dy) => ls2 ? [dy, -dx] : [dx, dy];
      const L = [{ h: [50, 16], b: [50, 134], w: [[14, 62, 34, 9], [56, 92, 30, 9]] }, { h: [50, 16], b: [50, 134], w: [[0, 70, 36, 9], [64, 70, 36, 9]], mv: [30, 46, 20, 8, 0.9, 32] }, { h: [82, 20], b: [20, 134], w: [[0, 64, 66, 9]] }, { h: [50, 16], b: [50, 134], w: [[0, 46, 30, 8], [70, 46, 30, 8]], mv: [40, 84, 24, 8, 1.4, 36] }, { h: [50, 14], b: [50, 136], w: [], mv: [30, 44, 34, 8, 0.8, 30], m2: [30, 88, 34, 8, -1.1, 30] }, { h: [50, 16], b: [50, 134], w: [[46, 44, 8, 8], [24, 62, 8, 8], [68, 62, 8, 8], [46, 80, 8, 8], [24, 98, 8, 8], [68, 98, 8, 8]] }][x], b = { x: L.b[0], y: L.b[1], vx: 0, vy: 0, r: 3.1 }, H = L.h;
      let n = 0, aim = null, sunk = 0, lt = 0;
      drag(el, (dx, dy) => {
        const [a, c] = V(-dx, -dy), l = Math.hypot(a, c), p = Math.min(1, l / (Math.min(w, h) * 0.42));
        if (sunk || p < 0.06 || Math.hypot(b.vx, b.vy) > 6) return;
        n++;
        b.vx = a / l * p * 215;
        b.vy = c / l * p * 215;
        beep(300, 0.07);
      }, (dx, dy) => {
        aim = dx || dy ? V(-dx, -dy) : null;
      });
      return { tick(v) {
        let d = Math.min(0.1, v - lt);
        lt = v;
        const W = [...L.w];
        for (const m of [L.mv, L.m2]) if (m) {
          W.push([50 - m[2] / 2 + Math.sin(v * m[4] * 2) * m[5], m[1], m[2], m[3]]);
        }
        for (let k = 0; k < 10 && !sunk; k++) {
          const q = d / 10, sp = roll(b, q, 74);
          if (b.x < b.r) {
            b.x = b.r;
            b.vx = Math.abs(b.vx) * 0.8;
          }
          if (b.x > 100 - b.r) {
            b.x = 100 - b.r;
            b.vx = -Math.abs(b.vx) * 0.8;
          }
          if (b.y < b.r) {
            b.y = b.r;
            b.vy = Math.abs(b.vy) * 0.8;
          }
          if (b.y > 150 - b.r) {
            b.y = 150 - b.r;
            b.vy = -Math.abs(b.vy) * 0.8;
          }
          for (const z of W) {
            const cx = clamp(b.x, z[0], z[0] + z[2]), cy = clamp(b.y, z[1], z[1] + z[3]), ex = b.x - cx, ey = b.y - cy, l = Math.hypot(ex, ey);
            if (l < b.r) {
              if (l < 1e-4) {
                b.y = z[1] + z[3] + b.r;
                continue;
              }
              const nx = ex / l, ny = ey / l, vn2 = b.vx * nx + b.vy * ny;
              b.x = cx + nx * b.r;
              b.y = cy + ny * b.r;
              if (vn2 < 0) {
                b.vx -= 1.8 * vn2 * nx;
                b.vy -= 1.8 * vn2 * ny;
              }
            }
          }
          const hd = Math.hypot(b.x - H[0], b.y - H[1]);
          if (hd < 5 && sp < 175 || hd < 2.6) {
            sunk = v;
            [660, 880, 1175].forEach((f, i) => beep(f, 0.2, i * 0.08));
          } else if (hd < 8 && sp < 60) {
            b.vx += (H[0] - b.x) * 9 * q;
            b.vy += (H[1] - b.y) * 9 * q;
          }
        }
        g.fillStyle = "#6b3f22";
        g.fillRect(0, 0, w, h);
        const box = (a, c, e, f, col) => {
          const p = P(a, c), q = P(a + e, c + f);
          g.fillStyle = col;
          g.fillRect(Math.min(p[0], q[0]), Math.min(p[1], q[1]), Math.abs(p[0] - q[0]), Math.abs(p[1] - q[1]));
        };
        box(-3, -3, 106, 156, "#c98b4e");
        for (let i = 0; i < 10; i++) box(0, i * 15, 100, 15, i % 2 ? "#4fae52" : "#5bbd5c");
        const hp = P(...H);
        g.fillStyle = "#123a1c";
        g.beginPath();
        g.arc(hp[0], hp[1], 5 * s, 0, 7);
        g.fill();
        for (const z of W) {
          box(z[0] + 1.4, z[1] + 2.2, z[2], z[3], "rgba(15,40,15,.35)");
          box(...z, "#b06a35");
          box(z[0], z[1], z[2], 2.4, "#e0a468");
        }
        g.strokeStyle = "#fff";
        g.lineWidth = 2.5;
        g.beginPath();
        g.moveTo(...hp);
        g.lineTo(hp[0], hp[1] - 20 * s);
        g.stroke();
        g.fillStyle = "#d92f1f";
        g.beginPath();
        g.moveTo(hp[0], hp[1] - 20 * s);
        g.lineTo(hp[0] + 11 * s, hp[1] - 16.5 * s);
        g.lineTo(hp[0], hp[1] - 13 * s);
        g.fill();
        const bp = P(b.x, b.y);
        if (aim && !sunk && Math.hypot(b.vx, b.vy) < 6) {
          const l = Math.hypot(...aim), p = Math.min(1, l / (Math.min(w, h) * 0.42)), e = P(b.x + aim[0] / l * p * 52, b.y + aim[1] / l * p * 52);
          g.strokeStyle = p > 0.8 ? "#ffb03a" : "#fff";
          g.lineWidth = 4;
          g.setLineDash([2, 9]);
          g.beginPath();
          g.moveTo(...bp);
          g.lineTo(...e);
          g.stroke();
          g.setLineDash([]);
        }
        if (!sunk) {
          shade(g, bp[0] + 2, bp[1] + 3, b.r * s, b.r * s * 0.8);
          orb(g, bp[0], bp[1], b.r * s, "#fff", "#cfcfd6");
        }
        g.fillStyle = "#fff";
        if (!n && !aim && v > 0.6) {
          g.font = '800 17px "Baloo 2",sans-serif';
          const q = ls2 ? [w * 0.5, h - 14] : [w / 2, h * 0.73];
          g.fillText("Pull back, then let go", ...q);
        }
        if (sunk && v > sunk + 0.7) done(n == 1 ? "Hole in one!" : `In the hole in ${n}`, Math.max(25, 100 - (n - 1) * 13));
      }, end() {
        const l = Math.hypot(b.x - H[0], b.y - H[1]);
        sunk ? done(`In the hole in ${n}`, Math.max(25, 100 - (n - 1) * 13)) : done(n ? `Missed by ${Math.round(l)} cm` : "Never putted", n ? Math.max(0, 40 - l * 0.35) : 0);
      } };
    },
    pins(el, g0, r, done, t, x) {
      const [g, w, h] = CV(el), pj = persp(w, h, -5.5, 3.3), rack = x == 1 ? [[-1.15, 18.2], [1.15, 18.2], [-0.4, 17.2]] : [[0, 15.2], [-0.4, 16.2], [0.4, 16.2], [-0.8, 17.2], [0, 17.2], [0.8, 17.2], [-1.15, 18.2], [-0.4, 18.2], [0.4, 18.2], [1.15, 18.2]], pin = rack.map((q) => ({ x: q[0], y: q[1], ox: q[0], oy: q[1], vx: 0, vy: 0, r: 0.17, m: 1, f: 0, a: 0 }));
      let bl = null, th = 0, aim = null, lt = 0, w8 = 0;
      const mx = x == 1 ? 3 : 2;
      let off = 0, sl = x == 2;
      drag(el, (dx, dy) => {
        if (bl || th >= mx || dy < h * 0.05) return;
        const p = Math.min(1, dy / (h * 0.4));
        th++;
        bl = { x: 0, y: 0, vx: -dx / w * 2.6, vy: 9 + p * 9, r: 0.36, m: 5, t: 0 };
        beep(120, 0.4);
      }, (dx, dy) => aim = dy > 4 ? [dx, dy] : null);
      return { tick(v) {
        const d = Math.min(0.1, v - lt);
        lt = v;
        if (sl) {
          const o = Math.sin(v * 1.15) * 0.55;
          for (const p of pin) {
            p.x = p.ox = p.ox - off + o;
          }
          off = o;
          if (bl && bl.y > 13.6) sl = false;
        }
        for (let k = 0; k < 9; k++) {
          const q = d / 9;
          if (bl) {
            bl.x += bl.vx * q;
            bl.y += bl.vy * q;
            bl.t += q;
            if (Math.abs(bl.x) > 1.72) bl.g = 1;
            if (bl.g) {
              bl.x = Math.sign(bl.x) * 1.95;
              bl.vx = 0;
            }
          }
          for (const a2 of pin) {
            roll(a2, q, 6);
            if (bl && !bl.g && bump(bl, a2, 0.6) > 0) {
              beep(900 + Math.random() * 500, 0.05);
            }
            for (const c of pin) if (c != a2) bump(a2, c, 0.7);
            if (!a2.f && Math.hypot(a2.x - a2.ox, a2.y - a2.oy) > 0.07) {
              a2.f = v;
              a2.a = Math.random() < 0.5 ? -1 : 1;
            }
          }
        }
        if (bl && (bl.y > 21 || bl.t > 3)) {
          bl = null;
          w8 = v;
        }
        g.fillStyle = "#3b1a4a";
        g.fillRect(0, 0, w, h);
        const quad = (x0, x1, y0, y1, c) => {
          const a2 = pj(x0, y0), b2 = pj(x1, y0), e = pj(x1, y1), f = pj(x0, y1);
          g.fillStyle = c;
          g.beginPath();
          g.moveTo(a2[0], a2[1]);
          g.lineTo(b2[0], b2[1]);
          g.lineTo(e[0], e[1]);
          g.lineTo(f[0], f[1]);
          g.fill();
        };
        quad(-2.2, 2.2, -2.5, 21, "#23102c");
        for (let i = 0; i < 9; i++) quad(-1.72 + i * 0.382, -1.72 + (i + 1) * 0.382, -2.5, 19.6, i % 2 ? "#e2a95e" : "#d99c50");
        const a = pj(-2.4, 20), b = pj(2.4, 20);
        g.fillStyle = "#d92f1f";
        g.fillRect(a[0], a[1] - a[2] * 3.4, b[0] - a[0], a[2] * 1.4);
        if (aim) {
          const p = Math.min(1, aim[1] / (h * 0.4)), q = pj(0, 0), e = pj(-aim[0] / w * 2.6 * 0.5, 4 + p * 6);
          g.strokeStyle = "#fff";
          g.lineWidth = 5;
          g.setLineDash([3, 10]);
          g.beginPath();
          g.moveTo(q[0], q[1]);
          g.lineTo(e[0], e[1]);
          g.stroke();
          g.setLineDash([]);
        }
        const it = [...pin.map((p) => ({ y: p.y, p })), ...bl ? [{ y: bl.y, b: bl }] : th < mx ? [{ y: 0, b: { x: 0, y: 0, r: 0.36 } }] : []].sort((a2, b2) => b2.y - a2.y);
        for (const o of it) {
          if (o.b) {
            const q2 = pj(o.b.x, o.b.y), R = o.b.r * q2[2];
            shade(g, q2[0], q2[1], R * 1.1, R * 0.3);
            orb(g, q2[0], q2[1] - R, R, "#7cc9ff", "#15406e");
            continue;
          }
          const p = o.p, q = pj(p.x, p.y), H = q[2] * 1.05;
          if (p.f && v - p.f > 1.3) continue;
          g.save();
          g.translate(q[0], q[1]);
          if (p.f) g.rotate(p.a * Math.min(1, (v - p.f) * 4) * 1.45);
          g.fillStyle = "#fdfaf2";
          g.beginPath();
          g.ellipse(0, -H * 0.33, H * 0.17, H * 0.34, 0, 0, 7);
          g.ellipse(0, -H * 0.86, H * 0.1, H * 0.14, 0, 0, 7);
          g.fill();
          g.fillRect(-H * 0.07, -H * 0.8, H * 0.14, H * 0.3);
          g.fillStyle = "#d92f1f";
          g.fillRect(-H * 0.08, -H * 0.7, H * 0.16, H * 0.06);
          g.restore();
        }
        const dn = pin.filter((p) => p.f).length;
        g.fillStyle = "#fff";
        g.font = `800 ${Math.max(20, h * 0.07)}px "Titan One",sans-serif`;
        g.fillText(`${dn} down`, w * 0.17, h * 0.1 + 6);
        if (!th && !aim && v > 0.6) {
          g.font = '800 17px "Baloo 2",sans-serif';
          g.fillText("Pull back, then let go", w / 2, h * 0.64);
        }
        if (!bl && (dn == pin.length || th >= mx) && v - w8 > 1) this.end();
      }, end() {
        const dn = pin.filter((p) => p.f).length, al = dn == pin.length;
        done(al ? th == 1 ? "Strike!" : "All down in " + th : `${dn} of ${pin.length} down`, al ? 100 - (th - 1) * 15 : dn / pin.length * 80);
      } };
    },
    darts(el, g0, r, done, t, x) {
      const [g, w, h] = CV(el), R0 = Math.min(w, h) * 0.43, cx = w / 2, cy = h / 2, D = [], f = x == 1 ? 1.35 : 1, a0 = r() * 6;
      let sc = 0, lt = -1, F = null;
      const RR = (v) => R0 * (x == 2 ? Math.max(0.42, 1 - v / 14) : 1), C = (v) => [cx + (Math.sin(v * 2 * f + a0) * 0.6 + Math.sin(v * 4.3 * f) * 0.17) * R0, cy + (Math.sin(v * 2.7 * f + a0 * 2) * 0.6 + Math.cos(v * 3.7 * f) * 0.17) * R0], M = (v) => x == 1 ? Math.sin(v * 1.1) * w * 0.13 : 0;
      const face = layer(R0 * 2.4, R0 * 2.4, (g2) => {
        const c = R0 * 1.2, R = R0;
        g2.fillStyle = "#1d1512";
        g2.beginPath();
        g2.arc(c, c, R * 1.09, 0, 7);
        g2.fill();
        const S20 = Math.PI / 10;
        for (let i = 0; i < 20; i++) {
          const a = i * S20;
          for (const [q, k] of [[1, i % 2 ? "#1f8a4c" : "#d23a2a"], [0.94, i % 2 ? "#f1e3c4" : "#26201d"], [0.6, i % 2 ? "#1f8a4c" : "#d23a2a"], [0.54, i % 2 ? "#f1e3c4" : "#26201d"]]) {
            g2.fillStyle = k;
            g2.beginPath();
            g2.moveTo(c, c);
            g2.arc(c, c, R * q, a, a + S20);
            g2.fill();
          }
        }
        g2.fillStyle = "#1f8a4c";
        g2.beginPath();
        g2.arc(c, c, R * 0.24, 0, 7);
        g2.fill();
        g2.fillStyle = "#d23a2a";
        g2.beginPath();
        g2.arc(c, c, R * 0.11, 0, 7);
        g2.fill();
      });
      el.onpointerdown = (e) => {
        e.preventDefault();
        const v = t();
        if (D.length > 3 || v - lt < 0.3) return;
        lt = v;
        const c = C(v), R = RR(v), nx = (c[0] - M(v) - cx) / R, ny = (c[1] - cy) / R, q = Math.hypot(nx, ny), p = q < 0.12 ? 50 : q < 0.25 ? 25 : q < 0.5 ? 18 : q < 0.75 ? 12 : q < 1 ? 6 : 0;
        sc += p;
        D.push([nx, ny]);
        F = [p == 50 ? "Bullseye!" : p ? "+" + p : "Missed!", v];
        beep(p > 20 ? 900 : p ? 420 : 160, 0.12);
        if (p == 50) tada();
      };
      return { tick(v) {
        g.fillStyle = "#5a2c1c";
        g.fillRect(0, 0, w, h);
        const R = RR(v), X = cx + M(v), q = R * 2.4;
        g.fillStyle = "rgba(0,0,0,.3)";
        g.beginPath();
        g.arc(X + 6, cy + 8, R * 1.1, 0, 7);
        g.fill();
        g.drawImage(face, X - q / 2, cy - q / 2, q, q);
        for (const d of D) {
          const a = X + d[0] * R, b = cy + d[1] * R;
          g.strokeStyle = "#e8e8ee";
          g.lineWidth = 4;
          g.beginPath();
          g.moveTo(a, b);
          g.lineTo(a + R0 * 0.1, b + R0 * 0.2);
          g.stroke();
          g.fillStyle = "#ffc629";
          g.beginPath();
          g.moveTo(a + R0 * 0.08, b + R0 * 0.15);
          g.lineTo(a + R0 * 0.06, b + R0 * 0.33);
          g.lineTo(a + R0 * 0.2, b + R0 * 0.28);
          g.fill();
        }
        if (D.length < 4) {
          const c = C(v), z = R0 * 0.12;
          g.lineWidth = 6;
          g.strokeStyle = "rgba(0,0,0,.5)";
          for (let k = 0; k < 2; k++) {
            g.beginPath();
            g.arc(c[0], c[1], z, 0, 7);
            g.moveTo(c[0] - z * 1.6, c[1]);
            g.lineTo(c[0] + z * 1.6, c[1]);
            g.moveTo(c[0], c[1] - z * 1.6);
            g.lineTo(c[0], c[1] + z * 1.6);
            g.stroke();
            g.lineWidth = 3;
            g.strokeStyle = "#fff";
          }
        } else if (v - lt > 0.9) this.end();
        g.fillStyle = "#fff";
        g.font = '800 24px "Titan One",sans-serif';
        g.fillText(sc, 34, 34);
        g.fillText(`${4 - D.length} left`, w - 52, 34);
        if (F && v - F[1] < 0.8) {
          g.fillStyle = "#ffc629";
          g.fillText(F[0], w / 2, 36);
        }
      }, end() {
        done(`${sc} with ${D.length} darts`, sc * 0.62);
      } };
    },
    pens(el, g0, r, done, t, x) {
      const [g, w, h] = CV(el), gw = Math.min(w * 0.84, h * 1.5), gh = Math.min(gw * 0.44, h * 0.42), gx = (w - gw) / 2, gy = h * 0.15, by = h * 0.83, R = gh * 0.12, kw = gw * [0.12, 0.155, 0][x], tgt = x == 2;
      let b = null, n = 0, sc = 0, sh = 0, rd2 = 0, lt = 0, kx = 0.5, kt = 0.5, mg = "", f0 = null;
      const N = 5;
      const bg = layer(w, h, (g2) => {
        const s = g2.createLinearGradient(0, 0, 0, h);
        s.addColorStop(0, "#1d3f6e");
        s.addColorStop(0.45, "#4f86b8");
        s.addColorStop(0.46, "#3f9a48");
        s.addColorStop(1, "#2f7d3a");
        g2.fillStyle = s;
        g2.fillRect(0, 0, w, h);
        const cl = ["#d9452f", "#f3f1ea", "#f2b632", "#2b2d35", "#8fd0ff"];
        for (let q = 0; q < 5; q++) for (let i = 0; i < w / 9; i++) {
          g2.fillStyle = cl[(i * 7 + q * 3) % 5];
          g2.beginPath();
          g2.arc(i * 9 + q % 2 * 4, h * 0.03 + q * h * 0.05, 3.4, 0, 7);
          g2.fill();
        }
        g2.strokeStyle = "rgba(255,255,255,.45)";
        g2.lineWidth = 1;
        g2.beginPath();
        for (let i = 1; i < 18; i++) {
          g2.moveTo(gx + gw * i / 18, gy);
          g2.lineTo(gx + gw * i / 18, gy + gh);
        }
        for (let i = 1; i < 8; i++) {
          g2.moveTo(gx, gy + gh * i / 8);
          g2.lineTo(gx + gw, gy + gh * i / 8);
        }
        g2.stroke();
        g2.strokeStyle = "#fff";
        g2.lineWidth = 7;
        g2.beginPath();
        g2.moveTo(gx, gy + gh);
        g2.lineTo(gx, gy);
        g2.lineTo(gx + gw, gy);
        g2.lineTo(gx + gw, gy + gh);
        g2.stroke();
        g2.lineWidth = 3;
        g2.beginPath();
        g2.moveTo(0, gy + gh + 2);
        g2.lineTo(w, gy + gh + 2);
        g2.stroke();
      });
      const T2 = (v) => [gx + gw * (0.5 + Math.sin(v * 1.3) * 0.34), gy + gh * (0.45 + Math.cos(v * 1.9) * 0.2)];
      const fire = (dx, dy) => {
        if (b || sh >= N || t() < rd2 || -dy < h * 0.07) return false;
        sh++;
        const l = clamp(-dy / (h * 0.5), 0.1, 1.15);
        b = { u: 0, tx: w / 2 + dx / -dy * (by - gy - gh * 0.5) * 1.05, ty: gy + gh * (1.02 - l * 0.95) };
        {
          const z = (b.tx - gx) / gw;
          kt = clamp((r() < [0.5, 0.34, 0][x] ? 1 - z : z) + (r() - 0.5) * 0.36, 0.12, 0.88);
        }
        ;
        beep(140, 0.1);
        return true;
      };
      let s0 = null;
      el.onpointerdown = (e) => {
        e.preventDefault();
        try {
          el.setPointerCapture(e.pointerId);
        } catch (z) {
        }
        s0 = [e.clientX, e.clientY];
      };
      el.onpointermove = (e) => {
        if (s0) f0 = [clamp(e.clientX - s0[0], -30, 30) * 0.4, clamp(e.clientY - s0[1], -30, 30) * 0.4];
      };
      el.onpointerup = el.onpointercancel = (e) => {
        if (!s0) return;
        fire(e.clientX - s0[0], e.clientY - s0[1]);
        s0 = f0 = null;
      };
      return { tick(v) {
        const d = Math.min(0.1, v - lt);
        lt = v;
        const idle = 0.5 + Math.sin(v * 2.6) * 0.24;
        kx += ((b ? kt : idle) - kx) * Math.min(1, d * (b ? [2.7, 3.7, 1][x] : 8));
        const [TX, TY] = T2(v), TR = gh * 0.17;
        if (b) {
          b.u += d / 0.45;
          if (b.u >= 1) {
            const o = b.tx > gx + R * 0.6 && b.tx < gx + gw - R * 0.6 && b.ty > gy + 2, sv = !tgt && Math.abs(b.tx - (gx + kx * gw)) < kw && b.ty > gy + gh * 0.1, hit = tgt && Math.hypot(b.tx - TX, b.ty - TY) < TR + R * 0.8, ok = tgt ? hit : o && !sv;
            mg = !o ? "Wide!" : tgt ? hit ? "Bang on!" : "Missed the ring" : sv ? "Saved!" : "Goal!";
            if (ok) {
              n++;
              sc += 20;
              beep(660, 0.2);
              beep(990, 0.25, 0.1);
            } else beep(150, 0.2);
            b = null;
            rd2 = v + 0.45;
          }
        }
        g.drawImage(bg, 0, 0, w, h);
        if (tgt) {
          g.lineWidth = TR * 0.3;
          for (const [q2, c] of [[1, "#d92f1f"], [0.62, "#fff3dc"], [0.25, "#d92f1f"]]) {
            g.strokeStyle = c;
            g.beginPath();
            g.arc(TX, TY, TR * q2, 0, 7);
            g.stroke();
          }
        } else {
          const X = gx + kx * gw, ly = b ? clamp((kt - 0.5) * 2.4, -1, 1) * Math.min(1, b.u * 1.5) : 0;
          shade(g, X, gy + gh, kw * 0.9, 5);
          g.save();
          g.translate(X, gy + gh);
          g.rotate(ly * 0.9);
          g.fillStyle = "#ffc629";
          g.fillRect(-gh * 0.13, -gh * 0.62, gh * 0.26, gh * 0.36);
          g.fillStyle = "#2b0b0d";
          g.fillRect(-gh * 0.13, -gh * 0.28, gh * 0.1, gh * 0.28);
          g.fillRect(gh * 0.03, -gh * 0.28, gh * 0.1, gh * 0.28);
          g.strokeStyle = "#ffc629";
          g.lineWidth = gh * 0.09;
          g.beginPath();
          g.moveTo(-gh * 0.1, -gh * 0.55);
          g.lineTo(-kw * 0.8, -gh * 0.8);
          g.moveTo(gh * 0.1, -gh * 0.55);
          g.lineTo(kw * 0.8, -gh * 0.8);
          g.stroke();
          orb(g, 0, -gh * 0.74, gh * 0.11, "#f3c39a", "#b97a50");
          g.restore();
        }
        const u = b ? b.u : 0, F = f0 || [0, 0], px = b ? w / 2 + (b.tx - w / 2) * u : w / 2 + F[0], py = b ? by + (b.ty - by) * u - Math.sin(u * Math.PI) * h * 0.05 : by + F[1], q = R * (1.8 - 0.8 * u);
        if (b || sh < N) {
          if (!b) shade(g, px, py + q, q, q * 0.3);
          orb(g, px, py, q, "#fff", "#b9bcc6");
          g.fillStyle = "#22242a";
          for (let i = 0; i < 5; i++) {
            const a = i * 1.2566 + u * 9;
            g.beginPath();
            g.arc(px + Math.cos(a) * q * 0.6, py + Math.sin(a) * q * 0.6, q * 0.2, 0, 7);
            g.fill();
          }
        }
        g.fillStyle = "#fff";
        g.font = `800 ${Math.max(22, h * 0.08)}px "Titan One",sans-serif`;
        if (v < rd2) g.fillText(mg, w / 2, h * 0.69);
        else if (!sh && v > 0.5) {
          g.font = '800 18px "Baloo 2",sans-serif';
          g.fillText("Flick the ball to shoot", w / 2, h * 0.69);
        }
        g.font = '800 22px "Titan One",sans-serif';
        g.fillText(`${n} / ${N}`, 40, h - 14);
        if (sh >= N && !b && v > rd2 + 0.3) this.end();
      }, end() {
        done(`${n} from ${N}`, sc);
      } };
    }
  };
  const mixn = (a, b, t) => a + (b - a) * t;
  const persp = (w, h, cy, ht, tilt = 0.2) => {
    const f = Math.min(h * 1.25, w * 1.6);
    return (x, y) => {
      const d = Math.max(0.6, y - cy), s = f / d;
      return [w / 2 + x * s, h * tilt + ht * s, s];
    };
  };
  const BWL = (c) => (i) => {
    const r = rng(Math.floor(c.start / 1e4) % 360 * 17 + i * 77 + c.sub);
    r();
    const J = { x: (r() - 0.5) * 2.4, y: 21 + r() * 8, r: 0.13, m: 0.35, vx: 0, vy: 0 };
    const H = [];
    while (H.length < [1, 2, 3, 4][i]) {
      const a = r() * PI2, d = 0.9 + r() * 2.1, o = { x: J.x + Math.cos(a) * d, y: J.y + Math.sin(a) * d * 0.8, r: 0.24, m: 1, vx: 0, vy: 0, house: 1 };
      if (H.every((q) => Math.hypot(q.x - o.x, q.y - o.y) > 0.6)) H.push(o);
    }
    return { J, H };
  };
  const wood = (g, q, r, col) => {
    const R = r * q[2];
    shade(g, q[0] + R * 0.2, q[1], R * 1.15, R * 0.38);
    orb(g, q[0], q[1] - R * 0.9, R, shadeC(col, 1.45), shadeC(col, 0.45));
    g.strokeStyle = "rgba(255,243,220,.85)";
    g.lineWidth = Math.max(1, R * 0.1);
    g.beginPath();
    g.ellipse(q[0], q[1] - R * 0.9, R * 0.36, R * 0.62, 0, 0, 7);
    g.stroke();
  };
  const shadeC = (h, k) => {
    const n = parseInt(h.slice(1), 16);
    return `rgb(${[n >> 16, n >> 8 & 255, n & 255].map((v) => Math.min(255, v * k) | 0)})`;
  };
  const lawn = (g, w, h, P, cy) => {
    const s = g.createLinearGradient(0, 0, 0, h * 0.2);
    s.addColorStop(0, "#5fa9d8");
    s.addColorStop(1, "#d9eef2");
    g.fillStyle = s;
    g.fillRect(0, 0, w, h * 0.2 + 2);
    g.fillStyle = "#2e6b38";
    for (let i = 0; i < 26; i++) {
      g.beginPath();
      g.arc(i / 25 * w, h * 0.2, h * (0.03 + i * 7 % 5 * 8e-3), 0, 7);
      g.fill();
    }
    g.fillStyle = "#3a8f43";
    g.fillRect(0, h * 0.2, w, h);
    for (let y = 40; y > cy; y -= 2) {
      const a = P(0, Math.max(y, cy + 0.7)), b = P(0, Math.max(y - 2, cy + 0.7));
      g.fillStyle = (y / 2 | 0) % 2 ? "#4aa650" : "#56b45a";
      g.fillRect(0, a[1], w, b[1] - a[1] + 1);
    }
    g.strokeStyle = "rgba(255,255,255,.55)";
    g.lineWidth = 2;
    for (const x of [-3.4, 3.4]) {
      const a = P(x, 40), b = P(x, cy + 0.7);
      g.beginPath();
      g.moveTo(a[0], a[1]);
      g.lineTo(b[0], b[1]);
      g.stroke();
    }
  };
  const headOf = (J, B) => B.map((b) => [+(b.x - J.x).toFixed(2), +(b.y - J.y).toFixed(2)]);
  const shotOf = (c, i) => {
    var _a, _b;
    return (_b = (_a = S.done[key(c)]) == null ? void 0 : _a.shot) == null ? void 0 : _b[i];
  };
  const takeRes = (c, b) => {
    var _a;
    if (typeof b.q != "number" || !b.r || typeof b.r != "object" || ((_a = c.br) == null ? void 0 : _a.q) == b.q) return;
    const i = b.q - aqid(c, 0);
    if (!(i >= 0 && i < 4)) return;
    const o = {};
    for (const u of Object.keys(b.r).slice(0, 24)) {
      const v = b.r[u];
      if (Array.isArray(v) && v.length == 4 && v.every((n) => typeof n == "number" && isFinite(n))) o[u] = [clamp(v[0], 0, 200), clamp(v[1], -1, 9999), clamp(v[2], -40, 40), clamp(v[3], -40, 40)];
    }
    c.br = { q: b.q, r: o };
    const m = o[S.uid];
    if (m && ans(c, i) == null) put(c, i, m[1] < 0 ? "You didn't bowl" : (m[1] < 100 ? m[1] + " cm" : (m[1] / 100).toFixed(1) + " m") + " from the white ball", m[0]);
    save();
    K = "";
  };
  const COL = ["#ffc629", "#54c3f1", "#ffa3c7", "#7ed957", "#ff8a3c", "#c9a3ff", "#fff3dc", "#38d0b8", "#f26d85", "#a8b8ff", "#c8e64c", "#b98a5e", "#9aa3ad", "#ffb8a0", "#5f8bff", "#e8a0f0"], CR = ["#fff3dc", "#ffc629", "#2b0b0d", "#ffa3c7", "#54c3f1", "#ffc629", "#54c3f1", "#fff3dc"];
  const blob = (n) => {
    const i = n % 8, m = ["M36 66q14 14 28 0", "M38 64h24q-2 15-12 15t-12-15", "M40 70h20", "M38 66q12 10 24 0", "M42 64a8 9 0 1 0 16 0a8 9 0 1 0-16 0", "M36 68q7-7 14 0t14 0", "M38 64q12 16 24 0z", "M40 68q12 8 22-4"][i];
    return `<path d="M12 104V58a38 36 0 0 1 76 0v46z" fill="${COL[n]}"/><path d="M70 28a38 36 0 0 1 18 30v46H74q8-40-4-76z" fill="#2b0b0d" opacity=".13"/><path d="M24 32L20 4l17 12L50 0l13 16L80 4l-4 28q-26-9-52 0z" fill="${CR[n > 7 ? (n + 3) % 8 : n]}"/><path d="M24 32q26-9 52 0l1-7q-27-9-54 0z" fill="#2b0b0d" opacity=".22"/><circle cx="37" cy="50" r="8" fill="#fff"/><circle cx="63" cy="50" r="8" fill="#fff"/><circle cx="${i % 2 ? 39 : 35}" cy="51" r="4" fill="#2b0b0d"/><circle cx="${i % 2 ? 65 : 61}" cy="51" r="4" fill="#2b0b0d"/><path d="${m}" fill="${i == 1 || i == 4 || i == 6 ? "#2b0b0d" : "none"}" stroke="#2b0b0d" stroke-width="4" stroke-linecap="round"/>`;
  };
  const av = (i) => `<svg viewBox="8 -2 84 100" aria-hidden="true">${blob(i)}</svg>`;
  const scene = () => `<svg class="scene" viewBox="0 0 800 330" preserveAspectRatio="xMidYMax ${innerWidth > innerHeight ? "meet" : "slice"}" aria-hidden="true"><rect x="-3000" y="250" width="6800" height="80" fill="#a81c12"/><path d="M400 0L90 250h620z" fill="#ff5a3c" opacity=".45"/><ellipse cx="400" cy="296" rx="370" ry="26" fill="#2b0b0d" opacity=".3"/><rect x="95" y="96" width="610" height="170" rx="40" fill="#147a8c"/><path d="M95 140q0-44 40-44h530q40 0 40 44v10H95z" fill="#1f95aa"/>${[0, 4, 1, 7, 2].map((c, j) => `<g transform="translate(${142 + j * 104} ${j % 2 ? 104 : 84}) scale(${j % 2 ? 1 : 1.18})">${blob(c).replace("#d92f1f", "#fff3dc")}<g transform="rotate(${j % 2 ? 8 : -8} 50 92)"><rect x="37" y="76" width="26" height="42" rx="5" fill="#2b0b0d"/><rect x="40" y="80" width="20" height="32" rx="2" fill="${["#fff3dc", "#ffa3c7", "#ffc629", "#54c3f1", "#ffc629"][j]}"/></g></g>`).join("")}<rect x="120" y="204" width="560" height="66" rx="20" fill="#1f95aa"/><path d="M306 206v62M494 206v62" stroke="#147a8c" stroke-width="5"/><rect x="66" y="150" width="78" height="132" rx="34" fill="#1f95aa"/><rect x="656" y="150" width="78" height="132" rx="34" fill="#147a8c"/><path d="M110 280v24M690 280v24" stroke="#2b0b0d" stroke-width="16" stroke-linecap="round"/></svg>`;
  let ac, mus = null, trk = 0;
  window.__mus = () => mus && mus.id;
  const loud = () => S.role == "tv" || S.solo;
  const beep = (f, d = 0.12, w = 0, t = "triangle") => {
    if (!ac || !loud() || S.sfx === false) return;
    const o = ac.createOscillator(), g = ac.createGain(), s = ac.currentTime + w;
    o.type = t;
    o.frequency.value = f;
    g.gain.setValueAtTime(0.16, s);
    g.gain.exponentialRampToValueAtTime(1e-3, s + d);
    o.connect(g).connect(ac.destination);
    o.start(s);
    o.stop(s + d);
  };
  let nz;
  const shake = (w = 0, v = 0.1, out) => {
    if (!ac || !loud() || !out && S.sfx === false) return;
    if (!nz) {
      nz = ac.createBuffer(1, ac.sampleRate * 0.3, ac.sampleRate);
      const d = nz.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (Math.sin(i * 0.9) + Math.sin(i * 1.31)) * 0.5;
    }
    const n = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(), s = Math.max(ac.currentTime, ac.currentTime + w);
    n.buffer = nz;
    f.type = "highpass";
    f.frequency.value = 5200;
    g.gain.setValueAtTime(v, s);
    g.gain.exponentialRampToValueAtTime(1e-3, s + 0.16);
    n.connect(f).connect(g).connect(out || ac.destination);
    n.start(s);
    n.stop(s + 0.2);
  };
  const tada = () => {
    [523, 659, 784, 1047, 1319].forEach((f, i) => beep(f, 0.4, i * 0.08, "sine"));
    [0, 0.12, 0.24, 0.36, 0.42, 0.48].forEach((w) => shake(w, 0.13));
  };
  const SEMI = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 }, notes = (s) => s.split(" ").map((x) => {
    const m = x.match(/^([#_]?)([a-g])([',]?)([\d.]*)$/);
    return [60 + SEMI[m[2]] + (m[1] == "#" ? 1 : m[1] == "_" ? -1 : 0) + (m[3] == "'" ? 12 : m[3] == "," ? -12 : 0), m[4] ? +m[4] : 1];
  });
  const stopTune = () => {
    if (mus) {
      const m = mus;
      mus = null;
      clearTimeout(m.t);
      try {
        m.g.gain.cancelScheduledValues(0);
        m.g.gain.setTargetAtTime(0, ac.currentTime, 0.12);
        setTimeout(() => m.g.disconnect(), 700);
      } catch (e) {
      }
    }
  };
  addEventListener("pointerdown", () => {
    var _a;
    try {
      if (navigator.audioSession) navigator.audioSession.type = "playback";
    } catch (e) {
    }
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      ac.resume();
    } catch (e) {
    }
    try {
      (_a = navigator.wakeLock) == null ? void 0 : _a.request("screen").catch(() => {
      });
    } catch (e) {
    }
  });
  const IC = {
    race: '<circle cx="32" cy="32" r="24" fill="none" stroke="#fff3dc" stroke-width="8"/><path d="M10 28q22-9 44 0M32 38v17" stroke="#fff3dc" stroke-width="7" fill="none"/><circle cx="32" cy="33" r="8" fill="#ff6a3c"/>',
    mix: '<rect x="9" y="9" width="46" height="46" rx="11" fill="#2b0b0d" transform="rotate(-9 32 32)"/><g fill="#fff3dc" transform="rotate(-9 32 32)"><circle cx="21" cy="21" r="5"/><circle cx="43" cy="21" r="5"/><circle cx="32" cy="32" r="5"/><circle cx="21" cy="43" r="5"/><circle cx="43" cy="43" r="5"/></g>',
    any: '<path d="M10 26h44v30H10z" fill="#2b0b0d"/><path d="M6 17h52v12H6z" fill="#2b0b0d"/><path d="M28 17h8v39h-8z" fill="#ff6a3c"/><path d="M32 16C24 2 12 6 17 14q3 3 15 2 12 1 15-2C52 6 40 2 32 16z" fill="none" stroke="#ff6a3c" stroke-width="5"/>',
    0: '<path d="M12 8h40q7 0 7 7v24q0 7-7 7H32L18 58V46h-6q-7 0-7-7V15q0-7 7-7z" fill="#2b0b0d"/><path d="M24 22q1-8 9-8 8 1 8 7 0 5-8 8v4M33 39v.5" stroke="#ffc629" stroke-width="5.5" stroke-linecap="round" fill="none"/>',
    1: '<rect x="7" y="26" width="50" height="31" rx="5" fill="#2b0b0d"/><path d="M7 23L55 9l3 9L10 31z" fill="#2b0b0d"/><path d="M18 20l7 6 9-3-7-6zM36 15l7 6 9-3-7-6z" fill="#fff3dc"/><path d="M27 34l14 8-14 8z" fill="#fff3dc"/>',
    2: '<circle cx="30" cy="34" r="24" fill="#2b0b0d"/><circle cx="30" cy="34" r="16" fill="#fff3dc"/><circle cx="30" cy="34" r="8" fill="#d92f1f"/><path d="M30 34L52 12M46 6l1 11 11 1" stroke="#2b0b0d" stroke-width="5" stroke-linecap="round" fill="none"/>',
    3: '<path d="M27 32H9M17 21L6 32l11 11M37 32h18M47 21l11 11-11 11" stroke="#2b0b0d" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M32 8v48" stroke="#d92f1f" stroke-width="5" stroke-linecap="round" stroke-dasharray="4 9"/>',
    4: '<path d="M38 3L11 37h17l-6 24 31-36H34z" fill="#2b0b0d"/>',
    5: '<path d="M5 20q13-7 27 1 14-8 27-1 1 27-15 27-8 0-12-9-4 9-12 9Q4 47 5 20z" fill="#2b0b0d"/><path d="M13 29q8-5 13 3-8 5-13-3zM51 29q-8-5-13 3 8 5 13-3z" fill="#fff3dc"/>',
    6: '<circle cx="25" cy="35" r="20" fill="#2b0b0d"/><circle cx="25" cy="35" r="7" fill="none" stroke="#fff3dc" stroke-width="3"/><circle cx="51" cy="46" r="9" fill="#fff" stroke="#2b0b0d" stroke-width="3"/>',
    7: '<path d="M32 6q18 3 18 24 0 11 6 17H8q6-6 6-17Q14 9 32 6z" fill="#2b0b0d"/><circle cx="32" cy="53" r="6" fill="#d92f1f"/>',
    8: '<path d="M23 46V14l29-6v32" fill="none" stroke="#2b0b0d" stroke-width="7" stroke-linejoin="round"/><ellipse cx="16" cy="48" rx="10" ry="8" fill="#2b0b0d"/><ellipse cx="45" cy="42" rx="10" ry="8" fill="#2b0b0d"/>',
    9: '<rect x="22" y="4" width="20" height="34" rx="10" fill="#2b0b0d"/><path d="M13 28q0 19 19 19t19-19M32 47v11M21 59h22" stroke="#2b0b0d" stroke-width="6" stroke-linecap="round" fill="none"/>'
  }, ico = (k) => `<svg class="ico" viewBox="0 0 64 64" aria-hidden="true">${IC[k]}</svg>`;
  const CAP = ["Tap the right answer. Fast scores more.", "Which film is it? Tap fast.", "Slide to your guess and lock it in.", "Pick a side. The bigger side scores.", "Every game shows you what to do. Then go!", "Everyone gets the word, except one of you.", "Pull back, aim, let go.", "Listen to the TV. Which carol is it?", "Listen to the TV. Which tune is it?", "Which song or singer? Tap fast."];
  const demo = (t) => {
    const F = '<em class="fg">👆</em>', tl = (q) => `<div class="dq">${q}</div><div class="dt"><i class="c0"></i><i class="c1 hit"></i><i class="c2"></i><i class="c3"></i></div>${F}<b class="gain">+96</b>`;
    if (t == 5) return `<div class="d3" aria-hidden="true">${["Beach", "Beach", "?"].map((w, i) => `<div class="dp sm"><b class="wd1${i > 1 ? " no" : ""}">${w}</b></div>`).join("")}</div>`;
    return `<div class="dp d${t}" aria-hidden="true">${t == 0 ? tl("?") : t == 1 ? tl("🎬") : t == 9 ? tl("🎤") : t > 6 ? tl(NOTE) : t == 2 ? `<div class="dq">How many?</div><div class="dn"><b>40</b><b>75</b></div><div class="dr"><i></i></div><div class="dl">Lock it in</div>${F}` : t == 3 ? `<div class="ds c1"><span>Tea</span><u>${[0, 1, 3].map(av).join("")}</u></div><div class="ds c2"><span>Coffee</span><u>${av(2)}</u></div>${F}` : t == 4 ? `<div class="df f1"><i class="c0"></i>${F}</div><div class="df f2"><div class="rail"><b></b><i></i></div>${F}</div><div class="df f3"><s></s><i class="c0"></i>${F}</div>` : `<div class="gr1"><i class="jk"></i><i class="bw a"></i><i class="bw b"></i>${F}</div>`}</div>`;
  };
  let sub = "menu", bar = 0, show = false, peek = 0, msg = "", pick = null;
  const btn = (a, t, c = "", v = "") => `<button data-a="${a}" data-v="${v}" class="${c}">${t}</button>`;
  const bk = `<button class="back" data-a="back" data-v="" ><svg viewBox="0 0 24 24" fill="none" stroke="#fff3dc" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 4L7 12l8 8"/></svg>Back</button>`;
  const live = (c) => c && (c.type == 5 ? Date.now() - c.start < HR / 2 : at(c).s != "end");
  const NOTE = '<span class="nt"><i>♪</i><i>♫</i><i>♪</i></span>';
  const timer = () => `<div class="bar"><i id="tb"></i></div>`;
  const optsH = (it, c, a, tv3) => {
    const mine = ans(c, a.i), rev = a.f == 1;
    return `<div class="opts ${Math.max(...it.o.map((o) => o.length)) > 17 ? "lng" : ""}">${it.o.map((o, j) => `<button data-a="opt" data-v="${j}" class="opt c${j} ${rev ? j == it.ok ? "yes pop" : !tv3 && mine == j ? "no mine" : "no" : !tv3 && mine != null ? mine == j ? "sel" : "no" : ""}">${esc(o)}</button>`).join("")}</div>`;
  };
  const slider = (q) => `<div class="big num" id="nv">${pick != null ? pick : Math.round((q[2] + q[3]) / 2)}</div><input type="range" id="sl" aria-label="Your guess" min="${q[2]}" max="${q[3]}" step="${q[4]}" value="${pick != null ? pick : Math.round((q[2] + q[3]) / 2)}"><div class="row" style="justify-content:center">${btn("step", "−", "", "-1")}${btn("lockn", "Lock it in", "main")}${btn("step", "+", "", "1")}</div>`;
  const HOW = { stop: ["tap", "Tap once"], react: ["tap", "Tap once, not too early"], mash: ["fast", "Keep tapping"], exact: ["fast", "Tap and count"], lr: ["lr", "Left, right, left, right"], odd: ["look", "Find it, then tap it"], find: ["look", "Find it, then tap it"], count: ["look", "Count, then pick a number"], flash: ["look", "Look, remember, then pick"], order: ["tap", "Tap them one by one"], fill: ["hold", "Hold down, then let go"], press: ["hold", "Hold down, then let go"], slide: ["slide", "Tap when it crosses the middle"], split: ["split", "Tap the right spot on the line"], simon: ["look", "Watch it, then copy it"], whack: ["tap", "Tap them as they pop up"], still: ["none", "Hands off"], beat: ["beat", "One tap every second"], hoops: ["up", "Flick up at the hoop"], pens: ["up", "Flick up at the goal"], golf: ["down", "Pull back, aim, let go"], pins: ["down", "Pull back, aim, let go"], darts: ["tap", "Tap to throw"] };
  const howH = (e, n) => {
    const [k, t] = HOW[e] || ["tap", "Tap the right answer"];
    return `<div class="dm ${k}">${k == "slide" || k == "split" ? `<div class="rail">${k == "slide" ? "<b></b><i></i>" : ""}</div>` : ""}<em>${k == "look" ? "👀" : k == "none" ? "🙅" : "👆"}</em></div>${t.toLowerCase() == String(n).toLowerCase() ? "" : `<h3>${t}</h3>`}`;
  };
  const padH = (c, a, tv3) => {
    const g = fg(c, a.i), v = ans(c, a.i);
    if (a.f == 0) return `<div class="mid how"><h2 class="pop">${g[1]}</h2>${howH(g[0], g[1])}<p>${g[2]}</p><p class="gr">Starts in <b id="cd"></b></p>${S.role == "tv" && !(S.hp && S.name) ? "" : S.rdy == aqid(c, a.i) ? `<p class="rdy">${S.solo ? "Here we go" : "Ready! Waiting for the others."}</p>` : btn("rdy", "I'm ready", "main")}</div>`;
    if (a.f == 2) return `<div class="mid"><div class="big num pop">${pts(c, a.i) ? "+" + pts(c, a.i) : "0"}</div><h2>${v == null ? "Missed that one" : v}</h2>${tv3 ? lbH(5) : ""}</div>`;
    return v != null ? `<div class="mid"><h2 class="pop">Done!</h2><p>Points coming up.</p></div>` : `<p class="gt">${g[1]}</p><div class="gz" id="gz"></div>`;
  };
  const fbest = () => {
    let b = 0;
    for (const k in S.done) if (k.endsWith("_4") && !(S.cur && k == key(S.cur) && at(S.cur).s == "q")) {
      let t = 0;
      for (const i in S.done[k].p) t += S.done[k].p[i];
      b = Math.max(b, t);
    }
    return b;
  };
  let onl = /* @__PURE__ */ new Map(), onlv = "0";
  const vq = (c, i) => c.start % 1e9 * 10 + i, sides = (c, i) => {
    const n = [0, 0], q = vq(c, i);
    for (const p of onl.values()) if (p.vq == q && (p.v == 0 || p.v == 1)) n[p.v]++;
    const m = ans(c, i);
    if (m && (S.role != "tv" || S.hp)) n[m.s]++;
    return n;
  }, linked = () => onl.size > 1;
  const myr = () => {
    const c = S.cur;
    return c && c.type == 4 && S.rdy ? { rd: S.rdy } : {};
  };
  const myv = () => {
    const c = S.cur;
    if (!c || c.type != 3) return {};
    const a = at(c), v = a.s == "q" ? ans(c, a.i) : null;
    return v ? { vq: vq(c, a.i), v: v.s } : {};
  };
  const aqid = (c, i) => c.start % 1e9 * 100 + i, myq = () => {
    const c = S.cur;
    if (!c || c.type == 5) return {};
    const a = at(c);
    return a.s == "q" && ans(c, a.i) != null ? { aq: aqid(c, a.i), lp: pts(c, a.i), lv: typeof ans(c, a.i) == "number" ? ans(c, a.i) : 0 } : {};
  };
  const stand = () => [...S.board.map((b, i) => ({ ...b, i, live: [...onl.values()].some((q) => q.u == b.pid) })).filter((b) => b.live || b.p || !b.pid), ...S.role == "tv" && S.hp && S.name ? [{ n: S.name, av: S.av, p: total(), f: fbest(), i: -1 }] : []].sort((x, y) => y.p - x.p);
  const lbH = (n) => {
    if (!onl.size) return "";
    const l = S.role == "tv" ? stand() : [...onl.values(), { n: S.name, p: total(), me: 1 }].sort((x, y) => y.p - x.p);
    const R = l.map((b, i) => ({ ...b, k: i + 1 })), t = R.slice(0, n), m = R.find((b) => b.me);
    if (m && !t.includes(m)) t[t.length - 1] = m;
    return `<div class="lb">${t.map((b) => `<span${b.me ? ' class="me"' : ""}>${b.k}. ${esc(b.n)} <b>${b.p}</b></span>`).join("")}</div>`;
  };
  const bwH = (c, a, tv3) => {
    var _a;
    const v = ans(c, a.i), play = !tv3 || S.hp && S.name;
    if (a.f == 0) return `<div class="mid"><h2 class="pop">${c.sg ? "Bowl" : "Go"} ${a.i + 1}: ${c.sg ? ["a gentle start", "settle in", "it gets personal", "the big finish"][a.i] : ["one to beat", "two to beat", "it gets crowded", "the big finish"][a.i]}</h2><p>${c.sg ? "One bowl each, all on the same grass. Nearest the white ball wins, and yes, you can knock people away." : "You get three bowls. Finish nearer the white ball than the grey ones."}</p></div>`;
    if (c.sg && a.f == 1 && (tv3 ? ((_a = c.br) == null ? void 0 : _a.q) != aqid(c, a.i) : v == null)) return !tv3 && shotOf(c, a.i) ? '<div class="mid"><h2 class="pop">Bowled!</h2><p>Eyes on the TV.</p></div>' : '<div class="gz" id="gz"></div>';
    if (a.f == 1 && play && v == null) return '<div class="gz" id="gz"></div>';
    return `<div class="hd">${play ? `<h2>${v == null ? "You didn't bowl" : v}${a.f == 2 ? ` <span class="pop">+${pts(c, a.i)}</span>` : ""}</h2>` : `<h2>${a.f == 2 ? `<span id="big">Bowl ${a.i + 1}</span>` : "Bowls are rolling"}</h2>`}<div class="hw"><canvas id="head"></canvas></div>${a.f == 2 ? lbH(tv3 ? 6 : 4) : ""}</div>`;
  };
  const res = (c, a) => {
    const v = ans(c, a.i), p = pts(c, a.i);
    return `<h2 class="pop">${v == null ? "Out of time" : p ? (qz(c) ? "Correct! " : "") + "+" + p : "Not this time"}</h2>`;
  };
  const DBL = '<p class="dbl">Last one: double points!</p>';
  let K = "", ls = -1;
  let room = null, sent = "", fin = null, tvN = null, hello = {}, boss = "", tvS = "", tvM = 0, tvP = 0, tvW = 0, tvC = 0, cmd = null, heardC = {};
  const WEB = !!window.PARTY, born = performance.now();
  let linkAt = 0, lost = () => {
    const n = performance.now();
    if (WEB && PARTY.linked()) linkAt = n;
    return WEB && PARTY.joined && !PARTY.linked() && (PARTY.why() == "full" || n - Math.max(born, linkAt) > (linkAt ? 14e3 : PARTY.why() == "net" ? 0 : 9e3));
  };
  const taken = () => new Set([...onl.values()].map((v) => v.av)), freeAv = () => {
    const t = taken(), f = COL.map((_, i) => i).filter((i) => !t.has(i));
    return f.length ? f[Math.floor(Math.random() * f.length)] : S.av;
  };
  const dimAv = () => {
    const t = taken(), full = t.size >= 16;
    if ((sub == "me" || sub == "setup") && !S.avp && !S.name && t.has(S.av) && !full) S.av = freeAv();
    document.querySelectorAll(".avs button").forEach((b) => {
      b.disabled = !full && t.has(+b.dataset.v) && +b.dataset.v != S.av;
    });
  };
  const avs = () => `<div class="avs">${COL.map((_, i) => `<button data-a="av" data-v="${i}" aria-label="Character ${i + 1}" aria-pressed="${i == S.av}">${av(i)}</button>`).join("")}</div>`;
  const toast = (t) => {
    let e = $("#toast");
    if (!e) {
      e = document.createElement("div");
      e.id = "toast";
      e.setAttribute("role", "status");
      document.body.appendChild(e);
    }
    e.textContent = t;
    e.className = "on";
    clearTimeout(e.t);
    e.t = setTimeout(() => e.className = "", 2600);
  };
  const CMDS = { race: () => act.race(), raise: () => sub == "bar" && !S.cur && act.raise(), go: (v) => {
    v = +v;
    if (!T[v]) return;
    if (v == 5) {
      act.impn();
      act.go(5);
    } else act.go(v);
  }, mix: () => act.mix(), mixnow: () => S.mix && act.mixnow(), mixoff: () => act.mixoff(), pause: () => S.cur && act.pause(), menu: () => act.menu(), lobby: () => {
    act.menu();
    sub = "lobby";
  }, finish: () => act.finish(), reveal: () => {
    var _a;
    return ((_a = S.cur) == null ? void 0 : _a.type) == 5 && !show && act.reveal();
  }, newgame: () => {
    show = true;
    S.mix = null;
    S.cur = null;
    act.newgame();
  } };
  const rule = () => {
    var _a;
    const L = [...onl.values()];
    if (S.role != "tv" || sub == "setup") return;
    const was = boss;
    if (S.hp) boss = "";
    else if (!L.some((p) => p.u == boss)) boss = ((_a = L[0]) == null ? void 0 : _a.u) || "";
    for (const p of L) {
      const c = p.cm;
      if (!c || c[0] == heardC[p.u]) continue;
      const first = !(p.u in heardC);
      heardC[p.u] = c[0];
      if (first && Date.now() - c[0] > 6e3) continue;
      if (S.hp) continue;
      if (c[1] == "boss") boss = p.u;
      else if (p.u == boss && CMDS[c[1]]) {
        CMDS[c[1]](c[2]);
        K = "";
        save();
      }
    }
    if (was != boss) K = "";
  };
  const isBoss = () => WEB && S.role == "phone" && !S.solo && boss && boss == S.uid, rb = (f, l, cls = "", v = "") => btn("rc", l, cls, f + ":" + v), rcb = rb;
  const TC = ["c0", "c1", "c2", "c3", "c2", "c3", "c0", "c1", "c1", "c0"], ORDR = [0, 1, 3, 2, 6, 8, 9, 5, ...XMAS ? [7] : []];
  const rstB = () => btn("rcn", show ? "Tap again: all scores to zero" : "Reset scores", "quiet");
  const ctrl = () => `<h2>Pick a game</h2><p>${onl.size > 1 ? `${onl.size + 1} of you are in. ` : ""}Tap when everyone's ready.</p><div class="big3">${rcb("race", ico("race") + "<b>Racing</b><small>Your phone is the wheel</small>", "ink")}${rcb("go", ico(4) + "<b>Frenzy</b><small>15 mini-games in a row</small>", "c2", 4)}${rcb("mix", ico("mix") + "<b>Party mix</b><small>Eight rounds, one winner</small>", "c0")}</div><div class="rcg">${ORDR.map((i) => rcb("go", `${ico(i)}<b>${T[i].n}</b>`, "gt1 " + TC[i], i)).join("")}</div><div class="row" style="justify-content:center">${tvS == "win" ? rstB() : rb("finish", "See who won", "quiet")}${rb("lobby", "Add a player", "quiet")}</div>`;
  const help = () => {
    const w = PARTY.why();
    return w == "full" ? `<h2>This party is full</h2><p>20 phones is the most it can take. You'll join by yourself if someone leaves.</p>${btn("retry", "Try again", "main")}` : w == "off" ? `<h2>No internet on this phone</h2><p>Turn on Wi-Fi or mobile data. You'll join by yourself as soon as it's back.</p>${btn("retry", "Try again", "main")}` : w == "net" ? `<div class="wf" aria-hidden="true"><svg viewBox="0 0 120 80"><rect x="6" y="8" width="108" height="64" rx="18" fill="#fff3dc"/><path d="M22 36q13-12 26 0M27 43q8-7 16 0" stroke="#2b0b0d" stroke-width="5" stroke-linecap="round" fill="none"/><circle cx="35" cy="51" r="3.6" fill="#2b0b0d"/><rect x="60" y="24" width="44" height="28" rx="14" fill="#9aa3ad"/><circle cx="74" cy="38" r="11" fill="#fff"/></svg></div><h2>Turn off <span style="white-space:nowrap">Wi-Fi</span> on this phone</h2><p>This Wi-Fi won't let your phone reach the TV. Mobile data will.</p><p><b>Turn Wi-Fi off, then come back here.</b> You'll join by yourself, with your name and points kept.</p><p>Still stuck? Check the game is open on the TV.</p>${btn("retry", "Try again", "main")}` : `<h2>Can't find party ${PARTY.code}</h2><p>Do these letters match the ones on the TV?</p><p>If they do, check the game is still open on the TV. You'll join by yourself.</p>${btn("askp", "Type different letters", "main")}${btn("retry", "Try again", "quiet")}`;
  };
  const naming = () => WEB ? Math.max(0, PARTY.count - onl.size) : 0;
  const chip = (p, me) => {
    var _a;
    return `<div class="pl${me ? " me" : ""}">${av((_a = p.av) != null ? _a : 0)}<b>${esc(p.n)}</b></div>`;
  };
  const ORD = (k) => k + (k % 100 > 10 && k % 100 < 14 ? "th" : ["th", "st", "nd", "rd"][k % 10] || "th");
  const finl = () => {
    const L = stand().map((b) => ({ ...b, u: b.i < 0 ? S.uid : b.pid || "" }));
    return L.map((b) => ({ ...b, k: 1 + L.filter((q) => q.p > b.p).length }));
  };
  const cln = (v, m) => typeof v == "number" && isFinite(v) ? clamp(Math.round(v), 0, m) : 0;
  (async () => {
    var _a;
    try {
      room = await ((_a = window.claude) == null ? void 0 : _a.use("room"));
      if (!room) return;
      room.onPeers((ch) => {
        var _a2, _b, _c, _d;
        const m = /* @__PURE__ */ new Map();
        let rc = 0, tvOn = false, tk = null, fin2 = null, gid = 0;
        for (const p of ch.peers) {
          const d = (_a2 = p.presence) == null ? void 0 : _a2.k;
          if (d && typeof d == "object" && !p.sameTab && d.tv) {
            tvOn = true;
            if (!rc) {
              rc = cln(d.r, 99999);
              fin2 = Array.isArray(d.fn) ? d.fn.slice(0, 20).filter((q) => Array.isArray(q)).map((q) => [String(q[0]), String(q[1]).slice(0, 14), cln(q[2], 99999), cln(q[3], 99)]) : null;
              gid = cln(d.g, 1e9);
              tk = { q: Array.isArray(d.q) && d.q.length < 16 && d.q.every((v) => Number.isInteger(v) && v >= 0 && v < 999) ? d.q : null, sg: d.sg === 1 ? 1 : 0, br: d.br && typeof d.br == "object" ? d.br : null, x: d.x === 2 ? 2 : 1, sh: typeof d.sh == "number" && isFinite(d.sh) ? clamp(d.sh, -36e5, 36e5) : 0, ho: typeof d.ho == "number" && isFinite(d.ho) ? d.ho : null };
            }
          }
          if (p.sameTab || p.kind != "viewer" || !d || typeof d != "object" || !d.n) continue;
          m.set(p.peer, { cm: Array.isArray(d.cm) && typeof d.cm[0] == "number" ? [d.cm[0], String(d.cm[1]), String((_b = d.cm[2]) != null ? _b : "")] : null, n: String(d.n).slice(0, 14), u: String(d.u || p.peer).slice(0, 12), av: cln(d.a, 15), p: cln(d.t, 99999), f: cln(d.f, 1500), aq: cln(d.aq, 1e11), rd: cln(d.rd, 1e11), sq: cln(d.sq, 1e11), so: Array.isArray(d.so) && d.so.length == 3 && d.so.every((v) => typeof v == "number" && isFinite(v)) ? [clamp(d.so[0], -1, 1), clamp(d.so[1], 0, 1), d.so[2] < 0 ? -1 : 1] : null, lp: cln(d.lp, 400), lv: cln(d.lv, 99999), cr: cln(d.cr, 99999), vq: cln(d.vq, 1e10), v: d.v === 0 || d.v === 1 ? d.v : -1, hc: cln(d.hc, 1e9), hi: cln(d.hi, 3), h: Array.isArray(d.h) ? d.h.slice(0, 3).filter((q) => Array.isArray(q) && isFinite(q[0]) && isFinite(q[1])).map((q) => [clamp(+q[0], -40, 40), clamp(+q[1], -40, 40)]) : null });
        }
        {
          const by = {};
          for (const [k, v] of [...m]) {
            if (v.u == S.uid) {
              m.delete(k);
              continue;
            }
            if (by[v.u] != null) m.delete(by[v.u]);
            by[v.u] = k;
          }
        }
        {
          const d = ch.peers.map((p) => {
            var _a3;
            return (_a3 = p.presence) == null ? void 0 : _a3.k;
          }).find((d2) => d2 && d2.tv);
          if (S.role == "phone") {
            boss = d ? String(d.bs || "") : "";
            tvS = d ? String(d.ts || "") : "";
            tvM = d && d.mx ? 1 : 0;
            tvP = d && d.pz ? 1 : 0;
            tvW = d && d.sw ? 1 : 0;
            if (d && S.cur && S.cur.type == 5 && S.cur.code == d.r && Array.isArray(d.im)) S.cur.im = d.im.slice(0, 34).map(String);
          }
        }
        tvN = tvOn ? ((_c = ch.peers.map((p) => {
          var _a3;
          return (_a3 = p.presence) == null ? void 0 : _a3.k;
        }).find((d) => d && d.tv)) == null ? void 0 : _c.n) || "" : null;
        {
          const old = new Set([...onl.values()].map((v) => v.u)), nw = [...m.values()].filter((v) => !old.has(v.u) && !(hello[v.u] > Date.now() - 6e4));
          for (const v of m.values()) hello[v.u] = Date.now();
          if (S.role == "tv" && sub != "setup" && nw.length) toast(nw.map((v) => v.n).join(", ") + (nw.length > 1 ? " have joined!" : " has joined!"));
        }
        onl = m;
        dimAv();
        rule();
        if (!S.avp && S.name && sub != "me" && sub != "setup" && (S.role == "phone" || S.role == "tv" && S.hp) && [...onl.values()].some((v) => v.av == S.av && v.u < S.uid)) {
          S.av = freeAv();
          K = "";
          save();
        }
        onlv = "" + Date.now();
        if (S.role == "phone" && !S.solo && tvOn) {
          fin = fin2;
          if (fin && S.cur) {
            S.cur = null;
            S.prev = null;
            peek = 0;
            save();
          }
          if (gid && gid != S.gid) {
            S.gid = gid;
            S.done = {};
            save();
          }
        }
        tvC = S.role == "phone" && tvOn ? rc : 0;
        if (S.role == "phone" && !S.solo && S.name && sub != "me") {
          if (rc && rc != S.left && rc != ((_d = S.cur) == null ? void 0 : _d.code)) {
            const q = rd(rc, true);
            if (q) {
              S.cur = q;
              S.prev = null;
              msg = "";
              peek = 0;
              save();
            }
          } else if (tvOn && !rc && S.cur && S.cur.type != 5 && at(S.cur).s != "end") {
            S.cur = null;
            S.prev = null;
            save();
          }
          if (!rc && S.cur && ["menu", "lobby"].includes(tvS)) {
            S.cur = null;
            S.prev = null;
            peek = 0;
            save();
          }
          if (tk && S.cur && S.cur.code == rc) {
            S.cur.sh = tk.sh;
            if (tk.q && tk.q.length == T[S.cur.type].k) S.cur.q = tk.q;
            S.cur.x = tk.x;
            S.cur.sg = tk.sg;
            if (tk.br && S.cur.type == 6) takeRes(S.cur, tk.br);
            if (tk.ho != null) S.cur.hold = tk.ho;
            else delete S.cur.hold;
          }
        }
        {
          const seen = {};
          for (const q of [...m.values()].sort((x, y) => x.u < y.u ? -1 : 1)) {
            const k = q.n.toLowerCase();
            seen[k] = (seen[k] || 0) + 1;
            if (seen[k] > 1) q.n = q.n.slice(0, 12) + " " + seen[k];
          }
        }
        if (S.role == "tv") {
          const ids = new Set([...m.values()].map((q) => q.u));
          for (const q of m.values()) {
            const id = q.u;
            let b = S.board.find((b2) => b2.pid == id) || S.board.find((b2) => b2.n.toLowerCase() == q.n.toLowerCase() && !ids.has(b2.pid) && !(b2.pid && b2.p));
            if (!b) S.board.push(b = {});
            Object.assign(b, q, { pid: id });
          }
          save();
        }
      }, () => {
        room = null;
        onl = /* @__PURE__ */ new Map();
      });
    } catch (e) {
      room = null;
    }
  })();
  const hdl = () => {
    var _a, _b, _c, _d;
    const c = S.cur;
    if (!c || c.type != 6) return {};
    const a = at(c);
    if (c.sg) {
      const o = a.s == "q" ? shotOf(c, a.i) : null;
      return o ? { sq: aqid(c, a.i), so: o } : {};
    }
    const h = (_c = (_a = S.done[key(c)]) == null ? void 0 : _a.h) == null ? void 0 : _c[(_b = a.i) != null ? _b : 3];
    return h ? { hc: c.start % 1e9, hi: (_d = a.i) != null ? _d : 3, h } : {};
  };
  setInterval(() => {
    var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j;
    if (!room) return;
    const k = S.role == "phone" && !S.solo && S.name && sub != "me" ? { cm: cmd, n: S.name, u: S.uid, a: S.av, t: total(), f: fbest(), ...hdl(), ...myr(), ...myv(), ...myq(), cr: ((_a = S.cur) == null ? void 0 : _a.code) || 0 } : S.role == "tv" && sub == "setup" ? null : S.role == "tv" ? { tv: 1, g: S.gid, bs: boss, ts: S.cur ? "round" : sub, mx: S.mix ? 1 : 0, pz: S.pz ? 1 : 0, sw: show && ((_b = S.cur) == null ? void 0 : _b.type) == 5 ? 1 : 0, ...((_c = S.cur) == null ? void 0 : _c.im) ? { im: S.cur.im } : {}, ...sub == "win" && !S.cur && finl().some((b) => b.p) ? { fn: finl().slice(0, 20).map((b) => [b.u, b.n, b.p, b.k]) } : {}, ...S.hp && S.name ? { n: S.name, u: S.uid, a: S.av, t: total(), f: fbest(), ...myr(), ...myv(), ...myq(), cr: ((_d = S.cur) == null ? void 0 : _d.code) || 0 } : {}, r: S.cur && (S.cur.type == 5 || at(S.cur).s != "end") ? S.cur.code : 0, sh: ((_e = S.cur) == null ? void 0 : _e.sh) || 0, x: ((_f = S.cur) == null ? void 0 : _f.x) || 1, sg: ((_g = S.cur) == null ? void 0 : _g.sg) || 0, ...((_h = S.cur) == null ? void 0 : _h.q) ? { q: S.cur.q } : {}, ...((_i = S.cur) == null ? void 0 : _i.br) ? { br: S.cur.br } : {}, ...((_j = S.cur) == null ? void 0 : _j.hold) != null ? { ho: S.cur.hold } : {} } : null, j = JSON.stringify(k);
    if (j != sent) {
      sent = j;
      room.presence({ k }).catch(() => {
        sent = "";
      });
    }
  }, 350);
  const mixGo = () => {
    const m = S.mix;
    m.i++;
    if (m.i < m.q.length) {
      act.go(m.q[m.i], 1);
      if (m.i == m.q.length - 1) S.cur.x = 2;
    } else {
      S.mix = null;
      S.cur = null;
      sub = "bar";
      bar = 0.1;
    }
    save();
    K = "";
  };
  const vk = () => {
    var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n;
    const pv = S.prev && live(S.prev), a = S.cur && at(S.cur);
    return [S.role, S.solo, pv, sub, WEB && (sub == "lobby" || S.role == "phone" && !S.cur && sub != "me") ? [PARTY.linked(), lost(), PARTY.why(), S.role == "tv" && performance.now() - born > 9e3, tvN, S.role == "tv" ? naming() : 0, [...onl.values()].map((v) => v.n + v.av)].join() : "", boss, tvS, tvM, tvP, tvW, tvC == S.left, (_b = (_a = S.cur) == null ? void 0 : _a.im) == null ? void 0 : _b.join(), JSON.stringify(fin), ((_c = S.cur) == null ? void 0 : _c.hold) != null, S.pz, !!S.mix, (_d = S.cur) == null ? void 0 : _d.x, (a == null ? void 0 : a.s) == "end" ? stand().map((b) => b.p).join() : "", S.music, S.up, innerHeight > innerWidth && S.role == "tv", show, peek, msg, bar, S.n, S.name, S.av, (_e = S.cur) == null ? void 0 : _e.code, a == null ? void 0 : a.s, a == null ? void 0 : a.i, a == null ? void 0 : a.f, (_f = S.cur) == null ? void 0 : _f.sg, (_h = (_g = S.cur) == null ? void 0 : _g.br) == null ? void 0 : _h.q, S.rdy, (a == null ? void 0 : a.s) == "q" || (a == null ? void 0 : a.s) == "imp" ? JSON.stringify((_j = (_i = S.done[key(S.cur)]) == null ? void 0 : _i.shot) != null ? _j : "") + JSON.stringify((_l = (_k = S.done[key(S.cur)]) == null ? void 0 : _k.a) != null ? _l : "") + ((_n = (_m = S.done[key(S.cur)]) == null ? void 0 : _m.me) != null ? _n : "") : Object.keys(S.done).length, S.board.length, sub == "board" || sub == "win" || !a || a.s == "end" ? S.board.map((b) => b.p) + "/" + [...onl.values()].map((b) => b.p) : ""].join("|");
  };
  const SITE = (location.host + location.pathname).replace(/\/(index\.html)?$/, "").replace(/\/showdown$/, ""), BIGS = !window.IS_TV && innerWidth >= 900 && !("ontouchstart" in window) && !(navigator.maxTouchPoints > 0);
  const gear = `<button class="gear" data-a="sett" data-v="" aria-label="Settings"><svg viewBox="0 0 24 24"><path fill="#fff3dc" fill-rule="evenodd" stroke="#fff3dc" stroke-linejoin="round" d="M10.0 4.7L10.3 1.5L13.7 1.5L14.0 4.7L15.8 5.4L18.2 3.4L20.6 5.8L18.6 8.2L19.3 10.0L22.5 10.3L22.5 13.7L19.3 14.0L18.6 15.8L20.6 18.2L18.2 20.6L15.8 18.6L14.0 19.3L13.7 22.5L10.3 22.5L10.0 19.3L8.2 18.6L5.8 20.6L3.4 18.2L5.4 15.8L4.7 14.0L1.5 13.7L1.5 10.3L4.7 10.0L5.4 8.2L3.4 5.8L5.8 3.4L8.2 5.4zM12 8.4a3.6 3.6 0 1 0 0 7.2 3.6 3.6 0 0 0 0-7.2z"/></svg></button>`;
  const opt = (k, l, on) => `<button class="tg" role="switch" aria-checked="${!!on}" data-a="tgl" data-v="${k}"><span>${l}</span><i></i></button>`;
  let inst = null;
  const APP = matchMedia("(display-mode:standalone)").matches || navigator.standalone;
  addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    inst = e;
    K = "";
  });
  const sets = () => `<h2>Settings</h2><div class="sets">${opt("music", "Music between rounds", S.music !== false)}${opt("sfx", "Sound effects", S.sfx !== false)}${opt("calm", "Less movement on screen", S.calm)}${S.role == "home" && WEB && !APP ? inst ? btn("inst", "Put it on my home screen") : /iPhone|iPad/.test(navigator.userAgent) ? "<p>To keep it like an app: tap Share, then Add to Home Screen.</p>" : "" : ""}${S.role == "home" ? btn("wipe", show ? "Tap again to forget everything" : "Forget me on this device", "quiet") : ""}${WEB ? `<p class="lk"><a href="../check/">Check my connection</a><a href="../about/">Privacy and credits</a></p>` : ""}</div>`;
  const startH = () => `<div class="ph"><header>${bk}</header><div class="mid st1"><h2>Start a party</h2><div class="way"><h3>On your TV</h3><ol class="stp"><li><span>Open the web browser on the TV. Samsung calls it Internet.</span></li><li><span>Go to <b class="url">${SITE}</b></span></li><li><span>Everyone points their phone camera at the square.</span></li></ol><p>Save it as a bookmark and it's one click next time.</p></div>${BIGS ? "" : btn("tv", "Show this phone on the TV<small>Screen mirroring or AirPlay. You still play.</small>")}${btn("tvh", "Use this screen<small>For a laptop or tablet everyone can see</small>")}${btn("norace", "No TV? Race each other<small>Everyone drives on their own phone</small>")}</div></div>`;
  const homeH = () => {
    const cars = `<button data-a="cars" data-v="" class="ink">${ico("race")}<span>Racing<small>${WEB ? "No TV needed" : "3D cars"}</small></span></button>`, duo = `<div class="duo">${cars}<button data-a="practice" data-v="" class="quiet"><span>Practise<small>On my own</small></span></button></div>`, jb = `<div class="jb"><label for="jc">Got 4 letters?</label><input id="jc" maxlength="4" autocapitalize="characters" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="ABCD" aria-label="The 4 letters on the TV"><p>Or point your camera at the square on the TV.</p></div>`;
    return `<div class="home">${gear}<div class="top"><h1>Sofa Showdown</h1><p>Party games and 3D racing. Your phone is the controller.</p>${!WEB ? `<div class="cta one"><a class="go1" href="https://viv537.github.io/sofa-games/" target="_blank" rel="noopener">Play with everyone<small>Opens the full game, racing too. Nobody needs a Claude account.</small></a>${duo}</div>` : BIGS ? `<div class="cta one">${btn("tvh", "Start the party here<small>A square comes up and everyone scans it</small>", "main")}</div><div class="cta">${jb}<div class="cc">${cars}<div class="duo">${btn("start", "Other ways to play")}<button data-a="practice" data-v="" class="quiet"><span>Practise<small>On my own</small></span></button></div></div></div>` : `<div class="cta one">${PARTY.joined ? btn("phone", "Back to the party", "main") : jb}${btn("start", "Start a party", PARTY.joined ? "" : "main")}${duo}</div>`}</div>${scene()}</div>`;
  };
  let pq = "";
  const inr = (c) => [...onl.values()].filter((p) => p.cr == c.code);
  const snap = (c) => {
    const m = {};
    for (const b of stand()) m[b.pid || (b.i < 0 ? "me" : "n" + b.n)] = b.p;
    S.base = { code: c.code, m };
  };
  const story = (c) => {
    if (!S.base || S.base.code != c.code) return null;
    const L = stand().map((b, i) => {
      var _a;
      return { n: b.n, av: (_a = b.av) != null ? _a : 0, p: b.p, i, w: S.base.m[b.pid || (b.i < 0 ? "me" : "n" + b.n)] || 0 };
    }).map((b) => ({ ...b, g: b.p - b.w }));
    if (L.length < 2) return null;
    const o = [...L].sort((x, y) => y.w - x.w), win = [...L].sort((x, y) => y.g - x.g)[0];
    if (!win.g) return null;
    let up = null;
    for (const b of L) {
      const d = o.indexOf(b) - b.i;
      if (b.g > 0 && d > 1 && (!up || d > up.d)) up = { n: b.n, d };
    }
    return { win, up: o.some((b) => b.w) ? up : null };
  };
  const MIX = [3, 0, XMAS ? 7 : 8, 4, 9, 1, 2, 6];
  let mixAt = 0;
  addEventListener("pointerdown", (e) => {
    if (e.target.closest("#peek")) {
      const I = imp(S.cur), b = $("#peek");
      b.className = "pad";
      b.textContent = I.who == peek ? "You're the imposter. Bluff!" : I.word;
    }
  });
  for (const x of ["pointerup", "pointercancel"]) addEventListener(x, () => {
    var _a;
    (_a = Z == null ? void 0 : Z.up) == null ? void 0 : _a.call(Z);
    const b = $("#peek");
    if (b) {
      b.className = "pad wait";
      b.textContent = "Hold here";
    }
  });
  const arm = () => {
    try {
      if (!(history.state && history.state.sofa)) history.pushState({ sofa: 1 }, "");
    } catch (e) {
    }
  }, goBack = () => {
    const p = document.querySelector(".party button");
    if (p) return p.click();
    act.back();
    show = false;
    save();
    K = "";
  };
  addEventListener("click", arm);
  addEventListener("popstate", () => {
    if (S.role != "home" || sub || document.querySelector(".party")) {
      goBack();
      arm();
    }
  });
  addEventListener("keydown", (e) => {
    if ((e.key == "Escape" || e.keyCode == 10009 || e.keyCode == 461) && (S.role != "home" || sub)) {
      e.preventDefault();
      goBack();
    }
  });
  for (const k of ["gesturestart", "gesturechange"]) document.addEventListener(k, (e) => e.preventDefault(), { passive: false });
  document.addEventListener("touchmove", (e) => {
    if (e.touches.length > 1 && e.cancelable) e.preventDefault();
  }, { passive: false });
  addEventListener("visibilitychange", () => {
    var _a;
    if (!document.hidden) try {
      (_a = navigator.wakeLock) == null ? void 0 : _a.request("screen").catch(() => {
      });
    } catch (e) {
    }
  });
  addEventListener("contextmenu", (e) => {
    if (e.target.closest("button")) e.preventDefault();
  });
  addEventListener("input", (e) => {
    if (e.target.id == "jc") {
      const v = e.target.value.toUpperCase().replace(/[^A-Z]/g, "");
      if (e.target.value != v) e.target.value = v;
      if (v.length == 4) {
        save();
        PARTY.join(v);
      }
    }
    if (e.target.id == "sl") {
      pick = +e.target.value;
      $("#nv").textContent = pick;
    }
  });
  addEventListener("change", (e) => {
    const b = e.target.dataset.b;
    if (b != null) {
      S.board[b].p = Math.max(0, parseInt(e.target.value) || 0);
      save();
      K = "";
    }
  });
  addEventListener("keydown", (e) => {
    if (e.key != "Enter") return;
    const m = { code: "join", bn: "addb" }[e.target.id] || (e.target.id == "name" ? S.role == "tv" ? "tvgo" : "named" : "");
    if (m) $(`[data-a=${m}]`).click();
  });
  const nm = () => {
    const v = $("#name").value.trim();
    if (!v) {
      $("#name").focus();
      return 0;
    }
    if (!okName(v)) {
      msg = "Pick a friendlier name. Everyone will see it on the TV.";
      K = "";
      return 0;
    }
    msg = "";
    S.name = v;
    return 1;
  };
  const start = (t, lead) => {
    let s = S.n;
    if (t != 5) s = S.used[t] % T[t].packs;
    S.cur = mk(t, s, lead);
    if (t == 5 && WEB) S.cur.im = [...onl.values()].map((p) => p.u).slice(0, s);
    draw4(S.cur);
    show = false;
  };
  const drop = () => {
    if (S.cur && S.solo) delete S.done[key(S.cur)];
    S.cur = null;
  };
  const act = {
    /* racing lives at the same address: straight to its own menu, or straight to practising */
    cars(v) {
      try {
        v ? sessionStorage.setItem("sofaPrac", "1") : sessionStorage.removeItem("sofaPrac");
      } catch (e) {
      }
      save();
      location.href = WEB ? "../racing/" : "racing/index.html";
    },
    norace() {
      try {
        sessionStorage.setItem("sofaNt", "show");
      } catch (e) {
      }
      save();
      location.href = "../racing/";
    },
    pause() {
      S.pz = !S.pz;
      K = "";
    },
    mix() {
      S.mix = { q: [...mixUp(MIX.slice(0, -1), Math.random), 6], i: -1 };
      mixGo();
    },
    mixnow() {
      mixGo();
    },
    mixoff() {
      S.mix = null;
      K = "";
    },
    up() {
      S.up = 1;
      K = "";
    },
    party() {
      const c = S.cur, h = c && c.type != 5 && at(c).s != "end" && !S.pz;
      if (h) {
        S.pz = true;
        K = "";
      }
      PARTY.open(() => {
        if (h) {
          S.pz = false;
          K = "";
        }
      });
    },
    none() {
    },
    start() {
      sub = "start";
    },
    sett() {
      S.sb = S.role == "tv" ? sub : "";
      sub = "set";
    },
    tgl(v) {
      S[v] = v == "calm" ? !S[v] : S[v] === false;
      K = "";
    },
    inst() {
      const e = inst;
      inst = null;
      e && e.prompt();
    },
    wipe() {
      if (show) {
        try {
          for (const k of Object.keys(localStorage)) if (/^sofa/.test(k) && k != "sofa-peercfg" && k != "sofa-relay") localStorage.removeItem(k);
          sessionStorage.clear();
        } catch (e) {
        }
        save = () => {
        };
        location.replace(location.pathname);
      } else show = true;
    },
    notv() {
      S.role = "home";
      sub = "start";
      S.cur = null;
    },
    rdy() {
      const c = S.cur, a = c && at(c);
      if (!c || c.type != 4 || a.s != "q" || a.f) return;
      S.rdy = aqid(c, a.i);
      if (S.solo && a.left > 1.3) c.sh = (c.sh || 0) + (a.left - 1.2) * 1e3;
    },
    race() {
      PARTY.move("race");
    },
    tvh() {
      S.role = "tv";
      S.solo = 0;
      S.cur = null;
      act.tvonly();
    },
    rc(v) {
      const [f, x] = v.split(":");
      cmd = [Math.max(Date.now(), ((cmd == null ? void 0 : cmd[0]) || 0) + 1), f, x];
    },
    lobby() {
      sub = "lobby";
    },
    rcn() {
      if (show) {
        show = false;
        act.rc("newgame:");
      } else show = true;
    },
    askp() {
      PARTY.ask();
    },
    retry() {
      location.reload();
    },
    phone() {
      if (WEB && !PARTY.joined) {
        PARTY.ask();
        return;
      }
      S.role = "phone";
      S.solo = 0;
      sub = "";
      S.cur = null;
      msg = "";
    },
    practice() {
      S.role = "phone";
      S.solo = 1;
      sub = "";
      S.cur = null;
    },
    solo(v) {
      drop();
      S.cur = { ...mk(+v, v == 4 ? Math.floor(Math.random() * 10) : v == 6 ? Math.floor(Math.random() * 3) : Math.floor(Math.random() * T[v].packs), 0), start: now() + 5e3 };
    },
    resume() {
      if (WEB && S.role == "phone") {
        S.left = 0;
        S.prev = null;
        S.cur = tvC ? rd(tvC, true) : null;
        return;
      }
      S.cur = S.prev;
      S.prev = null;
      S.left = 0;
      if (S.role == "tv") {
        S.mix = S.pm || null;
        S.pm = null;
        S.pz = false;
      }
    },
    back() {
      const c = S.cur;
      msg = "";
      if (sub == "set") {
        sub = S.role == "tv" ? S.sb || "menu" : "";
        return;
      }
      if (peek) {
        peek = 0;
        return;
      }
      if (c) {
        if (S.solo) drop();
        else {
          if (S.role == "tv") {
            if (c.type != 5 && at(c).s != "end" && c.hold == null) c.hold = el0(c);
            S.pm = S.mix;
          }
          S.prev = c;
          S.left = c.code;
        }
        S.cur = null;
        if (S.role == "tv") {
          sub = "menu";
          S.mix = null;
          S.pz = false;
        }
        return;
      }
      if (S.role == "tv" && sub == "menu" && WEB) {
        sub = "lobby";
        return;
      }
      if (S.role == "tv" && !["menu", "setup", WEB ? "lobby" : ""].includes(sub)) {
        sub = "menu";
        return;
      }
      if (sub == "me" && S.name) {
        sub = "";
        return;
      }
      sub = "";
      S.solo = 0;
      S.role = "home";
    },
    tv() {
      S.role = "tv";
      S.solo = 0;
      sub = "setup";
      S.cur = null;
    },
    home() {
      S.role = "home";
      S.cur = null;
    },
    av(v) {
      S.name = $("#name").value.trim() || S.name;
      S.av = +v;
      S.avp = 1;
      sub = S.role == "tv" ? "setup" : "me";
    },
    named() {
      if (nm()) {
        msg = "";
        sub = "";
        if (taken().has(S.av)) S.av = freeAv();
      }
    },
    me() {
      sub = "me";
    },
    tvgo() {
      if (nm()) {
        if (!S.gid) S.gid = 1 + Math.floor(Math.random() * 9e8);
        S.hp = true;
        sub = WEB ? "lobby" : "menu";
        if (WEB) {
          save();
          PARTY.hostUp();
        }
      }
    },
    tvonly() {
      if (!S.gid) S.gid = 1 + Math.floor(Math.random() * 9e8);
      S.hp = false;
      sub = WEB ? "lobby" : "menu";
      if (WEB) {
        save();
        PARTY.hostUp();
      }
    },
    join() {
      const r = rd(+$("#code").value.replace(/\D/g, ""));
      if (r) {
        S.cur = r;
        msg = "";
        peek = 0;
      } else msg = "That code isn't live. Check the TV.";
    },
    next() {
      S.cur = null;
      msg = "";
      peek = 0;
    },
    fresh() {
      if (show) {
        S.done = {};
        show = false;
      } else show = true;
    },
    nudge(v) {
      S.nudge += +v * -1;
    },
    go(v, m) {
      v = +v;
      if (!m) S.mix = null;
      S.pz = false;
      S.prev = null;
      const t = onl.size ? 12 : !S.tvr.length && !S.used.some((x) => x) ? 60 : 35;
      start(v, v == 5 ? 0 : t);
      S.used[v]++;
    },
    more() {
      const c = S.cur, x = c.x;
      S.cur = mk(c.type, c.sub, 75);
      if (x) S.cur.x = x;
      if (c.q && window.PARTY && onl.size) S.cur.q = c.q;
      S.cur.more = 1;
    },
    impn() {
      if (onl.size > 2 || WEB && onl.size) S.n = clamp(onl.size + (S.hp ? 1 : 0), 3, 34);
      S.cur = null;
      show = false;
      sub = "impn";
    },
    n(v) {
      S.n = Math.max(3, Math.min(34, S.n + +v));
    },
    reveal() {
      show = true;
      if (!S.cur.cnt) {
        S.cur.cnt = 1;
        S.tvr.push(5);
      }
      tada();
    },
    imph(v) {
      put(S.cur, 0, 1, +v);
    },
    stop() {
      S.cur = null;
      sub = "menu";
      show = false;
    },
    menu() {
      S.mix = null;
      S.cur = null;
      sub = "menu";
      show = false;
    },
    bar() {
      S.cur = null;
      sub = "bar";
      bar = 0.1;
    },
    raise() {
      const L = stand().map((b) => b.p), mx = Math.max(...L, 10);
      if (!onl.size || L.length < 2) {
        bar = Math.min(0.98, bar + (bar < 0.5 ? 0.1 : 0.05));
        return;
      }
      const V = Math.round(bar * mx), up = L.filter((p) => p > V), lo = Math.min(...up), rest = L.filter((p) => p < mx);
      if (!up.length || lo == mx) return;
      let t = Math.round((V + mx * 0.09) / 10) * 10;
      if (t < lo) t = lo;
      if (t >= mx) t = Math.max(...rest);
      bar = t / mx;
    },
    low() {
      bar = Math.max(0.05, bar - 0.02);
    },
    board() {
      S.mix = null;
      S.cur = null;
      sub = "board";
      S.be = 0;
    },
    be() {
      S.be = 1;
    },
    addb() {
      const v = $("#bn").value.trim();
      if (v) S.board.push({ n: v, p: 0, av: S.board.length % 16 });
    },
    delb(v) {
      S.board.splice(+v, 1);
    },
    finish() {
      S.mix = null;
      S.cur = null;
      S.pz = false;
      sub = "win";
      show = false;
      tada();
      setTimeout(tada, 900);
    },
    newgame() {
      if (show) {
        S.gid = 1 + Math.floor(Math.random() * 9e8);
        S.done = {};
        sub = WEB ? "lobby" : "menu";
        S.board = S.board.filter((b) => [...onl.values()].some((v) => v.u == b.pid));
        S.prev = null;
        S.pm = null;
        S.tvr = [];
        S.board.forEach((b) => {
          b.p = 0;
          b.f = 0;
        });
        show = false;
      } else show = true;
    },
    opt(v) {
      const c = S.cur, a = at(c);
      if (S.role == "tv" && !S.hp) return;
      if (a.s != "q" || a.f || ans(c, a.i) != null) return;
      put(c, a.i, +v, +v == item(c, a.i).ok ? 50 + 50 * a.left / a.dur : 0);
    },
    side(v) {
      const c = S.cur, a = at(c);
      if (S.role == "tv" && !S.hp) return;
      if (a.s == "q" && !a.f && ans(c, a.i) == null) put(c, a.i, { s: +v }, 0);
    },
    crowd(v) {
      const c = S.cur, a = at(c);
      if (a.s == "q" && a.f == 2) put(c, a.i, { ...ans(c, a.i), w: +v }, +v * 100);
    },
    step(v) {
      const s = $("#sl");
      s.value = +s.value + v * s.step;
      pick = +s.value;
      $("#nv").textContent = pick;
    },
    lockn() {
      const c = S.cur, a = at(c), q = item(c, a.i).q, g = +$("#sl").value;
      if (a.s == "q" && a.f < 2) put(c, a.i, g, 100 * Math.max(0, 1 - Math.max(0, Math.abs(g - q[1]) - q[4] / 2) / ((q[3] - q[2]) * 0.23)));
    },
    num(v) {
      const r = rec(S.cur);
      if (!r.me) r.me = +v;
      peek = +v;
    },
    hide() {
      peek = 0;
    },
    caught(v) {
      const r = rec(S.cur), im = imp(S.cur).who == r.me;
      put(S.cur, 0, +v, im ? +v ? 0 : 400 : +v ? 200 : 0);
    }
  };
  addEventListener("click", (e) => {
    const b = e.target.closest("[data-a]");
    if (!b) return;
    const f = b.dataset.a;
    if (!S.cur && ["opt", "side", "crowd", "lockn", "step", "num", "caught", "imph", "reveal", "more"].includes(f)) return;
    act[f](b.dataset.v);
    if (!["fresh", "newgame", "reveal", "resume", "wipe", "rcn"].includes(f) && f != "caught") {
      if (f != "imph") show = false;
    }
    if (!["step", "lockn", "opt", "side", "crowd"].includes(f) || f == "addb") save();
    if (["addb", "delb", "board", "raise", "low", "n", "av"].includes(f)) K = "";
  });
  if (window.IS_TV) {
    S.role = "tv";
    S.hp = false;
  }
  if (S.role == "tv" && !S.gid) S.gid = 1 + Math.floor(Math.random() * 9e8);
  if (window.IS_TV) {
  } else if (WEB && PARTY.joined) {
    if (S.role == "tv" || S.solo) {
      S.cur = null;
      S.prev = null;
      S.mix = null;
      S.pm = null;
    }
    S.role = "phone";
    S.solo = 0;
  } else if (WEB && !PARTY.host && !S.solo) S.role = "home";
  if (WEB) PARTY.onleave = () => {
    const k = "sofagp2", o = JSON.parse(localStorage.getItem(k) || "{}");
    if (S.name) {
      o.name = S.name.slice(0, 12);
      o.av = S.av;
    }
    localStorage.setItem(k, JSON.stringify(o));
    sessionStorage.removeItem("sofaNt");
    if (S.role == "tv" && !S.hp) sessionStorage.setItem("sofaTv", 1);
    S.cur = null;
    S.mix = null;
    save();
  };
  sub = S.role == "phone" || S.role == "home" ? "" : WEB ? "lobby" : "menu";
  if (S.av == null || !S.avp) S.av = Math.floor(Math.random() * 16);
  if (WEB && PARTY.joined && S.pc != PARTY.code) {
    S.pc = PARTY.code;
    S.cur = null;
    S.prev = null;
    S.left = 0;
    S.done = {};
    S.gid = 0;
    S.avp = 0;
    S.av = Math.floor(Math.random() * 16);
    sub = "me";
  }
  if (window.PARTY) {
    const v = (t) => (t.match(/game\.js\?v=(\w+)/) || [])[1], mine = v(document.documentElement.innerHTML);
    let nw = "";
    const idle = () => {
      var _a;
      return !S.cur && !S.mix && !/^INPUT$/.test(((_a = document.activeElement) == null ? void 0 : _a.tagName) || "") && !document.querySelector(".party") && (S.role == "tv" ? sub == "menu" || sub == "lobby" : S.role == "home" && !sub || !sub && !S.solo);
    };
    setInterval(async () => {
      try {
        if (!nw && mine) {
          const t = v(await (await fetch(location.pathname, { cache: "reload" })).text());
          if (t && t != mine && sessionStorage.getItem("upd") != t) nw = t;
        }
        if (nw && idle()) {
          sessionStorage.setItem("upd", nw);
          save();
          location.reload();
        }
      } catch (e) {
      }
    }, 45e3);
  }
  loop2();
}
