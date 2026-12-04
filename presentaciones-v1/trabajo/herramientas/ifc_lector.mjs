// ifc_lector.mjs — lector de modelos IFC (STEP, ISO 10303-21) sin dependencias. Lo usa ifc.mjs; también se puede importar.
//
//   import { abrirModelo } from "./ifc_lector.mjs";
//   const m = abrirModelo("ruta/al/modelo.ifc");   // lee, arma ubicaciones, geometría, conjuntos, piezas y bulones
//   m.piezas, m.conjuntos, m.bulones, m.resumen() ...
//
// Qué hace, en tres capas:
//   1. leerStep / leerStepTexto: separa el archivo en entidades «#id=TIPO(args);». Lee por bloques de 4 MB (no carga el
//      archivo en una sola cadena), aguanta entidades partidas en varias líneas, «;» y paréntesis dentro de cadenas,
//      apóstrofos escapados ('') y comentarios /* */. Los argumentos se interpretan recién cuando se piden (parsearArgs).
//   2. parsearArgs: convierte «'a,b',#12,$,*,.T.,(1.,2.),IFCLABEL('x')» en valores de JS: cadenas decodificadas
//      (\X2\…\X0\, \X4\, \X\hh, \S\, \\), Ref, null ($), DERIVADO (*), Enum, números, listas anidadas y Tipado.
//   3. ModeloIFC: unidades, ubicaciones compuestas (IFCLOCALPLACEMENT anidados, IFCAXIS2PLACEMENT3D/2D, operadores de
//      transformación de IFCMAPPEDITEM), geometría (extrusiones con perfiles paramétricos y arbitrarios, booleanas,
//      mallas y BREP como caja), propiedades y cantidades, materiales, conjuntos (IFCRELAGGREGATES), piezas y bulones.
//
// Unidades: todo lo que devuelve ModeloIFC está en milímetros (convierte desde la unidad de largo del archivo).
// Precios: las propiedades cuyo nombre o valor indique precio, costo o monto NO se devuelven; se cuentan en m.omitidas.
import { openSync, readSync, closeSync, statSync } from "node:fs";

// ───────────────────────────── 1. Valores STEP ─────────────────────────────
export class Ref { constructor(id) { this.id = id; } toJSON() { return "#" + this.id; } }
export class Enum { constructor(v) { this.v = v; } toJSON() { return "." + this.v + "."; } }
export class Tipado { constructor(t, v) { this.t = t; this.v = v; } toJSON() { return { [this.t]: this.v }; } }
export const DERIVADO = Object.freeze({ derivado: true, toJSON() { return "*"; } });

// Decodifica una cadena STEP (ya sin los apóstrofos de los extremos y con '' convertido en ').
export function decodificarCadena(s) {
  if (s.indexOf("\\") < 0) return sinControl(arreglarUtf8(s.replace(/[\r\n]/g, "")));
  let out = "", i = 0;
  s = s.replace(/[\r\n]/g, "");
  while (i < s.length) {
    const c = s[i];
    if (c !== "\\") { out += c; i++; continue; }
    const r = s.slice(i);
    let m;
    if (r.startsWith("\\\\")) { out += "\\"; i += 2; }
    else if ((m = /^\\X2\\((?:[0-9A-Fa-f]{4})*)\\X0\\/.exec(r))) {
      for (let k = 0; k < m[1].length; k += 4) out += String.fromCharCode(parseInt(m[1].slice(k, k + 4), 16));
      i += m[0].length;
    } else if ((m = /^\\X4\\((?:[0-9A-Fa-f]{8})*)\\X0\\/.exec(r))) {
      for (let k = 0; k < m[1].length; k += 8) out += String.fromCodePoint(parseInt(m[1].slice(k, k + 8), 16));
      i += m[0].length;
    } else if ((m = /^\\X\\([0-9A-Fa-f]{2})/.exec(r))) { out += String.fromCharCode(parseInt(m[1], 16)); i += m[0].length; }
    else if ((m = /^\\S\\(.)/s.exec(r))) { out += String.fromCharCode(m[1].charCodeAt(0) + 128); i += m[0].length; }
    else if ((m = /^\\P[A-I]\\/.exec(r))) { i += m[0].length; } // cambio de página de códigos: se ignora (se asume ISO 8859-1)
    else { out += c; i++; }
  }
  return sinControl(arreglarUtf8(out));
}
// Caracteres de control (menos el tab): un texto del archivo no puede mandar secuencias de escape a la terminal.
const sinControl = (s) => s.replace(/[\x00-\x08\x0b-\x1f\x7f-\x9f]/g, "");
// Algunos exportadores escriben UTF-8 crudo (no permitido por la norma); leído como latin1 queda «TÃ©cnica». Se repara.
function arreglarUtf8(s) {
  if (!/[\xC2-\xF4][\x80-\xBF]/.test(s)) return s;
  const u = Buffer.from(s, "latin1").toString("utf8");
  return u.includes("�") ? s : u;
}

// Interpreta la lista de argumentos de una entidad (lo que está entre los paréntesis exteriores).
export function parsearArgs(s) {
  let i = 0;
  const n = s.length;
  const err = (q) => { throw new Error(`STEP mal formado (${q}) cerca de: «${s.slice(Math.max(0, i - 30), i + 30)}»`); };
  const ws = () => { while (i < n) { const c = s.charCodeAt(i); if (c === 32 || c === 10 || c === 13 || c === 9) i++; else break; } };
  function lista(cierre) { // lee valores separados por coma hasta «)» (o fin de texto si cierre = false)
    const arr = [];
    ws();
    if (cierre && s.charCodeAt(i) === 41) { i++; return arr; }
    if (!cierre && i >= n) return arr;
    for (;;) {
      arr.push(valor());
      ws();
      if (i >= n) { if (cierre) err("falta «)»"); return arr; }
      const d = s.charCodeAt(i);
      if (d === 44) { i++; continue; }
      if (d === 41 && cierre) { i++; return arr; }
      err("se esperaba «,» o «)»");
    }
  }
  function valor() {
    ws();
    const c = s.charCodeAt(i);
    if (c === 35) { // #123
      let j = i + 1; while (j < n) { const d = s.charCodeAt(j); if (d >= 48 && d <= 57) j++; else break; }
      const id = +s.slice(i + 1, j); i = j; return new Ref(id);
    }
    if (c === 39) { // 'cadena' con '' como apóstrofo
      let j = i + 1, out = "";
      for (;;) {
        const k = s.indexOf("'", j);
        if (k < 0) err("cadena sin cerrar");
        if (s.charCodeAt(k + 1) === 39) { out += s.slice(j, k + 1); j = k + 2; continue; }
        out += s.slice(j, k); j = k + 1; break;
      }
      i = j; return decodificarCadena(out);
    }
    if (c === 40) { i++; return lista(true); }
    if (c === 36) { i++; return null; }
    if (c === 42) { i++; return DERIVADO; }
    if (c === 46) { const k = s.indexOf(".", i + 1); if (k < 0) err("enumeración sin cerrar"); const v = s.slice(i + 1, k); i = k + 1; return new Enum(v.trim().toUpperCase()); }
    if (c === 34) { const k = s.indexOf('"', i + 1); if (k < 0) err("binario sin cerrar"); const v = s.slice(i + 1, k); i = k + 1; return v; }
    if ((c >= 48 && c <= 57) || c === 45 || c === 43) {
      let j = i + 1;
      while (j < n) { const d = s.charCodeAt(j); if ((d >= 48 && d <= 57) || d === 46 || d === 69 || d === 101 || ((d === 45 || d === 43) && (s.charCodeAt(j - 1) === 69 || s.charCodeAt(j - 1) === 101))) j++; else break; }
      const v = Number(s.slice(i, j)); if (Number.isNaN(v)) err("número inválido"); i = j; return v;
    }
    if ((c >= 65 && c <= 90) || (c >= 97 && c <= 122) || c === 95) { // TIPO(valor)
      let j = i + 1; while (j < n) { const d = s.charCodeAt(j); if ((d >= 65 && d <= 90) || (d >= 97 && d <= 122) || (d >= 48 && d <= 57) || d === 95) j++; else break; }
      const t = s.slice(i, j).toUpperCase(); i = j; ws();
      if (s.charCodeAt(i) !== 40) err("se esperaba «(» después de " + t);
      i++; const vs = lista(true);
      return new Tipado(t, vs.length === 1 ? vs[0] : vs);
    }
    err("valor inesperado");
  }
  return lista(false);
}

// ───────────────────────────── 2. Lector por bloques ─────────────────────────────
// Recibe un iterador de bloques de texto (cadenas latin1) y devuelve { cabecera, entidades, porTipo, avisos }.
// entidades: Map id → { t: TIPO, s: texto crudo de los argumentos, v: argumentos ya interpretados (se llena al pedirlos) }.
export function leerStepBloques(bloques) {
  const entidades = new Map(), porTipo = new Map(), tipos = new Map(), cabecera = {}, avisos = [];
  let seccion = "", partes = [], estado = 0, prev = 0, nSent = 0;
  const RE = /^#(\d+)\s*=\s*([A-Za-z0-9_]*)\s*\(/;
  function procesar(st) {
    let i = 0; while (i < st.length && st.charCodeAt(i) <= 32) i++;
    if (i >= st.length) return;
    nSent++;
    if (st.charCodeAt(i) === 35) {
      const m = RE.exec(st.slice(i, i + 120));
      if (!m) { if (avisos.length < 20) avisos.push("entidad que no se entiende: " + st.slice(i, i + 80)); return; }
      const id = +m[1];
      let t = m[2].toUpperCase() || "(COMPLEJA)";
      const ti = tipos.get(t); if (ti) t = ti; else tipos.set(t, t);
      const fin = st.lastIndexOf(")");
      if (entidades.has(id) && avisos.length < 20) avisos.push(`#${id} aparece dos veces; queda la última`);
      entidades.set(id, { t, s: st.slice(i + m[0].length, fin), v: null });
      let l = porTipo.get(t); if (!l) porTipo.set(t, (l = [])); l.push(id);
      return;
    }
    const pal = /^([A-Za-z0-9_-]+)\s*(\()?/.exec(st.slice(i, i + 80));
    if (!pal) return;
    const k = pal[1].toUpperCase();
    if (!pal[2]) { if (k === "HEADER" || k === "DATA" || k === "ENDSEC") seccion = k; return; }
    if (seccion === "HEADER" || seccion === "") {
      try { cabecera[k] = parsearArgs(st.slice(i + pal[0].length, st.lastIndexOf(")"))); } catch (e) { avisos.push("cabecera " + k + ": " + e.message); }
    }
  }
  for (const txt of bloques) {
    const n = txt.length;
    let ini = 0;
    for (let i = 0; i < n; i++) {
      const c = txt.charCodeAt(i);
      if (estado === 1) { if (c === 39) estado = 0; continue; }           // dentro de 'cadena' ('' sale y vuelve a entrar)
      if (estado === 2) { if (c === 47 && prev === 42) { estado = 0; ini = i + 1; prev = 0; continue; } prev = c; continue; } // /* comentario */
      if (c === 39) { estado = 1; prev = 0; continue; }
      if (c === 42 && prev === 47) { // empieza un comentario: lo que va antes del «/» queda
        if (i > ini) partes.push(txt.slice(ini, i - 1)); else if (partes.length) partes[partes.length - 1] = partes[partes.length - 1].slice(0, -1);
        estado = 2; prev = 0; continue;
      }
      if (c === 59) { // «;» fuera de cadena: fin de sentencia
        const st = partes.length ? partes.join("") + txt.slice(ini, i) : txt.slice(ini, i);
        partes = []; ini = i + 1; prev = 0;
        procesar(st);
        continue;
      }
      prev = c;
    }
    if (estado !== 2 && ini < n) partes.push(txt.slice(ini, n));
  }
  if (estado === 1) avisos.push("el archivo termina dentro de una cadena sin cerrar (¿archivo cortado?)");
  const resto = partes.join("").trim();
  if (resto && !/^END-ISO-10303-21/i.test(resto)) avisos.push("quedó texto sin «;» al final del archivo (¿archivo cortado?)");
  return { cabecera, entidades, porTipo, avisos, sentencias: nSent };
}

export function* bloquesDeArchivo(ruta, tam = 4 << 20) {
  const fd = openSync(ruta, "r"), buf = Buffer.allocUnsafe(tam);
  try {
    let n;
    while ((n = readSync(fd, buf, 0, tam, null)) > 0) yield buf.toString("latin1", 0, n);
  } finally { closeSync(fd); }
}

export function leerStep(ruta) {
  const st = statSync(ruta);
  const fd = openSync(ruta, "r"), cab = Buffer.alloc(Math.min(256, st.size)); readSync(fd, cab, 0, cab.length, 0); closeSync(fd);
  const ini = cab.toString("latin1");
  if (ini.startsWith("PK")) throw new Error("El archivo es un .ifczip (comprimido). Descomprimilo primero (cambiale la extensión a .zip y extraé el .ifc).");
  if (/^\s*<\?xml|^\s*<ifc/i.test(ini)) throw new Error("El archivo es ifcXML. Esta herramienta lee el formato STEP (.ifc de texto que empieza con ISO-10303-21).");
  if (!/ISO-10303-21/.test(ini)) throw new Error("No parece un IFC en formato STEP: no empieza con «ISO-10303-21;».");
  const r = leerStepBloques(bloquesDeArchivo(ruta));
  r.bytes = st.size;
  return r;
}

export function leerStepTexto(texto, tamBloque = 1 << 20) {
  function* gen() { for (let i = 0; i < texto.length; i += tamBloque) yield texto.slice(i, i + tamBloque); }
  return leerStepBloques(gen());
}

// ───────────────────────────── 3. Álgebra ─────────────────────────────
// Transformación: { R: [9] (fila mayor; las columnas son los ejes x, y, z), t: [3] }.
export const IDENT = Object.freeze({ R: [1, 0, 0, 0, 1, 0, 0, 0, 1], t: [0, 0, 0] });
export function mul(P, C) {
  const a = P.R, b = C.R, R = new Array(9);
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) R[i * 3 + j] = a[i * 3] * b[j] + a[i * 3 + 1] * b[3 + j] + a[i * 3 + 2] * b[6 + j];
  const t = [0, 1, 2].map((i) => a[i * 3] * C.t[0] + a[i * 3 + 1] * C.t[1] + a[i * 3 + 2] * C.t[2] + P.t[i]);
  return { R, t };
}
export function aplicar(M, p) {
  const R = M.R, z = p[2] || 0;
  return [R[0] * p[0] + R[1] * p[1] + R[2] * z + M.t[0], R[3] * p[0] + R[4] * p[1] + R[5] * z + M.t[1], R[6] * p[0] + R[7] * p[1] + R[8] * z + M.t[2]];
}
export function aplicarDir(M, d) { const R = M.R; return [R[0] * d[0] + R[1] * d[1] + R[2] * d[2], R[3] * d[0] + R[4] * d[1] + R[5] * d[2], R[6] * d[0] + R[7] * d[1] + R[8] * d[2]]; }
export function inversa(M) {
  const [a, b, c, d, e, f, g, h, k] = M.R;
  const A = e * k - f * h, B = -(d * k - f * g), C = d * h - e * g;
  const det = a * A + b * B + c * C;
  if (Math.abs(det) < 1e-12) return null;
  const R = [A / det, -(b * k - c * h) / det, (b * f - c * e) / det, B / det, (a * k - c * g) / det, -(a * f - c * d) / det, C / det, -(a * h - b * g) / det, (a * e - b * d) / det];
  const t = [0, 1, 2].map((i) => -(R[i * 3] * M.t[0] + R[i * 3 + 1] * M.t[1] + R[i * 3 + 2] * M.t[2]));
  return { R, t };
}
export const norma = (v) => Math.hypot(v[0], v[1], v[2] || 0);
export const unit = (v) => { const l = norma(v) || 1; return [v[0] / l, v[1] / l, (v[2] || 0) / l]; };
export const cruz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const punto = (a, b) => a[0] * b[0] + a[1] * b[1] + (a[2] || 0) * (b[2] || 0);
const columna = (M, j) => [M.R[j], M.R[3 + j], M.R[6 + j]];
export function escalar(M, k) { return { R: M.R.map((x) => x * k), t: M.t.map((x) => x * k) }; }

// Caja local {mn,mx} con marco M → sus 8 esquinas en coordenadas globales.
export function esquinas(M, mn, mx) {
  const r = [];
  for (const x of [mn[0], mx[0]]) for (const y of [mn[1], mx[1]]) for (const z of [mn[2], mx[2]]) r.push(aplicar(M, [x, y, z]));
  return r;
}
export function cajaDe(puntos) {
  const mn = [Infinity, Infinity, Infinity], mx = [-Infinity, -Infinity, -Infinity];
  for (const p of puntos) for (let i = 0; i < 3; i++) { const v = p[i] || 0; if (v < mn[i]) mn[i] = v; if (v > mx[i]) mx[i] = v; }
  return mn[0] === Infinity ? null : { mn, mx };
}
export function unirCajas(a, b) {
  if (!a) return b ? { mn: [...b.mn], mx: [...b.mx] } : null;
  if (!b) return a;
  return { mn: a.mn.map((v, i) => Math.min(v, b.mn[i])), mx: a.mx.map((v, i) => Math.max(v, b.mx[i])) };
}
// ¿El segmento p0-p1 (global) atraviesa la caja orientada (marco Minv ya invertido, caja local mn/mx)? Método de las losas.
export function segmentoCortaCaja(Minv, mn, mx, p0, p1, tol = 0.5) {
  const a = aplicar(Minv, p0), b = aplicar(Minv, p1);
  let t0 = 0, t1 = 1;
  for (let i = 0; i < 3; i++) {
    const d = b[i] - a[i], lo = mn[i] - tol, hi = mx[i] + tol;
    if (Math.abs(d) < 1e-12) { if (a[i] < lo || a[i] > hi) return 0; continue; }
    let u = (lo - a[i]) / d, v = (hi - a[i]) / d;
    if (u > v) [u, v] = [v, u];
    if (u > t0) t0 = u; if (v < t1) t1 = v;
    if (t0 > t1) return 0;
  }
  return t1 - t0; // fracción del segmento que queda dentro
}

// ───────────────────────────── 4. Modelo ─────────────────────────────
const ESPACIALES = new Set(["IFCSITE", "IFCBUILDING", "IFCBUILDINGSTOREY", "IFCSPACE", "IFCFACILITY", "IFCFACILITYPART", "IFCBRIDGE", "IFCROAD", "IFCRAILWAY", "IFCMARINEFACILITY", "IFCSPATIALZONE", "IFCEXTERNALSPATIALELEMENT"]);
const NO_PIEZAS = new Set(["IFCOPENINGELEMENT", "IFCOPENINGSTANDARDCASE", "IFCVOIDINGFEATURE", "IFCGRID", "IFCANNOTATION", "IFCVIRTUALELEMENT", "IFCPROJECTIONELEMENT", "IFCELEMENTASSEMBLY", "IFCMECHANICALFASTENER", "IFCFASTENER", "IFCALIGNMENT", "IFCSTRUCTURALCURVEMEMBER", "IFCSTRUCTURALSURFACEMEMBER", "IFCSTRUCTURALPOINTCONNECTION", "IFCSTRUCTURALCURVECONNECTION", "IFCSTRUCTURALPOINTACTION", "IFCSTRUCTURALLINEARACTION", "IFCSTRUCTURALPLANARACTION", "IFCSTRUCTURALPOINTREACTION", "IFCSURFACEFEATURE", "IFCDISTRIBUTIONPORT", "IFCPORT", "IFCLINEARPOSITIONINGELEMENT", "IFCREFERENT"]);
const COSTOS = new Set(["IFCCOSTITEM", "IFCCOSTVALUE", "IFCCOSTSCHEDULE", "IFCAPPLIEDVALUE", "IFCAPPLIEDVALUERELATIONSHIP", "IFCCURRENCYRELATIONSHIP", "IFCMONETARYUNIT", "IFCRELASSIGNSTOCONTROL", "IFCRELASSOCIATESAPPLIEDVALUE"]);
const RE_PRECIO = /(precio|price|\bcost|costo|coste|monto|importe|amount|tarifa|presupuest|budget|valor\s*unit|unit\s*(price|value|rate)|moneda|currency|\bUSD\b|\bARS\b|\bEUR\b|\bU\$S\b|cotizaci)/i;
const RE_VALOR_PRECIO = /^\s*(US?\$|U\$S|USD|ARS|EUR|€|\$)\s*-?\d/i;
const CACHEAR = new Set(["IFCPROPERTYSINGLEVALUE", "IFCPROPERTYENUMERATEDVALUE", "IFCDIRECTION", "IFCREPRESENTATIONMAP", "IFCSHAPEREPRESENTATION", "IFCMATERIAL", "IFCCARTESIANTRANSFORMATIONOPERATOR3D", "IFCGEOMETRICREPRESENTATIONCONTEXT", "IFCGEOMETRICREPRESENTATIONSUBCONTEXT", "IFCSIUNIT", "IFCOWNERHISTORY", "IFCPROJECT", "IFCUNITASSIGNMENT"]);
export const RE_CHAPA =/^\s*(PL|PLT|FL|FLT|FLAT|BL|BPL|PLACA|CHAPA|PLATE)[\s_]*\d+([.,]\d+)?\s*[*xX×]\s*\d/i;

