@echo off
setlocal
cd /d "%~dp0"
set "BROWSER=%~1"
if "%BROWSER%"=="" set "BROWSER=auto"
set "NGROK=%~2"
if "%NGROK%"=="" set "NGROK=on"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js no esta disponible en PATH.
  echo Instala Node 20+ o abre una terminal donde el comando "node" funcione.
  pause
  exit /b 1
)
where npm >nul 2>nul
if errorlevel 1 (
  echo npm no esta disponible en PATH.
  echo Instala Node.js completo ^(incluye npm^) y vuelve a intentar.
  pause
  exit /b 1
)

echo Iniciando CRM (API + ngrok + Web) navegador: %BROWSER% / ngrok: %NGROK%
node iniciar-crm-auto.js --browser %BROWSER% --ngrok %NGROK%
