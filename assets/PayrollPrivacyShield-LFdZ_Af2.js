import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{P as t,l as n,n as r,r as i,t as a}from"./src-DHz4_CFj.js";import{i as o,r as s,t as c}from"./vendor-react-C1iE8mnY.js";import{C as l,Cn as u,Ct as d,I as f,Mt as p,Pt as m,St as h,Xt as g,a as ee,at as _,et as te,i as v,s as y,tt as b,vr as x,vt as ne,xn as re,y as ie,z as S}from"./vendor-ui-CLhiaYka.js";import{a as C,i as w,p as T}from"./payrollPrivacy-helCpuUS.js";import{Ct as E,Tt as D}from"./main-CTvZhG73.js";import{a as O,i as k,n as A,r as j,t as M}from"./PayrollPrintDocument-HVtAn4sP.js";var N=e(o(),1),ae=e(s(),1),P=c(),oe=e=>{let[t,n]=(e||``).split(`-`);return!t||!n?e||``:`${t}년 ${Number(n)}월`},F=({data:e,options:t,onChangeOrientation:n,onChangePageBreakMode:r,onChangeFitMode:i,onClose:a,onBack:o})=>{let s=t.orientation||`landscape`,c=s===`landscape`,d=c?k:O,h=(0,N.useRef)(null),S=(0,N.useRef)(null),[C,w]=(0,N.useState)(`fit`),[T,E]=(0,N.useState)(1),[D,F]=(0,N.useState)({width:d,height:0}),[I,L]=(0,N.useState)(!1),[R,z]=(0,N.useState)({pageCount:A(t),minScale:1,hasTightScale:!1}),B=j(t),V=t.pageBreakMode||`two-page`,H=t.fitMode||`auto`,U=B===0?0:Math.max(1,R.pageCount),W=(0,N.useCallback)(e=>{z(t=>t.pageCount===e.pageCount&&t.minScale===e.minScale&&t.hasTightScale===e.hasTightScale?t:e)},[]);(0,N.useEffect)(()=>{let e=`payroll-print-page-orientation`,t=document.getElementById(e);return t||(t=document.createElement(`style`),t.id=e,document.head.appendChild(t)),t.textContent=`@media print { @page { size: A4 ${s}; margin: 0; } }`,()=>{t?.remove()}},[s]),(0,N.useEffect)(()=>{let e=()=>{let e=h.current;if(!e)return;let t=e.clientWidth-64,n=Math.min(1.15,Math.max(.3,t/d));E(n)};return e(),window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[d]),(0,N.useEffect)(()=>{let e=S.current;if(!e)return;let t=()=>{let t=e.offsetWidth||d,n=e.offsetHeight||0;F(e=>e.width===t&&e.height===n?e:{width:t,height:n})};if(t(),typeof ResizeObserver<`u`){let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()}},[d,R,t,e]),(0,N.useEffect)(()=>{let e=document.body.style.overflow;return document.body.style.overflow=`hidden`,()=>{document.body.style.overflow=e,document.body.classList.remove(`payroll-printing`),document.body.classList.remove(`payroll-printing-landscape`)}},[]);let G=C===`fit`?T:C,K=(0,N.useCallback)(()=>{if(B===0||I)return;L(!0);let e=document.body;e.classList.add(`payroll-printing`),c?e.classList.add(`payroll-printing-landscape`):e.classList.remove(`payroll-printing-landscape`);let t=!1,n=()=>{t||(t=!0,e.classList.remove(`payroll-printing`),e.classList.remove(`payroll-printing-landscape`),L(!1),window.removeEventListener(`afterprint`,n))};window.addEventListener(`afterprint`,n),setTimeout(()=>{try{window.print()}finally{setTimeout(n,6e3)}},80)},[c,I,B]);(0,N.useEffect)(()=>{let e=e=>{e.key===`Escape`?a():(e.ctrlKey||e.metaKey)&&(e.key===`p`||e.key===`P`)&&(e.preventDefault(),K())};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[a,K]);let q=()=>w(Math.min(1.5,Number((G+.1).toFixed(2)))),J=()=>w(Math.max(.3,Number((G-.1).toFixed(2)))),Y=(0,N.useMemo)(()=>[t.sheet&&`정산서`,t.sales&&`매출 대조`,t.forecast&&`다음 달 목표`].filter(Boolean).join(` · `),[t.forecast,t.sales,t.sheet]),X=Math.round(R.minScale*100),Z=H===`fit-one`&&R.minScale<.999;return typeof document>`u`?null:(0,ae.createPortal)((0,P.jsxs)(`div`,{className:`payroll-print-portal fixed inset-0 z-[200] flex flex-col bg-slate-800/95 backdrop-blur-sm`,children:[(0,P.jsxs)(`div`,{className:`payroll-print-toolbar flex flex-wrap items-center justify-between gap-2 border-b border-slate-700 bg-slate-900 px-4 py-2.5 text-white shadow-lg`,children:[(0,P.jsxs)(`div`,{className:`flex items-center gap-2.5 min-w-0`,children:[(0,P.jsx)(`div`,{className:`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-600`,children:(0,P.jsx)(_,{className:`h-4 w-4`})}),(0,P.jsxs)(`div`,{className:`min-w-0`,children:[(0,P.jsxs)(`div`,{className:`flex items-center gap-2 text-sm font-bold leading-tight whitespace-nowrap`,children:[(0,P.jsx)(`span`,{children:`급여 정산서 미리보기`}),(0,P.jsx)(`span`,{className:`text-slate-600 font-normal`,"aria-hidden":`true`,children:`·`}),(0,P.jsxs)(`span`,{className:`font-mono tabular-nums text-xs font-semibold text-blue-300`,children:[`A4 `,c?`가로`:`세로`,` `,U,`장`]}),Z&&(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(`span`,{className:`text-slate-600 font-normal`,"aria-hidden":`true`,children:`·`}),(0,P.jsxs)(`span`,{className:`font-mono tabular-nums text-xs font-semibold ${R.hasTightScale?`text-amber-300`:`text-emerald-300`}`,children:[X,`% 축소`]})]})]}),(0,P.jsxs)(`div`,{className:`text-[11px] text-slate-400 truncate`,children:[oe(e.period),` · `,e.staffName||`강사`,` · `,Y||`선택 항목 없음`]})]})]}),(0,P.jsxs)(`div`,{className:`flex flex-wrap items-center gap-1.5`,children:[n&&(0,P.jsxs)(`div`,{className:`flex items-center gap-0.5 rounded-lg bg-slate-800 p-0.5 text-[11px]`,children:[(0,P.jsxs)(`button`,{type:`button`,id:`btn-print-orientation-landscape`,onClick:()=>n(`landscape`),title:`가로 A4 (297×210mm) — 수업 내역 2단 · 매출/목표 좌우 2분할`,className:`inline-flex items-center gap-1 rounded px-2 py-1 font-semibold whitespace-nowrap shrink-0 transition cursor-pointer ${c?`bg-blue-600 text-white shadow-xs`:`text-slate-300 hover:bg-slate-700 hover:text-white`}`,children:[(0,P.jsx)(b,{className:`h-3 w-3`}),(0,P.jsx)(`span`,{children:`가로`})]}),(0,P.jsxs)(`button`,{type:`button`,id:`btn-print-orientation-portrait`,onClick:()=>n(`portrait`),title:`세로 A4 (210×297mm) — 기존 세로 1단 (강사 수당·비고 포함)`,className:`inline-flex items-center gap-1 rounded px-2 py-1 font-semibold whitespace-nowrap shrink-0 transition cursor-pointer ${c?`text-slate-300 hover:bg-slate-700 hover:text-white`:`bg-blue-600 text-white shadow-xs`}`,children:[(0,P.jsx)(te,{className:`h-3 w-3`}),(0,P.jsx)(`span`,{children:`세로`})]})]}),B>1&&r&&(0,P.jsxs)(`div`,{className:`flex items-center gap-0.5 rounded-lg bg-slate-800 p-0.5 text-[11px]`,children:[(0,P.jsxs)(`button`,{type:`button`,id:`btn-print-layout-two-page`,onClick:()=>r(`two-page`),title:`1장 정산서 · 2장 매출 대조 + 다음 달 목표 통합 (2페이지 기본)`,className:`inline-flex items-center gap-1 rounded px-2 py-1 font-semibold whitespace-nowrap shrink-0 transition cursor-pointer ${V===`two-page`?`bg-blue-600 text-white shadow-xs`:`text-slate-300 hover:bg-slate-700 hover:text-white`}`,children:[(0,P.jsx)(u,{className:`h-3 w-3`}),(0,P.jsx)(`span`,{children:`2페이지 기본`})]}),(0,P.jsxs)(`button`,{type:`button`,id:`btn-print-layout-separate`,onClick:()=>r(`separate`),title:`선택한 항목마다 A4 새 장에서 시작`,className:`inline-flex items-center gap-1 rounded px-2 py-1 font-semibold whitespace-nowrap shrink-0 transition cursor-pointer ${V===`separate`?`bg-blue-600 text-white shadow-xs`:`text-slate-300 hover:bg-slate-700 hover:text-white`}`,children:[(0,P.jsx)(p,{className:`h-3 w-3`}),(0,P.jsx)(`span`,{children:`항목별`})]}),(0,P.jsxs)(`button`,{type:`button`,id:`btn-print-layout-combined`,onClick:()=>r(`combined`),title:`선택한 항목을 한 흐름으로 이어서 출력`,className:`inline-flex items-center gap-1 rounded px-2 py-1 font-semibold whitespace-nowrap shrink-0 transition cursor-pointer ${V===`combined`?`bg-blue-600 text-white shadow-xs`:`text-slate-300 hover:bg-slate-700 hover:text-white`}`,children:[(0,P.jsx)(l,{className:`h-3 w-3`}),(0,P.jsx)(`span`,{children:`이어서`})]})]}),i&&(0,P.jsxs)(`div`,{className:`flex items-center gap-0.5 rounded-lg bg-slate-800 p-0.5 text-[11px]`,children:[(0,P.jsxs)(`button`,{type:`button`,id:`btn-print-fit-auto`,onClick:()=>i(`auto`),title:`A4 용지 높이를 넘기면 행 단위로 다음 페이지에 자동 분할합니다 (표 헤더 반복)`,className:`inline-flex items-center gap-1 rounded px-2 py-1 font-semibold whitespace-nowrap shrink-0 transition cursor-pointer ${H===`auto`?`bg-slate-700 text-white shadow-xs`:`text-slate-300 hover:bg-slate-700/60 hover:text-white`}`,children:[(0,P.jsx)(re,{className:`h-3 w-3`}),(0,P.jsx)(`span`,{children:`자동 분할`})]}),(0,P.jsxs)(`button`,{type:`button`,id:`btn-print-fit-one`,onClick:()=>i(`fit-one`),title:V===`combined`?`선택한 전체 내용을 A4 1장에 맞춰 비율 축소합니다`:V===`two-page`?`1장(정산서)과 2장(매출+목표)이 넘칠 때 각각 A4 1장씩 총 2장으로 비율 축소합니다`:`각 항목을 A4 1장 안에 맞춰 비율 축소합니다`,className:`inline-flex items-center gap-1 rounded px-2 py-1 font-semibold whitespace-nowrap shrink-0 transition cursor-pointer ${H===`fit-one`?`bg-blue-600 text-white shadow-xs`:`text-slate-300 hover:bg-slate-700/60 hover:text-white`}`,children:[(0,P.jsx)(f,{className:`h-3 w-3`}),(0,P.jsx)(`span`,{children:`한 장 맞추기`})]})]}),(0,P.jsxs)(`div`,{className:`flex items-center gap-0.5 rounded-lg bg-slate-800 p-0.5`,children:[(0,P.jsx)(`button`,{type:`button`,onClick:J,title:`축소`,className:`rounded p-1.5 text-slate-300 transition hover:bg-slate-700 hover:text-white cursor-pointer`,children:(0,P.jsx)(v,{className:`h-4 w-4`})}),(0,P.jsxs)(`span`,{className:`min-w-[42px] text-center font-mono tabular-nums text-[11px] text-slate-300`,children:[Math.round(G*100),`%`]}),(0,P.jsx)(`button`,{type:`button`,onClick:q,title:`확대`,className:`rounded p-1.5 text-slate-300 transition hover:bg-slate-700 hover:text-white cursor-pointer`,children:(0,P.jsx)(ee,{className:`h-4 w-4`})}),(0,P.jsx)(`button`,{type:`button`,onClick:()=>w(`fit`),title:`화면 폭에 맞추기`,className:`rounded p-1.5 transition hover:bg-slate-700 hover:text-white cursor-pointer ${C===`fit`?`bg-slate-700 text-white`:`text-slate-300`}`,children:(0,P.jsx)(ne,{className:`h-4 w-4`})})]}),(0,P.jsxs)(`button`,{type:`button`,onClick:o,className:`inline-flex items-center gap-1 rounded-lg border border-slate-600 px-2.5 py-1.5 text-xs font-semibold text-slate-200 whitespace-nowrap shrink-0 transition hover:bg-slate-700 cursor-pointer`,children:[(0,P.jsx)(x,{className:`h-3.5 w-3.5`}),(0,P.jsx)(`span`,{children:`항목 선택`})]}),(0,P.jsxs)(`button`,{type:`button`,onClick:a,className:`inline-flex items-center gap-1 rounded-lg border border-slate-600 px-2.5 py-1.5 text-xs font-semibold text-slate-200 whitespace-nowrap shrink-0 transition hover:bg-slate-700 cursor-pointer`,children:[(0,P.jsx)(y,{className:`h-3.5 w-3.5`}),(0,P.jsx)(`span`,{children:`닫기`})]}),(0,P.jsxs)(`button`,{type:`button`,onClick:K,disabled:B===0||I,className:`inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-1.5 text-xs font-bold text-white whitespace-nowrap shrink-0 shadow-sm transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer`,children:[(0,P.jsx)(_,{className:`h-3.5 w-3.5`}),(0,P.jsx)(`span`,{children:I?`인쇄 대화상자 여는 중…`:`인쇄하기`})]})]})]}),H===`fit-one`&&R.hasTightScale?(0,P.jsxs)(`div`,{className:`payroll-print-toolbar flex flex-wrap items-center justify-center gap-2 border-b border-amber-500/30 bg-amber-950/70 px-4 py-1.5 text-[11px] text-amber-200`,children:[(0,P.jsx)(ie,{className:`h-3.5 w-3.5 text-amber-400 shrink-0`}),(0,P.jsxs)(`span`,{children:[`내용이 많아 `,(0,P.jsxs)(`strong`,{className:`font-mono text-white`,children:[X,`%`]}),`로 축소되었습니다. 글자가 작아 보이면 자동 분할로 출력하는 것을 권장합니다.`]}),i&&(0,P.jsx)(`button`,{type:`button`,onClick:()=>i(`auto`),className:`rounded bg-amber-500/20 border border-amber-400/40 px-2 py-0.5 text-[10.5px] font-bold text-amber-100 hover:bg-amber-500/30 transition cursor-pointer whitespace-nowrap`,children:`자동 분할로 전환`})]}):(0,P.jsxs)(`div`,{className:`payroll-print-toolbar flex items-center justify-center gap-1.5 border-b border-slate-700/60 bg-slate-800 px-4 py-1.5 text-[11px] text-slate-300`,children:[(0,P.jsx)(m,{className:`h-3.5 w-3.5 text-slate-400 shrink-0`}),(0,P.jsxs)(`span`,{children:[`실제 A4 `,c?`가로 용지(297×210mm)`:`세로 용지(210×297mm)`,` 1:1 규격으로 미리보기한 그대로 출력됩니다. 인쇄 대화상자에서`,(0,P.jsx)(`span`,{className:`font-semibold text-white`,children:` ‘PDF로 저장’`}),`으로 저장할 수 있습니다.`]})]}),(0,P.jsxs)(`div`,{ref:h,className:`payroll-print-stage flex-1 overflow-auto px-6 py-6`,children:[(0,P.jsx)(`div`,{className:`payroll-print-zoom-frame mx-auto`,style:{width:`${Math.ceil(D.width*G)}px`,height:D.height>0?`${Math.ceil(D.height*G)}px`:void 0},children:(0,P.jsx)(`div`,{ref:S,className:`payroll-print-scaler w-fit`,style:{transform:`scale(${G})`,transformOrigin:`top left`},children:(0,P.jsx)(M,{data:e,options:t,onLayoutChange:W})})}),B===0&&(0,P.jsxs)(`div`,{className:`payroll-print-stage-empty mt-6 flex flex-col items-center gap-2 text-slate-300`,children:[(0,P.jsx)(g,{className:`h-8 w-8 text-slate-500`}),(0,P.jsx)(`p`,{className:`text-sm`,children:`출력할 항목이 없습니다. [항목 선택]에서 항목을 선택해 주세요.`})]})]})]}),document.body)},I=e=>String(e??``).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#39;`),L=e=>`₩${Math.round(Number(e)||0).toLocaleString(`ko-KR`)}`,R=e=>{let[t,n]=String(e||``).split(`-`);return!t||!n?e||`-`:`${t}년 ${Number(n)}월`},z={freelancer_3_3:`프리랜서 3.3% (사업소득세)`,insurance_4_major:`4대보험 적용`,none:`세금 미적용`},B={draft:`작성중 (임시)`,confirmed:`최종 확정`,paid:`지급 완료`},V={commission:`비율 정산제`,percentage_share:`비율 정산제`,tiered:`누진 구간제`,base:`기준매출 초과제`,perclass:`건당 고정 정산`,fixed_rate:`건당 고정 정산`};function H(e,t=`피트니스 스튜디오`){return`[${t}] ${R(e.period)} 급여명세서 - ${e.staffName||`강사`}`}function U(e){let t=n(e),i=t.settlementMethod||`commission`,o=V[i]||`비율 정산제`,s=t.totalClassSalesRevenue??(t.items||[]).reduce((e,t)=>e+(Number(t.amount)||0),0),c=i===`tiered`?r(s,t.tiers,t.tierMode||`bracket`).rate:0,l=``;i===`commission`||i===`percentage_share`?l=`${t.sessionCommissionRate??0}%`:i===`perclass`||i===`fixed_rate`?l=`회당 ${L(t.perClassPayout??t.defaultSessionRate)}`:i===`tiered`?l=t.tiers&&t.tiers.length>0?`실효 ${c}%`:t.tierMode===`progressive`?`구간별 누진`:`최종 구간 적용`:i===`base`&&(l=`기준 ${L(t.baseThreshold??0)} 초과분 ${t.sessionCommissionRate??0}%`);let u=a(t.items||[],{settlementMethod:i,sessionCommissionRate:t.sessionCommissionRate,tierRate:c,perClassPayout:t.perClassPayout,totalSessionEarnings:t.totalSessionEarnings||0}),d=(t.items||[]).map((e,t)=>({...e,instructorPayout:u[t]===null?void 0:u[t]}));return{period:t.period,sheetNumber:t.id,staffName:t.staffName,staffRole:t.staffRole,employmentType:t.employmentType,taxType:t.taxType,settlementMethod:i,settlementMethodLabel:o,settlementRateLabel:l,baseSalary:t.baseSalary||0,defaultSessionRate:t.defaultSessionRate||0,totalSessions:t.totalSessionsCount||0,totalClassSalesRevenue:s,totalSessionEarnings:t.totalSessionEarnings||0,salesIncentiveRate:t.salesIncentiveRate||0,totalSalesRevenue:t.totalSalesRevenue||0,salesIncentiveAmount:t.salesIncentiveAmount||0,extraBonus:t.extraBonus||0,extraBonusReason:t.extraBonusReason,grossSalary:t.grossSalary||0,taxAmount:t.taxAmount||0,insuranceBreakdown:t.insuranceBreakdown||{insuranceBaseAmount:0,nationalPension:0,healthInsurance:0,longTermCare:0,employmentInsurance:0,totalInsurance:0},customDeductions:t.customDeductions||[],extraDeduction:t.extraDeduction||0,extraDeductionReason:t.extraDeductionReason,totalDeductions:t.totalDeductions||0,netSalary:t.netSalary||0,status:t.status||`draft`,memo:t.memo,items:d,payments:[],goldenMembers:[]}}function W(e,n){let r=(n?.studioName||`피트니스 스튜디오`).trim(),a=(n?.customMessage||``).trim(),o=R(e.period),s=new Date,c=`${s.getFullYear()}.${String(s.getMonth()+1).padStart(2,`0`)}.${String(s.getDate()).padStart(2,`0`)}`,l=i(e.settlementMethod),u=e.items||[],d=u.length===0?`<tr><td colspan="${l?6:5}" style="padding:18px 12px;text-align:center;color:#94a3b8;font-size:12px;">등록된 수업 정산 내역이 없습니다.</td></tr>`:u.map((e,n)=>{let r=[];e.fifoLotCount&&e.fifoLotCount>1&&r.push(`FIFO ${e.fifoLotIndex}/${e.fifoLotCount}`);let i=t(e.fifoContractDate);i&&r.push(`${i} 결제`);let a=r.length>0?`<div style="font-size:11px;color:#64748b;margin-top:2px;">${I(r.join(` · `))}</div>`:``,o=n%2==1?`#f8fafc`:`#ffffff`,s=l?`<td style="padding:9px 10px;border-bottom:1px solid #e2e8f0;text-align:right;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-weight:700;color:#1d4ed8;white-space:nowrap;">${I(L(e.instructorPayout??e.amount))}</td>`:``;return`<tr style="background:${o};">
              <td style="padding:9px 8px;border-bottom:1px solid #e2e8f0;text-align:center;color:#94a3b8;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;">${n+1}</td>
              <td style="padding:9px 10px;border-bottom:1px solid #e2e8f0;color:#0f172a;font-weight:600;">
                ${I(e.memberName)}${a}
              </td>
              <td style="padding:9px 10px;border-bottom:1px solid #e2e8f0;text-align:right;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;color:#334155;white-space:nowrap;">${I(L(e.unitPrice))}</td>
              <td style="padding:9px 10px;border-bottom:1px solid #e2e8f0;text-align:center;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-weight:700;color:#0f172a;white-space:nowrap;">${I(`${e.completedSessions||0}회`)}</td>
              <td style="padding:9px 10px;border-bottom:1px solid #e2e8f0;text-align:right;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;color:#0f172a;white-space:nowrap;">${I(L(e.amount))}</td>
              ${s}
            </tr>`}).join(``),f=a?`<div style="margin:0 0 20px 0;padding:14px 16px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;color:#334155;font-size:13px;line-height:1.65;">
        ${I(a).replace(/\r?\n/g,`<br />`)}
      </div>`:``,p=[{label:`기본급`,amount:e.baseSalary||0},{label:`수업료 수당`,detail:`${e.totalSessions||0}회 · ${e.settlementMethodLabel}${e.settlementRateLabel?` (${e.settlementRateLabel})`:``}`,amount:e.totalSessionEarnings||0}];(e.salesIncentiveAmount>0||e.salesIncentiveRate>0)&&p.push({label:`매출 인센티브`,detail:`매출 ${L(e.totalSalesRevenue)} × ${e.salesIncentiveRate}%`,amount:e.salesIncentiveAmount||0}),e.extraBonus>0&&p.push({label:`추가 수당 / 보너스`,detail:e.extraBonusReason||void 0,amount:e.extraBonus});let m=[];e.taxType===`insurance_4_major`&&e.insuranceBreakdown?.totalInsurance>0?m.push({label:`국민연금`,amount:e.insuranceBreakdown.nationalPension||0},{label:`건강보험`,amount:e.insuranceBreakdown.healthInsurance||0},{label:`노인장기요양보험`,amount:e.insuranceBreakdown.longTermCare||0},{label:`고용보험`,amount:e.insuranceBreakdown.employmentInsurance||0}):e.taxAmount>0&&m.push({label:e.taxType===`freelancer_3_3`?`사업소득세 (3.3%)`:`세금 공제`,amount:e.taxAmount});for(let t of e.customDeductions||[])(Number(t.amount)||0)>0&&m.push({label:t.name?.trim()||`기타 공제`,amount:Number(t.amount)||0});e.extraDeduction>0&&m.push({label:`추가 공제`,detail:e.extraDeductionReason||void 0,amount:e.extraDeduction}),m.length===0&&m.push({label:`공제 항목 없음`,amount:0});let h=(e,t=!1)=>e.map(e=>`<tr>
          <td style="padding:7px 0;border-bottom:1px solid #f1f5f9;font-size:12.5px;color:#334155;">
            ${I(e.label)}${e.detail?`<div style="font-size:11px;color:#64748b;margin-top:1px;">${I(e.detail)}</div>`:``}
          </td>
          <td style="padding:7px 0;border-bottom:1px solid #f1f5f9;text-align:right;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12.5px;font-weight:600;color:${t&&e.amount>0?`#dc2626`:`#0f172a`};white-space:nowrap;">
            ${t&&e.amount>0?`-`:``}${I(L(e.amount))}
          </td>
        </tr>`).join(``),g=e.memo?.trim()?`<div style="margin-top:18px;padding:12px 14px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;font-size:12px;color:#475569;line-height:1.6;">
        <div style="font-weight:700;color:#0f172a;margin-bottom:4px;">전표 메모</div>
        ${I(e.memo.trim()).replace(/\r?\n/g,`<br />`)}
      </div>`:``;return`<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${I(o)} 급여명세서 - ${I(e.staffName)}</title>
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
                      ${I(r)}
                    </div>
                    <div style="font-size:22px;font-weight:800;color:#0f172a;letter-spacing:-0.02em;line-height:1.25;">
                      ${I(o)} 급여명세서
                    </div>
                    <div style="margin-top:8px;font-size:13px;color:#475569;">
                      <strong style="color:#0f172a;">${I(e.staffName)}</strong>
                      <span style="color:#cbd5e1;margin:0 6px;">|</span>
                      ${I(e.staffRole)}
                      <span style="color:#cbd5e1;margin:0 6px;">|</span>
                      ${I(e.employmentType)}
                    </div>
                  </td>
                  <td style="vertical-align:top;text-align:right;font-size:11.5px;color:#64748b;line-height:1.6;">
                    <div>발행일 <strong style="color:#0f172a;">${I(c)}</strong></div>
                    <div style="font-family:ui-monospace,SFMono-Regular,Menlo,monospace;color:#475569;">${I(e.sheetNumber)}</div>
                    <div style="margin-top:4px;font-weight:700;color:#0f172a;">${I(B[e.status]||e.status)}</div>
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
                            ${I(L(e.netSalary))}
                          </div>
                        </td>
                        <td style="vertical-align:middle;text-align:right;font-size:12px;color:#cbd5e1;line-height:1.7;">
                          <div>세전 총지급 <strong style="color:#ffffff;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;">${I(L(e.grossSalary))}</strong></div>
                          <div>총 공제액 <strong style="color:#fca5a5;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;">-${I(L(e.totalDeductions))}</strong></div>
                          <div>정산 수업 <strong style="color:#93c5fd;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;">${I(`${e.totalSessions||0}회`)}</strong></div>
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
                          ${I(L(e.grossSalary))}
                        </td>
                      </tr>
                    </table>
                  </td>
                  <td width="4%">&nbsp;</td>
                  <td width="48%" style="vertical-align:top;padding:14px 16px;border:1px solid #e2e8f0;border-radius:8px;">
                    <div style="font-size:12px;font-weight:800;color:#0f172a;padding-bottom:8px;border-bottom:1.5px solid #0f172a;margin-bottom:6px;">
                      공제 내역 <span style="font-weight:500;color:#64748b;font-size:11px;">(${I(z[e.taxType]||e.taxType)})</span>
                    </div>
                    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                      ${h(m,!0)}
                      <tr>
                        <td style="padding:10px 0 2px 0;font-size:12.5px;font-weight:800;color:#dc2626;">공제 합계</td>
                        <td style="padding:10px 0 2px 0;text-align:right;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:13px;font-weight:800;color:#dc2626;">
                          -${I(L(e.totalDeductions))}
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
                  (${u.length}건 · 총 ${e.totalSessions||0}회 · 수업료 합계 ${I(L(e.totalClassSalesRevenue))})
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
                    <td style="padding:10px 10px;text-align:center;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;">${I(`${e.totalSessions||0}회`)}</td>
                    <td style="padding:10px 10px;text-align:right;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;">${I(L(e.totalClassSalesRevenue))}</td>
                    ${l?`<td style="padding:10px 10px;text-align:right;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;color:#1d4ed8;">${I(L(e.totalSessionEarnings))}</td>`:``}
                  </tr>
                </tfoot>
              </table>

              ${g}
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding:16px 28px;background:#f8fafc;border-top:1px solid #e2e8f0;font-size:11px;color:#64748b;line-height:1.6;">
              본 급여명세서는 ${I(r)} 정산 시스템에서 발송되었습니다.
              정산 내역에 확인이 필요하거나 문의사항이 있으시면 관리자에게 회신해 주세요.
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`}function G(e,n){let r=(n?.studioName||`피트니스 스튜디오`).trim()||`피트니스 스튜디오`,i=R(e.period),a=(n?.customMessage||``).trim(),o=B[e.status]||e.status||`-`,s=z[e.taxType]||e.taxType||`-`,c=[];a&&c.push(a,``),c.push(`========================================`,`[${r}] ${i} 급여명세서`,`========================================`,`대상자: ${e.staffName||`-`} (${e.staffRole||`-`})`,`정산 상태: ${o} · 세무 구분: ${s}`,`정산 방식: ${e.settlementMethodLabel||`-`} ${e.settlementRateLabel?`(${e.settlementRateLabel})`:``}`.trim(),`----------------------------------------`,`[지급 내역]`,`- 기본급: ${L(e.baseSalary)}`,`- 수업료 (${e.totalSessions||0}회): ${L(e.totalSessionEarnings)}`,...e.salesIncentiveAmount?[`- 매출 인센티브 (${e.salesIncentiveRate||0}%): ${L(e.salesIncentiveAmount)}`]:[],...e.extraBonus?[`- 기타 수당${e.extraBonusReason?` (${e.extraBonusReason})`:``}: ${L(e.extraBonus)}`]:[],`▶ 총 지급액(세전): ${L(e.grossSalary)}`,`----------------------------------------`,`[공제 내역]`,...e.taxType===`insurance_4_major`&&(e.insuranceBreakdown?.totalInsurance||0)>0?[`- 4대보험 공제: -${L(e.insuranceBreakdown?.totalInsurance)}`]:e.taxAmount>0?[`- 세금 공제: -${L(e.taxAmount)}`]:[],...e.extraDeduction?[`- 기타 공제${e.extraDeductionReason?` (${e.extraDeductionReason})`:``}: -${L(e.extraDeduction)}`]:[],`▶ 총 공제액: -${L(e.totalDeductions)}`,`----------------------------------------`,`★ 실지급액(세후): ${L(e.netSalary)}`,`========================================`);let l=Array.isArray(e.items)?e.items:[];if(l.length>0){c.push(``,`[회원별 수업 내역 (${l.length}건 · 총 ${e.totalSessions||0}회)]`);for(let e of l){let n=t(e.fifoContractDate),r=`${e.completedSessions||0}회`,i=L(e.instructorPayout??e.amount);c.push(`- ${e.memberName||`-`}${n?` (${n})`:``}: ${r} / ${i}`)}}return e.memo&&e.memo.trim()&&c.push(``,`[관리자 메모]`,e.memo.trim()),c.push(``,`본 급여명세서는 ${r} 정산 시스템에서 작성되었습니다.`),c.join(`
`)}var K=1e5,q=e=>String(e??``).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#39;`);function J(e){return JSON.stringify(e).replace(/</g,`\\u003c`).replace(/>/g,`\\u003e`).replace(/&/g,`\\u0026`).replace(/\u2028/g,`\\u2028`).replace(/\u2029/g,`\\u2029`)}function Y(e){let[t,n]=String(e||``).split(`-`);return!t||!n?e||`-`:`${t}년 ${Number(n)}월`}function X(e){if(typeof Buffer<`u`)return Buffer.from(e).toString(`base64`);let t=``,n=32768;for(let r=0;r<e.length;r+=n){let i=e.subarray(r,r+n);t+=String.fromCharCode(...i)}return btoa(t)}function Z(e){let t=String(e??``).replace(/\D/g,``);return t.length<4?null:t.slice(-4)}function se(e,t){let n=String(t??``).trim();if(n.length>0)return{password:n,source:`override`,badgeLabel:`임시 비밀번호`,hintLabel:`관리자가 별도로 안내한 열람 비밀번호를 입력해 주세요.`};let r=String(e?.paystubPassword??``).trim();if(r.length>0)return{password:r,source:`custom`,badgeLabel:`전용 비밀번호`,hintLabel:`직원 정보에 설정된 전용 급여명세서 비밀번호를 입력해 주세요.`};let i=Z(e?.phone);return i?{password:i,source:`phone_last4`,badgeLabel:`휴대폰 뒤 4자리`,hintLabel:`등록된 본인 휴대폰 번호 뒤 4자리를 입력해 주세요.`}:null}function ce(e){return String(e||``).replace(/[\r\n\u0000-\u001f]/g,``).replace(/[\\/:*?"<>|]+/g,`_`).replace(/\s+/g,`_`).replace(/^_+|_+$/g,``).slice(0,120)||`급여명세서_보안.html`}function Q(e,t){return ce(`${String(e||`0000-00`).replace(/[^0-9-]/g,``)||`payroll`}_${String(t||`강사`).trim()||`강사`}_급여명세서_보안.html`)}function le(){let e=globalThis.crypto;if(!e||!e.subtle||typeof e.getRandomValues!=`function`)throw Error(`현재 실행 환경에서 Web Crypto API를 사용할 수 없습니다.`);return e}async function $(e,t,n=K){let r=String(t??``).trim();if(!r)throw Error(`암호화 비밀번호가 비어 있습니다.`);let i=le(),a=new TextEncoder,o=new Uint8Array(16),s=new Uint8Array(12);i.getRandomValues(o),i.getRandomValues(s);let c=await i.subtle.importKey(`raw`,a.encode(r),{name:`PBKDF2`},!1,[`deriveKey`]),l=await i.subtle.deriveKey({name:`PBKDF2`,salt:o,iterations:n,hash:`SHA-256`},c,{name:`AES-GCM`,length:256},!1,[`encrypt`]),u=await i.subtle.encrypt({name:`AES-GCM`,iv:s,tagLength:128},l,a.encode(e));return{v:1,alg:`AES-256-GCM`,kdf:`PBKDF2-SHA256`,iter:n,salt:X(o),iv:X(s),ct:X(new Uint8Array(u))}}var ue=`
function pureJsDecryptAesGcmPayload(payload, password) {
  function b64ToBytes(b64) {
    var bin = atob(b64);
    var out = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  var K256 = new Uint32Array([
    0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
    0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
    0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
    0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
    0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
    0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
    0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
    0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2
  ]);

  function sha256(msg) {
    var len = msg.length;
    var bitLenHi = Math.floor(len / 0x20000000);
    var bitLenLo = (len << 3) >>> 0;
    var paddedLen = ((len + 9 + 63) & ~63);
    var buf = new Uint8Array(paddedLen);
    buf.set(msg);
    buf[len] = 0x80;
    var dv = new DataView(buf.buffer);
    dv.setUint32(paddedLen - 8, bitLenHi, false);
    dv.setUint32(paddedLen - 4, bitLenLo, false);

    var h0 = 0x6a09e667, h1 = 0xbb67ae85, h2 = 0x3c6ef372, h3 = 0xa54ff53a;
    var h4 = 0x510e527f, h5 = 0x9b05688c, h6 = 0x1f83d9ab, h7 = 0x5be0cd19;
    var w = new Uint32Array(64);

    for (var offset = 0; offset < paddedLen; offset += 64) {
      for (var i = 0; i < 16; i++) w[i] = dv.getUint32(offset + i * 4, false);
      for (var i = 16; i < 64; i++) {
        var s0 = ((w[i - 15] >>> 7) | (w[i - 15] << 25)) ^ ((w[i - 15] >>> 18) | (w[i - 15] << 14)) ^ (w[i - 15] >>> 3);
        var s1 = ((w[i - 2] >>> 17) | (w[i - 2] << 15)) ^ ((w[i - 2] >>> 19) | (w[i - 2] << 13)) ^ (w[i - 2] >>> 10);
        w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
      }
      var a = h0, b = h1, c = h2, d = h3, e = h4, f = h5, g = h6, h = h7;
      for (var i = 0; i < 64; i++) {
        var S1 = ((e >>> 6) | (e << 26)) ^ ((e >>> 11) | (e << 21)) ^ ((e >>> 25) | (e << 7));
        var ch = (e & f) ^ (~e & g);
        var t1 = (h + S1 + ch + K256[i] + w[i]) >>> 0;
        var S0 = ((a >>> 2) | (a << 30)) ^ ((a >>> 13) | (a << 19)) ^ ((a >>> 22) | (a << 10));
        var maj = (a & b) ^ (a & c) ^ (b & c);
        var t2 = (S0 + maj) >>> 0;
        h = g; g = f; f = e; e = (d + t1) >>> 0;
        d = c; c = b; b = a; a = (t1 + t2) >>> 0;
      }
      h0 = (h0 + a) >>> 0; h1 = (h1 + b) >>> 0; h2 = (h2 + c) >>> 0; h3 = (h3 + d) >>> 0;
      h4 = (h4 + e) >>> 0; h5 = (h5 + f) >>> 0; h6 = (h6 + g) >>> 0; h7 = (h7 + h) >>> 0;
    }

    var out = new Uint8Array(32);
    var odv = new DataView(out.buffer);
    odv.setUint32(0, h0, false); odv.setUint32(4, h1, false);
    odv.setUint32(8, h2, false); odv.setUint32(12, h3, false);
    odv.setUint32(16, h4, false); odv.setUint32(20, h5, false);
    odv.setUint32(24, h6, false); odv.setUint32(28, h7, false);
    return out;
  }

  function createHmacSha256(keyBytes) {
    var k = keyBytes.length > 64 ? sha256(keyBytes) : keyBytes;
    var iPad = new Uint8Array(64);
    var oPad = new Uint8Array(64);
    for (var i = 0; i < 64; i++) {
      var b = i < k.length ? k[i] : 0;
      iPad[i] = b ^ 0x36;
      oPad[i] = b ^ 0x5c;
    }
    return function(data) {
      var inner = new Uint8Array(64 + data.length);
      inner.set(iPad, 0);
      inner.set(data, 64);
      var innerHash = sha256(inner);
      var outer = new Uint8Array(96);
      outer.set(oPad, 0);
      outer.set(innerHash, 64);
      return sha256(outer);
    };
  }

  function pbkdf2Sha256Key32(passBytes, saltBytes, iterations) {
    var hmac = createHmacSha256(passBytes);
    var block1 = new Uint8Array(saltBytes.length + 4);
    block1.set(saltBytes, 0);
    block1[saltBytes.length + 3] = 1;
    var u = hmac(block1);
    var out = new Uint8Array(u);
    for (var i = 1; i < iterations; i++) {
      u = hmac(u);
      for (var j = 0; j < 32; j++) out[j] ^= u[j];
    }
    return out;
  }

  var SBOX = new Uint8Array([
    0x63,0x7c,0x77,0x7b,0xf2,0x6b,0x6f,0xc5,0x30,0x01,0x67,0x2b,0xfe,0xd7,0xab,0x76,
    0xca,0x82,0xc9,0x7d,0xfa,0x59,0x47,0xf0,0xad,0xd4,0xa2,0xaf,0x9c,0xa4,0x72,0xc0,
    0xb7,0xfd,0x93,0x26,0x36,0x3f,0xf7,0xcc,0x34,0xa5,0xe5,0xf1,0x71,0xd8,0x31,0x15,
    0x04,0xc7,0x23,0xc3,0x18,0x96,0x05,0x9a,0x07,0x12,0x80,0xe2,0xeb,0x27,0xb2,0x75,
    0x09,0x83,0x2c,0x1a,0x1b,0x6e,0x5a,0xa0,0x52,0x3b,0xd6,0xb3,0x29,0xe3,0x2f,0x84,
    0x53,0xd1,0x00,0xed,0x20,0xfc,0xb1,0x5b,0x6a,0xcb,0xbe,0x39,0x4a,0x4c,0x58,0xcf,
    0xd0,0xef,0xaa,0xfb,0x43,0x4d,0x33,0x85,0x45,0xf9,0x02,0x7f,0x50,0x3c,0x9f,0xa8,
    0x51,0xa3,0x40,0x8f,0x92,0x9d,0x38,0xf5,0xbc,0xb6,0xda,0x21,0x10,0xff,0xf3,0xd2,
    0xcd,0x0c,0x13,0xec,0x5f,0x97,0x44,0x17,0xc4,0xa7,0x7e,0x3d,0x64,0x5d,0x19,0x73,
    0x60,0x81,0x4f,0xdc,0x22,0x2a,0x90,0x88,0x46,0xee,0xb8,0x14,0xde,0x5e,0x0b,0xdb,
    0xe0,0x32,0x3a,0x0a,0x49,0x06,0x24,0x5c,0xc2,0xd3,0xac,0x62,0x91,0x95,0xe4,0x79,
    0xe7,0xc8,0x37,0x6d,0x8d,0xd5,0x4e,0xa9,0x6c,0x56,0xf4,0xea,0x65,0x7a,0xae,0x08,
    0xba,0x78,0x25,0x2e,0x1c,0xa6,0xb4,0xc6,0xe8,0xdd,0x74,0x1f,0x4b,0xbd,0x8b,0x8a,
    0x70,0x3e,0xb5,0x66,0x48,0x03,0xf6,0x0e,0x61,0x35,0x57,0xb9,0x86,0xc1,0x1d,0x9e,
    0xe1,0xf8,0x98,0x11,0x69,0xd9,0x8e,0x94,0x9b,0x1e,0x87,0xe9,0xce,0x55,0x28,0xdf,
    0x8c,0xa1,0x89,0x0d,0xbf,0xe6,0x42,0x68,0x41,0x99,0x2d,0x0f,0xb0,0x54,0xbb,0x16
  ]);
  var RCON = [0x01,0x02,0x04,0x08,0x10,0x20,0x40];

  function aes256ExpandKey(key) {
    var rk = new Uint8Array(240);
    rk.set(key, 0);
    var rconIdx = 0;
    for (var i = 32; i < 240; i += 4) {
      var t0 = rk[i - 4], t1 = rk[i - 3], t2 = rk[i - 2], t3 = rk[i - 1];
      if ((i & 31) === 0) {
        var tmp = t0;
        t0 = SBOX[t1] ^ RCON[rconIdx++];
        t1 = SBOX[t2];
        t2 = SBOX[t3];
        t3 = SBOX[tmp];
      } else if ((i & 31) === 16) {
        t0 = SBOX[t0]; t1 = SBOX[t1]; t2 = SBOX[t2]; t3 = SBOX[t3];
      }
      rk[i] = rk[i - 32] ^ t0;
      rk[i + 1] = rk[i - 31] ^ t1;
      rk[i + 2] = rk[i - 30] ^ t2;
      rk[i + 3] = rk[i - 29] ^ t3;
    }
    return rk;
  }

  function xtime(a) { return ((a << 1) ^ ((a & 0x80) ? 0x1b : 0)) & 0xff; }

  function aes256EncryptBlock(rk, input) {
    var s = new Uint8Array(16);
    for (var i = 0; i < 16; i++) s[i] = input[i] ^ rk[i];
    for (var r = 1; r <= 14; r++) {
      for (var i = 0; i < 16; i++) s[i] = SBOX[s[i]];
      var t = s[1]; s[1] = s[5]; s[5] = s[9]; s[9] = s[13]; s[13] = t;
      t = s[2]; s[2] = s[10]; s[10] = t;
      t = s[6]; s[6] = s[14]; s[14] = t;
      t = s[15]; s[15] = s[11]; s[11] = s[7]; s[7] = s[3]; s[3] = t;
      if (r < 14) {
        for (var c = 0; c < 16; c += 4) {
          var a0 = s[c], a1 = s[c + 1], a2 = s[c + 2], a3 = s[c + 3];
          var xr = a0 ^ a1 ^ a2 ^ a3;
          s[c]     ^= xr ^ xtime(a0 ^ a1);
          s[c + 1] ^= xr ^ xtime(a1 ^ a2);
          s[c + 2] ^= xr ^ xtime(a2 ^ a3);
          s[c + 3] ^= xr ^ xtime(a3 ^ a0);
        }
      }
      var off = r * 16;
      for (var i = 0; i < 16; i++) s[i] ^= rk[off + i];
    }
    return s;
  }

  function gfMul128(X, Y) {
    var Z = new Uint8Array(16);
    var V = new Uint8Array(Y);
    for (var i = 0; i < 128; i++) {
      if ((X[i >> 3] & (0x80 >> (i & 7))) !== 0) {
        for (var j = 0; j < 16; j++) Z[j] ^= V[j];
      }
      var lsb = V[15] & 1;
      for (var j = 15; j > 0; j--) {
        V[j] = (V[j] >>> 1) | ((V[j - 1] & 1) << 7);
      }
      V[0] >>>= 1;
      if (lsb) V[0] ^= 0xe1;
    }
    return Z;
  }

  function ghash(H, ciphertext) {
    var Y = new Uint8Array(16);
    var block = new Uint8Array(16);
    for (var i = 0; i < ciphertext.length; i += 16) {
      block.fill(0);
      var end = Math.min(i + 16, ciphertext.length);
      for (var j = i; j < end; j++) block[j - i] = ciphertext[j];
      for (var k = 0; k < 16; k++) Y[k] ^= block[k];
      Y = gfMul128(Y, H);
    }
    var lenBlock = new Uint8Array(16);
    var cBitsHi = Math.floor(ciphertext.length / 0x20000000);
    var cBitsLo = (ciphertext.length << 3) >>> 0;
    var dv = new DataView(lenBlock.buffer);
    dv.setUint32(8, cBitsHi, false);
    dv.setUint32(12, cBitsLo, false);
    for (var k = 0; k < 16; k++) Y[k] ^= lenBlock[k];
    return gfMul128(Y, H);
  }

  function inc32(counter) {
    var out = new Uint8Array(counter);
    var dv = new DataView(out.buffer);
    dv.setUint32(12, (dv.getUint32(12, false) + 1) >>> 0, false);
    return out;
  }

  var passBytes = new TextEncoder().encode(String(password || '').trim());
  var salt = b64ToBytes(payload.salt);
  var iv = b64ToBytes(payload.iv);
  var fullCt = b64ToBytes(payload.ct);
  if (iv.length !== 12 || fullCt.length < 16) {
    throw new Error('암호화 데이터 형식이 올바르지 않습니다.');
  }

  var ct = fullCt.subarray(0, fullCt.length - 16);
  var tag = fullCt.subarray(fullCt.length - 16);

  var aesKey = pbkdf2Sha256Key32(passBytes, salt, payload.iter);
  var rk = aes256ExpandKey(aesKey);
  var H = aes256EncryptBlock(rk, new Uint8Array(16));

  var j0 = new Uint8Array(16);
  j0.set(iv, 0);
  j0[15] = 1;

  var tagMask = aes256EncryptBlock(rk, j0);
  var gh = ghash(H, ct);
  var diff = 0;
  for (var i = 0; i < 16; i++) {
    diff |= (tagMask[i] ^ gh[i]) ^ tag[i];
  }
  if (diff !== 0) {
    throw new Error('비밀번호가 일치하지 않습니다.');
  }

  var pt = new Uint8Array(ct.length);
  var ctr = j0;
  for (var off = 0; off < ct.length; off += 16) {
    ctr = inc32(ctr);
    var ks = aes256EncryptBlock(rk, ctr);
    var n = Math.min(16, ct.length - off);
    for (var j = 0; j < n; j++) pt[off + j] = ct[off + j] ^ ks[j];
  }

  return new TextDecoder().decode(pt);
}
`;async function de(e){let t=(e.studioName||`피트니스 스튜디오`).trim()||`피트니스 스튜디오`,n=Y(e.data.period),r=(e.data.staffName||`강사`).trim()||`강사`,i=(e.data.staffRole||``).trim(),a=(e.passwordHint||`등록된 본인 휴대폰 번호 뒤 4자리를 입력해 주세요.`).trim(),o=await $(e.plaintextHtml,e.password),s=Q(e.data.period,r),c=new Date,l=`${c.getFullYear()}.${String(c.getMonth()+1).padStart(2,`0`)}.${String(c.getDate()).padStart(2,`0`)}`,u=`<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${q(t)} · ${q(n)} 보안 급여명세서</title>
  <style>
    * { box-sizing: border-box; }
    html, body { margin: 0; padding: 0; background: #f1f5f9; color: #0f172a; font-family: -apple-system, BlinkMacSystemFont, 'Apple SD Gothic Neo', 'Malgun Gothic', 'Segoe UI', Roboto, sans-serif; }
    .lock-wrap { min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 20px 14px; }
    .lock-card { width: 100%; max-width: 440px; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; box-shadow: 0 20px 45px rgba(15, 23, 42, 0.08); overflow: hidden; }
    .lock-head { background: #0f172a; color: #ffffff; padding: 24px 24px 20px; }
    .lock-badge { display: inline-flex; align-items: center; gap: 6px; padding: 4px 10px; border-radius: 999px; background: rgba(59, 130, 246, 0.22); color: #93c5fd; font-size: 11px; font-weight: 700; letter-spacing: 0.04em; margin-bottom: 10px; }
    .lock-studio { font-size: 12px; color: #cbd5e1; margin-bottom: 4px; font-weight: 600; }
    .lock-title { font-size: 20px; font-weight: 800; letter-spacing: -0.02em; margin: 0; line-height: 1.3; }
    .lock-sub { font-size: 12.5px; color: #94a3b8; margin-top: 8px; }
    .lock-body { padding: 22px 24px 24px; }
    .hint-box { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px; padding: 12px 14px; margin-bottom: 16px; font-size: 12px; color: #334155; line-height: 1.6; }
    .hint-title { font-weight: 700; color: #0f172a; margin-bottom: 3px; font-size: 12px; }
    .field-label { display: block; font-size: 12px; font-weight: 700; color: #334155; margin-bottom: 6px; }
    .input-row { position: relative; display: flex; align-items: center; }
    .pw-input { width: 100%; padding: 12px 68px 12px 14px; font-size: 15px; font-weight: 700; letter-spacing: 0.08em; border: 1.5px solid #cbd5e1; border-radius: 10px; outline: none; color: #0f172a; transition: border-color 0.15s, box-shadow 0.15s; }
    .pw-input:focus { border-color: #2563eb; box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.15); }
    .toggle-btn { position: absolute; right: 8px; padding: 6px 10px; border: 1px solid #e2e8f0; background: #f8fafc; color: #475569; border-radius: 7px; font-size: 11px; font-weight: 700; cursor: pointer; }
    .toggle-btn:hover { background: #f1f5f9; color: #0f172a; }
    .submit-btn { margin-top: 14px; width: 100%; padding: 12px 16px; border: 0; border-radius: 10px; background: #2563eb; color: #ffffff; font-size: 14px; font-weight: 800; cursor: pointer; transition: background 0.15s; }
    .submit-btn:hover { background: #1d4ed8; }
    .submit-btn:disabled { opacity: 0.6; cursor: wait; }
    .err-box { display: none; margin-top: 12px; padding: 10px 12px; border-radius: 8px; background: #fef2f2; border: 1px solid #fecaca; color: #b91c1c; font-size: 12px; font-weight: 600; line-height: 1.5; }
    .lock-foot { padding: 12px 24px; background: #f8fafc; border-top: 1px solid #e2e8f0; font-size: 11px; color: #64748b; display: flex; justify-content: space-between; gap: 8px; flex-wrap: wrap; }
    .viewer-wrap { display: none; min-height: 100vh; flex-direction: column; }
    .viewer-bar { position: sticky; top: 0; z-index: 20; background: #0f172a; color: #ffffff; padding: 10px 16px; display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; box-shadow: 0 2px 10px rgba(15, 23, 42, 0.15); }
    .viewer-meta { font-size: 13px; font-weight: 700; display: flex; align-items: center; gap: 8px; }
    .viewer-actions { display: flex; align-items: center; gap: 8px; }
    .bar-btn { border: 1px solid rgba(255, 255, 255, 0.22); background: rgba(255, 255, 255, 0.1); color: #ffffff; padding: 7px 12px; border-radius: 8px; font-size: 12px; font-weight: 700; cursor: pointer; }
    .bar-btn:hover { background: rgba(255, 255, 255, 0.2); }
    .bar-btn-primary { background: #2563eb; border-color: #2563eb; }
    .bar-btn-primary:hover { background: #1d4ed8; }
    .frame-wrap { flex: 1; padding: 12px; display: flex; justify-content: center; }
    #payslip-frame { width: 100%; max-width: 780px; min-height: 82vh; border: 0; background: transparent; }
    @media print {
      .viewer-bar { display: none !important; }
      .frame-wrap { padding: 0; }
      #payslip-frame { max-width: 100%; }
    }
  </style>
</head>
<body>
  <div id="lock-screen" class="lock-wrap">
    <div class="lock-card">
      <div class="lock-head">
        <div class="lock-badge">보안 급여명세서 · AES-256</div>
        <div class="lock-studio">${q(t)}</div>
        <h1 class="lock-title">${q(n)} 급여명세서</h1>
        <div class="lock-sub">
          수신자: <strong style="color:#ffffff;">${q(r)}</strong>${i?` (${q(i)})`:``} · 발행일 ${q(l)}
        </div>
      </div>
      <div class="lock-body">
        <div class="hint-box">
          <div class="hint-title">열람 비밀번호 안내</div>
          <div>${q(a)}</div>
        </div>
        <form id="unlock-form" autocomplete="off">
          <label class="field-label" for="pw-input">비밀번호 입력</label>
          <div class="input-row">
            <input id="pw-input" class="pw-input" type="password" inputmode="text" placeholder="비밀번호를 입력하세요" autofocus required />
            <button id="toggle-pw" class="toggle-btn" type="button">보기</button>
          </div>
          <button id="unlock-btn" class="submit-btn" type="submit">급여명세서 열기</button>
          <div id="err-box" class="err-box" role="alert"></div>
        </form>
      </div>
      <div class="lock-foot">
        <span>브라우저 로컬 복호화 (외부 전송 없음)</span>
        <span>${q(e.data.sheetNumber||``)}</span>
      </div>
    </div>
  </div>

  <div id="viewer-screen" class="viewer-wrap">
    <div class="viewer-bar">
      <div class="viewer-meta">
        <span>${q(t)} · ${q(n)} 급여명세서 (${q(r)})</span>
      </div>
      <div class="viewer-actions">
        <button id="print-btn" class="bar-btn bar-btn-primary" type="button">인쇄 / PDF 저장</button>
        <button id="relock-btn" class="bar-btn" type="button">다시 잠그기</button>
      </div>
    </div>
    <div class="frame-wrap">
      <iframe id="payslip-frame" title="복호화된 급여명세서" sandbox="allow-same-origin allow-modals"></iframe>
    </div>
  </div>

  <script>
  (function() {
    var ENCRYPTED_PAYLOAD = ${J(o)};
    ${ue}

    function b64ToBytes(b64) {
      var bin = atob(b64);
      var out = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
      return out;
    }

    async function decryptWithWebCrypto(payload, password) {
      var subtle = window.crypto && window.crypto.subtle;
      if (!subtle) return null;
      var enc = new TextEncoder();
      var keyMaterial = await subtle.importKey(
        'raw',
        enc.encode(password),
        { name: 'PBKDF2' },
        false,
        ['deriveKey']
      );
      var aesKey = await subtle.deriveKey(
        {
          name: 'PBKDF2',
          salt: b64ToBytes(payload.salt),
          iterations: payload.iter,
          hash: 'SHA-256'
        },
        keyMaterial,
        { name: 'AES-GCM', length: 256 },
        false,
        ['decrypt']
      );
      var buf = await subtle.decrypt(
        { name: 'AES-GCM', iv: b64ToBytes(payload.iv), tagLength: 128 },
        aesKey,
        b64ToBytes(payload.ct)
      );
      return new TextDecoder().decode(buf);
    }

    async function decryptPayload(password) {
      var clean = String(password || '').trim();
      if (!clean) throw new Error('비밀번호를 입력해 주세요.');
      if (window.crypto && window.crypto.subtle) {
        try {
          var res = await decryptWithWebCrypto(ENCRYPTED_PAYLOAD, clean);
          if (typeof res === 'string') return res;
        } catch (err) {
          throw new Error('비밀번호가 일치하지 않습니다. 다시 확인해 주세요.');
        }
      }
      try {
        return pureJsDecryptAesGcmPayload(ENCRYPTED_PAYLOAD, clean);
      } catch (err) {
        throw new Error('비밀번호가 일치하지 않습니다. 다시 확인해 주세요.');
      }
    }

    var lockScreen = document.getElementById('lock-screen');
    var viewerScreen = document.getElementById('viewer-screen');
    var form = document.getElementById('unlock-form');
    var pwInput = document.getElementById('pw-input');
    var togglePw = document.getElementById('toggle-pw');
    var unlockBtn = document.getElementById('unlock-btn');
    var errBox = document.getElementById('err-box');
    var frame = document.getElementById('payslip-frame');
    var printBtn = document.getElementById('print-btn');
    var relockBtn = document.getElementById('relock-btn');

    function showError(msg) {
      errBox.textContent = msg;
      errBox.style.display = 'block';
    }
    function clearError() {
      errBox.textContent = '';
      errBox.style.display = 'none';
    }

    togglePw.addEventListener('click', function() {
      var isPw = pwInput.type === 'password';
      pwInput.type = isPw ? 'text' : 'password';
      togglePw.textContent = isPw ? '숨기기' : '보기';
      pwInput.focus();
    });

    pwInput.addEventListener('input', clearError);

    frame.addEventListener('load', function() {
      try {
        var doc = frame.contentDocument;
        if (doc && doc.documentElement) {
          var h = Math.max(doc.documentElement.scrollHeight, doc.body ? doc.body.scrollHeight : 0, 680);
          frame.style.height = (h + 32) + 'px';
        }
      } catch (e) {}
    });

    form.addEventListener('submit', function(e) {
      e.preventDefault();
      clearError();
      var pw = pwInput.value;
      if (!pw.trim()) {
        showError('비밀번호를 입력해 주세요.');
        return;
      }
      unlockBtn.disabled = true;
      unlockBtn.textContent = '복호화 확인 중...';
      setTimeout(function() {
        decryptPayload(pw).then(function(html) {
          frame.srcdoc = html;
          lockScreen.style.display = 'none';
          viewerScreen.style.display = 'flex';
          pwInput.value = '';
        }).catch(function(err) {
          showError((err && err.message) ? err.message : '비밀번호가 일치하지 않습니다.');
          pwInput.select();
        }).finally(function() {
          unlockBtn.disabled = false;
          unlockBtn.textContent = '급여명세서 열기';
        });
      }, 20);
    });

    printBtn.addEventListener('click', function() {
      try {
        if (frame.contentWindow) {
          frame.contentWindow.focus();
          frame.contentWindow.print();
          return;
        }
      } catch (e) {}
      window.print();
    });

    relockBtn.addEventListener('click', function() {
      frame.srcdoc = '';
      viewerScreen.style.display = 'none';
      lockScreen.style.display = 'flex';
      pwInput.type = 'password';
      togglePw.textContent = '보기';
      pwInput.value = '';
      clearError();
      pwInput.focus();
    });
  })();
  <\/script>
</body>
</html>`,d=new TextEncoder().encode(u);return{filename:s,mimeType:`text/html; charset="UTF-8"`,html:u,contentBase64:X(d),byteSize:d.byteLength,payload:o}}function fe(e){let t=(e.studioName||`피트니스 스튜디오`).trim()||`피트니스 스튜디오`,n=Y(e.data.period),r=(e.data.staffName||`강사`).trim()||`강사`,i=(e.data.staffRole||``).trim(),a=(e.customMessage||``).trim(),o=new Date,s=`${o.getFullYear()}.${String(o.getMonth()+1).padStart(2,`0`)}.${String(o.getDate()).padStart(2,`0`)}`,c=a?`<div style="margin:0 0 18px 0;padding:14px 16px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;color:#334155;font-size:13px;line-height:1.65;">
        ${q(a).replace(/\r?\n/g,`<br />`)}
      </div>`:``;return`<!DOCTYPE html>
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
                수신자 <strong style="color:#ffffff;">${q(r)}</strong>${i?` (${q(i)})`:``} · 발행일 ${q(s)}
              </div>
            </td>
          </tr>

          <tr>
            <td style="padding:24px 28px;">
              ${c}

              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:#eff6ff;border:1px solid #bfdbfe;border-radius:10px;margin-bottom:18px;">
                <tr>
                  <td style="padding:16px 18px;">
                    <div style="font-size:11px;font-weight:700;color:#1d4ed8;margin-bottom:4px;">
                      암호화 첨부파일 (AES-256 보호)
                    </div>
                    <div style="font-size:14px;font-weight:800;color:#0f172a;word-break:break-all;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;">
                      ${q(e.attachmentFilename)}
                    </div>
                    <div style="margin-top:8px;font-size:12px;color:#1e3a8a;line-height:1.55;">
                      개인 급여 정보 보호를 위해 본 메일 본문에는 금액이 표시되지 않으며, 첨부된 보안 HTML 파일에 암호화되어 있습니다.
                    </div>
                  </td>
                </tr>
              </table>

              <div style="padding:14px 16px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;margin-bottom:18px;">
                <div style="font-size:12.5px;font-weight:800;color:#0f172a;margin-bottom:6px;">
                  열람 비밀번호 안내
                </div>
                <div style="font-size:12.5px;color:#334155;line-height:1.6;">
                  ${q(e.passwordHint)}
                </div>
              </div>

              <div style="font-size:12.5px;font-weight:800;color:#0f172a;margin-bottom:8px;">
                급여명세서 확인 방법
              </div>
              <ol style="margin:0;padding-left:18px;font-size:12.5px;color:#475569;line-height:1.75;">
                <li>이 메일에 첨부된 <strong style="color:#0f172a;">.html 파일</strong>을 다운로드합니다.</li>
                <li>다운로드한 파일을 PC 또는 휴대폰의 <strong style="color:#0f172a;">웹 브라우저(Chrome, Safari 등)</strong>로 엽니다.</li>
                <li>비밀번호를 입력하면 급여명세서가 즉시 열리며, 상단 버튼으로 인쇄하거나 PDF로 저장할 수 있습니다.</li>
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
</html>`}function pe(e){let t=(e.studioName||`피트니스 스튜디오`).trim()||`피트니스 스튜디오`,n=Y(e.data.period),r=(e.customMessage||``).trim(),i=[];return r&&i.push(r,``),i.push(`[${t}] ${n} 보안 급여명세서 안내`,`수신자: ${e.data.staffName||`강사`}`,`첨부파일: ${e.attachmentFilename} (AES-256 암호화)`,``,`[열람 비밀번호 안내]`,e.passwordHint,``,`[확인 방법]`,`1. 첨부된 .html 파일을 다운로드해 주세요.`,`2. 웹 브라우저(Chrome, Safari 등)로 파일을 연 뒤 비밀번호를 입력하세요.`,`3. 급여명세서 확인 후 상단 [인쇄 / PDF 저장] 버튼으로 보관할 수 있습니다.`),i.join(`
`)}var me=({onRequestUnlock:e,onOpenSettings:t,className:n=``})=>{let r=D({tickSecond:!0});return r.configured?r.locked?(0,P.jsxs)(`span`,{className:`inline-flex items-center gap-1 ${n}`,children:[(0,P.jsxs)(`span`,{className:`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-bold text-amber-800 bg-amber-50 border border-amber-200`,children:[(0,P.jsx)(h,{className:`w-3.5 h-3.5`}),(0,P.jsx)(`span`,{children:C}),(0,P.jsx)(`span`,{className:`font-mono text-[10px] text-amber-700/80`,children:`금액 가림`})]}),e&&(0,P.jsx)(`button`,{type:`button`,id:`btn-payroll-privacy-unlock`,onClick:e,className:`px-2 py-1 rounded-lg text-[11px] font-bold text-white bg-slate-900 hover:bg-slate-800 transition`,children:`잠금 해제`})]}):(0,P.jsxs)(`span`,{className:`inline-flex items-center gap-1 ${n}`,children:[(0,P.jsxs)(`span`,{className:`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-200`,children:[(0,P.jsx)(d,{className:`w-3.5 h-3.5`}),(0,P.jsx)(`span`,{children:`열람 중`}),r.settings.autoLockMinutes>0&&r.remainingMs>0&&(0,P.jsxs)(`span`,{className:`font-mono text-[10px] text-emerald-700/80`,children:[T(r.remainingMs),` 후 재잠금`]})]}),(0,P.jsx)(`button`,{type:`button`,id:`btn-payroll-privacy-lock-now`,onClick:()=>r.lockNow(`manual`),className:`px-2 py-1 rounded-lg text-[11px] font-bold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 transition`,title:`지금 바로 급여 금액을 다시 가립니다`,children:`지금 잠금`})]}):t?(0,P.jsxs)(`button`,{type:`button`,id:`btn-payroll-privacy-setup`,onClick:t,title:`급여·수당 금액을 다른 직원에게 가리는 관리자 PIN 을 설정합니다`,className:`inline-flex items-center gap-1.5 px-2 py-1 rounded-lg text-[11px] font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 border border-slate-200 transition ${n}`,children:[(0,P.jsx)(S,{className:`w-3.5 h-3.5 text-slate-500`}),(0,P.jsxs)(`span`,{children:[w,` 설정`]})]}):null},he=({children:e,onUnlocked:t,title:n,description:r,className:i=``,minHeightClassName:a=`min-h-[320px]`})=>{let{locked:o}=D();return(0,P.jsxs)(`div`,{className:`relative ${i}`,children:[(0,P.jsx)(`div`,{"aria-hidden":o,className:o?`pointer-events-none select-none blur-[6px] opacity-40 transition`:`transition`,children:e}),o&&(0,P.jsx)(`div`,{className:`absolute inset-0 z-30 flex items-start justify-center overflow-hidden rounded-xl bg-slate-100/60 backdrop-blur-[2px] p-3 ${a}`,onMouseDown:e=>e.stopPropagation(),children:(0,P.jsx)(`div`,{className:`sticky top-2 w-full`,children:(0,P.jsx)(E,{title:n,description:r,onUnlocked:t})})})]})};export{pe as a,se as c,G as d,U as f,fe as i,H as l,me as n,de as o,F as p,Q as r,Z as s,he as t,W as u};