import {json,method,body} from '../../lib/http.js';
import {getSession} from '../../lib/session.js';
import {readFpsMaster,saveKeyRegister} from '../../lib/sheets.js';

export default async function handler(req,res){
 if(!method(req,res,['POST']))return;
 if(!getSession(req))return json(res,401,{ok:false,error:'ANJUMANG Admin login आवश्यक है।'});
 try{
  const p=await body(req),fpsId=String(p.fpsId||'').trim(),month=String(p.month||''),year=String(p.year||'');
  if(!/^\d{5,15}$/.test(fpsId)||!/^([1-9]|1[0-2])$/.test(month)||!/^20\d{2}$/.test(year))return json(res,400,{ok:false,error:'FPS ID, Month और Year सही भरें।'});
  const fps=(await readFpsMaster()).find(x=>x.fpsId===fpsId);
  if(!fps)return json(res,404,{ok:false,error:'यह FPS ID, FPS_Master में नहीं मिली।'});
  if(!fps.distCode||!fps.afsoCode)return json(res,422,{ok:false,error:'FPS_Master में इस दुकान के dist_code और afso_code भरें।'});
  const endpoint='https://smartpds.up.gov.in/Epos_Spring/KeyRegister/getfpsKeyRegisterCardsList';
  const headers={'Accept':'application/json, text/plain, */*','Content-Type':'application/json;charset=UTF-8','Origin':'https://smartpds.up.gov.in','Referer':'https://smartpds.up.gov.in/Epos_Spring/'};
  // If the official portal requires a current authorized session, provide it server-side.
  if(process.env.SMARTPDS_COOKIE)headers.Cookie=process.env.SMARTPDS_COOKIE;
  const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),45000);
  let response,text,data;
  try{
   response=await fetch(endpoint,{method:'POST',headers,body:JSON.stringify({month,year,dist_code:fps.distCode,afso_code:fps.afsoCode,fps_id:fpsId}),signal:ctrl.signal});
   text=await response.text();
  }finally{clearTimeout(timer);}
  try{data=JSON.parse(text)}catch{return json(res,502,{ok:false,error:'SmartPDS ने JSON response नहीं दिया। Portal session/headers की जाँच आवश्यक है।',httpStatus:response.status});}
  if(!response.ok||String(data.rep_code)!=='200'||!Array.isArray(data.data))return json(res,502,{ok:false,error:data.rep_message||'SmartPDS Key Register request असफल हुई।',httpStatus:response.status,repCode:data.rep_code||null});
  const records=data.data.map(r=>({rc_id:r.rc_id,units:r.units,family_head:r.family_head,scheme_name_en:r.scheme_name_en,'Wheat-12':r['Wheat-12'],'FRice-12':r['FRice-12'],'Sugar-12':r['Sugar-12']}));
  const saved=await saveKeyRegister({fpsId,month,year,heading:data.heading||'',records});
  // RC mask हटाया गया — अब full RC number भेजा जाता है।
  const safeRows=records.map((r,i)=>({sl:i+1,name:r.family_head==='NA'?'':r.family_head||'',fatherHusband:'',maskedRc:String(r.rc_id||''),scheme:r.scheme_name_en||'',units:r.units??''}));
  return json(res,200,{ok:true,source:'SMARTPDS_KEY_REGISTER',fpsId,month:Number(month),year:Number(year),header:data.heading||'',keyRegisterCount:records.length,nonTxnCount:null,portedCount:null,mismatchCount:null,totalBatches:1,rows:safeRows,savedToSheets:saved===records.length,saveWarning:saved===records.length?null:'कुछ रिकॉर्ड सेव नहीं हुए।'});
 }catch(e){return json(res,502,{ok:false,error:e.name==='AbortError'?'SmartPDS request timeout हुई।':e.message||'Key Register fetch असफल हुई।'});}
}
