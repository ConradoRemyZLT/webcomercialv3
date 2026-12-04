@echo off
rem Abre ZLT Presentaciones en el navegador con un servidor local (solo esta maquina).
rem Hace falta para que los videos de YouTube y el mapa se vean dentro de la presentacion.
rem En paralelo, actualiza la renta y la ocupacion de Alamos desde el Excel (no frena la apertura; si falla, quedan los datos anteriores).
start "ZLT - actualizar renta Alamos" /min powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0trabajo\herramientas\actualizar_renta_alamos.ps1"
start "ZLT Presentaciones (servidor local)" /min powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0trabajo\herramientas\servidor.ps1" -Port 8771 -Root "%~dp0sitio"
timeout /t 2 /nobreak >nul
start "" "http://localhost:8771/"
