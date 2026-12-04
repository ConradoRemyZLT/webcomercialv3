// Nodo (parque logístico, Ruta 19 km 13, Córdoba) en estilo anatomy: el parque armándose por etapas, con el pórtico
// de ingreso en corte, ampliado 5 veces, sobre un pedestal.
// Planta del predio y calles: «Plano Mensura-Loteo R 19.pdf» (mensura y loteo, escala 1:1.500), medido sobre el plano
// y comprobado con los seis lados acotados (A-B 884,70 · B-C 204,47 · C-D 110,56 · D-E 262,95 · E-F 496,70 · F-A 354,44 m).
// Naves: masterplan del brochure (p. 5), puesto en escala sobre la mensura; Nodo Flex (nave 2) desde la planta de
// movimiento de suelo MOV-01 r01 (240 × 60 m, 13 m a cada lado y 20 m de playón al frente). Pórtico: planos 900, 901 y
// 902 rev. I (enero 2026) y sus especificaciones técnicas. Agua: proyecto de agua del loteo (anexo 8). Cerco: «CERCO PARA
// PRESUPUESTO 01». Perfil de calle: plano de arbolado (detalle 2). Sin precios, montos, avances ni titulares.
// Lo que no sale de una fuente está en DEDUCIDAS / SIN_DATO.
import { k, G, tiempos, herramientas, piezas, franjaX, franjasX, alLargo, repartir, limpiar, largoPoli, unit, areaPoli, desplazar, camaraGirada } from "./comun.mjs";

export const ID = "nodo", TITULO = "Nodo";
export const ACENTO = "#1B2D93", ACENTO_CARAS = ["#5B6DB5", "#24389A"];      // azules del brochure de Nodo
export const ETIQUETA = "Nodo, parque logístico sobre la Ruta 19 en Córdoba: 14 edificios del masterplan armándose en tres etapas, con el pórtico de ingreso en corte.";
export const VISTA = { w: 1600, h: 720 };
// Vistas giradas de a 90°. La placa, la regla, el pedestal y el pórtico ampliado (una lámina dibujada para la cámara
// original) quedan fijos; el predio gira en el lugar. En el modelo, x crece hacia el este (a lo largo de la ruta) e y hacia
// la Ruta 19 (sur); el fondo del parque es el norte. En las vistas impares la placa pasa a 518 × 953 m y el pedestal se
// corre al rincón vacío del lote (el triángulo al noreste), que en cada vista cae en otra esquina de la placa.
export const VISTAS = [
  { giro: 0, nombre: "Frente a la Ruta 19 y lado este" },
  { giro: 1, nombre: "Lado oeste y frente a la Ruta 19" },
  { giro: 2, nombre: "Fondo y lado oeste" },
  { giro: 3, nombre: "Lado este y fondo" },
];
export const TRAZO = 0.55;

export const STEPS = [
  ["Predio sobre la Ruta 19", "Lote de 20,0030 ha según mensura, con 884,70 m de frente sobre la Autovía Nacional 19, km 13.", 2.6],
  ["Mensura y loteo", "36 lotes y 18.805,40 m² de calle pública; amojonamiento terminado el 5 de enero de 2024.", 2.4],
  ["Desmonte y limpieza", "Cantidad: sin dato.", 2.4],
  ["Caja de calles", "Calles públicas de 14 m entre líneas municipales. Volumen de suelo: sin dato.", 2.4],
  ["Calzadas de hormigón", "Calzada de hormigón de 9 m con veredas de 2,50 m a cada lado.", 2.8],
  ["Cordón cuneta y veredas", "Cordón cuneta en todas las calles y rotonda de giro de 17,50 m de radio.", 2.2],
  ["Ingreso desde la Ruta 19", "Acceso aprobado por Vialidad Nacional: calzada de hormigón simple H-30, alcantarillas y banquinas. Terminado en 2024.", 2.8],
  ["Red de agua", "1.370,30 m de caño de PVC Ø90 clase 6, con válvulas esclusa de Ø90.", 2.4],
  ["Perforación y cisterna", "Pozo al noreste del predio y cisterna de 45,5 m³ (3,5 × 5,2 × 2,5 m) con tanque hidroneumático.", 2.2],
  ["Hidrantes", "5 hidrantes a resorte de 75 mm.", 2.0],
  ["Energía subterránea", "Red eléctrica subterránea. Longitud: sin dato.", 2.2],
  ["Cloacas", "Red de cloacas. Longitud: sin dato.", 2.0],
  ["Fibra óptica", "Red de fibra óptica. Longitud: sin dato.", 2.0],
  ["Cerco perimetral", "Paños de 22,80 m entre pilares de bloque de 2,88 m, con tejido olímpico y postes premoldeados cada 4,60 m.", 2.8],
  ["Forestación", "Arbolado en el perímetro y en las veredas, y espacios verdes del masterplan. Cantidad de árboles: sin dato.", 2.6],
  ["Etapa 1 · Nodo Flex", "Nave 2: 14.400 m² en 24 módulos de 600 m², 240 × 60 m. En ejecución; finalización prevista en marzo de 2027.", 3.4],
  ["Etapa 1 · Naves 1, 3 y 4", "Etapa 1: 30.000 m² en las naves 1 a 4, con pórticos de 20 m de luz y altura útil de 9 a 11 m.", 3.0],
  ["Etapa 1 · Playas de maniobra", "Playón de hormigón H30 de 15 cm: 10.473 m² en Nodo Flex.", 2.4],
  ["Pórtico · estructura", "26,85 × 7,54 m y 6,50 m de alto, en perfiles de alma llena pintados de azul.", 2.8],
  ["Pórtico · cubierta y letras", "Chapa trapezoidal con canaleta y letras NODO de acero de 5,37 × 1,40 m y 15 cm de espesor.", 2.4],
  ["Pórtico · oficina y garita", "Oficina de 7,00 × 5,00 m con entrepiso en seco y módulo de seguridad de 1,50 × 7,54 m en la isla.", 2.8],
  ["Pórtico · barreras y vereda", "2 barreras de ingreso y vereda perimetral de hormigón raspinado de 2,50 m.", 2.0],
  ["Etapa 2 · Naves 5, 6 y 7", "Etapa 2: 30.000 m² en las naves 5 a 9.", 3.0],
  ["Etapa 2 · Naves 8 y 9", "Naves tipo A y AAA, con pisos de hormigón llaneado y red de incendio con hidrantes.", 2.8],
  ["Etapa 2 · Playas de maniobra", "Superficie: sin dato.", 2.2],
  ["Etapa 3 · Naves comerciales", "Naves 10, 11 y 12: 12.000 m² comerciales frente a la ruta.", 2.8],
  ["Etapa 3 · Edificio corporativo", "Edificio 13: 2.000 m².", 2.2],
  ["Etapa 3 · Centro de convenciones", "Edificio 14: 2.500 m². La Etapa 3 suma 17.000 m².", 2.2],
  ["Parque en operación", "Seguridad 24 h, administración, coworking, servicio gastronómico y centro de servicios de 500 m².", 3.6],
];
const { START, TOTAL, S } = tiempos(STEPS);

export const GROUPS = [
  ["terreno", "Predio", "20,0030 ha según mensura (22 ha en la ficha), loteado en 36 lotes."],
  ["calles", "Calles e ingreso", "18.805,40 m² de calle pública de 14 m, calzadas de hormigón e ingreso desde la Ruta 19."],
  ["redes", "Redes", "Agua: 1.370,30 m de PVC Ø90, cisterna de 45,5 m³ y 5 hidrantes; energía subterránea, cloacas y fibra óptica."],
  ["cerco", "Cerco", "Pilares de bloque cada 22,80 m y tejido olímpico sobre postes premoldeados."],
  ["verde", "Forestación", "Arbolado perimetral y de veredas, y espacios verdes del masterplan."],
  ["etapa1", "Etapa 1", "Naves 1 a 4, 30.000 m², con Nodo Flex (nave 2) de 14.400 m²."],
  ["playas", "Playas de maniobra", "Playones de hormigón frente a las naves; 10.473 m² en Nodo Flex."],
  ["acceso", "Pórtico de ingreso", "26,85 × 7,54 × 6,50 m, con oficina de entrepiso en seco y garita en la isla."],
  ["etapa2", "Etapa 2", "Naves logísticas 5 a 9, 30.000 m²."],
  ["etapa3", "Etapa 3", "Naves comerciales 10 a 12, edificio corporativo y centro de convenciones: 17.000 m²."],
  ["operacion", "Operación", "Camiones entrando y saliendo de las naves."],
];
export const EXPLODE = { terreno: [0, 0, -24], redes: [0, 0, -12], calles: [0, 0, 0], cerco: [0, 0, 0], verde: [0, 0, 8], playas: [0, 0, 8], etapa1: [0, 0, 26], etapa2: [0, 0, 46], etapa3: [0, 0, 66], acceso: [0, 0, 14], operacion: [0, 0, 8] };
const GRUPO = ["terreno", "terreno", "terreno", "calles", "calles", "calles", "calles", "redes", "redes", "redes", "redes", "redes", "redes", "cerco", "verde",
  "etapa1", "etapa1", "playas", "acceso", "acceso", "acceso", "acceso", "etapa2", "etapa2", "playas", "etapa3", "etapa3", "etapa3", "operacion"];
const grupoDe = (step) => GRUPO[step];

