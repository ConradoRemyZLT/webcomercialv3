// Herramientas comunes de las figuras isométricas (estilo anatomy) de ZLT · Presentaciones.
// Sigue el patrón de la referencia v10 (fuentes/nodo10.mjs): modelo en metros, pasos de obra reales,
// cada pieza con capa de pintado, momento de aparición y grupo.
//
// El kit es el de la skill anatomy-style. Se busca solo en esta PC (trabajo/herramientas/entorno.mjs); si no aparece,
// indicar la carpeta que contiene kit/ y scripts/ con la variable de entorno ANATOMY_KIT.
import { pathToFileURL } from "node:url";
import { buscarKit } from "../herramientas/entorno.mjs";

export const SKILL = buscarKit();
if (!SKILL) throw new Error("No encuentro el kit de anatomy (skill anatomy-style). Indicá su carpeta con la variable ANATOMY_KIT.");
const kNS = await import(pathToFileURL(SKILL + "/kit/iso-kit.mjs").href);
// v2.1 (04/12, Conra): órbita. Con globalThis.ZLT_ORBITA = { escala } la figura se encuadra con esa escala y con el centro
// del modelo en el centro de la lámina, para que al girar no salte de lugar. Con ZLT_ORBITA = { medir: [] } solo anota la
// escala que entraría en ese ángulo (primera pasada de orbitar-armar.mjs). Sin ZLT_ORBITA, el encuadre de siempre.
function encuadreFijo(points, width, height, opts = {}) {
  const O = globalThis.ZLT_ORBITA;
  if (!O) return kNS.fitProjection(points, width, height, opts);
  const pad = opts.pad ?? 24, azimuth = opts.azimuth ?? kNS.AZIMUTH, elevation = opts.elevation ?? kNS.ELEVATION;
  const lo = [0, 1, 2].map((i) => Math.min(...points.map((p) => p[i]))), hi = [0, 1, 2].map((i) => Math.max(...points.map((p) => p[i])));
  const c = lo.map((v, i) => (v + hi[i]) / 2);
  const unit = { origin: [0, 0], scale: 1, azimuth, elevation }, c0 = kNS.iso(c, unit);
  // se mide con las 8 esquinas de la caja del modelo
  const esq = []; for (const x of [lo[0], hi[0]]) for (const y of [lo[1], hi[1]]) for (const z of [lo[2], hi[2]]) esq.push(kNS.iso([x, y, z], unit));
  const mx = Math.max(...esq.map((q) => Math.abs(q[0] - c0[0]))), my = Math.max(...esq.map((q) => Math.abs(q[1] - c0[1])));
  const escala = Math.min((width / 2 - pad) / mx, (height / 2 - pad) / my);
  if (O.medir) O.medir.push(escala);
  const s = O.escala || escala;
  return { origin: [width / 2 - c0[0] * s, height / 2 - c0[1] * s], scale: s, azimuth, elevation };
}
export const k = { ...kNS, fitProjection: encuadreFijo };
export const G = await import(pathToFileURL(SKILL + "/kit/lathe.mjs").href);

export const f2 = (n) => Math.round(n * 100) / 100;

// ───────── línea de tiempo ─────────
// pasos: [nombre, dato, segundos]. Devuelve inicio de cada paso, total y un índice por nombre.
export function tiempos(STEPS, arranque = 0.6, cola = 0.4) {
  let acc = arranque; const START = STEPS.map(([, , d]) => { const s = acc; acc += d; return s; });
  return { START, TOTAL: acc + cola, S: Object.fromEntries(STEPS.map(([n], i) => [n, i])) };
}

