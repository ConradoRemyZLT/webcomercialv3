// Ónix en estilo anatomy: el edificio de departamentos de Junín 820 (Rosario, Santa Fe), planta baja y 10 pisos,
// armándose por rubros de obra en el orden del cronograma, con la planta tipo (pisos 2 a 8) en corte, ampliada 1,6 veces,
// sobre un pedestal: losa, tabiques, envolvente, departamentos con sus ambientes, instalaciones y terminaciones.
// No hay biblioteca técnica de Ónix sincronizada en la PC (sin plantas de arquitectura, cortes ni vistas de legajo):
// la planta se mide sobre las plantas del brochure «Qala_BrochureOnix 2026.pdf» (pisos 1, 2 a 8 y 9 a 10), con la escala
// tomada del patio de aire y luz acotado en 7,10 m². Tareas y cantidades: «ONIX_Computo_ZLT.xlsx» (solo tareas y
// cantidades) y «Cronograma_obra_ONIX.pdf» (solo nombres de tareas). Sin precios, montos ni avances.
import { k, G, tiempos, herramientas, piezas } from "./comun.mjs";

export const ID = "onix", TITULO = "Ónix · Rosario";
export const ACENTO = "#3F63DD", ACENTO_CARAS = ["#8FA3EC", "#3F59C4"];      // azul del brochure Qala/Ónix 2026; a confirmar
export const ETIQUETA = "Ónix: edificio de departamentos de planta baja y 10 pisos en Junín 820, Rosario, armándose por rubros de obra, con la planta tipo en corte ampliada.";
export const VISTA = { w: 1600, h: 720 };
export const TRAZO = 0.8;

export const STEPS = [
  ["Obrador y cerco", "Cerco de obra, oficina de obrador de 2,4 × 2,4 m, baños químicos y medidor de obra.", 2.2],
  ["Demolición", "Demolición de lo existente en el lote y picado de 100 m² de revoques en las medianeras.", 2.2],
  ["Replanteo", "Replanteo de obra y de pilotes sobre 207 m² de terreno.", 2.2],
  ["Retiro de tierra", "250,68 m³ de suelo retirado del lote.", 2.4],
  ["Perforación de pilotes", "56 pilotes: 119,62 m³ de perforación.", 3.0],
  ["Hormigonado de pilotes", "119,62 m³ de hormigón armado y 6.771 kg de armadura electrosoldada.", 2.4],
  ["Excavación de cabezales", "83,34 m³ para cabezales y 5,94 m³ para vigas de equilibrio.", 2.2],
  ["Cabezales y vigas de equilibrio", "Desmoche de los 56 pilotes, 83,34 m³ de cabezales y 5,94 m³ de vigas de equilibrio.", 2.6],
  ["Relleno y nivelación", "82,8 m³ de relleno compactado, nivelación de 207 m² y contrapiso de 20 cm sobre terreno.", 2.4],
  ["Hormigón sobre planta baja", "Tabiques de hormigón armado (211,6 m³ en toda la obra) y la losa sobre planta baja.", 3.0],
  ["Losas de los pisos 1 a 4", "Un piso cada 15 días hábiles, según el cronograma de obra.", 3.2],
  ["Losas de los pisos 5 a 8", "278,42 m³ de losas y 79,18 m³ de vigas en toda la obra.", 3.2],
  ["Pisos 9 y 10, azotea y sala de máquinas", "871 m³ de hormigón y 65.548 kg de armadura cortada y doblada en total.", 3.2],
  ["Medianeras", "424,52 m² de ladrillo cerámico termoeficiente de 27 cm (DM-27).", 2.6],
  ["Mampostería de fachada", "273,3 m² de doble muro termoeficiente de 20 cm (DM-20).", 2.8],
  ["Mampostería interior", "Ladrillo hueco de 8, 12 y 18 cm: 1.292, 1.166 y 459 m².", 2.6],
  ["Instalación sanitaria", "Agua fría y caliente, desagües cloacales, ventilaciones y pluviales, piso por piso.", 2.4],
  ["Gas y calefacción", "Gas natural con gabinete y rejillas; calefacción por caldera.", 2.2],
  ["Instalación eléctrica", "Cañerías, cajas y cableado; preinstalación de 80 equipos de aire acondicionado.", 2.4],
  ["Revoques", "2.192,82 m² de revoque exterior impermeable y 3.960 m² de yeso proyectado.", 2.6],
  ["Contrapisos y carpetas", "Contrapiso de 7 cm con carpeta; 330,87 m² de membrana líquida bajo duchas y balcones.", 2.4],
  ["Aberturas de aluminio", "Aberturas de aluminio con DVH en las plantas tipo, la planta baja y la azotea.", 2.8],
  ["Fachada", "2.519 m² de material de frente y 686 m de revoque de mochetas.", 2.8],
  ["Balcones y barandas", "220 m de barandas: balcones de vidrio y hormigón.", 2.6],
  ["Pisos y revestimientos", "1.670 m² de piso vinílico, 630 m² de porcelanato y 839 m² de revestimiento de baños.", 2.6],
  ["Carpintería de madera", "130 puertas placa, puertas blindadas y placares empotrados completos.", 2.4],
  ["Cocinas y baños", "Cocina con alacena y bajo mesada; 94 artefactos sanitarios y 147 griferías.", 2.4],
  ["Pintura", "3.766 m² de látex en paredes y 1.636 m² en cielorrasos.", 2.0],
  ["Ascensores", "2 ascensores con puertas de acero inoxidable en planta baja.", 2.4],
  ["Azotea: aislación y solado", "169 m² de poliestireno expandido, 180,82 m² de membrana y 169 m² de baldosas.", 2.4],
  ["Amenities: quincho y pileta", "Quincho con 36 m² de cubierta metálica, parrilla y pileta en la terraza.", 3.0],
  ["Planta baja: hall y cocheras", "Puerta de ingreso y 5 portones eléctricos de 2,85 × 3,32 m.", 2.6],
  ["Veredas", "198 m² de baldosa granítica reglamentaria y cordones de hormigón armado.", 2.2],
  ["Limpieza y entrega", "Limpieza general de obra: 40 días en el cronograma.", 2.8],
];
const { START, TOTAL, S } = tiempos(STEPS);

export const GROUPS = [
  ["terreno", "Terreno y veredas", "Retiro de 250,68 m³ de suelo, 82,8 m³ de relleno y 198 m² de vereda granítica."],
  ["fundaciones", "Fundaciones", "56 pilotes (119,62 m³), 83,34 m³ de cabezales y vigas de equilibrio."],
  ["estructura", "Estructura", "Tabiques y losas de hormigón armado: 871 m³ y 65.548 kg de armadura."],
  ["mamposteria", "Mampostería", "Medianeras DM-27 (424,52 m²) y fachada DM-20 (273,3 m²) termoeficientes."],
  ["instalaciones", "Instalaciones", "Sanitaria, gas con calefacción por caldera y eléctrica, piso por piso. Se ven en la planta tipo en corte."],
  ["aberturas", "Aberturas", "Aluminio con DVH en todas las plantas."],
  ["fachada", "Fachada y balcones", "2.519 m² de material de frente y 220 m de barandas."],
  ["terminaciones", "Terminaciones", "Revoques, contrapisos, pisos, carpintería, cocinas, baños y pintura. Se ven en la planta tipo en corte."],
  ["ascensores", "Ascensores", "2 ascensores con puertas de acero inoxidable en planta baja. Se ven en la planta tipo en corte."],
  ["azotea", "Azotea y amenities", "Aislación, solado, quincho con cubierta metálica, parrilla y pileta."],
  ["pb", "Planta baja", "Hall de ingreso y 5 portones eléctricos de 2,85 × 3,32 m."],
  ["corte", "Planta tipo en corte", "Pisos 2 a 8 cortados a 1,00 m y ampliados 1,6 veces: losa, tabiques, muros, 3 departamentos con sus ambientes, balcones y núcleo."],
];
export const EXPLODE = { aberturas: [-2.5, 2.5, 0], fachada: [-5, 5, 0], azotea: [0, 0, 4.5], pb: [-3, 3, 0] };
const grupoDe = (st) => {
  if (st <= 3 || st === 8 || st === 32) return "terreno"; if (st <= 7) return "fundaciones"; if (st <= 12) return "estructura";
  if (st <= 15) return "mamposteria"; if (st <= 18) return "instalaciones"; if (st === 21) return "aberturas"; if (st === 22 || st === 23) return "fachada";
  if (st === 28) return "ascensores"; if (st === 29 || st === 30) return "azotea"; if (st === 31) return "pb"; if (st === 33) return "pb";
  return "terminaciones";
};

