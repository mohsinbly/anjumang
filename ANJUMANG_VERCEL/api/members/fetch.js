// api/members/fetch.js
import {json, method, body} from '../../lib/http.js';
import {getSession} from '../../lib/session.js';
import {fetchMemberList} from '../../lib/memberlist.js';

export default async function handler(req, res) {
  if (!method(req, res, ['POST'])) return;
  if (!getSession(req)) return json(res, 401, {ok: false, error: 'Admin login आवश्यक है।'});

  try {
    const p = await body(req);
    const distCode = String(p.distCode || '').trim();
    const fpsCode = String(p.fpsCode || '').trim();
    const blockCode = String(p.blockCode || '').trim();
    const category = String(p.category || 'BPL').trim();
    const rcNo = String(p.rcNo || '').trim();

    if (!distCode || !fpsCode || !blockCode || !rcNo) {
      return json(res, 400, {ok: false, error: 'distCode, fpsCode, blockCode, rcNo आवश्यक हैं।'});
    }

    const result = await fetchMemberList({distCode, fpsCode, blockCode, category, rcNo});
    return json(res, 200, {ok: true, ...result});
  } catch (e) {
    return json(res, 502, {ok: false, error: e.message || 'सदस्य सूची नहीं मिली।'});
  }
}