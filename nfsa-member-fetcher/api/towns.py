from http.server import BaseHTTPRequestHandler
from urllib.parse import urlparse, parse_qs
import json
from nfsa import BASE, new_session, fetch, parse_towns, json_error

class handler(BaseHTTPRequestHandler):
    def do_GET(self):
        try:
            val = parse_qs(urlparse(self.path).query).get("val", [""])[0].strip()
            if not val:
                return self.send_json(400, {"ok": False, "error": "val parameter आवश्यक है।"})
            session = new_session()
            html = fetch(session, BASE + "ReportDistrictWise.aspx", {"val": val})
            towns = parse_towns(html)
            self.send_json(200, {"ok": True, "count": len(towns), "towns": towns})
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
