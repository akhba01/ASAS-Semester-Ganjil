#!/usr/bin/env bash
set -e

echo "===================================================="
echo "  Menjalankan Server Utama Ujian SLB Putera Bangsa"
echo "===================================================="

if ! command -v node >/dev/null 2>&1; then
  echo "[ERROR] Node.js belum terpasang. Pasang Node.js LTS dari https://nodejs.org"
  exit 1
fi

if [ ! -d "node_modules" ]; then
  echo "Memasang paket aplikasi pertama kali..."
  npm install
fi

if [ ! -f "dist/index.html" ]; then
  echo "Menyiapkan aplikasi pertama kali..."
  npm run build
fi

if command -v open >/dev/null 2>&1; then
  (sleep 2 && open "http://localhost:3000") &
elif command -v xdg-open >/dev/null 2>&1; then
  (sleep 2 && xdg-open "http://localhost:3000") &
fi

echo "Jangan tutup terminal ini selama ujian berlangsung."
npm start
