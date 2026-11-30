var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues = (a, b) => {
  for (var prop in b || (b = {}))
    if (__hasOwnProp.call(b, prop))
      __defNormalProp(a, prop, b[prop]);
  if (__getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(b)) {
      if (__propIsEnum.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    }
  return a;
};
var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
(function() {
  const IC = { on: '<svg class="ic" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M157.27,21.22a12,12,0,0,0-12.64,1.31L75.88,76H32A20,20,0,0,0,12,96v64a20,20,0,0,0,20,20H75.88l68.75,53.47A12,12,0,0,0,164,224V32A12,12,0,0,0,157.27,21.22ZM36,100H68v56H36Zm104,99.46L92,162.13V93.87l48-37.33ZM212,128a44,44,0,0,1-11,29.11,12,12,0,1,1-18-15.88,20,20,0,0,0,0-26.43,12,12,0,0,1,18-15.86A43.94,43.94,0,0,1,212,128Zm40,0a83.87,83.87,0,0,1-21.39,56,12,12,0,0,1-17.89-16,60,60,0,0,0,0-80,12,12,0,1,1,17.88-16A83.87,83.87,0,0,1,252,128Z"/></svg>', off: '<svg class="ic" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M56.88,31.93A12,12,0,1,0,39.12,48.07L64.51,76H32A20,20,0,0,0,12,96v64a20,20,0,0,0,20,20H75.88l68.75,53.47A12,12,0,0,0,164,224V185.44l35.12,38.63a12,12,0,0,0,17.76-16.14ZM36,100H68v56H36Zm104,99.46L92,162.13V106.24L140,159Zm-31-134a12,12,0,0,1,2.11-16.84l33.51-26.07A12,12,0,0,1,164,32V94.94a12,12,0,0,1-24,0V56.54l-14.15,11A12,12,0,0,1,109,65.44Zm74,49.35a12,12,0,0,1,18-15.85,44,44,0,0,1,5.55,50.21,12,12,0,0,1-21-11.55A19.67,19.67,0,0,0,188,128,20,20,0,0,0,183,114.79ZM252,128a84.18,84.18,0,0,1-19.11,53.35,12,12,0,1,1-18.53-15.25A60,60,0,0,0,212.73,88a12,12,0,1,1,17.88-16A83.87,83.87,0,0,1,252,128Z"/></svg>', ok: '<svg class="ic" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M176.49,95.51a12,12,0,0,1,0,17l-56,56a12,12,0,0,1-17,0l-24-24a12,12,0,1,1,17-17L112,143l47.51-47.52A12,12,0,0,1,176.49,95.51ZM236,128A108,108,0,1,1,128,20,108.12,108.12,0,0,1,236,128Zm-24,0a84,84,0,1,0-84,84A84.09,84.09,0,0,0,212,128Z"/></svg>', no: '<svg class="ic" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M168.49,104.49,145,128l23.52,23.51a12,12,0,0,1-17,17L128,145l-23.51,23.52a12,12,0,0,1-17-17L111,128,87.51,104.49a12,12,0,0,1,17-17L128,111l23.51-23.52a12,12,0,0,1,17,17ZM236,128A108,108,0,1,1,128,20,108.12,108.12,0,0,1,236,128Zm-24,0a84,84,0,1,0-84,84A84.09,84.09,0,0,0,212,128Z"/></svg>', trophy: '<svg class="ic" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M232,60H212V48a12,12,0,0,0-12-12H56A12,12,0,0,0,44,48V60H24A20,20,0,0,0,4,80V96a44.05,44.05,0,0,0,44,44h.77A84.18,84.18,0,0,0,116,195.15V212H96a12,12,0,0,0,0,24h64a12,12,0,0,0,0-24H140V195.11c30.94-4.51,56.53-26.2,67-55.11h1a44.05,44.05,0,0,0,44-44V80A20,20,0,0,0,232,60ZM28,96V84H44v28c0,1.21,0,2.41.09,3.61A20,20,0,0,1,28,96Zm160,15.1c0,33.33-26.71,60.65-59.54,60.9A60,60,0,0,1,68,112V60H188ZM228,96a20,20,0,0,1-16.12,19.62c.08-1.5.12-3,.12-4.52V84h16Z"/></svg>', next: '<svg class="ic" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224.49,136.49l-72,72a12,12,0,0,1-17-17L187,140H40a12,12,0,0,1,0-24H187L135.51,64.48a12,12,0,0,1,17-17l72,72A12,12,0,0,1,224.49,136.49Z"/></svg>', time: '<svg class="ic" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M128,44a96,96,0,1,0,96,96A96.11,96.11,0,0,0,128,44Zm0,168a72,72,0,1,1,72-72A72.08,72.08,0,0,1,128,212ZM164.49,99.51a12,12,0,0,1,0,17l-28,28a12,12,0,0,1-17-17l28-28A12,12,0,0,1,164.49,99.51ZM92,16A12,12,0,0,1,104,4h48a12,12,0,0,1,0,24H104A12,12,0,0,1,92,16Z"/></svg>' };
  const $ = (id) => document.getElementById(id);
  const FILLS = ["#7030a0", "#0070c0", "#00b050", "#002060", "#c00000", "#92d050", "#00b0f0", "#ffc000", "#b48cf0"];
  let RNG = Math.random;
  const rnd = (a, b) => a + RNG() * (b - a), ri = (a, b) => Math.floor(rnd(a, b + 1)), pick = (a) => a[Math.floor(RNG() * a.length)];
  const shuffle = (a) => {
    a = a.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = ri(0, i);
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const f = (v) => v.toFixed(1);
  function fit(raw, lv, o = {}) {
    const W = 640, H = 420, pad = o.pad || 96;
    const rot = o.rot != null ? o.rot : lv < 0.3 ? pick([0, 90, 180, 270]) : lv < 0.7 ? pick([0, 45, 90, 135, 180, 225, 270, 315]) + rnd(-12, 12) : rnd(0, 360);
    const flip = o.flip != null ? o.flip : RNG() < 0.5, t = rot * Math.PI / 180, P = {};
    for (const k in raw) {
      let [x, y] = raw[k];
      if (flip) x = -x;
      P[k] = [x * Math.cos(t) - y * Math.sin(t), x * Math.sin(t) + y * Math.cos(t)];
    }
    const xs = Object.values(P).map((p) => p[0]), ys = Object.values(P).map((p) => p[1]);
    const mnx = Math.min(...xs), mxx = Math.max(...xs), mny = Math.min(...ys), mxy = Math.max(...ys);
    const sc = Math.min((W - 2 * pad) / (mxx - mnx || 1), (H - 2 * pad) / (mxy - mny || 1)) * (o.noShrink || lv < 0.5 ? 1 : rnd(0.78, 1));
    const ox = W / 2 - (mnx + mxx) / 2 * sc, oy = H / 2 - (mny + mxy) / 2 * sc + (o.dy || 0);
    for (const k in P) P[k] = [P[k][0] * sc + ox, P[k][1] * sc + oy];
    return P;
  }
  function setM(t, M) {
    t.M = M;
    t.role = { h: "hyp" };
    t.role[M === "A" ? "a" : "b"] = "adj";
    t.role[M === "A" ? "b" : "a"] = "opp";
    return t;
  }
  function makeTri(lv, o = {}) {
    let a = o.a, b = o.b;
    if (a == null) {
      const r = lv < 0.3 ? rnd(0.55, 1) : lv < 0.7 ? rnd(0.4, 1) : pick([rnd(0.25, 0.45), rnd(0.9, 1), rnd(0.4, 1)]);
      a = 1;
      b = r;
      if (RNG() < 0.5) [a, b] = [b, a];
    }
    const t = { P: fit({ C: [0, 0], A: [a, 0], B: [0, -b] }, lv, o), right: true, fill: o.fill || pick(FILLS) };
    return setM(t, RNG() < 0.5 ? "A" : "B");
  }
  function angleTri(ang, lv) {
    const r = (d) => d * Math.PI / 180, b = Math.sin(r(ang.B)), c = Math.sin(r(ang.C));
    const t = { P: fit({ A: [0, 0], B: [c, 0], C: [b * Math.cos(r(ang.A)), -b * Math.sin(r(ang.A))] }, lv, { rot: rnd(0, 360) }), right: ang.C === 90, fill: pick(FILLS), ang };
    return setM(t, "A");
  }
  function letter(t) {
    const s = shuffle(pick(["ABC", "PQR", "XYZ", "LMN", "DEF", "JKL", "RST"]).split(""));
    t.L = { A: s[0], B: s[1], C: s[2] };
    return t;
  }
  const ends = (t, s) => s === "h" ? [t.P.A, t.P.B] : s === "a" ? [t.P.C, t.P.A] : [t.P.C, t.P.B];
  const endKeys = { h: ["A", "B"], a: ["C", "A"], b: ["C", "B"] };
  const sname = (t, s) => endKeys[s].map((k) => t.L[k]).sort().join("");
  const third = (t, s) => s === "h" ? t.P.C : s === "a" ? t.P.B : t.P.A;
  const unit = (p, q) => {
    const v = [q[0] - p[0], q[1] - p[1]], l = Math.hypot(...v) || 1;
    return [v[0] / l, v[1] / l];
  };
  const slen = (t, s) => {
    const [p, q] = ends(t, s);
    return Math.hypot(p[0] - q[0], p[1] - q[1]);
  };
  function frame(t, s) {
    const [p1, p2] = ends(t, s), m = [(p1[0] + p2[0]) / 2, (p1[1] + p2[1]) / 2], d = unit(p1, p2);
    let n = [-d[1], d[0]];
    const o = third(t, s);
    if ((o[0] - m[0]) * n[0] + (o[1] - m[1]) * n[1] > 0) n = [-n[0], -n[1]];
    return { m, d, n };
  }
  const centroid = (t) => [(t.P.A[0] + t.P.B[0] + t.P.C[0]) / 3, (t.P.A[1] + t.P.B[1] + t.P.C[1]) / 3];
  const others = (k) => ["A", "B", "C"].filter((x) => x !== k);
  function sector(V, p1, p2, R, fill, sw = 3) {
    const u1 = unit(V, p1), u2 = unit(V, p2), sg = u1[0] * u2[1] - u1[1] * u2[0] > 0 ? 1 : 0;
    return '<path d="M'.concat(f(V[0]), ",").concat(f(V[1]), " L").concat(f(V[0] + u1[0] * R), ",").concat(f(V[1] + u1[1] * R), " A").concat(f(R), " ").concat(f(R), " 0 0 ").concat(sg, " ").concat(f(V[0] + u2[0] * R), ",").concat(f(V[1] + u2[1] * R), ' Z" fill="').concat(fill, '" stroke="var(--line)" stroke-width="').concat(sw, '"/>');
  }
  function textAlong(t, s, off, word, col) {
    const { m, d, n } = frame(t, s), p = [m[0] + n[0] * off, m[1] + n[1] * off];
    let deg = Math.atan2(d[1], d[0]) * 180 / Math.PI;
    if (deg > 90) deg -= 180;
    if (deg < -90) deg += 180;
    return '<text class="lbl" x="'.concat(f(p[0]), '" y="').concat(f(p[1]), '" fill="').concat(col, '" text-anchor="middle" dominant-baseline="middle" transform="rotate(').concat(f(deg), " ").concat(f(p[0]), " ").concat(f(p[1]), ')">').concat(word, "</text>");
  }
  function sceneBack(t, sc) {
    const { A, B, C } = t.P, xs = [A[0], B[0], C[0]], x0 = Math.min(...xs) - 60, x1 = Math.max(...xs) + 60, w = Math.sign(C[0] - A[0]) || 1;
    let h = "";
    const ground = (col) => '<rect x="'.concat(f(x0), '" y="').concat(f(C[1]), '" width="').concat(f(x1 - x0), '" height="16" fill="').concat(col, '"/><line x1="').concat(f(x0), '" y1="').concat(f(C[1]), '" x2="').concat(f(x1), '" y2="').concat(f(C[1]), '" stroke="var(--line)" stroke-width="3"/>');
    if (sc === "ladder") {
      const wx = w > 0 ? C[0] + 3 : C[0] - 31, top = B[1] - 34;
      h += '<rect x="'.concat(f(wx), '" y="').concat(f(top), '" width="28" height="').concat(f(C[1] - top), '" fill="#b5523b" stroke="var(--line)" stroke-width="3"/>');
      for (let y = top + 14, i = 0; y < C[1]; y += 14, i++) h += '<line x1="'.concat(f(wx), '" y1="').concat(f(y), '" x2="').concat(f(wx + 28), '" y2="').concat(f(y), '" stroke="#7d3424" stroke-width="2"/><line x1="').concat(f(wx + (i % 2 ? 9 : 19)), '" y1="').concat(f(y - 14), '" x2="').concat(f(wx + (i % 2 ? 9 : 19)), '" y2="').concat(f(y), '" stroke="#7d3424" stroke-width="2"/>');
      h += ground("#7f9a4e");
    } else if (sc === "ramp" || sc === "kite") h += ground(sc === "ramp" ? "#9aa0a6" : "#7f9a4e");
    else if (sc === "tv") {
      const D = [A[0] + B[0] - C[0], A[1] + B[1] - C[1]], mx = (C[0] + A[0]) / 2;
      h += '<line x1="'.concat(f(mx), '" y1="').concat(f(C[1]), '" x2="').concat(f(mx), '" y2="').concat(f(C[1] + 26), '" stroke="var(--line)" stroke-width="8"/><line x1="').concat(f(mx - 40), '" y1="').concat(f(C[1] + 28), '" x2="').concat(f(mx + 40), '" y2="').concat(f(C[1] + 28), '" stroke="var(--line)" stroke-width="6" stroke-linecap="round"/>');
      h += '<polygon points="'.concat([C, A, D, B].map((p) => p.map(f).join(",")).join(" "), '" fill="#1c2230" stroke="var(--line)" stroke-width="12" stroke-linejoin="round"/>');
    }
    return h;
  }
  function sceneFront(t, sc) {
    const { A, B } = t.P;
    let h = "";
    if (sc === "ladder") {
      const d = unit(A, B), n = [-d[1], d[0]], L = slen(t, "h");
      for (const s of [-10, 10]) h += '<line x1="'.concat(f(A[0] + n[0] * s), '" y1="').concat(f(A[1] + n[1] * s), '" x2="').concat(f(B[0] + n[0] * s), '" y2="').concat(f(B[1] + n[1] * s), '" stroke="#8a5a2b" stroke-width="5"/>');
      for (let k = 1; k < 9; k++) {
        const p = [A[0] + d[0] * L * k / 9, A[1] + d[1] * L * k / 9];
        h += '<line x1="'.concat(f(p[0] - n[0] * 10), '" y1="').concat(f(p[1] - n[1] * 10), '" x2="').concat(f(p[0] + n[0] * 10), '" y2="').concat(f(p[1] + n[1] * 10), '" stroke="#8a5a2b" stroke-width="4"/>');
      }
    } else if (sc === "kite") {
      const K = [B[0], B[1] - 22];
      h += '<polygon points="'.concat(f(K[0]), ",").concat(f(K[1] - 20), " ").concat(f(K[0] + 15), ",").concat(f(K[1]), " ").concat(f(K[0]), ",").concat(f(B[1]), " ").concat(f(K[0] - 15), ",").concat(f(K[1]), '" fill="#e0218a" stroke="var(--line)" stroke-width="3" stroke-linejoin="round"/>');
      const sx = Math.sign(A[0] - B[0]) || 1, tx = K[0] - 15 * sx;
      h += '<path d="M'.concat(f(tx), ",").concat(f(K[1]), " q").concat(-12 * sx, ",-10 ").concat(-24 * sx, ",0 q").concat(-12 * sx, ",10 ").concat(-24 * sx, ',0" fill="none" stroke="var(--line)" stroke-width="2"/>');
      h += '<circle cx="'.concat(f(A[0]), '" cy="').concat(f(A[1] - 4), '" r="7" fill="var(--line)"/>');
    }
    return h;
  }
  function draw(t, o = {}) {
    var _a, _b, _c, _d;
    const { A, B, C } = t.P, ink = o.stroke || "var(--line)";
    let h = o.scene ? sceneBack(t, o.scene) : "";
    h += '<polygon points="'.concat([A, B, C].map((p) => p.map(f).join(",")).join(" "), '" fill="').concat(o.fill || t.fill, '" fill-opacity="').concat((_a = o.fop) != null ? _a : 1, '" stroke="none"/>');
    if ((_b = o.marker) != null ? _b : t.right) {
      const ua = unit(C, A), ub = unit(C, B), r = Math.min(22, Math.min(slen(t, "a"), slen(t, "b")) * 0.16);
      h += '<path d="M'.concat(f(C[0] + ua[0] * r), ",").concat(f(C[1] + ua[1] * r), " L").concat(f(C[0] + (ua[0] + ub[0]) * r), ",").concat(f(C[1] + (ua[1] + ub[1]) * r), " L").concat(f(C[0] + ub[0] * r), ",").concat(f(C[1] + ub[1] * r), '" fill="none" stroke="').concat(ink, '" stroke-width="3"/>');
    }
    if (o.angle) {
      const V = t.P[t.M], [k1, k2] = others(t.M);
      h += sector(V, t.P[k1], t.P[k2], Math.min(42, slen(t, "h") * 0.16), "#ffe600");
    }
    for (const k in o.angTexts || {}) {
      const V = t.P[k], [k1, k2] = others(k), u1 = unit(V, t.P[k1]), u2 = unit(V, t.P[k2]), bi = unit([0, 0], [u1[0] + u2[0], u1[1] + u2[1]]);
      const R = 26, big = t.ang[k] < 40 ? 64 : 50, p = [V[0] + bi[0] * big, V[1] + bi[1] * big], hot = o.angHot === k;
      h += sector(V, t.P[k1], t.P[k2], R, hot ? "var(--hot)" : "rgba(255,255,255,.55)", 2);
      h += '<text class="txt" x="'.concat(f(p[0]), '" y="').concat(f(p[1]), '" fill="').concat(hot ? "var(--hot)" : "var(--ink)", '" text-anchor="middle" dominant-baseline="middle">').concat(o.angTexts[k], "</text>");
    }
    if (o.scene) h += sceneFront(t, o.scene);
    if (o.alt) {
      const d = unit(A, B), L = (C[0] - A[0]) * d[0] + (C[1] - A[1]) * d[1], F = [A[0] + d[0] * L, A[1] + d[1] * L];
      const xy = 'x1="'.concat(f(C[0]), '" y1="').concat(f(C[1]), '" x2="').concat(f(F[0]), '" y2="').concat(f(F[1]), '"'), col = o.badSide === "alt" ? "var(--bad)" : ink;
      h += o.clickable ? '<g class="side" data-s="alt" tabindex="0" role="button" aria-label="Dashed line"><line class="hit" '.concat(xy, '/><line class="vis" ').concat(xy, ' stroke="').concat(col, '" stroke-width="4" stroke-dasharray="10 8"/></g>') : "<line ".concat(xy, ' stroke="').concat(col, '" stroke-width="4" stroke-dasharray="10 8"/>');
    }
    for (const s of ["h", "a", "b"]) {
      const [p1, p2] = ends(t, s);
      let col = ink, w = 5;
      if (o.good === s) {
        col = "var(--ok)";
        w = 10;
      } else if (o.badSide === s) {
        col = "var(--bad)";
        w = 10;
      }
      const xy = 'x1="'.concat(f(p1[0]), '" y1="').concat(f(p1[1]), '" x2="').concat(f(p2[0]), '" y2="').concat(f(p2[1]), '"'), dash = ((_c = o.dash) == null ? void 0 : _c[s]) && w === 5 ? ' stroke-dasharray="12 9"' : "";
      h += o.clickable ? '<g class="side" data-s="'.concat(s, '" tabindex="0" role="button" aria-label="Side ').concat("hab".indexOf(s) + 1, '"><line class="hit" ').concat(xy, '/><line class="vis" ').concat(xy, ' stroke="').concat(col, '" stroke-width="').concat(w, '" stroke-linecap="round"/></g>') : "<line ".concat(xy, ' stroke="').concat(col, '" stroke-width="').concat(w, '" stroke-linecap="round"').concat(dash, "/>");
    }
    if (o.ring) {
      const V = t.P[o.ring];
      h += '<circle cx="'.concat(f(V[0]), '" cy="').concat(f(V[1]), '" r="26" fill="none" stroke="var(--ok)" stroke-width="6"/>');
    }
    if (o.arrow) {
      const { m, n } = frame(t, o.arrow), tip = [m[0] + n[0] * 10, m[1] + n[1] * 10], ang = Math.atan2(-n[1], -n[0]);
      const pts = [[0, 0], [-22, -18], [-22, -8], [-52, -8], [-52, 8], [-22, 8], [-22, 18]].map(([x, y]) => [tip[0] + x * Math.cos(ang) - y * Math.sin(ang), tip[1] + x * Math.sin(ang) + y * Math.cos(ang)]);
      h += '<polygon points="'.concat(pts.map((p) => p.map(f).join(",")).join(" "), '" fill="var(--hot)" stroke="#7a1a00" stroke-width="2" stroke-linejoin="round"/>');
    }
    if (o.L) {
      const g = centroid(t);
      for (const k of ["A", "B", "C"]) {
        const u = unit(g, t.P[k]), p = [t.P[k][0] + u[0] * 24, t.P[k][1] + u[1] * 24];
        h += '<text class="vtx" x="'.concat(f(p[0]), '" y="').concat(f(p[1]), '" text-anchor="middle" dominant-baseline="middle">').concat(t.L[k], "</text>");
      }
    }
    for (const s in o.sideTexts || {}) h += textAlong(t, s, o.arrow === s ? 70 : 24, o.sideTexts[s], "var(--ink)").replace('class="lbl"', 'class="txt"');
    for (const s of o.labels || []) {
      const word = { hyp: "HYPOTENUSE", opp: "OPPOSITE", adj: "ADJACENT" }[t.role[s]], busy = o.arrow === s || ((_d = o.sideTexts) == null ? void 0 : _d[s]);
      if (o.arrow === s) {
        const { m, n } = frame(t, s), p = [m[0] + n[0] * 64, m[1] + n[1] * 64], anc = n[0] > 0.35 ? "start" : n[0] < -0.35 ? "end" : "middle";
        if (anc === "middle") p[1] += n[1] * 10;
        h += '<text class="lbl" x="'.concat(f(p[0]), '" y="').concat(f(p[1]), '" fill="').concat(s === o.good ? "var(--ok)" : "var(--ink)", '" text-anchor="').concat(anc, '" dominant-baseline="middle">').concat(word, "</text>");
      } else h += textAlong(t, s, busy ? 50 : 24, word, s === o.good || t.role[s] === "hyp" && !o.good ? "var(--ok)" : "var(--ink)");
    }
    if (o.note) h += '<text x="16" y="404" style="font:italic 600 15px Archivo,system-ui,sans-serif" fill="var(--soft)">'.concat(o.note, "</text>");
    return h;
  }
  const sideOpts = (t) => shuffle(["h", "a", "b"].map((s) => [s, sname(t, s)]));
  const HINT_HYP = "Find the little square. The hypotenuse is the one side that doesn't touch it.";
  const GEN = {
    tap(lv) {
      const t = makeTri(lv), alt = lv > 0.5 && RNG() < 0.55;
      return {
        t,
        kind: "tap",
        ask: "Tap the hypotenuse",
        view: { clickable: true, angle: RNG() < 0.5, alt },
        answer: "h",
        reveal: { good: "h", labels: ["h"], alt },
        explain: "The hypotenuse is opposite the right-angle square, and it's the longest side." + (alt ? " The dashed line is a height drawn inside the triangle, not one of its sides." : ""),
        hint: HINT_HYP
      };
    },
    spot(lv) {
      const t = makeTri(lv), arrow = RNG() < 0.4 ? "h" : pick(["a", "b"]);
      return {
        t,
        kind: "choice",
        ask: "Is the arrow pointing at the hypotenuse?",
        view: { arrow, angle: RNG() < 0.5 },
        options: [["yes", "Hypotenuse"], ["no", "Not the hypotenuse"]],
        answer: arrow === "h" ? "yes" : "no",
        reveal: { arrow, good: "h", labels: ["h"] },
        explain: arrow === "h" ? "It's across from the right angle, so it is the hypotenuse." : "That side touches the right-angle square, so it can't be the hypotenuse.",
        hint: HINT_HYP
      };
    },
    name(lv) {
      const t = makeTri(lv), arrow = pick(["h", "a", "b", "a", "b"]);
      return {
        t,
        kind: "choice",
        ask: "Name the side the arrow points at, using the yellow angle",
        view: { arrow, angle: true },
        options: [["hyp", "Hypotenuse"], ["opp", "Opposite"], ["adj", "Adjacent"]],
        answer: t.role[arrow],
        reveal: { arrow, angle: true, good: arrow, labels: ["h", "a", "b"] },
        explain: "Hypotenuse: across from the right angle. Opposite: across from the yellow angle. Adjacent: touches the yellow angle but isn't the hypotenuse.",
        hint: "Find the square corner first: the side across from it is the hypotenuse. Then stand on the yellow angle: the side you can't touch is the opposite."
      };
    },
    letters(lv) {
      const t = letter(makeTri(lv)), L = t.L, hn = sname(t, "h");
      const sub = lv < 0.25 ? "hyp" : pick(["hyp", "opp", "adj", "right", lv > 0.45 ? "len" : "opp", lv > 0.6 ? "nomark" : "adj", lv > 0.7 ? "len" : "hyp"]);
      const q = { t, kind: "choice", view: { L: 1 }, options: sideOpts(t), answer: "h", reveal: { L: 1 }, hint: "Name a side by the letters at its two ends. Find the right angle first." };
      if (sub === "hyp") {
        q.ask = "Which side is the hypotenuse?";
        q.explain = "The right angle is at ".concat(L.C, ", so the hypotenuse is the side that doesn't touch ").concat(L.C, ": ").concat(hn, ".");
        q.reveal = { L: 1, good: "h", labels: ["h"] };
      }
      if (sub === "opp" || sub === "adj") {
        const X = L[t.M], ans = sub === "opp" ? t.M === "A" ? "b" : "a" : t.M === "A" ? "a" : "b";
        q.ask = "Which side is ".concat(sub === "opp" ? "opposite" : "adjacent to", " angle ").concat(X, "?");
        q.answer = ans;
        q.view.angle = lv < 0.6;
        q.reveal = { L: 1, angle: true, good: ans, labels: ["h", "a", "b"] };
        q.explain = sub === "opp" ? "Stand at angle ".concat(X, ". The opposite side is the one you can't touch: ").concat(sname(t, ans), ".") : "Two sides touch angle ".concat(X, ". One is the hypotenuse (").concat(hn, "), so the adjacent side is ").concat(sname(t, ans), ".");
        q.hint = "Put your finger on ".concat(X, ". The opposite side is across from it. The adjacent side touches it and isn't the hypotenuse.");
      }
      if (sub === "right") {
        q.ask = "Which angle is the right angle?";
        q.options = shuffle(["A", "B", "C"].map((k) => ["v" + k, "Angle " + L[k]]));
        q.answer = "vC";
        q.reveal = { L: 1, ring: "C" };
        q.explain = "The square marker sits in the corner at ".concat(L.C, ".");
        q.hint = "Look for the little square in a corner.";
      }
      if (sub === "nomark") {
        q.ask = "Angle ".concat(L.C, " = 90\xB0. Which side is the hypotenuse?");
        q.view.marker = false;
        q.reveal = { L: 1, marker: false, good: "h", labels: ["h"] };
        q.explain = "Angle ".concat(L.C, " is the right angle, so the hypotenuse is opposite it: ").concat(hn, ".");
      }
      if (sub === "len") {
        const tr = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [6, 8, 10], [9, 12, 15], [20, 21, 29], [2.5, 6, 6.5], [1.2, 1.6, 2]]), u = pick(["cm", "m", "mm"]);
        const legs = slen(t, "a") >= slen(t, "b") ? ["a", "b"] : ["b", "a"], scale = lv > 0.75;
        const T = { h: tr[2] + " " + u };
        if (scale && RNG() < 0.5) {
          T[legs[0]] = tr[0] + " " + u;
          T[legs[1]] = tr[1] + " " + u;
        } else {
          T[legs[0]] = tr[1] + " " + u;
          T[legs[1]] = tr[0] + " " + u;
        }
        q.ask = "This triangle is right-angled. Which side is the hypotenuse?";
        q.view = { L: 1, marker: false, sideTexts: T, note: scale ? "Not drawn to scale" : "" };
        q.reveal = __spreadProps(__spreadValues({}, q.view), { good: "h" });
        q.explain = "The hypotenuse is always the longest side: ".concat(hn, " = ").concat(T.h, ".");
        q.hint = "No square this time. Which side is longest? Use the numbers.";
      }
      return q;
    },
    context(lv) {
      const S = pick(SCENES), t = makeTri(lv, { rot: 0, a: S.a(), b: S.b(), noShrink: true, dy: S.dy || 0, fill: S.fill });
      setM(t, S.key === "tv" ? pick(["A", "B"]) : "A");
      const sub = lv < 0.35 ? "hyp" : pick(["hyp", "opp", "adj"]), ans = sub === "hyp" ? "h" : Object.keys(t.role).find((k) => t.role[k] === sub);
      const base = { scene: S.key, fop: S.fop, stroke: S.stroke, dash: S.dash };
      return {
        t,
        kind: "choice",
        ask: sub === "hyp" ? S.ask : "".concat(S.ask2, " Using the marked angle, which length is ").concat(sub === "opp" ? "opposite" : "adjacent", "?"),
        view: __spreadProps(__spreadValues({}, base), { angle: sub !== "hyp" }),
        options: shuffle(["h", "a", "b"].map((s) => [s, S.w[s]])),
        answer: ans,
        reveal: __spreadProps(__spreadValues({}, base), { angle: sub !== "hyp", good: ans, labels: sub === "hyp" ? ["h"] : ["h", "a", "b"] }),
        explain: sub === "hyp" ? "The right angle is where ".concat(S.corner, ". ").concat(S.w.h, " is across from it, so it's the hypotenuse.") : sub === "opp" ? "From the marked angle, ".concat(S.w[ans].toLowerCase(), " is across the triangle, so it's opposite.") : "".concat(S.w[ans], " touches the marked angle and isn't the hypotenuse, so it's adjacent."),
        hint: "Spot the right angle first: where does something upright meet something flat?"
      };
    },
    angles(lv) {
      const right = RNG() < 0.55;
      let z;
      if (right) z = 90;
      else if (lv > 0.55 && RNG() < 0.6) z = pick([84, 85, 86, 87, 88, 89, 91, 92, 93, 94, 95]);
      else {
        do
          z = ri(40, 125);
        while (z >= 84 && z <= 96);
      }
      let x, y;
      do {
        x = ri(22, 180 - z - 22);
        y = 180 - z - x;
      } while (y < 20 || x === 90 || y === 90);
      const t = letter(angleTri({ A: x, B: y, C: z }, lv)), L = t.L, hn = sname(t, "h");
      const show = lv < 0.4 ? ["C", "A"] : shuffle(["A", "B", "C"]).slice(0, 2), hid = ["A", "B", "C"].find((k) => !show.includes(k));
      const at = {};
      for (const k of show) at[k] = t.ang[k] + "\xB0";
      const all = { A: t.ang.A + "\xB0", B: t.ang.B + "\xB0", C: t.ang.C + "\xB0" };
      const opts = sideOpts(t);
      opts.push(["none", "Not right-angled"]);
      let ex = hid === "C" || !show.includes("C") ? "Angles add up to 180\xB0, so angle ".concat(L[hid], " = 180 \u2212 ").concat(t.ang[show[0]], " \u2212 ").concat(t.ang[show[1]], " = ").concat(t.ang[hid], "\xB0. ") : "";
      ex += right ? "Angle ".concat(L.C, " is 90\xB0, so the hypotenuse is opposite it: ").concat(hn, ".") : "No angle is exactly 90\xB0, so there's no right angle and no hypotenuse.";
      return {
        t,
        kind: "choice",
        ask: "No square marker here. Is it right-angled? If it is, which side is the hypotenuse?",
        view: { L: 1, marker: false, angTexts: at },
        options: opts,
        answer: right ? "h" : "none",
        reveal: { L: 1, marker: right, angTexts: all, angHot: hid, good: right ? "h" : null, labels: right ? ["h"] : [] },
        explain: ex,
        hint: "Angles in a triangle add up to 180\xB0. Work out the missing one. Is any angle exactly 90\xB0?"
      };
    }
  };
  const SCENES = [
    { key: "ladder", a: () => rnd(0.32, 0.55), b: () => 1, fop: 0.18, dy: -6, ask: "A ladder leans against a wall. Which length is the hypotenuse?", ask2: "A ladder leans against a wall.", corner: "the wall meets the ground", w: { h: "The ladder", a: "Distance from the wall", b: "Height up the wall" } },
    { key: "ramp", a: () => 1, b: () => rnd(0.22, 0.4), fill: "#c58b4a", dy: -8, ask: "A wheelchair ramp goes up to a door. Which length is the hypotenuse?", ask2: "A wheelchair ramp goes up to a door.", corner: "the back of the ramp meets the ground", w: { h: "The sloping surface", a: "The base along the ground", b: "The height of the ramp" } },
    { key: "kite", a: () => rnd(0.7, 1.1), b: () => 1, fop: 0.12, dash: { b: true }, dy: 6, ask: "Someone flies a kite. Which length is the hypotenuse?", ask2: "Someone flies a kite.", corner: "the height line meets the ground", w: { h: "The kite string", a: "Distance along the ground", b: "Height of the kite" } },
    { key: "tv", a: () => 1, b: () => 0.5625, fop: 0, stroke: "#e8eaed", dy: -12, ask: "TV sizes are measured corner to corner. Which length is the hypotenuse?", ask2: "A TV screen is split into a right-angled triangle.", corner: "the bottom corner of the screen is", w: { h: "The diagonal", a: "The width", b: "The height" } }
  ];
  GEN.mixed = (lv) => {
    const k = pick(lv < 0.3 ? ["tap", "spot", "name", "letters"] : ["tap", "spot", "name", "letters", "context", "angles", "letters", "context", "angles"]);
    const q = GEN[k](lv);
    q.type = k;
    return q;
  };
  const MODES = {
    tap: { name: "Tap it", lv: "Level 1", desc: "Click the hypotenuse. Watch out for dashed lines later on." },
    spot: { name: "Arrow check", lv: "Level 2", desc: "The arrow points at a side. Is it the hypotenuse?" },
    name: { name: "Hyp, opp or adj?", lv: "Level 3", desc: "Name the side from the yellow angle. Ready for SOHCAHTOA." },
    letters: { name: "Letters and lengths", lv: "Level 4", desc: "Name sides like PQ. Some have no square, just lengths or a 90\xB0 clue." },
    context: { name: "Real life", lv: "Level 5", desc: "Ladders, ramps, kites and TV screens. Find the hypotenuse in the picture." },
    angles: { name: "Right-angled or not?", lv: "Level 6", desc: "No square marker. Use the angles to decide, then find the hypotenuse." },
    mixed: { name: "Boss round", lv: "All levels", desc: "Everything shuffled together, getting harder as you go.", boss: 1 }
  };
  const TYPE_NAMES = { custom: "Your question", tap: "Tap it", spot: "Arrow check", name: "Hyp, opp or adj", letters: "Letters and lengths", context: "Real life", angles: "Right-angled or not" };
  let sound = true, ac = null;
  function beep(good) {
    if (!sound) return;
    try {
      ac = ac || new AudioContext();
      const t = ac.currentTime, notes = good ? [660, 990] : [220, 165];
      notes.forEach((fr, i) => {
        const o = ac.createOscillator(), g = ac.createGain();
        o.type = good ? "triangle" : "square";
        o.frequency.value = fr;
        g.gain.setValueAtTime(1e-4, t + i * 0.09);
        g.gain.exponentialRampToValueAtTime(good ? 0.18 : 0.07, t + i * 0.09 + 0.01);
        g.gain.exponentialRampToValueAtTime(1e-4, t + i * 0.09 + 0.16);
        o.connect(g).connect(ac.destination);
        o.start(t + i * 0.09);
        o.stop(t + i * 0.09 + 0.18);
      });
    } catch (e) {
    }
  }
  function setSnd() {
    $("snd").innerHTML = sound ? IC.on : IC.off;
    $("snd").setAttribute("aria-label", sound ? "Sound on" : "Sound off");
  }
  function mulberry(a) {
    return function() {
      a |= 0;
      a = a + 1831565813 | 0;
      let t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function customQ(cq) {
    const has = cq && cq.ans != null;
    return {
      custom: true,
      kind: "choice",
      type: "custom",
      ask: cq ? cq.q : "",
      img: !!(cq && cq.img),
      t: null,
      view: {},
      reveal: {},
      options: (cq ? cq.opts : []).map((t, i) => ["o" + i, t]),
      answer: has ? "o" + cq.ans : null,
      explain: has ? "The answer was: " + cq.opts[cq.ans] : "",
      hint: "Read the question twice and check every option before you tap."
    };
  }
  const escH = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  function customStage(q, imgUrl, big) {
    return '<div class="cq'.concat(big ? " big" : "").concat(imgUrl ? " pic" : "", '">').concat(imgUrl ? '<img src="'.concat(escH(imgUrl), '" alt="Picture for this question">') : "").concat(big || !imgUrl ? '<div class="cqt">'.concat(escH(q.ask), "</div>") : "", "</div>");
  }
  function question(mode, seed, i, n, cq) {
    if (mode === "custom") return customQ(cq);
    RNG = mulberry(seed * 7919 + i * 104729 + 1 >>> 0);
    try {
      const lv = n > 1 ? i / (n - 1) : 0, q = GEN[mode](lv);
      q.type = q.type || mode;
      return q;
    } finally {
      RNG = Math.random;
    }
  }
  function sample(mode) {
    const q = mode === "mixed" ? GEN.context(0.2) : GEN[mode](mode === "angles" ? 0.2 : 0.35);
    return q;
  }
  const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  function confetti(n = 140) {
    if (calm()) return;
    const c = document.createElement("canvas");
    c.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:50";
    document.body.appendChild(c);
    const x = c.getContext("2d"), W = c.width = innerWidth * devicePixelRatio, H = c.height = innerHeight * devicePixelRatio, cols = ["#0078d4", "#50e6ff", "#107c10", "#ffb900", "#d83b01", "#8661c5", "#ffffff"];
    const P = Array.from({ length: n }, () => ({ x: W / 2 + (Math.random() - 0.5) * W * 0.3, y: H * 0.35, vx: (Math.random() - 0.5) * W * 0.018, vy: -Math.random() * H * 0.022 - H * 6e-3, r: Math.random() * 6 + 4, c: cols[Math.random() * cols.length | 0], a: Math.random() * 6, s: (Math.random() - 0.5) * 0.3 }));
    const t0 = performance.now();
    (function f2(t) {
      const k = (t - t0) / 2400;
      x.clearRect(0, 0, W, H);
      for (const p of P) {
        p.vy += H * 6e-4;
        p.x += p.vx;
        p.y += p.vy;
        p.a += p.s;
        x.save();
        x.globalAlpha = Math.max(0, 1 - k);
        x.translate(p.x, p.y);
        x.rotate(p.a);
        x.fillStyle = p.c;
        x.fillRect(-p.r * devicePixelRatio, -p.r * devicePixelRatio / 2, p.r * 2 * devicePixelRatio, p.r * devicePixelRatio);
        x.restore();
      }
      if (k < 1) requestAnimationFrame(f2);
      else c.remove();
    })(t0);
  }
  function countUp(el, from, to, ms = 1200) {
    if (calm() || from === to) {
      el.textContent = to;
      return;
    }
    const t0 = performance.now();
    (function f2(t) {
      const k = Math.min(1, (t - t0) / ms), e = 1 - Math.pow(1 - k, 3);
      el.textContent = Math.round(from + (to - from) * e);
      if (k < 1) requestAnimationFrame(f2);
    })(t0);
  }
  function toast(html, ms = 2800) {
    const d = document.createElement("div");
    d.className = "toast";
    d.innerHTML = html;
    document.body.appendChild(d);
    setTimeout(() => d.remove(), ms);
  }
  window.WS = { customQ, customStage, esc: escH, confetti, countUp, toast, GEN, MODES, TYPE_NAMES, draw, question, sample, IC, beep, $, get sound() {
    return sound;
  }, set sound(v) {
    sound = v;
  } };
})();
