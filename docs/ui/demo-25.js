System.register(["./runtime.js"],(function(k,ce){"use strict";var b,e,C,T,_,M,L,F,K,W,v;return{setters:[m=>{b=m.r,e=m.j,C=m.ao,T=m.ap,_=m.aq,M=m.ar,L=m.T,F=m.a6,K=m.J,W=m.X,v=m.e}],execute:(function(){const m={save:[C,"#58b8ff","Draft saved","Q3 Board Report · v4",null],delete:[M,"#ff7a85","File deleted","forecast-old.xlsx","Undo"],upload:[T,"#5ed39e","Report uploaded","Shared with Finance","View"],sync:[_,"#ffb454","Sync paused","Drive asked to re-connect","Retry"]},I=6e3;let B=4;function G({onAction:o}){const[a,t]=b.useState([{id:1,kind:"sync",sticky:!0},{id:2,kind:"save",sticky:!0},{id:3,kind:"upload",sticky:!0}]),[c,p]=b.useState(!1),x=b.useRef(!1),u=d=>t(r=>r.filter(i=>i.id!==d)),n=d=>{t(r=>[...r,{id:B++,kind:d,at:Date.now()}].slice(-4)),o?.(d)};b.useEffect(()=>{const d=setInterval(()=>{x.current||t(r=>r.filter(i=>i.sticky||Date.now()-i.at<I))},250);return()=>clearInterval(d)},[]);const s=d=>{x.current=d,p(d),d||t(r=>r.map(i=>({...i,at:Date.now()})))},l=a.slice().reverse();return e.jsxs("div",{className:"ex-toaster",children:[e.jsx("style",{children:E}),e.jsxs("div",{className:"tt-doc",children:[e.jsxs("header",{children:[e.jsx("b",{children:"Q3 Board Report"}),e.jsx("small",{children:"Edited just now"})]}),e.jsxs("div",{className:"tt-actions",children:[e.jsxs("button",{type:"button",onClick:()=>n("save"),children:[e.jsx(C,{size:15})," Save"]}),e.jsxs("button",{type:"button",onClick:()=>n("upload"),children:[e.jsx(T,{size:15})," Upload"]}),e.jsxs("button",{type:"button",onClick:()=>n("sync"),children:[e.jsx(_,{size:15})," Sync"]}),e.jsxs("button",{type:"button",className:"danger",onClick:()=>n("delete"),children:[e.jsx(M,{size:15})," Delete"]})]})]}),e.jsx("ol",{className:"tt-stack","data-open":c||void 0,style:{"--count":l.length},onMouseEnter:()=>s(!0),onMouseLeave:()=>s(!1),onFocus:()=>s(!0),onBlur:()=>s(!1),"aria-live":"polite",children:l.map((d,r)=>{const[i,g,h,f,w]=m[d.kind],N=d.kind==="sync"?L:d.kind==="upload"?F:i;return e.jsxs("li",{style:{"--i":r,"--tint":g},"aria-hidden":!c&&r>0,children:[e.jsx("span",{className:"tt-icon",children:d.kind==="save"?e.jsx(K,{size:16,className:"spin"}):e.jsx(N,{size:16})}),e.jsxs("span",{className:"tt-copy",children:[e.jsx("b",{children:h}),e.jsx("small",{children:f})]}),w&&e.jsx("button",{type:"button",className:"tt-act",onClick:()=>u(d.id),children:w}),e.jsx("button",{type:"button",className:"tt-x","aria-label":"Dismiss",onClick:()=>u(d.id),children:e.jsx(W,{size:13})}),!d.sticky&&e.jsx("i",{className:"tt-time",style:{animationPlayState:c?"paused":"running"}},d.at)]},d.id)})})]})}const E=`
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
`;k("t",Object.freeze(Object.defineProperty({__proto__:null,default:G},Symbol.toStringTag,{value:"Module"})));function $({children:o,...a}){return e.jsx("div",{className:"r",...a,children:o})}function P({children:o,color:a="#64baff"}){return e.jsx("span",{style:{fontSize:"0.86em",borderRadius:5,padding:"3px 6px",background:a+"20",color:a},children:o})}function Y({onAction:o}){const a=["#519bff","#9765ef","#ed5095","#ed9b32","#18c6b0","#929195"],[t,c]=b.useState(-1),p=s=>{c(s===t?-1:s),o?.(s)},[x,u]=b.useState(!1),n=[170,151,75,128,212,203,285,168,190,124,159,131,108,149,184,165,182,104,199,156,202,166,112,152,183,169,153,123];return e.jsxs("div",{className:"ex-token-budget",style:{width:"100%",maxWidth:490},children:[e.jsx("style",{children:`.ex-token-budget{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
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
.ex-token-budget .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-token-budget .line+.line{border-top:1px solid var(--line)}.ex-token-budget button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-token-budget .strip{overflow:auto}.ex-token-budget .dot{width:7px;height:7px;border-radius:2px;flex:none}`}),e.jsxs("div",{className:"box",children:[e.jsxs($,{children:[e.jsx(v,{size:14,color:"#389bf8"}),e.jsx("b",{children:"Research agent tokens"}),e.jsx("button",{className:"push",onClick:()=>u(!x),children:x?"Close":"Open →"})]}),e.jsx("hr",{}),e.jsxs($,{children:[e.jsxs("b",{className:"big",children:[t<0?Math.round(n.reduce((s,l)=>s+l)/n.length):n[t],"K"]}),e.jsx("small",{children:t<0?"avg / run":"run "+(t+1)}),e.jsx("small",{className:"push",children:"Limit · 250K"}),e.jsx(P,{color:a[2],children:"1 over budget"})]}),e.jsxs("div",{style:{display:"flex",alignItems:"end",height:120,position:"relative"},children:[e.jsx("div",{style:{position:"absolute",top:20,width:"100%",borderTop:"1px dashed #e34391"}}),n.map((s,l)=>e.jsx("button",{title:s+"k",onClick:()=>p(l),style:{padding:0,margin:"0 0.8%",flex:1,height:s*.4,background:s>250?a[2]:[a[4],a[0],a[1],a[3]][l%4]}},l))]}),e.jsx("hr",{}),e.jsx($,{children:["Opus 5.5","GPT-5","Gemini Pro","Haiku"].map((s,l)=>e.jsx(P,{color:[a[4],a[0],a[1],a[3]][l],children:s},s))}),x&&e.jsx("p",{children:"Peak · 285K tokens on run 7 · 35K above limit"})]})]})}k("a",Object.freeze(Object.defineProperty({__proto__:null,default:Y},Symbol.toStringTag,{value:"Module"})));function H({children:o,...a}){return e.jsx("div",{className:"r",...a,children:o})}function J({names:o,value:a,set:t}){return e.jsx("div",{className:"tabs",children:o.split("|").map((c,p)=>e.jsx("button",{"aria-pressed":p===a,onClick:()=>t(p),children:c},c))})}function Q({onAction:o}){const a=["#519bff","#9765ef","#ed5095","#ed9b32","#18c6b0","#929195"],[t,c]=b.useState(-1),p=i=>{c(i===t?-1:i),o?.(i)},x=[["System prompt|14K|$0.07","You|8K|$0.03","Agent turns|12K|$0.05","Tool results|154K|$0.73","Files|91K|$0.38","Memory|22K|$0.12"],["Claude Sonnet|181K|$1.08","GPT-5|52K|$0.26","Gemini Flash|68K|$0.04"],["Answer delivered|244K|$1.17","Retried|55K|$0.20","Cancelled|2K|$0.01"]],u=[[0,0,1,0,1,2],[0,0,1,1,1,.56],[0,0,1,2,1,.76],[0,1,1,0,2,2],[0,1,1,1,2,.56],[0,1,1,2,2,.76],[0,2,1,0,0,3],[0,2,1,1,0,.8400000000000001],[0,2,1,2,0,1.1400000000000001],[0,3,1,0,4,26],[0,3,1,1,4,7.280000000000001],[0,3,1,2,4,9.88],[0,4,1,0,3,16],[0,4,1,1,3,4.48],[0,4,1,2,3,6.08],[0,5,1,0,0,4],[0,5,1,1,0,1.12],[0,5,1,2,0,1.52],[1,0,2,0,4,25],[1,0,2,1,3,7],[1,1,2,0,4,7],[1,1,2,1,3,3],[1,2,2,0,4,10],[1,2,2,2,2,1]],[n,s]=b.useState(0),l=(i,g)=>[95+i*570/(x.length-1),204+(g-(x[i].length-1)/2)*Math.min(76,384/x[i].length)],d=(i,g)=>i*10+g,r=([i,g,h,f,w])=>t<0||[d(i,g),d(h,f)].includes(t);return e.jsxs("div",{className:"ex-token-flow",style:{width:"100%",maxWidth:810},children:[e.jsx("style",{children:`.ex-token-flow{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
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
.ex-token-flow .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-token-flow .line+.line{border-top:1px solid var(--line)}.ex-token-flow button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-token-flow .strip{overflow:auto}.ex-token-flow .dot{width:7px;height:7px;border-radius:2px;flex:none}`}),e.jsxs("div",{className:"box",children:[e.jsxs(H,{children:[e.jsx(v,{size:14,color:"#389bf8"}),e.jsx("b",{children:"Answer a refund question"}),e.jsx("span",{className:"push"}),e.jsx(J,{names:"Tokens|$",value:n,set:s})]}),e.jsx("hr",{}),e.jsxs("p",{children:[e.jsx("b",{className:"big",children:n?"$1.38":"301K"})," ",e.jsxs("small",{children:[n?"cost":"tokens"," · last run 301K"]})]}),e.jsx("div",{className:"strip",children:e.jsxs("div",{style:{position:"relative",width:760,height:405,margin:"auto"},children:[e.jsx("svg",{width:760,height:405,children:u.map(([i,g,h,f,w,N],S)=>{const[y,j]=l(i,g),[O,q]=l(h,f);return e.jsx("path",{fill:"none",stroke:a[w],strokeWidth:N||2,opacity:r(u[S])?.45:.09,d:"M"+y+" "+j+" C"+(y+O)/2+" "+j+" "+(y+O)/2+" "+q+" "+O+" "+q},S)})}),x.map((i,g)=>i.map((h,f)=>{if(!h)return null;const[w,N]=l(g,f),[S,y,j]=h.split("|");return e.jsxs("button",{style:{position:"absolute",left:w,top:N,transform:"translate(-50%,-50%)",width:174,display:"block",textAlign:"left",padding:"8px 12px",color:"inherit",background:"var(--plate)",outline:t===d(g,f)?"2px solid var(--blue)":""},onClick:()=>p(d(g,f)),children:[e.jsx("b",{children:S}),y&&e.jsx("div",{children:e.jsxs("small",{children:[n?j:y," ",j&&!n?" · "+j:""]})})]},d(g,f))}))]})}),e.jsx("small",{children:t<0?"Select a node to inspect connections":x[Math.floor(t/10)][t%10].split("|")[0]+" · "+u.filter(r).length+" connections"})]})]})}k("b",Object.freeze(Object.defineProperty({__proto__:null,default:Q},Symbol.toStringTag,{value:"Module"})));function D({children:o,...a}){return e.jsx("div",{className:"r",...a,children:o})}function V({children:o,n:a=2}){return e.jsx("div",{className:"g",style:{"--cols":a},children:o})}function U({names:o,value:a,set:t}){return e.jsx("div",{className:"tabs",children:o.split("|").map((c,p)=>e.jsx("button",{"aria-pressed":p===a,onClick:()=>t(p),children:c},c))})}function X({onAction:o}){const[a,t]=b.useState(0),[c,p]=b.useState(16),x=[1,1,1.2,1.3,1.5,1.7,2,2.2,2.5,2.9,3.2,3.7,4,4.8,5.7,6.4,7.4,8,8.4,8.8,9.1,9.4,9.7,9.8],u=(n,s)=>x.slice(n,s).map((l,d)=>(d+n)*20+","+(190-l*15)).join(" ");return e.jsxs("div",{className:"ex-token-forecast",style:{width:"100%",maxWidth:610},children:[e.jsx("style",{children:`.ex-token-forecast{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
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
`}),e.jsxs("div",{className:"box",children:[e.jsxs(D,{children:[e.jsx("b",{children:"Agent Token Forecast 2026"}),e.jsx("div",{className:"push",children:e.jsx(U,{names:"6 months|12 months",value:a,set:t})})]}),e.jsxs("svg",{viewBox:"0 0 460 210",style:{width:"100%"},onPointerMove:n=>{const s=n.currentTarget.getBoundingClientRect();p(Math.max(0,Math.min(23,Math.round((n.clientX-s.left)/s.width*23))))},children:[[10,55,100,145,190].map(n=>e.jsx("path",{d:"M0 "+n+"h460",stroke:"#8883"},n)),e.jsx("polygon",{points:"320,79 460,9 460,72",fill:"#b189ff24"}),e.jsx("polyline",{points:u(0,13),fill:"none",stroke:"#9794c8"}),e.jsx("polyline",{points:u(12,17),fill:"none",stroke:"#ff5599",strokeWidth:"2"}),e.jsx("polyline",{points:u(16,24),strokeDasharray:"4 4",fill:"none",stroke:"#b589ff"}),e.jsx("path",{d:"M"+c*20+" 5v185",stroke:"#8887"}),e.jsx("circle",{cx:c*20,cy:190-x[c]*15,r:"4",fill:"#ff739a"})]}),e.jsx(D,{style:{justifyContent:"space-between"},children:(a?"Jan Mar May Jul Sep Nov":"Jul Aug Sep Oct Nov Dec").split(" ").map(n=>e.jsx("small",{children:n},n))}),e.jsx("hr",{}),e.jsx(V,{n:3,children:["Selected period","Year-end forecast","Since rollout"].map((n,s)=>e.jsxs("div",{className:"box",children:[e.jsx("small",{children:n}),e.jsx("h2",{children:[x[c]+"M","9.8M","+80%"][s]})]},n))})]})]})}k("c",Object.freeze(Object.defineProperty({__proto__:null,default:X},Symbol.toStringTag,{value:"Module"})));const Z=`.demo-tool-access-map {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 635px;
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
  @container (max-width:405px) {
    & .node {
      font-size: 10px;
      padding: 5px !important;
      overflow-wrap: anywhere;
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
`;function ee({labels:o,value:a,onChange:t}){return e.jsx("div",{className:"tabs",children:o.map((c,p)=>e.jsx("button",{"aria-pressed":p===a,onClick:()=>t(p),children:c},c))})}function te({paths:o}){return e.jsx("svg",{"aria-hidden":"true",viewBox:"0 0 100 100",preserveAspectRatio:"none",style:{position:"absolute",inset:0,width:"100%",height:"100%",zIndex:-1},children:o.map(([a,t,c,p,x="#388ad2",u=1],n)=>e.jsx("path",{d:`M${a} ${t} C${(a+c)/2} ${t},${(a+c)/2} ${p},${c} ${p}`,vectorEffect:"non-scaling-stroke",stroke:x,strokeWidth:u,fill:"none"},n))})}function ae(){const[o,a]=b.useState(1),[t,c]=b.useState(""),[p,x]=b.useState(0),u=["GitHub|Last call 7.8s","Terminal|Last call 10s","Stripe|Last call 5.2s","Figma|Last call 1.2s","Database|Last call 280ms"],n=["Web search|Not used yet","Notion|No access","Slack|No access","HubSpot|No access"],s=["Researcher","Coder","Writer","Analyst"];function l(d){return e.jsx("div",{className:"stack",children:d.map(r=>e.jsxs("button",{className:"node",style:{padding:9},"aria-pressed":t===r,onClick:()=>c(r),children:[e.jsxs("b",{children:["◈　",r.split("|")[0]]}),e.jsx("br",{}),e.jsx("small",{children:r.split("|")[1]})]},r))})}return e.jsxs("div",{className:"demo-tool-access-map",children:[e.jsx("style",{children:Z}),e.jsxs("div",{className:"stack",children:[e.jsxs("div",{className:"row",children:[e.jsx("b",{children:"Tool access"}),e.jsxs("small",{className:"end",children:["6/9 tools · ",10+p," calls"]})]}),e.jsx(ee,{labels:s,value:o,onChange:a}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",alignItems:"center",gap:"7%",position:"relative",isolation:"isolate"},children:[e.jsx(te,{paths:[...u.map((d,r)=>[25,10+20*r,45,50]),...n.map((d,r)=>[54,50,76,(r+.5)*100/n.length,r>0&&n.length===4?"#444":"#388ad2"])]}),l(u),e.jsxs("div",{className:"node",children:[e.jsxs("b",{children:["⠿　",s[o]]}),e.jsx("p",{children:e.jsx("small",{children:["Research pricing","Build the pricing page and wire up checkout","Draft copy","Check margins"][o]})})]}),l(n)]}),t&&e.jsxs("div",{className:"tile row wrap",children:[t.replace("|"," · "),u.includes(t)&&e.jsxs("button",{onClick:()=>x(p+1),children:["Replay · ",p]}),e.jsx("button",{className:"end",onClick:()=>c(""),children:"Close"})]})]})]})}k("d",Object.freeze(Object.defineProperty({__proto__:null,default:ae},Symbol.toStringTag,{value:"Module"})));function re({children:o,...a}){return e.jsx("div",{className:"r",...a,children:o})}function oe({children:o,n:a=2}){return e.jsx("div",{className:"g",style:{"--cols":a},children:o})}function ne({onAction:o}){const a=["#519bff","#9765ef","#ed5095","#ed9b32","#18c6b0","#929195"],[t,c]=b.useState(-1),p=s=>{c(s===t?-1:s),o?.(s)},[x,u]=b.useState(!1),n=[170,151,75,128,212,203,285,168,190,124,159,131,108,149,184,165,182,104,199,156,202,166,112,152,183,169,153,123];return e.jsxs("div",{className:"ex-tool-activity",style:{width:"100%",maxWidth:490},children:[e.jsx("style",{children:`.ex-tool-activity{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-tool-activity *{box-sizing:border-box;min-width:0}
.ex-tool-activity :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-tool-activity :is(button,select,summary){cursor:pointer}
.ex-tool-activity button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-tool-activity button:hover,.ex-tool-activity button[aria-pressed=true]{background:#8883}
.ex-tool-activity button:disabled{opacity:.4;cursor:default}
.ex-tool-activity .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-tool-activity .primary:hover{opacity:.84}
.ex-tool-activity .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-tool-activity .r+.r{margin-top:9px}
.ex-tool-activity .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-tool-activity .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-tool-activity .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-tool-activity .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-tool-activity .tabs button[aria-pressed=true],.ex-tool-activity .tabs button:hover{color:inherit;background:#8883}
.ex-tool-activity small,.ex-tool-activity .quiet{color:var(--dim);font-weight:430}
.ex-tool-activity small{font-size:11.5px}
.ex-tool-activity .push{margin-left:auto}
.ex-tool-activity .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-tool-activity hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-tool-activity progress{accent-color:var(--blue)}
.ex-tool-activity :is(h2,h3,p){margin:0}
.ex-tool-activity button svg{flex:none}
.ex-tool-activity option{background:var(--plate)}
@container(max-width:620px){.ex-tool-activity .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-tool-activity .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-tool-activity *{animation:none!important;transition:none!important}}
.ex-tool-activity .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-tool-activity .line+.line{border-top:1px solid var(--line)}.ex-tool-activity button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-tool-activity .strip{overflow:auto}.ex-tool-activity .dot{width:7px;height:7px;border-radius:2px;flex:none}`}),e.jsxs("div",{className:"box",children:[e.jsxs(re,{children:[e.jsx(v,{size:14,color:"#389bf8"}),e.jsx("b",{children:"Research agent activity"}),e.jsx("button",{className:"push",onClick:()=>u(!x),children:x?"Close":"Open →"})]}),e.jsx("hr",{}),e.jsxs(oe,{children:[e.jsxs("div",{children:[e.jsx("small",{children:t<0?"TODAY · 132":"DAY "+(t%14+1)}),e.jsxs("p",{children:[e.jsx("b",{className:"big",children:t<0?"1,902":n[t%28]})," calls"]}),e.jsx("small",{children:"14 days · 5 tools"})]}),e.jsx("div",{style:{display:"grid",gap:6,gridTemplateColumns:"repeat(14,1fr)"},children:Array.from({length:70},(s,l)=>e.jsx("button",{"aria-label":"Inspect tool "+(Math.floor(l/14)+1)+" day "+(l%14+1),style:{background:[0,2,1,4,3].map(d=>a[d])[Math.floor(l/14)],opacity:t===l?1:n[l%28]<105+Math.floor(l/14)*20?.16:.85,padding:0,height:9,borderRadius:4},onClick:()=>p(l)},l))})]}),x&&["Search","Read","Fetch","Write","Shell"].map((s,l)=>e.jsxs("div",{className:"line",children:[s,e.jsx("span",{className:"push",children:[620,475,355,302,150][l]})]},s))]})]})}k("e",Object.freeze(Object.defineProperty({__proto__:null,default:ne},Symbol.toStringTag,{value:"Module"})));function R({children:o,...a}){return e.jsx("div",{className:"r",...a,children:o})}function ie({names:o,value:a,set:t}){return e.jsx("div",{className:"tabs",children:o.split("|").map((c,p)=>e.jsx("button",{"aria-pressed":p===a,onClick:()=>t(p),children:c},c))})}function se({children:o,color:a="#64baff"}){return e.jsx("span",{style:{fontSize:"0.86em",borderRadius:5,padding:"3px 6px",background:a+"20",color:a},children:o})}function le({onAction:o}){const a=["#519bff","#9765ef","#ed5095","#ed9b32","#18c6b0","#929195"],[t,c]=b.useState(-1),p=r=>{c(r===t?-1:r),o?.(r)},[x,u]=b.useState(0),[n,s]=b.useState(""),l=["shell.run · pnpm test","browser.open · staging","gpt-5 mini · audit","github.create_pull_request","claude-sonnet · draft","notion.fetch_page","github.search_code","claude-opus · review","gemini-pro · check","browser.open · app"],d=["You","Lead","Researcher","Coder","GitHub","Vercel"];return e.jsxs("div",{className:"ex-tool-calls-network",style:{width:"100%",maxWidth:820},children:[e.jsx("style",{children:`.ex-tool-calls-network{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-tool-calls-network *{box-sizing:border-box;min-width:0}
.ex-tool-calls-network :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-tool-calls-network :is(button,select,summary){cursor:pointer}
.ex-tool-calls-network button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-tool-calls-network button:hover,.ex-tool-calls-network button[aria-pressed=true]{background:#8883}
.ex-tool-calls-network button:disabled{opacity:.4;cursor:default}
.ex-tool-calls-network .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-tool-calls-network .primary:hover{opacity:.84}
.ex-tool-calls-network .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-tool-calls-network .r+.r{margin-top:9px}
.ex-tool-calls-network .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-tool-calls-network .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-tool-calls-network .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-tool-calls-network .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-tool-calls-network .tabs button[aria-pressed=true],.ex-tool-calls-network .tabs button:hover{color:inherit;background:#8883}
.ex-tool-calls-network small,.ex-tool-calls-network .quiet{color:var(--dim);font-weight:430}
.ex-tool-calls-network small{font-size:11.5px}
.ex-tool-calls-network .push{margin-left:auto}
.ex-tool-calls-network .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-tool-calls-network hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-tool-calls-network progress{accent-color:var(--blue)}
.ex-tool-calls-network :is(h2,h3,p){margin:0}
.ex-tool-calls-network button svg{flex:none}
.ex-tool-calls-network option{background:var(--plate)}
@container(max-width:620px){.ex-tool-calls-network .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-tool-calls-network .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-tool-calls-network *{animation:none!important;transition:none!important}}
.ex-tool-calls-network .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-tool-calls-network .line+.line{border-top:1px solid var(--line)}.ex-tool-calls-network button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-tool-calls-network .strip{overflow:auto}.ex-tool-calls-network .dot{width:7px;height:7px;border-radius:2px;flex:none}.ex-tool-calls-network .timeline{min-width:650px;position:relative;min-height:260px;background:repeating-linear-gradient(to right,#8882 0 1px,transparent 1px 20%)}.ex-tool-calls-network .span{height:30px;display:flex;align-items:center}.ex-tool-calls-network .timeline button:hover{z-index:1;position:relative;background:var(--plate)!important;min-width:max-content}`}),e.jsxs("div",{className:"box",children:[e.jsxs(R,{children:[e.jsx(v,{size:14,color:"#389bf8"}),e.jsx("b",{children:"All 30"}),e.jsx(ie,{names:"All|Tools|LLM|Errors",value:x,set:u})]}),e.jsx("hr",{}),e.jsxs(R,{children:[e.jsx("small",{children:t<0?"Run · select a span":l[t]+" · "+(5+t)+"s"}),e.jsx("input",{type:"search",className:"push",placeholder:"Filter calls",onChange:r=>s(r.target.value)})]}),e.jsx("div",{className:"strip",children:e.jsxs("div",{className:"timeline",children:[e.jsx(R,{style:{justifyContent:"space-between",padding:"10px 0"},children:["0s","15s","30s","45s","1m","1m 15s"].map(r=>e.jsx("small",{children:r},r))}),l.map((r,i)=>{const g=i*80/l.length,h=6+i%4*3,f=a[i===8?2:i%5];return!r.toLowerCase().includes(n.toLowerCase())||x===3&&i!==1||x===2&&![2,4,7,8].includes(i)||x===1&&[2,4,7,8].includes(i)?null:e.jsxs("div",{className:"span",style:{},children:[e.jsxs("small",{style:{width:"32%",color:"inherit"},children:[r," ",i===8?" !":""]}),e.jsx("div",{style:{position:"relative",flex:1},children:e.jsxs("button",{title:r,onClick:()=>p(i),style:{marginLeft:g+"%",width:h+"%",height:23,padding:2,fontSize:11,overflow:"visible",whiteSpace:"nowrap",background:f+(t===i?"88":"25"),borderBottom:"2px solid "+f},children:[h,"s"]})})]},r)})]})}),t>=0&&e.jsxs(se,{children:[l[t]," · ",d[t%6]," · ",t===8?"Failed":"Complete"]})]})]})}k("f",Object.freeze(Object.defineProperty({__proto__:null,default:le},Symbol.toStringTag,{value:"Module"})));function z({children:o,...a}){return e.jsx("div",{className:"r",...a,children:o})}function A({children:o,color:a="#64baff"}){return e.jsx("span",{style:{fontSize:"0.86em",borderRadius:5,padding:"3px 6px",background:a+"20",color:a},children:o})}function de({onAction:o}){const a=["#519bff","#9765ef","#ed5095","#ed9b32","#18c6b0","#929195"],[t,c]=b.useState(-1),p=r=>{c(r===t?-1:r),o?.(r)},[x,u]=b.useState(0),[n,s]=b.useState(""),l=["Orchestrator","Plan the launch","Researcher","Writer","Coder","Create branch","Write pricing page","Create price","Run checkout tests","Fix coupon handling","Run tests again","Open pull request"],d=["You","Lead","Researcher","Coder","GitHub","Vercel"];return e.jsxs("div",{className:"ex-trace-waterfall",style:{width:"100%",maxWidth:820},children:[e.jsx("style",{children:`.ex-trace-waterfall{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-trace-waterfall *{box-sizing:border-box;min-width:0}
.ex-trace-waterfall :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-trace-waterfall :is(button,select,summary){cursor:pointer}
.ex-trace-waterfall button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-trace-waterfall button:hover,.ex-trace-waterfall button[aria-pressed=true]{background:#8883}
.ex-trace-waterfall button:disabled{opacity:.4;cursor:default}
.ex-trace-waterfall .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-trace-waterfall .primary:hover{opacity:.84}
.ex-trace-waterfall .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-trace-waterfall .r+.r{margin-top:9px}
.ex-trace-waterfall .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-trace-waterfall .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-trace-waterfall .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-trace-waterfall .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-trace-waterfall .tabs button[aria-pressed=true],.ex-trace-waterfall .tabs button:hover{color:inherit;background:#8883}
.ex-trace-waterfall small,.ex-trace-waterfall .quiet{color:var(--dim);font-weight:430}
.ex-trace-waterfall small{font-size:11.5px}
.ex-trace-waterfall .push{margin-left:auto}
.ex-trace-waterfall .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-trace-waterfall hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-trace-waterfall progress{accent-color:var(--blue)}
.ex-trace-waterfall :is(h2,h3,p){margin:0}
.ex-trace-waterfall button svg{flex:none}
.ex-trace-waterfall option{background:var(--plate)}
@container(max-width:620px){.ex-trace-waterfall .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-trace-waterfall .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-trace-waterfall *{animation:none!important;transition:none!important}}
.ex-trace-waterfall .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-trace-waterfall .line+.line{border-top:1px solid var(--line)}.ex-trace-waterfall button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-trace-waterfall .strip{overflow:auto}.ex-trace-waterfall .dot{width:7px;height:7px;border-radius:2px;flex:none}.ex-trace-waterfall .timeline{min-width:650px;position:relative;min-height:260px;background:repeating-linear-gradient(to right,#8882 0 1px,transparent 1px 20%)}.ex-trace-waterfall .span{height:30px;display:flex;align-items:center}.ex-trace-waterfall .timeline button:hover{z-index:1;position:relative;background:var(--plate)!important;min-width:max-content}`}),e.jsxs("div",{className:"box",children:[e.jsxs(z,{children:[e.jsx(v,{size:14,color:"#389bf8"}),e.jsx("b",{children:"Trace"}),e.jsx("small",{children:"Launch the new pricing page by Friday"}),e.jsx("span",{className:"push"}),e.jsx(A,{children:"Live"})]}),e.jsx("hr",{}),e.jsx(z,{children:["Duration · 1m 13s","Cost · $0.49","Tokens · 99.7K","Tool calls · 12","Errors · 1"].map(r=>e.jsx(A,{children:r},r))}),e.jsx("hr",{}),e.jsxs(z,{children:[e.jsx("small",{children:t<0?"Run · select a span":l[t]+" · "+(5+t)+"s"}),e.jsx("input",{type:"search",className:"push",placeholder:"Filter calls",onChange:r=>s(r.target.value)})]}),e.jsx("div",{className:"strip",children:e.jsxs("div",{className:"timeline",children:[e.jsx(z,{style:{justifyContent:"space-between",padding:"10px 0"},children:["0s","15s","30s","45s","1m","1m 15s"].map(r=>e.jsx("small",{children:r},r))}),l.map((r,i)=>{const g=i*80/l.length,h=[100,12,34,33,63,4,21,8,8,10,8,9][i],f=a[i===8?2:i%5];return r.toLowerCase().includes(n.toLowerCase())?e.jsxs("div",{className:"span",style:{},children:[e.jsxs("small",{style:{width:"32%",color:"inherit"},children:[r," ",i===8?" !":""]}),e.jsx("div",{style:{position:"relative",flex:1},children:e.jsxs("button",{title:r,onClick:()=>p(i),style:{marginLeft:g+"%",width:h+"%",height:23,padding:2,fontSize:11,overflow:"visible",whiteSpace:"nowrap",background:f+(t===i?"88":"25"),borderBottom:"2px solid "+f},children:[h,"s"]})})]},r):null})]})}),t>=0&&e.jsxs(A,{children:[l[t]," · ",d[t%6]," · ",t===8?"Failed":"Complete"]})]})]})}k("g",Object.freeze(Object.defineProperty({__proto__:null,default:de},Symbol.toStringTag,{value:"Module"})))})}}));
