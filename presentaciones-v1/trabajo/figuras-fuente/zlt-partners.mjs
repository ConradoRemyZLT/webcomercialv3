// ZLT Partners en estilo anatomy: la nave de cross-docking de Gualeguaychú (Entre Ríos) armándose por rubros de obra,
// con un tramo de dock en corte, ampliado 2,5 veces, para ver fundación, columna, cubierta, cerramiento, dock y piso.
// Se dibuja Gualeguaychú porque es la sede con el legajo más completo; según el brochure corporativo las tres sedes
// (San Juan, Mendoza y Gualeguaychú) son naves del mismo tipo, de 4.350 m² cada una.
// Planos (legajo de arquitectura, Menara): ARQ-001 (implantación), ARQ-002 (techos), ARQ-004 y ARQ-005 (cortes y vistas),
// EEM-001 (chapas de cubierta y aireadores), EEM-004 (cenefas y correas), EHA-001 a EHA-009 y planilla de doblado (fundaciones),
// PPA-001 a PPA-004 (movimiento de suelos, pisos, juntas y pavimentos), OFI-001 (oficinas). Tareas: cronograma de obra
// (solo nombres de tareas y cantidades de unidades). Instalaciones (17/11/2026): INS-001 a INS-005 (cloaca, pluvial y agua),
// ARQ-003 r3 y ARQ-008 r1 (replanteo, sala de bombas y plateas), EEM-002 a EEM-006 (paneles, portones, zinguería, vanos, eólicos),
// red contra incendio de Hidrobombas (Revisión 03: planos v4r1, memoria GPHB-ZLT-MT-001, tanques rev2) y eléctrica de Electro-Ing
// (memoria Rev 05 y planos 16 a 18). Sin precios, montos ni avances.
import { k, G, tiempos, herramientas, piezas, camaraGirada, detallesOrdenados } from "./comun.mjs";

export const ID = "zlt-partners", TITULO = "ZLT Partners · Gualeguaychú";
export const ACENTO = "#26262B", ACENTO_CARAS = ["#7C7C84", "#55555C"];       // marca ZLT Partners: negro (logo); a confirmar
export const ETIQUETA = "ZLT Partners: nave de cross-docking de Gualeguaychú, desarrollada para un cliente, armándose por rubros de obra, con un tramo de dock en corte ampliado.";
export const VISTA = { w: 1600, h: 720 };
export const TRAZO = 0.75;
export const ZOOM_MAX = 64;                                              // hay detalle fino (bulones): el zoom llega más lejos
// Vistas giradas de a 90°. El soporte (placa, regla y tramo en corte) queda fijo y el predio gira sobre él.
// El texto de corte de la vista original ubica el tramo «arriba a la derecha», y eso solo es cierto ahí: al girar, el
// tramo queda arriba al centro (el soporte no gira, pero su encuadre cambia). Las tres giradas usan el mismo texto sin
// la referencia de posición, que es lo único que dejaba de ser cierto. DECISIÓN PRESTADA (19/11, Claudio): el texto de
// una figura es contenido y lo escribe Manuel — ver Decisiones_prestadas_2026-11-19.md.
const CORTE_GIRADO = "La fachada de docks en corte (×2,5), sobre su pedestal; delante, la base (×5) y la rodilla (×7) de una columna de borde, ampliadas. Al acercarse a cualquier columna se ven sus uniones reales.";
export const VISTAS = [
  { giro: 0, nombre: "Frente de docks y lateral oeste" },
  { giro: 1, nombre: "Lateral oeste y fondo", corte: CORTE_GIRADO },
  { giro: 2, nombre: "Fondo y lateral este", corte: CORTE_GIRADO },
  { giro: 3, nombre: "Lateral este y frente de docks", corte: CORTE_GIRADO },
];

export const STEPS = [
  ["Replanteo", "Ejes A a M (71,16 m) y 1 a 11 (60 m), con punto fijo a 50 m de la esquina SE del lote.", 2.4],
  ["Retiro de suelo vegetal", "Capa vegetal de 10 cm en toda la superficie.", 2.2],
  ["Relleno y compactación", "Suelo seleccionado en capas de 20 cm, al 95 % del Proctor estándar.", 2.6],
  ["Zapatas", "Corridas de 0,40 m: 2,45 m de ancho en A y M y 2,10 m en los frentes. Bases de 1,20 × 1,20 m a −1,20 m bajo el borde y de 2,50 × 1,20 m en D, G y J.", 2.8],
  ["Zapata de docks", "Zapata en T de 2,10 m a −1,90 m, con tabique de 25 cm hasta el piso. Bajo las columnas, fustes de hasta 0,80 × 1,10 m y pozos hasta −3,00 m.", 2.6],
  ["Columnas", "Perfiles armados: de borde en A y M, interiores en D, G y J solo en los pórticos 3, 5, 7 y 9, y una por eje en los frentes.", 3.0],
  ["Vigas de los pórticos", "11 dinteles cada 6 m, en 6 tramos abulonados por faldón; en los ejes pares apoyan sobre vigas de apeo de 12 m.", 3.0],
  ["Cruces de San Andrés", "Ángulos L 50,8 × 4,8 en cruz: paredes A y M en los vanos 1–2, 5–6 y 9–10, y cubierta.", 2.0],
  ["Correas de cubierta", "33 correas CC160 por faldón, de 5,99 m, a tope sobre clips soldados al dintel.", 2.6],
  ["Correas laterales", "Correas CC160 cada 1,00 m de altura para el cerramiento de los cuatro lados.", 2.2],
  ["Aislación de cubierta", "230 rollos de lana de vidrio de 50 mm con una cara aluminizada.", 2.2],
  ["Chapa U45", "270 chapas U45 galvanizadas cal. 22 de 36,50 m; cumbrera a +10,40 m.", 3.0],
  ["Aireadores eólicos", "36 aireadores de 0,60 m en dos filas junto a la cumbrera.", 2.0],
  ["Zócalo de bloques", "Zócalo de ladrillo block de 40 cm de alto en todo el perímetro.", 2.0],
  ["Paneles de fachada", "Panel de chapa con 50 mm de aislación, blanco en ambas caras.", 3.0],
  ["Cenefas y zinguería", "Chapa prepintada blanca N° 22: cierre de cenefa en los frentes (4 × 36 m), cumbrera de 1,18 m (61 m) y esquineros de 6,40 m.", 2.2],
  ["Canaletas y bajadas", "Canaletas de chapa galvanizada N° 24: 2 de 60,73 m en A y M y 1 de 35,40 m en el alero. 12 bajadas CPVC Ø160 y 3 Ø110, de 6,50 m.", 2.4],
  ["Piso industrial", "Hormigón H-30 de 15 cm con malla Q188: 546 m³ y 295 mallas.", 3.0],
  ["Endurecedor y juntas", "Endurecedor no metálico, llaneado mecánico y pasadores Ø16 cada 40 cm.", 2.2],
  ["Docks de carga", "2 docks a −1,20 m, con lugar previsto para 3 docks futuros.", 2.4],
  ["Puertas de dock", "Puertas seccionales de 2,50 × 3,00 m con sellos de dock.", 2.2],
  ["Portones corredizos", "2 portones de 5,00 × 4,50 m, de dos hojas de 2,60 m sobre un riel de 10,40 m: frente (F–G) y lateral oeste (ejes 2–3).", 2.2],
  ["Alero", "Alero de 36 m por 4 m a +5,25 m: 36 chapas T-101 de 4,00 m, con tensores y cenefa de 0,48 m.", 2.4],
  ["Salidas de emergencia", "3 puertas de 0,96 m: en el fondo junto a A y a M, y en el frente de docks junto a M.", 2.0],
  ["Oficinas · tabiques", "Bloque de 24,69 × 10,20 m dentro de la nave, con tabiques de 3,00 m.", 2.6],
  ["Oficinas · terminaciones", "Comedor, administración, sala de reuniones, sanitarios y data center.", 2.6],
  ["Desagües y agua", "Cloaca PP Ø110 con 4 cámaras a biodigestor de 600 l y lecho filtrante. Albañal de docks de 28,70 m con 14 rejillas y 2 caños Ø160. Agua de pozo a tanque de 1.000 l.", 2.8],
  ["Eléctrica e iluminación", "Pilar T3 de 50 kVA y doble caño PVC Ø110 enterrado. 77 campanas LED de 150 W en 8 filas, 4 circuitos sobre bandeja de 300 mm. Columnas de 7,30 m cada 20 m.", 3.0],
  ["Reserva y sala de bombas", "4 tanques de 75 m³ (Ø 3,50 × 7,80 m) sobre platea de 10,40 × 9,80 m. Sala de 3,99 × 5,19 m con 2 bombas principales y una jockey.", 2.8],
  ["Hidrantes y rociadores", "7 bocas de 2½\" con manguera de 25 m. 384 rociadores K 11,2 en 16 ramales de Ø1½\" cada 4 m, con 2 estaciones de control. Toma de impulsión en el cerco.", 3.2],
  ["Playa de maniobras", "Hormigón H-30 de 15 cm con malla Q188: 518 m³ y 284 mallas.", 3.0],
  ["Estacionamiento, garita y cerco", "15 módulos de 5,00 × 2,50 m, garita de ingreso y cerco perimetral.", 2.6],
  ["Operación de cross-docking", "La nave en funcionamiento para Mercado Libre: camiones en los docks.", 3.6],
];
const { START, TOTAL, S } = tiempos(STEPS);

export const GROUPS = [
  ["terreno", "Terreno", "Retiro de 10 cm de suelo vegetal y relleno compactado al 95 % Proctor."],
  ["fundaciones", "Fundaciones", "5 zapatas corridas y 6 tipos de base, de hormigón H-30: 0,40 m bajo los muros y bases hasta −1,50 m; en los docks, zapata en T a −1,90 m y pozos hasta −3,00 m."],
  ["estructura", "Estructura", "Columnas y dinteles armados de alma llena en 11 ejes cada 6 m, vigas de apeo en D, G y J y correas CC160."],
  ["cubierta", "Cubierta", "Chapa U45 cal. 22 sobre lana de vidrio de 50 mm, 36 aireadores eólicos, canaletas de chapa N° 24 y 15 bajadas pluviales."],
  ["cerramientos", "Cerramientos", "Zócalo de block de 40 cm, panel de 50 mm, zinguería blanca, 2 portones corredizos de 5,00 × 4,50 m y 3 salidas de emergencia."],
  ["piso", "Piso industrial", "Hormigón H-30 de 15 cm con malla Q188 y endurecedor no metálico."],
  ["docks", "Docks y alero", "2 docks con puertas seccionales de 2,50 × 3,00 m y alero de 36 × 4 m."],
  ["oficinas", "Oficinas", "24,69 × 10,20 m con tabiques de 3,00 m dentro de la nave."],
  ["instalaciones", "Instalaciones", "Cloaca a biodigestor, pluvial de docks, pilar T3, 77 campanas LED, 4 tanques de 75 m³, sala de bombas, 7 hidrantes y 384 rociadores."],
  ["exterior", "Playa y accesos", "Playa de H-30 de 15 cm, 15 cocheras, garita y cerco."],
  ["operacion", "Operación", "Camiones en los docks y cross-docking en la nave."],
  ["corte", "Dock en corte", "Vano K–L de la fachada de docks, ampliado 2,5 veces: zapata en T a −1,90 m con el fuste de la columna, piso de 15 cm, zócalo de block, columna, panel, puerta seccional, alero y cubierta."],
  ["uniones", "Uniones en detalle", "Columna de borde del eje A. Base ampliada 5 veces, con el hormigón en corte: zapata de 2,45 × 0,40 m y base de 1,20 × 1,20 m hasta −1,20 m, mallas Ø8 c/15, U de Ø10 c/15 y estribos Ø8; inserto de 8 varillas roscadas de 1¼\" de 1.000 mm con 2 placas de anclaje de 250 × 250 × ¼\"; placa de 820 × 280 × 25,4 mm con doble tuerca sobre 50 mm de grout. Rodilla ampliada 7 veces: placa frontal de 730 × 200 × 12,7 mm con 10 bulones de 1\" × 2½\", 6 rigidizadores y correas CC160 sobre clips."],
];
export const EXPLODE = { fundaciones: [0, 0, -7], estructura: [0, 0, 0], cubierta: [0, 0, 16], cerramientos: [0, 12, 0], docks: [0, 20, 0], oficinas: [0, 0, 6], instalaciones: [0, 0, 5], operacion: [0, 14, 0] };
// capas que, en la vista explotada, se corren respecto de la cámara (ejes del soporte) y no del predio: así los muros
// se separan siempre hacia el mismo lado de la pantalla, cualquiera sea la vista girada
export const EXPLODE_SOPORTE = ["cerramientos"];
const grupoDe = (st) => {
  if (st <= 2) return "terreno"; if (st <= 4) return "fundaciones"; if (st <= 9) return "estructura"; if (st <= 12) return "cubierta";
  if (st <= 15) return "cerramientos"; if (st === 16) return "cubierta"; if (st <= 18) return "piso"; if (st === 21 || st === 23) return "cerramientos"; if (st <= 22) return "docks";
  if (st <= 25) return "oficinas"; if (st <= 29) return "instalaciones"; if (st <= 31) return "exterior"; return "operacion";
};

export const TIRA = [0, 4, 6, 11, 14, 19, 28, 32];
export const CORTE = "Arriba a la derecha, la fachada de docks en corte (×2,5); delante, la base (×5) y la rodilla (×7) de una columna de borde, ampliadas. Al acercarse a cualquier columna se ven sus uniones reales.";
export const FICHA = [
  ["Sede dibujada", "Gualeguaychú", "Entre Ríos · terminada"],
  ["Superficie por nave", "4.350 m²", "Brochure corporativo"],
  ["Sedes", "3", "San Juan, Mendoza y Gualeguaychú"],
  ["Mendoza", "Terminada", "Ficha publicada"],
  ["San Juan", "En ejecución", "Ficha publicada"],
  ["Cliente", "Mercado Libre", "Ficha publicada"],
];
export const FUENTES = [
  "Ejes, nave de 71,16 × 60 m, oficinas de 24,69 × 10,20 m, docks 1 y 2 y futuros 3 a 5, playa, espacio verde, 15 cocheras de 5,00 × 2,50 m y garita: «MELI_Gualeguaychú-ARQ_001_r0.pdf» (plano de implantación, esc. 1:250).",
  "Alturas (alero +6,68 m, cumbrera +10,40 m, alero de docks +5,25 m y 4,00 m de vuelo), panel con 50 mm de aislación, zócalo de bloque, cruces del vano extremo: «ARQ_004_r0» y «ARQ_005_r0» (cortes y vistas). Paneles PIR de 50 mm blanco/blanco, verticales: «EEM-002_r2». Vanos de portones, docks y puertas: «EEM-005_r0».",
  "270 chapas U45 cal. 22 de 36,50 m, 36 chapas T-101 de 4,00 m en el alero, 230 rollos de lana de vidrio de 50 mm y 36 aireadores eólicos de 0,60 m en dos filas cada 3,00 m: «EEM-001_r4». Aireadores de Ø 610 mm a 2,36 m de G sobre plegado base: «EMM-006_r1». Correas PCG 160, cumbrera de 590 + 590 mm (61 m), cierre de cenefa de 495 × 150 mm (4 × 36 m), esquineros de 150 × 150 mm (4 × 6,40 m) y cenefas del alero de 478 mm (36 m y 2 × 3,90 m), en chapa prepintada blanca N° 22: «EEM-004_r0».",
  "Portones corredizos de 5,00 × 4,50 m, de dos hojas de 2,60 m de panel de 50 mm, riel de 10,40 m y 8 postes defensa de 1,20 m: «EEM-003_r1». Su posición (frente entre F y G y lateral oeste entre los ejes 2 y 3) y las 3 salidas de emergencia: «ARQ-003_r3» (replanteo general) y planos de evacuación de Hidrobombas v4r1; anchos de puerta (0,96 m): memoria GPHB-ZLT-MT-001.",
  "Pluvial: canaletas C2 de chapa galvanizada N° 24 de 60,73 m en A y M y 12 bajadas CPVC Ø160 de 6,50 m en los ejes 1, 3, 5, 7, 9 y 11 («INS-002_r0»); canaleta C1 del alero de 35,40 m con 3 bajadas CPVC Ø110 en G, I y K, albañal de 0,40 × 0,30 m y 28,70 m con marco LPN 1¼\" × 3/16\" y 14 rejillas de 2,045 × 0,43 m, 2 caños PVC Ø160 enterrados al 1/300 hasta la salida a −1,60 y cuneta junto a la platea de los tanques («INS-003_r2»).",
  "Cloaca: colectora PP Ø110 al 1 % con 4 cámaras (fondos −0,49 a −0,71), biodigestor de 600 l y lecho filtrante de 3 caños PP Ø110 ranurados en zanjas de 0,60 m al 0,5 % («INS-001_r0»). Agua: pozo de bombeo, cisterna enterrada de 1.000 l, bomba elevadora en la sala, caño PE Ø32 K10 y tanque de reserva de 1.000 l sobre los sanitarios («INS-005_r1»).",
  "Red contra incendio (Hidrobombas, Revisión 03): planos v4r1 de hidrantes y matafuegos, rociadores, detección, evacuación y sala de bombas, y memoria técnica GPHB-ZLT-MT-001 (7 hidrantes de 2½\" con manguera de 25 m a 1,50 m, rociadores montantes K 11,2 cada 3 m en ramales de Ø1½\" cada 4 m, colectores de 4\", compensadores de 3\", 2 estaciones de control y montante de hidrantes de 4\", cañería enterrada SCH 40 de 6\" a −1 m, toma de impulsión doble en el cerco, reserva de 305 m³, 2 bombas principales y jockey). Tanques de 75 m³, Ø 3,50 × 7,80 m: planos «TANQUE 1» a «TANQUES 4» rev2.",
  "Sala de bombas de 3,99 × 5,19 m y 3,20 m con tablero eléctrico y tableros de bombas, platea de 20 cm para la sala y el futuro grupo electrógeno y platea de tanques de 10,40 × 9,80 m y 40 cm: «ARQ-008_r1». Su posición: «ARQ-003_r3».",
  "Eléctrica (Electro-Ing): memoria «Proyecto ML Memoria Rev 05» (acometida trifásica T3 de 50 kVA, TGBT con interruptor de 100 A y diferencial de 300 mA, 4 tableros seccionales, 77 campanas LED de 150 W y 21.000 lm en 4 circuitos de Sintenax 3 × 4 mm², alumbrado perimetral cada 20 m, jabalina de 3 m) y planos eléctricos 16 a 18 (pilar T3, doble caño PVC Ø110 enterrado, distribución de las campanas, bandeja de 300 mm, columnas de 7,30 m con 6,50 m libres y pescante de 2,00 m).",
  "Fundaciones: planta «EHA-001_r1» (zapatas corridas 1 a 5 y bases 1 a 6, con su ubicación). Medidas, niveles y armaduras: «EHA-002_r1» (zapata y base 1), «EHA-003_r1» (2), «EHA-004_r1» (3), «EHA-005_r1» (base 4), «EHA-006_r1» (zapata 4 de docks, en T), «EHA-007_r1» (base 5), «EHA-008_r1» (base 6) y «EHA-009_r1» (zapata 5, en L). Forma y cantidad de barras por base: planilla de doblado de fundaciones r01 (carpeta CORTADO Y DOBLADO). Hormigón H-30 de fundaciones y junta con el piso: «PPA-003_r1».",
  "Retiro de 10 cm de suelo vegetal y relleno en capas de 20 cm al 95 % Proctor: «PPA-001_r2». Piso interior H-30 de 15 cm con malla Q188 (546 m³, 295 mallas) y endurecedor: «PPA-002_r2» y «PPA-003_r1». Playa H-30 de 15 cm (518 m³, 284 mallas): «PPA-004_r1».",
  "Tabiques de oficina de 3,00 m y locales: «OFI-001_r1». Puertas de dock seccionales de 2,50 × 3,00 m: orden de la puerta seccional del legajo (carpeta Puertas_Dock_Carga).",
  "Orden y nombres de las tareas (replanteo, zapatas, estructura, correas, cubierta, paneles, alero, zinguería, pavimentos, docks, eólicos, oficinas, red de incendio, playa, cerco): «Gantt_MeLi.v4.pdf» (solo tareas).",
  "Superficie de 4.350 m² por nave y sedes: brochure «zlt-corporativo.pdf». Sedes, estado y cliente: ficha publicada.",
  "Estructura metálica (obra 702, planos de taller y montaje y modelo IFC): columnas y sus secciones, columnas interiores solo en los ejes 3, 5, 7 y 9 y vigas de apeo: «702-000-PLANTA DE COLUMNAS», «702-003» a «702-010» (ejes). Arriostramientos: «702-001», «702-009» y «702-010». 33 correas CC160 por faldón y su fijación con clip y autoperforantes: «702-013» y planilla «702-PCG».",
  "Base de la columna de borde (placa de 820 × 280 × 25,4 mm, 8 varillas roscadas de 1¼\" de 1.000 mm, 150 mm sobre la fundación, 50 mm bajo la placa, doble tuerca, estribos de sujeción Ø6 y 2 placas de anclaje de 250 × 250 × ¼\"): plano de insertos «INSE-002»; grout de 5 cm: «EHA-002_r1». Cartelas de la base, rigidizadores de la rodilla y placa frontal de 730 × 200 × 12,7 mm con 10 bulones de 1\" × 2½\": conjuntos «702-C1» y «702-V1» y planilla «702-BULONERIA».",
];
export const DEDUCIDAS = [
  "Escala de la implantación: 10,99 px por metro en x y 10,92 en y sobre ARQ-001 renderizado, comprobada con los ejes (71,16 m entre A y M; 60,00 m entre 1 y 11) y con el frente del lote (6 + 12 + 82 = 100 m).",
  "Cubierta a dos aguas con la cumbrera sobre el eje G (35,58 m): la altura de la chapa varía en línea recta de +6,68 m en los ejes A y M a +10,40 m en G.",
  "Posición de cada columna respecto de la línea de muro (el eje de las de borde se dibuja 17 cm hacia adentro) y de las placas base respecto del eje de la columna.",
  "Dinteles dibujados con sección constante (257 mm de alto) en la nave, con el ala superior 183 mm bajo la chapa (lo que da el plano V1 en la rodilla: 6,545 m). Con zoom (desde 8 veces), junto a A y M y a cada apoyo en D, G y J de los ejes 2 a 10 el tramo recto se reemplaza por la cartela real: de 630/629 mm en D y J a 257 mm en 2,832/2,848 m, y de 607 mm en G a 257 mm en 3,026 m (altos deducidos del nombre de las chapas en el IFC). En los frontis (ejes 1 y 11) los apoyos en D, G y J siguen sin detalle. Vigas de apeo dibujadas todas con la sección del tramo extremo (625 mm de alto), llenas.",
  "Apoyos de los dinteles en sitio (etapa 2): filas de bulones y placas del IFC (ifc.mjs bulones --cerca). Se deduce: el ala superior del dintel 52 mm sobre la fila de arriba en D y J (como en la rodilla; coincide con el IFC a 1 mm) y, en G, el ala siguiendo la chapa (la fila de arriba queda 77 mm abajo); el borde superior de las placas frontales 12 mm sobre el ala (como la PLS24 de la rodilla); la chapa transversal de la viga de apeo con su cara exterior donde está la cara del ala de la columna (los bulones están en la misma x en los dos casos); cabeza de los bulones del lado del dintel y, en las bridas de la viga de apeo, del lado de la columna. En los ejes pares las tuercas quedan dentro de la viga de apeo (dibujada llena) y no se dibujan; en las bridas no se dibujan las tuercas (quedan dentro de la viga).",
  "Cabeza en cruz de C30/C32 (G): las chapas se ubican como en C31/C33, 1,846 m más arriba (diferencia de las filas de bulones de las bridas en el IFC: 10,141 contra 8,295). Columna interior: alto real del IFC con zoom (8,381 en D y J, 10,218 en G).",
  "Uniones en sitio (se ven con zoom desde 8 veces): en las 56 columnas, la columna abierta en alma y alas (medidas de los planos de taller y del IFC), la placa base, el grout de 50 mm, las tuercas de ajuste y la punta de cada varilla; en las 22 columnas de borde, la rodilla. Tuercas y cabezas: medidas de la norma ASME B18.2.2/B18.2.6 para tuercas y bulones pesados (el IFC dice HEAVY_HEX), no de un plano. Las tuercas de nivelación quedan dentro del grout y no se dibujan; la punta de los bulones de la rodilla que pasa de la tuerca tampoco. Las piezas de la base aparecen con la columna (en obra las varillas llegan antes, con la fundación).",
  "Posición de rigidizadores y cartelas en sitio, del IFC (origen de cada chapa, tomado en el medio del espesor): PLS6 y PLS7 de C30–C33 (las PLS6 junto al borde de las alas, las PLS7 siguiendo el plano de las alas hasta el borde de la placa), PLS18 de C17–C21 (junto al borde de las alas, a lo largo de toda la placa) y PLS25 de la rodilla (z 5,943, 6,155 y el de arriba en pendiente desde 6,494). En el plano 702-C1 las cotas 5861 / 6073 / 6467 se miden desde el pie de la columna, que está a +0,075 (cara superior de la placa base), y van a la cara de abajo del rigidizador: 75 + 5861 + 6,35 = 5942 y 75 + 6073 + 6,35 = 6154, lo mismo que el IFC (5943 / 6155). La lectura anterior (5,861 / 6,073 / 6,467 absolutos) era la que estaba mal; ahora la nave y el detalle sobre pedestal usan las del IFC.",
  "Empalmes de tramo en el extremo de cada cartela (702-003: 6 Ø3/4\" × 2\"; 702-V1 Secc. A-A: 48-80-80): las dos placas PLS26 se dibujan perpendiculares al dintel y enrasadas con el ala superior, con las filas a 48 / 128 / 208 mm del borde de arriba y gramil 80; cabeza de los bulones del lado de x menor. Clips de correas: solo en los dinteles de los ejes 9, 10 y 11 entre A y G (los que se ven por el corte de la esquina de oficinas; con los 726 clips de la nave el control de líneas pasaba el límite de tiempo); chapa de 150 mm en la dirección de las correas; los 3 + 3 autoperforantes en la cara del lado de la cumbrera, a ±40 mm y a 40 / 80 / 120 mm (ilustrativos, como en el detalle ampliado; cabeza de 9,5 mm sin dato de norma).",
  "Cabeza de la columna de borde en la nave: cortada en pendiente de 6,520 (ala exterior) a 6,575 m (ala interior), del largo de las alas en el IFC; en la vista llena sigue terminando bajo el dintel como antes. Columnas que no son de borde: con zoom se ven abiertas hasta la misma altura que la columna llena (las cabezas en cruz no se dibujan en sitio).",
  "Cruces de cubierta: los vanos salen del plano; su posición a lo ancho de la nave es ilustrativa.",
  "Las 33 correas de cada faldón se dibujan repartidas parejo (el modelo de taller da pasos de 0,90 a 1,00 m según la zona).",
  "Niveles de la playa simplificados: −0,60 m en general (el plano da de −0,20 a −1,10 m) y −1,20 m en la playa de docks, con rampa hasta −0,60 m.",
  "Borde de los docks (G a L): cara del tabique de la zapata 4, a 0,31 m del eje de las columnas del eje 11 (EHA-006), alineada con el zócalo; ese eje se toma 0,11 m adentro de la línea de fachada. De L a M el borde queda a 1,35 m del eje (zapata 5, EHA-009). La playa de docks arranca en G (35,6 m) y, al pie del tabique, después del albañal de 0,40 m.",
  "Fondo de la base 1 a −1,20 m: zapata 1 fundada a −0,40 m más 0,80 m de base (EHA-002). Planta de la base 4 (1,50 × 1,50 m) y de la base 6 (zapata de 2,50 × 2,80 m y pozo de 1,50 × 1,50 m): del corte (EHA-005 y EHA-008), de la cota de 2,50 m de EHA-001 y de los estribos cerrados de 140 × 140 mm de la planilla de doblado.",
  "Recubrimiento de 5 cm: la planilla da estribos de 110 × 110 mm (medidas exteriores) en una base de 120 cm. Espesor de 15 cm de la zapata 2 (franja de 2,50 m en D, G y J): medido a escala en EHA-003, igual al piso.",
  "Altura de los estribos de la base 1 (−0,54, −0,76 y −0,95 m) y de las mallas de la zapata 1 (−0,08 y −0,33 m): medidas a escala en EHA-002 (1:10). En planta, las barras de las mallas se corren unos centímetros para no pasar por las varillas del inserto.",
  "Inserto 1 en la fundación: estribo de sujeción a 500 mm y placas de anclaje a 750 mm bajo la cara de la fundación (cotas 150 + 500 + 250 + 100 de INSE-002); coinciden con las dos líneas horizontales que EHA-002 dibuja dentro de la base 1. Estribos Ø6 dibujados como dos barras por nivel.",
  "Zapatas de la nave dibujadas a través del relleno, centradas en el eje de cada columna. La base 3 (refuerzo dentro de la zapata 3, sin cambio de forma) no se dibuja aparte; el ensanche de la zapata 3 junto a la base 4 tampoco. Tramo en corte: la zapata 4 sigue en todo el vano K–L (según EHA-001 pasa a la zapata 5 unos 0,50 m antes de L).",
  "Docks 1 y 2 y futuros 3 a 5 centrados en x = 62,1, 56,2, 50,5, 44,6 y 38,7 m; alero de x = 29,4 a 65,5 m: medidos sobre ARQ-001 y EEM-001. Portón del frente centrado en x = 32,64 m y del lado oeste en y = 9,0 m: medidos sobre ARQ-003 r3 (vanos de 5,04 y 5,00 m).",
  "Replanteo de ARQ-003 r3: el eje Y y el eje X del replanteo general están a 50 m de la esquina SE del lote, es decir en x = 32,70 y y = 69,80 de la figura. La platea de la sala empieza 38,85 m al este del eje Y y 3,50 m al sur del eje X (x = 71,55; y = 73,31); la de tanques llega a 49,25 m y 19,60 m. Los tanques se centran a 0,60 m de los bordes y a 1,20 m entre sí (ARQ-008).",
  "Posición de hidrantes, estaciones de control, campanas y columnas medida a escala sobre los planos v4r1 de Hidrobombas (13,9 px/m) y los eléctricos 17 y 18 (25,7 y 14,2 px/m). Campanas a 0,28 m de los ejes B a L, en filas a 4,3 m + 6 m × k (sin la fila de 46,3 m). Columnas del oeste en x = −11,5 m cada 20,5 m y del frente en y = 118,6 m cada 16 m.",
  "384 rociadores: contados en el plano de rociadores (16 ramales × 24). En la esquina abierta no se dibujan 40, igual que las correas.",
  "Recorridos enterrados de la acometida eléctrica, del agua y de la red de incendio entre la sala y la nave: los planos eléctricos, INS-005 y los de Hidrobombas los dibujan con la sala anterior; se ajustan a la sala de ARQ-008 r1 manteniendo su lógica (frente y lateral este para la acometida; de la sala a la esquina M-11 para agua e incendio; de la sala al cerco del frente para la toma de impulsión).",
  "Niveles simplificados: las plateas de la sala y de los tanques se apoyan en el terreno a −0,60 m (ARQ-008 da el piso de la sala a −1,15 m y la platea de tanques a −0,96 m). Rejillas del albañal cada 2,05 m (14 de 2,045 m en 28,70 m). Hojas de los portones del lado de afuera, dibujadas cerradas.",
  "Locales de oficina ubicados sobre ARQ-001; muebles ilustrativos.",
  "Tramo en corte: vano entre los ejes K (59,28 m) y L (65,08 m), que contiene el dock 1; ampliado 2,5 veces.",
  "Juntas aserradas del piso sobre los ejes y de la playa cada 5 m (ilustrativas; las del plano de juntas no se leyeron acotadas).",
  "Detalles de uniones: lado en que queda la cabeza y la tuerca de los bulones de la rodilla, posición de los 3 + 3 autoperforantes de cada clip (ilustrativos). En la base, el cuarto de hormigón que se saca es siempre el que da a la cámara; la zapata se muestra en 1,60 m de largo. Se dibujan las dos tuercas por varilla que muestra el plano de insertos; la planilla de bulonería cuenta una. La rodilla se muestra hasta 1,45 m del dintel.",
  "Vistas giradas: el tramo de dock en corte no gira con el predio. Los vehículos de obra son ilustrativos y, en las vistas desde el fondo, circulan del lado de la cámara.",
];
export const SIN_DATO = [
  "Arandelas de los bulones y de la placa base. Tipo de grout bajo la placa (EHA-002 solo dice «Grout e:5cm»).",
  "Contorno de las chapas marcadas «variable» en el IFC (PLS6, PLS7, PLS18): en sitio se dibuja el rectángulo que las envuelve. Posición de los cáncamos PLS77 y PLS76 de la base y de la cabeza de la columna de borde para las cruces laterales: no se dibujan en sitio.",
  "Rigidizadores PLS27 (9,5 × 114 × 215) de la cabeza de C30–C33: el origen del IFC los pone sobre las alas y no se pudo saber de qué lado van; no se dibujan. Clip PLS50 de la cabeza. Cabezas de las columnas de frontis y apoyo de sus dinteles: el plano 702-C13 muestra la tapa PLS36 arriba (cotas 7412 / 7428 y Secc. E-E con 93-70-93 y 25-51-49-27), pero no se llegó a cerrar de qué lado de la columna queda ni dónde van los 4 Ø3/4\"; no se dibujan (tapas PLS36/PLS37 y los 4 Ø3/4\" del dintel de frontis: el origen de las tapas en el IFC no las deja centradas en la columna): no se dibujan en sitio.",
  "Hormigón de limpieza bajo zapatas y bases y clase de acero de las barras: no figuran en EHA, PPA ni en la planilla de doblado.",
  "Desagüe de las 12 bajadas pluviales de A y M en planta baja: INS-003 no lo dibuja. Salida de los 2 caños Ø160 (a −1,60 m, 28,97 m al este del albañal): fuera del lote dibujado.",
  "Separadores Ø6 (pos. 4) y perforación de Ø60 de las placas de anclaje: no se dibujan. Plantilla de ⅛\" del inserto: no se sabe si queda en obra; no se dibuja.",
  "Escalera y conexiones de los tanques (se dibujan la boca de hombre y el venteo de 0,60 m). Medidas del pilar T3 (se dibuja de 0,60 × 0,60 × 1,80 m). Bombas, tableros y grupo electrógeno futuro: no se dibujan.",
  "Sellos de dock y niveladoras (se dibujan sellos de 0,30 m; niveladora sin dato, no se dibuja).",
  "Altura de montaje de las campanas, de la bandeja y de las cañerías aéreas (se dibujan: campanas a +6,45 m, hidrantes a +5,50 m, colectores de rociadores a +6,30 y +6,60 m, ramales 0,80 m bajo la chapa, agua a +4,60 m). Matafuegos (23 en la nave, 2 en el estacionamiento y 1 en la sala, según la memoria), detección, rociadores de oficinas y luces de emergencia: no se dibujan.",
  "Implantación nueva de ARQ-003 r3 (cerco del frente corrido, garita en otro lugar, 11 cocheras en el espacio verde y talud de suelo vegetal junto a la salida de M-11) y lado este del lote más ancho en los planos eléctricos: no se llevan a la figura, que mantiene el lote de ARQ-001 r0. Columnas de alumbrado del lateral este: caen fuera del lote dibujado.",
  "Volúmenes de excavación y de relleno.",
  "Camiones y autoelevador: ilustrativos.",
];