// nombres de propiedades que se buscan (sin importar mayúsculas), en orden de preferencia
const P = {
  marcaConjunto: ["AssemblyMark", "Assembly/Cast unit Mark", "Assembly mark", "ASSEMBLY_POS", "Assembly_Pos", "Cast unit mark", "Mark"],
  marcaPieza: ["IndicationMark", "Part mark", "PART_POS", "Part_Pos", "Part Mark", "Piece mark", "Position number"],
  material: ["MaterialGrade", "Material", "Grade", "MATERIAL", "Steel grade"],
  peso: ["NetWeight", "Weight", "GrossWeight", "Peso", "Assembly/Cast unit weight"],
  largo: ["Length", "Largo"],
  diametro: ["BoltDiameter", "Bolt size", "Bolt diameter", "NominalDiameter", "Diameter"],
  largoBulon: ["BoltLength", "Bolt length", "NominalLength"],
  calidad: ["BoltGrade", "Bolt grade", "BoltStandard", "Bolt standard", "Bolt Name", "BoltType", "Standard", "Grade"],
  cantBulones: ["Bolt count", "Number of bolts", "NumberOfBolts", "BoltCount"],
  posicion: ["Assembly/Cast unit position code", "Position code", "GridLocation"],
  principal: ["MainPieceTag", "Main part", "MainPart"],
};

export class ModeloIFC {
  constructor(step, opciones = {}) {
    this.step = step;
    this.E = step.entidades;
    this.porTipo = step.porTipo;
    this.avisos = [...(step.avisos || [])];
    this.noEntiende = new Map(); // tipo de geometría → cuántas veces
    this._omitidasIds = new Set(); // propiedades de precio/costo que no se muestran (ids de entidad)
    this.omitidasNombres = new Set();
    this._plc = new Map(); this._prims = new Map(); this._perfil = new Map(); this._props = new Map(); this._puntos = new Map();
    this.opciones = opciones;
  }
  // ── acceso ──
  tipo(id) { const e = this.E.get(id); return e ? e.t : null; }
  // Argumentos interpretados. Solo se guardan los de entidades que se consultan muchas veces (valores de propiedades,
  // direcciones, mapas de representación, materiales): guardar todas multiplica la memoria por 3 en archivos grandes.
  a(id) {
    const e = this.E.get(id);
    if (!e) return null;
    if (e.v) return e.v;
    let v;
    try { v = parsearArgs(e.s); } catch (err) { this.aviso(`#${id} ${e.t}: ${err.message}`); v = []; }
    if (CACHEAR.has(e.t)) e.v = v;
    return v;
  }
  ids(tipo) { return this.porTipo.get(tipo) || []; }
  aviso(t) { if (this.avisos.length < 200 && !this.avisos.includes(t)) this.avisos.push(t); }
  falta(tipo) { this.noEntiende.set(tipo, (this.noEntiende.get(tipo) || 0) + 1); }
  ref(v) { return v instanceof Ref ? v.id : null; }
  val(v) { return v instanceof Tipado ? this.val(v.v) : v instanceof Enum ? (v.v === "T" ? true : v.v === "F" ? false : v.v) : v; }

  // ── cabecera y unidades ──
  cabecera() {
    const c = this.step.cabecera, fn = c.FILE_NAME || [], fd = c.FILE_DESCRIPTION || [], fs = c.FILE_SCHEMA || [];
    const apps = this.ids("IFCAPPLICATION").map((id) => { const a = this.a(id); return [a[2], a[1]].filter(Boolean).join(" "); });
    return {
      esquema: (fs[0] || []).join(", ") || "(sin FILE_SCHEMA)",
      vista: (fd[0] || []).filter((x) => /ViewDefinition/i.test(x)).join("; ") || null,
      opciones: (fd[0] || []).filter((x) => !/ViewDefinition/i.test(x)),
      archivoOriginal: fn[0] || null, fecha: fn[1] || null, autor: (fn[2] || []).filter(Boolean).join(", ") || null,
      preprocesador: fn[4] || null, programa: fn[5] || null, aplicaciones: [...new Set(apps)],
    };
  }
  unidades() {
    if (this._unid) return this._unid;
    const r = { largo: "milímetro (supuesto: el archivo no declara unidad de largo)", factor: 1, angulo: 1, anguloNombre: "radián", masa: null, otras: [] };
    const proj = this.ids("IFCPROJECT")[0];
    const asig = proj ? this.ref(this.a(proj)[8]) : this.ids("IFCUNITASSIGNMENT")[0];
    const pref = { EXA: 1e18, PETA: 1e15, TERA: 1e12, GIGA: 1e9, MEGA: 1e6, KILO: 1e3, HECTO: 100, DECA: 10, DECI: 0.1, CENTI: 0.01, MILLI: 1e-3, MICRO: 1e-6, NANO: 1e-9 };
    const ES = { MILLI: "mili", CENTI: "centi", DECI: "deci", KILO: "kilo", MICRO: "micro", METRE: "metro", GRAM: "gramo", SQUARE_METRE: "metro cuadrado", CUBIC_METRE: "metro cúbico", SECOND: "segundo", RADIAN: "radián", STERADIAN: "estereorradián", DEGREE_CELSIUS: "grado Celsius", LUMEN: "lumen", NEWTON: "newton", PASCAL: "pascal", KELVIN: "kelvin" };
    const siFactor = (id) => { const a = this.a(id); const p = a[2] instanceof Enum ? pref[a[2].v] || 1 : 1; const pr = a[2] ? ES[a[2].v] ?? a[2].v.toLowerCase() : "", nm = ES[a[3]?.v] ?? String(a[3]?.v || "").toLowerCase(); return { tipo: a[1]?.v, p, nombre: (pr + nm).replace("milimetro", "milímetro").replace("centimetro", "centímetro").replace("kilometro", "kilómetro") }; };
    if (asig) for (const u of this.a(asig)[0] || []) {
      const id = this.ref(u), t = this.tipo(id), a = this.a(id);
      if (t === "IFCSIUNIT") {
        const f = siFactor(id);
        if (f.tipo === "LENGTHUNIT") { r.factor = f.p * 1000; r.largo = f.nombre.trim().toLowerCase(); }
        else if (f.tipo === "PLANEANGLEUNIT") { r.angulo = 1; r.anguloNombre = "radián"; }
        else if (f.tipo === "MASSUNIT") r.masa = f.nombre.trim().toLowerCase();
        else if (f.tipo) r.otras.push(f.tipo.toLowerCase() + ": " + f.nombre.trim().toLowerCase());
      } else if (t === "IFCCONVERSIONBASEDUNIT" || t === "IFCCONVERSIONBASEDUNITWITHOFFSET") {
        const mw = this.a(this.ref(a[3])); const v = +this.val(mw[0]); const base = this.ref(mw[1]);
        const bf = base && this.tipo(base) === "IFCSIUNIT" ? siFactor(base).p : 1;
        if (a[1]?.v === "LENGTHUNIT") { r.factor = v * bf * 1000; r.largo = String(a[2]).toLowerCase() + ` (1 = ${+(v * bf * 1000).toFixed(4)} mm)`; }
        else if (a[1]?.v === "PLANEANGLEUNIT") { r.angulo = v * bf; r.anguloNombre = String(a[2]).toLowerCase(); }
        else r.otras.push(String(a[1]?.v).toLowerCase() + ": " + a[2]);
      }
    }
    return (this._unid = r);
  }

  // ── ubicaciones ──
  punto(id) { let p = this._puntos.get(id); if (!p) { const a = this.a(id); p = (a && a[0] ? a[0] : [0, 0, 0]).map(Number); while (p.length < 3) p.push(0); this._puntos.set(id, p); } return p; }
  dir(id) { if (!id) return null; const a = this.a(id); const d = (a[0] || []).map(Number); while (d.length < 3) d.push(0); return d; }
  ejes(id) { // IFCAXIS2PLACEMENT3D / 2D / IFCAXIS1PLACEMENT → transformación
    if (!id) return IDENT;
    const t = this.tipo(id), a = this.a(id);
    const o = this.punto(this.ref(a[0]));
    if (t === "IFCAXIS2PLACEMENT2D") {
      const x = a[1] ? unit(this.dir(this.ref(a[1]))) : [1, 0, 0];
      return { R: [x[0], -x[1], 0, x[1], x[0], 0, 0, 0, 1], t: [o[0], o[1], 0] };
    }
    if (t !== "IFCAXIS2PLACEMENT3D" && t !== "IFCAXIS1PLACEMENT") { this.falta(t); return { R: IDENT.R, t: o }; }
    const z = a[1] ? unit(this.dir(this.ref(a[1]))) : [0, 0, 1];
    let xr = t === "IFCAXIS2PLACEMENT3D" && a[2] ? unit(this.dir(this.ref(a[2]))) : Math.abs(z[0]) > 0.9 ? [0, 1, 0] : [1, 0, 0];
    let x = xr.map((v, i) => v - punto(xr, z) * z[i]);
    if (norma(x) < 1e-9) x = Math.abs(z[0]) > 0.9 ? [0, 1, 0] : [1, 0, 0];
    x = unit(x);
    const y = cruz(z, x);
    return { R: [x[0], y[0], z[0], x[1], y[1], z[1], x[2], y[2], z[2]], t: o };
  }
  ubicacion(id) { // IFCLOCALPLACEMENT compuesto hasta la raíz (en unidades del archivo)
    if (!id) return IDENT;
    const c = this._plc.get(id); if (c) return c;
    this._plc.set(id, IDENT); // corta ciclos
    const t = this.tipo(id), a = this.a(id);
    let M = IDENT;
    if (t === "IFCLOCALPLACEMENT") M = mul(a[0] ? this.ubicacion(this.ref(a[0])) : IDENT, this.ejes(this.ref(a[1])));
    else if (t) { this.falta(t); this.aviso(`${t} no se interpreta: las piezas ubicadas así quedan en el origen`); }
    this._plc.set(id, M);
    return M;
  }
  operador(id) { // IFCCARTESIANTRANSFORMATIONOPERATOR2D/3D (y no uniforme)
    if (!id) return IDENT;
    const t = this.tipo(id), a = this.a(id);
    const d3 = t.includes("3D");
    const o = this.punto(this.ref(a[2]));
    const s = a[3] == null || a[3] === DERIVADO ? 1 : +a[3];
    let z = d3 && a[4] ? unit(this.dir(this.ref(a[4]))) : [0, 0, 1];
    let x = a[0] ? unit(this.dir(this.ref(a[0]))) : Math.abs(z[0]) > 0.9 ? [0, 1, 0] : [1, 0, 0];
    x = unit(x.map((v, i) => v - punto(x, z) * z[i]));
    let y = a[1] ? this.dir(this.ref(a[1])) : cruz(z, x);
    y = y.map((v, i) => v - punto(y, z) * z[i] - punto(y, x) * x[i]);
    y = norma(y) < 1e-9 ? cruz(z, x) : unit(y);
    const s2 = t.includes("NONUNIFORM") && a[5] != null ? +a[5] : s, s3 = d3 && t.includes("NONUNIFORM") && a[6] != null ? +a[6] : s;
    return { R: [x[0] * s, y[0] * s2, z[0] * s3, x[1] * s, y[1] * s2, z[1] * s3, x[2] * s, y[2] * s2, z[2] * s3], t: o };
  }

