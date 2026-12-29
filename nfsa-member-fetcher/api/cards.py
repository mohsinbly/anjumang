from http.server import BaseHTTPRequestHandler
from urllib.parse import urlparse, parse_qs
import json
from _nfsa import BASE, new_session, fetch, parse_cards


class handler(BaseHTTPRequestHandler):
    def do_GET(self):
        qs = parse_qs(urlparse(self.path).query)
        val = qs.get("val", [""])[0]
        card_type = qs.get("type", ["PHH"])[0].upper()
        if not val:
            self.send_response(400)
            self.end_headers()
            self.wfile.write(b'{"ok":false,"error":"val required"}')
            return

        try:
            s = new_session()
            r, soup = fetch(s, BASE + "ReportRegidWise.aspx", {"val": val},
                            referer=BASE + "ReportNikayWise.aspx", timeout=50)
            cards = parse_cards(soup, card_type)
            body = json.dumps({"ok": True, "val": val, "type": card_type,
                               "count": len(cards), "cards": cards},
                              ensure_ascii=False)
        except Exception as e:
            body = json.dumps({"ok": False, "error": str(e)}, ensure_ascii=False)

        self.send_response(200)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.end_headers()
        self.wfile.write(body.encode("utf-8"))