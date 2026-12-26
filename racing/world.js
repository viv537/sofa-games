const clamp = (v, a, b) => v < a ? a : v > b ? b : v, PI = Math.PI, mix = (a, b, t) => a + (b - a) * t, sst = (a, b, x) => {
  x = clamp((x - a) / (b - a), 0, 1);
  return x * x * (3 - 2 * x);
};
const wrapA = (a) => {
  while (a > PI) a -= 2 * PI;
  while (a < -PI) a += 2 * PI;
  return a;
};
const rng = (a) => () => {
  a = a + 1831565813 | 0;
  let t = Math.imul(a ^ a >>> 15, 1 | a);
  t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
  return ((t ^ t >>> 14) >>> 0) / 4294967296;
};
const hsh = (x, y) => {
  let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) | 0;
  h = Math.imul(h ^ h >>> 13, 1274126177);
  return ((h ^ h >>> 16) >>> 0) / 4294967296;
};
const vn = (x, y) => {
  const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v);
  return mix(mix(hsh(i, j), hsh(i + 1, j), a), mix(hsh(i, j + 1), hsh(i + 1, j + 1), a), b);
};
const fbm = (x, y, o = 4) => {
  let s = 0, a = 0.5;
  for (let i = 0; i < o; i++) {
    s += a * vn(x, y);
    x = x * 2.03 + 17;
    y = y * 2.03 + 9;
    a *= 0.5;
  }
  return s;
};
const ridge = (x, y) => {
  let s = 0, a = 0.55;
  for (let i = 0; i < 5; i++) {
    const n = 1 - Math.abs(vn(x, y) * 2 - 1);
    s += a * n * n;
    x = x * 2.1 + 31;
    y = y * 2.1 + 7;
    a *= 0.48;
  }
  return s;
};
const lc = (h) => new THREE.Color(h).convertSRGBToLinear();
const TR = [
  {
    n: "Cobalt Coast",
    d: "Sea cliffs at golden hour",
    c: "#ffd9a0",
    sun: [-0.62, 0.34, 0.7],
    sc: 16769720,
    si: 2.3,
    hemi: [11061482, 9075285, 0.75],
    zen: "#2f6fb5",
    hor: "#f3d3aa",
    cloud: 0.5,
    ccol: [255, 240, 220],
    rough: 0.82,
    grip: 1,
    grass: [6257203, 8816959],
    rock: 9271906,
    peak: 10127986,
    p: [[0, 0, 0], [75, -14, 0], [150, 4, 2], [178, 66, 5], [138, 118, 6], [84, 92, 3], [36, 112, 1], [34, 176, 0], [-22, 214, 0], [-86, 186, 2], [-84, 122, 4], [-136, 84, 5], [-134, 18, 3], [-72, -10, 0]]
  },
  {
    n: "Ember Ridge",
    d: "Autumn hills, damp road, low sun",
    c: "#ff9a4a",
    sun: [0.55, 0.2, 0.8],
    sc: 16764826,
    si: 2.1,
    hemi: [12891340, 6969920, 0.85],
    zen: "#40508e",
    hor: "#ffb27a",
    cloud: 0.62,
    ccol: [255, 190, 150],
    rough: 0.5,
    grip: 0.94,
    grass: [6711860, 9404222],
    rock: 7299416,
    peak: 9073768,
    p: [[0, 0, 0], [80, 4, 0], [146, -34, 3], [212, -2, 8], [204, 72, 12], [138, 86, 13], [112, 142, 10], [158, 202, 6], [104, 250, 3], [36, 226, 5], [22, 158, 9], [-44, 128, 12], [-96, 176, 10], [-160, 146, 6], [-148, 74, 3], [-86, 48, 1], [-72, -6, 0]]
  },
  {
    n: "Glacier Pass",
    d: "Snowy mountains, slippery corners",
    c: "#bfe0ff",
    sun: [-0.4, 0.5, -0.6],
    sc: 16774114,
    si: 1.9,
    hemi: [11128053, 12110045, 0.8],
    zen: "#1f62b8",
    hor: "#cfe3f5",
    cloud: 0.42,
    ccol: [255, 255, 255],
    rough: 0.55,
    grip: 0.74,
    grass: [14674162, 16054527],
    rock: 6975608,
    peak: 16186111,
    p: [[0, 0, 0], [66, -20, 1], [134, -52, 4], [200, -22, 8], [196, 48, 10], [134, 66, 9], [128, 124, 7], [174, 176, 4], [116, 226, 2], [52, 190, 3], [50, 120, 6], [-8, 86, 8], [-54, 130, 8], [-52, 196, 5], [-116, 226, 2], [-168, 176, 1], [-122, 120, 3], [-170, 60, 5], [-150, -8, 3], [-78, -14, 1]]
  },
  /* the two drifting tracks: long round bends that are quicker sideways */
  {
    n: "Neon Harbour",
    d: "City lights, big round bends to slide",
    c: "#ff6fd8",
    sun: [-0.5, 0.55, 0.45],
    sc: 11844863,
    si: 1.15,
    hemi: [9411560, 5915760, 1.15],
    zen: "#0a0d2c",
    hor: "#4a2a6e",
    cloud: 0.3,
    ccol: [84, 60, 120],
    rough: 0.4,
    grip: 0.92,
    drift: 1,
    sea: 1,
    city: 1,
    hl: 5,
    rg: 10,
    glow: 0.35,
    smoke: 16754412,
    grass: [2961734, 3816022],
    rock: 4211804,
    peak: 5001328,
    p: [[0, 0, 0], [70, 0, 0], [133, 0, 1], [159, 8, 1], [175, 31, 1], [173, 59, 1], [154, 79, 1], [127, 83, 1], [86, 92, 2], [52, 122, 2], [42, 171, 3], [50, 201, 3], [35, 229, 3], [7, 240, 3], [-22, 230, 3], [-37, 203, 3], [-31, 173, 3], [-50, 134, 2], [-82, 104, 2], [-125, 98, 1], [-156, 95, 1], [-175, 70, 1], [-168, 39, 1], [-141, 24, 1], [-84, 4, 0]]
  },
  {
    n: "Red Canyon",
    d: "Desert hairpins, dust and cactus",
    c: "#ff8a5c",
    sun: [0.45, 0.62, 0.5],
    sc: 16773334,
    si: 2.3,
    hemi: [11850480, 11561544, 0.8],
    zen: "#2272c4",
    hor: "#f2d6b8",
    cloud: 0.34,
    ccol: [255, 248, 238],
    rough: 0.9,
    grip: 0.86,
    drift: 1,
    mesa: 1,
    rg: 50,
    smoke: 15317386,
    grass: [11822652, 13405272],
    rock: 9847846,
    peak: 11821114,
    p: [[0, 0, 0], [60, -4, 0], [118, 0, 1], [162, 20, 3], [166, 58, 4], [126, 78, 5], [70, 68, 6], [14, 62, 6], [-32, 80, 7], [-40, 118, 8], [-2, 140, 8], [52, 132, 7], [106, 130, 8], [152, 150, 10], [156, 192, 12], [116, 216, 12], [60, 216, 10], [4, 206, 8], [-56, 216, 7], [-118, 206, 6], [-158, 160, 5], [-146, 108, 3], [-112, 68, 2], [-128, 22, 1], [-104, -12, 0], [-58, -10, 0]]
  }
];
TR[0].sea = 1;
const W = 8.5, EDGE = 12.6, DS = 3;
TR.forEach((t, ti) => {
  const cv = new THREE.CatmullRomCurve3(t.p.map((p) => new THREE.Vector3(p[0] * 1.12, p[2] * 1.3, p[1] * 1.12)), true, "centripetal");
  cv.arcLengthDivisions = 1500;
  const n = t.N = Math.round(cv.getLength() / DS);
  t.pt = cv.getSpacedPoints(n).slice(0, n);
  let L = 0;
  t.pt.forEach((p, i) => {
    const q = t.pt[(i + 1) % n];
    L += Math.hypot(q.x - p.x, q.z - p.z);
  });
  t.L = L;
  t.ds = L / n;
  t.tan = t.pt.map((p, i) => {
    const a2 = t.pt[(i + n - 1) % n], b2 = t.pt[(i + 1) % n], l = Math.hypot(b2.x - a2.x, b2.z - a2.z);
    return { x: (b2.x - a2.x) / l, z: (b2.z - a2.z) / l, h: Math.atan2(b2.x - a2.x, b2.z - a2.z), g: (b2.y - a2.y) / l };
  });
  const sm = (a2, r) => a2.map((_, i) => {
    let s = 0;
    for (let j = -r; j <= r; j++) s += a2[(i + j + n) % n];
    return s / (2 * r + 1);
  });
  t.k = sm(t.tan.map((a2, i) => wrapA(t.tan[(i + 1) % n].h - t.tan[(i + n - 1) % n].h) / (2 * t.ds)), 3);
  t.G = 30 * (t.grip * 0.6 + 0.4);
  let v = t.k.map((q) => Math.min(57, Math.sqrt(t.G / (Math.abs(q) + 1e-4))));
  for (let r = 0; r < 2; r++) {
    for (let i = 2 * n - 1; i >= 0; i--) v[i % n] = Math.min(v[i % n], Math.sqrt(v[(i + 1) % n] ** 2 + 2 * 25 * t.ds));
    for (let i = 0; i < 2 * n; i++) v[(i + 1) % n] = Math.min(v[(i + 1) % n], Math.sqrt(v[i % n] ** 2 + 2 * 11 * t.ds));
  }
  t.v = sm(v, 2);
  t.tm = [0];
  for (let i = 0; i < n; i++) t.tm.push(t.tm[i] + t.ds / t.v[i]);
  t.lap = t.tm[n];
  t.line = sm(t.k.map((q) => clamp(q * -190, -5.2, 5.2)), 6);
  t.wide = sm(t.k.map((q) => clamp(q * 170, -5, 5)), 7);
  let a = 1e9, b = -1e9, c = 1e9, d = -1e9;
  t.pt.forEach((p) => {
    a = Math.min(a, p.x);
    b = Math.max(b, p.x);
    c = Math.min(c, p.z);
    d = Math.max(d, p.z);
  });
  const k = 184 / Math.max(b - a, d - c);
  t.mid = [(a + b) / 2, (c + d) / 2, Math.max(b - a, d - c)];
  t.mp = (x, z) => [104 - (x - (a + b) / 2) * k, 104 - (z - (c + d) / 2) * k];
});
const at = (t, s) => {
  s = (s % t.L + t.L) % t.L;
  const f = s / t.ds, i = Math.floor(f) % t.N, j = (i + 1) % t.N, u = f - Math.floor(f), a = t.pt[i], b = t.pt[j];
  return { i, x: mix(a.x, b.x, u), y: mix(a.y, b.y, u), z: mix(a.z, b.z, u), h: t.tan[i].h + wrapA(t.tan[j].h - t.tan[i].h) * u, g: t.tan[i].g };
};
const near = (t, x, z, i0) => {
  let bi = 0, bd = 1e9;
  const lo = i0 < 0 ? 0 : i0 - 9, hi = i0 < 0 ? t.N : i0 + 10;
  for (let q2 = lo; q2 < hi; q2++) {
    const i = (q2 % t.N + t.N) % t.N, p2 = t.pt[i], d = (p2.x - x) ** 2 + (p2.z - z) ** 2;
    if (d < bd) {
      bd = d;
      bi = i;
    }
  }
  const p = t.pt[bi], g = t.tan[bi], dx = x - p.x, dz = z - p.z, al = dx * g.x + dz * g.z, q = t.pt[(bi + (al > 0 ? 1 : t.N - 1)) % t.N], w = Math.min(1, Math.abs(al) / t.ds);
  return { i: bi, s: bi * t.ds + al, lat: -dx * g.z + dz * g.x, y: mix(p.y, q.y, w), h: g.h + t.k[bi] * al, g: g.g };
};
const ground = (ti, x, z) => {
  const t = TR[ti];
  let bd = 1e9, b = 0;
  for (let i = 0; i < t.N; i += 2) {
    const p = t.pt[i], d2 = (p.x - x) ** 2 + (p.z - z) ** 2;
    if (d2 < bd) {
      bd = d2;
      b = i;
    }
  }
  const d = Math.sqrt(bd), ry = t.pt[b].y, far = Math.hypot(x - t.mid[0], z - t.mid[1]);
  let h = mix(ry - 0.75, ry * 0.55 + (fbm(x / 62 + 9 * ti, z / 62) - 0.45) * (t.hl || (ti == 2 ? 30 : 24)), sst(14, 75, d));
  h += sst(60, 240, d) * sst(150, 400, far) * ridge(x / 210 + ti * 5, z / 210) * (t.rg || [70, 95, 170][ti]);
  if (t.mesa) {
    const q = vn(x / 95 + 40, z / 95 + 7);
    h += sst(30, 60, d) * (sst(0.47, 0.54, q) * 24 + sst(0.63, 0.69, q) * 22);
  }
  if (t.sea) h = mix(h, -22, sst(52, 120, -z + vn(x / 40, 3) * 22));
  return [h, d];
};
const cvs = (w, h, f) => {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  f(c.getContext("2d"), w, h);
  return c;
};
const tex = (c, rx, ry) => {
  const x = new THREE.CanvasTexture(c);
  x.encoding = THREE.sRGBEncoding;
  if (rx != null) {
    x.wrapS = x.wrapT = THREE.RepeatWrapping;
    x.repeat.set(rx || 1, ry || 1);
  }
  x.anisotropy = 4;
  return x;
};
const grain = (g, w, h, a, sz = 1) => {
  const d = g.getImageData(0, 0, w, h), p = d.data;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const q = (y * w + x) * 4, n = (Math.random() - 0.5) * a + (fbm(x / w * 14 * sz, Math.abs(y / h * 2 - 1) * 7 * sz, 3) - 0.44) * a * 1.2;
    p[q] += n;
    p[q + 1] += n;
    p[q + 2] += n;
  }
  g.putImageData(d, 0, 0);
};
const roadTex = (ti) => cvs(512, 512, (g, w, h) => {
  g.fillStyle = ["#56555a", "#454248", "#5b626c", "#3a3a48", "#7d6858"][ti];
  g.fillRect(0, 0, w, h);
  for (const x of [0.2, 0.36, 0.64, 0.8]) {
    const l = g.createLinearGradient((x - 0.07) * w, 0, (x + 0.07) * w, 0);
    l.addColorStop(0, "rgba(15,15,20,0)");
    l.addColorStop(0.5, "rgba(15,15,20,.26)");
    l.addColorStop(1, "rgba(15,15,20,0)");
    g.fillStyle = l;
    g.fillRect(0, 0, w, h);
  }
  grain(g, w, h, 24);
  g.strokeStyle = "rgba(20,20,24,.35)";
  g.lineWidth = 1.4;
  for (let i = 0; i < 3; i++) {
    let x = Math.random() * w, y = 0;
    g.beginPath();
    g.moveTo(x, y);
    while (y < h) {
      x += (Math.random() - 0.5) * 22;
      y += 14;
      g.lineTo(x, y);
    }
    g.stroke();
  }
  g.fillStyle = "rgba(238,236,226,.88)";
  g.fillRect(w * 0.035, 0, 8, h);
  g.fillRect(w * 0.965 - 8, 0, 8, h);
  g.fillRect(w / 2 - 4, 0, 8, h * 0.46);
  const ed = [, , "240,246,255", , "206,138,88"][ti];
  if (ed) {
    for (let i = 0; i < 1500; i++) {
      const s = Math.random() < 0.5, x = s ? Math.random() ** 2 * w * 0.13 : w - Math.random() ** 2 * w * 0.13;
      g.fillStyle = `rgba(${ed},${Math.random() * 0.6})`;
      g.fillRect(x, Math.random() * h, 3 + Math.random() * 7, 2 + Math.random() * 4);
    }
  }
});
const leafy = (pal, trunk) => cvs(256, 256, (g, w) => {
  const R = rng(pal.length * 7 + trunk.length);
  g.strokeStyle = trunk;
  g.lineCap = "round";
  g.lineWidth = 13;
  g.beginPath();
  g.moveTo(128, 256);
  g.lineTo(126, 130);
  g.stroke();
  g.lineWidth = 6;
  for (const [x, y] of [[75, 110], [180, 105], [128, 70]]) {
    g.beginPath();
    g.moveTo(127, 175);
    g.lineTo(x, y);
    g.stroke();
  }
  const C = [[128, 62, 50], [80, 98, 46], [176, 96, 46], [128, 112, 54], [96, 60, 36], [164, 58, 36], [60, 128, 28], [198, 126, 28]];
  for (let i = 0; i < 2600; i++) {
    const c = C[Math.floor(R() * C.length)], a = R() * 2 * PI, r = Math.sqrt(R()) * c[2], x = c[0] + Math.cos(a) * r, y = c[1] + Math.sin(a) * r * 0.86, l = clamp(0.5 - (x - 128) / 260 - (y - 95) / 150 - (y - c[1]) / (c[2] * 3.4) + (R() - 0.5) * 0.34, 0, 0.999);
    g.fillStyle = pal[Math.floor(l * pal.length)];
    g.beginPath();
    g.ellipse(x, y, 3 + R() * 3, 2 + R() * 2, R() * 3, 0, 7);
    g.fill();
  }
});
const pine = (snow) => cvs(256, 512, (g, w, h) => {
  const R = rng(5);
  g.fillStyle = "#3a2a20";
  g.fillRect(121, 420, 14, 92);
  for (let i = 0; i < 3600; i++) {
    const f = Math.pow(i / 3600, 0.8), y = 14 + f * 440, hw = 6 + f * 104 * (0.72 + 0.28 * (f * 9 % 1)), x = 128 + (R() * 2 - 1) * hw, s = 5 + f * 12, l = clamp(0.55 - (x - 128) / 230 + (R() - 0.5) * 0.5 - f * 9 % 1 * 0.25, 0, 1);
    g.strokeStyle = snow && R() < l * 0.75 && f * 9 % 1 > 0.35 ? `rgb(${215 + l * 40},${226 + l * 29},${240 + l * 15})` : `rgb(${18 + l * 34},${44 + l * 50},${36 + l * 26})`;
    g.lineWidth = 2.6;
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x + (x - 128) * 0.09 + (R() - 0.5) * 3, y + s);
    g.stroke();
  }
});
const palm = () => cvs(256, 512, (g) => {
  const R = rng(3);
  for (let y = 512; y > 120; y -= 7) {
    const f = (512 - y) / 392;
    g.fillStyle = (y / 7 | 0) % 2 ? "#7d6548" : "#95795a";
    g.fillRect(118 + Math.sin(f * 1.4) * 22 - 9 + f * 3, y - 7, 18 - f * 6, 8);
  }
  const cx = 140, cy = 122;
  for (let k = 0; k < 17; k++) {
    const a = -PI + 0.12 + k * (PI * 2 - 0.4) / 17 * 0.62 + R() * 0.2, l = 92 + R() * 34;
    for (let u = 0; u < 1; u += 0.022) {
      const x = cx + Math.cos(a) * l * u, y = cy + Math.sin(a) * l * u * 0.75 + u * u * 88;
      for (const s of [-1, 1]) {
        const ln = (1 - Math.abs(u - 0.4)) * 24;
        g.strokeStyle = `rgb(${60 + R() * 50 + k % 3 * 12},${92 + R() * 52},${36 + R() * 16})`;
        g.lineWidth = 2.4;
        g.beginPath();
        g.moveTo(x, y);
        g.lineTo(x + Math.cos(a + s * 1.1) * ln * 0.7, y + Math.sin(a + s * 1.1) * ln * 0.5 + 9);
        g.stroke();
      }
    }
  }
});
const tuft = (cols) => cvs(128, 64, (g, w, h) => {
  const R = rng(8);
  for (let i = 0; i < 120; i++) {
    const x = 6 + R() * 116, l = 14 + R() * 44;
    g.strokeStyle = cols[Math.floor(R() * cols.length)];
    g.lineWidth = 1.8;
    g.beginPath();
    g.moveTo(x, h);
    g.quadraticCurveTo(x + (R() - 0.5) * 6, h - l * 0.6, x + (R() - 0.5) * 22, h - l);
    g.stroke();
  }
});
const cactus = () => cvs(128, 256, (g) => {
  const seg = (x, y0, y1, w) => {
    const l = g.createLinearGradient(x - w, 0, x + w, 0);
    l.addColorStop(0, "#7ea35a");
    l.addColorStop(0.45, "#557a3c");
    l.addColorStop(1, "#2c4424");
    g.strokeStyle = l;
    g.lineWidth = w * 2;
    g.lineCap = "round";
    g.beginPath();
    g.moveTo(x, y0);
    g.lineTo(x, y1);
    g.stroke();
    g.strokeStyle = "rgba(20,36,14,.4)";
    g.lineWidth = 1.6;
    for (let k = -2; k < 3; k++) {
      g.beginPath();
      g.moveTo(x + k * w * 0.38, y0);
      g.lineTo(x + k * w * 0.38, y1);
      g.stroke();
    }
  };
  const arm = (x, y, top, w) => {
    g.strokeStyle = "#4a6c34";
    g.lineWidth = w * 2;
    g.lineCap = "round";
    g.beginPath();
    g.moveTo(64, y);
    g.lineTo(x, y);
    g.stroke();
    seg(x, y, top, w);
  };
  arm(26, 150, 96, 9);
  arm(102, 124, 62, 9);
  seg(64, 262, 30, 15);
});
const winTex = (k) => cvs(128, 256, (g, w, h) => {
  const R = rng(k * 31 + 4);
  g.fillStyle = ["#141626", "#1a1424", "#10202c"][k];
  g.fillRect(0, 0, w, h);
  const C = [["#ffd58a", "#ffe9bd", "#ffb765"], ["#ff9fe0", "#ffd58a", "#b9a2ff"], ["#8fe8ff", "#e2f6ff", "#ffd58a"]][k];
  for (let y = 8; y < h - 8; y += 16) for (let x = 10; x < w - 10; x += 14) {
    const a = R();
    g.fillStyle = a < 0.46 ? "rgba(70,80,120,.35)" : C[Math.floor(R() * 3)];
    g.globalAlpha = a < 0.46 ? 1 : 0.45 + R() * 0.55;
    g.fillRect(x, y, 9, 10);
  }
  g.globalAlpha = 1;
});
const signTex = (txt, c, b) => cvs(256, 96, (g, w, h) => {
  g.fillStyle = b;
  g.fillRect(0, 0, w, h);
  g.strokeStyle = c;
  g.lineWidth = 7;
  g.shadowColor = c;
  g.shadowBlur = 16;
  g.strokeRect(10, 10, w - 20, h - 20);
  g.fillStyle = c;
  g.font = 'italic 800 52px Archivo,"Arial Black",sans-serif';
  g.textAlign = "center";
  g.fillText(txt, w / 2, 66, w - 44);
});
const skyTex = (t) => cvs(1024, 512, (g, w, h) => {
  const d = g.createImageData(w, h), p = d.data, Z = new THREE.Color(t.zen), H = new THREE.Color(t.hor), S = new THREE.Vector3(...t.sun).normalize(), sc = new THREE.Color(t.sc);
  for (let y = 0; y < h; y++) {
    const el = PI / 2 - y / h * PI, sy = Math.sin(el), ce = Math.cos(el);
    for (let x = 0; x < w; x++) {
      const q = (y * w + x) * 4;
      if (sy < -0.12) {
        p[q] = H.r * 255;
        p[q + 1] = H.g * 255;
        p[q + 2] = H.b * 255;
        p[q + 3] = 255;
        continue;
      }
      const a = x / w * 2 * PI, X = -Math.cos(a) * ce, Zz = Math.sin(a) * ce, m = Math.pow(clamp(sy, 0, 1), 0.52);
      let r = mix(H.r, Z.r, m) * 255, gg = mix(H.g, Z.g, m) * 255, b = mix(H.b, Z.b, m) * 255;
      const ds = clamp(X * S.x + sy * S.y + Zz * S.z, 0, 1), gl = (Math.pow(ds, 8) * 0.42 + Math.pow(ds, 60) * 0.5) * (t.glow || 1);
      r += sc.r * 255 * gl;
      gg += sc.g * 240 * gl;
      b += sc.b * 215 * gl;
      if (sy > 0.015) {
        const px = X / (sy + 0.12) * 1.5, pz = Zz / (sy + 0.12) * 1.5, c = sst(1 - t.cloud, 1 - t.cloud + 0.26, fbm(px + 4, pz + 7, 5)) * sst(0.015, 0.16, sy);
        if (c > 0) {
          const s = clamp(0.92 + (fbm(px + 4.2, pz + 7.2, 3) - 0.42) * -0.9 + ds * 0.2, 0.74, 1.12);
          r = mix(r, t.ccol[0] * s, c * 0.88);
          gg = mix(gg, t.ccol[1] * s, c * 0.88);
          b = mix(b, t.ccol[2] * s, c * 0.88);
        }
      }
      if (ds > 0.9993) {
        r = gg = 255;
        b = 240;
      }
      p[q] = r;
      p[q + 1] = gg;
      p[q + 2] = b;
      p[q + 3] = 255;
    }
  }
  g.putImageData(d, 0, 0);
  if (t.city) {
    const R = rng(9);
    for (let i = 0; i < 620; i++) {
      g.fillStyle = `rgba(${215 + R() * 40},${220 + R() * 35},255,${0.25 + R() * 0.7})`;
      const z = R() < 0.12 ? 2 : 1;
      g.fillRect(R() * w, Math.pow(R(), 0.8) * h * 0.44, z, z);
    }
  }
});
const crowdTex = () => cvs(512, 128, (g, w, h) => {
  g.fillStyle = "#2b2d35";
  g.fillRect(0, 0, w, h);
  const P = ["#d9452f", "#f3f1ea", "#2f6fb5", "#f2b632", "#2f8f5b", "#8a4fa0", "#222", "#c9c4b8"];
  for (let r = 0; r < 7; r++) for (let i = 0; i < 64; i++) {
    if (Math.random() < 0.12) continue;
    const x = i * 8 + r % 2 * 4, y = r * 18 + 4;
    g.fillStyle = P[Math.random() * 8 | 0];
    g.fillRect(x, y + 6, 7, 11);
    g.fillStyle = ["#e8b995", "#8d5a3b", "#c98d66", "#f0cfae"][Math.random() * 4 | 0];
    g.beginPath();
    g.arc(x + 3.5, y + 4, 2.9, 0, 7);
    g.fill();
  }
});
const geo = (P, U, C) => {
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3));
  if (U) g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2));
  if (C) g.setAttribute("color", new THREE.Float32BufferAttribute(C, 3));
  return g;
};
const merge = (l) => {
  const P = [], N = [], C = [];
  for (let [g, c, m] of l) {
    g = g.index ? g.toNonIndexed() : g.clone();
    if (m) g.applyMatrix4(m);
    if (!g.attributes.normal) g.computeVertexNormals();
    const k = lc(c);
    P.push(...g.attributes.position.array);
    N.push(...g.attributes.normal.array);
    for (let i = 0; i < g.attributes.position.count; i++) C.push(k.r, k.g, k.b);
  }
  const o = geo(P, null, C);
  o.setAttribute("normal", new THREE.Float32BufferAttribute(N, 3));
  return o;
};
const MX = (x, y, z, sx = 1, sy = 1, sz = 1, rx = 0, ry = 0, rz = 0) => new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(sx, sy, sz));
const loft = (st, a0, a1, pw, n = 26, m = 18) => {
  const at4 = (q) => {
    const f = q * (st.length - 1), i = Math.min(st.length - 2, Math.floor(f)), u = f - i, g2 = (k) => st[clamp(k, 0, st.length - 1)];
    return [0, 1, 2, 3].map((c) => {
      const a = g2(i - 1)[c], b = g2(i)[c], d = g2(i + 1)[c], e = g2(i + 2)[c];
      return 0.5 * (2 * b + (d - a) * u + (2 * a - 5 * b + 4 * d - e) * u * u + (3 * b - a - 3 * d + e) * u * u * u);
    });
  };
  const P = [], I = [];
  for (let i = 0; i <= n; i++) {
    const [z, w, b, t] = at4(i / n);
    for (let j = 0; j <= m; j++) {
      const a = a0 + (a1 - a0) * j / m, c = Math.cos(a), s = Math.sin(a);
      P.push(Math.sign(c) * Math.pow(Math.abs(c), pw) * w, b + (t - b) * Math.pow(Math.abs(s), pw), z);
    }
  }
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) {
    const a = i * (m + 1) + j, b = a + m + 1;
    I.push(a, a + 1, b, a + 1, b + 1, b);
  }
  if (a1 - a0 > 3) for (const e of [0, n]) {
    const c = P.length / 3, q = e * (m + 1), s = st[e ? st.length - 1 : 0];
    P.push(0, (s[2] + s[3]) / 2, s[0]);
    for (let j = 0; j < m; j++) e ? I.push(c, q + j, q + j + 1) : I.push(c, q + j + 1, q + j);
  }
  const g = geo(P);
  g.setIndex(I);
  g.computeVertexNormals();
  return g;
};
const CAR = (() => {
  const B = new THREE.BoxGeometry(1, 1, 1), Y = new THREE.CylinderGeometry(1, 1, 1, 22).rotateZ(PI / 2), S = new THREE.SphereGeometry(1, 12, 8);
  const cab = [[-1.95, 0.5, 0.9, 0.95], [-1.45, 0.66, 0.86, 1.13], [-0.75, 0.71, 0.84, 1.3], [-0.1, 0.71, 0.84, 1.31], [0.45, 0.7, 0.82, 1.14], [1.02, 0.66, 0.76, 0.84]], roof = cab.slice(1, 4).map((s) => [s[0], s[1] + 0.012, s[2], s[3] + 0.014]);
  const paint = merge([[loft([[-2.24, 0.74, 0.5, 0.86], [-2.16, 0.88, 0.4, 0.98], [-1.75, 0.975, 0.3, 1], [-1.2, 0.985, 0.24, 0.98], [-0.5, 0.945, 0.22, 0.9], [0.3, 0.94, 0.22, 0.87], [1, 0.965, 0.22, 0.86], [1.55, 0.965, 0.23, 0.78], [1.98, 0.9, 0.25, 0.63], [2.24, 0.72, 0.28, 0.47]], 0, PI, 0.42), "#fff"], [loft(roof, PI * 0.24, PI * 0.76, 0.55, 10, 10), "#fff"], [B, "#fff", MX(-1.03, 0.98, 0.42, 0.2, 0.12, 0.16)], [B, "#fff", MX(1.03, 0.98, 0.42, 0.2, 0.12, 0.16)], [loft([[-2.36, 0.86, 1.16, 1.17], [-2.2, 0.88, 1.17, 1.21], [-1.98, 0.88, 1.17, 1.19]], 0, PI, 0.3, 4, 8), "#fff"]]);
  const D = [[loft(cab, 0, PI, 0.62, 16, 14), "#07090d"], [B, "#0b0b0d", MX(0, 0.24, 0, 1.86, 0.14, 3.9)], [B, "#0b0b0d", MX(0, 0.2, 2.12, 1.62, 0.06, 0.42)], [B, "#101013", MX(0, 0.38, -2.17, 1.4, 0.24, 0.2)], [B, "#101013", MX(0, 0.38, 2.17, 1, 0.13, 0.16)], [B, "#0b0b0d", MX(-0.62, 1.07, -2.14, 0.06, 0.22, 0.16)], [B, "#0b0b0d", MX(0.62, 1.07, -2.14, 0.06, 0.22, 0.16)]];
  for (const x of [-1, 1]) {
    for (const z of [-1.38, 1.36]) D.push([Y, "#050506", MX(x * 0.868, 0.39, z, 0.2, 0.425, 0.425)]);
    D.push([Y, "#8a8d92", MX(x * 0.42, 0.34, -2.24, 0.09, 0.065, 0.065, 0, PI / 2)], [B, "#0b0b0d", MX(x * 0.965, 0.62, -0.72, 0.05, 0.16, 0.5, 0, 0, 0)]);
  }
  const lights = merge([-1, 1].flatMap((x) => [[S, "#fffbe8", MX(x * 0.62, 0.61, 2, 0.2, 0.045, 0.16, 0.28, x * 0.35)], [B, "#ff1a12", MX(x * 0.42, 0.8, -2.225, 0.78, 0.045, 0.05, 0, x * -0.1)]]));
  const W2 = [[Y, "#0c0c0e", MX(0, 0, 0, 0.27, 0.375, 0.375)], [Y, "#1c1d20", MX(0.03, 0, 0, 0.24, 0.27, 0.27)]];
  for (let i = 0; i < 5; i++) {
    const a = i * PI * 0.4;
    W2.push([B, "#b9bdc4", MX(0.14, Math.sin(a) * 0.13, Math.cos(a) * 0.13, 0.05, 0.06, 0.27, -a)]);
  }
  W2.push([Y, "#c9ccd2", MX(0.15, 0, 0, 0.05, 0.055, 0.055)]);
  return { paint, dark: merge(D), lights, wheel: merge(W2) };
})();
function makeWorld(ti, ren, ncar, q) {
  const low = q == 0, best = q == 2;
  const t = TR[ti], R = rng(ti * 99 + 7), sc = new THREE.Scene(), own = [];
  const keep = (x) => (own.push(x), x), add = (g, m) => {
    const o = new THREE.Mesh(g, m);
    o.matrixAutoUpdate = false;
    sc.add(o);
    return o;
  };
  const sd = new THREE.Vector3(...t.sun).normalize(), SKY = 1.25, hz = lc(t.hor).multiplyScalar(SKY);
  const st = keep(tex(skyTex(t)));
  const sky = new THREE.Mesh(new THREE.SphereGeometry(1400, 40, 24), new THREE.MeshBasicMaterial({ map: st, side: THREE.BackSide, fog: false, color: new THREE.Color(SKY, SKY, SKY) }));
  sky.geometry.scale(-1, 1, 1);
  sky.material.side = THREE.FrontSide;
  sc.add(sky);
  sc.fog = new THREE.Fog(hz, 130, 980);
  {
    const es = new THREE.Scene();
    es.add(new THREE.Mesh(sky.geometry, new THREE.MeshBasicMaterial({ map: st, color: new THREE.Color(1.5, 1.5, 1.5) })));
    const gr = new THREE.Mesh(new THREE.CircleGeometry(1300, 24).rotateX(-PI / 2), new THREE.MeshBasicMaterial({ color: lc(t.grass[0]).multiplyScalar(0.5) }));
    gr.position.y = -20;
    es.add(gr);
    const sb = new THREE.Mesh(new THREE.SphereGeometry(70, 12, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(9, 8, 6.5) }));
    sb.position.copy(sd).multiplyScalar(900);
    es.add(sb);
    const pm = new THREE.PMREMGenerator(ren);
    t.env = keep(pm.fromScene(es, 0.02, 1, 3e3)).texture;
    pm.dispose();
  }
  sc.add(new THREE.HemisphereLight(lc(t.hemi[0]), lc(t.hemi[1]), t.hemi[2]));
  const sun = new THREE.DirectionalLight(lc(t.sc), t.si);
  sun.position.copy(sd).multiplyScalar(100);
  sc.add(sun);
  {
    const nx = best ? 150 : 112, nz = best ? 140 : 104, x0 = t.mid[0] - 560, z0 = t.mid[1] - 540, sx = 1120 / nx, sz = 1080 / nz, P = [], U = [], C = [], I = [], H = [];
    const ga = lc(t.grass[0]), gb = lc(t.grass[1]), rk = lc(t.rock), pk2 = lc(t.peak), sand = lc(13481098), band = lc(15117948), c = new THREE.Color();
    for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) {
      const x = x0 + i * sx, z = z0 + j * sz, [h, d] = ground(ti, x, z);
      H.push(h);
      P.push(x, h, z);
      U.push(x / 9, z / 9);
    }
    for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) {
      const q2 = j * (nx + 1) + i, e = H[q2 + (i < nx ? 1 : -1)], f = H[q2 + (j < nz ? nx + 1 : -nx - 1)], sl = Math.hypot((e - H[q2]) / sx, (f - H[q2]) / sz), x = P[q2 * 3], z = P[q2 * 3 + 2], y = H[q2];
      c.copy(ga).lerp(gb, clamp(fbm(x / 28, z / 28) * 1.7 - 0.35, 0, 1));
      c.lerp(rk, sst(0.42, 0.85, sl));
      c.lerp(pk2, sst(ti == 2 ? 25 : 55, ti == 2 ? 60 : 95, y) * (1 - sst(0.9, 1.5, sl) * 0.7));
      if (t.mesa && y > 5) {
        c.lerp(band, (0.5 + 0.5 * Math.sin(y * 0.62 + fbm(x / 40, z / 40) * 3)) * 0.55 * sst(5, 12, y));
      }
      if (ti == 0) c.lerp(sand, 1 - sst(-3.5, -0.6, y));
      const s = 0.78 + fbm(x / 11, z / 11, 3) * 0.5;
      C.push(c.r * s, c.g * s, c.b * s);
    }
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
      const a = j * (nx + 1) + i, b = a + nx + 1;
      I.push(a, b, a + 1, a + 1, b, b + 1);
    }
    const g = geo(P, U, C);
    g.setIndex(I);
    g.computeVertexNormals();
    const gt = keep(tex(cvs(256, 256, (g2, w, h) => {
      g2.fillStyle = "#d2d2d2";
      g2.fillRect(0, 0, w, h);
      if (ti < 2) for (let i = 0; i < 5200; i++) {
        const v = 140 + Math.random() * 115 | 0;
        g2.strokeStyle = `rgba(${v},${v},${v * 0.92 | 0},.5)`;
        const x = Math.random() * w, y = Math.random() * h;
        g2.beginPath();
        g2.moveTo(x, y);
        g2.lineTo(x + (Math.random() - 0.5) * 5, y - 3 - Math.random() * 6);
        g2.stroke();
      }
      grain(g2, w, h, ti == 2 ? 14 : 26);
    }), 1, 1));
    add(g, new THREE.MeshLambertMaterial({ map: gt, vertexColors: true }));
  }
  if (t.sea) {
    const nt = keep(cvs(256, 256, (g, w2, h) => {
      const d = g.createImageData(w2, h), H = (x, y) => {
        const u = x / w2 * 2 * PI, v = y / h * 2 * PI;
        return Math.sin(u * 3 + Math.sin(v * 2)) * 0.5 + Math.sin(v * 5 + Math.sin(u * 3) * 1.3) * 0.5 + Math.sin(u * 7 + v * 4) * 0.3 + Math.sin(v * 11 - u * 6) * 0.2;
      };
      for (let y = 0; y < h; y++) for (let x = 0; x < w2; x++) {
        const q2 = (y * w2 + x) * 4, a = H(x + 1, y) - H(x - 1, y), b = H(x, y + 1) - H(x, y - 1);
        d.data[q2] = 128 + a * 230;
        d.data[q2 + 1] = 128 + b * 230;
        d.data[q2 + 2] = 235;
        d.data[q2 + 3] = 255;
      }
      g.putImageData(d, 0, 0);
    }));
    const n = keep(new THREE.CanvasTexture(nt));
    n.wrapS = n.wrapT = THREE.RepeatWrapping;
    n.repeat.set(110, 110);
    const w = add(new THREE.PlaneGeometry(2600, 2600).rotateX(-PI / 2).translate(0, -4.6, 0), new THREE[best ? "MeshStandardMaterial" : "MeshPhongMaterial"](!best ? { color: lc(ti ? 1186376 : 1924986), specular: lc(ti ? 11559120 : 13217930), shininess: 60, normalMap: n, normalScale: new THREE.Vector2(0.4, 0.4) } : { color: lc(ti ? 725558 : 1002083), roughness: 0.16, metalness: 0.1, envMap: t.env, envMapIntensity: 0.9, normalMap: n, normalScale: new THREE.Vector2(0.45, 0.45) }));
    sc.userData.sea = n;
  }
  const rib = (l0, y0, l1, y1, vs2, mat, f, u0 = 0, u1 = 1) => {
    const P = [], U = [], N = [];
    for (let i = 0; i < t.N; i++) {
      if (f && !f(i)) continue;
      const j = (i + 1) % t.N, v = (n, l, y) => {
        const p = t.pt[n], g2 = t.tan[n];
        return [p.x - g2.z * l, p.y + y, p.z + g2.x * l];
      }, a = v(i, l0, y0), b = v(i, l1, y1), c = v(j, l0, y0), d = v(j, l1, y1), s02 = i * t.ds / vs2, s1 = (i + 1) * t.ds / vs2;
      P.push(...a, ...b, ...c, ...b, ...d, ...c);
      U.push(u0, s02, u1, s02, u0, s1, u1, s02, u1, s1, u0, s1);
    }
    if (!P.length) return;
    const g = geo(P, U);
    g.computeVertexNormals();
    return add(g, mat);
  };
  const vs = t.L / Math.round(t.L / 16);
  const rm = !best ? new THREE.MeshPhongMaterial({ map: keep(tex(roadTex(ti), 1, 1)), shininess: ti == 1 ? 46 : t.city ? 40 : 18, specular: lc([2762274, 9067066, 5923952, 6967456, 2760728][ti]), side: THREE.FrontSide }) : new THREE.MeshStandardMaterial({ map: keep(tex(roadTex(ti), 1, 1)), roughness: t.rough, metalness: 0, envMap: t.env, envMapIntensity: ti == 1 || t.city ? 0.75 : 0.5 });
  rib(-W, 0.05, W, 0.05, vs, rm);
  const gv = new THREE.MeshLambertMaterial({ map: keep(tex(cvs(128, 128, (g, w, h) => {
    g.fillStyle = ["#9a8260", "#6f5a41", "#dfe8f3", "#434760", "#c27c4e"][ti];
    g.fillRect(0, 0, w, h);
    grain(g, w, h, 46, 2);
  }), 1, 1)), side: THREE.DoubleSide });
  rib(-W - 4.6, -0.3, -W, 0.03, 4, gv);
  rib(W, 0.03, W + 4.6, -0.3, 4, gv);
  rib(-W - 10, -1.6, -W - 4.6, -0.3, 4, gv);
  rib(W + 4.6, -0.3, W + 10, -1.6, 4, gv);
  const kb = new THREE.MeshLambertMaterial({ map: keep(tex(cvs(8, 64, (g) => {
    g.fillStyle = "#c8281e";
    g.fillRect(0, 0, 8, 32);
    g.fillStyle = "#efece4";
    g.fillRect(0, 32, 8, 32);
  }), 1, 1)), side: THREE.DoubleSide }), kf = (i) => Math.abs(t.k[i]) > 0.011;
  rib(-W - 1, 0.1, -W + 0.15, 0.07, 3, kb, kf);
  rib(W - 0.15, 0.07, W + 1, 0.1, 3, kb, kf);
  const steel = new THREE.MeshLambertMaterial({ color: lc(11449531), side: THREE.DoubleSide }), out = (s) => (i) => {
    for (let j = -5; j < 6; j++) {
      const k = t.k[(i + j + t.N) % t.N];
      if (k * s > 7e-3) return true;
    }
    return false;
  }, posts = [];
  for (const s of [-1, 1]) {
    const f = out(s), l = s * (EDGE + 0.7);
    rib(l, 0.42, l + s * 0.05, 0.62, 4, steel, f);
    rib(l + s * 0.05, 0.62, l, 0.86, 4, steel, f);
    for (let i = 0; i < t.N; i++) if (f(i)) {
      const p = t.pt[i], g = t.tan[i];
      posts.push([p.x - g.z * (l + s * 0.12), p.y + 0.25, p.z + g.x * (l + s * 0.12), g.h]);
    }
  }
  const dm = new THREE.Object3D(), inst = (g, m, l, f) => {
    if (!l.length) return;
    const o = new THREE.InstancedMesh(g, m, l.length);
    l.forEach((p, i) => {
      dm.rotation.set(0, 0, 0);
      dm.scale.set(1, 1, 1);
      f(dm, p, i);
      dm.updateMatrix();
      o.setMatrixAt(i, dm.matrix);
    });
    o.frustumCulled = false;
    sc.add(o);
    return o;
  }, lam = (c, x) => new THREE.MeshLambertMaterial({ color: lc(c), ...x }), box = new THREE.BoxGeometry(1, 1, 1);
  inst(box, lam(7370108), posts, (o, p) => {
    o.position.set(p[0], p[1], p[2]);
    o.rotation.y = p[3];
    o.scale.set(0.1, 1.2, 0.12);
  });
  const cb = [];
  for (let i = 0; i < t.N; i += 4) if (Math.abs(t.k[i]) > 0.02) {
    const s = Math.sign(t.k[i]), p = t.pt[i], g = t.tan[i], l = s * (EDGE + 2);
    cb.push([p.x - g.z * l, p.y + 1.1, p.z + g.x * l, g.h, s]);
  }
  for (const s of [-1, 1]) inst(new THREE.PlaneGeometry(2.4, 1.2), new THREE.MeshLambertMaterial({ map: keep(tex(cvs(128, 64, (g) => {
    g.fillStyle = "#c8281e";
    g.fillRect(0, 0, 128, 64);
    g.strokeStyle = "#fff";
    g.lineWidth = 13;
    for (const x of [18, 58, 98]) {
      g.beginPath();
      if (s > 0) {
        g.moveTo(x + 16, 8);
        g.lineTo(x - 4, 32);
        g.lineTo(x + 16, 56);
      } else {
        g.moveTo(x - 6, 8);
        g.lineTo(x + 14, 32);
        g.lineTo(x - 6, 56);
      }
      g.stroke();
    }
  }))), side: THREE.DoubleSide }), cb.filter((c) => c[4] == s), (o, p) => {
    o.position.set(p[0], p[1], p[2]);
    o.rotation.y = p[3] + PI;
  });
  const s0 = at(t, 0), side = (s, l, y = 0) => {
    const a = at(t, s);
    return [a.x - Math.cos(a.h) * l, a.y + y, a.z + Math.sin(a.h) * l, a.h];
  }, G = new THREE.Group();
  G.position.set(s0.x, s0.y, s0.z);
  G.rotation.y = s0.h;
  const ck = keep(tex(cvs(256, 32, (g) => {
    for (let x = 0; x < 16; x++) for (let y = 0; y < 2; y++) {
      g.fillStyle = (x + y) % 2 ? "#16161a" : "#f2f0ea";
      g.fillRect(x * 16, y * 16, 16, 16);
    }
  })));
  const ln = new THREE.Mesh(new THREE.PlaneGeometry(W * 2, 2.2).rotateX(-PI / 2), new THREE.MeshLambertMaterial({ map: ck }));
  ln.position.y = 0.085;
  const bt = keep(tex(cvs(1024, 128, (g) => {
    g.fillStyle = "#101218";
    g.fillRect(0, 0, 1024, 128);
    g.fillStyle = "#f04a23";
    g.fillRect(0, 112, 1024, 16);
    g.fillStyle = "#fff";
    g.font = 'italic 800 84px Archivo,"Arial Black",sans-serif';
    g.textAlign = "center";
    g.fillText("SOFA GRAND PRIX", 512, 88, 960);
  })));
  const bn = new THREE.Mesh(new THREE.PlaneGeometry(24, 3), new THREE.MeshBasicMaterial({ map: bt }));
  bn.rotation.y = PI;
  bn.position.set(0, 8.2, -0.6);
  const b2 = bn.clone();
  b2.rotation.y = 0;
  b2.position.z = 0.6;
  G.add(ln, bn, b2);
  const bar = (x, y, z, a, b, c, co = 3159100) => {
    const m = new THREE.Mesh(box, lam(co));
    m.position.set(x, y, z);
    m.scale.set(a, b, c);
    G.add(m);
  };
  bar(0, 8.2, 0, 25, 3.2, 1.1);
  for (const x of [-12.6, 12.6]) {
    bar(x, 4.2, 0, 1, 9.6, 1.2);
  }
  sc.add(G);
  const ct = keep(tex(crowdTex(), 3, 1));
  for (const s of [-62, -24, 34]) {
    const l = s > 0 ? -24 : 24, p = side(s, l), g = new THREE.Group();
    g.position.set(p[0], p[1] - 1, p[2]);
    g.rotation.y = p[3] + (l > 0 ? -PI / 2 : PI / 2) + PI;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(32, 8), new THREE.MeshLambertMaterial({ map: ct }));
    m.rotation.x = -0.75;
    m.position.set(0, 4, -1);
    const rf = new THREE.Mesh(box, lam(15328990));
    rf.scale.set(34, 0.25, 8);
    rf.position.set(0, 9.6, -2.5);
    g.add(m, rf);
    for (const x of [-16, 0, 16]) {
      const q2 = new THREE.Mesh(box, lam(5922922));
      q2.scale.set(0.3, 10, 0.3);
      q2.position.set(x, 4.8, -5.5);
      g.add(q2);
    }
    const bk = new THREE.Mesh(box, lam(9147036));
    bk.scale.set(33, 7, 0.4);
    bk.position.set(0, 2.8, -4.6);
    g.add(bk);
    sc.add(g);
  }
  const fl = [];
  for (let s = -100; s < 90; s += 12) for (const l of [-14.6, 14.6]) fl.push([...side(s, l), fl.length]);
  inst(box, lam(14014684), fl, (o, p) => {
    o.position.set(p[0], p[1] + 2, p[2]);
    o.scale.set(0.07, 5.6, 0.07);
  });
  const fg = geo([0, 0, 0, 1.1, 0.3, 0, 0, 3.6, 0, 1.1, 0.3, 0, 1.25, 2.6, 0, 0, 3.6, 0, 1.25, 2.6, 0, 0.8, 3.5, 0, 0, 3.6, 0]);
  fg.computeVertexNormals();
  const fi = inst(fg, new THREE.MeshLambertMaterial({ side: THREE.DoubleSide, color: 16777215 }), fl, (o, p) => {
    o.position.set(p[0], p[1] + 1.2, p[2]);
    o.rotation.y = p[3] + 0.4;
  });
  fl.forEach((p, i) => fi.setColorAt(i, lc([15747619, 1614025, 16233772, 15262938][i % 4])));
  const bill = (m) => {
    m.onBeforeCompile = (s) => {
      s.vertexShader = s.vertexShader.replace("#include <project_vertex>", `vec3 bc=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz;float bs=length(instanceMatrix[0].xyz),bt=length(instanceMatrix[1].xyz);vec2 br=normalize(vec2(viewMatrix[0][0],viewMatrix[2][0]));vec4 mvPosition=viewMatrix*vec4(bc+vec3(br.x,0.,br.y)*transformed.x*bs+vec3(0.,1.,0.)*transformed.y*bt,1.);gl_Position=projectionMatrix*mvPosition;`);
    };
    return m;
  };
  const cross = (w, h) => {
    const P = [], U = [], N = [];
    for (const a of [0]) {
      const c = Math.cos(a) * w / 2, s = Math.sin(a) * w / 2;
      P.push(-c, 0, -s, c, 0, s, c, h, s, -c, 0, -s, c, h, s, -c, h, -s);
      U.push(0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1);
      for (let i = 0; i < 6; i++) N.push(0, 1, 0);
    }
    const g = geo(P, U);
    g.setAttribute("normal", new THREE.Float32BufferAttribute(N, 3));
    return g;
  };
  const kinds = [[[palm(), 5.5, 11], [leafy(["#2a3a18", "#3f5522", "#56702c", "#748a3a", "#94a04c"], "#5a4634"), 9, 9]], [[leafy(["#5a1f12", "#8a2f16", "#b5481c", "#d66a24", "#eb9234"], "#3a2a22"), 10, 10], [leafy(["#6a4a14", "#94691a", "#bd8a22", "#dba932", "#efc650"], "#40302a!"), 9, 9], [pine(0), 6, 12]], [[pine(1), 6.4, 13], [pine(1), 4.4, 8.5]], [[palm(), 5, 10]], [[cactus(), 3.1, 6.2], [cactus(), 2, 3.6], [tuft(["#9a7a44", "#c09a58", "#6e5a34", "#d8b878"]), 4.2, 2.1]]][ti];
  const sp = kinds.map(() => []), rocks = [], tw = t.city ? 90 : low ? 260 : best ? 620 : 480;
  for (let q2 = 0; q2 < 5200; q2++) {
    const i = Math.floor(R() * t.N), p = t.pt[i], g = t.tan[i], l = (R() < 0.5 ? -1 : 1) * (20 + Math.pow(R(), 1.7) * 105), x = p.x - g.z * l + (R() - 0.5) * 8, z = p.z + g.x * l + (R() - 0.5) * 8;
    if (vn(x / 34, z / 34) < 0.36) continue;
    const [y, d] = ground(ti, x, z);
    if (d < 20 || y < -3 || y > 60) continue;
    const near0 = (x - s0.x) ** 2 + (z - s0.z) ** 2;
    if (near0 < 95 * 95 && d < 36) continue;
    if (R() < 0.13) {
      if (rocks.length < (t.city ? 0 : 130)) rocks.push([x, y, z, R(), R()]);
      continue;
    }
    const k = Math.floor(Math.pow(R(), 1.5) * kinds.length);
    if (sp.reduce((a, b) => a + b.length, 0) < tw) sp[k].push([x, y, z, R(), R()]);
  }
  kinds.forEach((k, i) => {
    const o = inst(cross(k[1], k[2]), bill(new THREE.MeshBasicMaterial({ map: keep(tex(k[0])), alphaTest: 0.42, color: lc([16773336, 16769740, 15922943, 9078480, 16773856][ti]) })), sp[i], (o2, p) => {
      const s = 0.72 + p[3] * 0.7;
      o2.position.set(p[0], p[1] - 0.5, p[2]);
      o2.scale.set(s, s * (0.9 + p[4] * 0.25), s);
      o2.rotation.y = p[4] * 6;
    });
    if (o) sp[i].forEach((p, j) => o.setColorAt(j, new THREE.Color().setScalar(0.62 + p[4] * 0.4)));
  });
  let rg = new THREE.IcosahedronGeometry(1, 1);
  {
    const p = rg.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const k = 0.75 + hsh(Math.round(p.getX(i) * 50), Math.round(p.getY(i) * 50 + p.getZ(i) * 90)) * 0.45;
      p.setXYZ(i, p.getX(i) * k, p.getY(i) * k * 0.72, p.getZ(i) * k);
    }
    if (rg.index) rg = rg.toNonIndexed();
    rg.computeVertexNormals();
  }
  inst(rg, lam(t.rock), rocks, (o, p) => {
    const s = 0.7 + p[3] * 2.4;
    o.position.set(p[0], p[1] + s * 0.1, p[2]);
    o.scale.set(s * 1.3, s, s);
    o.rotation.y = p[4] * 6;
  });
  if (!low && !t.city) {
    const tf = [];
    for (let i = 0; i < (best ? 1700 : 800); i++) {
      const j = Math.floor(R() * t.N), p = t.pt[j], g = t.tan[j], l = (R() < 0.5 ? -1 : 1) * (EDGE + 0.9 + Math.pow(R(), 1.6) * 13), x = p.x - g.z * l, z = p.z + g.x * l, q2 = near(t, x, z, -1);
      if (Math.abs(q2.lat) < EDGE + 0.6) continue;
      const y = ground(ti, x, z)[0];
      if (y < -3) continue;
      const a = Math.abs(l);
      tf.push([x, Math.max(y, a < 18.5 ? p.y - 0.3 - Math.max(0, a - 13.1) * 0.24 : -99), z, R()]);
    }
    inst(cross(1.7, 0.85), bill(new THREE.MeshBasicMaterial({ map: keep(tex(tuft([["#5f7a33", "#86893f", "#a89a50", "#4a6228"], ["#7a6a2c", "#a87a30", "#5c5424", "#c08a3a"], ["#c8d4e2", "#9a9a80", "#eef4fb", "#7f8468"], , ["#c09a58", "#8a6a3a", "#d8b878", "#9c5a34"]][ti]))), alphaTest: 0.4 })), tf, (o, p) => {
      const s = 0.6 + p[3] * 0.8;
      o.position.set(p[0], p[1] - 0.06, p[2]);
      o.scale.set(s, s, s);
      o.rotation.y = p[3] * 20;
    });
  }
  const glowT = () => keep(tex(cvs(64, 64, (g) => {
    const l = g.createRadialGradient(32, 32, 1, 32, 32, 31);
    l.addColorStop(0, "rgba(255,255,255,.95)");
    l.addColorStop(0.4, "rgba(255,255,255,.34)");
    l.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = l;
    g.fillRect(0, 0, 64, 64);
  }))), lit = (c, k = 1.6) => new THREE.MeshBasicMaterial({ color: lc(c).multiplyScalar(k), side: THREE.DoubleSide });
  if (t.city) {
    const bg = new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0);
    {
      const u = bg.attributes.uv;
      for (let i = 8; i < 16; i++) u.setXY(i, 4e-3, 4e-3);
    }
    const B = [[], [], []], all = [];
    for (let q2 = 0; q2 < 4200 && all.length < (low ? 80 : best ? 170 : 130); q2++) {
      const i = Math.floor(R() * t.N), p = t.pt[i], g = t.tan[i], w = 11 + R() * 13, dp = 11 + R() * 13, far = Math.pow(R(), 1.3), l = (R() < 0.5 ? -1 : 1) * (27 + far * 125 + w * 0.5), x = p.x - g.z * l, z = p.z + g.x * l, rr = Math.hypot(w, dp) / 2;
      const [y, d] = ground(ti, x, z);
      if (d < 21 + rr || y < -3) continue;
      if ((x - s0.x) ** 2 + (z - s0.z) ** 2 < 100 * 100 && d < 44 + rr) continue;
      if (all.some((o) => Math.hypot(o[0] - x, o[1] - z) < o[2] + rr + 1)) continue;
      all.push([x, z, rr]);
      const h = 11 + Math.pow(R(), 2.1) * (30 + far * 66);
      B[h < 20 ? 0 : h < 38 ? 1 : 2].push([x, y - 2, z, g.h, w, dp, h, R()]);
    }
    B.forEach((l, k) => {
      const x = keep(tex(winTex(k), 2, [0.55, 1, 1.9][k]));
      const o = inst(bg, new THREE.MeshBasicMaterial({ map: x }), l, (o2, p) => {
        o2.position.set(p[0], p[1], p[2]);
        o2.rotation.y = p[3];
        o2.scale.set(p[4], p[6], p[5]);
      });
      if (o) l.forEach((p, i) => o.setColorAt(i, new THREE.Color().setScalar(0.7 + p[7] * 0.55)));
    });
    const rf = [...B[1], ...B[2]], ro = inst(box, lit(16777215, 1.5), rf, (o, p) => {
      o.position.set(p[0], p[1] + p[6], p[2]);
      o.rotation.y = p[3];
      o.scale.set(p[4] + 0.5, 0.7, p[5] + 0.5);
    });
    inst(box, lam(2303546), rf, (o, p) => {
      o.position.set(p[0], p[1] + p[6] + 0.08, p[2]);
      o.rotation.y = p[3];
      o.scale.set(p[4] - 0.5, 0.8, p[5] - 0.5);
    });
    if (ro) rf.forEach((p, i) => ro.setColorAt(i, lc([16727988, 2414335, 10120191, 16756782][i % 4])));
    for (const [s, c] of [[-1, 16723880], [1, 2085119]]) {
      const l = s * (EDGE + 0.55);
      rib(l, 0.95, l, 1.2, 4, lit(c, 1.7));
      rib(l, 0.2, l, 0.36, 4, lit(c, 1.1));
    }
    const lp = [], nl = Math.round(t.L / 34);
    for (let i = 0; i < nl; i++) {
      const s = (i + 0.5) / nl * t.L;
      if (Math.min(s, t.L - s) < 16) continue;
      const e = i % 2 ? 1 : -1;
      lp.push([...side(s, e * (EDGE + 2.6)), e, i, ...side(s, e * (EDGE - 3.4))]);
    }
    inst(box, lam(5265006), lp, (o, p) => {
      o.position.set(p[0], p[1] + 4, p[2]);
      o.scale.set(0.2, 8.4, 0.2);
    });
    inst(box, lit(16773328, 2.2), lp, (o, p) => {
      const k = 2.2 / (EDGE + 2.6 - (EDGE - 3.4));
      o.position.set(p[0] + (p[6] - p[0]) * k, p[1] + 8.1, p[2] + (p[8] - p[2]) * k);
      o.rotation.y = p[3];
      o.scale.set(4.2, 0.22, 0.5);
    });
    if (!low) {
      const po = inst(new THREE.PlaneGeometry(22, 24).rotateX(-PI / 2), new THREE.MeshBasicMaterial({ map: glowT(), transparent: true, opacity: 0.42, depthWrite: false, blending: THREE.AdditiveBlending, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), lp, (o, p) => {
        o.position.set(p[6], p[7] + 0.12, p[8]);
        o.rotation.y = p[9];
      });
      if (po) lp.forEach((p, i) => po.setColorAt(i, lc([16767392, 16748504, 9428223][i % 3])));
    }
    const SG = [["DRIFT!", "#ff4fc0", "#1c0a22"], ["NOODLES", "#ffb02e", "#241206"], ["SOFA FM", "#39dcff", "#07182a"], ["KARAOKE", "#a884ff", "#150c2c"]], sg2 = SG.map(() => []);
    let k0 = 0;
    for (let s = 70; s < t.L - 70; s += 74) {
      const a = at(t, s), o = Math.abs(t.k[a.i]) > 0.012 ? Math.sign(t.k[a.i]) : k0 % 2 ? 1 : -1;
      sg2[k0++ % 4].push(side(s, o * (EDGE + 5.6)));
    }
    sg2.forEach((l, i) => {
      inst(new THREE.PlaneGeometry(8.4, 3.15), new THREE.MeshBasicMaterial({ map: keep(tex(signTex(...SG[i]))), color: new THREE.Color(1.5, 1.5, 1.5), side: THREE.FrontSide }), l, (o, p) => {
        o.position.set(p[0], p[1] + 4.6, p[2]);
        o.rotation.y = p[3] + PI;
      });
      inst(box, lam(3817301), l, (o, p) => {
        o.position.set(p[0], p[1] + 1.4, p[2]);
        o.rotation.y = p[3];
        o.scale.set(0.35, 6, 0.35);
      });
    });
  }
  if (t.mesa) {
    let ag = new THREE.TorusGeometry(18, 3.6, 7, 18, PI);
    {
      const q2 = ag.attributes.position;
      for (let i = 0; i < q2.count; i++) {
        const x = q2.getX(i), y = q2.getY(i), z = q2.getZ(i), f = Math.hypot(x, y) / 18, k = 1 + (hsh(Math.round(x * 9), Math.round(y * 9) + Math.round(z * 9) * 7) - 0.4) * 0.16 * (f > 1 ? 1 : 0.25);
        q2.setXYZ(i, x * k, y * k, z * (1 + hsh(Math.round(y * 7), Math.round(x * 7)) * 0.7));
      }
      ag = ag.toNonIndexed();
      ag.computeVertexNormals();
    }
    const ar = [];
    for (const f of [0.27, 0.53, 0.69]) {
      let b = 0, bk = 9;
      for (let i = Math.floor((f - 0.05) * t.N); i < (f + 0.05) * t.N; i++) {
        let m = 0;
        for (let j = -4; j < 5; j++) m = Math.max(m, Math.abs(t.k[(i + j + t.N) % t.N]));
        if (m < bk) {
          bk = m;
          b = i;
        }
      }
      ar.push(side(b * t.ds, 0));
    }
    inst(ag, new THREE.MeshLambertMaterial({ color: lc(11818287), side: THREE.DoubleSide }), ar, (o, p) => {
      o.position.set(p[0], p[1] - 2.2, p[2]);
      o.rotation.y = p[3];
    });
  }
  const im = (g, m, n) => {
    const o = new THREE.InstancedMesh(g, m, n);
    o.frustumCulled = false;
    o.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    sc.add(o);
    return o;
  };
  const cars = { n: ncar, paint: im(CAR.paint, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.24, metalness: 0.35, envMap: t.env, envMapIntensity: 1.25, side: THREE.DoubleSide }), ncar), dark: im(CAR.dark, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.16, metalness: 0.2, envMap: t.env, envMapIntensity: 1.1, side: THREE.DoubleSide }), ncar), lights: im(CAR.lights, new THREE.MeshBasicMaterial({ vertexColors: true, color: new THREE.Color(2.2, 2.2, 2.2) }), ncar), wheel: im(CAR.wheel, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, metalness: 0.3, envMap: t.env, envMapIntensity: 0.8 }), ncar * 4) };
  const sh = keep(tex(cvs(64, 128, (g, w, h) => {
    g.scale(1, 2);
    const l = g.createRadialGradient(32, 32, 8, 32, 32, 31);
    l.addColorStop(0, "rgba(0,0,0,.8)");
    l.addColorStop(0.55, "rgba(0,0,0,.6)");
    l.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = l;
    g.fillRect(0, 0, 64, 64);
  })));
  cars.shadow = im(new THREE.PlaneGeometry(2.9, 5.6).rotateX(-PI / 2), new THREE.MeshBasicMaterial({ map: sh, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), ncar);
  if (t.city && !low) cars.beam = im(new THREE.PlaneGeometry(8, 17).rotateX(-PI / 2).translate(0, 0.04, 10), new THREE.MeshBasicMaterial({ map: glowT(), transparent: true, opacity: 0.34, depthWrite: false, blending: THREE.AdditiveBlending, color: lc(16773840), polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }), ncar);
  const pk = [], np = Math.round(t.L / 105);
  for (let i = 0; i < np; i++) {
    const s = (i + 0.6) / np * t.L, a = at(t, s), ln2 = t.line[a.i];
    for (const l of i % 3 == 0 ? [-5, 0, 5] : i % 3 == 1 ? [clamp(ln2 > 0 ? ln2 - 6.5 : ln2 + 6.5, -6.5, 6.5)] : [ln2 * 0.6, -Math.sign(ln2 || 1) * 6]) pk.push({ s, l, x: a.x - Math.cos(a.h) * l, y: a.y, z: a.z + Math.sin(a.h) * l, off: 0 });
  }
  const cg = merge([[new THREE.CylinderGeometry(0.42, 0.42, 1.25, 14), "#1590ff"], [new THREE.CylinderGeometry(0.3, 0.42, 0.22, 14), "#cfefff", MX(0, 0.73, 0)], [new THREE.CylinderGeometry(0.13, 0.13, 0.3, 8), "#eeeeee", MX(0, 0.95, 0)], [new THREE.CylinderGeometry(0.44, 0.44, 0.3, 14), "#ffffff", MX(0, 0.05, 0)], [new THREE.TorusGeometry(0.95, 0.07, 6, 22), "#6fd6ff", MX(0, 0, 0)]]);
  const can = new THREE.InstancedMesh(cg, new THREE.MeshBasicMaterial({ vertexColors: true, color: new THREE.Color(1.7, 1.7, 1.7) }), pk.length);
  can.frustumCulled = false;
  can.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  sc.add(can);
  const NL = 26, lg = geo([-0.62, 0, -0.7, 0, 0, 0.75, 0, 0, 0.1, -0.62, 0, -0.7, 0, 0, 0.1, -0.62, 0, -1.35, 0.62, 0, -0.7, 0, 0, 0.1, 0, 0, 0.75, 0.62, 0, -0.7, 0.62, 0, -1.35, 0, 0, 0.1]);
  lg.scale(1.75, 1, 1.55);
  const line = new THREE.InstancedMesh(lg, new THREE.MeshBasicMaterial({ color: new THREE.Color(2.1, 2.1, 2.1), transparent: true, opacity: 0.92, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }), NL);
  line.frustumCulled = false;
  line.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  for (let i = 0; i < NL; i++) line.setColorAt(i, new THREE.Color(1, 1, 1));
  line.visible = false;
  sc.add(line);
  const flame = new THREE.Mesh(merge([-1, 1].flatMap((x) => [[new THREE.ConeGeometry(0.13, 1.7, 10).rotateX(-PI / 2), "#49b8ff", MX(x * 0.42, 0.34, -3.05)], [new THREE.ConeGeometry(0.07, 1, 8).rotateX(-PI / 2), "#ffffff", MX(x * 0.42, 0.34, -2.72)]])), new THREE.MeshBasicMaterial({ vertexColors: true, color: new THREE.Color(2.4, 2.4, 2.4), transparent: true, opacity: 0.85, depthWrite: false }));
  flame.visible = false;
  flame.frustumCulled = false;
  sc.add(flame);
  const bb = [[], [], []];
  t.brake = [];
  for (let i = 0; i < t.N; i++) {
    const a = t.v[i], b = t.v[(i + 1) % t.N], pv = t.v[(i + t.N - 1) % t.N];
    if (pv >= a && a > b + 0.02) {
      let j = i, k = 0;
      while (t.v[(j + 1) % t.N] < t.v[j % t.N] && k++ < 80) j++;
      if (t.v[i] - t.v[j % t.N] > 11) {
        t.brake.push(j % t.N);
        for (let q2 = 0; q2 < 3; q2++) {
          const s = j * t.ds - [36, 60, 84][q2] - 6, d = at(t, s), l = (t.k[j % t.N] > 0 ? 1 : -1) * (EDGE + 1.5);
          bb[q2].push([d.x - Math.cos(d.h) * l, d.y + 1.5, d.z + Math.sin(d.h) * l, d.h]);
        }
      }
      i = Math.max(i, j);
    }
  }
  bb.forEach((l, q2) => inst(new THREE.PlaneGeometry(1.7, 2.1), new THREE.MeshLambertMaterial({ map: keep(tex(cvs(64, 80, (g) => {
    g.fillStyle = "#f4f3ee";
    g.fillRect(0, 0, 64, 80);
    g.fillStyle = "#d2261c";
    for (let k = 0; k <= q2; k++) {
      g.save();
      g.translate(32, 16 + k * 24);
      g.rotate(-0.35);
      g.fillRect(-26, -6, 52, 12);
      g.restore();
    }
  }))), side: THREE.DoubleSide }), l, (o, p) => {
    o.position.set(p[0], p[1], p[2]);
    o.rotation.y = p[3] + PI;
  }));
  const SN = low ? 24 : 54, sg = geo(new Array(SN * 3).fill(-999));
  const sa = new Float32Array(SN);
  sg.setAttribute("a", new THREE.BufferAttribute(sa, 1));
  const smk = new THREE.Points(sg, new THREE.PointsMaterial({ map: keep(tex(cvs(64, 64, (g) => {
    const l = g.createRadialGradient(32, 32, 2, 32, 32, 31);
    l.addColorStop(0, "rgba(255,255,255,.55)");
    l.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = l;
    g.fillRect(0, 0, 64, 64);
  }))), transparent: true, depthWrite: false, opacity: 0.5, size: t.drift ? 3.1 : 2.6, color: lc(t.smoke || 16777215) }));
  smk.frustumCulled = false;
  sc.add(smk);
  own.forEach((o) => {
    if (o.isTexture && o !== t.env) ren.initTexture(o);
  });
  return { sc, t, cars, sky, smk, SN, si: 0, pk, can, line, NL, flame, dispose() {
    sc.traverse((o) => {
      if (o.geometry && !Object.values(CAR).includes(o.geometry)) o.geometry.dispose();
      if (o.material) o.material.dispose();
    });
    own.forEach((o) => {
      var _a;
      return (_a = o.dispose) == null ? void 0 : _a.call(o);
    });
  } };
}
const _o = new THREE.Object3D(), _w = new THREE.Object3D(), _m = new THREE.Matrix4();
_o.rotation.order = "YXZ";
_w.rotation.order = "YXZ";
const CS = 1.18;
const setCar = (c, i, x, y, z, h, pitch, roll, steer, spin) => {
  _o.position.set(x, y + 0.02, z);
  _o.rotation.set(-pitch, h, 0);
  _o.scale.setScalar(CS);
  _o.updateMatrix();
  c.shadow.setMatrixAt(i, _m.makeTranslation(0, 0.1, 0).premultiply(_o.matrix));
  if (c.beam) c.beam.setMatrixAt(i, _m);
  for (let k = 0; k < 4; k++) {
    const r = k % 2 ? 1 : -1, f = k < 2;
    _w.position.set(r * 0.83, 0.375, f ? 1.36 : -1.38);
    _w.rotation.set(spin * r, (f ? steer * 0.42 : 0) + (r < 0 ? PI : 0), 0);
    _w.updateMatrix();
    c.wheel.setMatrixAt(i * 4 + k, _m.multiplyMatrices(_o.matrix, _w.matrix));
  }
  _o.rotation.z = roll;
  _o.updateMatrix();
  c.paint.setMatrixAt(i, _o.matrix);
  c.dark.setMatrixAt(i, _o.matrix);
  c.lights.setMatrixAt(i, _o.matrix);
};
const hideCar = (c, i) => setCar(c, i, 0, -500, 0, 0, 0, 0, 0, 0), flushCars = (c) => {
  for (const k of ["paint", "dark", "lights", "wheel", "shadow", "beam"]) if (c[k]) c[k].instanceMatrix.needsUpdate = true;
};
