import {body,json,method} from '../../lib/http.js';
import {upstream,sidFromSetCookie} from '../../lib/upstream.js';
import {setSession} from '../../lib/session.js';
export default async function handler(req,res){ if(!method(req,res,['POST']))return; try{
 const {fpsId,password}=await body(req); const id=String(fpsId||'').trim(); if(!/^\d{5,15}$/.test(id)||!password)return json(res,400,{ok:false,error:'ANIMADHU account FPS ID और password आवश्यक हैं।'});
 const allow=(process.env.ADMIN_FPS_IDS||'').split(',').map(x=>x.trim()).filter(Boolean); if(!allow.length)return json(res,503,{ok:false,error:'ADMIN_FPS_IDS में अपने अधिकृत Admin FPS ID को configure करें।'}); if(!allow.includes(id))return json(res,403,{ok:false,error:'यह FPS ID Admin allowlist में नहीं है।'});
 const r=await upstream('/api/auth/fps/login',{method:'POST',body:{fpsId:id,password},timeout:30000});
 if(!r.ok)return json(res,r.status,{ok:false,error:r.data?.error||r.data?.message||'ANIMADHU login असफल हुआ।'});
 const sid=sidFromSetCookie(r.setCookie); const token=typeof r.data?.token==='string'?r.data.token:null;
 if(!sid&&!token)return json(res,502,{ok:false,error:'Login response में session cookie या token नहीं मिला; upstream response format जाँचना होगा।'});
 const me=await upstream('/api/auth/me',{session:{sid,token},timeout:20000});
 if(!me.ok||me.data?.authenticated!==true)return json(res,502,{ok:false,error:'Login के बाद auth/me सत्यापन असफल हुआ।'});
 const ttl= sid?24*60*60*1000:8*60*60*1000;
 setSession(res,{sid,token,operatorFpsId:id,username:me.data.username||null,role:me.data.role||null,expiresAt:Date.now()+ttl},Math.floor(ttl/1000));
 return json(res,200,{ok:true,authenticated:true,operatorFpsId:id,username:me.data.username||null,role:me.data.role||null,expiresInSeconds:Math.floor(ttl/1000)});
 }catch(e){return json(res,500,{ok:false,error:e.name==='AbortError'?'ANIMADHU login timeout हुआ।':e.message||'Login error'});} }
