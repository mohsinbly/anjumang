// api/members/fetch.js
// POST body: { distCode, fpsCode, blockCode, category, rcNo }
// Response: { ok, url, val, memberCount, members, heading }

import { buildVal, buildUrl, fetchPage } from '../../lib/nfsa.js';
import { parseMemberTable, parsePageHeader } from '../../lib/parser.js';
import { hasNfsaCookie } from '../../lib/session.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return send(res, 405, { ok: false, error: 'Method not allowed' });
  }

  try {
    const p = await readBody(req);
    const distCode = String(p.distCode || '').trim();
    const fpsCode = String(p.fpsCode || '').trim();
    const blockCode = String(p.blockCode || '').trim();
    const category = String(p.category || 'BPL').trim();
    const rcNo = String(p.rcNo || '').trim();

    if (!distCode || !fpsCode || !blockCode || !rcNo) {
      return send(res, 400, { ok: false, error: 'distCode, fpsCode, blockCode, rcNo आवश्यक हैं।' });
    }

    const val = buildVal({ distCode, fpsCode, blockCode, category, rcNo });
    const url = buildUrl({ distCode, fpsCode, blockCode, category, rcNo });

    const { response, html } = await fetchPage(url);

    if (!response.ok) {
      return send(res, 502, {
        ok: false,
        error: `NFSA पेज असफल (HTTP ${response.status})`,
        httpStatus: response.status,
        url
      });
    }

    const members = parseMemberTable(html);
    const header = parsePageHeader(html);

    return send(res, 200, {
      ok: true,
      url,
      val,
      memberCount: members.length,
      heading: header.heading,
      members,
      nfsaCookieUsed: hasNfsaCookie()
    });
  } catch (e) {
    return send(res, 502, {
      ok: false,
      error: e.name === 'AbortError' ? 'NFSA request timeout' : (e.message || 'सदस्य सूची नहीं मिली')
    });
  }
}

function send(res, status, obj) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(obj));
}

async function readBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  let s = '';
  for await (const c of req) s += c;
  try { return JSON.parse(s || '{}'); } catch { return {}; }
}