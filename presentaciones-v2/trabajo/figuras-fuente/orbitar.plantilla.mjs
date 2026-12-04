// orbitar.mjs — arma la figura de un modelo con N vistas alrededor (giro libre con el mouse).
// Uso: node orbitar-armar.mjs <modelo> [N]   (escribe orb-<modelo>.mjs y corre armar.mjs sobre él)
// Cada vista es el mismo modelo dibujado por el kit con la cámara girada (azimut + i·360/N): las caras, las sombras y el
// orden de pintado los resuelve el kit en cada ángulo. El centro del modelo queda siempre en el centro de la lámina.
// ORB_ESCALA=ajustada (por defecto): cada vista entra justa; la escala cambia de a poco al girar.
// ORB_ESCALA=fija: todas con la escala del ángulo más exigente (no cambia de tamaño, pero la vista de frente queda más chica).
import * as M from "./__MODELO__.mjs";
export * from "./__MODELO__.mjs";
const N = +(process.env.ORB_N || 24), FIJA = process.env.ORB_ESCALA === "fija";
const A0 = M.AZIMUT_BASE ?? (M.build.toString().match(/azimuth = (\d+(?:\.\d+)?)/) || [0, 45])[1] * 1;
const az = (i) => A0 + i * 360 / N;
// primera pasada: escala que entra en cada ángulo
const escalas = [];
for (let i = 0; i < N; i++) { globalThis.ZLT_ORBITA = { medir: [] }; M.build({ azimuth: az(i) }); escalas.push(Math.min(...globalThis.ZLT_ORBITA.medir)); }
const fija = Math.min(...escalas);
export const VISTAS = Array.from({ length: N }, (_, i) => ({ giro: i, nombre: Math.round(i * 360 / N) + "°" }));
export function build(o = {}) {
  const i = o.giro || 0;
  globalThis.ZLT_ORBITA = { escala: FIJA ? fija : escalas[i] };
  return M.build({ ...o, giro: 0, azimuth: az(i) });
}
