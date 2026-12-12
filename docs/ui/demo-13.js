System.register(["./runtime.js"],(function(f,ze){"use strict";var u,e,z,P,_,I,O,T,N,W,C,V,B,$,H;return{setters:[g=>{u=g.r,e=g.j,z=g.e,P=g.t,_=g.k,I=g.a0,O=g.P,T=g.a,N=g.X,W=g.i,C=g.K,V=g.G,B=g.a1,$=g.o,H=g.d}],execute:(function(){function g({children:t,...n}){return e.jsx("div",{className:"r",...n,children:t})}function Y({onAction:t}){const n=["#519bff","#9765ef","#ed5095","#ed9b32","#18c6b0","#929195"],[s,m]=u.useState(-1),p=r=>{m(r===s?-1:r),t?.(r)},l=[["Lena · Codex","Priya · Claude Code","Ava · Claude Code","Eli · Gemini CLI","Sam · Claude Code"],["Same files","Out of sync","Contradicts","Contradicts","Same files","Same files","Same work","Same work"],["Marco · Gemini CLI","Sam · Codex","Tom · Claude Code","Noah · Codex"]],d=[[0,0,1,0,2],[1,0,2,0,2],[0,1,1,1,3],[1,1,2,0,3],[0,1,1,2,2],[1,2,2,1,2],[0,3,1,3,2],[1,3,2,0,2],[0,0,1,4,5],[1,4,2,1,5],[0,2,1,5,5],[1,5,2,2,5],[0,4,1,6,3],[1,6,2,2,3],[0,3,1,7,3],[1,7,2,3,3]],o=(r,c)=>[115+r*530/(l.length-1),204+(c-(l[r].length-1)/2)*Math.min(76,384/l[r].length)],a=(r,c)=>r*10+c,i=([r,c,x,h,w])=>s<0||[a(r,c),a(x,h)].includes(s);return e.jsxs("div",{className:"ex-agent-overlap-map",style:{width:"100%",maxWidth:810},children:[e.jsx("style",{children:`.ex-agent-overlap-map{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-agent-overlap-map *{box-sizing:border-box;min-width:0}
.ex-agent-overlap-map :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-agent-overlap-map :is(button,select,summary){cursor:pointer}
.ex-agent-overlap-map button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-agent-overlap-map button:hover,.ex-agent-overlap-map button[aria-pressed=true]{background:#8883}
.ex-agent-overlap-map button:disabled{opacity:.4;cursor:default}
.ex-agent-overlap-map .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-agent-overlap-map .primary:hover{opacity:.84}
.ex-agent-overlap-map .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-agent-overlap-map .r+.r{margin-top:9px}
.ex-agent-overlap-map .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-agent-overlap-map .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-agent-overlap-map .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-agent-overlap-map .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-agent-overlap-map .tabs button[aria-pressed=true],.ex-agent-overlap-map .tabs button:hover{color:inherit;background:#8883}
.ex-agent-overlap-map small,.ex-agent-overlap-map .quiet{color:var(--dim);font-weight:430}
.ex-agent-overlap-map small{font-size:11.5px}
.ex-agent-overlap-map .push{margin-left:auto}
.ex-agent-overlap-map .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-agent-overlap-map hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-agent-overlap-map progress{accent-color:var(--blue)}
.ex-agent-overlap-map :is(h2,h3,p){margin:0}
.ex-agent-overlap-map button svg{flex:none}
.ex-agent-overlap-map option{background:var(--plate)}
@container(max-width:620px){.ex-agent-overlap-map .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-agent-overlap-map .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-agent-overlap-map *{animation:none!important;transition:none!important}}
.ex-agent-overlap-map .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-agent-overlap-map .line+.line{border-top:1px solid var(--line)}.ex-agent-overlap-map button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-agent-overlap-map .strip{overflow:auto}.ex-agent-overlap-map .dot{width:7px;height:7px;border-radius:2px;flex:none}`}),e.jsxs("div",{className:"box",children:[e.jsxs(g,{children:[e.jsx(z,{size:14,color:"#389bf8"}),e.jsx("b",{children:"Agent overlaps"}),e.jsx("small",{className:"push",children:"Needs a decision · Heads-up · Minor"})]}),e.jsx("hr",{}),e.jsx("div",{className:"strip",style:{overflow:"visible"},children:e.jsxs("div",{style:{position:"relative",width:"100%",height:405,margin:"auto"},children:[e.jsx("svg",{width:"100%",height:405,viewBox:"0 0 760 405",preserveAspectRatio:"none","aria-hidden":"true",children:d.map(([r,c,x,h,w,U],S)=>{const[k,J]=o(r,c),[A,K]=o(x,h);return e.jsx("path",{fill:"none",stroke:n[w],strokeWidth:s<0?1.6:2.4,opacity:i(d[S])?s<0?.59:1:.09,d:"M"+k+" "+J+" C"+(k+A)/2+" "+J+" "+(k+A)/2+" "+K+" "+A+" "+K},S)})}),l.map((r,c)=>r.map((x,h)=>{if(!x)return null;const[w,U]=o(c,h),[S,k]=x.split(" · ");return e.jsxs("button",{"aria-pressed":s===a(c,h),style:{position:"absolute",left:w/7.6+"%",top:U,transform:"translate(-50%,-50%)",width:c===1?"23%":"29%",display:"block",padding:"6px 3px",fontSize:"clamp(10px,1.85cqw,13px)",textAlign:"center",color:c===1?n[d[2*h][4]]:"inherit",background:"var(--plate)",outline:s===a(c,h)?"2px solid var(--blue)":""},onClick:()=>p(a(c,h)),children:[e.jsx("b",{children:S}),k&&e.jsx("div",{style:{fontSize:"0.95em",color:"var(--dim)"},children:k})]},a(c,h))}))]})}),e.jsx("small",{children:s<0?"Jonas is in sync":l[Math.floor(s/10)][s%10].split("|")[0]+" · "+d.filter(i).length+" connections"})]})]})}f("a",Object.freeze(Object.defineProperty({__proto__:null,default:Y},Symbol.toStringTag,{value:"Module"})));const Z=[["Pull Q3 revenue and ARR","1.3s"],["Summarize product launches","1.1s"],["Draft the board memo","1.3s"],["Build the KPI slides","0.4s"],["Send the draft to Maya for review",""]];function ee(){const[t,n]=u.useState(3),[s,m]=u.useState(!1);return e.jsxs("div",{className:"local-agent-plan",children:[e.jsx("style",{children:te}),e.jsxs("div",{className:"surface",children:[e.jsxs("small",{className:"line",children:[e.jsx(P,{size:"1em"})," Plan · 5 steps"]}),e.jsx("div",{className:"head",style:{marginTop:".5em",fontSize:"1.1em"},children:e.jsx("b",{children:"Prepare the Q3 board update"})}),e.jsx("div",{className:"rail",children:Z.map(([p,l],d)=>e.jsxs("button",{type:"button",onClick:()=>n(d+1),className:"item line "+(d>t?"fade":""),children:[e.jsx("span",{className:"point "+(d>=t?"pending":""),children:d<t?e.jsx(_,{size:"1em"}):d===t?e.jsx(I,{size:"1em"}):d+1}),p,e.jsx("span",{className:"end fade",children:l})]},p))}),e.jsxs("div",{className:"foot line fade",children:[t===5?"Completed":(s?"Paused":"Running")+" · "+(t+1)+" of 5",e.jsx("span",{className:"fill"}),t===5?e.jsx("button",{type:"button",onClick:()=>n(0),children:"Restart"}):e.jsxs(e.Fragment,{children:[e.jsx("button",{type:"button","aria-label":s?"Resume":"Pause",onClick:()=>m(!s),children:s?e.jsx(O,{size:"1em"}):e.jsx(T,{size:"1em"})}),e.jsx("button",{type:"button",disabled:s,onClick:()=>n(t+1),children:"Next"})]})]})]})]})}const te='.local-agent-plan { width:100%; max-width:494px; margin:auto; container-type:inline-size; font:500 16px/1.4 "Inter Variable",Inter,Arial,sans-serif; letter-spacing:-.022em;color:#ececef; color-scheme:dark;text-align:left; --line:#343438;--shade:#2b2b2e;--gray:#a0a0a6;--blue:#57b3ff; --green:#64d991;--orange:#ffb347;--red:#f37077; *{box-sizing:border-box; min-width:0} .surface{background:#1d1d20; border-radius:1em;padding:1em;border:1px solid #29292d;overflow-wrap:anywhere} button,input,select,textarea{font:inherit;letter-spacing:inherit;color:inherit;border:none;background:transparent;padding:0;text-align:inherit} button,select{cursor:pointer;border-radius:.45em} button:enabled:hover,button[aria-pressed=true]{background-color:#ffffff12;color:white} button:disabled{opacity:.52} button:focus-visible,input:focus-visible{outline:2px solid var(--blue)} input:not([type=checkbox]),textarea,select{background:var(--shade); padding:.45em .7em; border-radius:.5em} svg{flex-shrink:0} b,strong{font-weight:620} small{font-size:.87em;color:var(--gray)} .line{display:flex; align-items:center;gap:.6em} .fill{flex:1} .end{margin-left:auto} .fade{color:var(--gray)} .blue{color:var(--blue)} .chip,code,kbd{display:inline-flex;align-items:center;gap:.4em;padding:.2em .5em;border-radius:.4em;background:var(--shade);font-size:.88em} .cta,.cta:enabled:hover{background:#f2f2f3;color:#151518;padding:.5em .85em;font-weight:600} .item{width:100%;padding:.45em .2em} .foot{border-top:1px solid var(--line);margin-top:.8em;padding-top:.85em} .head{margin-bottom:.85em} .meter i{display:block;height:100%;border-radius:inherit} .cols{display:grid;grid-template-columns:repeat(var(--columns,3),minmax(0,1fr));gap:.8em} @container (max-width:440px){ .surface{font-size:min(16px,4cqw);padding:.8em} .line{gap:.4em} .cols{gap:.4em} } .rail{position:relative;} .rail:before{content:"";position:absolute;left:.58em;top:1em;bottom:1em;border-left:1px solid #398cc7;pointer-events:none}.rail .point{display:grid;place-items:center;width:1.25em;height:1.25em;border-radius:50%;flex:none;background:#203d55;color:#64baff;z-index:1}.rail .pending{background:#1d1d20;border:1px dashed #838388}.rail .item{padding:.65em 0}.rail .point:not(.pending){background:var(--blue);color:white} }';f("b",Object.freeze(Object.defineProperty({__proto__:null,default:ee},Symbol.toStringTag,{value:"Module"})));function L({children:t,...n}){return e.jsx("div",{className:"r",...n,children:t})}function D({children:t,n=2}){return e.jsx("div",{className:"g",style:{"--cols":n},children:t})}function M({children:t,color:n="#64baff"}){return e.jsx("span",{style:{fontSize:"0.86em",borderRadius:5,padding:"3px 6px",background:n+"20",color:n},children:t})}function ae({values:t=[40,28,39,61,48,66,45,32,48,70],color:n="#31a9ff",h:s=55,bars:m=!1,fill:p=!0}){const l=u.useId().replaceAll(":",""),d=t.map((o,a)=>[a*300/(t.length-1),100-o].join(",")).join(" ");return e.jsxs("svg",{style:{display:"block",overflow:"visible"},width:"100%",height:s,viewBox:"0 0 300 100",preserveAspectRatio:"none",children:[e.jsx("defs",{children:e.jsxs("linearGradient",{id:l,x2:"0",y2:"1",children:[e.jsx("stop",{stopColor:n,stopOpacity:".22"}),e.jsx("stop",{offset:"1",stopColor:n,stopOpacity:"0"})]})}),m?t.map((o,a)=>e.jsx("rect",{x:a*300/t.length,y:100-o,width:175/t.length,height:o,rx:"2",fill:n},a)):e.jsxs(e.Fragment,{children:[p&&e.jsx("polygon",{points:"0,100 "+d+" 300,100",fill:"url(#"+l+")"}),e.jsx("polyline",{points:d,strokeWidth:"1.6",vectorEffect:"non-scaling-stroke",stroke:n,fill:"none"})]})]})}function ne({series:t,colors:n=["#46b5ff","#e453ac","#9750ea","#16b997","#888"],bars:s=!1,fill:m=!0,labels:p=["Mar 3","Mar 6","Mar 9"],height:l=180,unit:d="$"}){const[o,a]=u.useState(null);return e.jsxs("div",{children:[e.jsxs("div",{tabIndex:0,role:"group","aria-label":"Chart. Arrow keys inspect values.",onKeyDown:i=>{i.key.startsWith("Arrow")&&a(Math.max(0,Math.min(t[0].length-1,(o??0)+(i.key==="ArrowRight"?1:-1))))},onBlur:()=>a(null),onPointerMove:i=>{let r=i.currentTarget.getBoundingClientRect();a(Math.max(0,Math.min(t[0].length-1,Math.floor((i.clientX-r.left)*t[0].length/r.width))))},onPointerLeave:()=>a(null),style:{position:"relative",height:l,background:"repeating-linear-gradient(to top,#8883 0px 1px,transparent 1px 25%)"},children:[t.map((i,r)=>e.jsx("div",{style:{position:"absolute",inset:0},children:e.jsx(ae,{h:l,color:n[r%n.length],values:i,bars:s,fill:m&&r===0})},r)),o!==null&&e.jsx("div",{style:{position:"absolute",left:(o+.3)/t[0].length*100+"%",top:0,bottom:0,borderLeft:"1px dashed #999",pointerEvents:"none"},children:e.jsx("div",{className:"box",style:{transform:o>t[0].length/2?"translateX(-100%)":"",minWidth:70},children:t.map((i,r)=>e.jsxs("div",{style:{color:n[r%n.length]},children:[d,i[o]]},r))})})]}),e.jsx(L,{style:{justifyContent:"space-between"},children:p.map(i=>e.jsx("small",{children:i},i))})]})}function re({onAction:t}){const n=["#519bff","#9765ef","#ed5095","#ed9b32","#18c6b0","#929195"],[s,m]=u.useState(-1),p=r=>{m(r===s?-1:r),t?.(r)},[l,d]=u.useState(!1),[o,a]=u.useState(4),i=["Score lead · #alpine","Post digest to #support","Summarize ticket #4954","Classify 12 support emails"];return e.jsxs("div",{className:"ex-agent-queue",style:{width:"100%",maxWidth:680},children:[e.jsx("style",{children:`.ex-agent-queue{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-agent-queue *{box-sizing:border-box;min-width:0}
.ex-agent-queue :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-agent-queue :is(button,select,summary){cursor:pointer}
.ex-agent-queue button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-agent-queue button:hover,.ex-agent-queue button[aria-pressed=true]{background:#8883}
.ex-agent-queue button:disabled{opacity:.4;cursor:default}
.ex-agent-queue .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-agent-queue .primary:hover{opacity:.84}
.ex-agent-queue .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-agent-queue .r+.r{margin-top:9px}
.ex-agent-queue .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-agent-queue .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-agent-queue .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-agent-queue .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-agent-queue .tabs button[aria-pressed=true],.ex-agent-queue .tabs button:hover{color:inherit;background:#8883}
.ex-agent-queue small,.ex-agent-queue .quiet{color:var(--dim);font-weight:430}
.ex-agent-queue small{font-size:11.5px}
.ex-agent-queue .push{margin-left:auto}
.ex-agent-queue .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-agent-queue hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-agent-queue progress{accent-color:var(--blue)}
.ex-agent-queue :is(h2,h3,p){margin:0}
.ex-agent-queue button svg{flex:none}
.ex-agent-queue option{background:var(--plate)}
@container(max-width:620px){.ex-agent-queue .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-agent-queue .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-agent-queue *{animation:none!important;transition:none!important}}
.ex-agent-queue .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-agent-queue .line+.line{border-top:1px solid var(--line)}.ex-agent-queue button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-agent-queue .strip{overflow:auto}.ex-agent-queue .dot{width:7px;height:7px;border-radius:2px;flex:none}`}),e.jsxs("div",{className:"box",children:[e.jsxs(L,{children:[e.jsx(z,{size:14,color:"#389bf8"}),e.jsx("b",{children:"Queue"}),e.jsx("small",{children:"agent-jobs"}),e.jsx(M,{children:l?"Paused":"Live"}),e.jsx("button",{className:"push",onClick:()=>d(!l),children:l?"Resume":"Pause"}),e.jsx("button",{onClick:()=>a(Math.max(1,o-1)),children:"−"}),o,e.jsx("button",{onClick:()=>a(Math.min(8,o+1)),children:"+"})]}),e.jsx("hr",{}),e.jsx(D,{n:4,children:["Waiting|"+Math.max(0,4-o),"Running|"+(l?0:Math.min(o,4))+"/"+o,"Throughput|"+(l?0:82)+"/min","Wait p95|13s"].map(r=>e.jsxs("div",{children:[e.jsx("small",{children:r.split("|")[0]}),e.jsx("h3",{children:r.split("|")[1]})]},r))}),e.jsx("hr",{}),e.jsxs(D,{n:3,children:[e.jsx("small",{children:o<4?"Queued · "+i.slice(o).join(", "):"Nothing waiting"}),e.jsx("div",{children:i.slice(0,o).map((r,c)=>e.jsxs("button",{className:"line",onClick:()=>p(c),children:[e.jsx(M,{color:n[c],children:r}),s===c?"Details · 0.5s":""]},r))}),e.jsxs("div",{children:[e.jsx(M,{color:"#32b368",children:"Done · 136"}),e.jsx("p",{}),e.jsx(M,{color:"#ef6957",children:"Failed · 3"})]})]}),e.jsx("hr",{}),e.jsx("small",{children:"QUEUE DEPTH"}),e.jsx(ne,{height:100,unit:"",series:[[30,42,25,8,10,0,6,40,30,24,18,7,24,63,52,23,6,19,4]],colors:[n[1]],labels:["96s ago","now"]})]})]})}f("c",Object.freeze(Object.defineProperty({__proto__:null,default:re},Symbol.toStringTag,{value:"Module"})));function E({children:t,...n}){return e.jsx("div",{className:"r",...n,children:t})}function ie({children:t,n=2}){return e.jsx("div",{className:"g",style:{"--cols":n},children:t})}function oe({values:t=[40,28,39,61,48,66,45,32,48,70],color:n="#31a9ff",h:s=55,bars:m=!1,fill:p=!0}){const l=u.useId().replaceAll(":",""),d=t.map((o,a)=>[a*300/(t.length-1),100-o].join(",")).join(" ");return e.jsxs("svg",{style:{display:"block",overflow:"visible"},width:"100%",height:s,viewBox:"0 0 300 100",preserveAspectRatio:"none",children:[e.jsx("defs",{children:e.jsxs("linearGradient",{id:l,x2:"0",y2:"1",children:[e.jsx("stop",{stopColor:n,stopOpacity:".22"}),e.jsx("stop",{offset:"1",stopColor:n,stopOpacity:"0"})]})}),m?t.map((o,a)=>e.jsx("rect",{x:a*300/t.length,y:100-o,width:175/t.length,height:o,rx:"2",fill:n},a)):e.jsxs(e.Fragment,{children:[p&&e.jsx("polygon",{points:"0,100 "+d+" 300,100",fill:"url(#"+l+")"}),e.jsx("polyline",{points:d,strokeWidth:"1.6",vectorEffect:"non-scaling-stroke",stroke:n,fill:"none"})]})]})}function se({series:t,colors:n=["#46b5ff","#e453ac","#9750ea","#16b997","#888"],bars:s=!1,fill:m=!0,labels:p=["Mar 3","Mar 6","Mar 9"],height:l=180,unit:d="$"}){const[o,a]=u.useState(null);return e.jsxs("div",{children:[e.jsxs("div",{tabIndex:0,role:"group","aria-label":"Chart. Arrow keys inspect values.",onKeyDown:i=>{i.key.startsWith("Arrow")&&a(Math.max(0,Math.min(t[0].length-1,(o??0)+(i.key==="ArrowRight"?1:-1))))},onBlur:()=>a(null),onPointerMove:i=>{let r=i.currentTarget.getBoundingClientRect();a(Math.max(0,Math.min(t[0].length-1,Math.floor((i.clientX-r.left)*t[0].length/r.width))))},onPointerLeave:()=>a(null),style:{position:"relative",height:l,background:"repeating-linear-gradient(to top,#8883 0px 1px,transparent 1px 25%)"},children:[t.map((i,r)=>e.jsx("div",{style:{position:"absolute",inset:0},children:e.jsx(oe,{h:l,color:n[r%n.length],values:i,bars:s,fill:m&&r===0})},r)),o!==null&&e.jsx("div",{style:{position:"absolute",left:(o+.3)/t[0].length*100+"%",top:0,bottom:0,borderLeft:"1px dashed #999",pointerEvents:"none"},children:e.jsx("div",{className:"box",style:{transform:o>t[0].length/2?"translateX(-100%)":"",minWidth:70},children:t.map((i,r)=>e.jsxs("div",{style:{color:n[r%n.length]},children:[d,i[o]]},r))})})]}),e.jsx(E,{style:{justifyContent:"space-between"},children:p.map(i=>e.jsx("small",{children:i},i))})]})}function le({onAction:t}){const[n,s]=u.useState(-1),m=o=>{s(o===n?-1:o),t?.(o)},[p,l]=u.useState([0,0,1,2,2,2]),d=["Refund $240 to Acme Corp","Merge the checkout fix","Contact sync to the CRM","Answered support tickets","Closed stale pull requests","Triaged new issues"];return e.jsxs("div",{className:"ex-agent-recap",style:{width:"100%",maxWidth:780},children:[e.jsx("style",{children:`.ex-agent-recap{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-agent-recap *{box-sizing:border-box;min-width:0}
.ex-agent-recap :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-agent-recap :is(button,select,summary){cursor:pointer}
.ex-agent-recap button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-agent-recap button:hover,.ex-agent-recap button[aria-pressed=true]{background:#8883}
.ex-agent-recap button:disabled{opacity:.4;cursor:default}
.ex-agent-recap .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-agent-recap .primary:hover{opacity:.84}
.ex-agent-recap .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-agent-recap .r+.r{margin-top:9px}
.ex-agent-recap .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-agent-recap .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-agent-recap .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-agent-recap .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-agent-recap .tabs button[aria-pressed=true],.ex-agent-recap .tabs button:hover{color:inherit;background:#8883}
.ex-agent-recap small,.ex-agent-recap .quiet{color:var(--dim);font-weight:430}
.ex-agent-recap small{font-size:11.5px}
.ex-agent-recap .push{margin-left:auto}
.ex-agent-recap .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-agent-recap hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-agent-recap progress{accent-color:var(--blue)}
.ex-agent-recap :is(h2,h3,p){margin:0}
.ex-agent-recap button svg{flex:none}
.ex-agent-recap option{background:var(--plate)}
@container(max-width:620px){.ex-agent-recap .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-agent-recap .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-agent-recap *{animation:none!important;transition:none!important}}
.ex-agent-recap .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-agent-recap .line+.line{border-top:1px solid var(--line)}.ex-agent-recap button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-agent-recap .strip{overflow:auto}.ex-agent-recap .dot{width:7px;height:7px;border-radius:2px;flex:none}.ex-agent-recap .lane{padding:7px;background:#8881;border-radius:12px}.ex-agent-recap .box .box{padding:10px;margin-top:6px}.ex-agent-recap .lane button{font-size:11px;margin-top:7px}`}),e.jsxs("div",{className:"box",children:[e.jsxs(E,{children:[e.jsx(z,{size:14,color:"#389bf8"}),e.jsx("b",{children:"While you were away"}),e.jsx("small",{children:"Since 6:40 PM"}),e.jsxs("small",{className:"push",children:[p.filter(o=>o===2).length," done ·"," ",p.filter(o=>!o).length," need you"]})]}),e.jsx("hr",{}),e.jsx(se,{series:[[31,84,25,56,3,0,71,8,0,0,12,57,44,63,7,3,51,3,0]],colors:["#aaa"],height:90,unit:"",labels:["6:40 PM","8:00 AM"]}),e.jsx("hr",{}),e.jsx(ie,{n:3,children:["Needs you","Failed","Done"].map((o,a)=>e.jsxs("div",{className:"lane",children:[e.jsx("small",{children:o}),d.map((i,r)=>p[r]===a&&e.jsxs("div",{className:"box",children:[i,e.jsx("p",{children:e.jsxs("small",{children:[a===1?"Token expired":a===0?"Awaiting your review":"Completed"," ","· ",r+1,"h ago"]})}),e.jsx("button",{onClick:()=>{l(p.map((c,x)=>x===r?a===2?0:2:c)),m(r)},children:["Approve","Retry","Undo"][a]})]},i))]},o))})]})]})}f("d",Object.freeze(Object.defineProperty({__proto__:null,default:le},Symbol.toStringTag,{value:"Module"})));const F=["#44adff","#b282ff","#f451a5","#ffad4f","#3bcbba","#65d593","#f77961","#8e97ff"];function de({i:t=0}){return e.jsx("span",{className:"mark",style:{color:F[t%F.length]}})}function ce({children:t,close:n}){return e.jsxs("div",{className:"foot line",role:"status",children:[e.jsx("span",{className:"fill",children:t}),e.jsx("button",{type:"button","aria-label":"Close details",onClick:n,children:e.jsx(N,{size:"1.2em"})})]})}const q=[["Migration","1,284 repos to Node 22","0","60","","Late by two weeks"],["Backfill","Backfill product embeddings","46","46","","Waiting on migration"],["Localization","Translate docs into 6 languages","12","58","","4 languages complete"],["Security","Security review of 340 pull requests","29","40","","Review in progress"],["Release","Write the v4 release notes","72","28","","Depends on security review"],["Analysis","Churn analysis for Q2","0","52","","In progress"]];function pe(){const[t,n]=u.useState(-1);return e.jsxs("div",{className:"local-agent-roadmap",children:[e.jsx("style",{children:me}),e.jsxs("div",{className:"surface",children:[e.jsxs("div",{className:"timeline",children:[e.jsxs("div",{className:"line",children:[e.jsx("div",{className:"who"}),e.jsx("div",{className:"line fill",style:{justifyContent:"space-between"},children:["APR　　　","MAY　　　","JUN　　　","JUL　　　","AUG"].map(s=>e.jsx("small",{children:s},s))}),e.jsx("div",{className:"duration"})]}),q.map(([s,m,p,l,d,o],a)=>e.jsxs("div",{className:"lane line",children:[e.jsxs("div",{className:"who",children:[e.jsx(de,{i:a})," ",s]}),e.jsx("div",{className:"track",children:e.jsx("button",{type:"button",className:"span","aria-pressed":a===t,onClick:()=>n(a),title:m+" · "+o,style:{left:p+"%",width:l+"%",color:"#aa9ee0",backgroundColor:"#282730"},children:e.jsx("span",{children:m})})}),e.jsx("small",{className:"duration",children:d})]},s))]}),t>=0&&e.jsxs(ce,{close:()=>n(-1),children:[e.jsx("b",{children:q[t][1]})," · ",q[t][5]]})]})]})}const me=`.local-agent-roadmap {
  width: 100%;
  max-width: 754px;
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
  .duration,
  .who {
    display: none;
  }
  .track {
    height: 5.2em;
  }
  .span {
    top: 52%;
    height: 34%;
    overflow: visible;
    background-image: repeating-linear-gradient(
      135deg,
      #494059 0 1px,
      transparent 1px 5px
    );
  }
  .span > span {
    position: absolute;
    bottom: 130%;
    left: 0;
  }
  .lane {
    border: 0;
  }
  .timeline {
    position: relative;
  }
  .timeline:after {
    content: "Jun 9";
    position: absolute;
    left: 55%;
    top: 0;
    bottom: 0;
    border-left: 1px solid #aa9ee0;
    color: #aa9ee0;
    pointer-events: none;
  }
}
`;f("e",Object.freeze(Object.defineProperty({__proto__:null,default:pe},Symbol.toStringTag,{value:"Module"})));const j=["#44adff","#b282ff","#f451a5","#ffad4f","#3bcbba","#65d593","#f77961","#8e97ff"];function ue({children:t,color:n="#b5b5bb"}){return e.jsx("span",{className:"chip",style:{color:n,background:n+"1a"},children:t})}function ge({value:t,color:n="#44adff"}){return e.jsx("div",{className:"meter",children:e.jsx("i",{style:{width:t+"%",background:n}})})}function xe({i:t=0}){return e.jsx("span",{className:"mark",style:{color:j[t%j.length]}})}function he({children:t,close:n}){return e.jsxs("div",{className:"foot line",role:"status",children:[e.jsx("span",{className:"fill",children:t}),e.jsx("button",{type:"button","aria-label":"Close details",onClick:n,children:e.jsx(N,{size:"1.2em"})})]})}const v=[{name:"Refund for order #84",model:"marla@northwind.io",description:"I was charged twice for the same order.",status:"New",x:50,y:12,width:34,info:"The payment appeared twice on my card. Can I get a refund?"},{name:"Router",model:"Claude Haiku",description:"Waiting for requests",status:"Idle",x:50,y:49,width:33,info:"98% Billing · 2% Tech support · duplicate charge"},{name:"Billing",model:"Claude Sonnet",description:`Waiting for work
↳ Invoice address change`,status:"",x:16,y:86,width:31,info:"Invoices, subscriptions and refunds"},{name:"Tech support",model:"GPT-5",description:`Waiting for work
↳ API returns 502`,status:"",x:50,y:86,width:31,info:"Bug reports and troubleshooting"},{name:"Sales",model:"Gemini Flash",description:`Waiting for work
↳ Nothing yet`,status:"",x:84,y:86,width:31,info:"Demo requests and pricing"},{name:"Human",model:"",description:"",status:"",x:76,y:49,width:14,info:"Escalate low-confidence tickets"}],be=[[0,1],[1,2],[1,3],[1,4],[1,5]];function fe(){const[t,n]=u.useState(-1),[s,m]=u.useState("");return e.jsxs("div",{className:"local-agent-router",children:[e.jsx("style",{children:ve}),e.jsxs("div",{className:"surface",children:[e.jsxs("div",{className:"line head",children:[e.jsx("b",{children:"Support inbox"}),e.jsx("small",{className:"end",children:"2 routed"})]}),e.jsxs("div",{className:"diagram",children:[e.jsx("svg",{"aria-hidden":"true",className:"edges",width:"100%",height:"100%",viewBox:"0 0 100 100",preserveAspectRatio:"none",children:be.map(([p,l,d=0],o)=>{const a=v[p],i=v[l],r=(a.y+i.y)/2,c=(a.x+i.x)/2,x=Math.abs(a.y-i.y)>20?"M"+a.x+" "+a.y+" V"+r+" H"+i.x+" V"+i.y:"M"+a.x+" "+a.y+" H"+c+" V"+i.y+" H"+i.x;return e.jsx("path",{d:x,fill:"none",stroke:t===p||t===l?j[d%8]:t<0?j[d%8]+"77":"#343438",vectorEffect:"non-scaling-stroke",strokeWidth:t===p||t===l?1.5:.8,strokeLinejoin:"round"},o)})}),v.map(({name:p,model:l,description:d,status:o,x:a,y:i,width:r},c)=>e.jsxs("button",{type:"button",className:"node",style:{left:a+"%",top:i+"%",width:r+"%",borderColor:s===p?j[0]:void 0},onClick:()=>{n(t===c?-1:c)},"aria-pressed":t===c,children:[e.jsxs("div",{className:"line",children:[e.jsx(xe,{i:c}),e.jsxs("div",{className:"fill",children:[e.jsx("b",{children:p}),e.jsx("small",{children:l})]}),o&&e.jsx(ue,{color:c===0?j[2]:j[0],children:c===0&&s?"Routed":o})]}),e.jsx("div",{className:"desc",children:p===s?"Refund for order #84":d}),c===1&&e.jsxs(e.Fragment,{children:[e.jsx(ge,{value:98}),e.jsx("small",{children:s||"98% sure · Billing"})]})]},c))]}),t>=0&&e.jsxs(he,{close:()=>n(-1),children:[e.jsx("b",{children:v[t].name})," ·"," ",v[t].info||v[t].description||v[t].model," ",t>=2&&e.jsx("button",{type:"button",className:"chip",onClick:()=>m(v[t].name),children:"Route here"})]})]})]})}const ve=`.local-agent-router {
  width: 100%;
  max-width: 785px;
  margin: auto;
  container-type: inline-size;
  font:
    500 12px/1.4 "Inter Variable",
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
  .head {
    margin-bottom: 0.85em;
  }
  .meter {
    height: 0.32em;
    border-radius: 5px;
    background: #353538;
    overflow: hidden;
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
      font-size: min(12px, 4cqw);
      padding: 0.8em;
    }
    .line {
      gap: 0.4em;
    }
    .cols {
      gap: 0.4em;
    }
  }
  .surface {
    container-type: inline-size;
    font-size: min(12px, 2.55cqw);
  }
  .diagram {
    position: relative;
    height: 34em;
  }
  .edges {
    position: absolute;
    inset: 0;
    pointer-events: none;
  }
  .node {
    position: absolute;
    transform: translate(-50%, -50%);
    background: #202023;
    border: 1px solid #2a2a2e;
    box-shadow: 0 3px 7px #0002;
    padding: 0.84em;
    border-radius: 0.8em;
  }
  .node[aria-pressed="true"],
  .node:enabled:hover {
    background: #2a2d34;
    border-color: #518ed0;
  }
  .node small {
    display: block;
  }
  .node .desc {
    margin-top: 0.7em;
    color: #ccccd1;
    white-space: pre-line;
  }
  .node .chip {
    font-size: 0.84em;
  }
  .node .mark {
    box-shadow: 0 0 0 0.38em #2e2f33;
    margin: 0.4em;
  }
  .node .meter {
    margin-top: 0.6em;
  }
  @container (max-width:470px) {
    .node {
      padding: 0.55em;
    }
    .node .chip {
      font-size: 0.78em;
    }
    .node .mark {
      margin: 0.2em;
    }
    .diagram {
      height: 39.099999999999994em;
    }
  }
  .node .desc {
    line-height: 2;
  }
  .node .meter {
    margin-bottom: 0.45em;
  }
  @container (max-width: 500px) {
    .surface { font-size: 11.5px; }
    .head { flex-wrap:wrap; }
    .diagram { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:.75em; height:auto; }
    .diagram .edges { display:none; }
    .diagram .node { position:static; transform:none; width:100% !important; font-size:inherit; padding:.8em; border-top:2px solid #344a64; }
    .diagram .node .line { flex-wrap:wrap; }
    .diagram .node .line .fill { flex-basis:60%; }
    .diagram .node .desc { height:auto; }
    .diagram .node .chip { font-size:.91em; }

  }
}
`;f("f",Object.freeze(Object.defineProperty({__proto__:null,default:fe},Symbol.toStringTag,{value:"Module"})));const y=["You","Lead","Researcher","Coder","GitHub","Vercel"],G=["#d4d4db","#6aa4ef","#bf89ff","#48c9db","#a4a5ae","#d4d4db"],R=[[0,0,1,"Fix the checkout crash","Sent the initial bug report"],[2,1,1,"Plan: find, patch, preview","Created three tasks"],[3,1,2,"Find the cause","Assigned root cause analysis"],[3,1,3,"Prepare a branch","Assigned implementation"],[5,2,4,'search_code("emptyCart")',"Searched the checkout repository"],[6,4,2,"3 matches","cart.ts · checkout.ts · cart.test.ts"],[7,2,3,"Fix null check","Reported an empty cart edge case"],[8,3,5,"Open preview","Requested a preview deployment"]],Q=t=>(t+.5)*100/y.length;function je({onAction:t}){const[n,s]=u.useState(-1),m=R[n];return e.jsxs("div",{className:"diagram-sequence",children:[e.jsx("style",{children:ye}),e.jsxs("div",{className:"board",children:[e.jsxs("div",{className:"title",children:[e.jsx("b",{children:"Fix the checkout crash"}),e.jsx("span",{className:"push",style:{color:"var(--blue)"},children:"3 working"}),e.jsxs("small",{children:[R.length," messages"]}),e.jsx("small",{children:"0:08"})]}),e.jsxs("div",{className:"sequence",children:[e.jsx("div",{className:"participants",children:y.map((p,l)=>{const d=[W,C,C,C,V,B][l];return e.jsx("div",{className:"actor",children:e.jsxs("b",{children:[e.jsx(d,{color:G[l],size:"1.15em"}),p]})},p)})}),e.jsx("div",{className:"parallel",children:e.jsx("span",{children:"PAR"})}),R.map(([p,l,d,o],a)=>{const i=Q(Math.min(l,d)),r=Q(Math.max(l,d)),c=G[l];return e.jsxs("button",{type:"button",className:"message "+(l===d?"self":l>d?"return":""),"aria-pressed":n===a,onClick:()=>{s(a===n?-1:a),t?.(a)},style:{"--accent":c,"--from":i+"%","--to":r+"%"},children:[e.jsxs("small",{className:"time",children:["0:0",p]}),e.jsxs("small",{className:"mobile",children:[y[l]," → ",y[d]]}),e.jsx("i",{className:"link"}),e.jsx("span",{className:"caption",children:o})]},o)})]}),m&&e.jsxs("div",{className:"summary",role:"status",children:[e.jsxs("span",{children:[e.jsxs("b",{children:[y[m[1]]," → ",y[m[2]]]})," ","· ",m[4]]}),e.jsx("button",{type:"button","aria-label":"Close message",onClick:()=>s(-1),children:e.jsx(N,{size:15})})]})]})]})}const ye=`.diagram-sequence {
  width: 100%;
  max-width: 730px;
  margin: auto;
  container-type: inline-size;
  --bg: #1d1d20;
  --dim: #a2a2aa;
  --fg: #f0f0f3;
  --line: #37373e;
  --blue: #65baff;
  color: var(--fg);
  font:
    500 12px/1.4 "Inter Variable",
    Inter,
    system-ui,
    sans-serif;
  letter-spacing: -0.02em;
  text-align: left;
  * {
    box-sizing: border-box;
  }
  .board {
    background: var(--bg);
    border: 1px solid #29292d;
    padding: 1.45em;
    border-radius: 14px;
  }
  .title {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.65em;
    margin-bottom: 1em;
  }
  .push {
    margin-left: auto;
  }
  b {
    font-weight: 620;
  }
  small {
    font-size: 0.92em;
    color: var(--dim);
  }
  button {
    font: inherit;
    letter-spacing: inherit;
    color: inherit;
    background: none;
    border: 0;
    padding: 0;
    cursor: pointer;
    border-radius: 0.55em;
  }
  button:focus-visible {
    outline: 2px solid var(--blue);
    outline-offset: 2px;
  }
  .summary {
    display: flex;
    align-items: center;
    gap: 0.75em;
    padding-top: 0.8em;
    border-top: 1px solid var(--line);
    margin-top: 1em;
    color: #c6c6ce;
  }
  .summary button {
    margin-left: auto;
    display: flex;
  }
  .summary b {
    color: var(--fg);
  }
  .scene {
    position: relative;
  }
  .wires {
    position: absolute;
    inset: 0;
    height: 100%;
    width: 100%;
    pointer-events: none;
  }
  @media (prefers-reduced-motion: reduce) {
    * {
      animation: none !important;
      transition: none !important;
    }
  }
  @container (max-width:480px) {
    .board {
      padding: 1em;
      font-size: 11px;
    }
  }
  .sequence {
    font-size: clamp(10.5px, 1.77cqw, 13px);
    position: relative;
    margin: 0 0 0 2.6em;
  }
  .participants {
    display: grid;
    grid-template-columns: repeat(6, 1fr);
    height: 3em;
  }
  .actor {
    display: flex;
    justify-content: center;
  }
  .actor:after {
    content: "";
    position: absolute;
    top: 2em;
    bottom: 0;
    border-left: 1px dashed #4c4c53;
  }
  .actor b {
    background: #232327;
    height: 2em;
    display: flex;
    align-items: center;
    gap: 0.35em;
    border-radius: 0.5em;
    box-shadow: 0 2px 5px #0002;
    padding: 0 0.6em;
    font-size: 0.91em;
  }
  .parallel {
    position: absolute;
    top: 10.4em;
    left: 21.5%;
    width: 57%;
    height: 12.8em;
    border: 1px solid var(--line);
    border-radius: 0.7em;
  }
  .parallel span {
    position: absolute;
    top: -0.6em;
    left: 0.4em;
    font-size: 0.81em;
    background: #303035;
    color: var(--dim);
    padding: 0 0.4em;
    border-radius: 0.3em;
  }
  .message {
    position: relative;
    display: block;
    width: 100%;
    height: 3.25em;
    outline-offset: -1px;
  }
  .message:nth-of-type(2) {
    margin-bottom: 1em;
  }
  .time {
    position: absolute;
    left: -2.55em;
    top: 0.77em;
    font-variant-numeric: tabular-nums;
  }
  .caption {
    position: absolute;
    left: calc((var(--from) + var(--to)) / 2);
    transform: translateX(-50%);
    top: 0.4em;
    background: color-mix(in srgb, var(--accent) 12%, var(--bg));
    color: var(--accent);
    font-size: 0.92em;
    white-space: nowrap;
    padding: 0.15em 0.45em;
    border-radius: 0.35em;
  }
  .link {
    position: absolute;
    left: var(--from);
    width: calc(var(--to) - var(--from));
    top: 2.12em;
    border-bottom: 1px solid var(--accent);
  }
  .link:after {
    content: "";
    position: absolute;
    right: 0;
    top: -3px;
    border: solid transparent;
    border-width: 3.5px 0 3.5px 5px;
    border-left-color: var(--accent);
  }
  .link:before {
    content: "";
    position: absolute;
    left: -2px;
    top: -0.85em;
    height: 1.65em;
    width: 4px;
    background: color-mix(in srgb, var(--accent) 36%, var(--bg));
    border-radius: 3px;
  }
  .return .link {
    transform: scaleX(-1);
    border-bottom-style: dashed;
  }
  .self .link {
    width: 1.65em;
    height: 1.65em;
    top: 0.6em;
    border: 1px solid var(--accent);
    border-left: none;
    border-radius: 0 0.5em 0.5em 0;
  }
  .self .link:after {
    top: auto;
    bottom: -4px;
    left: 0;
    right: auto;
    transform: rotate(180deg);
  }
  .self .link:before {
    top: 0;
  }
  .self .caption {
    left: calc(var(--from) + 2.25em);
    top: 0.7em;
    transform: none;
  }
  .message:hover,
  .message[aria-pressed="true"] {
    background: #ffffff08;
  }
  .message[aria-pressed="true"] .caption {
    outline: 1px solid var(--accent);
  }
  .mobile {
    display: none;
  }
  @container (max-width:525px) {
    .sequence {
      margin: 0;
    }
    .participants,
    .parallel,
    .link {
      display: none;
    }
    .mobile {
      display: block;
    }
    .time {
      left: auto;
      right: 0.6em;
    }
    .message {
      height: auto;
      text-align: left;
      margin: 0.45em 0 !important;
      padding: 0.6em 0.8em;
      background: #25252a;
      border-left: 2px solid var(--accent);
    }
    .message .caption,
    .message.self .caption {
      position: static;
      display: inline-block;
      transform: none;
      margin-top: 0.2em;
      font-size: 1.08em;
    }
  }
}
`;f("g",Object.freeze(Object.defineProperty({__proto__:null,default:je},Symbol.toStringTag,{value:"Module"})));const b=[["Planning","#6cabff",15,26,[1,4,8]],["Calling tool","#59b6dc",39,26,[2,5]],["Reading results","#57ccb6",63,26,[3,6,0]],["Writing answer","#ff6ca6",87,26,[7]],["Recalling memory","#a189ff",15,57,[0]],["Waiting for you","#f7bd59",39,57,[1]],["Running tests","#b5db77",63,57,[3,9]],["Done","#66d88d",87,57,[]],["Delegating","#f89a58",39,88,[1]],["Fixing error","#f18279",63,88,[6]]],X=[[0,1,27,26],[1,2,51,26],[2,3,75,26],[3,7,87,41.5],[0,4,13,41.5,"M13 26V57"],[4,0,17,41.5,"M17 57V26"],[1,5,37,41.5,"M37 26V57"],[5,1,41,41.5,"M41 57V26"],[2,6,63,41.5],[6,9,65,72.5,"M65 57V88"],[9,6,61,72.5,"M61 88V57"],[2,0,39,6,"M63 26V8Q63 6 62 6H16Q15 6 15 8V26"],[0,8,27,64,"M15 26H27V86Q27 88 28 88H39"],[8,1,51,60,"M39 88H50Q51 88 51 86V26H39"],[6,3,75,46,"M63 57H74Q75 57 75 55V26H87"]];function we(){const[t,n]=u.useState([0,4,0]),[s,m]=u.useState(-1),p=t[t.length-1],l=b[p][4],d=(a,i)=>t.filter((r,c)=>r===i&&t[c-1]===a).length,o=a=>{n(a===void 0?[0]:[...t,a]),m(-1)};return e.jsxs("div",{className:"diagram-state-machine",children:[e.jsx("style",{children:ke}),e.jsxs("div",{className:"board",children:[e.jsxs("div",{className:"title",children:[e.jsx(z,{size:15,color:"#55adff"}),e.jsx("b",{children:"Atlas"}),e.jsx("small",{children:"Claude Opus 5.5"}),e.jsxs("small",{className:"push",children:[t.length-1," transitions"]}),e.jsx("button",{type:"button",className:"advance",onClick:()=>o(l[0]),title:l.length?"Go to "+b[l[0]][0]:"Restart",children:l.length?e.jsxs(e.Fragment,{children:[p===5?"Approve":"Running"," · ",b[p][0]," ",e.jsx($,{size:13})]}):e.jsxs(e.Fragment,{children:["Restart ",e.jsx(H,{size:13})]})})]}),e.jsxs("div",{className:"scene",children:[e.jsxs("svg",{className:"wires",viewBox:"0 0 100 100",preserveAspectRatio:"none","aria-hidden":"true",children:[e.jsx("path",{d:"M1 26H15",stroke:"#919199",vectorEffect:"non-scaling-stroke"}),X.map(([a,i,,,r])=>e.jsx("path",{d:r||"M"+b[a][2]+" "+b[a][3]+"L"+b[i][2]+" "+b[i][3],stroke:d(a,i)?"#64aeef":s===a||s===i?"#a7a8ae":"#55565e",vectorEffect:"non-scaling-stroke",fill:"none",strokeWidth:d(a,i)?1.5:1},a+"-"+i))]}),e.jsx("i",{className:"entry"}),X.map(([a,i,r,c])=>e.jsxs("span",{style:{left:r+"%",top:c+"%",color:d(a,i)?"var(--blue)":void 0},className:"count",children:[d(a,i),"×"]},a+"-"+i)),b.map(([a,i,r,c],x)=>{const h=t.filter(w=>w===x).length;return e.jsxs("button",{type:"button",style:{left:r+"%",top:c+"%"},className:"state","aria-pressed":s===x,"aria-current":p===x?"step":void 0,onClick:()=>m(x===s?-1:x),children:[e.jsxs("div",{children:[e.jsx("i",{style:{color:i}}),e.jsx("b",{children:a})]}),e.jsx("small",{children:h?h+"× · "+h*(x===4?3:2)+"s":"Not reached"})]},a)})]}),s>=0&&e.jsxs("div",{className:"summary",children:[e.jsxs("div",{children:[e.jsx("b",{children:b[s][0]}),e.jsx("br",{}),e.jsx("small",{children:b[s][4].length?"Next · "+b[s][4].map(a=>b[a][0]).join(" / "):"Run finished"})]}),l.includes(s)&&e.jsx("button",{type:"button",className:"advance",onClick:()=>o(s),children:"Move here"}),e.jsx("button",{type:"button","aria-label":"Close details",onClick:()=>m(-1),children:e.jsx(N,{size:15})})]})]})]})}const ke=`.diagram-state-machine {
  width: 100%;
  max-width: 730px;
  margin: auto;
  container-type: inline-size;
  --bg: #1d1d20;
  --dim: #a2a2aa;
  --fg: #f0f0f3;
  --line: #37373e;
  --blue: #65baff;
  color: var(--fg);
  font:
    500 12px/1.4 "Inter Variable",
    Inter,
    system-ui,
    sans-serif;
  letter-spacing: -0.02em;
  text-align: left;
  * {
    box-sizing: border-box;
  }
  .board {
    background: var(--bg);
    border: 1px solid #29292d;
    padding: 1.45em;
    border-radius: 14px;
  }
  .title {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.65em;
    margin-bottom: 1em;
  }
  .push {
    margin-left: auto;
  }
  b {
    font-weight: 620;
  }
  small {
    font-size: 0.92em;
    color: var(--dim);
  }
  button {
    font: inherit;
    letter-spacing: inherit;
    color: inherit;
    background: none;
    border: 0;
    padding: 0;
    cursor: pointer;
    border-radius: 0.55em;
  }
  button:focus-visible {
    outline: 2px solid var(--blue);
    outline-offset: 2px;
  }
  .summary {
    display: flex;
    align-items: center;
    gap: 0.75em;
    padding-top: 0.8em;
    border-top: 1px solid var(--line);
    margin-top: 1em;
    color: #c6c6ce;
  }
  .summary button {
    margin-left: auto;
    display: flex;
  }
  .summary b {
    color: var(--fg);
  }
  .scene {
    position: relative;
  }
  .wires {
    position: absolute;
    inset: 0;
    height: 100%;
    width: 100%;
    pointer-events: none;
  }
  @media (prefers-reduced-motion: reduce) {
    * {
      animation: none !important;
      transition: none !important;
    }
  }
  @container (max-width:480px) {
    .board {
      padding: 1em;
      font-size: 11px;
    }
  }
  max-width: 710px;
  .advance {
    display: flex;
    align-items: center;
    gap: 0.25em;
    background: #263548;
    color: #81bfff;
    padding: 0.36em 0.65em;
    font-size: 0.94em;
  }
  .advance:hover {
    background: #31435b;
  }
  .scene {
    height: clamp(310px, 49cqw, 370px);
    font-size: clamp(10px, 1.82cqw, 12px);
  }
  .state,
  .count,
  .entry {
    position: absolute;
    transform: translate(-50%, -50%);
  }
  .entry {
    width: 0.85em;
    height: 0.85em;
    top: 26%;
    left: 1%;
    border-radius: 50%;
    background: #96969b;
  }
  .state {
    width: 19%;
    height: 17%;
    text-align: left;
    background: #2b2b2f;
    border: 1px solid #333438;
    box-shadow: 0 3px 6px #0003;
    border-radius: 0.7em;
    padding: 0 0.7em;
  }
  .state[aria-current="step"] {
    background: linear-gradient(125deg, #263854, #2b2d35);
    border-color: #467db5;
    box-shadow: 0 0 20px #389bff18;
  }
  .state:hover,
  .state[aria-pressed="true"] {
    border-color: #898d9a;
  }
  .state div {
    display: flex;
    gap: 0.5em;
    align-items: center;
  }
  .state i {
    width: 0.5em;
    height: 0.5em;
    border: 1px solid;
    border-radius: 50%;
    flex-shrink: 0;
  }
  .state b {
    font-size: 0.92em;
    font-weight: 550;
  }
  .state small {
    display: block;
    margin: 0.45em 0 0 1em;
    font-size: 0.87em;
  }
  .state[aria-current="step"] small {
    color: #74bcff;
  }
  .count {
    font-size: 0.76em;
    color: #909098;
    background: #303036;
    padding: 0.14em 0.32em;
    border-radius: 0.6em;
    font-variant-numeric: tabular-nums;
  }
  @container (max-width:525px) {
    .scene {
      height: 355px;
    }
    .state {
      padding: 0.4em;
      text-align: center;
      width: 21%;
      height: 19%;
    }
    .state div {
      display: block;
      line-height: 1.16;
    }
    .state i {
      display: none;
    }
    .state small {
      margin: 0.55em 0 0;
      font-size: 0.95em;
    }
    .state b {
      font-size: 1em;
    }
    .count {
      font-size: 0.78em; padding-inline:.1em;
    }
    .count:nth-of-type(-n + 3),.count:nth-of-type(n + 13) {
      display: none;
    }
    .state:nth-of-type(9) b {
      font-size: 0.93em;
    }
    .state:nth-of-type(5) b {
      font-size: 0.93em;
    }
  }
}
`;f("h",Object.freeze(Object.defineProperty({__proto__:null,default:we},Symbol.toStringTag,{value:"Module"})))})}}));
