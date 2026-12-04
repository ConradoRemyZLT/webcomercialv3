// Web ZLT v9: chat arriba, terreno abajo; según lo que escribís se construye el proyecto (anatomy-style). Escribe web9/.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const SKILL = "/root/.claude/skills/synced/435f2cb0-98a2-40db-8835-dbc69a4d188b_3d632f92-58fd-45cd-a29c-f80e5e552831/anatomy-style";
const k = await import(SKILL + "/kit/iso-kit.mjs");
const G = await import(SKILL + "/kit/lathe.mjs");
const HERE = dirname(fileURLToPath(import.meta.url));
const NOD = await import("./nodo10.mjs");
const OUT = join(HERE, "site");
mkdirSync(join(OUT, "proyectos"), { recursive: true });
const b64 = (f) => readFileSync(join(HERE, "assets", f)).toString("base64");

// ---------------- cámara y helpers (metros) ----------------
const LOT = { x: -12, y: -10, w: 84, d: 66, r: 1.4 };
const W = 1600, H = 900;
const P = k.fitProjection([...k.boxCorners(LOT, -1.4, 0), [10, 10, 16], [50, 30, 16]], W, H, { pad: 40, azimuth: 38, elevation: 30 });
const at = (p) => k.iso(p, P);
const S = (paths, style) => k.solidSvg(paths, style);
const Ln = (d, style) => k.lineSvg(d, style);
const D = (pts, style) => k.dotsSvg(pts, style);
const V = G.viewOf(P);
const depth = (p) => p[0] * V[0] + p[1] * V[1] + p[2] * V[2];
const unit = (v) => { const n = Math.hypot(...v); return v.map((c) => c / n); };
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const sub = (a, b) => a.map((v, i) => v - b[i]);
const add = (a, b) => a.map((v, i) => v + b[i]);
const mul = (a, s) => a.map((v) => v * s);
const len = (a) => Math.hypot(...a);
const box = (x, y, w, d, z, h, style = { tone: "mid" }, steps = 2, bevel = 0) => S(k.slabOf({ x, y, w, d, r: Math.min(w, d) * 0.04 }, z, h, P, steps, bevel), style);
function bar(a, b, w, h, side = [1, 0, 0], style = { tone: "mid" }) {
  const ax = unit(sub(b, a));
  const u = unit(sub(side, mul(ax, side[0] * ax[0] + side[1] * ax[1] + side[2] * ax[2])));
  const v = unit(cross(ax, u));
  return S(G.prismOf(G.frameOf(a, ax, u, v), [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]], 0, len(sub(b, a)), P), style);
}
function sheet(o, e1, e2, t, style) {
  const a = unit(e1), u = unit(e2), v = unit(cross(a, u));
  return S(G.prismOf(G.frameOf(o, a, u, v), [[0, 0], [len(e2), 0], [len(e2), t], [0, t]], 0, len(e1), P), style);
}
const lines = (pairs, style) => Ln(pairs.map(([p, q]) => k.segment(p, q, P)).join(""), style);
const cyl = (x, y, r, z, h, style = { tone: "mid" }, n = 28) => S(k.cylinder(x, y, r, z, h, P, n), style);
const hcyl = (o, axis, r, l, style = { tone: "hi" }) => S(G.solidOf([[0, r], [l, r]], G.frameAlong(o, axis), P), style);
const ball = (c, r) => S(G.sphereOf(c, r, P), { tone: "hi" });
// casa a dos aguas (cumbrera paralela a "along": "x" o "y")
function gableHouse(x, y, w, d, eave, ridge, along = "x", style = { tone: "hi", crease: "lo" }) {
  let s = box(x, y, w, d, 0.3, eave - 0.3, style, 2, 0.04);
  const t = 0.12;
  if (along === "x") {
    const ym = y + d / 2;
    s += sheet([x - 0.3, y - 0.4, eave - 0.05], [0, d / 2 + 0.4, ridge - eave], [w + 0.6, 0, 0], t, { tone: "mid", crease: "none" });
    s += sheet([x - 0.3, ym, ridge], [0, d / 2 + 0.4, -(ridge - eave)], [w + 0.6, 0, 0], t, { tone: "mid", crease: "none" });
    const ribs = []; for (let i = 0.4; i < w + 0.5; i += 0.4) ribs.push([[x - 0.3 + i, ym, ridge + t], [x - 0.3 + i, y + d + 0.4, eave + t - 0.05]]);
    s += lines(ribs, { tone: "faint" });
    s += `<path class="iso-solid gable" d="${k.pathOf([at([x + w, y, eave]), at([x + w, y + d, eave]), at([x + w, ym, ridge])], true)}"/>`;
  } else {
    const xm = x + w / 2;
    s += sheet([x - 0.4, y - 0.3, eave - 0.05], [w / 2 + 0.4, 0, ridge - eave], [0, d + 0.6, 0], t, { tone: "mid", crease: "none" });
    s += sheet([xm, y - 0.3, ridge], [w / 2 + 0.4, 0, -(ridge - eave)], [0, d + 0.6, 0], t, { tone: "mid", crease: "none" });
    const ribs = []; for (let i = 0.4; i < d + 0.5; i += 0.4) ribs.push([[xm, y - 0.3 + i, ridge + t], [x + w + 0.4, y - 0.3 + i, eave + t - 0.05]]);
    s += lines(ribs, { tone: "faint" });
    s += `<path class="iso-solid gable" d="${k.pathOf([at([x, y + d, eave]), at([x + w, y + d, eave]), at([xm, y + d, ridge])], true)}"/>`;
  }
  return s;
}
const win = (x, y, z, w, h, face) => face === "y" ? box(x, y - 0.06, w, 0.12, z, h, { tone: "lo", crease: "none" }) + lines([[[x + w / 2, y + 0.07, z], [x + w / 2, y + 0.07, z + h]]], { tone: "hi" }) : box(x - 0.06, y, 0.12, w, z, h, { tone: "lo", crease: "none" }) + lines([[[x + 0.07, y + w / 2, z], [x + 0.07, y + w / 2, z + h]]], { tone: "hi" });
const tree = (x, y, h = 5) => cyl(x, y, 0.18, 0, h * 0.45, { tone: "lo" }, 12) + S(G.sphereOf([x, y, h * 0.7], h * 0.3, P), { tone: "mid" }) + S(G.sphereOf([x + h * 0.12, y - h * 0.08, h * 0.85], h * 0.18, P), { tone: "mid" });
const post = (x, y, h, w = 0.18) => box(x - w / 2, y - w / 2, w, w, 0, h, { tone: "mid" });

// ---------------- modelos ----------------
const MODELS = {};
function model(id) { const m = { id, parts: [], steps: [] }; MODELS[id] = m; return m; }
function put(m, step, key, svg) { m.parts.push({ step, key, svg }); }

