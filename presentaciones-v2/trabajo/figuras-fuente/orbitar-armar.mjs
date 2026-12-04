// orbitar-armar.mjs — arma una figura con giro libre: node orbitar-armar.mjs <modelo> [N=24]
import { readFileSync, writeFileSync, unlinkSync } from "node:fs";
import { execFileSync } from "node:child_process";
const [modelo, n = "24"] = process.argv.slice(2);
const tmp = "orb-" + modelo + ".mjs";
writeFileSync(tmp, readFileSync(new URL("./orbitar.plantilla.mjs", import.meta.url), "utf8").replaceAll("__MODELO__", modelo));
try { execFileSync(process.execPath, ["armar.mjs", "orb-" + modelo], { stdio: "inherit", env: { ...process.env, ORB_N: n } }); }
finally { unlinkSync(tmp); }
