// armar.mjs — arma sitio/figuras/<id>.js a partir de un modelo (pivm.mjs, alamos.mjs…).
// Uso:  node armar.mjs pivm            (desde trabajo/figuras-fuente)
// El archivo que escribe tiene el mismo formato que figuras/nodo-flex.js y lo consume sitio/js/figura.js.
// Si el modelo exporta VISTAS = [{ giro, nombre }, …] (vistas giradas), la primera va en <id>.js y cada una de las
// demás en <id>--v<n>.js, que figura.js carga recién cuando se gira la figura.
// Cada vista puede traer además su propio texto de corte: VISTAS = [{ giro, nombre, corte }, …]. Sirve cuando lo que
// dice el texto cambia con la cámara («a la derecha, en corte…» deja de ser cierto al girar, y obliga a dejar el
// pedestal siempre del mismo lado). La vista que no lo declara usa el CORTE del modelo, que es el de siempre.
// Los textos van todos en <id>.js (son unos pocos cientos de bytes): así la leyenda cambia al girar sin esperar
// a que cargue el archivo de la vista.
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { k, f2 } from "./comun.mjs";

const aqui = dirname(fileURLToPath(import.meta.url));
const nombre = process.argv[2];
if (!nombre) { console.error("uso: node armar.mjs <modelo>"); process.exit(1); }
const M = await import("./" + nombre + ".mjs");
const W = M.VISTA?.w ?? 1600, H = M.VISTA?.h ?? 720;
const VISTAS = Array.isArray(M.VISTAS) && M.VISTAS.length > 1 ? M.VISTAS : null;
// Con la variable de entorno ARMAR_DESTINO, escribe en esa carpeta (subcarpetas figuras/ y lineas/) y no toca el proyecto:
// así el banco de pruebas comprueba que lo generado coincide con el modelo sin pisar nada.
const DEST = process.env.ARMAR_DESTINO;
const dirFig = DEST ? join(DEST, "figuras") : join(aqui, "..", "..", "sitio", "figuras"), dirLin = DEST ? join(DEST, "lineas") : join(aqui, "..", "pruebas", "lineas");
mkdirSync(dirFig, { recursive: true }); mkdirSync(dirLin, { recursive: true });

// SVG, vista explotada y silueta de una vista ya construida
function vista(N) {
  const ord = [...N.parts].sort((a, b) => a.key - b.key);
  const pts = ord.map((p) => `<g class="pt" data-g="${p.g}" data-t0="${f2(p.t0)}"${p.t1 != null ? ` data-t1="${f2(p.t1)}"` : ""}>${p.svg}</g>`).join("");
  const vehs = N.tracks.map((t) => {
    const tr = { t0: f2(t.t0), t1: f2(t.t1), a: f2(t.a), b: f2(t.b), y: f2(t.y) };
    if (t.m) tr.m = +t.m.toFixed(5); if (t.x0 != null) tr.x0 = f2(t.x0); if (t.x1 != null) tr.x1 = f2(t.x1);
    return `<g class="veh" data-tr='${JSON.stringify(tr)}'>${N.veh[t.v]}</g>`;
  }).join("");
  const extra = N.extra || "";
  let svg = k.figureSvg({ width: W, height: H, label: M.ETIQUETA, body: `<g class="base">${N.base}</g><g class="pts">${pts}</g><g class="vehs">${vehs}</g>${extra}` });
  svg = svg.replace(/\s+\n/g, "\n");

  // vista explotada: metros (x, y, z) pasados a px de pantalla
  //   las capas de M.EXPLODE_SOPORTE usan los ejes del soporte (N.sx, N.sy), que no giran con el predio
  const explotar = {}, enSoporte = new Set(N.sx && N.sy ? M.EXPLODE_SOPORTE || [] : []);
  for (const [g, e] of Object.entries(M.EXPLODE)) { const ex = enSoporte.has(g) ? N.sx : N.vx, ey = enSoporte.has(g) ? N.sy : N.vy;
    explotar[g] = [f2(e[0] * ex[0] + e[1] * ey[0] + e[2] * N.vz[0]), f2(e[0] * ex[1] + e[1] * ey[1] + e[2] * N.vz[1])]; }

  // silueta superior del dibujo cada 20 px (para ubicar la tarjeta sin tapar la figura)
  const paso = 20, arriba = Array(Math.ceil(W / paso)).fill(H);
  const dyExp = Math.min(0, ...Object.values(explotar).map((v) => v[1]));
  for (const m of svg.matchAll(/ d="([^"]+)"/g)) for (const c of m[1].matchAll(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g)) {
    const x = +c[1], y = +c[2] + dyExp; const i = Math.floor(x / paso); if (i >= 0 && i < arriba.length && y < arriba[i]) arriba[i] = Math.max(0, Math.round(y));
  }
  return { ord, svg, explotar, silueta: { paso, arriba }, vx: N.vx.map(f2), vy: N.vy.map(f2) };
}

