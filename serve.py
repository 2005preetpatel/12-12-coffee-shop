"""Tiny static server for the 12:12 site.

Serves this folder on port 4312. If that port is busy (an older run is still
alive), it walks up until it finds a free one instead of crashing.
"""
import http.server
import os
import socketserver

os.chdir(os.path.dirname(os.path.abspath(__file__)))
socketserver.TCPServer.allow_reuse_address = True

for port in range(4312, 4332):
    try:
        httpd = socketserver.TCPServer(("127.0.0.1", port), http.server.SimpleHTTPRequestHandler)
    except OSError:
        continue
    print("12:12 running at http://localhost:%d/" % port, flush=True)
    httpd.serve_forever()
    break
else:
    raise SystemExit("No free port in 4312-4331. Free one with: lsof -ti tcp:4312 | xargs kill")
