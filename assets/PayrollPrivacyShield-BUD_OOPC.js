import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{P as t,l as n,n as r,r as i,t as a}from"./src-BlORL_tt.js";import{i as o,r as s,t as c}from"./vendor-react-C1iE8mnY.js";import{B as l,Ct as u,Ft as d,L as f,Nt as p,Sn as m,Zt as h,a as g,b as _,i as v,nt as y,ot as b,s as ee,tt as x,w as S,wn as te,wt as C,yr as ne,yt as re}from"./vendor-ui-DISm7dWK.js";import{a as w,i as T,p as E}from"./payrollPrivacy-helCpuUS.js";import{Et as D,wt as O}from"./main-DZ9IccX3.js";import{a as ie,i as k,n as A,r as j,t as M}from"./PayrollPrintDocument-BIEY8n7G.js";var N=e(o(),1),P=e(s(),1),F=c(),I=e=>{let[t,n]=(e||``).split(`-`);return!t||!n?e||``:`${t}년 ${Number(n)}월`},L=({data:e,options:t,onChangeOrientation:n,onChangePageBreakMode:r,onChangeFitMode:i,onClose:a,onBack:o})=>{let s=t.orientation||`landscape`,c=s===`landscape`,l=c?k:ie,u=(0,N.useRef)(null),C=(0,N.useRef)(null),[w,T]=(0,N.useState)(`fit`),[E,D]=(0,N.useState)(1),[O,L]=(0,N.useState)({width:l,height:0}),[R,z]=(0,N.useState)(!1),[B,V]=(0,N.useState)({pageCount:A(t),minScale:1,hasTightScale:!1}),H=j(t),U=t.pageBreakMode||`two-page`,W=t.fitMode||`auto`,G=H===0?0:Math.max(1,B.pageCount),K=(0,N.useCallback)(e=>{V(t=>t.pageCount===e.pageCount&&t.minScale===e.minScale&&t.hasTightScale===e.hasTightScale?t:e)},[]);(0,N.useEffect)(()=>{let e=`payroll-print-page-orientation`,t=document.getElementById(e);return t||(t=document.createElement(`style`),t.id=e,document.head.appendChild(t)),t.textContent=`@media print { @page { size: A4 ${s}; margin: 0; } }`,()=>{t?.remove()}},[s]),(0,N.useEffect)(()=>{let e=()=>{let e=u.current;if(!e)return;let t=e.clientWidth-64,n=Math.min(1.15,Math.max(.3,t/l));D(n)};return e(),window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[l]),(0,N.useEffect)(()=>{let e=C.current;if(!e)return;let t=()=>{let t=e.offsetWidth||l,n=e.offsetHeight||0;L(e=>e.width===t&&e.height===n?e:{width:t,height:n})};if(t(),typeof ResizeObserver<`u`){let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()}},[l,B,t,e]),(0,N.useEffect)(()=>{let e=document.body.style.overflow;return document.body.style.overflow=`hidden`,()=>{document.body.style.overflow=e,document.body.classList.remove(`payroll-printing`),document.body.classList.remove(`payroll-printing-landscape`)}},[]);let q=w===`fit`?E:w,J=(0,N.useCallback)(()=>{if(H===0||R)return;z(!0);let e=document.body;e.classList.add(`payroll-printing`),c?e.classList.add(`payroll-printing-landscape`):e.classList.remove(`payroll-printing-landscape`);let t=!1,n=()=>{t||(t=!0,e.classList.remove(`payroll-printing`),e.classList.remove(`payroll-printing-landscape`),z(!1),window.removeEventListener(`afterprint`,n))};window.addEventListener(`afterprint`,n),setTimeout(()=>{try{window.print()}finally{setTimeout(n,6e3)}},80)},[c,R,H]);(0,N.useEffect)(()=>{let e=e=>{e.key===`Escape`?a():(e.ctrlKey||e.metaKey)&&(e.key===`p`||e.key===`P`)&&(e.preventDefault(),J())};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[a,J]);let Y=()=>T(Math.min(1.5,Number((q+.1).toFixed(2)))),X=()=>T(Math.max(.3,Number((q-.1).toFixed(2)))),Z=(0,N.useMemo)(()=>[t.sheet&&`정산서`,t.sales&&`매출 대조`,t.forecast&&`다음 달 목표`].filter(Boolean).join(` · `),[t.forecast,t.sales,t.sheet]),Q=Math.round(B.minScale*100),$=W===`fit-one`&&B.minScale<.999;return typeof document>`u`?null:(0,P.createPortal)((0,F.jsxs)(`div`,{className:`payroll-print-portal fixed inset-0 z-[200] flex flex-col bg-slate-800/95 backdrop-blur-sm`,children:[(0,F.jsxs)(`div`,{className:`payroll-print-toolbar flex flex-wrap items-center justify-between gap-2 border-b border-slate-700 bg-slate-900 px-4 py-2.5 text-white shadow-lg`,children:[(0,F.jsxs)(`div`,{className:`flex items-center gap-2.5 min-w-0`,children:[(0,F.jsx)(`div`,{className:`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-600`,children:(0,F.jsx)(b,{className:`h-4 w-4`})}),(0,F.jsxs)(`div`,{className:`min-w-0`,children:[(0,F.jsxs)(`div`,{className:`flex items-center gap-2 text-sm font-bold leading-tight whitespace-nowrap`,children:[(0,F.jsx)(`span`,{children:`급여 정산서 미리보기`}),(0,F.jsx)(`span`,{className:`text-slate-600 font-normal`,"aria-hidden":`true`,children:`·`}),(0,F.jsxs)(`span`,{className:`font-mono tabular-nums text-xs font-semibold text-blue-300`,children:[`A4 `,c?`가로`:`세로`,` `,G,`장`]}),$&&(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(`span`,{className:`text-slate-600 font-normal`,"aria-hidden":`true`,children:`·`}),(0,F.jsxs)(`span`,{className:`font-mono tabular-nums text-xs font-semibold ${B.hasTightScale?`text-amber-300`:`text-emerald-300`}`,children:[Q,`% 축소`]})]})]}),(0,F.jsxs)(`div`,{className:`text-[11px] text-slate-400 truncate`,children:[I(e.period),` · `,e.staffName||`강사`,` · `,Z||`선택 항목 없음`]})]})]}),(0,F.jsxs)(`div`,{className:`flex flex-wrap items-center gap-1.5`,children:[n&&(0,F.jsxs)(`div`,{className:`flex items-center gap-0.5 rounded-lg bg-slate-800 p-0.5 text-[11px]`,children:[(0,F.jsxs)(`button`,{type:`button`,id:`btn-print-orientation-landscape`,onClick:()=>n(`landscape`),title:`가로 A4 (297×210mm) — 수업 내역 2단 · 매출/목표 좌우 2분할`,className:`inline-flex items-center gap-1 rounded px-2 py-1 font-semibold whitespace-nowrap shrink-0 transition cursor-pointer ${c?`bg-blue-600 text-white shadow-xs`:`text-slate-300 hover:bg-slate-700 hover:text-white`}`,children:[(0,F.jsx)(y,{className:`h-3 w-3`}),(0,F.jsx)(`span`,{children:`가로`})]}),(0,F.jsxs)(`button`,{type:`button`,id:`btn-print-orientation-portrait`,onClick:()=>n(`portrait`),title:`세로 A4 (210×297mm) — 기존 세로 1단 (강사 수당·비고 포함)`,className:`inline-flex items-center gap-1 rounded px-2 py-1 font-semibold whitespace-nowrap shrink-0 transition cursor-pointer ${c?`text-slate-300 hover:bg-slate-700 hover:text-white`:`bg-blue-600 text-white shadow-xs`}`,children:[(0,F.jsx)(x,{className:`h-3 w-3`}),(0,F.jsx)(`span`,{children:`세로`})]})]}),H>1&&r&&(0,F.jsxs)(`div`,{className:`flex items-center gap-0.5 rounded-lg bg-slate-800 p-0.5 text-[11px]`,children:[(0,F.jsxs)(`button`,{type:`button`,id:`btn-print-layout-two-page`,onClick:()=>r(`two-page`),title:`1장 정산서 · 2장 매출 대조 + 다음 달 목표 통합 (2페이지 기본)`,className:`inline-flex items-center gap-1 rounded px-2 py-1 font-semibold whitespace-nowrap shrink-0 transition cursor-pointer ${U===`two-page`?`bg-blue-600 text-white shadow-xs`:`text-slate-300 hover:bg-slate-700 hover:text-white`}`,children:[(0,F.jsx)(te,{className:`h-3 w-3`}),(0,F.jsx)(`span`,{children:`2페이지 기본`})]}),(0,F.jsxs)(`button`,{type:`button`,id:`btn-print-layout-separate`,onClick:()=>r(`separate`),title:`선택한 항목마다 A4 새 장에서 시작`,className:`inline-flex items-center gap-1 rounded px-2 py-1 font-semibold whitespace-nowrap shrink-0 transition cursor-pointer ${U===`separate`?`bg-blue-600 text-white shadow-xs`:`text-slate-300 hover:bg-slate-700 hover:text-white`}`,children:[(0,F.jsx)(p,{className:`h-3 w-3`}),(0,F.jsx)(`span`,{children:`항목별`})]}),(0,F.jsxs)(`button`,{type:`button`,id:`btn-print-layout-combined`,onClick:()=>r(`combined`),title:`선택한 항목을 한 흐름으로 이어서 출력`,className:`inline-flex items-center gap-1 rounded px-2 py-1 font-semibold whitespace-nowrap shrink-0 transition cursor-pointer ${U===`combined`?`bg-blue-600 text-white shadow-xs`:`text-slate-300 hover:bg-slate-700 hover:text-white`}`,children:[(0,F.jsx)(S,{className:`h-3 w-3`}),(0,F.jsx)(`span`,{children:`이어서`})]})]}),i&&(0,F.jsxs)(`div`,{className:`flex items-center gap-0.5 rounded-lg bg-slate-800 p-0.5 text-[11px]`,children:[(0,F.jsxs)(`button`,{type:`button`,id:`btn-print-fit-auto`,onClick:()=>i(`auto`),title:`A4 용지 높이를 넘기면 행 단위로 다음 페이지에 자동 분할합니다 (표 헤더 반복)`,className:`inline-flex items-center gap-1 rounded px-2 py-1 font-semibold whitespace-nowrap shrink-0 transition cursor-pointer ${W===`auto`?`bg-slate-700 text-white shadow-xs`:`text-slate-300 hover:bg-slate-700/60 hover:text-white`}`,children:[(0,F.jsx)(m,{className:`h-3 w-3`}),(0,F.jsx)(`span`,{children:`자동 분할`})]}),(0,F.jsxs)(`button`,{type:`button`,id:`btn-print-fit-one`,onClick:()=>i(`fit-one`),title:U===`combined`?`선택한 전체 내용을 A4 1장에 맞춰 비율 축소합니다`:U===`two-page`?`1장(정산서)과 2장(매출+목표)이 넘칠 때 각각 A4 1장씩 총 2장으로 비율 축소합니다`:`각 항목을 A4 1장 안에 맞춰 비율 축소합니다`,className:`inline-flex items-center gap-1 rounded px-2 py-1 font-semibold whitespace-nowrap shrink-0 transition cursor-pointer ${W===`fit-one`?`bg-blue-600 text-white shadow-xs`:`text-slate-300 hover:bg-slate-700/60 hover:text-white`}`,children:[(0,F.jsx)(f,{className:`h-3 w-3`}),(0,F.jsx)(`span`,{children:`한 장 맞추기`})]})]}),(0,F.jsxs)(`div`,{className:`flex items-center gap-0.5 rounded-lg bg-slate-800 p-0.5`,children:[(0,F.jsx)(`button`,{type:`button`,onClick:X,title:`축소`,className:`rounded p-1.5 text-slate-300 transition hover:bg-slate-700 hover:text-white cursor-pointer`,children:(0,F.jsx)(v,{className:`h-4 w-4`})}),(0,F.jsxs)(`span`,{className:`min-w-[42px] text-center font-mono tabular-nums text-[11px] text-slate-300`,children:[Math.round(q*100),`%`]}),(0,F.jsx)(`button`,{type:`button`,onClick:Y,title:`확대`,className:`rounded p-1.5 text-slate-300 transition hover:bg-slate-700 hover:text-white cursor-pointer`,children:(0,F.jsx)(g,{className:`h-4 w-4`})}),(0,F.jsx)(`button`,{type:`button`,onClick:()=>T(`fit`),title:`화면 폭에 맞추기`,className:`rounded p-1.5 transition hover:bg-slate-700 hover:text-white cursor-pointer ${w===`fit`?`bg-slate-700 text-white`:`text-slate-300`}`,children:(0,F.jsx)(re,{className:`h-4 w-4`})})]}),(0,F.jsxs)(`button`,{type:`button`,onClick:o,className:`inline-flex items-center gap-1 rounded-lg border border-slate-600 px-2.5 py-1.5 text-xs font-semibold text-slate-200 whitespace-nowrap shrink-0 transition hover:bg-slate-700 cursor-pointer`,children:[(0,F.jsx)(ne,{className:`h-3.5 w-3.5`}),(0,F.jsx)(`span`,{children:`항목 선택`})]}),(0,F.jsxs)(`button`,{type:`button`,onClick:a,className:`inline-flex items-center gap-1 rounded-lg border border-slate-600 px-2.5 py-1.5 text-xs font-semibold text-slate-200 whitespace-nowrap shrink-0 transition hover:bg-slate-700 cursor-pointer`,children:[(0,F.jsx)(ee,{className:`h-3.5 w-3.5`}),(0,F.jsx)(`span`,{children:`닫기`})]}),(0,F.jsxs)(`button`,{type:`button`,onClick:J,disabled:H===0||R,className:`inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-1.5 text-xs font-bold text-white whitespace-nowrap shrink-0 shadow-sm transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer`,children:[(0,F.jsx)(b,{className:`h-3.5 w-3.5`}),(0,F.jsx)(`span`,{children:R?`인쇄 대화상자 여는 중…`:`인쇄하기`})]})]})]}),W===`fit-one`&&B.hasTightScale?(0,F.jsxs)(`div`,{className:`payroll-print-toolbar flex flex-wrap items-center justify-center gap-2 border-b border-amber-500/30 bg-amber-950/70 px-4 py-1.5 text-[11px] text-amber-200`,children:[(0,F.jsx)(_,{className:`h-3.5 w-3.5 text-amber-400 shrink-0`}),(0,F.jsxs)(`span`,{children:[`내용이 많아 `,(0,F.jsxs)(`strong`,{className:`font-mono text-white`,children:[Q,`%`]}),`로 축소되었습니다. 글자가 작아 보이면 자동 분할로 출력하는 것을 권장합니다.`]}),i&&(0,F.jsx)(`button`,{type:`button`,onClick:()=>i(`auto`),className:`rounded bg-amber-500/20 border border-amber-400/40 px-2 py-0.5 text-[10.5px] font-bold text-amber-100 hover:bg-amber-500/30 transition cursor-pointer whitespace-nowrap`,children:`자동 분할로 전환`})]}):(0,F.jsxs)(`div`,{className:`payroll-print-toolbar flex items-center justify-center gap-1.5 border-b border-slate-700/60 bg-slate-800 px-4 py-1.5 text-[11px] text-slate-300`,children:[(0,F.jsx)(d,{className:`h-3.5 w-3.5 text-slate-400 shrink-0`}),(0,F.jsxs)(`span`,{children:[`실제 A4 `,c?`가로 용지(297×210mm)`:`세로 용지(210×297mm)`,` 1:1 규격으로 미리보기한 그대로 출력됩니다. 인쇄 대화상자에서`,(0,F.jsx)(`span`,{className:`font-semibold text-white`,children:` ‘PDF로 저장’`}),`으로 저장할 수 있습니다.`]})]}),(0,F.jsxs)(`div`,{ref:u,className:`payroll-print-stage flex-1 overflow-auto px-6 py-6`,children:[(0,F.jsx)(`div`,{className:`payroll-print-zoom-frame mx-auto`,style:{width:`${Math.ceil(O.width*q)}px`,height:O.height>0?`${Math.ceil(O.height*q)}px`:void 0},children:(0,F.jsx)(`div`,{ref:C,className:`payroll-print-scaler w-fit`,style:{transform:`scale(${q})`,transformOrigin:`top left`},children:(0,F.jsx)(M,{data:e,options:t,onLayoutChange:K})})}),H===0&&(0,F.jsxs)(`div`,{className:`payroll-print-stage-empty mt-6 flex flex-col items-center gap-2 text-slate-300`,children:[(0,F.jsx)(h,{className:`h-8 w-8 text-slate-500`}),(0,F.jsx)(`p`,{className:`text-sm`,children:`출력할 항목이 없습니다. [항목 선택]에서 항목을 선택해 주세요.`})]})]})]}),document.body)},R=e=>String(e??``).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#39;`),z=e=>`₩${Math.round(Number(e)||0).toLocaleString(`ko-KR`)}`,B=e=>{let[t,n]=String(e||``).split(`-`);return!t||!n?e||`-`:`${t}년 ${Number(n)}월`},V={freelancer_3_3:`프리랜서 3.3% (사업소득세)`,insurance_4_major:`4대보험 적용`,none:`세금 미적용`},H={draft:`작성중 (임시)`,confirmed:`최종 확정`,paid:`지급 완료`},U={commission:`비율 정산제`,percentage_share:`비율 정산제`,tiered:`누진 구간제`,base:`기준매출 초과제`,perclass:`건당 고정 정산`,fixed_rate:`건당 고정 정산`};function W(e,t=`피트니스 스튜디오`){return`[${t}] ${B(e.period)} 급여명세서 - ${e.staffName||`강사`}`}function G(e){let t=n(e),i=t.settlementMethod||`commission`,o=U[i]||`비율 정산제`,s=t.totalClassSalesRevenue??(t.items||[]).reduce((e,t)=>e+(Number(t.amount)||0),0),c=i===`tiered`?r(s,t.tiers,t.tierMode||`bracket`).rate:0,l=``;i===`commission`||i===`percentage_share`?l=`${t.sessionCommissionRate??0}%`:i===`perclass`||i===`fixed_rate`?l=`회당 ${z(t.perClassPayout??t.defaultSessionRate)}`:i===`tiered`?l=t.tiers&&t.tiers.length>0?`실효 ${c}%`:t.tierMode===`progressive`?`구간별 누진`:`최종 구간 적용`:i===`base`&&(l=`기준 ${z(t.baseThreshold??0)} 초과분 ${t.sessionCommissionRate??0}%`);let u=a(t.items||[],{settlementMethod:i,sessionCommissionRate:t.sessionCommissionRate,tierRate:c,perClassPayout:t.perClassPayout,totalSessionEarnings:t.totalSessionEarnings||0}),d=(t.items||[]).map((e,t)=>({...e,instructorPayout:u[t]===null?void 0:u[t]}));return{period:t.period,sheetNumber:t.id,staffName:t.staffName,staffRole:t.staffRole,employmentType:t.employmentType,taxType:t.taxType,settlementMethod:i,settlementMethodLabel:o,settlementRateLabel:l,baseSalary:t.baseSalary||0,defaultSessionRate:t.defaultSessionRate||0,totalSessions:t.totalSessionsCount||0,totalClassSalesRevenue:s,totalSessionEarnings:t.totalSessionEarnings||0,salesIncentiveRate:t.salesIncentiveRate||0,totalSalesRevenue:t.totalSalesRevenue||0,salesIncentiveAmount:t.salesIncentiveAmount||0,extraBonus:t.extraBonus||0,extraBonusReason:t.extraBonusReason,grossSalary:t.grossSalary||0,taxAmount:t.taxAmount||0,insuranceBreakdown:t.insuranceBreakdown||{insuranceBaseAmount:0,nationalPension:0,healthInsurance:0,longTermCare:0,employmentInsurance:0,totalInsurance:0},customDeductions:t.customDeductions||[],extraDeduction:t.extraDeduction||0,extraDeductionReason:t.extraDeductionReason,totalDeductions:t.totalDeductions||0,netSalary:t.netSalary||0,status:t.status||`draft`,memo:t.memo,items:d,payments:[],goldenMembers:[]}}function K(e,n){let r=(n?.studioName||`피트니스 스튜디오`).trim(),a=(n?.customMessage||``).trim(),o=B(e.period),s=new Date,c=`${s.getFullYear()}.${String(s.getMonth()+1).padStart(2,`0`)}.${String(s.getDate()).padStart(2,`0`)}`,l=i(e.settlementMethod),u=e.items||[],d=u.length===0?`<tr><td colspan="${l?6:5}" style="padding:18px 12px;text-align:center;color:#94a3b8;font-size:12px;">등록된 수업 정산 내역이 없습니다.</td></tr>`:u.map((e,n)=>{let r=[];e.fifoLotCount&&e.fifoLotCount>1&&r.push(`FIFO ${e.fifoLotIndex}/${e.fifoLotCount}`);let i=t(e.fifoContractDate);i&&r.push(`${i} 결제`);let a=r.length>0?`<div style="font-size:11px;color:#64748b;margin-top:2px;">${R(r.join(` · `))}</div>`:``,o=n%2==1?`#f8fafc`:`#ffffff`,s=l?`<td style="padding:9px 10px;border-bottom:1px solid #e2e8f0;text-align:right;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-weight:700;color:#1d4ed8;white-space:nowrap;">${R(z(e.instructorPayout??e.amount))}</td>`:``;return`<tr style="background:${o};">
              <td style="padding:9px 8px;border-bottom:1px solid #e2e8f0;text-align:center;color:#94a3b8;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;">${n+1}</td>
              <td style="padding:9px 10px;border-bottom:1px solid #e2e8f0;color:#0f172a;font-weight:600;">
                ${R(e.memberName)}${a}
              </td>
              <td style="padding:9px 10px;border-bottom:1px solid #e2e8f0;text-align:right;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;color:#334155;white-space:nowrap;">${R(z(e.unitPrice))}</td>
              <td style="padding:9px 10px;border-bottom:1px solid #e2e8f0;text-align:center;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-weight:700;color:#0f172a;white-space:nowrap;">${R(`${e.completedSessions||0}회`)}</td>
              <td style="padding:9px 10px;border-bottom:1px solid #e2e8f0;text-align:right;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;color:#0f172a;white-space:nowrap;">${R(z(e.amount))}</td>
              ${s}
            </tr>`}).join(``),f=a?`<div style="margin:0 0 20px 0;padding:14px 16px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;color:#334155;font-size:13px;line-height:1.65;">
        ${R(a).replace(/\r?\n/g,`<br />`)}
      </div>`:``,p=[{label:`기본급`,amount:e.baseSalary||0},{label:`수업료 수당`,detail:`${e.totalSessions||0}회 · ${e.settlementMethodLabel}${e.settlementRateLabel?` (${e.settlementRateLabel})`:``}`,amount:e.totalSessionEarnings||0}];(e.salesIncentiveAmount>0||e.salesIncentiveRate>0)&&p.push({label:`매출 인센티브`,detail:`매출 ${z(e.totalSalesRevenue)} × ${e.salesIncentiveRate}%`,amount:e.salesIncentiveAmount||0}),e.extraBonus>0&&p.push({label:`추가 수당 / 보너스`,detail:e.extraBonusReason||void 0,amount:e.extraBonus});let m=[];e.taxType===`insurance_4_major`&&e.insuranceBreakdown?.totalInsurance>0?m.push({label:`국민연금`,amount:e.insuranceBreakdown.nationalPension||0},{label:`건강보험`,amount:e.insuranceBreakdown.healthInsurance||0},{label:`노인장기요양보험`,amount:e.insuranceBreakdown.longTermCare||0},{label:`고용보험`,amount:e.insuranceBreakdown.employmentInsurance||0}):e.taxAmount>0&&m.push({label:e.taxType===`freelancer_3_3`?`사업소득세 (3.3%)`:`세금 공제`,amount:e.taxAmount});for(let t of e.customDeductions||[])(Number(t.amount)||0)>0&&m.push({label:t.name?.trim()||`기타 공제`,amount:Number(t.amount)||0});e.extraDeduction>0&&m.push({label:`추가 공제`,detail:e.extraDeductionReason||void 0,amount:e.extraDeduction}),m.length===0&&m.push({label:`공제 항목 없음`,amount:0});let h=(e,t=!1)=>e.map(e=>`<tr>
          <td style="padding:7px 0;border-bottom:1px solid #f1f5f9;font-size:12.5px;color:#334155;">
            ${R(e.label)}${e.detail?`<div style="font-size:11px;color:#64748b;margin-top:1px;">${R(e.detail)}</div>`:``}
          </td>
          <td style="padding:7px 0;border-bottom:1px solid #f1f5f9;text-align:right;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12.5px;font-weight:600;color:${t&&e.amount>0?`#dc2626`:`#0f172a`};white-space:nowrap;">
            ${t&&e.amount>0?`-`:``}${R(z(e.amount))}
          </td>
        </tr>`).join(``),g=e.memo?.trim()?`<div style="margin-top:18px;padding:12px 14px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;font-size:12px;color:#475569;line-height:1.6;">
        <div style="font-weight:700;color:#0f172a;margin-bottom:4px;">전표 메모</div>
        ${R(e.memo.trim()).replace(/\r?\n/g,`<br />`)}
      </div>`:``;return`<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${R(o)} 급여명세서 - ${R(e.staffName)}</title>
