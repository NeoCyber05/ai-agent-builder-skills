System.register(["./runtime.js"],(function(h,ve){"use strict";var m,e,N,v,C,S,q,R,A,T,M,_;return{setters:[x=>{m=x.r,e=x.j,N=x.G,v=x.X,C=x.s,S=x.i,q=x.k,R=x.d,A=x.A,T=x.K,M=x.O,_=x.Q}],execute:(function(){function x({children:t,...n}){return e.jsx("div",{className:"r",...n,children:t})}function L({children:t,n=2}){return e.jsx("div",{className:"g",style:{"--cols":n},children:t})}function B({values:t=[40,28,39,61,48,66,45,32,48,70],color:n="#31a9ff",h:r=55,bars:c=!1,fill:l=!0}){const p=m.useId().replaceAll(":",""),g=t.map((s,a)=>[a*300/(t.length-1),100-s].join(",")).join(" ");return e.jsxs("svg",{style:{display:"block",overflow:"visible"},width:"100%",height:r,viewBox:"0 0 300 100",preserveAspectRatio:"none",children:[e.jsx("defs",{children:e.jsxs("linearGradient",{id:p,x2:"0",y2:"1",children:[e.jsx("stop",{stopColor:n,stopOpacity:".22"}),e.jsx("stop",{offset:"1",stopColor:n,stopOpacity:"0"})]})}),c?t.map((s,a)=>e.jsx("rect",{x:a*300/t.length,y:100-s,width:175/t.length,height:s,rx:"2",fill:n},a)):e.jsxs(e.Fragment,{children:[l&&e.jsx("polygon",{points:"0,100 "+g+" 300,100",fill:"url(#"+p+")"}),e.jsx("polyline",{points:g,strokeWidth:"1.6",vectorEffect:"non-scaling-stroke",stroke:n,fill:"none"})]})]})}function F({series:t,colors:n=["#46b5ff","#e453ac","#9750ea","#16b997","#888"],bars:r=!1,fill:c=!0,labels:l=["Mar 3","Mar 6","Mar 9"],height:p=180,unit:g="$"}){const[s,a]=m.useState(null);return e.jsxs("div",{children:[e.jsxs("div",{tabIndex:0,role:"group","aria-label":"Chart. Arrow keys inspect values.",onKeyDown:i=>{i.key.startsWith("Arrow")&&a(Math.max(0,Math.min(t[0].length-1,(s??0)+(i.key==="ArrowRight"?1:-1))))},onBlur:()=>a(null),onPointerMove:i=>{let d=i.currentTarget.getBoundingClientRect();a(Math.max(0,Math.min(t[0].length-1,Math.floor((i.clientX-d.left)*t[0].length/d.width))))},onPointerLeave:()=>a(null),style:{position:"relative",height:p,background:"repeating-linear-gradient(to top,#8883 0px 1px,transparent 1px 25%)"},children:[t.map((i,d)=>e.jsx("div",{style:{position:"absolute",inset:0},children:e.jsx(B,{h:p,color:n[d%n.length],values:i,bars:r,fill:c&&d===0})},d)),s!==null&&e.jsx("div",{style:{position:"absolute",left:(s+.3)/t[0].length*100+"%",top:0,bottom:0,borderLeft:"1px dashed #999",pointerEvents:"none"},children:e.jsx("div",{className:"box",style:{transform:s>t[0].length/2?"translateX(-100%)":"",minWidth:70},children:t.map((i,d)=>e.jsxs("div",{style:{color:n[d%n.length]},children:[g,i[s]]},d))})})]}),e.jsx(x,{style:{justifyContent:"space-between"},children:l.map(i=>e.jsx("small",{children:i},i))})]})}function V({onAction:t}){const[n,r]=m.useState(-1),c=s=>{r(s===n?-1:s),t?.(s)},[l,p]=m.useState([0,0,1,2,2,2]),g=["Refund $240 to Acme Corp","Merge the checkout fix","Contact sync to the CRM","Answered support tickets","Closed stale pull requests","Triaged new issues"];return e.jsxs("div",{className:"ex-agent-recap",style:{width:"100%",maxWidth:780},children:[e.jsx("style",{children:`.ex-agent-recap{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-agent-recap *{box-sizing:border-box;min-width:0}
.ex-agent-recap :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-agent-recap :is(button,select,summary){cursor:pointer}
.ex-agent-recap button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-agent-recap button:hover,.ex-agent-recap button[aria-pressed=true]{background:#8883}
.ex-agent-recap button:disabled{opacity:.4;cursor:default}
.ex-agent-recap .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-agent-recap .primary:hover{opacity:.84}
.ex-agent-recap .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-agent-recap .r+.r{margin-top:9px}
.ex-agent-recap .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-agent-recap .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-agent-recap .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-agent-recap .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-agent-recap .tabs button[aria-pressed=true],.ex-agent-recap .tabs button:hover{color:inherit;background:#8883}
.ex-agent-recap small,.ex-agent-recap .quiet{color:var(--dim);font-weight:430}
.ex-agent-recap small{font-size:11.5px}
.ex-agent-recap .push{margin-left:auto}
.ex-agent-recap .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-agent-recap hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-agent-recap progress{accent-color:var(--blue)}
.ex-agent-recap :is(h2,h3,p){margin:0}
.ex-agent-recap button svg{flex:none}
.ex-agent-recap option{background:var(--plate)}
@container(max-width:620px){.ex-agent-recap .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-agent-recap .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-agent-recap *{animation:none!important;transition:none!important}}
.ex-agent-recap .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-agent-recap .line+.line{border-top:1px solid var(--line)}.ex-agent-recap button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-agent-recap .strip{overflow:auto}.ex-agent-recap .dot{width:7px;height:7px;border-radius:2px;flex:none}.ex-agent-recap .lane{padding:7px;background:#8881;border-radius:12px}.ex-agent-recap .box .box{padding:10px;margin-top:6px}.ex-agent-recap .lane button{font-size:11px;margin-top:7px}`}),e.jsxs("div",{className:"box",children:[e.jsxs(x,{children:[e.jsx(N,{size:14,color:"#389bf8"}),e.jsx("b",{children:"While you were away"}),e.jsx("small",{children:"Since 6:40 PM"}),e.jsxs("small",{className:"push",children:[l.filter(s=>s===2).length," done ·"," ",l.filter(s=>!s).length," need you"]})]}),e.jsx("hr",{}),e.jsx(F,{series:[[31,84,25,56,3,0,71,8,0,0,12,57,44,63,7,3,51,3,0]],colors:["#aaa"],height:90,unit:"",labels:["6:40 PM","8:00 AM"]}),e.jsx("hr",{}),e.jsx(L,{n:3,children:["Needs you","Failed","Done"].map((s,a)=>e.jsxs("div",{className:"lane",children:[e.jsx("small",{children:s}),g.map((i,d)=>l[d]===a&&e.jsxs("div",{className:"box",children:[i,e.jsx("p",{children:e.jsxs("small",{children:[a===1?"Token expired":a===0?"Awaiting your review":"Completed"," ","· ",d+1,"h ago"]})}),e.jsx("button",{onClick:()=>{p(l.map((o,u)=>u===d?a===2?0:2:o)),c(d)},children:["Approve","Retry","Undo"][a]})]},i))]},s))})]})]})}h("a",Object.freeze(Object.defineProperty({__proto__:null,default:V},Symbol.toStringTag,{value:"Module"})));const P=["#44adff","#b282ff","#f451a5","#ffad4f","#3bcbba","#65d593","#f77961","#8e97ff"];function H({i:t=0}){return e.jsx("span",{className:"mark",style:{color:P[t%P.length]}})}function G({children:t,close:n}){return e.jsxs("div",{className:"foot line",role:"status",children:[e.jsx("span",{className:"fill",children:t}),e.jsx("button",{type:"button","aria-label":"Close details",onClick:n,children:e.jsx(v,{size:"1.2em"})})]})}const z=[["Migration","1,284 repos to Node 22","0","60","","Late by two weeks"],["Backfill","Backfill product embeddings","46","46","","Waiting on migration"],["Localization","Translate docs into 6 languages","12","58","","4 languages complete"],["Security","Security review of 340 pull requests","29","40","","Review in progress"],["Release","Write the v4 release notes","72","28","","Depends on security review"],["Analysis","Churn analysis for Q2","0","52","","In progress"]];function E(){const[t,n]=m.useState(-1);return e.jsxs("div",{className:"local-agent-roadmap",children:[e.jsx("style",{children:U}),e.jsxs("div",{className:"surface",children:[e.jsxs("div",{className:"timeline",children:[e.jsxs("div",{className:"line",children:[e.jsx("div",{className:"who"}),e.jsx("div",{className:"line fill",style:{justifyContent:"space-between"},children:["APR　　　","MAY　　　","JUN　　　","JUL　　　","AUG"].map(r=>e.jsx("small",{children:r},r))}),e.jsx("div",{className:"duration"})]}),z.map(([r,c,l,p,g,s],a)=>e.jsxs("div",{className:"lane line",children:[e.jsxs("div",{className:"who",children:[e.jsx(H,{i:a})," ",r]}),e.jsx("div",{className:"track",children:e.jsx("button",{type:"button",className:"span","aria-pressed":a===t,onClick:()=>n(a),title:c+" · "+s,style:{left:l+"%",width:p+"%",color:"#aa9ee0",backgroundColor:"#282730"},children:e.jsx("span",{children:c})})}),e.jsx("small",{className:"duration",children:g})]},r))]}),t>=0&&e.jsxs(G,{close:()=>n(-1),children:[e.jsx("b",{children:z[t][1]})," · ",z[t][5]]})]})]})}const U=`.local-agent-roadmap {
  width: 100%;
  max-width: 754px;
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
  .duration,
  .who {
    display: none;
  }
  .track {
    height: 5.2em;
  }
  .span {
    top: 52%;
    height: 34%;
    overflow: visible;
    background-image: repeating-linear-gradient(
      135deg,
      #494059 0 1px,
      transparent 1px 5px
    );
  }
  .span > span {
    position: absolute;
    bottom: 130%;
    left: 0;
  }
  .lane {
    border: 0;
  }
  .timeline {
    position: relative;
  }
  .timeline:after {
    content: "Jun 9";
    position: absolute;
    left: 55%;
    top: 0;
    bottom: 0;
    border-left: 1px solid #aa9ee0;
    color: #aa9ee0;
    pointer-events: none;
  }
}
`;h("b",Object.freeze(Object.defineProperty({__proto__:null,default:E},Symbol.toStringTag,{value:"Module"})));const y=["#44adff","#b282ff","#f451a5","#ffad4f","#3bcbba","#65d593","#f77961","#8e97ff"];function Q({children:t,color:n="#b5b5bb"}){return e.jsx("span",{className:"chip",style:{color:n,background:n+"1a"},children:t})}function X({value:t,color:n="#44adff"}){return e.jsx("div",{className:"meter",children:e.jsx("i",{style:{width:t+"%",background:n}})})}function J({i:t=0}){return e.jsx("span",{className:"mark",style:{color:y[t%y.length]}})}function K({children:t,close:n}){return e.jsxs("div",{className:"foot line",role:"status",children:[e.jsx("span",{className:"fill",children:t}),e.jsx("button",{type:"button","aria-label":"Close details",onClick:n,children:e.jsx(v,{size:"1.2em"})})]})}const f=[{name:"Refund for order #84",model:"marla@northwind.io",description:"I was charged twice for the same order.",status:"New",x:50,y:12,width:34,info:"The payment appeared twice on my card. Can I get a refund?"},{name:"Router",model:"Claude Haiku",description:"Waiting for requests",status:"Idle",x:50,y:49,width:33,info:"98% Billing · 2% Tech support · duplicate charge"},{name:"Billing",model:"Claude Sonnet",description:`Waiting for work
↳ Invoice address change`,status:"",x:16,y:86,width:31,info:"Invoices, subscriptions and refunds"},{name:"Tech support",model:"GPT-5",description:`Waiting for work
↳ API returns 502`,status:"",x:50,y:86,width:31,info:"Bug reports and troubleshooting"},{name:"Sales",model:"Gemini Flash",description:`Waiting for work
↳ Nothing yet`,status:"",x:84,y:86,width:31,info:"Demo requests and pricing"},{name:"Human",model:"",description:"",status:"",x:76,y:49,width:14,info:"Escalate low-confidence tickets"}],Y=[[0,1],[1,2],[1,3],[1,4],[1,5]];function Z(){const[t,n]=m.useState(-1),[r,c]=m.useState("");return e.jsxs("div",{className:"local-agent-router",children:[e.jsx("style",{children:ee}),e.jsxs("div",{className:"surface",children:[e.jsxs("div",{className:"line head",children:[e.jsx("b",{children:"Support inbox"}),e.jsx("small",{className:"end",children:"2 routed"})]}),e.jsxs("div",{className:"diagram",children:[e.jsx("svg",{"aria-hidden":"true",className:"edges",width:"100%",height:"100%",viewBox:"0 0 100 100",preserveAspectRatio:"none",children:Y.map(([l,p,g=0],s)=>{const a=f[l],i=f[p],d=(a.y+i.y)/2,o=(a.x+i.x)/2,u=Math.abs(a.y-i.y)>20?"M"+a.x+" "+a.y+" V"+d+" H"+i.x+" V"+i.y:"M"+a.x+" "+a.y+" H"+o+" V"+i.y+" H"+i.x;return e.jsx("path",{d:u,fill:"none",stroke:t===l||t===p?y[g%8]:t<0?y[g%8]+"77":"#343438",vectorEffect:"non-scaling-stroke",strokeWidth:t===l||t===p?1.5:.8,strokeLinejoin:"round"},s)})}),f.map(({name:l,model:p,description:g,status:s,x:a,y:i,width:d},o)=>e.jsxs("button",{type:"button",className:"node",style:{left:a+"%",top:i+"%",width:d+"%",borderColor:r===l?y[0]:void 0},onClick:()=>{n(t===o?-1:o)},"aria-pressed":t===o,children:[e.jsxs("div",{className:"line",children:[e.jsx(J,{i:o}),e.jsxs("div",{className:"fill",children:[e.jsx("b",{children:l}),e.jsx("small",{children:p})]}),s&&e.jsx(Q,{color:o===0?y[2]:y[0],children:o===0&&r?"Routed":s})]}),e.jsx("div",{className:"desc",children:l===r?"Refund for order #84":g}),o===1&&e.jsxs(e.Fragment,{children:[e.jsx(X,{value:98}),e.jsx("small",{children:r||"98% sure · Billing"})]})]},o))]}),t>=0&&e.jsxs(K,{close:()=>n(-1),children:[e.jsx("b",{children:f[t].name})," ·"," ",f[t].info||f[t].description||f[t].model," ",t>=2&&e.jsx("button",{type:"button",className:"chip",onClick:()=>c(f[t].name),children:"Route here"})]})]})]})}const ee=`.local-agent-router {
  width: 100%;
  max-width: 785px;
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
    height: 34em;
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
      height: 39.099999999999994em;
    }
  }
  .node .desc {
    line-height: 2;
  }
  .node .meter {
    margin-bottom: 0.45em;
  }
}
`;h("c",Object.freeze(Object.defineProperty({__proto__:null,default:Z},Symbol.toStringTag,{value:"Module"})));function O({children:t,...n}){return e.jsx("div",{className:"r",...n,children:t})}function te({children:t,color:n="#64baff"}){return e.jsx("span",{style:{fontSize:"0.86em",borderRadius:5,padding:"3px 6px",background:n+"20",color:n},children:t})}function ne({onAction:t}){const n=["#519bff","#9765ef","#ed5095","#ed9b32","#18c6b0","#929195"],[r,c]=m.useState(-1),l=o=>{c(o===r?-1:o),t?.(o)},[p,g]=m.useState(0),[s,a]=m.useState(""),i=["Fix the checkout crash","Plan: find, patch, preview","Find the cause","Prepare a branch",'search_code("emptyCart")',"3 matches","Fix null check","Open preview"],d=["You","Lead","Researcher","Coder","GitHub","Vercel"];return e.jsxs("div",{className:"ex-agent-sequence",style:{width:"100%",maxWidth:820},children:[e.jsx("style",{children:`.ex-agent-sequence{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-agent-sequence *{box-sizing:border-box;min-width:0}
.ex-agent-sequence :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-agent-sequence :is(button,select,summary){cursor:pointer}
.ex-agent-sequence button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-agent-sequence button:hover,.ex-agent-sequence button[aria-pressed=true]{background:#8883}
.ex-agent-sequence button:disabled{opacity:.4;cursor:default}
.ex-agent-sequence .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-agent-sequence .primary:hover{opacity:.84}
.ex-agent-sequence .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-agent-sequence .r+.r{margin-top:9px}
.ex-agent-sequence .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-agent-sequence .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-agent-sequence .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-agent-sequence .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-agent-sequence .tabs button[aria-pressed=true],.ex-agent-sequence .tabs button:hover{color:inherit;background:#8883}
.ex-agent-sequence small,.ex-agent-sequence .quiet{color:var(--dim);font-weight:430}
.ex-agent-sequence small{font-size:11.5px}
.ex-agent-sequence .push{margin-left:auto}
.ex-agent-sequence .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-agent-sequence hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-agent-sequence progress{accent-color:var(--blue)}
.ex-agent-sequence :is(h2,h3,p){margin:0}
.ex-agent-sequence button svg{flex:none}
.ex-agent-sequence option{background:var(--plate)}
@container(max-width:620px){.ex-agent-sequence .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-agent-sequence .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-agent-sequence *{animation:none!important;transition:none!important}}
.ex-agent-sequence .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-agent-sequence .line+.line{border-top:1px solid var(--line)}.ex-agent-sequence button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-agent-sequence .strip{overflow:auto}.ex-agent-sequence .dot{width:7px;height:7px;border-radius:2px;flex:none}.ex-agent-sequence .timeline{min-width:650px;position:relative;min-height:260px;background:repeating-linear-gradient(to right,#8882 0 1px,transparent 1px 20%)}.ex-agent-sequence .span{height:30px;display:flex;align-items:center}.ex-agent-sequence .timeline button:hover{z-index:1;position:relative;background:var(--plate)!important;min-width:max-content}`}),e.jsxs("div",{className:"box",children:[e.jsxs(O,{children:[e.jsx(N,{size:14,color:"#389bf8"}),e.jsx("b",{children:"Fix the checkout crash"}),e.jsx("small",{className:"push",children:"3 working · 8 messages"})]}),e.jsx("hr",{}),e.jsx("div",{className:"strip",children:e.jsxs("div",{className:"timeline",children:[e.jsx(O,{style:{justifyContent:"space-between",padding:"10px 0"},children:d.map(o=>e.jsx("small",{children:o},o))}),i.map((o,u)=>{const be=[0,17,17,17,50,33,50,65][u],ye=[17,36,17,34,18,34,20,30][u],W=n[u===8?2:u%5];return o.toLowerCase().includes(s.toLowerCase())?e.jsxs("div",{className:"span",style:{},children:[e.jsxs("small",{children:["0:0",u]}),e.jsx("div",{style:{position:"relative",flex:1},children:e.jsxs("button",{title:o,onClick:()=>l(u),style:{marginLeft:be+"%",width:ye+"%",height:23,padding:2,fontSize:11,overflow:"visible",whiteSpace:"nowrap",background:W+(r===u?"88":"25"),borderBottom:"2px solid "+W},children:[o," →"]})})]},o):null})]})}),r>=0&&e.jsxs(te,{children:[i[r]," · ",d[r%6]," · ",r===8?"Failed":"Complete"]})]})]})}h("d",Object.freeze(Object.defineProperty({__proto__:null,default:ne},Symbol.toStringTag,{value:"Module"})));const j=["#44adff","#b282ff","#f451a5","#ffad4f","#3bcbba","#65d593","#f77961","#8e97ff"];function ae({children:t,color:n="#b5b5bb"}){return e.jsx("span",{className:"chip",style:{color:n,background:n+"1a"},children:t})}function $({i:t=0}){return e.jsx("span",{className:"mark",style:{color:j[t%j.length]}})}function ie({children:t,close:n}){return e.jsxs("div",{className:"foot line",role:"status",children:[e.jsx("span",{className:"fill",children:t}),e.jsx("button",{type:"button","aria-label":"Close details",onClick:n,children:e.jsx(v,{size:"1.2em"})})]})}const b=[{name:"Planning",model:"2 visits · 2s",description:"",status:"",x:14,y:23,width:21,info:"Transitions to Calling tool"},{name:"Calling tool",model:"Not reached",description:"",status:"",x:38,y:23,width:21,info:"Transitions to Reading results"},{name:"Reading results",model:"Not reached",description:"",status:"",x:62,y:23,width:21,info:"Transitions to Writing answer"},{name:"Writing answer",model:"Not reached",description:"",status:"",x:86,y:23,width:21,info:"Transitions to Done"},{name:"Recalling memory",model:"1 visit · 3s",description:"",status:"",x:14,y:54,width:21,info:"Transitions to Planning"},{name:"Waiting for you",model:"Not reached",description:"",status:"",x:38,y:54,width:21,info:"Transitions to Calling tool"},{name:"Running tests",model:"Not reached",description:"",status:"",x:62,y:54,width:21,info:"Transitions to Fixing error"},{name:"Done",model:"Not reached",description:"",status:"",x:86,y:54,width:21,info:"Transitions to end"},{name:"Delegating",model:"Not reached",description:"",status:"",x:38,y:85,width:21,info:"Transitions to Calling tool"},{name:"Fixing error",model:"Not reached",description:"",status:"",x:62,y:85,width:21,info:"Transitions to Running tests"}],re=[[0,1],[0,4],[1,2],[1,5],[1,8],[2,3],[2,6],[3,7],[6,9],[8,9]];function se(){const[t,n]=m.useState(-1),[r,c]=m.useState(0);return e.jsxs("div",{className:"local-agent-state-machine",children:[e.jsx("style",{children:oe}),e.jsxs("div",{className:"surface",children:[e.jsxs("div",{className:"line",children:[e.jsx($,{})," Atlas ",e.jsx("small",{children:"Claude Opus 5.5"}),e.jsx("button",{type:"button",className:"end",onClick:()=>c([1,2,3,7,0,1,9,0,1,6][r]),children:e.jsxs(ae,{color:"#88bcff",children:[r===7?"Restart":"Running · "+b[r].name," →"]})})]}),e.jsxs("div",{className:"diagram",children:[e.jsx("svg",{"aria-hidden":"true",className:"edges",width:"100%",height:"100%",viewBox:"0 0 100 100",preserveAspectRatio:"none",children:re.map(([l,p,g=0],s)=>{const a=b[l],i=b[p],d=(a.y+i.y)/2,o=(a.x+i.x)/2,u=Math.abs(a.y-i.y)>20?"M"+a.x+" "+a.y+" V"+d+" H"+i.x+" V"+i.y:"M"+a.x+" "+a.y+" H"+o+" V"+i.y+" H"+i.x;return e.jsx("path",{d:u,fill:"none",stroke:t===l||t===p?j[g%8]:t<0?j[g%8]+"77":"#343438",vectorEffect:"non-scaling-stroke",strokeWidth:t===l||t===p?1.5:.8,strokeLinejoin:"round"},s)})}),b.map(({name:l,model:p,description:g,status:s,x:a,y:i,width:d},o)=>e.jsxs("button",{type:"button",className:"node",style:{left:a+"%",top:i+"%",width:d+"%",background:o===r?"#253146":"#29292c",borderColor:o===r?j[0]:void 0},onClick:()=>{n(t===o?-1:o)},"aria-pressed":t===o,children:[e.jsxs("div",{className:"line",children:[e.jsx($,{i:o}),e.jsx("b",{children:l})]}),e.jsx("small",{children:r===o?"Active":p})]},o))]}),t>=0&&e.jsxs(ie,{close:()=>n(-1),children:[e.jsx("b",{children:b[t].name})," ·"," ",b[t].info||b[t].description||b[t].model," "]})]})]})}const oe=`.local-agent-state-machine {
  width: 100%;
  max-width: 628px;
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
    height: 29em;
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
      height: 33.349999999999994em;
    }
  }
  .node {
    padding: 1.1em 0.55em;
  }
  .node small {
    padding-left: 2em;
  }
  .edges path {
    stroke: #65656b;
  }
}
`;h("e",Object.freeze(Object.defineProperty({__proto__:null,default:se},Symbol.toStringTag,{value:"Module"})));const I=["#44adff","#b282ff","#f451a5","#ffad4f","#3bcbba","#65d593","#f77961","#8e97ff"];function le({i:t=0}){return e.jsx("span",{className:"mark",style:{color:I[t%I.length]}})}const de=[["Read schema and 14 migrations","1.4s"],["Plan the split into accounts and profiles","4.7s"],["Write migration 0142 for Postgres 16","0.6s"],["Dry run on staging",""],["Open a pull request for review",""]];function ce(){const[t,n]=m.useState(!1),[r,c]=m.useState(""),[l,p]=m.useState(["Use Postgres 16 syntax – prod isn’t on 17 yet"]);return e.jsxs("div",{className:"local-agent-steering",children:[e.jsx("style",{children:pe}),e.jsxs("div",{className:"surface",children:[e.jsxs("div",{className:"line",children:[e.jsx(C,{size:"1.1em",color:"#73bcff"}),e.jsxs("div",{className:"fill",children:[e.jsx("b",{children:"Migrate users table"}),e.jsx("br",{}),e.jsx("small",{children:"Opus 5.5 · Step 3 of 5"})]}),e.jsx(le,{}),t?"Paused":"Running"," · 2m 11s"," ",e.jsx("button",{type:"button","aria-label":t?"Resume":"Pause",onClick:()=>n(!t),children:t?e.jsx(S,{size:"1em"}):e.jsx(q,{size:"1em"})})]}),e.jsx("div",{className:"rail foot",children:de.map(([g,s],a)=>e.jsxs("div",{children:[e.jsxs("div",{className:"line item",children:[e.jsx("span",{className:"point "+(a>=2?"pending":""),children:a<2&&e.jsx(R,{size:"1em"})}),e.jsx("span",{className:a>2?"fade":"",children:g}),e.jsx("small",{className:"end",children:s})]}),a===2&&l.map((i,d)=>e.jsxs("div",{className:"panel line",children:["↳ ",i,e.jsx("small",{className:"end blue",children:t?"Queued":"✓ Picked up"})]},d))]},g))}),e.jsxs("form",{className:"line foot",onSubmit:g=>{g.preventDefault(),r.trim()&&(p([...l,r]),c(""))},children:[e.jsx("input",{className:"fill",placeholder:"Steer the agent…","aria-label":"Instruction",value:r,onChange:g=>c(g.target.value)}),e.jsx("button",{type:"button","data-submit":!0,"aria-label":"Send instruction",className:"chip",disabled:!r.trim(),children:e.jsx(A,{size:"1.2em"})})]})]})]})}const pe='.local-agent-steering { width:100%; max-width:434px; margin:auto; container-type:inline-size; font:500 12px/1.4 "Inter Variable",Inter,Arial,sans-serif; letter-spacing:-.022em;color:#ececef; color-scheme:dark;text-align:left; --line:#343438;--shade:#2b2b2e;--gray:#a0a0a6;--blue:#57b3ff; --green:#64d991;--orange:#ffb347;--red:#f37077; *{box-sizing:border-box; min-width:0} .surface{background:#1d1d20; border-radius:1em;padding:1em;border:1px solid #29292d;overflow-wrap:anywhere} button,input,select,textarea{font:inherit;letter-spacing:inherit;color:inherit;border:none;background:transparent;padding:0;text-align:inherit} button,select{cursor:pointer;border-radius:.45em} button:enabled:hover,button[aria-pressed=true]{background-color:#ffffff12;color:white} button:disabled{opacity:.52} button:focus-visible,input:focus-visible{outline:2px solid var(--blue)} input:not([type=checkbox]),textarea,select{background:var(--shade); padding:.45em .7em; border-radius:.5em} svg{flex-shrink:0} b,strong{font-weight:620} small{font-size:.87em;color:var(--gray)} .line{display:flex; align-items:center;gap:.6em} .fill{flex:1} .end{margin-left:auto} .fade{color:var(--gray)} .blue{color:var(--blue)} .chip,code,kbd{display:inline-flex;align-items:center;gap:.4em;padding:.2em .5em;border-radius:.4em;background:var(--shade);font-size:.88em} .cta,.cta:enabled:hover{background:#f2f2f3;color:#151518;padding:.5em .85em;font-weight:600} .panel{background:#232326;padding:.85em;border:1px solid #29292d;border-radius:.8em} .item{width:100%;padding:.45em .2em} .foot{border-top:1px solid var(--line);margin-top:.8em;padding-top:.85em} .meter i{display:block;height:100%;border-radius:inherit} .cols{display:grid;grid-template-columns:repeat(var(--columns,3),minmax(0,1fr));gap:.8em} .mark{display:inline-block;flex-shrink:0;width:.68em;height:.68em;border-radius:2px;background:currentColor} @container (max-width:440px){ .surface{font-size:min(12px,4cqw);padding:.8em} .line{gap:.4em} .cols{gap:.4em} } .rail{position:relative;} .rail:before{content:"";position:absolute;left:.58em;top:1em;bottom:1em;border-left:1px solid #398cc7;pointer-events:none}.rail .point{display:grid;place-items:center;width:1.25em;height:1.25em;border-radius:50%;flex:none;background:#203d55;color:#64baff;z-index:1}.rail .pending{background:#1d1d20;border:1px dashed #838388}.rail:before{top:2em}.rail .panel{margin-left:2em;font-size:.93em} }';h("f",Object.freeze(Object.defineProperty({__proto__:null,default:ce},Symbol.toStringTag,{value:"Module"})));const k=["#44adff","#b282ff","#f451a5","#ffad4f","#3bcbba","#65d593","#f77961","#8e97ff"];function ge({i:t=0}){return e.jsx("span",{className:"mark",style:{color:k[t%k.length]}})}function me({children:t,close:n}){return e.jsxs("div",{className:"foot line",role:"status",children:[e.jsx("span",{className:"fill",children:t}),e.jsx("button",{type:"button","aria-label":"Close details",onClick:n,children:e.jsx(v,{size:"1.2em"})})]})}const w=[["Working","24h 28m","54"],["Tool calls","6h 12m","14"],["Waiting on you","10h 41m","24"],["Idle","3h 39m","8"]];function ue(){const[t,n]=m.useState(-1);return e.jsxs("div",{className:"local-agent-time-split",children:[e.jsx("style",{children:xe}),e.jsxs("div",{className:"surface",children:[e.jsxs("div",{className:"line head",children:[e.jsx(T,{size:"1.2em",color:"#c082ff"}),e.jsx("b",{children:"Support agent this week"}),e.jsx("button",{type:"button",className:"chip end",onClick:()=>n(t<0?0:-1),children:"Open →"})]}),e.jsxs("div",{className:"panel",children:[e.jsxs("div",{className:"line wrap",children:[e.jsx("b",{style:{fontSize:"1.4em"},children:"45h 00m"}),e.jsx("span",{className:"fill"}),w.map(([r],c)=>e.jsxs("button",{type:"button",onClick:()=>n(c),children:[e.jsx(ge,{i:c})," ",e.jsx("small",{children:r})]},r))]}),e.jsx("div",{className:"ticks",children:Array.from({length:60},(r,c)=>e.jsx("i",{style:{background:k[c<32?0:c<41?1:c<55?2:3]}},c))}),e.jsx("div",{className:"cols",style:{"--columns":4},children:w.map(([r,c,l],p)=>e.jsxs("button",{type:"button",style:{borderLeft:"2px solid "+k[p],paddingLeft:".6em"},onClick:()=>n(p),children:[e.jsx("b",{children:c}),e.jsx("br",{}),e.jsxs("small",{children:[l,"%"]})]},r))})]}),t>=0&&e.jsxs(me,{close:()=>n(-1),children:[w[t][0]," · ",w[t][1]," of 45 hours (",w[t][2],"%)"]})]})]})}const xe=`.local-agent-time-split {
  width: 100%;
  max-width: 555px;
  margin: auto;
  container-type: inline-size;
  font:
    500 15px/1.4 "Inter Variable",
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
      font-size: min(15px, 4cqw);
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
    background: #252527;
  }
  .panel {
    background: #1d1d1f;
  }
  .ticks {
    display: flex;
    gap: 2px;
    margin: 1.4em 0;
  }
  .ticks i {
    flex: 1;
    height: 1.55em;
    border-radius: 2px;
  }
}
`;h("g",Object.freeze(Object.defineProperty({__proto__:null,default:ue},Symbol.toStringTag,{value:"Module"})));const D=[["Lead","#64c6ff",0,7,"Plan","Locate the checkout entry point."],["Coder","#48dbaf",7,19,"Patch","Apply tax after the discount."],["Tester","#ffc266",19,26,"Tests","Run 28 cart tests and verify rounding."],["Review","#f48caa",26,33,"Diff","Check the change against the brief."],["Docs","#b49afa",33,40,"Notes","Update the checkout release notes."]];function he(){const[t,n]=m.useState(1),[r,c,l,p,,g]=D[t];return e.jsxs("section",{className:"timing-trace",children:[e.jsx("style",{children:fe}),e.jsxs("div",{className:"timing-wrap",children:[e.jsxs("header",{children:[e.jsx(M,{size:18,color:"#64c6ff"}),"Fix the cart total ",e.jsx("small",{children:"5 agents · 40s"})]}),e.jsx("div",{className:"timing-axis",children:[0,10,20,30,40].map(s=>e.jsxs("span",{children:[s,"s"]},s))}),e.jsx("div",{className:"timing-lanes",children:D.map(([s,a,i,d,o],u)=>e.jsxs("button",{type:"button","aria-pressed":u===t,onClick:()=>n(u),style:{"--signal":a},children:[e.jsx("b",{children:s}),e.jsx("span",{className:"signal",children:e.jsx("span",{className:"pulse",style:{left:i*2.5+"%",width:(d-i)*2.5+"%"},children:e.jsx("span",{children:o})})}),e.jsxs("small",{children:[d-i,"s"]})]},s))}),e.jsxs("footer",{"aria-live":"polite",children:[e.jsxs("div",{style:{color:c},children:[r," ",e.jsxs("span",{children:[l,"s ",e.jsx(_,{size:13})," ",p,"s"]})]}),g]})]})]})}const fe=`
.timing-trace{width:min(100%,660px);font:500 13px/1.4 system-ui,sans-serif;font-variant-numeric:tabular-nums;color:#f0f3f7;container-type:inline-size;text-align:left}
.timing-trace *{box-sizing:border-box}
.timing-wrap{--label:82px;--duration:42px;border:1px solid #303640;border-radius:17px;background:#171b22;padding:clamp(12px,3.5cqw,22px)}
.timing-trace header,.timing-trace footer div,.timing-trace footer span{display:flex;align-items:center;gap:8px;font-weight:650}
.timing-trace header small,.timing-trace footer span{margin-left:auto}
.timing-trace small,.timing-axis,.timing-trace footer span{font-size:12px;font-weight:450;color:#aab5c4}
.timing-axis{display:flex;justify-content:space-between;margin:20px var(--duration) 6px var(--label);font-size:11px}
.timing-lanes button{background:none;color:inherit;border:0;border-radius:7px;padding:0;text-align:left;width:100%;font:inherit;cursor:pointer;display:grid;grid-template-columns:var(--label) 1fr var(--duration);align-items:center}
.timing-lanes button:is(:hover,[aria-pressed=true]){background:#ffffff08}
.timing-lanes small{text-align:right}
.timing-lanes b{font-weight:530;display:flex;align-items:center;gap:6px}
.timing-lanes b:before{content:'';background:var(--signal);border-radius:50%;width:7px;height:7px}
.timing-lanes .signal{position:relative;height:49px;background:linear-gradient(#343e48,#343e48) 0 35px/100% 1px no-repeat,repeating-linear-gradient(90deg,#ffffff12 0 1px,transparent 1px 25%);border-right:1px solid #ffffff12}
.timing-lanes .pulse{position:absolute;display:grid;place-items:center;top:9px;height:27px;color:var(--signal);background:color-mix(in srgb,currentColor 16%,#171b22);border:2px solid;border-bottom:0;border-radius:5px 5px 0 0;font-size:11px}
.timing-lanes button[aria-pressed=true] .pulse{background:color-mix(in srgb,currentColor 30%,#171b22)}
.timing-lanes button:not(:last-child) .pulse:after{content:'';height:22px;border-right:1px dashed currentColor;position:absolute;top:100%;right:-2px;opacity:.8}
.timing-trace footer{background:#242a33;border-radius:10px;margin-top:14px;padding:12px 14px;color:#bec7d5}
.timing-trace footer div{margin-bottom:4px}
@container(max-width:425px){.timing-wrap{--label:61px;--duration:28px;font-size:11px}.timing-trace small{font-size:10px}.timing-lanes .pulse span{display:none}.timing-trace header{flex-wrap:wrap}}
`;h("h",Object.freeze(Object.defineProperty({__proto__:null,default:he},Symbol.toStringTag,{value:"Module"})))})}}));
