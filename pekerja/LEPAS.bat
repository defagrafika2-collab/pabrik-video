@echo off
powershell -NoProfile -Command "Remove-Item ([Environment]::GetFolderPath('Startup')+'\Pabrik Video.lnk') -ErrorAction SilentlyContinue"
echo Pabrik Video tidak akan menyala otomatis lagi. Tutup jendelanya lalu hapus folder ini kalau sudah tidak dipakai.
pause
