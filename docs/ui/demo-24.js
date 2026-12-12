System.register(["./runtime.js"],(function(k,Ce){"use strict";var h,e,A,$,L,_,q,B,R,G,V,F,U,H,M,O,D,E,X,Y,Q,K;return{setters:[m=>{h=m.r,e=m.j,A=m.e,$=m.m,L=m.ah,_=m.R,q=m.aT,B=m.aU,R=m.a4,G=m.aE,V=m.K,F=m.D,U=m.aV,H=m.k,M=m.aW,O=m.aX,D=m.aY,E=m.aO,X=m.T,Y=m.az,Q=m.a0,K=m.X}],execute:(function(){const m=`.demo-scheduled-runs {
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
`;function re({value:r,color:t="#419dfa",height:n=6}){return e.jsx("div",{style:{height:n,background:"#ffffff11",borderRadius:4,overflow:"hidden"},children:e.jsx("div",{style:{width:Math.min(100,r)+"%",height:"100%",background:t,transition:"width .4s"}})})}function ae({labels:r,value:t,onChange:n}){return e.jsx("div",{className:"tabs",children:r.map((i,x)=>e.jsx("button",{"aria-pressed":x===t,onClick:()=>n(x),children:i},i))})}function ie(){const r=["Public API docs","Fix the flaky checkout suite","Support themes for October","Split billing into a service","November changelog","Upgrade to React 19","Triage 120 open issues","Ship the v3.0 release","Q4 metrics report","Rebuild help center search"],t=[45,35,25,90,20,30,25,60,40,20],[n,i]=h.useState([-1,-1,-1,-1,-1,0,1,2,3,7]),[x,u]=h.useState(0),[d,a]=h.useState(0);function o(c,f){return f.reduce((s,g,v)=>s+(g===c?t[v]:0),0)}function l(c){o(c,n)+t[x]<=100&&i(n.map((f,s)=>s===x?c:f))}function p(){const c=[...n];c.forEach((f,s)=>{f<0&&(c[s]=Array.from({length:9},(g,v)=>v).find(g=>o(g,c)+t[s]<=100)??-1)}),i(c)}function b(c){return r.map((f,s)=>n[s]===c&&e.jsxs("button",{className:"node stack","aria-pressed":c===-1&&x===s,onClick:g=>{g.stopPropagation(),u(s),c!==-1&&i(n.map((v,z)=>z===s?-1:v))},children:[e.jsx("b",{children:f}),e.jsxs("small",{children:["Codex · ",t[s],"%"]})]},f))}return e.jsxs("div",{className:"demo-scheduled-runs",children:[e.jsx("style",{children:m}),e.jsxs("div",{className:"stack",children:[e.jsxs("div",{className:"row",children:[e.jsx("b",{children:"This week"}),e.jsx("small",{children:"5-hour sessions"}),e.jsx("span",{className:"end"}),e.jsx(ae,{labels:["✦ Auto","Manual"],value:d,onChange:c=>{a(c),c||p()}})]}),e.jsx("div",{className:"scroll",children:e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:5,minWidth:490},children:[e.jsxs("div",{className:"stack panel",style:{gridRow:"span 4",padding:5},children:["To schedule　",n.filter(c=>c<0).length,b(-1)]}),["TUE 27","WED 28","THU 29"].map(c=>e.jsx("small",{children:c},c)),Array.from({length:9},(c,f)=>e.jsxs("div",{className:"tile stack",onClick:()=>l(f),style:{minHeight:94,cursor:"pointer",padding:4},children:[b(f),e.jsx("div",{style:{marginTop:"auto"},children:e.jsx(re,{value:o(f,n),color:"#777"})})]},f))]})})]})]})}k("s",Object.freeze(Object.defineProperty({__proto__:null,default:ie},Symbol.toStringTag,{value:"Module"})));function J({children:r,...t}){return e.jsx("div",{className:"r",...t,children:r})}function se({children:r,n:t=2}){return e.jsx("div",{className:"g",style:{"--cols":t},children:r})}function I({children:r,color:t="#64baff"}){return e.jsx("span",{style:{fontSize:"0.86em",borderRadius:5,padding:"3px 6px",background:t+"20",color:t},children:r})}function oe({onAction:r}){const t=["#519bff","#9765ef","#ed5095","#ed9b32","#18c6b0","#929195"],[n,i]=h.useState(-1),x=a=>{i(a===n?-1:a),r?.(a)},u=n<0?2:n,d=[58,74,91];return e.jsxs("div",{className:"ex-self-review-loop",style:{width:"100%",maxWidth:680},children:[e.jsx("style",{children:`.ex-self-review-loop{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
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
.ex-self-review-loop .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-self-review-loop .line+.line{border-top:1px solid var(--line)}.ex-self-review-loop button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-self-review-loop .strip{overflow:auto}.ex-self-review-loop .dot{width:7px;height:7px;border-radius:2px;flex:none}`}),e.jsxs("div",{className:"box",children:[e.jsxs(J,{children:[e.jsx(A,{size:14,color:"#389bf8"}),e.jsx("b",{children:"Self-review"}),e.jsx("small",{children:"Launch email for Pricing v2"}),e.jsx("span",{className:"push"}),e.jsx(I,{color:"#2abd77",children:u===2?"Passed in 3 rounds":"Revision "+(u+1)})]}),e.jsx("hr",{}),e.jsxs(se,{children:[e.jsxs("div",{style:{position:"relative",maxWidth:240,margin:"auto",width:"100%"},children:[e.jsx("svg",{viewBox:"0 0 200 200",children:d.map((a,o)=>e.jsx("circle",{cx:100,cy:100,r:65+o*12,fill:"none",stroke:o>u?"#8883":t[o%2],strokeWidth:"4",strokeDasharray:a+" 100",pathLength:"100",transform:"rotate(-90 100 100)"},a))}),e.jsxs("div",{style:{position:"absolute",inset:0,display:"grid",placeContent:"center",textAlign:"center"},children:[e.jsx("b",{className:"big",children:d[u]}),u===2?"Passed":"Review"]})]}),e.jsxs("div",{children:[e.jsxs(J,{children:[e.jsx(I,{children:"Writer"}),e.jsx(I,{color:t[1],children:"Critic"})]}),["Too long, no price in the subject","Tone too formal for our list","Clear, on brand, one call to action"].map((a,o)=>e.jsxs("button",{className:"line","aria-pressed":u===o,onClick:()=>x(o),children:[e.jsx($,{size:13,color:o===2?"#2abd77":t[1]}),a,e.jsx("b",{className:"push",children:d[o]})]},a)),e.jsx("hr",{}),e.jsx("small",{children:["Our new pricing options are here","Introducing the new $19 plan","Meet Pro. More room for $19."][u]})]})]})]})]})}k("a",Object.freeze(Object.defineProperty({__proto__:null,default:oe},Symbol.toStringTag,{value:"Module"})));function ne({children:r,...t}){return e.jsx("div",{className:"r",...t,children:r})}function le({v:r,color:t="#46aaff"}){return e.jsx("div",{style:{height:5,borderRadius:10,background:"#8883",overflow:"hidden"},children:e.jsx("div",{style:{background:t,width:r+"%",height:"100%",transition:"width .3s"}})})}function de({onAction:r}){const[t,n]=h.useState(["Verify your email"]),[i,x]=h.useState(0),u=[["Set up your workspace","Choose a workspace name","Invite teammates","Connect your calendar"],["Set up billing","Select a plan","Add billing details"],["Verify your account","Verify your email"]];return e.jsxs("div",{className:"ex-setup-guide",style:{width:"100%",maxWidth:390},children:[e.jsx("style",{children:`.ex-setup-guide{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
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
`}),e.jsxs("div",{className:"box",children:[e.jsxs(ne,{children:[e.jsx("b",{children:"Setup guide"}),e.jsxs("small",{className:"push",children:[t.length,"/6"]})]}),e.jsx("br",{}),e.jsx(le,{v:t.length*100/6}),e.jsx("hr",{}),u.map(([d,...a],o)=>e.jsxs("div",{className:i===o?"box":"",children:[e.jsxs("button",{"aria-expanded":i===o,onClick:()=>x(i===o?-1:o),style:{width:"100%",justifyContent:"space-between",background:"none",border:0,textDecoration:a.every(l=>t.includes(l))?"line-through":""},children:[d," ",e.jsx(L,{size:14})]}),o===i&&a.map(l=>e.jsxs("label",{className:"r",style:{textDecoration:t.includes(l)?"line-through":"none"},children:[e.jsx("input",{type:"checkbox",checked:t.includes(l),onChange:()=>n(t.includes(l)?t.filter(p=>p!==l):[...t,l])}),l]},l))]},d))]})]})}k("b",Object.freeze(Object.defineProperty({__proto__:null,default:de},Symbol.toStringTag,{value:"Module"})));const pe=`.demo-source-map {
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
& .node{overflow-wrap:anywhere} & button.node[aria-pressed=true]{background:#202f43;border-color:#347db6;color:#eef6ff}
& .node{padding:10px}
& .node .row{padding:6px 5px;gap:4px}
& .node .row[aria-pressed=true]{background:#283949}
& .node .tile{margin-top:9px}
& .node .tile button{padding:2px 4px}
& .node .tile p{margin:9px 0}
@container(max-width:430px){& .mobile-stack{display:grid;grid-template-columns:1fr;gap:10px!important}& .mobile-stack>svg{display:none}}

}
`;function ce({links:r,vertical:t=!1}){const n=_.useRef(null),[i,x]=h.useState([]);return _.useLayoutEffect(()=>{const u=n.current.parentElement,d=Array.from(u.querySelectorAll("[data-port]"));function a(){const l=n.current.getBoundingClientRect();if(!l.width||!l.height)return;const p=n.current.clientWidth/l.width,b=n.current.clientHeight/l.height,c=new Map(d.map(s=>{const g=s.getBoundingClientRect();return[s.dataset.port,{left:(g.left-l.left)*p,right:(g.right-l.left)*p,top:(g.top-l.top)*b,bottom:(g.bottom-l.top)*b}]})),f=[];for(const[s,g,v="#449fea",z=""]of r){const w=c.get(String(s)),y=c.get(String(g));if(!w||!y)continue;const j=t||y.top>=w.bottom&&y.left<w.right,S=j?(w.left+w.right)/2:w.right,N=j?w.bottom:(w.top+w.bottom)/2,T=j?(y.left+y.right)/2:y.left,C=j?y.top:(y.top+y.bottom)/2,P=(S+T)/2,te=(N+C)/2,Ne=j?"M"+S+" "+N+" V"+te+" H"+T+" V"+C:"M"+S+" "+N+" C"+P+" "+N+" "+P+" "+C+" "+T+" "+C;f.push({x:S,y:N,X:T,Y:C,d:Ne,color:v,caption:z,mx:P,my:te})}x(f)}a();const o=new ResizeObserver(a);return o.observe(u),d.forEach(l=>o.observe(l)),()=>o.disconnect()},[r,t]),e.jsx("svg",{ref:n,"aria-hidden":"true",style:{position:"absolute",inset:0,width:"100%",height:"100%",pointerEvents:"none",overflow:"visible"},children:i.map(({x:u,y:d,X:a,Y:o,d:l,color:p,caption:b,mx:c,my:f},s)=>e.jsxs("g",{stroke:p,strokeWidth:"1.35",fill:"#1c1d20",children:[e.jsx("path",{d:l,fill:"none",strokeLinejoin:"round"}),e.jsx("circle",{cx:u,cy:d,r:"2.5"}),e.jsx("circle",{cx:a,cy:o,r:"2.5"}),b&&e.jsx("text",{x:c,y:f+3,fontSize:"10",textAnchor:"middle",stroke:"#1c1d20",strokeWidth:"5",paintOrder:"stroke",fill:p,children:b})]},s))})}function xe(){const[r,t]=h.useState(0),[n,i]=h.useState(["vendor_id · V-1128 → V-1182","plan · Starter → Growth"]),[x,u]=h.useState(0),d=["order_id","product","issue","wants_refund","email","order_total","photo_attached"],a=[["48213","Glass lamp","damaged","true","sam@ortega.example","189.00","Not in input"],["20418","Desk","late","false","alex@acme.example","240.00","Not in input"],["29105","Monitor","damaged","true","mia@acme.example","300.00","Not in input"]][x],o=["#50b8ff","#b686ff","#46cba8","#ff9830","#ea5a98","#aaa","#aaa"];return e.jsxs("div",{className:"demo-source-map",children:[e.jsx("style",{children:pe}),e.jsxs("div",{className:"stack",children:[e.jsxs("div",{className:"row mobile-stack",style:{gap:"6%",isolation:"isolate",position:"relative"},children:[e.jsx(ce,{links:[...o.slice(0,5).map((l,p)=>[7,p,p===r?l:l+"88"])]}),e.jsxs("div",{className:"grow node","data-port":7,children:[e.jsx("b",{children:"▣　Intercom"}),e.jsx("small",{children:"　Input"}),e.jsxs("div",{className:"tile",children:[e.jsxs("b",{children:["My order arrived ",a[2]]}),e.jsx("p",{children:"Sam Ortega · Order help · 2m ago"}),"Hey, my order"," ",a.slice(0,3).map((l,p)=>e.jsx("button",{style:{color:o[p]},"aria-pressed":r===p,onClick:()=>t(p),children:l},l)),"."," ",x===1?"When will it arrive?":"I’d like my money back please.",e.jsxs("p",{style:{color:o[4]},children:["Contact ",a[4]]})]})]}),e.jsxs("div",{className:"node grow stack",children:[e.jsx("b",{children:"⠿　Field extractor"}),e.jsx("small",{children:"Typed output · 5/7 from input"}),d.map((l,p)=>e.jsxs("button",{"data-port":p,className:"row wrap","aria-pressed":r===p,onClick:()=>t(p),children:[e.jsx("span",{style:{color:o[p]},children:l}),e.jsx("span",{className:"end",children:a[p]})]},l))]})]}),e.jsxs("small",{style:{color:o[r]},children:[d[r],"　→　",a[r]]})]})]})}k("c",Object.freeze(Object.defineProperty({__proto__:null,default:xe},Symbol.toStringTag,{value:"Module"})));function ue({children:r,...t}){return e.jsx("div",{className:"r",...t,children:r})}function fe({children:r,n:t=2}){return e.jsx("div",{className:"g",style:{"--cols":t},children:r})}function ge({names:r,value:t,set:n}){return e.jsx("div",{className:"tabs",children:r.split("|").map((i,x)=>e.jsx("button",{"aria-pressed":x===t,onClick:()=>n(x),children:i},i))})}function he({children:r,color:t="#64baff"}){return e.jsx("span",{style:{fontSize:"0.86em",borderRadius:5,padding:"3px 6px",background:t+"20",color:t},children:r})}function me({values:r=[40,28,39,61,48,66,45,32,48,70],color:t="#31a9ff",h:n=55,bars:i=!1,fill:x=!0}){const u=h.useId().replaceAll(":",""),d=r.map((a,o)=>[o*300/(r.length-1),100-a].join(",")).join(" ");return e.jsxs("svg",{style:{display:"block",overflow:"visible"},width:"100%",height:n,viewBox:"0 0 300 100",preserveAspectRatio:"none",children:[e.jsx("defs",{children:e.jsxs("linearGradient",{id:u,x2:"0",y2:"1",children:[e.jsx("stop",{stopColor:t,stopOpacity:".22"}),e.jsx("stop",{offset:"1",stopColor:t,stopOpacity:"0"})]})}),i?r.map((a,o)=>e.jsx("rect",{x:o*300/r.length,y:100-a,width:175/r.length,height:a,rx:"2",fill:t},o)):e.jsxs(e.Fragment,{children:[x&&e.jsx("polygon",{points:"0,100 "+d+" 300,100",fill:"url(#"+u+")"}),e.jsx("polyline",{points:d,strokeWidth:"1.6",vectorEffect:"non-scaling-stroke",stroke:t,fill:"none"})]})]})}function be({onAction:r}){const[t,n]=h.useState(0),[i,x]=h.useState(0),[u,d]=h.useState(1),a=[["$2.7k","257.7M","1.18s","0.35%"],["$10.8k","1.1B","1.04s","0.22%"],["$34.5k","3.5B","0.98s","0.18%"]][t],o=(p=0,b=t?24:8)=>Array.from({length:b},(c,f)=>Math.round(45+Math.sin((f+p)*1.34)*12+Math.cos(f*.4+p*5)*17+14*Math.sin(f*4.7+p)+f/4)),l=["Spend","Tokens","Avg. latency","Error rate"];return e.jsxs("div",{className:"ex-stat-card",style:{width:"100%",maxWidth:680},children:[e.jsx("style",{children:`.ex-stat-card{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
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
`}),e.jsxs(ue,{children:[e.jsx("b",{children:"Usage"}),e.jsx("div",{className:"push",children:e.jsx(ge,{names:"7D|30D",value:t,set:n})})]}),e.jsx("br",{}),e.jsx(fe,{children:l.map((p,b)=>e.jsxs("div",{className:"box",children:[e.jsx("small",{children:p}),e.jsx("div",{className:"big",children:a[b]}),e.jsx(he,{color:b===3?"#ef8261":"#49bf8a",children:["↑ 16.5%","↑ 8.2%","↓ 6.1%","↑ 12.3%"][b]})," ",e.jsx("small",{children:"vs last week"}),e.jsx("br",{}),e.jsx("br",{}),e.jsx(me,{values:o(b),bars:b===1})]},p))})]})}k("d",Object.freeze(Object.defineProperty({__proto__:null,default:be},Symbol.toStringTag,{value:"Module"})));function Z({children:r,...t}){return e.jsx("div",{className:"r",...t,children:r})}function ve({names:r,value:t,set:n}){return e.jsx("div",{className:"tabs",children:r.split("|").map((i,x)=>e.jsx("button",{"aria-pressed":x===t,onClick:()=>n(x),children:i},i))})}function we({onAction:r}){const[t,n]=h.useState(0),[i,x]=h.useState(["Northwind Studio","","Starter"]),u=["Workspace name","Teammate email","Subscription","Review details"];return e.jsxs("div",{className:"ex-stepper-form",style:{width:"100%",maxWidth:450},children:[e.jsx("style",{children:`.ex-stepper-form{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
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
`}),e.jsxs("form",{className:"box",onSubmit:d=>{d.preventDefault(),t===3&&r?.(i),n(t===4?0:t+1)},children:[e.jsx(Z,{children:["Workspace","Team","Plan","Review"].map((d,a)=>e.jsxs("small",{style:{flex:1,borderTop:"3px solid "+(t>=a?"#48aaff":"#8884"),paddingTop:7},children:[a<t?"✓":a+1," ",d]},d))}),e.jsx("br",{}),e.jsx("h3",{children:u[t]||"Workspace ready"}),e.jsx("br",{}),t<2?e.jsx("input",{style:{width:"100%"},type:t?"email":"text","aria-label":u[t],required:!0,value:i[t],onChange:d=>x(i.map((a,o)=>t===o?d.target.value:a))},t):t===2?e.jsx(ve,{names:"Starter|Growth|Scale",value:["Starter","Growth","Scale"].indexOf(i[2]),set:d=>x([i[0],i[1],["Starter","Growth","Scale"][d]])}):i.map((d,a)=>e.jsxs("p",{children:[u[a]," · ",d]},a)),t===0&&e.jsx("p",{children:e.jsxs("small",{children:["Workspace URL · /",i[0].toLowerCase().replaceAll(" ","-")]})}),e.jsx("br",{}),e.jsx("hr",{}),e.jsxs(Z,{children:[t>0&&t<4&&e.jsx("button",{type:"button",onClick:()=>n(t-1),children:"Back"}),e.jsx("button",{type:"submit",className:"primary push",children:t===4?"Restart":t===3?"Create":"Continue"})]})]})]})}k("e",Object.freeze(Object.defineProperty({__proto__:null,default:we},Symbol.toStringTag,{value:"Module"})));const W=[[G,"Web chat","Customer request","The customer asks about the status of an order."],[V,"Support agent","Message + order ID","Only the support agent can query the customer record."],[F,"Customer records","Order details","The lookup returns the shipping status and customer email."],[U,"Model provider","Draft reply","The external provider receives the prompt for the reply."]];function ye({onAction:r}){const[t,n]=h.useState(!1),[i,x]=h.useState(3),u=t?q:B;return e.jsxs("section",{className:"flow-audit",style:{"--alert":t?"#51dbac":"#ff9386"},children:[e.jsx("style",{children:je}),e.jsxs("div",{className:"fa-body",children:[e.jsxs("header",{children:[e.jsx(u,{size:18}),"Data flow ",e.jsx("span",{children:t?"Protected":"1 privacy issue"})]}),e.jsxs("div",{className:"fa-diagram",children:[e.jsxs("div",{className:"fa-zone",children:[e.jsx("small",{children:"Workspace"}),e.jsxs("div",{className:"fa-pair",children:[d(0),e.jsx(R,{size:17}),d(1)]}),e.jsxs("div",{className:"fa-query",children:[e.jsx("span",{children:"Order ID"}),e.jsx("span",{children:"Lookup"})]}),d(2)]}),e.jsxs("div",{className:"fa-route",children:[e.jsx("span",{children:t?"Masked":"Email"}),e.jsx(R,{size:17})]}),e.jsxs("div",{className:"fa-zone fa-external",children:[e.jsx("small",{children:"Third party"}),d(3)]})]}),e.jsxs("div",{className:"fa-description","aria-live":"polite",children:[e.jsx("b",{children:W[i][1]})," ",W[i][3]]}),e.jsxs("div",{className:"fa-fix",children:[e.jsxs("div",{children:[e.jsx("b",{children:t?"Email hidden":"Email sent outside the workspace"}),e.jsx("code",{children:t?"[redacted]":"mira@example.org"})]}),e.jsxs("button",{type:"button","aria-pressed":t,onClick:()=>n(!t),children:[t&&e.jsx(H,{size:15}),t?"Undo":"Redact email"]})]})]})]});function d(a){const[o,l,p]=W[a];return e.jsxs("button",{type:"button","aria-pressed":i===a,onClick:()=>{x(a),r?.(a)},children:[e.jsx(o,{size:18}),e.jsx("b",{children:l}),e.jsx("small",{children:p})]})}}const je=`
.flow-audit{container-type:inline-size;width:min(100%,740px);font:500 13px/1.5 system-ui,sans-serif;text-align:left;letter-spacing:-.01em;color:#f1f3f7;--line:#ffffff1f;--sub:#acb5c6}
.flow-audit *{box-sizing:border-box;min-width:0}
.flow-audit .fa-body{background:#191d24;padding:clamp(12px,3cqw,21px);border:1px solid var(--line);border-radius:17px}
.flow-audit header,.flow-audit .fa-fix{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.flow-audit header{font-size:15px;font-weight:650}
.flow-audit header svg,.flow-audit header span,.flow-audit .fa-route,.flow-audit .fa-fix b{color:var(--alert)}
.flow-audit header span{margin-left:auto;font-size:12px}
.flow-audit .fa-diagram{display:grid;grid-template-columns:2fr 76px 1fr;margin:18px 0 12px}
.flow-audit .fa-zone{border:1px dashed #879bb64d;border-radius:12px;padding:12px;background:radial-gradient(#8394a51c 1px,transparent 1px) 0 0/14px 14px}
.flow-audit .fa-zone>small{display:block;margin-bottom:10px;text-transform:uppercase;letter-spacing:.08em;font-size:10px;font-weight:650}
.flow-audit .fa-pair{display:grid;grid-template-columns:1fr 24px 1fr;align-items:center;justify-items:center;color:#7cbbfc}
.flow-audit button{cursor:pointer;background:#242933;color:#f5f6fa;border-radius:9px;padding:12px;border:1px solid var(--line);font:inherit;display:flex;gap:5px;align-items:center}
.flow-audit .fa-zone button{width:100%;flex-direction:column;font-size:12px}
.flow-audit .fa-zone button:is(:hover,[aria-pressed=true]){background:#2a323d;border-color:#74baff}
.flow-audit button svg{color:#74baff}
.flow-audit .fa-external button svg{color:var(--alert)}
.flow-audit small,.flow-audit .fa-description{font-size:11px;color:var(--sub)}
.flow-audit .fa-route{display:flex;align-items:center;justify-content:center;gap:4px;margin-top:62px;align-self:start;font-size:11px}
.flow-audit .fa-query{height:37px;width:48%;margin-left:auto;display:flex;justify-content:center;align-items:center;gap:10px;font-size:10px;color:#82bcfb;background:linear-gradient(#69aeff,#69aeff) center/1px 100% no-repeat}
.flow-audit .fa-zone>button{width:48%;margin-left:auto}
.flow-audit .fa-external>button{width:100%}
.flow-audit .fa-description{font-size:12px;margin:14px 0}
.flow-audit .fa-description b{color:#eff2f8;margin-right:6px}
.flow-audit .fa-fix{background:color-mix(in srgb,var(--alert) 8%,transparent);padding:13px;border-radius:10px;justify-content:space-between;font-size:12px}
.flow-audit .fa-fix button{padding:7px 11px;background:#eff2f6;color:#141821;font-weight:650}
.flow-audit .fa-fix button:hover{background:white}
.flow-audit code{display:block;margin-top:5px}
@container(max-width:600px){.flow-audit .fa-diagram{grid-template-columns:1fr}.flow-audit .fa-route{margin:8px}.flow-audit .fa-route svg{transform:rotate(90deg)}.flow-audit .fa-query{width:100%}.flow-audit .fa-zone>button{width:100%}.flow-audit .fa-zone button{padding:9px 5px}.flow-audit .fa-zone{padding:8px}.flow-audit .fa-pair button{height:100%}}
`;k("t",Object.freeze(Object.defineProperty({__proto__:null,default:ye},Symbol.toStringTag,{value:"Module"})));const ke={save:[M,"#58b8ff","Draft saved","Q3 Board Report · v4",null],delete:[E,"#ff7a85","File deleted","forecast-old.xlsx","Undo"],upload:[O,"#5ed39e","Report uploaded","Shared with Finance","View"],sync:[D,"#ffb454","Sync paused","Drive asked to re-connect","Retry"]},ee=6e3;function ze({onAction:r}){const[t,n]=h.useState([{id:1,kind:"sync",sticky:!0},{id:2,kind:"save",sticky:!0},{id:3,kind:"upload",sticky:!0}]),[i,x]=h.useState(!1),[u,d]=h.useState(!1),a=h.useRef(4),[o,l]=h.useState("Edited just now"),p=s=>n(g=>g.filter(v=>v.id!==s)),b=s=>{const g={id:a.current++,kind:s,at:Date.now()};n(v=>[...v,g].slice(-4)),r?.(s)};h.useEffect(()=>{if(t.every(g=>g.sticky))return;const s=setInterval(()=>{u||i||n(g=>{const v=g.filter(z=>z.sticky||Date.now()-z.at<ee);return v.length===g.length?g:v})},250);return()=>clearInterval(s)},[t,u,i]);const c=s=>{d(s),s||n(g=>g.map(v=>({...v,at:Date.now()})))};h.useEffect(()=>{t.length<2&&x(!1)},[t.length]);const f=t.slice().reverse();return e.jsxs("div",{className:"ex-toaster",children:[e.jsx("style",{children:Se}),e.jsxs("div",{className:"tt-doc",children:[e.jsxs("header",{children:[e.jsx("b",{children:"Q3 Board Report"}),e.jsx("small",{"aria-live":"polite",children:o})]}),e.jsxs("div",{className:"tt-actions",children:[e.jsxs("button",{type:"button",onClick:()=>b("save"),children:[e.jsx(M,{size:15})," Save"]}),e.jsxs("button",{type:"button",onClick:()=>b("upload"),children:[e.jsx(O,{size:15})," Upload"]}),e.jsxs("button",{type:"button",onClick:()=>b("sync"),children:[e.jsx(D,{size:15})," Sync"]}),e.jsxs("button",{type:"button",className:"danger",onClick:()=>b("delete"),children:[e.jsx(E,{size:15})," Delete"]})]})]}),f.length>1&&e.jsxs("button",{className:"tt-toggle",type:"button","aria-expanded":i,onClick:()=>{x(!i),c(!1)},children:[i?"Collapse":"Show all"," · ",f.length," notifications"]}),e.jsx("ol",{className:"tt-stack","data-open":i||void 0,style:{"--count":f.length},onMouseEnter:()=>c(!0),onMouseLeave:s=>{s.currentTarget.contains(document.activeElement)||c(!1)},onFocus:()=>c(!0),onBlur:s=>{s.currentTarget.contains(s.relatedTarget)||c(!1)},"aria-live":"polite",children:f.map((s,g)=>{const[v,z,w,y,j]=ke[s.kind],S=s.kind==="sync"?X:s.kind==="upload"?Y:v;return e.jsxs("li",{style:{"--i":g,"--tint":z},inert:!i&&g>0,children:[e.jsx("span",{className:"tt-icon",children:s.kind==="save"?e.jsx(Q,{size:16,className:"spin"}):e.jsx(S,{size:16})}),e.jsxs("span",{className:"tt-copy",children:[e.jsx("b",{children:w}),e.jsx("small",{children:y})]}),j&&e.jsx("button",{type:"button",className:"tt-act",onClick:()=>{p(s.id),l({sync:"Drive reconnected",delete:"File restored",upload:"Viewing shared report"}[s.kind]),r?.(j)},children:j}),e.jsx("button",{type:"button",className:"tt-x","aria-label":"Dismiss",onClick:()=>p(s.id),children:e.jsx(K,{size:13})}),!s.sticky&&e.jsx("i",{className:"tt-time",style:{animationPlayState:i||u?"paused":"running"}},s.at)]},s.id)})})]})}const Se=`
.ex-toaster{--plate:light-dark(#fff,#1c1d21);--ink:light-dark(#18181b,#f1f2f4);--dim:light-dark(#6b6b73,#a3a6ad);--line:light-dark(#e4e4e8,#2f3138);container-type:inline-size;width:min(100%,420px);display:grid;gap:16px;font:500 13px/1.45 Inter,system-ui,sans-serif;letter-spacing:-.01em;color:var(--ink);text-align:left}
.ex-toaster *{box-sizing:border-box;min-width:0}
.ex-toaster button{font:inherit;color:inherit;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:6px;border-radius:8px}
.tt-doc{background:var(--plate);border:1px solid var(--line);border-radius:14px;padding:14px}
.tt-doc header{display:flex;align-items:baseline;justify-content:space-between;margin-bottom:12px}
.tt-doc small,.tt-copy small{color:var(--dim);font-size:12px;font-weight:450}
.tt-actions{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}
.tt-actions button{border:1px solid var(--line);background:light-dark(#f6f6f8,#24262b);padding:8px 6px;transition:background .2s}
.tt-actions button:hover{background:light-dark(#ececf0,#2d3036)}
.tt-actions .danger{color:#ff7a85}
.tt-stack{list-style:none;margin:0;padding:24px 0 0;display:grid;align-content:start}
.tt-stack li{grid-area:1/1;align-self:end;position:relative;display:flex;align-items:center;gap:11px;padding:12px 12px 14px;border-radius:13px;background:var(--plate);border:1px solid var(--line);box-shadow:0 10px 30px -12px #0008;overflow:hidden;
 transform:translateY(calc(var(--i) * -12px)) scale(calc(1 - var(--i) * .05));z-index:calc(10 - var(--i));transition:transform .4s cubic-bezier(.2,.9,.3,1),opacity .3s;animation:tt-in .45s cubic-bezier(.2,.9,.3,1)}
.tt-stack[data-open]{padding-top:0;gap:8px}.tt-stack[data-open] li{grid-area:auto;transform:none}.tt-stack:not([data-open]) li:not(:first-child){pointer-events:none}.ex-toaster .tt-toggle{background:none;border:0;justify-self:end;color:var(--dim);font-size:12px;padding:4px 6px}.ex-toaster .tt-toggle:hover{background:#8882;color:var(--ink)}
.tt-stack li>*{transition:opacity .25s}
.tt-stack:not([data-open]) li:not(:first-child)>*{opacity:0}
.tt-stack:not([data-open]) li:nth-child(n+4){opacity:0}
.tt-icon{display:grid;place-items:center;width:30px;height:30px;border-radius:9px;flex:none;color:var(--tint);background:color-mix(in srgb,var(--tint) 16%,transparent)}
.tt-copy{display:grid;flex:1}
.tt-act{border:1px solid var(--line);background:none;padding:5px 10px;font-size:12px}
.tt-act:hover{background:light-dark(#f1f1f4,#2a2c31)}
.tt-x{border:0;background:none;color:var(--dim);padding:4px}
.tt-x:hover{color:var(--ink)}
.tt-time{position:absolute;left:0;bottom:0;height:2px;width:100%;background:var(--tint);transform-origin:left;animation:tt-life ${ee}ms linear forwards;opacity:.7}
.ex-toaster .spin{animation:tt-spin 1.4s linear 2;}
@keyframes tt-in{from{transform:translateY(24px) scale(.96);opacity:0}}
@keyframes tt-life{to{transform:scaleX(0)}}
@keyframes tt-spin{to{transform:rotate(360deg)}}
@container (max-width:380px){.tt-actions{grid-template-columns:repeat(2,1fr)}}
@media(prefers-reduced-motion:reduce){.ex-toaster *{animation:none!important;transition:none!important}}
`;k("f",Object.freeze(Object.defineProperty({__proto__:null,default:ze},Symbol.toStringTag,{value:"Module"})))})}}));
