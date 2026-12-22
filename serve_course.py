"""Serve Mission 9 on loopback for embedded video playback."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import webbrowser

ROOT = Path(__file__).resolve().parent
HOST = "127.0.0.1:8765"


class CourseHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def send_head(self):
        path = Path(self.translate_path(self.path)).resolve()
        if self.headers.get("Host") != HOST or not (
            path == ROOT / "index.html" or
            any(path.is_relative_to(ROOT / folder) for folder in ("css", "js", "data", "assets"))
        ):
            self.send_error(404)
            return None
        return super().send_head()

    def list_directory(self, path):
        self.send_error(404)
        return None


if __name__ == "__main__":
    with ThreadingHTTPServer(("127.0.0.1", 8765), CourseHandler) as server:
        url = f"http://{HOST}/index.html#subjects/CN"
        print("Keep this window open while studying. Press Ctrl+C to stop.", url)
        webbrowser.open(url)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass
