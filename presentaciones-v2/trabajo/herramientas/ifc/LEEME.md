# ifc.mjs — leer modelos IFC de estructura sin programa de BIM

Herramienta de línea de comandos para sacar de un `.ifc` (Tekla, Revit u otro) lo que un ingeniero o un arquitecto necesita: perfiles, perfiles armados, chapas, bulones y uniones, conjuntos, niveles y ejes. No necesita programa de BIM ni instalar nada: solo Node.

Archivos (en `trabajo/herramientas/`):

| Archivo | Qué es |
|---|---|
| `ifc.mjs` | la herramienta (comandos) |
| `ifc_lector.mjs` | el lector: STEP, ubicaciones, geometría, propiedades, conjuntos, bulones. Se puede importar desde otro script |
| `ifc_prueba.mjs` | las pruebas: `node ifc_prueba.mjs` → «TODO BIEN» o la lista de fallas |
| `ifc/LEEME.md` | esto |
| `ifc/ifc_parse.js`, `boltpos.js`, `summ2.js`, `xl.js` | los scripts de una sola vez con los que se leyó el modelo de Gualeguaychú por primera vez. **Quedaron como referencia**; no se usan |

## Uso

```
node ifc.mjs <comando> "<modelo.ifc>" [argumentos] [opciones]
```

La ruta del modelo puede ir en cualquier lugar (lo reconoce porque termina en `.ifc`). Con acentos o espacios, entre comillas. Funciona igual desde PowerShell y Git Bash.

Opciones para todos los comandos:

- `--json`: todo el resultado como JSON (siempre en mm y kg, aunque se pida `--m`).
- `--csv`: la tabla principal separada por `;` (se abre directo en Excel en castellano).
- `--m`: largos y coordenadas en metros. Espesores, anchos de chapa, secciones y bulones siguen en mm.
- `--limite n`: cuántas filas por tabla (por defecto 40; `0` = todas). `--todos` también las muestra todas.
- `--tiempos`: tiempo y memoria, a stderr.
- `--help`.

Todo lo que muestra está en milímetros (convierte si el archivo está en metros o en pies). Si el archivo no trae algo, lo dice en un «Aviso:» al final; nunca da cero en silencio.

**Precios**: si el modelo trae propiedades de precio, costo o monto (por nombre, por valor «USD 100» o por tipo `IFCMONETARYMEASURE`) o entidades de costos (`IFCCOSTITEM`…), no se muestran; se avisa cuántas se omitieron.

## Comandos, con ejemplos reales

Los ejemplos son del modelo de Gualeguaychú: `ZLT PARTNERS - Documentos\Proyecto_Gualeguaychu\Técnica\02_Ingeniería\ESTRUCTURA METÁLICA\702-MERCADO LIBRE-r00.ifc` (abreviado `M`). Las salidas están recortadas (`…`).

### resumen

Esquema, programa de origen, opciones de exportación, unidades, caja envolvente, conteos, niveles, grillas y ejes, entidades por tipo.

```
node ifc.mjs resumen M
Esquema:     IFC2X3   ·   ViewDefinition[AISC_Steel_Detailing]
Programa:    Tekla Structures 2025, IFC Export Version: 4.0.0.0 Mar  7 2025   ·   exportado 2026-03-25T13:51:29
Unidades:    largo en milímetro (la herramienta muestra todo en mm); ángulos en radián; masa en kilogramo
Caja envolvente (mm): x -460 … 71611   y -4185 … 60315   z -804 … 10352   (72071 × 64500 × 11156)
Conjuntos:   2463 principales (+209 subconjuntos), 180 marcas distintas
Piezas:      6843 (3426 PLATE, 2121 BEAM, 816 COLUMN, 480 MEMBER)
Chapas:      4110   ·   perfiles distintos (sin chapas): 9
Bulones:     3859 en 1629 grupos   ·   soldaduras: 186   ·   aberturas (agujeros, recortes): 7001
Grillas de ejes (IFCGRID): 6 — «-1.2» a z = -1200, «-0.6» a z = -600, «+0» a z = 0, «+0.05» a z = 50, «+6.68» a z = 6680, «+10.40» a z = 10400
eje  familia  posición
A    U        x = 0
B    U        x = 6076
…
M    U        x = 71151
11   V        y = 0
…
1    V        y = 60000
```