// ───────── geometría plana ─────────
export const sub = (a, b) => a.map((v, i) => v - b[i]);
export const addv = (a, b) => a.map((v, i) => v + b[i]);
export const mul = (a, s) => a.map((v) => v * s);
export const len = (a) => Math.hypot(...a);
export const unit = (v) => { const n = Math.hypot(...v) || 1; return v.map((c) => c / n); };
export const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const areaPoli = (p) => { let a = 0; for (let i = 0; i < p.length; i++) { const q = p[(i + 1) % p.length]; a += p[i][0] * q[1] - q[0] * p[i][1]; } return a / 2; };
export const largoPoli = (p, cerrada = false) => { let l = 0; for (let i = 0; i < p.length - (cerrada ? 0 : 1); i++) { const q = p[(i + 1) % p.length]; l += Math.hypot(q[0] - p[i][0], q[1] - p[i][1]); } return l; };
// saca puntos repetidos y colineales
export function limpiar(p, eps = 0.05) {
  const o = []; for (const q of p) if (!o.length || Math.hypot(q[0] - o.at(-1)[0], q[1] - o.at(-1)[1]) > eps) o.push(q);
  if (o.length > 1 && Math.hypot(o[0][0] - o.at(-1)[0], o[0][1] - o.at(-1)[1]) <= eps) o.pop();
  return o;
}
// desplaza un polígono simple d metros hacia afuera (d > 0) o hacia adentro (d < 0), con encuentros a inglete
export function desplazar(p, d) {
  const s = areaPoli(p) > 0 ? 1 : -1, n = p.length, out = [];
  for (let i = 0; i < n; i++) {
    const a = p[(i + n - 1) % n], b = p[i], c = p[(i + 1) % n];
    const e1 = unit([b[0] - a[0], b[1] - a[1]]), e2 = unit([c[0] - b[0], c[1] - b[1]]);
    const n1 = [e1[1] * s, -e1[0] * s], n2 = [e2[1] * s, -e2[0] * s];       // normales hacia afuera
    const m = unit([n1[0] + n2[0], n1[1] + n2[1]]), cosm = Math.max(0.35, m[0] * n1[0] + m[1] * n1[1]);
    out.push([b[0] + (m[0] * d) / cosm, b[1] + (m[1] * d) / cosm]);
  }
  return out;
}
// recorta un polígono a la franja x0 ≤ x ≤ x1 (Sutherland–Hodgman)
export function franjaX(p, x0, x1) {
  const corte = (pol, dentro, cruce) => { const o = []; for (let i = 0; i < pol.length; i++) { const a = pol[i], b = pol[(i + 1) % pol.length], ia = dentro(a), ib = dentro(b); if (ia) o.push(a); if (ia !== ib) o.push(cruce(a, b)); } return o; };
  const enX = (x) => (a, b) => { const t = (x - a[0]) / (b[0] - a[0]); return [x, a[1] + (b[1] - a[1]) * t]; };
  let o = corte(p, (q) => q[0] >= x0, enX(x0)); if (o.length < 3) return [];
  o = corte(o, (q) => q[0] <= x1, enX(x1)); return o.length < 3 ? [] : o;
}
// Igual que franjaX, pero devuelve una lista de polígonos. En un polígono cóncavo la franja puede cortar dos o más
// lóbulos separados; franjaX los devuelve unidos por un «puente» sin superficie sobre la línea de corte, que al pintarse
// con costura deja una línea fina fuera del lote. Acá se separan. Si la franja corta un solo lóbulo, devuelve [franjaX(…)]
// sin tocar: el dibujo de los modelos que ya la usaban no cambia.
export function franjasX(p, x0, x1) {
  const o = franjaX(p, x0, x1);
  if (o.length < 3) return [];
  const eps = 1e-6, n = o.length;
  const enLinea = (xc) => o.map((q, i) => (Math.abs(q[0] - xc) < eps ? i : -1)).filter((i) => i >= 0);
  const lineas = [x0, x1].map((xc) => ({ xc, ids: enLinea(xc) }));
  if (lineas.every((l) => l.ids.length <= 2)) return [o];
  // aristas del polígono, sin las que corren sobre una línea de corte
  const ady = o.map(() => []), une = (a, b) => { if (a !== b && !ady[a].includes(b)) { ady[a].push(b); ady[b].push(a); } };
  for (let i = 0; i < n; i++) { const j = (i + 1) % n; if (Math.abs(o[i][0] - o[j][0]) < eps && lineas.some((l) => Math.abs(o[i][0] - l.xc) < eps)) continue; une(i, j); }
  // sobre cada línea de corte, el borde real va de a pares: 1.º con 2.º, 3.º con 4.º… (ordenados por y)
  for (const l of lineas) {
    const ids = [...l.ids].sort((a, b) => o[a][1] - o[b][1]);
    if (ids.length % 2) return [o];                                  // caso raro (un vértice justo sobre la línea): se deja como estaba
    for (let k2 = 0; k2 < ids.length; k2 += 2) une(ids[k2], ids[k2 + 1]);
  }
  if (ady.some((a) => a.length !== 2)) return [o];
  const visto = Array(n).fill(false), out = [];
  for (let s = 0; s < n; s++) {
    if (visto[s]) continue;
    const loop = []; let a = s, ant = -1;
    while (!visto[a]) { visto[a] = true; loop.push(o[a]); const sig = ady[a][0] !== ant ? ady[a][0] : ady[a][1]; ant = a; a = sig; }
    if (loop.length >= 3 && Math.abs(areaPoli(loop)) > 1e-6) out.push(loop);
  }
  return out.length ? out : [o];
}
// puntos cada "paso" metros a lo largo de una polilínea: [{p:[x,y], d:[dx,dy], s}]
export function alLargo(p, paso, { cerrada = false, desde = 0 } = {}) {
  const out = []; let falta = desde, s = 0; const n = p.length - (cerrada ? 0 : 1);
  for (let i = 0; i < n; i++) {
    const a = p[i], b = p[(i + 1) % p.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < 1e-6) continue;
    const d = [(b[0] - a[0]) / L, (b[1] - a[1]) / L];
    while (falta <= L) { out.push({ p: [a[0] + d[0] * falta, a[1] + d[1] * falta], d, s: s + falta }); falta += paso; }
    falta -= L; s += L;
  }
  return out;
}
// n puntos repartidos parejo a lo largo de varias polilíneas
export function repartir(polis, n, cerrada = false) {
  const total = polis.reduce((t, p) => t + largoPoli(p, cerrada), 0), paso = total / n; let resto = paso / 2; const out = [];
  for (const p of polis) { const L = largoPoli(p, cerrada); for (const q of alLargo(p, paso, { cerrada, desde: resto })) out.push(q); resto = (((resto - L) % paso) + paso) % paso; }
  return out.slice(0, n);
}

