@echo off
rem Abre ZLT Presentaciones en el navegador con un servidor local (solo esta maquina).
rem Hace falta para que los videos de YouTube y el mapa se vean dentro de la presentacion.
start "ZLT Presentaciones (servidor local)" /min powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0trabajo\herramientas\servidor.ps1" -Port 8770 -Root "%~dp0sitio"
timeout /t 2 /nobreak >nul
start "" "http://localhost:8770/"