export const TIRA = [1, 4, 9, 12, 14, 22, 30, 33];
export const CORTE = "Sobre el pedestal, la planta tipo de los pisos 2 a 8 cortada a 1,00 m y ampliada 1,6 veces: losa, tabiques, medianeras, fachada, núcleo de escalera y 2 ascensores, y los departamentos A (1 dormitorio), B y C (2 dormitorios) con sus ambientes y balcones.";
export const FICHA = [
  ["Ubicación", "Junín 820", "Rosario · Santa Fe"],
  ["Pisos", "10", "Ficha publicada y brochure"],
  ["Unidades", "1, 2 y 3 dorm.", "Ficha publicada"],
  ["Amenities", "Quincho y pileta", "Brochure 2026"],
  ["Ascensores", "2", "Brochure 2026"],
  ["Estado", "En ejecución", "Ficha publicada"],
];
export const FUENTES = [
  "Plantas de los pisos 1, 2 a 8 y 9 a 10 (núcleo de escalera y 2 cabinas de ascensor, palier, patio de aire y luz de 7,10 m², departamentos A, B y C con sus ambientes, balcones y muebles): brochure «Qala_BrochureOnix 2026.pdf», páginas 4 a 6.",
  "Unidades por planta (piso 1: 47,70, 72,65 y 79,70 m²; pisos 2 a 8: 47,70, 86,40 y 79,70 m²; pisos 9 y 10: 135,10 y 79,70 m²), 10 pisos, ladrillos termoeficientes, balcones de vidrio y hormigón, DVH, calefacción por caldera, gas natural, placares empotrados, puertas blindadas, pisos de PVC, 2 ascensores, quincho y pileta: mismo brochure.",
  "Orden de los rubros (movilización y obrador, replanteo de obra y de pilotes, perforación y hormigonado de pilotes, retiro de tierra, excavación de cabezales y vigas de equilibrio, hormigón sobre PB, sobre los pisos 1 a 10, sobre azotea y sobre sala de máquinas, mampostería, medianeras, contrapisos, revoques, monocapa, aberturas, carpinterías, herrería, instalaciones, amoblamiento, pintura, marmolería y limpieza): «Cronograma_obra_ONIX.pdf» (solo tareas).",
  "Cantidades de las tarjetas (207 m² de replanteo, 250,68 m³ de retiro de tierra, 56 pilotes y 119,62 m³, cabezales, vigas de equilibrio, tabiques, losas, vigas, 871 m³ de hormigón, armaduras, DM-27, DM-20, ladrillos huecos, revoques, yeso, membranas, pisos, revestimientos, puertas, artefactos, griferías, 2 ascensores, azotea, quincho de 36 m², 5 portones de 2,85 × 3,32 m, 198 m² de vereda): «ONIX_Computo_ZLT.xlsx», hoja ONIX_COMPUTO_ZLT (solo tareas y cantidades).",
  "Esquina abierta en planta baja con columna redonda bajo el voladizo, balcones con baranda de vidrio y estructura de hormigón a la vista: renders «Onix_1.jpg» y «Onix_2.jpg» y foto de obra «onix-01.jpg» (apoyo, no medidas). Terraza con quincho, parrilla y pileta elevada: render de la página «Terraza» del brochure.",
  "Ubicación, 10 pisos, unidades de 1, 2 y 3 dormitorios y estado: ficha publicada (catalogo.js).",
];
export const DEDUCIDAS = [
  "Escala de las plantas del brochure: 0,00867 m por píxel sobre la página 5 renderizada a 1.500 px, tomada del patio de aire y luz (7,10 m² en el plano); comprobada con el depto. A (41 m² cubiertos + 8 m² de balcón ≈ 47,70 m²) y con el terreno (la planta da 14,98 × 13,41 m ≈ 201 m², contra 207 m² de replanteo en el cómputo).",
  "Planta simplificada a rectángulo de 14,98 × 13,41 m: el plano muestra los dos lados sin fachada levemente oblicuos (0,5 m de corrimiento en 13,4 m).",
  "Balcones de 1,43 m de vuelo al frente y 1,40 m al costado, medidos sobre la planta; en el piso 1 el balcón de la esquina no existe (línea de trazos de la planta baja).",
  "Esquina de planta baja abierta de 4,34 × 4,17 m, medida sobre la línea de trazos del piso 1; columna redonda bajo la esquina según el render.",
  "Losa dibujada de 0,12 m: 278,42 m³ de losas / unas 2.400 m² de losas (11 losas de 200 m² más balcones) ≈ 0,11 m.",
  "Excavación general de 1,21 m: 250,68 m³ / 207 m².",
  "Pilotes agrupados de a 2 a 4 bajo un cabezal por tabique (56 en total); cabezales de 0,70 m de alto y relleno de 0,40 m (82,8 m³ / 207 m²).",
  "Tabiques ubicados sobre los muros gruesos de la planta del brochure (núcleo, divisiones entre ambientes en las fachadas y entre departamentos): unos 35 m por piso, coherente con 211,6 m³ / 11 niveles / 2,9 m / 0,20 m ≈ 33 m.",
  "Aberturas de fachada sobre las marcas de carpintería de la planta: 5 al frente y 3 al costado por piso, dibujadas como puertas-ventana de 2,10 m.",
  "Tramo en corte: la planta tipo (pisos 2 a 8) ampliada 1,6 veces y cortada a 1,00 m; puertas interiores no dibujadas.",
];
export const SIN_DATO = [
  "Alturas: no hay cortes ni vistas. Se dibuja la planta baja de 3,60 m, los pisos de 2,90 m, la sala de máquinas de 2,80 m y el parapeto de 1,00 m.",
  "Diámetro y largo de los pilotes, medidas de cabezales y vigas de equilibrio; solo se dibuja la cabeza de cada pilote.",
  "Planta baja: no hay planta publicada. Cantidad de cocheras sin dato; los 5 portones del cómputo se reparten de forma ilustrativa en las dos fachadas, con el hall en la esquina.",
  "Azotea: no hay planta publicada. Quincho, parrilla y pileta se ubican de forma ilustrativa; medidas de la pileta sin dato.",
  "Lo que se demolió: sin dato de la construcción existente; se dibujan escombros y un volquete.",
  "Marcos de hormigón de la fachada que muestran los renders: sin plano, no se dibujan.",
  "Ancho de veredas (se dibujan de 3 m) y de calzada; muebles de los departamentos (los del brochure, ilustrativos) y vehículos: ilustrativos.",
  "El cómputo nombra «Mesadas cocinas (37 u.)», pero las plantas del brochure suman 28 departamentos (3 en el piso 1, 21 en los pisos 2 a 8 y 4 en los pisos 9 y 10): se dibuja lo de las plantas.",
];

export const L = 16;
// ---- planta del brochure (px sobre la página 5 a 1.500 px, mostrada a 2.061 px de ancho) → metros ----
// x: desde la fachada lateral (calle) hacia la medianera; y: desde la medianera del fondo hacia la fachada del frente.
const s = 0.00867;
const X = (px) => (1835 - px) * s, Y = (py) => (py - 38) * s;
const XB = 14.98, YB = 13.41, RX = 4.34, RY = 9.24;                  // planta y esquina abierta de PB
const RP = (a, b, c, d) => { const x0 = Math.max(0, Math.min(X(a), X(c))), x1 = Math.min(XB, Math.max(X(a), X(c))), y0 = Math.max(0, Math.min(Y(b), Y(d))), y1 = Math.min(YB, Math.max(Y(b), Y(d))); return [x0, y0, x1 - x0, y1 - y0]; };
const ZL = (n) => (n <= 0 ? 0 : 3.6 + (n - 1) * 2.9), TL = 0.12, ZAZ = ZL(11);
const tipoDe = (n) => (n === 0 ? "pb" : n === 1 ? "p1" : n <= 8 ? "tipo" : "alto");
// tabiques de hormigón (px)
const TAB = [[575, 65, 598, 330], [728, 105, 748, 265], [918, 60, 940, 385], [85, 318, 432, 338], [85, 40, 575, 62],
  [458, 1400, 478, 1585], [812, 1400, 830, 1585], [1138, 1400, 1158, 1585], [1465, 1400, 1485, 1585],
  [1815, 1380, 1835, 1585], [1765, 1565, 1835, 1585], [1600, 700, 1815, 720], [1600, 1068, 1815, 1085], [1600, 385, 1815, 402],
  [1815, 40, 1835, 115], [1600, 40, 1835, 62], [107, 1380, 130, 1585], [107, 1565, 190, 1585]].map((r) => RP(...r));
// aberturas de fachada: frente (rangos en x, px) y lateral (rangos en y, px)
const OPF = [[190, 415], [535, 760], [845, 1070], [1225, 1450], [1540, 1765]].map(([a, b]) => [X(b), X(a)]).sort((p, q) => p[0] - q[0]);
const OPS = [[115, 335], [420, 640], [780, 1010]].map(([a, b]) => [Y(a), Y(b)]);
// muros interiores de la planta tipo (px)
const WI = [[935, 385, 1600, 400], [1240, 400, 1252, 555], [1355, 400, 1367, 700], [935, 555, 1355, 570], [1355, 700, 1600, 720], [440, 535, 918, 548],
  [432, 338, 447, 640], [95, 610, 432, 625], [570, 548, 582, 1120], [775, 548, 790, 705], [582, 700, 740, 712], [735, 712, 748, 1010], [582, 1005, 908, 1017],
  [908, 1017, 920, 1245], [465, 1115, 908, 1127], [465, 1127, 477, 1400], [815, 1127, 827, 1400], [920, 1240, 1138, 1250], [1140, 1180, 1155, 1400],
  [748, 700, 910, 712], [900, 712, 912, 1005], [920, 1005, 1240, 1020], [1235, 1020, 1247, 1175], [930, 1170, 1470, 1182], [1470, 1085, 1482, 1400],
  [1240, 1068, 1600, 1080], [598, 265, 918, 280]].map((r) => RP(...r));
// balcones por tipo de planta: [x0, y0, w, d]
const BAL = {
  p1: [[6.37, YB, 14.65 - 6.37, 1.43], [4.34, YB, 6.28 - 4.34, 1.43], [-1.4, 0.28, 1.4, 5.11], [-1.4, 6.2, 1.4, 2.86]],
  tipo: [[6.37, YB, 14.7 - 6.37, 1.43], [-1.4, YB, 5.59 + 1.4, 1.43], [-1.4, 0.28, 1.4, 5.11], [-1.4, 6.26, 1.4, YB - 6.26]],
  alto: [[6.37, YB, 14.7 - 6.37, 1.43], [-1.4, YB, 5.59 + 1.4, 1.43], [-1.4, 0.28, 1.4, YB - 0.28]],
};
const rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];

