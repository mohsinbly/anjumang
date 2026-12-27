const $ = s => document.querySelector(s);
let report = null, selected = new Set(), busy = false;

function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('show');setTimeout(()=>e.classList.remove('show'),3800);}
async function api(url,opts={}){const r=await fetch(url,{credentials:'same-origin',cache:'no-store',...opts,headers:{'Content-Type':'application/json',...(opts.headers||{})}});const d=await r.json().catch(()=>({}));if(!r.ok||d.ok===false)throw new Error(d.error||`Request failed (${r.status})`);return d;}
function showSession(on,user=''){$('#loginPanel').classList.toggle('hidden',on);$('#deskPanel').classList.toggle('hidden',!on);$('#sessionState').textContent=on?'Admin Session Active':'Login नहीं है';$('#sessionState').className='pill '+(on?'on':'off');$('#logoutBtn').classList.toggle('hidden',!on);$('#operatorName').textContent=user||'Authenticated operator';}
function initFilters(){const m=$('#generateForm [name=month]');m.innerHTML='<option value="">महीना चुनें</option>'+Array.from({length:12},(_,i)=>`<option value="${i+1}">${new Date(2020,i).toLocaleString('hi-IN',{month:'long'})}</option>`).join('');const y=$('#generateForm [name=year]');const now=new Date().getFullYear();y.innerHTML='<option value="">वर्ष चुनें</option>'+Array.from({length:5},(_,i)=>now-i+1).map(n=>`<option value="${n}" ${n===now?'selected':''}>${n}</option>`).join('');}
async function loadFps(){try{const d=await api('/api/fps-list');$('#fpsSelect').innerHTML='<option value="">FPS चुनें</option>'+d.rows.map(x=>`<option value="${esc(x.fpsId)}">${esc(x.fpsId)} — ${esc(x.name)} ${esc(x.gp)}</option>`).join('');}catch(e){$('#fpsSelect').innerHTML='<option value="">FPS Master उपलब्ध नहीं — पहले Sheets जाँचें</option>';}}
async function checkSession(){try{const d=await api('/api/session/me',{headers:{}});showSession(true,d.username||'Admin');await loadFps();}catch{showSession(false);}}

$('#loginForm').addEventListener('submit',async e=>{e.preventDefault();const form=e.currentTarget;const f=new FormData(form);const b=form.querySelector('button');b.disabled=true;b.textContent='Login हो रहा है…';try{const d=await api('/api/session/login',{method:'POST',body:JSON.stringify({username:f.get('username'),password:f.get('password')})});form.reset();showSession(true,d.username||'Admin');await loadFps();toast('Admin Authentication सफल।');}catch(err){toast(err.message);}finally{b.disabled=false;b.textContent='Secure Login';}});
$('#logoutBtn').addEventListener('click',async()=>{try{await api('/api/session/logout',{method:'POST',body:'{}'});}catch{}report=null;$('#results').classList.add('hidden');showSession(false);toast('Logout हो गया।');});

function progress(title,pct,text){$('#progress').classList.remove('hidden');$('#progressTitle').textContent=title;$('#progressPct').textContent=pct+'%';$('#progressBar').style.width=pct+'%';$('#progressText').textContent=text;}

$('#generateForm').addEventListener('submit',async e=>{
  e.preventDefault(); if(busy)return;
  const f=new FormData(e.currentTarget), fpsId=String(f.get('fpsId')).trim(), month=String(f.get('month')), year=String(f.get('year'));
  if(!fpsId||!month||!year)return toast('FPS, महीना और वर्ष चुनें।');
  busy=true; const b=$('#generateBtn'); b.disabled=true; b.textContent='Processing…';
  $('#results').classList.add('hidden');
  progress('SmartPDS Key Register + Transaction + SRC_Trans_Int जाँच चल रही है',10,'कृपया प्रतीक्षा करें — Non-Transaction कार्ड्स की जाँच parallel में होगी।');
  try{
    const d=await api('/api/reports/generate',{method:'POST',body:JSON.stringify({fpsId,month,year})});
    report=d; selected=new Set(d.rows.map((_,i)=>i));
    progress('Final report तैयार',100,`${d.rows.length} Key Register, ${d.nonTxnRows?.length||0} Non-Transaction, ${d.portabilityFromOtherShops?.length||0} दूसरी दुकान से।`);
    renderReport(); $('#results').classList.remove('hidden'); await logAction('PREPARED');
    toast(d.savedToSheets?'रिपोर्ट तैयार और Google Sheets में सेव हुई।':`रिपोर्ट तैयार। Sheets save स्थिति: ${d.saveWarning||'सेव नहीं हुई'}`);
  }catch(err){progress('रिपोर्ट तैयार नहीं हुई',0,err.message);toast(err.message);}
  finally{busy=false;b.disabled=false;b.textContent='Generate Report';setTimeout(()=>{$('#progress').classList.add('hidden');},errDelay());}
});
function errDelay(){return 7000;}

