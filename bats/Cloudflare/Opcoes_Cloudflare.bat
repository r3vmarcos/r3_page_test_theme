@echo off
setlocal
cd /d "%~dp0\..\.."

:menu
cls
echo ==========================================
echo  Opcoes Cloudflare Pages
echo ==========================================
echo 1 - Instalar dependencias
echo 2 - Gerar build
echo 3 - Login Cloudflare Wrangler
echo 4 - Deploy Pages via Wrangler
echo 0 - Voltar
echo.
set /p OPCAO=Escolha uma opcao: 

if "%OPCAO%"=="1" npm install && pause
if "%OPCAO%"=="2" npm run build && pause
if "%OPCAO%"=="3" npx wrangler login && pause
if "%OPCAO%"=="4" npx wrangler pages deploy dist --project-name pagina-teste-temas-v1 && pause
if "%OPCAO%"=="0" exit /b 0
goto menu
