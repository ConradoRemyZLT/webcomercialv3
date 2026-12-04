// Añelo Plaza Shopping en estilo anatomy: los lotes 10 y 11 (dos tiras de locales en L, en dos plantas, alrededor de un
// paseo a cielo abierto sobre calle Los Loros) armándose por rubros de obra, con un local en corte, ampliado 2 veces,
// sobre un pedestal: fundación, platea, columnas, entrepiso, galería, cubierta, cerramientos y los dos locales.
// FUENTES: no se encontró biblioteca técnica del shopping (sin legajo, cortes ni cómputo en las carpetas sincronizadas).
// Se dibuja desde las plantas del brochure (p. 11 y 12: plantas baja y alta de los lotes 10 y 11, croquis de ubicación),
// medidas sobre el plano con escala deducida de las superficies publicadas, y desde fotos de obra y renders del proyecto
// (carpeta Anelo_Plaza_Shopping de Comunicación y Marketing). Todo lo que no figura está en SIN_DATO. Sin precios ni avances.
import { k, G, tiempos, herramientas, piezas, desplazar } from "./comun.mjs";

export const ID = "anelo-plaza-shopping", TITULO = "Añelo Plaza Shopping";
export const ACENTO = "#C9825A", ACENTO_CARAS = ["#E8B697", "#C98A66"];   // durazno del manual de marca (aplicaciones); a confirmar
export const ETIQUETA = "Añelo Plaza Shopping: los lotes 10 y 11, dos tiras de locales en L de dos plantas alrededor de un paseo a cielo abierto, armándose por rubros de obra, con un local en corte ampliado.";
export const VISTA = { w: 1600, h: 720 };
export const TRAZO = 0.8;

export const STEPS = [
  ["Replanteo", "Lotes 10 y 11: dos tiras en L de 5,74 m de fondo; la línea sobre calle Los Loros corta los lotes en diagonal.", 2.6],
  ["Limpieza y nivelación", "Terreno nivelado con suelo granular (fotos de obra); volúmenes sin dato.", 2.2],
  ["Bases y vigas de fundación", "Sin dato de tipo y medidas de fundación: se dibujan bases aisladas bajo cada columna.", 2.4],
  ["Platea y pernos de anclaje", "Platea de hormigón con pernos y placas para las columnas metálicas (fotos de obra).", 2.6],
  ["Columnas metálicas", "Perfiles metálicos en cada medianera de local, en el fondo, el frente y el borde de la galería (fotos).", 3.0],
  ["Vigas de entrepiso", "Vigas doble T entre columnas que reciben la planta alta y la galería (fotos de obra).", 2.6],
  ["Losa de entrepiso y galería", "Losa con encofrado de borde; la galería de planta alta vuela hacia el paseo (fotos de obra).", 2.8],
  ["Estructura de cubierta", "Vigas inclinadas y correas metálicas a un agua (fotos de obra).", 2.6],
  ["Chapa de cubierta", "Chapa trapezoidal gris a un agua, con alero sobre la galería (fotos de obra).", 3.0],
  ["Cenefas y zinguería", "Cenefa de chapa en todo el borde del alero (fotos de obra).", 2.0],
  ["Paneles de cierre", "Panel claro con correas laterales en fondos y testeros (fotos de obra).", 2.6],
  ["Divisiones entre locales", "23 locales en los lotes 10 y 11: 12 en el lote 10 y 11 en el lote 11 (plantas del brochure).", 2.6],
  ["Vidriados de planta baja", "Frentes vidriados de piso a dintel con carpintería oscura (renders del brochure).", 3.0],
  ["Vidriados de planta alta", "Planta alta vidriada hacia la galería (renders del brochure).", 2.6],
  ["Barandas de galería", "Baranda metálica en el borde de la galería (renders del brochure).", 2.2],
  ["Escaleras metálicas", "Escalera exterior de chapa entre el paseo y la galería (renders); ubicación sin dato.", 2.4],
  ["Instalaciones", "Sin dato del proyecto de instalaciones; se dibujan los tableros solo como placas en los testeros.", 2.0],
  ["Alumbrado del paseo", "Columnas de alumbrado LED en el paseo y la vereda (fotos nocturnas de obra).", 2.4],
  ["Locales tipo 2", "La unidad más chica de los lotes 10 y 11 tiene 34,8 m² (brochure): 5,74 × 6,06 m en planta.", 2.6],
  ["Locales tipo 3 y 3A", "Locales de doble módulo en el codo de cada L (plantas del brochure).", 2.4],
  ["Local banco", "Local ancla en las dos plantas del lote 11, de hasta 382 m² (brochure, p. 12).", 2.8],
  ["Interiores", "Equipamiento ilustrativo: oficina y local gastronómico, como en los renders interiores.", 2.6],
  ["Solado del paseo", "Losetas de hormigón en todo el paseo (fotos de obra).", 2.4],
  ["Canteros y césped", "Canteros triangulares de césped junto a la vereda (fotos de obra).", 2.0],
  ["Bancos y mesas", "Bancos calados y mesas redondas de hormigón (fotos de obra).", 2.2],
  ["Arbolado", "Árboles en el paseo (renders); especies y cantidad sin dato.", 2.2],
  ["Veredas", "Vereda de adoquines sobre calle Los Loros (fotos de obra).", 2.0],
  ["Estacionamiento", "Dársenas de adoquines con demarcación blanca frente al paseo (fotos); cantidad sin dato.", 2.4],
  ["Paseo en funcionamiento", "Shopping a cielo abierto con locales en dos niveles: gente en el paseo y autos en las dársenas.", 3.4],
];
const { START, TOTAL, S } = tiempos(STEPS);

export const GROUPS = [
  ["terreno", "Terreno", "Lotes 10 y 11 nivelados; línea municipal en diagonal sobre calle Los Loros."],
  ["fundaciones", "Fundaciones", "Platea de hormigón con pernos de anclaje; bases sin dato."],
  ["estructura", "Estructura", "Columnas y vigas metálicas, losa de entrepiso y galería de planta alta."],
  ["cubierta", "Cubierta", "Chapa trapezoidal a un agua sobre correas, con alero y cenefa."],
  ["cerramientos", "Cerramientos", "Paneles claros en fondos y testeros, frentes vidriados, barandas y escaleras."],
  ["instalaciones", "Instalaciones", "Alumbrado del paseo; proyecto de instalaciones sin dato."],
  ["locales", "Locales", "23 locales de 34,8 a 382 m² en los lotes 10 y 11, en dos plantas."],
  ["exterior", "Paseo y accesos", "Losetas, canteros, bancos, árboles, vereda y dársenas de estacionamiento."],
  ["operacion", "Operación", "El paseo en funcionamiento."],
  ["corte", "Local en corte", "Local 02 / 08 del lote 10 ampliado 2 veces: base, platea, columnas, entrepiso, galería, cubierta, panel de fondo y vidriado."],
];
export const EXPLODE = { fundaciones: [0, 0, -5], estructura: [0, 0, 0], cubierta: [0, 0, 12], cerramientos: [4, 4, 0], instalaciones: [0, 0, 4], locales: [0, 0, 0], exterior: [0, 0, -2], operacion: [3, 3, 0] };
const grupoDe = (st) => {
  if (st <= 1) return "terreno"; if (st <= 3) return "fundaciones"; if (st <= 7) return "estructura"; if (st <= 9) return "cubierta";
  if (st <= 15) return "cerramientos"; if (st <= 17) return "instalaciones"; if (st <= 21) return "locales"; if (st <= 27) return "exterior"; return "operacion";
};

