# Banco de pruebas · 2026-12-04 15:12

Comando: `node trabajo/herramientas/probar_todo.mjs `

**FALLAS: 23**

| Grupo | Bien | Total |
|---|---|---|
| sintaxis | 31 | 31 |
| herramientas | 1 | 1 |
| figura | 14 | 14 |
| coherencia | 3 | 3 |
| lineas | 21 | 25 |
| navegador | 0 | 14 |
| motor | 0 | 1 |
| presentacion | 0 | 3 |
| laminas | 0 | 1 |
| sincronia | 13 | 13 |

## Fallas

- **lineas · zlt-partners--v1:**     at listOnTimeout (node:internal/timers:605:17) |     at process.processTimers (node:internal/timers:541:7)
- **lineas · zlt-partners--v2:**     at listOnTimeout (node:internal/timers:605:17) |     at process.processTimers (node:internal/timers:541:7)
- **lineas · zlt-partners--v3:**     at listOnTimeout (node:internal/timers:605:17) |     at process.processTimers (node:internal/timers:541:7)
- **lineas · zlt-partners:**     at listOnTimeout (node:internal/timers:605:17) |     at process.processTimers (node:internal/timers:541:7)
- **navegador · alamos-club (3 casos):** terminada: la página no cargó; paso 18: la página no cargó; explotada: la página no cargó
- **navegador · alamos-de-anelo (8 casos):** terminada: la página no cargó; paso 17: la página no cargó; explotada: la página no cargó; terminada, vista 2: la página no cargó; terminada, vista 3: la página no cargó; terminada, vista 4: la página no cargó; paso 17, vista 4: la página no cargó; explotada, vista 4: la página no cargó
- **navegador · anelo-plaza-shopping (3 casos):** terminada: la página no cargó; paso 15: la página no cargó; explotada: la página no cargó
- **navegador · condo-funes (3 casos):** terminada: la página no cargó; paso 15: la página no cargó; explotada: la página no cargó
- **navegador · lumina-funes (3 casos):** terminada: la página no cargó; paso 16: la página no cargó; explotada: la página no cargó
- **navegador · nodo-flex (3 casos):** terminada: la página no cargó; paso 16: la página no cargó; explotada: la página no cargó
- **navegador · nodo (8 casos):** terminada: la página no cargó; paso 15: la página no cargó; explotada: la página no cargó; terminada, vista 2: la página no cargó; terminada, vista 3: la página no cargó; terminada, vista 4: la página no cargó; paso 15, vista 4: la página no cargó; explotada, vista 4: la página no cargó
- **navegador · onix (3 casos):** terminada: la página no cargó; paso 18: la página no cargó; explotada: la página no cargó
- **navegador · parque-industrial-minero (3 casos):** terminada: la página no cargó; paso 15: la página no cargó; explotada: la página no cargó
- **navegador · pivm-service-center (3 casos):** terminada: la página no cargó; paso 15: la página no cargó; explotada: la página no cargó
- **navegador · pivm (8 casos):** terminada: la página no cargó; paso 17: la página no cargó; explotada: la página no cargó; terminada, vista 2: la página no cargó; terminada, vista 3: la página no cargó; terminada, vista 4: la página no cargó; paso 17, vista 4: la página no cargó; explotada, vista 4: la página no cargó
- **navegador · plazas-usa (3 casos):** terminada: la página no cargó; paso 17: la página no cargó; explotada: la página no cargó
- **navegador · zlt-home (3 casos):** terminada: la página no cargó; paso 18: la página no cargó; explotada: la página no cargó
- **navegador · zlt-partners (8 casos):** terminada: la página no cargó; paso 17: la página no cargó; explotada: la página no cargó; terminada, vista 2: la página no cargó; terminada, vista 3: la página no cargó; terminada, vista 4: la página no cargó; paso 17, vista 4: la página no cargó; explotada, vista 4: la página no cargó
- **motor · trabajo/pruebas/motor.html:** la página no cargó
- **presentacion · caso «vivo»:** la página de prueba no terminó
- **presentacion · caso «viejo»:** la página de prueba no terminó
- **presentacion · caso «roto»:** la página de prueba no terminó
- **laminas · revisión:** FALLA: la página de revisión no terminó en 1366×768

## Detalle

