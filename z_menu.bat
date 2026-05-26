@echo off
setlocal EnableExtensions EnableDelayedExpansion
cd /d "%~dp0"
set "NOME_PROJETO=pagina_teste_temas_v1"
set "ARQUIVO_ENV=config\servidor_dev.env"
set "PORTA=5190"
set "URL_LOCAL=http://localhost:5190"

if exist "%ARQUIVO_ENV%" (
  for /f "usebackq tokens=1,* delims==" %%A in ("%ARQUIVO_ENV%") do (
    if /i "%%A"=="PORTA" set "PORTA=%%B"
    if /i "%%A"=="URL_LOCAL" set "URL_LOCAL=%%B"
  )
)

:menu
cls
echo ==========================================
echo  %NOME_PROJETO%
echo ==========================================
echo Porta atual: %PORTA%
echo URL local: %URL_LOCAL%
echo Env: %ARQUIVO_ENV%
echo.
echo 1 - Instalar dependencias
echo 2 - Rodar projeto
echo 3 - Abrir VS Code
echo 4 - Opcoes Cloudflare
echo 0 - Sair
echo.
set /p OPCAO=Escolha uma opcao: 

if "%OPCAO%"=="1" call z_npm_install.bat
if "%OPCAO%"=="2" call z_run_dev.bat
if "%OPCAO%"=="3" call z_bat_vscode.bat
if "%OPCAO%"=="4" call bats\Cloudflare\Opcoes_Cloudflare.bat
if "%OPCAO%"=="0" exit /b 0
goto menu
