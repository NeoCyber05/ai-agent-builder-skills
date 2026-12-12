System.register(["./runtime.js"],(function(k,pe){"use strict";var c,e,S,M,z;return{setters:[j=>{c=j.r,e=j.j,S=j.a4,M=j.ac,z=j.X}],execute:(function(){const j=["#44adff","#b282ff","#f451a5","#ffad4f","#3bcbba","#65d593","#f77961","#8e97ff"];function _({children:n,color:a="#b5b5bb"}){return e.jsx("span",{className:"chip",style:{color:a,background:a+"1a"},children:n})}function $({i:n=0}){return e.jsx("span",{className:"mark",style:{color:j[n%j.length]}})}function P(){const[n,a]=c.useState("Sign up for free trials at Linear, Notion and Figma with a fresh email and note what each checkout asks for."),[o,i]=c.useState(!1),[l,p]=c.useState(!1),[d,u]=c.useState("");return e.jsxs("div",{className:"local-approval-gates",children:[e.jsx("style",{children:B}),e.jsxs("div",{className:"surface",children:[e.jsxs("div",{className:"panel",children:[e.jsxs("div",{className:"line",children:[e.jsx(S,{size:"1em"}),e.jsx("b",{children:"Approvals"}),e.jsx("span",{className:"fade",children:"Launch the new pricing page"}),e.jsx("span",{className:"end",children:e.jsx(_,{color:"#ffb452",children:d||"Waiting on you"})})]}),e.jsxs("div",{className:"line foot",children:[e.jsxs("div",{className:"fill",children:[e.jsx("small",{children:"WAITING ON YOU"}),e.jsx("br",{}),d?0:1]}),e.jsxs("div",{className:"fill",children:[e.jsx("small",{children:"DECIDED"}),e.jsx("br",{}),d?4:3,"/4"]}),e.jsxs("div",{style:{flex:2},children:[e.jsx("small",{children:"RUN"}),e.jsx("br",{}),d||"Paused – 1 step waits on 1 gate"]})]})]}),e.jsxs("div",{className:"panel",children:[e.jsxs("div",{className:"line head",children:[e.jsx($,{})," Researcher · Sub-agent · just now"," ",e.jsx("span",{className:"end",children:e.jsx(_,{color:"#ffb452",children:d||"Blocking"})})]}),e.jsx("b",{children:"Start a browser agent"}),e.jsx("p",{className:"fade",children:"Signs up for competitor trials on its own"}),e.jsx("small",{children:"PROMPT"}),o?e.jsx("textarea",{rows:4,value:n,onChange:s=>a(s.target.value)}):e.jsx("div",{className:"prompt",children:n}),e.jsxs("button",{type:"button",className:"fade",onClick:()=>p(!l),children:["Full context ",l?"⌃":"⌄"]}),l&&e.jsx("p",{children:"Requested by Researcher to compare trial checkout steps. The run will pause before any payment."}),e.jsx("div",{className:"line controls",children:d?e.jsx("button",{type:"button",onClick:()=>u(""),children:"Reset decision"}):e.jsxs(e.Fragment,{children:[e.jsx("button",{type:"button",onClick:()=>i(!o),children:o?"Save":"✎ Edit"}),e.jsx("button",{type:"button",className:"end",onClick:()=>u("Rejected"),children:"Reject"}),e.jsx("button",{type:"button",disabled:o||!n.trim(),className:"cta",onClick:()=>u("Approved"),children:"Approve"})]})})]})]})]})}const B=`.local-approval-gates {
  width: 100%;
  max-width: 518px;
  margin: auto;
  container-type: inline-size;
  font:
    500 13px/1.4 "Inter Variable",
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
  .panel {
    background: #232326;
    padding: 0.85em;
    border: 1px solid #29292d;
    border-radius: 0.8em;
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
      font-size: min(13px, 4cqw);
      padding: 0.8em;
    }
    .line {
      gap: 0.4em;
    }
    .cols {
      gap: 0.4em;
    }
  }
  .surface {
    background: none;
    border: none;
    padding: 0;
  }
  .panel {
    margin: 1em 0;
    background: #1c1c1e;
  }
  .prompt,
  textarea {
    background: #27272a;
    border-radius: 0.5em;
    padding: 0.8em;
    margin: 0.6em 0;
    width: 100%;
  }
  .controls {
    margin-top: 5em;
  }
}
`;k("a",Object.freeze(Object.defineProperty({__proto__:null,default:P},Symbol.toStringTag,{value:"Module"})));const w=["#44adff","#b282ff","#f451a5","#ffad4f","#3bcbba","#65d593","#f77961","#8e97ff"];function E({children:n,color:a="#b5b5bb"}){return e.jsx("span",{className:"chip",style:{color:a,background:a+"1a"},children:n})}function D({i:n=0}){return e.jsx("span",{className:"mark",style:{color:w[n%w.length]}})}const C=[["Read files and docs",""],["Draft emails",""],["Update CRM records","Risky"],["Send emails","Risky"],["Delete files","Destructive"],["Spend money","Destructive"]];function W(){const[n,a]=c.useState(1),o=[0,2,5][n];return e.jsxs("div",{className:"local-autonomy-dial",children:[e.jsx("style",{children:L}),e.jsxs("div",{className:"surface",children:[e.jsxs("div",{className:"line head",children:[e.jsx(D,{}),e.jsxs("div",{children:[e.jsx("b",{children:"Sales agent"}),e.jsx("br",{}),e.jsx("small",{children:"What it may do without asking you"})]})]}),e.jsx("div",{className:"cols",children:["Always ask","If risky","Full auto"].map((i,l)=>e.jsx("button",{type:"button","aria-pressed":l===n,onClick:()=>a(l),children:i},i))}),[C.slice(0,o),C.slice(o)].map((i,l)=>e.jsxs("div",{className:"foot",children:[e.jsxs("small",{children:[l?"Asks you first":"Runs on its own","　",i.length]}),i.map(([p,d])=>e.jsxs("div",{className:"line item",children:[e.jsx(D,{i:C.findIndex(u=>u[0]===p)+1}),p," ",d&&e.jsx(E,{color:d==="Risky"?w[3]:w[6],children:d}),p==="Spend money"&&e.jsx(S,{size:"1em",className:"end"})]},p))]},l))]})]})}const L=`.local-autonomy-dial {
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
`;k("b",Object.freeze(Object.defineProperty({__proto__:null,default:W},Symbol.toStringTag,{value:"Module"})));const R=["#44adff","#b282ff","#f451a5","#ffad4f","#3bcbba","#65d593","#f77961","#8e97ff"];function q({i:n=0}){return e.jsx("span",{className:"mark",style:{color:R[n%R.length]}})}const F=[["Ingest pipeline","Answered: Kafka · deploying to staging"],["Weekly report","Answered: the whole team · sent"],["Billing sync","Retried · synced all 3,900 invoices"],["Auth refactor","Opened PR #482 · on staging"],["Usage page","Shipped to Northwind"],["Support inbox","Answered 14 tickets"],["Search reindex","Indexed 7,800 records"],["Docs","Published release notes"]];function G(){const[n,a]=c.useState(-1),[o,i]=c.useState(!1),[l,p]=c.useState(!1);return e.jsxs("div",{className:"local-away-summary",children:[e.jsx("style",{children:Y}),e.jsxs("div",{className:"surface",children:[e.jsxs("div",{className:"line",children:[e.jsx("b",{children:"While you were away"}),e.jsx("span",{className:"fade",children:"· 2h 14m"}),e.jsxs("button",{type:"button",className:"end",onClick:()=>p(!l),children:[e.jsx(q,{})," 8 done ",l?"⌄":""]})]}),!l&&e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"foot",children:F.slice(0,o?8:5).map(([d,u],s)=>e.jsxs("div",{className:"line item",children:[e.jsx(M,{color:"#44afff",size:"1.1em"}),e.jsxs("div",{className:"fill",children:[e.jsx("b",{children:d}),e.jsx("div",{className:"fade",children:u}),n===s&&e.jsxs("small",{children:["Run #",482-s," · Completed ",s*12+5," minutes ago"]})]}),e.jsx("button",{type:"button",onClick:()=>a(s===n?-1:s),children:n===s?"Close":"Open"})]},d))}),e.jsxs("div",{className:"line foot",children:[e.jsxs("button",{type:"button",onClick:()=>i(!o),children:[o?"Show less":"Show 3 more"," ⌄"]}),e.jsx("button",{type:"button",className:"end",onClick:()=>p(!0),children:"✓ Got it"})]})]})]})]})}const Y=`.local-away-summary {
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
`;k("c",Object.freeze(Object.defineProperty({__proto__:null,default:G},Symbol.toStringTag,{value:"Module"})));const y=["#44adff","#b282ff","#f451a5","#ffad4f","#3bcbba","#65d593","#f77961","#8e97ff"];function U({children:n,color:a="#b5b5bb"}){return e.jsx("span",{className:"chip",style:{color:a,background:a+"1a"},children:n})}function V({i:n=0}){return e.jsx("span",{className:"mark",style:{color:y[n%y.length]}})}function X({children:n,close:a}){return e.jsxs("div",{className:"foot line",role:"status",children:[e.jsx("span",{className:"fill",children:n}),e.jsx("button",{type:"button","aria-label":"Close details",onClick:a,children:e.jsx(z,{size:"1.2em"})})]})}const I=[["AI Act overview","+18"],["#legal – are support bots minimal risk?","−13"],["Commission Q&A on the AI Act.pdf","+16"],["support-bot · model setup","−7"],["Law firm memo on customer-facing bots","+18"],["LEGAL-112 · Chatbot risk review","+6"],["Yes · 88%",""]];function H(){const[n,a]=c.useState(-1);return e.jsxs("div",{className:"local-belief-trail",children:[e.jsx("style",{children:Q}),e.jsxs("div",{className:"surface",children:[e.jsxs("div",{className:"line head",children:[e.jsx("b",{children:"Belief trail"}),e.jsx("span",{className:"fade fill",children:"Does the AI Act apply to our support chatbot?"}),e.jsx(U,{color:"#71acff",children:"Yes · 88%"})]}),e.jsx("small",{children:"No　　　 Yes"}),I.map(([o,i],l)=>e.jsxs("button",{type:"button",className:"line item",onClick:()=>a(l),children:[e.jsx("span",{className:"trail",children:e.jsx("i",{style:{left:[57,47,62,55,69,79,79][l]+"%",background:i.startsWith("−")?y[2]:y[0]}})}),e.jsx(V,{})," ",e.jsx("span",{className:"fade",children:l===6?"concluded":"read"}),e.jsx("span",{className:"chip",children:o}),e.jsx("span",{className:"end",style:{color:i.startsWith("−")?y[2]:y[0]},children:i})]},o)),n>=0&&e.jsxs(X,{close:()=>a(-1),children:[I[n][0]," · Confidence after this step"," ",[68,55,71,64,82,88,88][n],"%"]})]})]})}const Q=`.local-belief-trail {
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
`;k("d",Object.freeze(Object.defineProperty({__proto__:null,default:H},Symbol.toStringTag,{value:"Module"})));function O({children:n,...a}){return e.jsx("div",{className:"r",...a,children:n})}function J({children:n,n:a=2}){return e.jsx("div",{className:"g",style:{"--cols":a},children:n})}function K({onAction:n}){const[a,o]=c.useState("2026-01-01"),[i,l]=c.useState("Milestone"),[p,d]=c.useState([{name:"Set-up fee",repeats:1,price:4999}]),[u,s]=c.useState(null),[g,f]=c.useState(null),h=t=>Math.max(+g,p.reduce((r,b)=>r+b.price*(t?1:b.repeats),0)*(1-u/100)).toLocaleString("en-US",{style:"currency",currency:"USD"});function x(t,r,b){d(p.map((m,v)=>t===v?{...m,[r]:b}:m))}return e.jsxs("div",{className:"ex-billing-schedule",style:{width:"100%",maxWidth:580},children:[e.jsx("style",{children:`.ex-billing-schedule{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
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
.ex-billing-schedule label>*{width:100%;display:block;margin-top:5px}.ex-billing-schedule .line{display:grid;grid-template-columns:1.4fr 1fr 1fr 28px;gap:5px;align-items:center;margin-bottom:10px}.ex-billing-schedule .line input{background:none;border-color:transparent;padding-inline:4px}`}),e.jsxs("div",{className:"box",children:[e.jsx("b",{children:"Create a billing schedule"}),e.jsxs("p",{style:{margin:"8px 0 17px"},children:["Build-out phase",e.jsxs("small",{children:[a,"　→　",i]})]}),e.jsxs(J,{children:[e.jsxs("label",{children:["Start date",e.jsx("input",{type:"date",value:a,onChange:t=>o(t.target.value)})]}),e.jsxs("label",{children:["Duration",e.jsxs("select",{value:i,onChange:t=>l(t.target.value),children:[e.jsx("option",{children:"Milestone"}),e.jsx("option",{children:"Monthly"}),e.jsx("option",{children:"Quarterly"})]})]})]}),e.jsx("hr",{}),e.jsxs("div",{className:"line",children:[e.jsx("small",{children:"NAME"}),e.jsx("small",{children:"REPEATS"}),e.jsx("small",{children:"PRICE ($)"})]}),p.map((t,r)=>e.jsxs("div",{className:"line",children:[Object.keys(t).map(b=>e.jsx("input",{"aria-label":b,type:b==="name"?"text":"number",min:0,value:t[b],onChange:m=>x(r,b,m.target.value)},b)),e.jsx("button",{"aria-label":"Remove product",onClick:()=>d(p.filter((b,m)=>m!==r)),children:"×"})]},r)),e.jsxs(O,{children:[e.jsx("button",{onClick:()=>d([...p,{name:"Product",repeats:1,price:100}]),children:"＋ Add product"}),e.jsx("button",{className:"push",onClick:()=>s(u===null?10:null),children:"Discount %"}),e.jsx("button",{onClick:()=>f(g===null?100:null),children:"Minimum $"})]}),u!==null&&e.jsxs("label",{children:["Discount %",e.jsx("input",{type:"number",min:"0",max:"100",value:u,onChange:t=>s(Math.min(100,t.target.value))})]}),g!==null&&e.jsxs("label",{children:["Minimum $",e.jsx("input",{type:"number",value:g,onChange:t=>f(t.target.value)})]}),e.jsx("hr",{}),e.jsxs(O,{children:[e.jsx("small",{children:"First invoice"}),e.jsx("b",{children:h(!0)}),e.jsx("small",{className:"push",children:"Phase total"}),e.jsx("b",{children:h(!1)})]})]})]})}k("e",Object.freeze(Object.defineProperty({__proto__:null,default:K},Symbol.toStringTag,{value:"Module"})));const N=["#44adff","#b282ff","#f451a5","#ffad4f","#3bcbba","#65d593","#f77961","#8e97ff"];function Z({i:n=0}){return e.jsx("span",{className:"mark",style:{color:N[n%N.length]}})}function ee({children:n,close:a}){return e.jsxs("div",{className:"foot line",role:"status",children:[e.jsx("span",{className:"fill",children:n}),e.jsx("button",{type:"button","aria-label":"Close details",onClick:a,children:e.jsx(z,{size:"1.2em"})})]})}const A=[["Research agent","Market scan　　　 Draft brief","0","100","46m","Waiting for source approval"],["Code agent","Fix checkout bug　　　 Refactor billing","3","97","21m","Requested merge"],["Deploy agent","Build v2.4　　　　　 1h 7m","12","70","1h 33m","Release approval"],["Support agent","Answer 14 tickets　　　 Inbox sweep","18","82","14m","Refund confirmation"]];function ae(){const[n,a]=c.useState(-1);return e.jsxs("div",{className:"local-blocked-on-you",children:[e.jsx("style",{children:ne}),e.jsxs("div",{className:"surface",children:[e.jsxs("div",{className:"line head",children:[e.jsx("b",{children:"Blocked on you"}),e.jsx("small",{className:"end",children:"● 1 waiting　 2h 54m lost"})]}),e.jsxs("div",{className:"timeline",children:[e.jsxs("div",{className:"line",children:[e.jsx("div",{className:"who"}),e.jsx("div",{className:"line fill",style:{justifyContent:"space-between"},children:["9:00","10:00","11:00","Now"].map(o=>e.jsx("small",{children:o},o))}),e.jsx("div",{className:"duration"})]}),A.map(([o,i,l,p,d,u],s)=>e.jsxs("div",{className:"lane line",children:[e.jsxs("div",{className:"who",children:[e.jsx(Z,{i:s})," ",o]}),e.jsxs("div",{className:"track",children:[e.jsx("i",{style:{position:"absolute",left:[24,43,27,49][s]+"%",width:[18,12,45,10][s]+"%",insetBlock:"20%",zIndex:1,pointerEvents:"none",background:"repeating-linear-gradient(125deg,#62234588 0 2px,#33192b44 2px 5px)"}}),e.jsx("button",{type:"button",className:"span","aria-pressed":s===n,onClick:()=>a(s),title:i+" · "+u,style:{left:l+"%",width:p+"%",color:N[s%8],backgroundColor:N[s%8]+"21"},children:e.jsx("span",{children:i})})]}),e.jsx("small",{className:"duration",children:d})]},o))]}),n>=0&&e.jsxs(ee,{close:()=>a(-1),children:[e.jsx("b",{children:A[n][1]})," · ",A[n][5]]})]})]})}const ne=`.local-blocked-on-you {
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
}
`;k("f",Object.freeze(Object.defineProperty({__proto__:null,default:ae},Symbol.toStringTag,{value:"Module"})));function re({children:n,...a}){return e.jsx("div",{className:"r",...a,children:n})}function te({children:n,n:a=2}){return e.jsx("div",{className:"g",style:{"--cols":a},children:n})}function ie({onAction:n}){const[a,o]=c.useState(0),[i,l]=c.useState(0),[p,d]=c.useState(0),[u,s]=c.useState(null),g=[["Backlog","Todo","In progress","Review","Done","Paused"],["Web","Mobile","Backend","Sales","Design","Ops"]][i],f=["#e66a56","#ffc844","#2ba8fb","#92c8ed","#ddd"],h=[26,38,36,12,94,6].map((t,r)=>Math.round((i?36+r%3*9-r*3:t)*(a?1.8:1))),x=t=>[.07,.2,.24,.26,.23].map((r,b,m)=>m[(t+b+p)%5]);return e.jsxs("div",{className:"ex-breakdown-chart",style:{width:"100%",maxWidth:610},children:[e.jsx("style",{children:`.ex-breakdown-chart{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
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
.ex-breakdown-chart .stack{display:flex;align-items:end;justify-content:space-around;height:190px;margin:14px auto;background:repeating-linear-gradient(to top,#8883 0 1px,transparent 1px 20%)}.ex-breakdown-chart .stack button{flex-direction:column-reverse;padding:0;gap:0;width:5%;overflow:hidden}.ex-breakdown-chart .stack span{display:block;width:100%}.ex-breakdown-chart .entry{display:grid;grid-template-columns:2fr repeat(6,1fr);padding:6px 0;border-top:1px solid #8883;font-size:clamp(9px,2.3cqw,13px)}.ex-breakdown-chart .entry small{font-size:inherit}`}),e.jsxs("div",{className:"box",children:[e.jsxs(re,{children:[e.jsx("b",{children:"Sprint 24"}),e.jsxs("span",{className:"push",children:[h.reduce((t,r)=>t+r)," ",a?"hours":"tasks"]})]}),e.jsx("br",{}),e.jsx(te,{n:3,children:[["Measure","Task count","Time spent"],["Slice","Status","Team"],["Segment","Priority","Size"]].map(([t,r,b],m)=>e.jsxs("label",{children:[e.jsx("small",{children:t}),e.jsxs("select",{style:{width:"100%"},onChange:v=>[o,l,d][m](+v.target.value),children:[e.jsx("option",{value:"0",children:r}),e.jsx("option",{value:"1",children:b})]})]},r))}),e.jsx("div",{className:"stack",children:h.map((t,r)=>e.jsx("button",{"aria-label":g[r],onPointerEnter:()=>s(r),onFocus:()=>s(r),style:{height:t/Math.max(...h)*90+"%",opacity:u===null||u===r?1:.6},children:x(r).map((b,m)=>e.jsx("span",{style:{height:b*100+"%",background:f[m]}},m))},r))}),e.jsxs("div",{className:"entry",children:[e.jsx("small",{children:i?"TEAM":"STATUS"}),e.jsx("small",{children:"Total"}),(p?["XS","S","M","L","XL"]:["Urgent","High","Med","Low","None"]).map((t,r)=>e.jsx("small",{style:{color:f[r]},children:t},r))]}),h.map((t,r)=>e.jsxs("div",{className:"entry",onPointerEnter:()=>s(r),onPointerLeave:()=>s(null),style:{background:u===r?"#8882":""},children:[e.jsx("span",{children:g[r]}),e.jsx("b",{children:t}),x(r).map((b,m,v)=>e.jsx("span",{children:m===4?t-v.slice(0,4).reduce((de,ce)=>de+Math.round(ce*t),0):Math.round(t*b)},m))]},r))]})]})}k("g",Object.freeze(Object.defineProperty({__proto__:null,default:ie},Symbol.toStringTag,{value:"Module"})));function T({children:n,...a}){return e.jsx("div",{className:"r",...a,children:n})}function le({children:n,n:a=2}){return e.jsx("div",{className:"g",style:{"--cols":a},children:n})}function se({names:n,value:a,set:o}){return e.jsx("div",{className:"tabs",children:n.split("|").map((i,l)=>e.jsx("button",{"aria-pressed":l===a,onClick:()=>o(l),children:i},i))})}function oe({onAction:n}){const[a,o]=c.useState(1),[i,l]=c.useState(0),[p,d]=c.useState(null),u=["Standup","Focus time","1:1 Lena and Jonas","Standup","Investor update","Sprint planning","Customer call","Onboarding","Interview","Design review"],s=h=>new Date(2026,1,2+i+h),g=h=>h.toLocaleDateString("en",{month:"short",day:"numeric"}),f=[1,7,30,365][a];return e.jsxs("div",{className:"ex-calendar",style:{width:"100%",maxWidth:810},children:[e.jsx("style",{children:`.ex-calendar{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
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
.ex-calendar .day{height:422px;position:relative;border-left:1px solid #8882;background:repeating-linear-gradient(#8883 0px 1px,transparent 1px 85px)}.ex-calendar .day button{font-size:12px;display:block;text-align:left;padding:7px}.ex-calendar .day small{display:block}`}),e.jsxs("div",{className:"box",children:[e.jsxs(T,{children:[e.jsxs("b",{children:[g(s(0))," – ",g(s(f-1)),", ",s(0).getFullYear()]}),e.jsx("div",{className:"push",children:e.jsx(se,{value:a,set:o,names:"Day|Week|Month|Year"})}),e.jsx("button",{onClick:()=>l(i-f),children:"‹"}),e.jsx("button",{onClick:()=>l(0),children:"Today"}),e.jsx("button",{onClick:()=>l(i+f),children:"›"})]}),e.jsx("hr",{}),a<2?e.jsx("div",{style:{overflowX:"auto"},children:e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"54px repeat("+(a?6:1)+",1fr)",minWidth:a?640:200},children:[e.jsx("div",{children:["","9 AM","10 AM","11 AM","12 PM","1 PM"].map((h,x)=>e.jsx("div",{style:{height:x?85:30},children:e.jsx("small",{children:h})},x))}),Array.from({length:a?6:1},(h,x)=>e.jsxs("div",{children:[e.jsx("center",{style:{height:30},children:g(s(x))}),e.jsx("div",{className:"day",children:u.map((t,r)=>(r%5+i%6+6)%6===(a?x:0)&&e.jsxs("button",{style:{background:["#138afa32","#8565cf42","#16aa9433","#e8773933","#ed466334"][r%5],position:"absolute",left:3,right:3,top:r%3*34+(r>=5?169:5),height:r%3?103:62},onClick:()=>d(t+" · "+g(s(x))),children:[t,e.jsxs("small",{children:[9+Math.floor((r%3*34+(r>=5?169:5))/85),":00"]})]},r))})]},x))]})}):e.jsx(le,{n:a===2?7:4,children:Array.from({length:a===2?30:12},(h,x)=>e.jsx("button",{onClick:()=>{l(i+x*(a===2?1:30)),o(a-2)},children:g(s(x*(a===2?1:30)))},x))}),p&&e.jsxs(T,{children:[e.jsx("b",{children:p}),e.jsx("button",{className:"push",onClick:()=>d(null),children:"Close"})]})]})]})}k("h",Object.freeze(Object.defineProperty({__proto__:null,default:oe},Symbol.toStringTag,{value:"Module"})))})}}));
