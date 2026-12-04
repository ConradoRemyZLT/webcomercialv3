// Revisa cómo quedan las presentaciones: textos que se pisan, que se salen o quedan cortados, y láminas desbalanceadas.
// Arma 7 presentaciones reales en Chrome sin ventana, en dos tamaños de pantalla (una por objetivo, los 14 proyectos y una en inglés), mide cada
// lámina y escribe la comparación en trabajo/pruebas/laminas_resultado.md. Pedido de Manuel, 20/11/2026.
//
//   node trabajo/herramientas/revisar_laminas.mjs                         todas las presentaciones
//   node trabajo/herramientas/revisar_laminas.mjs --escenario "Comprar"   una sola
//   node trabajo/herramientas/revisar_laminas.mjs --json                  además imprime el informe en JSON (lo usa el banco)
//
// Termina en «TODO BIEN» si no hay textos pisados ni cortados. Los avisos de balance no hacen fallar: un vacío puede
// ser a propósito. Cómo se mide y los umbrales: trabajo/pruebas/laminas_revision.js.
import { spawnSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { tmpdir } from "node:os";
import { buscarNavegador } from "./entorno.mjs";

const aqui = dirname(fileURLToPath(import.meta.url)), RAIZ = resolve(aqui, "..", ".."), PRUEBAS = join(RAIZ, "trabajo", "pruebas");
const arg = process.argv.slice(2), valor = (f) => { const i = arg.indexOf(f); return i >= 0 ? arg[i + 1] : null; };
const CHROME = buscarNavegador();
if (!CHROME) { console.log("FALLA: no encuentro Chrome ni Edge (indicar CHROME)"); process.exit(1); }

const esc = valor("--escenario"), url = pathToFileURL(join(PRUEBAS, "presentacion.html")).href + "?guion=laminas_revision.js" + (esc ? "&escenario=" + encodeURIComponent(esc) : "");
// Se mide en dos pantallas: una notebook común y un proyector Full HD. Las etiquetas del mapa y los textos de tamaño
// fijo cambian de proporción con la pantalla, así que algo que entra en una puede pisarse en la otra.
const PANTALLAS = [[1366, 768], [1920, 1080]];
let informe = [], errores = [];
for (const [w, h] of PANTALLAS) {
const r = spawnSync(CHROME, ["--headless=new", "--disable-gpu", "--no-first-run", "--hide-scrollbars", "--user-data-dir=" + (process.env.BANCO_PERFIL || join(tmpdir(), "zlt-banco-perfil")),
  "--allow-file-access-from-files", `--window-size=${w},${h}`, "--virtual-time-budget=900000", "--dump-dom", url], { encoding: "utf8", timeout: 600000, maxBuffer: 256 * 1024 * 1024 });
const dom = r.stdout || "";
const deHtml = (nombre) => { const i = dom.indexOf("<html"), j = dom.indexOf("<head", i); if (i < 0 || j < 0) return null; const m = dom.slice(i, j).match(new RegExp(`\\s${nombre}="([^"]*)"`)); return m ? m[1].replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&") : null; };
let parte = null;
try { parte = JSON.parse(deHtml("data-informe")); errores.push(...JSON.parse(deHtml("data-errores") || "[]").map((e) => `${w}×${h}: ${e}`)); } catch (e) { /* sin resultado */ }
if (deHtml("data-fin") !== "1" || !parte) { console.log(`FALLA: la página de revisión no terminó en ${w}×${h}` + (r.error ? " (" + r.error.message + ")" : "")); process.exit(1); }
informe.push(...parte.map((e) => ({ ...e, escenario: `${e.escenario} · ${w}×${h}` })));
}

// ───────── informe ─────────
const pct = (x) => (x == null ? "—" : Math.round(x * 100) + " %");
const todas = informe.flatMap((e) => e.laminas.map((l) => ({ ...l, escenario: e.escenario })));
const conFalla = todas.filter((l) => l.fallas.length), conAviso = todas.filter((l) => l.avisos.length);
const fecha = new Date().toISOString().slice(0, 16).replace("T", " ");
const md = [`# Revisión de láminas · ${fecha}`, "",
  "Generado por `trabajo/herramientas/revisar_laminas.mjs`. **Falla** = textos que se pisan, se salen o quedan cortados. **Aviso** = balance (vacío abajo o a la derecha, peso corrido a un lado, casi vacía); puede ser a propósito.", "",
  conFalla.length ? `**FALLAS: ${conFalla.length} láminas**` : "**TODO BIEN** (ningún texto pisado ni cortado)", "",
  "## Comparación entre presentaciones", "",
  "| Presentación | Láminas | Con fallas | Con avisos | Ocupación media |", "|---|---|---|---|---|",
  ...informe.map((e) => { const ls = e.laminas, oc = ls.filter((l) => l.metricas.ocupa != null); return `| ${e.escenario} | ${ls.length} | ${ls.filter((l) => l.fallas.length).length} | ${ls.filter((l) => l.avisos.length).length} | ${pct(oc.reduce((s, l) => s + l.metricas.ocupa, 0) / (oc.length || 1))} |`; }), "",
  "## Por tipo de lámina", "", "Cómo queda cada tipo de lámina en todas las presentaciones juntas: sirve para ver qué diseño falla siempre y no una ficha en particular.", "",
  "| Tipo | Veces | Con fallas | Con avisos | Ocupación media | Vacío abajo medio |", "|---|---|---|---|---|---|",
  ...[...new Set(todas.map((l) => l.tipo))].map((t) => { const ls = todas.filter((l) => l.tipo === t && l.metricas.ocupa != null), m = (k) => ls.reduce((s, l) => s + l.metricas[k], 0) / (ls.length || 1);
    return `| ${t} | ${todas.filter((l) => l.tipo === t).length} | ${ls.filter((l) => l.fallas.length).length} | ${ls.filter((l) => l.avisos.length).length} | ${pct(m("ocupa"))} | ${pct(m("vacioAbajo"))} |`; }), "",
  ...(conFalla.length ? ["## Fallas", "", ...conFalla.map((l) => `- **${l.escenario} · ${l.n} · ${l.nombre}:** ${l.fallas.join("; ")}`), ""] : []),
  ...(conAviso.length ? ["## Avisos de balance", "", ...conAviso.map((l) => `- ${l.escenario} · ${l.n} · ${l.nombre}: ${l.avisos.join("; ")}`), ""] : []),
  ...(errores.length ? ["## Errores de consola", "", ...errores.map((e) => `- ${e}`), ""] : []),
  "## Detalle", "",
  ...informe.flatMap((e) => [`### ${e.escenario}`, "", "| # | Lámina | Tipo | Ocupa | Vacío abajo | Vacío der. | Centro | Problemas |", "|---|---|---|---|---|---|---|---|",
    ...e.laminas.map((l) => { const m = l.metricas; return `| ${l.n} | ${l.nombre} | ${l.tipo} | ${pct(m.ocupa)} | ${pct(m.vacioAbajo)} | ${pct(m.vacioDerecha)} | ${m.centroX == null ? "—" : pct(m.centroX)}${m.conFondo ? " (fondo)" : ""} | ${[...l.fallas.map((f) => "FALLA " + f), ...l.avisos].join("; ") || "—"} |`; }), ""])].join("\n");
writeFileSync(join(PRUEBAS, "laminas_resultado.md"), md);

for (const e of informe) console.log(`  ${e.escenario.padEnd(24)} ${String(e.laminas.length).padStart(3)} láminas · ${e.laminas.filter((l) => l.fallas.length).length} con fallas · ${e.laminas.filter((l) => l.avisos.length).length} con avisos`);
conFalla.forEach((l) => console.log(`  FALLA  ${l.escenario} · ${l.n} · ${l.nombre}: ${l.fallas.slice(0, 3).join("; ")}${l.fallas.length > 3 ? ` (y ${l.fallas.length - 3} más)` : ""}`));
if (errores.length) console.log(`  errores de consola: ${errores.length}`);
if (arg.includes("--json")) console.log("JSON " + JSON.stringify(informe));
console.log("Detalle en trabajo/pruebas/laminas_resultado.md");
console.log(conFalla.length || errores.length ? `FALLAS: ${conFalla.length}` : "TODO BIEN");
process.exit(conFalla.length || errores.length ? 1 : 0);
