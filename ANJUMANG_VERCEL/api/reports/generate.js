import {json,method,body} from '../../lib/http.js';
import {getSession} from '../../lib/session.js';
import {readKeyRegister} from '../../lib/sheets.js';
export default async function handler(req,res){
 if(!method(req,res,['POST']))return;
 if(!getSession(req))return json(res,401,{ok:false,error:'Admin session expire है। दोबारा login करें।'});
 try{
  const p=await body(req),fpsId=String(p.fpsId||'').trim(),month=String(p.month||''),year=String(p.year||'');
  if(!/^\d{5,15}$/.test(fpsId)||!/^([1-9]|1[0-2])$/.test(month)||!/^20\d{2}$/.test(year))return json(res,400,{ok:false,error:'FPS ID, Month और Year सही भरें।'});
  const rows=await readKeyRegister({fpsId,month,year});
  const seen=new Set();
  for(const row of rows){if(!row.fullRc||seen.has(row.fullRc))return json(res,502,{ok:false,error:'Key_Register में राशन कार्ड नंबर खाली या duplicate मिला।'});seen.add(row.fullRc);}
  return json(res,200,{
   ok:true,fpsId,month:Number(month),year:Number(year),header:`FPS ${fpsId} — Key Register ${month}/${year}`,
   keyRegisterCount:rows.length,recordCount:rows.length,nonTxnCount:null,portedCount:null,mismatchCount:null,checkedCount:rows.length,
   totalBatches:1,rows,generatedAt:new Date().toISOString(),source:'GOOGLE_SHEETS_KEY_REGISTER',
   savedToSheets:true,saveWarning:null,
   notice:'यह Key_Register में उपलब्ध रिकॉर्ड हैं। Transactions sheet में मिलान डेटा उपलब्ध होने तक इन्हें Non-Transaction घोषित नहीं किया जा सकता।'
  });
 }catch(e){return json(res,503,{ok:false,error:e.message||'Google Sheets से Key_Register पढ़ना असफल हुआ।'});}
}
