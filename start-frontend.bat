@echo off
cd /d "%~dp0frontend"
if not exist node_modules (
  echo Installing frontend packages...
  npm install
)
echo Starting Learnify React website...
npm run dev
pause