export const TIRA = [0, 3, 4, 6, 8, 12, 20, 28];
export const CORTE = "Arriba a la izquierda, el local 02 / 08 del lote 10 en corte, ampliado 2 veces: base, platea, columnas, losa de entrepiso con la galería, cubierta con alero, panel de fondo, vidriados y los dos locales equipados. En la punta del lote 10 el último local queda sin techo ni testero para ver adentro.";
export const FICHA = [
  ["Lotes dibujados", "10 y 11", "Plantas del brochure"],
  ["Locales", "23", "Lotes 10 y 11 · brochure p. 12"],
  ["Superficies", "34,8 a 382 m²", "Lotes 10 y 11 · brochure"],
  ["Niveles", "2", "Planta baja y planta alta"],
  ["Lotes 3 y 4", "26 locales", "29,4 a 222,4 m² · brochure p. 11"],
  ["Estado", "En ejecución", "Ficha publicada"],
];
export const FUENTES = [
  "No hay biblioteca técnica del shopping en las carpetas sincronizadas (se buscó «Plaza», «Shopping», «APS» y «Mocciola» en todas las bibliotecas): no hay legajo, cortes, vistas, implantación acotada, cómputo ni cronograma de tareas.",
  "Plantas baja y alta de los lotes 10 y 11, numeración y tipo de cada local (tipo 2, 3, 3A y banco), 23 locales de 34,8 a 382 m² y croquis de ubicación (calles Los Gorriones, Los Cisnes y Los Loros): brochure «anelo-plaza-shopping.pdf», p. 12.",
  "Lotes 3 y 4: 26 locales de 29,4 a 222,4 m², arquitectura a cielo abierto en dos niveles: brochure, p. 11 (no se dibujan).",
  "Estructura metálica (columnas, vigas doble T, correas), platea con pernos de anclaje, losa de entrepiso con encofrado de borde, galería de planta alta, cubierta de chapa trapezoidal a un agua con alero y cenefa, paneles claros con correas laterales, paseo de losetas con canteros de césped, bancos calados y mesas de hormigón, columnas de alumbrado, vereda y dársenas de adoquines: fotos de obra (02_Fotos_y_videos/Fotos/Edit, mayo a julio de 2026).",
  "Frentes vidriados con carpintería y dinteles oscuros, baranda de galería, escalera exterior, árboles e interiores (oficina, local gastronómico): renders del proyecto (03_Piezas_digitales/Renders) y brochure, p. 4, 6, 8, 14 y 15.",
  "Estado: ficha publicada. Color de acento: durazno de las aplicaciones del manual de marca (a confirmar).",
];
export const DEDUCIDAS = [
  "Escala de las plantas del brochure (sin cotas): el local tipo 2, la unidad más chica, se tomó de 34,8 m², lo que da 0,0352 m por píxel en planta baja y un local de 5,74 × 6,06 m. Comprobación: el local banco medido así suma 181 m² en planta baja y 194 m² en planta alta, 375 m² contra los 382 m² publicados (2 % de diferencia).",
  "Lote 10: ala norte-sur de 3 locales de 5,74 × 6,06 m y ala este-oeste de 23,99 m (local tipo 3 de 11,86 m y dos tipo 2). Lote 11: ala de 3 locales tipo 2, dos tipo 3A de 5,75 × 12,08 m y el local banco de 18,4 m con escalonado hacia la diagonal; medido sobre las plantas.",
  "Línea municipal sobre calle Los Loros a 45°, a 30,2 m (x + y) de la esquina interior del lote 10; el lote 10 llega a 29,4 m al norte y el lote 11 a 30,5 m al sur.",
  "Planta alta igual a la planta baja salvo el local banco, que en planta alta tiene un solo escalón (vuela 2 × 4 m sobre el segundo escalón de planta baja).",
  "La galería de planta alta queda fuera de los locales (las plantas muestran locales iguales en las dos plantas) y se recorta en la línea municipal; columnas en el fondo, en el frente y en el borde de la galería, sobre cada medianera, según las fotos de obra.",
  "Cubierta a un agua más alta hacia el paseo, como se ve en las fotos de obra.",
  "Corte: local 02 / 08 del ala norte-sur del lote 10, ampliado 2 veces.",
];
export const SIN_DATO = [
  "Alturas: se dibuja entrepiso a +3,60 m y cubierta de +7,20 m (fondo) a +7,60 m (borde del alero); galería de 2,40 m y alero de 0,50 m.",
  "Fundaciones: tipo y medidas (se dibujan bases de 1,20 × 1,20 m a −1,20 m y platea de 15 cm).",
  "Perfiles de columnas, vigas y correas (se dibujan de 0,20 m y vigas de 0,30 m).",
  "Proyecto de instalaciones eléctricas, sanitarias y de climatización (no se dibujan, salvo el alumbrado del paseo de las fotos).",
  "Ubicación de las escaleras (se dibuja una por lote en el codo de la L), cantidad de dársenas de estacionamiento, de árboles, bancos y columnas de alumbrado: ilustrativas.",
  "Superficies por tipo de local, salvo la mínima (34,8 m²) y la máxima (382 m²) publicadas.",
  "Equipamiento interior, autos y personas: ilustrativos.",
];

// ---------- modelo en metros: x al este, y al norte, z arriba; esquina interior del lote 10 en (0, 0) ----------
const GAL = 2.4, ALE = 0.5, ZE = 3.6, ZT0 = 7.2, ZT1 = 7.6, Z0 = -0.15, LD = 30.2;
const ALAS = [
  { id: "10V", base: [5.74, 5.74], u: [0, 1], n: [1, 0], c: [0, 6.06, 12.12, 18.18], d: 5.74, sG: GAL, sR: GAL + ALE, tipos: [2, 2, 2] },
  { id: "10H", base: [0, 5.74], u: [1, 0], n: [0, 1], c: [0, 11.86, 17.93, 23.99], d: 5.74, sG: 5.74, sR: 5.74, tipos: [3, 2, 2], corner: GAL + 5.74 },
  { id: "11V", base: [30.09, -18.39], u: [0, 1], n: [1, 0], c: [0, 6.06, 12.15, 18.18], d: 5.68, sG: GAL, sR: GAL + ALE, tipos: [2, 2, 2] },
  { id: "11H", base: [24.41, -18.39], u: [1, 0], n: [0, 1], c: [0, 5.75, 11.49], d: 12.08, sG: 5.68, sR: 5.68, tipos: [3, 3], corner: GAL + 5.68 },
];
const ABIERTO = ["10H", 2];                                                   // local 06 / 12: sin techo ni testero
const BANCO_PB = [[35.9, 48.19, -30.47, -18.39], [48.19, 52.28, -30.47, -22.58], [52.28, 54.33, -30.47, -26.6]];
const BANCO_PA = [[35.9, 48.4, -30.47, -18.39], [48.4, 54.33, -30.47, -22.55]];
const LOTE10 = [[0, 0], [LD, 0], [2.89, 27.31], [0, 29.4]];
const LOTE11 = [[24.41, 0], [LD, 0], [59.6, -29.4], [57.9, -30.54], [24.41, -30.54]];
export const L = 134;                                                          // barrido: a = x − y, de −38 a 96

const pt = (al, s, t) => [al.base[0] + al.u[0] * s - al.n[0] * t, al.base[1] + al.u[1] * s - al.n[1] * t];
const zr = (al, t) => ZT0 + ((ZT1 - ZT0) * (al.d + 0.3 - t)) / (al.d + 0.3 + GAL + ALE);
// recorte de un polígono por el semiplano x + y ≤ c
function clipLD(p, c = LD) {
  const o = []; const f = (q) => q[0] + q[1] <= c;
  for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length], ia = f(a), ib = f(b);
    if (ia) o.push(a); if (ia !== ib) { const ta = c - a[0] - a[1], tb = c - b[0] - b[1], t = ta / (ta - tb); o.push(a.map((v, j) => v + (b[j] - v) * t)); } }
  return o.length >= 3 ? o : [];
}
// recorte por un polígono convexo en sentido antihorario (la placa)
function clipPol(p, pol) {
  let o = p;
  for (let e = 0; e < pol.length; e++) { const A = pol[e], B = pol[(e + 1) % pol.length], f = (q) => (B[0] - A[0]) * (q[1] - A[1]) - (B[1] - A[1]) * (q[0] - A[0]);
    const r = []; for (let i = 0; i < o.length; i++) { const a = o[i], b = o[(i + 1) % o.length], fa = f(a), fb = f(b);
      if (fa >= 0) r.push(a); if ((fa >= 0) !== (fb >= 0)) { const t = fa / (fa - fb); r.push(a.map((w, j) => w + (b[j] - w) * t)); } }
    o = r; if (o.length < 3) return [];
  }
  return o;
}
const rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
// placa alineada con los ejes (se ve como rombo), con el frente cortado en paralelo a calle Los Loros (x + y = 50) y la esquina de atrás recortada
const PLACA = [[-4, -6], [21, -34], [64, -34], [64, -14], [16, 34], [-4, 34]];
const ab2xy = (a, b) => [(a + b) / 2, (b - a) / 2];

