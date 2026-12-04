// Nodo Flex en estilo anatomy: la nave logística de 14.400 m² armándose paso a paso, en el orden real de obra.
// Datos: brochure Nodo Flex Empresas, cómputo "1. NODO_Computo_Nave_Flex.rev2" (cantidades, sin precios) y fotos de obra.
// Medidas en metros. Planta 240 × 60 deducida de: 14.400 m², 24 módulos de 600 m², luces de 20 m, largo libre 59,16 m.
// v2.4 (04/12, Conra): copia del modelo de Manu (referencia web v10, fuentes/nodo10.mjs) sin cambios de geometría.
// Solo cambia de dónde toma el kit: el de comun.mjs, que sabe encuadrar cada ángulo de la órbita.
import { k, G } from "./comun.mjs";

export const L = 240, D = 60, BAYS = 36, AX = L / BAYS, MOD = 10, NMOD = 24;
const UB0 = 10.24, UB1 = 12.0, BEAM = 0.8; // altura útil bajo viga: 10,24 m en el borde, 12 m en cumbrera
export const ub = (y) => UB0 + (UB1 - UB0) * (1 - Math.abs(y - D / 2) / (D / 2));
const rt = (y) => ub(y) + BEAM; // cara superior de la viga
const PARAPET = 12.6, CUT = 220; // desde x = 220 queda en corte (sin cubierta) para ver el interior

// ---------------- pasos de obra (orden real) ----------------
export const STEPS = [
  ["Replanteo", "Ejes de bases y columnas marcados sobre el terreno.", 2.6],
  ["Retiro del suelo vegetal", "12.858 m³ de excavación, espesor 20 cm.", 2.6],
  ["Relleno y compactación", "17.040 m³ compactados, con ensayos Proctor y de densidad.", 2.8],
  ["Obrador, luz y agua de obra", "Perforación para agua de obra y luz de obra.", 2.0],
  ["Murete y cerco perimetral", "266 m de cerco sobre murete de contención.", 2.2],
  ["Pilotes", "Pilotes de H°A° con hormigón H-21: 412,8 m³.", 3.0],
  ["Cabezales y bases", "Cabezales H°A° 102 m³ y bases 31 m³.", 2.6],
  ["Fustes y placas de anclaje", "Fustes H30 y grout bajo cada placa.", 2.4],
  ["Columnas", "Estructura metálica de alma llena, certificada ISO 9001.", 3.4],
  ["Vigas de los pórticos", "Pórticos con luces de 20 m, sin interferencias.", 3.4],
  ["Cruces de San Andrés", "Arriostramiento de cubierta y laterales.", 2.0],
  ["Correas de cubierta", "Correas galvanizadas PCG y PZG.", 3.0],
  ["Correas laterales", "Perfil C galvanizado de 2 mm: 47.445 kg.", 2.6],
  ["Línea de vida", "Kit de línea de vida sobre la cumbrera.", 1.6],
  ["Aislación térmica", "Lana de vidrio de 50 mm con malla de sostén.", 2.6],
  ["Chapa U45", "Cubierta de chapa U45 con tornillos autoperforantes.", 3.0],
  ["Cordón de apoyo", "Cordón H°A° de 10 × 15 cm: 1.501 m.", 1.8],
  ["Paneles de fachada", "Panel PIR con chapa prepintada en ambas caras.", 3.2],
  ["Franjas de marca", "Bandas azules y negras de Nodo en cada acceso.", 2.0],
  ["Cenefas y babetas", "Remates de chapa galvanizada en encuentros.", 1.6],
  ["Portones", "24 portones de 4 × 5 m, motorizados.", 2.6],
  ["Puertas y ventanas", "48 puertas y 72 ventanas de aluminio con DVH.", 2.2],
  ["Marquesinas", "Aleros en voladizo sobre cada par de portones.", 2.2],
  ["Piso industrial", "Hormigón H30 de 18 cm con malla Q188: 14.426 m².", 3.0],
  ["Endurecedor y juntas", "Paños de 10 × 10 m, resistencia de 5 t/m².", 2.2],
  ["Divisiones entre módulos", "Paneles PIR de 150 mm: módulos desde 600 m².", 2.2],
  ["Instalaciones", "Luz LED, red de incendio y 2 tanques de 15.000 L.", 2.6],
  ["Playón de maniobras", "Hormigón H30 de 15 cm: 10.473 m².", 3.0],
  ["Estacionamiento y señalización", "1.416 m² de estacionamiento y pintura vial.", 2.2],
  ["Servicios por módulo", "24 pilares de servicios y tótems.", 2.0],
  ["Lista para operar", "Nodo Flex, Ruta 19 km 13. Finalización prevista: marzo 2027.", 3.6],
];
let acc = 0.6;
export const START = STEPS.map(([, , d]) => { const s = acc; acc += d; return s; });
export const TOTAL = acc + 0.4;
const S = Object.fromEntries(STEPS.map(([n], i) => [n, i]));
// momento en que aparece una pieza de un paso, barriendo a lo largo de la nave según x
const tAt = (step, x = null, frac = 0.72) => START[step] + 0.12 + (x == null ? 0 : Math.max(0, Math.min(1, x / L)) * STEPS[step][2] * frac);

