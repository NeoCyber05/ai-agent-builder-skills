System.register(["./runtime.js"],(function(m,Q){"use strict";var c,e,b,f,g,h;return{setters:[u=>{c=u.r,e=u.j,b=u.ai,f=u.aj,g=u.ak,h=u.R}],execute:(function(){function u({children:r,...t}){return e.jsx("div",{className:"r",...t,children:r})}function k({v:r,color:t="#46aaff"}){return e.jsx("div",{style:{height:5,borderRadius:10,background:"#8883",overflow:"hidden"},children:e.jsx("div",{style:{background:t,width:r+"%",height:"100%",transition:"width .3s"}})})}function v({onAction:r}){const[t,n]=c.useState([{name:"Q3 Report.pdf",size:154e4,pct:100},{name:"Product Demo.mp4",size:31e6,pct:0}]),[a,s]=c.useState(!1),o=i=>{const d=Array.from(i).map(l=>({name:l.name,size:l.size,pct:0}));n(l=>[...l,...d]),r?.(i)};return c.useEffect(()=>{if(!t.some(d=>d.pct<100&&d.size<=25e6))return;const i=setTimeout(()=>n(d=>d.map(l=>l.size>25e6?l:{...l,pct:Math.min(100,l.pct+8)})),160);return()=>clearTimeout(i)},[t]),e.jsxs("div",{className:"ex-dropzone",style:{width:"100%",maxWidth:450},children:[e.jsx("style",{children:`.ex-dropzone{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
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
`}),e.jsxs("div",{className:"box",children:[e.jsxs("label",{style:{display:"grid",placeItems:"center",gap:8,padding:28,border:"2px dashed #8885",borderRadius:12,background:a?"#3baaff22":"",cursor:"pointer"},onDragOver:i=>{i.preventDefault(),s(!0)},onDragLeave:()=>s(!1),onDrop:i=>{i.preventDefault(),s(!1),o(i.dataTransfer.files)},children:[e.jsx(b,{size:28}),e.jsx("b",{children:"Drop files here or browse"}),e.jsx("small",{children:"Up to 25 MB each · local preview"}),e.jsx("input",{style:{width:"100%"},type:"file",multiple:!0,onChange:i=>o(i.target.files)})]}),t.map((i,d)=>e.jsxs("div",{children:[e.jsx("hr",{}),e.jsxs(u,{children:[e.jsx(f,{size:17}),e.jsxs("div",{children:[i.name,e.jsx("br",{}),e.jsxs("small",{children:[(i.size/1e6).toFixed(2)," MB"]})]}),e.jsx("span",{className:"push",children:i.size>25e6?"Too large":i.pct===100?"✓":i.pct+"%"}),e.jsx("button",{onClick:()=>n(t.filter((l,x)=>d!==x)),children:"×"})]}),i.size<=25e6&&i.pct<100&&e.jsx(k,{v:i.pct})]},d)),e.jsx("hr",{}),e.jsxs(u,{children:[t.filter(i=>i.pct===100).length," of ",t.length," ready",e.jsx("button",{className:"push",onClick:()=>n([]),children:"Clear"})]})]})]})}m("d",Object.freeze(Object.defineProperty({__proto__:null,default:v},Symbol.toStringTag,{value:"Module"})));function w({children:r,...t}){return e.jsx("div",{className:"r",...t,children:r})}function y({names:r,value:t,set:n}){return e.jsx("div",{className:"tabs",children:r.split("|").map((a,s)=>e.jsx("button",{"aria-pressed":s===t,onClick:()=>n(s),children:a},a))})}function z({v:r,color:t="#46aaff"}){return e.jsx("div",{style:{height:5,borderRadius:10,background:"#8883",overflow:"hidden"},children:e.jsx("div",{style:{background:t,width:r+"%",height:"100%",transition:"width .3s"}})})}function j({children:r,color:t="#64baff"}){return e.jsx("span",{style:{fontSize:"0.86em",borderRadius:5,padding:"3px 6px",background:t+"20",color:t},children:r})}function N({onAction:r}){const[t,n]=c.useState(0),[a,s]=c.useState(null),o=[[4.2,4.7],[28,34],[23,21]][t];return e.jsxs("div",{className:"ex-experiment-card",style:{width:"100%",maxWidth:380},children:[e.jsx("style",{children:`.ex-experiment-card{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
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
.ex-experiment-card .box{transition:box-shadow .3s}.ex-experiment-card .box:hover{box-shadow:0 12px 35px #0003}`}),e.jsxs("div",{className:"box",children:[e.jsxs(w,{children:[e.jsx(g,{size:22}),e.jsx("b",{children:"Signup button copy"}),e.jsx(j,{color:"#5dbd83",children:a||"Running"})]}),e.jsx("p",{style:{margin:"10px 0"},children:e.jsx("small",{children:"Day 9 of 14"})}),e.jsx(y,{names:"Conversion|Revenue|Bounce",value:t,set:n}),["Start free trial","Try it free"].map((i,d)=>e.jsxs("button",{style:{width:"100%",display:"block",marginTop:10,textAlign:"left"},onClick:()=>{s("Winner "+(d?"B":"A")),r?.(d)},children:[e.jsxs(w,{children:[e.jsx(j,{children:d?"B":"A"}),i,e.jsxs("span",{className:"push",children:[o[d],t===1?" USD":"%"]})]}),e.jsx("br",{}),e.jsx(z,{v:o[d]/Math.max(...o)*100,color:d?"#35a6ed":"#888"})]},i)),e.jsx("hr",{}),e.jsx("small",{children:"Pick a winner"})]})]})}m("e",Object.freeze(Object.defineProperty({__proto__:null,default:N},Symbol.toStringTag,{value:"Module"})));const S=`.demo-extraction-review {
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
`;function C({labels:r,value:t,onChange:n}){return e.jsx("div",{className:"tabs",children:r.map((a,s)=>e.jsx("button",{"aria-pressed":s===t,onClick:()=>n(s),children:a},a))})}function $({paths:r}){return e.jsx("svg",{"aria-hidden":"true",viewBox:"0 0 100 100",preserveAspectRatio:"none",style:{position:"absolute",inset:0,width:"100%",height:"100%",zIndex:-1},children:r.map(([t,n,a,s,o="#388ad2",i=1],d)=>e.jsx("path",{d:`M${t} ${n} C${(t+a)/2} ${n},${(t+a)/2} ${s},${a} ${s}`,vectorEffect:"non-scaling-stroke",stroke:o,strokeWidth:i,fill:"none"},d))})}function _(){const[r,t]=c.useState(0),[n,a]=c.useState(["vendor_id · V-1128 → V-1182","plan · Starter → Growth"]),[s,o]=c.useState(0),i=["order_id","product","issue","wants_refund","email","order_total","photo_attached"],d=[["48213","Glass lamp","damaged","true","sam@ortega.example","189.00","Not in input"],["20418","Desk","late","false","alex@acme.example","240.00","Not in input"],["29105","Monitor","damaged","true","mia@acme.example","300.00","Not in input"]][s],l=["#50b8ff","#b686ff","#46cba8","#ff9830","#ea5a98","#aaa","#aaa"];return e.jsxs("div",{className:"demo-extraction-review",children:[e.jsx("style",{children:S}),e.jsxs("div",{className:"stack",children:[e.jsx(C,{labels:["Broken lamp","Invoice INV-20418","Acme MSA v3"],value:s,onChange:o}),e.jsxs("div",{className:"row mobile-stack",style:{gap:"6%",isolation:"isolate",position:"relative"},children:[e.jsx($,{paths:l.slice(0,5).map((x,p)=>[30,45+p*3,37,18+p*12,x,p===r?2:1])}),e.jsxs("div",{className:"grow node",children:[e.jsx("b",{children:"▣　Intercom"}),e.jsx("small",{children:"　Input"}),e.jsxs("div",{className:"tile",children:[e.jsxs("b",{children:["My order arrived ",d[2]]}),e.jsx("p",{children:"Sam Ortega · Order help · 2m ago"}),"Hey, my order"," ",d.slice(0,3).map((x,p)=>e.jsx("button",{style:{color:l[p]},"aria-pressed":r===p,onClick:()=>t(p),children:x},x)),"."," ",s===1?"When will it arrive?":"I’d like my money back please.",e.jsxs("p",{style:{color:l[4]},children:["Contact ",d[4]]})]})]}),e.jsxs("div",{className:"node grow stack",children:[e.jsx("b",{children:"⠿　Field extractor"}),e.jsx("small",{children:"Typed output · 5/7 from input"}),i.map((x,p)=>e.jsxs("button",{className:"row wrap","aria-pressed":r===p,onClick:()=>t(p),children:[e.jsx("span",{style:{color:l[p]},children:x}),e.jsx("span",{className:"end",children:d[p]})]},x))]}),e.jsxs("div",{className:"node grow stack",children:[e.jsx("small",{children:i[r]}),e.jsx("b",{children:d[r]}),"Where it came from",e.jsx("div",{className:"tile",children:r===6?"Unknown":r===5?"Orders":"Intercom · Order help"}),e.jsx("button",{onClick:()=>t((r+1)%7),children:"✓ Looks right"}),e.jsx("button",{onClick:()=>a([...n,i[r]+" · "+d[r]]),children:"⚐ Mark as wrong"})]})]}),e.jsxs("div",{className:"panel stack",children:[e.jsxs("b",{children:["Failure cases　",n.length]}),n.map((x,p)=>e.jsx("small",{children:x},p))]})]})]})}m("a",Object.freeze(Object.defineProperty({__proto__:null,default:_},Symbol.toStringTag,{value:"Module"})));const R=`.demo-fallback-chain {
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
`;function M({value:r,color:t="#419dfa",height:n=6}){return e.jsx("div",{style:{height:n,background:"#ffffff11",borderRadius:4,overflow:"hidden"},children:e.jsx("div",{style:{width:Math.min(100,r)+"%",height:"100%",background:t,transition:"width .4s"}})})}function T({paths:r}){return e.jsx("svg",{"aria-hidden":"true",viewBox:"0 0 100 100",preserveAspectRatio:"none",style:{position:"absolute",inset:0,width:"100%",height:"100%",zIndex:-1},children:r.map(([t,n,a,s,o="#388ad2",i=1],d)=>e.jsx("path",{d:`M${t} ${n} C${(t+a)/2} ${n},${(t+a)/2} ${s},${a} ${s}`,vectorEffect:"non-scaling-stroke",stroke:o,strokeWidth:i,fill:"none"},d))})}function I(r,t,n=1e3){const[a,s]=h.useState(r),[o,i]=h.useState(!0);return h.useEffect(()=>{if(o&&a<t){const l=setTimeout(()=>s(a+1),n);return()=>clearTimeout(l)}},[a,o,t,n]),[a,e.jsx("button",{onClick:()=>{a===t&&s(0),i(a===t||!o)},children:a===t?"Replay":o?"Pause":"Resume"}),s]}function O(){const[r,t]=I(0,3,2300);return e.jsxs("div",{className:"demo-fallback-chain",children:[e.jsx("style",{children:R}),e.jsxs("div",{className:"stack",children:[e.jsxs("div",{className:"row",children:[e.jsx("b",{children:"Summarize support ticket"}),e.jsxs("small",{className:"end",children:["Attempt ",Math.min(3,r+1)," of 4"]}),t]}),e.jsxs("div",{className:"panel row",style:{position:"relative",isolation:"isolate",gap:"7%"},children:[e.jsx(T,{paths:[0,1,2,3].flatMap(n=>[[15,50,32,15+23*n,n<Math.min(r,2)?"salmon":n===Math.min(r,2)?"#48abff":"#444"],[67,15+23*n,86,50,n===2&&r===3?"#68db98":"#444"]])}),e.jsx("div",{className:"tile wide",children:"Request"}),e.jsx("div",{className:"grow stack",children:["Claude Opus 5.5","GPT-6","Gemini 3.8 Pro","Grok 4"].map((n,a)=>e.jsxs("div",{className:"tile stack",children:[e.jsx("b",{children:n}),e.jsx("small",{children:a<r?["Timeout","Unavailable","Answered"][a]:a===r&&r!==3?"Trying…":"Waiting"}),e.jsx(M,{value:a<r?100:a===r&&r<3?36:0,color:a<r?a===2?"#64db94":"salmon":"#49aaff"})]},n))}),e.jsx("div",{className:"tile",children:r===3?"Answered":"Response"})]})]})]})}m("f",Object.freeze(Object.defineProperty({__proto__:null,default:O},Symbol.toStringTag,{value:"Module"})));const P=`.demo-fan-out-grid {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 560px;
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
  & .wrap {
    flex-wrap: wrap;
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
  & .grid {
    display: grid;
    gap: 8px;
    grid-template-columns: repeat(2, minmax(0, 1fr));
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
`;function F(r,t,n=1e3){const[a,s]=h.useState(r),[o,i]=h.useState(!0);return h.useEffect(()=>{if(o&&a<t){const l=setTimeout(()=>s(a+1),n);return()=>clearTimeout(l)}},[a,o,t,n]),[a,e.jsx("button",{onClick:()=>{a===t&&s(0),i(a===t||!o)},children:a===t?"Replay":o?"Pause":"Resume"}),s]}function D(){const[r,t]=F(63,240,140),[n,a]=c.useState(null),s=Math.min(13,240-r);return e.jsxs("div",{className:"demo-fan-out-grid",children:[e.jsx("style",{children:P}),e.jsxs("div",{className:"stack",children:[e.jsxs("div",{className:"row wrap",children:[e.jsx("b",{children:"⚯ Fan-out"})," Enrich 240 leads"," ",e.jsxs("span",{className:"end",children:[r,"/240　$",(r*.0145).toFixed(2)]}),t]}),e.jsxs("div",{className:"panel stack",children:[e.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(9px,1fr))",gap:3},children:Array.from({length:240},(o,i)=>e.jsx("button",{title:"Lead "+(i+1),onClick:()=>a(i),style:{aspectRatio:1,padding:0,borderRadius:2,background:i<r?"#35594a":i<r+s?i%5?"#275280":"#985637":"#2b2b2e",outline:n===i?"1px solid white":"none"}},i))}),e.jsxs("small",{children:["■ ",r," done　■ ",s," processing",n!==null&&"Lead "+(n+1)+" · "+(n<r?"Done":n<r+s?"Processing":"Queued")]})]})]})]})}m("b",Object.freeze(Object.defineProperty({__proto__:null,default:D},Symbol.toStringTag,{value:"Module"})));const W=`.demo-feedback-memory {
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
`;function B({paths:r}){return e.jsx("svg",{"aria-hidden":"true",viewBox:"0 0 100 100",preserveAspectRatio:"none",style:{position:"absolute",inset:0,width:"100%",height:"100%",zIndex:-1},children:r.map(([t,n,a,s,o="#388ad2",i=1],d)=>e.jsx("path",{d:`M${t} ${n} C${(t+a)/2} ${n},${(t+a)/2} ${s},${a} ${s}`,vectorEffect:"non-scaling-stroke",stroke:o,strokeWidth:i,fill:"none"},d))})}function A(){const[r,t]=c.useState("New"),[n,a]=c.useState(-1);return e.jsxs("div",{className:"demo-feedback-memory",children:[e.jsx("style",{children:W}),e.jsxs("div",{className:"panel",children:[e.jsxs("div",{className:"row",children:["Your feedback",e.jsxs("small",{className:"end",children:["⠿ Writer is learning · ",r]})]}),e.jsxs("div",{className:"row",style:{gap:"13%",isolation:"isolate",position:"relative"},children:[e.jsx(B,{paths:[[40,10,60,30],[40,30,60,50,"#a678ff"],[40,50,60,30],[40,70,60,70,"#e34b94"]]}),e.jsx("div",{className:"grow stack",children:["Use her name, not Dear customer","Don’t promise a refund date","Again Dear customer — use names","Way too long, nobody reads this","Replies should fit a phone screen"].map((s,o)=>e.jsxs("button",{className:"tile",onClick:()=>a([0,1,0,2,2][o]),children:[e.jsx("b",{children:["Maya Chen","Jonas Weber","Priya Raman"][o%3]}),e.jsx("small",{children:"　Intercom"}),e.jsxs("div",{children:["“",s,"”"]})]},s))}),e.jsx("div",{className:"grow stack",children:["Greet customers by first name","Never promise refund dates","Keep replies under 120 words"].map((s,o)=>e.jsxs("div",{className:"tile",style:{outline:o===n?"1px solid #379cff":"none"},children:[e.jsx("b",{children:s}),e.jsx("div",{children:o<2?e.jsx("small",{children:["Tone · 2 corrections","Refunds · 1 correction"][o]}):r==="New"?e.jsxs(e.Fragment,{children:[e.jsx("button",{className:"strong",onClick:()=>t("Kept"),children:"Keep"}),e.jsx("button",{onClick:()=>t("Forgotten"),children:"Forget"})]}):e.jsxs("button",{onClick:()=>t("New"),children:[r," · Undo"]})})]},s))})]})]})]})}m("c",Object.freeze(Object.defineProperty({__proto__:null,default:A},Symbol.toStringTag,{value:"Module"})));const E=`.demo-flow-builder {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 560px;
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
  & .stack {
    display: flex;
    flex-direction: column;
    gap: 7px;
  }
  & .blue {
    color: #59adff;
  }
  & .strong {
    background: #eee;
    color: #17171a;
    font-weight: 600;
  }
  & .grid {
    display: grid;
    gap: 8px;
    grid-template-columns: repeat(2, minmax(0, 1fr));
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
`;function G({value:r,color:t="#419dfa",height:n=6}){return e.jsx("div",{style:{height:n,background:"#ffffff11",borderRadius:4,overflow:"hidden"},children:e.jsx("div",{style:{width:Math.min(100,r)+"%",height:"100%",background:t,transition:"width .4s"}})})}function V(){const[r,t]=c.useState([["Tell sales","Create deal"],["Send welcome email","Wait","Send tips email"]]),[n,a]=c.useState(1);return e.jsxs("div",{className:"demo-flow-builder",children:[e.jsx("style",{children:E}),e.jsxs("div",{className:"stack",children:[e.jsxs("div",{className:"row",children:[e.jsx("b",{children:"Onboard new signups"}),e.jsxs("small",{children:[r.flat().length+3," steps"]}),e.jsx("button",{className:"strong end",onClick:()=>a(1-n),children:"▷ Run test"})]}),e.jsx("div",{className:"grid",children:r.map((s,o)=>e.jsxs("div",{className:"stack center",children:[e.jsx("span",{className:"blue",children:o?"Self-serve":"Enterprise"}),s.map((i,d)=>e.jsxs(h.Fragment,{children:[e.jsx("button",{onClick:()=>t(r.map((l,x)=>x===o?[...l.slice(0,d),"New step",...l.slice(d)]:l)),children:"＋"}),e.jsxs("div",{className:"node stack",style:{opacity:n===o?1:.48},children:[e.jsx("input",{"aria-label":"Step name",defaultValue:i},i),e.jsxs("small",{children:[o?"Gmail · from Flo":"Slack · #new-accounts",n===o?"✓ Passed":"Skipped"]}),e.jsx(G,{value:n===o?100:0})]})]},d))]},o))})]})]})}m("g",Object.freeze(Object.defineProperty({__proto__:null,default:V},Symbol.toStringTag,{value:"Module"})));const U=`.demo-guardrail-funnel {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 460px;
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
  & .rule {
    border-top: 1px solid #353539;
    padding-top: 10px;
    margin-top: 10px;
  }
  & .ok {
    color: #68d79b;
  }
  & .tabs {
    display: flex;
    gap: 4px;
    flex-wrap: wrap;
    align-items: center;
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
`;function L({value:r,color:t="#419dfa",height:n=6}){return e.jsx("div",{style:{height:n,background:"#ffffff11",borderRadius:4,overflow:"hidden"},children:e.jsx("div",{style:{width:Math.min(100,r)+"%",height:"100%",background:t,transition:"width .4s"}})})}function q({labels:r,value:t,onChange:n}){return e.jsx("div",{className:"tabs",children:r.map((a,s)=>e.jsx("button",{"aria-pressed":s===t,onClick:()=>n(s),children:a},a))})}function K(){const[r,t]=c.useState(1),[n,a]=c.useState(3),[s,o]=c.useState(!1),i=["Requests","Input check","PII redacted","Tool call allowed","Output check","Delivered"];return e.jsxs("div",{className:"demo-guardrail-funnel",children:[e.jsx("style",{children:U}),e.jsxs("div",{className:"panel stack",children:[e.jsxs("div",{className:"row wrap",children:[e.jsx("b",{children:"Guardrails"}),e.jsx("small",{children:"Support agent"}),e.jsx("span",{className:"end ok",children:"● Live"}),e.jsx(q,{labels:["1h","24h","7d"],value:r,onChange:t})]}),i.map((d,l)=>{let x=[18253,16649,16649,15736,15247,15247][l],p=x/18253;return e.jsxs("button",{className:"row","aria-pressed":l===n,onClick:()=>a(l),children:[e.jsxs("span",{style:{width:"35%"},children:[d,e.jsx("br",{}),e.jsx("small",{children:["Came in","Blocked","Personal data","Scopes","Rejected","Reached user"][l]})]}),e.jsx("span",{className:"grow",children:e.jsx("div",{style:{margin:"auto",width:p**2*100+"%"},children:e.jsx(L,{value:100,height:15,color:l===5?"#345247":"#283d50"})})}),e.jsxs("span",{children:[Math.round(x*[1/24,1,7][r]).toLocaleString("en-US"),e.jsx("br",{}),e.jsxs("small",{children:[(p*100).toFixed(1),"%"]})]})]},d)}),e.jsx("div",{className:"rule",children:i[n]}),e.jsxs("div",{className:"tile",children:[["Incoming support requests","1,604 blocked prompts","2,932 redactions","refunds.create · Over the $500 limit","489 rejected answers","15,247 delivered answers"][n],n===3&&e.jsx("button",{onClick:()=>o(!s),children:s?"Revoke":"Allow once"})]})]})]})}m("h",Object.freeze(Object.defineProperty({__proto__:null,default:K},Symbol.toStringTag,{value:"Module"})))})}}));
