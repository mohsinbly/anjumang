// lib/transactions.js
// SmartPDS Transaction API — capture आधारित integration
// Assumptions: trans_status === "F" valid; date = month end; Deleted RC उपलब्ध नहीं

const ENDPOINT = 'https://smartpds.up.gov.in/Epos_Spring/api/DetailedTrans/Rc';

function monthEndDate(month, year) {
  const m = Number(month), y = Number(year);
  const last = new Date(y, m, 0).getDate(); // m (1-12) का अंतिम दिन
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
    response = await fetch(ENDPOINT, {
      method: 'POST',
      headers,
      body: JSON.stringify({ date, distCode: String(distCode), afsoCode: String(afsoCode), fpsId: String(fpsId) }),
      signal: ctrl.signal
    });
    text = await response.text();
  } finally {
    clearTimeout(timer);
  }

  try {
    data = JSON.parse(text);
  } catch {
    throw new Error('SmartPDS Transaction API ने JSON response नहीं दिया।');
  }

  if (!response.ok || !Array.isArray(data.data)) {
    throw new Error(data?.message || data?.error || `SmartPDS Transaction API असफल (HTTP ${response.status})`);
  }

  return {
    header: data.header || '',
    status: data.status ?? response.status,
    records: data.data
  };
}

// capture के आधार पर categorization
export function categorizeTransactions(records, keyRegisterRcs) {
  const keySet = new Set((keyRegisterRcs || []).map(r => String(r).trim()));

  // केवल trans_status === "F" को valid माना गया (assumption #1)
  const valid = (records || []).filter(r => String(r.trans_status || '').toUpperCase() === 'F');

  // unique RC — duplicate हटाकर
  const ownShop = new Set();
  const portability = new Set();
  const allTxnRcs = new Set();

  for (const r of valid) {
    const rc = String(r.existing_rc_number || '').trim();
    if (!rc) continue;
    allTxnRcs.add(rc);
    if (String(r.port_check || '').trim() === 'Self') ownShop.add(rc);
    else portability.add(rc);
  }

  const nonTxn = [...keySet].filter(rc => !allTxnRcs.has(rc));

  return {
    ownShopRcs: [...ownShop],
    portabilityRcs: [...portability],
    nonTxnRcs: nonTxn,
    ownShopCount: ownShop.size,
    portabilityCount: portability.size,
    nonTxnCount: nonTxn.length,
    totalTxnRecords: valid.length,
    totalUniqueTxnRcs: allTxnRcs.size
  };
}
