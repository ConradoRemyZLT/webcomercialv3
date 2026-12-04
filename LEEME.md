# Web Comercial v3 · cómo trabajamos

Carpeta de trabajo de la **herramienta interna de presentaciones a demanda de ZLT**: un director escribe el objetivo de la reunión («quiero invertir en Vaca Muerta», «quiero alquilar una nave») y la página arma la presentación con los proyectos que corresponden, sus datos, medios, mapa y una figura isométrica de cada activo. Al terminar se exporta a PDF para mandar después de la reunión.

Es de uso interno. No se publica ni se comparte por link.

Este LEEME es para que cualquiera del equipo (y su Claude) pueda sumarse sin que nadie le explique de palabra. Si algo de lo que hacemos cambia, se corrige acá.

## Qué hay en esta carpeta

| Ruta | Qué es |
|---|---|
| `presentaciones-v1\` | **La herramienta** (versión vigente). Adentro: `sitio\` (lo que se abre), `trabajo\` (modelos de figuras, pruebas, herramientas) y `ENTREGA.md` (el detalle técnico completo) |
| `LEEME.md` | Este archivo: la puerta de entrada. Reglas, estructura, nomenclatura y el registro de cambios de la carpeta |
| `TABLERO.md` | Quién tiene qué, en qué estado está cada figura y qué decisiones esperan a Manuel |
| `docs\bitacoras\` | Un archivo por día con lo que se hizo, lo que quedó a medias y lo que se aprendió |
| `docs\aprendizajes\` | Registro de aprendizajes de ingeniería, arquitectura y programación (leer su `LEEME.md`) |
| `docs\decisiones\` | Decisiones tomadas que hay que revisar, con su criterio y cómo se revierten |
| `docs\propuestas\` | Propuestas escritas que esperan una decisión (por ejemplo, el acceso interno) |
| `archivo\web-v9\`, `archivo\web-v10\` | Material anterior a esta herramienta (webs v9 y v10, su resumen y el prompt original). No se modifica |
| `_referencias\web_v10\` | Referencia v10 descomprimida (solo lectura): de ahí sale el nivel de detalle que se espera de las figuras. **No se mueve:** la lee `trabajo\herramientas\extraer_figura_nodo_flex.pl` por su ruta |
| `modelado_3D\` | Modelo 3D de la nave de Nodo con Blender. Es un trabajo aparte, con su propio `README.md` y sus propias reglas |

Al lado de esta carpeta está `REPO WEB ZLT V2\`: es la web publicada de ZLT y **es solo lectura**. De ahí salen textos, logos, fotos, brochures y marca.

## Estructura y nomenclatura

La carpeta se ordenó el 20/11/2026 (ver «Registro de cambios», al final). Desde ese día vale esto:

**Estructura.** La raíz tiene solo los dos documentos de entrada (`LEEME.md`, `TABLERO.md`) y una carpeta por función:

```
Web_Comercial_v3\
├─ LEEME.md                                  puerta de entrada y registro de cambios
├─ TABLERO.md                                estado del trabajo
├─ presentaciones-v1\                        la herramienta (versión vigente)
│  ├─ sitio\                                 lo que se abre: css, js, figuras, fuentes, img
│  ├─ trabajo\                               figuras-fuente, herramientas, pruebas, auditorias, _anteriores
│  └─ ENTREGA.md                             detalle técnico
├─ docs\                                     todo lo escrito: bitacoras, aprendizajes, decisiones, propuestas
├─ archivo\                                  versiones anteriores, solo lectura
├─ _referencias\                             material de consulta que el código lee, solo lectura
└─ modelado_3D\                              trabajo aparte
```

**Nomenclatura** (para todo lo que se cree de acá en más):

| Qué | Regla | Ejemplo |
|---|---|---|
| Carpetas y documentos | Minúsculas, palabras unidas con guion, sin espacios, tildes ni ñ | `docs\bitacoras\`, `web-v10\` |
| Modelos de figuras | El id de la ficha, con guiones | `zlt-partners.mjs` |
| Herramientas y pruebas (código) | Minúsculas con guion bajo, verbo primero | `probar_todo.mjs`, `revisar_laminas.mjs` |
| Fechas | ISO 8601 (`AAAA-MM-DD`), siempre al principio del nombre: así se ordenan solas | `2026-11-20.md`, `2026-11-20_indice\` |
| Documento con fecha | `AAAA-MM-DD_tema-en-pocas-palabras.md` | `2026-11-18_giro-de-vistas-alamos.md` |
| Documentos de entrada | En mayúsculas y en la raíz de su carpeta, como `README` y `CHANGELOG` | `LEEME.md`, `TABLERO.md`, `ENTREGA.md` |
| Versiones de la herramienta | `presentaciones-vN\`: carpeta nueva por versión, no se pisa la anterior (regla 6). La fecha va en el registro de cambios, no en el nombre | `presentaciones-v2\` |
| Prefijo `_` | Carpeta que no es trabajo propio: consulta o copia previa. No se edita | `_referencias\`, `trabajo\_anteriores\` |
| Copia previa a un cambio | `trabajo\_anteriores\AAAA-MM-DD_tema\` | `trabajo\_anteriores\2026-11-20_indice\` |
| Pruebas de una herramienta | Mismo nombre más `_prueba`: el banco las corre solas | `ifc_prueba.mjs` |

Las normas de donde sale: **ISO 8601** para las fechas; nombres en minúsculas con guiones, como piden las guías de estilo de documentación de Google y de GitHub; raíz mínima con un documento de entrada y la documentación en `docs\`, que es la estructura usual de un repositorio; y **Keep a Changelog** para el registro de cambios (lo más nuevo arriba, agrupado en Agregado, Cambiado, Movido y Corregido).

**Excepciones a propósito.** Lo que ya existía conserva su nombre aunque no cumpla la regla, porque hay código y bitácoras que lo nombran: `Decisiones_prestadas_2026-11-19.md` aparece en comentarios de `sitio.css`, `zlt-partners.mjs` y `extraer_figura_nodo_flex.pl`. Las bitácoras anteriores al 20/11 no se reescriben: nombran las rutas viejas, y la tabla del registro dice dónde quedó cada cosa.

## Cómo abrir la herramienta

Doble clic en `presentaciones-v1\Abrir presentaciones.bat`. Levanta un servidor local y abre `http://localhost:8770/`. No necesita internet salvo para el mapa, los videos y los recorridos.

