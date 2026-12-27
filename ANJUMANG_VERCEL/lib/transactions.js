// lib/transactions.js
const DETAILED_ENDPOINT = 'https://smartpds.up.gov.in/Epos_Spring/api/DetailedTrans/Rc';
const SRC_TRANS_ENDPOINT = 'https://smartpds.up.gov.in/Epos_Spring/sdms/SRC_Trans_Int';

const VALID_TRANS_STATUS = new Set(['F', 'M', 'I', 'OTP', 'IRIS', 'BIO', 'FP', 'FINGER', 'FINGERPRINT', 'MOBILE']);

function monthEndDate(month, year) {
  const m = Number(month), y = Number(year);
  const last = new Date(y, m, 0).getDate();
  return `${y}-${String(m).padStart(2, '0')}-${String(last).padStart(2, '0')}`;
}

export async function fetchTransactions({ fpsId, month, year, distCode, afsoCode }) {
  const date = monthEndDate(month, year);
  const headers = {
    'Accept': 'application/json, text/plain, */*',
    'Content-Type': 'application/json',
    'Origin': 'https://smartpds.up.gov.in',
    'Referer': 'https://smartpds.up.gov.in/AbstractTransReport'
  };
  if (process.env.SMARTPDS_COOKIE) headers.Cookie = process.env.SMARTPDS_COOKIE;
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 45000);
  let response, text, data;
  try {
    response = await fetch(DETAILED_ENDPOINT, {
      method: 'POST', headers,
      body: JSON.stringify({ date, distCode: String(distCode), afsoCode: String(afsoCode), fpsId: String(fpsId) }),
      signal: ctrl.signal
    });
    text = await response.text();
  } finally { clearTimeout(timer); }
  try { data = JSON.parse(text); } catch { throw new Error('SmartPDS Transaction API ने JSON response नहीं दिया।'); }
  if (!response.ok || !Array.isArray(data.data)) {
    throw new Error(data?.message || data?.error || `SmartPDS Transaction API असफल (HTTP ${response.status})`);
  }
  return { header: data.header || '', status: data.status ?? response.status, records: data.data };
}

// SRC_Trans_Int — एक RC की पूरी जानकारी (सदस्य, मोबाइल, transaction, port fps, तारीख, status)
export async function checkRcTransaction({ rcNo, month, year }) {
  const headers = {
    'Accept': 'application/json, text/plain, */*',
    'Content-Type': 'application/json',
    'Origin': 'https://smartpds.up.gov.in',
    'Referer': 'https://smartpds.up.gov.in/src_trans_int'
  };
  if (process.env.SMARTPDS_COOKIE) headers.Cookie = process.env.SMARTPDS_COOKIE;
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 30000);
  let response, text, parsed;
  try {
    response = await fetch(SRC_TRANS_ENDPOINT, {
      method: 'POST', headers,
      body: JSON.stringify({
        month: String(month), year: String(year), src_no: String(rcNo),
        captcha: '000000', salt: '00000000-0000-0000-0000-000000000000'
      }),
      signal: ctrl.signal
    });
    text = await response.text();
  } finally { clearTimeout(timer); }
  try { parsed = JSON.parse(text); } catch { throw new Error('SRC_Trans_Int ने JSON response नहीं दिया (session/cookie जाँचें)'); }
  if (String(parsed.respcode) !== '200') {
    throw new Error(parsed.respmsg || `SRC_Trans_Int असफल (respcode ${parsed.respcode})`);
  }

  const members = Array.isArray(parsed.beneficaryMemberList) ? parsed.beneficaryMemberList : [];
  const transList = Array.isArray(parsed.benficaryTransList) ? parsed.benficaryTransList : [];

  // मुखिया/पहला सदस्य — नाम व मोबाइल
  const headMember = members[0] || {};
  const memberName = headMember.member_name_en || '';
  const mobile = headMember.mob_no || '';
  const schemeShort = headMember.scheme_short_name || '';
  const rcFpsId = headMember.fps_id || ''; // यह कार्ड की अपनी दुकान (आपकी) है

  // सभी transaction entries — port_fpsid, तारीख, status, member
  const transactions = transList.map(t => ({
    portFpsId: String(t.port_fpsid || '').trim(),
    availedMember: t.availed_member_name || '',
    availDate: t.avail_date || '',
    transStatus: t.trans_status || '',
    month: t.month,
    year: t.year
  }));

  const hasTxn = transactions.length > 0;
  const portFpsIds = [...new Set(transactions.map(t => t.portFpsId).filter(Boolean))];
  const transStatuses = [...new Set(transactions.map(t => t.transStatus).filter(Boolean))];

  return {
    hasTransaction: hasTxn,
    memberName, mobile, schemeShort, rcFpsId,
    portFpsIds, transStatuses,
    transactions,
    transCount: transactions.length
  };
}

export function categorizeTransactions(records, keyRegisterRcs) {
  const keySet = new Set((keyRegisterRcs || []).map(r => String(r).trim()));
  const valid = (records || []).filter(r => {
    const s = String(r.trans_status || '').trim().toUpperCase();
    if (!s) return false;
    if (s === 'FAILED' || s === 'FAIL' || s === 'ERROR' || s === 'NA') return false;
    return VALID_TRANS_STATUS.has(s) || s.length <= 4;
  });
  const ownShop = new Set(), portability = new Set(), allTxnRcs = new Set();
  for (const r of valid) {
    const rc = String(r.existing_rc_number || '').trim();
    if (!rc) continue;
    allTxnRcs.add(rc);
    if (String(r.port_check || '').trim() === 'Self') ownShop.add(rc);
    else portability.add(rc);
  }
  const nonTxn = [...keySet].filter(rc => !allTxnRcs.has(rc));
  return {
    ownShopRcs: [...ownShop], portabilityRcs: [...portability], nonTxnRcs: nonTxn,
    ownShopCount: ownShop.size, portabilityCount: portability.size, nonTxnCount: nonTxn.length,
    totalTxnRecords: valid.length, totalUniqueTxnRcs: allTxnRcs.size
  };
}

export async function checkRcTransactionsParallel({ rcNos, month, year, concurrency = 5 }) {
  const results = [];
  let idx = 0;
  async function worker() {
    while (idx < rcNos.length) {
      const myIdx = idx++;
      const rc = rcNos[myIdx];
      try {
        const r = await checkRcTransaction({ rcNo: rc, month, year });
        results[myIdx] = { rc, ok: true, ...r };
      } catch (e) {
        results[myIdx] = { rc, ok: false, error: e.message };
      }
    }
  }
  const workers = Array.from({ length: Math.min(concurrency, rcNos.length) }, () => worker());
  await Promise.all(workers);
  return results;
}
