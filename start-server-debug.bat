@echo off
REM start-server-debug.bat — versión de diagnóstico que registra la salida en start-log.txt
cd /d "%~dp0"
echo ===== Iniciando start-server-debug =====>start-log.txt
echo Carpeta actual: %CD%>>start-log.txt

echo Comprobando Node.js...>>start-log.txt
where node >>start-log.txt 2>&1
echo ERRORLEVEL after where node: %ERRORLEVEL%>>start-log.txt
if %ERRORLEVEL% NEQ 0 (
  echo Node.js no encontrado. Instale Node.js desde https://nodejs.org/ y vuelva a intentarlo.>>start-log.txt
  echo Node.js no encontrado. Instale Node.js desde https://nodejs.org/ y vuelva a intentarlo.
  echo -- Log completo en start-log.txt --
  type start-log.txt
  pause
  exit /b 1
)

echo node encontrado. Continuando...>>start-log.txt

if not exist package.json (
  echo Inicializando npm (package.json)...>>start-log.txt
  npm init -y >>start-log.txt 2>&1
  echo npm init returned %ERRORLEVEL%>>start-log.txt
)

if not exist node_modules\http-server (
  echo Instalando http-server localmente...>>start-log.txt
  npm install http-server --save-dev >>start-log.txt 2>&1
  echo npm install returned %ERRORLEVEL%>>start-log.txt
  if %ERRORLEVEL% NEQ 0 (
    echo Fallo al instalar http-server. Compruebe su conexion y permisos.>>start-log.txt
    echo Fallo al instalar http-server. Compruebe su conexion y permisos.
    echo -- Log completo en start-log.txt --
    type start-log.txt
    pause
    exit /b 1
  )
)

echo Iniciando http-server en el puerto 8000...>>start-log.txt
node node_modules\http-server\bin\http-server -p 8000 >>start-log.txt 2>&1
echo http-server returned %ERRORLEVEL%>>start-log.txt

echo -- Log completo en start-log.txt --
type start-log.txt
pause
