// lib/memberlist.js
// NFSA ReportRegidWise.aspx से सदस्य सूची (Member List) निकालना
// पेज ASP.NET WebForms है — GET request + HTML parsing

const NFSA_BASE = 'https://nfsa.up.gov.in/Food/citizen/ReportRegidWise.aspx';

// val पैरामीटर बनाना — Base64(1#distCode#fpsCode#X#blockCode#category#rcNo)
export function buildVal({ distCode, fpsCode, blockCode, category, rcNo }) {
  const raw = `1#${distCode}#${fpsCode}#X#${blockCode}#${category}#${rcNo}`;
  return Buffer.from(raw, 'utf8').toString('base64');
}

// HTML से सदस्य सूची निकालना
function parseMemberTable(html) {
  const members = [];

  // तालिका की पंक्तियाँ निकालें (tbody के अंदर <tr>...</tr>)
  const rows = [...html.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/gi)];

  for (const row of rows) {
    const cells = [...row[1].matchAll(/<td[^>]*>([\s\S]*?)<\/td>/gi)].map(m => m[1]);

    // कम से कम 7 कॉलम चाहिए (क्रम, RC, नाम, पिता/पति, माता, यूनिट, तिथि)
    if (cells.length < 7) continue;

    const clean = (s) => s
      .replace(/<[^>]+>/g, '')          // HTML tags हटाएँ
      .replace(/&nbsp;/g, ' ')          // &nbsp; को space
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/\s+/g, ' ')
      .trim();

    const sl = clean(cells[0]);
    const rcNo = clean(cells[1]);
    const name = clean(cells[2]);
    const fatherHusband = clean(cells[3]);
    const mother = clean(cells[4]);
    const units = clean(cells[5]);
    const regDate = clean(cells[6]);

    // शीर्षक पंक्ति छोड़ें (जहाँ sl में "क्रम" या खाली हो)
    if (!sl || !/^\d+\.?$/.test(sl)) continue;

    members.push({
      sl: sl.replace(/\.$/, ''),
      rcNo,
      name,
      fatherHusband,
      mother,
      units,
      regDate
    });
  }

  return members;
}

// मुख्य function — एक RC की सदस्य सूची
export async function fetchMemberList({ distCode, fpsCode, blockCode, category, rcNo }) {
  const val = buildVal({ distCode, fpsCode, blockCode, category, rcNo });
  const url = `${NFSA_BASE}?val=${encodeURIComponent(val)}`;

  const headers = {
    'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
    'Accept-Language': 'en-IN,en;q=0.9,hi;q=0.8',
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36',
    'Referer': 'https://nfsa.up.gov.in/Food/citizen/ReportNikayWise.aspx'
  };
  if (process.env.NFSA_COOKIE) headers.Cookie = process.env.NFSA_COOKIE;

  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 30000);
  let response, html;
  try {
    response = await fetch(url, { method: 'GET', headers, signal: ctrl.signal, redirect: 'follow' });
    html = await response.text();
  } finally {
    clearTimeout(timer);
  }

  if (!response.ok) {
    throw new Error(`NFSA पेज असफल (HTTP ${response.status})`);
  }

  const members = parseMemberTable(html);

  return {
    url,
    val,
    memberCount: members.length,
    members
  };
}