### perfiles

Perfiles de las piezas que no son chapa (nombre, tipo de sección IFC, medidas, piezas, largo total y máximo, peso si el modelo lo trae) y **perfiles armados**: en cada conjunto busca un alma y dos alas de chapa, largas y paralelas, y da alma × espesor y ala × espesor.

```
node ifc.mjs perfiles M
perfil         sección IFC  medidas (mm)                             piezas  largo total (mm)  largo máx (mm)  material
CC160-2-20-60  CSHAPE       alto 160, ancho 60, espesor 2, labio 20    1344           7685545            6350  ZAR250
L50.8*4.8      LSHAPE       alto 50,8, ancho 50,8, espesor 4,8          170            963631            8758  F-24
W150X22.5      ISHAPE       alto 152, ancho 152, alma 5,8, ala 6,6        6             22360            3727  S235JR
…
Perfiles armados (alma y alas de chapa en un mismo conjunto): 15 secciones, 209 conjuntos.
sección (mm)                                              alto (mm)  conjuntos  largo total (mm)  marcas
alma 241 × 4,5 + alas 152 × 7,9 / 152 × 7,9                   256,8         50  …  C13 C14 C15 C16 V4 V5 … V15
alma 530 × 4,5 + alas 241 × 7,9 / 241 × 7,9                   545,8         22  …  C1 C2 C3 C4 C5 C6 C7 C8 C9 C10 C11
alma 592 × 4,5 (variable) + alas 175 × 12,7 / 175 × 12,7      617,4         22  …  V1 V2 V3
…
```

«(variable)» = el contorno del alma no llena su rectángulo (cartela): el ancho es el máximo. El ancho y el espesor salen de la geometría y, si coinciden (±3 mm), se redondean al nombre de la chapa (`PL4.5*592`).

### conjuntos y conjunto

```
node ifc.mjs conjuntos M            (por marca)       node ifc.mjs conjuntos M --todos   (cada uno con su caja)
marca  nombre   cant.  piezas  bulones  largo (mm)  pieza principal / sección                           posición del 1.º
C10    ALMA C       1      33       14  6630        armado alma 530 × 4,5 + alas 241 × 7,9 / 241 × 7,9  70741; 59764; 50
…
node ifc.mjs conjunto M C10         (si la marca se repite: --n 2, --n 3…; también vale #id)
Conjunto C10 · ALMA C · #7116
  caja (mm): desde 70741; 59764; 50  hasta 71594; 60301; 6680   ·   largo 6630
  perfil armado: alma 530 × 4,5 + alas 241 × 7,9 / 241 × 7,9 → alto 545,8 mm; … eje -z, alma normal a +y
marca  entidad  nombre         perfil o chapa                material  origen              eje
BF1    COLUMN   main piece     PL 7,9 × 241 × 6500           F-36      70882; 60000; 75    -z   principal
PLS1   PLATE    PLACA BASE I1  PL 25,4 × 280 × 820           F-36      70741; 60140; 63    +x
PLS25  PLATE    Rigidizador    PL 12,7 × 113 × 530           F-36      71416; 60002; 5943  -x
…
Bulones que lo tocan: 28 en 11 grupos
grupo    cant.  bulón (mm)            calidad  une       propio  centro (mm)
#132472     10  Ø25,4 (1") × 63,5     A325X    C10 ↔ V2  sí      70890; 60000; 6191
…
```

Origen = punto de inserción de la pieza; eje = dirección del largo (de la extrusión). Chapa = espesor × ancho × largo.

### chapas