export const L = 72;
const AXX = [0, 6.08, 11.88, 17.68, 23.68, 29.68, 35.58, 41.48, 47.48, 53.48, 59.28, 65.08, 71.16];
const PORT = [0, 17.68, 35.58, 53.48, 71.16];                       // columnas de los pórticos interiores
const ROWS = Array.from({ length: 11 }, (_, i) => i * 6);
const XM = 71.16, YM = 60, XG = 35.58, ZE = 6.68, ZC = 10.4;
const zr = (x) => ZE + (ZC - ZE) * (1 - Math.abs(x - XG) / XG);     // cara superior de la chapa
const CX = 23.68, CY = 42;                                          // esquina abierta (oficinas): x < CX, y > CY
const Z0 = -0.6;                                                    // terreno y playa
const DOCKS = [62.1, 56.2], FUT = [50.5, 44.6, 38.7], XPORT = 32.64, YPORT = 9.0;   // portones corredizos de 5,00 m (ARQ-003 r3, EEM-003)
const LOTE = [[-24.8, -11.8], [82.3, -11.8], [82.3, 119.8], [-17.3, 119.8]];
const rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
// ---- estructura según los planos de taller y montaje (obra 702) ----
const colsDe = (y) => (y === 0 || y === YM ? AXX : (y / 6) % 2 === 0 ? PORT : [0, XM]);   // columnas interiores solo en los ejes 3, 5, 7 y 9
const tipoCol = (x, y) => (x === 0 || x === XM ? "borde" : y > 0 && y < YM ? "interior" : PORT.includes(x) ? "frenteDGJ" : [6.08, 11.88, 59.28, 65.08].includes(x) ? "frenteBCKL" : "frenteEFHI");
const SECC = { borde: [0.546, 0.241], interior: [0.26, 0.241], frenteDGJ: [0.302, 0.509], frenteBCKL: [0.152, 0.257], frenteEFHI: [0.241, 0.315] };   // sección [en x, en y]
const PLACA = { borde: [0.82, 0.28], interior: [0.43, 0.43], frenteDGJ: [0.6, 0.8], frenteBCKL: [0.2, 0.28], frenteEFHI: [0.26, 0.36] };              // placa base [en x, en y]
const seccCol = (x, y) => { const t = tipoCol(x, y); return t === "frenteEFHI" && y === YM ? [0.241, 0.365] : SECC[t]; };
const ejeCol = (x, y) => [x === 0 ? 0.17 : x === XM ? XM - 0.17 : x, y === 0 ? 0.2 : y === YM ? YM - 0.2 : y];

