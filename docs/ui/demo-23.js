System.register(["./runtime.js"],(function(b,J){"use strict";var c,e,u,y,k;return{setters:[j=>{c=j.r,e=j.j,u=j.R,y=j.at,k=j.au}],execute:(function(){const j=`.demo-rerank-list {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 390px;
  width: 100%;
  margin: auto;
  color: #ededee;
  font:
    500 11px/1.45 "Inter Variable",
    Inter,
    system-ui,
    sans-serif;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  text-align: left;
  & * {
    box-sizing: border-box;
  }
  & :is(button, input, select, textarea) {
    font: inherit;
    color: inherit;
    letter-spacing: inherit;
    border: 0;
    background: transparent;
    border-radius: 6px;
    padding: 4px 7px;
    min-width: 0;
  }
  & button {
    text-align: inherit;
    cursor: pointer;
    transition: background 0.15s;
  }
  & button:hover,
  & button[aria-pressed="true"] {
    background-color: #ffffff14;
    color: white;
  }
  & button:disabled {
    opacity: 0.45;
    cursor: default;
  }
  & small {
    color: #a3a3aa;
    font-size: 0.9em;
  }
  & b {
    font-weight: 620;
  }
  & svg {
    flex-shrink: 0;
  }
  & .row {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
  }
  & .end {
    margin-left: auto;
  }
  & .grow {
    flex: 1;
    min-width: 0;
  }
  & .stack {
    display: flex;
    flex-direction: column;
    gap: 7px;
  }
  & .panel {
    border: 1px solid #2c2c30;
    background: #1d1d1f;
    border-radius: 13px;
    padding: 14px;
    box-shadow: 0 3px 8px #0001;
  }
  & .tile {
    border-radius: 8px;
    background: #272729;
    border: 1px solid #313134;
    padding: 9px;
  }
  & .clip {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  @container (max-width:460px) {
    & .panel {
      padding: 10px;
    }
    & .row {
      gap: 5px;
    }
    & .mobile-stack {
      grid-template-columns: 1fr;
      display: grid;
    }
    & .wide {
      display: none;
    }
  }
}
`;function v({value:r,color:n="#419dfa",height:i=6}){return e.jsx("div",{style:{height:i,background:"#ffffff11",borderRadius:4,overflow:"hidden"},children:e.jsx("div",{style:{width:Math.min(100,r)+"%",height:"100%",background:n,transition:"width .4s"}})})}function N(r,n,i=1e3){const[t,a]=u.useState(r),[s,o]=u.useState(!0);return u.useEffect(()=>{if(s&&t<n){const d=setTimeout(()=>a(t+1),i);return()=>clearTimeout(d)}},[t,s,n,i]),[t,e.jsx("button",{onClick:()=>{t===n&&a(0),o(t===n||!s)},children:t===n?"Replay":s?"Pause":"Resume"}),a]}function S(){const[r,n]=N(1,6,1300),[i,t]=c.useState(-1),a=["Billing › Payment methods","Billing › Pending holds","Pricing","Charged twice on the 1st","Refunds","Invoices › Proration"],s=[.22,.93,.12,.98,.62,.34],o=[0,1,2,3,4,5];return r===6&&o.sort((l,d)=>s[d]-s[l]),e.jsxs("div",{className:"demo-rerank-list",children:[e.jsx("style",{children:j}),e.jsxs("div",{className:"panel stack",children:[e.jsxs("div",{className:"row",children:[e.jsx("b",{children:"⠿　Reranker"}),e.jsxs("small",{className:"end",children:["Reranking ",r,"/6"]}),n]}),e.jsx("b",{children:"⌕　Why was my card charged twice?"}),e.jsxs("div",{className:"tile stack",children:[e.jsx("small",{children:"6 chunks　　　　　　Relevance"}),o.map((l,d)=>e.jsxs("button",{className:"row","aria-pressed":i===l,onClick:()=>t(l),style:{borderTop:r===6&&d===3?"1px dashed #56bcff":"none",opacity:r===6&&d>2?.5:1},children:[d+1,e.jsxs("div",{className:"grow",children:[e.jsx("b",{children:a[l]}),e.jsx("div",{className:i===l?"":"clip",children:e.jsx("small",{children:["Add a card under Settings → Billing.","A pending hold may appear beside the charge.","Plans are billed monthly.","One charge was temporary and disappeared.","Refunds take 5–10 business days.","Mid-month upgrades add prorated charges."][l]})})]}),e.jsx("div",{style:{width:"12%"},children:e.jsx(v,{value:s[l]*100,color:l<r?"#368fdb":"#666"})}),s[l].toFixed(2)]},l))]})]})]})}b("r",Object.freeze(Object.defineProperty({__proto__:null,default:S},Symbol.toStringTag,{value:"Module"})));const C=`.demo-response-stream {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 680px;
  width: 100%;
  margin: auto;
  color: #ededee;
  font:
    500 16px/1.45 "Inter Variable",
    Inter,
    system-ui,
    sans-serif;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  text-align: left;
  & * {
    box-sizing: border-box;
  }
  & :is(button, input, select, textarea) {
    font: inherit;
    color: inherit;
    letter-spacing: inherit;
    border: 0;
    background: transparent;
    border-radius: 6px;
    padding: 4px 7px;
    min-width: 0;
  }
  & button {
    text-align: inherit;
    cursor: pointer;
    transition: background 0.15s;
  }
  & button:hover,
  & button[aria-pressed="true"] {
    background-color: #ffffff14;
    color: white;
  }
  & button:disabled {
    opacity: 0.45;
    cursor: default;
  }
  & small {
    color: #a3a3aa;
    font-size: 0.9em;
  }
  & b {
    font-weight: 620;
  }
  & svg {
    flex-shrink: 0;
  }
  & .row {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
  }
  & .end {
    margin-left: auto;
  }
  & .stack {
    display: flex;
    flex-direction: column;
    gap: 7px;
  }
  & .tile {
    border-radius: 8px;
    background: #272729;
    border: 1px solid #313134;
    padding: 9px;
  }
  & .mute {
    color: #9f9fa4;
  }
  & .blue {
    color: #59adff;
  }
  & .mark {
    color: #429bff;
    font-weight: bold;
    letter-spacing: 0;
  }

  @container (max-width:460px) {
    & .panel {
      padding: 10px;
    }
    & .row {
      gap: 5px;
    }
    & .mobile-stack {
      grid-template-columns: 1fr;
      display: grid;
    }
    & .wide {
      display: none;
    }
  }
}
`;function R(r,n,i=1e3){const[t,a]=u.useState(r),[s,o]=u.useState(!0);return u.useEffect(()=>{if(s&&t<n){const d=setTimeout(()=>a(t+1),i);return()=>clearTimeout(d)}},[t,s,n,i]),[t,e.jsx("button",{onClick:()=>{t===n&&a(0),o(t===n||!s)},children:t===n?"Replay":s?"Pause":"Resume"}),a]}function P(){const[r,n]=c.useState(""),[i,t]=c.useState(""),[a,s]=c.useState(1),[o,l]=c.useState(""),[d,w]=c.useState(!0),p="Roll the new billing page out in three steps. First, ship it behind a flag to the internal team for a week and monitor checkout completion. Next, enable it for 5% of customers. Compare errors and payment success rates against the old page. Finally, increase traffic in stages while keeping rollback available.".split(" "),[g,h]=R(20,p.length,340);return e.jsxs("div",{className:"demo-response-stream",children:[e.jsx("style",{children:C}),e.jsxs("div",{className:"stack",tabIndex:0,onKeyDown:m=>{m.key==="Escape"&&h.props.children==="Pause"&&h.props.onClick()},children:[e.jsx("div",{className:"tile end",style:{maxWidth:"80%",marginBottom:15},children:"How should we roll out the new billing page?"}),e.jsxs("div",{className:"row",children:[e.jsx("span",{className:"mark",children:"⠿"}),e.jsx("b",{children:"Atlas"}),e.jsx("span",{className:"mute",children:g===p.length?"Done":h.props.children==="Pause"?"Writing":"Stopped"})]}),e.jsxs("div",{style:{marginLeft:24},children:[p.slice(0,g).join(" "),e.jsx("span",{className:"blue",children:g<p.length?" ▏":""}),o&&e.jsxs("p",{className:"blue",children:["↳ ",o]})]}),e.jsx("div",{className:"row",style:{marginLeft:24},children:e.jsx("button",{className:"tile",onClick:h.props.onClick,children:h.props.children==="Pause"?"□ Stop　Esc":h.props.children})})]})]})}b("a",Object.freeze(Object.defineProperty({__proto__:null,default:P},Symbol.toStringTag,{value:"Module"})));const T=`.demo-review-center {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 600px;
  width: 100%;
  margin: auto;
  color: #ededee;
  font:
    500 11px/1.45 "Inter Variable",
    Inter,
    system-ui,
    sans-serif;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  text-align: left;
  & * {
    box-sizing: border-box;
  }
  & :is(button, input, select, textarea) {
    font: inherit;
    color: inherit;
    letter-spacing: inherit;
    border: 0;
    background: transparent;
    border-radius: 6px;
    padding: 4px 7px;
    min-width: 0;
  }
  & button {
    text-align: inherit;
    cursor: pointer;
    transition: background 0.15s;
  }
  & button:hover,
  & button[aria-pressed="true"] {
    background-color: #ffffff14;
    color: white;
  }
  & button:disabled {
    opacity: 0.45;
    cursor: default;
  }
  & small {
    color: #a3a3aa;
    font-size: 0.9em;
  }
  & b {
    font-weight: 620;
  }
  & svg {
    flex-shrink: 0;
  }
  & .row {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
  }
  & .wrap {
    flex-wrap: wrap;
  }
  & .stack {
    display: flex;
    flex-direction: column;
    gap: 7px;
  }
  & .panel {
    border: 1px solid #2c2c30;
    background: #1d1d1f;
    border-radius: 13px;
    padding: 14px;
    box-shadow: 0 3px 8px #0001;
  }
  & .tile {
    border-radius: 8px;
    background: #272729;
    border: 1px solid #313134;
    padding: 9px;
  }
  & .rule {
    border-top: 1px solid #353539;
    padding-top: 10px;
    margin-top: 10px;
  }
  & .strong {
    background: #eee;
    color: #17171a;
    font-weight: 600;
  }
  & .clip {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  & .tabs {
    display: flex;
    gap: 4px;
    flex-wrap: wrap;
    align-items: center;
  }
  & .grid {
    display: grid;
    gap: 8px;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  & .center {
    text-align: center;
  }

  @container (max-width:460px) {
    & .panel {
      padding: 10px;
    }
    & .row {
      gap: 5px;
    }
    & .mobile-stack {
      grid-template-columns: 1fr;
      display: grid;
    }
    & .wide {
      display: none;
    }
  }
}
`;function z({labels:r,value:n,onChange:i}){return e.jsx("div",{className:"tabs",children:r.map((t,a)=>e.jsx("button",{"aria-pressed":a===n,onClick:()=>i(a),children:t},t))})}function _(){const r=["Redline §7.2 Limitation of liability","Pay INV-2207 from Acme","Split customers.name into fields","Rotate the Stripe API keys","Refund order #4821 for Maya","Tag 14 tickets as Billing","Bump stripe-js to 4.2.1","Post release notes"],[n,i]=c.useState(r.map((x,f)=>f)),[t,a]=c.useState(0),[s,o]=c.useState(!1),[l,d]=c.useState(["Each party’s total liability is limited to fees paid in the 24 months before the claim.","Invoice for $240 due Friday.","Backfill first and last name fields.","Prepare replacement keys and verify integration.","Return $38 to the original card.","Apply the billing label to selected conversations.","Update package and run checkout tests.","Share the draft with the product team."]),w=n.filter(x=>t===0||t===1&&x===0||t===2&&[1,3,4].includes(x)),p=w[0],[g,h]=c.useState("");function m(x){p!==void 0&&(o(!1),h(x+" · "+r[p]),i([...n.filter(f=>f!==p),...x==="Skipped"?[p]:[]]))}return e.jsxs("div",{className:"demo-review-center",children:[e.jsx("style",{children:T}),e.jsxs("div",{className:"panel stack",tabIndex:0,onKeyDown:x=>{if(s)return;const f=x.key.toLowerCase();f==="e"?o(!0):["a","r","s"].includes(f)&&m({a:"Approved",r:"Rejected",s:"Skipped"}[f])},children:[e.jsxs("div",{className:"row",children:[e.jsx("b",{children:"◉ Review center"}),e.jsxs("small",{children:[8-n.length," of 8 reviewed · oldest 14m"]})]}),e.jsxs("div",{className:"rule grid mobile-stack",style:{gridTemplateColumns:"minmax(0,36%) minmax(0,1fr)"},children:[e.jsxs("div",{className:"stack",children:[e.jsx(z,{labels:["All","High risk","Unsure"],value:t,onChange:a}),w.map(x=>e.jsxs("button",{className:"clip","aria-pressed":x===p,onClick:()=>{o(!1),i([x,...n.filter(f=>f!==x)])},children:["✦　",r[x]]},x))]}),p!==void 0?e.jsxs("div",{className:"stack tile",children:[e.jsxs("b",{children:[["Legal","Finance","Data","Ops","Support","Triage","Coder","Writer"][p]," ","agent"]}),e.jsx("p",{children:r[p]}),e.jsx("small",{children:p===0?"Why · Northwind requested unlimited liability. The playbook caps it at twelve months.":"Review this proposed action before continuing."}),s?e.jsx("textarea",{autoFocus:!0,rows:4,value:l[p],onChange:x=>d(l.map((f,G)=>p===G?x.target.value:f))}):e.jsx("p",{children:l[p]}),e.jsxs("div",{className:"row wrap",children:[e.jsx("button",{className:"strong",onClick:()=>m("Approved"),children:"Approve"}),e.jsx("button",{onClick:()=>o(!s),children:s?"Save":"Edit"}),e.jsx("button",{onClick:()=>m("Rejected"),children:"Reject"}),e.jsx("button",{onClick:()=>m("Skipped"),children:"Skip"})]})]}):e.jsx("small",{children:"Queue clear"})]}),e.jsx("small",{children:g})]})]})}b("b",Object.freeze(Object.defineProperty({__proto__:null,default:_},Symbol.toStringTag,{value:"Module"})));const I=`.demo-rewind-branches {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 620px;
  width: 100%;
  margin: auto;
  color: #ededee;
  font:
    500 11px/1.45 "Inter Variable",
    Inter,
    system-ui,
    sans-serif;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  text-align: left;
  & * {
    box-sizing: border-box;
  }
  & :is(button, input, select, textarea) {
    font: inherit;
    color: inherit;
    letter-spacing: inherit;
    border: 0;
    background: transparent;
    border-radius: 6px;
    padding: 4px 7px;
    min-width: 0;
  }
  & button {
    text-align: inherit;
    cursor: pointer;
    transition: background 0.15s;
  }
  & button:hover,
  & button[aria-pressed="true"] {
    background-color: #ffffff14;
    color: white;
  }
  & button:disabled {
    opacity: 0.45;
    cursor: default;
  }
  & small {
    color: #a3a3aa;
    font-size: 0.9em;
  }
  & b {
    font-weight: 620;
  }
  & svg {
    flex-shrink: 0;
  }
  & .row {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
  }
  & .wrap {
    flex-wrap: wrap;
  }
  & .end {
    margin-left: auto;
  }
  & .grow {
    flex: 1;
    min-width: 0;
  }
  & .stack {
    display: flex;
    flex-direction: column;
    gap: 7px;
  }
  & .panel {
    border: 1px solid #2c2c30;
    background: #1d1d1f;
    border-radius: 13px;
    padding: 14px;
    box-shadow: 0 3px 8px #0001;
  }
  & .tile {
    border-radius: 8px;
    background: #272729;
    border: 1px solid #313134;
    padding: 9px;
  }
  & .rule {
    border-top: 1px solid #353539;
    padding-top: 10px;
    margin-top: 10px;
  }
  & .mute {
    color: #9f9fa4;
  }
  & .bad {
    color: #ff8478;
  }
  & .blue {
    color: #59adff;
  }
  & .chart {
    position: relative;
    background: repeating-linear-gradient(
      90deg,
      #ffffff12 0 1px,
      transparent 1px 16.667%
    );
  }

  @container (max-width:460px) {
    & .panel {
      padding: 10px;
    }
    & .row {
      gap: 5px;
    }
    & .mobile-stack {
      grid-template-columns: 1fr;
      display: grid;
    }
    & .wide {
      display: none;
    }
  }
}
`;function $({value:r,color:n="#419dfa",height:i=6}){return e.jsx("div",{style:{height:i,background:"#ffffff11",borderRadius:4,overflow:"hidden"},children:e.jsx("div",{style:{width:Math.min(100,r)+"%",height:"100%",background:n,transition:"width .4s"}})})}function A(r,n,i=1e3){const[t,a]=u.useState(r),[s,o]=u.useState(!0);return u.useEffect(()=>{if(s&&t<n){const d=setTimeout(()=>a(t+1),i);return()=>clearTimeout(d)}},[t,s,n,i]),[t,e.jsx("button",{onClick:()=>{t===n&&a(0),o(t===n||!s)},children:t===n?"Replay":s?"Pause":"Resume"}),a]}function O(){const[r,n,i]=A(23,33),[t,a]=c.useState(1);return e.jsxs("div",{className:"demo-rewind-branches",children:[e.jsx("style",{children:I}),e.jsxs("div",{className:"panel stack",children:[e.jsxs("div",{className:"row wrap",children:[e.jsx("b",{children:"↶　Migrate billing to Stripe v2"}),e.jsxs("small",{children:["Attempt ",t+1]}),e.jsxs("span",{className:"end",children:["0:",r," / 0:33"]}),n]}),e.jsxs("div",{className:"chart stack rule",style:{minHeight:165},children:[e.jsx("small",{children:"0:00　　　　　 0:10　　　　　 0:20　　　　　　 0:30"}),e.jsx("b",{children:"⠿ Attempt 1"}),e.jsxs("div",{className:"row wrap",children:[["Read schema","Write migration","Run migration","Drop old table"].map((s,o)=>e.jsx("button",{className:o<2?"blue tile":"mute tile",onClick:()=>{a(t+1),i(5+o*6)},children:s},s)),e.jsx("small",{className:"bad",children:"× 12 tests fail"})]}),e.jsxs("div",{style:{marginLeft:"37%",color:"#c78bff"},children:["╰── Attempt ",t+1,e.jsx("div",{className:"tile",children:r<20?"Add backfill":r<33?"Run migration":"✓ Tests passed"})]}),e.jsx("div",{style:{position:"absolute",left:r/40*100+"%",height:"100%",borderLeft:"1px solid #438ad1",pointerEvents:"none"}})]}),e.jsxs("div",{className:"tile stack",children:[e.jsx("small",{children:"Context　200k window"}),[49,46,t>1?38:0].map((s,o)=>e.jsxs("div",{className:"row",children:["⠿ Attempt ",o+1,e.jsx("div",{className:"grow",children:e.jsx($,{value:s/2,color:o?"#8766a5":"#428fcd"})}),s,"k"]},o))]})]})]})}b("c",Object.freeze(Object.defineProperty({__proto__:null,default:O},Symbol.toStringTag,{value:"Module"})));const M=`.demo-root-cause-tree {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 600px;
  width: 100%;
  margin: auto;
  color: #ededee;
  font:
    500 12px/1.45 "Inter Variable",
    Inter,
    system-ui,
    sans-serif;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  text-align: left;
  & * {
    box-sizing: border-box;
  }
  & :is(button, input, select, textarea) {
    font: inherit;
    color: inherit;
    letter-spacing: inherit;
    border: 0;
    background: transparent;
    border-radius: 6px;
    padding: 4px 7px;
    min-width: 0;
  }
  & button {
    text-align: inherit;
    cursor: pointer;
    transition: background 0.15s;
  }
  & button:hover,
  & button[aria-pressed="true"] {
    background-color: #ffffff14;
    color: white;
  }
  & button:disabled {
    opacity: 0.45;
    cursor: default;
  }
  & small {
    color: #a3a3aa;
    font-size: 0.9em;
  }
  & b {
    font-weight: 620;
  }
  & svg {
    flex-shrink: 0;
  }
  & .row {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
  }
  & .end {
    margin-left: auto;
  }
  & .stack {
    display: flex;
    flex-direction: column;
    gap: 7px;
  }
  & .tile {
    border-radius: 8px;
    background: #272729;
    border: 1px solid #313134;
    padding: 9px;
  }
  & .mute {
    color: #9f9fa4;
  }
  & .bad {
    color: #ff8478;
  }
  & .grid {
    display: grid;
    gap: 8px;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  & .node {
    padding: 10px;
    border: 1px solid #303034;
    border-radius: 9px;
    background: #1c1c1f;
    box-shadow: 0 2px 3px #0002;
  }
  & .node {
    overflow-wrap: anywhere;
  }
  @container (max-width:460px) {
    & .panel {
      padding: 10px;
    }
    & .row {
      gap: 5px;
    }
    & .mobile-stack {
      grid-template-columns: 1fr;
      display: grid;
    }
    & .wide {
      display: none;
    }
  }
}
`;function E({paths:r}){return e.jsx("svg",{"aria-hidden":"true",viewBox:"0 0 100 100",preserveAspectRatio:"none",style:{position:"absolute",inset:0,width:"100%",height:"100%",zIndex:-1},children:r.map(([n,i,t,a,s="#388ad2",o=1],l)=>e.jsx("path",{d:`M${n} ${i} C${(n+t)/2} ${i},${(n+t)/2} ${a},${t} ${a}`,vectorEffect:"non-scaling-stroke",stroke:s,strokeWidth:o,fill:"none"},l))})}function B(){const[r,n]=c.useState(0),i=["Coupon ignored","Stripe errors","Stale fixtures","Sent as amount","Cart drops it"],t=["Inspect how the discount is calculated.","No errors in the payment log.","Prices match the latest fixtures.","Coupon percentage was passed as a fixed amount.","Cart total includes the discount."];return e.jsxs("div",{className:"demo-root-cause-tree",children:[e.jsx("style",{children:M}),e.jsxs("div",{className:"stack",children:[e.jsxs("div",{className:"row",children:[e.jsx("b",{children:"⚯　Root cause"}),e.jsxs("small",{className:"end",children:[r===3?"Cause confirmed":"Investigating","　5 hypotheses · 2 ruled out"]})]}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(3,minmax(0,1fr))",gap:"40px 4%",isolation:"isolate",position:"relative"},children:[e.jsx(E,{paths:[[50,18,16,50],[50,18,50,50,"#666"],[50,18,85,50,"#666"],[16,50,16,84],[16,50,50,84,"#666"]]}),e.jsxs("div",{className:"node stack",style:{gridColumn:2},children:[e.jsx("b",{children:"Checkout tests failing"}),e.jsx("small",{children:"checkout.test.ts"}),e.jsx("span",{className:"bad",children:"Failed 4 of 12"})]}),i.map((a,s)=>e.jsxs("button",{className:"node stack",style:{gridColumn:s%3+1,padding:9},"aria-pressed":r===s,onClick:()=>n(s),children:[a,e.jsx("small",{children:["coupon.ts","stripe.log","prices.json","coupon.ts","total.ts"][s]}),e.jsx("span",{className:s===3?"bad":"mute",children:s===3?"● Root cause":s===0||s===4?"Checking":"× Ruled out"})]},a))]}),e.jsx("div",{className:"tile",children:t[r]})]})]})}b("d",Object.freeze(Object.defineProperty({__proto__:null,default:B},Symbol.toStringTag,{value:"Module"})));const W=`.demo-run-controls {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 525px;
  width: 100%;
  margin: auto;
  color: #ededee;
  font:
    500 14px/1.45 "Inter Variable",
    Inter,
    system-ui,
    sans-serif;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  text-align: left;
  & * {
    box-sizing: border-box;
  }
  & :is(button, input, select, textarea) {
    font: inherit;
    color: inherit;
    letter-spacing: inherit;
    border: 0;
    background: transparent;
    border-radius: 6px;
    padding: 4px 7px;
    min-width: 0;
  }
  & button {
    text-align: inherit;
    cursor: pointer;
    transition: background 0.15s;
  }
  & button:hover,
  & button[aria-pressed="true"] {
    background-color: #ffffff14;
    color: white;
  }
  & button:disabled {
    opacity: 0.45;
    cursor: default;
  }
  & small {
    color: #a3a3aa;
    font-size: 0.9em;
  }
  & b {
    font-weight: 620;
  }
  & svg {
    flex-shrink: 0;
  }
  & .row {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
  }
  & .wrap {
    flex-wrap: wrap;
  }
  & .end {
    margin-left: auto;
  }
  & .stack {
    display: flex;
    flex-direction: column;
    gap: 7px;
  }
  & .panel {
    border: 1px solid #2c2c30;
    background: #1d1d1f;
    border-radius: 13px;
    padding: 14px;
    box-shadow: 0 3px 8px #0001;
  }
  & .tile {
    border-radius: 8px;
    background: #272729;
    border: 1px solid #313134;
    padding: 9px;
  }
  & .mute {
    color: #9f9fa4;
  }
  & .blue {
    color: #59adff;
  }
  & .tabs {
    display: flex;
    gap: 4px;
    flex-wrap: wrap;
    align-items: center;
  }
  & .mark {
    color: #429bff;
    font-weight: bold;
    letter-spacing: 0;
  }

  @container (max-width:460px) {
    & .panel {
      padding: 10px;
    }
    & .row {
      gap: 5px;
    }
    & .mobile-stack {
      grid-template-columns: 1fr;
      display: grid;
    }
    & .wide {
      display: none;
    }
  }
}
`;function L({labels:r,value:n,onChange:i}){return e.jsx("div",{className:"tabs",children:r.map((t,a)=>e.jsx("button",{"aria-pressed":a===n,onClick:()=>i(a),children:t},t))})}function D(r,n,i=1e3){const[t,a]=u.useState(r),[s,o]=u.useState(!0);return u.useEffect(()=>{if(s&&t<n){const d=setTimeout(()=>a(t+1),i);return()=>clearTimeout(d)}},[t,s,n,i]),[t,e.jsx("button",{onClick:()=>{t===n&&a(0),o(t===n||!s)},children:t===n?"Replay":s?"Pause":"Resume"}),a]}function F(){const[r,n]=c.useState(""),[i,t]=c.useState("Add a short FAQ at the end"),[a,s]=c.useState(1),[o,l]=c.useState(""),[d,w]=c.useState(!0),p="Subject — Meet the new dashboard. Hi team, starting Monday every run, its cost and anything waiting on your review live on one page. Open it from the sidebar, pin the views you use most and tell us what is missing in #feedback. Thanks for testing the beta with us.".split(" "),[g,h]=D(33,p.length,340);return e.jsxs("div",{className:"demo-run-controls",children:[e.jsx("style",{children:W}),e.jsxs("div",{className:"panel stack",tabIndex:0,onKeyDown:m=>{m.key==="Escape"&&h.props.children==="Pause"&&h.props.onClick()},children:[e.jsx("div",{className:"tile end",style:{maxWidth:"80%",marginBottom:15},children:"Draft the launch email for the new dashboard – friendly, under 120 words, no jargon."}),e.jsxs("div",{className:"row",children:[e.jsx("span",{className:"mark",children:"⠿"}),e.jsx("b",{children:"Launch writer"}),e.jsx("span",{className:"mute",children:g===p.length?"Done":h.props.children==="Pause"?"Writing":"Stopped"})]}),e.jsxs("div",{style:{marginLeft:24},children:[p.slice(0,g).join(" "),e.jsx("span",{className:"blue",children:g<p.length?" ▏":""}),o&&e.jsxs("p",{className:"blue",children:["↳ ",o]})]}),e.jsxs("div",{className:"tile stack",children:[i&&e.jsxs("div",{className:"row",children:[i,e.jsx("button",{className:"end",onClick:()=>t(""),children:"Next ×"})]}),e.jsx("input",{placeholder:"Steer the agent, or queue what’s next…",value:r,onChange:m=>n(m.target.value),onKeyDown:m=>{m.key==="Enter"&&r&&(l(r),n(""))}}),e.jsxs("div",{className:"row wrap",children:[e.jsx(L,{labels:["Chat","Act"],value:a,onChange:s}),e.jsx("button",{onClick:()=>w(!d),children:d?"Ask first":"Auto"}),r&&e.jsx("button",{onClick:()=>{t(r),n("")},children:"Queue"}),e.jsxs("small",{className:"end",children:[Math.round(g*100/p.length),"%"]}),e.jsx("button",{className:"tile",onClick:h.props.onClick,children:h.props.children==="Pause"?"□ Stop　Esc":h.props.children})]})]})]})]})}b("e",Object.freeze(Object.defineProperty({__proto__:null,default:F},Symbol.toStringTag,{value:"Module"})));const V=`.demo-run-transit {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 470px;
  width: 100%;
  margin: auto;
  color: #ededee;
  font:
    500 13px/1.45 "Inter Variable",
    Inter,
    system-ui,
    sans-serif;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  text-align: left;
  & * {
    box-sizing: border-box;
  }
  & :is(button, input, select, textarea) {
    font: inherit;
    color: inherit;
    letter-spacing: inherit;
    border: 0;
    background: transparent;
    border-radius: 6px;
    padding: 4px 7px;
    min-width: 0;
  }
  & button {
    text-align: inherit;
    cursor: pointer;
    transition: background 0.15s;
  }
  & button:hover,
  & button[aria-pressed="true"] {
    background-color: #ffffff14;
    color: white;
  }
  & button:disabled {
    opacity: 0.45;
    cursor: default;
  }
  & small {
    color: #a3a3aa;
    font-size: 0.9em;
  }
  & b {
    font-weight: 620;
  }
  & svg {
    flex-shrink: 0;
  }
  & .row {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
  }
  & .end {
    margin-left: auto;
  }
  & .grow {
    flex: 1;
    min-width: 0;
  }
  & .stack {
    display: flex;
    flex-direction: column;
    gap: 7px;
  }
  & .panel {
    border: 1px solid #2c2c30;
    background: #1d1d1f;
    border-radius: 13px;
    padding: 14px;
    box-shadow: 0 3px 8px #0001;
  }
  & .rule {
    border-top: 1px solid #353539;
    padding-top: 10px;
    margin-top: 10px;
  }
  & .center {
    text-align: center;
  }
  & .node {
    padding: 10px;
    border: 1px solid #303034;
    border-radius: 9px;
    background: #1c1c1f;
    box-shadow: 0 2px 3px #0002;
  }

  @container (max-width:460px) {
    & .panel {
      padding: 10px;
    }
    & .row {
      gap: 5px;
    }
    & .mobile-stack {
      grid-template-columns: 1fr;
      display: grid;
    }
    & .wide {
      display: none;
    }
  }
}
`;function H({value:r,color:n="#419dfa",height:i=6}){return e.jsx("div",{style:{height:i,background:"#ffffff11",borderRadius:4,overflow:"hidden"},children:e.jsx("div",{style:{width:Math.min(100,r)+"%",height:"100%",background:n,transition:"width .4s"}})})}function q(r,n,i=1e3){const[t,a]=u.useState(r),[s,o]=u.useState(!0);return u.useEffect(()=>{if(s&&t<n){const d=setTimeout(()=>a(t+1),i);return()=>clearTimeout(d)}},[t,s,n,i]),[t,e.jsx("button",{onClick:()=>{t===n&&a(0),o(t===n||!s)},children:t===n?"Replay":s?"Pause":"Resume"}),a]}function K(){const[r,n]=c.useState(!1),[i,t]=q(380,700,1e3),a=700-i;return e.jsxs("div",{className:"demo-run-transit",children:[e.jsx("style",{children:V}),e.jsxs("div",{className:"panel",style:{padding:0,background:"#242426"},children:[e.jsxs("div",{className:"row",style:{padding:"9px 12px"},children:[e.jsx(y,{size:16,color:"#44bfff"}),e.jsx("b",{children:"Customer migration"}),e.jsx("button",{className:"node end","aria-expanded":r,onClick:()=>n(!r),children:r?"Close ×":"Open →"})]}),e.jsxs("div",{className:"panel stack",style:{minHeight:142,justifyContent:"center"},children:[e.jsxs("div",{className:"row",children:[e.jsxs("div",{children:[e.jsx("b",{children:"Postgres"}),e.jsx("br",{}),e.jsx("small",{children:"prod-eu-1"})]}),e.jsx("span",{className:"grow",style:{borderTop:"1px solid #444"}}),e.jsxs("small",{children:["ETA · ",Math.floor(a/60),"m ",a%60,"s"]}),e.jsx("span",{className:"grow",style:{borderTop:"1px solid #444"}}),e.jsxs("div",{children:[e.jsx("b",{children:"Supabase"}),e.jsx("br",{}),e.jsx("small",{children:"eu-central-1"})]})]}),e.jsxs("div",{style:{position:"relative",marginTop:10},children:[e.jsx(H,{value:i/7,height:22,color:"linear-gradient(110deg,#169bcf,#8fcfff,#3497ff)"}),e.jsx("span",{style:{position:"absolute",left:"max(0%,calc("+i/7+"% - 18px))",top:1},children:"⠿"})]}),r&&e.jsxs("div",{className:"rule",children:[i*100," / 70,000 customers　",t]})]})]})]})}b("f",Object.freeze(Object.defineProperty({__proto__:null,default:K},Symbol.toStringTag,{value:"Module"})));const Q=`.demo-run-window {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 470px;
  width: 100%;
  margin: auto;
  color: #ededee;
  font:
    500 13px/1.45 "Inter Variable",
    Inter,
    system-ui,
    sans-serif;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  text-align: left;
  & * {
    box-sizing: border-box;
  }
  & :is(button, input, select, textarea) {
    font: inherit;
    color: inherit;
    letter-spacing: inherit;
    border: 0;
    background: transparent;
    border-radius: 6px;
    padding: 4px 7px;
    min-width: 0;
  }
  & button {
    text-align: inherit;
    cursor: pointer;
    transition: background 0.15s;
  }
  & button:hover,
  & button[aria-pressed="true"] {
    background-color: #ffffff14;
    color: white;
  }
  & button:disabled {
    opacity: 0.45;
    cursor: default;
  }
  & small {
    color: #a3a3aa;
    font-size: 0.9em;
  }
  & b {
    font-weight: 620;
  }
  & svg {
    flex-shrink: 0;
  }
  & .row {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
  }
  & .end {
    margin-left: auto;
  }
  & .stack {
    display: flex;
    flex-direction: column;
    gap: 7px;
  }
  & .panel {
    border: 1px solid #2c2c30;
    background: #1d1d1f;
    border-radius: 13px;
    padding: 14px;
    box-shadow: 0 3px 8px #0001;
  }
  & .rule {
    border-top: 1px solid #353539;
    padding-top: 10px;
    margin-top: 10px;
  }
  & .chart {
    position: relative;
    background: repeating-linear-gradient(
      90deg,
      #ffffff12 0 1px,
      transparent 1px 16.667%
    );
  }
  & .center {
    text-align: center;
  }
  & .node {
    padding: 10px;
    border: 1px solid #303034;
    border-radius: 9px;
    background: #1c1c1f;
    box-shadow: 0 2px 3px #0002;
  }

  @container (max-width:460px) {
    & .panel {
      padding: 10px;
    }
    & .row {
      gap: 5px;
    }
    & .mobile-stack {
      grid-template-columns: 1fr;
      display: grid;
    }
    & .wide {
      display: none;
    }
  }
}
`;function U(){const[r,n]=c.useState(!1),[i,t]=c.useState(30),[a,s]=c.useState(60),o=62;function l(d){let w=510+d;return String(Math.floor(w/60)).padStart(2,"0")+":"+String(w%60).padStart(2,"0")}return e.jsxs("div",{className:"demo-run-window",children:[e.jsx("style",{children:Q}),e.jsxs("div",{className:"panel",style:{padding:0,background:"#242426"},children:[e.jsxs("div",{className:"row",style:{padding:"9px 12px"},children:[e.jsx(k,{size:16,color:"#ff6456"}),e.jsx("b",{children:"Nightly reindex"}),e.jsx("button",{className:"node end","aria-expanded":r,onClick:()=>n(!r),children:r?"Close ×":"Open →"})]}),e.jsxs("div",{className:"panel stack",style:{minHeight:142,justifyContent:"center"},children:[e.jsxs("div",{className:"row",style:{justifyContent:"space-between"},children:[e.jsx("small",{children:"08:30"}),e.jsx("b",{children:l(i)}),e.jsx("b",{children:l(i+a)}),e.jsx("small",{children:"11:30"})]}),e.jsxs("div",{className:"chart",style:{height:38,backgroundColor:"#262628"},children:[e.jsx("div",{style:{position:"absolute",left:i/1.8+"%",width:a/1.8+"%",background:"linear-gradient(110deg,#fd6db5,#8a3539)",borderRadius:7,lineHeight:"38px",overflow:"hidden",whiteSpace:"nowrap",textAlign:"center"},children:"⠿ Indexer　▏"}),e.jsx("input",{"aria-label":"Window start",type:"range",min:0,max:180-a,value:i,onChange:d=>t(+d.target.value),style:{position:"absolute",inset:0,width:"100%",height:"100%",opacity:0,cursor:"grab"}}),e.jsx("div",{style:{position:"absolute",left:o/1.8+"%",height:"100%",borderLeft:"2px solid white",pointerEvents:"none"}})]}),e.jsxs("div",{className:"row",children:["Reindex search · ",a,"m"," ",e.jsx("span",{className:"end",style:{color:"#fb62b3"},children:o<i?"Scheduled":o>=i+a?"Finished":"Running · "+(i+a-o)+"m left"})]}),r&&e.jsx("div",{className:"rule",children:e.jsxs("label",{children:["Duration",e.jsx("input",{type:"range",min:"15",max:180-i,step:1,value:a,onChange:d=>s(+d.target.value)})]})})]})]})]})}b("g",Object.freeze(Object.defineProperty({__proto__:null,default:U},Symbol.toStringTag,{value:"Module"})))})}}));
