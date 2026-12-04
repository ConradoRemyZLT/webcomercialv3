// Lumina Funes en estilo anatomy: el condominio de 16 casas de dos plantas de ZLT Home en Funes armándose por rubros de obra,
// con la casa 4 ampliada en corte escalonado (planta baja, losa y planta alta, cubierta).
// Marco del predio: x a lo largo de los 90,00 m (0 = calle Los Girasoles, al oeste), y de sur (0) a norte (42,60).
// Implantación medida sobre «LUMINA SUP03 Terreno» y «LUMINA ARQ01 PB General» (Jauke, 28/08/2024): lote de 90,00 × 42,60 m,
// fila sur de lotes 1 a 8 y fila norte de 9 a 14, de 17,05 m de fondo, y calle interna de 8,50 m. Casas 15 y 16 sobre el
// antiguo lote 15, según el «Masterplan_Lumina_2026» (sin plano propio).
// Casa tipo: «ARQ01 PB» y «ARQ02 PA» (recorte de las casas 3 y 4, 87 px por metro, comprobado con el lote de 11,08 m y el
// fondo de 17,05 m) y «U01 PT y SUP» (PB 60 m², PA 67 m², semicubierta 31 m², pileta 8 m², parrillero 3,5 m²).
// El «Cómputo_Girasoles.xlsx» solo tiene ítems globales (sin cantidades por rubro) y no hay cortes ni vistas: alturas, fundación
// y estructura van en DEDUCIDAS / SIN_DATO. Sin precios, montos ni avances.
import { k, G, tiempos, herramientas, piezas, unit } from "./comun.mjs";

export const ID = "lumina-funes", TITULO = "Lumina Funes";
export const ACENTO = "#5D6147", ACENTO_CARAS = ["#AAAE8C", "#8B8F6E"];          // oliva de la marca Lumina (web luminafunes.com)
export const ETIQUETA = "Lumina Funes: condominio de 16 casas de dos plantas de ZLT Home en Funes armándose por rubros de obra, con la casa 4 ampliada en corte.";
export const VISTA = { w: 1600, h: 720 };
export const TRAZO = 0.7;

export const STEPS = [
  ["Replanteo", "Predio de 90,00 × 42,60 m (3.834 m²): 16 lotes y calle interna de 8,50 m.", 2.6],
  ["Cerco de obra", "Cerco de obra con la marca sobre la calle Los Girasoles y tejido con mediasombra en los linderos.", 2.2],
  ["Movimiento de suelos", "Limpieza y nivelación del predio; volumen sin dato.", 2.2],
  ["Fundaciones", "Fundación bajo los muros de las 16 casas, apareadas de a dos; tipo y cuantías sin dato.", 2.6],
  ["Contrapiso de planta baja", "Planta baja de 5,50 × 10,88 m: 60 m² por casa.", 2.4],
  ["Mampostería de planta baja", "Ladrillo cerámico hueco y medianera entre casas apareadas.", 3.0],
  ["Columnas y encadenados", "Columnas y vigas de hormigón armado en la planta baja.", 2.4],
  ["Losa de entrepiso", "Losa de hormigón sobre puntales: 5,95 × 11,37 m, volada sobre la cochera.", 2.8],
  ["Escalera", "Escalera de un tramo junto a la medianera, de la planta baja a la planta alta.", 2.2],
  ["Mampostería de planta alta", "Planta alta de 67 m²: 3 dormitorios, 2 baños y vestidor.", 3.0],
  ["Losa de techo", "Losa de cubierta de 5,95 × 11,37 m en cada casa.", 2.4],
  ["Cubierta", "Membrana con aluminio, parapeto y conductos sobre la medianera.", 2.6],
  ["Instalación sanitaria", "2 baños completos y toilette, cocina y lavadero.", 2.2],
  ["Instalación eléctrica y calefacción", "Pre instalación para radiadores en todos los ambientes.", 2.2],
  ["Caldera y termotanque solar", "Caldera y termotanque solar en cada casa.", 2.4],
  ["Revoques y fachada", "Planta baja revocada en blanco y planta alta de ladrillo visto pintado.", 2.8],
  ["Aberturas", "Aberturas de aluminio con vidrio DVH.", 2.6],
  ["Yesería y revestimientos", "Yesería en los ambientes y porcelanato en los baños, con espejos y mamparas.", 2.4],
  ["Pisos", "Porcelanato en planta baja y PVC en planta alta.", 2.2],
  ["Cocina, placares y vestidor", "Muebles de melamina, mesadas Purastone, horno y anafe; placares y vestidor en suite.", 2.6],
  ["Sanitarios y grifería", "Sanitarios de primera línea, grifería FV y vanitorys.", 2.2],
  ["Piletas · excavación", "14 piletas de 2,00 × 4,00 m; las casas 3 y 8 no llevan.", 2.4],
  ["Piletas · terminadas", "Vaso con escalones de ladrillo, borde y solárium de 0,50 m.", 2.6],
  ["Parrilleros", "Parrillero al fondo de cada lote, junto a la medianera: 3,5 m².", 2.4],
  ["Cocheras pergoladas", "Pérgola de 31 m² en las casas tipo 1 y de 27 m² en las tipo 2; casas 15 y 16, sin dato.", 2.8],
  ["Portones y puertas de ingreso", "Portones de varillas sobre la calle interna y puerta de ingreso de cada casa.", 2.4],
  ["Calle interna", "Calle de adoquines de 7,15 m y vereda de 1,35 m, con cantero al fondo.", 2.8],
  ["Acceso y seguridad", "Acceso peatonal y vehicular sobre Los Girasoles, control de acceso y cámaras.", 2.6],
  ["Parquizado", "Césped, palmeras y canteros del acceso.", 2.6],
  ["Luminarias exteriores", "Luminarias sobre la vereda de la calle interna.", 2.2],
  ["Entrega", "16 casas de 2 plantas y 3 dormitorios, en 4 etapas; 127 m² cubiertos en las casas con plano.", 3.4],
];
const { START, TOTAL, S } = tiempos(STEPS);

export const GROUPS = [
  ["terreno", "Predio y calle", "Lote de 90,00 × 42,60 m (3.834 m²) con 16 lotes, cerco perimetral y calle interna."],
  ["fundaciones", "Fundaciones", "Fundación bajo muros y contrapiso de 60 m² por casa; tipo sin dato."],
  ["pb", "Planta baja", "Ladrillo cerámico hueco, columnas y encadenados, revoque blanco y aberturas de aluminio."],
  ["entrepiso", "Losa y escalera", "Losa de hormigón de 5,95 × 11,37 m volada sobre la cochera, y escalera de un tramo."],
  ["pa", "Planta alta", "67 m² en ladrillo visto pintado: 3 dormitorios, 2 baños y vestidor."],
  ["cubierta", "Cubierta", "Losa, membrana con aluminio, parapeto, conductos y termotanque solar."],
  ["interior", "Interiores", "Living, comedor, cocina, escalera, pisos de porcelanato, cañerías y pre instalación de radiadores."],
  ["exteriores", "Exteriores", "14 piletas, parrilleros, cocheras pergoladas, portones, calle de adoquines y acceso."],
];
export const EXPLODE = { fundaciones: [0, 0, -2], entrepiso: [0, 0, 3], pa: [0, 0, 5.5], cubierta: [0, 0, 9] };
const grupoDe = (step) => {
  if (step <= 2) return "terreno"; if (step <= 4) return "fundaciones"; if (step <= 6) return "pb"; if (step <= 7) return "entrepiso";
  if (step === 8) return "entrepiso"; if (step === 9) return "pa"; if (step <= 11) return "cubierta"; if (step <= 13) return "interior";
  if (step === 14) return "cubierta"; if (step <= 16) return "pb"; if (step <= 20) return "interior"; if (step <= 29) return "exteriores"; return "terreno";
};

