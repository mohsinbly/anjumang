import {json,method,body} from '../../lib/http.js';
import {getSession} from '../../lib/session.js';
import {readFpsMaster,saveKeyRegister,saveTransactions} from '../../lib/sheets.js';
import {fetchTransactions,categorizeTransactions,checkRcTransactionsParallel} from '../../lib/transactions.js';

export default async function handler(req,res){
 if(!method(req,res,['POST']))return;
 if(!getSession(req))return json(res,401,{ok:false,error:'ANJUMANG Admin login आवश्यक है।'});
 try{
  const p=await body(req),fpsId=String(p.fpsId||'').trim(),month=String(p.month||''),year=String(p.year||'');
  if(!/^\d{5,15}$/.test(fpsId)||!/^([1-9]|1[0-2])$/.test(month)||!/^20\d{2}$/.test(year))return json(res,400,{ok:false,error:'FPS ID, Month और Year सही भरें।'});
  const fps=(await readFpsMaster()).find(x=>x.fpsId===fpsId);
  if(!fps)return json(res,404,{ok:false,error:'यह FPS ID, FPS_Master में नहीं मिली।'});
  if(!fps.distCode||!fps.afsoCode)return json(res,422,{ok:false,error:'FPS_Master में इस दुकान के dist_code और afso_code भरें।'});

  // 1) Key Register
  const krEndpoint='https://smartpds.up.gov.in/Epos_Spring/KeyRegister/getfpsKeyRegisterCardsList';
  const krHeaders={'Accept':'application/json, text/plain, */*','Content-Type':'application/json;charset=UTF-8','Origin':'https://smartpds.up.gov.in','Referer':'https://smartpds.up.gov.in/Epos_Spring/'};
  if(process.env.SMARTPDS_COOKIE)krHeaders.Cookie=process.env.SMARTPDS_COOKIE;
  const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),45000);
  let krResponse,krText,krData;
  try{
   krResponse=await fetch(krEndpoint,{method:'POST',headers:krHeaders,body:JSON.stringify({month,year,dist_code:fps.distCode,afso_code:fps.afsoCode,fps_id:fpsId}),signal:ctrl.signal});
   krText=await krResponse.text();
  }finally{clearTimeout(timer);}
  try{krData=JSON.parse(krText)}catch{return json(res,502,{ok:false,error:'SmartPDS Key Register ने JSON response नहीं दिया।'});}
  if(!krResponse.ok||String(krData.rep_code)!=='200'||!Array.isArray(krData.data))return json(res,502,{ok:false,error:krData.rep_message||'SmartPDS Key Register request असफल हुई।',httpStatus:krResponse.status});
  const records=krData.data.map(r=>({rc_id:r.rc_id,units:r.units,family_head:r.family_head,scheme_name_en:r.scheme_name_en,'Wheat-12':r['Wheat-12'],'FRice-12':r['FRice-12'],'Sugar-12':r['Sugar-12']}));
  const saved=await saveKeyRegister({fpsId,month,year,heading:krData.heading||'',records});

  // 2) DetailedTrans/Rc — fpsId के सभी transactions
  let txnData;
  try{
    txnData=await fetchTransactions({fpsId,month,year,distCode:fps.distCode,afsoCode:fps.afsoCode});
  }catch(e){
    return json(res,502,{ok:false,error:'Transaction API असफल: '+e.message+'. Non-Transaction report generate नहीं की गई।'});
  }
  const savedTxn=await saveTransactions({fpsId,month,year,records:txnData.records});

  // 3) Categorization (F/M/I सभी valid)
  const keyRcs=records.map(r=>String(r.rc_id||'').trim());
  const cat=categorizeTransactions(txnData.records,keyRcs);

  // 4) सभी रिकॉर्ड (Full RC)
  const safeRows=records.map((r,i)=>({sl:i+1,name:r.family_head==='NA'?'':r.family_head||'',fatherHusband:'',maskedRc:String(r.rc_id||''),scheme:r.scheme_name_en||'',units:r.units??''}));

  // 5) Non-Transaction सेट
  const nonTxnSet=new Set(cat.nonTxnRcs.map(rc=>String(rc).trim()));
  const nonTxnRecords=records.filter(r=>nonTxnSet.has(String(r.rc_id||'').trim()));

  // 6) 52 Non-Transaction की दूसरी दुकान से जाँच (parallel)
  const nonTxnRcNos=nonTxnRecords.map(r=>String(r.rc_id||'').trim());
  let checkResults=[];
  if(nonTxnRcNos.length>0){
    checkResults=await checkRcTransactionsParallel({rcNos:nonTxnRcNos,month,year,concurrency:5});
  }

  // 7) Verified Non-Transaction और दूसरी दुकान से Transaction अलग करें
  const verifiedNonTxn=[];
  const portabilityFromOtherShops=[];
  let verifyErrors=0;
  for(const res of checkResults){
    const rec=nonTxnRecords.find(r=>String(r.rc_id||'').trim()===res.rc);
    if(!rec)continue;
    const base={
      name:rec.family_head==='NA'?'':rec.family_head||'',
      fatherHusband:'',
      maskedRc:res.rc,
      scheme:rec.scheme_name_en||'',
      units:rec.units??''
    };
    if(!res.ok){
      verifyErrors++;
      verifiedNonTxn.push({...base,sl:verifiedNonTxn.length+1,verifyError:res.error});
    } else if(res.hasTransaction){
      portabilityFromOtherShops.push({
        ...base,
        sl:portabilityFromOtherShops.length+1,
        portFpsIds:res.portFpsIds,
        transCount:res.transCount,
        transStatuses:res.transStatuses
      });
    } else {
      verifiedNonTxn.push({...base,sl:verifiedNonTxn.length+1});
    }
  }

  // 8) Portability (DetailedTrans से, आपकी दुकान के)
  const portSet=new Set(cat.portabilityRcs.map(rc=>String(rc).trim()));
  const portRows=records
    .filter(r=>portSet.has(String(r.rc_id||'').trim()))
    .map((r,i)=>({
      sl:i+1,
      name:r.family_head==='NA'?'':r.family_head||'',
      fatherHusband:'',
      maskedRc:String(r.rc_id||''),
      scheme:r.scheme_name_en||'',
      units:r.units??'',
      portCheck: txnData.records.find(t=>String(t.existing_rc_number||'').trim()===String(r.rc_id||'').trim())?.port_check || ''
    }));

  return json(res,200,{
    ok:true,
    source:'SMARTPDS_KEY_REGISTER+TRANSACTIONS',
    fpsId,month:Number(month),year:Number(year),
    header:krData.heading||'',
    keyRegisterCount:records.length,
    ownShopCount:cat.ownShopCount,
    portabilityCount:cat.portabilityCount + portabilityFromOtherShops.length,
    nonTxnCount:verifiedNonTxn.length,
    mismatchCount:null,
    deletedRcCount:null,
    totalTxnRecords:cat.totalTxnRecords,
    totalUniqueTxnRcs:cat.totalUniqueTxnRcs,
    nonTxnRcs:cat.nonTxnRcs,
    portabilityRcs:cat.portabilityRcs,
    totalBatches:1,
    rows:safeRows,
    nonTxnRows:verifiedNonTxn,
    portRows,
    portabilityFromOtherShops,
    verifyErrors,
    savedToSheets:saved===records.length,
    savedTransactions:savedTxn,
    saveWarning:saved===records.length?null:'कुछ Key Register रिकॉर्ड सेव नहीं हुए।',
    assumptions:[
      'trans_status F/M/I सभी valid माने गए',
      'date = month end भेजा गया',
      'Deleted RC उपलब्ध नहीं',
      'captcha/salt dummy — server validation verify नहीं'
    ]
  });
 }catch(e){return json(res,502,{ok:false,error:e.name==='AbortError'?'SmartPDS request timeout हुई।':e.message||'Report fetch असफल हुई।'});}
}
