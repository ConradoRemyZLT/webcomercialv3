// node dxf.mjs <archivo.dxf> [--textos] [--capa regex] : resumen de entidades del ENTITIES (tipo × capa), textos e inserts con coordenadas
import { readFileSync } from "node:fs";
const [f, ...op] = process.argv.slice(2);
const raw = readFileSync(f, "latin1").split(/\r?\n/);
const pares = []; for (let i = 0; i + 1 < raw.length; i += 2) pares.push([raw[i].trim(), raw[i + 1]]);
let enEnt = false, act = null; const ents = [];
const lim = (s) => s.replace(/[\x00-\x08\x0b-\x1f\x7f-\x9f]/g, ""); // sin caracteres de control (salvo tab y salto de línea) al imprimir
for (const [c, v] of pares) {
  if (c === "2" && v.trim() === "ENTITIES") { enEnt = true; continue; }
  if (enEnt && c === "0" && v.trim() === "ENDSEC") { if (act) ents.push(act); break; }
  if (!enEnt) continue;
  if (c === "0") { if (act) ents.push(act); act = { t: v.trim(), pts: [] }; continue; }
  if (!act) continue;
  if (c === "8") act.capa = lim(v).trim();
  else if (c === "1" || c === "3") act.txt = (act.txt || "") + lim(v);
  else if (c === "2") act.blk = lim(v).trim();
  else if (c === "10") act.pts.push([+v]); else if (c === "20") act.pts[act.pts.length - 1]?.push(+v);
  else if (c === "40") act.h = +v; else if (c === "70") act.f = +v;
}
const capaRe = op.includes("--capa") ? new RegExp(op[op.indexOf("--capa") + 1], "i") : null;
const sel = ents.filter((e) => !capaRe || capaRe.test(e.capa || ""));
const cnt = {}; sel.forEach((e) => { const k = e.t + " @ " + e.capa + (e.blk ? " [" + e.blk + "]" : ""); cnt[k] = (cnt[k] || 0) + 1; });
console.log("entidades:", sel.length); Object.entries(cnt).sort((a, b) => b[1] - a[1]).slice(0, 60).forEach(([k, n]) => console.log(n, k));
if (op.includes("--textos")) sel.filter((e) => e.txt && /TEXT/.test(e.t)).forEach((e) => console.log("T", e.capa, e.pts[0]?.map((z) => z.toFixed(1)).join(","), JSON.stringify(e.txt.slice(0, 80))));
if (op.includes("--inserts")) sel.filter((e) => e.t === "INSERT").forEach((e) => console.log("I", e.capa, e.blk, e.pts[0]?.map((z) => z.toFixed(1)).join(",")));
if (op.includes("--polis")) sel.filter((e) => /POLYLINE|LINE/.test(e.t)).forEach((e) => { let l = 0; for (let i = 1; i < e.pts.length; i++) l += Math.hypot(e.pts[i][0] - e.pts[i - 1][0], e.pts[i][1] - e.pts[i - 1][1]); console.log("P", e.t, e.capa, e.pts.length, "pts", l.toFixed(1), "m", e.pts[0]?.map((z) => z.toFixed(1)).join(",")); });
