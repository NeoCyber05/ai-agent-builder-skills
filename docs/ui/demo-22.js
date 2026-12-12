System.register(["./runtime.js"],(function(y,q){"use strict";var p,e,g;return{setters:[w=>{p=w.r,e=w.j,g=w.R}],execute:(function(){function w({children:s,...r}){return e.jsx("div",{className:"r",...r,children:s})}function j({onAction:s}){const r=[["Summarize a meeting","Summarize {planning} with {the team}. List decisions and owners."],["Write release notes","Write release notes for {Relay} {2.4} for {existing users}. Keep the tone {friendly} and group changes into New, Improved and Fixed."],["Explain an error","Explain {this timeout} to {a beginner}."],["Draft a cold email","Write to {Priya} about {our new launch}."]],[n,a]=p.useState(1),[l,o]=p.useState(""),[i,t]=p.useState({}),[d,h]=p.useState(""),c=r[n][1].split(/[{}]/),f=c.map((u,x)=>i[n+"-"+x]??u).join("");return e.jsxs("div",{className:"ex-prompt-library",style:{width:"100%",maxWidth:680},children:[e.jsx("style",{children:`.ex-prompt-library{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-prompt-library *{box-sizing:border-box;min-width:0}
.ex-prompt-library :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-prompt-library :is(button,select,summary){cursor:pointer}
.ex-prompt-library button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-prompt-library button:hover,.ex-prompt-library button[aria-pressed=true]{background:#8883}
.ex-prompt-library button:disabled{opacity:.4;cursor:default}
.ex-prompt-library .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-prompt-library .primary:hover{opacity:.84}
.ex-prompt-library .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-prompt-library .r+.r{margin-top:9px}
.ex-prompt-library .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-prompt-library .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-prompt-library .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-prompt-library .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-prompt-library .tabs button[aria-pressed=true],.ex-prompt-library .tabs button:hover{color:inherit;background:#8883}
.ex-prompt-library small,.ex-prompt-library .quiet{color:var(--dim);font-weight:430}
.ex-prompt-library small{font-size:11.5px}
.ex-prompt-library .push{margin-left:auto}
.ex-prompt-library .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-prompt-library hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-prompt-library progress{accent-color:var(--blue)}
.ex-prompt-library :is(h2,h3,p){margin:0}
.ex-prompt-library button svg{flex:none}
.ex-prompt-library option{background:var(--plate)}
@container(max-width:620px){.ex-prompt-library .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-prompt-library .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-prompt-library *{animation:none!important;transition:none!important}}
.ex-prompt-library .split{display:grid;grid-template-columns:32% 1fr;gap:15px}.ex-prompt-library .split input{margin:3px 0}.ex-prompt-library p{overflow-wrap:anywhere}@container(max-width:480px){.ex-prompt-library .split{grid-template-columns:1fr}}`}),e.jsxs("div",{className:"box",children:[e.jsxs("div",{className:"split",children:[e.jsxs("div",{children:[e.jsx("b",{children:"Prompts"}),e.jsx("input",{value:l,onChange:u=>o(u.target.value),placeholder:"Search templates…"}),r.map(([u],x)=>u.toLowerCase().includes(l.toLowerCase())&&e.jsx("button",{style:{display:"block",marginTop:5},"aria-pressed":x===n,onClick:()=>{h(""),a(x)},children:u},u))]}),e.jsxs("div",{children:[e.jsx("b",{children:r[n][0]}),e.jsx("br",{}),e.jsx("br",{}),c.map((u,x)=>x%2?e.jsx("input",{"aria-label":"Variable "+x,style:{width:(i[n+"-"+x]??u).length+3+"ch",background:"#4477dd44",padding:4},value:i[n+"-"+x]??u,onChange:m=>{t({...i,[n+"-"+x]:m.target.value}),h("")}},x):u),e.jsx("hr",{}),e.jsx("small",{children:"PREVIEW"}),e.jsx("p",{className:"box",children:f})]})]}),e.jsx("hr",{}),e.jsxs(w,{children:[e.jsxs("small",{children:["~",Math.ceil(f.length/4)," tokens"]}),e.jsx("button",{className:"push",onClick:async()=>{await navigator.clipboard.writeText(f),h("Copied")},children:d||"Copy"}),e.jsx("button",{className:"primary",onClick:()=>{s?.(f),h("Selected")},children:"Use prompt →"})]})]})]})}y("p",Object.freeze(Object.defineProperty({__proto__:null,default:j},Symbol.toStringTag,{value:"Module"})));const k=`.demo-rate-limit-planner {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 580px;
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
  & .ok {
    color: #68d79b;
  }
  & .bad {
    color: #ff8478;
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
`;function v(){const[s,r]=p.useState([3,8,9,12]),n=[46,82,74,36],a=["#888","#ad71ef","#41bfb7","#e549a0"],l=Array.from({length:49},(i,t)=>s.reduce((d,h,c)=>d+n[c]*Math.max(0,1-Math.abs(h-t/2)/3),0)),o=Math.round(Math.max(...l));return e.jsxs("div",{className:"demo-rate-limit-planner",children:[e.jsx("style",{children:k}),e.jsxs("div",{className:"panel stack",children:[e.jsxs("div",{className:"row wrap",children:[e.jsx("b",{children:"Rate limit"}),e.jsxs("span",{className:"end "+(o>120?"bad":"ok"),children:["Peak ",o,"k"]}),e.jsx("button",{className:"tile",onClick:()=>r([3,8,13,18]),children:"Spread out"})]}),e.jsx("small",{children:"4 runs · 41M tokens · 120k / min"}),e.jsxs("svg",{viewBox:"0 0 500 150",children:[e.jsx("path",{d:"M110 44H495",stroke:"salmon",strokeDasharray:"2 4"}),e.jsx("polyline",{points:l.map((i,t)=>110+t*8+","+(140-i*.8)).join(" "),fill:"none",stroke:"#ba80ff",strokeWidth:"2"}),e.jsx("text",{x:"69",y:"48",fill:"salmon",fontSize:"11",children:"120k"})]}),s.map((i,t)=>e.jsxs("label",{className:"row",children:[e.jsx("span",{style:{width:"25%"},children:["Inbox triage","Lead research","Report writer","Code review"][t]}),(6+i)%24,":00",e.jsx("input",{className:"grow",style:{accentColor:a[t]},type:"range",min:"0",max:"22",value:i,onChange:d=>r(s.map((h,c)=>t===c?+d.target.value:h))}),n[t],"k"]},t)),e.jsx("small",{children:o>120?"Over limit · separate overlapping runs":"All runs under limit"})]})]})}y("r",Object.freeze(Object.defineProperty({__proto__:null,default:v},Symbol.toStringTag,{value:"Module"})));const N=`.demo-reasoning-summary {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 460px;
  width: 100%;
  margin: auto;
  color: #ededee;
  font:
    500 14px/1.45 "Inter Variable",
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
  & .grid {
    display: grid;
    gap: 8px;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  & .mark {
    color: #429bff;
    font-weight: bold;
    letter-spacing: 0;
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
`;function S({value:s,color:r="#419dfa",height:n=6}){return e.jsx("div",{style:{height:n,background:"#ffffff11",borderRadius:4,overflow:"hidden"},children:e.jsx("div",{style:{width:Math.min(100,s)+"%",height:"100%",background:r,transition:"width .4s"}})})}function C(){const[s,r]=p.useState(!1),[n,a]=p.useState(-1),l=[3.3,2.2,1.6,1.8],o=["#ff4e3a","#e4b822","#60c794","#239eff"];return e.jsxs("div",{className:"demo-reasoning-summary",children:[e.jsx("style",{children:N}),e.jsxs("div",{className:"panel stack",children:[e.jsxs("div",{className:"row",children:[e.jsx("span",{className:"mark",children:"⠿"}),"Reasoning",e.jsx("b",{className:"end",children:"8.9s"})]}),e.jsx("div",{className:"row",style:{gap:2,margin:"10px 0"},children:l.map((i,t)=>e.jsx("div",{style:{flex:i},children:e.jsx(S,{value:100,color:o[t],height:8})},i))}),e.jsx("div",{className:"grid",children:["Search","Analyze","Code","Test"].map((i,t)=>e.jsxs("button",{className:"row","aria-pressed":n===t,onClick:()=>a(n===t?-1:t),children:[e.jsx("span",{style:{color:o[t]},children:"◈"}),i,e.jsxs("b",{className:"end",children:[l[t],"s"]})]},i))}),e.jsx("div",{className:"rule stack",children:["Claude Opus 5.5","Grok 5","GPT-5.5"].map((i,t)=>e.jsxs("div",{className:"row",style:{opacity:n===-1||Math.min(2,n)===t?1:.4},children:["✦ ",i,e.jsx("small",{className:"end",children:["Researching 3.3s","Analyzing 2.2s","Solving 3.4s"][t]})]},i))}),e.jsx("button",{className:"rule",onClick:()=>r(!s),children:"◉ ◈ ◍ ◇　Searched 24 sources　☷"}),s&&e.jsx("small",{children:"GitHub · 9　Notion · 6　Linear · 5　Figma · 4"})]})]})}y("a",Object.freeze(Object.defineProperty({__proto__:null,default:C},Symbol.toStringTag,{value:"Module"})));const R=`.demo-repo-map {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 560px;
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
  & .clip {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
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
`;function z({labels:s,value:r,onChange:n}){return e.jsx("div",{className:"tabs",children:s.map((a,l)=>e.jsx("button",{"aria-pressed":l===r,onClick:()=>n(l),children:a},a))})}function P(){const[s,r]=p.useState(-1),[n,a]=p.useState(null),l="layout.tsx page.ts page.tsx auth.ts session.ts auth.test.ts session.test.ts home.tsx route.ts login.spec.ts LoginForm.tsx Sidebar.tsx Dialog.tsx api.ts db.ts auth.md package.json Header.tsx Toast.tsx utils.ts setup.md README.md index.ts".split(" "),o=["#3b3248","#2a4049","#32433c","#2d2d30"];return e.jsxs("div",{className:"demo-repo-map",children:[e.jsx("style",{children:R}),e.jsxs("div",{className:"stack",children:[e.jsxs("div",{className:"row",children:[e.jsx("b",{children:"▱ acme/web"}),e.jsx("small",{children:"feat/token-refresh"}),e.jsx("small",{className:"end",children:"12 of 23 files changed"})]}),e.jsx(z,{value:s,onChange:i=>r(s===i?-1:i),labels:["⠿ Auth agent","⠿ UI agent","⠿ Test agent"]}),e.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(9,minmax(0,1fr))",gridAutoFlow:"dense",gridAutoRows:43,gap:3},children:l.map((i,t)=>{const d=t%2?3:t%3;return e.jsxs("button",{className:"clip",style:{gridColumn:"span "+(t%3===0?2:1),gridRow:"span "+(t%4<2?2:1),background:o[d],padding:4,opacity:s<0||s===d?1:.4,outline:n===t?"1px dashed #569cff":"none"},onClick:()=>a(t),children:[i,e.jsx("br",{}),e.jsx("small",{children:d===3?90+t*7+" lines":"+"+(t+12)+" −"+t})]},i)})}),n!==null&&e.jsxs("small",{children:["src/",l[n]," · ",90+n*7," lines"]})]})]})}y("b",Object.freeze(Object.defineProperty({__proto__:null,default:P},Symbol.toStringTag,{value:"Module"})));const _=`.demo-rerank-list {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 390px;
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
`;function T({value:s,color:r="#419dfa",height:n=6}){return e.jsx("div",{style:{height:n,background:"#ffffff11",borderRadius:4,overflow:"hidden"},children:e.jsx("div",{style:{width:Math.min(100,s)+"%",height:"100%",background:r,transition:"width .4s"}})})}function M(s,r,n=1e3){const[a,l]=g.useState(s),[o,i]=g.useState(!0);return g.useEffect(()=>{if(o&&a<r){const d=setTimeout(()=>l(a+1),n);return()=>clearTimeout(d)}},[a,o,r,n]),[a,e.jsx("button",{onClick:()=>{a===r&&l(0),i(a===r||!o)},children:a===r?"Replay":o?"Pause":"Resume"}),l]}function I(){const[s,r]=M(1,6,1300),[n,a]=p.useState(-1),l=["Billing › Payment methods","Billing › Pending holds","Pricing","Charged twice on the 1st","Refunds","Invoices › Proration"],o=[.22,.93,.12,.98,.62,.34],i=[0,1,2,3,4,5];return s===6&&i.sort((t,d)=>o[d]-o[t]),e.jsxs("div",{className:"demo-rerank-list",children:[e.jsx("style",{children:_}),e.jsxs("div",{className:"panel stack",children:[e.jsxs("div",{className:"row",children:[e.jsx("b",{children:"⠿　Reranker"}),e.jsxs("small",{className:"end",children:["Reranking ",s,"/6"]}),r]}),e.jsx("b",{children:"⌕　Why was my card charged twice?"}),e.jsxs("div",{className:"tile stack",children:[e.jsx("small",{children:"6 chunks　　　　　　Relevance"}),i.map((t,d)=>e.jsxs("button",{className:"row","aria-pressed":n===t,onClick:()=>a(t),style:{borderTop:s===6&&d===3?"1px dashed #56bcff":"none",opacity:s===6&&d>2?.5:1},children:[d+1,e.jsxs("div",{className:"grow",children:[e.jsx("b",{children:l[t]}),e.jsx("div",{className:n===t?"":"clip",children:e.jsx("small",{children:["Add a card under Settings → Billing.","A pending hold may appear beside the charge.","Plans are billed monthly.","One charge was temporary and disappeared.","Refunds take 5–10 business days.","Mid-month upgrades add prorated charges."][t]})})]}),e.jsx("div",{style:{width:"12%"},children:e.jsx(T,{value:o[t]*100,color:t<s?"#368fdb":"#666"})}),o[t].toFixed(2)]},t))]})]})]})}y("c",Object.freeze(Object.defineProperty({__proto__:null,default:I},Symbol.toStringTag,{value:"Module"})));const A=`.demo-response-stream {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 680px;
  width: 100%;
  margin: auto;
  color: #ededee;
  font:
    500 16px/1.45 "Inter Variable",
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
  & .tile {
    border-radius: 8px;
    background: #272729;
    border: 1px solid #313134;
    padding: 9px;
  }
  & .mute {
    color: #9f9fa4;
  }
  & .blue {
    color: #59adff;
  }
  & .mark {
    color: #429bff;
    font-weight: bold;
    letter-spacing: 0;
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
`;function L(s,r,n=1e3){const[a,l]=g.useState(s),[o,i]=g.useState(!0);return g.useEffect(()=>{if(o&&a<r){const d=setTimeout(()=>l(a+1),n);return()=>clearTimeout(d)}},[a,o,r,n]),[a,e.jsx("button",{onClick:()=>{a===r&&l(0),i(a===r||!o)},children:a===r?"Replay":o?"Pause":"Resume"}),l]}function O(){const[s,r]=p.useState(""),[n,a]=p.useState(""),[l,o]=p.useState(1),[i,t]=p.useState(""),[d,h]=p.useState(!0),c="Roll the new billing page out in three steps. First, ship it behind a flag to the internal team for a week and monitor checkout completion. Next, enable it for 5% of customers. Compare errors and payment success rates against the old page. Finally, increase traffic in stages while keeping rollback available.".split(" "),[f,u]=L(20,c.length,340);return e.jsxs("div",{className:"demo-response-stream",children:[e.jsx("style",{children:A}),e.jsxs("div",{className:"stack",tabIndex:0,onKeyDown:x=>{x.key==="Escape"&&u.props.children==="Pause"&&u.props.onClick()},children:[e.jsx("div",{className:"tile end",style:{maxWidth:"80%",marginBottom:15},children:"How should we roll out the new billing page?"}),e.jsxs("div",{className:"row",children:[e.jsx("span",{className:"mark",children:"⠿"}),e.jsx("b",{children:"Atlas"}),e.jsx("span",{className:"mute",children:f===c.length?"Done":u.props.children==="Pause"?"Writing":"Stopped"})]}),e.jsxs("div",{style:{marginLeft:24},children:[c.slice(0,f).join(" "),e.jsx("span",{className:"blue",children:f<c.length?" ▏":""}),i&&e.jsxs("p",{className:"blue",children:["↳ ",i]})]}),e.jsx("div",{className:"row",style:{marginLeft:24},children:e.jsx("button",{className:"tile",onClick:u.props.onClick,children:u.props.children==="Pause"?"□ Stop　Esc":u.props.children})})]})]})}y("d",Object.freeze(Object.defineProperty({__proto__:null,default:O},Symbol.toStringTag,{value:"Module"})));const E=`.demo-review-center {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 600px;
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
  & .strong {
    background: #eee;
    color: #17171a;
    font-weight: 600;
  }
  & .clip {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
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
  & .center {
    text-align: center;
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
`;function B({labels:s,value:r,onChange:n}){return e.jsx("div",{className:"tabs",children:s.map((a,l)=>e.jsx("button",{"aria-pressed":l===r,onClick:()=>n(l),children:a},a))})}function $(){const s=["Redline §7.2 Limitation of liability","Pay INV-2207 from Acme","Split customers.name into fields","Rotate the Stripe API keys","Refund order #4821 for Maya","Tag 14 tickets as Billing","Bump stripe-js to 4.2.1","Post release notes"],[r,n]=p.useState(s.map((m,b)=>b)),[a,l]=p.useState(0),[o,i]=p.useState(!1),[t,d]=p.useState(["Each party’s total liability is limited to fees paid in the 24 months before the claim.","Invoice for $240 due Friday.","Backfill first and last name fields.","Prepare replacement keys and verify integration.","Return $38 to the original card.","Apply the billing label to selected conversations.","Update package and run checkout tests.","Share the draft with the product team."]),h=r.filter(m=>a===0||a===1&&m===0||a===2&&[1,3,4].includes(m)),c=h[0],[f,u]=p.useState("");function x(m){c!==void 0&&(i(!1),u(m+" · "+s[c]),n([...r.filter(b=>b!==c),...m==="Skipped"?[c]:[]]))}return e.jsxs("div",{className:"demo-review-center",children:[e.jsx("style",{children:E}),e.jsxs("div",{className:"panel stack",tabIndex:0,onKeyDown:m=>{if(o)return;const b=m.key.toLowerCase();b==="e"?i(!0):["a","r","s"].includes(b)&&x({a:"Approved",r:"Rejected",s:"Skipped"}[b])},children:[e.jsxs("div",{className:"row",children:[e.jsx("b",{children:"◉ Review center"}),e.jsxs("small",{children:[8-r.length," of 8 reviewed · oldest 14m"]})]}),e.jsxs("div",{className:"rule grid mobile-stack",style:{gridTemplateColumns:"minmax(0,36%) minmax(0,1fr)"},children:[e.jsxs("div",{className:"stack",children:[e.jsx(B,{labels:["All","High risk","Unsure"],value:a,onChange:l}),h.map(m=>e.jsxs("button",{className:"clip","aria-pressed":m===c,onClick:()=>{i(!1),n([m,...r.filter(b=>b!==m)])},children:["✦　",s[m]]},m))]}),c!==void 0?e.jsxs("div",{className:"stack tile",children:[e.jsxs("b",{children:[["Legal","Finance","Data","Ops","Support","Triage","Coder","Writer"][c]," ","agent"]}),e.jsx("p",{children:s[c]}),e.jsx("small",{children:c===0?"Why · Northwind requested unlimited liability. The playbook caps it at twelve months.":"Review this proposed action before continuing."}),o?e.jsx("textarea",{autoFocus:!0,rows:4,value:t[c],onChange:m=>d(t.map((b,H)=>c===H?m.target.value:b))}):e.jsx("p",{children:t[c]}),e.jsxs("div",{className:"row wrap",children:[e.jsx("button",{className:"strong",onClick:()=>x("Approved"),children:"Approve"}),e.jsx("button",{onClick:()=>i(!o),children:o?"Save":"Edit"}),e.jsx("button",{onClick:()=>x("Rejected"),children:"Reject"}),e.jsx("button",{onClick:()=>x("Skipped"),children:"Skip"})]})]}):e.jsx("small",{children:"Queue clear"})]}),e.jsx("small",{children:f})]})]})}y("e",Object.freeze(Object.defineProperty({__proto__:null,default:$},Symbol.toStringTag,{value:"Module"})));const W=`.demo-rewind-branches {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 620px;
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
  & .mute {
    color: #9f9fa4;
  }
  & .bad {
    color: #ff8478;
  }
  & .blue {
    color: #59adff;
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
`;function V({value:s,color:r="#419dfa",height:n=6}){return e.jsx("div",{style:{height:n,background:"#ffffff11",borderRadius:4,overflow:"hidden"},children:e.jsx("div",{style:{width:Math.min(100,s)+"%",height:"100%",background:r,transition:"width .4s"}})})}function D(s,r,n=1e3){const[a,l]=g.useState(s),[o,i]=g.useState(!0);return g.useEffect(()=>{if(o&&a<r){const d=setTimeout(()=>l(a+1),n);return()=>clearTimeout(d)}},[a,o,r,n]),[a,e.jsx("button",{onClick:()=>{a===r&&l(0),i(a===r||!o)},children:a===r?"Replay":o?"Pause":"Resume"}),l]}function F(){const[s,r,n]=D(23,33),[a,l]=p.useState(1);return e.jsxs("div",{className:"demo-rewind-branches",children:[e.jsx("style",{children:W}),e.jsxs("div",{className:"panel stack",children:[e.jsxs("div",{className:"row wrap",children:[e.jsx("b",{children:"↶　Migrate billing to Stripe v2"}),e.jsxs("small",{children:["Attempt ",a+1]}),e.jsxs("span",{className:"end",children:["0:",s," / 0:33"]}),r]}),e.jsxs("div",{className:"chart stack rule",style:{minHeight:165},children:[e.jsx("small",{children:"0:00　　　　　 0:10　　　　　 0:20　　　　　　 0:30"}),e.jsx("b",{children:"⠿ Attempt 1"}),e.jsxs("div",{className:"row wrap",children:[["Read schema","Write migration","Run migration","Drop old table"].map((o,i)=>e.jsx("button",{className:i<2?"blue tile":"mute tile",onClick:()=>{l(a+1),n(5+i*6)},children:o},o)),e.jsx("small",{className:"bad",children:"× 12 tests fail"})]}),e.jsxs("div",{style:{marginLeft:"37%",color:"#c78bff"},children:["╰── Attempt ",a+1,e.jsx("div",{className:"tile",children:s<20?"Add backfill":s<33?"Run migration":"✓ Tests passed"})]}),e.jsx("div",{style:{position:"absolute",left:s/40*100+"%",height:"100%",borderLeft:"1px solid #438ad1",pointerEvents:"none"}})]}),e.jsxs("div",{className:"tile stack",children:[e.jsx("small",{children:"Context　200k window"}),[49,46,a>1?38:0].map((o,i)=>e.jsxs("div",{className:"row",children:["⠿ Attempt ",i+1,e.jsx("div",{className:"grow",children:e.jsx(V,{value:o/2,color:i?"#8766a5":"#428fcd"})}),o,"k"]},i))]})]})]})}y("f",Object.freeze(Object.defineProperty({__proto__:null,default:F},Symbol.toStringTag,{value:"Module"})))})}}));
