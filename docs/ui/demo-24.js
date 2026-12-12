System.register(["./runtime.js"],(function(v,re){"use strict";var m,e,N,_,T;return{setters:[w=>{m=w.r,e=w.j,N=w.e,_=w.m,T=w.a8}],execute:(function(){const w=`.demo-running-now {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 510px;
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
  & .rule {
    border-top: 1px solid #353539;
    padding-top: 10px;
    margin-top: 10px;
  }
  & .ok {
    color: #68d79b;
  }
  & .warn {
    color: #ffb455;
  }
  & .strong {
    background: #eee;
    color: #17171a;
    font-weight: 600;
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
`;function A(){const[r,t]=m.useState(!0),[a,o]=m.useState([1,2,1,0,1]),[d,x]=m.useState(!1),[l,i]=m.useState(!1);return e.jsxs("div",{className:"demo-running-now",children:[e.jsx("style",{children:w}),e.jsxs("div",{className:"stack",children:[e.jsxs("div",{className:"panel row",children:[e.jsx("b",{children:"◩　Acme / Agents"}),e.jsxs("button",{className:"end","aria-expanded":r,onClick:()=>t(!r),children:["◉ ",a.filter(s=>s===1).length," running　·",a.includes(2)?"1 needs you":"All clear"," ",r?"⌃":"⌄"]})]}),r&&e.jsxs("div",{className:"panel stack end",style:{width:l?"100%":"min(100%,310px)"},children:[e.jsx("small",{children:"BACKGROUND TASKS　5"}),["Ingest pipeline","Refund review","Weekly report","Dependency upgrade","Lead enrichment"].map((s,p)=>e.jsxs("div",{className:"row",children:[e.jsx("span",{className:a[p]===2?"warn":"ok",children:"◷"}),e.jsxs("div",{className:"grow",children:[e.jsx("b",{children:s}),e.jsx("br",{}),e.jsxs("small",{children:[a[p]===0?"Paused · ":"",["Writing the index","Approve a $240 refund","Checking numbers","Running 212 tests","Finding titles"][p]]})]}),e.jsx("button",{disabled:a[p]===3,onClick:()=>a[p]===2?x(!d):o(a.map((c,g)=>g===p?1-c:c)),children:["Resume","Pause","Open","Approved"][a[p]]})]},s)),d&&e.jsx("button",{className:"strong",onClick:()=>{o(a.map(s=>s===2?3:s)),x(!1)},children:"Approve $240 refund"}),e.jsx("button",{className:"rule",onClick:()=>i(!l),children:l?"Collapse":"Open Tasks　›"})]})]})]})}v("r",Object.freeze(Object.defineProperty({__proto__:null,default:A},Symbol.toStringTag,{value:"Module"})));const $=`.demo-scheduled-runs {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 635px;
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
  & .end {
    margin-left: auto;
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
  & .grid {
    display: grid;
    gap: 8px;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  & .scroll {
    overflow: auto;
    max-width: 100%;
    scrollbar-width: thin;
  }
  & .center {
    text-align: center;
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
`;function W({value:r,color:t="#419dfa",height:a=6}){return e.jsx("div",{style:{height:a,background:"#ffffff11",borderRadius:4,overflow:"hidden"},children:e.jsx("div",{style:{width:Math.min(100,r)+"%",height:"100%",background:t,transition:"width .4s"}})})}function P({labels:r,value:t,onChange:a}){return e.jsx("div",{className:"tabs",children:r.map((o,d)=>e.jsx("button",{"aria-pressed":d===t,onClick:()=>a(d),children:o},o))})}function I(){const r=["Public API docs","Fix the flaky checkout suite","Support themes for October","Split billing into a service","November changelog","Upgrade to React 19","Triage 120 open issues","Ship the v3.0 release","Q4 metrics report","Rebuild help center search"],t=[45,35,25,90,20,30,25,60,40,20],[a,o]=m.useState([-1,-1,-1,-1,-1,0,1,2,3,7]),[d,x]=m.useState(0),[l,i]=m.useState(0);function s(n,u){return u.reduce((h,b,f)=>h+(b===n?t[f]:0),0)}function p(n){s(n,a)+t[d]<=100&&o(a.map((u,h)=>h===d?n:u))}function c(){const n=[...a];n.forEach((u,h)=>{u<0&&(n[h]=Array.from({length:9},(b,f)=>f).find(b=>s(b,n)+t[h]<=100)??-1)}),o(n)}function g(n){return r.map((u,h)=>a[h]===n&&e.jsxs("button",{className:"node stack","aria-pressed":n===-1&&d===h,onClick:b=>{b.stopPropagation(),x(h),n!==-1&&o(a.map((f,k)=>k===h?-1:f))},children:[e.jsx("b",{children:u}),e.jsxs("small",{children:["Codex · ",t[h],"%"]})]},u))}return e.jsxs("div",{className:"demo-scheduled-runs",children:[e.jsx("style",{children:$}),e.jsxs("div",{className:"stack",children:[e.jsxs("div",{className:"row",children:[e.jsx("b",{children:"This week"}),e.jsx("small",{children:"5-hour sessions"}),e.jsx("span",{className:"end"}),e.jsx(P,{labels:["✦ Auto","Manual"],value:l,onChange:n=>{i(n),n||c()}})]}),e.jsx("div",{className:"scroll",children:e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:5,minWidth:490},children:[e.jsxs("div",{className:"stack panel",style:{gridRow:"span 4",padding:5},children:["To schedule　",a.filter(n=>n<0).length,g(-1)]}),["TUE 27","WED 28","THU 29"].map(n=>e.jsx("small",{children:n},n)),Array.from({length:9},(n,u)=>e.jsxs("div",{className:"tile stack",onClick:()=>p(u),style:{minHeight:94,cursor:"pointer",padding:4},children:[g(u),e.jsx("div",{style:{marginTop:"auto"},children:e.jsx(W,{value:s(u,a),color:"#777"})})]},u))]})})]})]})}v("s",Object.freeze(Object.defineProperty({__proto__:null,default:I},Symbol.toStringTag,{value:"Module"})));function M({children:r,...t}){return e.jsx("div",{className:"r",...t,children:r})}function G({children:r,n:t=2}){return e.jsx("div",{className:"g",style:{"--cols":t},children:r})}function z({children:r,color:t="#64baff"}){return e.jsx("span",{style:{fontSize:"0.86em",borderRadius:5,padding:"3px 6px",background:t+"20",color:t},children:r})}function D({onAction:r}){const t=["#519bff","#9765ef","#ed5095","#ed9b32","#18c6b0","#929195"],[a,o]=m.useState(-1),d=i=>{o(i===a?-1:i),r?.(i)},x=a<0?2:a,l=[58,74,91];return e.jsxs("div",{className:"ex-self-review-loop",style:{width:"100%",maxWidth:680},children:[e.jsx("style",{children:`.ex-self-review-loop{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-self-review-loop *{box-sizing:border-box;min-width:0}
.ex-self-review-loop :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-self-review-loop :is(button,select,summary){cursor:pointer}
.ex-self-review-loop button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-self-review-loop button:hover,.ex-self-review-loop button[aria-pressed=true]{background:#8883}
.ex-self-review-loop button:disabled{opacity:.4;cursor:default}
.ex-self-review-loop .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-self-review-loop .primary:hover{opacity:.84}
.ex-self-review-loop .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-self-review-loop .r+.r{margin-top:9px}
.ex-self-review-loop .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-self-review-loop .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-self-review-loop .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-self-review-loop .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-self-review-loop .tabs button[aria-pressed=true],.ex-self-review-loop .tabs button:hover{color:inherit;background:#8883}
.ex-self-review-loop small,.ex-self-review-loop .quiet{color:var(--dim);font-weight:430}
.ex-self-review-loop small{font-size:11.5px}
.ex-self-review-loop .push{margin-left:auto}
.ex-self-review-loop .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-self-review-loop hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-self-review-loop progress{accent-color:var(--blue)}
.ex-self-review-loop :is(h2,h3,p){margin:0}
.ex-self-review-loop button svg{flex:none}
.ex-self-review-loop option{background:var(--plate)}
@container(max-width:620px){.ex-self-review-loop .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-self-review-loop .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-self-review-loop *{animation:none!important;transition:none!important}}
.ex-self-review-loop .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-self-review-loop .line+.line{border-top:1px solid var(--line)}.ex-self-review-loop button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-self-review-loop .strip{overflow:auto}.ex-self-review-loop .dot{width:7px;height:7px;border-radius:2px;flex:none}`}),e.jsxs("div",{className:"box",children:[e.jsxs(M,{children:[e.jsx(N,{size:14,color:"#389bf8"}),e.jsx("b",{children:"Self-review"}),e.jsx("small",{children:"Launch email for Pricing v2"}),e.jsx("span",{className:"push"}),e.jsx(z,{color:"#2abd77",children:x===2?"Passed in 3 rounds":"Revision "+(x+1)})]}),e.jsx("hr",{}),e.jsxs(G,{children:[e.jsxs("div",{style:{position:"relative",maxWidth:240,margin:"auto",width:"100%"},children:[e.jsx("svg",{viewBox:"0 0 200 200",children:l.map((i,s)=>e.jsx("circle",{cx:100,cy:100,r:65+s*12,fill:"none",stroke:s>x?"#8883":t[s%2],strokeWidth:"4",strokeDasharray:i+" 100",pathLength:"100",transform:"rotate(-90 100 100)"},i))}),e.jsxs("div",{style:{position:"absolute",inset:0,display:"grid",placeContent:"center",textAlign:"center"},children:[e.jsx("b",{className:"big",children:l[x]}),x===2?"Passed":"Review"]})]}),e.jsxs("div",{children:[e.jsxs(M,{children:[e.jsx(z,{children:"Writer"}),e.jsx(z,{color:t[1],children:"Critic"})]}),["Too long, no price in the subject","Tone too formal for our list","Clear, on brand, one call to action"].map((i,s)=>e.jsxs("button",{className:"line","aria-pressed":x===s,onClick:()=>d(s),children:[e.jsx(_,{size:13,color:s===2?"#2abd77":t[1]}),i,e.jsx("b",{className:"push",children:l[s]})]},i)),e.jsx("hr",{}),e.jsx("small",{children:["Our new pricing options are here","Introducing the new $19 plan","Meet Pro. More room for $19."][x]})]})]})]})]})}v("a",Object.freeze(Object.defineProperty({__proto__:null,default:D},Symbol.toStringTag,{value:"Module"})));function V({children:r,...t}){return e.jsx("div",{className:"r",...t,children:r})}function B({v:r,color:t="#46aaff"}){return e.jsx("div",{style:{height:5,borderRadius:10,background:"#8883",overflow:"hidden"},children:e.jsx("div",{style:{background:t,width:r+"%",height:"100%",transition:"width .3s"}})})}function E({onAction:r}){const[t,a]=m.useState(["Verify your email"]),[o,d]=m.useState(0),x=[["Set up your workspace","Choose a workspace name","Invite teammates","Connect your calendar"],["Set up billing","Select a plan","Add billing details"],["Verify your account","Verify your email"]];return e.jsxs("div",{className:"ex-setup-guide",style:{width:"100%",maxWidth:390},children:[e.jsx("style",{children:`.ex-setup-guide{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-setup-guide *{box-sizing:border-box;min-width:0}
.ex-setup-guide :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-setup-guide :is(button,select,summary){cursor:pointer}
.ex-setup-guide button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-setup-guide button:hover,.ex-setup-guide button[aria-pressed=true]{background:#8883}
.ex-setup-guide button:disabled{opacity:.4;cursor:default}
.ex-setup-guide .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-setup-guide .primary:hover{opacity:.84}
.ex-setup-guide .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-setup-guide .r+.r{margin-top:9px}
.ex-setup-guide .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-setup-guide .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-setup-guide .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-setup-guide .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-setup-guide .tabs button[aria-pressed=true],.ex-setup-guide .tabs button:hover{color:inherit;background:#8883}
.ex-setup-guide small,.ex-setup-guide .quiet{color:var(--dim);font-weight:430}
.ex-setup-guide small{font-size:11.5px}
.ex-setup-guide .push{margin-left:auto}
.ex-setup-guide .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-setup-guide hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-setup-guide progress{accent-color:var(--blue)}
.ex-setup-guide :is(h2,h3,p){margin:0}
.ex-setup-guide button svg{flex:none}
.ex-setup-guide option{background:var(--plate)}
@container(max-width:620px){.ex-setup-guide .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-setup-guide .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-setup-guide *{animation:none!important;transition:none!important}}
`}),e.jsxs("div",{className:"box",children:[e.jsxs(V,{children:[e.jsx("b",{children:"Setup guide"}),e.jsxs("small",{className:"push",children:[t.length,"/6"]})]}),e.jsx("br",{}),e.jsx(B,{v:t.length*100/6}),e.jsx("hr",{}),x.map(([l,...i],s)=>e.jsxs("div",{className:o===s?"box":"",children:[e.jsxs("button",{"aria-expanded":o===s,onClick:()=>d(o===s?-1:s),style:{width:"100%",justifyContent:"space-between",background:"none",border:0,textDecoration:i.every(p=>t.includes(p))?"line-through":""},children:[l," ",e.jsx(T,{size:14})]}),s===o&&i.map(p=>e.jsxs("label",{className:"r",style:{textDecoration:t.includes(p)?"line-through":"none"},children:[e.jsx("input",{type:"checkbox",checked:t.includes(p),onChange:()=>a(t.includes(p)?t.filter(c=>c!==p):[...t,p])}),p]},p))]},l))]})]})}v("b",Object.freeze(Object.defineProperty({__proto__:null,default:E},Symbol.toStringTag,{value:"Module"})));const F=`.demo-source-map {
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
  & .tile {
    border-radius: 8px;
    background: #272729;
    border: 1px solid #313134;
    padding: 9px;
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
`;function L({paths:r}){return e.jsx("svg",{"aria-hidden":"true",viewBox:"0 0 100 100",preserveAspectRatio:"none",style:{position:"absolute",inset:0,width:"100%",height:"100%",zIndex:-1},children:r.map(([t,a,o,d,x="#388ad2",l=1],i)=>e.jsx("path",{d:`M${t} ${a} C${(t+o)/2} ${a},${(t+o)/2} ${d},${o} ${d}`,vectorEffect:"non-scaling-stroke",stroke:x,strokeWidth:l,fill:"none"},i))})}function q(){const[r,t]=m.useState(0),[a,o]=m.useState(["vendor_id · V-1128 → V-1182","plan · Starter → Growth"]),[d,x]=m.useState(0),l=["order_id","product","issue","wants_refund","email","order_total","photo_attached"],i=[["48213","Glass lamp","damaged","true","sam@ortega.example","189.00","Not in input"],["20418","Desk","late","false","alex@acme.example","240.00","Not in input"],["29105","Monitor","damaged","true","mia@acme.example","300.00","Not in input"]][d],s=["#50b8ff","#b686ff","#46cba8","#ff9830","#ea5a98","#aaa","#aaa"];return e.jsxs("div",{className:"demo-source-map",children:[e.jsx("style",{children:F}),e.jsxs("div",{className:"stack",children:[e.jsxs("div",{className:"row mobile-stack",style:{gap:"6%",isolation:"isolate",position:"relative"},children:[e.jsx(L,{paths:s.slice(0,5).map((p,c)=>[46,45+c*3,54,18+c*12,p,c===r?2:1])}),e.jsxs("div",{className:"grow node",children:[e.jsx("b",{children:"▣　Intercom"}),e.jsx("small",{children:"　Input"}),e.jsxs("div",{className:"tile",children:[e.jsxs("b",{children:["My order arrived ",i[2]]}),e.jsx("p",{children:"Sam Ortega · Order help · 2m ago"}),"Hey, my order"," ",i.slice(0,3).map((p,c)=>e.jsx("button",{style:{color:s[c]},"aria-pressed":r===c,onClick:()=>t(c),children:p},p)),"."," ",d===1?"When will it arrive?":"I’d like my money back please.",e.jsxs("p",{style:{color:s[4]},children:["Contact ",i[4]]})]})]}),e.jsxs("div",{className:"node grow stack",children:[e.jsx("b",{children:"⠿　Field extractor"}),e.jsx("small",{children:"Typed output · 5/7 from input"}),l.map((p,c)=>e.jsxs("button",{className:"row wrap","aria-pressed":r===c,onClick:()=>t(c),children:[e.jsx("span",{style:{color:s[c]},children:p}),e.jsx("span",{className:"end",children:i[c]})]},p))]})]}),e.jsxs("small",{style:{color:s[r]},children:[l[r],"　→　",i[r]]})]})]})}v("c",Object.freeze(Object.defineProperty({__proto__:null,default:q},Symbol.toStringTag,{value:"Module"})));function U({children:r,...t}){return e.jsx("div",{className:"r",...t,children:r})}function H({children:r,n:t=2}){return e.jsx("div",{className:"g",style:{"--cols":t},children:r})}function K({names:r,value:t,set:a}){return e.jsx("div",{className:"tabs",children:r.split("|").map((o,d)=>e.jsx("button",{"aria-pressed":d===t,onClick:()=>a(d),children:o},o))})}function Q({children:r,color:t="#64baff"}){return e.jsx("span",{style:{fontSize:"0.86em",borderRadius:5,padding:"3px 6px",background:t+"20",color:t},children:r})}function J({values:r=[40,28,39,61,48,66,45,32,48,70],color:t="#31a9ff",h:a=55,bars:o=!1,fill:d=!0}){const x=m.useId().replaceAll(":",""),l=r.map((i,s)=>[s*300/(r.length-1),100-i].join(",")).join(" ");return e.jsxs("svg",{style:{display:"block",overflow:"visible"},width:"100%",height:a,viewBox:"0 0 300 100",preserveAspectRatio:"none",children:[e.jsx("defs",{children:e.jsxs("linearGradient",{id:x,x2:"0",y2:"1",children:[e.jsx("stop",{stopColor:t,stopOpacity:".22"}),e.jsx("stop",{offset:"1",stopColor:t,stopOpacity:"0"})]})}),o?r.map((i,s)=>e.jsx("rect",{x:s*300/r.length,y:100-i,width:175/r.length,height:i,rx:"2",fill:t},s)):e.jsxs(e.Fragment,{children:[d&&e.jsx("polygon",{points:"0,100 "+l+" 300,100",fill:"url(#"+x+")"}),e.jsx("polyline",{points:l,strokeWidth:"1.6",vectorEffect:"non-scaling-stroke",stroke:t,fill:"none"})]})]})}function Z({onAction:r}){const[t,a]=m.useState(0),[o,d]=m.useState(0),[x,l]=m.useState(1),i=[["$2.7k","257.7M","1.18s","0.35%"],["$10.8k","1.1B","1.04s","0.22%"],["$34.5k","3.5B","0.98s","0.18%"]][t],s=(c=0,g=t?24:8)=>Array.from({length:g},(n,u)=>Math.round(45+Math.sin((u+c)*1.34)*12+Math.cos(u*.4+c*5)*17+14*Math.sin(u*4.7+c)+u/4)),p=["Spend","Tokens","Avg. latency","Error rate"];return e.jsxs("div",{className:"ex-stat-card",style:{width:"100%",maxWidth:680},children:[e.jsx("style",{children:`.ex-stat-card{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-stat-card *{box-sizing:border-box;min-width:0}
.ex-stat-card :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-stat-card :is(button,select,summary){cursor:pointer}
.ex-stat-card button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-stat-card button:hover,.ex-stat-card button[aria-pressed=true]{background:#8883}
.ex-stat-card button:disabled{opacity:.4;cursor:default}
.ex-stat-card .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-stat-card .primary:hover{opacity:.84}
.ex-stat-card .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-stat-card .r+.r{margin-top:9px}
.ex-stat-card .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-stat-card .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-stat-card .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-stat-card .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-stat-card .tabs button[aria-pressed=true],.ex-stat-card .tabs button:hover{color:inherit;background:#8883}
.ex-stat-card small,.ex-stat-card .quiet{color:var(--dim);font-weight:430}
.ex-stat-card small{font-size:11.5px}
.ex-stat-card .push{margin-left:auto}
.ex-stat-card .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-stat-card hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-stat-card progress{accent-color:var(--blue)}
.ex-stat-card :is(h2,h3,p){margin:0}
.ex-stat-card button svg{flex:none}
.ex-stat-card option{background:var(--plate)}
@container(max-width:620px){.ex-stat-card .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-stat-card .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-stat-card *{animation:none!important;transition:none!important}}
`}),e.jsxs(U,{children:[e.jsx("b",{children:"Usage"}),e.jsx("div",{className:"push",children:e.jsx(K,{names:"7D|30D",value:t,set:a})})]}),e.jsx("br",{}),e.jsx(H,{children:p.map((c,g)=>e.jsxs("div",{className:"box",children:[e.jsx("small",{children:c}),e.jsx("div",{className:"big",children:i[g]}),e.jsx(Q,{color:g===3?"#ef8261":"#49bf8a",children:["↑ 16.5%","↑ 8.2%","↓ 6.1%","↑ 12.3%"][g]})," ",e.jsx("small",{children:"vs last week"}),e.jsx("br",{}),e.jsx("br",{}),e.jsx(J,{values:s(g),bars:g===1})]},c))})]})}v("d",Object.freeze(Object.defineProperty({__proto__:null,default:Z},Symbol.toStringTag,{value:"Module"})));function R({children:r,...t}){return e.jsx("div",{className:"r",...t,children:r})}function Y({names:r,value:t,set:a}){return e.jsx("div",{className:"tabs",children:r.split("|").map((o,d)=>e.jsx("button",{"aria-pressed":d===t,onClick:()=>a(d),children:o},o))})}function X({onAction:r}){const[t,a]=m.useState(0),[o,d]=m.useState(["Northwind Studio","","Starter"]),x=["Workspace name","Teammate email","Subscription","Review details"];return e.jsxs("div",{className:"ex-stepper-form",style:{width:"100%",maxWidth:450},children:[e.jsx("style",{children:`.ex-stepper-form{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-stepper-form *{box-sizing:border-box;min-width:0}
.ex-stepper-form :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-stepper-form :is(button,select,summary){cursor:pointer}
.ex-stepper-form button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-stepper-form button:hover,.ex-stepper-form button[aria-pressed=true]{background:#8883}
.ex-stepper-form button:disabled{opacity:.4;cursor:default}
.ex-stepper-form .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-stepper-form .primary:hover{opacity:.84}
.ex-stepper-form .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-stepper-form .r+.r{margin-top:9px}
.ex-stepper-form .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-stepper-form .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-stepper-form .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-stepper-form .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-stepper-form .tabs button[aria-pressed=true],.ex-stepper-form .tabs button:hover{color:inherit;background:#8883}
.ex-stepper-form small,.ex-stepper-form .quiet{color:var(--dim);font-weight:430}
.ex-stepper-form small{font-size:11.5px}
.ex-stepper-form .push{margin-left:auto}
.ex-stepper-form .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-stepper-form hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-stepper-form progress{accent-color:var(--blue)}
.ex-stepper-form :is(h2,h3,p){margin:0}
.ex-stepper-form button svg{flex:none}
.ex-stepper-form option{background:var(--plate)}
@container(max-width:620px){.ex-stepper-form .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-stepper-form .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-stepper-form *{animation:none!important;transition:none!important}}
`}),e.jsxs("form",{className:"box",onSubmit:l=>{l.preventDefault(),t===3&&r?.(o),a(t===4?0:t+1)},children:[e.jsx(R,{children:["Workspace","Team","Plan","Review"].map((l,i)=>e.jsxs("small",{style:{flex:1,borderTop:"3px solid "+(t>=i?"#48aaff":"#8884"),paddingTop:7},children:[i<t?"✓":i+1," ",l]},l))}),e.jsx("br",{}),e.jsx("h3",{children:x[t]||"Workspace ready"}),e.jsx("br",{}),t<2?e.jsx("input",{style:{width:"100%"},type:t?"email":"text","aria-label":x[t],required:!0,value:o[t],onChange:l=>d(o.map((i,s)=>t===s?l.target.value:i))},t):t===2?e.jsx(Y,{names:"Starter|Growth|Scale",value:["Starter","Growth","Scale"].indexOf(o[2]),set:l=>d([o[0],o[1],["Starter","Growth","Scale"][l]])}):o.map((l,i)=>e.jsxs("p",{children:[x[i]," · ",l]},i)),t===0&&e.jsx("p",{children:e.jsxs("small",{children:["Workspace URL · /",o[0].toLowerCase().replaceAll(" ","-")]})}),e.jsx("br",{}),e.jsx("hr",{}),e.jsxs(R,{children:[t>0&&t<4&&e.jsx("button",{type:"button",onClick:()=>a(t-1),children:"Back"}),e.jsx("button",{type:"submit",className:"primary push",children:t===4?"Restart":t===3?"Create":"Continue"})]})]})]})}v("e",Object.freeze(Object.defineProperty({__proto__:null,default:X},Symbol.toStringTag,{value:"Module"})));function ee({children:r,...t}){return e.jsx("div",{className:"r",...t,children:r})}function te({onAction:r}){const t=["#519bff","#9765ef","#ed5095","#ed9b32","#18c6b0","#929195"],[a,o]=m.useState(-1),d=n=>{o(n===a?-1:n),r?.(n)},x=[["Customer|Web chat"],["Help docs|Vector index","Support agent|Tool access","Customers|Postgres"],["Claude|Model provider","Stripe|Payments","Slack|Support"]],l=[[0,0,1,1,0],[1,1,1,0,5],[1,1,1,2,5],[1,1,2,0,2],[1,1,2,1,0],[1,1,2,2,3]],[i,s]=m.useState(0),p=(n,u)=>[95+n*570/(x.length-1),204+(u-(x[n].length-1)/2)*Math.min(76,384/x[n].length)],c=(n,u)=>n*10+u,g=([n,u,h,b,f])=>a<0||[c(n,u),c(h,b)].includes(a);return e.jsxs("div",{className:"ex-threat-model",style:{width:"100%",maxWidth:810},children:[e.jsx("style",{children:`.ex-threat-model{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-threat-model *{box-sizing:border-box;min-width:0}
.ex-threat-model :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-threat-model :is(button,select,summary){cursor:pointer}
.ex-threat-model button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-threat-model button:hover,.ex-threat-model button[aria-pressed=true]{background:#8883}
.ex-threat-model button:disabled{opacity:.4;cursor:default}
.ex-threat-model .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-threat-model .primary:hover{opacity:.84}
.ex-threat-model .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-threat-model .r+.r{margin-top:9px}
.ex-threat-model .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-threat-model .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-threat-model .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-threat-model .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-threat-model .tabs button[aria-pressed=true],.ex-threat-model .tabs button:hover{color:inherit;background:#8883}
.ex-threat-model small,.ex-threat-model .quiet{color:var(--dim);font-weight:430}
.ex-threat-model small{font-size:11.5px}
.ex-threat-model .push{margin-left:auto}
.ex-threat-model .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-threat-model hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-threat-model progress{accent-color:var(--blue)}
.ex-threat-model :is(h2,h3,p){margin:0}
.ex-threat-model button svg{flex:none}
.ex-threat-model option{background:var(--plate)}
@container(max-width:620px){.ex-threat-model .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-threat-model .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-threat-model *{animation:none!important;transition:none!important}}
.ex-threat-model .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-threat-model .line+.line{border-top:1px solid var(--line)}.ex-threat-model button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-threat-model .strip{overflow:auto}.ex-threat-model .dot{width:7px;height:7px;border-radius:2px;flex:none}`}),e.jsxs("div",{className:"box",children:[e.jsxs(ee,{children:[e.jsx(N,{size:14,color:"#389bf8"}),e.jsx("b",{children:"Threat model"}),e.jsx("small",{className:"push",children:"Trust boundaries"})]}),e.jsx("hr",{}),e.jsx("div",{className:"strip",children:e.jsxs("div",{style:{position:"relative",width:760,height:405,margin:"auto"},children:[e.jsx("svg",{width:760,height:405,children:l.map(([n,u,h,b,f,k],S)=>{const[j,y]=p(n,u),[C,O]=p(h,b);return e.jsx("path",{fill:"none",stroke:t[f],strokeWidth:k||2,opacity:g(l[S])?.45:.09,d:"M"+j+" "+y+" C"+(j+C)/2+" "+y+" "+(j+C)/2+" "+O+" "+C+" "+O},S)})}),x.map((n,u)=>n.map((h,b)=>{if(!h)return null;const[f,k]=p(u,b),[S,j,y]=h.split("|");return e.jsxs("button",{style:{position:"absolute",left:f,top:k,transform:"translate(-50%,-50%)",width:174,display:"block",textAlign:"left",padding:"8px 12px",color:"inherit",background:"var(--plate)",outline:a===c(u,b)?"2px solid var(--blue)":""},onClick:()=>d(c(u,b)),children:[e.jsx("b",{children:S}),j&&e.jsx("div",{children:e.jsxs("small",{children:[i?y:j," ",y&&!i?" · "+y:""]})})]},c(u,b))}))]})}),e.jsx("small",{children:a<0?"Select a node to inspect connections":x[Math.floor(a/10)][a%10].split("|")[0]+" · "+l.filter(g).length+" connections"})]})]})}v("t",Object.freeze(Object.defineProperty({__proto__:null,default:te},Symbol.toStringTag,{value:"Module"})))})}}));