// ───────── herramientas de dibujo sobre una proyección ─────────
export function herramientas(P) {
  const at = (p) => k.iso(p, P);
  const Sd = (paths, style) => k.solidSvg(paths, style);
  const Ln = (d, style) => k.lineSvg(d, style);
  const D_ = (pts, style) => k.dotsSvg(pts, style);
  const V = G.viewOf(P);
  const depth = (p) => p[0] * V[0] + p[1] * V[1] + p[2] * V[2];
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
  // prisma vertical de planta cualquiera (convexa o casi): lotes, plateas, edificios girados
  const prisma = (pts, z, h, style = { tone: "mid" }) => Sd(G.prismOf(G.frameOf([0, 0, z], [0, 0, 1], [1, 0, 0], [0, 1, 0]), pts, 0, h, P), style);
  // caja girada: centro, ancho a lo largo de dir, fondo perpendicular
  function cajaGirada(c, dir, w, d, z, h, style) {
    const u = unit(dir), n = [-u[1], u[0]];
    const p = [[-w / 2, -d / 2], [w / 2, -d / 2], [w / 2, d / 2], [-w / 2, d / 2]].map(([a, b]) => [c[0] + u[0] * a + n[0] * b, c[1] + u[1] * a + n[1] * b]);
    return prisma(p, z, h, style);
  }
  const lines = (pairs, style) => Ln(pairs.map(([p, q]) => k.segment(p, q, P)).join(""), style);
  const poli = (pts, z, style, cerrada = false) => Ln(k.pathOf(pts.map((p) => at([p[0], p[1], p[2] ?? z])), cerrada), style);
  const cyl = (x, y, r, z, h, style = { tone: "mid" }, n = 24) => Sd(k.cylinder(x, y, r, z, h, P, n), style);
  const hcyl = (o, axis, r, l, style = { tone: "hi" }) => Sd(G.solidOf([[0, r], [l, r]], G.frameAlong(o, axis), P), style);
  const cono = (x, y, z, r, h, style = { tone: "mid" }) => Sd(G.solidOf([[0, r], [h * 0.55, r * 0.62], [h, 0.01]], G.frameAlong([x, y, z], [0, 0, 1]), P), style);
  // cara plana en el piso (z fijo): relleno + tono, sin volumen. tono: "top" | 0..3. clase: acc | dk | g1 | g2 | g3 | glass
  function plano(pts, z, { tono = "top", clase = "", borde = null, costura = true } = {}) {
    if (!pts || pts.length < 3) return "";
    const d = k.pathOf(pts.map((p) => at([p[0], p[1], z])), true);
    const cara = tono === "top" ? `<path class="iso-top" d="${d}"/>` : `<path class="iso-shade" data-shade="${tono}" d="${d}"/>`;
    return `<g class="iso-solid${clase ? " " + clase : ""}"${costura ? ` data-seamless=""` : ""}><path class="iso-fill" d="${d}"/>${cara}${borde ? `<path class="iso-line iso-edge" data-tone="${borde}" d="${d}"/>` : ""}</g>`;
  }
  const grupo = (clase, svg) => `<g class="${clase}">${svg}</g>`;
  return { at, Sd, Ln, D_, depth, box, bar, sheet, prisma, cajaGirada, lines, poli, cyl, hcyl, cono, plano, grupo };
}

