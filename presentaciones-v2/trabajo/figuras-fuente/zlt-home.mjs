// ZLT Home en estilo anatomy: French 781 (Arroyito, Rosario), dos viviendas tríplex espejadas sobre un lote entre medianeras,
// armándose por rubros de obra. La casa del lado izquierdo queda abierta (sin su medianera) para ver los tres niveles por dentro,
// y el terreno está cortado en el mismo plano para ver los cimientos.
// Se dibuja French porque es la única obra de ZLT Home con plantas de arquitectura y cómputo por rubros en las bibliotecas
// (Don Mateo I, Don Mateo II y La Barra solo tienen fotos, renders e informes).
// Fuentes: «Floorplans_French781_v2.pdf» (plantas baja, primer y segundo piso, ZK Arquitectura), «Computo_y_Presupuesto.xlsx»
// (hoja «CASA EN ALBAÑILERÍA»: solo rubros, tareas, unidades y cantidades), «Brochure_French_2026», fotos de obra terminada.
// Sin precios, montos, avances ni datos comerciales.
import { k, G, tiempos, herramientas, piezas } from "./comun.mjs";

export const ID = "zlt-home", TITULO = "ZLT Home · French 781";
export const ACENTO = "#9C8A57", ACENTO_CARAS = ["#E3D7B3", "#C4B385"];       // champaña del metal desplegado del frente (fotos); la marca French 781 es gris
export const ETIQUETA = "ZLT Home: French 781, dos viviendas tríplex en Rosario, armándose por rubros de obra, con una de las casas abierta para ver cimientos, losas, muros y ambientes.";
export const VISTA = { w: 1600, h: 720 };
export const TRAZO = 0.9;

export const STEPS = [
  ["Replanteo", "Frente de 11,50 m sobre la línea municipal; dos casas espejadas de 5,35 m libres cada una.", 2.4],
  ["Cerco de obra y pilar de luz", "Cerco y vallado del frente, armado del palo cajón de la EPE y volquetes.", 2.2],
  ["Relleno de suelo-cal", "Relleno y compactación con suelo-cal de 10 cm en 110 m²: 11 m³.", 2.4],
  ["Excavación de cimientos", "Zanjas de 1,00 m de hondo: divisorio, frente, muro interior y escalera (17,8 m³).", 2.6],
  ["Cimientos de hormigón armado", "Divisorio de 0,60 × 0,35 m, frente de 0,50 × 0,30 m, muro interior y escalera.", 2.6],
  ["Mampostería de cimiento", "Ladrillo cerámico de 18 × 18 × 33 hasta 0,80 m y encadenado inferior de 18 × 18 cm.", 2.4],
  ["Capa aisladora y film", "40 ml de capa aisladora de 20 × 45 cm y 110 m² de film de polietileno de 200 µm.", 2.2],
  ["Cloaca y pluvial", "Cañerías enterradas de cloaca y pluvial hacia la calle, con cámara de inspección.", 2.2],
  ["Piso de planta baja", "Hormigón elaborado de 6 cm con malla SIMA, talochado (242 m² entre los tres niveles).", 2.6],
  ["Medianeras", "Ladrillo común de 30 cm en traba convencional (65 m²) y 6 refuerzos verticales Ø12.", 2.6],
  ["Muros de planta baja", "Divisorio de ladrillo cerámico portante de 18 cm (78 m² en los tres niveles) y muros del baño.", 2.8],
  ["Escalera al primer piso", "Escalera de hormigón armado en U: dos tramos independientes, 6,80 m³ en total.", 2.4],
  ["Vigas de hormigón armado", "Viga de frente con una cara vista, viga invertida y refuerzo de escalera.", 2.2],
  ["Minilosas sobre planta baja", "Minilosas pretensadas de 0,25 × 5,50 m y de 0,25 × 3,15 m bajo la terraza.", 3.0],
  ["Capa de compresión", "Hormigón de 6 cm con malla SIMA sobre las minilosas del primer piso.", 2.4],
  ["Muros del primer piso", "Ladrillo cerámico de 18 × 18 × 33 (50,3 m²) y encadenado superior de 18 × 18 cm.", 2.6],
  ["Escalera al segundo piso", "Segundo tramo en U, igual al de planta baja, sobre el mismo núcleo.", 2.2],
  ["Losa del segundo piso", "Minilosas de 5,50 m (148 m² en total) y capa de compresión de 6 cm.", 2.8],
  ["Muros del segundo piso", "Cerámico portante y encadenado superior en medianeras de 15 × 20 cm (44,88 ml).", 2.6],
  ["Correas de cubierta", "Perfiles C 140 × 50 cada 85 cm, cubierta a un agua hacia el frente.", 2.4],
  ["Chapa y claraboyas", "79 m² de chapa sinusoidal y 2 claraboyas de chapa traslúcida de 0,30 × 2,10 m.", 2.6],
  ["Aislación, tanque y zinguería", "Celulosa proyectada (70 m²), soporte de tanque, 2 canaletas de 5,50 m y pasatechos.", 2.6],
  ["Alero de hormigón visto", "Losa de hormigón visto de 12 cm sobre la terraza: 2,12 m³.", 2.4],
  ["Terraza", "Hormigón de pendiente, aislación y carpeta (37 m²), y vidrio templado de 0,30 × 5,50 m.", 2.6],
  ["Parrilla", "Ladrillo refractario (4,15 m²), campana y chimenea de Ø35 cm, mesada de hormigón visto.", 2.6],
  ["Instalación sanitaria y gas", "Agua fría y caliente, cloaca, gas y pluvial: montantes junto al divisorio.", 2.4],
  ["Instalación eléctrica", "25 bocas y 30 luces, con tablero en planta baja.", 2.2],
  ["Calefacción", "Una caldera dual de 24.000 kcal por casa y calefacción por radiadores.", 2.2],
  ["Revoques y yeso", "Revoque hidrófugo (68 m² afuera y 80 m² adentro) y 315 m² de yeso sobre mampostería.", 2.6],
  ["Tabiques y cielorrasos", "20 m² de tabiques de placa de yeso y cielorraso suspendido bajo la cubierta (70 m²).", 2.4],
  ["Pisos y revestimientos", "Hormigón pulido en 242 m² y 70,3 m² de revestimiento cerámico en baños.", 2.6],
  ["Aberturas DVH", "Aberturas con doble vidriado hermético y puertas de baños y dormitorios (6).", 2.6],
  ["Frente de metal desplegado", "Portones del garaje y baranda de la terraza: 43 m² de frente metálico.", 2.6],
  ["Equipamiento", "Cocina en U con barra, guardados, baños y escalera revestida en madera.", 2.6],
  ["Entrega", "Cada casa: 115 m² cubiertos y 23 m² descubiertos, 2 dormitorios, 2 baños y cochera.", 3.4],
];
const { START, TOTAL, S } = tiempos(STEPS);

export const GROUPS = [
  ["terreno", "Terreno y obrador", "Relleno de suelo-cal de 10 cm, cerco de obra y pilar de luz."],
  ["fundaciones", "Fundaciones", "Cimientos de hormigón armado a −1,00 m, mampostería de cimiento y capa aisladora."],
  ["estructura", "Estructura", "Pisos de 6 cm con malla SIMA, minilosas pretensadas, vigas y escaleras de hormigón armado."],
  ["mamposteria", "Mampostería", "Medianeras de 30 cm y divisorio de ladrillo cerámico portante de 18 cm."],
  ["cubierta", "Cubierta", "Chapa sinusoidal a un agua sobre correas C 140, celulosa proyectada y claraboyas."],
  ["terraza", "Terraza y alero", "Alero de hormigón visto de 12 cm, terraza con pendiente y parrilla."],
  ["instalaciones", "Instalaciones", "Cloaca, pluvial, agua, gas, electricidad y calefacción por radiadores."],
  ["terminaciones", "Terminaciones", "Revoques, yeso, cielorrasos, hormigón pulido y revestimientos."],
  ["aberturas", "Aberturas y frente", "Aberturas DVH, portones y baranda de metal desplegado."],
  ["interior", "Equipamiento", "Cocina en U, baños, placares y escalera de madera."],
];
export const EXPLODE = { fundaciones: [0, 0, -1.2], cubierta: [0, 0, 1.4], terraza: [0, 4, 1.5], aberturas: [0, 3.5, 0], interior: [-5, 0, 0], instalaciones: [-2.5, 0, 1], terminaciones: [-1.2, 0, 0] };
const grupoDe = (st) => {
  if (st <= 2) return "terreno"; if (st <= 6) return "fundaciones"; if (st === 7 || (st >= 25 && st <= 27)) return "instalaciones";
  if (st === 9 || st === 10 || st === 15 || st === 18) return "mamposteria";
  if (st <= 18) return "estructura"; if (st <= 21) return "cubierta"; if (st <= 24) return "terraza";
  if (st === 31 || st === 32) return "aberturas"; if (st === 33) return "interior"; return "terminaciones";
};

export const TIRA = [3, 8, 13, 18, 20, 24, 31, 34];
export const CORTE = "La casa de la izquierda está abierta: sin su medianera se ven los tres niveles con la escalera, el baño, la cochera, la cocina en U, el living y los dormitorios. El terreno está cortado en el mismo plano y deja ver los cimientos.";
export const FICHA = [
  ["Obra dibujada", "French 781", "Arroyito, Rosario · terminada"],
  ["Viviendas", "2 tríplex", "Planta baja, 1er y 2do piso"],
  ["Superficie por casa", "115 m² cub.", "+ 23 m² descubiertos"],
  ["Superficie de la obra", "246 m²", "Cubiertos, según el cómputo"],
  ["Sistema", "Albañilería", "Minilosas pretensadas"],
  ["Otras obras", "3", "Don Mateo I y II (Funes) y La Barra (Uruguay)"],
];
export const FUENTES = [
  "Plantas, ambientes y equipamiento dibujado (cochera, baño y escalera en planta baja; cocina en U, living-comedor y terraza abierta en el 1er piso; 2 dormitorios, baño y balcón en el 2do piso), superficies de 115 m² cubiertos y 23 m² descubiertos por casa y orientación norte: «Floorplans_French781_v2.pdf» (ZK Arquitectura).",
  "Rubros, tareas y cantidades de cada paso (cimientos de 0,60, 0,50, 0,40 y 0,30 m de ancho por 1,00 m de hondo, divisorio de 10,50 m, frente de 11,50 m, minilosas de 0,25 × 5,50 y 0,25 × 3,15 m, piso de 6 cm con malla SIMA, cubierta a un agua con correas C 140 × 50 c/85 cm y chapa sinusoidal de 79 m², claraboyas, celulosa proyectada, alero de 12 cm, parrilla, calderas, 25 bocas y 30 luces, revoques, yeso, pisos y revestimientos): «Computo_y_Presupuesto.xlsx», hoja «CASA EN ALBAÑILERÍA», solo tareas y cantidades. 246 m² cubiertos de la obra: misma hoja.",
  "Programa (vivienda unifamiliar de tres pisos y dos dormitorios, cochera de 40 m² para 2 autos, cocina en U, terraza con parrillero, pisos de hormigón pulido, calefacción por radiadores, aberturas DVH): «Brochure_French_2026».",
  "Frente de metal desplegado color champaña, alero y mesada de hormigón visto, parrilla de ladrillo refractario con campana, minilosas vistas en el techo de la cochera: fotos de la obra terminada (sitio, img/proyectos/zlt-home/french-01 a 06).",
  "Obras de la línea (French, Don Mateo I, Don Mateo II, La Barra) y estado: ficha publicada «zlt-home».",
];
export const DEDUCIDAS = [
  "Escala de las plantas: 98 px por metro sobre la página renderizada, tomando el frente de 11,50 m del cómputo entre las caras externas de las medianeras; comprobada con las superficies (planta baja + 2 pisos cerrados ≈ 114 m² por casa; terraza y balcón ≈ 24 m²) y con el auto dibujado.",
  "Fondo de la casa: 9,85 m desde la línea municipal al muro del fondo; la terraza vuela 0,69 m y el alero 0,81 m sobre la vereda.",
  "Espesores: medianeras de 0,30 m, divisorio de 0,20 m con revoque (cerámico de 18 cm), muros interiores de 0,10 a 0,12 m.",
  "Niveles: piso del 1er piso a +2,90 m y del 2do a +5,80 m (losa de 0,18 m); cubierta de +8,45 m en el frente a +8,85 m en el fondo; alero a +5,70 m. Medidos sobre las fotos con el frente de 11,50 m como escala.",
  "Las minilosas de 5,50 m van de la medianera al divisorio; las de 3,15 m, bajo la terraza, de la viga invertida a la viga de frente.",
  "Escalera en U con 8 escalones por tramo y descanso del lado de la medianera, según el dibujo de la planta.",
  "Ubicación de los cimientos (frente sobre la línea municipal, muro interior en el cierre del baño y la escalera, escalera bajo el primer tramo) a partir del largo de cada uno en el cómputo.",
  "Caldera dual en el pasillo del 2do piso, en el artefacto dibujado junto al baño; vidrio templado de 0,30 × 5,50 m como franja junto a la salida a la terraza, donde la planta marca una banda.",
  "Cerco, pilar de luz, volquete y vehículos de obra: ilustrativos.",
];
export const SIN_DATO = [
  "Cortes y vistas de arquitectura: no se encontraron; las alturas salen de fotos (ver deducidas).",
  "Espesor de las minilosas (se dibujan de 12 cm más 6 cm de compresión) y secciones de las vigas.",
  "Tanque de reserva: el cómputo da su soporte (4 perfiles C 140), no el tanque; se dibujan 2 tanques de 0,95 m.",
  "Posición de los radiadores, bocas y luces (se dibujan algunos, ilustrativos) y recorrido de las cañerías.",
  "Baranda del balcón del 2do piso: se dibuja igual a la del frente.",
  "Muebles que la planta no dibuja (camas, sillones): no se dibujan; el auto es ilustrativo.",
  "Don Mateo I, Don Mateo II y La Barra: sin planos en las bibliotecas.",
];

export const L = 12;
// ---- medidas (m). x: a lo largo del frente (0 = cara externa de la medianera abierta); y: desde el muro del fondo hacia la calle; z: desde el piso de PB ----
const W = 11.5, XA = 0.30, XD0 = 5.65, XD1 = 5.85, XB = 11.2, YI = 0.30, YLM = 9.85;
const Z1 = 2.90, Z2 = 5.80, LS = 0.18, ZG = -0.16;                 // pisos terminados, espesor de losa, terreno
const YF1 = 6.51, YF2 = 6.46, YB2 = 7.35, YT = 10.54, YA0 = 9.18, YA1 = 10.66, ZA = 5.70;
const zr = (y) => 8.45 + 0.40 * Math.max(0, Math.min(1, (YB2 - y) / YB2));   // cara superior de las correas
const mx = (x, w = 0) => W - x - w;                                           // espejo para la casa de la derecha

export function build({ width = 1600, height = 720, azimuth = 143, elevation = 30, pad = 10 } = {}) {
  const LOT = { x: 0, y: -0.8, w: 12.6, d: 15.4, r: 0.3 };
  const P = k.fitProjection([...k.boxCorners(LOT, -2.2, 0), [0, 0, 9.4], [W, 0, 9.4], [W, YA1, 6], [0, YA1, 6]], width, height, { pad, azimuth, elevation });
  const T = herramientas(P);
  const { at, Sd, Ln, D_, depth, box, bar, sheet, lines, cyl, plano, hcyl } = T;
  const LAYER = { ground: -9e6, pad: -8e6, deep: -7e6, slab: -6e6, mid: 0, top: 7e6 };
  const { parts, put, tAt } = piezas({ STEPS, START, LAYER, grupoDe, largo: L });
  const kd = (x, y, z = 0) => depth([x, y, z]);
  const vid = { tone: "lo", className: "glass", crease: "lo" }, osc = { tone: "lo", className: "dk", crease: "lo" };
  const hA = { tone: "hi", className: "g1", crease: "lo" };                       // hormigón
  const cara = (pts, { tono = 1, clase = "", borde = "lo" } = {}) => {
    const d = k.pathOf(pts.map(at), true);
    return `<g class="iso-solid${clase ? " " + clase : ""}"><path class="iso-fill" d="${d}"/>${tono === "top" ? `<path class="iso-top" d="${d}"/>` : `<path class="iso-shade" data-shade="${tono}" d="${d}"/>`}${borde ? `<path class="iso-line iso-edge" data-tone="${borde}" d="${d}"/>` : ""}</g>`;
  };
  // pieza del edificio: nivel (1 PB, 2 losa 1º, 3 primer piso, 4 losa 2º, 5 segundo piso, 6 correas, 7 chapa, 8 sobre techo) + profundidad
  const B = (lvl, st, svg, c, o = {}) => put("mid", st, svg, { x: c[0], key: lvl * 1000 + kd(c[0], c[1], c[2] ?? 0) + (o.dk || 0), ...o });
  const BF = (lvl, st, svg, o = {}) => put("mid", st, svg, { key: lvl * 1000 - 400 + (o.dk || 0), ...o });     // fondo del nivel
  // hiladas de ladrillo sobre una cara que mira a −x (en xf) o a +y (en yf)
  const hilX = (xf, y0, y1, z0, z1, hc = 0.2, lj = 0.66) => { const L2 = []; const zs = []; for (let z = z0 + hc; z < z1 - 0.03; z += hc) zs.push(z); const bd = [z0, ...zs, z1];
    zs.forEach((z) => L2.push([[xf, y0, z], [xf, y1, z]])); for (let i = 0; i < bd.length - 1; i++) for (let y = y0 + (i % 2 ? lj / 2 : lj); y < y1 - 0.05; y += lj) L2.push([[xf, y, bd[i]], [xf, y, bd[i + 1]]]); return lines(L2, { tone: "faint" }); };
  const hilY = (yf, x0, x1, z0, z1, hc = 0.2, lj = 0.66) => { const L2 = []; const zs = []; for (let z = z0 + hc; z < z1 - 0.03; z += hc) zs.push(z); const bd = [z0, ...zs, z1];
    zs.forEach((z) => L2.push([[x0, yf, z], [x1, yf, z]])); for (let i = 0; i < bd.length - 1; i++) for (let x = x0 + (i % 2 ? lj / 2 : lj); x < x1 - 0.05; x += lj) L2.push([[x, yf, bd[i]], [x, yf, bd[i + 1]]]); return lines(L2, { tone: "faint" }); };
  // metal desplegado: paño con marco y rombos (las diagonales nacen y mueren en el marco)
  const desplegado = (X0, X1, y, Z0, Z1, paso = 0.22, cls = "acc") => {
    const f = 0.05, x0 = X0 + f, x1 = X1 - f, z0 = Z0 + f, z1 = Z1 - f, d = []; const w = x1 - x0, h = z1 - z0;
    for (let s = -h; s < w; s += paso) { const a0 = Math.max(0, s), a1 = Math.min(w, s + h); if (a1 - a0 > 0.04) d.push([[x0 + a0, y, z0 + (a0 - s)], [x0 + a1, y, z0 + (a1 - s)]]); }
    const mc = { tone: "mid", className: cls, crease: "lo" };
    return box(X0, y - 0.02, X1 - X0, 0.04, Z0, Z1 - Z0, { tone: "hi", className: cls, crease: "lo" }) + lines(d.map(([p, q]) => [[p[0], y + 0.021, p[2]], [q[0], y + 0.021, q[2]]]), { tone: "lo" })
      + box(X0, y - 0.03, f, 0.06, Z0, Z1 - Z0, mc) + box(X1 - f, y - 0.03, f, 0.06, Z0, Z1 - Z0, mc) + box(x0, y - 0.03, w, 0.06, Z0, f, mc) + box(x0, y - 0.03, w, 0.06, z1, f, mc);
  };

  // ───────── base: placa con regla, terreno cortado en x = 0 ─────────
  const base = [];
  base.push(`<path class="iso-halo" d="${k.haloOf(LOT, -2.6, 0.8, P)}"/>`);
  for (const [x, y] of k.corners(LOT, 0.9).sort((a, b) => kd(...a) - kd(...b))) base.push(Sd(k.cylinder(x, y, 0.55, -2.6, 0.45, P, 20), { tone: "lo" }));
  base.push(Sd(k.slabOf({ ...LOT, x: LOT.x - 0.2, y: LOT.y - 0.2, w: LOT.w + 0.4, d: LOT.d + 0.4 }, -2.15, 0.45, P, 6, 0.12), { tone: "mid" }));
  base.push(box(0, LOT.y, LOT.w, LOT.d, -1.7, 1.7 + ZG, { tone: "lo", className: "g2", crease: "lo" }));
  { // estratos del suelo en la cara cortada y en el frente de la placa
    const pts = []; for (let i = 0; i < 260; i++) pts.push([-0.004, LOT.y + 0.2 + ((i * 0.618034) % 1) * (LOT.d - 0.4), -1.62 + ((i * 0.381966 + 0.11) % 1) * 1.36]);
    base.push(D_(pts.map(at), { size: 0.35, tone: "lo" }));
    const yr = LOT.y + LOT.d - 0.55, t = k.topTicks(0.4, LOT.w - 0.4, 0.5, 2, yr, ZG + 0.03, [0.18, 0.36], P);
    base.push(box(0.2, yr, LOT.w - 0.4, 0.42, ZG, 0.03, { tone: "lo", crease: "lo" }), Ln(t.minor, { tone: "lo" }), Ln(t.major, { tone: "mid" }), lines([[[0.2, yr + 0.36, ZG + 0.03], [LOT.w - 0.2, yr + 0.36, ZG + 0.03]]], { tone: "faint" }));
  }
  // vereda, cordón y calle adoquinada (y > línea municipal)
  base.push(plano([[0, YLM], [LOT.w, YLM], [LOT.w, 12.85], [0, 12.85]], ZG + 0.12, { tono: 1, clase: "g1", borde: "lo" }));
  base.push(box(0, YLM, LOT.w, 3.0, ZG, 0.12, { tone: "hi", className: "g1", crease: "lo" }) + box(0, 12.85, LOT.w, 0.15, ZG, 0.14, { tone: "mid", crease: "lo" }));
  { const ad = []; for (let y = 13.25; y < LOT.y + LOT.d - 0.8; y += 0.25) ad.push([[0.02, y, ZG + 0.002], [LOT.w - 0.02, y, ZG + 0.002]]); base.push(lines(ad, { tone: "faint" }));
    const vj = []; for (let x = 1.6; x < LOT.w; x += 1.6) vj.push([[x, YLM, ZG + 0.121], [x, 12.85, ZG + 0.121]]); base.push(lines(vj, { tone: "faint" })); }
  // fondo del lote: muro del vecino de atrás (línea)
  base.push(plano([[0, LOT.y], [LOT.w, LOT.y], [LOT.w, 0], [0, 0]], ZG + 0.004, { tono: 2, borde: "faint" }));

  // ───────── 0 Replanteo ─────────
  {
    const st = S["Replanteo"], fuera = START[S["Medianeras"]];
    const est = [[-0.0, -0.6], [W, -0.6], [-0.0, YLM + 0.6], [W, YLM + 0.6], [XD0 + 0.1, -0.6], [XD0 + 0.1, YLM + 0.6], [W + 0.6, 0], [W + 0.6, YLM]];
    est.sort((a, b) => kd(...a) - kd(...b)).forEach(([x, y]) => put("pad", st, box(x + 0.02, y - 0.04, 0.08, 0.08, ZG, 0.9, { tone: "hi" }), { x, key: kd(x, y, 0), t1: fuera }));
    put("pad", st, lines([[[0.06, -0.6, ZG + 0.8], [0.06, YLM + 0.6, ZG + 0.8]], [[W + 0.06, -0.6, ZG + 0.8], [W + 0.06, YLM + 0.6, ZG + 0.8]], [[XD0 + 0.16, -0.6, ZG + 0.8], [XD0 + 0.16, YLM + 0.6, ZG + 0.8]], [[W + 0.66, 0, ZG + 0.8], [0.06, 0, ZG + 0.8]], [[W + 0.66, YLM, ZG + 0.8], [0.06, YLM, ZG + 0.8]]], { tone: "lo", dashed: true }), { x: 6, key: 50, t1: fuera });
  }
  // ───────── 1 Cerco de obra, pilar de luz y volquete ─────────
  {
    const st = S["Cerco de obra y pilar de luz"], fin = START[S["Frente de metal desplegado"]];
    const post = [], riel = [];
    for (let x = 0.1; x <= W + 0.01; x += 1.15) post.push([[x, 10.4, ZG + 0.12], [x, 10.4, ZG + 2.1]]);
    riel.push([[0.1, 10.4, ZG + 2.1], [W - 0.1, 10.4, ZG + 2.1]], [[0.1, 10.4, ZG + 1.1], [W - 0.1, 10.4, ZG + 1.1]], [[0.1, 10.4, ZG + 0.3], [W - 0.1, 10.4, ZG + 0.3]]);
    put("mid", st, lines(post, { tone: "lo" }) + lines(riel, { tone: "lo" }), { x: 6, key: 3500 + kd(6, 10.4, 1), t1: fin });
    put("mid", st, box(10.6, 10.0, 0.45, 0.45, ZG + 0.12, 1.7, { tone: "hi", crease: "lo" }) + box(10.64, 10.44, 0.37, 0.03, ZG + 0.8, 0.5, osc) + bar([10.82, 10.22, ZG + 1.8], [10.82, 10.22, ZG + 4.4], 0.07, 0.07, [1, 0, 0], { tone: "mid" }), { x: 10, key: 3600 + kd(10.8, 10.2, 1), t1: START[S["Entrega"]] });
    const vx = 1.2, vy = 13.3;
    put("ground", st, box(vx, vy, 3.6, 1.6, ZG, 0.18, { tone: "lo" }) + box(vx + 0.1, vy + 0.05, 3.4, 1.5, ZG + 0.18, 1.0, { tone: "mid", className: "g3", crease: "lo" }) + lines([1, 2, 3].map((i) => [[vx + 0.1 + i * 0.85, vy + 1.551, ZG + 0.2], [vx + 0.1 + i * 0.85, vy + 1.551, ZG + 1.16]]), { tone: "lo" }), { x: 1, key: 400, t1: START[S["Entrega"]] });
  }
  // ───────── 2 Relleno de suelo-cal, con huellas de rodillo ─────────
  {
    const st = S["Relleno de suelo-cal"];
    for (let i = 0; i < 4; i++) { const x0 = i * W / 4;
      put("pad", st, box(x0, 0, W / 4, YLM, ZG, 0.1, { tone: "mid", className: "g1", crease: "none" }), { x: x0 + 1, key: 10 + i * 0.1 });
      const hu = []; for (let y = 0.6; y < YLM; y += 0.9) hu.push([[x0 + 0.06, y, ZG + 0.101], [x0 + W / 4 - 0.06, y, ZG + 0.101]]);
      put("pad", st, lines(hu, { tone: "faint" }), { x: x0 + 1, key: 20 + i * 0.1, t1: START[S["Piso de planta baja"]] }); }
  }
  // ───────── 3–6 Cimientos: zanjas, hormigón, mampostería, capa aisladora; corte en la cara x = 0 ─────────
  // [x0, y0, w, d, ancho de zanja, alto de hormigón]
  const CIM = [
    [0, YLM - 0.5, W, 0.5, "frente", 0.30], [XD0 - 0.2, 0, 0.6, 10.5 - 0.65, "divisorio", 0.35], [0, 2.18, XD0 - 0.2, 0.4, "muro interior", 0.30],
    [mx(0, XD0 - 0.2), 2.18, XD0 - 0.2, 0.4, "muro interior", 0.30], [0.3, 1.13, 2.2, 0.3, "escalera", 0.30], [mx(0.3, 2.2), 1.13, 2.2, 0.3, "escalera", 0.30],
  ];
  {
    const sx = S["Excavación de cimientos"], sc = S["Cimientos de hormigón armado"], sm = S["Mampostería de cimiento"], sa = S["Capa aisladora y film"], fin = START[S["Piso de planta baja"]] + 1.2;
    CIM.forEach(([x, y, w, d, , hh], i) => {
      put("deep", sx, plano([[x, y], [x + w, y], [x + w, y + d], [x, y + d]], ZG + 0.101, { tono: 3, clase: "dk", borde: "lo" }), { x, key: i, t1: fin });
      put("deep", sc, box(x + 0.02, y + 0.02, w - 0.04, d - 0.04, ZG + 0.03, 0.06, hA) + D_([at([x + w / 2, y + d / 2, ZG + 0.09])], { size: 0.5, tone: "mid" }), { x, key: 10 + i, t1: fin });
      const mw = Math.min(w, d) > 0.4 ? 0.18 : 0.15, mxx = w > d ? x : x + (w - mw) / 2, my = w > d ? y + (d - mw) / 2 : y, mww = w > d ? w : mw, mdd = w > d ? mw : d;
      put("deep", sm, box(mxx, my, mww, mdd, ZG + 0.09, 0.07, { tone: "mid", crease: "lo" }), { x, key: 20 + i, t1: fin });
      put("deep", sa, box(mxx, my, mww, mdd, ZG + 0.16, 0.012, osc), { x, key: 30 + i, t1: fin });
    });
    // tierra sacada, en montículos sobre la vereda (hasta que se llenan las zanjas)
    for (const [x, y] of [[3.0, 11.6], [8.4, 11.6]]) put("pad", sx, Sd(G.solidOf([[0, 0.9], [0.35, 0.7], [0.7, 0.35], [0.85, 0.01]], G.frameAlong([x, y, ZG + 0.12], [0, 0, 1]), P), { tone: "lo", className: "g3" }), { x, key: 40, t1: START[sc] + 2 });
    // corte de los cimientos en la cara x = 0 (frente, muro interior y escalera): hormigón, ladrillo, encadenado, capa aisladora
    const corte = (y0, y1, ho, nombre) => {
      const zb = -1.0, zh = zb + ho, xf = -0.006, o = [];
      o.push(cara([[xf, y0 - 0.1, zb - 0.02], [xf, y1 + 0.1, zb - 0.02], [xf, y1 + 0.1, ZG], [xf, y0 - 0.1, ZG]], { tono: 3, clase: "g3", borde: "lo" }));
      return o.join("");
    };
    const sec = [[YLM - 0.5, YLM, 0.30], [2.18, 2.58, 0.30], [1.13, 1.43, 0.30]];
    sec.forEach(([y0, y1, ho], i) => {
      const xf = -0.008, zb = -1.0, zh = zb + ho, mw = y1 - y0 > 0.4 ? 0.18 : 0.15, ym = (y0 + y1) / 2;
      put("ground", sx, corte(y0, y1, ho), { x: 0, key: 100 + i, g: "terreno" });
      put("ground", sc, cara([[xf, y0, zb], [xf, y1, zb], [xf, y1, zh], [xf, y0, zh]], { tono: "top", clase: "g1", borde: "mid" }) + D_([0.25, 0.5, 0.75].map((f) => at([xf - 0.001, y0 + (y1 - y0) * f, zb + 0.07])).concat([0.25, 0.75].map((f) => at([xf - 0.001, y0 + (y1 - y0) * f, zh - 0.07]))), { size: 0.45, tone: "lo" }), { x: 0, key: 110 + i, g: "terreno" });
      const hl = []; for (let z = zh + 0.08; z < -0.2; z += 0.08) hl.push([[xf - 0.001, ym - mw / 2, z], [xf - 0.001, ym + mw / 2, z]]);
      put("ground", sm, cara([[xf, ym - mw / 2, zh], [xf, ym + mw / 2, zh], [xf, ym + mw / 2, -0.18], [xf, ym - mw / 2, -0.18]], { tono: 2, clase: "", borde: "mid" }) + lines(hl, { tone: "faint" })
        + cara([[xf, ym - mw / 2, -0.18], [xf, ym + mw / 2, -0.18], [xf, ym + mw / 2, ZG], [xf, ym - mw / 2, ZG]], { tono: "top", clase: "g1", borde: "mid" }), { x: 0, key: 120 + i, g: "terreno" });
      // relleno de la zanja a los costados del cimiento
      put("ground", sm, cara([[xf, y0, zh], [xf, ym - mw / 2, zh], [xf, ym - mw / 2, ZG], [xf, y0, ZG]], { tono: 1, clase: "g2", borde: "lo" }) + cara([[xf, ym + mw / 2, zh], [xf, y1, zh], [xf, y1, ZG], [xf, ym + mw / 2, ZG]], { tono: 1, clase: "g2", borde: "lo" }), { x: 0, key: 119 + i, g: "terreno" });
    });
  }
  // ───────── 6 film; 7 cloaca y pluvial; 8 piso de PB ─────────
  {
    const sa = S["Capa aisladora y film"], sp = S["Piso de planta baja"], scl = S["Cloaca y pluvial"];
    put("deep", sa, plano([[0.3, 0.3], [XD0, 0.3], [XD0, YLM], [0.3, YLM]], ZG + 0.175, { tono: "top", clase: "g1", borde: "lo" }) + plano([[XD1, 0.3], [XB, 0.3], [XB, YLM], [XD1, YLM]], ZG + 0.175, { tono: "top", clase: "g1", borde: "lo" }), { x: 6, key: 50, t1: START[sp] + 1.5 });
    // cloaca: del baño de PB (x 4,3) a la cámara junto a la línea municipal; pluvial a lo largo de la medianera
    for (const sgn of [0, 1]) {
      const X = (x) => (sgn ? mx(x) : x);
      put("deep", scl, hcyl([X(4.3), 1.2, ZG + 0.13], [0, 1, 0], 0.055, 8.1, { tone: "hi" }) + box(X(4.3) - 0.3, 9.0, 0.6, 0.6, ZG + 0.1, 0.1, { tone: "mid", crease: "lo" }) + box(X(4.3) - 0.22, 9.08, 0.44, 0.44, ZG + 0.2, 0.01, osc), { x: 4, key: 60 + sgn, t1: START[sp] + 1.5 });
      put("deep", scl, hcyl([X(0.55), 6.7, ZG + 0.14], [0, 1, 0], 0.05, 3.15, { tone: "hi" }), { x: 1, key: 62 + sgn, t1: START[sp] + 1.5 });
    }
    // piso de hormigón de 6 cm con malla SIMA (la malla se ve hasta que se cierra el paño)
    for (let i = 0; i < 4; i++) { const x0 = i * W / 4, ma = [];
      for (let y = 0.4; y < YLM; y += 0.5) ma.push([[x0 + 0.05, y, ZG + 0.12], [x0 + W / 4 - 0.05, y, ZG + 0.12]]);
      put("slab", sp, lines(ma, { tone: "lo" }), { x: x0, key: i * 0.1, t1: tAt(sp, x0 + 3) });
      put("slab", sp, box(x0, 0, W / 4, YLM, ZG + 0.1, -ZG - 0.1, { tone: "hi", className: "g1", crease: "none" }), { x: x0 + 2, key: 1 + i * 0.1 });
    }
  }
  // ───────── 9–10 Medianeras y muros de PB ─────────
  const HP = Z1 - LS;                                            // 2,72: cara inferior de la losa
  const muroCorte = (lvl, st, z0) => {                           // medianera abierta: queda cortada a 0,60 m
    const h = z0 === 0 ? 0.35 : 0.2, o = box(0, 0, XA, YLM, z0, h, { tone: "mid", className: "g2", crease: "lo" }) + hilX(-0.001, 0.03, YLM - 0.03, z0, z0 + h, 0.15, 0.5) + lines([0.03, YLM - 0.03].map((y) => [[-0.001, y, z0], [-0.001, y, z0 + h]]), { tone: "faint" })
      + lines(Array.from({ length: Math.floor(YLM / 0.35) }, (_, i) => [[0.02, 0.1 + i * 0.35, z0 + h + 0.001], [0.28, 0.35 + i * 0.35, z0 + h + 0.001]]), { tone: "faint" });
    B(lvl, st, o, [0.15, 5, z0], { dk: 300 });
  };
  {
    const sm = S["Medianeras"], sw = S["Muros de planta baja"];
    muroCorte(1, sm, 0);
    // refuerzos verticales Ø12 asomando del muro cortado
    B(1, sm, lines([2.6, 5.0, 8.4].map((y) => [[0.15, y, 0.35], [0.15, y, 0.7]]), { tone: "mid" }) + D_([2.6, 5.0, 8.4].flatMap((y) => [at([0.15, y, 0.7]), at([0.15, y, 0.35])]), { size: 0.45, tone: "mid" }), [0.15, 5, 1], { dk: 301 });
    BF(1, sm, box(XB, 0, 0.3, YLM, 0, HP, { tone: "mid", crease: "lo" }), { x: 11, dk: 0 });
    BF(1, sw, box(0.0, 0, W, YI, 0, HP, { tone: "mid", crease: "lo" }) + hilY(YI + 0.001, XA, XD0, 0, HP), { x: 3, dk: 1 });
    BF(1, sw, box(XD0, YI, XD1 - XD0, YLM - YI, 0, HP, { tone: "mid", crease: "lo" }) + hilX(XD0 - 0.001, YI, YLM, 0, HP), { x: 5, dk: 2 });
    // muros interiores de PB (casa abierta): escalera, guardado y baño, según la planta
    const MP = [[2.40, YI, 0.12, 1.98], [XA, 2.28, 2.22, 0.15], [2.38, 2.43, 0.14, 0.57], [3.45, 1.79, 0.11, 0.64], [3.45, 2.33, 1.09, 0.1], [4.47, 1.79, 0.1, 0.64], [4.54, 1.78, 1.11, 0.1], [3.45, YI, 0.08, 0.68]];
    MP.forEach(([x, y, w, d], i) => B(1, sw, box(x, y, w, d, 0, HP, { tone: "hi", crease: "lo" }), [x + w / 2, y + d / 2, 1.3], { t0: tAt(sw) + 0.4 + i * 0.1 }));
  }
  // ───────── 11 y 16 Escaleras en U (dos tramos con descanso del lado de la medianera) ─────────
  const escalera = (lvl, st, z0) => {
    const H = Z1, n = 8, r = H / (2 * n), xs = 2.40, xl = 1.07, tw = (xs - xl) / (n - 1), o = [];
    // tramo 1: sube hacia −x por la franja del fondo (y 0,30–1,28)
    for (let i = 0; i < n - 1; i++) o.push([xs - (i + 1) * tw, 0.82, z0, box(xs - (i + 1) * tw, YI, tw, 0.98, z0, r * (i + 1), hA)]);
    o.push([0.6, 1.3, z0 + n * r, box(XA, YI, xl - XA, 1.98, z0 + n * r - 0.18, 0.18, hA)]);
    for (let i = 0; i < n - 1; i++) o.push([xl + i * tw, 1.8, z0 + n * r, box(xl + i * tw, 1.28, tw, 1.0, z0 + n * r - 0.25, r * (i + 1) + 0.25, hA)]);
    o.sort((a, b) => kd(a[0], a[1], a[2]) - kd(b[0], b[1], b[2])).forEach(([x, y, z, svg], i) => B(lvl, st, svg, [x, y, z], { dk: 50, t0: tAt(st) + i * 0.08 }));
  };
  escalera(1, S["Escalera al primer piso"], 0);
  escalera(3, S["Escalera al segundo piso"], Z1);
  // ───────── 12 Vigas ─────────
  {
    const st = S["Vigas de hormigón armado"];
    B(2, st, box(0, YLM - 0.3, W, 0.3, HP - 0.3, 0.3, hA), [6, YLM, HP], { dk: -300 });
    B(2, st, box(XA, 2.28, 2.22, 0.15, HP - 0.25, 0.25, hA), [1.4, 2.3, HP], { dk: -300 });
  }
  // ───────── 13–14 y 17 Losas: minilosas pretensadas + capa de compresión (con el hueco de la escalera de la casa abierta) ─────────
  const losa = (lvl, sMin, sComp, zt, yFin, conTerraza) => {
    const zb = zt - LS, zc = zt - 0.06;
    const R = [[0, 2.28, W, YF1 + 0.18 - 2.28], [2.52, 0, W - 2.52, 2.28], [0, 0, 2.52, YI]];
    if (yFin > YF1 + 0.18) R.push([0, YF1 + 0.18, W, yFin - YF1 - 0.18]);
    R.forEach(([x, y, w, d], i) => {
      const pl = []; const ter = conTerraza && y > YF1;
      if (ter) for (let xx = x + 0.25; xx < x + w - 0.1; xx += 0.25) pl.push([[xx, y + 0.02, zc + 0.001], [xx, y + d - 0.02, zc + 0.001]]);
      else for (let yy = y + 0.25; yy < y + d - 0.1; yy += 0.25) pl.push([[x + 0.02, yy, zc + 0.001], [x + w - 0.02, yy, zc + 0.001]]);
      const cut = x === 0 ? lines((ter ? [] : Array.from({ length: Math.floor(d / 0.25) }, (_, j) => [[-0.002, y + (j + 1) * 0.25, zb], [-0.002, y + (j + 1) * 0.25, zc]])), { tone: "faint" }) : "";
      B(lvl, sMin, lines(pl, { tone: "lo" }), [x + w / 2, y + d / 2, zb], { dk: -199 + i, t0: tAt(sMin, x + w / 2) + 0.2, t1: tAt(sComp, x + w / 2) + 0.3 });
      B(lvl, sMin, box(x, y, w, d, zb, zc - zb, { tone: "mid", className: "g2", crease: "lo" }) + cut, [x + w / 2, y + d / 2, zb], { dk: -200 + i, t0: tAt(sMin, x + w / 2) });
      const ma = []; for (let yy = y + 0.3; yy < y + d - 0.1; yy += 0.6) ma.push([[x + 0.03, yy, zt + 0.001], [x + w - 0.03, yy, zt + 0.001]]);
      B(lvl, sComp, box(x, y, w, d, zc, 0.06, { tone: "hi", className: "g1", crease: "lo" }), [x + w / 2, y + d / 2, zt], { dk: -150 + i, t0: tAt(sComp, x + w / 2) });
      B(lvl, sComp, lines(ma, { tone: "faint" }), [x + w / 2, y + d / 2, zt], { dk: -149 + i, t0: tAt(sComp, x + w / 2) - 0.3, t1: tAt(sComp, x + w / 2) + 0.6 });
    });
  };
  losa(2, S["Minilosas sobre planta baja"], S["Capa de compresión"], Z1, YT, true);
  losa(4, S["Losa del segundo piso"], S["Losa del segundo piso"], Z2, YB2, false);
  // ───────── 15 y 18 Muros del 1er y 2do piso ─────────
  {
    const s1 = S["Muros del primer piso"], s2 = S["Muros del segundo piso"];
    const H1 = Z2 - LS - Z1;                                                    // 2,72
    
    BF(3, s1, box(XB, 0, 0.3, YLM, Z1, ZA - Z1, { tone: "mid", crease: "lo" }), { x: 11, dk: 0 });
    BF(3, s1, box(0, 0, W, YI, Z1, H1, { tone: "mid", crease: "lo" }) + hilY(YI + 0.001, XA, XD0, Z1, Z1 + H1), { x: 3, dk: 1 });
    BF(3, s1, box(XD0, YI, XD1 - XD0, YLM - YI, Z1, ZA - Z1, { tone: "mid", crease: "lo" }) + hilX(XD0 - 0.001, YI, YLM, Z1, ZA), { x: 5, dk: 2 });
    // pilares del frente que reciben el alero
    BF(3, s1, box(XB, YA0, 0.3, YLM - YA0, ZA - 0.3, 0.3, hA), { x: 11, dk: 3 });
    // dintel y antepecho de la fachada del 1er piso (ambas casas)
    for (const sg of [0, 1]) { const x0 = sg ? XD1 : XA, x1 = sg ? XB : XD0;
      B(3, s1, box(x0, YF1 - 0.06, x1 - x0, 0.24, Z1, 0.15, hA), [(x0 + x1) / 2, YF1, Z1], { dk: -100 });
      B(3, s1, box(x0, YF1 - 0.06, x1 - x0, 0.24, 5.45, Z2 - LS - 5.45, { tone: "hi", crease: "lo" }), [(x0 + x1) / 2, YF1, 5.5], { dk: 200 }); }
    // 2do piso
    const zt = (y) => zr(y) - 0.14;
    BF(5, s2, box(XB, 0, 0.3, YB2, Z2, zr(YB2) - Z2, { tone: "mid", crease: "lo" }), { x: 11, dk: 0 });
    BF(5, s2, box(0, 0, W, YI, Z2, zt(0) - Z2, { tone: "mid", crease: "lo" }) + hilY(YI + 0.001, XA, XD0, Z2, 8.13), { x: 3, dk: 1 });
    BF(5, s2, cara([[XD0, YI, Z2], [XD0, YB2, Z2], [XD0, YB2, zt(YB2)], [XD0, YI, zt(YI)]], { tono: 1 }) + hilX(XD0 - 0.001, YI, YB2, Z2, zt(YB2) - 0.02), { x: 5, dk: 2 });
    for (const sg of [0, 1]) { const x0 = sg ? XD1 : XA, x1 = sg ? XB : XD0;
      B(5, s2, box(x0, YF2 - 0.06, x1 - x0, 0.2, 8.05, zt(YF2) - 8.05, { tone: "hi", crease: "lo" }), [(x0 + x1) / 2, YF2, 8.1], { dk: 200 }); }
    // muros interiores de 1º (cierre de la escalera) y 2º (escalera, pasillo, baño)
    const M1 = [[2.40, YI, 0.12, 1.98], [XA, 2.28, 2.22, 0.15]];
    M1.forEach(([x, y, w, d], i) => B(3, s1, box(x, y, w, d, Z1, H1, { tone: "hi", crease: "lo" }), [x + w / 2, y + d / 2, 4], { t0: tAt(s1) + 0.5 + i * 0.1 }));
    const M2 = [[2.40, YI, 0.12, 1.98], [XA, 2.28, 2.22, 0.08], [2.42, 2.3, 0.1, 0.65], [4.07, YI, 0.1, 0.66], [4.07, 1.62, 0.1, 1.33], [4.17, 2.32, XD0 - 4.17, 0.1]];
    M2.forEach(([x, y, w, d], i) => B(5, s2, box(x, y, w, d, Z2, 2.45, { tone: "hi", crease: "lo" }), [x + w / 2, y + d / 2, 7], { t0: tAt(s2) + 0.5 + i * 0.1 }));
  }
  // ───────── 19 Correas C 140 × 50 cada 85 cm; perfil del frente para la canaleta ─────────
  const YC = []; for (let y = 0.15; y < YB2 + 0.01; y += 0.85) YC.push(+y.toFixed(2));
  {
    const st = S["Correas de cubierta"];
    YC.forEach((y, i) => B(6, st, bar([0, y, zr(y) - 0.07], [W, y, zr(y) - 0.07], 0.05, 0.14, [0, 1, 0], { tone: "mid" }) + bar([-0.001, y, zr(y) - 0.07], [-0.001, y, zr(y) - 0.07], 0.05, 0.14, [0, 1, 0], { tone: "mid" }), [6, y, 8.5], { dk: i * 0.01, t0: tAt(st) + i * 0.15 }));
    B(6, st, bar([0, YB2 + 0.2, zr(YB2) - 0.2], [W, YB2 + 0.2, zr(YB2) - 0.2], 0.05, 0.14, [0, 1, 0], { tone: "lo", className: "dk" }), [6, YB2 + 0.2, 8.3], { dk: 2 });
  }
  // ───────── 20 Chapa sinusoidal y 2 claraboyas (sobre las escaleras); 21 celulosa, tanque, canaletas, pasatechos ─────────
  {
    const sc = S["Chapa y claraboyas"], sa = S["Aislación, tanque y zinguería"];
    const y0 = -0.1, y1 = YB2 + 0.25, zA = (y) => zr(y) + 0.01;
    // celulosa: se ve en el canto cortado (x = 0)
    B(6, sa, sheet([-0.0, y1, zA(y1) - 0.06], [0, y0 - y1, zA(y0) - zA(y1)], [W, 0, 0], 0.05, { tone: "lo", className: "g1", crease: "lo" }), [6, 3.5, 8.6], { dk: 20 });
    for (let i = 0; i < 4; i++) { const xa = i * W / 4, xb = xa + W / 4, rib = [];
      for (let x = xa + 0.19; x < xb - 0.05; x += 0.19) rib.push([[x, y0 + 0.02, zA(y0) + 0.041], [x, y1 - 0.02, zA(y1) + 0.041]]);
      B(7, sc, sheet([xa, y1, zA(y1)], [0, y0 - y1, zA(y0) - zA(y1)], [xb - xa, 0, 0], 0.04, { tone: "hi", crease: "lo" }) + lines(rib, { tone: "faint" }), [xa + 1.4, 3.5, 8.7], { dk: i * 0.1, t0: tAt(sc, xa) }); }
    for (const x of [1.2, mx(1.2, 0.3)]) B(8, sc, sheet([x, 2.5, zA(2.5) + 0.045], [0, -2.1, zA(0.4) - zA(2.5)], [0.3, 0, 0], 0.012, vid), [x, 1.4, 9], { dk: 0 });
    // canaletas de 5,50 m y bajadas al nivel de la terraza
    for (const [xa, xb] of [[0, XD0 + 0.1], [XD0 + 0.1, W]]) B(7, sa, box(xa, YB2 + 0.22, xb - xa, 0.22, zr(YB2) - 0.2, 0.17, { tone: "mid", crease: "lo" }) + box(xa, YB2 + 0.24, xb - xa, 0.18, zr(YB2) - 0.04, 0.003, osc), [(xa + xb) / 2, YB2 + 0.3, 8.3], { dk: 5 });
    for (const x of [0.5, mx(0.5)]) { B(5, sa, cyl(x, YB2 + 0.33, 0.05, Z2 - LS, zr(YB2) - 0.2 - Z2 + LS, { tone: "hi" }, 10), [x, YB2 + 0.33, 7], { dk: 10 }); B(3, sa, cyl(x, YB2 + 0.33, 0.05, Z1 + 0.07, Z2 - LS - Z1 - 0.07, { tone: "hi" }, 10), [x, YB2 + 0.33, 4], { dk: 10 }); }
    // soporte de tanque: 4 perfiles C 140 sobre el divisorio; 2 tanques (sin dato)
    const zt = zA(1.2) + 0.05;
    B(8, sa, [0.55, 1.75].map((y) => bar([4.55, y, zt + 0.07], [6.95, y, zt + 0.07], 0.06, 0.14, [0, 1, 0], { tone: "mid" })).join("") + [4.7, 6.8].map((x) => bar([x, 0.4, zt + 0.21], [x, 1.9, zt + 0.21], 0.06, 0.14, [1, 0, 0], { tone: "mid" })).join(""), [5.75, 1.2, 9], { dk: 0 });
    [[5.15, 1.15], [6.35, 1.15]].forEach(([x, y], i) => B(8, sa, cyl(x, y, 0.47, zt + 0.28, 0.95, { tone: "hi", crease: "lo" }, 26) + cyl(x, y, 0.5, zt + 1.23, 0.08, { tone: "mid" }, 26), [x, y, 9.5], { dk: 1 + i * 0.1 }));
    // pasatechos: ventilación helicoidal, baño y caldera
    for (const sg of [0, 1]) { const X = (x) => (sg ? mx(x) : x);
      const [ex, ey] = [X(3.0), 1.6]; B(8, sa, cyl(ex, ey, 0.06, zA(ey), 0.35, { tone: "hi" }, 10) + Sd(G.solidOf([[0, 0.17], [0.13, 0.22], [0.26, 0.17], [0.34, 0.01]], G.frameAlong([ex, ey, zA(ey) + 0.35], [0, 0, 1]), P), { tone: "hi", crease: "lo" }), [ex, ey, 9.2], { dk: 2 });
      for (const [px, py] of [[X(4.6), 0.7], [X(3.9), 0.55]]) B(8, sa, cyl(px, py, 0.05, zA(py), 0.55, { tone: "hi" }, 10) + cyl(px, py, 0.09, zA(py) + 0.55, 0.05, { tone: "mid" }, 10), [px, py, 9.2], { dk: 3 }); }
  }
  // ───────── 22 Alero de hormigón visto (12 cm) entre medianera, divisorio y pilares ─────────
  {
    const st = S["Alero de hormigón visto"], tb = [];
    for (let x = 1.22; x < W - 0.1; x += 1.22) tb.push([[x, YA0 + 0.02, ZA + 0.121], [x, YA1 - 0.02, ZA + 0.121]]);
    B(4, st, box(0, YA0, W, YA1 - YA0, ZA, 0.12, hA) + lines(tb, { tone: "faint" }), [6, 9.9, ZA], { dk: 100 });
  }
  // ───────── 23 Terraza: contrapiso con pendiente, desagüe, vidrio templado; balcón del 2º ─────────
  {
    const st = S["Terraza"];
    for (const sg of [0, 1]) { const X = (x) => (sg ? mx(x) : x), xa = sg ? XD1 : XA, xb = sg ? XB : XD0, zt = Z1 + 0.07;
      const dr = [X(4.67), 9.01], c0 = [X(XA), 6.95], c1 = [X(XA), YT - 0.06];
      B(3, st, box(xa, YF1 + 0.18, xb - xa, YT - YF1 - 0.18, Z1, 0.07, { tone: "hi", className: "g1", crease: "lo" })
        + lines([[[...c0, zt + 0.001], [dr[0] + (sg ? 0.12 : -0.12), dr[1], zt + 0.001]], [[...c1, zt + 0.001], [dr[0] + (sg ? 0.12 : -0.12), dr[1], zt + 0.001]], [[X(2.6), YF1 + 0.5, zt + 0.001], [X(2.6), YT - 0.02, zt + 0.001]]], { tone: "faint" })
        + plano([[dr[0] - 0.12, dr[1] - 0.12], [dr[0] + 0.12, dr[1] - 0.12], [dr[0] + 0.12, dr[1] + 0.12], [dr[0] - 0.12, dr[1] + 0.12]], zt + 0.002, { tono: 3, clase: "dk", borde: "lo" }), [(xa + xb) / 2, 8.5, Z1], { dk: -300 + sg });
      B(3, st, box(xa, YF1 + 0.2, xb - xa, 0.3, zt, 0.006, vid), [(xa + xb) / 2, YF1 + 0.35, zt], { dk: -290 + sg });
    }
  }
  // ───────── 24 Parrilla: mesada de hormigón visto con pileta, fogón de refractario, campana y chimenea Ø35 ─────────
  {
    const st = S["Parrilla"], zt = Z1 + 0.07;
    for (const sg of [0, 1]) { const X = (x, w = 0) => (sg ? mx(x, w) : x);
      const pa = [];
      // mesada sobre dos apoyos
      pa.push([X(5.3), 7.6, box(X(4.95, 0.7), 6.95, 0.7, 0.14, zt, 0.82, hA)]);
      pa.push([X(5.3), 8.2, box(X(4.95, 0.7), 8.75, 0.7, 0.14, zt, 0.82, hA)]);
      pa.push([X(5.3), 8.0, box(X(4.93, 0.72), 6.95, 0.72, 2.23, zt + 0.82, 0.08, hA) + box(X(5.08, 0.45), 8.2, 0.45, 0.5, zt + 0.9, 0.004, osc)]);
      // fogón y frente de ladrillo refractario contra el divisorio
      const xr = sg ? X(5.55) + 0.001 : 5.55 - 0.001, rf = []; 
      for (let y = 9.42; y < 10.3; y += 0.22) rf.push([[xr, y, zt + 0.87], [xr, y, zt + 1.5]]);
      pa.push([X(5.3), 9.7, box(X(4.93, 0.72), 9.18, 0.72, 1.15, zt, 0.84, hA) + box(X(4.95, 0.6), 9.2, 0.6, 1.1, zt + 0.84, 0.03, { tone: "mid", className: "acc", crease: "lo" }) + box(X(5.55, 0.1), 9.2, 0.1, 1.1, zt + 0.87, 0.63, { tone: "mid", className: "acc", crease: "lo" }) + (sg ? "" : lines(rf, { tone: "lo" }))]);
      // campana de chapa galvanizada (tronco de pirámide) y chimenea hasta el alero
      pa.push([X(5.3), 9.75, Sd(G.prismOf(G.frameOf([X(5.29), 9.75, zt + 1.55], [0, 0, 1], [1, 0, 0], [0, 1, 0]), [[-0.34, -0.52], [0.34, -0.52], [0.34, 0.52], [-0.34, 0.52]], 0, 0.06, P), { tone: "mid" })
        + Sd(G.solidOf([[0, 0.5], [0.55, 0.22], [0.6, 0.18]], G.frameAlong([X(5.29), 9.75, zt + 1.61], [0, 0, 1]), P), { tone: "hi", crease: "lo" }) + cyl(X(5.29), 9.75, 0.175, zt + 2.2, ZA - zt - 2.2, { tone: "hi" }, 16)]);
      pa.sort((a, b) => kd(a[0], a[1]) - kd(b[0], b[1])).forEach(([x, y, svg], i) => B(3, st, svg, [x, y, 3.5], { dk: 20, t0: tAt(st) + i * 0.15 }));
      B(8, st, cyl(X(5.29), 9.75, 0.175, ZA + 0.12, 3.5, { tone: "hi" }, 16) + cyl(X(5.29), 9.75, 0.24, ZA + 3.62, 0.08, { tone: "mid" }, 16), [X(5.29), 9.75, 9], { dk: 0 });
    }
  }
  // ───────── 25 Sanitaria y gas: montantes contra el divisorio ─────────
  {
    const st = S["Instalación sanitaria y gas"];
    B(1, st, cyl(5.5, 0.48, 0.055, 0, HP, { tone: "hi" }, 10) + cyl(5.3, 0.45, 0.03, 0, HP, { tone: "mid" }, 8), [5.5, 0.5, 1], { dk: -350 });
    B(3, st, cyl(5.5, 0.48, 0.055, Z1, Z2 - LS - Z1, { tone: "hi" }, 10) + cyl(5.3, 0.45, 0.03, Z1, Z2 - LS - Z1, { tone: "mid" }, 8) + bar([5.3, 0.45, Z1 + 0.6], [5.3, 1.3, Z1 + 0.6], 0.03, 0.03, [0, 0, 1], { tone: "mid" }), [5.5, 0.5, 4], { dk: -350 });
    B(5, st, cyl(5.5, 0.48, 0.055, Z2, 2.4, { tone: "hi" }, 10), [5.5, 0.5, 7], { dk: -350 });
  }
  // ───────── 26 Eléctrica: tablero en el guardado y luces (algunas, ilustrativas) ─────────
  {
    const st = S["Instalación eléctrica"];
    B(1, st, box(2.37, 2.6, 0.03, 0.4, 1.2, 0.5, { tone: "hi", crease: "lo" }) + box(2.36, 2.64, 0.012, 0.32, 1.3, 0.3, osc), [2.37, 2.8, 1.4], { dk: 90 });
    const luz = (lvl, x, y, zc, l = 0.5) => B(lvl, st, box(x - 0.06, y - 0.06, 0.12, 0.12, zc - 0.03, 0.03, { tone: "hi", crease: "lo" }) + lines([[[x, y, zc - 0.03], [x, y, zc - l]]], { tone: "lo" }) + Sd(G.solidOf([[0, 0.04], [0.08, 0.1], [0.12, 0.01]], G.frameAlong([x, y, zc - l], [0, 0, -1]), P), { tone: "hi", lit: true }), [x, y, zc - l], { dk: 60 });
    for (const y of [4.2, 6.2, 8.2]) luz(1, 1.8, y, HP);
    for (const [x, y] of [[1.8, 3.6], [1.8, 5.4], [4.4, 1.6]]) luz(3, x, y, Z2 - LS, 0.7);
    for (const [x, y] of [[1.8, 4.6], [4.4, 4.6], [3.2, 1.9]]) luz(5, x, y, 8.13, 0.3);
  }
  // ───────── 27 Calefacción: caldera dual en el pasillo del 2º y radiadores ─────────
  {
    const st = S["Calefacción"];
    B(5, st, box(3.8, 0.48, 0.26, 0.4, Z2 + 1.1, 0.75, { tone: "hi", crease: "lo" }) + box(3.79, 0.55, 0.01, 0.26, Z2 + 1.5, 0.12, osc), [3.9, 0.7, 7], { dk: 40 });
    const rad = (lvl, x0, x1, y, z) => { const al = []; for (let x = x0 + 0.08; x < x1 - 0.04; x += 0.08) al.push([[x, y + 0.081, z], [x, y + 0.081, z + 0.6]]); return box(x0, y, x1 - x0, 0.08, z, 0.6, { tone: "hi", crease: "lo" }) + lines(al, { tone: "faint" }); };
    B(3, st, rad(3, 0.7, 1.7, 2.45, Z1 + 0.15), [1.2, 2.5, 3.2], { dk: 30 });
    B(5, st, rad(5, 0.7, 1.7, 2.45, Z2 + 0.15), [1.2, 2.5, 6.1], { dk: 30 });
    B(5, st, rad(5, 4.4, 5.3, 2.52, Z2 + 0.15), [4.8, 2.6, 6.1], { dk: 30 });
  }
  // ───────── 28 Revoques y yeso: caras interiores del divisorio y del fondo (casa abierta), y frente ─────────
  {
    const st = S["Revoques y yeso"];
    const rv = (lvl, z0, z1, yf = YLM) => B(lvl, st, box(XD0 - 0.02, YI, 0.02, yf - YI, z0, z1 - z0, { tone: "mid", className: "g1", crease: "lo" }) + box(XA, YI, XD0 - XA - 0.02, 0.02, z0, z1 - z0, { tone: "hi", className: "g1", crease: "lo" }), [3, 3, z0], { dk: -380 });
    rv(1, 0, HP); rv(3, Z1, Z2 - LS); rv(5, Z2, 8.13, YB2);
  }
  // ───────── 29 Tabiques de placa de yeso (dormitorios) y cielorraso suspendido ─────────
  {
    const st = S["Tabiques y cielorrasos"];
    B(5, st, box(3.24, 2.95, 0.1, YF2 - 2.95, Z2, 8.12 - Z2, { tone: "hi", crease: "lo" }), [3.3, 4.7, 7], { dk: 0 });
    B(5, st, box(XA, 2.3, 2.1, 0.62, Z2, 2.3, { tone: "hi", className: "g1", crease: "lo" }) + lines([0.82, 1.34, 1.86].map((x) => [[x, 2.921, Z2 + 0.05], [x, 2.921, Z2 + 2.25]]), { tone: "faint" }), [1.4, 2.6, 7], { dk: 5 });
    B(5, st, box(4.17, 2.42, 1.48, 0.53, Z2, 2.3, { tone: "hi", className: "g1", crease: "lo" }) + lines([4.67, 5.17].map((x) => [[x, 2.951, Z2 + 0.05], [x, 2.951, Z2 + 2.25]]), { tone: "faint" }), [4.9, 2.7, 7], { dk: 5 });
    const ve = [];
    B(6, st, box(0, YI, XD0, YF2 - YI, 8.13, 0.02, { tone: "hi", className: "g1", crease: "lo" }) + lines(ve, { tone: "lo" }), [2.8, 3.4, 8.1], { dk: -100 });
  }
  // ───────── 30 Pisos: hormigón pulido con juntas y revestimiento cerámico en baños; nombres de los ambientes ─────────
  {
    const st = S["Pisos y revestimientos"];
    const pulido = (lvl, rects, z) => rects.forEach(([x0, y0, x1, y1], i) => { const jt = []; for (let x = x0 + 1.2; x < x1 - 0.1; x += 1.2) jt.push([[x, y0, z + 0.005], [x, y1, z + 0.005]]); for (let y = y0 + 1.2; y < y1 - 0.1; y += 1.2) jt.push([[x0, y, z + 0.005], [x1, y, z + 0.005]]);
      B(lvl, st, plano([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], z + 0.004, { tono: "top", clase: "g1", borde: "lo" }) + lines(jt, { tone: "faint" }), [(x0 + x1) / 2, (y0 + y1) / 2, z], { dk: -250 + i * 0.1 }); });
    pulido(1, [[XA, 3.0, XD0 - 0.02, YLM]], 0);
    pulido(3, [[XA, 2.43, XD0 - 0.02, YF1 - 0.06]], Z1);
    pulido(5, [[XA, 2.95, XD0 - 0.02, YF2 - 0.06]], Z2);
    const cer = (lvl, x0, y0, x1, y1, z) => { const g = []; for (let x = x0 + 0.3; x < x1 - 0.05; x += 0.3) g.push([[x, y0, z + 0.006], [x, y1, z + 0.006]]); for (let y = y0 + 0.3; y < y1 - 0.05; y += 0.3) g.push([[x0, y, z + 0.006], [x1, y, z + 0.006]]);
      B(lvl, st, plano([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], z + 0.005, { tono: "top", borde: "lo" }) + lines(g, { tone: "faint" }), [(x0 + x1) / 2, (y0 + y1) / 2, z], { dk: -240 }); };
    cer(1, 3.56, YI, XD0 - 0.02, 1.78, 0); cer(5, 4.17, YI, XD0 - 0.02, 2.32, Z2);
    const rot = (lvl, x, y, z, t, s = 0.3) => B(lvl, st, k.faceTextSvg(k.topMatrix([x, y], z + 0.01, P, "x"), t, { size: s, tone: "mid" }), [x, y, z], { dk: -230 });
    rot(1, 0.9, 3.6, 0, "COCHERA"); rot(1, 3.7, 1.2, 0, "BAÑO", 0.22); rot(3, 0.9, 4.5, Z1, "LIVING / COMEDOR", 0.26); rot(3, 3.7, 1.5, Z1, "COCINA", 0.22);
    rot(5, 0.7, 4.2, Z2, "DORMITORIO", 0.24); rot(5, 3.5, 4.2, Z2, "DORMITORIO", 0.22); rot(5, 4.4, 1.6, Z2, "BAÑO", 0.2); rot(3, 0.9, 8.0, Z1 + 0.07, "TERRAZA", 0.3);
  }
  // ───────── 31 Aberturas DVH (1º y 2º en las dos casas), puertas ─────────
  {
    const st = S["Aberturas DVH"];
    const vent = (lvl, x0, x1, y, z0, z1, mull) => { let o = box(x0, y, x1 - x0, 0.05, z0, z1 - z0, vid);
      o += box(x0, y - 0.01, x1 - x0, 0.07, z1 - 0.06, 0.06, osc) + box(x0, y - 0.01, x1 - x0, 0.07, z0, 0.05, osc);
      for (const m of mull) o += box(m - 0.03, y - 0.01, 0.06, 0.07, z0 + 0.05, z1 - z0 - 0.11, osc);
      o += box(x0, y - 0.01, 0.05, 0.07, z0 + 0.05, z1 - z0 - 0.11, osc) + box(x1 - 0.05, y - 0.01, 0.05, 0.07, z0 + 0.05, z1 - z0 - 0.11, osc);
      return o; };
    for (const sg of [0, 1]) { const X = (x) => (sg ? mx(x) : x); const x0 = sg ? XD1 : XA, x1 = sg ? XB : XD0;
      B(3, st, vent(3, x0, x1, YF1 + 0.02, Z1 + 0.15, 5.45, [1.84, 3.41, 4.97].map(X)), [(x0 + x1) / 2, YF1, 4], { dk: 150 });
      B(5, st, vent(5, x0, x1, YF2 + 0.02, Z2, 8.05, [1.76, 3.29, 4.5].map(X)), [(x0 + x1) / 2, YF2, 7], { dk: 150 }); }
    // puertas interiores (casa abierta): baño PB, baño 2º y dormitorios
    const pta = (lvl, x, y, w, d, z) => B(lvl, st, box(x, y, w, d, z, 2.05, { tone: "hi", className: "acc", crease: "lo" }), [x + w / 2, y + d / 2, z + 1], { dk: 40 });
    pta(1, 3.47, 0.98, 0.04, 0.66, 0); pta(5, 4.09, 0.97, 0.04, 0.65, Z2); pta(5, 2.55, 2.93, 0.68, 0.04, Z2); pta(5, 3.36, 2.93, 0.68, 0.04, Z2);
  }
  // ───────── 32 Frente de metal desplegado: portones del garaje, baranda de la terraza y del balcón ─────────
  {
    const st = S["Frente de metal desplegado"];
    for (const sg of [0, 1]) { const X = (x, w = 0) => (sg ? mx(x, w) : x);
      for (const [a, b] of [[XA, 2.98], [2.98, XD0]]) { const xa = X(sg ? b : a), xb = X(sg ? a : b);
        B(1, st, desplegado(xa, xb, YLM - 0.03, 0.02, HP - 0.32) + box(xa, YLM - 0.06, xb - xa, 0.06, 0.02, 0.05, { tone: "mid", className: "acc", crease: "lo" }), [(xa + xb) / 2, YLM, 1], { dk: 250, t0: tAt(st) + (sg ? 0.5 : 0) }); }
      for (let i = 0; i < 4; i++) { const p0 = sg ? XD1 + i * 1.3375 : i * 1.4125, p1 = p0 + (sg ? 1.3375 : 1.4125);
        B(3, st, desplegado(p0 + 0.03, p1 - 0.03, YT - 0.04, Z1 + 0.09, Z1 + 1.15) + box(p1 - 0.03, YT - 0.07, 0.06, 0.06, Z1 + 0.07, 1.12, { tone: "mid", className: "acc", crease: "lo" }), [(p0 + p1) / 2, YT, 3.5], { dk: 250, t0: tAt(st) + 0.8 + i * 0.1 + sg * 0.4 }); }
      for (let i = 0; i < 4; i++) { const p0 = sg ? XD1 + i * 1.3375 : i * 1.4125, p1 = p0 + (sg ? 1.3375 : 1.4125);
        B(5, st, desplegado(p0 + 0.03, p1 - 0.03, YB2 - 0.06, Z2 + 0.03, Z2 + 1.0) + box(p1 - 0.03, YB2 - 0.09, 0.06, 0.06, Z2, 1.0, { tone: "mid", className: "acc", crease: "lo" }), [(p0 + p1) / 2, YB2, 6.4], { dk: 250, t0: tAt(st) + 1.4 + i * 0.1 }); }
    }
    // pasamanos de la baranda y medidores en el frente del divisorio
    B(3, st, box(0, YT - 0.07, W, 0.08, Z1 + 1.15, 0.04, { tone: "mid", className: "acc", crease: "lo" }), [6, YT, 4.1], { dk: 260 });
    B(1, st, box(XD0 - 0.05, YLM, 0.3, 0.04, 0.4, 1.1, { tone: "hi", crease: "lo" }) + box(XD0 - 0.02, YLM + 0.04, 0.24, 0.005, 0.5, 0.35, osc) + box(XD0 - 0.02, YLM + 0.04, 0.24, 0.005, 1.0, 0.35, osc), [5.75, YLM, 1], { dk: 260 });
  }
  // ───────── 33 Equipamiento (casa abierta): baños, cocina en U, barra, mesa, placares, escalera de madera ─────────
  {
    const st = S["Equipamiento"], E = [];
    // PB: inodoro y bidet contra el fondo, lavatorio en el nicho, ducha con mampara
    E.push([1, 4.03, 0.6, box(3.85, YI + 0.02, 0.36, 0.2, 0, 0.75, { tone: "hi", crease: "lo" }) + box(3.86, YI + 0.22, 0.34, 0.45, 0, 0.4, { tone: "hi", crease: "lo" })]);
    E.push([1, 4.55, 0.6, box(4.37, YI + 0.02, 0.36, 0.55, 0, 0.4, { tone: "hi", crease: "lo" })]);
    E.push([1, 4.0, 2.1, box(3.6, 1.95, 0.85, 0.38, 0.78, 0.08, { tone: "hi", className: "g1", crease: "lo" }) + cyl(4.02, 2.12, 0.16, 0.86, 0.06, { tone: "hi" }, 16)]);
    E.push([1, 5.27, 1.0, box(4.9, YI, 0.02, 0.78, 0, 2.0, vid) + plano([[4.92, YI], [XD0 - 0.02, YI], [XD0 - 0.02, 1.76], [4.92, 1.76]], 0.01, { tono: 2, borde: "lo" })]);
    // 1º: cocina en U (mesada al fondo con heladera, mesada contra el divisorio con anafe, barra), 2 banquetas, mesa
    E.push([3, 3.73, 0.58, box(3.4, YI, 0.66, 0.56, Z1, 1.85, { tone: "hi", crease: "lo" }) + lines([[[3.73, 0.861, Z1 + 0.1], [3.73, 0.861, Z1 + 1.75]]], { tone: "lo" })]);
    E.push([3, 4.8, 0.6, box(4.06, YI, XD0 - 4.06, 0.6, Z1, 0.86, { tone: "hi", className: "g1", crease: "lo" }) + box(4.06, YI, XD0 - 4.06, 0.62, Z1 + 0.86, 0.04, { tone: "mid", className: "g3", crease: "lo" })]);
    E.push([3, 5.33, 1.3, box(5.03, 0.9, 0.62, 1.03, Z1, 0.86, { tone: "hi", className: "g1", crease: "lo" }) + box(5.01, 0.9, 0.64, 1.03, Z1 + 0.86, 0.04, { tone: "mid", className: "g3", crease: "lo" }) + [[5.2, 1.2], [5.45, 1.2], [5.2, 1.55], [5.45, 1.55]].map(([x, y]) => cyl(x, y, 0.08, Z1 + 0.9, 0.012, { tone: "lo" }, 12)).join("")]);
    E.push([3, 4.5, 2.25, box(3.4, 1.93, XD0 - 3.4, 0.45, Z1, 0.9, { tone: "hi", className: "g1", crease: "lo" }) + box(3.38, 1.93, XD0 - 3.38, 0.71, Z1 + 0.9, 0.04, { tone: "mid", className: "g3", crease: "lo" })]);
    for (const x of [4.18, 4.95]) E.push([3, x, 2.8, cyl(x, 2.78, 0.04, Z1, 0.72, { tone: "mid" }, 8) + cyl(x, 2.78, 0.2, Z1 + 0.72, 0.05, { tone: "hi" }, 16)]);
    E.push([3, 4.6, 4.6, box(4.15, 3.8, 0.95, 1.7, Z1 + 0.72, 0.05, { tone: "hi", crease: "lo" }) + [[4.2, 3.85], [5.0, 3.85], [4.2, 5.4], [5.0, 5.4]].map(([x, y]) => box(x, y, 0.05, 0.05, Z1, 0.72, { tone: "mid", crease: "none" })).join("")]);
    // 2º: lavatorio, inodoro y bidet, ducha; placard del pasillo
    E.push([5, 4.54, 2.0, box(4.36, 1.75, 0.36, 0.55, Z2, 0.4, { tone: "hi", crease: "lo" })]);
    E.push([5, 5.06, 2.0, box(4.88, 1.75, 0.36, 0.55, Z2, 0.4, { tone: "hi", crease: "lo" })]);
    E.push([5, 5.35, 1.3, box(5.1, 1.05, 0.53, 0.5, Z2 + 0.78, 0.08, { tone: "hi", className: "g1", crease: "lo" }) + cyl(5.38, 1.3, 0.16, Z2 + 0.86, 0.05, { tone: "hi" }, 16)]);
    E.push([5, 4.8, 0.97, box(4.17, 0.95, 1.2, 0.02, Z2, 2.0, vid)]);
    E.push([5, 3.1, 0.47, box(2.52, YI, 1.26, 0.33, Z2, 2.2, { tone: "hi", className: "g1", crease: "lo" }) + lines([3.15].map((x) => [[x, 0.631, Z2 + 0.05], [x, 0.631, Z2 + 2.15]]), { tone: "faint" })]);
    E.sort((a, b) => a[0] - b[0] || kd(a[1], a[2]) - kd(b[1], b[2])).forEach(([lvl, x, y, svg], i) => B(lvl, st, svg, [x, y, lvl === 1 ? 0.5 : lvl === 3 ? 3.4 : 6.3], { dk: 80, t0: tAt(st) + (i % 8) * 0.12 }));
    // huellas de madera laminada y pasamanos de las dos escaleras
    for (const [lvl, z0] of [[1, 0], [3, Z1]]) { const n = 8, r = Z1 / 16, xs = 2.40, xl = 1.07, tw = (xs - xl) / (n - 1), pz = [];
      for (let i = 0; i < n - 1; i++) pz.push(box(xs - (i + 1) * tw, YI, tw, 0.98, z0 + r * (i + 1), 0.025, { tone: "mid", className: "acc", crease: "lo" }));
      for (let i = 0; i < n - 1; i++) pz.push(box(xl + i * tw, 1.28, tw, 1.0, z0 + n * r + r * (i + 1), 0.025, { tone: "mid", className: "acc", crease: "lo" }));
      B(lvl, st, pz.join(""), [1.7, 1.2, z0 + 1.5], { dk: 55 });
      B(lvl, st, bar([2.40, 1.28, z0 + 0.95], [1.07, 1.28, z0 + n * r + 0.95], 0.04, 0.04, [0, 1, 0], { tone: "mid" }) + D_([at([2.40, 1.28, z0 + 0.95]), at([1.07, 1.28, z0 + n * r + 0.95])], { size: 0.45, tone: "mid" }), [1.7, 1.3, z0 + 2], { dk: 56 }); }
  }
  // ───────── 34 Entrega: auto en la cochera (ilustrativo) ─────────
  {
    const st = S["Entrega"];
    const rueda = (x, y) => Sd(G.disc(0, 0.2, 0.32, G.frameAlong([x, y, 0.32], [1, 0, 0]), P), { tone: "lo" });
    const auto = rueda(0.95, 5.9) + rueda(0.95, 8.3) + box(1.0, 5.0, 1.75, 4.1, 0.3, 0.65, { tone: "hi", className: "g2", crease: "lo" }) + box(1.1, 6.0, 1.55, 2.2, 0.95, 0.5, { tone: "hi", className: "glass", crease: "lo" });
    B(1, st, auto, [1.9, 7, 0.6], { dk: 120 });
  }

  // ───────── vehículos de obra: circulan por la calle (y = 13,9) ─────────
  const veh = {}, zb0 = ZG;
  const rd = (x, z, r = 0.45) => Sd(G.disc(0, 0.3, r, G.frameAlong([x, 0.95, z + r], [0, 1, 0]), P), { tone: "lo" });
  veh.retro = box(-1.3, -0.8, 2.6, 1.6, zb0 + 0.45, 0.8, { tone: "mid" }) + box(-0.9, -0.7, 1.2, 1.4, zb0 + 1.25, 1.1, { tone: "hi", crease: "lo" }) + bar([1.3, 0, zb0 + 1.0], [2.3, 0, zb0 + 0.3], 0.25, 1.4, [0, 1, 0], { tone: "lo" }) + rd(-0.8, zb0) + rd(0.8, zb0);
  veh.camion = box(-3.2, -1.1, 4.6, 2.2, zb0 + 0.9, 1.4, { tone: "mid", className: "g3", crease: "lo" }) + box(1.6, -1.1, 1.8, 2.2, zb0 + 0.7, 1.9, { tone: "hi", crease: "lo" }) + box(3.38, -0.9, 0.04, 1.8, zb0 + 1.6, 0.7, vid) + rd(-2.4, zb0) + rd(-1.2, zb0) + rd(2.4, zb0);
  veh.mixer = box(-3.6, -1.1, 7.2, 2.2, zb0 + 0.6, 0.5, { tone: "lo" }) + box(2.0, -1.1, 1.8, 2.2, zb0 + 1.1, 1.8, { tone: "hi", crease: "lo" }) + box(3.78, -0.9, 0.04, 1.8, zb0 + 1.9, 0.7, vid) + Sd(G.solidOf([[0, 0.35], [1.0, 1.05], [3.0, 1.05], [4.4, 0.45], [4.5, 0.01]], G.frameAlong([1.8, 0, zb0 + 2.3], [-0.95, 0, 0.3]), P), { tone: "hi" }) + rd(-2.8, zb0) + rd(-1.8, zb0) + rd(2.8, zb0);
  const TR = [["camion", "Relleno de suelo-cal", 13.9, 2, 9, 0.8], ["retro", "Excavación de cimientos", 11.4, 1, 10, 0.8], ["mixer", "Cimientos de hormigón armado", 14.0, 4, 9, 0.6], ["mixer", "Piso de planta baja", 14.0, 4, 9, 0.6],
    ["mixer", "Capa de compresión", 14.0, 4, 9, 0.6], ["mixer", "Losa del segundo piso", 14.0, 4, 9, 0.6], ["mixer", "Alero de hormigón visto", 14.0, 4, 9, 0.6], ["camion", "Equipamiento", 13.9, 2, 9, 0.7]];
  const tracks = TR.map(([v, st, y, x0, x1, fr]) => { const i = S[st]; return { v, y, x0, x1, t0: START[i], t1: START[i] + STEPS[i][2], a: START[i] + 0.12, b: START[i] + 0.12 + STEPS[i][2] * fr }; });
  const vx = k.axisVector(P, [1, 0, 0]), vy = k.axisVector(P, [0, 1, 0]), vz = k.axisVector(P, [0, 0, 1]);
  return { P, base: base.join(""), parts, veh, tracks, vx, vy, vz, largo: L, START, TOTAL, width, height };
}
