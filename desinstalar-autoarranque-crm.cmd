@echo off
setlocal

set "SHORTCUT_PATH=%APPDATA%\Microsoft\Windows\Start Menu\Programs\Startup\CRM Cafe - Inicio automatico.lnk"

if exist "%SHORTCUT_PATH%" (
  del /f /q "%SHORTCUT_PATH%"
  if errorlevel 1 (
    echo No se pudo eliminar el acceso directo de autoarranque.
    pause
    exit /b 1
  )
  echo Autoarranque eliminado.
) else (
  echo No habia autoarranque configurado.
)

pause
