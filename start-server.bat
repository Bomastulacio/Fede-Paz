@echo off
REM start-server.bat — inicializa http-server localmente y lo ejecuta en el puerto 8000
REM Ejecutar con doble clic o desde CMD

cd /d "%~dp0"
echo Carpeta actual: %CD%

where node >nul 2>&1
if errorlevel 1 (
  echo Node.js no encontrado. Instale Node.js desde https://nodejs.org/ y vuelva a intentarlo.
  pause
  exit /b 1
)

if not exist package.json (
  echo Inicializando npm (package.json)...
  npm init -y
)

if not exist node_modules\http-server (
  echo Instalando http-server localmente...
  npm install http-server --save-dev
  if errorlevel 1 (
    echo Fallo al instalar http-server. Compruebe su conexion y permisos.
    pause
    exit /b 1
  )
)

echo Iniciando http-server en el puerto 8000...
node node_modules\http-server\bin\http-server -p 8000
