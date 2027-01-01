@echo off
title Amberlingo - servidor
cd /d "%~dp0"

rem Si el servidor ya esta abierto, solo abre el navegador.
curl -s -o nul http://localhost:4173/ && (start "" http://localhost:4173/ & exit /b)

if not exist node_modules call npm install
call npm run build || goto :error
echo.
echo  Amberlingo esta en http://localhost:4173
echo  Cierra esta ventana para apagar el servidor.
echo.
call npx vite preview --port 4173 --strictPort --open || goto :error
exit /b

:error
echo.
echo  No se pudo arrancar el servidor. Revisa el mensaje de arriba.
pause
