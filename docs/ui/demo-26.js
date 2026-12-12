System.register(["./runtime.js"],(function(W,H){"use strict";var j,e,N,C,z,S,A,R,M,I,T,f,P,q,D,O,E;return{setters:[b=>{j=b.r,e=b.j,N=b.P,C=b.L,z=b.I,S=b.a,A=b.F,R=b.U,M=b.S,I=b.C,T=b.b,f=b.X,P=b.d,q=b.e,D=b.f,O=b.R,E=b.g}],execute:(function(){function b(){const[a,h]=j.useState({}),n=(i,l)=>h(d=>({...d,[i]:l})),k=i=>n("notice",i),x=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function w(i,l=0){const d=x[l%x.length];return e.jsx("span",{"aria-hidden":!0,className:"mark",style:{color:d,background:d+"21"},children:i.slice(0,1).toUpperCase()})}function m(i,l=0){return e.jsx("div",{className:"rail",children:e.jsx("span",{style:{width:i+"%",background:x[l%x.length]}})})}function v(i,l="tab"){return e.jsx("div",{className:"row wrap",style:{gap:2},children:i.split("|").map((d,s)=>e.jsx("button",{"aria-pressed":(a[l]||0)===s,className:(a[l]||0)===s?"active":"ghost",onClick:()=>n(l,s),children:d},d))})}function g(i=1,l=165){return e.jsxs("svg",{width:"100%",height:l,viewBox:"0 0 600 180",preserveAspectRatio:"none",role:"img","aria-label":"Weekly trend",children:[[30,75,120,165].map(d=>e.jsx("path",{d:"M0 "+d+"H600",stroke:"var(--line)",strokeWidth:".7"},d)),Array.from({length:i},(d,s)=>{let t=Array.from({length:13},(o,r)=>[r*50,Math.min(170,Math.max(8,(i===1?148:46+s*27)-r*(i===1?9:1.7)+Math.sin(r*.84+s*2)*12+Math.cos(r*2.1)*5+(a.tab||0)*Math.cos(r)*8))].join(",")).join(" ");return e.jsxs("g",{children:[e.jsx("polygon",{points:"0,180 "+t+" 600,180",fill:x[s],opacity:i===1?.08:.025}),e.jsx("polyline",{points:t,stroke:x[s],strokeWidth:"1.55",fill:"none"})]},s)})]})}function u(i){return e.jsx("div",{className:"grid",style:{"--unit":"110px"},children:i.split("|").map((l,d)=>{let[s,t,o]=l.split(":");return e.jsxs("div",{className:"box",children:[e.jsx("small",{children:s}),e.jsxs("div",{className:"row wrap",children:[e.jsx("h2",{children:t}),e.jsx("small",{style:{color:o?.startsWith("-")?"var(--red)":"var(--green)"},children:o})]})]},s)})})}a.selected,a.tab;const c=[..."Sonnet 5.5|Opus 5.5|GPT-6|Gemini 3 Pro|Haiku 5.5".split("|"),...a.added||[]];return e.jsxs("div",{className:"workspace-agent-analytics",children:[e.jsx("style",{children:`.workspace-agent-analytics{
& , & *{box-sizing:border-box;min-width:0}
container-type:inline-size;display:block;width:100%;font:500 12px/1.5 'Inter Variable',Inter,system-ui,sans-serif;letter-spacing:-.02em;text-align:left;
--back:#0f0f11;--page:#151517;--tile:#1e1e21;--high:#27272a;--line:#313135;--ink:#ededee;--sub:#9e9ea6;--blue:#52aeff;--green:#4ed698;--orange:#ffb543;--red:#ff7467;
color-scheme:dark;background:var(--back);color:var(--ink);border-radius:10px;overflow:hidden;
& :is(p,h1,h2,h3,h4){margin:0}
& :is(button,input,select,textarea){font:inherit;letter-spacing:inherit;color:inherit;background:var(--high);border:0;padding:6px 9px;border-radius:6px;max-width:100%}
& :is(button,select){cursor:pointer}
& button{display:inline-flex;justify-content:center;align-items:center;gap:6px;line-height:1.35;transition:filter .18s}
& button:hover{filter:brightness(1.24);background-color:var(--line)}
& button:disabled{opacity:.55;cursor:default}
& :focus-visible{outline:2px solid var(--blue);outline-offset:-1px}
& svg{flex-shrink:0}
& .frame{display:flex;gap:3px;height:clamp(610px,63cqw,850px);padding:5px;position:relative;overflow:hidden;font-size:clamp(11px,1cqw,14px)}
& .body,& .side,& .details{overflow:auto;scrollbar-width:thin;scrollbar-color:var(--line) transparent;padding:15px;border-radius:9px}
& .body{background:var(--page);flex:1}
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
& small{display:block;font-size:.92em;font-weight:450}
& h1{font-size:1.85em;font-weight:600;line-height:1.25;letter-spacing:-.045em}
& h2{font-size:1.4em;font-weight:600;letter-spacing:-.03em}
& h3{font-size:1.06em;font-weight:600;margin:22px 0 9px}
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
}[data-theme=light] .workspace-agent-analytics{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:i=>{i.key==="Escape"&&h(l=>({...l,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(a.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>n("compact",!(a.compact??!1)),children:[e.jsx(N,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Northwind ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:a.navSearch||"",onChange:i=>n("navSearch",i.target.value)}),"Overview|Agents|Executions|Workflows|Runs|Workload|Guardrails|Releases".split("|").map((i,l)=>{const d=[C,z,S,A,R,M,I][l%7];return i.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:i.slice(1)},i):i.toLowerCase().includes((a.navSearch||"").toLowerCase())?e.jsxs("button",{title:i,className:(a.nav||"Agents")===i?"active":"ghost",onClick:()=>n("nav",i==="Agents"?null:i),children:[e.jsx(d,{size:14}),e.jsx("span",{children:i})]},i):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>n("nav","Alex Morgan"),children:[e.jsx(T,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsxs("section",{className:"body ",children:[e.jsxs("div",{className:"bar",children:[e.jsx("b",{children:"Support Copilot"}),v("Last 7d|Last 14d|Last 30d")]}),e.jsxs("div",{className:"stack ",children:[u("Agent runs:12.4k:+8%|Success rate:94.9%:+1.1%|Tokens used:48.3M:+2.9M|Most used:Sonnet 5.5"),e.jsxs("div",{className:"box fill",children:[e.jsx("small",{children:"Tokens by model"}),e.jsx("h1",{children:"48,300,000"}),g(5,200),e.jsxs("div",{className:"between",children:[e.jsx("small",{children:"Nov 1"}),e.jsx("small",{children:"Today"})]})]}),e.jsx("div",{className:"between",children:e.jsx("h3",{children:"Models"})}),e.jsx("div",{className:"list",children:c.map((i,l)=>e.jsxs("button",{className:"item "+(a.selected===l?"active":""),onClick:()=>{n("selected",l),k(i+" · "+(80-l*9)+" runs in this period")},children:[w(i,l),e.jsx("span",{className:"fill",children:i}),e.jsx("div",{className:"fill",children:m(91-l*13,l)}),(15-l*2.3).toFixed(1),"M · ",97-l,"% · $",842-l*138]},i))})]})]}),a.nav&&e.jsx("div",{className:"pop",onClick:()=>n("nav",null),children:e.jsxs("div",{className:"box stack",onClick:i=>i.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:a.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>n("nav",null),children:e.jsx(f,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Northwind ·"," ",a.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>h({}),children:"Return to Agents"})]})}),a.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>k(null),children:[a.notice,e.jsx(f,{size:12})]})]})]})}W("a",Object.freeze(Object.defineProperty({__proto__:null,default:b},Symbol.toStringTag,{value:"Module"})));function F(){const[a,h]=j.useState({}),n=(c,i)=>h(l=>({...l,[c]:i})),k=c=>n("notice",c),x=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function w(c,i=0){const l=x[i%x.length];return e.jsx("span",{"aria-hidden":!0,className:"mark",style:{color:l,background:l+"21"},children:c.slice(0,1).toUpperCase()})}function m(c,i=0){return e.jsx("span",{className:"tag",style:{color:x[i%x.length]},children:c})}const v=a.selected||0;a.tab;const g=[..."Weekly support digest|Ticket #5012 · Refund request|Look up order #1043|Review digest|Ticket #4922 · Forward message|Refund $240 · order #1043|Carrier tracking #4622|Ticket #4420 · invoice copy|Competitor pricing scan|Reply · invoice copy|Reply · refund #4132".split("|"),...a.added||[]],u=g[v];return e.jsxs("div",{className:"workspace-agent-executions",children:[e.jsx("style",{children:`.workspace-agent-executions{
& , & *{box-sizing:border-box;min-width:0}
container-type:inline-size;display:block;width:100%;font:500 12px/1.5 'Inter Variable',Inter,system-ui,sans-serif;letter-spacing:-.02em;text-align:left;
--back:#0f0f11;--page:#151517;--tile:#1e1e21;--high:#27272a;--line:#313135;--ink:#ededee;--sub:#9e9ea6;--blue:#52aeff;--green:#4ed698;--orange:#ffb543;--red:#ff7467;
color-scheme:dark;background:var(--back);color:var(--ink);border-radius:10px;overflow:hidden;
& :is(p,h1,h2,h3,h4){margin:0}
& :is(button,input,select,textarea){font:inherit;letter-spacing:inherit;color:inherit;background:var(--high);border:0;padding:6px 9px;border-radius:6px;max-width:100%}
& :is(button,select){cursor:pointer}
& button{display:inline-flex;justify-content:center;align-items:center;gap:6px;line-height:1.35;transition:filter .18s}
& button:hover{filter:brightness(1.24);background-color:var(--line)}
& button:disabled{opacity:.55;cursor:default}
& :focus-visible{outline:2px solid var(--blue);outline-offset:-1px}
& svg{flex-shrink:0}
& .frame{display:flex;gap:3px;height:clamp(610px,63cqw,850px);padding:5px;position:relative;overflow:hidden;font-size:clamp(11px,1cqw,14px)}
& .body,& .side,& .details{overflow:auto;scrollbar-width:thin;scrollbar-color:var(--line) transparent;padding:15px;border-radius:9px}
& .body{background:var(--page);flex:1}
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
& small{display:block;font-size:.92em;font-weight:450}
& h1{font-size:1.85em;font-weight:600;line-height:1.25;letter-spacing:-.045em}
& h2{font-size:1.4em;font-weight:600;letter-spacing:-.03em}
& h3{font-size:1.06em;font-weight:600;margin:22px 0 9px}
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
}[data-theme=light] .workspace-agent-executions{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:c=>{c.key==="Escape"&&h(i=>({...i,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(a.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>n("compact",!(a.compact??!1)),children:[e.jsx(N,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Northwind ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:a.navSearch||"",onChange:c=>n("navSearch",c.target.value)}),"Overview|Agents|Executions|Workflows|Runs|Workload|Guardrails|Releases".split("|").map((c,i)=>{const l=[C,z,S,A,R,M,I][i%7];return c.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:c.slice(1)},c):c.toLowerCase().includes((a.navSearch||"").toLowerCase())?e.jsxs("button",{title:c,className:(a.nav||"Executions")===c?"active":"ghost",onClick:()=>n("nav",c==="Executions"?null:c),children:[e.jsx(l,{size:14}),e.jsx("span",{children:c})]},c):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>n("nav","Alex Morgan"),children:[e.jsx(T,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsxs("section",{className:"body ",children:[e.jsxs("div",{className:"bar",children:[e.jsx("b",{children:"Support Ops"}),e.jsxs("button",{onClick:()=>n("paused",!a.paused),children:[a.paused?"Resume":"Pause"," run"]})]}),e.jsxs("div",{className:"",children:[e.jsx("div",{className:"between",style:{paddingLeft:"39%"},children:Array.from({length:6},(c,i)=>e.jsxs("small",{children:[i*10,"s"]},i))}),g.map((c,i)=>e.jsx("div",{className:"row "+(v===i?"active":""),children:e.jsxs("button",{className:"item fill",style:{paddingBlock:8},onClick:()=>n("selected",i),children:[e.jsx("span",{style:{width:"38%",paddingLeft:i%3*5},children:c}),e.jsx("div",{className:"fill",style:{background:"repeating-linear-gradient(90deg,var(--line) 0 1px,transparent 1px 20%)"},children:e.jsx("div",{style:{marginLeft:i*75/g.length+"%",width:5+i*7%18+"%",height:13,borderRadius:3,background:x[i%6]+"55",borderLeft:"2px solid "+x[i%6]}})}),e.jsx("small",{children:a.paused?"Paused":i*2%9+1+"s"})]})},i))]})]}),e.jsxs("aside",{className:"details stack",children:[e.jsxs("div",{className:"row",children:[w(u,v),e.jsx("b",{children:u})]}),e.jsx("p",{children:"Time · 14:35:22"}),e.jsx("p",{children:"Trigger · Handoff"}),e.jsx("p",{children:"Cost · $0.22 · 1.7k tokens"}),e.jsx("p",{className:"box soft",children:"The request exceeds the automatic approval limit."}),a[u]?m(a[u],2):e.jsxs("div",{className:"row",children:[e.jsx("button",{onClick:()=>n(u,"Rejected"),children:"Reject"}),e.jsxs("button",{className:"primary",onClick:()=>n(u,"Approved"),children:[e.jsx(P,{size:13}),"Approve"]})]}),e.jsx("h3",{children:"Steps"}),e.jsx("p",{children:"Check policy"}),e.jsx("p",{children:"Ask for approval"})]}),a.nav&&e.jsx("div",{className:"pop",onClick:()=>n("nav",null),children:e.jsxs("div",{className:"box stack",onClick:c=>c.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:a.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>n("nav",null),children:e.jsx(f,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Northwind ·"," ",a.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>h({}),children:"Return to Executions"})]})}),a.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>k(null),children:[a.notice,e.jsx(f,{size:12})]})]})]})}W("b",Object.freeze(Object.defineProperty({__proto__:null,default:F},Symbol.toStringTag,{value:"Module"})));function B(){const[a,h]=j.useState({}),n=(s,t)=>h(o=>({...o,[s]:t})),k=s=>n("notice",s),x=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function w(s,t=0){const o=x[t%x.length];return e.jsx("span",{"aria-hidden":!0,className:"mark",style:{color:o,background:o+"21"},children:s.slice(0,1).toUpperCase()})}function m(s,t=0){return e.jsx("span",{className:"tag",style:{color:x[t%x.length]},children:s})}function v(s,t=0){return e.jsx("div",{className:"rail",children:e.jsx("span",{style:{width:s+"%",background:x[t%x.length]}})})}function g(s,t=!1){let o=a[s]??t;return e.jsx("button",{type:"button",role:"switch","aria-checked":o,"aria-label":s,className:"toggle",onClick:()=>n(s,!o)})}function u(s=22,t=0,o=80){return e.jsx("div",{className:"row",style:{height:o,alignItems:"end",gap:4},children:Array.from({length:s},(r,p)=>e.jsx("div",{className:"fill",style:{height:12+Math.abs(Math.sin(p*35+4)*50)+p*27/s+"%",background:x[t],opacity:p<s/2?.35:.85,borderRadius:2}},p))})}function c(s,t){return e.jsx("select",{"aria-label":s,value:a[s]??t.split("|")[0],onChange:o=>n(s,o.target.value),children:t.split("|").map(o=>e.jsx("option",{children:o},o))})}const i=a.selected||0;a.tab;const l=[..."Credit numbers & IBANs|Prompt injection|Refund limit|Delivery promises|Read-only research|Spend cap|Competitor mentions".split("|"),...a.added||[]],d=l[i];return e.jsxs("div",{className:"workspace-agent-guardrails",children:[e.jsx("style",{children:`.workspace-agent-guardrails{
& , & *{box-sizing:border-box;min-width:0}
container-type:inline-size;display:block;width:100%;font:500 12px/1.5 'Inter Variable',Inter,system-ui,sans-serif;letter-spacing:-.02em;text-align:left;
--back:#0f0f11;--page:#151517;--tile:#1e1e21;--high:#27272a;--line:#313135;--ink:#ededee;--sub:#9e9ea6;--blue:#52aeff;--green:#4ed698;--orange:#ffb543;--red:#ff7467;
color-scheme:dark;background:var(--back);color:var(--ink);border-radius:10px;overflow:hidden;
& :is(p,h1,h2,h3,h4){margin:0}
& :is(button,input,select,textarea){font:inherit;letter-spacing:inherit;color:inherit;background:var(--high);border:0;padding:6px 9px;border-radius:6px;max-width:100%}
& :is(button,select){cursor:pointer}
& button{display:inline-flex;justify-content:center;align-items:center;gap:6px;line-height:1.35;transition:filter .18s}
& button:hover{filter:brightness(1.24);background-color:var(--line)}
& button:disabled{opacity:.55;cursor:default}
& :focus-visible{outline:2px solid var(--blue);outline-offset:-1px}
& svg{flex-shrink:0}
& .frame{display:flex;gap:3px;height:clamp(610px,63cqw,850px);padding:5px;position:relative;overflow:hidden;font-size:clamp(11px,1cqw,14px)}
& .body,& .side,& .details{overflow:auto;scrollbar-width:thin;scrollbar-color:var(--line) transparent;padding:15px;border-radius:9px}
& .body{background:var(--page);flex:1}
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
& small{display:block;font-size:.92em;font-weight:450}
& h1{font-size:1.85em;font-weight:600;line-height:1.25;letter-spacing:-.045em}
& h2{font-size:1.4em;font-weight:600;letter-spacing:-.03em}
& h3{font-size:1.06em;font-weight:600;margin:22px 0 9px}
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
}[data-theme=light] .workspace-agent-guardrails{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:s=>{s.key==="Escape"&&h(t=>({...t,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(a.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>n("compact",!(a.compact??!1)),children:[e.jsx(N,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Northwind ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:a.navSearch||"",onChange:s=>n("navSearch",s.target.value)}),"Overview|Agents|Executions|Workflows|Runs|Workload|Guardrails|Releases".split("|").map((s,t)=>{const o=[C,z,S,A,R,M,I][t%7];return s.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:s.slice(1)},s):s.toLowerCase().includes((a.navSearch||"").toLowerCase())?e.jsxs("button",{title:s,className:(a.nav||"Guardrails")===s?"active":"ghost",onClick:()=>n("nav",s==="Guardrails"?null:s),children:[e.jsx(o,{size:14}),e.jsx("span",{children:s})]},s):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>n("nav","Alex Morgan"),children:[e.jsx(T,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsxs("section",{className:"body ",children:[e.jsxs("div",{className:"bar",children:[e.jsx("b",{children:"Guardrails"}),e.jsxs("button",{className:"primary",onClick:()=>n("dialog",!0),children:[e.jsx(q,{size:13}),"New rule"]}),a.dialog&&e.jsx("div",{className:"pop",children:e.jsxs("form",{className:"box stack",onSubmit:s=>{s.preventDefault(),a.name?.trim()&&h(t=>({...t,added:[...t.added||[],t.name.trim()],selected:l.length,dialog:!1,name:"",query:"",tab:0}))},children:[e.jsx("h2",{children:"New rule"}),e.jsx("input",{autoFocus:!0,"aria-label":"Name",placeholder:"Name",required:!0,value:a.name||"",onChange:s=>n("name",s.target.value)}),e.jsxs("div",{className:"between",children:[e.jsx("button",{type:"button",onClick:()=>n("dialog",!1),children:"Cancel"}),e.jsx("button",{className:"primary",children:"Create"})]})]})})]}),e.jsxs("div",{className:"",children:[e.jsx("h3",{children:"1,310 checks in the last hour"}),v(88),e.jsx("small",{children:"Passed 1,255　 Flagged 33　 Blocked 22"}),e.jsx("h3",{children:"Rules"}),l.map((s,t)=>e.jsxs("div",{className:"row "+(i===t?"active":""),children:[e.jsxs("button",{className:"item fill",style:{paddingBlock:8},onClick:()=>n("selected",t),children:[e.jsxs("span",{style:{width:"38%",paddingLeft:t%3*5},children:[s,e.jsx("small",{children:"Checks before every action"})]}),e.jsx("div",{className:"fill",children:u(16,t%5,12)}),m(["Block","Monitor","Ask you"][t%3],t%3+1)]}),g(s,!0)]},t))]})]}),e.jsxs("aside",{className:"details stack",children:[e.jsxs("div",{className:"row",children:[w(d,i),e.jsx("b",{children:d})]}),e.jsx("p",{children:"Ask before a refund over $200."}),c(d+"mode","Enforce|Monitor only"),e.jsxs("div",{className:"box soft stack",children:[e.jsx("p",{children:"Refund $240 for order #1043 · arrived damaged"}),a[d]?m(a[d],2):e.jsxs("div",{className:"row",children:[e.jsx("button",{onClick:()=>n(d,"Rejected"),children:"Reject"}),e.jsxs("button",{className:"primary",onClick:()=>n(d,"Approved"),children:[e.jsx(P,{size:13}),"Approve"]})]})]}),e.jsx("h3",{children:"Test this rule"}),e.jsx("input",{type:"number",placeholder:"Amount",onChange:s=>n("amount",+s.target.value)}),a.amount>200?"Requires approval":"Within limit"]}),a.nav&&e.jsx("div",{className:"pop",onClick:()=>n("nav",null),children:e.jsxs("div",{className:"box stack",onClick:s=>s.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:a.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>n("nav",null),children:e.jsx(f,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Northwind ·"," ",a.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>h({}),children:"Return to Guardrails"})]})}),a.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>k(null),children:[a.notice,e.jsx(f,{size:12})]})]})]})}W("c",Object.freeze(Object.defineProperty({__proto__:null,default:B},Symbol.toStringTag,{value:"Module"})));function G(){const[a,h]=j.useState({}),n=(t,o)=>h(r=>({...r,[t]:o})),k=t=>n("notice",t),x=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function w(t,o=0){const r=x[o%x.length];return e.jsx("span",{"aria-hidden":!0,className:"mark",style:{color:r,background:r+"21"},children:t.slice(0,1).toUpperCase()})}function m(t,o=0){return e.jsx("span",{className:"tag",style:{color:x[o%x.length]},children:t})}function v(t,o="tab"){return e.jsx("div",{className:"row wrap",style:{gap:2},children:t.split("|").map((r,p)=>e.jsx("button",{"aria-pressed":(a[o]||0)===p,className:(a[o]||0)===p?"active":"ghost",onClick:()=>n(o,p),children:r},r))})}const g=a.selected||0,u=a.tab||0,c=[..."Migrate users table|Review PR #482|Weekly metrics digest|Clean up CRM contacts|Release notes v2.4|Onboarding emails|API migration|Dependency audit".split("|"),...a.added||[]],i=c[g],l="Needs you|Running|Done".split("|"),d=(t,o)=>a[t]??o%l.length,s="Split users into accounts and profiles.|Check webhook handling and retries.|Summarize activity this week.|Merge duplicate contacts.|Draft a release summary.|Rewrite three welcome emails.|Validate existing integrations.|Check packages for updates.".split("|");return e.jsxs("div",{className:"workspace-agent-inbox-board",children:[e.jsx("style",{children:`.workspace-agent-inbox-board{
& , & *{box-sizing:border-box;min-width:0}
container-type:inline-size;display:block;width:100%;font:500 12px/1.5 'Inter Variable',Inter,system-ui,sans-serif;letter-spacing:-.02em;text-align:left;
--back:#0f0f11;--page:#151517;--tile:#1e1e21;--high:#27272a;--line:#313135;--ink:#ededee;--sub:#9e9ea6;--blue:#52aeff;--green:#4ed698;--orange:#ffb543;--red:#ff7467;
color-scheme:dark;background:var(--back);color:var(--ink);border-radius:10px;overflow:hidden;
& :is(p,h1,h2,h3,h4){margin:0}
& :is(button,input,select,textarea){font:inherit;letter-spacing:inherit;color:inherit;background:var(--high);border:0;padding:6px 9px;border-radius:6px;max-width:100%}
& :is(button,select){cursor:pointer}
& button{display:inline-flex;justify-content:center;align-items:center;gap:6px;line-height:1.35;transition:filter .18s}
& button:hover{filter:brightness(1.24);background-color:var(--line)}
& button:disabled{opacity:.55;cursor:default}
& :focus-visible{outline:2px solid var(--blue);outline-offset:-1px}
& svg{flex-shrink:0}
& .frame{display:flex;gap:3px;height:clamp(610px,63cqw,850px);padding:5px;position:relative;overflow:hidden;font-size:clamp(11px,1cqw,14px)}
& .body,& .side,& .details{overflow:auto;scrollbar-width:thin;scrollbar-color:var(--line) transparent;padding:15px;border-radius:9px}
& .body{background:var(--page);flex:1}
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
& small{display:block;font-size:.92em;font-weight:450}
& h1{font-size:1.85em;font-weight:600;line-height:1.25;letter-spacing:-.045em}
& h2{font-size:1.4em;font-weight:600;letter-spacing:-.03em}
& h3{font-size:1.06em;font-weight:600;margin:22px 0 9px}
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
}[data-theme=light] .workspace-agent-inbox-board{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:t=>{t.key==="Escape"&&h(o=>({...o,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(a.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>n("compact",!(a.compact??!1)),children:[e.jsx(N,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Fieldwork ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:a.navSearch||"",onChange:t=>n("navSearch",t.target.value)}),"Thread|Inbox|Tasks|Memory|Skills|#Workspace|Schedules|Activity|Usage|Settings".split("|").map((t,o)=>{const r=[C,z,S,A,R,M,I][o%7];return t.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:t.slice(1)},t):t.toLowerCase().includes((a.navSearch||"").toLowerCase())?e.jsxs("button",{title:t,className:(a.nav||"Inbox")===t?"active":"ghost",onClick:()=>n("nav",t==="Inbox"?null:t),children:[e.jsx(r,{size:14}),e.jsx("span",{children:t})]},t):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>n("nav","Alex Morgan"),children:[e.jsx(T,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsxs("section",{className:"body ",children:[e.jsxs("div",{className:"bar",children:[v("All tasks|Open|Completed"),e.jsx("span",{className:"fill"}),e.jsx("button",{onClick:()=>n("list",!a.list),children:a.list?"Board":"List"}),e.jsxs("button",{className:"primary",onClick:()=>n("dialog",!0),children:[e.jsx(q,{size:13}),"New task"]}),a.dialog&&e.jsx("div",{className:"pop",children:e.jsxs("form",{className:"box stack",onSubmit:t=>{t.preventDefault(),a.name?.trim()&&h(o=>({...o,added:[...o.added||[],o.name.trim()],selected:c.length,dialog:!1,name:"",query:"",tab:0}))},children:[e.jsx("h2",{children:"New task"}),e.jsx("input",{autoFocus:!0,"aria-label":"Name",placeholder:"Name",required:!0,value:a.name||"",onChange:t=>n("name",t.target.value)}),e.jsxs("div",{className:"between",children:[e.jsx("button",{type:"button",onClick:()=>n("dialog",!1),children:"Cancel"}),e.jsx("button",{className:"primary",children:"Create"})]})]})})]}),e.jsx("div",{className:a.list?"stack":"grid",style:{"--unit":"145px",minHeight:"88%"},children:l.map((t,o)=>u===1&&o===l.length-1||u===2&&o!==l.length-1?null:e.jsxs("div",{className:"box stack",style:{padding:8},onDragOver:r=>r.preventDefault(),onDrop:r=>{r.preventDefault(),n(r.dataTransfer.getData("text/plain"),o)},children:[e.jsxs("div",{className:"bar",children:[e.jsx("b",{children:t}),c.filter((r,p)=>d(r,p)===o).length]}),c.map((r,p)=>d(r,p)===o&&e.jsxs("div",{className:"stack box soft",draggable:!0,onDragStart:y=>y.dataTransfer.setData("text/plain",r),children:[e.jsx("button",{className:"item",style:{padding:0},onClick:()=>n("selected",p),children:r}),e.jsx("small",{children:s[p]||"New task for review"}),e.jsxs("div",{className:"between",children:[e.jsx("button",{className:"ghost",onClick:()=>n(r,(o+1)%l.length),children:o===l.length-1?"Reopen":"Move →"}),m("#"+(482+p),o)]})]},p))]},t))})]}),e.jsxs("aside",{className:"details stack",children:[e.jsxs("div",{className:"row",children:[w(i,g),e.jsx("b",{children:i})]}),e.jsx("p",{children:s[g]}),e.jsxs("div",{className:"row",children:[e.jsx("button",{className:"primary",onClick:()=>n(i,2),children:"Approve"}),e.jsx("button",{onClick:()=>n(i,1),children:"Retry"})]}),e.jsxs("p",{children:["Status · ",l[d(i,g)]]}),e.jsx("p",{children:"Agent · Builder"}),e.jsx("h3",{children:"Steps"}),["Draft the exact schema","Load test at 20k a minute","Pick a queue","Deploy to staging"].map((t,o)=>e.jsxs("div",{className:"row",children:[o<2||a[i]==="Approved"?e.jsx(P,{size:13,color:"var(--blue)"}):e.jsx(D,{size:12})," ",t]},t)),e.jsx("h3",{children:"Artifacts"}),e.jsxs("div",{className:"row wrap",children:[m("ingest-design.md")," ",m("load-test-results.csv",2)," ",m("events.json",3)]})]}),a.nav&&e.jsx("div",{className:"pop",onClick:()=>n("nav",null),children:e.jsxs("div",{className:"box stack",onClick:t=>t.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:a.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>n("nav",null),children:e.jsx(f,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Fieldwork ·"," ",a.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>h({}),children:"Return to Inbox"})]})}),a.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>k(null),children:[a.notice,e.jsx(f,{size:12})]})]})]})}W("d",Object.freeze(Object.defineProperty({__proto__:null,default:G},Symbol.toStringTag,{value:"Module"})));function U(){const[a,h]=j.useState({}),n=(i,l)=>h(d=>({...d,[i]:l})),k=i=>n("notice",i),x=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function w(i,l=0){const d=x[l%x.length];return e.jsx("span",{"aria-hidden":!0,className:"mark",style:{color:d,background:d+"21"},children:i.slice(0,1).toUpperCase()})}function m(i,l=0){return e.jsx("span",{className:"tag",style:{color:x[l%x.length]},children:i})}function v(i,l=0){return e.jsx("div",{className:"rail",children:e.jsx("span",{style:{width:i+"%",background:x[l%x.length]}})})}const g=a.selected||0;a.tab;const u=[..."Incident lead|Fix writer|Error tracker|Code reader|Database|Deploy".split("|"),...a.added||[]],c=u[g];return e.jsxs("div",{className:"workspace-agent-investigation",children:[e.jsx("style",{children:`.workspace-agent-investigation{
& , & *{box-sizing:border-box;min-width:0}
container-type:inline-size;display:block;width:100%;font:500 12px/1.5 'Inter Variable',Inter,system-ui,sans-serif;letter-spacing:-.02em;text-align:left;
--back:#0f0f11;--page:#151517;--tile:#1e1e21;--high:#27272a;--line:#313135;--ink:#ededee;--sub:#9e9ea6;--blue:#52aeff;--green:#4ed698;--orange:#ffb543;--red:#ff7467;
color-scheme:dark;background:var(--back);color:var(--ink);border-radius:10px;overflow:hidden;
& :is(p,h1,h2,h3,h4){margin:0}
& :is(button,input,select,textarea){font:inherit;letter-spacing:inherit;color:inherit;background:var(--high);border:0;padding:6px 9px;border-radius:6px;max-width:100%}
& :is(button,select){cursor:pointer}
& button{display:inline-flex;justify-content:center;align-items:center;gap:6px;line-height:1.35;transition:filter .18s}
& button:hover{filter:brightness(1.24);background-color:var(--line)}
& button:disabled{opacity:.55;cursor:default}
& :focus-visible{outline:2px solid var(--blue);outline-offset:-1px}
& svg{flex-shrink:0}
& .frame{display:flex;gap:3px;height:clamp(610px,63cqw,850px);padding:5px;position:relative;overflow:hidden;font-size:clamp(11px,1cqw,14px)}
& .body,& .side,& .details{overflow:auto;scrollbar-width:thin;scrollbar-color:var(--line) transparent;padding:15px;border-radius:9px}
& .body{background:var(--page);flex:1}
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
& small{display:block;font-size:.92em;font-weight:450}
& h1{font-size:1.85em;font-weight:600;line-height:1.25;letter-spacing:-.045em}
& h2{font-size:1.4em;font-weight:600;letter-spacing:-.03em}
& h3{font-size:1.06em;font-weight:600;margin:22px 0 9px}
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
& .details{order:-1;width:26%}& .side{order:-2}}[data-theme=light] .workspace-agent-investigation{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:i=>{i.key==="Escape"&&h(l=>({...l,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(a.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>n("compact",!(a.compact??!1)),children:[e.jsx(N,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Northwind ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:a.navSearch||"",onChange:i=>n("navSearch",i.target.value)}),"Overview|Agents|Executions|Workflows|Runs|Workload|Guardrails|Releases".split("|").map((i,l)=>{const d=[C,z,S,A,R,M,I][l%7];return i.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:i.slice(1)},i):i.toLowerCase().includes((a.navSearch||"").toLowerCase())?e.jsxs("button",{title:i,className:(a.nav||"Investigation")===i?"active":"ghost",onClick:()=>n("nav",i==="Investigation"?null:i),children:[e.jsx(d,{size:14}),e.jsx("span",{children:i})]},i):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>n("nav","Alex Morgan"),children:[e.jsx(T,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsxs("section",{className:"body dots stack",children:[e.jsxs("div",{className:"between",children:[e.jsx("b",{children:"Latency spike"}),e.jsxs("div",{className:"row",children:[e.jsx("button",{"aria-label":"Zoom out",onClick:()=>n("zoom",Math.max(65,(a.zoom||100)-10)),children:"−"}),e.jsx("button",{"aria-label":"Zoom in",onClick:()=>n("zoom",Math.min(120,(a.zoom||100)+10)),children:"+"}),e.jsx("button",{className:"primary",onClick:()=>{n("running",!0),n("done",!1),setTimeout(()=>{n("running",!1),n("done",!0)},1800)},disabled:a.running,children:a.running?"Running…":"Run"})]})]}),e.jsxs("div",{style:{margin:"auto",width:"95%",padding:"30px 0",transform:"scale("+(a.zoom||100)/100+")"},children:[e.jsxs("button",{className:"box stack",style:{margin:"0 auto"},onClick:()=>n("selected",0),children:[e.jsx("b",{children:u[0]}),m(a.running?"Running":a.done?"Completed":"Ready",a.done?2:0)]}),e.jsx("div",{style:{width:"50%",height:27,borderRight:"1px solid var(--line)"}}),e.jsx("div",{className:"grid",style:{"--unit":"140px",borderTop:"1px solid var(--line)",paddingTop:13},children:u.slice(1).map((i,l)=>e.jsxs("button",{className:"box stack",style:{alignItems:"start",border:"1px solid "+(g===l+1?"var(--blue)":"var(--line)")},onClick:()=>n("selected",l+1),children:[e.jsxs("div",{className:"row",children:[w(i,l),e.jsx("b",{children:i})]}),e.jsx("small",{children:a[i]||["Read source data","Check the input","Prepare a summary","Review results"][l%4]}),m(a.done?"Done":a.running?"Running":l===0?"Needs you":"Queued",a.done?2:l===0?3:0)]},l))})]}),e.jsxs("div",{className:"box stack",children:[e.jsxs("div",{className:"between",children:[e.jsx("b",{children:c}),m(a.done?"Completed":"Trace",2)]}),e.jsxs("div",{className:"row",children:[e.jsx("input",{className:"fill",placeholder:"Step instructions",value:a[c]||"",onChange:i=>n(c,i.target.value)}),e.jsx("button",{onClick:()=>n("fixed"+c,!0),children:a["fixed"+c]?"Approved":"Approve"})]}),u.slice(0,5).map((i,l)=>e.jsxs("button",{className:"item",style:{padding:3},onClick:()=>n("selected",l),children:[e.jsx("span",{className:"fill",children:i}),e.jsx("div",{className:"fill",children:v(92-l*15,l)}),e.jsxs("small",{children:[l+1,"s"]})]},i))]})]}),a.nav&&e.jsx("div",{className:"pop",onClick:()=>n("nav",null),children:e.jsxs("div",{className:"box stack",onClick:i=>i.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:a.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>n("nav",null),children:e.jsx(f,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Northwind ·"," ",a.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>h({}),children:"Return to Investigation"})]})}),a.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>k(null),children:[a.notice,e.jsx(f,{size:12})]})]})]})}W("e",Object.freeze(Object.defineProperty({__proto__:null,default:U},Symbol.toStringTag,{value:"Module"})));function K(){const[a,h]=j.useState({}),n=(d,s)=>h(t=>({...t,[d]:s})),k=d=>n("notice",d),x=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function w(d,s=0){const t=x[s%x.length];return e.jsx("span",{"aria-hidden":!0,className:"mark",style:{color:t,background:t+"21"},children:d.slice(0,1).toUpperCase()})}function m(d,s="tab"){return e.jsx("div",{className:"row wrap",style:{gap:2},children:d.split("|").map((t,o)=>e.jsx("button",{"aria-pressed":(a[s]||0)===o,className:(a[s]||0)===o?"active":"ghost",onClick:()=>n(s,o),children:t},t))})}function v(d="Search…"){return e.jsx("input",{type:"search",style:{width:175},placeholder:d,"aria-label":d,value:a.query||"",onChange:s=>n("query",s.target.value)})}const g=a.selected||0,u=a.tab||0,c=d=>d.toLowerCase().includes((a.query||"").toLowerCase()),i=[..."Lead with the decision, then the reasons|Works from Vienna, CET|Nothing goes out to clients on Friday afternoon|Prices in euros with the sign after the number|Priya signs off on Northwind launches|Order events use JSON|Prepare the dashboard by 8:30|Deploy only on Tuesdays|Clients call API v1|Scores to one decimal".split("|"),...a.added||[]],l=i[g];return e.jsxs("div",{className:"workspace-agent-memory",children:[e.jsx("style",{children:`.workspace-agent-memory{
& , & *{box-sizing:border-box;min-width:0}
container-type:inline-size;display:block;width:100%;font:500 12px/1.5 'Inter Variable',Inter,system-ui,sans-serif;letter-spacing:-.02em;text-align:left;
--back:#0f0f11;--page:#151517;--tile:#1e1e21;--high:#27272a;--line:#313135;--ink:#ededee;--sub:#9e9ea6;--blue:#52aeff;--green:#4ed698;--orange:#ffb543;--red:#ff7467;
color-scheme:dark;background:var(--back);color:var(--ink);border-radius:10px;overflow:hidden;
& :is(p,h1,h2,h3,h4){margin:0}
& :is(button,input,select,textarea){font:inherit;letter-spacing:inherit;color:inherit;background:var(--high);border:0;padding:6px 9px;border-radius:6px;max-width:100%}
& :is(button,select){cursor:pointer}
& button{display:inline-flex;justify-content:center;align-items:center;gap:6px;line-height:1.35;transition:filter .18s}
& button:hover{filter:brightness(1.24);background-color:var(--line)}
& button:disabled{opacity:.55;cursor:default}
& :focus-visible{outline:2px solid var(--blue);outline-offset:-1px}
& svg{flex-shrink:0}
& .frame{display:flex;gap:3px;height:clamp(610px,63cqw,850px);padding:5px;position:relative;overflow:hidden;font-size:clamp(11px,1cqw,14px)}
& .body,& .side,& .details{overflow:auto;scrollbar-width:thin;scrollbar-color:var(--line) transparent;padding:15px;border-radius:9px}
& .body{background:var(--page);flex:1}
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
& small{display:block;font-size:.92em;font-weight:450}
& h1{font-size:1.85em;font-weight:600;line-height:1.25;letter-spacing:-.045em}
& h2{font-size:1.4em;font-weight:600;letter-spacing:-.03em}
& h3{font-size:1.06em;font-weight:600;margin:22px 0 9px}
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
}[data-theme=light] .workspace-agent-memory{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:d=>{d.key==="Escape"&&h(s=>({...s,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(a.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>n("compact",!(a.compact??!1)),children:[e.jsx(N,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Fieldwork ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:a.navSearch||"",onChange:d=>n("navSearch",d.target.value)}),"Thread|Inbox|Tasks|Memory|Agents|Skills|#Workspace|Schedules|Activity|Usage|Permissions|Settings".split("|").map((d,s)=>{const t=[C,z,S,A,R,M,I][s%7];return d.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:d.slice(1)},d):d.toLowerCase().includes((a.navSearch||"").toLowerCase())?e.jsxs("button",{title:d,className:(a.nav||"Memory")===d?"active":"ghost",onClick:()=>n("nav",d==="Memory"?null:d),children:[e.jsx(t,{size:14}),e.jsx("span",{children:d})]},d):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>n("nav","Alex Morgan"),children:[e.jsx(T,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsxs("section",{className:"body ",children:[e.jsxs("div",{className:"bar",children:[e.jsx("b",{children:"Memory"}),m("Saved|To review"),v("Search memory…"),e.jsxs("button",{className:"primary",onClick:()=>n("dialog",!0),children:[e.jsx(q,{size:13}),"Remember"]}),a.dialog&&e.jsx("div",{className:"pop",children:e.jsxs("form",{className:"box stack",onSubmit:d=>{d.preventDefault(),a.name?.trim()&&h(s=>({...s,added:[...s.added||[],s.name.trim()],selected:i.length,dialog:!1,name:"",query:"",tab:0}))},children:[e.jsx("h2",{children:"Remember"}),e.jsx("input",{autoFocus:!0,"aria-label":"Name",placeholder:"Name",required:!0,value:a.name||"",onChange:d=>n("name",d.target.value)}),e.jsxs("div",{className:"between",children:[e.jsx("button",{type:"button",onClick:()=>n("dialog",!1),children:"Cancel"}),e.jsx("button",{className:"primary",children:"Create"})]})]})})]}),i.map((d,s)=>a[d]==="Removed"||!c(d)||+(s===2||s===6)&&!a[d]&&!u||u&&(![2,6].includes(s)||a[d])?null:e.jsxs(O.Fragment,{children:[[0,4,7,9].includes(s)&&e.jsx("div",{className:"soft",style:{padding:9},children:["About you","Northwind","Platform","Evals"][[0,4,7,9].indexOf(s)]}),e.jsxs("button",{className:"item "+(g===s?"active":""),onClick:()=>n("selected",s),children:[e.jsx(E,{size:13}),e.jsx("span",{className:"fill",children:d}),e.jsxs("small",{children:[s%2?"Decision":"Thread"," · ",s+1,"h"]})]})]},s))]}),e.jsxs("aside",{className:"details stack",children:[e.jsxs("div",{className:"row",children:[w(l,g),e.jsx("b",{children:l})]}),e.jsx("p",{children:"Applies to · Everyone"}),e.jsxs("p",{children:["From a decision · ",g+1,"h ago"]}),e.jsx("h3",{children:"How it came up"}),e.jsx("div",{className:"box soft",children:l}),e.jsx("h3",{children:"Where it was used"}),e.jsx("p",{children:"Weekly update"}),e.jsx("p",{children:"Client dashboard"}),e.jsx("button",{onClick:()=>n(l,"Saved"),children:"Keep memory"}),e.jsx("button",{onClick:()=>n(l,"Removed"),children:"Forget"}),a[l]]}),a.nav&&e.jsx("div",{className:"pop",onClick:()=>n("nav",null),children:e.jsxs("div",{className:"box stack",onClick:d=>d.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:a.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>n("nav",null),children:e.jsx(f,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Fieldwork ·"," ",a.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>h({}),children:"Return to Memory"})]})}),a.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>k(null),children:[a.notice,e.jsx(f,{size:12})]})]})]})}W("f",Object.freeze(Object.defineProperty({__proto__:null,default:K},Symbol.toStringTag,{value:"Module"})));function V(){const[a,h]=j.useState({}),n=(r,p)=>h(y=>({...y,[r]:p})),k=r=>n("notice",r),x=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function w(r,p=0){const y=x[p%x.length];return e.jsx("span",{"aria-hidden":!0,className:"mark",style:{color:y,background:y+"21"},children:r.slice(0,1).toUpperCase()})}function m(r,p=0){return e.jsx("span",{className:"tag",style:{color:x[p%x.length]},children:r})}function v(r,p=!1){let y=a[r]??p;return e.jsx("button",{type:"button",role:"switch","aria-checked":y,"aria-label":r,className:"toggle",onClick:()=>n(r,!y)})}function g(r,p="tab"){return e.jsx("div",{className:"row wrap",style:{gap:2},children:r.split("|").map((y,L)=>e.jsx("button",{"aria-pressed":(a[p]||0)===L,className:(a[p]||0)===L?"active":"ghost",onClick:()=>n(p,L),children:y},y))})}function u(r=22,p=0,y=80){return e.jsx("div",{className:"row",style:{height:y,alignItems:"end",gap:4},children:Array.from({length:r},(L,_)=>e.jsx("div",{className:"fill",style:{height:12+Math.abs(Math.sin(_*35+4)*50)+_*27/r+"%",background:x[p],opacity:_<r/2?.35:.85,borderRadius:2}},_))})}const c=a.selected||0,i=a.tab||0,l=r=>r.toLowerCase().includes((a.query||"").toLowerCase()),d=[..."Builder|Reviewer|Writer|Ops|Researcher|Support".split("|"),...a.added||[]],s=d[c],t="Writes and ships code|Reviews pull requests|Drafts posts, emails and notes|Keeps tools and systems tidy|Reads widely and briefs|Answers customer questions".split("|"),o=r=>a[d[r]]?["Paused",3]:r<2?["Working",1]:["Idle",2];return e.jsxs("div",{className:"workspace-agents",children:[e.jsx("style",{children:`.workspace-agents{
& , & *{box-sizing:border-box;min-width:0}
container-type:inline-size;display:block;width:100%;font:500 12px/1.5 'Inter Variable',Inter,system-ui,sans-serif;letter-spacing:-.02em;text-align:left;
--back:#0f0f11;--page:#151517;--tile:#1e1e21;--high:#27272a;--line:#313135;--ink:#ededee;--sub:#9e9ea6;--blue:#52aeff;--green:#4ed698;--orange:#ffb543;--red:#ff7467;
color-scheme:dark;background:var(--back);color:var(--ink);border-radius:10px;overflow:hidden;
& :is(p,h1,h2,h3,h4){margin:0}
& :is(button,input,select,textarea){font:inherit;letter-spacing:inherit;color:inherit;background:var(--high);border:0;padding:6px 9px;border-radius:6px;max-width:100%}
& :is(button,select){cursor:pointer}
& button{display:inline-flex;justify-content:center;align-items:center;gap:6px;line-height:1.35;transition:filter .18s}
& button:hover{filter:brightness(1.24);background-color:var(--line)}
& button:disabled{opacity:.55;cursor:default}
& :focus-visible{outline:2px solid var(--blue);outline-offset:-1px}
& svg{flex-shrink:0}
& .frame{display:flex;gap:3px;height:clamp(610px,63cqw,850px);padding:5px;position:relative;overflow:hidden;font-size:clamp(11px,1cqw,14px)}
& .body,& .side,& .details{overflow:auto;scrollbar-width:thin;scrollbar-color:var(--line) transparent;padding:15px;border-radius:9px}
& .body{background:var(--page);flex:1}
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
& small{display:block;font-size:.92em;font-weight:450}
& h1{font-size:1.85em;font-weight:600;line-height:1.25;letter-spacing:-.045em}
& h2{font-size:1.4em;font-weight:600;letter-spacing:-.03em}
& h3{font-size:1.06em;font-weight:600;margin:22px 0 9px}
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
}[data-theme=light] .workspace-agents{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:r=>{r.key==="Escape"&&h(p=>({...p,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(a.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>n("compact",!(a.compact??!1)),children:[e.jsx(N,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Fieldwork ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:a.navSearch||"",onChange:r=>n("navSearch",r.target.value)}),"Thread|Inbox|Tasks|Memory|Agents|Skills|#Workspace|Schedules|Activity|Usage|Permissions|Settings".split("|").map((r,p)=>{const y=[C,z,S,A,R,M,I][p%7];return r.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:r.slice(1)},r):r.toLowerCase().includes((a.navSearch||"").toLowerCase())?e.jsxs("button",{title:r,className:(a.nav||"Agents")===r?"active":"ghost",onClick:()=>n("nav",r==="Agents"?null:r),children:[e.jsx(y,{size:14}),e.jsx("span",{children:r})]},r):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>n("nav","Alex Morgan"),children:[e.jsx(T,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsxs("section",{className:"body ",children:[e.jsxs("div",{className:"bar",children:[g("All agents|Working|Idle|Paused"),e.jsxs("button",{className:"primary",onClick:()=>n("dialog",!0),children:[e.jsx(q,{size:13}),"New agent"]}),a.dialog&&e.jsx("div",{className:"pop",children:e.jsxs("form",{className:"box stack",onSubmit:r=>{r.preventDefault(),a.name?.trim()&&h(p=>({...p,added:[...p.added||[],p.name.trim()],selected:d.length,dialog:!1,name:"",query:"",tab:0}))},children:[e.jsx("h2",{children:"New agent"}),e.jsx("input",{autoFocus:!0,"aria-label":"Name",placeholder:"Name",required:!0,value:a.name||"",onChange:r=>n("name",r.target.value)}),e.jsxs("div",{className:"between",children:[e.jsx("button",{type:"button",onClick:()=>n("dialog",!1),children:"Cancel"}),e.jsx("button",{className:"primary",children:"Create"})]})]})})]}),e.jsx("div",{className:"grid",style:{"--unit":"220px"},children:d.map((r,p)=>!l(r)||i&&o(p)[1]!==i?null:e.jsxs("div",{className:"box stack",children:[e.jsxs("div",{className:"row",children:[e.jsxs("button",{className:"item fill",style:{padding:0},onClick:()=>n("selected",p),children:[w(r,p),e.jsx("b",{children:r})]}),m(...o(p))]}),e.jsx("button",{className:"item",style:{padding:0},onClick:()=>n("selected",p),children:e.jsx("small",{children:t[p]||"Ready to configure"})}),e.jsxs("div",{className:"between",children:[e.jsxs("small",{children:["◈ Access to ",3+p," apps"]}),e.jsxs("small",{children:[38-p*3," runs"]})]})]},p))})]}),e.jsxs("aside",{className:"details stack",children:[e.jsxs("div",{className:"row",children:[w(s,c),e.jsx("b",{children:s})]}),e.jsx("p",{className:"sub",children:t[c]}),e.jsxs("div",{className:"between",children:["Pause agent ",v(s)]}),e.jsx("p",{children:"Model · Opus 5.5"}),e.jsx("p",{children:"Reports to · Alex Morgan"}),e.jsx("h3",{children:"Runs · Last two weeks"}),u(14,c%5),e.jsx("h3",{children:"Instructions"}),e.jsx("textarea",{rows:4,"aria-label":"Instructions",value:a["text"+s]??t[c]??"",onChange:r=>n("text"+s,r.target.value)}),e.jsx("h3",{children:"Recent runs"}),e.jsx("p",{children:"Weekly update"}),e.jsx("p",{children:"Onboarding emails"})]}),a.nav&&e.jsx("div",{className:"pop",onClick:()=>n("nav",null),children:e.jsxs("div",{className:"box stack",onClick:r=>r.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:a.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>n("nav",null),children:e.jsx(f,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Fieldwork ·"," ",a.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>h({}),children:"Return to Agents"})]})}),a.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>k(null),children:[a.notice,e.jsx(f,{size:12})]})]})]})}W("g",Object.freeze(Object.defineProperty({__proto__:null,default:V},Symbol.toStringTag,{value:"Module"})));function X(){const[a,h]=j.useState({}),n=(t,o)=>h(r=>({...r,[t]:o})),k=t=>n("notice",t),x=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function w(t,o=0){const r=x[o%x.length];return e.jsx("span",{"aria-hidden":!0,className:"mark",style:{color:r,background:r+"21"},children:t.slice(0,1).toUpperCase()})}function m(t,o=0){return e.jsx("span",{className:"tag",style:{color:x[o%x.length]},children:t})}function v(t,o="tab"){return e.jsx("div",{className:"row wrap",style:{gap:2},children:t.split("|").map((r,p)=>e.jsx("button",{"aria-pressed":(a[o]||0)===p,className:(a[o]||0)===p?"active":"ghost",onClick:()=>n(o,p),children:r},r))})}const g=a.selected||0,u=a.tab||0,c=[..."Which queue should the ingest service use?|Which empty state for the dashboard?|Send the weekly update to Northwind?|What tone should the launch post have?|Keep the old API until March?".split("|"),...a.added||[]],i=c[g],l="Ingest pipeline|Client dashboard|Weekly update|Onboarding emails|Billing webhooks|API migration|Support triage|Launch post|Benchmark suite".split("|"),d=[["Kafka","SQS","Postgres queue"],["Getting started guide","Sample data","Blank canvas"],["Send now","Save draft","Schedule tomorrow"],["Personal","Concise","Technical"],["Extend support","Retire early","Ask the team"]],s=["Events arrive in bursts of up to 20k a minute. We need to preserve order and replay a day of events.","New accounts have no records yet.","All six sections are ready for review.","The launch audience is mostly developers.","Two clients are still using the previous API."];return e.jsxs("div",{className:"workspace-inbox",children:[e.jsx("style",{children:`.workspace-inbox{
& , & *{box-sizing:border-box;min-width:0}
container-type:inline-size;display:block;width:100%;font:500 12px/1.5 'Inter Variable',Inter,system-ui,sans-serif;letter-spacing:-.02em;text-align:left;
--back:#0f0f11;--page:#151517;--tile:#1e1e21;--high:#27272a;--line:#313135;--ink:#ededee;--sub:#9e9ea6;--blue:#52aeff;--green:#4ed698;--orange:#ffb543;--red:#ff7467;
color-scheme:dark;background:var(--back);color:var(--ink);border-radius:10px;overflow:hidden;
& :is(p,h1,h2,h3,h4){margin:0}
& :is(button,input,select,textarea){font:inherit;letter-spacing:inherit;color:inherit;background:var(--high);border:0;padding:6px 9px;border-radius:6px;max-width:100%}
& :is(button,select){cursor:pointer}
& button{display:inline-flex;justify-content:center;align-items:center;gap:6px;line-height:1.35;transition:filter .18s}
& button:hover{filter:brightness(1.24);background-color:var(--line)}
& button:disabled{opacity:.55;cursor:default}
& :focus-visible{outline:2px solid var(--blue);outline-offset:-1px}
& svg{flex-shrink:0}
& .frame{display:flex;gap:3px;height:clamp(610px,63cqw,850px);padding:5px;position:relative;overflow:hidden;font-size:clamp(11px,1cqw,14px)}
& .body,& .side,& .details{overflow:auto;scrollbar-width:thin;scrollbar-color:var(--line) transparent;padding:15px;border-radius:9px}
& .body{background:var(--page);flex:1}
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
& small{display:block;font-size:.92em;font-weight:450}
& h1{font-size:1.85em;font-weight:600;line-height:1.25;letter-spacing:-.045em}
& h2{font-size:1.4em;font-weight:600;letter-spacing:-.03em}
& h3{font-size:1.06em;font-weight:600;margin:22px 0 9px}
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
}[data-theme=light] .workspace-inbox{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:t=>{t.key==="Escape"&&h(o=>({...o,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(a.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>n("compact",!(a.compact??!1)),children:[e.jsx(N,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Fieldwork ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:a.navSearch||"",onChange:t=>n("navSearch",t.target.value)}),"Thread|Inbox|Tasks|Memory|Agents|Skills|#Workspace|Schedules|Activity|Usage|Permissions|Settings".split("|").map((t,o)=>{const r=[C,z,S,A,R,M,I][o%7];return t.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:t.slice(1)},t):t.toLowerCase().includes((a.navSearch||"").toLowerCase())?e.jsxs("button",{title:t,className:(a.nav||"Inbox")===t?"active":"ghost",onClick:()=>n("nav",t==="Inbox"?null:t),children:[e.jsx(r,{size:14}),e.jsx("span",{children:t})]},t):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>n("nav","Alex Morgan"),children:[e.jsx(T,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsx("section",{className:"body ",children:e.jsxs("div",{className:"row",style:{alignItems:"stretch",height:"100%"},children:[e.jsxs("div",{className:"hide-small",style:{width:"36%",borderRight:"1px solid var(--line)",paddingRight:10},children:[e.jsxs("div",{className:"bar",children:["Inbox ",v("Open|Done")]}),c.map((t,o)=>+!!a[t]===u&&e.jsxs("button",{className:"item "+(g===o?"active":""),onClick:()=>n("selected",o),children:[w(t,o),e.jsxs("span",{children:[t,e.jsx("small",{children:l[o]})]})]},t))]}),e.jsxs("div",{className:"fill center stack",style:{padding:"4%",alignSelf:"center"},children:[e.jsxs("small",{children:[l[g]," · ready for review"]}),e.jsx("h1",{children:i}),e.jsx("p",{className:"sub",children:s[g]}),e.jsx("div",{className:"list",children:d[g].map((t,o)=>e.jsxs("button",{className:"item "+((a.choice||0)===o?"active":""),onClick:()=>n("choice",o),children:[o+1," ",t," ",o===0&&m("Recommended")]},t))}),e.jsxs("div",{className:"row",children:[e.jsx("input",{className:"fill",placeholder:"Or tell it something else…",value:a.other||"",onChange:t=>n("other",t.target.value)}),e.jsx("button",{onClick:()=>n("selected",(g+1)%c.length),children:"Later"}),e.jsx("button",{className:"primary",onClick:()=>h(t=>({...t,[i]:t.other||d[g][t.choice||0],other:"",choice:0,selected:(g+1)%c.length})),children:"Send"})]}),a[i]&&e.jsxs("p",{children:["Sent · ",a[i]]})]})]})}),e.jsxs("aside",{className:"details stack",children:[e.jsx("b",{children:l[g]}),e.jsx("p",{children:s[g]}),e.jsxs("p",{children:["State · ",a[i]||"Waiting on you"]}),e.jsx("h3",{children:"Steps"}),["Draft the exact schema","Load test at 20k a minute","Pick a queue","Deploy to staging"].map((t,o)=>e.jsxs("div",{className:"row",children:[o<2||a[i]==="Approved"?e.jsx(P,{size:13,color:"var(--blue)"}):e.jsx(D,{size:12})," ",t]},t)),e.jsx("h3",{children:"Artifacts"}),e.jsxs("div",{className:"row wrap",children:[m("ingest-design.md")," ",m("load-test-results.csv",2)," ",m("events.json",3)]})]}),a.nav&&e.jsx("div",{className:"pop",onClick:()=>n("nav",null),children:e.jsxs("div",{className:"box stack",onClick:t=>t.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:a.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>n("nav",null),children:e.jsx(f,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Fieldwork ·"," ",a.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>h({}),children:"Return to Inbox"})]})}),a.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>k(null),children:[a.notice,e.jsx(f,{size:12})]})]})]})}W("i",Object.freeze(Object.defineProperty({__proto__:null,default:X},Symbol.toStringTag,{value:"Module"})))})}}));