export const TIRA = [0, 3, 5, 7, 9, 11, 22, 30];
export const CORTE = "La casa 4 ampliada dos veces, en corte escalonado: adelante solo la planta baja (living y escalera) con los muros cortados a 1,1 m; en el medio la losa con el dormitorio 2 de planta alta y, debajo, el comedor y la cocina; atrás la cubierta sobre el dormitorio principal, con el baño en suite y el vestidor abiertos.";
export const FICHA = [
  ["Viviendas", "16", "Brochure y masterplan 2026"],
  ["Cubiertos", "127 m²", "60 m² PB + 67 m² PA (plano U01)"],
  ["Lote", "3.834 m²", "90,00 × 42,60 m (plano SUP03)"],
  ["Dormitorios", "3", "Principal en suite con vestidor"],
  ["Cochera", "31 m²", "Pergolada (tipo 1, plano U01)"],
  ["Estado", "En ejecución", "Ficha publicada"],
];
export const FUENTES = [
  "Predio y lotes (90,00 × 42,60 m = 3.834 m²; lotes de 17,05 m de fondo; frentes de 11,08, 11,25, 9,17 y 9,25 m; calle de 8,50 m; superficies de 155 a 190 m² en los lotes 1 a 14): «LUMINA SUP03 Terreno - 2024 08 28.pdf» (Jauke).",
  "Implantación de las casas 1 a 14, apareadas de a dos, con cochera pergolada, pileta, parrillero y palmera por lote; calle de adoquines con cantero al fondo: «LUMINA ARQ01 PB General - 2024 08 28.pdf».",
  "Planta baja (5,50 × 10,88 m; living, comedor, cocina con isla, escalera junto a la medianera, toilette y lavadero) y planta alta (5,95 × 11,37 m; dormitorio 1 y 2 con dos camas, baño, dormitorio principal con vestidor y baño en suite): «ARQ01 PB» y «ARQ02 PA», recortados en las casas 3 y 4 a 87 px por metro.",
  "Superficies por casa (PB 60 m², PA 67 m², semicubierta 31 m², pileta 8 m², parrillero 3,5 m²) y planta de techo: «LUMINA U01 PT y SUP - 2024 08 28.pdf»; tipo 2: «U02».",
  "16 casas de 2 plantas y 3 dormitorios; tipologías (tipo 1: 11 m de frente, 31 m² semicubiertos, pileta de 2,00 × 4,00; tipo 2: 9 m, 27 m², 4,00 × 2,00), toilette, lavadero, parrillero, cochera pergolada, acceso controlado y cámaras, terminaciones (aluminio, DVH, FV, Purastone, porcelanato y PVC, caldera y termotanque solar): brochure «lumina-funes.pdf».",
  "Casas 15 y 16 sobre el antiguo lote 15, con su pileta; piletas por casa (sin pileta las casas 3 y 8); acceso desde Los Girasoles entre canteros: «Masterplan_Lumina_2026.png» y datos de unidades de la web luminafunes.com.",
  "Sistema constructivo (ladrillo cerámico hueco, losas de hormigón sobre puntales, conductos sobre la medianera, membrana con aluminio), cerco de obra con la marca: fotos de obra de septiembre de 2025 y mayo de 2026 e informe trimestral de septiembre de 2025.",
  "Fachada (planta baja revocada, planta alta de ladrillo visto pintado y volada, pérgola de madera sobre perfiles blancos, portones de varillas, calle de adoquines): render de la calle principal y foto de obra de septiembre de 2026.",
  "Etapas de obra (etapa 1: casas 1 a 6; etapa 2: 7 a 9; etapa 3: 10 a 14) y tareas (yesería y revestimientos, pérgolas y portones, puertas de ingreso, piletas, luminarias exteriores): informes trimestrales y estado de obra de la web (solo tareas). Las casas 15 y 16 se arman como una cuarta etapa.",
  "«Cómputo_Girasoles.xlsx» (Recursos compartidos, Cómputos): solo ítems globales por unidad (terreno, permisos, casa llave en mano, administración, imprevistos); no trae cantidades por rubro ni cantidad de casas, así que no aporta datos a las tarjetas.",
  "Estado: ficha publicada en la web.",
];
export const DEDUCIDAS = [
  "Escala de la implantación: 21,9 px por metro en ARQ01, comprobada con los 90,00 m y los 42,60 m de SUP03. Casa tipo: 87,1 px por metro en el recorte de las casas 3 y 4, comprobada con el lote de 11,08 m y el fondo de 17,05 m.",
  "Superficie del lote: 90,00 × 42,60 m = 3.834 m² (plano SUP03); la ficha y el brochure publican 4.000 m².",
  "Planta baja de 5,50 × 10,88 m (59,8 m², U01 dice 60 m²) retirada 0,48 m de la línea de frente; planta alta de 5,95 × 11,37 m (67,7 m², U01 dice 67 m²) volada 0,45 m hacia la cochera y alineada al frente.",
  "Pérgola tipo 1: 5,58 × 5,50 m (30,7 m²; U01 dice 31 m²) a 2,35 m de la línea de frente. Tipo 2: 3,75 m de ancho; con 27 m² da 7,20 m de fondo.",
  "Pileta tipo 1: espejo de 2,00 × 4,00 m a 1,1 m del lindero y a 2,2 m del fondo; tipo 2: 4,00 × 2,00 m a lo ancho, al fondo. Borde de 0,50 m medido en ARQ01.",
  "Parrillero de 0,97 × 3,85 m al fondo, junto a la medianera (3,7 m²; U01 dice 3,5 m²); en las casas sin gemela (7, 8, 9 y 14) se dibuja en el mismo lugar.",
  "Casas 15 y 16: lotes y huellas medidos sobre la imagen del masterplan 2026 (11,7 px por metro): lote 16 de 4,89 a 14,10 m y lote 15 de 14,10 a 24,50 m, casas apareadas sobre la medianera de 14,10 m, con la cochera hacia afuera. Se dibujan con la casa tipo de los planos, la pérgola y la pileta del tipo 1 (la pileta coincide con el masterplan) y el parrillero en el mismo lugar que las demás.",
  "Posición y ancho de las aberturas medidos aproximadamente en ARQ01 y ARQ02; alturas de antepecho y dintel, según el render de la calle.",
  "Columnas en las esquinas y en el medio del lado de la cochera, y encadenado al nivel de la losa: ubicación deducida de las fotos de obra.",
  "Conductos sobre la medianera, dos por par de casas, según la foto aérea de mayo de 2026; termotanque solar sobre el techo, mirando al norte, en posición ilustrativa.",
  "Despiece de ladrillo de la planta alta y juntas de la membrana: ilustrativos.",
  "Casa en corte: muros de planta baja del frente cortados a 1,1 m; planta alta del medio y franja del baño en suite cortadas a 1,1 m; cubierta solo sobre el dormitorio principal. En la implantación las casas se dibujan enteras.",
  "Calle interna: 7,15 m de adoquín más 1,35 m de vereda del lado norte, medidos en ARQ01 (la cota total es 8,50 m).",
];
export const SIN_DATO = [
  "Cortes, vistas, cómputo por rubro y cronograma: no hay en las bibliotecas sincronizadas (la carpeta de Ventas «Girasoles» no tiene planos descargados y «01_Computos» de Compras está vacía).",
  "Tipo, profundidad y cuantías de la fundación (se dibuja una viga bajo los muros).",
  "Alturas de piso a piso, de losas y de parapeto (se dibuja planta baja de 2,60 m, losas de 0,20 m, planta alta de 2,60 m y parapeto de 0,40 m).",
  "Plano, tipología, superficie de lote, superficie cubierta y semicubierta de las casas 15 y 16 (el brochure dice 130 m² cubiertos para todas).",
  "Profundidad de las piletas (se dibuja de 1,2 m).",
  "Altura de pérgolas y portones (se dibujan de 2,45 y 1,98 m) y del cerco perimetral (2 m).",
  "Recorrido de cañerías e instalación eléctrica (se dibuja un recorrido ilustrativo junto a la medianera).",
  "Cantidad y ubicación de luminarias exteriores y cámaras.",
  "Volumen de movimiento de suelos y fechas de cada rubro.",
];

// ───────── geometría (metros, marco del predio) ─────────
const LX = 90, LY = 42.6, YS = 17.05, YN = 25.55, YAD = 24.2, FONDO = 17.05;
const rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
// casa tipo, en coordenadas de lote: u a lo ancho desde el lado de la casa (medianera o lindero), v desde la línea de frente
const PBX = 5.5, PBV0 = 0.48, PBV1 = 11.36, PAX = 5.95, PAV0 = 0.1, PAV1 = 11.37;
const Z0 = 0.15, ZL1 = 2.75, ZP = 2.95, ZL2 = 5.55, ZR = 5.75, ZPAR = 6.15;
// [n, fila, x0 del lote, x1 del lote, lado de la casa (W: contra x0, E: contra x1), tipo (3 = sin plano, como el 1), pileta, etapa, gemela]
const CASAS = [
  [1, "S", 5.0, 16.08, "E", 1, true, 1, 2], [2, "S", 16.08, 27.16, "W", 1, true, 1, 1], [3, "S", 27.16, 38.24, "E", 1, false, 1, 4], [4, "S", 38.24, 49.32, "W", 1, true, 1, 3],
  [5, "S", 49.32, 60.4, "E", 1, true, 1, 6], [6, "S", 60.4, 71.48, "W", 1, true, 1, 5], [7, "S", 71.48, 80.65, "W", 2, true, 2, 0], [8, "S", 80.65, 90, "E", 2, false, 2, 0],
  [9, "N", 80.75, 90, "E", 2, true, 2, 0], [10, "N", 69.5, 80.75, "W", 1, true, 3, 11], [11, "N", 58.26, 69.5, "E", 1, true, 3, 10], [12, "N", 47.01, 58.26, "W", 1, true, 3, 13],
  [13, "N", 35.75, 47.01, "E", 1, true, 3, 12], [14, "N", 24.5, 35.75, "W", 1, true, 3, 0], [15, "N", 14.1, 24.5, "W", 3, true, 4, 16], [16, "N", 4.89, 14.1, "E", 3, true, 4, 15],
];

