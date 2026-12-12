System.register(["./runtime.js"],(function(u,ve){"use strict";var p,e,k,C,S,A,z,T,R,$,M,_,D;return{setters:[m=>{p=m.r,e=m.j,k=m.X,C=m.p,S=m.P,A=m.a,z=m.k,T=m.A,R=m.K,$=m.O,M=m.Q,_=m.b,D=m.V}],execute:(function(){const m=["#44adff","#b282ff","#f451a5","#ffad4f","#3bcbba","#65d593","#f77961","#8e97ff"];function q({children:n,color:i="#b5b5bb"}){return e.jsx("span",{className:"chip",style:{color:i,background:i+"1a"},children:n})}function O({i:n=0}){return e.jsx("span",{className:"mark",style:{color:m[n%m.length]}})}function V({children:n,close:i}){return e.jsxs("div",{className:"foot line",role:"status",children:[e.jsx("span",{className:"fill",children:n}),e.jsx("button",{type:"button","aria-label":"Close details",onClick:i,children:e.jsx(k,{size:"1.2em"})})]})}const b=[{name:"Planning",model:"2 visits · 2s",description:"",status:"",x:14,y:23,width:21,info:"Transitions to Calling tool"},{name:"Calling tool",model:"Not reached",description:"",status:"",x:38,y:23,width:21,info:"Transitions to Reading results"},{name:"Reading results",model:"Not reached",description:"",status:"",x:62,y:23,width:21,info:"Transitions to Writing answer"},{name:"Writing answer",model:"Not reached",description:"",status:"",x:86,y:23,width:21,info:"Transitions to Done"},{name:"Recalling memory",model:"1 visit · 3s",description:"",status:"",x:14,y:54,width:21,info:"Transitions to Planning"},{name:"Waiting for you",model:"Not reached",description:"",status:"",x:38,y:54,width:21,info:"Transitions to Calling tool"},{name:"Running tests",model:"Not reached",description:"",status:"",x:62,y:54,width:21,info:"Transitions to Fixing error"},{name:"Done",model:"Not reached",description:"",status:"",x:86,y:54,width:21,info:"Transitions to end"},{name:"Delegating",model:"Not reached",description:"",status:"",x:38,y:85,width:21,info:"Transitions to Calling tool"},{name:"Fixing error",model:"Not reached",description:"",status:"",x:62,y:85,width:21,info:"Transitions to Running tests"}],I=[[0,1],[0,4],[1,2],[1,5],[1,8],[2,3],[2,6],[3,7],[6,9],[8,9]];function B(){const[n,i]=p.useState(-1),[a,r]=p.useState(0);return e.jsxs("div",{className:"local-agent-state-machine",children:[e.jsx("style",{children:L}),e.jsxs("div",{className:"surface",children:[e.jsxs("div",{className:"line",children:[e.jsx(O,{})," Atlas ",e.jsx("small",{children:"Claude Opus 5.5"}),e.jsx("button",{type:"button",className:"end",onClick:()=>r([1,2,3,7,0,1,9,0,1,6][a]),children:e.jsxs(q,{color:"#88bcff",children:[a===7?"Restart":"Running · "+b[a].name," →"]})})]}),e.jsxs("div",{className:"diagram",children:[e.jsx("svg",{"aria-hidden":"true",className:"edges",width:"100%",height:"100%",viewBox:"0 0 100 100",preserveAspectRatio:"none",children:I.map(([s,l,o=0],t)=>{const c=b[s],d=b[l],g=(c.y+d.y)/2,f=(c.x+d.x)/2,N=Math.abs(c.y-d.y)>20?"M"+c.x+" "+c.y+" V"+g+" H"+d.x+" V"+d.y:"M"+c.x+" "+c.y+" H"+f+" V"+d.y+" H"+d.x;return e.jsx("path",{d:N,fill:"none",stroke:n===s||n===l?m[o%8]:n<0?m[o%8]+"77":"#343438",vectorEffect:"non-scaling-stroke",strokeWidth:n===s||n===l?1.5:.8,strokeLinejoin:"round"},t)})}),b.map(({name:s,model:l,description:o,status:t,x:c,y:d,width:g},f)=>e.jsxs("button",{type:"button",className:"node",style:{left:c+"%",top:d+"%",width:g+"%",background:f===a?"#253146":"#29292c",borderColor:f===a?m[0]:void 0},onClick:()=>{i(n===f?-1:f)},"aria-pressed":n===f,children:[e.jsxs("div",{className:"line",children:[e.jsx(O,{i:f}),e.jsx("b",{children:s})]}),e.jsx("small",{children:a===f?"Active":l})]},f))]}),n>=0&&e.jsxs(V,{close:()=>i(-1),children:[e.jsx("b",{children:b[n].name})," ·"," ",b[n].info||b[n].description||b[n].model," "]})]})]})}const L=`.local-agent-state-machine {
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
`;u("a",Object.freeze(Object.defineProperty({__proto__:null,default:B},Symbol.toStringTag,{value:"Module"})));const P=["#44adff","#b282ff","#f451a5","#ffad4f","#3bcbba","#65d593","#f77961","#8e97ff"];function F({i:n=0}){return e.jsx("span",{className:"mark",style:{color:P[n%P.length]}})}const E=[["Read schema and 14 migrations","1.4s"],["Plan the split into accounts and profiles","4.7s"],["Write migration 0142 for Postgres 16","0.6s"],["Dry run on staging",""],["Open a pull request for review",""]];function H(){const[n,i]=p.useState(!1),[a,r]=p.useState(""),[s,l]=p.useState(["Use Postgres 16 syntax – prod isn’t on 17 yet"]);return e.jsxs("div",{className:"local-agent-steering",children:[e.jsx("style",{children:G}),e.jsxs("div",{className:"surface",children:[e.jsxs("div",{className:"line",children:[e.jsx(C,{size:"1.1em",color:"#73bcff"}),e.jsxs("div",{className:"fill",children:[e.jsx("b",{children:"Migrate users table"}),e.jsx("br",{}),e.jsx("small",{children:"Opus 5.5 · Step 3 of 5"})]}),e.jsx(F,{}),n?"Paused":"Running"," · 2m 11s"," ",e.jsx("button",{type:"button","aria-label":n?"Resume":"Pause",onClick:()=>i(!n),children:n?e.jsx(S,{size:"1em"}):e.jsx(A,{size:"1em"})})]}),e.jsx("div",{className:"rail foot",children:E.map(([o,t],c)=>e.jsxs("div",{children:[e.jsxs("div",{className:"line item",children:[e.jsx("span",{className:"point "+(c>=2?"pending":""),children:c<2&&e.jsx(z,{size:"1em"})}),e.jsx("span",{className:c>2?"fade":"",children:o}),e.jsx("small",{className:"end",children:t})]}),c===2&&s.map((d,g)=>e.jsxs("div",{className:"panel line",children:["↳ ",d,e.jsx("small",{className:"end blue",children:n?"Queued":"✓ Picked up"})]},g))]},o))}),e.jsxs("form",{className:"line foot",onSubmit:o=>{o.preventDefault(),a.trim()&&(l([...s,a]),r(""))},children:[e.jsx("input",{className:"fill",placeholder:"Steer the agent…","aria-label":"Instruction",value:a,onChange:o=>r(o.target.value)}),e.jsx("button",{type:"button","data-submit":!0,"aria-label":"Send instruction",className:"chip",disabled:!a.trim(),children:e.jsx(T,{size:"1.2em"})})]})]})]})}const G='.local-agent-steering { width:100%; max-width:434px; margin:auto; container-type:inline-size; font:500 12px/1.4 "Inter Variable",Inter,Arial,sans-serif; letter-spacing:-.022em;color:#ececef; color-scheme:dark;text-align:left; --line:#343438;--shade:#2b2b2e;--gray:#a0a0a6;--blue:#57b3ff; --green:#64d991;--orange:#ffb347;--red:#f37077; *{box-sizing:border-box; min-width:0} .surface{background:#1d1d20; border-radius:1em;padding:1em;border:1px solid #29292d;overflow-wrap:anywhere} button,input,select,textarea{font:inherit;letter-spacing:inherit;color:inherit;border:none;background:transparent;padding:0;text-align:inherit} button,select{cursor:pointer;border-radius:.45em} button:enabled:hover,button[aria-pressed=true]{background-color:#ffffff12;color:white} button:disabled{opacity:.52} button:focus-visible,input:focus-visible{outline:2px solid var(--blue)} input:not([type=checkbox]),textarea,select{background:var(--shade); padding:.45em .7em; border-radius:.5em} svg{flex-shrink:0} b,strong{font-weight:620} small{font-size:.87em;color:var(--gray)} .line{display:flex; align-items:center;gap:.6em} .fill{flex:1} .end{margin-left:auto} .fade{color:var(--gray)} .blue{color:var(--blue)} .chip,code,kbd{display:inline-flex;align-items:center;gap:.4em;padding:.2em .5em;border-radius:.4em;background:var(--shade);font-size:.88em} .cta,.cta:enabled:hover{background:#f2f2f3;color:#151518;padding:.5em .85em;font-weight:600} .panel{background:#232326;padding:.85em;border:1px solid #29292d;border-radius:.8em} .item{width:100%;padding:.45em .2em} .foot{border-top:1px solid var(--line);margin-top:.8em;padding-top:.85em} .meter i{display:block;height:100%;border-radius:inherit} .cols{display:grid;grid-template-columns:repeat(var(--columns,3),minmax(0,1fr));gap:.8em} .mark{display:inline-block;flex-shrink:0;width:.68em;height:.68em;border-radius:2px;background:currentColor} @container (max-width:440px){ .surface{font-size:min(12px,4cqw);padding:.8em} .line{gap:.4em} .cols{gap:.4em} } .rail{position:relative;} .rail:before{content:"";position:absolute;left:.58em;top:1em;bottom:1em;border-left:1px solid #398cc7;pointer-events:none}.rail .point{display:grid;place-items:center;width:1.25em;height:1.25em;border-radius:50%;flex:none;background:#203d55;color:#64baff;z-index:1}.rail .pending{background:#1d1d20;border:1px dashed #838388}.rail:before{top:2em}.rail .panel{margin-left:2em;font-size:.93em} }';u("b",Object.freeze(Object.defineProperty({__proto__:null,default:H},Symbol.toStringTag,{value:"Module"})));const w=["#44adff","#b282ff","#f451a5","#ffad4f","#3bcbba","#65d593","#f77961","#8e97ff"];function Q({i:n=0}){return e.jsx("span",{className:"mark",style:{color:w[n%w.length]}})}function K({children:n,close:i}){return e.jsxs("div",{className:"foot line",role:"status",children:[e.jsx("span",{className:"fill",children:n}),e.jsx("button",{type:"button","aria-label":"Close details",onClick:i,children:e.jsx(k,{size:"1.2em"})})]})}const j=[["Working","24h 28m","54"],["Tool calls","6h 12m","14"],["Waiting on you","10h 41m","24"],["Idle","3h 39m","8"]];function U(){const[n,i]=p.useState(-1);return e.jsxs("div",{className:"local-agent-time-split",children:[e.jsx("style",{children:J}),e.jsxs("div",{className:"surface",children:[e.jsxs("div",{className:"line head",children:[e.jsx(R,{size:"1.2em",color:"#c082ff"}),e.jsx("b",{children:"Support agent this week"}),e.jsx("button",{type:"button",className:"chip end",onClick:()=>i(n<0?0:-1),children:"Open →"})]}),e.jsxs("div",{className:"panel",children:[e.jsxs("div",{className:"line wrap",children:[e.jsx("b",{style:{fontSize:"1.4em"},children:"45h 00m"}),e.jsx("span",{className:"fill"}),j.map(([a],r)=>e.jsxs("button",{type:"button",onClick:()=>i(r),children:[e.jsx(Q,{i:r})," ",e.jsx("small",{children:a})]},a))]}),e.jsx("div",{className:"ticks",children:Array.from({length:60},(a,r)=>e.jsx("i",{style:{background:w[r<32?0:r<41?1:r<55?2:3]}},r))}),e.jsx("div",{className:"cols",style:{"--columns":4},children:j.map(([a,r,s],l)=>e.jsxs("button",{type:"button",style:{borderLeft:"2px solid "+w[l],paddingLeft:".6em"},onClick:()=>i(l),children:[e.jsx("b",{children:r}),e.jsx("br",{}),e.jsxs("small",{children:[s,"%"]})]},a))})]}),n>=0&&e.jsxs(K,{close:()=>i(-1),children:[j[n][0]," · ",j[n][1]," of 45 hours (",j[n][2],"%)"]})]})]})}const J=`.local-agent-time-split {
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
`;u("c",Object.freeze(Object.defineProperty({__proto__:null,default:U},Symbol.toStringTag,{value:"Module"})));const W=[["Lead","#64c6ff",0,7,"Plan","Locate the checkout entry point."],["Coder","#48dbaf",7,19,"Patch","Apply tax after the discount."],["Tester","#ffc266",19,26,"Tests","Run 28 cart tests and verify rounding."],["Review","#f48caa",26,33,"Diff","Check the change against the brief."],["Docs","#b49afa",33,40,"Notes","Update the checkout release notes."]];function X(){const[n,i]=p.useState(1),[a,r,s,l,,o]=W[n];return e.jsxs("section",{className:"timing-trace",children:[e.jsx("style",{children:Y}),e.jsxs("div",{className:"timing-wrap",children:[e.jsxs("header",{children:[e.jsx($,{size:18,color:"#64c6ff"}),"Fix the cart total ",e.jsx("small",{children:"5 agents · 40s"})]}),e.jsx("div",{className:"timing-axis",children:[0,10,20,30,40].map(t=>e.jsxs("span",{children:[t,"s"]},t))}),e.jsx("div",{className:"timing-lanes",children:W.map(([t,c,d,g,f],N)=>e.jsxs("button",{type:"button","aria-pressed":N===n,onClick:()=>i(N),style:{"--signal":c},children:[e.jsx("b",{children:t}),e.jsx("span",{className:"signal",children:e.jsx("span",{className:"pulse",style:{left:d*2.5+"%",width:(g-d)*2.5+"%"},children:e.jsx("span",{children:f})})}),e.jsxs("small",{children:[g-d,"s"]})]},t))}),e.jsxs("footer",{"aria-live":"polite",children:[e.jsxs("div",{style:{color:r},children:[a," ",e.jsxs("span",{children:[s,"s ",e.jsx(M,{size:13})," ",l,"s"]})]}),o]})]})]})}const Y=`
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
`;u("d",Object.freeze(Object.defineProperty({__proto__:null,default:X},Symbol.toStringTag,{value:"Module"})));function Z({children:n,color:i="#b5b5bb"}){return e.jsx("span",{className:"chip",style:{color:i,background:i+"1a"},children:n})}const ee=[["Read the bug report","8s","Reviewed the issue and stack trace"],["Reproduce the crash","34s","Confirmed on an empty cart"],["Patch the checkout form","24s","Found the empty-cart case"],["Write the release note","","Document the empty cart guard"],["Open a pull request","","Request review from the checkout team"]];function ne(){const[n,i]=p.useState(2),[a,r]=p.useState(!1);return e.jsxs("div",{className:"local-agent-trail",children:[e.jsx("style",{children:ie}),e.jsxs("div",{className:"surface",children:[e.jsxs("div",{className:"line head",children:[e.jsx("b",{children:"Fix the checkout crash"}),e.jsx("span",{className:"end chip",children:"✳ Claude Code"}),e.jsxs("span",{className:"fade",children:[a?5:2,"/5"]})]}),e.jsx("div",{className:"rail",children:ee.map(([s,l,o],t)=>e.jsxs("div",{children:[e.jsxs("button",{type:"button",className:"line item "+(n!==t?"fade":""),onClick:()=>i(n===t?-1:t),children:[e.jsx("span",{className:"point "+(t>=2&&!a?"pending":""),children:(t<2||a)&&e.jsx(z,{size:"1em"})}),e.jsx(_,{size:".9em"}),e.jsx("span",{className:"fill",children:s}),t===2&&!a&&e.jsx("small",{className:"blue",children:"Editing"}),t===4&&!a&&e.jsx(Z,{color:"#ffb347",children:"Approval"}),e.jsx("small",{children:l})]}),n===t&&e.jsxs("div",{className:"sub",children:[o,t===2&&e.jsxs(e.Fragment,{children:[e.jsx("small",{className:"end",children:" cart.ts:142"}),e.jsxs("div",{children:["Added a guard and 2 tests ",e.jsx("small",{children:"+18 −3"})]})]}),t===4&&e.jsx("button",{type:"button",className:"chip",onClick:()=>r(!a),children:a?"Reset":"Approve"})]})]},s))})]})]})}const ie='.local-agent-trail { width:100%; max-width:474px; margin:auto; container-type:inline-size; font:500 16px/1.4 "Inter Variable",Inter,Arial,sans-serif; letter-spacing:-.022em;color:#ececef; color-scheme:dark;text-align:left; --line:#343438;--shade:#2b2b2e;--gray:#a0a0a6;--blue:#57b3ff; --green:#64d991;--orange:#ffb347;--red:#f37077; *{box-sizing:border-box; min-width:0} .surface{background:#1d1d20; border-radius:1em;padding:1em;border:1px solid #29292d;overflow-wrap:anywhere} button,input,select,textarea{font:inherit;letter-spacing:inherit;color:inherit;border:none;background:transparent;padding:0;text-align:inherit} button,select{cursor:pointer;border-radius:.45em} button:enabled:hover,button[aria-pressed=true]{background-color:#ffffff12;color:white} button:disabled{opacity:.52} button:focus-visible,input:focus-visible{outline:2px solid var(--blue)} input:not([type=checkbox]),textarea,select{background:var(--shade); padding:.45em .7em; border-radius:.5em} svg{flex-shrink:0} b,strong{font-weight:620} small{font-size:.87em;color:var(--gray)} .line{display:flex; align-items:center;gap:.6em} .fill{flex:1} .end{margin-left:auto} .fade{color:var(--gray)} .blue{color:var(--blue)} .chip,code,kbd{display:inline-flex;align-items:center;gap:.4em;padding:.2em .5em;border-radius:.4em;background:var(--shade);font-size:.88em} .cta,.cta:enabled:hover{background:#f2f2f3;color:#151518;padding:.5em .85em;font-weight:600} .item{width:100%;padding:.45em .2em} .head{margin-bottom:.85em} .meter i{display:block;height:100%;border-radius:inherit} .cols{display:grid;grid-template-columns:repeat(var(--columns,3),minmax(0,1fr));gap:.8em} @container (max-width:440px){ .surface{font-size:min(16px,4cqw);padding:.8em} .line{gap:.4em} .cols{gap:.4em} } .rail{position:relative;} .rail:before{content:"";position:absolute;left:.58em;top:1em;bottom:1em;border-left:1px solid #398cc7;pointer-events:none}.rail .point{display:grid;place-items:center;width:1.25em;height:1.25em;border-radius:50%;flex:none;background:#203d55;color:#64baff;z-index:1}.rail .pending{background:#1d1d20;border:1px dashed #838388}.sub{margin-left:1.3em;padding-left:1.3em;line-height:2;color:var(--gray);font-size:.9em;border-left:1px solid var(--line)} }';u("e",Object.freeze(Object.defineProperty({__proto__:null,default:ne},Symbol.toStringTag,{value:"Module"})));const h=["#44adff","#b282ff","#f451a5","#ffad4f","#3bcbba","#65d593","#f77961","#8e97ff"];function ae({children:n,color:i="#b5b5bb"}){return e.jsx("span",{className:"chip",style:{color:i,background:i+"1a"},children:n})}function te({i:n=0}){return e.jsx("span",{className:"mark",style:{color:h[n%h.length]}})}function re({children:n,close:i}){return e.jsxs("div",{className:"foot line",role:"status",children:[e.jsx("span",{className:"fill",children:n}),e.jsx("button",{type:"button","aria-label":"Close details",onClick:i,children:e.jsx(k,{size:"1.2em"})})]})}const x=[{name:"Orchestrator",model:"Opus 5.5",description:"Launch the new pricing page by Friday",status:"Running",x:50,y:13,width:31,info:"$1.16 · 48s · 3 subagents"},{name:"Researcher",model:"Sonnet 5.5",description:"Compare the pricing of five competitors",status:"Running",x:16,y:45,width:31,info:"$0.21 · 42s · 2 subagents"},{name:"Writer",model:"Sonnet 5.5",description:"Write the copy for the three plans",status:"Needs you",x:50,y:45,width:31,info:"Confirm the annual discount"},{name:"Coder",model:"GPT-5",description:"Build the page and wire up checkout",status:"Running",x:84,y:45,width:31,info:"$0.23 · 32s · 1 subagent"},{name:"Scraper",model:"Gemini Flash",description:"Read Linear, Notion and three more",status:"",x:20,y:70,width:30,info:"$0.03 · 22s"},{name:"Analyst",model:"Sonnet 5.5",description:"Summarize reviews that mention price",status:"Done",x:20,y:92,width:30,info:"$0.08 · 21s"},{name:"Tester",model:"GPT-5 mini",description:"Write and run the checkout tests",status:"Running",x:84,y:70,width:31,info:"$0.02 · 20s"}],se=[[0,1],[0,2],[0,3],[1,4],[4,5],[3,6]];function oe(){const[n,i]=p.useState(-1);return e.jsxs("div",{className:"local-agent-tree",children:[e.jsx("style",{children:le}),e.jsxs("div",{className:"surface",children:[e.jsxs("div",{className:"line head",children:[e.jsx("b",{children:"✦　Agents"}),e.jsx("small",{className:"end",children:"7 agents　 4 running　 1 needs you　 $1.16"})]}),e.jsxs("div",{className:"diagram",children:[e.jsx("svg",{"aria-hidden":"true",className:"edges",width:"100%",height:"100%",viewBox:"0 0 100 100",preserveAspectRatio:"none",children:se.map(([a,r,s=0],l)=>{const o=x[a],t=x[r],c=(o.y+t.y)/2,d=(o.x+t.x)/2,g=Math.abs(o.y-t.y)>20?"M"+o.x+" "+o.y+" V"+c+" H"+t.x+" V"+t.y:"M"+o.x+" "+o.y+" H"+d+" V"+t.y+" H"+t.x;return e.jsx("path",{d:g,fill:"none",stroke:n===a||n===r?h[s%8]:n<0?h[s%8]+"77":"#343438",vectorEffect:"non-scaling-stroke",strokeWidth:n===a||n===r?1.5:.8,strokeLinejoin:"round"},l)})}),x.map(({name:a,model:r,description:s,status:l,x:o,y:t,width:c},d)=>e.jsxs("button",{type:"button",className:"node",style:{left:o+"%",top:t+"%",width:c+"%"},onClick:()=>{i(n===d?-1:d)},"aria-pressed":n===d,children:[e.jsxs("div",{className:"line",children:[e.jsx(te,{i:d}),e.jsxs("div",{className:"fill",children:[e.jsx("b",{children:a}),r&&e.jsx("small",{children:r})]}),l&&e.jsx(ae,{color:/Working|Running|Calling|Sorting|Active/.test(l)?h[0]:/Done|Pass/.test(l)?h[5]:/Needs|Review|Blocking|Waiting/.test(l)?h[3]:"#acacb2",children:l})]}),s&&e.jsx("div",{className:"desc",children:s})]},d))]}),n>=0&&e.jsxs(re,{close:()=>i(-1),children:[e.jsx("b",{children:x[n].name})," ·"," ",x[n].info||x[n].description||x[n].model," "]})]})]})}const le=`.local-agent-tree {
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
`;u("f",Object.freeze(Object.defineProperty({__proto__:null,default:oe},Symbol.toStringTag,{value:"Module"})));const y=["#44adff","#b282ff","#f451a5","#ffad4f","#3bcbba","#65d593","#f77961","#8e97ff"];function de({children:n,color:i="#b5b5bb"}){return e.jsx("span",{className:"chip",style:{color:i,background:i+"1a"},children:n})}function ce({i:n=0}){return e.jsx("span",{className:"mark",style:{color:y[n%y.length]}})}function me({children:n,close:i}){return e.jsxs("div",{className:"foot line",role:"status",children:[e.jsx("span",{className:"fill",children:n}),e.jsx("button",{type:"button","aria-label":"Close details",onClick:i,children:e.jsx(k,{size:"1.2em"})})]})}const v=[{name:"Ryan Brooks",model:"",description:"Find 30 minutes with Marc next week and send him the Q4 budget before we meet.",status:"",x:13,y:24,width:26,info:"Request received at 10:04 AM"},{name:"Assistant",model:"Works in your Google account",description:`Booking Tue 10:30 – 11:00
Checking Marc’s calendar
Reading budget-q4.xlsx`,status:"Working",x:49,y:24,width:38,info:"Calendar is free from 10:30 AM to 11 AM"},{name:"Uploaded files",model:"3 files",description:`budget-q4.xlsx　48 KB
kickoff-brief.docx　8 pages
vendor-contract.pdf　12 pages`,status:"",x:86,y:24,width:28,info:"Matched Q4 budget in the uploaded files"},{name:"Gmail",model:"Read · send",description:"Sent the weekly digest",status:"Ready",x:16,y:81,width:32,info:"Last sent 2 hours ago"},{name:"Google Calendar",model:"Read · book",description:"Booking Tue 10:30 – 11:00",status:"Calling",x:50,y:81,width:31,info:"Checking both calendars for conflicts"},{name:"Google Drive",model:"Read · share",description:"Found the Q3 report",status:"Ready",x:84,y:81,width:32,info:"Last used Monday"}],pe=[[0,1],[1,2],[1,3],[1,4],[1,5]];function ge(){const[n,i]=p.useState(-1);return e.jsxs("div",{className:"local-agent-workbench",children:[e.jsx("style",{children:fe}),e.jsxs("div",{className:"surface",children:[e.jsxs("div",{className:"diagram",children:[e.jsx("svg",{"aria-hidden":"true",className:"edges",width:"100%",height:"100%",viewBox:"0 0 100 100",preserveAspectRatio:"none",children:pe.map(([a,r,s=0],l)=>{const o=v[a],t=v[r],c=(o.y+t.y)/2,d=(o.x+t.x)/2,g=Math.abs(o.y-t.y)>20?"M"+o.x+" "+o.y+" V"+c+" H"+t.x+" V"+t.y:"M"+o.x+" "+o.y+" H"+d+" V"+t.y+" H"+t.x;return e.jsx("path",{d:g,fill:"none",stroke:n===a||n===r?y[s%8]:n<0?y[s%8]+"77":"#343438",vectorEffect:"non-scaling-stroke",strokeWidth:n===a||n===r?1.5:.8,strokeLinejoin:"round"},l)})}),v.map(({name:a,model:r,description:s,status:l,x:o,y:t,width:c},d)=>e.jsxs("button",{type:"button",className:"node",style:{left:o+"%",top:t+"%",width:c+"%"},onClick:()=>{i(n===d?-1:d)},"aria-pressed":n===d,children:[e.jsxs("div",{className:"line",children:[e.jsx(ce,{i:d}),e.jsxs("div",{className:"fill",children:[e.jsx("b",{children:a}),r&&e.jsx("small",{children:r})]}),l&&e.jsx(de,{color:/Working|Running|Calling|Sorting|Active/.test(l)?y[0]:/Done|Pass/.test(l)?y[5]:/Needs|Review|Blocking|Waiting/.test(l)?y[3]:"#acacb2",children:l})]}),s&&e.jsx("div",{className:"desc",children:s})]},d))]}),n>=0&&e.jsxs(me,{close:()=>i(-1),children:[e.jsx("b",{children:v[n].name})," ·"," ",v[n].info||v[n].description||v[n].model," "]})]})]})}const fe=`.local-agent-workbench {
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
`;u("g",Object.freeze(Object.defineProperty({__proto__:null,default:ge},Symbol.toStringTag,{value:"Module"})));const ue=["#44adff","#b282ff","#f451a5","#ffad4f","#3bcbba","#65d593","#f77961","#8e97ff"];function be({children:n,color:i="#b5b5bb"}){return e.jsx("span",{className:"chip",style:{color:i,background:i+"1a"},children:n})}function he({children:n,close:i}){return e.jsxs("div",{className:"foot line",role:"status",children:[e.jsx("span",{className:"fill",children:n}),e.jsx("button",{type:"button","aria-label":"Close details",onClick:i,children:e.jsx(k,{size:"1.2em"})})]})}function xe(){const[n,i]=p.useState(!1),[a,r]=p.useState("");return e.jsxs("div",{className:"local-approval-card",children:[e.jsx("style",{children:ye}),e.jsx("div",{className:"surface",children:e.jsxs("div",{tabIndex:0,onKeyDown:s=>{!a&&s.key==="Escape"&&r("Denied"),!a&&s.ctrlKey&&s.key==="Enter"&&r("Approved")},children:[e.jsxs("div",{className:"line wrap",children:[e.jsx(D,{className:"panel",size:"2.6em"}),e.jsxs("div",{className:"fill",children:[e.jsx("b",{children:"Send campaign email"}),e.jsx("div",{className:"fade",children:"October product update · Newsletter"})]}),e.jsx(be,{color:"#ffcd43",children:"Medium risk"})]}),e.jsxs("div",{className:"foot line wrap",children:[e.jsx("div",{style:{paddingLeft:".45em"},children:["M","J","S","A"].map((s,l)=>e.jsx("span",{className:"avatar",style:{background:ue[[1,0,3,5][l]]+"55"},children:s},s))}),"Mia, Jonas, Sara, Alex ",e.jsx("span",{className:"fade",children:"+38 more"})]}),e.jsxs("div",{className:"fields",children:[e.jsx("span",{className:"fade",children:"Subject"}),"What’s new in October",e.jsx("span",{className:"fade",children:"Send"}),"Today, 9:00 AM"]}),a?e.jsxs(he,{close:()=>r(""),children:[a," ",n&&a==="Approved"?"· Always allow":""]}):e.jsxs("div",{className:"foot line wrap",children:[e.jsxs("label",{className:"line fade",children:[e.jsx("input",{type:"checkbox",checked:n,onChange:s=>i(s.target.checked)}),"Always allow this action"]}),e.jsxs("button",{type:"button",className:"end",onClick:()=>r("Denied"),children:["Deny ",e.jsx("kbd",{children:"Esc"})]}),e.jsxs("button",{type:"button",className:"cta",onClick:()=>r("Approved"),children:["Approve ",e.jsx("kbd",{children:"Ctrl ↵"})]})]})]})})]})}const ye=`.local-approval-card {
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
`;u("h",Object.freeze(Object.defineProperty({__proto__:null,default:xe},Symbol.toStringTag,{value:"Module"})))})}}));