export function build({ width = 1600, height = 720, azimuth = 128, elevation = 30, pad = 10 } = {}) {
  // Coordenadas del modelo (xm, ym): las de la planta del brochure (x desde la calle lateral, y desde el fondo).
  // Mundo: X = YB − ym (la fachada del frente queda en X = 0) e Y = XB − xm (la calle lateral en Y = XB). Es un giro, sin espejo.
  const f = 1.6, ZP = 0.8;                                             // planta tipo en corte, ampliada 1,6 veces
  const OX = 23.0, OY = 1.6;                                          // origen del corte en el mundo
  const XE = 56;                                                       // fin de la placa hacia el fondo
  const LOT = { x: -9.5, y: -6, w: XE + 9.5, d: XB + 23.6, r: 2.5 };
  const C = (x, y, z) => [OX + (YB - y + 1.5) * f, OY + (XB - x + 1.0) * f, ZP + (z + TL) * f];
  const tp = ([x, y, z]) => [YB - y, XB - x, z];
  const P = k.fitProjection([...k.boxCorners(LOT, -5, 0), ...[[0, 0], [XB, 0], [0, YB], [XB, YB]].map(([x, y]) => tp([x, y, ZAZ + 3.2])), C(-1.4, -1.43, 1.2), C(XB, YB + 1.43, 1.2), C(-1.4, YB + 1.43, 1.2)], width, height, { pad, azimuth, elevation });
  const W = herramientas(P);                                           // herramientas en coordenadas de mundo
  const { Sd, Ln, D_, grupo } = W;
  const sideT = ([a, b, c]) => [-b, -a, c];
  const box = (x, y, w, d, z, h, st, bev) => W.box(YB - y - d, XB - x - w, d, w, z, h, st, bev);
  const at = (p) => W.at(tp(p));
  const lines = (pairs, st) => W.lines(pairs.map(([p, q]) => [tp(p), tp(q)]), st);
  const cyl = (x, y, r, z, h, st, n) => W.cyl(YB - y, XB - x, r, z, h, st, n);
  const bar = (a, b, w, h, side, st) => W.bar(tp(a), tp(b), w, h, sideT(side), st);
  const plano = (pts, z, o) => W.plano(pts.map(([x, y]) => [YB - y, XB - x]), z, o);
  const LAYER = { ground: -9e6, pit: -8e6, deep: -7e6, pad: -6e6, tw: 0, out: 5e6, top: 7e6 };
  const { parts, put, tAt } = piezas({ STEPS, START, LAYER, grupoDe, largo: L });
  const kd = (x, y, z = 0) => W.depth(tp([x, y, z]));
  const vid = { tone: "lo", className: "glass", crease: "none" }, osc = { tone: "lo", className: "dk", crease: "none" };
  const hormigon = { tone: "mid", crease: "lo" }, ladrillo = { tone: "mid", className: "g3", crease: "lo" };
  const durOf = (st) => STEPS[st][2];
  const enPaso = (st, fr) => tAt(st) + fr * durOf(st) * 0.78;
  const B = ([x, y, w, d], z, h, st) => box(x, y, w, d, z, h, st);
  const kt = (n, sub, x, y, z = 0) => n * 1e4 + sub * 1e3 + kd(x, y, z);   // orden de pintado de la torre
  const cara = (pts, { tono = 1, clase = "", borde = "lo" } = {}) => {
    const d = k.pathOf(pts.map(at), true);
    return `<g class="iso-solid${clase ? " " + clase : ""}"><path class="iso-fill" d="${d}"/>${tono === "top" ? `<path class="iso-top" d="${d}"/>` : `<path class="iso-shade" data-shade="${tono}" d="${d}"/>`}${borde ? `<path class="iso-line iso-edge" data-tone="${borde}" d="${d}"/>` : ""}</g>`;
  };

  // ---- base (en coordenadas de mundo): placa con regla, calles, veredas, lotes vecinos y pedestal del corte ----
  const Z0 = -1.3;                                                     // fondo de la excavación = cara de la placa
  const kw = (x, y, z = 0) => W.depth([x, y, z]);
  const WB = ([x, y, w, d], z, h, st) => W.box(x, y, w, d, z, h, st);
  const base = [];
  base.push(`<path class="iso-halo" d="${k.haloOf(LOT, -5.2, 2.4, P)}"/>`);
  for (const [x, y] of k.corners(LOT, 5).sort((a, b) => kw(...a) - kw(...b))) base.push(Sd(k.cylinder(x, y, 2.4, -5.4, 1.4, P, 24), { tone: "lo" }));
  base.push(Sd(k.slabOf(LOT, -4.0, 4.0 + Z0, P, 8, 0.5), { tone: "mid" }));
  // tierra alrededor del lote (de −1,30 a 0): vecinos, veredas y calles
  const terr = [[-9.5, -6, XE + 9.5, 6], [YB, 0, XE - YB, XB + 3], [-9.5, XB + 3, XE + 9.5, 14.1], [-9.5, 0, 9.5, XB + 3]];
  terr.sort((a, b) => kw(a[0] + a[2] / 2, a[1] + a[3] / 2) - kw(b[0] + b[2] / 2, b[1] + b[3] / 2)).forEach((r) => base.push(WB(r, Z0, -Z0, { tone: "lo", className: "g2", crease: "none" })));
  base.push(WB([0, XB, YB, 3], Z0, -Z0, { tone: "lo", className: "g2", crease: "none" }));
  // calzadas con líneas de carril: la del frente (X < −3) y la lateral (Y > XB + 3)
  base.push(W.plano(rect(-9.5, -6, -3, XB + 9.5), 0.01, { clase: "g3", borde: "lo" }), W.plano(rect(-3, XB + 3, OX - 4, XB + 9.5), 0.01, { clase: "g3", borde: "lo" }));
  base.push(W.lines([[[-6.25, -6, 0.02], [-6.25, XB + 9.5, 0.02]], [[-3, XB + 6.25, 0.02], [OX - 4, XB + 6.25, 0.02]]], { tone: "faint", dashed: true }));
  // lotes vecinos (planos, sin volumen: sin dato)
  base.push(W.plano(rect(YB + 0.1, 0.1, OX - 1.5, XB + 2.9), 0.02, { tono: 2, borde: "lo" }), W.plano(rect(-2.9, -5.9, XE - 0.1, -0.1), 0.02, { tono: 2, borde: "lo" }));
  { const t = k.topTicks(-8, XE - 2, 1, 5, -6 + 1.4, 0.03, [0.6, 1.3], P);
    base.push(W.box(-8.6, -4.6, XE - 2 + 8.6 + 0.6, 1.3, 0, 0.03, { tone: "lo", crease: "none" }), W.lines([[[-8.6, -4.6 + 0.6, 0.031], [XE - 1.4, -4.6 + 0.6, 0.031]]], { tone: "faint" }));
    base.push(Ln(t.minor, { tone: "lo" }), Ln(t.major, { tone: "mid" })); }
  base.push(D_(k.corners(LOT, 1.6).map(([x, y]) => W.at([x, y, 0])), { size: 0.8 }));
  // pedestal del corte, con rótulo sobre el borde del lado de la calle lateral
  { const a = C(-3.0, -1.2, 0), b = C(XB + 1.0, YB + 3.2, 0);
    const px0 = Math.min(a[0], b[0]), px1 = Math.max(a[0], b[0]), py0 = Math.min(a[1], b[1]), py1 = Math.max(a[1], b[1]);
    base.push(W.box(px0, py0, px1 - px0, py1 - py0, 0.02, ZP - 0.02, { tone: "lo", crease: "lo" })
      + k.faceTextSvg(k.topMatrix([px0 + 3.5, py1 - 1.2], ZP + 0.02, P, "x"), "PLANTA TIPO EN CORTE · PISOS 2 A 8", { size: 1.15, tone: "mid" })
      + k.faceTextSvg(k.topMatrix([px0 + 3.5, py1 - 2.7], ZP + 0.02, P, "x"), "AMPLIADA 1,6 VECES", { size: 0.9, tone: "lo" })); }

  // ======================= TERRENO Y FUNDACIONES =======================
  // ---- 0 Obrador y cerco (se retiran en la limpieza) ----
  {
    const st = S["Obrador y cerco"], fin = enPaso(S["Limpieza y entrega"], 0.4);
    const pan = (a, b) => { const o = []; const n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2.5));
      for (let i = 0; i < n; i++) { const p = [a[0] + ((b[0] - a[0]) * i) / n, a[1] + ((b[1] - a[1]) * i) / n], q = [a[0] + ((b[0] - a[0]) * (i + 1)) / n, a[1] + ((b[1] - a[1]) * (i + 1)) / n];
        o.push(cara([[p[0], p[1], 0], [q[0], q[1], 0], [q[0], q[1], 2.2], [p[0], p[1], 2.2]], { tono: "top", clase: "dk", borde: "lo" })); } return o; };
    pan([-1.6, -0.2], [-1.6, YB + 1.6]).forEach((sv, i) => put("out", st, sv, { key: kd(-1.6, i * 2.5, 1), t0: enPaso(st, i / 12), t1: fin }));
    pan([-1.6, YB + 1.6], [XB + 0.2, YB + 1.6]).forEach((sv, i) => put("out", st, sv, { key: kd(i * 2.5, YB + 1.6, 1) + 0.5, t0: enPaso(st, 0.4 + i / 14), t1: fin }));
    put("out", st, box(16.0, 14.0, 2.4, 2.4, 0, 2.5, { tone: "hi", crease: "lo" }) + box(17.2, 16.38, 0.9, 0.04, 0, 2.0, osc) + box(16.25, 16.38, 0.7, 0.04, 1.1, 0.7, vid) + box(15.9, 13.9, 2.6, 2.6, 2.5, 0.12, { tone: "mid", crease: "none" }), { key: kd(17.2, 15.2, 1), t0: enPaso(st, 0.2), t1: fin });
    [0, 1.1, 2.2].forEach((dx, i) => put("out", st, box(19.0 + dx, 14.6, 1.0, 1.1, 0, 2.2, { tone: "mid", className: "g1", crease: "lo" }) + box(19.35 + dx, 15.71, 0.3, 0.03, 1.6, 0.3, osc), { key: kd(19.5 + dx, 15.2, 1), t0: enPaso(st, 0.5 + i * 0.1), t1: fin }));
    put("out", st, box(21.4, 15.2, 0.5, 0.35, 0, 1.4, { tone: "mid", className: "g3", crease: "lo" }) + box(21.47, 15.56, 0.36, 0.02, 0.7, 0.5, { tone: "hi", crease: "none" }), { key: kd(21.6, 15.4, 1), t0: enPaso(st, 0.8), t1: fin });
  }
  // ---- 1 Demolición: escombros (salen con el retiro de tierra) y volquete en la calle ----
  {
    const st = S["Demolición"], fuera = START[S["Retiro de tierra"]] + 0.4;
    [[3.5, 4.0, 2.4], [8.5, 9.0, 1.9], [11.5, 3.5, 1.6], [5.0, 10.2, 1.4]].forEach(([x, y, r], i) => put("pad", st, Sd(G.solidOf([[0, r], [0.4, r * 0.7], [0.8, r * 0.35], [1.0, 0.01]], G.frameAlong(tp([x, y, 0]), [0, 0, 1]), P), { tone: "lo", className: "g3" }), { key: 900 + kd(x, y, 0), t0: enPaso(st, 0.2 + i * 0.15), t1: fuera }));
    const vol = (x, y) => box(x, y, 3.4, 1.7, 0.05, 1.1, { tone: "mid", className: "g3", crease: "lo" }) + box(x + 0.1, y + 0.1, 3.2, 1.5, 1.15, 0.05, { tone: "lo", className: "g2", crease: "none" });
    put("out", st, vol(6.0, 17.0), { key: kd(7.7, 17.8, 0.5), t0: enPaso(st, 0.5), t1: enPaso(S["Limpieza y entrega"], 0.6) });
  }
  // ---- 2 Replanteo: estacas e hilos sobre los ejes de tabiques; marcas de pilotes ----
  {
    const st = S["Replanteo"], fuera = START[S["Retiro de tierra"]] + 0.2;
    const ejes = [0.2, 3.5, 7.0, 10.9, 14.8];
    const est = []; for (const x of ejes) est.push([x, -0.6]); for (const y of [0.3, 4.5, 9.2, 13.2]) est.push([-0.6, y]);
    est.sort((a, b) => kd(...a) - kd(...b)).forEach(([x, y]) => put("pad", st, box(x - 0.1, y - 0.1, 0.2, 0.2, 0, 1.0, { tone: "hi" }), { key: 2000 + kd(x, y, 0), t0: enPaso(st, 0.1), t1: fuera }));
    put("pad", st, lines(ejes.map((x) => [[x, -0.6, 0.9], [x, YB, 0.9]]).concat([0.3, 4.5, 9.2, 13.2].map((y) => [[-0.6, y, 0.9], [XB, y, 0.9]])), { tone: "lo", dashed: true }) + D_(ejes.map((x) => at([x, YB, 0.9])).concat([0.3, 4.5, 9.2, 13.2].map((y) => at([XB, y, 0.9]))), { size: 0.5 }), { key: 2100, t0: enPaso(st, 0.4), t1: fuera });
  }
  // ---- 3 Retiro de tierra: el suelo del lote (−1,30 a 0) sale en franjas ----
  {
    const st = S["Retiro de tierra"];
    for (let i = 0; i < 5; i++) { const x0 = i * 3.0, w = Math.min(3.0, XB - x0);
      put("pad", st, box(x0, 0, w, YB, Z0, -Z0, { tone: "lo", className: "g2", crease: "none" }) + lines(Array.from({ length: 6 }, (_, j) => [[x0 + 0.02, 1 + j * 2.2, 0.01], [x0 + w - 0.02, 1 + j * 2.2, 0.01]]), { tone: "faint" }), { key: 100 + i, t0: 0, t1: tAt(st, x0 + 1.5) }); }
  }
  // ---- 4–7 Pilotes y cabezales: un cabezal por tabique, 56 pilotes repartidos ----
  const CAB = TAB.filter(([, , w, d]) => Math.max(w, d) > 1.0).map(([x, y, w, d]) => [x - 0.35, y - 0.35, w + 0.7, d + 0.7]).map(([x, y, w, d]) => [Math.max(0.05, x), Math.max(0.05, y), Math.min(XB - 0.05, x + w) - Math.max(0.05, x), Math.min(YB - 0.05, y + d) - Math.max(0.05, y)]);
  const PIL = [];
  { const largos = CAB.map(([, , w, d]) => Math.max(w, d)), tot = largos.reduce((a, b) => a + b, 0);
    const nn = largos.map((l) => Math.max(2, Math.round((l / tot) * 56)));
    let dif = 56 - nn.reduce((a, b) => a + b, 0); for (let i = 0; dif !== 0; i = (i + 1) % nn.length) { if (dif > 0) { nn[i]++; dif--; } else if (nn[i] > 2) { nn[i]--; dif++; } }
    CAB.forEach(([x, y, w, d], i) => { const n = nn[i];
      for (let j = 0; j < n; j++) { const t = (j + 0.5) / n; PIL.push(w >= d ? [x + w * t, y + d / 2] : [x + w / 2, y + d * t]); } }); }
  {
    const sp = S["Perforación de pilotes"], sh = S["Hormigonado de pilotes"], sx = S["Excavación de cabezales"], sc = S["Cabezales y vigas de equilibrio"];
    const orden = [...PIL].sort((a, b) => a[0] - b[0]);
    orden.forEach(([x, y], i) => {
      const ky = kd(x, y, Z0);
      put("deep", sp, plano(k.circleRing(x, y, 0.27, 14), Z0 + 0.01, { clase: "dk", borde: "lo" }), { key: ky, t0: enPaso(sp, i / orden.length), t1: tAt(sh, x) + 0.3 });
      put("deep", sh, cyl(x, y, 0.25, Z0, 0.3, { tone: "hi", className: "g1" }, 14) + D_([at([x - 0.1, y, Z0 + 0.3]), at([x + 0.1, y, Z0 + 0.3]), at([x, y - 0.1, Z0 + 0.3]), at([x, y + 0.1, Z0 + 0.3])], { size: 0.3, tone: "lo" }), { key: ky + 0.01, t0: tAt(sh, x) });
    });
    CAB.forEach(([x, y, w, d], i) => {
      const cx = x + w / 2, cy = y + d / 2;
      put("deep", sx, plano(rect(x, y, x + w, y + d), Z0 + 0.005, { tono: 3, borde: "lo" }), { key: kd(cx, cy, Z0) - 50, t0: enPaso(sx, i / CAB.length), t1: enPaso(sc, i / CAB.length) + 0.2 });
      put("deep", sc, box(x, y, w, d, Z0, 0.7, { tone: "hi", className: "g1", crease: "lo" }), { key: kd(cx, cy, Z0 + 0.4) + 0.5, t0: enPaso(sc, i / CAB.length) });
    });
    // vigas de equilibrio: cabezales de medianera atados hacia adentro
    const ve = [[[14.2, 9.0], [10.0, 9.0]], [[7.4, 0.6], [7.4, 3.6]], [[1.2, 0.6], [1.2, 3.6]]];
    ve.forEach(([a, b], i) => put("deep", sc, bar([a[0], a[1], Z0 + 0.25], [b[0], b[1], Z0 + 0.25], 0.3, 0.5, [0, 0, 1], { tone: "mid", className: "g1" }), { key: kd((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, Z0) + 0.3, t0: enPaso(sc, 0.8 + i * 0.05) }));
  }
  // ---- 8 Relleno, nivelación y contrapiso sobre terreno (deja la PB a 0,00) ----
  {
    const st = S["Relleno y nivelación"];
    for (let i = 0; i < 5; i++) { const x0 = i * 3.0, w = Math.min(3.0, XB - x0);
      put("pad", st, box(x0, 0, w, YB, Z0, -Z0 - 0.2, { tone: "lo", className: "g2", crease: "none" }), { key: 200 + i, t0: tAt(st, x0) });
      put("pad", st, box(x0, 0, w, YB, -0.2, 0.2, { tone: "mid", className: "g1", crease: "none" }) + lines(Array.from({ length: 4 }, (_, j) => [[x0 + 0.02, 1.5 + j * 3.4, 0.005], [x0 + w - 0.02, 1.5 + j * 3.4, 0.005]]), { tone: "faint" }), { key: 220 + i, t0: tAt(st, x0) + 0.8 }); }
  }

  // ======================= TORRE =======================
  // ---- 9–12 Estructura: tabiques de cada planta y la losa de encima (con sus balcones) ----
  const losa = (n) => {                                                // losa en el nivel n (1..11): planta con el patio de aire y luz abierto
    const z = ZL(n) - TL, pat = [12.17, 2.57, 5.0];
    const pzs = [[0, 0, pat[0], YB], [pat[0], 0, XB - pat[0], pat[1]], [pat[0], pat[2], XB - pat[0], YB - pat[2]]];
    const o = pzs.map((r) => ({ svg: B(r, z, TL, hormigon), c: [r[0] + r[2] / 2, r[1] + r[3] / 2] }));
    const tp = tipoDe(n <= 10 ? n : 10);
    if (n <= 10) for (const r of BAL[tp]) o.push({ svg: B(r, z, TL, hormigon) + (r[1] >= YB - 0.01 ? lines([[[r[0] + 0.05, r[1] + r[3] + 0.005, z + 0.02], [r[0] + r[2] - 0.05, r[1] + r[3] + 0.005, z + 0.02]]], { tone: "hi" }) : ""), c: [r[0] + r[2] / 2, r[1] + r[3] / 2] });
    return o;
  };
  const tabiques = (n) => {
    const z = ZL(n), h = ZL(n + 1) - TL - z;
    return TAB.filter(([x, y, w, d]) => !(n === 0 && x + w / 2 < RX && y + d / 2 > RY)).map((r) => ({ svg: B(r, z, h, hormigon), c: [r[0] + r[2] / 2, r[1] + r[3] / 2] }));
  };
  const estructura = (st, niveles) => {
    niveles.forEach((n, i) => {
      const fr = i / niveles.length, fr2 = (i + 0.55) / niveles.length;
      tabiques(n).forEach(({ svg, c }) => put("tw", st, svg, { key: kt(n, 1, c[0], c[1], ZL(n) + 1), t0: enPaso(st, fr) }));
      losa(n + 1).forEach(({ svg, c }) => put("tw", st, svg, { key: kt(n + 1, 0, c[0], c[1], ZL(n + 1)), t0: enPaso(st, fr2) }));
    });
  };
  estructura(S["Hormigón sobre planta baja"], [0]);
  put("tw", S["Hormigón sobre planta baja"], cyl(0.55, YB - 0.55, 0.3, 0, ZL(1) - TL, { tone: "mid", crease: "lo" }, 20), { key: kt(0, 1, 0.55, YB - 0.55, 1.5), t0: enPaso(S["Hormigón sobre planta baja"], 0.3) });
  estructura(S["Losas de los pisos 1 a 4"], [1, 2, 3, 4]);
  estructura(S["Losas de los pisos 5 a 8"], [5, 6, 7, 8]);
  estructura(S["Pisos 9 y 10, azotea y sala de máquinas"], [9, 10]);
  // sala de máquinas sobre los ascensores y salida de la escalera, con su losa
  const SM = [7.8, 0, 10.92 - 7.8, 2.6], ESC = [10.92, 0, XB - 10.92, 2.6];
  {
    const st = S["Pisos 9 y 10, azotea y sala de máquinas"];
    put("tw", st, B(SM, ZAZ, 2.8, hormigon) + lines([1.0, 1.9].map((z) => [[SM[0], SM[1] + SM[3] + 0.005, ZAZ + z], [SM[0] + SM[2], SM[1] + SM[3] + 0.005, ZAZ + z]]), { tone: "faint" }), { key: kt(11, 2, SM[0] + SM[2] / 2, 1.3, ZAZ + 1), t0: enPaso(st, 0.85) });
    put("tw", st, B(ESC, ZAZ, 2.6, hormigon) + box(ESC[0] + 0.6, ESC[3] + 0.005, 0.9, 0.04, ZAZ, 2.05, osc), { key: kt(11, 2, ESC[0] + ESC[2] / 2, 1.3, ZAZ + 1), t0: enPaso(st, 0.88) });
    put("tw", st, box(SM[0] - 0.1, -0.1, XB - SM[0] + 0.1, 2.8, ZAZ + 2.8, 0.15, { tone: "hi", className: "g1", crease: "lo" }), { key: kt(12, 0, 11, 1.3, ZAZ + 3), t0: enPaso(st, 0.95) });
  }

  // ---- 13 Medianeras DM-27 (fondo y costado), con la del parapeto de azotea ----
  {
    const st = S["Medianeras"];
    for (let n = 0; n <= 11; n++) {
      const z = ZL(n), h = n === 11 ? 1.0 : ZL(n + 1) - TL - z, fr = n / 12;
      const jt = (a, b) => lines(Array.from({ length: Math.floor(h / 0.38) }, (_, j) => [[a[0], a[1], z + 0.38 * (j + 1)], [b[0], b[1], z + 0.38 * (j + 1)]]), { tone: "faint" });
      const x1 = n === 11 ? SM[0] : XB;
      put("tw", st, box(0, 0, x1, 0.27, z, h, ladrillo) + jt([0, 0.272], [x1, 0.272]), { key: kt(n, 0.5, XB / 2, 0.1, z), t0: enPaso(st, fr) });
      put("tw", st, box(XB - 0.27, n === 11 ? 2.6 : 0.27, 0.27, YB - (n === 11 ? 2.6 : 0.27), z, h, ladrillo) + jt([XB - 0.272, n === 11 ? 2.6 : 0.27], [XB - 0.272, YB]), { key: kt(n, 0.5, XB - 0.1, YB / 2, z), t0: enPaso(st, fr) + 0.1 });
    }
  }
  // ---- 14 Mampostería de fachada DM-20 con vanos; 21 aberturas; 22 material de frente ----
  const panelesFrente = (z, h, x0 = 0, x1 = XB) => {                  // tramos macizos y dinteles de la fachada del frente
    const o = []; let a = x0;
    for (const [p, q] of OPF) { if (q <= x0 || p >= x1) continue; if (p > a) o.push(["m", a, p]); o.push(["d", Math.max(p, x0), Math.min(q, x1)]); a = q; }
    if (a < x1) o.push(["m", a, x1]); return o;
  };
  const panelesLado = (z, h, y0 = 0.27, y1 = YB - 0.2) => {
    const o = []; let a = y0;
    for (const [p, q] of OPS) { if (q <= y0 || p >= y1) continue; if (p > a) o.push(["m", a, p]); o.push(["d", Math.max(p, y0), Math.min(q, y1)]); a = q; }
    if (a < y1) o.push(["m", a, y1]); return o;
  };
  const ZD = 2.1;
  {
    const sm = S["Mampostería de fachada"], sa = S["Aberturas de aluminio"], sf = S["Fachada"];
    for (let n = 1; n <= 10; n++) {
      const z = ZL(n), h = ZL(n + 1) - TL - z, fr = (n - 1) / 10;
      const jf = (x0, x1, za, zb) => lines(Array.from({ length: Math.max(0, Math.floor((zb - za) / 0.38 - 0.2)) }, (_, j) => [[x0, YB + 0.003, za + 0.38 * (j + 1)], [x1, YB + 0.003, za + 0.38 * (j + 1)]]), { tone: "faint" });
      const jl = (y0, y1, za, zb) => lines(Array.from({ length: Math.max(0, Math.floor((zb - za) / 0.38 - 0.2)) }, (_, j) => [[-0.003, y0, za + 0.38 * (j + 1)], [-0.003, y1, za + 0.38 * (j + 1)]]), { tone: "faint" });
      for (const [t, a, b] of panelesFrente(z, h)) {
        const za = t === "m" ? z : z + ZD, c = (a + b) / 2;
        put("tw", sm, box(a, YB - 0.2, b - a, 0.2, za, z + h - za, ladrillo) + jf(a, b, za, z + h), { key: kt(n, 3, c, YB, z + 1), t0: enPaso(sm, fr + (c / XB) * 0.08) });
        put("tw", sf, box(a, YB - 0.2, b - a, 0.22, za, z + h - za, { tone: "hi", className: "g1", crease: "lo" }), { key: kt(n, 3.5, c, YB, z + 1), t0: enPaso(sf, fr + (c / XB) * 0.08) });
        if (t === "d") {
          const m = [];
          for (const xm of [a + (b - a) / 3, a + (2 * (b - a)) / 3]) m.push(box(xm - 0.03, YB - 0.12, 0.06, 0.06, z, ZD, { tone: "lo", className: "g4", crease: "none" }));
          put("tw", sa, box(a + 0.02, YB - 0.12, b - a - 0.04, 0.04, z, ZD, vid) + m.join("") + box(a, YB - 0.14, b - a, 0.08, z + ZD - 0.06, 0.06, { tone: "lo", className: "g4", crease: "none" }), { key: kt(n, 2.8, c, YB, z + 1), t0: enPaso(sa, fr + (c / XB) * 0.08) });
        }
      }
      for (const [t, a, b] of panelesLado(z, h)) {
        const za = t === "m" ? z : z + ZD, c = (a + b) / 2;
        put("tw", sm, box(0, a, 0.2, b - a, za, z + h - za, ladrillo) + jl(a, b, za, z + h), { key: kt(n, 3, 0, c, z + 1), t0: enPaso(sm, fr + 0.05) });
        put("tw", sf, box(-0.02, a, 0.22, b - a, za, z + h - za, { tone: "hi", className: "g1", crease: "lo" }), { key: kt(n, 3.5, 0, c, z + 1), t0: enPaso(sf, fr + 0.05) });
        if (t === "d") {
          const m = []; for (const ym of [a + (b - a) / 3, a + (2 * (b - a)) / 3]) m.push(box(0.06, ym - 0.03, 0.06, 0.06, z, ZD, { tone: "lo", className: "g4", crease: "none" }));
          put("tw", sa, box(0.08, a + 0.02, 0.04, b - a - 0.04, z, ZD, vid) + m.join("") + box(0.06, a, 0.08, b - a, z + ZD - 0.06, 0.06, { tone: "lo", className: "g4", crease: "none" }), { key: kt(n, 2.8, 0, c, z + 1), t0: enPaso(sa, fr + 0.05) });
        }
      }
    }
  }
  // ---- 23 Balcones: barandas de vidrio con pasamanos ----
  {
    const st = S["Balcones y barandas"];
    for (let n = 1; n <= 10; n++) {
      const z = ZL(n), fr = (n - 1) / 10;
      for (const [x, y, w, d] of BAL[tipoDe(n)]) {
        const front = y >= YB - 0.01, o = [];
        if (front) {                                                    // baranda del frente y retornos
          o.push(box(x + 0.03, y + d - 0.06, w - 0.06, 0.03, z, 1.0, vid), box(x, y + d - 0.08, w, 0.07, z + 1.0, 0.05, { tone: "hi", crease: "none" }));
          for (let q = x + 0.05; q < x + w; q += 1.5) o.push(box(q, y + d - 0.09, 0.05, 0.05, z, 1.0, { tone: "lo", className: "g4", crease: "none" }));
          const ret = (xr) => box(xr, y + 0.03, 0.03, d - 0.09, z, 1.0, vid) + box(xr - 0.01, y, 0.05, d - 0.03, z + 1.0, 0.05, { tone: "hi", crease: "none" });
          o.push(ret(x + 0.01)); if (x + w < XB) o.push(ret(x + w - 0.04));
          o.push(box(x, y + d - 0.09, 0.06, 0.06, z, 1.05, { tone: "lo", className: "g4", crease: "none" }), box(x + w - 0.06, y + d - 0.09, 0.06, 0.06, z, 1.05, { tone: "lo", className: "g4", crease: "none" }));
        } else {
          o.push(box(x + 0.03, y + 0.03, 0.03, d - 0.06, z, 1.0, vid), box(x, y, 0.07, d, z + 1.0, 0.05, { tone: "hi", crease: "none" }));
          for (let q = y + 0.05; q < y + d; q += 1.5) o.push(box(x + 0.01, q, 0.05, 0.05, z, 1.0, { tone: "lo", className: "g4", crease: "none" }));
          const ret = (yr) => box(x + 0.03, yr, d === 0 ? 0 : 1.31, 0.03, z, 1.0, vid) + box(x, yr - 0.01, 1.37, 0.05, z + 1.0, 0.05, { tone: "hi", crease: "none" });
          if (y + d < YB - 0.01) o.push(ret(y + d - 0.04)); o.push(ret(y + 0.01));
        }
        put("tw", st, o.join(""), { key: kt(n, 5, x + w / 2, y + d, z + 0.5), t0: enPaso(st, fr) });
      }
    }
  }

  // ---- 31 Planta baja: muros, portones, hall en la esquina abierta ----
  {
    const st = S["Planta baja: hall y cocheras"], h = ZL(1) - TL, z = 0;
    const port = (o, dir, c, w = 2.85) => {                               // portón de 2,85 × 3,32 con tablillas
      const lam = [], z1 = 3.32;
      if (dir === "y") { for (let q = 0.3; q < z1; q += 0.3) lam.push([[c - w / 2 + 0.02, o + 0.005, q], [c + w / 2 - 0.02, o + 0.005, q]]); return box(c - w / 2, o - 0.06, w, 0.06, 0, z1, { tone: "mid", className: "g4", crease: "lo" }) + lines(lam, { tone: "lo" }); }
      for (let q = 0.3; q < z1; q += 0.3) lam.push([[o - 0.005, c - w / 2 + 0.02, q], [o - 0.005, c + w / 2 - 0.02, q]]); return box(o, c - w / 2, 0.06, w, 0, z1, { tone: "mid", className: "g4", crease: "lo" }) + lines(lam, { tone: "lo" });
    };
    const PF = [6.3, 9.45, 12.6], PL = [2.0, 5.2];
    // frente (y = YB) de RX a XB, con 3 portones
    let a = RX; const segF = [];
    for (const c of PF) { segF.push([a, c - 1.45]); a = c + 1.45; } segF.push([a, XB]);
    segF.forEach(([p, q], i) => put("tw", st, box(p, YB - 0.2, q - p, 0.22, z, h, { tone: "hi", className: "g1", crease: "lo" }), { key: kt(0, 3, (p + q) / 2, YB, 1.5), t0: enPaso(st, 0.1 + i * 0.05) }));
    PF.forEach((c, i) => put("tw", st, port(YB + 0.02, "y", c) + box(c - 1.45, YB - 0.2, 2.9, 0.22, 3.32, h - 3.32, { tone: "hi", className: "g1", crease: "lo" }), { key: kt(0, 3.2, c, YB, 1.5), t0: enPaso(st, 0.3 + i * 0.1) }));
    // lateral (x = 0) de 0,27 a RY, con 2 portones
    a = 0.27; const segL = [];
    for (const c of PL) { segL.push([a, c - 1.45]); a = c + 1.45; } segL.push([a, RY]);
    segL.forEach(([p, q], i) => put("tw", st, box(-0.02, p, 0.22, q - p, z, h, { tone: "hi", className: "g1", crease: "lo" }), { key: kt(0, 3, 0, (p + q) / 2, 1.5), t0: enPaso(st, 0.1 + i * 0.05) }));
    PL.forEach((c, i) => put("tw", st, port(-0.02, "x", c) + box(-0.02, c - 1.45, 0.22, 2.9, 3.32, h - 3.32, { tone: "hi", className: "g1", crease: "lo" }), { key: kt(0, 3.2, 0, c, 1.5), t0: enPaso(st, 0.6 + i * 0.1) }));
    // esquina abierta: muro de y = RY (cantero) y frente vidriado del hall en x = RX con la puerta de ingreso
    put("tw", st, box(0, RY - 0.2, RX, 0.2, z, h, { tone: "hi", className: "g1", crease: "lo" }) + box(0.3, RY, RX - 0.6, 0.6, 0, 0.45, { tone: "mid", crease: "lo" }) + box(0.35, RY + 0.05, RX - 0.7, 0.5, 0.45, 0.05, { tone: "lo", className: "g3", crease: "none" }), { key: kt(0, 3, RX / 2, RY, 1.5), t0: enPaso(st, 0.75) });
    put("tw", st, box(RX, RY, 0.2, YB - RY - 0.2, z, 0.4, { tone: "hi", className: "g1", crease: "lo" }) + box(RX - 0.02, RY + 0.1, 0.04, YB - RY - 0.4, 0.4, h - 0.6, vid) + box(RX - 0.04, RY, 0.08, YB - RY, h - 0.2, 0.2, { tone: "lo", className: "g4", crease: "none" })
      + box(RX - 0.05, 10.9, 0.06, 1.6, 0, 2.4, { tone: "lo", className: "g4", crease: "lo" }) + box(RX - 0.08, 11.65, 0.03, 0.06, 0.8, 0.9, { tone: "hi", crease: "none" }), { key: kt(0, 3, RX, (RY + YB) / 2, 1.5), t0: enPaso(st, 0.85) });
  }

  // ---- 29–30 Azotea: solado, barandas de vidrio, quincho con parrilla y pileta elevada ----
  {
    const sa = S["Azotea: aislación y solado"], sq = S["Amenities: quincho y pileta"], z = ZAZ;
    const zon = [[0, 2.6, XB - 0.27, YB - 2.6], [0, 0, SM[0], 2.6]];
    zon.forEach((r, i) => { const jt = []; for (let x = r[0] + 0.6; x < r[0] + r[2] - 0.05; x += 0.6) jt.push([[x, r[1] + 0.02, z + 0.07], [x, r[1] + r[3] - 0.02, z + 0.07]]);
      for (let y = r[1] + 0.6; y < r[1] + r[3] - 0.05; y += 0.6) jt.push([[r[0] + 0.02, y, z + 0.07], [r[0] + r[2] - 0.02, y, z + 0.07]]);
      put("tw", sa, B(r, z, 0.06, { tone: "mid", className: "g2", crease: "none" }) + B([r[0], r[1], r[2], r[3]], z + 0.06, 0.008, { tone: "hi", crease: "none" }) + lines(jt, { tone: "faint" }), { key: kt(11, 0.6, r[0] + r[2] / 2, r[1] + r[3] / 2, z), t0: enPaso(sa, 0.2 + i * 0.3) }); });
    // deck de madera
    const DK = [0.3, 6.9, 7.6, YB - 7.2];
    { const tb = []; for (let x = DK[0] + 0.15; x < DK[0] + DK[2]; x += 0.15) tb.push([[x, DK[1] + 0.02, z + 0.19], [x, DK[1] + DK[3] - 0.02, z + 0.19]]);
      put("tw", sq, B(DK, z + 0.07, 0.12, { tone: "mid", className: "g3", crease: "lo" }) + lines(tb, { tone: "lo" }), { key: kt(11, 1.5, DK[0] + DK[2] / 2, DK[1] + DK[3] / 2, z), t0: enPaso(sq, 0.1) }); }
    // pileta elevada sobre el deck, con escalones
    const PI = [0.8, 7.4, 5.0, 3.2], zp = z + 0.19;
    put("tw", sq, B(PI, zp, 0.9, { tone: "hi", className: "g1", crease: "lo" }) + B([PI[0] + 0.2, PI[1] + 0.2, PI[2] - 0.4, PI[3] - 0.4], zp + 0.9, 0.005, { tone: "lo", className: "acc", crease: "none" })
      + B([PI[0] + 0.4, PI[1] + PI[3], PI[2] - 0.8, 0.4], zp, 0.6, { tone: "mid", className: "g3", crease: "lo" }) + B([PI[0] + 0.4, PI[1] + PI[3] + 0.4, PI[2] - 0.8, 0.4], zp, 0.3, { tone: "mid", className: "g3", crease: "lo" }), { key: kt(11, 2, PI[0] + PI[2] / 2, PI[1] + PI[3], zp), t0: enPaso(sq, 0.35) });
    // quincho: cubierta metálica de 6 × 6 m sobre 4 columnas, con parrilla y mesada
    const Q = [0.6, 0.6, 6.0, 6.0], zq = z + 2.6;
    const cols = [[Q[0] + 0.1, Q[1] + 0.1], [Q[0] + Q[2] - 0.25, Q[1] + 0.1], [Q[0] + 0.1, Q[1] + Q[3] - 0.25], [Q[0] + Q[2] - 0.25, Q[1] + Q[3] - 0.25]];
    cols.forEach(([x, y]) => put("tw", sq, box(x, y, 0.15, 0.15, z + 0.06, zq - z - 0.06, { tone: "lo", className: "g4", crease: "none" }), { key: kt(11, 2, x, y, z + 1), t0: enPaso(sq, 0.5) }));
    put("tw", sq, box(Q[0] + 0.3, Q[1] + 0.3, 2.2, 0.8, z + 0.06, 0.9, { tone: "mid", className: "g3", crease: "lo" }) + box(Q[0] + 2.7, Q[1] + 0.3, 1.4, 0.8, z + 0.06, 1.9, { tone: "lo", className: "dk", crease: "lo" }) + box(Q[0] + 2.85, Q[1] + 1.1, 1.1, 0.02, z + 0.8, 0.6, { tone: "hi", lit: true, crease: "none" }), { key: kt(11, 1.8, Q[0] + 2, Q[1] + 0.7, z + 0.5), t0: enPaso(sq, 0.6) });
    put("tw", sq, box(Q[0] + 1.6, Q[1] + 2.4, 2.6, 1.0, z + 0.74, 0.05, { tone: "hi", className: "g3", crease: "lo" }) + box(Q[0] + 2.8, Q[1] + 2.8, 0.2, 0.2, z + 0.06, 0.68, { tone: "mid", crease: "none" }), { key: kt(11, 1.9, Q[0] + 2.9, Q[1] + 2.9, z + 0.5), t0: enPaso(sq, 0.7) });
    { const rib = []; for (let x = Q[0] + 0.3; x < Q[0] + Q[2] - 0.1; x += 0.3) rib.push([[x, Q[1] + 0.02, zq + 0.13], [x, Q[1] + Q[3] - 0.02, zq + 0.13]]);
      put("tw", sq, B(Q, zq, 0.12, { tone: "mid", className: "g4", crease: "lo" }) + B([Q[0] + 0.02, Q[1] + 0.02, Q[2] - 0.04, Q[3] - 0.04], zq + 0.12, 0.01, { tone: "hi", crease: "none" }) + lines(rib, { tone: "lo" }), { key: kt(11, 4, Q[0] + Q[2] / 2, Q[1] + Q[3] / 2, zq), t0: enPaso(sq, 0.8) }); }
    // barandas de vidrio de la terraza en los dos frentes
    put("tw", sq, box(0.02, YB - 0.08, XB - 0.3, 0.04, z + 0.07, 1.0, vid) + box(0, YB - 0.1, XB - 0.27, 0.07, z + 1.07, 0.05, { tone: "hi", crease: "none" }), { key: kt(11, 5, XB / 2, YB, z + 0.5), t0: enPaso(sq, 0.9) });
    put("tw", sq, box(0.04, 0.02, 0.04, YB - 0.1, z + 0.07, 1.0, vid) + box(0.02, 0, 0.07, YB - 0.08, z + 1.07, 0.05, { tone: "hi", crease: "none" }), { key: kt(11, 5, 0, YB / 2, z + 0.5), t0: enPaso(sq, 0.9) });
  }

  // ---- 32 Veredas de baldosa granítica y cordones ----
  {
    const st = S["Veredas"], zv = 0.02;
    const jf = []; for (let x = -2.6; x < XB + 6; x += 0.4) jf.push([[x, YB, zv + 0.01], [x, YB + 3, zv + 0.01]]);
    const jl = []; for (let y = 0.4; y < YB - 0.1; y += 0.4) jl.push([[-3, y, zv + 0.01], [0, y, zv + 0.01]]);
    put("ground", st, plano(rect(-3, YB, XB + 6, YB + 3), zv, { clase: "g1", borde: "lo" }) + lines(jf, { tone: "faint" }), { key: 10 });
    put("ground", st, plano(rect(-3, 0, 0, YB), zv, { clase: "g1", borde: "lo" }) + lines(jl, { tone: "faint" }), { key: 11 });
    put("ground", st, box(-3.15, -0.2, 0.15, YB + 3.35, -0.05, 0.2, { tone: "hi", className: "g1", crease: "none" }) + box(-3.15, YB + 3, XB + 9.15, 0.15, -0.05, 0.2, { tone: "hi", className: "g1", crease: "none" }), { key: 12 });
  }

  // ======================= PLANTA TIPO EN CORTE =======================
  {
    const HC = 1.0;
    const kc = (x, y, z = 0) => W.depth(C(x, y, z));
    const CB = ([x, y, w, d], z0, z1, st) => { const a = C(x, y, z0), b = C(x + w, y + d, z0); return W.box(Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1]), a[2], (z1 - z0) * f, st); };
    const CL = (pairs, st) => W.lines(pairs.map(([p, q]) => [C(...p), C(...q)]), st);
    const CP = (pts, z, o) => W.plano(pts.map(([x, y]) => C(x, y, z)), C(0, 0, z)[2], o);
    const cuando = (paso, fr = 0) => enPaso(S[paso], fr);
    // las instalaciones, las terminaciones y los ascensores solo se dibujan en esta planta: van con su capa, para que se puedan sacar
    const capaDet = (paso) => { const g = grupoDe(S[paso]); return g === "instalaciones" || g === "terminaciones" || g === "ascensores" ? g : "corte"; };
    const det = (paso, key, svg, fr = 0) => put("top", S[paso], svg, { key, t0: cuando(paso, fr), g: capaDet(paso) });
    // trozos de un rectángulo para ordenar por profundidad
    const trozos = ([x, y, w, d], L0 = 1.6) => { const o = []; if (w >= d) { const n = Math.max(1, Math.ceil(w / L0)); for (let i = 0; i < n; i++) o.push([x + (w * i) / n, y, w / n, d]); } else { const n = Math.max(1, Math.ceil(d / L0)); for (let i = 0; i < n; i++) o.push([x, y + (d * i) / n, w, d / n]); } return o; };
    const muro = (paso, r, z1, st, fr, dz = 0) => trozos(r).forEach((q) => det(paso, 2000 + kc(q[0] + q[2] / 2, q[1] + q[3] / 2, 0.7) + dz, CB(q, 0, z1, st), fr));
    // losa (con el patio abierto) y sus balcones; capas visibles en el canto: losa, contrapiso, piso
    { const pat = [12.17, 2.57, 5.0];
      const pzs = [[0, 0, pat[0], YB], [pat[0], 0, XB - pat[0], pat[1]], [pat[0], pat[2], XB - pat[0], YB - pat[2]]];
      pzs.forEach((r, i) => det("Hormigón sobre planta baja", 100 + i, CB(r, -TL, 0, hormigon), 0.2));
      BAL.tipo.forEach((r, i) => det("Hormigón sobre planta baja", 104 + i, CB(r, -TL, 0, hormigon) + (r[1] >= YB - 0.01 ? CL([[[r[0] + 0.05, r[1] + r[3] + 0.003, -0.06], [r[0] + r[2] - 0.05, r[1] + r[3] + 0.003, -0.06]]], { tone: "hi" }) : ""), 0.4));
      // contrapiso de 7 cm con carpeta y membrana en balcones
      pzs.forEach((r, i) => det("Contrapisos y carpetas", 300 + i, CB(r, 0, 0.07, { tone: "lo", className: "g2", crease: "none" }), 0.2 + i * 0.1));
      BAL.tipo.forEach((r, i) => det("Contrapisos y carpetas", 304 + i, CB(r, 0, 0.05, { tone: "lo", className: "dk", crease: "none" }), 0.6));
    }
    // escalera (dos tramos con descanso), en el núcleo
    { const e0 = X(405), e1 = X(235), eA = [Y(80), Y(180)], eB = [Y(200), Y(318)];
      const tramo = (ya, yb, sube) => { const o = []; const n = 7; for (let i = 0; i < n; i++) { const x = e0 + ((e1 - e0) * i) / n, zz = sube ? (HC * (i + 1)) / n : HC - (HC * i) / n; o.push(CB([x, ya, (e1 - e0) / n + 0.01, yb - ya], 0, Math.min(HC, zz), { tone: "hi", className: "g1", crease: "lo" })); } return o.join(""); };
      det("Hormigón sobre planta baja", 1500, CB([e1, Y(80), X(85) - e1, Y(318) - Y(80)], 0, 0.7, { tone: "hi", className: "g1", crease: "lo" }) + tramo(eA[0], eA[1], false) + tramo(eB[0], eB[1], true), 0.5); }
    // tabiques de hormigón cortados
    TAB.forEach((r) => muro("Hormigón sobre planta baja", r, HC, { tone: "mid", crease: "lo" }, 0.1));
    // medianeras DM-27
    muro("Medianeras", [0, 0, XB, 0.27], HC, ladrillo, 0.2);
    muro("Medianeras", [XB - 0.27, 0.27, 0.27, YB - 0.27], HC, ladrillo, 0.5);
    // fachada DM-20 con vanos (corte a 1,00: los vanos de puerta-ventana quedan abiertos), aberturas con DVH
    for (const [t, a, b] of panelesFrente(0, 2.8)) {
      if (t === "m") muro("Mampostería de fachada", [a, YB - 0.2, b - a, 0.2], HC, ladrillo, 0.2 + (a / XB) * 0.5);
      else { const c = (a + b) / 2;
        det("Aberturas de aluminio", 2000 + kc(c, YB - 0.1, 0.7), CB([a + 0.02, YB - 0.12, b - a - 0.04, 0.04], 0, HC, vid) + CB([a, YB - 0.14, 0.06, 0.08], 0, HC, { tone: "lo", className: "g4", crease: "none" }) + CB([b - 0.06, YB - 0.14, 0.06, 0.08], 0, HC, { tone: "lo", className: "g4", crease: "none" }) + CB([c - 0.03, YB - 0.14, 0.06, 0.08], 0, HC, { tone: "lo", className: "g4", crease: "none" }), 0.2 + (a / XB) * 0.6); }
    }
    for (const [t, a, b] of panelesLado(0, 2.8)) {
      if (t === "m") muro("Mampostería de fachada", [0, a, 0.2, b - a], HC, ladrillo, 0.5);
      else { const c = (a + b) / 2;
        det("Aberturas de aluminio", 2000 + kc(0.1, c, 0.7), CB([0.08, a + 0.02, 0.04, b - a - 0.04], 0, HC, vid) + CB([0.06, a, 0.08, 0.06], 0, HC, { tone: "lo", className: "g4", crease: "none" }) + CB([0.06, b - 0.06, 0.08, 0.06], 0, HC, { tone: "lo", className: "g4", crease: "none" }) + CB([0.06, c - 0.03, 0.08, 0.06], 0, HC, { tone: "lo", className: "g4", crease: "none" }), 0.7); }
    }
    // mampostería interior y su revoque y pintura (capas que se superponen)
    WI.forEach((r, i) => muro("Mampostería interior", r, HC, { tone: "mid", className: "g2", crease: "lo" }, (i / WI.length) * 0.9));
    const rev = (r, e) => [r[0] - e, r[1] - e, r[2] + 2 * e, r[3] + 2 * e];
    { const env = [[0, 0, XB, 0.27], [XB - 0.27, 0.27, 0.27, YB - 0.27]];
      for (const [t, a, b] of panelesFrente(0, 2.8)) if (t === "m") env.push([a, YB - 0.2, b - a, 0.2]);
      for (const [t, a, b] of panelesLado(0, 2.8)) if (t === "m") env.push([0, a, 0.2, b - a]);
      env.forEach((r, i) => trozos(rev(r, 0.012)).forEach((q) => det("Revoques", 2000 + kc(q[0] + q[2] / 2, q[1] + q[3] / 2, 0.7) + 0.2, CB(q, 0, HC + 0.005, { tone: "hi", className: "g1", crease: "lo" }), (i / env.length) * 0.9))); }
    WI.forEach((r, i) => trozos(rev(r, 0.012)).forEach((q) => det("Revoques", 2000 + kc(q[0] + q[2] / 2, q[1] + q[3] / 2, 0.7) + 0.2, CB(q, 0, HC + 0.005, { tone: "hi", className: "g1", crease: "lo" }), (i / WI.length) * 0.9)));
    WI.forEach((r, i) => trozos(rev(r, 0.02)).forEach((q) => det("Pintura", 2000 + kc(q[0] + q[2] / 2, q[1] + q[3] / 2, 0.7) + 0.3, CB(q, 0, HC + 0.01, { tone: "hi", crease: "lo" }), (i / WI.length) * 0.9)));
    // ambientes: pisos vinílicos (secos) y porcelanato (húmedos)
    const SECO = [[940, 60, 1780, 385], [1252, 400, 1355, 555], [1367, 400, 1780, 700], [107, 625, 570, 1565], [582, 1017, 908, 1115], [477, 1127, 815, 1565], [827, 1127, 1140, 1565],
      [800, 570, 1240, 1005], [912, 548, 1355, 700], [1240, 720, 1800, 1068], [1247, 1080, 1470, 1170], [1155, 1182, 1470, 1565], [1482, 1080, 1815, 1565]].map((r) => RP(...r));
    const HUM = [[940, 400, 1240, 555], [582, 548, 775, 700], [582, 712, 735, 1005], [748, 712, 900, 1005], [920, 1020, 1235, 1170], [447, 280, 918, 535]].map((r) => RP(...r));
    SECO.forEach(([x, y, w, d], i) => { const tb = []; for (let q = x + 0.2; q < x + w - 0.05; q += 0.2) tb.push([[q, y + 0.02, 0.085], [q, y + d - 0.02, 0.085]]);
      det("Pisos y revestimientos", 400 + i, CP(rect(x, y, x + w, y + d), 0.08, { clase: "g1", borde: "lo" }) + CL(tb, { tone: "faint" }), (i / SECO.length) * 0.8); });
    HUM.forEach(([x, y, w, d], i) => { const tg = []; for (let q = x + 0.6; q < x + w - 0.05; q += 0.6) tg.push([[q, y + 0.02, 0.085], [q, y + d - 0.02, 0.085]]); for (let q = y + 0.6; q < y + d - 0.05; q += 0.6) tg.push([[x + 0.02, q, 0.085], [x + w - 0.02, q, 0.085]]);
      det("Pisos y revestimientos", 450 + i, CP(rect(x, y, x + w, y + d), 0.081, { tono: "top", borde: "lo" }) + CL(tg, { tone: "lo" }), 0.3 + (i / HUM.length) * 0.6); });
    BAL.tipo.forEach(([x, y, w, d], i) => { const tg = []; for (let q = x + 0.6; q < x + w - 0.05; q += 0.6) tg.push([[q, y + 0.02, 0.065], [q, y + d - 0.02, 0.065]]);
      det("Pisos y revestimientos", 470 + i, CP(rect(x, y, x + w, y + d), 0.06, { tono: "top", borde: "lo" }) + CL(tg, { tone: "lo" }), 0.9); });
    // instalaciones: montantes en los plenos, cañerías sobre la losa (quedan bajo el contrapiso), gabinete de gas, tableros
    { const mont = [[X(890), Y(980)], [X(700), Y(985)], [X(960), Y(410)], [X(760), Y(560)], [X(1225), Y(1035)]];
      mont.forEach(([x, y], i) => det("Instalación sanitaria", 2000 + kc(x, y, 0.7), W.cyl(...C(x, y, 0).slice(0, 2), 0.06 * f, C(0, 0, 0)[2], HC * f, { tone: "hi", className: "g1" }, 12) + W.cyl(...C(x + 0.15, y, 0).slice(0, 2), 0.05 * f, C(0, 0, 0)[2], HC * f, { tone: "mid", className: "g3" }, 12), 0.1 + i * 0.12));
      const cn = [[[X(890), Y(980), 0.03], [X(1100), Y(1060), 0.03]], [[X(890), Y(980), 0.03], [X(960), Y(800), 0.03]], [[X(700), Y(985), 0.03], [X(620), Y(860), 0.03]], [[X(700), Y(985), 0.03], [X(300), Y(680), 0.03]], [[X(960), Y(410), 0.03], [X(1100), Y(500), 0.03]], [[X(960), Y(410), 0.03], [X(980), Y(180), 0.03]], [[X(760), Y(560), 0.03], [X(660), Y(600), 0.03]], [[X(1225), Y(1035), 0.03], [X(1150), Y(870), 0.03]]];
      det("Instalación sanitaria", 150, cn.map(([p, q]) => W.bar(C(...p), C(...q), 0.05 * f, 0.05 * f, [0, 0, 1], { tone: "hi", className: "g1" })).join(""), 0.5);
      det("Gas y calefacción", 2000 + kc(X(437), Y(400), 0.7), CB([X(460), Y(372), X(415) - X(460), 0.4], 0, HC, { tone: "hi", crease: "lo" }) + CB([X(458), Y(372) + 0.4, X(417) - X(458), 0.02], 0.3, 1.2, { tone: "lo", className: "g3", crease: "none" }), 0.2);
      const gas = [[[X(437), Y(410), 0.04], [X(437), Y(520), 0.04]], [[X(437), Y(520), 0.04], [X(160), Y(520), 0.04]], [[X(437), Y(520), 0.04], [X(1000), Y(520), 0.04]], [[X(1000), Y(520), 0.04], [X(980), Y(250), 0.04]], [[X(1000), Y(520), 0.04], [X(950), Y(860), 0.04]]];
      det("Gas y calefacción", 151, gas.map(([p, q]) => W.bar(C(...p), C(...q), 0.04 * f, 0.04 * f, [0, 0, 1], { tone: "lo", className: "acc" })).join(""), 0.5);
      const ele = [[[X(1500), Y(380), 0.02], [X(1500), Y(700), 0.02]], [[X(400), Y(1110), 0.02], [X(700), Y(1300), 0.02]], [[X(1300), Y(1080), 0.02], [X(1600), Y(1300), 0.02]], [[X(1300), Y(1080), 0.02], [X(1300), Y(1300), 0.02]]];
      det("Instalación eléctrica", 152, ele.map(([p, q]) => W.bar(C(...p), C(...q), 0.025 * f, 0.025 * f, [0, 0, 1], { tone: "mid", className: "g4" })).join(""), 0.3);
      [[X(1380), Y(560)], [X(480), Y(1110)], [X(1260), Y(1060)]].forEach(([x, y], i) => det("Instalación eléctrica", 2000 + kc(x, y, 0.8) + 0.5, CB([x - 0.2, y - 0.03, 0.4, 0.06], 0.9, 1.35, { tone: "hi", crease: "lo" }), 0.5 + i * 0.1));
    }
    // ascensores: cabinas en los pasadizos, puertas de acero
    [[600, 105, 728, 265], [790, 105, 915, 265]].forEach((r, i) => { const [x, y, w, d] = RP(...r);
      det("Ascensores", 2000 + kc(x + w / 2, y + d / 2, 0.7), CB([x + 0.06, y + 0.06, w - 0.12, d - 0.12], 0, HC, { tone: "hi", className: "g1", crease: "lo" }) + CB([x + 0.2, y + d - 0.04, w - 0.4, 0.04], 0, HC, { tone: "hi", crease: "lo" }) + CL([[[x + w / 2, y + d + 0.001, 0.02], [x + w / 2, y + d + 0.001, HC - 0.02]]], { tone: "lo" }), 0.2 + i * 0.3); });
    // muebles: placares, cocinas, artefactos y equipamiento (ilustrativo, del brochure)
    const MU = [];
    const mesada = (r) => { const [x, y, w, d] = RP(...r); return CB([x, y, w, d], 0.08, 0.9, { tone: "hi", className: "g1", crease: "lo" }) + CB([x - 0.02, y - 0.02, w + 0.04, d + 0.04], 0.9, 0.94, { tone: "lo", className: "g3", crease: "none" }); };
    const placar = (r) => { const [x, y, w, d] = RP(...r); return CB([x, y, w, d], 0.08, HC, { tone: "mid", className: "g2", crease: "lo" }); };
    const cama = (r) => { const [x, y, w, d] = RP(...r); const lado = w > d; return CB([x, y, w, d], 0.08, 0.5, { tone: "hi", crease: "lo" }) + (lado ? CB([x + w - 0.5, y + 0.1, 0.4, d - 0.2], 0.5, 0.62, { tone: "hi", className: "g1", crease: "lo" }) : CB([x + 0.1, y, w - 0.2, 0.4], 0.5, 0.62, { tone: "hi", className: "g1", crease: "lo" })); };
    const sofa = (r) => { const [x, y, w, d] = RP(...r); return CB([x, y, w, d], 0.08, 0.45, { tone: "mid", className: "g3", crease: "lo" }); };
    const mesa = (r) => { const [x, y, w, d] = RP(...r); return CB([x + w / 2 - 0.1, y + d / 2 - 0.1, 0.2, 0.2], 0.08, 0.72, { tone: "mid", crease: "none" }) + CB([x, y, w, d], 0.72, 0.76, { tone: "hi", crease: "lo" }); };
    const art = (r) => { const [x, y, w, d] = RP(...r); return CB([x + 0.05, y + 0.05, w - 0.1, d - 0.1], 0.08, 0.42, { tone: "hi", crease: "lo" }); };
    [[1365, 490, 1435, 695], [478, 1130, 720, 1190], [930, 1195, 1135, 1245], [1160, 1195, 1365, 1245], [1590, 1085, 1785, 1145]].forEach((r) => MU.push(["Carpintería de madera", r, placar(r)]));
    [[945, 70, 1020, 280], [1125, 150, 1195, 295], [115, 640, 440, 700], [345, 835, 455, 915], [920, 712, 985, 1000], [1125, 712, 1195, 915]].forEach((r) => MU.push(["Cocinas y baños", r, mesada(r)]));
    [[1050, 490, 1090, 550], [1105, 490, 1145, 550], [1165, 505, 1230, 550], [585, 560, 640, 605], [665, 555, 705, 620], [585, 820, 650, 860], [585, 875, 650, 915], [590, 935, 630, 1000],
      [760, 830, 810, 870], [760, 885, 810, 925], [760, 750, 810, 790], [1045, 1025, 1085, 1085], [1100, 1025, 1140, 1085], [1165, 1030, 1225, 1075]].forEach((r) => MU.push(["Cocinas y baños", r, art(r)]));
    [[1530, 475, 1690, 690], [490, 1300, 700, 1455], [910, 1330, 1125, 1485], [1170, 1330, 1385, 1485], [1580, 1285, 1790, 1440]].forEach((r) => MU.push(["Limpieza y entrega", r, cama(r)]));
    [[1530, 75, 1715, 135], [145, 1320, 210, 1500], [1565, 1000, 1750, 1060]].forEach((r) => MU.push(["Limpieza y entrega", r, sofa(r)]));
    [[1350, 140, 1430, 295], [195, 1080, 360, 1160], [1380, 820, 1455, 975]].forEach((r) => MU.push(["Limpieza y entrega", r, mesa(r)]));
    MU.forEach(([paso, r, svg], i) => { const [x, y, w, d] = RP(...r); det(paso, 2000 + kc(x + w / 2, y + d / 2, 0.4) - 0.1, svg, (i % 6) / 7); });
    // barandas de los balcones (vidrio con pasamanos)
    BAL.tipo.forEach(([x, y, w, d]) => { const front = y >= YB - 0.01;
      const g = front ? CB([x + 0.03, y + d - 0.06, w - 0.06, 0.03], 0.06, 1.0, vid) + CB([x, y + d - 0.08, w, 0.07], 1.0, 1.05, { tone: "hi", crease: "none" }) : CB([x + 0.03, y + 0.03, 0.03, d - 0.06], 0.06, 1.0, vid) + CB([x, y, 0.07, d], 1.0, 1.05, { tone: "hi", crease: "none" });
      det("Balcones y barandas", 2000 + kc(front ? x + w / 2 : x, front ? y + d : y + d / 2, 0.5) + 0.8, g, front ? 0.3 : 0.7); });
  }

  // ---- vehículos de obra ----
  const veh = {};
  const rd = (x, z, r = 0.5) => Sd(G.disc(0, 0.3, r, G.frameAlong([x, 0.95, z + r], [0, 1, 0]), P), { tone: "lo" });
  const zb0 = 0;
  veh.exc = W.box(-2, -1.4, 4, 2.8, Z0 + 0.7, 1.2, { tone: "mid" }) + W.box(-1.2, -1.1, 1.8, 2.2, Z0 + 1.9, 1.6, { tone: "hi", crease: "lo" }) + W.bar([2, 0, Z0 + 1.3], [3.4, 0, Z0 + 0.4], 0.3, 2.4, [0, 1, 0], { tone: "lo" }) + W.box(-2.2, -1.6, 4.4, 0.5, Z0, 0.7, { tone: "lo" }) + W.box(-2.2, 1.1, 4.4, 0.5, Z0, 0.7, { tone: "lo" });
  { const cel = []; for (let j = 0; j < 8; j++) cel.push([[0.9, -0.35, Z0 + 2.4 + j * 1.2], [0.9, 0.35, Z0 + 3.0 + j * 1.2]], [[0.9, 0.35, Z0 + 2.4 + j * 1.2], [0.9, -0.35, Z0 + 3.0 + j * 1.2]]);
    veh.drill = W.box(-2.4, -1.3, 4.2, 2.6, Z0 + 0.6, 1.0, { tone: "mid" }) + W.box(-2.6, -1.5, 4.6, 0.5, Z0, 0.6, { tone: "lo" }) + W.box(-2.6, 1.0, 4.6, 0.5, Z0, 0.6, { tone: "lo" }) + W.box(-2.0, -1.0, 1.6, 2.0, Z0 + 1.6, 1.5, { tone: "hi", crease: "lo" })
      + W.box(0.6, -0.4, 0.15, 0.8, Z0 + 1.6, 10.2, { tone: "mid", crease: "none" }) + W.lines(cel, { tone: "lo" }) + W.cyl(1.25, 0, 0.25, Z0 + 0.3, 6.0, { tone: "hi", className: "g1" }, 12) + W.box(0.5, -0.5, 1.2, 1.0, Z0 + 11.8, 0.4, { tone: "lo", className: "dk" }); }
  veh.mixer = W.box(-4.6, -1.2, 9.4, 2.4, zb0 + 0.7, 0.6, { tone: "lo" }) + W.box(3.0, -1.2, 2.2, 2.4, zb0 + 1.3, 2.0, { tone: "hi", crease: "lo" }) + Sd(G.solidOf([[0, 0.4], [1.2, 1.25], [3.6, 1.25], [5.4, 0.55], [5.5, 0.01]], G.frameAlong([2.6, 0, zb0 + 2.6], [-0.95, 0, 0.3]), P), { tone: "hi" }) + rd(-3.6, zb0) + rd(-2.4, zb0) + rd(3.8, zb0);
  veh.lift = W.box(-1.4, -0.9, 2.8, 1.8, zb0 + 0.3, 0.7, { tone: "mid" }) + rd(-1, zb0, 0.32) + rd(1, zb0, 0.32) + W.box(-0.6, -0.8, 1.2, 1.6, zb0 + 1.0, 1.2, { tone: "hi", crease: "lo" }) + W.box(1.4, -0.6, 0.1, 1.2, zb0 + 0.05, 2.6, { tone: "lo", className: "dk", crease: "none" }) + W.box(1.5, -0.5, 0.9, 0.15, zb0 + 0.1, 0.06, { tone: "lo" }) + W.box(1.5, 0.35, 0.9, 0.15, zb0 + 0.1, 0.06, { tone: "lo" });
  const TR = [["exc", "Retiro de tierra", 7.5, 1.5, 11.5, 0.8], ["drill", "Perforación de pilotes", 7.5, 1.5, 11.5, 0.85], ["mixer", "Hormigonado de pilotes", 21.3, -8, 12, 0.7], ["mixer", "Cabezales y vigas de equilibrio", 21.3, -8, 12, 0.7],
    ["mixer", "Hormigón sobre planta baja", 21.3, -8, 12, 0.7], ["mixer", "Losas de los pisos 1 a 4", 21.3, -8, 12, 0.7], ["mixer", "Losas de los pisos 5 a 8", 21.3, -8, 12, 0.7], ["mixer", "Pisos 9 y 10, azotea y sala de máquinas", 21.3, -8, 12, 0.7],
    ["lift", "Medianeras", 19.6, -2, 12, 0.8], ["lift", "Mampostería de fachada", 19.6, -2, 12, 0.8]];
  const tracks = TR.map(([v, st, y, x0, x1, fr]) => { const i = S[st]; return { v, y, x0, x1, t0: START[i], t1: START[i] + STEPS[i][2], a: START[i] + 0.12, b: START[i] + 0.12 + STEPS[i][2] * fr }; });
  const vx = k.axisVector(P, [1, 0, 0]), vy = k.axisVector(P, [0, 1, 0]), vz = k.axisVector(P, [0, 0, 1]);
  return { P, base: base.join(""), parts, veh, tracks, vx, vy, vz, largo: L, START, TOTAL, width, height };
}
