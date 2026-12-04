// Álamos Club en estilo anatomy: el club deportivo y recreativo lindero a Álamos de Añelo armándose por rubros de obra,
// con el quincho (parrilleros, vestuarios y vivienda del intendente) en corte: muros de bloque, cerchas tridimensionales
// a la vista y chapa solo sobre la vivienda.
// Marco del club: x a lo largo de los 90 m (hacia la Ruta 17, que es el norte del plano), y hacia el barrio.
// Implantación medida sobre el «Plano general Álamos» (10/11/2026) a 24 px por metro, comprobado con las cotas de 90,00 y
// 47,74 m; el club está girado 4,85° respecto del barrio, por eso el borde del lado del barrio y su calle quedan oblicuos.
// Quincho: «Fachada Quincho», «DINTELES + FACHADA» (lámina 14), «CUBIERTA METALICA 01» (lámina 07), «DESARROLLO
// PARRILLERO 02» (lámina 11) y cuantías de «Hormigon». Canchas: «Columnas de iluminacion». Pileta: «PISCINA LAM01-03».
// Garita: «Ingreso garita 01-02». Tareas: programación del club y pedidos de cotización (solo tareas y cantidades).
// Sin precios, montos ni avances. Lo que no figura en esas fuentes va en DEDUCIDAS / SIN_DATO.
import { k, G, tiempos, herramientas, piezas, unit } from "./comun.mjs";

export const ID = "alamos-club", TITULO = "Álamos Club";
export const ACENTO = "#163B2D", ACENTO_CARAS = ["#8EA59E", "#5E7A72"];      // verdes de Álamos (a confirmar con la marca del club)
export const ETIQUETA = "Álamos Club: club deportivo y recreativo lindero a Álamos de Añelo, armándose por rubros de obra, con el quincho y los vestuarios en corte.";
export const VISTA = { w: 1600, h: 720 };
export const TRAZO = 0.7;

export const STEPS = [
  ["Replanteo", "Lote de unos 5.000 m²: 90 m de fondo y frentes de 47,74 y 56,88 m.", 2.4],
  ["Retiro de álamos", "Se retiran los álamos del sector del club antes de mover suelos.", 2.2],
  ["Movimiento de suelos", "Nivelación del predio y excavación de cimientos; volumen sin dato.", 2.4],
  ["Canal técnico", "Zanja del canal técnico con las instalaciones primarias de electricidad, gas y agua.", 2.6],
  ["Quincho · bajo piso", "Infraestructura sanitaria y eléctrica bajo piso, antes de hormigonar.", 2.4],
  ["Quincho · vigas de fundación", "Vigas de fundación: 27,35 m³ de hormigón y 1.498 kg de acero.", 2.6],
  ["Quincho · platea", "Platea de 182,36 m²: 27,35 m³ de hormigón y 2.167 kg de acero.", 2.6],
  ["Quincho · mampostería", "Bloque de cemento de 20 × 20 × 38 cm, girado; muros de 2,20 m.", 3.2],
  ["Quincho · encadenados", "Encadenado en bloque U hasta +2,60 m; dinteles de tubo 80 × 80 × 2,0 mm.", 2.6],
  ["Quincho · cerchas", "3 cerchas tridimensionales: 125 tubos de 80 × 80 × 2,5 mm y 21 barras de Ø 3/8\".", 3.4],
  ["Quincho · chapa y aislación", "Chapa sobre la estructura y celulosa proyectada; cubierta de 24,32 × 10,92 m.", 2.6],
  ["Quincho · isla de parrilleros", "Isla de 4,75 × 0,82 m con 2 parrillas, mesada a +0,80 m y tejuela refractaria.", 2.8],
  ["Quincho · campana y tirajes", "Campana de chapa galvanizada plegada y 2 tirajes de 1,50 m sobre la cubierta.", 2.4],
  ["Vestuarios · artefactos", "7 inodoros, 4 mingitorios, 7 duchas y 3 bachas.", 2.6],
  ["Vestuarios · boxes y vidrio", "6 boxes de ducha y 6 de inodoro, con divisorios y cerramiento de vidrio.", 2.6],
  ["Quincho · puertas y aberturas", "Puertas corredizas galponeras metálicas y aberturas de aluminio línea Módena.", 2.4],
  ["Quincho · pintura", "Pintura texturada exterior y pintura interior.", 2.2],
  ["Vivienda del intendente", "Baño, cocina con mesada de granito, termotanque de 50 L y cielorraso.", 2.4],
  ["Biodigestor y pozo absorbente", "Biodigestor de 3.000 L, pozo con aros de 1,60 × 1,00 m y 18 m de caño de Ø 110 mm.", 2.4],
  ["Sala de máquinas", "Cisterna de 2.000 L enterrada, bomba presurizadora y termotanque de 200 L.", 2.4],
  ["Pileta · excavación", "Excavación del vaso, de 16,70 m de largo.", 2.4],
  ["Pileta · hormigón", "Vigas, losas y muros de hormigón H30: unos 145 m³.", 2.8],
  ["Pileta · terminada", "Pileta de 225 m², con solárium y sala de filtros al costado.", 2.6],
  ["Canchas de fútbol", "2 canchas de 32,10 × 18,40 m, con campo de 30,10 × 16,00 m de césped sintético.", 3.0],
  ["Canchas de fútbol · cerco", "Postes de hormigón y tejido, con portón.", 2.4],
  ["Canchas de fútbol · iluminación", "8 columnas de 7,90 m sobre bases de 1,70 × 1,70 × 0,80 m; 16 reflectores de 300 W.", 2.8],
  ["Canchas de paddle", "2 canchas de 10 × 20 m con vidrio y malla.", 2.8],
  ["Gimnasio", "Gimnasio de unos 12 × 22 m, junto a las canchas.", 2.4],
  ["Recepción y oficinas", "Recepción, baños públicos y del personal, oficinas y depósito.", 2.6],
  ["Restaurante y SUM", "Edificio de unos 17,8 × 53,6 m: módulo reubicado y ampliación.", 3.0],
  ["Estacionamiento", "12 cocheras y 7 lugares de motos sobre la Ruta 17; pasillo de canchas.", 2.6],
  ["Ingreso con garita", "Garita de 2,10 × 5,60 m con escritorio, kitchenette y baño; barreras en los dos carriles.", 2.6],
  ["Cerco perimetral", "Tejido con mediasombra en el perímetro del club.", 2.4],
  ["Club en funcionamiento", "2 canchas de fútbol, 2 de paddle, pileta, gimnasio, quincho con parrilleros, restaurante y SUM.", 3.4],
];
const { START, TOTAL, S } = tiempos(STEPS);

export const GROUPS = [
  ["terreno", "Predio e infraestructura", "Lote de unos 5.000 m², canal técnico, estacionamiento, garita y cerco."],
  ["fundaciones", "Quincho · fundaciones", "Vigas de fundación y platea de 182,36 m²: 58,27 m³ de hormigón y 4.219 kg de acero en total."],
  ["muros", "Quincho · muros", "Bloque de cemento de 20 × 20 × 38 cm, encadenados en bloque U, dinteles de tubo y aberturas."],
  ["interior", "Quincho · parrilleros y vestuarios", "Isla de parrilleros de 4,75 m, 6 boxes de ducha y 6 de inodoro, vivienda del intendente."],
  ["cubierta", "Quincho · cubierta", "3 cerchas tridimensionales de tubo 80 × 80 × 2,5 mm, chapa y celulosa proyectada."],
  ["pileta", "Pileta", "Pileta de 225 m² de hormigón H30, solárium y sala de filtros."],
  ["canchas", "Canchas", "2 canchas de fútbol de césped sintético con 8 columnas de luz y 2 canchas de paddle."],
  ["edificios", "Edificios", "Gimnasio, recepción con oficinas y depósito, y edificio de restaurante y SUM."],
];
export const EXPLODE = { fundaciones: [0, 0, -1.5], interior: [0, 0, 3], muros: [0, 0, 7], cubierta: [0, 0, 13] };
const grupoDe = (step) => {
  if (step <= 4) return "terreno"; if (step <= 6) return "fundaciones"; if (step <= 8) return "muros"; if (step <= 10) return "cubierta";
  if (step <= 14) return "interior"; if (step <= 16) return "muros"; if (step === 17) return "interior"; if (step <= 19) return "terreno";
  if (step <= 22) return "pileta"; if (step <= 26) return "canchas"; if (step <= 29) return "edificios"; return "terreno";
};

