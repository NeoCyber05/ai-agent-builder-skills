System.register(["./runtime.js"],(function(f,je){"use strict";var h,e,B,$,w,N,I,P,O,T,D,W,F,L;return{setters:[p=>{h=p.r,e=p.j,B=p.R,$=p.F,w=p.X,N=p.G,I=p.P,P=p.a,O=p.H,T=p.b,D=p.c,W=p.d,F=p.e,L=p.f}],execute:(function(){const p=["#44adff","#b282ff","#f451a5","#ffad4f","#3bcbba","#65d593","#f77961","#8e97ff"];function G({i:t=0}){return e.jsx("span",{className:"mark",style:{color:p[t%p.length]}})}const K=[["Checkout agent","set up the plans in","Pro · Team","9:15 AM"],["Copy agent","drafted the plan copy in","Pricing copy","9:15 AM"],["Builder","created","PricingTable.tsx","9:17 AM"],["Checkout agent","added Stripe checkout to","checkout.ts","9:18 AM"],["Copy agent","left a note","","9:19 AM"],["Builder","merged both into","PR #482","9:20 AM"],["Builder","ran the tests","4 of 12 failed","9:21 AM"],["Builder","asks to retry","Stripe Elements","9:22 AM"]];function Q(){const[t,n]=h.useState(-1),[r,c]=h.useState("");return e.jsxs("div",{className:"local-agent-activity-log",children:[e.jsx("style",{children:X}),e.jsxs("div",{className:"surface",children:[e.jsxs("div",{className:"line head",children:[e.jsx("b",{children:"Activity"}),e.jsx("span",{className:"fade",children:"Ship the pricing page"}),e.jsx("small",{className:"end",children:r||"Working"})]}),e.jsx("div",{className:"rail",children:K.map(([d,o,s,a],i)=>e.jsxs(B.Fragment,{children:[i===6&&e.jsx("div",{className:"fade",style:{marginLeft:"3em"},children:"Test"}),e.jsxs("button",{type:"button",className:"line item",onClick:()=>n(t===i?-1:i),children:[e.jsx("span",{className:"point",children:"•"}),e.jsx(G,{i:[1,2,0,1,2,0,0,0][i]}),e.jsxs("span",{className:"fill",children:[e.jsx("b",{children:d})," ",e.jsx("span",{className:"fade",children:o})," ",s&&e.jsx("span",{className:"chip",children:s})," ",i===2&&"+184"," ",i===3&&"+62 −8"]}),e.jsx("small",{children:a})]}),i===4&&e.jsxs("div",{className:"panel",children:["Keep the annual toggle – ",e.jsx("span",{className:"blue",children:"@maya"})," ","asked for it last week – and put the savings right next to it."]}),t===i&&e.jsx("div",{className:"panel",children:["Monthly and annual plans","Benefit copy for two plans","184 lines added","62 additions, 8 removals","Maya · Product review","Checkout + Copy → Builder","8 passed, 4 failed","Retry using the Elements integration"][i]})]},o))}),e.jsx("div",{className:"line",children:r?e.jsxs("button",{type:"button",onClick:()=>c(""),children:[r," · Reset"]}):e.jsxs(e.Fragment,{children:[e.jsx("button",{type:"button",className:"end",onClick:()=>c("Declined"),children:"Not now"}),e.jsx("button",{type:"button",className:"cta",onClick:()=>c("Approved"),children:"Approve"})]})})]})]})}const X='.local-agent-activity-log { width:100%; max-width:618px; margin:auto; container-type:inline-size; font:500 14px/1.4 "Inter Variable",Inter,Arial,sans-serif; letter-spacing:-.022em;color:#ececef; color-scheme:dark;text-align:left; --line:#343438;--shade:#2b2b2e;--gray:#a0a0a6;--blue:#57b3ff; --green:#64d991;--orange:#ffb347;--red:#f37077; *{box-sizing:border-box; min-width:0} .surface{background:#1d1d20; border-radius:1em;padding:1em;border:1px solid #29292d;overflow-wrap:anywhere} button,input,select,textarea{font:inherit;letter-spacing:inherit;color:inherit;border:none;background:transparent;padding:0;text-align:inherit} button,select{cursor:pointer;border-radius:.45em} button:enabled:hover,button[aria-pressed=true]{background-color:#ffffff12;color:white} button:disabled{opacity:.52} button:focus-visible,input:focus-visible{outline:2px solid var(--blue)} input:not([type=checkbox]),textarea,select{background:var(--shade); padding:.45em .7em; border-radius:.5em} svg{flex-shrink:0} b,strong{font-weight:620} small{font-size:.87em;color:var(--gray)} .line{display:flex; align-items:center;gap:.6em} .fill{flex:1} .end{margin-left:auto} .fade{color:var(--gray)} .blue{color:var(--blue)} .chip,code,kbd{display:inline-flex;align-items:center;gap:.4em;padding:.2em .5em;border-radius:.4em;background:var(--shade);font-size:.88em} .cta,.cta:enabled:hover{background:#f2f2f3;color:#151518;padding:.5em .85em;font-weight:600} .panel{background:#232326;padding:.85em;border:1px solid #29292d;border-radius:.8em} .item{width:100%;padding:.45em .2em} .head{margin-bottom:.85em} .meter i{display:block;height:100%;border-radius:inherit} .cols{display:grid;grid-template-columns:repeat(var(--columns,3),minmax(0,1fr));gap:.8em} .mark{display:inline-block;flex-shrink:0;width:.68em;height:.68em;border-radius:2px;background:currentColor} @container (max-width:440px){ .surface{font-size:min(14px,4cqw);padding:.8em} .line{gap:.4em} .cols{gap:.4em} } .rail{position:relative;} .rail:before{content:"";position:absolute;left:.58em;top:1em;bottom:1em;border-left:1px solid #398cc7;pointer-events:none}.rail .point{display:grid;place-items:center;width:1.25em;height:1.25em;border-radius:50%;flex:none;background:#203d55;color:#64baff;z-index:1}.rail .pending{background:#1d1d20;border:1px dashed #838388}.rail{max-height:28em;overflow:auto}.rail .panel{margin:.5em 4em}.rail .item{padding:.8em .1em}.rail:after{content:"";position:absolute;top:0;left:1em;border-right:1px solid var(--blue);height:19em;border-radius:0 0 1em 0;width:.8em;pointer-events:none}.point{margin-right:1em} }';f("a",Object.freeze(Object.defineProperty({__proto__:null,default:Q},Symbol.toStringTag,{value:"Module"})));const j=["#44adff","#b282ff","#f451a5","#ffad4f","#3bcbba","#65d593","#f77961","#8e97ff"];function Y({i:t=0}){return e.jsx("span",{className:"mark",style:{color:j[t%j.length]}})}function J({children:t,close:n}){return e.jsxs("div",{className:"foot line",role:"status",children:[e.jsx("span",{className:"fill",children:t}),e.jsx("button",{type:"button","aria-label":"Close details",onClick:n,children:e.jsx(w,{size:"1.2em"})})]})}const x=[{name:"Claude Code",model:"2 updates",description:"",status:"",x:12,y:5,width:23,info:"Support inbox and Billing API"},{name:"Kenny",model:"2 updates",description:"",status:"",x:37,y:5,width:23,info:"Support inbox and Onboarding"},{name:"Codex",model:"2 updates",description:"",status:"",x:63,y:5,width:23,info:"Billing API and Onboarding"},{name:"Keth",model:"1 update",description:"",status:"",x:88,y:5,width:23,info:"Design system"},{name:"Support inbox",model:"Intercom",description:"Fixed the refund macro",status:"",x:12,y:48,width:24,info:"3 new replies ready for review"},{name:"Billing API",model:"GitHub",description:"Sign off on Stripe v2 migration",status:"Review",x:37,y:48,width:24,info:"Migration ready to merge"},{name:"Onboarding",model:"Linear",description:"Split ENG-212 into 3 subtasks",status:"",x:63,y:48,width:24,info:"New onboarding checklist subtasks"},{name:"Design system",model:"Figma",description:"Documented the new Button states",status:"",x:88,y:48,width:24,info:"Published hover and focus states"},{name:"Replies",model:"3 today · Active",description:"",status:"",x:12,y:94,width:23,info:"Intercom · 3 replies"},{name:"Pull requests",model:"1 open",description:"",status:"",x:37,y:94,width:23,info:"GitHub · Stripe v2 migration"},{name:"Tickets",model:"3 today · 91%",description:"",status:"",x:63,y:94,width:23,info:"Linear · ENG-212"},{name:"Docs",model:"2 today · Welcome",description:"",status:"",x:88,y:94,width:23,info:"Figma · Button documentation"}],U=[[0,4,3],[0,5,3],[1,4,1],[1,6,1],[2,5],[2,6],[3,7,2],[4,8],[5,9],[6,10],[7,11]];function Z(){const[t,n]=h.useState(-1),[r,c]=h.useState(!1);return e.jsxs("div",{className:"local-agent-board",children:[e.jsx("style",{children:ee}),e.jsxs("div",{className:"surface",children:[e.jsxs("div",{className:"diagram",children:[e.jsx("svg",{"aria-hidden":"true",className:"edges",width:"100%",height:"100%",viewBox:"0 0 100 100",preserveAspectRatio:"none",children:U.map(([d,o,s=0],a)=>{const i=x[d],l=x[o],m=(i.y+l.y)/2,u=(i.x+l.x)/2,_=Math.abs(i.y-l.y)>20?"M"+i.x+" "+i.y+" V"+m+" H"+l.x+" V"+l.y:"M"+i.x+" "+i.y+" H"+u+" V"+l.y+" H"+l.x;return e.jsx("path",{d:_,fill:"none",stroke:t===d||t===o?j[s%8]:t<0?j[s%8]+"77":"#343438",vectorEffect:"non-scaling-stroke",strokeWidth:t===d||t===o?1.5:.8,strokeLinejoin:"round"},a)})}),x.map(({name:d,model:o,description:s,status:a,x:i,y:l,width:m},u)=>e.jsxs("button",{type:"button",className:"node",style:{left:i+"%",top:l+"%",width:m+"%"},onClick:()=>{n(t===u?-1:u)},"aria-pressed":t===u,children:[e.jsxs("div",{className:"line",children:[u>7?e.jsx($,{fill:"#4cb1ff",color:"#4cb1ff",size:"1.5em"}):e.jsx(Y,{i:u}),e.jsxs("div",{children:[e.jsx("b",{children:d}),e.jsx("small",{children:o})]})]}),s&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"desc",style:{background:u===5&&!r?"#391f21":"#2b2b2d"},children:[e.jsx("small",{children:x[u-4].name}),s]}),e.jsx("div",{className:"ticks",children:Array.from({length:12},(_,g)=>e.jsx("i",{style:{background:g>9?j[u]:"#313135"}},g))}),e.jsx("small",{children:a&&!r?"Needs you · Review":u===5?"Approved":"2 updates"})]})]},u))]}),t>=0&&e.jsxs(J,{close:()=>n(-1),children:[e.jsx("b",{children:x[t].name})," ·"," ",x[t].info||x[t].description||x[t].model," ",t===5&&e.jsx("button",{type:"button",className:"chip",onClick:()=>c(!r),children:r?"Reset":"Approve"})]})]})]})}const ee=`.local-agent-board {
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
  @container (max-width: 500px) {
    .surface { font-size: 11.5px; }
    .head { flex-wrap:wrap; }
    .diagram { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:.75em; height:auto; }
    .diagram .edges { display:none; }
    .diagram .node { position:static; transform:none; width:100% !important; font-size:inherit; padding:.8em; border-top:2px solid #344a64; }
    .diagram .node .line { flex-wrap:wrap; }
    .diagram .node .line .fill { flex-basis:60%; }
    .diagram .node .desc { height:auto; }
    .diagram .node .chip { font-size:.91em; }

  }
}
`;f("b",Object.freeze(Object.defineProperty({__proto__:null,default:Z},Symbol.toStringTag,{value:"Module"})));const y=["#44adff","#b282ff","#f451a5","#ffad4f","#3bcbba","#65d593","#f77961","#8e97ff"];function te({value:t,color:n="#44adff"}){return e.jsx("div",{className:"meter",children:e.jsx("i",{style:{width:t+"%",background:n}})})}function V({i:t=0}){return e.jsx("span",{className:"mark",style:{color:y[t%y.length]}})}function ne({children:t,close:n}){return e.jsxs("div",{className:"foot line",role:"status",children:[e.jsx("span",{className:"fill",children:t}),e.jsx("button",{type:"button","aria-label":"Close details",onClick:n,children:e.jsx(w,{size:"1.2em"})})]})}const z=[["Report lead","Write the draft","53","28","30k","Waited for 3 summaries"],["Market research","Read 12 sources","9","24","119k","Sent market summary"],["Fact check","Check 18 claims","83","17","30k","Validated final report"],["Competitors","Compare pricing","21","26","81k","5 sites compared"],["Customer voice","Cluster 1,784 tickets","6","33","55k","Extracted top themes"],["Style edit","Tone","83","12","11k","Copy review"]];function ae(){const[t,n]=h.useState(-1),[r,c]=h.useState(!1);return e.jsxs("div",{className:"local-agent-branches",children:[e.jsx("style",{children:ie}),e.jsxs("div",{className:"surface",children:[e.jsxs("div",{className:"line head",children:[e.jsx(N,{size:"1em"}),e.jsx("b",{children:"Q4 market report"}),e.jsx("small",{children:"Report lead at work"}),e.jsx("span",{className:"end",children:"0:57 / 1:04"}),e.jsx("button",{type:"button","aria-label":r?"Resume":"Pause",onClick:()=>c(!r),children:r?e.jsx(I,{size:"1em"}):e.jsx(P,{size:"1em"})})]}),e.jsxs("div",{className:"timeline",children:[e.jsxs("div",{className:"line",children:[e.jsx("div",{className:"who"}),e.jsx("div",{className:"line fill",style:{justifyContent:"space-between"},children:["−45s","−30s","−15s","now"].map(d=>e.jsx("small",{children:d},d))}),e.jsx("div",{className:"duration"})]}),z.map(([d,o,s,a,i,l],m)=>e.jsxs("div",{className:"lane line",children:[e.jsxs("div",{className:"who",children:[e.jsx(V,{i:m})," ",d]}),e.jsxs("div",{className:"track",children:[m>0&&e.jsx("i",{style:{position:"absolute",height:m*100+"%",width:"3%",border:"1px solid "+y[m],borderWidth:"0 1px 1px 0",bottom:"50%",left:(m===2||m===5?78:50)+"%",borderRadius:"0 0 .6em 0"}}),e.jsx("button",{type:"button",className:"span","aria-pressed":m===t,onClick:()=>n(m),title:o+" · "+l,style:{left:s+"%",width:a+"%",color:y[m%8],backgroundColor:y[m%8]+"21",opacity:r?.55:1},children:e.jsx("span",{children:o})})]}),e.jsx("small",{className:"duration",children:i})]},d))]}),e.jsxs("div",{className:"line foot head",children:["Context",e.jsx("small",{className:"end",children:"200k window each"})]}),e.jsx("div",{className:"cols",style:{"--columns":2},children:z.map(([d,,,,o],s)=>e.jsxs("div",{className:"line",children:[e.jsx(V,{i:s}),d,e.jsx("div",{className:"fill",children:e.jsx(te,{value:parseInt(o)/2,color:y[s]})}),o]},d))}),t>=0&&e.jsxs(ne,{close:()=>n(-1),children:[e.jsx("b",{children:z[t][1]})," · ",z[t][5]]})]})]})}const ie=`.local-agent-branches {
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
`;f("c",Object.freeze(Object.defineProperty({__proto__:null,default:ae},Symbol.toStringTag,{value:"Module"})));function S({children:t,color:n="#b5b5bb"}){return e.jsx("span",{className:"chip",style:{color:n,background:n+"1a"},children:t})}function re({children:t,close:n}){return e.jsxs("div",{className:"foot line",role:"status",children:[e.jsx("span",{className:"fill",children:t}),e.jsx("button",{type:"button","aria-label":"Close details",onClick:n,children:e.jsx(w,{size:"1.2em"})})]})}const q=[["Read the brief","","0:09"],["Scaffolded the pricing page","4 files","0:30"],["Wrote the plan copy","1 file","0:47"],["Built the pricing table","3 files","1:21"],["Added Stripe checkout","5 files","2:02"],["Tests failing – 4 of 12","","2:28"],["Switched to Stripe Elements","3 files","3:06"]];function se(){const[t,n]=h.useState(-1),[r,c]=h.useState(6);return e.jsxs("div",{className:"local-agent-checkpoints",children:[e.jsx("style",{children:oe}),e.jsxs("div",{className:"surface",children:[e.jsxs("div",{className:"line wrap head",children:[e.jsx(N,{size:"1em"}),e.jsx("b",{children:"Checkpoints"}),e.jsx("span",{className:"fade",children:"Ship the pricing page"}),e.jsx("small",{className:"end",children:"7 checkpoints · 2 attempts · $0.54"})]}),e.jsx("div",{className:"rail",children:q.map(([d,o,s],a)=>e.jsxs("button",{type:"button","aria-pressed":t===a,className:"item line "+(r===6&&[4,5].includes(a)||a>r?"muted":""),onClick:()=>n(a),children:[e.jsx("span",{className:"point",style:{marginRight:"1.2em",marginLeft:a===6?"1em":0},children:a===r?"●":"•"}),a===0?e.jsx(O,{size:"1em",color:"#42cba2"}):a===1||a===5?e.jsx(N,{size:"1em"}):a===2?e.jsx(T,{size:"1em"}):a===3?e.jsx(D,{size:"1em",color:"#ef638d"}):e.jsx(S,{color:"#a594ff",children:"S"}),e.jsxs("span",{className:"fill",children:[d," ",a===5?e.jsx(S,{color:"#ff8866",children:"Failed"}):a===6?e.jsx(S,{children:"Attempt 2"}):null]}),o&&e.jsxs("small",{className:"hide",children:["▰ ",o]}),e.jsx("small",{style:{width:"3em",textAlign:"right"},children:s})]},d))}),t>=0&&e.jsx(re,{close:()=>n(-1),children:e.jsxs("button",{type:"button",className:"chip",onClick:()=>{c(t),n(-1)},children:[e.jsx(W,{size:"1em"}),"Restore ",q[t][0]]})})]})]})}const oe='.local-agent-checkpoints { width:100%; max-width:578px; margin:auto; container-type:inline-size; font:500 16px/1.4 "Inter Variable",Inter,Arial,sans-serif; letter-spacing:-.022em;color:#ececef; color-scheme:dark;text-align:left; --line:#343438;--shade:#2b2b2e;--gray:#a0a0a6;--blue:#57b3ff; --green:#64d991;--orange:#ffb347;--red:#f37077; *{box-sizing:border-box; min-width:0} .surface{background:#1d1d20; border-radius:1em;padding:1em;border:1px solid #29292d;overflow-wrap:anywhere} button,input,select,textarea{font:inherit;letter-spacing:inherit;color:inherit;border:none;background:transparent;padding:0;text-align:inherit} button,select{cursor:pointer;border-radius:.45em} button:enabled:hover,button[aria-pressed=true]{background-color:#ffffff12;color:white} button:disabled{opacity:.52} button:focus-visible,input:focus-visible{outline:2px solid var(--blue)} input:not([type=checkbox]),textarea,select{background:var(--shade); padding:.45em .7em; border-radius:.5em} svg{flex-shrink:0} b,strong{font-weight:620} small{font-size:.87em;color:var(--gray)} .line{display:flex; align-items:center;gap:.6em} .fill{flex:1} .wrap{flex-wrap:wrap} .end{margin-left:auto} .fade{color:var(--gray)} .muted{opacity:.5} .blue{color:var(--blue)} .chip,code,kbd{display:inline-flex;align-items:center;gap:.4em;padding:.2em .5em;border-radius:.4em;background:var(--shade);font-size:.88em} .cta,.cta:enabled:hover{background:#f2f2f3;color:#151518;padding:.5em .85em;font-weight:600} .item{width:100%;padding:.45em .2em} .foot{border-top:1px solid var(--line);margin-top:.8em;padding-top:.85em} .head{margin-bottom:.85em} .meter i{display:block;height:100%;border-radius:inherit} .cols{display:grid;grid-template-columns:repeat(var(--columns,3),minmax(0,1fr));gap:.8em} @container (max-width:440px){ .surface{font-size:min(16px,4cqw);padding:.8em} .hide{display:none} .line{gap:.4em} .cols{gap:.4em} } .rail{position:relative;} .rail:before{content:"";position:absolute;left:.58em;top:1em;bottom:1em;border-left:1px solid #398cc7;pointer-events:none}.rail .point{display:grid;place-items:center;width:1.25em;height:1.25em;border-radius:50%;flex:none;background:#203d55;color:#64baff;z-index:1}.rail .pending{background:#1d1d20;border:1px dashed #838388}.rail .point{font-size:.9em;background:#1d1d20}.rail .item:last-child:before{content:"";position:absolute;left:.58em;height:6em;bottom:1em;width:1em;border:solid var(--blue);border-width:1px 1px 0 0;border-radius:0 1em 0 0} }';f("d",Object.freeze(Object.defineProperty({__proto__:null,default:se},Symbol.toStringTag,{value:"Module"})));function de({children:t,...n}){return e.jsx("div",{className:"r",...n,children:t})}function A({children:t,color:n="#64baff"}){return e.jsx("span",{style:{fontSize:"0.86em",borderRadius:5,padding:"3px 6px",background:n+"20",color:n},children:t})}function le({onAction:t}){const n=["#519bff","#9765ef","#ed5095","#ed9b32","#18c6b0","#929195"],[r,c]=h.useState(-1),d=a=>{c(a===r?-1:a),t?.(a)},o=["Architect","Cost agent","Security agent","Data agent","Ops agent"],s=["Low latency on aggregations","Compressed storage saves 40%","Keep customer events inside our own VPC","Fast batch inserts","Manage data with fewer replicas"];return e.jsxs("div",{className:"ex-agent-consensus",style:{width:"100%",maxWidth:680},children:[e.jsx("style",{children:`.ex-agent-consensus{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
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
.ex-agent-consensus .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-agent-consensus .line+.line{border-top:1px solid var(--line)}.ex-agent-consensus button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-agent-consensus .strip{overflow:auto}.ex-agent-consensus .dot{width:7px;height:7px;border-radius:2px;flex:none}.ex-agent-consensus .diagram{display:grid;grid-template-columns:31% 30% 39%;align-items:center;margin-bottom:14px}.ex-agent-consensus .diagram button{height:36px;width:100%;justify-content:flex-start;margin:2px 0;padding:3px;font-size:12px}@container(max-width:420px){.ex-agent-consensus .diagram{grid-template-columns:40% 16% 44%}}`}),e.jsxs("div",{className:"box",children:[e.jsxs(de,{children:[e.jsx(F,{size:14,color:"#389bf8"}),e.jsx("b",{children:"Consensus"}),e.jsx("small",{children:"Which database for the analytics events?"}),e.jsx("span",{className:"push"}),e.jsx(A,{color:"#24bc75",children:"4/5 agree"})]}),e.jsx("hr",{}),e.jsxs("div",{className:"diagram",children:[e.jsx("div",{children:o.map((a,i)=>e.jsxs("button",{"aria-pressed":r===i,onClick:()=>d(i),children:[e.jsx(L,{color:n[i],size:14}),a]},a))}),e.jsx("svg",{width:"100%",height:"200",viewBox:"0 0 160 200",preserveAspectRatio:"none",children:o.map((a,i)=>e.jsx("path",{stroke:n[i],opacity:r<0||r===i?1:.2,strokeDasharray:i===2?"3 3":"",d:"M0 "+(20+i*40)+" C80 "+(20+i*40)+" 80 "+(i===2?100:32)+" 160 "+(i===2?100:32),fill:"none"},a))}),e.jsx("div",{children:["ClickHouse","Postgres + Timescale","BigQuery"].map((a,i)=>e.jsxs("div",{style:{padding:9,opacity:i?.62:1},children:[e.jsx("b",{children:a}),!i&&e.jsx(A,{color:"#25b980",children:"Consensus"}),e.jsx("br",{}),e.jsxs("small",{children:[[4,1,0][i]," votes ·"," ",["Column store","Self-hosted","Managed"][i]]})]},a))})]}),e.jsxs(A,{color:n[r<0?2:r],children:[o[r<0?2:r]," · ",s[r<0?2:r]]})]})]})}f("e",Object.freeze(Object.defineProperty({__proto__:null,default:le},Symbol.toStringTag,{value:"Module"})));const b=["#44adff","#b282ff","#f451a5","#ffad4f","#3bcbba","#65d593","#f77961","#8e97ff"];function ce({children:t,color:n="#b5b5bb"}){return e.jsx("span",{className:"chip",style:{color:n,background:n+"1a"},children:t})}function me({value:t,color:n="#44adff"}){return e.jsx("div",{className:"meter",children:e.jsx("i",{style:{width:t+"%",background:n}})})}function pe({i:t=0}){return e.jsx("span",{className:"mark",style:{color:b[t%b.length]}})}function ue({children:t,close:n}){return e.jsxs("div",{className:"foot line",role:"status",children:[e.jsx("span",{className:"fill",children:t}),e.jsx("button",{type:"button","aria-label":"Close details",onClick:n,children:e.jsx(w,{size:"1.2em"})})]})}const v=[{name:"Lead",model:"Claude Opus",description:"Watching the patch",status:"Working",x:50,y:14,width:30,info:"Assigned the crash to Researcher"},{name:"Researcher",model:"Claude Sonnet",description:"Found the cause",status:"Done",x:17,y:44,width:29,info:"Confirmed empty cart triggers the crash"},{name:"Coder",model:"Claude Sonnet",description:"Writing 2 tests",status:"Working",x:50,y:44,width:29,info:"Received the empty cart fix from Lead"},{name:"Reviewer",model:"Claude Opus",description:"Waiting for work",status:"Idle",x:83,y:44,width:29,info:"Waiting for a patch from Coder"},{name:"Web search",model:"",description:"Found 3 matches",status:"Done",x:19,y:71,width:28,info:"Three related issues in the tracker"},{name:"Linter",model:"",description:"Linting 3 files",status:"",x:52,y:71,width:28,info:"No errors in checkout.ts"},{name:"Docs writer",model:"",description:"Idle",status:"",x:84,y:71,width:27,info:"Watching for approval from Reviewer"},{name:"Test runner",model:"",description:"Waiting for build",status:"",x:52,y:91,width:28,info:"Run checkout test suite"}],he=[[0,1],[0,2],[0,3],[1,4,1],[2,5],[2,7],[3,6,5]];function ge(){const[t,n]=h.useState(-1);return e.jsxs("div",{className:"local-agent-crew",children:[e.jsx("style",{children:fe}),e.jsxs("div",{className:"surface",children:[e.jsxs("div",{className:"line head",children:[e.jsx("b",{children:"Fix the checkout crash"}),e.jsx("small",{className:"end",children:"3 working　 8 agents"})]}),e.jsxs("div",{className:"diagram",children:[e.jsx("svg",{"aria-hidden":"true",className:"edges",width:"100%",height:"100%",viewBox:"0 0 100 100",preserveAspectRatio:"none",children:he.map(([r,c,d=0],o)=>{const s=v[r],a=v[c],i=(s.y+a.y)/2,l=(s.x+a.x)/2,m=Math.abs(s.y-a.y)>20?"M"+s.x+" "+s.y+" V"+i+" H"+a.x+" V"+a.y:"M"+s.x+" "+s.y+" H"+l+" V"+a.y+" H"+a.x;return e.jsx("path",{d:m,fill:"none",stroke:t===r||t===c?b[d%8]:t<0?b[d%8]+"77":"#343438",vectorEffect:"non-scaling-stroke",strokeWidth:t===r||t===c?1.5:.8,strokeLinejoin:"round"},o)})}),v.map(({name:r,model:c,description:d,status:o,x:s,y:a,width:i},l)=>e.jsxs("button",{type:"button",className:"node",style:{left:s+"%",top:a+"%",width:i+"%"},onClick:()=>{n(t===l?-1:l)},"aria-pressed":t===l,children:[e.jsxs("div",{className:"line",children:[e.jsx(pe,{i:l}),e.jsxs("div",{className:"fill",children:[e.jsx("b",{children:r}),e.jsx("small",{children:c})]}),o&&e.jsx(ce,{color:o==="Working"?b[0]:o==="Done"?b[5]:"#aaaabb",children:o})]}),e.jsx("div",{className:"desc",children:d}),e.jsxs("div",{className:"line",children:[e.jsx("div",{className:"fill",children:e.jsx(me,{value:[29,52,56,3,41,41,5,0][l],color:b[l]})}),e.jsx("small",{children:["58k / 200k","104k / 200k","112k / 200k","6k / 200k","26k / 64k","13k / 32k","6k / 128k","0 / 32k"][l]})]}),l<4&&e.jsx("small",{className:"foot",children:["↳ Researcher · Root cause","↳ Web search · 3 matches","↳ Lead · Guard empty carts","↳ Awaiting patch"][l]})]},l))]}),t>=0&&e.jsxs(ue,{close:()=>n(-1),children:[e.jsx("b",{children:v[t].name})," ·"," ",v[t].info||v[t].description||v[t].model," "]})]})]})}const fe=`.local-agent-crew {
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
    height: 41em;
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
  @container (max-width: 500px) {
    .surface { font-size: 11.5px; }
    .head { flex-wrap:wrap; }
    .diagram { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:.75em; height:auto; }
    .diagram .edges { display:none; }
    .diagram .node { position:static; transform:none; width:100% !important; font-size:inherit; padding:.8em; border-top:2px solid #344a64; }
    .diagram .node .line { flex-wrap:wrap; }
    .diagram .node .line .fill { flex-basis:60%; }
    .diagram .node .desc { height:auto; }
    .diagram .node .chip { font-size:.91em; }
    .diagram .node:first-of-type { grid-column:1/-1; border-top-color:var(--blue); }
  }
}
`;f("f",Object.freeze(Object.defineProperty({__proto__:null,default:ge},Symbol.toStringTag,{value:"Module"})));const C=t=>typeof t=="number"?`${t}px`:t,E=()=>e.jsx("style",{href:"ui-shimmer-loader",precedence:"default",children:ve});function xe({width:t,height:n,radius:r,circle:c,className:d,style:o}){const s=C(t);return e.jsxs(e.Fragment,{children:[e.jsx(E,{}),e.jsx("span",{className:["ui-shm",d].filter(Boolean).join(" "),"aria-hidden":"true",style:{flexShrink:c||typeof t=="number"?0:void 0,width:s,height:c?s??C(n):C(n),borderRadius:c?"50%":C(r),...o}})]})}function be({children:t,duration:n=2,className:r}){return e.jsxs(e.Fragment,{children:[e.jsx(E,{}),e.jsx("span",{className:["ui-shm-text",r].filter(Boolean).join(" "),style:{"--ui-shm-text-dur":`${n}s`},children:t})]})}const ve=`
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
`;f("s",Object.freeze(Object.defineProperty({__proto__:null,ShimmerText:be,Skeleton:xe},Symbol.toStringTag,{value:"Module"})));const H=typeof Intl<"u"&&"Segmenter"in Intl?new Intl.Segmenter(void 0,{granularity:"grapheme"}):null,ye=t=>H?Array.from(H.segment(t),n=>n.segment):Array.from(t);function ke({text:t,by:n="word",stagger:r=40,delay:c=0,duration:d=700,as:o="p",once:s=!0,className:a}){const i=h.useRef(null),[l,m]=h.useState(!1);h.useEffect(()=>{const g=i.current;if(!g||typeof IntersectionObserver>"u")return m(!0);const k=new IntersectionObserver(R=>{for(const M of R)M.isIntersecting?(m(!0),s&&k.disconnect()):s||m(!1)},{threshold:0});return k.observe(g),()=>k.disconnect()},[s]);let u=0;const _=t.split(/(\s+)/).map((g,k)=>g===""?null:/^\s+$/.test(g)?g:n==="word"?e.jsx("span",{className:"ui-trv__p",style:{"--ui-trv-i":u++},children:g},k):e.jsx("span",{className:"ui-trv__w",children:ye(g).map((R,M)=>e.jsx("span",{className:"ui-trv__p",style:{"--ui-trv-i":u++},children:R},M))},k));return e.jsxs(o,{ref:i,className:["ui-trv",a].filter(Boolean).join(" "),"data-shown":l?"":void 0,style:{"--ui-trv-stagger":`${r}ms`,"--ui-trv-delay":`${c}ms`,"--ui-trv-duration":`${d}ms`},children:[e.jsx("style",{href:"ui-text-reveal",precedence:"default",children:we}),e.jsx("span",{className:"ui-trv__sr",children:t}),e.jsx("span",{"aria-hidden":"true",children:_})]})}const we=`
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
`;f("t",Object.freeze(Object.defineProperty({__proto__:null,TextReveal:ke},Symbol.toStringTag,{value:"Module"})))})}}));
