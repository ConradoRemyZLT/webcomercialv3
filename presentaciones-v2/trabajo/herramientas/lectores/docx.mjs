// node docx.mjs <archivo.docx> : texto de word/document.xml, un párrafo por renglón (solo lectura)
import { readFileSync } from "node:fs";
import { inflateRawSync } from "node:zlib";
const buf = readFileSync(process.argv[2]);
const malo = (m) => { console.error("docx: archivo dañado o demasiado grande (" + m + ")"); process.exit(1); };
const dentro = (a, b) => { if (a < 0 || b > buf.length) malo("datos fuera del archivo"); };
let eocd = buf.length - 22; while (eocd > 0 && buf.readUInt32LE(eocd) !== 0x06054b50) eocd--;
if (eocd < 0 || buf.readUInt32LE(eocd) !== 0x06054b50) malo("no es un ZIP");
const n = buf.readUInt16LE(eocd + 10); let p = buf.readUInt32LE(eocd + 16);
for (let i = 0; i < n; i++) {
  dentro(p, p + 46);
  const comp = buf.readUInt16LE(p + 10), csize = buf.readUInt32LE(p + 20), nl = buf.readUInt16LE(p + 28), el = buf.readUInt16LE(p + 30), cl = buf.readUInt16LE(p + 32), off = buf.readUInt32LE(p + 42);
  dentro(p, p + 46 + nl);
  const name = buf.slice(p + 46, p + 46 + nl).toString();
  if (name === "word/document.xml") {
    dentro(off, off + 30);
    const lnl = buf.readUInt16LE(off + 26), lel = buf.readUInt16LE(off + 28); dentro(off, off + 30 + lnl + lel + csize);
    const data = buf.slice(off + 30 + lnl + lel, off + 30 + lnl + lel + csize);
    let x; try { x = (comp === 8 ? inflateRawSync(data, { maxOutputLength: 256 << 20 }) : data).toString("utf8"); } catch (e) { malo(e.message); }
    // Recorrido lineal (equivale a /<w:p[ >][\s\S]*?<\/w:p>/g): cada trozo antes de un </w:p>, desde su primer <w:p
    for (const trozo of x.split("</w:p>").slice(0, -1)) { const k = trozo.search(/<w:p[ >]/); if (k < 0) continue; const t = [...trozo.slice(k).matchAll(/<w:t[^<>]*>([^<]*)<\/w:t>/g)].map((z) => z[1]).join(""); if (t.trim()) console.log(t.replace(/[\x00-\x08\x0b-\x1f\x7f-\x9f]/g, "")); }
  }
  p += 46 + nl + el + cl;
}