export const TIRA = [0, 3, 6, 9, 13, 21, 25, 33];
export const CORTE = "El quincho, en corte: muros de bloque, cerchas tridimensionales sin chapa sobre el parrillero y los vestuarios, con el cierre hacia la pileta cortado a 1,1 m y los vestuarios a 0,6 m.";
export const FICHA = [
  ["Superficie", "5.000 m²", "Lote lindero a Álamos de Añelo"],
  ["Estado", "En ejecución", "Ficha publicada"],
  ["Fútbol", "2 canchas", "Césped sintético"],
  ["Paddle", "2 canchas", "Vidrio y malla"],
  ["Pileta", "225 m²", "Plano general"],
  ["Quincho", "Parrilleros", "Con vestuarios"],
];
export const FUENTES = [
  "Implantación del club (canchas, gimnasio, paddle, quincho, pileta, recepción, restaurante, estacionamiento y garita): «2026-11-11_Masterplan Club alamos.pdf» (Plano general Álamos, 10/11/2026), medido a 24 px por metro con las cotas de 90,00 y 47,74 m.",
  "Lote y estacionamiento (90,00 m de fondo, frentes de 47,74 y 25,46 + 31,42 m, cocheras de 6,19 m): «Club completo vista de planta.pdf».",
  "Quincho, vestuarios y vivienda (pasaje de 2,20 m, 6 duchas, 6 inodoros, puertas galponeras, celosía, bloque de 20 × 20 × 38 cm, encadenado a +2,60 m, dinteles de tubo 80 × 80 × 2,0): «Fachada Quincho.pdf» y «DINTELES + FACHADA ACUTALIZADO.pdf» (lámina 14).",
  "Cubierta (24,32 m de largo, cerchas tridimensionales de 0,52 m, materiales: 125 tubos de 80 × 80 × 2,5, 10 de 40 × 80 × 2,0 y 21 barras de Ø 3/8\"): «CUBIERTA METALICA 01.pdf» (lámina 07).",
  "Parrilleros (4,75 × 0,82 m, mesada a +0,80, tejuela refractaria, campana de chapa galvanizada, tirajes de 1,50 m): «DESARROLLO PARRILLERO 02.pdf» (lámina 11).",
  "Hormigón del quincho (platea 182,36 m² y 27,35 m³; vigas 27,35 m³; total 58,27 m³ y 4.219 kg de acero): «Hormigon.pdf» (cuantías de obra).",
  "Canchas de fútbol (32,10 × 18,40 m, campo de 30,10 × 16,00 m, columnas a 7,53 m del centro, bases de 1,70 × 1,70 × 0,80 m, columnas de 1,5 + 2,6 + 3,8 m): «Columnas de iluminacion.pdf».",
  "Pileta (hormigón H30, unos 145 m³): «PISCINA LAM02.pdf»; superficie de 225 m² y largo de 16,70 m: plano general.",
  "Garita (2,10 × 5,60 m, escritorio, kitchenette, baño, carriles de 4,66 y 3,11 m): «Ingreso garita 01.pdf» y «Ingreso garita 02.pdf».",
  "Tareas por rubro: «CLUB ALAMOS - PROGRAMACIÓN.xlsx». Cantidades de artefactos, biodigestor, sala de máquinas, reflectores y cable: pedido de cotización del quincho y presupuestos de obra eléctrica, sala de máquinas y sistema cloacal (solo tareas y cantidades).",
  "Fotos de obra de marzo a noviembre de 2026 (retiro de álamos, cerco y césped de las canchas, paddle, cerchas, mesada, pintura, celosía y perímetro): carpeta 05 Fotos de obra.",
  "Superficie, estado y programa: ficha publicada en la web.",
];
export const DEDUCIDAS = [
  "Escala de la implantación: 24 px por metro sobre el plano general, comprobada con las cotas de 90,00 y 47,74 m. El club se dibuja en su propio eje; respecto del barrio está girado 4,85° (medido sobre los bordes de las canchas), por eso el borde del barrio y su calle quedan oblicuos.",
  "El lote medido da unos 5.380 m²; la ficha dice 5.000 m².",
  "Quincho: 9,8 × 23,7 m de muros (plano general y lámina 14); la cubierta de 24,32 m se toma de la lámina 07 y su ancho de 10,92 m sumando las cotas transversales (60 + 52 + 448 + 52 + 368 + 52 + 60 cm).",
  "Ubicación interior del quincho (pasaje, duchas, inodoros, vivienda): medida en la lámina 14 a 77 px por metro.",
  "Orientación del quincho: la lámina 14 llama «sur» a la fachada larga ciega (con la celosía en la punta de la vivienda); con el norte del plano general, que apunta hacia la Ruta 17, esa fachada mira a las canchas de fútbol y el quincho se abre hacia la pileta.",
  "Quincho ampliado en corte: cierre del quincho hacia la pileta cortado a 1,1 m, muros y boxes de los vestuarios cortados a 0,6 m y sin los divisorios de inodoros, para que se vean los artefactos; la chapa queda solo sobre la vivienda. En la implantación el quincho se dibuja entero.",
  "Despiece de chapa en los techos del gimnasio, la recepción y el restaurante: ilustrativo, cada 1 m.",
  "Columnas de luz: 4 por cancha según la lámina de columnas (8 en total); 2 reflectores por columna dan los 16 reflectores del presupuesto.",
  "Arcos de fútbol de 3 × 2 m, según las fotos de obra.",
  "Paddle: canchas de 10 × 20 m dentro de recintos de 12 × 20,9 m medidos en el plano general; vidrio de 3 m en fondos y esquinas, según las fotos.",
  "Pileta: espejo de 13,47 × 16,70 m (225 m² ÷ 16,70 m).",
  "Altura de gimnasio, recepción y restaurante: 3,2 m, igual a la del quincho; la ampliación del restaurante, 3,0 m.",
  "Garita orientada a lo largo de la calle, sobre la isleta de 0,30 m, con 2,6 m de alto.",
  "Álamos existentes antes de la limpieza y cortina de álamos en los bordes: posiciones ilustrativas, según las fotos.",
];
export const SIN_DATO = [
  "Volumen de movimiento de suelos.",
  "Profundidad de la pileta (se dibuja de 1,5 m).",
  "Alturas del gimnasio, la recepción, el restaurante y la garita.",
  "Tipo de chapa de la cubierta del quincho.",
  "Altura del cerco de las canchas (se dibuja de 2 m) y de las columnas de luz de paddle (6 m).",
  "Ubicación de los mingitorios, del biodigestor y del pozo absorbente (se dibujan junto a la vivienda).",
  "Interior del gimnasio, la recepción y el restaurante.",
  "Fechas de inicio y de fin de cada rubro.",
];

// ───────── geometría del club (metros, marco del club) ─────────
const LOTE = [[0, 0], [100.8, 1.3], [106.6, 57.26], [-0.6, 47.75]];
const ys = (x) => 47.75 + (x + 0.6) * 0.08916;                               // borde del lado del barrio (oblicuo)
const R = [[100.8, 1.3], [104.35, 23.41], [105.88, 42.35], [106.6, 57.26]];   // borde sobre la Ruta 17
const xr = (y) => { for (let i = 0; i < R.length - 1; i++) { const a = R[i], b = R[i + 1]; if (y <= b[1] || i === R.length - 2) return a[0] + ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1]); } };
const FN = { x0: 3.85, y0: 1.9, x1: 35.95, y1: 20.3 }, FS = { x0: 3.9, y0: 28.1, x1: 36.0, y1: 46.5 };
const GYM = [38.95, 0.6, 51.05, 22.5], PADS = [[53.0, 1.9, 65.0, 22.8], [66.6, 1.9, 78.6, 22.8]];
const PAS = [1.5, 22.9, 79.5, 26.6];                                          // pasillo de canchas sobre el canal técnico
const Q = { x0: 39.8, y0: 26.9, x1: 49.6, y1: 50.6 }, ROOF = { x0: 39.24, y0: 26.59, x1: 50.16, y1: 50.91 };
const DECK = [51.6, 28.5, 70.6, 52.0], AGUA = [55.3, 34.0, 68.77, 50.7], HP = 1.5;
const RECEP = [72.4, 27.4, 77.8, 54.2], RESTO = [79.7, 1.2, 97.5, 54.8];
const rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
const CALLE = 8.0;

