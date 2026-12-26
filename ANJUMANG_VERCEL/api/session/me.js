import {json,method} from '../../lib/http.js';
import {getSession} from '../../lib/session.js';
export default async function handler(req,res){
 if(!method(req,res,['GET']))return;
 const s=getSession(req);
 if(!s)return json(res,401,{ok:false,authenticated:false,error:'Admin session expire है। दोबारा login करें।'});
 return json(res,200,{ok:true,authenticated:true,username:s.username,role:s.role});
}