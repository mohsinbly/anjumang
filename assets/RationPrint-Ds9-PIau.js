import{Ft as e,L as t,Nt as n,Tt as r,W as i,a,c as o,i as s,jt as c,l,mt as u,o as d,r as f,s as p,wt as m}from"./index-BaDAj0Nd.js";import{t as h}from"./ReportActions-D0XQtJd3.js";var g=e(n(),1),_=c();function v(e){return String(e??``).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`)}function y(e){let t=e.members.map((e,t)=>`
      <tr>
        <td style="padding:4px 6px;border-bottom:1px solid #e5e7eb;">${t+1}</td>
        <td style="padding:4px 6px;border-bottom:1px solid #e5e7eb;font-weight:600;">${v(e.name)}</td>
        <td style="padding:4px 6px;border-bottom:1px solid #e5e7eb;font-family:monospace;">${v(e.memberId)}</td>
        <td style="padding:4px 6px;border-bottom:1px solid #e5e7eb;">${v(e.gender??``)}</td>
        <td style="padding:4px 6px;border-bottom:1px solid #e5e7eb;text-align:right;">${v(String(e.age??``))}</td>
      </tr>`).join(``);return`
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
            Fare Price Shop No: ${v(e.fpsId)}
          </div>
          <div style="display:flex;gap:14px;align-items:flex-start;">
            <div style="width:76px;height:92px;border:2px solid #1f2937;flex-shrink:0;"></div>
            <div style="font-size:12.5px;color:#111827;line-height:1.55;flex:1;min-width:0;overflow-wrap:anywhere;">
              <div><strong>Scheme Name:</strong> ${v(e.scheme)}</div>
              <div><strong>Head of Family:</strong> ${v(e.headName)}</div>
              <div><strong>Address:</strong> ${v(e.address||`NA`)}</div>
              <div><strong>Mobile Number:</strong> ${v(e.mobile||`NA`)}</div>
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
                ${v(e.rationCardNo)}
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
                <th style="padding:4px 6px;font-weight:800;">Member ID</th>
                <th style="padding:4px 6px;font-weight:800;">Gender</th>
                <th style="padding:4px 6px;font-weight:800;text-align:right;">Age</th>
              </tr>
            </thead>
            <tbody>
              ${t}
            </tbody>
          </table>
        </div>

        <div style="background:#b39b8b;padding:6px 14px;display:flex;justify-content:space-between;font-size:10px;color:#ffffff;font-weight:600;">
          <span>&#9742; 18001800150</span>
          <span>&#9993; up.fncs@gmail.com</span>
        </div>
      </div>
    </div>
  `}function b(){let[e,n]=(0,g.useState)(``),c=m(),v=async()=>{if(e){c.reset();try{for(let t=0;t<2;t++)try{await c.mutateAsync({data:{rationCardNo:e.trim(),captcha:``,salt:``,includeFullAadhaar:!1}});return}catch(e){let n=e;if((n.status===502||n.status===503||n.status===504)&&t===0){r.info(`सर्वर धीमा है — स्वतः पुनः प्रयास हो रहा है...`,{id:`rc-print-retry`,duration:2500}),await new Promise(e=>setTimeout(e,2e3));continue}r.error(n.data?.error||`Ration card nahi mila, phir se koshish karein`);return}}catch(e){let t=e;r.error(t.data?.error||`Ration card nahi mila, phir se koshish karein`)}}},b=c.data;return(0,_.jsxs)(`div`,{className:`space-y-6`,children:[(0,_.jsxs)(`div`,{className:`print:hidden`,children:[(0,_.jsx)(`h2`,{className:`text-3xl font-bold tracking-tight text-gray-900`,children:`Ration Card Print (राशन कार्ड प्रिंट)`}),(0,_.jsx)(`p`,{className:`text-muted-foreground mt-1`,children:`12 अंकों का राशन कार्ड नंबर डालें और सरकारी फॉर्मेट में प्रिंट या PDF डाउनलोड करें।`})]}),(0,_.jsxs)(a,{className:`shadow-sm print:hidden`,children:[(0,_.jsxs)(o,{className:`pb-4`,children:[(0,_.jsx)(l,{className:`text-lg`,children:`Fetch Ration Card`}),(0,_.jsx)(p,{children:`Enter the 12-digit ration card number to generate a printable view.`})]}),(0,_.jsx)(d,{children:(0,_.jsxs)(`div`,{className:`flex flex-wrap gap-4 items-end`,children:[(0,_.jsxs)(`div`,{className:`space-y-2 w-64 max-w-sm`,children:[(0,_.jsx)(f,{children:`Ration Card Number`}),(0,_.jsx)(s,{value:e,onChange:e=>n(e.target.value),onKeyDown:t=>{t.key===`Enter`&&e.trim()&&!c.isPending&&v()},placeholder:`e.g. 214000000000`})]}),(0,_.jsxs)(u,{onClick:v,disabled:!e.trim()||c.isPending,className:`w-32`,children:[c.isPending?(0,_.jsx)(i,{className:`h-4 w-4 mr-2 animate-spin`}):(0,_.jsx)(t,{className:`h-4 w-4 mr-2`}),`Fetch Details`]}),b&&(0,_.jsx)(`div`,{className:`ml-auto flex items-center gap-2`,children:(0,_.jsx)(h,{printButtonLabel:`प्रिंट कार्ड`,data:{title:`राशन कार्ड विवरण`,subtitle:`राशन कार्ड संख्या: ${b.rationCardNo} | दुकान संख्या: ${b.fpsId}`,summaryLines:[`पता: ${b.address}`,`मोबाइल: ${b.mobile||`NA`}`,`राज्य: ${b.state||`उत्तर प्रदेश`}`],fileName:`राशन_कार्ड_${b.rationCardNo}.pdf`,customPrintHtml:y(b),rationCard:b,sections:[{heading:`परिवार के सदस्य (${b.members.length})`,head:[`क्र.`,`सदस्य आईडी`,`नाम`,`लिंग`,`आयु`],rows:b.members.map((e,t)=>[t+1,e.memberId,e.name,e.gender,e.age])}]}})})]})})]}),b&&(0,_.jsx)(`div`,{className:`print:block print:m-0 print:p-0`,children:(0,_.jsxs)(`div`,{className:`max-w-4xl mx-auto grid md:grid-cols-2 gap-4 print:grid-cols-2 print:gap-2`,style:{printColorAdjust:`exact`,WebkitPrintColorAdjust:`exact`},children:[(0,_.jsxs)(`div`,{className:`rounded-xl overflow-hidden bg-white shadow-lg print:shadow-none border border-[#b39b8b] flex flex-col`,children:[(0,_.jsxs)(`div`,{className:`flex items-center justify-between px-3 py-2`,style:{backgroundColor:`#b39b8b`},children:[(0,_.jsxs)(`div`,{className:`h-9 w-9 rounded-full bg-white/90 border border-gray-400 flex items-center justify-center text-[8px] font-bold text-gray-700 text-center leading-tight`,children:[`UP`,(0,_.jsx)(`br`,{}),`GOVT`]}),(0,_.jsxs)(`div`,{className:`text-center leading-tight`,children:[(0,_.jsx)(`p`,{className:`text-[11px] font-bold text-gray-900`,children:`Food and Civil-`}),(0,_.jsx)(`p`,{className:`text-[11px] font-bold text-gray-900`,children:`Supplies Department`}),(0,_.jsx)(`p`,{className:`text-[10px] font-semibold text-gray-800`,children:`Government of Uttar Pradesh`})]}),(0,_.jsx)(`div`,{className:`h-9 w-9 rounded-full bg-white/90 border border-gray-400 flex items-center justify-center text-[8px] font-bold text-amber-700`,children:`खाद्य`})]}),(0,_.jsxs)(`div`,{className:`px-5 py-3 flex-1`,children:[(0,_.jsx)(`h3`,{className:`text-center text-lg font-bold mb-1`,style:{color:`#4553a5`},children:`Ration Card`}),(0,_.jsxs)(`p`,{className:`text-center text-sm font-medium text-gray-800 mb-2`,children:[`Fare Price Shop No: `,b.fpsId]}),(0,_.jsxs)(`div`,{className:`flex gap-4`,children:[(0,_.jsx)(`div`,{className:`h-24 w-20 border-2 border-gray-800 shrink-0`}),(0,_.jsxs)(`div`,{className:`space-y-1 text-[13px] text-gray-900 flex-1 min-w-0 break-words`,children:[(0,_.jsxs)(`p`,{children:[(0,_.jsx)(`span`,{className:`font-bold`,children:`Scheme Name:`}),` `,b.scheme]}),(0,_.jsxs)(`p`,{children:[(0,_.jsx)(`span`,{className:`font-bold`,children:`Head of Family:`}),` `,b.headName]}),(0,_.jsxs)(`p`,{children:[(0,_.jsx)(`span`,{className:`font-bold`,children:`Address:`}),` `,b.address||`NA`]}),(0,_.jsxs)(`p`,{children:[(0,_.jsx)(`span`,{className:`font-bold`,children:`Mobile Number:`}),` `,b.mobile||`NA`]})]})]}),(0,_.jsxs)(`div`,{className:`flex items-end justify-between mt-4 px-1`,children:[(0,_.jsxs)(`div`,{className:`text-center`,children:[(0,_.jsx)(`div`,{className:`w-20 border-t border-gray-800`}),(0,_.jsx)(`p`,{className:`text-[10px] text-gray-700 mt-0.5`,children:`Signature`})]}),(0,_.jsxs)(`div`,{className:`text-center`,children:[(0,_.jsx)(`p`,{className:`text-sm font-bold text-gray-900`,children:`Ration Card Number`}),(0,_.jsx)(`p`,{className:`text-lg font-bold tracking-widest`,style:{color:`#4553a5`},children:b.rationCardNo})]}),(0,_.jsxs)(`div`,{className:`text-center`,children:[(0,_.jsx)(`div`,{className:`w-20 border-t border-gray-800`}),(0,_.jsx)(`p`,{className:`text-[10px] text-gray-700 mt-0.5`,children:`Signature`})]})]})]}),(0,_.jsxs)(`div`,{className:`flex justify-between px-4 py-1.5 text-[10px] text-white`,style:{backgroundColor:`#b39b8b`},children:[(0,_.jsx)(`span`,{children:`☎ 18001800150`}),(0,_.jsx)(`span`,{children:`✉ up.fncs@gmail.com`})]})]}),(0,_.jsxs)(`div`,{className:`rounded-xl overflow-hidden bg-white shadow-lg print:shadow-none border border-[#b39b8b] flex flex-col`,children:[(0,_.jsxs)(`div`,{className:`flex items-center justify-between px-3 py-2`,style:{backgroundColor:`#b39b8b`},children:[(0,_.jsxs)(`div`,{className:`h-9 w-9 rounded-full bg-white/90 border border-gray-400 flex items-center justify-center text-[8px] font-bold text-gray-700 text-center leading-tight`,children:[`UP`,(0,_.jsx)(`br`,{}),`GOVT`]}),(0,_.jsxs)(`div`,{className:`text-center leading-tight`,children:[(0,_.jsx)(`p`,{className:`text-[11px] font-bold text-gray-900`,children:`Food and Civil-`}),(0,_.jsx)(`p`,{className:`text-[11px] font-bold text-gray-900`,children:`Supplies Department`}),(0,_.jsx)(`p`,{className:`text-[10px] font-semibold text-gray-800`,children:`Government of Uttar Pradesh`})]}),(0,_.jsx)(`div`,{className:`h-9 w-9`})]}),(0,_.jsx)(`div`,{className:`px-4 py-3 flex-1`,children:(0,_.jsxs)(`table`,{className:`w-full text-left text-[11px]`,children:[(0,_.jsx)(`thead`,{children:(0,_.jsxs)(`tr`,{className:`text-gray-900`,children:[(0,_.jsx)(`th`,{className:`py-1 pr-2 font-bold`,children:`Sr`}),(0,_.jsx)(`th`,{className:`py-1 pr-2 font-bold`,children:`Member Name`}),(0,_.jsx)(`th`,{className:`py-1 pr-2 font-bold`,children:`Member ID`}),(0,_.jsx)(`th`,{className:`py-1 pr-2 font-bold`,children:`Gender`}),(0,_.jsx)(`th`,{className:`py-1 font-bold text-right`,children:`Age`})]})}),(0,_.jsx)(`tbody`,{className:`text-gray-800`,children:b.members.map((e,t)=>(0,_.jsxs)(`tr`,{children:[(0,_.jsx)(`td`,{className:`py-1 pr-2`,children:t+1}),(0,_.jsx)(`td`,{className:`py-1 pr-2 font-medium`,children:e.name}),(0,_.jsx)(`td`,{className:`py-1 pr-2 font-mono`,children:e.memberId}),(0,_.jsx)(`td`,{className:`py-1 pr-2`,children:e.gender}),(0,_.jsx)(`td`,{className:`py-1 text-right`,children:e.age})]},e.memberId))})]})}),(0,_.jsxs)(`div`,{className:`flex justify-between px-4 py-1.5 text-[10px] text-white`,style:{backgroundColor:`#b39b8b`},children:[(0,_.jsx)(`span`,{children:`☎ 18001800150`}),(0,_.jsx)(`span`,{children:`✉ up.fncs@gmail.com`})]})]})]})})]})}export{b as default};