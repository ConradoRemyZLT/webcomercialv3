// entorno.mjs — encuentra en esta PC lo que las herramientas necesitan: el kit de anatomy y un navegador.
// Lo usan probar_todo.mjs y revisar_entorno.mjs. No instala ni baja nada: solo busca en el disco.
import { existsSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { homedir } from "node:os";

const esKit = (dir) => !!dir && existsSync(join(dir, "kit", "iso-kit.mjs")) && existsSync(join(dir, "scripts", "lines.mjs"));

// Junta en "hallados" las carpetas "anatomy-style" válidas bajando hasta "hondo" niveles, sin entrar en carpetas enormes que no vienen al caso.
function bajar(dir, hondo, hallados, vistos = { n: 0 }) {
  if (hondo < 0 || vistos.n > 20000) return;
  let hijos; try { hijos = readdirSync(dir, { withFileTypes: true }); } catch (e) { return; }
  for (const h of hijos) {
    if (!h.isDirectory()) continue;
    vistos.n++;
    const ruta = join(dir, h.name);
    if (h.name === "anatomy-style" && esKit(ruta)) { hallados.push(ruta); continue; }
    if (/^(node_modules|Cache|Code Cache|GPUCache|logs|blob_storage|IndexedDB|Crashpad)$/i.test(h.name)) continue;
    bajar(ruta, hondo - 1, hallados, vistos);
  }
}

// Carpeta de la skill anatomy-style (la que contiene kit/ y scripts/), o null.
// ANATOMY_KIT, si está definida, manda: no se busca nada más. Si hay varias en el perfil, se usa la primera y se avisa.
export function buscarKit() {
  if (process.env.ANATOMY_KIT) {
    if (esKit(process.env.ANATOMY_KIT)) return process.env.ANATOMY_KIT;
    console.warn(`ANATOMY_KIT no apunta a un kit válido (falta kit/iso-kit.mjs o scripts/lines.mjs): ${process.env.ANATOMY_KIT}`);
    return null;
  }
  const raices = [process.env.LOCALAPPDATA && join(process.env.LOCALAPPDATA, "Claude-Data"), join(homedir(), ".claude", "plugins"), process.env.APPDATA && join(process.env.APPDATA, "Claude")].filter((r) => r && existsSync(r));
  const hallados = [];
  for (const r of raices) bajar(r, 9, hallados);
  if (hallados.length > 1) console.warn(`Hay ${hallados.length} kits anatomy-style; se usa el primero (fijá ANATOMY_KIT para elegir otro):\n` + hallados.map((k, i) => `  ${i ? " " : "*"} ${k}`).join("\n"));
  return hallados[0] || null;
}

// Chrome o Edge, para capturas y pruebas sin ventana, o null.
export function buscarNavegador() {
  if (process.env.CHROME && existsSync(process.env.CHROME)) return process.env.CHROME;
  const pf = [process.env.PROGRAMFILES, process.env["PROGRAMFILES(X86)"], process.env.LOCALAPPDATA].filter(Boolean);
  const rel = ["Google/Chrome/Application/chrome.exe", "Microsoft/Edge/Application/msedge.exe"];
  for (const r of rel) for (const p of pf) { const f = join(p, r); if (existsSync(f)) return f; }
  return null;
}

// ¿El archivo está de verdad en el disco? (OneDrive puede dejar solo el nombre, con el contenido en la nube.)
export function estaEnDisco(archivo) {
  try { const s = statSync(archivo); return s.size === 0 || s.blocks === undefined || s.blocks > 0; } catch (e) { return false; }
}
