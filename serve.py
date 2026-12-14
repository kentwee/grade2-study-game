"""本机打开游戏：python3 serve.py （iPad 同一 WiFi 也要玩：python3 serve.py --lan）"""
import os, sys, functools, http.server, socket, threading, webbrowser
PORT = 8931  # 别改端口：进度记在浏览器里，换了端口等于换了一个存档
class H(http.server.SimpleHTTPRequestHandler):
    extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map,
                      ".js": "text/javascript", ".css": "text/css", ".mp3": "audio/mpeg", ".glb": "model/gltf-binary"}
    def log_message(self, *a): pass
lan = "--lan" in sys.argv
site = os.path.join(os.path.dirname(os.path.abspath(__file__)), "site")
s = http.server.ThreadingHTTPServer(("0.0.0.0" if lan else "127.0.0.1", PORT), functools.partial(H, directory=site))
print("游戏开着：http://localhost:%d  （关掉这个窗口就停了）" % PORT)
if lan:
    u = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    try:
        u.connect(("10.255.255.255", 1)); print("iPad 打开：http://%s:%d" % (u.getsockname()[0], PORT))
    except OSError:
        print("没查到本机局域网地址")
if "--no-open" not in sys.argv:
    threading.Timer(0.5, webbrowser.open, ["http://localhost:%d" % PORT]).start()
s.serve_forever()
