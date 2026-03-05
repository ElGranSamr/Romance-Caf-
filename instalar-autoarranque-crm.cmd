@echo off
setlocal
cd /d "%~dp0"

set "STARTUP_DIR=%APPDATA%\Microsoft\Windows\Start Menu\Programs\Startup"
set "TARGET_VBS=%CD%\iniciar-crm-silencioso.vbs"
set "SHORTCUT_PATH=%STARTUP_DIR%\CRM Cafe - Inicio automatico.lnk"
set "ARGS=edge on"

echo Creando acceso directo de autoarranque en:
echo %SHORTCUT_PATH%

powershell -NoProfile -ExecutionPolicy Bypass -Command ^
  "$shell = New-Object -ComObject WScript.Shell; " ^
  "$shortcut = $shell.CreateShortcut('%SHORTCUT_PATH%'); " ^
  "$shortcut.TargetPath = '%TARGET_VBS%'; " ^
  "$shortcut.Arguments = '%ARGS%'; " ^
  "$shortcut.WorkingDirectory = '%CD%'; " ^
  "$shortcut.IconLocation = '%SystemRoot%\System32\shell32.dll,220'; " ^
  "$shortcut.Save();"

if errorlevel 1 (
  echo No se pudo crear el autoarranque.
  pause
  exit /b 1
)

echo Listo. El CRM se abrira automaticamente al iniciar sesion en Windows en modo silencioso.
echo Para quitarlo, ejecuta: desinstalar-autoarranque-crm.cmd
pause