  // ── perfiles 2D ──
  // Devuelve { pts: [[x,y]], area, tipo, nombre, medidas: {..} } en coordenadas del perfil (unidades del archivo).
  perfil(id) {
    let r = this._perfil.get(id); if (r) return r;
    const t = this.tipo(id), a = this.a(id) || [];
    r = { tipo: t, nombre: typeof a[1] === "string" ? a[1] : null, pts: [], area: null, medidas: null };
    this._perfil.set(id, r); // antes del switch: un perfil que se referencia a sí mismo no recursa sin fin
    const pos = () => (a[2] ? this.ejes(this.ref(a[2])) : IDENT);
    const caja = (w, h) => { const P = pos(); r.pts = [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]].map((q) => aplicar(P, q)); };
    const N = (k) => (a[k] == null || a[k] === DERIVADO ? null : +a[k]);
    switch (t) {
      case "IFCRECTANGLEPROFILEDEF": case "IFCROUNDEDRECTANGLEPROFILEDEF": case "IFCRECTANGLEHOLLOWPROFILEDEF":
        caja(N(3), N(4)); r.area = N(3) * N(4); r.medidas = { x: N(3), y: N(4), ...(t.includes("HOLLOW") ? { espesor: N(5) } : {}) }; break;
      case "IFCCIRCLEPROFILEDEF": case "IFCCIRCLEHOLLOWPROFILEDEF": { const R = N(3); const P = pos(); for (let k = 0; k < 16; k++) r.pts.push(aplicar(P, [R * Math.cos(k * Math.PI / 8), R * Math.sin(k * Math.PI / 8)])); r.medidas = { diametro: 2 * R, ...(t.includes("HOLLOW") ? { espesor: N(4) } : {}) }; r.area = Math.PI * R * R; break; }
      case "IFCELLIPSEPROFILEDEF": caja(2 * N(3), 2 * N(4)); r.medidas = { a: 2 * N(3), b: 2 * N(4) }; break;
      case "IFCISHAPEPROFILEDEF": caja(N(3), N(4)); r.medidas = { alto: N(4), ancho: N(3), alma: N(5), ala: N(6) }; break;
      case "IFCASYMMETRICISHAPEPROFILEDEF": { const w = Math.max(N(3) || 0, N(8) || 0); caja(w, N(4)); r.medidas = { alto: N(4), anchoInf: N(3), alma: N(5), alaInf: N(6), anchoSup: N(8), alaSup: N(9) }; break; }
      case "IFCLSHAPEPROFILEDEF": { const d = N(3), w = N(4) ?? d; caja(w, d); r.medidas = { alto: d, ancho: w, espesor: N(5) }; break; }
      case "IFCCSHAPEPROFILEDEF": caja(N(4), N(3)); r.medidas = { alto: N(3), ancho: N(4), espesor: N(5), labio: N(6) }; break;
      case "IFCUSHAPEPROFILEDEF": caja(N(4), N(3)); r.medidas = { alto: N(3), ancho: N(4), alma: N(5), ala: N(6) }; break;
      case "IFCTSHAPEPROFILEDEF": caja(N(4), N(3)); r.medidas = { alto: N(3), ancho: N(4), alma: N(5), ala: N(6) }; break;
      case "IFCZSHAPEPROFILEDEF": caja(2 * N(4), N(3)); r.medidas = { alto: N(3), ancho: N(4), alma: N(5), ala: N(6) }; break;
      case "IFCARBITRARYCLOSEDPROFILEDEF": case "IFCARBITRARYPROFILEDEFWITHVOIDS": case "IFCARBITRARYOPENPROFILEDEF": {
        const pts = []; this.curva(this.ref(a[2]), pts); r.pts = pts;
        if (pts.length > 2) { let s = 0; for (let k = 0; k < pts.length; k++) { const p = pts[k], q = pts[(k + 1) % pts.length]; s += p[0] * q[1] - q[0] * p[1]; } r.area = Math.abs(s) / 2; }
        break;
      }
      case "IFCCENTERLINEPROFILEDEF": { const pts = []; this.curva(this.ref(a[2]), pts); const e = N(3) / 2; for (const p of pts) r.pts.push([p[0] - e, p[1] - e], [p[0] + e, p[1] + e]); break; }
      case "IFCDERIVEDPROFILEDEF": { const base = this.perfil(this.ref(a[2])); const T = this.operador(this.ref(a[3])); r.pts = base.pts.map((p) => aplicar(T, p)); r.medidas = base.medidas; r.area = base.area; r.base = base.tipo; break; }
      case "IFCCOMPOSITEPROFILEDEF": for (const x of a[2] || []) r.pts.push(...this.perfil(this.ref(x)).pts); break;
      default: this.falta(t || "perfil desconocido");
    }
    this._perfil.set(id, r);
    return r;
  }
  curva(id, out, prof = 0) { // agrega puntos 2D/3D de una curva
    const t = this.tipo(id), a = this.a(id);
    if (!t) return;
    if (prof > 100) throw new Error(`la curva #${id} tiene referencias cíclicas (más de 100 niveles)`);
    switch (t) {
      case "IFCPOLYLINE": for (const r of a[0]) out.push(this.punto(this.ref(r))); break;
      case "IFCPOLYLOOP": for (const r of a[0]) out.push(this.punto(this.ref(r))); break;
      case "IFCINDEXEDPOLYCURVE": { const pl = this.a(this.ref(a[0])); for (const c of pl[0]) out.push([+c[0], +c[1], +(c[2] || 0)]); break; }
      case "IFCCOMPOSITECURVE": case "IFCCOMPOSITECURVEONSURFACE": for (const s of a[0]) { const sa = this.a(this.ref(s)); this.curva(this.ref(sa[2]), out, prof + 1); } break;
      case "IFCCOMPOSITECURVESEGMENT": this.curva(this.ref(a[2]), out, prof + 1); break;
      case "IFCCIRCLE": case "IFCELLIPSE": { const P = this.ejes(this.ref(a[0])); const r1 = +a[1], r2 = t === "IFCELLIPSE" ? +a[2] : r1; for (let k = 0; k < 16; k++) out.push(aplicar(P, [r1 * Math.cos(k * Math.PI / 8), r2 * Math.sin(k * Math.PI / 8)])); break; }
      case "IFCTRIMMEDCURVE": {
        const base = this.ref(a[0]), bt = this.tipo(base);
        const pt = (tr) => { for (const v of tr || []) if (v instanceof Ref) return this.punto(v.id); return null; };
        const par = (tr) => { for (const v of tr || []) if (v instanceof Tipado) return +this.val(v); return null; };
        if (bt === "IFCLINE") {
          const p1 = pt(a[1]), p2 = pt(a[2]);
          if (p1 && p2) { out.push(p1, p2); break; }
          const la = this.a(base), o = this.punto(this.ref(la[0])), va = this.a(this.ref(la[1])), d = this.dir(this.ref(va[0])), m = +va[1];
          const u1 = par(a[1]) ?? 0, u2 = par(a[2]) ?? 0; out.push(o.map((x, i) => x + d[i] * m * u1), o.map((x, i) => x + d[i] * m * u2));
        } else if (bt === "IFCCIRCLE" || bt === "IFCELLIPSE") {
          const ca = this.a(base), P = this.ejes(this.ref(ca[0])), r1 = +ca[1], r2 = bt === "IFCELLIPSE" ? +ca[2] : r1, inv = inversa(P);
          const ang = (tr) => { const p = pt(tr); if (p && (a[4]?.v === "CARTESIAN" || par(tr) == null)) { const l = aplicar(inv, p); return Math.atan2(l[1] / r2, l[0] / r1); } const v = par(tr); return v == null ? null : v * this.unidades().angulo; };
          let t1 = ang(a[1]), t2 = ang(a[2]);
          if (t1 == null || t2 == null || !Number.isFinite(t1) || !Number.isFinite(t2)) { t1 = 0; t2 = 2 * Math.PI; }
          const sentido = a[3] !== false && !(a[3] instanceof Enum && a[3].v === "F");
          // tope de vueltas: con parámetros enormes (1E300) sumar 2π no cambia nada y el while no terminaba
          if (sentido) { for (let n = 0; n < 1000 && t2 <= t1; n++) t2 += 2 * Math.PI; } else { for (let n = 0; n < 1000 && t2 >= t1; n++) t2 -= 2 * Math.PI; }
          for (let k = 0; k <= 12; k++) { const u = t1 + (t2 - t1) * k / 12; out.push(aplicar(P, [r1 * Math.cos(u), r2 * Math.sin(u)])); }
        } else this.curva(base, out, prof + 1);
        break;
      }
      case "IFCLINE": out.push(this.punto(this.ref(a[0]))); break;
      case "IFCBSPLINECURVEWITHKNOTS": case "IFCRATIONALBSPLINECURVEWITHKNOTS": case "IFCBSPLINECURVE": for (const r of a[1]) out.push(this.punto(this.ref(r))); break;
      default: this.falta(t);
    }
  }

  // ── geometría ──
  // Primitivas de un ítem de representación, en su marco local: [{ F (marco relativo al ítem), mn, mx, tipo, eje, prof, perfil }].
  prims(id) {
    let r = this._prims.get(id); if (r) return r;
    this._prims.set(id, []);
    r = [];
    const t = this.tipo(id), a = this.a(id);
    const caja = (pts) => cajaDe(pts);
    switch (t) {
      case "IFCEXTRUDEDAREASOLID": case "IFCEXTRUDEDAREASOLIDTAPERED": {
        const pf = this.perfil(this.ref(a[0]));
        const F = a[1] ? this.ejes(this.ref(a[1])) : IDENT;
        const d = unit(this.dir(this.ref(a[2])) || [0, 0, 1]), h = +a[3];
        let pts = pf.pts.map((p) => [p[0], p[1], 0]);
        if (t === "IFCEXTRUDEDAREASOLIDTAPERED" && a[4]) pts = pts.concat(this.perfil(this.ref(a[4])).pts.map((p) => [p[0], p[1], 0]));
        const all = pts.concat(pts.map((p) => [p[0] + d[0] * h, p[1] + d[1] * h, p[2] + d[2] * h]));
        const c = caja(all);
        if (c) r.push({ F, mn: c.mn, mx: c.mx, tipo: t, eje: d, prof: h, perfil: this.ref(a[0]) });
        break;
      }
      case "IFCREVOLVEDAREASOLID": case "IFCREVOLVEDAREASOLIDTAPERED": {
        const pf = this.perfil(this.ref(a[0])), F = a[1] ? this.ejes(this.ref(a[1])) : IDENT;
        const ax = this.a(this.ref(a[2])), o = this.punto(this.ref(ax[0])), z = unit(ax[1] ? this.dir(this.ref(ax[1])) : [0, 0, 1]);
        const ang = +a[3] * this.unidades().angulo, pts = [];
        for (let k = 0; k <= 12; k++) { const u = ang * k / 12, c = Math.cos(u), s = Math.sin(u);
          for (const p of pf.pts) { const v = [p[0] - o[0], p[1] - o[1], -o[2]]; const kv = cruz(z, v), kd = punto(z, v); pts.push([0, 1, 2].map((i) => o[i] + v[i] * c + kv[i] * s + z[i] * kd * (1 - c))); } }
        const c = caja(pts); if (c) r.push({ F, mn: c.mn, mx: c.mx, tipo: t });
        break;
      }
      case "IFCBOOLEANCLIPPINGRESULT": case "IFCBOOLEANRESULT": {
        const op = a[0] instanceof Enum ? a[0].v : "DIFFERENCE";
        r.push(...this.prims(this.ref(a[1])).map((p) => ({ ...p, recortada: true })));
        if (op === "UNION") r.push(...this.prims(this.ref(a[2])));
        break;
      }
      case "IFCMAPPEDITEM": {
        const map = this.a(this.ref(a[0]));
        const T = mul(this.operador(this.ref(a[1])), this.ejes(this.ref(map[0])));
        const rep = this.a(this.ref(map[1]));
        for (const it of rep[3] || []) for (const p of this.prims(this.ref(it))) r.push({ ...p, F: mul(T, p.F), eje: p.eje });
        break;
      }
      case "IFCFACETEDBREP": case "IFCFACETEDBREPWITHVOIDS": case "IFCMANIFOLDSOLIDBREP": case "IFCADVANCEDBREP": case "IFCADVANCEDBREPWITHVOIDS": {
        const pts = []; this.puntosCaras(this.a(this.ref(a[0]))[0], pts, t === "IFCADVANCEDBREP" || t === "IFCADVANCEDBREPWITHVOIDS");
        const c = caja(pts); if (c) r.push({ F: IDENT, mn: c.mn, mx: c.mx, tipo: t, malla: true });
        break;
      }
      case "IFCFACEBASEDSURFACEMODEL": case "IFCSHELLBASEDSURFACEMODEL": {
        const pts = []; for (const s of a[0] || []) this.puntosCaras(this.a(this.ref(s))[0], pts, false);
        const c = caja(pts); if (c) r.push({ F: IDENT, mn: c.mn, mx: c.mx, tipo: t, malla: true });
        break;
      }
      case "IFCTRIANGULATEDFACESET": case "IFCPOLYGONALFACESET": case "IFCTRIANGULATEDIRREGULARNETWORK": {
        const pl = this.a(this.ref(a[0])); const c = caja((pl[0] || []).map((q) => q.map(Number)));
        if (c) r.push({ F: IDENT, mn: c.mn, mx: c.mx, tipo: t, malla: true });
        break;
      }
      case "IFCSWEPTDISKSOLID": case "IFCSWEPTDISKSOLIDPOLYGONAL": {
        const pts = []; this.curva(this.ref(a[0]), pts); const rr = +a[1]; const c = caja(pts);
        if (c) r.push({ F: IDENT, mn: c.mn.map((v) => v - rr), mx: c.mx.map((v) => v + rr), tipo: t });
        break;
      }
      case "IFCBOUNDINGBOX": { const o = this.punto(this.ref(a[0])); r.push({ F: IDENT, mn: o, mx: [o[0] + +a[1], o[1] + +a[2], o[2] + +a[3]], tipo: t }); break; }
      case "IFCBLOCK": { const F = this.ejes(this.ref(a[0])); r.push({ F, mn: [0, 0, 0], mx: [+a[1], +a[2], +a[3]], tipo: t }); break; }
      case "IFCRIGHTCIRCULARCYLINDER": { const F = this.ejes(this.ref(a[0])); const R = +a[2]; r.push({ F, mn: [-R, -R, 0], mx: [R, R, +a[1]], tipo: t }); break; }
      case "IFCSPHERE": { const F = this.ejes(this.ref(a[0])); const R = +a[1]; r.push({ F, mn: [-R, -R, -R], mx: [R, R, R], tipo: t }); break; }
      case "IFCCSGSOLID": r.push(...this.prims(this.ref(a[0]))); break;
      case "IFCHALFSPACESOLID": case "IFCPOLYGONALBOUNDEDHALFSPACE": case "IFCBOXEDHALFSPACE": break; // solo sirve para recortar
      case "IFCPOLYLINE": case "IFCCOMPOSITECURVE": case "IFCTRIMMEDCURVE": case "IFCINDEXEDPOLYCURVE": case "IFCLINE": {
        const pts = []; this.curva(id, pts); const c = caja(pts); if (c) r.push({ F: IDENT, mn: c.mn, mx: c.mx, tipo: t, curva: true, pts });
        break;
      }
      case "IFCGEOMETRICCURVESET": case "IFCGEOMETRICSET": for (const x of a[0] || []) r.push(...this.prims(this.ref(x))); break;
      case "IFCSTYLEDITEM": case "IFCCARTESIANPOINT": case "IFCTEXTLITERAL": case "IFCTEXTLITERALWITHEXTENT": case "IFCANNOTATIONFILLAREA": break;
      default: {
        // geometría que no se interpreta: caja con todos los puntos alcanzables (aproximada)
        this.falta(t || "ítem desconocido");
        const pts = []; this.puntosAlcanzables(id, pts, new Set(), 0);
        const c = caja(pts); if (c) r.push({ F: IDENT, mn: c.mn, mx: c.mx, tipo: t, aproximada: true });
      }
    }
    this._prims.set(id, r);
    return r;
  }
  puntosCaras(shell, out, avanzada) {
    const vistos = new Set();
    const caras = Array.isArray(shell) ? shell : [];
    for (const f of caras) {
      const fa = this.a(this.ref(f)); if (!fa) continue;
      for (const b of fa[0] || []) {
        const ba = this.a(this.ref(b)); const loop = this.ref(ba[0]); if (vistos.has(loop)) continue; vistos.add(loop);
        const lt = this.tipo(loop);
        if (lt === "IFCPOLYLOOP") for (const q of this.a(loop)[0]) out.push(this.punto(this.ref(q)));
        else this.puntosAlcanzables(loop, out, new Set(), 0);
      }
    }
  }
  puntosAlcanzables(id, out, vistos, prof) {
    if (vistos.has(id) || prof > 12) return; vistos.add(id);
    const t = this.tipo(id);
    if (t === "IFCCARTESIANPOINT") { out.push(this.punto(id)); return; }
    if (t === "IFCCARTESIANPOINTLIST3D" || t === "IFCCARTESIANPOINTLIST2D") { for (const c of this.a(id)[0]) out.push(c.map(Number)); return; }
    if (t && /PLACEMENT|DIRECTION|STYLE|COLOUR|CONTEXT/.test(t)) return;
    const rec = (v) => { if (v instanceof Ref) this.puntosAlcanzables(v.id, out, vistos, prof + 1); else if (Array.isArray(v)) v.forEach(rec); };
    rec(this.a(id));
  }
  // Representaciones de un producto: { cuerpo: [ids de ítems], eje: [ids] }
  representaciones(pdsId) {
    const r = { cuerpo: [], eje: [], otras: [] };
    if (!pdsId) return r;
    const a = this.a(pdsId);
    for (const x of a[2] || []) {
      const ra = this.a(this.ref(x)); if (!ra) continue;
      const ident = String(ra[1] || "").toLowerCase(), items = (ra[3] || []).map((v) => this.ref(v)).filter(Boolean);
      if (ident === "body" || ident === "facetation") r.cuerpo.push(...items);
      else if (ident === "axis") r.eje.push(...items);
      else if (ident !== "footprint" && ident !== "annotation" && ident !== "profile" && ident !== "clearance") r.otras.push(...items);
    }
    if (!r.cuerpo.length) r.cuerpo = r.otras;
    return r;
  }

  // ── propiedades ──
  _indiceRelaciones() {
    if (this._rel) return this._rel;
    const rel = { defs: new Map(), tipoDe: new Map(), material: new Map(), hijos: new Map(), padre: new Map(), contenedor: new Map(), conexiones: [] };
    const push = (m, k, v) => { let l = m.get(k); if (!l) m.set(k, (l = [])); l.push(v); };
    for (const id of this.ids("IFCRELDEFINESBYPROPERTIES")) {
      const a = this.a(id); const defs = Array.isArray(a[5]) ? a[5] : [a[5]];
      for (const o of a[4] || []) for (const d of defs) if (d instanceof Ref) push(rel.defs, o.id, d.id);
    }
    for (const id of this.ids("IFCRELDEFINESBYTYPE")) { const a = this.a(id); for (const o of a[4] || []) rel.tipoDe.set(o.id, this.ref(a[5])); }
    for (const id of this.ids("IFCRELASSOCIATESMATERIAL")) { const a = this.a(id); for (const o of a[4] || []) rel.material.set(o.id, this.ref(a[5])); }
    for (const tipo of ["IFCRELAGGREGATES", "IFCRELNESTS"]) for (const id of this.ids(tipo)) {
      const a = this.a(id), p = this.ref(a[4]);
      for (const c of a[5] || []) { push(rel.hijos, p, c.id); if (!rel.padre.has(c.id)) rel.padre.set(c.id, p); }
    }
    for (const id of this.ids("IFCRELCONTAINEDINSPATIALSTRUCTURE")) { const a = this.a(id); for (const o of a[4] || []) rel.contenedor.set(o.id, this.ref(a[5])); }
    return (this._rel = rel);
  }
  // { "NombrePset": { prop: valor } } — sin propiedades de precio/costo. Los largos quedan en mm.
  propiedades(id) {
    let r = this._props.get(id); if (r) return r;
    r = Object.create(null); // sin prototipo: un pset llamado «__proto__» es una clave más
    const rel = this._indiceRelaciones();
    const defs = [...(rel.defs.get(id) || [])];
    const tipoObj = rel.tipoDe.get(id);
    if (tipoObj) { const ta = this.a(tipoObj); for (const d of ta?.[5] || []) if (d instanceof Ref) defs.push(d.id); }
    for (const d of defs) {
      const t = this.tipo(d), a = this.a(d); if (!a) continue;
      const nombre = String(a[2] ?? t);
      if (RE_PRECIO.test(nombre)) { this._omitir(nombre, d); continue; }
      const dest = r[nombre] || (r[nombre] = Object.create(null));
      if (t === "IFCPROPERTYSET") for (const p of a[4] || []) this._prop(this.ref(p), dest, "");
      else if (t === "IFCELEMENTQUANTITY") for (const q of a[5] || []) this._cantidad(this.ref(q), dest);
      if (!Object.keys(dest).length) delete r[nombre];
    }
    this._props.set(id, r);
    return r;
  }
  _omitir(n, id) { this._omitidasIds.add(id); this.omitidasNombres.add(n); }
  get omitidas() { return this._omitidasIds.size; } // cada propiedad (o grupo) de precio se cuenta una vez
  _valorProp(v) {
    if (v instanceof Tipado) {
      if (v.t === "IFCMONETARYMEASURE") return { precio: true };
      const x = this.val(v);
      if (typeof x === "number" && /LENGTHMEASURE$/.test(v.t)) return { v: x * this.unidades().factor };
      return { v: x };
    }
    return { v: this.val(v) };
  }
  _prop(id, dest, pref) {
    const t = this.tipo(id), a = this.a(id); if (!a) return;
    const nombre = pref + String(a[0]);
    if (RE_PRECIO.test(nombre)) { this._omitir(nombre, id); return; }
    let v;
    if (t === "IFCPROPERTYSINGLEVALUE") { const x = this._valorProp(a[2]); if (x.precio) { this._omitir(nombre, id); return; } v = x.v; }
    else if (t === "IFCPROPERTYENUMERATEDVALUE" || t === "IFCPROPERTYLISTVALUE") { const xs = (a[2] || []).map((q) => this._valorProp(q)); if (xs.some((x) => x.precio)) { this._omitir(nombre, id); return; } v = xs.map((x) => x.v).join(", "); }
    else if (t === "IFCPROPERTYBOUNDEDVALUE") { const lo = this._valorProp(a[3]), hi = this._valorProp(a[2]); if (lo.precio || hi.precio) { this._omitir(nombre, id); return; } v = `${lo.v ?? ""} … ${hi.v ?? ""}`; }
    else if (t === "IFCPROPERTYTABLEVALUE") v = "(tabla)";
    else if (t === "IFCCOMPLEXPROPERTY") { for (const p of a[3] || []) this._prop(this.ref(p), dest, nombre + "."); return; }
    else if (t === "IFCPROPERTYREFERENCEVALUE") v = "(referencia)";
    else return;
    if (v == null || v === "") return;
    if (typeof v === "string" && RE_VALOR_PRECIO.test(v)) { this._omitir(nombre, id); return; }
    dest[nombre] = v;
  }
  _cantidad(id, dest) {
    const t = this.tipo(id), a = this.a(id); if (!a) return;
    const nombre = String(a[0]);
    if (RE_PRECIO.test(nombre)) { this._omitir(nombre, id); return; }
    const k = this.unidades().factor;
    const v = +a[3];
    if (t === "IFCQUANTITYLENGTH") dest[nombre] = v * k;
    else if (t === "IFCQUANTITYAREA") dest[nombre + " (m²)"] = v * (k === 1 ? 1 : 1); // las áreas se dejan en la unidad del archivo (m² por lo general)
    else if (t === "IFCQUANTITYVOLUME") dest[nombre + " (m³)"] = v;
    else if (t === "IFCQUANTITYWEIGHT") dest[nombre + " (kg)"] = v;
    else if (t === "IFCQUANTITYCOUNT") dest[nombre] = v;
    else if (t === "IFCPHYSICALCOMPLEXQUANTITY") for (const q of a[3] || []) this._cantidad(this.ref(q), dest);
    else dest[nombre] = v;
  }
  // Busca la primera propiedad con alguno de esos nombres (sin importar mayúsculas ni el sufijo de unidad).
  prop(id, nombres) {
    const ps = this.propiedades(id);
    for (const n of nombres) {
      const nl = n.toLowerCase();
      for (const pset of Object.values(ps)) for (const [k, v] of Object.entries(pset)) {
        const kl = k.toLowerCase().replace(/ \((kg|m²|m³)\)$/, "");
        if (kl === nl && v !== "" && v != null) return v;
      }
    }
    return null;
  }
  material(id) {
    const m = this._indiceRelaciones().material.get(id);
    if (!m) return null;
    const nombres = []; this._nombresMaterial(m, nombres, 0);
    return [...new Set(nombres)].join(" + ") || null;
  }
  _nombresMaterial(id, out, prof) {
    if (prof > 6) return;
    const t = this.tipo(id), a = this.a(id); if (!a) return;
    if (t === "IFCMATERIAL") { out.push(String(a[0])); return; }
    const rec = (v) => { if (v instanceof Ref) this._nombresMaterial(v.id, out, prof + 1); else if (Array.isArray(v)) v.forEach(rec); };
    if (t === "IFCMATERIALLIST") rec(a[0]);
    else if (t === "IFCMATERIALLAYERSETUSAGE" || t === "IFCMATERIALPROFILESETUSAGE" || t === "IFCMATERIALPROFILESETUSAGETAPERING") rec(a[0]);
    else if (t === "IFCMATERIALLAYERSET") rec(a[0]);
    else if (t === "IFCMATERIALLAYER" || t === "IFCMATERIALLAYERWITHOFFSETS") rec(a[0]);
    else if (t === "IFCMATERIALPROFILESET" || t === "IFCMATERIALCONSTITUENTSET") rec(a[2]);
    else if (t === "IFCMATERIALPROFILE" || t === "IFCMATERIALCONSTITUENT") rec(a[2]);
  }

  // ── análisis completo ──
  analizar() {
    if (this._analizado) return this;
    const t0 = Date.now();
    const k = this.unidades().factor;
    this.k = k;
    const rel = this._indiceRelaciones();
    // 1) qué tipos son productos: GlobalId de 22 caracteres, ubicación en 5 y forma en 6
    const tiposProducto = new Set();
    for (const [tipo, ids] of this.porTipo) {
      if (!tipo.startsWith("IFC") || tipo.startsWith("IFCREL") || COSTOS.has(tipo)) continue;
      for (const id of ids.slice(0, 5)) {
        const a = this.a(id);
        if (!a || a.length < 7 || typeof a[0] !== "string" || a[0].length !== 22) break;
        const p5 = a[5] == null || (a[5] instanceof Ref && /PLACEMENT$/.test(this.tipo(a[5].id) || ""));
        const p6 = a[6] == null || (a[6] instanceof Ref && this.tipo(a[6].id) === "IFCPRODUCTDEFINITIONSHAPE");
        if (!p5 || !p6) break;
        if (a[5] || a[6]) { tiposProducto.add(tipo); break; }
      }
    }
    this.tiposProducto = tiposProducto;
    // 2) productos con su geometría
    const productos = new Map();
    for (const tipo of tiposProducto) {
      if (tipo === "IFCOPENINGELEMENT" || tipo === "IFCOPENINGSTANDARDCASE" || tipo === "IFCVOIDINGFEATURE") continue;
      for (const id of this.ids(tipo)) {
        const a = this.a(id);
        const M = escalar(this.ubicacion(this.ref(a[5])), 1);
        const reps = this.representaciones(this.ref(a[6]));
        const prims = [];
        for (const it of reps.cuerpo) for (const p of this.prims(it)) if (!p.curva) prims.push({ ...p, W: mul(M, p.F) });
        let caja = null;
        for (const p of prims) caja = unirCajas(caja, cajaDe(esquinas(p.W, p.mn, p.mx)));
        productos.set(id, { id, tipo, a, M, reps, prims, caja });
      }
    }
    this.productos = productos;
    // 3) piezas, conjuntos y bulones
    this.piezas = []; this.conjuntos = []; this.bulones = []; this.soldaduras = 0; this.espaciales = [];
    const esc = (c) => c && { mn: c.mn.map((v) => v * k), mx: c.mx.map((v) => v * k) };
    const tagUtil = (s) => (typeof s === "string" && s && !/^ID[0-9a-f-]{20,}$/i.test(s) && !/^[0-9A-Za-z_$]{22}$/.test(s) ? s : null);
    const porId = new Map();
    for (const [id, pr] of productos) {
      const { tipo, a } = pr;
      if (ESPACIALES.has(tipo)) { this.espaciales.push(id); continue; }
      if (tipo === "IFCELEMENTASSEMBLY") {
        const c = { id, clase: "conjunto", tipo, nombre: a[2] ?? null, marca: this.prop(id, P.marcaConjunto) ?? tagUtil(a[7]) ?? null, posicionCodigo: this.prop(id, P.posicion), piezas: [], bulones: [], sub: [], padre: null, peso: this.prop(id, ["Assembly/Cast unit weight", ...P.peso]) };
        this.conjuntos.push(c); porId.set(id, c); continue;
      }
      const esBulon = tipo === "IFCMECHANICALFASTENER" || (tipo === "IFCFASTENER" && /bolt|bul[oó]n|perno|tornillo|anchor|anclaje/i.test(`${a[2]} ${a[4]}`)) || (tipo === "IFCDISCRETEACCESSORY" && /bolt|bul[oó]n/i.test(`${a[2]} ${a[4]}`));
      if (esBulon) { const b = this._bulon(pr); this.bulones.push(b); porId.set(id, b); continue; }
      if (tipo === "IFCFASTENER") { this.soldaduras++; continue; }
      if (NO_PIEZAS.has(tipo)) continue;
      const pz = this._pieza(pr, esc); this.piezas.push(pz); porId.set(id, pz);
    }
    // jerarquía de conjuntos
    for (const c of this.conjuntos) {
      for (const h of rel.hijos.get(c.id) || []) {
        const x = porId.get(h); if (!x) continue;
        if (x.clase === "conjunto") { c.sub.push(h); x.padre = c.id; }
        else if (x.clase === "bulon") { c.bulones.push(h); x.conjunto = c.id; }
        else { c.piezas.push(h); x.padreDirecto = c.id; }
      }
    }
    const raiz = (id) => { let x = porId.get(id), n = 0; while (x && x.padre && n++ < 50) x = porId.get(x.padre); return x ? x.id : id; };
    for (const pz of this.piezas) if (pz.padreDirecto) pz.conjunto = raiz(pz.padreDirecto);
    for (const b of this.bulones) if (b.conjunto) b.conjunto = raiz(b.conjunto);
    this.porId = porId;
    // datos de cada conjunto principal (incluye las piezas de sus subconjuntos)
    for (const c of this.conjuntos) {
      const todas = [], bul = [];
      const juntar = (cc) => { todas.push(...cc.piezas); bul.push(...cc.bulones); for (const s of cc.sub) juntar(porId.get(s)); };
      juntar(c);
      c.todasPiezas = todas; c.todosBulones = bul;
      let caja = null; for (const p of todas) caja = unirCajas(caja, porId.get(p).caja);
      c.caja = caja;
      const ps = todas.map((p) => porId.get(p));
      const ppal = ps.find((p) => p.principal === true) || ps.slice().sort((x, y) => (y.largo || 0) - (x.largo || 0))[0];
      c.principal = ppal ? ppal.id : null;
      c.largo = null;
      if (ppal && ppal.eje) {
        let lo = Infinity, hi = -Infinity;
        for (const p of ps) for (const q of p.esquinas || []) { const v = punto(q, ppal.eje); if (v < lo) lo = v; if (v > hi) hi = v; }
        if (hi > lo) c.largo = hi - lo;
      }
      if (c.marca == null && ppal) c.marca = ppal.marca;
      c.armado = this._armado(ps);
    }
    this.conjuntosPrincipales = this.conjuntos.filter((c) => !c.padre);
    this._uniones();
    // liberar lo que solo hacía falta para analizar (en archivos de cientos de MB esto es la mitad de la memoria)
    for (const p of this.piezas) { delete p.esquinas; if (p.marco) delete p.marco.inv; }
    this._prims.clear(); this._plc.clear(); this._props.clear(); this._puntos.clear();
    if (!this.opciones.conservarGeometria) this.productos = null;
    this.tiempoAnalisis = Date.now() - t0;
    this._analizado = true;
    return this;
  }
  _pieza(pr, esc) {
    const { id, tipo, a, prims } = pr, k = this.k;
    // primitiva principal: la de mayor volumen de caja
    let ppal = null, vol = -1;
    for (const p of prims) { const v = (p.mx[0] - p.mn[0]) * (p.mx[1] - p.mn[1]) * (p.mx[2] - p.mn[2]); if (v > vol) { vol = v; ppal = p; } }
    const pf = ppal && ppal.perfil ? this.perfil(ppal.perfil) : null;
    // nombre del perfil: el de la definición de perfil; si no hay (BREP), Tekla lo pone en Description (atributo 4);
    // algunos exportadores lo ponen en ObjectType (atributo 5) o en una propiedad «Profile».
    const pareceP = (s) => typeof s === "string" && s.length > 0 && s.length < 40 && /\d/.test(s);
    const nombrePerfil = (pf && pf.nombre) || (pareceP(a[3]) ? a[3] : null) || (pareceP(a[4]) ? a[4] : null) || this.prop(id, ["Profile", "PROFILE", "Section", "Perfil", "Profile name"]) || null;
    const pz = { id, clase: "pieza", tipo, nombre: a[2] ?? null, perfil: nombrePerfil, marca: this.prop(id, P.marcaPieza) ?? (typeof a[7] === "string" && !/^ID[0-9a-f-]{20,}$/i.test(a[7]) && !/^[0-9A-Za-z_$]{22}$/.test(a[7]) ? a[7] : null),
      // Tekla nombra el material «STEEL/F-24» (tipo/calidad) en IFCMATERIAL y «F-24» en las propiedades: se deja la calidad
      material: (() => { const x = this.prop(id, P.material) ?? this.material(id); return typeof x === "string" ? x.replace(/^(STEEL|CONCRETE|TIMBER|MISCELLANEOUS|MISC|ACERO|HORMIG[OÓ]N)\//i, "") : x; })(), peso: this.prop(id, P.peso), principal: this.prop(id, P.principal), caja: esc(pr.caja), conjunto: null };
    if (ppal) {
      const W = ppal.W, ext = [0, 1, 2].map((i) => (ppal.mx[i] - ppal.mn[i]) * k);
      // ejes de la caja de la primitiva principal, en coordenadas globales (unitarios) y su largo en mm
      const ejes = [0, 1, 2].map((j) => { const c = columna(W, j); const l = norma(c); return { d: c.map((v) => v / (l || 1)), l: ext[j] * l }; });
      pz.esquinas = [];
      for (const p of prims) pz.esquinas.push(...esquinas(p.W, p.mn, p.mx).map((q) => q.map((v) => v * k)));
      pz.marco = { W, mn: ppal.mn, mx: ppal.mx };
      const ord = ejes.slice().sort((x, y) => x.l - y.l);
      pz.chapa = tipo === "IFCPLATE" || RE_CHAPA.test(nombrePerfil || "") || false;
      if (pz.chapa) {
        pz.medidas = { espesor: ord[0].l, ancho: ord[1].l, largo: ord[2].l };
        // medida nominal del nombre (PL4.5*592 = espesor 4,5 × ancho 592): se usa si coincide con la geometría (±3 mm)
        const mn = /(\d+(?:[.,]\d+)?)\s*[*xX×]\s*(\d+(?:[.,]\d+)?)/.exec(nombrePerfil || "");
        if (mn) {
          const e = +mn[1].replace(",", "."), w = +mn[2].replace(",", ".");
          pz.medidasNombre = { espesor: e, ancho: w };
          if (Math.abs(e - pz.medidas.espesor) <= 0.3 && Math.abs(w - pz.medidas.ancho) <= 3) { pz.medidas.espesor = e; pz.medidas.ancho = w; }
          else if (Math.abs(e - pz.medidas.espesor) > 0.3) pz.difiereNombre = true;
        }
        pz.normal = ord[0].d; pz.eje = ord[2].d; pz.dirAncho = ord[1].d;
        pz.largo = ord[2].l;
        if (pf && pf.area && pf.pts.length > 4 && ppal.eje) { // alma variable (cartela): el contorno no llena su rectángulo
          const bx = cajaDe(pf.pts.map((p) => [p[0], p[1], 0]));
          if (bx) { const ar = (bx.mx[0] - bx.mn[0]) * (bx.mx[1] - bx.mn[1]); if (ar > 0 && pf.area / ar < 0.93) pz.variable = true; }
        }
      } else {
        // eje de la pieza: dirección de extrusión (o el lado más largo de la caja si no es extrusión)
        if (ppal.eje && ppal.prof) { const d = aplicarDir(W, ppal.eje); pz.eje = unit(d); pz.largo = ppal.prof * norma(d) * k; }
        else { pz.eje = ord[2].d; pz.largo = ord[2].l; }
      }
      if (pf) pz.seccion = { tipo: pf.tipo ? pf.tipo.replace(/^IFC|PROFILEDEF$/g, "") : null, medidas: pf.medidas ? Object.fromEntries(Object.entries(pf.medidas).filter(([, v]) => v != null).map(([q, v]) => [q, v * k])) : null };
      if (prims.some((p) => p.aproximada)) pz.geometriaAproximada = true;
      if (prims.some((p) => p.malla)) pz.malla = true;
    }
    const lq = this.prop(id, P.largo);
    if (typeof lq === "number" && lq > 0) pz.largoPropiedad = lq;
    pz.origen = aplicar(pr.M, [0, 0, 0]).map((v) => v * k);
    return pz;
  }
  _bulon(pr) {
    const { id, tipo, a, reps } = pr, k = this.k;
    const b = { id, clase: "bulon", tipo, nombre: a[2] ?? null, conjunto: null };
    const dAttr = typeof a[8] === "number" ? a[8] * k : null, lAttr = typeof a[9] === "number" ? a[9] * k : null;
    b.diametro = dAttr ?? this._num(this.prop(id, P.diametro));
    b.largo = lAttr ?? this._num(this.prop(id, P.largoBulon));
    b.calidad = this.prop(id, P.calidad);
    b.tuerca = this.prop(id, ["NutStandard", "Nut name", "Nut type"]);
    // un bulón por cada IFCMAPPEDITEM del cuerpo (así exporta Tekla los grupos); si no, uno por cada eje; si no, uno.
    const items = reps.cuerpo;
    const M = pr.M;
    const unidades = [];
    const mapped = items.filter((i) => this.tipo(i) === "IFCMAPPEDITEM");
    const grupos = mapped.length && mapped.length === items.length ? mapped.map((i) => [i]) : items.length ? [items] : [];
    for (const g of grupos) {
      let caja = null, eje = null;
      for (const it of g) for (const p of this.prims(it)) {
        const W = mul(M, p.F);
        caja = unirCajas(caja, cajaDe(esquinas(W, p.mn, p.mx)));
        if (!eje && p.eje && p.tipo === "IFCEXTRUDEDAREASOLID") eje = unit(aplicarDir(W, p.eje));
      }
      if (!caja) continue;
      const c = caja.mn.map((v, i) => (v + caja.mx[i]) / 2 * k);
      unidades.push({ c, eje, caja: { mn: caja.mn.map((v) => v * k), mx: caja.mx.map((v) => v * k) } });
    }
    // si el cuerpo no está separado por bulón, se usa el eje (representación Axis): una polilínea por bulón
    if (unidades.length <= 1 && reps.eje.length > 1) {
      const ejes = [];
      for (const it of reps.eje) for (const p of this.prims(it)) if (p.curva && p.pts?.length >= 2) {
        const W = mul(M, p.F), p0 = aplicar(W, p.pts[0]).map((v) => v * k), p1 = aplicar(W, p.pts[p.pts.length - 1]).map((v) => v * k);
        ejes.push({ c: p0.map((v, i) => (v + p1[i]) / 2), eje: unit(p1.map((v, i) => v - p0[i])), caja: cajaDe([p0, p1]) });
      }
      if (ejes.length > 1) unidades.splice(0, unidades.length, ...ejes);
    }
    const nProp = this._num(this.prop(id, P.cantBulones));
    b.cant = unidades.length || (nProp ?? 1);
    if (nProp && unidades.length && nProp !== unidades.length) b.avisoCant = `la propiedad dice ${nProp} y la geometría ${unidades.length}`;
    b.unidades = unidades;
    // dirección común: la del primer bulón con eje
    b.eje = unidades.find((u) => u.eje)?.eje || null;
    if (b.eje) for (const u of unidades) {
      if (!u.eje) u.eje = b.eje;
      const cs = esquinas(IDENT, u.caja.mn, u.caja.mx).map((q) => punto(q, u.eje) - punto(u.c, u.eje));
      u.medio = Math.max(...cs.map(Math.abs));
    }
    b.caja = null; for (const u of unidades) b.caja = unirCajas(b.caja, u.caja);
    return b;
  }
  _num(v) { if (typeof v === "number") return v; if (typeof v === "string") { const m = /-?\d+([.,]\d+)?/.exec(v); return m ? +m[0].replace(",", ".") : null; } return null; }

  // Perfil armado: alma y dos alas de chapa, largas y paralelas, dentro de un mismo conjunto.
  _armado(ps) {
    const ch = ps.filter((p) => p.chapa && p.medidas && p.medidas.largo >= 400 && p.medidas.largo >= 3 * p.medidas.ancho);
    if (ch.length < 3) return null;
    let mejor = null;
    for (const w of ch) {
      const alas = ch.filter((f) => f !== w && Math.abs(punto(f.eje, w.eje)) > 0.95 && Math.abs(punto(f.normal, w.normal)) < 0.15 && Math.abs(punto(f.dirAncho, w.normal)) > 0.9);
      if (alas.length < 2) continue;
      const cen = (p) => { const c = cajaDe(p.esquinas.slice(0, 8)); return c.mn.map((v, i) => (v + c.mx[i]) / 2); };
      const cw = cen(w);
      // dos alas a distinto lado del alma, con normales paralelas y que se solapen a lo largo
      for (let i = 0; i < alas.length; i++) for (let j = i + 1; j < alas.length; j++) {
        const f1 = alas[i], f2 = alas[j];
        if (Math.abs(punto(f1.normal, f2.normal)) < 0.95) continue;
        const s1 = punto(cen(f1).map((v, q) => v - cw[q]), f1.normal), s2 = punto(cen(f2).map((v, q) => v - cw[q]), f1.normal);
        if (s1 * s2 >= 0) continue;
        const sep = Math.abs(s1 - s2);
        if (sep > w.medidas.ancho * 1.6 + 60 || sep < w.medidas.ancho * 0.25) continue;
        const largo = Math.min(w.medidas.largo, f1.medidas.largo, f2.medidas.largo);
        if (!mejor || largo > mejor.largoMin) mejor = { alma: w, alas: s1 > 0 ? [f1, f2] : [f2, f1], largoMin: largo };
      }
    }
    if (!mejor) return null;
    const { alma, alas } = mejor;
    const r1 = (v) => Math.round(v * 10) / 10;
    return {
      alma: { ancho: r1(alma.medidas.ancho), espesor: r1(alma.medidas.espesor), marca: alma.marca, id: alma.id, variable: !!alma.variable },
      alas: alas.map((f) => ({ ancho: r1(f.medidas.ancho), espesor: r1(f.medidas.espesor), marca: f.marca, id: f.id })),
      alto: r1(alma.medidas.ancho + alas[0].medidas.espesor + alas[1].medidas.espesor),
      largo: Math.round(alma.medidas.largo),
      ejeAlma: alma.eje, normalAlma: alma.normal,
    };
  }

  // Qué conjuntos atraviesa cada bulón (cercanía: el eje del bulón corta la caja orientada de la pieza).
  _uniones() {
    const k = this.k, celda = 1000, grilla = new Map();
    const clave = (x, y, z) => x + "," + y + "," + z;
    const piezasGeo = this.piezas.filter((p) => p.marco && p.caja);
    for (const p of piezasGeo) {
      const c = p.caja;
      const i0 = Math.floor(c.mn[0] / celda), i1 = Math.floor(c.mx[0] / celda), j0 = Math.floor(c.mn[1] / celda), j1 = Math.floor(c.mx[1] / celda), k0 = Math.floor(c.mn[2] / celda), k1 = Math.floor(c.mx[2] / celda);
      if ((i1 - i0 + 1) * (j1 - j0 + 1) * (k1 - k0 + 1) > 20000) continue; // piezas gigantes (losas, terreno): se omiten del índice
      for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) for (let q = k0; q <= k1; q++) { const kk = clave(i, j, q); let l = grilla.get(kk); if (!l) grilla.set(kk, (l = [])); l.push(p); }
    }
    for (const b of this.bulones) {
      const toca = new Map(); // conjunto → piezas atravesadas
      for (const u of b.unidades) {
        if (!u.eje || !u.medio) continue;
        const p0 = u.c.map((v, i) => v - u.eje[i] * u.medio), p1 = u.c.map((v, i) => v + u.eje[i] * u.medio);
        const cand = new Set();
        const mn = [0, 1, 2].map((i) => Math.min(p0[i], p1[i])), mx = [0, 1, 2].map((i) => Math.max(p0[i], p1[i]));
        const nCeldas = [0, 1, 2].reduce((s, i) => s * (Math.floor(mx[i] / celda) - Math.floor(mn[i] / celda) + 1), 1);
        if (!(nCeldas <= 20000)) { this.aviso(`bulón #${b.id} de tamaño absurdo (${nCeldas} celdas de 1 m): no se buscan las piezas que une`); continue; }
        for (let i = Math.floor(mn[0] / celda); i <= Math.floor(mx[0] / celda); i++) for (let j = Math.floor(mn[1] / celda); j <= Math.floor(mx[1] / celda); j++) for (let q = Math.floor(mn[2] / celda); q <= Math.floor(mx[2] / celda); q++) for (const p of grilla.get(clave(i, j, q)) || []) cand.add(p);
        const P0 = p0.map((v) => v / k), P1 = p1.map((v) => v / k);
        for (const p of cand) {
          if (!p.marco.inv) p.marco.inv = inversa(p.marco.W) || IDENT;
          const f = segmentoCortaCaja(p.marco.inv, p.marco.mn, p.marco.mx, P0, P1, 0.5 / k);
          if (f > 0.02) { const cj = p.conjunto ?? -p.id; let s = toca.get(cj); if (!s) toca.set(cj, (s = new Set())); s.add(p.id); }
        }
      }
      b.une = [...toca.entries()].map(([cj, s]) => ({ conjunto: cj > 0 ? cj : null, pieza: cj > 0 ? null : -cj, piezas: [...s] }));
    }
  }

  // ── consultas ──
  niveles() {
    const k = this.unidades().factor, out = [];
    for (const id of this.ids("IFCBUILDINGSTOREY")) { const a = this.a(id); const z = aplicar(this.ubicacion(this.ref(a[5])), [0, 0, 0])[2]; out.push({ id, nombre: a[2] ?? a[7] ?? null, elevacion: a[9] != null ? +a[9] * k : null, z: z * k }); }
    return out.sort((x, y) => (x.elevacion ?? x.z) - (y.elevacion ?? y.z));
  }
  grillas() {
    const k = this.unidades().factor, out = [];
    for (const id of this.ids("IFCGRID")) {
      const a = this.a(id), M = this.ubicacion(this.ref(a[5]));
      const g = { id, nombre: a[2] ?? null, z: aplicar(M, [0, 0, 0])[2] * k, ejes: [] };
      for (const [fam, lista] of [["U", a[7]], ["V", a[8]], ["W", a[9]]]) for (const r of lista || []) {
        const ga = this.a(this.ref(r)); if (!ga) continue;
        const pts = []; this.curva(this.ref(ga[1]), pts);
        if (pts.length < 2) continue;
        const p0 = aplicar(M, pts[0]).map((v) => v * k), p1 = aplicar(M, pts[pts.length - 1]).map((v) => v * k);
        const d = unit([p1[0] - p0[0], p1[1] - p0[1], 0]);
        let donde = null;
        if (Math.abs(d[0]) < 1e-3) donde = { eje: "x", valor: (p0[0] + p1[0]) / 2 };
        else if (Math.abs(d[1]) < 1e-3) donde = { eje: "y", valor: (p0[1] + p1[1]) / 2 };
        g.ejes.push({ familia: fam, rotulo: String(ga[0] ?? ""), desde: p0, hasta: p1, ...(donde ? { constante: donde } : {}) });
      }
      out.push(g);
    }
    return out;
  }
}

// ───────────────────────────── 5. Disposición de un grupo de bulones ─────────────────────────────
// Proyecta los centros de los bulones sobre el plano normal a su eje y los agrupa en columnas (u) y filas (v).
// Si el eje es horizontal, v es la vertical (z) y u la horizontal dentro del plano: las filas salen como cotas z.
// Gramil = separación entre columnas; paso = separación entre filas. Tolerancia para juntar: 3 mm.
export function agruparValores(vals, tol = 3) {
  const s = vals.slice().sort((a, b) => a - b), g = [];
  for (const v of s) { const u = g[g.length - 1]; if (u && v - u.max <= tol) { u.vs.push(v); u.max = v; } else g.push({ vs: [v], max: v }); }
  return g.map((x) => x.vs.reduce((p, q) => p + q, 0) / x.vs.length);
}
export function disposicionBulones(b, tol = 3) {
  if (!b.unidades || !b.unidades.length) return null;
  const a = b.eje || [0, 0, 1], Z = [0, 0, 1], X = [1, 0, 0];
  let u, v;
  if (Math.abs(a[2]) < 0.9) { v = unit(Z.map((z, i) => z - a[2] * a[i])); u = unit(cruz(v, a)); }
  else { u = unit(X.map((x, i) => x - a[0] * a[i])); v = unit(cruz(a, u)); }
  const derecho = (d) => { const k = d.reduce((bi, x, i) => (Math.abs(x) > Math.abs(d[bi]) ? i : bi), 0); return d[k] < 0 ? d.map((x) => -x) : d; };
  u = derecho(u); v = derecho(v);
  const eti = (d) => { for (const [n, w] of [["x", [1, 0, 0]], ["y", [0, 1, 0]], ["z", [0, 0, 1]]]) if (Math.abs(punto(d, w)) > 0.999) return n; return null; };
  const cs = agruparValores(b.unidades.map((q) => punto(q.c, u)), tol);
  const fs = agruparValores(b.unidades.map((q) => punto(q.c, v)), tol).reverse(); // filas de arriba hacia abajo
  const sep = (l) => l.slice(1).map((x, i) => Math.abs(x - l[i]));
  return { eje: a, u, v, ejeU: eti(u), ejeV: eti(v), columnas: cs, filas: fs, sepColumnas: sep(cs), sepFilas: sep(fs) };
}

export function abrirModelo(ruta, opciones = {}) {
  const t0 = Date.now();
  const step = leerStep(ruta);
  const m = new ModeloIFC(step, opciones);
  m.tiempoLectura = Date.now() - t0;
  m.ruta = ruta;
  return m;
}
export function modeloDesdeTexto(texto, tamBloque) {
  const m = new ModeloIFC(leerStepTexto(texto, tamBloque));
  m.ruta = "(texto)";
  return m;
}
