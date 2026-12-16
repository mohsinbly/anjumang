export const BASE='https://animadhusewa.in';
export async function upstream(path,{method='GET',session,form,body,timeout=50000}={}){
 const headers={'Accept':'application/json'};
 if(session?.sid) headers.Cookie=session.sid;
 if(session?.token) headers['x-auth-token']=session.token;
 let payload;
 if(form){payload=new FormData(); for(const [k,v] of Object.entries(form)) if(v!==undefined&&v!==null) payload.append(k,typeof v==='string'?v:String(v));}
 else if(body!==undefined){headers['Content-Type']='application/json';payload=JSON.stringify(body);}
 const ctrl=new AbortController(), timer=setTimeout(()=>ctrl.abort(),timeout);
 try { const r=await fetch(BASE+path,{method,headers,body:payload,signal:ctrl.signal,redirect:'manual'}); const text=await r.text(); let data; try{data=JSON.parse(text)}catch{data={raw:text.slice(0,1000)}}; const set=r.headers.get('set-cookie'); return {status:r.status,ok:r.ok,data,setCookie:set,headers:r.headers}; }
 finally{clearTimeout(timer);}
}
export function sidFromSetCookie(v){ if(!v)return null; const m=v.match(/(?:^|,\s*)(connect\.sid=[^;]+)/i); return m?m[1]:null; }