// página suelta con la figura terminada, para el control de líneas del kit (scripts/lines.mjs)
function paginaLineas(N, ord, archivo, titulo) {
  const finales = ord.filter((p) => p.t1 == null).map((p) => `<g data-g="${p.g}">${p.svg}</g>`).join("");
  const fija = k.figureSvg({ width: W, height: H, label: M.ETIQUETA, body: N.base + finales });
  const estilo = `<style>.iso-line{stroke-width:${(1.1 * (M.TRAZO || 1)).toFixed(2)}px}.iso-edge{stroke-width:${(1.25 * (M.TRAZO || 1)).toFixed(2)}px}
.acc .iso-fill,.acc .iso-top{fill:${M.ACENTO_CARAS[0]}}.acc .iso-shade{fill:${M.ACENTO_CARAS[1]}}.dk .iso-fill,.dk .iso-top{fill:#3B3B42}.dk .iso-shade{fill:#1E1E22}.glass .iso-fill,.glass .iso-top{fill:#C9D5DE}
.g1 .iso-fill,.g1 .iso-top{fill:#DEDEDC}.g2 .iso-fill,.g2 .iso-top{fill:#C8C8C8}.g3 .iso-fill,.g3 .iso-top{fill:#8E8E92}.g4 .iso-fill,.g4 .iso-top{fill:#646366}
.lacc .iso-line,.prox .iso-line{stroke:${M.ACENTO}}.prox .iso-line{stroke-dasharray:5 4}.prox .iso-fill,.prox .iso-top{fill:${M.ACENTO};fill-opacity:.07}</style>`;
  const pagina = k.pageHtml({ title: titulo, theme: "light", width: 1500, body: estilo + k.plateHtml({ fig: "Fig", title: titulo, hint: "obra terminada", readout: M.STEPS.length + " pasos", body: fija }) });
  writeFileSync(join(dirLin, archivo + ".html"), pagina);
}

const cab = (extra = "") => `/* ${M.TITULO}${extra}: datos y SVG de la figura isométrica (estilo anatomy).
   GENERADO por trabajo/figuras-fuente/armar.mjs a partir de ${nombre}.mjs. No editar a mano: corregir el modelo y volver a correrlo.
   Cantidades de fuentes de obra y de la ficha publicada; sin precios, montos ni porcentajes de avance. */\n`;
const escribir = (id, datos, cabecera) => {
  const campos = Object.entries(datos).map(([c, v]) => `  ${JSON.stringify(c)}: ${JSON.stringify(v)}`).join(",\n");
  const salida = join(dirFig, id + ".js");
  writeFileSync(salida, `${cabecera}window.ZLT_FIGURAS = window.ZLT_FIGURAS || {};\nwindow.ZLT_FIGURAS[${JSON.stringify(id)}] = {\n${campos}\n};\n`);
  return salida;
};

