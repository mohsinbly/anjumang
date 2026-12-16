import crypto from 'node:crypto';
const COOKIE = 'anjumang_session';
function key(){ const s=process.env.SESSION_SECRET||''; if(!s) throw new Error('SESSION_SECRET सेट नहीं है'); const b=Buffer.from(s,'base64'); if(b.length!==32) throw new Error('SESSION_SECRET 32-byte base64 key होना चाहिए'); return b; }
export function seal(obj){ const iv=crypto.randomBytes(12), c=crypto.createCipheriv('aes-256-gcm',key(),iv); const data=Buffer.concat([c.update(JSON.stringify(obj)),c.final()]); const tag=c.getAuthTag(); return Buffer.concat([iv,tag,data]).toString('base64url'); }
export function unseal(v){ try { const b=Buffer.from(v,'base64url'); if(b.length<29)return null; const d=crypto.createDecipheriv('aes-256-gcm',key(),b.subarray(0,12)); d.setAuthTag(b.subarray(12,28)); return JSON.parse(Buffer.concat([d.update(b.subarray(28)),d.final()]).toString()); } catch{return null;} }
export function setSession(res,obj,maxAge=86400){ res.setHeader('Set-Cookie',`${COOKIE}=${seal(obj)}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${maxAge}`); }
export function clearSession(res){res.setHeader('Set-Cookie',`${COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0`);}
export function getSession(req){ const raw=req.headers.cookie||''; const item=raw.split(';').map(x=>x.trim()).find(x=>x.startsWith(COOKIE+'=')); if(!item)return null; const s=unseal(item.slice(COOKIE.length+1)); if(!s||!s.expiresAt||Date.now()>s.expiresAt)return null; return s; }
