@echo off
setlocal EnableExtensions EnableDelayedExpansion
cd /d "%~dp0"

set "ARQUIVO_ENV=config\servidor_dev.env"
if not exist "%ARQUIVO_ENV%" (
  echo Arquivo %ARQUIVO_ENV% nao encontrado.
  pause
  exit /b 1
)

for /f "usebackq tokens=1,* delims==" %%A in ("%ARQUIVO_ENV%") do (
  if /i "%%A"=="HOST" set "HOST=%%B"
  if /i "%%A"=="PORTA" set "PORTA=%%B"
  if /i "%%A"=="URL_LOCAL" set "URL_LOCAL=%%B"
)

if "%HOST%"=="" set "HOST=localhost"
if "%PORTA%"=="" set "PORTA=5190"
if "%URL_LOCAL%"=="" set "URL_LOCAL=http://%HOST%:%PORTA%"

echo Rodando projeto em %URL_LOCAL%
npm run dev -- --host %HOST% --port %PORTA% --strictPort --open %URL_LOCAL%
pause