function renderReport(){
  const d=report;
  // ✅ सही stats
  $('#stats').innerHTML=[
    ['कुल Key Register', d.keyRegisterCount],
    ['Own Shop', d.ownShopCount ?? '—'],
    ['Portability', d.portabilityCount ?? '—'],
    ['Non-Transaction', d.nonTxnCount ?? '—']
  ].map(([k,v])=>`<div class="stat"><b>${typeof v==='number'?v.toLocaleString('en-IN'):esc(v)}</b><span>${k}</span></div>`).join('');

  $('#reportMeta').textContent=`FPS ${d.fpsId} · ${d.month}/${d.year} · ${d.rows.length} रिकॉर्ड · ${d.totalBatches} batch`;

  // Key Register
  $('#rows').innerHTML=d.rows.map((r,i)=>`<tr>
      <td><input type="checkbox" data-i="${i}" ${selected.has(i)?'checked':''}></td>
      <td>${esc(r.sl)}</td><td>${esc(r.name)}</td><td>${esc(r.fatherHusband)}</td>
      <td>${esc(r.maskedRc)}</td><td>${esc(r.scheme)}</td><td>${esc(r.units)}</td>
    </tr>`).join('');
  $('#rows').querySelectorAll('input').forEach(c=>{c.addEventListener('change',()=>{const i=Number(c.dataset.i);c.checked?selected.add(i):selected.delete(i);syncSelectAll();});});
  syncSelectAll();

  // Non-Transaction (verified) — नाम, मोबाइल, योजना, यूनिट
  const ntx=d.nonTxnRows||[];
  $('#nonTxnMeta').textContent=`कुल ${ntx.length} Non-Transaction कार्ड्स (${d.initialNonTxnCount??''} में से verify के बाद)`;
  $('#nonTxnRows').innerHTML=ntx.length?ntx.map(r=>`<tr>
      <td>${esc(r.sl)}</td><td>${esc(r.name)}</td><td>${esc(r.mobile||'—')}</td>
      <td>${esc(r.rcId||r.maskedRc)}</td><td>${esc(r.scheme)}</td><td>${esc(r.units)}</td>
      <td>${r.verifyError?'<span style="color:#b00">Verify Error</span>':'—'}</td>
    </tr>`).join(''):`<tr><td colspan="7" style="text-align:center;color:#718196;padding:20px;">कोई Non-Transaction कार्ड्स नहीं मिले।</td></tr>`;

  // दूसरी दुकान से Transaction — RC, Member, Mobile, Scheme, Port FPS ID, FPS ID, Date, Status
  const other=d.portabilityFromOtherShops||[];
  $('#fromOtherMeta').textContent=`कुल ${other.length} transaction entries (जो 52 में से दूसरी दुकान से हुए)`;
  $('#fromOtherRows').innerHTML=other.length?other.map(r=>`<tr>
      <td>${esc(r.rcId)}</td><td>${esc(r.memberName)}</td><td>${esc(r.mobile||'—')}</td>
      <td>${esc(r.scheme)}</td><td>${esc(r.portFpsId)}</td><td>${esc(r.fpsId)}</td>
      <td>${esc(r.transDate)}</td><td>${esc(r.status)}</td>
    </tr>`).join(''):`<tr><td colspan="8" style="text-align:center;color:#718196;padding:20px;">कोई नहीं — सभी verified Non-Transaction हैं।</td></tr>`;

  // Portability (DetailedTrans से)
  const port=d.portRows||[];
  $('#portMeta').textContent=`कुल ${port.length} Portability कार्ड्स (आपकी दुकान के Key Register से)`;
  $('#portRows').innerHTML=port.length?port.map(r=>`<tr>
      <td>${esc(r.sl)}</td><td>${esc(r.name)}</td><td>${esc(r.fatherHusband)}</td>
      <td>${esc(r.maskedRc)}</td><td>${esc(r.scheme)}</td><td>${esc(r.units)}</td>
      <td>${esc(r.portCheck||'—')}</td>
    </tr>`).join(''):`<tr><td colspan="7" style="text-align:center;color:#718196;padding:20px;">कोई Portability कार्ड्स नहीं मिले।</td></tr>`;
}