// ===== NODO: nave industrial 30 x 48 =====
{
  const m = model("nodo");
  m.steps = ["bases", "platea", "columnas", "vigas del pórtico", "correas", "chapa de techo (fondo)", "chapa de techo (frente)", "cerramientos", "andenes y portones", "camión en el andén", "cartel"];
  const OX = 6, OY = 4, L = 48, SPAN = 30, BAY = 6, EAVE = 9, RIDGE = 10.5;
  const rz = (y) => EAVE + (RIDGE - EAVE) * (1 - Math.abs(y - SPAN / 2) / (SPAN / 2));
  const cols = []; for (let i = 0; i <= 8; i++) for (const y of [0, SPAN]) cols.push([i * BAY, y]);
  for (const [x, y] of cols) put(m, 1, -9e5 + depth([OX + x, OY + y, 0]), box(OX + x - 0.9, OY + y - 0.9, 1.8, 1.8, -0.3, 0.32, { tone: "lo" }) + D([[-0.2, -0.25], [0.2, -0.25], [-0.2, 0.25], [0.2, 0.25]].map(([a, b]) => at([OX + x + a, OY + y + b, 0.03])), { size: 0.7, tone: "hi" }));
  for (let i = 0; i < 8; i++) for (let j = 0; j < 5; j++) put(m, 2, -8e5 + depth([OX + i * 6 + 3, OY + j * 6 + 3, 0]), box(OX + i * BAY + 0.02, OY + j * 6 + 0.02, BAY - 0.04, 5.96, 0, 0.15, { tone: "hi", crease: "lo" }));
  for (const [x, y] of cols) put(m, 3, depth([OX + x, OY + y, 4]), box(OX + x - 0.15, OY + y - 0.2, 0.3, 0.4, 0.15, EAVE - 0.15) + lines([[[OX + x + 0.15, OY + y - 0.12, 0.2], [OX + x + 0.15, OY + y - 0.12, EAVE - 0.1]]], { tone: "faint" }));
  for (let i = 0; i <= 8; i++) for (const [y0, y1] of [[0, 15], [SPAN, 15]]) put(m, 4, depth([OX + i * BAY, OY + (y0 + y1) / 2, 10]), bar([OX + i * BAY, OY + y0, EAVE + 0.3], [OX + i * BAY, OY + y1, RIDGE + 0.3], 0.25, 0.6) + bar([OX + i * BAY, OY + y0, EAVE - 0.6], [OX + i * BAY, OY + y0 + (y1 > y0 ? 1.6 : -1.6), EAVE + 0.15], 0.2, 0.3));
  for (let j = 0; j <= 7; j++) for (const yy of [0.4 + j * 14.6 / 7, SPAN - 0.4 - j * 14.6 / 7]) put(m, 5, 1e5 + depth([OX + 24, OY + yy, rz(yy)]), bar([OX, OY + yy, rz(yy) + 0.72], [OX + L, OY + yy, rz(yy) + 0.72], 0.08, 0.2, [0, 1, 0], { tone: "hi", crease: "lo" }));
  put(m, 5, 2e5, lines([[[OX, OY, rz(0) + 0.65], [OX + BAY, OY + 15, RIDGE + 0.65]], [[OX + BAY, OY, rz(0) + 0.65], [OX, OY + 15, RIDGE + 0.65]], [[OX + L - BAY, OY + 15, RIDGE + 0.65], [OX + L, OY + SPAN, EAVE + 0.65]], [[OX + L, OY + 15, RIDGE + 0.65], [OX + L - BAY, OY + SPAN, EAVE + 0.65]]], { tone: "mid" }));
  for (let b = 0; b < 8; b++) for (const side of [0, 1]) {
    if (b >= (side ? 5 : 7)) continue;
    const yE = side ? SPAN + 0.4 : -0.4;
    const o = [OX + b * BAY, OY + yE, EAVE + 0.9], r = [OX + b * BAY, OY + 15, RIDGE + 0.94];
    let s = sheet(o, sub(r, o), [BAY, 0, 0], 0.05, { tone: "mid", crease: "none" });
    const ribs = []; for (let q = 0.3; q < BAY; q += 0.3) ribs.push([add(o, [q, 0, 0.06]), add(r, [q, 0, 0.06])]);
    s += lines(ribs, { tone: b % 2 ? "faint" : "lo" });
    if (b % 2) { const a1 = add(o, mul(sub(r, o), 0.35)), a2 = add(o, mul(sub(r, o), 0.65)); s += `<path class="skylight" d="${k.pathOf([at(add(a1, [0.6, 0, 0.08])), at(add(a1, [BAY - 0.6, 0, 0.08])), at(add(a2, [BAY - 0.6, 0, 0.08])), at(add(a2, [0.6, 0, 0.08]))], true)}"/>`; }
    put(m, side ? 7 : 6, 3e5 + side * 1e4 + depth([OX + b * BAY, OY + 15, 10]), s);
  }
  for (let b = 0; b < 8; b++) {
    put(m, 8, -7e5 + depth([OX + b * BAY + 3, OY - 0.5, 4]), box(OX + b * BAY + 0.02, OY - 0.45, BAY - 0.04, 0.2, 0, 1.8, { tone: "lo" }) + sheet([OX + b * BAY, OY - 0.5, 1.8], [0, 0, 7.6], [BAY, 0, 0], -0.04, { tone: "mid", crease: "none" }) + lines(Array.from({ length: 19 }, (_, j) => [[OX + b * BAY + 0.3 + j * 0.3, OY - 0.52, 1.85], [OX + b * BAY + 0.3 + j * 0.3, OY - 0.52, 9.3]]), { tone: "faint" }));
    put(m, 8, 7e5 + depth([OX + b * BAY + 3, OY + SPAN, 2]), box(OX + b * BAY + 0.02, OY + SPAN + 0.25, BAY - 0.04, 0.2, 0, b >= 4 ? 1.2 : 1.8, { tone: "lo" }) + (b < 3 ? sheet([OX + b * BAY, OY + SPAN + 0.5, 1.8], [0, 0, 7.6], [BAY, 0, 0], 0.04, { tone: "mid", crease: "none" }) + lines(Array.from({ length: 19 }, (_, j) => [[OX + b * BAY + 0.3 + j * 0.3, OY + SPAN + 0.56, 1.85], [OX + b * BAY + 0.3 + j * 0.3, OY + SPAN + 0.56, 9.3]]), { tone: "faint" }) : ""));
  }
  {
    const pts = [[OX - 0.5, OY, 0], [OX - 0.5, OY + SPAN, 0], [OX - 0.5, OY + SPAN, EAVE + 0.4], [OX - 0.5, OY + 15, RIDGE + 0.4], [OX - 0.5, OY, EAVE + 0.4]];
    const ribs = []; for (let y = 0.3; y < SPAN; y += 0.3) ribs.push([[OX - 0.52, OY + y, 0.2], [OX - 0.52, OY + y, rz(y) + 0.3]]);
    put(m, 8, -7.5e5, `<g class="iso-solid"><path class="iso-fill" d="${k.pathOf(pts.map(at), true)}"/><path class="iso-shade" data-shade="1" d="${k.pathOf(pts.map(at), true)}"/>${lines(ribs, { tone: "faint" })}<path class="iso-line iso-edge" data-tone="mid" d="${k.pathOf(pts.map(at), true)}"/></g>`);
  }
  for (const b of [4, 5, 6, 7]) {
    const cx = OX + b * BAY + 3, y = OY + SPAN + 0.45;
    let s = box(cx - 2.6, y, 5.2, 3.2, 0, 1.2, { tone: "lo" }) + sheet([cx - 2.4, y + 0.05, 1.2], [0, 3, 0], [4.8, 0, 0], 0.05, { tone: "hi", crease: "lo" });
    for (const dx of [-2.2, 2.2]) s += box(cx + dx - 0.12, y - 0.1, 0.24, 0.24, 1.2, 4.8);
    s += sheet([cx - 2.2, y, 4.2], [0, 0, 1.8], [4.4, 0, 0], 0.08, { tone: "mid", crease: "none" }) + lines([0.45, 0.9, 1.35].map((h) => [[cx - 2.2, y + 0.1, 4.2 + h], [cx + 2.2, y + 0.1, 4.2 + h]]), { tone: "lo" }) + bar([cx - 2.4, y, 6.05], [cx + 2.4, y, 6.05], 0.4, 0.4, [0, 1, 0]);
    put(m, 9, 8e5 + depth([cx, y + 2, 1]), s);
  }
  put(m, 9, 7.5e5, box(OX + 22, OY + SPAN + 4, 26, 12, 0, 0.04, { tone: "lo", crease: "none" }) + lines([27, 33, 39, 45].map((x) => [[OX + x, OY + SPAN + 5, 0.05], [OX + x, OY + SPAN + 15, 0.05]]), { tone: "hi" }));
  {
    const tx = OX + 39, ty = OY + SPAN + 4.2;
    let s = box(tx - 1.25, ty, 2.5, 13.6, 1.2, 2.8, { tone: "hi", crease: "lo" }) + box(tx - 1.25, ty + 14, 2.5, 2.4, 0.6, 2.6);
    for (const yy of [ty + 1.2, ty + 2.4, ty + 11.5, ty + 15.2]) for (const xx of [tx - 1.25, tx + 1.05]) s += S(G.disc(0, 0.2, 0.5, G.frameAlong([xx, yy, 0.5], [1, 0, 0]), P), { tone: "lo" });
    s += k.faceTextSvg(k.sideMatrix([tx + 1.25, ty + 4], 3.4, P, "right"), "ZLT", { size: 1.2, tone: "hi" });
    put(m, 10, 9e5, s);
  }
  put(m, 11, 9.5e5, post(OX - 4, OY + SPAN + 8, 4) + post(OX - 1, OY + SPAN + 8, 4) + sheet([OX - 4.2, OY + SPAN + 8.1, 2.4], [0, 0, 1.6], [3.4, 0, 0], 0.1, { tone: "hi", crease: "lo" }) + k.faceTextSvg(k.sideMatrix([OX - 3.8, OY + SPAN + 8.25], 3.4, P, "left"), "NODO", { size: 0.9, tone: "hi" }));
}

