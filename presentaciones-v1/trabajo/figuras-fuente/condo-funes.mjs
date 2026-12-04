// Condo Funes en estilo anatomy: condominio de 10 casas de ZLT Home en Catamarca 1140, Funes (Santa Fe), armándose por
// rubros de obra, con una casa tipo A en corte, ampliada 2,3 veces sobre un pedestal.
// FUENTES: no hay biblioteca técnica del proyecto en las carpetas sincronizadas (ni plantas de obra, cortes, vistas,
// implantación, cómputo ni cronograma). Todo sale del brochure publicado «condo-funes.pdf» (plantas de comercialización
// de «Duplex premium», «Vivienda tipo A» y «Vivienda tipo B», superficies y lista de ambientes) y de sus dos fotos aéreas
// de la obra terminada. Las carpetas «Girasoles» (Compras, Ventas, Legales, Cómputos) son de otro fideicomiso (Lumina):
// no se usaron. Medidas leídas de esas plantas a escala (ver DEDUCIDAS); lo demás está en SIN_DATO.
// Nada de precios, montos, socios ni condiciones comerciales.
import { k, G, tiempos, herramientas, piezas, unit, areaPoli } from "./comun.mjs";

export const ID = "condo-funes", TITULO = "Condo Funes";
export const ACENTO = "#6A6630", ACENTO_CARAS = ["#8E8A4C", "#6A6630"];      // verde oliva del brochure
export const ETIQUETA = "Condo Funes: condominio de 10 casas de dos plantas en Funes, Santa Fe, con calle central, cocheras, galerías y piscinas, armándose por rubros de obra, con una casa tipo A en corte.";
export const VISTA = { w: 1600, h: 720 };
export const TRAZO = 0.75;

export const STEPS = [
  ["Predio en Catamarca 1140", "Predio arbolado en el centro de Funes, con frente a calle Catamarca (brochure). Superficie del predio: sin dato (no hay plano de mensura en las carpetas).", 2.8],
  ["Replanteo de lotes", "10 lotes: 8 tipo A de 295 m² (unos 21 × 14 m) a los lados de la calle y 2 tipo B de 421 m² al fondo (brochure; reparto leído en las fotos aéreas).", 3.0],
  ["Limpieza y nivelación", "Limpieza del predio conservando la arboleda existente (fotos aéreas). Movimiento de suelos: sin dato.", 2.4],
  ["Cerco perimetral", "Muro perimetral alrededor del predio (fotos aéreas). Altura y material: sin dato.", 2.4],
  ["Redes bajo la calle", "Agua, cloaca y energía hacia cada lote. Trazado, diámetros y conexiones: sin dato.", 2.4],
  ["Fundaciones", "Tipo, medidas y armaduras: sin dato (no hay plano de estructura). En el corte se dibujan esquemáticas: viga perimetral bajo los muros y platea.", 2.6],
  ["Muros de planta baja", "Volumen de planta baja de unos 4,9 × 14,1 m contra el fondo de cada lote (plantas del brochure).", 2.8],
  ["Losa sobre planta baja", "Losa plana sobre el volumen de planta baja (fotos). Espesor y sistema: sin dato.", 2.4],
  ["Columnas del voladizo", "Dos columnas finas bajo el extremo de la planta alta (fotos aéreas y de la galería). Sección: sin dato.", 2.4],
  ["Planta alta", "Volumen de unos 11,7 × 4,5 m cruzado sobre la planta baja y volado unos 6,8 m sobre la galería (planta alta del brochure).", 3.0],
  ["Cubiertas planas", "Techos planos con borde de carga en las dos plantas (fotos aéreas). Aislación y membrana: sin dato.", 2.4],
  ["Revestimiento de planta alta", "Planta alta revestida en tablas horizontales oscuras (fotos del brochure). Material: sin dato.", 2.8],
  ["Revoque y pintura", "Planta baja y bordes en blanco (fotos del brochure).", 2.2],
  ["Aberturas", "Ventanales hacia la galería en planta baja y ventanas en la planta alta (plantas y fotos). Medidas: sin dato.", 2.8],
  ["Instalación sanitaria", "Toilette en planta baja, baño completo y baño en suite en planta alta (brochure: 1,05 × 2,60, 1,35 × 3,15 y 1,35 × 3,15 m).", 2.6],
  ["Termotanques solares", "Un equipo solar sobre el techo de cada casa (fotos aéreas). Capacidad: sin dato.", 2.2],
  ["Electricidad", "Pilar de medición por lote sobre la calle (fotos aéreas). Potencia: sin dato.", 2.2],
  ["Tabiques y escalera", "Escalera contra el muro del fondo; dormitorio 3,15 × 3,40, vestidor 1,55 × 3,15 y suite 2,60 × 4,20 en planta alta (brochure).", 2.8],
  ["Cocina y muebles", "Cocina de 4,55 × 2,45 con isla; comedor y living de 3,40 × 4,50; escritorio de 3,05 × 2,15 (brochure).", 2.8],
  ["Galería", "Galería de 30 m² bajo la planta alta volada, abierta al jardín (brochure).", 2.4],
  ["Piscinas", "Piscina de 5,00 × 3,00 m en cada casa, según el brochure («Duplex premium»); las fotos aéreas no las muestran.", 2.6],
  ["Pérgolas de cochera", "Cochera exclusiva por casa bajo pérgola metálica (brochure y plantas).", 2.6],
  ["Calle principal", "Calle central de Pavitec desde el ingreso hasta los lotes tipo B (brochure). Ancho deducido: 6 m.", 2.8],
  ["Huellas y senderos", "Huellas de hormigón en el césped hacia cada cochera y sendero de losetas a la entrada (plantas del brochure).", 2.6],
  ["Iluminación general", "Balizas a lo largo de la calle (brochure, «Iluminación general»; ubicación según fotos).", 2.2],
  ["Ingreso controlado", "Portón y garita sobre calle Catamarca; seguridad las 24 horas (brochure y fotos aéreas).", 2.6],
  ["Cercos verdes", "Cercos vivos y canteros en cada lote (plantas del brochure).", 2.4],
  ["Parquización", "Parquización en lotes y espacios comunes, con la arboleda del predio (brochure). Especies: sin dato.", 2.6],
  ["Condominio terminado", "10 casas de dos plantas, cada una con 130 m² cubiertos, 30 m² de galería, cochera y piscina (brochure). Estado: terminado (ficha).", 3.4],
];
const { START, TOTAL, S } = tiempos(STEPS);

export const GROUPS = [
  ["terreno", "Predio y cerco", "Predio arbolado en Catamarca 1140 con muro perimetral; 10 lotes de 295 y 421 m²."],
  ["fundaciones", "Fundaciones y redes", "Fundaciones y redes bajo la calle: sin dato, se dibujan esquemáticas."],
  ["estructura", "Planta baja y estructura", "Volumen de planta baja de 4,9 × 14,1 m, losa y columnas del voladizo."],
  ["plantaalta", "Planta alta", "Volumen de 11,7 × 4,5 m volado 6,8 m sobre la galería, con revestimiento oscuro."],
  ["cubierta", "Cubiertas", "Techos planos con borde y termotanque solar."],
  ["fachada", "Aberturas y terminaciones", "Ventanales a la galería, ventanas de la planta alta, revoque blanco."],
  ["interiores", "Interiores", "Cocina, comedor, living, toilette, escalera, 2 dormitorios, 2 baños y vestidor."],
  ["exteriores", "Galería, piscina y cochera", "Galería de 30 m², piscina de 5 × 3 m y cochera bajo pérgola en cada casa."],
  ["comunes", "Calle e ingreso", "Calle de Pavitec, huellas, balizas, portón y garita."],
  ["paisajismo", "Parquización", "Cercos vivos, canteros, césped y árboles."],
  ["operacion", "Condominio habitado", "Autos en las cocheras."],
];
export const EXPLODE = { terreno: [0, 0, -8], fundaciones: [0, 0, -5], estructura: [0, 0, 1], plantaalta: [0, 0, 7], cubierta: [0, 0, 13], fachada: [0, 0, 4], interiores: [0, 0, 0.5], exteriores: [0, 0, -2], comunes: [0, 0, -3], paisajismo: [0, 0, -8], operacion: [0, 0, 6] };
const GRUPO = ["terreno", "terreno", "terreno", "terreno", "fundaciones", "fundaciones", "estructura", "estructura", "plantaalta",
  "plantaalta", "cubierta", "plantaalta", "fachada", "fachada", "interiores", "cubierta", "comunes", "interiores", "interiores",
  "exteriores", "exteriores", "exteriores", "comunes", "comunes", "comunes", "comunes", "paisajismo", "paisajismo", "operacion"];
