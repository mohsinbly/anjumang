# Vercel पर साझा helper (पहले _nfsa.py था, अब nfsa.py)
import re
import requests
from bs4 import BeautifulSoup

BASE = "https://nfsa.up.gov.in/Food/citizen/"
HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
                  "(KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36",
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
    "Accept-Language": "en-IN,en-GB;q=0.9,en;q=0.7,hi;q=0.6",
}


def new_session():
    """session बनाओ — fcs.up.gov.in + Default.aspx से cookie मिलती है"""
    s = requests.Session()
    s.headers.update(HEADERS)
    r1 = s.get("https://fcs.up.gov.in/", timeout=20)
    r2 = s.get(BASE + "Default.aspx", timeout=20)
    if r1.status_code != 200 or r2.status_code != 200:
        raise RuntimeError(f"session failed: fcs={r1.status_code}, default={r2.status_code}")
    return s


def fetch(s, url, params=None, referer=BASE + "Default.aspx", timeout=40):
    s.headers["Referer"] = referer
    r = s.get(url, params=params, timeout=timeout)
    return r, BeautifulSoup(r.text, "lxml")


def val_from_href(href):
    if not href:
        return None
    m = re.search(r"val=([^&]+)", href)
    return m.group(1) if m else None


def parse_district_rows(soup, table_id):
    """#tblUdata या #tblRdata की पंक्तियाँ"""
    rows = []
    for tr in soup.select(f"#{table_id} tbody tr"):
        tds = tr.find_all("td")
        if len(tds) < 8:
            continue
        a = tds[1].find("a")
        rows.append({
            "cr": tds[0].get_text(strip=True).rstrip("."),
            "name": tds[1].get_text(" ", strip=True),
            "val": val_from_href(a["href"]) if a else None,
            "p_cards": tds[2].get_text(strip=True),
            "p_benef": tds[3].get_text(strip=True),
            "aay_cards": tds[4].get_text(strip=True),
            "aay_benef": tds[5].get_text(strip=True),
            "total_cards": tds[6].get_text(strip=True),
            "total_benef": tds[7].get_text(strip=True),
        })
    return rows


def parse_shops(soup):
    """ReportNikayWise / ReportBlockWise की दुकानें"""
    rows = []
    for tr in soup.select("#tbldata tbody tr"):
        tds = tr.find_all("td")
        if len(tds) < 8:
            continue
        phh_link = tds[2].find("a")
        aay_link = tds[4].find("a")
        rows.append({
            "cr": tds[0].get_text(strip=True).rstrip("."),
            "shop_name": tds[1].get_text(" ", strip=True),
            "p_cards": tds[2].get_text(strip=True),
            "p_benef": tds[3].get_text(strip=True),
            "aay_cards": tds[4].get_text(strip=True),
            "aay_benef": tds[5].get_text(strip=True),
            "total_cards": tds[6].get_text(strip=True),
            "total_benef": tds[7].get_text(strip=True),
            "phh_val": val_from_href(phh_link["href"]) if phh_link else None,
            "aay_val": val_from_href(aay_link["href"]) if aay_link else None,
        })
    return rows


def parse_cards(soup, card_type):
    """ReportRegidWise की कार्ड सूची + Card type"""
    rows = []
    for tr in soup.select("#tbldata tbody tr"):
        tds = tr.find_all("td")
        if len(tds) < 7:
            continue
        rows.append({
            "cr": tds[0].get_text(strip=True).rstrip("."),
            "ration_card_no": tds[1].get_text(strip=True),
            "head_name": tds[2].get_text(" ", strip=True),
            "father_husband": tds[3].get_text(" ", strip=True),
            "mother_name": tds[4].get_text(" ", strip=True),
            "units": tds[5].get_text(strip=True),
            "issue_date": tds[6].get_text(strip=True),
            "Card type": card_type,
        })
    return rows