export function build({ width = 1600, height = 720, azimuth = 70, elevation = 36, pad = 14 } = {}) {
  const LOT = { x: -7, y: -6, w: 158, d: 80, r: 3 };
  const P = k.fitProjection([...k.boxCorners(LOT, -3, 0), [0, 1, 9], [60, 1, 6], [100, 1, 4]], width, height, { pad, azimuth, elevation });
  const T = herramientas(P);
  const { at, Sd, Ln, D_, depth, box, bar, lines, poli, cyl, cono, plano, cajaGirada } = T;
  const LAYER = { ground: -9e6, bed: -8e6, pad: -7e6, marks: -6e6, mid: 0, top: 8e6 };
  const { parts, put, tAt } = piezas({ STEPS, START, LAYER, grupoDe, largo: 110 });
  const kd = (x, y, z = 0) => depth([x, y, z]);
  const vid = { tone: "lo", className: "glass", crease: "none" }, osc = { tone: "lo", className: "dk", crease: "none" };
  // cara plana cualquiera (vertical o inclinada) con borde
  const cara = (pts, { tono = 1, clase = "", borde = "lo" } = {}) => { const d = k.pathOf(pts.map(at), true);
    return `<g class="iso-solid${clase ? " " + clase : ""}"><path class="iso-fill" d="${d}"/><path class="iso-shade" data-shade="${tono}" d="${d}"/>${borde ? `<path class="iso-line iso-edge" data-tone="${borde}" d="${d}"/>` : ""}</g>`; };
  // rayas paralelas a x dentro de un polígono convexo, de borde a borde
  const rayasX = (poly, y0, y1, paso, z) => { const out = [];
    for (let y = y0; y <= y1 + 1e-6; y += paso) { const xs = [];
      for (let i = 0; i < poly.length; i++) { const a = poly[i], b = poly[(i + 1) % poly.length]; if ((a[1] - y) * (b[1] - y) < 0) xs.push(a[0] + ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1])); }
      if (xs.length >= 2) out.push([[Math.min(...xs), y, z], [Math.max(...xs), y, z]]); }
    return out; };
  // recorta un polígono a la franja y0 ≤ y ≤ y1
  const franjaY = (p, y0, y1) => { const sw = p.map(([x, y]) => [y, x]); const c = clipX(sw, y0, y1); return c.map(([a, b]) => [b, a]); };
  function clipX(p, x0, x1) {
    const corte = (pol, dentro, cruce) => { const o = []; for (let i = 0; i < pol.length; i++) { const a = pol[i], b = pol[(i + 1) % pol.length], ia = dentro(a), ib = dentro(b); if (ia) o.push(a); if (ia !== ib) o.push(cruce(a, b)); } return o; };
    const enX = (x) => (a, b) => { const t = (x - a[0]) / (b[0] - a[0]); return [x, a[1] + (b[1] - a[1]) * t]; };
    let o = corte(p, (q) => q[0] >= x0, enX(x0)); if (o.length < 3) return [];
    o = corte(o, (q) => q[0] <= x1, enX(x1)); return o.length < 3 ? [] : o;
  }

  // ---- base: placa con regla; Ruta 17, calle del barrio ----
  const base = [];
  base.push(`<path class="iso-halo" d="${k.haloOf(LOT, -4.4, 2.4, P)}"/>`);
  for (const [x, y] of k.corners(LOT, 6).sort((a, b) => kd(...a) - kd(...b))) base.push(Sd(k.cylinder(x, y, 2.6, -4.4, 1.4, P, 24), { tone: "lo" }));
  base.push(Sd(k.slabOf(LOT, -3, 3, P, 8, 0.5), { tone: "mid" }), Ln(k.planOutline(k.insetPlan(LOT, 2.2), 0, P, 8), { tone: "lo" }));
  { const yr = LOT.y + LOT.d - 4.6, t = k.topTicks(-4, 148, 5, 4, yr, 0.1, [0.9, 3.2], P);
    base.push(Sd(k.slabOf({ x: -5, y: yr, w: 154, d: 3.2, r: 0.4 }, 0, 0.1, P, 2), { tone: "lo", crease: "none" }), Ln(t.minor, { tone: "lo" }), Ln(t.major, { tone: "mid" }));
    base.push(D_(k.corners(LOT, 2).map(([x, y]) => at([x, y, 0])), { size: 0.8 })); }
  // Ruta 17: carril de 7,3 m paralelo al borde del lote, con banquina
  const xrE = (y) => (y < R[0][1] ? R[0][0] + (y - R[0][1]) * 0.16 : y > R.at(-1)[1] ? R.at(-1)[0] + (y - R.at(-1)[1]) * 0.048 : xr(y));
  const yR0 = LOT.y + 2.3, yR1 = LOT.y + LOT.d - 6.3, ruta = [], rutaB = [];
  for (let y = yR0; y <= yR1 + 0.01; y += (yR1 - yR0) / 12) { ruta.push([xrE(y) + 3.2, y]); rutaB.push([xrE(y) + 10.5, y]); }
  base.push(plano([...ruta, ...rutaB.slice().reverse()], 0.03, { clase: "g4", borde: "lo" }));
  base.push(lines(ruta.slice(0, -1).map((p, i) => [[(p[0] + rutaB[i][0]) / 2, p[1], 0.05], [(ruta[i + 1][0] + rutaB[i + 1][0]) / 2, ruta[i + 1][1], 0.05]]), { tone: "hi", dashed: true }));
  // calle del barrio (8 m, alineada al barrio) y borde del barrio
  const xc0 = LOT.x + 2.3, xc1 = xrE(ys(106) + 4) + 3.2;
  const CALLEP = [[xc0, ys(xc0) + 0.3], [xc1, ys(xc1) + 0.3], [xc1, ys(xc1) + 0.3 + CALLE], [xc0, ys(xc0) + 0.3 + CALLE]];
  base.push(plano(CALLEP, 0.03, { clase: "g4", borde: "lo" }));
  base.push(plano([[xc0, ys(xc0) + 8.9], [xc1, ys(xc1) + 8.9], [xc1, ys(xc1) + 10.1], [xc0, ys(xc0) + 10.1]], 0.04, { tono: 2, borde: "lo" }));
  base.push(plano(LOTE, 0.04, { tono: 2, borde: "mid" }));

  // ---- 0 Replanteo: estacas en el lote y en los edificios, contornos a trazos ----
  {
    const st = S["Replanteo"], fuera = START[S["Canal técnico"]] + 1;
    const est = [...LOTE, [Q.x0, Q.y0], [Q.x1, Q.y0], [Q.x1, Q.y1], [Q.x0, Q.y1], [AGUA[0], AGUA[1]], [AGUA[2], AGUA[3]], [FN.x0, FN.y0], [FS.x1, FS.y1], [RESTO[0], RESTO[1]], [RESTO[2], RESTO[3]]];
    est.forEach(([x, y], i) => put("mid", st, box(x - 0.25, y - 0.25, 0.5, 0.5, 0.04, 1.4, { tone: "hi" }), { key: kd(x, y, 0.7), t0: tAt(st, x) + (i % 5) * 0.1, t1: fuera }));
    put("marks", st, poli(LOTE, 0.1, { tone: "lo", dashed: true }, true) + poli(rect(Q.x0, Q.y0, Q.x1, Q.y1), 0.1, { tone: "lo", dashed: true }, true) + poli(rect(...AGUA), 0.1, { tone: "lo", dashed: true }, true)
      + poli(rect(FN.x0, FN.y0, FN.x1, FN.y1), 0.1, { tone: "lo", dashed: true }, true) + poli(rect(FS.x0, FS.y0, FS.x1, FS.y1), 0.1, { tone: "lo", dashed: true }, true) + poli(rect(...RESTO), 0.1, { tone: "lo", dashed: true }, true), { x: 0, frac: 0.2, t1: fuera });
  }
  // ---- 1 Retiro de álamos (los que había en el sector; ilustrativo) ----
  {
    const st = S["Retiro de álamos"], arb = [[14, 12], [22, 31], [30, 40], [45, 15], [58, 34], [64, 9], [86, 20], [90, 44], [72, 50], [8, 38]];
    arb.sort((a, b) => kd(...a) - kd(...b)).forEach(([x, y], i) => put("mid", st, cono(x, y, 0.04, 1.3, 9, { tone: "mid", crease: "none" }), { key: kd(x, y, 4), t0: 0.3, t1: tAt(st, x) + 0.2 + (i % 3) * 0.15 }));
  }
  // ---- 2 Movimiento de suelos: relleno compactado por franjas ----
  {
    const st = S["Movimiento de suelos"];
    for (let i = 0; i < 6; i++) { const p = franjaY(LOTE, -1 + i * 10, 9 + i * 10); if (p.length < 3) continue;
      put("ground", st, plano(p, 0.06, { tono: 1 }), { t0: tAt(st) + i * 0.25, key: i }); }
    put("ground", st, lines(rayasX(LOTE, 2, 46, 4, 0.08), { tone: "faint" }), { t0: tAt(st) + 1.6, key: 9, t1: START[S["Canal técnico"]] + 2 });
  }
  // ---- 3 Canal técnico: zanja, caños y cables; después lo tapa el pasillo ----
  {
    const st = S["Canal técnico"], [x0, , x1] = PAS, y0 = 24.15, y1 = 25.35;
    for (let i = 0; i < 6; i++) { const a = x0 + ((x1 - x0) * i) / 6, b = x0 + ((x1 - x0) * (i + 1)) / 6;
      put("bed", st, plano(rect(a, y0, b, y1), 0.09, { clase: "g3" }), { x: a, key: i }); }
    put("bed", st, poli(rect(x0, y0, x1, y1), 0.1, { tone: "lo" }, true), { x: 40, key: 7 });
    put("bed", st, lines([24.45, 24.75, 25.05].map((y) => [[x0, y, 0.12], [x1, y, 0.12]]), { tone: "mid" }), { x: 70, key: 8, t0: tAt(st) + 1.4 });
  }

  // ---- 4–19 QUINCHO: platea, muros de bloque, cerchas, parrilleros, vestuarios y vivienda ----
  // Se dibuja dos veces con el mismo modelo (u, v en metros del marco del club): en su lugar, entero, y ampliado 2 veces
  // sobre un pedestal al otro lado de la Ruta 17, en corte.
  const Z0 = 0.15, ZB = 2.2, ZT = 2.6;                                         // piso, tope del bloque, tope del encadenado
  const SA = 2, XA = 124, YA = 7, ZA = 0.7;
  const VQ = [
    { s: 1, mp: (u, v, z) => [u, v, z], dr: (d) => d, corte: false },
    { s: SA, mp: (u, v, z) => [XA + (u - Q.x0) * SA, YA + (v - Q.y0) * SA, ZA + z * SA], dr: (d) => d, corte: true },
  ];
  // muros (u0, v0, u1, v1, tipo): f = lejano, n = cercano, i = interior; el sexto valor es la altura si está cortado en el ampliado
  const MUROS = [
    [Q.x0, Q.y0, Q.x0 + 0.2, 34.12, "f"], [Q.x0, 36.29, Q.x0 + 0.2, 44.72, "f"], [Q.x0, 45.75, Q.x0 + 0.2, 49.0, "f"], [Q.x0, 50.28, Q.x0 + 0.2, Q.y1, "f"],   // fachada ciega hacia las canchas
    [42.6, Q.y0, 43.8, Q.y0 + 0.2, "f"], [47.3, Q.y0, Q.x1, Q.y0 + 0.2, "f"],                                                // testero abierto hacia el pasillo
    [48.7, 28.1, 48.9, 33.0, "n", 1.1],                                                                                    // cierre del quincho hacia la pileta
    [Q.x0 + 0.2, 35.1, 44.1, 35.3, "i"], [45.2, 35.1, 46.8, 35.3, "i"], [47.8, 35.1, Q.x1 - 0.2, 35.3, "i"],               // muro entre quincho y vestuarios
    [44.2, 36.29, 44.4, 44.72, "i", 0.6], [42.5, 36.29, 44.2, 36.49, "i", 0.6], [42.5, 44.52, 44.2, 44.72, "i", 0.6],                     // bloque de inodoros
    [Q.x0 + 0.2, 45.7, 43.9, 45.9, "i"], [44.8, 45.7, 46.9, 45.9, "i"], [47.8, 45.7, Q.x1 - 0.2, 45.9, "i"],               // muro entre vestuarios y vivienda
    [43.6, 45.9, 43.8, 47.85, "i"], [Q.x0 + 0.2, 47.75, 43.8, 47.95, "i"],                                                 // baño de la vivienda
    [Q.x1 - 0.2, 35.1, Q.x1, 45.9, "n", 0.6],                                                                              // muro de las duchas
    [Q.x1 - 0.2, 45.9, Q.x1, Q.y1, "n"], [Q.x0, Q.y1 - 0.2, Q.x1, Q.y1, "n"],                                              // vivienda: frente y testero
  ];
  function quincho(V) {
    const { s, mp, dr, corte } = V, W = (u, v, z = 0) => mp(u, v, z);
    const kb = kd(...W((Q.x0 + Q.x1) / 2, (Q.y0 + Q.y1) / 2, 0));
    const kq = (o, u = null, v = null, z = 0) => kb + o * 0.1 + (u == null ? 0 : (kd(...W(u, v, z)) - kb) * 0.0015);
    const R2 = (u0, v0, u1, v1) => { const a = W(u0, v0), b = W(u1, v1); return [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[0], b[0]), Math.max(a[1], b[1])]; };
    const QB = (u, v, w, d, z, h, st) => { const [X0, Y0, X1, Y1] = R2(u, v, u + w, v + d); return box(X0, Y0, X1 - X0, Y1 - Y0, W(0, 0, z)[2], h * s, st); };
    const QL = (pairs, st) => lines(pairs.map(([a, b]) => [W(...a), W(...b)]), st);
    const QP = (pts, z, o) => plano(pts.map(([u, v]) => W(u, v).slice(0, 2)), W(0, 0, z)[2], o);
    const QC = (pts, o) => cara(pts.map((p) => W(...p)), o);
    const QBar = (a, b, w, h, side, st) => bar(W(...a), W(...b), w * s, h * s, dr(side), st);
    const QCyl = (u, v, r, z, h, st, n) => { const p = W(u, v, z); return cyl(p[0], p[1], r * s, p[2], h * s, st, n); };
    const QD = (pts, o) => D_(pts.map((p) => at(W(...p))), o);
    // muro de bloque en coordenadas del mundo: hiladas de 0,20 m y juntas cada 0,40 m en la cara que se ve (+x o +y)
    const muro = (u0, v0, u1, v1, z0, z1) => { const [x0, y0, x1, y1] = R2(u0, v0, u1, v1), za0 = W(0, 0, z0)[2], za1 = W(0, 0, z1)[2], hil = 0.2 * s;
      let o = box(x0, y0, x1 - x0, y1 - y0, za0, za1 - za0, { tone: "hi", crease: "lo" });
      const largoY = y1 - y0 > x1 - x0, ln = [], n = Math.round((za1 - za0) / hil);
      for (let i = 1; i < n; i++) { const z = za0 + i * hil; if (largoY) ln.push([[x1, y0, z], [x1, y1, z]], [[x1, y1, z], [x0, y1, z]]); else ln.push([[x0, y1, z], [x1, y1, z]], [[x1, y1, z], [x1, y0, z]]); }
      for (let i = 0; i < n; i++) { const za = za0 + i * hil, zb = Math.min(za1, za + hil), off = (i % 2 ? 0.2 : 0.4) * s;
        if (largoY) for (let q = y0 + off; q < y1 - 0.12 * s; q += 0.4 * s) ln.push([[x1, q, za], [x1, q, zb]]);
        else for (let q = x0 + off; q < x1 - 0.12 * s; q += 0.4 * s) ln.push([[q, y1, za], [q, y1, zb]]); }
      return o + lines(ln, { tone: "faint" }); };
    const [U0, V0w] = [W(Q.x0, Q.y0), W(Q.x1, Q.y1)];
    const prof = (m) => Math.max(0, Math.min(1, (kd(...W((m[0] + m[2]) / 2, (m[1] + m[3]) / 2, 1)) - kd(...W(Q.x0, Q.y0, 1))) / (kd(...W(Q.x1, Q.y1, 1)) - kd(...W(Q.x0, Q.y0, 1)))));
    const ordenMuro = (m) => (m[4] === "f" ? 2 : m[4] === "n" ? 12 + prof(m) : 4 + 6 * prof(m));

    // 4 bajo piso, 5 vigas, 6 platea
    const sb = S["Quincho · bajo piso"], sv = S["Quincho · vigas de fundación"], sp = S["Quincho · platea"], fin = tAt(sp) + 0.6;
    put("mid", sb, QP(rect(Q.x0 - 0.2, Q.y0 - 0.2, Q.x1 + 0.2, Q.y1 + 0.2), 0.0, { clase: "g3", borde: "lo" }), { key: kq(-1), t1: fin, g: "fundaciones" });
    put("mid", sb, QL([[[46.0, Q.y0 - 0.2, 0.02], [46.0, 44.0, 0.02]], [[43.0, 44.0, 0.02], [48.6, 44.0, 0.02]], [[43.0, 37.0, 0.02], [43.0, 44.0, 0.02]], [[48.6, 37.0, 0.02], [48.6, 44.0, 0.02]], [[41.0, Q.y0 - 0.2, 0.02], [41.0, 48.5, 0.02]]], { tone: "hi" })
      + QD([[43.0, 37.0, 0.02], [48.6, 37.0, 0.02], [41.0, 48.5, 0.02], [46.0, 30.2, 0.02]], { size: 0.6 * s, tone: "hi" }), { key: kq(-0.9), t0: tAt(sb) + 0.5, t1: fin, g: "fundaciones" });
    MUROS.forEach((m, i) => { const [u0, v0, u1, v1] = m;
      put("mid", sv, QB(u0 - 0.05, v0 - 0.05, u1 - u0 + 0.1, v1 - v0 + 0.1, -0.15, 0.3, { tone: "lo", crease: "none" }), { key: kq(0, (u0 + u1) / 2, (v0 + v1) / 2), t0: tAt(sv) + (i % 8) * 0.12, t1: fin + 0.2 }); });
    for (let i = 0; i < 4; i++) { const a = Q.y0 - 0.15 + (i * (Q.y1 - Q.y0 + 0.3)) / 4, b = Q.y0 - 0.15 + ((i + 1) * (Q.y1 - Q.y0 + 0.3)) / 4;
      put("mid", sp, QB(Q.x0 - 0.15, a, Q.x1 - Q.x0 + 0.3, b - a, 0, Z0, { tone: "lo", crease: "lo" }), { key: kq(1) + i * 0.001, t0: tAt(sp) + i * 0.35 }); }

    // 7 mampostería y 8 encadenado: cada muro con su banda de bloque U
    const sm = S["Quincho · mampostería"], se = S["Quincho · encadenados"];
    MUROS.forEach((m, i) => { const [u0, v0, u1, v1, , hc] = m, o = ordenMuro(m), cu = (u0 + u1) / 2, cv = (v0 + v1) / 2, cort = corte && hc;
      const zt = cort ? Z0 + hc : ZB;
      put("mid", sm, muro(u0, v0, u1, v1, Z0, zt) + (cort ? QB(u0, v0, u1 - u0, v1 - v0, zt, 0.012, { tone: "lo", className: "dk", crease: "none" }) : ""), { key: kq(o, cu, cv, 1), t0: tAt(sm) + (i % 10) * 0.18, g: "muros" });
      if (!cort) put("mid", se, QB(u0, v0, u1 - u0, v1 - v0, ZB, ZT - ZB, { tone: "mid", className: "g2", crease: "lo" }), { key: kq(o + 0.5, cu, cv, 2.4), t0: tAt(se) + (i % 10) * 0.1, g: "muros" }); });
    const dint = [[Q.x0 + 0.1, 34.12, Q.x0 + 0.1, 36.29], [Q.x0 + 0.1, 44.72, Q.x0 + 0.1, 45.75], [44.1, 35.2, 45.2, 35.2], [46.8, 35.2, 47.8, 35.2], [43.9, 45.8, 44.8, 45.8], [46.9, 45.8, 47.8, 45.8]];
    put("mid", se, dint.map(([a, b, c, d]) => QB(Math.min(a, c) - 0.1, Math.min(b, d) - 0.1, Math.abs(c - a) + 0.2, Math.abs(d - b) + 0.2, ZB, ZT - ZB, { tone: "mid", className: "g2", crease: "lo" })
      + QB(Math.min(a, c) - 0.04, Math.min(b, d) - 0.04, Math.abs(c - a) + 0.08, Math.abs(d - b) + 0.08, ZB - 0.08, 0.08, { tone: "lo", className: "dk", crease: "none" })).join(""), { key: kq(7), t0: tAt(se) + 1.2, g: "muros" });

    // 9–10 cubierta: 3 cerchas tridimensionales de 0,52 m a lo largo, tubos transversales, cruces de Ø 3/8" y chapa
    {
      const sc = S["Quincho · cerchas"], sch = S["Quincho · chapa y aislación"], zb = ZT, zs = ZT + 0.52, st80 = { tone: "mid", className: "dk" };
      const CX = [39.84 + 0.26, 44.84 + 0.26, 49.04 + 0.26], TV = [0, 1.1, 4.39, 7.68, 9.88, 13.26, 14.27, 17.65, 18.75, 23.23, 24.32].map((v) => ROOF.y0 + v);
      CX.forEach((cx, i) => { let o = "";
        for (const dx of [-0.26, 0.26]) o += QBar([cx + dx, ROOF.y0, zb], [cx + dx, ROOF.y1, zb], 0.08, 0.08, [1, 0, 0], st80);
        const dg = [];
        for (let v = ROOF.y0; v < ROOF.y1 - 0.6; v += 1.2) for (const dx of [-0.26, 0.26]) dg.push([[cx + dx, v, zb + 0.04], [cx + dx, v + 0.6, zs - 0.04]], [[cx + dx, v + 0.6, zs - 0.04], [cx + dx, Math.min(ROOF.y1, v + 1.2), zb + 0.04]]);
        o += QL(dg, { tone: "lo" });
        for (const dx of [-0.26, 0.26]) o += QBar([cx + dx, ROOF.y0, zs], [cx + dx, ROOF.y1, zs], 0.08, 0.08, [1, 0, 0], st80);
        put("mid", sc, o, { key: kq(14 + i * 0.2), t0: tAt(sc) + i * 0.6, g: "cubierta" }); });
      const vest = (v) => corte && v > 35.2 && v < 45.8;                   // en el ampliado, sobre los vestuarios quedan solo las cerchas
      let tr = ""; TV.filter((v) => !vest(v)).forEach((v) => { tr += QBar([ROOF.x0, v, zs + 0.08], [ROOF.x1, v, zs + 0.08], 0.08, 0.08, [0, 1, 0], st80); });
      const cr = [];
      for (let j = 0; j < TV.length - 1; j++) for (let i = 0; i < CX.length - 1; i++) { if (vest((TV[j] + TV[j + 1]) / 2) || vest(TV[j]) || vest(TV[j + 1])) continue; const a = CX[i] + 0.26, b = CX[i + 1] - 0.26, p = TV[j] + 0.04, q = TV[j + 1] - 0.04, z = zs + 0.08;
        cr.push([[a, p, z], [b, q, z]], [[a, q, z], [b, p, z]]); }
      put("mid", sc, tr + QL(cr, { tone: "faint" }), { key: kq(15), t0: tAt(sc) + 2.0, g: "cubierta" });
      // chapa: entera en el quincho de la implantación; en el ampliado, solo sobre la vivienda (el resto queda en corte)
      const yc = corte ? 45.8 : ROOF.y0, zc = zs + 0.16;
      put("mid", sch, QB(ROOF.x0, yc, ROOF.x1 - ROOF.x0, ROOF.y1 - yc, zs + 0.12, 0.05, { tone: "hi", className: "g1", crease: "lo" }), { key: kq(16), t0: tAt(sch), g: "cubierta" });
      const nr = Math.floor((ROOF.y1 - yc - 0.3) / 0.5) - 1;
      put("mid", sch, QB(ROOF.x0, yc + 0.3, ROOF.x1 - ROOF.x0, ROOF.y1 - yc - 0.3, zc + 0.01, 0.04, { tone: "mid", crease: "lo" })
        + QL(Array.from({ length: nr }, (_, i) => [[ROOF.x0, yc + 0.3 + (i + 1) * 0.5, zc + 0.05], [ROOF.x1, yc + 0.3 + (i + 1) * 0.5, zc + 0.05]]), { tone: "lo" }), { key: kq(16.5), t0: tAt(sch) + 0.8, g: "cubierta" });
    }
    // 11–12 isla de parrilleros, campana y tirajes
    {
      const si = S["Quincho · isla de parrilleros"], sc = S["Quincho · campana y tirajes"];
      const x0 = 45.72, x1 = 46.55, y0 = 28.18, y1 = 32.93, zm = Z0 + 0.8;
      let o = QB(x0, y0, x1 - x0, y1 - y0, Z0, 0.8, { tone: "hi", className: "g1", crease: "lo" }) + QL([0.3, 0.55].flatMap((dz) => [[[x1, y0, Z0 + dz], [x1, y1, Z0 + dz]], [[x1, y1, Z0 + dz], [x0, y1, Z0 + dz]]]), { tone: "faint" });
      for (const yc of [29.4, 31.7]) o += QB(x0 + 0.2, yc - 0.4, 0.44, 0.8, zm, 0.02, { tone: "lo", className: "dk", crease: "none" })
        + QL([0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7].map((d) => [[x0 + 0.2, yc - 0.4 + d, zm + 0.025], [x0 + 0.64, yc - 0.4 + d, zm + 0.025]]), { tone: "mid" });
      o += QB(x0 - 0.12, y0, 0.12, y1 - y0, zm, 0.59, { tone: "hi", className: "g2", crease: "lo" }) + QL([0.15, 0.3, 0.45].flatMap((dz) => [[[x0, y0, zm + dz], [x0, y1, zm + dz]], [[x0, y1, zm + dz], [x0 - 0.12, y1, zm + dz]]]), { tone: "faint" });
      put("mid", si, o, { key: kq(5, 46, 30.5, 0.5), g: "interior" });
      const zb = zm + 0.59, zc = zb + 0.3, zh = ZT - 0.02, B = rect(x0 - 0.12, y0 + 0.08, x1, y1 - 0.08), Tp = rect(45.95, 29.65, 46.39, 31.43), fz = (p, z) => [p[0], p[1], z];
      let h = QB(B[0][0], B[0][1], B[1][0] - B[0][0], B[2][1] - B[0][1], zb, 0.3, { tone: "mid", className: "g3", crease: "lo" });
      h += QC([fz(B[0], zc), fz(B[1], zc), fz(Tp[1], zh), fz(Tp[0], zh)], { tono: 2, clase: "g2" }) + QC([fz(B[3], zc), fz(B[0], zc), fz(Tp[0], zh), fz(Tp[3], zh)], { tono: 3, clase: "g2" })
        + QC([fz(B[1], zc), fz(B[2], zc), fz(Tp[2], zh), fz(Tp[1], zh)], { tono: 1, clase: "g2" }) + QC([fz(B[2], zc), fz(B[3], zc), fz(Tp[3], zh), fz(Tp[2], zh)], { tono: 0, clase: "g2" });
      put("mid", sc, h, { key: kq(11, 46, 30.5, 2), g: "interior" });
      put("mid", sc, [29.95, 30.9].map((yc) => QB(46.0, yc, 0.42, 0.42, zh, ZT + 0.52 + 1.5 - zh, { tone: "hi", className: "g2", crease: "lo" }) + QB(45.95, yc - 0.05, 0.52, 0.52, ZT + 0.52 + 1.5, 0.06, { tone: "mid", className: "g3", crease: "none" })).join(""), { key: kq(17), t0: tAt(sc) + 0.9, g: "interior" });
    }
    // 13–14 vestuarios: inodoros, lavabos, duchas, divisorios y vidrio
    {
      const sa = S["Vestuarios · artefactos"], sbx = S["Vestuarios · boxes y vidrio"];
      [36.9, 37.95, 39.0, 42.0, 43.1, 44.15].forEach((y, i) => put("mid", sa, QB(43.75, y - 0.2, 0.42, 0.4, Z0, 0.75, { tone: "hi", className: "g1", crease: "lo" }) + QB(43.2, y - 0.18, 0.6, 0.36, Z0, 0.42, { tone: "hi", crease: "lo" }), { key: kq(6, 43.6, y, 0.4), t0: tAt(sa) + i * 0.12, g: "interior" }));
      [39.75, 41.35].forEach((y) => put("mid", sa, QB(43.75, y - 0.25, 0.45, 0.5, Z0 + 0.75, 0.15, { tone: "hi", crease: "lo" }), { key: kq(6, 43.9, y, 0.9), g: "interior" }));
      const DU = [36.35, 37.6, 38.75, 39.9, 41.05, 42.2, 43.35];
      put("mid", sa, DU.slice(0, 6).map((y, i) => QP(rect(48.0, y + 0.05, 49.35, DU[i + 1] - 0.05), Z0 + 0.02, { clase: "g2", borde: "lo" }) + (corte ? "" : QB(49.15, (y + DU[i + 1]) / 2 - 0.08, 0.2, 0.16, Z0 + 1.9, 0.08, { tone: "hi", crease: "none" }))).join(""), { key: kq(4.2), t0: tAt(sa) + 0.8, g: "interior" });
      put("mid", sbx, QP(rect(Q.x0 + 0.2, 35.3, Q.x1 - 0.2, 45.7), Z0 + 0.01, { clase: "g3", borde: "lo" }) + QP(rect(Q.x0 + 0.2, 45.9, Q.x1 - 0.2, Q.y1 - 0.2), Z0 + 0.01, { clase: "g1", borde: "lo" }), { key: kq(1.5), t0: tAt(sbx), g: "interior" });
      if (!corte) [37.42, 38.48, 42.55, 43.62].forEach((y, i) => put("mid", sbx, QB(42.5, y - 0.025, 1.7, 0.05, Z0, corte ? 0.6 : 1.8, { tone: "hi", className: "g1", crease: "lo" }), { key: kq(6.5, 43.3, y, 0.9), t0: tAt(sbx) + i * 0.1, g: "interior" }));
      DU.slice(1, 6).forEach((y, i) => put("mid", sbx, QB(47.9, y - 0.025, 1.5, 0.05, Z0, corte ? 0.6 : 2.0, { tone: "hi", className: "g1", crease: "lo" }), { key: kq(8, 48.6, y, 1), t0: tAt(sbx) + 0.5 + i * 0.1, g: "interior" }));
      put("mid", sbx, QB(47.84, 36.35, 0.06, 43.35 - 36.35, Z0, corte ? 0.6 : 2.0, { tone: "hi", className: "glass", crease: "lo" }) + QL(DU.slice(1, 6).map((y) => [[47.9, y, Z0], [47.9, y, Z0 + (corte ? 0.6 : 2.0)]]), { tone: "lo" }), { key: kq(9.5), t0: tAt(sbx) + 1.2, g: "interior" });
    }
    // 15–17 puertas, pintura, vivienda
    {
      const spu = S["Quincho · puertas y aberturas"], spi = S["Quincho · pintura"], svi = S["Vivienda del intendente"];
      put("mid", spu, QB(Q.x0 + 0.2, 36.3, 0.06, 1.1, Z0, 2.2, { tone: "mid", className: "g3", crease: "lo" }) + QB(Q.x0 + 0.2, 45.76, 0.06, 1.0, Z0, 2.2, { tone: "mid", className: "g3", crease: "lo" }), { key: kq(3), t0: tAt(spu), g: "muros" });
      const cel = [];
      for (let z = Z0 + 0.2; z < ZB - 0.05; z += 0.2) cel.push([[Q.x0 + 0.2, 49.0, z], [Q.x0 + 0.2, 50.28, z]]);
      for (let y = 49.0 + 0.2; y < 50.28 - 0.05; y += 0.2) cel.push([[Q.x0 + 0.2, y, Z0], [Q.x0 + 0.2, y, ZB]]);
      put("mid", spu, QB(Q.x0, 49.0, 0.2, 1.28, Z0, ZB - Z0, { tone: "hi", className: "g1", crease: "lo" }) + QL(cel, { tone: "lo" }), { key: kq(2.2), t0: tAt(spu) + 0.4, g: "muros" });
      put("mid", spu, QB(48.2, 27.1, 0.06, 0.95, Z0, 2.1, { tone: "lo", className: "dk", crease: "lo" }) + QB(48.2, 33.15, 0.06, 0.95, Z0, 2.1, { tone: "lo", className: "dk", crease: "lo" }), { key: kq(9), t0: tAt(spu) + 0.8, g: "muros" });
      put("mid", spu, QB(Q.x1, 47.0, 0.05, 1.4, Z0 + 1.0, 1.1, vid) + QB(Q.x1, 48.8, 0.05, 0.9, Z0, 2.05, osc) + QB(42.0, Q.y1, 1.6, 0.05, Z0 + 1.0, 1.1, vid) + QB(46.4, Q.y1, 1.6, 0.05, Z0 + 1.0, 1.1, vid), { key: kq(13.6), t0: tAt(spu) + 1.2, g: "muros" });
      const pint = { tone: "lo", className: "g3", crease: "lo" }, hd = corte ? 0.6 : ZB - Z0;
      put("mid", spi, QB(Q.x1, 49.1, 0.03, Q.y1 - 49.1, Z0, ZB - Z0, pint) + QB(Q.x1, 45.9, 0.03, 1.1, Z0, ZB - Z0, pint) + QB(Q.x1, 35.1, 0.03, 45.9 - 35.1, Z0, hd, pint)
        + QB(Q.x0, Q.y1, 2.0, 0.03, Z0, ZB - Z0, pint) + QB(43.6, Q.y1, 2.8, 0.03, Z0, ZB - Z0, pint) + QB(48.0, Q.y1, Q.x1 - 48.0, 0.03, Z0, ZB - Z0, pint), { key: kq(13.8), t0: tAt(spi), g: "muros" });
      put("mid", svi, QB(48.0, 46.1, 1.4, 1.7, Z0, 0.9, { tone: "hi", crease: "lo" }) + QB(48.0, 46.1, 1.4, 1.7, Z0 + 0.9, 0.04, { tone: "lo", className: "dk", crease: "none" }) + QCyl(49.1, 49.9, 0.25, Z0 + 1.2, 0.7, { tone: "hi" }, 16)
        + QB(40.4, 46.2, 0.4, 0.6, Z0, 0.42, { tone: "hi", crease: "lo" }) + QB(42.6, 46.3, 0.8, 1.2, Z0, 0.05, { tone: "mid", className: "g2", crease: "none" }), { key: kq(9.8), g: "interior" });
    }
  }
  quincho(VQ[0]); quincho(VQ[1]);
  // pedestal del quincho ampliado, con su rótulo
  {
    const px0 = XA - 3.2, px1 = XA + 10.92 * SA + 1.4, py0 = YA - 2.8, py1 = YA + 24.32 * SA + 5.2;
    base.push(box(px0, py0, px1 - px0, py1 - py0, 0, ZA, { tone: "lo", crease: "lo" })
      + k.faceTextSvg(k.topMatrix([px0 + 1.2, py1 - 2.6], ZA + 0.02, P, "x"), "QUINCHO EN CORTE", { size: 1.25, tone: "mid" })
      + k.faceTextSvg(k.topMatrix([px0 + 1.2, py1 - 0.8], ZA + 0.02, P, "x"), "AMPLIADO 2 VECES", { size: 1.1, tone: "lo" }));
  }
  // ---- 18–19 biodigestor, pozo absorbente y sala de máquinas (junto a la vivienda; ubicación sin dato) ----
  {
    const sb = S["Biodigestor y pozo absorbente"], sm = S["Sala de máquinas"];
    put("bed", sb, plano(rect(Q.x0 - 2.6, 47.2, Q.x0 - 0.6, 49.6), 0.08, { clase: "g3", borde: "lo" }) + lines([[[Q.x0 - 0.6, 48.4, 0.1], [Q.x0 - 1.0, 48.4, 0.1]]], { tone: "mid" }), { x: 40, key: 30 });
    put("mid", sb, cyl(Q.x0 - 1.6, 48.4, 0.8, 0.08, 0.35, { tone: "hi" }, 20) + cyl(Q.x0 - 1.6, 48.4, 0.35, 0.43, 0.1, { tone: "mid" }, 16), { key: kd(Q.x0 - 1.6, 48.4, 0.3) });
    put("mid", sb, cyl(Q.x0 - 1.6, 45.4, 0.9, 0.08, 0.25, { tone: "mid", className: "g2" }, 20) + Ln(k.ring(Q.x0 - 1.6, 45.4, 0.55, 0.34, P, 20), { tone: "lo" }), { key: kd(Q.x0 - 1.6, 45.4, 0.3), t0: tAt(sb) + 0.8 });
    const x = Q.x1 + 0.6, y = 46.2;
    put("bed", sm, plano(rect(x - 0.2, y - 0.2, x + 1.7, y + 2.2), 0.06, { clase: "g3", borde: "lo" }), { x, key: 31 });
    put("mid", sm, box(x, y, 1.5, 2.0, 0.08, 2.4, { tone: "hi", className: "g2", crease: "lo" }) + lines([0.5, 1.0, 1.5, 2.0].flatMap((dz) => [[[x + 1.5, y, 0.08 + dz], [x + 1.5, y + 2.0, 0.08 + dz]], [[x + 1.5, y + 2.0, 0.08 + dz], [x, y + 2.0, 0.08 + dz]]]), { tone: "faint" })
      + box(x + 1.5, y + 0.6, 0.05, 0.7, 1.0, 0.7, { tone: "lo", className: "dk", crease: "none" }) + box(x - 0.05, y - 0.05, 1.6, 2.1, 2.48, 0.06, { tone: "mid", crease: "none" }), { key: kd(x + 0.75, y + 1, 1.2), t0: tAt(sm) + 0.4 });
  }

  // ---- 20–22 PILETA: excavación, hormigón y terminada (vaso hundido: se ven las caras interiores lejanas) ----
  {
    const se = S["Pileta · excavación"], sh = S["Pileta · hormigón"], sf = S["Pileta · terminada"];
    const [x0, y0, x1, y1] = AGUA, cot = 1 / Math.tan((elevation * Math.PI) / 180), sx = HP * cot * Math.cos((azimuth * Math.PI) / 180), sy = HP * cot * Math.sin((azimuth * Math.PI) / 180);
    const vaso = (clase, tono) => cara([[x0, y0, 0], [x1, y0, 0], [x1 - sx, y0, -HP], [x0, y0, -HP]], { tono: 2, clase }) + cara([[x0, y0, 0], [x0, y0, -HP], [x0, y1 - sy, -HP], [x0, y1, 0]], { tono: 1, clase })
      + plano(rect(x0, y0, x1 - sx, y1 - sy), -HP, { tono, clase, borde: "lo" });
    const ex = 0.6, fin = tAt(sh) + 0.9;
    put("pad", se, plano(rect(x0 - ex, y0 - ex, x1 + ex, y1 + ex), 0.05, { clase: "g3", borde: "lo" }), { x: 60, key: 1, t1: fin });
    put("pad", se, cara([[x0 - ex, y0 - ex, 0.05], [x1 + ex, y0 - ex, 0.05], [x1 + ex - sx, y0 - ex, -HP], [x0 - ex, y0 - ex, -HP]], { tono: 2, clase: "g4" }) + cara([[x0 - ex, y0 - ex, 0.05], [x0 - ex, y0 - ex, -HP], [x0 - ex, y1 + ex - sy, -HP], [x0 - ex, y1 + ex, 0.05]], { tono: 1, clase: "g4" })
      + plano(rect(x0 - ex, y0 - ex, x1 + ex - sx, y1 + ex - sy), -HP, { clase: "g4", borde: "lo" }), { x: 60, key: 2, t0: tAt(se) + 0.6, t1: fin });
    // hormigón: platea y vigas perimetrales de 55 × 40, solárium alrededor
    put("pad", sh, plano(rect(...DECK), 0.12, { clase: "g1", borde: "lo" }), { x: 60, key: 3, t0: tAt(sh) + 0.4 });
    put("pad", sh, vaso("g2", 1) + lines(Array.from({ length: 9 }, (_, i) => [[x0 + (i + 1) * 1.35, y0, 0], [x0 + (i + 1) * 1.35 - sx, y0, -HP]]), { tone: "faint" }), { x: 60, key: 4, t0: tAt(sh) + 0.6 });
    put("pad", sh, poli(rect(x0, y0, x1, y1), 0.13, { tone: "mid" }, true) + poli(rect(x0 - 0.55, y0 - 0.55, x1 + 0.55, y1 + 0.55), 0.13, { tone: "lo" }, true), { x: 60, key: 5, t0: tAt(sh) + 1.2 });
    // terminada: agua, borde atérmico y escalera
    put("pad", sf, plano(rect(x0, y0, x1, y1), -0.12, { clase: "glass", borde: "lo" }) + lines([4, 8, 12].map((dy) => [[x0, y0 + dy, -0.1], [x1, y0 + dy, -0.1]]), { tone: "faint" }), { x: 60, key: 6, t0: tAt(sf) });
    put("pad", sf, plano(rect(x0 - 0.4, y0 - 0.4, x1 + 0.4, y0), 0.14, { clase: "g1", borde: "lo" }) + plano(rect(x0 - 0.4, y0, x0, y1 + 0.4), 0.14, { clase: "g1", borde: "lo" })
      + plano(rect(x1, y0, x1 + 0.4, y1 + 0.4), 0.14, { clase: "g1", borde: "lo" }) + plano(rect(x0, y1, x1, y1 + 0.4), 0.14, { clase: "g1", borde: "lo" }), { x: 60, key: 7, t0: tAt(sf) + 0.3 });
    put("mid", sf, lines([[[x1 - 1.2, y0, 0.14], [x1 - 1.2, y0, 1.0]], [[x1 - 1.8, y0, 0.14], [x1 - 1.8, y0, 1.0]], [[x1 - 1.2, y0, 1.0], [x1 - 1.8, y0, 1.0]]], { tone: "mid" }), { key: kd(x1 - 1.5, y0, 0.5), t0: tAt(sf) + 0.6 });
    // sala de filtros al costado oeste del vaso (2 + 2 filtros) y escalones hacia el pasillo
    put("mid", sf, box(52.8, 41.8, 2.0, 6.7, 0.12, 0.25, { tone: "lo", crease: "none" }) + [43.0, 44.4, 46.2, 47.6].map((y) => cyl(53.8, y, 0.5, 0.37, 1.0, { tone: "hi" }, 16) + cyl(53.8, y, 0.2, 1.37, 0.12, { tone: "mid" }, 12)).join(""), { key: kd(53.8, 45, 0.6), t0: tAt(sf) + 0.8, g: "pileta" });
    put("mid", sf, [0, 1, 2].map((i) => box(67.4, 28.5 + i * 0.35, 2.56, 0.35, 0.12 + i * 0.0, 0.12 + (2 - i) * 0.12, { tone: "hi", crease: "lo" })).join(""), { key: kd(68.6, 29, 0.2), t0: tAt(sf) + 0.9, g: "pileta" });
    // reposeras en el solárium
    put("mid", sf, [[58, 52.5], [60.5, 52.5], [63, 52.5], [65.5, 52.5]].map(([x, y]) => box(x, y - 1.6, 0.7, 1.6, 0.12, 0.3, { tone: "hi", className: "g1", crease: "lo" })).join(""), { key: kd(62, 51.5, 0.3), t0: tAt(sf) + 1.2, g: "pileta" });
  }

  // ---- 23–25 canchas de fútbol: base de hormigón, césped sintético, arcos, cerco y columnas de luz ----
  const cancha = (F, si) => {
    const sf = S["Canchas de fútbol"], sc = S["Canchas de fútbol · cerco"], sl = S["Canchas de fútbol · iluminación"];
    const cx = (F.x0 + F.x1) / 2, cy = (F.y0 + F.y1) / 2, t = 0.12, z = t + 0.02, tx0 = cx - 15.05, tx1 = cx + 15.05, ty0 = cy - 8, ty1 = cy + 8, dt = si * 0.5;
    put("pad", sf, plano(rect(F.x0, F.y0, F.x1, F.y1), t, { clase: "g2", borde: "lo" }), { x: cx, key: 10 + si, t0: tAt(sf) + dt });
    put("pad", sf, plano(rect(tx0, ty0, tx1, ty1), z, { clase: "acc", borde: "hi" }), { x: cx, key: 12 + si, t0: tAt(sf) + dt + 0.5 });
    const ar = (x, sg) => [[[x, cy - 4.35, z], [x + sg * 5, cy - 4.35, z]], [[x + sg * 5, cy - 4.35, z], [x + sg * 5, cy + 4.35, z]], [[x + sg * 5, cy + 4.35, z], [x, cy + 4.35, z]],
      [[x, cy - 2.8, z], [x + sg * 2.1, cy - 2.8, z]], [[x + sg * 2.1, cy - 2.8, z], [x + sg * 2.1, cy + 2.8, z]], [[x + sg * 2.1, cy + 2.8, z], [x, cy + 2.8, z]]];
    put("marks", sf, lines([[[cx, ty0, z], [cx, ty1, z]], ...ar(tx0, 1), ...ar(tx1, -1)], { tone: "hi" }) + Ln(k.planOutline({ x: cx - 4.5, y: cy - 4.5, w: 9, d: 9, r: 4.5 }, z, P, 16), { tone: "hi" })
      + lines(Array.from({ length: 9 }, (_, i) => [[tx0 + (i + 1) * 3.01, ty0, z], [tx0 + (i + 1) * 3.01, ty1, z]]).filter((_, i) => i !== 4), { tone: "faint" }), { x: cx, key: 14 + si, t0: tAt(sf) + dt + 0.9 });
    put("mid", sf, [[tx0, 1], [tx1, -1]].map(([x, sg]) => lines([[[x, cy - 1.5, z], [x, cy - 1.5, z + 2]], [[x, cy + 1.5, z], [x, cy + 1.5, z + 2]], [[x, cy - 1.5, z + 2], [x, cy + 1.5, z + 2]], [[x, cy - 1.5, z + 2], [x - sg * 1.0, cy - 1.5, z]], [[x, cy + 1.5, z + 2], [x - sg * 1.0, cy + 1.5, z]], [[x - sg * 1.0, cy - 1.5, z], [x - sg * 1.0, cy + 1.5, z]]], { tone: "hi" })).join(""), { key: kd(cx, cy, 1), t0: tAt(sf) + dt + 1.3 });
    // cerco: postes de hormigón cada 3 m y tejido (dos alambres), con portón hacia el pasillo
    const per = rect(F.x0 + 0.06, F.y0 + 0.06, F.x1 - 0.06, F.y1 - 0.06), pst = [], tej = [];
    for (let i = 0; i < 4; i++) { const a = per[i], b = per[(i + 1) % 4], n = Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 3);
      for (let j = 0; j < n; j++) { const p = [a[0] + ((b[0] - a[0]) * j) / n, a[1] + ((b[1] - a[1]) * j) / n], q = [a[0] + ((b[0] - a[0]) * (j + 1)) / n, a[1] + ((b[1] - a[1]) * (j + 1)) / n];
        pst.push(p); tej.push([[p[0], p[1], t + 1.0], [q[0], q[1], t + 1.0]], [[p[0], p[1], t + 2.0], [q[0], q[1], t + 2.0]], [[p[0], p[1], t + 0.1], [q[0], q[1], t + 0.1]]); } }
    // el cerco se parte en el lado lejano y el cercano para pintarlo antes y después del césped y los arcos
    const lejos = (p) => p[1] < cy - 8.5 || p[0] < cx - 15.5, ptsL = pst.filter(lejos), ptsC = pst.filter((p) => !lejos(p));
    const postes = (ps) => ps.map(([x, y]) => box(x - 0.07, y - 0.07, 0.14, 0.14, t, 2.05, { tone: "hi", className: "g1", crease: "none" })).join("");
    const tL = tej.filter(([a, b]) => lejos(a) && lejos(b)), tC = tej.filter(([a, b]) => !(lejos(a) && lejos(b)));
    put("mid", sc, postes(ptsL) + lines(tL, { tone: "lo" }), { key: kd(cx, F.y0, 1) - 3, t0: tAt(sc) + dt });
    put("mid", sc, postes(ptsC) + lines(tC, { tone: "lo" }), { key: kd(cx, F.y1, 1) + 0.5, t0: tAt(sc) + dt + 0.4 });
    // columnas de luz: 4 por cancha a 7,53 m del centro, base de 2,30 × 1,70 m, tramos de 1,5 + 2,6 + 3,8 m y 2 reflectores
    [[cx - 7.53, F.y0 - 0.26], [cx + 7.53, F.y0 - 0.26], [cx - 7.53, F.y1 + 0.26], [cx + 7.53, F.y1 + 0.26]].forEach(([x, y], i) => {
      const sg = y < cy ? 1 : -1, zt = 0.15 + 7.9;
      const o = box(x - 1.15, y - 0.85, 2.3, 1.7, 0, 0.15, { tone: "lo", crease: "lo" }) + box(x - 0.225, y - 0.225, 0.45, 0.45, 0.15, 0.03, { tone: "mid", crease: "none" })
        + cyl(x, y, 0.084, 0.18, 1.5, { tone: "hi" }, 12) + cyl(x, y, 0.073, 1.68, 2.6, { tone: "hi" }, 12) + cyl(x, y, 0.057, 4.28, 3.8, { tone: "hi" }, 12)
        + box(x - 0.6, y - 0.05, 1.2, 0.1, zt - 0.05, 0.1, { tone: "mid", crease: "none" }) + [-0.45, 0.45].map((dx) => box(x + dx - 0.22, y + sg * 0.05 - 0.15, 0.44, 0.3, zt - 0.4, 0.34, { tone: "hi", crease: "lo" })).join("");
      put("mid", sl, o, { key: kd(x, y, 1.5) + (sg > 0 ? -3 : 0.6), t0: tAt(sl) + dt + i * 0.15 }); });
  };
  cancha(FN, 0); cancha(FS, 1);

  // ---- 26 canchas de paddle: césped, líneas, vidrio de 3 m en fondos y esquinas, malla y luces ----
  {
    const sp = S["Canchas de paddle"];
    PADS.forEach(([x0, y0, x1, y1], pi) => { const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, a = cx - 5, b = cx + 5, c = cy - 10, d = cy + 10, z = 0.14, dt = pi * 0.5;
      put("pad", sp, plano(rect(x0, y0, x1, y1), 0.1, { clase: "g2", borde: "lo" }) + plano(rect(a, c, b, d), z, { clase: "g4", borde: "hi" }), { x: cx, key: 20 + pi, t0: tAt(sp) + dt });
      put("marks", sp, lines([[[a, cy, z], [b, cy, z]], [[a, cy - 6.95, z], [b, cy - 6.95, z]], [[a, cy + 6.95, z], [b, cy + 6.95, z]], [[cx, cy - 6.95, z], [cx, cy + 6.95, z]]], { tone: "hi" }), { x: cx, key: 22 + pi, t0: tAt(sp) + dt + 0.3 });
      const glassL = box(a, c - 0.06, 10, 0.06, z, 3, { tone: "hi", className: "glass", crease: "lo" }) + box(a - 0.06, c, 0.06, 2, z, 3, { tone: "hi", className: "glass", crease: "lo" }) + box(b, c, 0.06, 2, z, 3, { tone: "hi", className: "glass", crease: "lo" });
      const glassC = box(a, d, 10, 0.06, z, 3, { tone: "hi", className: "glass", crease: "lo" }) + box(a - 0.06, d - 2, 0.06, 2, z, 3, { tone: "hi", className: "glass", crease: "lo" }) + box(b, d - 2, 0.06, 2, z, 3, { tone: "hi", className: "glass", crease: "lo" });
      const mallas = (x) => { const ps = [c + 2, c + 4, c + 6, c + 8, c + 10, c + 12, c + 14, c + 16, d - 2]; return ps.map((y) => box(x - 0.04, y - 0.04, 0.08, 0.08, z, 3, { tone: "lo", className: "dk", crease: "none" })).join("")
        + lines([[[x, c + 2, z + 3], [x, d - 2, z + 3]], [[x, c + 2, z + 1], [x, d - 2, z + 1]]], { tone: "lo" }); };
      put("mid", sp, glassL + mallas(a) + box(cx - 5, cy - 0.02, 10, 0.04, z, 0.88, { tone: "lo", className: "dk", crease: "none" }), { key: kd(cx, c, 1), t0: tAt(sp) + dt + 0.7 });
      put("mid", sp, mallas(b) + glassC, { key: kd(cx, d, 1) + 0.5, t0: tAt(sp) + dt + 1.0 });
      [[x0 + 0.4, y0 + 0.4], [x1 - 0.4, y0 + 0.4], [x0 + 0.4, y1 - 0.4], [x1 - 0.4, y1 - 0.4]].forEach(([x, y]) => put("mid", sp, box(x - 0.15, y - 0.15, 0.3, 0.3, 0.1, 0.1, { tone: "lo", crease: "none" }) + cyl(x, y, 0.06, 0.2, 6, { tone: "mid", className: "dk" }, 10) + box(x - 0.3, y - 0.2, 0.6, 0.4, 6.1, 0.15, { tone: "hi", crease: "lo" }), { key: kd(x, y, 2), t0: tAt(sp) + dt + 1.4 }));
    });
  }

  // ---- 27–29 edificios: gimnasio, recepción y oficinas, restaurante y SUM ----
  const edificio = (x0, y0, x1, y1, h, st, extra = "", dt = 0) => {
    let o = box(x0, y0, x1 - x0, y1 - y0, 0.12, h, { tone: "hi", crease: "lo" }) + box(x0 - 0.1, y0 - 0.1, x1 - x0 + 0.2, y1 - y0 + 0.2, 0.12 + h, 0.25, { tone: "mid", crease: "lo" });
    const zt = 0.12 + h + 0.25, rl = []; for (let y = y0 + 1.0; y < y1 - 0.6; y += 1.0) rl.push([[x0 - 0.1, y, zt], [x1 + 0.1, y, zt]]);   // despiece de chapa (ilustrativo)
    o += lines(rl, { tone: "faint" });
    put("mid", st, o + extra, { key: kd((x0 + x1) / 2, (y0 + y1) / 2, 1.5), t0: tAt(st) + dt });
  };
  {
    const sg = S["Gimnasio"], [x0, y0, x1, y1] = GYM, h = 3.2;
    let w = ""; for (let y = y0 + 1.5; y < y1 - 2; y += 3.2) w += box(x1, y, 0.06, 2.2, 0.9, 1.6, vid);
    w += box(x1, y1 - 2.2, 0.06, 1.6, 0.12, 2.2, osc) + box(x0 + 2, y1, 3.0, 0.06, 0.9, 1.6, vid) + box(x0 + 7, y1, 3.0, 0.06, 0.9, 1.6, vid);
    put("pad", sg, plano(rect(x0 - 0.6, y0 - 0.4, x1 + 0.6, y1 + 0.4), 0.08, { clase: "g2", borde: "lo" }), { x: 45, key: 30 });
    edificio(x0, y0, x1, y1, h, sg, w, 0.3);
  }
  {
    const sr = S["Recepción y oficinas"], [x0, y0, x1, y1] = RECEP, h = 3.2;
    let w = "";
    for (const y of [28.8, 34.0, 40.5, 44.5, 50.8]) w += box(x1, y, 0.06, 1.0, 0.12, 2.1, osc) + box(x1, y + 1.5, 0.06, 2.0, 1.0, 1.1, vid);
    w += box(x0 + 1.4, y1, 2.4, 0.06, 1.0, 1.1, vid) + lines([32.4, 38.7, 49.9].map((y) => [[x0 - 0.1, y, 0.12 + h + 0.25], [x1 + 0.1, y, 0.12 + h + 0.25]]), { tone: "faint" });
    edificio(x0, y0, x1, y1, h, sr, w);
    put("mid", sr, [29.8, 35.4, 41.1, 47.0, 52.6].map((y) => box(78.4, y - 0.5, 1.0, 1.0, 0.04, 0.12, { tone: "lo", crease: "none" }) + cono(78.9, y, 0.16, 0.9, 4.2, { tone: "mid", crease: "none" })).join(""), { key: kd(78.9, 41, 2), t0: tAt(sr) + 1.2 });
  }
  {
    const sr = S["Restaurante y SUM"], [x0, y0, x1, y1] = RESTO, xm = 92.6;
    let w = ""; for (let y = y0 + 2; y < y1 - 3; y += 4.4) w += box(xm, y, 0.06, 3.0, 0.9, 1.7, vid);
    w += box(x0 + 1.5, y1, 4.0, 0.06, 0.9, 1.7, vid) + box(x0 + 6.5, y1, 4.0, 0.06, 0.9, 1.7, vid) + box(x0 + 11, y1, 1.4, 0.06, 0.12, 2.2, osc);
    edificio(x0, y0, xm, y1, 3.2, sr, w);
    let a = ""; for (let y = y0 + 3; y < y1 - 3; y += 6.5) a += box(x1, y, 0.06, 2.4, 0.9, 1.4, vid);
    a += box(x1, 30.0, 0.06, 1.8, 0.12, 2.2, osc) + box(xm + 1.0, y1, 2.8, 0.06, 0.9, 1.4, vid);
    edificio(xm, y0 + 0.4, x1, y1 - 0.4, 3.0, sr, a, 0.8);
  }

  // ---- 30 estacionamiento sobre la Ruta 17 y pasillo de canchas ----
  {
    const st = S["Estacionamiento"], ya = 3, yb = 56.4, n = 10;
    const asf = []; for (let i = 0; i <= n; i++) { const y = ya + ((yb - ya) * i) / n; asf.push([xr(y) - 0.15, y]); }
    put("bed", st, plano([[RESTO[2] + 0.3, ya], ...asf, [RESTO[2] + 0.3, yb]], 0.08, { clase: "g4", borde: "lo" }), { x: 100, key: 40 });
    const coch = []; for (let j = 0; j < 12; j++) { const y = 25.4 + j * 2.5; coch.push([[xr(y) - 0.15, y, 0.1], [xr(y) - 5.2, y, 0.1]]); }
    for (let j = 0; j < 11; j++) { const a = 25.4 + j * 2.5, b = a + 2.5; coch.push([[xr(a) - 5.2, a, 0.1], [xr(b) - 5.2, b, 0.1]]); }
    const mot = []; for (let j = 0; j < 8; j++) { const y = 5 + j * 1.3; mot.push([[xr(y) - 0.15, y, 0.1], [xr(y) - 2.2, y, 0.1]]); }
    for (let j = 0; j < 7; j++) { const a = 5 + j * 1.3, b = a + 1.3; mot.push([[xr(a) - 2.2, a, 0.1], [xr(b) - 2.2, b, 0.1]]); }
    put("marks", st, lines(coch.concat(mot), { tone: "hi" }), { x: 100, key: 41, t0: tAt(st) + 0.5 });
    put("pad", st, plano(rect(...PAS), 0.14, { clase: "g1", borde: "lo" }), { x: 40, key: 0, t0: tAt(st) + 0.2 });
    put("pad", st, plano(rect(PAS[0], 26.6, Q.x0 - 0.3, 27.6), 0.14, { clase: "g1", borde: "lo" }), { x: 20, key: 0.5, t0: tAt(st) + 0.4 });
    // fuelle vegetal sobre la ruta
    const arb = []; for (let y = 3; y < 56; y += 4.6) arb.push([xr(y) + 1.4, y]);
    arb.sort((p, q) => kd(...p) - kd(...q)).forEach(([x, y], i) => put("mid", st, cono(x, y, 0.06, 1.3, 4.6, { tone: "mid", crease: "none" }), { key: kd(x, y, 2), t0: tAt(st) + 0.8 + i * 0.05 }));
  }
  // ---- 31 ingreso con garita sobre la isleta de la calle del barrio ----
  {
    const sg = S["Ingreso con garita"], dir = unit([1, 0.08916]), nn = [-dir[1], dir[0]];
    const xg = 101.0, c = [xg, ys(xg) + 0.3 + 4.66 + 0.15], p = (s, o) => [c[0] + dir[0] * s + nn[0] * o, c[1] + dir[1] * s + nn[1] * o];
    const isla = [p(-24, -0.15), p(-2.8, -0.15), p(-2.8, 0.15), p(-24, 0.15)];
    put("mid", sg, T.prisma(isla, 0.03, 0.15, { tone: "hi", className: "g1", crease: "lo" }), { key: kd(c[0] - 12, c[1], 0.1), t0: tAt(sg) });
    const g0 = [c[0] + nn[0] * 0.5, c[1] + nn[1] * 0.5];
    let o = cajaGirada(g0, dir, 5.6, 2.1, 0.03, 0.15, { tone: "lo", crease: "none" }) + cajaGirada(g0, dir, 5.4, 1.9, 0.18, 2.6, { tone: "hi", crease: "lo" }) + cajaGirada(g0, dir, 5.8, 2.3, 2.78, 0.14, { tone: "mid", crease: "lo" });
    o += cajaGirada([g0[0] + nn[0] * 0.96 + dir[0] * 0.8, g0[1] + nn[1] * 0.96 + dir[1] * 0.8], dir, 2.2, 0.05, 1.0, 1.2, vid) + cajaGirada([g0[0] + dir[0] * 2.71 + nn[0] * 0.2, g0[1] + dir[1] * 2.71 + nn[1] * 0.2], [-dir[1], dir[0]], 1.2, 0.05, 1.0, 1.2, vid);
    put("mid", sg, o, { key: kd(c[0], c[1], 1.3), t0: tAt(sg) + 0.4 });
    // barreras en los dos carriles
    const bar1 = (s, o0, o1) => { const a = p(s, o0), b = p(s, o1); return box(a[0] - 0.2, a[1] - 0.2, 0.4, 0.4, 0.03, 1.0, { tone: "mid", className: "g3", crease: "lo" }) + lines([[[a[0], a[1], 0.9], [b[0], b[1], 0.9]]], { tone: "hi" }) + D_([at([b[0], b[1], 0.9])], { size: 0.6, tone: "hi" }); };
    put("mid", sg, bar1(-1.5, -0.4, -4.4) + bar1(2.2, 1.6, 3.0), { key: kd(c[0], c[1] + 2, 1), t0: tAt(sg) + 1.0 });
  }
  // ---- 32 cerco perimetral: postes, tejido y mediasombra (lado del barrio solo con tejido, para no tapar el corte) ----
  {
    const st = S["Cerco perimetral"];
    const lado = (a, b, malla, kk) => { const n = Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 3.2), ps = [], ln = []; let ms = "";
      for (let j = 0; j <= n; j++) ps.push([a[0] + ((b[0] - a[0]) * j) / n, a[1] + ((b[1] - a[1]) * j) / n]);
      for (let j = 0; j < n; j++) { const p = ps[j], q = ps[j + 1]; ln.push([[p[0], p[1], 2.0], [q[0], q[1], 2.0]], [[p[0], p[1], 0.3], [q[0], q[1], 0.3]]);
        if (malla) ms += cara([[p[0], p[1], 0.3], [q[0], q[1], 0.3], [q[0], q[1], 2.0], [p[0], p[1], 2.0]], { tono: 0, clase: "g2", borde: null }); }
      put("mid", st, ms + ps.map(([x, y]) => box(x - 0.05, y - 0.05, 0.1, 0.1, 0.04, 2.1, { tone: "mid", className: "g3", crease: "none" })).join("") + lines(ln, { tone: "lo" }), { key: kk, t0: tAt(st) + (malla ? 0 : 0.8) }); };
    lado(LOTE[3], LOTE[0], true, kd(0, 24, 0) - 8);
    lado(LOTE[0], [LOTE[1][0] - 0.3, LOTE[1][1]], true, kd(50, 0, 0) - 8);
    lado([LOTE[3][0] + 0.3, LOTE[3][1] + 0.03], [Q.x0 - 3.2, ys(Q.x0 - 3.2)], false, kd(20, 48, 1) + 1);
    lado([71.0, ys(71.0)], [98.5, ys(98.5)], false, kd(85, 55, 1) + 1);
    // álamos en los bordes del club (cortina existente)
    const arb = []; for (let x = 2; x < 98; x += 6.5) arb.push([x, -2.2]); for (let y = 6; y < 46; y += 6.5) arb.push([-2.6, y]);
    arb.sort((p, q) => kd(...p) - kd(...q)).forEach(([x, y]) => put("mid", st, cono(x, y, 0.04, 1.2, 10, { tone: "mid", crease: "none" }), { key: kd(x, y, 0) - 9, t0: tAt(st) + 0.6 }));
  }
  // ---- 33 club en funcionamiento: autos en el estacionamiento y luces ----
  {
    const st = S["Club en funcionamiento"];
    const auto = (x, y) => box(x - 2.3, y - 0.9, 4.6, 1.8, 0.12, 0.7, { tone: "mid", className: "g3" }) + box(x - 1.1, y - 0.85, 2.1, 1.7, 0.82, 0.62, { tone: "hi", className: "glass", crease: "lo" });
    [[xr(31.6) - 2.7, 31.6], [xr(39.1) - 2.7, 39.1], [xr(46.6) - 2.7, 46.6], [xr(51.6) - 2.7, 51.6]].forEach(([x, y], i) => put("mid", st, auto(x, y), { key: kd(x, y, 0.8), t0: tAt(st) + 0.4 + i * 0.25 }));
    put("mid", st, [[60, 30.5], [64, 30.5]].map(([x, y]) => box(x, y - 0.8, 0.7, 1.6, 0.12, 0.3, { tone: "hi", className: "g1", crease: "lo" })).join(""), { key: kd(62, 30.5, 0.3), t0: tAt(st) + 1.2, g: "pileta" });
  }

  // ---- vehículos: circulan por el pasillo de canchas (y = 24,75) ----
  const veh = {};
  const rueda = (x, r = 0.5) => Sd(G.disc(0, 0.3, r, G.frameAlong([x, 0.95, r], [0, 1, 0]), P), { tone: "lo" });
  veh.retro = box(-2.4, -1.1, 4.4, 2.2, 0.45, 0.8, { tone: "mid" }) + box(-1.0, -0.9, 1.8, 1.6, 1.25, 1.5, { tone: "hi", crease: "lo" }) + bar([1.4, 0, 1.6], [3.6, 0, 2.6], 0.3, 0.3, [0, 1, 0], { tone: "mid" }) + bar([3.6, 0, 2.6], [4.4, 0, 0.6], 0.25, 0.25, [0, 1, 0], { tone: "mid" })
    + box(4.0, -0.5, 0.8, 1.0, 0.2, 0.5, { tone: "lo", className: "dk" }) + box(-3.2, -1.0, 0.8, 2.0, 0.2, 0.6, { tone: "lo", className: "dk" }) + rueda(-1.6, 0.55) + rueda(1.2, 0.55);
  veh.mixer = box(-4.6, -1.2, 9, 2.4, 0.7, 0.6, { tone: "lo" }) + Sd(G.solidOf([[0, 0.5], [0.6, 1.2], [3.4, 1.2], [5.0, 0.6], [5.1, 0.01]], G.frameAlong([-1.9, 0, 2.2], unit([1, 0, 0.3])), P), { tone: "hi" }) + box(-4.6, -1.2, 2.2, 2.4, 1.3, 2.0, { tone: "hi", crease: "lo" }) + rueda(-3.6) + rueda(2.2) + rueda(3.4);
  veh.cercha = box(-4.6, -1.2, 10, 2.4, 0.7, 0.4, { tone: "lo" }) + box(-4.6, -1.2, 2.2, 2.4, 1.1, 1.9, { tone: "hi", crease: "lo" })
    + bar([-2.0, -0.26, 1.2], [5.2, -0.26, 1.2], 0.08, 0.08, [0, 1, 0], { tone: "mid", className: "dk" }) + bar([-2.0, 0.26, 1.2], [5.2, 0.26, 1.2], 0.08, 0.08, [0, 1, 0], { tone: "mid", className: "dk" })
    + bar([-2.0, -0.26, 1.72], [5.2, -0.26, 1.72], 0.08, 0.08, [0, 1, 0], { tone: "mid", className: "dk" }) + bar([-2.0, 0.26, 1.72], [5.2, 0.26, 1.72], 0.08, 0.08, [0, 1, 0], { tone: "mid", className: "dk" })
    + lines(Array.from({ length: 6 }, (_, i) => [[-2.0 + i * 1.2, 0.26, 1.24], [-1.4 + i * 1.2, 0.26, 1.68]]).concat(Array.from({ length: 6 }, (_, i) => [[-1.4 + i * 1.2, 0.26, 1.68], [-0.8 + i * 1.2, 0.26, 1.24]])), { tone: "lo" }) + rueda(-3.6) + rueda(2.6) + rueda(3.8);
  veh.pick = box(-2.6, -0.95, 5.2, 1.9, 0.45, 0.75, { tone: "mid", className: "g3" }) + box(-1.0, -0.9, 1.9, 1.8, 1.2, 0.75, { tone: "hi", className: "glass", crease: "lo" }) + rueda(-1.7, 0.42) + rueda(1.7, 0.42);
  const YV = 24.75;
  const TR = [["retro", "Movimiento de suelos", 4, 74, 0.8], ["retro", "Canal técnico", 4, 74, 0.8], ["mixer", "Quincho · vigas de fundación", 4, 33, 0.6], ["mixer", "Quincho · platea", 4, 33, 0.6],
    ["cercha", "Quincho · cerchas", 4, 31, 0.5], ["retro", "Pileta · excavación", 76, 60, 0.6], ["mixer", "Pileta · hormigón", 76, 60, 0.6], ["pick", "Club en funcionamiento", 4, 70, 0.8]];
  const tracks = TR.map(([v, st, x0, x1, fr]) => { const i = S[st]; return { v, y: YV, x0, x1, t0: START[i], t1: START[i] + STEPS[i][2], a: START[i] + 0.12, b: START[i] + 0.12 + STEPS[i][2] * fr }; });
  const vx = k.axisVector(P, [1, 0, 0]), vy = k.axisVector(P, [0, 1, 0]), vz = k.axisVector(P, [0, 0, 1]);
  return { P, base: base.join(""), parts, veh, tracks, vx, vy, vz, largo: 110, START, TOTAL, width, height };
}
