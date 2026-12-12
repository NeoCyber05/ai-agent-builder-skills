System.register(["./runtime.js"],(function(u,Q){"use strict";var x,e,h,b,f,w;return{setters:[m=>{x=m.r,e=m.j,h=m.R,b=m.a8,f=m.a9,w=m.aa}],execute:(function(){const m=`.demo-decision-tree {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 610px;
  width: 100%;
  margin: auto;
  color: #ededee;
  font:
    500 11px/1.45 "Inter Variable",
    Inter,
    system-ui,
    sans-serif;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  text-align: left;
  & * {
    box-sizing: border-box;
  }
  & :is(button, input, select, textarea) {
    font: inherit;
    color: inherit;
    letter-spacing: inherit;
    border: 0;
    background: transparent;
    border-radius: 6px;
    padding: 4px 7px;
    min-width: 0;
  }
  & button {
    text-align: inherit;
    cursor: pointer;
    transition: background 0.15s;
  }
  & button:hover,
  & button[aria-pressed="true"] {
    background-color: #ffffff14;
    color: white;
  }
  & button:disabled {
    opacity: 0.45;
    cursor: default;
  }
  & small {
    color: #a3a3aa;
    font-size: 0.9em;
  }
  & b {
    font-weight: 620;
  }
  & svg {
    flex-shrink: 0;
  }
  & .row {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
  }
  & .grow {
    flex: 1;
    min-width: 0;
  }
  & .stack {
    display: flex;
    flex-direction: column;
    gap: 7px;
  }
  & .tile {
    border-radius: 8px;
    background: #272729;
    border: 1px solid #313134;
    padding: 9px;
  }
  & .mute {
    color: #9f9fa4;
  }
  & .warn {
    color: #ffb455;
  }
  & .blue {
    color: #59adff;
  }
  & .node {
    padding: 10px;
    border: 1px solid #303034;
    border-radius: 9px;
    background: #1c1c1f;
    box-shadow: 0 2px 3px #0002;
  }

  @container (max-width:460px) {
    & .panel {
      padding: 10px;
    }
    & .row {
      gap: 5px;
    }
    & .mobile-stack {
      grid-template-columns: 1fr;
      display: grid;
    }
    & .wide {
      display: none;
    }
  }
}
`;function y({paths:r}){return e.jsx("svg",{"aria-hidden":"true",viewBox:"0 0 100 100",preserveAspectRatio:"none",style:{position:"absolute",inset:0,width:"100%",height:"100%",zIndex:-1},children:r.map(([t,a,n,o,d="#388ad2",s=1],i)=>e.jsx("path",{d:`M${t} ${a} C${(t+n)/2} ${a},${(t+n)/2} ${o},${n} ${o}`,vectorEffect:"non-scaling-stroke",stroke:d,strokeWidth:s,fill:"none"},i))})}function z(){const[r,t]=x.useState(0),[a,n]=x.useState(""),o=["Offer 15% instead","Ask the VP","Accept 25%"],d=[["Only with 2 years · $71.4k","One year · renews at full price"],["Send the call notes","Share usage and margin"],["$63k a year · needs sign-off"]];return e.jsxs("div",{className:"demo-decision-tree",children:[e.jsx("style",{children:m}),e.jsxs("div",{className:"stack",children:[e.jsxs("b",{children:["⚯　Decisions　",e.jsx("small",{children:"2 waiting for you"})]}),e.jsxs("div",{className:"row mobile-stack",style:{gap:22,position:"relative",isolation:"isolate",minHeight:260},children:[e.jsx(y,{paths:[[24,50,44,30],[24,50,44,50],[24,50,44,70],[50,30+r*20,84,50]]}),e.jsxs("div",{className:"node grow",children:[e.jsx("span",{className:"warn",children:"Medium risk"}),e.jsx("p",{children:"Sales agent"}),e.jsx("b",{children:"Acme wants 25% off their $84k renewal or they’ll switch. How should I respond?"}),e.jsx("p",{className:"mute",children:"Renewal in 9 days · 212 seats"})]}),e.jsxs("div",{className:"stack grow",children:[o.map((s,i)=>e.jsxs("button",{className:"node","aria-pressed":r===i,onClick:()=>t(i),children:[i+1,"　",s,!i&&e.jsx("div",{className:"blue",children:"Agent’s pick"})]},s)),e.jsx("input",{placeholder:"4　Other…",onKeyDown:s=>s.key==="Enter"&&n(s.target.value)})]}),e.jsxs("div",{className:"stack grow",children:[e.jsx("small",{children:["Tie it to a longer contract?","What should I send?","Approval"][r]}),d[r].map(s=>e.jsx("button",{className:"tile",onClick:()=>n(s),children:s},s))]})]}),e.jsx("small",{children:a?"Selected · "+a:"Pick a branch, then a response"})]})]})}u("d",Object.freeze(Object.defineProperty({__proto__:null,default:z},Symbol.toStringTag,{value:"Module"})));const N=`.demo-deep-research-progress {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 580px;
  width: 100%;
  margin: auto;
  color: #ededee;
  font:
    500 11px/1.45 "Inter Variable",
    Inter,
    system-ui,
    sans-serif;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  text-align: left;
  & * {
    box-sizing: border-box;
  }
  & :is(button, input, select, textarea) {
    font: inherit;
    color: inherit;
    letter-spacing: inherit;
    border: 0;
    background: transparent;
    border-radius: 6px;
    padding: 4px 7px;
    min-width: 0;
  }
  & button {
    text-align: inherit;
    cursor: pointer;
    transition: background 0.15s;
  }
  & button:hover,
  & button[aria-pressed="true"] {
    background-color: #ffffff14;
    color: white;
  }
  & button:disabled {
    opacity: 0.45;
    cursor: default;
  }
  & small {
    color: #a3a3aa;
    font-size: 0.9em;
  }
  & b {
    font-weight: 620;
  }
  & svg {
    flex-shrink: 0;
  }
  & .row {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
  }
  & .end {
    margin-left: auto;
  }
  & .grow {
    flex: 1;
    min-width: 0;
  }
  & .stack {
    display: flex;
    flex-direction: column;
    gap: 7px;
  }
  & .panel {
    border: 1px solid #2c2c30;
    background: #1d1d1f;
    border-radius: 13px;
    padding: 14px;
    box-shadow: 0 3px 8px #0001;
  }
  & .rule {
    border-top: 1px solid #353539;
    padding-top: 10px;
    margin-top: 10px;
  }
  & .grid {
    display: grid;
    gap: 8px;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  & .big {
    font-size: 1.65em;
    font-weight: 600;
  }
  & .node {
    padding: 10px;
    border: 1px solid #303034;
    border-radius: 9px;
    background: #1c1c1f;
    box-shadow: 0 2px 3px #0002;
  }

  @container (max-width:460px) {
    & .panel {
      padding: 10px;
    }
    & .row {
      gap: 5px;
    }
    & .mobile-stack {
      grid-template-columns: 1fr;
      display: grid;
    }
    & .wide {
      display: none;
    }
  }
}
`;function S({paths:r}){return e.jsx("svg",{"aria-hidden":"true",viewBox:"0 0 100 100",preserveAspectRatio:"none",style:{position:"absolute",inset:0,width:"100%",height:"100%",zIndex:-1},children:r.map(([t,a,n,o,d="#388ad2",s=1],i)=>e.jsx("path",{d:`M${t} ${a} C${(t+n)/2} ${a},${(t+n)/2} ${o},${n} ${o}`,vectorEffect:"non-scaling-stroke",stroke:d,strokeWidth:s,fill:"none"},i))})}function $(r,t,a=1e3){const[n,o]=h.useState(r),[d,s]=h.useState(!0);return h.useEffect(()=>{if(d&&n<t){const l=setTimeout(()=>o(n+1),a);return()=>clearTimeout(l)}},[n,d,t,a]),[n,e.jsx("button",{onClick:()=>{n===t&&o(0),s(n===t||!d)},children:n===t?"Replay":d?"Pause":"Resume"}),o]}function C(){const[r,t]=$(6,10,2500),[a,n]=x.useState(null),o=a??Math.min(9,r),d=Math.floor(r/2);return e.jsxs("div",{className:"demo-deep-research-progress",children:[e.jsx("style",{children:N}),e.jsxs("div",{className:"panel stack",children:[e.jsxs("div",{className:"row",children:[e.jsx("b",{children:"⠿　Research agent"}),e.jsx("small",{children:"Claude Opus 5.5"}),e.jsx("span",{className:"end",children:"1:26"}),t]}),e.jsxs("div",{className:"grid",style:{position:"relative",isolation:"isolate",gap:"8%"},children:[e.jsx(S,{paths:[[40,10+o*9,60,15+Math.floor(o/2)*18]]}),e.jsxs("div",{className:"stack",children:[e.jsx("small",{children:"Sources"}),["Agentforce pricing","Breeze agents and credits","Notion AI in Business","Agents in Linear","Fin’s price per resolution","Agentic pricing report","API pricing","Claude pricing","Customer support","Credit benchmarks"].map((s,i)=>e.jsxs("button",{"aria-pressed":o===i,onClick:()=>n(o===i?null:i),children:[i<r?"✓":"◌","　",s]},s))]}),e.jsxs("div",{className:"stack",children:[e.jsx("small",{children:"Report"}),["Pricing models in use","What the big platforms charge","Paying per outcome","Model costs and margins","What to recommend"].map((s,i)=>e.jsxs("button",{className:"node grow","aria-pressed":Math.floor(o/2)===i,onClick:()=>n(i*2),children:[i+1,"　",s,e.jsx("br",{}),e.jsx("small",{children:i<d?"✓ 520 words":i===d?"Writing…":"Waiting for sources"})]},s))]})]}),e.jsxs("div",{className:"rule",children:["Sources ",r,"/10　Citations ",r*2,"　Words ",d*520,d,"/5 sections"]})]})]})}u("a",Object.freeze(Object.defineProperty({__proto__:null,default:C},Symbol.toStringTag,{value:"Module"})));const M=`.demo-delegate-board {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 570px;
  width: 100%;
  margin: auto;
  color: #ededee;
  font:
    500 11px/1.45 "Inter Variable",
    Inter,
    system-ui,
    sans-serif;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  text-align: left;
  & * {
    box-sizing: border-box;
  }
  & :is(button, input, select, textarea) {
    font: inherit;
    color: inherit;
    letter-spacing: inherit;
    border: 0;
    background: transparent;
    border-radius: 6px;
    padding: 4px 7px;
    min-width: 0;
  }
  & button {
    text-align: inherit;
    cursor: pointer;
    transition: background 0.15s;
  }
  & button:hover,
  & button[aria-pressed="true"] {
    background-color: #ffffff14;
    color: white;
  }
  & button:disabled {
    opacity: 0.45;
    cursor: default;
  }
  & small {
    color: #a3a3aa;
    font-size: 0.9em;
  }
  & b {
    font-weight: 620;
  }
  & svg {
    flex-shrink: 0;
  }
  & .row {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
  }
  & .end {
    margin-left: auto;
  }
  & .grow {
    flex: 1;
    min-width: 0;
  }
  & .stack {
    display: flex;
    flex-direction: column;
    gap: 7px;
  }
  & .panel {
    border: 1px solid #2c2c30;
    background: #1d1d1f;
    border-radius: 13px;
    padding: 14px;
    box-shadow: 0 3px 8px #0001;
  }
  & .tile {
    border-radius: 8px;
    background: #272729;
    border: 1px solid #313134;
    padding: 9px;
  }
  & .rule {
    border-top: 1px solid #353539;
    padding-top: 10px;
    margin-top: 10px;
  }
  & .blue {
    color: #59adff;
  }
  & .node {
    padding: 10px;
    border: 1px solid #303034;
    border-radius: 9px;
    background: #1c1c1f;
    box-shadow: 0 2px 3px #0002;
  }

  @container (max-width:460px) {
    & .panel {
      padding: 10px;
    }
    & .row {
      gap: 5px;
    }
    & .mobile-stack {
      grid-template-columns: 1fr;
      display: grid;
    }
    & .wide {
      display: none;
    }
  }
}
`;function _(){const r=["Write release notes","Fix flaky checkout test","Summarize churn calls","Update pricing page","Clean up CRM duplicates"],t=[12,20,15,10,18],[a,n]=x.useState([-1,-1,-1,-1,-1]),[o,d]=x.useState(0);function s(i,l){n(a.map((p,c)=>i===c?l:p))}return e.jsxs("div",{className:"demo-delegate-board",children:[e.jsx("style",{children:M}),e.jsxs("div",{className:"panel stack",children:[e.jsxs("div",{className:"row",children:[e.jsx("b",{children:"✦　Delegate"}),e.jsx("small",{children:"Drag a task onto an agent"}),e.jsx("button",{className:"end",onClick:()=>{const i=[8,0,24,0];n(t.map(l=>{const p=i.indexOf(Math.min(...i));return i[p]+=l,p}))},children:"Auto ◉"})]}),e.jsxs("div",{className:"row rule",style:{alignItems:"stretch"},children:[e.jsxs("div",{className:"tile stack",style:{width:"37%"},children:["Unassigned　",a.filter(i=>i<0).length,r.map((i,l)=>a[l]<0&&e.jsxs("button",{className:"node",draggable:!0,onDragStart:p=>p.dataTransfer.setData("text/plain",String(l)),"aria-pressed":o===l,onClick:()=>d(l),children:[i,e.jsx("br",{}),e.jsxs("small",{children:["~",t[l]," min"]})]},i))]}),e.jsxs("div",{className:"stack grow",children:[e.jsx("small",{children:"Agents"}),["Researcher","Writer","Coder","Ops"].map((i,l)=>{const p=[8,0,24,0][l]+t.reduce((c,g,K)=>c+(a[K]===l?g:0),0);return e.jsxs("div",{className:"grow",onDragOver:c=>c.preventDefault(),onDrop:c=>s(Number(c.dataTransfer.getData("text/plain")),l),children:[e.jsxs("button",{className:"row",style:{width:"100%"},onClick:()=>s(o,l),children:["✦ ",i,e.jsx("small",{className:"end",children:p?p+" min queued":"Free"})]}),e.jsx("small",{children:["Competitor scan","","Refactor auth · Upgrade SDK",""][l]}),r.map((c,g)=>a[g]===l&&e.jsxs("button",{className:"blue",onClick:()=>s(g,-1),children:[c," ×"]},c))]},i)})]})]})]})]})}u("b",Object.freeze(Object.defineProperty({__proto__:null,default:_},Symbol.toStringTag,{value:"Module"})));const R=`.demo-diff-timeline {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 550px;
  width: 100%;
  margin: auto;
  color: #ededee;
  font:
    500 12px/1.45 "Inter Variable",
    Inter,
    system-ui,
    sans-serif;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  text-align: left;
  & * {
    box-sizing: border-box;
  }
  & :is(button, input, select, textarea) {
    font: inherit;
    color: inherit;
    letter-spacing: inherit;
    border: 0;
    background: transparent;
    border-radius: 6px;
    padding: 4px 7px;
    min-width: 0;
  }
  & button {
    text-align: inherit;
    cursor: pointer;
    transition: background 0.15s;
  }
  & button:hover,
  & button[aria-pressed="true"] {
    background-color: #ffffff14;
    color: white;
  }
  & button:disabled {
    opacity: 0.45;
    cursor: default;
  }
  & small {
    color: #a3a3aa;
    font-size: 0.9em;
  }
  & b {
    font-weight: 620;
  }
  & svg {
    flex-shrink: 0;
  }
  & .row {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
  }
  & .end {
    margin-left: auto;
  }
  & .grow {
    flex: 1;
    min-width: 0;
  }
  & .stack {
    display: flex;
    flex-direction: column;
    gap: 7px;
  }
  & .panel {
    border: 1px solid #2c2c30;
    background: #1d1d1f;
    border-radius: 13px;
    padding: 14px;
    box-shadow: 0 3px 8px #0001;
  }
  & .ok {
    color: #68d79b;
  }
  & .bad {
    color: #ff8478;
  }
  & .clip {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  @container (max-width:460px) {
    & .panel {
      padding: 10px;
    }
    & .row {
      gap: 5px;
    }
    & .mobile-stack {
      grid-template-columns: 1fr;
      display: grid;
    }
    & .wide {
      display: none;
    }
  }
}
`;function T({value:r,color:t="#419dfa",height:a=6}){return e.jsx("div",{style:{height:a,background:"#ffffff11",borderRadius:4,overflow:"hidden"},children:e.jsx("div",{style:{width:Math.min(100,r)+"%",height:"100%",background:t,transition:"width .4s"}})})}function I(){const[r,t]=x.useState(1);return e.jsxs("div",{className:"demo-diff-timeline",children:[e.jsx("style",{children:R}),e.jsxs("div",{className:"panel stack",children:[e.jsxs("div",{className:"row",children:[e.jsx("b",{children:"⠿　Frontend agent · PR #214"}),e.jsx("b",{className:"end ok",children:"+222"}),e.jsx("b",{className:"bad",children:"−74"})]}),e.jsxs("small",{children:["Editing"," ",["app/page.tsx","components/landing-page.tsx","components/hero.tsx","components/pricing.tsx","lib/brand.ts","app/layout.tsx"][r]]}),e.jsxs("svg",{viewBox:"0 0 500 170",children:[[20,60,100,140].map(a=>e.jsx("path",{d:"M0 "+a+"h500",stroke:"#444",strokeDasharray:"2 4"},a)),["0,140 30,130 50,100 90,98 120,77 190,74 210,65 280,61 310,49 337,49 355,40","0,140 90,140 104,128 160,125 177,120 230,120 245,117 308,117 339,108 355,108"].map((a,n)=>e.jsx("polyline",{points:a,stroke:n?"salmon":"#70db9b",fill:"none",strokeWidth:"2"},a))]}),["app/page.tsx","components/landing-page.tsx","components/hero.tsx","components/pricing.tsx","lib/brand.ts","app/layout.tsx"].map((a,n)=>{let o=[36,74,70,26,16,0][n],d=[10,14,6,40,4,0][n];return e.jsxs("button",{className:"row","aria-pressed":r===n,onClick:()=>t(n),children:[e.jsx("span",{className:"grow clip",children:a}),e.jsx("div",{style:{width:"36%"},children:e.jsx(T,{value:o+d,color:"linear-gradient(90deg,#68be8c "+o*100/(o+d||1)+"%,salmon 0)"})}),e.jsxs("span",{className:"ok",children:["+",o]}),e.jsxs("span",{className:"bad",children:["−",d]})]},a)})]})]})}u("c",Object.freeze(Object.defineProperty({__proto__:null,default:I},Symbol.toStringTag,{value:"Module"})));function j({children:r,...t}){return e.jsx("div",{className:"r",...t,children:r})}function O({v:r,color:t="#46aaff"}){return e.jsx("div",{style:{height:5,borderRadius:10,background:"#8883",overflow:"hidden"},children:e.jsx("div",{style:{background:t,width:r+"%",height:"100%",transition:"width .3s"}})})}function D({onAction:r}){const[t,a]=x.useState([{name:"Q3 Report.pdf",size:154e4,pct:100},{name:"Product Demo.mp4",size:31e6,pct:0}]),[n,o]=x.useState(!1),d=s=>{const i=Array.from(s).map(l=>({name:l.name,size:l.size,pct:0}));a(l=>[...l,...i]),r?.(s)};return x.useEffect(()=>{if(!t.some(i=>i.pct<100&&i.size<=25e6))return;const s=setTimeout(()=>a(i=>i.map(l=>l.size>25e6?l:{...l,pct:Math.min(100,l.pct+8)})),160);return()=>clearTimeout(s)},[t]),e.jsxs("div",{className:"ex-dropzone",style:{width:"100%",maxWidth:450},children:[e.jsx("style",{children:`.ex-dropzone{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-dropzone *{box-sizing:border-box;min-width:0}
.ex-dropzone :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-dropzone :is(button,select,summary){cursor:pointer}
.ex-dropzone button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-dropzone button:hover,.ex-dropzone button[aria-pressed=true]{background:#8883}
.ex-dropzone button:disabled{opacity:.4;cursor:default}
.ex-dropzone .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-dropzone .primary:hover{opacity:.84}
.ex-dropzone .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-dropzone .r+.r{margin-top:9px}
.ex-dropzone .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-dropzone .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-dropzone .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-dropzone .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-dropzone .tabs button[aria-pressed=true],.ex-dropzone .tabs button:hover{color:inherit;background:#8883}
.ex-dropzone small,.ex-dropzone .quiet{color:var(--dim);font-weight:430}
.ex-dropzone small{font-size:11.5px}
.ex-dropzone .push{margin-left:auto}
.ex-dropzone .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-dropzone hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-dropzone progress{accent-color:var(--blue)}
.ex-dropzone :is(h2,h3,p){margin:0}
.ex-dropzone button svg{flex:none}
.ex-dropzone option{background:var(--plate)}
@container(max-width:620px){.ex-dropzone .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-dropzone .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-dropzone *{animation:none!important;transition:none!important}}
`}),e.jsxs("div",{className:"box",children:[e.jsxs("label",{style:{display:"grid",placeItems:"center",gap:8,padding:28,border:"2px dashed #8885",borderRadius:12,background:n?"#3baaff22":"",cursor:"pointer"},onDragOver:s=>{s.preventDefault(),o(!0)},onDragLeave:()=>o(!1),onDrop:s=>{s.preventDefault(),o(!1),d(s.dataTransfer.files)},children:[e.jsx(b,{size:28}),e.jsx("b",{children:"Drop files here or browse"}),e.jsx("small",{children:"Up to 25 MB each · local preview"}),e.jsx("input",{style:{width:"100%"},type:"file",multiple:!0,onChange:s=>d(s.target.files)})]}),t.map((s,i)=>e.jsxs("div",{children:[e.jsx("hr",{}),e.jsxs(j,{children:[e.jsx(f,{size:17}),e.jsxs("div",{children:[s.name,e.jsx("br",{}),e.jsxs("small",{children:[(s.size/1e6).toFixed(2)," MB"]})]}),e.jsx("span",{className:"push",children:s.size>25e6?"Too large":s.pct===100?"✓":s.pct+"%"}),e.jsx("button",{onClick:()=>a(t.filter((l,p)=>i!==p)),children:"×"})]}),s.size<=25e6&&s.pct<100&&e.jsx(O,{v:s.pct})]},i)),e.jsx("hr",{}),e.jsxs(j,{children:[t.filter(s=>s.pct===100).length," of ",t.length," ready",e.jsx("button",{className:"push",onClick:()=>a([]),children:"Clear"})]})]})]})}u("e",Object.freeze(Object.defineProperty({__proto__:null,default:D},Symbol.toStringTag,{value:"Module"})));function k({children:r,...t}){return e.jsx("div",{className:"r",...t,children:r})}function P({names:r,value:t,set:a}){return e.jsx("div",{className:"tabs",children:r.split("|").map((n,o)=>e.jsx("button",{"aria-pressed":o===t,onClick:()=>a(o),children:n},n))})}function A({v:r,color:t="#46aaff"}){return e.jsx("div",{style:{height:5,borderRadius:10,background:"#8883",overflow:"hidden"},children:e.jsx("div",{style:{background:t,width:r+"%",height:"100%",transition:"width .3s"}})})}function v({children:r,color:t="#64baff"}){return e.jsx("span",{style:{fontSize:"0.86em",borderRadius:5,padding:"3px 6px",background:t+"20",color:t},children:r})}function W({onAction:r}){const[t,a]=x.useState(0),[n,o]=x.useState(null),d=[[4.2,4.7],[28,34],[23,21]][t];return e.jsxs("div",{className:"ex-experiment-card",style:{width:"100%",maxWidth:380},children:[e.jsx("style",{children:`.ex-experiment-card{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-experiment-card *{box-sizing:border-box;min-width:0}
.ex-experiment-card :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-experiment-card :is(button,select,summary){cursor:pointer}
.ex-experiment-card button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-experiment-card button:hover,.ex-experiment-card button[aria-pressed=true]{background:#8883}
.ex-experiment-card button:disabled{opacity:.4;cursor:default}
.ex-experiment-card .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-experiment-card .primary:hover{opacity:.84}
.ex-experiment-card .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-experiment-card .r+.r{margin-top:9px}
.ex-experiment-card .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-experiment-card .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-experiment-card .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-experiment-card .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-experiment-card .tabs button[aria-pressed=true],.ex-experiment-card .tabs button:hover{color:inherit;background:#8883}
.ex-experiment-card small,.ex-experiment-card .quiet{color:var(--dim);font-weight:430}
.ex-experiment-card small{font-size:11.5px}
.ex-experiment-card .push{margin-left:auto}
.ex-experiment-card .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-experiment-card hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-experiment-card progress{accent-color:var(--blue)}
.ex-experiment-card :is(h2,h3,p){margin:0}
.ex-experiment-card button svg{flex:none}
.ex-experiment-card option{background:var(--plate)}
@container(max-width:620px){.ex-experiment-card .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-experiment-card .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-experiment-card *{animation:none!important;transition:none!important}}
.ex-experiment-card .box{transition:box-shadow .3s}.ex-experiment-card .box:hover{box-shadow:0 12px 35px #0003}`}),e.jsxs("div",{className:"box",children:[e.jsxs(k,{children:[e.jsx(w,{size:22}),e.jsx("b",{children:"Signup button copy"}),e.jsx(v,{color:"#5dbd83",children:n||"Running"})]}),e.jsx("p",{style:{margin:"10px 0"},children:e.jsx("small",{children:"Day 9 of 14"})}),e.jsx(P,{names:"Conversion|Revenue|Bounce",value:t,set:a}),["Start free trial","Try it free"].map((s,i)=>e.jsxs("button",{style:{width:"100%",display:"block",marginTop:10,textAlign:"left"},onClick:()=>{o("Winner "+(i?"B":"A")),r?.(i)},children:[e.jsxs(k,{children:[e.jsx(v,{children:i?"B":"A"}),s,e.jsxs("span",{className:"push",children:[d[i],t===1?" USD":"%"]})]}),e.jsx("br",{}),e.jsx(A,{v:d[i]/Math.max(...d)*100,color:i?"#35a6ed":"#888"})]},s)),e.jsx("hr",{}),e.jsx("small",{children:"Pick a winner"})]})]})}u("f",Object.freeze(Object.defineProperty({__proto__:null,default:W},Symbol.toStringTag,{value:"Module"})));const B=`.demo-extraction-review {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 680px;
  width: 100%;
  margin: auto;
  color: #ededee;
  font:
    500 10px/1.45 "Inter Variable",
    Inter,
    system-ui,
    sans-serif;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  text-align: left;
  & * {
    box-sizing: border-box;
  }
  & :is(button, input, select, textarea) {
    font: inherit;
    color: inherit;
    letter-spacing: inherit;
    border: 0;
    background: transparent;
    border-radius: 6px;
    padding: 4px 7px;
    min-width: 0;
  }
  & button {
    text-align: inherit;
    cursor: pointer;
    transition: background 0.15s;
  }
  & button:hover,
  & button[aria-pressed="true"] {
    background-color: #ffffff14;
    color: white;
  }
  & button:disabled {
    opacity: 0.45;
    cursor: default;
  }
  & small {
    color: #a3a3aa;
    font-size: 0.9em;
  }
  & b {
    font-weight: 620;
  }
  & svg {
    flex-shrink: 0;
  }
  & .row {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
  }
  & .wrap {
    flex-wrap: wrap;
  }
  & .end {
    margin-left: auto;
  }
  & .grow {
    flex: 1;
    min-width: 0;
  }
  & .stack {
    display: flex;
    flex-direction: column;
    gap: 7px;
  }
  & .panel {
    border: 1px solid #2c2c30;
    background: #1d1d1f;
    border-radius: 13px;
    padding: 14px;
    box-shadow: 0 3px 8px #0001;
  }
  & .tile {
    border-radius: 8px;
    background: #272729;
    border: 1px solid #313134;
    padding: 9px;
  }
  & .tabs {
    display: flex;
    gap: 4px;
    flex-wrap: wrap;
    align-items: center;
  }
  & .node {
    padding: 10px;
    border: 1px solid #303034;
    border-radius: 9px;
    background: #1c1c1f;
    box-shadow: 0 2px 3px #0002;
  }

  @container (max-width:460px) {
    & .panel {
      padding: 10px;
    }
    & .row {
      gap: 5px;
    }
    & .mobile-stack {
      grid-template-columns: 1fr;
      display: grid;
    }
    & .wide {
      display: none;
    }
  }
}
`;function E({labels:r,value:t,onChange:a}){return e.jsx("div",{className:"tabs",children:r.map((n,o)=>e.jsx("button",{"aria-pressed":o===t,onClick:()=>a(o),children:n},n))})}function F({paths:r}){return e.jsx("svg",{"aria-hidden":"true",viewBox:"0 0 100 100",preserveAspectRatio:"none",style:{position:"absolute",inset:0,width:"100%",height:"100%",zIndex:-1},children:r.map(([t,a,n,o,d="#388ad2",s=1],i)=>e.jsx("path",{d:`M${t} ${a} C${(t+n)/2} ${a},${(t+n)/2} ${o},${n} ${o}`,vectorEffect:"non-scaling-stroke",stroke:d,strokeWidth:s,fill:"none"},i))})}function V(){const[r,t]=x.useState(0),[a,n]=x.useState(["vendor_id · V-1128 → V-1182","plan · Starter → Growth"]),[o,d]=x.useState(0),s=["order_id","product","issue","wants_refund","email","order_total","photo_attached"],i=[["48213","Glass lamp","damaged","true","sam@ortega.example","189.00","Not in input"],["20418","Desk","late","false","alex@acme.example","240.00","Not in input"],["29105","Monitor","damaged","true","mia@acme.example","300.00","Not in input"]][o],l=["#50b8ff","#b686ff","#46cba8","#ff9830","#ea5a98","#aaa","#aaa"];return e.jsxs("div",{className:"demo-extraction-review",children:[e.jsx("style",{children:B}),e.jsxs("div",{className:"stack",children:[e.jsx(E,{labels:["Broken lamp","Invoice INV-20418","Acme MSA v3"],value:o,onChange:d}),e.jsxs("div",{className:"row mobile-stack",style:{gap:"6%",isolation:"isolate",position:"relative"},children:[e.jsx(F,{paths:l.slice(0,5).map((p,c)=>[30,45+c*3,37,18+c*12,p,c===r?2:1])}),e.jsxs("div",{className:"grow node",children:[e.jsx("b",{children:"▣　Intercom"}),e.jsx("small",{children:"　Input"}),e.jsxs("div",{className:"tile",children:[e.jsxs("b",{children:["My order arrived ",i[2]]}),e.jsx("p",{children:"Sam Ortega · Order help · 2m ago"}),"Hey, my order"," ",i.slice(0,3).map((p,c)=>e.jsx("button",{style:{color:l[c]},"aria-pressed":r===c,onClick:()=>t(c),children:p},p)),"."," ",o===1?"When will it arrive?":"I’d like my money back please.",e.jsxs("p",{style:{color:l[4]},children:["Contact ",i[4]]})]})]}),e.jsxs("div",{className:"node grow stack",children:[e.jsx("b",{children:"⠿　Field extractor"}),e.jsx("small",{children:"Typed output · 5/7 from input"}),s.map((p,c)=>e.jsxs("button",{className:"row wrap","aria-pressed":r===c,onClick:()=>t(c),children:[e.jsx("span",{style:{color:l[c]},children:p}),e.jsx("span",{className:"end",children:i[c]})]},p))]}),e.jsxs("div",{className:"node grow stack",children:[e.jsx("small",{children:s[r]}),e.jsx("b",{children:i[r]}),"Where it came from",e.jsx("div",{className:"tile",children:r===6?"Unknown":r===5?"Orders":"Intercom · Order help"}),e.jsx("button",{onClick:()=>t((r+1)%7),children:"✓ Looks right"}),e.jsx("button",{onClick:()=>n([...a,s[r]+" · "+i[r]]),children:"⚐ Mark as wrong"})]})]}),e.jsxs("div",{className:"panel stack",children:[e.jsxs("b",{children:["Failure cases　",a.length]}),a.map((p,c)=>e.jsx("small",{children:p},c))]})]})]})}u("g",Object.freeze(Object.defineProperty({__proto__:null,default:V},Symbol.toStringTag,{value:"Module"})));const U=`.demo-fallback-chain {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 570px;
  width: 100%;
  margin: auto;
  color: #ededee;
  font:
    500 11px/1.45 "Inter Variable",
    Inter,
    system-ui,
    sans-serif;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  text-align: left;
  & * {
    box-sizing: border-box;
  }
  & :is(button, input, select, textarea) {
    font: inherit;
    color: inherit;
    letter-spacing: inherit;
    border: 0;
    background: transparent;
    border-radius: 6px;
    padding: 4px 7px;
    min-width: 0;
  }
  & button {
    text-align: inherit;
    cursor: pointer;
    transition: background 0.15s;
  }
  & button:hover,
  & button[aria-pressed="true"] {
    background-color: #ffffff14;
    color: white;
  }
  & button:disabled {
    opacity: 0.45;
    cursor: default;
  }
  & small {
    color: #a3a3aa;
    font-size: 0.9em;
  }
  & b {
    font-weight: 620;
  }
  & svg {
    flex-shrink: 0;
  }
  & .row {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
  }
  & .end {
    margin-left: auto;
  }
  & .grow {
    flex: 1;
    min-width: 0;
  }
  & .stack {
    display: flex;
    flex-direction: column;
    gap: 7px;
  }
  & .panel {
    border: 1px solid #2c2c30;
    background: #1d1d1f;
    border-radius: 13px;
    padding: 14px;
    box-shadow: 0 3px 8px #0001;
  }
  & .tile {
    border-radius: 8px;
    background: #272729;
    border: 1px solid #313134;
    padding: 9px;
  }

  @container (max-width:460px) {
    & .panel {
      padding: 10px;
    }
    & .row {
      gap: 5px;
    }
    & .mobile-stack {
      grid-template-columns: 1fr;
      display: grid;
    }
    & .wide {
      display: none;
    }
  }
}
`;function G({value:r,color:t="#419dfa",height:a=6}){return e.jsx("div",{style:{height:a,background:"#ffffff11",borderRadius:4,overflow:"hidden"},children:e.jsx("div",{style:{width:Math.min(100,r)+"%",height:"100%",background:t,transition:"width .4s"}})})}function q({paths:r}){return e.jsx("svg",{"aria-hidden":"true",viewBox:"0 0 100 100",preserveAspectRatio:"none",style:{position:"absolute",inset:0,width:"100%",height:"100%",zIndex:-1},children:r.map(([t,a,n,o,d="#388ad2",s=1],i)=>e.jsx("path",{d:`M${t} ${a} C${(t+n)/2} ${a},${(t+n)/2} ${o},${n} ${o}`,vectorEffect:"non-scaling-stroke",stroke:d,strokeWidth:s,fill:"none"},i))})}function H(r,t,a=1e3){const[n,o]=h.useState(r),[d,s]=h.useState(!0);return h.useEffect(()=>{if(d&&n<t){const l=setTimeout(()=>o(n+1),a);return()=>clearTimeout(l)}},[n,d,t,a]),[n,e.jsx("button",{onClick:()=>{n===t&&o(0),s(n===t||!d)},children:n===t?"Replay":d?"Pause":"Resume"}),o]}function L(){const[r,t]=H(0,3,2300);return e.jsxs("div",{className:"demo-fallback-chain",children:[e.jsx("style",{children:U}),e.jsxs("div",{className:"stack",children:[e.jsxs("div",{className:"row",children:[e.jsx("b",{children:"Summarize support ticket"}),e.jsxs("small",{className:"end",children:["Attempt ",Math.min(3,r+1)," of 4"]}),t]}),e.jsxs("div",{className:"panel row",style:{position:"relative",isolation:"isolate",gap:"7%"},children:[e.jsx(q,{paths:[0,1,2,3].flatMap(a=>[[15,50,32,15+23*a,a<Math.min(r,2)?"salmon":a===Math.min(r,2)?"#48abff":"#444"],[67,15+23*a,86,50,a===2&&r===3?"#68db98":"#444"]])}),e.jsx("div",{className:"tile wide",children:"Request"}),e.jsx("div",{className:"grow stack",children:["Claude Opus 5.5","GPT-6","Gemini 3.8 Pro","Grok 4"].map((a,n)=>e.jsxs("div",{className:"tile stack",children:[e.jsx("b",{children:a}),e.jsx("small",{children:n<r?["Timeout","Unavailable","Answered"][n]:n===r&&r!==3?"Trying…":"Waiting"}),e.jsx(G,{value:n<r?100:n===r&&r<3?36:0,color:n<r?n===2?"#64db94":"salmon":"#49aaff"})]},a))}),e.jsx("div",{className:"tile",children:r===3?"Answered":"Response"})]})]})]})}u("h",Object.freeze(Object.defineProperty({__proto__:null,default:L},Symbol.toStringTag,{value:"Module"})))})}}));
