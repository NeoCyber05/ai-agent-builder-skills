System.register(["./runtime.js"],(function(j,ze){"use strict";var x,e,P,R,L,_,I,D,B,W,$,E,V,Q;return{setters:[h=>{x=h.r,e=h.j,P=h.X,R=h.G,L=h.w,_=h.h,I=h.x,D=h.g,B=h.B,W=h.o,$=h.d,E=h.y,V=h.i,Q=h.k}],execute:(function(){const h=["#44adff","#b282ff","#f451a5","#ffad4f","#3bcbba","#65d593","#f77961","#8e97ff"];function J({children:t,color:n="#b5b5bb"}){return e.jsx("span",{className:"chip",style:{color:n,background:n+"1a"},children:t})}function Y({children:t,close:n}){return e.jsxs("div",{className:"foot line",role:"status",children:[e.jsx("span",{className:"fill",children:t}),e.jsx("button",{type:"button","aria-label":"Close details",onClick:n,children:e.jsx(P,{size:"1.2em"})})]})}const S=[{name:"Plan",model:"Split the coupon feature",description:"",status:"",x:10,y:17,width:19,info:"15 planned tasks"},{name:"Build",model:"Tests ready to be run",description:"",status:"",x:30,y:17,width:19,info:"Changed 7 files"},{name:"QA",model:"All 6 checks passed",description:"",status:"",x:50,y:17,width:19,info:"6 tests passed"},{name:"Review",model:"Scanning the diff",description:"",status:"",x:70,y:17,width:19,info:"Reviewing checkout"},{name:"Ship",model:"Waiting for review",description:"",status:"",x:90,y:17,width:19,info:"Waiting for review"},{name:"Checkout · 375px",model:"Screenshot · QA",description:"",status:"",x:10,y:83,width:19,info:"Mobile layout passed"},{name:"Checkout · 1440px",model:"Screenshot · QA",description:"",status:"",x:30,y:83,width:19,info:"Desktop layout passed"},{name:"Coupon applied",model:"Screenshot · QA",description:"",status:"",x:50,y:83,width:19,info:"Discount applied"},{name:"Build log",model:"Log · Build",description:"",status:"",x:70,y:83,width:19,info:"Build passed in 2.4s"},{name:"Security scan",model:"Passing · Security",description:"",status:"",x:90,y:83,width:19,info:"0 vulnerabilities"}],Z=[[0,1],[1,2],[2,3],[3,4],[1,6],[2,7],[3,8],[4,9]];function ee(){const[t,n]=x.useState(-1);return e.jsxs("div",{className:"local-agent-loop",children:[e.jsx("style",{children:te}),e.jsxs("div",{className:"surface",children:[e.jsxs("div",{className:"line head",children:[e.jsx("b",{children:"Dev loop　 5 steps · frontend"}),e.jsx("small",{className:"end",children:"Iteration 3　1m 42s　192K tokens"})]}),e.jsx("small",{children:"Steps"}),e.jsxs("div",{className:"diagram",children:[e.jsx("svg",{"aria-hidden":"true",className:"edges",width:"100%",height:"100%",viewBox:"0 0 100 100",preserveAspectRatio:"none",children:Z.map(([o,u,s=0],d)=>{const a=S[o],r=S[u],p=(a.y+r.y)/2,i=(a.x+r.x)/2,l=Math.abs(a.y-r.y)>20?"M"+a.x+" "+a.y+" V"+p+" H"+r.x+" V"+r.y:"M"+a.x+" "+a.y+" H"+i+" V"+r.y+" H"+r.x;return e.jsx("path",{d:l,fill:"none",stroke:t===o||t===u?h[s%8]:t<0?h[s%8]+"77":"#343438",vectorEffect:"non-scaling-stroke",strokeWidth:t===o||t===u?1.5:.8,strokeLinejoin:"round"},d)})}),S.map(({name:o,model:u,description:s,status:d,x:a,y:r,width:p},i)=>e.jsxs("button",{type:"button",className:"node",style:{left:a+"%",top:r+"%",width:p+"%"},onClick:()=>{n(t===i?-1:i)},"aria-pressed":t===i,children:[i>4&&e.jsx("div",{className:"artifact",children:e.jsx(J,{color:"#65d593",children:"Pass"})}),e.jsx("b",{children:o}),e.jsx("small",{children:u})]},i))]}),e.jsx("small",{children:"Artifacts · 5"}),t>=0&&e.jsxs(Y,{close:()=>n(-1),children:[e.jsx("b",{children:S[t].name})," ·"," ",S[t].info||S[t].description||S[t].model," "]})]})]})}const te=`.local-agent-loop {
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
`;j("a",Object.freeze(Object.defineProperty({__proto__:null,default:ee},Symbol.toStringTag,{value:"Module"})));const O=["#44adff","#b282ff","#f451a5","#ffad4f","#3bcbba","#65d593","#f77961","#8e97ff"];function ne({children:t,color:n="#b5b5bb"}){return e.jsx("span",{className:"chip",style:{color:n,background:n+"1a"},children:t})}function H({i:t=0}){return e.jsx("span",{className:"mark",style:{color:O[t%O.length]}})}function ae({children:t,close:n}){return e.jsxs("div",{className:"foot line",role:"status",children:[e.jsx("span",{className:"fill",children:t}),e.jsx("button",{type:"button","aria-label":"Close details",onClick:n,children:e.jsx(P,{size:"1.2em"})})]})}const k=[{name:"Inbox",model:"Mail, chat and tickets",description:`Locked out after 2FA
Our plan renews next week
Pricing for 40 seats?`,status:"3",x:15,y:17,width:30,info:"3 requests waiting for dispatch"},{name:"Dispatcher",model:"Sorts every request",description:`Export crashes on large CSV
Can we pause instead of cancel?
Account access`,status:"Sorting",x:50,y:17,width:37,info:"Route by customer intent and urgency"},{name:"You",model:"When it isn’t sure",description:"Can we pause instead of cancel?",status:"1",x:85,y:17,width:30,info:"Plan renewal is tomorrow. Could you pause it for a month?"},{name:"BILLING",model:"13",description:`Need a VAT invoice for Q1
Charged twice for March
Invoice shows wrong address`,status:"",x:16,y:69,width:32,info:"Invoices and refunds"},{name:"SUPPORT",model:"17",description:`Reset link never arrives
CSV import drops rows
SSO login loops back`,status:"",x:50,y:69,width:32,info:"Account access and bug triage"},{name:"SALES",model:"7",description:`Demo for our team?
Startup plan for 40 seats?`,status:"",x:84,y:69,width:32,info:"New leads and pricing"}],re=[[0,1],[1,2,2],[1,3],[1,4],[1,5]];function ie(){const[t,n]=x.useState(-1),[o,u]=x.useState("");return e.jsxs("div",{className:"local-agent-mailroom",children:[e.jsx("style",{children:oe}),e.jsxs("div",{className:"surface",children:[e.jsxs("div",{className:"diagram",children:[e.jsx("svg",{"aria-hidden":"true",className:"edges",width:"100%",height:"100%",viewBox:"0 0 100 100",preserveAspectRatio:"none",children:re.map(([s,d,a=0],r)=>{const p=k[s],i=k[d],l=(p.y+i.y)/2,m=(p.x+i.x)/2,c=Math.abs(p.y-i.y)>20?"M"+p.x+" "+p.y+" V"+l+" H"+i.x+" V"+i.y:"M"+p.x+" "+p.y+" H"+m+" V"+i.y+" H"+i.x;return e.jsx("path",{d:c,fill:"none",stroke:t===s||t===d?O[a%8]:t<0?O[a%8]+"77":"#343438",vectorEffect:"non-scaling-stroke",strokeWidth:t===s||t===d?1.5:.8,strokeLinejoin:"round"},r)})}),k.map(({name:s,model:d,description:a,status:r,x:p,y:i,width:l},m)=>e.jsxs("button",{type:"button",className:"node",style:{left:p+"%",top:i+"%",width:l+"%"},onClick:()=>{n(t===m?-1:m)},"aria-pressed":t===m,children:[e.jsxs("div",{className:"line",children:[e.jsx(H,{i:m}),e.jsxs("div",{className:"fill",children:[e.jsx("b",{children:s})," ",e.jsx("small",{children:d})]}),r&&e.jsx(ne,{children:r})]}),(m===2&&o?["Sent to "+o]:a.split(`
`)).map((c,g)=>e.jsxs("div",{className:m<3?"desc":"panel",children:[e.jsx(H,{i:g+1})," ",c,m>2&&e.jsxs("small",{children:[["Northwind Ops","Lars Erik","Run Holdings"][g]," ·"," ",3+g,"m"]})]},c))]},m))]}),t>=0&&e.jsxs(ae,{close:()=>n(-1),children:[e.jsx("b",{children:k[t].name})," ·"," ",k[t].info||k[t].description||k[t].model," ",t===2&&k.slice(3).map(s=>e.jsx("button",{type:"button",className:"chip",onClick:()=>u(s.name),children:s.name},s.name))]})]})]})}const oe=`.local-agent-mailroom {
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
`;j("b",Object.freeze(Object.defineProperty({__proto__:null,default:ie},Symbol.toStringTag,{value:"Module"})));function se({children:t,...n}){return e.jsx("div",{className:"r",...n,children:t})}function le({onAction:t}){const n=["#519bff","#9765ef","#ed5095","#ed9b32","#18c6b0","#929195"],[o,u]=x.useState(-1),s=m=>{u(m===o?-1:m),t?.(m)},d=[["Question","","Brief"],["Search","","Split work"],["Read docs","Results","","Draft notes"],["","Write fix","Trace","Screenshots"],["","Tests","","Proofread"],["","","Review","","Help article"],["","","Staging","E2E tests","Translate"],["","","Sign-off","Load test","Publish docs"],["","Production"]],a=[[0,0,1,0,3],[1,0,2,0,3],[2,0,3,1,3],[0,2,1,2,0],[1,2,3,2,0],[3,2,5,2,0],[1,2,2,1,1],[2,1,4,1,1],[4,1,5,2,1],[1,2,2,3,2],[2,3,4,3,2],[4,3,5,2,2],[4,3,5,4,0],[5,4,7,4,0],[5,2,6,3,4],[6,3,7,3,4],[7,3,7,2,4],[5,2,7,2,0],[7,2,8,1,0]],r=["Planner","Coder","Writer","Research","QA"],p=(m,c)=>[95+m*570/(d.length-1),36+c*73],i=(m,c)=>m*10+c,l=([m,c,g,b,f])=>o<0||f===o;return e.jsxs("div",{className:"ex-agent-metro-map",style:{width:"100%",maxWidth:810},children:[e.jsx("style",{children:`.ex-agent-metro-map{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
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
.ex-agent-metro-map .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-agent-metro-map .line+.line{border-top:1px solid var(--line)}.ex-agent-metro-map button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-agent-metro-map .strip{overflow:auto}.ex-agent-metro-map .dot{width:7px;height:7px;border-radius:2px;flex:none}`}),e.jsxs("div",{className:"box",children:[e.jsxs(se,{children:[e.jsx(R,{size:14,color:"#389bf8"}),e.jsx("b",{children:"Ship v2.4"}),e.jsx("span",{className:"push"}),r.map((m,c)=>e.jsx("button",{style:{color:n[c],padding:4,fontSize:11},onClick:()=>s(c),children:m},m))]}),e.jsx("hr",{}),e.jsx("div",{className:"strip",children:e.jsxs("div",{style:{position:"relative",width:760,height:405,margin:"auto"},children:[e.jsx("svg",{width:760,height:405,children:a.map(([m,c,g,b,f,w],y)=>{const[v,N]=p(m,c),[z,M]=p(g,b),A="M"+v+" "+N+" L"+z+" "+M;return e.jsxs("g",{children:[e.jsx("path",{fill:"none",stroke:n[f],strokeWidth:w||2,opacity:l(a[y])?1:.09,d:A}),l(a[y])&&[1,4,7,10,15].includes(y)&&e.jsx("circle",{className:"train",r:"4.5",fill:n[f],stroke:"var(--plate)",children:e.jsx("animateMotion",{dur:"3s",repeatCount:"indefinite",path:A})})]},y)})}),d.map((m,c)=>m.map((g,b)=>{if(!g)return null;const[f,w]=p(c,b),y=g;return e.jsx("button",{style:{position:"absolute",left:f,top:w,transform:"translate(-50%,-50%)",borderRadius:"50%",width:12,height:12,padding:0,border:"2px solid var(--blue)",background:"var(--plate)",outline:o===i(c,b)?"2px solid var(--blue)":""},onClick:()=>s(a.find(v=>v[0]===c&&v[1]===b||v[2]===c&&v[3]===b)?.[4]??0),children:e.jsx("small",{style:{position:"absolute",top:b%2?14:-24,whiteSpace:"nowrap",color:"inherit"},children:y})},i(c,b))}))]})}),e.jsx("small",{children:o<0?"Select a route":r[o]+" · "+a.filter(l).length+" connections"})]})]})}j("c",Object.freeze(Object.defineProperty({__proto__:null,default:le},Symbol.toStringTag,{value:"Module"})));const G=["#44adff","#b282ff","#f451a5","#ffad4f","#3bcbba","#65d593","#f77961","#8e97ff"];function de({children:t,color:n="#b5b5bb"}){return e.jsx("span",{className:"chip",style:{color:n,background:n+"1a"},children:t})}function ce({i:t=0}){return e.jsx("span",{className:"mark",style:{color:G[t%G.length]}})}const F=[["Built the preview in 41s","2.7s"],["Drafted the release notes","2.8s"],["Compared 38 commits","2.4s"],["Checked release branch","0.9s"],["Read release brief","0.8s"]];function pe(){const[t,n]=x.useState(""),[o,u]=x.useState(!1);return e.jsxs("div",{className:"local-agent-monitor",children:[e.jsx("style",{children:me}),e.jsx("div",{className:"surface",children:e.jsxs("div",{tabIndex:0,onKeyDown:s=>{s.target===s.currentTarget&&!t&&(s.key==="Escape"&&n("Declined"),s.key==="Enter"&&n("Allowed"))},children:[e.jsxs("div",{className:"line wrap head",children:[e.jsx("span",{style:{color:"#fa8e61",fontSize:"1.45em"},children:"✳"}),e.jsxs("div",{className:"fill",children:[e.jsx("b",{children:"Claude Opus 5.5"}),e.jsx("small",{children:"Release agent · web"})]}),e.jsx("span",{children:"$0.060"}),e.jsx(de,{color:"#ffcc44",children:t||"● Needs you"}),e.jsx("button",{type:"button",onClick:()=>u(!o),"aria-label":"Toggle log",children:e.jsx(L,{size:"1em"})})]}),e.jsxs("div",{className:"line panel",children:[e.jsx(_,{size:"1em"}),e.jsx("b",{children:"Ready to ship"}),e.jsx("code",{className:"fill",children:"gh release create v3.0"}),e.jsx("small",{children:"0:15"})]}),e.jsxs("div",{className:"line head",children:[F.map(([s])=>e.jsx("i",{className:"fill meter"},s)),e.jsx(ce,{i:3})]}),F.slice(0,o?5:3).map(([s,d],a)=>e.jsxs("div",{className:"item line fade",children:[a===0?e.jsx(I,{size:"1em"}):a===1?e.jsx(D,{size:"1em"}):e.jsx(_,{size:"1em"}),s,e.jsx("small",{className:"end",children:d})]},s)),e.jsxs("div",{className:"line wrap",style:{marginTop:"1em"},children:[t?e.jsx("button",{type:"button",className:"chip",onClick:()=>n(""),children:"Reset"}):e.jsxs(e.Fragment,{children:[e.jsxs("button",{type:"button",onClick:()=>n("Declined"),children:["Decline ",e.jsx("kbd",{children:"Esc"})]}),e.jsx("button",{type:"button",className:"cta",onClick:()=>n("Allowed"),children:"Allow ↵"})]}),e.jsx("small",{className:"end",children:"4/6"}),e.jsx("button",{type:"button",onClick:()=>u(!o),children:"Log ↗"})]})]})})]})}const me=`.local-agent-monitor {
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
`;j("d",Object.freeze(Object.defineProperty({__proto__:null,default:pe},Symbol.toStringTag,{value:"Module"})));const q=["#44adff","#b282ff","#f451a5","#ffad4f","#3bcbba","#65d593","#f77961","#8e97ff"];function K({i:t=0}){return e.jsx("span",{className:"mark",style:{color:q[t%q.length]}})}function ue({children:t,close:n}){return e.jsxs("div",{className:"foot line",role:"status",children:[e.jsx("span",{className:"fill",children:t}),e.jsx("button",{type:"button","aria-label":"Close details",onClick:n,children:e.jsx(P,{size:"1.2em"})})]})}const C=[{name:"Lena Hoffmann",model:"Operations lead",description:"Leads 2 people",status:"",x:50,y:13,width:25,info:"Noah Bennett and Mara Lindqvist report to Lena"},{name:"Noah Bennett",model:"Support lead",description:"Owns 2 agents",status:"",x:24,y:39,width:24,info:"Triage and Refunds escalate to Noah"},{name:"Mara Lindqvist",model:"Engineering lead",description:"Owns 3 agents",status:"",x:75,y:39,width:25,info:"Code review, Test runner and Docs writer"},{name:"Triage",model:"Haiku 4.5",description:"Working",status:"",x:12,y:66,width:23,info:"Sorting new customer tickets"},{name:"Refunds",model:"Sonnet 4.5",description:"Working",status:"",x:38,y:66,width:23,info:"Reviewing refund requests"},{name:"Code review",model:"GPT-5",description:"Working",status:"",x:75,y:66,width:24,info:"Checking recent changes"},{name:"Test runner",model:"Gemini 2.5",description:"Working",status:"",x:62,y:91,width:23,info:"Testing checkout changes"},{name:"Docs writer",model:"Sonnet 4.5",description:"Idle",status:"",x:88,y:91,width:23,info:"Waiting for tests to pass"}],ge=[[0,1],[0,2],[1,3],[1,4],[2,5],[5,6],[5,7]];function xe(){const[t,n]=x.useState(-1);return e.jsxs("div",{className:"local-agent-org-chart",children:[e.jsx("style",{children:he}),e.jsxs("div",{className:"surface",children:[e.jsxs("div",{className:"line head",children:[e.jsx("b",{children:"Operations"}),e.jsx("small",{className:"end",children:"3 people · 4/5 working"})]}),e.jsxs("div",{className:"diagram",children:[e.jsx("svg",{"aria-hidden":"true",className:"edges",width:"100%",height:"100%",viewBox:"0 0 100 100",preserveAspectRatio:"none",children:ge.map(([o,u,s=0],d)=>{const a=C[o],r=C[u],p=(a.y+r.y)/2,i=(a.x+r.x)/2,l=Math.abs(a.y-r.y)>20?"M"+a.x+" "+a.y+" V"+p+" H"+r.x+" V"+r.y:"M"+a.x+" "+a.y+" H"+i+" V"+r.y+" H"+r.x;return e.jsx("path",{d:l,fill:"none",stroke:t===o||t===u?q[s%8]:t<0?q[s%8]+"77":"#343438",vectorEffect:"non-scaling-stroke",strokeWidth:t===o||t===u?1.5:.8,strokeLinejoin:"round"},d)})}),C.map(({name:o,model:u,description:s,status:d,x:a,y:r,width:p},i)=>e.jsxs("button",{type:"button",className:"node",style:{left:a+"%",top:r+"%",width:p+"%"},onClick:()=>{n(t===i?-1:i)},"aria-pressed":t===i,children:[e.jsxs("div",{className:"line panel",children:[e.jsx("span",{className:"avatar",style:{background:q[i]+"44"},children:i<3?o.split(" ").map(l=>l[0]).join(""):e.jsx(B,{size:"1.2em"})}),e.jsxs("span",{children:[e.jsx("b",{children:o}),e.jsx("small",{children:u})]})]}),e.jsxs("div",{className:"line",children:[e.jsx(K,{i:i+1}),e.jsx(K,{i:i+2}),e.jsx("small",{className:"end",children:s})]})]},i))]}),t>=0&&e.jsxs(ue,{close:()=>n(-1),children:[e.jsx("b",{children:C[t].name})," ·"," ",C[t].info||C[t].description||C[t].model," "]})]})]})}const he=`.local-agent-org-chart {
  width: 100%;
  max-width: 746px;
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
  .surface {
    container-type: inline-size;
    font-size: min(12px, 2.55cqw);
  }
  .diagram {
    position: relative;
    height: 37em;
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
      height: 42.55em;
    }
  }
  .node {
    padding: 0;
  }
  .node .line {
    padding: 0.5em;
  }
  .node .panel {
    background: #2c2d31;
  }
  .avatar {
    display: grid;
    place-items: center;
    border-radius: 100%;
    width: 2em;
    height: 2em;
  }
  .edges path {
    stroke: #55555b;
  }
}
`;j("e",Object.freeze(Object.defineProperty({__proto__:null,default:xe},Symbol.toStringTag,{value:"Module"})));function be({children:t,...n}){return e.jsx("div",{className:"r",...n,children:t})}function fe({onAction:t}){const n=["#519bff","#9765ef","#ed5095","#ed9b32","#18c6b0","#929195"],[o,u]=x.useState(-1),s=c=>{u(c===o?-1:c),t?.(c)},d=[["Lena · Codex","Priya · Claude Code","Ava · Claude Code","Eli · Gemini CLI","Sam · Claude Code"],["Same files","Out of sync","Contradicts","Contradicts","Same files","Same files","Same work","Same work"],["Marco · Gemini CLI","Sam · Codex","Tom · Claude Code","Noah · Codex"]],a=[[0,0,1,0,2],[1,0,2,0,2],[0,1,1,1,3],[1,1,2,0,3],[0,1,1,2,2],[1,2,2,1,2],[0,3,1,3,2],[1,3,2,0,2],[0,0,1,4,5],[1,4,2,1,5],[0,2,1,5,5],[1,5,2,2,5],[0,4,1,6,3],[1,6,2,2,3],[0,3,1,7,3],[1,7,2,3,3]],[r,p]=x.useState(0),i=(c,g)=>[95+c*570/(d.length-1),204+(g-(d[c].length-1)/2)*Math.min(76,384/d[c].length)],l=(c,g)=>c*10+g,m=([c,g,b,f,w])=>o<0||[l(c,g),l(b,f)].includes(o);return e.jsxs("div",{className:"ex-agent-overlap-map",style:{width:"100%",maxWidth:810},children:[e.jsx("style",{children:`.ex-agent-overlap-map{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-agent-overlap-map *{box-sizing:border-box;min-width:0}
.ex-agent-overlap-map :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-agent-overlap-map :is(button,select,summary){cursor:pointer}
.ex-agent-overlap-map button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-agent-overlap-map button:hover,.ex-agent-overlap-map button[aria-pressed=true]{background:#8883}
.ex-agent-overlap-map button:disabled{opacity:.4;cursor:default}
.ex-agent-overlap-map .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-agent-overlap-map .primary:hover{opacity:.84}
.ex-agent-overlap-map .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-agent-overlap-map .r+.r{margin-top:9px}
.ex-agent-overlap-map .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-agent-overlap-map .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-agent-overlap-map .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-agent-overlap-map .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-agent-overlap-map .tabs button[aria-pressed=true],.ex-agent-overlap-map .tabs button:hover{color:inherit;background:#8883}
.ex-agent-overlap-map small,.ex-agent-overlap-map .quiet{color:var(--dim);font-weight:430}
.ex-agent-overlap-map small{font-size:11.5px}
.ex-agent-overlap-map .push{margin-left:auto}
.ex-agent-overlap-map .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-agent-overlap-map hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-agent-overlap-map progress{accent-color:var(--blue)}
.ex-agent-overlap-map :is(h2,h3,p){margin:0}
.ex-agent-overlap-map button svg{flex:none}
.ex-agent-overlap-map option{background:var(--plate)}
@container(max-width:620px){.ex-agent-overlap-map .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-agent-overlap-map .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-agent-overlap-map *{animation:none!important;transition:none!important}}
.ex-agent-overlap-map .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-agent-overlap-map .line+.line{border-top:1px solid var(--line)}.ex-agent-overlap-map button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-agent-overlap-map .strip{overflow:auto}.ex-agent-overlap-map .dot{width:7px;height:7px;border-radius:2px;flex:none}`}),e.jsxs("div",{className:"box",children:[e.jsxs(be,{children:[e.jsx(R,{size:14,color:"#389bf8"}),e.jsx("b",{children:"Agent overlaps"}),e.jsx("small",{className:"push",children:"Needs a decision · Heads-up · Minor"})]}),e.jsx("hr",{}),e.jsx("div",{className:"strip",children:e.jsxs("div",{style:{position:"relative",width:760,height:405,margin:"auto"},children:[e.jsx("svg",{width:760,height:405,children:a.map(([c,g,b,f,w,y],v)=>{const[N,z]=i(c,g),[M,A]=i(b,f);return e.jsx("path",{fill:"none",stroke:n[w],strokeWidth:y||2,opacity:m(a[v])?.45:.09,d:"M"+N+" "+z+" C"+(N+M)/2+" "+z+" "+(N+M)/2+" "+A+" "+M+" "+A},v)})}),d.map((c,g)=>c.map((b,f)=>{if(!b)return null;const[w,y]=i(g,f),[v,N,z]=b.split("|");return e.jsxs("button",{style:{position:"absolute",left:w,top:y,transform:"translate(-50%,-50%)",width:g===1?120:174,display:"block",textAlign:"left",padding:"8px 12px",color:g===1?n[f%3+2]:"inherit",background:"var(--plate)",outline:o===l(g,f)?"2px solid var(--blue)":""},onClick:()=>s(l(g,f)),children:[e.jsx("b",{children:v}),N&&e.jsx("div",{children:e.jsxs("small",{children:[r?z:N," ",z&&!r?" · "+z:""]})})]},l(g,f))}))]})}),e.jsx("small",{children:o<0?"Jonas is in sync":d[Math.floor(o/10)][o%10].split("|")[0]+" · "+a.filter(m).length+" connections"})]})]})}j("f",Object.freeze(Object.defineProperty({__proto__:null,default:fe},Symbol.toStringTag,{value:"Module"})));const ve=[["Pull Q3 revenue and ARR","1.3s"],["Summarize product launches","1.1s"],["Draft the board memo","1.3s"],["Build the KPI slides","0.4s"],["Send the draft to Maya for review",""]];function ye(){const[t,n]=x.useState(3),[o,u]=x.useState(!1);return e.jsxs("div",{className:"local-agent-plan",children:[e.jsx("style",{children:je}),e.jsxs("div",{className:"surface",children:[e.jsxs("small",{className:"line",children:[e.jsx(W,{size:"1em"})," Plan · 5 steps"]}),e.jsx("div",{className:"head",style:{marginTop:".5em",fontSize:"1.1em"},children:e.jsx("b",{children:"Prepare the Q3 board update"})}),e.jsx("div",{className:"rail",children:ve.map(([s,d],a)=>e.jsxs("button",{type:"button",onClick:()=>n(a+1),className:"item line "+(a>t?"fade":""),children:[e.jsx("span",{className:"point "+(a>=t?"pending":""),children:a<t?e.jsx($,{size:"1em"}):a===t?e.jsx(E,{size:"1em"}):a+1}),s,e.jsx("span",{className:"end fade",children:d})]},s))}),e.jsxs("div",{className:"foot line fade",children:[t===5?"Completed":(o?"Paused":"Running")+" · "+(t+1)+" of 5",e.jsx("span",{className:"fill"}),t===5?e.jsx("button",{type:"button",onClick:()=>n(0),children:"Restart"}):e.jsxs(e.Fragment,{children:[e.jsx("button",{type:"button","aria-label":o?"Resume":"Pause",onClick:()=>u(!o),children:o?e.jsx(V,{size:"1em"}):e.jsx(Q,{size:"1em"})}),e.jsx("button",{type:"button",disabled:o,onClick:()=>n(t+1),children:"Next"})]})]})]})]})}const je='.local-agent-plan { width:100%; max-width:494px; margin:auto; container-type:inline-size; font:500 16px/1.4 "Inter Variable",Inter,Arial,sans-serif; letter-spacing:-.022em;color:#ececef; color-scheme:dark;text-align:left; --line:#343438;--shade:#2b2b2e;--gray:#a0a0a6;--blue:#57b3ff; --green:#64d991;--orange:#ffb347;--red:#f37077; *{box-sizing:border-box; min-width:0} .surface{background:#1d1d20; border-radius:1em;padding:1em;border:1px solid #29292d;overflow-wrap:anywhere} button,input,select,textarea{font:inherit;letter-spacing:inherit;color:inherit;border:none;background:transparent;padding:0;text-align:inherit} button,select{cursor:pointer;border-radius:.45em} button:enabled:hover,button[aria-pressed=true]{background-color:#ffffff12;color:white} button:disabled{opacity:.52} button:focus-visible,input:focus-visible{outline:2px solid var(--blue)} input:not([type=checkbox]),textarea,select{background:var(--shade); padding:.45em .7em; border-radius:.5em} svg{flex-shrink:0} b,strong{font-weight:620} small{font-size:.87em;color:var(--gray)} .line{display:flex; align-items:center;gap:.6em} .fill{flex:1} .end{margin-left:auto} .fade{color:var(--gray)} .blue{color:var(--blue)} .chip,code,kbd{display:inline-flex;align-items:center;gap:.4em;padding:.2em .5em;border-radius:.4em;background:var(--shade);font-size:.88em} .cta,.cta:enabled:hover{background:#f2f2f3;color:#151518;padding:.5em .85em;font-weight:600} .item{width:100%;padding:.45em .2em} .foot{border-top:1px solid var(--line);margin-top:.8em;padding-top:.85em} .head{margin-bottom:.85em} .meter i{display:block;height:100%;border-radius:inherit} .cols{display:grid;grid-template-columns:repeat(var(--columns,3),minmax(0,1fr));gap:.8em} @container (max-width:440px){ .surface{font-size:min(16px,4cqw);padding:.8em} .line{gap:.4em} .cols{gap:.4em} } .rail{position:relative;} .rail:before{content:"";position:absolute;left:.58em;top:1em;bottom:1em;border-left:1px solid #398cc7;pointer-events:none}.rail .point{display:grid;place-items:center;width:1.25em;height:1.25em;border-radius:50%;flex:none;background:#203d55;color:#64baff;z-index:1}.rail .pending{background:#1d1d20;border:1px dashed #838388}.rail .item{padding:.65em 0}.rail .point:not(.pending){background:var(--blue);color:white} }';j("g",Object.freeze(Object.defineProperty({__proto__:null,default:ye},Symbol.toStringTag,{value:"Module"})));function U({children:t,...n}){return e.jsx("div",{className:"r",...n,children:t})}function X({children:t,n=2}){return e.jsx("div",{className:"g",style:{"--cols":n},children:t})}function T({children:t,color:n="#64baff"}){return e.jsx("span",{style:{fontSize:"0.86em",borderRadius:5,padding:"3px 6px",background:n+"20",color:n},children:t})}function ke({values:t=[40,28,39,61,48,66,45,32,48,70],color:n="#31a9ff",h:o=55,bars:u=!1,fill:s=!0}){const d=x.useId().replaceAll(":",""),a=t.map((r,p)=>[p*300/(t.length-1),100-r].join(",")).join(" ");return e.jsxs("svg",{style:{display:"block",overflow:"visible"},width:"100%",height:o,viewBox:"0 0 300 100",preserveAspectRatio:"none",children:[e.jsx("defs",{children:e.jsxs("linearGradient",{id:d,x2:"0",y2:"1",children:[e.jsx("stop",{stopColor:n,stopOpacity:".22"}),e.jsx("stop",{offset:"1",stopColor:n,stopOpacity:"0"})]})}),u?t.map((r,p)=>e.jsx("rect",{x:p*300/t.length,y:100-r,width:175/t.length,height:r,rx:"2",fill:n},p)):e.jsxs(e.Fragment,{children:[s&&e.jsx("polygon",{points:"0,100 "+a+" 300,100",fill:"url(#"+d+")"}),e.jsx("polyline",{points:a,strokeWidth:"1.6",vectorEffect:"non-scaling-stroke",stroke:n,fill:"none"})]})]})}function we({series:t,colors:n=["#46b5ff","#e453ac","#9750ea","#16b997","#888"],bars:o=!1,fill:u=!0,labels:s=["Mar 3","Mar 6","Mar 9"],height:d=180,unit:a="$"}){const[r,p]=x.useState(null);return e.jsxs("div",{children:[e.jsxs("div",{tabIndex:0,role:"group","aria-label":"Chart. Arrow keys inspect values.",onKeyDown:i=>{i.key.startsWith("Arrow")&&p(Math.max(0,Math.min(t[0].length-1,(r??0)+(i.key==="ArrowRight"?1:-1))))},onBlur:()=>p(null),onPointerMove:i=>{let l=i.currentTarget.getBoundingClientRect();p(Math.max(0,Math.min(t[0].length-1,Math.floor((i.clientX-l.left)*t[0].length/l.width))))},onPointerLeave:()=>p(null),style:{position:"relative",height:d,background:"repeating-linear-gradient(to top,#8883 0px 1px,transparent 1px 25%)"},children:[t.map((i,l)=>e.jsx("div",{style:{position:"absolute",inset:0},children:e.jsx(ke,{h:d,color:n[l%n.length],values:i,bars:o,fill:u&&l===0})},l)),r!==null&&e.jsx("div",{style:{position:"absolute",left:(r+.3)/t[0].length*100+"%",top:0,bottom:0,borderLeft:"1px dashed #999",pointerEvents:"none"},children:e.jsx("div",{className:"box",style:{transform:r>t[0].length/2?"translateX(-100%)":"",minWidth:70},children:t.map((i,l)=>e.jsxs("div",{style:{color:n[l%n.length]},children:[a,i[r]]},l))})})]}),e.jsx(U,{style:{justifyContent:"space-between"},children:s.map(i=>e.jsx("small",{children:i},i))})]})}function Ne({onAction:t}){const n=["#519bff","#9765ef","#ed5095","#ed9b32","#18c6b0","#929195"],[o,u]=x.useState(-1),s=l=>{u(l===o?-1:l),t?.(l)},[d,a]=x.useState(!1),[r,p]=x.useState(4),i=["Score lead · #alpine","Post digest to #support","Summarize ticket #4954","Classify 12 support emails"];return e.jsxs("div",{className:"ex-agent-queue",style:{width:"100%",maxWidth:680},children:[e.jsx("style",{children:`.ex-agent-queue{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-agent-queue *{box-sizing:border-box;min-width:0}
.ex-agent-queue :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-agent-queue :is(button,select,summary){cursor:pointer}
.ex-agent-queue button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-agent-queue button:hover,.ex-agent-queue button[aria-pressed=true]{background:#8883}
.ex-agent-queue button:disabled{opacity:.4;cursor:default}
.ex-agent-queue .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-agent-queue .primary:hover{opacity:.84}
.ex-agent-queue .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-agent-queue .r+.r{margin-top:9px}
.ex-agent-queue .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-agent-queue .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-agent-queue .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-agent-queue .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-agent-queue .tabs button[aria-pressed=true],.ex-agent-queue .tabs button:hover{color:inherit;background:#8883}
.ex-agent-queue small,.ex-agent-queue .quiet{color:var(--dim);font-weight:430}
.ex-agent-queue small{font-size:11.5px}
.ex-agent-queue .push{margin-left:auto}
.ex-agent-queue .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-agent-queue hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-agent-queue progress{accent-color:var(--blue)}
.ex-agent-queue :is(h2,h3,p){margin:0}
.ex-agent-queue button svg{flex:none}
.ex-agent-queue option{background:var(--plate)}
@container(max-width:620px){.ex-agent-queue .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-agent-queue .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-agent-queue *{animation:none!important;transition:none!important}}
.ex-agent-queue .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-agent-queue .line+.line{border-top:1px solid var(--line)}.ex-agent-queue button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-agent-queue .strip{overflow:auto}.ex-agent-queue .dot{width:7px;height:7px;border-radius:2px;flex:none}`}),e.jsxs("div",{className:"box",children:[e.jsxs(U,{children:[e.jsx(R,{size:14,color:"#389bf8"}),e.jsx("b",{children:"Queue"}),e.jsx("small",{children:"agent-jobs"}),e.jsx(T,{children:d?"Paused":"Live"}),e.jsx("button",{className:"push",onClick:()=>a(!d),children:d?"Resume":"Pause"}),e.jsx("button",{onClick:()=>p(Math.max(1,r-1)),children:"−"}),r,e.jsx("button",{onClick:()=>p(Math.min(8,r+1)),children:"+"})]}),e.jsx("hr",{}),e.jsx(X,{n:4,children:["Waiting|"+Math.max(0,4-r),"Running|"+(d?0:Math.min(r,4))+"/"+r,"Throughput|"+(d?0:82)+"/min","Wait p95|13s"].map(l=>e.jsxs("div",{children:[e.jsx("small",{children:l.split("|")[0]}),e.jsx("h3",{children:l.split("|")[1]})]},l))}),e.jsx("hr",{}),e.jsxs(X,{n:3,children:[e.jsx("small",{children:r<4?"Queued · "+i.slice(r).join(", "):"Nothing waiting"}),e.jsx("div",{children:i.slice(0,r).map((l,m)=>e.jsxs("button",{className:"line",onClick:()=>s(m),children:[e.jsx(T,{color:n[m],children:l}),o===m?"Details · 0.5s":""]},l))}),e.jsxs("div",{children:[e.jsx(T,{color:"#32b368",children:"Done · 136"}),e.jsx("p",{}),e.jsx(T,{color:"#ef6957",children:"Failed · 3"})]})]}),e.jsx("hr",{}),e.jsx("small",{children:"QUEUE DEPTH"}),e.jsx(we,{height:100,unit:"",series:[[30,42,25,8,10,0,6,40,30,24,18,7,24,63,52,23,6,19,4]],colors:[n[1]],labels:["96s ago","now"]})]})]})}j("h",Object.freeze(Object.defineProperty({__proto__:null,default:Ne},Symbol.toStringTag,{value:"Module"})))})}}));
