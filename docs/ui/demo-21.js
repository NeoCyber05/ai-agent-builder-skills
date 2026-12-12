System.register(["./runtime.js"],(function(p,L){"use strict";var d,e,u,f;return{setters:[x=>{d=x.r,e=x.j,u=x.R,f=x.h}],execute:(function(){const x=`.demo-model-router {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 510px;
  width: 100%;
  margin: auto;
  color: #ededee;
  font:
    500 13px/1.45 "Inter Variable",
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
  & .ok {
    color: #68d79b;
  }
  & .tabs {
    display: flex;
    gap: 4px;
    flex-wrap: wrap;
    align-items: center;
  }
  & .big {
    font-size: 1.65em;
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
`;function j({value:s,color:r="#419dfa",height:n=6}){return e.jsx("div",{style:{height:n,background:"#ffffff11",borderRadius:4,overflow:"hidden"},children:e.jsx("div",{style:{width:Math.min(100,s)+"%",height:"100%",background:r,transition:"width .4s"}})})}function w({labels:s,value:r,onChange:n}){return e.jsx("div",{className:"tabs",children:s.map((t,i)=>e.jsx("button",{"aria-pressed":i===r,onClick:()=>n(i),children:t},t))})}function y({paths:s}){return e.jsx("svg",{"aria-hidden":"true",viewBox:"0 0 100 100",preserveAspectRatio:"none",style:{position:"absolute",inset:0,width:"100%",height:"100%",zIndex:-1},children:s.map(([r,n,t,i,a="#388ad2",l=1],o)=>e.jsx("path",{d:`M${r} ${n} C${(r+t)/2} ${n},${(r+t)/2} ${i},${t} ${i}`,vectorEffect:"non-scaling-stroke",stroke:a,strokeWidth:l,fill:"none"},o))})}function k(){const[s,r]=d.useState(1),n=["Claude Opus 5.5","GPT-5.5","Gemini 3 Flash","Grok 5 Fast"],t=["#e25e4c","#eabf21","#55c28b","#1c94ff"],i=[.0126,.0048,6e-4,.002],a=[[2,9,70,19],[17,42,27,14],[62,25,7,6]][s];return e.jsxs("div",{className:"demo-model-router",children:[e.jsx("style",{children:x}),e.jsxs("div",{className:"panel stack",children:[e.jsxs("div",{className:"row",children:[e.jsx("b",{children:"Model router"}),e.jsx("span",{className:"end ok",children:"● chat-prod"})]}),e.jsxs("div",{className:"row wrap",children:[e.jsx("small",{children:"Blended cost · Live policy"}),e.jsx("span",{className:"end"}),e.jsx(w,{value:s,onChange:r,labels:["Cost","Balanced","Quality"]})]}),e.jsxs("div",{children:[e.jsxs("b",{className:"big",children:["$",a.reduce((l,o,c)=>l+i[c]*o/100,0).toFixed(4)]})," ",e.jsx("small",{children:"/ 1K tokens"})]}),e.jsxs("div",{style:{position:"relative",isolation:"isolate",margin:"20px 0"},children:[e.jsx(y,{paths:a.map((l,o)=>[1,50,57,12.5+o*25,t[o],1+l/10])}),n.map((l,o)=>e.jsxs("div",{style:{marginLeft:"57%",lineHeight:"32px"},children:[e.jsx("span",{style:{color:t[o]},children:"●　✦ "}),l]},l))]}),e.jsxs("div",{className:"row",children:[e.jsx("b",{children:"Routes"}),e.jsx("small",{className:"end",children:"Share　　 p95　　 $ / 1K"})]}),n.map((l,o)=>e.jsxs("div",{className:"row",children:[e.jsx("span",{className:"grow",children:l}),e.jsx("div",{style:{width:"15%"},children:e.jsx(j,{value:a[o],color:t[o]})}),e.jsxs("small",{children:[a[o],"%　",[2.16,1.34,.51,.74][o],"s　$",i[o].toFixed(4)]})]},l))]})]})}p("m",Object.freeze(Object.defineProperty({__proto__:null,default:k},Symbol.toStringTag,{value:"Module"})));function v({children:s,...r}){return e.jsx("div",{className:"r",...r,children:s})}function N({names:s,value:r,set:n}){return e.jsx("div",{className:"tabs",children:s.split("|").map((t,i)=>e.jsx("button",{"aria-pressed":i===r,onClick:()=>n(i),children:t},t))})}function S({children:s,color:r="#64baff"}){return e.jsx("span",{style:{fontSize:"0.86em",borderRadius:5,padding:"3px 6px",background:r+"20",color:r},children:s})}function z({onAction:s}){const[r,n]=d.useState(0),[t,i]=d.useState("Tasks across all models"),a=[["Anthropic","#fc5543",4.06,"Opus|Sonnet|Haiku"],["OpenAI","#f8be0d",2.76,"GPT|Mini|Nano"],["Google","#61ca94",1.98,"Pro|Flash|Lite"],["xAI","#028fff",.96,"Grok|Mini|Fast"]],l=o=>[o.toFixed(2)+"M","$"+(o*112).toFixed(2),Math.round(o*3380)+" requests"][r];return e.jsxs("div",{className:"ex-model-usage",style:{width:"100%",maxWidth:680},children:[e.jsx("style",{children:`.ex-model-usage{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-model-usage *{box-sizing:border-box;min-width:0}
.ex-model-usage :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-model-usage :is(button,select,summary){cursor:pointer}
.ex-model-usage button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-model-usage button:hover,.ex-model-usage button[aria-pressed=true]{background:#8883}
.ex-model-usage button:disabled{opacity:.4;cursor:default}
.ex-model-usage .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-model-usage .primary:hover{opacity:.84}
.ex-model-usage .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-model-usage .r+.r{margin-top:9px}
.ex-model-usage .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-model-usage .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-model-usage .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-model-usage .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-model-usage .tabs button[aria-pressed=true],.ex-model-usage .tabs button:hover{color:inherit;background:#8883}
.ex-model-usage small,.ex-model-usage .quiet{color:var(--dim);font-weight:430}
.ex-model-usage small{font-size:11.5px}
.ex-model-usage .push{margin-left:auto}
.ex-model-usage .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-model-usage hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-model-usage progress{accent-color:var(--blue)}
.ex-model-usage :is(h2,h3,p){margin:0}
.ex-model-usage button svg{flex:none}
.ex-model-usage option{background:var(--plate)}
@container(max-width:620px){.ex-model-usage .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-model-usage .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-model-usage *{animation:none!important;transition:none!important}}
.ex-model-usage .chart{height:270px;display:flex;align-items:end;margin-top:10px;background:repeating-linear-gradient(#8882 0 1px,transparent 1px 33%)}.ex-model-usage .chart>div{width:25%;text-align:center}.ex-model-usage .chart button{margin:2px auto;padding:0;width:54%;display:block;border:0;border-radius:2px}`}),e.jsxs("div",{className:"box",children:[e.jsxs(v,{children:["This week ",e.jsx("b",{children:l(9.76)}),e.jsx(S,{color:"#4cd08d",children:"+38%"}),e.jsx("div",{className:"push",children:e.jsx(N,{names:"Tokens|Cost|Requests",value:r,set:o=>{n(o),i("Tasks across all models")}})})]}),e.jsx("div",{className:"chart",children:a.map(([o,c,m,E],V)=>e.jsxs("div",{children:[e.jsx("small",{children:l(m)}),E.split("|").map((h,g)=>{let b=m*[.18,.28,.54][g];return e.jsx("button",{"aria-label":h,onFocus:()=>i(o+" · "+h+" · "+l(b)),onPointerEnter:()=>i(o+" · "+h+" · "+l(b)),style:{background:c,opacity:.45+g*.27,height:b*(40+r*4)*Math.pow(.9,V*r)}},g)}),e.jsx("small",{children:o})]},o))}),e.jsx("hr",{}),t]})]})}p("a",Object.freeze(Object.defineProperty({__proto__:null,default:z},Symbol.toStringTag,{value:"Module"})));const P=`.demo-parallel-attempts {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 520px;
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
  & .ok {
    color: #68d79b;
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
`;function R({value:s,color:r="#419dfa",height:n=6}){return e.jsx("div",{style:{height:n,background:"#ffffff11",borderRadius:4,overflow:"hidden"},children:e.jsx("div",{style:{width:Math.min(100,s)+"%",height:"100%",background:r,transition:"width .4s"}})})}function _(s,r,n=1e3){const[t,i]=u.useState(s),[a,l]=u.useState(!0);return u.useEffect(()=>{if(a&&t<r){const c=setTimeout(()=>i(t+1),n);return()=>clearTimeout(c)}},[t,a,r,n]),[t,e.jsx("button",{onClick:()=>{t===r&&i(0),l(t===r||!a)},children:t===r?"Replay":a?"Pause":"Resume"}),i]}function $(){const[s,r]=_(0,12,900),n=[56,70,53].map((i,a)=>Math.min(100,i+s*[5,6,4][a])),t=n.filter(i=>i===100).length;return e.jsxs("div",{className:"demo-parallel-attempts",children:[e.jsx("style",{children:P}),e.jsxs("div",{className:"stack",children:[e.jsxs("div",{className:"row wrap",children:[e.jsx("b",{children:"☷　Best of 3"}),e.jsx("small",{children:"Fix the flaky checkout test"}),e.jsxs("span",{className:"end",children:[t," of 3 done"]}),r]}),["Opus 5.5","GPT-6 Sol","Gemini 3.8 Pro"].map((i,a)=>e.jsxs("div",{className:"node row",children:[e.jsxs("div",{style:{width:"45%"},children:[e.jsxs("b",{children:["✦ ",i]})," ",e.jsx("small",{children:["Add a retry with backoff","Mock the payment API","Wait for the network"][a]}),e.jsx("br",{}),e.jsx("span",{className:"blue",children:n[a]<100?"Running tests "+Math.floor(n[a]/5)+"/20":"Score "+[8.1,9.4,7.5][a]})]}),e.jsx("div",{className:"grow",children:e.jsx(R,{value:n[a],color:n[a]<100?"#417caa":"#62c690"})}),n[a],"%",e.jsxs("small",{children:["$",(.17+a*.02+s*.01).toFixed(2)]})]},i)),t===3&&e.jsx("b",{className:"ok",children:"✓ GPT-6 Sol selected · 9.4"})]})]})}p("p",Object.freeze(Object.defineProperty({__proto__:null,default:$},Symbol.toStringTag,{value:"Module"})));const C=`.demo-permission-request {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 360px;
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
  & .bad {
    color: #ff8478;
  }
  & .warn {
    color: #ffb455;
  }
  & .strong {
    background: #eee;
    color: #17171a;
    font-weight: 600;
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
`;function T({labels:s,value:r,onChange:n}){return e.jsx("div",{className:"tabs",children:s.map((t,i)=>e.jsx("button",{"aria-pressed":i===r,onClick:()=>n(i),children:t},t))})}function A(){const[s,r]=d.useState(0),[n,t]=d.useState(""),i=["Just once","1 hour","Always"];return e.jsxs("div",{className:"demo-permission-request",children:[e.jsx("style",{children:C}),e.jsx("div",{className:"panel stack",children:n?e.jsxs("div",{className:"row",children:["Push to main · ",n,e.jsx("button",{className:"end",onClick:()=>t(""),children:n==="Denied"?"Review":"Revoke"})]}):e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"row",children:[e.jsx(f,{size:19}),e.jsxs("div",{children:[e.jsx("b",{children:"Coder"})," wants to ",e.jsx("b",{children:"push to main"}),e.jsx("br",{}),e.jsx("small",{children:"acme/web"})]}),e.jsx("span",{className:"end warn",children:"⚠ Risky"})]}),e.jsx("p",{style:{marginLeft:30},children:"The fix for the flaky checkout test passed review and all 214 checks."}),e.jsx("small",{className:"rule",children:"What will happen　3"}),["src/checkout/cart.ts","tests/checkout.spec.ts","Deploys to production after the merge"].map((a,l)=>e.jsxs("div",{className:"row",children:["▧　",a,e.jsx("span",{className:"end ok",children:["+12","+31",""][l]}),e.jsx("span",{className:"bad",children:["−4","−2",""][l]})]},a)),e.jsx("div",{className:"rule",children:e.jsx(T,{labels:i,value:s,onChange:r})}),e.jsxs("div",{className:"row",children:[e.jsx("button",{className:"end",onClick:()=>t("Denied"),children:"Deny"}),e.jsxs("button",{className:"strong",onClick:()=>t(i[s]),children:["Allow ",["once","1 hour","always"][s]," ↵"]})]})]})})]})}p("b",Object.freeze(Object.defineProperty({__proto__:null,default:A},Symbol.toStringTag,{value:"Module"})));const M=`.demo-petri-net {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 600px;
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
  & .ok {
    color: #68d79b;
  }
  & .blue {
    color: #59adff;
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
`;function O({paths:s}){return e.jsx("svg",{"aria-hidden":"true",viewBox:"0 0 100 100",preserveAspectRatio:"none",style:{position:"absolute",inset:0,width:"100%",height:"100%",zIndex:-1},children:s.map(([r,n,t,i,a="#388ad2",l=1],o)=>e.jsx("path",{d:`M${r} ${n} C${(r+t)/2} ${n},${(r+t)/2} ${i},${t} ${i}`,vectorEffect:"non-scaling-stroke",stroke:a,strokeWidth:l,fill:"none"},o))})}function I(){const[s,r]=d.useState([1,2]),n=["Build API","Build UI","Write docs","Integrate","Review docs","Release"],t=[[],[],[],[0,1],[2],[3,4]];return e.jsxs("div",{className:"demo-petri-net",children:[e.jsx("style",{children:M}),e.jsxs("div",{className:"panel stack",children:[e.jsxs("div",{className:"row",children:[e.jsx("b",{children:"⠿　Ship v2.4"}),e.jsxs("small",{className:"end",children:[s.length,"/6 fired"]}),e.jsx("button",{onClick:()=>r([]),children:"Reset"})]}),e.jsx("div",{className:"scroll",children:e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(3,1fr)",minWidth:450,gap:"18px 12%",position:"relative",isolation:"isolate"},children:[e.jsx(O,{paths:[[20,16,45,50],[20,50,45,50],[20,84,45,84],[58,50,80,50],[58,84,80,50]]}),n.map((i,a)=>{const l=t[a].filter(m=>s.includes(m)).length,o=l===t[a].length,c=s.includes(a);return e.jsxs("button",{className:"node stack",disabled:c||!o,onClick:()=>r([...s,a]),style:{gridArea:[[1,1],[2,1],[3,1],[2,2],[3,2],[2,3]][a].join("/"),padding:10},children:[e.jsxs("small",{children:["⠿"," ",["Backend","Frontend","Docs","QA","Review","Release"][a]," ","agent"]}),e.jsx("b",{children:i}),e.jsx("span",{className:c?"ok":"blue",children:c?"✓ Done":o?a===5?"Approve":"● Fire":l+"/"+t[a].length+" inputs"})]},i)})]})})]})]})}p("c",Object.freeze(Object.defineProperty({__proto__:null,default:I},Symbol.toStringTag,{value:"Module"})));const F=`.demo-plan-vs-actual {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 585px;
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
  & .chart {
    position: relative;
    background: repeating-linear-gradient(
      90deg,
      #ffffff12 0 1px,
      transparent 1px 16.667%
    );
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
`;function B(){const[s,r]=d.useState(-1),n=[20,40,60,30,45,35,15],t=[16,52,85,28,38,55,14];return e.jsxs("div",{className:"demo-plan-vs-actual",children:[e.jsx("style",{children:F}),e.jsxs("div",{className:"panel stack",children:[e.jsxs("div",{className:"row wrap",children:[e.jsx("b",{children:"☷ Plan vs actual"}),e.jsx("small",{children:"Ship the pricing page"}),e.jsx("span",{className:"end",children:"3:32 / 2:55"}),e.jsx("span",{className:"warn",children:"+38s behind"})]}),e.jsxs("div",{className:"rule",children:[e.jsxs("div",{className:"row",children:[e.jsx("small",{children:"STEP"}),e.jsx("small",{className:"end",children:"0:30　　 1:00　　 1:30　　 2:00　　 2:30　　 3:00"})]}),["Read the brief","Draft the copy","Build the layout","Write the tests","Wire up Stripe","Run tests and fix","Open the pull request"].map((i,a)=>{const l=t[a]-n[a];return e.jsxs("button",{className:"row","aria-pressed":a===s,onClick:()=>r(a),style:{width:"100%"},children:[e.jsxs("span",{style:{width:"29%"},children:["✓ ",i]}),e.jsx("div",{className:"grow chart",style:{height:18},children:e.jsx("div",{style:{position:"absolute",top:4,left:[0,7,7,28,39,55,72][a]+"%",height:11,width:t[a]/2.7+"%",background:l>0?"#835022":"#564568",outline:"1px dashed #888"}})}),e.jsxs("small",{className:l>0?"warn":"ok",children:[l>0?"+":"",l,"s"]})]},i)})]}),e.jsx("small",{className:"rule",children:s<0?"▢ Plan　■ Actual　■ Over plan　　ETA 3:33":"Planned "+n[s]+"s · Actual "+t[s]+"s"})]})]})}p("d",Object.freeze(Object.defineProperty({__proto__:null,default:B},Symbol.toStringTag,{value:"Module"})));function D({children:s,color:r="#64baff"}){return e.jsx("span",{style:{fontSize:"0.86em",borderRadius:5,padding:"3px 6px",background:r+"20",color:r},children:s})}function W({onAction:s}){const[r,n]=d.useState(!1),[t,i]=d.useState([0,1,2]);return e.jsxs("div",{className:"ex-project-card",style:{width:"100%",maxWidth:390},children:[e.jsx("style",{children:`.ex-project-card{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-project-card *{box-sizing:border-box;min-width:0}
.ex-project-card :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-project-card :is(button,select,summary){cursor:pointer}
.ex-project-card button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-project-card button:hover,.ex-project-card button[aria-pressed=true]{background:#8883}
.ex-project-card button:disabled{opacity:.4;cursor:default}
.ex-project-card .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-project-card .primary:hover{opacity:.84}
.ex-project-card .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-project-card .r+.r{margin-top:9px}
.ex-project-card .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-project-card .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-project-card .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-project-card .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-project-card .tabs button[aria-pressed=true],.ex-project-card .tabs button:hover{color:inherit;background:#8883}
.ex-project-card small,.ex-project-card .quiet{color:var(--dim);font-weight:430}
.ex-project-card small{font-size:11.5px}
.ex-project-card .push{margin-left:auto}
.ex-project-card .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-project-card hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-project-card progress{accent-color:var(--blue)}
.ex-project-card :is(h2,h3,p){margin:0}
.ex-project-card button svg{flex:none}
.ex-project-card option{background:var(--plate)}
@container(max-width:620px){.ex-project-card .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-project-card .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-project-card *{animation:none!important;transition:none!important}}
`}),e.jsxs("div",{className:"box",onPointerEnter:()=>n(!0),onPointerLeave:()=>n(!1),children:[e.jsxs("button",{onClick:()=>n(!0),style:{textAlign:"left",width:"100%",background:"none",border:0,padding:0},children:[e.jsx("span",{style:{borderRadius:"50%",padding:3,background:"conic-gradient(#249cff "+t.length*72+"deg,#8884 0deg)"},children:e.jsx("span",{style:{display:"grid",placeItems:"center",width:30,height:30,background:"var(--plate)",borderRadius:30},children:t.length})}),e.jsxs("div",{children:["Onboarding flow",e.jsx("br",{}),e.jsx(D,{color:"#ddb242",children:t.length===5?"Complete":"In progress"})," ",e.jsx("small",{children:"Due Oct 24"})]}),e.jsx("span",{className:"push",children:"Ⓜ Ⓙ Ⓟ"})]}),r&&e.jsxs(e.Fragment,{children:[e.jsx("hr",{}),["Outline milestones","Prepare copy","Create mockups","Review forms","Ship release"].map((a,l)=>e.jsxs("label",{className:"r",children:[e.jsx("input",{type:"checkbox",checked:t.includes(l),onChange:()=>i(t.includes(l)?t.filter(o=>o!==l):[...t,l])}),a]},a)),e.jsx("button",{onClick:()=>n(!1),children:"Close"})]})]})]})}p("e",Object.freeze(Object.defineProperty({__proto__:null,default:W},Symbol.toStringTag,{value:"Module"})));const q=`.demo-prompt-history {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 540px;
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
  & .tile {
    border-radius: 8px;
    background: #272729;
    border: 1px solid #313134;
    padding: 9px;
  }
  & .blue {
    color: #59adff;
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
`;function G(){const[s,r]=d.useState(["Draft a launch email for our new pricing","Make it shorter","Add a line about the free tier","Make it more playful"]),[n,t]=d.useState(-1),[i,a]=d.useState("");return e.jsxs("div",{className:"demo-prompt-history",children:[e.jsx("style",{children:q}),e.jsxs("div",{className:"panel stack",children:[e.jsxs("div",{className:"row",children:[e.jsx("b",{children:"⚯ Prompt history"}),e.jsx("small",{children:"Launch email"}),e.jsxs("small",{className:"end",children:[s.length," prompts · ",s.length-2," versions"]})]}),s.map((l,o)=>e.jsxs("div",{style:{borderLeft:"1px solid #438bd8",marginLeft:o>2?15:0},children:[e.jsxs("button",{className:"row",style:{width:"100%",opacity:o>0&&o<s.length-1?.56:1},onClick:()=>{t(o),a(l)},children:[e.jsx("span",{className:"blue",children:"⠿"}),l,e.jsxs("small",{className:"end wide",children:["launch-email.docx　$0.0",o%4+1]})]}),n===o&&e.jsxs("form",{className:"row tile",onSubmit:c=>{c.preventDefault(),r([...s,i]),t(-1)},children:[e.jsx("input",{className:"grow",value:i,required:!0,onChange:c=>a(c.target.value)}),e.jsx("button",{children:"Branch"}),e.jsx("button",{type:"button",onClick:()=>t(-1),children:"×"})]})]},o))]})]})}p("f",Object.freeze(Object.defineProperty({__proto__:null,default:G},Symbol.toStringTag,{value:"Module"})))})}}));
