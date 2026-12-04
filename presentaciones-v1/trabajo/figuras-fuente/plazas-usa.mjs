// Plazas USA en estilo anatomy: la plaza de referencia es Maguire Plaza (Ocoee Plaza, Maguire Rd, Ocoee, área de Orlando,
// Florida), la mejor documentada en planos: 3 edificios de 18 unidades flex de oficina y depósito, armándose por rubros de
// obra, con la unidad 09 del edificio 1 en corte, ampliada 2 veces y girada 90° sobre un pedestal.
// Planos: set de arquitectura y estructura de Malak Design / Raul Vargas P.E., proyecto 2024-0013 (USA - Documentos,
// 08_Tecnica\01_Plaza_Ocoee\Planos y Autocad): A0.00 (location plan, áreas), A1.01 a A1.03 (plantas), A2.01 a A2.06
// (vistas), A3.01 a A3.03 (cortes), A5.01 (viguetas), S1.01 (fundaciones) y S2.01 (detalles). Los planos están en pies:
// el modelo va en metros (1 pie = 0,3048 m) y las medidas originales se citan en los pasos y en FUENTES.
// Nada de precios, montos, rentas, inquilinos ni condiciones: no se usaron. Lo que no sale de un plano está en
// DEDUCIDAS / SIN_DATO.
import { k, G, tiempos, herramientas, piezas, alLargo, unit, areaPoli } from "./comun.mjs";

export const ID = "plazas-usa", TITULO = "Plazas USA · Maguire Plaza";
export const ACENTO = "#1F5FE0", ACENTO_CARAS = ["#4A7FEA", "#1F5FE0"];      // azul del brochure «Plazas Florida, USA»
export const ETIQUETA = "Plazas USA: Maguire Plaza (Ocoee, área de Orlando, Florida), tres edificios de 18 unidades de oficina y depósito con su estacionamiento y lagunas de retención, armándose por rubros de obra, con una unidad en corte.";
export const VISTA = { w: 1600, h: 720 };
export const TRAZO = 0.7;

const FT = 0.3048;
export const STEPS = [
  ["Terreno sobre Maguire Rd", "Lote de unos 470 × 336 pies (143 × 102 m) entre Maguire Rd y las vías del FCEN, en Ocoee, área de Orlando (location plan, A0.00).", 2.8],
  ["Replanteo", "Ejes de los 3 edificios: 225 × 100, 125 × 90 y 100 × 90 pies (68,6 × 30,5, 38,1 × 27,4 y 30,5 × 27,4 m), en módulos de 25 pies (A1.01 a A1.03).", 2.8],
  ["Desmonte y nivelación", "Limpieza del lote; la tierra de las fundaciones queda en el sitio (nota 14, S1.01). Volumen: sin dato.", 2.4],
  ["Lagunas de retención", "Dos lagunas en el fondo norte del lote, una en terrazas (location plan, A0.00). Volumen y cotas: sin dato.", 2.8],
  ["Desagües pluviales", "Escurrimiento hacia las lagunas. Trazado, diámetros y bocas: sin dato (no hay plano civil en la carpeta).", 2.2],
  ["Suelo tratado", "Tratamiento contra termitas y film de polietileno bajo la platea, sobre relleno compactado (S1.01, especificación del hormigón).", 2.4],
  ["Zapatas corridas", "Zapata corrida de 2'-6\" × 1'-4\" (0,76 × 0,41 m) con 4 barras #5 bajo los paneles del perímetro (nota 9, S1.01).", 2.6],
  ["Bases de columnas", "Bases de 7' × 7' × 24\" (2,13 × 2,13 × 0,61 m) con 5 barras #6 en cada sentido, arriba y abajo (detalle de S1.01).", 2.6],
  ["Platea", "Losa sobre terreno de 5\" (13 cm) de hormigón de 2.500 psi con malla 6×6 W2.1 y juntas aserradas (S1.01).", 2.6],
  ["Colado de paneles", "Paneles tilt-up de 6 3/4\" (17 cm) hormigonados acostados sobre la platea, con desmoldante (notas de paneles, S1.01).", 2.8],
  ["Izaje de paneles", "Grúa sobre orugas de 300 t, puntales hasta que entra el techo y juntas selladas (notas 6 a 11 de paneles, S1.01).", 3.0],
  ["Columnas", "Columnas HSS de 7\" × 7\" sobre los ejes entre unidades, a los tercios de la profundidad (A1.01, S1.01).", 2.6],
  ["Vigas maestras", "Vigas reticuladas 36G de columna a columna, tramos de 25' (A3.01, A5.01).", 2.4],
  ["Viguetas", "Viguetas de alma abierta 26K10 cada 8'-4\" (2,54 m), en tres tramos de 33'-4\" (10,16 m) (A5.01).", 2.8],
  ["Chapa de techo", "Chapa de acero de 1 1/2\" fijada a las viguetas (detalles de A5.01 y S2.01).", 2.4],
  ["Membrana", "Membrana TPO con aislación, 2 % de pendiente: techo a 21'-2\" adelante y 19'-2\" atrás (6,45 y 5,84 m) en el edificio 1 (A3.01).", 2.6],
  ["Parapetos y cornisas", "Paneles altos hasta 27'-4\" (8,33 m) con cornisa pintada de blanco; parapeto a 23'-2\" (7,06 m) (A2.01).", 2.8],
  ["Ladrillo y bloque", "Tramos de ladrillo entre los paneles altos y zócalo de bloque split-face de 8 × 16\" (A2.01 a A2.05).", 2.6],
  ["Vidrieras", "Por unidad, una vidriera de 11' × 10'-7\" (3,35 × 3,23 m) y una puerta de 3' al frente (A2.01 a A2.05).", 2.8],
  ["Aleros", "Aleros de 4' (1,22 m) sobre las vidrieras de los paneles altos (A2.01 a A2.05).", 2.4],
  ["Portones de carga", "18 portones de 10' × 12' (3,05 × 3,66 m) y una puerta de servicio de 3' por unidad, del lado de carga (A3.01 y cuadro de aberturas).", 2.6],
  ["Electricidad", "Tablero y seccionador de servicio por unidad sobre el muro de carga (A1.01). Potencia: sin dato.", 2.4],
  ["Agua y cloacas", "Baños al frente de cada unidad del edificio 1 (A1.01). Cañerías y conexiones: sin dato.", 2.4],
  ["Muros divisorios", "Muros resistentes al fuego entre las 18 unidades, sobre los ejes de 25' (detalle 4, S1.01).", 2.6],
  ["Oficinas y baños", "Edificio 1: oficina, recepción y 2 baños por unidad; 580 SF de oficina y 1.920 SF de depósito (A0.00 y A1.01).", 3.0],
  ["Pavimento", "Calles y playa asfaltadas alrededor de los 3 edificios. Paquete: sin dato.", 2.4],
  ["Cordones e islas", "Islas con cordón en las puntas de cada fila de cocheras (location plan, A0.00).", 2.2],
  ["Cocheras", "Unas 99 cocheras de 9' × 18' (2,74 × 5,49 m) contadas sobre la location plan; 4 para personas con discapacidad.", 2.8],
  ["Veredas y terraza", "Vereda frente al edificio 1 y terraza con barandas y escaleras frente a los edificios 2 y 3 (A2.03 y A2.05).", 2.6],
  ["Plaza exterior", "Plaza de 1.000 SF (93 m²) en la esquina sudeste del lote (location plan, A0.00).", 2.2],
  ["Paisajismo", "Canteros al frente de los edificios 2 y 3 y árboles en las islas (vistas y renders). Especies: sin dato.", 2.6],
  ["Cartel de acceso", "Cartel monumento «Maguire Plaza» junto al acceso desde Maguire Rd (vista 3D de A0.00). Medidas: sin dato.", 2.4],
  ["Plaza en operación", "3 edificios, 18 unidades flex de oficina y depósito y 42.750 SF (3.972 m²) cubiertos (A0.00).", 3.4],
];
const { START, TOTAL, S } = tiempos(STEPS);

