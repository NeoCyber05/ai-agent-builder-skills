System.register(["./runtime.js"],(function(k,be){"use strict";var m,e,A,D,S;return{setters:[y=>{m=y.r,e=y.j,A=y.a6,D=y.az,S=y.X}],execute:(function(){const y=["#44adff","#b282ff","#f451a5","#ffad4f","#3bcbba","#65d593","#f77961","#8e97ff"];function T({children:a,color:n="#b5b5bb"}){return e.jsx("span",{className:"chip",style:{color:n,background:n+"1a"},children:a})}function _({i:a=0}){return e.jsx("span",{className:"mark",style:{color:y[a%y.length]}})}const C=[["Read files and docs",""],["Draft emails",""],["Update CRM records","Risky"],["Send emails","Risky"],["Delete files","Destructive"],["Spend money","Destructive"]];function O(){const[a,n]=m.useState(1),l=[0,2,5][a];return e.jsxs("div",{className:"local-autonomy-dial",children:[e.jsx("style",{children:B}),e.jsxs("div",{className:"surface",children:[e.jsxs("div",{className:"line head",children:[e.jsx(_,{}),e.jsxs("div",{children:[e.jsx("b",{children:"Sales agent"}),e.jsx("br",{}),e.jsx("small",{children:"What it may do without asking you"})]})]}),e.jsx("div",{className:"cols",children:["Always ask","If risky","Full auto"].map((s,o)=>e.jsx("button",{type:"button","aria-pressed":o===a,onClick:()=>n(o),children:s},s))}),[C.slice(0,l),C.slice(l)].map((s,o)=>e.jsxs("div",{className:"foot",children:[e.jsxs("small",{children:[o?"Asks you first":"Runs on its own","　",s.length]}),s.map(([u,d])=>e.jsxs("div",{className:"line item",children:[e.jsx(_,{i:C.findIndex(c=>c[0]===u)+1}),u," ",d&&e.jsx(T,{color:d==="Risky"?y[3]:y[6],children:d}),u==="Spend money"&&e.jsx(A,{size:"1em",className:"end"})]},u))]},o))]})]})}const B=`.local-autonomy-dial {
  width: 100%;
  max-width: 360px;
  margin: auto;
  container-type: inline-size;
  font:
    500 12px/1.4 "Inter Variable",
    Inter,
    Arial,
    sans-serif;
  letter-spacing: -0.022em;
  color: #ececef;
  color-scheme: dark;
  text-align: left;
  --line: #343438;
  --shade: #2b2b2e;
  --gray: #a0a0a6;
  --blue: #57b3ff;
  --green: #64d991;
  --orange: #ffb347;
  --red: #f37077;
  * {
    box-sizing: border-box;
    min-width: 0;
  }
  .surface {
    background: #1d1d20;
    border-radius: 1em;
    padding: 1em;
    border: 1px solid #29292d;
    overflow-wrap: anywhere;
  }
  button,
  input,
  select,
  textarea {
    font: inherit;
    letter-spacing: inherit;
    color: inherit;
    border: none;
    background: transparent;
    padding: 0;
    text-align: inherit;
  }
  button,
  select {
    cursor: pointer;
    border-radius: 0.45em;
  }
  button:enabled:hover,
  button[aria-pressed="true"] {
    background-color: #ffffff12;
    color: white;
  }
  button:disabled {
    opacity: 0.52;
  }
  button:focus-visible,
  input:focus-visible {
    outline: 2px solid var(--blue);
  }
  input:not([type="checkbox"]),
  textarea,
  select {
    background: var(--shade);
    padding: 0.45em 0.7em;
    border-radius: 0.5em;
  }
  svg {
    flex-shrink: 0;
  }
  b,
  strong {
    font-weight: 620;
  }
  small {
    font-size: 0.87em;
    color: var(--gray);
  }
  .line {
    display: flex;
    align-items: center;
    gap: 0.6em;
  }
  .end {
    margin-left: auto;
  }
  .chip,
  code,
  kbd {
    display: inline-flex;
    align-items: center;
    gap: 0.4em;
    padding: 0.2em 0.5em;
    border-radius: 0.4em;
    background: var(--shade);
    font-size: 0.88em;
  }
  .cta,
  .cta:enabled:hover {
    background: #f2f2f3;
    color: #151518;
    padding: 0.5em 0.85em;
    font-weight: 600;
  }
  .item {
    width: 100%;
    padding: 0.45em 0.2em;
  }
  .foot {
    border-top: 1px solid var(--line);
    margin-top: 0.8em;
    padding-top: 0.85em;
  }
  .head {
    margin-bottom: 0.85em;
  }
  .meter i {
    display: block;
    height: 100%;
    border-radius: inherit;
  }
  .cols {
    display: grid;
    grid-template-columns: repeat(var(--columns, 3), minmax(0, 1fr));
    gap: 0.8em;
  }
  .mark {
    display: inline-block;
    flex-shrink: 0;
    width: 0.68em;
    height: 0.68em;
    border-radius: 2px;
    background: currentColor;
  }
  @container (max-width:440px) {
    .surface {
      font-size: min(12px, 4cqw);
      padding: 0.8em;
    }
    .line {
      gap: 0.4em;
    }
    .cols {
      gap: 0.4em;
    }
  }
  .cols {
    background: #262629;
    padding: 0.25em;
    border-radius: 0.5em;
  }
  .cols button {
    text-align: center;
    padding: 0.4em;
    font-size: 0.92em;
  }
  .cols button[aria-pressed="true"] {
    background: #19191b;
  }
}
`;k("a",Object.freeze(Object.defineProperty({__proto__:null,default:O},Symbol.toStringTag,{value:"Module"})));const $=["#44adff","#b282ff","#f451a5","#ffad4f","#3bcbba","#65d593","#f77961","#8e97ff"];function W({i:a=0}){return e.jsx("span",{className:"mark",style:{color:$[a%$.length]}})}const q=[["Ingest pipeline","Answered: Kafka · deploying to staging"],["Weekly report","Answered: the whole team · sent"],["Billing sync","Retried · synced all 3,900 invoices"],["Auth refactor","Opened PR #482 · on staging"],["Usage page","Shipped to Northwind"],["Support inbox","Answered 14 tickets"],["Search reindex","Indexed 7,800 records"],["Docs","Published release notes"]];function E(){const[a,n]=m.useState(-1),[l,s]=m.useState(!1),[o,u]=m.useState(!1);return e.jsxs("div",{className:"local-away-summary",children:[e.jsx("style",{children:L}),e.jsxs("div",{className:"surface",children:[e.jsxs("div",{className:"line",children:[e.jsx("b",{children:"While you were away"}),e.jsx("span",{className:"fade",children:"· 2h 14m"}),e.jsxs("button",{type:"button",className:"end",onClick:()=>u(!o),children:[e.jsx(W,{})," 8 done ",o?"⌄":""]})]}),!o&&e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"foot",children:q.slice(0,l?8:5).map(([d,c],i)=>e.jsxs("div",{className:"line item",children:[e.jsx(D,{color:"#44afff",size:"1.1em"}),e.jsxs("div",{className:"fill",children:[e.jsx("b",{children:d}),e.jsx("div",{className:"fade",children:c}),a===i&&e.jsxs("small",{children:["Run #",482-i," · Completed ",i*12+5," minutes ago"]})]}),e.jsx("button",{type:"button",onClick:()=>n(i===a?-1:i),children:a===i?"Close":"Open"})]},d))}),e.jsxs("div",{className:"line foot",children:[e.jsxs("button",{type:"button",onClick:()=>s(!l),children:[l?"Show less":"Show 3 more"," ⌄"]}),e.jsx("button",{type:"button",className:"end",onClick:()=>u(!0),children:"✓ Got it"})]})]})]})]})}const L=`.local-away-summary {
  width: 100%;
  max-width: 635px;
  margin: auto;
  container-type: inline-size;
  font:
    500 14px/1.4 "Inter Variable",
    Inter,
    Arial,
    sans-serif;
  letter-spacing: -0.022em;
  color: #ececef;
  color-scheme: dark;
  text-align: left;
  --line: #343438;
  --shade: #2b2b2e;
  --gray: #a0a0a6;
  --blue: #57b3ff;
  --green: #64d991;
  --orange: #ffb347;
  --red: #f37077;
  * {
    box-sizing: border-box;
    min-width: 0;
  }
  .surface {
    background: #1d1d20;
    border-radius: 1em;
    padding: 1em;
    border: 1px solid #29292d;
    overflow-wrap: anywhere;
  }
  button,
  input,
  select,
  textarea {
    font: inherit;
    letter-spacing: inherit;
    color: inherit;
    border: none;
    background: transparent;
    padding: 0;
    text-align: inherit;
  }
  button,
  select {
    cursor: pointer;
    border-radius: 0.45em;
  }
  button:enabled:hover,
  button[aria-pressed="true"] {
    background-color: #ffffff12;
    color: white;
  }
  button:disabled {
    opacity: 0.52;
  }
  button:focus-visible,
  input:focus-visible {
    outline: 2px solid var(--blue);
  }
  input:not([type="checkbox"]),
  textarea,
  select {
    background: var(--shade);
    padding: 0.45em 0.7em;
    border-radius: 0.5em;
  }
  svg {
    flex-shrink: 0;
  }
  b,
  strong {
    font-weight: 620;
  }
  small {
    font-size: 0.87em;
    color: var(--gray);
  }
  .line {
    display: flex;
    align-items: center;
    gap: 0.6em;
  }
  .fill {
    flex: 1;
  }
  .end {
    margin-left: auto;
  }
  .fade {
    color: var(--gray);
  }
  .chip,
  code,
  kbd {
    display: inline-flex;
    align-items: center;
    gap: 0.4em;
    padding: 0.2em 0.5em;
    border-radius: 0.4em;
    background: var(--shade);
    font-size: 0.88em;
  }
  .cta,
  .cta:enabled:hover {
    background: #f2f2f3;
    color: #151518;
    padding: 0.5em 0.85em;
    font-weight: 600;
  }
  .item {
    width: 100%;
    padding: 0.45em 0.2em;
  }
  .foot {
    border-top: 1px solid var(--line);
    margin-top: 0.8em;
    padding-top: 0.85em;
  }
  .meter i {
    display: block;
    height: 100%;
    border-radius: inherit;
  }
  .cols {
    display: grid;
    grid-template-columns: repeat(var(--columns, 3), minmax(0, 1fr));
    gap: 0.8em;
  }
  .mark {
    display: inline-block;
    flex-shrink: 0;
    width: 0.68em;
    height: 0.68em;
    border-radius: 2px;
    background: currentColor;
  }
  @container (max-width:440px) {
    .surface {
      font-size: min(14px, 4cqw);
      padding: 0.8em;
    }
    .line {
      gap: 0.4em;
    }
    .cols {
      gap: 0.4em;
    }
  }
}
`;k("b",Object.freeze(Object.defineProperty({__proto__:null,default:E},Symbol.toStringTag,{value:"Module"})));const v=["#44adff","#b282ff","#f451a5","#ffad4f","#3bcbba","#65d593","#f77961","#8e97ff"];function V({children:a,color:n="#b5b5bb"}){return e.jsx("span",{className:"chip",style:{color:n,background:n+"1a"},children:a})}function Y({i:a=0}){return e.jsx("span",{className:"mark",style:{color:v[a%v.length]}})}function F({children:a,close:n}){return e.jsxs("div",{className:"foot line",role:"status",children:[e.jsx("span",{className:"fill",children:a}),e.jsx("button",{type:"button","aria-label":"Close details",onClick:n,children:e.jsx(S,{size:"1.2em"})})]})}const R=[["AI Act overview","+18"],["#legal – are support bots minimal risk?","−13"],["Commission Q&A on the AI Act.pdf","+16"],["support-bot · model setup","−7"],["Law firm memo on customer-facing bots","+18"],["LEGAL-112 · Chatbot risk review","+6"],["Yes · 88%",""]];function G(){const[a,n]=m.useState(-1);return e.jsxs("div",{className:"local-belief-trail",children:[e.jsx("style",{children:U}),e.jsxs("div",{className:"surface",children:[e.jsxs("div",{className:"line head",children:[e.jsx("b",{children:"Belief trail"}),e.jsx("span",{className:"fade fill",children:"Does the AI Act apply to our support chatbot?"}),e.jsx(V,{color:"#71acff",children:"Yes · 88%"})]}),e.jsx("small",{children:"No　　　 Yes"}),R.map(([l,s],o)=>e.jsxs("button",{type:"button",className:"line item",onClick:()=>n(o),children:[e.jsx("span",{className:"trail",children:e.jsx("i",{style:{left:[57,47,62,55,69,79,79][o]+"%",background:s.startsWith("−")?v[2]:v[0]}})}),e.jsx(Y,{})," ",e.jsx("span",{className:"fade",children:o===6?"concluded":"read"}),e.jsx("span",{className:"chip",children:l}),e.jsx("span",{className:"end",style:{color:s.startsWith("−")?v[2]:v[0]},children:s})]},l)),a>=0&&e.jsxs(F,{close:()=>n(-1),children:[R[a][0]," · Confidence after this step"," ",[68,55,71,64,82,88,88][a],"%"]})]})]})}const U=`.local-belief-trail {
  width: 100%;
  max-width: 682px;
  margin: auto;
  container-type: inline-size;
  font:
    500 14px/1.4 "Inter Variable",
    Inter,
    Arial,
    sans-serif;
  letter-spacing: -0.022em;
  color: #ececef;
  color-scheme: dark;
  text-align: left;
  --line: #343438;
  --shade: #2b2b2e;
  --gray: #a0a0a6;
  --blue: #57b3ff;
  --green: #64d991;
  --orange: #ffb347;
  --red: #f37077;
  * {
    box-sizing: border-box;
    min-width: 0;
  }
  .surface {
    background: #1d1d20;
    border-radius: 1em;
    padding: 1em;
    border: 1px solid #29292d;
    overflow-wrap: anywhere;
  }
  button,
  input,
  select,
  textarea {
    font: inherit;
    letter-spacing: inherit;
    color: inherit;
    border: none;
    background: transparent;
    padding: 0;
    text-align: inherit;
  }
  button,
  select {
    cursor: pointer;
    border-radius: 0.45em;
  }
  button:enabled:hover,
  button[aria-pressed="true"] {
    background-color: #ffffff12;
    color: white;
  }
  button:disabled {
    opacity: 0.52;
  }
  button:focus-visible,
  input:focus-visible {
    outline: 2px solid var(--blue);
  }
  input:not([type="checkbox"]),
  textarea,
  select {
    background: var(--shade);
    padding: 0.45em 0.7em;
    border-radius: 0.5em;
  }
  svg {
    flex-shrink: 0;
  }
  b,
  strong {
    font-weight: 620;
  }
  small {
    font-size: 0.87em;
    color: var(--gray);
  }
  .line {
    display: flex;
    align-items: center;
    gap: 0.6em;
  }
  .fill {
    flex: 1;
  }
  .end {
    margin-left: auto;
  }
  .fade {
    color: var(--gray);
  }
  .blue {
    color: var(--blue);
  }
  .chip,
  code,
  kbd {
    display: inline-flex;
    align-items: center;
    gap: 0.4em;
    padding: 0.2em 0.5em;
    border-radius: 0.4em;
    background: var(--shade);
    font-size: 0.88em;
  }
  .cta,
  .cta:enabled:hover {
    background: #f2f2f3;
    color: #151518;
    padding: 0.5em 0.85em;
    font-weight: 600;
  }
  .item {
    width: 100%;
    padding: 0.45em 0.2em;
  }
  .foot {
    border-top: 1px solid var(--line);
    margin-top: 0.8em;
    padding-top: 0.85em;
  }
  .head {
    margin-bottom: 0.85em;
  }
  .meter i {
    display: block;
    height: 100%;
    border-radius: inherit;
  }
  .cols {
    display: grid;
    grid-template-columns: repeat(var(--columns, 3), minmax(0, 1fr));
    gap: 0.8em;
  }
  .mark {
    display: inline-block;
    flex-shrink: 0;
    width: 0.68em;
    height: 0.68em;
    border-radius: 2px;
    background: currentColor;
  }
  @container (max-width:440px) {
    .surface {
      font-size: min(14px, 4cqw);
      padding: 0.8em;
    }
    .line {
      gap: 0.4em;
    }
    .cols {
      gap: 0.4em;
    }
  }
  .trail {
    position: relative;
    width: 13%;
    height: 2em;
    flex-shrink: 0;
    border-bottom: 1px dashed #343438;
  }
  .trail i {
    position: absolute;
    width: 0.5em;
    height: 0.5em;
    top: 0.75em;
    border-radius: 50%;
    box-shadow: 0 0 0 2px #1c1c1e;
  }
  .trail i:before {
    content: "";
    position: absolute;
    left: 45%;
    height: 2.8em;
    top: -1.3em;
    border-left: 1px solid var(--blue);
  }
}
`;k("c",Object.freeze(Object.defineProperty({__proto__:null,default:G},Symbol.toStringTag,{value:"Module"})));function I({children:a,...n}){return e.jsx("div",{className:"r",...n,children:a})}function H({children:a,n=2}){return e.jsx("div",{className:"g",style:{"--cols":n},children:a})}function X({onAction:a}){const[n,l]=m.useState("2026-01-01"),[s,o]=m.useState("Milestone"),[u,d]=m.useState([{name:"Set-up fee",repeats:1,price:4999}]),[c,i]=m.useState(null),[g,h]=m.useState(null),p=t=>Math.max(+g,u.reduce((r,x)=>r+x.price*(t?1:x.repeats),0)*(1-c/100)).toLocaleString("en-US",{style:"currency",currency:"USD"});function b(t,r,x){d(u.map((f,N)=>t===N?{...f,[r]:x}:f))}return e.jsxs("div",{className:"ex-billing-schedule",style:{width:"100%",maxWidth:580},children:[e.jsx("style",{children:`.ex-billing-schedule{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-billing-schedule *{box-sizing:border-box;min-width:0}
.ex-billing-schedule :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-billing-schedule :is(button,select,summary){cursor:pointer}
.ex-billing-schedule button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-billing-schedule button:hover,.ex-billing-schedule button[aria-pressed=true]{background:#8883}
.ex-billing-schedule button:disabled{opacity:.4;cursor:default}
.ex-billing-schedule .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-billing-schedule .primary:hover{opacity:.84}
.ex-billing-schedule .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-billing-schedule .r+.r{margin-top:9px}
.ex-billing-schedule .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-billing-schedule .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-billing-schedule .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-billing-schedule .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-billing-schedule .tabs button[aria-pressed=true],.ex-billing-schedule .tabs button:hover{color:inherit;background:#8883}
.ex-billing-schedule small,.ex-billing-schedule .quiet{color:var(--dim);font-weight:430}
.ex-billing-schedule small{font-size:11.5px}
.ex-billing-schedule .push{margin-left:auto}
.ex-billing-schedule .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-billing-schedule hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-billing-schedule progress{accent-color:var(--blue)}
.ex-billing-schedule :is(h2,h3,p){margin:0}
.ex-billing-schedule button svg{flex:none}
.ex-billing-schedule option{background:var(--plate)}
@container(max-width:620px){.ex-billing-schedule .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-billing-schedule .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-billing-schedule *{animation:none!important;transition:none!important}}
.ex-billing-schedule label>*{width:100%;display:block;margin-top:5px}.ex-billing-schedule .line{display:grid;grid-template-columns:1.4fr 1fr 1fr 28px;gap:5px;align-items:center;margin-bottom:10px}.ex-billing-schedule .line input{background:none;border-color:transparent;padding-inline:4px}`}),e.jsxs("div",{className:"box",children:[e.jsx("b",{children:"Create a billing schedule"}),e.jsxs("p",{style:{margin:"8px 0 17px"},children:["Build-out phase",e.jsxs("small",{children:[n,"　→　",s]})]}),e.jsxs(H,{children:[e.jsxs("label",{children:["Start date",e.jsx("input",{type:"date",value:n,onChange:t=>l(t.target.value)})]}),e.jsxs("label",{children:["Duration",e.jsxs("select",{value:s,onChange:t=>o(t.target.value),children:[e.jsx("option",{children:"Milestone"}),e.jsx("option",{children:"Monthly"}),e.jsx("option",{children:"Quarterly"})]})]})]}),e.jsx("hr",{}),e.jsxs("div",{className:"line",children:[e.jsx("small",{children:"NAME"}),e.jsx("small",{children:"REPEATS"}),e.jsx("small",{children:"PRICE ($)"})]}),u.map((t,r)=>e.jsxs("div",{className:"line",children:[Object.keys(t).map(x=>e.jsx("input",{"aria-label":x,type:x==="name"?"text":"number",min:0,value:t[x],onChange:f=>b(r,x,f.target.value)},x)),e.jsx("button",{"aria-label":"Remove product",onClick:()=>d(u.filter((x,f)=>f!==r)),children:"×"})]},r)),e.jsxs(I,{children:[e.jsx("button",{onClick:()=>d([...u,{name:"Product",repeats:1,price:100}]),children:"＋ Add product"}),e.jsx("button",{className:"push",onClick:()=>i(c===null?10:null),children:"Discount %"}),e.jsx("button",{onClick:()=>h(g===null?100:null),children:"Minimum $"})]}),c!==null&&e.jsxs("label",{children:["Discount %",e.jsx("input",{type:"number",min:"0",max:"100",value:c,onChange:t=>i(Math.min(100,t.target.value))})]}),g!==null&&e.jsxs("label",{children:["Minimum $",e.jsx("input",{type:"number",value:g,onChange:t=>h(t.target.value)})]}),e.jsx("hr",{}),e.jsxs(I,{children:[e.jsx("small",{children:"First invoice"}),e.jsx("b",{children:p(!0)}),e.jsx("small",{className:"push",children:"Phase total"}),e.jsx("b",{children:p(!1)})]})]})]})}k("d",Object.freeze(Object.defineProperty({__proto__:null,default:X},Symbol.toStringTag,{value:"Module"})));const z=["#44adff","#b282ff","#f451a5","#ffad4f","#3bcbba","#65d593","#f77961","#8e97ff"];function Q({i:a=0}){return e.jsx("span",{className:"mark",style:{color:z[a%z.length]}})}function J({children:a,close:n}){return e.jsxs("div",{className:"foot line",role:"status",children:[e.jsx("span",{className:"fill",children:a}),e.jsx("button",{type:"button","aria-label":"Close details",onClick:n,children:e.jsx(S,{size:"1.2em"})})]})}const M=[["Research agent","Market scan　　　 Draft brief","0","100","46m","Waiting for source approval"],["Code agent","Fix checkout bug　　　 Refactor billing","3","97","21m","Requested merge"],["Deploy agent","Build v2.4　　　　　 1h 7m","12","70","1h 33m","Release approval"],["Support agent","Answer 14 tickets　　　 Inbox sweep","18","82","14m","Refund confirmation"]];function K(){const[a,n]=m.useState(-1);return e.jsxs("div",{className:"local-blocked-on-you",children:[e.jsx("style",{children:Z}),e.jsxs("div",{className:"surface",children:[e.jsxs("div",{className:"line head",children:[e.jsx("b",{children:"Blocked on you"}),e.jsxs("small",{className:"end",children:[e.jsx("span",{className:"pulse",children:"●"})," 1 waiting　 2h 54m lost"]})]}),e.jsxs("div",{className:"timeline",children:[e.jsxs("div",{className:"line",children:[e.jsx("div",{className:"who"}),e.jsx("div",{className:"line fill",style:{justifyContent:"space-between"},children:["9:00","10:00","11:00","Now"].map(l=>e.jsx("small",{children:l},l))}),e.jsx("div",{className:"duration"})]}),M.map(([l,s,o,u,d,c],i)=>e.jsxs("div",{className:"lane line",children:[e.jsxs("div",{className:"who",children:[e.jsx(Q,{i})," ",l]}),e.jsxs("div",{className:"track",children:[e.jsx("i",{className:"blocked",style:{animationDelay:.45+i*.12+"s",position:"absolute",left:[24,43,27,49][i]+"%",width:[18,12,45,10][i]+"%",insetBlock:"20%",zIndex:1,pointerEvents:"none",background:"repeating-linear-gradient(125deg,#62234588 0 2px,#33192b44 2px 5px)"}}),e.jsx("button",{type:"button",className:"span","aria-pressed":i===a,onClick:()=>n(i),title:s+" · "+c,style:{animationDelay:i*.12+"s",left:o+"%",width:u+"%",color:z[i%8],backgroundColor:z[i%8]+"21"},children:e.jsx("span",{children:s})})]}),e.jsx("small",{className:"duration",children:d})]},l))]}),a>=0&&e.jsxs(J,{close:()=>n(-1),children:[e.jsx("b",{children:M[a][1]})," · ",M[a][5]]})]})]})}const Z=`.local-blocked-on-you {
  width: 100%;
  max-width: 675px;
  margin: auto;
  container-type: inline-size;
  font:
    500 11px/1.4 "Inter Variable",
    Inter,
    Arial,
    sans-serif;
  letter-spacing: -0.022em;
  color: #ececef;
  color-scheme: dark;
  text-align: left;
  --line: #343438;
  --shade: #2b2b2e;
  --gray: #a0a0a6;
  --blue: #57b3ff;
  --green: #64d991;
  --orange: #ffb347;
  --red: #f37077;
  * {
    box-sizing: border-box;
    min-width: 0;
  }
  .surface {
    background: #1d1d20;
    border-radius: 1em;
    padding: 1em;
    border: 1px solid #29292d;
    overflow-wrap: anywhere;
  }
  button,
  input,
  select,
  textarea {
    font: inherit;
    letter-spacing: inherit;
    color: inherit;
    border: none;
    background: transparent;
    padding: 0;
    text-align: inherit;
  }
  button,
  select {
    cursor: pointer;
    border-radius: 0.45em;
  }
  button:enabled:hover,
  button[aria-pressed="true"] {
    background-color: #ffffff12;
    color: white;
  }
  button:disabled {
    opacity: 0.52;
  }
  button:focus-visible,
  input:focus-visible {
    outline: 2px solid var(--blue);
  }
  input:not([type="checkbox"]),
  textarea,
  select {
    background: var(--shade);
    padding: 0.45em 0.7em;
    border-radius: 0.5em;
  }
  svg {
    flex-shrink: 0;
  }
  b,
  strong {
    font-weight: 620;
  }
  small {
    font-size: 0.87em;
    color: var(--gray);
  }
  .line {
    display: flex;
    align-items: center;
    gap: 0.6em;
  }
  .fill {
    flex: 1;
  }
  .end {
    margin-left: auto;
  }
  .chip,
  code,
  kbd {
    display: inline-flex;
    align-items: center;
    gap: 0.4em;
    padding: 0.2em 0.5em;
    border-radius: 0.4em;
    background: var(--shade);
    font-size: 0.88em;
  }
  .cta,
  .cta:enabled:hover {
    background: #f2f2f3;
    color: #151518;
    padding: 0.5em 0.85em;
    font-weight: 600;
  }
  .foot {
    border-top: 1px solid var(--line);
    margin-top: 0.8em;
    padding-top: 0.85em;
  }
  .head {
    margin-bottom: 0.85em;
  }
  .meter i {
    display: block;
    height: 100%;
    border-radius: inherit;
  }
  .cols {
    display: grid;
    grid-template-columns: repeat(var(--columns, 3), minmax(0, 1fr));
    gap: 0.8em;
  }
  .mark {
    display: inline-block;
    flex-shrink: 0;
    width: 0.68em;
    height: 0.68em;
    border-radius: 2px;
    background: currentColor;
  }
  @container (max-width:440px) {
    .surface {
      font-size: min(11px, 4cqw);
      padding: 0.8em;
    }
    .line {
      gap: 0.4em;
    }
    .cols {
      gap: 0.4em;
    }
  }
  .timeline {
    font-size: min(11px, 2.8cqw);
  }
  .who {
    width: 20%;
  }
  .duration {
    width: 10%;
    text-align: right;
  }
  .lane {
    border-bottom: 1px solid #36363a;
  }
  .track {
    position: relative;
    flex: 1;
    height: 3.45em;
    background: repeating-linear-gradient(
      90deg,
      #36363a 0 1px,
      transparent 1px 25%
    );
  }
  .span {
    position: absolute;
    top: 20%;
    height: 60%;
    border: 1px solid currentColor;
    border-radius: 0.35em;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    padding: 0 0.45em;
    font-size: 0.91em;
  }
  .span span {
    color: #ededf2;
  }
  .span[aria-pressed="true"] {
    outline: 1px solid currentColor;
  }
  .span {
    border-color: #ffffff18;
  }
  .track {
    border-right: 1px solid #ae99e7;
  }
  /* Runs draw in from their start, then the time they sat waiting on you shades in. */
  .span {
    animation: bou-grow 0.7s cubic-bezier(0.23, 1, 0.32, 1) both;
  }
  .blocked {
    animation: bou-shade 0.5s ease-out both;
  }
  .pulse {
    color: var(--orange);
    animation: bou-pulse 1.6s ease-in-out infinite;
  }
  .timeline > :nth-child(2) .track::after {
    content: "";
    position: absolute;
    top: -3px;
    right: -3px;
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: #ae99e7;
    box-shadow: 0 0 0 0 #ae99e7aa;
    animation: bou-now 2s ease-out infinite;
  }
  @keyframes bou-grow {
    from {
      clip-path: inset(0 100% 0 0);
    }
    to {
      clip-path: inset(0 0 0 0);
    }
  }
  @keyframes bou-shade {
    from {
      opacity: 0;
    }
  }
  @keyframes bou-pulse {
    50% {
      opacity: 0.35;
    }
  }
  @keyframes bou-now {
    to {
      box-shadow: 0 0 0 8px #ae99e700;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .span,
    .blocked,
    .pulse,
    .timeline > :nth-child(2) .track::after {
      animation: none;
    }
  }
}
`;k("e",Object.freeze(Object.defineProperty({__proto__:null,default:K},Symbol.toStringTag,{value:"Module"})));function ee({children:a,...n}){return e.jsx("div",{className:"r",...n,children:a})}function ae({children:a,n=2}){return e.jsx("div",{className:"g",style:{"--cols":n},children:a})}function ne({onAction:a}){const[n,l]=m.useState(0),[s,o]=m.useState(0),[u,d]=m.useState(0),[c,i]=m.useState(null),g=[["Backlog","Todo","In progress","Review","Done","Paused"],["Web","Mobile","Backend","Sales","Design","Ops"]][s],h=["#e66a56","#ffc844","#2ba8fb","#92c8ed","#ddd"],p=[26,38,36,12,94,6].map((t,r)=>Math.round((s?36+r%3*9-r*3:t)*(n?1.8:1))),b=t=>[.07,.2,.24,.26,.23].map((r,x,f)=>f[(t+x+u)%5]);return e.jsxs("div",{className:"ex-breakdown-chart",style:{width:"100%",maxWidth:610},children:[e.jsx("style",{children:`.ex-breakdown-chart{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-breakdown-chart *{box-sizing:border-box;min-width:0}
.ex-breakdown-chart :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-breakdown-chart :is(button,select,summary){cursor:pointer}
.ex-breakdown-chart button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-breakdown-chart button:hover,.ex-breakdown-chart button[aria-pressed=true]{background:#8883}
.ex-breakdown-chart button:disabled{opacity:.4;cursor:default}
.ex-breakdown-chart .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-breakdown-chart .primary:hover{opacity:.84}
.ex-breakdown-chart .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-breakdown-chart .r+.r{margin-top:9px}
.ex-breakdown-chart .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-breakdown-chart .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-breakdown-chart .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-breakdown-chart .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-breakdown-chart .tabs button[aria-pressed=true],.ex-breakdown-chart .tabs button:hover{color:inherit;background:#8883}
.ex-breakdown-chart small,.ex-breakdown-chart .quiet{color:var(--dim);font-weight:430}
.ex-breakdown-chart small{font-size:11.5px}
.ex-breakdown-chart .push{margin-left:auto}
.ex-breakdown-chart .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-breakdown-chart hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-breakdown-chart progress{accent-color:var(--blue)}
.ex-breakdown-chart :is(h2,h3,p){margin:0}
.ex-breakdown-chart button svg{flex:none}
.ex-breakdown-chart option{background:var(--plate)}
@container(max-width:620px){.ex-breakdown-chart .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-breakdown-chart .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-breakdown-chart *{animation:none!important;transition:none!important}}
.ex-breakdown-chart .stack{display:flex;align-items:end;justify-content:space-around;height:190px;margin:14px auto;background:repeating-linear-gradient(to top,#8883 0 1px,transparent 1px 20%)}.ex-breakdown-chart .stack button{flex-direction:column-reverse;padding:0;gap:0;width:5%;overflow:hidden}.ex-breakdown-chart .stack span{display:block;width:100%}.ex-breakdown-chart .entry{display:grid;grid-template-columns:2fr repeat(6,1fr);padding:6px 0;border-top:1px solid #8883;font-size:clamp(9px,2.3cqw,13px)}.ex-breakdown-chart .entry small{font-size:inherit}`}),e.jsxs("div",{className:"box",children:[e.jsxs(ee,{children:[e.jsx("b",{children:"Sprint 24"}),e.jsxs("span",{className:"push",children:[p.reduce((t,r)=>t+r)," ",n?"hours":"tasks"]})]}),e.jsx("br",{}),e.jsx(ae,{n:3,children:[["Measure","Task count","Time spent"],["Slice","Status","Team"],["Segment","Priority","Size"]].map(([t,r,x],f)=>e.jsxs("label",{children:[e.jsx("small",{children:t}),e.jsxs("select",{style:{width:"100%"},onChange:N=>[l,o,d][f](+N.target.value),children:[e.jsx("option",{value:"0",children:r}),e.jsx("option",{value:"1",children:x})]})]},r))}),e.jsx("div",{className:"stack",children:p.map((t,r)=>e.jsx("button",{"aria-label":g[r],onPointerEnter:()=>i(r),onFocus:()=>i(r),style:{height:t/Math.max(...p)*90+"%",opacity:c===null||c===r?1:.6},children:b(r).map((x,f)=>e.jsx("span",{style:{height:x*100+"%",background:h[f]}},f))},r))}),e.jsxs("div",{className:"entry",children:[e.jsx("small",{children:s?"TEAM":"STATUS"}),e.jsx("small",{children:"Total"}),(u?["XS","S","M","L","XL"]:["Urgent","High","Med","Low","None"]).map((t,r)=>e.jsx("small",{style:{color:h[r]},children:t},r))]}),p.map((t,r)=>e.jsxs("div",{className:"entry",onPointerEnter:()=>i(r),onPointerLeave:()=>i(null),style:{background:c===r?"#8882":""},children:[e.jsx("span",{children:g[r]}),e.jsx("b",{children:t}),b(r).map((x,f,N)=>e.jsx("span",{children:f===4?t-N.slice(0,4).reduce((ue,me)=>ue+Math.round(me*t),0):Math.round(t*x)},f))]},r))]})]})}k("f",Object.freeze(Object.defineProperty({__proto__:null,default:ne},Symbol.toStringTag,{value:"Module"})));function P({children:a,...n}){return e.jsx("div",{className:"r",...n,children:a})}function te({children:a,n=2}){return e.jsx("div",{className:"g",style:{"--cols":n},children:a})}function re({names:a,value:n,set:l}){return e.jsx("div",{className:"tabs",children:a.split("|").map((s,o)=>e.jsx("button",{"aria-pressed":o===n,onClick:()=>l(o),children:s},s))})}function ie({onAction:a}){const[n,l]=m.useState(1),[s,o]=m.useState(0),[u,d]=m.useState(null),c=["Standup","Focus time","1:1 Lena and Jonas","Standup","Investor update","Sprint planning","Customer call","Onboarding","Interview","Design review"],i=p=>new Date(2026,1,2+s+p),g=p=>p.toLocaleDateString("en",{month:"short",day:"numeric"}),h=[1,7,30,365][n];return e.jsxs("div",{className:"ex-calendar",style:{width:"100%",maxWidth:810},children:[e.jsx("style",{children:`.ex-calendar{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-calendar *{box-sizing:border-box;min-width:0}
.ex-calendar :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-calendar :is(button,select,summary){cursor:pointer}
.ex-calendar button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-calendar button:hover,.ex-calendar button[aria-pressed=true]{background:#8883}
.ex-calendar button:disabled{opacity:.4;cursor:default}
.ex-calendar .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-calendar .primary:hover{opacity:.84}
.ex-calendar .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-calendar .r+.r{margin-top:9px}
.ex-calendar .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-calendar .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-calendar .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-calendar .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-calendar .tabs button[aria-pressed=true],.ex-calendar .tabs button:hover{color:inherit;background:#8883}
.ex-calendar small,.ex-calendar .quiet{color:var(--dim);font-weight:430}
.ex-calendar small{font-size:11.5px}
.ex-calendar .push{margin-left:auto}
.ex-calendar .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-calendar hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-calendar progress{accent-color:var(--blue)}
.ex-calendar :is(h2,h3,p){margin:0}
.ex-calendar button svg{flex:none}
.ex-calendar option{background:var(--plate)}
@container(max-width:620px){.ex-calendar .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-calendar .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-calendar *{animation:none!important;transition:none!important}}
.ex-calendar .day{height:422px;position:relative;border-left:1px solid #8882;background:repeating-linear-gradient(#8883 0px 1px,transparent 1px 85px)}.ex-calendar .day button{font-size:12px;display:block;text-align:left;padding:7px}.ex-calendar .day small{display:block}`}),e.jsxs("div",{className:"box",children:[e.jsxs(P,{children:[e.jsxs("b",{children:[g(i(0))," – ",g(i(h-1)),", ",i(0).getFullYear()]}),e.jsx("div",{className:"push",children:e.jsx(re,{value:n,set:l,names:"Day|Week|Month|Year"})}),e.jsx("button",{onClick:()=>o(s-h),children:"‹"}),e.jsx("button",{onClick:()=>o(0),children:"Today"}),e.jsx("button",{onClick:()=>o(s+h),children:"›"})]}),e.jsx("hr",{}),n<2?e.jsx("div",{style:{overflowX:"auto"},children:e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"54px repeat("+(n?6:1)+",1fr)",minWidth:n?640:200},children:[e.jsx("div",{children:["","9 AM","10 AM","11 AM","12 PM","1 PM"].map((p,b)=>e.jsx("div",{style:{height:b?85:30},children:e.jsx("small",{children:p})},b))}),Array.from({length:n?6:1},(p,b)=>e.jsxs("div",{children:[e.jsx("center",{style:{height:30},children:g(i(b))}),e.jsx("div",{className:"day",children:c.map((t,r)=>(r%5+s%6+6)%6===(n?b:0)&&e.jsxs("button",{style:{background:["#138afa32","#8565cf42","#16aa9433","#e8773933","#ed466334"][r%5],position:"absolute",left:3,right:3,top:r%3*34+(r>=5?169:5),height:r%3?103:62},onClick:()=>d(t+" · "+g(i(b))),children:[t,e.jsxs("small",{children:[9+Math.floor((r%3*34+(r>=5?169:5))/85),":00"]})]},r))})]},b))]})}):e.jsx(te,{n:n===2?7:4,children:Array.from({length:n===2?30:12},(p,b)=>e.jsx("button",{onClick:()=>{o(s+b*(n===2?1:30)),l(n-2)},children:g(i(b*(n===2?1:30)))},b))}),u&&e.jsxs(P,{children:[e.jsx("b",{children:u}),e.jsx("button",{className:"push",onClick:()=>d(null),children:"Close"})]})]})]})}k("g",Object.freeze(Object.defineProperty({__proto__:null,default:ie},Symbol.toStringTag,{value:"Module"})));const j=["#44adff","#b282ff","#f451a5","#ffad4f","#3bcbba","#65d593","#f77961","#8e97ff"];function se({children:a,color:n="#b5b5bb"}){return e.jsx("span",{className:"chip",style:{color:n,background:n+"1a"},children:a})}function oe({i:a=0}){return e.jsx("span",{className:"mark",style:{color:j[a%j.length]}})}function le({children:a,close:n}){return e.jsxs("div",{className:"foot line",role:"status",children:[e.jsx("span",{className:"fill",children:a}),e.jsx("button",{type:"button","aria-label":"Close details",onClick:n,children:e.jsx(S,{size:"1.2em"})})]})}const w=[{name:"Read the claim",model:"Intake agent",description:"Done · 2s",status:"",x:16,y:21,width:27,info:"Extracted claim details"},{name:"Check the cover",model:"Policy agent",description:"Done · 2s",status:"",x:16,y:52,width:27,info:"Matched policy and cover"},{name:"Claim opened",model:"",description:"Complete",status:"",x:16,y:82,width:27,info:"The claim is ready to assess"},{name:"Assess the damage",model:"Vision agent",description:"Done · 2s",status:"",x:50,y:21,width:27,info:"Photos verified"},{name:"Price the repair",model:"Estimate agent",description:"Done · 2s",status:"",x:50,y:52,width:27,info:"Repair estimate $2,480"},{name:"Site visit",model:"Thomas Lee",description:"Optional",status:"",x:50,y:82,width:27,info:"No site visit required"},{name:"Approve the payout",model:"Mara Lindqvist",description:"Needs approval",status:"",x:84,y:21,width:27,info:"Review repair estimate and coverage"},{name:"Pay out $2,480",model:"Stripe",description:"Waiting",status:"",x:84,y:52,width:27,info:"Needs approval before payout"},{name:"Claim settled",model:"",description:"Waiting",status:"",x:84,y:82,width:27,info:"Waiting on settlement"}],de=[[0,1],[1,2],[0,3],[3,4],[4,5],[4,6],[6,7],[7,8]];function ce(){const[a,n]=m.useState(-1),[l,s]=m.useState(0),[o,u]=m.useState([]);return e.jsxs("div",{className:"local-case-model",children:[e.jsx("style",{children:pe}),e.jsxs("div",{className:"surface",children:[e.jsxs("div",{className:"line head",children:[[8621,8652,8639].map((d,c)=>e.jsxs("button",{type:"button",className:"chip","aria-pressed":l===c,onClick:()=>s(c),children:[e.jsx(oe,{i:c}),"Claim #",d]},c)),e.jsx("small",{className:"end hide",children:"Claim form　 Policy　 Photos"})]}),e.jsx("div",{className:"cols",children:["Intake","Assessment","Settlement"].map(d=>e.jsx("small",{children:d},d))}),e.jsxs("div",{className:"diagram",children:[e.jsx("svg",{"aria-hidden":"true",className:"edges",width:"100%",height:"100%",viewBox:"0 0 100 100",preserveAspectRatio:"none",children:de.map(([d,c,i=0],g)=>{const h=w[d],p=w[c],b=(h.y+p.y)/2,t=(h.x+p.x)/2,r=Math.abs(h.y-p.y)>20?"M"+h.x+" "+h.y+" V"+b+" H"+p.x+" V"+p.y:"M"+h.x+" "+h.y+" H"+t+" V"+p.y+" H"+p.x;return e.jsx("path",{d:r,fill:"none",stroke:a===d||a===c?j[i%8]:a<0?j[i%8]+"77":"#343438",vectorEffect:"non-scaling-stroke",strokeWidth:a===d||a===c?1.5:.8,strokeLinejoin:"round"},g)})}),w.map(({name:d,model:c,description:i,status:g,x:h,y:p,width:b},t)=>e.jsxs("button",{type:"button",className:"node",style:{left:h+"%",top:p+"%",width:b+"%"},onClick:()=>{n(a===t?-1:t)},"aria-pressed":a===t,children:[e.jsx("b",{children:t===7?"Pay out $"+[2480,1600,3200][l]:d}),e.jsx("small",{children:c}),e.jsx(se,{color:t===6&&!o.includes(l)?j[3]:j[5],children:t>=6&&o.includes(l)?t===6?"Approved":"Ready":i})]},t))]}),a>=0&&e.jsxs(le,{close:()=>n(-1),children:[e.jsx("b",{children:w[a].name})," ·"," ",w[a].info||w[a].description||w[a].model," ",a===6&&!o.includes(l)&&e.jsx("button",{type:"button",className:"chip",onClick:()=>u([...o,l]),children:"Approve"})]})]})]})}const pe=`.local-case-model {
  width: 100%;
  max-width: 585px;
  margin: auto;
  container-type: inline-size;
  font:
    500 10px/1.4 "Inter Variable",
    Inter,
    Arial,
    sans-serif;
  letter-spacing: -0.022em;
  color: #ececef;
  color-scheme: dark;
  text-align: left;
  --line: #343438;
  --shade: #2b2b2e;
  --gray: #a0a0a6;
  --blue: #57b3ff;
  --green: #64d991;
  --orange: #ffb347;
  --red: #f37077;
  * {
    box-sizing: border-box;
    min-width: 0;
  }
  .surface {
    background: #1d1d20;
    border-radius: 1em;
    padding: 1em;
    border: 1px solid #29292d;
    overflow-wrap: anywhere;
  }
  button,
  input,
  select,
  textarea {
    font: inherit;
    letter-spacing: inherit;
    color: inherit;
    border: none;
    background: transparent;
    padding: 0;
    text-align: inherit;
  }
  button,
  select {
    cursor: pointer;
    border-radius: 0.45em;
  }
  button:enabled:hover,
  button[aria-pressed="true"] {
    background-color: #ffffff12;
    color: white;
  }
  button:disabled {
    opacity: 0.52;
  }
  button:focus-visible,
  input:focus-visible {
    outline: 2px solid var(--blue);
  }
  input:not([type="checkbox"]),
  textarea,
  select {
    background: var(--shade);
    padding: 0.45em 0.7em;
    border-radius: 0.5em;
  }
  svg {
    flex-shrink: 0;
  }
  b,
  strong {
    font-weight: 620;
  }
  small {
    font-size: 0.87em;
    color: var(--gray);
  }
  .line {
    display: flex;
    align-items: center;
    gap: 0.6em;
  }
  .fill {
    flex: 1;
  }
  .end {
    margin-left: auto;
  }
  .chip,
  code,
  kbd {
    display: inline-flex;
    align-items: center;
    gap: 0.4em;
    padding: 0.2em 0.5em;
    border-radius: 0.4em;
    background: var(--shade);
    font-size: 0.88em;
  }
  .cta,
  .cta:enabled:hover {
    background: #f2f2f3;
    color: #151518;
    padding: 0.5em 0.85em;
    font-weight: 600;
  }
  .foot {
    border-top: 1px solid var(--line);
    margin-top: 0.8em;
    padding-top: 0.85em;
  }
  .head {
    margin-bottom: 0.85em;
  }
  .meter {
    height: 0.32em;
    border-radius: 5px;
    background: #353538;
    overflow: hidden;
  }
  .meter i {
    display: block;
    height: 100%;
    border-radius: inherit;
  }
  .cols {
    display: grid;
    grid-template-columns: repeat(var(--columns, 3), minmax(0, 1fr));
    gap: 0.8em;
  }
  .mark {
    display: inline-block;
    flex-shrink: 0;
    width: 0.68em;
    height: 0.68em;
    border-radius: 2px;
    background: currentColor;
  }
  @container (max-width:440px) {
    .surface {
      font-size: min(10px, 4cqw);
      padding: 0.8em;
    }
    .hide {
      display: none;
    }
    .line {
      gap: 0.4em;
    }
    .cols {
      gap: 0.4em;
    }
  }
  .surface {
    container-type: inline-size;
    font-size: min(10px, 2.55cqw);
  }
  .diagram {
    position: relative;
    height: 26em;
  }
  .edges {
    position: absolute;
    inset: 0;
    pointer-events: none;
  }
  .node {
    position: absolute;
    transform: translate(-50%, -50%);
    background: #202023;
    border: 1px solid #2a2a2e;
    box-shadow: 0 3px 7px #0002;
    padding: 0.84em;
    border-radius: 0.8em;
  }
  .node[aria-pressed="true"],
  .node:enabled:hover {
    background: #2a2d34;
    border-color: #518ed0;
  }
  .node small {
    display: block;
  }
  .node .desc {
    margin-top: 0.7em;
    color: #ccccd1;
    white-space: pre-line;
  }
  .node .chip {
    font-size: 0.84em;
  }
  .node .mark {
    box-shadow: 0 0 0 0.38em #2e2f33;
    margin: 0.4em;
  }
  .node .meter {
    margin-top: 0.6em;
  }
  @container (max-width:470px) {
    .node {
      padding: 0.55em;
    }
    .node .chip {
      font-size: 0.78em;
    }
    .node .mark {
      margin: 0.2em;
    }
    .diagram {
      height: 29.9em;
    }
  }
  .diagram {
    background: repeating-linear-gradient(
      90deg,
      #ffffff08 0 32%,
      transparent 32% 34%
    );
  }
  .node {
    background: #19191c;
  }
  .node .chip {
    margin-top: 0.45em;
  }
  @container (max-width:440px) {
    .diagram {
      height: 34em;
    }
  }
}
`;k("h",Object.freeze(Object.defineProperty({__proto__:null,default:ce},Symbol.toStringTag,{value:"Module"})))})}}));
