from http.server import BaseHTTPRequestHandler
from urllib.parse import urlparse, parse_qs
import json
from _nfsa import BASE, new_session, fetch, parse_shops


class handler(BaseHTTPRequestHandler):
    def do_GET(self):
        qs = parse_qs(urlparse(self.path).query)
        town_val = qs.get("val", [""])[0]
        if not town_val:
            self.send_response(400)
            self.end_headers()
            self.wfile.write(b'{"ok":false,"error":"val required"}')
            return

        try:
            s = new_session()
            r, soup = fetch(s, BASE + "ReportNikayWise.aspx", {"val": town_val},
                            referer=BASE + "ReportDistrictWise.aspx")
            shops = parse_shops(soup)
            body = json.dumps({"ok": True, "town_val": town_val,
                               "count": len(shops), "shops": shops},
                              ensure_ascii=False)
        except Exception as e:
            body = json.dumps({"ok": False, "error": str(e)}, ensure_ascii=False)

        self.send_response(200)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.end_headers()
        self.wfile.write(body.encode("utf-8"))