const grupoDe = (step) => GRUPO[step];

export const TIRA = [1, 5, 6, 9, 11, 17, 22, 28];
export const CORTE = "Al este del predio, una casa tipo A (espejada) en corte, ampliada 2 veces: fundación esquemática y platea, muros de planta baja con el del frente cortado, losa, planta alta volada sobre la galería con el muro lateral cortado, columnas del voladizo, y los ambientes del brochure: cocina con isla, comedor, living, toilette, escalera y escritorio abajo; baño, dormitorio, baño en suite, vestidor y suite arriba; galería, piscina y cochera con pérgola.";
export const FICHA = [
  ["Ubicación", "Catamarca 1140 · Funes, Santa Fe", "Brochure"],
  ["Viviendas", "10 casas en condominio", "Brochure"],
  ["Casa", "2 plantas · 130 m² cubiertos + 30 m² de galería", "Brochure (tipos A y B)"],
  ["Lotes", "Tipo A 295 m² · tipo B 421 m²", "Brochure"],
  ["Comunes", "Calle de Pavitec, parquización, iluminación e ingreso controlado", "Brochure"],
  ["Estado", "Terminado", "Ficha web"],
];
export const FUENTES = [
  "Cantidad de viviendas (10), dirección (Catamarca 1140, Funes), superficies (130 m² cubiertos, 30 m² de galería, lotes de 295 y 421 m²), ambientes y sus medidas, piscina de 5,00 × 3,00 m, espacios comunes (calle de Pavitec, parquización, iluminación, ingreso controlado): brochure «condo-funes.pdf» (REPO WEB ZLT V2\\Home\\brochures), páginas «Duplex premium», «Vivienda tipo A», «Vivienda tipo B» y resumen de tipologías.",
  "Forma y posición de la casa en el lote (volumen de planta baja contra el fondo, planta alta cruzada y volada sobre la galería, cochera con pérgola, huellas, sendero, cercos): plantas baja y alta de «Vivienda tipo A» y «Duplex premium» del brochure, medidas a escala (ver DEDUCIDAS).",
  "Casa tipo B girada 90° en el lote del fondo: plantas de «Vivienda tipo B» del brochure.",
  "Implantación (calle central con 4 casas por lado, 2 casas al fondo, ingreso con portón y garita sobre la calle, muro perimetral, arboleda, balizas, pilares de medición y termotanques solares): las dos fotos aéreas del brochure (páginas 2 y 5). No hay plano de implantación.",
  "Revestimiento de tablas oscuras en la planta alta, planta baja blanca, columnas finas bajo el voladizo y techos planos: fotos del brochure (páginas 4 y 15).",
  "Estado «Terminado», ubicación y color de acento: ficha «condo-funes» de catalogo.js y tapa del brochure.",
];
export const DEDUCIDAS = [
  "Escala de las plantas del brochure: el lote tipo A dibujado mide 998 × 1490 px; con 295 m² da 14,07 × 20,97 m (70,9 px/m). Verificación: el ancho interior del volumen de planta baja (4,6 m) coincide con la cocina de 4,55 m y el living de 4,50 m del listado (±3 %).",
  "Medidas de la casa a esa escala: planta baja 4,94 × 14,08 m (70 m²), planta alta 11,7 × 4,48 m (52 m²), galería bajo el voladizo de unos 6,1 × 4,4 m; suman unos 122 m² de planta más muros, coherente con los 130 m² publicados.",
  "La piscina de 5,00 × 3,00 m dibujada en «Duplex premium» queda más chica que la escala del lote (unos 3,8 × 2,5 m): se respeta la medida del listado. En los lotes tipo B la piscina no está dibujada; se ubica en el jardín.",
  "Lote tipo B: unos 21,0 × 20,0 m, tomando como escala el ancho de 4,48 m de la planta alta en «Vivienda tipo B» (da unos 420 m² contra los 421 publicados).",
  "Calle central de 6 m y frentes de 21 m sobre la calle: medidos en la foto aérea tomando como escala los 11,7 m de la planta alta (unos 17,5 px/m). Reparto 8 tipo A + 2 tipo B: deducido de la foto aérea (4 casas por lado y 2 al fondo).",
  "Alturas: planta baja de 3,15 m y planta alta hasta 6,15 m, con bordes de techo de 0,25 m, estimadas sobre las fotos con el ancho de la planta alta como referencia; no hay cortes.",
  "Ingreso: franja de 8 m entre calle Catamarca y el primer lote, con portón y garita, estimada en la foto aérea.",
  "Ubicación de las columnas del voladizo (a 0,2 m del extremo), de los termotanques, de las balizas y de los pilares de medición: según las fotos, sin cotas.",
  "Corte: fundación (viga perimetral y platea) esquemática; tabiques interiores de 2,6 m; muebles a la escala de las plantas.",
];
export const SIN_DATO = [
  "Planos de obra (plantas de arquitectura, cortes, vistas, estructura, instalaciones), plano de mensura e implantación: no están en las carpetas sincronizadas; solo hay brochure, fotos y renders de comercialización.",
  "Sistema constructivo: tipo de fundación, estructura (hormigón, metálica o mixta), muros y paquete de cubierta.",
  "Cómputo y cronograma de obra: no se encontraron; el orden de los pasos es el habitual por rubros.",
  "Superficie total del predio y medidas de los espacios comunes.",
  "Redes de agua, cloaca, pluviales y electricidad; potencias y capacidad de los termotanques.",
  "Medidas de aberturas, altura del muro perimetral, portón y garita; especies de la parquización.",
];

// ---------------- geometría (metros). x a lo largo de la calle central (0 = línea municipal de Catamarca), y transversal ----------------
export const L = 175;
const X0 = -12;
const orientar = (p) => (areaPoli(p) < 0 ? [...p].reverse() : p);
const rX = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
const XA = 8, LA = 21, PA_ = 14, XB = XA + 4 * LA, LBX = 20.05, LBY = 21, CA = 3;   // ingreso, lotes A, fondo B, media calle
const XF = XB + LBX;                                                                  // fondo del predio

// casa: u desde el muro del fondo (0) hacia la calle; v a lo largo del frente
const CASA = { pbU: 4.94, pbV: 14.08, paU: 11.7, paW: 4.48, zP: 0.15, zL: 2.95, zA: 3.15, zT: 5.95, zR: 6.15, zB: 6.4 };
// lotes: W(u, v) → [x, y]; tipo A: lote 14 × 21; tipo B: lote 20,05 × 21 con la casa girada
const LOTES = [];
for (let i = 0; i < 4; i++) {
  const x0 = XA + i * LA;
  LOTES.push({ id: "A" + (i + 1), tipo: "A", U: PA_, V: LA, x0, W: (u, v) => [x0 + v, -(CA + PA_) + u], bar: 6.0, lado: -1 });
  LOTES.push({ id: "A" + (i + 5), tipo: "A", U: PA_, V: LA, x0, W: (u, v) => [x0 + v, CA + PA_ - u], bar: 6.0, lado: 1 });
}
LOTES.push({ id: "B1", tipo: "B", U: LBX, V: LBY, x0: XB, W: (u, v) => [XF - u, -LBY + v], bar: 3.1, lado: -1 });
LOTES.push({ id: "B2", tipo: "B", U: LBX, V: LBY, x0: XB, W: (u, v) => [XF - u, LBY - v], bar: 3.1, lado: 1 });
// elementos del lote según el tipo (u0, v0, u1, v1)
const EXT = {
  A: { gal: [5.92, 6.29, 11.99, 10.73], sen: [4.94, 0.2, 5.92, 15.2], perg: [0.25, 15.2, 5.9, 20.1], pis: [7.3, 1.6, 12.3, 4.6],
    huellas: { u0: 5.9, u1: 14, vs: [15.7, 17.0, 18.2, 19.5], eje: "u" }, losetas: { v0: 14.25, v1: 14.95, u0: 6.1, u1: 13.6, eje: "u" },
    cerco: [[6.5, 0.15, 13.85, 0.6], [13.4, 0.6, 13.85, 13.0]], cant: [6.0, 13.3, 13.4, 14.1] },
  B: { gal: [5.4, 2.5, 11.5, 6.9], sen: [4.94, 0.4, 5.6, 14.5], perg: [0.3, 15.0, 5.6, 20.4], pis: [13.6, 3.0, 16.6, 8.0],
    huellas: { u0: 5.6, u1: 20.05, vs: [15.5, 16.6, 17.8, 19.0, 20.1], eje: "u" }, losetas: { v0: 13.4, v1: 14.0, u0: 5.8, u1: 19.6, eje: "u" },
    cerco: [[0.2, 0.15, 19.8, 0.6]], cant: [6.0, 12.6, 19.0, 13.3] },
};

