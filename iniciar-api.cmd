@echo off
setlocal
cd /d "%~dp0server"
echo Iniciando CRM Cafe API en http://localhost:4000 ...
echo (Para detenerla, cierra esta ventana o presiona Ctrl+C)
npm run start
