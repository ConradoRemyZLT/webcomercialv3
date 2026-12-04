// nodo-flex.mjs — Nodo Flex como modelo del kit, para armar sus vistas y que gire como las demás figuras (v2.4, 04/12, Conra).
// La geometría es la del modelo de Manu (nodo-flex-modelo.mjs = referencia web v10, fuentes/nodo10.mjs), sin cambios.
// Lo que antes salía del HTML compilado de la v10 (extraer_figura_nodo_flex.pl) va acá: textos, capas, ficha y módulos son
// los mismos de figuras/nodo-flex.js. La vista principal (azimut 62°, elevación 30°, 1600 × 720) es la de la home v10:
// el halo de la base sale idéntico al de la figura anterior.
// Lo único nuevo es el resaltado de los módulos (<g class="mods">), que en la v10 armaba nodopages.mjs (no está en la
// carpeta: el archivo quedó solo en la nube). Se dibuja con la geometría del modelo: frente de cada módulo de 10 m sobre la
// cara de portones (y = 60) y sus dos faldones de cubierta, medidos sobre el resaltado anterior (bordes 11,05 y 11,6 m, cumbrera 13,25 m, 0,28 m corrido en x).
import * as NM from "./nodo-flex-modelo.mjs";
import { k } from "./comun.mjs";

export const ID = "nodo-flex", TITULO = "Nodo Flex";
export const ACENTO = "#0026A3", ACENTO_CARAS = ["#2142B5", "#0B2A8F"];
export const VISTA = { w: 1600, h: 720 };
export const AZIMUT_BASE = 62;
export const ETIQUETA = "Nodo Flex, nave logística de 14.400 m² en Córdoba, construyéndose paso a paso en el orden real de obra.";
export const STEPS = NM.STEPS;
export const GROUPS = [["terreno", "Terreno y cerco", "Retiro de 12.858 m³ de suelo vegetal y 17.040 m³ de relleno compactado; 266 m de cerco sobre murete."], ...NM.GROUPS];
export const EXPLODE = NM.EXPLODE;
export const MODULOS = {"cantidad": 24, "m2": 600, "portonPorModulo": 1, "minimo": 6, "preajustes": [[6, "3.600 m²"], [10, "6.000 m²"], [12, "7.200 m²"], [16, "9.600 m²"], [24, "Nave completa"]], "etiquetas": ["Módulos", "Superficie", "Portones de 4 × 5 m"], "nota": "Cada módulo tiene 600 m², con portón y servicios propios. Los espacios son representativos y se adaptan a cada operador."};
export const CORTE = "Desde x = 220 m la nave queda en corte (sin cubierta) para ver el interior.";
export const TEXTOS = {"intro": "Nodo Flex se arma en 31 pasos, en el orden real de obra. Las cantidades salen del cómputo de obra.", "capasTitulo": "Desarmá la nave", "capasAyuda": "Tocá una capa para sacarla o ponerla, o explotá la nave para ver cómo se compone.", "explotada": "La cubierta y la estructura suben y la fachada se adelanta.", "modulosTitulo": "Armá tu módulo"};
export const FICHA = [["Superficie total", "14.400 m²", "Divisible en módulos"], ["Ancho libre", "20 m", "Sin interferencias estructurales"], ["Largo libre", "59,16 m", "Superficie continua operativa"], ["Altura útil", "10,24 – 12 m", "De 5 a 7 niveles de pallets"], ["Resistencia de piso", "5 t/m²", "Paños de 10 × 10 m, microfibra y malla"], ["Modulación", "≥ 3.600 m²", "Estructura preparada para subdivisión"]];
export const TIRA = [2, 7, 9, 12, 15, 20, 27, 30];
export const FUENTES = ["Brochure «Nodo Flex Empresas»: datos de la nave y de la ficha técnica. La modulación mínima de 3.600 m² está en la página 11.", "Cómputo «1. NODO_Computo_Nave_Flex.rev2»: las cantidades de cada paso y de cada capa. Solo cantidades, sin precios.", "Fotos de obra: el orden real de montaje.", "Web ZLT v10 (fuentes/nodo10.mjs y fuentes/nodopages.mjs): modelo en metros, pasos, capas y dibujo compilado, migrados sin redibujar."];
export const DEDUCIDAS = ["Planta de 240 × 60 m: deducida de 14.400 m², 24 módulos de 600 m², luces de 20 m y largo libre de 59,16 m. No está leída de un plano.", "Pórticos cada 6,67 m (36 vanos en 240 m): separación deducida.", "Fachada: tomada de los renders, no de un plano.", "Módulo de 600 m²: es el módulo estructural del cómputo (10 m de frente por 60 m de fondo)."];
export const SIN_DATO = [];

const f1 = (n) => Math.round(n * 10) / 10;
export function build({ width = 1600, height = 720, azimuth = 62, elevation = 30, pad = 30 } = {}) {
  const r = NM.buildNodo({ width, height, azimuth, elevation, pad });
  const at = (p) => r.at(p).map(f1);
  const quad = (ps) => "M" + ps.map((p) => at(p).join(" ")).join("L") + "Z";
  // ¿se ve la cara de portones (y = 60) desde esta cámara? mismo signo de área en pantalla que en la vista de la home
  const cara = (x0, x1) => [[x0, 59.9, 0], [x1, 59.9, 0], [x1, 59.9, 12.35], [x0, 59.9, 12.35]];
  const signo = (az) => { const U = { origin: [0, 0], scale: 1, azimuth: az, elevation }; const q = cara(0, 10).map((p) => k.iso(p, U)); let a = 0; for (let i = 0; i < 4; i++) { const n = q[(i + 1) % 4]; a += q[i][0] * n[1] - n[0] * q[i][1]; } return Math.sign(a); };
  const conCara = signo(azimuth) === signo(62);
  const E60 = 11.05, E0 = 11.6, C = 13.25, DX = -0.28, mods = [];
  for (let i = 0; i < NM.NMOD; i++) {
    const x0 = i * NM.MOD + DX, x1 = x0 + NM.MOD;
    const d = (conCara ? quad(cara(x0, x1)) : "") + quad([[x0, 59.9, E60], [x1, 59.9, E60], [x1, 30, C], [x0, 30, C]]) + quad([[x0, 30, C], [x1, 30, C], [x1, 0, E0], [x0, 0, E0]]);
    mods.push(`<path class="mod" data-m="${i}" d="${d}"/>`);
  }
  return { ...r, START: NM.START, TOTAL: NM.TOTAL, largo: NM.L, extra: `<g class="mods">${mods.join("")}</g>` };
}
