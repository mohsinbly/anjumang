import{At as e,B as t,Ft as n,G as r,L as i,Nt as a,Tt as o,W as s,a as c,bt as l,c as u,i as d,it as f,jt as p,l as m,mt as h,o as g,ot as _,pt as v,r as y}from"./index-BaDAj0Nd.js";import{t as ee}from"./useFpsLock-CNojbg7D.js";import{t as te}from"./save-BlFMr65W.js";import{t as ne}from"./info-BnceqGWR.js";import{t as re}from"./rotate-ccw-BxO4cwpa.js";var ie=v(`sliders-horizontal`,[[`path`,{d:`M10 5H3`,key:`1qgfaw`}],[`path`,{d:`M12 19H3`,key:`yhmn1j`}],[`path`,{d:`M14 3v4`,key:`1sua03`}],[`path`,{d:`M16 17v4`,key:`1q0r14`}],[`path`,{d:`M21 12h-9`,key:`1o4lsq`}],[`path`,{d:`M21 19h-5`,key:`1rlt1p`}],[`path`,{d:`M21 5h-7`,key:`1oszz2`}],[`path`,{d:`M8 10v4`,key:`tgpxqk`}],[`path`,{d:`M8 12H3`,key:`a7s4jb`}]]),b=n(a(),1),x=p(),ae=[`जमाकर्ता प्रति`,`बैंक प्रति`,`विभागीय प्रति`],oe=[`जमाकर्ता प्रति`,`गोदाम प्रभारी प्रति`],se=[{value:1,label:`जनवरी (January)`},{value:2,label:`फरवरी (February)`},{value:3,label:`मार्च (March)`},{value:4,label:`अप्रैल (April)`},{value:5,label:`मई (May)`},{value:6,label:`जून (June)`},{value:7,label:`जुलाई (July)`},{value:8,label:`अगस्त (August)`},{value:9,label:`सितम्बर (September)`},{value:10,label:`अक्टूबर (October)`},{value:11,label:`नवम्बर (November)`},{value:12,label:`दिसम्बर (December)`}],S=Math.max(2026,new Date().getFullYear()),ce=Array.from({length:S-2019+1},(e,t)=>S-t),C=`animadhu_nfsa_challan_shop_prefs_v1`,w=`animadhu_nfsa_challan_dist_prefs_v1`;function T(e){return Math.round((Number.isFinite(e)?e:0)*1e5)/1e5}function E(e){return Math.round((Number.isFinite(e)?e:0)*100)/100}function D(e){return T(e).toFixed(5)}function O(e){return E(e).toFixed(2)}function k(e){return String(e??``).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#39;`)}function le(e){let t=String(e.getDate()).padStart(2,`0`),n=String(e.getMonth()+1).padStart(2,`0`),r=e.getFullYear(),i=e.getHours(),a=String(e.getMinutes()).padStart(2,`0`),o=i>=12?`PM`:`AM`;return i=i%12||12,`${t}/${n}/${r} ${i}:${a} ${o}`}function A(e){return e.layoutVersion===`v2026`||e.year>=2025}function ue(e){let t=String(e||``).replace(/\D/g,``);return t.length===10?`${t.slice(0,2)}XXXXXX${t.slice(-2)}`:e||`........................`}function de(e){let t=e.schemes[0],n=e.schemes[1];return[{serialNo:1,commodity:`wheat`,labelHi:`गेहूँ`,idx:0},{serialNo:2,commodity:`rice`,labelHi:`चावल`,idx:1}].map(({serialNo:e,commodity:r,labelHi:i,idx:a})=>{let o=t.rows[a],s=n.rows[a],c=T(Math.max(0,o.allotmentQ+(o.portabilityExtraQ??0)-o.prevAvsheshQ-(o.pmgkayAdjQ??0))),l=T(Math.max(0,s.allotmentQ+(s.portabilityExtraQ??0)-s.prevAvsheshQ-(s.pmgkayAdjQ??0))),u=T(c+l),d=T(Math.round(u*2)/2),f=T(Math.min(d,c));return{serialNo:e,commodity:r,labelHi:i,aayRow:o,phhRow:s,aayEstQ:c,phhEstQ:l,estTotalQ:u,goTotalQ:d,aayActualQ:f,phhActualQ:T(Math.max(0,d-f))}})}function j(e,t=!1){let n=T(Math.max(0,e.allotmentQ)),r=T(Math.max(0,e.portabilityExtraQ??0)),i=T(Math.max(0,e.prevAvsheshQ)),a=T(Math.max(0,e.pmgkayAdjQ??0)),o=T(Math.max(0,n+r-i-a)),s=E(Math.max(0,e.consumerRate)),c=E(Math.max(0,e.labhanshRate)),l=E(Math.max(0,e.posRate)),u=E(Math.max(0,e.doorstepRate)),d=E(Math.max(0,s-(c+l+u))),f=E(t?Math.max(0,e.amount):o*100*d),p=T(Math.max(0,e.freeDistQ)),m=E(Math.max(0,e.freeLabhansh)),h=E(Math.max(0,e.freeDoorstep));return{...e,allotmentQ:n,portabilityExtraQ:r,prevAvsheshQ:i,pmgkayAdjQ:a,liftingQ:o,consumerRate:s,labhanshRate:c,posRate:l,doorstepRate:u,issueRate:d,amount:f,freeDistQ:p,freeLabhansh:m,freeDoorstep:h}}function M(e){try{let t=localStorage.getItem(e);if(!t)return{};let n=JSON.parse(t);return n&&typeof n==`object`?n:{}}catch{return{}}}function fe(e,t){try{localStorage.setItem(e,JSON.stringify(t))}catch{}}var pe={kotedarBank:``,kotedarBranch:``,kotedarAccountNo:``,maskAccountNo:!1,govtBank:``,govtAccountNo:``,govtAccountHolder:``,govtBranch:``,govtIfsc:``,depositDate:``,utrNo:``};function N(e,t,n,r,i,a){let o=e.areaType===`U`?`नगरीय`:`ग्रामीण`,s=e.areaType===`U`?`नगरीय निकाय(Town/Nikay)`:`विकास खंड(Block)`,c=e.areaType===`U`?`वार्ड / क्षेत्र (Ward/Area)`:`ग्राम पंचायत (Gram Panchayat)`,l=(e,t)=>{let n=e.trim(),r=t.trim();return n&&r&&n.toLowerCase()!==r.toLowerCase()?`${k(n)} ( ${k(r)} )`:k(n||r||`—`)},u=de(e),d=e.schemes[0].cards,f=`${e.schemes[1].cards}<br/>कार्ड-<br/>${e.schemes[1].units}<br/>यूनिट`,p=u.map(e=>`
      <tr>
        <td rowspan="2" class="c-left v26-mid">${e.serialNo}.</td>
        <td class="c-left">अन्त्योदय<br/>(Antyodaya)</td>
        <td class="c-left">${d} कार्ड</td>
        <td class="c-left">${k(e.labelHi)}</td>
        <td class="c-right c-num">${D(e.aayRow.allotmentQ)}</td>
        <td class="c-right c-num">${D(e.aayRow.portabilityExtraQ??0)}</td>
        <td class="c-right c-num">${D(e.aayRow.prevAvsheshQ)}</td>
        <td class="c-right c-num">${D(e.aayRow.pmgkayAdjQ??0)}</td>
        <td class="c-right c-num">${D(e.aayEstQ)}</td>
        <td rowspan="2" class="c-right c-num v26-mid">${D(e.estTotalQ)}</td>
        <td rowspan="2" class="c-right c-num v26-mid">${D(e.goTotalQ)}</td>
        <td class="c-right c-num">${D(e.aayActualQ)}</td>
        <td class="c-right c-num">${O(e.aayRow.amount)}</td>
      </tr>
      <tr>
        <td class="c-left">पात्र गृहस्थी<br/>(PHH)</td>
        <td class="c-left">${f}</td>
        <td class="c-left">${k(e.labelHi)}</td>
        <td class="c-right c-num">${D(e.phhRow.allotmentQ)}</td>
        <td class="c-right c-num">${D(e.phhRow.portabilityExtraQ??0)}</td>
        <td class="c-right c-num">${D(e.phhRow.prevAvsheshQ)}</td>
        <td class="c-right c-num">${D(e.phhRow.pmgkayAdjQ??0)}</td>
        <td class="c-right c-num">${D(e.phhEstQ)}</td>
        <td class="c-right c-num">${D(e.phhActualQ)}</td>
        <td class="c-right c-num">${O(e.phhRow.amount)}</td>
      </tr>`).join(``),m=k(e.kotedarEn||e.kotedarHi||`—`),h=k(ue(e.mobile));return`
    <div class="nfsa-sheet v26-sheet${a?` nfsa-page-break`:``}">
      <div class="nfsa-header v26-header">
        <div class="nfsa-title">खाद्य एवं रसद विभाग, उत्तर प्रदेश</div>
        <div class="nfsa-title">ई-चालान फार्म (${k(o)} ) - ${k(n)}</div>
        <div class="nfsa-subtitle">NFSA खाद्यान हेतु (नियमित)</div>
      </div>

      <table class="nfsa-meta-top v26-meta-top">
        <tr>
          <td class="meta-lbl" style="width:15%;">माह(Month)</td>
          <td style="width:44%;">${k(e.monthHi)}</td>
          <td class="meta-lbl" style="width:30%;">वित्तीय वर्ष(Financial Year)</td>
          <td style="width:11%;">${k(e.financialYear)}</td>
        </tr>
      </table>

      <table class="nfsa-shop-box v26-shop-box">
        <colgroup>
          <col style="width:42.5%;" />
          <col style="width:25.5%;" />
          <col style="width:17.5%;" />
          <col style="width:14.5%;" />
        </colgroup>
        <tr>
          <td class="lbl">चालान संख्या(Challan No)</td>
          <td class="val" colspan="3">${k(e.challanNo||`—`)}</td>
        </tr>
        <tr>
          <td class="lbl">जिला(District)</td>
          <td class="val" colspan="3">${l(e.districtHi,e.districtEn)}</td>
        </tr>
        <tr>
          <td class="lbl">${k(s)}</td>
          <td class="val" colspan="3">${l(e.blockHi,e.blockEn)}</td>
        </tr>
        <tr>
          <td class="lbl">${k(c)}</td>
          <td class="val" colspan="3">${l(e.gpOrWardHi,e.gpOrWardEn)}</td>
        </tr>
        <tr>
          <td class="lbl">कोटेदार का नाम(Name of Kotedaar)</td>
          <td class="val" colspan="3">${l(e.kotedarHi,e.kotedarEn)}</td>
        </tr>
        <tr>
          <td class="lbl">दुकान आई० डी० (Shop ID)</td>
          <td class="val">${k(e.fpsId)}</td>
          <td class="lbl">दुकान संख्या(Shop No.)</td>
          <td class="val">${k(e.shopNo||``)}</td>
        </tr>
        ${e.attachedShopText?.trim()?`<tr>
          <td class="lbl">सम्बद्ध दुकान विवरण (Attached Shop)</td>
          <td class="val c-bold" colspan="3">${k(e.attachedShopText.trim())}</td>
        </tr>`:``}
      </table>

      <div class="nfsa-sec-heading v26-sec-heading">खाद्यान्न आवंटन विवरण</div>

      <table class="v26-main-table">
        <colgroup>
          <col style="width:5.4%;" />
          <col style="width:10.0%;" />
          <col style="width:6.8%;" />
          <col style="width:5.0%;" />
          <col style="width:8.2%;" />
          <col style="width:8.0%;" />
          <col style="width:7.8%;" />
          <col style="width:7.8%;" />
          <col style="width:8.0%;" />
          <col style="width:8.2%;" />
          <col style="width:8.3%;" />
          <col style="width:8.2%;" />
          <col style="width:8.3%;" />
        </colgroup>
        <thead>
          <tr>
            <th>क्रं०सं०</th>
            <th>योजना</th>
            <th>कार्ड / यूनिट जिन पर आवंटन जारी हुआ (${k(e.prev2MonthHi)} )</th>
            <th>वस्तु विवरण</th>
            <th>मात्रा (कुंतल)</th>
            <th>पोर्टेबिलिटी हेतू अतिरिक्त खाद्यान्न</th>
            <th>गत माह का अवशेष (${k(e.prev2MonthHi)} )</th>
            <th>PMGKAY योजना की त्रुटिपूर्ण मात्रा का समायोजन</th>
            <th>उठान हेतु आंकलित मात्रा (कुंतल)</th>
            <th>उठान हेतु आंकलित कुल मात्रा (कुंतल)</th>
            <th>जिंसवार उठान की कुल मात्रा (कुंतल) (G.O. के आधार पर)</th>
            <th>योजनावार उठान की वास्तिविक मात्रा (कुंतल)</th>
            <th>धनराशि(रु०)</th>
          </tr>
          <tr class="col-num-row">
            <th>1</th>
            <th>2</th>
            <th>3</th>
            <th>4</th>
            <th>5</th>
            <th>6</th>
            <th>7</th>
            <th>8</th>
            <th>9</th>
            <th>10</th>
            <th>11</th>
            <th>12</th>
            <th>13</th>
          </tr>
        </thead>
        <tbody>
          ${p}
          <tr class="sum-row">
            <td colspan="12" class="c-right c-bold" style="padding-right:10px;">योग ( Total Amount )</td>
            <td class="c-right c-bold c-num">${O(r.totalCol13)}</td>
          </tr>
          <tr class="sum-row">
            <td colspan="12" class="c-right c-bold" style="padding-right:10px;">अग्रिम जमा धनराशि(रु०)</td>
            <td class="c-right c-bold c-num">${O(e.advanceDeposit)}</td>
          </tr>
          <tr class="sum-row net-row">
            <td colspan="12" class="c-right c-bold" style="padding-right:10px;">कुल धनराशि(Net Amount)(रु०)</td>
            <td class="c-right c-bold c-num">${O(r.netAmount)}</td>
          </tr>
        </tbody>
      </table>

      <table class="v26-footer-sign">
        <tr>
          <td style="width:72%;vertical-align:middle;text-align:left;padding-top:12px;">
            <div class="v26-sign-line c-bold">दिनांक ${k(t.depositDate||`......................................`)}</div>
          </td>
          <td style="width:28%;vertical-align:top;text-align:left;">
            <div class="v26-sign-line c-bold">हस्ताक्षर .............................................</div>
            <div class="v26-sign-line"><span class="c-bold">नाम:</span> ${m}</div>
            <div class="v26-sign-line"><span class="c-bold">मोबाइल नं०:</span> ${h}</div>
            <div class="v26-print-line">Print Time: ${k(i)}</div>
          </td>
        </tr>
      </table>
    </div>
  `}function me(e,t,n,r,i,a){if(A(e))return N(e,t,n,r,i,a);let o=e.areaType===`U`?`नगरीय`:`ग्रामीण`,s=e.areaType===`U`?`नगरीय निकाय(Town/Nikay)`:`विकास खंड(Block)`,c=e.areaType===`U`?`वार्ड / क्षेत्र (Ward/Area)`:`ग्राम पंचायत (Gram Panchayat)`,l=(e,t)=>{let n=e.trim(),r=t.trim();return n&&r&&n.toLowerCase()!==r.toLowerCase()?`${k(n)} ( ${k(r)} )`:k(n||r||`—`)},u=(e,t)=>{let n=e.scheme===`AAY`?`${e.cards} कार्ड`:`${e.cards}<br/>कार्ड-<br/>${e.units}<br/>यूनिट`,r=e.scheme===`AAY`?`अन्त्योदय<br/>(Antyodaya)`:`पात्र गृहस्थी<br/>(PHH)`;return e.rows.map((e,i)=>`<tr>
          ${i===0?`<td rowspan="3" class="c-left">${t}.</td>
               <td rowspan="3" class="c-center">${r}</td>
               <td rowspan="3" class="c-center">${n}</td>`:``}
          <td class="c-left">${k(e.labelHi)}</td>
          <td class="c-right c-num">${D(e.allotmentQ)}</td>
          <td class="c-right c-num">${D(e.prevAvsheshQ)}</td>
          <td class="c-right c-num">${D(e.liftingQ)}</td>
          <td class="c-right c-num">${O(e.consumerRate)}</td>
          <td class="c-right c-num">${O(e.labhanshRate)}</td>
          <td class="c-right c-num">${O(e.posRate)}</td>
          <td class="c-right c-num">${O(e.doorstepRate)}</td>
          <td class="c-right c-num">${O(e.issueRate)}</td>
          <td class="c-right c-num">${O(e.amount)}</td>
          <td class="c-right c-num">${O(e.freeLabhansh)}</td>
          <td class="c-right c-num">${O(e.freeDoorstep)}</td>
        </tr>`).join(``)};return`
    <div class="nfsa-sheet${a?` nfsa-page-break`:``}">
      <div class="nfsa-header">
        <div class="nfsa-title">ई-चालान फार्म (${k(o)} ) - ${k(n)}</div>
        <div class="nfsa-subtitle">खाद्य एवं रसद विभाग, उत्तर प्रदेश</div>
        <div class="nfsa-subtitle">NFSA खाद्यान्न हेतु (नियमित)</div>
      </div>

      <table class="nfsa-meta-top">
        <tr>
          <td class="meta-lbl" style="width:15%;">माह(Month)</td>
          <td style="width:40%;">${k(e.monthHi)}</td>
          <td class="meta-lbl" style="width:25%;">वित्तीय वर्ष(Financial Year)</td>
          <td style="width:20%;">${k(e.financialYear)}</td>
        </tr>
      </table>

      <table class="nfsa-shop-box">
        <colgroup>
          <col style="width:38.5%;" />
          <col style="width:22.5%;" />
          <col style="width:18.5%;" />
          <col style="width:20.5%;" />
        </colgroup>
        <tr>
          <td class="lbl">चालान संख्या(Challan No)</td>
          <td class="val c-bold" colspan="3">${k(e.challanNo||`—`)}</td>
        </tr>
        <tr>
          <td class="lbl">जिला(District)</td>
          <td class="val" colspan="3">${l(e.districtHi,e.districtEn)}</td>
        </tr>
        <tr>
          <td class="lbl">${k(s)}</td>
          <td class="val" colspan="3">${l(e.blockHi,e.blockEn)}</td>
        </tr>
        <tr>
          <td class="lbl">${k(c)}</td>
          <td class="val" colspan="3">${l(e.gpOrWardHi,e.gpOrWardEn)}</td>
        </tr>
        <tr>
          <td class="lbl">कोटेदार का नाम(Name of Kotedaar)</td>
          <td class="val" colspan="3">${l(e.kotedarHi,e.kotedarEn)}</td>
        </tr>
        <tr>
          <td class="lbl">दुकान आई० डी० (Shop ID)</td>
          <td class="val">${k(e.fpsId)}</td>
          <td class="lbl">दुकान संख्या(Shop No.)</td>
          <td class="val">${k(e.shopNo||``)}</td>
        </tr>
        ${e.attachedShopText?.trim()?`<tr>
          <td class="lbl">सम्बद्ध दुकान विवरण (Attached Shop)</td>
          <td class="val c-bold" colspan="3">${k(e.attachedShopText.trim())}</td>
        </tr>`:``}
      </table>

      <div class="nfsa-sec-heading">खाद्यान्न आवंटन विवरण</div>

      <table class="nfsa-main-table">
        <colgroup>
          <col style="width:3.0%;" />
          <col style="width:8.0%;" />
          <col style="width:6.0%;" />
          <col style="width:4.8%;" />
          <col style="width:7.5%;" />
          <col style="width:7.3%;" />
          <col style="width:7.5%;" />
          <col style="width:5.5%;" />
          <col style="width:4.3%;" />
          <col style="width:4.1%;" />
          <col style="width:5.0%;" />
          <col style="width:11.2%;" />
          <col style="width:8.3%;" />
          <col style="width:9.0%;" />
          <col style="width:8.5%;" />
        </colgroup>
        <thead>
          <tr>
            <th rowspan="2">क्र०सं०</th>
            <th rowspan="2">योजना</th>
            <th rowspan="2">कार्ड / यूनिट जिन पर आवंटन जारी हुआ (${k(e.prev2MonthHi)} )</th>
            <th rowspan="2">वस्तु विवरण</th>
            <th rowspan="2">मात्रा (कुंतल)</th>
            <th rowspan="2">गत माह का अवशेष (${k(e.prev2MonthHi)} )</th>
            <th rowspan="2">उठान हेतु मात्रा (कुंतल)</th>
            <th rowspan="2">उपभोक्ता दर प्रति कि०ग्रा०</th>
            <th colspan="3">कोटेदार हेतु मान्य कटौतियां प्रति कि०ग्रा०</th>
            <th rowspan="2">कोटेदार को निर्गमन दर</th>
            <th rowspan="2">धनराशि(रु०)</th>
            <th colspan="2">निःशुल्क गेहूँ/चावल(माह ${k(e.prev2MonthHi)} ) हेतु मान्य कटौतियां</th>
          </tr>
          <tr>
            <th>लाभांश</th>
            <th>पी० ओ० एस०</th>
            <th>डोर स्टेप डिलीवरी</th>
            <th>लाभांश</th>
            <th>डोर स्टेप डिलीवरी</th>
          </tr>
          <tr class="col-num-row">
            <th>1</th>
            <th>2</th>
            <th>3</th>
            <th>4</th>
            <th>5</th>
            <th>6</th>
            <th>7</th>
            <th>8</th>
            <th>9</th>
            <th>10</th>
            <th>11</th>
            <th class="c-nowrap">12[8-(9+10+11)]</th>
            <th class="c-nowrap">13[7x12]</th>
            <th>14</th>
            <th>15</th>
          </tr>
        </thead>
        <tbody>
          ${u(e.schemes[0],1)}
          ${u(e.schemes[1],2)}
          <tr class="sum-row">
            <td colspan="12" class="c-right c-bold" style="padding-right:10px;">योग ( Total Amount )</td>
            <td class="c-right c-bold c-num">${O(r.totalCol13)}</td>
            <td class="c-right c-bold c-num">${O(r.totalCol14)}</td>
            <td class="c-right c-bold c-num">${O(r.totalCol15)}</td>
          </tr>
          <tr class="sum-row">
            <td colspan="12" class="c-right c-bold" style="padding-right:10px;">अग्रिम जमा धनराशि (रु०)</td>
            <td colspan="3" class="c-right c-bold c-num">${O(e.advanceDeposit)}</td>
          </tr>
          <tr class="sum-row net-row">
            <td colspan="12" class="c-right c-bold" style="padding-right:10px;">कुल धनराशि(Net Amount)(रु०)</td>
            <td colspan="3" class="c-right c-bold c-num">${O(r.netAmount)}</td>
          </tr>
        </tbody>
      </table>

      <table class="nfsa-footer-sign">
        <tr>
          <td style="width:64%;vertical-align:bottom;text-align:left;">
            <div class="sign-line">दिनांक ${k(t.depositDate||`...........................................`)}</div>
            <div class="sign-line">UTR/ Transaction No ${k(t.utrNo||`............................`)}</div>
            <div class="nic-sol-line">I.T. solution provided by:National Informatics Centre(NIC) UP,Lucknow</div>
          </td>
          <td style="width:36%;vertical-align:bottom;text-align:left;">
            <div class="sign-line">हस्ताक्षर ..................................</div>
            <div class="sign-line">नाम: ${k(e.kotedarHi)}</div>
            <div class="sign-line">मोबाइल नं०: ${k(e.mobile||`........................`)}</div>
            <div class="nic-print-line">Print Time: ${k(i)}</div>
          </td>
        </tr>
      </table>
    </div>
  `}var P=`
  <style>
    .nfsa-print-root {
      font-family: "Noto Sans Devanagari", "Mangal", Arial, Helvetica, sans-serif;
      color: #000000;
      background: #ffffff;
    }
    .nfsa-sheet {
      width: 100%;
      box-sizing: border-box;
      padding: 4px 2px;
      background: #ffffff;
      color: #000000;
    }
    .nfsa-page-break {
      page-break-after: always;
      break-after: page;
      margin-bottom: 18px;
    }
    @media print {
      .nfsa-page-break { margin-bottom: 0; }
      @page { size: A4 portrait; margin: 7mm; }
    }
    .nfsa-header {
      text-align: center;
      margin-bottom: 7px;
      line-height: 1.35;
    }
    .nfsa-title {
      font-size: 13.5px;
      font-weight: 700;
    }
    .nfsa-subtitle {
      font-size: 12.5px;
      font-weight: 700;
    }
    .nfsa-meta-top {
      width: 100%;
      border-collapse: collapse;
      table-layout: fixed;
      margin-bottom: 6px;
      font-size: 10.5px;
      background: #ffffff;
    }
    .nfsa-meta-top td {
      border: 1px solid #000000;
      padding: 2.5px 5px;
      text-align: left;
    }
    .nfsa-meta-top td.meta-lbl {
      font-weight: 700;
    }
    .nfsa-shop-box {
      width: 100%;
      border-collapse: collapse;
      table-layout: fixed;
      margin-bottom: 5px;
      font-size: 10.2px;
      background: #ffffff;
    }
    .nfsa-shop-box td {
      border: 1px solid #000000;
      padding: 2.5px 5px;
    }
    .nfsa-shop-box td.lbl {
      font-weight: 700;
    }
    .nfsa-shop-box td.val {
      font-weight: 400;
    }
    .nfsa-sec-heading {
      text-align: center;
      font-size: 11px;
      font-weight: 700;
      margin: 4px 0 3px;
      background: #ffffff;
    }
    .nfsa-main-table {
      width: 100%;
      border-collapse: collapse;
      table-layout: fixed;
      font-size: 8.6px;
      line-height: 1.24;
      background: #ffffff;
    }
    .nfsa-main-table th,
    .nfsa-main-table td {
      border: 1px solid #000000;
      padding: 2.5px 2px;
      background: #ffffff;
      word-break: normal;
      overflow-wrap: normal;
    }
    .nfsa-main-table th {
      font-weight: 700;
      text-align: center;
      vertical-align: middle;
    }
    .nfsa-main-table tr.col-num-row th {
      font-size: 8.2px;
      padding: 2px 1.5px;
    }
    .nfsa-main-table tr.sum-row td {
      font-size: 9.2px;
      padding: 3px 4px;
    }
    .nfsa-main-table tr.net-row td {
      font-size: 9.6px;
    }
    .c-left { text-align: left; }
    .c-center { text-align: center; }
    .c-right { text-align: right; }
    .c-bold { font-weight: 700; }
    .c-num, .c-nowrap { white-space: nowrap; }
    .nfsa-bank-box {
      padding: 7px 2px 4px;
      font-size: 10px;
      line-height: 1.42;
      background: #ffffff;
    }
    .bank-para {
      margin: 0 0 3px 0;
      text-align: left;
      font-weight: 400;
    }
    .bank-dir {
      margin: 2px 0;
      font-weight: 700;
      font-size: 9.6px;
    }
    .nfsa-footer-sign {
      width: 100%;
      border-collapse: collapse;
      margin-top: 20px;
      font-size: 10px;
      line-height: 1.45;
    }
    .sign-line {
      margin-bottom: 4px;
    }
    .nic-sol-line {
      margin-top: 8px;
      font-size: 9.2px;
      font-weight: 700;
    }
    .nic-print-line {
      margin-top: 4px;
      font-size: 9.2px;
      font-weight: 700;
    }
    /* Official Jan 2026+ 13-Column NFSA Challan Styles */
    .v26-sheet {
      padding: 6px 4px;
    }
    .v26-header {
      margin-bottom: 8px;
      line-height: 1.42;
    }
    .v26-meta-top {
      font-size: 10px;
      margin-bottom: 7px;
    }
    .v26-shop-box {
      font-size: 10px;
      margin-bottom: 6px;
    }
    .v26-sec-heading {
      font-size: 11.5px;
      margin: 4px 0 4px;
    }
    .v26-main-table {
      width: 100%;
      border-collapse: collapse;
      table-layout: fixed;
      font-size: 9.2px;
      line-height: 1.28;
      background: #ffffff;
      border: 1.5px solid #000000;
    }
    .v26-main-table th,
    .v26-main-table td {
      border: 1.2px solid #000000;
      padding: 3px 2.5px;
      background: #ffffff;
      word-break: normal;
      overflow-wrap: break-word;
    }
    .v26-main-table th {
      font-weight: 700;
      text-align: center;
      vertical-align: middle;
    }
    .v26-main-table tr.col-num-row th {
      font-size: 9px;
      padding: 2px 1.5px;
    }
    .v26-main-table td.v26-mid {
      vertical-align: middle;
    }
    .v26-main-table tr.sum-row td {
      font-size: 10.2px;
      padding: 3px 5px;
      border-top: 1.4px solid #000000;
    }
    .v26-main-table tr.net-row td {
      font-size: 10.5px;
    }
    .v26-footer-sign {
      width: 100%;
      border-collapse: collapse;
      margin-top: 14px;
      font-size: 9.8px;
      line-height: 1.55;
    }
    .v26-sign-line {
      margin-bottom: 3px;
    }
    .v26-print-line {
      margin-top: 4px;
      font-size: 9px;
      font-weight: 700;
      text-align: right;
      white-space: nowrap;
    }
  </style>
`;async function F(e,t,n){try{let r=new FormData,i=t.toLowerCase().endsWith(`.pdf`)?t:`${t}.pdf`;r.append(`fileName`,i),r.append(`title`,e||i),r.append(`printHtml`,n);let a=typeof localStorage<`u`?localStorage.getItem(`animadhu_auth_token`):null,o=await fetch(`/api/pds/pdf-temp`,{method:`POST`,body:r,credentials:`include`,headers:a?{"x-auth-token":a}:{}});if(!o.ok)return null;let s=await o.json(),c=s.printUrl||(s.downloadUrl?`${s.downloadUrl}/print`:``);return c?{fullPrintUrl:`${window.location.origin}${c}`}:null}catch{return null}}function I(e,t){let n=k(e||`NFSA E-Challan`);return`<!doctype html>
<html lang="hi">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${n}</title>
  <style>
    @page { size: A4 portrait; margin: 7mm; }
    html, body {
      margin: 0;
      padding: 0;
      background: #ffffff;
      color: #000000;
      font-family: "Noto Sans Devanagari", "Mangal", Arial, sans-serif;
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
    }
    .print-toolbar {
      position: sticky;
      top: 0;
      z-index: 9999;
      background: #0f172a;
      color: #ffffff;
      padding: 10px 14px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }
    .print-toolbar button {
      background: #16a34a;
      color: #ffffff;
      border: none;
      padding: 9px 15px;
      border-radius: 7px;
      font-weight: 800;
      font-size: 13.5px;
      cursor: pointer;
    }
    .print-body {
      max-width: 860px;
      margin: 12px auto 32px;
      padding: 10px;
    }
    @media print {
      .print-toolbar { display: none !important; }
      .print-body { max-width: 100% !important; margin: 0 !important; padding: 0 !important; }
    }
  </style>
</head>
<body>
  <div class="print-toolbar">
    <span style="font-weight:700;font-size:13px;">${n}</span>
    <button type="button" onclick="window.focus();window.print();">🖨️ PRINT / SAVE PDF</button>
  </div>
  <div class="print-body">${t}</div>
  <script>
    window.addEventListener("load", function () {
      setTimeout(function () {
        try { window.focus(); window.print(); } catch (e) {}
      }, 150);
    });
  <\/script>
</body>
</html>`}var L=null;function he(e,t){let n=typeof navigator<`u`&&navigator.userAgent||``,r=/AnimadhuPrintApk/i.test(n),i=!r&&/;\s*wv\)|AnimadhuApk/i.test(n),a=/Android|; wv\)|iPhone|iPad|iPod/i.test(n),s=`${P}<div class="nfsa-print-root">${e}</div>`,c=t.replace(/\.pdf$/i,``);if(i){let e=o.loading(`⏳ प्रिंट पेज खुल रहा है, कृपया प्रतीक्षा करें...`);F(c,`${c}.pdf`,s).then(t=>{t?(o.dismiss(e),window.location.href=`${t.fullPrintUrl}?ext=1&t=${Date.now()}`):o.error(`प्रिंट पेज तैयार नहीं हो सका, कृपया पुनः प्रयास करें।`,{id:e})}).catch(()=>{o.error(`प्रिंट पेज तैयार नहीं हो सका, कृपया पुनः प्रयास करें।`,{id:e})});return}let l=document.getElementById(`animadhu-print-portal`);l||(l=document.createElement(`div`),l.id=`animadhu-print-portal`,document.body.appendChild(l));let u=document.title,d=()=>{document.body.classList.remove(`animadhu-is-printing`),document.body.classList.remove(`animadhu-print-preview-active`),l&&(l.innerHTML=``),document.title=u,L&&=(window.removeEventListener(`popstate`,L),null)};l.innerHTML=`
    <div class="animadhu-no-print" style="position:sticky;top:0;z-index:100000;background:#0f172a;color:#ffffff;padding:10px 14px;box-shadow:0 4px 14px rgba(0,0,0,0.25);font-family:sans-serif;">
      <div style="max-width:960px;margin:0 auto;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
        <div style="display:flex;align-items:center;gap:8px;">
          <button type="button" id="nfsa-btn-back"
            style="display:inline-flex;align-items:center;gap:5px;background:#334155;color:#ffffff;border:1px solid #64748b;padding:8px 13px;border-radius:8px;font-size:13px;font-weight:700;cursor:pointer;">
            ⬅️ वापस जाएं
          </button>
          <span style="font-size:13px;font-weight:700;color:#e2e8f0;max-width:200px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
            ${k(c)}
          </span>
        </div>
        <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
          <button type="button" id="nfsa-btn-do-print"
            style="display:inline-flex;align-items:center;gap:6px;background:#16a34a;color:#ffffff;border:none;padding:9px 15px;border-radius:8px;font-size:13.5px;font-weight:800;cursor:pointer;box-shadow:0 2px 8px rgba(22,163,74,0.4);">
            🖨️ PRINT / SAVE PDF
          </button>
          <button type="button" id="nfsa-btn-ext-print"
            style="display:inline-flex;align-items:center;gap:6px;background:#2563eb;color:#ffffff;border:none;padding:9px 13px;border-radius:8px;font-size:12.5px;font-weight:700;cursor:pointer;">
            📄 फोन ब्राउज़र प्रिंट
          </button>
        </div>
      </div>
    </div>
    <div class="animadhu-print-paper-wrap" style="max-width:860px;margin:14px auto 40px;background:#ffffff;padding:14px;border-radius:8px;box-shadow:0 2px 12px rgba(0,0,0,0.08);">
      ${s}
    </div>
  `,document.body.classList.add(`animadhu-is-printing`),document.body.classList.add(`animadhu-print-preview-active`),document.title=c;try{window.history.pushState({animadhuPrintPreview:!0},``),L&&window.removeEventListener(`popstate`,L),L=()=>d(),window.addEventListener(`popstate`,L,{once:!0})}catch{}let f=()=>{window.location.href=`data:application/x-animadhu-print;base64,UFJJTlQ=`},p=()=>{let e=o.loading(`⏳ प्रिंट पेज तैयार हो रहा है...`);F(c,`${c}.pdf`,s).then(t=>{t?(o.dismiss(e),window.open(t.fullPrintUrl,`_blank`)||(window.location.href=t.fullPrintUrl)):o.error(`प्रिंट पेज तैयार नहीं हो सका।`,{id:e})}).catch(()=>{o.error(`प्रिंट पेज तैयार नहीं हो सका।`,{id:e})})},m=()=>{if(r){if(window.self!==window.top){let e=!1,t=null,n=()=>{e||(e=!0,t!==null&&clearTimeout(t),window.removeEventListener(`message`,r),document.body.offsetHeight,f())},r=e=>{e.data&&e.data.type===`ANIMADHU_PRINT_ACK`&&setTimeout(n,25)};window.addEventListener(`message`,r);try{window.parent.postMessage({type:`ANIMADHU_PRINT`,html:s},`*`)}catch{}t=setTimeout(n,120);return}document.body.offsetHeight,f()}else{if(window.self!==window.top){if(!a)try{window.parent.postMessage({type:`ANIMADHU_PRINT`,html:s},`*`)}catch{}if(a){try{let e=window.open(``,`_blank`);if(e){e.document.open(),e.document.write(I(c,s)),e.document.close();return}}catch{}try{window.parent.postMessage({type:`ANIMADHU_PRINT`,html:s},`*`)}catch{}}}document.body.offsetHeight,window.focus(),window.print()}},h=document.getElementById(`nfsa-btn-back`);h&&(h.onclick=d);let g=document.getElementById(`nfsa-btn-do-print`);g&&(g.onclick=()=>m());let _=document.getElementById(`nfsa-btn-ext-print`);_&&(_.onclick=()=>p()),m()}function R(){let n=e(),{data:a}=l(),[p,v]=(0,b.useState)(``),S=ee(v),k=a?.shopLinkMode&&a?.shopLinkFree?0:a?.fees?.[`nfsa-challan`]??60,N=new Date,[P,F]=(0,b.useState)(N.getMonth()+1),[I,L]=(0,b.useState)(Math.max(2026,N.getFullYear())),[R,ge]=(0,b.useState)(!1),[z,B]=(0,b.useState)(null),[V,_e]=(0,b.useState)(null),[H,ve]=(0,b.useState)(`जमाकर्ता प्रति`),[U,W]=(0,b.useState)(!1),[G,K]=(0,b.useState)(pe),[q,ye]=(0,b.useState)(!1),[be,xe]=(0,b.useState)(``),[Se,Ce]=(0,b.useState)(2021),[we,Te]=(0,b.useState)(0),[Ee,De]=(0,b.useState)(!1),[J,Oe]=(0,b.useState)(null),Y=z?A(z):I>=2025,X=Y?oe:ae,ke=(0,b.useMemo)(()=>!z||!A(z)?[]:de(z),[z]),Z=(0,b.useMemo)(()=>{if(!z)return{totalCol13:0,totalCol14:0,totalCol15:0,netAmount:0};if(A(z)){let e=E([z.schemes[0].rows[0],z.schemes[0].rows[1],z.schemes[1].rows[0],z.schemes[1].rows[1]].reduce((e,t)=>e+t.amount,0));return{totalCol13:e,totalCol14:0,totalCol15:0,netAmount:E(Math.max(0,e-(z.advanceDeposit||0)))}}let e=[...z.schemes[0].rows,...z.schemes[1].rows],t=E(e.reduce((e,t)=>e+t.amount,0)),n=E(e.reduce((e,t)=>e+t.freeLabhansh,0)),r=E(e.reduce((e,t)=>e+t.freeDoorstep,0));return{totalCol13:t,totalCol14:n,totalCol15:r,netAmount:E(Math.max(0,t-n-r-(z.advanceDeposit||0)))}},[z]),Q=async(e,t,r)=>{let i=e.replace(/\D/g,``).trim();if(!/^\d{6,12}$/.test(i))o.error(`कृपया 6 से 12 अंकों की सही दुकान आई० डी० (Shop ID) दर्ज करें।`);else{v(i),F(t),L(r),ge(!0);try{let e=localStorage.getItem(`animadhu_auth_token`),n=await fetch(`/api/challan/nfsa/fetch`,{method:`POST`,credentials:`include`,headers:{"Content-Type":`application/json`,...e?{"x-auth-token":e}:{}},body:JSON.stringify({fpsId:i,month:t,year:r})}),a=await n.json().catch(()=>({}));if(!n.ok)throw Error(a?.error||`चालान का डेटा नहीं मिल सका।`);let s=a,c=M(C)[s.fpsId]||{},l=M(w)[s.districtCode]||{},u={...s,shopNo:String(c.shopNo||s.shopNo||``)};B(u),_e(u),ve(`जमाकर्ता प्रति`),K({kotedarBank:String(c.kotedarBank||``),kotedarBranch:String(c.kotedarBranch||``),kotedarAccountNo:String(c.kotedarAccountNo||``),maskAccountNo:!!(c.maskAccountNo??!1),govtBank:String(l.govtBank||``),govtAccountNo:String(l.govtAccountNo||``),govtAccountHolder:String(l.govtAccountHolder||``),govtBranch:String(l.govtBranch||``),govtIfsc:String(l.govtIfsc||``),depositDate:``,utrNo:``}),o.success(`${s.monthHi} ${s.year} का चालान डेटा सफलतापूर्वक लोड हो गया!`)}catch(e){o.error(e instanceof Error?e.message:`डेटा लोड करने में समस्या आई।`)}finally{n.invalidateQueries({queryKey:[`wallet-me-sidebar`]}),n.invalidateQueries({queryKey:[`wallet-me-home`]}),ge(!1)}}},Ae=async e=>{e.preventDefault(),await Q(p,P,I)},je=async e=>{e.preventDefault();let t=(be||p).replace(/\D/g,``).trim();if(!/^\d{6,12}$/.test(t))o.error(`कृपया 6 से 12 अंकों की सही दुकान आई० डी० (Shop ID) दर्ज करें।`);else{xe(t),De(!0);try{let e=localStorage.getItem(`animadhu_auth_token`),n=await fetch(`/api/challan/attached-shops/check`,{method:`POST`,credentials:`include`,headers:{"Content-Type":`application/json`,...e?{"x-auth-token":e}:{}},body:JSON.stringify({fpsId:t,year:Se,month:we})}),r=await n.json().catch(()=>({}));if(!n.ok)throw Error(r?.error||`सम्बद्ध दुकान जांच नहीं हो सकी।`);let i=r;Oe(i),i.attachedMonthsCount>0?o.success(`${i.attachedMonthsCount} माह में संबद्ध (अटैच) दुकान की पुष्टि हुई!`):o.info(`चयनित अवधि में कोई संबद्ध (अटैच) दुकान नहीं मिली।`)}catch(e){o.error(e instanceof Error?e.message:`सम्बद्ध दुकान जांच में समस्या आई।`)}finally{De(!1)}}},Me=()=>{if(!z)return;let e=M(C);e[z.fpsId]={shopNo:z.shopNo,kotedarBank:G.kotedarBank,kotedarBranch:G.kotedarBranch,kotedarAccountNo:G.kotedarAccountNo,maskAccountNo:G.maskAccountNo},fe(C,e);let t=M(w);t[z.districtCode]={govtBank:G.govtBank,govtAccountNo:G.govtAccountNo,govtAccountHolder:G.govtAccountHolder,govtBranch:G.govtBranch,govtIfsc:G.govtIfsc},fe(w,t),o.success(`बैंक व दुकान विवरण सेव हो गया — अगली बार अपने-आप भर जाएगा!`)},Ne=(e,t,n,r)=>{B(i=>{if(!i)return i;let a=[{...i.schemes[0],rows:[...i.schemes[0].rows]},{...i.schemes[1],rows:[...i.schemes[1].rows]}],o=a[e].rows[t],s=Number.isFinite(r)?r:0,c={...o,[n]:s};n===`labhanshRate`&&!A(i)&&o.commodity!==`sugar`&&o.freeDistQ>0?c.freeLabhansh=E(o.freeDistQ*100*Math.max(0,s)):n===`freeDistQ`&&!A(i)&&o.commodity!==`sugar`&&(c.freeLabhansh=E(Math.max(0,s)*100*Math.max(0,o.labhanshRate)));let l=j(c,A(i));return a[e].rows[t]=l,{...i,schemes:a}})},Pe=e=>{B(t=>{if(!t||A(t))return t;let n=(t,n,r)=>{if(t.commodity===`sugar`)return t;let i=V?.schemes[n]?.rows[r],a=T(e===`alloc`?Math.max(0,t.freeAllocQ??i?.freeAllocQ??t.freeDistQ):Math.max(0,t.freePortalDistQ??i?.freePortalDistQ??i?.freeDistQ??t.freeDistQ)),o=E(a*100*Math.max(0,t.labhanshRate));return j({...t,freeDistQ:a,freeLabhansh:o},!1)},r=[{...t.schemes[0],rows:t.schemes[0].rows.map((e,t)=>n(e,0,t))},{...t.schemes[1],rows:t.schemes[1].rows.map((e,t)=>n(e,1,t))}];return{...t,schemes:r}}),o.success(e===`alloc`?`Col 14 (PMGKAY कटौती) को पोर्टल आवंटन मात्रा के अनुसार लागू किया गया।`:`Col 14 (PMGKAY कटौती) को पोर्टल वितरण मात्रा के अनुसार अपडेट किया गया।`)},Fe=e=>{B(t=>{if(!t||A(t))return t;let n=t=>{if(t.commodity===`sugar`)return j({...t,consumerRate:18,labhanshRate:.7,posRate:0,doorstepRate:0},!1);let n=e===`free`?0:t.commodity===`wheat`?2:3,r=e===`free`?0:e===`0.90`?.9:.7,i=e===`free`?0:E(Math.max(0,t.freeDistQ)*100*r);return j({...t,consumerRate:n,labhanshRate:r,posRate:0,doorstepRate:0,freeLabhansh:i},!1)},r=[{...t.schemes[0],rows:t.schemes[0].rows.map(n)},{...t.schemes[1],rows:t.schemes[1].rows.map(n)}];return{...t,schemes:r}}),o.success(e===`0.90`?`लाभांश ₹0.90/किग्रा (₹90/कुं०) दर लागू की गई।`:e===`0.70`?`लाभांश ₹0.70/किग्रा (₹70/कुं०) दर लागू की गई।`:`निःशुल्क खाद्यान्न दर (₹0.00) लागू की गई।`)},$=(e,t,n)=>{B(r=>{if(!r)return r;let i=[{...r.schemes[0]},{...r.schemes[1]}];return i[e]={...i[e],[t]:Math.max(0,Math.floor(Number.isFinite(n)?n:0))},{...r,schemes:i}})},Ie=e=>{if(!z)return;let t=le(new Date),n=A(z)?oe:ae,r=n.includes(H)?H:n[0],i=e?n:[r];he(i.map((n,r)=>me(z,G,n,Z,t,e&&r<i.length-1)).join(``),`NFSA_Challan_${z.fpsId}_${z.monthHi}_${z.year}`)},Le=le(new Date);return(0,x.jsxs)(`div`,{className:`space-y-6`,children:[(0,x.jsxs)(`div`,{className:`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3`,children:[(0,x.jsxs)(`div`,{children:[(0,x.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2`,children:[(0,x.jsx)(`h2`,{className:`text-2xl font-bold tracking-tight`,children:`NFSA चालान (NFSA E-Challan)`}),S&&(0,x.jsx)(`span`,{className:`inline-flex items-center rounded-md bg-orange-50 border border-orange-200 px-2.5 py-0.5 text-xs font-extrabold text-orange-800 font-mono`,children:k===0?`₹0 (मुफ़्त)`:`शुल्क: ₹${k} प्रति चालान`})]}),(0,x.jsx)(`p`,{className:`text-sm text-muted-foreground mt-1`,children:`सीधा आवंटन, 2 माह पूर्व अवशेष एवं PMGKAY निःशुल्क खाद्यान्न लाभांश कटौती के साथ आधिकारिक ई-चालान बनाएं व प्रिंट करें।`})]}),(0,x.jsxs)(h,{type:`button`,variant:q?`default`:`outline`,className:q?`bg-amber-600 hover:bg-amber-700 text-white font-semibold shrink-0`:`border-amber-400 text-amber-900 bg-amber-50 hover:bg-amber-100 font-semibold shrink-0`,onClick:()=>{!be&&p&&xe(p),ye(e=>!e)},children:[(0,x.jsx)(r,{className:`w-4 h-4 mr-2`}),q?`अटैच दुकान जांच बंद करें`:`अटैच दुकान जांचें (NFSA / SCM)`]})]}),q&&(0,x.jsxs)(c,{className:`border-amber-300 bg-amber-50/40`,children:[(0,x.jsxs)(u,{className:`pb-3`,children:[(0,x.jsxs)(m,{className:`text-base flex items-center gap-2 text-amber-950`,children:[(0,x.jsx)(r,{className:`w-4 h-4 text-amber-700`}),`सम्बद्ध (अटैच) दुकान की जांच — NFSA / SCM पोर्टल से`]}),(0,x.jsx)(`p`,{className:`text-xs text-muted-foreground`,children:`किसी भी दुकान आई० डी० का पूरा वर्ष (सभी 12 माह) या किसी विशेष माह को जांचें कि क्या उससे कोई अन्य दुकान अटैच थी या वह किसी अन्य दुकान से अटैच थी।`})]}),(0,x.jsxs)(g,{className:`space-y-4`,children:[(0,x.jsxs)(`form`,{onSubmit:je,className:`grid grid-cols-1 sm:grid-cols-4 gap-3 items-end`,children:[(0,x.jsxs)(`div`,{className:`space-y-1.5`,children:[(0,x.jsx)(y,{htmlFor:`attach-fps-id`,children:`दुकान आई० डी० (Shop ID)`}),(0,x.jsx)(d,{id:`attach-fps-id`,inputMode:`numeric`,placeholder:`जैसे: 20520256`,value:be,onChange:e=>xe(e.target.value.replace(/\D/g,``).slice(0,12)),required:!0})]}),(0,x.jsxs)(`div`,{className:`space-y-1.5`,children:[(0,x.jsx)(y,{htmlFor:`attach-year`,children:`वर्ष (Year)`}),(0,x.jsx)(`select`,{id:`attach-year`,value:Se,onChange:e=>Ce(Number(e.target.value)),className:`flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm`,children:ce.map(e=>(0,x.jsx)(`option`,{value:e,children:e},e))})]}),(0,x.jsxs)(`div`,{className:`space-y-1.5`,children:[(0,x.jsx)(y,{htmlFor:`attach-month`,children:`माह (Month / पूरा वर्ष)`}),(0,x.jsxs)(`select`,{id:`attach-month`,value:we,onChange:e=>Te(Number(e.target.value)),className:`flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm`,children:[(0,x.jsx)(`option`,{value:0,children:`सभी 12 माह (पूरा वर्ष)`}),se.map(e=>(0,x.jsx)(`option`,{value:e.value,children:e.label},e.value))]})]}),(0,x.jsx)(h,{type:`submit`,disabled:Ee,className:`w-full h-10 bg-amber-600 hover:bg-amber-700 text-white font-bold`,children:Ee?(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(s,{className:`w-4 h-4 mr-2 animate-spin`}),`NFSA / SCM जांच जारी...`]}):(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(i,{className:`w-4 h-4 mr-2`}),`अटैच दुकान खोजें`]})})]}),J&&(0,x.jsxs)(`div`,{className:`space-y-3 pt-2 border-t border-amber-200`,children:[(0,x.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm bg-white rounded-lg border px-3 py-2.5`,children:[(0,x.jsxs)(`div`,{className:`flex flex-wrap items-center gap-x-4 gap-y-1`,children:[(0,x.jsxs)(`span`,{children:[(0,x.jsx)(`span`,{className:`text-muted-foreground`,children:`दुकान आई०डी०:`}),` `,(0,x.jsx)(`span`,{className:`font-bold font-mono`,children:J.fpsId})]}),(0,x.jsxs)(`span`,{children:[(0,x.jsx)(`span`,{className:`text-muted-foreground`,children:`वर्तमान कोटेदार:`}),` `,(0,x.jsx)(`span`,{className:`font-bold`,children:J.currentKotedarHi||`—`})]}),(0,x.jsxs)(`span`,{children:[(0,x.jsx)(`span`,{className:`text-muted-foreground`,children:`क्षेत्र:`}),` `,(0,x.jsxs)(`span`,{className:`font-semibold`,children:[J.gpOrWardHi,` (`,J.blockHi,`, `,J.districtHi,`)`]})]})]}),(0,x.jsx)(`span`,{className:`px-2.5 py-0.5 rounded text-xs font-bold ${J.attachedMonthsCount>0?`bg-amber-100 text-amber-900 border border-amber-300`:`bg-slate-100 text-slate-700 border border-slate-200`}`,children:J.attachedMonthsCount>0?`${J.attachedMonthsCount} / ${J.monthsScanned} माह में संबद्ध (अटैच) मिली`:`चयनित ${J.monthsScanned} माह में संबद्ध नहीं मिली`})]}),J.summaryGroups.length>0&&(0,x.jsx)(`div`,{className:`grid grid-cols-1 md:grid-cols-2 gap-3`,children:J.summaryGroups.map((e,t)=>(0,x.jsxs)(`div`,{className:`rounded-lg border border-amber-300 bg-white p-3 space-y-1.5 text-xs sm:text-sm shadow-sm`,children:[(0,x.jsxs)(`div`,{className:`flex items-center justify-between gap-2`,children:[(0,x.jsx)(`span`,{className:`font-bold text-amber-950`,children:e.direction===`has_attached`?`इस दुकान से अन्य दुकान संबद्ध थी`:e.direction===`attached_to`?`यह दुकान अन्य दुकान में संबद्ध थी`:`सम्बद्ध / रिक्त / निलंबित दर्ज`}),(0,x.jsx)(`span`,{className:`text-[11px] font-semibold px-2 py-0.5 rounded bg-amber-100 text-amber-900`,children:e.proofSource===`nfsa_verified`?`NFSA + SCM सत्यापित`:e.proofSource===`explicit_tag`?`सरकारी टैग दर्ज`:`SCM ऐतिहासिक सत्यापित`})]}),(0,x.jsxs)(`div`,{className:`text-xs space-y-0.5 text-slate-700`,children:[(0,x.jsxs)(`div`,{children:[(0,x.jsx)(`span`,{className:`font-semibold`,children:`सम्बद्ध ग्राम पंचायत / क्षेत्र:`}),` `,(0,x.jsx)(`span`,{className:`font-bold text-slate-900`,children:e.gpOrNikayHi}),e.attachedFpsId&&(0,x.jsxs)(`span`,{className:`ml-2 font-mono font-bold text-emerald-700`,children:[`(Shop ID: `,e.attachedFpsId,`)`]})]}),(0,x.jsxs)(`div`,{children:[(0,x.jsx)(`span`,{className:`font-semibold`,children:`उस समय संचालनकर्ता:`}),` `,e.monthDealerHi,e.currentKotedarHi&&(0,x.jsxs)(x.Fragment,{children:[` `,`| `,(0,x.jsx)(`span`,{className:`font-semibold`,children:`मूल कोटेदार:`}),` `,e.currentKotedarHi]})]}),(0,x.jsxs)(`div`,{children:[(0,x.jsxs)(`span`,{className:`font-semibold`,children:[`सम्बद्ध माह (`,e.months.length,`):`]}),` `,(0,x.jsx)(`span`,{className:`text-amber-900 font-semibold`,children:e.monthsLabelHi})]})]}),e.attachedFpsId&&e.months[0]&&(0,x.jsx)(`div`,{className:`pt-1 flex flex-wrap gap-2`,children:(0,x.jsxs)(h,{type:`button`,size:`sm`,variant:`outline`,className:`h-7 text-xs border-emerald-300 text-emerald-800 hover:bg-emerald-50`,onClick:()=>void Q(e.attachedFpsId,e.months[0].month,e.months[0].year),children:[`अटैच दुकान (`,e.attachedFpsId,`) का `,e.months[0].monthHi,` चालान खोलें`]})})]},t))}),J.months.length>0&&(0,x.jsx)(`div`,{className:`overflow-x-auto rounded-lg border bg-white`,children:(0,x.jsxs)(`table`,{className:`w-full text-xs`,children:[(0,x.jsx)(`thead`,{className:`bg-slate-50 border-b text-slate-700`,children:(0,x.jsxs)(`tr`,{children:[(0,x.jsx)(`th`,{className:`px-2.5 py-2 text-left`,children:`माह`}),(0,x.jsx)(`th`,{className:`px-2.5 py-2 text-left`,children:`ग्राम पंचायत / क्षेत्र`}),(0,x.jsx)(`th`,{className:`px-2.5 py-2 text-left`,children:`SCM कोटेदार`}),(0,x.jsx)(`th`,{className:`px-2.5 py-2 text-right`,children:`आवंटन (कुं०)`}),(0,x.jsx)(`th`,{className:`px-2.5 py-2 text-right`,children:`वितरण (कुं०)`}),(0,x.jsx)(`th`,{className:`px-2.5 py-2 text-left`,children:`सम्बद्ध (अटैच) स्थिति`}),(0,x.jsx)(`th`,{className:`px-2.5 py-2 text-right`,children:`चालान`})]})}),(0,x.jsx)(`tbody`,{className:`divide-y`,children:J.months.map(e=>(0,x.jsxs)(`tr`,{className:e.attachment.isAttached?`bg-amber-50/70`:``,children:[(0,x.jsxs)(`td`,{className:`px-2.5 py-2 font-semibold whitespace-nowrap`,children:[e.monthHi,` `,e.year]}),(0,x.jsx)(`td`,{className:`px-2.5 py-2`,children:e.gpOrWardHi||`—`}),(0,x.jsx)(`td`,{className:`px-2.5 py-2`,children:e.monthKotedarHi||`—`}),(0,x.jsx)(`td`,{className:`px-2.5 py-2 text-right font-mono`,children:e.scmFound?O(e.allotmentQ):`—`}),(0,x.jsx)(`td`,{className:`px-2.5 py-2 text-right font-mono`,children:e.scmFound?O(e.distributionQ):`—`}),(0,x.jsx)(`td`,{className:`px-2.5 py-2`,children:e.attachment.isAttached?(0,x.jsx)(`span`,{className:`font-semibold text-amber-900`,children:e.attachment.labelHi}):e.scmFound?(0,x.jsx)(`span`,{className:`text-muted-foreground`,children:`सामान्य (सम्बद्ध नहीं)`}):(0,x.jsx)(`span`,{className:`text-muted-foreground`,children:`डेटा उपलब्ध नहीं`})}),(0,x.jsx)(`td`,{className:`px-2.5 py-2 text-right whitespace-nowrap`,children:e.scmFound&&(0,x.jsx)(h,{type:`button`,size:`sm`,variant:`ghost`,className:`h-7 px-2 text-xs text-primary`,onClick:()=>void Q(J.fpsId,e.month,e.year),children:`चालान खोलें`})})]},e.month))})]})})]})]})]}),(0,x.jsxs)(c,{children:[(0,x.jsx)(u,{className:`pb-3`,children:(0,x.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-2`,children:[(0,x.jsx)(m,{className:`text-base`,children:`चालान डेटा खोजें`}),S&&k>0&&(0,x.jsxs)(`span`,{className:`text-xs font-semibold text-emerald-700`,children:[`यदि चालान डेटा नहीं मिलता है तो ₹`,k,` स्वतः वॉलेट में वापस (Refund) हो जाएगा।`]})]})}),(0,x.jsxs)(g,{children:[(0,x.jsxs)(`form`,{onSubmit:Ae,className:`grid grid-cols-1 sm:grid-cols-4 gap-4 items-end`,children:[(0,x.jsxs)(`div`,{className:`space-y-1.5`,children:[(0,x.jsx)(y,{htmlFor:`nfsa-fps-id`,children:`दुकान आई० डी० (Shop ID)`}),(0,x.jsx)(d,{id:`nfsa-fps-id`,inputMode:`numeric`,placeholder:`जैसे: 20230129`,value:p,onChange:e=>v(e.target.value.replace(/\D/g,``).slice(0,12)),required:!0})]}),(0,x.jsxs)(`div`,{className:`space-y-1.5`,children:[(0,x.jsx)(y,{htmlFor:`nfsa-month`,children:`आवंटन माह (Month)`}),(0,x.jsx)(`select`,{id:`nfsa-month`,value:P,onChange:e=>F(Number(e.target.value)),className:`flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring`,children:se.map(e=>(0,x.jsx)(`option`,{value:e.value,children:e.label},e.value))})]}),(0,x.jsxs)(`div`,{className:`space-y-1.5`,children:[(0,x.jsx)(y,{htmlFor:`nfsa-year`,children:`वर्ष (Year)`}),(0,x.jsx)(`select`,{id:`nfsa-year`,value:I,onChange:e=>L(Number(e.target.value)),className:`flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring`,children:ce.map(e=>(0,x.jsx)(`option`,{value:e,children:e},e))})]}),(0,x.jsx)(h,{type:`submit`,disabled:R,className:`w-full h-10 font-bold`,children:R?(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(s,{className:`w-4 h-4 mr-2 animate-spin`}),`चालान डेटा ला रहे हैं...`]}):(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(i,{className:`w-4 h-4 mr-2`}),S&&k>0?`चालान डेटा लाएं (₹${k})`:`चालान डेटा लाएं`]})})]}),z&&(0,x.jsxs)(`div`,{className:`mt-4 pt-4 border-t flex flex-wrap items-center justify-between gap-3`,children:[(0,x.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2 text-xs`,children:[(0,x.jsxs)(`span`,{className:`inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200 font-semibold`,children:[(0,x.jsx)(_,{className:`w-3.5 h-3.5`}),`आवंटन (`,z.monthHi,` `,z.year,`)`]}),(0,x.jsxs)(`span`,{className:`inline-flex items-center gap-1 px-2.5 py-1 rounded-md border font-semibold ${z.sources.scmPrev2Found?`bg-emerald-50 text-emerald-800 border-emerald-200`:`bg-amber-50 text-amber-800 border-amber-200`}`,children:[(0,x.jsx)(_,{className:`w-3.5 h-3.5`}),`गत माह अवशेष (`,z.prev2MonthHi,`):`,` `,z.sources.scmPrev2Found?`मिला`:`0.00000`]}),!Y&&(0,x.jsxs)(`span`,{className:`inline-flex items-center gap-1 px-2.5 py-1 rounded-md border font-semibold ${z.sources.pmgkayPrev2Found?`bg-emerald-50 text-emerald-800 border-emerald-200`:`bg-slate-100 text-slate-700 border-slate-200`}`,children:[(0,x.jsx)(ne,{className:`w-3.5 h-3.5`}),`PMGKAY कटौती (`,z.prev2MonthHi,`):`,` `,z.sources.pmgkayPrev2Found?`₹${O(Z.totalCol14)}`:`लागू नहीं`]}),(z.attachment?.isAttached||!!z.attachedShopText?.trim())&&(0,x.jsxs)(`span`,{className:`inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-amber-100 text-amber-900 border border-amber-300 font-bold`,children:[(0,x.jsx)(r,{className:`w-3.5 h-3.5`}),`सम्बद्ध (Attached) दुकान`]})]}),(0,x.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2`,children:[(0,x.jsx)(`select`,{"aria-label":`प्रति का प्रकार`,value:X.includes(H)?H:X[0],onChange:e=>ve(e.target.value),className:`h-9 rounded-md border border-input bg-background px-2.5 text-xs font-semibold`,children:X.map(e=>(0,x.jsx)(`option`,{value:e,children:e},e))}),(0,x.jsxs)(h,{type:`button`,variant:U?`secondary`:`outline`,size:`sm`,onClick:()=>W(e=>!e),children:[(0,x.jsx)(ie,{className:`w-4 h-4 mr-1.5`}),U?`एडिटर बंद करें`:Y?`दुकान संख्या / विवरण संपादन`:`बैंक / दर / विवरण भरें`]}),(0,x.jsxs)(h,{type:`button`,size:`sm`,onClick:()=>Ie(!1),className:`bg-emerald-600 hover:bg-emerald-700 text-white font-bold`,children:[(0,x.jsx)(t,{className:`w-4 h-4 mr-1.5`}),`प्रिंट / PDF (`,X.includes(H)?H:X[0],`)`]}),(0,x.jsxs)(h,{type:`button`,size:`sm`,variant:`default`,onClick:()=>Ie(!0),className:`font-bold`,children:[(0,x.jsx)(f,{className:`w-4 h-4 mr-1.5`}),Y?`दोनों कॉपी प्रिंट`:`तीनों कॉपी प्रिंट`]})]})]})]})]}),z&&U&&(0,x.jsxs)(c,{className:`border-primary/30`,children:[(0,x.jsxs)(u,{className:`pb-3 flex flex-row items-center justify-between gap-2`,children:[(0,x.jsx)(m,{className:`text-base`,children:`बैंक विवरण, दुकान संख्या, दर एवं कटौती संपादन`}),(0,x.jsxs)(`div`,{className:`flex items-center gap-2`,children:[V&&(0,x.jsxs)(h,{type:`button`,size:`sm`,variant:`outline`,onClick:()=>{B(V),o.info(`मूल डेटा वापस सेट किया गया।`)},children:[(0,x.jsx)(re,{className:`w-3.5 h-3.5 mr-1`}),`रीसेट`]}),(0,x.jsxs)(h,{type:`button`,size:`sm`,onClick:Me,children:[(0,x.jsx)(te,{className:`w-3.5 h-3.5 mr-1.5`}),`बैंक विवरण सेव करें`]})]})]}),(0,x.jsxs)(g,{className:`space-y-6`,children:[(0,x.jsxs)(`div`,{className:`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3`,children:[(0,x.jsxs)(`div`,{className:`space-y-1`,children:[(0,x.jsx)(y,{className:`text-xs`,children:`चालान संख्या (Challan No.)`}),(0,x.jsx)(d,{placeholder:`चालान संख्या लिखें`,value:z.challanNo,onChange:e=>B({...z,challanNo:e.target.value})})]}),(0,x.jsxs)(`div`,{className:`space-y-1`,children:[(0,x.jsx)(y,{className:`text-xs`,children:`दुकान संख्या (Shop No., जैसे KHE11-093)`}),(0,x.jsx)(d,{placeholder:`KHE11-093`,value:z.shopNo,onChange:e=>B({...z,shopNo:e.target.value})})]}),(0,x.jsxs)(`div`,{className:`space-y-1`,children:[(0,x.jsx)(y,{className:`text-xs`,children:`कोटेदार मोबाइल नं०`}),(0,x.jsx)(d,{value:z.mobile,onChange:e=>B({...z,mobile:e.target.value.replace(/\D/g,``).slice(0,12)})})]}),(0,x.jsxs)(`div`,{className:`space-y-1`,children:[(0,x.jsx)(y,{className:`text-xs`,children:`क्षेत्र (ग्रामीण / नगरीय)`}),(0,x.jsxs)(`select`,{value:z.areaType,onChange:e=>{let t=e.target.value===`U`?`U`:`R`;B({...z,areaType:t,areaLabelHi:t===`U`?`नगरीय`:`ग्रामीण`})},className:`flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm`,children:[(0,x.jsx)(`option`,{value:`R`,children:`ग्रामीण (Rural)`}),(0,x.jsx)(`option`,{value:`U`,children:`नगरीय (Urban)`})]})]}),(0,x.jsxs)(`div`,{className:`space-y-1`,children:[(0,x.jsx)(y,{className:`text-xs`,children:z.areaType===`U`?`नगरीय निकाय (Town/Nikay)`:`विकास खंड (Block)`}),(0,x.jsx)(d,{placeholder:`विकास खंड / नगरीय निकाय`,value:z.blockHi,onChange:e=>B({...z,blockHi:e.target.value,blockEn:``})})]}),(0,x.jsxs)(`div`,{className:`space-y-1`,children:[(0,x.jsx)(y,{className:`text-xs`,children:z.areaType===`U`?`वार्ड / क्षेत्र (Ward/Area)`:`ग्राम पंचायत (Gram Panchayat)`}),(0,x.jsx)(d,{placeholder:`ग्राम पंचायत / वार्ड`,value:z.gpOrWardHi,onChange:e=>B({...z,gpOrWardHi:e.target.value,gpOrWardEn:``})})]}),(0,x.jsxs)(`div`,{className:`space-y-1`,children:[(0,x.jsx)(y,{className:`text-xs`,children:`कोटेदार का नाम (हिन्दी)`}),(0,x.jsx)(d,{placeholder:`कोटेदार का नाम`,value:z.kotedarHi,onChange:e=>B({...z,kotedarHi:e.target.value})})]}),(0,x.jsxs)(`div`,{className:`space-y-1 sm:col-span-2 lg:col-span-4`,children:[(0,x.jsx)(y,{className:`text-xs`,children:`सम्बद्ध / अटैच दुकान विवरण (Attached Shop — भरने पर चालान पर प्रिंट होगा)`}),(0,x.jsx)(d,{placeholder:`जैसे: सम्बद्ध दुकान: बबीता — ग्राम पंचायत बूढपुर-13 (दुकान आई०डी०: 2008XXXX)`,value:z.attachedShopText||``,onChange:e=>B({...z,attachedShopText:e.target.value})})]}),(0,x.jsxs)(`div`,{className:`space-y-1`,children:[(0,x.jsx)(y,{className:`text-xs`,children:`अन्त्योदय (AAY) कार्ड संख्या`}),(0,x.jsx)(d,{type:`number`,min:0,value:z.schemes[0].cards,onChange:e=>$(0,`cards`,Number(e.target.value))})]}),(0,x.jsxs)(`div`,{className:`space-y-1`,children:[(0,x.jsx)(y,{className:`text-xs`,children:`पात्र गृहस्थी (PHH) कार्ड संख्या`}),(0,x.jsx)(d,{type:`number`,min:0,value:z.schemes[1].cards,onChange:e=>$(1,`cards`,Number(e.target.value))})]}),(0,x.jsxs)(`div`,{className:`space-y-1`,children:[(0,x.jsx)(y,{className:`text-xs`,children:`पात्र गृहस्थी (PHH) यूनिट संख्या`}),(0,x.jsx)(d,{type:`number`,min:0,value:z.schemes[1].units,onChange:e=>$(1,`units`,Number(e.target.value))})]}),(0,x.jsxs)(`div`,{className:`space-y-1`,children:[(0,x.jsx)(y,{className:`text-xs`,children:`अग्रिम जमा धनराशि (रु०)`}),(0,x.jsx)(d,{type:`number`,step:`0.01`,min:0,value:z.advanceDeposit,onChange:e=>B({...z,advanceDeposit:Math.max(0,Number(e.target.value)||0)})})]})]}),!Y&&(0,x.jsxs)(`div`,{className:`border-t pt-4`,children:[(0,x.jsx)(`h4`,{className:`text-sm font-bold mb-3`,children:`दिनांक व UTR विवरण (वैकल्पिक)`}),(0,x.jsxs)(`div`,{className:`grid grid-cols-1 sm:grid-cols-2 gap-3`,children:[(0,x.jsxs)(`div`,{className:`space-y-1`,children:[(0,x.jsx)(y,{className:`text-xs`,children:`दिनांक (वैकल्पिक)`}),(0,x.jsx)(d,{placeholder:`खाली छोड़ें या DD/MM/YYYY`,value:G.depositDate,onChange:e=>K({...G,depositDate:e.target.value})})]}),(0,x.jsxs)(`div`,{className:`space-y-1`,children:[(0,x.jsx)(y,{className:`text-xs`,children:`UTR / Transaction No. (वैकल्पिक)`}),(0,x.jsx)(d,{placeholder:`खाली छोड़ें या UTR नंबर`,value:G.utrNo,onChange:e=>K({...G,utrNo:e.target.value})})]})]})]}),(0,x.jsx)(`div`,{className:`border-t pt-4`,children:Y?(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(`h4`,{className:`text-sm font-bold mb-2`,children:`मात्रा (Col 5), पोर्टेबिलिटी (Col 6), अवशेष (Col 7), PMGKAY समायोजन (Col 8) संपादन`}),(0,x.jsx)(`div`,{className:`overflow-x-auto`,children:(0,x.jsxs)(`table`,{className:`w-full text-xs border-collapse border border-border`,children:[(0,x.jsx)(`thead`,{children:(0,x.jsxs)(`tr`,{className:`bg-muted/60`,children:[(0,x.jsx)(`th`,{className:`border border-border px-2 py-1.5 text-left`,children:`वस्तु / योजना`}),(0,x.jsx)(`th`,{className:`border border-border px-2 py-1.5`,children:`मात्रा (5)`}),(0,x.jsx)(`th`,{className:`border border-border px-2 py-1.5`,children:`पोर्टेबिलिटी (6)`}),(0,x.jsx)(`th`,{className:`border border-border px-2 py-1.5`,children:`अवशेष (7)`}),(0,x.jsx)(`th`,{className:`border border-border px-2 py-1.5`,children:`PMGKAY समायोजन (8)`}),(0,x.jsx)(`th`,{className:`border border-border px-2 py-1.5`,children:`धनराशि (13)`})]})}),(0,x.jsx)(`tbody`,{children:[0,1].map(e=>[0,1].map(t=>{let n=z.schemes[t],r=n.rows[e];return(0,x.jsxs)(`tr`,{children:[(0,x.jsxs)(`td`,{className:`border border-border px-2 py-1 font-medium whitespace-nowrap`,children:[r.labelHi,` — `,n.scheme]}),[[`allotmentQ`,`0.00001`],[`portabilityExtraQ`,`0.00001`],[`prevAvsheshQ`,`0.00001`],[`pmgkayAdjQ`,`0.00001`],[`amount`,`0.01`]].map(([n,i])=>(0,x.jsx)(`td`,{className:`border border-border p-1`,children:(0,x.jsx)(`input`,{type:`number`,step:i,min:0,value:Number(r[n]??0),onChange:r=>Ne(t,e,n,Number(r.target.value)),className:`w-24 rounded border border-input bg-background px-1.5 py-1 text-right text-xs`})},n))]},`v26-${n.scheme}-${r.commodity}`)}))})]})})]}):(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(`h4`,{className:`text-sm font-bold mb-2`,children:`मात्रा (कुंतल), दर (रु०/कि०ग्रा०) एवं निःशुल्क कटौती (Col 14/15) संपादन`}),(0,x.jsx)(`div`,{className:`overflow-x-auto`,children:(0,x.jsxs)(`table`,{className:`w-full text-xs border-collapse border border-border`,children:[(0,x.jsx)(`thead`,{children:(0,x.jsxs)(`tr`,{className:`bg-muted/60`,children:[(0,x.jsx)(`th`,{className:`border border-border px-2 py-1.5 text-left`,children:`योजना / वस्तु`}),(0,x.jsx)(`th`,{className:`border border-border px-2 py-1.5`,children:`मात्रा (5)`}),(0,x.jsx)(`th`,{className:`border border-border px-2 py-1.5`,children:`अवशेष (6)`}),(0,x.jsx)(`th`,{className:`border border-border px-2 py-1.5`,children:`दर (8)`}),(0,x.jsx)(`th`,{className:`border border-border px-2 py-1.5`,children:`लाभांश (9)`}),(0,x.jsx)(`th`,{className:`border border-border px-2 py-1.5`,children:`POS (10)`}),(0,x.jsx)(`th`,{className:`border border-border px-2 py-1.5`,children:`DSD (11)`}),(0,x.jsx)(`th`,{className:`border border-border px-2 py-1.5`,children:`PMGKAY मात्रा (कुं०)`}),(0,x.jsx)(`th`,{className:`border border-border px-2 py-1.5`,children:`निःशुल्क लाभांश (14)`}),(0,x.jsx)(`th`,{className:`border border-border px-2 py-1.5`,children:`निःशुल्क DSD (15)`})]})}),(0,x.jsx)(`tbody`,{children:z.schemes.map((e,t)=>e.rows.map((n,r)=>(0,x.jsxs)(`tr`,{children:[(0,x.jsxs)(`td`,{className:`border border-border px-2 py-1 font-medium whitespace-nowrap`,children:[e.scheme,` — `,n.labelHi]}),[[`allotmentQ`,`0.00001`],[`prevAvsheshQ`,`0.00001`],[`consumerRate`,`0.01`],[`labhanshRate`,`0.01`],[`posRate`,`0.01`],[`doorstepRate`,`0.01`],[`freeDistQ`,`0.00001`],[`freeLabhansh`,`0.01`],[`freeDoorstep`,`0.01`]].map(([e,i])=>(0,x.jsx)(`td`,{className:`border border-border p-1`,children:(0,x.jsx)(`input`,{type:`number`,step:i,min:0,value:n[e],onChange:n=>Ne(t,r,e,Number(n.target.value)),className:`w-20 rounded border border-input bg-background px-1.5 py-1 text-right text-xs`})},e))]},`${e.scheme}-${n.commodity}`)))})]})})]})})]})]}),z&&(z.attachment?.isAttached||!!z.attachedShopText?.trim())&&(0,x.jsxs)(`div`,{className:`rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-amber-950 flex flex-col gap-2`,children:[(0,x.jsxs)(`div`,{className:`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2`,children:[(0,x.jsxs)(`div`,{className:`space-y-0.5 text-sm`,children:[(0,x.jsxs)(`div`,{className:`font-bold flex items-center gap-1.5`,children:[(0,x.jsx)(r,{className:`w-4 h-4 text-amber-700 shrink-0`}),`सम्बद्ध (अटैच) दुकान की पुष्टि (`,z.monthHi,` `,z.year,`)`]}),(0,x.jsx)(`p`,{className:`text-xs sm:text-sm text-amber-900`,children:z.attachment?.reasonHi||z.attachedShopText}),z.attachment?.currentKotedarHi&&(0,x.jsxs)(`p`,{className:`text-xs text-amber-800`,children:[`वर्तमान कोटेदार (NFSA):`,` `,(0,x.jsx)(`span`,{className:`font-semibold`,children:z.attachment.currentKotedarHi}),` `,`| `,z.monthHi,` `,z.year,` में संचालन:`,` `,(0,x.jsx)(`span`,{className:`font-semibold`,children:z.kotedarHi})]})]}),(0,x.jsx)(h,{type:`button`,size:`sm`,variant:`outline`,className:`border-amber-400 bg-white hover:bg-amber-100 text-amber-950 shrink-0`,onClick:()=>W(!0),children:`सम्बद्ध विवरण संपादित करें`})]}),z.attachment?.attachedShops&&z.attachment.attachedShops.length>0&&(0,x.jsx)(`div`,{className:`grid grid-cols-1 md:grid-cols-2 gap-2 pt-1.5 border-t border-amber-200/80`,children:z.attachment.attachedShops.map((e,t)=>(0,x.jsxs)(`div`,{className:`rounded border border-amber-200 bg-white/90 px-3 py-2 text-xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2`,children:[(0,x.jsxs)(`div`,{className:`space-y-0.5`,children:[(0,x.jsxs)(`div`,{className:`font-bold text-amber-950`,children:[e.gpOrNikayHi,e.fpsId?(0,x.jsxs)(`span`,{className:`ml-1.5 font-mono text-emerald-700`,children:[`(Shop ID: `,e.fpsId,`)`]}):null]}),(0,x.jsxs)(`div`,{className:`text-amber-900`,children:[e.currentKotedarHi?`मूल कोटेदार: ${e.currentKotedarHi} | `:``,`संचालन: `,e.monthDealerHi,typeof e.allotmentQ==`number`&&e.allotmentQ>0?` | आवंटन: ${O(e.allotmentQ)} कुं०`:``]})]}),e.fpsId&&(0,x.jsxs)(h,{type:`button`,size:`sm`,variant:`outline`,className:`h-7 text-xs border-emerald-400 text-emerald-800 hover:bg-emerald-50 shrink-0`,onClick:()=>void Q(e.fpsId,z.month,z.year),children:[`चालान खोलें (`,e.fpsId,`)`]})]},t))})]}),z&&!z.attachment?.isAttached&&!z.attachedShopText?.trim()&&z.attachment?.currentKotedarHi&&(0,x.jsxs)(`div`,{className:`rounded-lg border border-sky-200 bg-sky-50 px-4 py-2.5 text-sky-950 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2`,children:[(0,x.jsxs)(`div`,{className:`text-xs sm:text-sm flex items-start gap-2`,children:[(0,x.jsx)(ne,{className:`w-4 h-4 text-sky-700 shrink-0 mt-0.5`}),(0,x.jsxs)(`span`,{children:[z.attachment.reasonHi||`${z.monthHi} ${z.year} में कोटेदार "${z.kotedarHi}" थे (वर्तमान: ${z.attachment.currentKotedarHi})।`,` `,`यदि यह दुकान किसी अन्य दुकान से संबद्ध थी, तो आप एडिटर से संबद्ध विवरण जोड़ सकते हैं।`]})]}),(0,x.jsx)(h,{type:`button`,size:`sm`,variant:`outline`,className:`border-sky-300 bg-white hover:bg-sky-100 text-sky-950 shrink-0`,onClick:()=>W(!0),children:`सम्बद्ध विवरण जोड़ें`})]}),z&&!Y&&(0,x.jsxs)(`div`,{className:`rounded-lg border border-emerald-200 bg-emerald-50/70 px-4 py-3 text-emerald-950 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3`,children:[(0,x.jsxs)(`div`,{className:`space-y-1 text-xs sm:text-sm`,children:[(0,x.jsxs)(`div`,{className:`font-bold flex items-center gap-1.5 text-emerald-900`,children:[(0,x.jsx)(_,{className:`w-4 h-4 text-emerald-700 shrink-0`}),`भुगतान सत्यापन (`,z.monthHi,` `,z.year,` — 15-कॉलम चालान)`]}),(0,x.jsxs)(`p`,{className:`text-xs text-emerald-900`,children:[z.rateAudit?.auditNoteHi||`मात्रा (Col 5), गत माह अवशेष (Col 6) एवं PMGKAY निःशुल्क वितरण (Col 14) सीधे सरकारी पोर्टल से प्राप्त हैं।`,z.sources.pmgkayPrev2Found&&(z.rateAudit?.freeGrainTotalQ??0)>0&&(0,x.jsxs)(x.Fragment,{children:[` `,`| `,(0,x.jsxs)(`span`,{className:`font-semibold`,children:[`PMGKAY (`,z.prev2MonthHi,`) आवंटन:`]}),` `,D(z.rateAudit?.freeAllocTotalQ??z.rateAudit?.freeGrainTotalQ??0),` कुं०`,(z.rateAudit?.freeAllocTotalQ??0)>(z.rateAudit?.freePortalDistTotalQ??z.rateAudit?.freeGrainTotalQ??0)+1e-4&&(0,x.jsxs)(x.Fragment,{children:[` `,`/ `,(0,x.jsx)(`span`,{className:`font-semibold`,children:`वितरण:`}),` `,D(z.rateAudit?.freePortalDistTotalQ??0),` कुं०`]})]})]})]}),(0,x.jsxs)(`div`,{className:`flex flex-wrap items-center gap-1.5 shrink-0`,children:[z.sources.pmgkayPrev2Found&&(z.rateAudit?.freeAllocTotalQ??0)>(z.rateAudit?.freePortalDistTotalQ??z.rateAudit?.freeGrainTotalQ??0)+1e-4&&(0,x.jsxs)(x.Fragment,{children:[(0,x.jsxs)(h,{type:`button`,size:`sm`,variant:Math.abs(z.schemes.flatMap(e=>e.rows).reduce((e,t)=>e+(t.commodity===`sugar`?0:t.freeDistQ),0)-(z.rateAudit?.freeAllocTotalQ??0))<5e-4?`default`:`outline`,className:`h-8 text-xs font-semibold`,onClick:()=>Pe(`alloc`),children:[`PMGKAY आवंटन (`,O(z.rateAudit?.freeAllocTotalQ??0),` कुं०)`]}),(0,x.jsxs)(h,{type:`button`,size:`sm`,variant:Math.abs(z.schemes.flatMap(e=>e.rows).reduce((e,t)=>e+(t.commodity===`sugar`?0:t.freeDistQ),0)-(z.rateAudit?.freePortalDistTotalQ??0))<5e-4?`default`:`outline`,className:`h-8 text-xs font-semibold`,onClick:()=>Pe(`dist`),children:[`PMGKAY वितरण (`,O(z.rateAudit?.freePortalDistTotalQ??0),` कुं०)`]})]}),(0,x.jsx)(h,{type:`button`,size:`sm`,variant:z.schemes[0].rows[0]?.consumerRate===2&&z.schemes[0].rows[0]?.labhanshRate===.7?`default`:`outline`,className:`h-8 text-xs font-semibold`,onClick:()=>Fe(`0.70`),children:`₹0.70 लाभांश (₹2/₹3)`}),(0,x.jsx)(h,{type:`button`,size:`sm`,variant:z.schemes[0].rows[0]?.consumerRate===2&&z.schemes[0].rows[0]?.labhanshRate===.9?`default`:`outline`,className:`h-8 text-xs font-semibold`,onClick:()=>Fe(`0.90`),children:`₹0.90 लाभांश (₹2/₹3)`}),(0,x.jsx)(h,{type:`button`,size:`sm`,variant:z.schemes[0].rows[0]?.consumerRate===0?`default`:`outline`,className:`h-8 text-xs font-semibold`,onClick:()=>Fe(`free`),children:`₹0 निःशुल्क दर`})]})]}),z?Y?(0,x.jsx)(`div`,{className:`overflow-x-auto pb-4`,children:(0,x.jsxs)(`div`,{className:`min-w-[820px] max-w-[900px] mx-auto bg-white text-black border border-slate-300 px-6 py-5 shadow-sm font-sans`,children:[(0,x.jsxs)(`div`,{className:`text-center leading-snug mb-2.5`,children:[(0,x.jsx)(`div`,{className:`text-[15px] font-bold`,children:`खाद्य एवं रसद विभाग, उत्तर प्रदेश`}),(0,x.jsxs)(`div`,{className:`text-[15px] font-bold`,children:[`ई-चालान फार्म (`,z.areaType===`U`?`नगरीय`:`ग्रामीण`,` ) -`,` `,X.includes(H)?H:X[0]]}),(0,x.jsx)(`div`,{className:`text-[14px] font-bold`,children:`NFSA खाद्यान हेतु (नियमित)`})]}),(0,x.jsx)(`table`,{className:`w-full border-collapse table-fixed text-[11px] mb-2 bg-white`,children:(0,x.jsx)(`tbody`,{children:(0,x.jsxs)(`tr`,{children:[(0,x.jsx)(`td`,{className:`border border-black px-1.5 py-0.5 font-bold w-[15%]`,children:`माह(Month)`}),(0,x.jsx)(`td`,{className:`border border-black px-1.5 py-0.5 w-[44%]`,children:z.monthHi}),(0,x.jsx)(`td`,{className:`border border-black px-1.5 py-0.5 font-bold w-[30%]`,children:`वित्तीय वर्ष(Financial Year)`}),(0,x.jsx)(`td`,{className:`border border-black px-1.5 py-0.5 w-[11%]`,children:z.financialYear})]})})}),(0,x.jsxs)(`table`,{className:`w-full border-collapse table-fixed text-[11px] mb-2 bg-white`,children:[(0,x.jsxs)(`colgroup`,{children:[(0,x.jsx)(`col`,{style:{width:`42.5%`}}),(0,x.jsx)(`col`,{style:{width:`25.5%`}}),(0,x.jsx)(`col`,{style:{width:`17.5%`}}),(0,x.jsx)(`col`,{style:{width:`14.5%`}})]}),(0,x.jsxs)(`tbody`,{children:[(0,x.jsxs)(`tr`,{children:[(0,x.jsx)(`td`,{className:`border border-black px-1.5 py-0.5 font-bold`,children:`चालान संख्या(Challan No)`}),(0,x.jsx)(`td`,{colSpan:3,className:`border border-black px-1.5 py-0.5`,children:z.challanNo||`—`})]}),(0,x.jsxs)(`tr`,{children:[(0,x.jsx)(`td`,{className:`border border-black px-1.5 py-0.5 font-bold`,children:`जिला(District)`}),(0,x.jsxs)(`td`,{colSpan:3,className:`border border-black px-1.5 py-0.5`,children:[z.districtHi,z.districtEn&&z.districtEn.toLowerCase()!==z.districtHi.toLowerCase()?` ( ${z.districtEn} )`:``]})]}),(0,x.jsxs)(`tr`,{children:[(0,x.jsx)(`td`,{className:`border border-black px-1.5 py-0.5 font-bold`,children:z.areaType===`U`?`नगरीय निकाय(Town/Nikay)`:`विकास खंड(Block)`}),(0,x.jsxs)(`td`,{colSpan:3,className:`border border-black px-1.5 py-0.5`,children:[z.blockHi,z.blockEn&&z.blockEn.toLowerCase()!==z.blockHi.toLowerCase()?` ( ${z.blockEn} )`:``]})]}),(0,x.jsxs)(`tr`,{children:[(0,x.jsx)(`td`,{className:`border border-black px-1.5 py-0.5 font-bold`,children:z.areaType===`U`?`वार्ड / क्षेत्र (Ward/Area)`:`ग्राम पंचायत (Gram Panchayat)`}),(0,x.jsxs)(`td`,{colSpan:3,className:`border border-black px-1.5 py-0.5`,children:[z.gpOrWardHi,z.gpOrWardEn&&z.gpOrWardEn.toLowerCase()!==z.gpOrWardHi.toLowerCase()?` ( ${z.gpOrWardEn} )`:``]})]}),(0,x.jsxs)(`tr`,{children:[(0,x.jsx)(`td`,{className:`border border-black px-1.5 py-0.5 font-bold`,children:`कोटेदार का नाम(Name of Kotedaar)`}),(0,x.jsxs)(`td`,{colSpan:3,className:`border border-black px-1.5 py-0.5`,children:[z.kotedarHi,z.kotedarEn&&z.kotedarEn.toLowerCase()!==z.kotedarHi.toLowerCase()?` ( ${z.kotedarEn} )`:``]})]}),(0,x.jsxs)(`tr`,{children:[(0,x.jsx)(`td`,{className:`border border-black px-1.5 py-0.5 font-bold`,children:`दुकान आई० डी० (Shop ID)`}),(0,x.jsx)(`td`,{className:`border border-black px-1.5 py-0.5`,children:z.fpsId}),(0,x.jsx)(`td`,{className:`border border-black px-1.5 py-0.5 font-bold`,children:`दुकान संख्या(Shop No.)`}),(0,x.jsx)(`td`,{className:`border border-black px-1.5 py-0.5`,children:z.shopNo||``})]}),z.attachedShopText?.trim()&&(0,x.jsxs)(`tr`,{children:[(0,x.jsx)(`td`,{className:`border border-black px-1.5 py-0.5 font-bold`,children:`सम्बद्ध दुकान विवरण (Attached Shop)`}),(0,x.jsx)(`td`,{colSpan:3,className:`border border-black px-1.5 py-0.5 font-bold`,children:z.attachedShopText.trim()})]})]})]}),(0,x.jsx)(`div`,{className:`text-center text-[13px] font-bold py-1`,children:`खाद्यान्न आवंटन विवरण`}),(0,x.jsxs)(`table`,{className:`w-full border-collapse table-fixed text-[10px] leading-snug bg-white border-[1.5px] border-black`,children:[(0,x.jsxs)(`colgroup`,{children:[(0,x.jsx)(`col`,{style:{width:`5.4%`}}),(0,x.jsx)(`col`,{style:{width:`10.0%`}}),(0,x.jsx)(`col`,{style:{width:`6.8%`}}),(0,x.jsx)(`col`,{style:{width:`5.0%`}}),(0,x.jsx)(`col`,{style:{width:`8.2%`}}),(0,x.jsx)(`col`,{style:{width:`8.0%`}}),(0,x.jsx)(`col`,{style:{width:`7.8%`}}),(0,x.jsx)(`col`,{style:{width:`7.8%`}}),(0,x.jsx)(`col`,{style:{width:`8.0%`}}),(0,x.jsx)(`col`,{style:{width:`8.2%`}}),(0,x.jsx)(`col`,{style:{width:`8.3%`}}),(0,x.jsx)(`col`,{style:{width:`8.2%`}}),(0,x.jsx)(`col`,{style:{width:`8.3%`}})]}),(0,x.jsxs)(`thead`,{children:[(0,x.jsxs)(`tr`,{className:`text-center font-bold bg-white`,children:[(0,x.jsx)(`th`,{className:`border border-black p-1`,children:`क्रं०सं०`}),(0,x.jsx)(`th`,{className:`border border-black p-1`,children:`योजना`}),(0,x.jsxs)(`th`,{className:`border border-black p-1`,children:[`कार्ड / यूनिट जिन पर आवंटन जारी हुआ (`,z.prev2MonthHi,` )`]}),(0,x.jsx)(`th`,{className:`border border-black p-1`,children:`वस्तु विवरण`}),(0,x.jsx)(`th`,{className:`border border-black p-1`,children:`मात्रा (कुंतल)`}),(0,x.jsx)(`th`,{className:`border border-black p-1`,children:`पोर्टेबिलिटी हेतू अतिरिक्त खाद्यान्न`}),(0,x.jsxs)(`th`,{className:`border border-black p-1`,children:[`गत माह का अवशेष (`,z.prev2MonthHi,` )`]}),(0,x.jsx)(`th`,{className:`border border-black p-1`,children:`PMGKAY योजना की त्रुटिपूर्ण मात्रा का समायोजन`}),(0,x.jsx)(`th`,{className:`border border-black p-1`,children:`उठान हेतु आंकलित मात्रा (कुंतल)`}),(0,x.jsx)(`th`,{className:`border border-black p-1`,children:`उठान हेतु आंकलित कुल मात्रा (कुंतल)`}),(0,x.jsx)(`th`,{className:`border border-black p-1`,children:`जिंसवार उठान की कुल मात्रा (कुंतल) (G.O. के आधार पर)`}),(0,x.jsx)(`th`,{className:`border border-black p-1`,children:`योजनावार उठान की वास्तिविक मात्रा (कुंतल)`}),(0,x.jsx)(`th`,{className:`border border-black p-1`,children:`धनराशि(रु०)`})]}),(0,x.jsx)(`tr`,{className:`text-center font-bold text-[9.5px] bg-white`,children:[1,2,3,4,5,6,7,8,9,10,11,12,13].map(e=>(0,x.jsx)(`th`,{className:`border border-black py-0.5`,children:e},e))})]}),(0,x.jsxs)(`tbody`,{children:[ke.map(e=>(0,x.jsxs)(b.Fragment,{children:[(0,x.jsxs)(`tr`,{children:[(0,x.jsxs)(`td`,{rowSpan:2,className:`border border-black px-1 py-1 text-left align-middle`,children:[e.serialNo,`.`]}),(0,x.jsxs)(`td`,{className:`border border-black px-1 py-1 text-left`,children:[`अन्त्योदय`,(0,x.jsx)(`br`,{}),`(Antyodaya)`]}),(0,x.jsxs)(`td`,{className:`border border-black px-1 py-1 text-left`,children:[z.schemes[0].cards,` कार्ड`]}),(0,x.jsx)(`td`,{className:`border border-black px-1 py-1 text-left`,children:e.labelHi}),(0,x.jsx)(`td`,{className:`border border-black px-1 py-1 text-right whitespace-nowrap`,children:D(e.aayRow.allotmentQ)}),(0,x.jsx)(`td`,{className:`border border-black px-1 py-1 text-right whitespace-nowrap`,children:D(e.aayRow.portabilityExtraQ??0)}),(0,x.jsx)(`td`,{className:`border border-black px-1 py-1 text-right whitespace-nowrap`,children:D(e.aayRow.prevAvsheshQ)}),(0,x.jsx)(`td`,{className:`border border-black px-1 py-1 text-right whitespace-nowrap`,children:D(e.aayRow.pmgkayAdjQ??0)}),(0,x.jsx)(`td`,{className:`border border-black px-1 py-1 text-right whitespace-nowrap`,children:D(e.aayEstQ)}),(0,x.jsx)(`td`,{rowSpan:2,className:`border border-black px-1 py-1 text-right align-middle whitespace-nowrap`,children:D(e.estTotalQ)}),(0,x.jsx)(`td`,{rowSpan:2,className:`border border-black px-1 py-1 text-right align-middle whitespace-nowrap`,children:D(e.goTotalQ)}),(0,x.jsx)(`td`,{className:`border border-black px-1 py-1 text-right whitespace-nowrap`,children:D(e.aayActualQ)}),(0,x.jsx)(`td`,{className:`border border-black px-1 py-1 text-right whitespace-nowrap`,children:O(e.aayRow.amount)})]}),(0,x.jsxs)(`tr`,{children:[(0,x.jsxs)(`td`,{className:`border border-black px-1 py-1 text-left`,children:[`पात्र गृहस्थी`,(0,x.jsx)(`br`,{}),`(PHH)`]}),(0,x.jsxs)(`td`,{className:`border border-black px-1 py-1 text-left`,children:[z.schemes[1].cards,(0,x.jsx)(`br`,{}),`कार्ड-`,(0,x.jsx)(`br`,{}),z.schemes[1].units,(0,x.jsx)(`br`,{}),`यूनिट`]}),(0,x.jsx)(`td`,{className:`border border-black px-1 py-1 text-left`,children:e.labelHi}),(0,x.jsx)(`td`,{className:`border border-black px-1 py-1 text-right whitespace-nowrap`,children:D(e.phhRow.allotmentQ)}),(0,x.jsx)(`td`,{className:`border border-black px-1 py-1 text-right whitespace-nowrap`,children:D(e.phhRow.portabilityExtraQ??0)}),(0,x.jsx)(`td`,{className:`border border-black px-1 py-1 text-right whitespace-nowrap`,children:D(e.phhRow.prevAvsheshQ)}),(0,x.jsx)(`td`,{className:`border border-black px-1 py-1 text-right whitespace-nowrap`,children:D(e.phhRow.pmgkayAdjQ??0)}),(0,x.jsx)(`td`,{className:`border border-black px-1 py-1 text-right whitespace-nowrap`,children:D(e.phhEstQ)}),(0,x.jsx)(`td`,{className:`border border-black px-1 py-1 text-right whitespace-nowrap`,children:D(e.phhActualQ)}),(0,x.jsx)(`td`,{className:`border border-black px-1 py-1 text-right whitespace-nowrap`,children:O(e.phhRow.amount)})]},`v26-${e.commodity}-phh`)]},`v26-grp-${e.commodity}`)),(0,x.jsxs)(`tr`,{className:`font-bold text-[11px] bg-white`,children:[(0,x.jsx)(`td`,{colSpan:12,className:`border border-black px-2.5 py-1 text-right`,children:`योग ( Total Amount )`}),(0,x.jsx)(`td`,{className:`border border-black px-1.5 py-1 text-right whitespace-nowrap`,children:O(Z.totalCol13)})]}),(0,x.jsxs)(`tr`,{className:`font-bold text-[11px] bg-white`,children:[(0,x.jsx)(`td`,{colSpan:12,className:`border border-black px-2.5 py-1 text-right`,children:`अग्रिम जमा धनराशि(रु०)`}),(0,x.jsx)(`td`,{className:`border border-black px-1.5 py-1 text-right whitespace-nowrap`,children:O(z.advanceDeposit)})]}),(0,x.jsxs)(`tr`,{className:`font-bold text-[11.5px] bg-white`,children:[(0,x.jsx)(`td`,{colSpan:12,className:`border border-black px-2.5 py-1 text-right`,children:`कुल धनराशि(Net Amount)(रु०)`}),(0,x.jsx)(`td`,{className:`border border-black px-1.5 py-1 text-right whitespace-nowrap`,children:O(Z.netAmount)})]})]})]}),(0,x.jsx)(`table`,{className:`w-full border-collapse mt-4 text-[11px] leading-relaxed`,children:(0,x.jsx)(`tbody`,{children:(0,x.jsxs)(`tr`,{children:[(0,x.jsx)(`td`,{className:`w-[72%] align-middle text-left pt-3`,children:(0,x.jsxs)(`div`,{className:`font-bold`,children:[`दिनांक `,G.depositDate||`......................................`]})}),(0,x.jsxs)(`td`,{className:`w-[28%] align-top text-left space-y-0.5`,children:[(0,x.jsx)(`div`,{className:`font-bold`,children:`हस्ताक्षर .............................................`}),(0,x.jsxs)(`div`,{children:[(0,x.jsx)(`span`,{className:`font-bold`,children:`नाम:`}),` `,z.kotedarEn||z.kotedarHi]}),(0,x.jsxs)(`div`,{children:[(0,x.jsx)(`span`,{className:`font-bold`,children:`मोबाइल नं०:`}),` `,ue(z.mobile)]}),(0,x.jsxs)(`div`,{className:`pt-0.5 font-bold text-[10px] text-right whitespace-nowrap`,children:[`Print Time: `,Le]})]})]})})})]})}):(0,x.jsx)(`div`,{className:`overflow-x-auto pb-4`,children:(0,x.jsxs)(`div`,{className:`min-w-[820px] max-w-[900px] mx-auto bg-white text-black border border-slate-300 px-6 py-5 shadow-sm font-sans`,children:[(0,x.jsxs)(`div`,{className:`text-center leading-snug mb-2`,children:[(0,x.jsxs)(`div`,{className:`text-[15px] font-bold`,children:[`ई-चालान फार्म (`,z.areaType===`U`?`नगरीय`:`ग्रामीण`,` ) - `,H]}),(0,x.jsx)(`div`,{className:`text-[13.5px] font-bold`,children:`खाद्य एवं रसद विभाग, उत्तर प्रदेश`}),(0,x.jsx)(`div`,{className:`text-[13.5px] font-bold`,children:`NFSA खाद्यान्न हेतु (नियमित)`})]}),(0,x.jsx)(`table`,{className:`w-full border-collapse table-fixed text-[11.5px] mb-1.5 bg-white`,children:(0,x.jsx)(`tbody`,{children:(0,x.jsxs)(`tr`,{children:[(0,x.jsx)(`td`,{className:`border border-black px-1.5 py-0.5 font-bold w-[15%]`,children:`माह(Month)`}),(0,x.jsx)(`td`,{className:`border border-black px-1.5 py-0.5 w-[40%]`,children:z.monthHi}),(0,x.jsx)(`td`,{className:`border border-black px-1.5 py-0.5 font-bold w-[25%]`,children:`वित्तीय वर्ष(Financial Year)`}),(0,x.jsx)(`td`,{className:`border border-black px-1.5 py-0.5 w-[20%]`,children:z.financialYear})]})})}),(0,x.jsxs)(`table`,{className:`w-full border-collapse table-fixed text-[11px] mb-1.5 bg-white`,children:[(0,x.jsxs)(`colgroup`,{children:[(0,x.jsx)(`col`,{style:{width:`38.5%`}}),(0,x.jsx)(`col`,{style:{width:`22.5%`}}),(0,x.jsx)(`col`,{style:{width:`18.5%`}}),(0,x.jsx)(`col`,{style:{width:`20.5%`}})]}),(0,x.jsxs)(`tbody`,{children:[(0,x.jsxs)(`tr`,{children:[(0,x.jsx)(`td`,{className:`border border-black px-1.5 py-0.5 font-bold`,children:`चालान संख्या(Challan No)`}),(0,x.jsx)(`td`,{colSpan:3,className:`border border-black px-1.5 py-0.5 font-bold`,children:z.challanNo||`—`})]}),(0,x.jsxs)(`tr`,{children:[(0,x.jsx)(`td`,{className:`border border-black px-1.5 py-0.5 font-bold`,children:`जिला(District)`}),(0,x.jsxs)(`td`,{colSpan:3,className:`border border-black px-1.5 py-0.5`,children:[z.districtHi,z.districtEn&&z.districtEn.toLowerCase()!==z.districtHi.toLowerCase()?` ( ${z.districtEn} )`:``]})]}),(0,x.jsxs)(`tr`,{children:[(0,x.jsx)(`td`,{className:`border border-black px-1.5 py-0.5 font-bold`,children:z.areaType===`U`?`नगरीय निकाय(Town/Nikay)`:`विकास खंड(Block)`}),(0,x.jsxs)(`td`,{colSpan:3,className:`border border-black px-1.5 py-0.5`,children:[z.blockHi,z.blockEn&&z.blockEn.toLowerCase()!==z.blockHi.toLowerCase()?` ( ${z.blockEn} )`:``]})]}),(0,x.jsxs)(`tr`,{children:[(0,x.jsx)(`td`,{className:`border border-black px-1.5 py-0.5 font-bold`,children:z.areaType===`U`?`वार्ड / क्षेत्र (Ward/Area)`:`ग्राम पंचायत (Gram Panchayat)`}),(0,x.jsxs)(`td`,{colSpan:3,className:`border border-black px-1.5 py-0.5`,children:[z.gpOrWardHi,z.gpOrWardEn&&z.gpOrWardEn.toLowerCase()!==z.gpOrWardHi.toLowerCase()?` ( ${z.gpOrWardEn} )`:``]})]}),(0,x.jsxs)(`tr`,{children:[(0,x.jsx)(`td`,{className:`border border-black px-1.5 py-0.5 font-bold`,children:`कोटेदार का नाम(Name of Kotedaar)`}),(0,x.jsxs)(`td`,{colSpan:3,className:`border border-black px-1.5 py-0.5`,children:[z.kotedarHi,z.kotedarEn&&z.kotedarEn.toLowerCase()!==z.kotedarHi.toLowerCase()?` ( ${z.kotedarEn} )`:``]})]}),(0,x.jsxs)(`tr`,{children:[(0,x.jsx)(`td`,{className:`border border-black px-1.5 py-0.5 font-bold`,children:`दुकान आई० डी० (Shop ID)`}),(0,x.jsx)(`td`,{className:`border border-black px-1.5 py-0.5`,children:z.fpsId}),(0,x.jsx)(`td`,{className:`border border-black px-1.5 py-0.5 font-bold`,children:`दुकान संख्या(Shop No.)`}),(0,x.jsx)(`td`,{className:`border border-black px-1.5 py-0.5`,children:z.shopNo||``})]}),z.attachedShopText?.trim()&&(0,x.jsxs)(`tr`,{children:[(0,x.jsx)(`td`,{className:`border border-black px-1.5 py-0.5 font-bold`,children:`सम्बद्ध दुकान विवरण (Attached Shop)`}),(0,x.jsx)(`td`,{colSpan:3,className:`border border-black px-1.5 py-0.5 font-bold`,children:z.attachedShopText.trim()})]})]})]}),(0,x.jsx)(`div`,{className:`text-center text-xs font-bold py-1`,children:`खाद्यान्न आवंटन विवरण`}),(0,x.jsxs)(`table`,{className:`w-full border-collapse table-fixed text-[9.5px] leading-snug bg-white`,children:[(0,x.jsxs)(`colgroup`,{children:[(0,x.jsx)(`col`,{style:{width:`3.0%`}}),(0,x.jsx)(`col`,{style:{width:`8.0%`}}),(0,x.jsx)(`col`,{style:{width:`6.0%`}}),(0,x.jsx)(`col`,{style:{width:`4.8%`}}),(0,x.jsx)(`col`,{style:{width:`7.5%`}}),(0,x.jsx)(`col`,{style:{width:`7.3%`}}),(0,x.jsx)(`col`,{style:{width:`7.5%`}}),(0,x.jsx)(`col`,{style:{width:`5.5%`}}),(0,x.jsx)(`col`,{style:{width:`4.3%`}}),(0,x.jsx)(`col`,{style:{width:`4.1%`}}),(0,x.jsx)(`col`,{style:{width:`5.0%`}}),(0,x.jsx)(`col`,{style:{width:`11.2%`}}),(0,x.jsx)(`col`,{style:{width:`8.3%`}}),(0,x.jsx)(`col`,{style:{width:`9.0%`}}),(0,x.jsx)(`col`,{style:{width:`8.5%`}})]}),(0,x.jsxs)(`thead`,{children:[(0,x.jsxs)(`tr`,{className:`text-center font-bold bg-white`,children:[(0,x.jsx)(`th`,{rowSpan:2,className:`border border-black p-1`,children:`क्र०सं०`}),(0,x.jsx)(`th`,{rowSpan:2,className:`border border-black p-1`,children:`योजना`}),(0,x.jsxs)(`th`,{rowSpan:2,className:`border border-black p-1`,children:[`कार्ड / यूनिट जिन पर आवंटन जारी हुआ (`,z.prev2MonthHi,` )`]}),(0,x.jsx)(`th`,{rowSpan:2,className:`border border-black p-1`,children:`वस्तु विवरण`}),(0,x.jsx)(`th`,{rowSpan:2,className:`border border-black p-1`,children:`मात्रा (कुंतल)`}),(0,x.jsxs)(`th`,{rowSpan:2,className:`border border-black p-1`,children:[`गत माह का अवशेष (`,z.prev2MonthHi,` )`]}),(0,x.jsx)(`th`,{rowSpan:2,className:`border border-black p-1`,children:`उठान हेतु मात्रा (कुंतल)`}),(0,x.jsx)(`th`,{rowSpan:2,className:`border border-black p-1`,children:`उपभोक्ता दर प्रति कि०ग्रा०`}),(0,x.jsx)(`th`,{colSpan:3,className:`border border-black p-1`,children:`कोटेदार हेतु मान्य कटौतियां प्रति कि०ग्रा०`}),(0,x.jsx)(`th`,{rowSpan:2,className:`border border-black p-1`,children:`कोटेदार को निर्गमन दर`}),(0,x.jsx)(`th`,{rowSpan:2,className:`border border-black p-1`,children:`धनराशि(रु०)`}),(0,x.jsxs)(`th`,{colSpan:2,className:`border border-black p-1`,children:[`निःशुल्क गेहूँ/चावल(माह `,z.prev2MonthHi,` ) हेतु मान्य कटौतियां`]})]}),(0,x.jsxs)(`tr`,{className:`text-center font-bold bg-white`,children:[(0,x.jsx)(`th`,{className:`border border-black p-1`,children:`लाभांश`}),(0,x.jsx)(`th`,{className:`border border-black p-1`,children:`पी० ओ० एस०`}),(0,x.jsx)(`th`,{className:`border border-black p-1`,children:`डोर स्टेप डिलीवरी`}),(0,x.jsx)(`th`,{className:`border border-black p-1`,children:`लाभांश`}),(0,x.jsx)(`th`,{className:`border border-black p-1`,children:`डोर स्टेप डिलीवरी`})]}),(0,x.jsxs)(`tr`,{className:`text-center font-bold text-[9px] bg-white`,children:[(0,x.jsx)(`th`,{className:`border border-black py-0.5`,children:`1`}),(0,x.jsx)(`th`,{className:`border border-black py-0.5`,children:`2`}),(0,x.jsx)(`th`,{className:`border border-black py-0.5`,children:`3`}),(0,x.jsx)(`th`,{className:`border border-black py-0.5`,children:`4`}),(0,x.jsx)(`th`,{className:`border border-black py-0.5`,children:`5`}),(0,x.jsx)(`th`,{className:`border border-black py-0.5`,children:`6`}),(0,x.jsx)(`th`,{className:`border border-black py-0.5`,children:`7`}),(0,x.jsx)(`th`,{className:`border border-black py-0.5`,children:`8`}),(0,x.jsx)(`th`,{className:`border border-black py-0.5`,children:`9`}),(0,x.jsx)(`th`,{className:`border border-black py-0.5`,children:`10`}),(0,x.jsx)(`th`,{className:`border border-black py-0.5`,children:`11`}),(0,x.jsx)(`th`,{className:`border border-black py-0.5 whitespace-nowrap`,children:`12[8-(9+10+11)]`}),(0,x.jsx)(`th`,{className:`border border-black py-0.5 whitespace-nowrap`,children:`13[7x12]`}),(0,x.jsx)(`th`,{className:`border border-black py-0.5`,children:`14`}),(0,x.jsx)(`th`,{className:`border border-black py-0.5`,children:`15`})]})]}),(0,x.jsxs)(`tbody`,{children:[z.schemes.map((e,t)=>e.rows.map((n,r)=>(0,x.jsxs)(`tr`,{children:[r===0&&(0,x.jsxs)(x.Fragment,{children:[(0,x.jsxs)(`td`,{rowSpan:3,className:`border border-black px-1 py-1 text-left`,children:[t+1,`.`]}),(0,x.jsx)(`td`,{rowSpan:3,className:`border border-black px-1 py-1 text-center`,children:e.scheme===`AAY`?(0,x.jsxs)(x.Fragment,{children:[`अन्त्योदय`,(0,x.jsx)(`br`,{}),`(Antyodaya)`]}):(0,x.jsxs)(x.Fragment,{children:[`पात्र गृहस्थी`,(0,x.jsx)(`br`,{}),`(PHH)`]})}),(0,x.jsx)(`td`,{rowSpan:3,className:`border border-black px-1 py-1 text-center`,children:e.scheme===`AAY`?`${e.cards} कार्ड`:(0,x.jsxs)(x.Fragment,{children:[e.cards,(0,x.jsx)(`br`,{}),`कार्ड-`,(0,x.jsx)(`br`,{}),e.units,(0,x.jsx)(`br`,{}),`यूनिट`]})})]}),(0,x.jsx)(`td`,{className:`border border-black px-1 py-1 text-left`,children:n.labelHi}),(0,x.jsx)(`td`,{className:`border border-black px-1 py-1 text-right whitespace-nowrap`,children:D(n.allotmentQ)}),(0,x.jsx)(`td`,{className:`border border-black px-1 py-1 text-right whitespace-nowrap`,children:D(n.prevAvsheshQ)}),(0,x.jsx)(`td`,{className:`border border-black px-1 py-1 text-right whitespace-nowrap`,children:D(n.liftingQ)}),(0,x.jsx)(`td`,{className:`border border-black px-1 py-1 text-right whitespace-nowrap`,children:O(n.consumerRate)}),(0,x.jsx)(`td`,{className:`border border-black px-1 py-1 text-right whitespace-nowrap`,children:O(n.labhanshRate)}),(0,x.jsx)(`td`,{className:`border border-black px-1 py-1 text-right whitespace-nowrap`,children:O(n.posRate)}),(0,x.jsx)(`td`,{className:`border border-black px-1 py-1 text-right whitespace-nowrap`,children:O(n.doorstepRate)}),(0,x.jsx)(`td`,{className:`border border-black px-1 py-1 text-right whitespace-nowrap`,children:O(n.issueRate)}),(0,x.jsx)(`td`,{className:`border border-black px-1 py-1 text-right whitespace-nowrap`,children:O(n.amount)}),(0,x.jsx)(`td`,{className:`border border-black px-1 py-1 text-right whitespace-nowrap`,children:O(n.freeLabhansh)}),(0,x.jsx)(`td`,{className:`border border-black px-1 py-1 text-right whitespace-nowrap`,children:O(n.freeDoorstep)})]},`${e.scheme}-${n.commodity}`))),(0,x.jsxs)(`tr`,{className:`font-bold text-[10.5px] bg-white`,children:[(0,x.jsx)(`td`,{colSpan:12,className:`border border-black px-2.5 py-1 text-right`,children:`योग ( Total Amount )`}),(0,x.jsx)(`td`,{className:`border border-black px-1 py-1 text-right whitespace-nowrap`,children:O(Z.totalCol13)}),(0,x.jsx)(`td`,{className:`border border-black px-1 py-1 text-right whitespace-nowrap`,children:O(Z.totalCol14)}),(0,x.jsx)(`td`,{className:`border border-black px-1 py-1 text-right whitespace-nowrap`,children:O(Z.totalCol15)})]}),(0,x.jsxs)(`tr`,{className:`font-bold text-[10.5px] bg-white`,children:[(0,x.jsx)(`td`,{colSpan:12,className:`border border-black px-2.5 py-1 text-right`,children:`अग्रिम जमा धनराशि (रु०)`}),(0,x.jsx)(`td`,{colSpan:3,className:`border border-black px-2 py-1 text-right whitespace-nowrap`,children:O(z.advanceDeposit)})]}),(0,x.jsxs)(`tr`,{className:`font-bold text-[11px] bg-white`,children:[(0,x.jsx)(`td`,{colSpan:12,className:`border border-black px-2.5 py-1 text-right`,children:`कुल धनराशि(Net Amount)(रु०)`}),(0,x.jsx)(`td`,{colSpan:3,className:`border border-black px-2 py-1 text-right whitespace-nowrap`,children:O(Z.netAmount)})]})]})]}),(0,x.jsx)(`table`,{className:`w-full border-collapse mt-5 text-[11px] leading-snug`,children:(0,x.jsx)(`tbody`,{children:(0,x.jsxs)(`tr`,{children:[(0,x.jsxs)(`td`,{className:`w-[64%] align-bottom text-left space-y-1`,children:[(0,x.jsxs)(`div`,{children:[`दिनांक `,G.depositDate||`...........................................`]}),(0,x.jsxs)(`div`,{children:[`UTR/ Transaction No `,G.utrNo||`............................`]}),(0,x.jsx)(`div`,{className:`pt-2 font-bold text-[10px]`,children:`I.T. solution provided by:National Informatics Centre(NIC) UP,Lucknow`})]}),(0,x.jsxs)(`td`,{className:`w-[36%] align-bottom text-left space-y-1`,children:[(0,x.jsx)(`div`,{children:`हस्ताक्षर ..................................`}),(0,x.jsxs)(`div`,{children:[`नाम: `,z.kotedarHi]}),(0,x.jsxs)(`div`,{children:[`मोबाइल नं०: `,z.mobile||`........................`]}),(0,x.jsxs)(`div`,{className:`pt-0.5 font-bold text-[10px]`,children:[`Print Time: `,Le]})]})]})})})]})}):(0,x.jsx)(c,{className:`border-dashed`,children:(0,x.jsxs)(g,{className:`py-12 text-center space-y-2 text-muted-foreground`,children:[(0,x.jsx)(`p`,{className:`text-sm font-medium text-foreground`,children:`ऊपर दुकान आई० डी० (Shop ID), माह और वर्ष चुनकर “चालान डेटा लाएं” पर क्लिक करें।`}),(0,x.jsx)(`p`,{className:`text-xs max-w-xl mx-auto`,children:`चयनित माह का आवंटन (Col 5), 2 माह पूर्व का अवशेष (Col 6) तथा PMGKAY निःशुल्क खाद्यान्न वितरण लाभांश कटौती (Col 14) के साथ आधिकारिक 15-कॉलम ई-चालान तैयार होता है।`})]})})]})}export{R as default};