export function build({ width = 1600, height = 720, azimuth = 128, elevation = 29, pad = 10, giro = 0 } = {}) {
  // El soporte (placa, regla, pedestal y tramo en corte) queda fijo frente a la cámara (P0). El predio se dibuja con la
  // misma cámara girada GQ × 90° (P): gira en el lugar, sobre el centro del lote. Con giro 0 las dos son la misma.
  const GQ = ((giro % 4) + 4) % 4, par = GQ % 2 === 0;
  const LOT = par ? { x: -28, y: -16, w: 141, d: 142, r: 3 } : { x: -28, y: -16, w: 165.5, d: 117.5, r: 3 };
  const s = 2.5, OX = par ? 88 : 112.5, OY = 2, ZP = Z0 + 0.5;         // tramo en corte, ampliado 2,5 veces
  const CS = [28.75, 54], CT = par ? CS : [41, 41.75];                 // centro del lote: en el predio y sobre el soporte
  const aSoporte = ([x, y, z]) => { const dx = x - CS[0], dy = y - CS[1], [u, v] = [[dx, dy], [dy, -dx], [-dx, -dy], [-dy, dx]][GQ]; return [CT[0] + u, CT[1] + v, z]; };
  const altos = GQ === 0 ? [[0, 0, 12], [XG, 0, 12]] : [[0, 0, 12], [XM, 0, 12], [0, YM, 12], [XM, YM, 12], [XG, 0, 12], [XG, YM, 12]].map(aSoporte);
  const P0 = k.fitProjection([...k.boxCorners(LOT, -4, 0), ...altos, [OX, OY, ZP + 30], [OX + 21, OY + 15, ZP + 30]], width, height, { pad, azimuth, elevation });
  const P = camaraGirada(P0, GQ, CS, CT);
  const TS = herramientas(P0), T = herramientas(P);
  const { at, Sd, Ln, D_, depth, box, bar, sheet, lines, poli, cyl, cono, plano, grupo } = T;
  const LAYER = { ground: -9e6, pad: -8e6, deep: -7e6, slab: -6e6, tras: -5.5e6, back: -5e6, mid: 0, beam: 1e6, purlin: 2e6, roof: 3e6, front: 4e6, canopy: 5e6, out: 6e6, top: 7e6 };
  const { parts, put, tAt } = piezas({ STEPS, START, LAYER, grupoDe, largo: L });
  const kd = (x, y, z = 0) => depth([x, y, z]);
  const vid = { tone: "lo", className: "glass", crease: "none" }, osc = { tone: "lo", className: "dk", crease: "none" };
  // cara plana cualquiera (muros, rampas, faldones)
  const caraDe = (at) => (pts, { tono = 1, clase = "", borde = "lo" } = {}) => {
    const d = k.pathOf(pts.map(at), true);
    return `<g class="iso-solid${clase ? " " + clase : ""}"><path class="iso-fill" d="${d}"/>${tono === "top" ? `<path class="iso-top" d="${d}"/>` : `<path class="iso-shade" data-shade="${tono}" d="${d}"/>`}${borde ? `<path class="iso-line iso-edge" data-tone="${borde}" d="${d}"/>` : ""}</g>`;
  };

  const cara = caraDe(at);

  // ---- lo que depende de la cámara ----
  const VV = G.viewOf(P);
  const ve = { O: VV[0] < 0, E: VV[0] > 0, F: VV[1] < 0, D: VV[1] > 0 };   // muros que dan a la cámara: oeste (x = 0), este (x = XM), fondo (y = 0) y docks (y = YM)
  const capaMuro = (m) => (ve[m] ? "front" : "back");
  const KB = GQ === 0 ? 0 : -1000;                                         // en las vistas giradas, los muros de atrás se pintan antes que cualquier columna
  const NORM = { O: [-1, 0], E: [1, 0], F: [0, -1], D: [0, 1] };
  // tono de la cara plana de un muro según hacia dónde mira sobre el soporte (los mismos tonos que en la vista original)
  const tonoMuro = (m) => { const [nx, ny] = NORM[m], sn = [[nx, ny], [ny, -nx], [-nx, -ny], [-ny, nx]][GQ]; return sn[1] === 1 ? "top" : sn[1] === -1 ? 2 : 1; };
  // objeto exterior, separado de la nave por el plano de alguno de sus muros: va adelante si la cámara está de ese lado
  const capaExt = (muros, adelante = "out") => (muros.some((m) => ve[m]) ? adelante : "tras");
  // partes de un conjunto: [[punto de referencia], svg]. En la vista original quedan en el orden dado; en las giradas, de atrás hacia adelante
  const orden = (items) => (GQ === 0 ? items : [...items].sort((a, b) => depth(a[0]) - depth(b[0]))).map((it) => it[1]).join("");
  const si = (c, svg) => (c ? svg : "");
  const placaBase = (x, y) => { const [cx, cy] = ejeCol(x, y), [px, py] = PLACA[tipoCol(x, y)]; return box(cx - px / 2, cy - py / 2, px, py, 0, 0.03, { tone: "hi", crease: "none" }); };

  // ---- base: placa con regla (soporte, fijo) y lote (gira) ----
  const base = [];
  base.push(`<path class="iso-halo" d="${k.haloOf(LOT, -5.2, 2.4, P0)}"/>`);
  for (const [x, y] of k.corners(LOT, 6).sort((a, b) => TS.depth([a[0], a[1], 0]) - TS.depth([b[0], b[1], 0]))) base.push(TS.Sd(k.cylinder(x, y, 3, -5.2, 1.4, P0, 24), { tone: "lo" }));
  base.push(TS.Sd(k.slabOf(LOT, -3.8, 3.2, P0, 8, 0.5), { tone: "mid" }), TS.Ln(k.planOutline(k.insetPlan(LOT, 2.4), Z0, P0, 8), { tone: "lo" }));
  { const yr = LOT.y + LOT.d - 5.6, xr = LOT.x + LOT.w, t = k.topTicks(-24, xr - 4, 5, 4, yr, Z0 + 0.1, [1.0, 2.2], P0);
    base.push(TS.Sd(k.slabOf({ x: -26, y: yr, w: LOT.w - 4, d: 3.6, r: 0.4 }, Z0, 0.1, P0, 2), { tone: "lo", crease: "none" }), TS.Ln(t.minor, { tone: "lo" }), TS.Ln(t.major, { tone: "mid" }), TS.lines([[[-26, yr + 2.2, Z0 + 0.1], [xr - 2, yr + 2.2, Z0 + 0.1]]], { tone: "faint" }));
    base.push(TS.D_(k.corners(LOT, 2).map(([x, y]) => TS.at([x, y, Z0])), { size: 0.8 })); }
  base.push(plano(LOTE, Z0 + 0.02, { tono: 2, borde: "mid" }));
  // pedestal del tramo en corte, con rótulo
  base.push(TS.box(OX - 2.4, OY - 2.4, 8.2 * s + 4.8, 5.8 * s + 9.5, Z0, ZP - Z0, { tone: "lo", crease: "lo" })
    + k.faceTextSvg(k.topMatrix([OX - 1.6, OY + 5.8 * s + 3.0], ZP + 0.02, P0, "x"), "DOCK EN CORTE", { size: 1.25, tone: "mid" })
    + k.faceTextSvg(k.topMatrix([OX - 1.6, OY + 5.8 * s + 5.3], ZP + 0.02, P0, "x"), "AMPLIADO 2,5 VECES", { size: 1.1, tone: "lo" }));
  // pedestales de las uniones en detalle (base de columna y rodilla), delante del tramo en corte
  const DXD = OX - 88, CBASE = [98 + DXD, 41, ZP], CROD = [98 + DXD, 68, ZP];
  base.push(TS.box(CBASE[0] - 7.5, CBASE[1] - 7.5, 15, 19, Z0, ZP - Z0, { tone: "lo", crease: "lo" })
    + k.faceTextSvg(k.topMatrix([CBASE[0] - 6.9, CBASE[1] + 8.9], ZP + 0.02, P0, "x"), "BASE DE COLUMNA", { size: 1.0, tone: "mid" })
    + k.faceTextSvg(k.topMatrix([CBASE[0] - 6.9, CBASE[1] + 10.5], ZP + 0.02, P0, "x"), "AMPLIADA 5 VECES", { size: 0.85, tone: "lo" }));
  base.push(TS.box(CROD[0] - 9.5, CROD[1] - 9.5, 19, 23, Z0, ZP - Z0, { tone: "lo", crease: "lo" })
    + k.faceTextSvg(k.topMatrix([CROD[0] - 8.9, CROD[1] + 10.9], ZP + 0.02, P0, "x"), "RODILLA DEL PÓRTICO", { size: 1.0, tone: "mid" })
    + k.faceTextSvg(k.topMatrix([CROD[0] - 8.9, CROD[1] + 12.5], ZP + 0.02, P0, "x"), "AMPLIADA 7 VECES", { size: 0.85, tone: "lo" }));

  // ---- 0 Replanteo: estacas e hilos (se retiran con las columnas) ----
  {
    const st = S["Replanteo"], fuera = START[S["Columnas"]];
    const est = []; for (const x of AXX) est.push([x, -3], [x, YM + 3]); for (const y of ROWS) est.push([-3, y], [XM + 3, y]);
    est.sort((a, b) => kd(...a) - kd(...b)).forEach(([x, y]) => put("deep", st, box(x - 0.15, y - 0.15, 0.3, 0.3, Z0, 1.6, { tone: "hi" }), { x, key: kd(x, y, 0), t1: fuera }));
    put("deep", st, lines(AXX.map((x) => [[x, -3, Z0 + 1.4], [x, YM + 3, Z0 + 1.4]]), { tone: "faint", dashed: true }), { x: 0, key: -100, t1: fuera, frac: 0.3 });
    put("deep", st, lines(ROWS.map((y) => [[-3, y, Z0 + 1.4], [XM + 3, y, Z0 + 1.4]]), { tone: "lo", dashed: true }), { x: 60, key: -99, t1: fuera });
    put("deep", st, box(68.5, 112, 1.2, 1.2, Z0, 0.5, { tone: "mid" }) + D_([at([69.1, 112.6, Z0 + 0.52])], { size: 0.8, tone: "hi" }), { x: 70, key: kd(69, 112, 0), t1: START[S["Playa de maniobras"]] });
  }
  // ---- 1 Suelo vegetal (está desde el comienzo y se retira en franjas) ----
  {
    const st = S["Retiro de suelo vegetal"];
    for (let i = 0; i < 8; i++) { const x0 = -1.2 + i * 9.2, w = Math.min(9.2, 72.36 - x0);
      const mata = []; for (let a = 0; a < 24; a++) { const px = x0 + 0.6 + ((a * 3.7) % (w - 1.2)), py = 0 + ((a * 13.3) % 60); mata.push([[px, py, Z0 + 0.12], [px + 0.4, py, Z0 + 0.36]]); }
      put("pad", st, box(x0, -1.2, w, 62.55, Z0, 0.1, { tone: "lo", className: "g2", crease: "none" }) + lines(mata, { tone: "faint" }), { key: i, t0: 0, t1: tAt(st, x0 + 4) }); }
    put("deep", st, Sd(G.solidOf([[0, 6], [1.0, 5], [2.2, 3], [2.9, 0.01]], G.frameAlong([-16, 6, Z0], [0, 0, 1]), P), { tone: "lo" }), { x: 10, key: kd(-16, 6, 1), t1: START[S["Relleno y compactación"]] + 2 });
  }
  // ---- 2 Relleno compactado: plataforma de la nave con huellas de rodillo ----
  {
    const st = S["Relleno y compactación"];
    for (let i = 0; i < 8; i++) { const x0 = -1.2 + i * 9.2, w = Math.min(9.2, 72.36 - x0);
      // desde G (x 35,6) el relleno termina en la cara del tabique de la zapata de docks (y 60,20); antes, en el borde de la vereda
      put("pad", st, box(x0, -1.2, w, x0 >= 35.5 ? 61.4 : 62.55, Z0, 0.55, { tone: "mid", crease: "none" }), { x: x0 + 4, key: 20 + i * 0.1 });
      const hu = []; for (let y = 1; y < 60; y += 2.8) hu.push([[x0 + 0.1, y, -0.04], [x0 + w - 0.1, y, -0.04]]);
      put("pad", st, lines(hu, { tone: "faint" }), { x: x0 + 4, key: 30 + i * 0.1, t1: START[S["Piso industrial"]] }); }
  }
  // ---- 3 y 4 Fundaciones de la nave (EHA-001 a EHA-009): zapatas corridas bajo los muros y las líneas D, G y J, con bases
  // más profundas bajo cada columna. Se dibujan "a través" del relleno y quedan bajo el piso. Las piezas son cajas que no se
  // cruzan y se ordenan por planos que las separan (como detallesOrdenados), así sirven para las cuatro vistas.
  const hormigonN = { tone: "hi", className: "g1", crease: "lo" }, baseN = { tone: "mid", crease: "lo" };
  const prismaY = (y0, y1, pol, st) => Sd(G.prismOf(G.frameOf([0, y0, 0], [0, 1, 0], [0, 0, 1], [1, 0, 0]), pol.map(([x, z]) => [z, x]), 0, y1 - y0, P), st);   // pol en [x, z]
  const prismaX = (x0, x1, pol, st) => Sd(G.prismOf(G.frameOf([x0, 0, 0], [1, 0, 0], [0, 1, 0], [0, 0, 1]), pol, 0, x1 - x0, P), st);                          // pol en [y, z]
  const ordenCajas = (items) => {
    const n = items.length, tol = 0.0021, ady = items.map(() => []), entra = Array(n).fill(0);
    const detras = (a, b) => (a[1] <= b[0] + tol && VV[0] > 0) || (b[1] <= a[0] + tol && VV[0] < 0) || (a[3] <= b[2] + tol && VV[1] > 0) || (b[3] <= a[2] + tol && VV[1] < 0) || a[5] <= b[4] + tol;
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const ab = detras(items[i].bb, items[j].bb), ba = detras(items[j].bb, items[i].bb);
      if (ab && !ba) { ady[i].push(j); entra[j]++; } else if (ba && !ab) { ady[j].push(i); entra[i]++; } }
    const prof = items.map(({ bb }) => kd((bb[0] + bb[1]) / 2, (bb[2] + bb[3]) / 2, (bb[4] + bb[5]) / 2)), hecho = Array(n).fill(false), ord = [];
    while (ord.length < n) { let m = -1; for (let i = 0; i < n; i++) if (!hecho[i] && entra[i] === 0 && (m < 0 || prof[i] < prof[m])) m = i;
      if (m < 0) for (let i = 0; i < n; i++) if (!hecho[i] && (m < 0 || prof[i] < prof[m])) m = i;
      hecho[m] = true; ord.push(items[m]); for (const j of ady[m]) entra[j]--; }
    return ord;
  };
  // entrega las piezas en orden; la clave sigue la profundidad pero nunca baja, para respetar el orden calculado
  const ponerCajas = (items, capa, t1) => { let kp = -Infinity;
    ordenCajas(items).forEach(({ st, t0, bb, svg }) => { const kk = Math.max(kd((bb[0] + bb[1]) / 2, (bb[2] + bb[3]) / 2, (bb[4] + bb[5]) / 2), kp + 1e-3); kp = kk;
      put(capa, st, svg, { x: (bb[0] + bb[1]) / 2, key: kk, t0, t1 }); }); };
  const cajaN = (st, t0, bb, estilo) => ({ st, t0, bb, svg: box(bb[0], bb[2], bb[1] - bb[0], bb[3] - bb[2], bb[4], bb[5] - bb[4], estilo) });
  {
    const sz = S["Zapatas"], sd = S["Zapata de docks"], fin = tAt(S["Piso industrial"], 36) + 0.4, it = [];
    const tb = (st, x) => tAt(st, x) * 0.6 + START[st] * 0.4, tz = (st, x) => Math.min(tAt(st, x) + 0.6, START[st] + STEPS[st][2] - 0.3);   // primero las bases, después la zapata corrida encima
    const XA = 0.17, XMM = XM - 0.17, YF = 0.2, YD = YM - 0.2, ED = YM - 0.11;     // ejes de columna; ED: eje de la zapata de docks
    // zapata 1 (bordes A y M, EHA-002): 2,45 m de ancho (1,45 afuera y 1,00 adentro del eje), 0,40 m de alto, borde exterior en chanfle
    const YB = [-1.15, 3, 9, 15, 21, 27, 33, 39, 45, 51, 57, YD + 1.35];
    for (const [cx, s] of [[XA, -1], [XMM, 1]]) { const xe = cx + s * 1.45, xc = cx + s * 0.95, xi = cx - s * 1.0, pol = [[xe, -0.15], [xc, -0.4], [xi, -0.4], [xi, 0], [xe, 0]];
      for (let i = 0; i < YB.length - 1; i++) it.push({ st: sz, t0: tz(sz, cx), bb: [Math.min(xe, xi), Math.max(xe, xi), YB[i], YB[i + 1], -0.4, 0], svg: prismaY(YB[i], YB[i + 1], pol, hormigonN) });
      // base 1: 1,20 × 1,20 m, 0,80 m bajo la zapata (fondo a −1,20)
      for (const y of ROWS) { const ey = y === 0 ? YF : y === YM ? YD : y; it.push(cajaN(sz, tb(sz, cx), [cx - 0.6, cx + 0.6, ey - 0.6, ey + 0.6, -1.2, -0.4], baseN)); } }
    // zapata 3 (frentes, EHA-004): 2,10 m (1,35 afuera y 0,75 adentro del eje), 0,40 m, chanfle afuera. En el eje 11 llega hasta la base 6 de G
    const XB = [XA + 1.0, 3.04, 8.98, 14.78, 20.68, 26.68, 32.63, 38.53, 44.48, 50.48, 56.38, 62.18, 68.12, XMM - 1.0];
    for (const [ey, s, xf] of [[YF, -1, XMM - 1.0], [YD, 1, XG - 1.25]]) { const ye = ey + s * 1.35, yc = ey + s * 0.85, yi = ey - s * 0.75, pol = [[ye, -0.15], [yc, -0.4], [yi, -0.4], [yi, 0], [ye, 0]];
      const xs = [...XB.filter((x) => x < xf), xf];
      for (let i = 0; i < xs.length - 1; i++) it.push({ st: sz, t0: tz(sz, xs[i]), bb: [xs[i], xs[i + 1], Math.min(ye, yi), Math.max(ye, yi), -0.4, 0], svg: prismaX(xs[i], xs[i + 1], pol, hormigonN) }); }
    // base 4 (frentes en D, G y J del eje 1 y en D del eje 11, EHA-005): 1,50 × 1,50 m, fondo a −1,50
    for (const [x, ey] of [[17.68, YF], [XG, YF], [53.48, YF], [17.68, YD]]) it.push(cajaN(sz, tb(sz, x), [x - 0.75, x + 0.75, ey - 0.75, ey + 0.75, -1.5, -0.4], baseN));
    // zapata 2 (líneas D, G y J, EHA-003): franja de 2,50 m del espesor del piso; base 2 de 2,50 × 1,20 × 0,50 m bajo cada columna interior
    for (const x of PORT.slice(1, 4)) { const ys = [YF + 0.75, 11.4, 12.6, 23.4, 24.6, 35.4, 36.6, 47.4, 48.6, YD - 0.75];
      for (let i = 0; i < ys.length; i += 2) it.push(cajaN(sz, tz(sz, x), [x - 1.25, x + 1.25, ys[i], ys[i + 1], -0.15, 0], hormigonN));
      for (const y of [12, 24, 36, 48]) it.push(cajaN(sz, tb(sz, x), [x - 1.25, x + 1.25, y - 0.6, y + 0.6, -0.5, 0], baseN)); }
    // ---- zapata de docks. Zapata 4 (G a L, EHA-006): base de 2,10 × 0,40 m a −1,90 y tabique de 0,25 m hasta el piso, con la cara
    // a 0,31 m del eje; fustes de la base 5 (H, I, K, L: 0,60 × 0,80 m, EHA-007) y base 6 (G y J: fuste de 0,80 × 1,10 m, zapata a −1,90
    // y pozo de 1,50 m hasta −3,00, EHA-008). Zapata 5 (L a M, EHA-009): en L, con el tabique en el borde exterior.
    const X4 = 64.58, FU = [[XG, 0.4, 0.79], [41.48, 0.3, 0.49], [47.48, 0.3, 0.49], [53.48, 0.4, 0.79], [59.28, 0.3, 0.49]];
    for (const [x] of [[XG], [53.48]]) { it.push(cajaN(sd, tb(sd, x), [x - 0.75, x + 0.75, ED - 0.75, ED + 0.75, -3.0, -1.9], baseN), cajaN(sd, tb(sd, x), [x - 1.25, x + 1.25, ED - 1.46, ED + 1.35, -1.9, -1.5], baseN)); }
    for (const [a, b] of [[XG + 1.25, 52.23], [54.73, X4]]) for (let x = a; x < b - 0.01; x += (b - a) / Math.ceil((b - a) / 6)) { const x1 = Math.min(b, x + (b - a) / Math.ceil((b - a) / 6));
      it.push(cajaN(sd, tb(sd, x), [x, x1, ED - 0.75, ED + 1.35, -1.9, -1.5], baseN)); }
    for (const [x, hx, hy] of FU) it.push(cajaN(sd, tz(sd, x), [x - hx, x + hx, ED - hy, ED + 0.31, -1.5, 0], hormigonN));
    { const xs = FU.map(([x, hx]) => [x - hx, x + hx]); for (let i = 0; i < xs.length; i++) { const a = xs[i][1], b = i + 1 < xs.length ? xs[i + 1][0] : X4;
      it.push(cajaN(sd, tz(sd, a), [a, b, ED + 0.06, ED + 0.31, -1.5, 0], hormigonN)); } }
    it.push(cajaN(sd, tb(sd, X4), [X4, XMM - 1.0, ED - 0.75, ED + 1.35, -1.9, -1.5], baseN), cajaN(sd, tz(sd, X4), [X4, XMM - 1.0, ED + 1.1, ED + 1.35, -1.5, -0.27], hormigonN),
      cajaN(sd, tz(sd, X4), [X4, XMM - 1.0, ED + 0.18, ED + 1.35, -0.27, -0.05], hormigonN), cajaN(sd, tz(sd, 65.08), [64.78, 65.38, ED - 0.49, ED + 0.18, -1.5, 0], hormigonN));
    ponerCajas(it, "deep", fin);
    // borde del dock que queda a la vista: cara del tabique de la zapata 4 (G a L) y vereda sobre la zapata 5 (L a M), hasta la playa a −1,20
    for (let i = 0; i < 4; i++) { const x0 = 35.6 + (i * (X4 - 35.6)) / 4, w = (X4 - 35.6) / 4;
      put("pad", sd, box(x0, ED + 0.06, w, 0.25, -1.2, 1.15, { tone: "mid", crease: "lo" }) + si(ve.D, lines([[[x0 + 0.02, ED + 0.32, -0.62], [x0 + w - 0.02, ED + 0.32, -0.62]]], { tone: "faint" })), { x: x0, key: 40 + i, t0: tAt(sd, x0) + 0.9 }); }
    put("pad", sd, box(X4, ED + 0.31, 72.36 - X4, 1.04, -1.2, 1.15, { tone: "mid", crease: "lo" }), { x: X4, key: 44, t0: tAt(sd, X4) + 0.9 });
  }
  // ---- uniones en sitio, «hasta el bulón» (estilo Revit): base de cada columna y rodilla de cada columna de borde ----
  // Cada unión se arma UNA vez por tipo y por vista, en metros locales (origen en el centro de la columna, a ±0,00; u hacia
  // adentro de la nave), con una cámara EF veces más grande, y se ubica en cada columna con translate + scale(1/EF): el kit
  // redondea los trazos a 0,1 unidad y sin esto un bulón de 1" (0,3 unidades a 100 %) no tendría forma. Las piezas finas van
  // en <g class="zfig-fino">, que figura.css oculta hasta que figura.js marca data-fino (zoom ≥ 6); la columna llena y el
  // tramo recto de la rodilla van en <g class="zfig-grueso">, que se oculta al revés. Así a 100 % la nave queda como antes.
  // Orden de pintado: cajas envolventes que no se cruzan y planos que las separan (como detallesOrdenados de comun.mjs), con la
  // placa base y la columna como piezas más de la lista, así lo fino queda delante o detrás de ellas en las cuatro vistas.
  const EF = 40, PF = { ...P, scale: P.scale * EF, origin: [0, 0] }, TF = herramientas(PF);
  const chapaF = { tone: "hi", crease: "lo" }, perfilF = { tone: "mid", crease: "lo" }, groutF = { tone: "lo", className: "g2", crease: "none" };
  const VIGA = "Vigas de los pórticos", COLS = "Columnas", PEN = (ZC - ZE) / XG;            // pendiente del techo (10,46 %)
  // tuercas y cabezas pesadas (HEAVY_HEX en el IFC): entre caras y alto según ASME B18.2.2/B18.2.6 para cada diámetro
  const HEX = { "5/8": [0.027, 0.0155, 0.0079], "3/4": [0.0318, 0.0187, 0.0095], "7/8": [0.0365, 0.0218, 0.0111], "1": [0.0413, 0.025, 0.0127], "1 1/4": [0.0508, 0.031, 0.0159], "1 1/2": [0.0603, 0.0373, 0.0191], N14: [0.0095, 0.005, 0] };   // N14: cabeza del autoperforante como en el detalle ampliado
  // anclajes por inserto (INSE-002 a 007): placa [en x, en y, espesor], diámetro, saliente sobre la fundación, posiciones [x, y]
  const g3 = (a, b) => a.flatMap((x) => b.map((y) => [x, y]));
  const INSERTO = {
    borde: { e: 0.0254, d: "1 1/4", sal: 0.15, pos: g3([-0.345, -0.195, 0.195, 0.345], [-0.075, 0.075]) },
    interior: { e: 0.0254, d: "7/8", sal: 0.15, pos: g3([-0.17, 0, 0.17], [-0.17, 0, 0.17]).filter(([x, y]) => x || y) },
    frenteBCKL: { e: 0.0159, d: "5/8", sal: 0.12, pos: g3([-0.04, 0.04], [-0.08, 0.08]) },
    frenteEFHI: { e: 0.0191, d: "3/4", sal: 0.12, pos: g3([-0.05, 0.05], [-0.1, 0.1]) },
    frenteEFHI11: { e: 0.0191, d: "3/4", sal: 0.12, pos: g3([-0.05, 0.05], [-0.11, 0.11]) },
    frenteDGJ: { e: 0.0318, d: "1 1/2", sal: 0.18, pos: [...g3([-0.225, 0, 0.225], [-0.325, 0.325]), ...g3([-0.225, 0.225], [-0.145, 0.145])] },
  };
  const tipoJ = (x, y) => { const t = tipoCol(x, y); return t === "frenteEFHI" && y === YM ? "frenteEFHI11" : t; };
  const placaDe = (x, y) => (tipoJ(x, y) === "frenteEFHI11" ? [0.26, 0.38] : PLACA[tipoCol(x, y)]);
  const ZPB = 0.05;                                                                          // cara inferior de la placa base (50 mm de grout)
  // lista de piezas en coordenadas locales [u, v, z]; s = +1 si "adentro" es +x (eje A) y −1 si es −x (eje M)
  const listaF = (s) => {
    const it = [], m = s * PEN, X = (u) => s * u, bbx = (a, b) => [Math.min(X(a), X(b)), Math.max(X(a), X(b))];
    // pend: true = la pendiente del lado (rodilla); un número = esa pendiente (apoyos, donde cada lado tiene la suya)
    const pm = (o) => (o.pend === true ? m : o.pend), bsDe = (xs, zs, mm = m) => { const v = xs.flatMap((x) => zs.map((z) => z - mm * x)); return [Math.min(...v), Math.max(...v)]; };
    const A = {
      caja: (paso, [u0, u1, v0, v1, z0, z1], st, o = {}) => { const [x0, x1] = bbx(u0, u1);
        it.push({ paso, bb: [x0, x1, v0, v1, z0, z1], bs: o.pend ? bsDe([x0, x1], [z0, z1], pm(o)) : null, pm: o.pend ? pm(o) : null, svg: TF.prisma([[x0, v0], [x1, v0], [x1, v1], [x0, v1]], z0, z1 - z0, st), ...o }); },
      perfil: (paso, pol, v0, v1, st, o = {}) => { const p = pol.map(([u, z]) => [X(u), z]), xs = p.map((q) => q[0]), zs = p.map((q) => q[1]);
        it.push({ paso, bb: [Math.min(...xs), Math.max(...xs), v0, v1, Math.min(...zs), Math.max(...zs)], bs: o.pend ? [Math.min(...p.map(([x, z]) => z - pm(o) * x)), Math.max(...p.map(([x, z]) => z - pm(o) * x))] : null, pm: o.pend ? pm(o) : null,
          svg: TF.Sd(G.prismOf(G.frameOf([0, v0, 0], [0, 1, 0], [0, 0, 1], [1, 0, 0]), p.map(([x, z]) => [z, x]), 0, v1 - v0, PF), st), ...o }); },
      hexZ: (paso, [u, v], d, z0, st = chapaF, o = {}) => { const [af, h] = HEX[d], r = af / Math.sqrt(3), x = X(u);
        it.push({ paso, bb: [x - r, x + r, v - af / 2, v + af / 2, z0, z0 + h], svg: hexUso("z", d, h, [x, v, z0]), ...o }); },
      hexX: (paso, [v, z], d, u0, alto, st = chapaF, o = {}) => { const af = HEX[d][0], r = af / Math.sqrt(3), [x0, x1] = bbx(u0, u0 + alto);
        it.push({ paso, bb: [x0, x1, v - r, v + r, z - af / 2, z + af / 2], bs: o.pend ? bsDe([x0, x1], [z - af / 2, z + af / 2], pm(o)) : null, pm: o.pend ? pm(o) : null, svg: hexUso("x", d, x1 - x0, [x0, v, z]), ...o }); },
      // tuerca o cabeza con eje y: centro [u, z], desde v0 y de alto h (hacia +y si h > 0)
      hexY: (paso, [u, z], d, v0, h, st = chapaF, o = {}) => { const af = HEX[d][0], r = af / Math.sqrt(3), x = X(u), a = Math.min(v0, v0 + h), b = Math.max(v0, v0 + h);
        it.push({ paso, bb: [x - af / 2, x + af / 2, a, b, z - r, z + r], svg: hexUso("y", d, b - a, [x, a, z]), ...o }); },
      varilla: (paso, [u, v], d, z0, z1, o = {}) => { const r = HEX[d][2], x = X(u); it.push({ paso, bb: [x - r, x + r, v - r, v + r, z0, z1], svg: TF.cyl(x, v, r, z0, z1 - z0, perfilF, 8), ...o }); },
      // pieza gruesa (placa base o columna llena): se dibuja con la cámara de la nave en cada columna
      gruesa: (cual, bb) => it.push({ cual, bb, paso: COLS }),
    };
    return { it, A };
  };
  // orden de pintado de una lista (igual criterio que detallesOrdenados): devuelve la lista ordenada de atrás hacia adelante
  const ordenF = (it) => {
    const n = it.length, tol = 0.0021, ady = it.map(() => []), entra = Array(n).fill(0);
    const bajo = (p, q) => (p.bs && q.bs && p.pm === q.pm ? p.bs[1] <= q.bs[0] + tol : p.bb[5] <= q.bb[4] + tol);
    const detras = (p, q) => { const a = p.bb, b = q.bb; return (a[1] <= b[0] + tol && VV[0] > 0) || (b[1] <= a[0] + tol && VV[0] < 0) || (a[3] <= b[2] + tol && VV[1] > 0) || (b[3] <= a[2] + tol && VV[1] < 0) || bajo(p, q); };
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const ab = detras(it[i], it[j]), ba = detras(it[j], it[i]);
      if (ab && !ba) { ady[i].push(j); entra[j]++; } else if (ba && !ab) { ady[j].push(i); entra[i]++; } }
    const prof = it.map(({ bb }) => ((bb[0] + bb[1]) / 2) * VV[0] + ((bb[2] + bb[3]) / 2) * VV[1] + ((bb[4] + bb[5]) / 2) * VV[2]), hecho = Array(n).fill(false), ord = [];
    while (ord.length < n) { let q = -1; for (let i = 0; i < n; i++) if (!hecho[i] && entra[i] === 0 && (q < 0 || prof[i] < prof[q])) q = i;
      if (q < 0) for (let i = 0; i < n; i++) if (!hecho[i] && (q < 0 || prof[i] < prof[q])) q = i;
      hecho[q] = true; ord.push(it[q]); for (const j of ady[q]) entra[j]--; }
    return ord;
  };
  // sección de cada tipo de columna como tres chapas [u0, u1, v0, v1] (alas y alma), para la columna abierta que se ve con zoom
  const SECC_F = {
    borde: [[-0.273, -0.2651, -0.1205, 0.1205], [0.2651, 0.273, -0.1205, 0.1205], [-0.2651, 0.2651, -0.00225, 0.00225]],          // 702-C1: alma 530 × 4,5, alas 241 × 7,9 (alas normales a x)
    interior: [[-0.13025, -0.12075, -0.1205, 0.1205], [0.12075, 0.13025, -0.1205, 0.1205], [-0.12075, 0.12075, -0.00225, 0.00225]],   // 702-C31: alma 241 × 4,5, alas 241 × 9,5
    frenteBCKL: [[-0.076, 0.076, -0.1285, -0.1206], [-0.076, 0.076, 0.1206, 0.1285], [-0.00225, 0.00225, -0.1206, 0.1206]],        // alma 241 × 4,5, alas 152 × 7,9 (alas normales a y)
    frenteEFHI: [[-0.1205, 0.1205, -0.1574, -0.151], [-0.1205, 0.1205, 0.151, 0.1574], [-0.00225, 0.00225, -0.151, 0.151]],        // alma 302 × 4,5, alas 241 × 6,4
    frenteEFHI11: [[-0.1205, 0.1205, -0.1824, -0.176], [-0.1205, 0.1205, 0.176, 0.1824], [-0.00225, 0.00225, -0.176, 0.176]],      // alma 352 × 4,5, alas 241 × 6,4
    frenteDGJ: [[-0.151, 0.151, -0.2547, -0.242], [-0.151, 0.151, 0.242, 0.2547], [-0.003, 0.003, -0.242, 0.242]],                // alma 484 × 6, alas 302 × 12,7
  };
  const TCB = (u) => 6.548 + PEN * u;                                                       // cabeza de la columna de borde, cortada en pendiente (IFC: ala exterior hasta 6.520, interior hasta 6.575)
  // arma la unión de un tipo de columna: base (todas) y rodilla (borde). Devuelve las piezas en orden de pintado.
  const unionF = (tipo, s) => {
    const { it, A } = listaF(s), I = INSERTO[tipo], [px, py] = tipo === "frenteEFHI11" ? [0.26, 0.38] : PLACA[tipo], zp = ZPB + I.e, [, hn] = HEX[I.d];
    const borde = tipo === "borde", topF = borde ? TCB : () => 99;                           // la altura real de las otras columnas se pone en cada una
    A.caja(COLS, [-px / 2, px / 2, -py / 2, py / 2, 0, ZPB], groutF);                        // grout de 50 mm (EHA-002; material sin dato)
    A.gruesa("placa", [-px / 2, px / 2, -py / 2, py / 2, ZPB, zp]);
    for (const p of I.pos) { A.hexZ(COLS, p, I.d, zp); A.varilla(COLS, p, I.d, zp + hn, I.sal); }   // tuerca de ajuste y punta de la varilla
    SECC_F[tipo].forEach((c, i) => A.perfil(COLS, [[c[0], zp], [c[1], zp], [c[1], borde ? topF(c[1]) : 6], [c[0], borde ? topF(c[0]) : 6]], c[2], c[3], perfilF, { chapaCol: i }));
    if (borde) {
      // cartelas PLS3 de 9,5 × 137 × 200 en los extremos de la placa, en el plano del alma (702-C1, Secc. A-A)
      for (const q of [-1, 1]) A.perfil(COLS, [[q * 0.273, zp], [q * 0.41, zp], [q * 0.41, zp + 0.04], [q * 0.273, zp + 0.2]], -0.00475, 0.00475, perfilF);
    } else if (tipo === "interior") {
      for (const q of [-1, 1]) A.caja(COLS, [-0.215, 0.215, q > 0 ? 0.1205 : -0.13, q > 0 ? 0.13 : -0.1205, zp, zp + 0.15], perfilF);          // PLS6: 9,5 × 150 × 430 (IFC C31)
      for (const a of [-1, 1]) for (const q of [-1, 1]) A.caja(COLS, [a > 0 ? 0.12075 : -0.13025, a > 0 ? 0.13025 : -0.12075, q > 0 ? 0.13 : -0.215, q > 0 ? 0.215 : -0.13, zp, zp + 0.15], perfilF);   // PLS7: 9,5 × 85 × 150
    } else if (tipo === "frenteDGJ") {
      for (const q of [-1, 1]) A.caja(COLS, [q > 0 ? 0.1512 : -0.1638, q > 0 ? 0.1638 : -0.1512, -0.4, 0.4, zp, zp + 0.2], perfilF);          // PLS18: 12,7 × 200 × 800 (IFC C17)
    }
    if (borde) {
      // rodilla: rigidizadores de continuidad PLS25 de 12,7 × 113 × 530 a ambos lados del alma (z del IFC: 5,943 y 6,155; el
      // de arriba sigue la pendiente, 6,494 en el ala exterior)
      for (const q of [-1, 1]) { const v0 = q > 0 ? 0.00225 : -0.11525, v1 = q > 0 ? 0.11525 : -0.00225;
        for (const zc of [5.943, 6.155]) A.caja(COLS, [-0.2651, 0.2651, v0, v1, zc - 0.00635, zc + 0.00635], chapaF);
        const zt = (u) => 6.494 + PEN * (u + 0.2651);
        A.perfil(COLS, [[-0.2651, zt(-0.2651) - 0.00635], [0.2651, zt(0.2651) - 0.00635], [0.2651, zt(0.2651) + 0.00635], [-0.2651, zt(-0.2651) + 0.00635]], v0, v1, chapaF, { pend: true }); }
      // dintel V1: placa frontal PLS24 de 730 × 200 × 12,7 contra el ala interior y 10 bulones de 1" × 2½" A325, gramil 100,
      // filas del IFC; cabeza del lado del dintel y tuerca dentro de la columna
      const XP = 0.273, EP = 0.0127, X0 = XP + EP, XB = X0 + 0.1, XF = X0 + 2.665;
      A.caja(VIGA, [XP, X0, -0.1, 0.1, 5.827, 6.557], chapaF);
      for (const z of [6.493, 6.413, 6.208, 5.997, 5.888]) for (const v of [-0.05, 0.05]) {
        A.hexX(VIGA, [v, z], "1", X0, 0.0155, chapaF, { pend: true });
        A.hexX(VIGA, [v, z], "1", 0.2651 - 0.025, 0.025, chapaF, { pend: true }); }
      // cartela V1: de 618 mm en la rodilla a 257 mm a los 2.665 mm; alas de 175 × 12,7 y alma de 4,5 (702-V1)
      const zt = (u) => 6.545 + PEN * (u - X0), zb = (u) => zt(u) - (0.618 - ((0.618 - 0.257) * (u - X0)) / 2.665), inc = { pend: true };
      A.perfil(VIGA, [[X0, zb(X0) + EP], [XF, zb(XF) + EP], [XF, zt(XF) - EP], [X0, zt(X0) - EP]], -0.00225, 0.00225, perfilF, inc);
      for (const q of [-1, 1]) { const v0 = q > 0 ? 0.00225 : -0.0875, v1 = q > 0 ? 0.0875 : -0.00225;
        A.perfil(VIGA, [[X0, zt(X0) - EP], [XF, zt(XF) - EP], [XF, zt(XF)], [X0, zt(X0)]], v0, v1, perfilF, inc);
        for (const [a, b] of [[X0, XB], [XB, XF]]) A.perfil(VIGA, [[a, zb(a)], [b, zb(b)], [b, zb(b) + EP], [a, zb(a) + EP]], v0, v1, perfilF, inc); }
    }
    return ordenF(it);
  };
  const cacheF = {}, defF = new Set(), hexDef = {};
  // una tuerca o cabeza por medida, eje y alto, dibujada en el origen; cada una se pone con <use x y> en su lugar
  const HEXF = { z: [[0, 0, 1], [1, 0, 0], [0, 1, 0]], x: [[1, 0, 0], [0, 1, 0], [0, 0, 1]], y: [[0, 1, 0], [0, 0, 1], [1, 0, 0]] };
  const hexUso = (eje, d, h, p) => { const id = `zlh${GQ}-${eje}${d.replace(/\D/g, "")}-${Math.round(h * 1e4)}`, r = HEX[d][0] / Math.sqrt(3);
    if (!hexDef[id]) hexDef[id] = TF.Sd(G.prismOf(G.frameOf([0, 0, 0], ...HEXF[eje]), Array.from({ length: 6 }, (_, i) => [Math.cos((i * Math.PI) / 3) * r, Math.sin((i * Math.PI) / 3) * r]), 0, h, PF), chapaF);
    const [a, b] = k.iso(p, PF); return `<use href="#${id}" x="${a.toFixed(1)}" y="${b.toFixed(1)}"/>`; };
  // empalme de tramo (702-003, 702-V1 Secc. A-A): 2 placas PLS26 de 9,5 × 165 × 280 perpendiculares al dintel, enrasadas arriba, y 6 Ø3/4" × 2"
  // en 3 filas a 48 / 128 / 208 mm del borde de arriba, gramil 80; cabeza del lado de x menor. Origen: el eje del dintel en el plano de contacto, arriba.
  const empDef = {};
  const empalmeF = (xb, yy) => { const m = xb < XG ? PEN : -PEN, id = `zle${GQ}-${m > 0 ? "a" : "b"}`, nn = Math.hypot(1, m), ax = [1 / nn, 0, m / nn], nz = [-m / nn, 0, 1 / nn];
    HEXF["e" + id] = [ax, [0, 1, 0], nz];
    const P_ = (sa, t, v = 0) => [sa * ax[0] + t * nz[0], v, sa * ax[2] + t * nz[2]];
    if (!empDef[id]) { const it = [];
      for (const [s0, s1] of [[-0.0095, 0], [0, 0.0095]]) { const pol = [P_(s0, -0.28), P_(s1, -0.28), P_(s1, 0), P_(s0, 0)];
        it.push([s0 + 0.005, TF.Sd(G.prismOf(G.frameOf([0, -0.0825, 0], [0, 1, 0], [0, 0, 1], [1, 0, 0]), pol.map(([x, , z]) => [z, x]), 0, 0.165, PF), chapaF)]); }
      for (const t of [-0.048, -0.128, -0.208]) for (const v of [-0.04, 0.04]) {
        it.push([-0.02, hexUso("e" + id, "3/4", 0.0119, P_(-0.0095 - 0.0119, t, v))]);
        it.push([0.02, hexUso("e" + id, "3/4", 0.0187, P_(0.0095, t, v))]); }
      const sentido = VV[0] * ax[0] + VV[2] * ax[2];                                          // lo que queda más cerca de la cámara, al final
      empDef[id] = it.sort((p, q) => (p[0] - q[0]) * sentido).map((q) => q[1]); }
    const [ex, ey] = at([xb, yy, ZTD(xb)]), tr = `translate(${ex.toFixed(3)} ${ey.toFixed(3)}) scale(${1 / EF})`;
    return `<g class="zfig-fino" transform="${tr}">${defF.has(id) ? "" : defsDe(id, empDef[id])}<use href="#${id}"/></g>`; };
  // clip de correa: chapa vertical de 4,5 × 150 × 160 (en y, la dirección de las correas) y 6 autoperforantes N14 en la cara del lado
  // de la cumbrera, en 2 columnas a ±40 mm y 3 filas a 40 / 80 / 120 mm (como el detalle ampliado; posición ilustrativa)
  const CLX = Array.from({ length: 33 }, (_, i) => +(0.3 + (i * (XG - 0.72)) / 32).toFixed(2)).flatMap((d) => [d, +(XM - d).toFixed(2)]);
  const clipDef = {};
  const clipF = (sg) => { const id = `zlk${GQ}-${sg > 0 ? "a" : "b"}`;
    if (!clipDef[id]) { const pl = TF.prisma([[-0.00225, -0.075], [0.00225, -0.075], [0.00225, 0.075], [-0.00225, 0.075]], 0, 0.16, chapaF), hs = [];
      for (const v of [-0.04, 0.04]) for (const dz of [0.04, 0.08, 0.12]) hs.push(hexUso("x", "N14", 0.005, [sg > 0 ? 0.00425 : -0.00925, v, dz]));
      clipDef[id] = VV[0] * sg > 0 ? [pl, ...hs] : [...hs, pl]; }
    return id; };
  const ESTF = ' style="stroke-width:calc(1.25px*var(--zfig-trazo));stroke-linejoin:round"';
  const defsDe = (id, piezas) => { defF.add(id); const cuerpo = piezas.map(enLinea).join(""); let extra = "";
    for (const h of new Set((cuerpo.match(/#zlh[^"]+/g) || []).map((q) => q.slice(1)))) if (!defF.has(h)) { defF.add(h); extra += `<g id="${h}"${ESTF}>${enLinea(hexDef[h])}</g>`; }
    return `<defs>${extra}<g id="${id}"${ESTF}>${cuerpo}</g></defs>`; };
  // dentro de un <use> el navegador no aplica las reglas de la hoja (el clon queda en otro árbol): las piezas que se definen
  // una vez llevan el estilo escrito en cada trazo, con las mismas variables de figura.css (los temas siguen andando)
  const enLinea = (svg) => svg.replace(/<g class="iso-solid( g2)?"[^>]*>(.*?)<\/g>/g, (m, g2, cuerpo) => `<g>${cuerpo
    .replace(/<path class="iso-fill"/g, `<path style="fill:${g2 ? "#C8C8C8" : "var(--anatomy-paper)"}"`)
    .replace(/<path class="iso-top"/g, `<path style="fill:${g2 ? "#C8C8C8" : "var(--anatomy-top)"}"`)
    .replace(/<path class="iso-shade" data-shade="(\d)"/g, (q, n) => `<path style="fill:${g2 ? "#B4B4B6" : `var(--anatomy-shade-${n})`}"`)
    .replace(/<path class="iso-line iso-(edge|crease)" data-tone="(\w+)"/g, (q, e, t) => `<path style="fill:none;stroke:var(--anatomy-${t})" vector-effect="non-scaling-stroke"`)}</g>`);
  const unionDe = (tipo, s) => cacheF[tipo + s] || (cacheF[tipo + s] = unionF(tipo, s));
  // entrega la unión de una columna: tramos seguidos del mismo paso de obra, cada uno en su put, con la clave de la columna
  const ponerUnion = (x, y, lay, kcol, colGruesa, top) => {
    const tipo = tipoJ(x, y), s = x === XM ? -1 : 1, [cx, cy] = ejeCol(x, y), [ax, ay] = at([cx, cy, 0]);
    const tr = `translate(${ax.toFixed(3)} ${ay.toFixed(3)}) scale(${1 / EF})`, [px, py] = placaDe(x, y), e = INSERTO[tipo].e;
    // las piezas iguales en todas las columnas del tipo se definen una vez (<defs>) y se repiten con <use>: el archivo no crece
    // por columna. Las chapas de la columna (salvo la de borde) cambian de alto en cada una y van sueltas.
    const tramos = [], ul = s > 0 ? "a" : "b"; let cur = null, inner = "", reuso = [], r0 = -1;
    const cierraR = () => { if (!reuso.length) return; const id = `zlp${GQ}-${tipo}-${ul}${r0}`;
      inner += (defF.has(id) ? "" : defsDe(id, reuso)) + `<use href="#${id}"/>`; reuso = []; };
    const cierra = () => { cierraR(); if (inner) { cur.svg += `<g class="zfig-fino" transform="${tr}">${inner}</g>`; inner = ""; } };
    unionDe(tipo, s).forEach((p, i) => {
      if (!cur || cur.paso !== p.paso) { if (cur) cierra(); cur = { paso: p.paso, svg: "" }; tramos.push(cur); }
      if (p.cual === "placa") { cierra(); cur.svg += box(cx - px / 2, cy - py / 2, px, py, ZPB, e, { tone: "hi", crease: "none" }); }
      else if (p.chapaCol != null && tipo !== "borde") { const c = SECC_F[tipo][p.chapaCol]; cierraR();
        inner += TF.prisma([[c[0], c[2]], [c[1], c[2]], [c[1], c[3]], [c[0], c[3]]], ZPB + e, top - ZPB - e, perfilF); }
      else { if (!reuso.length) r0 = i; reuso.push(p.svg); }
    });
    cierra();
    tramos.filter((t) => t.paso === COLS).at(-1).svg += `<g class="zfig-grueso">${colGruesa}</g>`;      // la columna llena: a 100 %, encima de su placa
    tramos.forEach((t, i) => put(lay, S[t.paso], t.svg, { x, key: kcol + i * 1e-4, ...(t.paso === VIGA ? { t0: tAt(S[VIGA], x < XG ? XG / 2 : (XG + XM) / 2) } : {}) }));
  };
  // ---- etapa 2: datos de los apoyos de los dinteles en D, G y J (ifc.mjs bulones --cerca y conjunto C31, C30) ----
  // 10 Ø7/8" × 2¼" por lado, gramil 100; filas a 0 / 80 / 291 / 502 / 612 mm de la de arriba (en G de los ejes pares, 0 / 80 / 280 /
  // 480 / 580). La de arriba queda 52 mm bajo el ala superior en D y J (como en la rodilla: 6,493 contra 6,545); en G está a 10,125 (impares)
  // y 10,124 (pares). Placa frontal 241 × 12,7: 730 contra columna (PLS31), 760 contra la viga de apeo en D y J (PLS51/52), 710 en G (PLS55).
  const XA_ = { D: 17.68, G: XG, J: 53.48 }, ZTD = (x) => zr(x) - 0.183;                    // ala superior del dintel: 183 mm bajo la chapa
  const CART = { D: [[-1, 0.63, 2.832], [1, 0.629, 2.848]], J: [[-1, 0.629, 2.848], [1, 0.63, 2.832]], G: [[-1, 0.607, 3.026], [1, 0.607, 3.026]] };   // [lado, alto en la placa, largo]
  const SH = { D: 0, J: 0, G: 1.846 }, TOPC = { D: 8.381, J: 8.381, G: 10.218 }, ZH0 = { D: 7.712, G: 9.558 };   // C30/C32: cabeza 1,846 m más arriba (filas de las bridas)
  const apeoY = (i) => [i * 12 + (i === 0 ? 0.46 : 0.13), (i + 1) * 12 - (i === 4 ? 0.46 : 0.13)];
  const apoyoF = (lug, par) => {
    const { it, A } = listaF(1), XL = XA_[lug], F0 = 0.13025, EP = 0.0127, F1 = F0 + EP, sh = SH[lug];
    const lado = (q) => (XL + q * 0.5 < XG ? PEN : -PEN);
    if (par) { const zt = lug === "G" ? 10.219 : 8.517; it.push({ cual: "corte", paso: VIGA, bb: [-0.1175, 0.1175, -6, 6, zt - 0.625, zt] }); }   // la viga de apeo llena
    else {
      // cabeza en cruz (702-C31 / C30, IFC): alas y alma hasta arriba, PLS30 12,7 × 215 × 606 en el eje, PLS29 9,5 × 215 × 241 arriba y abajo,
      // bridas PLS28 12,7 × 260 × 660 de la columna y de la viga de apeo, con 8 Ø7/8" (gramil 120, filas del IFC)
      const zh = ZH0[lug === "G" ? "G" : "D"], tp = TOPC[lug];
      SECC_F.interior.forEach((c) => A.caja(COLS, [c[0], c[1], c[2], c[3], zh, tp], perfilF));
      for (const q of [-1, 1]) { const v0 = q > 0 ? 0.00225 : -0.21725, v1 = q > 0 ? 0.21725 : -0.00225;
        A.caja(COLS, [-0.00635, 0.00635, v0, v1, 7.737 + sh, 8.343 + sh], chapaF);
        for (const zc of [7.732, 8.348]) A.caja(COLS, [-0.12075, 0.12075, v0, v1, zc + sh - 0.00475, zc + sh + 0.00475], chapaF);
        A.caja(COLS, [-0.13025, 0.13025, q > 0 ? 0.21725 : -0.22995, q > 0 ? 0.22995 : -0.21725, 7.712 + sh, 8.372 + sh], chapaF);
        A.caja(VIGA, [-0.13025, 0.13025, q > 0 ? 0.22995 : -0.24265, q > 0 ? 0.24265 : -0.22995, 7.712 + sh, 8.372 + sh], chapaF);
        for (const zb of [8.295, 8.195, 7.889, 7.789]) for (const xb of [-0.06, 0.06]) A.hexY(VIGA, [xb, zb + sh], "7/8", q * 0.21725, -q * 0.0139); }
    }
    for (const [q, h0, L] of CART[lug]) {
      const m = lado(q), u0 = q * F1, zT = (u) => ZTD(XL + u), zf = zT(q * F0), ab = (a, b) => (q > 0 ? [a, b] : [-b, -a]);
      const filas = lug === "G" && par ? [0, 0.08, 0.28, 0.48, 0.58] : [0, 0.08, 0.291, 0.502, 0.612];
      const z1 = lug === "G" ? (par ? 10.124 : 10.125) : zf - 0.052, lp = par ? (lug === "G" ? 0.71 : 0.76) : 0.73, pt = zf + 0.012;
      if (par) A.caja(VIGA, [...ab(0.11755, F0), -0.1205, 0.1205, pt - lp, pt], chapaF);                  // chapa transversal de la viga de apeo
      A.caja(VIGA, [...ab(F0, F1), -0.1205, 0.1205, pt - lp, pt], chapaF);                                 // placa frontal del dintel
      for (const dz of filas) for (const v of [-0.05, 0.05]) {
        A.hexX(VIGA, [v, z1 - dz], "7/8", q > 0 ? F1 : -F1 - 0.0139, 0.0139, chapaF, { pend: m });         // cabeza, del lado del dintel
        if (!par) A.hexX(VIGA, [v, z1 - dz], "7/8", q > 0 ? 0.12075 - 0.0218 : -0.12075, 0.0218, chapaF, { pend: m }); }   // tuerca dentro de la columna
      // cartela: de h0 en la placa a 257 mm a L de ella; alas 175 × 12,7, alma 4,5
      const uF = u0 + q * L, zb = (u) => zT(u) - (h0 - ((h0 - 0.257) * Math.abs(u - u0)) / L), uB = u0 + q * 0.1, inc = { pend: m }, P4 = (pol) => (q > 0 ? pol : pol);
      A.perfil(VIGA, P4([[u0, zb(u0) + EP], [uF, zb(uF) + EP], [uF, zT(uF) - EP], [u0, zT(u0) - EP]]), -0.00225, 0.00225, perfilF, inc);
      for (const s2 of [-1, 1]) { const v0 = s2 > 0 ? 0.00225 : -0.0875, v1 = s2 > 0 ? 0.0875 : -0.00225;
        A.perfil(VIGA, [[u0, zT(u0) - EP], [uF, zT(uF) - EP], [uF, zT(uF)], [u0, zT(u0)]], v0, v1, perfilF, inc);
        for (const [a, b] of [[u0, uB], [uB, uF]]) A.perfil(VIGA, [[a, zb(a)], [b, zb(b)], [b, zb(b) + EP], [a, zb(a) + EP]], v0, v1, perfilF, inc); }
    }
    return ordenF(it);
  };
  // ---- 5 Columnas ----
  {
    const st = S["Columnas"];
    const cols = []; for (const y of ROWS) for (const x of colsDe(y)) cols.push([x, y]);
    cols.forEach(([x, y]) => {
      const fr = y === 0 || y === YM, top = zr(x) - (fr ? 0.3 : 0.55);
      const [cx, cy] = ejeCol(x, y), [wx, wy] = seccCol(x, y), e = INSERTO[tipoJ(x, y)].e;
      const lay = ((y === 0 && !ve.F) || (y === YM && !ve.D) || (x === 0 && !ve.O) || (x === XM && !ve.E)) ? "back" : "mid";   // sobre un muro de atrás
      ponerUnion(x, y, lay, kd(cx, cy, 3), box(cx - wx / 2, cy - wy / 2, wx, wy, ZPB + e, top - ZPB - e, { tone: "mid", crease: "lo" }), tipoCol(x, y) === "interior" ? ZH0[x === XG ? "G" : "D"] : top);
    });
  }
  // ---- 6 Vigas de los pórticos (a dos aguas) ----
  {
    const st = S["Vigas de los pórticos"];
    for (const y of ROWS) { const yy = y === 0 ? 0.2 : y === YM ? YM - 0.2 : y;
      // Los tramos junto a la rodilla y a los apoyos en D, G y J (hasta el fin de cada cartela) se ocultan con zoom: ahí se ven las
      // cartelas reales. El ala superior va 183 mm bajo la chapa (6,545 en la rodilla, del plano V1), así el dintel recto empalma con la cartela.
      const fr = y === 0 || y === YM, oc = [[0, 0.17 + 0.2857 + 2.665], [XM - 0.17 - 0.2857 - 2.665, XM]];
      if (!fr) for (const lug of ["D", "G", "J"]) { const [[, , La], [, , Lb]] = CART[lug]; oc.push([XA_[lug] - 0.14295 - La, XA_[lug] + 0.14295 + Lb]); }
      for (const [a, b] of [[0, XG], [XG, XM]]) { const cs = [...new Set([a, b, ...oc.flat().filter((c) => c > a && c < b)])].sort((m, n) => m - n);
        const segs = cs.slice(0, -1).map((p, i) => { const q = cs[i + 1], h = oc.some(([u, w]) => (p + q) / 2 > u && (p + q) / 2 < w), zc = (x) => ZTD(x) - 0.1285;
          return [kd((p + q) / 2, yy, 8), (h ? `<g class="zfig-grueso">` : "") + bar([p, yy, zc(p)], [q, yy, zc(q)], 0.175, 0.257, [0, 1, 0], { tone: "mid" }) + (h ? "</g>" : "")]; });
        for (const xb of oc.flat().filter((c) => c > a + 0.01 && c < b - 0.01)) segs.push([kd(xb, yy, ZTD(xb) - 0.13), empalmeF(xb, yy)]);
        // clips de correas (PLS46/48/50, 4,5 × 150 × 160) sobre el ala superior, uno por correa (33 por faldón), con 3 + 3 autoperforantes N14;
        // van al final: están arriba del dintel, nada del mismo dintel los tapa
        const ck = clipF(a < XG - 0.1 ? 1 : -1), [ox, oy] = at([a, yy, 0]);
        const cu = CLX.filter((c) => c > a && c < b && yy > CY && a === 0).sort((m, n) => kd(m, yy, 0) - kd(n, yy, 0)).map((c) => { const [u, v] = k.iso([c - a, 0, ZTD(c)], PF); return `<use href="#${ck}" x="${u.toFixed(1)}" y="${v.toFixed(1)}"/>`; }).join("");
        // solo en los dinteles que se ven por el corte de la esquina de oficinas (ejes 9, 10 y 11, de A a G): con los 726 clips el control
        // de líneas del banco pasaba los 60 s por vista
        const clips = !cu ? "" : `<g class="zfig-fino" transform="translate(${ox.toFixed(3)} ${oy.toFixed(3)}) scale(${1 / EF})">${defF.has(ck) ? "" : defsDe(ck, clipDef[ck])}${cu}</g>`;
        put("beam", st, segs.sort((m, n) => m[0] - n[0]).map((q) => q[1]).join("") + clips, { x: (a + b) / 2, key: kd((a + b) / 2, yy, 8) }); } }
    // vigas de apeo de 12 m en D, G y J (cara superior a +8,517 y +10,219): reciben los dinteles de los ejes pares
    // junto a las columnas interiores, los 11 cm que con zoom ocupan las dos bridas PLS28 se ocultan
    for (const x of [17.68, XG, 53.48]) for (let i = 0; i < 5; i++) { const [ya, yb] = apeoY(i), zt = x === XG ? 10.219 : 8.517, c0 = i > 0 ? ya + 0.1127 : ya, c1 = i < 4 ? yb - 0.1127 : yb;
      const segs = [[ya, c0, 1], [c0, c1, 0], [c1, yb, 1]].filter(([p, q]) => q - p > 1e-6).map(([p, q, h]) => [kd(x, (p + q) / 2, 8), (h ? `<g class="zfig-grueso">` : "") + bar([x, p, zt - 0.3125], [x, q, zt - 0.3125], 0.241, 0.625, [1, 0, 0], { tone: "mid" }) + (h ? "</g>" : "")]);
      put("beam", st, segs.sort((m, n) => m[0] - n[0]).map((q) => q[1]).join(""), { x, key: kd(x, (ya + yb) / 2, 8) - 0.5, t0: tAt(st, x) + 0.4 }); }
  }
  // ---- etapa 2: apoyos de los dinteles en D, G y J, con la cumbrera en G, y cabeza en cruz de las columnas interiores ----
  // Ejes impares: los dinteles abulonan su placa frontal a las alas de C31/C33 (D, J) y C30/C32 (G), y las vigas de apeo a las
  // bridas de la cabeza. Ejes pares: los dinteles abulonan contra las chapas transversales de la viga de apeo. Van en la capa de
  // vigas: en los impares entre las dos vigas de apeo que llegan a la columna; en los pares, delante y detrás de la viga que pasa.
  {
    const emitir = (lista, idb, tr) => {
      const tramos = []; let cur = null, inner = "", reuso = [], r0 = -1, tras = false;
      const cierraR = () => { if (!reuso.length) return; const id = idb + r0;
        inner += (defF.has(id) ? "" : defsDe(id, reuso)) + `<use href="#${id}"/>`; reuso = []; };
      const cierra = () => { cierraR(); if (inner) { cur.svg += `<g class="zfig-fino" transform="${tr}">${inner}</g>`; inner = ""; } };
      lista.forEach((p, i) => {
        if (p.cual === "corte") { if (cur) cierra(); cur = null; tras = true; return; }
        if (!cur || cur.paso !== p.paso) { if (cur) cierra(); cur = { paso: p.paso, svg: "", tras }; tramos.push(cur); }
        if (!reuso.length) r0 = i; reuso.push(p.svg);
      });
      if (cur) cierra();
      return tramos;
    };
    for (const y of ROWS.slice(1, -1)) { const par = (y / 6) % 2 === 1;                  // ejes pares (2, 4, 6, 8 y 10): sin columna interior
      for (const lug of ["D", "G", "J"]) { const XL = XA_[lug], [ax, ay] = at([XL, y, 0]), tr = `translate(${ax.toFixed(3)} ${ay.toFixed(3)}) scale(${1 / EF})`;
        const lista = cacheF["ap" + lug + par] || (cacheF["ap" + lug + par] = apoyoF(lug, par));
        const tramos = emitir(lista, `zla${GQ}-${lug}${par ? "p" : "i"}-`, tr), nA = tramos.filter((t) => !t.tras).length;
        const [ya, yb] = apeoY(Math.floor(y / 12)), bk = par ? kd(XL, (ya + yb) / 2, 8) - 0.5 : kd(XL, y, 8) - 0.5;
        tramos.forEach((t, i) => put("beam", S[t.paso], t.svg, { x: XL, key: bk + (par ? i - nA + (t.tras ? 1 : 0) : i + 1) * 1e-4, ...(t.paso === VIGA ? { t0: tAt(S[VIGA], XL) + 0.4 } : {}) })); } }
  }
  // ---- 7 Cruces de San Andrés (vano 10–11 en los laterales y en la cubierta) ----
  {
    const st = S["Cruces de San Andrés"];
    // paredes A y M: vanos 1–2, 5–6 y 9–10. Cubierta: vanos 1–2, 5–6, 9–10 y 10–11 (planos 702-001, 702-009 y 702-010)
    for (const v of [0, 4, 8]) for (const x of [0.32, XM - 0.32]) { const y0 = v * 6 + (v === 0 ? 0.3 : 0.1), y1 = v * 6 + 5.9;
      const c = [[[x, y0, 0.4], [x, y1, ZE - 0.7]], [[x, y1, 0.4], [x, y0, ZE - 0.7]]];
      put((x < 1 ? ve.O : ve.E) ? "mid" : "back", st, lines(c, { tone: "lo" }) + `<g class="zfig-grueso">${D_(c.flat().map(at), { size: 0.5, tone: "mid" })}</g>`, { x, key: kd(x, v * 6 + 3, 3) + 0.5 });
    }
    const rc = []; for (const v of [0, 4, 8, 9]) { const y0 = v * 6 + (v === 0 ? 0.2 : 0), y1 = v * 6 + 6 - (v === 9 ? 0.2 : 0);
      for (const [a, b] of [[CX, XG], [XG, 59.28]]) rc.push([[a, y0, zr(a) - 0.06], [b, y1, zr(b) - 0.06]], [[a, y1, zr(a) - 0.06], [b, y0, zr(b) - 0.06]]); }
    put("purlin", st, lines(rc, { tone: "lo" }) + `<g class="zfig-grueso">${D_(rc.flat().map(at), { size: 0.45, tone: "mid" })}</g>`, { x: 40, key: -10 });
  }
  // ---- 8 Correas de cubierta (por vano entre pórticos; la esquina abierta queda sin correas) ----
  const XCO = []; for (let i = 0; i < 33; i++) { const d = 0.3 + (i * (XG - 0.72)) / 32; XCO.push(+d.toFixed(2), +(XM - d).toFixed(2)); }   // 33 correas por faldón
  XCO.sort((a, b) => a - b);
  {
    const st = S["Correas de cubierta"];
    for (let i = 0; i < 10; i++) { const y0 = i * 6 + 0.2, y1 = i * 6 + 5.8 + (i === 9 ? 0 : 0.4), pr = [];
      for (const x of XCO) { if (x < CX && i * 6 >= CY) continue; pr.push([[x, y0, zr(x) - 0.06], [x, y1, zr(x) - 0.06]]); }
      put("purlin", st, lines(pr, { tone: "mid" }), { x: 36, key: i, t0: tAt(st, i * 7.2) }); }
  }
  // ---- 9 Correas laterales (fondo y este en la capa de atrás; oeste y frente adelante) ----
  const ZG = [0.44, 1.44, 2.44, 3.44, 4.44, 5.44, 6.44];                // correas laterales cada 1,00 m
  {
    const st = S["Correas laterales"];
    // cada muro: si da a la cámara va por vanos en la capa de adelante; si queda atrás, de una vez en la capa de atrás
    if (!ve.F) put("back", st, lines(ZG.map((z) => [[0.3, 0.02, z], [XM - 0.3, 0.02, z]]).filter(([a]) => a[2] < ZE), { tone: "lo" }), { x: 36, key: KB - 50 });
    else for (let j = 0; j < 12; j++) { const a = AXX[j] + 0.08, b = AXX[j + 1] - 0.08;
      put("front", st, lines(ZG.filter((z) => z < Math.min(zr(a), zr(b)) - 0.4).map((z) => [[a, 0.02, z], [b, 0.02, z]]), { tone: "lo" }), { x: a, key: kd((a + b) / 2, 0, 3) - 40 }); }
    if (!ve.E) put("back", st, lines(ZG.filter((z) => z < ZE).map((z) => [[XM - 0.02, 0.3, z], [XM - 0.02, YM - 0.3, z]]), { tone: "lo" }), { x: 70, key: KB - 49 });
    else for (let i = 0; i < 10; i++) put("front", st, lines(ZG.map((z) => [[XM + 0.02, i * 6 + 0.12, z], [XM + 0.02, i * 6 + 5.88, z]]), { tone: "lo" }), { x: 70, key: kd(XM + 0.02, i * 6 + 3, 3) - 40 });
    if (ve.O) for (let i = 0; i < 7; i++) put("front", st, lines(ZG.map((z) => [[-0.02, i * 6 + 0.12, z], [-0.02, i * 6 + 5.88, z]]), { tone: "lo" }), { x: 0, key: kd(-0.02, i * 6 + 3, 3) - 40 });
    else put("back", st, lines(ZG.map((z) => [[0.02, 0.3, z], [0.02, CY - 0.1, z]]), { tone: "lo" }), { x: 0, key: KB - 48 });
    if (ve.D) for (let j = 4; j < 12; j++) { const a = AXX[j] + 0.08, b = AXX[j + 1] - 0.08;
      put("front", st, lines(ZG.filter((z) => z < Math.min(zr(a), zr(b)) - 0.4).map((z) => [[a, YM - 0.02, z], [b, YM - 0.02, z]]), { tone: "lo" }), { x: a, key: kd((a + b) / 2, YM, 3) - 40 }); }
    else put("back", st, lines(ZG.filter((z) => z < ZE).map((z) => [[CX + 0.1, YM - 0.02, z], [XM - 0.3, YM - 0.02, z]]), { tone: "lo" }), { x: 50, key: KB - 47 });
  }
  // ---- 10–11 Aislación y chapa U45, por vano y faldón (la esquina abierta queda sin cubierta) ----
  {
    const si = S["Aislación de cubierta"], sc = S["Chapa U45"];
    for (const [i, ya, yb] of [[0, 0, 18], [3, 18, 42], [7, 42, 60]]) {
      const y0 = ya - (ya === 0 ? 0.35 : 0), y1 = yb + (yb === 60 ? 0.35 : 0);
      for (const oeste of [false, true]) {
        const xa = oeste ? (ya >= CY ? CX : -0.35) : XM + 0.35, xb = XG;
        const o = [xa, y0, zr(Math.min(Math.max(xa, 0), XM))], e1 = [xb - xa, 0, ZC - o[2]], e2 = [0, y1 - y0, 0];
        const kk = kd((xa + xb) / 2, (y0 + y1) / 2, 9);
        put("roof", si, sheet([o[0], o[1], o[2] - 0.1], e1, e2, 0.05, { tone: "lo", className: "g1", crease: "none" }), { x: i * 7.2, key: kk - 0.5, t0: tAt(si, i * 7.2) + (oeste ? 0.3 : 0) });
        const rib = []; for (let q = 0.5; q < y1 - y0 - 0.1; q += 0.5) rib.push([[o[0], y0 + q, o[2] + 0.06], [xb, y0 + q, ZC + 0.06]]);
        put("roof", sc, sheet(o, e1, e2, 0.05, { tone: "hi", crease: "none" }) + lines(rib, { tone: "faint" }), { x: i * 7.2, key: kk, t0: tAt(sc, i * 7.2) + (oeste ? 0.3 : 0) });
      }
    }
    // borde de la cubierta sobre la esquina abierta: babeta de cierre
    put("roof", sc, bar([CX, CY, zr(CX) + 0.05], [XG, CY, ZC + 0.05], 0.08, 0.14, [0, 1, 0], { tone: "lo" }) + bar([CX, CY, zr(CX) + 0.05], [CX, YM + 0.35, zr(CX) + 0.05], 0.08, 0.14, [1, 0, 0], { tone: "lo" }), { x: CX, key: 5e4 });
  }
  // ---- 12 Aireadores eólicos: 2 filas de 18, a 2,36 m de la cumbrera (EMM-006 r1; EEM-001 r4 dice 2,39), cada 3,00 m ----
  {
    const st = S["Aireadores eólicos"], pts = [];
    for (const x of [XG - 2.36, XG + 2.36]) for (let j = 0; j < 18; j++) { const y = 4.86 + j * 3; if (x < CX && y > CY) continue; pts.push([x, y]); }
    pts.sort((a, b) => kd(...a) - kd(...b)).forEach(([x, y], i) => { const z = zr(x) + 0.05;
      put("roof", st, cyl(x, y, 0.42, z, 0.3, { tone: "mid" }, 14) + Sd(G.solidOf([[0, 0.3], [0.25, 0.36], [0.5, 0.3], [0.62, 0.01]], G.frameAlong([x, y, z + 0.3], [0, 0, 1]), P), { tone: "hi", crease: "lo" }), { x: y * 1.2, key: 1e5 + kd(x, y, z) + i * 1e-4 }); });
  }
  // ---- 13 Zócalo de ladrillo block (40 cm), sobre la vereda ----
  {
    const st = S["Zócalo de bloques"], h = 0.4, z = -0.02;
    const cur = (pairs) => lines(pairs, { tone: "faint" }), bl = { tone: "mid", crease: "lo" };
    // por muro: [x del paso, clave atrás, clave adelante, zócalo, línea de la cara de afuera]
    const ZOC = {
      F: [36, -60, -0.95e5, () => box(-0.2, -0.2, XM + 0.4, 0.2, z, h, bl), () => cur([[[-0.2, -0.21, z + 0.2], [XM + 0.2, -0.21, z + 0.2]]])],
      E: [70, -59, -0.85e5, () => box(XM, -0.2, 0.2, YM + 0.4, z, h, bl), () => cur([[[XM + 0.21, 0.0, z + 0.2], [XM + 0.21, YM, z + 0.2]]])],
      O: [0, -58, -1e5, () => box(-0.2, -0.2, 0.2, YM + 0.4, z, h, bl), () => cur([[[-0.21, 0.0, z + 0.2], [-0.21, YM, z + 0.2]]])],
      D: [36, -57, -0.9e5, () => box(-0.2, YM, XM + 0.4, 0.2, z, h, bl), () => cur([[[-0.2, YM + 0.21, z + 0.2], [XM + 0.2, YM + 0.21, z + 0.2]]])],
    };
    for (const m of ["F", "E", "O", "D"]) { const [x, kb, kf, caja, linea] = ZOC[m];
      if (ve[m]) put("front", st, caja() + linea(), { x, key: kf }); else put("back", st, caja(), { x, key: KB + kb }); }
  }
  // ---- 14 Paneles de fachada (oeste hasta la esquina abierta; frente desde el eje E) ----
  const PZ = 0.38;
  {
    const st = S["Paneles de fachada"];
    // cada muro por vanos. Si da a la cámara: cara con las nervaduras del panel, en la capa de adelante. Si queda atrás: cara lisa.
    // fondo (y = −0,12)
    for (let j = 0; j < 12; j++) { const a = AXX[j], b = AXX[j + 1], y = -0.12, pts = [[a, y, PZ], [b, y, PZ], [b, y, zr(b)], [a, y, zr(a)]];
      if (!ve.F) { put("back", st, cara(pts, { tono: tonoMuro("F") }), { x: a, key: KB - 70 + j * 0.01 }); continue; }
      const rib = []; for (let p = a + 0.5; p < b - 0.1; p += 0.5) rib.push([[p, y - 0.01, PZ + 0.02], [p, y - 0.01, zr(p) - 0.02]]);
      put("front", st, cara(pts, { tono: tonoMuro("F") }) + lines(rib, { tone: "faint" }), { x: a, key: kd((a + b) / 2, y, 3) }); }
    // este (x = XM + 0,12)
    for (let i = 0; i < 10; i++) { const y0 = i * 6, x = XM + 0.12, pts = [[x, y0, PZ], [x, y0 + 6, PZ], [x, y0 + 6, ZE], [x, y0, ZE]];
      if (!ve.E) { put("back", st, cara(pts, { tono: tonoMuro("E") }), { x: 70, key: KB - 69 + i * 0.01 }); continue; }
      const rib = []; for (let p = 1; p < 6; p += 1) rib.push([[x + 0.01, y0 + p, PZ + 0.02], [x + 0.01, y0 + p, ZE - 0.02]]);
      put("front", st, cara(pts, { tono: tonoMuro("E") }) + lines(rib, { tone: "faint" }), { x: 70, key: kd(x, y0 + 3, 3), t0: tAt(st, y0) }); }
    // oeste (x = −0,12): vanos de 6 m hasta la esquina abierta
    for (let i = 0; i < 7; i++) { const y0 = i * 6, y1 = y0 + 6, x = -0.12, rib = [], pts = [[x, y0, PZ], [x, y1, PZ], [x, y1, ZE], [x, y0, ZE]];
      if (!ve.O) { put("back", st, cara(pts, { tono: tonoMuro("O") }), { x: 0, key: KB - 68 + i * 0.01 }); continue; }
      for (let q = 1; q < 6; q += 1) rib.push([[x - 0.01, y0 + q, PZ + 0.02], [x - 0.01, y0 + q, ZE - 0.02]]);
      put("front", st, cara(pts, { tono: tonoMuro("O") }) + lines(rib, { tone: "faint" }), { x: 0, key: kd(x, y0 + 3, 3), t0: tAt(st, y0) }); }
    // frente (y = 60,12), hastial: desde el eje E
    for (let j = 4; j < 12; j++) { const a = AXX[j], b = AXX[j + 1], y = YM + 0.12, rib = [], pts = [[a, y, PZ], [b, y, PZ], [b, y, zr(b)], [a, y, zr(a)]];
      if (!ve.D) { put("back", st, cara(pts, { tono: tonoMuro("D") }), { x: a, key: KB - 67 + j * 0.01 }); continue; }
      for (let q = a + 0.5; q < b - 0.1; q += 0.5) rib.push([[q, y + 0.01, PZ + 0.02], [q, y + 0.01, zr(q) - 0.02]]);
      put("front", st, cara(pts, { tono: tonoMuro("D") }) + lines(rib, { tone: "faint" }), { x: a, key: kd((a + b) / 2, y, 3) }); }
    // corte del panel en la esquina abierta: canto del frente y del lateral
    { const cD = box(CX - 0.05, YM, 0.1, 0.16, PZ, zr(CX) - PZ, { tone: "lo", className: "g1", crease: "none" }), cO = box(-0.2, CY - 0.05, 0.16, 0.1, PZ, ZE - PZ, { tone: "lo", className: "g1", crease: "none" });
      if (ve.O && ve.D) put("front", st, cD + cO, { x: CX, key: kd(CX, YM, 3) + 0.2 });
      else { put(capaMuro("D"), st, cD, { x: CX, key: ve.D ? kd(CX, YM, 3) + 0.2 : KB - 66 }); put(capaMuro("O"), st, cO, { x: CX, key: ve.O ? kd(-0.12, CY, 3) + 0.2 : KB - 66 }); } }
  }
  // ---- 15 Zinguería de chapa prepintada blanca N° 22 (EEM-004): cumbrera de 590 + 590 mm, cierre superior de la cenefa de los frentes
  // (495 × 150 mm, 4 × 36 m) y esquineros de 150 × 150 mm (4 × 6,40 m; el de la esquina abierta no se dibuja) ----
  {
    const st = S["Cenefas y zinguería"];
    put("roof", st, bar([XG, -0.4, ZC + 0.06], [XG, CY - 0.1, ZC + 0.06], 1.18, 0.08, [1, 0, 0], { tone: "mid" }) + bar([XG, CY + 0.1, ZC + 0.06], [XG, YM + 0.4, ZC + 0.06], 1.18, 0.08, [1, 0, 0], { tone: "mid" }), { x: 36, key: 2e5 });
    const cen = { tone: "hi", crease: "lo" };
    put(capaMuro("D"), st, bar([CX, YM + 0.12, zr(CX)], [XG, YM + 0.12, ZC], 0.5, 0.15, [0, 1, 0], cen) + bar([XG, YM + 0.12, ZC], [XM + 0.35, YM + 0.12, ZE], 0.5, 0.15, [0, 1, 0], cen), { x: 50, key: ve.D ? 3e4 + 1 : KB - 39 });
    if (ve.F) put("front", st, bar([-0.35, -0.12, ZE], [XG, -0.12, ZC], 0.5, 0.15, [0, 1, 0], cen) + bar([XG, -0.12, ZC], [XM + 0.35, -0.12, ZE], 0.5, 0.15, [0, 1, 0], cen), { x: 36, key: 3e4 + 3 });
    for (const [x, y, ms] of [[-0.27, -0.27, ["O", "F"]], [XM + 0.12, -0.27, ["E", "F"]], [XM + 0.12, YM + 0.12, ["E", "D"]]]) { const fr = ms.some((m) => ve[m]);
      put(fr ? "front" : "back", st, box(x, y, 0.15, 0.15, 0.3, ZE - 0.62, cen), { x, key: fr ? 3e4 - 5 : KB - 37 }); }
  }
  // ---- 16 Canaletas y bajadas pluviales (INS-002 y INS-003 r02): canaleta C2 de 450 × 300 mm en A y M, con 6 bajadas CPVC Ø160 por lado
  // en los ejes 1, 3, 5, 7, 9 y 11; canaleta C1 contra el muro, bajo el alero, con bajadas CPVC Ø110 en G, I y K que llegan al albañal ----
  {
    const st = S["Canaletas y bajadas"], cg = { tone: "mid", crease: "lo" };
    put(capaMuro("O"), st, bar([-0.35, -0.35, ZE - 0.15], [-0.35, CY, ZE - 0.15], 0.45, 0.3, [1, 0, 0], cg), { x: 0, key: ve.O ? 3e4 : KB - 38 });
    put(capaMuro("E"), st, bar([XM + 0.35, -0.35, ZE - 0.15], [XM + 0.35, YM + 0.35, ZE - 0.15], 0.45, 0.3, [1, 0, 0], cg), { x: 70, key: ve.E ? 3e4 + 2 : KB - 40 });
    for (const [m, x] of [["O", -0.35], ["E", XM + 0.35]]) for (const y of [0.4, 12, 24, 36, 48, YM - 0.4]) { if (m === "O" && y > CY) continue;    // en A, la esquina abierta no tiene muro
      put(capaMuro(m), st, cyl(x, y, 0.08, -0.05, ZE - 0.25, { tone: "hi" }, 10), { x, key: ve[m] ? 2.9e4 + y * 0.01 : KB - 80 }); }
    put(ve.D ? "canopy" : "tras", st, bar([29.4, YM + 0.36, 5.05], [64.8, YM + 0.36, 5.05], 0.23, 0.34, [0, 1, 0], cg), { x: 50, key: 999 });
    for (const x of [XG, 47.48, 59.28]) put(ve.D ? "front" : "tras", st, cyl(x, YM + 0.36, 0.055, -1.2, 6.08, { tone: "hi" }, 10), { x, key: ve.D ? 2.9e4 + x * 0.01 : kd(x, YM, 2) });
  }
  // ---- 16–17 Piso industrial y endurecedor con juntas (se ve en la esquina abierta y en los vanos) ----
  {
    const sp = S["Piso industrial"], se = S["Endurecedor y juntas"];
    for (let j = 0; j < 12; j++) { const a = AXX[j], b = AXX[j + 1];
      put("slab", sp, box(a + 0.02, 0.05, b - a - 0.04, YM - 0.1, -0.15, 0.15, { tone: "mid", crease: "none" }), { x: a, key: j });
      const jt = [[[a + 0.04, 0.1, 0.01], [a + 0.04, YM - 0.1, 0.01]], ...ROWS.slice(1, -1).map((y) => [[a + 0.04, y, 0.01], [b - 0.04, y, 0.01]])];
      put("slab", se, box(a + 0.04, 0.08, b - a - 0.08, YM - 0.16, 0, 0.005, { tone: "hi", crease: "none" }) + lines(jt, { tone: "lo" }), { x: a, key: 100 + j }); }
  }
  // ---- 18 Docks: playa de docks a −1,20 m y marcas de los 3 docks futuros ----
  {
    const st = S["Docks de carga"];
    put("ground", st, plano(rect(35.6, 60.2, 72.3, 70.8), -1.2, { clase: "g2", borde: "lo" }) + cara([[35.6, 70.8, -1.2], [72.3, 70.8, -1.2], [72.3, 76, Z0 + 0.04], [35.6, 76, Z0 + 0.04]], { tono: "top", clase: "g2" })
      + lines([40, 46, 52, 58, 64, 70].map((x) => [[x, x > 64.6 ? 61.3 : 60.25, -1.19], [x, 70.75, -1.19]]), { tone: "faint" }), { x: 50, key: 60 });
    put(capaMuro("D"), st, grupo("prox", FUT.map((x) => cara([[x - 1.25, YM + 0.15, 0], [x + 1.25, YM + 0.15, 0], [x + 1.25, YM + 0.15, 3.0], [x - 1.25, YM + 0.15, 3.0]], { tono: "top", borde: "mid" })).join("")), { x: 44, key: ve.D ? kd(44, YM, 2) + 5 : KB - 64, g: "docks" });
    // defensas de dock
    put(ve.D ? "front" : "tras", st, DOCKS.map((x) => box(x - 1.6, 60.21, 0.25, 0.22, -0.9, 0.7, osc) + box(x + 1.35, 60.21, 0.25, 0.22, -0.9, 0.7, osc)).join(""), { x: 60, key: kd(60, 60.3, 0) + 3e3 });
  }
  // ---- 19 Puertas seccionales con sello de dock ----
  {
    const st = S["Puertas de dock"];
    DOCKS.forEach((x, i) => { const y = YM + 0.13, sl = [];
      for (let z = 0.5; z < 3.0; z += 0.5) sl.push([[x - 1.24, y + 0.07, z], [x + 1.24, y + 0.07, z]]);
      const hoja = box(x - 1.25, y, 2.5, 0.06, 0, 3.0, { tone: "hi", crease: "lo" }), sello = box(x - 1.55, y, 0.3, 0.3, 0, 3.0, osc) + box(x + 1.25, y, 0.3, 0.3, 0, 3.0, osc) + box(x - 1.55, y, 3.1, 0.3, 3.0, 0.4, osc);
      put(ve.D ? "front" : "tras", st, ve.D ? hoja + lines(sl, { tone: "lo" }) + sello : sello + hoja, { x, key: kd(x, YM, 2) + 4, t0: tAt(st, x) + i * 0.3 }); });
  }
  // ---- 21 Portones corredizos (EEM-003 r1 y ARQ-003 r3): vano de 5,00 × 4,50 m, dos hojas de 2,60 m de panel de 50 mm del lado de afuera,
  // colgadas de un riel de 10,40 m, y dos postes defensa de caño de 1,20 m afuera (los de adentro no se dibujan) ----
  {
    const st = S["Portones corredizos"], pm = { tone: "mid", crease: "lo" };
    // frente (y = 60,25), entre F y G
    { const y = YM + 0.25, jt = [];
      for (const q of [-2.6, -1.56, -0.52, 0, 0.52, 1.56, 2.6]) jt.push([[XPORT + q, y + 0.07, 0.03], [XPORT + q, y + 0.07, 4.47]]);
      const hoja = box(XPORT - 2.6, y, 5.2, 0.06, 0, 4.5, pm), riel = box(XPORT - 5.2, y - 0.05, 10.4, 0.16, 4.55, 0.14, { tone: "lo" });
      const postes = cyl(XPORT - 2.85, YM + 0.85, 0.085, -0.05, 1.25, { tone: "hi" }, 10) + cyl(XPORT + 2.85, YM + 0.85, 0.085, -0.05, 1.25, { tone: "hi" }, 10);
      put(ve.D ? "front" : "tras", st, ve.D ? hoja + lines(jt, { tone: "lo" }) + riel + postes : postes + riel + hoja, { x: XPORT, key: kd(XPORT, YM, 2) + 4 }); }
    // lateral oeste (x = −0,25), entre los ejes 2 y 3
    { const x = -0.31, jt = [];
      for (const q of [-2.6, -1.56, -0.52, 0, 0.52, 1.56, 2.6]) jt.push([[x - 0.01, YPORT + q, 0.03], [x - 0.01, YPORT + q, 4.47]]);
      const hoja = box(x, YPORT - 2.6, 0.06, 5.2, 0, 4.5, pm), riel = box(x - 0.05, YPORT - 5.2, 0.16, 10.4, 4.55, 0.14, { tone: "lo" });
      const postes = cyl(-0.95, YPORT - 2.85, 0.085, -0.05, 1.25, { tone: "hi" }, 10) + cyl(-0.95, YPORT + 2.85, 0.085, -0.05, 1.25, { tone: "hi" }, 10);
      put(ve.O ? "front" : "tras", st, ve.O ? hoja + lines(jt, { tone: "lo" }) + riel + postes : postes + riel + hoja, { x: 0, key: kd(x, YPORT, 2) + 4 }); }
    // rampa del portón del frente hasta la playa (−0,05 a −0,60)
    put("ground", st, cara([[XPORT - 2.7, 61.35, -0.05], [XPORT + 2.7, 61.35, -0.05], [XPORT + 2.7, 66, Z0 + 0.04], [XPORT - 2.7, 66, Z0 + 0.04]], { tono: "top", clase: "g1" }), { x: XPORT, key: 70 });
  }
  // ---- 21 Alero: chapas T-101 de 4,00 m a +5,25, con tensores al muro ----
  {
    const st = S["Alero"], xa = 29.4, xb = 65.5, za = 5.25, rib = [];
    for (let x = xa + 1; x < xb - 0.1; x += 1) rib.push([[x, YM + 0.2, za + 0.07], [x, YM + 4.2, za + 0.07]]);
    const ten = []; for (let x = xa + 2.4; x < xb; x += 6.0) ten.push(bar([x, YM + 0.2, za + 1.5], [x, YM + 4.0, za + 0.12], 0.06, 0.06, [1, 0, 0], { tone: "mid" }));
    // cenefa frontal (plegado 4a, 478 mm) y laterales (4b, 2 × 3,90 m), EEM-004
    { const losa = box(xa, YM + 0.18, xb - xa, 4.05, za - 0.05, 0.1, { tone: "mid", crease: "lo" }) + lines(rib, { tone: "faint" }), borde = box(xa - 0.05, YM + 4.1, xb - xa + 0.1, 0.18, za - 0.4, 0.48, { tone: "lo", className: "dk" });
      const lat = (x) => box(x - 0.05, YM + 0.2, 0.1, 3.9, za - 0.4, 0.48, { tone: "lo", className: "dk" }), [lc, ll] = ve.E ? [lat(xa), lat(xb)] : [lat(xb), lat(xa)];
      put(ve.D ? "canopy" : "tras", st, (ve.D ? lc + losa + borde + ll : lc + borde + losa + ll) + ten.join(""), { x: 50, key: 1000 }); }
  }
  // ---- 23 Salidas de emergencia: 3 puertas de 0,96 m (ARQ-003 r3, EEM-005 y memoria de incendio GPHB-ZLT-MT-001): fondo junto a A y M y frente junto a M ----
  {
    const st = S["Salidas de emergencia"];
    put(ve.D ? "front" : "tras", st, box(69.6, YM + 0.13, 1.0, 0.06, 0, 2.1, osc), { x: 70, key: kd(70, YM, 2) + 4 });
    if (!ve.F) put("back", st, box(69.6, -0.2, 1.0, 0.06, 0, 2.1, osc) + box(1.0, -0.2, 1.0, 0.06, 0, 2.1, osc), { x: 36, key: KB - 65 });
    else for (const x of [69.6, 1.0]) put("front", st, box(x, -0.2, 1.0, 0.06, 0, 2.1, osc), { x: 36, key: kd(x + 0.5, -0.2, 2) + 4 });
  }
  // ---- 23–24 Oficinas: 24,69 × 10,20 m en la esquina A-11, tabiques de 3,00 m (sin cielorraso, para ver adentro) ----
  {
    const sa = S["Oficinas · tabiques"], sb = S["Oficinas · terminaciones"], H = 3.0, y0 = 49.8, x1 = 24.69;
    put("slab", sa, box(0.1, y0, x1 - 0.1, YM - 0.3 - y0, 0.005, 0.03, { tone: "hi", className: "g1", crease: "none" }) + lines(Array.from({ length: 16 }, (_, i) => [[0.15 + (i + 1) * 1.5, y0 + 0.05, 0.04], [0.15 + (i + 1) * 1.5, YM - 0.35, 0.04]]), { tone: "faint" }), { x: 10, key: 200, g: "oficinas" });
    const M = (x, y, w, d, h = H, st = { tone: "hi", crease: "lo" }) => box(x, y, w, d, 0.03, h, st);
    const tab = [
      [0.1, y0, x1 - 0.1, 0.1], [x1 - 0.1, y0, 0.1, YM - 0.3 - y0], [13.6, y0, 0.1, 5.4], [17.0, y0, 0.1, 10.0], [13.6, y0 + 5.4, 0.1, 4.6],
      [0.1, 55.2, 13.6, 0.1], [17.0, 57.0, x1 - 17, 0.1], [19.8, 57.0, 0.1, 2.7], [1.7, 55.2, 0.1, 4.5], [7.7, 55.2, 0.1, 4.5], [3.8, 55.2, 0.1, 1.9],
    ].sort((a, b) => kd(a[0] + a[2] / 2, a[1] + a[3] / 2) - kd(b[0] + b[2] / 2, b[1] + b[3] / 2));
    tab.forEach(([x, y, w, d], i) => put("mid", sa, M(x, y, w, d), { x: 10, key: kd(x + w / 2, y + d / 2, 1.5) + 0.3, t0: tAt(sa) + i * 0.12 }));
    // comedor: mesas; administración: puestos; reuniones: mesa; sanitarios: cabinas; data center: rack
    const mesa = (x, y, w, d) => box(x, y, w, d, 0.75, 0.05, { tone: "hi", crease: "lo" }) + [[x + 0.1, y + 0.1], [x + w - 0.2, y + 0.1], [x + 0.1, y + d - 0.2], [x + w - 0.2, y + d - 0.2]].map(([a, b]) => box(a, b, 0.1, 0.1, 0.03, 0.72, { tone: "mid", crease: "none" })).join("");
    const muebles = [];
    for (const [x, y] of [[2.0, 51.0], [5.6, 51.0], [9.2, 51.0], [2.0, 53.0], [5.6, 53.0], [9.2, 53.0]]) muebles.push([x, y, mesa(x, y, 2.4, 0.9)]);
    for (const [x, y] of [[18.0, 51.0], [21.2, 51.0], [18.0, 54.2], [21.2, 54.2]]) muebles.push([x, y, mesa(x, y, 2.4, 0.8) + box(x + 0.9, y + 0.15, 0.6, 0.05, 0.8, 0.4, { tone: "lo", className: "dk", crease: "none" })]);
    muebles.push([20.8, 57.8, mesa(20.8, 57.8, 3.0, 1.1)]);
    muebles.push([17.4, 57.5, orden([[[17.8, 58, 1], box(17.4, 57.5, 0.8, 1.0, 0.03, 2.0, { tone: "lo", className: "dk", crease: "lo" })], [[19.0, 58, 1], box(18.6, 57.5, 0.8, 1.0, 0.03, 2.0, { tone: "lo", className: "dk", crease: "lo" })]])]);
    for (let c = 0; c < 4; c++) muebles.push([2.2 + c * 1.3, 58.2, orden([[[2.2 + c * 1.3, 58.8, 1], box(2.2 + c * 1.3, 58.0, 0.05, 1.6, 0.15, 1.8, { tone: "mid", className: "g2", crease: "none" })], [[2.85 + c * 1.3, 59.2, 0.2], cyl(2.85 + c * 1.3, 59.2, 0.22, 0.03, 0.42, { tone: "hi" }, 12)]])]);
    for (let c = 0; c < 4; c++) muebles.push([8.2 + c * 1.3, 58.2, orden([[[8.2 + c * 1.3, 58.8, 1], box(8.2 + c * 1.3, 58.0, 0.05, 1.6, 0.15, 1.8, { tone: "mid", className: "g2", crease: "none" })], [[8.85 + c * 1.3, 59.2, 0.2], cyl(8.85 + c * 1.3, 59.2, 0.22, 0.03, 0.42, { tone: "hi" }, 12)]])]);
    muebles.push([4.2, 55.6, box(4.2, 55.5, 3.3, 0.6, 0.03, 0.9, { tone: "hi", crease: "lo" }) + box(4.2, 55.5, 3.3, 0.6, 0.93, 0.04, { tone: "lo", className: "g3", crease: "none" })]);
    muebles.sort((a, b) => kd(a[0], a[1]) - kd(b[0], b[1])).forEach(([x, y, svg], i) => put("mid", sb, svg, { x: 10, key: kd(x, y, 0.8) + 0.5, t0: tAt(sb) + i * 0.08 }));
  }
  // ---- redes: lo enterrado se dibuja como una cinta cerrada sobre el piso o la playa (franja), así ninguna traza deja extremos sueltos;
  // las cañerías aéreas largas van por tramos de hasta 6 m, cada uno con su clave, para que se ordenen bien en las cuatro vistas ----
  const franja = (pol, a, z, est = { clase: "dk", borde: "lo" }) => { let o = "";
    for (let i = 0; i < pol.length - 1; i++) { const [x0, y0] = pol[i], [x1, y1] = pol[i + 1], L = Math.hypot(x1 - x0, y1 - y0), ux = ((x1 - x0) / L) * a / 2, uy = ((y1 - y0) / L) * a / 2;
      o += plano([[x0 - ux - uy, y0 - uy + ux], [x1 + ux - uy, y1 + uy + ux], [x1 + ux + uy, y1 + uy - ux], [x0 - ux + uy, y0 - uy - ux]], z, est); }
    return o; };
  const tramos = (capa, st, a, b, estilo) => { const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) / 6));
    for (let i = 0; i < n; i++) { const p = a.map((v, j) => v + ((b[j] - v) * i) / n), q = a.map((v, j) => v + ((b[j] - v) * (i + 1)) / n);
      put(capa, st, lines([[p, q]], estilo), { x: (p[0] + q[0]) / 2, key: kd((p[0] + q[0]) / 2, (p[1] + q[1]) / 2, (p[2] + q[2]) / 2) }); } };
  // ---- 26 Desagües y agua ----
  {
    const st = S["Desagües y agua"], zt = Z0 + 0.07, agua = { clase: "g1", borde: "lo" };
    // cloaca (INS-001): colectora PP Ø110 al 1 % a 1,90 m del frente de oficinas, con 4 cámaras; biodigestor de 600 l y lecho filtrante
    // de 3 caños ranurados PP Ø110 en zanjas de 0,60 m
    put("ground", st, franja([[24.06, 61.9], [2.35, 61.9], [2.35, 64.0]], 0.22, zt) + franja([[2.35, 64.8], [2.35, 73.47], [4.4, 73.47], [4.4, 65.86], [6.4, 65.86], [6.4, 73.47]], 0.6, zt, { clase: "g3", borde: "lo" }), { x: 10, key: 40 });
    put("ground", st, [2.35, 8.04, 13.08, 24.06].map((x) => box(x - 0.3, 61.6, 0.6, 0.6, Z0 + 0.03, 0.08, { tone: "mid", crease: "lo" })).join("") + cyl(2.35, 64.4, 0.45, Z0 + 0.03, 0.1, { tone: "hi", crease: "lo" }, 20), { x: 10, key: 41 });
    // pluvial (INS-003 r02): albañal de 0,40 m al pie del tabique de docks, de G a 28,70 m, con 14 rejillas, y 2 caños PVC Ø160 enterrados
    // hacia el este (la salida, a −1,60, queda fuera del lote dibujado); cuneta junto a la platea de los tanques
    const rej = []; for (let i = 1; i < 14; i++) { const x = 35.6 + i * 2.05; rej.push([[x, 60.23, -1.17], [x, 60.57, -1.17]]); }
    put("ground", st, plano(rect(35.6, 60.2, 64.3, 60.6), -1.18, { clase: "dk", borde: "lo" }) + lines(rej, { tone: "faint" }), { x: 50, key: 61 });
    put("ground", st, franja([[64.3, 60.9], [72.3, 60.9]], 0.35, -1.18) + franja([[72.3, 60.9], [82.2, 60.9]], 0.35, zt) + franja([[71.2, 73.3], [71.2, 89.4]], 0.3, zt), { x: 70, key: 62 });
    // agua (INS-005 r01): pozo de bombeo y cisterna enterrada de 1.000 l junto a la sala de bombas; la bomba elevadora sube por un caño PE Ø32
    // enterrado hasta la esquina M-11 y aéreo por el frente hasta el tanque de reserva de 1.000 l sobre los sanitarios
    put("ground", st, franja([[81.4, 74.5], [75.54, 74.5]], 0.15, zt, agua) + franja([[74.6, 73.81], [74.6, 61.6], [71.7, 61.6]], 0.15, zt, agua) + cyl(78.0, 74.5, 0.7, Z0 + 0.03, 0.06, { tone: "mid", crease: "lo" }, 20), { x: 70, key: 46 });
    put(capaExt(["E", "D"]), st, cyl(81.4, 74.5, 0.35, Z0, 0.5, { tone: "mid", crease: "lo" }, 14), { x: 70, key: kd(81.4, 74.5, 0.3) });
    const ZA = 4.6, ca = { tone: "lo" };
    tramos("mid", st, [70.6, 59.45, 0.03], [70.6, 59.45, ZA], ca); tramos("mid", st, [70.6, 59.45, ZA], [1.3, 59.45, ZA], ca); tramos("mid", st, [1.3, 59.45, ZA], [1.3, 55.25, ZA], ca);
    put("mid", st, cyl(1.3, 55.25, 0.55, 3.03, 1.1, { tone: "hi", crease: "lo" }, 18) + lines([[[1.3, 55.25, ZA], [1.3, 55.25, 4.13]]], ca), { x: 1, key: kd(6.9, 55.25, 3.0) + 1 });
  }
  // ---- 27 Eléctrica e iluminación ----
  {
    const st = S["Eléctrica e iluminación"], zt = Z0 + 0.07;
    // acometida (planos eléctricos 16 y 17, memoria Rev 05): pilar T3 en la esquina del ingreso y doble caño PVC Ø110 enterrado por el cerco
    // del frente y el lateral este hasta la platea de la sala de bombas, donde está el tablero general
    put("ground", st, franja([[-16.3, 119.2], [76.3, 119.2], [76.3, 89.4]], 0.4, zt, { clase: "g3", borde: "lo" }), { x: 30, key: 43 });
    put(capaExt(["O", "D"]), st, box(-16.9, 118.9, 0.6, 0.6, Z0, 1.8, { tone: "mid", crease: "lo" }), { x: 0, key: kd(-16.6, 119.2, 0.9) });
    // iluminación interior (plano eléctrico 17): 77 campanas LED de 150 W en 8 filas, a 0,28 m de los ejes B a L (sin F); la fila 8 solo desde E.
    // Cada fila es un circuito de Sintenax 3 × 4 mm² que llega a la bandeja de 300 mm del muro M; la bandeja baja al tablero en la esquina M-11
    const ZL = 6.45, XB = 70.25, XL = [6.08, 11.88, 17.68, 23.68, 35.58, 41.48, 47.48, 53.48, 59.28, 65.08].map((x) => x - 0.28);
    const lum = (x, y) => Sd(G.solidOf([[0, 0.05], [0.12, 0.2], [0.3, 0.36], [0.34, 0.01]], G.frameAlong([x, y, ZL], [0, 0, -1]), P), { tone: "hi", lit: true });
    for (const y of [4.3, 10.3, 16.3, 22.3, 28.3, 34.3, 40.3, 52.3]) { const xs = XL.filter((x) => y < 50 || x > 23);
      xs.forEach((x, i) => { const xn = i + 1 < xs.length ? xs[i + 1] : XB;
        put("mid", st, lum(x, y), { x, key: kd(x, y, ZL - 0.2) });
        put("mid", st, lines([[[x, y, ZL], [xn, y, ZL]]], { tone: "faint" }), { x, key: kd((x + xn) / 2, y, ZL) }); }); }
    for (let i = 0; i < 9; i++) { const y0 = 3.3 + i * 6, y1 = Math.min(y0 + 6, 57.2);
      put("mid", st, box(XB, y0, 0.3, y1 - y0, ZL - 0.07, 0.1, { tone: "lo", crease: "none" }), { x: 70, key: kd(XB + 0.15, (y0 + y1) / 2, ZL) }); }
    put("mid", st, lines([[[70.4, 57.1, ZL - 0.07], [70.4, 57.1, 2.0]]], { tone: "lo" }) + box(70.3, 56.6, 0.3, 1.0, 1.2, 0.8, { tone: "lo", className: "dk", crease: "lo" }), { x: 70, key: kd(70.45, 57.1, 1.8) });
    // alumbrado exterior (plano eléctrico 18): columnas de 7,30 m (6,50 m libres) con pescante de 2,00 m, cada 20 m, al borde del
    // estacionamiento y junto al cerco del frente. Las del lateral este caen fuera del lote dibujado y no se dibujan
    const poste = (x, y, dx, dy) => { const t = [x + dx * 2, y + dy * 2];
      return [[[x, y, 3.6], cyl(x, y, 0.07, Z0, 7.3, { tone: "mid" }, 10)], [[(x + t[0]) / 2, (y + t[1]) / 2, 7.2], bar([x, y, Z0 + 7.15], [t[0], t[1], Z0 + 7.3], 0.07, 0.07, [0, 0, 1], { tone: "mid" })],
        [[t[0], t[1], 7.1], box(t[0] - 0.3, t[1] - 0.18, 0.6, 0.36, Z0 + 7.12, 0.12, { tone: "hi", crease: "lo" })]].sort((a, b) => depth(a[0]) - depth(b[0])).map((it) => it[1]).join(""); };
    for (const y of [-4.2, 16.2, 36.7, 57.2, 77.6, 98.1]) put(capaExt(y < 0 ? ["O", "F"] : y > YM ? ["O", "D"] : ["O"]), st, poste(-11.5, y, 1, 0), { x: 0, key: kd(-11.5, y, 3) });
    for (const x of [4.4, 20.3, 36.4, 52.4, 68.6]) put(capaExt(["D"]), st, poste(x, 118.6, 0, -1), { x, key: kd(x, 118.6, 3) });
  }
  // ---- 28 Reserva de incendio y sala de bombas (ARQ-008 r1, ARQ-003 r3, planos de tanques rev2): platea de la sala y del futuro grupo
  // electrógeno (20 cm), platea de tanques de 10,40 × 9,80 m (40 cm), sala de 3,99 × 5,19 m y 3,20 m de alto, y 4 tanques de 75 m³ ----
  {
    const st = S["Reserva y sala de bombas"], LE = capaExt(["E", "D"]), XS = 71.55, YS = 73.31, pl = { tone: "lo", crease: "lo" };
    put(LE, st, box(XS, YS, 4.5, 6.29, Z0, 0.2, pl) + box(XS + 4.5, YS + 3.29, 5.9, 3.0, Z0, 0.2, pl), { x: 70, key: kd(XS + 2.25, YS + 3.15, 0.1) - 3 });
    put(LE, st, box(XS, YS + 6.29, 10.4, 9.8, Z0, 0.4, pl), { x: 70, key: kd(XS + 5.2, YS + 11.2, 0.2) - 3 });
    put(LE, st, box(XS, 73.81, 3.99, 5.19, Z0 + 0.2, 3.2, { tone: "hi", crease: "lo" }) + plano(rect(XS + 0.19, 74.0, XS + 3.8, 78.81), Z0 + 3.41, { tono: 2, borde: "lo" }) + si(ve.E, box(XS + 3.99, 75.0, 0.06, 1.2, Z0 + 0.2, 2.2, osc)), { x: 70, key: kd(XS + 2, 76.4, 1.8) });
    [[74.15, 82.2], [79.35, 82.2], [74.15, 86.8], [79.35, 86.8]].sort((a, b) => kd(...a) - kd(...b)).forEach(([cx, cy], i) =>
      put(LE, st, cyl(cx, cy, 1.75, Z0 + 0.4, 7.8, { tone: "hi", crease: "lo" }, 32) + cyl(cx, cy, 0.3, Z0 + 8.2, 0.1, { tone: "mid" }, 14) + cyl(cx + 1.0, cy, 0.05, Z0 + 8.2, 0.6, { tone: "mid" }, 8), { x: 70, key: kd(cx, cy, 4) + i * 0.01, t0: tAt(st) + 0.4 + i * 0.3 }));
  }
  // ---- 29 Hidrantes y rociadores (planos de Hidrobombas v4r1 y memoria GPHB-ZLT-MT-001) ----
  {
    const st = S["Hidrantes y rociadores"], zt = Z0 + 0.07, ZH = 5.5, cano = { tone: "mid" }, gab = { tone: "lo", className: "dk", crease: "lo" };
    const cano_ = (a, b) => tramos("mid", st, a, b, cano);
    // cañería enterrada de 6" a −1 m: de la sala a la esquina M-11 y de la sala a la toma de impulsión doble sobre el cerco del frente
    put("ground", st, franja([[73.0, 73.81], [73.0, 61.0], [71.5, 61.0]], 0.35, zt) + franja([[77.6, 89.4], [77.6, 119.0]], 0.3, zt) + box(77.3, 118.9, 0.6, 0.6, Z0 + 0.03, 0.12, { tone: "mid", crease: "lo" }), { x: 70, key: 45 });
    // montante de hidrantes y estaciones de control y alarma ECA 1 y ECA 2 (4"), dentro de la esquina M-11
    for (const [y, z] of [[59.4, ZH], [59.1, 6.3], [58.8, 6.6]]) put("mid", st, lines([[[70.45, y, 0.03], [70.45, y, z]]], cano) + box(70.3, y - 0.14, 0.3, 0.28, 1.0, 0.45, { tone: "lo", crease: "lo" }), { x: 70, key: kd(70.45, y, 2) });
    // hidrantes: caño de 4" por el frente y de 2½" por D, J y hacia A, a +5,50 (altura sin dato); bajadas a gabinetes a 1,50 m
    const XD = 18.1, XJ = 53.0;
    cano_([70.45, 59.4, ZH], [11.75, 59.4, ZH]); cano_([XD, 59.4, ZH], [XD, 18.1, ZH]); cano_([XJ, 59.4, ZH], [XJ, 18.1, ZH]); cano_([XD, 32.0, ZH], [0.5, 32.0, ZH]);
    for (const [x, y] of [[XD, 42.1], [XD, 18.1], [XJ, 42.1], [XJ, 18.1], [0.5, 32.0]]) put("mid", st, lines([[[x, y, ZH], [x, y, 0.03]]], cano) + box(x - 0.32, y - 0.12, 0.64, 0.24, 1.1, 0.8, gab), { x, key: kd(x, y, 1.6) });
    for (const x of [11.75, XJ]) { put("mid", st, lines([[[x, 59.4, ZH], [x, 59.4, 1.5]], [[x, 59.4, 1.5], [x, YM + 0.2, 1.5]]], cano), { x, key: kd(x, 59.4, 2) });
      put(ve.D ? "front" : "tras", st, box(x - 0.32, YM + 0.2, 0.64, 0.24, 1.1, 0.8, gab), { x, key: ve.D ? 3e4 + 10 : kd(x, YM, 1.5) }); }
    // rociadores: 16 ramales de Ø1½" (cada 4 m desde 0,57 m del eje 1; los dos últimos a 2 y 4 m) con rociadores montantes K 11,2 cada 3 m;
    // colectores de 4" a los lados de G y compensadores de 3" junto a A y M. Se cuelgan 0,80 m bajo la chapa (altura sin dato).
    // En la esquina abierta no se dibujan, como las correas
    const zs = (x) => zr(x) - 0.8, X1 = 35.33, X2 = 35.83, XC = XM - 0.57, YR = [...Array.from({ length: 14 }, (_, i) => 0.57 + i * 4), 54.57, 58.57];
    cano_([70.45, 59.1, 6.3], [X1, 59.1, 6.3]); cano_([70.45, 58.8, 6.6], [X2, 58.8, 6.6]);
    put("mid", st, lines([[[X1, 59.1, 6.3], [X1, 59.1, zs(X1)]], [[X2, 58.8, 6.6], [X2, 58.8, zs(X2)]]], cano), { x: 36, key: kd(35.6, 59, 8) });
    put("purlin", st, lines([[[X1, 59.1, zs(X1)], [X1, 0.57, zs(X1)]], [[X2, 58.8, zs(X2)], [X2, 0.57, zs(X2)]], [[0.57, 0.57, zs(0.57)], [0.57, 40.57, zs(0.57)]], [[XC, 0.57, zs(XC)], [XC, 58.57, zs(XC)]]], cano), { x: 36, key: 100 });
    YR.forEach((y, k) => { const oeste = y > CY ? 24.57 : 0.57, xs = [];
      for (let x = 0.57; x < X1 - 0.5; x += 3) if (x > oeste - 0.01) xs.push(x);
      for (let x = XC; x > X2 + 0.5; x -= 3) xs.push(x);
      put("purlin", st, lines([[[oeste, y, zs(oeste)], [X1, y, zs(X1)]], [[X2, y, zs(X2)], [XC, y, zs(XC)]]], cano) + D_(xs.map((x) => at([x, y, zs(x) + 0.05])), { size: 0.5, tone: "hi" }), { x: 36, key: 101 + k * 0.01, t0: tAt(st, y * 1.2) }); });
  }
  // ---- 27 Playa de maniobras, acceso lateral y espacio verde ----
  {
    const st = S["Playa de maniobras"], zp = Z0 + 0.03;
    put("ground", st, plano(rect(-10.9, 6.0, -0.9, 12.0), zp, { clase: "g1", borde: "lo" }) + plano(rect(-10.9, 12.0, -4.1, 61.35), zp, { clase: "g1", borde: "lo" }), { x: 0, key: 10 });
    const jt = []; for (let y = 66.35; y < 119; y += 5) jt.push([[-10.85, y, zp + 0.01], [72.25, y, zp + 0.01]]);
    for (let x = -5.9; x < 72; x += 5) jt.push([[x, 61.4, zp + 0.01], [x, 119.75, zp + 0.01]]);
    put("ground", st, plano(rect(-10.9, 61.35, 72.3, 119.8), zp, { clase: "g1", borde: "lo" }) + lines(jt, { tone: "faint" }), { x: 30, key: 11 });
    // espacio verde y la isla del frente (curva aproximada del plano)
    const ISLA = [[0.9, 119.8], [0.9, 110], [2.5, 105.2], [6.5, 102.1], [12, 101.2], [41, 101.2], [50, 103.4], [58, 107.4], [63, 110.4], [65.5, 113.2], [65.5, 119.8]];
    put("ground", st, plano(rect(-4.1, 63.2, 30.0, 80.0), zp + 0.02, { tono: 2, borde: "lo" }) + plano(ISLA, zp + 0.02, { tono: 2, borde: "lo" }), { x: 30, key: 12 });
    put("ground", st, plano(rect(-10.8, 61.4, -4.2, 63.1), zp + 0.03, { tono: 3 }), { x: 0, key: 13 });
  }
  // ---- 28 Estacionamiento (15 módulos), garita y cerco ----
  {
    const st = S["Estacionamiento, garita y cerco"], zp = Z0 + 0.06;
    const marcas = []; for (let j = 0; j <= 15; j++) marcas.push([[-15.7, 41.0 + j * 2.5, zp + 0.01], [-10.9, 41.0 + j * 2.5, zp + 0.01]]);
    put("ground", st, plano(rect(-15.7, 41.0, -10.9, 78.5), zp, { clase: "g2", borde: "lo" }) + lines(marcas, { tone: "hi" }), { x: 0, key: 20 });
    { const casa = box(-14.2, 115.6, 3.0, 3.6, Z0, 2.8, { tone: "hi", crease: "lo" }), techo = box(-14.4, 115.4, 3.4, 4.0, Z0 + 2.8, 0.15, { tone: "mid", crease: "none" });
      const ab = (x) => box(x, 116.2, 0.06, 0.9, Z0, 2.05, osc) + box(x, 117.6, 0.06, 1.2, Z0 + 1.0, 1.0, vid);     // puerta y ventana, sobre la cara este
      put(capaExt(["O", "D"]), st, GQ === 0 ? casa + techo + ab(-11.26) : casa + si(ve.E, ab(-11.2)) + techo, { x: 0, key: kd(-12.7, 117.4, 1.5) }); }
    const postes = [], riel = [];
    for (let i = 0; i < 4; i++) { const a = LOTE[i], b = LOTE[(i + 1) % 4], n = Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 3);
      for (let j = 0; j < n; j++) { const p = [a[0] + ((b[0] - a[0]) * j) / n, a[1] + ((b[1] - a[1]) * j) / n], q = [a[0] + ((b[0] - a[0]) * (j + 1)) / n, a[1] + ((b[1] - a[1]) * (j + 1)) / n];
        if (i === 2 && p[0] < 1.5 && p[0] > -11.5) continue;                                 // ingreso y salida
        postes.push([[p[0], p[1], Z0 + 0.02], [p[0], p[1], Z0 + 2.0]], [[q[0], q[1], Z0 + 0.02], [q[0], q[1], Z0 + 2.0]]); riel.push([[p[0], p[1], Z0 + 2.0], [q[0], q[1], Z0 + 2.0]], [[p[0], p[1], Z0 + 1.0], [q[0], q[1], Z0 + 1.0]]); } }
    put("ground", st, lines(postes, { tone: "lo" }) + lines(riel, { tone: "lo" }), { x: 0, key: 30, frac: 0.2 });
  }
  // ---- 29 Operación: camiones en los docks, autos, pallets y autoelevador en la zona abierta ----
  {
    const st = S["Operación de cross-docking"];
    const rueda = (x, y, z, r = 0.5) => Sd(G.disc(0, 0.25, r, G.frameAlong([x, y, z + r], [1, 0, 0]), P), { tone: "lo" });
    const camion = (cx) => { const yb = 60.45, zb = -1.2, xl = ve.O ? cx - 1.26 : cx + 1.26, xw = ve.O ? cx - 1.3 : cx + 1.05;   // líneas y ruedas, del lado que se ve
      const caja = box(cx - 1.25, yb, 2.5, 13.6, zb + 1.25, 2.8, { tone: "hi", crease: "lo" }) + lines([3, 6, 9, 12].map((d) => [[xl, yb + d, zb + 1.3], [xl, yb + d, zb + 4.0]]), { tone: "faint" });
      const cab = box(cx - 1.25, yb + 14.0, 2.5, 2.6, zb + 0.6, 2.7, { tone: "mid", crease: "lo" }) + si(ve.D, box(cx - 1.1, yb + 16.58, 2.2, 0.05, zb + 1.9, 1.0, vid));
      let o = ve.D ? caja + cab : cab + caja;
      for (const yy of [yb + 9.6, yb + 10.8, yb + 12.0, yb + 15.6]) o += rueda(xw, yy, zb);
      return o; };
    DOCKS.forEach((cx, i) => put(ve.D ? "canopy" : "tras", st, camion(cx), { x: cx, key: -500 + (ve.O ? i : -i), t0: tAt(st) + 0.3 + i * 0.4 }));
    // pallets en la zona de consolidación (entre las oficinas y la cubierta)
    const pal = []; for (const y of [43.0, 45.2, 47.4]) for (const x of [2.5, 4.0, 5.5, 9.5, 11.0, 12.5]) if ((x * 7 + y * 3) % 5 > 0.8) pal.push([x, y]);
    pal.sort((a, b) => kd(...a) - kd(...b)).forEach(([x, y], i) => put("mid", st, box(x, y, 1.2, 1.0, 0.0, 0.15, { tone: "lo", className: "g3", crease: "none" }) + box(x + 0.05, y + 0.05, 1.1, 0.9, 0.15, 1.1, { tone: "hi", crease: "lo" }), { x, key: kd(x, y, 0.6), t0: tAt(st) + 0.5 + i * 0.05 }));
    { const x = 17.0, y = 44.5;
      put("mid", st, orden([[[x + 1.1, y + 0.55, 0.8], box(x, y, 2.2, 1.1, 0.25, 1.0, { tone: "mid", crease: "lo" }) + box(x + 0.4, y + 0.1, 1.0, 0.9, 1.25, 0.9, vid)], [[x - 0.05, y + 0.55, 1.3], box(x - 0.1, y + 0.05, 0.1, 1.0, 0.05, 2.6, { tone: "lo", className: "dk", crease: "none" })],
        [[x - 0.6, y + 0.3, 0.1], box(x - 1.1, y + 0.2, 1.0, 0.2, 0.08, 0.06, { tone: "lo" })], [[x - 0.6, y + 0.8, 0.1], box(x - 1.1, y + 0.7, 1.0, 0.2, 0.08, 0.06, { tone: "lo" })]]), { x, key: kd(x, y, 1), t0: tAt(st) + 1.4 }); }
    const auto = (x, y) => box(x - 2.2, y - 0.85, 4.4, 1.7, Z0 + 0.4, 0.7, { tone: "mid", className: "g3" }) + box(x - 1.0, y - 0.8, 2.0, 1.6, Z0 + 1.1, 0.6, { tone: "hi", className: "glass", crease: "lo" });
    [[-13.3, 47.3], [-13.3, 52.3], [-13.3, 62.3], [-13.3, 69.8]].forEach(([x, y], i) => put(capaExt(["O"]), st, auto(x, y), { x: 0, key: kd(x, y, 1), t0: tAt(st) + 0.6 + i * 0.2 }));
  }

  // ---- tramo de dock en corte, ampliado: vano K–L (u = x − 59,28), v = y − 60 (de VI adentro a VE afuera), z real ----
  {
    // El tramo se dibuja sobre el soporte: no gira con el predio.
    // Probado el 19/11 que gire (bitácora de ese día): alcanza con dibujarlo con la cámara del predio apoyada en el
    // punto del soporte —`const PC = { ...P, origin: k.iso([OX, OY, ZP], P0) }` y coordenadas relativas a ese punto,
    // el mismo recurso de detallesOrdenados—. La vista original sale idéntica, pero NO alcanza: el tramo se va de la
    // placa (gira alrededor de su apoyo, y OX/OY están elegidos para la cámara de frente), sus rótulos se quedan en el
    // soporte apuntando a donde ya no está, y a 90° la cara del corte queda de canto y no se lee. Hace falta reubicarlo
    // y rotularlo por vista, y decidir qué se muestra a 90°: es trabajo de figura, no un cambio de cámara.
    const { box, lines, bar, D_, at, sheet } = TS, cara = caraDe(TS.at);
    const VI = -3.6, VE = 4.6;
    // girado: el exterior del dock hacia −x y el corte (u = 0) hacia +y, para que la sección quede de frente
    const WX = (v) => OX + (VE - v) * s, WY = (u) => OY + (5.8 - u) * s, WZ = (z) => ZP + (z + 2.1) * s, W = (u, v, z) => [WX(v), WY(u), WZ(z)];
    const B = (u0, u1, v0, v1, z0, z1, st) => box(WX(v1), WY(u1), (v1 - v0) * s, (u1 - u0) * s, WZ(z0), (z1 - z0) * s, st);
    const BL = (pairs, st) => lines(pairs.map(([a, b]) => [W(...a), W(...b)]), st);
    const BB = (a, b, w, h, side, st = { tone: "mid" }) => bar(W(...a), W(...b), w * s, h * s, side, st);
    const BD = (pts, st) => D_(pts.map((p) => at(W(...p))), st);
    const zs = (u) => zr(59.28 + u);
    const det = (paso, key, svg, rubro, dt = 0) => put("top", S[paso], svg, { key: 100 + key, t0: tAt(S[paso]) + dt, g: "corte" });   // el tramo es una capa propia y no se explota
    const tierra = { tone: "lo", className: "g3", crease: "none" }, hormigon = { tone: "hi", className: "g1", crease: "lo" };
    const puntos = (u, v0, v1, z0, z1, n) => { const o = []; for (let i = 0; i < n; i++) o.push([u, v0 + ((i * 0.618034) % 1) * (v1 - v0), z0 + ((i * 0.381966 + 0.13) % 1) * (z1 - z0)]); return o; };
    // zapata 4 (EHA-006), la de los docks de G a L: base de 2,10 × 0,40 m a −1,90 (1,35 hacia afuera y 0,75 hacia adentro del eje) y
    // tabique de 0,25 m de −1,50 a ±0,00, con la cara exterior a 0,31 m del eje (aquí v = 0,20, alineada con el zócalo). En K y L, el fuste
    // de la base 5 (EHA-007): 0,60 m a lo largo del frente y 0,80 m de fondo (0,49 m hacia adentro del eje). Albañal de 0,40 × 0,30 m al pie.
    const EV = -0.11, FK = [[5.5, 5.8], [0, 0.3]];                                  // eje de la zapata en v; fustes de L y K (u)
    // suelo seleccionado alrededor de la zapata (cortado en u = 0)
    det("Relleno y compactación", 1, B(0, 5.8, VI, EV - 0.75, -2.1, -0.15, tierra) + B(0, 5.8, EV - 0.75, VE, -2.1, -1.9, tierra) + BD(puntos(-0.005, VI + 0.15, EV - 0.9, -2.0, -0.3, 40), { size: 0.45, tone: "mid" }), "terreno");
    det("Zapata de docks", 2, B(0, 5.8, EV - 0.75, EV + 1.35, -1.9, -1.5, hormigon) + BD([-0.7, -0.4, -0.1, 0.2, 0.5, 0.8, 1.1].map((v) => [-0.005, v, -1.82]).concat([-0.7, -0.1, 0.5, 1.1].map((v) => [-0.005, v, -1.58])), { size: 0.55, tone: "hi" }), "fundaciones");
    det("Zapata de docks", 3, B(5.5, 5.8, EV - 0.75, EV - 0.49, -1.5, -0.15, tierra) + B(0.3, 5.5, EV - 0.75, EV + 0.06, -1.5, -0.15, tierra) + B(0, 0.3, EV - 0.75, EV - 0.49, -1.5, -0.15, tierra) + BD(puntos(-0.005, EV - 0.72, EV - 0.52, -1.42, -0.2, 8), { size: 0.45, tone: "mid" }), "terreno", 0.2);
    // piso interior de 15 cm (H-30, malla Q188), entre el tabique y los fustes; se pinta antes que ellos porque los toca a la misma altura
    det("Piso industrial", 3.2, B(5.5, 5.8, VI, EV - 0.49, -0.15, 0, hormigon) + B(0.3, 5.5, VI, EV + 0.06, -0.15, 0, hormigon) + B(0, 0.3, VI, EV - 0.49, -0.15, 0, hormigon)
      + BD([-3.2, -2.4, -1.6, -0.8].map((v) => [-0.005, v, -0.08]), { size: 0.45, tone: "hi" }) + BB([0.45, -0.5, -0.07], [0.45, EV + 0.06, -0.07], 0.016, 0.016, [0, 1, 0], { tone: "hi" }), "piso");
    det("Zapata de docks", 3.5, FK.map(([a, b]) => B(a, b, EV - 0.49, EV + 0.06, -1.5, 0, hormigon)).join("") + BD([-1.3, -0.9, -0.5, -0.1].map((z) => [-0.005, EV - 0.43, z]), { size: 0.55, tone: "hi" }), "fundaciones", 0.6);
    det("Zapata de docks", 4, B(0, 5.8, EV + 0.06, EV + 0.31, -1.5, 0, hormigon) + BD([-1.3, -1.0, -0.7, -0.4, -0.1].flatMap((z) => [[-0.005, EV + 0.11, z], [-0.005, EV + 0.26, z]]), { size: 0.55, tone: "hi" }), "fundaciones", 0.6);
    det("Relleno y compactación", 4.6, B(0, 5.8, EV + 1.35, VE, -1.9, -1.5, tierra) + B(0, 5.8, EV + 0.71, VE, -1.5, -1.35, tierra) + BD(puntos(-0.005, EV + 1.4, VE - 0.1, -1.85, -1.55, 10), { size: 0.45, tone: "mid" }), "terreno", 0.3);
    // pavimento exterior de docks a −1,20, que arranca después del albañal
    det("Playa de maniobras", 5, B(0, 5.8, EV + 0.71, VE, -1.35, -1.2, hormigon) + BL([[[0, 3.4, -1.2], [5.8, 3.4, -1.2]]], { tone: "faint" }) + BD([1.8, 2.6, 3.4, 4.2].map((v) => [-0.005, v, -1.28]), { size: 0.45, tone: "hi" }), "exterior");
    det("Endurecedor y juntas", 6.5, B(5.5, 5.78, VI + 0.02, EV - 0.51, 0, 0.004, { tone: "hi", crease: "none" }) + B(0.3, 5.5, VI + 0.02, EV + 0.04, 0, 0.004, { tone: "hi", crease: "none" }) + B(0.02, 0.3, VI + 0.02, EV - 0.51, 0, 0.004, { tone: "hi", crease: "none" })
      + BL([[[2.9, VI + 0.05, 0.006], [2.9, EV + 0.02, 0.006]]], { tone: "lo" }), "piso");
    // zócalo de block de 40 cm sobre el borde (se interrumpe en la puerta)
    const zoc = (a, b) => B(a, b, 0.0, 0.2, -0.03, 0.38, { tone: "mid", crease: "lo" }) + BL([[[a, 0.21, 0.17], [b, 0.21, 0.17]]], { tone: "faint" });
    det("Zócalo de bloques", 7, zoc(0, 1.27) + zoc(4.37, 5.8), "cerramientos");
    // columnas de alma llena de los ejes K y L, con placa, y vigas del hastial y del pórtico siguiente (cortada)
    for (const [u0, u1] of [[0, 0.22], [5.58, 5.8]]) det("Columnas", 8 + u0 * 0.01, B(u0, u1, -0.42, -0.02, 0.03, zs(u0) - 0.33, { tone: "mid", crease: "lo" }) + B(Math.max(0, u0 - 0.04), Math.min(5.8, u1 + 0.04), -0.48, 0.04, 0, 0.03, { tone: "hi", crease: "none" }), "estructura", u0 ? 0.3 : 0);
    det("Vigas de los pórticos", 9, BB([0, -0.22, zs(0) - 0.58], [5.8, -0.22, zs(5.8) - 0.58], 0.2, 0.5, [1, 0, 0]), "estructura");
    // correas laterales PCG 160 por fuera de las columnas (cortadas en la puerta)
    det("Correas laterales", 10, ZG.filter((z) => z < zs(5.8) - 0.6).map((z) => (z > 3.6 ? BB([0, 0.08, z], [5.8, 0.08, z], 0.06, 0.16, [1, 0, 0], { tone: "lo" }) : BB([0, 0.08, z], [1.2, 0.08, z], 0.06, 0.16, [1, 0, 0], { tone: "lo" }) + BB([4.44, 0.08, z], [5.8, 0.08, z], 0.06, 0.16, [1, 0, 0], { tone: "lo" }))).join(""), "estructura");
    // correas de cubierta, lana de vidrio y chapa U45 (la chapa arranca 1 m adentro para ver la lana)
    det("Correas de cubierta", 11, XCO.filter((x) => x > 59.4 && x < 65.0).map((x) => x - 59.28).map((u) => BB([u, VI, zs(u) - 0.16], [u, 0.3, zs(u) - 0.16], 0.06, 0.16, [0, 1, 0], { tone: "mid" })).join(""), "estructura");
    det("Aislación de cubierta", 12, sheet(W(0, VI, zs(0) - 0.07), [0, -5.8 * s, (zs(5.8) - zs(0)) * s], [-(0.4 - VI) * s, 0, 0], 0.05 * s, { tone: "hi", className: "g1", crease: "lo" }), "cubierta");
    { const rib = []; for (let q = 0.25; q < 0.4 - VI; q += 0.5) rib.push([[1.0, VI + q, zs(1.0) + 0.05], [5.8, VI + q, zs(5.8) + 0.05]]);
      det("Chapa U45", 13, sheet(W(1.0, VI, zs(1.0)), [0, -4.8 * s, (zs(5.8) - zs(1.0)) * s], [-(0.4 - VI) * s, 0, 0], 0.04 * s, { tone: "hi", crease: "lo" }) + BL(rib, { tone: "faint" }), "cubierta"); }
    // panel de fachada con 50 mm de aislación (canto cortado en u = 0), recortado en la puerta
    { const v0 = 0.18, t = 0.08, top = (u) => zs(u) - 0.02;
      const pnl = (a, b, z0) => { const rib = []; for (let q = a + 0.25; q < b - 0.05; q += 0.5) rib.push([[q, v0 + t + 0.003, z0 + 0.02], [q, v0 + t + 0.003, top(q) - 0.02]]);
        return cara([W(a, v0 + t, z0), W(b, v0 + t, z0), W(b, v0 + t, top(b)), W(a, v0 + t, top(a))], { tono: "top" }) + BL(rib, { tone: "faint" }); };
      det("Paneles de fachada", 14, cara([W(0, v0, 0.38), W(0, v0 + t, 0.38), W(0, v0 + t, top(0)), W(0, v0, top(0))], { tono: 2, clase: "g1" }) + pnl(0, 1.27, 0.38) + pnl(4.37, 5.8, 0.38) + pnl(1.27, 4.37, 3.5), "cerramientos"); }
    // puerta seccional 2,50 × 3,00 con sello de dock
    { const u0 = 1.57, sl = []; for (let z = 0.5; z < 3.0; z += 0.5) sl.push([[u0, 0.3, z], [u0 + 2.5, 0.3, z]]);
      det("Puertas de dock", 15, B(u0, u0 + 2.5, 0.24, 0.3, 0, 3.0, { tone: "hi", crease: "lo" }) + BL(sl, { tone: "lo" }) + B(1.27, 1.57, 0.24, 0.6, 0, 3.0, osc) + B(4.07, 4.37, 0.24, 0.6, 0, 3.0, osc) + B(1.27, 4.37, 0.24, 0.6, 3.0, 3.5, osc), "docks"); }
    // defensas del dock sobre la cara de la zapata
    det("Docks de carga", 16, B(1.0, 1.25, EV + 0.31, EV + 0.53, -0.95, -0.25, osc) + B(4.47, 4.72, EV + 0.31, EV + 0.53, -0.95, -0.25, osc), "docks");
    // alero de 4 m a +5,25 con tensor y cenefa
    { const za = 5.25, rib = []; for (let q = 0.5; q < 5.8; q += 0.5) rib.push([[q, 0.3, za + 0.06], [q, 4.2, za + 0.06]]);
      det("Alero", 17, B(0, 5.8, 0.28, 4.26, za - 0.05, za + 0.05, { tone: "mid", crease: "lo" }) + BL(rib, { tone: "faint" }) + B(0, 5.8, 4.08, 4.26, za - 0.3, za + 0.08, osc)
        + BB([2.4, 0.3, za + 1.4], [2.4, 4.0, za + 0.12], 0.05, 0.05, [0, 1, 0], { tone: "mid" }) + BD([[2.4, 0.3, za + 1.4], [2.4, 4.0, za + 0.12]], { size: 0.7, tone: "hi" }), "docks"); }
  }

  // ---- uniones en detalle, ampliadas, sobre el soporte. Giran en el lugar con el predio (ver detallesOrdenados en comun.mjs) ----
  const detalle = detallesOrdenados({ P, P0, put, tAt, S });
  const chapa = { tone: "hi", crease: "lo" }, perfil = { tone: "mid", crease: "lo" };
  // ---- base de la columna de borde (eje A) con su fundación, ampliada 5 veces: zapata 1 y base 1 (EHA-002, planilla de doblado r01),
  // inserto 1 (INSE-002) y conjunto 702-C1. x: a lo ancho del pórtico (afuera = −x), y: a lo largo del muro, z: desde el piso (±0,00).
  // El hormigón se muestra en corte: se saca el cuarto que da a la cámara (en x desde el eje; en y desde 13 cm detrás del eje, para que
  // se vean las dos filas de varillas). Como cambia con la vista, las piezas se recortan contra ese cuarto: lo que está dentro (armadura,
  // inserto) solo se dibuja dentro; el hormigón y el grout, solo fuera. Así ninguna caja se cruza con otra.
  {
    const B = detalle(CBASE, 5, [0, 0, -1.2], "uniones"), ZA = "Zapatas", CO = "Columnas";
    const sx = VV[0] > 0 ? 1 : -1, sy = VV[1] > 0 ? 1 : -1, YC = -sy * 0.13;
    const xIn = (a, b) => (sx > 0 ? [Math.max(a, 0), b] : [a, Math.min(b, 0)]), xOut = (a, b) => (sx > 0 ? [a, Math.min(b, 0)] : [Math.max(a, 0), b]);
    const yIn = (a, b) => (sy > 0 ? [Math.max(a, YC), b] : [a, Math.min(b, YC)]), yOut = (a, b) => (sy > 0 ? [a, Math.min(b, YC)] : [Math.max(a, YC), b]);
    const vale = (bb) => bb[1] - bb[0] > 1e-4 && bb[3] - bb[2] > 1e-4;
    const dentro = (bb) => { const r = [...xIn(bb[0], bb[1]), ...yIn(bb[2], bb[3]), bb[4], bb[5]]; return vale(r) ? r : null; };
    const fuera = (bb) => [[...xOut(bb[0], bb[1]), bb[2], bb[3], bb[4], bb[5]], [...xIn(bb[0], bb[1]), ...yOut(bb[2], bb[3]), bb[4], bb[5]]].filter(vale);
    const hormigon = { tone: "hi", className: "g1", crease: "lo" }, grout = { tone: "lo", className: "g2", crease: "none" }, hierro = { tone: "lo", className: "dk", crease: "none" };
    const arm = (bb, o = {}) => { const r = dentro(bb); if (r) B.caja(ZA, r, hierro, o); };                    // armadura: solo en el cuarto sacado
    // hormigón (aparece después de la armadura y el inserto). Zapata 1: 2,45 m (1,45 afuera del eje), 0,40 m; borde exterior de 0,10 m
    // con chanfle hasta 0,35 m en 0,50 m; vereda a −0,05 / −0,03 y escalón a ±0,00 a 1,12 m del borde. Base 1: 1,20 × 1,20 × 0,80 m.
    const YZ = 0.8, ho = { dt: 1.2 };
    for (const [pol, xa, xb] of [[[[-1.45, -0.05], [-1.45, -0.15], [-0.95, -0.4], [-0.95, -0.04]], -1.45, -0.95], [[[-0.95, -0.4], [-0.33, -0.4], [-0.33, -0.03], [-0.95, -0.04]], -0.95, -0.33]]) {
      const [y0, y1] = sx < 0 ? yOut(-YZ, YZ) : [-YZ, YZ]; B.perfilY(ZA, pol, y0, y1, hormigon, ho); }
    for (const bb of fuera([-0.33, 1.0, -YZ, YZ, -0.4, 0])) B.caja(ZA, bb, hormigon, ho);
    for (const bb of fuera([-0.6, 0.6, -0.6, 0.6, -1.2, -0.4])) B.caja(ZA, bb, hormigon, ho);
    // armadura de la base 1: pos. 2, 14 U de Ø10 c/15 (110 de ancho y 95 de rama) cruzadas; pos. 3, 3 estribos cerrados de Ø8 de 110 × 110
    const P2 = [-0.45, -0.3, -0.15, 0, 0.15, 0.3, 0.45];
    for (const p of P2) {
      arm([-0.542, 0.542, p - 0.005, p + 0.005, -1.15, -1.14]); for (const s of [-1, 1]) arm([s * 0.537 - 0.005, s * 0.537 + 0.005, p - 0.005, p + 0.005, -1.14, -0.2]);
      arm([p - 0.005, p + 0.005, -0.542, 0.542, -1.14, -1.13]); for (const s of [-1, 1]) arm([p - 0.005, p + 0.005, s * 0.537 - 0.005, s * 0.537 + 0.005, -1.13, -0.2]); }
    for (const zl of [-0.95, -0.76, -0.54]) for (const s of [-1, 1]) {
      arm([-0.552, 0.552, s * 0.548 - 0.004, s * 0.548 + 0.004, zl - 0.004, zl + 0.004]); arm([s * 0.548 - 0.004, s * 0.548 + 0.004, -0.544, 0.544, zl - 0.004, zl + 0.004]); }
    // zapata 1: mallas Ø8 15 × 15 arriba (A) y abajo (B, en la parte de fondo plano) y refuerzo pos. 1, 5 Ø12 c/25 de 1,90 m con ganchos de 0,10 m
    const MY = [-0.64, -0.49, -0.34, -0.19, -0.04, 0.11, 0.26, 0.41, 0.56, 0.71], MX = Array.from({ length: 16 }, (_, i) => +(-1.34 + i * 0.15).toFixed(3));
    for (const [zm, x0] of [[-0.08, -1.4], [-0.33, -0.9]]) {
      for (const y of MY) arm([x0, 0.95, y - 0.004, y + 0.004, zm - 0.004, zm + 0.004]);
      for (const x of MX.filter((x) => x > x0)) arm([x - 0.004, x + 0.004, -0.75, 0.75, zm + 0.004, zm + 0.012]); }
    for (const y of [-0.52, -0.27, -0.02, 0.23, 0.48]) { arm([-0.93, 0.95, y - 0.006, y + 0.006, -0.318, -0.306]); for (const x of [-0.924, 0.944]) arm([x, x + 0.012, y - 0.006, y + 0.006, -0.306, -0.21]); }
    // inserto 1: 8 varillas roscadas de 1¼" (SAE 1045, 1.000 mm: 150 sobre la fundación y 850 adentro), estribos de sujeción Ø6
    // a 500 mm y 2 placas de anclaje de 250 × 250 × ¼" a 750 mm, con tuerca arriba y abajo
    const io = { dt: 0.5 };
    for (const x of [-0.345, -0.195, 0.195, 0.345]) for (const y of [-0.075, 0.075]) {
      if (x * sx > 0) {                                                                                            // en el cuarto sacado: la varilla entera
        for (const [a, b] of [[-0.85, -0.7842], [-0.7158, -0.5155], [-0.4845, 0.019]]) B.barra(ZA, [x, y], 0.0159, a, b, perfil, io);
        for (const z0 of [-0.7842, -0.7468, -0.5155]) B.hex(ZA, "z", [x, y], 0.0508, z0, 0.031, chapa, io);
      } else B.barra(ZA, [x, y], 0.0159, 0, 0.019, perfil, io);                                                     // el resto queda en el hormigón
      B.hex(ZA, "z", [x, y], 0.0508, 0.019, 0.031, chapa, io);                                                     // tuerca de nivelación, en los 50 mm bajo la placa
      B.barra(ZA, [x, y], 0.0159, 0.05, 0.0754, perfil, { dt: 0.5, t1: tAt(S[CO]) });                              // la varilla, hasta que llega la placa…
      B.barra(ZA, [x, y], 0.0159, 0.0754, 0.1064, perfil, { dt: 0.5, t1: tAt(S[CO]) + 0.6 });                      // …y hasta que llega la tuerca
      B.hex(CO, "z", [x, y], 0.0508, 0.0754, 0.031, chapa, { dt: 0.6 });                                           // tuerca de ajuste
      B.barra(ZA, [x, y], 0.0159, 0.1064, 0.15, perfil, io);                                                       // punta: 150 mm sobre la fundación
    }
    B.caja(ZA, [...xIn(sx > 0 ? 0.145 : -0.395, sx > 0 ? 0.395 : -0.145), -0.125, 0.125, -0.7532, -0.7468], chapa, io);   // placa de anclaje del lado sacado
    for (const s of [-1, 1]) { const r = dentro([-0.37, 0.37, s * 0.104 - 0.003, s * 0.104 + 0.003, -0.4845, -0.4785]); if (r) B.caja(ZA, r, hierro, io);   // estribos Ø6 a 500 mm
      const q = dentro([-0.16, 0.16, s * 0.097 - 0.003, s * 0.097 + 0.003, -0.7468, -0.7408]); if (q) B.caja(ZA, q, hierro, io); }                        // y entre las placas
    // grout de 50 mm bajo la placa base (EHA-002), partido alrededor de las varillas y sus tuercas; tampoco va en el cuarto sacado
    const GX = [-0.41, -0.375, -0.315, -0.225, -0.165, 0.165, 0.225, 0.315, 0.375, 0.41];
    for (let i = 0; i < GX.length - 1; i++) { const varilla = [1, 3, 5, 7].includes(i);
      for (const [y0, y1] of varilla ? [[-0.14, -0.1004], [-0.0496, 0.0496], [0.1004, 0.14]] : [[-0.14, 0.14]]) for (const bb of fuera([GX[i], GX[i + 1], y0, y1, 0, 0.05])) B.caja(CO, bb, grout, { dt: 0.8 }); }
    B.caja(CO, [-0.41, 0.41, -0.14, 0.14, 0.05, 0.0754], chapa);                                                   // placa base de 820 × 280 × 25,4
    B.caja(CO, [-0.273, -0.2651, -0.1205, 0.1205, 0.0754, 0.7], perfil, { dt: 0.2 });                              // alas de 241 × 7,9
    B.caja(CO, [0.2651, 0.273, -0.1205, 0.1205, 0.0754, 0.7], perfil, { dt: 0.2 });
    B.caja(CO, [-0.2651, 0.2651, -0.00225, 0.00225, 0.0754, 0.7], perfil, { dt: 0.2 });                            // alma de 530 × 4,5
    for (const s of [-1, 1]) B.perfilY(CO, [[s * 0.273, 0.0754], [s * 0.41, 0.0754], [s * 0.41, 0.1154], [s * 0.273, 0.2754]], -0.00475, 0.00475, perfil, { dt: 0.4 });   // cartelas de 9,5 × 137 × 200
    B.fin(300);
  }
  // ---- rodilla del pórtico (eje A), ampliada 7 veces: conjuntos 702-C1 y 702-V1, ejes 702-003 ----
  {
    const R = detalle(CROD, 7, [0.72, 0, 5.3], "uniones", [0.1046, 0.2857]), CO = "Columnas", VI = "Vigas de los pórticos", CC = "Correas de cubierta";
    const tc = (x) => 6.52 + 0.1046 * x;                                                                           // cabeza de la columna, en la pendiente del techo
    R.caja(CO, [-0.273, -0.2651, -0.1205, 0.1205, 5.3, tc(-0.269)], perfil);
    R.caja(CO, [0.2651, 0.273, -0.1205, 0.1205, 5.3, tc(0.269)], perfil);
    R.perfilY(CO, [[-0.2651, 5.3], [0.2651, 5.3], [0.2651, tc(0.2651)], [-0.2651, tc(-0.2651)]], -0.00225, 0.00225, perfil);
    // 6 rigidizadores de 12,7 × 113 × 530 (C1, cotas 5861 / 6073 / 6467 desde el pie de la columna, que está a +0,075: caras
    // inferiores a 5,936 y 6,148; centros 5,943 y 6,155 como en el IFC; el de arriba sigue la pendiente desde 6,494 en el ala exterior)
    for (const s of [-1, 1]) { const y0 = s > 0 ? 0.00225 : -0.11525, y1 = s > 0 ? 0.11525 : -0.00225, zr6 = (x) => 6.494 + 0.1046 * (x + 0.2651);
      for (const z of [5.943, 6.155]) R.caja(CO, [-0.2651, 0.2651, y0, y1, z - 0.00635, z + 0.00635], chapa, { dt: 0.3 });
      R.perfilY(CO, [[-0.2651, zr6(-0.2651) - 0.00635], [0.2651, zr6(0.2651) - 0.00635], [0.2651, zr6(0.2651) + 0.00635], [-0.2651, zr6(-0.2651) + 0.00635]], y0, y1, chapa, { dt: 0.3, pend: true }); }
    const XP = 0.273, EP = 0.0127, X0 = XP + EP, XF = X0 + 1.45;
    R.caja(VI, [XP, X0, -0.1, 0.1, 5.827, 6.557], chapa);                                                          // placa frontal de 730 × 200 × 12,7
    for (const z of [6.493, 6.413, 6.208, 5.997, 5.888]) for (const y of [-0.05, 0.05]) {                          // 10 bulones de 1" × 2½", gramil 100
      R.hex(VI, "x", [y, z], 0.0413, X0, 0.0155, chapa, { dt: 0.8, pend: true });                                              // cabeza, del lado del dintel
      R.hex(VI, "x", [y, z], 0.0413, 0.2651 - 0.025, 0.025, chapa, { dt: 0.8, pend: true });                       // tuerca, del lado de la columna
    }
    // cartela V1: de 618 mm en la rodilla a 257 mm a los 2.665 mm; alas de 175 × 12,7 y alma de 4,5
    const zt = (x) => 6.545 + 0.1046 * (x - X0), zb = (x) => zt(x) - (0.618 - ((0.618 - 0.257) * (x - X0)) / 2.665);
    const CL = [X0 + 0.38, X0 + 1.28], XB = X0 + 0.1, inc = { dt: 0.3, pend: true };
    R.perfilY(VI, [[X0, zb(X0) + EP], [XF, zb(XF) + EP], [XF, zt(XF) - EP], [X0, zt(X0) - EP]], -0.00225, 0.00225, perfil, inc);          // alma
    for (const s of [-1, 1]) { const y0 = s > 0 ? 0.00225 : -0.0875, y1 = s > 0 ? 0.0875 : -0.00225;
      R.perfilY(VI, [[X0, zt(X0) - EP], [XF, zt(XF) - EP], [XF, zt(XF)], [X0, zt(X0)]], y0, y1, perfil, inc);                              // ala superior
      for (const [a, b] of [[X0, XB], [XB, XF]]) R.perfilY(VI, [[a, zb(a)], [b, zb(b)], [b, zb(b) + EP], [a, zb(a) + EP]], y0, y1, perfil, inc); }   // ala inferior (cortada junto a la placa, solo para ordenar el pintado)
    // correas CC160 × 60 × 20 × 2 a tope sobre el clip de 150 × 160 × 4,5, con 3 + 3 autoperforantes
    for (const xc of CL) { const zf = zt(xc + 0.07) + 0.001, xa = xc + 0.00225, e = 0.002;
      R.caja(CC, [xc - 0.00225, xa, -0.075, 0.075, zf, zf + 0.16], chapa, { pend: true });
      for (const s of [-1, 1]) { const y0 = s > 0 ? 0.005 : -0.45, y1 = s > 0 ? 0.45 : -0.005;
        R.caja(CC, [xa, xa + 0.06, y0, y1, zf, zf + e], chapa, inc);
        R.caja(CC, [xa, xa + e, y0, y1, zf + e, zf + 0.16 - e], chapa, inc);
        R.caja(CC, [xa + 0.06 - e, xa + 0.06, y0, y1, zf + e, zf + 0.02], chapa, inc);
        R.caja(CC, [xa + 0.06 - e, xa + 0.06, y0, y1, zf + 0.14, zf + 0.16 - e], chapa, inc);
        R.caja(CC, [xa, xa + 0.06, y0, y1, zf + 0.16 - e, zf + 0.16], chapa, inc);
        for (const dz of [0.04, 0.08, 0.12]) R.hex(CC, "x", [s * 0.04, zf + dz], 0.0095, xa + e, 0.005, chapa, { dt: 0.6, pend: true }); } }
    R.fin(600);
  }

  // ---- vehículos de obra: circulan a lo largo de x ----
  const veh = {};
  const rd = (x, z, r = 0.5) => Sd(G.disc(0, 0.3, r, G.frameAlong([x, ve.D ? 0.95 : -1.25, z + r], [0, 1, 0]), P), { tone: "lo" });   // ruedas del lado de la cámara
  const zb0 = Z0;
  veh.exc = box(-2, -1.4, 4, 2.8, zb0 + 0.7, 1.2, { tone: "mid" }) + box(-1.2, -1.1, 1.8, 2.2, zb0 + 1.9, 1.6, { tone: "hi", crease: "lo" }) + bar([2, 0, zb0 + 1.3], [3.4, 0, zb0 + 0.4], 0.3, 2.4, [0, 1, 0], { tone: "lo" }) + box(-2.2, -1.6, 4.4, 0.5, zb0, 0.7, { tone: "lo" }) + box(-2.2, 1.1, 4.4, 0.5, zb0, 0.7, { tone: "lo" });
  veh.roll = (T.hcyl([1.6, -1.1, zb0 + 0.8], [0, 1, 0], 0.75, 2.2, { tone: "hi" }) + box(-2.8, -1.0, 3.6, 2.0, zb0 + 0.5, 1.0, { tone: "mid" }) + box(-2.4, -0.8, 1.6, 1.6, zb0 + 1.5, 1.4, { tone: "hi", crease: "lo" }) + rd(-2.2, zb0, 0.55));
  veh.mixer = box(-4.6, -1.2, 9.4, 2.4, zb0 + 0.7, 0.6, { tone: "lo" }) + box(3.0, -1.2, 2.2, 2.4, zb0 + 1.3, 2.0, { tone: "hi", crease: "lo" }) + Sd(G.solidOf([[0, 0.4], [1.2, 1.25], [3.6, 1.25], [5.4, 0.55], [5.5, 0.01]], G.frameAlong([2.6, 0, zb0 + 2.6], [-0.95, 0, 0.3]), P), { tone: "hi" }) + rd(-3.6, zb0) + rd(-2.4, zb0) + rd(3.8, zb0);
  { const mast = [2.6, 0, zb0 + 3.4], tip = [2.6, ve.D ? -22 : 22, zb0 + 18], cel = [];   // la pluma, hacia la nave
    for (let j = 0; j < 9; j++) { const p = mast.map((v, i) => v + ((tip[i] - v) * j) / 9), q = mast.map((v, i) => v + ((tip[i] - v) * (j + 1)) / 9); cel.push([[p[0] + 0.4, p[1], p[2]], [q[0] - 0.4, q[1], q[2]]], [[p[0] - 0.4, p[1], p[2]], [q[0] + 0.4, q[1], q[2]]]); }
    veh.crane = box(-5, -1.3, 10, 2.6, zb0 + 0.8, 1.2, { tone: "mid" }) + [-3.8, -1.8, 1.8, 3.8].map((x) => rd(x, zb0, 0.6)).join("") + box(4.2, -1.2, 1.6, 2.4, zb0 + 2.0, 1.8, { tone: "hi", crease: "lo" }) + box(0.4, -1.1, 3.6, 2.2, zb0 + 2.0, 1.6, { tone: "hi", crease: "lo" })
      + bar([mast[0] + 0.45, mast[1], mast[2]], [tip[0] + 0.45, tip[1], tip[2]], 0.14, 0.14, [0, 0, 1], { tone: "mid" }) + bar([mast[0] - 0.45, mast[1], mast[2]], [tip[0] - 0.45, tip[1], tip[2]], 0.14, 0.14, [0, 0, 1], { tone: "mid" }) + lines(cel, { tone: "lo" })
      + lines([[tip, [2.6, tip[1], zb0 + 11.5]]], { tone: "lo" }) + box(2.2, ve.D ? -22.4 : 21.6, 0.8, 0.8, zb0 + 10.7, 0.8, { tone: "hi", lit: true }); }
  veh.lift = box(-1.4, -0.9, 2.8, 1.8, zb0 + 0.3, 0.7, { tone: "mid" }) + rd(-1, zb0, 0.32) + rd(1, zb0, 0.32) + lines([[[-1, 0, zb0 + 1], [1, 0, zb0 + 3]], [[1, 0, zb0 + 1], [-1, 0, zb0 + 3]], [[-1, 0, zb0 + 3], [1, 0, zb0 + 5]], [[1, 0, zb0 + 3], [-1, 0, zb0 + 5]], [[-1, 0, zb0 + 5], [1, 0, zb0 + 6.6]], [[1, 0, zb0 + 5], [-1, 0, zb0 + 6.6]]], { tone: "mid" }) + box(-1.4, -0.9, 2.8, 1.8, zb0 + 6.6, 1.1, { tone: "hi", crease: "lo" });
  const TR = [["exc", "Retiro de suelo vegetal", 30, 0, 72, 0.8], ["roll", "Relleno y compactación", 30, 0, 72, 0.8], ["mixer", "Zapatas", 66, -8, 76, 0.7], ["mixer", "Zapata de docks", 66, 30, 76, 0.6],
    ["crane", "Columnas", 70, 2, 62, 0.75], ["crane", "Vigas de los pórticos", 70, 2, 62, 0.75], ["crane", "Chapa U45", 70, 2, 62, 0.75], ["lift", "Paneles de fachada", 63.5, 24, 74, 0.8],
    ["lift", "Alero", 66, 28, 66, 0.8], ["mixer", "Piso industrial", 66, -8, 76, 0.8], ["mixer", "Playa de maniobras", 92, -8, 76, 0.8]];
  const tracks = TR.map(([v, st, y, x0, x1, fr]) => { const i = S[st]; return { v, y: ve.D || y < 60 || y > 80 ? y : 60 - y, x0, x1, t0: START[i], t1: START[i] + STEPS[i][2], a: START[i] + 0.12, b: START[i] + 0.12 + STEPS[i][2] * fr }; });
  const vx = k.axisVector(P, [1, 0, 0]), vy = k.axisVector(P, [0, 1, 0]), vz = k.axisVector(P, [0, 0, 1]);
  return { P, base: base.join(""), parts, veh, tracks, vx, vy, vz, sx: k.axisVector(P0, [1, 0, 0]), sy: k.axisVector(P0, [0, 1, 0]), largo: L, START, TOTAL, width, height };
}
