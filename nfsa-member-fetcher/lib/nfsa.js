// lib/nfsa.js
// NFSA ReportRegidWise.aspx से सदस्य सूची निकालना

const NFSA_BASE = 'https://nfsa.up.gov.in/Food/citizen/ReportRegidWise.aspx';

// val पैरामीटर बनाना — Base64(1#distCode#fpsCode#X#blockCode#category#rcNo)
export function buildVal({ distCode, fpsCode, blockCode, category, rcNo }) {
  const raw = `1#${distCode}#${fpsCode}#X#${blockCode}#${category}#${rcNo}`;
  return Buffer.from(raw, 'utf8').toString('base64');
}

// URL बनाना
export function buildUrl(params) {
  const val = buildVal(params);
  return `${NFSA_BASE}?val=${encodeURIComponent(val)}`;
}

// पेज fetch करना
export async function fetchPage(url) {
  const headers = {
    'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
    'Accept-Language': 'en-IN,en;q=0.9,hi;q=0.8',
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36',
    'Referer': 'https://nfsa.up.gov.in/Food/citizen/ReportNikayWise.aspx'
  };
  if (process.env.NFSA_COOKIE) headers.Cookie = process.env.NFSA_COOKIE;

  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 25000);
  try {
    const response = await fetch(url, {
      method: 'GET',
      headers,
      signal: ctrl.signal,
      redirect: 'follow'
    });
    const html = await response.text();
    return { response, html };
  } finally {
    clearTimeout(timer);
  }
}