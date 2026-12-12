System.register(["./runtime.js"],(function(y,de){"use strict";var x,e,R,A,P,z;return{setters:[j=>{x=j.r,e=j.j,R=j.X,A=j.a7,P=j.e,z=j.R}],execute:(function(){const j=["#44adff","#b282ff","#f451a5","#ffad4f","#3bcbba","#65d593","#f77961","#8e97ff"];function I({children:a,color:r="#b5b5bb"}){return e.jsx("span",{className:"chip",style:{color:r,background:r+"1a"},children:a})}function M({i:a=0}){return e.jsx("span",{className:"mark",style:{color:j[a%j.length]}})}function O({children:a,close:r}){return e.jsxs("div",{className:"foot line",role:"status",children:[e.jsx("span",{className:"fill",children:a}),e.jsx("button",{type:"button","aria-label":"Close details",onClick:r,children:e.jsx(R,{size:"1.2em"})})]})}const T=[["Plan the report","Opus 5.5","0","9","$0.04","4.1k in · 960 out · 3.0s"],["Researcher","Gemini","9","7","$0.03","38.4k in · 1.3k out · 8.5s"],["Write the report","Opus 5.5","16","54","$0.25","21.8k in · 5.6k out · 7.5s"],["Reviewer","Haiku 5.5","70","7","$0.03","26k in · 700 out · 3.3s"],["Apply review","Sonnet 5.5","77","22","$0.10","24.5k in · 1.9k out · 2.8s"],["Save report","Notion","99","1","$0.01","875ms"]];function W(){const[a,r]=x.useState(-1),[n,s]=x.useState(!1);return e.jsxs("div",{className:"local-cost-waterfall",children:[e.jsx("style",{children:H}),e.jsxs("div",{className:"surface",children:[e.jsxs("div",{className:"line",children:[e.jsx("b",{children:"✧ Run cost"}),e.jsx("small",{className:"fill",children:"Report on LLM API prices in 2026"}),["Cost","Tokens"].map((t,i)=>e.jsx("button",{type:"button",className:"chip","aria-pressed":!!i===n,onClick:()=>s(!!i),children:t},t)),e.jsx(I,{color:"#65d593",children:"Done"})]}),e.jsx("div",{className:"cols foot head",children:["TOTAL COST","TOTAL TOKENS","MOST EXPENSIVE"].map((t,i)=>e.jsxs("div",{children:[e.jsx("small",{children:t}),e.jsx("br",{}),e.jsx("b",{children:["$0.46","125k","Write the report · $0.25"][i]})]},t))}),e.jsxs("div",{className:"timeline",children:[e.jsxs("div",{className:"line",children:[e.jsx("div",{className:"who"}),e.jsx("div",{className:"line fill",style:{justifyContent:"space-between"},children:["$0","$0.20","$0.40"].map(t=>e.jsx("small",{children:t},t))}),e.jsx("div",{className:"duration"})]}),T.map(([t,i,o,d,c,l],p)=>e.jsxs("div",{className:"lane line",children:[e.jsxs("div",{className:"who",children:[e.jsx(M,{i:p})," ",t]}),e.jsx("div",{className:"track",children:e.jsx("button",{type:"button",className:"span","aria-pressed":p===a,onClick:()=>r(p),title:i+" · "+l,style:{left:(n?[0,4,36,58,79,99][p]:o)+"%",width:(n?[4,32,22,21,20,1][p]:d)+"%",backgroundColor:"#514462",color:"#f2eaff"},children:e.jsx("span",{children:i})})}),e.jsx("small",{className:"duration",children:c})]},t))]}),a>=0&&e.jsxs(O,{close:()=>r(-1),children:[e.jsx("b",{children:T[a][1]})," · ",T[a][5]]})]})]})}const H=`.local-cost-waterfall {
  width: 100%;
  max-width: 756px;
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
  .who {
    width: 31%;
  }
  .duration {
    width: 22%;
  }
  .span {
    padding: 0;
    height: 41%;
    top: 29%;
    font-size: 0;
  }
  .track {
    height: 3em;
  }
  .lane {
    border: 0;
  }
}
`;y("c",Object.freeze(Object.defineProperty({__proto__:null,default:W},Symbol.toStringTag,{value:"Module"})));const D=["#44adff","#b282ff","#f451a5","#ffad4f","#3bcbba","#65d593","#f77961","#8e97ff"];function B({i:a=0}){return e.jsx("span",{className:"mark",style:{color:D[a%D.length]}})}function V({children:a,close:r}){return e.jsxs("div",{className:"foot line",role:"status",children:[e.jsx("span",{className:"fill",children:a}),e.jsx("button",{type:"button","aria-label":"Close details",onClick:r,children:e.jsx(R,{size:"1.2em"})})]})}const $=[["Planner","Plan","0","9","11s","Issue plan"],["Researcher","Research","9","14","17s","Read brief"],["Coder","Write fix","20","33","40s","Implementation"],["Linter","Lint","52","9","11s","Static checks"],["Test Runner","Run tests","58","20","24s","Test suite"],["Writer","Draft changelog","9","33","40s","Release summary"],["Translator","Translate","42","18","22s","Localize summary"],["Screenshot Bot","Screenshots","60","20","24s","Verify UI"],["Reviewer","Review","80","18","22s","Final approval"]];function q(){const[a,r]=x.useState(-1),[n,s]=x.useState(0);return e.jsxs("div",{className:"local-critical-path",children:[e.jsx("style",{children:K}),e.jsxs("div",{className:"surface",children:[e.jsxs("div",{className:"line",children:[e.jsxs("div",{children:[e.jsx("b",{children:"Ship v2.4"}),e.jsx("br",{}),e.jsxs("small",{children:["Critical path · 8 spans · ",126-n,"s vs 126s"]})]}),e.jsx("button",{type:"button",className:"end",onClick:()=>s(0),children:"↻ Reset"})]}),e.jsxs("div",{className:"timeline",children:[e.jsxs("div",{className:"line",children:[e.jsx("div",{className:"who"}),e.jsx("div",{className:"line fill",style:{justifyContent:"space-between"},children:["0s","30s","1m","1m 30s","2m"].map(t=>e.jsx("small",{children:t},t))}),e.jsx("div",{className:"duration"})]}),$.map(([t,i,o,d,c,l],p)=>e.jsxs("div",{className:"lane line",children:[e.jsxs("div",{className:"who",children:[e.jsx(B,{i:p})," ",t]}),e.jsx("div",{className:"track",children:e.jsx("button",{type:"button",className:"span","aria-pressed":p===a,onClick:()=>r(p),title:i+" · "+l,style:{color:D[p%8],backgroundColor:D[p%8]+"21",width:(p===6?18-n/1.22:d)+"%",left:(p>6?Number(o)-n/1.22:o)+"%"},children:e.jsx("span",{children:i})})}),e.jsx("small",{className:"duration",children:c})]},t))]}),e.jsxs("label",{className:"line foot",children:["Shorten translation"," ",e.jsx("input",{type:"range",value:n,min:"0",max:"20",onChange:t=>s(+t.target.value)}),"Save ",n,"s"]}),a>=0&&e.jsxs(V,{close:()=>r(-1),children:[e.jsx("b",{children:$[a][1]})," · ",$[a][5]]})]})]})}const K=`.local-critical-path {
  width: 100%;
  max-width: 655px;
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
    height: 2.65em;
  }
  .span {
    font-size: 0.85em;
  }
}
`;y("a",Object.freeze(Object.defineProperty({__proto__:null,default:q},Symbol.toStringTag,{value:"Module"})));const G={figma:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20384%22%3E%3Cpath%20fill%3D%22%230acf83%22%20d%3D%22M64%20384c35.328%200%2064-28.672%2064-64v-64H64c-35.328%200-64%2028.672-64%2064s28.672%2064%2064%2064%22%2F%3E%3Cpath%20fill%3D%22%23a259ff%22%20d%3D%22M0%20192c0-35.328%2028.672-64%2064-64h64v128H64c-35.328%200-64-28.672-64-64%22%2F%3E%3Cpath%20fill%3D%22%23f24e1e%22%20d%3D%22M0%2064C0%2028.672%2028.672%200%2064%200h64v128H64C28.672%20128%200%2099.328%200%2064%22%2F%3E%3Cpath%20fill%3D%22%23ff7262%22%20d%3D%22M128%200h64c35.328%200%2064%2028.672%2064%2064s-28.672%2064-64%2064h-64z%22%2F%3E%3Cpath%20fill%3D%22%231abcfe%22%20d%3D%22M256%20192c0%2035.328-28.672%2064-64%2064s-64-28.672-64-64s28.672-64%2064-64s64%2028.672%2064%2064%22%2F%3E%3C%2Fsvg%3E","linear-icon":"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20256%22%3E%3Cpath%20fill%3D%22%23222326%22%20d%3D%22m8.174%20102.613l145.213%20145.213c2.12%202.12%201.097%205.72-1.85%206.27a128%20128%200%200%201-15.02%201.896a3.78%203.78%200%200%201-2.92-1.109L1.117%20122.403a3.78%203.78%200%200%201-1.109-2.92c.34-5.095.978-10.107%201.896-15.02c.55-2.947%204.15-3.97%206.27-1.85m-4.092%2058.796c-.97-3.614%203.3-5.894%205.946-3.248l87.81%2087.811c2.647%202.646.367%206.915-3.247%205.946c-44.03-11.805-78.704-46.478-90.51-90.509m12.727-97.245c1.233-2.135%204.147-2.463%205.89-.719L192.556%20233.3c1.744%201.744%201.417%204.658-.72%205.891a128%20128%200%200%201-11.1%205.705c-1.43.65-3.11.322-4.22-.79L11.893%2079.487c-1.111-1.112-1.439-2.79-.79-4.221a128%20128%200%200%201%205.706-11.1M127.86%200C198.63%200%20256%2057.37%20256%20128.14c0%2037.57-16.168%2071.362-41.926%2094.8c-1.487%201.354-3.768%201.264-5.19-.157L33.217%2047.116c-1.421-1.422-1.51-3.703-.158-5.19C56.498%2016.168%2090.291%200%20127.86%200%22%2F%3E%3C%2Fsvg%3E","vercel-icon":"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20222%22%3E%3Cpath%20d%3D%22m128%200l128%20221.705H0z%22%2F%3E%3C%2Fsvg%3E",framer:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20384%22%3E%3Cpath%20d%3D%22M0%200h256v128H128zm0%20128h128l128%20128H128v128L0%20256z%22%2F%3E%3C%2Fsvg%3E","loom-icon":"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20256%22%3E%3Cpath%20fill%3D%22%23625df5%22%20d%3D%22M256%20113.765h-74.858l64.83-37.43l-14.237-24.667l-64.83%2037.43l37.421-64.825l-24.667-14.246l-37.421%2064.826V0h-28.476v74.86L76.326%2010.027L51.667%2024.266L89.096%2089.09L24.265%2051.668l-14.238%2024.66l64.83%2037.43H0v28.477h74.85l-64.823%2037.43l14.238%2024.667l64.824-37.423l-37.43%2064.825l24.667%2014.239l37.429-64.832V256h28.476v-74.853l37.422%2064.826l24.665-14.239l-37.428-64.832l64.83%2037.43l14.24-24.667l-64.825-37.423h74.85v-28.477zM128%20166.73c-21.472%200-38.876-17.403-38.876-38.876S106.528%2088.977%20128%2088.977s38.875%2017.404%2038.875%2038.876c0%2021.473-17.403%2038.876-38.875%2038.876%22%2F%3E%3C%2Fsvg%3E"};function S(a){return e.jsx("img",{src:G[a],width:18,height:18,alt:"",style:{flexShrink:0}})}function E({children:a,...r}){return e.jsx("div",{className:"r",...r,children:a})}function J({children:a,color:r="#64baff"}){return e.jsx("span",{style:{fontSize:"0.86em",borderRadius:5,padding:"3px 6px",background:r+"20",color:r},children:a})}function Q({onAction:a}){const r=[S("figma"),S("linear-icon"),S("vercel-icon"),S("framer"),S("loom-icon")],n=[["Figma","Design","figma.com","Mar 12, 2026"],["Linear","Issue tracking","linear.app","Apr 8, 2026"],["Vercel","Hosting","vercel.com","May 6, 2026"],["Framer","Website","framer.com","Sep 28, 2026"],["Loom","Video","loom.com","Nov 18, 2026"]],[s,t]=x.useState([n]),[i,o]=x.useState(0),[d,c]=x.useState([]),l=s[i];function p(m){t([...s.slice(0,i+1),m]),o(i+1),c([]),a?.(m)}function C(m,u,f){const g=l.map(b=>b.slice());f.trimEnd().split(`
`).forEach((b,k)=>b.split("	").forEach((F,h)=>{h+u<4&&((g[m+k]??=["","","",""])[h+u]=F)})),p(g)}return e.jsxs("div",{className:"ex-data-table",style:{width:"100%",maxWidth:760},children:[e.jsx("style",{children:`.ex-data-table{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-data-table *{box-sizing:border-box;min-width:0}
.ex-data-table :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-data-table :is(button,select,summary){cursor:pointer}
.ex-data-table button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-data-table button:hover,.ex-data-table button[aria-pressed=true]{background:#8883}
.ex-data-table button:disabled{opacity:.4;cursor:default}
.ex-data-table .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-data-table .primary:hover{opacity:.84}
.ex-data-table .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-data-table .r+.r{margin-top:9px}
.ex-data-table .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-data-table .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-data-table .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-data-table .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-data-table .tabs button[aria-pressed=true],.ex-data-table .tabs button:hover{color:inherit;background:#8883}
.ex-data-table small,.ex-data-table .quiet{color:var(--dim);font-weight:430}
.ex-data-table small{font-size:11.5px}
.ex-data-table .push{margin-left:auto}
.ex-data-table .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-data-table hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-data-table progress{accent-color:var(--blue)}
.ex-data-table :is(h2,h3,p){margin:0}
.ex-data-table button svg{flex:none}
.ex-data-table option{background:var(--plate)}
@container(max-width:620px){.ex-data-table .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-data-table .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-data-table *{animation:none!important;transition:none!important}}
.ex-data-table table{width:100%;min-width:570px;border-collapse:collapse;text-align:left}.ex-data-table th,.ex-data-table td{padding:5px;border-bottom:1px solid var(--line)}.ex-data-table th{color:var(--dim);font-weight:500}.ex-data-table td input:not([type=checkbox]){width:100%;background:none;border:0;padding:6px}`}),e.jsxs("div",{className:"box",children:[e.jsxs(E,{children:[e.jsx(J,{children:"▤"}),e.jsx("b",{children:"Design Stack"}),e.jsx("button",{className:"push",disabled:!i,onClick:()=>o(i-1),children:"↶"}),e.jsx("button",{disabled:i>=s.length-1,onClick:()=>o(i+1),children:"↷"})]}),e.jsx("hr",{}),e.jsx("div",{style:{overflowX:"auto"},children:e.jsxs("table",{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:e.jsx("input",{type:"checkbox","aria-label":"Select all",checked:!!l.length&&l.length===d.length,onChange:m=>c(m.target.checked?l.map((u,f)=>f):[])})}),["Tool","Category","Website","Renews"].map(m=>e.jsx("th",{children:m},m))]})}),e.jsx("tbody",{children:l.map((m,u)=>e.jsxs("tr",{style:{background:d.includes(u)?"#4baafa1a":""},children:[e.jsx("td",{children:e.jsx("input",{type:"checkbox","aria-label":"Select "+m[0],checked:d.includes(u),onChange:()=>c(d.includes(u)?d.filter(f=>f!==u):[...d,u])})}),m.map((f,g)=>e.jsx("td",{children:e.jsxs("div",{style:{display:"flex",alignItems:"center"},children:[g===0&&r[u],e.jsx("input",{"aria-label":"Row "+u+" column "+g,defaultValue:f,onPaste:b=>{const k=b.clipboardData.getData("text");k.includes("	")&&(b.preventDefault(),C(u,g,k))},onBlur:b=>{b.target.value!==f&&C(u,g,b.target.value)},onKeyDown:b=>{b.key==="Enter"&&b.target.blur()},style:{color:g===1?["#c790fb","#60aff3","#aaa","#ec78bb","#54c195"][u%5]:void 0}},i+"-"+g)]})},g))]},u))})]})}),e.jsx("br",{}),e.jsxs(E,{children:[e.jsx("button",{onClick:()=>p([...l,["New tool","","",""]]),children:"＋ Add row"}),!!d.length&&e.jsx("button",{onClick:()=>p(l.filter((m,u)=>!d.includes(u))),children:"Remove selected"}),e.jsx("small",{className:"push",children:"Click a cell to edit"})]})]})]})}y("d",Object.freeze(Object.defineProperty({__proto__:null,default:Q},Symbol.toStringTag,{value:"Module"})));function L({children:a,...r}){return e.jsx("div",{className:"r",...r,children:a})}function U({names:a,value:r,set:n}){return e.jsx("div",{className:"tabs",children:a.split("|").map((s,t)=>e.jsx("button",{"aria-pressed":t===r,onClick:()=>n(t),children:s},s))})}function X({onAction:a}){const[r,n]=x.useState(10),[s,t]=x.useState([13,42]),[i,o]=x.useState(3),[d,c]=x.useState(0),[l,p]=x.useState(null),[C,m]=x.useState(null),[u,f]=x.useState(!1),g=h=>new Date(2026,10,h),b=h=>g(h).toLocaleDateString("en",{month:"short",day:"numeric",year:"numeric"}),k=l===null?s:[l,C??l].sort((h,v)=>h-v);function F(h){f(!1),o(-1),l===null?(p(h),m(h)):(t([l,h].sort((v,N)=>v-N)),p(null))}return e.jsxs("div",{className:"ex-date-range-picker",style:{width:"100%",maxWidth:625},children:[e.jsx("style",{children:`.ex-date-range-picker{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-date-range-picker *{box-sizing:border-box;min-width:0}
.ex-date-range-picker :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-date-range-picker :is(button,select,summary){cursor:pointer}
.ex-date-range-picker button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-date-range-picker button:hover,.ex-date-range-picker button[aria-pressed=true]{background:#8883}
.ex-date-range-picker button:disabled{opacity:.4;cursor:default}
.ex-date-range-picker .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-date-range-picker .primary:hover{opacity:.84}
.ex-date-range-picker .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-date-range-picker .r+.r{margin-top:9px}
.ex-date-range-picker .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-date-range-picker .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-date-range-picker .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-date-range-picker .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-date-range-picker .tabs button[aria-pressed=true],.ex-date-range-picker .tabs button:hover{color:inherit;background:#8883}
.ex-date-range-picker small,.ex-date-range-picker .quiet{color:var(--dim);font-weight:430}
.ex-date-range-picker small{font-size:11.5px}
.ex-date-range-picker .push{margin-left:auto}
.ex-date-range-picker .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-date-range-picker hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-date-range-picker progress{accent-color:var(--blue)}
.ex-date-range-picker :is(h2,h3,p){margin:0}
.ex-date-range-picker button svg{flex:none}
.ex-date-range-picker option{background:var(--plate)}
@container(max-width:620px){.ex-date-range-picker .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-date-range-picker .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-date-range-picker *{animation:none!important;transition:none!important}}
.ex-date-range-picker .picker-grid{display:grid;grid-template-columns:100px 1fr 1fr;gap:10px}.ex-date-range-picker .days{display:grid;grid-template-columns:repeat(7,1fr);text-align:center;margin-top:10px}.ex-date-range-picker .picker-grid button{background:transparent;border:0;padding:5px;font-size:12px}.ex-date-range-picker .days button.primary{background:#f4f4f4;color:#111}@container(max-width:550px){.ex-date-range-picker .picker-grid{grid-template-columns:1fr}}`}),e.jsxs("div",{className:"box",children:[e.jsxs(L,{children:[e.jsx(A,{size:17}),b(k[0])," – ",b(k[1]),e.jsx("button",{className:"push",onClick:()=>n(r-1),children:"‹"}),e.jsx("button",{onClick:()=>n(r+1),children:"›"})]}),e.jsx("hr",{}),e.jsxs("div",{className:"picker-grid",children:[e.jsx("div",{children:["Today","Yesterday","Last 7 days","Last 30 days","Last 90 days","This month","Last month"].map((h,v)=>e.jsx("button",{"aria-pressed":i===v,onClick:()=>{f(!1),p(null),n(v===4?8:10),o(v),t([[42,42],[41,41],[36,42],[13,42],[-47,42],[31,42],[1,30]][v])},children:h},h))}),[r,r+1].map(h=>{const v=new Date(2026,h,1),N=Math.round((v-g(1))/864e5)+1;return e.jsxs("div",{children:[e.jsx("center",{children:b(N)}),e.jsxs("div",{className:"days",children:["MTWTFSS".split("").map((_,w)=>e.jsx("small",{children:_},w)),Array.from({length:new Date(2026,h+1,0).getDate()},(_,w)=>e.jsx("button",{onMouseEnter:()=>m(N+w),onClick:()=>F(N+w),className:k.includes(N+w)?"primary":"","aria-pressed":N+w>=k[0]&&N+w<=k[1],style:{gridColumnStart:w===0?(v.getDay()+6)%7+1:void 0},children:w+1},w))]})]},h)})]}),e.jsx("hr",{}),e.jsxs(L,{children:[e.jsx(U,{names:"Off|Previous period|Previous year",value:d,set:c}),e.jsx("button",{className:"primary push",onClick:()=>{f(!0),a?.({range:s,compare:d})},disabled:l!==null,children:u?"Applied ✓":"Apply"})]})]})]})}y("b",Object.freeze(Object.defineProperty({__proto__:null,default:X},Symbol.toStringTag,{value:"Module"})));const Z=`.demo-decision-card {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 420px;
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
  & .bad {
    color: #ff8478;
  }
  & .warn {
    color: #ffb455;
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
`;function Y(){const[a,r]=x.useState(0),[n,s]=x.useState({}),[t,i]=x.useState(""),o=["Which queue should the ingest service use?","How should we handle bad events?","Approve this ingest pipeline?"],d=[[["Kafka","A durable log that can replay after a bad deploy"],["SQS","Managed, nothing to run, but no replay"],["Postgres queue","The database you have may struggle with bursts"],["NATS JetStream","Light, with replay and a smaller community"]],[["Retry","Try three times before moving on"],["Dead letter queue","Save failures for review"]],[["Approve","Proceed with these settings"],["Decline","Leave the pipeline unchanged"]]][a];function c(l){s({...n,[a]:l}),i(""),r((a+1)%3)}return e.jsxs("div",{className:"demo-decision-card",children:[e.jsx("style",{children:Z}),e.jsxs("div",{className:"panel stack",children:[e.jsxs("div",{className:"row",children:[e.jsx("b",{className:"warn",children:"Needs you"}),e.jsx("small",{children:"Ingest pipeline"}),e.jsx("span",{className:"end"}),e.jsx("button",{onClick:()=>r((a+2)%3),children:"‹"}),a+1," of 3",e.jsx("button",{onClick:()=>r((a+1)%3),children:"›"}),e.jsx("button",{onClick:()=>r((a+1)%3),children:"Later"})]}),e.jsx("b",{children:o[a]}),d.map(([l,p],C)=>e.jsxs("button",{className:"row","aria-pressed":n[a]===l,onClick:()=>c(l),children:[e.jsx("span",{children:C+1}),e.jsxs("div",{children:[e.jsx("b",{children:l}),e.jsx("br",{}),e.jsx("small",{children:p})]}),C===0&&!a&&e.jsx("small",{className:"end",children:"Recommended"})]},l)),e.jsx("input",{placeholder:"Something else…",value:t,onChange:l=>i(l.target.value),onKeyDown:l=>l.key==="Enter"&&t&&c(t)})]}),e.jsxs("div",{className:"panel stack",children:[e.jsx("input",{placeholder:"Ask for anything…",value:t,onChange:l=>i(l.target.value)}),e.jsxs("div",{className:"row",children:[e.jsx(P,{size:14}),e.jsx("small",{children:Object.values(n).join(" · ")||"Request approval"}),e.jsx("b",{className:"end",children:"Auto"}),e.jsx("button",{disabled:!t,onClick:()=>c(t),children:"↑"})]})]})]})}y("e",Object.freeze(Object.defineProperty({__proto__:null,default:Y},Symbol.toStringTag,{value:"Module"})));const ee=`.demo-decision-loop {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 670px;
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
  & .ok {
    color: #68d79b;
  }
  & .blue {
    color: #59adff;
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
`;function ae({paths:a}){return e.jsx("svg",{"aria-hidden":"true",viewBox:"0 0 100 100",preserveAspectRatio:"none",style:{position:"absolute",inset:0,width:"100%",height:"100%",zIndex:-1},children:a.map(([r,n,s,t,i="#388ad2",o=1],d)=>e.jsx("path",{d:`M${r} ${n} C${(r+s)/2} ${n},${(r+s)/2} ${t},${s} ${t}`,vectorEffect:"non-scaling-stroke",stroke:i,strokeWidth:o,fill:"none"},d))})}function te(){const[a,r]=x.useState(94),[n,s]=x.useState(38),t=a<85||n>50?3:0;return e.jsxs("div",{className:"demo-decision-loop",children:[e.jsx("style",{children:ee}),e.jsxs("div",{className:"row mobile-stack",style:{position:"relative",isolation:"isolate",gap:20},children:[e.jsx(ae,{paths:[[26,50,42,25],[50,20,50,80],[60,70,78,t?85:15]]}),e.jsxs("div",{className:"node grow stack",children:[e.jsx("b",{children:"▣　Intercom"}),e.jsx("small",{children:"Input"}),e.jsxs("div",{className:"tile",children:[e.jsx("b",{children:"Charged twice for my plan"}),e.jsxs("p",{children:["Hi, I see two charges of ",n," dollars on my card. Can you refund one?"]}),e.jsxs("label",{className:"blue",children:["Amount $",e.jsx("input",{type:"number",min:"1",value:n,onChange:i=>s(+i.target.value),style:{width:60}})]}),"Pro · Refunds 0"]})]}),e.jsxs("div",{className:"stack grow",children:[e.jsxs("div",{className:"node stack",children:[e.jsx("b",{children:"⠿　Ticket triage"}),e.jsx("small",{children:"Claude Haiku 5.5 · Typed output"}),e.jsxs("div",{className:"tile",children:["Choice　Refund　",a,"%"]}),e.jsx("input",{"aria-label":"Refund confidence",type:"range",value:a,onChange:i=>r(+i.target.value)}),"Reply ",100-a,"%"]}),e.jsxs("div",{className:"node stack",children:[e.jsx("b",{children:"Rules"}),e.jsxs("div",{className:"tile",children:["IF　score ≥ 0.85　",a>=85?"✓":"×",e.jsxs("p",{children:["AND　amount ≤ 50　",n<=50?"✓":"×"]}),"AND　refunds < 2　✓"]}),e.jsx("b",{className:"ok",children:t?"Ask a person":"Act alone"})]})]}),e.jsx("div",{className:"stack grow",children:["Refund · Stripe","Reply · Help center","Bug report · Linear","Human review · Support"].map((i,o)=>e.jsx("div",{className:"node "+(t===o?"blue":"mute"),children:i},i))})]})]})}y("f",Object.freeze(Object.defineProperty({__proto__:null,default:te},Symbol.toStringTag,{value:"Module"})));const re=`.demo-decision-pipeline {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 680px;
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
  & .ok {
    color: #68d79b;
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
  & .flow {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 44px 7%;
    isolation: isolate;
    position: relative;
  }
  & .flow button {
    padding: 10px;
  }
  @container (max-width:430px) {
    & .flow {
      grid-template-columns: repeat(2, 1fr);
      gap: 10px;
    }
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
`;function ie({paths:a}){return e.jsx("svg",{"aria-hidden":"true",viewBox:"0 0 100 100",preserveAspectRatio:"none",style:{position:"absolute",inset:0,width:"100%",height:"100%",zIndex:-1},children:a.map(([r,n,s,t,i="#388ad2",o=1],d)=>e.jsx("path",{d:`M${r} ${n} C${(r+s)/2} ${n},${(r+s)/2} ${t},${s} ${t}`,vectorEffect:"non-scaling-stroke",stroke:i,strokeWidth:o,fill:"none"},d))})}function ne(a,r,n=1e3){const[s,t]=z.useState(a),[i,o]=z.useState(!0);return z.useEffect(()=>{if(i&&s<r){const c=setTimeout(()=>t(s+1),n);return()=>clearTimeout(c)}},[s,i,r,n]),[s,e.jsx("button",{onClick:()=>{s===r&&t(0),o(s===r||!i)},children:s===r?"Replay":i?"Pause":"Resume"}),t]}function se(){const[a,r]=ne(4,6,1800),[n,s]=x.useState(-1),t=[["Intercom","Charged twice for my plan","I see two charges of $38"],["Extract","Amount and plan","$38 · Pro"],["Check","Charged twice?","true · 0.97"],["Infer","In refund policy?","true · 0.92"],["Route","Where to send it?","Refund"],["Refund $38","Result","Refund issued"]];return e.jsxs("div",{className:"demo-decision-pipeline",children:[e.jsx("style",{children:re}),e.jsxs("div",{className:"flow",children:[e.jsx(ie,{paths:[[25,22,75,22],[85,35,15,65],[25,77,75,77]]}),t.map(([i,o,d],c)=>e.jsxs("button",{className:"node stack","aria-pressed":n===c,onClick:()=>s(c===n?-1:c),children:[e.jsxs("div",{className:"row",children:[e.jsx("b",{children:i}),e.jsx("span",{className:"end ok",children:c<a?"✓":c===a?"◌":"·"})]}),e.jsxs("div",{className:"tile",children:[e.jsx("small",{children:o}),e.jsx("p",{children:c<a?d:"—"})]}),e.jsx("small",{children:n===c?"Typed output · "+d:c<a?"0."+(42-c*3)+" ms　 $0.00002":"Waiting"})]},i))]}),e.jsx("div",{className:"center",children:r})]})}y("g",Object.freeze(Object.defineProperty({__proto__:null,default:se},Symbol.toStringTag,{value:"Module"})));const le=`.demo-decision-table {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 580px;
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
  & .bad {
    color: #ff8478;
  }
  & .warn {
    color: #ffb455;
  }
  & .scroll {
    overflow: auto;
    max-width: 100%;
    scrollbar-width: thin;
  }
  & .line {
    display: grid;
    grid-template-columns: 4% 13% 13% 16% 10% 14% 12% 18%;
    width: 100%;
    padding: 9px 5px;
    border-bottom: 1px solid #353539;
    color: #aaa;
  }
  & .line[aria-pressed="true"] {
    background: #263b32;
    border-left: 2px solid #6edc9b;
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
`;function oe(){const[a,r]=x.useState(0),n=[["> 500","–","–","–","Review","#refunds","Large refunds"],["≤ 50","–","–","≤ 30","Approve","Refund","Small and recent"],["51–500","Gold","–","≤ 60","Approve","Refund","Loyal customer"],["–","–","Lost","≤ 30","Approve","Refund","Photo required"],["–","–","Changed","> 14","Reject","Reply","Outside window"],["–","–","–","> 60","Reject","Reply","Too late"],["–","–","–","–","Review","Ticket","Anything else"]];return e.jsxs("div",{className:"demo-decision-table",children:[e.jsx("style",{children:le}),e.jsxs("div",{className:"panel stack",children:[e.jsxs("div",{className:"row",children:[e.jsx("b",{children:"⠿　Refund approval"})," v3",e.jsx("small",{className:"end",children:"7 rules　First"})]}),e.jsxs("div",{className:"tile row wrap",children:["◉　Noah Bennett ",e.jsx("small",{children:"Gmail · Order #4790"}),e.jsx("span",{className:"end",children:"Amount $820　Silver　Lost　5 days"})]}),e.jsx("div",{className:"scroll",children:e.jsxs("div",{style:{minWidth:460},children:[e.jsx("div",{className:"line",children:["F","Amount","Tier","Reason","Days","Decision","Next step","Note"].map(s=>e.jsx("b",{children:s},s))}),n.map((s,t)=>e.jsxs("button",{className:"line","aria-pressed":t===a,onClick:()=>r(t),children:[t+1,s.map((i,o)=>e.jsx("span",{className:o===4?t>3&&t<6?"bad":i==="Review"?"warn":"ok":"",children:i},o))]},t))]})}),e.jsxs("div",{className:"rule",children:["Rule ",a+1," → ",n[a].slice(4).join(" · ")]})]})]})}y("h",Object.freeze(Object.defineProperty({__proto__:null,default:oe},Symbol.toStringTag,{value:"Module"})))})}}));