export const TIRA = [1, 4, 8, 14, 15, 20, 23, 28];
export const CORTE = "Sobre el pedestal, el pórtico de ingreso en corte, ampliado 5 veces: estructura de alma llena, cubierta, oficina con entrepiso, garita en la isla y el paquete de la calzada.";
export const FICHA = [
  ["Superficie", "22 ha", "Ficha web"],
  ["Edificios del masterplan", "14", "9 logísticos, 3 comerciales, corporativo y convenciones"],
  ["Naves logísticas", "60.000 m²", "Naves 1 a 9"],
  ["Naves comerciales", "12.000 m²", "Naves 10 a 12"],
  ["Etapas", "3", "30.000 · 30.000 · 17.000 m²"],
  ["Nodo Flex", "14.400 m²", "Nave 2, en ejecución"],
];
export const FUENTES = [
  "Polígono del predio, calles, rotonda e islas verdes: «Plano Mensura-Loteo R 19.pdf» (06_Agrimensura, mensura y loteo, 20,0030 ha, 36 lotes, 18.805,40 m² de calle pública, amojonamiento del 05/01/2024).",
  "Ubicación, forma y numeración de los 14 edificios y de las tres etapas, superficies por etapa y por uso: brochure «nodo-parque-logistico.pdf» (p. 5, 12 y 13).",
  "Nodo Flex (nave 2): planta «672-NODO-001-Mov de suelo-r01» (240 × 60 m, 13 m a cada lado, 20 m de playón al frente, lote de unos 100 m de fondo) y referencia «nodo10.mjs» (24 módulos de 600 m², 24 portones, playón de 10.473 m², finalización prevista).",
  "Pórtico de ingreso: planos 900, 901 y 902 rev. I (enero 2026) y «Especificaciones técnicas para Pórtico de ingreso_NODO».",
  "Red de agua, cisterna e hidrantes: «8. PROYECTO DE AGUA DE LOTEO R19.pdf» (anexos del permiso de loteo).",
  "Perfil de calle (calzada de 9 m y veredas de 2,50 m) y arbolado: «9. PLANO DE ARBOLADO.pdf», detalle 2. Calzadas de hormigón: brochure (p. 15) y foto aérea de mayo de 2024.",
  "Ingreso desde la ruta: pliego particular y acta de inicio y final de obra (07-Vialidad); resumen de avances 2024 (obra de ingreso terminada).",
  "Cerco: «CERCO PARA PRESUPUESTO 01.pdf» (paño de 22,80 m, pilares de 2,88 m, postes cada 4,60 m, tejido olímpico).",
  "Superficie, cantidad de naves y distancia al aeropuerto: ficha publicada en la web.",
];
export const DEDUCIDAS = [
  "Escala de la mensura: 2,792 px por metro sobre el recorte del plano, comprobada con los seis lados acotados (error menor al 1 %); el área del polígono da 199.570 m² contra 200.030 m² de la mensura. Se giró 18,6° para dejar la ruta abajo.",
  "Edificios del brochure llevados a la mensura con una transformación afín ajustada en 9 puntos (vértices del predio y cruces de calles); error medio de unos 8 m. Las naves 1 a 9 suman así 63.100 m² de huella, contra 60.000 m² del brochure.",
  "Nodo Flex: arranca 6 m al este del lote 18 de la mensura, frente a la isla de la calle diagonal, como en la planta MOV-01; la nave 3 del brochure se corrió 28 m al oeste para no superponerse.",
  "Ancho de la calzada del ingreso: 21 m entre cordones (cota 40-70 de la mensura), con isla de 3,5 m.",
  "Ubicación del pozo y de la cisterna: en la isla de la rotonda del noreste (el proyecto de agua dice «sobre el noreste del lote»).",
  "Trazas de agua, cloaca, energía y fibra: dibujadas siguiendo los ejes de calle; los 5 hidrantes, repartidos parejo.",
  "Frente de portones y playas de maniobra de las naves que no son Nodo Flex: del lado de la calle más cercana, con playa de 20 m como en Nodo Flex.",
  "Alturas: naves logísticas de 11 m (altura útil de 9 a 11 m del brochure); Nodo Flex de 12,60 m (referencia nodo10).",
  "Pórtico real sobre la calle de ingreso, a mitad de camino entre la ruta y la calle norte; el plano 900 lo muestra sobre el ingreso pero sin cota a la ruta.",
  "Árboles: uno cada 12 m en el perímetro y cada 18 m en las veredas (el plano de arbolado no tiene cantidades legibles).",
  "Vistas giradas: gira solo el predio (con la autovía). La placa, la regla, el pedestal y el pórtico ampliado no giran: el pórtico ampliado es una lámina dibujada para la cámara de la vista original. El pedestal va siempre en el rincón vacío del lote (el triángulo del noreste), que según la vista cae atrás a la derecha, atrás a la izquierda, adelante a la izquierda o adelante a la derecha. En las vistas 2 y 4 la placa pasa a 518 × 953 m y el dibujo sale al 74 % de la escala de la vista original.",
  "Contrafrente de Nodo Flex (lado norte, a la vista solo en las vistas giradas): de la planta ARQ-001 rE y la vista exterior ARQ-06b r0B de Menara, los depósitos 1 a 12 abren al norte igual que los 13 a 24 al sur. Se dibujan 6 aleros de 17,50 × 5,00 m a +6,46 m, centrados en los ejes de división (a 20, 60, 100, 140, 180 y 220 m) y 2 portones de 4,45 × 4,70 m a 3,75 m de cada eje, medidos con la separación de ejes de 6,67 m. El frente de la vista original sigue la referencia nodo10 (12 aleros y 24 portones de un solo lado) y no coincide con esos planos: queda para revisar.",
  "Contrafrente de las naves comerciales 10 a 12 (lado del parque): liso, con el despiece de pisos y sin vidriera, como lo muestra el render 01 (Renders/Imagenes_2025_01). Sus extremos oeste llevan la misma vidriera que los extremos este de la vista original; el edificio corporativo y el centro de convenciones, vidriera en todas las caras (mismo render).",
  "Contrafrentes y lados de las naves logísticas 1 y 3 a 9: sin plano de fachadas; van lisos, con el despiece de paneles cada 6,67 m, sin portones.",
  "Vehículos en las vistas giradas: el mismo recorrido por la calle norte. Se comprobó con un script que en ninguna vista un edificio ya construido queda entre el recorrido y la cámara (la calle está a más de 20 m de las naves), así que no hubo que correrlo. Las ruedas van del costado que da a la cámara y las partes de cada máquina se ordenan por profundidad.",
];
export const SIN_DATO = [
  "Volumen de desmonte, de caja de calles y de rellenos.",
  "Longitudes de la red eléctrica, de cloacas y de fibra óptica.",
  "Espesores de la calzada y de la base del ingreso (se dibujan esquemáticos en el corte).",
  "Fundaciones del pórtico (pendientes de cálculo según las especificaciones): se dibujan solo las placas base.",
  "Alturas de las naves comerciales (se dibujan de 8 m), del edificio corporativo (14 m) y del centro de convenciones (9 m).",
  "Superficie de las playas de maniobra de las Etapas 2 y 3.",
  "Ubicación del centro de servicios de 500 m² (no figura en el masterplan).",
  "Cantidad y especie de los árboles.",
];

// ---------------- geometría: mensura (px del recorte) → metros, con la ruta abajo ----------------
const PXM = 2.792, PB = [204, 1373], PA = [2545, 585];
const LAB = Math.hypot(PA[0] - PB[0], PA[1] - PB[1]), UU = [(PA[0] - PB[0]) / LAB, (PA[1] - PB[1]) / LAB], NN = [UU[1], -UU[0]];
const D0 = 460;                                                       // la línea de la ruta queda en y = 460
const K = (p) => { const dx = p[0] - PB[0], dy = p[1] - PB[1]; return [(dx * UU[0] + dy * UU[1]) / PXM, D0 - (dx * NN[0] + dy * NN[1]) / PXM]; };
// masterplan del brochure (px de la p. 5 a 2420 de ancho) → mensura (afín por mínimos cuadrados, 9 puntos)
const AX = [1.54188, -0.02565, -106.75959], AY = [0.00833, 1.51094, -493.59896];
const KB = (p) => K([AX[0] * p[0] + AX[1] * p[1] + AX[2], AY[0] * p[0] + AY[1] * p[1] + AY[2]]);
export const L = 885;
const INTERIOR = [[2545, 585], [1576, 372], [229, 42], [50, 748], [345, 825], [204, 1373]].map(K);
const aRuta = (a, b) => { const t = (D0 - a[1]) / (b[1] - a[1]); return [a[0] + (b[0] - a[0]) * t, D0]; };
const conRuta = (pts) => { const q = pts.map(K); q[q.length - 1] = aRuta(q[q.length - 2], q[q.length - 1]); return q; };
const S1 = conRuta([[546, 121], [366, 826], [533, 1300]]);              // calle oeste (con quiebre en C)
const S2 = [[474, 405], [1598, 673]].map(K);                            // calle norte
const S3 = conRuta([[940, 518], [980, 660], [1005, 808], [1052, 940], [1100, 1085]]);   // calle diagonal
const S4 = [[1598, 673], [1700, 641], [1862, 578], [1898, 530]].map(K); // calle noreste hasta la rotonda
const S6 = conRuta([[1598, 673], [1672, 885]]);                         // ingreso desde la ruta
const ROT = K([1903, 505]), R_ROT = 17.5, R_EV1 = 6.6;
const EV3 = [[927, 538], [960, 546], [976, 614]].map(K);
const CALLES = [{ e: S1, w: 9 }, { e: S2, w: 9 }, { e: S3, w: 9 }, { e: S4, w: 9 }, { e: S6, w: 21 }];
const VERDES = [[[372, 755], [398, 615], [630, 668]], [[737, 695], [858, 720], [748, 760]], [[1150, 742], [1320, 690], [1335, 612], [1712, 676], [1510, 688], [1192, 800]]].map((p) => p.map(KB));
// edificios del masterplan (huella del brochure) y frente de portones
const BR = {
  1: [[[1167, 592], [1262, 612], [1248, 675], [1153, 655]], [1205, 700]], 3: [[[520, 447], [660, 478], [637, 582], [498, 551]], [565, 610]],
  4: [[[362, 808], [638, 712], [678, 850], [410, 940]], [720, 790]], 5: [[[240, 388], [385, 418], [350, 553], [213, 523]], [410, 480]],
  6: [[[195, 572], [345, 603], [315, 740], [172, 708]], [370, 670]], 7: [[[160, 755], [298, 787], [285, 858], [145, 822]], [320, 830]],
  8: [[[777, 808], [940, 750], [973, 835], [803, 893]], [755, 855]], 9: [[[410, 940], [678, 850], [718, 940], [441, 1040]], [745, 905]],
  10: [[[1188, 805], [1500, 688], [1515, 720], [1200, 835]], [1350, 850]], 11: [[[797, 935], [1110, 830], [1120, 870], [808, 975]], [960, 990]],
  12: [[[455, 1072], [728, 970], [740, 1000], [462, 1105]], [600, 1120]], 13: [[[313, 1092], [380, 1072], [402, 1130], [335, 1152]], [370, 1170]],
  14: [[[287, 962], [332, 945], [357, 1018], [318, 1033]], [290, 1050]],
};
const orientar = (p) => (areaPoli(p) < 0 ? [...p].reverse() : p);
// Nodo Flex: 240 × 60 m, 20 m detrás de la línea de la calle norte, desde 6 m al este del lote 18 (planta MOV-01)
const P18 = K([906, 495]), P26 = K([1449, 632]), DIR2 = unit([P26[0] - P18[0], P26[1] - P18[1]]);
const NOR2 = (() => { const n = [-DIR2[1], DIR2[0]]; return n[1] < 0 ? n : [-n[0], -n[1]]; })();
const en2 = (a, b) => [P18[0] + DIR2[0] * a + NOR2[0] * b, P18[1] + DIR2[1] * a + NOR2[1] * b];
const NAVE2 = orientar([en2(6, 20), en2(246, 20), en2(246, 80), en2(6, 80)]);
const LOTE2 = orientar([en2(-7, 0.5), en2(259, 0.5), en2(259, 99), en2(-7, 99)]);
const EDIF = [];
// si una huella del brochure asoma fuera del predio (error de la transformación), se corre hacia adentro hasta quedar a 6 m del borde
function cercano(pol, p) { let best = null, bd = 1e9; for (let i = 0; i < pol.length; i++) { const a = pol[i], b = pol[(i + 1) % pol.length], ab = [b[0] - a[0], b[1] - a[1]];
  const t = Math.max(0, Math.min(1, ((p[0] - a[0]) * ab[0] + (p[1] - a[1]) * ab[1]) / (ab[0] ** 2 + ab[1] ** 2))), q = [a[0] + ab[0] * t, a[1] + ab[1] * t], d = Math.hypot(q[0] - p[0], q[1] - p[1]); if (d < bd) { bd = d; best = q; } } return best; }