// ===== ÁLAMOS: complejo de viviendas =====
{
  const m = model("alamos");
  m.steps = ["plateas", "muros (fila de atrás)", "muros (fila de adelante)", "techos", "puertas y ventanas", "calle interna y veredas", "tanque de agua", "luminarias", "árboles", "cerco perimetral", "portal y cartel"];
  const houses = [];
  for (let r = 0; r < 2; r++) for (let c = 0; c < 5; c++) houses.push({ x: 2 + c * 11, y: 4 + r * 22, r });
  houses.sort((a, b) => depth([a.x + 4, a.y + 5, 0]) - depth([b.x + 4, b.y + 5, 0]));
  for (const h of houses) {
    const kk = depth([h.x + 4, h.y + 5, 2]);
    put(m, 1, -9e5 + kk, box(h.x - 0.4, h.y - 0.4, 8.8, 12.8, 0, 0.3, { tone: "lo" }));
    put(m, h.r === 0 ? 2 : 3, kk, box(h.x, h.y, 8, 12, 0.3, 2.6, { tone: "hi", crease: "lo" }, 2, 0.03));
    put(m, 4, kk + 0.5, gableHouse(h.x, h.y, 8, 12, 2.9, 4.3, "y"));
    put(m, 5, kk + 1, win(h.x + 3.2, h.y + 12, 0.3, 1.1, 2.1, "y") + win(h.x + 0.8, h.y + 12, 1.2, 1.6, 1.1, "y") + win(h.x + 5.6, h.y + 12, 1.2, 1.6, 1.1, "y") + win(h.x + 8, h.y + 2, 1.2, 1.6, 1.1, "x") + win(h.x + 8, h.y + 7, 1.2, 1.6, 1.1, "x") + box(h.x + 7, h.y + 3, 0.9, 0.9, 4.0, 0.6, { tone: "lo" }));
    put(m, 6, -6e5 + kk, box(h.x + 2.8, h.y + 12, 2, 4, 0, 0.08, { tone: "hi", crease: "none" }));
  }
  put(m, 6, -6.5e5, box(0, 20.2, 56, 5.6, 0, 0.06, { tone: "lo", crease: "none" }) + lines([[[1, 23, 0.07], [55, 23, 0.07]]], { tone: "hi", dashed: true }));
  put(m, 7, 8e5, cyl(60, 4, 0.25, 0, 7, { tone: "mid" }, 12) + cyl(62, 4, 0.25, 0, 7, { tone: "mid" }, 12) + cyl(60, 6, 0.25, 0, 7, { tone: "mid" }, 12) + cyl(62, 6, 0.25, 0, 7, { tone: "mid" }, 12) + lines([[[60, 4, 2], [62, 6, 5]], [[62, 4, 2], [60, 6, 5]]], { tone: "lo" }) + cyl(61, 5, 1.8, 7, 2.6, { tone: "hi", crease: "lo" }, 40));
  for (let c = 0; c < 6; c++) put(m, 8, 7e5 + depth([1 + c * 11, 20.6, 3]), post(1 + c * 11, 20.6, 4.5, 0.12) + bar([1 + c * 11, 20.6, 4.5], [1 + c * 11, 21.6, 4.6], 0.12, 0.12, [1, 0, 0]) + box(1 + c * 11 - 0.25, 21.5, 0.5, 0.3, 4.35, 0.15, { tone: "hi" }));
  for (const [x, y] of [[-3, 2], [-3, 12], [-3, 30], [-3, 40], [58, 30], [58, 42], [12, 44], [34, 46]]) put(m, 9, 6e5 + depth([x, y, 3]), tree(x, y, 5));
  const fence = []; for (let x = -6; x <= 66; x += 3) fence.push([[x, -4, 0], [x, -4, 1.8]]); for (let y = -4; y <= 50; y += 3) fence.push([[-6, y, 0], [-6, y, 1.8]]);
  fence.push([[-6, -4, 1.6], [66, -4, 1.6]], [[-6, -4, 1.6], [-6, 50, 1.6]], [[-6, -4, 0.8], [66, -4, 0.8]], [[-6, -4, 0.8], [-6, 50, 0.8]]);
  put(m, 10, -9.5e5, lines(fence, { tone: "lo" }));
  put(m, 11, 9e5, box(-6.5, 21, 0.6, 0.6, 0, 4.2) + box(-6.5, 25, 0.6, 0.6, 0, 4.2) + bar([-6.2, 20.8, 4.4], [-6.2, 25.8, 4.4], 0.5, 0.6, [1, 0, 0], { tone: "hi", crease: "lo" }) + k.faceTextSvg(k.sideMatrix([-6.5, 21.4], 4.55, P, "right"), "ÁLAMOS", { size: 0.7, tone: "hi" }));
}