export function build({ width = 1600, height = 720, azimuth = 58, elevation = 36, pad = 8 } = {}) {
  const sc = 2, OX = -35.8, OY = 2.2, TB = 5.74 + 0.3, TF = -(GAL + ALE + 0.1), UW = 6.06;    // tramo en corte
  const ZP = Z0 + 0.6, WZ = (z) => ZP + (z + 1.5) * sc;
  const placa = PLACA;
  const ped = [OX - 2.2, OY - 2.2, (TB - TF) * sc + 4.4, UW * sc + 8.6];
  const P = k.fitProjection([...placa.map(([x, y]) => [x, y, -4]), ...placa.map(([x, y]) => [x, y, 0]), [0, 29, 9], [5, 5, 9], [55, -30, 9], [ped[0], ped[1], WZ(8.4)], [ped[0] + ped[2], ped[1] + ped[3], Z0], [ped[0] + ped[2], ped[1], WZ(8.4)]], width, height, { pad, azimuth, elevation });
  const T = herramientas(P);
  const { at, Sd, Ln, D_, depth, box, bar, sheet, prisma, cajaGirada, lines, cyl, plano, grupo } = T;
  const LAYER = { ground: -9e6, pad: -8e6, deep: -7e6, slab: -6e6, bld: 0, top: 7e6 };
  const { parts, put, tAt } = piezas({ STEPS, START, LAYER, grupoDe, largo: L });
  const kd = (x, y, z = 0) => depth([x, y, z]);
  const sw = (x, y) => x - y + 38;
  const vid = { tone: "lo", className: "glass", crease: "none" }, osc = { tone: "lo", className: "dk", crease: "lo" }, hor = { tone: "hi", className: "g1", crease: "lo" };
  const cara = (pts, { tono = 1, clase = "", borde = "lo" } = {}) => {
    const d = k.pathOf(pts.map(at), true);
    return `<g class="iso-solid${clase ? " " + clase : ""}"><path class="iso-fill" d="${d}"/>${tono === "top" ? `<path class="iso-top" d="${d}"/>` : `<path class="iso-shade" data-shade="${tono}" d="${d}"/>`}${borde ? `<path class="iso-line iso-edge" data-tone="${borde}" d="${d}"/>` : ""}</g>`;
  };
  // caja en coordenadas de ala (s a lo largo, t hacia el fondo)
  const BX = (al, s0, s1, t0, t1, z0, z1, st) => { const a = pt(al, s0, t0), b = pt(al, s1, t1);
    return box(Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1]), z0, z1 - z0, st); };
  const P3 = (al, s, t, z) => [...pt(al, s, t), z];
  const persona = (x, y, z = Z0, i = 0) => cyl(x, y, 0.2, z, 1.15, { tone: i % 2 ? "mid" : "hi", crease: "none" }, 10) + cyl(x, y, 0.13, z + 1.2, 0.28, { tone: "hi", crease: "none" }, 10);
  const arbol = (x, y, h = 5.5) => cyl(x, y, 0.14, Z0, h * 0.55, { tone: "lo" }, 10) + Sd(G.sphereOf([x, y, Z0 + h * 0.62], 1.15, P), { tone: "lo", className: "g2" }) + Sd(G.sphereOf([x + 0.5, y + 0.6, Z0 + h * 0.8], 0.9, P), { tone: "lo", className: "g2" });

  // ---------- base: placa con patas, ranura y regla sobre el frente ----------
  const base = [];
  const placaIn = (dd) => desplazar(PLACA, dd);
  for (const [x, y] of placaIn(-3.5).sort((p, q) => kd(...p) - kd(...q))) base.push(cyl(x, y, 2.6, -5.2, 1.4, { tone: "lo" }, 24));
  base.push(prisma(PLACA, -3.8, 3.8 + Z0, { tone: "mid" }));
  base.push(Ln(k.pathOf(placaIn(-2.2).map(([x, y]) => at([x, y, Z0])), true), { tone: "lo" }));
  { // regla sobre el frente cortado (b = x + y = 50)
    const b0 = 46.6, b1 = 49.4, a0 = -14, a1 = 74;
    base.push(prisma([ab2xy(a0, b0), ab2xy(a1, b0), ab2xy(a1, b1), ab2xy(a0, b1)], Z0, 0.08, { tone: "lo", crease: "none" }));
    const tk = []; for (let a = a0 + 2, i = 0; a < a1 - 1; a += 5, i++) { const l = i % 5 === 0 ? b1 - b0 : 1.0; tk.push([[...ab2xy(a, b1), Z0 + 0.08], [...ab2xy(a, b1 - l), Z0 + 0.08]]); }
    base.push(lines(tk, { tone: "lo" }));
  }
  // calle Los Loros (oblicua a la placa) con marcas de eje
  const calle = (poly) => clipPol(poly, PLACA);
  base.push(plano(calle([ab2xy(-60, 37.6), ab2xy(140, 37.6), ab2xy(140, 45.6), ab2xy(-60, 45.6)]), Z0 + 0.01, { clase: "g2", borde: "lo" }));
  for (let a = -40; a < 100; a += 6) { const m = calle([ab2xy(a, 41.45), ab2xy(a + 3, 41.45), ab2xy(a + 3, 41.75), ab2xy(a, 41.75)]); if (m.length) base.push(plano(m, Z0 + 0.02, { clase: "g1" })); }
  // lotes vecinos (sin dibujo) y los dos lotes del shopping
  base.push(plano(LOTE10, Z0 + 0.015, { tono: 2, borde: "mid" }) + plano(LOTE11, Z0 + 0.015, { tono: 2, borde: "mid" }));
  // pedestal del tramo en corte, con rótulo
  base.push(box(ped[0], ped[1], ped[2], ped[3], Z0, ZP - Z0, { tone: "lo", crease: "lo" })
    + k.faceTextSvg(k.topMatrix([OX - 1.4, OY + UW * sc + 2.9], ZP + 0.02, P, "x"), "LOCAL EN CORTE", { size: 1.2, tone: "mid" })
    + k.faceTextSvg(k.topMatrix([OX - 1.4, OY + UW * sc + 5.0], ZP + 0.02, P, "x"), "AMPLIADO 2 VECES", { size: 1.05, tone: "lo" }));

  // ---------- 0 Replanteo: estacas e hilos en los ejes de cada ala ----------
  {
    const st = S["Replanteo"], fuera = START[S["Columnas metálicas"]];
    const est = [];
    for (const al of ALAS) for (const s of al.id === "11H" ? [...al.c, 29.92] : al.c) for (const t of [0, al.d]) est.push(pt(al, s, t));
    est.sort((a, b) => kd(...a) - kd(...b)).forEach(([x, y]) => put("deep", st, box(x - 0.12, y - 0.12, 0.24, 0.24, Z0, 1.4, { tone: "hi" }), { x: sw(x, y), key: kd(x, y), t1: fuera }));
    const hil = [];
    for (const al of ALAS) { const sE = al.id === "11H" ? 29.92 : al.id === "10H" ? 23.99 : 18.18;
      for (const t of [0, al.d]) hil.push([[...pt(al, 0, t), Z0 + 1.2], [...pt(al, sE, t), Z0 + 1.2]]); }
    put("deep", st, lines(hil, { tone: "lo", dashed: true }), { x: 40, key: 1e4, t1: fuera });
  }
  // ---------- 1 Limpieza y nivelación: suelo granular con huellas ----------
  {
    const st = S["Limpieza y nivelación"];
    put("pad", st, plano(LOTE10, Z0 + 0.03, { tono: 1, borde: "lo" }), { x: 20, key: 1 });
    put("pad", st, plano(LOTE11, Z0 + 0.03, { tono: 1, borde: "lo" }), { x: 70, key: 2 });
    const hu = []; for (let y = 2; y < 27; y += 3) hu.push([[0.02, y, Z0 + 0.04], [Math.min(24.4, LD - y - 0.02), y, Z0 + 0.04]]);
    for (let y = -2; y > -30; y -= 3) hu.push([[24.43, y, Z0 + 0.04], [Math.min(LD - y - 0.02, 57.9), y, Z0 + 0.04]]);
    put("pad", st, lines(hu, { tone: "faint" }), { x: 40, key: 3, t1: START[S["Solado del paseo"]] });
  }

  // ---------- edificio por celdas (local en planta baja y planta alta) ----------
  const celdas = [];
  for (const al of ALAS) for (let i = 0; i < al.c.length - 1 + (al.id === "10H" || al.id === "11H" ? 0 : 0); i++) {
    const s0 = al.c[i], s1 = al.c[i + 1] ?? null; if (s1 == null) continue;
    celdas.push({ al, i, s0, s1, ult: i === al.c.length - 2 && al.id !== "11H" });
  }
  // celda 3 de las alas V: último local (el corte de s = 18,18 ya está en c)
  for (const cel of celdas) {
    const { al, i, s0, s1, ult } = cel, d = al.d;
    const cen = pt(al, (s0 + s1) / 2, d / 2), K0 = kd(...cen) * 100, X = sw(...cen);
    const abierto = al.id === ABIERTO[0] && i === ABIERTO[1];
    const tipo = al.tipos[i], stLoc = tipo === 2 ? S["Locales tipo 2"] : S["Locales tipo 3 y 3A"];
    const kk = (lvl, sub) => K0 + lvl * 30 + sub;
    const sg = Math.max(s0, al.sG), sr = Math.max(s0, al.sR);
    const galPoly = sg < s1 ? clipLD([pt(al, sg, 0), pt(al, s1, 0), pt(al, s1, -GAL), pt(al, sg, -GAL)]) : [];
    // fundaciones: bases bajo las columnas de la medianera s0 (y s1 si es la última)
    const cols = [];
    for (const s of ult || (al.id === "11H" && i === al.c.length - 2) ? [s0, s1] : [s0]) {
      cols.push([s, 0.1], [s, d - 0.1]);
      if (s >= al.sG) { const p = pt(al, s, -GAL + 0.1); if (p[0] + p[1] <= LD - 0.3) cols.push([s, -GAL + 0.1]); }
    }
    if (al.corner != null && i === 0) cols.push([al.corner, -GAL + 0.1]);
    const fin = tAt(S["Platea y pernos de anclaje"], X) + 0.5;
    for (const [s, t] of cols) { const [x, y] = pt(al, s, t);
      put("deep", S["Bases y vigas de fundación"], box(x - 0.6, y - 0.6, 1.2, 1.2, -1.2, 0.35, { tone: "lo" }) + box(x - 0.2, y - 0.2, 0.4, 0.4, -0.85, 0.7, { tone: "mid", crease: "none" }), { x: X, key: kd(x, y), t1: fin }); }
    // platea (local + galería) con pernos
    put("slab", S["Platea y pernos de anclaje"], BX(al, s0, s1, 0, d, -0.15, 0, { tone: "mid", crease: "lo" }) + (galPoly.length ? prisma(galPoly, -0.15, 0.15, { tone: "mid", crease: "lo" }) : ""), { x: X, key: K0 });
    put("slab", S["Platea y pernos de anclaje"], cols.map(([s, t]) => { const [x, y] = pt(al, s, t); return box(x - 0.2, y - 0.2, 0.4, 0.4, 0, 0.03, { tone: "hi", crease: "none" }) + D_([[x - 0.12, y - 0.12, 0.04], [x + 0.12, y - 0.12, 0.04], [x - 0.12, y + 0.12, 0.04], [x + 0.12, y + 0.12, 0.04]].map(at), { size: 0.35, tone: "lo" }); }).join(""), { x: X, key: K0 + 1, t0: tAt(S["Platea y pernos de anclaje"], X) + 0.5 });
    // columnas hasta la cubierta
    put("bld", S["Columnas metálicas"], cols.map(([s, t]) => { const [x, y] = pt(al, s, t); return box(x - 0.1, y - 0.1, 0.2, 0.2, 0.03, zr(al, t) - 0.25, { tone: "mid", crease: "lo" }); }).join(""), { x: X, key: kk(1, 8) });
    // vigas de entrepiso: a lo largo en fondo, frente y borde de galería; transversales en la medianera s0
    { const vg = [[0.1, s0, s1], [d - 0.1, s0, s1]]; if (galPoly.length) vg.push([-GAL + 0.1, sg, Math.min(s1, LD - (al.base[0] + al.base[1]) - GAL + 0.1 - 0.3)]);
      put("bld", S["Vigas de entrepiso"], vg.filter(([, a, b]) => b > a + 0.3).map(([t, a, b]) => bar(P3(al, a, t, ZE - 0.3), P3(al, b, t, ZE - 0.3), 0.15, 0.3, [0, 0, 1], { tone: "mid" })).join("")
        + bar(P3(al, s0, d - 0.1, ZE - 0.3), P3(al, s0, s0 >= al.sG ? -GAL + 0.1 : 0.1, ZE - 0.3), 0.15, 0.3, [0, 0, 1], { tone: "mid" }), { x: X, key: kk(0, 9) }); }
    // losa de entrepiso y galería
    put("bld", S["Losa de entrepiso y galería"], BX(al, s0, s1, 0, d, ZE - 0.15, ZE, { tone: "hi", crease: "lo" }) + (galPoly.length ? prisma(galPoly, ZE - 0.15, 0.15, { tone: "hi", crease: "lo" }) : ""), { x: X, key: kk(1, 0) });
    // paneles de cierre: fondo y testero de la última celda (el testero del local abierto no se cierra)
    put("bld", S["Paneles de cierre"], BX(al, s0, s1, d - 0.08, d, 0, zr(al, d), { tone: "hi", className: "g1", crease: "none" }), { x: X, key: kk(0, 1) });
    if (ult && !abierto) { const jt = []; for (let z = 0.9; z < zr(al, d) - 0.2; z += 0.9) jt.push([P3(al, s1 + 0.01, 0, z), P3(al, s1 + 0.01, d, z)]);
      put("bld", S["Paneles de cierre"], BX(al, s1 - 0.08, s1, 0, d, 0, zr(al, 0) - 0.1, { tone: "hi", className: "g1", crease: "none" }) + lines(jt, { tone: "faint" })
        + BX(al, s1, s1 + 0.04, d - 1.4, d - 0.5, 0, 2.1, osc), { x: X, key: kk(1, 12) }); }
    // divisiones entre locales (medianera s0, en las dos plantas)
    put("bld", S["Divisiones entre locales"], BX(al, s0, s0 + 0.12, 0, d, 0, ZE - 0.15, hor), { x: X, key: kk(0, 2) });
    put("bld", S["Divisiones entre locales"], BX(al, s0, s0 + 0.12, 0, d, ZE, zr(al, 0) - 0.1, hor), { x: X, key: kk(1, 2), t0: tAt(S["Divisiones entre locales"], X) + 0.3 });
    // pisos de los locales
    put("bld", stLoc, BX(al, s0 + 0.12, s1, 0.05, d - 0.08, 0, 0.02, { tone: "hi", crease: "none" }), { x: X, key: kk(0, 3) });
    put("bld", stLoc, BX(al, s0 + 0.12, s1, 0.05, d - 0.08, ZE, ZE + 0.02, { tone: "hi", crease: "none" }), { x: X, key: kk(1, 3), t0: tAt(stLoc, X) + 0.3 });
    // vidriados (planta baja y alta) con montantes, puerta y dintel oscuro
    const vidrio = (z0, st, lvl) => { const h = 3.0, mt = [], n = Math.max(2, Math.round((s1 - s0) / 1.5));
      for (let j = 1; j < n; j++) { const s = s0 + ((s1 - s0) * j) / n; mt.push([P3(al, s, -0.01, z0), P3(al, s, -0.01, z0 + h)]); }
      const sd = s0 + (s1 - s0) / n; mt.push([P3(al, s0 + 0.15, -0.01, z0 + 2.3), P3(al, sd, -0.01, z0 + 2.3)]);
      const top = lvl ? zr(al, 0) - 0.25 : ZE - 0.15;
      put("bld", st, BX(al, s0 + 0.12, s1, 0, 0.06, z0, z0 + h, vid) + lines(mt, { tone: "lo" }) + BX(al, s0 + 0.12, s1, -0.04, 0.08, z0 + h, top, osc), { x: X, key: kk(lvl, 5) }); };
    if (!abierto) { vidrio(0, S["Vidriados de planta baja"], 0); vidrio(ZE, S["Vidriados de planta alta"], 1); }
    else { put("bld", S["Vidriados de planta baja"], BX(al, s0 + 0.12, s1, -0.04, 0.08, 3.0, ZE - 0.15, osc), { x: X, key: kk(0, 5) }); }
    // barandas de galería: pasamanos y parantes en el borde (y en la punta recortada)
    if (galPoly.length) {
      const sA = sg, sB = Math.min(s1, LD - (al.base[0] + al.base[1]) - GAL - 0.15);
      if (sB > sA + 0.3) { const z = ZE, par = [];
        for (let s = sA + 0.1; s <= sB - 0.05; s += 1.2) par.push(BX(al, s, s + 0.05, -GAL + 0.02, -GAL + 0.08, z, z + 1.0, { tone: "mid", crease: "none" }));
        par.push(BX(al, sB - 0.05, sB, -GAL + 0.02, -GAL + 0.08, z, z + 1.0, { tone: "mid", crease: "none" }));
        put("bld", S["Barandas de galería"], par.join("") + bar(P3(al, sA, -GAL + 0.05, z + 1.0), P3(al, sB, -GAL + 0.05, z + 1.0), 0.06, 0.06, [0, 0, 1], { tone: "lo", className: "dk" }) + bar(P3(al, sA, -GAL + 0.05, z + 0.5), P3(al, sB, -GAL + 0.05, z + 0.5), 0.04, 0.04, [0, 0, 1], { tone: "lo", className: "dk" }), { x: X, key: kk(1, 9) });
      }
    }
    // interiores del local abierto: oficina en planta alta, gastronómico en planta baja
    if (abierto) {
      const mesa = (s, t, z, w, dd) => BX(al, s, s + w, t, t + dd, z + 0.74, z + 0.79, { tone: "hi", crease: "lo" }) + [[s + 0.08, t + 0.08], [s + w - 0.14, t + 0.08], [s + 0.08, t + dd - 0.14], [s + w - 0.14, t + dd - 0.14]].map(([a, b]) => BX(al, a, a + 0.06, b, b + 0.06, z + 0.02, z + 0.74, { tone: "mid", crease: "none" })).join("");
      const silla = (s, t, z) => BX(al, s, s + 0.45, t, t + 0.45, z + 0.42, z + 0.47, osc) + BX(al, s, s + 0.45, t + 0.4, t + 0.45, z + 0.47, z + 0.95, osc);
      const pa = [mesa(s0 + 1.0, 1.4, ZE, 2.4, 0.9), mesa(s0 + 3.4, 1.4, ZE, 2.0, 0.9), silla(s0 + 1.4, 2.4, ZE), silla(s0 + 2.4, 2.4, ZE), silla(s0 + 3.8, 2.4, ZE), silla(s0 + 4.6, 2.4, ZE),
        BX(al, s0 + 0.3, s1 - 0.3, d - 0.55, d - 0.1, ZE + 0.02, ZE + 2.1, { tone: "mid", className: "g2", crease: "lo" })];
      put("bld", S["Interiores"], pa.join(""), { x: X, key: kk(1, 4) });
      const pb = [BX(al, s0 + 0.6, s0 + 3.2, d - 1.6, d - 0.9, 0.02, 1.05, { tone: "hi", className: "g1", crease: "lo" }) + BX(al, s0 + 0.55, s0 + 3.25, d - 1.65, d - 0.85, 1.05, 1.1, { tone: "lo", className: "dk", crease: "none" }),
        mesa(s0 + 1.2, 0.5, 0, 0.8, 0.8), mesa(s0 + 3.6, 0.5, 0, 0.8, 0.8)];
      put("bld", S["Interiores"], pb.join(""), { x: X, key: kk(0, 4), t0: tAt(S["Interiores"], X) + 0.4 });
    }
    // estructura de cubierta: vigas inclinadas en la medianera y correas a lo largo
    { const tf = (s) => Math.max(-GAL - ALE, al.base[0] + al.base[1] + s - LD + 0.05);
      const sFr = s0 >= al.sR ? s0 : sr;
      const vigas = [bar(P3(al, s0 + 0.06, d + 0.2, zr(al, d + 0.2) - 0.18), P3(al, s0 + 0.06, s0 >= al.sR ? tf(s0) : 0, zr(al, s0 >= al.sR ? tf(s0) : 0) - 0.18), 0.12, 0.25, [0, 0, 1], { tone: "mid" })];
      const corr = []; for (let t = d; t > -GAL - ALE + 0.2; t -= 1.25) { const a = t < 0 ? sFr : s0, b = Math.min(s1, LD - (al.base[0] + al.base[1]) + t - 0.2); if (b > a + 0.3) corr.push(bar(P3(al, a, t, zr(al, t) - 0.08), P3(al, b, t, zr(al, t) - 0.08), 0.08, 0.14, [0, 0, 1], { tone: "lo" })); }
      put("bld", S["Estructura de cubierta"], vigas.join("") + corr.join(""), { x: X, key: kk(2, 0) }); }
    // chapa de cubierta (el local abierto queda sin chapa)
    if (!abierto) {
      const B0 = al.base[0] + al.base[1], tb = d + 0.3, tfr = -GAL - ALE;
      const s1e = s1 + (ult ? 0.3 : 0);
      const poly = clipLD(sr > s0 ? [pt(al, s0, tb), pt(al, s1e, tb), pt(al, s1e, tfr), pt(al, sr, tfr), pt(al, sr, 0), pt(al, s0, 0)] : [pt(al, s0, tb), pt(al, s1e, tb), pt(al, s1e, tfr), pt(al, s0, tfr)], LD + 0.4);
      const z3 = ([x, y]) => { const tt = -((x - al.base[0]) * al.n[0] + (y - al.base[1]) * al.n[1]); return [x, y, zr(al, tt) + 0.02]; };
      const rib = []; for (let s = s0 + 0.35; s < s1e - 0.1; s += 0.7) { const tt = Math.max(s >= sr ? tfr : 0, B0 + s - LD - 0.4); if (tt < tb - 0.1) rib.push([[...pt(al, s, tb), zr(al, tb) + 0.03], [...pt(al, s, tt), zr(al, tt) + 0.03]]); }
      put("bld", S["Chapa de cubierta"], cara(poly.map(z3), { tono: "top", clase: "g2" }) + lines(rib, { tone: "lo" }), { x: X, key: kk(2, 2) });
      // babeta donde el ala V se apoya contra la cubierta del ala H (las dos caen hacia el fondo)
      if (i === 0 && (al.id === "10V" || al.id === "11V")) { const zH = zr(al.id === "10V" ? ALAS[1] : ALAS[3], 0) + 0.02, a = pt(al, 0, tb), b = pt(al, 0, 0);
        put("bld", S["Cenefas y zinguería"], cara([[...a, zr(al, tb) + 0.02], [...b, zr(al, 0) + 0.02], [...b, zH + 0.12], [...a, zH + 0.12]], { tono: 1, clase: "g2" }), { x: X, key: kk(2, 4) });
        const zF = ZT1 + 0.02, c = pt(al, al.sR, 0), e = pt(al, al.sR, -GAL - ALE);
        put("bld", S["Cenefas y zinguería"], cara([[...c, zr(al, 0) + 0.02], [...e, zF], [...c, zF]], { tono: 1, clase: "g2" }), { x: X, key: kk(2, 4.5) }); }
      // cenefa en el borde del alero (tramo recto)
      const sB = Math.min(s1e, LD + 0.4 - B0 + tfr);
      if (sB > sr + 0.2) put("bld", S["Cenefas y zinguería"], bar(P3(al, sr, tfr, zr(al, tfr) - 0.12), P3(al, sB, tfr, zr(al, tfr) - 0.12), 0.06, 0.3, [0, 0, 1], { tone: "lo", className: "dk" }), { x: X, key: kk(2, 3) });
    } else {
      put("bld", S["Chapa de cubierta"], BX(al, s0, s1, d + 0.1, d + 0.3, zr(al, d) - 0.1, zr(al, d) + 0.1, osc), { x: X, key: kk(2, 2) });
    }
    // placa de tablero en el testero (sin dato del tablero: solo la caja)
    if (ult && !abierto) put("bld", S["Instalaciones"], BX(al, s1, s1 + 0.12, d - 2.6, d - 1.9, 0.9, 1.9, { tone: "mid", crease: "lo" }), { x: X, key: kk(1, 13) });
  }

  // ---------- local banco (lote 11): planta baja escalonada y planta alta con un escalón ----------
  {
    const al = ALAS[3], X = sw(45, -24), K0 = kd(45, -24) * 100, kk = (lvl, sub) => K0 + lvl * 30 + sub;
    const st = S["Local banco"];
    const galB = clipLD(rect(35.9, -18.39, 48.4, -15.99));
    const colsB = [[35.9, -15.99 - 0.1], [41.9, -16.09], [35.9, -30.37], [41.9, -30.37], [48.19, -30.37], [54.23, -30.37], [54.23, -26.7], [52.18, -22.68], [48.09, -18.49], [41.9, -18.49]];
    colsB.forEach(([x, y]) => put("deep", S["Bases y vigas de fundación"], box(x - 0.6, y - 0.6, 1.2, 1.2, -1.2, 0.35, { tone: "lo" }), { x: X, key: kd(x, y), t1: tAt(S["Platea y pernos de anclaje"], X) + 0.5 }));
    put("slab", S["Platea y pernos de anclaje"], BANCO_PB.map(([a, b, c, d]) => box(a, c, b - a, d - c, -0.15, 0.15, { tone: "mid", crease: "lo" })).join("") + prisma(galB, -0.15, 0.15, { tone: "mid", crease: "lo" }), { x: X, key: K0 });
    put("bld", S["Columnas metálicas"], colsB.sort((p, q) => kd(...p) - kd(...q)).map(([x, y]) => box(x - 0.1, y - 0.1, 0.2, 0.2, 0.03, zr(al, -18.39 - y) - 0.28, { tone: "mid", crease: "lo" })).join(""), { x: X, key: kk(1, 8) });
    put("bld", S["Vigas de entrepiso"], bar([35.9, -18.49, ZE - 0.3], [48.19, -18.49, ZE - 0.3], 0.15, 0.3, [0, 0, 1]) + bar([35.9, -16.09, ZE - 0.3], [44.2, -16.09, ZE - 0.3], 0.15, 0.3, [0, 0, 1]) + bar([35.9, -30.37, ZE - 0.3], [54.23, -30.37, ZE - 0.3], 0.15, 0.3, [0, 0, 1]), { x: X, key: kk(0, 9) });
    put("bld", S["Losa de entrepiso y galería"], BANCO_PA.map(([a, b, c, d]) => box(a, c, b - a, d - c, ZE - 0.15, 0.15, { tone: "hi", crease: "lo" })).join("") + prisma(galB, ZE - 0.15, 0.15, { tone: "hi", crease: "lo" }), { x: X, key: kk(1, 0) });
    // planta baja: tres cajas vidriadas escalonadas; planta alta: dos
    const caja = ([a, b, c, d], z0, z1) => { const mt = [], n1 = Math.max(2, Math.round((b - a) / 1.5)), n2 = Math.max(2, Math.round((d - c) / 1.5));
      for (let j = 1; j < n1; j++) { const x = a + ((b - a) * j) / n1; mt.push([[x, d + 0.01, z0], [x, d + 0.01, z0 + 3.0]]); }
      for (let j = 1; j < n2; j++) { const y = c + ((d - c) * j) / n2; mt.push([[b + 0.01, y, z0], [b + 0.01, y, z0 + 3.0]]); }
      return box(a, c, b - a, d - c, z0, 3.0, vid) + lines(mt, { tone: "lo" }) + box(a, c, b - a + 0.04, d - c + 0.04, z0 + 3.0, z1 - z0 - 3.0, osc); };
    BANCO_PB.forEach((r, i) => put("bld", st, caja(r, 0, ZE - 0.15), { x: X, key: kk(0, 5) + i * 0.1, t0: tAt(st) + i * 0.25 }));
    BANCO_PA.forEach((r, i) => put("bld", st, caja(r, ZE, ZT0 - 0.1), { x: X, key: kk(1, 5) + i * 0.1, t0: tAt(st) + 0.9 + i * 0.25 }));
    // panel de fondo (sur) y testero oeste no se ven; baranda de galería
    { const sB = Math.min(48.4, LD + 15.99 - 0.15), par = []; for (let x = 36.0; x < sB - 0.05; x += 1.2) par.push(box(x, -16.0, 0.05, 0.06, ZE, 1.0, { tone: "mid", crease: "none" }));
      par.push(box(sB - 0.05, -16.0, 0.05, 0.06, ZE, 1.0, { tone: "mid", crease: "none" }));
      put("bld", S["Barandas de galería"], par.join("") + bar([35.9, -15.97, ZE + 1.0], [sB, -15.97, ZE + 1.0], 0.06, 0.06, [0, 0, 1], { tone: "lo", className: "dk" }) + bar([35.9, -15.97, ZE + 0.5], [sB, -15.97, ZE + 0.5], 0.04, 0.04, [0, 0, 1], { tone: "lo", className: "dk" }), { x: X, key: kk(1, 9) }); }
    // cubierta a un agua sobre la planta alta y el alero de la galería
    const zt = (y) => zr(al, -18.39 - y);
    const poly = clipLD([[35.9, -30.77], [54.63, -30.77], [54.63, -22.25], [48.7, -22.25], [48.7, -15.49], [35.9, -15.49]], LD + 0.4);
    const rib = []; for (let x = 36.25; x < 54.6; x += 0.7) { const yt = Math.min(x < 48.7 ? -15.49 : -22.25, LD + 0.4 - x); rib.push([[x, -30.77, zt(-30.77) + 0.03], [x, yt, zt(yt) + 0.03]]); }
    const corr = []; for (let y = -30.4; y < -15.6; y += 1.25) { const xb = y > -22.25 ? Math.min(48.6, LD - y - 0.2) : 54.5; corr.push(bar([36.0, y, zt(y) - 0.08], [xb, y, zt(y) - 0.08], 0.08, 0.14, [0, 0, 1], { tone: "lo" })); }
    put("bld", S["Estructura de cubierta"], corr.join(""), { x: X, key: kk(2, 0) });
    put("bld", S["Chapa de cubierta"], cara(poly.map(([x, y]) => [x, y, zt(y) + 0.02]), { tono: "top", clase: "g2" }) + lines(rib, { tone: "lo" }), { x: X, key: kk(2, 2) });
    put("bld", S["Cenefas y zinguería"], bar([35.9, -15.49, zt(-15.49) - 0.12], [Math.min(48.7, LD + 0.4 + 15.49), -15.49, zt(-15.49) - 0.12], 0.06, 0.3, [0, 0, 1], { tone: "lo", className: "dk" }) + bar([54.63, -30.77, zt(-30.77) - 0.12], [54.63, -22.25, zt(-22.25) - 0.12], 0.06, 0.3, [0, 0, 1], { tone: "lo", className: "dk" }), { x: X, key: kk(2, 3) });
  }

  // ---------- escaleras metálicas: una por lote, en el codo de la L, hasta la galería ----------
  for (const [xc, yc, key] of [[8.14, 8.14, 0], [32.49, -15.99, 1]]) {
    const st = S["Escaleras metálicas"], n = 20, run = 0.28, x0 = xc + 1.25, y0 = yc, w = 1.2;
    const esc = [box(xc, y0, 1.25, w, ZE - 0.15, 0.15, { tone: "mid", crease: "lo" })];
    for (let i = 0; i < n; i++) { const z = ZE - (i + 1) * (ZE / n); esc.push(box(x0 + i * run, y0, run + 0.02, w, z, 0.05, { tone: "hi", crease: "none" })); }
    esc.push(bar([x0, y0 + w + 0.03, ZE - 0.1], [x0 + n * run, y0 + w + 0.03, 0.02], 0.06, 0.22, [0, 1, 0], { tone: "lo", className: "dk" }));
    esc.push(bar([x0, y0 + w + 0.06, ZE + 0.9], [x0 + n * run, y0 + w + 0.06, 0.92], 0.05, 0.05, [0, 1, 0], { tone: "lo", className: "dk" }) + box(x0 + n * run - 0.05, y0 + w + 0.03, 0.05, 0.05, 0, 0.92, osc) + box(x0 - 0.05, y0 + w + 0.03, 0.05, 0.05, ZE, 0.9, osc));
    esc.push(box(xc + 0.1, y0 + 0.1, 0.12, 0.12, 0, ZE - 0.15, { tone: "mid", crease: "none" }) + box(xc + 1.0, y0 + 0.95, 0.12, 0.12, 0, ZE - 0.15, { tone: "mid", crease: "none" }));
    const c = [x0 + n * run / 2, y0 + w / 2];
    put("bld", st, esc.join(""), { x: sw(...c), key: kd(c[0] + 2, c[1] + 2) * 100 + 80 + key });
  }

  // ---------- paseo: solado, canteros, bancos, mesas, árboles, alumbrado ----------
  const TRI = [[[8.14, 8.14], [LD - 8.14, 8.14], [8.14, LD - 8.14]], [[32.49, -15.99], [LD + 15.99, -15.99], [32.49, LD - 32.49]]];
  // franja del lote 10 al norte del ala V y punta del lote 11 al sur del banco: también solado
  const EXTRA = [clipLD([[0, 23.92], [5.74, 23.92], [5.74, 29.4], [0, 29.4]]), clipLD([[48.19, -18.39], [59.6, -18.39], [59.6, -26.6], [54.33, -26.6], [54.33, -22.58], [52.28, -22.58], [52.28, -22.58], [48.19, -22.58]])];
  {
    const st = S["Solado del paseo"], zp = Z0 + 0.06;
    TRI.forEach((tri, j) => { const [o] = tri, Lg = tri[1][0] - o[0], jt = [];
      for (let q = 1.5; q < Lg - 0.2; q += 1.5) { jt.push([[o[0] + q, o[1], zp + 0.01], [o[0] + q, o[1] + Lg - q, zp + 0.01]]); jt.push([[o[0], o[1] + q, zp + 0.01], [o[0] + Lg - q, o[1] + q, zp + 0.01]]); }
      put("ground", st, plano(tri, zp, { clase: "g1", borde: "lo" }) + lines(jt, { tone: "faint" }), { x: sw(...o) + 10, key: 20 + j }); });
    EXTRA.forEach((p, j) => p.length && put("ground", st, plano(p, zp, { clase: "g1", borde: "lo" }), { x: sw(...p[0]), key: 22 + j }));
  }
  {
    const st = S["Veredas"], zp = Z0 + 0.06;
    const ver = clipPol([ab2xy(-60, LD), ab2xy(140, LD), ab2xy(140, LD + 2.0), ab2xy(-60, LD + 2.0)], PLACA);
    const jt = []; for (let a = -35; a < 93.5; a += 1.0) jt.push([[...ab2xy(a, LD + 0.02), zp + 0.01], [...ab2xy(a, LD + 1.98), zp + 0.01]]);
    put("ground", st, plano(ver, zp, { clase: "g2", borde: "lo" }) + lines(jt, { tone: "faint" }), { x: 60, key: 30 });
  }
  {
    const st = S["Estacionamiento"], zp = Z0 + 0.05;
    for (const [a0, a1] of [[-14, 14], [26, 62]]) {
      const pol = [ab2xy(a0, LD + 2.0), ab2xy(a1, LD + 2.0), ab2xy(a1, LD + 7.4), ab2xy(a0, LD + 7.4)];
      const mk = []; for (let a = a0; a <= a1 + 0.01; a += 3.5) mk.push([[...ab2xy(a, LD + 2.0), zp + 0.01], [...ab2xy(a, LD + 7.4), zp + 0.01]]);
      put("ground", st, plano(pol, zp, { clase: "g2", borde: "lo" }) + lines(mk, { tone: "hi" }), { x: a0 + 38 + 10, key: 31 });
    }
  }
  {
    const st = S["Canteros y césped"], zp = Z0 + 0.09;
    const cant = [[[17.6, 10.0], [19.8, 9.8], [17.8, 12.2]], [[9.4, 18.0], [11.6, 18.2], [9.6, 20.2]], [[39.6, -12.2], [41.8, -12.4], [39.8, -10.0]], [[33.6, -6.2], [35.8, -6.4], [33.8, -4.0]]]
      .map((t) => t.map(([x, y]) => [x, y]));
    cant.forEach((t, i) => put("ground", st, plano(t, zp, { clase: "g3", borde: "lo" }) + prisma(t, zp - 0.1, 0.14, { tone: "lo", className: "g2", crease: "none" }), { x: sw(...t[0]), key: 40 + i }));
  }
  const muebles = [];
  for (const [x, y, dir] of [[11, 11.5, 0], [13.0, 10.4, 1], [15.0, 13.0, 0], [35.4, -13.4, 0], [41, -14.2, 1], [34.2, -9.0, 0]]) {
    const w = dir ? [2.4, 0.6] : [0.6, 2.4], hol = []; for (let q = 0.3; q < 2.3; q += 0.4) hol.push(dir ? [x + q, y + 0.3, Z0 + 0.5] : [x + 0.3, y + q, Z0 + 0.5]);
    muebles.push([x, y, S["Bancos y mesas"], box(x, y, w[0], w[1], Z0 + 0.06, 0.44, { tone: "hi", className: "g1", crease: "lo" }) + D_(hol.map(at), { size: 0.45, tone: "lo" })]);
  }
  for (const [x, y] of [[12.0, 14.6], [37.8, -12.0]]) {
    muebles.push([x, y, S["Bancos y mesas"], cyl(x, y, 0.35, Z0 + 0.06, 0.7, { tone: "mid", crease: "none" }, 16) + cyl(x, y, 0.6, Z0 + 0.76, 0.08, hor, 20)
      + [[0.9, 0], [-0.9, 0], [0, 0.9], [0, -0.9]].map(([a, b]) => cyl(x + a, y + b, 0.2, Z0 + 0.06, 0.42, hor, 12)).join("")]);
  }
  for (const [x, y] of [[9.6, 12.4], [15.8, 9.6], [9.9, 16.6], [34.5, -11.0], [39.4, -13.4], [35.0, -6.9], [2.6, 26.0], [49.8, -21.2]]) muebles.push([x, y, S["Arbolado"], arbol(x, y)]);
  for (const [x, y] of [[12.0, 9.9], [9.4, 14.6], [37.0, -13.9], [33.6, -10.0], [17.0, 12.0], [36.4, -8.2]]) {
    muebles.push([x, y, S["Alumbrado del paseo"], cyl(x, y, 0.2, Z0 + 0.06, 0.25, { tone: "lo" }, 12) + cyl(x, y, 0.07, Z0 + 0.3, 5.6, { tone: "mid", crease: "none" }, 10) + box(x - 0.2, y - 0.2, 0.4, 0.4, Z0 + 5.9, 0.22, { tone: "hi", lit: true })]);
  }
  for (const a of [-12, -4, 4, 12, 28, 36, 44, 52, 60]) { const [x, y] = ab2xy(a, LD + 1.0);
    muebles.push([x, y, S["Alumbrado del paseo"], cyl(x, y, 0.2, Z0 + 0.06, 0.25, { tone: "lo" }, 12) + cyl(x, y, 0.07, Z0 + 0.3, 6.6, { tone: "mid", crease: "none" }, 10) + bar([x, y, Z0 + 6.8], [x + 1.0, y + 1.0, Z0 + 6.9], 0.06, 0.06, [0, 0, 1], { tone: "mid" }) + box(x + 0.8, y + 0.8, 0.5, 0.5, Z0 + 6.8, 0.15, { tone: "hi", lit: true })]); }
  // bolardos frente a las dársenas (fotos)
  for (const a of [-13, -6, 0, 6, 13, 27, 34, 41, 48, 55, 61]) { const [x, y] = ab2xy(a, LD + 1.7); muebles.push([x, y, S["Estacionamiento"], cyl(x, y, 0.16, Z0 + 0.06, 0.75, { tone: "lo", className: "dk" }, 10)]); }
  muebles.forEach(([x, y, st, svg], i) => put("bld", st, svg, { x: sw(x, y), key: kd(x, y) * 100 + 85 + (i % 5) * 0.1 }));

  // ---------- operación: gente y autos ----------
  {
    const st = S["Paseo en funcionamiento"];
    const auto = (a, b) => { const c = ab2xy(a, b); return cajaGirada(c, [1, 1], 4.3, 1.75, Z0 + 0.35, 0.75, { tone: "mid", className: "g3" }) + cajaGirada([c[0] - 0.2, c[1] - 0.2], [1, 1], 2.0, 1.6, Z0 + 1.1, 0.55, { tone: "hi", className: "glass", crease: "lo" }); };
    [[-10.5, 0], [-3.5, 1], [10.5, 0], [29.5, 1], [36.5, 0], [50.5, 1], [57.5, 0]].forEach(([a], i) => { const c = ab2xy(a, LD + 4.7); put("bld", st, auto(a, LD + 4.7), { x: a + 38, key: kd(...c) * 100 + 88, t0: tAt(st) + 0.2 + i * 0.15 }); });
    const gente = [[11.4, 9.6], [13.2, 13.0], [16.2, 11.4], [10.6, 15.8], [19.8, 9.2], [36.0, -12.6], [40.0, -11.8], [33.6, -8.6], [44.0, -14.6], [31.6, -4.0], [12.0, 20.0], [25.0, 4.0]];
    gente.forEach(([x, y], i) => put("bld", st, persona(x, y, Z0 + 0.06, i), { x: sw(x, y), key: kd(x, y) * 100 + 86, t0: tAt(st) + 0.4 + i * 0.08 }));
  }

  // ---------- local 02 / 08 del lote 10 en corte, ampliado 2 veces ----------
  {
    // t: de TF (borde del alero) a TB (fondo); u: 0 en el corte (cara que mira al +y) a UW; z real
    const WX = (t) => OX + (TB - t) * sc, WY = (u) => OY + (UW - u) * sc, W = (u, t, z) => [WX(t), WY(u), WZ(z)];
    const B = (u0, u1, t0, t1, z0, z1, st) => box(WX(t1), WY(u1), (t1 - t0) * sc, (u1 - u0) * sc, WZ(z0), (z1 - z0) * sc, st);
    const BL = (pairs, st) => lines(pairs.map(([a, b]) => [W(...a), W(...b)]), st);
    const BB = (a, b, w, h, side, st = { tone: "mid" }) => bar(W(...a), W(...b), w * sc, h * sc, side, st);
    const BD = (pts, st) => D_(pts.map((p) => at(W(...p))), st);
    const al = ALAS[0], z = (t) => zr(al, t), d = 5.74;
    const det = (paso, key, svg, dt = 0) => put("top", S[paso], svg, { key: 100 + key, t0: tAt(S[paso]) + dt, g: "corte" });
    const tierra = { tone: "lo", className: "g3", crease: "none" };
    const puntos = (t0, t1, z0, z1, n) => { const o = []; for (let i = 0; i < n; i++) o.push([-0.005, t0 + ((i * 0.618034) % 1) * (t1 - t0), z0 + ((i * 0.381966 + 0.13) % 1) * (z1 - z0)]); return o; };
    // suelo
    det("Limpieza y nivelación", 1, B(0, UW, TF, TB, -1.5, -0.15, tierra) + BD(puntos(TF + 0.2, TB - 0.2, -1.4, -0.3, 46), { size: 0.45, tone: "mid" }));
    // bases bajo las columnas del fondo, del frente y del borde de galería (sin dato: 1,20 × 1,20 m)
    det("Bases y vigas de fundación", 2, [d - 0.1, 0.1, -GAL + 0.1].map((t) => B(0, 1.0, t - 0.6, t + 0.6, -1.2, -0.85, { tone: "hi", className: "g1", crease: "lo" }) + B(0, 0.4, t - 0.2, t + 0.2, -0.85, -0.15, { tone: "hi", className: "g1", crease: "lo" })).join(""));
    // platea con malla
    det("Platea y pernos de anclaje", 3, B(0, UW, -GAL, d, -0.15, 0, { tone: "hi", className: "g1", crease: "lo" }) + BD([-2.0, -1.0, 0, 1.0, 2.0, 3.0, 4.0, 5.0].map((t) => [-0.005, t, -0.07]), { size: 0.45, tone: "lo" }));
    // columnas cortadas en u = 0 (fondo, frente y galería)
    det("Columnas metálicas", 13.5, [d - 0.1, 0.1, -GAL + 0.1].map((t) => B(0, 0.2, t - 0.1, t + 0.1, 0, z(t) - 0.25, { tone: "mid", crease: "lo" }) + B(0, 0.4, t - 0.2, t + 0.2, 0, 0.03, { tone: "hi", crease: "none" })).join(""));
    // vigas de entrepiso a lo largo (cortadas) y losa con la galería
    det("Vigas de entrepiso", 9, [d - 0.1, 0.1, -GAL + 0.1].map((t) => BB([0, t, ZE - 0.3], [UW, t, ZE - 0.3], 0.15, 0.3, [0, 0, 1])).join(""));
    det("Losa de entrepiso y galería", 10, B(0, UW, -GAL, d, ZE - 0.15, ZE, { tone: "hi", className: "g1", crease: "lo" }) + BD([-2.0, -1.0, 0, 1.0, 2.0, 3.0, 4.0, 5.0].map((t) => [-0.005, t, ZE - 0.08]), { size: 0.45, tone: "lo" }));
    // estructura y chapa de cubierta (la chapa arranca 1 m adentro para ver las correas)
    det("Estructura de cubierta", 15, BB([0.1, d + 0.2, z(d + 0.2) - 0.18], [0.1, TF + 0.05, z(TF + 0.05) - 0.18], 0.12, 0.25, [0, 0, 1]) + [d, d - 1.25, d - 2.5, d - 3.75, d - 5.0, -0.5, -1.75, -2.6].map((t) => BB([0, t, z(t) - 0.08], [UW, t, z(t) - 0.08], 0.08, 0.14, [0, 0, 1], { tone: "lo" })).join(""));
    { const rib = []; for (let u = 2.95; u < UW; u += 0.7) rib.push([[u, TB, z(TB) + 0.03], [u, TF, z(TF) + 0.03]]);
      det("Chapa de cubierta", 16, sheet(W(2.6, TB, z(TB)), [0, -(UW - 2.6) * sc, 0], [(TB - TF) * sc, 0, (z(TF) - z(TB)) * sc], 0.04 * sc, { tone: "hi", className: "g2", crease: "lo" }) + BL(rib, { tone: "lo" })); }
    det("Cenefas y zinguería", 17, B(0, UW, TF - 0.03, TF + 0.03, z(TF) - 0.3, z(TF) + 0.05, osc));
    // panel de fondo cortado y medianera del fondo (u = UW)
    det("Paneles de cierre", 4, B(0, UW, d - 0.08, d, 0, z(d), { tone: "hi", className: "g1", crease: "lo" }) + BL([0.9, 1.8, 2.7, 4.5, 5.4, 6.3].map((zz) => [[0.02, d - 0.09, zz], [UW, d - 0.09, zz]]), { tone: "faint" }));
    det("Divisiones entre locales", 5, B(UW - 0.12, UW, 0, d - 0.08, 0, ZE - 0.15, { tone: "hi", crease: "lo" }) + B(UW - 0.12, UW, 0, d - 0.08, ZE, z(0) - 0.1, { tone: "hi", crease: "lo" }));
    // pisos de los dos locales
    det("Locales tipo 2", 6, B(0, UW - 0.12, 0, d - 0.08, 0, 0.02, { tone: "hi", crease: "none" })); det("Locales tipo 2", 11, B(0, UW - 0.12, 0, d - 0.08, ZE, ZE + 0.02, { tone: "hi", crease: "none" }));
    // interiores: gastronómico abajo, oficina arriba
    { const mesa = (u, t, zz, w, dd) => B(u, u + w, t, t + dd, zz + 0.74, zz + 0.79, { tone: "hi", crease: "lo" }) + B(u + w / 2 - 0.05, u + w / 2 + 0.05, t + dd / 2 - 0.05, t + dd / 2 + 0.05, zz + 0.02, zz + 0.74, { tone: "mid", crease: "none" });
      det("Interiores", 7, B(3.0, 5.6, d - 1.5, d - 0.8, 0.02, 1.05, { tone: "hi", className: "g1", crease: "lo" }) + B(2.95, 5.65, d - 1.55, d - 0.75, 1.05, 1.1, osc) + mesa(1.0, 1.0, 0, 0.8, 0.8) + mesa(3.0, 1.0, 0, 0.8, 0.8));
      det("Interiores", 12, mesa(1.0, 1.2, ZE, 3.2, 1.0) + B(1.4, 1.85, 2.4, 2.85, ZE + 0.42, ZE + 0.47, osc) + B(2.6, 3.05, 2.4, 2.85, ZE + 0.42, ZE + 0.47, osc) + B(0.5, 5.4, d - 0.5, d - 0.1, ZE + 0.02, ZE + 2.0, { tone: "mid", className: "g2", crease: "lo" })); }
    // vidriados del frente (t = 0) con dintel
    det("Vidriados de planta baja", 8, B(0, UW - 0.12, 0, 0.06, 0, 3.0, vid) + BL([1.5, 3.0, 4.5].map((u) => [[u, -0.01, 0], [u, -0.01, 3.0]]), { tone: "lo" }) + B(0, UW - 0.12, -0.04, 0.08, 3.0, ZE - 0.15, osc));
    det("Vidriados de planta alta", 13, B(0, UW - 0.12, 0, 0.06, ZE, ZE + 3.0, vid) + BL([1.5, 3.0, 4.5].map((u) => [[u, -0.01, ZE], [u, -0.01, ZE + 3.0]]), { tone: "lo" }) + B(0, UW - 0.12, -0.04, 0.08, ZE + 3.0, z(0) - 0.25, osc));
    // baranda
    det("Barandas de galería", 14, [0.3, 1.5, 2.7, 3.9, 5.1].map((u) => B(u, u + 0.05, -GAL + 0.02, -GAL + 0.08, ZE, ZE + 1.0, { tone: "mid", crease: "none" })).join("") + BB([0, -GAL + 0.05, ZE + 1.0], [UW, -GAL + 0.05, ZE + 1.0], 0.06, 0.06, [0, 0, 1], osc) + BB([0, -GAL + 0.05, ZE + 0.5], [UW, -GAL + 0.05, ZE + 0.5], 0.04, 0.04, [0, 0, 1], osc));
    det("Paseo en funcionamiento", 8.5, B(4.4, 4.75, -1.3, -0.95, 0.02, 1.6, { tone: "hi", crease: "none" })); det("Paseo en funcionamiento", 14.5, B(2.0, 2.35, -1.2, -0.85, ZE + 0.02, ZE + 1.6, { tone: "mid", crease: "none" }));
  }

  // ---------- vehículos de obra: circulan por calle Los Loros (y = 41,6 − x) ----------
  const veh = {}, DIR = [1, -1], N2 = [0.7071, 0.7071], zb = Z0;
  const Q = (a, b, z) => [a * 0.7071 + b * N2[0], -a * 0.7071 + b * N2[1], z];
  const rd = (a, b, r = 0.5) => Sd(G.disc(0, 0.3, r, G.frameAlong(Q(a, b, zb + r), [N2[0], N2[1], 0]), P), { tone: "lo" });
  const CG = (a, b, w, dd, z, h, st) => cajaGirada(Q(a, b, 0), DIR, w, dd, z, h, st);
  veh.exc = CG(0, 0, 4.0, 2.6, zb + 0.7, 1.1, { tone: "mid" }) + CG(-0.4, 0, 1.8, 2.0, zb + 1.8, 1.5, { tone: "hi", crease: "lo" }) + bar(Q(1.8, 0, zb + 1.4), Q(3.4, 0, zb + 0.3), 0.3, 1.8, [0, 0, 1], { tone: "lo" }) + CG(0, -1.1, 4.2, 0.5, zb, 0.7, { tone: "lo" }) + CG(0, 1.1, 4.2, 0.5, zb, 0.7, { tone: "lo" });
  veh.mixer = CG(-0.5, 0, 9.0, 2.3, zb + 0.7, 0.6, { tone: "lo" }) + CG(3.6, 0, 2.0, 2.3, zb + 1.3, 1.9, { tone: "hi", crease: "lo" }) + Sd(G.solidOf([[0, 0.4], [1.2, 1.2], [3.4, 1.2], [5.0, 0.5], [5.1, 0.01]], G.frameAlong(Q(2.4, 0, zb + 2.5), [-0.95 * 0.7071, 0.95 * 0.7071, 0.3]), P), { tone: "hi" }) + rd(-3.6, 1.2) + rd(-2.4, 1.2) + rd(3.6, 1.2);
  { const pie = Q(-1.0, 0, zb + 2.6), tip = Q(-6.0, -3.0, zb + 11.0);
    veh.grua = CG(-1.0, 0, 8.6, 2.4, zb + 0.75, 0.55, { tone: "lo" }) + CG(3.2, 0, 2.0, 2.4, zb + 1.3, 2.0, { tone: "hi", crease: "lo" }) + CG(-2.6, 0, 5.0, 2.3, zb + 1.3, 0.5, { tone: "mid", className: "g2" })
      + CG(1.4, 0, 0.9, 0.9, zb + 1.3, 1.3, { tone: "mid" }) + bar(pie, tip, 0.35, 0.35, [0, 0, 1], { tone: "mid" }) + lines([[tip, Q(-6.0, -3.0, zb + 6.5)]], { tone: "lo" }) + CG(-6.0, -3.0, 0.5, 0.5, zb + 6.0, 0.5, { tone: "hi", lit: true }) + rd(-3.4, 1.2) + rd(-2.2, 1.2) + rd(3.2, 1.2); }
  veh.tijera = CG(0, 0, 2.4, 1.2, zb + 0.15, 0.55, { tone: "hi", className: "acc", crease: "lo" }) + lines([[Q(-1, 0.62, zb + 0.7), Q(1, 0.62, zb + 2.4)], [Q(1, 0.62, zb + 0.7), Q(-1, 0.62, zb + 2.4)], [Q(-1, 0.62, zb + 2.4), Q(1, 0.62, zb + 4.1)], [Q(1, 0.62, zb + 2.4), Q(-1, 0.62, zb + 4.1)]], { tone: "mid" }) + CG(0, 0, 2.4, 1.2, zb + 4.1, 0.15, { tone: "mid" }) + CG(0, 0, 2.4, 0.06, zb + 4.25, 1.0, { tone: "lo", className: "acc", crease: "none" });
  const TR = [["exc", "Limpieza y nivelación", 0, 60, 0.8], ["mixer", "Platea y pernos de anclaje", 0, 60, 0.75], ["grua", "Columnas metálicas", 2, 56, 0.8], ["grua", "Vigas de entrepiso", 56, 4, 0.8], ["mixer", "Losa de entrepiso y galería", 0, 60, 0.75],
    ["grua", "Chapa de cubierta", 2, 56, 0.8], ["tijera", "Paneles de cierre", 6, 52, 0.85], ["tijera", "Vidriados de planta alta", 50, 8, 0.85], ["mixer", "Solado del paseo", 0, 60, 0.75]];
  const tracks = TR.map(([v, st, x0, x1, fr]) => { const i = S[st]; return { v, y: 41.6, m: -1, x0, x1, t0: START[i], t1: START[i] + STEPS[i][2], a: START[i] + 0.12, b: START[i] + 0.12 + STEPS[i][2] * fr }; });
  const vx = k.axisVector(P, [1, 0, 0]), vy = k.axisVector(P, [0, 1, 0]), vz = k.axisVector(P, [0, 0, 1]);
  return { P, base: base.join(""), parts, veh, tracks, vx, vy, vz, largo: L, START, TOTAL, width, height };
}