export const CORRIDAS = {};
function meter(n, pts) { const adentro = desplazar(INTERIOR, -6); let tot = [0, 0];
  for (let it = 0; it < 8; it++) { let peor = null, dmax = 0;
    for (const p of pts) if (!dentro(adentro, p)) { const c = cercano(adentro, p), d = Math.hypot(c[0] - p[0], c[1] - p[1]); if (d > dmax) { dmax = d; peor = [(c[0] - p[0]) * 1.05, (c[1] - p[1]) * 1.05]; } }
    if (!peor) break; pts = pts.map(([x, y]) => [x + peor[0], y + peor[1]]); tot = [tot[0] + peor[0], tot[1] + peor[1]]; }
  if (Math.hypot(...tot) > 0.5) CORRIDAS[n] = Math.round(Math.hypot(...tot)); return pts; }
for (const [n, [q, fr]] of Object.entries(BR)) {
  let pts = q.map(KB); if (+n === 3) pts = pts.map(([x, y]) => [x - DIR2[0] * 28, y - DIR2[1] * 28]);
  pts = meter(+n, pts);
  const num = +n, et = num <= 4 ? 1 : num <= 9 ? 2 : 3;
  EDIF.push({ n: num, q: orientar(pts), frente: KB(fr), et, h: num <= 9 ? 11 : num <= 12 ? 8 : num === 13 ? 14 : 9, log: num <= 9 });
}
EDIF.push({ n: 2, q: NAVE2, frente: en2(126, 0), et: 1, h: 12.6, log: true, flex: true });

// ---------------- utilidades de planta ----------------
function dentro(pol, p) { let c = false; for (let i = 0, j = pol.length - 1; i < pol.length; j = i++) { const a = pol[i], b = pol[j]; if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < ((b[0] - a[0]) * (p[1] - a[1])) / (b[1] - a[1]) + a[0]) c = !c; } return c; }
const nrm = (a, b) => { const u = unit([b[0] - a[0], b[1] - a[1]]); return [-u[1], u[0]]; };
function paralela(p, d) {          // polilínea desplazada d metros, con inglete exacto
  return p.map((q, i) => {
    const n1 = i > 0 ? nrm(p[i - 1], q) : null, n2 = i < p.length - 1 ? nrm(q, p[i + 1]) : null;
    if (!n1) return [q[0] + n2[0] * d, q[1] + n2[1] * d]; if (!n2) return [q[0] + n1[0] * d, q[1] + n1[1] * d];
    const m = unit([n1[0] + n2[0], n1[1] + n2[1]]), c = m[0] * n1[0] + m[1] * n1[1];
    return [q[0] + (m[0] * d) / c, q[1] + (m[1] * d) / c];
  });
}
const cinta = (e, w) => [...paralela(e, w / 2), ...paralela(e, -w / 2).reverse()];
const circulo = (c, r, n = 40) => Array.from({ length: n }, (_, i) => [c[0] + r * Math.cos((2 * Math.PI * i) / n), c[1] + r * Math.sin((2 * Math.PI * i) / n)]);
// tramos de una polilínea que quedan fuera de todos los polígonos de excl
function tramos(pl, excl, paso = 0.6) {
  const out = []; let run = [];
  for (const q of alLargo(pl, paso)) { const fuera = !excl.some((e) => dentro(e, q.p)); if (fuera) run.push(q.p); else { if (run.length > 1) out.push(run); run = []; } }
  const fin = pl[pl.length - 1]; if (!excl.some((e) => dentro(e, fin))) run.push(fin);
  if (run.length > 1) out.push(run); return out;
}
const centro = (p) => [p.reduce((t, q) => t + q[0], 0) / p.length, p.reduce((t, q) => t + q[1], 0) / p.length];
const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