export function build({ width = 1600, height = 720, azimuth = 80, elevation = 36, pad = 14 } = {}) {
  const SA = 2, XA = 101.5, YA = 4.5, ZA = 2.6;                                  // casa 4 ampliada sobre un pedestal al este
  const LOT = { x: -12, y: -5, w: 144, d: 53, r: 3 };
  const P = k.fitProjection([...k.boxCorners(LOT, -3, 0), [XA + 6, YA + 20, ZA + ZPAR * SA], [XA + 12, YA + 33, ZA + ZPAR * SA], [40, 30, 7], [80, 10, 7]], width, height, { pad, azimuth, elevation });
  const T = herramientas(P);
  const { at, Sd, Ln, D_, depth, box, lines, poli, cyl, cono, plano } = T;
  const LAYER = { ground: -9e6, bed: -8e6, pad: -7e6, marks: -6e6, mid: 0, top: 8e6 };
  const { parts, put, tAt } = piezas({ STEPS, START, LAYER, grupoDe, largo: 95 });
  const kd = (x, y, z = 0) => depth([x, y, z]);
  const vid = { tone: "lo", className: "glass", crease: "none" }, osc = { tone: "lo", className: "dk", crease: "none" };
  const cara = (pts, { tono = 1, clase = "", borde = "lo" } = {}) => { const d = k.pathOf(pts.map(at), true);
    return `<g class="iso-solid${clase ? " " + clase : ""}"><path class="iso-fill" d="${d}"/><path class="iso-shade" data-shade="${tono}" d="${d}"/>${borde ? `<path class="iso-line iso-edge" data-tone="${borde}" d="${d}"/>` : ""}</g>`; };
  const rayasX = (poly, y0, y1, paso, z) => { const out = [];
    for (let y = y0; y <= y1 + 1e-6; y += paso) { const xs = [];
      for (let i = 0; i < poly.length; i++) { const a = poly[i], b = poly[(i + 1) % poly.length]; if ((a[1] - y) * (b[1] - y) < 0) xs.push(a[0] + ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1])); }
      if (xs.length >= 2) out.push([[Math.min(...xs), y, z], [Math.max(...xs), y, z]]); }
    return out; };
  // hiladas en las dos caras que se ven (+x y +y) de una caja del mundo
  const hiladas = (X0, Y0, X1, Y1, Z0w, Z1w, paso, tone = "faint") => { const ln = [], n = Math.max(1, Math.round((Z1w - Z0w) / paso));
    for (let i = 1; i < n; i++) { const z = Z0w + (i * (Z1w - Z0w)) / n; ln.push([[X1, Y0, z], [X1, Y1, z]], [[X0, Y1, z], [X1, Y1, z]]); }
    return ln.length ? lines(ln, { tone }) : ""; };
  // vaso de pileta hundido (se ven las caras interiores lejanas)
  const cot = 1 / Math.tan((elevation * Math.PI) / 180), cx_ = cot * Math.cos((azimuth * Math.PI) / 180), cy_ = cot * Math.sin((azimuth * Math.PI) / 180);
  const vaso = (x0, y0, x1, y1, zt, hp, clase, tono) => { const sx = hp * cx_, sy = hp * cy_;
    return cara([[x0, y0, zt], [x1, y0, zt], [x1 - sx, y0, zt - hp], [x0, y0, zt - hp]], { tono: 2, clase }) + cara([[x0, y0, zt], [x0, y0, zt - hp], [x0, y1 - sy, zt - hp], [x0, y1, zt]], { tono: 1, clase })
      + plano(rect(x0, y0, x1 - sx, y1 - sy), zt - hp, { tono, clase, borde: "lo" }); };

  // ───────── mapa de un lote: (u, v, z) del lote → mundo ─────────
  function mapa(C, ampl = false) {
    const [n, fila, x0, x1, lado, tipo, pil, etapa, gem] = C, ancho = x1 - x0;
    let W, s = 1;
    if (ampl) { s = SA; W = (u, v, z = 0) => [XA + u * SA, YA + (FONDO - v) * SA, ZA + z * SA]; }
    else { const su = lado === "W" ? 1 : -1, xw = lado === "W" ? x0 : x1, sv = fila === "S" ? -1 : 1, yf = fila === "S" ? YS : YN;
      W = (u, v, z = 0) => [xw + su * u, yf + sv * v, z]; }
    const R2 = (u0, v0, u1, v1) => { const a = W(u0, v0), b = W(u1, v1); return [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[0], b[0]), Math.max(a[1], b[1])]; };
    const zw = (z) => W(0, 0, z)[2];
    const QB = (u0, v0, u1, v1, z0, h, st) => { const [X0, Y0, X1, Y1] = R2(u0, v0, u1, v1); return box(X0, Y0, X1 - X0, Y1 - Y0, zw(z0), h * s, st); };
    const QH = (u0, v0, u1, v1, z0, z1, paso, tone) => { const [X0, Y0, X1, Y1] = R2(u0, v0, u1, v1); return hiladas(X0, Y0, X1, Y1, zw(z0), zw(z1), paso * s, tone); };
    const QL = (pairs, st) => lines(pairs.map(([a, b]) => [W(...a), W(...b)]), st);
    const QP = (pts, z, o) => plano(pts.map(([u, v]) => W(u, v).slice(0, 2)), zw(z), o);
    const QC = (pts, o) => cara(pts.map((p) => W(...p)), o);
    const QCyl = (u, v, r, z, h, st, nn) => { const p = W(u, v, z); return cyl(p[0], p[1], r * s, p[2], h * s, st, nn); };
    // ¿la cara del lote con normal local (du, dv) mira al observador (+x o +y del mundo)?
    const ve = (du, dv) => { const a = W(0, 0), b = W(du, dv); return b[0] - a[0] > 1e-6 || b[1] - a[1] > 1e-6; };
    const c = W(PBX / 2, (PBV0 + PBV1) / 2, 0);
    return { n, fila, x0, x1, ancho, lado, tipo, pil, etapa, gem, W, s, R2, zw, QB, QH, QL, QP, QC, QCyl, ve, c };
  }
  // aberturas de la casa tipo (en coordenadas de lote): [cara, a0, a1, z0, z1, estilo]
  const ABERT = [
    ["PBf", 2.0, 4.0, 1.0, 2.2, "v"], ["PBr", 1.1, 1.9, Z0, 2.2, "v"], ["PBs", 1.9, 5.6, Z0, 2.3, "v"], ["PBs", 8.0, 10.3, 1.0, 2.2, "v"],
    ["PAf", 3.4, 4.9, 3.75, 5.05, "v"], ["PAf", 1.7, 2.3, 4.45, 5.05, "v"], ["PAs", 1.1, 2.3, 3.75, 5.05, "v"], ["PAs", 5.3, 6.5, 3.75, 5.05, "v"], ["PAs", 8.6, 9.8, 3.75, 5.05, "v"],
    ["PAr", 2.8, 4.3, 3.75, 5.05, "v"], ["PAr", 0.6, 1.1, 4.45, 5.05, "v"],
  ];
  // caja delgada sobre la cara (sale "pr" metros); devuelve "" si la cara no se ve
  function vano(M, [cr, a0, a1, z0, z1], pr, st, mull = false) {
    const pb = cr.startsWith("PB"), f = cr[2], vf = pb ? PBV0 : PAV0, vr = pb ? PBV1 : PAV1, us = pb ? PBX : PAX;
    let r, du = 0, dv = 0;
    if (f === "f") { r = [a0, vf - pr, a1, vf]; dv = -1; } else if (f === "r") { r = [a0, vr, a1, vr + pr]; dv = 1; } else { r = [us, a0, us + pr, a1]; du = 1; }
    if (!M.ve(du, dv)) return "";
    let o = M.QB(r[0], r[1], r[2], r[3], z0, z1 - z0, st);
    if (mull) { // parante central sobre la cara que se ve: u va siempre a lo largo de x y v a lo largo de y
      const [X0, Y0, X1, Y1] = M.R2(r[0], r[1], r[2], r[3]), za = M.zw(z0), zb = M.zw(z1);
      o += f === "s" ? lines([[[X1, (Y0 + Y1) / 2, za], [X1, (Y0 + Y1) / 2, zb]]], { tone: "lo" }) : lines([[[(X0 + X1) / 2, Y1, za], [(X0 + X1) / 2, Y1, zb]]], { tone: "lo" }); }
    return o;
  }

  // ---- base: placa con regla, calle Los Girasoles al oeste ----
  const base = [];
  base.push(`<path class="iso-halo" d="${k.haloOf(LOT, -4.4, 2.4, P)}"/>`);
  for (const [x, y] of k.corners(LOT, 6).sort((a, b) => kd(...a) - kd(...b))) base.push(Sd(k.cylinder(x, y, 2.6, -4.4, 1.4, P, 24), { tone: "lo" }));
  base.push(Sd(k.slabOf(LOT, -3, 3, P, 8, 0.5), { tone: "mid" }), Ln(k.planOutline(k.insetPlan(LOT, 2.2), 0, P, 8), { tone: "lo" }));
  { const yr = LOT.y + LOT.d - 4.6, t = k.topTicks(-9, 128, 5, 4, yr, 0.1, [0.9, 3.2], P);
    base.push(Sd(k.slabOf({ x: -10, y: yr, w: 140, d: 3.2, r: 0.4 }, 0, 0.1, P, 2), { tone: "lo", crease: "none" }), Ln(t.minor, { tone: "lo" }), Ln(t.major, { tone: "mid" }));
    base.push(D_(k.corners(LOT, 2).map(([x, y]) => at([x, y, 0])), { size: 0.8 })); }
  base.push(plano(rect(-9.6, LOT.y + 2.3, -2.4, LOT.y + LOT.d - 6.3), 0.03, { clase: "g4", borde: "lo" }));
  base.push(lines([[[-6.0, LOT.y + 2.3, 0.05], [-6.0, LOT.y + LOT.d - 6.3, 0.05]]], { tone: "hi", dashed: true }));
  base.push(plano(rect(-2.4, LOT.y + 2.3, 0, LOT.y + LOT.d - 6.3), 0.04, { tono: 2, borde: "lo" }));
  base.push(plano(rect(0, 0, LX, LY), 0.04, { tono: 2, borde: "mid" }));
  // pedestal de la casa ampliada
  {
    const px0 = XA - 2.4, px1 = XA + 11.08 * SA + 2.4, py0 = YA - 2.4, py1 = YA + FONDO * SA + 4.4;
    base.push(box(px0, py0, px1 - px0, py1 - py0, 0, ZA, { tone: "lo", crease: "lo" })
      + k.faceTextSvg(k.topMatrix([px0 + 1.0, py1 - 2.5], ZA + 0.02, P, "x"), "CASA 4 EN CORTE", { size: 1.2, tone: "mid" })
      + k.faceTextSvg(k.topMatrix([px0 + 1.0, py1 - 0.8], ZA + 0.02, P, "x"), "AMPLIADA 2 VECES", { size: 1.05, tone: "lo" }));
  }

  const MS = CASAS.map((C) => mapa(C)), MA = mapa(CASAS[3], true);
  const tH = (st, M, extra = 0) => tAt(st) + (M.s > 1 ? 1.0 : (M.etapa - 1) * 0.35 + (CASAS.findIndex((c) => c[0] === M.n) % 6) * 0.06) + extra;

  // ---- 0 Replanteo: estacas en las esquinas de lotes y casas, contornos a trazos ----
  {
    const st = S["Replanteo"], fuera = START[S["Fundaciones"]] + 1;
    const est = [[0, 0], [LX, 0], [LX, LY], [0, LY]];
    for (const M of MS) { est.push(M.W(0, PBV0), M.W(PBX, PBV1)); }
    est.forEach(([x, y], i) => put("mid", st, box(x - 0.2, y - 0.2, 0.4, 0.4, 0.04, 1.2, { tone: "hi" }), { key: kd(x, y, 0.6), t0: tAt(st, x) + (i % 5) * 0.08, t1: fuera }));
    let o = poli(rect(0, 0, LX, LY), 0.1, { tone: "lo", dashed: true }, true) + poli(rect(0, YS, LX, YN), 0.1, { tone: "lo", dashed: true }, true);
    for (const M of MS) o += poli(rect(M.x0, M.fila === "S" ? 0 : YN, M.x1, M.fila === "S" ? YS : LY), 0.1, { tone: "lo", dashed: true }, true);
    put("marks", st, o, { x: 0, frac: 0.2, t1: fuera });
  }
  // ---- 1 Cerco de obra: paneles con la marca sobre Los Girasoles; tejido con mediasombra en los linderos ----
  {
    const st = S["Cerco de obra"], fin = START[S["Acceso y seguridad"]] + 1.0;
    const pan = [], jn = [];
    for (let y = 0; y < LY - 0.01; y += 2.43) { const y1 = Math.min(LY, y + 2.43); pan.push(box(-0.12, y, 0.12, y1 - y, 0.04, 2.0, { tone: "mid", className: "acc", crease: "lo" })); if (y1 < LY - 0.01) jn.push([[0, y1, 0.04], [0, y1, 2.04]]); }
    put("mid", st, pan.join("") + lines(jn, { tone: "lo" }), { key: kd(0, 21, 1) - 30, t0: tAt(st), t1: fin });
    const lado = (a, b, malla, kk) => { const n = Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 3), ps = [], ln = []; let ms = "";
      for (let j = 0; j <= n; j++) ps.push([a[0] + ((b[0] - a[0]) * j) / n, a[1] + ((b[1] - a[1]) * j) / n]);
      for (let j = 0; j < n; j++) { const p = ps[j], q = ps[j + 1]; ln.push([[p[0], p[1], 2.0], [q[0], q[1], 2.0]], [[p[0], p[1], 0.3], [q[0], q[1], 0.3]]);
        if (malla) ms += cara([[p[0], p[1], 0.3], [q[0], q[1], 0.3], [q[0], q[1], 2.0], [p[0], p[1], 2.0]], { tono: 0, clase: "g3", borde: null }); }
      put("mid", st, ms + ps.map(([x, y]) => box(x - 0.05, y - 0.05, 0.1, 0.1, 0.04, 2.1, { tone: "mid", className: "g3", crease: "none" })).join("") + lines(ln, { tone: "lo" }), { key: kk, t0: tAt(st) + (malla ? 0.6 : 1.0) }); };
    lado([0.3, 0], [LX, 0], true, kd(45, 0, 0) - 40);
    lado([LX, 0], [LX, LY], true, kd(LX, 21, 0) - 4);
    lado([0.3, LY], [LX, LY], false, kd(45, LY, 1) + 4);
  }
  // ---- 2 Movimiento de suelos: relleno compactado por franjas ----
  {
    const st = S["Movimiento de suelos"];
    for (let i = 0; i < 6; i++) put("ground", st, plano(rect(i * 15, 0, (i + 1) * 15, LY), 0.06, { tono: 1 }), { t0: tAt(st) + i * 0.22, key: i });
    put("ground", st, lines(rayasX(rect(0, 0, LX, LY), 3, 40, 4, 0.08), { tone: "faint" }), { t0: tAt(st) + 1.4, key: 9, t1: START[S["Fundaciones"]] + 2 });
  }

  // ───────── casas enteras de la implantación ─────────
  function casaEntera(M) {
    const kb = kd(M.c[0], M.c[1], 3), kH = (o) => kb + o * 0.02, g = (gr) => gr, sRev = S["Revoques y fachada"], tRev = tH(sRev, M);
    const { QB, QH, QL, QP } = M;
    // 3 fundación: viga bajo el perímetro y la medianera; 4 contrapiso
    { const st = S["Fundaciones"], t0 = tH(st, M);
      const vg = [[-0.05, PBV0 - 0.05, PBX + 0.05, PBV0 + 0.25], [-0.05, PBV1 - 0.25, PBX + 0.05, PBV1 + 0.05], [-0.05, PBV0, 0.25, PBV1], [PBX - 0.25, PBV0, PBX + 0.05, PBV1]];
      put("mid", st, vg.map((r) => QB(...r, -0.1, 0.2, { tone: "lo", crease: "none" })).join(""), { key: kH(0), t0, g: "fundaciones" });
      put("mid", S["Contrapiso de planta baja"], QB(0, PBV0, PBX, PBV1, 0, Z0, { tone: "mid", className: "g2", crease: "lo" }), { key: kH(1), t0: tH(S["Contrapiso de planta baja"], M), g: "fundaciones" }); }
    // 5 mampostería PB (gris, con hiladas y vanos), reemplazada por el revoque blanco
    { const st = S["Mampostería de planta baja"], t0 = tH(st, M);
      put("mid", st, QB(0, PBV0, PBX, PBV1, Z0, ZL1 - Z0, { tone: "mid", className: "g2", crease: "lo" }) + QH(0, PBV0, PBX, PBV1, Z0, ZL1, 0.5), { key: kH(2), t0, t1: tRev, g: "pb" });
      put("mid", st, ABERT.filter((a) => a[0].startsWith("PB")).map((a) => vano(M, a, 0.015, osc)).join(""), { key: kH(2.5), t0: t0 + 0.4, t1: tRev, g: "pb" });
      put("mid", S["Columnas y encadenados"], QB(-0.01, PBV0 - 0.01, PBX + 0.01, PBV1 + 0.01, ZL1 - 0.2, 0.2, { tone: "mid", className: "g3", crease: "lo" })
        + [[PBX - 0.2, PBV0], [PBX - 0.2, PBV1 - 0.2], [PBX - 0.2, 5.3], [0, PBV0], [0, PBV1 - 0.2]].map(([u, v]) => QB(u - 0.01, v - 0.01, u + 0.21, v + 0.21, Z0, ZL1 - 0.2 - Z0, { tone: "mid", className: "g3", crease: "none" })).join(""),
        { key: kH(2.7), t0: tH(S["Columnas y encadenados"], M), t1: tRev, g: "pb" }); }
    // 7 losa de entrepiso (gris) con puntales bajo el voladizo; 9 planta alta; 10 losa de techo
    { const st = S["Losa de entrepiso"], t0 = tH(st, M), fp = tH(S["Mampostería de planta alta"], M) + 0.6;
      put("mid", st, [1.0, 4.0, 7.0, 10.0].map((v) => QB(PAX - 0.25, v, PAX - 0.17, v + 0.08, Z0, ZL1 - Z0, { tone: "mid", className: "g3", crease: "none" })).join(""), { key: kH(3.8), t0, t1: fp, g: "entrepiso" });
      put("mid", st, QB(0, PAV0, PAX, PAV1, ZL1, ZP - ZL1, { tone: "mid", className: "g3", crease: "lo" }), { key: kH(4), t0: t0 + 0.3, t1: tRev, g: "entrepiso" });
      const sp = S["Mampostería de planta alta"], tp = tH(sp, M);
      put("mid", sp, QB(0, PAV0, PAX, PAV1, ZP, ZL2 - ZP, { tone: "mid", className: "g2", crease: "lo" }) + QH(0, PAV0, PAX, PAV1, ZP, ZL2, 0.5), { key: kH(5), t0: tp, t1: tRev, g: "pa" });
      put("mid", sp, ABERT.filter((a) => a[0].startsWith("PA")).map((a) => vano(M, a, 0.015, osc)).join(""), { key: kH(5.5), t0: tp + 0.4, t1: tRev, g: "pa" });
      put("mid", S["Losa de techo"], QB(0, PAV0, PAX, PAV1, ZL2, ZR - ZL2, { tone: "mid", className: "g3", crease: "lo" }), { key: kH(7), t0: tH(S["Losa de techo"], M), t1: tRev, g: "cubierta" }); }
    // 11 cubierta: membrana con juntas, parapeto, conducto sobre la medianera
    { const st = S["Cubierta"], t0 = tH(st, M), e = 0.15;
      put("mid", st, QP(rect(e, PAV0 + e, PAX - e, PAV1 - e), ZR + 0.01, { clase: "g1", borde: "lo" })
        + QL(Array.from({ length: 10 }, (_, i) => [[e, PAV0 + 1.1 * (i + 1), ZR + 0.012], [PAX - e, PAV0 + 1.1 * (i + 1), ZR + 0.012]]), { tone: "faint" }), { key: kH(7.5), t0, g: "cubierta" });
      put("mid", st, [[0, PAV0, PAX, PAV0 + e], [0, PAV1 - e, PAX, PAV1], [0, PAV0 + e, e, PAV1 - e], [PAX - e, PAV0 + e, PAX, PAV1 - e]].map((r) => QB(...r, ZR, ZPAR - ZR, { tone: "hi", crease: "lo" })).join(""), { key: kH(8), t0: t0 + 0.3, g: "cubierta" });
      put("mid", st, QB(0.25, 7.0, 0.85, 7.6, ZR, 1.2, { tone: "hi", crease: "lo" }) + QB(0.2, 6.95, 0.9, 7.65, ZR + 1.2, 0.08, { tone: "mid", className: "g3", crease: "none" }), { key: kH(8.5), t0: t0 + 0.8, g: "cubierta" }); }
    // 14 termotanque solar sobre el techo
    put("mid", S["Caldera y termotanque solar"], solar(M), { key: kH(9), t0: tH(S["Caldera y termotanque solar"], M), g: "cubierta" });
    // 15 revoque blanco en PB, losas pintadas y PA de ladrillo visto pintado
    put("mid", sRev, QB(0, PBV0, PBX, PBV1, Z0, ZL1 - Z0, { tone: "hi", crease: "lo" }), { key: kH(3), t0: tRev, g: "pb" });
    put("mid", sRev, QB(0, PAV0, PAX, PAV1, ZL1, ZP - ZL1, { tone: "hi", className: "g1", crease: "lo" }), { key: kH(4.1), t0: tRev, g: "entrepiso" });
    put("mid", sRev, QB(0, PAV0, PAX, PAV1, ZP, ZL2 - ZP, { tone: "hi", crease: "lo" }) + QH(0, PAV0, PAX, PAV1, ZP, ZL2, 0.5), { key: kH(6), t0: tRev + 0.3, g: "pa" });
    put("mid", sRev, QB(0, PAV0, PAX, PAV1, ZL2, ZR - ZL2, { tone: "hi", className: "g1", crease: "lo" }), { key: kH(7.1), t0: tRev + 0.3, g: "cubierta" });
    // 16 aberturas de aluminio con vidrio
    { const st = S["Aberturas"], t0 = tH(st, M);
      put("mid", st, ABERT.filter((a) => a[0].startsWith("PB")).map((a) => vano(M, a, 0.035, vid, true)).join(""), { key: kH(3.5), t0, g: "pb" });
      put("mid", st, ABERT.filter((a) => a[0].startsWith("PA")).map((a) => vano(M, a, 0.035, vid, true)).join(""), { key: kH(6.5), t0: t0 + 0.3, g: "pa" }); }
    // 25 puerta de ingreso
    put("mid", S["Portones y puertas de ingreso"], vano(M, ["PBf", 4.4, 5.3, Z0, 2.2], 0.035, { tone: "lo", className: "g3", crease: "lo" }), { key: kH(3.6), t0: tH(S["Portones y puertas de ingreso"], M) + 0.4, g: "exteriores" });
  }
  // termotanque solar: colector inclinado sobre patas y tanque horizontal
  // colector mirando al norte (+y del mundo) en todas las casas, tanque detrás del borde alto
  function solarMundo(c, s, zr) {
    const x0 = c[0] - 0.9 * s, x1 = c[0] + 0.9 * s, ya = c[1] + 0.4 * s, yb = c[1] - 0.4 * s, za = zr + 0.25 * s, zb = zr + 0.85 * s, pt = { tone: "mid", className: "g3", crease: "none" }, e = 0.04 * s;
    let o = [x0 + 0.1 * s, x1 - 0.1 * s].map((x) => box(x - e, yb - e, 2 * e, 2 * e, zr, zb - zr, pt)).join("");
    o += T.hcyl([x0, yb - 0.25 * s, zb + 0.15 * s], [1, 0, 0], 0.22 * s, x1 - x0, { tone: "hi" });
    o += [x0 + 0.1 * s, x1 - 0.1 * s].map((x) => box(x - e, ya - e, 2 * e, 2 * e, zr, za - zr, pt)).join("");
    o += cara([[x0, ya, za], [x1, ya, za], [x1, yb, zb], [x0, yb, zb]], { tono: 1, clase: "dk" }) + lines(Array.from({ length: 7 }, (_, i) => { const x = x0 + ((x1 - x0) * (i + 1)) / 8; return [[x, ya, za], [x, yb, zb]]; }), { tone: "lo" });
    return o;
  }
  const solar = (M) => solarMundo(M.W(3.5, 10.1), 1, ZR);

  // ───────── casa 4 ampliada, en corte escalonado ─────────
  const BA = 5.34, BC = 7.5, UC = 2.45;                                           // límites de las franjas del corte
  function casaCorte(M) {
    const { QB, QH, QL, QP, QC, QCyl, W } = M;
    const kb = kd(...W(PBX / 2, 6, 0)), kq = (o, u = null, v = null, z = 0) => kb + o * 0.1 + (u == null ? 0 : (kd(...W(u, v, z)) - kb) * 0.0015);
    const prof = (u, v) => { const a = kd(...W(0, PAV1, 1)), b = kd(...W(PAX, PAV0, 1)); return Math.max(0, Math.min(1, (kd(...W(u, v, 1)) - a) / (b - a))); };
    const tq = (st, d = 0) => tAt(st) + 1.0 + d, sRev = S["Revoques y fachada"], tRev = tq(sRev);
    const cap = { tone: "lo", className: "dk", crease: "none" };
    // muros: [u0, v0, u1, v1, tipo f/i/n]
    const MPB = [
      [0, PBV0, 0.2, PBV1, "f"], [0.2, PBV1 - 0.2, 1.1, PBV1, "f"], [1.9, PBV1 - 0.2, PBX, PBV1, "f"],
      [0.2, PBV0, 4.4, PBV0 + 0.2, "n"], [PBX - 0.2, PBV0, PBX, 1.9, "n"], [PBX - 0.2, 5.6, PBX, PBV1, "n"],
      [1.15, 1.67, 1.3, BA, "i"], [1.15, BA, 1.3, 7.3, "i"], [0.2, 5.5, 1.15, 5.62, "i"], [0.2, 7.18, 1.15, 7.3, "i"],
    ];
    const MPA = [
      [0, BA, 0.2, PAV1, "f"], [0.2, PAV1 - 0.2, UC, PAV1, "f"], [UC, PAV1 - 0.2, PAX, PAV1, "f"],
      [PAX - 0.2, BA, PAX, BC, "n"], [PAX - 0.2, BC, PAX, PAV1 - 0.2, "n"],
      [2.45, BA, 2.6, 6.55, "i"], [UC, BC, PAX - 0.2, BC + 0.16, "c"], [UC, BC + 0.16, UC + 0.15, PAV1 - 0.2, "c"],
      [0.2, 6.3, 1.62, 6.43, "i"], [1.5, 6.43, 1.62, 9.2, "i"], [0.2, 9.2, 1.4, 9.32, "i"],
    ];
    const ordenPB = (m) => (m[4] === "f" ? 2 + prof((m[0] + m[2]) / 2, (m[1] + m[3]) / 2) * 0.5 : m[4] === "n" ? 10 + prof((m[0] + m[2]) / 2, (m[1] + m[3]) / 2) : 4 + 5 * prof((m[0] + m[2]) / 2, (m[1] + m[3]) / 2));
    const ordenPA = (m) => (m[4] === "f" ? 12 + prof((m[0] + m[2]) / 2, (m[1] + m[3]) / 2) * 0.5 : m[4] === "n" ? 18 + prof((m[0] + m[2]) / 2, (m[1] + m[3]) / 2) : m[4] === "c" ? 12.8 : 13 + 5 * prof((m[0] + m[2]) / 2, (m[1] + m[3]) / 2));
    // altura de cada muro: PB del frente (v < BA) cortada a 1,1 m salvo la medianera; PA del medio y franja del baño cortadas a 1,1 m
    const topPB = (m) => (m[3] <= BA + 0.01 && m[4] !== "f" ? Z0 + 1.1 : ZL1);
    const topPA = (m) => { if (m[4] === "f" || m[4] === "c") return ZL2; if (m[1] >= BC - 0.01 && m[0] >= UC - 0.01) return ZL2; return ZP + 1.1; };

    // 3 fundaciones y 4 contrapiso
    MPB.forEach((m, i) => put("mid", S["Fundaciones"], QB(m[0] - 0.05, m[1] - 0.05, m[2] + 0.05, m[3] + 0.05, -0.1, 0.22, { tone: "lo", crease: "none" }), { key: kq(0, (m[0] + m[2]) / 2, (m[1] + m[3]) / 2), t0: tq(S["Fundaciones"]) + (i % 6) * 0.1, g: "fundaciones" }));
    put("mid", S["Contrapiso de planta baja"], QB(0, PBV0, PBX, PBV1, 0, Z0, { tone: "mid", className: "g2", crease: "lo" }), { key: kq(1), t0: tq(S["Contrapiso de planta baja"]), g: "fundaciones" });
    // 5 mampostería PB (gris con hiladas) y su versión revocada; 15 revoque
    MPB.forEach((m, i) => { const zt = topPB(m), o = ordenPB(m), cu = (m[0] + m[2]) / 2, cv = (m[1] + m[3]) / 2, cort = zt < ZL1 - 0.01;
      const capa = cort ? QB(m[0], m[1], m[2], m[3], zt, 0.012, cap) : "";
      put("mid", S["Mampostería de planta baja"], QB(m[0], m[1], m[2], m[3], Z0, zt - Z0, { tone: "mid", className: "g2", crease: "lo" }) + QH(m[0], m[1], m[2], m[3], Z0, zt, 0.25) + capa, { key: kq(o, cu, cv, 1), t0: tq(S["Mampostería de planta baja"]) + (i % 8) * 0.12, t1: tRev, g: "pb" });
      put("mid", sRev, QB(m[0], m[1], m[2], m[3], Z0, zt - Z0, { tone: "hi", crease: "lo" }) + capa, { key: kq(o, cu, cv, 1), t0: tRev + (i % 5) * 0.08, g: "pb" }); });
    // dintel sobre la puerta trasera
    put("mid", S["Mampostería de planta baja"], QB(1.1, PBV1 - 0.2, 1.9, PBV1, 2.25, ZL1 - 2.25, { tone: "mid", className: "g3", crease: "lo" }), { key: kq(2.4), t0: tq(S["Mampostería de planta baja"]) + 1.2, g: "pb" });
    // 6 columnas (hormigón, quedan a la vista en el corte) y encadenado del fondo
    { const st = S["Columnas y encadenados"];
      [[PBX - 0.2, PBV0, Z0 + 1.1], [PBX - 0.2, 5.4, ZL1], [PBX - 0.2, PBV1 - 0.2, ZL1], [0, PBV0, ZL1]].forEach(([u, v, zt], i) =>
        put("mid", st, QB(u - 0.01, v - 0.01, u + 0.21, v + 0.21, Z0, zt - Z0, { tone: "mid", className: "g3", crease: "none" }) + (zt < ZL1 ? QB(u - 0.01, v - 0.01, u + 0.21, v + 0.21, zt, 0.014, cap) : ""),
          { key: kq(u > 1 ? 10.9 + prof(u, v) : 2.6, u, v, 1), t0: tq(st) + i * 0.15, g: "pb" }));
      put("mid", st, QB(PBX - 0.21, 5.6, PBX + 0.01, PBV1 + 0.01, ZL1 - 0.22, 0.22, { tone: "mid", className: "g3", crease: "lo" }), { key: kq(10.95), t0: tq(st) + 0.7, g: "pb" }); }
    // 7 losa de entrepiso (solo en las franjas del medio y del fondo); puntales
    { const st = S["Losa de entrepiso"];
      put("mid", st, [6.2, 8.4, 10.6].map((v) => QB(PAX - 0.25, v, PAX - 0.17, v + 0.08, Z0, ZL1 - Z0, { tone: "mid", className: "g3", crease: "none" })).join(""), { key: kq(10.97), t0: tq(st), t1: tq(S["Mampostería de planta alta"]) + 0.8, g: "entrepiso" });
      put("mid", st, QB(0, BA, PAX, PAV1, ZL1, ZP - ZL1, { tone: "mid", className: "g3", crease: "lo" }) + QL([[[PAX * 0.5, BA, ZL1], [PAX * 0.5, BA, ZP]]], { tone: "faint" }), { key: kq(11), t0: tq(st) + 0.3, g: "entrepiso" }); }
    // 8 escalera de un tramo: 16 escalones de la entrada a la losa
    { const st = S["Escalera"], n = 16, v0 = 1.67, dv = (BA - v0) / n, dz = (ZP - Z0) / n;
      let o = ""; for (let i = n - 1; i >= 0; i--) o += QB(0.2, v0 + i * dv, 1.15, v0 + (i + 1) * dv, Z0, (i + 1) * dz, { tone: "hi", className: "g1", crease: "lo" });
      put("mid", st, o, { key: kq(4 + 5 * prof(0.7, 3.5)), t0: tq(st), g: "entrepiso" }); }
    // 9 mampostería PA y revoque/pintura; 10 losa de techo; 11 cubierta sobre el dormitorio principal
    MPA.forEach((m, i) => { const zt = topPA(m), o = ordenPA(m), cu = (m[0] + m[2]) / 2, cv = (m[1] + m[3]) / 2, cort = zt < ZL2 - 0.01, ext = m[4] === "f" || m[4] === "n";
      const capa = cort ? QB(m[0], m[1], m[2], m[3], zt, 0.012, cap) : "";
      put("mid", S["Mampostería de planta alta"], QB(m[0], m[1], m[2], m[3], ZP, zt - ZP, { tone: "mid", className: "g2", crease: "lo" }) + QH(m[0], m[1], m[2], m[3], ZP, zt, 0.25) + capa, { key: kq(o, cu, cv, 3.5), t0: tq(S["Mampostería de planta alta"]) + (i % 8) * 0.12, t1: tRev, g: "pa" });
      put("mid", sRev, QB(m[0], m[1], m[2], m[3], ZP, zt - ZP, { tone: "hi", crease: "lo" }) + (ext ? QH(m[0], m[1], m[2], m[3], ZP, zt, 0.25) : "") + capa, { key: kq(o, cu, cv, 3.5), t0: tRev + 0.4 + (i % 5) * 0.08, g: "pa" }); });
    { const st = S["Losa de techo"], sc = S["Cubierta"], e = 0.15;
      put("mid", st, QB(UC, BC, PAX, PAV1, ZL2, ZR - ZL2, { tone: "mid", className: "g3", crease: "lo" }), { key: kq(19), t0: tq(st), g: "cubierta" });
      put("mid", sc, QP(rect(UC + 0.02, BC + 0.02, PAX - e, PAV1 - e), ZR + 0.01, { clase: "g1", borde: "lo" })
        + QL([8.3, 9.1, 9.9, 10.7].map((v) => [[UC + 0.02, v, ZR + 0.012], [PAX - e, v, ZR + 0.012]]), { tone: "faint" }), { key: kq(19.5), t0: tq(sc), g: "cubierta" });
      put("mid", sc, QB(PAX - e, BC, PAX, PAV1, ZR, ZPAR - ZR, { tone: "hi", crease: "lo" }) + QB(UC, PAV1 - e, PAX - e, PAV1, ZR, ZPAR - ZR, { tone: "hi", crease: "lo" })
        + QB(UC, BC, PAX, BC + 0.012, ZL2, ZR - ZL2, cap), { key: kq(19.8), t0: tq(sc) + 0.4, g: "cubierta" });
      put("mid", S["Caldera y termotanque solar"], solarA(M), { key: kq(20.5), t0: tq(S["Caldera y termotanque solar"]), g: "cubierta" }); }
    // 12 cañerías junto a la medianera (recorrido ilustrativo) y 13 pre instalación de radiadores
    { const st = S["Instalación sanitaria"];
      put("mid", st, QCyl(0.3, 5.15, 0.03, Z0, ZL1 - Z0, { tone: "mid", className: "g3" }, 10) + QCyl(0.4, 5.15, 0.03, Z0, ZL1 - Z0, { tone: "hi" }, 10), { key: kq(2.8), t0: tq(st), g: "interior" });
      const sr = S["Instalación eléctrica y calefacción"];
      put("mid", sr, [[4.6, 0.9], [2.4, 0.9]].map(([u, v]) => QB(u, v, u + 0.6, v + 0.08, Z0 + 0.15, 0.45, { tone: "hi", className: "g1", crease: "lo" })).join("") + QB(0.2, 0.8, 0.26, 1.2, 1.2, 0.4, { tone: "mid", className: "g3", crease: "none" }), { key: kq(4.3), t0: tq(sr), g: "interior" }); }
    // 17 yesería: cara interior de la medianera; 18 pisos
    { put("mid", S["Yesería y revestimientos"], QB(0.2, PBV0 + 0.2, 0.23, BA, Z0, ZL1 - Z0, { tone: "hi", className: "g1", crease: "lo" }), { key: kq(2.7), t0: tq(S["Yesería y revestimientos"]), g: "interior" });
      put("mid", S["Yesería y revestimientos"], QB(0.2, BA, 0.23, PAV1 - 0.2, ZP, ZL2 - ZP, { tone: "hi", className: "g1", crease: "lo" }), { key: kq(12.6), t0: tq(S["Yesería y revestimientos"]) + 0.4, g: "pa" });
      const sp = S["Pisos"], piso = rect(1.3, PBV0 + 0.2, PBX - 0.2, BA), pa = rect(0.2, BA, PAX - 0.2, BC);
      put("mid", sp, QP(piso, Z0 + 0.005, { clase: "g1", borde: "lo" }) + QL([...Array.from({ length: 6 }, (_, i) => [[1.3, PBV0 + 0.2 + (i + 1) * 0.65, Z0 + 0.007], [PBX - 0.2, PBV0 + 0.2 + (i + 1) * 0.65, Z0 + 0.007]]),
        ...Array.from({ length: 5 }, (_, i) => [[1.3 + (i + 1) * 0.65, PBV0 + 0.2, Z0 + 0.007], [1.3 + (i + 1) * 0.65, BA, Z0 + 0.007]])], { tone: "faint" }), { key: kq(1.5), t0: tq(sp), g: "interior" });
      put("mid", sp, QP(pa, ZP + 0.005, { clase: "g2", borde: "lo" }) + QL(Array.from({ length: 6 }, (_, i) => [[0.2, BA + (i + 1) * 0.3, ZP + 0.007], [PAX - 0.2, BA + (i + 1) * 0.3, ZP + 0.007]]), { tone: "faint" }), { key: kq(11.5), t0: tq(sp) + 0.4, g: "pa" });
      put("mid", sp, QP(rect(0.2, BC, UC, PAV1 - 0.2), ZP + 0.005, { clase: "g1", borde: "lo" }), { key: kq(11.6), t0: tq(sp) + 0.6, g: "pa" }); }
    // living: sillón, alfombra, mesa ratona, mueble de TV (planta baja, franja del frente)
    { const st = S["Cocina, placares y vestidor"];
      put("mid", st, QP(rect(2.93, 2.35, 4.82, 5.2), Z0 + 0.01, { clase: "g2", borde: "lo" }), { key: kq(1.6), t0: tq(st), g: "interior" });
      put("mid", st, QB(1.3, 2.35, 1.7, 5.1, Z0, 0.45, { tone: "mid", className: "g3", crease: "lo" }), { key: kq(4 + 5 * prof(1.5, 3.7)), t0: tq(st) + 0.2, g: "interior" });
      put("mid", st, QCyl(3.75, 3.6, 0.3, Z0, 0.4, { tone: "hi" }, 18) + QCyl(3.95, 4.1, 0.22, Z0, 0.35, { tone: "hi" }, 16), { key: kq(4 + 5 * prof(3.8, 3.8)), t0: tq(st) + 0.4, g: "interior" });
      put("mid", st, QB(4.36, 2.58, 5.0, 4.99, Z0, 0.45, { tone: "hi", className: "g1", crease: "lo" }) + QB(5.0, 2.58, 5.22, 4.99, Z0, 0.8, { tone: "hi", className: "g1", crease: "lo" })
        + QB(4.36, 2.58, 5.22, 2.78, Z0, 0.6, { tone: "hi", className: "g1", crease: "lo" }) + QB(4.36, 4.79, 5.22, 4.99, Z0, 0.6, { tone: "hi", className: "g1", crease: "lo" }), { key: kq(4 + 5 * prof(4.8, 3.8)), t0: tq(st) + 0.6, g: "interior" });
      // comedor (mesa de 6) y cocina: isla con anafe y mesada contra el fondo con bacha, bajo la losa
      const sil = (u, v) => QB(u, v, u + 0.42, v + 0.42, Z0, 0.45, { tone: "hi", className: "g1", crease: "lo" });
      put("mid", st, [3.0, 3.6, 4.2].map((u) => sil(u, 7.3)).join(""), { key: kq(4 + 5 * prof(3.8, 7.5)), t0: tq(st) + 0.1, g: "interior" });
      put("mid", st, QB(2.81, 6.35, 4.82, 7.23, Z0, 0.75, { tone: "hi", className: "g2", crease: "lo" }), { key: kq(4 + 5 * prof(3.8, 6.8)), t0: tq(st) + 0.15, g: "interior" });
      put("mid", st, [3.0, 3.6, 4.2].map((u) => sil(u, 5.85)).join(""), { key: kq(4 + 5 * prof(3.8, 6.0)), t0: tq(st) + 0.2, g: "interior" });
      put("mid", st, QB(2.07, 10.56, 5.17, 11.14, Z0, 0.9, { tone: "hi", className: "g1", crease: "lo" }) + QB(3.0, 10.68, 3.8, 11.0, Z0 + 0.9, 0.012, { tone: "lo", className: "glass", crease: "none" }), { key: kq(4 + 5 * prof(3.6, 10.9)), t0: tq(st) + 0.3, g: "interior" });
      put("mid", st, QB(2.93, 8.73, 5.17, 9.45, Z0, 0.9, { tone: "hi", className: "g1", crease: "lo" }) + QB(4.5, 8.83, 5.05, 9.35, Z0 + 0.9, 0.012, { tone: "lo", className: "dk", crease: "none" }), { key: kq(4 + 5 * prof(4.0, 9.1)), t0: tq(st) + 0.35, g: "interior" });
      put("mid", st, [3.3, 3.9].map((u) => QCyl(u, 8.4, 0.18, Z0, 0.65, { tone: "hi" }, 12)).join(""), { key: kq(4 + 5 * prof(3.6, 8.4)), t0: tq(st) + 0.4, g: "interior" });
      // vestidor de la suite y placar
      put("mid", st, QB(0.2, 6.45, 0.8, 9.18, ZP, 1.0, { tone: "mid", className: "g3", crease: "lo" }) + QB(0.2, 6.45, 0.8, 9.18, ZP + 1.0, 0.012, cap) + QL([7.3, 8.2].map((v) => [[0.8, v, ZP], [0.8, v, ZP + 1.0]]), { tone: "lo" }), { key: kq(13 + 5 * prof(0.5, 7.8)), t0: tq(st) + 0.9, g: "pa" });
      // dormitorio 2: dos camas de 0,75 × 2,00 m con cabecero contra el muro del fondo y mesa de luz
      const camas = [3.27, 4.48].map((u) => QB(u, 5.45, u + 0.74, 7.42, ZP, 0.45, { tone: "hi", className: "g1", crease: "lo" }) + QB(u + 0.08, 7.0, u + 0.66, 7.36, ZP + 0.45, 0.1, { tone: "hi", crease: "lo" })).join("");
      put("mid", st, QB(4.04, 7.05, 4.44, 7.42, ZP, 0.5, { tone: "mid", className: "g2", crease: "lo" }) + camas, { key: kq(13 + 5 * prof(4.2, 6.4)), t0: tq(st) + 1.2, g: "pa" }); }
    // 20 baño en suite: receptáculo con mampara, vanitory, inodoro y bidet
    { const st = S["Sanitarios y grifería"];
      put("mid", st, QP(rect(0.2, 9.42, 0.86, 11.1), ZP + 0.02, { clase: "g2", borde: "lo" }) + QB(0.86, 9.42, 0.9, 10.6, ZP, 1.0, { tone: "hi", className: "glass", crease: "lo" }), { key: kq(13 + 5 * prof(0.6, 10.2)), t0: tq(st), g: "pa" });
      put("mid", st, QB(0.98, 9.42, 1.72, 9.85, ZP, 0.85, { tone: "hi", className: "g1", crease: "lo" }) + QB(1.1, 9.5, 1.6, 9.78, ZP + 0.85, 0.012, { tone: "lo", className: "glass", crease: "none" }), { key: kq(13 + 5 * prof(1.35, 9.6)), t0: tq(st) + 0.3, g: "pa" });
      put("mid", st, [1.2, 1.7].map((u, i) => QB(u, 10.55, u + 0.36, 11.1, ZP, 0.42, { tone: "hi", crease: "lo" }) + (i === 0 ? QB(u, 10.9, u + 0.36, 11.1, ZP + 0.42, 0.35, { tone: "hi", crease: "lo" }) : "")).join(""), { key: kq(13 + 5 * prof(1.6, 10.8)), t0: tq(st) + 0.6, g: "pa" }); }
    // 16 aberturas: frente y lado de la cochera (las que quedan enteras)
    { const st = S["Aberturas"];
      put("mid", st, vano(M, ["PBs", 8.0, 10.3, 1.0, 2.2], 0.035, vid, true), { key: kq(10.8 + prof(PBX, 9)), t0: tq(st), g: "pb" });
      put("mid", st, vano(M, ["PAs", 8.6, 9.8, 3.75, 5.05], 0.035, vid, true), { key: kq(18.8 + prof(PAX, 9)), t0: tq(st) + 0.3, g: "pa" });
      put("mid", st, QB(PBX - 0.2, 1.9, PBX, 5.6, Z0, 0.012, { tone: "lo", className: "g3", crease: "none" }) + QB(2.0, PBV0, 4.4, PBV0 + 0.2, Z0 + 1.1, 0.012, { tone: "lo", className: "glass", crease: "none" }), { key: kq(10.85 + prof(PBX, 3)), t0: tq(st) + 0.5, g: "pb" });
      put("mid", S["Portones y puertas de ingreso"], QB(4.4, PBV0, 5.3, PBV0 + 0.06, Z0, 1.1, { tone: "lo", className: "g3", crease: "lo" }) + QB(4.4, PBV0, 5.3, PBV0 + 0.06, Z0 + 1.1, 0.012, cap), { key: kq(10.9 + prof(4.8, 0.6)), t0: tq(S["Portones y puertas de ingreso"]) + 0.4, g: "exteriores" }); }
  }
  const solarA = (M) => solarMundo(M.W(4.1, 9.6), M.s, M.zw(ZR));

  // ───────── lote: pileta, parrillero, pérgola, portón, césped y palmera ─────────
  function lote(M) {
    const { QB, QL, QP, QCyl, W, s, ancho, tipo, pil } = M, ampl = s > 1, dt = (st) => tH(st, M);
    const vP = tipo !== 2 ? 7.85 : 9.55, uP = PBX;
    // 21–22 pileta
    if (pil) {
      const w = tipo !== 2 ? [ancho - 3.07, 10.85, ancho - 1.09, 14.87] : [2.9, 13.2, 6.9, 15.2];
      const [x0, y0, x1, y1] = M.R2(...w), hp = 1.2 * s, zt = M.zw(0.02), ex = 0.3 * s, fin = dt(S["Piletas · terminadas"]) + 0.6;
      put("pad", S["Piletas · excavación"], plano(rect(x0 - ex, y0 - ex, x1 + ex, y1 + ex), zt + 0.02, { clase: "g3", borde: "lo" }) + vaso(x0 - ex, y0 - ex, x1 + ex, y1 + ex, zt + 0.02, hp, "g4", 3), { x: x0, key: 1 + kd(x0, y0) * 1e-3, t0: dt(S["Piletas · excavación"]), t1: fin });
      const bd = 0.5 * s;
      put("pad", S["Piletas · terminadas"], plano(rect(x0 - bd, y0 - bd, x1 + bd, y1 + bd), zt + 0.1, { clase: "g1", borde: "lo" }), { key: 2 + kd(x0, y0) * 1e-3, t0: dt(S["Piletas · terminadas"]) });
      put("pad", S["Piletas · terminadas"], vaso(x0, y0, x1, y1, zt + 0.11, hp, "g2", 1) + plano(rect(x0, y0, x1, y1), zt - 0.1 * s, { clase: "glass", borde: "lo" }), { key: 3 + kd(x0, y0) * 1e-3, t0: dt(S["Piletas · terminadas"]) + 0.3 });
      // escalones de ladrillo en un extremo, sobre el agua
      const [ex0, ey0, ex1, ey1] = tipo !== 2 ? M.R2(w[0], w[1], w[2], w[1] + 0.9) : M.R2(w[0], w[1], w[0] + 0.9, w[3]);
      put("pad", S["Piletas · terminadas"], plano(rect(ex0, ey0, ex1, ey1), zt - 0.08 * s, { clase: "g1", borde: "lo" }) + lines(tipo !== 2 ? [[[ex0, (ey0 + ey1) / 2, zt - 0.08 * s], [ex1, (ey0 + ey1) / 2, zt - 0.08 * s]]] : [[[(ex0 + ex1) / 2, ey0, zt - 0.08 * s], [(ex0 + ex1) / 2, ey1, zt - 0.08 * s]]], { tone: "lo" }), { key: 4 + kd(x0, y0) * 1e-3, t0: dt(S["Piletas · terminadas"]) + 0.6 });
    }
    // 23 parrillero al fondo, junto a la medianera
    {
      const st = S["Parrilleros"], c = W(0.5, 15.1, 1);
      let o = QB(0.05, 13.3, 0.92, 15.9, Z0 * 0, 0.95, { tone: "hi", className: "g1", crease: "lo" }) + QB(0.25, 13.7, 0.7, 14.3, 0.95, 0.012, { tone: "lo", className: "dk", crease: "none" });
      o += QB(0.05, 15.9, 0.92, 16.95, 0, 0.95, { tone: "mid", className: "g2", crease: "lo" }) + QB(0.15, 16.0, 0.82, 16.85, 0.95, 0.4, { tone: "lo", className: "g3", crease: "lo" })
        + QB(0.25, 16.15, 0.72, 16.7, 1.35, 1.5, { tone: "hi", crease: "lo" }) + QB(0.2, 16.1, 0.77, 16.75, 2.85, 0.08, { tone: "mid", className: "g3", crease: "none" });
      put("mid", st, o, { key: kd(...c) + (ampl ? 0 : 0), t0: dt(st) });
    }
    // 24 cochera pergolada: piso, parantes, vigas y listones; 25 portón de varillas sobre la línea de frente
    {
      const st = S["Cocheras pergoladas"], u1 = ancho - 0.12, uw = PAX + 0.02, pg = { tone: "hi", className: "g1", crease: "lo" };
      put("bed", st, QP(rect(uP, 0, ancho, vP), 0.06, { clase: "g1", borde: "lo" }) + QP(rect(0, 0, uP, PBV0), 0.06, { clase: "g1", borde: "lo" }), { x: M.c[0], key: 20, t0: dt(st) });
      const pv = tipo !== 2 ? [2.45, 5.1, 7.75] : [2.45, 5.95, 9.45];
      let o = pv.map((v) => QB(u1 - 0.05, v - 0.05, u1 + 0.05, v + 0.05, 0.06, 2.35, pg)).join("");
      o += QB(u1 - 0.06, 2.35, u1 + 0.06, vP, 2.35, 0.2, pg) + QB(uw, 2.35, u1 + 0.06, 2.47, 2.35, 0.2, pg) + QB(uw, vP - 0.12, u1 + 0.06, vP, 2.35, 0.2, pg);
      for (let v = 2.75; v < vP - 0.3; v += 0.6) o += QB(uw, v, u1 + 0.06, v + 0.08, 2.55, 0.06, { tone: "mid", className: "g3", crease: "none" });
      put("mid", st, o, { key: kd(...W((uP + ancho) / 2, (2.35 + vP) / 2, 1.5)), t0: dt(st) + 0.4 });
      const sp = S["Portones y puertas de ingreso"], ub = [uP + 0.1, (uP + ancho) / 2, ancho - 0.1], rr = { tone: "hi", className: "g1", crease: "lo" };
      let g = ub.map((u) => QB(u - 0.07, -0.07, u + 0.07, 0.07, 0.06, 1.98, rr)).join("") + QB(uP + 0.17, -0.04, ancho - 0.17, 0.04, 0.12, 0.08, rr) + QB(uP + 0.17, -0.04, ancho - 0.17, 0.04, 1.86, 0.08, rr);
      const bars = []; for (let u = uP + 0.3; u < ancho - 0.25; u += ampl ? 0.14 : 0.28) if (Math.abs(u - ub[1]) > 0.12) bars.push([[u, 0.04, 0.2], [u, 0.04, 1.86]]);
      g += QL(bars.map(([a, b]) => [[a[0], M.fila === "S" || ampl ? -0.04 : 0.04, a[2]], [b[0], M.fila === "S" || ampl ? -0.04 : 0.04, b[2]]]), { tone: "lo" });
      put("mid", sp, g, { key: kd(...W((uP + ancho) / 2, 0, 1)), t0: dt(sp) });
    }
    // 28 césped del fondo y palmera
    {
      const st = S["Parquizado"];
      put("bed", st, QP([[uP, vP], [ancho, vP], [ancho, FONDO], [0, FONDO], [0, PBV1], [uP, PBV1]], 0.05, { clase: "acc", borde: "lo" }), { x: M.c[0], key: 10, t0: dt(st) });
      const [px, py] = W(tipo !== 2 ? 3.6 : 7.6, tipo !== 2 ? 15.3 : 11.8);
      const zb = M.zw(0.05);
      put("mid", st, cyl(px, py, 0.12 * s, zb, 4.2 * s, { tone: "mid", className: "g3" }, 10) + cyl(px, py, 1.2 * s, zb + 4.2 * s, 0.3 * s, { tone: "mid", className: "acc", crease: "none" }, 18) + cyl(px, py, 0.5 * s, zb + 4.5 * s, 0.25 * s, { tone: "hi", className: "acc", crease: "none" }, 14),
        { key: kd(px, py, zb + 2.5 * s), t0: dt(st) + 0.4 });
    }
  }

  MS.forEach((M) => { casaEntera(M); lote(M); });
  casaCorte(MA); lote(MA);
  // pisos de lote (relleno del lote ampliado)
  put("ground", S["Movimiento de suelos"], plano(rect(XA, YA, XA + 11.08 * SA, YA + FONDO * SA), ZA + 0.02, { tono: 1, borde: "lo" }), { t0: tAt(S["Movimiento de suelos"]) + 1.0, key: 20 });

  // ---- 26 calle interna: adoquines, vereda del lado norte, cantero al fondo ----
  {
    const st = S["Calle interna"];
    put("bed", st, plano(rect(0, YS, LX, YAD), 0.07, { clase: "g3", borde: "lo" }), { x: 40, key: 30, t0: tAt(st) });
    const ad = []; for (let y = YS + 0.6; y < YAD - 0.3; y += 0.6) ad.push([[0, y, 0.08], [LX - 1.9, y, 0.08]]);
    for (let x = 1.5; x < LX - 2; x += 1.5) ad.push([[x, YS, 0.08], [x, YAD, 0.08]]);
    put("bed", st, lines(ad, { tone: "faint" }) + poli(rect(LX - 1.9, YS + 0.6, LX, YAD - 0.6), 0.08, { tone: "lo" }, true), { x: 40, key: 31, t0: tAt(st) + 0.5 });
    put("bed", st, plano(rect(0, YAD, LX, YN), 0.1, { clase: "g1", borde: "lo" }), { x: 40, key: 32, t0: tAt(st) + 0.8 });
    put("mid", st, box(LX - 1.9, YS + 0.6, 1.8, YAD - YS - 1.2, 0.07, 0.3, { tone: "hi", className: "g1", crease: "lo" }), { key: kd(LX - 1, 20.6, 0.2), t0: tAt(st) + 1.0 });
  }
  // ---- 27 acceso: portón vehicular, puerta peatonal y cámaras; canteros a los lados ----
  {
    const st = S["Acceso y seguridad"], rr = { tone: "hi", className: "g1", crease: "lo" };
    let o = [YS, YAD, YN].map((y) => box(-0.1, y - 0.12, 0.24, 0.24, 0.04, 2.2, { tone: "mid", className: "g3", crease: "lo" })).join("");
    o += box(-0.04, YS + 0.12, 0.08, YAD - YS - 0.24, 0.12, 0.08, rr) + box(-0.04, YS + 0.12, 0.08, YAD - YS - 0.24, 1.9, 0.08, rr) + box(-0.04, YAD + 0.12, 0.08, YN - YAD - 0.24, 0.12, 0.08, rr) + box(-0.04, YAD + 0.12, 0.08, YN - YAD - 0.24, 1.9, 0.08, rr);
    const bars = []; for (let y = YS + 0.35; y < YAD - 0.2; y += 0.3) bars.push([[0.04, y, 0.2], [0.04, y, 1.9]]); for (let y = YAD + 0.3; y < YN - 0.2; y += 0.3) bars.push([[0.04, y, 0.2], [0.04, y, 1.9]]);
    o += lines(bars, { tone: "lo" });
    put("mid", st, o, { key: kd(0, 21, 1), t0: tAt(st) + 0.6 });
    put("mid", st, [[1.0, YS - 0.6], [1.0, YN + 0.6]].map(([x, y]) => box(x - 0.12, y - 0.12, 0.24, 0.24, 0.04, 0.1, { tone: "lo", crease: "none" }) + cyl(x, y, 0.06, 0.14, 3.2, { tone: "mid", className: "dk" }, 10) + box(x - 0.1, y - 0.18, 0.5, 0.36, 3.34, 0.26, { tone: "hi", className: "g2", crease: "lo" })).join(""), { key: kd(1, 21, 2), t0: tAt(st) + 1.2 });
  }
  // ---- 28 canteros del acceso ----
  {
    const st = S["Parquizado"];
    put("bed", st, plano(rect(0, 0, 5.0, YS), 0.06, { clase: "acc", borde: "lo" }) + plano(rect(0, YN, 4.89, LY), 0.06, { clase: "acc", borde: "lo" }), { x: 5, key: 11, t0: tAt(st) });
    const arb = [[2.4, 3.0], [2.4, 8.5], [2.4, 14.0], [2.4, 29.0], [2.4, 34.5], [2.4, 40.0]];
    arb.sort((a, b) => kd(...a) - kd(...b)).forEach(([x, y]) => put("mid", st, cyl(x, y, 0.12, 0.06, 4.0, { tone: "mid", className: "g3" }, 10) + cyl(x, y, 1.3, 4.0, 0.3, { tone: "mid", className: "acc", crease: "none" }, 18) + cyl(x, y, 0.55, 4.3, 0.25, { tone: "hi", className: "acc", crease: "none" }, 14), { key: kd(x, y, 2.5), t0: tAt(st) + 0.6 }));
  }
  // ---- 29 luminarias sobre la vereda ----
  {
    const st = S["Luminarias exteriores"];
    for (let x = 8; x < 88; x += 11.2) put("mid", st, box(x - 0.1, YAD + 0.55, 0.2, 0.2, 0.1, 0.06, { tone: "lo", crease: "none" }) + cyl(x, YAD + 0.65, 0.05, 0.16, 3.0, { tone: "mid", className: "dk" }, 10) + box(x - 0.18, YAD + 0.47, 0.36, 0.36, 3.16, 0.14, { tone: "hi", crease: "lo" }), { key: kd(x, YAD + 0.65, 1.5), t0: tAt(st, x) });
  }
  // ---- 30 entrega: autos en las cocheras ----
  {
    const st = S["Entrega"];
    const auto = (x, y, s = 1, z = 0) => box(x - 0.9 * s, y - 2.3 * s, 1.8 * s, 4.6 * s, z + 0.12 * s, 0.7 * s, { tone: "mid", className: "g3" }) + box(x - 0.85 * s, y - 1.0 * s, 1.7 * s, 2.1 * s, z + 0.82 * s, 0.6 * s, { tone: "hi", className: "glass", crease: "lo" });
    // bajo la pérgola: se pintan antes que ella (clave de la pérgola menos un poco)
    const kp = (M) => kd(...M.W((PBX + M.ancho) / 2, (2.35 + 7.85) / 2, 1.5)) - 0.5;
    [2, 6, 11, 13].forEach((n, i) => { const M = MS.find((m) => m.n === n), p = M.W((PBX + M.ancho) / 2 + 0.2, 4.8); put("mid", st, auto(p[0], p[1]), { key: kp(M), t0: tAt(st) + 0.4 + i * 0.25 }); });
    const p = MA.W((PBX + MA.ancho) / 2 + 0.2, 4.8, 0); put("mid", st, auto(p[0], p[1], SA, ZA), { key: kp(MA), t0: tAt(st) + 1.4 });
  }

  // ---- vehículos: circulan por la calle interna (y = 20,6) ----
  const veh = {};
  const rueda = (x, r = 0.5) => Sd(G.disc(0, 0.3, r, G.frameAlong([x, 0.95, r], [0, 1, 0]), P), { tone: "lo" });
  veh.retro = box(-2.4, -1.1, 4.4, 2.2, 0.45, 0.8, { tone: "mid" }) + box(-1.0, -0.9, 1.8, 1.6, 1.25, 1.5, { tone: "hi", crease: "lo" }) + T.bar([1.4, 0, 1.6], [3.6, 0, 2.6], 0.3, 0.3, [0, 1, 0], { tone: "mid" }) + T.bar([3.6, 0, 2.6], [4.4, 0, 0.6], 0.25, 0.25, [0, 1, 0], { tone: "mid" })
    + box(4.0, -0.5, 0.8, 1.0, 0.2, 0.5, { tone: "lo", className: "dk" }) + box(-3.2, -1.0, 0.8, 2.0, 0.2, 0.6, { tone: "lo", className: "dk" }) + rueda(-1.6, 0.55) + rueda(1.2, 0.55);
  veh.mixer = box(-4.6, -1.2, 9, 2.4, 0.7, 0.6, { tone: "lo" }) + Sd(G.solidOf([[0, 0.5], [0.6, 1.2], [3.4, 1.2], [5.0, 0.6], [5.1, 0.01]], G.frameAlong([-1.9, 0, 2.2], unit([1, 0, 0.3])), P), { tone: "hi" }) + box(-4.6, -1.2, 2.2, 2.4, 1.3, 2.0, { tone: "hi", crease: "lo" }) + rueda(-3.6) + rueda(2.2) + rueda(3.4);
  veh.ladrillos = box(-4.2, -1.2, 8.6, 2.4, 0.7, 0.4, { tone: "lo" }) + box(-4.2, -1.2, 2.2, 2.4, 1.1, 1.9, { tone: "hi", crease: "lo" }) + [-1.6, 0.4, 2.4].map((x) => box(x, -0.9, 1.6, 1.8, 1.1, 1.0, { tone: "mid", className: "g2", crease: "lo" })).join("") + rueda(-3.2) + rueda(2.4) + rueda(3.6);
  veh.pick = box(-2.6, -0.95, 5.2, 1.9, 0.45, 0.75, { tone: "mid", className: "g3" }) + box(-1.0, -0.9, 1.9, 1.8, 1.2, 0.75, { tone: "hi", className: "glass", crease: "lo" }) + rueda(-1.7, 0.42) + rueda(1.7, 0.42);
  // por el lado sur de la calle; con las plantas altas ya levantadas (que en pantalla tapan la calle) solo en el hueco entre las casas 14 y 13
  const YV = 18.6;
  const TR = [["retro", "Movimiento de suelos", 4, 80, 0.8], ["mixer", "Fundaciones", 4, 60, 0.7], ["ladrillos", "Mampostería de planta baja", 4, 50, 0.6], ["mixer", "Losa de entrepiso", 4, 70, 0.7],
    ["ladrillos", "Mampostería de planta alta", 34.6, 36.0, 0.6], ["mixer", "Losa de techo", 34.6, 36.0, 0.7], ["retro", "Piletas · excavación", 33.6, 36.0, 0.7], ["pick", "Entrega", 32.8, 37.6, 0.8]];
  const tracks = TR.map(([v, st, x0, x1, fr]) => { const i = S[st]; return { v, y: YV, x0, x1, t0: START[i], t1: START[i] + STEPS[i][2], a: START[i] + 0.12, b: START[i] + 0.12 + STEPS[i][2] * fr }; });
  const vx = k.axisVector(P, [1, 0, 0]), vy = k.axisVector(P, [0, 1, 0]), vz = k.axisVector(P, [0, 0, 1]);
  return { P, base: base.join(""), parts, veh, tracks, vx, vy, vz, largo: 95, START, TOTAL, width, height };
}
