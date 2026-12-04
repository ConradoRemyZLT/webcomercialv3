@echo off
rem Corre el banco de pruebas de ZLT Presentaciones y muestra el resultado. No abre puertos ni sale a la red.
rem Tarda unos minutos. Para una pasada de segundos: agregar --rapido al final de la linea de node.
cd /d "%~dp0"
echo Revisando el entorno...
node "trabajo\herramientas\revisar_entorno.mjs"
echo.
echo Corriendo el banco de pruebas (unos minutos)...
node "trabajo\herramientas\probar_todo.mjs" %*
echo.
echo El detalle quedo en trabajo\pruebas\banco_resultado.md
pause
