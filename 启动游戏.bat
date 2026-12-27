@echo off
chcp 65001 >nul
title La Settima Cartolina
cd /d "%~dp0"
if not exist "dist\index.html" (
  call npm install
  call npm run build
)
node tools\serve.mjs
pause
