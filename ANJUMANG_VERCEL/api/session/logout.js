import {json,method} from '../../lib/http.js';
import {clearSession} from '../../lib/session.js';
export default async function handler(req,res){if(!method(req,res,['POST']))return;clearSession(res);return json(res,200,{ok:true});}