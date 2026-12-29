"""Shared NFSA scraper helpers for Vercel Python functions."""
from __future__ import annotations

import re
import time
from urllib.parse import urljoin, urlparse, parse_qs
from requests import Session
from requests.adapters import HTTPAdapter
from urllib3.util.retry import Retry
from bs4 import BeautifulSoup

BASE = "https://nfsa.up.gov.in/Food/citizen/"
FCS_HOME = "https://fcs.up.gov.in/"
DEFAULT_PAGE = urljoin(BASE, "Default.aspx")
TIMEOUT = (12, 35)

HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
                  "(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
    "Accept-Language": "hi-IN,hi;q=0.9,en-US;q=0.8,en;q=0.7",
    "Referer": FCS_HOME,
    "Connection": "keep-alive",
}

class NFSAError(Exception):
    def __init__(self, message, stage="fetch", status=None):
        super().__init__(message)
        self.stage = stage
        self.status = status

def new_session():
    s = Session()
    retry = Retry(
        total=2, connect=2, read=1, backoff_factor=0.7,
        status_forcelist=(429, 500, 502, 503, 504),
        allowed_methods=frozenset(["GET"])
    )
    adapter = HTTPAdapter(max_retries=retry, pool_connections=4, pool_maxsize=4)
    s.mount("https://", adapter)
    s.mount("http://", adapter)
    s.headers.update(HEADERS)

    try:
        # Establish the ASP.NET session in the same order proven by local testing.
        r1 = s.get(FCS_HOME, timeout=TIMEOUT, allow_redirects=True)
        r1.raise_for_status()
        s.headers["Referer"] = FCS_HOME
        r2 = s.get(DEFAULT_PAGE, timeout=TIMEOUT, allow_redirects=True)
        r2.raise_for_status()
        if "ASP.NET_SessionId" not in s.cookies:
            # Some deployments may set the cookie on the citizen host only.
            s.get(BASE, timeout=TIMEOUT, allow_redirects=True)
        if not s.cookies:
            raise NFSAError("Session cookie नहीं मिली; NFSA ने session स्वीकार नहीं किया।", "session")
        s.headers["Referer"] = DEFAULT_PAGE
        return s
    except NFSAError:
        raise
    except Exception as exc:
        raise NFSAError(f"NFSA session शुरू नहीं हुआ: {exc}", "session") from exc

def fetch(session, url, params=None):
    try:
        response = session.get(url, params=params, timeout=TIMEOUT, allow_redirects=True)
        response.raise_for_status()
        body = response.text or ""
        if "window.location.href" in body and "fcs.up.gov.in" in body and len(body) < 5000:
            raise NFSAError("NFSA ने request को वापस FCS पर redirect किया; session/IP जाँचें।", "redirect", response.status_code)
        if not body.strip():
            raise NFSAError("NFSA से खाली response मिला।", "fetch", response.status_code)
        return body
    except NFSAError:
        raise
    except Exception as exc:
        status = getattr(getattr(exc, "response", None), "status_code", None)
        raise NFSAError(f"NFSA page fetch असफल: {exc}", "fetch", status) from exc

def _clean(text):
    return re.sub(r"\s+", " ", text or "").strip()

def _href_val(anchor):
    if not anchor:
        return None
    href = anchor.get("href", "") or ""
    if not href:
        return None
    # Handles query-string links and ASP.NET javascript postback-like URL parameters.
    parsed = urlparse(urljoin(BASE, href))
    vals = parse_qs(parsed.query)
    for key in ("val", "VAL", "Val"):
        if vals.get(key):
            return vals[key][0]
    match = re.search(r"""(?:val|VAL)\s*=\s*['"]?([^&'"#)]+)""", href, re.I)
    if match:
        return match.group(1)
    # Some pages use a direct encoded value as the first query argument.
    if parsed.query:
        first = parsed.query.split("&", 1)[0]
        if "=" in first:
            return first.split("=", 1)[1]
    return None

def _table_rows(soup, table_id):
    table = soup.find("table", id=table_id)
    if not table:
        raise NFSAError(f"HTML में #{table_id} table नहीं मिला। साइट का HTML बदल सकता है।", "parse")
    return table.find_all("tr")

def parse_towns(html):
    soup = BeautifulSoup(html, "lxml")
    output = []
    for table_id, area in (("tblUdata", "Urban"), ("tblRdata", "Rural")):
        table = soup.find("table", id=table_id)
        if not table:
            continue
        for tr in table.find_all("tr"):
            cells = tr.find_all(["td", "th"], recursive=False)
            if len(cells) < 2 or tr.find("th"):
                continue
            anchor = tr.find("a", href=True)
            val = _href_val(anchor)
            if not anchor or not val:
                continue
            values = [_clean(c.get_text(" ", strip=True)) for c in cells]
            output.append({
                "name": _clean(anchor.get_text(" ", strip=True)) or values[0],
                "val": val,
                "area_type": area,
                "cards": values[1] if len(values) > 1 else "",
                "beneficiaries": values[2] if len(values) > 2 else "",
            })
    if not output:
        raise NFSAError("District page से कोई town नहीं मिला; table IDs/HTML जाँचें।", "parse")
    return output

def parse_shops(html):
    soup = BeautifulSoup(html, "lxml")
    rows = _table_rows(soup, "tbldata")
    output = []
    for tr in rows:
        cells = tr.find_all(["td", "th"], recursive=False)
        if len(cells) < 5 or tr.find("th"):
            continue
        # The shop name is in td[1]. Card count links are td[2] PHH and td[4] AAY.
        shop_name = _clean(cells[1].get_text(" ", strip=True))
        phh_anchor = cells[2].find("a", href=True)
        aay_anchor = cells[4].find("a", href=True)
        phh_val = _href_val(phh_anchor)
        aay_val = _href_val(aay_anchor)
        if not shop_name and not (phh_val or aay_val):
            continue
        output.append({
            "shop_name": shop_name or "दुकान",
            "shop_code": _clean(cells[0].get_text(" ", strip=True)),
            "phh_count": _clean(cells[2].get_text(" ", strip=True)),
            "phh_val": phh_val,
            "aay_count": _clean(cells[4].get_text(" ", strip=True)),
            "aay_val": aay_val,
        })
    if not output:
        raise NFSAError("Shop table से दुकानें नहीं मिलीं; td index/HTML जाँचें।", "parse")
    return output

def parse_cards(html, card_type):
    soup = BeautifulSoup(html, "lxml")
    rows = _table_rows(soup, "tbldata")
    output = []
    for tr in rows:
        cells = tr.find_all(["td", "th"], recursive=False)
        if len(cells) < 7 or tr.find("th"):
            continue
        values = [_clean(c.get_text(" ", strip=True)) for c in cells]
        # Keep ration card numbers as strings; never cast to integer.
        output.append({
            "cr": values[0],
            "ration_card_no": values[1],
            "head_name": values[2],
            "father_husband": values[3],
            "mother_name": values[4],
            "units": values[5],
            "issue_date": values[6],
            "card_type": card_type.upper(),
        })
    if not output:
        # Empty data can be legitimate, but usually indicates changed markup.
        raise NFSAError("Card table में कोई data row नहीं मिली; NFSA HTML जाँचें।", "parse")
    return output

def json_error(exc):
    if isinstance(exc, NFSAError):
        return {"ok": False, "stage": exc.stage, "error": str(exc), "upstream_status": exc.status}
    return {"ok": False, "stage": "internal", "error": str(exc)}