// ===== PIVM: parque industrial =====
function park(m, label) {
  m.steps = ["calle principal", "calles internas", "cordones y veredas", "lotes amojonados", "postes de la red eléctrica", "tendido eléctrico", "tanque de agua", "nave en el lote 1", "nave en el lote 2", "nave en el lote 3", "árboles", "portal de acceso"];
  put(m, 1, -9e5, box(-8, 20, 76, 6, 0, 0.06, { tone: "lo", crease: "none" }) + lines([[[-7, 23, 0.07], [67, 23, 0.07]]], { tone: "hi", dashed: true }));
  put(m, 2, -8.9e5, box(18, -6, 6, 26, 0, 0.06, { tone: "lo", crease: "none" }) + box(42, 26, 6, 26, 0, 0.06, { tone: "lo", crease: "none" }));
  put(m, 3, -8.8e5, Ln(k.planOutline({ x: -8, y: 19.6, w: 76, d: 6.8, r: 0.2 }, 0.12, P, 2), { tone: "mid" }) + Ln(k.planOutline({ x: 17.6, y: -6, w: 6.8, d: 26, r: 0.2 }, 0.12, P, 2) + k.planOutline({ x: 41.6, y: 26, w: 6.8, d: 26, r: 0.2 }, 0.12, P, 2), { tone: "mid" }));
  const lots = [];
  for (const [x0, x1] of [[-6, 6], [6, 17], [25, 40], [49, 64]]) for (const [y0, y1] of [[-6, 19], [27, 50]]) lots.push([x0, y0, x1 - x0, y1 - y0]);
  const mojones = []; let lotLines = "";
  lots.forEach(([x, y, w, d]) => { lotLines += k.planOutline({ x: x + 0.4, y: y + 0.4, w: w - 0.8, d: d - 0.8, r: 0.01 }, 0.02, P, 1); for (const [a, b] of [[x + 0.4, y + 0.4], [x + w - 0.4, y + 0.4], [x + 0.4, y + d - 0.4], [x + w - 0.4, y + d - 0.4]]) mojones.push([a, b]); });
  put(m, 4, -8.7e5, Ln(lotLines, { tone: "lo", dashed: true }) + mojones.sort((a, b) => depth([...a, 0]) - depth([...b, 0])).map(([a, b]) => box(a - 0.15, b - 0.15, 0.3, 0.3, 0, 0.6, { tone: "hi" })).join(""));
  const poles = []; for (let x = -6; x <= 66; x += 12) poles.push([x, 19.2]);
  poles.forEach(([x, y]) => put(m, 5, 5e5 + depth([x, y, 4]), cyl(x, y, 0.16, 0, 9, { tone: "mid" }, 12) + bar([x, y - 1, 8.6], [x, y + 1, 8.6], 0.15, 0.15, [1, 0, 0])));
  const wires = []; for (let i = 0; i < poles.length - 1; i++) for (const dy of [-0.9, 0, 0.9]) wires.push([[poles[i][0], poles[i][1] + dy, 8.75], [poles[i + 1][0], poles[i + 1][1] + dy, 8.75]]);
  put(m, 6, 6e5, lines(wires, { tone: "lo" }));
  put(m, 7, 6.5e5 + depth([3, 44, 5]), [[1.5, 42.5], [4.5, 42.5], [1.5, 45.5], [4.5, 45.5]].map(([x, y]) => cyl(x, y, 0.22, 0, 9, { tone: "mid" }, 12)).join("") + lines([[[1.5, 42.5, 3], [4.5, 45.5, 7]], [[4.5, 42.5, 3], [1.5, 45.5, 7]]], { tone: "lo" }) + cyl(3, 44, 2.4, 9, 3, { tone: "hi", crease: "lo" }, 40));
  const sheds = [[27, -3, 12, 18], [51, 30, 12, 16], [27, 30, 12, 16]];
  sheds.forEach(([x, y, w, d], i) => put(m, 8 + i, depth([x + w / 2, y + d / 2, 3]), gableHouse(x, y, w, d, 6, 7.2, "y", { tone: "hi", crease: "lo" }) + box(x + w / 2 - 1.8, y + d - 0.02, 3.6, 0.1, 0.3, 4.2, { tone: "lo", crease: "none" })));
  for (const [x, y] of [[-4, 17], [8, 17], [27, 17], [52, 17], [8, 29], [64, 29], [-4, 48]]) put(m, 11, 4e5 + depth([x, y, 3]), tree(x, y, 4.5));
  put(m, 12, 9e5, box(-9, 19.2, 0.8, 0.8, 0, 5.5) + box(-9, 26, 0.8, 0.8, 0, 5.5) + bar([-8.6, 19, 5.7], [-8.6, 27, 5.7], 0.6, 0.8, [1, 0, 0], { tone: "hi", crease: "lo" }) + k.faceTextSvg(k.sideMatrix([-9, 19.6], 5.9, P, "right"), label, { size: 0.75, tone: "hi" }));
}
park(model("pivm"), "PIVM · PARQUE INDUSTRIAL");
park(model("pim"), "PIM · SAN JUAN");

// ===== DATA CENTER =====
{
  const m = model("datacenter");
  m.steps = ["platea", "estructura", "muros", "piso técnico", "racks (fila 1)", "racks (fila 2)", "racks (fila 3)", "racks (fila 4)", "bandejas de cables", "techo", "enfriadores (chillers)", "generadores", "subestación transformadora", "tanque de combustible", "cerco de seguridad"];
  const X0 = 6, Y0 = 6, BW = 36, BD = 24, HH = 6;
  put(m, 1, -9e5, box(X0 - 0.5, Y0 - 0.5, BW + 1, BD + 1, 0, 0.3, { tone: "lo" }));
  const cols = []; for (let i = 0; i <= 6; i++) for (const y of [0, BD]) cols.push([X0 + i * 6, Y0 + y]);
  cols.forEach(([x, y]) => put(m, 2, depth([x, y, 3]) - 50, box(x - 0.2, y - 0.2, 0.4, 0.4, 0.3, HH)));
  put(m, 2, 50, bar([X0, Y0, HH + 0.2], [X0 + BW, Y0, HH + 0.2], 0.3, 0.5, [0, 1, 0]) + bar([X0, Y0 + BD, HH + 0.2], [X0 + BW, Y0 + BD, HH + 0.2], 0.3, 0.5, [0, 1, 0]));
  put(m, 3, -8e5, box(X0 - 0.3, Y0 - 0.3, BW + 0.6, 0.3, 0.3, HH, { tone: "mid" }) + box(X0 - 0.3, Y0, 0.3, BD, 0.3, HH, { tone: "mid" }) + box(X0, Y0 + BD, BW, 0.3, 0.3, 1.2, { tone: "mid" }));
  put(m, 4, -7e5, box(X0 + 0.5, Y0 + 0.5, BW - 1, BD - 1, 0.3, 0.6, { tone: "hi", crease: "lo" }) + Ln(Array.from({ length: 30 }, (_, i) => k.lineOnTop([X0 + 1 + i * 1.2, Y0 + 0.6], [X0 + 1 + i * 1.2, Y0 + BD - 0.6], 0.9, P)).join(""), { tone: "faint" }));
  for (let row = 0; row < 4; row++) {
    const y = Y0 + 3 + row * 5;
    const racks = []; for (let i = 0; i < 14; i++) racks.push(X0 + 3 + i * 0.62 * 3.6);
    let s = "";
    racks.forEach((x) => { s += box(x, y, 2.1, 1.2, 0.9, 2.3, { tone: "mid" }, 2, 0.02) + lines([[[x + 0.1, y + 1.21, 1.1], [x + 0.1, y + 1.21, 3.0]], [[x + 2.0, y + 1.21, 1.1], [x + 2.0, y + 1.21, 3.0]]], { tone: "lo" }) + D(Array.from({ length: 5 }, (_, j) => at([x + 0.3 + j * 0.35, y + 1.21, 2.8])), { size: 0.5, tone: "lit" }); });
    put(m, 5 + row, 1e3 * row + depth([X0 + 18, y, 2]), s);
  }
  put(m, 9, 5e3, lines(Array.from({ length: 4 }, (_, r) => [[X0 + 2, Y0 + 3.6 + r * 5, 4.2], [X0 + 34, Y0 + 3.6 + r * 5, 4.2]]).concat(Array.from({ length: 4 }, (_, r) => [[X0 + 2, Y0 + 4.2 + r * 5, 4.2], [X0 + 34, Y0 + 4.2 + r * 5, 4.2]])), { tone: "mid" }));
  put(m, 10, 3e5, sheet([X0 - 0.3, Y0 - 0.3, HH + 0.45], [0, 12, 0], [BW + 0.6, 0, 0], 0.3, { tone: "hi", crease: "lo" }) + lines(Array.from({ length: 12 }, (_, i) => [[X0 + i * 3, Y0, HH + 0.8], [X0 + i * 3, Y0 + 11.6, HH + 0.8]]), { tone: "faint" }));
  for (let i = 0; i < 3; i++) {
    const x = X0 + 4 + i * 10, y = Y0 - 6;
    put(m, 11, -9.2e5 + i, box(x, y, 8, 3.2, 0, 2.6, { tone: "hi", crease: "lo" }, 2, 0.03) + [1.6, 4, 6.4].map((dx) => k.ring(x + dx, y + 1.6, 1.1, 2.6, P, 28)).reduce((a, d) => a + Ln(d, { tone: "lo" }), "") + D([1.6, 4, 6.4].map((dx) => at([x + dx, y + 1.6, 2.6])), { size: 0.8, tone: "mid" }));
  }
  for (let i = 0; i < 2; i++) {
    const x = X0 + BW + 4, y = Y0 + 2 + i * 7;
    put(m, 12, 6e5 + depth([x, y, 2]), box(x, y, 3.2, 6, 0, 2.8, { tone: "mid" }, 2, 0.03) + lines(Array.from({ length: 8 }, (_, j) => [[x + 3.21, y + 0.6 + j * 0.6, 0.6], [x + 3.21, y + 0.6 + j * 0.6, 2.2]]), { tone: "lo" }) + cyl(x + 1, y + 1, 0.25, 2.8, 1.6, { tone: "lo" }, 12));
  }
  put(m, 13, 6.5e5 + depth([X0 + BW + 6, Y0 + 19, 2]), box(X0 + BW + 4, Y0 + 17, 4, 4, 0, 2.6, { tone: "mid" }) + lines(Array.from({ length: 6 }, (_, j) => [[X0 + BW + 8.01, Y0 + 17.4 + j * 0.6, 0.4], [X0 + BW + 8.01, Y0 + 17.4 + j * 0.6, 2.2]]), { tone: "lo" }) + [0, 1, 2].map((j) => cyl(X0 + BW + 5 + j, Y0 + 19, 0.18, 2.6, 0.9, { tone: "hi" }, 12)).join(""));
  put(m, 14, 7e5 + depth([X0 + BW + 6, Y0 + 26, 1]), [0, 1].map((j) => box(X0 + BW + 4.6 + j * 2.6, Y0 + 24.2, 0.4, 0.4, 0, 0.8, { tone: "lo" })).join("") + hcyl([X0 + BW + 4, Y0 + 24.6, 1.8], [1, 0, 0], 1.1, 6));
  const fence = []; for (let x = X0 - 9; x <= X0 + BW + 12; x += 2.5) fence.push([[x, Y0 - 9, 0], [x, Y0 - 9, 2.4]]); for (let y = Y0 - 9; y <= Y0 + BD + 8; y += 2.5) fence.push([[X0 - 9, y, 0], [X0 - 9, y, 2.4]]);
  fence.push([[X0 - 9, Y0 - 9, 2.2], [X0 + BW + 12, Y0 - 9, 2.2]], [[X0 - 9, Y0 - 9, 2.2], [X0 - 9, Y0 + BD + 8, 2.2]], [[X0 - 9, Y0 - 9, 1.1], [X0 + BW + 12, Y0 - 9, 1.1]], [[X0 - 9, Y0 - 9, 1.1], [X0 - 9, Y0 + BD + 8, 1.1]]);
  put(m, 15, -9.9e5, lines(fence, { tone: "lo" }));
}

