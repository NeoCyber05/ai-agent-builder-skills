System.register(["./runtime.js"],(function(f,Le){"use strict";var x,e,V,_,M,I,P,F,B,q,$,O,T,z,C,A,H,W,Q;return{setters:[g=>{x=g.r,e=g.j,V=g.v,_=g.q,M=g.t,I=g.w,P=g.k,F=g.T,B=g.B,q=g.M,$=g.W,O=g.d,T=g.R,z=g.G,C=g.X,A=g.e,H=g.x,W=g.y,Q=g.b}],execute:(function(){const g=[{id:1,title:"Migrate users table",text:"Split accounts and profiles. Staging checks passed.",model:"Opus 5.5",time:"6m 14s",messages:9,tools:14,status:"waiting",steps:["Mapped schema and relations","Prepared migration","Dry run passed on staging","Confirm production change"]},{id:2,title:"Clean up CRM contacts",text:"Review possible duplicates before merging records.",model:"Sonnet 4.6",time:"2m",messages:2,tools:6,status:"failed",steps:["Imported contacts","Merge requires confirmation"]},{id:3,title:"Review PR #482",text:"Checking billing webhooks and running the test suite.",model:"Opus 5.5",time:"3m 42s",messages:12,tools:21,status:"running",steps:["Fetched pull request","Running unit tests"]},{id:4,title:"Release notes v2.4",text:"Grouping merged changes by feature and owner.",model:"Sonnet 4.6",time:"1m 8s",messages:4,tools:5,status:"running",steps:["Loaded release history","Grouping changes"]},{id:5,title:"Weekly metrics digest",text:"Combined metrics from three dashboards into one summary.",model:"Haiku 4.5",time:"18s",messages:1,tools:8,status:"done",steps:["Read dashboards","Generated summary"]}],Z=["Needs you","Running","Done"],ee=t=>["waiting","failed"].includes(t)?0:t==="running"?1:2,te={waiting:F,failed:F,running:M,done:P,rejected:I},ne={waiting:"#f1b353",failed:"#e06452",running:"#60afff",done:"#55bf8d",rejected:"#aaa"};function ae({initialTasks:t=g,onAction:a}){const[s,d]=x.useState(t),[r,m]=x.useState(!0),[i,p]=x.useState(s[0]?.id);function o(c,u){d(l=>l.map(n=>n.id===c.id?{...n,status:u}:n)),p(null),a?.(c.id,u)}return e.jsxs("div",{className:"inbox-example",children:[e.jsx("style",{children:`
 .inbox-example{color:light-dark(#17171b,#edecef);width:100%;font:500 12px/1.4 'Inter Variable',sans-serif;container-type:inline-size;--quiet:light-dark(#636366,#98989d);--base:light-dark(#eeeef1,#19191b);--surface:light-dark(white,#202022)}
 .inbox-example *{box-sizing:border-box}
 .inbox-example :is(header,footer){padding:0;height:auto}
 .inbox-example .ix-row,.inbox-example button{display:flex;align-items:center;gap:6px}
 .inbox-example button{border:none;background:none;color:inherit;font:inherit;cursor:pointer;padding:5px 8px;border-radius:6px}
 .inbox-example button:hover{filter:brightness(1.2);text-decoration:underline}
 .inbox-example .ix-toggle{padding:3px;background:var(--base);border-radius:9px;gap:0;color:var(--quiet)}
 .inbox-example button[aria-pressed=true]{background:var(--surface);color:light-dark(#17171b,#eee)}
 .inbox-example .ix-cols{display:grid;gap:8px;align-items:start}
 .inbox-example .ix-board{grid-template-columns:repeat(3,minmax(0,1fr))}
 .inbox-example .ix-lane{padding:5px;border-radius:11px;background:var(--base);min-width:0}
 .inbox-example .ix-label{padding:6px 8px;letter-spacing:1px;font-size:10px;text-transform:uppercase;color:var(--quiet)}
 .inbox-example .ix-count{background:#8882;padding:0 5px;border-radius:5px;margin-left:auto}
 .inbox-example .ix-item{background:var(--surface);border-radius:9px;box-shadow:0 1px 3px #0002;overflow-wrap:anywhere}
 .inbox-example .ix-item+.ix-item{margin-top:5px}
 .inbox-example button.ix-summary{padding:11px;display:block;width:100%;text-align:left}
 .inbox-example .ix-desc{margin:6px 0;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;color:var(--quiet);font-weight:430}
 .inbox-example .ix-meta{color:var(--quiet);font-size:11px;gap:4px}
 .inbox-example .ix-history{padding:10px 12px;border-top:1px solid #8882;color:var(--quiet)}
 .inbox-example ol{padding-left:17px;line-height:1.5}
 .inbox-example li{color:inherit;line-height:1.5}
 .inbox-example .ix-primary{background:light-dark(#222,#eee);color:light-dark(white,#181818)}
 @container(max-width:545px){.inbox-example .ix-board{grid-template-columns:1fr}.inbox-example .ix-crumb{display:none}}
 `}),e.jsxs("div",{className:"ix-row",style:{justifyContent:"space-between",marginBottom:16},children:[e.jsxs("div",{children:[e.jsx("span",{className:"ix-crumb",style:{color:"var(--quiet)"},children:"Agents　/"}),"Agent Inbox"]}),e.jsxs("div",{className:"ix-row ix-toggle",children:[e.jsxs("button",{"aria-pressed":r,onClick:()=>m(!0),children:[e.jsx(V,{size:13}),"Board"]}),e.jsxs("button",{"aria-pressed":!r,onClick:()=>m(!1),children:[e.jsx(_,{size:13}),"List"]})]})]}),e.jsx("div",{className:"ix-cols "+(r?"ix-board":""),children:Z.map((c,u)=>{const l=s.filter(n=>ee(n.status)===u);return e.jsxs("div",{className:"ix-lane",children:[e.jsxs("div",{className:"ix-row ix-label",children:[e.jsx(M,{size:11,fill:"#4ea5d7",color:"#4ea5d7"}),c,e.jsx("span",{className:"ix-count",children:l.length})]}),l.map(n=>{const b=te[n.status];return e.jsxs("div",{className:"ix-item",children:[e.jsxs("button",{type:"button",className:"ix-summary","aria-expanded":i===n.id,onClick:()=>p(i===n.id?null:n.id),children:[e.jsxs("span",{className:"ix-row",children:[e.jsx(B,{size:15,color:"#bc90f7"}),n.title]}),e.jsx("span",{className:"ix-desc",children:n.text}),e.jsxs("span",{className:"ix-row ix-meta",children:[e.jsx(b,{size:12,color:ne[n.status]}),n.status==="running"?n.time:n.status,e.jsx("span",{style:{flex:1}}),e.jsx(q,{size:12}),n.messages,e.jsx($,{size:12}),n.tools]})]}),i===n.id&&e.jsxs("div",{className:"ix-history",children:[n.model,e.jsx("ol",{children:n.steps.map(h=>e.jsx("li",{children:h},h))}),e.jsxs("div",{className:"ix-row",style:{justifyContent:"flex-end"},children:[n.status==="waiting"&&e.jsxs(e.Fragment,{children:[e.jsx("button",{onClick:()=>o(n,"rejected"),children:"Reject"}),e.jsx("button",{className:"ix-primary",onClick:()=>o(n,"running"),children:"Approve"})]}),n.status==="failed"&&e.jsxs("button",{className:"ix-primary",onClick:()=>o(n,"running"),children:[e.jsx(O,{size:12}),"Retry"]}),n.status==="running"&&e.jsx("button",{onClick:()=>o(n,"done"),children:"Mark done"})]})]})]},n.id)})]},c)})})]})}f("a",Object.freeze(Object.defineProperty({__proto__:null,default:ae},Symbol.toStringTag,{value:"Module"})));const G=["#44adff","#b282ff","#f451a5","#ffad4f","#3bcbba","#65d593","#f77961","#8e97ff"];function ie({children:t,color:a="#b5b5bb"}){return e.jsx("span",{className:"chip",style:{color:a,background:a+"1a"},children:t})}function re({i:t=0}){return e.jsx("span",{className:"mark",style:{color:G[t%G.length]}})}const R=[["fix/tool-backoff","Researcher loops on a rate-limited tool","github.search_code returns 429 and the Researcher retries without backing off – 2,400 calls in ten minutes.","Urgent"],["fix/checkout","Empty carts block checkout","The checkout agent reproduced an empty cart failure and prepared two regression tests.","High"],["docs/launch","Document the new plans","The Writer needs the latest limits for Pro and Team before publishing.","Normal"]];function se(){const[t,a]=x.useState(0),[s,d]=x.useState(!1);T.useEffect(()=>{if(s)return;const o=setInterval(()=>a(c=>(c+1)%R.length),9e3);return()=>clearInterval(o)},[s]);const[r,m,i,p]=R[t];return e.jsxs("div",{className:"local-agent-issue-stack",children:[e.jsx("style",{children:oe}),e.jsxs("div",{className:"surface",children:[e.jsxs("div",{className:"line head fade",children:[e.jsx(ie,{color:"#b36bed",children:"◔"}),e.jsx(z,{size:"1em"}),r,e.jsx("span",{className:"end",children:"Just now"}),e.jsx("button",{type:"button",onClick:()=>d(!s),"aria-label":"Pause or resume",children:s?"▷":"Ⅱ"})]}),e.jsx("b",{children:m}),e.jsx("p",{className:"fade",children:i}),e.jsxs("div",{className:"line",children:[e.jsx(re,{i:[6,3,0][t]}),p,e.jsx("button",{type:"button",className:"end fade",onClick:()=>a((t+1)%R.length),children:"Watchdog is on it　↠"})]})]})]})}const oe=`.local-agent-issue-stack {
  width: 100%;
  max-width: 446px;
  margin: auto;
  container-type: inline-size;
  font:
    500 16px/1.4 "Inter Variable",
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
      font-size: min(16px, 4cqw);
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
    padding: 1.35em;
    border-radius: 1.5em;
    box-shadow: 0 12px 30px #0004;
  }
  .surface b {
    font-size: 1.12em;
  }
  .surface p {
    margin: 0.55em 0 1.6em;
  }
}
`;f("b",Object.freeze(Object.defineProperty({__proto__:null,default:se},Symbol.toStringTag,{value:"Module"})));const S=["#44adff","#b282ff","#f451a5","#ffad4f","#3bcbba","#65d593","#f77961","#8e97ff"];function le({i:t=0}){return e.jsx("span",{className:"mark",style:{color:S[t%S.length]}})}function de({children:t,close:a}){return e.jsxs("div",{className:"foot line",role:"status",children:[e.jsx("span",{className:"fill",children:t}),e.jsx("button",{type:"button","aria-label":"Close details",onClick:a,children:e.jsx(C,{size:"1.2em"})})]})}const E=[["Researcher","Customer interviews","46","54","","Opus 5.5 · collecting quotes"],["Writer","Draft pricing page","25","64","","Sonnet 5.5 · idle"],["Reviewer","Review","89","11","","GPT-5 · reviewing copy"],["Ops","Rotate API keys · Needs you","34","66","","Gemini Flash · waiting for approval"]];function ce(){const[t,a]=x.useState(-1);return e.jsxs("div",{className:"local-agent-lanes",children:[e.jsx("style",{children:pe}),e.jsxs("div",{className:"surface",children:[e.jsxs("div",{className:"line head",children:[e.jsx("b",{children:"✧ Agents　 2 running　 1 needs you"}),e.jsx("small",{className:"end",children:"Last 30m"})]}),e.jsxs("div",{className:"timeline",children:[e.jsxs("div",{className:"line",children:[e.jsx("div",{className:"who"}),e.jsx("div",{className:"line fill",style:{justifyContent:"space-between"},children:["−25m","−20m","−15m","−10m","−5m","now"].map(s=>e.jsx("small",{children:s},s))}),e.jsx("div",{className:"duration"})]}),E.map(([s,d,r,m,i,p],o)=>e.jsxs("div",{className:"lane line",children:[e.jsxs("div",{className:"who",children:[e.jsx(le,{i:o})," ",s]}),e.jsxs("div",{className:"track",children:[o!==2&&e.jsx("span",{className:"span fade",style:{left:0,width:"20%",background:"#2c2c2e",border:"none"},children:["Pricing","Brief","","Setup"][o]}),e.jsx("button",{type:"button",className:"span","aria-pressed":o===t,onClick:()=>a(o),title:d+" · "+p,style:{left:r+"%",width:m+"%",color:S[o%8],backgroundColor:S[o%8]+"21"},children:e.jsx("span",{children:d})})]}),e.jsx("small",{className:"duration",children:i})]},s))]}),t>=0&&e.jsxs(de,{close:()=>a(-1),children:[e.jsx("b",{children:E[t][1]})," · ",E[t][5]]})]})]})}const pe=`.local-agent-lanes {
  width: 100%;
  max-width: 612px;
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
  .duration {
    display: none;
  }
  .track {
    height: 3.8em;
  }
}
`;f("c",Object.freeze(Object.defineProperty({__proto__:null,default:ce},Symbol.toStringTag,{value:"Module"})));const me={hubspot:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20512%20149%22%3E%3Cpath%20fill%3D%22%2345535e%22%20d%3D%22M.06%2027.679h17.852v39.662h37.651V27.679h17.875v97.358H55.563V84.542H17.912v40.495H.06zm129.933%2065.647c0%208.15-6.64%2014.782-14.788%2014.782c-8.151%200-14.787-6.632-14.787-14.782V51.41h-16.93v41.916c0%2017.487%2014.229%2031.711%2031.717%2031.711c17.484%200%2031.712-14.224%2031.712-31.711V51.41h-16.924zm64.186-41.425c-8.398%200-14.26%202.437-19.921%207.994V27.679h-16.985v59.705c0%2022.348%2016.158%2037.653%2034.311%2037.653c20.181%200%2037.863-15.578%2037.863-36.567c0-20.723-16.305-36.569-35.268-36.569m.422%2057.423c-11.509%200-20.31-9.612-20.31-20.854c0-11.244%208.801-20.859%2020.31-20.859c9.752%200%2018.558%209.615%2018.558%2020.859c0%2011.242-8.806%2020.854-18.558%2020.854m63.373-53.144c0-8.538%205.689-11.245%2011.917-11.245c5.014%200%2011.649%203.792%2015.979%208.398l11.103-13.001c-5.549-7.448-16.788-12.596-25.998-12.596c-18.421%200-31.694%2010.7-31.694%2028.444c0%2032.91%2040.497%2022.478%2040.497%2040.902c0%205.682-5.551%2010.698-11.913%2010.698c-10.026%200-13.278-4.876-17.881-10.024l-12.327%2012.729c7.86%209.617%2017.608%2014.495%2029.257%2014.495c17.47%200%2031.556-10.835%2031.556-27.767c0-36.566-40.496-25.188-40.496-41.033m85.21-5.233c-18.151%200-34.311%2015.296-34.311%2037.649v59.859h16.984v-32.369c5.662%205.553%2011.521%207.994%2019.922%207.994c18.962%200%2035.269-15.844%2035.269-36.567c0-20.992-17.687-36.566-37.864-36.566m3.018%2057.425c-11.508%200-20.31-9.625-20.31-20.859c0-11.244%208.802-20.859%2020.31-20.859c9.75%200%2018.557%209.615%2018.557%2020.859c0%2011.234-8.807%2020.859-18.557%2020.859m159.867.952c-10.018%200-12.862-4.332-12.862-10.971V68.965h15.572V54.069h-15.572v-19.64l-17.195%207.718v59.863c0%2015.306%2010.56%2023.027%2025.045%2023.027c2.167%200%205.15-.14%206.777-.541l4.199-15.438c-1.896.131-4.062.266-5.964.266%22%2F%3E%3Cpath%20fill%3D%22%23f8761f%22%20d%3D%22M461.278%2069.831c-3.256-5.602-7.836-10.093-13.562-13.474c-4.279-2.491-8.716-4.072-13.716-4.751v-17.8c5-2.123%208.103-6.822%208.103-12.304c0-7.472-5.992-13.527-13.458-13.527c-7.472%200-13.569%206.055-13.569%2013.527c0%205.482%202.924%2010.181%207.924%2012.304v17.808c-4%20.578-8.148%201.825-11.936%203.741c-7.737-5.876-33.107-25.153-47.948-36.412c.352-1.269.623-2.577.623-3.957c0-8.276-6.702-14.984-14.981-14.984S333.78%206.71%20333.78%2014.986s6.706%2014.985%2014.985%2014.985c2.824%200%205.436-.826%207.69-2.184l3.132%202.376l43.036%2031.008c-2.275%202.089-4.394%204.465-6.089%207.131C393.099%2073.737%20391%2079.717%20391%2086.24v1.361c0%204.579.87%208.902%202.352%2012.963c1.305%203.546%203.213%206.77%205.576%209.685l-14.283%2014.318a11.5%2011.5%200%200%200-12.166%202.668a11.5%2011.5%200%200%200-3.388%208.19c.001%203.093%201.206%206%203.394%208.187a11.5%2011.5%200%200%200%208.188%203.394a11.5%2011.5%200%200%200%208.191-3.394a11.5%2011.5%200%200%200%203.39-8.187c0-1.197-.185-2.365-.533-3.475l14.763-14.765c2.024%201.398%204.21%202.575%206.56%203.59c4.635%202.004%209.751%203.225%2015.35%203.225h1.026c6.19%200%2012.029-1.454%2017.518-4.428c5.784-3.143%2010.311-7.441%2013.731-12.928c3.438-5.502%205.331-11.581%205.331-18.269v-.334c0-6.579-1.523-12.649-4.722-18.21m-18.038%2030.973c-4.007%204.453-8.613%207.196-13.82%207.196h-.858c-2.974%200-5.883-.822-8.731-2.317c-3.21-1.646-5.65-3.994-7.647-6.967c-2.064-2.918-3.184-6.104-3.184-9.482v-1.026c0-3.321.637-6.47%202.243-9.444c1.717-3.251%204.036-5.779%207.12-7.789c3.028-1.996%206.262-2.975%209.864-2.975h.335c3.266%200%206.358.644%209.276%202.137c2.973%201.592%205.402%203.767%207.285%206.628c1.829%202.862%202.917%205.949%203.267%209.312c.055.699.083%201.415.083%202.099c0%204.564-1.744%208.791-5.233%2012.628%22%2F%3E%3C%2Fsvg%3E","slack-icon":"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20256%22%3E%3Cpath%20fill%3D%22%23e01e5a%22%20d%3D%22M53.841%20161.32c0%2014.832-11.987%2026.82-26.819%2026.82S.203%20176.152.203%20161.32c0-14.831%2011.987-26.818%2026.82-26.818H53.84zm13.41%200c0-14.831%2011.987-26.818%2026.819-26.818s26.819%2011.987%2026.819%2026.819v67.047c0%2014.832-11.987%2026.82-26.82%2026.82c-14.83%200-26.818-11.988-26.818-26.82z%22%2F%3E%3Cpath%20fill%3D%22%2336c5f0%22%20d%3D%22M94.07%2053.638c-14.832%200-26.82-11.987-26.82-26.819S79.239%200%2094.07%200s26.819%2011.987%2026.819%2026.819v26.82zm0%2013.613c14.832%200%2026.819%2011.987%2026.819%2026.819s-11.987%2026.819-26.82%2026.819H26.82C11.987%20120.889%200%20108.902%200%2094.069c0-14.83%2011.987-26.818%2026.819-26.818z%22%2F%3E%3Cpath%20fill%3D%22%232eb67d%22%20d%3D%22M201.55%2094.07c0-14.832%2011.987-26.82%2026.818-26.82s26.82%2011.988%2026.82%2026.82s-11.988%2026.819-26.82%2026.819H201.55zm-13.41%200c0%2014.832-11.988%2026.819-26.82%2026.819c-14.831%200-26.818-11.987-26.818-26.82V26.82C134.502%2011.987%20146.489%200%20161.32%200s26.819%2011.987%2026.819%2026.819z%22%2F%3E%3Cpath%20fill%3D%22%23ecb22e%22%20d%3D%22M161.32%20201.55c14.832%200%2026.82%2011.987%2026.82%2026.818s-11.988%2026.82-26.82%2026.82c-14.831%200-26.818-11.988-26.818-26.82V201.55zm0-13.41c-14.831%200-26.818-11.988-26.818-26.82c0-14.831%2011.987-26.818%2026.819-26.818h67.25c14.832%200%2026.82%2011.987%2026.82%2026.819s-11.988%2026.819-26.82%2026.819z%22%2F%3E%3C%2Fsvg%3E","notion-icon":"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20268%22%3E%3Cpath%20fill%3D%22%23fff%22%20d%3D%22M16.092%2011.538L164.09.608c18.179-1.56%2022.85-.508%2034.28%207.801l47.243%2033.282C253.406%2047.414%20256%2048.975%20256%2055.207v182.527c0%2011.439-4.155%2018.205-18.696%2019.24L65.44%20267.378c-10.913.517-16.11-1.043-21.825-8.327L8.826%20213.814C2.586%20205.487%200%20199.254%200%20191.97V29.726c0-9.352%204.155-17.153%2016.092-18.188%22%2F%3E%3Cpath%20d%3D%22M164.09.608L16.092%2011.538C4.155%2012.573%200%2020.374%200%2029.726v162.245c0%207.284%202.585%2013.516%208.826%2021.843l34.789%2045.237c5.715%207.284%2010.912%208.844%2021.825%208.327l171.864-10.404c14.532-1.035%2018.696-7.801%2018.696-19.24V55.207c0-5.911-2.336-7.614-9.21-12.66l-1.185-.856L198.37%208.409C186.94.1%20182.27-.952%20164.09.608M69.327%2052.22c-14.033.945-17.216%201.159-25.186-5.323L23.876%2030.778c-2.06-2.086-1.026-4.69%204.163-5.207l142.274-10.395c11.947-1.043%2018.17%203.12%2022.842%206.758l24.401%2017.68c1.043.525%203.638%203.637.517%203.637L71.146%2052.095zm-16.36%20183.954V81.222c0-6.767%202.077-9.887%208.3-10.413L230.02%2060.93c5.724-.517%208.31%203.12%208.31%209.879v153.917c0%206.767-1.044%2012.49-10.387%2013.008l-161.487%209.361c-9.343.517-13.489-2.594-13.489-10.921M212.377%2089.53c1.034%204.681%200%209.362-4.681%209.897l-7.783%201.542v114.404c-6.758%203.637-12.981%205.715-18.18%205.715c-8.308%200-10.386-2.604-16.609-10.396l-50.898-80.079v77.476l16.1%203.646s0%209.362-12.989%209.362l-35.814%202.077c-1.043-2.086%200-7.284%203.63-8.318l9.351-2.595V109.823l-12.98-1.052c-1.044-4.68%201.55-11.439%208.826-11.965l38.426-2.585l52.958%2081.113v-71.76l-13.498-1.552c-1.043-5.733%203.111-9.896%208.3-10.404z%22%2F%3E%3C%2Fsvg%3E",stripe:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20512%20214%22%3E%3Cpath%20fill%3D%22%23635bff%22%20d%3D%22M512%20110.08c0-36.409-17.636-65.138-51.342-65.138c-33.85%200-54.33%2028.73-54.33%2064.854c0%2042.808%2024.179%2064.426%2058.88%2064.426c16.925%200%2029.725-3.84%2039.396-9.244v-28.445c-9.67%204.836-20.764%207.823-34.844%207.823c-13.796%200-26.027-4.836-27.591-21.618h69.547c0-1.85.284-9.245.284-12.658m-70.258-13.511c0-16.071%209.814-22.756%2018.774-22.756c8.675%200%2017.92%206.685%2017.92%2022.756zm-90.31-51.627c-13.939%200-22.899%206.542-27.876%2011.094l-1.85-8.818h-31.288v165.83l35.555-7.537l.143-40.249c5.12%203.698%2012.657%208.96%2025.173%208.96c25.458%200%2048.64-20.48%2048.64-65.564c-.142-41.245-23.609-63.716-48.498-63.716m-8.534%2097.991c-8.391%200-13.37-2.986-16.782-6.684l-.143-52.765c3.698-4.124%208.818-6.968%2016.925-6.968c12.942%200%2021.902%2014.506%2021.902%2033.137c0%2019.058-8.818%2033.28-21.902%2033.28M241.493%2036.551l35.698-7.68V0l-35.698%207.538zm0%2010.809h35.698v124.444h-35.698zm-38.257%2010.524L200.96%2047.36h-30.72v124.444h35.556V87.467c8.39-10.951%2022.613-8.96%2027.022-7.396V47.36c-4.551-1.707-21.191-4.836-29.582%2010.524m-71.112-41.386l-34.702%207.395l-.142%20113.92c0%2021.05%2015.787%2036.551%2036.836%2036.551c11.662%200%2020.195-2.133%2024.888-4.693V140.8c-4.55%201.849-27.022%208.391-27.022-12.658V77.653h27.022V47.36h-27.022zM35.982%2083.484c0-5.546%204.551-7.68%2012.09-7.68c10.808%200%2024.461%203.272%2035.27%209.103V51.484c-11.804-4.693-23.466-6.542-35.27-6.542C19.2%2044.942%200%2060.018%200%2085.192c0%2039.252%2054.044%2032.995%2054.044%2049.92c0%206.541-5.688%208.675-13.653%208.675c-11.804%200-26.88-4.836-38.827-11.378v33.849c13.227%205.689%2026.596%208.106%2038.827%208.106c29.582%200%2049.92-14.648%2049.92-40.106c-.142-42.382-54.329-34.845-54.329-50.774%22%2F%3E%3C%2Fsvg%3E","vercel-icon":"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20222%22%3E%3Cpath%20d%3D%22m128%200l128%20221.705H0z%22%2F%3E%3C%2Fsvg%3E","github-icon":"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20250%22%3E%3Cpath%20fill%3D%22%23161614%22%20d%3D%22M128.001%200C57.317%200%200%2057.307%200%20128.001c0%2056.554%2036.676%20104.535%2087.535%20121.46c6.397%201.185%208.746-2.777%208.746-6.158c0-3.052-.12-13.135-.174-23.83c-35.61%207.742-43.124-15.103-43.124-15.103c-5.823-14.795-14.213-18.73-14.213-18.73c-11.613-7.944.876-7.78.876-7.78c12.853.902%2019.621%2013.19%2019.621%2013.19c11.417%2019.568%2029.945%2013.911%2037.249%2010.64c1.149-8.272%204.466-13.92%208.127-17.116c-28.431-3.236-58.318-14.212-58.318-63.258c0-13.975%205-25.394%2013.188-34.358c-1.329-3.224-5.71-16.242%201.24-33.874c0%200%2010.749-3.44%2035.21%2013.121c10.21-2.836%2021.16-4.258%2032.038-4.307c10.878.049%2021.837%201.47%2032.066%204.307c24.431-16.56%2035.165-13.12%2035.165-13.12c6.967%2017.63%202.584%2030.65%201.255%2033.873c8.207%208.964%2013.173%2020.383%2013.173%2034.358c0%2049.163-29.944%2059.988-58.447%2063.157c4.591%203.972%208.682%2011.762%208.682%2023.704c0%2017.126-.148%2030.91-.148%2035.126c0%203.407%202.304%207.398%208.792%206.14C219.37%20232.5%20256%20184.537%20256%20128.002C256%2057.307%20198.691%200%20128.001%200m-80.06%20182.34c-.282.636-1.283.827-2.194.39c-.929-.417-1.45-1.284-1.15-1.922c.276-.655%201.279-.838%202.205-.399c.93.418%201.46%201.293%201.139%201.931m6.296%205.618c-.61.566-1.804.303-2.614-.591c-.837-.892-.994-2.086-.375-2.66c.63-.566%201.787-.301%202.626.591c.838.903%201%202.088.363%202.66m4.32%207.188c-.785.545-2.067.034-2.86-1.104c-.784-1.138-.784-2.503.017-3.05c.795-.547%202.058-.055%202.861%201.075c.782%201.157.782%202.522-.019%203.08m7.304%208.325c-.701.774-2.196.566-3.29-.49c-1.119-1.032-1.43-2.496-.726-3.27c.71-.776%202.213-.558%203.315.49c1.11%201.03%201.45%202.505.701%203.27m9.442%202.81c-.31%201.003-1.75%201.459-3.199%201.033c-1.448-.439-2.395-1.613-2.103-2.626c.301-1.01%201.747-1.484%203.207-1.028c1.446.436%202.396%201.602%202.095%202.622m10.744%201.193c.036%201.055-1.193%201.93-2.715%201.95c-1.53.034-2.769-.82-2.786-1.86c0-1.065%201.202-1.932%202.733-1.958c1.522-.03%202.768.818%202.768%201.868m10.555-.405c.182%201.03-.875%202.088-2.387%202.37c-1.485.271-2.861-.365-3.05-1.386c-.184-1.056.893-2.114%202.376-2.387c1.514-.263%202.868.356%203.061%201.403%22%2F%3E%3C%2Fsvg%3E"};function v(t){return e.jsx("img",{src:me[t],width:18,height:18,alt:"",style:{flexShrink:0}})}function ge({children:t,...a}){return e.jsx("div",{className:"r",...a,children:t})}function xe({onAction:t}){const[a,s]=x.useState(-1),[d,r]=x.useState([2,5]);return e.jsxs("div",{className:"ex-agent-ledger",style:{width:"100%",maxWidth:680},children:[e.jsx("style",{children:`.ex-agent-ledger{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-agent-ledger *{box-sizing:border-box;min-width:0}
.ex-agent-ledger :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-agent-ledger :is(button,select,summary){cursor:pointer}
.ex-agent-ledger button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-agent-ledger button:hover,.ex-agent-ledger button[aria-pressed=true]{background:#8883}
.ex-agent-ledger button:disabled{opacity:.4;cursor:default}
.ex-agent-ledger .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-agent-ledger .primary:hover{opacity:.84}
.ex-agent-ledger .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-agent-ledger .r+.r{margin-top:9px}
.ex-agent-ledger .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-agent-ledger .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-agent-ledger .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-agent-ledger .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-agent-ledger .tabs button[aria-pressed=true],.ex-agent-ledger .tabs button:hover{color:inherit;background:#8883}
.ex-agent-ledger small,.ex-agent-ledger .quiet{color:var(--dim);font-weight:430}
.ex-agent-ledger small{font-size:11.5px}
.ex-agent-ledger .push{margin-left:auto}
.ex-agent-ledger .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-agent-ledger hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-agent-ledger progress{accent-color:var(--blue)}
.ex-agent-ledger :is(h2,h3,p){margin:0}
.ex-agent-ledger button svg{flex:none}
.ex-agent-ledger option{background:var(--plate)}
@container(max-width:620px){.ex-agent-ledger .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-agent-ledger .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-agent-ledger *{animation:none!important;transition:none!important}}
.ex-agent-ledger .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-agent-ledger .line+.line{border-top:1px solid var(--line)}.ex-agent-ledger button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-agent-ledger .strip{overflow:auto}.ex-agent-ledger .dot{width:7px;height:7px;border-radius:2px;flex:none}`}),e.jsxs("div",{className:"box",children:[e.jsxs(ge,{children:[e.jsx(A,{size:14,color:"#389bf8"}),e.jsx("b",{children:"Ledger"}),e.jsx("small",{children:"Launch agent"}),e.jsx("span",{className:"push"}),8-d.length," changes · ",d.length," undone"]}),e.jsx("hr",{}),["Sent email to 3,812 customers","Posted in #launch","Updated Q4 Goals","Updated Pricing FAQ","Created coupon LAUNCH20","Changed price of Pro plan","Deployed affectui.com","Merged PR #482"].map((m,i)=>e.jsxs("button",{className:"line",onClick:()=>{r(d.includes(i)?d.filter(p=>p!==i):[...d,i]),t?.(m)},children:[[v("hubspot"),v("slack-icon"),v("notion-icon"),v("notion-icon"),v("stripe"),v("stripe"),v("vercel-icon"),v("github-icon")][i],e.jsxs("span",{style:{textDecoration:d.includes(i)?"line-through":"",opacity:d.includes(i)?.55:1},children:[m,e.jsx("br",{}),e.jsx("small",{children:["New price and code LAUNCH20","With a link to the pricing page","Q3 actuals → $34 per seat","3 answers rewritten","20% off the first year","$29 / month → $34 / month","#481 → #483 in production","pricing-v2 → main"][i]})]}),e.jsx("small",{className:"push",children:d.includes(i)?"Undone · Restore":i+2+"m ago · Undo"})]},m))]})]})}f("d",Object.freeze(Object.defineProperty({__proto__:null,default:xe},Symbol.toStringTag,{value:"Module"})));const U=["#44adff","#b282ff","#f451a5","#ffad4f","#3bcbba","#65d593","#f77961","#8e97ff"];function ue({children:t,color:a="#b5b5bb"}){return e.jsx("span",{className:"chip",style:{color:a,background:a+"1a"},children:t})}function he({children:t,close:a}){return e.jsxs("div",{className:"foot line",role:"status",children:[e.jsx("span",{className:"fill",children:t}),e.jsx("button",{type:"button","aria-label":"Close details",onClick:a,children:e.jsx(C,{size:"1.2em"})})]})}const y=[{name:"Plan",model:"Split the coupon feature",description:"",status:"",x:10,y:17,width:19,info:"15 planned tasks"},{name:"Build",model:"Tests ready to be run",description:"",status:"",x:30,y:17,width:19,info:"Changed 7 files"},{name:"QA",model:"All 6 checks passed",description:"",status:"",x:50,y:17,width:19,info:"6 tests passed"},{name:"Review",model:"Scanning the diff",description:"",status:"",x:70,y:17,width:19,info:"Reviewing checkout"},{name:"Ship",model:"Waiting for review",description:"",status:"",x:90,y:17,width:19,info:"Waiting for review"},{name:"Checkout · 375px",model:"Screenshot · QA",description:"",status:"",x:10,y:83,width:19,info:"Mobile layout passed"},{name:"Checkout · 1440px",model:"Screenshot · QA",description:"",status:"",x:30,y:83,width:19,info:"Desktop layout passed"},{name:"Coupon applied",model:"Screenshot · QA",description:"",status:"",x:50,y:83,width:19,info:"Discount applied"},{name:"Build log",model:"Log · Build",description:"",status:"",x:70,y:83,width:19,info:"Build passed in 2.4s"},{name:"Security scan",model:"Passing · Security",description:"",status:"",x:90,y:83,width:19,info:"0 vulnerabilities"}],be=[[0,1],[1,2],[2,3],[3,4],[1,6],[2,7],[3,8],[4,9]];function fe(){const[t,a]=x.useState(-1);return e.jsxs("div",{className:"local-agent-loop",children:[e.jsx("style",{children:ve}),e.jsxs("div",{className:"surface",children:[e.jsxs("div",{className:"line head",children:[e.jsx("b",{children:"Dev loop　 5 steps · frontend"}),e.jsx("small",{className:"end",children:"Iteration 3　1m 42s　192K tokens"})]}),e.jsx("small",{children:"Steps"}),e.jsxs("div",{className:"diagram",children:[e.jsx("svg",{"aria-hidden":"true",className:"edges",width:"100%",height:"100%",viewBox:"0 0 100 100",preserveAspectRatio:"none",children:be.map(([s,d,r=0],m)=>{const i=y[s],p=y[d],o=(i.y+p.y)/2,c=(i.x+p.x)/2,u=Math.abs(i.y-p.y)>20?"M"+i.x+" "+i.y+" V"+o+" H"+p.x+" V"+p.y:"M"+i.x+" "+i.y+" H"+c+" V"+p.y+" H"+p.x;return e.jsx("path",{d:u,fill:"none",stroke:t===s||t===d?U[r%8]:t<0?U[r%8]+"77":"#343438",vectorEffect:"non-scaling-stroke",strokeWidth:t===s||t===d?1.5:.8,strokeLinejoin:"round"},m)})}),y.map(({name:s,model:d,description:r,status:m,x:i,y:p,width:o},c)=>e.jsxs("button",{type:"button",className:"node",style:{left:i+"%",top:p+"%",width:o+"%"},onClick:()=>{a(t===c?-1:c)},"aria-pressed":t===c,children:[c>4&&e.jsx("div",{className:"artifact",children:e.jsx(ue,{color:"#65d593",children:"Pass"})}),e.jsx("b",{children:s}),e.jsx("small",{children:d})]},c))]}),e.jsx("small",{children:"Artifacts · 5"}),t>=0&&e.jsxs(he,{close:()=>a(-1),children:[e.jsx("b",{children:y[t].name})," ·"," ",y[t].info||y[t].description||y[t].model," "]})]})]})}const ve=`.local-agent-loop {
  width: 100%;
  max-width: 662px;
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
  .node {
    padding: 0.55em;
    background: #2b2b2e;
    font-size: 0.91em;
  }
  .node:nth-of-type(4) {
    background: #253146;
  }
  .artifact {
    height: 5em;
    background: repeating-linear-gradient(#333338 0 0.5em, #2a2a2d 0.5em 0.7em);
    text-align: right;
    margin-bottom: 0.5em;
  }
  .diagram:before {
    content: "↰ QA → Build 2×　　　 ↰ Changes requested";
    position: absolute;
    top: 44%;
    left: 23%;
    color: #aaa;
    font-size: 0.9em;
  }
}
`;f("e",Object.freeze(Object.defineProperty({__proto__:null,default:fe},Symbol.toStringTag,{value:"Module"})));const D=["#44adff","#b282ff","#f451a5","#ffad4f","#3bcbba","#65d593","#f77961","#8e97ff"];function we({children:t,color:a="#b5b5bb"}){return e.jsx("span",{className:"chip",style:{color:a,background:a+"1a"},children:t})}function K({i:t=0}){return e.jsx("span",{className:"mark",style:{color:D[t%D.length]}})}function ye({children:t,close:a}){return e.jsxs("div",{className:"foot line",role:"status",children:[e.jsx("span",{className:"fill",children:t}),e.jsx("button",{type:"button","aria-label":"Close details",onClick:a,children:e.jsx(C,{size:"1.2em"})})]})}const w=[{name:"Inbox",model:"Mail, chat and tickets",description:`Locked out after 2FA
Our plan renews next week
Pricing for 40 seats?`,status:"3",x:15,y:17,width:30,info:"3 requests waiting for dispatch"},{name:"Dispatcher",model:"Sorts every request",description:`Export crashes on large CSV
Can we pause instead of cancel?
Account access`,status:"Sorting",x:50,y:17,width:37,info:"Route by customer intent and urgency"},{name:"You",model:"When it isn’t sure",description:"Can we pause instead of cancel?",status:"1",x:85,y:17,width:30,info:"Plan renewal is tomorrow. Could you pause it for a month?"},{name:"BILLING",model:"13",description:`Need a VAT invoice for Q1
Charged twice for March
Invoice shows wrong address`,status:"",x:16,y:69,width:32,info:"Invoices and refunds"},{name:"SUPPORT",model:"17",description:`Reset link never arrives
CSV import drops rows
SSO login loops back`,status:"",x:50,y:69,width:32,info:"Account access and bug triage"},{name:"SALES",model:"7",description:`Demo for our team?
Startup plan for 40 seats?`,status:"",x:84,y:69,width:32,info:"New leads and pricing"}],ke=[[0,1],[1,2,2],[1,3],[1,4],[1,5]];function je(){const[t,a]=x.useState(-1),[s,d]=x.useState("");return e.jsxs("div",{className:"local-agent-mailroom",children:[e.jsx("style",{children:Ne}),e.jsxs("div",{className:"surface",children:[e.jsxs("div",{className:"diagram",children:[e.jsx("svg",{"aria-hidden":"true",className:"edges",width:"100%",height:"100%",viewBox:"0 0 100 100",preserveAspectRatio:"none",children:ke.map(([r,m,i=0],p)=>{const o=w[r],c=w[m],u=(o.y+c.y)/2,l=(o.x+c.x)/2,n=Math.abs(o.y-c.y)>20?"M"+o.x+" "+o.y+" V"+u+" H"+c.x+" V"+c.y:"M"+o.x+" "+o.y+" H"+l+" V"+c.y+" H"+c.x;return e.jsx("path",{d:n,fill:"none",stroke:t===r||t===m?D[i%8]:t<0?D[i%8]+"77":"#343438",vectorEffect:"non-scaling-stroke",strokeWidth:t===r||t===m?1.5:.8,strokeLinejoin:"round"},p)})}),w.map(({name:r,model:m,description:i,status:p,x:o,y:c,width:u},l)=>e.jsxs("button",{type:"button",className:"node",style:{left:o+"%",top:c+"%",width:u+"%"},onClick:()=>{a(t===l?-1:l)},"aria-pressed":t===l,children:[e.jsxs("div",{className:"line",children:[e.jsx(K,{i:l}),e.jsxs("div",{className:"fill",children:[e.jsx("b",{children:r})," ",e.jsx("small",{children:m})]}),p&&e.jsx(we,{children:p})]}),(l===2&&s?["Sent to "+s]:i.split(`
`)).map((n,b)=>e.jsxs("div",{className:l<3?"desc":"panel",children:[e.jsx(K,{i:b+1})," ",n,l>2&&e.jsxs("small",{children:[["Northwind Ops","Lars Erik","Run Holdings"][b]," ·"," ",3+b,"m"]})]},n))]},l))]}),t>=0&&e.jsxs(ye,{close:()=>a(-1),children:[e.jsx("b",{children:w[t].name})," ·"," ",w[t].info||w[t].description||w[t].model," ",t===2&&w.slice(3).map(r=>e.jsx("button",{type:"button",className:"chip",onClick:()=>d(r.name),children:r.name},r.name))]})]})]})}const Ne=`.local-agent-mailroom {
  width: 100%;
  max-width: 712px;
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
  .surface {
    container-type: inline-size;
    font-size: min(11px, 2.55cqw);
  }
  .diagram {
    position: relative;
    height: 33em;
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
      height: 37.949999999999996em;
    }
  }
  .node {
    background: #1b1b1e;
  }
  .node .desc {
    font-size: 0.92em;
  }
  .node .panel {
    margin-top: 0.45em;
    background: #222225;
  }
  @container (max-width:430px) {
    .diagram {
      height: 46em;
    }
    .node {
      font-size: 0.94em;
    }
  }
}
`;f("f",Object.freeze(Object.defineProperty({__proto__:null,default:je},Symbol.toStringTag,{value:"Module"})));function ze({children:t,...a}){return e.jsx("div",{className:"r",...a,children:t})}function Ce({onAction:t}){const a=["#519bff","#9765ef","#ed5095","#ed9b32","#18c6b0","#929195"],[s,d]=x.useState(-1),r=l=>{d(l===s?-1:l),t?.(l)},m=[["Question","","Brief"],["Search","","Split work"],["Read docs","Results","","Draft notes"],["","Write fix","Trace","Screenshots"],["","Tests","","Proofread"],["","","Review","","Help article"],["","","Staging","E2E tests","Translate"],["","","Sign-off","Load test","Publish docs"],["","Production"]],i=[[0,0,1,0,3],[1,0,2,0,3],[2,0,3,1,3],[0,2,1,2,0],[1,2,3,2,0],[3,2,5,2,0],[1,2,2,1,1],[2,1,4,1,1],[4,1,5,2,1],[1,2,2,3,2],[2,3,4,3,2],[4,3,5,2,2],[4,3,5,4,0],[5,4,7,4,0],[5,2,6,3,4],[6,3,7,3,4],[7,3,7,2,4],[5,2,7,2,0],[7,2,8,1,0]],p=["Planner","Coder","Writer","Research","QA"],o=(l,n)=>[95+l*570/(m.length-1),36+n*73],c=(l,n)=>l*10+n,u=([l,n,b,h,k])=>s<0||k===s;return e.jsxs("div",{className:"ex-agent-metro-map",style:{width:"100%",maxWidth:810},children:[e.jsx("style",{children:`.ex-agent-metro-map{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-agent-metro-map *{box-sizing:border-box;min-width:0}
.ex-agent-metro-map :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-agent-metro-map :is(button,select,summary){cursor:pointer}
.ex-agent-metro-map button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-agent-metro-map button:hover,.ex-agent-metro-map button[aria-pressed=true]{background:#8883}
.ex-agent-metro-map button:disabled{opacity:.4;cursor:default}
.ex-agent-metro-map .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-agent-metro-map .primary:hover{opacity:.84}
.ex-agent-metro-map .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-agent-metro-map .r+.r{margin-top:9px}
.ex-agent-metro-map .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-agent-metro-map .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-agent-metro-map .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-agent-metro-map .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-agent-metro-map .tabs button[aria-pressed=true],.ex-agent-metro-map .tabs button:hover{color:inherit;background:#8883}
.ex-agent-metro-map small,.ex-agent-metro-map .quiet{color:var(--dim);font-weight:430}
.ex-agent-metro-map small{font-size:11.5px}
.ex-agent-metro-map .push{margin-left:auto}
.ex-agent-metro-map .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-agent-metro-map hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-agent-metro-map progress{accent-color:var(--blue)}
.ex-agent-metro-map :is(h2,h3,p){margin:0}
.ex-agent-metro-map button svg{flex:none}
.ex-agent-metro-map option{background:var(--plate)}
@container(max-width:620px){.ex-agent-metro-map .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-agent-metro-map .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-agent-metro-map .train{display:none}.ex-agent-metro-map *{animation:none!important;transition:none!important}}
.ex-agent-metro-map .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-agent-metro-map .line+.line{border-top:1px solid var(--line)}.ex-agent-metro-map button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-agent-metro-map .strip{overflow:auto}.ex-agent-metro-map .dot{width:7px;height:7px;border-radius:2px;flex:none}`}),e.jsxs("div",{className:"box",children:[e.jsxs(ze,{children:[e.jsx(A,{size:14,color:"#389bf8"}),e.jsx("b",{children:"Ship v2.4"}),e.jsx("span",{className:"push"}),p.map((l,n)=>e.jsx("button",{style:{color:a[n],padding:4,fontSize:11},onClick:()=>r(n),children:l},l))]}),e.jsx("hr",{}),e.jsx("div",{className:"strip",children:e.jsxs("div",{style:{position:"relative",width:760,height:405,margin:"auto"},children:[e.jsx("svg",{width:760,height:405,children:i.map(([l,n,b,h,k,L],j)=>{const[N,Ae]=o(l,n),[Re,Ee]=o(b,h),Y="M"+N+" "+Ae+" L"+Re+" "+Ee;return e.jsxs("g",{children:[e.jsx("path",{fill:"none",stroke:a[k],strokeWidth:L||2,opacity:u(i[j])?1:.09,d:Y}),u(i[j])&&[1,4,7,10,15].includes(j)&&e.jsx("circle",{className:"train",r:"4.5",fill:a[k],stroke:"var(--plate)",children:e.jsx("animateMotion",{dur:"3s",repeatCount:"indefinite",path:Y})})]},j)})}),m.map((l,n)=>l.map((b,h)=>{if(!b)return null;const[k,L]=o(n,h),j=b;return e.jsx("button",{style:{position:"absolute",left:k,top:L,transform:"translate(-50%,-50%)",borderRadius:"50%",width:12,height:12,padding:0,border:"2px solid var(--blue)",background:"var(--plate)",outline:s===c(n,h)?"2px solid var(--blue)":""},onClick:()=>r(i.find(N=>N[0]===n&&N[1]===h||N[2]===n&&N[3]===h)?.[4]??0),children:e.jsx("small",{style:{position:"absolute",top:h%2?14:-24,whiteSpace:"nowrap",color:"inherit"},children:j})},c(n,h))}))]})}),e.jsx("small",{children:s<0?"Select a route":p[s]+" · "+i.filter(u).length+" connections"})]})]})}f("g",Object.freeze(Object.defineProperty({__proto__:null,default:Ce},Symbol.toStringTag,{value:"Module"})));const X=["#44adff","#b282ff","#f451a5","#ffad4f","#3bcbba","#65d593","#f77961","#8e97ff"];function Se({children:t,color:a="#b5b5bb"}){return e.jsx("span",{className:"chip",style:{color:a,background:a+"1a"},children:t})}function De({i:t=0}){return e.jsx("span",{className:"mark",style:{color:X[t%X.length]}})}const J=[["Built the preview in 41s","2.7s"],["Drafted the release notes","2.8s"],["Compared 38 commits","2.4s"],["Checked release branch","0.9s"],["Read release brief","0.8s"]];function Me(){const[t,a]=x.useState(""),[s,d]=x.useState(!1);return e.jsxs("div",{className:"local-agent-monitor",children:[e.jsx("style",{children:Fe}),e.jsx("div",{className:"surface",children:e.jsxs("div",{tabIndex:0,onKeyDown:r=>{r.target===r.currentTarget&&!t&&(r.key==="Escape"&&a("Declined"),r.key==="Enter"&&a("Allowed"))},children:[e.jsxs("div",{className:"line wrap head",children:[e.jsx("span",{style:{color:"#fa8e61",fontSize:"1.45em"},children:"✳"}),e.jsxs("div",{className:"fill",children:[e.jsx("b",{children:"Claude Opus 5.5"}),e.jsx("small",{children:"Release agent · web"})]}),e.jsx("span",{children:"$0.060"}),e.jsx(Se,{color:"#ffcc44",children:t||"● Needs you"}),e.jsx("button",{type:"button",onClick:()=>d(!s),"aria-label":"Toggle log",children:e.jsx(H,{size:"1em"})})]}),e.jsxs("div",{className:"line panel",children:[e.jsx(z,{size:"1em"}),e.jsx("b",{children:"Ready to ship"}),e.jsx("code",{className:"fill",children:"gh release create v3.0"}),e.jsx("small",{children:"0:15"})]}),e.jsxs("div",{className:"line head",children:[J.map(([r])=>e.jsx("i",{className:"fill meter"},r)),e.jsx(De,{i:3})]}),J.slice(0,s?5:3).map(([r,m],i)=>e.jsxs("div",{className:"item line fade",children:[i===0?e.jsx(W,{size:"1em"}):i===1?e.jsx(Q,{size:"1em"}):e.jsx(z,{size:"1em"}),r,e.jsx("small",{className:"end",children:m})]},r)),e.jsxs("div",{className:"line wrap",style:{marginTop:"1em"},children:[t?e.jsx("button",{type:"button",className:"chip",onClick:()=>a(""),children:"Reset"}):e.jsxs(e.Fragment,{children:[e.jsxs("button",{type:"button",onClick:()=>a("Declined"),children:["Decline ",e.jsx("kbd",{children:"Esc"})]}),e.jsx("button",{type:"button",className:"cta",onClick:()=>a("Allowed"),children:"Allow ↵"})]}),e.jsx("small",{className:"end",children:"4/6"}),e.jsx("button",{type:"button",onClick:()=>d(!s),children:"Log ↗"})]})]})})]})}const Fe=`.local-agent-monitor {
  width: 100%;
  max-width: 548px;
  margin: auto;
  container-type: inline-size;
  font:
    500 19px/1.4 "Inter Variable",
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
  .wrap {
    flex-wrap: wrap;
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
  .item {
    width: 100%;
    padding: 0.45em 0.2em;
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
      font-size: min(19px, 4cqw);
      padding: 0.8em;
    }
    .line {
      gap: 0.4em;
    }
    .cols {
      gap: 0.4em;
    }
  }
  .panel {
    background: #393324;
    margin-bottom: 1em;
    padding: 0.55em;
  }
  .panel code {
    background: #1c1c1d;
  }
  .fill small {
    display: block;
  }
  .meter {
    height: 0.4em;
  }
  .surface {
    border: 1px solid #303034;
    box-shadow: 0 12px 24px #0003;
  }
}
`;f("h",Object.freeze(Object.defineProperty({__proto__:null,default:Me},Symbol.toStringTag,{value:"Module"})))})}}));