// ───────── piezas con capa de pintado, momento de aparición y grupo ─────────
export function piezas({ STEPS, START, LAYER, grupoDe, largo }) {
  const parts = [];
  const tAt = (step, x = null, frac = 0.72) => START[step] + 0.12 + (x == null ? 0 : Math.max(0, Math.min(1, x / largo)) * STEPS[step][2] * frac);
  // bb: caja envolvente [x0, x1, y0, y1, z0, z1] en metros, para ordenarCajas() en las vistas giradas. En la vista
  // original no se usa y el dibujo queda tal cual. capa queda anotada para poder filtrar por ella.
  const put = (layer, step, svg, { x = null, key = 0, t0 = null, t1 = null, frac, g = null, bb = null } = {}) => {
    if (!svg) return;
    if (!(layer in LAYER)) throw new Error("capa de pintado desconocida: " + layer);
    parts.push({ key: LAYER[layer] + key, t0: t0 ?? tAt(step, x, frac), t1, svg, step, g: g || grupoDe(step, layer), capa: layer, bb });
  };
  return { parts, put, tAt };
}

// ───────── vistas giradas ─────────
// Una figura con vistas giradas tiene dos cámaras. El soporte (placa, regla, pedestales, rótulos) se dibuja siempre con la
// cámara original P0, así queda fijo en la pantalla. El predio se dibuja con la misma cámara girada "giro" × 90° alrededor
// de su centro: gira en el lugar. centroPredio es el centro del lote en coordenadas del predio; centroSoporte, dónde cae ese
// centro sobre el soporte (cambia si el lote girado ocupa otro rectángulo). Con giro 0 devuelve P0 tal cual.
export function camaraGirada(P0, giro, centroPredio, centroSoporte = centroPredio) {
  const q = ((giro % 4) + 4) % 4;
  if (q === 0) return P0;
  const g = { ...P0, azimuth: P0.azimuth + 90 * q, origin: [0, 0] }, a = k.iso([centroSoporte[0], centroSoporte[1], 0], P0), b = k.iso([centroPredio[0], centroPredio[1], 0], g);
  return { ...g, origin: [a[0] - b[0], a[1] - b[1]] };
}
// hacia dónde mira la cámara de una proyección: qué caras de una caja alineada a los ejes se ven
export function carasVistas(P) { const V = G.viewOf(P); return { V, xNeg: V[0] < 0, xPos: V[0] > 0, yNeg: V[1] < 0, yPos: V[1] > 0 }; }