// ===== FyB: estación de GNC y compresión =====
{
  const m = model("gnc");
  m.steps = ["playón de hormigón", "columnas del techo", "techo (canopy)", "islas de carga", "surtidores", "sala de compresores", "compresor y cañerías", "cascada de cilindros", "planta reguladora de gas", "venteo", "sala de control", "cartel"];
  const CX = 14, CY = 10;
  put(m, 1, -9e5, box(4, 2, 52, 40, 0, 0.2, { tone: "hi", crease: "lo" }) + Ln(Array.from({ length: 8 }, (_, i) => k.lineOnTop([4 + i * 6.5, 2.2], [4 + i * 6.5, 41.8], 0.2, P)).join(""), { tone: "faint" }));
  const cc = []; for (const x of [CX, CX + 12, CX + 24]) for (const y of [CY, CY + 14]) cc.push([x, y]);
  cc.forEach(([x, y]) => put(m, 2, depth([x, y, 3]), cyl(x, y, 0.3, 0.2, 5.8, { tone: "mid" }, 16)));
  put(m, 3, 5e5, box(CX - 3, CY - 3, 30, 20, 6, 0.9, { tone: "hi", crease: "lo" }, 2, 0.05) + Ln(k.planOutline({ x: CX - 2.6, y: CY - 2.6, w: 29.2, d: 19.2, r: 0.1 }, 6.9, P, 1), { tone: "faint" }) + lines([[[CX - 3, CY + 17.01, 6.4], [CX + 27, CY + 17.01, 6.4]]], { tone: "lit" }));
  for (const x of [CX + 6, CX + 18]) for (const y of [CY + 2, CY + 9]) {
    put(m, 4, -5e5 + depth([x, y, 0]), box(x - 1.2, y - 2.5, 2.4, 5, 0.2, 0.25, { tone: "lo" }));
    put(m, 5, depth([x, y, 1.5]), box(x - 0.5, y - 1, 1, 2, 0.45, 2.3, { tone: "hi", crease: "lo" }, 2, 0.03) + box(x - 0.55, y - 1.05, 1.1, 2.1, 2.75, 0.25, { tone: "mid" }) + lines([[[x + 0.51, y - 0.6, 1.6], [x + 0.51, y + 0.6, 1.6]]], { tone: "lo" }) + D([at([x + 0.51, y, 2.1])], { size: 0.7, tone: "lit" }));
  }
  const RX = 6, RY = 32;
  put(m, 6, 6e5 + depth([RX + 5, RY + 2, 2]), box(RX, RY, 12, 5, 0.2, 3.2, { tone: "mid" }, 2, 0.03) + lines(Array.from({ length: 10 }, (_, j) => [[RX + 0.8 + j * 1.1, RY + 5.01, 1.2], [RX + 0.8 + j * 1.1, RY + 5.01, 2.8]]), { tone: "lo" }));
  put(m, 7, 6.1e5 + depth([RX + 5, RY + 2, 4]), box(RX + 2, RY + 1, 3, 2.4, 3.4, 0.4, { tone: "lo" }) + bar([RX + 12, RY + 2.5, 1.4], [RX + 16, RY + 2.5, 1.4], 0.25, 0.25, [0, 1, 0], { tone: "hi" }) + bar([RX + 16, RY + 2.5, 1.4], [RX + 16, CY + 18, 1.4], 0.25, 0.25, [1, 0, 0], { tone: "hi" }) + ball([RX + 16, RY + 2.5, 1.4], 0.35));
  const cyls = []; for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) cyls.push([RX + 22, RY + 0.6 + c * 1.1, 0.8 + r * 1.1]);
  put(m, 8, 6.2e5 + depth([RX + 25, RY + 2, 2]), box(RX + 21.6, RY, 0.3, 4.8, 0.2, 3.6, { tone: "lo" }) + box(RX + 28.2, RY, 0.3, 4.8, 0.2, 3.6, { tone: "lo" }) + cyls.sort((a, b) => depth(a) - depth(b)).map((p) => hcyl(p, [1, 0, 0], 0.45, 6.6)).join(""));
  put(m, 9, 6.3e5 + depth([50, 36, 1]), box(46, 32, 8, 6, 0.2, 0.3, { tone: "lo" }) + bar([46, 35, 1.2], [54, 35, 1.2], 0.35, 0.35, [0, 1, 0], { tone: "hi" }) + [48, 50.5, 53].map((x) => ball([x, 35, 1.2], 0.5) + cyl(x, 35, 0.12, 1.7, 0.6, { tone: "mid" }, 10) + bar([x - 0.5, 35, 2.35], [x + 0.5, 35, 2.35], 0.1, 0.1, [0, 1, 0], { tone: "lo" })).join("") + bar([54, 35, 1.2], [58, 35, 1.2], 0.35, 0.35, [0, 1, 0], { tone: "hi" }));
  put(m, 10, 6.4e5 + depth([44, 40, 4]), cyl(44, 40, 0.2, 0.2, 9, { tone: "mid" }, 12) + cyl(44, 40, 0.35, 9.2, 0.3, { tone: "hi" }, 12));
  put(m, 11, 6.5e5 + depth([46, 8, 2]), gableHouse(42, 4, 10, 7, 3.2, 4.2, "x", { tone: "hi", crease: "lo" }) + win(42 + 10, 4 + 2, 1, 2.5, 1.2, "x") + win(43 + 2, 11, 1.1, 2.2, 1.2, "y"));
  put(m, 12, 9e5, box(1, 30, 0.6, 0.6, 0, 6) + sheet([1.3, 28.8, 4.2], [0, 0, 2.6], [0, 3, 0], 0.3, { tone: "hi", crease: "lo" }) + k.faceTextSvg(k.sideMatrix([1.6, 29.2], 6.3, P, "right"), "GNC", { size: 1.3, tone: "hi" }));
}

