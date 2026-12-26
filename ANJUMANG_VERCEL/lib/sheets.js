import {google} from 'googleapis';
let cached;
function client(){if(cached)return cached;const email=process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,key=(process.env.GOOGLE_PRIVATE_KEY||'').replace(/\\n/g,'\n');if(!email||!key||!process.env.SPREADSHEET_ID)throw new Error('Google Sheets credentials configure नहीं हैं।');const auth=new google.auth.JWT({email,key,scopes:['https://www.googleapis.com/auth/spreadsheets']});cached=google.sheets({version:'v4',auth});return cached;}
async function ensureSheet(name){const api=client(),id=process.env.SPREADSHEET_ID;const meta=await api.spreadsheets.get({spreadsheetId:id,fields:'sheets.properties.title'});const found=(meta.data.sheets||[]).some(s=>s.properties.title===name);if(!found)await api.spreadsheets.batchUpdate({spreadsheetId:id,requestBody:{requests:[{addSheet:{properties:{title:name}}}]}});return api;}
export async function appendManualLog(row){const api=await ensureSheet('Manual_Service_Log'),id=process.env.SPREADSHEET_ID;const meta=await api.spreadsheets.values.get({spreadsheetId:id,range:'Manual_Service_Log!A1:H1'}).catch(()=>({data:{values:[]}}));if(!meta.data.values?.length)await api.spreadsheets.values.update({spreadsheetId:id,range:'Manual_Service_Log!A1:H1',valueInputOption:'RAW',requestBody:{values:[['Timestamp','Operator_FPS_ID','FPS_ID','Month','Year','Action','Record_Count','Note']]}});await api.spreadsheets.values.append({spreadsheetId:id,range:'Manual_Service_Log!A:H',valueInputOption:'USER_ENTERED',insertDataOption:'INSERT_ROWS',requestBody:{values:[[new Date().toISOString(),row.operator||'',row.fpsId||'',String(row.month||''),String(row.year||''),row.action||'',Number(row.recordCount||0),String(row.note||'').slice(0,250)]]}});return true;}
export async function readFpsMaster(){const api=client(),id=process.env.SPREADSHEET_ID;const r=await api.spreadsheets.values.get({spreadsheetId:id,range:'FPS_Master!A:Z'});const vals=r.data.values||[];if(vals.length<2)return [];const hs=vals[0].map(x=>String(x).trim().toLowerCase());const find=(...names)=>names.map(n=>hs.indexOf(n.toLowerCase())).find(i=>i>=0);const ix={id:find('fps_id','fps id','shop_id','shop id'),name:find('fps_name','name','dealer_name','dealer name'),district:find('district'),block:find('block'),gp:find('gp','gram_panchayat','gram panchayat'),status:find('status','is_active')};if(ix.id==null)throw new Error('FPS_Master में FPS_ID header नहीं मिला।');return vals.slice(1).filter(r=>r[ix.id]).map(r=>({fpsId:String(r[ix.id]).trim(),name:ix.name==null?'':r[ix.name]||'',district:ix.district==null?'':r[ix.district]||'',block:ix.block==null?'':r[ix.block]||'',gp:ix.gp==null?'':r[ix.gp]||'',status:ix.status==null?'':r[ix.status]||''}));}


// Reads the already-imported SmartPDS Key_Register from the user's own Google Sheet.
export async function readKeyRegister({fpsId, month, year}) {
  const api = client(), id = process.env.SPREADSHEET_ID;
  const response = await api.spreadsheets.values.get({
    spreadsheetId: id,
    range: "'Key_Register'!A:L",
    valueRenderOption: 'FORMATTED_VALUE'
  });
  const values = response.data.values || [];
  if (values.length < 2) return [];
  const headers = values[0].map(v => String(v ?? '').trim().toLowerCase());
  const index = (...names) => names.map(n => headers.indexOf(n.toLowerCase())).find(i => i >= 0);
  const ix = {
    fps: index('fps_id'), month: index('month'), year: index('year'), rc: index('rc_id'),
    units: index('units'), head: index('family_head'), scheme: index('scheme'),
    wheat: index('wheat'), rice: index('frice'), sugar: index('sugar')
  };
  for (const [key, value] of Object.entries(ix)) {
    if (value === undefined) throw new Error(`Key_Register में आवश्यक column नहीं मिला: ${key}`);
  }
  const norm = v => String(v ?? '').trim();
  const targetMonth = String(Number(month));
  const targetYear = String(Number(year));
  return values.slice(1).filter(row =>
    norm(row[ix.fps]) === norm(fpsId) &&
    String(Number(row[ix.month])) === targetMonth &&
    String(Number(row[ix.year])) === targetYear &&
    norm(row[ix.rc]) !== ''
  ).map((row, i) => {
    const head = norm(row[ix.head]);
    return {
      sl: i + 1,
      name: head && head.toUpperCase() !== 'NA' ? head : '',
      fatherHusband: '',
      motherName: '',
      fullRc: norm(row[ix.rc]),
      scheme: norm(row[ix.scheme]),
      schemeCode: '',
      units: norm(row[ix.units]),
      wheat: norm(row[ix.wheat]),
      rice: norm(row[ix.rice]),
      sugar: norm(row[ix.sugar]),
      source: 'GOOGLE_SHEETS_KEY_REGISTER'
    };
  });
}
