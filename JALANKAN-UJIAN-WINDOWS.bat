@echo off
title Server Ujian SLB Putera Bangsa (WiFi LAN)
echo ====================================================
echo   Menjalankan Server Utama Ujian SLB Putera Bangsa
echo ====================================================
echo.

where node >nul 2>nul
if %errorlevel% neq 0 (
  echo [ERROR] Node.js belum terpasang di laptop ini.
  echo Silakan unduh dan pasang Node.js LTS dari https://nodejs.org
  pause
  exit /b 1
)

if not exist "node_modules" (
  echo Memasang paket aplikasi pertama kali...
  call npm install
)

if not exist "dist\index.html" (
  echo Menyiapkan aplikasi pertama kali...
  call npm run build
)

echo.
echo Membuka browser laptop guru di http://localhost:3000 ...
start "" http://localhost:3000
echo.
echo Jangan tutup jendela ini selama ujian berlangsung!
echo Alamat WiFi untuk komputer murid akan muncul di bawah ini:
echo.
call npm start
pause