// capas que se pueden sacar, poner y explotar una vez terminada la nave
export const GROUPS = [
  ["fundaciones", "Fundaciones", "Pilotes H-21 de 412,8 m³, cabezales de 102 m³ y bases de 31 m³."],
  ["estructura", "Estructura", "Pórticos de alma llena ISO 9001 con luces de 20 m, correas PCG/PZG y perfil C de 47.445 kg."],
  ["cubierta", "Cubierta", "Chapa U45 sobre lana de vidrio de 50 mm."],
  ["fachada", "Fachada", "Panel PIR prepintado, 24 portones de 4 × 5 m, 48 puertas y 72 ventanas con DVH."],
  ["piso", "Piso", "Hormigón H30 de 18 cm con malla Q188: 14.426 m², 5 t/m²."],
  ["interior", "Interior", "Divisiones PIR de 150 mm entre módulos; oficina y racks de ejemplo."],
  ["instalaciones", "Instalaciones", "Campanas LED, red de incendio y 2 tanques de 15.000 L."],
  ["exterior", "Playón y servicios", "Playón H30 de 10.473 m², estacionamiento de 1.416 m², pilares y tótems."],
  ["operacion", "Camiones", "La nave operando."],
];
// cuánto se separa cada capa al explotar, en metros (x, y, z)
export const EXPLODE = { fundaciones: [0, 0, 0], estructura: [0, 0, 6], instalaciones: [0, 0, 6], cubierta: [0, 0, 14], fachada: [0, 18, 0], operacion: [0, 18, 0] };
function groupOf(step, layer) {
  if (step <= 4) return "terreno";
  if (step <= 7) return "fundaciones";
  if (step <= 13) return "estructura";
  if (step <= 15) return "cubierta";
  if (step <= 22) return "fachada";
  if (step <= 24) return "piso";
  if (step === 25) return "interior";
  if (step === 26) return "instalaciones";
  if (step <= 29) return "exterior";
  return layer === "mid" ? "interior" : "operacion";
}
export function buildNodo({ width = 1600, height = 900, azimuth = 30, elevation = 30, pad = 30 } = {}) {
  const LOT = { x: -16, y: -16, w: 292, d: 124, r: 2 };
  const P = k.fitProjection([...k.boxCorners(LOT, -1.6, 0), [0, 0, 14], [L, 0, 14], [120, 30, 26]], width, height, { pad, azimuth, elevation });
  const at = (p) => k.iso(p, P);
  const Sd = (paths, style) => k.solidSvg(paths, style);
  const Ln = (d, style) => k.lineSvg(d, style);
  const D_ = (pts, style) => k.dotsSvg(pts, style);
  const V = G.viewOf(P);
  const depth = (p) => p[0] * V[0] + p[1] * V[1] + p[2] * V[2];
  const unit = (v) => { const n = Math.hypot(...v); return v.map((c) => c / n); };
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const sub = (a, b) => a.map((v, i) => v - b[i]);
  const addv = (a, b) => a.map((v, i) => v + b[i]);
  const mul = (a, s) => a.map((v) => v * s);
  const len = (a) => Math.hypot(...a);
  const box = (x, y, w, d, z, h, style = { tone: "mid" }, bevel = 0) => Sd(k.slabOf({ x, y, w, d, r: Math.min(w, d) * 0.03 }, z, h, P, 2, bevel), style);
  function bar(a, b, w, h, side = [1, 0, 0], style = { tone: "mid" }) {
    const ax = unit(sub(b, a));
    const u = unit(sub(side, mul(ax, side[0] * ax[0] + side[1] * ax[1] + side[2] * ax[2])));
    const v = unit(cross(ax, u));
    return Sd(G.prismOf(G.frameOf(a, ax, u, v), [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]], 0, len(sub(b, a)), P), style);
  }
  function sheet(o, e1, e2, t, style) {
    const a = unit(e1), u = unit(e2), v = unit(cross(a, u));
    return Sd(G.prismOf(G.frameOf(o, a, u, v), [[0, 0], [len(e2), 0], [len(e2), t], [0, t]], 0, len(e1), P), style);
  }
  const lines = (pairs, style) => Ln(pairs.map(([p, q]) => k.segment(p, q, P)).join(""), style);
  const cyl = (x, y, r, z, h, style = { tone: "mid" }, n = 24) => Sd(k.cylinder(x, y, r, z, h, P, n), style);
  const hcyl = (o, axis, r, l, style = { tone: "hi" }) => Sd(G.solidOf([[0, r], [l, r]], G.frameAlong(o, axis), P), style);
  const ball = (c, r, tone = "hi") => Sd(G.sphereOf(c, r, P), { tone });
  const face = (pts, cls = "iso-solid", inner = "") => `<g class="${cls}"><path class="iso-fill" d="${k.pathOf(pts.map(at), true)}"/><path class="iso-shade" data-shade="1" d="${k.pathOf(pts.map(at), true)}"/>${inner}<path class="iso-line iso-edge" data-tone="mid" d="${k.pathOf(pts.map(at), true)}"/></g>`;

  // capas del orden de pintado (de atrás hacia adelante)
  const LAYER = { ground: -9e6, earth: -8e6, deep: -7e6, slab: -6e6, back: -5e6, mid: 0, beam: 1e6, purlin: 2e6, roof: 3e6, frontgirt: 4e6, front: 5e6, canopy: 6e6, out: 7e6, top: 8e6 };
  const parts = [];
  const put = (layer, step, svg, { x = null, key = 0, t0 = null, t1 = null, frac } = {}) =>
    parts.push({ key: LAYER[layer] + key, t0: t0 ?? tAt(step, x, frac), t1, svg, step, g: groupOf(step, layer) });

  const xs = Array.from({ length: BAYS + 1 }, (_, i) => i * AX);
  const COLY = [0, 20, 40, 60];
  const cols = []; for (const x of xs) for (const y of COLY) cols.push([x, y]);

  // ---- base: lote ----
  const base = [];
  base.push(`<path class="iso-halo" d="${k.haloOf(LOT, -2.2, 1.6, P)}"/>`);
  for (const [x, y] of k.corners(LOT, 4).sort((a, b) => depth([...a, 0]) - depth([...b, 0]))) base.push(Sd(k.cylinder(x, y, 1.8, -2.2, 0.6, P, 24), { tone: "lo" }));
  base.push(Sd(k.slabOf(LOT, -1.6, 1.6, P, 8, 0.4), { tone: "mid" }), Ln(k.planOutline(k.insetPlan(LOT, 1.8), 0, P, 8), { tone: "lo" }));
  { const t = k.topTicks(-12, 268, 2, 5, LOT.y + LOT.d - 5.2, 0, [0.8, 1.8], P);
    base.push(Sd(k.slabOf({ x: -13, y: LOT.y + LOT.d - 5.8, w: 284, d: 3, r: 0.3 }, 0, 0.06, P, 2), { tone: "lo", crease: "none" }), Ln(t.minor, { tone: "lo" }), Ln(t.major, { tone: "mid" }));
    base.push(D_(k.corners(LOT, 1.4).map(([x, y]) => at([x, y, 0])), { size: 0.7 })); }

  // ---- 0 Replanteo: estacas e hilos de ejes (se retiran al llegar las columnas) ----
  {
    const s = S["Replanteo"], gone = START[S["Columnas"]];
    const stakes = [];
    for (const x of xs) for (const y of [-3, D + 3]) stakes.push([x, y]);
    for (const y of COLY) for (const x of [-3, L + 3]) stakes.push([x, y]);
    stakes.sort((a, b) => depth([...a, 0]) - depth([...b, 0])).forEach(([x, y]) => put("earth", s, box(x - 0.15, y - 0.15, 0.3, 0.3, 0, 1.1, { tone: "hi" }), { x, key: 5e5 + depth([x, y, 0]), t1: gone }));
    const str = xs.map((x) => [[x, -3, 1.0], [x, D + 3, 1.0]]);
    put("earth", s, lines(str.filter((_, i) => i % 2 === 0), { tone: "faint", dashed: true }), { x: 0, key: 4e5, t1: gone, frac: 0.2 });
    put("earth", s, lines(str.filter((_, i) => i % 2 === 1), { tone: "faint", dashed: true }), { x: 120, key: 4e5, t1: gone, frac: 0.6 });
    put("earth", s, lines(COLY.map((y) => [[-3, y, 1.0], [L + 3, y, 1.0]]), { tone: "lo", dashed: true }), { x: 240, key: 4.1e5, t1: gone });
  }
  // ---- 1 Suelo vegetal (está desde el inicio y se retira en franjas) + acopio ----
  {
    const s = S["Retiro del suelo vegetal"];
    for (let i = 0; i < 12; i++) {
      const x0 = -6 + i * 21;
      const tuft = []; for (let a = 0; a < 26; a++) { const px = x0 + 1 + ((a * 7.3) % 19), py = -6 + ((a * 13.7) % 72); tuft.push([[px, py, 0.32], [px + 0.4, py, 0.6]]); }
      put("ground", s, box(x0, -6, 21, 72, 0, 0.3, { tone: "lo", crease: "none" }) + lines(tuft, { tone: "faint" }), { key: i, t0: 0, t1: tAt(s, x0 + 10) });
    }
    // montículo de acopio en el fondo del predio
    put("earth", s, Sd(G.solidOf([[0, 9], [1.2, 7.5], [2.6, 4.5], [3.4, 0.01]], G.frameAlong([255, -6, 0], [0, 0, 1]), P), { tone: "lo" }), { x: 200, key: 3e5, t1: START[S["Relleno y compactación"]] + STEPS[S["Relleno y compactación"]][2] });
  }
  // ---- 2 Relleno compactado: plataforma con huellas de rodillo ----
  {
    const s = S["Relleno y compactación"];
    for (let i = 0; i < 12; i++) {
      const x0 = -6 + i * 21;
      const tracks = []; for (let y = -4; y < 66; y += 2.6) tracks.push([[x0, y, 0.16], [x0 + 21, y, 0.16]]);
      put("ground", s, box(x0, -6, 21, 72, 0, 0.15, { tone: "mid", crease: "none" }) + lines(tracks, { tone: "faint" }), { x: x0 + 10, key: 100 + i });
    }
  }
  // ---- 3 Obrador, tanque de agua de obra, pilar de luz ----
  {
    const s = S["Obrador, luz y agua de obra"];
    const ox = 252, oy = 72;
    put("out", s, box(ox, oy, 12, 2.6, 0, 2.7, { tone: "hi", crease: "lo" }, 0.04) + lines([0.6, 1.2, 1.8].map((z) => [[ox + 0.4, oy + 2.61, z + 0.5], [ox + 4, oy + 2.61, z + 0.5]]), { tone: "faint" }) + box(ox + 0.4, oy + 2.61, 0.9, 0.06, 0.1, 2.1, { tone: "lo", crease: "none" }), { key: depth([ox + 6, oy, 1]), t1: START[S["Lista para operar"]] });
    put("out", s, box(ox, oy - 3.2, 6, 2.6, 0, 2.7, { tone: "hi", crease: "lo" }, 0.04), { key: depth([ox + 3, oy - 3, 1]) - 1, t1: START[S["Lista para operar"]] });
    put("out", s, cyl(262, 64, 0.12, 0, 7, { tone: "mid" }, 10) + bar([261.2, 64, 6.6], [262.8, 64, 6.6], 0.12, 0.12, [0, 1, 0]) + box(261.5, 64.4, 1, 0.5, 1, 1.4, { tone: "hi" }), { key: depth([262, 64, 3]), t0: tAt(s) + 0.5, t1: START[S["Lista para operar"]] });
    put("out", s, [[256, 62], [258.4, 62], [256, 64.4], [258.4, 64.4]].map(([x, y]) => cyl(x, y, 0.12, 0, 4, { tone: "mid" }, 8)).join("") + cyl(257.2, 63.2, 1.6, 4, 2.2, { tone: "hi", crease: "lo" }, 32), { key: depth([257, 63, 3]), t0: tAt(s) + 0.9, t1: START[S["Lista para operar"]] });
  }
  // ---- 4 Murete y cerco perimetral (fondo, lado norte) ----
  {
    const s = S["Murete y cerco perimetral"];
    for (let i = 0; i < 11; i++) {
      const x0 = -12 + i * 25, x1 = Math.min(x0 + 25, 263);
      const posts = []; for (let x = x0; x <= x1; x += 2.5) posts.push([[x, -11, 0.9], [x, -11, 2.6]]);
      put("earth", s, box(x0, -11.3, x1 - x0, 0.3, 0, 0.9, { tone: "mid" }) + lines(posts, { tone: "lo" }) + lines([[[x0, -11, 2.5], [x1, -11, 2.5]], [[x0, -11, 1.7], [x1, -11, 1.7]]], { tone: "lo" }), { x: x0 + 12, key: 6e5 + i });
    }
  }
  // ---- 5–7 Pilotes, cabezales, fustes y placas ----
  {
    const sp = S["Pilotes"], sc = S["Cabezales y bases"], sf = S["Fustes y placas de anclaje"];
    cols.sort((a, b) => depth([...a, 0]) - depth([...b, 0])).forEach(([x, y]) => {
      const kk = depth([x, y, 0]);
      // pilote: cabeza de hormigón con las barras de la armadura asomando (se cubre con el cabezal)
      const bars = []; for (let a = 0; a < 6; a++) { const an = (a / 6) * Math.PI * 2; bars.push([[x + Math.cos(an) * 0.28, y + Math.sin(an) * 0.28, 0.15], [x + Math.cos(an) * 0.28, y + Math.sin(an) * 0.28, 0.9]]); }
      put("deep", sp, cyl(x, y, 0.42, -0.2, 0.36, { tone: "mid" }, 16) + lines(bars, { tone: "lo" }), { x, key: kk, t1: tAt(sc, x) + 0.3 });
      put("deep", sc, box(x - 0.9, y - 0.9, 1.8, 1.8, -0.2, 0.5, { tone: "lo" }), { x, key: kk + 0.1 });
      // fuste + placa de anclaje (en la capa de columnas, para quedar sobre el piso)
      put("mid", sf, box(x - 0.35, y - 0.4, 0.7, 0.8, 0.15, 0.4, { tone: "lo" }) + box(x - 0.32, y - 0.42, 0.64, 0.84, 0.55, 0.05, { tone: "mid", crease: "none" }) + D_([[-0.2, -0.3], [0.2, -0.3], [-0.2, 0.3], [0.2, 0.3]].map(([a, b]) => at([x + a, y + b, 0.61])), { size: 0.5, tone: "hi" }), { x, key: kk - 0.5 });
    });
  }
  // ---- 8 Columnas (alma llena) ----
  {
    const s = S["Columnas"];
    cols.forEach(([x, y]) => {
      const top = y === 0 || y === D ? rt(y) : ub(y);
      const fl = [[x - 0.2, y + 0.31, 0.7], [x - 0.2, y + 0.31, top - 0.05]];
      put("mid", s, box(x - 0.2, y - 0.3, 0.4, 0.6, 0.6, top - 0.6, { tone: "mid" }) + lines([fl], { tone: "faint" }), { x, key: depth([x, y, 4]) });
    });
  }
  // ---- 9 Vigas de pórtico (dos faldones, ménsula en el encuentro) ----
  {
    const s = S["Vigas de los pórticos"];
    xs.forEach((x) => {
      for (const [y0, y1] of [[0, 30], [60, 30]]) {
        const a = [x, y0, rt(y0) - BEAM / 2], b = [x, y1, rt(y1) - BEAM / 2];
        put("beam", s, bar(a, b, 0.3, BEAM, [1, 0, 0], { tone: "mid" }) + bar([x, y0, ub(y0) - 1.2], [x, y0 + (y1 > y0 ? 2.2 : -2.2), ub(y0) - 0.05], 0.22, 0.35, [1, 0, 0], { tone: "lo" }), { x, key: depth([x, (y0 + y1) / 2, 11]) });
      }
    });
  }
  // ---- 10 Cruces de San Andrés (cubierta y laterales, en vanos extremos y centrales) ----
  const BR = [0, 1, 17, 18, 34, 35];
  {
    const s = S["Cruces de San Andrés"];
    BR.forEach((i) => {
      const x0 = xs[i], x1 = xs[i + 1];
      const roofX = [[[x0, 1, rt(1) + 0.05], [x1, 29, rt(29) + 0.05]], [[x1, 1, rt(1) + 0.05], [x0, 29, rt(29) + 0.05]], [[x0, 59, rt(59) + 0.05], [x1, 31, rt(31) + 0.05]], [[x1, 59, rt(59) + 0.05], [x0, 31, rt(31) + 0.05]]];
      const wallX = [[[x0, D + 0.02, 0.8], [x1, D + 0.02, ub(D) - 0.2]], [[x1, D + 0.02, 0.8], [x0, D + 0.02, ub(D) - 0.2]], [[x0, -0.02, 0.8], [x1, -0.02, ub(0) - 0.2]], [[x1, -0.02, 0.8], [x0, -0.02, ub(0) - 0.2]]];
      put("purlin", s, lines(roofX, { tone: "lo" }), { x: x0, key: -10 });
      put("mid", s, lines(wallX, { tone: "lo" }) + D_(wallX.flat().map(at), { size: 0.45, tone: "mid" }), { x: x0, key: depth([x0, D, 5]) + 1 });
    });
  }
  // ---- 11 Correas de cubierta, por vano ----
  {
    const s = S["Correas de cubierta"];
    for (let i = 0; i < BAYS; i++) {
      if (xs[i] >= CUT + AX) continue; // el último tramo queda sólo con pórticos
      const x0 = xs[i], x1 = xs[i + 1], pr = [];
      for (let j = 0; j <= 16; j++) { const y = 0.6 + j * (28.8 / 16); pr.push([[x0, y, rt(y) + 0.12], [x1, y, rt(y) + 0.12]]); pr.push([[x0, D - y, rt(D - y) + 0.12], [x1, D - y, rt(D - y) + 0.12]]); }
      put("purlin", s, lines(pr, { tone: "mid" }), { x: x0, key: i });
    }
  }
  // ---- 12 Correas laterales (frente y fondo) ----
  {
    const s = S["Correas laterales"];
    for (let i = 0; i < BAYS; i++) {
      const x0 = xs[i], x1 = xs[i + 1];
      const zs = [1.4, 3.4, 5.4, 7.4, 9.4, 11.2];
      put("back", s, lines(zs.map((z) => [[x0, 0.35, z], [x1, 0.35, z]]), { tone: "lo" }), { x: x0, key: i });
      put("frontgirt", s, lines(zs.map((z) => [[x0, D - 0.32, z], [x1, D - 0.32, z]]), { tone: "mid" }), { x: x0, key: i });
    }
  }
  // ---- 13 Línea de vida ----
  {
    const s = S["Línea de vida"];
    const posts = []; for (let x = 0; x <= CUT; x += 20) posts.push([[x, 30, rt(30) + 0.2], [x, 30, rt(30) + 1.1]]);
    put("roof", s, lines(posts, { tone: "mid" }) + lines([[[0, 30, rt(30) + 1.0], [CUT, 30, rt(30) + 1.0]]], { tone: "lit" }) + D_(posts.map(([, q]) => at(q)), { size: 0.55, tone: "hi" }), { x: 0, key: 9e5, frac: 0.1 });
  }
  // ---- 14–15 Aislación y chapa U45, por vano y faldón (el corte queda sin cubierta) ----
  {
    const si = S["Aislación térmica"], sc = S["Chapa U45"];
    for (let i = 0; i < BAYS; i++) {
      const x0 = xs[i]; if (x0 >= CUT) continue;
      for (const back of [true, false]) {
        const y0 = back ? -0.4 : D + 0.4, o = [x0, y0, rt(back ? 0 : D) + 0.25], r = [x0, 30, rt(30) + 0.25];
        const e1 = sub(r, o), e2 = [AX, 0, 0];
        put("roof", si, sheet(addv(o, [0, 0, -0.08]), e1, e2, 0.05, { tone: "lo", crease: "none" }) + lines(Array.from({ length: 6 }, (_, j) => [addv(o, [0.6 + j * 1.1, 0, -0.01]), addv(r, [0.6 + j * 1.1, 0, -0.01])]), { tone: "faint", dashed: true }), { x: x0, key: (back ? 0 : 1e5) + i * 10 });
        const ribs = []; for (let q = 0.55; q < AX - 0.1; q += 0.55) ribs.push([addv(o, [q, 0, 0.07]), addv(r, [q, 0, 0.07])]);
        put("roof", sc, sheet(o, e1, e2, 0.05, { tone: "hi", crease: "none" }) + lines(ribs, { tone: "faint" }), { x: x0, key: (back ? 0 : 1e5) + i * 10 + 5 });
      }
    }
    // canaleta y babeta sobre el corte
    put("roof", sc, bar([CUT, -0.4, rt(0) + 0.32], [CUT, 30, rt(30) + 0.32], 0.08, 0.12, [1, 0, 0], { tone: "lit" }) + bar([CUT, D + 0.4, rt(D) + 0.32], [CUT, 30, rt(30) + 0.32], 0.08, 0.12, [1, 0, 0], { tone: "lit" }), { x: CUT, key: 2e5 });
  }
  // ---- 16 Cordón de apoyo de paneles ----
  {
    const s = S["Cordón de apoyo"];
    for (let i = 0; i < 12; i++) put("front", s, box(i * 20, D - 0.05, 20, 0.35, 0, 0.32, { tone: "lo" }), { x: i * 20, key: -1e5 + i });
  }
  // ---- 17 Paneles de fachada (frente y fondo) ----
  {
    const s = S["Paneles de fachada"];
    for (let i = 0; i < BAYS; i++) {
      const x0 = xs[i];
      const ribs = []; for (let q = 1; q < AX - 0.05; q += 1) ribs.push([[x0 + q, D + 0.33, 0.45], [x0 + q, D + 0.33, PARAPET - 0.1]]);
      put("front", s, sheet([x0, D + 0.2, 0.32], [0, 0, PARAPET - 0.32], [AX, 0, 0], 0.12, { tone: "hi", crease: "none" }) + lines(ribs, { tone: "faint" }), { x: x0, key: i * 10 });
      put("back", s, sheet([x0, -0.32, 0.32], [0, 0, PARAPET - 0.32], [AX, 0, 0], 0.12, { tone: "lo", crease: "none" }), { x: x0, key: -1e4 + i });
    }
    put("front", s, bar([0, D + 0.25, PARAPET + 0.05], [L, D + 0.25, PARAPET + 0.05], 0.4, 0.16, [0, 1, 0], { tone: "mid" }), { x: L, key: 5e5 });
  }
  // ---- 18 Franjas de marca, 19 cenefas, 20 portones, 21 puertas y ventanas, 22 marquesinas (por grupo de 20 m) ----
  for (let g = 0; g < 12; g++) {
    const x0 = g * 20, y = D + 0.34, kk = g * 1000;
    // franjas: negra, azul, negra (salen 15 cm del panel)
    put("front", S["Franjas de marca"], box(x0 + 0.2, y, 0.8, 0.15, 0.32, PARAPET - 0.32, { tone: "lo", className: "dk" }) + box(x0 + 1.0, y, 4.0, 0.15, 0.32, PARAPET - 0.32, { tone: "mid", className: "acc", crease: "none" }) + lines(Array.from({ length: 3 }, (_, j) => [[x0 + 2 + j, y + 0.16, 0.5], [x0 + 2 + j, y + 0.16, PARAPET - 0.2]]), { tone: "faint" }) + box(x0 + 5.0, y, 0.8, 0.15, 0.32, PARAPET - 0.32, { tone: "lo", className: "dk" }), { x: x0, key: kk + 100 });
    // ventanas altas en las franjas negras
    put("front", S["Puertas y ventanas"], box(x0 + 0.3, y + 0.16, 0.6, 0.05, 1.0, 4.2, { tone: "lo", className: "glass", crease: "none" }) + box(x0 + 5.1, y + 0.16, 0.6, 0.05, 1.0, 4.2, { tone: "lo", className: "glass", crease: "none" }) + box(x0 + 6.4, y, 0.9, 0.06, 0.32, 2.05, { tone: "mid", className: "glass" }) + box(x0 + 7.8, y, 1.0, 0.06, 1.1, 1.13, { tone: "mid", className: "glass" }) + box(x0 + 11.6, y, 1.0, 0.06, 1.1, 1.13, { tone: "mid", className: "glass" }), { x: x0 + 6, key: kk + 300 });
    // portones 4 × 5 con tablillas
    for (const cx of [x0 + 10.2, x0 + 16.2]) {
      const sl = []; for (let z = 0.8; z < 5.3; z += 0.45) sl.push([[cx - 1.95, y + 0.07, z], [cx + 1.95, y + 0.07, z]]);
      put("front", S["Portones"], box(cx - 2.15, y - 0.02, 4.3, 0.08, 0.32, 5.3, { tone: "lo" }) + box(cx - 2.0, y, 4.0, 0.06, 0.32, 5.0, { tone: "hi", crease: "none" }) + lines(sl, { tone: "lo" }) + box(cx - 2.2, y, 4.4, 0.35, 5.32, 0.4, { tone: "mid" }), { x: cx, key: kk + 200 + cx });
    }
    // cenefa superior del tramo
    put("front", S["Cenefas y babetas"], bar([x0, D + 0.42, PARAPET - 0.25], [x0 + 20, D + 0.42, PARAPET - 0.25], 0.12, 0.4, [0, 1, 0], { tone: "lo" }) + lines([[[x0, D + 0.5, 0.45], [x0 + 20, D + 0.5, 0.45]]], { tone: "lo" }), { x: x0, key: kk + 500 });
    // marquesina en voladizo con tensores
    const ty = [x0 + 7.3, x0 + 13.2, x0 + 19.0];
    put("canopy", S["Marquesinas"], box(x0 + 5.9, D + 0.5, 13.8, 3.6, 6.2, 0.32, { tone: "lo", className: "dk" }) + lines(ty.map((tx) => [[tx, D + 0.33, 10.6], [tx, D + 3.9, 6.55]]), { tone: "mid" }) + D_(ty.flatMap((tx) => [at([tx, D + 0.33, 10.6]), at([tx, D + 3.9, 6.55])]), { size: 0.5, tone: "hi" }) + D_([7.5, 10, 12.5, 15, 17.5].map((dx) => at([x0 + dx + 1, D + 2.2, 6.18])), { size: 0.55, tone: "lit" }), { x: x0 + 12, key: kk });
  }
  // ---- 23 Piso industrial y 24 endurecedor: visibles por el corte y los portones ----
  {
    const s = S["Piso industrial"], se = S["Endurecedor y juntas"];
    for (let i = 0; i < 12; i++) {
      const x0 = i * 20;
      put("slab", s, box(x0 + 0.02, 0.05, 19.96, D - 0.1, 0, 0.18, { tone: "mid", crease: "none" }), { x: x0, key: i });
      put("slab", s, lines(Array.from({ length: 9 }, (_, j) => [[x0 + 0.02, 3 + j * 6.5, 0.19], [x0 + 19.98, 3 + j * 6.5, 0.19]]), { tone: "faint", dashed: true }), { x: x0, key: i + 0.5, t1: tAt(se, x0) });
      const joints = [[[x0 + 10, 0.07, 0.2], [x0 + 10, D - 0.07, 0.2]], ...[10, 20, 30, 40, 50].map((y) => [[x0 + 0.04, y, 0.2], [x0 + 19.96, y, 0.2]])];
      put("slab", se, box(x0 + 0.04, 0.07, 19.92, D - 0.14, 0.18, 0.01, { tone: "hi", crease: "none" }) + lines(joints, { tone: "lo" }), { x: x0, key: 100 + i });
    }
  }
  // ---- 25 Divisiones entre módulos (se ve la de x = 220, cara al corte) ----
  {
    const s = S["Divisiones entre módulos"];
    const pts = [[CUT, 0, 0.2], [CUT, D, 0.2], [CUT, D, ub(D)], [CUT, 30, ub(30)], [CUT, 0, ub(0)]];
    const ribs = []; for (let y = 1; y < D; y += 1) ribs.push([[CUT + 0.01, y, 0.3], [CUT + 0.01, y, ub(y) - 0.1]]);
    put("mid", s, face(pts, "iso-solid", lines(ribs, { tone: "faint" }) + lines([[[CUT + 0.01, 0, 2.5], [CUT + 0.01, D, 2.5]]], { tone: "lo" })), { x: CUT, key: depth([CUT, 30, 5]) - 3, frac: 0.1 });
  }
  // ---- 26 Instalaciones: campanas LED en el corte, red de incendio, tanques ----
  {
    const s = S["Instalaciones"];
    const leds = []; for (const x of [CUT + AX, CUT + 2 * AX]) for (let y = 7; y < D; y += 10) leds.push([x, y]);
    leds.forEach(([x, y]) => put("purlin", s, lines([[[x, y, ub(y)], [x, y, ub(y) - 2.2]]], { tone: "faint" }) + Sd(G.solidOf([[0, 0.05], [0.25, 0.3], [0.45, 0.45], [0.46, 0.01]], G.frameAlong([x, y, ub(y) - 2.2], [0, 0, -1]), P), { tone: "hi", lit: true }), { x, key: 1e5 + depth([x, y, 8]) }));
    put("mid", s, lines([[[CUT + 1, D - 1.2, 3.2], [L - 0.5, D - 1.2, 3.2]], [[CUT + 1, 1.2, 3.2], [L - 0.5, 1.2, 3.2]]], { tone: "lo" }) + D_([CUT + 5, CUT + 12, L - 2].map((x) => at([x, D - 1.2, 3.2])), { size: 0.7, tone: "mid" }), { x: CUT, key: depth([CUT + 10, D - 1, 3]) });
    // tanques de reserva de 15.000 L con bombas, al costado del extremo
    for (const ty of [8, 15]) put("out", s, cyl(251, ty, 1.5, 0.3, 4.2, { tone: "hi", crease: "lo" }, 32) + cyl(251, ty, 1.55, 0, 0.3, { tone: "lo" }, 32), { x: L, key: depth([251, ty, 2]) });
    put("out", s, box(246, 10.2, 2.4, 3.2, 0, 1.2, { tone: "mid" }) + hcyl([243, 11.8, 0.6], [1, 0, 0], 0.15, 3.0, { tone: "hi" }) + hcyl([248.4, 11.8, 0.6], [1, 0, 0], 0.15, 1.2, { tone: "hi" }), { x: L, key: depth([247, 11, 1]) + 1 });
  }
  // ---- Interior del corte: oficina en dos niveles (módulo 23) y racks (módulo 24) ----
  {
    const s = S["Lista para operar"];
    const ox = CUT + 0.6, oy = 2.0;
    put("mid", s, box(ox, oy, 8.6, 9, 0.2, 3.0, { tone: "hi", crease: "lo" }) + box(ox, oy, 8.6, 9, 3.2, 3.0, { tone: "hi", crease: "lo" }) + box(ox - 0.02, oy + 3, 8.64, 0.1, 3.0, 0.3, { tone: "lo" }) +
      box(ox + 8.6, oy + 1, 0.04, 7, 1.0, 1.6, { tone: "lo", className: "glass", crease: "none" }) + box(ox + 8.6, oy + 1, 0.04, 7, 4.2, 1.4, { tone: "lo", className: "glass", crease: "none" }), { x: CUT, key: depth([ox + 4, oy + 4, 3]), frac: 0.1 });
    // racks selectivos: 3 filas a lo largo de x
    for (const ry of [6, 16, 26, 36]) {
      const x0 = CUT + 11, x1 = CUT + 11 + 2.7 * 2, h = 8.0, posts = [], beams = [];
      for (let x = x0; x <= x1 + 0.01; x += 2.7) for (const yy of [ry, ry + 1.1]) posts.push([[x, yy, 0.2], [x, yy, h]]);
      for (let z = 1.6; z <= h + 0.01; z += 1.6) for (const yy of [ry, ry + 1.1]) beams.push([[x0, yy, z], [x1, yy, z]]);
      const pallets = []; for (let x = x0 + 0.2; x < x1 - 1; x += 2.7) for (let z = 0.2; z < h - 1; z += 1.6) if (((x * 7 + z * 3 + ry) | 0) % 5) pallets.push(box(x, ry + 0.1, 2.3, 0.9, z + 0.05, 1.1, { tone: "hi", crease: "none" }));
      put("mid", s, pallets.join("") + lines(beams, { tone: "lo" }) + lines(posts, { tone: "mid" }) + D_(posts.map(([p0]) => at(p0)), { size: 0.45, tone: "mid" }), { x: L, key: depth([CUT + 15, ry, 3]), t0: tAt(s) + 0.3 + ry / 80 });
    }
  }
  // ---- 27 Playón de maniobras, albañal ----
  {
    const s = S["Playón de maniobras"];
    for (let i = 0; i < 13; i++) {
      const x0 = -8 + i * 20, w = Math.min(20, 258 - x0);
      const joints = [[[x0 + 10, D + 0.5, 0.16], [x0 + 10, D + 36.5, 0.16]], ...[10, 20, 30].map((dy) => [[x0, D + dy, 0.16], [x0 + w, D + dy, 0.16]])];
      put("slab", s, box(x0, D + 0.5, w, 36, 0, 0.15, { tone: "hi", crease: "none" }) + lines(joints, { tone: "faint" }), { x: x0, key: 200 + i });
    }
    put("slab", s, box(-8, D + 1.3, 266, 0.6, 0.15, 0.02, { tone: "lo", crease: "none" }), { x: 120, key: 300 });
  }
  // ---- 28 Estacionamiento y señalización ----
  {
    const s = S["Estacionamiento y señalización"];
    const marks = []; for (let x = -6; x < 256; x += 20) marks.push(box(x + 2, D + 23.85, 8, 0.3, 0.15, 0.02, { tone: "mid", crease: "none" }));
    put("slab", s, marks.join("") + box(-8, D + 33.85, 266, 0.3, 0.15, 0.02, { tone: "mid", crease: "none" }), { x: 0, key: 400 });
    const stalls = []; for (let x = 228; x < 258; x += 2.6) stalls.push([[x, D + 36.5, 0.05], [x, D + 43, 0.05]]);
    put("slab", s, box(226, D + 36.5, 32, 6.5, 0, 0.04, { tone: "lo", crease: "none" }) + lines(stalls, { tone: "hi" }), { x: L, key: 410 });
  }
  // ---- 29 Servicios por módulo: pilares y tótems ----
  {
    const s = S["Servicios por módulo"];
    for (let m = 0; m < NMOD; m++) {
      const x = m * MOD + 5.6, y = D + 0.9;
      put("out", s, box(x - 0.3, y, 0.6, 0.4, 0, 1.4, { tone: "mid" }) + lines([[[x - 0.2, y + 0.41, 1.1], [x + 0.2, y + 0.41, 1.1]]], { tone: "faint" }), { x, key: depth([x, y, 0.7]) });
    }
    for (let g = 0; g < 12; g++) { const x = g * 20 + 3.0, y = D + 6.5; put("out", s, box(x - 0.3, y, 0.6, 0.25, 0, 2.6, { tone: "hi", crease: "lo" }) + lines([[[x - 0.2, y + 0.26, 2.2], [x + 0.2, y + 0.26, 2.2]], [[x - 0.2, y + 0.26, 1.9], [x + 0.1, y + 0.26, 1.9]]], { tone: "lo" }), { x, key: depth([x, y, 1]) }); }
    // luminarias del playón
    for (let x = 0; x <= 240; x += 40) { const y = D + 36; put("out", s, cyl(x, y, 0.13, 0, 9, { tone: "mid" }, 10) + bar([x, y, 9], [x, y - 1.6, 9.3], 0.12, 0.12, [1, 0, 0]) + box(x - 0.3, y - 2.1, 0.6, 0.7, 9.1, 0.2, { tone: "hi", lit: true }), { x, key: depth([x, y, 4]) }); }
  }
  // ---- 30 Lista para operar: camiones en los portones, autoelevador, cartel ----
  {
    const s = S["Lista para operar"];
    const truck = (cx) => {
      const y0 = D + 0.6;
      let o = box(cx - 1.25, y0 + 1.6, 2.5, 13.6, 1.25, 2.8, { tone: "hi", crease: "lo" }) + box(cx - 1.25, y0 + 15.4, 2.5, 2.6, 0.6, 2.7, { tone: "mid" }) + box(cx - 1.1, y0 + 17.98, 2.2, 0.05, 2.0, 1.0, { tone: "lo", className: "glass", crease: "none" });
      for (const yy of [y0 + 2.4, y0 + 3.6, y0 + 12.6, y0 + 16.6]) for (const xx of [cx - 1.25, cx + 1.05]) o += Sd(G.disc(0, 0.22, 0.5, G.frameAlong([xx, yy, 0.5], [1, 0, 0]), P), { tone: "lo" });
      return o;
    };
    [10.2, 56.2, 96.2, 136.2, 196.2].forEach((cx, i) => put("top", s, truck(cx), { x: cx, key: depth([cx, D + 9, 1]), t0: tAt(s) + 0.4 + i * 0.25 }));
    // cartel de acceso NODO FLEX
    put("top", s, box(244, D + 8, 0.5, 0.5, 0, 6) + box(250, D + 8, 0.5, 0.5, 0, 6) + sheet([243.6, D + 8.5, 3.6], [0, 0, 2.6], [7.4, 0, 0], 0.16, { tone: "hi", crease: "lo" }) + k.faceTextSvg(k.sideMatrix([244.1, D + 8.7], 6.0, P, "left"), "NODO FLEX", { size: 1.25, tone: "hi" }), { x: L, key: 9e6, t0: tAt(s) + 1.6 });
  }

  // ---- vehículos que acompañan la obra (se mueven en x, delante de la nave) ----
  const veh = {};
  const wheels = (pts, r = 0.5) => pts.map(([x, y]) => Sd(G.disc(0, 0.3, r, G.frameAlong([x, y, r], [0, 1, 0]), P), { tone: "lo" })).join("");
  // retroexcavadora / topadora
  veh.exc = box(-2, -1.4, 4, 2.8, 0.6, 1.2, { tone: "mid" }) + box(-1.2, -1.1, 1.8, 2.2, 1.8, 1.6, { tone: "hi", crease: "lo" }) + bar([2, 0, 1.2], [3.4, 0, 0.3], 0.3, 2.4, [0, 1, 0], { tone: "lo" }) + box(-2.2, -1.6, 4.4, 0.5, 0, 0.7, { tone: "lo" }) + box(-2.2, 1.1, 4.4, 0.5, 0, 0.7, { tone: "lo" });
  // rodillo compactador
  veh.roll = hcyl([1.6, -1.1, 0.75], [0, 1, 0], 0.75, 2.2, { tone: "hi" }) + box(-2.8, -1.0, 3.6, 2.0, 0.5, 1.0, { tone: "mid" }) + box(-2.4, -0.8, 1.6, 1.6, 1.5, 1.4, { tone: "hi", crease: "lo" }) + wheels([[-2.2, -1.2], [-2.2, 0.9]], 0.55);
  // perforadora de pilotes (orugas + mástil)
  veh.rig = box(-2.5, -1.8, 5, 0.7, 0, 0.8, { tone: "lo" }) + box(-2.5, 1.1, 5, 0.7, 0, 0.8, { tone: "lo" }) + box(-1.8, -1.2, 3.6, 2.4, 0.8, 1.4, { tone: "mid" }) + box(-1.6, -1.0, 1.4, 2.0, 2.2, 1.6, { tone: "hi", crease: "lo" }) + bar([1.6, 0, 0.8], [1.6, 0, 16], 0.4, 0.5, [1, 0, 0], { tone: "mid" }) + lines([[[1.9, 0, 15.6], [1.9, 0, 3.0]]], { tone: "lo" }) + hcyl([1.9, 0, 1.0], [0, 0, 1], 0.35, 2.4, { tone: "hi" });
  // grúa móvil con pluma reticulada
  {
    const mast = [2.6, 0, 3.4], tip = [2.6, -26, 20], pend = [1.6, 0, 6.4];
    const lattice = []; for (let j = 0; j < 10; j++) { const a = j / 10, b = (j + 1) / 10; const p = addv(mast, mul(sub(tip, mast), a)), q = addv(mast, mul(sub(tip, mast), b)); lattice.push([addv(p, [0.4, 0, 0]), addv(q, [-0.4, 0, 0])], [addv(p, [-0.4, 0, 0]), addv(q, [0.4, 0, 0])]); }
    veh.crane = box(-5, -1.3, 10, 2.6, 0.8, 1.2, { tone: "mid" }) + wheels([[-3.8, -1.35], [-1.8, -1.35], [1.8, -1.35], [3.8, -1.35]], 0.6) + box(4.2, -1.2, 1.6, 2.4, 2.0, 1.8, { tone: "hi", crease: "lo" }) + box(0.4, -1.1, 3.6, 2.2, 2.0, 1.6, { tone: "hi", crease: "lo" }) + box(-3.6, -1.0, 2.6, 2.0, 2.0, 1.2, { tone: "lo" }) +
      bar(addv(mast, [0.45, 0, 0]), addv(tip, [0.45, 0, 0]), 0.14, 0.14, [0, 0, 1], { tone: "mid" }) + bar(addv(mast, [-0.45, 0, 0]), addv(tip, [-0.45, 0, 0]), 0.14, 0.14, [0, 0, 1], { tone: "mid" }) + lines(lattice, { tone: "lo" }) + lines([[pend, tip], [tip, [2.6, -26, 13.2]]], { tone: "lo" }) + box(2.2, -26.4, 0.8, 0.8, 12.4, 0.8, { tone: "hi", lit: true });
  }
  // hidroelevador para paneles
  veh.lift = box(-1.4, -0.9, 2.8, 1.8, 0.3, 0.7, { tone: "mid" }) + wheels([[-1, -0.95], [1, -0.95]], 0.32) + lines([[[-1, 0, 1], [1, 0, 3]], [[1, 0, 1], [-1, 0, 3]], [[-1, 0, 3], [1, 0, 5]], [[1, 0, 3], [-1, 0, 5]], [[-1, 0, 5], [1, 0, 7]], [[1, 0, 5], [-1, 0, 7]]], { tone: "mid" }) + box(-1.4, -0.9, 2.8, 1.8, 7, 1.1, { tone: "hi", crease: "lo" });
  // camión mixer
  veh.mixer = box(-4.6, -1.2, 9.4, 2.4, 0.7, 0.6, { tone: "lo" }) + box(3.0, -1.2, 2.2, 2.4, 1.3, 2.0, { tone: "hi", crease: "lo" }) + Sd(G.solidOf([[0, 0.4], [1.2, 1.25], [3.6, 1.25], [5.4, 0.55], [5.5, 0.01]], G.frameAlong([2.6, 0, 2.6], unit([-1, 0, 0.32])), P), { tone: "hi" }) + wheels([[-3.6, -1.25], [-2.4, -1.25], [3.8, -1.25]], 0.55);
  // rutas: [vehículo, y, paso, x desde, x hasta]
  const TR = [
    ["exc", 30, "Retiro del suelo vegetal"], ["roll", 30, "Relleno y compactación"], ["rig", 10, "Pilotes"], ["rig", 50, "Pilotes"],
    ["mixer", D + 6, "Cabezales y bases"], ["crane", D + 6, "Columnas"], ["crane", D + 6, "Vigas de los pórticos"], ["crane", D + 6, "Correas de cubierta"],
    ["crane", D + 6, "Chapa U45"], ["lift", D + 3.2, "Paneles de fachada"], ["lift", D + 3.2, "Franjas de marca"], ["lift", D + 4.5, "Marquesinas"],
    ["mixer", D + 8, "Piso industrial"], ["mixer", D + 14, "Playón de maniobras"],
  ];
  const tracks = TR.map(([v, y, st]) => { const i = S[st]; return { v, y, t0: START[i], t1: START[i] + STEPS[i][2], a: START[i] + 0.12, b: START[i] + 0.12 + STEPS[i][2] * 0.72 }; });
  const vehSvg = Object.fromEntries(Object.entries(veh));
  const vx = k.axisVector(P, [1, 0, 0]), vy = k.axisVector(P, [0, 1, 0]), vz = k.axisVector(P, [0, 0, 1]);

  return { P, LOT, base: base.join(""), parts, veh: vehSvg, tracks, vx, vy, vz, width, height, at, depth, k, G };
}
