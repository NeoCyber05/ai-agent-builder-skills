System.register(["./runtime.js"],(function(k,Be){"use strict";var d,e,E,q,M,T,L,V,W,G,H,K,Y,Q;return{setters:[h=>{d=h.r,e=h.j,E=h.R,q=h.F,M=h.X,T=h.G,L=h.P,V=h.a,W=h.H,G=h.b,H=h.c,K=h.d,Y=h.e,Q=h.f}],execute:(function(){const h=["#44adff","#b282ff","#f451a5","#ffad4f","#3bcbba","#65d593","#f77961","#8e97ff"];function se({i:t=0}){return e.jsx("span",{className:"mark",style:{color:h[t%h.length]}})}const ie=[["Checkout agent","set up the plans in","Pro · Team","9:15 AM"],["Copy agent","drafted the plan copy in","Pricing copy","9:15 AM"],["Builder","created","PricingTable.tsx","9:17 AM"],["Checkout agent","added Stripe checkout to","checkout.ts","9:18 AM"],["Copy agent","left a note","","9:19 AM"],["Builder","merged both into","PR #482","9:20 AM"],["Builder","ran the tests","4 of 12 failed","9:21 AM"],["Builder","asks to retry","Stripe Elements","9:22 AM"]];function ae(){const[t,n]=d.useState(-1),[s,m]=d.useState("");return e.jsxs("div",{className:"local-agent-activity-log",children:[e.jsx("style",{children:oe}),e.jsxs("div",{className:"surface",children:[e.jsxs("div",{className:"line head",children:[e.jsx("b",{children:"Activity"}),e.jsx("span",{className:"fade",children:"Ship the pricing page"}),e.jsx("small",{className:"end",children:s||"Working"})]}),e.jsx("div",{className:"rail",children:ie.map(([l,a,o,i],r)=>e.jsxs(E.Fragment,{children:[r===6&&e.jsx("div",{className:"fade",style:{marginLeft:"3em"},children:"Test"}),e.jsxs("button",{type:"button",className:"line item",onClick:()=>n(t===r?-1:r),children:[e.jsx("span",{className:"point",children:"•"}),e.jsx(se,{i:[1,2,0,1,2,0,0,0][r]}),e.jsxs("span",{className:"fill",children:[e.jsx("b",{children:l})," ",e.jsx("span",{className:"fade",children:a})," ",o&&e.jsx("span",{className:"chip",children:o})," ",r===2&&"+184"," ",r===3&&"+62 −8"]}),e.jsx("small",{children:i})]}),r===4&&e.jsxs("div",{className:"panel",children:["Keep the annual toggle – ",e.jsx("span",{className:"blue",children:"@maya"})," ","asked for it last week – and put the savings right next to it."]}),t===r&&e.jsx("div",{className:"panel",children:["Monthly and annual plans","Benefit copy for two plans","184 lines added","62 additions, 8 removals","Maya · Product review","Checkout + Copy → Builder","8 passed, 4 failed","Retry using the Elements integration"][r]})]},a))}),e.jsx("div",{className:"line",children:s?e.jsxs("button",{type:"button",onClick:()=>m(""),children:[s," · Reset"]}):e.jsxs(e.Fragment,{children:[e.jsx("button",{type:"button",className:"end",onClick:()=>m("Declined"),children:"Not now"}),e.jsx("button",{type:"button",className:"cta",onClick:()=>m("Approved"),children:"Approve"})]})})]})]})}const oe='.local-agent-activity-log { width:100%; max-width:618px; margin:auto; container-type:inline-size; font:500 14px/1.4 "Inter Variable",Inter,Arial,sans-serif; letter-spacing:-.022em;color:#ececef; color-scheme:dark;text-align:left; --line:#343438;--shade:#2b2b2e;--gray:#a0a0a6;--blue:#57b3ff; --green:#64d991;--orange:#ffb347;--red:#f37077; *{box-sizing:border-box; min-width:0} .surface{background:#1d1d20; border-radius:1em;padding:1em;border:1px solid #29292d;overflow-wrap:anywhere} button,input,select,textarea{font:inherit;letter-spacing:inherit;color:inherit;border:none;background:transparent;padding:0;text-align:inherit} button,select{cursor:pointer;border-radius:.45em} button:enabled:hover,button[aria-pressed=true]{background-color:#ffffff12;color:white} button:disabled{opacity:.52} button:focus-visible,input:focus-visible{outline:2px solid var(--blue)} input:not([type=checkbox]),textarea,select{background:var(--shade); padding:.45em .7em; border-radius:.5em} svg{flex-shrink:0} b,strong{font-weight:620} small{font-size:.87em;color:var(--gray)} .line{display:flex; align-items:center;gap:.6em} .fill{flex:1} .end{margin-left:auto} .fade{color:var(--gray)} .blue{color:var(--blue)} .chip,code,kbd{display:inline-flex;align-items:center;gap:.4em;padding:.2em .5em;border-radius:.4em;background:var(--shade);font-size:.88em} .cta,.cta:enabled:hover{background:#f2f2f3;color:#151518;padding:.5em .85em;font-weight:600} .panel{background:#232326;padding:.85em;border:1px solid #29292d;border-radius:.8em} .item{width:100%;padding:.45em .2em} .head{margin-bottom:.85em} .meter i{display:block;height:100%;border-radius:inherit} .cols{display:grid;grid-template-columns:repeat(var(--columns,3),minmax(0,1fr));gap:.8em} .mark{display:inline-block;flex-shrink:0;width:.68em;height:.68em;border-radius:2px;background:currentColor} @container (max-width:440px){ .surface{font-size:min(14px,4cqw);padding:.8em} .line{gap:.4em} .cols{gap:.4em} } .rail{position:relative;} .rail:before{content:"";position:absolute;left:.58em;top:1em;bottom:1em;border-left:1px solid #398cc7;pointer-events:none}.rail .point{display:grid;place-items:center;width:1.25em;height:1.25em;border-radius:50%;flex:none;background:#203d55;color:#64baff;z-index:1}.rail .pending{background:#1d1d20;border:1px dashed #838388}.rail{max-height:28em;overflow:auto}.rail .panel{margin:.5em 4em}.rail .item{padding:.8em .1em}.rail:after{content:"";position:absolute;top:0;left:1em;border-right:1px solid var(--blue);height:19em;border-radius:0 0 1em 0;width:.8em;pointer-events:none}.point{margin-right:1em} }';k("a",Object.freeze(Object.defineProperty({__proto__:null,default:ae},Symbol.toStringTag,{value:"Module"})));const A=["#44adff","#b282ff","#f451a5","#ffad4f","#3bcbba","#65d593","#f77961","#8e97ff"];function le({i:t=0}){return e.jsx("span",{className:"mark",style:{color:A[t%A.length]}})}function de({children:t,close:n}){return e.jsxs("div",{className:"foot line",role:"status",children:[e.jsx("span",{className:"fill",children:t}),e.jsx("button",{type:"button","aria-label":"Close details",onClick:n,children:e.jsx(M,{size:"1.2em"})})]})}const w=[{name:"Claude Code",model:"2 updates",description:"",status:"",x:12,y:5,width:23,info:"Support inbox and Billing API"},{name:"Kenny",model:"2 updates",description:"",status:"",x:37,y:5,width:23,info:"Support inbox and Onboarding"},{name:"Codex",model:"2 updates",description:"",status:"",x:63,y:5,width:23,info:"Billing API and Onboarding"},{name:"Keth",model:"1 update",description:"",status:"",x:88,y:5,width:23,info:"Design system"},{name:"Support inbox",model:"Intercom",description:"Fixed the refund macro",status:"",x:12,y:48,width:24,info:"3 new replies ready for review"},{name:"Billing API",model:"GitHub",description:"Sign off on Stripe v2 migration",status:"Review",x:37,y:48,width:24,info:"Migration ready to merge"},{name:"Onboarding",model:"Linear",description:"Split ENG-212 into 3 subtasks",status:"",x:63,y:48,width:24,info:"New onboarding checklist subtasks"},{name:"Design system",model:"Figma",description:"Documented the new Button states",status:"",x:88,y:48,width:24,info:"Published hover and focus states"},{name:"Replies",model:"3 today · Active",description:"",status:"",x:12,y:94,width:23,info:"Intercom · 3 replies"},{name:"Pull requests",model:"1 open",description:"",status:"",x:37,y:94,width:23,info:"GitHub · Stripe v2 migration"},{name:"Tickets",model:"3 today · 91%",description:"",status:"",x:63,y:94,width:23,info:"Linear · ENG-212"},{name:"Docs",model:"2 today · Welcome",description:"",status:"",x:88,y:94,width:23,info:"Figma · Button documentation"}],ce=[[0,4,3],[0,5,3],[1,4,1],[1,6,1],[2,5],[2,6],[3,7,2],[4,8],[5,9],[6,10],[7,11]];function ue(){const[t,n]=d.useState(-1),[s,m]=d.useState(!1);return e.jsxs("div",{className:"local-agent-board",children:[e.jsx("style",{children:me}),e.jsxs("div",{className:"surface",children:[e.jsxs("div",{className:"diagram",children:[e.jsx("svg",{"aria-hidden":"true",className:"edges",width:"100%",height:"100%",viewBox:"0 0 100 100",preserveAspectRatio:"none",children:ce.map(([l,a,o=0],i)=>{const r=w[l],g=w[a],c=(r.y+g.y)/2,p=(r.x+g.x)/2,j=Math.abs(r.y-g.y)>20?"M"+r.x+" "+r.y+" V"+c+" H"+g.x+" V"+g.y:"M"+r.x+" "+r.y+" H"+p+" V"+g.y+" H"+g.x;return e.jsx("path",{d:j,fill:"none",stroke:t===l||t===a?A[o%8]:t<0?A[o%8]+"77":"#343438",vectorEffect:"non-scaling-stroke",strokeWidth:t===l||t===a?1.5:.8,strokeLinejoin:"round"},i)})}),w.map(({name:l,model:a,description:o,status:i,x:r,y:g,width:c},p)=>e.jsxs("button",{type:"button",className:"node",style:{left:r+"%",top:g+"%",width:c+"%"},onClick:()=>{n(t===p?-1:p)},"aria-pressed":t===p,children:[e.jsxs("div",{className:"line",children:[p>7?e.jsx(q,{fill:"#4cb1ff",color:"#4cb1ff",size:"1.5em"}):e.jsx(le,{i:p}),e.jsxs("div",{children:[e.jsx("b",{children:l}),e.jsx("small",{children:a})]})]}),o&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"desc",style:{background:p===5&&!s?"#391f21":"#2b2b2d"},children:[e.jsx("small",{children:w[p-4].name}),o]}),e.jsx("div",{className:"ticks",children:Array.from({length:12},(j,x)=>e.jsx("i",{style:{background:x>9?A[p]:"#313135"}},x))}),e.jsx("small",{children:i&&!s?"Needs you · Review":p===5?"Approved":"2 updates"})]})]},p))]}),t>=0&&e.jsxs(de,{close:()=>n(-1),children:[e.jsx("b",{children:w[t].name})," ·"," ",w[t].info||w[t].description||w[t].model," ",t===5&&e.jsx("button",{type:"button",className:"chip",onClick:()=>m(!s),children:s?"Reset":"Approve"})]})]})]})}const me=`.local-agent-board {
  width: 100%;
  max-width: 647px;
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
    height: 32em;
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
      height: 36.8em;
    }
  }
  .node .desc {
    padding: 0.7em;
    height: 6em;
    border-radius: 0.4em;
  }
  .ticks {
    display: flex;
    gap: 0.15em;
    margin: 0.6em 0;
  }
  .ticks i {
    flex: 1;
    height: 1.15em;
  }
  .node {
    padding: 0.62em;
  }
  @container (max-width:450px) {
    .diagram {
      height: 41em;
    }
    .node {
      font-size: 0.9em;
    }
    .node .desc {
      height: 9em;
    }
  }
}
`;k("b",Object.freeze(Object.defineProperty({__proto__:null,default:ue},Symbol.toStringTag,{value:"Module"})));const z=["#44adff","#b282ff","#f451a5","#ffad4f","#3bcbba","#65d593","#f77961","#8e97ff"];function pe({value:t,color:n="#44adff"}){return e.jsx("div",{className:"meter",children:e.jsx("i",{style:{width:t+"%",background:n}})})}function X({i:t=0}){return e.jsx("span",{className:"mark",style:{color:z[t%z.length]}})}function he({children:t,close:n}){return e.jsxs("div",{className:"foot line",role:"status",children:[e.jsx("span",{className:"fill",children:t}),e.jsx("button",{type:"button","aria-label":"Close details",onClick:n,children:e.jsx(M,{size:"1.2em"})})]})}const B=[["Report lead","Write the draft","53","28","30k","Waited for 3 summaries"],["Market research","Read 12 sources","9","24","119k","Sent market summary"],["Fact check","Check 18 claims","83","17","30k","Validated final report"],["Competitors","Compare pricing","21","26","81k","5 sites compared"],["Customer voice","Cluster 1,784 tickets","6","33","55k","Extracted top themes"],["Style edit","Tone","83","12","11k","Copy review"]];function ge(){const[t,n]=d.useState(-1),[s,m]=d.useState(!1);return e.jsxs("div",{className:"local-agent-branches",children:[e.jsx("style",{children:fe}),e.jsxs("div",{className:"surface",children:[e.jsxs("div",{className:"line head",children:[e.jsx(T,{size:"1em"}),e.jsx("b",{children:"Q4 market report"}),e.jsx("small",{children:"Report lead at work"}),e.jsx("span",{className:"end",children:"0:57 / 1:04"}),e.jsx("button",{type:"button","aria-label":s?"Resume":"Pause",onClick:()=>m(!s),children:s?e.jsx(L,{size:"1em"}):e.jsx(V,{size:"1em"})})]}),e.jsxs("div",{className:"timeline",children:[e.jsxs("div",{className:"line",children:[e.jsx("div",{className:"who"}),e.jsx("div",{className:"line fill",style:{justifyContent:"space-between"},children:["−45s","−30s","−15s","now"].map(l=>e.jsx("small",{children:l},l))}),e.jsx("div",{className:"duration"})]}),B.map(([l,a,o,i,r,g],c)=>e.jsxs("div",{className:"lane line",children:[e.jsxs("div",{className:"who",children:[e.jsx(X,{i:c})," ",l]}),e.jsxs("div",{className:"track",children:[c>0&&e.jsx("i",{style:{position:"absolute",height:c*100+"%",width:"3%",border:"1px solid "+z[c],borderWidth:"0 1px 1px 0",bottom:"50%",left:(c===2||c===5?78:50)+"%",borderRadius:"0 0 .6em 0"}}),e.jsx("button",{type:"button",className:"span","aria-pressed":c===t,onClick:()=>n(c),title:a+" · "+g,style:{left:o+"%",width:i+"%",color:z[c%8],backgroundColor:z[c%8]+"21",opacity:s?.55:1},children:e.jsx("span",{children:a})})]}),e.jsx("small",{className:"duration",children:r})]},l))]}),e.jsxs("div",{className:"line foot head",children:["Context",e.jsx("small",{className:"end",children:"200k window each"})]}),e.jsx("div",{className:"cols",style:{"--columns":2},children:B.map(([l,,,,a],o)=>e.jsxs("div",{className:"line",children:[e.jsx(X,{i:o}),l,e.jsx("div",{className:"fill",children:e.jsx(pe,{value:parseInt(a)/2,color:z[o]})}),a]},l))}),t>=0&&e.jsxs(he,{close:()=>n(-1),children:[e.jsx("b",{children:B[t][1]})," · ",B[t][5]]})]})]})}const fe=`.local-agent-branches {
  width: 100%;
  max-width: 726px;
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
  .track {
    height: 3em;
  }
  .track:before {
    content: "";
    position: absolute;
    top: 50%;
    width: 100%;
    border-top: 1px dashed #606065;
  }
  .span {
    font-size: 0.82em;
  }
  .lane {
    border: 0;
  }
  .surface .cols {
    font-size: 0.9em;
  }
}
`;k("c",Object.freeze(Object.defineProperty({__proto__:null,default:ge},Symbol.toStringTag,{value:"Module"})));function P({children:t,color:n="#b5b5bb"}){return e.jsx("span",{className:"chip",style:{color:n,background:n+"1a"},children:t})}function xe({children:t,close:n}){return e.jsxs("div",{className:"foot line",role:"status",children:[e.jsx("span",{className:"fill",children:t}),e.jsx("button",{type:"button","aria-label":"Close details",onClick:n,children:e.jsx(M,{size:"1.2em"})})]})}const J=[["Read the brief","","0:09"],["Scaffolded the pricing page","4 files","0:30"],["Wrote the plan copy","1 file","0:47"],["Built the pricing table","3 files","1:21"],["Added Stripe checkout","5 files","2:02"],["Tests failing – 4 of 12","","2:28"],["Switched to Stripe Elements","3 files","3:06"]];function be(){const[t,n]=d.useState(-1),[s,m]=d.useState(6);return e.jsxs("div",{className:"local-agent-checkpoints",children:[e.jsx("style",{children:ve}),e.jsxs("div",{className:"surface",children:[e.jsxs("div",{className:"line wrap head",children:[e.jsx(T,{size:"1em"}),e.jsx("b",{children:"Checkpoints"}),e.jsx("span",{className:"fade",children:"Ship the pricing page"}),e.jsx("small",{className:"end",children:"7 checkpoints · 2 attempts · $0.54"})]}),e.jsx("div",{className:"rail",children:J.map(([l,a,o],i)=>e.jsxs("button",{type:"button","aria-pressed":t===i,className:"item line "+(s===6&&[4,5].includes(i)||i>s?"muted":""),onClick:()=>n(i),children:[e.jsx("span",{className:"point",style:{marginRight:"1.2em",marginLeft:i===6?"1em":0},children:i===s?"●":"•"}),i===0?e.jsx(W,{size:"1em",color:"#42cba2"}):i===1||i===5?e.jsx(T,{size:"1em"}):i===2?e.jsx(G,{size:"1em"}):i===3?e.jsx(H,{size:"1em",color:"#ef638d"}):e.jsx(P,{color:"#a594ff",children:"S"}),e.jsxs("span",{className:"fill",children:[l," ",i===5?e.jsx(P,{color:"#ff8866",children:"Failed"}):i===6?e.jsx(P,{children:"Attempt 2"}):null]}),a&&e.jsxs("small",{className:"hide",children:["▰ ",a]}),e.jsx("small",{style:{width:"3em",textAlign:"right"},children:o})]},l))}),t>=0&&e.jsx(xe,{close:()=>n(-1),children:e.jsxs("button",{type:"button",className:"chip",onClick:()=>{m(t),n(-1)},children:[e.jsx(K,{size:"1em"}),"Restore ",J[t][0]]})})]})]})}const ve='.local-agent-checkpoints { width:100%; max-width:578px; margin:auto; container-type:inline-size; font:500 16px/1.4 "Inter Variable",Inter,Arial,sans-serif; letter-spacing:-.022em;color:#ececef; color-scheme:dark;text-align:left; --line:#343438;--shade:#2b2b2e;--gray:#a0a0a6;--blue:#57b3ff; --green:#64d991;--orange:#ffb347;--red:#f37077; *{box-sizing:border-box; min-width:0} .surface{background:#1d1d20; border-radius:1em;padding:1em;border:1px solid #29292d;overflow-wrap:anywhere} button,input,select,textarea{font:inherit;letter-spacing:inherit;color:inherit;border:none;background:transparent;padding:0;text-align:inherit} button,select{cursor:pointer;border-radius:.45em} button:enabled:hover,button[aria-pressed=true]{background-color:#ffffff12;color:white} button:disabled{opacity:.52} button:focus-visible,input:focus-visible{outline:2px solid var(--blue)} input:not([type=checkbox]),textarea,select{background:var(--shade); padding:.45em .7em; border-radius:.5em} svg{flex-shrink:0} b,strong{font-weight:620} small{font-size:.87em;color:var(--gray)} .line{display:flex; align-items:center;gap:.6em} .fill{flex:1} .wrap{flex-wrap:wrap} .end{margin-left:auto} .fade{color:var(--gray)} .muted{opacity:.5} .blue{color:var(--blue)} .chip,code,kbd{display:inline-flex;align-items:center;gap:.4em;padding:.2em .5em;border-radius:.4em;background:var(--shade);font-size:.88em} .cta,.cta:enabled:hover{background:#f2f2f3;color:#151518;padding:.5em .85em;font-weight:600} .item{width:100%;padding:.45em .2em} .foot{border-top:1px solid var(--line);margin-top:.8em;padding-top:.85em} .head{margin-bottom:.85em} .meter i{display:block;height:100%;border-radius:inherit} .cols{display:grid;grid-template-columns:repeat(var(--columns,3),minmax(0,1fr));gap:.8em} @container (max-width:440px){ .surface{font-size:min(16px,4cqw);padding:.8em} .hide{display:none} .line{gap:.4em} .cols{gap:.4em} } .rail{position:relative;} .rail:before{content:"";position:absolute;left:.58em;top:1em;bottom:1em;border-left:1px solid #398cc7;pointer-events:none}.rail .point{display:grid;place-items:center;width:1.25em;height:1.25em;border-radius:50%;flex:none;background:#203d55;color:#64baff;z-index:1}.rail .pending{background:#1d1d20;border:1px dashed #838388}.rail .point{font-size:.9em;background:#1d1d20}.rail .item:last-child:before{content:"";position:absolute;left:.58em;height:6em;bottom:1em;width:1em;border:solid var(--blue);border-width:1px 1px 0 0;border-radius:0 1em 0 0} }';k("d",Object.freeze(Object.defineProperty({__proto__:null,default:be},Symbol.toStringTag,{value:"Module"})));function ye({children:t,...n}){return e.jsx("div",{className:"r",...n,children:t})}function $({children:t,color:n="#64baff"}){return e.jsx("span",{style:{fontSize:"0.86em",borderRadius:5,padding:"3px 6px",background:n+"20",color:n},children:t})}function ke({onAction:t}){const n=["#519bff","#9765ef","#ed5095","#ed9b32","#18c6b0","#929195"],[s,m]=d.useState(-1),l=i=>{m(i===s?-1:i),t?.(i)},a=["Architect","Cost agent","Security agent","Data agent","Ops agent"],o=["Low latency on aggregations","Compressed storage saves 40%","Keep customer events inside our own VPC","Fast batch inserts","Manage data with fewer replicas"];return e.jsxs("div",{className:"ex-agent-consensus",style:{width:"100%",maxWidth:680},children:[e.jsx("style",{children:`.ex-agent-consensus{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-agent-consensus *{box-sizing:border-box;min-width:0}
.ex-agent-consensus :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-agent-consensus :is(button,select,summary){cursor:pointer}
.ex-agent-consensus button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-agent-consensus button:hover,.ex-agent-consensus button[aria-pressed=true]{background:#8883}
.ex-agent-consensus button:disabled{opacity:.4;cursor:default}
.ex-agent-consensus .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-agent-consensus .primary:hover{opacity:.84}
.ex-agent-consensus .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-agent-consensus .r+.r{margin-top:9px}
.ex-agent-consensus .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-agent-consensus .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-agent-consensus .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-agent-consensus .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-agent-consensus .tabs button[aria-pressed=true],.ex-agent-consensus .tabs button:hover{color:inherit;background:#8883}
.ex-agent-consensus small,.ex-agent-consensus .quiet{color:var(--dim);font-weight:430}
.ex-agent-consensus small{font-size:11.5px}
.ex-agent-consensus .push{margin-left:auto}
.ex-agent-consensus .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-agent-consensus hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-agent-consensus progress{accent-color:var(--blue)}
.ex-agent-consensus :is(h2,h3,p){margin:0}
.ex-agent-consensus button svg{flex:none}
.ex-agent-consensus option{background:var(--plate)}
@container(max-width:620px){.ex-agent-consensus .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-agent-consensus .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-agent-consensus *{animation:none!important;transition:none!important}}
.ex-agent-consensus .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-agent-consensus .line+.line{border-top:1px solid var(--line)}.ex-agent-consensus button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-agent-consensus .strip{overflow:auto}.ex-agent-consensus .dot{width:7px;height:7px;border-radius:2px;flex:none}.ex-agent-consensus .diagram{display:grid;grid-template-columns:31% 30% 39%;align-items:center;margin-bottom:14px}.ex-agent-consensus .diagram button{height:36px;width:100%;justify-content:flex-start;margin:2px 0;padding:3px;font-size:12px}@container(max-width:420px){.ex-agent-consensus .diagram{grid-template-columns:40% 16% 44%}}`}),e.jsxs("div",{className:"box",children:[e.jsxs(ye,{children:[e.jsx(Y,{size:14,color:"#389bf8"}),e.jsx("b",{children:"Consensus"}),e.jsx("small",{children:"Which database for the analytics events?"}),e.jsx("span",{className:"push"}),e.jsx($,{color:"#24bc75",children:"4/5 agree"})]}),e.jsx("hr",{}),e.jsxs("div",{className:"diagram",children:[e.jsx("div",{children:a.map((i,r)=>e.jsxs("button",{"aria-pressed":s===r,onClick:()=>l(r),children:[e.jsx(Q,{color:n[r],size:14}),i]},i))}),e.jsx("svg",{width:"100%",height:"200",viewBox:"0 0 160 200",preserveAspectRatio:"none",children:a.map((i,r)=>e.jsx("path",{stroke:n[r],opacity:s<0||s===r?1:.2,strokeDasharray:r===2?"3 3":"",d:"M0 "+(20+r*40)+" C80 "+(20+r*40)+" 80 "+(r===2?100:32)+" 160 "+(r===2?100:32),fill:"none"},i))}),e.jsx("div",{children:["ClickHouse","Postgres + Timescale","BigQuery"].map((i,r)=>e.jsxs("div",{style:{padding:9,opacity:r?.62:1},children:[e.jsx("b",{children:i}),!r&&e.jsx($,{color:"#25b980",children:"Consensus"}),e.jsx("br",{}),e.jsxs("small",{children:[[4,1,0][r]," votes ·"," ",["Column store","Self-hosted","Managed"][r]]})]},i))})]}),e.jsxs($,{color:n[s<0?2:s],children:[a[s<0?2:s]," · ",o[s<0?2:s]]})]})]})}k("e",Object.freeze(Object.defineProperty({__proto__:null,default:ke},Symbol.toStringTag,{value:"Module"})));function we(t){const n=Array.from(t),s=[];let m=0,l=0;for(let a=n.length-1;a>=0;a--){const o=n[a];o>="0"&&o<="9"?s.unshift({key:`d${m++}`,digit:o.charCodeAt(0)-48}):s.unshift({key:`s${l++}`,char:o})}return s}const F=t=>(t%10+10)%10,je=t=>1-Math.pow(1-t,4),U=(t,n)=>{t.style.transform=`translateY(${-F(n)/11*100}%)`};function Ne({value:t,format:n,locale:s,duration:m=900,delay:l=0,className:a}){const o=JSON.stringify(n??{}),i=d.useMemo(()=>Number.isFinite(t)?new Intl.NumberFormat(s,n).format(t):"–",[t,s,o]),r=d.useMemo(()=>we(i),[i]),g=d.useRef(null),c=d.useRef(new Map),p=d.useRef(new Map),j=d.useRef(0),x=d.useRef(!0),y=d.useRef(!1),N=d.useRef(new Set),S=d.useRef(new Set),[te,ne]=d.useState(!1),D=new Set(r.filter(u=>"digit"in u).map(u=>u.key));for(const u of D)y.current&&!S.current.has(u)&&N.current.add(u);for(const u of N.current)D.has(u)||N.current.delete(u);return S.current=D,d.useEffect(()=>{y.current=!0;const u=g.current;if(!u||typeof IntersectionObserver>"u"){ne(!0);return}let v=0;const _=new IntersectionObserver(([R])=>{R.isIntersecting&&(_.disconnect(),v=window.setTimeout(()=>ne(!0),l))},{threshold:.3});return _.observe(u),()=>{_.disconnect(),clearTimeout(v)}},[]),d.useEffect(()=>{if(!te)return;t!==j.current&&(x.current=t>j.current),j.current=t;const u=window.matchMedia("(prefers-reduced-motion: reduce)").matches,v=new Set;for(const b of r){if(!("digit"in b))continue;v.add(b.key);const f=c.current.get(b.key)??{pos:0,from:0,to:0},C=x.current?F(b.digit-f.pos):-F(f.pos-b.digit);f.from=f.pos,f.to=f.pos+C,u&&(f.pos=f.from=f.to),c.current.set(b.key,f)}for(const b of c.current.keys())v.has(b)||c.current.delete(b);const _=()=>{for(const[b,f]of c.current){const C=p.current.get(b);C&&U(C,f.pos)}};if(u)return _();let R=0;const Te=performance.now(),re=b=>{const f=Math.min(1,(b-Te)/m),C=je(f);for(const O of c.current.values())O.pos=O.from+(O.to-O.from)*C;_(),f<1&&(R=requestAnimationFrame(re))};return R=requestAnimationFrame(re),()=>cancelAnimationFrame(R)},[r,te,t,m]),e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-number-ticker",precedence:"default",children:_e}),e.jsxs("span",{ref:g,className:["ui-nt",a].filter(Boolean).join(" "),"aria-live":"polite",children:[e.jsx("span",{className:"ui-nt__sr",children:i}),e.jsx("span",{className:"ui-nt__track","aria-hidden":"true",children:r.map(u=>"digit"in u?e.jsx("span",{className:"ui-nt__col","data-enter":N.current.has(u.key)||void 0,children:e.jsx("span",{className:"ui-nt__stack",ref:v=>{if(v)return p.current.set(u.key,v),U(v,c.current.get(u.key)?.pos??0),()=>{p.current.get(u.key)===v&&p.current.delete(u.key)}},children:[0,1,2,3,4,5,6,7,8,9,0].map((v,_)=>e.jsx("span",{className:"ui-nt__cell",children:v},_))})},u.key):e.jsx("span",{className:"ui-nt__static",children:u.char},u.key))})]})]})}const _e=`
.ui-nt {
  --ui-nt-lh: 1.15em;
  --ui-nt-ease: cubic-bezier(0.22, 1, 0.36, 1);
  position: relative;
  display: inline-flex;
  line-height: var(--ui-nt-lh);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.ui-nt__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
}
.ui-nt__track {
  display: inline-flex;
  align-items: flex-start;
  height: var(--ui-nt-lh);
  line-height: var(--ui-nt-lh);
}
.ui-nt__col {
  display: inline-block;
  height: var(--ui-nt-lh);
  overflow: hidden;
  /* Soft top and bottom edges while digits pass through */
  -webkit-mask-image: linear-gradient(transparent, #000 14%, #000 86%, transparent);
  mask-image: linear-gradient(transparent, #000 14%, #000 86%, transparent);
}
.ui-nt__col[data-enter] { animation: ui-nt-in 450ms var(--ui-nt-ease) both; }
.ui-nt__stack {
  display: flex;
  flex-direction: column;
  will-change: transform;
}
.ui-nt__cell,
.ui-nt__static {
  display: block;
  height: var(--ui-nt-lh);
  text-align: center;
}
.ui-nt__static { white-space: pre; }

@keyframes ui-nt-in {
  from { opacity: 0; transform: translateY(-35%); }
}
@media (prefers-reduced-motion: reduce) {
  .ui-nt__col[data-enter] { animation: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html>.
   The ticker inherits its color, so nothing needs to change here. */
:where(.dark, [data-theme="dark"]) .ui-nt {
  --ui-nt-lh: 1.15em;
}
`;k("n",Object.freeze(Object.defineProperty({__proto__:null,NumberTicker:Ne},Symbol.toStringTag,{value:"Module"})));const I=t=>typeof t=="number"?`${t}px`:t,Z=()=>e.jsx("style",{href:"ui-shimmer-loader",precedence:"default",children:Ce});function ze({width:t,height:n,radius:s,circle:m,className:l,style:a}){const o=I(t);return e.jsxs(e.Fragment,{children:[e.jsx(Z,{}),e.jsx("span",{className:["ui-shm",l].filter(Boolean).join(" "),"aria-hidden":"true",style:{flexShrink:m||typeof t=="number"?0:void 0,width:o,height:m?o??I(n):I(n),borderRadius:m?"50%":I(s),...a}})]})}function Se({children:t,duration:n=2,className:s}){return e.jsxs(e.Fragment,{children:[e.jsx(Z,{}),e.jsx("span",{className:["ui-shm-text",s].filter(Boolean).join(" "),style:{"--ui-shm-text-dur":`${n}s`},children:t})]})}const Ce=`
.ui-shm,
.ui-shm-text {
  --ui-shm-base: #ececec;
  --ui-shm-glow: rgba(255, 255, 255, 0.9);
  --ui-shm-text: #a3a3a3;
  --ui-shm-text-glow: #ffffff;
  --ui-shm-dur: 2.2s;
}

/* Skeleton: one fixed gradient for the whole viewport, so all blocks sweep together */
.ui-shm {
  display: block;
  /* Fixed sizes keep their size in a row; a % width shrinks to the room that's left */
  flex: 0 1 auto;
  min-width: 0;
  width: 100%;
  height: 12px;
  max-width: 100%;
  border-radius: 6px;
  background-color: var(--ui-shm-base);
  background-image: linear-gradient(
    100deg,
    transparent 0%,
    transparent 30%,
    var(--ui-shm-glow) 50%,
    transparent 70%,
    transparent 100%
  );
  background-size: 150vw 100%;
  background-repeat: repeat-x;
  background-attachment: fixed;
  animation: ui-shm-sweep var(--ui-shm-dur) linear infinite;
}
@keyframes ui-shm-sweep {
  from { background-position: -50vw 0; }
  to { background-position: 100vw 0; }
}

/* Text: a highlight band runs through the letters */
.ui-shm-text {
  display: inline-block;
  color: var(--ui-shm-text);
  background-image: linear-gradient(
    90deg,
    var(--ui-shm-text) 0%,
    var(--ui-shm-text) 40%,
    var(--ui-shm-text-glow) 50%,
    var(--ui-shm-text) 60%,
    var(--ui-shm-text) 100%
  );
  background-size: 300% 100%;
  background-position: 100% 0;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: ui-shm-text var(--ui-shm-text-dur, 2s) linear infinite;
}
@keyframes ui-shm-text {
  from { background-position: 100% 0; }
  to { background-position: 0% 0; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-shm { animation: none; background-image: none; }
  .ui-shm-text { animation: none; background-image: none; -webkit-text-fill-color: currentColor; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-shm,
:where(.dark, [data-theme="dark"]) .ui-shm-text {
  --ui-shm-base: #2f2f33;
  --ui-shm-glow: rgba(255, 255, 255, 0.08);
  --ui-shm-text: #6e6e73;
  --ui-shm-text-glow: #f5f5f5;
}
`;k("s",Object.freeze(Object.defineProperty({__proto__:null,ShimmerText:Se,Skeleton:ze},Symbol.toStringTag,{value:"Module"})));const ee=typeof Intl<"u"&&"Segmenter"in Intl?new Intl.Segmenter(void 0,{granularity:"grapheme"}):null,Ae=t=>ee?Array.from(ee.segment(t),n=>n.segment):Array.from(t);function Re({text:t,by:n="word",stagger:s=40,delay:m=0,duration:l=700,as:a="p",once:o=!0,className:i}){const r=d.useRef(null),[g,c]=d.useState(!1);d.useEffect(()=>{const x=r.current;if(!x||typeof IntersectionObserver>"u")return c(!0);const y=new IntersectionObserver(N=>{for(const S of N)S.isIntersecting?(c(!0),o&&y.disconnect()):o||c(!1)},{threshold:0});return y.observe(x),()=>y.disconnect()},[o]);let p=0;const j=t.split(/(\s+)/).map((x,y)=>x===""?null:/^\s+$/.test(x)?x:n==="word"?e.jsx("span",{className:"ui-trv__p",style:{"--ui-trv-i":p++},children:x},y):e.jsx("span",{className:"ui-trv__w",children:Ae(x).map((N,S)=>e.jsx("span",{className:"ui-trv__p",style:{"--ui-trv-i":p++},children:N},S))},y));return e.jsxs(a,{ref:r,className:["ui-trv",i].filter(Boolean).join(" "),"data-shown":g?"":void 0,style:{"--ui-trv-stagger":`${s}ms`,"--ui-trv-delay":`${m}ms`,"--ui-trv-duration":`${l}ms`},children:[e.jsx("style",{href:"ui-text-reveal",precedence:"default",children:Me}),e.jsx("span",{className:"ui-trv__sr",children:t}),e.jsx("span",{"aria-hidden":"true",children:j})]})}const Me=`
.ui-trv {
  --ui-trv-blur: 8px;
  --ui-trv-rise: 0.35em;
  --ui-trv-ease: cubic-bezier(0.2, 0.7, 0.2, 1);
}
.ui-trv__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
}
.ui-trv__w {
  display: inline-block;
  max-width: 100%;
  white-space: nowrap;
}
/* A word longer than the line breaks inside instead of running past it */
.ui-trv__p, .ui-trv__w { overflow-wrap: anywhere; }
.ui-trv__w:has(> .ui-trv__p) { white-space: normal; }
.ui-trv__p {
  display: inline-block;
  opacity: 0;
  filter: blur(var(--ui-trv-blur));
  transform: translateY(var(--ui-trv-rise));
  will-change: opacity, filter, transform;
}
.ui-trv[data-shown] .ui-trv__p {
  animation: ui-trv-in var(--ui-trv-duration) var(--ui-trv-ease) both;
  animation-delay: calc(var(--ui-trv-delay) + var(--ui-trv-i) * var(--ui-trv-stagger));
}
@keyframes ui-trv-in {
  from {
    opacity: 0;
    filter: blur(var(--ui-trv-blur));
    transform: translateY(var(--ui-trv-rise));
  }
  to {
    opacity: 1;
    filter: blur(0);
    transform: none;
  }
}

/* Reduced motion: the text is simply there */
@media (prefers-reduced-motion: reduce) {
  .ui-trv .ui-trv__p,
  .ui-trv[data-shown] .ui-trv__p {
    opacity: 1;
    filter: none;
    transform: none;
    animation: none;
  }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html>.
   The text takes its color from the parent, so only the blur softens a touch on dark backgrounds */
:where(.dark, [data-theme="dark"]) .ui-trv {
  --ui-trv-blur: 6px;
}
`;k("t",Object.freeze(Object.defineProperty({__proto__:null,TextReveal:Re},Symbol.toStringTag,{value:"Module"})))})}}));
