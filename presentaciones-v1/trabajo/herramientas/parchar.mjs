// parchar.mjs <archivo> <parche.txt>: aplica reemplazos y falla fuerte si alguno no encuentra su lugar exacto.
// Bloques del parche:
//   @@@ SUB  /texto viejo (subcadena exacta, una sola vez)/  @@@ POR  /texto nuevo/  @@@ FIN
//   @@@ RANGE /comienzo de la primera línea/ /comienzo de la última línea/ @@@ POR /líneas nuevas/ @@@ FIN
import { readFileSync, writeFileSync } from "node:fs";
const [, , archivo, parche] = process.argv;
let t = readFileSync(archivo, "utf8").replace(/\r\n/g, "\n");
const P = readFileSync(parche, "utf8").replace(/\r\n/g, "\n").split("\n");
const norm = (s) => s.trim().replace(/\s+/g, " ");
let i = 0, hechos = 0;
while (i < P.length) {
  const cab = P[i].trim();
  if (cab !== "@@@ SUB" && cab !== "@@@ SUBALL" && cab !== "@@@ RANGE") { i++; continue; }
  const viejo = []; i++;
  while (P[i].trim() !== "@@@ POR") viejo.push(P[i++]);
  const nuevo = []; i++;
  while (P[i].trim() !== "@@@ FIN") nuevo.push(P[i++]);
  i++;
  if (cab === "@@@ SUBALL") {
    const v = viejo.join("\n"), n = t.split(v).length - 1;
    if (n < 1) throw new Error(`SUBALL: sin coincidencias para: ${v.slice(0, 90)}`);
    t = t.split(v).join(nuevo.join("\n"));
  } else if (cab === "@@@ SUB") {
    const v = viejo.join("\n"), n = t.split(v).length - 1;
    if (n !== 1) throw new Error(`SUB: ${n} coincidencias para: ${v.slice(0, 90)}`);
    t = t.replace(v, () => nuevo.join("\n"));
  } else {
    const L = t.split("\n"), a = norm(viejo[0]), b = norm(viejo[1] ?? viejo[0]);
    const ini = L.map((l, j) => (norm(l).startsWith(a) ? j : -1)).filter((j) => j >= 0);
    if (ini.length !== 1) throw new Error(`RANGE: ${ini.length} comienzos para: ${a.slice(0, 90)}`);
    let fin = ini[0]; while (fin < L.length && !norm(L[fin]).startsWith(b)) fin++;
    if (fin >= L.length) throw new Error(`RANGE: no encuentro el final: ${b.slice(0, 90)}`);
    L.splice(ini[0], fin - ini[0] + 1, ...nuevo);
    t = L.join("\n");
  }
  hechos++;
}
writeFileSync(archivo, t);
console.log(`${hechos} reemplazos en ${archivo}`);
