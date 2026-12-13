import{At as e,Ft as t,L as n,Nt as r,Tt as i,W as a,a as o,bt as s,c,i as l,jt as u,l as d,mt as f,o as p,r as m,rt as h,s as g}from"./index-BaDAj0Nd.js";import{t as _}from"./ReportActions-D0XQtJd3.js";var v=t(r(),1),y=u();function b(e){return String(e??``).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`)}function x(e,t){let n=t?`Aadhar No`:`Member ID`,r=e.members.map((e,n)=>{let r=t&&(e.fullAadharNo||e.aadharNo)||e.memberId;return`
      <tr>
        <td style="padding:4px 6px;border-bottom:1px solid #e5e7eb;">${n+1}</td>
        <td style="padding:4px 6px;border-bottom:1px solid #e5e7eb;font-weight:600;">${b(e.name)}</td>
        <td style="padding:4px 6px;border-bottom:1px solid #e5e7eb;font-family:monospace;">${b(r)}</td>
        <td style="padding:4px 6px;border-bottom:1px solid #e5e7eb;">${b(e.gender??``)}</td>
        <td style="padding:4px 6px;border-bottom:1px solid #e5e7eb;text-align:right;">${b(String(e.age??``))}</td>
      </tr>`}).join(``);return`
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;max-width:860px;margin:0 auto;-webkit-print-color-adjust:exact;print-color-adjust:exact;">
      <!-- Left Panel: Card Face -->
      <div style="border:1.5px solid #b39b8b;border-radius:12px;overflow:hidden;background:#ffffff;display:flex;flex-direction:column;justify-content:space-between;">
        <div style="background:#b39b8b;padding:8px 12px;display:flex;align-items:center;justify-content:space-between;">
          <div style="width:36px;height:36px;border-radius:50%;background:#ffffff;border:1px solid #9ca3af;display:flex;align-items:center;justify-content:center;font-size:8px;font-weight:800;color:#374151;text-align:center;line-height:1.1;">
            UP<br/>GOVT
          </div>
          <div style="text-align:center;line-height:1.2;">
            <div style="font-size:11px;font-weight:800;color:#111827;">Food and Civil-</div>
            <div style="font-size:11px;font-weight:800;color:#111827;">Supplies Department</div>
            <div style="font-size:10px;font-weight:700;color:#1f2937;">Government of Uttar Pradesh</div>
          </div>
          <div style="width:36px;height:36px;border-radius:50%;background:#ffffff;border:1px solid #9ca3af;display:flex;align-items:center;justify-content:center;font-size:9px;font-weight:800;color:#b45309;">
            खाद्य
          </div>
        </div>

        <div style="padding:14px 18px;flex:1;">
          <div style="text-align:center;font-size:18px;font-weight:800;color:#4553a5;margin-bottom:4px;">Ration Card</div>
          <div style="text-align:center;font-size:13px;font-weight:600;color:#1f2937;margin-bottom:10px;">
            Fare Price Shop No: ${b(e.fpsId)}
          </div>
          <div style="display:flex;gap:14px;align-items:flex-start;">
            <div style="width:76px;height:92px;border:2px solid #1f2937;flex-shrink:0;"></div>
            <div style="font-size:12.5px;color:#111827;line-height:1.55;flex:1;min-width:0;overflow-wrap:anywhere;">
              <div><strong>Scheme Name:</strong> ${b(e.scheme)}</div>
              <div><strong>Head of Family:</strong> ${b(e.headName)}</div>
              <div><strong>Address:</strong> ${b(e.address||`NA`)}</div>
              <div><strong>Mobile Number:</strong> ${b(e.mobile||`NA`)}</div>
            </div>
          </div>
          <div style="display:flex;align-items:flex-end;justify-content:space-between;margin-top:18px;padding:0 4px;">
            <div style="text-align:center;">
              <div style="width:76px;border-top:1px solid #1f2937;"></div>
              <div style="font-size:10px;color:#374151;margin-top:2px;">Signature</div>
            </div>
            <div style="text-align:center;">
              <div style="font-size:12px;font-weight:800;color:#111827;">Ration Card Number</div>
              <div style="font-size:16px;font-weight:800;letter-spacing:1.5px;color:#4553a5;">
                ${b(e.rationCardNo)}
              </div>
            </div>
            <div style="text-align:center;">
              <div style="width:76px;border-top:1px solid #1f2937;"></div>
              <div style="font-size:10px;color:#374151;margin-top:2px;">Signature</div>
            </div>
          </div>
        </div>

        <div style="background:#b39b8b;padding:6px 14px;display:flex;justify-content:space-between;font-size:10px;color:#ffffff;font-weight:600;">
          <span>&#9742; 18001800150</span>
          <span>&#9993; up.fncs@gmail.com</span>
        </div>
      </div>

      <!-- Right Panel: Members -->
      <div style="border:1.5px solid #b39b8b;border-radius:12px;overflow:hidden;background:#ffffff;display:flex;flex-direction:column;justify-content:space-between;">
        <div style="background:#b39b8b;padding:8px 12px;display:flex;align-items:center;justify-content:space-between;">
          <div style="width:36px;height:36px;border-radius:50%;background:#ffffff;border:1px solid #9ca3af;display:flex;align-items:center;justify-content:center;font-size:8px;font-weight:800;color:#374151;text-align:center;line-height:1.1;">
            UP<br/>GOVT
          </div>
          <div style="text-align:center;line-height:1.2;">
            <div style="font-size:11px;font-weight:800;color:#111827;">Food and Civil-</div>
            <div style="font-size:11px;font-weight:800;color:#111827;">Supplies Department</div>
            <div style="font-size:10px;font-weight:700;color:#1f2937;">Government of Uttar Pradesh</div>
          </div>
          <div style="width:36px;height:36px;"></div>
        </div>

        <div style="padding:12px 14px;flex:1;">
          <table style="width:100%;border-collapse:collapse;font-size:11px;text-align:left;color:#111827;">
            <thead>
              <tr style="border-bottom:1.5px solid #9ca3af;">
                <th style="padding:4px 6px;font-weight:800;">Sr</th>
                <th style="padding:4px 6px;font-weight:800;">Member Name</th>
                <th style="padding:4px 6px;font-weight:800;">${b(n)}</th>
                <th style="padding:4px 6px;font-weight:800;">Gender</th>
                <th style="padding:4px 6px;font-weight:800;text-align:right;">Age</th>
              </tr>
            </thead>
            <tbody>
              ${r}
            </tbody>
          </table>
        </div>

        <div style="background:#b39b8b;padding:6px 14px;display:flex;justify-content:space-between;font-size:10px;color:#ffffff;font-weight:600;">
          <span>&#9742; 18001800150</span>
          <span>&#9993; up.fncs@gmail.com</span>
        </div>
      </div>
    </div>
  `}function S(){let t=e(),{data:r}=s(),u=r?.fees?.[`aadhar-to-ration-card`]??10,[b,S]=(0,v.useState)(``),[C,w]=(0,v.useState)(!1),[T,E]=(0,v.useState)(null),[D,O]=(0,v.useState)(!1),k=async()=>{let e=b.replace(/\D/g,``);if(e.length!==12)i.error(`कृपया 12-अंकों का सही आधार नंबर दर्ज करें`);else{w(!0),E(null);try{let n=localStorage.getItem(`animadhu_auth_token`),r=await fetch(`/api/pds/aadhar-to-ration-card`,{method:`POST`,credentials:`include`,headers:{"Content-Type":`application/json`,...n?{"x-auth-token":n}:{}},body:JSON.stringify({aadhaarNo:e})}),a=await r.json();if(!r.ok){i.error(a.error||`इस आधार नंबर से राशन कार्ड नहीं मिला`);return}E(a),await t.invalidateQueries({queryKey:[`wallet-me-sidebar`]}),await t.invalidateQueries({queryKey:[`wallet-me-home`]}),i.success(`राशन कार्ड मिला: ${a.rationCardNo}`)}catch{i.error(`सर्वर से डेटा लाने में त्रुटि हुई, कृपया पुनः प्रयास करें`)}finally{w(!1)}}},A=T?{...T,idColumnHeader:D?`Aadhar No`:`Member ID`,members:T.members.map(e=>({...e,aadharNo:D?e.fullAadharNo||e.aadharNo||e.memberId:void 0}))}:void 0;return(0,y.jsxs)(`div`,{className:`space-y-6`,children:[(0,y.jsxs)(`div`,{className:`print:hidden`,children:[(0,y.jsx)(`h2`,{className:`text-3xl font-bold tracking-tight text-gray-900`,children:`10: आधार से राशन प्रिंट (Aadhar to Ration Card)`}),(0,y.jsxs)(`p`,{className:`text-muted-foreground mt-1`,children:[`12 अंकों का आधार नंबर डालें और सरकारी फॉर्मेट में राशन कार्ड देखें, प्रिंट करें या PDF डाउनलोड करें (सेवा शुल्क: ₹`,u,`)।`]})]}),(0,y.jsxs)(o,{className:`shadow-sm print:hidden`,children:[(0,y.jsxs)(c,{className:`pb-4`,children:[(0,y.jsxs)(d,{className:`text-lg flex items-center gap-2`,children:[(0,y.jsx)(h,{className:`h-5 w-5 text-primary`}),`Fetch Ration Card by Aadhar Number`]}),(0,y.jsx)(g,{children:`परिवार के किसी भी सदस्य का 12-अंकों का आधार नंबर दर्ज करें (बिना कैप्चा के सीधा राशन कार्ड निकलेगा)।`})]}),(0,y.jsxs)(p,{className:`space-y-4`,children:[(0,y.jsxs)(`div`,{className:`flex flex-wrap gap-4 items-end`,children:[(0,y.jsxs)(`div`,{className:`space-y-2 w-72 max-w-sm`,children:[(0,y.jsx)(m,{children:`Aadhar Number (12 Digits)`}),(0,y.jsx)(l,{value:b,maxLength:14,onChange:e=>S(e.target.value),placeholder:`e.g. 123456789012`,onKeyDown:e=>{e.key===`Enter`&&k()}})]}),(0,y.jsxs)(f,{onClick:k,disabled:b.replace(/\D/g,``).length!==12||C,className:`w-40`,children:[C?(0,y.jsx)(a,{className:`h-4 w-4 mr-2 animate-spin`}):(0,y.jsx)(n,{className:`h-4 w-4 mr-2`}),`Fetch Ration Card`]}),A&&T&&(0,y.jsxs)(`div`,{className:`ml-auto flex flex-wrap items-center gap-2`,children:[(0,y.jsxs)(`div`,{className:`flex rounded-md border overflow-hidden text-xs mr-2`,children:[(0,y.jsx)(`button`,{type:`button`,onClick:()=>O(!1),className:`px-2.5 py-1.5 font-semibold transition-colors ${D?`bg-white text-slate-700 hover:bg-slate-100`:`bg-slate-900 text-white`}`,children:`Member ID`}),(0,y.jsx)(`button`,{type:`button`,onClick:()=>O(!0),className:`px-2.5 py-1.5 font-semibold transition-colors ${D?`bg-slate-900 text-white`:`bg-white text-slate-700 hover:bg-slate-100`}`,children:`Aadhar No`})]}),(0,y.jsx)(_,{printButtonLabel:`प्रिंट कार्ड`,data:{title:`राशन कार्ड विवरण`,subtitle:`राशन कार्ड संख्या: ${A.rationCardNo} | दुकान संख्या: ${A.fpsId}`,summaryLines:[`पता: ${A.address??``}`,`मोबाइल: ${A.mobile||`NA`}`,`राज्य: ${A.state||`उत्तर प्रदेश`}`],fileName:`राशन_कार्ड_${A.rationCardNo}.pdf`,customPrintHtml:x(T,D),rationCard:A,sections:[{heading:`परिवार के सदस्य (${A.members.length})`,head:[`क्र.`,D?`आधार नंबर`:`सदस्य आईडी`,`नाम`,`लिंग`,`आयु`],rows:T.members.map((e,t)=>[t+1,D&&(e.fullAadharNo||e.aadharNo)||e.memberId,e.name,e.gender??``,e.age??``])}]}})]})]}),T&&(0,y.jsxs)(`div`,{className:`flex flex-wrap items-center gap-3 text-xs bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-md px-3 py-2`,children:[(0,y.jsxs)(`span`,{children:[(0,y.jsx)(`strong`,{children:`खोजा गया आधार:`}),` `,T.searchedAadhaar||b]}),T.searchedMemberName&&(0,y.jsxs)(`span`,{children:[(0,y.jsx)(`strong`,{children:`सदस्य का नाम:`}),` `,T.searchedMemberName]}),(0,y.jsxs)(`span`,{children:[(0,y.jsx)(`strong`,{children:`राशन कार्ड संख्या:`}),` `,T.rationCardNo]}),(0,y.jsxs)(`span`,{children:[(0,y.jsx)(`strong`,{children:`दुकान संख्या (FPS ID):`}),` `,T.fpsId]})]})]})]}),T&&(0,y.jsx)(`div`,{className:`print:block print:m-0 print:p-0`,children:(0,y.jsxs)(`div`,{className:`max-w-4xl mx-auto grid md:grid-cols-2 gap-4 print:grid-cols-2 print:gap-2`,style:{printColorAdjust:`exact`,WebkitPrintColorAdjust:`exact`},children:[(0,y.jsxs)(`div`,{className:`rounded-xl overflow-hidden bg-white shadow-lg print:shadow-none border border-[#b39b8b] flex flex-col`,children:[(0,y.jsxs)(`div`,{className:`flex items-center justify-between px-3 py-2`,style:{backgroundColor:`#b39b8b`},children:[(0,y.jsxs)(`div`,{className:`h-9 w-9 rounded-full bg-white/90 border border-gray-400 flex items-center justify-center text-[8px] font-bold text-gray-700 text-center leading-tight`,children:[`UP`,(0,y.jsx)(`br`,{}),`GOVT`]}),(0,y.jsxs)(`div`,{className:`text-center leading-tight`,children:[(0,y.jsx)(`p`,{className:`text-[11px] font-bold text-gray-900`,children:`Food and Civil-`}),(0,y.jsx)(`p`,{className:`text-[11px] font-bold text-gray-900`,children:`Supplies Department`}),(0,y.jsx)(`p`,{className:`text-[10px] font-semibold text-gray-800`,children:`Government of Uttar Pradesh`})]}),(0,y.jsx)(`div`,{className:`h-9 w-9 rounded-full bg-white/90 border border-gray-400 flex items-center justify-center text-[8px] font-bold text-amber-700`,children:`खाद्य`})]}),(0,y.jsxs)(`div`,{className:`px-5 py-3 flex-1`,children:[(0,y.jsx)(`h3`,{className:`text-center text-lg font-bold mb-1`,style:{color:`#4553a5`},children:`Ration Card`}),(0,y.jsxs)(`p`,{className:`text-center text-sm font-medium text-gray-800 mb-2`,children:[`Fare Price Shop No: `,T.fpsId]}),(0,y.jsxs)(`div`,{className:`flex gap-4`,children:[(0,y.jsx)(`div`,{className:`h-24 w-20 border-2 border-gray-800 shrink-0`}),(0,y.jsxs)(`div`,{className:`space-y-1 text-[13px] text-gray-900 flex-1 min-w-0 break-words`,children:[(0,y.jsxs)(`p`,{children:[(0,y.jsx)(`span`,{className:`font-bold`,children:`Scheme Name:`}),` `,T.scheme]}),(0,y.jsxs)(`p`,{children:[(0,y.jsx)(`span`,{className:`font-bold`,children:`Head of Family:`}),` `,T.headName]}),(0,y.jsxs)(`p`,{children:[(0,y.jsx)(`span`,{className:`font-bold`,children:`Address:`}),` `,T.address||`NA`]}),(0,y.jsxs)(`p`,{children:[(0,y.jsx)(`span`,{className:`font-bold`,children:`Mobile Number:`}),` `,T.mobile||`NA`]})]})]}),(0,y.jsxs)(`div`,{className:`flex items-end justify-between mt-4 px-1`,children:[(0,y.jsxs)(`div`,{className:`text-center`,children:[(0,y.jsx)(`div`,{className:`w-20 border-t border-gray-800`}),(0,y.jsx)(`p`,{className:`text-[10px] text-gray-700 mt-0.5`,children:`Signature`})]}),(0,y.jsxs)(`div`,{className:`text-center`,children:[(0,y.jsx)(`p`,{className:`text-sm font-bold text-gray-900`,children:`Ration Card Number`}),(0,y.jsx)(`p`,{className:`text-lg font-bold tracking-widest`,style:{color:`#4553a5`},children:T.rationCardNo})]}),(0,y.jsxs)(`div`,{className:`text-center`,children:[(0,y.jsx)(`div`,{className:`w-20 border-t border-gray-800`}),(0,y.jsx)(`p`,{className:`text-[10px] text-gray-700 mt-0.5`,children:`Signature`})]})]})]}),(0,y.jsxs)(`div`,{className:`flex justify-between px-4 py-1.5 text-[10px] text-white`,style:{backgroundColor:`#b39b8b`},children:[(0,y.jsx)(`span`,{children:`☎ 18001800150`}),(0,y.jsx)(`span`,{children:`✉ up.fncs@gmail.com`})]})]}),(0,y.jsxs)(`div`,{className:`rounded-xl overflow-hidden bg-white shadow-lg print:shadow-none border border-[#b39b8b] flex flex-col`,children:[(0,y.jsxs)(`div`,{className:`flex items-center justify-between px-3 py-2`,style:{backgroundColor:`#b39b8b`},children:[(0,y.jsxs)(`div`,{className:`h-9 w-9 rounded-full bg-white/90 border border-gray-400 flex items-center justify-center text-[8px] font-bold text-gray-700 text-center leading-tight`,children:[`UP`,(0,y.jsx)(`br`,{}),`GOVT`]}),(0,y.jsxs)(`div`,{className:`text-center leading-tight`,children:[(0,y.jsx)(`p`,{className:`text-[11px] font-bold text-gray-900`,children:`Food and Civil-`}),(0,y.jsx)(`p`,{className:`text-[11px] font-bold text-gray-900`,children:`Supplies Department`}),(0,y.jsx)(`p`,{className:`text-[10px] font-semibold text-gray-800`,children:`Government of Uttar Pradesh`})]}),(0,y.jsx)(`div`,{className:`h-9 w-9`})]}),(0,y.jsx)(`div`,{className:`px-4 py-3 flex-1`,children:(0,y.jsxs)(`table`,{className:`w-full text-left text-[11px]`,children:[(0,y.jsx)(`thead`,{children:(0,y.jsxs)(`tr`,{className:`text-gray-900`,children:[(0,y.jsx)(`th`,{className:`py-1 pr-2 font-bold`,children:`Sr`}),(0,y.jsx)(`th`,{className:`py-1 pr-2 font-bold`,children:`Member Name`}),(0,y.jsx)(`th`,{className:`py-1 pr-2 font-bold`,children:D?`Aadhar No`:`Member ID`}),(0,y.jsx)(`th`,{className:`py-1 pr-2 font-bold`,children:`Gender`}),(0,y.jsx)(`th`,{className:`py-1 font-bold text-right`,children:`Age`})]})}),(0,y.jsx)(`tbody`,{className:`text-gray-800`,children:T.members.map((e,t)=>(0,y.jsxs)(`tr`,{children:[(0,y.jsx)(`td`,{className:`py-1 pr-2`,children:t+1}),(0,y.jsx)(`td`,{className:`py-1 pr-2 font-medium`,children:e.name}),(0,y.jsx)(`td`,{className:`py-1 pr-2 font-mono`,children:D&&(e.fullAadharNo||e.aadharNo)||e.memberId}),(0,y.jsx)(`td`,{className:`py-1 pr-2`,children:e.gender}),(0,y.jsx)(`td`,{className:`py-1 text-right`,children:e.age})]},e.memberId||t))})]})}),(0,y.jsxs)(`div`,{className:`flex justify-between px-4 py-1.5 text-[10px] text-white`,style:{backgroundColor:`#b39b8b`},children:[(0,y.jsx)(`span`,{children:`☎ 18001800150`}),(0,y.jsx)(`span`,{children:`✉ up.fncs@gmail.com`})]})]})]})})]})}export{S as default};