#!/bin/bash
# fig.sh <consulta> <salida.png> [ancho] [alto] [espera_ms] [escala]
# Captura la página de prueba de figuras (trabajo/pruebas/figura.html) con Chrome sin ventana.
#   consulta: id=<figura>&fin=1&rm=1 | &paso=<i> | &modo=explotada&fin=1 | &modo=capas&fin=1&off=capa1,capa2 | &tira=1
#             &w=390 (ancho de la caja) | &ox=<px>&oy=<px> (corre la caja, para acercamientos con escala 4)
# Cada proceso que la use en paralelo debe tener su propio perfil: exportar FIG_PERFIL con una carpeta propia.
AQUI="$(cd "$(dirname "$0")" && pwd)"
D="$(cd "$AQUI/../.." && pwd)"
PERFIL="${FIG_PERFIL:-${TEMP:-/tmp}/zlt-fig-perfil}"
mkdir -p "$PERFIL"
"/c/Program Files/Google/Chrome/Application/chrome.exe" --headless=new --disable-gpu --no-first-run --hide-scrollbars --user-data-dir="$(cygpath -w "$PERFIL")" --allow-file-access-from-files --force-device-scale-factor="${6:-1}" --window-size="${3:-1440},${4:-760}" --virtual-time-budget="${5:-6000}" --screenshot="$(cygpath -w "$2")" "file:///$(cygpath -m "$D/trabajo/pruebas/figura.html")?$1" 2>&1 | grep -c written
