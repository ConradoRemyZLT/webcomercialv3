// ifc_prueba.mjs — pruebas de ifc.mjs / ifc_lector.mjs. Dice «TODO BIEN» o la lista de fallas (y sale con código 1).
//
//   node trabajo/herramientas/ifc_prueba.mjs                  todo
//   node trabajo/herramientas/ifc_prueba.mjs --modelo <ifc>   el modelo real de Gualeguaychú en otra ruta
//
// Qué controla:
//   A. Lector STEP con un IFC mínimo escrito acá mismo (no depende de ningún archivo): cadenas con comas, paréntesis,
//      «;» y apóstrofos escapados, caracteres codificados (\X2\, \X4\, \S\, \\), comentarios, una entidad partida en varias
//      líneas, $ y *, listas anidadas, valores con tipo; el mismo texto leído en bloques de 7 caracteres da lo mismo que
//      leído entero; ubicaciones anidadas con giro (cuenta hecha a mano), chapa medida, bulones mapeados y la unión que
//      deducen, unidades en metros, y que una propiedad de precio no aparezca.
//   B. Modelo real de Gualeguaychú (702-MERCADO LIBRE-r00.ifc, Tekla 2025, IFC2X3), contra lo que se leyó en los planos:
//      22 columnas de borde armadas con alma 530 × 4,5 y alas 241 × 7,9; placa frontal de rodilla 730 × 200 × 12,7;
//      10 bulones de 1" por rodilla, gramil 100, filas a z ≈ 6493, 6413, 6208, 5997 y 5888; 220 bulones de 1" en total;
//      la planilla de bulonería (702-BULONERIA-r0.xlsx) por medida; ejes A en x = 0 y 11 en y = 0; y el comando de la
//      terminal con la ruta con acentos y espacios. Si el modelo no está en esta PC, se saltea avisando.
// No escribe ningún archivo.
import { existsSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { homedir } from "node:os";
import { parsearArgs, decodificarCadena, leerStepTexto, ModeloIFC, modeloDesdeTexto, abrirModelo, disposicionBulones, Ref, Enum, Tipado, DERIVADO } from "./ifc_lector.mjs";

const aqui = dirname(fileURLToPath(import.meta.url));
const arg = process.argv.slice(2);
const fallas = [];
let n = 0;
const ok = (cond, que, detalle = "") => { n++; if (!cond) fallas.push(que + (detalle ? ` (${detalle})` : "")); };
const cerca = (a, b, tol = 0.5) => typeof a === "number" && Math.abs(a - b) <= tol;
const cercaV = (a, b, tol = 0.5) => Array.isArray(a) && a.length === b.length && a.every((x, i) => cerca(x, b[i], tol));
const txt = (v) => JSON.stringify(v);

// ───────── A. lector con un IFC escrito a mano ─────────
console.log("A. Lector STEP con un IFC mínimo escrito en la prueba");
{
  // valores sueltos
  const v = parsearArgs("'a,b',#12,$,*,.T.,(1.,(2.,-3.5E-1)),IFCLABEL('x(y), z'),-1.5E-3,'it''s',\"0FF\",IFCBOOLEAN(.F.)");
  ok(v[0] === "a,b", "cadena con coma", txt(v[0]));
  ok(v[1] instanceof Ref && v[1].id === 12, "referencia #12");
  ok(v[2] === null && v[3] === DERIVADO, "$ y *");
  ok(v[4] instanceof Enum && v[4].v === "T", "enumeración .T.");
  ok(txt(v[5]) === "[1,[2,-0.35]]", "lista anidada con exponente", txt(v[5]));
  ok(v[6] instanceof Tipado && v[6].t === "IFCLABEL" && v[6].v === "x(y), z", "valor con tipo y paréntesis adentro", txt(v[6]));
  ok(v[7] === -0.0015, "número -1.5E-3");
  ok(v[8] === "it's", "apóstrofo escapado ''", v[8]);
  ok(v[9] === "0FF", "binario");
  ok(v[10] instanceof Tipado && v[10].v instanceof Enum && v[10].v.v === "F", "IFCBOOLEAN(.F.)");
  ok(decodificarCadena("\\X2\\00C1\\X0\\rbol") === "Árbol", "\\X2\\ (UTF-16)");
  ok(decodificarCadena("Cara\\X4\\0001F600\\X0\\") === "Cara\u{1F600}", "\\X4\\ (UTF-32)");
  ok(decodificarCadena("\\S\\X 1\"") === "Ø 1\"", "\\S\\ (latin1 alto)", decodificarCadena("\\S\\X 1\""));
  ok(decodificarCadena("C:\\\\obra") === "C:\\obra", "barra invertida doble");
  ok(decodificarCadena("\\X\\E9") === "é", "\\X\\hh");
  ok(decodificarCadena("TÃ©cnica") === "Técnica", "UTF-8 crudo leído como latin1 se repara");

  // IFC mínimo. Cuentas a mano (ver los comentarios /* */ del texto):
  // conjunto V1 ubicado en (1000, 2000, 0) y girado 90° alrededor de z (su x apunta a +y global);
  // chapa a (100, 0, 500) del conjunto, con su z (espesor) = x del conjunto = +y global y su x = z global:
  //   rectángulo 200 (en z global) × 730 (en x global), extruido 12,7 en +y → caja x 635…1365, y 2100…2112,7, z 400…600.
  // columna C1 (perfil I 200 × 200) con origen en (1000, 2213, 0), 3000 de alto → caja x 900…1100, y 2113…2313, z 0…3000.
  // grupo de 2 bulones de 25,4 × 50 ubicado en (1000, 2090, 550) con su z = +y global: cada bulón va de y 2090 a 2140,
  //   uno en z = 550 y el otro corrido 100 en su y local (= −z global) → z = 450. Atraviesan la chapa y la columna.
  const IFC = `ISO-10303-21;
HEADER;
FILE_DESCRIPTION(('ViewDefinition [Prueba ZLT]'),'2;1');
FILE_NAME('prueba.ifc','2026-11-17T10:00:00',('ZLT'),('ZLT'),'a mano','Prueba ZLT; versi\\X2\\00F3\\X0\\n 1','');
FILE_SCHEMA(('IFC4'));
ENDSEC;
/* un comentario con ; y 'apóstrofo' y (paréntesis) */
DATA;
#1=IFCPROJECT('0000000000000000000001',$,'Obra ''La Nave'', etapa 1; (prueba)',$,$,$,$,(#9),#5);
#2=IFCSIUNIT(*,.LENGTHUNIT.,.MILLI.,.METRE.);
#3=IFCSIUNIT(*,.PLANEANGLEUNIT.,$,.RADIAN.);
#5=IFCUNITASSIGNMENT((#2,#3));
#9=IFCGEOMETRICREPRESENTATIONCONTEXT($,'Model',3,1.E-05,#12,$);
#10=IFCCARTESIANPOINT((0.,0.,0.));
#11=IFCDIRECTION((0.,0.,1.));
#12=IFCAXIS2PLACEMENT3D(#10,$,$);
#13=IFCDIRECTION((1.,0.,0.));
#14=IFCDIRECTION((0.,1.,0.));
#20=IFCLOCALPLACEMENT($,#12);
#21=IFCCARTESIANPOINT((1000.,2000.,0.));
#23=IFCAXIS2PLACEMENT3D(#21,#11,#14);
#24=IFCLOCALPLACEMENT(#20,#23);
#30=IFCELEMENTASSEMBLY('0000000000000000000030',$,'CARTELA',$,$,#24,$,'V1',.NOTDEFINED.,.NOTDEFINED.);
#31=IFCCARTESIANPOINT((100.,0.,500.));
#32=IFCAXIS2PLACEMENT3D(#31,#13,#11);
#33=IFCLOCALPLACEMENT(#24,#32);
#34=IFCRECTANGLEPROFILEDEF(.AREA.,'PL12.7*200',$,200.,730.);
#35=IFCEXTRUDEDAREASOLID(#34,$,#11,12.7);
#36=IFCSHAPEREPRESENTATION(#9,'Body','SweptSolid',(#35));
#37=IFCPRODUCTDEFINITIONSHAPE($,$,(#36));
#38=IFCPLATE('0000000000000000000038',$,
  'BRIDA, placa ''frontal'' (rodilla)',
  'PL12.7*200',
  $,#33,#37,'PLS24',.NOTDEFINED.);
#40=IFCCARTESIANPOINT((1000.,2213.,0.));
#41=IFCAXIS2PLACEMENT3D(#40,$,$);
#42=IFCLOCALPLACEMENT($,#41);
#43=IFCELEMENTASSEMBLY('0000000000000000000043',$,'COLUMNA',$,$,#42,$,'C1',.NOTDEFINED.,.NOTDEFINED.);
#44=IFCLOCALPLACEMENT(#42,#12);
#45=IFCISHAPEPROFILEDEF(.AREA.,'HEB200',$,200.,200.,9.,15.,18.,$,$);
#46=IFCEXTRUDEDAREASOLID(#45,$,#11,3000.);
#47=IFCSHAPEREPRESENTATION(#9,'Body','SweptSolid',(#46));
#48=IFCPRODUCTDEFINITIONSHAPE($,$,(#47));
#49=IFCCOLUMN('0000000000000000000049',$,'COLUMNA',$,'HEB200',#44,#48,'C1-1',.COLUMN.);
#60=IFCCARTESIANPOINT((1000.,2090.,550.));
#61=IFCAXIS2PLACEMENT3D(#60,#14,#13);
#62=IFCLOCALPLACEMENT($,#61);
#63=IFCCIRCLEPROFILEDEF(.AREA.,$,$,12.7);
#64=IFCEXTRUDEDAREASOLID(#63,$,#11,50.);
#65=IFCSHAPEREPRESENTATION(#9,'Body','SweptSolid',(#64));
#66=IFCREPRESENTATIONMAP(#12,#65);
#67=IFCCARTESIANTRANSFORMATIONOPERATOR3D($,$,#10,$,$);
#68=IFCMAPPEDITEM(#66,#67);
#69=IFCCARTESIANPOINT((0.,100.,0.));
#70=IFCCARTESIANTRANSFORMATIONOPERATOR3D($,$,#69,$,$);
#71=IFCMAPPEDITEM(#66,#70);
#72=IFCSHAPEREPRESENTATION(#9,'Body','MappedRepresentation',(#68,#71));
#73=IFCPRODUCTDEFINITIONSHAPE($,$,(#72));
#74=IFCMECHANICALFASTENER('0000000000000000000074',$,'Bolt assembly',$,$,#62,#73,$,25.4,50.,.BOLT.);
#80=IFCRELAGGREGATES('0000000000000000000080',$,$,$,#30,(#38,#74));
#81=IFCRELAGGREGATES('0000000000000000000081',$,$,$,#43,(#49));
#90=IFCPROPERTYSINGLEVALUE('Assembly/Cast unit Mark',$,IFCLABEL('V1'),$);
#91=IFCPROPERTYSINGLEVALUE('Precio unitario',$,IFCMONETARYMEASURE(1234.5),$);
#92=IFCPROPERTYSINGLEVALUE('Descripci\\X2\\00F3\\X0\\n',$,IFCLABEL('Placa ''frontal'', 730\\S\\X200; (rodilla)'),$);
#93=IFCPROPERTYSINGLEVALUE('Importe',$,IFCLABEL('USD 100'),$);
#94=IFCPROPERTYSET('0000000000000000000094',$,'Tekla Assembly',$,(#90,#91,#92,#93));
#95=IFCRELDEFINESBYPROPERTIES('0000000000000000000095',$,$,$,(#30),#94);
#96=IFCPROPERTYSINGLEVALUE('Part mark',$,IFCLABEL('PLS24'),$);
#97=IFCPROPERTYSET('0000000000000000000097',$,'Tekla Common',$,(#96));
#98=IFCRELDEFINESBYPROPERTIES('0000000000000000000098',$,$,$,(#38),#97);
ENDSEC;
END-ISO-10303-21;
`;
  const st = leerStepTexto(IFC), st7 = leerStepTexto(IFC, 7);
  ok(st.entidades.size === 59, "cantidad de entidades", st.entidades.size);
  ok(st7.entidades.size === st.entidades.size && [...st.entidades].every(([id, e]) => st7.entidades.get(id)?.s.replace(/\s+/g, "") === e.s.replace(/\s+/g, "")), "leído en bloques de 7 caracteres da lo mismo");
  ok(st.avisos.length === 0, "sin avisos del lector", st.avisos.join(" | "));
  ok(st.cabecera.FILE_NAME?.[5] === "Prueba ZLT; versión 1", "cabecera con ; y \\X2\\", st.cabecera.FILE_NAME?.[5]);
  const m = modeloDesdeTexto(IFC, 7).analizar();
  ok(m.a(1)[2] === "Obra 'La Nave', etapa 1; (prueba)", "nombre del proyecto con apóstrofos, coma, ; y paréntesis", m.a(1)[2]);
  ok(m.a(38)[2] === "BRIDA, placa 'frontal' (rodilla)", "entidad partida en varias líneas", m.a(38)[2]);
  ok(m.cabecera().esquema === "IFC4", "esquema IFC4");
  const pl = m.piezas.find((p) => p.id === 38);
  ok(pl && pl.chapa, "la chapa se reconoce");
  ok(pl && cercaV(pl.caja.mn, [635, 2100, 400]) && cercaV(pl.caja.mx, [1365, 2112.7, 600]), "ubicación anidada con giro: caja de la chapa", pl && txt(pl.caja));
  ok(pl && cerca(pl.medidas.espesor, 12.7, 0.01) && cerca(pl.medidas.ancho, 200) && cerca(pl.medidas.largo, 730), "chapa 12,7 × 200 × 730", pl && txt(pl.medidas));
  ok(pl && Math.abs(pl.normal[1]) > 0.999, "la normal de la chapa es y");
  ok(pl && pl.marca === "PLS24", "marca de pieza por propiedad «Part mark»", pl?.marca);
  const col = m.piezas.find((p) => p.id === 49);
  ok(col && cercaV(col.caja.mn, [900, 2113, 0]) && cercaV(col.caja.mx, [1100, 2313, 3000]), "columna con perfil I", col && txt(col.caja));
  ok(col && col.perfil === "HEB200" && cerca(col.largo, 3000) && col.seccion?.tipo === "ISHAPE", "perfil, largo y tipo de sección de la columna", col && txt([col.perfil, col.largo, col.seccion]));
  const cj = m.conjuntos.find((c) => c.id === 30);
  ok(cj && cj.marca === "V1", "marca de conjunto");
  ok(m.bulones.length === 1 && m.bulones[0].cant === 2, "un grupo con 2 bulones (uno por IFCMAPPEDITEM)", m.bulones.map((b) => b.cant).join());
  const b = m.bulones[0];
  ok(b && cerca(b.diametro, 25.4) && cerca(b.largo, 50), "diámetro y largo del bulón");
  ok(b && cercaV(b.unidades[0].c, [1000, 2115, 550]) && cercaV(b.unidades[1].c, [1000, 2115, 450]), "posición de cada bulón (operador de transformación + ubicación)", b && txt(b.unidades.map((u) => u.c)));
  ok(b && b.conjunto === 30, "el grupo pertenece a V1");
  ok(b && b.une.map((u) => u.conjunto).sort().join() === "30,43", "el grupo une V1 con C1 (por cercanía)", b && txt(b.une));
  const d = disposicionBulones(b);
  ok(d && d.ejeV === "z" && d.filas.length === 2 && cerca(d.sepFilas[0], 100) && d.columnas.length === 1, "filas y paso del grupo", d && txt([d.ejeV, d.filas, d.sepFilas]));
  const ps = m.propiedades(30);
  ok(ps["Tekla Assembly"]?.["Descripción"] === "Placa 'frontal', 730Ø200; (rodilla)", "propiedad con \\S\\, coma, ; y apóstrofos", txt(ps["Tekla Assembly"]));
  ok(!JSON.stringify(ps).includes("1234") && !JSON.stringify(ps).includes("USD") && m.omitidas === 2, "las propiedades de precio no se muestran y se cuentan", `omitidas ${m.omitidas}: ${JSON.stringify(ps)}`);
  // el mismo modelo en metros: todo tiene que salir en mm igual (puntos de 3 coordenadas ÷ 1000; las direcciones también,
  // pero se normalizan; y a mano las medidas de perfiles, extrusiones y bulones)
  const enMetros = IFC.replace("#2=IFCSIUNIT(*,.LENGTHUNIT.,.MILLI.,.METRE.);", "#2=IFCSIUNIT(*,.LENGTHUNIT.,$,.METRE.);").replace(/\(\((\-?[\d.]+),(\-?[\d.]+),(\-?[\d.]+)\)\)/g, (s, a, b2, c) => `((${+a / 1000},${+b2 / 1000},${+c / 1000}))`)
    .replace("200.,730.)", "0.2,0.73)").replace("#11,12.7)", "#11,0.0127)").replace("200.,200.,9.,15.,18.", "0.2,0.2,0.009,0.015,0.018").replace("#11,3000.)", "#11,3.)").replace("12.7);", "0.0127);").replace("#11,50.)", "#11,0.05)").replace("25.4,50.,", "0.0254,0.05,");
  const mm = modeloDesdeTexto(enMetros).analizar();
  const plm = mm.piezas.find((p) => p.id === 38);
  ok(mm.unidades().factor === 1000, "unidad metro → factor 1000");
  ok(plm && cercaV(plm.caja.mn, [635, 2100, 400]) && cerca(plm.medidas.espesor, 12.7, 0.01), "modelo en metros: misma chapa en mm", plm && txt([plm.caja, plm.medidas]));
  ok(cerca(mm.bulones[0]?.diametro, 25.4) && cercaV(mm.bulones[0]?.unidades[1].c, [1000, 2115, 450]), "modelo en metros: bulón en mm");
  // archivo cortado y entidad rota: avisa, no se cae
  const roto = leerStepTexto(IFC.replace("#13=IFCDIRECTION((1.,0.,0.));", "#13=IFCDIRECTION((1.,0.,0.);").slice(0, IFC.length - 40));
  ok(roto.avisos.length > 0, "un archivo cortado genera aviso", roto.avisos.join(" | "));
}

// ───────── B. modelo real de Gualeguaychú ─────────
const RUTA = arg.includes("--modelo") ? arg[arg.indexOf("--modelo") + 1] : join(homedir(), "zt-soma.com", "ZLT PARTNERS - Documentos", "Proyecto_Gualeguaychu", "Técnica", "02_Ingeniería", "ESTRUCTURA METÁLICA", "702-MERCADO LIBRE-r00.ifc");
console.log("B. Modelo real de Gualeguaychú");
if (!existsSync(RUTA)) {
  console.log(`   SALTEADO: no encuentro el modelo en ${RUTA} (usar --modelo <ruta> si está en otro lado).`);
} else {
  const t0 = Date.now();
  const m = abrirModelo(RUTA).analizar();
  const ms = Date.now() - t0;
  console.log(`   leído y analizado en ${ms} ms, ${Math.round(process.memoryUsage().rss / 1048576)} MB`);
  ok(m.cabecera().esquema === "IFC2X3" && /Tekla Structures 2025/.test(m.cabecera().programa), "esquema IFC2X3 y Tekla 2025");
  ok(m.unidades().factor === 1, "unidades en mm");
  // 1. columnas de borde
  const borde = m.conjuntosPrincipales.filter((c) => c.armado && c.armado.alma.ancho === 530 && c.armado.alma.espesor === 4.5 && c.armado.alas.every((f) => f.ancho === 241 && f.espesor === 7.9));
  ok(borde.length === 22, "22 columnas de borde armadas alma 530 × 4,5 + alas 241 × 7,9", `${borde.length}: ${[...new Set(borde.map((c) => c.marca))].join(" ")}`);
  ok(borde.every((c) => /^C([1-9]|1[01])$/.test(c.marca)), "son las C1…C11", [...new Set(borde.map((c) => c.marca))].join(" "));
  ok(borde.every((c) => Math.abs(c.caja.mn[0]) < 500 || Math.abs(c.caja.mx[0] - 71151) < 500), "están en los ejes A (x = 0) y M (x = 71151)");
  ok(borde.every((c) => cerca(c.armado.alto, 545.8, 0.1)), "alto 530 + 2 × 7,9 = 545,8");
  // 2. placa frontal de la rodilla
  const placas = m.piezas.filter((p) => p.chapa && cerca(p.medidas.espesor, 12.7, 0.05) && cerca(p.medidas.ancho, 200, 1) && cerca(p.medidas.largo, 730, 1));
  ok(placas.length === 22, "22 placas frontales 730 × 200 × 12,7", placas.length);
  ok(placas.every((p) => p.marca === "PLS24"), "marca PLS24", [...new Set(placas.map((p) => p.marca))].join());
  // 3. bulones de la rodilla
  const de1 = m.bulones.filter((b) => cerca(b.diametro, 25.4, 0.1));
  const total1 = de1.reduce((s, b) => s + b.cant, 0);
  ok(total1 === 220, "220 bulones de 1\" en total", total1);
  ok(de1.length === 22 && de1.every((b) => b.cant === 10), "22 grupos de 10 bulones de 1\" (uno por rodilla)", de1.map((b) => b.cant).join());
  ok(de1.every((b) => cerca(b.largo, 63.5, 0.1)), "largo 63,5 (2 1/2\")");
  const filasEsperadas = [6493, 6413, 6208, 5997, 5888];
  for (const b of de1) {
    const d = disposicionBulones(b);
    const bien = d && d.ejeV === "z" && d.columnas.length === 2 && cerca(d.sepColumnas[0], 100, 1) && d.filas.length === 5 && d.filas.every((z, i) => cerca(z, filasEsperadas[i], 2));
    ok(bien, `rodilla #${b.id}: gramil 100 y filas a z ≈ ${filasEsperadas.join(", ")}`, d && `gramil ${d.sepColumnas.map(Math.round)} filas ${d.filas.map(Math.round)}`);
    const une = b.une.map((u) => m.porId.get(u.conjunto)?.marca).sort();
    ok(une.length === 2 && /^C\d+$/.test(une[0]) && /^V[123]$/.test(une[1]), `rodilla #${b.id}: une una columna C con la cartela V1/V2/V3`, une.join(" ↔ "));
  }
  // 4. planilla de bulonería 702-BULONERIA-r0.xlsx (solo cantidades)
  const planilla = { "12.7|31.75": 1316, "12.7|38.1": 18, "15.88|38.1": 801, "15.88|44.45": 12, "19.05|50.8": 592, "22.23|57.15": 900, "25.4|63.5": 220 };
  const cuenta = {};
  for (const b of m.bulones) { const k = `${Math.round(b.diametro * 100) / 100}|${Math.round(b.largo * 100) / 100}`; cuenta[k] = (cuenta[k] || 0) + b.cant; }
  ok(txt(Object.fromEntries(Object.entries(cuenta).sort())) === txt(Object.fromEntries(Object.entries(planilla).sort())), "bulones por medida = planilla 702-BULONERIA", txt(cuenta));
  // 5. ejes
  const ejes = new Map(); for (const g of m.grillas()) for (const e of g.ejes) if (e.constante) ejes.set(e.rotulo, e.constante);
  ok(ejes.get("A")?.eje === "x" && cerca(ejes.get("A").valor, 0) && ejes.get("11")?.eje === "y" && cerca(ejes.get("11").valor, 0) && cerca(ejes.get("1")?.valor, 60000), "eje A en x = 0, eje 11 en y = 0 y eje 1 en y = 60000");
  // 6. la terminal, con la ruta con acentos y espacios
  const r = spawnSync(process.execPath, [join(aqui, "ifc.mjs"), "bulones", RUTA, "--cerca", "0,12000,6200", "--radio", "400", "--json"], { encoding: "utf8", maxBuffer: 64 << 20 });
  let js = null; try { js = JSON.parse(r.stdout); } catch {}
  const g1 = js?.datos?.grupos?.find((g) => cerca(g.diametro, 25.4, 0.1));
  ok(r.status === 0 && g1 && g1.cant === 10 && g1.pulgadas === '1"' && g1.disposicion.sepColumnas.length === 1 && cerca(g1.disposicion.sepColumnas[0], 100, 1), "ifc.mjs bulones --cerca --json con la ruta con acentos", r.status !== 0 ? r.stderr.slice(0, 300) : txt(g1?.disposicion));
  const r2 = spawnSync(process.execPath, [join(aqui, "ifc.mjs"), "resumen", RUTA], { encoding: "utf8", maxBuffer: 64 << 20 });
  ok(r2.status === 0 && /IFC2X3/.test(r2.stdout) && /3859 en 1629 grupos/.test(r2.stdout), "ifc.mjs resumen (texto)", r2.status !== 0 ? r2.stderr.slice(0, 300) : "");
  const r3 = spawnSync(process.execPath, [join(aqui, "ifc.mjs"), "nada", RUTA], { encoding: "utf8" });
  ok(r3.status === 1 && /No conozco el comando/.test(r3.stderr), "comando inexistente: mensaje claro y código 1");
  const r4 = spawnSync(process.execPath, [join(aqui, "ifc.mjs"), "resumen", RUTA + ".no"], { encoding: "utf8" });
  ok(r4.status === 1 && /No encuentro el archivo/.test(r4.stderr), "archivo inexistente: mensaje claro y código 1");
}

console.log(`\n${n} comprobaciones.`);
if (fallas.length) { console.log(`FALLAS (${fallas.length}):`); for (const f of fallas) console.log(" - " + f); process.exit(1); }
console.log("TODO BIEN");
