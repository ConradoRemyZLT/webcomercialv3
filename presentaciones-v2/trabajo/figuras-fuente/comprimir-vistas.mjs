// comprimir-vistas.mjs — pasa las vistas giradas (<id>--v<n>.js) a <id>--v<n>.json.gz, unas 10 veces más livianas.
// Uso: node comprimir-vistas.mjs <carpeta de figuras> [id ...]
// figura.js las baja con fetch y las descomprime en el navegador (necesita el servidor local de «Abrir presentaciones.bat»).
// El .js de cada vista se borra solo si se pasa --borrar-js.
import { readFileSync, writeFileSync, readdirSync, unlinkSync } from "node:fs";
import { gzipSync } from "node:zlib";
import { join } from "node:path";
import vm from "node:vm";
const args = process.argv.slice(2), borrar = args.includes("--borrar-js"), [dir, ...ids] = args.filter((a) => a !== "--borrar-js");
let n = 0, antes = 0, despues = 0;
for (const f of readdirSync(dir)) {
  const m = f.match(/^(.+)--v(\d+)\.js$/); if (!m || (ids.length && !ids.includes(m[1]))) continue;
  const src = readFileSync(join(dir, f), "utf8"), ctx = { window: {} }; vm.runInNewContext(src, ctx);
  const id = f.slice(0, -3), datos = ctx.window.ZLT_FIGURAS[id]; if (!datos) throw new Error("sin datos: " + f);
  const gz = gzipSync(Buffer.from(JSON.stringify(datos)), { level: 9 });
  writeFileSync(join(dir, id + ".json.gz"), gz); n++; antes += src.length; despues += gz.length;
  if (borrar) unlinkSync(join(dir, f));
}
console.log(`${n} vistas: ${(antes / 1e6).toFixed(1)} MB → ${(despues / 1e6).toFixed(1)} MB`);
