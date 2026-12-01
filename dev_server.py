#!/usr/bin/env python3
"""
dev_server.py — Server Pengembangan Lokal dengan Live Reload Otomatis.
Saat file HTML, CSS, atau JS disimpan, halaman di Mac maupun HP (Wi-Fi sama)
akan otomatis memuat ulang dirinya tanpa perlu refresh manual.
"""

import http.server
import json
import os
import pathlib
import socket
import socketserver
import sys

PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8000
ROOT_DIR = pathlib.Path(__file__).resolve().parent
WATCH_EXTENSIONS = {".html", ".css", ".js"}

# Skrip kecil yang disisipkan otomatis saat halaman dibuka lewat server lokal
LIVE_RELOAD_SNIPPET = b"""
<script>
(function () {
    let lastVersion = null;
    async function checkUpdate() {
        try {
            const res = await fetch('/__live_version?t=' + Date.now(), { cache: 'no-store' });
            if (!res.ok) return;
            const data = await res.json();
            if (lastVersion === null) {
                lastVersion = data.version;
            } else if (data.version !== lastVersion) {
                window.location.reload();
            }
        } catch (err) {
            // Abaikan sementara jika koneksi terputus sejenak
        }
    }
    setInterval(checkUpdate, 800);
})();
</script>
</body>
"""


def get_latest_mtime() -> float:
    """Mengambil waktu ubah terbaru dari seluruh file HTML, CSS, dan JS."""
    latest = 0.0
    for path in ROOT_DIR.iterdir():
        if path.is_file() and path.suffix.lower() in WATCH_EXTENSIONS:
            mtime = path.stat().st_mtime
            if mtime > latest:
                latest = mtime
    return latest


def get_local_ip() -> str:
    """Mendapatkan alamat IP Wi-Fi lokal perangkat Mac."""
    try:
        sock = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        sock.connect(("8.8.8.8", 80))
        ip = sock.getsockname()[0]
        sock.close()
        return ip
    except OSError:
        return "127.0.0.1"


class LiveReloadHandler(http.server.SimpleHTTPRequestHandler):
    """Handler HTTP yang menonaktifkan cache dan menyisipkan skrip Live Reload."""

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT_DIR), **kwargs)

    def end_headers(self):
        # Mencegah browser HP/Mac menyimpan cache versi lama saat pengujian
        self.send_header("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0")
        self.send_header("Pragma", "no-cache")
        super().end_headers()

    def do_GET(self):
        clean_path = self.path.split("?", 1)[0]

        # Endpoint ringan untuk memeriksa apakah ada file yang baru disimpan
        if clean_path == "/__live_version":
            payload = json.dumps({"version": get_latest_mtime()}).encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(payload)))
            self.end_headers()
            self.wfile.write(payload)
            return

        # Sisipkan skrip Live Reload hanya saat menyajikan halaman utama HTML
        if clean_path in ("/", "/index.html"):
            index_file = ROOT_DIR / "index.html"
            if index_file.is_file():
                content = index_file.read_bytes()
                if b"</body>" in content:
                    content = content.replace(b"</body>", LIVE_RELOAD_SNIPPET, 1)
                else:
                    content += LIVE_RELOAD_SNIPPET

                self.send_response(200)
                self.send_header("Content-Type", "text/html; charset=utf-8")
                self.send_header("Content-Length", str(len(content)))
                self.end_headers()
                self.wfile.write(content)
                return

        super().do_GET()

    def log_message(self, format, *args):
        # Mempersingkat log terminal agar tetap rapi
        pass


class ReusableThreadingServer(socketserver.ThreadingMixIn, socketserver.TCPServer):
    allow_reuse_address = True
    daemon_threads = True


if __name__ == "__main__":
    os.chdir(ROOT_DIR)
    local_ip = get_local_ip()
    with ReusableThreadingServer(("0.0.0.0", PORT), LiveReloadHandler) as httpd:
        print(f"Live Reload Server aktif:")
        print(f"  - Di Mac ini : http://localhost:{PORT}")
        print(f"  - Di HP/Lain : http://{local_ip}:{PORT}")
        print("Setiap kali index.html, style.css, atau script.js disimpan, browser otomatis refresh.")
        sys.stdout.flush()
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nServer dihentikan.")