export const GROUPS = [
  ["terreno", "Site work", "Lote de 470 × 336 pies sobre Maguire Rd con 2 lagunas de retención."],
  ["fundaciones", "Fundaciones", "Zapatas corridas de 2'-6\" × 1'-4\", bases de 7' × 7' × 24\" y platea de 5\"."],
  ["estructura", "Estructura", "Paneles tilt-up de 6 3/4\", columnas HSS de 7\", vigas 36G y viguetas 26K10 cada 8'-4\"."],
  ["cubierta", "Cubierta", "Chapa de 1 1/2\" y membrana TPO con aislación, al 2 %."],
  ["fachada", "Fachada y vidrieras", "Paneles altos con cornisa, ladrillo, vidrieras de 11' × 10'-7\", aleros de 4' y 18 portones de 10' × 12'."],
  ["instalaciones", "Instalaciones", "Tablero por unidad y baños del edificio 1. Potencias y cañerías: sin dato."],
  ["locales", "Unidades", "18 unidades de 25' de frente con muros divisorios; oficina y 2 baños al frente en el edificio 1."],
  ["estacionamiento", "Estacionamiento", "Pavimento, islas y unas 99 cocheras de 9' × 18', con vereda y terraza al frente."],
  ["paisajismo", "Paisajismo y cartel", "Plaza exterior de 1.000 SF, árboles, canteros y cartel monumento."],
  ["operacion", "Operación", "Autos en las cocheras y un camión en los portones."],
];
export const EXPLODE = { terreno: [0, 0, -12], fundaciones: [0, 0, -6], estructura: [0, 0, 4], cubierta: [0, 0, 20], fachada: [0, 0, 10], instalaciones: [0, 0, -2], locales: [0, 0, 1.5], estacionamiento: [0, 0, -3], paisajismo: [0, 0, 1], operacion: [0, 0, 14] };
const GRUPO = ["terreno", "terreno", "terreno", "terreno", "terreno", "fundaciones", "fundaciones", "fundaciones", "fundaciones",
  "estructura", "estructura", "estructura", "estructura", "estructura", "cubierta", "cubierta",
  "fachada", "fachada", "fachada", "fachada", "fachada", "instalaciones", "instalaciones", "locales", "locales",
  "estacionamiento", "estacionamiento", "estacionamiento", "estacionamiento", "paisajismo", "paisajismo", "paisajismo", "operacion"];
const grupoDe = (step) => GRUPO[step];

export const TIRA = [3, 8, 10, 13, 15, 18, 27, 32];
export const CORTE = "Adelante a la izquierda, la unidad 09 del edificio 1 (25 × 100 pies) en corte, ampliada 2 veces y girada 90° para verla de costado: zapatas y bases, platea, paneles tilt-up, columnas HSS, viga maestra, viguetas y chapa, membrana, panel alto con vidriera y alero, portón de 10' × 12' al fondo, y oficina y baños al frente.";
export const FICHA = [
  ["Ubicación", "Orlando · Florida, USA", "Ficha web"],
  ["Tipo", "Plazas comerciales (strip malls)", "Ficha web"],
  ["Plaza dibujada", "Maguire Plaza (Ocoee Plaza)", "Planos de arquitectura, A0.00"],
  ["Superficie cubierta", "42.750 SF (3.972 m²)", "Cuadro de áreas, A0.00"],
  ["Unidades", "18 en 3 edificios", "A0.00 y plantas A1.01 a A1.03"],
  ["Unidad del edificio 1", "25 × 100 pies (7,6 × 30,5 m)", "Planta A1.01"],
];
export const FUENTES = [
  "Implantación del lote, los 3 edificios, las 2 lagunas, calles, islas, cocheras, accesos y plaza exterior: «LOCATION PLAN», lámina A0.00 (escala 1/32\" = 1'-0\") del set «MAGUIRE PLAZA PROJECT» (Malak Design / Raul Vargas P.E., proyecto 2024-0013), en USA - Documentos\\08_Tecnica\\01_Plaza_Ocoee\\Autocad.",
  "Edificio 1 de 225' × 100' en 9 unidades de 25', edificio 2 de 125' × 90' en 5 unidades y edificio 3 de 100' × 90' en 4; 580 SF de oficina y 1.920 o 1.670 SF de depósito por unidad; 42.750 SF en total: cuadro de áreas de A0.00 y plantas A1.01 a A1.03.",
  "Alturas (techo 21'-2\" y 19'-2\", parapeto 23'-2\" y 21'-1\", paneles altos +4'-2\", vidrieras de 10'-7\", aleros de 4'), tramos de ladrillo y paneles altos: vistas A2.01, A2.03 y A2.05; cortes A3.01 y A3.02.",
  "Portones de 10' × 12', puertas de 3' × 6'-8\", columnas HSS 7×7 a los tercios, oficina, recepción y 2 baños por unidad del edificio 1, tablero y seccionador por unidad: planta A1.01 y corte A3.01.",
  "Fundaciones (zapata corrida de 2'-6\" × 1'-4\" con 4 #5, bases de 7' × 7' × 24\"), platea de 5\" de 2.500 psi, paneles tilt-up de 6 3/4\", grúa de 300 t y tratamiento del suelo: lámina S1.01 y detalles S2.01.",
  "Viguetas 26K10 cada 8'-4\" en tramos de 33'-4\", vigas 36G, chapa de 1 1/2\" y membrana TPO con aislación: A5.01, A3.01 y S2.01.",
  "Lado de carga con portones, pilastras de piedra y escaleras de acceso al techo: render «2026-07-21_Render_Ocoee_Carga_B1» (08_Tecnica\\01_Plaza_Ocoee\\Renders), solo como apoyo de forma.",
  "Ubicación (Orlando · Florida), tipo (strip malls) y color de acento: ficha «plazas-usa» de catalogo.js y tapa del brochure publicado; del brochure no se tomó ningún otro dato.",
];
export const DEDUCIDAS = [
  "Unidades: 1 pie = 0,3048 m. Todo el modelo va en metros; las cotas de los planos se citan en pies.",
  "Escala de la location plan: unos 4,2 px por pie en el recorte usado, tomada de los 225' del edificio 1 y verificada con los 100' de su profundidad y los 125' del edificio 2 (error menor al 1 %).",
  "Lote: 470 × 336 pies (143,3 × 102,4 m) medidos en la location plan; da unas 3,6 acres. El borde norte gira cerca de 1° en el plano: se dibuja recto.",
  "Posición de los edificios, lagunas, filas de cocheras, islas, acceso y plaza exterior: medidas sobre la location plan con esa escala (±1 m).",
  "Cocheras: 99 contadas en la location plan (3 + 10 + 10 al pie de las lagunas, 23 frente al edificio 1 más 2 accesibles, 10 al oeste y 9 al este del edificio 1, 11 y 14 en el centro y 7 al norte).",
  "Paneles altos del frente: tramos medidos en las vistas A2.01 (0–24', 33–68', 83–142', 158–193' y 201–225' desde la unidad 01), A2.03 y A2.05; los de las puntas tienen 22'-3\" de fondo (vista este de A2.01) y los del medio se dibujan como paneles de 0,6 m.",
  "Parapeto: se dibuja 23'-2\" en el frente y los costados y 21'-1\" atrás; la cubierta, a la altura media de 20'-2\" (6,1 m) en el edificio 1 y 19'-11\" en los edificios 2 y 3.",
  "Edificios 2 y 3: columnas a los tercios de los 90' (30'), como en el edificio 1; las plantas no lo acotan.",
  "Desagües pluviales: trazas esquemáticas desde las playas hasta las lagunas.",
  "Cartel monumento: ubicado al sur del acceso desde Maguire Rd, de 3,0 × 0,6 × 2,0 m, según la vista 3D de A0.00.",
  "Corte: oficina y baños con tabiques de 3,0 m de alto; zapatas, bases y platea esquemáticas a la escala de S1.01.",
  "Terraza frente a los edificios 2 y 3: 2,8 m de ancho y 0,45 m de alto, con escalera en cada tramo de ladrillo (A2.03, A2.05).",
];
export const SIN_DATO = [
  "Plano civil (niveles, pluviales, pavimentos) y survey: no están en la carpeta de planos; la location plan es la única implantación.",
  "Volumen y cotas de las lagunas de retención.",
  "Paquete del pavimento, columnas de alumbrado y señalización de la playa.",
  "Potencia eléctrica, equipos de aire acondicionado, cañerías de agua, cloacas y rociadores.",
  "Especies y cantidad de árboles y canteros; medidas del cartel monumento.",
  "Cronograma de obra: no se abrió; el orden de los pasos es el habitual por rubros y el de las notas de S1.01.",
  "Ubicación y cantidad de las otras plazas del programa Plazas USA: se dibuja solo la de referencia.",
];

// ---------------- geometría (metros). x hacia el este, y hacia el norte; origen en la esquina sudoeste del lote ----------------
const LX = 470 * FT, LY = 336 * FT;                       // 143,3 × 102,4
const XR = LX + 2.0;                                       // borde oeste de Maguire Rd
export const L = 196;
const X0 = -36;
const orientar = (p) => (areaPoli(p) < 0 ? [...p].reverse() : p);
const rX = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
const centro = (p) => [p.reduce((t, q) => t + q[0], 0) / p.length, p.reduce((t, q) => t + q[1], 0) / p.length];

