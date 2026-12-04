// revisar_entorno.mjs — dice si esta PC tiene lo necesario para abrir la web, generar figuras y correr las pruebas.
//   node trabajo/herramientas/revisar_entorno.mjs
// No instala ni baja nada. Sale con código 1 si falta algo indispensable.
import { existsSync, readdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
import { buscarKit, buscarNavegador } from "./entorno.mjs";

const aqui = dirname(fileURLToPath(import.meta.url)), RAIZ = resolve(aqui, "..", "..");
const filas = [];
const fila = (que, ok, detalle, nivel = "indispensable") => filas.push({ que, ok, detalle, nivel });

// Para abrir la web
fila("Sitio (sitio/index.html)", existsSync(join(RAIZ, "sitio", "index.html")), join(RAIZ, "sitio"));
fila("Servidor local (PowerShell)", existsSync(join(aqui, "servidor.ps1")) && existsSync(join(RAIZ, "Abrir presentaciones.bat")), "Abrir presentaciones.bat levanta http://localhost:8770 solo en esta máquina");
const figs = existsSync(join(RAIZ, "sitio", "figuras")) ? readdirSync(join(RAIZ, "sitio", "figuras")).filter((f) => f.endsWith(".js")) : [];
fila("Figuras generadas", figs.length >= 14, `${figs.length} archivos en sitio/figuras`);
const fuentes = existsSync(join(RAIZ, "sitio", "fuentes")) ? readdirSync(join(RAIZ, "sitio", "fuentes")).filter((f) => f.endsWith(".woff2")).length : 0;
fila("Tipografías", fuentes > 0, `${fuentes} archivos .woff2 en sitio/fuentes`, "conveniente");

// Para generar figuras y probar
const mayor = +process.versions.node.split(".")[0];
fila("Node 20 o más nuevo", mayor >= 20, "versión " + process.versions.node);
const kit = buscarKit();
fila("Kit de anatomy (skill anatomy-style)", !!kit, kit || "no lo encuentro: instalar el plugin de diseño de ZLT en Claude, o indicar la carpeta con la variable ANATOMY_KIT", "para generar figuras");
const nav = buscarNavegador();
fila("Chrome o Edge", !!nav, nav || "no lo encuentro: indicar el ejecutable con la variable CHROME", "para capturas y pruebas");
const ps = spawnSync("powershell", ["-NoProfile", "-Command", "$PSVersionTable.PSVersion.ToString()"], { encoding: "utf8" });
fila("PowerShell", ps.status === 0, (ps.stdout || "").trim() || "no responde", "indispensable");
const bash = spawnSync("bash", ["--version"], { encoding: "utf8" });
fila("Git Bash (para fig.sh)", bash.status === 0, bash.status === 0 ? (bash.stdout || "").split("\n")[0] : "no está: las capturas con fig.sh no van a andar", "para capturas");
const pdftotext = ["C:/Program Files/Git/mingw64/bin/pdftotext.exe", "C:/Program Files (x86)/Git/mingw64/bin/pdftotext.exe"].find(existsSync);
fila("pdftotext (viene con Git)", !!pdftotext, pdftotext || "no está: los PDF se leen solo como imagen con pdf2png.ps1", "conveniente");

// Bibliotecas técnicas sincronizadas (para dibujar desde los planos)
const bibliotecas = ["Alamos - Documentos", "Nodo Cordoba - Documentos", "Parque Industrial Añelo - Documentos", "ZLT PARTNERS - Documentos", "USA - Documentos", "RVLSA - Documentos", "Ventas - Proyectos", "Compras - Proyectos", "Recursos compartidos - Documentos"];
// la carpeta de OneDrive de la empresa (…\zt-soma.com): el primer antepasado que contiene alguna biblioteca; si no, cinco niveles arriba
let base = resolve(RAIZ, "..", "..", "..", "..", "..");
for (let d = RAIZ, i = 0; i < 9; i++, d = dirname(d)) if (bibliotecas.some((b) => existsSync(join(d, b)))) { base = d; break; }
const hay = bibliotecas.filter((b) => existsSync(join(base, b)));
fila("Bibliotecas técnicas sincronizadas", hay.length === bibliotecas.length, `${hay.length} de ${bibliotecas.length} en ${base}${hay.length < bibliotecas.length ? " · faltan: " + bibliotecas.filter((b) => !hay.includes(b)).join(", ") : ""}`, "para dibujar desde planos");
fila("Repositorio de la web v2 (solo lectura)", existsSync(resolve(RAIZ, "..", "..", "REPO WEB ZLT V2")), resolve(RAIZ, "..", "..", "REPO WEB ZLT V2"), "conveniente");

console.log("Entorno de ZLT · Presentaciones\n");
for (const f of filas) console.log(`${f.ok ? "  bien " : "  FALTA"}  ${f.que}${f.ok ? "" : "  [" + f.nivel + "]"}\n         ${f.detalle}`);
const graves = filas.filter((f) => !f.ok && f.nivel === "indispensable"), otras = filas.filter((f) => !f.ok && f.nivel !== "indispensable");
console.log(graves.length ? `\nFalta algo indispensable (${graves.length}).` : otras.length ? `\nSe puede abrir la web. Para lo demás faltan ${otras.length} cosas (ver arriba).` : "\nTodo en orden.");
process.exit(graves.length ? 1 : 0);
