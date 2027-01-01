@echo off
chcp 65001 >nul
title Pabrik Video - jangan ditutup
cd /d "%~dp0"
set "PATH=%PATH%;%ProgramFiles%\nodejs"
:ulang
node pekerja.js
if %errorlevel%==0 exit /b
timeout /t 30 >nul
goto ulang
