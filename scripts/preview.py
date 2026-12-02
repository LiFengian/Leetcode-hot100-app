"""Serve the packaged production build locally without npm dependencies."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from sys import argv

ROOT = Path(__file__).resolve().parent.parent / "dist"


class PreviewHandler(SimpleHTTPRequestHandler):
    extensions_map = {
        **SimpleHTTPRequestHandler.extensions_map,
        ".js": "text/javascript; charset=utf-8",
        ".webmanifest": "application/manifest+json; charset=utf-8",
    }

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)


if __name__ == "__main__":
    if not (ROOT / "index.html").is_file():
        raise SystemExit("Run npm run build to generate dist/index.html.")
    port = int(argv[1]) if len(argv) > 1 else 4173
    with ThreadingHTTPServer(("127.0.0.1", port), PreviewHandler) as server:
        print(f"Hot100 Lab: http://127.0.0.1:{port}/", flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass
