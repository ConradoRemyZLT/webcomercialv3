// ifc.mjs — lee un modelo IFC de estructura (Tekla u otro programa) sin programa de BIM y saca perfiles, chapas,
// bulones, conjuntos y niveles. Sin dependencias: solo Node. El lector está en ifc_lector.mjs. Ayuda: ifc/LEEME.md.
//
//   node ifc.mjs resumen   <modelo.ifc>                        esquema, programa, unidades, entidades, caja, niveles, ejes, conteos
//   node ifc.mjs perfiles  <modelo.ifc>                        perfiles usados (cantidad y largo total) y perfiles armados con chapas
//   node ifc.mjs conjuntos <modelo.ifc> [--todos]              conjuntos por marca (o cada uno con su posición)
//   node ifc.mjs conjunto  <modelo.ifc> <marca|#id> [--n 2]    piezas de un conjunto y los bulones que lo unen a otros
//   node ifc.mjs chapas    <modelo.ifc> [--todos]              chapas agrupadas por espesor × ancho × largo y material
//   node ifc.mjs bulones   <modelo.ifc> [--cerca x,y,z] [--radio 500] [--diametro 25.4] [--grupo #id] [--todos]
//   node ifc.mjs buscar    <modelo.ifc> <texto>                piezas y conjuntos cuya marca, nombre o perfil contenga el texto
//   node ifc.mjs seccion   <modelo.ifc> --eje x|y|z --en <valor> [--tolerancia 0] [--piezas]
//   node ifc.mjs propiedades <modelo.ifc> <marca|#id>          todas las propiedades y cantidades de una entidad
//
// Opciones para todos: --json (todo el resultado como JSON), --csv (la tabla principal, separada por «;»), --m (largos y
// coordenadas en metros; espesores, anchos de chapa, secciones y bulones siguen en mm), --limite n (filas; 0 = todas),
// --tiempos (tiempo y memoria a stderr). Las rutas con acentos y espacios van entre comillas.
// No muestra precios ni costos: si el archivo trae propiedades así, se omiten y se avisa al final.
import { existsSync, statSync } from "node:fs";
import { resolve } from "node:path";
import { totalmem } from "node:os";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { abrirModelo, punto, disposicionBulones as disposicion } from "./ifc_lector.mjs";

const AYUDA = `ifc.mjs — leer un modelo IFC de estructura sin programa de BIM

uso: node ifc.mjs <comando> <modelo.ifc> [argumentos] [opciones]

comandos:
  resumen                 esquema IFC, programa de origen, unidades, entidades por tipo, caja envolvente,
                          niveles y ejes, cuántos conjuntos, piezas, chapas y bulones
  perfiles                perfiles usados: tipo, medidas, piezas y largo total; y perfiles armados
                          (alma y alas de chapa soldadas) reconocidos en cada conjunto
  conjuntos [--todos]     conjuntos por marca (cantidad, piezas, largo); con --todos, cada uno con su posición
  conjunto <marca|#id>    piezas del conjunto (perfil o chapa, material, posición, orientación) y bulones que
                          lo unen a otros. Si la marca se repite: --n k elige la k-ésima (por defecto la 1)
  chapas [--todos]        chapas agrupadas por espesor × ancho × largo y material, con marcas
  bulones                 bulones por medida y por unión (qué conjuntos une cada grupo)
     --cerca x,y,z        solo los grupos con algún bulón a menos de --radio (500 mm) del punto, con filas,
     --radio r            columnas, gramil y paso calculados
     --diametro d         solo ese diámetro (mm, o en pulgadas: 1", 7/8")
     --grupo #id          detalle de un grupo
     --todos              todas las uniones (por defecto, las 40 con más bulones)
  buscar <texto>          piezas y conjuntos cuya marca, nombre o perfil contenga el texto
  seccion --eje x|y|z --en <valor> [--tolerancia t] [--piezas]
                          piezas cortadas por el plano eje = valor (para el despiece de un pórtico o un eje)
  propiedades <marca|#id> todas las propiedades y cantidades de una entidad (sin precios)

opciones: --json  --csv  --m (metros)  --limite n  --tiempos  --help

ejemplos:
  node ifc.mjs resumen "C:\\...\\702-MERCADO LIBRE-r00.ifc"
  node ifc.mjs bulones modelo.ifc --cerca 0,12000,6200 --radio 400
  node ifc.mjs seccion modelo.ifc --eje y --en 12000 --tolerancia 300`;

// ───────── argumentos ─────────
const argv = process.argv.slice(2);
const opc = {}, pos = [];
const CON_VALOR = new Set(["--cerca", "--radio", "--diametro", "--grupo", "--eje", "--en", "--tolerancia", "--limite", "--n"]);
for (let i = 0; i < argv.length; i++) {
  const x = argv[i];
  if (x.startsWith("--")) { if (CON_VALOR.has(x)) { opc[x.slice(2)] = argv[++i]; } else opc[x.slice(2)] = true; }
  else pos.push(x);
}
if (opc.help || opc.ayuda || !pos.length) { console.log(AYUDA); process.exit(pos.length || opc.help ? 0 : 1); }
// el modelo es el argumento que termina en .ifc, esté donde esté (ifc.mjs buscar modelo.ifc PL = ifc.mjs buscar PL modelo.ifc)
let comando, archivo, resto;
{
  const k = pos.findIndex((x) => /\.ifc$/i.test(x));
  if (k === 0) { archivo = pos[0]; comando = pos[1]; resto = pos.slice(2); }
  else if (k > 0) { comando = pos[0]; archivo = pos[k]; resto = pos.filter((_, i) => i > 0 && i !== k); }
  else { [comando, archivo, ...resto] = pos; }
}
const COMANDOS = ["resumen", "perfiles", "conjuntos", "conjunto", "chapas", "bulones", "buscar", "seccion", "sección", "propiedades"];
if (!COMANDOS.includes(comando)) falla(`No conozco el comando «${comando}». Los comandos son: ${COMANDOS.filter((c) => c !== "sección").join(", ")}. Ver --help.`);
if (!archivo) falla(`Falta el modelo: node ifc.mjs ${comando} <modelo.ifc>`);
const ruta = resolve(archivo);
if (!existsSync(ruta)) falla("No encuentro el archivo: " + ruta + "\n(si la ruta tiene espacios o acentos, ponela entre comillas)");
if (statSync(ruta).isDirectory()) falla("Eso es una carpeta, no un .ifc: " + ruta);
function falla(t) { console.error(t); process.exit(1); }
// Archivos grandes: el análisis usa unas 7 veces el tamaño del archivo. Node trae 4 GB de memoria por defecto; si el
// archivo pasa de 200 MB se vuelve a lanzar con más memoria (hasta el 70 % de la RAM).
if (statSync(ruta).size > 200 * 1048576 && !process.env.ZLT_IFC_MEMORIA) {
  const mb = Math.min(Math.round(totalmem() / 1048576 * 0.7), Math.max(4096, Math.round(statSync(ruta).size / 1048576 * 10)));
  const r = spawnSync(process.execPath, [`--max-old-space-size=${mb}`, fileURLToPath(import.meta.url), ...argv], { stdio: "inherit", env: { ...process.env, ZLT_IFC_MEMORIA: String(mb) } });
  process.exit(r.status ?? 1);
}

// ───────── formato ─────────
const enM = !!opc.m;
const fmt = (v, dec = 1) => {
  if (v == null || typeof v !== "number" || !isFinite(v)) return "–";
  let s = v.toFixed(dec);
  if (s.includes(".")) s = s.replace(/0+$/, "").replace(/\.$/, "");
  if (s === "-0") s = "0";
  return s.replace(".", ",");
};
const L = (v) => (enM ? fmt(v / 1000, 3) : fmt(v, 0));        // largos y coordenadas
const D = (v) => fmt(v, 2);                                  // espesores, secciones, bulones (mm)
const A = (v) => fmt(v, 0);                                  // ancho y largo de chapas (mm)
const UL = enM ? "m" : "mm";
const PT = (p) => (p ? p.map(L).join("; ") : "–");
const COLADOR = new Intl.Collator("es", { numeric: true, sensitivity: "base" }); // uno solo: localeCompare con opciones arma uno por llamada (lentísimo)
const natural = (a, b) => COLADOR.compare(String(a ?? ""), String(b ?? ""));
function pulgadas(mm) {
  if (!mm) return "";
  const x = mm / 25.4, n16 = Math.round(x * 16);
  if (Math.abs(x * 16 - n16) > 0.06 || n16 === 0) return "";
  const ent = Math.floor(n16 / 16); let r = n16 % 16, d = 16;
  while (r && r % 2 === 0) { r /= 2; d /= 2; }
  return (ent ? ent + (r ? " " : "") : "") + (r ? `${r}/${d}` : "") + '"';
}
const BUL = (d, l) => `Ø${D(d)}${pulgadas(d) ? " (" + pulgadas(d) + ")" : ""} × ${D(l)}`;
const DIR = (d) => {
  if (!d) return "–";
  for (const [n, v] of [["x", [1, 0, 0]], ["y", [0, 1, 0]], ["z", [0, 0, 1]]]) { const c = punto(d, v); if (Math.abs(c) > 0.999) return (c < 0 ? "-" : "+") + n; }
  return "(" + d.map((v) => fmt(v, 2)).join("; ") + ")";
};
const corta = (s, n = 60) => { s = String(s ?? ""); return s.length > n ? s.slice(0, n - 1) + "…" : s; };
const limite = opc.limite != null ? +opc.limite : 40;

// salida: bloques de texto y tablas; --csv imprime la tabla principal; --json, datos
const salida = { comando, bloques: [], datos: {}, avisos: [] };
const texto = (t) => salida.bloques.push({ t: "texto", v: t });
const tabla = (columnas, filas, { principal = false, todas = false, max = null } = {}) => salida.bloques.push({ t: "tabla", columnas, filas, principal, todas, max });
const aviso = (t) => salida.avisos.push(t);