// ---------------- SVG por modelo ----------------
const UP = k.axisVector(P, [0, 0, 1]);
const base = [];
base.push(`<path class="iso-halo" d="${k.haloOf(LOT, -1.8, 1.4, P)}"/>`);
for (const [x, y] of k.corners(LOT, 3).sort((a, b) => depth([...a, 0]) - depth([...b, 0]))) base.push(S(k.cylinder(x, y, 1.4, -1.8, 0.4, P, 24), { tone: "lo" }));
base.push(S(k.slabOf(LOT, -1.4, 1.4, P, 8, 0.3), { tone: "mid" }), Ln(k.planOutline(k.insetPlan(LOT, 1.4), 0, P, 8), { tone: "lo" }));
{
  const t = k.topTicks(-8, 68, 1, 5, LOT.y + LOT.d - 4.2, 0, [0.6, 1.4], P);
  base.push(S(k.slabOf({ x: -9, y: LOT.y + LOT.d - 4.6, w: 78, d: 2.2, r: 0.2 }, 0, 0.05, P, 2), { tone: "lo", crease: "none" }), Ln(t.minor, { tone: "lo" }), Ln(t.major, { tone: "mid" }));
  base.push(D(k.corners(LOT, 1.2).map(([x, y]) => at([x, y, 0])), { size: 0.7 }));
}
// pasos comunes: replanteo, limpieza y nivelación, obrador
const common = [];
common.push({ step: 1, key: -9.99e5, svg: Ln(k.pathOf([at([-6, -5, 0.8]), at([66, -5, 0.8]), at([66, 50, 0.8]), at([-6, 50, 0.8])], true), { tone: "mid", dashed: true }) + [[-6, -5], [66, -5], [-6, 50], [66, 50]].map(([x, y]) => box(x - 0.15, y - 0.15, 0.3, 0.3, 0, 1)).join("") });
common.push({ step: 2, key: -9.98e5, svg: Ln(Array.from({ length: 12 }, (_, i) => k.lineOnTop([-6 + i * 6.5, -5], [-6 + i * 6.5, 50], 0.01, P)).join(""), { tone: "faint", dashed: true }) });
common.push({ step: 3, key: 9.9e5, svg: box(LOT.x + LOT.w - 16, LOT.y + LOT.d - 13, 6, 2.4, 0, 2.6, { tone: "hi", crease: "lo" }, 2, 0.03) + lines([[[LOT.x + LOT.w - 15.5, LOT.y + LOT.d - 10.59, 0.4], [LOT.x + LOT.w - 15.5, LOT.y + LOT.d - 10.59, 2.2]]], { tone: "lo" }) + box(LOT.x + LOT.w - 9, LOT.y + LOT.d - 13, 1.2, 1.2, 0, 2.3, { tone: "mid" }) });
const NC = common.length;
const modelSvg = (m, all = false) => [...m.parts].sort((a, b) => a.key - b.key).map((p) => `<g class="pt${all ? " on" : ""}" data-s="${p.step + NC}">${p.svg}</g>`).join("");
const commonSvg = (all = false) => common.map((c) => `<g class="pt${all ? " on" : ""}" data-s="${c.step}">${c.svg}</g>`).join("");

// ---------------- datos de cada proyecto (solo información publicable; lo que falta va [completar]) ----------------
const INFO = {
  alamos: { name: "Álamos", kind: "Alojamiento", where: "Añelo, Neuquén", lead: "Complejo de viviendas para alojamiento en Añelo, en el corazón de Vaca Muerta.", facts: [["Casas", "152"], ["Habilitación", "Comercial, como hotel"], ["Ubicación", "Añelo, Neuquén"], ["Sitio", "alamosdeañelo.com"]], body: "Álamos es el complejo residencial del grupo en Añelo. Ofrece casas para alojar equipos de trabajo de la industria, con servicios y administración en el predio.", keys: ["alamos", "alojamiento", "aloj", "casa", "casas", "vivienda", "viviendas", "hospedaje", "dormir", "habitacion", "hotel", "cama", "camas"] },
  nodo: { name: "Nodo Flex", kind: "Nave logística AAA", where: "Ruta 19 km 13, Córdoba", lead: "Nave logística AAA de 14.400 m², divisible en módulos desde 600 m².", facts: [], body: "", keys: ["nodo", "flex", "galpon", "galpones", "nave", "naves", "deposito", "logistica", "almacen", "andenes", "cordoba", "alquilar nave"] },
  pivm: { name: "PIVM", kind: "Parque industrial", where: "Añelo, Neuquén", lead: "Parque Industrial Vaca Muerta: lotes industriales en Añelo.", facts: [["Producto", "Lotes industriales"], ["Ubicación", "Añelo, Neuquén"], ["Reglamento", "Reglamento interno y de expensas"], ["Lotes", "[completar superficies]"]], body: "El Parque Industrial Vaca Muerta ofrece lotes con infraestructura para empresas proveedoras del oil & gas, con reglamento interno y administración del parque.", keys: ["pivm", "parque", "industrial", "lote", "lotes", "terreno", "terrenos"] },
  pim: { name: "PIM", kind: "Parque industrial", where: "9 de Julio, San Juan", lead: "Parque industrial en el departamento 9 de Julio, San Juan.", facts: [["Producto", "Lotes industriales"], ["Ubicación", "9 de Julio, San Juan"], ["Superficie", "[completar]"], ["Estado", "[completar]"]], body: "El PIM es un parque industrial servido en San Juan, pensado para la cadena de valor de la minería.", keys: ["pim", "san", "juan", "minero", "mineria", "9 de julio"] },
  datacenter: { name: "Data Center", kind: "Infraestructura digital", where: "El Chocón, Neuquén", lead: "Centro de datos en El Chocón, Neuquén.", facts: [["Ubicación", "El Chocón, Neuquén"], ["Potencia", "[completar MW]"], ["Superficie", "[completar m²]"], ["Estado", "[completar]"]], body: "Un centro de datos con energía y enfriamiento dimensionados para cómputo de alta densidad.", keys: ["data", "datacenter", "datos", "servidor", "servidores", "chocon", "ia", "ai", "nube", "computo", "racks"] },
  gnc: { name: "GNC · Energía", kind: "Compresión de gas", where: "Vaca Muerta, Neuquén", lead: "Estación de GNC y compresión de gas para la industria.", facts: [["Producto", "GNC y compresión de gas"], ["Uso", "Gasoducto virtual y abastecimiento"], ["Ubicación", "Vaca Muerta"], ["Estado", "[completar]"]], body: "Compresión de gas natural y abastecimiento de GNC para operaciones en Vaca Muerta.", keys: ["gnc", "gas", "compresion", "compresor", "fyb", "combustible", "estacion", "energia"] },
};
const MODEL_OF = { alamos: "alamos", nodo: "nodo", pivm: "pivm", pim: "pim", datacenter: "datacenter", gnc: "gnc" };