export function build({ width = 1600, height = 720, azimuth = 62, elevation = 26, pad = 4 } = {}) {
  const LOT = { x: X0, y: -27, w: L, d: 56, r: 4 };
  const SC = 2.0, PED = { x: XF + 12, y: -24, w: 34, d: 49 }, ZP = 0.8, ZB = ZP + 1.2 * SC;
  const P = k.fitProjection([...k.boxCorners(LOT, -6, 0), [PED.x, PED.y, ZB + 6.6 * SC], [PED.x + PED.w, PED.y + PED.d, ZB + 6.6 * SC], [0, -21, 9], [XF, -21, 9]], width, height, { pad, azimuth, elevation });
  const T = herramientas(P);
  const { at, Sd, Ln, D_, depth, box, bar, prisma, cajaGirada, lines, poli, cyl, cono, plano, grupo } = T;
  const LAYER = { ground: -9e6, earth: -8e6, bed: -7e6, pad: -6e6, lotl: -5e6, net: -4e6, mid: 0, top: 8e6 };
  const { parts, put, tAt } = piezas({ STEPS, START, LAYER, grupoDe, largo: L });
  const kd = (x, y, z = 0) => depth([x, y, z]);
  const xs = (x) => x - X0;
  const pr = (pts, z, h, st) => prisma(orientar(pts), z, h, st);
  const vid = { tone: "lo", className: "glass", crease: "none" };
  const acc = { tone: "mid", className: "acc", crease: "lo" };
  const blanco = { tone: "hi", crease: "lo" }, horm = { tone: "mid", className: "g2", crease: "lo" };
  const oscuro = { tone: "lo", className: "dk", crease: "lo" }, metal = { tone: "lo", className: "dk", crease: "none" };
  const verde = { tone: "mid", className: "g3", crease: "lo" };

  // ---- base: placa con regla cada 10 m, calle Catamarca, pedestal del corte ----
  const base = [];
  base.push(`<path class="iso-halo" d="${k.haloOf(LOT, -9, 6, P)}"/>`);
  for (const [x, y] of k.corners(LOT, 10).sort((a, b) => kd(...a) - kd(...b))) base.push(Sd(k.cylinder(x, y, 4, -9, 3, P, 24), { tone: "lo" }));
  base.push(Sd(k.slabOf(LOT, -6, 6, P, 8, 1.2), { tone: "mid" }), Ln(k.planOutline(k.insetPlan(LOT, 4), 0, P, 4), { tone: "lo" }));
  { const yr = LOT.y + LOT.d - 4.2, t = k.topTicks(X0 + 6, XF + 2, 2, 5, yr, 0.2, [0.9, 3.3], P);
    base.push(Sd(k.slabOf({ x: X0 + 5, y: yr, w: XF + 4 - X0 - 5, d: 3.2, r: 0.3 }, 0, 0.2, P, 2), { tone: "lo", crease: "none" }), Ln(t.minor, { tone: "lo" }), Ln(t.major, { tone: "mid" }));
    base.push(D_(k.corners(LOT, 2.5).map(([x, y]) => at([x, y, 0])), { size: 0.9 })); }
  // calle Catamarca (calzada de tierra con cordones) al oeste del predio
  { const y0 = LOT.y + 5, y1 = LOT.y + LOT.d - 7;
    base.push(plano(rX(-9.5, y0, -1.5, y1), 0.04, { clase: "g2", borde: "lo" }), poli([[-5.5, y0], [-5.5, y1]], 0.07, { tone: "faint", dashed: true }));
    base.push(k.faceTextSvg(k.topMatrix([-7.6, y1 - 3], 0.06, P, "y"), "CATAMARCA", { size: 2.0, tone: "lo" })); }
  base.push(box(PED.x, PED.y, PED.w, PED.d, 0, ZP, { tone: "lo", crease: "lo" })
    + k.faceTextSvg(k.topMatrix([PED.x + 1.5, PED.y + PED.d - 3.4], ZP + 0.02, P, "x"), "CASA TIPO A EN CORTE", { size: 2.2, tone: "mid" })
    + k.faceTextSvg(k.topMatrix([PED.x + 1.5, PED.y + PED.d - 1.1], ZP + 0.02, P, "x"), "LOTE DE 295 M² · AMPLIADA 2 VECES", { size: 1.3, tone: "lo" }));

  // predio: rectángulo de los lotes A más el fondo de los lotes B
  const PRED = [[0, -(CA + PA_)], [XB, -(CA + PA_)], [XB, -LBY], [XF, -LBY], [XF, LBY], [XB, LBY], [XB, CA + PA_], [0, CA + PA_]];
  // ---- 0 Predio: estacas y suelo ----
  { const s = S["Predio en Catamarca 1140"], fuera = START[S["Calle principal"]];
    put("ground", s, plano(PRED, 0.1, { tono: 3 }), { x: xs(50), key: 1, t0: 0 });
    PRED.forEach(([x, y]) => put("mid", s, box(x - 0.3, y - 0.3, 0.6, 0.6, 0, 1.8, { tone: "hi" }), { x: xs(x), key: kd(x, y, 1), t1: fuera }));
    put("lotl", s, poli(PRED, 0.3, { tone: "lo", dashed: true }, true), { x: xs(0), t1: fuera, frac: 0.2 }); }
  // ---- 1 Replanteo: líneas de lotes y eje de la calle ----
  { const s = S["Replanteo de lotes"], fuera = START[S["Huellas y senderos"]], l = [];
    for (let i = 0; i <= 4; i++) { const x = XA + i * LA; l.push([[x, -(CA + PA_), 0.3], [x, -CA, 0.3]], [[x, CA, 0.3], [x, CA + PA_, 0.3]]); }
    l.push([[XA, -CA, 0.3], [XB, -CA, 0.3]], [[XA, CA, 0.3], [XB, CA, 0.3]], [[XB, 0, 0.3], [XF, 0, 0.3]], [[XB, -LBY, 0.3], [XB, LBY, 0.3]]);
    put("lotl", s, lines(l, { tone: "lo" }) + D_(l.flatMap(([a, b]) => [at(a), at(b)]), { size: 0.5, tone: "hi" }), { x: xs(50), key: 2, t1: fuera }); }
  // ---- 2 Limpieza: matas que se retiran ----
  { const s = S["Limpieza y nivelación"];
    for (let f = 0; f < 5; f++) { const x0 = f * 24, m = [];
      for (let a = 0; a < 22; a++) { const px = x0 + 1 + ((a * 13.7) % 22), py = -19 + ((a * 23.3 + f * 7) % 38);
        if (px > XF - 1) continue; m.push([[px, py, 0.12], [px + 0.7, py + 0.3, 1.1]], [[px + 0.8, py, 0.12], [px + 0.4, py + 0.2, 1.3]]); }
      put("ground", s, lines(m, { tone: "lo" }), { key: 2 + f, t0: 0, t1: tAt(s, xs(x0 + 12)) }); }
    put("earth", s, plano(PRED, 0.14, { tono: 1 }), { x: xs(50), key: 3 }); }
  // ---- 3 Cerco perimetral (muro con pilastras) ----
  { const s = S["Cerco perimetral"], h = 2.0, t = 0.2;
    const tramos = [[[0, CA + PA_], [XB, CA + PA_]], [[XB, CA + PA_], [XB, LBY]], [[XB, LBY], [XF, LBY]], [[XF, LBY], [XF, -LBY]], [[XF, -LBY], [XB, -LBY]], [[XB, -LBY], [XB, -(CA + PA_)]], [[XB, -(CA + PA_)], [0, -(CA + PA_)]],
      [[0, -(CA + PA_)], [0, -4.5]], [[0, 4.5], [0, CA + PA_]]];
    for (const [a, b] of tramos) { const d = [b[0] - a[0], b[1] - a[1]], Ln_ = Math.hypot(...d), u = [d[0] / Ln_, d[1] / Ln_], n = [-u[1] * t / 2, u[0] * t / 2];
      const pts = [[a[0] + n[0], a[1] + n[1]], [b[0] + n[0], b[1] + n[1]], [b[0] - n[0], b[1] - n[1]], [a[0] - n[0], a[1] - n[1]]];
      const c = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], pil = [];
      for (let q = 0; q <= Ln_ + 0.01; q += Math.max(3, Ln_ / Math.round(Ln_ / 3.5))) pil.push(cajaGirada([a[0] + u[0] * q, a[1] + u[1] * q], u, 0.4, 0.4, 0, h + 0.15, { tone: "hi", crease: "lo" }));
      put("mid", s, pr(pts, 0, h, { tone: "mid", className: "g1", crease: "lo" }) + pil.join(""), { x: xs(c[0]), key: kd(c[0], c[1], 1) - (Math.abs(c[1]) > 18 && c[1] < 0 ? 40 : 0) }); } }
  // ---- 4 Redes bajo la calle (esquemáticas) ----
  { const s = S["Redes bajo la calle"], fuera = START[S["Calle principal"]] + 0.8;
    const tr = [[[0.5, -1.2], [XB + 2, -1.2]], [[0.5, 1.2], [XB + 2, 1.2]]];
    for (let i = 0; i < 4; i++) { const x = XA + i * LA + 10.5; tr.push([[x, -1.2], [x, -CA - 0.8]], [[x, 1.2], [x, CA + 0.8]]); }
    tr.push([[XB + 2, -1.2], [XB + 2, -4]], [[XB + 2, 1.2], [XB + 2, 4]]);
    put("net", s, grupo("lacc", tr.map((p) => poli(p, 0.2, { tone: "mid", dashed: true })).join("")) + D_(tr.flatMap((p) => [at([...p[0], 0.2]), at([...p.at(-1), 0.2])]), { size: 0.5, tone: "hi" }), { x: xs(50), key: 1, t1: fuera }); }

  // ---- casas ----
  for (const lt of LOTES) {
    const { W, U, V, bar: bv } = lt, E = EXT[lt.tipo], C = CASA;
    const R = (u0, v0, u1, v1) => orientar([W(u0, v0), W(u1, v0), W(u1, v1), W(u0, v1)]);
    const c = W(C.pbU, C.pbV / 2), kb = kd(c[0], c[1]);
    const xl = (u, v) => xs(W(u, v)[0]);
    const KK = (lv, f = 0) => kb + lv * 0.05 + f * 0.001;
    const cl = W(U / 2, V / 2);
    // lote: césped (aparece con la parquización) y huella del replanteo
    put("bed", S["Parquización"], plano(R(0.15, 0.15, U - 0.15, V - 0.15), 0.18, { tono: 1, borde: "lo" }), { x: xl(U / 2, V / 2), key: 40 + kd(cl[0], cl[1]) * 0.001 });
    // fundaciones esquemáticas: viga perimetral del volumen de planta baja y bases de las columnas
    put("pad", S["Fundaciones"], plano(R(-0.25, -0.25, C.pbU + 0.25, C.pbV + 0.25), 0.16, { clase: "g2", borde: "mid" }) + plano(R(0.25, 0.25, C.pbU - 0.25, C.pbV - 0.25), 0.165, { clase: "dk", borde: "lo" })
      + [bv + 0.2, bv + C.paW - 0.2].map((v) => plano(R(C.paU - 0.7, v - 0.4, C.paU + 0.1, v + 0.4), 0.17, { clase: "g2", borde: "mid" })).join(""), { x: xl(2, 7), key: 10 + kb * 0.001 });
    // galería (solado) y sendero lateral
    put("pad", S["Galería"], plano(R(...E.gal), 0.24, { clase: "g1", borde: "mid" }) + plano(R(...E.sen), 0.235, { clase: "g1", borde: "lo" }), { x: xl(8, 8), key: 60 + kb * 0.001 });
    // piscina
    { const [u0, v0, u1, v1] = E.pis;
      put("pad", S["Piscinas"], plano(R(u0 - 0.35, v0 - 0.35, u1 + 0.35, v1 + 0.35), 0.25, { clase: "g1", borde: "mid" }) + plano(R(u0, v0, u1, v1), 0.255, { clase: "glass", borde: "mid" }), { x: xl(u0, v0), key: 62 + kb * 0.001 }); }
    // planta baja: volumen con muros blancos
    put("mid", S["Muros de planta baja"], pr(R(0, 0, C.pbU, C.pbV), C.zP, C.zL - C.zP, blanco), { x: xl(2, 7), key: KK(2) });
    put("pad", S["Muros de planta baja"], pr(R(-0.05, -0.05, C.pbU + 0.05, C.pbV + 0.05), 0, C.zP, horm), { x: xl(2, 7), key: 80 + kb * 0.001 });
    // losa sobre planta baja y borde
    put("mid", S["Losa sobre planta baja"], pr(R(-0.05, -0.05, C.pbU + 0.05, C.pbV + 0.05), C.zL, C.zA - C.zL, { tone: "mid", className: "g2", crease: "lo" }), { x: xl(2, 7), key: KK(3) });
    { const e = 0.2, z = C.zA, h = 0.25, st = { tone: "hi", crease: "lo" };
      const tramos = [[0, 0, e, bv], [C.pbU - e, 0, C.pbU, bv], [0, 0, C.pbU, e], [0, bv + C.paW, e, C.pbV], [C.pbU - e, bv + C.paW, C.pbU, C.pbV], [0, C.pbV - e, C.pbU, C.pbV]];
      put("mid", S["Cubiertas planas"], tramos.map((q) => pr(R(...q), z, h, st)).join(""), { x: xl(2, 7), key: KK(3.5) }); }
    // columnas del voladizo
    for (const v of [bv + 0.2, bv + C.paW - 0.2]) { const p = W(C.paU - 0.25, v);
      put("mid", S["Columnas del voladizo"], cajaGirada(p, [1, 0], 0.14, 0.14, 0.25, C.zA - 0.25, metal), { x: xs(p[0]), key: KK(4, v) }); }
    // planta alta: volumen cruzado
    const RB = R(0, bv, C.paU, bv + C.paW);
    put("mid", S["Planta alta"], pr(R(0, bv, C.paU, bv + C.paW), C.zA - 0.2, 0.2, horm) + pr(RB, C.zA, C.zT - C.zA, blanco), { x: xl(6, bv), key: KK(5) });
    // revestimiento de tablas horizontales en las 4 caras (se dibuja como piel oscura con juntas)
    { const sk = 0.04, sh = pr(R(-sk, bv - sk, C.paU + sk, bv + C.paW + sk), C.zA, C.zT - C.zA, oscuro), jt = [];
      for (let z = C.zA + 0.45; z < C.zT - 0.1; z += 0.45) { const ring = [W(-sk, bv - sk), W(C.paU + sk, bv - sk), W(C.paU + sk, bv + C.paW + sk), W(-sk, bv + C.paW + sk)];
        for (let i = 0; i < 4; i++) jt.push([[...ring[i], z], [...ring[(i + 1) % 4], z]]); }
      put("mid", S["Revestimiento de planta alta"], sh + lines(jt, { tone: "faint" }), { x: xl(6, bv), key: KK(5.5) }); }
    // cubierta de planta alta y borde
    put("mid", S["Cubiertas planas"], pr(R(-0.06, bv - 0.06, C.paU + 0.06, bv + C.paW + 0.06), C.zT, C.zR - C.zT, { tone: "mid", className: "g2", crease: "lo" })
      + [[-0.06, bv - 0.06, 0.2, bv + C.paW + 0.06], [C.paU - 0.2, bv - 0.06, C.paU + 0.06, bv + C.paW + 0.06], [0.2, bv - 0.06, C.paU - 0.2, bv + 0.2], [0.2, bv + C.paW - 0.2, C.paU - 0.2, bv + C.paW + 0.06]].map((q) => pr(R(...q), C.zR, C.zB - C.zR, { tone: "hi", crease: "lo" })).join(""), { x: xl(6, bv), key: KK(6) });
    // termotanque solar sobre la planta alta (paneles inclinados + tanque)
    { const p0 = W(2.2, bv + 1.2), p1 = W(2.2, bv + 3.3), z0 = C.zR + 0.05;
      put("mid", S["Termotanques solares"], pr(R(1.6, bv + 1.0, 3.2, bv + 3.5), z0, 0.12, metal) + cajaGirada(W(1.9, bv + 2.25), unit([p1[0] - p0[0], p1[1] - p0[1]]), 2.2, 0.5, z0 + 0.12, 0.5, { tone: "hi", crease: "lo" }), { x: xl(2, bv), key: KK(7) }); }
    // aberturas: ventanales de planta baja hacia la galería (cara u = pbU) y ventanas de planta alta
    { const g = [], zs = C.zP + 0.05, h = 2.4;
      const vent = lt.tipo === "A" ? [[1.6, 6.25], [7.8, 10.5], [10.6, 12.7]] : [[1.0, 3.0], [8.0, 13.2]];
      for (const [v0, v1] of vent) g.push(pr(R(C.pbU, v0, C.pbU + 0.06, v1), zs, h, vid));
      const mull = []; for (const [v0, v1] of vent) for (let v = v0 + 1.1; v < v1 - 0.4; v += 1.1) mull.push([[...W(C.pbU + 0.065, v), zs], [...W(C.pbU + 0.065, v), zs + h]]);
      put("mid", S["Aberturas"], g.join("") + lines(mull, { tone: "mid" }), { x: xl(6, bv), key: KK(2.5) }); g.length = 0;
      const zw = C.zA + 1.0, hw = 1.2;
      for (const [u0, u1] of [[1.5, 2.2], [4.1, 5.3], [9.0, 10.8]]) g.push(pr(R(u0, bv - 0.1, u1, bv - 0.04), zw, hw, vid), pr(R(u0, bv + C.paW + 0.04, u1, bv + C.paW + 0.1), zw, hw, vid));
      g.push(pr(R(C.paU + 0.04, bv + 0.6, C.paU + 0.1, bv + C.paW - 0.6), C.zA + 0.3, 2.2, vid));
      put("mid", S["Aberturas"], g.join(""), { x: xl(6, bv), key: KK(5.8) }); }
    // pilar de medición sobre la calle
    { const p = W(U - 0.3, lt.tipo === "A" ? 20.5 : 14.6);
      put("mid", S["Electricidad"], cajaGirada(p, [1, 0], 0.6, 0.45, 0, 1.4, { tone: "hi", crease: "lo" }) + cajaGirada(p, [1, 0], 0.4, 0.5, 0.6, 0.5, metal), { x: xs(p[0]), key: kd(p[0], p[1], 1) }); }
    // cochera: solado de ripio y pérgola metálica
    { const [u0, v0, u1, v1] = E.perg, s = S["Pérgolas de cochera"];
      put("pad", s, plano(R(u0, v0, u1, v1), 0.25, { clase: "g2", borde: "lo" }), { x: xl(u0, v0), key: 64 + kb * 0.001 });
      const cp = W((u0 + u1) / 2, (v0 + v1) / 2), z = 2.45;
      let pg = "";
      for (const [uu, vv] of [[u0, v0], [u1, v0], [u0, v1], [u1, v1]]) { const p = W(uu, vv); pg += cajaGirada(p, [1, 0], 0.12, 0.12, 0.25, z - 0.25, metal); }
      pg += pr(R(u0, v0 - 0.06, u1, v0 + 0.06), z, 0.18, metal) + pr(R(u0, v1 - 0.06, u1, v1 + 0.06), z, 0.18, metal);
      for (let i = 0; i <= 5; i++) { const uu = u0 + (u1 - u0) * i / 5; pg += pr(R(uu - 0.05, v0 - 0.06, uu + 0.05, v1 + 0.06), z + 0.18, 0.14, metal); }
      put("mid", s, pg, { x: xs(cp[0]), key: kd(cp[0], cp[1], 1.5) }); }
    // huellas de hormigón y losetas del sendero
    { const H = E.huellas, s = S["Huellas y senderos"], hh = [];
      for (const v of H.vs) hh.push(plano(R(H.u0, v - 0.22, H.u1 - 0.05, v + 0.22), 0.26, { clase: "g1", borde: "lo" }));
      const Lo = E.losetas; for (let u = Lo.u0; u < Lo.u1 - 0.3; u += 0.55) hh.push(plano(R(u, Lo.v0, u + 0.35, Lo.v1), 0.26, { clase: "g1", borde: "lo" }));
      put("pad", s, hh.join(""), { x: xl(U / 2, V - 3), key: 66 + kb * 0.001 }); }
    // cercos verdes y cantero
    { const s = S["Cercos verdes"];
      for (const q of E.cerco) { const cc = W((q[0] + q[2]) / 2, (q[1] + q[3]) / 2);
        put("mid", s, pr(R(...q), 0.2, 1.4, verde), { x: xs(cc[0]), key: kd(cc[0], cc[1], 0.7) }); }
      const q = E.cant, cc = W((q[0] + q[2]) / 2, (q[1] + q[3]) / 2), pl = [];
      for (let u = q[0] + 0.4; u < q[2] - 0.2; u += 1.1) { const p = W(u, (q[1] + q[3]) / 2); pl.push(cono(p[0], p[1], 0.32, 0.4, 0.8, { tone: "mid" })); }
      put("mid", s, pr(R(...q), 0.2, 0.12, { tone: "lo", className: "g4", crease: "none" }) + pl.join(""), { x: xs(cc[0]), key: kd(cc[0], cc[1], 0.5) }); }
  }

  // ---- calle central de Pavitec, ingreso, balizas ----
  { const s = S["Calle principal"];
    for (let f = 0; f < 5; f++) { const x0 = f * XB / 5; put("bed", s, plano(rX(x0, -CA, x0 + XB / 5, CA), 0.22, { clase: "g2" }), { x: xs(x0 + 8), key: 10 + f }); }
    put("bed", s, plano(rX(-1.5, -4.5, 0, 4.5), 0.22, { clase: "g2", borde: "lo" }), { x: xs(0), key: 9 });
    const jt = []; for (let x = 1.5; x < XB - 0.5; x += 1.5) jt.push([[x, -CA, 0.23], [x, CA, 0.23]]);
    put("lotl", s, lines(jt, { tone: "faint" }) + poli(rX(0, -CA, XB, CA), 0.235, { tone: "mid" }, true), { x: xs(40), key: 3, frac: 0.9 }); }
  { const s = S["Iluminación general"], bl = [];
    for (let x = XA + 3; x < XB; x += 10.5) for (const y of [-CA - 0.4, CA + 0.4]) bl.push([x, y]);
    bl.forEach(([x, y]) => put("mid", s, cyl(x, y, 0.1, 0.22, 0.85, { tone: "hi" }, 10) + cyl(x, y, 0.13, 1.05, 0.15, { tone: "lo" }, 10), { x: xs(x), key: kd(x, y, 0.6), t0: tAt(s, xs(x)) })); }
  { const s = S["Ingreso controlado"];
    // portón corredizo de barrotes y garita junto al acceso
    const pt = [], z = 2.0;
    for (let y = -4.3; y <= 4.31; y += 0.45) pt.push(cajaGirada([0, y], [0, 1], 0.05, 0.05, 0.25, z - 0.25, metal));
    put("mid", s, pr(rX(-0.06, -4.5, 0.06, 4.5), 0.15, 0.1, metal) + pt.join("") + pr(rX(-0.06, -4.5, 0.06, 4.5), z, 0.12, metal)
      + box(-0.25, -4.9, 0.5, 0.5, 0, 2.4, { tone: "hi", crease: "lo" }) + box(-0.25, 4.4, 0.5, 0.5, 0, 2.4, { tone: "hi", crease: "lo" }), { x: xs(0), key: kd(0, 0, 1) });
    put("mid", s, pr(rX(1.0, -(CA + 3.6), 3.6, -(CA + 0.6)), 0, 2.6, blanco) + pr(rX(0.8, -(CA + 3.8), 3.8, -(CA + 0.4)), 2.6, 0.18, { tone: "mid", className: "g2", crease: "lo" })
      + pr(rX(3.6, -(CA + 3.0), 3.66, -(CA + 1.2)), 1.0, 1.2, vid) + pr(rX(1.6, -(CA + 0.66), 3.0, -(CA + 0.6)), 1.0, 1.1, vid), { x: xs(2), key: kd(2.3, -5, 1) }); }
  // ---- espacios comunes parquizados: franja del ingreso y del fondo de la calle ----
  { const s = S["Parquización"];
    put("bed", s, plano(rX(0.2, -(CA + PA_) + 0.2, XA - 0.1, -CA - 0.1), 0.18, { tono: 1, borde: "lo" }) + plano(rX(0.2, CA + 0.1, XA - 0.1, CA + PA_ - 0.2), 0.18, { tono: 1, borde: "lo" }), { x: xs(4), key: 39 });
    // arboleda del predio: árboles existentes en los bordes y en el ingreso
    const arbol = (x, y, h = 9, r = 2.6) => cyl(x, y, 0.22, 0.2, h * 0.4, { tone: "lo" }, 8) + cono(x, y, h * 0.3, r, h * 0.7, { tone: "hi" });
    const AR = [[3, -14, 10], [5, 14, 9], [XF - 3, -18, 11], [XF - 3, 18, 10], [XB + 10, -18.5, 9], [XB + 10, 18.5, 9], [XB - 2, -15.5, 10], [-6, -22, 12], [-7, 20, 11], [40, -24, 11], [70, -24.5, 12], [100, -25, 10], [20, -24, 10]];
    AR.forEach(([x, y, h]) => put("mid", s, arbol(x, y, h, h * 0.28), { x: xs(x), key: kd(x, y, 3), t0: x < 0 || y < -22 || x > XF ? 0.2 : tAt(s, xs(x)) })); }

  // ---- casa tipo A en corte, ampliada 2 veces al este del predio (u → x: la calle y el voladizo quedan al este;
  //      v → -y: la cocina y el corte de la fundación quedan hacia el observador, la cochera atrás) ----
  const C = CASA, UL = 14, VL = 21, OP = [PED.x + (PED.w - UL * SC) / 2, PED.y + 1.0];
  const Wd = (u, v, z = 0) => [OP[0] + u * SC, OP[1] + (VL - v) * SC, ZB + z * SC];
  const M = (u, v, lu, lv, z, h, st) => prisma(orientar([Wd(u, v), Wd(u + lu, v), Wd(u + lu, v + lv), Wd(u, v + lv)].map((p) => p.slice(0, 2))), ZB + z * SC, h * SC, st);
  const MR = (u0, v0, u1, v1, z, h, st) => M(u0, v0, u1 - u0, v1 - v0, z, h, st);
  const ML = (pairs, st) => lines(pairs.map(([a, b]) => [Wd(...a), Wd(...b)]), st);
  let orden = 0;
  const pon = (paso, svg, dt = 0, kk = null, g = null) => put("mid", S[paso], svg, { key: 1e5 + (kk ?? ++orden), t0: tAt(S[paso]) + dt, x: xs(OP[0] + 10), g });
  const bv = 6.0, E = EXT.A, zP = C.zP, zc = 1.0;          // muro cortado a 1,0 m
  // suelo cortado (oscuro): el plano de corte pasa por la cara de la viga de fundación bajo el muro de la cocina (v = -0,2),
  // así quedan a la vista, hacia el observador, terreno, viga, platea y muro con tonos distintos
  const sue = { tone: "lo", className: "g4", crease: "lo" }, ces = { tone: "mid", className: "g3", crease: "none" };
  pon("Fundaciones", [MR(-0.2, -0.2, C.pbU + 0.2, 0.25, -0.9, 0.9, horm), MR(-0.2, C.pbV - 0.25, C.pbU + 0.2, C.pbV + 0.2, -0.9, 0.9, horm), MR(-0.2, 0.25, 0.25, C.pbV - 0.25, -0.9, 0.9, horm), MR(C.pbU - 0.25, 0.25, C.pbU + 0.2, C.pbV - 0.25, -0.9, 0.9, horm),
    ...[bv + 0.2, bv + C.paW - 0.2].map((v) => MR(C.paU - 0.65, v - 0.4, C.paU + 0.15, v + 0.4, -0.04, 0.06, horm))].join(""), 0, 0.5);
  pon("Limpieza y nivelación", MR(-0.3, -0.2, UL + 0.3, VL + 0.3, -1.4, 1.3, sue), 0, 1);
  pon("Limpieza y nivelación", MR(C.pbU + 0.2, -0.2, UL, VL, -0.1, 0.1, ces) + MR(-0.3, C.pbV + 0.2, C.pbU + 0.2, VL, -0.1, 0.1, ces), 0.2, 2);
  // cara cortada de la viga de fundación, al ras del corte del terreno
  pon("Fundaciones", MR(-0.2, -0.24, C.pbU + 0.2, -0.2, -0.9, 0.9, horm), 0, 3);
  pon("Fundaciones", MR(-0.05, -0.05, C.pbU + 0.05, C.pbV + 0.05, 0, zP, { tone: "hi", className: "g1", crease: "lo" }), 0.4, 4);
  // cloaca bajo la platea (esquemática)
  pon("Redes bajo la calle", ML([[[2.0, 7.9, -0.35], [UL, 7.9, -0.35]]], { tone: "mid", dashed: true }) + D_([at(Wd(2.0, 7.9, -0.35)), at(Wd(UL, 7.9, -0.35))], { size: 0.6, tone: "hi" }), 0, 5);
  // galería, sendero, piscina, cochera, huellas
  pon("Galería", MR(E.gal[0], E.gal[1], E.gal[2], E.gal[3], 0, 0.12, { tone: "hi", className: "g1", crease: "lo" }) , 0, 6);
  { const [u0, v0, u1, v1] = E.pis;
    pon("Piscinas", MR(u0 - 0.35, v0 - 0.35, u1 + 0.35, v1 + 0.35, 0, 0.12, { tone: "hi", className: "g1", crease: "lo" }) + MR(u0, v0, u1, v1, 0.12, 0.01, vid) + ML([[[u0 + 1.25, v0, 0.135], [u0 + 1.25, v1, 0.135]], [[u0 + 2.5, v0, 0.135], [u0 + 2.5, v1, 0.135]], [[u0 + 3.75, v0, 0.135], [u0 + 3.75, v1, 0.135]]], { tone: "faint" }), 0, 7); }
  { const H = E.huellas; let hh = ""; for (const v of H.vs) hh += MR(H.u0, v - 0.22, H.u1, v + 0.22, 0, 0.06, { tone: "hi", className: "g1", crease: "none" });
    for (let u = E.losetas.u0; u < E.losetas.u1 - 0.3; u += 0.55) hh += MR(u, E.losetas.v0, u + 0.35, E.losetas.v1, 0, 0.06, { tone: "hi", className: "g1", crease: "none" });
    pon("Huellas y senderos", hh, 0, 8); }
  pon("Pérgolas de cochera", MR(E.perg[0], E.perg[1], E.perg[2], E.perg[3], 0, 0.05, { tone: "mid", className: "g2", crease: "none" }), 0, 9);
  // muros de planta baja: fondo (u = 0) completo, frente a la galería (u = pbU) cortado a 1 m, cabeceras completas
  const t = 0.2;
  pon("Muros de planta baja", MR(0, 0, t, C.pbV, zP, C.zL - zP, blanco) + MR(t, C.pbV - t, C.pbU, C.pbV, zP, C.zL - zP, blanco), 0, 10);
  // tabiques y escalera (planta baja)
  pon("Tabiques y escalera", MR(t, 4.0, 1.13, 4.12, zP, 2.6, blanco) + MR(1.2, 5.5, 1.35, 10.6, zP, 2.6, blanco) + MR(t, 10.5, 1.35, 10.62, zP, 2.6, blanco) + MR(t, 11.75, 2.96, 11.95, zP, 2.0, { tone: "mid", crease: "lo" }), 0, 11);
  { let st = ""; for (let i = 0; i < 12; i++) { const v = 5.6 + i * 0.19; st += MR(t, v, 1.2, v + 0.19, zP, 0.18 * (i + 1), { tone: "mid", className: "g3", crease: "lo" }); }
    pon("Tabiques y escalera", st, 0.3, 12); }
  // instalación sanitaria: toilette (inodoro y vanitory)
  pon("Instalación sanitaria", MR(t + 0.1, 8.1, 0.75, 8.55, zP, 0.42, { tone: "hi", crease: "lo" }) + MR(t + 0.05, 9.4, 0.65, 10.2, zP, 0.85, { tone: "hi", crease: "lo" }), 0, 13);
  // cocina, comedor, living, escritorio
  pon("Cocina y muebles", MR(t, 0.25, 4.0, 0.85, zP, 0.9, { tone: "mid", className: "dk", crease: "lo" }) + MR(1.83, 2.09, 3.53, 2.93, zP, 0.9, { tone: "mid", className: "g2", crease: "lo" })
    + MR(2.1, 5.3, 4.0, 6.25, zP, 0.75, { tone: "hi", crease: "lo" }) + MR(3.04, 7.66, 3.95, 10.2, zP, 0.45, { tone: "mid", crease: "lo" }) + MR(1.97, 8.2, 2.54, 9.9, zP, 0.35, { tone: "lo", className: "dk", crease: "lo" })
    + MR(t, 13.3, 3.3, 13.8, zP, 0.75, { tone: "mid", className: "dk", crease: "lo" }), 0, 14);
  // muro de frente cortado a 1 m con ventanales y cabecera del estudio cortada
  pon("Muros de planta baja", MR(C.pbU - t, t, C.pbU, C.pbV - t, zP, zc, blanco) + MR(t, 0, C.pbU, t, zP, zc, blanco), 0.3, 15);
  pon("Aberturas", [[1.6, 6.25], [7.8, 10.5], [10.6, 12.7]].map(([v0, v1]) => MR(C.pbU - 0.12, v0, C.pbU - 0.06, v1, zP + zc, 0.01, vid)).join("")
    + ML([[1.6, 6.25], [7.8, 10.5], [10.6, 12.7]].flatMap(([v0, v1]) => [[[C.pbU, v0, zP], [C.pbU, v0, zP + zc]], [[C.pbU, v1, zP], [C.pbU, v1, zP + zc]]]), { tone: "mid" }), 0, 16);
  // losa sobre planta baja: solo bajo la planta alta (franja v = bv … bv + paW)
  pon("Losa sobre planta baja", MR(0, bv, C.pbU, bv + C.paW, C.zL, C.zA - C.zL, { tone: "mid", className: "g2", crease: "lo" }), 0, 17);
  // columnas del voladizo y piso de la planta alta volada
  for (const v of [bv + 0.2, bv + C.paW - 0.2]) pon("Columnas del voladizo", MR(C.paU - 0.32, v - 0.07, C.paU - 0.18, v + 0.07, 0.12, C.zA - 0.32, metal), 0, 18);
  pon("Planta alta", MR(C.pbU, bv, C.paU, bv + C.paW, C.zA - 0.2, 0.2, horm), 0, 19);
  // planta alta: muro trasero (v = bv) completo, cabecera del fondo completa, muro lateral delantero (v = bv + paW) y cabecera de la calle cortados
  pon("Planta alta", MR(0, bv + C.paW - t, C.paU, bv + C.paW, C.zA, C.zT - C.zA, blanco) + MR(0, bv, t, bv + C.paW - t, C.zA, C.zT - C.zA, blanco), 0.2, 20);
  pon("Revestimiento de planta alta", MR(-0.04, bv - 0.04, 0, bv + C.paW + 0.04, C.zA, C.zT - C.zA, oscuro) + MR(0, bv + C.paW, C.paU + 0.04, bv + C.paW + 0.04, C.zA, C.zT - C.zA, oscuro), 0, 19.5);
  // tabiques de planta alta: baño, dormitorio, baño en suite, vestidor, suite
  pon("Tabiques y escalera", [[1.17, 6.2, 1.29, 9.4], [2.44, 6.2, 2.56, 9.6], [6.0, 6.2, 6.12, 9.4], [7.45, 6.2, 7.57, 9.6], [2.56, 9.35, 6.0, 9.47], [8.4, 6.2, 8.52, 9.0]].map((q) => MR(...q, C.zA, 2.6, blanco)).join(""), 0, 22, "plantaalta");
  pon("Instalación sanitaria", [1.5, 6.4].map((u) => MR(u, 6.4, u + 0.45, 6.85, C.zA, 0.42, { tone: "hi", crease: "lo" }) + MR(u + 0.55, 6.35, u + 1.0, 6.95, C.zA, 0.85, { tone: "hi", crease: "lo" })).join(""), 0, 23, "plantaalta");
  pon("Cocina y muebles", MR(2.57, 6.25, 3.2, 8.9, C.zA, 2.2, { tone: "mid", className: "g2", crease: "lo" }) + MR(3.5, 6.3, 4.4, 8.2, C.zA, 0.5, { tone: "hi", crease: "lo" }) + MR(4.9, 6.3, 5.8, 8.2, C.zA, 0.5, { tone: "hi", crease: "lo" })
    + MR(8.52, 6.25, 9.0, 8.9, C.zA, 2.2, { tone: "mid", className: "g2", crease: "lo" }) + MR(9.14, 6.95, 11.04, 8.72, C.zA, 0.55, { tone: "hi", crease: "lo" }) + MR(9.8, 9.84, 11.4, 10.27, C.zA, 0.75, { tone: "mid", className: "dk", crease: "lo" }), 0.3, 24, "plantaalta");
  pon("Planta alta", MR(t, bv, C.paU, bv + t, C.zA, zc, blanco) + MR(C.paU - t, bv + t, C.paU, bv + C.paW - t, C.zA, zc, blanco), 0.4, 25);
  { const jt = []; for (let z = C.zA + 0.35; z < C.zA + zc; z += 0.35) jt.push([[-0.04, bv - 0.04, z], [C.paU + 0.04, bv - 0.04, z]], [[C.paU + 0.04, bv - 0.04, z], [C.paU + 0.04, bv + C.paW + 0.04, z]]);
    pon("Revestimiento de planta alta", MR(0, bv - 0.04, C.paU + 0.04, bv, C.zA, zc, oscuro) + MR(C.paU, bv, C.paU + 0.04, bv + C.paW + 0.04, C.zA, zc, oscuro)
      + ML(jt, { tone: "faint" }), 0, 26); }
  // cubierta solo sobre el primer tramo de la planta alta (escalera y baño), para ver los cuartos
  pon("Cubiertas planas", MR(-0.06, bv - 0.06, 2.5, bv + C.paW + 0.06, C.zT, C.zR - C.zT, { tone: "mid", className: "g2", crease: "lo" }) + MR(-0.06, bv - 0.06, 0.2, bv + C.paW + 0.06, C.zR, C.zB - C.zR, { tone: "hi", crease: "lo" }), 0, 27);
  pon("Termotanques solares", MR(0.6, bv + 1.0, 2.0, bv + 3.5, C.zR + 0.03, 0.12, metal) + MR(0.7, bv + 1.2, 1.2, bv + 3.3, C.zR + 0.15, 0.5, { tone: "hi", crease: "lo" }), 0, 28);
  // pérgola de la cochera
  { const [u0, v0, u1, v1] = E.perg, z = 2.45; let pg = "";
    for (const [uu, vv] of [[u0, v0], [u1, v0], [u0, v1], [u1, v1]]) pg += MR(uu - 0.06, vv - 0.06, uu + 0.06, vv + 0.06, 0.05, z - 0.05, metal);
    pg += MR(u0, v0 - 0.06, u1, v0 + 0.06, z, 0.18, metal) + MR(u0, v1 - 0.06, u1, v1 + 0.06, z, 0.18, metal);
    for (let i = 0; i <= 5; i++) { const uu = u0 + (u1 - u0) * i / 5; pg += MR(uu - 0.05, v0 - 0.06, uu + 0.05, v1 + 0.06, z + 0.18, 0.14, metal); }
    pon("Pérgolas de cochera", pg, 0.2, 9.6); }
  // cerco verde (cortado bajo) y cantero
  pon("Cercos verdes", E.cerco.map((q) => MR(...q, 0, 0.45, verde)).join("") + MR(...E.cant, 0, 0.12, { tone: "lo", className: "g4", crease: "none" }), 0, 8.5);
  // vínculo de la casa A8 real (la corte la muestra espejada) con el pedestal, por fuera del muro
  { const a = LOTES[7].W(-0.8, 18), c = [a[0], 23.6], bb = [PED.x + 0.8, 23.6];
    put("lotl", S["Tabiques y escalera"], grupo("lacc", poli([[...a, 0.3], [...c, 0.3], [...bb, ZP + 0.02]], 0, { tone: "mid", dashed: true })) + D_([at([...a, 0.3]), at([...bb, ZP + 0.02])], { size: 0.9, tone: "mid" }), { x: xs(a[0]), key: 95 }); }

  // ---- condominio habitado: autos en las cocheras ----
  const auto = (x, y, dir) => cajaGirada([x, y], dir, 4.4, 1.8, 0.4, 0.8, { tone: "hi", crease: "lo" }) + cajaGirada([x - dir[0] * 0.3, y - dir[1] * 0.3], dir, 2.2, 1.6, 1.2, 0.55, { tone: "mid", crease: "lo" });
  { const s = S["Condominio terminado"];
    LOTES.forEach((lt, i) => { if (i % 3 === 1) return; const [u0, v0, u1, v1] = EXT[lt.tipo].perg, c = lt.W((u0 + u1) / 2, (v0 + v1) / 2), a = lt.W(0, 0), b = lt.W(1, 0);
      put("mid", s, auto(c[0], c[1], [b[0] - a[0], b[1] - a[1]]), { x: xs(c[0]), key: kd(c[0], c[1], 1.4), t0: tAt(s, xs(c[0])) }); }); }

  // ---- máquinas de obra por la calle central ----
  const veh = {};
  const rueda = (x, y, r = 0.7) => Sd(G.disc(0, 0.4, r, G.frameAlong([x, y, r], [0, 1, 0]), P), { tone: "lo" });
  veh.topadora = box(-2.4, -1.4, 4.8, 2.8, 0.7, 1.2, { tone: "mid" }) + box(-1.2, -1.1, 2.0, 2.2, 1.9, 1.5, { tone: "hi", crease: "lo" }) + box(2.5, -1.8, 0.4, 3.6, 0.3, 1.4, { tone: "lo" }) + box(-2.5, -1.7, 5.0, 0.55, 0.2, 0.8, { tone: "lo" }) + box(-2.5, 1.15, 5.0, 0.55, 0.2, 0.8, { tone: "lo" });
  veh.retro = box(-2.2, -1.1, 4.4, 2.2, 0.8, 1.2, { tone: "mid" }) + box(-1.0, -0.9, 1.9, 1.8, 2.0, 1.6, { tone: "hi", crease: "lo" }) + bar([1.2, 0, 2.2], [4.4, 0, 4.4], 0.4, 0.5, [0, 1, 0], { tone: "mid" }) + bar([4.4, 0, 4.4], [6.0, 0, 1.0], 0.35, 0.45, [0, 1, 0], { tone: "lo" }) + rueda(-1.5, -1.3) + rueda(1.3, -1.3);
  veh.mixer = box(-3.8, -1.1, 7.6, 2.2, 0.8, 0.5, { tone: "lo" }) + Sd(G.solidOf([[0, 0.5], [0.6, 1.15], [3.0, 1.15], [4.5, 0.6], [4.6, 0.01]], G.frameAlong([-1.6, 0, 2.3], unit([1, 0, 0.3])), P), { tone: "hi" }) + box(-3.8, -1.1, 1.9, 2.2, 1.3, 1.7, { tone: "hi", crease: "lo" }) + rueda(-3.0, -1.2) + rueda(1.8, -1.2) + rueda(2.9, -1.2);
  veh.camion = box(-4.5, -1.15, 9, 2.3, 1.1, 2.4, { tone: "hi", crease: "lo" }) + box(4.6, -1.1, 2.2, 2.2, 0.8, 2.3, { tone: "mid", crease: "lo" }) + rueda(-3.2, -1.2) + rueda(-2.0, -1.2) + rueda(5.2, -1.2);
  veh.grua = box(-3, -1.2, 6, 2.4, 0.8, 1.0, { tone: "mid" }) + box(-2.8, -1.1, 1.8, 2.2, 1.8, 1.6, { tone: "hi", crease: "lo" }) + bar([0.5, 0, 2.0], [6.5, 0, 9.5], 0.45, 0.45, [0, 1, 0], { tone: "hi" }) + Ln(k.segment([6.5, 0, 9.5], [6.5, 0, 4.5], P), { tone: "mid" }) + box(6.0, -0.5, 1.0, 1.0, 3.5, 1.0, { tone: "lo", crease: "none" }) + rueda(-2, -1.3) + rueda(2, -1.3);
  veh.auto = box(-2.2, -0.9, 4.4, 1.8, 0.4, 0.8, { tone: "hi", crease: "lo" }) + box(-1.3, -0.8, 2.2, 1.6, 1.2, 0.55, { tone: "mid", crease: "lo" });
  const TR = [["topadora", "Limpieza y nivelación"], ["retro", "Redes bajo la calle"], ["retro", "Fundaciones"], ["mixer", "Fundaciones"], ["camion", "Muros de planta baja"], ["mixer", "Losa sobre planta baja"],
    ["grua", "Planta alta"], ["camion", "Revestimiento de planta alta"], ["camion", "Aberturas"], ["mixer", "Piscinas"], ["camion", "Calle principal"], ["auto", "Condominio terminado"]];
  const tracks = TR.map(([v, st], i) => { const s = S[st], ida = i % 2 === 0; return { v, y: ida ? -1.4 : 1.4, m: 0, x0: ida ? -4 : XB - 10, x1: ida ? XB - 10 : -4, t0: START[s], t1: START[s] + STEPS[s][2], a: START[s] + 0.12 + (i % 3) * 0.1, b: START[s] + STEPS[s][2] * 0.85 }; });
  const vx = k.axisVector(P, [1, 0, 0]), vy = k.axisVector(P, [0, 1, 0]), vz = k.axisVector(P, [0, 0, 1]);
  return { P, base: base.join(""), parts, veh, tracks, vx, vy, vz, largo: L, START, TOTAL, width, height };
}
