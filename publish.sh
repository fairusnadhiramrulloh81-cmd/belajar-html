#!/usr/bin/env bash
# publish.sh — Memperbarui versi cache-busting lalu mengunggah perubahan ke GitHub Pages.
# Cara pakai: ./publish.sh "pesan perubahan Anda"

set -euo pipefail

COMMIT_MSG="${1:-Perbarui tampilan website $(date '+%Y-%m-%d %H:%M')}"
VERSION_TAG="$(date '+%Y%m%d%H%M%S')"

# Memperbarui parameter ?v=... pada index.html agar browser cepat memuat CSS & JS terbaru
python3 - "$VERSION_TAG" <<'PY'
import pathlib, re, sys
ver = sys.argv[1]
path = pathlib.Path("index.html")
text = path.read_text(encoding="utf-8")
text = re.sub(r'style\.css(\?v=[0-9]+)?', f'style.css?v={ver}', text)
text = re.sub(r'script\.js(\?v=[0-9]+)?', f'script.js?v={ver}', text)
path.write_text(text, encoding="utf-8")
PY

git add -A

if git diff --cached --quiet; then
    echo "Tidak ada perubahan baru untuk diunggah."
    exit 0
fi

git commit -m "$COMMIT_MSG"
git push origin main

echo ""
echo "Berhasil dipublikasikan ke GitHub!"
echo "Tautan publik (tunggu 1-2 menit untuk pembaruan GitHub Pages):"
echo "https://fairusnadhiramrulloh81-cmd.github.io/belajar-html/"