// edificios: s a lo largo del frente, t desde el muro de carga (0) hasta el frente (Dp)
const EDIF = [
  { id: 1, n: 9, Lf: 225 * FT, Dp: 100 * FT, W: (s, t) => [93.73 - s, 12.2 + t], ZT: 6.15, PAR: 7.06, PARB: 6.43, ALTO: 8.33,
    seg: [[0, 24.1], [32.7, 67.6], [83, 142.2], [158, 192.6], [201.2, 225]].map(([a, b]) => [a * FT, b * FT]) },
  { id: 2, n: 5, Lf: 125 * FT, Dp: 90 * FT, W: (s, t) => [112.3 + t, 8.5 + s], ZT: 6.08, PAR: 6.96, PARB: 6.40, ALTO: 8.23,
    seg: [[0, 20.6], [26.7, 98.3], [104.6, 125]].map(([a, b]) => [a * FT, b * FT]) },
  { id: 3, n: 4, Lf: 100 * FT, Dp: 90 * FT, W: (s, t) => [112.3 + t, 65.7 + s], ZT: 6.08, PAR: 6.96, PARB: 6.40, ALTO: 8.23,
    seg: [[0, 20], [27.4, 72.5], [79.7, 100]].map(([a, b]) => [a * FT, b * FT]) },
];
const UF = 25 * FT;                                        // 7,62 m de frente por unidad

