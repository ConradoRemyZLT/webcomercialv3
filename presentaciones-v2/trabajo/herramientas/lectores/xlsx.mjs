// node xlsx.mjs <archivo.xlsx> [hoja regex] [--cols A,B,C] : vuelca hojas como filas separadas por " | " (solo lectura)
import { readFileSync } from "node:fs";
import { inflateRawSync } from "node:zlib";
const [f, hojaRe = ".", ...op] = process.argv.slice(2);
const buf = readFileSync(f);
const malo = (m) => { console.error("xlsx: archivo dañado o demasiado grande (" + m + ")"); process.exit(1); };
const dentro = (a, b) => { if (a < 0 || b > buf.length) malo("datos fuera del archivo"); };
const limpio = (s) => s.replace(/[\x00-\x08\x0b-\x1f\x7f-\x9f]/g, ""); // sin secuencias de control hacia la terminal
// directorio central
let eocd = buf.length - 22; while (eocd > 0 && buf.readUInt32LE(eocd) !== 0x06054b50) eocd--;
if (eocd < 0 || buf.readUInt32LE(eocd) !== 0x06054b50) malo("no es un ZIP");
const n = buf.readUInt16LE(eocd + 10), cd = buf.readUInt32LE(eocd + 16);
const files = {}; let p = cd;
for (let i = 0; i < n; i++) {
  dentro(p, p + 46);
  const comp = buf.readUInt16LE(p + 10), csize = buf.readUInt32LE(p + 20), nl = buf.readUInt16LE(p + 28), el = buf.readUInt16LE(p + 30), cl = buf.readUInt16LE(p + 32), off = buf.readUInt32LE(p + 42);
  dentro(p, p + 46 + nl); dentro(off, off + 30);
  const name = buf.slice(p + 46, p + 46 + nl).toString();
  const lnl = buf.readUInt16LE(off + 26), lel = buf.readUInt16LE(off + 28); dentro(off, off + 30 + lnl + lel + csize);
  const data = buf.slice(off + 30 + lnl + lel, off + 30 + lnl + lel + csize);
  files[name] = () => { try { return (comp === 8 ? inflateRawSync(data, { maxOutputLength: 256 << 20 }) : data).toString("utf8"); } catch (e) { malo(e.message); } };
  p += 46 + nl + el + cl;
}
const dec = (s) => s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, "&");
// Recorrido lineal de /<abre>([\s\S]*?)<cierre>/g: cada trozo antes de un cierre, desde la primera apertura del trozo
const bloques = (x, abre, cierre) => x.split(cierre).slice(0, -1).flatMap((t) => { const m = abre.exec(t); return m ? [[m, t.slice(m.index + m[0].length)]] : []; });
const ss = files["xl/sharedStrings.xml"] ? bloques(files["xl/sharedStrings.xml"](), /<si>/, "</si>").map(([, si]) => dec(bloques(si, /<t[^<>]*>/, "</t>").map(([, t]) => t).join(""))) : [];
const wb = files["xl/workbook.xml"](), rels = files["xl/_rels/workbook.xml.rels"]();
const hojas = [...wb.matchAll(/<sheet [^<>]*name="([^"]+)"[^<>]*r:id="([^"]+)"/g)].map((m) => ({ nombre: dec(m[1]), rid: m[2] }));
console.log(limpio("HOJAS: " + hojas.map((h) => h.nombre).join(" ; ")));
const cols = op.includes("--cols") ? op[op.indexOf("--cols") + 1].split(",") : null;
for (const h of hojas.filter((h) => new RegExp(hojaRe, "i").test(h.nombre))) {
  // por igualdad de cadena, sin armar un RegExp con el r:id del archivo
  const rel = (rels.match(/<Relationship\b[^<>]*>/g) || []).find((s) => /\bId="([^"]*)"/.exec(s)?.[1] === h.rid);
  const t = /\bTarget="([^"]+)"/.exec(rel || "")?.[1].replace(/^\/?xl\//, "");
  if (!t || !files["xl/" + t]) { console.error(limpio("xlsx: la hoja " + h.nombre + " no tiene destino en el libro; sigo")); continue; }
  const x = files["xl/" + t]();
  console.log(limpio("\n##### " + h.nombre));
  for (const [r, fila] of bloques(x, /<row [^<>]*r="(\d+)"[^<>]*>/, "</row>")) {
    const celdas = [];
    for (const c of fila.matchAll(/<c r="([A-Z]+)\d+"([^<>]*?)(?:\/>|>((?:(?!<c )[\s\S])*?)<\/c>)/g)) {
      const col = c[1], attrs = c[2], inner = c[3] || ""; if (cols && !cols.includes(col)) continue;
      // con indexOf, en lineal (equivalen a /<v>([\s\S]*?)<\/v>/ y /<is>[\s\S]*?<t[^>]*>([\s\S]*?)<\/t>/)
      const iv = inner.indexOf("<v>"), fv = iv < 0 ? -1 : inner.indexOf("</v>", iv + 3), v = fv < 0 ? undefined : inner.slice(iv + 3, fv);
      const ii = inner.indexOf("<is>"), it = ii < 0 ? null : /<t[^<>]*>/.exec(inner.slice(ii + 4)), resto = it ? inner.slice(ii + 4 + it.index + it[0].length) : "", ft = it ? resto.indexOf("</t>") : -1, is = ft < 0 ? undefined : resto.slice(0, ft);
      let val = /t="s"/.test(attrs) && v != null ? ss[+v] : is != null ? dec(is) : v != null ? dec(v) : "";
      if (val !== "" && val != null) celdas.push(col + ":" + String(val).replace(/\s+/g, " ").trim());
    }
    if (celdas.length) console.log(limpio(r[1] + "  " + celdas.join(" | ")));
  }
}
