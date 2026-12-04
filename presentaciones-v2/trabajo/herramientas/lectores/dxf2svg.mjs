// node dxf2svg.mjs <archivo.dxf> <salida.html> [ancho px] [capas a omitir regex] : LINE/LWPOLYLINE/CIRCLE/INSERT/TEXT a SVG en planta (norte arriba)
import { readFileSync, writeFileSync } from "node:fs";
const [f, out, anchoS = "2400", omitir = "^$"] = process.argv.slice(2);
const raw = readFileSync(f, "latin1").split(/\r?\n/);
const pares = []; for (let i = 0; i + 1 < raw.length; i += 2) pares.push([raw[i].trim(), raw[i + 1]]);
let enEnt = false, act = null; const ents = [];
for (const [c, v] of pares) {
  if (c === "2" && v.trim() === "ENTITIES") { enEnt = true; continue; }
  if (enEnt && c === "0" && v.trim() === "ENDSEC") { if (act) ents.push(act); break; }
  if (!enEnt) continue;
  if (c === "0") { if (act) ents.push(act); act = { t: v.trim(), pts: [], b: [] }; continue; }
  if (!act) continue;
  if (c === "8") act.capa = v.trim(); else if (c === "1") act.txt = v; else if (c === "2") act.blk = v.trim();
  else if (c === "10" || c === "11") act.pts.push([+v]); else if (c === "20" || c === "21") act.pts[act.pts.length - 1]?.push(+v);
  else if (c === "40") act.r = +v; else if (c === "70") act.f = +v;
}
const om = new RegExp(omitir, "i");
const E = ents.filter((e) => !om.test(e.capa || "") && e.pts.length && e.pts.every((p) => p.length === 2 && isFinite(p[0]) && isFinite(p[1])));
// recorte a la zona del parque: percentiles para descartar entidades lejanas
const mx0=(a=>a[Math.floor(a.length/2)])(E.flatMap(e=>e.pts.map(p=>p[0])).sort((a,b)=>a-b)), my0=(a=>a[Math.floor(a.length/2)])(E.flatMap(e=>e.pts.map(p=>p[1])).sort((a,b)=>a-b));
const E2=E.filter(e=>e.pts.every(p=>Math.abs(p[0]-mx0)<1500&&Math.abs(p[1]-my0)<1500)); E.length=0; E.push(...E2);
const xs = E.flatMap((e) => e.pts.map((p) => p[0])).sort((a, b) => a - b), ys = E.flatMap((e) => e.pts.map((p) => p[1])).sort((a, b) => a - b);
const q = (a, t) => a[Math.floor(a.length * t)];
let x0 = q(xs, 0.02) - 60, x1 = q(xs, 0.98) + 60, y0 = q(ys, 0.02) - 60, y1 = q(ys, 0.98) + 60;
if (process.env.BBOX) [x0, y0, x1, y1] = process.env.BBOX.split(",").map(Number);
const W = +anchoS, S = W / (x1 - x0), H = Math.round((y1 - y0) * S);
const X = (x) => ((x - x0) * S).toFixed(1), Y = (y) => ((y1 - y) * S).toFixed(1);
const col = (c = "") => /LMT/i.test(c) ? "#d00" : /LBT|Conductores/i.test(c) ? "#0a0" : /Postacion/i.test(c) ? "#070" : /CONJUNTO|LOTE|PARCELA/i.test(c) ? "#999" : /PORTICO/i.test(c) ? "#00f" : "#555";
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
const o = [];
for (const e of E) {
  const k = col(e.capa);
  if (e.t === "LINE" && e.pts.length >= 2) o.push(`<line x1="${X(e.pts[0][0])}" y1="${Y(e.pts[0][1])}" x2="${X(e.pts[1][0])}" y2="${Y(e.pts[1][1])}" stroke="${k}" stroke-width="${/LMT/.test(e.capa) ? 3 : 1}"/>`);
  else if (e.t === "LWPOLYLINE") o.push(`<polyline points="${e.pts.map((p) => X(p[0]) + "," + Y(p[1])).join(" ")}${e.f & 1 ? " " + X(e.pts[0][0]) + "," + Y(e.pts[0][1]) : ""}" fill="none" stroke="${k}" stroke-width="${/LMT/.test(e.capa) ? 3 : 1}"/>`);
  else if (e.t === "CIRCLE") o.push(`<circle cx="${X(e.pts[0][0])}" cy="${Y(e.pts[0][1])}" r="${Math.max(1.5, (e.r || 1) * S)}" fill="none" stroke="${k}"/>`);
  else if (e.t === "INSERT") { const set = /^set$/i.test(e.blk), ap = /AP/.test(e.blk || ""); o.push(set ? `<rect x="${+X(e.pts[0][0]) - 7}" y="${+Y(e.pts[0][1]) - 7}" width="14" height="14" fill="#f0f"/><text x="${+X(e.pts[0][0]) + 9}" y="${Y(e.pts[0][1])}" font-size="14" fill="#f0f">SET</text>` : `<circle cx="${X(e.pts[0][0])}" cy="${Y(e.pts[0][1])}" r="${ap ? 2.5 : 3.5}" fill="${ap ? "#fa0" : /GAP/.test(e.blk) ? "#00f" : "#060"}"/>${/ingreso|GAP|PES|XS/.test(e.blk) ? `<text x="${+X(e.pts[0][0]) + 5}" y="${+Y(e.pts[0][1]) + 14}" font-size="11" fill="#00f">${esc(e.blk)}</text>` : ""}`); }
  else if (/TEXT/.test(e.t) && e.txt) o.push(`<text x="${X(e.pts[0][0])}" y="${Y(e.pts[0][1])}" font-size="${(process.env.FS||Math.min(14, Math.max(7, (e.r || 2) * S)))}" fill="${k}">${esc(e.txt.replace(/\\P/g, " ").slice(0, 40))}</text>`);
}
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><rect width="100%" height="100%" fill="#fff"/>${o.join("")}</svg>`;
writeFileSync(out, `<html><body style="margin:0">${svg}</body></html>`);
console.log("svg", W, H, "escala px/m", S.toFixed(3), "entidades", E.length, "ventana", x0.toFixed(0), y0.toFixed(0), x1.toFixed(0), y1.toFixed(0));
