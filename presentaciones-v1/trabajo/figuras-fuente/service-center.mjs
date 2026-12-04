// PIVM Service Center (Ruta 17 km 5, Añelo, Neuquén) en estilo anatomy: los locales comerciales y la estación de servicio
// sobre el frente del Parque Industrial Vaca Muerta, armándose por rubros de obra, con un local tipo en corte ampliado
// 4 veces sobre un pedestal.
// Es un PROYECTO (inicio 2027): no hay cómputo ni cronograma. Las tarjetas llevan solo superficies y cantidades del
// brochure o del anteproyecto, o «sin dato».
// Planta de locales, cocheras y predio: «03. LOTES FRENTE.pdf» (Legajo PIVM, «Proyecto planta frente, lotes A-B-C» y
// «Planta tipo» de 8,00 × 15,00 m), medida con las cotas de 72,00, 36,00, 15,00, 9,00 y 7,50 m. Ubicación sobre la
// colectora e ingreso principal: «01. LOTES FRENTE.pdf» y masterplan del brochure (p. 10). Estación de servicio:
// «anteproyecto_Estación_servicios.pdf» (anteproyecto de distribución, lote de 7.850 m²). Sin precios, montos ni avances.
// Lo que no sale de una fuente está en DEDUCIDAS / SIN_DATO.
import { k, G, tiempos, herramientas, piezas, alLargo, unit, areaPoli } from "./comun.mjs";

export const ID = "pivm-service-center", TITULO = "PIVM Service Center";
export const ACENTO = "#2C3E50", ACENTO_CARAS = ["#3D5871", "#2C3E50"];      // azul petróleo del brochure del PIVM
export const ETIQUETA = "PIVM Service Center, Añelo: tira de locales comerciales con estacionamiento y estación de servicio sobre la colectora de la Ruta 17, armándose por rubros de obra, con un local tipo en corte.";
export const VISTA = { w: 1600, h: 720 };
export const TRAZO = 0.7;

export const STEPS = [
  ["Predio sobre la colectora", "Lotes de frente A, B y C del parque, sobre la colectora de la Ruta 17 en el km 5: unos 6.000 m² de tierra (estimación del brochure).", 2.8],
  ["Replanteo", "Tira de 9 locales de 72,00 × 15,00 m y bloque de 36,00 × 7,50 m, a 5 m del fondo (planta «Lotes frente» y retiros del brochure).", 2.6],
  ["Limpieza y nivelación", "Volumen de suelo: sin dato.", 2.2],
  ["Excavación y bases", "Tipo y medidas de las fundaciones: sin dato (se definen en el proyecto definitivo).", 2.4],
  ["Platea y contrapiso", "1.080 m² bajo la tira de locales (72,00 × 15,00 m). Espesor: sin dato.", 2.4],
  ["Columnas", "Ejes cada 8,00 m: 10 líneas de columnas para los 9 locales (planta tipo). Material: sin dato.", 2.6],
  ["Vigas y entrepisos", "Locales de 240 m² con doble planta opcional y escalera en cada local (brochure y planta tipo).", 2.8],
  ["Cubierta", "Cubierta plana con alero al frente, según el render del brochure. Superficie y material: sin dato.", 2.6],
  ["Medianeras y muros", "Medianeras cada 8,00 m y muro de fondo hacia el parque (planta tipo).", 2.6],
  ["Frentes vidriados", "Vidrieras y puerta doble hacia el estacionamiento y la colectora (planta tipo y render).", 2.6],
  ["Bloque de 4 módulos", "36,00 × 7,50 m en 4 módulos de 9,00 m de frente (planta «Lotes frente»).", 2.6],
  ["Agua y cloacas", "Redes de agua y de cloacas del parque (brochure); 2 baños al fondo de cada local (planta tipo).", 2.4],
  ["Electricidad y fibra", "Red eléctrica, fibra óptica y alumbrado público del parque (brochure). Potencia: sin dato.", 2.4],
  ["Interiores", "Núcleo de fondo con escalera y 2 baños, y salón libre de 8,00 m de frente (planta tipo).", 2.8],
  ["Playa de estacionamiento", "Pavimento de la playa: superficie y paquete sin dato.", 2.4],
  ["Cocheras", "60 cocheras (brochure): una fila contra la colectora y dos grupos en la punta norte (planta).", 2.6],
  ["Accesos desde la colectora", "Frente directo al bypass entre la Ruta 7 y la Ruta 17 (brochure). Cantidad de accesos: sin dato.", 2.2],
  ["Estación · predio", "Lote de 7.850 m² frente al ingreso principal del parque (anteproyecto).", 2.6],
  ["Estación · tanques", "Posible ubicación de tanques enterrados en fosas de 2,50 × 10,00 m (anteproyecto). Capacidad: sin dato.", 2.6],
  ["Estación · playa de hormigón", "Playa con rejilla perimetral (anteproyecto). Espesor: sin dato.", 2.4],
  ["Estación · shop y cocina", "Shop y cocina de 234 m² (15,00 × 15,60 m), baños de 48 m², depósito de 42 m² y playeros de 63 m².", 3.0],
  ["Estación · surtidores de autos", "400 m²: dos calles de 5,00 m entre islas de 1,00 m, separadas 7,00 m, con 3 posiciones de 7,00 m.", 2.8],
  ["Estación · surtidores de camiones", "195 m² en una calle de 7,00 m.", 2.4],
  ["Estación · cubiertas", "490 m² semicubiertos y 764 m² construidos en toda la estación (anteproyecto).", 2.8],
  ["Estación · boxes y lubricentro", "Boxes y lubricentro al fondo del lote (anteproyecto). Superficie: sin dato.", 2.6],
  ["Estación · estacionamiento", "Cocheras a 60° a los dos lados del shop (anteproyecto). Cantidad: sin dato.", 2.4],
  ["Retiros y cerco de fondo", "Retiros mínimos de 5 m; FOS 0,50 y FOT 0,80 (indicadores urbanísticos del brochure).", 2.4],
  ["Locales en operación", "15 locales: 9 de 240 m² con doble planta opcional y 6 de 120 m², unos 3.000 m² cubiertos (brochure).", 3.2],
  ["Estación en operación", "Estación de servicio con parador para autos, flotas y camiones, en el ingreso al parque (brochure).", 3.4],
];
const { START, TOTAL, S } = tiempos(STEPS);

export const GROUPS = [
  ["terreno", "Predio", "Lotes de frente A, B y C (unos 6.000 m²) y lote de 7.850 m² de la estación, con 5 m de retiro."],
  ["fundaciones", "Fundaciones", "Bases y platea de la tira de 72,00 × 15,00 m. Tipo y medidas: sin dato."],
  ["estructura", "Estructura", "Columnas cada 8,00 m, vigas y entrepiso de la doble planta opcional."],
  ["cubierta", "Cubierta", "Cubierta plana con alero al frente (render del brochure)."],
  ["cerramientos", "Cerramientos", "Medianeras cada 8,00 m, muro de fondo, vidrieras y el bloque de 4 módulos de 9,00 × 7,50 m."],
  ["instalaciones", "Instalaciones", "Agua, cloacas, electricidad y fibra óptica desde las redes del parque."],
  ["interiores", "Interiores", "Escalera y 2 baños al fondo de cada local (planta tipo)."],
  ["playa", "Estacionamiento", "Playa con 60 cocheras y accesos desde la colectora."],
  ["estacion", "Estación de servicio", "Shop de 234 m², surtidores de autos (400 m²) y de camiones (195 m²), tanques, boxes y lubricentro."],
  ["operacion", "Operación", "Autos en las cocheras y camiones cargando en la estación."],
];
export const EXPLODE = { terreno: [0, 0, -14], fundaciones: [0, 0, -7], instalaciones: [0, 0, -3], estructura: [0, 0, 4], interiores: [0, 0, 10], cerramientos: [0, 0, 18], cubierta: [0, 0, 32], playa: [0, 0, -2], estacion: [0, 0, 8], operacion: [0, 0, 12] };
const GRUPO = ["terreno", "terreno", "terreno", "fundaciones", "fundaciones", "estructura", "estructura", "cubierta", "cerramientos", "cerramientos", "cerramientos",
  "instalaciones", "instalaciones", "interiores", "playa", "playa", "playa", "estacion", "estacion", "estacion", "estacion", "estacion", "estacion", "estacion", "estacion", "estacion",
  "terreno", "operacion", "operacion"];
const grupoDe = (step) => GRUPO[step];

