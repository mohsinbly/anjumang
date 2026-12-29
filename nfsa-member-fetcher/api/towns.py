from http.server import BaseHTTPRequestHandler
from urllib.parse import urlparse, parse_qs
import json
from _nfsa import BASE, new_session, fetch, parse_district_rows


class handler(BaseHTTPRequestHandler):
    def do_GET(self):
        qs = parse_qs(urlparse(self.path).query)
        val = qs.get("val", ["MSMxNDY="])[0]   # default Agra

        try:
            s = new_session()
            r, soup = fetch(s, BASE + "ReportDistrictWise.aspx", {"val": val})
            towns = parse_district_rows(soup, "tblUdata")
            body = json.dumps({"ok": True, "val": val, "count": len(towns),
                               "towns": towns}, ensure_ascii=False)
        except Exception as e:
            body = json.dumps({"ok": False, "error": str(e)}, ensure_ascii=False)

        self.send_response(200)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.end_headers()
        self.wfile.write(body.encode("utf-8"))