// ---------------- CSS común ----------------
const fonts = [["Light", 300], ["Regular", 400], ["Medium", 500], ["SemiBold", 600], ["Bold", 700]].map(([n, w]) => `@font-face{font-family:"Gilroy";font-weight:${w};font-display:swap;src:url(data:font/woff2;base64,${b64(`gilroy-${n}.woff2`)}) format("woff2")}`).join("");
const LOGO = b64("logo.png");
const ICONS = [["whatsapp", "WhatsApp"], ["mail", "Mail"], ["ubicacion", "Ubicación"], ["web", "Web"], ["instagram", "Instagram"], ["linkedin", "LinkedIn"], ["youtube", "YouTube"]].map(([f, n]) => `<a href="#" aria-label="${n}"><img src="data:image/png;base64,${b64(`ic-${f}.png`)}" alt=""></a>`).join("");
const CSS = `${k.ISO_CSS}${fonts}
*{box-sizing:border-box}
body{margin:0}
body.iso[data-theme="light"]{--anatomy-page:#fff;--anatomy-card:#fff;--anatomy-text:#646366;--anatomy-strong:#323232;--anatomy-muted:#646366;--anatomy-lit:#72838D;--anatomy-hi:#323232;--anatomy-mid:#77777d;--anatomy-lo:#a0a0a6;--anatomy-faint:#cacacd;--anatomy-mono:"Gilroy",sans-serif;font-family:"Gilroy",ui-sans-serif,system-ui,sans-serif;color:#323232;background:#fff}
a{color:inherit}
.iso-line{stroke-width:1.1px}.iso-edge{stroke-width:1.25px}
.skylight{fill:#DDE6EA;stroke:#9FB0BA;stroke-width:.6;opacity:.85}
.gable{fill:var(--anatomy-shade-2);stroke:var(--anatomy-hi);stroke-width:1.2px;vector-effect:non-scaling-stroke;stroke-linejoin:round}
.wrap{width:min(1240px,100% - 40px);margin:0 auto}
header.top{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:22px 0;flex-wrap:wrap}
.logo img{height:30px;display:block}
nav{display:flex;gap:4px;flex-wrap:wrap}
nav a{padding:10px 14px;border-radius:10px;text-decoration:none;font-size:15px;font-weight:500;color:#646366}
nav a:hover{background:#ECECED;color:#323232}
nav a.cta{border:1px solid #C8C8C8;border-radius:999px;color:#323232}
.slogan{margin:0;font-size:12px;font-weight:400;letter-spacing:.34em;color:#72838D;text-transform:uppercase}
footer{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:20px;padding:30px 0 40px;border-top:1px solid #ECECED;margin-top:30px}
footer .left{display:flex;align-items:center;gap:18px}footer .left img{height:22px}footer .left span{font-size:12px;letter-spacing:.3em;color:#646366;font-weight:300}
.icons{display:flex;gap:6px;flex-wrap:wrap}.icons a{width:44px;height:44px;display:grid;place-items:center;border-radius:10px}.icons a:hover{background:#ECECED}.icons img{width:24px;height:24px;object-fit:contain}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
@media (max-width:760px){nav a:not(.cta){display:none}}
`;
const header = (rel) => `<header class="top"><a class="logo" href="${rel}index.html" aria-label="ZLT, inicio"><img src="data:image/png;base64,${LOGO}" alt="ZLT"></a><nav aria-label="Principal"><a href="${rel}index.html#proyectos">Proyectos</a><a href="#">Nosotros</a><a href="#">Contacto</a><a class="cta" href="#">Hablar con una persona</a></nav></header>`;
const footer = `<footer><div class="left"><img src="data:image/png;base64,${LOGO}" alt="ZLT"><span>NEGOCIOS RENTABLES</span></div><nav class="icons" aria-label="Contacto y redes">${ICONS}</nav></footer>`;

// ---------------- HOME ----------------
const allModels = Object.values(MODELS).filter((m) => m.id !== "nodo").map((m) => `<g class="model" data-model="${m.id}" style="display:none"><a href="proyectos/${m.id}.html" aria-label="Ver ${INFO[m.id].name}">${modelSvg(m)}</a></g>`).join("");
const homeSvg = k.figureSvg({ width: W, height: H, label: "Un terreno vacío visto en isométrico. Según lo que escribís, se construye el proyecto que buscás: casas, galpón, parque industrial, data center o estación de GNC.", body: base.join("") + `<g class="common">${commonSvg()}</g>` + allModels });
const NP = await import("./nodopages.mjs");
const NH = NP.nodoHome();
const homeCSS = NP.NODO_CSS + NH.css + `
.chat{display:flex;flex-direction:column;align-items:center;gap:14px;text-align:center;padding:10px 0 6px}
h1{margin:0;font-size:clamp(38px,5vw,64px);line-height:1;font-weight:600}
form.box{width:min(780px,100%);border:1px solid #C8C8C8;border-radius:22px;padding:8px 8px 8px 20px;display:flex;align-items:center;gap:10px;background:#fff;box-shadow:0 10px 36px rgba(50,50,50,.08)}
form.box:focus-within{border-color:#72838D;box-shadow:0 0 0 3px rgba(114,131,141,.2),0 10px 36px rgba(50,50,50,.08)}
form.box input{flex:1;min-width:0;border:0;background:transparent;font:500 18px "Gilroy",sans-serif;color:#323232;padding:12px 0}
form.box input:focus{outline:none}form.box input::placeholder{color:#7A797C}
.send{width:48px;height:48px;border-radius:999px;border:0;background:#323232;color:#fff;display:grid;place-items:center;cursor:pointer}.send:hover{background:#000}
.ideas{display:flex;flex-wrap:wrap;justify-content:center;gap:8px}
.ideas button{min-height:40px;padding:8px 14px;border-radius:999px;border:1px solid #ECECED;background:#fff;font:500 13.5px "Gilroy",sans-serif;color:#646366;cursor:pointer}.ideas button:hover{border-color:#C8C8C8;background:#ECECED;color:#323232}
.site{position:relative;margin-top:8px}
.site .iso-svg{width:100%;height:auto}
.badge{position:absolute;left:0;right:0;top:6px;display:flex;justify-content:space-between;align-items:flex-start;gap:12px;pointer-events:none}
.badge .st{font-size:12px;letter-spacing:.18em;text-transform:uppercase;color:#646366;font-weight:600;background:rgba(255,255,255,.85);padding:8px 12px;border-radius:999px;border:1px solid #ECECED}
.badge .st b{color:#323232}
.go{pointer-events:auto;display:none;align-items:center;gap:10px;padding:12px 18px;border-radius:999px;background:#323232;color:#fff;text-decoration:none;font-weight:600;font-size:15px}
.go[data-on]{display:inline-flex}.go:hover{background:#000}
.bar{height:3px;border-radius:3px;background:#ECECED;overflow:hidden;width:min(780px,100%)}.bar i{display:block;height:100%;width:0;background:#72838D;transition:width .25s}
.pt{opacity:0;transform:translate(${(UP[0] * 3).toFixed(2)}px,${(UP[1] * 3).toFixed(2)}px);transition:opacity .35s ease,transform .45s cubic-bezier(.2,1.4,.4,1)}
.pt.on{opacity:1;transform:none}
.model a{cursor:pointer}.model a:hover .iso-edge{stroke:#72838D}
.list{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:10px;margin-top:10px}
.list a{display:block;padding:16px;border:1px solid #ECECED;border-radius:14px;text-decoration:none}.list a:hover{border-color:#72838D}
.list b{display:block;font-size:17px}.list span{font-size:13px;color:#646366}
@media (prefers-reduced-motion:reduce){.pt{transition:none}}`;
const IDEAS = [["Quiero alojarme en Añelo", "alamos"], ["Busco una nave en Nodo", "nodo"], ["Quiero un lote en el PIVM", "pivm"], ["Necesito un data center", "datacenter"], ["Busco GNC para mi operación", "gnc"]];
const homeJS = NH.js + `
const INFO = ${JSON.stringify(Object.fromEntries(Object.entries(INFO).map(([id, v]) => [id, { name: v.name, kind: v.kind, keys: v.keys, steps: MODELS[MODEL_OF[id]].steps }])))};
const COMMON = ["replanteo", "limpieza y nivelación", "obrador"];
const field = document.getElementById("pedido"), st = document.getElementById("st"), go = document.getElementById("go"), bar = document.getElementById("bar");
const models = Object.fromEntries([...document.querySelectorAll(".model")].map((g) => [g.dataset.model, g]));
const commonParts = [...document.querySelectorAll(".common .pt")];
const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[\\u0300-\\u036f]/g, "").replace(/[^a-z0-9ñ ]/g, " ");
function lev(a, b) { const d = Array.from({ length: a.length + 1 }, (_, i) => [i]); for (let j = 1; j <= b.length; j++) d[0][j] = j; for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return d[a.length][b.length]; }
function detect(text) {
  const words = norm(text).split(/\\s+/).filter(Boolean); let best = null, score = 0;
  for (const [id, info] of Object.entries(INFO)) { let tot = 0; for (const w of words) { let top = 0; for (const key of info.keys) {
    let s = 0;
    let cp = 0; while (cp < Math.min(w.length, key.length) && w[cp] === key[cp]) cp++;
    if (w === key) s = 3; else if (w.length >= 4 && key.length >= 4 && lev(w, key) <= 1) s = 2.5; else if (w.length >= 3 && key.startsWith(w)) s = 2; else if (key.length >= 4 && w.startsWith(key)) s = 2; else if (cp >= 5) s = 1.5;
    top = Math.max(top, s); } tot += top; }
    if (tot > score) { score = tot; best = id; } }
  return score ? best : null;
}
let current = null;
const terreno = document.getElementById("terreno"), nodoWrap = document.getElementById("nodo");
NODO.onStep = (i, done, frac) => {
  if (current !== "nodo") return;
  bar.style.width = (frac * 100).toFixed(1) + "%";
  st.innerHTML = done ? "Nodo Flex · <b>lista para operar</b>" : "Construyendo Nodo Flex · <b>paso " + (i + 1) + " de ${NOD.STEPS.length}</b>";
  go.toggleAttribute("data-on", done || frac > 0.35);
};
function render() {
  const text = field.value, n = text.length, id = detect(text);
  if (id !== current) {
    Object.values(models).forEach((g) => (g.style.display = "none")); if (id && models[id]) models[id].style.display = "";
    const wasN = current === "nodo"; current = id;
    terreno.hidden = id === "nodo"; nodoWrap.hidden = id !== "nodo"; terreno.parentElement.toggleAttribute("data-nodo", id === "nodo");
    if (id === "nodo") { go.href = "proyectos/nodo.html"; go.querySelector("span").textContent = "Ver Nodo Flex"; NODO.play(0); }
    else if (wasN) NODO.stop();
  }
  if (id === "nodo") return;
  commonParts.forEach((p) => p.classList.toggle("on", n >= Number(p.dataset.s)));
  let total = 3, label = n ? COMMON[Math.min(2, n - 1)] : "";
  if (id) {
    const steps = INFO[id].steps; total = 3 + steps.length;
    models[id].querySelectorAll(".pt").forEach((p) => p.classList.toggle("on", n >= Number(p.dataset.s)));
    if (n > 3) label = steps[Math.min(steps.length, n - 3) - 1];
    go.href = "proyectos/" + id + ".html"; go.querySelector("span").textContent = "Ver " + INFO[id].name;
  }
  go.toggleAttribute("data-on", !!id && n >= total);
  const done = Math.min(n, total);
  bar.style.width = (done / total * 100).toFixed(1) + "%";
  st.innerHTML = !n ? "Terreno vacío · <b>escribí qué necesitás</b>" : id ? (n >= total ? INFO[id].name + " · <b>listo</b>" : "Construyendo " + INFO[id].name + " · <b>" + label + "</b> · " + done + "/" + total) : "Preparando el terreno · <b>" + label + "</b> · ¿casa, galpón, lote, data center o gas?";
}
field.addEventListener("input", render);
document.querySelectorAll("[data-idea]").forEach((b) => b.addEventListener("click", () => { const t = b.dataset.idea; let i = 0; field.value = ""; (function s() { field.value = t.slice(0, i); render(); if (i++ < t.length) setTimeout(s, 55); else field.focus(); })(); }));
document.getElementById("form").addEventListener("submit", (e) => { e.preventDefault(); if (current) location.href = "proyectos/" + current + ".html"; });
render();
if (location.hash === "#nodo") { const t = "Busco una nave en Nodo"; let i = 0; (function s() { field.value = t.slice(0, i); render(); if (i++ < t.length) setTimeout(s, 45); })(); }
`;
const home = `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>ZLT · ¿Qué necesitás?</title><style>${CSS}${homeCSS}</style></head><body class="iso" data-theme="light"><div class="wrap">
${header("")}
<section class="chat"><p class="slogan">Generamos negocios rentables</p><h1>¿Qué necesitás?</h1>
<form class="box" id="form"><label for="pedido" class="sr">Contanos qué necesitás</label><input id="pedido" type="text" autocomplete="off" enterkeyhint="go" placeholder="Escribí: alojamiento, una nave, un lote, un data center, GNC…"><button class="send" type="submit" aria-label="Ir al proyecto"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg></button></form>
<div class="bar" aria-hidden="true"><i id="bar"></i></div>
<div class="ideas">${IDEAS.map(([t]) => `<button type="button" data-idea="${t}">${t}</button>`).join("")}</div></section>
<section class="site"><div class="badge"><span class="st" id="st" role="status"></span><a class="go" id="go" href="#"><span>Ver proyecto</span> <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a></div><div id="terreno">${homeSvg}</div>${NH.html}</section>
<section id="proyectos"><p class="slogan">Proyectos</p><div class="list">${Object.entries(INFO).map(([id, v]) => `<a href="proyectos/${id}.html"><b>${v.name}</b><span>${v.kind} · ${v.where}</span></a>`).join("")}</div></section>
${footer}</div><script>${homeJS}</script></body></html>`;
writeFileSync(join(OUT, "index.html"), home);