</head>
<body style="margin:0;padding:0;background-color:#f1f5f9;font-family:-apple-system,BlinkMacSystemFont,'Apple SD Gothic Neo','Malgun Gothic','Segoe UI',Roboto,sans-serif;color:#0f172a;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#f1f5f9;padding:24px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:680px;background-color:#ffffff;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;">
          <!-- Header -->
          <tr>
            <td style="padding:24px 28px 18px 28px;border-bottom:2px solid #0f172a;background-color:#ffffff;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td style="vertical-align:top;">
                    <div style="font-size:11px;font-weight:700;letter-spacing:0.12em;color:#2563eb;text-transform:uppercase;margin-bottom:6px;">
                      ${R(r)}
                    </div>
                    <div style="font-size:22px;font-weight:800;color:#0f172a;letter-spacing:-0.02em;line-height:1.25;">
                      ${R(o)} 급여명세서
                    </div>
                    <div style="margin-top:8px;font-size:13px;color:#475569;">
                      <strong style="color:#0f172a;">${R(e.staffName)}</strong>
                      <span style="color:#cbd5e1;margin:0 6px;">|</span>
                      ${R(e.staffRole)}
                      <span style="color:#cbd5e1;margin:0 6px;">|</span>
                      ${R(e.employmentType)}
                    </div>
                  </td>
                  <td style="vertical-align:top;text-align:right;font-size:11.5px;color:#64748b;line-height:1.6;">
                    <div>발행일 <strong style="color:#0f172a;">${R(c)}</strong></div>
                    <div style="font-family:ui-monospace,SFMono-Regular,Menlo,monospace;color:#475569;">${R(e.sheetNumber)}</div>
                    <div style="margin-top:4px;font-weight:700;color:#0f172a;">${R(H[e.status]||e.status)}</div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Main Body -->
          <tr>
            <td style="padding:24px 28px;">
              ${f}

              <!-- Net Salary Highlight Banner -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:#0f172a;border-radius:10px;margin-bottom:20px;">
                <tr>
                  <td style="padding:18px 20px;">
                    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                      <tr>
                        <td style="vertical-align:middle;">
                          <div style="font-size:11px;font-weight:600;color:#94a3b8;letter-spacing:0.04em;">
                            최종 실지급액 (세후)
                          </div>
                          <div style="font-size:26px;font-weight:800;color:#ffffff;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;margin-top:4px;letter-spacing:-0.02em;">
                            ${R(z(e.netSalary))}
                          </div>
                        </td>
                        <td style="vertical-align:middle;text-align:right;font-size:12px;color:#cbd5e1;line-height:1.7;">
                          <div>세전 총지급 <strong style="color:#ffffff;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;">${R(z(e.grossSalary))}</strong></div>
                          <div>총 공제액 <strong style="color:#fca5a5;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;">-${R(z(e.totalDeductions))}</strong></div>
                          <div>정산 수업 <strong style="color:#93c5fd;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;">${R(`${e.totalSessions||0}회`)}</strong></div>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>

              <!-- Pay & Deduction Breakdown -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin-bottom:22px;">
                <tr>
                  <td width="48%" style="vertical-align:top;padding:14px 16px;border:1px solid #e2e8f0;border-radius:8px;">
                    <div style="font-size:12px;font-weight:800;color:#0f172a;padding-bottom:8px;border-bottom:1.5px solid #0f172a;margin-bottom:6px;">
                      지급 내역
                    </div>
                    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                      ${h(p,!1)}
                      <tr>
                        <td style="padding:10px 0 2px 0;font-size:12.5px;font-weight:800;color:#0f172a;">지급 합계</td>
                        <td style="padding:10px 0 2px 0;text-align:right;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:13px;font-weight:800;color:#0f172a;">
                          ${R(z(e.grossSalary))}
                        </td>
                      </tr>
                    </table>
                  </td>
                  <td width="4%">&nbsp;</td>
                  <td width="48%" style="vertical-align:top;padding:14px 16px;border:1px solid #e2e8f0;border-radius:8px;">
                    <div style="font-size:12px;font-weight:800;color:#0f172a;padding-bottom:8px;border-bottom:1.5px solid #0f172a;margin-bottom:6px;">
                      공제 내역 <span style="font-weight:500;color:#64748b;font-size:11px;">(${R(V[e.taxType]||e.taxType)})</span>
                    </div>
                    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                      ${h(m,!0)}
                      <tr>
                        <td style="padding:10px 0 2px 0;font-size:12.5px;font-weight:800;color:#dc2626;">공제 합계</td>
                        <td style="padding:10px 0 2px 0;text-align:right;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:13px;font-weight:800;color:#dc2626;">
                          -${R(z(e.totalDeductions))}
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>

              <!-- Member Session Detail Table -->
              <div style="font-size:13px;font-weight:800;color:#0f172a;margin-bottom:8px;">
                회원별 수업 정산 내역
                <span style="font-weight:500;color:#64748b;font-size:11.5px;margin-left:6px;">
                  (${u.length}건 · 총 ${e.totalSessions||0}회 · 수업료 합계 ${R(z(e.totalClassSalesRevenue))})
                </span>
              </div>

              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border:1px solid #e2e8f0;border-radius:8px;border-collapse:separate;overflow:hidden;font-size:12px;">
                <thead>
                  <tr style="background:#f8fafc;color:#475569;font-size:11px;font-weight:700;">
                    <th style="padding:9px 8px;border-bottom:1px solid #e2e8f0;text-align:center;width:36px;">No</th>
                    <th style="padding:9px 10px;border-bottom:1px solid #e2e8f0;text-align:left;">회원명</th>
                    <th style="padding:9px 10px;border-bottom:1px solid #e2e8f0;text-align:right;">수업 단가</th>
                    <th style="padding:9px 10px;border-bottom:1px solid #e2e8f0;text-align:center;">횟수</th>
                    <th style="padding:9px 10px;border-bottom:1px solid #e2e8f0;text-align:right;">총 수업료</th>
                    ${l?`<th style="padding:9px 10px;border-bottom:1px solid #e2e8f0;text-align:right;color:#1d4ed8;">강사 수당</th>`:``}
                  </tr>
                </thead>
                <tbody>
                  ${d}
                </tbody>
                <tfoot>
                  <tr style="background:#f1f5f9;font-weight:800;color:#0f172a;">
                    <td colspan="3" style="padding:10px 10px;text-align:right;font-size:12px;">합계</td>
                    <td style="padding:10px 10px;text-align:center;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;">${R(`${e.totalSessions||0}회`)}</td>
                    <td style="padding:10px 10px;text-align:right;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;">${R(z(e.totalClassSalesRevenue))}</td>
                    ${l?`<td style="padding:10px 10px;text-align:right;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;color:#1d4ed8;">${R(z(e.totalSessionEarnings))}</td>`:``}
                  </tr>
                </tfoot>
              </table>

              ${g}
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding:16px 28px;background:#f8fafc;border-top:1px solid #e2e8f0;font-size:11px;color:#64748b;line-height:1.6;">
              본 급여명세서는 ${R(r)} 정산 시스템에서 발송되었습니다.
              정산 내역에 확인이 필요하거나 문의사항이 있으시면 관리자에게 회신해 주세요.
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`}var q=e=>String(e??``).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#39;`);function J(e){let[t,n]=String(e||``).split(`-`);return!t||!n?e||`-`:`${t}년 ${Number(n)}월`}function Y(e){if(typeof Buffer<`u`)return Buffer.from(e).toString(`base64`);let t=``,n=32768;for(let r=0;r<e.length;r+=n){let i=e.subarray(r,r+n);t+=String.fromCharCode(...i)}return btoa(t)}function X(e){if(typeof Buffer<`u`){let t=Buffer.from(e,`base64`);return new Uint8Array(t.buffer,t.byteOffset,t.byteLength)}let t=atob(e),n=new Uint8Array(t.length);for(let e=0;e<t.length;e++)n[e]=t.charCodeAt(e);return n}function Z(e){let t=String(e??``).replace(/\D/g,``);return t.length<4?null:t.slice(-4)}function Q(e,t){let n=String(t??``).trim();if(n.length>0)return{password:n,source:`override`,badgeLabel:`임시 비밀번호`,hintLabel:`관리자가 별도로 안내한 열람 비밀번호를 입력해 주세요.`};let r=String(e?.paystubPassword??``).trim();if(r.length>0)return{password:r,source:`custom`,badgeLabel:`전용 비밀번호`,hintLabel:`직원 정보에 설정된 전용 급여명세서 비밀번호를 입력해 주세요.`};let i=Z(e?.phone);return i?{password:i,source:`phone_last4`,badgeLabel:`휴대폰 뒤 4자리`,hintLabel:`등록된 본인 휴대폰 번호 뒤 4자리를 입력해 주세요.`}:null}function $(e){return String(e||``).replace(/[\r\n\u0000-\u001f]/g,``).replace(/[\\/:*?"<>|]+/g,`_`).replace(/\s+/g,`_`).replace(/^_+|_+$/g,``).slice(0,120)||`급여명세서_보안.pdf`}function ae(e){let t=(e.studioName||`피트니스 스튜디오`).trim()||`피트니스 스튜디오`,n=J(e.data.period),r=(e.data.staffName||`강사`).trim()||`강사`,i=(e.data.staffRole||``).trim(),a=(e.customMessage||``).trim(),o=Array.isArray(e.attachments)?e.attachments:[],s=new Date,c=`${s.getFullYear()}.${String(s.getMonth()+1).padStart(2,`0`)}.${String(s.getDate()).padStart(2,`0`)}`,l=a?`<div style="margin:0 0 18px 0;padding:14px 16px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;color:#334155;font-size:13px;line-height:1.65;">
        ${q(a).replace(/\r?\n/g,`<br />`)}
      </div>`:``,u=o.map((e,t)=>`<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="${t>0?`margin-top:8px;`:``}background:#f8fafc;border:1px solid #bfdbfe;border-radius:8px;">
        <tr>
          <td style="padding:10px 12px;">
            <div style="font-size:11px;font-weight:700;color:#1d4ed8;margin-bottom:2px;">
              첨부 ${t+1} · ${q(e.label)}
            </div>
            <div style="font-size:13px;font-weight:800;color:#0f172a;word-break:break-all;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;">
              ${q(e.filename)}
            </div>
            ${e.description?`<div style="margin-top:3px;font-size:11.5px;color:#475569;line-height:1.5;">${q(e.description)}</div>`:``}
          </td>
        </tr>
      </table>`).join(``);return`<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${q(n)} 보안 급여명세서 안내 - ${q(r)}</title>
</head>
<body style="margin:0;padding:0;background-color:#f1f5f9;font-family:-apple-system,BlinkMacSystemFont,'Apple SD Gothic Neo','Malgun Gothic','Segoe UI',Roboto,sans-serif;color:#0f172a;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#f1f5f9;padding:24px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:600px;background-color:#ffffff;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;">
          <tr>
            <td style="padding:24px 28px;background:#0f172a;color:#ffffff;">
              <div style="font-size:11px;font-weight:700;letter-spacing:0.1em;color:#93c5fd;margin-bottom:6px;">
                ${q(t)} · 보안 급여명세서
              </div>
              <div style="font-size:21px;font-weight:800;letter-spacing:-0.02em;line-height:1.3;">
                ${q(n)} 급여명세서가 도착했습니다
              </div>
              <div style="margin-top:8px;font-size:12.5px;color:#cbd5e1;">
                수신자 <strong style="color:#ffffff;">${q(r)}</strong>${i?` (${q(i)})`:``} · 발행일 ${q(c)}
              </div>
            </td>
          </tr>

          <tr>
            <td style="padding:24px 28px;">
              ${l}

              <div style="background:#eff6ff;border:1px solid #bfdbfe;border-radius:10px;padding:16px 18px;margin-bottom:18px;">
                <div style="font-size:11px;font-weight:700;color:#1d4ed8;margin-bottom:8px;">
                  보안 첨부파일 ${o.length}개 (PDF · AES-256 암호화)
                </div>
                ${u}
                <div style="margin-top:10px;font-size:12px;color:#1e3a8a;line-height:1.55;">
                  개인 급여 정보 보호를 위해 본 메일 본문에는 금액이 표시되지 않으며, 첨부된 PDF 파일에 암호화되어 있습니다.
                </div>
              </div>

              <div style="padding:14px 16px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;margin-bottom:18px;">
                <div style="font-size:12.5px;font-weight:800;color:#0f172a;margin-bottom:6px;">
                  열람 비밀번호 안내 (첨부 PDF 공통)
                </div>
                <div style="font-size:12.5px;color:#334155;line-height:1.6;">
                  ${q(e.passwordHint)}
                </div>
              </div>

              <div style="font-size:12.5px;font-weight:800;color:#0f172a;margin-bottom:8px;">
                PDF 확인 방법
              </div>
              <ol style="margin:0;padding-left:18px;font-size:12.5px;color:#475569;line-height:1.75;">
                <li>이 메일에 첨부된 <strong style="color:#0f172a;">PDF 파일 ${o.length}개</strong>를 저장합니다.</li>
                <li>iPhone은 <strong style="color:#0f172a;">파일</strong> 앱, PC는 PDF 뷰어에서 파일을 엽니다.</li>
                <li>비밀번호를 입력하면 바로 열리며, 두 PDF 모두 <strong style="color:#0f172a;">같은 비밀번호</strong>로 열립니다.</li>
              </ol>
            </td>
          </tr>

          <tr>
            <td style="padding:14px 28px;background:#f8fafc;border-top:1px solid #e2e8f0;font-size:11px;color:#64748b;line-height:1.6;">
              본 메일은 ${q(t)} 정산 시스템에서 암호화 발송되었습니다.
              비밀번호 확인이나 정산 내역 문의가 필요하시면 관리자에게 회신해 주세요.
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`}function oe(e){let t=(e.studioName||`피트니스 스튜디오`).trim()||`피트니스 스튜디오`,n=J(e.data.period),r=(e.customMessage||``).trim(),i=Array.isArray(e.attachments)?e.attachments:[],a=[];return r&&a.push(r,``),a.push(`[${t}] ${n} 보안 급여명세서 안내`,`수신자: ${e.data.staffName||`강사`}`,`첨부파일 (PDF ${i.length}개 · AES-256 암호화):`,...i.map(e=>` - ${e.filename} (${e.label})`),``,`[열람 비밀번호 안내 — 첨부 PDF 공통]`,e.passwordHint,``,`[확인 방법]`,`1. 첨부된 PDF 파일 ${i.length}개를 저장해 주세요.`,`2. iPhone은 '파일' 앱, PC는 PDF 뷰어로 파일을 여세요.`,`3. 비밀번호를 입력하면 바로 확인할 수 있습니다. (두 PDF 모두 같은 비밀번호)`),a.join(`
`)}var se=({onRequestUnlock:e,onOpenSettings:t,className:n=``})=>{let r=D({tickSecond:!0});return r.configured?r.locked?(0,F.jsxs)(`span`,{className:`inline-flex items-center gap-1 ${n}`,children:[(0,F.jsxs)(`span`,{className:`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-bold text-amber-800 bg-amber-50 border border-amber-200`,children:[(0,F.jsx)(u,{className:`w-3.5 h-3.5`}),(0,F.jsx)(`span`,{children:w}),(0,F.jsx)(`span`,{className:`font-mono text-[10px] text-amber-700/80`,children:`금액 가림`})]}),e&&(0,F.jsx)(`button`,{type:`button`,id:`btn-payroll-privacy-unlock`,onClick:e,className:`px-2 py-1 rounded-lg text-[11px] font-bold text-white bg-slate-900 hover:bg-slate-800 transition`,children:`잠금 해제`})]}):(0,F.jsxs)(`span`,{className:`inline-flex items-center gap-1 ${n}`,children:[(0,F.jsxs)(`span`,{className:`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-200`,children:[(0,F.jsx)(C,{className:`w-3.5 h-3.5`}),(0,F.jsx)(`span`,{children:`열람 중`}),r.settings.autoLockMinutes>0&&r.remainingMs>0&&(0,F.jsxs)(`span`,{className:`font-mono text-[10px] text-emerald-700/80`,children:[E(r.remainingMs),` 후 재잠금`]})]}),(0,F.jsx)(`button`,{type:`button`,id:`btn-payroll-privacy-lock-now`,onClick:()=>r.lockNow(`manual`),className:`px-2 py-1 rounded-lg text-[11px] font-bold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 transition`,title:`지금 바로 급여 금액을 다시 가립니다`,children:`지금 잠금`})]}):t?(0,F.jsxs)(`button`,{type:`button`,id:`btn-payroll-privacy-setup`,onClick:t,title:`급여·수당 금액을 다른 직원에게 가리는 관리자 PIN 을 설정합니다`,className:`inline-flex items-center gap-1.5 px-2 py-1 rounded-lg text-[11px] font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 border border-slate-200 transition ${n}`,children:[(0,F.jsx)(l,{className:`w-3.5 h-3.5 text-slate-500`}),(0,F.jsxs)(`span`,{children:[T,` 설정`]})]}):null},ce=({children:e,onUnlocked:t,title:n,description:r,className:i=``,minHeightClassName:a=`min-h-[320px]`})=>{let{locked:o}=D();return(0,F.jsxs)(`div`,{className:`relative ${i}`,children:[(0,F.jsx)(`div`,{"aria-hidden":o,className:o?`pointer-events-none select-none blur-[6px] opacity-40 transition`:`transition`,children:e}),o&&(0,F.jsx)(`div`,{className:`absolute inset-0 z-30 flex items-start justify-center overflow-hidden rounded-xl bg-slate-100/60 backdrop-blur-[2px] p-3 ${a}`,onMouseDown:e=>e.stopPropagation(),children:(0,F.jsx)(`div`,{className:`sticky top-2 w-full`,children:(0,F.jsx)(O,{title:n,description:r,onUnlocked:t})})})]})};export{oe as a,Q as c,K as d,G as f,ae as i,$ as l,se as n,Y as o,L as p,X as r,Z as s,ce as t,W as u};