Todas las chapas (`IFCPLATE` y las piezas con perfil `PL…`, como las alas y almas de los armados) agrupadas por espesor × ancho × largo y material, con sus marcas. `--todos` las lista una por una con posición.

```
node ifc.mjs chapas M
espesor  ancho  largo  material  cant.  marcas de pieza  en conjuntos
   12,7    200    730  F-36         22  PLS24            V1 V2 V3
…
Por espesor: 3,2 mm: 56 · 4,5 mm: 2191 · … · 25,4 mm: 34 · 31,8 mm: 6
```

### bulones

Sin opciones: cantidad por medida (diámetro × largo × calidad, con la pulgada si corresponde) y **por unión**: qué conjuntos atraviesa cada grupo (se deduce por cercanía: el eje de cada bulón corta la caja orientada de la chapa o del perfil).

```
node ifc.mjs bulones M
bulón                  calidad  bulones  grupos
Ø12,7 (1/2") × 31,75   A325X       1316     988
Ø15,88 (5/8") × 38,1   A325X        801     407
Ø19,05 (3/4") × 50,8   A325X        592     104
Ø22,23 (7/8") × 57,15  A325X        900      96
Ø25,4 (1") × 63,5      A325X        220      22
…
une        bulón                  grupos  bulones  por grupo  ej. grupo
C6 ↔ V1    Ø25,4 (1") × 63,5           8       80         10  #132816
V1 ↔ V14   Ø19,05 (3/4") × 50,8        8       48          6  #128784
…
```

Una unión concreta: `--cerca x,y,z --radio r` (mm; por defecto 500) o `--grupo #id`. Da cada bulón, las columnas y filas, el **gramil** (separación entre columnas) y el **paso** (separación entre filas). Si los bulones son horizontales, las filas salen como cotas z absolutas.

```
node ifc.mjs bulones M --cerca 0,12000,6200 --radio 400
Grupo #135464 · 10 bulones Ø25,4 (1") × 63,5 mm · A325X · tuerca HEAVY_HEX · une C2 ↔ V1
   conjunto V1 #19266: atraviesa PLS24 (PL 12,7 × 200 × 730)
   conjunto C2 #43403: atraviesa BF1 (PL 7,9 × 241 × 6500)
   eje de los bulones: -x
   columnas a lo largo de y: 2 → y = 11950, 12050; gramil 100
   filas a lo largo de z: 5 → z = 6493, 6413, 6208, 5997, 5888; paso entre filas 80, 205, 211, 109
```

`--diametro 25.4` (o `1"`, `7/8`) filtra por diámetro. Con `--csv`, en modo `--cerca`/`--grupo` sale una fila por bulón con x, y, z.

### buscar

```
node ifc.mjs buscar M PLS24
Piezas:
marca  nombre  perfil      entidad  cant.  medidas           en conjuntos
PLS24  BRIDA   PL12.7*200  PLATE       22  12,7 × 200 × 730  V1 V2 V3
```

Busca en marcas, nombres y perfiles de conjuntos y piezas (sin distinguir mayúsculas).

### seccion

Piezas cortadas por un plano `x`, `y` o `z` = valor (con `--tolerancia`). Sirve para el despiece de un pórtico o de un eje. Por defecto agrupa por conjunto; `--piezas` lista cada pieza.

```
node ifc.mjs seccion M --eje y --en 12000 --tolerancia 300      (el pórtico del eje 9)
conjunto  nombre  perfil o sección                                          cortadas  x (mm)         z (mm)        eje
C2        ALMA C  alma 530 × 4,5 + alas 241 × 7,9 / 241 × 7,9               28/28     -443 … 410     50 … 6680     -z
V1        PLATE   alma 592 × 4,5 (variable) + alas 175 × 12,7 / 175 × 12,7  10/10     225 … 2999     5842 … 6951   (-0,97; 0; -0,23)
V9        ALA V   alma 241 × 4,5 + alas 152 × 7,9 / 152 × 7,9               30/30     2945 … 14730   6565 … 8119   (-0,99; 0; -0,1)
V20       PLATE   alma 605 × 4,5 (variable) + alas 175 × 12,7 / 175 × 12,7  11/11     14701 … 17595  7432 … 8418   (-0,99; 0; -0,1)
C31       ALMA C  alma 241 × 4,5 + alas 241 × 9,5 / 241 × 9,5               24/24     17460 … 17891  50 … 8517     -z
…
```

