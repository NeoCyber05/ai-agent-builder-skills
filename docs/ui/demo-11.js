System.register(["./runtime.js"],(function(u,Ce){"use strict";var m,e,k,N,M,V,S,_,z,L,P,E,$,F,q,H,I,O,T;return{setters:[x=>{m=x.r,e=x.j,k=x.G,N=x.q,M=x.N,V=x.s,S=x.B,_=x.t,z=x.X,L=x.u,P=x.o,E=x.v,$=x.d,F=x.T,q=x.M,H=x.W,I=x.m,O=x.R,T=x.h}],execute:(function(){function x({children:t,...a}){return e.jsx("div",{className:"r",...a,children:t})}function U({names:t,value:a,set:r}){return e.jsx("div",{className:"tabs",children:t.split("|").map((o,p)=>e.jsx("button",{"aria-pressed":p===a,onClick:()=>r(p),children:o},o))})}function Q({children:t,color:a="#64baff"}){return e.jsx("span",{style:{fontSize:"0.86em",borderRadius:5,padding:"3px 6px",background:a+"20",color:a},children:t})}function X({onAction:t}){const a=["#519bff","#9765ef","#ed5095","#ed9b32","#18c6b0","#929195"],[r,o]=m.useState(-1),p=g=>{o(g===r?-1:g),t?.(g)},[c,n]=m.useState(0),[i,l]=m.useState(""),d=["Orchestrator","Planner","Researcher","Coder","Docs","Test runner","Search","Read","Patch","Repro","Refactor","Run tests","Review"],h=["You","Lead","Researcher","Coder","GitHub","Vercel"];return e.jsxs("div",{className:"ex-agent-flame-graph",style:{width:"100%",maxWidth:820},children:[e.jsx("style",{children:`.ex-agent-flame-graph{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-agent-flame-graph *{box-sizing:border-box;min-width:0}
.ex-agent-flame-graph :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-agent-flame-graph :is(button,select,summary){cursor:pointer}
.ex-agent-flame-graph button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-agent-flame-graph button:hover,.ex-agent-flame-graph button[aria-pressed=true]{background:#8883}
.ex-agent-flame-graph button:disabled{opacity:.4;cursor:default}
.ex-agent-flame-graph .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-agent-flame-graph .primary:hover{opacity:.84}
.ex-agent-flame-graph .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-agent-flame-graph .r+.r{margin-top:9px}
.ex-agent-flame-graph .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-agent-flame-graph .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-agent-flame-graph .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-agent-flame-graph .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-agent-flame-graph .tabs button[aria-pressed=true],.ex-agent-flame-graph .tabs button:hover{color:inherit;background:#8883}
.ex-agent-flame-graph small,.ex-agent-flame-graph .quiet{color:var(--dim);font-weight:430}
.ex-agent-flame-graph small{font-size:11.5px}
.ex-agent-flame-graph .push{margin-left:auto}
.ex-agent-flame-graph .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-agent-flame-graph hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-agent-flame-graph progress{accent-color:var(--blue)}
.ex-agent-flame-graph :is(h2,h3,p){margin:0}
.ex-agent-flame-graph button svg{flex:none}
.ex-agent-flame-graph option{background:var(--plate)}
@container(max-width:620px){.ex-agent-flame-graph .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-agent-flame-graph .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-agent-flame-graph *{animation:none!important;transition:none!important}}
.ex-agent-flame-graph .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-agent-flame-graph .line+.line{border-top:1px solid var(--line)}.ex-agent-flame-graph button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-agent-flame-graph .strip{overflow:auto}.ex-agent-flame-graph .dot{width:7px;height:7px;border-radius:2px;flex:none}.ex-agent-flame-graph .timeline{min-width:650px;position:relative;min-height:260px;background:repeating-linear-gradient(to right,#8882 0 1px,transparent 1px 20%)}.ex-agent-flame-graph .span{height:30px;display:flex;align-items:center}.ex-agent-flame-graph .timeline button:hover{z-index:1;position:relative;background:var(--plate)!important;min-width:max-content}`}),e.jsxs("div",{className:"box",children:[e.jsxs(x,{children:[e.jsx(k,{size:14,color:"#389bf8"}),e.jsx("b",{children:"Ship v2.4"}),e.jsx("span",{className:"push"}),e.jsx(U,{names:"Time|Tokens|Cost",value:c,set:n})]}),e.jsx("hr",{}),e.jsxs(x,{children:[e.jsx("small",{children:r<0?"Run · select a span":d[r]+" · "+(5+r)+"s"}),e.jsx("input",{type:"search",className:"push",placeholder:"Filter calls",onChange:g=>l(g.target.value)})]}),e.jsx("div",{className:"strip",children:e.jsxs("div",{className:"timeline",children:[e.jsx(x,{style:{justifyContent:"space-between",padding:"10px 0"},children:["0s","15s","30s","45s","1m","1m 15s"].map(g=>e.jsx("small",{children:g},g))}),d.map((g,s)=>{const A=[0,1,20,46,31,67,3,20,48,74,80,87,91][s],y=[100,18,25,54,13,32,12,10,16,24,16,12,6][s],G=a[s===8?2:s%5];return g.toLowerCase().includes(i.toLowerCase())?e.jsx("div",{className:"span",style:{position:"absolute",left:A+"%",width:y+"%",top:40+[0,1,1,1,2,2,2,2,2,3,4,5,6][s]*28},children:e.jsx("div",{style:{position:"relative",flex:1},children:e.jsxs("button",{title:g,onClick:()=>p(s),style:{marginLeft:0,width:"100%",height:23,padding:2,fontSize:11,overflow:"visible",whiteSpace:"nowrap",background:G+(r===s?"88":"25"),borderBottom:"2px solid "+G},children:[g," ",c===2?"$"+(y*.01).toFixed(2):c?y+"k":y+"s"]})})},g):null})]})}),r>=0&&e.jsxs(Q,{children:[d[r]," · ",h[r%6]," · ",r===8?"Failed":"Complete"]})]})]})}u("a",Object.freeze(Object.defineProperty({__proto__:null,default:X},Symbol.toStringTag,{value:"Module"})));function B({children:t,...a}){return e.jsx("div",{className:"r",...a,children:t})}function Y({children:t,color:a="#64baff"}){return e.jsx("span",{style:{fontSize:"0.86em",borderRadius:5,padding:"3px 6px",background:a+"20",color:a},children:t})}function J({onAction:t}){const a=["#519bff","#9765ef","#ed5095","#ed9b32","#18c6b0","#929195"],[r,o]=m.useState(-1),p=n=>{o(n===r?-1:n),t?.(n)},c=["Launch lead","Support lead","Release manager","Market analyst"];return e.jsxs("div",{className:"ex-agent-fleet",style:{width:"100%",maxWidth:680},children:[e.jsx("style",{children:`.ex-agent-fleet{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-agent-fleet *{box-sizing:border-box;min-width:0}
.ex-agent-fleet :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-agent-fleet :is(button,select,summary){cursor:pointer}
.ex-agent-fleet button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-agent-fleet button:hover,.ex-agent-fleet button[aria-pressed=true]{background:#8883}
.ex-agent-fleet button:disabled{opacity:.4;cursor:default}
.ex-agent-fleet .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-agent-fleet .primary:hover{opacity:.84}
.ex-agent-fleet .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-agent-fleet .r+.r{margin-top:9px}
.ex-agent-fleet .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-agent-fleet .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-agent-fleet .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-agent-fleet .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-agent-fleet .tabs button[aria-pressed=true],.ex-agent-fleet .tabs button:hover{color:inherit;background:#8883}
.ex-agent-fleet small,.ex-agent-fleet .quiet{color:var(--dim);font-weight:430}
.ex-agent-fleet small{font-size:11.5px}
.ex-agent-fleet .push{margin-left:auto}
.ex-agent-fleet .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-agent-fleet hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-agent-fleet progress{accent-color:var(--blue)}
.ex-agent-fleet :is(h2,h3,p){margin:0}
.ex-agent-fleet button svg{flex:none}
.ex-agent-fleet option{background:var(--plate)}
@container(max-width:620px){.ex-agent-fleet .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-agent-fleet .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-agent-fleet *{animation:none!important;transition:none!important}}
.ex-agent-fleet .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-agent-fleet .line+.line{border-top:1px solid var(--line)}.ex-agent-fleet button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-agent-fleet .strip{overflow:auto}.ex-agent-fleet .dot{width:7px;height:7px;border-radius:2px;flex:none}.ex-agent-fleet .fleet{display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:14px}@container(max-width:535px){.ex-agent-fleet .fleet{display:block}}`}),e.jsxs("div",{className:"box",children:[e.jsxs(B,{children:[e.jsx(k,{size:14,color:"#389bf8"}),e.jsx("b",{children:"Fleet"}),e.jsx("span",{className:"push"}),e.jsx("small",{children:"4 agents / 14 sub-agents · 7 running"}),e.jsx("b",{children:"$4.86"})]}),e.jsx("hr",{}),e.jsxs("div",{className:"fleet",children:[e.jsx("div",{children:c.map((n,i)=>e.jsx("button",{className:"line","aria-pressed":r===i,onClick:()=>p(i),children:e.jsxs("div",{style:{flex:1},children:[e.jsxs(B,{children:[e.jsx(N,{color:a[i],size:15}),n,e.jsx("span",{className:"push"}),e.jsx(Y,{color:i===3?"#29ba79":a[0],children:i===3?"Done":"Running"})]}),e.jsx("p",{style:{margin:"8px 0"},children:["Launch the new pricing page by Friday","Answer 48 open tickets in the queue","Ship version 2.4 to the App Store","Write the weekly competitor report"][i]}),e.jsxs("small",{children:[["1 needs you","2/4 running","1 failed","All 3 done"][i]," ","· $",[2.16,1.21,.62,.87][i]]})]})},n))}),e.jsx("div",{children:r<0?e.jsx("small",{children:"─"}):e.jsxs("div",{className:"box",children:[e.jsx("b",{children:c[r]}),e.jsx("hr",{}),[["Design","Copy","QA"],["Triage","Billing","Product","Help"],["Build","Sign","Review","Deploy"],["Search","Compare","Write"]][r].map((n,i)=>e.jsxs("div",{className:"line",children:[e.jsx(M,{size:15}),n,e.jsx("small",{className:"push",children:r===3||i===0?"Complete":"In progress"})]},n))]})})]})]})]})}u("b",Object.freeze(Object.defineProperty({__proto__:null,default:J},Symbol.toStringTag,{value:"Module"})));const j=["#44adff","#b282ff","#f451a5","#ffad4f","#3bcbba","#65d593","#f77961","#8e97ff"];function K({i:t=0}){return e.jsx("span",{className:"mark",style:{color:j[t%j.length]}})}function Z({children:t,close:a}){return e.jsxs("div",{className:"foot line",role:"status",children:[e.jsx("span",{className:"fill",children:t}),e.jsx("button",{type:"button","aria-label":"Close details",onClick:a,children:e.jsx(z,{size:"1.2em"})})]})}const b=[{name:"You",model:"",description:"",status:"",x:33,y:10,width:13,info:"Sent the release brief"},{name:"Notion",model:"",description:"",status:"",x:59,y:10,width:14,info:"Read project brief"},{name:"Slack",model:"",description:"",status:"",x:11,y:31,width:15,info:"Posted summary"},{name:"Writer",model:"Sonnet 5.5",description:"",status:"",x:36,y:31,width:17,info:"Drafting release notes"},{name:"Researcher",model:"Sonnet 5.5",description:"",status:"",x:62,y:31,width:19,info:"Read 6 sources"},{name:"Web search",model:"",description:"",status:"",x:87,y:31,width:19,info:"4 queries"},{name:"Orchestrator",model:"Opus 5.5",description:"",status:"",x:50,y:49,width:19,info:"5 agents online"},{name:"Stripe",model:"",description:"",status:"",x:17,y:63,width:14,info:"Retrieved plan limits"},{name:"Coder",model:"GPT-5",description:"",status:"",x:36,y:63,width:16,info:"Updated checkout"},{name:"Analyst",model:"Gemini",description:"",status:"",x:62,y:63,width:16,info:"Verifying revenue"},{name:"HubSpot",model:"",description:"",status:"",x:86,y:63,width:16,info:"Synced 42 contacts"},{name:"GitHub",model:"",description:"",status:"",x:36,y:85,width:16,info:"Opened PR 482"},{name:"Database",model:"",description:"",status:"",x:63,y:85,width:18,info:"Read 234 rows"}],ee=[[0,6],[1,3],[2,3],[3,6,5],[4,6,5],[4,5],[7,8],[8,11],[6,8],[6,9],[9,10,6],[9,12]];function te(){const[t,a]=m.useState(-1);return e.jsxs("div",{className:"local-agent-graph",children:[e.jsx("style",{children:ae}),e.jsxs("div",{className:"surface",children:[e.jsxs("div",{className:"line head",children:[e.jsx("b",{children:"✧ Agent graph"}),e.jsx("small",{className:"end",children:"5 agents　7 tools　36 calls/min　$0.32"})]}),e.jsxs("div",{className:"diagram",children:[e.jsx("svg",{"aria-hidden":"true",className:"edges",width:"100%",height:"100%",viewBox:"0 0 100 100",preserveAspectRatio:"none",children:ee.map(([r,o,p=0],c)=>{const n=b[r],i=b[o],l=(n.y+i.y)/2,d=(n.x+i.x)/2,h=Math.abs(n.y-i.y)>20?"M"+n.x+" "+n.y+" V"+l+" H"+i.x+" V"+i.y:"M"+n.x+" "+n.y+" H"+d+" V"+i.y+" H"+i.x;return e.jsx("path",{d:h,fill:"none",stroke:t===r||t===o?j[p%8]:t<0?j[p%8]+"77":"#343438",vectorEffect:"non-scaling-stroke",strokeWidth:t===r||t===o?1.5:.8,strokeLinejoin:"round"},c)})}),b.map(({name:r,model:o,description:p,status:c,x:n,y:i,width:l},d)=>e.jsxs("button",{type:"button",className:"node",style:{left:n+"%",top:i+"%",width:l+"%"},onClick:()=>{a(t===d?-1:d)},"aria-pressed":t===d,children:[e.jsx("span",{className:"symbol",style:{color:j[d%8]},children:d===6?e.jsx(V,{size:"1.7em"}):o?e.jsx(S,{size:"1.4em"}):e.jsx(_,{size:"1.3em"})}),e.jsx("b",{children:r}),e.jsx("small",{children:o})]},d))]}),e.jsx("div",{className:"line",style:{justifyContent:"center"},children:["Call","Answer","Needs you","Failed"].map((r,o)=>e.jsxs("small",{children:[e.jsx(K,{i:[0,5,3,6][o]})," ",r]},r))}),t>=0&&e.jsxs(Z,{close:()=>a(-1),children:[e.jsx("b",{children:b[t].name})," ·"," ",b[t].info||b[t].description||b[t].model," "]})]})]})}const ae=`.local-agent-graph {
  width: 100%;
  max-width: 530px;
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
    background: transparent;
    border: 0;
    box-shadow: none;
    text-align: center;
    padding: 0;
  }
  .symbol {
    display: grid;
    place-items: center;
    margin: auto auto 0.4em;
    width: 3.3em;
    height: 3.3em;
    background: #29292c;
    border-radius: 0.8em;
    box-shadow: 0 3px 7px #0005;
  }
  .edges path {
    opacity: 0.6;
  }
}
`;u("c",Object.freeze(Object.defineProperty({__proto__:null,default:te},Symbol.toStringTag,{value:"Module"})));const v=["#44adff","#b282ff","#f451a5","#ffad4f","#3bcbba","#65d593","#f77961","#8e97ff"];function ne({children:t,color:a="#b5b5bb"}){return e.jsx("span",{className:"chip",style:{color:a,background:a+"1a"},children:t})}function re({i:t=0}){return e.jsx("span",{className:"mark",style:{color:v[t%v.length]}})}function ie({children:t,close:a}){return e.jsxs("div",{className:"foot line",role:"status",children:[e.jsx("span",{className:"fill",children:t}),e.jsx("button",{type:"button","aria-label":"Close details",onClick:a,children:e.jsx(z,{size:"1.2em"})})]})}const w=[{name:"Researcher",model:"Opus 5.5 · $1.33",description:"Find the sources, pull the facts and decide the angle.",status:"",x:16,y:19,width:32,info:"12 sources and 4 references"},{name:"Writer",model:"GPT-5 · $0.62",description:"Turn the brief into a first draft in the team’s voice.",status:"",x:50,y:19,width:32,info:"Drafted 1,092 words"},{name:"Reviewer",model:"Gemini Pro",description:"Checks every claim against its source before it ships.",status:"Working",x:84,y:19,width:32,info:"Checking claims against 12 sources"},{name:"Researcher → Writer",model:"4 handoffs",description:`Reply to churned team
High priority · 12 sources
Support macro for refunds
50 examples · refund policy`,status:"",x:33,y:72,width:31,info:"Sources attached to each brief"},{name:"Writer → Reviewer",model:"4 handoffs",description:`Reply to churned team
Draft v1 · 1,092 words
Support macro for refunds
Macro draft · warm tone`,status:"",x:67,y:72,width:31,info:"Reviewer received the first draft"}],se=[[0,3],[1,3],[1,4],[2,4]];function oe(){const[t,a]=m.useState(-1),[r,o]=m.useState(!1);return e.jsxs("div",{className:"local-agent-handoff",children:[e.jsx("style",{children:le}),e.jsxs("div",{className:"surface",children:[e.jsxs("div",{className:"diagram",children:[e.jsx("svg",{"aria-hidden":"true",className:"edges",width:"100%",height:"100%",viewBox:"0 0 100 100",preserveAspectRatio:"none",children:se.map(([p,c,n=0],i)=>{const l=w[p],d=w[c],h=(l.y+d.y)/2,g=(l.x+d.x)/2,s=Math.abs(l.y-d.y)>20?"M"+l.x+" "+l.y+" V"+h+" H"+d.x+" V"+d.y:"M"+l.x+" "+l.y+" H"+g+" V"+d.y+" H"+d.x;return e.jsx("path",{d:s,fill:"none",stroke:t===p||t===c?v[n%8]:t<0?v[n%8]+"77":"#343438",vectorEffect:"non-scaling-stroke",strokeWidth:t===p||t===c?1.5:.8,strokeLinejoin:"round"},i)})}),w.map(({name:p,model:c,description:n,status:i,x:l,y:d,width:h},g)=>e.jsxs("button",{type:"button",className:"node",style:{left:l+"%",top:d+"%",width:h+"%"},onClick:()=>{a(t===g?-1:g)},"aria-pressed":t===g,children:[e.jsxs("div",{className:"line",children:[e.jsx(re,{i:g}),e.jsxs("div",{className:"fill",children:[e.jsx("b",{children:p}),c&&e.jsx("small",{children:c})]}),i&&e.jsx(ne,{color:/Working|Running|Calling|Sorting|Active/.test(i)?v[0]:/Done|Pass/.test(i)?v[5]:/Needs|Review|Blocking|Waiting/.test(i)?v[3]:"#acacb2",children:i})]}),n&&e.jsx("div",{className:"desc",children:n})]},g))]}),t>=0&&e.jsxs(ie,{close:()=>a(-1),children:[e.jsx("b",{children:w[t].name})," ·"," ",w[t].info||w[t].description||w[t].model," ",t===3&&e.jsx("button",{type:"button",className:"chip",onClick:()=>o(!0),children:r?"Sent":"Pass to reviewer"})]})]})]})}const le=`.local-agent-handoff {
  width: 100%;
  max-width: 738px;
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
    line-height: 1.9;
  }
  .node {
    background: #1b1b1e;
  }
  .node:nth-of-type(n + 4) .desc {
    padding: 0.7em;
    background: #242427;
  }
  .edges path {
    stroke: var(--blue);
  }
}
`;u("d",Object.freeze(Object.defineProperty({__proto__:null,default:oe},Symbol.toStringTag,{value:"Module"})));const de=[{id:1,title:"Migrate users table",text:"Split accounts and profiles. Staging checks passed.",model:"Opus 5.5",time:"6m 14s",messages:9,tools:14,status:"waiting",steps:["Mapped schema and relations","Prepared migration","Dry run passed on staging","Confirm production change"]},{id:2,title:"Clean up CRM contacts",text:"Review possible duplicates before merging records.",model:"Sonnet 4.6",time:"2m",messages:2,tools:6,status:"failed",steps:["Imported contacts","Merge requires confirmation"]},{id:3,title:"Review PR #482",text:"Checking billing webhooks and running the test suite.",model:"Opus 5.5",time:"3m 42s",messages:12,tools:21,status:"running",steps:["Fetched pull request","Running unit tests"]},{id:4,title:"Release notes v2.4",text:"Grouping merged changes by feature and owner.",model:"Sonnet 4.6",time:"1m 8s",messages:4,tools:5,status:"running",steps:["Loaded release history","Grouping changes"]},{id:5,title:"Weekly metrics digest",text:"Combined metrics from three dashboards into one summary.",model:"Haiku 4.5",time:"18s",messages:1,tools:8,status:"done",steps:["Read dashboards","Generated summary"]}],ce=["Needs you","Running","Done"],pe=t=>["waiting","failed"].includes(t)?0:t==="running"?1:2,ge={waiting:F,failed:F,running:N,done:$,rejected:E},xe={waiting:"#f1b353",failed:"#e06452",running:"#60afff",done:"#55bf8d",rejected:"#aaa"};function me({initialTasks:t=de,onAction:a}){const[r,o]=m.useState(t),[p,c]=m.useState(!0),[n,i]=m.useState(r[0]?.id);function l(d,h){o(g=>g.map(s=>s.id===d.id?{...s,status:h}:s)),i(null),a?.(d.id,h)}return e.jsxs("div",{className:"inbox-example",children:[e.jsx("style",{children:`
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
 `}),e.jsxs("div",{className:"ix-row",style:{justifyContent:"space-between",marginBottom:16},children:[e.jsxs("div",{children:[e.jsx("span",{className:"ix-crumb",style:{color:"var(--quiet)"},children:"Agents　/"}),"Agent Inbox"]}),e.jsxs("div",{className:"ix-row ix-toggle",children:[e.jsxs("button",{"aria-pressed":p,onClick:()=>c(!0),children:[e.jsx(L,{size:13}),"Board"]}),e.jsxs("button",{"aria-pressed":!p,onClick:()=>c(!1),children:[e.jsx(P,{size:13}),"List"]})]})]}),e.jsx("div",{className:"ix-cols "+(p?"ix-board":""),children:ce.map((d,h)=>{const g=r.filter(s=>pe(s.status)===h);return e.jsxs("div",{className:"ix-lane",children:[e.jsxs("div",{className:"ix-row ix-label",children:[e.jsx(N,{size:11,fill:"#4ea5d7",color:"#4ea5d7"}),d,e.jsx("span",{className:"ix-count",children:g.length})]}),g.map(s=>{const A=ge[s.status];return e.jsxs("div",{className:"ix-item",children:[e.jsxs("button",{type:"button",className:"ix-summary","aria-expanded":n===s.id,onClick:()=>i(n===s.id?null:s.id),children:[e.jsxs("span",{className:"ix-row",children:[e.jsx(S,{size:15,color:"#bc90f7"}),s.title]}),e.jsx("span",{className:"ix-desc",children:s.text}),e.jsxs("span",{className:"ix-row ix-meta",children:[e.jsx(A,{size:12,color:xe[s.status]}),s.status==="running"?s.time:s.status,e.jsx("span",{style:{flex:1}}),e.jsx(q,{size:12}),s.messages,e.jsx(H,{size:12}),s.tools]})]}),n===s.id&&e.jsxs("div",{className:"ix-history",children:[s.model,e.jsx("ol",{children:s.steps.map(y=>e.jsx("li",{children:y},y))}),e.jsxs("div",{className:"ix-row",style:{justifyContent:"flex-end"},children:[s.status==="waiting"&&e.jsxs(e.Fragment,{children:[e.jsx("button",{onClick:()=>l(s,"rejected"),children:"Reject"}),e.jsx("button",{className:"ix-primary",onClick:()=>l(s,"running"),children:"Approve"})]}),s.status==="failed"&&e.jsxs("button",{className:"ix-primary",onClick:()=>l(s,"running"),children:[e.jsx(I,{size:12}),"Retry"]}),s.status==="running"&&e.jsx("button",{onClick:()=>l(s,"done"),children:"Mark done"})]})]})]},s.id)})]},d)})})]})}u("e",Object.freeze(Object.defineProperty({__proto__:null,default:me},Symbol.toStringTag,{value:"Module"})));const W=["#44adff","#b282ff","#f451a5","#ffad4f","#3bcbba","#65d593","#f77961","#8e97ff"];function he({children:t,color:a="#b5b5bb"}){return e.jsx("span",{className:"chip",style:{color:a,background:a+"1a"},children:t})}function ue({i:t=0}){return e.jsx("span",{className:"mark",style:{color:W[t%W.length]}})}const R=[["fix/tool-backoff","Researcher loops on a rate-limited tool","github.search_code returns 429 and the Researcher retries without backing off – 2,400 calls in ten minutes.","Urgent"],["fix/checkout","Empty carts block checkout","The checkout agent reproduced an empty cart failure and prepared two regression tests.","High"],["docs/launch","Document the new plans","The Writer needs the latest limits for Pro and Team before publishing.","Normal"]];function fe(){const[t,a]=m.useState(0),[r,o]=m.useState(!1);O.useEffect(()=>{if(r)return;const l=setInterval(()=>a(d=>(d+1)%R.length),9e3);return()=>clearInterval(l)},[r]);const[p,c,n,i]=R[t];return e.jsxs("div",{className:"local-agent-issue-stack",children:[e.jsx("style",{children:be}),e.jsxs("div",{className:"surface",children:[e.jsxs("div",{className:"line head fade",children:[e.jsx(he,{color:"#b36bed",children:"◔"}),e.jsx(T,{size:"1em"}),p,e.jsx("span",{className:"end",children:"Just now"}),e.jsx("button",{type:"button",onClick:()=>o(!r),"aria-label":"Pause or resume",children:r?"▷":"Ⅱ"})]}),e.jsx("b",{children:c}),e.jsx("p",{className:"fade",children:n}),e.jsxs("div",{className:"line",children:[e.jsx(ue,{i:[6,3,0][t]}),i,e.jsx("button",{type:"button",className:"end fade",onClick:()=>a((t+1)%R.length),children:"Watchdog is on it　↠"})]})]})]})}const be=`.local-agent-issue-stack {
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
`;u("f",Object.freeze(Object.defineProperty({__proto__:null,default:fe},Symbol.toStringTag,{value:"Module"})));const C=["#44adff","#b282ff","#f451a5","#ffad4f","#3bcbba","#65d593","#f77961","#8e97ff"];function ve({i:t=0}){return e.jsx("span",{className:"mark",style:{color:C[t%C.length]}})}function we({children:t,close:a}){return e.jsxs("div",{className:"foot line",role:"status",children:[e.jsx("span",{className:"fill",children:t}),e.jsx("button",{type:"button","aria-label":"Close details",onClick:a,children:e.jsx(z,{size:"1.2em"})})]})}const D=[["Researcher","Customer interviews","46","54","","Opus 5.5 · collecting quotes"],["Writer","Draft pricing page","25","64","","Sonnet 5.5 · idle"],["Reviewer","Review","89","11","","GPT-5 · reviewing copy"],["Ops","Rotate API keys · Needs you","34","66","","Gemini Flash · waiting for approval"]];function ye(){const[t,a]=m.useState(-1);return e.jsxs("div",{className:"local-agent-lanes",children:[e.jsx("style",{children:je}),e.jsxs("div",{className:"surface",children:[e.jsxs("div",{className:"line head",children:[e.jsx("b",{children:"✧ Agents　 2 running　 1 needs you"}),e.jsx("small",{className:"end",children:"Last 30m"})]}),e.jsxs("div",{className:"timeline",children:[e.jsxs("div",{className:"line",children:[e.jsx("div",{className:"who"}),e.jsx("div",{className:"line fill",style:{justifyContent:"space-between"},children:["−25m","−20m","−15m","−10m","−5m","now"].map(r=>e.jsx("small",{children:r},r))}),e.jsx("div",{className:"duration"})]}),D.map(([r,o,p,c,n,i],l)=>e.jsxs("div",{className:"lane line",children:[e.jsxs("div",{className:"who",children:[e.jsx(ve,{i:l})," ",r]}),e.jsxs("div",{className:"track",children:[l!==2&&e.jsx("span",{className:"span fade",style:{left:0,width:"20%",background:"#2c2c2e",border:"none"},children:["Pricing","Brief","","Setup"][l]}),e.jsx("button",{type:"button",className:"span","aria-pressed":l===t,onClick:()=>a(l),title:o+" · "+i,style:{left:p+"%",width:c+"%",color:C[l%8],backgroundColor:C[l%8]+"21"},children:e.jsx("span",{children:o})})]}),e.jsx("small",{className:"duration",children:n})]},r))]}),t>=0&&e.jsxs(we,{close:()=>a(-1),children:[e.jsx("b",{children:D[t][1]})," · ",D[t][5]]})]})]})}const je=`.local-agent-lanes {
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
`;u("g",Object.freeze(Object.defineProperty({__proto__:null,default:ye},Symbol.toStringTag,{value:"Module"})));const ke={hubspot:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20512%20149%22%3E%3Cpath%20fill%3D%22%2345535e%22%20d%3D%22M.06%2027.679h17.852v39.662h37.651V27.679h17.875v97.358H55.563V84.542H17.912v40.495H.06zm129.933%2065.647c0%208.15-6.64%2014.782-14.788%2014.782c-8.151%200-14.787-6.632-14.787-14.782V51.41h-16.93v41.916c0%2017.487%2014.229%2031.711%2031.717%2031.711c17.484%200%2031.712-14.224%2031.712-31.711V51.41h-16.924zm64.186-41.425c-8.398%200-14.26%202.437-19.921%207.994V27.679h-16.985v59.705c0%2022.348%2016.158%2037.653%2034.311%2037.653c20.181%200%2037.863-15.578%2037.863-36.567c0-20.723-16.305-36.569-35.268-36.569m.422%2057.423c-11.509%200-20.31-9.612-20.31-20.854c0-11.244%208.801-20.859%2020.31-20.859c9.752%200%2018.558%209.615%2018.558%2020.859c0%2011.242-8.806%2020.854-18.558%2020.854m63.373-53.144c0-8.538%205.689-11.245%2011.917-11.245c5.014%200%2011.649%203.792%2015.979%208.398l11.103-13.001c-5.549-7.448-16.788-12.596-25.998-12.596c-18.421%200-31.694%2010.7-31.694%2028.444c0%2032.91%2040.497%2022.478%2040.497%2040.902c0%205.682-5.551%2010.698-11.913%2010.698c-10.026%200-13.278-4.876-17.881-10.024l-12.327%2012.729c7.86%209.617%2017.608%2014.495%2029.257%2014.495c17.47%200%2031.556-10.835%2031.556-27.767c0-36.566-40.496-25.188-40.496-41.033m85.21-5.233c-18.151%200-34.311%2015.296-34.311%2037.649v59.859h16.984v-32.369c5.662%205.553%2011.521%207.994%2019.922%207.994c18.962%200%2035.269-15.844%2035.269-36.567c0-20.992-17.687-36.566-37.864-36.566m3.018%2057.425c-11.508%200-20.31-9.625-20.31-20.859c0-11.244%208.802-20.859%2020.31-20.859c9.75%200%2018.557%209.615%2018.557%2020.859c0%2011.234-8.807%2020.859-18.557%2020.859m159.867.952c-10.018%200-12.862-4.332-12.862-10.971V68.965h15.572V54.069h-15.572v-19.64l-17.195%207.718v59.863c0%2015.306%2010.56%2023.027%2025.045%2023.027c2.167%200%205.15-.14%206.777-.541l4.199-15.438c-1.896.131-4.062.266-5.964.266%22%2F%3E%3Cpath%20fill%3D%22%23f8761f%22%20d%3D%22M461.278%2069.831c-3.256-5.602-7.836-10.093-13.562-13.474c-4.279-2.491-8.716-4.072-13.716-4.751v-17.8c5-2.123%208.103-6.822%208.103-12.304c0-7.472-5.992-13.527-13.458-13.527c-7.472%200-13.569%206.055-13.569%2013.527c0%205.482%202.924%2010.181%207.924%2012.304v17.808c-4%20.578-8.148%201.825-11.936%203.741c-7.737-5.876-33.107-25.153-47.948-36.412c.352-1.269.623-2.577.623-3.957c0-8.276-6.702-14.984-14.981-14.984S333.78%206.71%20333.78%2014.986s6.706%2014.985%2014.985%2014.985c2.824%200%205.436-.826%207.69-2.184l3.132%202.376l43.036%2031.008c-2.275%202.089-4.394%204.465-6.089%207.131C393.099%2073.737%20391%2079.717%20391%2086.24v1.361c0%204.579.87%208.902%202.352%2012.963c1.305%203.546%203.213%206.77%205.576%209.685l-14.283%2014.318a11.5%2011.5%200%200%200-12.166%202.668a11.5%2011.5%200%200%200-3.388%208.19c.001%203.093%201.206%206%203.394%208.187a11.5%2011.5%200%200%200%208.188%203.394a11.5%2011.5%200%200%200%208.191-3.394a11.5%2011.5%200%200%200%203.39-8.187c0-1.197-.185-2.365-.533-3.475l14.763-14.765c2.024%201.398%204.21%202.575%206.56%203.59c4.635%202.004%209.751%203.225%2015.35%203.225h1.026c6.19%200%2012.029-1.454%2017.518-4.428c5.784-3.143%2010.311-7.441%2013.731-12.928c3.438-5.502%205.331-11.581%205.331-18.269v-.334c0-6.579-1.523-12.649-4.722-18.21m-18.038%2030.973c-4.007%204.453-8.613%207.196-13.82%207.196h-.858c-2.974%200-5.883-.822-8.731-2.317c-3.21-1.646-5.65-3.994-7.647-6.967c-2.064-2.918-3.184-6.104-3.184-9.482v-1.026c0-3.321.637-6.47%202.243-9.444c1.717-3.251%204.036-5.779%207.12-7.789c3.028-1.996%206.262-2.975%209.864-2.975h.335c3.266%200%206.358.644%209.276%202.137c2.973%201.592%205.402%203.767%207.285%206.628c1.829%202.862%202.917%205.949%203.267%209.312c.055.699.083%201.415.083%202.099c0%204.564-1.744%208.791-5.233%2012.628%22%2F%3E%3C%2Fsvg%3E","slack-icon":"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20256%22%3E%3Cpath%20fill%3D%22%23e01e5a%22%20d%3D%22M53.841%20161.32c0%2014.832-11.987%2026.82-26.819%2026.82S.203%20176.152.203%20161.32c0-14.831%2011.987-26.818%2026.82-26.818H53.84zm13.41%200c0-14.831%2011.987-26.818%2026.819-26.818s26.819%2011.987%2026.819%2026.819v67.047c0%2014.832-11.987%2026.82-26.82%2026.82c-14.83%200-26.818-11.988-26.818-26.82z%22%2F%3E%3Cpath%20fill%3D%22%2336c5f0%22%20d%3D%22M94.07%2053.638c-14.832%200-26.82-11.987-26.82-26.819S79.239%200%2094.07%200s26.819%2011.987%2026.819%2026.819v26.82zm0%2013.613c14.832%200%2026.819%2011.987%2026.819%2026.819s-11.987%2026.819-26.82%2026.819H26.82C11.987%20120.889%200%20108.902%200%2094.069c0-14.83%2011.987-26.818%2026.819-26.818z%22%2F%3E%3Cpath%20fill%3D%22%232eb67d%22%20d%3D%22M201.55%2094.07c0-14.832%2011.987-26.82%2026.818-26.82s26.82%2011.988%2026.82%2026.82s-11.988%2026.819-26.82%2026.819H201.55zm-13.41%200c0%2014.832-11.988%2026.819-26.82%2026.819c-14.831%200-26.818-11.987-26.818-26.82V26.82C134.502%2011.987%20146.489%200%20161.32%200s26.819%2011.987%2026.819%2026.819z%22%2F%3E%3Cpath%20fill%3D%22%23ecb22e%22%20d%3D%22M161.32%20201.55c14.832%200%2026.82%2011.987%2026.82%2026.818s-11.988%2026.82-26.82%2026.82c-14.831%200-26.818-11.988-26.818-26.82V201.55zm0-13.41c-14.831%200-26.818-11.988-26.818-26.82c0-14.831%2011.987-26.818%2026.819-26.818h67.25c14.832%200%2026.82%2011.987%2026.82%2026.819s-11.988%2026.819-26.82%2026.819z%22%2F%3E%3C%2Fsvg%3E","notion-icon":"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20268%22%3E%3Cpath%20fill%3D%22%23fff%22%20d%3D%22M16.092%2011.538L164.09.608c18.179-1.56%2022.85-.508%2034.28%207.801l47.243%2033.282C253.406%2047.414%20256%2048.975%20256%2055.207v182.527c0%2011.439-4.155%2018.205-18.696%2019.24L65.44%20267.378c-10.913.517-16.11-1.043-21.825-8.327L8.826%20213.814C2.586%20205.487%200%20199.254%200%20191.97V29.726c0-9.352%204.155-17.153%2016.092-18.188%22%2F%3E%3Cpath%20d%3D%22M164.09.608L16.092%2011.538C4.155%2012.573%200%2020.374%200%2029.726v162.245c0%207.284%202.585%2013.516%208.826%2021.843l34.789%2045.237c5.715%207.284%2010.912%208.844%2021.825%208.327l171.864-10.404c14.532-1.035%2018.696-7.801%2018.696-19.24V55.207c0-5.911-2.336-7.614-9.21-12.66l-1.185-.856L198.37%208.409C186.94.1%20182.27-.952%20164.09.608M69.327%2052.22c-14.033.945-17.216%201.159-25.186-5.323L23.876%2030.778c-2.06-2.086-1.026-4.69%204.163-5.207l142.274-10.395c11.947-1.043%2018.17%203.12%2022.842%206.758l24.401%2017.68c1.043.525%203.638%203.637.517%203.637L71.146%2052.095zm-16.36%20183.954V81.222c0-6.767%202.077-9.887%208.3-10.413L230.02%2060.93c5.724-.517%208.31%203.12%208.31%209.879v153.917c0%206.767-1.044%2012.49-10.387%2013.008l-161.487%209.361c-9.343.517-13.489-2.594-13.489-10.921M212.377%2089.53c1.034%204.681%200%209.362-4.681%209.897l-7.783%201.542v114.404c-6.758%203.637-12.981%205.715-18.18%205.715c-8.308%200-10.386-2.604-16.609-10.396l-50.898-80.079v77.476l16.1%203.646s0%209.362-12.989%209.362l-35.814%202.077c-1.043-2.086%200-7.284%203.63-8.318l9.351-2.595V109.823l-12.98-1.052c-1.044-4.68%201.55-11.439%208.826-11.965l38.426-2.585l52.958%2081.113v-71.76l-13.498-1.552c-1.043-5.733%203.111-9.896%208.3-10.404z%22%2F%3E%3C%2Fsvg%3E",stripe:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20512%20214%22%3E%3Cpath%20fill%3D%22%23635bff%22%20d%3D%22M512%20110.08c0-36.409-17.636-65.138-51.342-65.138c-33.85%200-54.33%2028.73-54.33%2064.854c0%2042.808%2024.179%2064.426%2058.88%2064.426c16.925%200%2029.725-3.84%2039.396-9.244v-28.445c-9.67%204.836-20.764%207.823-34.844%207.823c-13.796%200-26.027-4.836-27.591-21.618h69.547c0-1.85.284-9.245.284-12.658m-70.258-13.511c0-16.071%209.814-22.756%2018.774-22.756c8.675%200%2017.92%206.685%2017.92%2022.756zm-90.31-51.627c-13.939%200-22.899%206.542-27.876%2011.094l-1.85-8.818h-31.288v165.83l35.555-7.537l.143-40.249c5.12%203.698%2012.657%208.96%2025.173%208.96c25.458%200%2048.64-20.48%2048.64-65.564c-.142-41.245-23.609-63.716-48.498-63.716m-8.534%2097.991c-8.391%200-13.37-2.986-16.782-6.684l-.143-52.765c3.698-4.124%208.818-6.968%2016.925-6.968c12.942%200%2021.902%2014.506%2021.902%2033.137c0%2019.058-8.818%2033.28-21.902%2033.28M241.493%2036.551l35.698-7.68V0l-35.698%207.538zm0%2010.809h35.698v124.444h-35.698zm-38.257%2010.524L200.96%2047.36h-30.72v124.444h35.556V87.467c8.39-10.951%2022.613-8.96%2027.022-7.396V47.36c-4.551-1.707-21.191-4.836-29.582%2010.524m-71.112-41.386l-34.702%207.395l-.142%20113.92c0%2021.05%2015.787%2036.551%2036.836%2036.551c11.662%200%2020.195-2.133%2024.888-4.693V140.8c-4.55%201.849-27.022%208.391-27.022-12.658V77.653h27.022V47.36h-27.022zM35.982%2083.484c0-5.546%204.551-7.68%2012.09-7.68c10.808%200%2024.461%203.272%2035.27%209.103V51.484c-11.804-4.693-23.466-6.542-35.27-6.542C19.2%2044.942%200%2060.018%200%2085.192c0%2039.252%2054.044%2032.995%2054.044%2049.92c0%206.541-5.688%208.675-13.653%208.675c-11.804%200-26.88-4.836-38.827-11.378v33.849c13.227%205.689%2026.596%208.106%2038.827%208.106c29.582%200%2049.92-14.648%2049.92-40.106c-.142-42.382-54.329-34.845-54.329-50.774%22%2F%3E%3C%2Fsvg%3E","vercel-icon":"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20222%22%3E%3Cpath%20d%3D%22m128%200l128%20221.705H0z%22%2F%3E%3C%2Fsvg%3E","github-icon":"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20250%22%3E%3Cpath%20fill%3D%22%23161614%22%20d%3D%22M128.001%200C57.317%200%200%2057.307%200%20128.001c0%2056.554%2036.676%20104.535%2087.535%20121.46c6.397%201.185%208.746-2.777%208.746-6.158c0-3.052-.12-13.135-.174-23.83c-35.61%207.742-43.124-15.103-43.124-15.103c-5.823-14.795-14.213-18.73-14.213-18.73c-11.613-7.944.876-7.78.876-7.78c12.853.902%2019.621%2013.19%2019.621%2013.19c11.417%2019.568%2029.945%2013.911%2037.249%2010.64c1.149-8.272%204.466-13.92%208.127-17.116c-28.431-3.236-58.318-14.212-58.318-63.258c0-13.975%205-25.394%2013.188-34.358c-1.329-3.224-5.71-16.242%201.24-33.874c0%200%2010.749-3.44%2035.21%2013.121c10.21-2.836%2021.16-4.258%2032.038-4.307c10.878.049%2021.837%201.47%2032.066%204.307c24.431-16.56%2035.165-13.12%2035.165-13.12c6.967%2017.63%202.584%2030.65%201.255%2033.873c8.207%208.964%2013.173%2020.383%2013.173%2034.358c0%2049.163-29.944%2059.988-58.447%2063.157c4.591%203.972%208.682%2011.762%208.682%2023.704c0%2017.126-.148%2030.91-.148%2035.126c0%203.407%202.304%207.398%208.792%206.14C219.37%20232.5%20256%20184.537%20256%20128.002C256%2057.307%20198.691%200%20128.001%200m-80.06%20182.34c-.282.636-1.283.827-2.194.39c-.929-.417-1.45-1.284-1.15-1.922c.276-.655%201.279-.838%202.205-.399c.93.418%201.46%201.293%201.139%201.931m6.296%205.618c-.61.566-1.804.303-2.614-.591c-.837-.892-.994-2.086-.375-2.66c.63-.566%201.787-.301%202.626.591c.838.903%201%202.088.363%202.66m4.32%207.188c-.785.545-2.067.034-2.86-1.104c-.784-1.138-.784-2.503.017-3.05c.795-.547%202.058-.055%202.861%201.075c.782%201.157.782%202.522-.019%203.08m7.304%208.325c-.701.774-2.196.566-3.29-.49c-1.119-1.032-1.43-2.496-.726-3.27c.71-.776%202.213-.558%203.315.49c1.11%201.03%201.45%202.505.701%203.27m9.442%202.81c-.31%201.003-1.75%201.459-3.199%201.033c-1.448-.439-2.395-1.613-2.103-2.626c.301-1.01%201.747-1.484%203.207-1.028c1.446.436%202.396%201.602%202.095%202.622m10.744%201.193c.036%201.055-1.193%201.93-2.715%201.95c-1.53.034-2.769-.82-2.786-1.86c0-1.065%201.202-1.932%202.733-1.958c1.522-.03%202.768.818%202.768%201.868m10.555-.405c.182%201.03-.875%202.088-2.387%202.37c-1.485.271-2.861-.365-3.05-1.386c-.184-1.056.893-2.114%202.376-2.387c1.514-.263%202.868.356%203.061%201.403%22%2F%3E%3C%2Fsvg%3E"};function f(t){return e.jsx("img",{src:ke[t],width:18,height:18,alt:"",style:{flexShrink:0}})}function Ne({children:t,...a}){return e.jsx("div",{className:"r",...a,children:t})}function ze({onAction:t}){const[a,r]=m.useState(-1),[o,p]=m.useState([2,5]);return e.jsxs("div",{className:"ex-agent-ledger",style:{width:"100%",maxWidth:680},children:[e.jsx("style",{children:`.ex-agent-ledger{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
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
.ex-agent-ledger .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-agent-ledger .line+.line{border-top:1px solid var(--line)}.ex-agent-ledger button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-agent-ledger .strip{overflow:auto}.ex-agent-ledger .dot{width:7px;height:7px;border-radius:2px;flex:none}`}),e.jsxs("div",{className:"box",children:[e.jsxs(Ne,{children:[e.jsx(k,{size:14,color:"#389bf8"}),e.jsx("b",{children:"Ledger"}),e.jsx("small",{children:"Launch agent"}),e.jsx("span",{className:"push"}),8-o.length," changes · ",o.length," undone"]}),e.jsx("hr",{}),["Sent email to 3,812 customers","Posted in #launch","Updated Q4 Goals","Updated Pricing FAQ","Created coupon LAUNCH20","Changed price of Pro plan","Deployed affectui.com","Merged PR #482"].map((c,n)=>e.jsxs("button",{className:"line",onClick:()=>{p(o.includes(n)?o.filter(i=>i!==n):[...o,n]),t?.(c)},children:[[f("hubspot"),f("slack-icon"),f("notion-icon"),f("notion-icon"),f("stripe"),f("stripe"),f("vercel-icon"),f("github-icon")][n],e.jsxs("span",{style:{textDecoration:o.includes(n)?"line-through":"",opacity:o.includes(n)?.55:1},children:[c,e.jsx("br",{}),e.jsx("small",{children:["New price and code LAUNCH20","With a link to the pricing page","Q3 actuals → $34 per seat","3 answers rewritten","20% off the first year","$29 / month → $34 / month","#481 → #483 in production","pricing-v2 → main"][n]})]}),e.jsx("small",{className:"push",children:o.includes(n)?"Undone · Restore":n+2+"m ago · Undo"})]},c))]})]})}u("h",Object.freeze(Object.defineProperty({__proto__:null,default:ze},Symbol.toStringTag,{value:"Module"})))})}}));