// ---- vista principal ----
const N = M.build({ width: W, height: H });
const V0 = vista(N);
const datos = {
  id: M.ID, proyecto: M.ID, titulo: M.TITULO, acento: M.ACENTO, acentoCaras: M.ACENTO_CARAS,
  vista: { w: W, h: H },
  pasos: M.STEPS.map(([nombre, dato, dur]) => ({ nombre, dato, dur })),
  inicio: N.START.map(f2), total: f2(N.TOTAL),
  capas: M.GROUPS.map(([id, nombre, dato]) => ({ id, nombre, dato })),
  explotar: V0.explotar, vx: V0.vx, vy: V0.vy, largo: N.largo,
  ...(M.MODULOS ? { modulos: M.MODULOS } : {}),
  ...(M.TRAZO ? { trazo: M.TRAZO } : {}),
  fichaTecnica: M.FICHA || [], tira: M.TIRA, corte: M.CORTE || "",
  textos: M.TEXTOS || {}, silueta: V0.silueta,
  fuentes: M.FUENTES || [], deducidas: M.DEDUCIDAS || [], sinDato: M.SIN_DATO || [],
  ...(VISTAS ? { vistas: VISTAS.map((v, i) => ({ nombre: v.nombre, ...(i ? { archivo: M.ID + "--v" + i } : {}), ...(v.corte ? { corte: v.corte } : {}) })) } : {}),
  ...(M.ZOOM_MAX ? { zoomMax: M.ZOOM_MAX } : {}),
  svg: V0.svg,
};
// ---- vistas giradas: solo lo que cambia con la cámara. Se construyen todas antes de escribir nada. ----
const giradas = (VISTAS || []).slice(1).map((v, k) => { const i = k + 1, Ni = M.build({ width: W, height: H, giro: v.giro }); return { i, v, Ni, Vi: vista(Ni), id: M.ID + "--v" + i }; });

// ---- control antes de escribir: si algo está roto no se pisa la figura que ya estaba ----
{
  const mal = [], avisos = [], capas = datos.capas.map((c) => c.id);
  const revisar = (nombre, svg) => {
    for (const roto of ["NaN", "undefined", "Infinity"]) if (svg.includes(roto)) mal.push(`${nombre}: el SVG contiene «${roto}» (una coordenada rota)`);
    if (!svg.includes('class="pt"')) mal.push(`${nombre}: no tiene ninguna pieza`);
    const usados = new Set([...svg.matchAll(/class="pt" data-g="([^"]*)"/g)].map((m) => m[1]));
    const vacias = capas.filter((c) => !usados.has(c)); if (vacias.length) avisos.push(`${nombre}: capas sin ninguna pieza (su botón no hace nada): ${vacias.join(", ")}`);
  };
  revisar(M.ID, V0.svg); giradas.forEach((g) => revisar(g.id, g.Vi.svg));
  if (datos.inicio.length !== datos.pasos.length) mal.push("«inicio» no coincide con «pasos»");
  for (const g of Object.keys(datos.explotar)) if (!capas.includes(g)) mal.push(`EXPLODE nombra una capa que no está en GROUPS: ${g}`);
  avisos.forEach((a) => console.warn("AVISO · " + a));
  if (mal.length) { console.error("NO SE ESCRIBIÓ NADA. " + mal.join("; ")); process.exit(1); }
}

const salida = escribir(M.ID, datos, cab());
console.log(`${M.ID}: ${M.STEPS.length} pasos, ${N.parts.length} piezas, ${N.tracks.length} recorridos, total ${f2(N.TOTAL)} s, ${(V0.svg.length / 1e6).toFixed(2)} MB → ${salida}`);
paginaLineas(N, V0.ord, M.ID, M.TITULO);
for (const { i, v, Ni, Vi, id } of giradas) {
  const s = escribir(id, { id, de: M.ID, nombre: v.nombre, explotar: Vi.explotar, vx: Vi.vx, vy: Vi.vy, silueta: Vi.silueta, svg: Vi.svg }, cab(" · vista " + (i + 1) + ", " + v.nombre));
  console.log(`  vista ${i + 1} (${v.nombre}): ${Ni.parts.length} piezas, ${(Vi.svg.length / 1e6).toFixed(2)} MB → ${s}`);
  paginaLineas(Ni, Vi.ord, id, M.TITULO + " · " + v.nombre);
}