(Las correas, puntales y tornapuntas que cruzan el plano también aparecen; se recortaron del ejemplo.)

### propiedades

Todas las propiedades y cantidades de una entidad (marca de conjunto, marca de pieza o `#id`), sin precios.

```
node ifc.mjs propiedades M PLS24
#132664 IFCPLATE · nombre «BRIDA» · etiqueta «ID6477200f-…»
grupo (pset)                        propiedad       valor
AISC_EM11_Pset_PieceIdentification  IndicationMark  PLS24
AISC_EM11_Pset_Material             MaterialGrade   F-36
```

## Cómo averiguar el origen y el sentido de los ejes de un modelo

1. `resumen`: si el modelo trae grillas (`IFCGRID`), la tabla de ejes dice dónde está cada uno. En Gualeguaychú: eje A en x = 0 y M en x = 71151; **eje 11 en y = 0 y eje 1 en y = 60000** (la numeración crece hacia y negativo); z = 0 es ±0,00. Tekla exporta una grilla por cada nivel del modelo: los nombres de las grillas («+6.68», «+10.40») son los niveles.
2. Si no hay grillas (por ejemplo, el IFC de Revit de Álamos 3 no trae): buscar dos piezas que se reconozcan en el plano (una columna de esquina y la de la cumbrera, o la placa base de un eje conocido) con `buscar` o `conjuntos --todos`, y comparar sus coordenadas con las cotas de la planta.
3. Comprobar el sentido: los ejes IFC siempre son de mano derecha (x × y = z, con z hacia arriba). Si en la planta el eje 1 está «arriba» y el A «a la izquierda», y en el modelo el eje 1 tiene y mayor que el 11, el modelo no está espejado: solo cambia el origen.
4. Revit suele exportar en metros y con coordenadas compartidas (el origen puede quedar lejos de la obra, como en Álamos 3: x de −59405 a 10143). La herramienta convierte las unidades; el origen hay que ubicarlo igual que en el paso 2.

## Cómo cruzar lo que da con los planos en PDF (`plano.mjs`)

El IFC da dimensiones del modelo, no cotas de plano. Para comprobarlas:

1. Sacar el dato del IFC: por ejemplo `bulones M --cerca 0,12000,6200` da filas a z = 6493 / 6413 / 6208 / 5997 / 5888 → paso 80 / 205 / 211 / 109.
2. Buscar el plano de taller de la pieza con `plano.mjs`: `node plano.mjs "...\04-CONJUNTOS\...\702-V1-r0.pdf" --buscar "PLS24"` (en qué página está la chapa) y `--texto --pagina n` para leer las cotas de la sección. En 702-V1, sección C-C: 64-80-205-211-61-48.
3. Comparar sabiendo qué mide cada uno: el plano acota desde el borde de la chapa y el IFC da centros de bulón. Las separaciones entre filas tienen que coincidir (80, 205, 211); las de los bordes no salen del IFC sin la caja de la chapa (ver `conjunto` o `chapas --todos`).
4. La suma de la cadena del plano tiene que dar el largo de la chapa que da `chapas` (730).
5. Si no coinciden: manda el plano de taller más nuevo; anotar la diferencia (revisión del IFC contra revisión del plano: `resumen` dice la fecha de exportación).

## Límites conocidos (qué no entiende todavía)