- bien · sintaxis · sitio\js\catalogo.js
- bien · sintaxis · sitio\js\figura.js
- bien · sintaxis · sitio\js\leaflet.js
- bien · sintaxis · sitio\js\motor.js
- bien · sintaxis · sitio\js\reglas.js
- bien · sintaxis · sitio\js\sitio.js
- bien · sintaxis · trabajo\figuras-fuente\alamos-club.mjs
- bien · sintaxis · trabajo\figuras-fuente\alamos.mjs
- bien · sintaxis · trabajo\figuras-fuente\anelo-plaza.mjs
- bien · sintaxis · trabajo\figuras-fuente\armar.mjs
- bien · sintaxis · trabajo\figuras-fuente\comun.mjs
- bien · sintaxis · trabajo\figuras-fuente\condo-funes.mjs
- bien · sintaxis · trabajo\figuras-fuente\lumina-funes.mjs
- bien · sintaxis · trabajo\figuras-fuente\nodo.mjs
- bien · sintaxis · trabajo\figuras-fuente\onix.mjs
- bien · sintaxis · trabajo\figuras-fuente\parque-minero.mjs
- bien · sintaxis · trabajo\figuras-fuente\pivm.mjs
- bien · sintaxis · trabajo\figuras-fuente\plazas-usa.mjs
- bien · sintaxis · trabajo\figuras-fuente\service-center.mjs
- bien · sintaxis · trabajo\figuras-fuente\zlt-home.mjs
- bien · sintaxis · trabajo\figuras-fuente\zlt-partners.mjs
- bien · sintaxis · trabajo\herramientas\comparar_figura.mjs
- bien · sintaxis · trabajo\herramientas\entorno.mjs
- bien · sintaxis · trabajo\herramientas\ifc.mjs
- bien · sintaxis · trabajo\herramientas\ifc_lector.mjs
- bien · sintaxis · trabajo\herramientas\ifc_prueba.mjs
- bien · sintaxis · trabajo\herramientas\parchar.mjs
- bien · sintaxis · trabajo\herramientas\plano.mjs
- bien · sintaxis · trabajo\herramientas\probar_todo.mjs
- bien · sintaxis · trabajo\herramientas\revisar_entorno.mjs
- bien · sintaxis · trabajo\herramientas\revisar_laminas.mjs
- bien · herramientas · ifc_prueba.mjs (TODO BIEN)
- bien · figura · alamos-club
- bien · figura · alamos-de-anelo
- bien · figura · anelo-plaza-shopping
- bien · figura · condo-funes
- bien · figura · lumina-funes
- bien · figura · nodo-flex
- bien · figura · nodo
- bien · figura · onix
- bien · figura · parque-industrial-minero
- bien · figura · pivm-service-center
- bien · figura · pivm
- bien · figura · plazas-usa
- bien · figura · zlt-home
- bien · figura · zlt-partners
- bien · coherencia · lista de figuras de figura.js
- bien · coherencia · cada figura tiene ficha en el catálogo
- bien · coherencia · ninguna vista girada quedó sin dueño
- bien · lineas · alamos-club (0 extremos flotando de 11280)
- bien · lineas · alamos-de-anelo--v1 (0 extremos flotando de 5866)
- bien · lineas · alamos-de-anelo--v2 (0 extremos flotando de 6036)
- bien · lineas · alamos-de-anelo--v3 (0 extremos flotando de 6024)
- bien · lineas · alamos-de-anelo (0 extremos flotando de 5838)
- bien · lineas · anelo-plaza-shopping (0 extremos flotando de 972)
- bien · lineas · condo-funes (0 extremos flotando de 790)
- bien · lineas · lumina-funes (0 extremos flotando de 2342)
- bien · lineas · nodo--v1 (0 extremos flotando de 5520)
- bien · lineas · nodo--v2 (0 extremos flotando de 5220)
- bien · lineas · nodo--v3 (0 extremos flotando de 5180)
- bien · lineas · nodo (0 extremos flotando de 5564)
- bien · lineas · onix (0 extremos flotando de 3208)
- bien · lineas · parque-industrial-minero (0 extremos flotando de 2790)
- bien · lineas · pivm--v1 (0 extremos flotando de 11248)
- bien · lineas · pivm--v2 (0 extremos flotando de 11306)
- bien · lineas · pivm--v3 (0 extremos flotando de 11242)
- bien · lineas · pivm-service-center (0 extremos flotando de 1422)
- bien · lineas · pivm (0 extremos flotando de 11042)
- bien · lineas · plazas-usa (0 extremos flotando de 2808)
- bien · lineas · zlt-home (0 extremos flotando de 2998)
- FALLA · lineas · zlt-partners--v1
- FALLA · lineas · zlt-partners--v2
- FALLA · lineas · zlt-partners--v3
- FALLA · lineas · zlt-partners
- FALLA · navegador · alamos-club (3 casos)
- FALLA · navegador · alamos-de-anelo (8 casos)
- FALLA · navegador · anelo-plaza-shopping (3 casos)
- FALLA · navegador · condo-funes (3 casos)
- FALLA · navegador · lumina-funes (3 casos)
- FALLA · navegador · nodo-flex (3 casos)
- FALLA · navegador · nodo (8 casos)
- FALLA · navegador · onix (3 casos)
- FALLA · navegador · parque-industrial-minero (3 casos)
- FALLA · navegador · pivm-service-center (3 casos)
- FALLA · navegador · pivm (8 casos)
- FALLA · navegador · plazas-usa (3 casos)
- FALLA · navegador · zlt-home (3 casos)
- FALLA · navegador · zlt-partners (8 casos)
- FALLA · motor · trabajo/pruebas/motor.html
- FALLA · presentacion · caso «vivo»
- FALLA · presentacion · caso «viejo»
- FALLA · presentacion · caso «roto»
- FALLA · laminas · revisión
- bien · sincronia · alamos-club.mjs → alamos-club
- bien · sincronia · alamos.mjs → alamos-de-anelo, alamos-de-anelo--v1, alamos-de-anelo--v2, alamos-de-anelo--v3
- bien · sincronia · anelo-plaza.mjs → anelo-plaza-shopping
- bien · sincronia · condo-funes.mjs → condo-funes
- bien · sincronia · lumina-funes.mjs → lumina-funes
- bien · sincronia · nodo.mjs → nodo, nodo--v1, nodo--v2, nodo--v3
- bien · sincronia · onix.mjs → onix
- bien · sincronia · parque-minero.mjs → parque-industrial-minero
- bien · sincronia · pivm.mjs → pivm, pivm--v1, pivm--v2, pivm--v3
- bien · sincronia · plazas-usa.mjs → plazas-usa
- bien · sincronia · service-center.mjs → pivm-service-center
- bien · sincronia · zlt-home.mjs → zlt-home
- bien · sincronia · zlt-partners.mjs → zlt-partners, zlt-partners--v1, zlt-partners--v2, zlt-partners--v3