// ───────── orden de pintado por cajas envolventes ─────────
// Orden de pintado de una capa en las vistas giradas. Cada pieza trae su caja [x0, x1, y0, y1, z0, z1] en metros (el bb de
// put). Una pieza va antes que otra si un plano x, y o z las separa y la cámara está del lado de la otra (regla del plano
// separador, la misma de detallesOrdenados). Si dos planos dicen cosas opuestas, las piezas no se tapan y no se ordenan
// entre sí. Con eso se arma un orden topológico; entre las libres va primero la más lejana. Las claves escritas a mano para
// la cámara original no se usan. Reglas para que funcione:
//   · las cajas de dos piezas no se deben cruzar: una caja larga arma ciclos, y el conjunto se parte donde la obra tiene
//     una junta (módulo, panel, entre postes de baranda);
//   · la caja puede estar recortada a propósito para que un plano separe dos piezas, anotando al lado por qué;
//   · tolerancia de 5 mm: subirla no saca ciclos, los agrega.
// Diagnóstico: CAJAS_DEBUG (o ALAMOS_DEBUG) avisa en vez de cortar y cuenta los ciclos, que tienen que dar cero;
// CAJAS_CICLOS (o ALAMOS_CICLOS) imprime la cadena de cada uno. Con STEPS, la cadena nombra el paso de obra.
// Devuelve cuántos ciclos hubo que romper por profundidad.
export function ordenarCajas(items, VV, base, { tol = 0.005, STEPS = null } = {}) {
  const debug = process.env.CAJAS_DEBUG || process.env.ALAMOS_DEBUG, verCiclos = process.env.CAJAS_CICLOS || process.env.ALAMOS_CICLOS;
  const sin = items.filter((p) => !p.bb);
  if (sin.length) { const m = `ordenarCajas: ${sin.length} piezas sin caja (paso ${sin[0].step})`; if (debug) console.warn(m); else throw new Error(m); items = items.filter((p) => p.bb); }
  const n = items.length, ady = items.map(() => []), entra = Array(n).fill(0);
  const detras = (a, b) => (a[1] <= b[0] + tol && VV[0] > 0) || (b[1] <= a[0] + tol && VV[0] < 0) || (a[3] <= b[2] + tol && VV[1] > 0) || (b[3] <= a[2] + tol && VV[1] < 0) || a[5] <= b[4] + tol;
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const ab = detras(items[i].bb, items[j].bb), ba = detras(items[j].bb, items[i].bb);
    if (ab && !ba) { ady[i].push(j); entra[j]++; } else if (ba && !ab) { ady[j].push(i); entra[i]++; } }
  const prof = items.map(({ bb }) => ((bb[0] + bb[1]) / 2) * VV[0] + ((bb[2] + bb[3]) / 2) * VV[1] + ((bb[4] + bb[5]) / 2) * VV[2]);
  const hecho = Array(n).fill(false), ord = []; let ciclos = 0;
  while (ord.length < n) {
    let m = -1; for (let i = 0; i < n; i++) if (!hecho[i] && entra[i] === 0 && (m < 0 || prof[i] < prof[m])) m = i;
    if (m < 0) { ciclos++; for (let i = 0; i < n; i++) if (!hecho[i] && (m < 0 || prof[i] < prof[m])) m = i;
      if (verCiclos) { const pre = items.map(() => []); items.forEach((_, i) => { if (!hecho[i]) for (const j of ady[i]) if (!hecho[j]) pre[j].push(i); });
        const cad = [m]; let a = m; for (let s = 0; s < 8 && pre[a].length; s++) { a = pre[a][0]; cad.push(a); if (a === m) break; }
        console.warn("ciclo:", cad.map((i) => `${STEPS ? STEPS[items[i].step][0] : "paso " + items[i].step} ${items[i].bb.map((v) => v.toFixed(2)).join(",")}`).join("  <-  ")); } }
    hecho[m] = true; ord.push(m); for (const j of ady[m]) entra[j]--;
  }
  if (ciclos && debug) console.warn(`ordenarCajas: ${ciclos} ciclos resueltos por profundidad`);
  ord.forEach((i, r) => { items[i].key = base + r * 0.01; });
  return ciclos;
}

