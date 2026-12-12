System.register(["./runtime.js"],(function(S,pe){"use strict";var m,e,M,C,T,_,$,R,A,K,P;return{setters:[g=>{m=g.r,e=g.j,M=g.G,C=g.af,T=g.ag,_=g.ah,$=g.ai,R=g.T,A=g.Z,K=g.y,P=g.X}],execute:(function(){const g=`.demo-source-map {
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
`;function B({paths:a}){return e.jsx("svg",{"aria-hidden":"true",viewBox:"0 0 100 100",preserveAspectRatio:"none",style:{position:"absolute",inset:0,width:"100%",height:"100%",zIndex:-1},children:a.map(([t,n,i,p,c="#388ad2",d=1],r)=>e.jsx("path",{d:`M${t} ${n} C${(t+i)/2} ${n},${(t+i)/2} ${p},${i} ${p}`,vectorEffect:"non-scaling-stroke",stroke:c,strokeWidth:d,fill:"none"},r))})}function D(){const[a,t]=m.useState(0),[n,i]=m.useState(["vendor_id · V-1128 → V-1182","plan · Starter → Growth"]),[p,c]=m.useState(0),d=["order_id","product","issue","wants_refund","email","order_total","photo_attached"],r=[["48213","Glass lamp","damaged","true","sam@ortega.example","189.00","Not in input"],["20418","Desk","late","false","alex@acme.example","240.00","Not in input"],["29105","Monitor","damaged","true","mia@acme.example","300.00","Not in input"]][p],s=["#50b8ff","#b686ff","#46cba8","#ff9830","#ea5a98","#aaa","#aaa"];return e.jsxs("div",{className:"demo-source-map",children:[e.jsx("style",{children:g}),e.jsxs("div",{className:"stack",children:[e.jsxs("div",{className:"row mobile-stack",style:{gap:"6%",isolation:"isolate",position:"relative"},children:[e.jsx(B,{paths:s.slice(0,5).map((u,o)=>[46,45+o*3,54,18+o*12,u,o===a?2:1])}),e.jsxs("div",{className:"grow node",children:[e.jsx("b",{children:"▣　Intercom"}),e.jsx("small",{children:"　Input"}),e.jsxs("div",{className:"tile",children:[e.jsxs("b",{children:["My order arrived ",r[2]]}),e.jsx("p",{children:"Sam Ortega · Order help · 2m ago"}),"Hey, my order"," ",r.slice(0,3).map((u,o)=>e.jsx("button",{style:{color:s[o]},"aria-pressed":a===o,onClick:()=>t(o),children:u},u)),"."," ",p===1?"When will it arrive?":"I’d like my money back please.",e.jsxs("p",{style:{color:s[4]},children:["Contact ",r[4]]})]})]}),e.jsxs("div",{className:"node grow stack",children:[e.jsx("b",{children:"⠿　Field extractor"}),e.jsx("small",{children:"Typed output · 5/7 from input"}),d.map((u,o)=>e.jsxs("button",{className:"row wrap","aria-pressed":a===o,onClick:()=>t(o),children:[e.jsx("span",{style:{color:s[o]},children:u}),e.jsx("span",{className:"end",children:r[o]})]},u))]})]}),e.jsxs("small",{style:{color:s[a]},children:[d[a],"　→　",r[a]]})]})]})}S("s",Object.freeze(Object.defineProperty({__proto__:null,default:D},Symbol.toStringTag,{value:"Module"})));function q({children:a,...t}){return e.jsx("div",{className:"r",...t,children:a})}function E({children:a,n:t=2}){return e.jsx("div",{className:"g",style:{"--cols":t},children:a})}function L({names:a,value:t,set:n}){return e.jsx("div",{className:"tabs",children:a.split("|").map((i,p)=>e.jsx("button",{"aria-pressed":p===t,onClick:()=>n(p),children:i},i))})}function U({children:a,color:t="#64baff"}){return e.jsx("span",{style:{fontSize:"0.86em",borderRadius:5,padding:"3px 6px",background:t+"20",color:t},children:a})}function V({values:a=[40,28,39,61,48,66,45,32,48,70],color:t="#31a9ff",h:n=55,bars:i=!1,fill:p=!0}){const c=m.useId().replaceAll(":",""),d=a.map((r,s)=>[s*300/(a.length-1),100-r].join(",")).join(" ");return e.jsxs("svg",{style:{display:"block",overflow:"visible"},width:"100%",height:n,viewBox:"0 0 300 100",preserveAspectRatio:"none",children:[e.jsx("defs",{children:e.jsxs("linearGradient",{id:c,x2:"0",y2:"1",children:[e.jsx("stop",{stopColor:t,stopOpacity:".22"}),e.jsx("stop",{offset:"1",stopColor:t,stopOpacity:"0"})]})}),i?a.map((r,s)=>e.jsx("rect",{x:s*300/a.length,y:100-r,width:175/a.length,height:r,rx:"2",fill:t},s)):e.jsxs(e.Fragment,{children:[p&&e.jsx("polygon",{points:"0,100 "+d+" 300,100",fill:"url(#"+c+")"}),e.jsx("polyline",{points:d,strokeWidth:"1.6",vectorEffect:"non-scaling-stroke",stroke:t,fill:"none"})]})]})}function Y({onAction:a}){const[t,n]=m.useState(0),[i,p]=m.useState(0),[c,d]=m.useState(1),r=[["$2.7k","257.7M","1.18s","0.35%"],["$10.8k","1.1B","1.04s","0.22%"],["$34.5k","3.5B","0.98s","0.18%"]][t],s=(o=0,b=t?24:8)=>Array.from({length:b},(l,x)=>Math.round(45+Math.sin((x+o)*1.34)*12+Math.cos(x*.4+o*5)*17+14*Math.sin(x*4.7+o)+x/4)),u=["Spend","Tokens","Avg. latency","Error rate"];return e.jsxs("div",{className:"ex-stat-card",style:{width:"100%",maxWidth:680},children:[e.jsx("style",{children:`.ex-stat-card{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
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
`}),e.jsxs(q,{children:[e.jsx("b",{children:"Usage"}),e.jsx("div",{className:"push",children:e.jsx(L,{names:"7D|30D",value:t,set:n})})]}),e.jsx("br",{}),e.jsx(E,{children:u.map((o,b)=>e.jsxs("div",{className:"box",children:[e.jsx("small",{children:o}),e.jsx("div",{className:"big",children:r[b]}),e.jsx(U,{color:b===3?"#ef8261":"#49bf8a",children:["↑ 16.5%","↑ 8.2%","↓ 6.1%","↑ 12.3%"][b]})," ",e.jsx("small",{children:"vs last week"}),e.jsx("br",{}),e.jsx("br",{}),e.jsx(V,{values:s(b),bars:b===1})]},o))})]})}S("a",Object.freeze(Object.defineProperty({__proto__:null,default:Y},Symbol.toStringTag,{value:"Module"})));function F({children:a,...t}){return e.jsx("div",{className:"r",...t,children:a})}function H({names:a,value:t,set:n}){return e.jsx("div",{className:"tabs",children:a.split("|").map((i,p)=>e.jsx("button",{"aria-pressed":p===t,onClick:()=>n(p),children:i},i))})}function J({onAction:a}){const[t,n]=m.useState(0),[i,p]=m.useState(["Northwind Studio","","Starter"]),c=["Workspace name","Teammate email","Subscription","Review details"];return e.jsxs("div",{className:"ex-stepper-form",style:{width:"100%",maxWidth:450},children:[e.jsx("style",{children:`.ex-stepper-form{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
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
`}),e.jsxs("form",{className:"box",onSubmit:d=>{d.preventDefault(),t===3&&a?.(i),n(t===4?0:t+1)},children:[e.jsx(F,{children:["Workspace","Team","Plan","Review"].map((d,r)=>e.jsxs("small",{style:{flex:1,borderTop:"3px solid "+(t>=r?"#48aaff":"#8884"),paddingTop:7},children:[r<t?"✓":r+1," ",d]},d))}),e.jsx("br",{}),e.jsx("h3",{children:c[t]||"Workspace ready"}),e.jsx("br",{}),t<2?e.jsx("input",{style:{width:"100%"},type:t?"email":"text","aria-label":c[t],required:!0,value:i[t],onChange:d=>p(i.map((r,s)=>t===s?d.target.value:r))},t):t===2?e.jsx(H,{names:"Starter|Growth|Scale",value:["Starter","Growth","Scale"].indexOf(i[2]),set:d=>p([i[0],i[1],["Starter","Growth","Scale"][d]])}):i.map((d,r)=>e.jsxs("p",{children:[c[r]," · ",d]},r)),t===0&&e.jsx("p",{children:e.jsxs("small",{children:["Workspace URL · /",i[0].toLowerCase().replaceAll(" ","-")]})}),e.jsx("br",{}),e.jsx("hr",{}),e.jsxs(F,{children:[t>0&&t<4&&e.jsx("button",{type:"button",onClick:()=>n(t-1),children:"Back"}),e.jsx("button",{type:"submit",className:"primary push",children:t===4?"Restart":t===3?"Create":"Continue"})]})]})]})}S("b",Object.freeze(Object.defineProperty({__proto__:null,default:J},Symbol.toStringTag,{value:"Module"})));function Q({children:a,...t}){return e.jsx("div",{className:"r",...t,children:a})}function X({onAction:a}){const t=["#519bff","#9765ef","#ed5095","#ed9b32","#18c6b0","#929195"],[n,i]=m.useState(-1),p=l=>{i(l===n?-1:l),a?.(l)},c=[["Customer|Web chat"],["Help docs|Vector index","Support agent|Tool access","Customers|Postgres"],["Claude|Model provider","Stripe|Payments","Slack|Support"]],d=[[0,0,1,1,0],[1,1,1,0,5],[1,1,1,2,5],[1,1,2,0,2],[1,1,2,1,0],[1,1,2,2,3]],[r,s]=m.useState(0),u=(l,x)=>[95+l*570/(c.length-1),204+(x-(c[l].length-1)/2)*Math.min(76,384/c[l].length)],o=(l,x)=>l*10+x,b=([l,x,f,h,j])=>n<0||[o(l,x),o(f,h)].includes(n);return e.jsxs("div",{className:"ex-threat-model",style:{width:"100%",maxWidth:810},children:[e.jsx("style",{children:`.ex-threat-model{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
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
.ex-threat-model .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-threat-model .line+.line{border-top:1px solid var(--line)}.ex-threat-model button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-threat-model .strip{overflow:auto}.ex-threat-model .dot{width:7px;height:7px;border-radius:2px;flex:none}`}),e.jsxs("div",{className:"box",children:[e.jsxs(Q,{children:[e.jsx(M,{size:14,color:"#389bf8"}),e.jsx("b",{children:"Threat model"}),e.jsx("small",{className:"push",children:"Trust boundaries"})]}),e.jsx("hr",{}),e.jsx("div",{className:"strip",children:e.jsxs("div",{style:{position:"relative",width:760,height:405,margin:"auto"},children:[e.jsx("svg",{width:760,height:405,children:d.map(([l,x,f,h,j,y],w)=>{const[k,v]=u(l,x),[z,N]=u(f,h);return e.jsx("path",{fill:"none",stroke:t[j],strokeWidth:y||2,opacity:b(d[w])?.45:.09,d:"M"+k+" "+v+" C"+(k+z)/2+" "+v+" "+(k+z)/2+" "+N+" "+z+" "+N},w)})}),c.map((l,x)=>l.map((f,h)=>{if(!f)return null;const[j,y]=u(x,h),[w,k,v]=f.split("|");return e.jsxs("button",{style:{position:"absolute",left:j,top:y,transform:"translate(-50%,-50%)",width:174,display:"block",textAlign:"left",padding:"8px 12px",color:"inherit",background:"var(--plate)",outline:n===o(x,h)?"2px solid var(--blue)":""},onClick:()=>p(o(x,h)),children:[e.jsx("b",{children:w}),k&&e.jsx("div",{children:e.jsxs("small",{children:[r?v:k," ",v&&!r?" · "+v:""]})})]},o(x,h))}))]})}),e.jsx("small",{children:n<0?"Select a node to inspect connections":c[Math.floor(n/10)][n%10].split("|")[0]+" · "+d.filter(b).length+" connections"})]})]})}S("t",Object.freeze(Object.defineProperty({__proto__:null,default:X},Symbol.toStringTag,{value:"Module"})));const Z={save:[C,"#58b8ff","Draft saved","Q3 Board Report · v4",null],delete:[$,"#ff7a85","File deleted","forecast-old.xlsx","Undo"],upload:[T,"#5ed39e","Report uploaded","Shared with Finance","View"],sync:[_,"#ffb454","Sync paused","Drive asked to re-connect","Retry"]},I=6e3;let ee=4;function te({onAction:a}){const[t,n]=m.useState([{id:1,kind:"sync",sticky:!0},{id:2,kind:"save",sticky:!0},{id:3,kind:"upload",sticky:!0}]),[i,p]=m.useState(!1),c=m.useRef(!1),d=o=>n(b=>b.filter(l=>l.id!==o)),r=o=>{n(b=>[...b,{id:ee++,kind:o,at:Date.now()}].slice(-4)),a?.(o)};m.useEffect(()=>{const o=setInterval(()=>{c.current||n(b=>b.filter(l=>l.sticky||Date.now()-l.at<I))},250);return()=>clearInterval(o)},[]);const s=o=>{c.current=o,p(o),o||n(b=>b.map(l=>({...l,at:Date.now()})))},u=t.slice().reverse();return e.jsxs("div",{className:"ex-toaster",children:[e.jsx("style",{children:re}),e.jsxs("div",{className:"tt-doc",children:[e.jsxs("header",{children:[e.jsx("b",{children:"Q3 Board Report"}),e.jsx("small",{children:"Edited just now"})]}),e.jsxs("div",{className:"tt-actions",children:[e.jsxs("button",{type:"button",onClick:()=>r("save"),children:[e.jsx(C,{size:15})," Save"]}),e.jsxs("button",{type:"button",onClick:()=>r("upload"),children:[e.jsx(T,{size:15})," Upload"]}),e.jsxs("button",{type:"button",onClick:()=>r("sync"),children:[e.jsx(_,{size:15})," Sync"]}),e.jsxs("button",{type:"button",className:"danger",onClick:()=>r("delete"),children:[e.jsx($,{size:15})," Delete"]})]})]}),e.jsx("ol",{className:"tt-stack","data-open":i||void 0,style:{"--count":u.length},onMouseEnter:()=>s(!0),onMouseLeave:()=>s(!1),onFocus:()=>s(!0),onBlur:()=>s(!1),"aria-live":"polite",children:u.map((o,b)=>{const[l,x,f,h,j]=Z[o.kind],y=o.kind==="sync"?R:o.kind==="upload"?A:l;return e.jsxs("li",{style:{"--i":b,"--tint":x},"aria-hidden":!i&&b>0,children:[e.jsx("span",{className:"tt-icon",children:o.kind==="save"?e.jsx(K,{size:16,className:"spin"}):e.jsx(y,{size:16})}),e.jsxs("span",{className:"tt-copy",children:[e.jsx("b",{children:f}),e.jsx("small",{children:h})]}),j&&e.jsx("button",{type:"button",className:"tt-act",onClick:()=>d(o.id),children:j}),e.jsx("button",{type:"button",className:"tt-x","aria-label":"Dismiss",onClick:()=>d(o.id),children:e.jsx(P,{size:13})}),!o.sticky&&e.jsx("i",{className:"tt-time",style:{animationPlayState:i?"paused":"running"}},o.at)]},o.id)})})]})}const re=`
.ex-toaster{--plate:light-dark(#fff,#1c1d21);--ink:light-dark(#18181b,#f1f2f4);--dim:light-dark(#6b6b73,#a3a6ad);--line:light-dark(#e4e4e8,#2f3138);width:min(100%,420px);display:grid;gap:16px;font:500 13px/1.45 Inter,system-ui,sans-serif;letter-spacing:-.01em;color:var(--ink);text-align:left}
.ex-toaster *{box-sizing:border-box;min-width:0}
.ex-toaster button{font:inherit;color:inherit;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:6px;border-radius:8px}
.tt-doc{background:var(--plate);border:1px solid var(--line);border-radius:14px;padding:14px}
.tt-doc header{display:flex;align-items:baseline;justify-content:space-between;margin-bottom:12px}
.tt-doc small,.tt-copy small{color:var(--dim);font-size:12px;font-weight:450}
.tt-actions{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}
.tt-actions button{border:1px solid var(--line);background:light-dark(#f6f6f8,#24262b);padding:8px 6px;transition:background .2s}
.tt-actions button:hover{background:light-dark(#ececf0,#2d3036)}
.tt-actions .danger{color:#ff7a85}
.tt-stack{list-style:none;margin:0;padding:24px 0 0;display:grid;align-content:end}
.tt-stack li{grid-area:1/1;align-self:end;position:relative;display:flex;align-items:center;gap:11px;padding:12px 12px 14px;border-radius:13px;background:var(--plate);border:1px solid var(--line);box-shadow:0 10px 30px -12px #0008;overflow:hidden;
 transform:translateY(calc(var(--i) * -12px)) scale(calc(1 - var(--i) * .05));z-index:calc(10 - var(--i));transition:transform .4s cubic-bezier(.2,.9,.3,1),opacity .3s;animation:tt-in .45s cubic-bezier(.2,.9,.3,1)}
.tt-stack[data-open] li{transform:translateY(calc(var(--i) * -100% - var(--i) * 8px))}
.tt-stack li>*{transition:opacity .25s}
.tt-stack:not([data-open]) li:not(:first-child)>*{opacity:0}
.tt-stack:not([data-open]) li:nth-child(n+4){opacity:0}
.tt-icon{display:grid;place-items:center;width:30px;height:30px;border-radius:9px;flex:none;color:var(--tint);background:color-mix(in srgb,var(--tint) 16%,transparent)}
.tt-copy{display:grid;flex:1}
.tt-act{border:1px solid var(--line);background:none;padding:5px 10px;font-size:12px}
.tt-act:hover{background:light-dark(#f1f1f4,#2a2c31)}
.tt-x{border:0;background:none;color:var(--dim);padding:4px}
.tt-x:hover{color:var(--ink)}
.tt-time{position:absolute;left:0;bottom:0;height:2px;width:100%;background:var(--tint);transform-origin:left;animation:tt-life ${I}ms linear forwards;opacity:.7}
.ex-toaster .spin{animation:tt-spin 1.4s linear 2;}
@keyframes tt-in{from{transform:translateY(24px) scale(.96);opacity:0}}
@keyframes tt-life{to{transform:scaleX(0)}}
@keyframes tt-spin{to{transform:rotate(360deg)}}
@container (max-width:380px){.tt-actions{grid-template-columns:repeat(2,1fr)}}
@media(prefers-reduced-motion:reduce){.ex-toaster *{animation:none!important;transition:none!important}}
`;S("c",Object.freeze(Object.defineProperty({__proto__:null,default:te},Symbol.toStringTag,{value:"Module"})));function O({children:a,...t}){return e.jsx("div",{className:"r",...t,children:a})}function W({children:a,color:t="#64baff"}){return e.jsx("span",{style:{fontSize:"0.86em",borderRadius:5,padding:"3px 6px",background:t+"20",color:t},children:a})}function ae({onAction:a}){const t=["#519bff","#9765ef","#ed5095","#ed9b32","#18c6b0","#929195"],[n,i]=m.useState(-1),p=s=>{i(s===n?-1:s),a?.(s)},[c,d]=m.useState(!1),r=[170,151,75,128,212,203,285,168,190,124,159,131,108,149,184,165,182,104,199,156,202,166,112,152,183,169,153,123];return e.jsxs("div",{className:"ex-token-budget",style:{width:"100%",maxWidth:490},children:[e.jsx("style",{children:`.ex-token-budget{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-token-budget *{box-sizing:border-box;min-width:0}
.ex-token-budget :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-token-budget :is(button,select,summary){cursor:pointer}
.ex-token-budget button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-token-budget button:hover,.ex-token-budget button[aria-pressed=true]{background:#8883}
.ex-token-budget button:disabled{opacity:.4;cursor:default}
.ex-token-budget .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-token-budget .primary:hover{opacity:.84}
.ex-token-budget .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-token-budget .r+.r{margin-top:9px}
.ex-token-budget .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-token-budget .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-token-budget .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-token-budget .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-token-budget .tabs button[aria-pressed=true],.ex-token-budget .tabs button:hover{color:inherit;background:#8883}
.ex-token-budget small,.ex-token-budget .quiet{color:var(--dim);font-weight:430}
.ex-token-budget small{font-size:11.5px}
.ex-token-budget .push{margin-left:auto}
.ex-token-budget .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-token-budget hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-token-budget progress{accent-color:var(--blue)}
.ex-token-budget :is(h2,h3,p){margin:0}
.ex-token-budget button svg{flex:none}
.ex-token-budget option{background:var(--plate)}
@container(max-width:620px){.ex-token-budget .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-token-budget .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-token-budget *{animation:none!important;transition:none!important}}
.ex-token-budget .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-token-budget .line+.line{border-top:1px solid var(--line)}.ex-token-budget button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-token-budget .strip{overflow:auto}.ex-token-budget .dot{width:7px;height:7px;border-radius:2px;flex:none}`}),e.jsxs("div",{className:"box",children:[e.jsxs(O,{children:[e.jsx(M,{size:14,color:"#389bf8"}),e.jsx("b",{children:"Research agent tokens"}),e.jsx("button",{className:"push",onClick:()=>d(!c),children:c?"Close":"Open →"})]}),e.jsx("hr",{}),e.jsxs(O,{children:[e.jsxs("b",{className:"big",children:[n<0?Math.round(r.reduce((s,u)=>s+u)/r.length):r[n],"K"]}),e.jsx("small",{children:n<0?"avg / run":"run "+(n+1)}),e.jsx("small",{className:"push",children:"Limit · 250K"}),e.jsx(W,{color:t[2],children:"1 over budget"})]}),e.jsxs("div",{style:{display:"flex",alignItems:"end",height:120,position:"relative"},children:[e.jsx("div",{style:{position:"absolute",top:20,width:"100%",borderTop:"1px dashed #e34391"}}),r.map((s,u)=>e.jsx("button",{title:s+"k",onClick:()=>p(u),style:{padding:0,margin:"0 0.8%",flex:1,height:s*.4,background:s>250?t[2]:[t[4],t[0],t[1],t[3]][u%4]}},u))]}),e.jsx("hr",{}),e.jsx(O,{children:["Opus 5.5","GPT-5","Gemini Pro","Haiku"].map((s,u)=>e.jsx(W,{color:[t[4],t[0],t[1],t[3]][u],children:s},s))}),c&&e.jsx("p",{children:"Peak · 285K tokens on run 7 · 35K above limit"})]})]})}S("d",Object.freeze(Object.defineProperty({__proto__:null,default:ae},Symbol.toStringTag,{value:"Module"})));function oe({children:a,...t}){return e.jsx("div",{className:"r",...t,children:a})}function ne({names:a,value:t,set:n}){return e.jsx("div",{className:"tabs",children:a.split("|").map((i,p)=>e.jsx("button",{"aria-pressed":p===t,onClick:()=>n(p),children:i},i))})}function ie({onAction:a}){const t=["#519bff","#9765ef","#ed5095","#ed9b32","#18c6b0","#929195"],[n,i]=m.useState(-1),p=l=>{i(l===n?-1:l),a?.(l)},c=[["System prompt|14K|$0.07","You|8K|$0.03","Agent turns|12K|$0.05","Tool results|154K|$0.73","Files|91K|$0.38","Memory|22K|$0.12"],["Claude Sonnet|181K|$1.08","GPT-5|52K|$0.26","Gemini Flash|68K|$0.04"],["Answer delivered|244K|$1.17","Retried|55K|$0.20","Cancelled|2K|$0.01"]],d=[[0,0,1,0,1,2],[0,0,1,1,1,.56],[0,0,1,2,1,.76],[0,1,1,0,2,2],[0,1,1,1,2,.56],[0,1,1,2,2,.76],[0,2,1,0,0,3],[0,2,1,1,0,.8400000000000001],[0,2,1,2,0,1.1400000000000001],[0,3,1,0,4,26],[0,3,1,1,4,7.280000000000001],[0,3,1,2,4,9.88],[0,4,1,0,3,16],[0,4,1,1,3,4.48],[0,4,1,2,3,6.08],[0,5,1,0,0,4],[0,5,1,1,0,1.12],[0,5,1,2,0,1.52],[1,0,2,0,4,25],[1,0,2,1,3,7],[1,1,2,0,4,7],[1,1,2,1,3,3],[1,2,2,0,4,10],[1,2,2,2,2,1]],[r,s]=m.useState(0),u=(l,x)=>[95+l*570/(c.length-1),204+(x-(c[l].length-1)/2)*Math.min(76,384/c[l].length)],o=(l,x)=>l*10+x,b=([l,x,f,h,j])=>n<0||[o(l,x),o(f,h)].includes(n);return e.jsxs("div",{className:"ex-token-flow",style:{width:"100%",maxWidth:810},children:[e.jsx("style",{children:`.ex-token-flow{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-token-flow *{box-sizing:border-box;min-width:0}
.ex-token-flow :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-token-flow :is(button,select,summary){cursor:pointer}
.ex-token-flow button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-token-flow button:hover,.ex-token-flow button[aria-pressed=true]{background:#8883}
.ex-token-flow button:disabled{opacity:.4;cursor:default}
.ex-token-flow .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-token-flow .primary:hover{opacity:.84}
.ex-token-flow .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-token-flow .r+.r{margin-top:9px}
.ex-token-flow .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-token-flow .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-token-flow .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-token-flow .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-token-flow .tabs button[aria-pressed=true],.ex-token-flow .tabs button:hover{color:inherit;background:#8883}
.ex-token-flow small,.ex-token-flow .quiet{color:var(--dim);font-weight:430}
.ex-token-flow small{font-size:11.5px}
.ex-token-flow .push{margin-left:auto}
.ex-token-flow .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-token-flow hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-token-flow progress{accent-color:var(--blue)}
.ex-token-flow :is(h2,h3,p){margin:0}
.ex-token-flow button svg{flex:none}
.ex-token-flow option{background:var(--plate)}
@container(max-width:620px){.ex-token-flow .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-token-flow .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-token-flow *{animation:none!important;transition:none!important}}
.ex-token-flow .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-token-flow .line+.line{border-top:1px solid var(--line)}.ex-token-flow button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-token-flow .strip{overflow:auto}.ex-token-flow .dot{width:7px;height:7px;border-radius:2px;flex:none}`}),e.jsxs("div",{className:"box",children:[e.jsxs(oe,{children:[e.jsx(M,{size:14,color:"#389bf8"}),e.jsx("b",{children:"Answer a refund question"}),e.jsx("span",{className:"push"}),e.jsx(ne,{names:"Tokens|$",value:r,set:s})]}),e.jsx("hr",{}),e.jsxs("p",{children:[e.jsx("b",{className:"big",children:r?"$1.38":"301K"})," ",e.jsxs("small",{children:[r?"cost":"tokens"," · last run 301K"]})]}),e.jsx("div",{className:"strip",children:e.jsxs("div",{style:{position:"relative",width:760,height:405,margin:"auto"},children:[e.jsx("svg",{width:760,height:405,children:d.map(([l,x,f,h,j,y],w)=>{const[k,v]=u(l,x),[z,N]=u(f,h);return e.jsx("path",{fill:"none",stroke:t[j],strokeWidth:y||2,opacity:b(d[w])?.45:.09,d:"M"+k+" "+v+" C"+(k+z)/2+" "+v+" "+(k+z)/2+" "+N+" "+z+" "+N},w)})}),c.map((l,x)=>l.map((f,h)=>{if(!f)return null;const[j,y]=u(x,h),[w,k,v]=f.split("|");return e.jsxs("button",{style:{position:"absolute",left:j,top:y,transform:"translate(-50%,-50%)",width:174,display:"block",textAlign:"left",padding:"8px 12px",color:"inherit",background:"var(--plate)",outline:n===o(x,h)?"2px solid var(--blue)":""},onClick:()=>p(o(x,h)),children:[e.jsx("b",{children:w}),k&&e.jsx("div",{children:e.jsxs("small",{children:[r?v:k," ",v&&!r?" · "+v:""]})})]},o(x,h))}))]})}),e.jsx("small",{children:n<0?"Select a node to inspect connections":c[Math.floor(n/10)][n%10].split("|")[0]+" · "+d.filter(b).length+" connections"})]})]})}S("e",Object.freeze(Object.defineProperty({__proto__:null,default:ie},Symbol.toStringTag,{value:"Module"})));function G({children:a,...t}){return e.jsx("div",{className:"r",...t,children:a})}function se({children:a,n:t=2}){return e.jsx("div",{className:"g",style:{"--cols":t},children:a})}function le({names:a,value:t,set:n}){return e.jsx("div",{className:"tabs",children:a.split("|").map((i,p)=>e.jsx("button",{"aria-pressed":p===t,onClick:()=>n(p),children:i},i))})}function de({onAction:a}){const[t,n]=m.useState(0),[i,p]=m.useState(16),c=[1,1,1.2,1.3,1.5,1.7,2,2.2,2.5,2.9,3.2,3.7,4,4.8,5.7,6.4,7.4,8,8.4,8.8,9.1,9.4,9.7,9.8],d=(r,s)=>c.slice(r,s).map((u,o)=>(o+r)*20+","+(190-u*15)).join(" ");return e.jsxs("div",{className:"ex-token-forecast",style:{width:"100%",maxWidth:610},children:[e.jsx("style",{children:`.ex-token-forecast{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-token-forecast *{box-sizing:border-box;min-width:0}
.ex-token-forecast :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-token-forecast :is(button,select,summary){cursor:pointer}
.ex-token-forecast button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-token-forecast button:hover,.ex-token-forecast button[aria-pressed=true]{background:#8883}
.ex-token-forecast button:disabled{opacity:.4;cursor:default}
.ex-token-forecast .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-token-forecast .primary:hover{opacity:.84}
.ex-token-forecast .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-token-forecast .r+.r{margin-top:9px}
.ex-token-forecast .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-token-forecast .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-token-forecast .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-token-forecast .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-token-forecast .tabs button[aria-pressed=true],.ex-token-forecast .tabs button:hover{color:inherit;background:#8883}
.ex-token-forecast small,.ex-token-forecast .quiet{color:var(--dim);font-weight:430}
.ex-token-forecast small{font-size:11.5px}
.ex-token-forecast .push{margin-left:auto}
.ex-token-forecast .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-token-forecast hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-token-forecast progress{accent-color:var(--blue)}
.ex-token-forecast :is(h2,h3,p){margin:0}
.ex-token-forecast button svg{flex:none}
.ex-token-forecast option{background:var(--plate)}
@container(max-width:620px){.ex-token-forecast .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-token-forecast .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-token-forecast *{animation:none!important;transition:none!important}}
`}),e.jsxs("div",{className:"box",children:[e.jsxs(G,{children:[e.jsx("b",{children:"Agent Token Forecast 2026"}),e.jsx("div",{className:"push",children:e.jsx(le,{names:"6 months|12 months",value:t,set:n})})]}),e.jsxs("svg",{viewBox:"0 0 460 210",style:{width:"100%"},onPointerMove:r=>{const s=r.currentTarget.getBoundingClientRect();p(Math.max(0,Math.min(23,Math.round((r.clientX-s.left)/s.width*23))))},children:[[10,55,100,145,190].map(r=>e.jsx("path",{d:"M0 "+r+"h460",stroke:"#8883"},r)),e.jsx("polygon",{points:"320,79 460,9 460,72",fill:"#b189ff24"}),e.jsx("polyline",{points:d(0,13),fill:"none",stroke:"#9794c8"}),e.jsx("polyline",{points:d(12,17),fill:"none",stroke:"#ff5599",strokeWidth:"2"}),e.jsx("polyline",{points:d(16,24),strokeDasharray:"4 4",fill:"none",stroke:"#b589ff"}),e.jsx("path",{d:"M"+i*20+" 5v185",stroke:"#8887"}),e.jsx("circle",{cx:i*20,cy:190-c[i]*15,r:"4",fill:"#ff739a"})]}),e.jsx(G,{style:{justifyContent:"space-between"},children:(t?"Jan Mar May Jul Sep Nov":"Jul Aug Sep Oct Nov Dec").split(" ").map(r=>e.jsx("small",{children:r},r))}),e.jsx("hr",{}),e.jsx(se,{n:3,children:["Selected period","Year-end forecast","Since rollout"].map((r,s)=>e.jsxs("div",{className:"box",children:[e.jsx("small",{children:r}),e.jsx("h2",{children:[c[i]+"M","9.8M","+80%"][s]})]},r))})]})]})}S("f",Object.freeze(Object.defineProperty({__proto__:null,default:de},Symbol.toStringTag,{value:"Module"})))})}}));
