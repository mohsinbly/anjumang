import {json,method} from '../../lib/http.js';
import {getSession} from '../../lib/session.js';
import {readFpsMaster} from '../../lib/sheets.js';
export default async function handler(req,res){
 if(!method(req,res,['GET']))return;
 if(!getSession(req))return json(res,401,{ok:false,error:'Admin login आवश्यक है।'});
 const id=String(req.query?.fpsId||'').trim();
 try{const fps=(await readFpsMaster()).find(x=>x.fpsId===id);return json(res,200,{ok:true,isListed:!!fps,fps:fps||null});}
 catch(e){return json(res,503,{ok:false,error:e.message});}
}