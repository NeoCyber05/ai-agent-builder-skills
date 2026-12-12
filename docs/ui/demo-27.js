System.register(["./runtime.js"],(function(W,$){"use strict";var y,e,j,N,C,z,S,A,R,M,T,v,O,F,E,U;return{setters:[f=>{y=f.r,e=f.j,j=f.g,N=f.L,C=f.I,z=f.h,S=f.F,A=f.U,R=f.S,M=f.C,T=f.i,v=f.X,O=f.l,F=f.R,E=f.b,U=f.o}],execute:(function(){function f(){const[a,h]=y.useState({}),s=(r,i)=>h(n=>({...n,[r]:i})),w=r=>s("notice",r),c=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function b(r,i=0){const n=c[i%c.length];return e.jsx("span",{"aria-hidden":!0,className:"mark",style:{color:n,background:n+"21"},children:r.slice(0,1).toUpperCase()})}function m(r,i=0){return e.jsx("div",{className:"rail",children:e.jsx("span",{style:{width:r+"%",background:c[i%c.length]}})})}function u(r,i="tab"){return e.jsx("div",{className:"row wrap",style:{gap:2},children:r.split("|").map((n,t)=>e.jsx("button",{"aria-pressed":(a[i]||0)===t,className:(a[i]||0)===t?"active":"ghost",onClick:()=>s(i,t),children:n},n))})}function x(r=1,i=165){return e.jsxs("svg",{width:"100%",height:i,viewBox:"0 0 600 180",preserveAspectRatio:"none",role:"img","aria-label":"Weekly trend",children:[[30,75,120,165].map(n=>e.jsx("path",{d:"M0 "+n+"H600",stroke:"var(--line)",strokeWidth:".7"},n)),Array.from({length:r},(n,t)=>{let o=Array.from({length:13},(l,p)=>[p*50,Math.min(170,Math.max(8,(r===1?148:46+t*27)-p*(r===1?9:1.7)+Math.sin(p*.84+t*2)*12+Math.cos(p*2.1)*5+(a.tab||0)*Math.cos(p)*8))].join(",")).join(" ");return e.jsxs("g",{children:[e.jsx("polygon",{points:"0,180 "+o+" 600,180",fill:c[t],opacity:r===1?.08:.025}),e.jsx("polyline",{points:o,stroke:c[t],strokeWidth:"1.55",fill:"none"})]},t)})]})}function g(r){return e.jsx("div",{className:"grid",style:{"--unit":"110px"},children:r.split("|").map((i,n)=>{let[t,o,l]=i.split(":");return e.jsxs("div",{className:"box",children:[e.jsx("small",{children:t}),e.jsxs("div",{className:"row wrap",children:[e.jsx("h2",{children:o}),e.jsx("small",{style:{color:l?.startsWith("-")?"var(--red)":"var(--green)"},children:l})]})]},t)})})}a.selected,a.tab;const d=[..."Sonnet 5.5|Opus 5.5|GPT-6|Gemini 3 Pro|Haiku 5.5".split("|"),...a.added||[]];return e.jsxs("div",{className:"workspace-agent-analytics",children:[e.jsx("style",{children:`.workspace-agent-analytics{
& , & *{box-sizing:border-box;min-width:0}
container-type:inline-size;display:block;width:100%;font:500 12px/1.5 'Inter Variable',Inter,system-ui,sans-serif;letter-spacing:-.02em;text-align:left;
--back:#0f0f11;--page:#151517;--tile:#1e1e21;--high:#27272a;--line:#313135;--ink:#ededee;--sub:#acacb4;--blue:#52aeff;--green:#4ed698;--orange:#ffb543;--red:#ff7467;
color-scheme:dark;background:var(--back);color:var(--ink);border-radius:10px;overflow:hidden;
& :is(p,h1,h2,h3,h4){margin:0}
& :is(button,input,select,textarea){font:inherit;letter-spacing:inherit;color:inherit;background:var(--high);border:0;padding:6px 9px;border-radius:6px;max-width:100%}
& :is(button,select){cursor:pointer}
& button{display:inline-flex;justify-content:center;align-items:center;gap:6px;line-height:1.35;transition:filter .18s}
& button:hover{filter:brightness(1.24);background-color:var(--line)}
& button:disabled{opacity:.55;cursor:default}
& :focus-visible{outline:2px solid var(--blue);outline-offset:-1px}
& svg{flex-shrink:0}
& .frame{display:flex;gap:3px;height:clamp(610px,63cqw,850px);padding:5px;position:relative;overflow:hidden;font-size:clamp(12px,1.14cqw,14px);font-variant-numeric:tabular-nums}
& .body,& .side,& .details{overflow:auto;scrollbar-width:thin;scrollbar-color:var(--line) transparent;padding:15px;border-radius:9px}
& .body{background:var(--page);flex:1}
& .body>.bar:first-child>b:first-child,& .body>.between:first-child>b:first-child{font-size:1.18em;letter-spacing:-.025em}
& .side button.active{font-weight:650}
& .side input{margin:5px 0 8px;background:var(--tile)}
& .side .ghost:hover{color:var(--ink)}
& .frame :is(input,textarea)::placeholder{color:var(--sub)}
& .frame b{font-weight:630}
& .details h3{margin-top:16px}
& .details .box.soft{line-height:1.65}
& .frame p{line-height:1.6}
& .frame .tag{font-weight:550}
& .list>.item{border-radius:4px}
& .frame :is(button,input,select,textarea){outline-offset:2px}

& .details{background:var(--tile);width:27%;flex-shrink:0}
& .side{width:18%;padding:7px;display:flex;flex-direction:column;gap:3px}
& .side button{justify-content:flex-start;width:100%;text-align:left}
& .side.compact{width:40px;padding:4px}
& .side.compact button{justify-content:center}
& .side.compact :is(span,small,input){display:none}
& .row,& .bar,& .between{display:flex;align-items:center;gap:9px}
& .bar,& .between{flex-wrap:wrap;justify-content:space-between}
& .bar{margin-bottom:17px}
& .wrap{flex-wrap:wrap}
& .stack{display:flex;flex-direction:column;gap:10px}
& .fill{flex:1}
& .grid{display:grid;gap:9px;grid-template-columns:repeat(auto-fit,minmax(min(100%,var(--unit,160px)),1fr))}
& .box,& .list{background:var(--tile);border-radius:10px;padding:14px}
& .list{padding:4px 12px}
& .item{display:flex;width:100%;justify-content:flex-start;text-align:left;align-items:center;gap:10px;padding:11px 7px;border-radius:6px;background:transparent}
& .list>.item+.item{border-top:1px solid color-mix(in srgb,var(--line) 45%, transparent)}
& .soft,& .active{color:var(--ink);background:var(--high)}
& .ghost{background:transparent;color:var(--sub)}
& .primary{background:var(--ink);color:var(--back);font-weight:650}
& .primary:hover{background:var(--ink);filter:brightness(.88)}
& .tag{padding:2px 6px;border-radius:4px;display:inline-block;font-size:.9em;background:color-mix(in srgb,currentColor 12%,transparent)}
& .label,& small,& .sub{color:var(--sub)}
& small{display:block;font-size:.94em;font-weight:460}
& h1{font-size:1.85em;font-weight:600;line-height:1.25;letter-spacing:-.045em}
& h2{font-size:1.4em;font-weight:600;letter-spacing:-.03em}
& h3{font-size:1.11em;font-weight:640;margin:22px 0 9px}
& .rail{height:5px;background:var(--line);border-radius:5px;overflow:hidden;display:flex}
& .mark{display:inline-grid;place-items:center;flex-shrink:0;font-weight:700;width:2.1em;height:2.1em;border-radius:7px;letter-spacing:0}
& .toggle{width:27px;height:15px;padding:2px;border-radius:20px;justify-content:flex-start;background:var(--line);flex-shrink:0}
& .toggle:before{content:'';width:11px;height:11px;border-radius:50%;background:white;box-shadow:0 1px 3px #0004}
& .toggle[aria-checked=true]{background:#177acd;justify-content:flex-end}
& .center{max-width:680px;margin:3cqw auto}
& .pop{position:absolute;inset:0;display:grid;place-items:center;padding:18px;background:#08080a99;z-index:10}
& .pop>.box{width:min(375px,100%);padding:22px;border:1px solid var(--line);max-height:100%;overflow:auto;box-shadow:0 10px 80px #0005}
& .toast{position:absolute;bottom:20px;left:50%;transform:translateX(-50%);background:var(--ink);color:var(--back);box-shadow:0 4px 22px #0005;z-index:20}
& .dots{background-image:radial-gradient(var(--line) .7px,transparent .8px);background-size:16px 16px}
& .only-small{display:none}
@container(max-width:850px){& .side:not(.compact){width:150px}& .frame{height:640px}& .details{width:29%}}
@container(max-width:760px){& .side:not(.compact),& .side.compact{display:none}& .only-small{display:inline-flex}& .frame{flex-wrap:wrap;height:auto;min-height:575px;max-height:750px;overflow:auto;align-content:flex-start}& .details,& .body{width:100%;flex:1 0 100%;overflow:visible;padding:12px}& .body{min-height:400px}& .body:last-of-type{flex-grow:1}& .grid{--unit:135px!important}& .item{gap:6px}& .wide{overflow:auto}& .wide>*{min-width:540px}& .hide-small{display:none}}
}[data-theme=light] .workspace-agent-analytics{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:r=>{r.key==="Escape"&&h(i=>({...i,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(a.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>s("compact",!(a.compact??!1)),children:[e.jsx(j,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Northwind ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:a.navSearch||"",onChange:r=>s("navSearch",r.target.value)}),"Overview|Agents|Executions|Workflows|Runs|Workload|Guardrails|Releases".split("|").map((r,i)=>{const n=[N,C,z,S,A,R,M][i%7];return r.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:r.slice(1)},r):r.toLowerCase().includes((a.navSearch||"").toLowerCase())?e.jsxs("button",{title:r,className:(a.nav||"Agents")===r?"active":"ghost",onClick:()=>s("nav",r==="Agents"?null:r),children:[e.jsx(n,{size:14}),e.jsx("span",{children:r})]},r):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>s("nav","Alex Morgan"),children:[e.jsx(T,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsxs("section",{className:"body ",children:[e.jsxs("div",{className:"bar",children:[e.jsx("b",{children:"Support Copilot"}),u("Last 7d|Last 14d|Last 30d")]}),e.jsxs("div",{className:"stack ",children:[g("Agent runs:12.4k:+8%|Success rate:94.9%:+1.1%|Tokens used:48.3M:+2.9M|Most used:Sonnet 5.5"),e.jsxs("div",{className:"box fill",children:[e.jsx("small",{children:"Tokens by model"}),e.jsx("h1",{children:"48,300,000"}),x(5,200),e.jsxs("div",{className:"between",children:[e.jsx("small",{children:"Nov 1"}),e.jsx("small",{children:"Today"})]})]}),e.jsx("div",{className:"between",children:e.jsx("h3",{children:"Models"})}),e.jsx("div",{className:"list",children:d.map((r,i)=>e.jsxs("button",{className:"item "+(a.selected===i?"active":""),onClick:()=>{s("selected",i),w(r+" · "+(80-i*9)+" runs in this period")},children:[b(r,i),e.jsx("span",{className:"fill",children:r}),e.jsx("div",{className:"fill",children:m(91-i*13,i)}),(15-i*2.3).toFixed(1),"M · ",97-i,"% · $",842-i*138]},r))})]})]}),a.nav&&e.jsx("div",{className:"pop",onClick:()=>s("nav",null),children:e.jsxs("div",{className:"box stack",onClick:r=>r.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:a.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>s("nav",null),children:e.jsx(v,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Northwind ·"," ",a.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>h({}),children:"Return to Agents"})]})}),a.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>w(null),children:[a.notice,e.jsx(v,{size:12})]})]})]})}W("a",Object.freeze(Object.defineProperty({__proto__:null,default:f},Symbol.toStringTag,{value:"Module"})));function G(){const[a,h]=y.useState({}),s=(l,p)=>h(k=>({...k,[l]:p})),w=l=>s("notice",l),c=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function b(l,p=0){return e.jsx("span",{className:"tag",style:{color:c[p%c.length]},children:l})}function m(l,p=0){return e.jsx("div",{className:"rail",children:e.jsx("span",{style:{width:l+"%",background:c[p%c.length]}})})}const u=a.selected||0;a.tab;const x=[..."Incident lead|Fix writer|Error tracker|Code reader|Database|Deploy".split("|"),...a.added||[]],g=x[u],d=[[13,60],[39,60],[13,190],[39,190],[65,190],[87,60]],r=[[0,1],[0,2],[2,3],[3,4],[1,5],[4,5]],i=["Inspect latency","Draft index migration","Trace error #4821","Locate slow query","Check missing index","Wait for approval"],n=["Investigating","Proposed","Traced","Found","Blocked","Pending"],t=l=>a.running?"Running":a.done?"Done":a["fixed"+x[l]]?"Approved":n[l]||"Action",o=l=>["Done","Connected","Approved","Found","Traced","Action"].includes(t(l))?"var(--green)":["Needs you","Set up","Pending","Blocked","Failed"].includes(t(l))?"var(--orange)":t(l)==="Queued"?"var(--sub)":c[l%c.length];return e.jsxs("div",{className:"workspace-agent-investigation",children:[e.jsx("style",{children:`.workspace-agent-investigation{
& , & *{box-sizing:border-box;min-width:0}
container-type:inline-size;display:block;width:100%;font:500 12px/1.5 'Inter Variable',Inter,system-ui,sans-serif;letter-spacing:-.02em;text-align:left;
--back:#0f0f11;--page:#151517;--tile:#1e1e21;--high:#27272a;--line:#313135;--ink:#ededee;--sub:#acacb4;--blue:#52aeff;--green:#4ed698;--orange:#ffb543;--red:#ff7467;
color-scheme:dark;background:var(--back);color:var(--ink);border-radius:10px;overflow:hidden;
& :is(p,h1,h2,h3,h4){margin:0}
& :is(button,input,select,textarea){font:inherit;letter-spacing:inherit;color:inherit;background:var(--high);border:0;padding:6px 9px;border-radius:6px;max-width:100%}
& :is(button,select){cursor:pointer}
& button{display:inline-flex;justify-content:center;align-items:center;gap:6px;line-height:1.35;transition:filter .18s}
& button:hover{filter:brightness(1.24);background-color:var(--line)}
& button:disabled{opacity:.55;cursor:default}
& :focus-visible{outline:2px solid var(--blue);outline-offset:-1px}
& svg{flex-shrink:0}
& .frame{display:flex;gap:3px;height:clamp(610px,63cqw,850px);padding:5px;position:relative;overflow:hidden;font-size:clamp(12px,1.14cqw,14px);font-variant-numeric:tabular-nums}
& .body,& .side,& .details{overflow:auto;scrollbar-width:thin;scrollbar-color:var(--line) transparent;padding:15px;border-radius:9px}
& .body{background:var(--page);flex:1}
& .body>.bar:first-child>b:first-child,& .body>.between:first-child>b:first-child{font-size:1.18em;letter-spacing:-.025em}
& .side button.active{font-weight:650}
& .side input{margin:5px 0 8px;background:var(--tile)}
& .side .ghost:hover{color:var(--ink)}
& .frame :is(input,textarea)::placeholder{color:var(--sub)}
& .frame b{font-weight:630}
& .details h3{margin-top:16px}
& .details .box.soft{line-height:1.65}
& .frame p{line-height:1.6}
& .frame .tag{font-weight:550}
& .list>.item{border-radius:4px}
& .frame :is(button,input,select,textarea){outline-offset:2px}

& .details{background:var(--tile);width:27%;flex-shrink:0}
& .side{width:18%;padding:7px;display:flex;flex-direction:column;gap:3px}
& .side button{justify-content:flex-start;width:100%;text-align:left}
& .side.compact{width:40px;padding:4px}
& .side.compact button{justify-content:center}
& .side.compact :is(span,small,input){display:none}
& .row,& .bar,& .between{display:flex;align-items:center;gap:9px}
& .bar,& .between{flex-wrap:wrap;justify-content:space-between}
& .bar{margin-bottom:17px}
& .wrap{flex-wrap:wrap}
& .stack{display:flex;flex-direction:column;gap:10px}
& .fill{flex:1}
& .grid{display:grid;gap:9px;grid-template-columns:repeat(auto-fit,minmax(min(100%,var(--unit,160px)),1fr))}
& .box,& .list{background:var(--tile);border-radius:10px;padding:14px}
& .list{padding:4px 12px}
& .item{display:flex;width:100%;justify-content:flex-start;text-align:left;align-items:center;gap:10px;padding:11px 7px;border-radius:6px;background:transparent}
& .list>.item+.item{border-top:1px solid color-mix(in srgb,var(--line) 45%, transparent)}
& .soft,& .active{color:var(--ink);background:var(--high)}
& .ghost{background:transparent;color:var(--sub)}
& .primary{background:var(--ink);color:var(--back);font-weight:650}
& .primary:hover{background:var(--ink);filter:brightness(.88)}
& .tag{padding:2px 6px;border-radius:4px;display:inline-block;font-size:.9em;background:color-mix(in srgb,currentColor 12%,transparent)}
& .label,& small,& .sub{color:var(--sub)}
& small{display:block;font-size:.94em;font-weight:460}
& h1{font-size:1.85em;font-weight:600;line-height:1.25;letter-spacing:-.045em}
& h2{font-size:1.4em;font-weight:600;letter-spacing:-.03em}
& h3{font-size:1.11em;font-weight:640;margin:22px 0 9px}
& .rail{height:5px;background:var(--line);border-radius:5px;overflow:hidden;display:flex}
& .mark{display:inline-grid;place-items:center;flex-shrink:0;font-weight:700;width:2.1em;height:2.1em;border-radius:7px;letter-spacing:0}
& .toggle{width:27px;height:15px;padding:2px;border-radius:20px;justify-content:flex-start;background:var(--line);flex-shrink:0}
& .toggle:before{content:'';width:11px;height:11px;border-radius:50%;background:white;box-shadow:0 1px 3px #0004}
& .toggle[aria-checked=true]{background:#177acd;justify-content:flex-end}
& .center{max-width:680px;margin:3cqw auto}
& .pop{position:absolute;inset:0;display:grid;place-items:center;padding:18px;background:#08080a99;z-index:10}
& .pop>.box{width:min(375px,100%);padding:22px;border:1px solid var(--line);max-height:100%;overflow:auto;box-shadow:0 10px 80px #0005}
& .toast{position:absolute;bottom:20px;left:50%;transform:translateX(-50%);background:var(--ink);color:var(--back);box-shadow:0 4px 22px #0005;z-index:20}
& .dots{background-image:radial-gradient(var(--line) .7px,transparent .8px);background-size:16px 16px}
& .only-small{display:none}
@container(max-width:850px){& .side:not(.compact){width:150px}& .frame{height:640px}& .details{width:29%}}
@container(max-width:760px){& .side:not(.compact),& .side.compact{display:none}& .only-small{display:inline-flex}& .frame{flex-wrap:wrap;height:auto;min-height:575px;max-height:750px;overflow:auto;align-content:flex-start}& .details,& .body{width:100%;flex:1 0 100%;overflow:visible;padding:12px}& .body{min-height:400px}& .body:last-of-type{flex-grow:1}& .grid{--unit:135px!important}& .item{gap:6px}& .wide{overflow:auto}& .wide>*{min-width:540px}& .hide-small{display:none}}
& .details{order:-1;width:26%}& .side{order:-2}
& .canvas-scroll{overflow:auto;flex:none;margin:auto 0;scrollbar-width:thin;scrollbar-color:var(--line) transparent}
& .flow{position:relative;isolation:isolate;margin:0 auto}
& .flow svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible;z-index:-1}
& .flow .node{position:absolute;transform:translate(-50%,-50%);display:grid;justify-content:stretch;text-align:left;gap:4px;background:var(--tile);box-shadow:0 3px 8px #0002,inset 0 1px #ffffff08;border:1px solid var(--line);border-radius:9px;height:74px;padding:9px 10px}
& .flow .node:hover{background:var(--high)}
& .flow .node[aria-pressed=true]{border-color:var(--blue);box-shadow:0 0 0 3px #2687ff1f}
& .node strong,& .node small{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
& .node .led{width:6px;height:6px;background:currentColor;box-shadow:0 0 7px currentColor;flex:none;border-radius:50%}
& .node small{font-size:max(10px,.85em)}
& .node .type{font-weight:650;font-size:.77em;letter-spacing:.04em;text-transform:uppercase}
& .trail{border-top:1px solid var(--line);border-radius:8px;background:var(--tile);padding:13px 16px;gap:8px}
& .trail input{background:var(--page);border:1px solid var(--line)}
& .trail .item{padding-block:4px}
& .running path{stroke-dasharray:6 5;animation:routeFlow 1s linear infinite}
@keyframes routeFlow{to{stroke-dashoffset:-22}}
@media(prefers-reduced-motion:reduce){& .running path{animation:none}}
@container(max-width:760px){& .canvas-scroll{max-width:100%}& .details{width:100%;order:1}}
}[data-theme=light] .workspace-agent-investigation{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:l=>{l.key==="Escape"&&h(p=>({...p,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(a.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>s("compact",!(a.compact??!1)),children:[e.jsx(j,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Northwind ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:a.navSearch||"",onChange:l=>s("navSearch",l.target.value)}),"Overview|Agents|Executions|Workflows|Runs|Workload|Guardrails|Releases".split("|").map((l,p)=>{const k=[N,C,z,S,A,R,M][p%7];return l.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:l.slice(1)},l):l.toLowerCase().includes((a.navSearch||"").toLowerCase())?e.jsxs("button",{title:l,className:(a.nav||"Investigation")===l?"active":"ghost",onClick:()=>s("nav",l==="Investigation"?null:l),children:[e.jsx(k,{size:14}),e.jsx("span",{children:l})]},l):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>s("nav","Alex Morgan"),children:[e.jsx(T,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsxs("section",{className:"body dots stack",children:[e.jsxs("div",{className:"between",children:[e.jsx("b",{children:"Latency spike"}),e.jsxs("div",{className:"row",children:[e.jsx("button",{"aria-label":"Zoom out",onClick:()=>s("zoom",Math.max(65,(a.zoom||100)-10)),children:"−"}),e.jsx("button",{"aria-label":"Zoom in",onClick:()=>s("zoom",Math.min(120,(a.zoom||100)+10)),children:"+"}),e.jsx("button",{className:"primary",onClick:()=>{s("running",!0),s("done",!1),setTimeout(()=>{s("running",!1),s("done",!0)},1800)},disabled:a.running,children:a.running?"Running…":"Replay"})]})]}),e.jsx("div",{className:"canvas-scroll",children:e.jsxs("div",{className:"flow "+(a.running?"running":""),style:{width:"100%",minWidth:640,height:262,zoom:(a.zoom||100)/100},children:[e.jsx("svg",{viewBox:"0 0 1000 262",preserveAspectRatio:"none","aria-hidden":"true",children:r.map(([l,p])=>{const[k,I]=d[l],[_,D]=d[p],P=k*10,L=_*10,q=u===l||u===p,Z="M"+P+" "+I+" C"+(P+L)/2+" "+I+" "+(P+L)/2+" "+D+" "+L+" "+D;return e.jsx("path",{d:Z,fill:"none",stroke:a.done?"var(--green)":q?o(p):"var(--sub)",strokeOpacity:q?.75:.48,strokeWidth:q?1.6:1.15,vectorEffect:"non-scaling-stroke"},l+"-"+p)})}),x.map((l,p)=>e.jsxs("button",{"aria-pressed":u===p,className:"node",title:l+" · "+(a[l]||i[p]||"Configure this step"),style:{left:d[p][0]+"%",top:d[p][1],width:"21%"},onClick:()=>s("selected",p),children:[e.jsxs("div",{className:"row type",style:{color:o(p),gap:6},children:[e.jsx("span",{className:"led"}),t(p)]}),e.jsx("strong",{children:l}),e.jsx("small",{children:a[l]||i[p]||"Configure this step"})]},p))]})}),e.jsxs("div",{className:"trail stack",children:[e.jsxs("div",{className:"between",children:[e.jsx("b",{children:"Incident report"}),e.jsxs("small",{children:[g," · ",t(u)]})]}),e.jsxs("div",{className:"row",children:[e.jsx("input",{className:"fill","aria-label":"Step instructions",placeholder:i[u]||"Step instructions",value:a[g]||"",onChange:l=>s(g,l.target.value)}),e.jsx("button",{onClick:()=>s("fixed"+g,!0),children:a["fixed"+g]?"Approved":"Approve"})]}),e.jsxs("div",{className:"grid",children:[e.jsxs("div",{className:"stack",children:[e.jsx("h3",{children:"Findings"}),e.jsx("p",{children:"Queries on the orders table now scan every row. Add an index on customer_id and compare p95 again."}),[2,3,4].map(l=>e.jsxs("div",{className:"between",children:[x[l],b(t(l),l)]},l))]}),e.jsxs("div",{className:"stack",children:[e.jsx("h3",{children:"Context by agent"}),e.jsx("h2",{children:"56.0k tokens"}),x.slice(0,4).map((l,p)=>e.jsxs("div",{children:[e.jsxs("small",{children:[l," · ",20-p*4,"k"]}),m(84-p*16,p)]},l))]})]})]})]}),a.nav&&e.jsx("div",{className:"pop",onClick:()=>s("nav",null),children:e.jsxs("div",{className:"box stack",onClick:l=>l.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:a.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>s("nav",null),children:e.jsx(v,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Northwind ·"," ",a.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>h({}),children:"Return to Investigation"})]})}),a.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>w(null),children:[a.notice,e.jsx(v,{size:12})]})]})]})}W("b",Object.freeze(Object.defineProperty({__proto__:null,default:G},Symbol.toStringTag,{value:"Module"})));function B(){const[a,h]=y.useState({}),s=(n,t)=>h(o=>({...o,[n]:t})),w=n=>s("notice",n),c=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function b(n,t=0){const o=c[t%c.length];return e.jsx("span",{"aria-hidden":!0,className:"mark",style:{color:o,background:o+"21"},children:n.slice(0,1).toUpperCase()})}function m(n,t="tab"){return e.jsx("div",{className:"row wrap",style:{gap:2},children:n.split("|").map((o,l)=>e.jsx("button",{"aria-pressed":(a[t]||0)===l,className:(a[t]||0)===l?"active":"ghost",onClick:()=>s(t,l),children:o},o))})}function u(n="Search…"){return e.jsx("input",{type:"search",style:{width:175},placeholder:n,"aria-label":n,value:a.query||"",onChange:t=>s("query",t.target.value)})}const x=a.selected||0,g=a.tab||0,d=n=>n.toLowerCase().includes((a.query||"").toLowerCase()),r=[..."Lead with the decision, then the reasons|Works from Vienna, CET|Nothing goes out to clients on Friday afternoon|Prices in euros with the sign after the number|Priya signs off on Northwind launches|Order events use JSON|Prepare the dashboard by 8:30|Deploy only on Tuesdays|Clients call API v1|Scores to one decimal".split("|"),...a.added||[]],i=r[x];return e.jsxs("div",{className:"workspace-agent-memory",children:[e.jsx("style",{children:`.workspace-agent-memory{
& , & *{box-sizing:border-box;min-width:0}
container-type:inline-size;display:block;width:100%;font:500 12px/1.5 'Inter Variable',Inter,system-ui,sans-serif;letter-spacing:-.02em;text-align:left;
--back:#0f0f11;--page:#151517;--tile:#1e1e21;--high:#27272a;--line:#313135;--ink:#ededee;--sub:#acacb4;--blue:#52aeff;--green:#4ed698;--orange:#ffb543;--red:#ff7467;
color-scheme:dark;background:var(--back);color:var(--ink);border-radius:10px;overflow:hidden;
& :is(p,h1,h2,h3,h4){margin:0}
& :is(button,input,select,textarea){font:inherit;letter-spacing:inherit;color:inherit;background:var(--high);border:0;padding:6px 9px;border-radius:6px;max-width:100%}
& :is(button,select){cursor:pointer}
& button{display:inline-flex;justify-content:center;align-items:center;gap:6px;line-height:1.35;transition:filter .18s}
& button:hover{filter:brightness(1.24);background-color:var(--line)}
& button:disabled{opacity:.55;cursor:default}
& :focus-visible{outline:2px solid var(--blue);outline-offset:-1px}
& svg{flex-shrink:0}
& .frame{display:flex;gap:3px;height:clamp(610px,63cqw,850px);padding:5px;position:relative;overflow:hidden;font-size:clamp(12px,1.14cqw,14px);font-variant-numeric:tabular-nums}
& .body,& .side,& .details{overflow:auto;scrollbar-width:thin;scrollbar-color:var(--line) transparent;padding:15px;border-radius:9px}
& .body{background:var(--page);flex:1}
& .body>.bar:first-child>b:first-child,& .body>.between:first-child>b:first-child{font-size:1.18em;letter-spacing:-.025em}
& .side button.active{font-weight:650}
& .side input{margin:5px 0 8px;background:var(--tile)}
& .side .ghost:hover{color:var(--ink)}
& .frame :is(input,textarea)::placeholder{color:var(--sub)}
& .frame b{font-weight:630}
& .details h3{margin-top:16px}
& .details .box.soft{line-height:1.65}
& .frame p{line-height:1.6}
& .frame .tag{font-weight:550}
& .list>.item{border-radius:4px}
& .frame :is(button,input,select,textarea){outline-offset:2px}

& .details{background:var(--tile);width:27%;flex-shrink:0}
& .side{width:18%;padding:7px;display:flex;flex-direction:column;gap:3px}
& .side button{justify-content:flex-start;width:100%;text-align:left}
& .side.compact{width:40px;padding:4px}
& .side.compact button{justify-content:center}
& .side.compact :is(span,small,input){display:none}
& .row,& .bar,& .between{display:flex;align-items:center;gap:9px}
& .bar,& .between{flex-wrap:wrap;justify-content:space-between}
& .bar{margin-bottom:17px}
& .wrap{flex-wrap:wrap}
& .stack{display:flex;flex-direction:column;gap:10px}
& .fill{flex:1}
& .grid{display:grid;gap:9px;grid-template-columns:repeat(auto-fit,minmax(min(100%,var(--unit,160px)),1fr))}
& .box,& .list{background:var(--tile);border-radius:10px;padding:14px}
& .list{padding:4px 12px}
& .item{display:flex;width:100%;justify-content:flex-start;text-align:left;align-items:center;gap:10px;padding:11px 7px;border-radius:6px;background:transparent}
& .list>.item+.item{border-top:1px solid color-mix(in srgb,var(--line) 45%, transparent)}
& .soft,& .active{color:var(--ink);background:var(--high)}
& .ghost{background:transparent;color:var(--sub)}
& .primary{background:var(--ink);color:var(--back);font-weight:650}
& .primary:hover{background:var(--ink);filter:brightness(.88)}
& .tag{padding:2px 6px;border-radius:4px;display:inline-block;font-size:.9em;background:color-mix(in srgb,currentColor 12%,transparent)}
& .label,& small,& .sub{color:var(--sub)}
& small{display:block;font-size:.94em;font-weight:460}
& h1{font-size:1.85em;font-weight:600;line-height:1.25;letter-spacing:-.045em}
& h2{font-size:1.4em;font-weight:600;letter-spacing:-.03em}
& h3{font-size:1.11em;font-weight:640;margin:22px 0 9px}
& .rail{height:5px;background:var(--line);border-radius:5px;overflow:hidden;display:flex}
& .mark{display:inline-grid;place-items:center;flex-shrink:0;font-weight:700;width:2.1em;height:2.1em;border-radius:7px;letter-spacing:0}
& .toggle{width:27px;height:15px;padding:2px;border-radius:20px;justify-content:flex-start;background:var(--line);flex-shrink:0}
& .toggle:before{content:'';width:11px;height:11px;border-radius:50%;background:white;box-shadow:0 1px 3px #0004}
& .toggle[aria-checked=true]{background:#177acd;justify-content:flex-end}
& .center{max-width:680px;margin:3cqw auto}
& .pop{position:absolute;inset:0;display:grid;place-items:center;padding:18px;background:#08080a99;z-index:10}
& .pop>.box{width:min(375px,100%);padding:22px;border:1px solid var(--line);max-height:100%;overflow:auto;box-shadow:0 10px 80px #0005}
& .toast{position:absolute;bottom:20px;left:50%;transform:translateX(-50%);background:var(--ink);color:var(--back);box-shadow:0 4px 22px #0005;z-index:20}
& .dots{background-image:radial-gradient(var(--line) .7px,transparent .8px);background-size:16px 16px}
& .only-small{display:none}
@container(max-width:850px){& .side:not(.compact){width:150px}& .frame{height:640px}& .details{width:29%}}
@container(max-width:760px){& .side:not(.compact),& .side.compact{display:none}& .only-small{display:inline-flex}& .frame{flex-wrap:wrap;height:auto;min-height:575px;max-height:750px;overflow:auto;align-content:flex-start}& .details,& .body{width:100%;flex:1 0 100%;overflow:visible;padding:12px}& .body{min-height:400px}& .body:last-of-type{flex-grow:1}& .grid{--unit:135px!important}& .item{gap:6px}& .wide{overflow:auto}& .wide>*{min-width:540px}& .hide-small{display:none}}
}[data-theme=light] .workspace-agent-memory{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:n=>{n.key==="Escape"&&h(t=>({...t,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(a.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>s("compact",!(a.compact??!1)),children:[e.jsx(j,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Fieldwork ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:a.navSearch||"",onChange:n=>s("navSearch",n.target.value)}),"Thread|Inbox|Tasks|Memory|Agents|Skills|#Workspace|Schedules|Activity|Usage|Permissions|Settings".split("|").map((n,t)=>{const o=[N,C,z,S,A,R,M][t%7];return n.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:n.slice(1)},n):n.toLowerCase().includes((a.navSearch||"").toLowerCase())?e.jsxs("button",{title:n,className:(a.nav||"Memory")===n?"active":"ghost",onClick:()=>s("nav",n==="Memory"?null:n),children:[e.jsx(o,{size:14}),e.jsx("span",{children:n})]},n):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>s("nav","Alex Morgan"),children:[e.jsx(T,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsxs("section",{className:"body ",children:[e.jsxs("div",{className:"bar",children:[e.jsx("b",{children:"Memory"}),m("Saved|To review"),u("Search memory…"),e.jsxs("button",{className:"primary",onClick:()=>s("dialog",!0),children:[e.jsx(O,{size:13}),"Remember"]}),a.dialog&&e.jsx("div",{className:"pop",children:e.jsxs("form",{className:"box stack",onSubmit:n=>{n.preventDefault(),a.name?.trim()&&h(t=>({...t,added:[...t.added||[],t.name.trim()],selected:r.length,dialog:!1,name:"",query:"",tab:0}))},children:[e.jsx("h2",{children:"Remember"}),e.jsx("input",{autoFocus:!0,"aria-label":"Name",placeholder:"Name",required:!0,value:a.name||"",onChange:n=>s("name",n.target.value)}),e.jsxs("div",{className:"between",children:[e.jsx("button",{type:"button",onClick:()=>s("dialog",!1),children:"Cancel"}),e.jsx("button",{className:"primary",children:"Create"})]})]})})]}),r.map((n,t)=>a[n]==="Removed"||!d(n)||+(t===2||t===6)&&!a[n]&&!g||g&&(![2,6].includes(t)||a[n])?null:e.jsxs(F.Fragment,{children:[[0,4,7,9].includes(t)&&e.jsx("div",{className:"soft",style:{padding:9},children:["About you","Northwind","Platform","Evals"][[0,4,7,9].indexOf(t)]}),e.jsxs("button",{className:"item "+(x===t?"active":""),onClick:()=>s("selected",t),children:[e.jsx(E,{size:13}),e.jsx("span",{className:"fill",children:n}),e.jsxs("small",{children:[t%2?"Decision":"Thread"," · ",t+1,"h"]})]})]},t))]}),e.jsxs("aside",{className:"details stack",children:[e.jsxs("div",{className:"row",children:[b(i,x),e.jsx("b",{children:i})]}),e.jsx("p",{children:"Applies to · Everyone"}),e.jsxs("p",{children:["From a decision · ",x+1,"h ago"]}),e.jsx("h3",{children:"How it came up"}),e.jsx("div",{className:"box soft",children:i}),e.jsx("h3",{children:"Where it was used"}),e.jsx("p",{children:"Weekly update"}),e.jsx("p",{children:"Client dashboard"}),e.jsx("button",{onClick:()=>s(i,"Saved"),children:"Keep memory"}),e.jsx("button",{onClick:()=>s(i,"Removed"),children:"Forget"}),a[i]]}),a.nav&&e.jsx("div",{className:"pop",onClick:()=>s("nav",null),children:e.jsxs("div",{className:"box stack",onClick:n=>n.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:a.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>s("nav",null),children:e.jsx(v,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Fieldwork ·"," ",a.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>h({}),children:"Return to Memory"})]})}),a.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>w(null),children:[a.notice,e.jsx(v,{size:12})]})]})]})}W("c",Object.freeze(Object.defineProperty({__proto__:null,default:B},Symbol.toStringTag,{value:"Module"})));function V(){const[a,h]=y.useState({}),s=(t,o)=>h(l=>({...l,[t]:o})),w=t=>s("notice",t),c=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"],b=a.selected||0;a.tab;const m=[..."Orchestrator|Researcher|Data analyst|Writer|Fact checker|Reviewer|Web search|Filing reader|Outline|Claim check|Page reader|Number check|Claim notes|Competitor scan".split("|"),...a.added||[]],u=m[b],x=[[50,42],[10,145],[30,145],[50,145],[70,145],[90,145],[10,235],[30,235],[50,235],[70,235],[10,325],[30,325],[70,325],[90,235]],g=[[0,1],[0,2],[0,3],[0,4],[0,5],[1,6],[2,7],[3,8],[4,9],[6,10],[7,11],[9,12],[5,13]],d=["Coordinate five agents","Find recent reports","Extract pricing","Draft market brief","Verify citations","Review final study","Search 12 websites","Read annual reports","Group key findings","Validate sources","Read 8 pages","Cross-check totals","Flag disputed data","Compare top five"],r=["Running","Running","Done","Drafting","Running","Queued","Done","Done","Drafting","Blocked","Done","Done","Queued","Queued"],i=t=>a.running?"Running":a.done?"Done":a["fixed"+m[t]]?"Approved":r[t]||"Action",n=t=>["Done","Connected","Approved","Found","Traced","Action"].includes(i(t))?"var(--green)":["Needs you","Set up","Pending","Blocked","Failed"].includes(i(t))?"var(--orange)":i(t)==="Queued"?"var(--sub)":c[t%c.length];return e.jsxs("div",{className:"workspace-agent-orchestration",children:[e.jsx("style",{children:`.workspace-agent-orchestration{
& , & *{box-sizing:border-box;min-width:0}
container-type:inline-size;display:block;width:100%;font:500 12px/1.5 'Inter Variable',Inter,system-ui,sans-serif;letter-spacing:-.02em;text-align:left;
--back:#0f0f11;--page:#151517;--tile:#1e1e21;--high:#27272a;--line:#313135;--ink:#ededee;--sub:#acacb4;--blue:#52aeff;--green:#4ed698;--orange:#ffb543;--red:#ff7467;
color-scheme:dark;background:var(--back);color:var(--ink);border-radius:10px;overflow:hidden;
& :is(p,h1,h2,h3,h4){margin:0}
& :is(button,input,select,textarea){font:inherit;letter-spacing:inherit;color:inherit;background:var(--high);border:0;padding:6px 9px;border-radius:6px;max-width:100%}
& :is(button,select){cursor:pointer}
& button{display:inline-flex;justify-content:center;align-items:center;gap:6px;line-height:1.35;transition:filter .18s}
& button:hover{filter:brightness(1.24);background-color:var(--line)}
& button:disabled{opacity:.55;cursor:default}
& :focus-visible{outline:2px solid var(--blue);outline-offset:-1px}
& svg{flex-shrink:0}
& .frame{display:flex;gap:3px;height:clamp(610px,63cqw,850px);padding:5px;position:relative;overflow:hidden;font-size:clamp(12px,1.14cqw,14px);font-variant-numeric:tabular-nums}
& .body,& .side,& .details{overflow:auto;scrollbar-width:thin;scrollbar-color:var(--line) transparent;padding:15px;border-radius:9px}
& .body{background:var(--page);flex:1}
& .body>.bar:first-child>b:first-child,& .body>.between:first-child>b:first-child{font-size:1.18em;letter-spacing:-.025em}
& .side button.active{font-weight:650}
& .side input{margin:5px 0 8px;background:var(--tile)}
& .side .ghost:hover{color:var(--ink)}
& .frame :is(input,textarea)::placeholder{color:var(--sub)}
& .frame b{font-weight:630}
& .details h3{margin-top:16px}
& .details .box.soft{line-height:1.65}
& .frame p{line-height:1.6}
& .frame .tag{font-weight:550}
& .list>.item{border-radius:4px}
& .frame :is(button,input,select,textarea){outline-offset:2px}

& .details{background:var(--tile);width:27%;flex-shrink:0}
& .side{width:18%;padding:7px;display:flex;flex-direction:column;gap:3px}
& .side button{justify-content:flex-start;width:100%;text-align:left}
& .side.compact{width:40px;padding:4px}
& .side.compact button{justify-content:center}
& .side.compact :is(span,small,input){display:none}
& .row,& .bar,& .between{display:flex;align-items:center;gap:9px}
& .bar,& .between{flex-wrap:wrap;justify-content:space-between}
& .bar{margin-bottom:17px}
& .wrap{flex-wrap:wrap}
& .stack{display:flex;flex-direction:column;gap:10px}
& .fill{flex:1}
& .grid{display:grid;gap:9px;grid-template-columns:repeat(auto-fit,minmax(min(100%,var(--unit,160px)),1fr))}
& .box,& .list{background:var(--tile);border-radius:10px;padding:14px}
& .list{padding:4px 12px}
& .item{display:flex;width:100%;justify-content:flex-start;text-align:left;align-items:center;gap:10px;padding:11px 7px;border-radius:6px;background:transparent}
& .list>.item+.item{border-top:1px solid color-mix(in srgb,var(--line) 45%, transparent)}
& .soft,& .active{color:var(--ink);background:var(--high)}
& .ghost{background:transparent;color:var(--sub)}
& .primary{background:var(--ink);color:var(--back);font-weight:650}
& .primary:hover{background:var(--ink);filter:brightness(.88)}
& .tag{padding:2px 6px;border-radius:4px;display:inline-block;font-size:.9em;background:color-mix(in srgb,currentColor 12%,transparent)}
& .label,& small,& .sub{color:var(--sub)}
& small{display:block;font-size:.94em;font-weight:460}
& h1{font-size:1.85em;font-weight:600;line-height:1.25;letter-spacing:-.045em}
& h2{font-size:1.4em;font-weight:600;letter-spacing:-.03em}
& h3{font-size:1.11em;font-weight:640;margin:22px 0 9px}
& .rail{height:5px;background:var(--line);border-radius:5px;overflow:hidden;display:flex}
& .mark{display:inline-grid;place-items:center;flex-shrink:0;font-weight:700;width:2.1em;height:2.1em;border-radius:7px;letter-spacing:0}
& .toggle{width:27px;height:15px;padding:2px;border-radius:20px;justify-content:flex-start;background:var(--line);flex-shrink:0}
& .toggle:before{content:'';width:11px;height:11px;border-radius:50%;background:white;box-shadow:0 1px 3px #0004}
& .toggle[aria-checked=true]{background:#177acd;justify-content:flex-end}
& .center{max-width:680px;margin:3cqw auto}
& .pop{position:absolute;inset:0;display:grid;place-items:center;padding:18px;background:#08080a99;z-index:10}
& .pop>.box{width:min(375px,100%);padding:22px;border:1px solid var(--line);max-height:100%;overflow:auto;box-shadow:0 10px 80px #0005}
& .toast{position:absolute;bottom:20px;left:50%;transform:translateX(-50%);background:var(--ink);color:var(--back);box-shadow:0 4px 22px #0005;z-index:20}
& .dots{background-image:radial-gradient(var(--line) .7px,transparent .8px);background-size:16px 16px}
& .only-small{display:none}
@container(max-width:850px){& .side:not(.compact){width:150px}& .frame{height:640px}& .details{width:29%}}
@container(max-width:760px){& .side:not(.compact),& .side.compact{display:none}& .only-small{display:inline-flex}& .frame{flex-wrap:wrap;height:auto;min-height:575px;max-height:750px;overflow:auto;align-content:flex-start}& .details,& .body{width:100%;flex:1 0 100%;overflow:visible;padding:12px}& .body{min-height:400px}& .body:last-of-type{flex-grow:1}& .grid{--unit:135px!important}& .item{gap:6px}& .wide{overflow:auto}& .wide>*{min-width:540px}& .hide-small{display:none}}
& .details{order:-1;width:26%}& .side{order:-2}
& .canvas-scroll{overflow:auto;flex:none;margin:auto 0;scrollbar-width:thin;scrollbar-color:var(--line) transparent}
& .flow{position:relative;isolation:isolate;margin:0 auto}
& .flow svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible;z-index:-1}
& .flow .node{position:absolute;transform:translate(-50%,-50%);display:grid;justify-content:stretch;text-align:left;gap:4px;background:var(--tile);box-shadow:0 3px 8px #0002,inset 0 1px #ffffff08;border:1px solid var(--line);border-radius:9px;height:74px;padding:9px 10px}
& .flow .node:hover{background:var(--high)}
& .flow .node[aria-pressed=true]{border-color:var(--blue);box-shadow:0 0 0 3px #2687ff1f}
& .node strong,& .node small{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
& .node .led{width:6px;height:6px;background:currentColor;box-shadow:0 0 7px currentColor;flex:none;border-radius:50%}
& .node small{font-size:max(10px,.85em)}
& .node .type{font-weight:650;font-size:.77em;letter-spacing:.04em;text-transform:uppercase}
& .trail{border-top:1px solid var(--line);border-radius:8px;background:var(--tile);padding:13px 16px;gap:8px}
& .trail input{background:var(--page);border:1px solid var(--line)}
& .trail .item{padding-block:4px}
& .running path{stroke-dasharray:6 5;animation:routeFlow 1s linear infinite}
@keyframes routeFlow{to{stroke-dashoffset:-22}}
@media(prefers-reduced-motion:reduce){& .running path{animation:none}}
@container(max-width:760px){& .canvas-scroll{max-width:100%}& .details{width:100%;order:1}}
}[data-theme=light] .workspace-agent-orchestration{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:t=>{t.key==="Escape"&&h(o=>({...o,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(a.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>s("compact",!(a.compact??!1)),children:[e.jsx(j,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Northwind ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:a.navSearch||"",onChange:t=>s("navSearch",t.target.value)}),"Overview|Agents|Executions|Workflows|Runs|Workload|Guardrails|Releases".split("|").map((t,o)=>{const l=[N,C,z,S,A,R,M][o%7];return t.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:t.slice(1)},t):t.toLowerCase().includes((a.navSearch||"").toLowerCase())?e.jsxs("button",{title:t,className:(a.nav||"Orchestration")===t?"active":"ghost",onClick:()=>s("nav",t==="Orchestration"?null:t),children:[e.jsx(l,{size:14}),e.jsx("span",{children:t})]},t):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>s("nav","Alex Morgan"),children:[e.jsx(T,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsxs("section",{className:"body dots stack",children:[e.jsxs("div",{className:"between",children:[e.jsx("b",{children:"Market research"}),e.jsxs("div",{className:"row",children:[e.jsx("button",{"aria-label":"Zoom out",onClick:()=>s("zoom",Math.max(65,(a.zoom||100)-10)),children:"−"}),e.jsx("button",{"aria-label":"Zoom in",onClick:()=>s("zoom",Math.min(120,(a.zoom||100)+10)),children:"+"}),e.jsx("button",{className:"primary",onClick:()=>{s("running",!0),s("done",!1),setTimeout(()=>{s("running",!1),s("done",!0)},1800)},disabled:a.running,children:a.running?"Running…":"Run"})]})]}),e.jsx("div",{className:"canvas-scroll",children:e.jsxs("div",{className:"flow "+(a.running?"running":""),style:{width:"100%",minWidth:710,height:381,zoom:(a.zoom||100)/100},children:[e.jsx("svg",{viewBox:"0 0 1000 381",preserveAspectRatio:"none","aria-hidden":"true",children:g.map(([t,o])=>{const[l,p]=x[t],[k,I]=x[o],_=l*10,D=k*10,P=b===t||b===o,L="M"+_+" "+p+" C"+_+" "+(p+I)/2+" "+D+" "+(p+I)/2+" "+D+" "+I;return e.jsx("path",{d:L,fill:"none",stroke:a.done?"var(--green)":P?n(o):"var(--sub)",strokeOpacity:P?.75:.48,strokeWidth:P?1.6:1.15,vectorEffect:"non-scaling-stroke"},t+"-"+o)})}),m.map((t,o)=>e.jsxs("button",{"aria-pressed":b===o,className:"node",title:t+" · "+(a[t]||d[o]||"Configure this step"),style:{left:x[o][0]+"%",top:x[o][1],width:"18%"},onClick:()=>s("selected",o),children:[e.jsxs("div",{className:"row type",style:{color:n(o),gap:6},children:[e.jsx("span",{className:"led"}),i(o)]}),e.jsx("strong",{children:t}),e.jsx("small",{children:a[t]||d[o]||"Configure this step"})]},o))]})}),e.jsxs("div",{className:"trail stack",children:[e.jsxs("div",{className:"between",children:[e.jsx("b",{children:"Trace"}),e.jsxs("small",{children:[u," · ",i(b)]})]}),e.jsxs("div",{className:"row",children:[e.jsx("input",{className:"fill","aria-label":"Step instructions",placeholder:d[b]||"Step instructions",value:a[u]||"",onChange:t=>s(u,t.target.value)}),e.jsx("button",{onClick:()=>s("fixed"+u,!0),children:a["fixed"+u]?"Approved":"Approve"})]}),m.slice(0,6).map((t,o)=>e.jsxs("button",{className:"item",onClick:()=>s("selected",o),children:[e.jsx("span",{style:{width:"22%"},children:t}),e.jsx("div",{className:"fill",style:{background:"repeating-linear-gradient(90deg,var(--line) 0 1px,transparent 1px 14%)"},children:e.jsx("div",{style:{marginLeft:o*8+"%",width:83-o*11+"%",height:5,background:c[o],opacity:.7,borderRadius:3}})}),e.jsxs("small",{children:[45-6*o,"s"]})]},o))]})]}),a.nav&&e.jsx("div",{className:"pop",onClick:()=>s("nav",null),children:e.jsxs("div",{className:"box stack",onClick:t=>t.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:a.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>s("nav",null),children:e.jsx(v,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Northwind ·"," ",a.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>h({}),children:"Return to Orchestration"})]})}),a.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>w(null),children:[a.notice,e.jsx(v,{size:12})]})]})]})}W("d",Object.freeze(Object.defineProperty({__proto__:null,default:V},Symbol.toStringTag,{value:"Module"})));function X(){const[a,h]=y.useState({}),s=(t,o)=>h(l=>({...l,[t]:o})),w=t=>s("notice",t),c=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function b(t,o=0){const l=c[o%c.length];return e.jsx("span",{"aria-hidden":!0,className:"mark",style:{color:l,background:l+"21"},children:t.slice(0,1).toUpperCase()})}function m(t,o=0){return e.jsx("span",{className:"tag",style:{color:c[o%c.length]},children:t})}function u(t,o=0){return e.jsx("div",{className:"rail",children:e.jsx("span",{style:{width:t+"%",background:c[o%c.length]}})})}function x(t,o="tab"){return e.jsx("div",{className:"row wrap",style:{gap:2},children:t.split("|").map((l,p)=>e.jsx("button",{"aria-pressed":(a[o]||0)===p,className:(a[o]||0)===p?"active":"ghost",onClick:()=>s(o,p),children:l},l))})}function g(t,o){return e.jsx("select",{"aria-label":t,value:a[t]??o.split("|")[0],onChange:l=>s(t,l.target.value),children:o.split("|").map(l=>e.jsx("option",{children:l},l))})}const d=a.selected||0,r=a.tab||0,i=[..."Gmail|Slack|GitHub|Google Drive|Stripe|Google Calendar|Web".split("|"),...a.added||[]],n=i[d];return e.jsxs("div",{className:"workspace-agent-permissions",children:[e.jsx("style",{children:`.workspace-agent-permissions{
& , & *{box-sizing:border-box;min-width:0}
container-type:inline-size;display:block;width:100%;font:500 12px/1.5 'Inter Variable',Inter,system-ui,sans-serif;letter-spacing:-.02em;text-align:left;
--back:#0f0f11;--page:#151517;--tile:#1e1e21;--high:#27272a;--line:#313135;--ink:#ededee;--sub:#acacb4;--blue:#52aeff;--green:#4ed698;--orange:#ffb543;--red:#ff7467;
color-scheme:dark;background:var(--back);color:var(--ink);border-radius:10px;overflow:hidden;
& :is(p,h1,h2,h3,h4){margin:0}
& :is(button,input,select,textarea){font:inherit;letter-spacing:inherit;color:inherit;background:var(--high);border:0;padding:6px 9px;border-radius:6px;max-width:100%}
& :is(button,select){cursor:pointer}
& button{display:inline-flex;justify-content:center;align-items:center;gap:6px;line-height:1.35;transition:filter .18s}
& button:hover{filter:brightness(1.24);background-color:var(--line)}
& button:disabled{opacity:.55;cursor:default}
& :focus-visible{outline:2px solid var(--blue);outline-offset:-1px}
& svg{flex-shrink:0}
& .frame{display:flex;gap:3px;height:clamp(610px,63cqw,850px);padding:5px;position:relative;overflow:hidden;font-size:clamp(12px,1.14cqw,14px);font-variant-numeric:tabular-nums}
& .body,& .side,& .details{overflow:auto;scrollbar-width:thin;scrollbar-color:var(--line) transparent;padding:15px;border-radius:9px}
& .body{background:var(--page);flex:1}
& .body>.bar:first-child>b:first-child,& .body>.between:first-child>b:first-child{font-size:1.18em;letter-spacing:-.025em}
& .side button.active{font-weight:650}
& .side input{margin:5px 0 8px;background:var(--tile)}
& .side .ghost:hover{color:var(--ink)}
& .frame :is(input,textarea)::placeholder{color:var(--sub)}
& .frame b{font-weight:630}
& .details h3{margin-top:16px}
& .details .box.soft{line-height:1.65}
& .frame p{line-height:1.6}
& .frame .tag{font-weight:550}
& .list>.item{border-radius:4px}
& .frame :is(button,input,select,textarea){outline-offset:2px}

& .details{background:var(--tile);width:27%;flex-shrink:0}
& .side{width:18%;padding:7px;display:flex;flex-direction:column;gap:3px}
& .side button{justify-content:flex-start;width:100%;text-align:left}
& .side.compact{width:40px;padding:4px}
& .side.compact button{justify-content:center}
& .side.compact :is(span,small,input){display:none}
& .row,& .bar,& .between{display:flex;align-items:center;gap:9px}
& .bar,& .between{flex-wrap:wrap;justify-content:space-between}
& .bar{margin-bottom:17px}
& .wrap{flex-wrap:wrap}
& .stack{display:flex;flex-direction:column;gap:10px}
& .fill{flex:1}
& .grid{display:grid;gap:9px;grid-template-columns:repeat(auto-fit,minmax(min(100%,var(--unit,160px)),1fr))}
& .box,& .list{background:var(--tile);border-radius:10px;padding:14px}
& .list{padding:4px 12px}
& .item{display:flex;width:100%;justify-content:flex-start;text-align:left;align-items:center;gap:10px;padding:11px 7px;border-radius:6px;background:transparent}
& .list>.item+.item{border-top:1px solid color-mix(in srgb,var(--line) 45%, transparent)}
& .soft,& .active{color:var(--ink);background:var(--high)}
& .ghost{background:transparent;color:var(--sub)}
& .primary{background:var(--ink);color:var(--back);font-weight:650}
& .primary:hover{background:var(--ink);filter:brightness(.88)}
& .tag{padding:2px 6px;border-radius:4px;display:inline-block;font-size:.9em;background:color-mix(in srgb,currentColor 12%,transparent)}
& .label,& small,& .sub{color:var(--sub)}
& small{display:block;font-size:.94em;font-weight:460}
& h1{font-size:1.85em;font-weight:600;line-height:1.25;letter-spacing:-.045em}
& h2{font-size:1.4em;font-weight:600;letter-spacing:-.03em}
& h3{font-size:1.11em;font-weight:640;margin:22px 0 9px}
& .rail{height:5px;background:var(--line);border-radius:5px;overflow:hidden;display:flex}
& .mark{display:inline-grid;place-items:center;flex-shrink:0;font-weight:700;width:2.1em;height:2.1em;border-radius:7px;letter-spacing:0}
& .toggle{width:27px;height:15px;padding:2px;border-radius:20px;justify-content:flex-start;background:var(--line);flex-shrink:0}
& .toggle:before{content:'';width:11px;height:11px;border-radius:50%;background:white;box-shadow:0 1px 3px #0004}
& .toggle[aria-checked=true]{background:#177acd;justify-content:flex-end}
& .center{max-width:680px;margin:3cqw auto}
& .pop{position:absolute;inset:0;display:grid;place-items:center;padding:18px;background:#08080a99;z-index:10}
& .pop>.box{width:min(375px,100%);padding:22px;border:1px solid var(--line);max-height:100%;overflow:auto;box-shadow:0 10px 80px #0005}
& .toast{position:absolute;bottom:20px;left:50%;transform:translateX(-50%);background:var(--ink);color:var(--back);box-shadow:0 4px 22px #0005;z-index:20}
& .dots{background-image:radial-gradient(var(--line) .7px,transparent .8px);background-size:16px 16px}
& .only-small{display:none}
@container(max-width:850px){& .side:not(.compact){width:150px}& .frame{height:640px}& .details{width:29%}}
@container(max-width:760px){& .side:not(.compact),& .side.compact{display:none}& .only-small{display:inline-flex}& .frame{flex-wrap:wrap;height:auto;min-height:575px;max-height:750px;overflow:auto;align-content:flex-start}& .details,& .body{width:100%;flex:1 0 100%;overflow:visible;padding:12px}& .body{min-height:400px}& .body:last-of-type{flex-grow:1}& .grid{--unit:135px!important}& .item{gap:6px}& .wide{overflow:auto}& .wide>*{min-width:540px}& .hide-small{display:none}}
}[data-theme=light] .workspace-agent-permissions{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:t=>{t.key==="Escape"&&h(o=>({...o,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(a.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>s("compact",!(a.compact??!1)),children:[e.jsx(j,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Fieldwork ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:a.navSearch||"",onChange:t=>s("navSearch",t.target.value)}),"Thread|Inbox|Tasks|Memory|Agents|Skills|#Workspace|Schedules|Activity|Usage|Permissions|Settings".split("|").map((t,o)=>{const l=[N,C,z,S,A,R,M][o%7];return t.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:t.slice(1)},t):t.toLowerCase().includes((a.navSearch||"").toLowerCase())?e.jsxs("button",{title:t,className:(a.nav||"Permissions")===t?"active":"ghost",onClick:()=>s("nav",t==="Permissions"?null:t),children:[e.jsx(l,{size:14}),e.jsx("span",{children:t})]},t):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>s("nav","Alex Morgan"),children:[e.jsx(T,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsx("section",{className:"body ",children:e.jsxs("div",{className:"center stack",children:[e.jsx("h2",{children:"Permissions"}),e.jsx("p",{className:"sub",children:"What your agent can do without asking you first"}),e.jsx("h3",{children:"How much it does on its own"}),e.jsxs("div",{className:"box stack",children:[x("Careful|Balanced|Hands-off"),e.jsxs("p",{children:["Does ",[5,14,19][r]," things on its own · asks before"," ",[19,10,5][r]]}),u([21,58,79][r])]}),e.jsx("h3",{children:"Apps"}),e.jsx("div",{className:"list",children:i.map((t,o)=>e.jsxs("button",{className:"item "+(o===d?"active":""),onClick:()=>s("selected",o),children:[b(t,o),e.jsx("span",{className:"fill",children:t}),e.jsxs("small",{children:[r+1," on its own · ",3-r," ask before"]}),e.jsx(U,{size:12})]},t))}),e.jsx("h3",{children:"Red lines"}),["Delete email","Post in a public channel","Transfer funds"].map(t=>e.jsxs("div",{className:"between",children:[t,m("Always ask",3)]},t))]})}),e.jsxs("aside",{className:"details stack",children:[e.jsxs("div",{className:"row",children:[b(n,d),e.jsx("b",{children:n})]}),["Read","Create","Update","Delete"].map((t,o)=>e.jsxs("div",{className:"between",children:[t," ",g(n+t,o<=r?"Allow|Ask|Never":"Ask|Never|Allow")]},t)),e.jsx("h3",{children:"Lately"}),e.jsx("p",{children:"Read account details"}),e.jsx("p",{children:"Updated workspace data"})]}),a.nav&&e.jsx("div",{className:"pop",onClick:()=>s("nav",null),children:e.jsxs("div",{className:"box stack",onClick:t=>t.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:a.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>s("nav",null),children:e.jsx(v,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Fieldwork ·"," ",a.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>h({}),children:"Return to Permissions"})]})}),a.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>w(null),children:[a.notice,e.jsx(v,{size:12})]})]})]})}W("e",Object.freeze(Object.defineProperty({__proto__:null,default:X},Symbol.toStringTag,{value:"Module"})));function K(){const[a,h]=y.useState({}),s=(i,n)=>h(t=>({...t,[i]:n})),w=i=>s("notice",i),c=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function b(i,n=0){const t=c[n%c.length];return e.jsx("span",{"aria-hidden":!0,className:"mark",style:{color:t,background:t+"21"},children:i.slice(0,1).toUpperCase()})}function m(i,n=0){return e.jsx("span",{className:"tag",style:{color:c[n%c.length]},children:i})}function u(i,n=0){return e.jsx("div",{className:"rail",children:e.jsx("span",{style:{width:i+"%",background:c[n%c.length]}})})}const x=a.selected||0;a.tab;const g=[..."v15|v14|v13|v12|v11|v10".split("|"),...a.added||[]],d=g[x],r=["Shorter answers and a new lookup","Warmer tone","Lower temperature","French and Spanish","Order status","Initial launch"];return e.jsxs("div",{className:"workspace-agent-releases",children:[e.jsx("style",{children:`.workspace-agent-releases{
& , & *{box-sizing:border-box;min-width:0}
container-type:inline-size;display:block;width:100%;font:500 12px/1.5 'Inter Variable',Inter,system-ui,sans-serif;letter-spacing:-.02em;text-align:left;
--back:#0f0f11;--page:#151517;--tile:#1e1e21;--high:#27272a;--line:#313135;--ink:#ededee;--sub:#acacb4;--blue:#52aeff;--green:#4ed698;--orange:#ffb543;--red:#ff7467;
color-scheme:dark;background:var(--back);color:var(--ink);border-radius:10px;overflow:hidden;
& :is(p,h1,h2,h3,h4){margin:0}
& :is(button,input,select,textarea){font:inherit;letter-spacing:inherit;color:inherit;background:var(--high);border:0;padding:6px 9px;border-radius:6px;max-width:100%}
& :is(button,select){cursor:pointer}
& button{display:inline-flex;justify-content:center;align-items:center;gap:6px;line-height:1.35;transition:filter .18s}
& button:hover{filter:brightness(1.24);background-color:var(--line)}
& button:disabled{opacity:.55;cursor:default}
& :focus-visible{outline:2px solid var(--blue);outline-offset:-1px}
& svg{flex-shrink:0}
& .frame{display:flex;gap:3px;height:clamp(610px,63cqw,850px);padding:5px;position:relative;overflow:hidden;font-size:clamp(12px,1.14cqw,14px);font-variant-numeric:tabular-nums}
& .body,& .side,& .details{overflow:auto;scrollbar-width:thin;scrollbar-color:var(--line) transparent;padding:15px;border-radius:9px}
& .body{background:var(--page);flex:1}
& .body>.bar:first-child>b:first-child,& .body>.between:first-child>b:first-child{font-size:1.18em;letter-spacing:-.025em}
& .side button.active{font-weight:650}
& .side input{margin:5px 0 8px;background:var(--tile)}
& .side .ghost:hover{color:var(--ink)}
& .frame :is(input,textarea)::placeholder{color:var(--sub)}
& .frame b{font-weight:630}
& .details h3{margin-top:16px}
& .details .box.soft{line-height:1.65}
& .frame p{line-height:1.6}
& .frame .tag{font-weight:550}
& .list>.item{border-radius:4px}
& .frame :is(button,input,select,textarea){outline-offset:2px}

& .details{background:var(--tile);width:27%;flex-shrink:0}
& .side{width:18%;padding:7px;display:flex;flex-direction:column;gap:3px}
& .side button{justify-content:flex-start;width:100%;text-align:left}
& .side.compact{width:40px;padding:4px}
& .side.compact button{justify-content:center}
& .side.compact :is(span,small,input){display:none}
& .row,& .bar,& .between{display:flex;align-items:center;gap:9px}
& .bar,& .between{flex-wrap:wrap;justify-content:space-between}
& .bar{margin-bottom:17px}
& .wrap{flex-wrap:wrap}
& .stack{display:flex;flex-direction:column;gap:10px}
& .fill{flex:1}
& .grid{display:grid;gap:9px;grid-template-columns:repeat(auto-fit,minmax(min(100%,var(--unit,160px)),1fr))}
& .box,& .list{background:var(--tile);border-radius:10px;padding:14px}
& .list{padding:4px 12px}
& .item{display:flex;width:100%;justify-content:flex-start;text-align:left;align-items:center;gap:10px;padding:11px 7px;border-radius:6px;background:transparent}
& .list>.item+.item{border-top:1px solid color-mix(in srgb,var(--line) 45%, transparent)}
& .soft,& .active{color:var(--ink);background:var(--high)}
& .ghost{background:transparent;color:var(--sub)}
& .primary{background:var(--ink);color:var(--back);font-weight:650}
& .primary:hover{background:var(--ink);filter:brightness(.88)}
& .tag{padding:2px 6px;border-radius:4px;display:inline-block;font-size:.9em;background:color-mix(in srgb,currentColor 12%,transparent)}
& .label,& small,& .sub{color:var(--sub)}
& small{display:block;font-size:.94em;font-weight:460}
& h1{font-size:1.85em;font-weight:600;line-height:1.25;letter-spacing:-.045em}
& h2{font-size:1.4em;font-weight:600;letter-spacing:-.03em}
& h3{font-size:1.11em;font-weight:640;margin:22px 0 9px}
& .rail{height:5px;background:var(--line);border-radius:5px;overflow:hidden;display:flex}
& .mark{display:inline-grid;place-items:center;flex-shrink:0;font-weight:700;width:2.1em;height:2.1em;border-radius:7px;letter-spacing:0}
& .toggle{width:27px;height:15px;padding:2px;border-radius:20px;justify-content:flex-start;background:var(--line);flex-shrink:0}
& .toggle:before{content:'';width:11px;height:11px;border-radius:50%;background:white;box-shadow:0 1px 3px #0004}
& .toggle[aria-checked=true]{background:#177acd;justify-content:flex-end}
& .center{max-width:680px;margin:3cqw auto}
& .pop{position:absolute;inset:0;display:grid;place-items:center;padding:18px;background:#08080a99;z-index:10}
& .pop>.box{width:min(375px,100%);padding:22px;border:1px solid var(--line);max-height:100%;overflow:auto;box-shadow:0 10px 80px #0005}
& .toast{position:absolute;bottom:20px;left:50%;transform:translateX(-50%);background:var(--ink);color:var(--back);box-shadow:0 4px 22px #0005;z-index:20}
& .dots{background-image:radial-gradient(var(--line) .7px,transparent .8px);background-size:16px 16px}
& .only-small{display:none}
@container(max-width:850px){& .side:not(.compact){width:150px}& .frame{height:640px}& .details{width:29%}}
@container(max-width:760px){& .side:not(.compact),& .side.compact{display:none}& .only-small{display:inline-flex}& .frame{flex-wrap:wrap;height:auto;min-height:575px;max-height:750px;overflow:auto;align-content:flex-start}& .details,& .body{width:100%;flex:1 0 100%;overflow:visible;padding:12px}& .body{min-height:400px}& .body:last-of-type{flex-grow:1}& .grid{--unit:135px!important}& .item{gap:6px}& .wide{overflow:auto}& .wide>*{min-width:540px}& .hide-small{display:none}}
}[data-theme=light] .workspace-agent-releases{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:i=>{i.key==="Escape"&&h(n=>({...n,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(a.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>s("compact",!(a.compact??!1)),children:[e.jsx(j,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Northwind ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:a.navSearch||"",onChange:i=>s("navSearch",i.target.value)}),"Overview|Agents|Executions|Workflows|Runs|Workload|Guardrails|Releases".split("|").map((i,n)=>{const t=[N,C,z,S,A,R,M][n%7];return i.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:i.slice(1)},i):i.toLowerCase().includes((a.navSearch||"").toLowerCase())?e.jsxs("button",{title:i,className:(a.nav||"Releases")===i?"active":"ghost",onClick:()=>s("nav",i==="Releases"?null:i),children:[e.jsx(t,{size:14}),e.jsx("span",{children:i})]},i):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>s("nav","Alex Morgan"),children:[e.jsx(T,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsxs("section",{className:"body ",children:[e.jsxs("div",{className:"bar",children:["Releases"," ",e.jsxs("button",{className:"primary",onClick:()=>s("dialog",!0),children:[e.jsx(O,{size:13}),"New release"]}),a.dialog&&e.jsx("div",{className:"pop",children:e.jsxs("form",{className:"box stack",onSubmit:i=>{i.preventDefault(),a.name?.trim()&&h(n=>({...n,added:[...n.added||[],n.name.trim()],selected:g.length,dialog:!1,name:"",query:"",tab:0}))},children:[e.jsx("h2",{children:"New release"}),e.jsx("input",{autoFocus:!0,"aria-label":"Name",placeholder:"Name",required:!0,value:a.name||"",onChange:i=>s("name",i.target.value)}),e.jsxs("div",{className:"between",children:[e.jsx("button",{type:"button",onClick:()=>s("dialog",!1),children:"Cancel"}),e.jsx("button",{className:"primary",children:"Create"})]})]})})]}),e.jsxs("div",{className:"box stack",children:[e.jsxs("div",{className:"between",children:[e.jsxs("b",{children:[d," is rolling out"]}),e.jsx("button",{onClick:()=>s(d,0),children:"Roll back"}),e.jsx("button",{className:"primary",onClick:()=>s(d,Math.min(100,(a[d]??5)+25)),children:"Promote"})]}),u(a[d]??5),e.jsxs("small",{children:[a[d]??5,"% of traffic"]})]}),e.jsx("h3",{children:"Metrics"}),["Runs","Success rate","Thumbs down","Latency","Cost per run","Guardrail catches"].map((i,n)=>e.jsxs("div",{className:"between item",children:[e.jsx("span",{className:"fill",children:i}),["1,927","94.1%","3.1%","6.3s","$0.42","1.8%"][n],m(["1,100","97.3%","2.4%","6.2s","$0.50","1.4%"][n],2)]},i)),e.jsx("h3",{children:"All releases"}),g.map((i,n)=>e.jsxs("button",{className:"item",onClick:()=>s("selected",n),children:[i,e.jsx("span",{className:"fill",children:r[n]}),m(n?"Retired":"Rolling out",n?1:0)]},i))]}),e.jsxs("aside",{className:"details stack",children:[e.jsxs("div",{className:"row",children:[b(d,x),e.jsx("b",{children:d})]}),e.jsx("h2",{children:r[x]}),e.jsx("h3",{children:"Rollout"}),[5,25,50,100].map(i=>e.jsxs("button",{onClick:()=>s(d,i),children:[i,"%"]},i)),e.jsx("h3",{children:"Prompt"}),e.jsx("p",{style:{color:"var(--red)"},children:"− Answer in complete sentences."}),e.jsx("p",{style:{color:"var(--green)"},children:"+ Answer in at most four sentences."})]}),a.nav&&e.jsx("div",{className:"pop",onClick:()=>s("nav",null),children:e.jsxs("div",{className:"box stack",onClick:i=>i.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:a.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>s("nav",null),children:e.jsx(v,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Northwind ·"," ",a.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>h({}),children:"Return to Releases"})]})}),a.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>w(null),children:[a.notice,e.jsx(v,{size:12})]})]})]})}W("f",Object.freeze(Object.defineProperty({__proto__:null,default:K},Symbol.toStringTag,{value:"Module"})));function H(){const[a,h]=y.useState({}),s=(d,r)=>h(i=>({...i,[d]:r})),w=d=>s("notice",d),c=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function b(d,r=0){const i=c[r%c.length];return e.jsx("span",{"aria-hidden":!0,className:"mark",style:{color:i,background:i+"21"},children:d.slice(0,1).toUpperCase()})}function m(d){return e.jsx("div",{className:"grid",style:{"--unit":"110px"},children:d.split("|").map((r,i)=>{let[n,t,o]=r.split(":");return e.jsxs("div",{className:"box",children:[e.jsx("small",{children:n}),e.jsxs("div",{className:"row wrap",children:[e.jsx("h2",{children:t}),e.jsx("small",{style:{color:o?.startsWith("-")?"var(--red)":"var(--green)"},children:o})]})]},n)})})}const u=a.selected||0;a.tab;const x=[..."Plan the migration|Read the schema|Read 16 migrations|Write migration 0042|Open pull request|Reviewer checks the diff|Run the test suite|Write the review|Dry run on staging|Retry on staging|Add the missing index|Update pull request|Run the tests again|Guard checks the data rules|Scan for personal data|Check row access".split("|"),...a.added||[]],g=x[u];return e.jsxs("div",{className:"workspace-agent-run-detail",children:[e.jsx("style",{children:`.workspace-agent-run-detail{
& , & *{box-sizing:border-box;min-width:0}
container-type:inline-size;display:block;width:100%;font:500 12px/1.5 'Inter Variable',Inter,system-ui,sans-serif;letter-spacing:-.02em;text-align:left;
--back:#0f0f11;--page:#151517;--tile:#1e1e21;--high:#27272a;--line:#313135;--ink:#ededee;--sub:#acacb4;--blue:#52aeff;--green:#4ed698;--orange:#ffb543;--red:#ff7467;
color-scheme:dark;background:var(--back);color:var(--ink);border-radius:10px;overflow:hidden;
& :is(p,h1,h2,h3,h4){margin:0}
& :is(button,input,select,textarea){font:inherit;letter-spacing:inherit;color:inherit;background:var(--high);border:0;padding:6px 9px;border-radius:6px;max-width:100%}
& :is(button,select){cursor:pointer}
& button{display:inline-flex;justify-content:center;align-items:center;gap:6px;line-height:1.35;transition:filter .18s}
& button:hover{filter:brightness(1.24);background-color:var(--line)}
& button:disabled{opacity:.55;cursor:default}
& :focus-visible{outline:2px solid var(--blue);outline-offset:-1px}
& svg{flex-shrink:0}
& .frame{display:flex;gap:3px;height:clamp(610px,63cqw,850px);padding:5px;position:relative;overflow:hidden;font-size:clamp(12px,1.14cqw,14px);font-variant-numeric:tabular-nums}
& .body,& .side,& .details{overflow:auto;scrollbar-width:thin;scrollbar-color:var(--line) transparent;padding:15px;border-radius:9px}
& .body{background:var(--page);flex:1}
& .body>.bar:first-child>b:first-child,& .body>.between:first-child>b:first-child{font-size:1.18em;letter-spacing:-.025em}
& .side button.active{font-weight:650}
& .side input{margin:5px 0 8px;background:var(--tile)}
& .side .ghost:hover{color:var(--ink)}
& .frame :is(input,textarea)::placeholder{color:var(--sub)}
& .frame b{font-weight:630}
& .details h3{margin-top:16px}
& .details .box.soft{line-height:1.65}
& .frame p{line-height:1.6}
& .frame .tag{font-weight:550}
& .list>.item{border-radius:4px}
& .frame :is(button,input,select,textarea){outline-offset:2px}

& .details{background:var(--tile);width:27%;flex-shrink:0}
& .side{width:18%;padding:7px;display:flex;flex-direction:column;gap:3px}
& .side button{justify-content:flex-start;width:100%;text-align:left}
& .side.compact{width:40px;padding:4px}
& .side.compact button{justify-content:center}
& .side.compact :is(span,small,input){display:none}
& .row,& .bar,& .between{display:flex;align-items:center;gap:9px}
& .bar,& .between{flex-wrap:wrap;justify-content:space-between}
& .bar{margin-bottom:17px}
& .wrap{flex-wrap:wrap}
& .stack{display:flex;flex-direction:column;gap:10px}
& .fill{flex:1}
& .grid{display:grid;gap:9px;grid-template-columns:repeat(auto-fit,minmax(min(100%,var(--unit,160px)),1fr))}
& .box,& .list{background:var(--tile);border-radius:10px;padding:14px}
& .list{padding:4px 12px}
& .item{display:flex;width:100%;justify-content:flex-start;text-align:left;align-items:center;gap:10px;padding:11px 7px;border-radius:6px;background:transparent}
& .list>.item+.item{border-top:1px solid color-mix(in srgb,var(--line) 45%, transparent)}
& .soft,& .active{color:var(--ink);background:var(--high)}
& .ghost{background:transparent;color:var(--sub)}
& .primary{background:var(--ink);color:var(--back);font-weight:650}
& .primary:hover{background:var(--ink);filter:brightness(.88)}
& .tag{padding:2px 6px;border-radius:4px;display:inline-block;font-size:.9em;background:color-mix(in srgb,currentColor 12%,transparent)}
& .label,& small,& .sub{color:var(--sub)}
& small{display:block;font-size:.94em;font-weight:460}
& h1{font-size:1.85em;font-weight:600;line-height:1.25;letter-spacing:-.045em}
& h2{font-size:1.4em;font-weight:600;letter-spacing:-.03em}
& h3{font-size:1.11em;font-weight:640;margin:22px 0 9px}
& .rail{height:5px;background:var(--line);border-radius:5px;overflow:hidden;display:flex}
& .mark{display:inline-grid;place-items:center;flex-shrink:0;font-weight:700;width:2.1em;height:2.1em;border-radius:7px;letter-spacing:0}
& .toggle{width:27px;height:15px;padding:2px;border-radius:20px;justify-content:flex-start;background:var(--line);flex-shrink:0}
& .toggle:before{content:'';width:11px;height:11px;border-radius:50%;background:white;box-shadow:0 1px 3px #0004}
& .toggle[aria-checked=true]{background:#177acd;justify-content:flex-end}
& .center{max-width:680px;margin:3cqw auto}
& .pop{position:absolute;inset:0;display:grid;place-items:center;padding:18px;background:#08080a99;z-index:10}
& .pop>.box{width:min(375px,100%);padding:22px;border:1px solid var(--line);max-height:100%;overflow:auto;box-shadow:0 10px 80px #0005}
& .toast{position:absolute;bottom:20px;left:50%;transform:translateX(-50%);background:var(--ink);color:var(--back);box-shadow:0 4px 22px #0005;z-index:20}
& .dots{background-image:radial-gradient(var(--line) .7px,transparent .8px);background-size:16px 16px}
& .only-small{display:none}
@container(max-width:850px){& .side:not(.compact){width:150px}& .frame{height:640px}& .details{width:29%}}
@container(max-width:760px){& .side:not(.compact),& .side.compact{display:none}& .only-small{display:inline-flex}& .frame{flex-wrap:wrap;height:auto;min-height:575px;max-height:750px;overflow:auto;align-content:flex-start}& .details,& .body{width:100%;flex:1 0 100%;overflow:visible;padding:12px}& .body{min-height:400px}& .body:last-of-type{flex-grow:1}& .grid{--unit:135px!important}& .item{gap:6px}& .wide{overflow:auto}& .wide>*{min-width:540px}& .hide-small{display:none}}
}[data-theme=light] .workspace-agent-run-detail{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:d=>{d.key==="Escape"&&h(r=>({...r,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(a.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>s("compact",!(a.compact??!1)),children:[e.jsx(j,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Fieldwork ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:a.navSearch||"",onChange:d=>s("navSearch",d.target.value)}),"Thread|Inbox|Tasks|Memory|Agents|Skills|#Workspace|Schedules|Activity|Usage|Permissions|Settings".split("|").map((d,r)=>{const i=[N,C,z,S,A,R,M][r%7];return d.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:d.slice(1)},d):d.toLowerCase().includes((a.navSearch||"").toLowerCase())?e.jsxs("button",{title:d,className:(a.nav||"Run Detail")===d?"active":"ghost",onClick:()=>s("nav",d==="Run Detail"?null:d),children:[e.jsx(i,{size:14}),e.jsx("span",{children:d})]},d):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>s("nav","Alex Morgan"),children:[e.jsx(T,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsxs("section",{className:"body ",children:[e.jsxs("div",{className:"bar",children:[e.jsx("b",{children:"Migrate users table"}),e.jsxs("button",{onClick:()=>s("paused",!a.paused),children:[a.paused?"Resume":"Pause"," run"]})]}),e.jsxs("div",{className:"",children:[m("Time:44s|Cost:€0.76|Tokens:46.8k|Steps:16:-2 failed"),e.jsx("div",{className:"between",style:{paddingLeft:"39%"},children:Array.from({length:6},(d,r)=>e.jsxs("small",{children:[r*10,"s"]},r))}),x.map((d,r)=>e.jsx("div",{className:"row "+(u===r?"active":""),children:e.jsxs("button",{className:"item fill",style:{paddingBlock:8},onClick:()=>s("selected",r),children:[e.jsx("span",{style:{width:"38%",paddingLeft:r%3*5},children:d}),e.jsx("div",{className:"fill",style:{background:"repeating-linear-gradient(90deg,var(--line) 0 1px,transparent 1px 20%)"},children:e.jsx("div",{style:{marginLeft:r*75/x.length+"%",width:5+r*7%18+"%",height:13,borderRadius:3,background:c[r%6]+"55",borderLeft:"2px solid "+c[r%6]}})}),e.jsx("small",{children:a.paused?"Paused":r*2%9+1+"s"})]})},r))]})]}),e.jsxs("aside",{className:"details stack",children:[e.jsxs("div",{className:"row",children:[b(g,u),e.jsx("b",{children:g})]}),e.jsxs("p",{children:["Started · +",u+1,"s"]}),e.jsx("p",{children:"Took · 4.1s"}),e.jsx("p",{children:"Tokens · 14,032"}),e.jsx("h3",{children:"Input"}),e.jsxs("p",{className:"box soft",children:[g," for the users table."]}),e.jsx("h3",{children:"Output"}),e.jsx("code",{children:"CREATE TABLE users (id INTEGER, name TEXT)"}),e.jsx("button",{onClick:()=>s(g,"Completed"),children:a[g]||"Retry step"})]}),a.nav&&e.jsx("div",{className:"pop",onClick:()=>s("nav",null),children:e.jsxs("div",{className:"box stack",onClick:d=>d.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:a.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>s("nav",null),children:e.jsx(v,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Fieldwork ·"," ",a.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>h({}),children:"Return to Run Detail"})]})}),a.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>w(null),children:[a.notice,e.jsx(v,{size:12})]})]})]})}W("g",Object.freeze(Object.defineProperty({__proto__:null,default:H},Symbol.toStringTag,{value:"Module"})));function Q(){const[a,h]=y.useState({}),s=(i,n)=>h(t=>({...t,[i]:n})),w=i=>s("notice",i),c=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function b(i,n=0){const t=c[n%c.length];return e.jsx("span",{"aria-hidden":!0,className:"mark",style:{color:t,background:t+"21"},children:i.slice(0,1).toUpperCase()})}function m(i,n=0){return e.jsx("span",{className:"tag",style:{color:c[n%c.length]},children:i})}function u(i,n=!1){let t=a[i]??n;return e.jsx("button",{type:"button",role:"switch","aria-checked":t,"aria-label":i,className:"toggle",onClick:()=>s(i,!t)})}function x(i=1,n=165){return e.jsxs("svg",{width:"100%",height:n,viewBox:"0 0 600 180",preserveAspectRatio:"none",role:"img","aria-label":"Weekly trend",children:[[30,75,120,165].map(t=>e.jsx("path",{d:"M0 "+t+"H600",stroke:"var(--line)",strokeWidth:".7"},t)),Array.from({length:i},(t,o)=>{let l=Array.from({length:13},(p,k)=>[k*50,Math.min(170,Math.max(8,(i===1?148:46+o*27)-k*(i===1?9:1.7)+Math.sin(k*.84+o*2)*12+Math.cos(k*2.1)*5+(a.tab||0)*Math.cos(k)*8))].join(",")).join(" ");return e.jsxs("g",{children:[e.jsx("polygon",{points:"0,180 "+l+" 600,180",fill:c[o],opacity:i===1?.08:.025}),e.jsx("polyline",{points:l,stroke:c[o],strokeWidth:"1.55",fill:"none"})]},o)})]})}const g=a.selected||0;a.tab;const d=[..."Competitor scan|Inbox triage|Northwind numbers|Standup notes|Weekly update|Invoice reminders|Nightly evals".split("|"),...a.added||[]],r=d[g];return e.jsxs("div",{className:"workspace-agent-schedules",children:[e.jsx("style",{children:`.workspace-agent-schedules{
& , & *{box-sizing:border-box;min-width:0}
container-type:inline-size;display:block;width:100%;font:500 12px/1.5 'Inter Variable',Inter,system-ui,sans-serif;letter-spacing:-.02em;text-align:left;
--back:#0f0f11;--page:#151517;--tile:#1e1e21;--high:#27272a;--line:#313135;--ink:#ededee;--sub:#acacb4;--blue:#52aeff;--green:#4ed698;--orange:#ffb543;--red:#ff7467;
color-scheme:dark;background:var(--back);color:var(--ink);border-radius:10px;overflow:hidden;
& :is(p,h1,h2,h3,h4){margin:0}
& :is(button,input,select,textarea){font:inherit;letter-spacing:inherit;color:inherit;background:var(--high);border:0;padding:6px 9px;border-radius:6px;max-width:100%}
& :is(button,select){cursor:pointer}
& button{display:inline-flex;justify-content:center;align-items:center;gap:6px;line-height:1.35;transition:filter .18s}
& button:hover{filter:brightness(1.24);background-color:var(--line)}
& button:disabled{opacity:.55;cursor:default}
& :focus-visible{outline:2px solid var(--blue);outline-offset:-1px}
& svg{flex-shrink:0}
& .frame{display:flex;gap:3px;height:clamp(610px,63cqw,850px);padding:5px;position:relative;overflow:hidden;font-size:clamp(12px,1.14cqw,14px);font-variant-numeric:tabular-nums}
& .body,& .side,& .details{overflow:auto;scrollbar-width:thin;scrollbar-color:var(--line) transparent;padding:15px;border-radius:9px}
& .body{background:var(--page);flex:1}
& .body>.bar:first-child>b:first-child,& .body>.between:first-child>b:first-child{font-size:1.18em;letter-spacing:-.025em}
& .side button.active{font-weight:650}
& .side input{margin:5px 0 8px;background:var(--tile)}
& .side .ghost:hover{color:var(--ink)}
& .frame :is(input,textarea)::placeholder{color:var(--sub)}
& .frame b{font-weight:630}
& .details h3{margin-top:16px}
& .details .box.soft{line-height:1.65}
& .frame p{line-height:1.6}
& .frame .tag{font-weight:550}
& .list>.item{border-radius:4px}
& .frame :is(button,input,select,textarea){outline-offset:2px}

& .details{background:var(--tile);width:27%;flex-shrink:0}
& .side{width:18%;padding:7px;display:flex;flex-direction:column;gap:3px}
& .side button{justify-content:flex-start;width:100%;text-align:left}
& .side.compact{width:40px;padding:4px}
& .side.compact button{justify-content:center}
& .side.compact :is(span,small,input){display:none}
& .row,& .bar,& .between{display:flex;align-items:center;gap:9px}
& .bar,& .between{flex-wrap:wrap;justify-content:space-between}
& .bar{margin-bottom:17px}
& .wrap{flex-wrap:wrap}
& .stack{display:flex;flex-direction:column;gap:10px}
& .fill{flex:1}
& .grid{display:grid;gap:9px;grid-template-columns:repeat(auto-fit,minmax(min(100%,var(--unit,160px)),1fr))}
& .box,& .list{background:var(--tile);border-radius:10px;padding:14px}
& .list{padding:4px 12px}
& .item{display:flex;width:100%;justify-content:flex-start;text-align:left;align-items:center;gap:10px;padding:11px 7px;border-radius:6px;background:transparent}
& .list>.item+.item{border-top:1px solid color-mix(in srgb,var(--line) 45%, transparent)}
& .soft,& .active{color:var(--ink);background:var(--high)}
& .ghost{background:transparent;color:var(--sub)}
& .primary{background:var(--ink);color:var(--back);font-weight:650}
& .primary:hover{background:var(--ink);filter:brightness(.88)}
& .tag{padding:2px 6px;border-radius:4px;display:inline-block;font-size:.9em;background:color-mix(in srgb,currentColor 12%,transparent)}
& .label,& small,& .sub{color:var(--sub)}
& small{display:block;font-size:.94em;font-weight:460}
& h1{font-size:1.85em;font-weight:600;line-height:1.25;letter-spacing:-.045em}
& h2{font-size:1.4em;font-weight:600;letter-spacing:-.03em}
& h3{font-size:1.11em;font-weight:640;margin:22px 0 9px}
& .rail{height:5px;background:var(--line);border-radius:5px;overflow:hidden;display:flex}
& .mark{display:inline-grid;place-items:center;flex-shrink:0;font-weight:700;width:2.1em;height:2.1em;border-radius:7px;letter-spacing:0}
& .toggle{width:27px;height:15px;padding:2px;border-radius:20px;justify-content:flex-start;background:var(--line);flex-shrink:0}
& .toggle:before{content:'';width:11px;height:11px;border-radius:50%;background:white;box-shadow:0 1px 3px #0004}
& .toggle[aria-checked=true]{background:#177acd;justify-content:flex-end}
& .center{max-width:680px;margin:3cqw auto}
& .pop{position:absolute;inset:0;display:grid;place-items:center;padding:18px;background:#08080a99;z-index:10}
& .pop>.box{width:min(375px,100%);padding:22px;border:1px solid var(--line);max-height:100%;overflow:auto;box-shadow:0 10px 80px #0005}
& .toast{position:absolute;bottom:20px;left:50%;transform:translateX(-50%);background:var(--ink);color:var(--back);box-shadow:0 4px 22px #0005;z-index:20}
& .dots{background-image:radial-gradient(var(--line) .7px,transparent .8px);background-size:16px 16px}
& .only-small{display:none}
@container(max-width:850px){& .side:not(.compact){width:150px}& .frame{height:640px}& .details{width:29%}}
@container(max-width:760px){& .side:not(.compact),& .side.compact{display:none}& .only-small{display:inline-flex}& .frame{flex-wrap:wrap;height:auto;min-height:575px;max-height:750px;overflow:auto;align-content:flex-start}& .details,& .body{width:100%;flex:1 0 100%;overflow:visible;padding:12px}& .body{min-height:400px}& .body:last-of-type{flex-grow:1}& .grid{--unit:135px!important}& .item{gap:6px}& .wide{overflow:auto}& .wide>*{min-width:540px}& .hide-small{display:none}}
}[data-theme=light] .workspace-agent-schedules{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:i=>{i.key==="Escape"&&h(n=>({...n,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(a.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>s("compact",!(a.compact??!1)),children:[e.jsx(j,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Fieldwork ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:a.navSearch||"",onChange:i=>s("navSearch",i.target.value)}),"Thread|Inbox|Tasks|Memory|Agents|Skills|#Workspace|Schedules|Activity|Usage|Permissions|Settings".split("|").map((i,n)=>{const t=[N,C,z,S,A,R,M][n%7];return i.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:i.slice(1)},i):i.toLowerCase().includes((a.navSearch||"").toLowerCase())?e.jsxs("button",{title:i,className:(a.nav||"Schedules")===i?"active":"ghost",onClick:()=>s("nav",i==="Schedules"?null:i),children:[e.jsx(t,{size:14}),e.jsx("span",{children:i})]},i):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>s("nav","Alex Morgan"),children:[e.jsx(T,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsxs("section",{className:"body ",children:[e.jsxs("div",{className:"bar",children:[e.jsx("b",{children:"Schedules"}),e.jsxs("button",{onClick:()=>s("paused",!a.paused),children:[a.paused?"Resume":"Pause"," run"]})]}),e.jsxs("div",{className:"",children:[e.jsx("h3",{children:"Around now"}),e.jsxs("div",{className:"box",children:[e.jsx("small",{children:"Agent activity · 1 action / 10 min"}),x(1,120),e.jsxs("div",{className:"between",children:[e.jsx("small",{children:"9:00"}),"12:00 → Next · Competitor scan",e.jsx("small",{children:"20:00"})]})]}),e.jsx("h3",{children:"Schedules"}),d.map((i,n)=>e.jsxs("div",{className:"row "+(g===n?"active":""),children:[e.jsxs("button",{className:"item fill",style:{paddingBlock:8},onClick:()=>s("selected",n),children:[e.jsxs("span",{style:{width:"38%",paddingLeft:n%3*5},children:[i,e.jsx("small",{children:["Every Saturday","Every 2 hours","Every weekday"][n%3]})]}),e.jsx("span",{className:"fill",children:a[i]===!1?"Paused":"Today "+(13+n)+":30"}),m(a["run"+i]?"Running":"Done",a["run"+i]?0:2)]}),u(i,!0)]},n))]})]}),e.jsxs("aside",{className:"details stack",children:[e.jsxs("div",{className:"row",children:[b(r,g),e.jsx("b",{children:r})]}),e.jsx("small",{children:"Every Saturday at 13:30"}),e.jsx("button",{className:"primary",onClick:()=>s("run"+r,!a["run"+r]),children:a["run"+r]?"Stop run":"Run now"}),e.jsx("h3",{children:"Next runs"}),e.jsx("p",{children:"Today · 13:30"}),e.jsx("p",{children:"Dec 19 · 13:30"}),e.jsx("h3",{children:"Last runs"}),e.jsx("p",{children:"2 updates found · Done"}),e.jsx("p",{children:"No changes · Done"})]}),a.nav&&e.jsx("div",{className:"pop",onClick:()=>s("nav",null),children:e.jsxs("div",{className:"box stack",onClick:i=>i.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:a.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>s("nav",null),children:e.jsx(v,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Fieldwork ·"," ",a.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>h({}),children:"Return to Schedules"})]})}),a.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>w(null),children:[a.notice,e.jsx(v,{size:12})]})]})]})}W("h",Object.freeze(Object.defineProperty({__proto__:null,default:Q},Symbol.toStringTag,{value:"Module"})))})}}));
