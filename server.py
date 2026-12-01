#!/usr/bin/env python3
"""
おさかにゃ釣り ── サイネージ用ローカルサーバー

使い方
  Windows : start-game.bat をダブルクリック
  Mac     : start-game.command をダブルクリック
  （どちらも中で「python server.py」を動かしているだけです）

  起動するとブラウザで http://localhost:8000/game/ が開きます。
  この画面で遊ぶと、ランキング（プレイ記録）が
      game/data/ranking.json
  にファイルとして保存され、ブラウザを閉じても・PCを再起動しても残ります。

  リセット：ゲームのタイトル画面で R キーを3秒長押し（または URL の最後に ?reset）
            消す前の記録は game/data/ranking-backup-日時.json として残ります。

  終了：この黒い画面（ターミナル）を閉じる。

必要なもの：Python 3（追加のインストールは不要）
"""
import datetime
import http.server
import json
import os
import re
import sys
import threading
import webbrowser

ROOT = os.path.dirname(os.path.abspath(__file__))
DATA_DIR = os.path.join(ROOT, "game", "data")
RANK_FILE = os.path.join(DATA_DIR, "ranking.json")
PORT = int(os.environ.get("PORT", "8000"))
lock = threading.Lock()


def load():
    try:
        with open(RANK_FILE, encoding="utf-8") as f:
            data = json.load(f)
        return data if isinstance(data, list) else []
    except FileNotFoundError:
        return []
    except (ValueError, OSError):
        # broken file: keep it aside instead of silently overwriting it
        stamp = datetime.datetime.now().strftime("%Y%m%d-%H%M%S")
        try:
            os.replace(RANK_FILE, os.path.join(DATA_DIR, f"ranking-broken-{stamp}.json"))
        except OSError:
            pass
        return []


def save(entries):
    os.makedirs(DATA_DIR, exist_ok=True)
    tmp = RANK_FILE + ".tmp"
    with open(tmp, "w", encoding="utf-8") as f:
        json.dump(entries, f, ensure_ascii=False, indent=1)
    os.replace(tmp, RANK_FILE)  # write-then-rename so a power cut can't leave a half-written file


def clean_entry(e):
    """Only keep the fields the game sends, with sane types."""
    if not isinstance(e, dict):
        return None
    try:
        score = int(e.get("score", 0))
        at = int(e.get("at", 0))
        fish = int(e.get("fish", 0))
        players = int(e.get("players", 2))
    except (TypeError, ValueError, OverflowError):
        return None
    if not 0 <= score <= 10000 or not 0 < at <= 8_640_000_000_000_000 or players not in (1, 2):
        return None
    raw_words = e.get("words")
    words = [w[:12] for w in raw_words if isinstance(w, str)][:20] if isinstance(raw_words, list) else []
    entry = {"score": score, "words": words, "fish": fish, "at": at, "players": players}
    ruleset = e.get("ruleset")
    if isinstance(ruleset, str) and re.fullmatch(r"[0-9a-z-]{1,48}", ruleset):
        entry["ruleset"] = ruleset
    entry_id = e.get("id")
    if isinstance(entry_id, str) and re.fullmatch(r"[0-9]{1,16}-[0-9a-z]{1,24}", entry_id):
        entry["id"] = entry_id
    return entry


class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def send_json(self, obj, code=200):
        body = json.dumps(obj, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        if self.path.split("?")[0] == "/api/ranking":
            with lock:
                return self.send_json(load())
        if self.path in ("/", ""):
            self.send_response(302)
            self.send_header("Location", "/game/")
            self.end_headers()
            return
        return super().do_GET()

    def do_POST(self):
        path = self.path.split("?")[0]
        if path == "/api/ranking":
            try:
                length = int(self.headers.get("Content-Length") or 0)
                if not 0 < length <= 10000:
                    return self.send_json({"ok": False}, 400)
                entry = clean_entry(json.loads(self.rfile.read(length)))
            except ValueError:
                entry = None
            if not entry:
                return self.send_json({"ok": False}, 400)
            with lock:
                entries = load()
                entry_id = entry.get("id")
                if not entry_id or not any(isinstance(old, dict) and old.get("id") == entry_id for old in entries):
                    entries.append(entry)
                    save(entries)
            return self.send_json({"ok": True})
        if path == "/api/ranking/reset":
            with lock:
                if os.path.exists(RANK_FILE):
                    stamp = datetime.datetime.now().strftime("%Y%m%d-%H%M%S-%f")
                    os.replace(RANK_FILE, os.path.join(DATA_DIR, f"ranking-backup-{stamp}.json"))
                save([])
            return self.send_json({"ok": True})
        self.send_error(404)

    def log_message(self, fmt, *args):
        if "/api/" in (args[0] if args else ""):
            sys.stdout.write("%s %s\n" % (datetime.datetime.now().strftime("%H:%M:%S"), fmt % args))


def main():
    os.makedirs(DATA_DIR, exist_ok=True)
    try:
        # only reachable from this PC
        server = http.server.ThreadingHTTPServer(("127.0.0.1", PORT), Handler)
    except OSError:
        print(f"ポート {PORT} が使われています。すでに起動していないか確認してください。")
        input("Enter で閉じます")
        return
    url = f"http://localhost:{PORT}/game/"
    print("おさかにゃ釣り サーバー起動中")
    print(f"  ゲーム   : {url}")
    print(f"  記録     : {RANK_FILE}")
    print("  終了するときは、この画面を閉じてください。")
    threading.Timer(1.0, lambda: webbrowser.open(url)).start()
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass


if __name__ == "__main__":
    main()
