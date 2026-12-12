System.register(["./runtime.js"],(function(C,je){"use strict";var m,e,$,P,L,O,S,A;return{setters:[j=>{m=j.r,e=j.j,$=j.e,P=j.ae,L=j.af,O=j.ag,S=j.X,A=j.ah}],execute:(function(){function j({children:t,...a}){return e.jsx("div",{className:"r",...a,children:t})}function X({children:t,n:a=2}){return e.jsx("div",{className:"g",style:{"--cols":a},children:t})}function G({v:t,color:a="#46aaff"}){return e.jsx("div",{style:{height:5,borderRadius:10,background:"#8883",overflow:"hidden"},children:e.jsx("div",{style:{background:a,width:t+"%",height:"100%",transition:"width .3s"}})})}function U({onAction:t}){const a=["#519bff","#9765ef","#ed5095","#ed9b32","#18c6b0","#929195"],[i,p]=m.useState(-1),r=s=>{p(s===i?-1:s),t?.(s)},[n,x]=m.useState({}),d=["src/checkout/payment.ts","src/checkout/receipt.tsx","tests/checkout.spec.ts","src/lib/stripe.ts","src/lib/retry.ts","package.json"],f=["Checkout","Stripe v2","Retries"],c=i<0?0:i;return e.jsxs("div",{className:"ex-conflict-radar",style:{width:"100%",maxWidth:680},children:[e.jsx("style",{children:`.ex-conflict-radar{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-conflict-radar *{box-sizing:border-box;min-width:0}
.ex-conflict-radar :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-conflict-radar :is(button,select,summary){cursor:pointer}
.ex-conflict-radar button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-conflict-radar button:hover,.ex-conflict-radar button[aria-pressed=true]{background:#8883}
.ex-conflict-radar button:disabled{opacity:.4;cursor:default}
.ex-conflict-radar .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-conflict-radar .primary:hover{opacity:.84}
.ex-conflict-radar .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-conflict-radar .r+.r{margin-top:9px}
.ex-conflict-radar .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-conflict-radar .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-conflict-radar .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-conflict-radar .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-conflict-radar .tabs button[aria-pressed=true],.ex-conflict-radar .tabs button:hover{color:inherit;background:#8883}
.ex-conflict-radar small,.ex-conflict-radar .quiet{color:var(--dim);font-weight:430}
.ex-conflict-radar small{font-size:11.5px}
.ex-conflict-radar .push{margin-left:auto}
.ex-conflict-radar .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-conflict-radar hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-conflict-radar progress{accent-color:var(--blue)}
.ex-conflict-radar :is(h2,h3,p){margin:0}
.ex-conflict-radar button svg{flex:none}
.ex-conflict-radar option{background:var(--plate)}
@container(max-width:620px){.ex-conflict-radar .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-conflict-radar .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-conflict-radar *{animation:none!important;transition:none!important}}
.ex-conflict-radar .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-conflict-radar .line+.line{border-top:1px solid var(--line)}.ex-conflict-radar button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-conflict-radar .strip{overflow:auto}.ex-conflict-radar .dot{width:7px;height:7px;border-radius:2px;flex:none}.ex-conflict-radar table{border-collapse:collapse;width:100%;margin-bottom:16px}.ex-conflict-radar :is(th,td){border:1px solid var(--line);padding:8px;font-weight:500}.ex-conflict-radar td button{background:none;border:none;padding:0}.ex-conflict-radar p{margin:9px 0}`}),e.jsxs("div",{className:"box",children:[e.jsxs(j,{children:[e.jsx($,{size:14,color:"#389bf8"}),e.jsx("b",{children:"Parallel work"}),e.jsxs("small",{className:"push",children:[2-Object.keys(n).length," conflicts to settle"]})]}),e.jsx("hr",{}),e.jsx("div",{className:"strip",children:e.jsxs("table",{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Changed · Conflict · Kept"}),f.map(s=>e.jsx("th",{children:s},s))]})}),e.jsx("tbody",{children:d.map((s,b)=>e.jsxs("tr",{style:{background:c===b?"#c980231c":""},children:[e.jsx("td",{children:e.jsx("button",{onClick:()=>r(b),children:s})}),f.map((o,l)=>e.jsx("td",{children:e.jsx(G,{v:n[b]===l?100:b===0||b===2&&l!==1?70:b%3===l?55:0,color:n[b]===l?"#23ad78":b%2||b===4?a[0]:a[3]})},o))]},s))})]})}),e.jsxs("p",{children:["Pick a way · ",d[c]]}),e.jsx(X,{n:3,children:f.map((s,b)=>e.jsx("button",{disabled:![0,2].includes(c)||c===2&&b===1,"aria-pressed":n[c]===b,onClick:()=>x({...n,[c]:b}),children:e.jsxs("div",{children:[s,e.jsx("p",{children:e.jsx("small",{children:["Wait for charge before rendering","Move to PaymentIntents.confirm","Wrap in three retries"][b]})})]})},s))})]})]})}C("c",Object.freeze(Object.defineProperty({__proto__:null,default:U},Symbol.toStringTag,{value:"Module"})));const _=["#44adff","#b282ff","#f451a5","#ffad4f","#3bcbba","#65d593","#f77961","#8e97ff"];function I({children:t,color:a="#b5b5bb"}){return e.jsx("span",{className:"chip",style:{color:a,background:a+"1a"},children:t})}function Y({i:t=0}){return e.jsx("span",{className:"mark",style:{color:_[t%_.length]}})}const J=[["System prompt","3.2K"],["14 tools","9.8K"],["The cart total is off by a cent – can you fix it?","400"],["Looking at how the cart adds up","800"],["search_code · cart total","6.2K"],["src/cart/cart.ts","18.4K"],["read_file · pricing.ts","14.1K"]];function Q(){const[t,a]=m.useState(!1);return e.jsxs("div",{className:"local-context-compaction",children:[e.jsx("style",{children:Z}),e.jsxs("div",{className:"surface",children:[e.jsxs("div",{className:"line wrap head",children:[e.jsx("b",{children:"Fix the cart total"}),e.jsx(I,{children:"Claude Sonnet"}),e.jsx("span",{className:"end",children:e.jsx(I,{color:"#77aaff",children:t?"Compacted":"Compacting 11"})}),t?"42%":"80%"]}),e.jsx("div",{className:"strip",children:[2,5,12,9,14,10,13,15].map((i,p)=>e.jsx("i",{style:{width:i*(t?.51:1)+"%",background:_[p]}},p))}),e.jsxs("div",{className:"line head",children:[t?"83K":"161K",e.jsx("small",{children:"of 200K"}),e.jsxs("small",{className:"end",children:[t?"117K":"39.1K"," left · compacts at 160K"]})]}),J.slice(0,t?2:7).map(([i,p],r)=>e.jsxs("div",{className:"item line fade",children:[e.jsx(Y,{i:r}),i,e.jsx("small",{className:"end",children:p})]},i)),t&&e.jsx("div",{className:"panel",children:"Summary · 11 entries combined. Investigating the 1¢ rounding difference in cart.ts and pricing.ts."}),e.jsx("div",{className:"line foot",children:e.jsx("button",{type:"button",className:"chip end",onClick:()=>a(!t),children:t?"Restore preview":"Compact now"})})]})]})}const Z=`.local-context-compaction {
  width: 100%;
  max-width: 494px;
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
  .strip {
    display: flex;
    gap: 1px;
    background: #303034;
    height: 0.6em;
    margin: 0.55em 0;
  }
}
`;C("a",Object.freeze(Object.defineProperty({__proto__:null,default:Q},Symbol.toStringTag,{value:"Module"})));const K=[["Conversation",62400,26200,"#62c5ff","Messages and tool calls"],["Project files",48200,48200,"#55d5bb","Checkout, cart and payment sources"],["Search results",23400,12600,"#ffa761","Retrieved docs and snippets"],["Tools",16200,16200,"#ad9cf9","Schemas for 12 connected tools"],["Instructions",9800,9800,"#ed879b","System prompt and workspace rules"]],W=2e5,D=t=>(t/1e3).toFixed(1)+"k";function ee(){const[t,a]=m.useState(!1),[i,p]=m.useState(0),r=K.reduce((o,l)=>o+l[t?2:1],0),n=W-r,x=[...K,["Available",n,n,"#97a3b8","Room for new messages"]],d=o=>x[o][t?2:1],f=d(0)+d(1),c=d(2)+d(3)+d(4),s=x[i];return e.jsxs("section",{className:"context-treemap",children:[e.jsx("style",{children:te}),e.jsxs("div",{className:"ct-panel",children:[e.jsxs("header",{children:[e.jsx(P,{size:18,color:"#66caff"}),"Context window ",e.jsxs("span",{children:[Math.round(r/W*100),"% used"]})]}),e.jsxs("div",{className:"ct-total",children:[D(r)," ",e.jsx("small",{children:"/ 200k tokens"})]}),e.jsxs("div",{className:"ct-grid",style:{gridTemplateColumns:r+"fr "+n+"fr"},children:[e.jsx("div",{className:"ct-rows",style:{gridTemplateRows:f+"fr "+c+"fr"},children:[[0,1],[2,3,4]].map(o=>e.jsx("div",{style:{gridTemplateColumns:o.map(l=>d(l)+"fr").join(" ")},children:o.map(b)},o[0]))}),b(5)]}),e.jsxs("div",{className:"ct-info","aria-live":"polite",children:[e.jsxs("b",{style:{color:s[3]},children:[s[0]," · ",D(d(i))]})," ",s[4]]}),e.jsxs("footer",{children:[e.jsx("small",{children:t?"47k tokens saved":"Keep files and instructions"}),e.jsxs("button",{type:"button",onClick:()=>a(!t),children:[t?e.jsx(L,{size:15}):e.jsx(O,{size:15}),t?"Restore":"Compact"]})]})]})]});function b(o){const[l,,,h]=x[o];return e.jsxs("button",{type:"button",onClick:()=>p(o),"aria-pressed":i===o,style:{"--tint":h},title:l+" · "+D(d(o)),children:[e.jsx("b",{children:l}),D(d(o))]},o)}}const te=`
.context-treemap{width:min(100%,620px);container-type:inline-size;font:500 13px/1.45 system-ui,sans-serif;text-align:left;letter-spacing:-.015em;color:#f0f4fb;color-scheme:dark}
.context-treemap *{box-sizing:border-box;min-width:0}
.context-treemap .ct-panel{padding:clamp(12px,4cqw,22px);background:#171b22;border:1px solid #303740;border-radius:18px}
.context-treemap :is(header,footer,footer button){display:flex;align-items:center;gap:8px;font-weight:600}
.context-treemap header span{margin-left:auto;color:#94dcfc;font-size:12px}
.context-treemap .ct-total{font-size:30px;font-weight:650;letter-spacing:-.045em;margin:12px 0}
.context-treemap small{color:#abb6c6;font:500 12px system-ui;letter-spacing:0}
.context-treemap :is(.ct-grid,.ct-grid div){display:grid;gap:4px;transition:grid-template-columns .45s,grid-template-rows .45s}
.context-treemap .ct-grid{height:clamp(175px,40cqw,232px)}
.context-treemap button{font:inherit;color:inherit;cursor:pointer;border:0;border-radius:8px;padding:8px 12px;background:#343d49}
.context-treemap .ct-grid button{text-align:left;display:flex;flex-direction:column;align-items:start;background:color-mix(in srgb,var(--tint) 21%,#111822);color:var(--tint);font-size:clamp(11px,2.2cqw,13px);padding:clamp(5px,1.6cqw,10px);overflow:hidden;container-type:inline-size}
.context-treemap .ct-grid b{color:#f0f4fb;max-width:100%;white-space:nowrap;text-overflow:ellipsis;overflow:hidden;margin-bottom:3px}
.context-treemap .ct-grid>button{background:repeating-linear-gradient(-45deg,#94a3b80d 0 2px,transparent 2px 8px);border:1px solid #384150}
.context-treemap button:is(:hover,[aria-pressed=true]){box-shadow:inset 0 0 0 1.5px var(--tint,#8597af);filter:brightness(1.15)}
.context-treemap .ct-info{color:#adbaca;margin:14px 0;font-size:12px}
.context-treemap .ct-info b{margin-right:6px}
.context-treemap footer{justify-content:space-between;border-top:1px solid #303740;padding-top:14px}
@container(max-width:445px){.context-treemap .ct-grid{grid-template-columns:100%!important;grid-template-rows:1fr 42px;height:239px}.context-treemap .ct-grid>button{flex-direction:row;align-items:center;justify-content:space-between;padding:10px}.context-treemap .ct-info b{display:block}}
@media(prefers-reduced-motion:reduce){.context-treemap *{transition:none!important}}
`;C("b",Object.freeze(Object.defineProperty({__proto__:null,default:ee},Symbol.toStringTag,{value:"Module"})));const T=["#44adff","#b282ff","#f451a5","#ffad4f","#3bcbba","#65d593","#f77961","#8e97ff"];function ae({i:t=0}){return e.jsx("span",{className:"mark",style:{color:T[t%T.length]}})}function re({children:t,close:a}){return e.jsxs("div",{className:"foot line",role:"status",children:[e.jsx("span",{className:"fill",children:t}),e.jsx("button",{type:"button","aria-label":"Close details",onClick:a,children:e.jsx(S,{size:"1.2em"})})]})}const ne=[["System prompt","4.2"],["Tools","12.8"],["Files","36.7"],["Conversation","30.4"],["Memory","3.9"]];function ie(){const[t,a]=m.useState(-1),[i,p]=m.useState(!1);return e.jsxs("div",{className:"local-context-window",children:[e.jsx("style",{children:se}),e.jsxs("div",{className:"surface",children:[e.jsxs("div",{className:"line head",children:[e.jsx("b",{children:"Context window"}),e.jsx("small",{className:"end chip",children:"✳ claude-sonnet-5-5"})]}),e.jsxs("div",{className:"line",children:[e.jsx("b",{style:{fontSize:"1.8em"},children:i?"17.0K":"88.0K"}),e.jsx("small",{children:"of 200K tokens"}),e.jsxs("span",{className:"chip end",children:[i?9:44,"%"]})]}),e.jsx("div",{className:"grid",children:Array.from({length:216},(r,n)=>e.jsx("i",{style:{background:n<(i?18:95)?T[n<5?0:n<18?7:n<58?1:n<91?2:5]:"#303033"}},n))}),ne.map(([r,n],x)=>e.jsxs("button",{type:"button",className:"line item",onClick:()=>a(t===x?-1:x),children:[e.jsx(ae,{i:[0,7,1,2,5][x]}),r,x===2?" ⌄":"",e.jsxs("span",{className:"end",children:[i&&x>1?0:n,"K"]})]},r)),t>=0&&e.jsx(re,{close:()=>a(-1),children:i&&t>1?"Empty":["System instructions","14 tool definitions","cart.ts · pricing.ts · receipt.tsx","11 recent messages","Saved preferences"][t]}),e.jsxs("div",{className:"line foot",children:[e.jsx("small",{style:{color:"var(--green)"},children:"Saved 78.2K tokens"}),e.jsx("button",{type:"button",className:"chip end",onClick:()=>p(!i),children:i?"Restore":"New chat →"})]})]})]})}const se=`.local-context-window {
  width: 100%;
  max-width: 362px;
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
  .grid {
    display: grid;
    grid-template-columns: repeat(36, 1fr);
    gap: 2px;
    margin: 1em 0;
  }
  .grid i {
    aspect-ratio: 1;
    background: #333;
    border-radius: 2px;
  }
}
`;C("d",Object.freeze(Object.defineProperty({__proto__:null,default:ie},Symbol.toStringTag,{value:"Module"})));const q=["#44adff","#b282ff","#f451a5","#ffad4f","#3bcbba","#65d593","#f77961","#8e97ff"];function oe({children:t,color:a="#b5b5bb"}){return e.jsx("span",{className:"chip",style:{color:a,background:a+"1a"},children:t})}function le({i:t=0}){return e.jsx("span",{className:"mark",style:{color:q[t%q.length]}})}function de({children:t,close:a}){return e.jsxs("div",{className:"foot line",role:"status",children:[e.jsx("span",{className:"fill",children:t}),e.jsx("button",{type:"button","aria-label":"Close details",onClick:a,children:e.jsx(S,{size:"1.2em"})})]})}const R=[["Plan the report","Opus 5.5","0","9","$0.04","4.1k in · 960 out · 3.0s"],["Researcher","Gemini","9","7","$0.03","38.4k in · 1.3k out · 8.5s"],["Write the report","Opus 5.5","16","54","$0.25","21.8k in · 5.6k out · 7.5s"],["Reviewer","Haiku 5.5","70","7","$0.03","26k in · 700 out · 3.3s"],["Apply review","Sonnet 5.5","77","22","$0.10","24.5k in · 1.9k out · 2.8s"],["Save report","Notion","99","1","$0.01","875ms"]];function ce(){const[t,a]=m.useState(-1),[i,p]=m.useState(!1);return e.jsxs("div",{className:"local-cost-waterfall",children:[e.jsx("style",{children:pe}),e.jsxs("div",{className:"surface",children:[e.jsxs("div",{className:"line",children:[e.jsx("b",{children:"✧ Run cost"}),e.jsx("small",{className:"fill",children:"Report on LLM API prices in 2026"}),["Cost","Tokens"].map((r,n)=>e.jsx("button",{type:"button",className:"chip","aria-pressed":!!n===i,onClick:()=>p(!!n),children:r},r)),e.jsx(oe,{color:"#65d593",children:"Done"})]}),e.jsx("div",{className:"cols foot head",children:["TOTAL COST","TOTAL TOKENS","MOST EXPENSIVE"].map((r,n)=>e.jsxs("div",{children:[e.jsx("small",{children:r}),e.jsx("br",{}),e.jsx("b",{children:["$0.46","125k","Write the report · $0.25"][n]})]},r))}),e.jsxs("div",{className:"timeline",children:[e.jsxs("div",{className:"line",children:[e.jsx("div",{className:"who"}),e.jsx("div",{className:"line fill",style:{justifyContent:"space-between"},children:["$0","$0.20","$0.40"].map(r=>e.jsx("small",{children:r},r))}),e.jsx("div",{className:"duration"})]}),R.map(([r,n,x,d,f,c],s)=>e.jsxs("div",{className:"lane line",children:[e.jsxs("div",{className:"who",children:[e.jsx(le,{i:s})," ",r]}),e.jsx("div",{className:"track",children:e.jsx("button",{type:"button",className:"span","aria-pressed":s===t,onClick:()=>a(s),title:n+" · "+c,style:{left:(i?[0,4,36,58,79,99][s]:x)+"%",width:(i?[4,32,22,21,20,1][s]:d)+"%",backgroundColor:"#514462",color:"#f2eaff"},children:e.jsx("span",{children:n})})}),e.jsx("small",{className:"duration",children:f})]},r))]}),t>=0&&e.jsxs(de,{close:()=>a(-1),children:[e.jsx("b",{children:R[t][1]})," · ",R[t][5]]})]})]})}const pe=`.local-cost-waterfall {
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
`;C("e",Object.freeze(Object.defineProperty({__proto__:null,default:ce},Symbol.toStringTag,{value:"Module"})));const F=["#44adff","#b282ff","#f451a5","#ffad4f","#3bcbba","#65d593","#f77961","#8e97ff"];function xe({i:t=0}){return e.jsx("span",{className:"mark",style:{color:F[t%F.length]}})}function me({children:t,close:a}){return e.jsxs("div",{className:"foot line",role:"status",children:[e.jsx("span",{className:"fill",children:t}),e.jsx("button",{type:"button","aria-label":"Close details",onClick:a,children:e.jsx(S,{size:"1.2em"})})]})}const M=[["Planner","Plan","0","9","11s","Issue plan"],["Researcher","Research","9","14","17s","Read brief"],["Coder","Write fix","20","33","40s","Implementation"],["Linter","Lint","52","9","11s","Static checks"],["Test Runner","Run tests","58","20","24s","Test suite"],["Writer","Draft changelog","9","33","40s","Release summary"],["Translator","Translate","42","18","22s","Localize summary"],["Screenshot Bot","Screenshots","60","20","24s","Verify UI"],["Reviewer","Review","80","18","22s","Final approval"]];function be(){const[t,a]=m.useState(-1),[i,p]=m.useState(0);return e.jsxs("div",{className:"local-critical-path",children:[e.jsx("style",{children:ue}),e.jsxs("div",{className:"surface",children:[e.jsxs("div",{className:"line",children:[e.jsxs("div",{children:[e.jsx("b",{children:"Ship v2.4"}),e.jsx("br",{}),e.jsxs("small",{children:["Critical path · 8 spans · ",126-i,"s vs 126s"]})]}),e.jsx("button",{type:"button",className:"end",onClick:()=>p(0),children:"↻ Reset"})]}),e.jsxs("div",{className:"timeline",children:[e.jsxs("div",{className:"line",children:[e.jsx("div",{className:"who"}),e.jsx("div",{className:"line fill",style:{justifyContent:"space-between"},children:["0s","30s","1m","1m 30s","2m"].map(r=>e.jsx("small",{children:r},r))}),e.jsx("div",{className:"duration"})]}),M.map(([r,n,x,d,f,c],s)=>e.jsxs("div",{className:"lane line",children:[e.jsxs("div",{className:"who",children:[e.jsx(xe,{i:s})," ",r]}),e.jsx("div",{className:"track",children:e.jsx("button",{type:"button",className:"span","aria-pressed":s===t,onClick:()=>a(s),title:n+" · "+c,style:{color:F[s%8],backgroundColor:F[s%8]+"21",width:(s===6?18-i/1.22:d)+"%",left:(s>6?Number(x)-i/1.22:x)+"%"},children:e.jsx("span",{children:n})})}),e.jsx("small",{className:"duration",children:f})]},r))]}),e.jsxs("label",{className:"line foot",children:["Shorten translation"," ",e.jsx("input",{type:"range",value:i,min:"0",max:"20",onChange:r=>p(+r.target.value)}),"Save ",i,"s"]}),t>=0&&e.jsxs(me,{close:()=>a(-1),children:[e.jsx("b",{children:M[t][1]})," · ",M[t][5]]})]})]})}const ue=`.local-critical-path {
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
`;C("f",Object.freeze(Object.defineProperty({__proto__:null,default:be},Symbol.toStringTag,{value:"Module"})));const ge={figma:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20384%22%3E%3Cpath%20fill%3D%22%230acf83%22%20d%3D%22M64%20384c35.328%200%2064-28.672%2064-64v-64H64c-35.328%200-64%2028.672-64%2064s28.672%2064%2064%2064%22%2F%3E%3Cpath%20fill%3D%22%23a259ff%22%20d%3D%22M0%20192c0-35.328%2028.672-64%2064-64h64v128H64c-35.328%200-64-28.672-64-64%22%2F%3E%3Cpath%20fill%3D%22%23f24e1e%22%20d%3D%22M0%2064C0%2028.672%2028.672%200%2064%200h64v128H64C28.672%20128%200%2099.328%200%2064%22%2F%3E%3Cpath%20fill%3D%22%23ff7262%22%20d%3D%22M128%200h64c35.328%200%2064%2028.672%2064%2064s-28.672%2064-64%2064h-64z%22%2F%3E%3Cpath%20fill%3D%22%231abcfe%22%20d%3D%22M256%20192c0%2035.328-28.672%2064-64%2064s-64-28.672-64-64s28.672-64%2064-64s64%2028.672%2064%2064%22%2F%3E%3C%2Fsvg%3E","linear-icon":"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20256%22%3E%3Cpath%20fill%3D%22%23222326%22%20d%3D%22m8.174%20102.613l145.213%20145.213c2.12%202.12%201.097%205.72-1.85%206.27a128%20128%200%200%201-15.02%201.896a3.78%203.78%200%200%201-2.92-1.109L1.117%20122.403a3.78%203.78%200%200%201-1.109-2.92c.34-5.095.978-10.107%201.896-15.02c.55-2.947%204.15-3.97%206.27-1.85m-4.092%2058.796c-.97-3.614%203.3-5.894%205.946-3.248l87.81%2087.811c2.647%202.646.367%206.915-3.247%205.946c-44.03-11.805-78.704-46.478-90.51-90.509m12.727-97.245c1.233-2.135%204.147-2.463%205.89-.719L192.556%20233.3c1.744%201.744%201.417%204.658-.72%205.891a128%20128%200%200%201-11.1%205.705c-1.43.65-3.11.322-4.22-.79L11.893%2079.487c-1.111-1.112-1.439-2.79-.79-4.221a128%20128%200%200%201%205.706-11.1M127.86%200C198.63%200%20256%2057.37%20256%20128.14c0%2037.57-16.168%2071.362-41.926%2094.8c-1.487%201.354-3.768%201.264-5.19-.157L33.217%2047.116c-1.421-1.422-1.51-3.703-.158-5.19C56.498%2016.168%2090.291%200%20127.86%200%22%2F%3E%3C%2Fsvg%3E","vercel-icon":"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20222%22%3E%3Cpath%20d%3D%22m128%200l128%20221.705H0z%22%2F%3E%3C%2Fsvg%3E",framer:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20384%22%3E%3Cpath%20d%3D%22M0%200h256v128H128zm0%20128h128l128%20128H128v128L0%20256z%22%2F%3E%3C%2Fsvg%3E","loom-icon":"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20256%22%3E%3Cpath%20fill%3D%22%23625df5%22%20d%3D%22M256%20113.765h-74.858l64.83-37.43l-14.237-24.667l-64.83%2037.43l37.421-64.825l-24.667-14.246l-37.421%2064.826V0h-28.476v74.86L76.326%2010.027L51.667%2024.266L89.096%2089.09L24.265%2051.668l-14.238%2024.66l64.83%2037.43H0v28.477h74.85l-64.823%2037.43l14.238%2024.667l64.824-37.423l-37.43%2064.825l24.667%2014.239l37.429-64.832V256h28.476v-74.853l37.422%2064.826l24.665-14.239l-37.428-64.832l64.83%2037.43l14.24-24.667l-64.825-37.423h74.85v-28.477zM128%20166.73c-21.472%200-38.876-17.403-38.876-38.876S106.528%2088.977%20128%2088.977s38.875%2017.404%2038.875%2038.876c0%2021.473-17.403%2038.876-38.875%2038.876%22%2F%3E%3C%2Fsvg%3E"};function z(t){return e.jsx("img",{src:ge[t],width:18,height:18,alt:"",style:{flexShrink:0}})}function B({children:t,...a}){return e.jsx("div",{className:"r",...a,children:t})}function fe({children:t,color:a="#64baff"}){return e.jsx("span",{style:{fontSize:"0.86em",borderRadius:5,padding:"3px 6px",background:a+"20",color:a},children:t})}function he({onAction:t}){const a=[z("figma"),z("linear-icon"),z("vercel-icon"),z("framer"),z("loom-icon")],i=[["Figma","Design","figma.com","Mar 12, 2026"],["Linear","Issue tracking","linear.app","Apr 8, 2026"],["Vercel","Hosting","vercel.com","May 6, 2026"],["Framer","Website","framer.com","Sep 28, 2026"],["Loom","Video","loom.com","Nov 18, 2026"]],[p,r]=m.useState([i]),[n,x]=m.useState(0),[d,f]=m.useState([]),c=p[n];function s(o){r([...p.slice(0,n+1),o]),x(n+1),f([]),t?.(o)}function b(o,l,h){const v=c.map(g=>g.slice());h.trimEnd().split(`
`).forEach((g,w)=>g.split("	").forEach((E,u)=>{u+l<4&&((v[o+w]??=["","","",""])[u+l]=E)})),s(v)}return e.jsxs("div",{className:"ex-data-table",style:{width:"100%",maxWidth:760},children:[e.jsx("style",{children:`.ex-data-table{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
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
.ex-data-table table{width:100%;min-width:570px;border-collapse:collapse;text-align:left}.ex-data-table th,.ex-data-table td{padding:5px;border-bottom:1px solid var(--line)}.ex-data-table th{color:var(--dim);font-weight:500}.ex-data-table td input:not([type=checkbox]){width:100%;background:none;border:0;padding:6px}`}),e.jsxs("div",{className:"box",children:[e.jsxs(B,{children:[e.jsx(fe,{children:"▤"}),e.jsx("b",{children:"Design Stack"}),e.jsx("button",{className:"push",disabled:!n,onClick:()=>x(n-1),children:"↶"}),e.jsx("button",{disabled:n>=p.length-1,onClick:()=>x(n+1),children:"↷"})]}),e.jsx("hr",{}),e.jsx("div",{style:{overflowX:"auto"},children:e.jsxs("table",{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:e.jsx("input",{type:"checkbox","aria-label":"Select all",checked:!!c.length&&c.length===d.length,onChange:o=>f(o.target.checked?c.map((l,h)=>h):[])})}),["Tool","Category","Website","Renews"].map(o=>e.jsx("th",{children:o},o))]})}),e.jsx("tbody",{children:c.map((o,l)=>e.jsxs("tr",{style:{background:d.includes(l)?"#4baafa1a":""},children:[e.jsx("td",{children:e.jsx("input",{type:"checkbox","aria-label":"Select "+o[0],checked:d.includes(l),onChange:()=>f(d.includes(l)?d.filter(h=>h!==l):[...d,l])})}),o.map((h,v)=>e.jsx("td",{children:e.jsxs("div",{style:{display:"flex",alignItems:"center"},children:[v===0&&a[l],e.jsx("input",{"aria-label":"Row "+l+" column "+v,defaultValue:h,onPaste:g=>{const w=g.clipboardData.getData("text");w.includes("	")&&(g.preventDefault(),b(l,v,w))},onBlur:g=>{g.target.value!==h&&b(l,v,g.target.value)},onKeyDown:g=>{g.key==="Enter"&&g.target.blur()},style:{color:v===1?["#c790fb","#60aff3","#aaa","#ec78bb","#54c195"][l%5]:void 0}},n+"-"+v)]})},v))]},l))})]})}),e.jsx("br",{}),e.jsxs(B,{children:[e.jsx("button",{onClick:()=>s([...c,["New tool","","",""]]),children:"＋ Add row"}),!!d.length&&e.jsx("button",{onClick:()=>s(c.filter((o,l)=>!d.includes(l))),children:"Remove selected"}),e.jsx("small",{className:"push",children:"Click a cell to edit"})]})]})]})}C("g",Object.freeze(Object.defineProperty({__proto__:null,default:he},Symbol.toStringTag,{value:"Module"})));function H({children:t,...a}){return e.jsx("div",{className:"r",...a,children:t})}function ve({names:t,value:a,set:i}){return e.jsx("div",{className:"tabs",children:t.split("|").map((p,r)=>e.jsx("button",{"aria-pressed":r===a,onClick:()=>i(r),children:p},p))})}function ke({onAction:t}){const[a,i]=m.useState(10),[p,r]=m.useState([13,42]),[n,x]=m.useState(3),[d,f]=m.useState(0),[c,s]=m.useState(null),[b,o]=m.useState(null),[l,h]=m.useState(!1),v=u=>new Date(2026,10,u),g=u=>v(u).toLocaleDateString("en",{month:"short",day:"numeric",year:"numeric"}),w=c===null?p:[c,b??c].sort((u,k)=>u-k);function E(u){h(!1),x(-1),c===null?(s(u),o(u)):(r([c,u].sort((k,N)=>k-N)),s(null))}return e.jsxs("div",{className:"ex-date-range-picker",style:{width:"100%",maxWidth:625},children:[e.jsx("style",{children:`.ex-date-range-picker{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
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
.ex-date-range-picker .picker-grid{display:grid;grid-template-columns:100px 1fr 1fr;gap:10px}.ex-date-range-picker .days{display:grid;grid-template-columns:repeat(7,1fr);text-align:center;margin-top:10px}.ex-date-range-picker .picker-grid button{background:transparent;border:0;padding:5px;font-size:12px}.ex-date-range-picker .days button.primary{background:#f4f4f4;color:#111}@container(max-width:550px){.ex-date-range-picker .picker-grid{grid-template-columns:1fr}}`}),e.jsxs("div",{className:"box",children:[e.jsxs(H,{children:[e.jsx(A,{size:17}),g(w[0])," – ",g(w[1]),e.jsx("button",{className:"push",onClick:()=>i(a-1),children:"‹"}),e.jsx("button",{onClick:()=>i(a+1),children:"›"})]}),e.jsx("hr",{}),e.jsxs("div",{className:"picker-grid",children:[e.jsx("div",{children:["Today","Yesterday","Last 7 days","Last 30 days","Last 90 days","This month","Last month"].map((u,k)=>e.jsx("button",{"aria-pressed":n===k,onClick:()=>{h(!1),s(null),i(k===4?8:10),x(k),r([[42,42],[41,41],[36,42],[13,42],[-47,42],[31,42],[1,30]][k])},children:u},u))}),[a,a+1].map(u=>{const k=new Date(2026,u,1),N=Math.round((k-v(1))/864e5)+1;return e.jsxs("div",{children:[e.jsx("center",{children:g(N)}),e.jsxs("div",{className:"days",children:["MTWTFSS".split("").map((V,y)=>e.jsx("small",{children:V},y)),Array.from({length:new Date(2026,u+1,0).getDate()},(V,y)=>e.jsx("button",{onMouseEnter:()=>o(N+y),onClick:()=>E(N+y),className:w.includes(N+y)?"primary":"","aria-pressed":N+y>=w[0]&&N+y<=w[1],style:{gridColumnStart:y===0?(k.getDay()+6)%7+1:void 0},children:y+1},y))]})]},u)})]}),e.jsx("hr",{}),e.jsxs(H,{children:[e.jsx(ve,{names:"Off|Previous period|Previous year",value:d,set:f}),e.jsx("button",{className:"primary push",onClick:()=>{h(!0),t?.({range:p,compare:d})},disabled:c!==null,children:l?"Applied ✓":"Apply"})]})]})]})}C("h",Object.freeze(Object.defineProperty({__proto__:null,default:ke},Symbol.toStringTag,{value:"Module"})))})}}));