- **Geometría**: entiende extrusiones (`IFCEXTRUDEDAREASOLID`, también la ahusada) con perfiles paramétricos (I, L, C, U, T, Z, rectángulo, círculo, tubos, elipse) y arbitrarios (polilíneas, curvas compuestas, arcos recortados, `IFCINDEXEDPOLYCURVE`), perfiles derivados y compuestos, `IFCMAPPEDITEM` con operadores de transformación (también no uniformes), booleanas (toma el primer sólido: **las cajas no descuentan los cortes**), revoluciones, CSG simples (bloque, cilindro, esfera). De `IFCFACETEDBREP`, superficies y mallas (`IFCTRIANGULATEDFACESET`, `IFCPOLYGONALFACESET`) solo saca la caja. Cualquier otra geometría (NURBS, `IFCSURFACECURVESWEPTAREASOLID`, `IFCSECTIONEDSPINE`…) se aproxima con la caja de todos sus puntos y se avisa.
- **Medidas**: las de una chapa son las de su caja (espesor × ancho × largo); una chapa con contorno irregular da el rectángulo que la contiene. El largo de un perfil es el de su extrusión, sin descontar cortes en bisel; si el modelo trae la cantidad «Length» (Tekla con BaseQuantities), se usa esa.
- **Perfiles armados**: los reconoce si alma y alas están en el mismo conjunto. Cajones (2 almas), perfiles T armados, secciones con alas de distinto ancho a lo largo o armados que Tekla exporta en conjuntos separados no se reconocen como armados (las chapas igual salen en `chapas`).
- **Uniones**: se deducen por cercanía (el eje del bulón corta la caja de la pieza). Si la caja de una pieza es mucho más grande que la pieza (diagonal larga, pieza girada que es BREP), puede aparecer una pieza de más en la unión. Las soldaduras (`IFCFASTENER` «Weld») se cuentan pero no se analizan.
- **Marcas**: si Tekla exportó sin numerar, las marcas son «0(?)», «V0(?)»… y no distinguen piezas (pasa en `000-MELI SJ-Ra/Rb.ifc` de San Juan). La herramienta avisa.
- **Formatos**: no lee `.ifczip` (descomprimir antes) ni ifcXML. `IFCGRIDPLACEMENT` (piezas ubicadas en la intersección de una grilla) no se interpreta: quedan en el origen y se avisa.
- **Memoria**: unas 7 veces el tamaño del archivo (15 MB → 0,5 s y 230 MB; 230 MB → 7,5 s y 1,9 GB). Desde 200 MB la herramienta se relanza sola con más memoria para Node.

## Probado con

| Modelo | Origen | Resultado |
|---|---|---|
| Gualeguaychú `702-MERCADO LIBRE-r00.ifc` (15 MB) | Tekla 2025, IFC2X3, vista AISC | todo; coincide con planos y con la planilla 702-BULONERIA (ver `ifc_prueba.mjs`) |
| San Juan `000-MELI SJ-Ra.ifc` y `-Rb.ifc` (10 y 12 MB) | Tekla 2022, IFC2X3, vista de coordinación con BaseQuantities | todo; trae pesos y largos como cantidades; piezas en BREP; marcas sin numerar |
| Álamos 3 `CT209-Alamos3-Federado.ifc` (2 MB) | Revit 2023, IFC2X3, en metros | resumen, perfiles, chapas, sección; avisa que no trae conjuntos, bulones ni ejes |
| Sintético de 232 MB (13 copias de Gualeguaychú) | — | 7,5 s, 1,9 GB |

## Usarlo desde otro script

```js
import { abrirModelo, disposicionBulones } from "./ifc_lector.mjs";
const m = abrirModelo(ruta).analizar();
m.piezas        // { id, tipo, nombre, perfil, marca, material, chapa, medidas {espesor, ancho, largo}, largo, eje, caja, conjunto, peso }
m.conjuntosPrincipales  // { id, marca, nombre, todasPiezas, todosBulones, caja, largo, armado {alma, alas, alto} }
m.bulones       // { id, diametro, largo, calidad, cant, unidades [{ c: [x,y,z], eje }], une [{ conjunto, piezas }] }
m.propiedades(id), m.niveles(), m.grillas(), m.cabecera(), m.unidades()
```
