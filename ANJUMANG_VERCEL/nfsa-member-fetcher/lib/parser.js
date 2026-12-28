// lib/parser.js
// HTML से सदस्य सूची parse करना

function cleanHtml(s) {
  return String(s || '')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

export function parseMemberTable(html) {
  const members = [];

  // सभी <tr>...</tr> निकालें
  const rowMatches = [...html.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/gi)];

  for (const rm of rowMatches) {
    const rowHtml = rm[1];
    const cellMatches = [...rowHtml.matchAll(/<td[^>]*>([\s\S]*?)<\/td>/gi)];
    if (cellMatches.length < 7) continue;

    const cells = cellMatches.map(m => cleanHtml(m[1]));

    const sl = cells[0];
    const rcNo = cells[1];
    const name = cells[2];
    const fatherHusband = cells[3];
    const mother = cells[4];
    const units = cells[5];
    const regDate = cells[6];

    // शीर्षक पंक्ति छोड़ें — sl में केवल संख्या हो
    if (!/^\d+\.?$/.test(sl)) continue;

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

// पेज से हेडर जानकारी (नगर/ब्लॉक/जिला आदि) निकालना
export function parsePageHeader(html) {
  const titleMatch = html.match(/<td[^>]*colspan[^>]*>([\s\S]*?)<\/td>/i);
  return {
    heading: titleMatch ? cleanHtml(titleMatch[1]) : ''
  };
}