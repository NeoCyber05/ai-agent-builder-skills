System.register(["./runtime.js"],(function(m,ye){"use strict";var g,e,z,v,y,S,F,A,R,E,_,k,T,M,L,O,P,W;return{setters:[p=>{g=p.r,e=p.j,z=p.F,v=p.X,y=p.h,S=p.i,F=p.k,A=p.H,R=p.g,E=p.l,_=p.m,k=p.G,T=p.n,M=p.d,L=p.L,O=p.o,P=p.p,W=p.q}],execute:(function(){const p=["#44adff","#b282ff","#f451a5","#ffad4f","#3bcbba","#65d593","#f77961","#8e97ff"];function q({i:n=0}){return e.jsx("span",{className:"mark",style:{color:p[n%p.length]}})}function U({children:n,close:t}){return e.jsxs("div",{className:"foot line",role:"status",children:[e.jsx("span",{className:"fill",children:n}),e.jsx("button",{type:"button","aria-label":"Close details",onClick:t,children:e.jsx(v,{size:"1.2em"})})]})}const f=[{name:"Claude Code",model:"2 updates",description:"",status:"",x:12,y:5,width:23,info:"Support inbox and Billing API"},{name:"Kenny",model:"2 updates",description:"",status:"",x:37,y:5,width:23,info:"Support inbox and Onboarding"},{name:"Codex",model:"2 updates",description:"",status:"",x:63,y:5,width:23,info:"Billing API and Onboarding"},{name:"Keth",model:"1 update",description:"",status:"",x:88,y:5,width:23,info:"Design system"},{name:"Support inbox",model:"Intercom",description:"Fixed the refund macro",status:"",x:12,y:48,width:24,info:"3 new replies ready for review"},{name:"Billing API",model:"GitHub",description:"Sign off on Stripe v2 migration",status:"Review",x:37,y:48,width:24,info:"Migration ready to merge"},{name:"Onboarding",model:"Linear",description:"Split ENG-212 into 3 subtasks",status:"",x:63,y:48,width:24,info:"New onboarding checklist subtasks"},{name:"Design system",model:"Figma",description:"Documented the new Button states",status:"",x:88,y:48,width:24,info:"Published hover and focus states"},{name:"Replies",model:"3 today · Active",description:"",status:"",x:12,y:94,width:23,info:"Intercom · 3 replies"},{name:"Pull requests",model:"1 open",description:"",status:"",x:37,y:94,width:23,info:"GitHub · Stripe v2 migration"},{name:"Tickets",model:"3 today · 91%",description:"",status:"",x:63,y:94,width:23,info:"Linear · ENG-212"},{name:"Docs",model:"2 today · Welcome",description:"",status:"",x:88,y:94,width:23,info:"Figma · Button documentation"}],X=[[0,4,3],[0,5,3],[1,4,1],[1,6,1],[2,5],[2,6],[3,7,2],[4,8],[5,9],[6,10],[7,11]];function K(){const[n,t]=g.useState(-1),[a,c]=g.useState(!1);return e.jsxs("div",{className:"local-agent-board",children:[e.jsx("style",{children:Q}),e.jsxs("div",{className:"surface",children:[e.jsxs("div",{className:"diagram",children:[e.jsx("svg",{"aria-hidden":"true",className:"edges",width:"100%",height:"100%",viewBox:"0 0 100 100",preserveAspectRatio:"none",children:X.map(([o,l,d=0],s)=>{const r=f[o],i=f[l],x=(r.y+i.y)/2,u=(r.x+i.x)/2,H=Math.abs(r.y-i.y)>20?"M"+r.x+" "+r.y+" V"+x+" H"+i.x+" V"+i.y:"M"+r.x+" "+r.y+" H"+u+" V"+i.y+" H"+i.x;return e.jsx("path",{d:H,fill:"none",stroke:n===o||n===l?p[d%8]:n<0?p[d%8]+"77":"#343438",vectorEffect:"non-scaling-stroke",strokeWidth:n===o||n===l?1.5:.8,strokeLinejoin:"round"},s)})}),f.map(({name:o,model:l,description:d,status:s,x:r,y:i,width:x},u)=>e.jsxs("button",{type:"button",className:"node",style:{left:r+"%",top:i+"%",width:x+"%"},onClick:()=>{t(n===u?-1:u)},"aria-pressed":n===u,children:[e.jsxs("div",{className:"line",children:[u>7?e.jsx(z,{fill:"#4cb1ff",color:"#4cb1ff",size:"1.5em"}):e.jsx(q,{i:u}),e.jsxs("div",{children:[e.jsx("b",{children:o}),e.jsx("small",{children:l})]})]}),d&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"desc",style:{background:u===5&&!a?"#391f21":"#2b2b2d"},children:[e.jsx("small",{children:f[u-4].name}),d]}),e.jsx("div",{className:"ticks",children:Array.from({length:12},(H,V)=>e.jsx("i",{style:{background:V>9?p[u]:"#313135"}},V))}),e.jsx("small",{children:s&&!a?"Needs you · Review":u===5?"Approved":"2 updates"})]})]},u))]}),n>=0&&e.jsxs(U,{close:()=>t(-1),children:[e.jsx("b",{children:f[n].name})," ·"," ",f[n].info||f[n].description||f[n].model," ",n===5&&e.jsx("button",{type:"button",className:"chip",onClick:()=>c(!a),children:a?"Reset":"Approve"})]})]})]})}const Q=`.local-agent-board {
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
`;m("a",Object.freeze(Object.defineProperty({__proto__:null,default:K},Symbol.toStringTag,{value:"Module"})));const j=["#44adff","#b282ff","#f451a5","#ffad4f","#3bcbba","#65d593","#f77961","#8e97ff"];function Z({value:n,color:t="#44adff"}){return e.jsx("div",{className:"meter",children:e.jsx("i",{style:{width:n+"%",background:t}})})}function G({i:n=0}){return e.jsx("span",{className:"mark",style:{color:j[n%j.length]}})}function Y({children:n,close:t}){return e.jsxs("div",{className:"foot line",role:"status",children:[e.jsx("span",{className:"fill",children:n}),e.jsx("button",{type:"button","aria-label":"Close details",onClick:t,children:e.jsx(v,{size:"1.2em"})})]})}const w=[["Report lead","Write the draft","53","28","30k","Waited for 3 summaries"],["Market research","Read 12 sources","9","24","119k","Sent market summary"],["Fact check","Check 18 claims","83","17","30k","Validated final report"],["Competitors","Compare pricing","21","26","81k","5 sites compared"],["Customer voice","Cluster 1,784 tickets","6","33","55k","Extracted top themes"],["Style edit","Tone","83","12","11k","Copy review"]];function J(){const[n,t]=g.useState(-1),[a,c]=g.useState(!1);return e.jsxs("div",{className:"local-agent-branches",children:[e.jsx("style",{children:ee}),e.jsxs("div",{className:"surface",children:[e.jsxs("div",{className:"line head",children:[e.jsx(y,{size:"1em"}),e.jsx("b",{children:"Q4 market report"}),e.jsx("small",{children:"Report lead at work"}),e.jsx("span",{className:"end",children:"0:57 / 1:04"}),e.jsx("button",{type:"button","aria-label":a?"Resume":"Pause",onClick:()=>c(!a),children:a?e.jsx(S,{size:"1em"}):e.jsx(F,{size:"1em"})})]}),e.jsxs("div",{className:"timeline",children:[e.jsxs("div",{className:"line",children:[e.jsx("div",{className:"who"}),e.jsx("div",{className:"line fill",style:{justifyContent:"space-between"},children:["−45s","−30s","−15s","now"].map(o=>e.jsx("small",{children:o},o))}),e.jsx("div",{className:"duration"})]}),w.map(([o,l,d,s,r,i],x)=>e.jsxs("div",{className:"lane line",children:[e.jsxs("div",{className:"who",children:[e.jsx(G,{i:x})," ",o]}),e.jsxs("div",{className:"track",children:[x>0&&e.jsx("i",{style:{position:"absolute",height:x*100+"%",width:"3%",border:"1px solid "+j[x],borderWidth:"0 1px 1px 0",bottom:"50%",left:(x===2||x===5?78:50)+"%",borderRadius:"0 0 .6em 0"}}),e.jsx("button",{type:"button",className:"span","aria-pressed":x===n,onClick:()=>t(x),title:l+" · "+i,style:{left:d+"%",width:s+"%",color:j[x%8],backgroundColor:j[x%8]+"21",opacity:a?.55:1},children:e.jsx("span",{children:l})})]}),e.jsx("small",{className:"duration",children:r})]},o))]}),e.jsxs("div",{className:"line foot head",children:["Context",e.jsx("small",{className:"end",children:"200k window each"})]}),e.jsx("div",{className:"cols",style:{"--columns":2},children:w.map(([o,,,,l],d)=>e.jsxs("div",{className:"line",children:[e.jsx(G,{i:d}),o,e.jsx("div",{className:"fill",children:e.jsx(Z,{value:parseInt(l)/2,color:j[d]})}),l]},o))}),n>=0&&e.jsxs(Y,{close:()=>t(-1),children:[e.jsx("b",{children:w[n][1]})," · ",w[n][5]]})]})]})}const ee=`.local-agent-branches {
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
`;m("b",Object.freeze(Object.defineProperty({__proto__:null,default:J},Symbol.toStringTag,{value:"Module"})));function C({children:n,color:t="#b5b5bb"}){return e.jsx("span",{className:"chip",style:{color:t,background:t+"1a"},children:n})}function ne({children:n,close:t}){return e.jsxs("div",{className:"foot line",role:"status",children:[e.jsx("span",{className:"fill",children:n}),e.jsx("button",{type:"button","aria-label":"Close details",onClick:t,children:e.jsx(v,{size:"1.2em"})})]})}const I=[["Read the brief","","0:09"],["Scaffolded the pricing page","4 files","0:30"],["Wrote the plan copy","1 file","0:47"],["Built the pricing table","3 files","1:21"],["Added Stripe checkout","5 files","2:02"],["Tests failing – 4 of 12","","2:28"],["Switched to Stripe Elements","3 files","3:06"]];function te(){const[n,t]=g.useState(-1),[a,c]=g.useState(6);return e.jsxs("div",{className:"local-agent-checkpoints",children:[e.jsx("style",{children:se}),e.jsxs("div",{className:"surface",children:[e.jsxs("div",{className:"line wrap head",children:[e.jsx(y,{size:"1em"}),e.jsx("b",{children:"Checkpoints"}),e.jsx("span",{className:"fade",children:"Ship the pricing page"}),e.jsx("small",{className:"end",children:"7 checkpoints · 2 attempts · $0.54"})]}),e.jsx("div",{className:"rail",children:I.map(([o,l,d],s)=>e.jsxs("button",{type:"button","aria-pressed":n===s,className:"item line "+(a===6&&[4,5].includes(s)||s>a?"muted":""),onClick:()=>t(s),children:[e.jsx("span",{className:"point",style:{marginRight:"1.2em",marginLeft:s===6?"1em":0},children:s===a?"●":"•"}),s===0?e.jsx(A,{size:"1em",color:"#42cba2"}):s===1||s===5?e.jsx(y,{size:"1em"}):s===2?e.jsx(R,{size:"1em"}):s===3?e.jsx(E,{size:"1em",color:"#ef638d"}):e.jsx(C,{color:"#a594ff",children:"S"}),e.jsxs("span",{className:"fill",children:[o," ",s===5?e.jsx(C,{color:"#ff8866",children:"Failed"}):s===6?e.jsx(C,{children:"Attempt 2"}):null]}),l&&e.jsxs("small",{className:"hide",children:["▰ ",l]}),e.jsx("small",{style:{width:"3em",textAlign:"right"},children:d})]},o))}),n>=0&&e.jsx(ne,{close:()=>t(-1),children:e.jsxs("button",{type:"button",className:"chip",onClick:()=>{c(n),t(-1)},children:[e.jsx(_,{size:"1em"}),"Restore ",I[n][0]]})})]})]})}const se='.local-agent-checkpoints { width:100%; max-width:578px; margin:auto; container-type:inline-size; font:500 16px/1.4 "Inter Variable",Inter,Arial,sans-serif; letter-spacing:-.022em;color:#ececef; color-scheme:dark;text-align:left; --line:#343438;--shade:#2b2b2e;--gray:#a0a0a6;--blue:#57b3ff; --green:#64d991;--orange:#ffb347;--red:#f37077; *{box-sizing:border-box; min-width:0} .surface{background:#1d1d20; border-radius:1em;padding:1em;border:1px solid #29292d;overflow-wrap:anywhere} button,input,select,textarea{font:inherit;letter-spacing:inherit;color:inherit;border:none;background:transparent;padding:0;text-align:inherit} button,select{cursor:pointer;border-radius:.45em} button:enabled:hover,button[aria-pressed=true]{background-color:#ffffff12;color:white} button:disabled{opacity:.52} button:focus-visible,input:focus-visible{outline:2px solid var(--blue)} input:not([type=checkbox]),textarea,select{background:var(--shade); padding:.45em .7em; border-radius:.5em} svg{flex-shrink:0} b,strong{font-weight:620} small{font-size:.87em;color:var(--gray)} .line{display:flex; align-items:center;gap:.6em} .fill{flex:1} .wrap{flex-wrap:wrap} .end{margin-left:auto} .fade{color:var(--gray)} .muted{opacity:.5} .blue{color:var(--blue)} .chip,code,kbd{display:inline-flex;align-items:center;gap:.4em;padding:.2em .5em;border-radius:.4em;background:var(--shade);font-size:.88em} .cta,.cta:enabled:hover{background:#f2f2f3;color:#151518;padding:.5em .85em;font-weight:600} .item{width:100%;padding:.45em .2em} .foot{border-top:1px solid var(--line);margin-top:.8em;padding-top:.85em} .head{margin-bottom:.85em} .meter i{display:block;height:100%;border-radius:inherit} .cols{display:grid;grid-template-columns:repeat(var(--columns,3),minmax(0,1fr));gap:.8em} @container (max-width:440px){ .surface{font-size:min(16px,4cqw);padding:.8em} .hide{display:none} .line{gap:.4em} .cols{gap:.4em} } .rail{position:relative;} .rail:before{content:"";position:absolute;left:.58em;top:1em;bottom:1em;border-left:1px solid #398cc7;pointer-events:none}.rail .point{display:grid;place-items:center;width:1.25em;height:1.25em;border-radius:50%;flex:none;background:#203d55;color:#64baff;z-index:1}.rail .pending{background:#1d1d20;border:1px dashed #838388}.rail .point{font-size:.9em;background:#1d1d20}.rail .item:last-child:before{content:"";position:absolute;left:.58em;height:6em;bottom:1em;width:1em;border:solid var(--blue);border-width:1px 1px 0 0;border-radius:0 1em 0 0} }';m("c",Object.freeze(Object.defineProperty({__proto__:null,default:te},Symbol.toStringTag,{value:"Module"})));function re({children:n,...t}){return e.jsx("div",{className:"r",...t,children:n})}function N({children:n,color:t="#64baff"}){return e.jsx("span",{style:{fontSize:"0.86em",borderRadius:5,padding:"3px 6px",background:t+"20",color:t},children:n})}function ae({onAction:n}){const t=["#519bff","#9765ef","#ed5095","#ed9b32","#18c6b0","#929195"],[a,c]=g.useState(-1),o=s=>{c(s===a?-1:s),n?.(s)},l=["Architect","Cost agent","Security agent","Data agent","Ops agent"],d=["Low latency on aggregations","Compressed storage saves 40%","Keep customer events inside our own VPC","Fast batch inserts","Manage data with fewer replicas"];return e.jsxs("div",{className:"ex-agent-consensus",style:{width:"100%",maxWidth:680},children:[e.jsx("style",{children:`.ex-agent-consensus{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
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
.ex-agent-consensus .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-agent-consensus .line+.line{border-top:1px solid var(--line)}.ex-agent-consensus button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-agent-consensus .strip{overflow:auto}.ex-agent-consensus .dot{width:7px;height:7px;border-radius:2px;flex:none}.ex-agent-consensus .diagram{display:grid;grid-template-columns:31% 30% 39%;align-items:center;margin-bottom:14px}.ex-agent-consensus .diagram button{height:36px;width:100%;justify-content:flex-start;margin:2px 0;padding:3px;font-size:12px}@container(max-width:420px){.ex-agent-consensus .diagram{grid-template-columns:40% 16% 44%}}`}),e.jsxs("div",{className:"box",children:[e.jsxs(re,{children:[e.jsx(k,{size:14,color:"#389bf8"}),e.jsx("b",{children:"Consensus"}),e.jsx("small",{children:"Which database for the analytics events?"}),e.jsx("span",{className:"push"}),e.jsx(N,{color:"#24bc75",children:"4/5 agree"})]}),e.jsx("hr",{}),e.jsxs("div",{className:"diagram",children:[e.jsx("div",{children:l.map((s,r)=>e.jsxs("button",{"aria-pressed":a===r,onClick:()=>o(r),children:[e.jsx(T,{color:t[r],size:14}),s]},s))}),e.jsx("svg",{width:"100%",height:"200",viewBox:"0 0 160 200",preserveAspectRatio:"none",children:l.map((s,r)=>e.jsx("path",{stroke:t[r],opacity:a<0||a===r?1:.2,strokeDasharray:r===2?"3 3":"",d:"M0 "+(20+r*40)+" C80 "+(20+r*40)+" 80 "+(r===2?100:32)+" 160 "+(r===2?100:32),fill:"none"},s))}),e.jsx("div",{children:["ClickHouse","Postgres + Timescale","BigQuery"].map((s,r)=>e.jsxs("div",{style:{padding:9,opacity:r?.62:1},children:[e.jsx("b",{children:s}),!r&&e.jsx(N,{color:"#25b980",children:"Consensus"}),e.jsx("br",{}),e.jsxs("small",{children:[[4,1,0][r]," votes ·"," ",["Column store","Self-hosted","Managed"][r]]})]},s))})]}),e.jsxs(N,{color:t[a<0?2:a],children:[l[a<0?2:a]," · ",d[a<0?2:a]]})]})]})}m("d",Object.freeze(Object.defineProperty({__proto__:null,default:ae},Symbol.toStringTag,{value:"Module"})));const h=["#44adff","#b282ff","#f451a5","#ffad4f","#3bcbba","#65d593","#f77961","#8e97ff"];function ie({children:n,color:t="#b5b5bb"}){return e.jsx("span",{className:"chip",style:{color:t,background:t+"1a"},children:n})}function oe({value:n,color:t="#44adff"}){return e.jsx("div",{className:"meter",children:e.jsx("i",{style:{width:n+"%",background:t}})})}function de({i:n=0}){return e.jsx("span",{className:"mark",style:{color:h[n%h.length]}})}function le({children:n,close:t}){return e.jsxs("div",{className:"foot line",role:"status",children:[e.jsx("span",{className:"fill",children:n}),e.jsx("button",{type:"button","aria-label":"Close details",onClick:t,children:e.jsx(v,{size:"1.2em"})})]})}const b=[{name:"Lead",model:"Claude Opus",description:"Watching the patch",status:"Working",x:50,y:14,width:30,info:"Assigned the crash to Researcher"},{name:"Researcher",model:"Claude Sonnet",description:"Found the cause",status:"Done",x:17,y:47,width:29,info:"Confirmed empty cart triggers the crash"},{name:"Coder",model:"Claude Sonnet",description:"Writing 2 tests",status:"Working",x:50,y:47,width:29,info:"Received the empty cart fix from Lead"},{name:"Reviewer",model:"Claude Opus",description:"Waiting for work",status:"Idle",x:83,y:47,width:29,info:"Waiting for a patch from Coder"},{name:"Web search",model:"",description:"Found 3 matches",status:"Done",x:19,y:75,width:28,info:"Three related issues in the tracker"},{name:"Linter",model:"",description:"Linting 3 files",status:"",x:52,y:75,width:28,info:"No errors in checkout.ts"},{name:"Docs writer",model:"",description:"Idle",status:"",x:84,y:75,width:27,info:"Watching for approval from Reviewer"},{name:"Test runner",model:"",description:"Waiting for build",status:"",x:52,y:95,width:28,info:"Run checkout test suite"}],ce=[[0,1],[0,2],[0,3],[1,4,1],[2,5],[2,7],[3,6,5]];function pe(){const[n,t]=g.useState(-1);return e.jsxs("div",{className:"local-agent-crew",children:[e.jsx("style",{children:xe}),e.jsxs("div",{className:"surface",children:[e.jsxs("div",{className:"line head",children:[e.jsx("b",{children:"Fix the checkout crash"}),e.jsx("small",{className:"end",children:"3 working　 8 agents"})]}),e.jsxs("div",{className:"diagram",children:[e.jsx("svg",{"aria-hidden":"true",className:"edges",width:"100%",height:"100%",viewBox:"0 0 100 100",preserveAspectRatio:"none",children:ce.map(([a,c,o=0],l)=>{const d=b[a],s=b[c],r=(d.y+s.y)/2,i=(d.x+s.x)/2,x=Math.abs(d.y-s.y)>20?"M"+d.x+" "+d.y+" V"+r+" H"+s.x+" V"+s.y:"M"+d.x+" "+d.y+" H"+i+" V"+s.y+" H"+s.x;return e.jsx("path",{d:x,fill:"none",stroke:n===a||n===c?h[o%8]:n<0?h[o%8]+"77":"#343438",vectorEffect:"non-scaling-stroke",strokeWidth:n===a||n===c?1.5:.8,strokeLinejoin:"round"},l)})}),b.map(({name:a,model:c,description:o,status:l,x:d,y:s,width:r},i)=>e.jsxs("button",{type:"button",className:"node",style:{left:d+"%",top:s+"%",width:r+"%"},onClick:()=>{t(n===i?-1:i)},"aria-pressed":n===i,children:[e.jsxs("div",{className:"line",children:[e.jsx(de,{i}),e.jsxs("div",{className:"fill",children:[e.jsx("b",{children:a}),e.jsx("small",{children:c})]}),l&&e.jsx(ie,{color:l==="Working"?h[0]:l==="Done"?h[5]:"#aaaabb",children:l})]}),e.jsx("div",{className:"desc",children:o}),e.jsxs("div",{className:"line",children:[e.jsx("div",{className:"fill",children:e.jsx(oe,{value:[29,52,56,3,41,41,5,0][i],color:h[i]})}),e.jsx("small",{children:["58k / 200k","104k / 200k","112k / 200k","6k / 200k","26k / 64k","13k / 32k","6k / 128k","0 / 32k"][i]})]}),i<4&&e.jsx("small",{className:"foot",children:["↳ Researcher · Root cause","↳ Web search · 3 matches","↳ Lead · Guard empty carts","↳ Awaiting patch"][i]})]},i))]}),n>=0&&e.jsxs(le,{close:()=>t(-1),children:[e.jsx("b",{children:b[n].name})," ·"," ",b[n].info||b[n].description||b[n].model," "]})]})]})}const xe=`.local-agent-crew {
  width: 100%;
  max-width: 760px;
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
    height: 36em;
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
      height: 41.4em;
    }
  }
  .surface {
    background: #202023;
    border: none;
  }
  .node {
    background: #1c1c1e;
  }
  .node .foot {
    font-size: 0.82em;
  }
  .node .desc {
    margin-bottom: 0.5em;
  }
}
`;m("e",Object.freeze(Object.defineProperty({__proto__:null,default:pe},Symbol.toStringTag,{value:"Module"})));const ge={"anthropic-icon":"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20176%22%3E%3Cpath%20fill%3D%22%23181818%22%20d%3D%22m147.487%200l70.081%20175.78H256L185.919%200zM66.183%20106.221l23.98-61.774l23.98%2061.774zM70.07%200L0%20175.78h39.18l14.33-36.914h73.308l14.328%2036.914h39.179L110.255%200z%22%2F%3E%3C%2Fsvg%3E","google-gmail":"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20204%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22SVGHzDbHcwG%22%20x1%3D%22165%22%20x2%3D%22165%22%20y1%3D%2244%22%20y2%3D%22166%22%20gradientUnits%3D%22userSpaceOnUse%22%3E%3Cstop%20stop-color%3D%22%2360d673%22%2F%3E%3Cstop%20offset%3D%22.17%22%20stop-color%3D%22%2342c868%22%2F%3E%3Cstop%20offset%3D%22.39%22%20stop-color%3D%22%230ebc5f%22%2F%3E%3Cstop%20offset%3D%22.62%22%20stop-color%3D%22%2300a9bb%22%2F%3E%3Cstop%20offset%3D%22.86%22%20stop-color%3D%22%233c90ff%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%233186ff%22%2F%3E%3C%2FlinearGradient%3E%3ClinearGradient%20id%3D%22SVG41ATXboZ%22%20x1%3D%228%22%20x2%3D%22184%22%20y1%3D%2246.13%22%20y2%3D%2246.13%22%20gradientUnits%3D%22userSpaceOnUse%22%3E%3Cstop%20offset%3D%22.08%22%20stop-color%3D%22%23ff63a0%22%2F%3E%3Cstop%20offset%3D%22.3%22%20stop-color%3D%22%23fc413d%22%2F%3E%3Cstop%20offset%3D%22.5%22%20stop-color%3D%22%23fc413d%22%2F%3E%3Cstop%20offset%3D%22.65%22%20stop-color%3D%22%23fc413d%22%2F%3E%3Cstop%20offset%3D%22.72%22%20stop-color%3D%22%23fc5c30%22%2F%3E%3Cstop%20offset%3D%22.86%22%20stop-color%3D%22%23feb10c%22%2F%3E%3Cstop%20offset%3D%22.91%22%20stop-color%3D%22%23fec700%22%2F%3E%3Cstop%20offset%3D%22.96%22%20stop-color%3D%22%23ffdb0f%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Cpath%20fill%3D%22url(%23SVGHzDbHcwG)%22%20d%3D%22M146%2044h38v110c0%206.627-5.373%2012-12%2012h-20a6%206%200%200%201-6-6z%22%20transform%3D%22translate(-11.636%20-37.818)scale(1.45454)%22%2F%3E%3Cpath%20fill%3D%22%23fc413d%22%20d%3D%22M55.273%2026.182H0v160c0%209.638%207.816%2017.454%2017.455%2017.454h29.09a8.727%208.727%200%200%200%208.728-8.728z%22%2F%3E%3Cpath%20fill%3D%22url(%23SVG41ATXboZ)%22%20d%3D%22M39.226%2030.456c-8.033-6.752-20.018-5.714-26.77%202.319c-6.752%208.032-5.714%2020.017%202.319%2026.77l76.078%2063.949a8%208%200%200%200%2010.295%200l76.078-63.95c8.032-6.752%209.07-18.737%202.318-26.77c-6.752-8.032-18.737-9.07-26.769-2.318L96%2078.18z%22%20transform%3D%22translate(-11.636%20-37.818)scale(1.45454)%22%2F%3E%3C%2Fsvg%3E"};function $(n){return e.jsx("img",{src:ge[n],width:18,height:18,alt:"",style:{flexShrink:0}})}function ue({children:n,...t}){return e.jsx("div",{className:"r",...t,children:n})}function me({children:n,n:t=2}){return e.jsx("div",{className:"g",style:{"--cols":t},children:n})}function fe({names:n,value:t,set:a}){return e.jsx("div",{className:"tabs",children:n.split("|").map((c,o)=>e.jsx("button",{"aria-pressed":o===t,onClick:()=>a(o),children:c},c))})}function he({onAction:n}){const[t,a]=g.useState(-1),[c,o]=g.useState(!1),[l,d]=g.useState(0);return e.jsxs("div",{className:"ex-agent-cursors",style:{width:"100%",maxWidth:680},children:[e.jsx("style",{children:`.ex-agent-cursors{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-agent-cursors *{box-sizing:border-box;min-width:0}
.ex-agent-cursors :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-agent-cursors :is(button,select,summary){cursor:pointer}
.ex-agent-cursors button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-agent-cursors button:hover,.ex-agent-cursors button[aria-pressed=true]{background:#8883}
.ex-agent-cursors button:disabled{opacity:.4;cursor:default}
.ex-agent-cursors .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-agent-cursors .primary:hover{opacity:.84}
.ex-agent-cursors .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-agent-cursors .r+.r{margin-top:9px}
.ex-agent-cursors .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-agent-cursors .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-agent-cursors .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-agent-cursors .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-agent-cursors .tabs button[aria-pressed=true],.ex-agent-cursors .tabs button:hover{color:inherit;background:#8883}
.ex-agent-cursors small,.ex-agent-cursors .quiet{color:var(--dim);font-weight:430}
.ex-agent-cursors small{font-size:11.5px}
.ex-agent-cursors .push{margin-left:auto}
.ex-agent-cursors .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-agent-cursors hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-agent-cursors progress{accent-color:var(--blue)}
.ex-agent-cursors :is(h2,h3,p){margin:0}
.ex-agent-cursors button svg{flex:none}
.ex-agent-cursors option{background:var(--plate)}
@container(max-width:620px){.ex-agent-cursors .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-agent-cursors .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-agent-cursors *{animation:none!important;transition:none!important}}
.ex-agent-cursors .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-agent-cursors .line+.line{border-top:1px solid var(--line)}.ex-agent-cursors button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-agent-cursors .strip{overflow:auto}.ex-agent-cursors .dot{width:7px;height:7px;border-radius:2px;flex:none}.ex-agent-cursors article{padding:20px 12px 0 28px}.ex-agent-cursors article>*{margin-bottom:16px;position:relative}.ex-agent-cursors i{position:absolute;left:-27px;background:white;padding:3px;border-radius:50%;display:flex;animation:agent-cursors-cursor 4s ease infinite alternate}.ex-agent-cursors pre{padding:15px;background:#8881}.ex-agent-cursors mark{background:#8884;color:inherit;border-right:2px solid}@keyframes agent-cursors-cursor{to{transform:translateY(23px)}}`}),e.jsxs("div",{className:"box",children:[e.jsxs(ue,{children:[e.jsx(k,{size:14,color:"#389bf8"}),e.jsx("b",{children:"Product / Launches"}),e.jsx("span",{className:"push"}),e.jsxs("small",{children:[c?0:2," suggestions"]}),e.jsx("button",{className:"primary",onClick:()=>o(!c),children:c?"Undo":"Accept all"})]}),e.jsx("hr",{}),e.jsx(fe,{names:"Doc|Table",value:l,set:d}),l?e.jsx(e.Fragment,{children:["Headline · plan","Rollout · Nov 16"].map(s=>e.jsxs("div",{className:"line",children:[e.jsx(M,{size:15}),s,e.jsx("small",{className:"push",children:c?"Approved":"Pending"})]},s))}):e.jsxs("article",{children:[e.jsxs("h2",{children:["Pulse 2.0 – launch ",!c&&e.jsx("s",{children:"brief"})," ",e.jsx("mark",{children:"plan"})]}),e.jsxs("p",{children:[e.jsx("i",{children:$("anthropic-icon")}),"Teams lose 38% of their week to status updates. Pulse turns that work into a short daily brief, so nobody has to be the one."]}),e.jsxs(me,{children:[e.jsx("div",{style:{borderRadius:8,background:"linear-gradient(120deg,#7773,#aaa4)"}}),e.jsx("p",{children:"The brief itself is one calm screen a team lead reads on Monday morning. Short, current and written from the work."})]}),e.jsx("h3",{children:"Rollout"}),e.jsxs("pre",{children:[e.jsx("i",{children:$("google-gmail")}),"const rollout = {",e.jsx("br",{}),' waitlist: "Nov 2",',e.jsx("br",{})," everyone: ",!c&&e.jsx("s",{children:"Nov 30"})," ",e.jsx("mark",{children:"Nov 16"}),e.jsx("br",{}),"}"]})]})]})]})}m("f",Object.freeze(Object.defineProperty({__proto__:null,default:he},Symbol.toStringTag,{value:"Module"})));function B({children:n,...t}){return e.jsx("div",{className:"r",...t,children:n})}function be({onAction:n}){const[t,a]=g.useState(-1),c=i=>{a(i===t?-1:i),n?.(i)},[o,l]=g.useState(""),[d,s]=g.useState(!1),r=["Planner","Coder","Writer","Reviewer","Release","Support Agent"];return e.jsxs("div",{className:"ex-agent-finder",style:{width:"100%",maxWidth:810},children:[e.jsx("style",{children:`.ex-agent-finder{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-agent-finder *{box-sizing:border-box;min-width:0}
.ex-agent-finder :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-agent-finder :is(button,select,summary){cursor:pointer}
.ex-agent-finder button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-agent-finder button:hover,.ex-agent-finder button[aria-pressed=true]{background:#8883}
.ex-agent-finder button:disabled{opacity:.4;cursor:default}
.ex-agent-finder .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-agent-finder .primary:hover{opacity:.84}
.ex-agent-finder .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-agent-finder .r+.r{margin-top:9px}
.ex-agent-finder .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-agent-finder .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-agent-finder .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-agent-finder .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-agent-finder .tabs button[aria-pressed=true],.ex-agent-finder .tabs button:hover{color:inherit;background:#8883}
.ex-agent-finder small,.ex-agent-finder .quiet{color:var(--dim);font-weight:430}
.ex-agent-finder small{font-size:11.5px}
.ex-agent-finder .push{margin-left:auto}
.ex-agent-finder .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-agent-finder hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-agent-finder progress{accent-color:var(--blue)}
.ex-agent-finder :is(h2,h3,p){margin:0}
.ex-agent-finder button svg{flex:none}
.ex-agent-finder option{background:var(--plate)}
@container(max-width:620px){.ex-agent-finder .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-agent-finder .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-agent-finder *{animation:none!important;transition:none!important}}
.ex-agent-finder .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-agent-finder .line+.line{border-top:1px solid var(--line)}.ex-agent-finder button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-agent-finder .strip{overflow:auto}.ex-agent-finder .dot{width:7px;height:7px;border-radius:2px;flex:none}.ex-agent-finder .folders{display:grid;grid-template-columns:1fr 200px}@container(max-width:520px){.ex-agent-finder .folders{grid-template-columns:1fr}}`}),e.jsxs("div",{className:"box",children:[e.jsxs(B,{children:[e.jsx(k,{size:14,color:"#389bf8"}),e.jsx("b",{children:"Launch v2.4"}),e.jsx("span",{className:"push"}),e.jsx("button",{"aria-label":"View",onClick:()=>s(!d),children:d?e.jsx(L,{size:14}):e.jsx(O,{size:14})}),e.jsx("input",{style:{width:120},placeholder:"Search",value:o,onChange:i=>l(i.target.value)})]}),e.jsx("hr",{}),e.jsxs("div",{className:"folders",children:[e.jsx("div",{style:{display:"grid",gridTemplateColumns:d?"1fr":"repeat(auto-fit,minmax(85px,1fr))",alignContent:"start"},children:r.map((i,x)=>i.toLowerCase().includes(o.toLowerCase())&&e.jsxs("button",{style:{flexDirection:d?"row":"column",border:0,background:t===x?"#4395f533":"transparent"},onClick:()=>c(x),children:[e.jsx(z,{fill:"#56b6f7",stroke:"#5fbcff",size:d?22:44}),i]},i))}),e.jsxs("div",{style:{textAlign:"center",padding:16,background:"var(--wash)"},children:[e.jsx(P,{fill:"#56b6f7",color:"#56b6f7",size:55}),e.jsx("h3",{children:r[t]||"Launch v2.4"}),e.jsx("small",{children:"Running for 1 h 48 min"}),e.jsx("hr",{}),["Agents","Tool calls","Failed calls","Tokens"].map((i,x)=>e.jsxs(B,{children:[e.jsx("small",{children:i}),e.jsx("b",{className:"push",children:[t<0?15:1,15+(t+1)*4,1,279224-32e3*(t+1)][x]})]},i))]})]}),e.jsx("hr",{}),e.jsxs("small",{children:["Launch v2.4 / ",r[t]||"6 items"]})]})]})}m("g",Object.freeze(Object.defineProperty({__proto__:null,default:be},Symbol.toStringTag,{value:"Module"})));function je({children:n,...t}){return e.jsx("div",{className:"r",...t,children:n})}function ve({v:n,color:t="#46aaff"}){return e.jsx("div",{style:{height:5,borderRadius:10,background:"#8883",overflow:"hidden"},children:e.jsx("div",{style:{background:t,width:n+"%",height:"100%",transition:"width .3s"}})})}function D({children:n,color:t="#64baff"}){return e.jsx("span",{style:{fontSize:"0.86em",borderRadius:5,padding:"3px 6px",background:t+"20",color:t},children:n})}function ke({onAction:n}){const t=["#519bff","#9765ef","#ed5095","#ed9b32","#18c6b0","#929195"],[a,c]=g.useState(-1),o=s=>{c(s===a?-1:s),n?.(s)},l=["Auditor","Fuzzer","Prover","Gas review"],d=["totalSupply can differ from the sum of balances","Owner can mint without a cap","Loop reads storage on every pass","Return value of transfer not checked"];return e.jsxs("div",{className:"ex-agent-findings",style:{width:"100%",maxWidth:680},children:[e.jsx("style",{children:`.ex-agent-findings{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-agent-findings *{box-sizing:border-box;min-width:0}
.ex-agent-findings :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-agent-findings :is(button,select,summary){cursor:pointer}
.ex-agent-findings button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-agent-findings button:hover,.ex-agent-findings button[aria-pressed=true]{background:#8883}
.ex-agent-findings button:disabled{opacity:.4;cursor:default}
.ex-agent-findings .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-agent-findings .primary:hover{opacity:.84}
.ex-agent-findings .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-agent-findings .r+.r{margin-top:9px}
.ex-agent-findings .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-agent-findings .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-agent-findings .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-agent-findings .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-agent-findings .tabs button[aria-pressed=true],.ex-agent-findings .tabs button:hover{color:inherit;background:#8883}
.ex-agent-findings small,.ex-agent-findings .quiet{color:var(--dim);font-weight:430}
.ex-agent-findings small{font-size:11.5px}
.ex-agent-findings .push{margin-left:auto}
.ex-agent-findings .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-agent-findings hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-agent-findings progress{accent-color:var(--blue)}
.ex-agent-findings :is(h2,h3,p){margin:0}
.ex-agent-findings button svg{flex:none}
.ex-agent-findings option{background:var(--plate)}
@container(max-width:620px){.ex-agent-findings .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-agent-findings .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-agent-findings *{animation:none!important;transition:none!important}}
.ex-agent-findings .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-agent-findings .line+.line{border-top:1px solid var(--line)}.ex-agent-findings button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-agent-findings .strip{overflow:auto}.ex-agent-findings .dot{width:7px;height:7px;border-radius:2px;flex:none}`}),e.jsxs("div",{className:"box",children:[e.jsxs(je,{children:[e.jsx(k,{size:14,color:"#389bf8"}),e.jsx("b",{children:"Verification"}),e.jsx("small",{children:"32 of 64 checks"}),e.jsx("span",{className:"push"}),e.jsx(D,{color:"#fa8061",children:"2 critical"}),e.jsx(D,{color:"#faa527",children:"2 warnings"})]}),e.jsx("hr",{}),l.map((s,r)=>e.jsxs("button",{className:"line","aria-pressed":a===r,onClick:()=>o(r),children:[e.jsx(W,{size:15,color:t[r]}),e.jsxs("span",{children:[s,e.jsx("br",{}),e.jsx("small",{children:["Checking access control on mint","Shrinking a failing case","Checking balance conservation","Checking loop costs"][r]})]}),e.jsx("div",{className:"push",style:{width:"24%"},children:e.jsx(ve,{v:[46,50,42,70][r]})}),e.jsx("small",{children:["11/24","9/18","5/12","7/10"][r]})]},s)),e.jsx("hr",{}),e.jsx("small",{children:"LATEST FINDINGS"}),d.map((s,r)=>(a<0||[2,0,3,1][r]===a)&&e.jsxs("details",{children:[e.jsxs("summary",{style:{padding:"10px 0"},children:[e.jsx(D,{color:t[r%2+2],children:r%2?"!":"×"})," ",s]}),e.jsxs("small",{children:[l[[2,0,3,1][r]]," · Token.sol · line ",24+r*15]})]},s))]})]})}m("h",Object.freeze(Object.defineProperty({__proto__:null,default:ke},Symbol.toStringTag,{value:"Module"})))})}}));