export function build({ width = 1600, height = 720, azimuth = 72, elevation = 38, pad = 14, giro = 0 } = {}) {
  // Dos cámaras: P0 para el soporte (placa, regla, pedestal y pórtico ampliado, fijos en pantalla) y P, la misma girada
  // GQ × 90° sobre el centro del lote, para el predio. Con giro 0 son la misma y el dibujo es el revisado.
  const GQ = ((giro % 4) + 4) % 4, par = GQ % 2 === 0;
  const LOT = par ? { x: -26, y: -8, w: 938, d: 518, r: 6 } : { x: -26, y: -8, w: 518, d: 953, r: 6 };
  const CS = [443, 251], CT = par ? CS : [233, 460.5];          // centro del lote: en el predio y sobre el soporte
  const aSoporte = ([x, y, z = 0]) => { const dx = x - CS[0], dy = y - CS[1], [u, v] = [[dx, dy], [dy, -dx], [-dx, -dy], [-dy, dx]][GQ]; return [CT[0] + u, CT[1] + v, z]; };
  // pedestal del pórtico ampliado: en el rincón vacío del lote (noreste), que cae atrás a la derecha, atrás a la izquierda,
  // adelante a la izquierda o adelante a la derecha según la vista
  const PED = [{ x: 698, y: 22, w: 168, d: 100 }, { x: 30, y: 20, w: 168, d: 100 }, { x: 20, y: 360, w: 168, d: 100 }, { x: 300, y: 780, w: 168, d: 100 }][GQ], ZP = 0.8;
  const ALTOS = [[0, D0, 14], [L, D0, 14], [300, 120, 14]];
  const P0 = k.fitProjection([...k.boxCorners(LOT, -9, 0), ...(GQ === 0 ? ALTOS : ALTOS.map(aSoporte)), [PED.x + 92, PED.y + 38, 40]], width, height, { pad, azimuth, elevation });
  const P = camaraGirada(P0, GQ, CS, CT);
  const TS = herramientas(P0), T = herramientas(P);
  const { at, Sd, Ln, D_, depth, box, bar, prisma, cajaGirada, lines, poli, cyl, hcyl, cono, plano, grupo } = T;
  const V = G.viewOf(P), V0 = G.viewOf(P0);
  // partes de un conjunto armado en un solo put: [[punto de referencia], svg]. En la vista original quedan en el orden
  // dado; en las giradas se ordenan de atrás hacia adelante. "ultimas" (ruedas) van siempre al final.
  const orden = (items, ultimas = "") => (GQ === 0 ? items : [...items].sort((a, b) => depth(a[0]) - depth(b[0]))).map((it) => it[1]).join("") + ultimas;
  const LAYER = { ground: -9e6, earth: -8e6, bed: -7e6, vereda: -6.5e6, bed2: -6e6, pad: -5.5e6, lotl: -5e6, net: -4e6, mid: 0, top: 8e6 };
  const { parts, put, tAt } = piezas({ STEPS, START, LAYER, grupoDe, largo: L });
  const kd = (x, y, z = 0) => depth([x, y, z]);
  const NB = 14, bw = L / NB, franjas = (pol) => Array.from({ length: NB }, (_, i) => franjasX(pol, i * bw - 0.05, (i + 1) * bw + 0.05).map((p) => ({ i, x: (i + 0.5) * bw, p }))).flat().filter((f) => f.p.length >= 3);   // franjasX separa los lóbulos de un lote cóncavo
  const vid = { tone: "lo", className: "glass", crease: "none" };
  const CAJA = CALLES.map((c) => cinta(c.e, c.w + 5)), CALZ = CALLES.map((c) => cinta(c.e, c.w));
  const RUEDO = circulo(ROT, R_ROT + 2.5), RUEDO_C = circulo(ROT, R_ROT), ISLA1 = circulo(ROT, R_EV1, 24);
  const d6 = unit([S6[1][0] - S6[0][0], S6[1][1] - S6[0][1]]);
  const ISLA2 = cinta([lerp(S6[0], S6[1], 0.2), lerp(S6[0], S6[1], 0.93)], 3.5);
  const ocupado = EDIF.map((b) => desplazar(b.q, 3));

  // ---- base: placa con regla cada 20 m, autovía al frente y pedestal del pórtico ampliado ----
  const base = [];
  base.push(`<path class="iso-halo" d="${k.haloOf(LOT, -12, 6, P0)}"/>`);
  for (const [x, y] of k.corners(LOT, 16).sort((a, b) => TS.depth([...a, 0]) - TS.depth([...b, 0]))) base.push(TS.Sd(k.cylinder(x, y, 9, -12, 3, P0, 24), { tone: "lo" }));
  base.push(TS.Sd(k.slabOf(LOT, -9, 9, P0, 8, 1.2), { tone: "mid" }), TS.Ln(k.planOutline(k.insetPlan(LOT, 8), 0, P0, 8), { tone: "lo" }));
  { const yr = LOT.y + LOT.d - 13, t = k.topTicks(LOT.x + 26, LOT.x + LOT.w - 27, 20, 5, yr, 0, [3, 7], P0);     // en la vista original: de 0 a L
    base.push(TS.Sd(k.slabOf({ x: LOT.x + 4, y: yr - 2, w: LOT.w - 9, d: 10, r: 1 }, 0, 0.3, P0, 2), { tone: "lo", crease: "none" }), TS.Ln(t.minor, { tone: "lo" }), TS.Ln(t.major, { tone: "mid" }));
    base.push(TS.D_(k.corners(LOT, 6).map(([x, y]) => TS.at([x, y, 0])), { size: 0.9 })); }
  // Autovía 19: dos calzadas con su eje, banquina y cuneta del lado del parque
  const tira = (y0, y1) => [[-22, y0], [L + 22, y0], [L + 22, y1], [-22, y1]];
  base.push(plano(tira(D0 + 1, D0 + 8), 0.03, { tono: 2 }), poli([[-22, D0 + 4.5], [L + 22, D0 + 4.5]], 0.05, { tone: "faint" }));
  base.push(plano(tira(D0 + 9, D0 + 19), 0.05, { clase: "g3" }), poli([[-22, D0 + 14], [L + 22, D0 + 14]], 0.08, { tone: "faint", dashed: true }));
  base.push(plano(tira(D0 + 22, D0 + 32), 0.05, { clase: "g3" }), poli([[-22, D0 + 27], [L + 22, D0 + 27]], 0.08, { tone: "faint", dashed: true }));
  base.push(plano(INTERIOR, 0.06, { tono: 2, borde: "mid" }));
  // pedestal del pórtico ampliado (soporte: no gira)
  base.push(TS.box(PED.x, PED.y, PED.w, PED.d, 0, ZP, { tone: "lo", crease: "lo" })
    + k.faceTextSvg(k.topMatrix([PED.x + 3, PED.y + PED.d - 9], ZP + 0.02, P0, "x"), "PÓRTICO DE INGRESO EN CORTE", { size: 4.2, tone: "mid" })
    + k.faceTextSvg(k.topMatrix([PED.x + 3, PED.y + PED.d - 3.5], ZP + 0.02, P0, "x"), "AMPLIADO 5 VECES", { size: 3.6, tone: "lo" }));

  // ---- 0 Predio: estacas en los vértices de la mensura ----
  { const s = S["Predio sobre la Ruta 19"], fuera = START[S["Caja de calles"]];
    INTERIOR.forEach(([x, y]) => put("mid", s, box(x - 1, y - 1, 2, 2, 0, 5, { tone: "hi" }), { x, key: kd(x, y, 2), t1: fuera }));
    put("lotl", s, poli(INTERIOR, 0.5, { tone: "lo", dashed: true }, true), { x: 0, t1: fuera, frac: 0.1 }); }
  // ---- 1 Mensura: ejes de calle replanteados y mojones ----
  { const s = S["Mensura y loteo"], fuera = START[S["Calzadas de hormigón"]];
    CALLES.forEach((c, i) => put("lotl", s, poli(c.e, 0.5, { tone: "faint", dashed: true }), { x: c.e[0][0], key: i, t1: fuera }));
    const moj = [...CALLES.flatMap((c) => [...paralela(c.e, 7), ...paralela(c.e, -7)])].filter((p) => dentro(INTERIOR, p));
    put("lotl", s, D_(moj.map(([x, y]) => at([x, y, 0.6])), { size: 0.6, tone: "hi" }), { x: 300, key: 10, t1: fuera, frac: 0.6 }); }
  // ---- 2 Desmonte: monte bajo desde el inicio, se retira en franjas ----
  { const s = S["Desmonte y limpieza"];
    for (const f of franjas(INTERIOR)) { const matas = [];
      for (let a = 0; a < 60; a++) { const px = f.i * bw + 2 + ((a * 37.3) % (bw - 4)), py = 4 + ((a * 61.7 + f.i * 13) % 452);
        if (dentro(INTERIOR, [px, py]) && dentro(INTERIOR, [px + 2, py + 1])) matas.push([[px, py, 0.3], [px + 1.6, py + 0.6, 2.2]], [[px + 1.8, py, 0.3], [px + 0.9, py + 0.4, 2.6]]); }
      put("ground", s, plano(f.p, 0.12, { tono: 3 }) + lines(matas, { tone: "lo" }), { key: GQ === 0 ? f.i : depth([f.x, 250, 0]) * 1e-3, t0: 0, t1: tAt(s, f.x) }); }   // franjas de atrás hacia adelante
    for (const f of franjas(INTERIOR)) put("earth", s, plano(f.p, 0.1, { tono: 1 }), { x: f.x, key: f.i }); }
  // ---- 3–5 Calles: caja, calzada de hormigón con juntas, veredas y cordón cuneta ----
  { const sc = S["Caja de calles"], sh = S["Calzadas de hormigón"], sv = S["Cordón cuneta y veredas"];
    CAJA.forEach((p, i) => put("bed", sc, plano(p, 0.14, { clase: "g2" }), { x: CALLES[i].e[0][0], key: i }));
    put("bed", sc, plano(RUEDO, 0.14, { clase: "g2" }), { x: ROT[0], key: 9 });
    CAJA.forEach((p, i) => put("vereda", sv, plano(p, 0.22, { tono: 3 }), { x: CALLES[i].e[0][0], key: i }));
    put("vereda", sv, plano(RUEDO, 0.22, { tono: 3 }), { x: ROT[0], key: 9 });
    CALZ.forEach((p, i) => put("bed2", sh, plano(p, 0.3, { clase: "g1" }), { x: CALLES[i].e[0][0], key: i }));
    put("bed2", sh, plano(RUEDO_C, 0.3, { clase: "g1" }), { x: ROT[0], key: 9 });
    // juntas de contracción cada 10 m (de cordón a cordón)
    CALLES.forEach((c, i) => { const otras = CALZ.filter((_, j) => j !== i).concat([RUEDO_C]);
      const js = alLargo(c.e, 10, { desde: 5 }).filter((q) => !otras.some((o) => dentro(o, q.p))).map((q) => { const n = [-q.d[1], q.d[0]], w = c.w / 2;
        return [[q.p[0] - n[0] * w, q.p[1] - n[1] * w, 0.32], [q.p[0] + n[0] * w, q.p[1] + n[1] * w, 0.32]]; }).filter(([a, b]) => !otras.some((o) => dentro(o, a) || dentro(o, b)));
      put("lotl", sh, lines(js, { tone: "faint" }), { x: c.e[0][0], key: 20 + i, frac: 0.6 }); });
    // cordón cuneta: bordes de calzada fuera de las demás calzadas
    CALLES.forEach((c, i) => { const otras = CALZ.filter((_, j) => j !== i).concat([RUEDO_C]);
      for (const sg of [1, -1]) for (const t of tramos(paralela(c.e, (sg * c.w) / 2), otras)) put("lotl", sv, poli(t, 0.36, { tone: "mid" }), { x: t[0][0], key: 40 + i }); });
    put("lotl", sv, poli(RUEDO_C, 0.36, { tone: "mid" }, true), { x: ROT[0], key: 49 });
    // islas verdes de la mensura (E.V. 1, 2 y 3)
    for (const [isla, j] of [[ISLA1, 0], [ISLA2, 1], [EV3, 2]]) put("lotl", sv, plano(isla, 0.4, { clase: "g1", borde: "mid" }), { x: isla[0][0], key: 60 + j }); }
  // ---- 6 Ingreso desde la ruta: carril de giro, alcantarilla bajo la calle y banquinas ----
  { const s = S["Ingreso desde la Ruta 19"], [xe] = S6[1];
    put("bed2", s, plano([[xe - 10.5, D0], [xe + 10.5, D0], [xe + 46, D0 + 9], [xe - 46, D0 + 9]], 0.32, { clase: "g1", borde: "mid" }), { x: xe, key: 30 });
    put("lotl", s, lines([[[xe - 10.5, D0, 0.36], [xe - 46, D0 + 9, 0.36]], [[xe + 10.5, D0, 0.36], [xe + 46, D0 + 9, 0.36]]], { tone: "mid" })
      + lines([0.25, 0.5, 0.75].map((t) => [[xe - 10.5 - 35.5 * t, D0 + 9 * t, 0.34], [xe + 10.5 + 35.5 * t, D0 + 9 * t, 0.34]]), { tone: "faint" }), { x: xe, key: 31 });
    put("mid", s, hcyl([xe - 14, D0 + 4.5, 0.6], [1, 0, 0], 0.6, 28, { tone: "hi" }) + box(xe - 15, D0 + 2.6, 1, 3.8, 0, 1.3, { tone: "mid" }) + box(xe + 14, D0 + 2.6, 1, 3.8, 0, 1.3, { tone: "mid" }), { x: xe, key: kd(xe, D0 + 4.5, 0.6) });
    put("lotl", s, poli([[-20, D0 + 4.5], [L + 20, D0 + 4.5]], 0.1, { tone: "lo" }), { x: 0, key: 32, frac: 0.3 }); }
  // ---- 7–12 Redes por los ejes de calle ----
  { const s = S["Red de agua"], ag = CALLES.map((c) => paralela(c.e, c.w / 2 + 1.2));
    ag.forEach((e, i) => put("net", s, grupo("lacc", poli(e, 0.42, { tone: "hi", dashed: true })), { x: e[0][0], key: 100 + i }));
    put("net", s, D_(repartir(ag, 14).map((q) => at([...q.p, 0.5])), { size: 0.7, tone: "hi" }), { x: 300, key: 110, frac: 0.9 });
    const sp = S["Perforación y cisterna"], [cx, cy] = ROT;
    put("mid", sp, orden([[[cx - 1.45, cy, 0.75], box(cx - 3.2, cy - 2.6, 3.5, 5.2, 0.4, 0.7, { tone: "mid", crease: "lo" })], [[cx - 1.6, cy - 0.8, 1.2], box(cx - 2.2, cy - 1.4, 1.2, 1.2, 1.1, 0.25, { tone: "hi", crease: "none" })],
      [[cx + 2.4, cy + 1.2, 1.1], cyl(cx + 2.4, cy + 1.2, 0.6, 0.4, 1.4, { tone: "hi" }, 14)], [[cx + 2.4, cy - 2, 0.65], cyl(cx + 2.4, cy - 2, 0.3, 0.4, 0.5, { tone: "lo" }, 10)]]) + lines([[[cx + 2.4, cy - 2, 0.9], [cx + 2.4, cy - 2, 6]], [[cx + 1, cy - 3.2, 0.4], [cx + 2.4, cy - 2, 6]], [[cx + 3.8, cy - 0.8, 0.4], [cx + 2.4, cy - 2, 6]]], { tone: "mid" })
      + D_([at([cx + 2.4, cy - 2, 6.1])], { size: 0.7, tone: "hi" }) + D_([at([cx + 1, cy - 3.2, 0.42]), at([cx + 3.8, cy - 0.8, 0.42])], { size: 0.6, tone: "mid" }), { x: cx, key: kd(cx, cy, 1) });
    const sh = S["Hidrantes"];
    repartir(ag, 5).forEach((q) => put("mid", sh, grupo("acc", cyl(q.p[0], q.p[1], 0.8, 0.4, 1.6, { tone: "mid" }, 12)) + D_([at([...q.p, 2.4])], { size: 0.6, tone: "lit" }), { x: q.p[0], key: kd(...q.p, 1) }));
    const se = S["Energía subterránea"];
    CALLES.forEach((c, i) => put("net", se, poli(paralela(c.e, -(c.w / 2 + 1.2)), 0.44, { tone: "mid", dashed: true }), { x: c.e[0][0], key: 200 + i }));
    put("net", se, D_(repartir(CALLES.map((c) => paralela(c.e, -(c.w / 2 + 1.2))), 9).map((q) => at([...q.p, 0.6])), { size: 0.9, tone: "mid" }), { x: 300, key: 210, frac: 0.9 });
    const sk = S["Cloacas"];
    CALLES.forEach((c, i) => put("net", sk, poli(c.e, 0.4, { tone: "mid", dotted: true }), { x: c.e[0][0], key: 300 + i }));
    put("net", sk, D_(repartir(CALLES.map((c) => c.e), 22).map((q) => at([...q.p, 0.42])), { size: 0.75, tone: "lo" }), { x: 300, key: 310, frac: 0.9 });
    const sf = S["Fibra óptica"];
    CALLES.forEach((c, i) => put("net", sf, poli(paralela(c.e, -(c.w / 2 + 1.9)), 0.46, { tone: "lo", dotted: true }), { x: c.e[0][0], key: 400 + i })); }
  // ---- 13 Cerco: pilares de bloque cada 22,80 m, postes cada 4,60 m y tejido ----
  { const s = S["Cerco perimetral"], linea = desplazar(INTERIOR, -1), bocas = [S1, S3, S6].map((e) => e[e.length - 1]);
    const hueco = (p) => bocas.some((b, i) => Math.hypot(p[0] - b[0], p[1] - b[1]) < (i === 2 ? 15 : 9));
    const postes = alLargo(linea, 4.56, { cerrada: true }).filter((q) => !hueco(q.p) && !INTERIOR.some((v) => Math.hypot(q.p[0] - v[0], q.p[1] - v[1]) < 4));
    for (let i = 0; i < NB; i++) { const mios = postes.filter((q) => q.p[0] >= i * bw && q.p[0] < (i + 1) * bw); if (!mios.length) continue;
      const al = []; for (let j = 0; j < mios.length - 1; j++) if (Math.abs(mios[j + 1].s - mios[j].s) < 5) al.push([[...mios[j].p, 2.14], [...mios[j + 1].p, 2.14]], [[...mios[j].p, 1.1], [...mios[j + 1].p, 1.1]]);
      const pil = mios.filter((q) => Math.round(q.s / 4.56) % 5 === 0);
      put("mid", s, lines(mios.map((q) => [[...q.p, 0.1], [...q.p, 2.14]]), { tone: "mid" }) + lines(al, { tone: "lo" }) + pil.map((q) => cajaGirada(q.p, q.d, 0.83, 0.6, 0.1, 2.78, { tone: "hi", crease: "lo" })).join(""), { x: (i + 0.5) * bw, key: -4e5 + i }); } }
  // ---- 14 Forestación: perímetro, veredas y espacios verdes ----
  const arbol = (x, y, r = 2.2) => lines([[[x, y, 0.3], [x, y, 2.4]]], { tone: "lo" }) + Sd(G.sphereOf([x, y, 3.8], r, P), { tone: "mid" });
  { const s = S["Forestación"], calles = [...CAJA, RUEDO];
    VERDES.forEach((v, i) => put("vereda", s, plano(v, 0.3, { clase: "g1", borde: "lo" }), { x: centro(v)[0], key: 900 + i }));
    const libres = (p) => dentro(INTERIOR, p) && !calles.some((c) => dentro(c, p)) && !ocupado.some((o) => dentro(o, p)) && !dentro(LOTE2, p);
    const pts = [];
    for (const q of alLargo(desplazar(INTERIOR, -4), 12, { cerrada: true })) if (libres(q.p)) pts.push(q.p);
    for (const c of CALLES) for (const sg of [1, -1]) for (const q of alLargo(paralela(c.e, sg * (c.w / 2 + 4.6)), 18, { desde: 9 })) if (libres(q.p)) pts.push(q.p);
    for (const v of VERDES) { const xs = v.map((p) => p[0]), ys = v.map((p) => p[1]);
      for (let x = Math.min(...xs) + 6; x < Math.max(...xs); x += 13) for (let y = Math.min(...ys) + 6; y < Math.max(...ys); y += 13) { const p = [x + ((y * 7) % 5), y]; if (dentro(desplazar(v, -3), p) && libres(p)) pts.push(p); } }
    pts.sort((a, b) => kd(...a) - kd(...b)).forEach((p) => put("mid", s, arbol(p[0], p[1]), { x: p[0], key: kd(p[0], p[1], 3) })); }

  // ---- naves ----
  function edificio(b, st) {
    const q = b.q, z0 = 0.3, h = b.h, ztop = z0 + h + 0.02;
    const cls = b.et === 1 ? "" : "g1";
    let o = prisma(q, z0, h, { tone: "hi", crease: "lo", ...(cls ? { className: cls } : {}) });
    const l01 = Math.hypot(q[1][0] - q[0][0], q[1][1] - q[0][1]), l12 = Math.hypot(q[2][0] - q[1][0], q[2][1] - q[1][1]);
    const [a0, a1, a2, a3] = l01 >= l12 ? [q[0], q[1], q[2], q[3]] : [q[1], q[2], q[3], q[0]], Lg = Math.max(l01, l12), W = Math.min(l01, l12);
    const tl = [];
    if (b.log) { const nb = Math.max(2, Math.round(Lg / 6.67)); for (let i = 1; i < nb; i++) tl.push([[...lerp(a0, a1, i / nb), ztop], [...lerp(a3, a2, i / nb), ztop]]);
      const nl = Math.max(1, Math.round(W / 20)); for (let j = 1; j < nl; j++) tl.push([[...lerp(a0, a3, j / nl), ztop], [...lerp(a1, a2, j / nl), ztop]]); }
    else { const nb = Math.max(2, Math.round(Lg / 5)); for (let i = 1; i < nb; i++) tl.push([[...lerp(a0, a1, i / nb), ztop], [...lerp(a3, a2, i / nb), ztop]]); }
    o += lines(tl, { tone: "faint" });
    // caras a la vista: paneles o pisos y portones del lado del frente
    let mejor = -1, dm = 1e9; for (let i = 0; i < 4; i++) { const m = lerp(q[i], q[(i + 1) % 4], 0.5), d = Math.hypot(m[0] - b.frente[0], m[1] - b.frente[1]); if (d < dm) { dm = d; mejor = i; } }
    for (let i = 0; i < 4; i++) {
      const a = q[i], c = q[(i + 1) % 4], e = unit([c[0] - a[0], c[1] - a[1]]), n = [e[1], -e[0]], le = Math.hypot(c[0] - a[0], c[1] - a[1]);
      if (n[0] * V[0] + n[1] * V[1] <= 0.02) continue;
      const off = (t, dz = 0) => [a[0] + e[0] * t + n[0] * 0.05, a[1] + e[1] * t + n[1] * 0.05, dz];
      if (b.log) { const nb = Math.max(1, Math.round(le / 6.67)), vl = []; for (let j = 1; j < nb; j++) vl.push([off((le * j) / nb, z0 + 0.1), off((le * j) / nb, z0 + h)]); o += lines(vl, { tone: "faint" }); }
      else { const pisos = Math.max(1, Math.floor(h / 3.5)), hl = []; for (let j = 1; j < pisos; j++) hl.push([off(0, z0 + j * (h / pisos)), off(le, z0 + j * (h / pisos))]); o += lines(hl, { tone: "lo" });
        // contrafrente de las naves comerciales (lado del parque, solo visible en las vistas giradas): el render 01 de
        // Imagenes_2025_01 lo muestra ciego, así que va liso, con el despiece de pisos y sin vidriera
        if (GQ !== 0 && b.n >= 10 && b.n <= 12 && i === (mejor + 2) % 4) continue;
        // vidriera continua en planta baja, con parantes cada 3 m
        const m = lerp(a, c, 0.5); o += cajaGirada([m[0] + n[0] * 0.08, m[1] + n[1] * 0.08], e, le - 2, 0.1, z0 + 0.3, 2.8, vid);
        const np = Math.max(1, Math.floor((le - 2) / 3)), pl = []; for (let j = 1; j < np; j++) { const t = 1 + ((le - 2) * j) / np; pl.push([[a[0] + e[0] * t + n[0] * 0.14, a[1] + e[1] * t + n[1] * 0.14, z0 + 0.3], [a[0] + e[0] * t + n[0] * 0.14, a[1] + e[1] * t + n[1] * 0.14, z0 + 3.1]]); }
        o += lines(pl, { tone: "mid" }); }
      if (i === mejor && b.log) {
        if (b.flex) { for (let j = 0; j < 12; j++) { const t = 20 * j + 10; for (const dx of [-2.6, 2.6]) o += cajaGirada([a[0] + e[0] * (t + dx) + n[0] * 0.08, a[1] + e[1] * (t + dx) + n[1] * 0.08], e, 4, 0.12, z0, 5, { tone: "lo", className: "dk", crease: "none" });
            o += cajaGirada([a[0] + e[0] * t + n[0] * 1.6, a[1] + e[1] * t + n[1] * 1.6], e, 11, 3.1, z0 + 5.8, 0.3, { tone: "mid", crease: "none" }); } }
        else { const np = Math.max(2, Math.floor(le / 12)); for (let j = 0; j < np; j++) { const t = (le * (j + 0.5)) / np; o += cajaGirada([a[0] + e[0] * t + n[0] * 0.08, a[1] + e[1] * t + n[1] * 0.08], e, 4, 0.12, z0, 5, { tone: "lo", className: "dk", crease: "none" }); } }
      }
      // contrafrente de Nodo Flex (lado norte, solo a la vista en las vistas giradas). Planta ARQ-001 rE y vista exterior
      // ARQ-06b r0B de Menara: los depósitos 1 a 12 abren al norte como los 13 a 24 al sur, con 6 aleros de 17,50 × 5,00 m a
      // +6,46 m centrados en los ejes de división (cada 40 m desde los 20 m) y 2 portones de 4,45 × 4,70 m a 3,75 m de cada eje
      if (GQ !== 0 && b.flex && i === (mejor + 2) % 4) for (let j = 0; j < 6; j++) { const t = 20 + 40 * j;
        for (const dx of [-3.75, 3.75]) o += cajaGirada([a[0] + e[0] * (t + dx) + n[0] * 0.08, a[1] + e[1] * (t + dx) + n[1] * 0.08], e, 4.45, 0.12, z0, 4.7, { tone: "lo", className: "dk", crease: "none" });
        o += cajaGirada([a[0] + e[0] * t + n[0] * 2.5, a[1] + e[1] * t + n[1] * 2.5], e, 17.5, 5.0, z0 + 6.46, 0.3, { tone: "mid", crease: "none" }); }
    }
    const c = centro(q);
    // número en el techo: en las giradas se escribe sobre los ejes del soporte, para que se siga leyendo de izquierda a derecha
    const cn = GQ === 0 ? c : aSoporte(c);
    o += k.faceTextSvg(k.topMatrix([cn[0] - 3.5, cn[1] + 4], ztop + 0.01, GQ === 0 ? P : P0, "x"), String(b.n), { size: b.n === 2 ? 14 : 10, tone: "lo" });
    return { svg: o, key: kd(c[0], c[1], h / 2) };
  }
  // playa de maniobra: franja de 20 m delante del frente de portones (Nodo Flex: todo su lote)
  function playa(b) {
    if (b.flex) return LOTE2;
    let mejor = 0, dm = 1e9; for (let i = 0; i < 4; i++) { const m = lerp(b.q[i], b.q[(i + 1) % 4], 0.5), d = Math.hypot(m[0] - b.frente[0], m[1] - b.frente[1]); if (d < dm) { dm = d; mejor = i; } }
    const a = b.q[mejor], c = b.q[(mejor + 1) % 4], e = unit([c[0] - a[0], c[1] - a[1]]), n = [e[1], -e[0]];
    return [a, c, [c[0] + n[0] * 20, c[1] + n[1] * 20], [a[0] + n[0] * 20, a[1] + n[1] * 20]];
  }
  { const pasoDe = (b) => (b.flex ? S["Etapa 1 · Nodo Flex"] : b.et === 1 ? S["Etapa 1 · Naves 1, 3 y 4"] : b.n <= 7 ? S["Etapa 2 · Naves 5, 6 y 7"] : b.n <= 9 ? S["Etapa 2 · Naves 8 y 9"] : b.n <= 12 ? S["Etapa 3 · Naves comerciales"] : b.n === 13 ? S["Etapa 3 · Edificio corporativo"] : S["Etapa 3 · Centro de convenciones"]);
    for (const b of EDIF) { const st = pasoDe(b), { svg, key } = edificio(b, st), c = centro(b.q);
      put("mid", st, svg, { x: c[0], key });
      if (b.log) { const pl = playa(b), sp = b.et === 1 ? S["Etapa 1 · Playas de maniobra"] : S["Etapa 2 · Playas de maniobra"];
        const jt = []; if (!b.flex) for (let j = 1; j < 4; j++) jt.push([[...lerp(pl[0], pl[3], j / 4), 0.36], [...lerp(pl[1], pl[2], j / 4), 0.36]]);
        else for (let j = 1; j < 10; j++) jt.push([[...lerp(pl[0], pl[3], j / 10), 0.36], [...lerp(pl[1], pl[2], j / 10), 0.36]]);
        put("pad", sp, plano(pl, 0.34, { clase: "g1", borde: "lo" }) + lines(jt, { tone: "faint" }), { x: c[0], key: b.n }); } }
    // Nodo Flex en obra: grúa y huella mientras se arma
    const sf = S["Etapa 1 · Nodo Flex"]; put("lotl", sf, grupo("prox", plano(NAVE2, 0.4, { tono: "top", borde: "mid", costura: false })), { x: NAVE2[0][0], key: 70, t0: START[sf] + 0.1, t1: tAt(sf, 500) + 0.3 }); }

  // ---- pórtico: pieza a pieza en coordenadas propias (u a lo ancho, v a lo largo de la calle, z) ----
  // H: herramientas de la cámara con que se dibuja (T para el pórtico real, que gira con el predio; TS para la lámina
  // ampliada sobre el pedestal, que no gira). En la vista original son la misma.
  function portico(o, eu, ev, sc, zb, full, keyBase, H) {
    const { prisma, lines, depth, at, cyl } = H, V = G.viewOf(H.P);
    const W =(u, v, z = 0) => [o[0] + eu[0] * u * sc + ev[0] * v * sc, o[1] + eu[1] * u * sc + ev[1] * v * sc, zb + z * sc];
    const M = (u, v, lu, lv, z, h, st) => prisma(orientar([W(u, v), W(u + lu, v), W(u + lu, v + lv), W(u, v + lv)].map((p) => p.slice(0, 2))), zb + z * sc, h * sc, st);
    const ML = (pairs, st) => lines(pairs.map(([a, b]) => [W(...a), W(...b)]), st);
    const kk = (u, v, z) => keyBase + depth(W(u, v, z)) * (full ? 1 : 1);
    const pon = (paso, svg, [u, v, z], dt = 0, extra = 0) => put(full ? "top" : "mid", S[paso], svg, { key: kk(u, v, z) + extra, t0: tAt(S[paso]) + dt, g: "acceso" });
    const azul = { tone: "mid", className: "acc", crease: "lo" };
    const veU = eu[0] * V[0] + eu[1] * V[1] > 0, veV = ev[0] * V[0] + ev[1] * V[1] > 0;     // qué lados se ven
    const CU = [0.22, 26.63], CV = [1.22, 6.76];
    if (!full) {   // pórtico real: volúmenes simples
      if (GQ === 0) {
        pon("Pórtico · estructura", CU.flatMap((u) => CV.map((v) => M(u - 0.22, v - 0.15, 0.45, 0.3, 0, 6.0, azul))).join(""), [13, 4, 3]);
        pon("Pórtico · cubierta y letras", M(0, 0, 26.85, 7.54, 6.0, 0.5, azul) + M(0, 0, 26.85, 7.54, 6.5, 0.1, { tone: "hi", crease: "lo" }), [13, 4, 6.5], 0, 50);
        pon("Pórtico · oficina y garita", M(19.4, 1.22, 7.0, 5.33, 0, 6.0, { tone: "mid", className: "g3", crease: "lo" }) + M(8.05, 0, 1.5, 7.54, 0, 2.8, { tone: "hi", crease: "lo" }), [20, 4, 2], 0, 10);
      } else {     // giradas: cada columna, la oficina y la garita con su propia clave; la cubierta, encima de todo
        CU.forEach((u) => CV.forEach((v) => pon("Pórtico · estructura", M(u - 0.22, v - 0.15, 0.45, 0.3, 0, 6.0, azul), [u, v, 3])));
        pon("Pórtico · cubierta y letras", M(0, 0, 26.85, 7.54, 6.0, 0.5, azul) + M(0, 0, 26.85, 7.54, 6.5, 0.1, { tone: "hi", crease: "lo" }), [13, 4, 6.5], 0, 50);
        pon("Pórtico · oficina y garita", M(19.4, 1.22, 7.0, 5.33, 0, 6.0, { tone: "mid", className: "g3", crease: "lo" }), [22.9, 3.9, 3]);
        pon("Pórtico · oficina y garita", M(8.05, 0, 1.5, 7.54, 0, 2.8, { tone: "hi", crease: "lo" }), [8.8, 3.77, 1.4]);
      }
      return;
    }
    // paquete de la calzada (esquemático) y suelo bajo la vereda
    pon("Pórtico · estructura", M(-0.6, -3, 20.0, 13.6, -0.5, 0.3, { tone: "mid", className: "g2", crease: "lo" }) + M(-0.6, -3, 20.0, 13.6, -0.2, 0.2, { tone: "hi", className: "g1", crease: "lo" })
      + ML([2, 5.4, 8.8].map((v) => [[-0.6, v, 0.005], [19.4, v, 0.005]]).concat([[[3.9, -3, 0.005], [3.9, 10.6, 0.005]], [[14.6, -3, 0.005], [14.6, 10.6, 0.005]]]), { tone: "faint" }), [9, 3, -1], 0, -200);
    pon("Pórtico · estructura", M(19.4, -1.4, 10.0, 10.8, -0.5, 0.48, { tone: "lo", className: "g2", crease: "lo" }), [24, 4, -1], 0, -199);
    // isla con pretil de contención
    pon("Pórtico · estructura", M(7.85, -2.6, 1.9, 12.7, 0, 0.18, { tone: "mid", crease: "lo" }), [8.8, 4, 0.1], 0, -150);
    // placas base y columnas de alma llena, vigas y marcos de borde
    CU.forEach((u, i) => CV.forEach((v, j) => {
      pon("Pórtico · estructura", M(u - 0.35, v - 0.3, 0.7, 0.6, u > 20 ? 0.12 : 0, 0.04, { tone: "hi", crease: "none" }) + M(u - 0.22, v - 0.15, 0.45, 0.3, (u > 20 ? 0.12 : 0) + 0.04, 5.96 - (u > 20 ? 0.12 : 0), azul)
        + D_([[-0.25, -0.2], [0.25, -0.2], [-0.25, 0.2], [0.25, 0.2]].map(([a, b]) => at(W(u + a, v + b, (u > 20 ? 0.12 : 0) + 0.045))), { size: 0.55, tone: "hi" }), [u, v, 3], (i * 2 + j) * 0.15);
    }));
    for (const v of CV) pon("Pórtico · estructura", M(0, v - 0.15, 26.85, 0.3, 6.0, 0.5, azul) + ML([3, 6, 9, 12, 15, 18, 21, 24].map((u) => [[u, v + (veV ? 0.152 : -0.152), 6.02], [u, v + (veV ? 0.152 : -0.152), 6.48]]), { tone: "lo" }), [13, v, 6.25], 0.9, 5);
    for (const u of [0, 26.4]) pon("Pórtico · estructura", M(u, 1.37, 0.45, 5.24, 6.0, 0.5, azul), [u, 4, 6.25], 1.0, 4);
    // correas de reticulado sobre las vigas, a la vista donde se cortó la chapa
    { const cs = []; for (let u = 17.3; u < 26.6; u += 0.9) cs.push(M(u, 0, 0.1, 7.54, 6.5, 0.14, { tone: "mid", crease: "none" }));
      pon("Pórtico · cubierta y letras", cs.join(""), [22, 4, 6.6], 0, 30); }
    // chapa trapezoidal (hasta u = 17: el resto queda abierto para ver la oficina) y canaleta
    pon("Pórtico · cubierta y letras", M(0, -0.05, 17.2, 7.64, 6.64, 0.06, { tone: "hi", crease: "lo" })
      + ML(Array.from({ length: 34 }, (_, i) => [[0.25 + i * 0.5, -0.05, 6.705], [0.25 + i * 0.5, 7.59, 6.705]]), { tone: "faint" })
      + M(0, (veV ? 7.59 : -0.25), 17.2, 0.2, 6.45, 0.25, { tone: "lo", crease: "none" }), [8, 4, 6.7], 0.5, 40);
    // letras NODO de acero sobre la viga del frente
    pon("Pórtico · cubierta y letras", M(19.3, CV[1] - 0.1, 5.6, 0.12, 6.5, 0.06, { tone: "lo", crease: "none" })
      + k.faceTextSvg(k.sideMatrix(W(19.4, (veV ? CV[1] + 0.1 : CV[0] - 0.1)).slice(0, 2), zb + 6.56 * sc, H.P, "left"), "NODO", { size: (1.4 * sc) / 0.7, tone: "hi" }), [22, CV[1], 7.2], 1.2, 60);
    // oficina: platea de hormigón llaneado, panel de chapa gris en los lados del fondo y muros cortados a 1,10 m en los del frente
    const OU = 19.4, OV = 1.22, OLU = 7.0, OLV = 5.33, Z0 = 0.12, gris = { tone: "mid", className: "g3", crease: "lo" };
    pon("Pórtico · oficina y garita", M(OU, OV, OLU, OLV, 0, 0.12, { tone: "lo", className: "g2", crease: "lo" }), [OU + 3.5, OV + 2.6, 0.06], 0, -100);
    const muroV = (v, h, dt, cortado) => pon("Pórtico · oficina y garita", M(OU, v, OLU, 0.12, Z0, h, gris) + ML(Array.from({ length: 13 }, (_, i) => [[OU + 0.5 + i * 0.5, v + (v > 3 ? 0.122 : -0.002), Z0 + 0.05], [OU + 0.5 + i * 0.5, v + (v > 3 ? 0.122 : -0.002), Z0 + h]]), { tone: "faint" }), [OU + 3.5, v, cortado ? 0.5 : 3], dt, cortado ? 20 : -60);
    const muroU = (u, h, dt, cortado) => pon("Pórtico · oficina y garita", M(u, OV, 0.12, OLV, Z0, h, gris) + ML(Array.from({ length: 10 }, (_, i) => [[u + (u > 22 ? 0.122 : -0.002), OV + 0.5 + i * 0.5, Z0 + 0.05], [u + (u > 22 ? 0.122 : -0.002), OV + 0.5 + i * 0.5, Z0 + h]]), { tone: "faint" }), [u, OV + 2.6, cortado ? 0.5 : 3], dt, cortado ? 20 : -60);
    muroV(veV ? OV : OV + OLV - 0.12, 5.88, 0.1, false); muroV(veV ? OV + OLV - 0.12 : OV, 1.1, 0.9, true);
    muroU(veU ? OU : OU + OLU - 0.12, 5.88, 0.2, false); muroU(veU ? OU + OLU - 0.12 : OU, 1.1, 1.0, true);
    // ventana DVH en el muro del fondo
    { const vv = veV ? OV + 0.122 : OV + OLV - 0.134; pon("Pórtico · oficina y garita", M(OU + 0.8, vv, 2.6, 0.012, Z0 + 0.9, 1.6, vid) + ML([[[OU + 2.1, vv + 0.006, Z0 + 0.9], [OU + 2.1, vv + 0.006, Z0 + 2.5]]], { tone: "mid" }), [OU + 2, vv, 1.5], 0.4, -40); }
    // baños de 1,49 × 2,35 m con tabiques de Durlock, inodoro y lavatorio; kitchenette
    pon("Pórtico · oficina y garita", M(24.85, OV + 0.12, 0.08, OLV - 0.24, Z0, 2.6, { tone: "hi", crease: "lo" }) + M(24.85, OV + 2.6, 1.45, 0.08, Z0, 2.6, { tone: "hi", crease: "lo" }) + M(23.2, OV + 0.9, 0.08, 3.4, Z0, 2.6, { tone: "hi", crease: "lo" }), [24.5, OV + 2.6, 1.3], 0.5, -10);
    for (const v of [OV + 0.9, OV + 3.6]) pon("Pórtico · oficina y garita", cyl(...W(25.9, v).slice(0, 2), 0.2 * sc, zb + Z0 * sc, 0.4 * sc, { tone: "hi" }, 14) + M(26.05, v - 0.2, 0.2, 0.4, Z0, 0.8, { tone: "hi", crease: "lo" }) + M(25.1, v + 0.9, 0.45, 0.35, Z0 + 0.8, 0.12, { tone: "hi", crease: "lo" }), [25.9, v, 0.5], 0.7);
    pon("Pórtico · oficina y garita", M(23.32, OV + 1.0, 0.6, 1.4, Z0, 0.9, { tone: "hi", crease: "lo" }) + M(23.37, OV + 1.1, 0.4, 0.5, Z0 + 0.9, 0.02, { tone: "lo", className: "dk", crease: "none" }), [23.6, OV + 1.7, 0.5], 0.75);
    // escritorios y sillas
    const mesa = (u, v, lu, lv) => M(u, v, lu, lv, Z0, 0.74, { tone: "hi", crease: "lo" }) + M(u, v, lu, lv, Z0 + 0.74, 0.03, { tone: "lo", className: "dk", crease: "none" });
    pon("Pórtico · oficina y garita", mesa(20.6, OV + 1.6, 0.8, 2.2), [21, OV + 2.7, 0.4], 0.8);
    for (const v of [OV + 1.9, OV + 3.1]) pon("Pórtico · oficina y garita", M(21.6, v, 0.45, 0.45, Z0, 0.45, { tone: "mid", crease: "lo" }) + M(22.0, v, 0.06, 0.45, Z0 + 0.45, 0.45, { tone: "mid", crease: "lo" }), [21.8, v + 0.2, 0.4], 0.85);
    // entrepiso en seco: perfiles galvanizados, cielorraso de Durlock y placas OSB (cubre la mitad para ver la planta baja)
    pon("Pórtico · oficina y garita", M(OU + 0.12, OV + 0.12, 3.6, OLV - 0.24, 3.0, 0.06, { tone: "hi", crease: "lo" }) + M(OU + 0.12, OV + 0.12, 3.6, OLV - 0.24, 3.06, 0.2, { tone: "mid", className: "g2", crease: "none" })
      + M(OU + 0.12, OV + 0.12, 3.6, OLV - 0.24, 3.26, 0.04, { tone: "hi", className: "g1", crease: "lo" })
      + ML(Array.from({ length: 7 }, (_, i) => [[OU + 0.12 + (i + 0.5) * 0.5, OV + 0.12, 3.305], [OU + 0.12 + (i + 0.5) * 0.5, OV + OLV - 0.12, 3.305]]), { tone: "faint" }), [OU + 1.9, OV + 2.6, 3.2], 1.2, 40);
    // módulo de seguridad en la isla: chapa lisa blanca, vidrios con DVH y puerta
    { const gu = 8.05, side = veU ? gu + 1.5 : gu - 0.012;
      pon("Pórtico · oficina y garita", M(gu, 0, 1.5, 7.54, 0.18, 2.8, { tone: "hi", crease: "lo" }) + M(gu - 0.08, -0.08, 1.66, 7.7, 2.98, 0.1, { tone: "mid", crease: "none" })
        + M(side, 0.6, 0.012, 2.4, 1.2, 1.2, vid) + M(side, 4.6, 0.012, 1.0, 0.18, 2.1, { tone: "lo", className: "dk", crease: "none" })
        + M(gu + 0.2, veV ? 7.54 : -0.012, 1.1, 0.012, 1.2, 1.2, vid), [gu + 0.75, 3.8, 1.5], 1.6); }
    // vereda perimetral de hormigón raspinado (2,50 m) y 2 barreras de ingreso
    pon("Pórtico · barreras y vereda", M(16.9, -1.38, 12.56, 10.71, -0.02, 0.02, { tone: "hi", className: "g1", crease: "none" })
      + ML(Array.from({ length: 4 }, (_, i) => [[16.9, -1.38 + (i + 1) * 2.14, 0.005], [OU, -1.38 + (i + 1) * 2.14, 0.005]]), { tone: "faint" }), [23, 4, -0.02], 0, -190);
    for (const [u0, u1, v] of [[7.85, 0.6, -1.6], [9.75, 18.8, 9.1]]) {
      const lado = Math.sign(u1 - u0);
      pon("Pórtico · barreras y vereda", M(u0 + (lado > 0 ? 0.05 : -0.45), v - 0.2, 0.4, 0.4, 0.18, 1.0, { tone: "mid", crease: "lo" })
        + ML([[[u0 + lado * 0.2, v, 1.05], [u1, v, 1.05]]], { tone: "mid" }) + D_([at(W(u1, v, 1.05))], { size: 0.7, tone: "mid" })
        , [(u0 + u1) / 2, v, 1], 0.4);
    }
  }
  // pórtico real sobre la calle de ingreso
  const eu6 = (() => { const e = [-d6[1], d6[0]]; return e[0] > 0 ? e : [-e[0], -e[1]]; })();
  const PC = lerp(S6[0], S6[1], 0.55), O6 = [PC[0] - eu6[0] * 9.7 - d6[0] * 3.77, PC[1] - eu6[1] * 9.7 - d6[1] * 3.77];
  portico(O6, eu6, d6, 1, 0.32, false, 0, { ...T, P });
  // pórtico ampliado 5 veces sobre el pedestal (la calzada apoya en el pedestal): lámina dibujada con la cámara del soporte
  const OP = [PED.x + 6, PED.y + 20], SC = 5;
  portico(OP, [1, 0], [0, 1], SC, ZP + 0.5 * SC, true, 1e5, { ...TS, P: P0 });
  // línea de referencia del pórtico real al pedestal: del predio (cámara P) al soporte (cámara P0); en las giradas llega a la
  // esquina del pedestal más cercana en pantalla
  { const pc = at([...lerp(O6, PC, 1), 0.5]), esq = [[PED.x, PED.y + 14], [PED.x + PED.w, PED.y + 14], [PED.x, PED.y + PED.d - 14], [PED.x + PED.w, PED.y + PED.d - 14]];
    const pe = GQ === 0 ? esq[2] : esq.reduce((m, q) => { const a = TS.at([...q, 0.5]), b = TS.at([...m, 0.5]); return Math.hypot(a[0] - pc[0], a[1] - pc[1]) < Math.hypot(b[0] - pc[0], b[1] - pc[1]) ? q : m; });
    put("lotl", S["Pórtico · estructura"], grupo("lacc", Ln(k.pathOf([pc, TS.at([...pe, 0.5])]), { tone: "mid", dashed: true })) + D_([at([...PC, 0.6]), TS.at([...pe, 0.6])], { size: 0.9, tone: "mid" }), { x: PC[0], key: 80, g: "acceso" }); }

  // ---- operación: camiones en las playas ----
  const camion = (x, y, dir) => orden([[[x, y, 2.8], cajaGirada([x, y], dir, 13.5, 2.6, 1.3, 3.0, { tone: "hi", crease: "lo" })], [[x + dir[0] * 8.6, y + dir[1] * 8.6, 2.3], cajaGirada([x + dir[0] * 8.6, y + dir[1] * 8.6], dir, 2.6, 2.5, 0.9, 2.8, { tone: "mid", crease: "lo" })]]);
  { const s = S["Parque en operación"], pts = [];
    for (const b of EDIF.filter((e) => e.log)) { const pl = playa(b), e = unit([pl[1][0] - pl[0][0], pl[1][1] - pl[0][1]]), n = [e[1], -e[0]];
      const fr = b.flex ? [[0.18, 2], [0.42, 2], [0.66, 2]] : [[0.35, 1], [0.7, 1]];
      for (const [t] of fr) { const p0 = b.flex ? lerp(NAVE2[0], NAVE2[1], t) : lerp(pl[0], pl[1], t); pts.push([p0[0] + n[0] * 10, p0[1] + n[1] * 10, n]); } }
    pts.sort((a, b) => kd(a[0], a[1]) - kd(b[0], b[1])).forEach(([x, y, n], i) => put("mid", s, camion(x, y, [-n[0], -n[1]]), { x, key: kd(x, y, 2) + 0.5, t0: tAt(s, x) + 0.3 + (i % 4) * 0.2 })); }

  // ---- máquinas de obra y camiones (circulan por la calle norte) ----
  const veh = {};
  // las ruedas van en el costado que da a la cámara y se pintan al final (en la vista original, como se revisó); las demás
  // partes de cada máquina se ordenan por profundidad en las vistas giradas (orden)
  const ry = (y) => (GQ === 0 || V[1] < 0 ? y : -y - 0.5);
  const rueda = (x, y, r = 0.9) => Sd(G.disc(0, 0.5, r, G.frameAlong([x, ry(y), r], [0, 1, 0]), P), { tone: "lo" });
  veh.topadora = orden([[[0, 0, 1.7], box(-3, -1.8, 6, 3.6, 0.9, 1.6, { tone: "mid" })], [[-0.3, 0, 3.5], box(-1.6, -1.4, 2.6, 2.8, 2.5, 2.0, { tone: "hi", crease: "lo" })], [[3.45, 0, 1.35], box(3.2, -2.4, 0.5, 4.8, 0.4, 1.9, { tone: "lo" })],
    [[0, -1.85, 0.8], box(-3.2, -2.2, 6.4, 0.7, 0.3, 1.0, { tone: "lo" })], [[0, 1.85, 0.8], box(-3.2, 1.5, 6.4, 0.7, 0.3, 1.0, { tone: "lo" })]]);
  veh.moto = orden([[[0, 0, 2], box(-5, -1.2, 10, 2.4, 1.5, 1.0, { tone: "mid" })], [[-2.9, 0, 3.6], box(-4.2, -1.3, 2.6, 2.6, 2.5, 2.2, { tone: "hi", crease: "lo" })], [[0.55, 0, -1], bar([-0.5, -2.6, 0.9], [1.6, 2.6, 0.9], 0.4, 1.0, [0, 0, 1], { tone: "lo" })]],
    rueda(-4, -1.5) + rueda(-2.2, -1.5) + rueda(4.4, -1.5));
  veh.rodillo = orden([[[2.2, 0, 1.1], hcyl([2.2, -1.5, 1.1], [0, 1, 0], 1.1, 3.0, { tone: "hi" })], [[-1.1, 0, 1.55], box(-3.4, -1.3, 4.6, 2.6, 0.9, 1.3, { tone: "mid" })], [[-1.8, 0, 3.15], box(-2.8, -1.0, 2, 2, 2.2, 1.9, { tone: "hi", crease: "lo" })]], rueda(-2.6, -1.6, 0.8));
  veh.retro = orden([[[0, 0, 1.6], box(-2.6, -1.3, 5.2, 2.6, 0.9, 1.4, { tone: "mid" })], [[-0.1, 0, 3.3], box(-1.2, -1.1, 2.2, 2.2, 2.3, 2.0, { tone: "hi", crease: "lo" })], [[3.3, 0, 4.0], bar([1.4, 0, 2.6], [5.2, 0, 5.4], 0.45, 0.6, [0, 1, 0], { tone: "mid" })],
    [[6.2, 0, 3.3], bar([5.2, 0, 5.4], [7.2, 0, 1.2], 0.4, 0.5, [0, 1, 0], { tone: "lo" })]], rueda(-1.8, -1.6) + rueda(1.6, -1.6));
  veh.mixer = orden([[[-0.1, 0, -9], box(-4.6, -1.2, 9, 2.4, 0.9, 0.6, { tone: "lo" })], [[0.8, 0, 3.4], Sd(G.solidOf([[0, 0.6], [0.7, 1.35], [3.6, 1.35], [5.4, 0.7], [5.5, 0.01]], G.frameAlong([-1.9, 0, 2.6], unit([1, 0, 0.3])), P), { tone: "hi" })], [[-3.5, 0, 2.5], box(-4.6, -1.2, 2.2, 2.4, 1.5, 2.0, { tone: "hi", crease: "lo" })]],
    rueda(-3.6, -1.4) + rueda(2.2, -1.4) + rueda(3.4, -1.4));
  veh.hidrogrua = orden([[[0, 0, -9], box(-4.2, -1.25, 8.4, 2.5, 0.9, 0.8, { tone: "lo" })], [[3.5, 0, 2.35], box(2.4, -1.2, 2.2, 2.4, 1.2, 2.3, { tone: "mid" })], [[-3.2, 0, 5.6], bar([-1.6, 0, 1.8], [-4.8, 0, 9.4], 0.4, 0.5, [0, 1, 0], { tone: "mid" })],
    [[-4.8, 0, 9.8], box(-5.6, -0.8, 1.6, 1.6, 9.2, 1.2, { tone: "hi", lit: true })]], rueda(-3.2, -1.5) + rueda(3.2, -1.5));
  veh.camion = orden([[[-0.05, 0, 2.8], box(-6.8, -1.3, 13.5, 2.6, 1.3, 3.0, { tone: "hi", crease: "lo" })], [[8.3, 0, 2.3], box(7.0, -1.25, 2.6, 2.5, 0.9, 2.8, { tone: "mid", crease: "lo" })]], rueda(-5, -1.4) + rueda(-3.6, -1.4) + rueda(7.6, -1.4));
  veh.grua = orden([[[0, 0, -9], box(-4, -1.3, 8, 2.6, 0.9, 1.2, { tone: "mid" })], [[-2.6, 0, 3], box(-3.6, -1.1, 2, 2.2, 2.1, 1.8, { tone: "hi", crease: "lo" })], [[5, 0, 12], bar([0, 0, 2.1], [10, 0, 22], 0.5, 0.5, [0, 1, 0], { tone: "mid" })],
    [[10, 0, 12], lines([[[10, 0, 22], [10, 0, 12]]], { tone: "lo" }) + box(9.4, -0.6, 1.2, 1.2, 11, 1, { tone: "hi", lit: true })]], rueda(-2.6, -1.4) + rueda(2.6, -1.4));
  const [ta, tb] = S2, mS2 = (tb[1] - ta[1]) / (tb[0] - ta[0]), yS2 = ta[1] - mS2 * ta[0];
  const TR = [["topadora", "Desmonte y limpieza"], ["moto", "Caja de calles"], ["rodillo", "Caja de calles"], ["mixer", "Calzadas de hormigón"], ["mixer", "Calzadas de hormigón"], ["retro", "Red de agua"], ["retro", "Cloacas"], ["hidrogrua", "Energía subterránea"],
    ["grua", "Etapa 1 · Nodo Flex"], ["mixer", "Etapa 1 · Playas de maniobra"], ["grua", "Etapa 2 · Naves 5, 6 y 7"], ["camion", "Parque en operación"], ["camion", "Parque en operación"]];
  const tracks = TR.map(([v, st], i) => { const s = S[st], ida = i % 2 === 0; return { v, y: yS2, m: mS2, x0: ida ? ta[0] + 12 : tb[0] - 12, x1: ida ? tb[0] - 12 : ta[0] + 12, t0: START[s], t1: START[s] + STEPS[s][2], a: START[s] + 0.12 + (i % 3) * 0.1, b: START[s] + STEPS[s][2] * 0.85 }; });
  const vx = k.axisVector(P, [1, 0, 0]), vy = k.axisVector(P, [0, 1, 0]), vz = k.axisVector(P, [0, 0, 1]);
  return { P, base: base.join(""), parts, veh, tracks, vx, vy, vz, sx: k.axisVector(P0, [1, 0, 0]), sy: k.axisVector(P0, [0, 1, 0]), largo: L, START, TOTAL, width, height };
}
