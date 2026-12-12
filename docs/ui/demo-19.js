System.register(["./runtime.js"],(function(C,ge){"use strict";var g,e,I,w,P,W,A,_,F,E,B;return{setters:[j=>{g=j.r,e=j.j,I=j.aN,w=j.R,P=j.P,W=j.M,A=j.D,_=j.a5,F=j.a2,E=j.aO,B=j.l}],execute:(function(){function j({children:t,...n}){return e.jsx("div",{className:"r",...n,children:t})}function V({names:t,value:n,set:r}){return e.jsx("div",{className:"tabs",children:t.split("|").map((a,i)=>e.jsx("button",{"aria-pressed":i===n,onClick:()=>r(i),children:a},a))})}function D({v:t,color:n="#46aaff"}){return e.jsx("div",{style:{height:5,borderRadius:10,background:"#8883",overflow:"hidden"},children:e.jsx("div",{style:{background:n,width:t+"%",height:"100%",transition:"width .3s"}})})}function G({children:t,color:n="#64baff"}){return e.jsx("span",{style:{fontSize:"0.86em",borderRadius:5,padding:"3px 6px",background:n+"20",color:n},children:t})}function L({onAction:t}){const[n,r]=g.useState(0),[a,i]=g.useState(null),s=[[4.2,4.7],[28,34],[23,21]][n];return e.jsxs("div",{className:"ex-experiment-card",style:{width:"100%",maxWidth:380},children:[e.jsx("style",{children:`.ex-experiment-card{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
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
.ex-experiment-card .box{transition:box-shadow .3s}.ex-experiment-card .box:hover{box-shadow:0 12px 35px #0003}`}),e.jsxs("div",{className:"box",children:[e.jsxs(j,{children:[e.jsx(I,{size:22}),e.jsx("b",{children:"Signup button copy"}),e.jsx(G,{color:"#5dbd83",children:a||"Running"})]}),e.jsx("p",{style:{margin:"10px 0"},children:e.jsx("small",{children:"Day 9 of 14"})}),e.jsx(V,{names:"Conversion|Revenue|Bounce",value:n,set:r}),["Start free trial","Try it free"].map((d,c)=>e.jsxs("button",{style:{width:"100%",display:"block",marginTop:10,textAlign:"left"},onClick:()=>{i("Winner "+(c?"B":"A")),t?.(c)},children:[e.jsxs(j,{children:[e.jsx(G,{children:c?"B":"A"}),d,e.jsxs("span",{className:"push",children:[s[c],n===1?" USD":"%"]})]}),e.jsx("br",{}),e.jsx(D,{v:s[c]/Math.max(...s)*100,color:c?"#35a6ed":"#888"})]},d)),e.jsx("hr",{}),e.jsx("small",{children:"Pick a winner"})]})]})}C("e",Object.freeze(Object.defineProperty({__proto__:null,default:L},Symbol.toStringTag,{value:"Module"})));const q=`.demo-extraction-review {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 680px;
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
& .node{overflow-wrap:anywhere} & button.node[aria-pressed=true]{background:#202f43;border-color:#347db6;color:#eef6ff}
& .node{padding:10px}
& .node .row{padding:6px 5px;gap:4px}
& .node .row[aria-pressed=true]{background:#283949}
& .node .tile{margin-top:9px}
& .node .tile button{padding:2px 4px}
& .node .tile p{margin:9px 0}
@container(max-width:590px){& .mobile-stack{display:grid;grid-template-columns:1fr;gap:10px!important}& .mobile-stack>svg{display:none}}

}
`;function H({labels:t,value:n,onChange:r}){return e.jsx("div",{className:"tabs",children:t.map((a,i)=>e.jsx("button",{"aria-pressed":i===n,onClick:()=>r(i),children:a},a))})}function U({links:t,vertical:n=!1}){const r=w.useRef(null),[a,i]=g.useState([]);return w.useLayoutEffect(()=>{const s=r.current.parentElement,d=Array.from(s.querySelectorAll("[data-port]"));function c(){const o=r.current.getBoundingClientRect();if(!o.width||!o.height)return;const l=r.current.clientWidth/o.width,f=r.current.clientHeight/o.height,b=new Map(d.map(x=>{const u=x.getBoundingClientRect();return[x.dataset.port,{left:(u.left-o.left)*l,right:(u.right-o.left)*l,top:(u.top-o.top)*f,bottom:(u.bottom-o.top)*f}]})),y=[];for(const[x,u,T="#449fea",$=""]of t){const m=b.get(String(x)),h=b.get(String(u));if(!m||!h)continue;const k=n||h.top>=m.bottom&&h.left<m.right,S=k?(m.left+m.right)/2:m.right,v=k?m.bottom:(m.top+m.bottom)/2,R=k?(h.left+h.right)/2:h.left,N=k?h.top:(h.top+h.bottom)/2,z=(S+R)/2,M=(v+N)/2,O=k?"M"+S+" "+v+" V"+M+" H"+R+" V"+N:"M"+S+" "+v+" C"+z+" "+v+" "+z+" "+N+" "+R+" "+N;y.push({x:S,y:v,X:R,Y:N,d:O,color:T,caption:$,mx:z,my:M})}i(y)}c();const p=new ResizeObserver(c);return p.observe(s),d.forEach(o=>p.observe(o)),()=>p.disconnect()},[t,n]),e.jsx("svg",{ref:r,"aria-hidden":"true",style:{position:"absolute",inset:0,width:"100%",height:"100%",pointerEvents:"none",overflow:"visible"},children:a.map(({x:s,y:d,X:c,Y:p,d:o,color:l,caption:f,mx:b,my:y},x)=>e.jsxs("g",{stroke:l,strokeWidth:"1.35",fill:"#1c1d20",children:[e.jsx("path",{d:o,fill:"none",strokeLinejoin:"round"}),e.jsx("circle",{cx:s,cy:d,r:"2.5"}),e.jsx("circle",{cx:c,cy:p,r:"2.5"}),f&&e.jsx("text",{x:b,y:y+3,fontSize:"10",textAnchor:"middle",stroke:"#1c1d20",strokeWidth:"5",paintOrder:"stroke",fill:l,children:f})]},x))})}function K(){const[t,n]=g.useState(0),[r,a]=g.useState(["vendor_id · V-1128 → V-1182","plan · Starter → Growth"]),[i,s]=g.useState(0),d=["order_id","product","issue","wants_refund","email","order_total","photo_attached"],c=[["48213","Glass lamp","damaged","true","sam@ortega.example","189.00","Not in input"],["20418","Desk","late","false","alex@acme.example","240.00","Not in input"],["29105","Monitor","damaged","true","mia@acme.example","300.00","Not in input"]][i],p=["#50b8ff","#b686ff","#46cba8","#ff9830","#ea5a98","#aaa","#aaa"];return e.jsxs("div",{className:"demo-extraction-review",children:[e.jsx("style",{children:q}),e.jsxs("div",{className:"stack",children:[e.jsx(H,{labels:["Broken lamp","Invoice INV-20418","Acme MSA v3"],value:i,onChange:s}),e.jsxs("div",{className:"row mobile-stack",style:{gap:"6%",isolation:"isolate",position:"relative"},children:[e.jsx(U,{links:[...p.slice(0,5).map((o,l)=>[7,l,l===t?o:o+"88"]),[t,8,p[t]]]}),e.jsxs("div",{className:"grow node","data-port":7,children:[e.jsx("b",{children:"▣　Intercom"}),e.jsx("small",{children:"　Input"}),e.jsxs("div",{className:"tile",children:[e.jsxs("b",{children:["My order arrived ",c[2]]}),e.jsx("p",{children:"Sam Ortega · Order help · 2m ago"}),"Hey, my order"," ",c.slice(0,3).map((o,l)=>e.jsx("button",{style:{color:p[l]},"aria-pressed":t===l,onClick:()=>n(l),children:o},o)),"."," ",i===1?"When will it arrive?":"I’d like my money back please.",e.jsxs("p",{style:{color:p[4]},children:["Contact ",c[4]]})]})]}),e.jsxs("div",{className:"node grow stack",children:[e.jsx("b",{children:"⠿　Field extractor"}),e.jsx("small",{children:"Typed output · 5/7 from input"}),d.map((o,l)=>e.jsxs("button",{"data-port":l,className:"row wrap","aria-pressed":t===l,onClick:()=>n(l),children:[e.jsx("span",{style:{color:p[l]},children:o}),e.jsx("span",{className:"end",children:c[l]})]},o))]}),e.jsxs("div",{className:"node grow stack","data-port":8,children:[e.jsx("small",{children:d[t]}),e.jsx("b",{children:c[t]}),"Where it came from",e.jsx("div",{className:"tile",children:t===6?"Unknown":t===5?"Orders":"Intercom · Order help"}),e.jsx("button",{onClick:()=>n((t+1)%7),children:"✓ Looks right"}),e.jsx("button",{onClick:()=>a([...r,d[t]+" · "+c[t]]),children:"⚐ Mark as wrong"})]})]}),e.jsxs("div",{className:"panel stack",children:[e.jsxs("b",{children:["Failure cases　",r.length]}),r.map((o,l)=>e.jsx("small",{children:o},l))]})]})]})}C("a",Object.freeze(Object.defineProperty({__proto__:null,default:K},Symbol.toStringTag,{value:"Module"})));const Q=`.demo-fallback-chain {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 570px;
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
& .node{overflow-wrap:anywhere} & button.node[aria-pressed=true]{background:#202f43;border-color:#347db6;color:#eef6ff}
& .panel{background:#191a1d}
& .panel .tile{padding:12px}
& .panel .tile[data-active=true]{border-color:#437cb4;background:#202b38}
@container(max-width:460px){& .panel.row{display:grid;grid-template-columns:1fr;gap:12px!important}& .panel svg{display:none}}

}
`;function J({value:t,color:n="#419dfa",height:r=6}){return e.jsx("div",{style:{height:r,background:"#ffffff11",borderRadius:4,overflow:"hidden"},children:e.jsx("div",{style:{width:Math.min(100,t)+"%",height:"100%",background:n,transition:"width .4s"}})})}function Y({links:t,vertical:n=!1}){const r=w.useRef(null),[a,i]=g.useState([]);return w.useLayoutEffect(()=>{const s=r.current.parentElement,d=Array.from(s.querySelectorAll("[data-port]"));function c(){const o=r.current.getBoundingClientRect();if(!o.width||!o.height)return;const l=r.current.clientWidth/o.width,f=r.current.clientHeight/o.height,b=new Map(d.map(x=>{const u=x.getBoundingClientRect();return[x.dataset.port,{left:(u.left-o.left)*l,right:(u.right-o.left)*l,top:(u.top-o.top)*f,bottom:(u.bottom-o.top)*f}]})),y=[];for(const[x,u,T="#449fea",$=""]of t){const m=b.get(String(x)),h=b.get(String(u));if(!m||!h)continue;const k=n||h.top>=m.bottom&&h.left<m.right,S=k?(m.left+m.right)/2:m.right,v=k?m.bottom:(m.top+m.bottom)/2,R=k?(h.left+h.right)/2:h.left,N=k?h.top:(h.top+h.bottom)/2,z=(S+R)/2,M=(v+N)/2,O=k?"M"+S+" "+v+" V"+M+" H"+R+" V"+N:"M"+S+" "+v+" C"+z+" "+v+" "+z+" "+N+" "+R+" "+N;y.push({x:S,y:v,X:R,Y:N,d:O,color:T,caption:$,mx:z,my:M})}i(y)}c();const p=new ResizeObserver(c);return p.observe(s),d.forEach(o=>p.observe(o)),()=>p.disconnect()},[t,n]),e.jsx("svg",{ref:r,"aria-hidden":"true",style:{position:"absolute",inset:0,width:"100%",height:"100%",pointerEvents:"none",overflow:"visible"},children:a.map(({x:s,y:d,X:c,Y:p,d:o,color:l,caption:f,mx:b,my:y},x)=>e.jsxs("g",{stroke:l,strokeWidth:"1.35",fill:"#1c1d20",children:[e.jsx("path",{d:o,fill:"none",strokeLinejoin:"round"}),e.jsx("circle",{cx:s,cy:d,r:"2.5"}),e.jsx("circle",{cx:c,cy:p,r:"2.5"}),f&&e.jsx("text",{x:b,y:y+3,fontSize:"10",textAnchor:"middle",stroke:"#1c1d20",strokeWidth:"5",paintOrder:"stroke",fill:l,children:f})]},x))})}function Z(t,n,r=1e3){const[a,i]=w.useState(t),[s,d]=w.useState(!0);return w.useEffect(()=>{if(s&&a<n){const p=setTimeout(()=>i(a+1),r);return()=>clearTimeout(p)}},[a,s,n,r]),[a,e.jsx("button",{onClick:()=>{a===n&&i(0),d(a===n||!s)},children:a===n?"Replay":s?"Pause":"Resume"}),i]}function X(){const[t,n]=Z(0,3,2300);return e.jsxs("div",{className:"demo-fallback-chain",children:[e.jsx("style",{children:Q}),e.jsxs("div",{className:"stack",children:[e.jsxs("div",{className:"row",children:[e.jsx("b",{children:"Summarize support ticket"}),e.jsxs("small",{className:"end",children:["Attempt ",Math.min(3,t+1)," of 4"]}),n]}),e.jsxs("div",{className:"panel row",style:{position:"relative",isolation:"isolate",gap:"7%"},children:[e.jsx(Y,{links:[0,1,2,3].flatMap(r=>[[4,r,r<Math.min(t,2)?"salmon":r===Math.min(t,2)?"#48abff":"#46505e"],[r,5,r===2&&t===3?"#68db98":"#46505e"]])}),e.jsx("div",{className:"tile","data-port":4,children:"Request"}),e.jsx("div",{className:"grow stack",children:["Claude Opus 5.5","GPT-6","Gemini 3.8 Pro","Grok 4"].map((r,a)=>e.jsxs("div",{className:"tile stack","data-port":a,"data-active":a===Math.min(t,2),children:[e.jsx("b",{children:r}),e.jsx("small",{children:a<t?["Timeout","Unavailable","Answered"][a]:a===t&&t!==3?"Trying…":"Waiting"}),e.jsx(J,{value:a<t?100:a===t&&t<3?36:0,color:a<t?a===2?"#64db94":"salmon":"#49aaff"})]},r))}),e.jsx("div",{className:"tile","data-port":5,children:t===3?"Answered":"Response"})]})]})]})}C("f",Object.freeze(Object.defineProperty({__proto__:null,default:X},Symbol.toStringTag,{value:"Module"})));const ee=`.demo-fan-out-grid {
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
`;function te(t,n,r=1e3){const[a,i]=w.useState(t),[s,d]=w.useState(!0);return w.useEffect(()=>{if(s&&a<n){const p=setTimeout(()=>i(a+1),r);return()=>clearTimeout(p)}},[a,s,n,r]),[a,e.jsx("button",{onClick:()=>{a===n&&i(0),d(a===n||!s)},children:a===n?"Replay":s?"Pause":"Resume"}),i]}function re(){const[t,n]=te(63,240,140),[r,a]=g.useState(null),i=Math.min(13,240-t);return e.jsxs("div",{className:"demo-fan-out-grid",children:[e.jsx("style",{children:ee}),e.jsxs("div",{className:"stack",children:[e.jsxs("div",{className:"row wrap",children:[e.jsx("b",{children:"⚯ Fan-out"})," Enrich 240 leads"," ",e.jsxs("span",{className:"end",children:[t,"/240　$",(t*.0145).toFixed(2)]}),n]}),e.jsxs("div",{className:"panel stack",children:[e.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(9px,1fr))",gap:3},children:Array.from({length:240},(s,d)=>e.jsx("button",{title:"Lead "+(d+1),onClick:()=>a(d),style:{aspectRatio:1,padding:0,borderRadius:2,background:d<t?"#35594a":d<t+i?d%5?"#275280":"#985637":"#2b2b2e",outline:r===d?"1px solid white":"none"}},d))}),e.jsxs("small",{children:["■ ",t," done　■ ",i," processing",r!==null&&"Lead "+(r+1)+" · "+(r<t?"Done":r<t+i?"Processing":"Queued")]})]})]})]})}C("b",Object.freeze(Object.defineProperty({__proto__:null,default:re},Symbol.toStringTag,{value:"Module"})));const ne=`.demo-feedback-memory {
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
`;function ae({paths:t}){return e.jsx("svg",{"aria-hidden":"true",viewBox:"0 0 100 100",preserveAspectRatio:"none",style:{position:"absolute",inset:0,width:"100%",height:"100%",zIndex:-1},children:t.map(([n,r,a,i,s="#388ad2",d=1],c)=>e.jsx("path",{d:`M${n} ${r} C${(n+a)/2} ${r},${(n+a)/2} ${i},${a} ${i}`,vectorEffect:"non-scaling-stroke",stroke:s,strokeWidth:d,fill:"none"},c))})}function ie(){const[t,n]=g.useState("New"),[r,a]=g.useState(-1);return e.jsxs("div",{className:"demo-feedback-memory",children:[e.jsx("style",{children:ne}),e.jsxs("div",{className:"panel",children:[e.jsxs("div",{className:"row",children:["Your feedback",e.jsxs("small",{className:"end",children:["⠿ Writer is learning · ",t]})]}),e.jsxs("div",{className:"row",style:{gap:"13%",isolation:"isolate",position:"relative"},children:[e.jsx(ae,{paths:[[40,10,60,30],[40,30,60,50,"#a678ff"],[40,50,60,30],[40,70,60,70,"#e34b94"]]}),e.jsx("div",{className:"grow stack",children:["Use her name, not Dear customer","Don’t promise a refund date","Again Dear customer — use names","Way too long, nobody reads this","Replies should fit a phone screen"].map((i,s)=>e.jsxs("button",{className:"tile",onClick:()=>a([0,1,0,2,2][s]),children:[e.jsx("b",{children:["Maya Chen","Jonas Weber","Priya Raman"][s%3]}),e.jsx("small",{children:"　Intercom"}),e.jsxs("div",{children:["“",i,"”"]})]},i))}),e.jsx("div",{className:"grow stack",children:["Greet customers by first name","Never promise refund dates","Keep replies under 120 words"].map((i,s)=>e.jsxs("div",{className:"tile",style:{outline:s===r?"1px solid #379cff":"none"},children:[e.jsx("b",{children:i}),e.jsx("div",{children:s<2?e.jsx("small",{children:["Tone · 2 corrections","Refunds · 1 correction"][s]}):t==="New"?e.jsxs(e.Fragment,{children:[e.jsx("button",{className:"strong",onClick:()=>n("Kept"),children:"Keep"}),e.jsx("button",{onClick:()=>n("Forgotten"),children:"Forget"})]}):e.jsxs("button",{onClick:()=>n("New"),children:[t," · Undo"]})})]},i))})]})]})]})}C("c",Object.freeze(Object.defineProperty({__proto__:null,default:ie},Symbol.toStringTag,{value:"Module"})));const se=`.demo-flow-builder {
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
& .grid{gap:7%;position:relative;padding-top:22px}
& .grid::before{content:"";position:absolute;inset:0 23.25% auto;height:22px;border:1px solid #537496;border-bottom:none;border-radius:9px 9px 0 0}
& .lane{display:flex;flex-direction:column;align-items:center;position:relative;min-width:0}
& .lane strong{border-radius:24px;padding:4px 12px;background:#27394e;color:#83c8ff}
& .lane .node{width:100%;padding:12px;transition:opacity .2s}
& .lane .node input{font-weight:620;width:100%;padding:0}
& .lane .node button{padding:4px;color:#9e9fa6}
& .lane .node button:hover{color:#fa9787}
& .lane .node .active{color:#68d99e}
& .insert{height:41px;display:grid;place-items:center;background:linear-gradient(#496c97,#496c97) center/1px 100% no-repeat}
& .insert button{display:grid;place-items:center;padding:3px;border:1px solid #4d6381;background:#1f252d;border-radius:50%;color:#80c3ff}
& .insert button:hover{background:#265683}
& .lane[data-active=false] .node{opacity:.66}
& .lane[data-active=false] strong{background:#29292d;color:#afb1ba}
& .strong{display:flex;align-items:center;gap:6px;padding:7px 12px}
& .strong:hover{background:#cfe4ff;color:#111}
@container(max-width:390px){& .lane .node{padding:7px}& .lane .row>svg{display:none}& .lane .node small{font-size:10px}& .grid{gap:4%}}
}
`;function oe({value:t,color:n="#419dfa",height:r=6}){return e.jsx("div",{style:{height:r,background:"#ffffff11",borderRadius:4,overflow:"hidden"},children:e.jsx("div",{style:{width:Math.min(100,t)+"%",height:"100%",background:n,transition:"width .4s"}})})}function le(){const[t,n]=g.useState([["Tell sales","Create deal"],["Send welcome email","Wait","Send tips email"]]),[r,a]=g.useState(1),[i,s]=g.useState(0),d=[["Tell sales",W,"Slack · #new-accounts"],["Create deal",A,"CRM · Inbound pipeline"],["Send welcome email",_,"Gmail · From Flo"],["Wait",F,"2 days"],["Send tips email",_,"Gmail · 3 quick wins"]];function c(o,l,f,...b){n(y=>y.map((x,u)=>o===u?[...x.slice(0,l),...b,...x.slice(l+f)]:x))}function p(o,l){return e.jsx("div",{className:"insert",children:e.jsx("button",{"aria-label":"Insert step",onClick:()=>c(o,l,0,"New step"),children:e.jsx(B,{size:13})})})}return e.jsxs("div",{className:"demo-flow-builder",children:[e.jsx("style",{children:se}),e.jsxs("div",{className:"stack",children:[e.jsxs("div",{className:"row",children:[e.jsx("b",{children:"Onboard new signups"}),e.jsxs("small",{children:[t.flat().length," steps"]}),e.jsxs("button",{className:"strong end",onClick:()=>{a(1-r),s(i+1)},children:[e.jsx(P,{size:12}),"Run test"]})]}),e.jsx("div",{className:"center",style:{marginTop:12},children:e.jsx("small",{children:"Account type"})}),e.jsx("div",{className:"grid",children:t.map((o,l)=>e.jsxs("div",{className:"lane","data-active":l===r,children:[e.jsx("strong",{children:l?"Self-serve":"Enterprise"}),o.map((f,b)=>{const[,y,x]=d.find(u=>u[0]===f)||[f,_,"Custom step"];return e.jsxs(w.Fragment,{children:[p(l,b),e.jsxs("div",{className:"node stack",children:[e.jsxs("div",{className:"row",children:[e.jsx(y,{size:16,color:"#86b3e8"}),e.jsx("input",{value:f,"aria-label":"Step name",onChange:u=>c(l,b,1,u.target.value)}),e.jsx("button",{"aria-label":"Delete "+f,onClick:()=>c(l,b,1),children:e.jsx(E,{size:13})})]}),e.jsx("small",{children:x}),e.jsxs("div",{className:"row",children:[e.jsx("small",{className:l===r?"active":"",children:l===r?"✓ Passed":"Skipped"}),e.jsx("div",{style:{flex:1},children:e.jsx(oe,{value:l===r?100:0,height:3})}),e.jsx("small",{children:l===r?(.6+b*.1).toFixed(1)+"s":"—"})]})]})]},b)}),p(l,o.length)]},l))}),i>0&&e.jsxs("small",{"aria-live":"polite",children:["Run ",i," · ",t[r].length," steps passed on"," ",r?"Self-serve":"Enterprise"]})]})]})}C("d",Object.freeze(Object.defineProperty({__proto__:null,default:le},Symbol.toStringTag,{value:"Module"})));const de=`.demo-guardrail-funnel {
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
`;function ce({value:t,color:n="#419dfa",height:r=6}){return e.jsx("div",{style:{height:r,background:"#ffffff11",borderRadius:4,overflow:"hidden"},children:e.jsx("div",{style:{width:Math.min(100,t)+"%",height:"100%",background:n,transition:"width .4s"}})})}function pe({labels:t,value:n,onChange:r}){return e.jsx("div",{className:"tabs",children:t.map((a,i)=>e.jsx("button",{"aria-pressed":i===n,onClick:()=>r(i),children:a},a))})}function xe(){const[t,n]=g.useState(1),[r,a]=g.useState(3),[i,s]=g.useState(!1),d=["Requests","Input check","PII redacted","Tool call allowed","Output check","Delivered"];return e.jsxs("div",{className:"demo-guardrail-funnel",children:[e.jsx("style",{children:de}),e.jsxs("div",{className:"panel stack",children:[e.jsxs("div",{className:"row wrap",children:[e.jsx("b",{children:"Guardrails"}),e.jsx("small",{children:"Support agent"}),e.jsx("span",{className:"end ok",children:"● Live"}),e.jsx(pe,{labels:["1h","24h","7d"],value:t,onChange:n})]}),d.map((c,p)=>{let o=[18253,16649,16649,15736,15247,15247][p],l=o/18253;return e.jsxs("button",{className:"row","aria-pressed":p===r,onClick:()=>a(p),children:[e.jsxs("span",{style:{width:"35%"},children:[c,e.jsx("br",{}),e.jsx("small",{children:["Came in","Blocked","Personal data","Scopes","Rejected","Reached user"][p]})]}),e.jsx("span",{className:"grow",children:e.jsx("div",{style:{margin:"auto",width:l**2*100+"%"},children:e.jsx(ce,{value:100,height:15,color:p===5?"#345247":"#283d50"})})}),e.jsxs("span",{children:[Math.round(o*[1/24,1,7][t]).toLocaleString("en-US"),e.jsx("br",{}),e.jsxs("small",{children:[(l*100).toFixed(1),"%"]})]})]},c)}),e.jsx("div",{className:"rule",children:d[r]}),e.jsxs("div",{className:"tile",children:[["Incoming support requests","1,604 blocked prompts","2,932 redactions","refunds.create · Over the $500 limit","489 rejected answers","15,247 delivered answers"][r],r===3&&e.jsx("button",{onClick:()=>s(!i),children:i?"Revoke":"Allow once"})]})]})]})}C("g",Object.freeze(Object.defineProperty({__proto__:null,default:xe},Symbol.toStringTag,{value:"Module"})));const ue=`.demo-handoff-relay {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 455px;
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
`;function me({paths:t}){return e.jsx("svg",{"aria-hidden":"true",viewBox:"0 0 100 100",preserveAspectRatio:"none",style:{position:"absolute",inset:0,width:"100%",height:"100%",zIndex:-1},children:t.map(([n,r,a,i,s="#388ad2",d=1],c)=>e.jsx("path",{d:`M${n} ${r} C${(n+a)/2} ${r},${(n+a)/2} ${i},${a} ${i}`,vectorEffect:"non-scaling-stroke",stroke:s,strokeWidth:d,fill:"none"},c))})}function he(t,n,r=1e3){const[a,i]=w.useState(t),[s,d]=w.useState(!0);return w.useEffect(()=>{if(s&&a<n){const p=setTimeout(()=>i(a+1),r);return()=>clearTimeout(p)}},[a,s,n,r]),[a,e.jsx("button",{onClick:()=>{a===n&&i(0),d(a===n||!s)},children:a===n?"Replay":s?"Pause":"Resume"}),i]}function fe(){const[t,n,r]=he(3,4,1800),a=["Triage","Researcher","Writer","Reviewer"];return e.jsxs("div",{className:"demo-handoff-relay",children:[e.jsx("style",{children:ue}),e.jsxs("div",{className:"panel stack",children:[e.jsxs("div",{className:"row",children:[e.jsx("b",{children:"Handoff Relay"}),e.jsxs("small",{className:"end",children:[(t*2.625).toFixed(1),"s　$",(.0925*t).toFixed(2)]}),n]}),e.jsx("small",{children:"Summarize churn drivers from Q2 tickets"}),e.jsxs("div",{className:"row",style:{margin:"24px 0",justifyContent:"space-between",position:"relative",isolation:"isolate"},children:[e.jsx(me,{paths:[[10,24,90,24]]}),a.map((i,s)=>e.jsxs("button",{className:"center",onClick:()=>r(s),style:{padding:0,opacity:s>t?.4:1},children:[e.jsx("span",{className:"node",style:{display:"inline-block",fontSize:20,color:["#469bff","#bf7bff","#ff8e41","#5fdd96"][s]},children:"⠿"}),e.jsx("div",{children:i}),e.jsx("small",{children:["Router","Analyst","Author","Approver"][s]})]},i))]}),e.jsx("div",{className:"stack rule",children:["Read Q2 ticket sample","Grouped churn reasons","Draft v1 attached","Checking citations","Policy scan clean","Posting to #cx-insights","Reviewer signed off"].slice(Math.max(0,t-2),t+3).map((i,s)=>e.jsxs("div",{className:"row",children:[e.jsx("span",{className:"ok",children:"⠿"}),i,e.jsxs("small",{className:"end",children:[Math.max(0,t*2.625-(4-s)*.6).toFixed(1),"s"]})]},i))})]})]})}C("h",Object.freeze(Object.defineProperty({__proto__:null,default:fe},Symbol.toStringTag,{value:"Module"})))})}}));
