System.register(["./runtime.js"],(function(u,be){"use strict";var d,e,N,z,y,S,v,C;return{setters:[p=>{d=p.r,e=p.j,N=p.d,z=p.g,y=p.X,S=p.V,v=p.Y,C=p.Z}],execute:(function(){function p({children:a,color:n="#b5b5bb"}){return e.jsx("span",{className:"chip",style:{color:n,background:n+"1a"},children:a})}const M=[["Read the bug report","8s","Reviewed the issue and stack trace"],["Reproduce the crash","34s","Confirmed on an empty cart"],["Patch the checkout form","24s","Found the empty-cart case"],["Write the release note","","Document the empty cart guard"],["Open a pull request","","Request review from the checkout team"]];function I(){const[a,n]=d.useState(2),[i,s]=d.useState(!1);return e.jsxs("div",{className:"local-agent-trail",children:[e.jsx("style",{children:T}),e.jsxs("div",{className:"surface",children:[e.jsxs("div",{className:"line head",children:[e.jsx("b",{children:"Fix the checkout crash"}),e.jsx("span",{className:"end chip",children:"✳ Claude Code"}),e.jsxs("span",{className:"fade",children:[i?5:2,"/5"]})]}),e.jsx("div",{className:"rail",children:M.map(([t,l,o],r)=>e.jsxs("div",{children:[e.jsxs("button",{type:"button",className:"line item "+(a!==r?"fade":""),onClick:()=>n(a===r?-1:r),children:[e.jsx("span",{className:"point "+(r>=2&&!i?"pending":""),children:(r<2||i)&&e.jsx(N,{size:"1em"})}),e.jsx(z,{size:".9em"}),e.jsx("span",{className:"fill",children:t}),r===2&&!i&&e.jsx("small",{className:"blue",children:"Editing"}),r===4&&!i&&e.jsx(p,{color:"#ffb347",children:"Approval"}),e.jsx("small",{children:l})]}),a===r&&e.jsxs("div",{className:"sub",children:[o,r===2&&e.jsxs(e.Fragment,{children:[e.jsx("small",{className:"end",children:" cart.ts:142"}),e.jsxs("div",{children:["Added a guard and 2 tests ",e.jsx("small",{children:"+18 −3"})]})]}),r===4&&e.jsx("button",{type:"button",className:"chip",onClick:()=>s(!i),children:i?"Reset":"Approve"})]})]},t))})]})]})}const T='.local-agent-trail { width:100%; max-width:474px; margin:auto; container-type:inline-size; font:500 16px/1.4 "Inter Variable",Inter,Arial,sans-serif; letter-spacing:-.022em;color:#ececef; color-scheme:dark;text-align:left; --line:#343438;--shade:#2b2b2e;--gray:#a0a0a6;--blue:#57b3ff; --green:#64d991;--orange:#ffb347;--red:#f37077; *{box-sizing:border-box; min-width:0} .surface{background:#1d1d20; border-radius:1em;padding:1em;border:1px solid #29292d;overflow-wrap:anywhere} button,input,select,textarea{font:inherit;letter-spacing:inherit;color:inherit;border:none;background:transparent;padding:0;text-align:inherit} button,select{cursor:pointer;border-radius:.45em} button:enabled:hover,button[aria-pressed=true]{background-color:#ffffff12;color:white} button:disabled{opacity:.52} button:focus-visible,input:focus-visible{outline:2px solid var(--blue)} input:not([type=checkbox]),textarea,select{background:var(--shade); padding:.45em .7em; border-radius:.5em} svg{flex-shrink:0} b,strong{font-weight:620} small{font-size:.87em;color:var(--gray)} .line{display:flex; align-items:center;gap:.6em} .fill{flex:1} .end{margin-left:auto} .fade{color:var(--gray)} .blue{color:var(--blue)} .chip,code,kbd{display:inline-flex;align-items:center;gap:.4em;padding:.2em .5em;border-radius:.4em;background:var(--shade);font-size:.88em} .cta,.cta:enabled:hover{background:#f2f2f3;color:#151518;padding:.5em .85em;font-weight:600} .item{width:100%;padding:.45em .2em} .head{margin-bottom:.85em} .meter i{display:block;height:100%;border-radius:inherit} .cols{display:grid;grid-template-columns:repeat(var(--columns,3),minmax(0,1fr));gap:.8em} @container (max-width:440px){ .surface{font-size:min(16px,4cqw);padding:.8em} .line{gap:.4em} .cols{gap:.4em} } .rail{position:relative;} .rail:before{content:"";position:absolute;left:.58em;top:1em;bottom:1em;border-left:1px solid #398cc7;pointer-events:none}.rail .point{display:grid;place-items:center;width:1.25em;height:1.25em;border-radius:50%;flex:none;background:#203d55;color:#64baff;z-index:1}.rail .pending{background:#1d1d20;border:1px dashed #838388}.sub{margin-left:1.3em;padding-left:1.3em;line-height:2;color:var(--gray);font-size:.9em;border-left:1px solid var(--line)} }';u("a",Object.freeze(Object.defineProperty({__proto__:null,default:I},Symbol.toStringTag,{value:"Module"})));const b=["#44adff","#b282ff","#f451a5","#ffad4f","#3bcbba","#65d593","#f77961","#8e97ff"];function O({children:a,color:n="#b5b5bb"}){return e.jsx("span",{className:"chip",style:{color:n,background:n+"1a"},children:a})}function W({i:a=0}){return e.jsx("span",{className:"mark",style:{color:b[a%b.length]}})}function B({children:a,close:n}){return e.jsxs("div",{className:"foot line",role:"status",children:[e.jsx("span",{className:"fill",children:a}),e.jsx("button",{type:"button","aria-label":"Close details",onClick:n,children:e.jsx(y,{size:"1.2em"})})]})}const f=[{name:"Orchestrator",model:"Opus 5.5",description:"Launch the new pricing page by Friday",status:"Running",x:50,y:13,width:31,info:"$1.16 · 48s · 3 subagents"},{name:"Researcher",model:"Sonnet 5.5",description:"Compare the pricing of five competitors",status:"Running",x:16,y:45,width:31,info:"$0.21 · 42s · 2 subagents"},{name:"Writer",model:"Sonnet 5.5",description:"Write the copy for the three plans",status:"Needs you",x:50,y:45,width:31,info:"Confirm the annual discount"},{name:"Coder",model:"GPT-5",description:"Build the page and wire up checkout",status:"Running",x:84,y:45,width:31,info:"$0.23 · 32s · 1 subagent"},{name:"Scraper",model:"Gemini Flash",description:"Read Linear, Notion and three more",status:"",x:20,y:70,width:30,info:"$0.03 · 22s"},{name:"Analyst",model:"Sonnet 5.5",description:"Summarize reviews that mention price",status:"Done",x:20,y:92,width:30,info:"$0.08 · 21s"},{name:"Tester",model:"GPT-5 mini",description:"Write and run the checkout tests",status:"Running",x:84,y:70,width:31,info:"$0.02 · 20s"}],q=[[0,1],[0,2],[0,3],[1,4],[4,5],[3,6]];function P(){const[a,n]=d.useState(-1);return e.jsxs("div",{className:"local-agent-tree",children:[e.jsx("style",{children:V}),e.jsxs("div",{className:"surface",children:[e.jsxs("div",{className:"line head",children:[e.jsx("b",{children:"✦　Agents"}),e.jsx("small",{className:"end",children:"7 agents　 4 running　 1 needs you　 $1.16"})]}),e.jsxs("div",{className:"diagram",children:[e.jsx("svg",{"aria-hidden":"true",className:"edges",width:"100%",height:"100%",viewBox:"0 0 100 100",preserveAspectRatio:"none",children:q.map(([i,s,t=0],l)=>{const o=f[i],r=f[s],c=(o.y+r.y)/2,m=(o.x+r.x)/2,w=Math.abs(o.y-r.y)>20?"M"+o.x+" "+o.y+" V"+c+" H"+r.x+" V"+r.y:"M"+o.x+" "+o.y+" H"+m+" V"+r.y+" H"+r.x;return e.jsx("path",{d:w,fill:"none",stroke:a===i||a===s?b[t%8]:a<0?b[t%8]+"77":"#343438",vectorEffect:"non-scaling-stroke",strokeWidth:a===i||a===s?1.5:.8,strokeLinejoin:"round"},l)})}),f.map(({name:i,model:s,description:t,status:l,x:o,y:r,width:c},m)=>e.jsxs("button",{type:"button",className:"node",style:{left:o+"%",top:r+"%",width:c+"%"},onClick:()=>{n(a===m?-1:m)},"aria-pressed":a===m,children:[e.jsxs("div",{className:"line",children:[e.jsx(W,{i:m}),e.jsxs("div",{className:"fill",children:[e.jsx("b",{children:i}),s&&e.jsx("small",{children:s})]}),l&&e.jsx(O,{color:/Working|Running|Calling|Sorting|Active/.test(l)?b[0]:/Done|Pass/.test(l)?b[5]:/Needs|Review|Blocking|Waiting/.test(l)?b[3]:"#acacb2",children:l})]}),t&&e.jsx("div",{className:"desc",children:t})]},m))]}),a>=0&&e.jsxs(B,{close:()=>n(-1),children:[e.jsx("b",{children:f[a].name})," ·"," ",f[a].info||f[a].description||f[a].model," "]})]})]})}const V=`.local-agent-tree {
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
    height: 38em;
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
      height: 43.699999999999996em;
    }
  }
  .node {
    background: #1a1a1d;
  }
  .node .desc:after {
    content: "↳  View activity";
    color: #949499;
    font-size: 0.87em;
    display: block;
    margin-top: 0.6em;
  }
}
`;u("b",Object.freeze(Object.defineProperty({__proto__:null,default:P},Symbol.toStringTag,{value:"Module"})));const h=["#44adff","#b282ff","#f451a5","#ffad4f","#3bcbba","#65d593","#f77961","#8e97ff"];function F({children:a,color:n="#b5b5bb"}){return e.jsx("span",{className:"chip",style:{color:n,background:n+"1a"},children:a})}function G({i:a=0}){return e.jsx("span",{className:"mark",style:{color:h[a%h.length]}})}function L({children:a,close:n}){return e.jsxs("div",{className:"foot line",role:"status",children:[e.jsx("span",{className:"fill",children:a}),e.jsx("button",{type:"button","aria-label":"Close details",onClick:n,children:e.jsx(y,{size:"1.2em"})})]})}const g=[{name:"Ryan Brooks",model:"",description:"Find 30 minutes with Marc next week and send him the Q4 budget before we meet.",status:"",x:13,y:24,width:26,info:"Request received at 10:04 AM"},{name:"Assistant",model:"Works in your Google account",description:`Booking Tue 10:30 – 11:00
Checking Marc’s calendar
Reading budget-q4.xlsx`,status:"Working",x:49,y:24,width:38,info:"Calendar is free from 10:30 AM to 11 AM"},{name:"Uploaded files",model:"3 files",description:`budget-q4.xlsx　48 KB
kickoff-brief.docx　8 pages
vendor-contract.pdf　12 pages`,status:"",x:86,y:24,width:28,info:"Matched Q4 budget in the uploaded files"},{name:"Gmail",model:"Read · send",description:"Sent the weekly digest",status:"Ready",x:16,y:81,width:32,info:"Last sent 2 hours ago"},{name:"Google Calendar",model:"Read · book",description:"Booking Tue 10:30 – 11:00",status:"Calling",x:50,y:81,width:31,info:"Checking both calendars for conflicts"},{name:"Google Drive",model:"Read · share",description:"Found the Q3 report",status:"Ready",x:84,y:81,width:32,info:"Last used Monday"}],E=[[0,1],[1,2],[1,3],[1,4],[1,5]];function H(){const[a,n]=d.useState(-1);return e.jsxs("div",{className:"local-agent-workbench",children:[e.jsx("style",{children:U}),e.jsxs("div",{className:"surface",children:[e.jsxs("div",{className:"diagram",children:[e.jsx("svg",{"aria-hidden":"true",className:"edges",width:"100%",height:"100%",viewBox:"0 0 100 100",preserveAspectRatio:"none",children:E.map(([i,s,t=0],l)=>{const o=g[i],r=g[s],c=(o.y+r.y)/2,m=(o.x+r.x)/2,w=Math.abs(o.y-r.y)>20?"M"+o.x+" "+o.y+" V"+c+" H"+r.x+" V"+r.y:"M"+o.x+" "+o.y+" H"+m+" V"+r.y+" H"+r.x;return e.jsx("path",{d:w,fill:"none",stroke:a===i||a===s?h[t%8]:a<0?h[t%8]+"77":"#343438",vectorEffect:"non-scaling-stroke",strokeWidth:a===i||a===s?1.5:.8,strokeLinejoin:"round"},l)})}),g.map(({name:i,model:s,description:t,status:l,x:o,y:r,width:c},m)=>e.jsxs("button",{type:"button",className:"node",style:{left:o+"%",top:r+"%",width:c+"%"},onClick:()=>{n(a===m?-1:m)},"aria-pressed":a===m,children:[e.jsxs("div",{className:"line",children:[e.jsx(G,{i:m}),e.jsxs("div",{className:"fill",children:[e.jsx("b",{children:i}),s&&e.jsx("small",{children:s})]}),l&&e.jsx(F,{color:/Working|Running|Calling|Sorting|Active/.test(l)?h[0]:/Done|Pass/.test(l)?h[5]:/Needs|Review|Blocking|Waiting/.test(l)?h[3]:"#acacb2",children:l})]}),t&&e.jsx("div",{className:"desc",children:t})]},m))]}),a>=0&&e.jsxs(L,{close:()=>n(-1),children:[e.jsx("b",{children:g[a].name})," ·"," ",g[a].info||g[a].description||g[a].model," "]})]})]})}const U=`.local-agent-workbench {
  width: 100%;
  max-width: 678px;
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
    height: 22em;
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
      height: 25.299999999999997em;
    }
  }
  .node .desc {
    line-height: 1.6;
  }
  .node:first-of-type .desc {
    background: #2a2a2e;
    padding: 0.45em;
    border-radius: 0.45em;
  }
}
`;u("c",Object.freeze(Object.defineProperty({__proto__:null,default:H},Symbol.toStringTag,{value:"Module"})));const Y=["#44adff","#b282ff","#f451a5","#ffad4f","#3bcbba","#65d593","#f77961","#8e97ff"];function K({children:a,color:n="#b5b5bb"}){return e.jsx("span",{className:"chip",style:{color:n,background:n+"1a"},children:a})}function Q({children:a,close:n}){return e.jsxs("div",{className:"foot line",role:"status",children:[e.jsx("span",{className:"fill",children:a}),e.jsx("button",{type:"button","aria-label":"Close details",onClick:n,children:e.jsx(y,{size:"1.2em"})})]})}function J(){const[a,n]=d.useState(!1),[i,s]=d.useState("");return e.jsxs("div",{className:"local-approval-card",children:[e.jsx("style",{children:X}),e.jsx("div",{className:"surface",children:e.jsxs("div",{tabIndex:0,onKeyDown:t=>{!i&&t.key==="Escape"&&s("Denied"),!i&&t.ctrlKey&&t.key==="Enter"&&s("Approved")},children:[e.jsxs("div",{className:"line wrap",children:[e.jsx(S,{className:"panel",size:"2.6em"}),e.jsxs("div",{className:"fill",children:[e.jsx("b",{children:"Send campaign email"}),e.jsx("div",{className:"fade",children:"October product update · Newsletter"})]}),e.jsx(K,{color:"#ffcd43",children:"Medium risk"})]}),e.jsxs("div",{className:"foot line wrap",children:[e.jsx("div",{style:{paddingLeft:".45em"},children:["M","J","S","A"].map((t,l)=>e.jsx("span",{className:"avatar",style:{background:Y[[1,0,3,5][l]]+"55"},children:t},t))}),"Mia, Jonas, Sara, Alex ",e.jsx("span",{className:"fade",children:"+38 more"})]}),e.jsxs("div",{className:"fields",children:[e.jsx("span",{className:"fade",children:"Subject"}),"What’s new in October",e.jsx("span",{className:"fade",children:"Send"}),"Today, 9:00 AM"]}),i?e.jsxs(Q,{close:()=>s(""),children:[i," ",a&&i==="Approved"?"· Always allow":""]}):e.jsxs("div",{className:"foot line wrap",children:[e.jsxs("label",{className:"line fade",children:[e.jsx("input",{type:"checkbox",checked:a,onChange:t=>n(t.target.checked)}),"Always allow this action"]}),e.jsxs("button",{type:"button",className:"end",onClick:()=>s("Denied"),children:["Deny ",e.jsx("kbd",{children:"Esc"})]}),e.jsxs("button",{type:"button",className:"cta",onClick:()=>s("Approved"),children:["Approve ",e.jsx("kbd",{children:"Ctrl ↵"})]})]})]})})]})}const X=`.local-approval-card {
  width: 100%;
  max-width: 578px;
  margin: auto;
  container-type: inline-size;
  font:
    500 17px/1.4 "Inter Variable",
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
  @container (max-width:440px) {
    .surface {
      font-size: min(17px, 4cqw);
      padding: 0.8em;
    }
    .line {
      gap: 0.4em;
    }
    .cols {
      gap: 0.4em;
    }
  }
  .avatar {
    display: inline-grid;
    place-items: center;
    margin-left: -0.45em;
    width: 2.2em;
    height: 2.2em;
    border-radius: 50%;
    font-size: 0.83em;
    border: 2px solid #1d1d20;
  }
  .surface {
    background: #19191b;
  }
  .fields {
    display: grid;
    grid-template-columns: 4.5em 1fr;
    gap: 0.55em;
    margin: 1.15em 0;
  }
  .cta kbd {
    background: #0001;
  }
}
`;u("d",Object.freeze(Object.defineProperty({__proto__:null,default:J},Symbol.toStringTag,{value:"Module"})));const A=["#44adff","#b282ff","#f451a5","#ffad4f","#3bcbba","#65d593","#f77961","#8e97ff"];function R({children:a,color:n="#b5b5bb"}){return e.jsx("span",{className:"chip",style:{color:n,background:n+"1a"},children:a})}function Z({i:a=0}){return e.jsx("span",{className:"mark",style:{color:A[a%A.length]}})}function ee(){const[a,n]=d.useState("Sign up for free trials at Linear, Notion and Figma with a fresh email and note what each checkout asks for."),[i,s]=d.useState(!1),[t,l]=d.useState(!1),[o,r]=d.useState("");return e.jsxs("div",{className:"local-approval-gates",children:[e.jsx("style",{children:ae}),e.jsxs("div",{className:"surface",children:[e.jsxs("div",{className:"panel",children:[e.jsxs("div",{className:"line",children:[e.jsx(v,{size:"1em"}),e.jsx("b",{children:"Approvals"}),e.jsx("span",{className:"fade",children:"Launch the new pricing page"}),e.jsx("span",{className:"end",children:e.jsx(R,{color:"#ffb452",children:o||"Waiting on you"})})]}),e.jsxs("div",{className:"line foot",children:[e.jsxs("div",{className:"fill",children:[e.jsx("small",{children:"WAITING ON YOU"}),e.jsx("br",{}),o?0:1]}),e.jsxs("div",{className:"fill",children:[e.jsx("small",{children:"DECIDED"}),e.jsx("br",{}),o?4:3,"/4"]}),e.jsxs("div",{style:{flex:2},children:[e.jsx("small",{children:"RUN"}),e.jsx("br",{}),o||"Paused – 1 step waits on 1 gate"]})]})]}),e.jsxs("div",{className:"panel",children:[e.jsxs("div",{className:"line head",children:[e.jsx(Z,{})," Researcher · Sub-agent · just now"," ",e.jsx("span",{className:"end",children:e.jsx(R,{color:"#ffb452",children:o||"Blocking"})})]}),e.jsx("b",{children:"Start a browser agent"}),e.jsx("p",{className:"fade",children:"Signs up for competitor trials on its own"}),e.jsx("small",{children:"PROMPT"}),i?e.jsx("textarea",{rows:4,value:a,onChange:c=>n(c.target.value)}):e.jsx("div",{className:"prompt",children:a}),e.jsxs("button",{type:"button",className:"fade",onClick:()=>l(!t),children:["Full context ",t?"⌃":"⌄"]}),t&&e.jsx("p",{children:"Requested by Researcher to compare trial checkout steps. The run will pause before any payment."}),e.jsx("div",{className:"line controls",children:o?e.jsx("button",{type:"button",onClick:()=>r(""),children:"Reset decision"}):e.jsxs(e.Fragment,{children:[e.jsx("button",{type:"button",onClick:()=>s(!i),children:i?"Save":"✎ Edit"}),e.jsx("button",{type:"button",className:"end",onClick:()=>r("Rejected"),children:"Reject"}),e.jsx("button",{type:"button",disabled:i||!a.trim(),className:"cta",onClick:()=>r("Approved"),children:"Approve"})]})})]})]})]})}const ae=`.local-approval-gates {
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
`;u("e",Object.freeze(Object.defineProperty({__proto__:null,default:ee},Symbol.toStringTag,{value:"Module"})));const k=["#44adff","#b282ff","#f451a5","#ffad4f","#3bcbba","#65d593","#f77961","#8e97ff"];function ne({children:a,color:n="#b5b5bb"}){return e.jsx("span",{className:"chip",style:{color:n,background:n+"1a"},children:a})}function $({i:a=0}){return e.jsx("span",{className:"mark",style:{color:k[a%k.length]}})}const j=[["Read files and docs",""],["Draft emails",""],["Update CRM records","Risky"],["Send emails","Risky"],["Delete files","Destructive"],["Spend money","Destructive"]];function te(){const[a,n]=d.useState(1),i=[0,2,5][a];return e.jsxs("div",{className:"local-autonomy-dial",children:[e.jsx("style",{children:ie}),e.jsxs("div",{className:"surface",children:[e.jsxs("div",{className:"line head",children:[e.jsx($,{}),e.jsxs("div",{children:[e.jsx("b",{children:"Sales agent"}),e.jsx("br",{}),e.jsx("small",{children:"What it may do without asking you"})]})]}),e.jsx("div",{className:"cols",children:["Always ask","If risky","Full auto"].map((s,t)=>e.jsx("button",{type:"button","aria-pressed":t===a,onClick:()=>n(t),children:s},s))}),[j.slice(0,i),j.slice(i)].map((s,t)=>e.jsxs("div",{className:"foot",children:[e.jsxs("small",{children:[t?"Asks you first":"Runs on its own","　",s.length]}),s.map(([l,o])=>e.jsxs("div",{className:"line item",children:[e.jsx($,{i:j.findIndex(r=>r[0]===l)+1}),l," ",o&&e.jsx(ne,{color:o==="Risky"?k[3]:k[6],children:o}),l==="Spend money"&&e.jsx(v,{size:"1em",className:"end"})]},l))]},t))]})]})}const ie=`.local-autonomy-dial {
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
`;u("f",Object.freeze(Object.defineProperty({__proto__:null,default:te},Symbol.toStringTag,{value:"Module"})));const _=["#44adff","#b282ff","#f451a5","#ffad4f","#3bcbba","#65d593","#f77961","#8e97ff"];function re({i:a=0}){return e.jsx("span",{className:"mark",style:{color:_[a%_.length]}})}const se=[["Ingest pipeline","Answered: Kafka · deploying to staging"],["Weekly report","Answered: the whole team · sent"],["Billing sync","Retried · synced all 3,900 invoices"],["Auth refactor","Opened PR #482 · on staging"],["Usage page","Shipped to Northwind"],["Support inbox","Answered 14 tickets"],["Search reindex","Indexed 7,800 records"],["Docs","Published release notes"]];function oe(){const[a,n]=d.useState(-1),[i,s]=d.useState(!1),[t,l]=d.useState(!1);return e.jsxs("div",{className:"local-away-summary",children:[e.jsx("style",{children:le}),e.jsxs("div",{className:"surface",children:[e.jsxs("div",{className:"line",children:[e.jsx("b",{children:"While you were away"}),e.jsx("span",{className:"fade",children:"· 2h 14m"}),e.jsxs("button",{type:"button",className:"end",onClick:()=>l(!t),children:[e.jsx(re,{})," 8 done ",t?"⌄":""]})]}),!t&&e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"foot",children:se.slice(0,i?8:5).map(([o,r],c)=>e.jsxs("div",{className:"line item",children:[e.jsx(C,{color:"#44afff",size:"1.1em"}),e.jsxs("div",{className:"fill",children:[e.jsx("b",{children:o}),e.jsx("div",{className:"fade",children:r}),a===c&&e.jsxs("small",{children:["Run #",482-c," · Completed ",c*12+5," minutes ago"]})]}),e.jsx("button",{type:"button",onClick:()=>n(c===a?-1:c),children:a===c?"Close":"Open"})]},o))}),e.jsxs("div",{className:"line foot",children:[e.jsxs("button",{type:"button",onClick:()=>s(!i),children:[i?"Show less":"Show 3 more"," ⌄"]}),e.jsx("button",{type:"button",className:"end",onClick:()=>l(!0),children:"✓ Got it"})]})]})]})]})}const le=`.local-away-summary {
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
`;u("g",Object.freeze(Object.defineProperty({__proto__:null,default:oe},Symbol.toStringTag,{value:"Module"})));const x=["#44adff","#b282ff","#f451a5","#ffad4f","#3bcbba","#65d593","#f77961","#8e97ff"];function de({children:a,color:n="#b5b5bb"}){return e.jsx("span",{className:"chip",style:{color:n,background:n+"1a"},children:a})}function ce({i:a=0}){return e.jsx("span",{className:"mark",style:{color:x[a%x.length]}})}function me({children:a,close:n}){return e.jsxs("div",{className:"foot line",role:"status",children:[e.jsx("span",{className:"fill",children:a}),e.jsx("button",{type:"button","aria-label":"Close details",onClick:n,children:e.jsx(y,{size:"1.2em"})})]})}const D=[["AI Act overview","+18"],["#legal – are support bots minimal risk?","−13"],["Commission Q&A on the AI Act.pdf","+16"],["support-bot · model setup","−7"],["Law firm memo on customer-facing bots","+18"],["LEGAL-112 · Chatbot risk review","+6"],["Yes · 88%",""]];function pe(){const[a,n]=d.useState(-1);return e.jsxs("div",{className:"local-belief-trail",children:[e.jsx("style",{children:ue}),e.jsxs("div",{className:"surface",children:[e.jsxs("div",{className:"line head",children:[e.jsx("b",{children:"Belief trail"}),e.jsx("span",{className:"fade fill",children:"Does the AI Act apply to our support chatbot?"}),e.jsx(de,{color:"#71acff",children:"Yes · 88%"})]}),e.jsx("small",{children:"No　　　 Yes"}),D.map(([i,s],t)=>e.jsxs("button",{type:"button",className:"line item",onClick:()=>n(t),children:[e.jsx("span",{className:"trail",children:e.jsx("i",{style:{left:[57,47,62,55,69,79,79][t]+"%",background:s.startsWith("−")?x[2]:x[0]}})}),e.jsx(ce,{})," ",e.jsx("span",{className:"fade",children:t===6?"concluded":"read"}),e.jsx("span",{className:"chip",children:i}),e.jsx("span",{className:"end",style:{color:s.startsWith("−")?x[2]:x[0]},children:s})]},i)),a>=0&&e.jsxs(me,{close:()=>n(-1),children:[D[a][0]," · Confidence after this step"," ",[68,55,71,64,82,88,88][a],"%"]})]})]})}const ue=`.local-belief-trail {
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
`;u("h",Object.freeze(Object.defineProperty({__proto__:null,default:pe},Symbol.toStringTag,{value:"Module"})))})}}));
