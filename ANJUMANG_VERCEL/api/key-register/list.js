import {json,method,body} from '../../lib/http.js';
import {getSession} from '../../lib/session.js';
import {readKeyRegister} from '../../lib/sheets.js';
export default async function handler(req,res){
 if(!method(req,res,['POST']))return;
 const session=getSession(req);
 if(!session)return json(res,401,{ok:false,error:'Admin session expire है। दोबारा login करें।'});
 try{
  const p=await body(req),fpsId=String(p.fpsId||'').trim(),month=String(p.month||''),year=String(p.year||'');
  if(!/^\\d{5,15}$/.test(fpsId)||!/^([1-9]|1[0-2])$/.test(month)||!/^20\\d{2}$/.test(year))return json(res,400,{ok:false,error:'FPS ID, Month और Year सही भरें।'});
  const rows=await readKeyRegister({fpsId,month,year});
  return json(res,200,{ok:true,mode:'key-register',fpsId,month:Number(month),year:Number(year),keyRegisterCount:rows.length,nonTxnCount:0,portedCount:0,mismatchCount:0,totalBatches:1,rows,source:'GOOGLE_SHEETS_KEY_REGISTER'});
 }catch(e){return json(res,500,{ok:false,error:e.message||'Key Register पढ़ा नहीं जा सका।'});}
}
