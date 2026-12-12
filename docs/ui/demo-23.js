System.register(["./runtime.js"],(function(m,X){"use strict";var u,e,w,k,N,S,C,z;return{setters:[f=>{u=f.r,e=f.j,w=f.R,k=f.ad,N=f.ae,S=f.G,C=f.f,z=f.a2}],execute:(function(){const f=`.demo-root-cause-tree {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 600px;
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
  & .tile {
    border-radius: 8px;
    background: #272729;
    border: 1px solid #313134;
    padding: 9px;
  }
  & .mute {
    color: #9f9fa4;
  }
  & .bad {
    color: #ff8478;
  }
  & .grid {
    display: grid;
    gap: 8px;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  & .node {
    padding: 10px;
    border: 1px solid #303034;
    border-radius: 9px;
    background: #1c1c1f;
    box-shadow: 0 2px 3px #0002;
  }
  & .node {
    overflow-wrap: anywhere;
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
`;function T({paths:n}){return e.jsx("svg",{"aria-hidden":"true",viewBox:"0 0 100 100",preserveAspectRatio:"none",style:{position:"absolute",inset:0,width:"100%",height:"100%",zIndex:-1},children:n.map(([t,r,i,s,a="#388ad2",d=1],c)=>e.jsx("path",{d:`M${t} ${r} C${(t+i)/2} ${r},${(t+i)/2} ${s},${i} ${s}`,vectorEffect:"non-scaling-stroke",stroke:a,strokeWidth:d,fill:"none"},c))})}function _(){const[n,t]=u.useState(0),r=["Coupon ignored","Stripe errors","Stale fixtures","Sent as amount","Cart drops it"],i=["Inspect how the discount is calculated.","No errors in the payment log.","Prices match the latest fixtures.","Coupon percentage was passed as a fixed amount.","Cart total includes the discount."];return e.jsxs("div",{className:"demo-root-cause-tree",children:[e.jsx("style",{children:f}),e.jsxs("div",{className:"stack",children:[e.jsxs("div",{className:"row",children:[e.jsx("b",{children:"⚯　Root cause"}),e.jsxs("small",{className:"end",children:[n===3?"Cause confirmed":"Investigating","　5 hypotheses · 2 ruled out"]})]}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(3,minmax(0,1fr))",gap:"40px 4%",isolation:"isolate",position:"relative"},children:[e.jsx(T,{paths:[[50,18,16,50],[50,18,50,50,"#666"],[50,18,85,50,"#666"],[16,50,16,84],[16,50,50,84,"#666"]]}),e.jsxs("div",{className:"node stack",style:{gridColumn:2},children:[e.jsx("b",{children:"Checkout tests failing"}),e.jsx("small",{children:"checkout.test.ts"}),e.jsx("span",{className:"bad",children:"Failed 4 of 12"})]}),r.map((s,a)=>e.jsxs("button",{className:"node stack",style:{gridColumn:a%3+1,padding:9},"aria-pressed":n===a,onClick:()=>t(a),children:[s,e.jsx("small",{children:["coupon.ts","stripe.log","prices.json","coupon.ts","total.ts"][a]}),e.jsx("span",{className:a===3?"bad":"mute",children:a===3?"● Root cause":a===0||a===4?"Checking":"× Ruled out"})]},s))]}),e.jsx("div",{className:"tile",children:i[n]})]})]})}m("r",Object.freeze(Object.defineProperty({__proto__:null,default:_},Symbol.toStringTag,{value:"Module"})));const P=`.demo-run-controls {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 525px;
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
  & .mute {
    color: #9f9fa4;
  }
  & .blue {
    color: #59adff;
  }
  & .tabs {
    display: flex;
    gap: 4px;
    flex-wrap: wrap;
    align-items: center;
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
`;function A({labels:n,value:t,onChange:r}){return e.jsx("div",{className:"tabs",children:n.map((i,s)=>e.jsx("button",{"aria-pressed":s===t,onClick:()=>r(s),children:i},i))})}function O(n,t,r=1e3){const[i,s]=w.useState(n),[a,d]=w.useState(!0);return w.useEffect(()=>{if(a&&i<t){const o=setTimeout(()=>s(i+1),r);return()=>clearTimeout(o)}},[i,a,t,r]),[i,e.jsx("button",{onClick:()=>{i===t&&s(0),d(i===t||!a)},children:i===t?"Replay":a?"Pause":"Resume"}),s]}function I(){const[n,t]=u.useState(""),[r,i]=u.useState("Add a packing list for March weather"),[s,a]=u.useState(1),[d,c]=u.useState(""),[o,p]=u.useState(!0),g="Day 1 — Alfama and Graça. Start at the Miradouro da Senhora do Monte before the crowds, then walk down through Graça to a late lunch at a tasca near the Feira da Ladra. Day 2 — Belém for pastries and the waterfront. Day 3 — Take a train to Sintra for the gardens.".split(" "),[b,l]=O(33,g.length,340);return e.jsxs("div",{className:"demo-run-controls",children:[e.jsx("style",{children:P}),e.jsxs("div",{className:"panel stack",tabIndex:0,onKeyDown:x=>{x.key==="Escape"&&l.props.children==="Pause"&&l.props.onClick()},children:[e.jsx("div",{className:"tile end",style:{maxWidth:"80%",marginBottom:15},children:"Plan four days in Lisbon in March – good food, one day trip, nothing too touristy."}),e.jsxs("div",{className:"row",children:[e.jsx("span",{className:"mark",children:"⠿"}),e.jsx("b",{children:"Trip planner"}),e.jsx("span",{className:"mute",children:b===g.length?"Done":l.props.children==="Pause"?"Writing":"Stopped"})]}),e.jsxs("div",{style:{marginLeft:24},children:[g.slice(0,b).join(" "),e.jsx("span",{className:"blue",children:b<g.length?" ▏":""}),d&&e.jsxs("p",{className:"blue",children:["↳ ",d]})]}),e.jsxs("div",{className:"tile stack",children:[r&&e.jsxs("div",{className:"row",children:[r,e.jsx("button",{className:"end",onClick:()=>i(""),children:"Next ×"})]}),e.jsx("input",{placeholder:"Steer the agent, or queue what’s next…",value:n,onChange:x=>t(x.target.value),onKeyDown:x=>{x.key==="Enter"&&n&&(c(n),t(""))}}),e.jsxs("div",{className:"row wrap",children:[e.jsx(A,{labels:["Chat","Act"],value:s,onChange:a}),e.jsx("button",{onClick:()=>p(!o),children:o?"Ask first":"Auto"}),n&&e.jsx("button",{onClick:()=>{i(n),t("")},children:"Queue"}),e.jsxs("small",{className:"end",children:[Math.round(b*100/g.length),"%"]}),e.jsx("button",{className:"tile",onClick:l.props.onClick,children:l.props.children==="Pause"?"□ Stop　Esc":l.props.children})]})]})]})]})}m("a",Object.freeze(Object.defineProperty({__proto__:null,default:I},Symbol.toStringTag,{value:"Module"})));const M=`.demo-run-transit {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 470px;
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
`;function $({value:n,color:t="#419dfa",height:r=6}){return e.jsx("div",{style:{height:r,background:"#ffffff11",borderRadius:4,overflow:"hidden"},children:e.jsx("div",{style:{width:Math.min(100,n)+"%",height:"100%",background:t,transition:"width .4s"}})})}function W(n,t,r=1e3){const[i,s]=w.useState(n),[a,d]=w.useState(!0);return w.useEffect(()=>{if(a&&i<t){const o=setTimeout(()=>s(i+1),r);return()=>clearTimeout(o)}},[i,a,t,r]),[i,e.jsx("button",{onClick:()=>{i===t&&s(0),d(i===t||!a)},children:i===t?"Replay":a?"Pause":"Resume"}),s]}function D(){const[n,t]=u.useState(!1),[r,i]=W(380,700,1e3),s=700-r;return e.jsxs("div",{className:"demo-run-transit",children:[e.jsx("style",{children:M}),e.jsxs("div",{className:"panel",style:{padding:0,background:"#242426"},children:[e.jsxs("div",{className:"row",style:{padding:"9px 12px"},children:[e.jsx(k,{size:16,color:"#44bfff"}),e.jsx("b",{children:"Customer migration"}),e.jsx("button",{className:"node end","aria-expanded":n,onClick:()=>t(!n),children:n?"Close ×":"Open →"})]}),e.jsxs("div",{className:"panel stack",style:{minHeight:142,justifyContent:"center"},children:[e.jsxs("div",{className:"row",children:[e.jsxs("div",{children:[e.jsx("b",{children:"Postgres"}),e.jsx("br",{}),e.jsx("small",{children:"prod-eu-1"})]}),e.jsx("span",{className:"grow",style:{borderTop:"1px solid #444"}}),e.jsxs("small",{children:["ETA · ",Math.floor(s/60),"m ",s%60,"s"]}),e.jsx("span",{className:"grow",style:{borderTop:"1px solid #444"}}),e.jsxs("div",{children:[e.jsx("b",{children:"Supabase"}),e.jsx("br",{}),e.jsx("small",{children:"eu-central-1"})]})]}),e.jsxs("div",{style:{position:"relative",marginTop:10},children:[e.jsx($,{value:r/7,height:22,color:"linear-gradient(110deg,#169bcf,#8fcfff,#3497ff)"}),e.jsx("span",{style:{position:"absolute",left:"max(0%,calc("+r/7+"% - 18px))",top:1},children:"⠿"})]}),n&&e.jsxs("div",{className:"rule",children:[r*100," / 70,000 customers　",i]})]})]})]})}m("b",Object.freeze(Object.defineProperty({__proto__:null,default:D},Symbol.toStringTag,{value:"Module"})));const E=`.demo-run-window {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 470px;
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
  & .chart {
    position: relative;
    background: repeating-linear-gradient(
      90deg,
      #ffffff12 0 1px,
      transparent 1px 16.667%
    );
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
`;function L(){const[n,t]=u.useState(!1),[r,i]=u.useState(30),[s,a]=u.useState(60),d=62;function c(o){let p=510+o;return String(Math.floor(p/60)).padStart(2,"0")+":"+String(p%60).padStart(2,"0")}return e.jsxs("div",{className:"demo-run-window",children:[e.jsx("style",{children:E}),e.jsxs("div",{className:"panel",style:{padding:0,background:"#242426"},children:[e.jsxs("div",{className:"row",style:{padding:"9px 12px"},children:[e.jsx(N,{size:16,color:"#ff6456"}),e.jsx("b",{children:"Nightly reindex"}),e.jsx("button",{className:"node end","aria-expanded":n,onClick:()=>t(!n),children:n?"Close ×":"Open →"})]}),e.jsxs("div",{className:"panel stack",style:{minHeight:142,justifyContent:"center"},children:[e.jsxs("div",{className:"row",style:{justifyContent:"space-between"},children:[e.jsx("small",{children:"08:30"}),e.jsx("b",{children:c(r)}),e.jsx("b",{children:c(r+s)}),e.jsx("small",{children:"11:30"})]}),e.jsxs("div",{className:"chart",style:{height:38,backgroundColor:"#262628"},children:[e.jsx("div",{style:{position:"absolute",left:r/1.8+"%",width:s/1.8+"%",background:"linear-gradient(110deg,#fd6db5,#8a3539)",borderRadius:7,lineHeight:"38px",overflow:"hidden",whiteSpace:"nowrap",textAlign:"center"},children:"⠿ Indexer　▏"}),e.jsx("input",{"aria-label":"Window start",type:"range",min:0,max:180-s,value:r,onChange:o=>i(+o.target.value),style:{position:"absolute",inset:0,width:"100%",height:"100%",opacity:0,cursor:"grab"}}),e.jsx("div",{style:{position:"absolute",left:d/1.8+"%",height:"100%",borderLeft:"2px solid white",pointerEvents:"none"}})]}),e.jsxs("div",{className:"row",children:["Reindex search · ",s,"m"," ",e.jsx("span",{className:"end",style:{color:"#fb62b3"},children:d<r?"Scheduled":d>=r+s?"Finished":"Running · "+(r+s-d)+"m left"})]}),n&&e.jsx("div",{className:"rule",children:e.jsxs("label",{children:["Duration",e.jsx("input",{type:"range",min:"15",max:180-r,step:1,value:s,onChange:o=>a(+o.target.value)})]})})]})]})]})}m("c",Object.freeze(Object.defineProperty({__proto__:null,default:L},Symbol.toStringTag,{value:"Module"})));const G=`.demo-running-now {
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
`;function V(){const[n,t]=u.useState(!0),[r,i]=u.useState([1,2,1,0,1]),[s,a]=u.useState(!1),[d,c]=u.useState(!1);return e.jsxs("div",{className:"demo-running-now",children:[e.jsx("style",{children:G}),e.jsxs("div",{className:"stack",children:[e.jsxs("div",{className:"panel row",children:[e.jsx("b",{children:"◩　Acme / Agents"}),e.jsxs("button",{className:"end","aria-expanded":n,onClick:()=>t(!n),children:["◉ ",r.filter(o=>o===1).length," running　·",r.includes(2)?"1 needs you":"All clear"," ",n?"⌃":"⌄"]})]}),n&&e.jsxs("div",{className:"panel stack end",style:{width:d?"100%":"min(100%,310px)"},children:[e.jsx("small",{children:"BACKGROUND TASKS　5"}),["Ingest pipeline","Refund review","Weekly report","Dependency upgrade","Lead enrichment"].map((o,p)=>e.jsxs("div",{className:"row",children:[e.jsx("span",{className:r[p]===2?"warn":"ok",children:"◷"}),e.jsxs("div",{className:"grow",children:[e.jsx("b",{children:o}),e.jsx("br",{}),e.jsxs("small",{children:[r[p]===0?"Paused · ":"",["Writing the index","Approve a $240 refund","Checking numbers","Running 212 tests","Finding titles"][p]]})]}),e.jsx("button",{disabled:r[p]===3,onClick:()=>r[p]===2?a(!s):i(r.map((g,b)=>b===p?1-g:g)),children:["Resume","Pause","Open","Approved"][r[p]]})]},o)),s&&e.jsx("button",{className:"strong",onClick:()=>{i(r.map(o=>o===2?3:o)),a(!1)},children:"Approve $240 refund"}),e.jsx("button",{className:"rule",onClick:()=>c(!d),children:d?"Collapse":"Open Tasks　›"})]})]})]})}m("d",Object.freeze(Object.defineProperty({__proto__:null,default:V},Symbol.toStringTag,{value:"Module"})));const B=`.demo-scheduled-runs {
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
`;function F({value:n,color:t="#419dfa",height:r=6}){return e.jsx("div",{style:{height:r,background:"#ffffff11",borderRadius:4,overflow:"hidden"},children:e.jsx("div",{style:{width:Math.min(100,n)+"%",height:"100%",background:t,transition:"width .4s"}})})}function H({labels:n,value:t,onChange:r}){return e.jsx("div",{className:"tabs",children:n.map((i,s)=>e.jsx("button",{"aria-pressed":s===t,onClick:()=>r(s),children:i},i))})}function q(){const n=["Public API docs","Fix the flaky checkout suite","Support themes for October","Split billing into a service","November changelog","Upgrade to React 19","Triage 120 open issues","Ship the v3.0 release","Q4 metrics report","Rebuild help center search"],t=[45,35,25,90,20,30,25,60,40,20],[r,i]=u.useState([-1,-1,-1,-1,-1,0,1,2,3,7]),[s,a]=u.useState(0),[d,c]=u.useState(0);function o(l,x){return x.reduce((h,v,j)=>h+(v===l?t[j]:0),0)}function p(l){o(l,r)+t[s]<=100&&i(r.map((x,h)=>h===s?l:x))}function g(){const l=[...r];l.forEach((x,h)=>{x<0&&(l[h]=Array.from({length:9},(v,j)=>j).find(v=>o(v,l)+t[h]<=100)??-1)}),i(l)}function b(l){return n.map((x,h)=>r[h]===l&&e.jsxs("button",{className:"node stack","aria-pressed":l===-1&&s===h,onClick:v=>{v.stopPropagation(),a(h),l!==-1&&i(r.map((j,Y)=>Y===h?-1:j))},children:[e.jsx("b",{children:x}),e.jsxs("small",{children:["Codex · ",t[h],"%"]})]},x))}return e.jsxs("div",{className:"demo-scheduled-runs",children:[e.jsx("style",{children:B}),e.jsxs("div",{className:"stack",children:[e.jsxs("div",{className:"row",children:[e.jsx("b",{children:"This week"}),e.jsx("small",{children:"5-hour sessions"}),e.jsx("span",{className:"end"}),e.jsx(H,{labels:["✦ Auto","Manual"],value:d,onChange:l=>{c(l),l||g()}})]}),e.jsx("div",{className:"scroll",children:e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:5,minWidth:490},children:[e.jsxs("div",{className:"stack panel",style:{gridRow:"span 4",padding:5},children:["To schedule　",r.filter(l=>l<0).length,b(-1)]}),["TUE 27","WED 28","THU 29"].map(l=>e.jsx("small",{children:l},l)),Array.from({length:9},(l,x)=>e.jsxs("div",{className:"tile stack",onClick:()=>p(x),style:{minHeight:94,cursor:"pointer",padding:4},children:[b(x),e.jsx("div",{style:{marginTop:"auto"},children:e.jsx(F,{value:o(x,r),color:"#777"})})]},x))]})})]})]})}m("s",Object.freeze(Object.defineProperty({__proto__:null,default:q},Symbol.toStringTag,{value:"Module"})));function R({children:n,...t}){return e.jsx("div",{className:"r",...t,children:n})}function K({children:n,n:t=2}){return e.jsx("div",{className:"g",style:{"--cols":t},children:n})}function y({children:n,color:t="#64baff"}){return e.jsx("span",{style:{fontSize:"0.86em",borderRadius:5,padding:"3px 6px",background:t+"20",color:t},children:n})}function U({onAction:n}){const t=["#519bff","#9765ef","#ed5095","#ed9b32","#18c6b0","#929195"],[r,i]=u.useState(-1),s=c=>{i(c===r?-1:c),n?.(c)},a=r<0?2:r,d=[58,74,91];return e.jsxs("div",{className:"ex-self-review-loop",style:{width:"100%",maxWidth:680},children:[e.jsx("style",{children:`.ex-self-review-loop{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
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
.ex-self-review-loop .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-self-review-loop .line+.line{border-top:1px solid var(--line)}.ex-self-review-loop button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-self-review-loop .strip{overflow:auto}.ex-self-review-loop .dot{width:7px;height:7px;border-radius:2px;flex:none}`}),e.jsxs("div",{className:"box",children:[e.jsxs(R,{children:[e.jsx(S,{size:14,color:"#389bf8"}),e.jsx("b",{children:"Self-review"}),e.jsx("small",{children:"Launch email for Pricing v2"}),e.jsx("span",{className:"push"}),e.jsx(y,{color:"#2abd77",children:a===2?"Passed in 3 rounds":"Revision "+(a+1)})]}),e.jsx("hr",{}),e.jsxs(K,{children:[e.jsxs("div",{style:{position:"relative",maxWidth:240,margin:"auto",width:"100%"},children:[e.jsx("svg",{viewBox:"0 0 200 200",children:d.map((c,o)=>e.jsx("circle",{cx:100,cy:100,r:65+o*12,fill:"none",stroke:o>a?"#8883":t[o%2],strokeWidth:"4",strokeDasharray:c+" 100",pathLength:"100",transform:"rotate(-90 100 100)"},c))}),e.jsxs("div",{style:{position:"absolute",inset:0,display:"grid",placeContent:"center",textAlign:"center"},children:[e.jsx("b",{className:"big",children:d[a]}),a===2?"Passed":"Review"]})]}),e.jsxs("div",{children:[e.jsxs(R,{children:[e.jsx(y,{children:"Writer"}),e.jsx(y,{color:t[1],children:"Critic"})]}),["Too long, no price in the subject","Tone too formal for our list","Clear, on brand, one call to action"].map((c,o)=>e.jsxs("button",{className:"line","aria-pressed":a===o,onClick:()=>s(o),children:[e.jsx(C,{size:13,color:o===2?"#2abd77":t[1]}),c,e.jsx("b",{className:"push",children:d[o]})]},c)),e.jsx("hr",{}),e.jsx("small",{children:["Our new pricing options are here","Introducing the new $19 plan","Meet Pro. More room for $19."][a]})]})]})]})]})}m("e",Object.freeze(Object.defineProperty({__proto__:null,default:U},Symbol.toStringTag,{value:"Module"})));function Q({children:n,...t}){return e.jsx("div",{className:"r",...t,children:n})}function J({v:n,color:t="#46aaff"}){return e.jsx("div",{style:{height:5,borderRadius:10,background:"#8883",overflow:"hidden"},children:e.jsx("div",{style:{background:t,width:n+"%",height:"100%",transition:"width .3s"}})})}function Z({onAction:n}){const[t,r]=u.useState(["Verify your email"]),[i,s]=u.useState(0),a=[["Set up your workspace","Choose a workspace name","Invite teammates","Connect your calendar"],["Set up billing","Select a plan","Add billing details"],["Verify your account","Verify your email"]];return e.jsxs("div",{className:"ex-setup-guide",style:{width:"100%",maxWidth:390},children:[e.jsx("style",{children:`.ex-setup-guide{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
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
`}),e.jsxs("div",{className:"box",children:[e.jsxs(Q,{children:[e.jsx("b",{children:"Setup guide"}),e.jsxs("small",{className:"push",children:[t.length,"/6"]})]}),e.jsx("br",{}),e.jsx(J,{v:t.length*100/6}),e.jsx("hr",{}),a.map(([d,...c],o)=>e.jsxs("div",{className:i===o?"box":"",children:[e.jsxs("button",{"aria-expanded":i===o,onClick:()=>s(i===o?-1:o),style:{width:"100%",justifyContent:"space-between",background:"none",border:0,textDecoration:c.every(p=>t.includes(p))?"line-through":""},children:[d," ",e.jsx(z,{size:14})]}),o===i&&c.map(p=>e.jsxs("label",{className:"r",style:{textDecoration:t.includes(p)?"line-through":"none"},children:[e.jsx("input",{type:"checkbox",checked:t.includes(p),onChange:()=>r(t.includes(p)?t.filter(g=>g!==p):[...t,p])}),p]},p))]},d))]})]})}m("f",Object.freeze(Object.defineProperty({__proto__:null,default:Z},Symbol.toStringTag,{value:"Module"})))})}}));
