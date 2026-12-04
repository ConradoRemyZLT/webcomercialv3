@echo off
rem Presentacion de prueba: ZLT Partners, nave de Gualeguaychu. Abre el sitio ya en modo presentacion.
rem Es el mismo sitio de "Abrir presentaciones.bat" con la busqueda "gualeguaychu": no es una copia.
rem Si el servidor local ya esta abierto, la ventana minimizada nueva se cierra sola y se usa el que esta.
start "ZLT Presentaciones (servidor local)" /min powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0trabajo\herramientas\servidor.ps1" -Port 8770 -Root "%~dp0sitio"
timeout /t 2 /nobreak >nul
start "" "http://localhost:8770/?q=gualeguaychu&vista=presentacion"