function imprimirTabla(columnas, filas, todas, max) {
  const lim = opc.limite != null ? limite : max ?? limite;
  const n = todas || lim === 0 ? filas.length : Math.min(lim, filas.length);
  const fs = filas.slice(0, n).map((f) => f.map((c) => corta(c, 70)));
  const anchos = columnas.map((c, i) => Math.max(c.length, ...fs.map((f) => String(f[i] ?? "").length)));
  const num = columnas.map((_, i) => fs.length && fs.every((f) => /^[-–+]?[\d,.; ]*$/.test(String(f[i] ?? ""))));
  const lin = (f) => f.map((c, i) => (num[i] ? String(c ?? "").padStart(anchos[i]) : String(c ?? "").padEnd(anchos[i]))).join("  ").trimEnd();
  console.log(lin(columnas));
  console.log(anchos.map((a) => "─".repeat(a)).join("  "));
  for (const f of fs) console.log(lin(f));
  if (n < filas.length) console.log(`… y ${filas.length - n} filas más (--todos o --limite 0 para verlas)`);
}
function csv(columnas, filas) {
  const q = (c) => {
    c = String(c ?? "");
    if (/^[=+\-@\t\r]/.test(c) && isNaN(+c.replace(",", "."))) c = "'" + c; // texto que Excel tomaría como fórmula (los números negativos no)
    return /[;"\n]/.test(c) ? '"' + c.replace(/"/g, '""') + '"' : c; };
  console.log(columnas.map(q).join(";"));
  for (const f of filas) console.log(f.map(q).join(";"));
}

// ───────── modelo ─────────
const t0 = Date.now();
let m;
try { m = abrirModelo(ruta); m.analizar(); }
catch (e) { falla("No se pudo leer el modelo: " + e.message); }
const marcaDe = (id) => { const x = m.porId.get(id); return x ? x.marca ?? x.nombre ?? "#" + id : "#" + id; };
const conjuntoDe = (pz) => (pz.conjunto ? m.porId.get(pz.conjunto) : null);
const etiquetaUne = (b) => {
  const ns = b.une.map((u) => (u.conjunto ? marcaDe(u.conjunto) : (m.porId.get(u.pieza)?.marca ?? m.porId.get(u.pieza)?.perfil ?? "#" + u.pieza)));
  if (!ns.length) return "(no atraviesa ninguna pieza)";
  const cuenta = new Map(); for (const x of ns) cuenta.set(x, (cuenta.get(x) || 0) + 1);
  return [...cuenta].sort((a, b) => natural(a[0], b[0])).map(([x, n]) => (n > 1 ? `${x} ×${n}` : x)).join(" ↔ ");
};
const hayBulones = m.bulones.length > 0, hayConjuntos = m.conjuntos.length > 0;
const NO_BULONES = "El modelo no trae bulones como entidades (no hay IFCMECHANICALFASTENER). Puede que se hayan exportado sin la opción de bulones, o que el programa los dibuje como sólidos sueltos.";
const NO_CONJUNTOS = "El modelo no trae conjuntos (no hay IFCELEMENTASSEMBLY): las piezas están sueltas. Tekla los exporta con la opción «Assemblies».";
const perfilDe = (pz) => pz.perfil ?? (pz.seccion ? pz.seccion.tipo : null) ?? "(sin perfil)";
const textoArmado = (a) => `alma ${D(a.alma.ancho)} × ${D(a.alma.espesor)}${a.alma.variable ? " (variable)" : ""} + alas ${a.alas.map((f) => D(f.ancho) + " × " + D(f.espesor)).join(" / ")}`;
const largoPieza = (pz) => pz.largoPropiedad ?? pz.largo ?? null;

// ───────── comandos ─────────
const comandos = {
  resumen() {
    const c = m.cabecera(), u = m.unidades();
    const cuenta = [...m.porTipo].map(([t, l]) => [t, l.length]).sort((a, b) => b[1] - a[1]);
    let caja = null;
    for (const p of m.piezas) if (p.caja) caja = caja ? { mn: caja.mn.map((v, i) => Math.min(v, p.caja.mn[i])), mx: caja.mx.map((v, i) => Math.max(v, p.caja.mx[i])) } : { mn: [...p.caja.mn], mx: [...p.caja.mx] };
    const niveles = m.niveles(), grillas = m.grillas();
    const ejes = new Map();
    for (const g of grillas) for (const e of g.ejes) { const k = e.rotulo + "|" + (e.constante ? e.constante.eje + Math.round(e.constante.valor) : ""); if (!ejes.has(k)) ejes.set(k, e); }
    const chapas = m.piezas.filter((p) => p.chapa).length;
    const perfiles = new Set(m.piezas.filter((p) => !p.chapa).map(perfilDe)).size;
    const nBul = m.bulones.reduce((s, b) => s + b.cant, 0);
    const piezasPorTipo = {}; for (const p of m.piezas) piezasPorTipo[p.tipo] = (piezasPorTipo[p.tipo] || 0) + 1;
    salida.datos = { archivo: ruta, bytes: m.step.bytes, esquema: c.esquema, programa: c.programa, aplicaciones: c.aplicaciones, preprocesador: c.preprocesador, vista: c.vista, opcionesExportacion: c.opciones, fecha: c.fecha, unidades: u,
      entidades: m.E.size, porTipo: Object.fromEntries(cuenta), caja, niveles, grillas: grillas.map((g) => ({ nombre: g.nombre, z: g.z, ejes: g.ejes.length })), ejes: [...ejes.values()],
      conteos: { conjuntos: m.conjuntos.length, conjuntosPrincipales: m.conjuntosPrincipales.length, piezas: m.piezas.length, piezasPorTipo, chapas, perfilesDistintos: perfiles, gruposDeBulones: m.bulones.length, bulones: nBul, soldaduras: m.soldaduras, aberturas: (m.ids("IFCOPENINGELEMENT").length + m.ids("IFCOPENINGSTANDARDCASE").length) } };
    texto(`Archivo:     ${ruta} (${fmt(m.step.bytes / 1048576, 1)} MB, ${m.E.size} entidades)`);
    texto(`Esquema:     ${c.esquema}${c.vista ? "   ·   " + c.vista : ""}`);
    texto(`Programa:    ${c.programa || "(no lo dice)"}${c.aplicaciones.length ? "   ·   aplicación: " + c.aplicaciones.join(", ") : ""}${c.fecha ? "   ·   exportado " + c.fecha : ""}`);
    if (c.opciones.length) texto(`Opciones de exportación: ${c.opciones.join(" ")}`);
    texto(`Unidades:    largo en ${u.largo} (la herramienta muestra todo en ${UL}); ángulos en ${u.anguloNombre}${u.masa ? "; masa en " + u.masa : ""}`);
    texto(caja ? `Caja envolvente (${UL}): x ${L(caja.mn[0])} … ${L(caja.mx[0])}   y ${L(caja.mn[1])} … ${L(caja.mx[1])}   z ${L(caja.mn[2])} … ${L(caja.mx[2])}   (${L(caja.mx[0] - caja.mn[0])} × ${L(caja.mx[1] - caja.mn[1])} × ${L(caja.mx[2] - caja.mn[2])})` : "Caja envolvente: el modelo no trae geometría que se pueda medir.");
    texto("");
    texto(`Conjuntos:   ${hayConjuntos ? `${m.conjuntosPrincipales.length} principales${m.conjuntos.length > m.conjuntosPrincipales.length ? ` (+${m.conjuntos.length - m.conjuntosPrincipales.length} subconjuntos)` : ""}, ${new Set(m.conjuntosPrincipales.map((x) => x.marca)).size} marcas distintas` : "no trae (sin IFCELEMENTASSEMBLY)"}`);
    texto(`Piezas:      ${m.piezas.length} (${Object.entries(piezasPorTipo).sort((a, b) => b[1] - a[1]).map(([t, n]) => `${n} ${t.replace(/^IFC/, "")}`).join(", ")})`);
    texto(`Chapas:      ${chapas}   ·   perfiles distintos (sin chapas): ${perfiles}`);
    texto(`Bulones:     ${hayBulones ? `${nBul} en ${m.bulones.length} grupos` : "no trae (sin IFCMECHANICALFASTENER)"}   ·   soldaduras: ${m.soldaduras || "no trae"}   ·   aberturas (agujeros, recortes): ${salida.datos.conteos.aberturas}`);
    texto("");
    if (niveles.length) { texto(`Niveles (IFCBUILDINGSTOREY):`); tabla(["nivel", `elevación (${UL})`, `z de su ubicación (${UL})`], niveles.map((n) => [n.nombre, L(n.elevacion), L(n.z)])); }
    else texto("Niveles: el modelo no trae pisos (IFCBUILDINGSTOREY) con nombre útil.");
    if (grillas.length) {
      texto(`Grillas de ejes (IFCGRID): ${grillas.length} — ${grillas.map((g) => `«${g.nombre}» a z = ${L(g.z)}`).join(", ")}`);
      texto(`Ejes (${ejes.size} distintos; posición en el sistema del modelo):`);
      const fe = [...ejes.values()].sort((a, b) => natural(a.familia + (a.constante?.eje || ""), b.familia + (b.constante?.eje || "")) || (a.constante?.valor ?? 0) - (b.constante?.valor ?? 0));
      tabla(["eje", "familia", "posición"], fe.map((e) => [e.rotulo, e.familia, e.constante ? `${e.constante.eje} = ${L(e.constante.valor)}` : `de (${PT(e.desde)}) a (${PT(e.hasta)})`]), { todas: true });
    } else texto("Ejes: el modelo no trae grillas (IFCGRID). Para orientarse, buscar dos piezas conocidas (ver LEEME: origen y sentido de los ejes).");
    texto("");
    texto(`Entidades por tipo${opc.todos ? "" : " (las 25 más numerosas; --todos para todas)"}:`);
    tabla(["tipo", "cantidad"], cuenta.map(([t, n]) => [t, String(n)]), { principal: true, todas: !!opc.todos, max: 25 });
    if (!hayBulones) aviso(NO_BULONES);
    if (!hayConjuntos) aviso(NO_CONJUNTOS);
  },

  perfiles() {
    const g = new Map();
    for (const p of m.piezas) {
      if (p.chapa) continue;
      const k = perfilDe(p);
      let x = g.get(k); if (!x) g.set(k, (x = { perfil: k, tipo: p.seccion?.tipo ?? null, medidas: p.seccion?.medidas ?? null, piezas: 0, largo: 0, largoMax: 0, peso: 0, conPeso: 0, materiales: new Set(), marcas: new Set(), tiposIfc: new Set() }));
      x.piezas++; const l = largoPieza(p) || 0; x.largo += l; x.largoMax = Math.max(x.largoMax, l);
      if (typeof p.peso === "number") { x.peso += p.peso; x.conPeso++; }
      if (p.material) x.materiales.add(p.material); if (p.marca) x.marcas.add(p.marca); x.tiposIfc.add(p.tipo.replace(/^IFC/, ""));
    }
    const filas = [...g.values()].sort((a, b) => b.largo - a.largo);
    const med = (x) => x.medidas ? Object.entries(x.medidas).map(([k, v]) => `${k} ${D(v)}`).join(", ") : "–";
    const hayPeso = filas.some((x) => x.conPeso);
    texto(`Perfiles (piezas que no son chapa): ${filas.length} distintos, ${filas.reduce((s, x) => s + x.piezas, 0)} piezas. Largo = largo de extrusión${m.piezas.some((p) => p.largoPropiedad) ? " (o la cantidad «Length» del modelo cuando la trae)" : ""}.`);
    const col = ["perfil", "sección IFC", "medidas (mm)", "piezas", `largo total (${UL})`, `largo máx (${UL})`, ...(hayPeso ? ["peso (kg)"] : []), "material", "entidad"];
    tabla(col, filas.map((x) => [x.perfil, x.tipo ?? "–", med(x), String(x.piezas), L(x.largo), L(x.largoMax), ...(hayPeso ? [x.conPeso ? fmt(x.peso, 0) : "–"] : []), [...x.materiales].join(", "), [...x.tiposIfc].join(", ")]), { principal: true });
    // armados
    const ga = new Map();
    for (const c of m.conjuntosPrincipales) {
      if (!c.armado) continue;
      const k = textoArmado(c.armado);
      let x = ga.get(k); if (!x) ga.set(k, (x = { seccion: k, armado: c.armado, conjuntos: 0, largo: 0, marcas: new Set(), nombres: new Set() }));
      x.conjuntos++; x.largo += c.largo ?? c.armado.largo; x.marcas.add(c.marca); if (c.nombre) x.nombres.add(c.nombre);
    }
    const fa = [...ga.values()].sort((a, b) => b.conjuntos - a.conjuntos);
    texto("");
    if (fa.length) {
      texto(`Perfiles armados (alma y alas de chapa en un mismo conjunto): ${fa.length} secciones, ${fa.reduce((s, x) => s + x.conjuntos, 0)} conjuntos. Alto = alma + 2 alas. Largo = largo de cada conjunto.`);
      tabla(["sección (mm)", "alto (mm)", "conjuntos", `largo total (${UL})`, "marcas"], fa.map((x) => [x.seccion, D(x.armado.alto), String(x.conjuntos), L(x.largo), [...x.marcas].sort(natural).join(" ")]), { todas: true });
    } else texto(hayConjuntos ? "Perfiles armados: no se reconoció ninguno (alma + 2 alas de chapa paralelas dentro de un conjunto)." : "Perfiles armados: hacen falta conjuntos para reconocerlos y el modelo no los trae.");
    const nCh = m.piezas.filter((p) => p.chapa).length;
    if (nCh) texto(`\n${nCh} piezas son chapas (perfil PL… o IFCPLATE): ver «chapas».`);
    salida.datos = { perfiles: filas.map((x) => ({ ...x, materiales: [...x.materiales], marcas: [...x.marcas], tiposIfc: [...x.tiposIfc] })), armados: fa.map((x) => ({ seccion: x.seccion, alma: x.armado.alma, alas: x.armado.alas, alto: x.armado.alto, conjuntos: x.conjuntos, largoTotal: x.largo, marcas: [...x.marcas].sort(natural), nombres: [...x.nombres] })) };
  },

  conjuntos() {
    if (!hayConjuntos) { aviso(NO_CONJUNTOS); return; }
    const cs = m.conjuntosPrincipales;
    const principalTxt = (c) => { if (c.armado) return "armado " + textoArmado(c.armado); const p = m.porId.get(c.principal); return p ? perfilDe(p) : "–"; };
    if (opc.todos) {
      const filas = cs.slice().sort((a, b) => natural(a.marca, b.marca) || a.caja?.mn[0] - b.caja?.mn[0]).map((c) => [c.marca ?? "–", c.nombre ?? "–", "#" + c.id, String(c.todasPiezas.length), String(c.todosBulones.reduce((s, b) => s + m.porId.get(b).cant, 0)), L(c.largo), PT(c.caja?.mn), PT(c.caja?.mx), c.posicionCodigo ?? ""]);
      texto(`${cs.length} conjuntos. Desde / hasta = caja envolvente (x; y; z en ${UL}).`);
      tabla(["marca", "nombre", "id", "piezas", "bulones", `largo (${UL})`, "desde", "hasta", ...(cs.some((c) => c.posicionCodigo) ? ["posición (modelo)"] : [])], filas, { principal: true });
      salida.datos = cs.map((c) => ({ id: c.id, marca: c.marca, nombre: c.nombre, piezas: c.todasPiezas.length, bulones: c.todosBulones.length, largo: c.largo, caja: c.caja, posicionCodigo: c.posicionCodigo, armado: c.armado && { alma: c.armado.alma, alas: c.armado.alas, alto: c.armado.alto } }));
      return;
    }
    const g = new Map();
    for (const c of cs) { const k = c.marca ?? "(sin marca)"; let x = g.get(k); if (!x) g.set(k, (x = [])); x.push(c); }
    const filas = [...g.entries()].sort((a, b) => natural(a[0], b[0])).map(([k, l]) => {
      const c = l[0], largos = l.map((x) => x.largo || 0);
      const lmin = Math.min(...largos), lmax = Math.max(...largos);
      return [k, c.nombre ?? "–", String(l.length), String(c.todasPiezas.length), String(c.todosBulones.reduce((s, b) => s + m.porId.get(b).cant, 0)), Math.abs(lmax - lmin) < 1 ? L(lmax) : `${L(lmin)}–${L(lmax)}`, principalTxt(c), PT(c.caja?.mn)];
    });
    texto(`${cs.length} conjuntos con ${g.size} marcas. Piezas y bulones: por conjunto. Posición: esquina mínima del primero (x; y; z en ${UL}); --todos para ver cada uno.`);
    tabla(["marca", "nombre", "cant.", "piezas", "bulones", `largo (${UL})`, "pieza principal / sección", "posición del 1.º"], filas, { principal: true });
    salida.datos = [...g.entries()].map(([k, l]) => ({ marca: k, nombre: l[0].nombre, cantidad: l.length, piezas: l[0].todasPiezas.length, largos: l.map((x) => x.largo), ids: l.map((x) => x.id), armado: l[0].armado && { alma: l[0].armado.alma, alas: l[0].armado.alas, alto: l[0].armado.alto } }));
  },

  conjunto() {
    if (!hayConjuntos) { aviso(NO_CONJUNTOS); return; }
    const q = resto[0];
    if (!q) falla("Falta la marca: node ifc.mjs conjunto <modelo.ifc> <marca|#id>");
    let lista;
    if (/^#\d+$/.test(q)) lista = m.conjuntos.filter((c) => c.id === +q.slice(1));
    else { lista = m.conjuntosPrincipales.filter((c) => String(c.marca).toLowerCase() === q.toLowerCase()); if (!lista.length) lista = m.conjuntos.filter((c) => String(c.marca).toLowerCase() === q.toLowerCase()); }
    if (!lista.length) {
      const pare = [...new Set(m.conjuntosPrincipales.map((c) => c.marca).filter((x) => String(x).toLowerCase().includes(q.toLowerCase())))].sort(natural).slice(0, 30);
      falla(`No hay ningún conjunto con marca «${q}».${pare.length ? " Parecidas: " + pare.join(", ") : " Probá «buscar»."}`);
    }
    lista.sort((a, b) => a.caja?.mn[0] - b.caja?.mn[0] || a.caja?.mn[1] - b.caja?.mn[1] || a.caja?.mn[2] - b.caja?.mn[2]);
    const n = Math.max(1, Math.min(lista.length, +(opc.n || 1)));
    const c = lista[n - 1];
    if (lista.length > 1) {
      texto(`Hay ${lista.length} conjuntos con marca ${c.marca}. Se muestra el ${n} (--n k para otro):`);
      tabla(["n", "id", "desde", "hasta", `largo (${UL})`], lista.map((x, i) => [String(i + 1), "#" + x.id, PT(x.caja?.mn), PT(x.caja?.mx), L(x.largo)]), { todas: lista.length <= 60 });
      texto("");
    }
    texto(`Conjunto ${c.marca ?? "(sin marca)"} · ${c.nombre ?? ""} · #${c.id}${c.posicionCodigo ? " · posición " + c.posicionCodigo : ""}`);
    texto(`  caja (${UL}): desde ${PT(c.caja?.mn)}  hasta ${PT(c.caja?.mx)}   ·   largo ${L(c.largo)}${typeof c.peso === "number" ? `   ·   peso ${fmt(c.peso, 1)} kg` : ""}`);
    if (c.armado) texto(`  perfil armado: ${textoArmado(c.armado)} → alto ${D(c.armado.alto)} mm; alma ${c.armado.alma.marca ?? ""} con largo ${L(c.armado.largo)}, eje ${DIR(c.armado.ejeAlma)}, alma normal a ${DIR(c.armado.normalAlma)}`);
    if (c.sub.length) texto(`  subconjuntos: ${c.sub.map((s) => marcaDe(s) + " #" + s).join(", ")}`);
    const ps = c.todasPiezas.map((id) => m.porId.get(id)).sort((a, b) => (b.id === c.principal) - (a.id === c.principal) || natural(a.marca, b.marca));
    const filas = ps.map((p) => [p.marca ?? "–", p.tipo.replace(/^IFC/, ""), p.nombre ?? "–", p.chapa ? `PL ${D(p.medidas.espesor)} × ${A(p.medidas.ancho)} × ${A(p.medidas.largo)}${p.variable ? " (variable)" : ""}` : `${perfilDe(p)} · L ${L(largoPieza(p))}`, p.material ?? "–", PT(p.origen), DIR(p.eje), p.id === c.principal ? "principal" : ""]);
    texto("");
    texto(`Piezas (${ps.length}). Chapa: espesor × ancho × largo en mm. Origen: punto de inserción de la pieza (x; y; z en ${UL}). Eje: dirección del largo.`);
    tabla(["marca", "entidad", "nombre", "perfil o chapa", "material", "origen", "eje", ""], filas, { principal: true, todas: true });
    // bulones propios y ajenos que tocan el conjunto
    const propios = new Set(c.todosBulones);
    const toca = m.bulones.filter((b) => propios.has(b.id) || b.une.some((u) => u.conjunto === c.id));
    texto("");
    if (!hayBulones) texto(NO_BULONES);
    else if (!toca.length) texto("Bulones: ninguno toca este conjunto.");
    else {
      texto(`Bulones que lo tocan: ${toca.reduce((s, b) => s + b.cant, 0)} en ${toca.length} grupos (los «propios» están exportados dentro del conjunto).`);
      tabla(["grupo", "cant.", "bulón (mm)", "calidad", "une", "propio", `centro (${UL})`], toca.map((b) => { const cc = b.caja ? b.caja.mn.map((v, i) => (v + b.caja.mx[i]) / 2) : null; return ["#" + b.id, String(b.cant), BUL(b.diametro, b.largo), b.calidad ?? "–", etiquetaUne(b), propios.has(b.id) ? "sí" : "", PT(cc)]; }), { todas: true });
    }
    salida.datos = { conjunto: { id: c.id, marca: c.marca, nombre: c.nombre, caja: c.caja, largo: c.largo, peso: c.peso, armado: c.armado, instancias: lista.map((x) => x.id) },
      piezas: ps.map((p) => ({ id: p.id, marca: p.marca, tipo: p.tipo, nombre: p.nombre, perfil: p.perfil, chapa: p.chapa, medidas: p.medidas, largo: largoPieza(p), material: p.material, origen: p.origen, eje: p.eje, caja: p.caja, principal: p.id === c.principal })),
      bulones: toca.map((b) => ({ id: b.id, cant: b.cant, diametro: b.diametro, largo: b.largo, calidad: b.calidad, une: etiquetaUne(b), propio: propios.has(b.id), posiciones: b.unidades.map((u) => u.c) })) };
  },

  chapas() {
    const ch = m.piezas.filter((p) => p.chapa && p.medidas);
    if (!ch.length) { texto("El modelo no trae chapas (ni IFCPLATE ni piezas con perfil PL…)."); return; }
    if (opc.todos) {
      const filas = ch.slice().sort((a, b) => a.medidas.espesor - b.medidas.espesor || a.medidas.ancho - b.medidas.ancho || a.medidas.largo - b.medidas.largo).map((p) => [D(p.medidas.espesor), A(p.medidas.ancho), A(p.medidas.largo), p.material ?? "–", p.marca ?? "–", conjuntoDe(p)?.marca ?? "–", p.perfil ?? "–", PT(p.origen), "#" + p.id]);
      tabla(["espesor", "ancho", "largo", "material", "marca", "conjunto", "nombre IFC", `origen (${UL})`, "id"], filas, { principal: true });
      salida.datos = ch.map((p) => ({ id: p.id, medidas: p.medidas, material: p.material, marca: p.marca, conjunto: conjuntoDe(p)?.marca ?? null, perfil: p.perfil, origen: p.origen, variable: !!p.variable }));
      return;
    }
    const g = new Map();
    for (const p of ch) {
      const e = Math.round(p.medidas.espesor * 10) / 10, w = Math.round(p.medidas.ancho), l = Math.round(p.medidas.largo);
      const k = `${e}|${w}|${l}|${p.material ?? ""}`;
      let x = g.get(k); if (!x) g.set(k, (x = { espesor: e, ancho: w, largo: l, material: p.material ?? null, cant: 0, marcas: new Set(), conjuntos: new Set(), variable: false, peso: 0 }));
      x.cant++; if (p.marca) x.marcas.add(p.marca); const cj = conjuntoDe(p); if (cj?.marca) x.conjuntos.add(cj.marca); if (p.variable) x.variable = true; if (typeof p.peso === "number") x.peso += p.peso;
    }
    const filas = [...g.values()].sort((a, b) => a.espesor - b.espesor || a.ancho - b.ancho || a.largo - b.largo);
    texto(`${ch.length} chapas en ${filas.length} medidas. Medidas en mm (espesor × ancho × largo de la caja de la chapa; «variable» = contorno no rectangular, por ejemplo un alma acartelada: el ancho es el máximo).`);
    tabla(["espesor", "ancho", "largo", "material", "cant.", "marcas de pieza", "en conjuntos", ""], filas.map((x) => [D(x.espesor), A(x.ancho), A(x.largo), x.material ?? "–", String(x.cant), [...x.marcas].sort(natural).join(" "), [...x.conjuntos].sort(natural).join(" "), x.variable ? "variable" : ""]), { principal: true });
    const porE = new Map(); for (const x of filas) porE.set(x.espesor, (porE.get(x.espesor) || 0) + x.cant);
    texto(`\nPor espesor: ${[...porE].map(([e, n]) => `${D(e)} mm: ${n}`).join(" · ")}`);
    salida.datos = filas.map((x) => ({ ...x, marcas: [...x.marcas].sort(natural), conjuntos: [...x.conjuntos].sort(natural) }));
  },

  bulones() {
    if (!hayBulones) { aviso(NO_BULONES); salida.datos = { bulones: [] }; return; }
    let bs = m.bulones;
    if (opc.diametro) {
      const s = String(opc.diametro).replace(/["”]/g, "").trim();
      let d = /^(\d+)\s+(\d+)\/(\d+)$/.exec(s) ? (+RegExp.$1 + RegExp.$2 / RegExp.$3) * 25.4 : /^(\d+)\/(\d+)$/.exec(s) ? (RegExp.$1 / RegExp.$2) * 25.4 : +s.replace(",", ".");
      if (/"|”/.test(String(opc.diametro)) && /^\d+([.,]\d+)?$/.test(s)) d = +s.replace(",", ".") * 25.4;
      if (!isFinite(d)) falla("--diametro: no entiendo «" + opc.diametro + "» (ejemplos: 25.4, 1\", 7/8)");
      bs = bs.filter((b) => Math.abs((b.diametro || 0) - d) < 0.5);
      texto(`Solo diámetro ${D(d)} mm: ${bs.length} grupos.`);
    }
    if (opc.grupo) bs = bs.filter((b) => "#" + b.id === opc.grupo || String(b.id) === String(opc.grupo).replace("#", ""));
    if (opc.cerca) {
      const p = String(opc.cerca).split(/[,;]/).map((x) => +x.trim());
      if (p.length !== 3 || p.some((x) => !isFinite(x))) falla("--cerca va con tres números separados por coma: --cerca x,y,z (en mm; con --m, en m)");
      const P = enM ? p.map((x) => x * 1000) : p;
      const r = opc.radio != null ? +opc.radio * (enM ? 1000 : 1) : 500;
      bs = bs.filter((b) => b.unidades.some((u) => Math.hypot(u.c[0] - P[0], u.c[1] - P[1], u.c[2] - P[2]) <= r));
      texto(`Grupos con algún bulón a menos de ${L(r)} ${UL} de (${PT(P)}): ${bs.length}`);
    }
    if (opc.cerca || opc.grupo) { detalleGrupos(bs); return; }
    // resumen por medida
    const med = new Map();
    for (const b of bs) { const k = `${fmt(b.diametro, 2)}|${fmt(b.largo, 2)}|${b.calidad ?? ""}`; let x = med.get(k); if (!x) med.set(k, (x = { diametro: b.diametro, largo: b.largo, calidad: b.calidad, bulones: 0, grupos: 0 })); x.bulones += b.cant; x.grupos++; }
    const fm = [...med.values()].sort((a, b) => a.diametro - b.diametro || a.largo - b.largo);
    texto(`${bs.reduce((s, b) => s + b.cant, 0)} bulones en ${bs.length} grupos. Por medida (diámetro × largo en mm, como los trae el modelo):`);
    tabla(["bulón", "calidad", "bulones", "grupos"], fm.map((x) => [BUL(x.diametro, x.largo), x.calidad ?? "–", String(x.bulones), String(x.grupos)]), { todas: true });
    // por unión
    const un = new Map();
    for (const b of bs) { const k = etiquetaUne(b) + "|" + BUL(b.diametro, b.largo); let x = un.get(k); if (!x) un.set(k, (x = { une: etiquetaUne(b), bulon: BUL(b.diametro, b.largo), calidad: b.calidad, grupos: 0, bulones: 0, porGrupo: new Set(), ids: [] })); x.grupos++; x.bulones += b.cant; x.porGrupo.add(b.cant); x.ids.push(b.id); }
    const fu = [...un.values()].sort((a, b) => b.bulones - a.bulones || natural(a.une, b.une));
    texto("");
    texto(`Por unión (conjuntos que atraviesa cada grupo, deducido por cercanía: el eje del bulón corta la chapa o el perfil): ${fu.length} combinaciones.`);
    tabla(["une", "bulón", "grupos", "bulones", "por grupo", "ej. grupo"], fu.map((x) => [x.une, x.bulon, String(x.grupos), String(x.bulones), [...x.porGrupo].sort((a, b) => a - b).join(", "), "#" + x.ids[0]]), { principal: true, todas: !!opc.todos });
    const sueltos = bs.filter((b) => b.une.length < 2);
    if (sueltos.length) texto(`\n${sueltos.length} grupos no atraviesan dos conjuntos distintos (bulones de taller dentro de un mismo conjunto, o piezas que el modelo no trae).`);
    texto(`Para ver una unión: bulones <modelo> --grupo #id   o   --cerca x,y,z --radio r`);
    salida.datos = { porMedida: fm, porUnion: fu.map((x) => ({ ...x, porGrupo: [...x.porGrupo] })), grupos: bs.map(grupoJSON) };
  },

  buscar() {
    const q = resto.join(" ").trim().toLowerCase();
    if (!q) falla("Falta el texto: node ifc.mjs buscar <modelo.ifc> <texto>");
    const has = (...xs) => xs.some((x) => x != null && String(x).toLowerCase().includes(q));
    const cs = m.conjuntosPrincipales.filter((c) => has(c.marca, c.nombre, c.posicionCodigo));
    const gc = new Map(); for (const c of cs) { const k = (c.marca ?? "") + "|" + (c.nombre ?? ""); let x = gc.get(k); if (!x) gc.set(k, (x = [])); x.push(c); }
    const ps = m.piezas.filter((p) => has(p.marca, p.nombre, p.perfil));
    const gp = new Map(); for (const p of ps) { const k = [p.marca, p.nombre, p.perfil, p.tipo].join("|"); let x = gp.get(k); if (!x) gp.set(k, (x = [])); x.push(p); }
    const bs = m.bulones.filter((b) => has(b.calidad, b.nombre));
    texto(`«${q}»: ${cs.length} conjuntos (${gc.size} marcas), ${ps.length} piezas (${gp.size} tipos)${bs.length ? `, ${bs.length} grupos de bulones` : ""}.`);
    if (gc.size) { texto("\nConjuntos:"); tabla(["marca", "nombre", "cant.", `largo (${UL})`, "posición del 1.º"], [...gc.values()].sort((a, b) => natural(a[0].marca, b[0].marca)).map((l) => [l[0].marca ?? "–", l[0].nombre ?? "–", String(l.length), L(l[0].largo), PT(l[0].caja?.mn)])); }
    if (gp.size) {
      texto("\nPiezas:");
      tabla(["marca", "nombre", "perfil", "entidad", "cant.", "medidas", "en conjuntos"], [...gp.values()].sort((a, b) => natural(a[0].marca, b[0].marca)).map((l) => { const p = l[0]; return [p.marca ?? "–", p.nombre ?? "–", p.perfil ?? "–", p.tipo.replace(/^IFC/, ""), String(l.length), p.chapa ? `${D(p.medidas.espesor)} × ${A(p.medidas.ancho)} × ${A(p.medidas.largo)}` : (() => { const ls = l.map((x) => largoPieza(x) || 0), a = Math.min(...ls), b = Math.max(...ls); return b - a < 1 ? `L ${L(b)}` : `L ${L(a)}–${L(b)}`; })(), [...new Set(l.map((x) => conjuntoDe(x)?.marca).filter(Boolean))].sort(natural).join(" ")]; }), { principal: true });
    }
    if (!gc.size && !gp.size && !bs.length) texto("No aparece en marcas, nombres ni perfiles.");
    salida.datos = { conjuntos: [...gc.values()].map((l) => ({ marca: l[0].marca, nombre: l[0].nombre, cantidad: l.length, ids: l.map((x) => x.id) })), piezas: [...gp.values()].map((l) => ({ marca: l[0].marca, nombre: l[0].nombre, perfil: l[0].perfil, tipo: l[0].tipo, cantidad: l.length, ids: l.map((x) => x.id) })) };
  },

  seccion() {
    const eje = String(opc.eje || "").toLowerCase();
    if (!["x", "y", "z"].includes(eje)) falla("Falta --eje x, y o z: seccion <modelo.ifc> --eje y --en 12000 [--tolerancia 300]");
    if (opc.en == null || !isFinite(+String(opc.en).replace(",", "."))) falla("Falta --en <valor> (coordenada del plano, en mm; con --m, en m)");
    const i = { x: 0, y: 1, z: 2 }[eje], f = enM ? 1000 : 1;
    const v = +String(opc.en).replace(",", ".") * f, tol = opc.tolerancia != null ? +String(opc.tolerancia).replace(",", ".") * f : 0;
    const otros = [0, 1, 2].filter((j) => j !== i), nom = ["x", "y", "z"];
    const cortadas = m.piezas.filter((p) => p.caja && p.caja.mn[i] <= v + tol && p.caja.mx[i] >= v - tol);
    const bul = m.bulones.filter((b) => b.unidades.some((u) => Math.abs(u.c[i] - v) <= Math.max(tol, 1) + (u.medio || 0)));
    texto(`Plano ${eje} = ${L(v)} ${UL}${tol ? ` (± ${L(tol)})` : ""}: ${cortadas.length} piezas cortadas${hayBulones ? `, ${bul.reduce((s, b) => s + b.cant, 0)} bulones en ${bul.length} grupos` : ""}.`);
    if (opc.piezas || !hayConjuntos) {
      const filas = cortadas.sort((a, b) => a.caja.mn[otros[0]] - b.caja.mn[otros[0]] || a.caja.mn[otros[1]] - b.caja.mn[otros[1]]).map((p) => [conjuntoDe(p)?.marca ?? "–", p.marca ?? "–", p.nombre ?? "–", p.chapa ? `PL ${D(p.medidas.espesor)} × ${A(p.medidas.ancho)} × ${A(p.medidas.largo)}` : perfilDe(p), `${L(p.caja.mn[otros[0]])} … ${L(p.caja.mx[otros[0]])}`, `${L(p.caja.mn[otros[1]])} … ${L(p.caja.mx[otros[1]])}`, DIR(p.eje)]);
      tabla(["conjunto", "marca", "nombre", "perfil o chapa", `${nom[otros[0]]} (${UL})`, `${nom[otros[1]]} (${UL})`, "eje"], filas, { principal: true });
      salida.datos = { plano: { eje, valor: v, tolerancia: tol }, piezas: cortadas.map((p) => ({ id: p.id, conjunto: conjuntoDe(p)?.marca ?? null, marca: p.marca, nombre: p.nombre, perfil: p.perfil, medidas: p.medidas, caja: p.caja, eje: p.eje })) };
      return;
    }
    const g = new Map();
    for (const p of cortadas) { const k = p.conjunto ?? -p.id; let x = g.get(k); if (!x) g.set(k, (x = [])); x.push(p); }
    const filas = [...g.entries()].map(([k, l]) => {
      const c = k > 0 ? m.porId.get(k) : null, caja = c ? c.caja : l[0].caja;
      const ppal = c ? m.porId.get(c.principal) : l[0];
      return { c, l, caja, fila: [c?.marca ?? "(suelta) " + (l[0].marca ?? ""), c?.nombre ?? l[0].nombre ?? "–", c?.armado ? textoArmado(c.armado) : ppal ? perfilDe(ppal) : "–", `${l.length}/${c ? c.todasPiezas.length : 1}`, `${L(caja.mn[otros[0]])} … ${L(caja.mx[otros[0]])}`, `${L(caja.mn[otros[1]])} … ${L(caja.mx[otros[1]])}`, DIR(ppal?.eje)] };
    }).sort((a, b) => a.caja.mn[otros[0]] - b.caja.mn[otros[0]] || a.caja.mn[otros[1]] - b.caja.mn[otros[1]]);
    texto(`Por conjunto (${filas.length}); «cortadas» = piezas del conjunto que toca el plano / total; rangos = caja del conjunto. --piezas para el detalle.`);
    tabla(["conjunto", "nombre", "perfil o sección", "cortadas", `${nom[otros[0]]} (${UL})`, `${nom[otros[1]]} (${UL})`, "eje"], filas.map((x) => x.fila), { principal: true });
    salida.datos = { plano: { eje, valor: v, tolerancia: tol }, conjuntos: filas.map((x) => ({ id: x.c?.id ?? null, marca: x.c?.marca ?? null, nombre: x.c?.nombre ?? null, caja: x.caja, piezasCortadas: x.l.map((p) => p.id) })), bulones: bul.map(grupoJSON) };
  },
  "sección"() { return comandos.seccion(); },

  propiedades() {
    const q = resto[0];
    if (!q) falla("Falta qué: propiedades <modelo.ifc> <marca|#id>");
    let id = /^#\d+$/.test(q) ? +q.slice(1) : null;
    if (!id) { const x = m.conjuntosPrincipales.find((c) => String(c.marca).toLowerCase() === q.toLowerCase()) || m.piezas.find((p) => String(p.marca).toLowerCase() === q.toLowerCase()); id = x?.id; }
    if (!id || !m.E.has(id)) falla(`No encuentro «${q}» (marca de conjunto, marca de pieza o #id).`);
    const a = m.a(id), t = m.tipo(id);
    texto(`#${id} ${t}${typeof a[2] === "string" ? " · nombre «" + a[2] + "»" : ""}${typeof a[4] === "string" ? " · tipo «" + a[4] + "»" : ""}${typeof a[7] === "string" ? " · etiqueta «" + a[7] + "»" : ""}`);
    const mat = m.material(id); if (mat) texto(`material asociado: ${mat}`);
    const ps = m.propiedades(id);
    const filas = [];
    for (const [pset, props] of Object.entries(ps)) for (const [k, v] of Object.entries(props)) filas.push([pset, k, typeof v === "number" ? fmt(v, 3) : String(v)]);
    if (filas.length) tabla(["grupo (pset)", "propiedad", "valor"], filas, { principal: true, todas: true });
    else texto("No tiene propiedades asociadas.");
    salida.datos = { id, tipo: t, atributos: a, material: mat, propiedades: ps };
  },
};

// ───────── grupos de bulones (la disposición —filas, columnas, gramil, paso— la calcula ifc_lector.mjs) ─────────
function grupoJSON(b) {
  const d = disposicion(b);
  return { id: b.id, cant: b.cant, diametro: b.diametro, pulgadas: pulgadas(b.diametro) || null, largo: b.largo, calidad: b.calidad, tuerca: b.tuerca, conjuntoExportado: b.conjunto ? marcaDe(b.conjunto) : null, une: b.une.map((x) => ({ conjunto: x.conjunto ? marcaDe(x.conjunto) : null, conjuntoId: x.conjunto, piezas: x.piezas.map((p) => m.porId.get(p)?.marca ?? "#" + p) })), eje: b.eje, posiciones: b.unidades.map((q) => q.c), disposicion: d && { columnas: d.columnas, filas: d.filas, sepColumnas: d.sepColumnas, sepFilas: d.sepFilas, ejeColumnas: d.ejeU ?? d.u, ejeFilas: d.ejeV ?? d.v } };
}
function detalleGrupos(bs) {
  salida.datos = { grupos: bs.map(grupoJSON) };
  const filasCsv = [];
  for (const b of bs.slice(0, limite === 0 || opc.todos ? bs.length : Math.max(limite, 10))) {
    const d = disposicion(b);
    texto("");
    texto(`Grupo #${b.id} · ${b.cant} bulones ${BUL(b.diametro, b.largo)} mm · ${b.calidad ?? "calidad sin dato"}${b.tuerca ? " · tuerca " + b.tuerca : ""} · une ${etiquetaUne(b)}${b.avisoCant ? " · ojo: " + b.avisoCant : ""}`);
    for (const x of b.une) texto(`   ${x.conjunto ? "conjunto " + marcaDe(x.conjunto) + " #" + x.conjunto : "pieza suelta"}: atraviesa ${x.piezas.map((p) => { const pz = m.porId.get(p); return `${pz?.marca ?? "#" + p} (${pz?.chapa ? "PL " + D(pz.medidas.espesor) + " × " + A(pz.medidas.ancho) + " × " + A(pz.medidas.largo) : perfilDe(pz)})`; }).join(", ")}`);
    if (d) {
      const lab = (n, w) => (n ? n : `(${w.map((x) => fmt(x, 2)).join("; ")})`);
      texto(`   eje de los bulones: ${DIR(d.eje)}`);
      texto(`   columnas a lo largo de ${lab(d.ejeU, d.u)}: ${d.columnas.length}${d.ejeU ? ` → ${d.ejeU} = ${d.columnas.map(L).join(", ")}` : ""}${d.sepColumnas.length ? `; ${d.columnas.length === 2 ? "gramil" : "separaciones"} ${d.sepColumnas.map(L).join(", ")}` : ""}`);
      texto(`   filas a lo largo de ${lab(d.ejeV, d.v)}: ${d.filas.length}${d.ejeV ? ` → ${d.ejeV} = ${d.filas.map(L).join(", ")}` : ""}${d.sepFilas.length ? `; paso entre filas ${d.sepFilas.map(L).join(", ")}` : ""}`);
    }
    const fil = b.unidades.map((q, i) => [String(i + 1), ...q.c.map(L)]);
    tabla(["n", `x (${UL})`, `y (${UL})`, `z (${UL})`], fil, { todas: true });
    for (const q of b.unidades) filasCsv.push(["#" + b.id, D(b.diametro), D(b.largo), b.calidad ?? "", etiquetaUne(b), ...q.c.map(L)]);
  }
  if (bs.length > Math.max(limite, 10) && !opc.todos && limite !== 0) texto(`\n… y ${bs.length - Math.max(limite, 10)} grupos más (--todos).`);
  salida.csv = { columnas: ["grupo", "diámetro", "largo", "calidad", "une", "x", "y", "z"], filas: filasCsv };
}

// ───────── ejecutar e imprimir ─────────
comandos[comando]();
if (m.omitidas) aviso(`Se omitieron ${m.omitidas} propiedades de precio, costo o monto (${[...m.omitidasNombres].slice(0, 6).join(", ")}${m.omitidasNombres.size > 6 ? "…" : ""}). La herramienta no las muestra.`);
const costos = ["IFCCOSTITEM", "IFCCOSTVALUE", "IFCCOSTSCHEDULE"].reduce((s, t) => s + m.ids(t).length, 0);
if (costos) aviso(`El archivo trae ${costos} entidades de costos (IFCCOSTITEM/IFCCOSTVALUE/IFCCOSTSCHEDULE). No se muestran.`);
if (m.noEntiende.size) aviso("Geometría que no se interpreta (se usó una caja aproximada o se ignoró): " + [...m.noEntiende].map(([t, n]) => `${t} ×${n}`).join(", "));
for (const a of m.avisos.slice(0, 10)) aviso("Lector: " + a);
const sinNumerar = m.conjuntosPrincipales.filter((c) => /\(\?\)/.test(String(c.marca))).length;
if (sinNumerar && sinNumerar <= 0.2 * m.conjuntosPrincipales.length && ["resumen", "conjuntos"].includes(comando)) aviso(`${sinNumerar} conjuntos tienen la marca con «(?)» (Tekla no los numeró): ${[...new Set(m.conjuntosPrincipales.filter((c) => /\(\?\)/.test(String(c.marca))).map((c) => c.marca))].slice(0, 8).join(", ")}.`);
else if (sinNumerar > 0.2 * m.conjuntosPrincipales.length && ["resumen", "conjuntos", "conjunto", "bulones", "perfiles", "chapas", "buscar", "seccion", "sección"].includes(comando)) aviso(`${sinNumerar} conjuntos tienen la marca con «(?)»: el modelo se exportó sin numerar en Tekla, así que las marcas no distinguen piezas distintas (todas quedan «0(?)», «V0(?)»…). Para agrupar, usar las medidas o pedir el IFC después de numerar.`);
if (m.piezas.some((p) => p.malla) && ["resumen", "perfiles", "chapas", "conjunto"].includes(comando)) aviso(`${m.piezas.filter((p) => p.malla).length} piezas vienen como malla o BREP (IFCFACETEDBREP), no como extrusión: sus medidas salen de la caja de la pieza en su propio sistema, y el largo de la cantidad «Length» si el modelo la trae.`);

if (opc.json) {
  // el JSON va siempre en mm (aunque se pida --m), para que quien lo lea no tenga que adivinar
  console.log(JSON.stringify({ comando, archivo: ruta, unidades: "mm; pesos en kg", datos: salida.datos, avisos: salida.avisos }, (k, v) => (typeof v === "number" ? Math.round(v * 1000) / 1000 : v instanceof Set ? [...v] : v), 1));
} else if (opc.csv) {
  const t = salida.csv || salida.bloques.find((b) => b.t === "tabla" && b.principal) || salida.bloques.find((b) => b.t === "tabla");
  if (!t) console.error("No hay tabla para --csv (el modelo no trae esos datos; ver el aviso).");
  else csv(t.columnas, t.filas);
  for (const a of salida.avisos) console.error("Aviso: " + a);
} else {
  for (const b of salida.bloques) { if (b.t === "texto") console.log(b.v); else imprimirTabla(b.columnas, b.filas, b.todas, b.max); }
  if (salida.avisos.length) { console.log(""); for (const a of salida.avisos) console.log("Aviso: " + a); }
}
if (opc.tiempos) { const mu = process.memoryUsage(); console.error(`[tiempos] lectura ${m.tiempoLectura} ms · análisis ${m.tiempoAnalisis} ms · total ${Date.now() - t0} ms · memoria ${Math.round(mu.rss / 1048576)} MB (heap ${Math.round(mu.heapUsed / 1048576)} MB)`); }
