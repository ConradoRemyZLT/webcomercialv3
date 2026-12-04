// plano.mjs — abre un plano en PDF desde Node, con cualquier ruta (acentos, espacios, OneDrive).
//
//   node plano.mjs <pdf> --info                         páginas y medida de cada una (en puntos)
//   node plano.mjs <pdf> --texto [--pagina n]           el texto del plano (cotas, rótulos, notas), con pdftotext -layout
//   node plano.mjs <pdf> --salida <png> [--pagina 0] [--ancho 3000] [--recorte x,y,w,h]
//                                                       la página (o un recorte, en fracciones 0..1 de la página) como imagen
//   node plano.mjs <pdf> --buscar "texto"               en qué páginas aparece un texto, con el renglón
//
// Por qué existe: pdf2png.ps1 falla cuando la ruta con acentos viene escrita dentro de otro script de PowerShell 5.1
// (lee «Técnica» mal y el renderizador de Windows contesta «El parámetro no es correcto»). Acá el PDF se copia primero a
// una carpeta temporal con un nombre sin acentos y recién después se renderiza. La biblioteca no se toca: solo se lee.
// No instala ni baja nada. Usa el renderizador de PDF de Windows (por pdf2png.ps1) y pdftotext, que viene con Git.
import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { tmpdir } from "node:os";
import { createHash } from "node:crypto";

const aqui = dirname(fileURLToPath(import.meta.url)), arg = process.argv.slice(2);
const tiene = (f) => arg.includes(f), valor = (f, d = null) => { const i = arg.indexOf(f); return i >= 0 && arg[i + 1] != null ? arg[i + 1] : d; };
const pdf = arg[0] && !arg[0].startsWith("--") ? resolve(arg[0]) : null;
if (!pdf || tiene("--help")) { console.log("uso: node plano.mjs <pdf> --info | --texto [--pagina n] | --buscar \"texto\" | --salida <png> [--pagina 0] [--ancho 3000] [--recorte x,y,w,h]"); process.exit(pdf ? 0 : 1); }
if (!existsSync(pdf)) { console.error("No encuentro el archivo: " + pdf); process.exit(1); }

// copia temporal con nombre sin acentos (una por archivo y fecha de modificación: no se copia dos veces)
const st = statSync(pdf), dirTmp = join(tmpdir(), "zlt-planos"); mkdirSync(dirTmp, { recursive: true });
const copia = join(dirTmp, createHash("sha1").update(pdf + "|" + st.size + "|" + st.mtimeMs).digest("hex").slice(0, 16) + ".pdf");
if (!existsSync(copia)) copyFileSync(pdf, copia);

const pdftotext = ["C:/Program Files/Git/mingw64/bin/pdftotext.exe", "C:/Program Files (x86)/Git/mingw64/bin/pdftotext.exe", "pdftotext"].find((p) => p === "pdftotext" || existsSync(p));
const texto = (pagina) => {
  const a = ["-layout", "-enc", "UTF-8"]; if (pagina != null) a.push("-f", String(+pagina + 1), "-l", String(+pagina + 1));
  const r = spawnSync(pdftotext, [...a, copia, "-"], { encoding: "utf8", maxBuffer: 256 * 1024 * 1024 });
  if (r.status !== 0) { console.error("pdftotext no pudo leer el archivo: " + (r.stderr || "").trim()); process.exit(1); }
  return r.stdout;
};
const ps = (extra) => {
  const r = spawnSync("powershell", ["-NoProfile", "-ExecutionPolicy", "Bypass", "-File", join(aqui, "pdf2png.ps1"), "-Path", copia, ...extra], { encoding: "utf8" });
  if (r.status !== 0 || /Exception|no es correcto/i.test((r.stdout || "") + (r.stderr || ""))) { console.error("No se pudo abrir el PDF con el renderizador de Windows: " + ((r.stderr || r.stdout || "").trim().split("\n")[0] || "")); process.exit(1); }
  return (r.stdout || "").trim();
};

if (tiene("--info")) console.log(ps(["-Info"]));
else if (tiene("--texto")) process.stdout.write(texto(valor("--pagina")));
else if (tiene("--buscar")) {
  const que = (valor("--buscar") || "").toLowerCase(), paginas = texto(null).split("\f");
  let n = 0;
  paginas.forEach((p, i) => p.split("\n").forEach((l) => { if (que && l.toLowerCase().includes(que)) { console.log(`pág ${i}: ${l.trim().replace(/\s{2,}/g, "  ")}`); n++; } }));
  console.log(n ? `${n} renglones` : "no aparece (si el plano es una imagen escaneada, pdftotext no ve texto: usar --salida y leer la imagen)");
} else if (valor("--salida")) {
  const salida = resolve(valor("--salida")); mkdirSync(dirname(salida), { recursive: true });
  // el PNG también se escribe primero en la carpeta temporal, por si la ruta de salida tiene acentos
  const tmp = join(dirTmp, "salida-" + process.pid + ".png");
  const extra = ["-Out", tmp, "-Page", valor("--pagina", "0"), "-Width", valor("--ancho", "3000")]; if (valor("--recorte")) extra.push("-Rect", valor("--recorte"));
  const dicho = ps(extra); copyFileSync(tmp, salida);
  console.log(dicho.replace(tmp, salida));
} else { console.error("Falta decir qué hacer: --info, --texto, --buscar o --salida <png>"); process.exit(1); }