## Reglas (valen para todos)

1. **`REPO WEB ZLT V2` y las bibliotecas técnicas son solo lectura.** Todo lo nuevo va dentro de `Web_Comercial_v3`.
2. **No se inventa nada.** Textos, datos, precios y disponibilidad salen de una fuente. Lo que la fuente deja abierto se muestra como «Disponibilidad a consultar» o «Modalidad a confirmar».
3. **Confidencial:** nada de precios, montos, porcentajes de avance de obra, socios ni condiciones comerciales en las figuras. De cómputos y pliegos, solo tareas y cantidades.
4. **Nada sale de la máquina.** No se sube, publica ni manda nada. Las figuras son SVG hechas con el kit de anatomy: no se usan generadores de imágenes.
5. **Las figuras se dibujan desde los planos.** Plantas, cortes, vistas, implantaciones y fotos de obra. El brochure es apoyo, no fuente de medidas. Lo que no está en un plano se lista como deducido o sin dato; no se dibuja como si estuviera.
6. **No se pisa una versión.** Un cambio grande va en una carpeta nueva (`presentaciones-v2\`).
7. **Una sola fuente de datos:** `sitio\js\catalogo.js` para las fichas y `sitio\js\reglas.js` para cómo se interpreta lo que escribe el director.

## Cómo trabajamos

1. **Antes de empezar:** leer `TABLERO.md` y la última bitácora.
2. **Anotarse:** poner el nombre en la fila del tablero que se va a tomar y guardar. Si la fila ya tiene nombre, no se toca sin hablar con esa persona.
3. **Trabajar solo en los archivos propios** (ver «Cómo nos dividimos»).
4. **Verificar antes de dar algo por hecho:** cada cosa tiene su control (abajo). «Hecho» significa verificado mirando el resultado, no «ya lo escribí».
5. **Al cortar, aunque sea a medias:** escribir la bitácora del día y actualizar el tablero.

### Controles

| Qué se tocó | Control |
|---|---|
| Una figura | `node armar.mjs <modelo>` sin errores, `lines.mjs` del kit en «line ends: 0» y «console: clean», capturas en `trabajo\pruebas\figuras\` y **mirarlas** contra los planos |
| El catálogo o las reglas | Abrir `trabajo\pruebas\motor.html` (debe decir «TODO BIEN») y correr `trabajo\herramientas\verificar_textos.pl` |
| La vista o el PDF | Probar los cinco casos de `ENTREGA.md` en el navegador y generar un PDF de ejemplo |

### Banco de pruebas

Después de cualquier cambio, doble clic en `presentaciones-v1\Probar todo.bat`. Revisa el entorno de la PC y corre todas las pruebas (sintaxis, datos de las figuras, control de líneas, montaje en el navegador y buscador). Tiene que terminar en «TODO BIEN». Con `--rapido` tarda segundos.

## Cómo nos dividimos

La unidad de trabajo es **la figura**: cada una tiene su modelo propio y no depende de las demás.

- **Archivos de una figura** (los toca solo quien la tiene): `trabajo\figuras-fuente\<modelo>.mjs`, `sitio\figuras\<id>.js` (lo genera el armador), `trabajo\pruebas\lineas\<id>.html`, `trabajo\pruebas\figuras\<id>_*`.
- **Archivos compartidos** (los toca una sola persona por vez, avisando antes en la bitácora):
  - `trabajo\figuras-fuente\comun.mjs` y `armar.mjs`: herramientas de todas las figuras. Si a una figura le falta un ayudante, se define dentro de su modelo.
  - `sitio\js\figura.js` y `sitio\css\figura.css`: el componente que muestra las figuras. Una figura nueva se da de alta agregando su id en `ZLTFigura.ids`.
  - `sitio\js\catalogo.js`, `reglas.js`, `motor.js`, `sitio.js`, `sitio\css\sitio.css`, `ENTREGA.md`.
- **OneDrive:** la carpeta se sincroniza. Si dos personas guardan el mismo archivo aparece una copia con el nombre de la máquina; por eso un archivo, una persona. Si aparece una copia en conflicto, se avisa y se resuelve a mano, sin borrar ninguna.
- **Quién reparte:** Manuel. Nadie toma una tarea por cuenta propia; cuando Manuel la asigna, se anota el nombre en el tablero.
- **Cómo conviene repartir:** Lo natural es repartir por proyecto (por ejemplo, residenciales por un lado y parques y logística por otro), así cada uno abre siempre las mismas bibliotecas de planos.

## Qué necesita cada PC

- Windows con Chrome, Git Bash y PowerShell.
- **Node** (se usa la versión 26; sirve cualquier versión reciente).
- **El kit de anatomy** (plugin de diseño de ZLT para Claude). La carpeta del kit cambia en cada máquina: si el armador no lo encuentra, indicar la ruta con la variable de entorno `ANATOMY_KIT` (carpeta que contiene `kit\` y `scripts\`).
- Las bibliotecas técnicas sincronizadas en `C:\Users\<usuario>\zt-soma.com\` (`Alamos - Documentos`, `Nodo Cordoba - Documentos`, `Parque Industrial Añelo - Documentos`, etc.), que es donde están los planos.
- No hace falta Python. Para ver un plano en PDF como imagen: `trabajo\herramientas\pdf2png.ps1`.

## Si trabajás con Claude

- La memoria de Claude es de cada usuario: **lo que Claude de Manuel sabe, el tuyo no lo sabe.** Por eso las reglas viven en este LEEME. Al empezar una sesión, pedile que lea este archivo, `TABLERO.md`, la última bitácora y, si va a dibujar, `trabajo\figuras-fuente\LEEME_figuras.md`.
- Para una figura alcanza con decirle cuál y que siga `LEEME_figuras.md`: ahí está el método completo, las fuentes a buscar, lo aprendido y los controles.
- Si usa subagentes, que los lance con el modelo **Opus** y de a pocos (tres por vez): una tanda de seis con el modelo grande agotó el límite de uso de la organización y no dejó nada terminado.
- Al cerrar, pedile que escriba la bitácora y actualice el tablero.

## Registro de aprendizajes

Todo lo que se aprende de ingeniería, arquitectura, documentación de obra y programación mientras se trabaja acá se deja escrito en `docs\aprendizajes\` (leer su `LEEME.md`: formato, qué va y qué no). Lo pidió Manuel el 17/11/2026: de ahí van a salir skills para arquitectos e ingenieros. `docs\aprendizajes\INDICE.md` lista las skills candidatas. La bitácora cuenta qué se hizo; el registro guarda lo que sirve la próxima vez.

## Bitácoras

Un archivo por día en `docs\bitacoras\AAAA-MM-DD.md`. Si dos personas trabajan el mismo día, cada una agrega su bloque con su nombre; no se reescribe lo del otro. Formato:

```markdown
# AAAA-MM-DD

## Nombre

**Hecho** (verificado): …
**A medias:** … (qué falta y dónde quedó)
**Archivos compartidos que toqué:** …
**Aprendido:** … (lo que le ahorraría tiempo al próximo)
**Para decidir (Manuel):** …
```

## Dónde está el detalle

- `presentaciones-v1\ENTREGA.md`: cómo se usa la herramienta en una reunión, estructura, mantenimiento, fuentes, modalidades por ficha, pruebas, diferencias con la web publicada y pendientes.
- `presentaciones-v1\trabajo\figuras-fuente\LEEME_figuras.md`: cómo se hace una figura.

## Registro de cambios de la carpeta

Formato [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/): lo más nuevo arriba. Acá se anota **todo cambio de estructura** (mover, renombrar, crear o borrar carpetas y archivos de la raíz). El trabajo de cada día va en `docs\bitacoras\`.

### 2026-12-04 · `presentaciones-v2\` (Conra, con Claude)

Regla 6: los cambios de Conra van en una carpeta nueva y **`presentaciones-v1\` no se tocó**.

**Agregado**

- `presentaciones-v2\` con copias de `presentaciones-v1\sitio\`, `presentaciones-v1\trabajo\herramientas\` y `Abrir presentaciones.bat` (mismos archivos y tamaños, comprobado).
- En la v2 cambian `sitio\css\sitio.css`, `sitio\css\figura.css`, `sitio\js\sitio.js` y `sitio\js\figura.js`, y se suma `sitio\img\comercializadoras\` (10 logos del design system de ZLT). Detalle en `docs\bitacoras\2026-12-04.md`.

**No se copió:** `trabajo\pruebas\`, `trabajo\figuras-fuente\` ni `Probar todo.bat`: el banco sigue corriendo sobre la v1. Para correrlo sobre la v2 hay que copiar esas carpetas.

### 2026-11-20 · Orden de la carpeta (Claudio, con Claude)

Pedido de Claudio. No se borró ningún archivo y no se cambió el contenido de ninguno de los movidos: solo cambiaron de lugar. Después de mover, `Probar todo.bat` terminó en «TODO BIEN».

**Movido**

| Antes (en la raíz) | Ahora |
|---|---|
| `2026-11-16_ZLT-Presentaciones_Web_v1\` | `presentaciones-v1\` (renombrada; adentro no cambió nada) |
| `Bitacoras\` | `docs\bitacoras\` |
| `Aprendizajes\` | `docs\aprendizajes\` |
| `Decisiones_prestadas_2026-11-19.md` | `docs\decisiones\Decisiones_prestadas_2026-11-19.md` |
| `Acceso_interno_propuesta_2026-11-19.md` | `docs\propuestas\Acceso_interno_propuesta_2026-11-19.md` |
| `ZLT_web_v9.zip` | `archivo\web-v9\ZLT_web_v9.zip` |
| `ZLT_web_v9_resumen_para_Conra.md` | `archivo\web-v9\ZLT_web_v9_resumen_para_Conra.md` |
| `ZLT_web_v10.zip` | `archivo\web-v10\ZLT_web_v10.zip` |
| `ZLT_web_v10_referencia.zip` | `archivo\web-v10\ZLT_web_v10_referencia.zip` |
| `ZLT_web_v10\` | `archivo\web-v10\ZLT_web_v10\` |
| `Prompt_Code_anatomy_web_comercial.md` | `archivo\web-v10\Prompt_Code_anatomy_web_comercial.md` |

**Agregado**

- Carpetas `docs\` (con `bitacoras`, `aprendizajes`, `decisiones`, `propuestas`) y `archivo\` (con `web-v9`, `web-v10`).
- En este LEEME: las secciones «Estructura y nomenclatura» y «Registro de cambios de la carpeta».

**Cambiado** (solo rutas dentro del texto, para que apunten al lugar nuevo)

- `LEEME.md`: tabla «Qué hay en esta carpeta», la regla 6 y todas las rutas.
- `TABLERO.md`: 4 rutas a `docs\`.
- `presentaciones-v1\ENTREGA.md`: 2 rutas.
- `presentaciones-v1\trabajo\herramientas\probar_todo.mjs`: 1 ruta en un comentario.
- `presentaciones-v1\trabajo\figuras-fuente\LEEME_figuras.md`: 3 rutas (renglones 16, 104 y 122). Es el único archivo de la carpeta de figuras que se editó, y solo en esas rutas; lo pidió Claudio.

**No se tocó**

- `modelado_3D\` y `.mypy_cache\` (trabajo aparte, en curso).
- `_referencias\web_v10\`: `extraer_figura_nodo_flex.pl` la lee por la ruta `..\..\..\_referencias\web_v10`. Renombrar la herramienta no la afecta porque sigue a la misma profundidad.
- Todo lo de adentro de `presentaciones-v1\`: `sitio\`, `trabajo\` y los modelos de las figuras quedaron como estaban. El código usa rutas relativas, por eso el cambio de nombre no rompe nada.
- Las bitácoras del 16 al 19/11: son registro histórico y nombran las rutas viejas. Usar la tabla de arriba.

**Quedó apuntando a rutas viejas** (a propósito, para no editar archivos de figuras)

- `presentaciones-v1\trabajo\auditorias\auditoria_nodo_2026-11-18.md`: renglón 48 (`Aprendizajes\`).
- Comentarios «ver Decisiones_prestadas_2026-11-19.md» en `sitio.css`, `zlt-partners.mjs` y `extraer_figura_nodo_flex.pl`: el archivo conserva el nombre, ahora está en `docs\decisiones\`.

**Para tener en cuenta**

- Quien tenga la carpeta abierta en otra PC: cerrar la herramienta y dejar que OneDrive termine de sincronizar antes de seguir. Si alguien guarda en una ruta vieja, OneDrive vuelve a crear esa carpeta: se mueve el archivo al lugar nuevo y se borra la carpeta vacía.
- Accesos directos a `Abrir presentaciones.bat` o `Probar todo.bat` hechos antes del 20/11: hay que rehacerlos desde `presentaciones-v1\`.
- Para deshacer: mover cada cosa de la columna «Ahora» a la columna «Antes» y volver atrás las rutas de la lista «Cambiado».
