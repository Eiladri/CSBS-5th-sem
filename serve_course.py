"""Serve Mission 9 on loopback for embedded video playback."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import re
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
            any(path.is_relative_to(ROOT / folder) for folder in ("css", "js", "data", "assets", "drafts"))
        ):
            self.send_error(404)
            return None
        wanted = re.fullmatch(r"bytes=(\d+)-(\d*)", self.headers.get("Range", ""))
        if not wanted or not path.is_file():
            return super().send_head()
        # A browser can only jump inside a long lecture when it may ask for part of the file.
        size = path.stat().st_size
        start = int(wanted[1])
        end = min(int(wanted[2] or size - 1), size - 1)
        if start > end:
            self.send_response(416)
            self.send_header("Content-Range", f"bytes */{size}")
            self.send_header("Content-Length", "0")
            self.end_headers()
            return None
        source = path.open("rb")
        source.seek(start)
        self.left = end - start + 1
        self.send_response(206)
        self.send_header("Content-Type", self.guess_type(str(path)))
        self.send_header("Accept-Ranges", "bytes")
        self.send_header("Content-Range", f"bytes {start}-{end}/{size}")
        self.send_header("Content-Length", str(self.left))
        self.end_headers()
        return source

    def copyfile(self, source, outputfile):
        left = getattr(self, "left", None)
        self.left = None
        if left is None:
            return super().copyfile(source, outputfile)
        try:
            while left and (part := source.read(min(left, 262144))):
                outputfile.write(part)
                left -= len(part)
        except ConnectionError:
            self.close_connection = True  # The viewer skipped or left.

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
