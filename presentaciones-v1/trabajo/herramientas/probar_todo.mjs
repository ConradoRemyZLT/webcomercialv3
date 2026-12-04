// probar_todo.mjs — banco de pruebas de ZLT · Presentaciones. Un comando que dice si la herramienta está sana.
//
//   node trabajo/herramientas/probar_todo.mjs              todo (unos minutos)
//   node trabajo/herramientas/probar_todo.mjs --rapido     sin el control de líneas ni el montaje en el navegador (segundos)
//   node trabajo/herramientas/probar_todo.mjs --figura zlt-partners    solo esa figura (y sus vistas giradas)
//   node trabajo/herramientas/probar_todo.mjs --sin-lineas | --sin-navegador | --sin-motor | --sin-laminas
//
// Qué controla:
//   1. Sintaxis de sitio/js/*.js y de los modelos y herramientas de Node.
//   2. Datos de cada figura de sitio/figuras: campos, tiempos, capas, vista explotada, vistas giradas y sus archivos,
//      coordenadas rotas (NaN, undefined, Infinity) y que no haya montos de dinero en ningún texto.
//   3. Que la lista de figuras de figura.js y los archivos de sitio/figuras coincidan, y que cada una tenga ficha en el catálogo.
//   4. Control de líneas del kit de anatomy sobre cada página de trabajo/pruebas/lineas (ningún extremo flotando).
//   5. Montaje real en Chrome sin ventana: cada figura (y cada vista girada) se monta terminada, a mitad de obra y
//      explotada, sin errores de consola y con piezas a la vista.
//   6. Los casos del buscador (trabajo/pruebas/motor.html) y los de la herramienta completa (trabajo/pruebas/presentacion.html):
//      carrera de carga de la figura, teclado, giro, impresión, vista girada en la previa y el PDF, y guardados de versiones viejas.
//   7. Que cada figura de sitio/figuras sea exactamente lo que genera su modelo (se arma de nuevo en una carpeta temporal).
// No toca ningún archivo del proyecto, salvo que escribe el resultado en trabajo/pruebas/banco_resultado.md.
// No abre puertos ni sale a la red: todo corre con archivos locales.
// Variables de entorno: CHROME (ruta al ejecutable), ANATOMY_KIT (carpeta de la skill anatomy-style), BANCO_PERFIL (perfil de Chrome).
import { readFileSync, readdirSync, existsSync, writeFileSync, mkdirSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { dirname, join, resolve, isAbsolute } from "node:path";
import vm from "node:vm";
import { fileURLToPath, pathToFileURL } from "node:url";
import { tmpdir } from "node:os";
import { buscarKit, buscarNavegador } from "./entorno.mjs";

const aqui = dirname(fileURLToPath(import.meta.url)), RAIZ = resolve(aqui, "..", "..");
const SITIO = join(RAIZ, "sitio"), FIGS = join(SITIO, "figuras"), FUENTE = join(RAIZ, "trabajo", "figuras-fuente"), PRUEBAS = join(RAIZ, "trabajo", "pruebas");
const arg = process.argv.slice(2), tiene = (f) => arg.includes(f), valor = (f) => { const i = arg.indexOf(f); return i >= 0 ? arg[i + 1] : null; };
const RAPIDO = tiene("--rapido"), SOLO = valor("--figura");
// Solo con una ruta absoluta: sin kit no se arma ninguna ruta (relativa al cwd ejecutaría lo que haya en la carpeta actual).
const CHROME = buscarNavegador(), KIT = buscarKit(), LINEAS = KIT && isAbsolute(KIT) ? join(KIT, "scripts", "lines.mjs") : null;
const PERFIL = process.env.BANCO_PERFIL || join(tmpdir(), "zlt-banco-perfil");

const resultados = [], avisos = [];          // { grupo, nombre, ok, detalle }; los avisos no hacen fallar el banco
const anotar = (grupo, nombre, ok, detalle = "") => { resultados.push({ grupo, nombre, ok, detalle }); if (!ok) console.log(`  FALLA  ${grupo} · ${nombre}: ${detalle}`); };
const titulo = (t) => console.log(`\n== ${t}`);
const corta = (s, n = 220) => (s.length > n ? s.slice(0, n) + "…" : s);

// ───────── 1. sintaxis ─────────
titulo("1. Sintaxis");
{
  const archivos = [
    ...readdirSync(join(SITIO, "js")).filter((f) => f.endsWith(".js")).map((f) => join(SITIO, "js", f)),
    ...readdirSync(FUENTE).filter((f) => f.endsWith(".mjs")).map((f) => join(FUENTE, f)),
    ...readdirSync(aqui).filter((f) => f.endsWith(".mjs")).map((f) => join(aqui, f)),
  ];
  for (const f of archivos) { const r = spawnSync(process.execPath, ["--check", f], { encoding: "utf8" }); anotar("sintaxis", f.slice(RAIZ.length + 1), r.status === 0, corta((r.stderr || "").trim().split("\n").slice(0, 3).join(" | "))); }
  console.log(`  ${archivos.length} archivos`);
}

// ───────── 1b. pruebas propias de las herramientas ─────────
// Cada herramienta que trae su prueba (<nombre>_prueba.mjs) se corre acá: tiene que terminar en «TODO BIEN».
if (!SOLO) {
  titulo("1b. Pruebas de las herramientas");
  const pruebas = readdirSync(aqui).filter((f) => /_prueba\.mjs$/.test(f));
  for (const p of pruebas) {
    const r = spawnSync(process.execPath, [join(aqui, p)], { encoding: "utf8", timeout: 300000, maxBuffer: 64 * 1024 * 1024 });
    const sal = ((r.stdout || "") + (r.stderr || "")).trim(), ultima = sal.split("\n").filter(Boolean).slice(-1)[0] || "";
    anotar("herramientas", p, r.status === 0 && /TODO BIEN/.test(sal), corta(ultima));
  }
  console.log(`  ${pruebas.length} pruebas`);
}

// ───────── 2. datos de las figuras ─────────
titulo("2. Datos de las figuras");
// Contexto vm sin prototipo (sin process ni require ni un camino a ellos); los datos salen como JSON, no como objetos vivos.
const cargar = (archivo) => JSON.parse(vm.runInNewContext("var window = this; " + readFileSync(archivo, "utf8") + "\n;JSON.stringify(window.ZLT_FIGURAS)", Object.create(null), { timeout: 10000 }));
const esId = (s) => typeof s === "string" && /^[A-Za-z0-9][A-Za-z0-9_-]*$/.test(s);
const DINERO = /(U\$S|US\$|\bUSD\b|\bARS\b|\$\s?\d|\bpesos\b|\bdólares\b)/;
const todos = readdirSync(FIGS).filter((f) => f.endsWith(".js")).map((f) => f.slice(0, -3));
const principales = todos.filter((id) => !/--v\d+$/.test(id)).filter((id) => !SOLO || id === SOLO);
const figuras = {};                           // id → datos
function revisarSvg(id, svg, capas) {
  const mal = [];
  if (typeof svg !== "string" || !svg.startsWith("<svg")) return ["el SVG no empieza con <svg"];
  for (const roto of ["NaN", "undefined", "Infinity"]) if (svg.includes(roto)) mal.push(`el SVG contiene «${roto}»: hay una coordenada rota`);
  const abre = (svg.match(/<g[\s>]/g) || []).length, cierra = (svg.match(/<\/g>/g) || []).length;
  if (abre !== cierra) mal.push(`grupos sin cerrar: ${abre} <g> y ${cierra} </g>`);
  if (/<script|<foreignObject|\son[a-z]+=/i.test(svg)) mal.push("el SVG trae script, foreignObject o un manejador en línea");
  const grupos = new Set([...svg.matchAll(/class="pt" data-g="([^"]*)"/g)].map((m) => m[1]));
  const ids = new Set(capas.map((c) => c.id));
  const huerfanos = [...grupos].filter((g) => !ids.has(g));
  // piezas de un grupo que no es capa: se ven siempre y no se pueden sacar (pasa con el terreno de nodo-flex). Solo se avisa.
  if (huerfanos.length) avisos.push(`${id}: hay piezas de un grupo que no figura en «capas» (${huerfanos.join(", ")}): no se pueden sacar`);
  const sinPiezas = [...ids].filter((g) => !grupos.has(g));
  if (sinPiezas.length) mal.push(`capas sin ninguna pieza: ${sinPiezas.join(", ")}`);
  if (!svg.includes('class="pt"')) mal.push("no hay ninguna pieza (.pt)");
  return mal;
}
for (const id of principales) {
  let d;
  try { d = cargar(join(FIGS, id + ".js"))[id]; } catch (e) { anotar("figura", id, false, "no se puede cargar: " + e.message); continue; }
  if (!d) { anotar("figura", id, false, "el archivo no registra ZLT_FIGURAS['" + id + "']"); continue; }
  figuras[id] = d;
  const mal = [];
  if (d.id !== id) mal.push(`id «${d.id}» distinto del nombre de archivo`);
  if (!Array.isArray(d.pasos) || !d.pasos.length) mal.push("sin pasos");
  else {
    if (!Array.isArray(d.inicio) || d.inicio.length !== d.pasos.length) mal.push("«inicio» no coincide con «pasos»");
    else { for (let i = 1; i < d.inicio.length; i++) if (!(d.inicio[i] > d.inicio[i - 1])) mal.push(`inicio[${i}] no es mayor que el anterior`);
      if (!(d.total > d.inicio.at(-1))) mal.push("«total» no es mayor que el inicio del último paso"); }
    d.pasos.forEach((p, i) => { if (!p.nombre || !p.dato) mal.push(`paso ${i + 1} sin nombre o sin dato`); });
  }
  const capas = Array.isArray(d.capas) ? d.capas : [];
  capas.forEach((c) => { if (!esId(c.id) || !c.nombre) mal.push(`capa inválida: ${JSON.stringify(c).slice(0, 60)}`); });
  for (const g of Object.keys(d.explotar || {})) if (!capas.some((c) => c.id === g)) mal.push(`vista explotada de una capa que no existe: ${g}`);
  if (!Array.isArray(d.vx) || !Array.isArray(d.vy)) mal.push("faltan los ejes vx / vy");
  if (!d.vista || !(d.vista.w > 0) || !(d.vista.h > 0)) mal.push("falta «vista»");
  if (Array.isArray(d.tira)) d.tira.forEach((i) => { if (!(i >= 0 && i < (d.pasos || []).length)) mal.push(`«tira» apunta a un paso que no existe: ${i}`); });
  mal.push(...revisarSvg(id, d.svg, capas));
  // textos: sin montos de dinero (regla de confidencialidad)
  const textos = [d.titulo, d.corte, ...(d.pasos || []).flatMap((p) => [p.nombre, p.dato]), ...capas.flatMap((c) => [c.nombre, c.dato]), ...(d.fichaTecnica || []).flat(), ...(d.fuentes || []), ...(d.deducidas || []), ...(d.sinDato || [])].filter((t) => typeof t === "string");
  for (const t of textos) if (DINERO.test(t)) mal.push(`texto con un monto de dinero: «${corta(t, 90)}»`);
  const etq = (d.svg.match(/<text[^>]*>([^<]*)<\/text>/g) || []).join(" "); if (DINERO.test(etq)) mal.push("un rótulo del dibujo tiene un monto de dinero");
  // vistas giradas
  if (d.vistas) {
    if (!Array.isArray(d.vistas) || d.vistas.length < 2) mal.push("«vistas» tiene que ser una lista de dos o más");
    else d.vistas.forEach((v, i) => {
      if (!v.nombre) mal.push(`vista ${i + 1} sin nombre`);
      if (i === 0) return;
      if (!esId(v.archivo)) { mal.push(`vista ${i + 1} sin «archivo» válido`); return; }
      const f = join(FIGS, v.archivo + ".js");
      if (!existsSync(f)) { mal.push(`falta el archivo de la vista ${i + 1}: ${v.archivo}.js`); return; }
      let dv; try { dv = cargar(f)[v.archivo]; } catch (e) { mal.push(`la vista ${i + 1} no se puede cargar: ${e.message}`); return; }
      if (!dv) { mal.push(`la vista ${i + 1} no se registra como ${v.archivo}`); return; }
      if (!Array.isArray(dv.vx) || !Array.isArray(dv.vy) || !dv.silueta || !dv.explotar) mal.push(`a la vista ${i + 1} le faltan ejes, silueta o vista explotada`);
      if (JSON.stringify(Object.keys(dv.explotar || {}).sort()) !== JSON.stringify(Object.keys(d.explotar || {}).sort())) mal.push(`la vista ${i + 1} explota otras capas que la original`);
      // Una vista girada no tiene por qué tener las mismas piezas que la original: para ordenarlas con cajas
      // envolventes hay que partir conjuntos en el módulo real de la obra (docs\aprendizajes\2026-11-18_giro-de-vistas-alamos.md),
      // y eso SUMA piezas. Perder piezas, en cambio, es que algo no se dibujó. Por eso el control es asimétrico.
      // El tope simétrico del 25 % castigaba justamente partir para ordenar bien: Álamos va de 979 a 1.212 (+24 %),
      // o sea que entraba raspando, y la figura siguiente que haya que partir lo rompe. Sobrar piezas ahora solo se
      // avisa; el techo de verdad de una vista es el tiempo del control de líneas del kit (60 s), que se mide en el paso 4.
      const PIEZAS_FALTAN = 0.05, PIEZAS_SOBRAN_AVISO = 0.25, PIEZAS_SOBRAN_MAL = 1.0;
      const piezas0 = (d.svg.match(/class="pt"/g) || []).length, piezasV = ((dv.svg || "").match(/class="pt"/g) || []).length;
      const dif = (piezasV - piezas0) / (piezas0 || 1);
      if (dif < -PIEZAS_FALTAN) mal.push(`a la vista ${i + 1} le faltan piezas: ${piezasV} contra ${piezas0} de la original`);
      else if (dif > PIEZAS_SOBRAN_MAL) mal.push(`la vista ${i + 1} tiene ${piezasV} piezas y la original ${piezas0} (+${Math.round(dif * 100)} %, el tope es +${Math.round(PIEZAS_SOBRAN_MAL * 100)} %): eso ya no es partir para ordenar`);
      else if (dif > PIEZAS_SOBRAN_AVISO) avisos.push(`${id}: la vista ${i + 1} tiene ${piezasV} piezas y la original ${piezas0} (+${Math.round(dif * 100)} %): partir para ordenar se paga en peso y en el control de líneas`);
      mal.push(...revisarSvg(v.archivo, dv.svg, capas).map((m) => `vista ${i + 1}: ${m}`));
    });
  }
  anotar("figura", id, mal.length === 0, mal.join("; "));
}
console.log(`  ${principales.length} figuras, ${todos.length - todos.filter((id) => !/--v\d+$/.test(id)).length} vistas giradas en disco`);

// ───────── 3. coherencia con el componente y el catálogo ─────────
titulo("3. Coherencia con figura.js y el catálogo");
if (!SOLO) {
  const fjs = readFileSync(join(SITIO, "js", "figura.js"), "utf8"), m = fjs.match(/ids:\s*\[([^\]]*)\]/);
  const lista = m ? [...m[1].matchAll(/'([^']+)'/g)].map((x) => x[1]) : [];
  const enDisco = todos.filter((id) => !/--v\d+$/.test(id));
  const faltan = lista.filter((id) => !enDisco.includes(id)), sobran = enDisco.filter((id) => !lista.includes(id));
  anotar("coherencia", "lista de figuras de figura.js", lista.length > 0 && !faltan.length && !sobran.length, [faltan.length ? "en la lista pero sin archivo: " + faltan.join(", ") : "", sobran.length ? "con archivo pero fuera de la lista: " + sobran.join(", ") : ""].filter(Boolean).join("; "));
  const cat = readFileSync(join(SITIO, "js", "catalogo.js"), "utf8");
  const sinFicha = enDisco.filter((id) => !new RegExp(`id:\\s*["']${id}["']`).test(cat));
  anotar("coherencia", "cada figura tiene ficha en el catálogo", !sinFicha.length, sinFicha.length ? "sin ficha: " + sinFicha.join(", ") : "");
  const huerfanas = todos.filter((id) => /--v\d+$/.test(id)).filter((id) => { const base = id.replace(/--v\d+$/, ""), d = figuras[base]; return !d || !(d.vistas || []).some((v) => v.archivo === id); });
  anotar("coherencia", "ninguna vista girada quedó sin dueño", !huerfanas.length, huerfanas.length ? "archivos que ninguna figura usa: " + huerfanas.join(", ") : "");
  console.log(`  ${lista.length} figuras en la lista del componente`);
} else console.log("  (se saltea con --figura)");

// ───────── 4. control de líneas ─────────
titulo("4. Control de líneas (kit de anatomy)");
if (RAPIDO || tiene("--sin-lineas")) console.log("  (salteado)");
else if (!LINEAS || !existsSync(LINEAS)) anotar("lineas", "kit de anatomy", false, "no se encontró el kit anatomy-style" + (KIT ? " con ruta absoluta (" + KIT + ")" : "") + "; definí ANATOMY_KIT con la ruta absoluta de la skill");
else {
  const paginas = readdirSync(join(PRUEBAS, "lineas")).filter((f) => f.endsWith(".html")).map((f) => f.slice(0, -5)).filter((id) => !SOLO || id === SOLO || id.startsWith(SOLO + "--v"));
  for (const id of paginas) {
    if (!todos.includes(id)) { anotar("lineas", id, false, "página de líneas de una figura que ya no existe"); continue; }
    const TOPE_LINEAS = 240000;
    const r = spawnSync(process.execPath, [LINEAS, join(PRUEBAS, "lineas", id + ".html")], { encoding: "utf8", timeout: TOPE_LINEAS });
    const sal = (r.stdout || "") + (r.stderr || ""), fl = sal.match(/line ends: (\d+) of (\d+)/), limpia = /console: clean/.test(sal);
    // Si se pasa del tiempo, spawnSync devuelve el error y la salida queda cortada: sin esto el banco mostraba el stack
    // de Node («listOnTimeout…»), que no dice qué pasó y se confunde con una falla de dibujo. Las vistas giradas de
    // ZLT Partners tardan 48 a 58 s con la máquina libre y se pasan de los 240 s si hay otra cosa pesada corriendo.
    if (r.error && (r.error.code === "ETIMEDOUT" || r.signal)) anotar("lineas", id, false, `se pasó de ${TOPE_LINEAS / 1000} s y se cortó: no es un error de dibujo. Es una página pesada; volvé a correrlo con la máquina libre`);
    else anotar("lineas", id, !!fl && fl[1] === "0" && limpia, fl ? `${fl[1]} extremos flotando de ${fl[2]}${limpia ? "" : "; la consola no está limpia"}` : corta(sal.trim().split("\n").slice(-2).join(" | ")));
    process.stdout.write(".");
  }
  console.log(`\n  ${paginas.length} páginas`);
  const sinPagina = todos.filter((id) => (!SOLO || id === SOLO || id.startsWith(SOLO + "--v")) && id !== "nodo-flex" && !paginas.includes(id));
  if (sinPagina.length) anotar("lineas", "figuras sin página de líneas", false, sinPagina.join(", "));
}

// ───────── 5. montaje en el navegador ─────────
titulo("5. Montaje en Chrome sin ventana");
const chrome = (url, ms = 6000) => {
  mkdirSync(PERFIL, { recursive: true });
  const r = spawnSync(CHROME, ["--headless=new", "--disable-gpu", "--no-first-run", "--hide-scrollbars", "--user-data-dir=" + PERFIL, "--allow-file-access-from-files", "--window-size=1440,760", "--virtual-time-budget=" + ms, "--dump-dom", url], { encoding: "utf8", timeout: 120000, maxBuffer: 256 * 1024 * 1024 });
  return r.stdout || "";
};
const atributo = (dom, nombre) => { const m = dom.match(new RegExp(`<html[^>]*\\s${nombre}="([^"]*)"`)); return m ? m[1].replace(/&quot;/g, '"').replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">") : null; };
if (RAPIDO || tiene("--sin-navegador")) console.log("  (salteado)");
else if (!CHROME) anotar("navegador", "Chrome", false, "no encuentro Chrome ni Edge (indicar CHROME)");
else {
  const pagina = pathToFileURL(join(PRUEBAS, "figura.html")).href;
  let n = 0;
  for (const id of principales) {
    const d = figuras[id]; if (!d) continue;
    const vistas = d.vistas ? d.vistas.length : 1, medio = Math.floor(d.pasos.length / 2);
    const casos = [];
    for (let v = 0; v < vistas; v++) {
      const sv = v ? `&vista=${v}` : "";
      casos.push([`terminada${v ? ", vista " + (v + 1) : ""}`, `id=${id}&fin=1&rm=1${sv}`, (e) => e.fin === true && e.piezasOn > 0 && (!v || e.vista === v)]);
      if (v === 0 || v === vistas - 1) {
        casos.push([`paso ${medio + 1}${v ? ", vista " + (v + 1) : ""}`, `id=${id}&paso=${medio}&rm=1${sv}`, (e) => e.paso === medio && e.piezasOn > 0]);
        if ((d.capas || []).length) casos.push([`explotada${v ? ", vista " + (v + 1) : ""}`, `id=${id}&modo=explotada&fin=1&rm=1${sv}`, (e) => e.modo === "explotada" && e.piezasOn > 0]);
      }
    }
    const mal = [];
    for (const [nombre, q, bien] of casos) {
      const dom = chrome(`${pagina}?${q}&acc=esperar&cada=1200`, 7000); n++;
      const err = atributo(dom, "data-errores"), est = atributo(dom, "data-estado");
      let e = null; try { e = JSON.parse(est); } catch (x) { /* sin estado */ }
      if (err !== "0") { const txt = (dom.match(/id="errores"[^>]*>([^<]*)</) || [])[1] || ""; mal.push(`${nombre}: ${err == null ? "la página no cargó" : err + " errores (" + corta(txt, 140) + ")"}`); }
      else if (!e) mal.push(`${nombre}: la página no dejó el estado`);
      else if (!bien(e)) mal.push(`${nombre}: estado inesperado ${corta(JSON.stringify(e), 160)}`);
      process.stdout.write(".");
    }
    anotar("navegador", `${id} (${casos.length} casos)`, !mal.length, mal.join("; "));
  }
  console.log(`\n  ${n} montajes`);
}

