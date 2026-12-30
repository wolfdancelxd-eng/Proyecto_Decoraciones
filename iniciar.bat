@echo off
title Aura Eventos - Dev Server
set "PATH=%~d0\NodejsPortable;%PATH%"
cd /d "%~dp0"

echo Iniciando Aura Eventos desde %~dp0 ...
echo Usando Node.js portable en %~d0\NodejsPortable
echo.

if not exist "node_modules" (
    echo No se encontro node_modules. Instalando dependencias...
    call npm install
    echo.
)

call npm run dev
pause