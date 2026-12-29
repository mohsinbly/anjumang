from http.server import BaseHTTPRequestHandler
from urllib.parse import urlparse, parse_qs
import json
from nfsa import BASE, new_session, fetch, parse_cards, json_error

class handler(BaseHTTPRequestHandler):
    def do_GET(self):
        try:
            query = parse_qs(urlparse(self.path).query)
            val = query.get("val", [""])[0].strip()
            card_type = query.get("type", [""])[0].strip().upper()
            if not val:
                return self.send_json(400, {"ok": False, "error": "val parameter आवश्यक है।"})
            if card_type not in ("PHH", "AAY"):
                return self.send_json(400, {"ok": False, "error": "type केवल PHH या AAY हो सकता है।"})
            session = new_session()
            html = fetch(session, BASE + "ReportRegidWise.aspx", {"val": val})
            cards = parse_cards(html, card_type)
            self.send_json(200, {"ok": True, "count": len(cards), "card_type": card_type, "cards": cards})
        except Exception as exc:
            self.send_json(502, json_error(exc))

    def send_json(self, status, data):
        body = json.dumps(data, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Access-Control-Allow-Origin", "*")
        self.end_headers()
        self.wfile.write(body)
