import crypto from 'node:crypto';
import {body,json,method} from '../../lib/http.js';
import {setSession} from '../../lib/session.js';
export default async function handler(req,res){
 if(!method(req,res,['POST']))return;
 try{
  const p=await body(req), username=String(p.username||'').trim(), password=String(p.password||'');
  const eu=process.env.ADMIN_USERNAME||'', ep=process.env.ADMIN_PASSWORD||'';
  if(!eu||!ep)return json(res,503,{ok:false,error:'ADMIN_USERNAME और ADMIN_PASSWORD Vercel में configure करें।'});
  const a=Buffer.from(username),b=Buffer.from(eu),c=Buffer.from(password),d=Buffer.from(ep);
  const userOk=a.length===b.length&&crypto.timingSafeEqual(a,b), passOk=c.length===d.length&&crypto.timingSafeEqual(c,d);
  if(!userOk||!passOk)return json(res,401,{ok:false,error:'Username या password गलत है।'});
  const ttl=8*60*60*1000;
  setSession(res,{username,role:'admin',expiresAt:Date.now()+ttl},ttl/1000);
  return json(res,200,{ok:true,authenticated:true,username,role:'admin',expiresInSeconds:ttl/1000});
 }catch(e){return json(res,500,{ok:false,error:'Login प्रक्रिया असफल हुई।'});}
}