// ---------------- PÁGINA DE CADA PROYECTO ----------------
const pageCSS = `
.hero{display:flex;flex-wrap:wrap;gap:40px;align-items:center;padding:10px 0 20px}
.hero-text{flex:1 1 340px;min-width:0;display:flex;flex-direction:column;gap:16px}
.hero-fig{flex:999 1 620px;min-width:0}
.hero-fig .iso-svg{width:100%;height:auto}
h1{margin:0;font-size:clamp(42px,5vw,68px);line-height:1;font-weight:600}
.kind{font-size:13px;letter-spacing:.3em;color:#72838D;text-transform:uppercase;font-weight:500}
.lead{margin:0;font-size:19px;line-height:1.5;color:#646366}
.facts{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:12px;margin:10px 0}
.facts div{border:1px solid #ECECED;border-radius:14px;padding:16px}.facts span{display:block;font-size:12px;letter-spacing:.2em;color:#646366;text-transform:uppercase}.facts b{display:block;font-size:20px;margin-top:6px}
.steps{columns:2 260px;margin:0;padding-left:20px;color:#646366;line-height:1.9}
.btn{display:inline-flex;align-items:center;gap:10px;padding:14px 22px;border-radius:999px;background:#323232;color:#fff;text-decoration:none;font-weight:600;width:max-content}
.back{color:#646366;text-decoration:none;font-size:14px}.back:hover{color:#323232}
h2{font-size:22px;margin:30px 0 10px}`;
writeFileSync(join(OUT, "proyectos", "nodo.html"), NP.nodoPage({ CSS, header, footer }));
for (const [id, v] of Object.entries(INFO)) {
  if (id === "nodo") continue;
  const m = MODELS[MODEL_OF[id]];
  const svg = k.figureSvg({ width: W, height: H, label: v.name + ": " + v.lead, body: base.join("") + commonSvg(true) + modelSvg(m, true) });
  const html = `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>ZLT · ${v.name}</title><style>${CSS}${pageCSS}</style></head><body class="iso" data-theme="light"><div class="wrap">
${header("../")}
<a class="back" href="../index.html">← Volver a ¿Qué necesitás?</a>
<section class="hero"><div class="hero-text"><span class="kind">${v.kind} · ${v.where}</span><h1>${v.name}</h1><p class="lead">${v.lead}</p><a class="btn" href="#">Hablar con una persona →</a></div><div class="hero-fig">${svg}</div></section>
<div class="facts">${v.facts.map(([a, b]) => `<div><span>${a}</span><b>${b}</b></div>`).join("")}</div>
<h2>El proyecto</h2><p class="lead">${v.body}</p>
<h2>Cómo se construye</h2><ol class="steps">${["Replanteo", "Limpieza y nivelación", "Obrador", ...m.steps.map((s) => s[0].toUpperCase() + s.slice(1))].map((s) => `<li>${s}</li>`).join("")}</ol>
${footer}</div></body></html>`;
  writeFileSync(join(OUT, "proyectos", id + ".html"), html);
}
console.log("ok", Object.keys(MODELS).map((id) => id + ":" + MODELS[id].parts.length).join(" "), "home", (home.length / 1024).toFixed(0) + "KB");
