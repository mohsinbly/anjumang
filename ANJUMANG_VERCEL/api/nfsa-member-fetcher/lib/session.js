// lib/session.js
// NFSA session cookie (ASP.NET_SessionId) — env से आता है

export function getNfsaCookie() {
  return process.env.NFSA_COOKIE || '';
}

export function hasNfsaCookie() {
  return !!process.env.NFSA_COOKIE;
}