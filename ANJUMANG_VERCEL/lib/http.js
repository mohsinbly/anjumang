export function json(res,status,obj){res.statusCode=status;res.setHeader('Content-Type','application/json; charset=utf-8');res.setHeader('Cache-Control','no-store');res.end(JSON.stringify(obj));}
export async function body(req){ if(req.body&&typeof req.body==='object')return req.body; let s=''; for await(const c of req)s+=c; try{return JSON.parse(s||'{}')}catch{return {}} }
export function method(req,res,allowed){if(!allowed.includes(req.method)){res.setHeader('Allow',allowed.join(', '));json(res,405,{ok:false,error:'Method not allowed'});return false;}return true;}