export const TIRA = [1, 4, 5, 7, 9, 15, 23, 28];
export const CORTE = "Atrás a la derecha, un local tipo de 8,00 × 15,00 m en corte, ampliado 4 veces y visto de costado: suelo, bases y platea, columnas y vigas, entrepiso de la doble planta, escalera de zancas, baños, cubierta, vidriera con alero. Los dos tramos de placa se unen con una línea de corte: entre los locales y el ingreso se saltean unos 74 m de lotes D y E.";
export const FICHA = [
  ["Superficie del predio", "6.000 m²", "Ficha web y brochure (estimación)"],
  ["Locales cubiertos", "3.000 m²", "Ficha web y brochure (estimación)"],
  ["Locales", "15", "9 de 240 m² y 6 de 120 m² (brochure)"],
  ["Local tipo", "8,00 × 15,00 m", "Planta tipo del brochure y del legajo"],
  ["Cocheras", "60", "Brochure"],
  ["Estación de servicio", "7.850 m²", "Lote del anteproyecto"],
];
export const FUENTES = [
  "Tira de 9 locales (72,00 × 15,00 m), bloque de 36,00 × 7,50 m en 4 módulos de 9,00 m, filas y grupos de cocheras y forma del predio: «03. LOTES FRENTE.pdf» (Técnica PIVM, 03_Legajo, «Proyecto planta frente, lotes A-B-C»). La misma planta está en el brochure (p. 11).",
  "Local tipo de 8,00 × 15,00 m con escalera, 2 baños y puerta doble al frente: «Planta tipo» de la misma lámina.",
  "Ubicación sobre la colectora de la Ruta 17 y frente al ingreso principal: «01. LOTES FRENTE.pdf» y masterplan del brochure (p. 10).",
  "Estación de servicio: «anteproyecto_Estación_servicios.pdf» (Técnica PIVM, 03_Legajo, 4_Estación_de_servicios): lote de 7.850 m², 764 m² construidos, 490 m² semicubiertos, shop y cocina de 234 m² (15,00 × 15,60 m), baños de 48 m², depósito de 42 m², playeros de 63 m², surtidores de autos (400 m²) y de camiones (195 m²), posibles tanques, bocas de pozo, rejilla perimetral, boxes y lubricentro.",
  "6.000 m² de tierra, 3.000 m² cubiertos de locales, 60 cocheras, 9 locales de 240 m² (doble planta opcional) y 6 de 120 m², FOS, FOT y retiros, redes de servicio: brochure «pivm-service-center.pdf» (p. 5, 8, 13 y 14), con la nota «estimaciones que deberán ajustarse a proyecto definitivo».",
  "Cubierta plana con alero al frente y vidrieras: render del brochure (p. 5 y 8), usado solo como apoyo de forma.",
];
export const DEDUCIDAS = [
  "Escala de la planta «03. LOTES FRENTE»: unos 15,2 px por metro en el recorte usado, tomada de las cotas de 72,00 y 36,00 m (las dos difieren en un 10 %; manda la cota escrita).",
  "Predio de los locales: triángulo entre el fondo de los lotes del parque (paralelo a la tira, a 5 m del muro de fondo), la colectora y el borde sur del lote C. Mide unos 4.800 m² dibujado, contra 6.000 m² del brochure.",
  "La tira de locales y el bloque están girados 13,8° respecto de la colectora, como en la planta; el bloque de 36 m sigue a la tira, alineado con su fondo.",
  "Cocheras: 60 del brochure repartidas como en la planta: 27, 13 y 6 en la fila contra la colectora y grupos de 2 × 4 y 2 × 3 en la punta norte. Cochera de 2,50 × 5,00 m.",
  "Accesos desde la colectora: en los dos cortes de la fila de cocheras de la planta.",
  "Separación entre el lote C y el ingreso principal (lotes D y E): unos 74 m, y ancho del ingreso: unos 25 m, medidos sobre «01. LOTES FRENTE» con el lote C como escala.",
  "Estación: escala de 14 px por metro sobre el anteproyecto (cota de 15,00 m del shop, verificada con las de 7,00 m). Lote de 49 × 147 m con el lado largo sobre la colectora.",
  "Cubierta de surtidores de autos: 20,90 × 19,10 m para dar los 400 m²; de camiones: 7,00 × 28,00 m (196 m², 195 en el anteproyecto). Columnas sobre las islas.",
  "Un surtidor por isla en cada posición de 7,00 m: 12 en autos y 8 en camiones.",
  "Trazas de agua, cloaca, electricidad y fibra: esquemáticas, desde la colectora hasta el fondo de cada local; columnas de alumbrado cada 30 m sobre la línea municipal (el brochure solo dice «alumbrado público»).",
  "Cerco de fondo: las líneas con marcas × de las dos plantas se leen como alambrado; postes cada 4 m y 1,90 m de alto, sin dato.",
  "Corte: entrepiso de 4,40 m de fondo y escalera que sube hacia el frente (la planta tipo no indica el sentido); bases, vigas de fundación y platea esquemáticas.",
];
export const SIN_DATO = [
  "Alturas: se dibujan 7,00 m al borde de la cubierta de los locales, entrepiso a +3,50 m, 4,00 m el bloque de módulos, 4,50 m el shop, 5,00 m los boxes y 5,50 a 6,50 m las cubiertas de surtidores.",
  "Fundaciones, platea, estructura y cubierta: tipo, material y medidas (se dibujan esquemáticas en el corte).",
  "Ubicación de los 6 locales de 120 m² del brochure: la planta del legajo muestra en su lugar un bloque de 4 módulos de 9,00 × 7,50 m (67,5 m² cada uno). Se dibuja la planta.",
  "Superficie y paquete del pavimento de la playa y de la estación.",
  "Capacidad de los tanques (el anteproyecto los marca como «posible ubicación»).",
  "Superficie de boxes y lubricentro, y cantidad de cocheras de la estación.",
  "Potencia eléctrica y longitudes de las redes.",
  "Cronograma de obra: no hay; el orden de los pasos es el habitual por rubros.",
];

// ---------------- geometría (metros). x a lo largo de la colectora hacia el norte; y hacia la colectora ----------------
const YC = 41.2;                                  // línea municipal sobre la colectora
const A = [0.971, 0.238], E = [-0.238, 0.971];    // ejes de la tira de locales (girada 13,8°)
const Ws = (a, b) => [a * A[0] + b * E[0], a * A[1] + b * E[1]];
const rS = (a0, b0, a1, b1) => [Ws(a0, b0), Ws(a1, b0), Ws(a1, b1), Ws(a0, b1)];
// La estación y el ingreso van en un segundo tramo de placa, detrás: en el terreno siguen hacia el sur después de unos
// 74 m de lotes D y E vacíos, que se saltean con una línea de corte. SX y SY solo corren ese tramo en el dibujo.
const SX = 200, SY = -98;
const XN = -113 + SX, YW = YC - 49 + SY, YCB = YC + SY;    // estación: borde norte del lote, fondo y colectora del tramo
const Wt = (s, t) => [XN - s, YW + t];
const rT = (s0, t0, s1, t1) => [Wt(s0, t0), Wt(s1, t0), Wt(s1, t1), Wt(s0, t1)];
const rX = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
const PRED = [[-14.2, YC], [-2.7, -5.8], [189, YC]];                     // lotes A-B-C
const yFondo = (x) => -5.8 + (x + 2.7) * (47 / 191.7);
export const L = 262;
const X0 = -66;
const PA = { x: -26, y: -30, w: 222, d: 88, r: 4 };                                        // tramo norte: locales
const PB = { x: XN - 153, y: YW - 4, w: 190, d: YCB + 20 - (YW - 4), r: 4 };               // tramo sur: estación e ingreso
const orientar = (p) => (areaPoli(p) < 0 ? [...p].reverse() : p);
const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const centro = (p) => [p.reduce((t, q) => t + q[0], 0) / p.length, p.reduce((t, q) => t + q[1], 0) / p.length];

