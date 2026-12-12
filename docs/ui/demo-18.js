System.register(["./runtime.js"],(function(M,fe){"use strict";var z,e,_,P,I,D,W,E,L,S,$,B,V,H,F;return{setters:[N=>{z=N.r,e=N.j,_=N.aE,P=N.aF,I=N.aG,D=N.y,W=N.a5,E=N.aH,L=N.aI,S=N.R,$=N.aJ,B=N.az,V=N.aK,H=N.aL,F=N.aM}],execute:(function(){const N=`.demo-decision-loop {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 670px;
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
& .node{overflow-wrap:anywhere} & button.node[aria-pressed=true]{background:#202f43;border-color:#347db6;color:#eef6ff}
& .editor{display:grid;grid-template-columns:1fr 1.12fr .92fr;gap:6%;align-items:center;position:relative}
& .route{display:flex;align-items:center;gap:8px;padding-block:12px}
& .route.active{border-color:#428a73;background:#1b322d}
& .node input[type=range]{width:100%;padding:0;accent-color:#439ef5;height:10px}
& .tag{background:#21364a;color:#74bfff;padding:3px 6px;border-radius:4px;display:inline-block}
& .amount{background:#21364a;width:54px;color:#78c9ff;padding:4px}
& .ruleLine{display:flex;justify-content:space-between;gap:6px;align-items:center}
& .route svg{color:#67b2ff}
@container(max-width:540px){& .editor{display:flex;flex-direction:column;gap:22px;align-items:stretch}& .routes{display:grid;grid-template-columns:1fr 1fr}& .editor>svg{display:none}}

}
`;function U({links:i,vertical:d=!1}){const n=S.useRef(null),[l,c]=z.useState([]);return S.useLayoutEffect(()=>{const s=n.current.parentElement,t=Array.from(s.querySelectorAll("[data-port]"));function r(){const a=n.current.getBoundingClientRect();if(!a.width||!a.height)return;const x=n.current.clientWidth/a.width,f=n.current.clientHeight/a.height,j=new Map(t.map(h=>{const g=h.getBoundingClientRect();return[h.dataset.port,{left:(g.left-a.left)*x,right:(g.right-a.left)*x,top:(g.top-a.top)*f,bottom:(g.bottom-a.top)*f}]})),y=[];for(const[h,g,A="#449fea",O=""]of i){const p=j.get(String(h)),u=j.get(String(g));if(!p||!u)continue;const m=d||u.top>=p.bottom&&u.left<p.right,k=m?(p.left+p.right)/2:p.right,b=m?p.bottom:(p.top+p.bottom)/2,v=m?(u.left+u.right)/2:u.left,w=m?u.top:(u.top+u.bottom)/2,R=(k+v)/2,C=(b+w)/2,T=m?"M"+k+" "+b+" V"+C+" H"+v+" V"+w:"M"+k+" "+b+" C"+R+" "+b+" "+R+" "+w+" "+v+" "+w;y.push({x:k,y:b,X:v,Y:w,d:T,color:A,caption:O,mx:R,my:C})}c(y)}r();const o=new ResizeObserver(r);return o.observe(s),t.forEach(a=>o.observe(a)),()=>o.disconnect()},[i,d]),e.jsx("svg",{ref:n,"aria-hidden":"true",style:{position:"absolute",inset:0,width:"100%",height:"100%",pointerEvents:"none",overflow:"visible"},children:l.map(({x:s,y:t,X:r,Y:o,d:a,color:x,caption:f,mx:j,my:y},h)=>e.jsxs("g",{stroke:x,strokeWidth:"1.35",fill:"#1c1d20",children:[e.jsx("path",{d:a,fill:"none",strokeLinejoin:"round"}),e.jsx("circle",{cx:s,cy:t,r:"2.5"}),e.jsx("circle",{cx:r,cy:o,r:"2.5"}),f&&e.jsx("text",{x:j,y:y+3,fontSize:"10",textAnchor:"middle",stroke:"#1c1d20",strokeWidth:"5",paintOrder:"stroke",fill:x,children:f})]},h))})}function X(){const[i,d]=z.useState(94),[n,l]=z.useState(38),c=i<85||n>50?3:0;return e.jsxs("div",{className:"demo-decision-loop",children:[e.jsx("style",{children:N}),e.jsxs("div",{className:"editor",children:[e.jsx(U,{links:[[0,1],[1,2],...[0,1,2,3].map(s=>[2,s+3,s===c?"#53c8a2":"#384755"])]}),e.jsxs("div",{className:"node stack","data-port":"0",children:[e.jsxs("div",{className:"row",children:[e.jsx(_,{size:17,color:"#58afff"}),e.jsxs("div",{children:[e.jsx("b",{children:"Intercom"}),e.jsx("br",{}),e.jsx("small",{children:"Input"})]})]}),e.jsxs("div",{className:"tile stack",children:[e.jsx("b",{children:"Charged twice for my plan"}),e.jsxs("small",{children:["Hi, I see two charges of $",n," on my card this morning. Can you refund one of them?"]}),e.jsxs("label",{children:["Amount $"," ",e.jsx("input",{className:"amount",type:"number",min:"1",value:n,onChange:s=>l(Math.max(1,+s.target.value))})]}),e.jsx("small",{children:"Plan Pro · Refunds 0"})]})]}),e.jsxs("div",{className:"stack",style:{gap:28},children:[e.jsxs("div",{"data-port":"1",className:"node stack",children:[e.jsxs("div",{className:"row",children:[e.jsx(P,{size:16,color:"#68b5ff"}),e.jsx("b",{children:"Ticket triage"})]}),e.jsx("small",{children:"Claude Haiku 5.5 · Typed output"}),e.jsxs("div",{className:"tile stack",children:[e.jsxs("div",{className:"ruleLine",children:[e.jsx("b",{children:"Refund"}),e.jsxs("span",{className:"tag",children:[i,"%"]})]}),e.jsx("input",{"aria-label":"Refund confidence",type:"range",value:i,onChange:s=>d(+s.target.value)}),e.jsxs("small",{children:["Reply · ",100-i,"%"]})]})]}),e.jsxs("div",{"data-port":"2",className:"node stack",children:[e.jsxs("div",{className:"row",children:[e.jsx(I,{size:16,color:"#c38cff"}),e.jsx("b",{children:"Rules"})]}),e.jsx("div",{className:"tile stack",children:["Score ≥ 0.85","Amount ≤ $50","Refunds < 2"].map((s,t)=>{const r=[i>=85,n<=50,!0][t];return e.jsxs("div",{className:"ruleLine",children:[e.jsx("small",{children:s}),e.jsx("b",{style:{color:r?"#6dd6a1":"#ff8587"},children:r?"✓":"×"})]},s)})}),e.jsx("b",{className:"ok",children:c?"Ask a person":"Act alone"})]})]}),e.jsx("div",{className:"stack routes",children:["Refund","Reply","Bug report","Human review"].map((s,t)=>{const r=[D,W,E,L][t];return e.jsxs("div",{"data-port":t+3,className:"node route "+(c===t?"active":""),children:[e.jsx(r,{size:15}),e.jsxs("div",{children:[e.jsx("b",{children:s}),e.jsx("br",{}),e.jsx("small",{children:["Stripe","Help center","Linear","Support team"][t]})]})]},s)})})]})]})}M("d",Object.freeze(Object.defineProperty({__proto__:null,default:X},Symbol.toStringTag,{value:"Module"})));const Y=`.demo-decision-pipeline {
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
& .node{overflow-wrap:anywhere} & button.node[aria-pressed=true]{background:#202f43;border-color:#347db6;color:#eef6ff}
& .flow{gap:48px 8%}
& .flow .node{padding:12px;gap:10px}
& .flow .tile{flex:1}
& .flow .tile p{margin:5px 0 0}
& .flow .row svg{color:#68b6fc}
& .toolbar{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px}
& .toolbar button{background:#ffffff0d;border:1px solid #ffffff14}
@container(max-width:535px){& .flow{grid-template-columns:repeat(2,minmax(0,1fr));gap:38px 13%}& .flow .node{padding:8px}}

}
`;function G({links:i,vertical:d=!1}){const n=S.useRef(null),[l,c]=z.useState([]);return S.useLayoutEffect(()=>{const s=n.current.parentElement,t=Array.from(s.querySelectorAll("[data-port]"));function r(){const a=n.current.getBoundingClientRect();if(!a.width||!a.height)return;const x=n.current.clientWidth/a.width,f=n.current.clientHeight/a.height,j=new Map(t.map(h=>{const g=h.getBoundingClientRect();return[h.dataset.port,{left:(g.left-a.left)*x,right:(g.right-a.left)*x,top:(g.top-a.top)*f,bottom:(g.bottom-a.top)*f}]})),y=[];for(const[h,g,A="#449fea",O=""]of i){const p=j.get(String(h)),u=j.get(String(g));if(!p||!u)continue;const m=d||u.top>=p.bottom&&u.left<p.right,k=m?(p.left+p.right)/2:p.right,b=m?p.bottom:(p.top+p.bottom)/2,v=m?(u.left+u.right)/2:u.left,w=m?u.top:(u.top+u.bottom)/2,R=(k+v)/2,C=(b+w)/2,T=m?"M"+k+" "+b+" V"+C+" H"+v+" V"+w:"M"+k+" "+b+" C"+R+" "+b+" "+R+" "+w+" "+v+" "+w;y.push({x:k,y:b,X:v,Y:w,d:T,color:A,caption:O,mx:R,my:C})}c(y)}r();const o=new ResizeObserver(r);return o.observe(s),t.forEach(a=>o.observe(a)),()=>o.disconnect()},[i,d]),e.jsx("svg",{ref:n,"aria-hidden":"true",style:{position:"absolute",inset:0,width:"100%",height:"100%",pointerEvents:"none",overflow:"visible"},children:l.map(({x:s,y:t,X:r,Y:o,d:a,color:x,caption:f,mx:j,my:y},h)=>e.jsxs("g",{stroke:x,strokeWidth:"1.35",fill:"#1c1d20",children:[e.jsx("path",{d:a,fill:"none",strokeLinejoin:"round"}),e.jsx("circle",{cx:s,cy:t,r:"2.5"}),e.jsx("circle",{cx:r,cy:o,r:"2.5"}),f&&e.jsx("text",{x:j,y:y+3,fontSize:"10",textAnchor:"middle",stroke:"#1c1d20",strokeWidth:"5",paintOrder:"stroke",fill:x,children:f})]},h))})}function K(i,d,n=1e3){const[l,c]=S.useState(i),[s,t]=S.useState(!0);return S.useEffect(()=>{if(s&&l<d){const o=setTimeout(()=>c(l+1),n);return()=>clearTimeout(o)}},[l,s,d,n]),[l,e.jsx("button",{onClick:()=>{l===d&&c(0),t(l===d||!s)},children:l===d?"Replay":s?"Pause":"Resume"}),c]}function J(){const[i,d]=K(4,6,1800),[n,l]=z.useState(-1),c=[["Intercom","Charged twice for my plan","I see two charges of $38"],["Extract","Amount and plan","$38 · Pro"],["Check","Charged twice?","true · 0.97"],["Infer","In refund policy?","true · 0.92"],["Route","Where to send it?","Refund"],["Refund $38","Result","Refund issued"]];return e.jsxs("div",{className:"demo-decision-pipeline",children:[e.jsx("style",{children:Y}),e.jsxs("div",{className:"toolbar",children:[e.jsxs("div",{children:[e.jsx("b",{children:"Refund pipeline"}),"　",e.jsxs("small",{children:[i," of 6 steps"]})]}),d]}),e.jsxs("div",{className:"flow",children:[e.jsx(G,{links:["text","$38","true","true","route"].map((s,t)=>[t,t+1,t<i?"#5bb6ff":"#4b6279",t<i?s:""])}),c.map(([s,t,r],o)=>e.jsxs("button",{className:"node stack","data-port":o,"aria-pressed":n===o,onClick:()=>l(o===n?-1:o),children:[e.jsxs("div",{className:"row",children:[S.createElement([_,$,B,P,V,D][o],{size:15}),e.jsx("b",{children:s}),e.jsx("span",{className:"end ok",children:o<i?"✓":o===i?"◌":"·"})]}),e.jsxs("div",{className:"tile",children:[e.jsx("small",{children:t}),e.jsx("p",{children:o<i?r:"—"})]}),e.jsx("small",{children:n===o?"Typed output · "+(o<i?r:"Pending"):o<i?"0."+(42-o*3)+" ms　 $0.00002":"Waiting"})]},s))]})]})}M("a",Object.freeze(Object.defineProperty({__proto__:null,default:J},Symbol.toStringTag,{value:"Module"})));const Q=`.demo-decision-table {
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
`;function Z(){const[i,d]=z.useState(0),n=[["> 500","–","–","–","Review","#refunds","Large refunds"],["≤ 50","–","–","≤ 30","Approve","Refund","Small and recent"],["51–500","Gold","–","≤ 60","Approve","Refund","Loyal customer"],["–","–","Lost","≤ 30","Approve","Refund","Photo required"],["–","–","Changed","> 14","Reject","Reply","Outside window"],["–","–","–","> 60","Reject","Reply","Too late"],["–","–","–","–","Review","Ticket","Anything else"]];return e.jsxs("div",{className:"demo-decision-table",children:[e.jsx("style",{children:Q}),e.jsxs("div",{className:"panel stack",children:[e.jsxs("div",{className:"row",children:[e.jsx("b",{children:"⠿　Refund approval"})," v3",e.jsx("small",{className:"end",children:"7 rules　First"})]}),e.jsxs("div",{className:"tile row wrap",children:["◉　Noah Bennett ",e.jsx("small",{children:"Gmail · Order #4790"}),e.jsx("span",{className:"end",children:"Amount $820　Silver　Lost　5 days"})]}),e.jsx("div",{className:"scroll",children:e.jsxs("div",{style:{minWidth:460},children:[e.jsx("div",{className:"line",children:["F","Amount","Tier","Reason","Days","Decision","Next step","Note"].map(l=>e.jsx("b",{children:l},l))}),n.map((l,c)=>e.jsxs("button",{className:"line","aria-pressed":c===i,onClick:()=>d(c),children:[c+1,l.map((s,t)=>e.jsx("span",{className:t===4?c>3&&c<6?"bad":s==="Review"?"warn":"ok":"",children:s},t))]},c))]})}),e.jsxs("div",{className:"rule",children:["Rule ",i+1," → ",n[i].slice(4).join(" · ")]})]})]})}M("b",Object.freeze(Object.defineProperty({__proto__:null,default:Z},Symbol.toStringTag,{value:"Module"})));const ee=`.demo-decision-tree {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 610px;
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
& .node{overflow-wrap:anywhere} & button.node[aria-pressed=true]{background:#202f43;border-color:#347db6;color:#eef6ff}
& .decision{display:grid;grid-template-columns:1fr 1fr 1fr;gap:6%;align-items:center;position:relative}
& .choice,.decision input{padding:13px 10px}
& .decision input{border:1px dashed #42444c;background:#1c1d20}
& .decision .warn{display:inline-block;padding:2px 6px;border-radius:4px;background:#403020}
& .decision .node p{margin:8px 0}
& .decision .tile[aria-pressed=true]{background:#203a35;color:#70dbb1;border-color:#3c886e}
& .decision .tile{line-height:1.6;text-align:left;padding:11px}
@container(max-width:515px){& .decision{display:flex;flex-direction:column;align-items:stretch;gap:14px}& .decision>svg{display:none}}

}
`;function te({links:i,vertical:d=!1}){const n=S.useRef(null),[l,c]=z.useState([]);return S.useLayoutEffect(()=>{const s=n.current.parentElement,t=Array.from(s.querySelectorAll("[data-port]"));function r(){const a=n.current.getBoundingClientRect();if(!a.width||!a.height)return;const x=n.current.clientWidth/a.width,f=n.current.clientHeight/a.height,j=new Map(t.map(h=>{const g=h.getBoundingClientRect();return[h.dataset.port,{left:(g.left-a.left)*x,right:(g.right-a.left)*x,top:(g.top-a.top)*f,bottom:(g.bottom-a.top)*f}]})),y=[];for(const[h,g,A="#449fea",O=""]of i){const p=j.get(String(h)),u=j.get(String(g));if(!p||!u)continue;const m=d||u.top>=p.bottom&&u.left<p.right,k=m?(p.left+p.right)/2:p.right,b=m?p.bottom:(p.top+p.bottom)/2,v=m?(u.left+u.right)/2:u.left,w=m?u.top:(u.top+u.bottom)/2,R=(k+v)/2,C=(b+w)/2,T=m?"M"+k+" "+b+" V"+C+" H"+v+" V"+w:"M"+k+" "+b+" C"+R+" "+b+" "+R+" "+w+" "+v+" "+w;y.push({x:k,y:b,X:v,Y:w,d:T,color:A,caption:O,mx:R,my:C})}c(y)}r();const o=new ResizeObserver(r);return o.observe(s),t.forEach(a=>o.observe(a)),()=>o.disconnect()},[i,d]),e.jsx("svg",{ref:n,"aria-hidden":"true",style:{position:"absolute",inset:0,width:"100%",height:"100%",pointerEvents:"none",overflow:"visible"},children:l.map(({x:s,y:t,X:r,Y:o,d:a,color:x,caption:f,mx:j,my:y},h)=>e.jsxs("g",{stroke:x,strokeWidth:"1.35",fill:"#1c1d20",children:[e.jsx("path",{d:a,fill:"none",strokeLinejoin:"round"}),e.jsx("circle",{cx:s,cy:t,r:"2.5"}),e.jsx("circle",{cx:r,cy:o,r:"2.5"}),f&&e.jsx("text",{x:j,y:y+3,fontSize:"10",textAnchor:"middle",stroke:"#1c1d20",strokeWidth:"5",paintOrder:"stroke",fill:x,children:f})]},h))})}function re(){const[i,d]=z.useState(0),[n,l]=z.useState(""),c=["Offer 15% instead","Ask the VP","Accept 25%"],s=[["Only with 2 years · $71.4k","One year · renews at full price"],["Send the call notes","Share usage and margin"],["$63k a year · needs sign-off"]];return e.jsxs("div",{className:"demo-decision-tree",children:[e.jsx("style",{children:ee}),e.jsxs("div",{className:"stack",children:[e.jsxs("b",{children:["⚯　Decisions",e.jsx("small",{children:n?"Response selected":"Waiting for you"})]}),e.jsxs("div",{className:"decision",children:[e.jsx(te,{links:[[0,1,i===0?"#4bafff":"#415063"],[0,2,i===1?"#4bafff":"#415063"],[0,3,i===2?"#4bafff":"#415063"],...s[i].map((t,r)=>[i+1,4+r])]}),e.jsxs("div",{className:"node grow","data-port":"0",children:[e.jsx("span",{className:"warn",children:"Medium risk"}),e.jsx("p",{children:"Sales agent"}),e.jsx("b",{children:"Acme wants 25% off their $84k renewal or they’ll switch. How should I respond?"}),e.jsx("p",{className:"mute",children:"Renewal in 9 days · 212 seats"})]}),e.jsxs("div",{className:"stack grow",children:[c.map((t,r)=>e.jsxs("button",{className:"node choice","data-port":r+1,"aria-pressed":i===r,onClick:()=>{d(r),l("")},children:[r+1,"　",t,!r&&e.jsx("div",{className:"blue",children:"Agent’s pick"})]},t)),e.jsx("input",{placeholder:"4　Other…",onKeyDown:t=>t.key==="Enter"&&l(t.target.value)})]}),e.jsxs("div",{className:"stack grow",children:[e.jsx("small",{children:["Tie it to a longer contract?","What should I send?","Approval"][i]}),s[i].map((t,r)=>e.jsx("button",{className:"tile","data-port":r+4,"aria-pressed":n===t,onClick:()=>l(t),children:t},t))]})]}),e.jsx("small",{children:n?"Selected · "+n:"Pick a branch, then a response"})]})]})}M("c",Object.freeze(Object.defineProperty({__proto__:null,default:re},Symbol.toStringTag,{value:"Module"})));const ne=`.demo-deep-research-progress {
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
& .node{overflow-wrap:anywhere} & button.node[aria-pressed=true]{background:#202f43;border-color:#347db6;color:#eef6ff}
& .grid .stack button{background:#242529}
& .grid .stack button[aria-pressed=true]{background:#20364e;color:#9dccff}
& .grid .stack small{padding-left:4px}
@container(max-width:440px){& .grid .stack button{padding:5px;font-size:11px}}

}
`;function oe({links:i,vertical:d=!1}){const n=S.useRef(null),[l,c]=z.useState([]);return S.useLayoutEffect(()=>{const s=n.current.parentElement,t=Array.from(s.querySelectorAll("[data-port]"));function r(){const a=n.current.getBoundingClientRect();if(!a.width||!a.height)return;const x=n.current.clientWidth/a.width,f=n.current.clientHeight/a.height,j=new Map(t.map(h=>{const g=h.getBoundingClientRect();return[h.dataset.port,{left:(g.left-a.left)*x,right:(g.right-a.left)*x,top:(g.top-a.top)*f,bottom:(g.bottom-a.top)*f}]})),y=[];for(const[h,g,A="#449fea",O=""]of i){const p=j.get(String(h)),u=j.get(String(g));if(!p||!u)continue;const m=d||u.top>=p.bottom&&u.left<p.right,k=m?(p.left+p.right)/2:p.right,b=m?p.bottom:(p.top+p.bottom)/2,v=m?(u.left+u.right)/2:u.left,w=m?u.top:(u.top+u.bottom)/2,R=(k+v)/2,C=(b+w)/2,T=m?"M"+k+" "+b+" V"+C+" H"+v+" V"+w:"M"+k+" "+b+" C"+R+" "+b+" "+R+" "+w+" "+v+" "+w;y.push({x:k,y:b,X:v,Y:w,d:T,color:A,caption:O,mx:R,my:C})}c(y)}r();const o=new ResizeObserver(r);return o.observe(s),t.forEach(a=>o.observe(a)),()=>o.disconnect()},[i,d]),e.jsx("svg",{ref:n,"aria-hidden":"true",style:{position:"absolute",inset:0,width:"100%",height:"100%",pointerEvents:"none",overflow:"visible"},children:l.map(({x:s,y:t,X:r,Y:o,d:a,color:x,caption:f,mx:j,my:y},h)=>e.jsxs("g",{stroke:x,strokeWidth:"1.35",fill:"#1c1d20",children:[e.jsx("path",{d:a,fill:"none",strokeLinejoin:"round"}),e.jsx("circle",{cx:s,cy:t,r:"2.5"}),e.jsx("circle",{cx:r,cy:o,r:"2.5"}),f&&e.jsx("text",{x:j,y:y+3,fontSize:"10",textAnchor:"middle",stroke:"#1c1d20",strokeWidth:"5",paintOrder:"stroke",fill:x,children:f})]},h))})}function se(i,d,n=1e3){const[l,c]=S.useState(i),[s,t]=S.useState(!0);return S.useEffect(()=>{if(s&&l<d){const o=setTimeout(()=>c(l+1),n);return()=>clearTimeout(o)}},[l,s,d,n]),[l,e.jsx("button",{onClick:()=>{l===d&&c(0),t(l===d||!s)},children:l===d?"Replay":s?"Pause":"Resume"}),c]}function ie(){const[i,d]=se(6,10,2500),[n,l]=z.useState(null),c=n??Math.min(9,i),s=Math.floor(i/2);return e.jsxs("div",{className:"demo-deep-research-progress",children:[e.jsx("style",{children:ne}),e.jsxs("div",{className:"panel stack",children:[e.jsxs("div",{className:"row",children:[e.jsx("b",{children:"⠿　Research agent"}),e.jsx("small",{children:"Claude Opus 5.5"}),e.jsx("span",{className:"end",children:"1:26"}),d]}),e.jsxs("div",{className:"grid",style:{position:"relative",isolation:"isolate",gap:"8%"},children:[e.jsx(oe,{links:[[c,10+Math.floor(c/2)]]}),e.jsxs("div",{className:"stack",children:[e.jsx("small",{children:"Sources"}),["Agentforce pricing","Breeze agents and credits","Notion AI in Business","Agents in Linear","Fin’s price per resolution","Agentic pricing report","API pricing","Claude pricing","Customer support","Credit benchmarks"].map((t,r)=>e.jsxs("button",{"data-port":r,"aria-pressed":c===r,onClick:()=>l(c===r?null:r),children:[r<i?"✓":"◌","　",t]},t))]}),e.jsxs("div",{className:"stack",children:[e.jsx("small",{children:"Report"}),["Pricing models in use","What the big platforms charge","Paying per outcome","Model costs and margins","What to recommend"].map((t,r)=>e.jsxs("button",{"data-port":r+10,className:"node grow","aria-pressed":Math.floor(c/2)===r,onClick:()=>l(r*2),children:[r+1,"　",t,e.jsx("br",{}),e.jsx("small",{children:r<s?"✓ 520 words":r===s?"Writing…":"Waiting for sources"})]},t))]})]}),e.jsxs("div",{className:"rule",children:["Sources ",i,"/10　Citations ",i*2,"　Words ",s*520,s,"/5 sections"]})]})]})}M("e",Object.freeze(Object.defineProperty({__proto__:null,default:ie},Symbol.toStringTag,{value:"Module"})));const ae=`.demo-delegate-board {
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
`;function de(){const i=["Write release notes","Fix flaky checkout test","Summarize churn calls","Update pricing page","Clean up CRM duplicates"],d=[12,20,15,10,18],[n,l]=z.useState([-1,-1,-1,-1,-1]),[c,s]=z.useState(0);function t(r,o){l(n.map((a,x)=>r===x?o:a))}return e.jsxs("div",{className:"demo-delegate-board",children:[e.jsx("style",{children:ae}),e.jsxs("div",{className:"panel stack",children:[e.jsxs("div",{className:"row",children:[e.jsx("b",{children:"✦　Delegate"}),e.jsx("small",{children:"Drag a task onto an agent"}),e.jsx("button",{className:"end",onClick:()=>{const r=[8,0,24,0];l(d.map(o=>{const a=r.indexOf(Math.min(...r));return r[a]+=o,a}))},children:"Auto ◉"})]}),e.jsxs("div",{className:"row rule",style:{alignItems:"stretch"},children:[e.jsxs("div",{className:"tile stack",style:{width:"37%"},children:["Unassigned　",n.filter(r=>r<0).length,i.map((r,o)=>n[o]<0&&e.jsxs("button",{className:"node",draggable:!0,onDragStart:a=>a.dataTransfer.setData("text/plain",String(o)),"aria-pressed":c===o,onClick:()=>s(o),children:[r,e.jsx("br",{}),e.jsxs("small",{children:["~",d[o]," min"]})]},r))]}),e.jsxs("div",{className:"stack grow",children:[e.jsx("small",{children:"Agents"}),["Researcher","Writer","Coder","Ops"].map((r,o)=>{const a=[8,0,24,0][o]+d.reduce((x,f,j)=>x+(n[j]===o?f:0),0);return e.jsxs("div",{className:"grow",onDragOver:x=>x.preventDefault(),onDrop:x=>t(Number(x.dataTransfer.getData("text/plain")),o),children:[e.jsxs("button",{className:"row",style:{width:"100%"},onClick:()=>t(c,o),children:["✦ ",r,e.jsx("small",{className:"end",children:a?a+" min queued":"Free"})]}),e.jsx("small",{children:["Competitor scan","","Refactor auth · Upgrade SDK",""][o]}),i.map((x,f)=>n[f]===o&&e.jsxs("button",{className:"blue",onClick:()=>t(f,-1),children:[x," ×"]},x))]},r)})]})]})]})]})}M("f",Object.freeze(Object.defineProperty({__proto__:null,default:de},Symbol.toStringTag,{value:"Module"})));const le=`.demo-diff-timeline {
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
`;function ce({value:i,color:d="#419dfa",height:n=6}){return e.jsx("div",{style:{height:n,background:"#ffffff11",borderRadius:4,overflow:"hidden"},children:e.jsx("div",{style:{width:Math.min(100,i)+"%",height:"100%",background:d,transition:"width .4s"}})})}function pe(){const[i,d]=z.useState(1);return e.jsxs("div",{className:"demo-diff-timeline",children:[e.jsx("style",{children:le}),e.jsxs("div",{className:"panel stack",children:[e.jsxs("div",{className:"row",children:[e.jsx("b",{children:"⠿　Frontend agent · PR #214"}),e.jsx("b",{className:"end ok",children:"+222"}),e.jsx("b",{className:"bad",children:"−74"})]}),e.jsxs("small",{children:["Editing"," ",["app/page.tsx","components/landing-page.tsx","components/hero.tsx","components/pricing.tsx","lib/brand.ts","app/layout.tsx"][i]]}),e.jsxs("svg",{viewBox:"0 0 500 170",children:[[20,60,100,140].map(n=>e.jsx("path",{d:"M0 "+n+"h500",stroke:"#444",strokeDasharray:"2 4"},n)),["0,140 30,130 50,100 90,98 120,77 190,74 210,65 280,61 310,49 337,49 355,40","0,140 90,140 104,128 160,125 177,120 230,120 245,117 308,117 339,108 355,108"].map((n,l)=>e.jsx("polyline",{points:n,stroke:l?"salmon":"#70db9b",fill:"none",strokeWidth:"2"},n))]}),["app/page.tsx","components/landing-page.tsx","components/hero.tsx","components/pricing.tsx","lib/brand.ts","app/layout.tsx"].map((n,l)=>{let c=[36,74,70,26,16,0][l],s=[10,14,6,40,4,0][l];return e.jsxs("button",{className:"row","aria-pressed":i===l,onClick:()=>d(l),children:[e.jsx("span",{className:"grow clip",children:n}),e.jsx("div",{style:{width:"36%"},children:e.jsx(ce,{value:c+s,color:"linear-gradient(90deg,#68be8c "+c*100/(c+s||1)+"%,salmon 0)"})}),e.jsxs("span",{className:"ok",children:["+",c]}),e.jsxs("span",{className:"bad",children:["−",s]})]},n)})]})]})}M("g",Object.freeze(Object.defineProperty({__proto__:null,default:pe},Symbol.toStringTag,{value:"Module"})));function q({children:i,...d}){return e.jsx("div",{className:"r",...d,children:i})}function ue({v:i,color:d="#46aaff"}){return e.jsx("div",{style:{height:5,borderRadius:10,background:"#8883",overflow:"hidden"},children:e.jsx("div",{style:{background:d,width:i+"%",height:"100%",transition:"width .3s"}})})}function xe({onAction:i}){const[d,n]=z.useState([{name:"Q3 Report.pdf",size:154e4,pct:100},{name:"Product Demo.mp4",size:31e6,pct:0}]),[l,c]=z.useState(!1),s=t=>{const r=Array.from(t).map(o=>({name:o.name,size:o.size,pct:0}));n(o=>[...o,...r]),i?.(t)};return z.useEffect(()=>{if(!d.some(r=>r.pct<100&&r.size<=25e6))return;const t=setTimeout(()=>n(r=>r.map(o=>o.size>25e6?o:{...o,pct:Math.min(100,o.pct+8)})),160);return()=>clearTimeout(t)},[d]),e.jsxs("div",{className:"ex-dropzone",style:{width:"100%",maxWidth:450},children:[e.jsx("style",{children:`.ex-dropzone{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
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
`}),e.jsxs("div",{className:"box",children:[e.jsxs("label",{style:{display:"grid",placeItems:"center",gap:8,padding:28,border:"2px dashed #8885",borderRadius:12,background:l?"#3baaff22":"",cursor:"pointer"},onDragOver:t=>{t.preventDefault(),c(!0)},onDragLeave:()=>c(!1),onDrop:t=>{t.preventDefault(),c(!1),s(t.dataTransfer.files)},children:[e.jsx(H,{size:28}),e.jsx("b",{children:"Drop files here or browse"}),e.jsx("small",{children:"Up to 25 MB each · local preview"}),e.jsx("input",{style:{width:"100%"},type:"file",multiple:!0,onChange:t=>s(t.target.files)})]}),d.map((t,r)=>e.jsxs("div",{children:[e.jsx("hr",{}),e.jsxs(q,{children:[e.jsx(F,{size:17}),e.jsxs("div",{children:[t.name,e.jsx("br",{}),e.jsxs("small",{children:[(t.size/1e6).toFixed(2)," MB"]})]}),e.jsx("span",{className:"push",children:t.size>25e6?"Too large":t.pct===100?"✓":t.pct+"%"}),e.jsx("button",{onClick:()=>n(d.filter((o,a)=>r!==a)),children:"×"})]}),t.size<=25e6&&t.pct<100&&e.jsx(ue,{v:t.pct})]},r)),e.jsx("hr",{}),e.jsxs(q,{children:[d.filter(t=>t.pct===100).length," of ",d.length," ready",e.jsx("button",{className:"push",onClick:()=>n([]),children:"Clear"})]})]})]})}M("h",Object.freeze(Object.defineProperty({__proto__:null,default:xe},Symbol.toStringTag,{value:"Module"})))})}}));