// ───────── 6. buscador ─────────
titulo("6. Casos del buscador");
if (tiene("--sin-motor") || SOLO) console.log("  (salteado)");
else if (!CHROME) anotar("motor", "Chrome", false, "no encuentro Chrome ni Edge");
else {
  const dom = chrome(pathToFileURL(join(PRUEBAS, "motor.html")).href, 8000), t = (dom.match(/<title>([^<]*)<\/title>/) || [])[1] || "";
  anotar("motor", "trabajo/pruebas/motor.html", /^TODO BIEN/.test(t), t || "la página no cargó");
  console.log("  " + (t || "sin resultado"));
}

// ───────── 6b. la herramienta completa: presentación, teclado, giro, impresión y guardados viejos ─────────
titulo("6b. Presentación, teclado, giro, impresión y guardados viejos");
if (tiene("--sin-presentacion") || SOLO) console.log("  (salteado)");
else if (!CHROME) anotar("presentacion", "Chrome", false, "no encuentro Chrome ni Edge");
else {
  // los atributos van en <html>; sus valores pueden traer «>», así que se corta la etiqueta hasta <head
  const deHtml = (dom, nombre) => { const i = dom.indexOf("<html"), j = dom.indexOf("<head", i); if (i < 0 || j < 0) return null; const m = dom.slice(i, j).match(new RegExp(`\\s${nombre}="([^"]*)"`)); return m ? m[1].replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&") : null; };
  const pagina = pathToFileURL(join(PRUEBAS, "presentacion.html")).href;
  for (const caso of ["vivo", "viejo", "roto"]) {
    const dom = chrome(`${pagina}?caso=${caso}`, 60000), crudo = deHtml(dom, "data-casos");
    let lista = null; try { lista = JSON.parse(crudo); } catch (e) { /* sin resultado */ }
    if (!lista || deHtml(dom, "data-fin") !== "1") { anotar("presentacion", `caso «${caso}»`, false, "la página de prueba no terminó"); continue; }
    for (const c of lista) anotar("presentacion", `${caso} · ${c.nombre}`, c.ok, corta(c.detalle || "", 260));
    process.stdout.write(".");
  }
  console.log(`\n  ${resultados.filter((r) => r.grupo === "presentacion").length} casos`);
}

// ───────── 6c. cómo quedan las láminas: textos pisados o cortados, balance ─────────
// Corre revisar_laminas.mjs (7 presentaciones en 2 pantallas). Pisados y cortados son fallas; el balance, avisos.
titulo("6c. Cómo quedan las láminas (textos pisados, cortados, balance)");
if (RAPIDO || SOLO || tiene("--sin-laminas")) console.log("  (salteado)");
else if (!CHROME) anotar("laminas", "Chrome", false, "no encuentro Chrome ni Edge");
else {
  const r = spawnSync(process.execPath, [join(aqui, "revisar_laminas.mjs"), "--json"], { encoding: "utf8", timeout: 900000, maxBuffer: 256 * 1024 * 1024 });
  const linea = (r.stdout || "").split("\n").find((l) => l.startsWith("JSON "));
  let inf = null; try { inf = JSON.parse(linea.slice(5)); } catch (e) { /* sin informe */ }
  if (!inf) anotar("laminas", "revisión", false, corta(((r.stdout || "") + (r.stderr || "")).trim().split("\n").slice(-2).join(" | ")));
  else for (const e of inf) {
    const mal = e.laminas.filter((l) => l.fallas.length);
    anotar("laminas", e.escenario, !mal.length, mal.map((l) => `${l.n} ${l.nombre}: ${l.fallas.slice(0, 2).join("; ")}`).join(" · "));
    e.laminas.filter((l) => l.avisos.length).forEach((l) => avisos.push(`láminas · ${e.escenario} · ${l.n} ${l.nombre}: ${l.avisos.join("; ")}`));
  }
  if (inf && r.status !== 0 && !resultados.some((x) => x.grupo === "laminas" && !x.ok)) anotar("laminas", "consola", false, "errores de consola en la revisión: ver trabajo/pruebas/laminas_resultado.md");
  console.log(`  ${inf ? inf.length : 0} presentaciones · detalle en trabajo/pruebas/laminas_resultado.md`);
}

// ───────── 7. sincronía entre modelos y figuras generadas ─────────
// Vuelve a armar cada modelo en una carpeta temporal y compara con lo que está en sitio/figuras. Detecta un modelo
// que se cambió sin regenerar la figura, una figura editada a mano y un modelo que no da siempre el mismo resultado.
titulo("7. Sincronía entre modelos y figuras");
if (RAPIDO || tiene("--sin-sincronia")) console.log("  (salteado)");
else {
  const dest = join(tmpdir(), "zlt-banco-armado"); mkdirSync(dest, { recursive: true });
  const modelos = readdirSync(FUENTE).filter((f) => f.endsWith(".mjs") && !["comun.mjs", "armar.mjs"].includes(f)).map((f) => f.slice(0, -4));
  let n = 0;
  for (const m of modelos) {
    const r = spawnSync(process.execPath, ["armar.mjs", m], { cwd: FUENTE, encoding: "utf8", timeout: 240000, env: { ...process.env, ARMAR_DESTINO: dest } });
    if (r.status !== 0) { if (!SOLO) anotar("sincronia", m + ".mjs", false, "no arma: " + corta((r.stderr || "").trim().split("\n").slice(0, 2).join(" | "))); continue; }
    const escritos = [...(r.stdout || "").matchAll(/→ .*[\\/]([^\\/\s]+)\.js/g)].map((x) => x[1]);
    if (SOLO && !escritos.includes(SOLO)) continue;
    const distintos = escritos.filter((id) => !existsSync(join(FIGS, id + ".js")) || readFileSync(join(FIGS, id + ".js"), "utf8") !== readFileSync(join(dest, "figuras", id + ".js"), "utf8"));
    anotar("sincronia", `${m}.mjs → ${escritos.join(", ")}`, escritos.length > 0 && !distintos.length, distintos.length ? "lo que está en sitio/figuras no coincide con el modelo: " + distintos.join(", ") + " (correr node armar.mjs " + m + ")" : escritos.length ? "" : "no escribió ninguna figura");
    n++; process.stdout.write(".");
  }
  console.log(`\n  ${n} modelos`);
}

// ───────── resumen ─────────
const fallas = resultados.filter((r) => !r.ok), grupos = [...new Set(resultados.map((r) => r.grupo))];
titulo("Resumen");
for (const g of grupos) { const rs = resultados.filter((r) => r.grupo === g); console.log(`  ${g.padEnd(11)} ${rs.filter((r) => r.ok).length} de ${rs.length} bien`); }
if (avisos.length) { console.log("\nAvisos:"); avisos.forEach((a) => console.log("  · " + a)); }
console.log(fallas.length ? `\nFALLAS: ${fallas.length}` : "\nTODO BIEN");
const fecha = new Date().toISOString().slice(0, 16).replace("T", " ");
const md = [`# Banco de pruebas · ${fecha}`, "", `Comando: \`node trabajo/herramientas/probar_todo.mjs ${arg.join(" ")}\``.trim(), "", fallas.length ? `**FALLAS: ${fallas.length}**` : "**TODO BIEN**", "",
  "| Grupo | Bien | Total |", "|---|---|---|", ...grupos.map((g) => { const rs = resultados.filter((r) => r.grupo === g); return `| ${g} | ${rs.filter((r) => r.ok).length} | ${rs.length} |`; }), "",
  ...(fallas.length ? ["## Fallas", "", ...fallas.map((f) => `- **${f.grupo} · ${f.nombre}:** ${f.detalle}`), ""] : []),
  ...(avisos.length ? ["## Avisos", "", ...avisos.map((a) => `- ${a}`), ""] : []),
  "## Detalle", "", ...resultados.map((r) => `- ${r.ok ? "bien" : "FALLA"} · ${r.grupo} · ${r.nombre}${r.ok && r.detalle ? " (" + r.detalle + ")" : ""}`), ""].join("\n");
writeFileSync(join(PRUEBAS, "banco_resultado.md"), md);
console.log(`Resultado escrito en trabajo/pruebas/banco_resultado.md`);
process.exit(fallas.length ? 1 : 0);
