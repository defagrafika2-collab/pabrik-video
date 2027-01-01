@echo off
chcp 65001 >nul
title Pasang Pabrik Video
cd /d "%~dp0"
if not exist setelan.json (
  echo Ekstrak dulu seluruh isi zip, lalu jalankan PASANG.bat dari folder hasil ekstrak.
  pause
  exit /b 1
)
where node >nul 2>nul
if errorlevel 1 (
  echo Memasang Node.js...
  winget install -e --id OpenJS.NodeJS.LTS --accept-source-agreements --accept-package-agreements
  set "PATH=%PATH%;%ProgramFiles%\nodejs"
)
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js belum terpasang. Pasang dari https://nodejs.org lalu jalankan berkas ini lagi.
  pause
  exit /b 1
)
echo Mengunduh komponen, tunggu sebentar...
call npm install --omit=dev --no-audit --no-fund
if errorlevel 1 (
  echo Gagal mengunduh. Periksa internet lalu jalankan berkas ini lagi.
  pause
  exit /b 1
)
rem Jalan otomatis saat Windows menyala
powershell -NoProfile -ExecutionPolicy Bypass -Command "$s=(New-Object -ComObject WScript.Shell).CreateShortcut([Environment]::GetFolderPath('Startup')+'\Pabrik Video.lnk');$s.TargetPath='%~dp0JALANKAN.bat';$s.WorkingDirectory='%~dp0';$s.WindowStyle=7;$s.Save()"
echo.
echo Selesai. Perender sekarang berjalan di jendela lain, biarkan terbuka.
start "Pabrik Video" /min "%~dp0JALANKAN.bat"
pause
