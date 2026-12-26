import crypto from 'node:crypto';
import {body,json,method} from '../../lib/http.js';
import {setSession} from '../../lib/session.js';
function safeEqual(a,b){const x=Buffer.from(String(a));const y=Buffer.from(String(b));return x.length===y.length && crypto.timingSafeEqual(x,y);}
export default async function handler(req,res){
 if(!method(req,res,['POST']))return;
 try{
  const p=await body(req), username=String(p.username||'').trim(), password=String(p.password||'');
  const expectedUser=process.env.ADMIN_USERNAME||'', expectedPass=process.env.ADMIN_PASSWORD||'';
  if(!expectedUser||!expectedPass)return json(res,503,{ok:false,error:'ADMIN_USERNAME और ADMIN_PASSWORD environment variables configure करें।'});
  if(!safeEqual(username,expectedUser)||!safeEqual(password,expectedPass))return json(res,401,{ok:false,error:'Username या password गलत है।'});
  const ttl=24*60*60*1000;
  setSession(res,{username:expectedUser,role:'admin',operatorFpsId:'ADMIN',expiresAt:Date.now()+ttl},ttl/1000);
  return json(res,200,{ok:true,authenticated:true,username:expectedUser,operatorFpsId:'ADMIN',role:'admin',expiresInSeconds:ttl/1000});
 }catch(e){return json(res,500,{ok:false,error:e.message||'Login error'});}
}
