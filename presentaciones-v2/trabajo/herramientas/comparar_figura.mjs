// comparar_figura.mjs <figura_nueva.js> <figura_de_referencia.js>
// Compara dos archivos de sitio/figuras campo por campo. Sirve para comprobar que la vista original de una figura no
// cambió al tocar su modelo (por ejemplo, al agregarle vistas giradas): "svg" y "explotar" tienen que salir iguales.
// Sale con código 1 si cambia el dibujo (svg, explotar, vx, vy, inicio, total, silueta); los demás campos solo se informan.
import { readFileSync } from "node:fs";
import vm from "node:vm";
const [, , a, b] = process.argv;
if (!a || !b) { console.error("uso: node comparar_figura.mjs <nueva.js> <referencia.js>"); process.exit(2); }
// Contexto vm sin prototipo (sin process ni require ni un camino a ellos); los datos salen como JSON, no como objetos vivos.
const leer = (f) => { const F = JSON.parse(vm.runInNewContext("var window = this; " + readFileSync(f, "utf8") + "\n;JSON.stringify(window.ZLT_FIGURAS)", Object.create(null), { timeout: 10000 })); return F[Object.keys(F)[0]]; };
const A = leer(a), B = leer(b), dibujo = ["svg", "explotar", "vx", "vy", "inicio", "total", "silueta"];
let mal = 0;
for (const c of [...new Set([...Object.keys(A), ...Object.keys(B)])]) {
  const x = JSON.stringify(A[c]), y = JSON.stringify(B[c]);
  if (x === y) continue;
  const grave = dibujo.includes(c); if (grave) mal++;
  let d = ""; if (c === "svg" && x && y) { let i = 0; while (i < x.length && x[i] === y[i]) i++; d = ` (primera diferencia en el carácter ${i}: …${x.slice(Math.max(0, i - 60), i + 60)}…)`; }
  console.log(`${grave ? "CAMBIA EL DIBUJO" : "cambia"}: ${c}${x === undefined ? " (solo en la referencia)" : y === undefined ? " (campo nuevo)" : ""}${d}`);
}
console.log(mal ? `DISTINTAS: ${mal} campos del dibujo cambiaron` : "DIBUJO IDÉNTICO");
process.exit(mal ? 1 : 0);