export function build({ width = 1600, height = 720, azimuth = 74, elevation = 29, pad = 10 } = {}) {
  const PED = { x: 112, y: -28, w: 78, d: 48 }, ZP = 0.8, SC = 4, ZB = ZP + 1.0 * SC;
  const altos = [[PED.x, PED.y, ZB + 8 * SC], [PED.x + PED.w, PED.y, ZB + 8 * SC], [PED.x, PED.y + PED.d, ZB + 8 * SC]];
  const P = k.fitProjection([...k.boxCorners(PA, -6, 0), ...k.boxCorners(PB, -6, 0), ...altos], width, height, { pad, azimuth, elevation });
  const T = herramientas(P);
  const { at, Sd, Ln, D_, depth, box, bar, prisma, cajaGirada, lines, poli, cyl, hcyl, plano, grupo } = T;
  const V = G.viewOf(P);
  const LAYER = { ground: -9e6, earth: -8e6, bed: -7e6, pad: -6e6, lotl: -5e6, net: -4e6, mid: 0, top: 8e6 };
  const { parts, put, tAt } = piezas({ STEPS, START, LAYER, grupoDe, largo: L });
  const kd = (x, y, z = 0) => depth([x, y, z]);
  const xs = (x) => x - X0;                                  // posición del barrido
  const pr = (pts, z, h, st) => prisma(orientar(pts), z, h, st);
  const vid = { tone: "lo", className: "glass", crease: "none" };
  const acc = { tone: "mid", className: "acc", crease: "lo" };

  // ---- base: dos tramos de placa unidos por la línea de corte, colectora, ingreso principal y pedestal del corte ----
  const base = [];
  const placa = (Q) => { base.push(`<path class="iso-halo" d="${k.haloOf(Q, -9, 5, P)}"/>`);
    for (const [x, y] of k.corners(Q, 8).sort((a, b) => kd(...a) - kd(...b))) base.push(Sd(k.cylinder(x, y, 4, -9, 3, P, 24), { tone: "lo" }));
    base.push(Sd(k.slabOf(Q, -6, 6, P, 8, 1.2), { tone: "mid" }), Ln(k.planOutline(k.insetPlan(Q, 3), 0, P, 3), { tone: "lo" }), D_(k.corners(Q, 1.6).map(([x, y]) => at([x, y, 0])), { size: 0.9 })); };
  placa(PB); placa(PA);
  // regla cada 10 m al frente del tramo de los locales
  { const yr = PA.y + PA.d - 5.4, t = k.topTicks(PA.x + 6, PA.x + PA.w - 6, 10, 5, yr, 0.2, [1.4, 3.0], P);
    base.push(Sd(k.slabOf({ x: PA.x + 4, y: yr, w: PA.w - 8, d: 3.6, r: 0.3 }, 0, 0.2, P, 2), { tone: "lo", crease: "none" }), Ln(t.minor, { tone: "lo" }), Ln(t.major, { tone: "mid" })); }
  // colectora (calzada con eje) y banquina en cada tramo; ingreso principal que la cruza en el tramo sur
  const colectora = (Q, yc) => { const xa = Q.x + 3, xb = Q.x + Q.w - 3;
    base.push(plano(rX(xa, yc + 1.5, xb, yc + 3), 0.03, { tono: 2 }), plano(rX(xa, yc + 3, xb, yc + 11), 0.05, { clase: "g3" }), poli([[xa, yc + 7], [xb, yc + 7]], 0.08, { tone: "faint", dashed: true })); };
  colectora(PA, YC); colectora(PB, YCB);
  { const y0 = PB.y + 3, y1 = PB.y + PB.d - 3;
    base.push(plano(rX(XN, y0, XN + 25, YCB + 3), 0.05, { clase: "g3" }), plano(rX(XN, YCB + 11, XN + 25, y1), 0.05, { clase: "g3" }), poli([[XN + 12.5, y0], [XN + 12.5, y1]], 0.09, { tone: "faint", dashed: true })); }
  // línea de corte de continuidad: zigzag de borde a borde en el extremo sur de los locales y en el norte del ingreso
  const zigzag = (x, y0, y1, ym) => poli([[x, y0], [x, ym - 2.4], [x - 1.6, ym - 0.8], [x + 1.6, ym + 0.8], [x, ym + 2.4], [x, y1]], 0.1, { tone: "mid" });
  base.push(zigzag(PA.x + 5, PA.y + 3, PA.y + PA.d - 3, YC - 22), zigzag(PA.x + 7.5, PA.y + 3, PA.y + PA.d - 3, YC - 22));
  base.push(zigzag(PB.x + PB.w - 7.5, PB.y + 3, PB.y + PB.d - 3, YCB - 22), zigzag(PB.x + PB.w - 5, PB.y + 3, PB.y + PB.d - 3, YCB - 22));
  base.push(k.faceTextSvg(k.topMatrix([PA.x + 10, PA.y + 7], 0.02, P, "x"), "CORTE · SE SALTEAN 74 M DE LOTES D Y E", { size: 2.6, tone: "mid" })
    + k.faceTextSvg(k.topMatrix([PA.x + 10, PA.y + 11], 0.02, P, "x"), "AL SUR SIGUEN EL INGRESO Y LA ESTACIÓN (TRAMO DE ATRÁS)", { size: 2.0, tone: "lo" }));
  base.push(k.faceTextSvg(k.topMatrix([PB.x + 6, PB.y + PB.d - 8.6], 0.02, P, "x"), "TRAMO SUR · ESTACIÓN DE SERVICIO E INGRESO PRINCIPAL", { size: 2.6, tone: "mid" })
    + k.faceTextSvg(k.topMatrix([PB.x + 6, PB.y + PB.d - 5], 0.02, P, "x"), "CORTE AL NORTE · 74 M DE LOTES D Y E HASTA LOS LOCALES", { size: 2.0, tone: "lo" }));
  // pedestal del local ampliado
  base.push(box(PED.x, PED.y, PED.w, PED.d, 0, ZP, { tone: "lo", crease: "lo" })
    + k.faceTextSvg(k.topMatrix([PED.x + 3, PED.y + PED.d - 6.4], ZP + 0.02, P, "x"), "LOCAL TIPO EN CORTE, VISTO DE COSTADO", { size: 2.8, tone: "mid" })
    + k.faceTextSvg(k.topMatrix([PED.x + 3, PED.y + PED.d - 2.4], ZP + 0.02, P, "x"), "8,00 × 15,00 M · AMPLIADO 4 VECES", { size: 2.4, tone: "lo" }));

  // ---- 0 Predio: estacas en los vértices y en el lote de la estación ----
  { const s = S["Predio sobre la colectora"], fuera = START[S["Playa de estacionamiento"]];
    put("ground", s, plano(PRED, 0.1, { tono: 3 }), { x: xs(80), key: 1, t0: 0 });
    PRED.forEach(([x, y]) => put("mid", s, box(x - 0.4, y - 0.4, 0.8, 0.8, 0, 2.4, { tone: "hi" }), { x: xs(x), key: kd(x, y, 1), t1: fuera }));
    put("lotl", s, poli(PRED, 0.3, { tone: "lo", dashed: true }, true), { x: xs(0), t1: fuera, frac: 0.2 }); }
  // ---- 1 Replanteo: ejes de los locales y del bloque ----
  { const s = S["Replanteo"], fuera = START[S["Platea y contrapiso"]];
    const ejes = []; for (let i = 0; i <= 9; i++) ejes.push([[...Ws(8 * i, -1), 0.3], [...Ws(8 * i, 16), 0.3]]);
    for (let i = 0; i <= 4; i++) ejes.push([[...Ws(72 + 9 * i, -1), 0.3], [...Ws(72 + 9 * i, 8.5), 0.3]]);
    ejes.push([[...Ws(-1, 0), 0.3], [...Ws(109, 0), 0.3]], [[...Ws(-1, 15), 0.3], [...Ws(73, 15), 0.3]], [[...Ws(71, 7.5), 0.3], [...Ws(109, 7.5), 0.3]]);
    put("lotl", s, lines(ejes, { tone: "lo" }) + D_(ejes.flatMap(([a, b]) => [at(a), at(b)]), { size: 0.55, tone: "hi" }), { x: xs(40), key: 2, t1: fuera }); }
  // ---- 2 Limpieza: matas que se retiran en franjas ----
  { const s = S["Limpieza y nivelación"];
    for (let f = 0; f < 6; f++) { const x0 = -14 + f * 34, x1 = x0 + 34, matas = [];
      for (let a = 0; a < 26; a++) { const px = x0 + 1 + ((a * 13.7) % 32), py = -4 + ((a * 23.3 + f * 7) % 44);
        if (py > yFondo(px) + 1.5 && py < YC - 1.5 && px > -12 && py > yFondo(px + 2) + 1.5) matas.push([[px, py, 0.12], [px + 0.8, py + 0.3, 1.2]], [[px + 0.9, py, 0.12], [px + 0.45, py + 0.2, 1.4]]); }
      put("ground", s, lines(matas, { tone: "lo" }), { key: 2 + f, t0: 0, t1: tAt(s, xs(x0 + 17)) });
    }
    put("earth", s, plano(PRED, 0.14, { tono: 1 }), { x: xs(80), key: 3 }); }

  // ---- tira de locales y bloque ----
  const TIRA_P = rS(0, 0, 72, 15), BLOQ_P = rS(72, 0, 108, 7.5);
  const cT = centro(TIRA_P), cB = centro(BLOQ_P);
  const HL = 7.0, HB = 4.0, ZF = 0.3;
  // keys por nivel: base del bloque + escalón
  const kT = (n) => kd(cT[0], cT[1], 0) + n, kB = (n) => kd(cB[0], cB[1], 0) + n;
  { const s3 = S["Excavación y bases"], s4 = S["Platea y contrapiso"];
    put("bed", s3, plano(rS(-0.6, -0.6, 72.6, 15.6), 0.16, { clase: "g2", borde: "lo" }) + plano(rS(71.4, -0.6, 108.6, 8.1), 0.16, { clase: "g2", borde: "lo" }), { x: xs(cT[0]), key: 1 });
    const bases = [];
    for (let i = 0; i <= 9; i++) for (const b of [0.2, 14.8]) bases.push(Ws(8 * i + (i === 0 ? 0.2 : i === 9 ? -0.2 : 0), b));
    for (let i = 0; i <= 4; i++) for (const b of [0.2, 7.3]) bases.push(Ws(72 + 9 * i + (i === 4 ? -0.2 : 0), b));
    bases.forEach((p) => put("pad", s3, cajaGirada(p, A, 1.2, 1.2, 0.16, 0.18, { tone: "mid", crease: "none" }), { x: xs(p[0]), key: kd(p[0], p[1], 0) }));
    put("pad", s4, pr(TIRA_P, 0.16, ZF - 0.16, { tone: "hi", className: "g1", crease: "lo" }) + pr(BLOQ_P, 0.16, ZF - 0.16, { tone: "hi", className: "g1", crease: "lo" }), { x: xs(cT[0]), key: 50 });
    const jt = []; for (let i = 1; i < 18; i++) jt.push([[...Ws(4 * i, 0), ZF + 0.01], [...Ws(4 * i, 15), ZF + 0.01]]);
    jt.push([[...Ws(0, 7.5), ZF + 0.01], [...Ws(72, 7.5), ZF + 0.01]]);
    put("pad", s4, lines(jt, { tone: "faint" }), { x: xs(cT[0]), key: 51 }); }
  { const s = S["Columnas"], sv = S["Vigas y entrepisos"];
    for (let i = 0; i <= 9; i++) for (const b of [0.2, 14.8]) { const a = 8 * i + (i === 0 ? 0.2 : i === 9 ? -0.2 : 0), p = Ws(a, b);
      put("mid", s, cajaGirada(p, A, 0.35, 0.35, ZF, HL - ZF - 0.5, { tone: "mid", crease: "lo" }), { x: xs(p[0]), key: kT(-30) + (kd(p[0], p[1]) - kd(...cT)) * 0.001 }); }
    for (let i = 0; i <= 4; i++) for (const b of [0.2, 7.3]) { const p = Ws(72 + 9 * i + (i === 4 ? -0.2 : 0), b);
      put("mid", s, cajaGirada(p, A, 0.3, 0.3, ZF, HB - ZF - 0.4, { tone: "mid", crease: "lo" }), { x: xs(p[0]), key: kB(-30) + (kd(p[0], p[1]) - kd(...cB)) * 0.001 }); }
    // vigas perimetrales y transversales
    const vg = []; for (const b of [0.2, 14.8]) vg.push(cajaGirada(Ws(36, b), A, 72, 0.35, HL - 0.5, 0.5, { tone: "mid", crease: "lo" }));
    for (let i = 0; i <= 9; i++) vg.push(cajaGirada(Ws(8 * i + (i === 0 ? 0.2 : i === 9 ? -0.2 : 0), 7.5), E, 14.6, 0.35, HL - 0.5, 0.5, { tone: "mid", crease: "lo" }));
    put("mid", sv, vg.join(""), { x: xs(cT[0]), key: kT(-20) });
    // entrepisos (doble planta opcional) en los 9 locales
    put("mid", sv, pr(rS(0.2, 0.2, 71.8, 14.8), 3.5, 0.2, { tone: "hi", className: "g1", crease: "lo" }) + lines(Array.from({ length: 8 }, (_, i) => [[...Ws(8 * (i + 1), 0.2), 3.71], [...Ws(8 * (i + 1), 14.8), 3.71]]), { tone: "lo" }), { x: xs(cT[0]), key: kT(-25) });
    const vb = []; for (const b of [0.15, 7.35]) vb.push(cajaGirada(Ws(90, b), A, 36, 0.3, HB - 0.4, 0.4, { tone: "mid", crease: "lo" }));
    put("mid", sv, vb.join(""), { x: xs(cB[0]), key: kB(-20) }); }
  { const s = S["Cubierta"];
    const chapa = (pol, a0, a1, b0, b1, z, paso) => { const l = []; for (let a = a0 + paso; a < a1 - 0.01; a += paso) l.push([[...Ws(a, b0), z + 0.01], [...Ws(a, b1), z + 0.01]]); return pr(pol, z - 0.15, 0.15, { tone: "hi", crease: "lo" }) + lines(l, { tone: "faint" }); };
    put("mid", s, chapa(rS(-0.1, -0.1, 72.1, 15.1), -0.1, 72.1, -0.1, 15.1, HL + 0.15, 1.5)
      + pr(rS(-0.1, -0.1, 72.1, 0.15), HL + 0.15, 0.6, { tone: "mid", crease: "lo" }) + pr(rS(-0.1, 14.85, 72.1, 15.1), HL + 0.15, 0.6, { tone: "mid", crease: "lo" }), { x: xs(cT[0]), key: kT(30) });
    put("mid", s, chapa(rS(71.9, -0.1, 108.1, 7.6), 71.9, 108.1, -0.1, 7.6, HB + 0.15, 1.5), { x: xs(cB[0]), key: kB(30) }); }
  { const s = S["Medianeras y muros"], sf = S["Frentes vidriados"], sb = S["Bloque de 4 módulos"];
    // envolvente de la tira: muros de fondo y laterales; el frente se completa con vidrieras
    const pared = { tone: "hi", crease: "lo" };
    put("mid", s, pr(rS(0, 0, 72, 15), ZF, HL - ZF, pared), { x: xs(cT[0]), key: kT(0) });
    // medianeras a la vista sobre el frente (cada 8 m) y juntas de bloque en el lateral sur
    const med = []; for (let i = 1; i < 9; i++) med.push([[...Ws(8 * i, 15.02), ZF], [...Ws(8 * i, 15.02), HL]]);
    put("mid", s, lines(med, { tone: "mid" }), { x: xs(cT[0]), key: kT(1) });
    const jl = []; for (let z = ZF + 0.6; z < HL; z += 0.6) jl.push([[...Ws(-0.02, 0), z], [...Ws(-0.02, 15), z]]);
    put("mid", s, lines(jl, { tone: "faint" }), { x: xs(cT[0]), key: kT(1.1) });
    // frentes: vidriera de 0,3 a 3,4 m con parantes cada 1,60 m, puerta doble y faja superior; alero de acento a lo largo de la tira
    for (let i = 0; i < 9; i++) { const a0 = 8 * i + 0.3, a1 = 8 * i + 7.7, mir = i % 2 === 1;
      const v = pr(rS(a0, 15.0, a1, 15.08), ZF + 0.1, 3.0, vid);
      const par = []; for (let a = a0 + 1.48; a < a1 - 0.1; a += 1.48) par.push([[...Ws(a, 15.09), ZF + 0.1], [...Ws(a, 15.09), ZF + 3.1]]);
      const pd = mir ? a0 + 0.3 : a1 - 2.1;
      const puerta = pr(rS(pd, 15.08, pd + 1.8, 15.12), ZF, 2.4, { tone: "lo", className: "dk", crease: "none" });
      put("mid", sf, v + lines(par, { tone: "mid" }) + puerta, { x: xs(Ws(a0, 0)[0]), key: kT(2) + i * 0.01 }); }
    put("mid", sf, pr(rS(0, 15, 72, 16.6), 4.0, 0.3, acc) + lines(Array.from({ length: 8 }, (_, i) => [[...Ws(8 * (i + 1), 16.6), 4.15], [...Ws(8 * (i + 1), 15.0), 4.15]]), { tone: "lo" }), { x: xs(cT[0]), key: kT(3) });
    // bloque de 4 módulos de 9,00 × 7,50 m
    put("mid", sb, pr(BLOQ_P, ZF, HB - ZF, pared) + lines(Array.from({ length: 3 }, (_, i) => [[...Ws(81 + 9 * i, 7.52), ZF], [...Ws(81 + 9 * i, 7.52), HB]]), { tone: "mid" }), { x: xs(cB[0]), key: kB(0) });
    for (let i = 0; i < 4; i++) { const a0 = 72 + 9 * i + 0.4, a1 = a0 + 8.2, par = []; for (let a = a0 + 1.64; a < a1 - 0.1; a += 1.64) par.push([[...Ws(a, 7.59), ZF + 0.1], [...Ws(a, 7.59), ZF + 2.6]]);
      put("mid", sb, pr(rS(a0, 7.5, a1, 7.58), ZF + 0.1, 2.5, vid) + lines(par, { tone: "mid" }), { x: xs(Ws(a0, 0)[0]), key: kB(2) + i * 0.01 }); }
    put("mid", sb, pr(rS(72, 7.5, 108, 8.7), 3.1, 0.22, acc), { x: xs(cB[0]), key: kB(3) }); }
  // ---- instalaciones: trazas desde la colectora hasta el fondo de los locales (esquemáticas) ----
  { const sa = S["Agua y cloacas"], se = S["Electricidad y fibra"], FUERA_NET = START[S["Playa de estacionamiento"]] + 1.0;
    const agua = [[-1, YC - 0.8], [188, YC - 0.8]], ele = [[-1, YC - 1.6], [186, YC - 1.6]];
    put("net", sa, grupo("lacc", poli(agua, 0.2, { tone: "hi", dashed: true })) + poli([[-1, YC - 2.4], [184, YC - 2.4]], 0.2, { tone: "mid", dotted: true }), { x: xs(90), key: 1, t1: FUERA_NET });
    const ramA = [], ramE = [];
    for (let i = 0; i < 9; i++) { const p = Ws(8 * i + 4, 15); ramA.push([[p[0], YC - 0.8, 0.22], [p[0], p[1] + 0.2, 0.22]]); ramE.push([[p[0] + 1.2, YC - 1.6, 0.24], [p[0] + 1.2, p[1] + 0.2, 0.24]]); }
    put("net", sa, grupo("lacc", lines(ramA, { tone: "hi" })) + D_(ramA.map(([a]) => at(a)), { size: 0.5, tone: "hi" }), { x: xs(30), key: 2, frac: 0.9, t1: FUERA_NET });
    put("net", se, poli(ele, 0.22, { tone: "mid", dashed: true }) + poli([[-1, YC - 3.2], [182, YC - 3.2]], 0.22, { tone: "lo", dotted: true }) + lines(ramE, { tone: "mid" }) + D_(ramE.map(([a]) => at(a)), { size: 0.5, tone: "mid" }), { x: xs(90), key: 3, t1: FUERA_NET });
    // columnas de alumbrado sobre la línea municipal
    for (const q of alLargo([[0, YC - 0.4], [180, YC - 0.4]], 30, { desde: 6 })) { const [x, y] = q.p;
      put("mid", se, cyl(x, y, 0.25, 0.3, 0.3, { tone: "lo" }, 10) + lines([[[x, y, 0.6], [x, y, 8]], [[x, y, 8], [x - 1.4, y, 8.2]]], { tone: "mid" }) + D_([at([x - 1.4, y, 8.2])], { size: 0.7, tone: "hi" }), { x: xs(x), key: kd(x, y, 4) }); } }

  // ---- playa de estacionamiento, cocheras y accesos ----
  { const sp = S["Playa de estacionamiento"], sc = S["Cocheras"], sa = S["Accesos desde la colectora"];
    // playa: el predio menos la tira, en franjas de 34 m
    for (let f = 0; f < 6; f++) { const x0 = -15 + f * 34.2, pol = PRED.length ? franja(PRED, x0, x0 + 34.2) : [];
      if (pol.length >= 3) put("bed", sp, plano(pol, 0.2, { clase: "g3" }), { x: xs(x0 + 17), key: 10 + f }); }
    put("lotl", sp, poli(PRED, 0.24, { tone: "mid" }, true), { x: xs(80), key: 5, frac: 0.9 });
    // cocheras de 2,50 × 5,00 m
    const filas = [[-2.0, 6], [19.8, 13], [56.8, 27]], est = [];
    for (const [x0, n] of filas) { const l = [[[x0, YC - 5, 0.26], [x0 + 2.5 * n, YC - 5, 0.26]]]; for (let i = 0; i <= n; i++) l.push([[x0 + 2.5 * i, YC - 5, 0.26], [x0 + 2.5 * i, YC - 0.1, 0.26]]);
      put("lotl", sc, lines(l, { tone: "hi" }), { x: xs(x0), key: 20 + x0 * 0.01 }); for (let i = 0; i < n; i++) est.push([x0 + 2.5 * i + 1.25, YC - 2.5, 0]); }
    for (const [x0, n] of [[126, 4], [138, 3]]) { const l = [[[x0, YC - 10, 0.26], [x0 + 2.5 * n, YC - 10, 0.26]], [[x0, YC - 5, 0.26], [x0 + 2.5 * n, YC - 5, 0.26]]];
      for (let i = 0; i <= n; i++) l.push([[x0 + 2.5 * i, YC - 10, 0.26], [x0 + 2.5 * i, YC - 0.1, 0.26]]);
      put("lotl", sc, lines(l, { tone: "hi" }), { x: xs(x0), key: 30 + x0 * 0.01 }); for (let i = 0; i < n; i++) est.push([x0 + 2.5 * i + 1.25, YC - 2.5, 0], [x0 + 2.5 * i + 1.25, YC - 7.5, 1]); }
    build.est = est;
    // topes de rueda en la fila
    put("lotl", sc, D_(est.filter((e) => !e[2]).map(([x]) => at([x, YC - 4.4, 0.3])), { size: 0.45, tone: "mid" }), { x: xs(60), key: 40, frac: 0.9 });
    // accesos: rebaje de cordón y flechas en los dos cortes de la fila
    for (const xa of [16.3, 54.5]) put("lotl", sa, plano(rX(xa - 3, YC - 0.2, xa + 3, YC + 3), 0.27, { clase: "g1", borde: "mid" })
      + lines([[[xa - 1.5, YC + 3, 0.3], [xa - 1.5, YC - 0.2, 0.3]], [[xa + 1.5, YC - 0.2, 0.3], [xa + 1.5, YC + 3, 0.3]]], { tone: "lo" }), { x: xs(xa), key: 50 + xa * 0.01 }); }

  // ---- estación de servicio (anteproyecto) ----
  const LOTE_E = [Wt(0, 0), Wt(0, 46), Wt(3, 49), Wt(147, 49), Wt(147, 0)];
  { const s = S["Estación · predio"];
    put("ground", s, plano(LOTE_E, 0.1, { tono: 3 }), { x: xs(XN - 70), key: 1 });
    LOTE_E.forEach(([x, y]) => put("mid", s, box(x - 0.4, y - 0.4, 0.8, 0.8, 0, 2.4, { tone: "hi" }), { x: xs(x), key: kd(x, y, 1), t1: START[S["Estación · playa de hormigón"]] }));
    put("lotl", s, poli(LOTE_E, 0.3, { tone: "lo", dashed: true }, true), { x: xs(XN - 70), key: 2, t1: START[S["Estación · playa de hormigón"]] }); }
  const TANQ = [[67, 5.9, 77, 8.6], [67, 9.7, 77, 12.4], [94, 19.5, 105, 22.3], [94, 23.4, 105, 26.1]];
  { const s = S["Estación · tanques"], fuera = START[S["Estación · playa de hormigón"]] + 1.2;
    TANQ.forEach(([s0, t0, s1, t1], i) => { const pol = rT(s0 - 0.5, t0 - 0.5, s1 + 0.5, t1 + 0.5), c = centro(pol);
      put("bed", s, plano(pol, 0.12, { clase: "dk", borde: "lo" }), { x: xs(c[0]), key: 1 + i, t1: fuera });
      put("mid", s, hcyl([...Wt(s1 - 0.3, (t0 + t1) / 2), 1.4], [-1, 0, 0], 1.2, s1 - s0 - 0.6, { tone: "hi" }), { x: xs(c[0]), key: kd(c[0], c[1], 1), t1: fuera });
      put("lotl", s, grupo("prox", plano(rT(s0, t0, s1, t1), 0.36, { tono: "top", borde: "mid", costura: false })), { x: xs(c[0]), key: 60 + i, t0: fuera }); }); }
  const PLAYA_E = rT(2, 2, 145, 47);
  { const s = S["Estación · playa de hormigón"];
    put("pad", s, plano(PLAYA_E, 0.3, { clase: "g1" }), { x: xs(XN - 70), key: 1 });
    const jt = []; for (let q = 7; q < 145; q += 7) jt.push([[...Wt(q, 2), 0.32], [...Wt(q, 47), 0.32]]);
    for (let q = 9.5; q < 47; q += 7.5) jt.push([[...Wt(2, q), 0.32], [...Wt(145, q), 0.32]]);
    put("pad", s, lines(jt, { tone: "faint" }), { x: xs(XN - 70), key: 2 });
    put("lotl", s, poli(rT(11.1, 11.1, 136, 40.2), 0.36, { tone: "mid" }, true) + poli(PLAYA_E, 0.36, { tone: "lo" }, true), { x: xs(XN - 70), key: 3 });
    for (const [s0] of [[77.7], [108.4]]) { const pol = rT(s0, 34.6, s0 + 3.3, 36.4); put("lotl", s, plano(pol, 0.38, { clase: "g3", borde: "mid" }), { x: xs(XN - s0), key: 4 + s0 * 0.01 }); } }
  { const s = S["Estación · shop y cocina"];
    const SHOP = rT(17.4, 17.3, 43.2, 32.3), c = centro(SHOP), kS = kd(c[0], c[1]);
    put("pad", s, plano(rT(16.3, 16.4, 46.5, 34.3), 0.42, { clase: "g2", borde: "lo" }), { x: xs(c[0]), key: 5 });
    put("mid", s, pr(SHOP, 0.42, 4.5, { tone: "hi", crease: "lo" }), { x: xs(c[0]), key: kS });
    // divisiones del anteproyecto marcadas en la fachada y el techo: shop 15,60 · baños y depósito 6,00 · playeros 4,20
    const zt = 4.94, l = [];
    for (const q of [33, 39]) l.push([[...Wt(q, 17.3), zt], [...Wt(q, 32.3), zt]]);
    l.push([[...Wt(33, 25.3), zt], [...Wt(39, 25.3), zt]]);
    put("mid", s, lines(l, { tone: "lo" }) + pr(rT(17.4, 32.3, 33, 32.38), 0.6, 2.8, vid) + pr(rT(39.6, 32.3, 42.6, 32.38), 0.42, 2.4, { tone: "lo", className: "dk", crease: "none" })
      + lines(Array.from({ length: 6 }, (_, i) => [[...Wt(17.4 + 2.6 * (i + 0.5), 32.39), 0.6], [...Wt(17.4 + 2.6 * (i + 0.5), 32.39), 3.4]]), { tone: "mid" }), { x: xs(c[0]), key: kS + 1 });
    put("mid", s, pr(rT(17.0, 16.9, 43.6, 32.7), 4.92, 0.24, acc) + pr(rT(17.0, 16.9, 43.6, 32.7), 5.16, 0.08, { tone: "hi", crease: "lo" }), { x: xs(c[0]), key: kS + 2 }); }
  const ISL_A = [13.6, 19.6, 27.6, 33.6], ISL_C = [27.6, 33.6];
  const surtidor = (s0, t) => { const p = Wt(s0, t + 0.5); return cajaGirada(p, [1, 0], 1.2, 0.6, 0.55, 1.7, { tone: "hi", crease: "lo" }) + box(p[0] - 0.35, p[1] - 0.15, 0.7, 0.3, 2.25, 0.25, { tone: "lo", className: "dk", crease: "none" }); };
  { const s = S["Estación · surtidores de autos"], sc = S["Estación · surtidores de camiones"];
    for (const t of ISL_A) { const pol = rT(64.3, t, 85.3, t + 1); put("mid", s, pr(pol, 0.36, 0.2, { tone: "mid", crease: "lo" }), { x: xs(centro(pol)[0]), key: kd(...centro(pol), 0.2) - 5 }); }
    for (const t of ISL_C) { const pol = rT(87.4, t, 115.4, t + 1); put("mid", sc, pr(pol, 0.36, 0.2, { tone: "mid", crease: "lo" }), { x: xs(centro(pol)[0]), key: kd(...centro(pol), 0.2) - 5 }); }
    for (const t of ISL_A) for (let b = 0; b < 3; b++) { const p = Wt(67.8 + 7 * b, t + 0.5); put("mid", s, surtidor(67.8 + 7 * b, t), { x: xs(p[0]), key: kd(p[0], p[1], 1) }); }
    for (const t of ISL_C) for (let b = 0; b < 4; b++) { const p = Wt(90.9 + 7 * b, t + 0.5); put("mid", sc, surtidor(90.9 + 7 * b, t), { x: xs(p[0]), key: kd(p[0], p[1], 1) }); }
  }
  { const s = S["Estación · cubiertas"];
    const techo = (s0, t0, s1, t1, z, cols) => { const pol = rT(s0, t0, s1, t1), c = centro(pol);
      cols.forEach(([q, t]) => { const p = Wt(q, t); put("mid", s, cyl(p[0], p[1], 0.25, 0.56, z - 0.56, { tone: "mid" }, 12), { x: xs(p[0]), key: kd(p[0], p[1], 2) }); });
      const l = []; for (let q = s0 + 1.5; q < s1 - 0.5; q += 1.5) l.push([[...Wt(q, t0), z + 0.81], [...Wt(q, t1), z + 0.81]]);
      put("mid", s, pr(pol, z, 0.5, acc) + pr(pol, z + 0.5, 0.3, { tone: "hi", crease: "lo" }) + lines(l, { tone: "faint" }), { x: xs(c[0]), key: kd(c[0], c[1], z) + 400 }); };
    techo(65.3, 13.6, 84.4, 34.5, 5.5, ISL_A.flatMap((t) => [[68, t + 0.5], [81.8, t + 0.5]]));
    techo(87.4, 27.2, 115.4, 34.9, 6.5, ISL_C.flatMap((t) => [[90.9, t + 0.5], [111.9, t + 0.5]])); }
  { const s = S["Estación · boxes y lubricentro"];
    const BX = rT(118.3, 11.1, 136, 40.2), c = centro(BX), kX = kd(c[0], c[1]);
    put("mid", s, pr(BX, 0.36, 5, { tone: "hi", crease: "lo" }), { x: xs(c[0]), key: kX });
    const l = []; for (let t = 14; t < 40; t += 2.9) l.push([[...Wt(118.3 + 0.01, t), 5.36], [...Wt(136 - 0.01, t), 5.36]]);
    put("mid", s, lines(l, { tone: "faint" }) + [15, 22, 29].map((t) => pr(rT(118.22, t, 118.3, t + 4.5), 0.36, 3.6, { tone: "lo", className: "dk", crease: "none" })).join(""), { x: xs(c[0]), key: kX + 1 }); }
  { const s = S["Estación · estacionamiento"], l = [];
    for (const [t0, t1] of [[11.1, 16.4], [34.3, 40.2], [40.2, 47]]) for (let q = 18.5; q + 2.6 <= 46.3; q += 3.6) l.push([[...Wt(q, t0), 0.37], [...Wt(q + 2.6, t1), 0.37]]);
    put("lotl", s, lines(l, { tone: "lo" }), { x: xs(XN - 30), key: 80 }); }
  // ---- cerco de fondo (postes marcados × en las dos plantas) ----
  { const s = S["Retiros y cerco de fondo"];
    const tramos = [[[-2.7, -5.8], [189, YC]], [Wt(147, 0), Wt(0, 0)]];
    for (const [a, b] of tramos) { const pts = alLargo([a, b], 4, { desde: 1 }).map((q) => q.p).filter(([x, y]) => !(x > 100 && y < 14));
      const al = []; for (let j = 0; j < pts.length - 1; j++) al.push([[...pts[j], 1.9], [...pts[j + 1], 1.9]], [[...pts[j], 1.0], [...pts[j + 1], 1.0]]);
      put("mid", s, lines(pts.map((p) => [[...p, 0.4], [...p, 1.9]]), { tone: "mid" }) + D_(pts.map((p) => at([...p, 0.4])), { size: 0.45, tone: "mid" }) + lines(al, { tone: "lo" }), { x: xs((a[0] + b[0]) / 2), key: kd((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0) - 300 }); }
    // retiro de 5 m marcado detrás de la tira
    put("lotl", s, poli([Ws(-1, -5), Ws(110, -5)], 0.3, { tone: "lo", dashed: true }) + D_([at([...Ws(-1, -5), 0.3]), at([...Ws(110, -5), 0.3])], { size: 0.6, tone: "mid" }), { x: xs(50), key: 90 }); }

  // ---- local tipo en corte, ampliado 4 veces y visto de costado (u: ancho de 8 m, hacia el fondo de la vista; v: 15 m hacia el frente; z) ----
  // El frente del local (v = 15) mira a +x y la medianera cercana (u = 0) a +y: esa medianera va cortada a 1,10 m.
  const OP = [PED.x + 4, PED.y + 35];
  const Wd = (u, v, z = 0) => [OP[0] + v * SC, OP[1] - u * SC, ZB + z * SC];
  const M = (u, v, lu, lv, z, h, st) => prisma(orientar([Wd(u, v), Wd(u + lu, v), Wd(u + lu, v + lv), Wd(u, v + lv)].map((p) => p.slice(0, 2))), ZB + z * SC, h * SC, st);
  const ML = (pairs, st) => lines(pairs.map(([a, b]) => [Wd(...a), Wd(...b)]), st);
  const pon = (paso, svg, [u, v, z], dt = 0, extra = 0) => put("mid", S[paso], svg, { key: 1e5 + depth(Wd(u, v, z)) + extra, t0: tAt(S[paso]) + dt, x: xs(OP[0]) });
  const gris = { tone: "hi", crease: "lo" }, horm = { tone: "mid", className: "g2", crease: "lo" }, tierra = { tone: "lo", className: "g2", crease: "lo" };
  const filas = (n, z0, paso) => Array.from({ length: n }, (_, i) => z0 + paso * (i + 1));
  // suelo cortado con su veta, bases bajo las 4 columnas y vigas de fundación
  pon("Excavación y bases", M(-0.5, -0.5, 9, 16, -1.0, 0.5, tierra)
    + ML([[[-0.502, -0.5, -0.75], [-0.502, 15.5, -0.75]], [[-0.5, 15.502, -0.75], [8.5, 15.502, -0.75]]], { tone: "faint" }), [4, 8, -1], 0, -400);
  const COL = [[0.2, 0.2], [7.8, 0.2], [0.2, 14.8], [7.8, 14.8]];
  COL.forEach(([u, v], i) => pon("Excavación y bases", M(Math.max(-0.5, u - 0.6), v - 0.6, 1.2 - (u - 0.6 < -0.5 ? -0.5 - (u - 0.6) : 0), 1.2, -0.5, 0.3, horm), [u, v, -0.4], 0.1 + i * 0.1, -300));
  pon("Excavación y bases", [0.2, 7.8].map((u) => M(u - 0.15, 0.05, 0.3, 14.9, -0.2, 0.2, horm)).join("") + [0.2, 14.8].map((v) => M(0.05, v - 0.15, 7.9, 0.3, -0.2, 0.2, horm)).join(""), [4, 8, -0.1], 0.5, -250);
  // platea, con un recorte en la esquina del frente para ver la base y el arranque de la columna
  pon("Platea y contrapiso", M(0, 0, 8, 12.4, 0, 0.15, { tone: "hi", className: "g1", crease: "lo" }) + M(1.4, 12.4, 6.6, 2.6, 0, 0.15, { tone: "hi", className: "g1", crease: "lo" })
    + ML([3.1, 6.2, 9.3].map((v) => [[0.01, v, 0.152], [7.99, v, 0.152]]).concat([[[4, 0.01, 0.152], [4, 12.39, 0.152]]]), { tone: "faint" }), [4, 6, 0.1], 0, -200);
  // columnas y vigas (esquemáticas: sección y material sin dato)
  COL.forEach(([u, v], i) => { const z0 = u < 1 && v > 12 ? -0.2 : 0.15; pon("Columnas", M(u - 0.18, v - 0.18, 0.36, 0.36, z0, HL - 0.5 - z0, acc), [u, v, 3], i * 0.15, 5); });
  for (const u of [0.2, 7.8]) pon("Vigas y entrepisos", M(u - 0.18, 0, 0.36, 15, HL - 0.5, 0.5, acc), [u, 7.5, HL], 0.2, 6);
  for (const v of [0.2, 14.8]) pon("Vigas y entrepisos", M(0, v - 0.18, 8, 0.36, HL - 0.5, 0.5, acc), [4, v, HL], 0.3, 6);
  // entrepiso de la doble planta: losa de 4,40 m de fondo, donde llega la escalera, con baranda en el borde libre
  { const v0 = 4.6, v1 = 9.0;
    pon("Vigas y entrepisos", M(0.2, v0, 7.6, v1 - v0, 3.3, 0.2, horm) + M(0.2, v0, 7.6, v1 - v0, 3.5, 0.05, { tone: "hi", className: "g1", crease: "lo" })
      + ML(filas(5, 0.2, 7.6 / 6).map((u) => [[u, v0, 3.551], [u, v1, 3.551]]), { tone: "faint" }), [4, 6.8, 3.4], 0.6, -40);
    for (const v of [v0 + 0.1, v1 - 0.1]) pon("Vigas y entrepisos", M(0.2, v - 0.1, 7.6, 0.2, 3.1, 0.2, acc), [4, v, 3.2], 0.5, -45);
    const pb = [0.3, ...filas(5, 0.3, 1.16), 7.1];
    pon("Vigas y entrepisos", ML(pb.map((u) => [[u, v1 - 0.05, 3.551], [u, v1 - 0.05, 4.5]]).concat([[[0.3, v1 - 0.05, 4.5], [7.1, v1 - 0.05, 4.5]], [[0.3, v1 - 0.05, 4.0], [7.1, v1 - 0.05, 4.0]]]), { tone: "mid" }), [4, v1, 4], 0.9, -30); }
  // cubierta: chapa sobre el tercio del frente; atrás quedan las correas a la vista
  { const cs = []; for (let v = 1.4; v < 9.6; v += 2.4) cs.push(M(0.2, v, 7.6, 0.12, HL, 0.14, { tone: "mid", crease: "none" }));
    pon("Cubierta", cs.join(""), [4, 5, HL + 0.1], 0, 30);
    pon("Cubierta", M(-0.05, 9.6, 8.1, 5.5, HL, 0.14, { tone: "mid", crease: "none" }) + M(-0.05, 9.6, 8.1, 5.5, HL + 0.14, 0.08, gris)
      + ML(filas(9, -0.05, 0.81).map((u) => [[u, 9.6, HL + 0.221], [u, 15.1, HL + 0.221]]), { tone: "faint" }) + M(-0.05, 14.9, 8.1, 0.2, HL + 0.22, 0.6, gris), [4, 12.3, HL + 0.3], 0.4, 50); }
  // muro de fondo y medianera lejana completos; medianera cercana cortada a 1,10 m; juntas de bloque cada 0,40 m
  pon("Medianeras y muros", M(0, 0, 8, 0.2, 0.15, HL - 0.15, gris) + ML(filas(16, 0.15, 0.4).map((z) => [[0.02, 0.202, z], [7.98, 0.202, z]]), { tone: "faint" }), [4, 0.1, 3], 0, -60);
  pon("Medianeras y muros", M(7.8, 0.2, 0.2, 14.6, 0.15, HL - 0.15, gris) + ML(filas(16, 0.15, 0.4).map((z) => [[7.798, 0.22, z], [7.798, 14.78, z]]), { tone: "faint" }), [7.9, 7.5, 3], 0.1, -58);
  pon("Medianeras y muros", M(0, 0.2, 0.2, 12.2, 0.15, 1.1, gris) + ML([0.55, 0.95].map((z) => [[-0.002, 0.22, z], [-0.002, 12.38, z]]), { tone: "faint" }), [0.1, 6.3, 0.6], 0.3, 10);
  // frente: vidriera con parantes, puerta doble y faja; alero de acento
  { const z0 = 0.15;
    pon("Frentes vidriados", M(1.4, 14.92, 6.4, 0.06, z0, 3.1, vid) + ML(filas(3, 1.4, 1.6).map((u) => [[u, 14.985, z0], [u, 14.985, z0 + 3.1]]), { tone: "mid" })
      + M(5.6, 14.94, 1.8, 0.06, z0, 2.4, { tone: "lo", className: "dk", crease: "none" }) + ML([[[6.5, 15.005, z0], [6.5, 15.005, z0 + 2.4]]], { tone: "hi" }), [4.6, 15, 1.6], 0, 20);
    pon("Frentes vidriados", M(1.4, 14.85, 6.4, 0.15, z0 + 3.1, HL - 0.5 - z0 - 3.1, gris), [4.6, 15, 5], 0.2, 21);
    pon("Frentes vidriados", M(-0.2, 15, 8.4, 1.5, 4.0, 0.3, acc), [4, 15.8, 4.1], 0.4, 40); }
  // interiores (planta tipo): escalera de zancas contra la medianera lejana, 2 baños y mesada al fondo
  { const n = 14, r = 3.35 / n;
    const pel = Array.from({ length: n }, (_, i) => M(6.66, 0.4 + i * 0.3, 1.04, 0.3, 0.15 + (i + 1) * r - 0.06, 0.06, { tone: "hi", crease: "lo" })).join("");
    const zanca = (u) => bar(Wd(u, 0.4, 0.15), Wd(u, 4.6, 3.5), 0.06 * SC, 0.28 * SC, [0, 1, 0], { tone: "mid", crease: "lo" });
    pon("Interiores", zanca(7.72), [7.72, 2.5, 1.6], 0, -9);
    pon("Interiores", pel, [7.2, 2.5, 1.7], 0.1, -8);
    pon("Interiores", zanca(6.64), [6.64, 2.5, 1.8], 0.2, -7); }
  pon("Interiores", M(2.1, 0.2, 0.1, 2.9, 0.15, 2.5, gris) + M(0.2, 1.6, 1.9, 0.08, 0.15, 2.5, gris), [2.1, 1.6, 1.2], 0.3, -6);
  pon("Interiores", M(2.2, 3.1, 2.4, 0.1, 0.15, 2.5, gris) + M(5.5, 3.1, 1.0, 0.1, 0.15, 2.5, gris), [4.2, 3.1, 1.2], 0.4, -4);
  for (const v of [0.55, 1.95]) pon("Interiores", cyl(...Wd(1.1, v).slice(0, 2), 0.22 * SC, ZB + 0.15 * SC, 0.42 * SC, { tone: "hi" }, 14) + M(1.75, v + 0.15, 0.35, 0.45, 0.8, 0.12, gris), [1.2, v, 0.4], 0.5, -5);
  pon("Interiores", M(3.0, 0.2, 2.2, 0.6, 0.15, 0.9, gris) + M(3.1, 0.25, 0.6, 0.45, 1.05, 0.02, { tone: "lo", className: "dk", crease: "none" }), [4.1, 0.5, 0.5], 0.6, -6);
  // instalaciones: salida de cloaca por el costado del suelo cortado, agua y tablero sobre el muro de fondo
  pon("Agua y cloacas", hcyl(Wd(1.1, 1.4, -0.45), [0, 1, 0], 0.12 * SC, 0.62 * SC, { tone: "hi" }), [-0.4, 1.4, -0.45], 0, -280);
  pon("Agua y cloacas", grupo("lacc", ML([[[0.3, 0.21, 1.1], [7.7, 0.21, 1.1]]], { tone: "hi" })) + D_([at(Wd(0.3, 0.21, 1.1)), at(Wd(7.7, 0.21, 1.1))], { size: 0.8, tone: "hi" }), [4, 0.3, 1.1], 0.2, -55);
  pon("Electricidad y fibra", M(4.0, 0.2, 0.6, 0.15, 1.4, 0.8, { tone: "mid", className: "dk", crease: "lo" }), [4.3, 0.3, 1.8], 0, -54);
  // leader del local real (punta norte de la tira) al pedestal
  { const a = Ws(68, 0), b = [PED.x, PED.y + PED.d - 12];
    put("lotl", S["Interiores"], grupo("lacc", lines([[[...a, 0.5], [...b, ZP + 0.02]]], { tone: "mid", dashed: true })) + D_([at([...a, 0.5]), at([...b, ZP + 0.02])], { size: 0.9, tone: "mid" }), { x: xs(a[0]), key: 95 }); }

  // ---- operación: autos en las cocheras y en la estación, camiones en los surtidores ----
  const auto = (x, y, dir) => cajaGirada([x, y], dir, 4.4, 1.8, 0.45, 0.8, { tone: "hi", crease: "lo" }) + cajaGirada([x - dir[0] * 0.3, y - dir[1] * 0.3], dir, 2.2, 1.6, 1.25, 0.55, { tone: "mid", crease: "lo" });
  const camion = (x, y, dir) => cajaGirada([x, y], dir, 12.5, 2.5, 1.3, 2.9, { tone: "hi", crease: "lo" }) + cajaGirada([x + dir[0] * 7.8, y + dir[1] * 7.8], dir, 2.6, 2.4, 0.9, 2.8, { tone: "mid", crease: "lo" });
  { const s = S["Locales en operación"];
    build.est.forEach(([x, y, f], i) => { if ((i * 7) % 10 < 6) { const yy = f ? YC - 7.5 : y; put("mid", s, auto(x, yy, [0, 1]), { x: xs(x), key: kd(x, yy, 1), t0: tAt(s, xs(x)) + (i % 5) * 0.1 }); } }); }
  { const s = S["Estación en operación"];
    for (const [t, b] of [[17.1, 0], [17.1, 2], [31.1, 1]]) { const p = Wt(67.8 + 7 * b, t); put("mid", s, auto(p[0], p[1], [1, 0]), { x: xs(p[0]), key: kd(p[0], p[1], 1), t0: tAt(s, xs(p[0])) }); }
    for (const b of [0, 2]) { const p = Wt(94.6 + 7 * b, 31.1); put("mid", s, camion(p[0], p[1], [1, 0]), { x: xs(p[0]), key: kd(p[0], p[1], 2), t0: tAt(s, xs(p[0])) + 0.3 }); }
    for (const q of [22, 29, 36]) { const p = Wt(q + 1.3, 13.9); put("mid", s, auto(p[0], p[1], [0.5, 0.866]), { x: xs(p[0]), key: kd(p[0], p[1], 1), t0: tAt(s, xs(p[0])) + 0.5 }); } }

  // ---- máquinas de obra y camiones (circulan por la colectora) ----
  const veh = {};
  const rueda = (x, y, r = 0.9) => Sd(G.disc(0, 0.5, r, G.frameAlong([x, y, r], [0, 1, 0]), P), { tone: "lo" });
  veh.topadora = box(-3, -1.8, 6, 3.6, 0.9, 1.6, { tone: "mid" }) + box(-1.6, -1.4, 2.6, 2.8, 2.5, 2.0, { tone: "hi", crease: "lo" }) + box(3.2, -2.4, 0.5, 4.8, 0.4, 1.9, { tone: "lo" }) + box(-3.2, -2.2, 6.4, 0.7, 0.3, 1.0, { tone: "lo" }) + box(-3.2, 1.5, 6.4, 0.7, 0.3, 1.0, { tone: "lo" });
  veh.retro = box(-2.6, -1.3, 5.2, 2.6, 0.9, 1.4, { tone: "mid" }) + box(-1.2, -1.1, 2.2, 2.2, 2.3, 2.0, { tone: "hi", crease: "lo" }) + bar([1.4, 0, 2.6], [5.2, 0, 5.4], 0.45, 0.6, [0, 1, 0], { tone: "mid" }) + bar([5.2, 0, 5.4], [7.2, 0, 1.2], 0.4, 0.5, [0, 1, 0], { tone: "lo" }) + rueda(-1.8, -1.6) + rueda(1.6, -1.6);
  veh.mixer = box(-4.6, -1.2, 9, 2.4, 0.9, 0.6, { tone: "lo" }) + Sd(G.solidOf([[0, 0.6], [0.7, 1.35], [3.6, 1.35], [5.4, 0.7], [5.5, 0.01]], G.frameAlong([-1.9, 0, 2.6], unit([1, 0, 0.3])), P), { tone: "hi" }) + box(-4.6, -1.2, 2.2, 2.4, 1.5, 2.0, { tone: "hi", crease: "lo" }) + rueda(-3.6, -1.4) + rueda(2.2, -1.4) + rueda(3.4, -1.4);
  veh.hidrogrua = box(-4.2, -1.25, 8.4, 2.5, 0.9, 0.8, { tone: "lo" }) + box(2.4, -1.2, 2.2, 2.4, 1.2, 2.3, { tone: "mid" }) + bar([-1.6, 0, 1.8], [-4.8, 0, 9.4], 0.4, 0.5, [0, 1, 0], { tone: "mid" }) + box(-5.6, -0.8, 1.6, 1.6, 9.2, 1.2, { tone: "hi", lit: true }) + rueda(-3.2, -1.5) + rueda(3.2, -1.5);
  veh.camion = box(-6.8, -1.3, 13.5, 2.6, 1.3, 3.0, { tone: "hi", crease: "lo" }) + box(7.0, -1.25, 2.6, 2.5, 0.9, 2.8, { tone: "mid", crease: "lo" }) + rueda(-5, -1.4) + rueda(-3.6, -1.4) + rueda(7.6, -1.4);
  veh.cisterna = hcyl([-6.4, 0, 2.4], [1, 0, 0], 1.25, 11.6, { tone: "hi" }) + box(-6.6, -1.2, 12, 2.4, 0.9, 0.3, { tone: "lo" }) + box(6.0, -1.2, 2.6, 2.4, 0.9, 2.8, { tone: "mid", crease: "lo" }) + rueda(-5, -1.4) + rueda(-3.6, -1.4) + rueda(6.6, -1.4);
  veh.auto = box(-2.2, -0.9, 4.4, 1.8, 0.45, 0.8, { tone: "hi", crease: "lo" }) + box(-1.3, -0.8, 2.2, 1.6, 1.25, 0.55, { tone: "mid", crease: "lo" });
  const TR = [["topadora", "Limpieza y nivelación"], ["retro", "Excavación y bases"], ["mixer", "Platea y contrapiso"], ["hidrogrua", "Columnas"], ["hidrogrua", "Cubierta"], ["camion", "Medianeras y muros"],
    ["retro", "Agua y cloacas"], ["mixer", "Playa de estacionamiento"], ["retro", "Estación · tanques"], ["mixer", "Estación · playa de hormigón"], ["hidrogrua", "Estación · cubiertas"],
    ["auto", "Locales en operación"], ["camion", "Locales en operación"], ["cisterna", "Estación en operación"], ["auto", "Estación en operación"]];
  const tracks = TR.map(([v, st], i) => { const s = S[st], ida = i % 2 === 0, sur = st.startsWith("Estación");
    const Q = sur ? PB : PA, yc = sur ? YCB : YC, xa = Q.x + 10, xb = Q.x + Q.w - 10;
    return { v, y: yc + (ida ? 5 : 9), m: 0, x0: ida ? xa : xb, x1: ida ? xb : xa, t0: START[s], t1: START[s] + STEPS[s][2], a: START[s] + 0.12 + (i % 3) * 0.1, b: START[s] + STEPS[s][2] * 0.85 }; });
  const vx = k.axisVector(P, [1, 0, 0]), vy = k.axisVector(P, [0, 1, 0]), vz = k.axisVector(P, [0, 0, 1]);
  return { P, base: base.join(""), parts, veh, tracks, vx, vy, vz, largo: L, START, TOTAL, width, height };
}

// recorta un polígono a la franja x0 ≤ x ≤ x1 (Sutherland–Hodgman)
function franja(p, x0, x1) {
  const corte = (pol, dentro, cruce) => { const o = []; for (let i = 0; i < pol.length; i++) { const a = pol[i], b = pol[(i + 1) % pol.length], ia = dentro(a), ib = dentro(b); if (ia) o.push(a); if (ia !== ib) o.push(cruce(a, b)); } return o; };
  const enX = (x) => (a, b) => { const t = (x - a[0]) / (b[0] - a[0]); return [x, a[1] + (b[1] - a[1]) * t]; };
  let o = corte(p, (q) => q[0] >= x0, enX(x0)); if (o.length < 3) return [];
  o = corte(o, (q) => q[0] <= x1, enX(x1)); return o.length < 3 ? [] : o;
}