export function build({ width = 1600, height = 720, azimuth = 58, elevation = 26, pad = 6 } = {}) {
  const LOT = { x: X0, y: -12, w: L, d: 152, r: 6 };
  const SC = 2.0, PED = { x: -33, y: 106, w: 70, d: 32 }, ZP = 0.8, ZB = ZP + 1.0 * SC;
  const P = k.fitProjection([...k.boxCorners(LOT, -6, 0), [-28, 107, ZB + 8.4 * SC], [33, 122, ZB + 8.4 * SC], [100, 40, 9]], width, height, { pad, azimuth, elevation });
  const T = herramientas(P);
  const { at, Sd, Ln, D_, depth, box, bar, prisma, cajaGirada, lines, poli, cyl, hcyl, cono, plano, grupo } = T;
  const V = G.viewOf(P);
  const LAYER = { ground: -9e6, earth: -8e6, bed: -7e6, pad: -6e6, lotl: -5e6, net: -4e6, mid: 0, top: 8e6 };
  const { parts, put, tAt } = piezas({ STEPS, START, LAYER, grupoDe, largo: L });
  const kd = (x, y, z = 0) => depth([x, y, z]);
  const xs = (x) => x - X0;
  const pr = (pts, z, h, st) => prisma(orientar(pts), z, h, st);
  const vid = { tone: "lo", className: "glass", crease: "none" };
  const acc = { tone: "mid", className: "acc", crease: "lo" };
  const blanco = { tone: "hi", crease: "lo" }, horm = { tone: "mid", className: "g2", crease: "lo" };
  const ladr = { tone: "mid", className: "g3", crease: "lo" }, oscuro = { tone: "lo", className: "dk", crease: "none" };
  const hacia = [Math.cos(azimuth * Math.PI / 180), Math.sin(azimuth * Math.PI / 180)];

  // ---- base: placa con regla cada 10 m, Maguire Rd y vías del FCEN, pedestal del corte ----
  const base = [];
  base.push(`<path class="iso-halo" d="${k.haloOf(LOT, -9, 6, P)}"/>`);
  for (const [x, y] of k.corners(LOT, 10).sort((a, b) => kd(...a) - kd(...b))) base.push(Sd(k.cylinder(x, y, 5, -9, 3, P, 24), { tone: "lo" }));
  base.push(Sd(k.slabOf(LOT, -6, 6, P, 8, 1.2), { tone: "mid" }), Ln(k.planOutline(k.insetPlan(LOT, 5), 0, P, 5), { tone: "lo" }));
  { const yr = LOT.y + LOT.d - 4.5, t = k.topTicks(X0 + 8, X0 + L - 8, 10, 5, yr, 0.2, [1.5, 4.12], P);
    base.push(Sd(k.slabOf({ x: X0 + 6, y: yr, w: L - 12, d: 4, r: 0.3 }, 0, 0.2, P, 2), { tone: "lo", crease: "none" }), Ln(t.minor, { tone: "lo" }), Ln(t.major, { tone: "mid" }));
    base.push(D_(k.corners(LOT, 3).map(([x, y]) => at([x, y, 0])), { size: 0.9 })); }
  // Maguire Rd (calzada con eje) y vías del FCEN al sur
  { const y0 = LOT.y + 5, y1 = LOT.y + LOT.d - 9;
    base.push(plano(rX(XR, y0, XR + 11, y1), 0.04, { clase: "g3", borde: "lo" }), poli([[XR + 5.5, y0], [XR + 5.5, y1]], 0.07, { tone: "faint", dashed: true }));
    const xa = X0 + 6, xb = XR + 13, ya = -8.6, yb = -4.2;
    base.push(plano(rX(xa, ya, xb, yb), 0.04, { clase: "g2", borde: "lo" }));
    const dur = []; for (let x = xa + 0.8; x < xb - 0.3; x += 1.6) dur.push([[x, ya, 0.06], [x, yb, 0.06]]);
    base.push(lines(dur, { tone: "faint" }), lines([[[xa, -7.1, 0.1], [xb, -7.1, 0.1]], [[xa, -5.7, 0.1], [xb, -5.7, 0.1]]], { tone: "mid" })); }
  base.push(box(PED.x, PED.y, PED.w, PED.d, 0, ZP, { tone: "lo", crease: "lo" })
    + k.faceTextSvg(k.topMatrix([PED.x + 3, PED.y + PED.d - 5.5], ZP + 0.02, P, "x"), "UNIDAD 09 DEL EDIFICIO 1 EN CORTE", { size: 3.0, tone: "mid" })
    + k.faceTextSvg(k.topMatrix([PED.x + 3, PED.y + PED.d - 2.2], ZP + 0.02, P, "x"), "25 × 100 PIES · AMPLIADA 2 VECES · GIRADA 90°", { size: 2.0, tone: "lo" }));

  const LOTE = rX(0, 0, LX, LY);
  // ---- 0 Terreno: estacas en los vértices ----
  { const s = S["Terreno sobre Maguire Rd"], fuera = START[S["Pavimento"]];
    put("ground", s, plano(LOTE, 0.1, { tono: 3 }), { x: xs(70), key: 1, t0: 0 });
    LOTE.forEach(([x, y]) => put("mid", s, box(x - 0.4, y - 0.4, 0.8, 0.8, 0, 2.4, { tone: "hi" }), { x: xs(x), key: kd(x, y, 1), t1: fuera }));
    put("lotl", s, poli(LOTE, 0.3, { tone: "lo", dashed: true }, true), { x: xs(0), t1: fuera, frac: 0.2 }); }
  // ---- 1 Replanteo: ejes de los edificios cada 25' ----
  { const s = S["Replanteo"], fuera = START[S["Platea"]], ejes = [];
    for (const b of EDIF) { for (let i = 0; i <= b.n; i++) ejes.push([[...b.W(i * UF, -1.5), 0.3], [...b.W(i * UF, b.Dp + 1.5), 0.3]]);
      ejes.push([[...b.W(-1.5, 0), 0.3], [...b.W(b.Lf + 1.5, 0), 0.3]], [[...b.W(-1.5, b.Dp), 0.3], [...b.W(b.Lf + 1.5, b.Dp), 0.3]]); }
    put("lotl", s, lines(ejes, { tone: "lo" }) + D_(ejes.flatMap(([a, b]) => [at(a), at(b)]), { size: 0.5, tone: "hi" }), { x: xs(60), key: 2, t1: fuera }); }
  // ---- 2 Desmonte: matas que se retiran en franjas ----
  { const s = S["Desmonte y nivelación"];
    for (let f = 0; f < 6; f++) { const x0 = f * 24, matas = [];
      for (let a = 0; a < 30; a++) { const px = x0 + 1 + ((a * 13.7) % 22), py = 2 + ((a * 23.3 + f * 7) % 98);
        matas.push([[px, py, 0.12], [px + 0.8, py + 0.3, 1.2]], [[px + 0.9, py, 0.12], [px + 0.45, py + 0.2, 1.4]]); }
      put("ground", s, lines(matas, { tone: "lo" }), { key: 2 + f, t0: 0, t1: tAt(s, xs(x0 + 12)) }); }
    put("earth", s, plano(LOTE, 0.14, { tono: 1 }), { x: xs(70), key: 3 }); }
  // ---- 3 Lagunas de retención (location plan): una seca y otra en terrazas ----
  const LAG1 = [2.1, 64.6, 29.9, 100.0], LAG2 = [33.5, 65.0, 78.0, 100.3];
  { const s = S["Lagunas de retención"];
    const [a0, b0, a1, b1] = LAG1;
    put("bed", s, plano(rX(a0, b0, a1, b1), 0.16, { tono: 2, borde: "lo" }) + plano(rX(a0 + 2.6, b0 + 2.6, a1 - 2.6, b1 - 2.6), 0.17, { tono: 1, borde: "mid" }), { x: xs(16), key: 20 });
    const [c0, d0, c1, d1] = LAG2; let anillos = "";
    for (let i = 0; i < 7; i++) { const e = i * 2.2; anillos += plano(rX(c0 + e, d0 + e * 0.8, c1 - e, d1 - e * 0.8), 0.16 + i * 0.002, { tono: i % 2 ? 1 : 2, borde: i ? "lo" : "mid" }); }
    put("bed", s, anillos + plano(rX(47.2, 78.6, 64.6, 85.2), 0.18, { clase: "glass", borde: "mid" }), { x: xs(55), key: 21 }); }
  // ---- 4 Pluviales (esquemáticos) ----
  { const s = S["Desagües pluviales"], fuera = START[S["Pavimento"]] + 1.0;
    const tr = [[[10, 50], [10, 63]], [[60, 50], [60, 64]], [[100, 50], [90, 63], [80, 64]], [[106, 20], [106, 50]], [[143.5 - 46, 6], [106, 6], [106, 20]]];
    const pl = tr.map((p) => poli(p, 0.2, { tone: "mid", dashed: true })).join("");
    put("net", s, grupo("lacc", pl) + D_(tr.flatMap((p) => [at([...p[0], 0.2]), at([...p.at(-1), 0.2])]), { size: 0.55, tone: "hi" }), { x: xs(60), key: 1, t1: fuera }); }

  // ---- edificios ----
  for (const b of EDIF) {
    const { W, Lf, Dp, n, ZT, PAR, PARB, ALTO } = b;
    const R = (s0, t0, s1, t1) => orientar([W(s0, t0), W(s1, t0), W(s1, t1), W(s0, t1)]);
    const c = W(Lf / 2, Dp / 2), kb = kd(c[0], c[1]);
    const xsw = (s, t = Dp / 2) => xs(W(s, t)[0]);
    const nrm = (ds, dt) => { const a = W(0, 0), p = W(ds, dt); return (p[0] - a[0]) * hacia[0] + (p[1] - a[1]) * hacia[1]; };
    const frenteCerca = nrm(0, 1) > 0, s1Cerca = nrm(1, 0) > 0;
    const KK = (lv, frac = 0) => kb + lv * 0.04 + frac * 0.001;
    const ZF = 0.15, TW = 0.17;
    // fundaciones: suelo tratado, zapatas corridas, bases y platea
    put("bed", S["Suelo tratado"], plano(R(-1.2, -1.2, Lf + 1.2, Dp + 1.2), 0.15, { clase: "g2", borde: "lo" }) + plano(R(-0.4, -0.4, Lf + 0.4, Dp + 0.4), 0.16, { clase: "dk", borde: "lo" }), { x: xsw(Lf / 2), key: 30 + b.id });
    { const s = S["Zapatas corridas"], z = []; const w = 0.76;
      z.push(R(-w / 2, -w / 2, Lf + w / 2, w / 2), R(-w / 2, Dp - w / 2, Lf + w / 2, Dp + w / 2), R(-w / 2, w / 2, w / 2, Dp - w / 2), R(Lf - w / 2, w / 2, Lf + w / 2, Dp - w / 2));
      put("pad", s, z.map((p) => plano(p, 0.17, { clase: "g1", borde: "mid" })).join(""), { x: xsw(Lf / 2), key: 10 + b.id }); }
    { const s = S["Bases de columnas"];
      for (let i = 1; i < n; i++) for (const f of [1 / 3, 2 / 3]) { const p = W(i * UF, Dp * f);
        put("pad", s, cajaGirada(p, [1, 0], 2.13, 2.13, 0.05, 0.12, { tone: "mid", crease: "none" }), { x: xs(p[0]), key: 12 + kd(p[0], p[1]) * 0.001 }); } }
    { const s = S["Platea"];
      put("pad", s, pr(R(0, 0, Lf, Dp), 0.05, ZF - 0.05, { tone: "hi", className: "g1", crease: "lo" }), { x: xsw(Lf / 2), key: 50 + b.id });
      const jt = []; for (let i = 1; i < n * 2; i++) jt.push([[...W(i * UF / 2, 0), ZF + 0.01], [...W(i * UF / 2, Dp), ZF + 0.01]]);
      for (const f of [1 / 3, 2 / 3]) jt.push([[...W(0, Dp * f), ZF + 0.01], [...W(Lf, Dp * f), ZF + 0.01]]);
      put("pad", s, lines(jt, { tone: "faint" }), { x: xsw(Lf / 2), key: 51 + b.id }); }
    // colado: paneles acostados sobre la platea, que desaparecen en el izaje
    { const s = S["Colado de paneles"], fuera = (s0) => tAt(S["Izaje de paneles"], xsw(s0), 0.6);
      for (let i = 0; i < n; i++) for (const [t0, t1] of [[1.2, 7.2], [Dp - 7.2, Dp - 1.2]]) {
        put("pad", s, pr(R(i * UF + 0.6, t0, i * UF + UF - 0.6, t1), ZF, TW, { tone: "hi", className: "g2", crease: "lo" }), { x: xsw(i * UF), key: 60 + b.id + i * 0.01, t1: fuera(i * UF) }); } }
    // muros tilt-up: los de atrás antes del interior, los de adelante después
    { const s = S["Izaje de paneles"];
      const muro = (pol, h, cerca, sMid) => put("mid", s, pr(pol, ZF, h - ZF, blanco), { x: xsw(sMid), key: KK(cerca ? 20 : 1, sMid) });
      // juntas de panel cada 25' sobre el frente y el fondo, se ven como líneas finas
      muro(R(0, Dp - TW, Lf, Dp), PAR, frenteCerca, Lf / 2);
      muro(R(0, 0, Lf, TW), PARB, !frenteCerca, Lf / 2);
      muro(R(0, TW, TW, Dp - TW), PAR, !s1Cerca, 0);
      muro(R(Lf - TW, TW, Lf, Dp - TW), PAR, s1Cerca, Lf);
      // juntas de paneles en el costado a la vista
      const sv = s1Cerca ? Lf + 0.01 : -0.01, jn = [];
      for (let t = 6; t < Dp - 1; t += 6) jn.push([[...W(sv, t), ZF], [...W(sv, t), PAR]]);
      put("mid", s, lines(jn, { tone: "faint" }), { x: xsw(s1Cerca ? Lf : 0), key: KK(20.5) }); }
    // estructura: columnas, vigas maestras y viguetas
    { const sc = S["Columnas"], sg = S["Vigas maestras"], sj = S["Viguetas"];
      for (let i = 1; i < n; i++) for (const f of [1 / 3, 2 / 3]) { const p = W(i * UF, Dp * f);
        put("mid", sc, cajaGirada(p, [1, 0], 0.25, 0.25, ZF, ZT - 0.9 - ZF, { tone: "mid", className: "acc", crease: "lo" }), { x: xs(p[0]), key: KK(3, i * UF) }); }
      for (const f of [1 / 3, 2 / 3]) put("mid", sg, pr(R(TW, Dp * f - 0.12, Lf - TW, Dp * f + 0.12), ZT - 0.95, 0.9, { tone: "mid", crease: "lo" }), { x: xsw(Lf / 2), key: KK(4, f * 10) });
      let vj = ""; for (let s0 = 2.54; s0 < Lf - 0.5; s0 += 2.54) vj += pr(R(s0 - 0.06, TW, s0 + 0.06, Dp - TW), ZT - 0.62, 0.6, { tone: "hi", crease: "lo" });
      put("mid", sj, vj, { x: xsw(Lf / 2), key: KK(5) }); }
    // cubierta: chapa y membrana
    { const sd = S["Chapa de techo"], sm = S["Membrana"];
      const ch = []; for (let s0 = 0.6; s0 < Lf - TW - 0.2; s0 += 0.6) ch.push([[...W(s0, TW), ZT + 0.01], [...W(s0, Dp - TW), ZT + 0.01]]);
      put("mid", sd, pr(R(TW, TW, Lf - TW, Dp - TW), ZT - 0.04, 0.04, { tone: "mid", className: "g2", crease: "none" }) + lines(ch, { tone: "faint" }), { x: xsw(Lf / 2), key: KK(6) });
      const sm2 = []; for (let t = 3.05; t < Dp - TW - 0.5; t += 3.05) sm2.push([[...W(TW, t), ZT + 0.07], [...W(Lf - TW, t), ZT + 0.07]]);
      put("mid", sm, pr(R(TW, TW, Lf - TW, Dp - TW), ZT, 0.06, { tone: "hi", className: "g1", crease: "none" }) + lines(sm2, { tone: "faint" }), { x: xsw(Lf / 2), key: KK(7) }); }
    // muros divisorios (a la altura del techo, bajo la chapa)
    { const s = S["Muros divisorios"]; let mv = "";
      for (let i = 1; i < n; i++) mv += pr(R(i * UF - 0.08, TW, i * UF + 0.08, Dp - TW), ZF, ZT - 1.0 - ZF, { tone: "hi", className: "g1", crease: "lo" });
      put("mid", s, mv, { x: xsw(Lf / 2), key: KK(2) }); }
    // fachada: paneles altos con cornisa, tramos de ladrillo, vidrieras, aleros
    { const sp = S["Parapetos y cornisas"], sl = S["Ladrillo y bloque"], sv = S["Vidrieras"], sa = S["Aleros"], so = S["Portones de carga"];
      b.seg.forEach(([s0, s1], i) => { const punta = i === 0 || i === b.seg.length - 1, fondo = punta ? 22.25 * FT : 0.6;
        const molde = [[[...W(s0, Dp + 0.01), ALTO - 3.0], [...W(s1, Dp + 0.01), ALTO - 3.0]]];
        put("mid", sp, pr(R(s0, Dp - fondo, s1, Dp), PAR - 0.3, ALTO - PAR + 0.3, blanco) + pr(R(s0 - 0.12, Dp - fondo - 0.12, s1 + 0.12, Dp + 0.18), ALTO - 0.05, 0.3, { tone: "hi", crease: "lo" })
          + pr(R(s0, Dp, s1, Dp + 0.12), ALTO - 3.15, 0.18, { tone: "hi", crease: "lo" }), { x: xsw((s0 + s1) / 2), key: KK(24, s0) });
        // alero de 4' bajo el panel alto, en acento
        put("mid", sa, pr(R(s0 + 0.3, Dp, s1 - 0.3, Dp + 1.22), 3.35, 0.16, acc), { x: xsw((s0 + s1) / 2), key: KK(27, s0) }); });
      // ladrillo entre paneles altos (con hiladas) y zócalo
      const huecos = []; for (let i = 0; i < b.seg.length - 1; i++) huecos.push([b.seg[i][1], b.seg[i + 1][0]]);
      huecos.forEach(([s0, s1]) => { const hl = []; for (let z = ZF + 0.6; z < PAR - 0.1; z += 0.6) hl.push([[...W(s0, Dp + 0.13), z], [...W(s1, Dp + 0.13), z]]);
        put("mid", sl, pr(R(s0, Dp, s1, Dp + 0.12), ZF, PAR - ZF, ladr) + lines(hl, { tone: "faint" }), { x: xsw((s0 + s1) / 2), key: KK(23, s0) }); });
      put("mid", sl, pr(R(-0.05, Dp, Lf + 0.05, Dp + 0.1), ZF, 0.45, ladr), { x: xsw(Lf / 2), key: KK(22) });
      // vidriera de 11' y puerta de 3' por unidad, espejadas de a pares
      for (let i = 0; i < n; i++) { const s0 = i * UF, esp = i % 2 === 1, g0 = s0 + (esp ? 3.97 : 0.3) - (esp ? 0 : 0), w = 3.35;
        const gv = esp ? s0 + UF - 0.3 - w : s0 + 0.3 + 1.22, pd = esp ? gv - 1.22 : gv + w + 0.3;
        const par = []; for (let a = gv + w / 4; a < gv + w - 0.1; a += w / 4) par.push([[...W(a, Dp + 0.08), 0.6], [...W(a, Dp + 0.08), 3.23]]);
        put("mid", sv, pr(R(gv, Dp, gv + w, Dp + 0.07), 0.6, 2.63, vid) + lines(par, { tone: "mid" }) + pr(R(pd, Dp, pd + 0.91, Dp + 0.08), ZF, 3.08, vid), { x: xsw(s0), key: KK(25, s0) }); }
      // portones de 10' × 12' y puerta de servicio por unidad, en el muro de carga
      for (let i = 0; i < n; i++) { const s0 = i * UF + 1.5, ln = [];
        for (let z = ZF + 0.4; z < ZF + 3.6; z += 0.4) ln.push([[...W(s0, -0.06), z], [...W(s0 + 3.05, -0.06), z]]);
        put("mid", so, pr(R(s0, -0.05, s0 + 3.05, 0), ZF, 3.66, oscuro) + lines(ln, { tone: "lo" }) + pr(R(i * UF + 5.6, -0.05, i * UF + 6.5, 0), ZF, 2.03, { tone: "hi", crease: "lo" }), { x: xsw(s0), key: KK(0.5, s0) }); } }
    // electricidad: tablero por unidad sobre el muro de carga
    { const s = S["Electricidad"]; let tb = "";
      for (let i = 0; i < n; i++) tb += pr(R(i * UF + 4.9, -0.2, i * UF + 5.4, 0), 1.2, 1.0, { tone: "mid", className: "dk", crease: "lo" });
      put("mid", s, tb, { x: xsw(Lf / 2), key: KK(0.6) }); }
  }

  // ---- estacionamiento: pavimento, islas, cocheras ----
  { const sp = S["Pavimento"];
    for (let f = 0; f < 6; f++) { const x0 = f * LX / 6; put("bed", sp, plano(rX(x0 + (f ? 0 : 1.2), 1.2, x0 + LX / 6 - (f === 5 ? 1.2 : 0), LY - 1.2), 0.2, { clase: "g3" }), { x: xs(x0 + 12), key: 10 + f }); }
    put("bed", sp, plano(rX(LX - 0.2, 49.4, XR + 0.1, 60.8), 0.2, { clase: "g3", borde: "lo" }), { x: xs(LX), key: 16 });
    // las lagunas vuelven a dibujarse arriba del pavimento con su borde verde
    const [a0, b0, a1, b1] = LAG1, [c0, d0, c1, d1] = LAG2;
    put("bed", sp, plano(rX(a0 - 1, b0 - 1, a1 + 1, b1 + 1), 0.21, { tono: 2, borde: "lo" }) + plano(rX(a0, b0, a1, b1), 0.215, { tono: 2, borde: "lo" }) + plano(rX(a0 + 2.6, b0 + 2.6, a1 - 2.6, b1 - 2.6), 0.22, { tono: 1, borde: "mid" }), { x: xs(16), key: 30 });
    let an = plano(rX(c0 - 1, d0 - 1, c1 + 1, d1 + 1), 0.21, { tono: 2, borde: "lo" });
    for (let i = 0; i < 7; i++) { const e = i * 2.2; an += plano(rX(c0 + e, d0 + e * 0.8, c1 - e, d1 - e * 0.8), 0.215 + i * 0.002, { tono: i % 2 ? 1 : 2, borde: i ? "lo" : "mid" }); }
    put("bed", sp, an + plano(rX(47.2, 78.6, 64.6, 85.2), 0.235, { clase: "glass", borde: "mid" }), { x: xs(55), key: 31 });
    put("lotl", sp, poli(LOTE, 0.24, { tone: "mid" }, true), { x: xs(70), key: 5, frac: 0.9 }); }
  // filas de cocheras: [x0, y0, eje ("x" | "y"), cantidad, fondo con signo]
  const FILAS = [[5.6, 58.1, "x", 3, 5.49], [17.0, 58.1, "x", 10, 5.49], [47.5, 58.1, "x", 10, 5.49],
    [17.0, 45.9, "x", 10, 5.49], [56.7, 45.9, "x", 3, 5.49], [69.7, 45.9, "x", 10, 5.49],
    [10.3, 16.6, "y", 10, 5.49], [98.6, 17.7, "y", 8, 5.49], [78.6, 62.1, "y", 11, 5.49],
    [91.5, 64.3, "y", 7, 5.49], [97.0, 64.3, "y", 7, 5.49], [87.9, 95.7, "x", 7, 5.49]];
  const HC = [[44.7, 45.9, "x", 3.66], [50.2, 45.9, "x", 3.66], [98.6, 39.6, "y", 3.66], [97.0, 83.5, "y", 3.66]];
  const est = [];
  { const si = S["Cordones e islas"], sc = S["Cocheras"];
    // islas en las puntas de cada fila
    const isl = [];
    for (const [x0, y0, ej, nn, fd] of FILAS) { const len = nn * 2.74;
      if (ej === "x") isl.push(rX(x0 - 2.2, y0, x0 - 0.1, y0 + fd), rX(x0 + len + 0.1, y0, x0 + len + 2.2, y0 + fd));
      else isl.push(rX(x0, y0 - 2.2, x0 + fd, y0 - 0.1), rX(x0, y0 + len + 0.1, x0 + fd, y0 + len + 2.2)); }
    isl.forEach((p, i) => { const c = centro(p); put("lotl", si, plano(p, 0.27, { tono: 1, borde: "mid" }), { x: xs(c[0]), key: 20 + i * 0.01 }); });
    build.isl = isl.map(centro);
    for (const [x0, y0, ej, nn, fd] of FILAS) { const l = [], len = nn * 2.74;
      if (ej === "x") { l.push([[x0, y0, 0.26], [x0 + len, y0, 0.26]], [[x0, y0 + fd, 0.26], [x0 + len, y0 + fd, 0.26]]); for (let i = 0; i <= nn; i++) l.push([[x0 + 2.74 * i, y0, 0.26], [x0 + 2.74 * i, y0 + fd, 0.26]]); for (let i = 0; i < nn; i++) est.push([x0 + 2.74 * i + 1.37, y0 + fd / 2, "x"]); }
      else { l.push([[x0, y0, 0.26], [x0, y0 + len, 0.26]], [[x0 + fd, y0, 0.26], [x0 + fd, y0 + len, 0.26]]); for (let i = 0; i <= nn; i++) l.push([[x0, y0 + 2.74 * i, 0.26], [x0 + fd, y0 + 2.74 * i, 0.26]]); for (let i = 0; i < nn; i++) est.push([x0 + fd / 2, y0 + 2.74 * i + 1.37, "y"]); }
      put("lotl", sc, lines(l, { tone: "hi" }), { x: xs(x0), key: 30 + x0 * 0.001 + y0 * 0.0001 }); }
    // cocheras accesibles con pasillo rayado
    for (const [x0, y0, ej, w] of HC) { const l = [], fd = 5.49;
      const r = ej === "x" ? rX(x0, y0, x0 + w, y0 + fd) : rX(x0, y0, x0 + fd, y0 + w);
      const pas = ej === "x" ? rX(x0 + w - 1.5, y0, x0 + w, y0 + fd) : rX(x0, y0 + w - 1.5, x0 + fd, y0 + w);
      for (let q = 0.4; q < fd; q += 0.6) l.push(ej === "x" ? [[x0 + w - 1.5, y0 + q, 0.28], [x0 + w, y0 + q, 0.28]] : [[x0 + q, y0 + w - 1.5, 0.28], [x0 + q, y0 + w, 0.28]]);
      put("lotl", sc, plano(r, 0.27, { clase: "acc", borde: "hi" }) + plano(pas, 0.275, { tono: 2, borde: "hi" }) + lines(l, { tone: "hi" }), { x: xs(x0), key: 40 + x0 * 0.001 }); }
    build.est = est; }
  // ---- veredas y terraza ----
  { const s = S["Veredas y terraza"];
    put("pad", s, plano(rX(25.15, 42.68, 93.73, 45.9), 0.3, { clase: "g1", borde: "mid" }) + lines(Array.from({ length: 22 }, (_, i) => [[25.15 + 3.05 * (i + 0.5), 42.68, 0.31], [25.15 + 3.05 * (i + 0.5), 45.9, 0.31]]), { tone: "faint" }), { x: xs(60), key: 70 });
    for (const [y0, y1] of [[8.5, 46.6], [65.7, 96.18]]) { const x0 = 139.73, x1 = 142.5, c = [(x0 + x1) / 2, (y0 + y1) / 2];
      const post = alLargo([[x1 - 0.2, y0 + 0.3], [x1 - 0.2, y1 - 0.3]], 1.6).map((q) => q.p);
      put("mid", s, pr(rX(x0, y0, x1, y1), 0, 0.45, { tone: "mid", className: "g2", crease: "lo" })
        + lines(post.map((p) => [[...p, 0.45], [...p, 1.4]]), { tone: "mid" }) + lines([[[...post[0], 1.4], [...post.at(-1), 1.4]]], { tone: "mid" }) + D_(post.map((p) => at([...p, 0.45])), { size: 0.4, tone: "mid" }),
      { x: xs(c[0]), key: kd(c[0], c[1], 0.5) }); } }
  // ---- plaza exterior de 1.000 SF ----
  { const s = S["Plaza exterior"], p = rX(129.6, 1.0, 139.7, 8.2), l = [];
    for (let x = 130.6; x < 139.6; x += 1.0) l.push([[x, 1.0, 0.33], [x, 8.2, 0.33]]);
    put("pad", s, plano(p, 0.32, { clase: "g1", borde: "mid" }) + lines(l, { tone: "faint" }), { x: xs(134), key: 80 });
    for (const x of [131.5, 135, 138]) put("mid", s, box(x - 0.9, 3.8, 1.8, 0.5, 0.32, 0.45, { tone: "hi", crease: "lo" }), { x: xs(x), key: kd(x, 4, 0.5) }); }
  // ---- paisajismo: árboles en las islas y en el frente, canteros sobre la terraza ----
  { const s = S["Paisajismo"];
    const arbol = (x, y, h = 6) => cyl(x, y, 0.2, 0.3, h * 0.35, { tone: "lo" }, 8) + cono(x, y, h * 0.3, 1.4, h * 0.7, { tone: "hi" });
    const pts = build.isl.filter((_, i) => i % 2 === 0).concat([[143, 3], [143, 30], [143, 64], [143, 80], [143, 100], [3, 3], [3, 30], [124, 100]]);
    pts.forEach(([x, y]) => put("mid", s, arbol(x, y), { x: xs(x), key: kd(x, y, 2), t0: tAt(s, xs(x)) }));
    for (const [y0, y1] of [[8.5, 46.6], [65.7, 96.18]]) { const ar = alLargo([[140.6, y0 + 1], [140.6, y1 - 1]], 1.8).map((q) => q.p);
      ar.forEach(([x, y]) => put("mid", s, cono(x, y, 0.45, 0.45, 0.7, { tone: "mid" }), { x: xs(x), key: kd(x, y, 0.8), t0: tAt(s, xs(x)) })); } }
  // ---- cartel monumento ----
  { const s = S["Cartel de acceso"], x = 143.3, y = 47.8;
    put("mid", s, box(x - 0.4, y - 1.5, 0.8, 3.0, 0.3, 0.5, { tone: "lo", crease: "lo" }) + box(x - 0.3, y - 1.3, 0.6, 2.6, 0.8, 1.5, { tone: "hi", crease: "lo" }) + box(x + 0.3, y - 1.0, 0.04, 2.0, 1.2, 0.8, acc), { x: xs(x), key: kd(x, y, 1) }); }

  // ---- unidad 01 en corte, ampliada 1,8 veces (u = oeste→este en la unidad; v = desde el muro de carga hacia el frente) ----
  const UL = UF, VL = 100 * FT, OP = [PED.x + 5, PED.y + 2.7];
  // la unidad 01 es la del extremo este: muro tilt-up a u = UL (cortado a 1,10 m), muro divisorio a u = 0
  const Wd = (u, v, z = 0) => [OP[0] + v * SC, OP[1] + u * SC, ZB + z * SC];
  const M = (u, v, lu, lv, z, h, st) => prisma(orientar([Wd(u, v), Wd(u + lu, v), Wd(u + lu, v + lv), Wd(u, v + lv)].map((p) => p.slice(0, 2))), ZB + z * SC, h * SC, st);
  const ML = (pairs, st) => lines(pairs.map(([a, b]) => [Wd(...a), Wd(...b)]), st);
  let orden = 0;
  const pon = (paso, svg, dt = 0, kk = null) => put("mid", S[paso], svg, { key: 1e5 + (kk ?? ++orden), t0: tAt(S[paso]) + dt, x: xs(OP[0]) });
  const ZTc = 6.15, PARc = 7.06, PARBc = 6.43, ALTOc = 8.33, ZFc = 0.13;
  // suelo cortado y suelo tratado
  pon("Desmonte y nivelación", M(-1.3, -1.3, UL + 2.6, VL + 2.6, -1.0, 0.9, { tone: "lo", className: "g4", crease: "lo" }) + ML([[[-1.3, VL + 1.3, -0.5], [UL + 1.3, VL + 1.3, -0.5]], [[UL + 1.3, -1.3, -0.5], [UL + 1.3, VL + 1.3, -0.5]]], { tone: "faint" }), 0, 1);
  pon("Suelo tratado", M(-0.4, -0.4, UL + 0.8, VL + 0.8, -0.1, 0.02, oscuro), 0, 2);
  // zapatas corridas bajo los muros y bases de 7' × 7' bajo las columnas HSS (a los tercios, sobre el eje divisorio)
  pon("Zapatas corridas", [M(-0.38, -0.38, UL + 0.76, 0.76, -0.5, 0.41, horm), M(UL - 0.38, 0.38, 0.76, VL - 0.76, -0.5, 0.41, horm), M(-0.38, VL - 0.38, UL + 0.76, 0.76, -0.5, 0.41, horm)].join(""), 0, 3);
  for (const f of [1 / 3, 2 / 3]) pon("Bases de columnas", M(-1.07, VL * f - 1.07, 2.13, 2.13, -0.71, 0.61, horm), f * 0.4, 4);
  // cloaca bajo la platea, del núcleo de baños hacia el frente
  pon("Agua y cloacas", hcyl(Wd(0.9, 24.6, -0.3), [1, 0, 0], 0.09 * SC, 6.2 * SC, { tone: "hi" }) + D_([at(Wd(0.9, 24.6, -0.3))], { size: 0.7, tone: "hi" }), 0, 5);
  // platea: completa, salvo una franja levantada sobre la base delantera para verla
  pon("Platea", M(0, 0, UL, VL, -0.0, ZFc, { tone: "hi", className: "g1", crease: "lo" })
    + ML([[[UL / 2, 0.01, ZFc + 0.002], [UL / 2, VL - 0.01, ZFc + 0.002]], ...[1, 2, 3, 4, 5].map((i) => [[0.01, VL * i / 6, ZFc + 0.002], [UL - 0.01, VL * i / 6, ZFc + 0.002]])], { tone: "faint" }), 0, 6);
  // muro divisorio del oeste (al fondo de la vista) con montantes; aparece con los muros divisorios
  { const mt = []; for (let v = 0.6; v < VL - 0.3; v += 0.6) mt.push([[0.1, v, ZFc], [0.1, v, ZTc - 0.9]]);
    pon("Muros divisorios", M(-0.08, 0.17, 0.08, VL - 0.34, ZFc, ZTc - 0.9 - ZFc, { tone: "hi", className: "g1", crease: "lo" }) + ML(mt, { tone: "faint" }), 0, 7); }
  // muro de carga con portón de 10' × 12', puerta de 3' y tablero
  { const pz = []; for (let z = 0.6; z < 3.7; z += 0.4) pz.push([[1.5, 0.18, z], [4.55, 0.18, z]]);
    pon("Izaje de paneles", M(0, 0, UL, 0.17, ZFc, 0.2, blanco) + M(0, 0, 1.5, 0.17, ZFc, PARBc - ZFc, blanco) + M(4.55, 0, UL - 4.55, 0.17, ZFc, PARBc - ZFc, blanco) + M(1.5, 0, 3.05, 0.17, 3.66 + ZFc, PARBc - 3.66 - ZFc, blanco), 0, 8);
    pon("Portones de carga", M(1.5, 0.05, 3.05, 0.1, ZFc, 3.66, oscuro) + ML(pz, { tone: "lo" }) + M(5.6, 0.17, 0.91, 0.04, ZFc, 2.03, { tone: "hi", crease: "lo" }), 0, 9);
    pon("Electricidad", M(4.75, 0.17, 0.5, 0.12, 1.3, 0.9, { tone: "mid", className: "dk", crease: "lo" }) + M(6.8, 0.17, 0.35, 0.1, 1.5, 0.5, { tone: "mid", className: "dk", crease: "lo" }), 0, 10); }
  // columnas HSS sobre el eje divisorio, viga maestra 36G y viguetas 26K10 cada 8'-4"
  for (const f of [1 / 3, 2 / 3]) pon("Columnas", M(-0.09, VL * f - 0.09, 0.18, 0.18, ZFc, ZTc - 0.95 - ZFc, acc), f * 0.4, 11);
  for (const f of [1 / 3, 2 / 3]) { const v = VL * f, w = [];
    for (let u = 0.3; u < UL - 0.3; u += 0.6) w.push([[u, v, ZTc - 0.9], [u + 0.3, v, ZTc - 0.1]], [[u + 0.3, v, ZTc - 0.1], [u + 0.6, v, ZTc - 0.9]]);
    pon("Vigas maestras", M(0, v - 0.06, UL, 0.12, ZTc - 0.98, 0.08, acc) + M(0, v - 0.06, UL, 0.12, ZTc - 0.12, 0.08, acc) + ML(w, { tone: "mid" }), f * 0.4, 12); }
  { let vj = ""; const w = [];
    for (const u of [0.1, 2.54, 5.08, UL - 0.1]) { vj += M(u - 0.04, 0.17, 0.08, VL - 0.34, ZTc - 0.58, 0.05, { tone: "hi", crease: "lo" }) + M(u - 0.04, 0.17, 0.08, VL - 0.34, ZTc - 0.08, 0.05, { tone: "hi", crease: "lo" });
      for (let v = 0.6; v < VL - 0.6; v += 0.9) w.push([[u, v, ZTc - 0.53], [u, v + 0.45, ZTc - 0.08]], [[u, v + 0.45, ZTc - 0.08], [u, v + 0.9, ZTc - 0.53]]); }
    pon("Viguetas", vj + ML(w, { tone: "lo" }), 0, 13); }
  // interiores: núcleo al frente (franja de 20'): 2 baños, recepción y oficina
  { const v0 = VL - 20 * FT, hT = 3.0;
    pon("Oficinas y baños", M(0.08, v0, UL - 0.25, 0.1, ZFc, hT, blanco) + M(2.6, v0, 0.1, 3.0, ZFc, hT, blanco) + M(0.08, v0 + 1.5, 2.52, 0.08, ZFc, hT, blanco), 0, 14);
    for (const v of [v0 + 0.7, v0 + 2.2]) pon("Oficinas y baños", cyl(...Wd(0.6, v).slice(0, 2), 0.2 * SC, ZB + ZFc * SC, 0.4 * SC, { tone: "hi" }, 12) + M(1.6, v - 0.25, 0.6, 0.5, ZFc, 0.85, blanco), 0.2, 15);
    pon("Oficinas y baños", M(0.08, v0 + 3.4, 3.6, 0.1, ZFc, hT, blanco) + M(3.6, v0 + 3.4, 0.1, VL - v0 - 3.6, ZFc, hT, blanco)
      + M(0.9, v0 + 4.3, 1.6, 0.7, ZFc, 0.75, { tone: "mid", crease: "lo" }) + M(4.6, v0 + 1.0, 2.2, 0.6, ZFc, 1.0, { tone: "mid", crease: "lo" }), 0.4, 16); }
  // muro tilt-up del este (lado a la vista) cortado a 1,10 m
  pon("Izaje de paneles", M(UL - 0.17, 0.17, 0.17, VL - 0.34, ZFc, 1.1, blanco) + ML([[[UL + 0.002, 6, ZFc], [UL + 0.002, 6, 1.1 + ZFc]], [[UL + 0.002, 12, ZFc], [UL + 0.002, 12, 1.1 + ZFc]], [[UL + 0.002, 18, ZFc], [UL + 0.002, 18, 1.1 + ZFc]], [[UL + 0.002, 24, ZFc], [UL + 0.002, 24, 1.1 + ZFc]]], { tone: "faint" }), 0.3, 17);
  // cubierta: chapa y membrana sobre los dos tercios del fondo; el tercio del frente queda abierto para ver la oficina
  { const ch = []; for (let u = 0.3; u < UL - 0.1; u += 0.3) ch.push([[u, 0.17, ZTc + 0.012], [u, VL * 2 / 3, ZTc + 0.012]]);
    pon("Chapa de techo", M(0, 0.17, UL, VL * 2 / 3 - 0.17, ZTc - 0.03, 0.03, { tone: "mid", className: "g2", crease: "none" }) + ML(ch, { tone: "faint" }), 0, 18);
    const sm = []; for (let v = 1.5; v < VL / 3 - 0.2; v += 1.5) sm.push([[0, v, ZTc + 0.07], [UL - 0.17, v, ZTc + 0.07]]);
    pon("Membrana", M(0, 0.17, UL - 0.17, VL / 3 - 0.17, ZTc, 0.06, { tone: "hi", className: "g1", crease: "none" }) + ML(sm, { tone: "faint" }), 0, 19); }
  // frente: panel alto de 27'-4" con vidriera de 11' × 10'-7", puerta de 3', cornisa y alero de 4'
  { const z0 = ZFc, gv = 1.22, w = 3.35, pd = gv + w + 0.76;
    pon("Izaje de paneles", M(0, VL - 0.17, gv, 0.17, z0, PARc - z0, blanco) + M(gv + w, VL - 0.17, pd - gv - w, 0.17, z0, PARc - z0, blanco) + M(pd + 0.91, VL - 0.17, UL - pd - 0.91, 0.17, z0, PARc - z0, blanco) + M(gv, VL - 0.17, pd + 0.91 - gv, 0.17, 3.23 + z0, PARc - 3.23 - z0, blanco), 0.5, 20);
    const par = []; for (let a = gv + w / 4; a < gv + w - 0.1; a += w / 4) par.push([[a, VL - 0.05, 0.6 + z0], [a, VL - 0.05, 3.23 + z0]]);
    pon("Vidrieras", M(gv, VL - 0.12, w, 0.06, 0.6 + z0, 2.63, vid) + ML(par, { tone: "mid" }) + M(gv, VL - 0.17, w, 0.17, z0, 0.6, ladr) + M(pd, VL - 0.12, 0.91, 0.06, z0, 3.23, vid), 0, 21);
    pon("Parapetos y cornisas", M(0, VL - 0.17, UL, 0.17, PARc - 0.3, ALTOc - PARc + 0.3, blanco)
      + M(-0.1, VL - 0.25, UL + 0.2, 0.42, ALTOc - 0.05, 0.3, { tone: "hi", crease: "lo" }) + M(-0.1, VL, UL + 0.2, 0.12, ALTOc - 3.15, 0.18, { tone: "hi", crease: "lo" }), 0, 22);
    pon("Aleros", M(0.3, VL, UL - 0.6, 1.22, 3.35, 0.16, acc), 0, 23); }
  // leader de la unidad 01 real al pedestal
  { const a = [25.15, 42.68], bb = [OP[0] + VL * SC + 3, PED.y + 3];
    put("lotl", S["Oficinas y baños"], grupo("lacc", lines([[[...a, 0.5], [...bb, ZP + 0.02]]], { tone: "mid", dashed: true })) + D_([at([...a, 0.5]), at([...bb, ZP + 0.02])], { size: 0.9, tone: "mid" }), { x: xs(a[0]), key: 95 }); }

  // ---- operación: autos en parte de las cocheras y un camión en el lado de carga ----
  const auto = (x, y, dir) => cajaGirada([x, y], dir, 4.4, 1.8, 0.45, 0.8, { tone: "hi", crease: "lo" }) + cajaGirada([x - dir[0] * 0.3, y - dir[1] * 0.3], dir, 2.2, 1.6, 1.25, 0.55, { tone: "mid", crease: "lo" });
  { const s = S["Plaza en operación"];
    build.est.forEach(([x, y, ej], i) => { if ((i * 7) % 10 < 5) { const dir = ej === "x" ? [0, 1] : [1, 0]; put("mid", s, auto(x, y, dir), { x: xs(x), key: kd(x, y, 1), t0: tAt(s, xs(x)) + (i % 5) * 0.1 }); } });
    const cx = 108.5, cy = 75;
    put("mid", s, cajaGirada([cx, cy], [0, 1], 7.5, 2.4, 1.0, 2.8, { tone: "hi", crease: "lo" }) + cajaGirada([cx, cy - 4.8], [0, 1], 2.2, 2.3, 0.7, 2.2, { tone: "mid", crease: "lo" }), { x: xs(cx), key: kd(cx, cy, 2), t0: tAt(s, xs(cx)) + 0.4 }); }

  // ---- máquinas de obra (circulan por la calle frente al edificio 1 y el acceso) ----
  const veh = {};
  const box2 = box;
  const rueda = (x, y, r = 0.9) => Sd(G.disc(0, 0.5, r, G.frameAlong([x, y, r], [0, 1, 0]), P), { tone: "lo" });
  veh.topadora = box2(-3, -1.8, 6, 3.6, 0.9, 1.6, { tone: "mid" }) + box2(-1.6, -1.4, 2.6, 2.8, 2.5, 2.0, { tone: "hi", crease: "lo" }) + box2(3.2, -2.4, 0.5, 4.8, 0.4, 1.9, { tone: "lo" }) + box2(-3.2, -2.2, 6.4, 0.7, 0.3, 1.0, { tone: "lo" }) + box2(-3.2, 1.5, 6.4, 0.7, 0.3, 1.0, { tone: "lo" });
  veh.retro = box2(-2.6, -1.3, 5.2, 2.6, 0.9, 1.4, { tone: "mid" }) + box2(-1.2, -1.1, 2.2, 2.2, 2.3, 2.0, { tone: "hi", crease: "lo" }) + bar([1.4, 0, 2.6], [5.2, 0, 5.4], 0.45, 0.6, [0, 1, 0], { tone: "mid" }) + bar([5.2, 0, 5.4], [7.2, 0, 1.2], 0.4, 0.5, [0, 1, 0], { tone: "lo" }) + rueda(-1.8, -1.6) + rueda(1.6, -1.6);
  veh.mixer = box2(-4.6, -1.2, 9, 2.4, 0.9, 0.6, { tone: "lo" }) + Sd(G.solidOf([[0, 0.6], [0.7, 1.35], [3.6, 1.35], [5.4, 0.7], [5.5, 0.01]], G.frameAlong([-1.9, 0, 2.6], unit([1, 0, 0.3])), P), { tone: "hi" }) + box2(-4.6, -1.2, 2.2, 2.4, 1.5, 2.0, { tone: "hi", crease: "lo" }) + rueda(-3.6, -1.4) + rueda(2.2, -1.4) + rueda(3.4, -1.4);
  // grúa sobre orugas de 300 t (S1.01): orugas, cabina y pluma reticulada
  veh.grua = box2(-4, -2.6, 8, 1.2, 0.2, 1.2, { tone: "lo" }) + box2(-4, 1.4, 8, 1.2, 0.2, 1.2, { tone: "lo" }) + box2(-3, -1.8, 6, 3.6, 1.4, 1.8, { tone: "mid", crease: "lo" }) + box2(1.2, -1.6, 1.8, 1.4, 3.2, 1.6, { tone: "hi", crease: "lo" })
    + bar([0, -1.5, 3.4], [0, -13, 21], 0.7, 0.7, [1, 0, 0], { tone: "hi" }) + Ln(k.segment([0, -13, 21], [0, -13.6, 9], P), { tone: "mid" }) + box2(-0.6, -14.2, 1.2, 1.2, 8.0, 1.0, { tone: "lo", crease: "none" });
  veh.camion = box2(-6.8, -1.3, 13.5, 2.6, 1.3, 3.0, { tone: "hi", crease: "lo" }) + box2(7.0, -1.25, 2.6, 2.5, 0.9, 2.8, { tone: "mid", crease: "lo" }) + rueda(-5, -1.4) + rueda(-3.6, -1.4) + rueda(7.6, -1.4);
  veh.auto = box2(-2.2, -0.9, 4.4, 1.8, 0.45, 0.8, { tone: "hi", crease: "lo" }) + box2(-1.3, -0.8, 2.2, 1.6, 1.25, 0.55, { tone: "mid", crease: "lo" });
  const TR = [["topadora", "Desmonte y nivelación"], ["retro", "Lagunas de retención"], ["retro", "Zapatas corridas"], ["mixer", "Platea"], ["mixer", "Colado de paneles"], ["grua", "Izaje de paneles"], ["grua", "Vigas maestras"],
    ["camion", "Chapa de techo"], ["camion", "Vidrieras"], ["mixer", "Veredas y terraza"], ["camion", "Pavimento"], ["auto", "Plaza en operación"], ["camion", "Plaza en operación"]];
  const yv = 53.5, yw = 56.5;
  const tracks = TR.map(([v, st], i) => { const s = S[st], ida = i % 2 === 0; return { v, y: ida ? yv : yw, m: 0, x0: ida ? 8 : XR + 8, x1: ida ? XR + 8 : 8, t0: START[s], t1: START[s] + STEPS[s][2], a: START[s] + 0.12 + (i % 3) * 0.1, b: START[s] + STEPS[s][2] * 0.85 }; });
  const vx = k.axisVector(P, [1, 0, 0]), vy = k.axisVector(P, [0, 1, 0]), vz = k.axisVector(P, [0, 0, 1]);
  return { P, base: base.join(""), parts, veh, tracks, vx, vy, vz, largo: L, START, TOTAL, width, height };
}