// ───────── detalles ampliados, ordenados por cajas envolventes ─────────
// detallesOrdenados({ P, P0, put, tAt, S }) devuelve detalle(centro, E, off, g, pend): un conjunto de piezas ampliadas E veces,
// apoyado en el punto "centro" del soporte, que gira con el predio. Cada pieza lleva su caja envolvente
// [x0, x1, y0, y1, z0, z1] en metros reales. Con las cajas se arma el orden de pintado para la cámara de cada vista: una pieza
// queda detrás de otra si un plano x, y o z las separa y la cámara está del lado de la otra. Así el mismo modelo sirve para
// las cuatro vistas sin ordenar nada a mano. Reglas para que funcione:
//   · las cajas de dos piezas no se deben cruzar (partir la pieza si hace falta: por ejemplo, las alas a cada lado del alma);
//   · tolerancia de 2 mm: piezas que se tocan cuentan como separadas;
//   · pend = [pendiente, x de referencia]: las piezas marcadas { pend: true } (las que acompañan un plano inclinado, como
//     el dintel) se comparan entre sí con la altura medida desde ese plano, que también es un plano que las separa.
// Piezas: caja (paralelepípedo), perfilY (prisma de polígono [x, z] extruido en y), hex (tuerca o cabeza, eje "z" o "x"),
// barra (cilindro vertical). Cada una recibe el paso de obra en que aparece y, opcional, { dt, t1, pend }. fin(clave) las
// entrega a put() en la capa "top", con claves desde "clave".
export function detallesOrdenados({ P, P0, put, tAt, S }) {
  const VV = G.viewOf(P);
  return function detalle(centro, E, off, g, pend = null) {
    const PD = { ...P, origin: k.iso(centro, P0) }, TD = herramientas(PD), items = [];
    const X = (x) => (x - off[0]) * E, Y = (y) => (y - off[1]) * E, Z = (z) => (z - off[2]) * E;
    const add = (paso, bb, svg, o = {}, zs = null) => {
      const bs = o && o.pend && pend ? zs || [bb[4] - pend[0] * (bb[1] - pend[1]), bb[5] - pend[0] * (bb[0] - pend[1])] : null;
      items.push({ paso, bb, bs, svg, ...o });
    };
    const acero = { tone: "mid", crease: "lo" };
    const A = {
      caja: (paso, bb, st = acero, o) => add(paso, bb, TD.prisma([[X(bb[0]), Y(bb[2])], [X(bb[1]), Y(bb[2])], [X(bb[1]), Y(bb[3])], [X(bb[0]), Y(bb[3])]], Z(bb[4]), (bb[5] - bb[4]) * E, st), o),
      // prisma extruido a lo largo de y, de polígono [x, z] (almas en pendiente, alas acarteladas, cartelas)
      perfilY: (paso, pol, y0, y1, st = acero, o) => { const xs = pol.map((q) => q[0]), zs = pol.map((q) => q[1]);
        add(paso, [Math.min(...xs), Math.max(...xs), y0, y1, Math.min(...zs), Math.max(...zs)], TD.Sd(G.prismOf(G.frameOf([0, Y(y0), 0], [0, 1, 0], [0, 0, 1], [1, 0, 0]), pol.map(([x, z]) => [Z(z), X(x)]), 0, (y1 - y0) * E, PD), st), o, pend ? [Math.min(...pol.map(([x, z]) => z - pend[0] * (x - pend[1]))), Math.max(...pol.map(([x, z]) => z - pend[0] * (x - pend[1])))] : null); },
      // tuerca o cabeza hexagonal de "af" entre caras: eje "z" con centro [x, y], o eje "x" con centro [y, z]; arranca en s0 y mide h
      hex: (paso, eje, c, af, s0, h, st = { tone: "hi", crease: "lo" }, o) => { const r = af / Math.sqrt(3), pol = Array.from({ length: 6 }, (_, i) => [Math.cos((i * Math.PI) / 3) * r * E, Math.sin((i * Math.PI) / 3) * r * E]);
        if (eje === "z") add(paso, [c[0] - r, c[0] + r, c[1] - af / 2, c[1] + af / 2, s0, s0 + h], TD.Sd(G.prismOf(G.frameOf([X(c[0]), Y(c[1]), Z(s0)], [0, 0, 1], [1, 0, 0], [0, 1, 0]), pol, 0, h * E, PD), st), o);
        else add(paso, [s0, s0 + h, c[0] - r, c[0] + r, c[1] - af / 2, c[1] + af / 2], TD.Sd(G.prismOf(G.frameOf([X(s0), Y(c[0]), Z(c[1])], [1, 0, 0], [0, 1, 0], [0, 0, 1]), pol, 0, h * E, PD), st), o); },
      barra: (paso, c, r, z0, z1, st = acero, o) => add(paso, [c[0] - r, c[0] + r, c[1] - r, c[1] + r, z0, z1], TD.cyl(X(c[0]), Y(c[1]), r * E, Z(z0), (z1 - z0) * E, st, 14), o),
      fin: (clave) => {
        const n = items.length, tol = 0.0021, ady = items.map(() => []), entra = Array(n).fill(0);
        const bajo = (p, q) => (p.bs && q.bs ? p.bs[1] <= q.bs[0] + tol : p.bb[5] <= q.bb[4] + tol);
        const detras = (p, q) => { const a = p.bb, b = q.bb; return (a[1] <= b[0] + tol && VV[0] > 0) || (b[1] <= a[0] + tol && VV[0] < 0) || (a[3] <= b[2] + tol && VV[1] > 0) || (b[3] <= a[2] + tol && VV[1] < 0) || bajo(p, q); };
        for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const ab = detras(items[i], items[j]), ba = detras(items[j], items[i]);
          if (ab && !ba) { ady[i].push(j); entra[j]++; } else if (ba && !ab) { ady[j].push(i); entra[i]++; } }
        const prof = items.map(({ bb }) => ((bb[0] + bb[1]) / 2) * VV[0] + ((bb[2] + bb[3]) / 2) * VV[1] + ((bb[4] + bb[5]) / 2) * VV[2]);
        const hecho = Array(n).fill(false), ord = [];
        while (ord.length < n) {
          let m = -1; for (let i = 0; i < n; i++) if (!hecho[i] && entra[i] === 0 && (m < 0 || prof[i] < prof[m])) m = i;
          if (m < 0) for (let i = 0; i < n; i++) if (!hecho[i] && (m < 0 || prof[i] < prof[m])) m = i;     // ciclo: sigue con la más lejana
          hecho[m] = true; ord.push(m); for (const j of ady[m]) entra[j]--;
        }
        ord.forEach((i, r) => { const it = items[i]; put("top", S[it.paso], it.svg, { key: clave + r * 0.01, t0: tAt(S[it.paso]) + (it.dt || 0), t1: it.t1, g }); });
      },
    };
    return A;
  };
}