function esc(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function syncSelectAll(){$('#selectAll').checked=!!report?.rows.length&&selected.size===report.rows.length;}
$('#selectAll').addEventListener('change',e=>{selected=e.target.checked?new Set(report.rows.map((_,i)=>i)):new Set();renderReport();});
$('#allBtn').addEventListener('click',()=>{selected=new Set(report.rows.map((_,i)=>i));renderReport();});
$('#noneBtn').addEventListener('click',()=>{selected.clear();renderReport();});
function chosen(){return report.rows.filter((_,i)=>selected.has(i));}
function csvCell(v){return '"'+String(v??'').replace(/"/g,'""')+'"';}
function download(blob,name){const u=URL.createObjectURL(blob);const a=document.createElement('a');a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),2000);}

$('#csvBtn').addEventListener('click',async()=>{const rows=chosen();if(!rows.length)return toast('कम से कम एक ग्राहक चुनें।');const header=['क्रम','नाम','पिता / पति','माता','राशन कार्ड नंबर','योजना','यूनिट'];const lines=[header,...rows.map((r,i)=>[r.sl||i+1,r.name,r.fatherHusband,r.motherName,r.maskedRc,r.scheme,r.units])].map(a=>a.map(csvCell).join(','));download(new Blob(['\ufeff'+lines.join('\r\n')],{type:'text/csv;charset=utf-8'}),`ANJUMANG_KeyRegister_${report.fpsId}_${report.month}-${report.year}.csv`);await logAction('DOWNLOADED',rows.length);toast('CSV डाउनलोड हो गई।');});

$('#nonTxnCsvBtn').addEventListener('click',async()=>{const rows=report.nonTxnRows||[];if(!rows.length)return toast('कोई Non-Transaction कार्ड्स नहीं हैं।');const header=['क्रम','नाम','मोबाइल','राशन कार्ड नंबर','योजना','यूनिट','Verify Error'];const lines=[header,...rows.map((r,i)=>[r.sl||i+1,r.name,r.mobile||'',r.rcId||r.maskedRc,r.scheme,r.units,r.verifyError||''])].map(a=>a.map(csvCell).join(','));download(new Blob(['\ufeff'+lines.join('\r\n')],{type:'text/csv;charset=utf-8'}),`ANJUMANG_NonTxn_${report.fpsId}_${report.month}-${report.year}.csv`);await logAction('DOWNLOADED',rows.length);toast('Non-Transaction CSV डाउनलोड हो गई।');});

$('#fromOtherCsvBtn').addEventListener('click',async()=>{const rows=report.portabilityFromOtherShops||[];if(!rows.length)return toast('कोई नहीं।');const header=['RC Number','Member Name','Mobile','Scheme Type','Port FPS ID','FPS ID','Transaction Date','Status'];const lines=[header,...rows.map(r=>[r.rcId,r.memberName,r.mobile||'',r.scheme,r.portFpsId,r.fpsId,r.transDate,r.status])].map(a=>a.map(csvCell).join(','));download(new Blob(['\ufeff'+lines.join('\r\n')],{type:'text/csv;charset=utf-8'}),`ANJUMANG_FromOther_${report.fpsId}_${report.month}-${report.year}.csv`);await logAction('DOWNLOADED',rows.length);toast('दूसरी दुकान से Transaction CSV डाउनलोड हो गई।');});

$('#portCsvBtn').addEventListener('click',async()=>{const rows=report.portRows||[];if(!rows.length)return toast('कोई Portability कार्ड्स नहीं हैं।');const header=['क्रम','नाम','पिता / पति','माता','राशन कार्ड नंबर','योजना','यूनिट','Port Check'];const lines=[header,...rows.map((r,i)=>[r.sl||i+1,r.name,r.fatherHusband,r.motherName,r.maskedRc,r.scheme,r.units,r.portCheck||''])].map(a=>a.map(csvCell).join(','));download(new Blob(['\ufeff'+lines.join('\r\n')],{type:'text/csv;charset=utf-8'}),`ANJUMANG_Portability_${report.fpsId}_${report.month}-${report.year}.csv`);await logAction('DOWNLOADED',rows.length);toast('Portability CSV डाउनलोड हो गई।');});

$('#pdfBtn').addEventListener('click',async()=>{const rows=chosen();if(!rows.length)return toast('कम से कम एक ग्राहक चुनें।');openPrintWindow('ANJUMANG — Key Register Customer List',rows);await logAction('DOWNLOADED',rows.length);});
$('#nonTxnPdfBtn').addEventListener('click',async()=>{const rows=report.nonTxnRows||[];if(!rows.length)return toast('कोई Non-Transaction कार्ड्स नहीं हैं।');openPrintWindowNonTxn(rows);await logAction('DOWNLOADED',rows.length);});
$('#fromOtherPdfBtn').addEventListener('click',async()=>{const rows=report.portabilityFromOtherShops||[];if(!rows.length)return toast('कोई नहीं।');openPrintWindowFromOther(rows);await logAction('DOWNLOADED',rows.length);});
$('#portPdfBtn').addEventListener('click',async()=>{const rows=report.portRows||[];if(!rows.length)return toast('कोई Portability कार्ड्स नहीं हैं।');openPrintWindowPort(rows);await logAction('DOWNLOADED',rows.length);});

function openPrintWindow(title,rows,showPort=false){
  const w=window.open('','_blank');if(!w)return toast('Popup allow करें।');
  const extraHead=showPort?'<th>Port Check</th>':'';const extraCell=r=>showPort?`<td>${esc(r.portCheck||'')}</td>`:'';
  const html=`<!doctype html><html lang="hi"><head><meta charset="utf-8"><title>${esc(title)}</title><style>body{font-family:Arial,'Noto Sans Devanagari',sans-serif;padding:24px;color:#111}h2,p{text-align:center;margin:5px}table{border-collapse:collapse;width:100%;margin-top:20px;font-size:12px}th,td{border:1px solid #555;padding:7px;text-align:left}th{background:#eee}@page{size:A4 landscape;margin:12mm}</style></head><body><h2>${esc(title)}</h2><p>${esc(report.header)}</p><p>FPS: ${esc(report.fpsId)} | Month: ${report.month}/${report.year} | Selected: ${rows.length}</p><table><thead><tr><th>क्रम</th><th>नाम</th><th>पिता / पति</th><th>माता</th><th>राशन कार्ड नंबर</th><th>योजना</th><th>यूनिट</th>${extraHead}</tr></thead><tbody>${rows.map((r,i)=>`<tr><td>${esc(r.sl||i+1)}</td><td>${esc(r.name)}</td><td>${esc(r.fatherHusband)}</td><td>${esc(r.motherName)}</td><td>${esc(r.maskedRc)}</td><td>${esc(r.scheme)}</td><td>${esc(r.units)}</td>${extraCell(r)}</tr>`).join('')}</tbody></table><script>window.onload=()=>window.print()<\/script></body></html>`;
  w.document.write(html);w.document.close();
}

function openPrintWindowNonTxn(rows){
  const w=window.open('','_blank');if(!w)return toast('Popup allow करें।');
  const html=`<!doctype html><html lang="hi"><head><meta charset="utf-8"><title>ANJUMANG Non-Transaction</title><style>body{font-family:Arial,'Noto Sans Devanagari',sans-serif;padding:24px}table{border-collapse:collapse;width:100%;font-size:12px}th,td{border:1px solid #555;padding:6px}th{background:#eee}@page{size:A4 landscape;margin:12mm}</style></head><body><h2>ANJUMANG — Non-Transaction कार्ड्स</h2><p>FPS: ${esc(report.fpsId)} | ${report.month}/${report.year} | ${rows.length} कार्ड</p><table><thead><tr><th>क्रम</th><th>नाम</th><th>मोबाइल</th><th>राशन कार्ड नंबर</th><th>योजना</th><th>यूनिट</th><th>Verify</th></tr></thead><tbody>${rows.map((r,i)=>`<tr><td>${esc(r.sl||i+1)}</td><td>${esc(r.name)}</td><td>${esc(r.mobile||'')}</td><td>${esc(r.rcId||r.maskedRc)}</td><td>${esc(r.scheme)}</td><td>${esc(r.units)}</td><td>${esc(r.verifyError||'—')}</td></tr>`).join('')}</tbody></table><script>window.onload=()=>window.print()<\/script></body></html>`;
  w.document.write(html);w.document.close();
}

function openPrintWindowFromOther(rows){
  const w=window.open('','_blank');if(!w)return toast('Popup allow करें।');
  const html=`<!doctype html><html lang="hi"><head><meta charset="utf-8"><title>ANJUMANG — दूसरी दुकान से Transaction</title><style>body{font-family:Arial,'Noto Sans Devanagari',sans-serif;padding:24px}table{border-collapse:collapse;width:100%;font-size:12px}th,td{border:1px solid #555;padding:6px}th{background:#eee}@page{size:A4 landscape;margin:12mm}</style></head><body><h2>ANJUMANG — दूसरी दुकान से Transaction (Portability)</h2><p>FPS: ${esc(report.fpsId)} | ${report.month}/${report.year} | ${rows.length} entries</p><table><thead><tr><th>RC Number</th><th>Member Name</th><th>Mobile</th><th>Scheme Type</th><th>Port FPS ID</th><th>FPS ID</th><th>Transaction Date</th><th>Status</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${esc(r.rcId)}</td><td>${esc(r.memberName)}</td><td>${esc(r.mobile||'')}</td><td>${esc(r.scheme)}</td><td>${esc(r.portFpsId)}</td><td>${esc(r.fpsId)}</td><td>${esc(r.transDate)}</td><td>${esc(r.status)}</td></tr>`).join('')}</tbody></table><script>window.onload=()=>window.print()<\/script></body></html>`;
  w.document.write(html);w.document.close();
}

function openPrintWindowPort(rows){
  const w=window.open('','_blank');if(!w)return toast('Popup allow करें।');
  const html=`<!doctype html><html lang="hi"><head><meta charset="utf-8"><title>ANJUMANG — Portability</title><style>body{font-family:Arial,'Noto Sans Devanagari',sans-serif;padding:24px}table{border-collapse:collapse;width:100%;font-size:12px}th,td{border:1px solid #555;padding:6px}th{background:#eee}@page{size:A4 landscape;margin:12mm}</style></head><body><h2>ANJUMANG — Portability कार्ड्स</h2><p>FPS: ${esc(report.fpsId)} | ${report.month}/${report.year} | ${rows.length} कार्ड</p><table><thead><tr><th>क्रम</th><th>नाम</th><th>पिता / पति</th><th>राशन कार्ड नंबर</th><th>योजना</th><th>यूनिट</th><th>Port Check</th></tr></thead><tbody>${rows.map((r,i)=>`<tr><td>${esc(r.sl||i+1)}</td><td>${esc(r.name)}</td><td>${esc(r.fatherHusband)}</td><td>${esc(r.maskedRc)}</td><td>${esc(r.scheme)}</td><td>${esc(r.units)}</td><td>${esc(r.portCheck||'')}</td></tr>`).join('')}</tbody></table><script>window.onload=()=>window.print()<\/script></body></html>`;
  w.document.write(html);w.document.close();
}

$('#sentBtn').addEventListener('click',async()=>{const rows=chosen();if(!rows.length)return toast('कम से कम एक ग्राहक चुनें।');if(!confirm(`${rows.length} ग्राहक की रिपोर्ट आपने स्वयं भेज दी है?`))return;try{await logAction('SENT_MANUALLY',rows.length);$('#logStatus').textContent=`${new Date().toLocaleString('hi-IN')} — ${rows.length} ग्राहक: Manual Send दर्ज`;toast('Manual Send का रिकॉर्ड सेव हो गया।');}catch(e){toast(e.message);}});

async function logAction(action,count=report?.rows?.length||0){if(!report)return;try{await api('/api/reports/log',{method:'POST',body:JSON.stringify({fpsId:report.fpsId,month:report.month,year:report.year,action,recordCount:count,note:''})});$('#logStatus').textContent=`${new Date().toLocaleString('hi-IN')} — ${action} — ${count} ग्राहक`;}catch(e){$('#logStatus').textContent='Log save नहीं हुआ: '+e.message;}}

initFilters();checkSession();
