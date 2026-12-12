System.register(["./runtime.js"],(function(I,K){"use strict";var y,e,j,N,C,z,S,R,A,M,T,f,P,W,D,O,L,q;return{setters:[m=>{y=m.r,e=m.j,j=m.g,N=m.L,C=m.I,z=m.h,S=m.F,R=m.U,A=m.S,M=m.C,T=m.i,f=m.X,P=m.l,W=m.k,D=m.m,O=m.R,L=m.b,q=m.o}],execute:(function(){function m(){const[a,p]=y.useState({}),n=(t,i)=>p(s=>({...s,[t]:i})),v=t=>n("notice",t),c=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function k(t,i=0){const s=c[i%c.length];return e.jsx("span",{"aria-hidden":!0,className:"mark",style:{color:s,background:s+"21"},children:t.slice(0,1).toUpperCase()})}function u(t,i=0){return e.jsx("div",{className:"rail",children:e.jsx("span",{style:{width:t+"%",background:c[i%c.length]}})})}function b(t,i="tab"){return e.jsx("div",{className:"row wrap",style:{gap:2},children:t.split("|").map((s,r)=>e.jsx("button",{"aria-pressed":(a[i]||0)===r,className:(a[i]||0)===r?"active":"ghost",onClick:()=>n(i,r),children:s},s))})}function g(t=1,i=165){return e.jsxs("svg",{width:"100%",height:i,viewBox:"0 0 600 180",preserveAspectRatio:"none",role:"img","aria-label":"Weekly trend",children:[[30,75,120,165].map(s=>e.jsx("path",{d:"M0 "+s+"H600",stroke:"var(--line)",strokeWidth:".7"},s)),Array.from({length:t},(s,r)=>{let l=Array.from({length:13},(d,x)=>[x*50,Math.min(170,Math.max(8,(t===1?148:46+r*27)-x*(t===1?9:1.7)+Math.sin(x*.84+r*2)*12+Math.cos(x*2.1)*5+(a.tab||0)*Math.cos(x)*8))].join(",")).join(" ");return e.jsxs("g",{children:[e.jsx("polygon",{points:"0,180 "+l+" 600,180",fill:c[r],opacity:t===1?.08:.025}),e.jsx("polyline",{points:l,stroke:c[r],strokeWidth:"1.55",fill:"none"})]},r)})]})}function h(t){return e.jsx("div",{className:"grid",style:{"--unit":"110px"},children:t.split("|").map((i,s)=>{let[r,l,d]=i.split(":");return e.jsxs("div",{className:"box",children:[e.jsx("small",{children:r}),e.jsxs("div",{className:"row wrap",children:[e.jsx("h2",{children:l}),e.jsx("small",{style:{color:d?.startsWith("-")?"var(--red)":"var(--green)"},children:d})]})]},r)})})}a.selected,a.tab;const o=[..."Sonnet 5.5|Opus 5.5|GPT-6|Gemini 3 Pro|Haiku 5.5".split("|"),...a.added||[]];return e.jsxs("div",{className:"workspace-agent-analytics",children:[e.jsx("style",{children:`.workspace-agent-analytics{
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
}[data-theme=light] .workspace-agent-analytics{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:t=>{t.key==="Escape"&&p(i=>({...i,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(a.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>n("compact",!(a.compact??!1)),children:[e.jsx(j,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Northwind ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:a.navSearch||"",onChange:t=>n("navSearch",t.target.value)}),"Overview|Agents|Executions|Workflows|Runs|Workload|Guardrails|Releases".split("|").map((t,i)=>{const s=[N,C,z,S,R,A,M][i%7];return t.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:t.slice(1)},t):t.toLowerCase().includes((a.navSearch||"").toLowerCase())?e.jsxs("button",{title:t,className:(a.nav||"Agents")===t?"active":"ghost",onClick:()=>n("nav",t==="Agents"?null:t),children:[e.jsx(s,{size:14}),e.jsx("span",{children:t})]},t):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>n("nav","Alex Morgan"),children:[e.jsx(T,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsxs("section",{className:"body ",children:[e.jsxs("div",{className:"bar",children:[e.jsx("b",{children:"Support Copilot"}),b("Last 7d|Last 14d|Last 30d")]}),e.jsxs("div",{className:"stack ",children:[h("Agent runs:12.4k:+8%|Success rate:94.9%:+1.1%|Tokens used:48.3M:+2.9M|Most used:Sonnet 5.5"),e.jsxs("div",{className:"box fill",children:[e.jsx("small",{children:"Tokens by model"}),e.jsx("h1",{children:"48,300,000"}),g(5,200),e.jsxs("div",{className:"between",children:[e.jsx("small",{children:"Nov 1"}),e.jsx("small",{children:"Today"})]})]}),e.jsx("div",{className:"between",children:e.jsx("h3",{children:"Models"})}),e.jsx("div",{className:"list",children:o.map((t,i)=>e.jsxs("button",{className:"item "+(a.selected===i?"active":""),onClick:()=>{n("selected",i),v(t+" · "+(80-i*9)+" runs in this period")},children:[k(t,i),e.jsx("span",{className:"fill",children:t}),e.jsx("div",{className:"fill",children:u(91-i*13,i)}),(15-i*2.3).toFixed(1),"M · ",97-i,"% · $",842-i*138]},t))})]})]}),a.nav&&e.jsx("div",{className:"pop",onClick:()=>n("nav",null),children:e.jsxs("div",{className:"box stack",onClick:t=>t.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:a.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>n("nav",null),children:e.jsx(f,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Northwind ·"," ",a.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>p({}),children:"Return to Agents"})]})}),a.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>v(null),children:[a.notice,e.jsx(f,{size:12})]})]})]})}I("a",Object.freeze(Object.defineProperty({__proto__:null,default:m},Symbol.toStringTag,{value:"Module"})));function _(){const[a,p]=y.useState({}),n=(l,d)=>p(x=>({...x,[l]:d})),v=l=>n("notice",l),c=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function k(l,d=0){const x=c[d%c.length];return e.jsx("span",{"aria-hidden":!0,className:"mark",style:{color:x,background:x+"21"},children:l.slice(0,1).toUpperCase()})}function u(l,d=0){return e.jsx("span",{className:"tag",style:{color:c[d%c.length]},children:l})}function b(l,d="tab"){return e.jsx("div",{className:"row wrap",style:{gap:2},children:l.split("|").map((x,w)=>e.jsx("button",{"aria-pressed":(a[d]||0)===w,className:(a[d]||0)===w?"active":"ghost",onClick:()=>n(d,w),children:x},x))})}const g=a.selected||0,h=a.tab||0,o=[..."Migrate users table|Review PR #482|Weekly metrics digest|Clean up CRM contacts|Release notes v2.4|Onboarding emails|API migration|Dependency audit".split("|"),...a.added||[]],t=o[g],i="Needs you|Running|Done".split("|"),s=(l,d)=>a[l]??d%i.length,r="Split users into accounts and profiles.|Check webhook handling and retries.|Summarize activity this week.|Merge duplicate contacts.|Draft a release summary.|Rewrite three welcome emails.|Validate existing integrations.|Check packages for updates.".split("|");return e.jsxs("div",{className:"workspace-agent-inbox-board",children:[e.jsx("style",{children:`.workspace-agent-inbox-board{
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
}[data-theme=light] .workspace-agent-inbox-board{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:l=>{l.key==="Escape"&&p(d=>({...d,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(a.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>n("compact",!(a.compact??!1)),children:[e.jsx(j,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Fieldwork ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:a.navSearch||"",onChange:l=>n("navSearch",l.target.value)}),"Thread|Inbox|Tasks|Memory|Skills|#Workspace|Schedules|Activity|Usage|Settings".split("|").map((l,d)=>{const x=[N,C,z,S,R,A,M][d%7];return l.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:l.slice(1)},l):l.toLowerCase().includes((a.navSearch||"").toLowerCase())?e.jsxs("button",{title:l,className:(a.nav||"Inbox")===l?"active":"ghost",onClick:()=>n("nav",l==="Inbox"?null:l),children:[e.jsx(x,{size:14}),e.jsx("span",{children:l})]},l):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>n("nav","Alex Morgan"),children:[e.jsx(T,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsxs("section",{className:"body ",children:[e.jsxs("div",{className:"bar",children:[b("All tasks|Open|Completed"),e.jsx("span",{className:"fill"}),e.jsx("button",{onClick:()=>n("list",!a.list),children:a.list?"Board":"List"}),e.jsxs("button",{className:"primary",onClick:()=>n("dialog",!0),children:[e.jsx(P,{size:13}),"New task"]}),a.dialog&&e.jsx("div",{className:"pop",children:e.jsxs("form",{className:"box stack",onSubmit:l=>{l.preventDefault(),a.name?.trim()&&p(d=>({...d,added:[...d.added||[],d.name.trim()],selected:o.length,dialog:!1,name:"",query:"",tab:0}))},children:[e.jsx("h2",{children:"New task"}),e.jsx("input",{autoFocus:!0,"aria-label":"Name",placeholder:"Name",required:!0,value:a.name||"",onChange:l=>n("name",l.target.value)}),e.jsxs("div",{className:"between",children:[e.jsx("button",{type:"button",onClick:()=>n("dialog",!1),children:"Cancel"}),e.jsx("button",{className:"primary",children:"Create"})]})]})})]}),e.jsx("div",{className:a.list?"stack":"grid",style:{"--unit":"145px",minHeight:"88%"},children:i.map((l,d)=>h===1&&d===i.length-1||h===2&&d!==i.length-1?null:e.jsxs("div",{className:"box stack",style:{padding:8},onDragOver:x=>x.preventDefault(),onDrop:x=>{x.preventDefault(),n(x.dataTransfer.getData("text/plain"),d)},children:[e.jsxs("div",{className:"bar",children:[e.jsx("b",{children:l}),o.filter((x,w)=>s(x,w)===d).length]}),o.map((x,w)=>s(x,w)===d&&e.jsxs("div",{className:"stack box soft",draggable:!0,onDragStart:B=>B.dataTransfer.setData("text/plain",x),children:[e.jsx("button",{className:"item",style:{padding:0},onClick:()=>n("selected",w),children:x}),e.jsx("small",{children:r[w]||"New task for review"}),e.jsxs("div",{className:"between",children:[e.jsx("button",{className:"ghost",onClick:()=>n(x,(d+1)%i.length),children:d===i.length-1?"Reopen":"Move →"}),u("#"+(482+w),d)]})]},w))]},l))})]}),e.jsxs("aside",{className:"details stack",children:[e.jsxs("div",{className:"row",children:[k(t,g),e.jsx("b",{children:t})]}),e.jsx("p",{children:r[g]}),e.jsxs("div",{className:"row",children:[e.jsx("button",{className:"primary",onClick:()=>n(t,2),children:"Approve"}),e.jsx("button",{onClick:()=>n(t,1),children:"Retry"})]}),e.jsxs("p",{children:["Status · ",i[s(t,g)]]}),e.jsx("p",{children:"Agent · Builder"}),e.jsx("h3",{children:"Steps"}),["Draft the exact schema","Load test at 20k a minute","Pick a queue","Deploy to staging"].map((l,d)=>e.jsxs("div",{className:"row",children:[d<2||a[t]==="Approved"?e.jsx(W,{size:13,color:"var(--blue)"}):e.jsx(D,{size:12})," ",l]},l)),e.jsx("h3",{children:"Artifacts"}),e.jsxs("div",{className:"row wrap",children:[u("ingest-design.md")," ",u("load-test-results.csv",2)," ",u("events.json",3)]})]}),a.nav&&e.jsx("div",{className:"pop",onClick:()=>n("nav",null),children:e.jsxs("div",{className:"box stack",onClick:l=>l.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:a.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>n("nav",null),children:e.jsx(f,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Fieldwork ·"," ",a.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>p({}),children:"Return to Inbox"})]})}),a.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>v(null),children:[a.notice,e.jsx(f,{size:12})]})]})]})}I("b",Object.freeze(Object.defineProperty({__proto__:null,default:_},Symbol.toStringTag,{value:"Module"})));function E(){const[a,p]=y.useState({}),n=(t,i)=>p(s=>({...s,[t]:i})),v=t=>n("notice",t),c=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function k(t,i=0){const s=c[i%c.length];return e.jsx("span",{"aria-hidden":!0,className:"mark",style:{color:s,background:s+"21"},children:t.slice(0,1).toUpperCase()})}function u(t,i=0){return e.jsx("span",{className:"tag",style:{color:c[i%c.length]},children:t})}function b(t,i=0){return e.jsx("div",{className:"rail",children:e.jsx("span",{style:{width:t+"%",background:c[i%c.length]}})})}const g=a.selected||0;a.tab;const h=[..."Incident lead|Fix writer|Error tracker|Code reader|Database|Deploy".split("|"),...a.added||[]],o=h[g];return e.jsxs("div",{className:"workspace-agent-investigation",children:[e.jsx("style",{children:`.workspace-agent-investigation{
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
& .details{order:-1;width:26%}& .side{order:-2}}[data-theme=light] .workspace-agent-investigation{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:t=>{t.key==="Escape"&&p(i=>({...i,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(a.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>n("compact",!(a.compact??!1)),children:[e.jsx(j,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Northwind ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:a.navSearch||"",onChange:t=>n("navSearch",t.target.value)}),"Overview|Agents|Executions|Workflows|Runs|Workload|Guardrails|Releases".split("|").map((t,i)=>{const s=[N,C,z,S,R,A,M][i%7];return t.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:t.slice(1)},t):t.toLowerCase().includes((a.navSearch||"").toLowerCase())?e.jsxs("button",{title:t,className:(a.nav||"Investigation")===t?"active":"ghost",onClick:()=>n("nav",t==="Investigation"?null:t),children:[e.jsx(s,{size:14}),e.jsx("span",{children:t})]},t):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>n("nav","Alex Morgan"),children:[e.jsx(T,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsxs("section",{className:"body dots stack",children:[e.jsxs("div",{className:"between",children:[e.jsx("b",{children:"Latency spike"}),e.jsxs("div",{className:"row",children:[e.jsx("button",{"aria-label":"Zoom out",onClick:()=>n("zoom",Math.max(65,(a.zoom||100)-10)),children:"−"}),e.jsx("button",{"aria-label":"Zoom in",onClick:()=>n("zoom",Math.min(120,(a.zoom||100)+10)),children:"+"}),e.jsx("button",{className:"primary",onClick:()=>{n("running",!0),n("done",!1),setTimeout(()=>{n("running",!1),n("done",!0)},1800)},disabled:a.running,children:a.running?"Running…":"Run"})]})]}),e.jsxs("div",{style:{margin:"auto",width:"95%",padding:"30px 0",transform:"scale("+(a.zoom||100)/100+")"},children:[e.jsxs("button",{className:"box stack",style:{margin:"0 auto"},onClick:()=>n("selected",0),children:[e.jsx("b",{children:h[0]}),u(a.running?"Running":a.done?"Completed":"Ready",a.done?2:0)]}),e.jsx("div",{style:{width:"50%",height:27,borderRight:"1px solid var(--line)"}}),e.jsx("div",{className:"grid",style:{"--unit":"140px",borderTop:"1px solid var(--line)",paddingTop:13},children:h.slice(1).map((t,i)=>e.jsxs("button",{className:"box stack",style:{alignItems:"start",border:"1px solid "+(g===i+1?"var(--blue)":"var(--line)")},onClick:()=>n("selected",i+1),children:[e.jsxs("div",{className:"row",children:[k(t,i),e.jsx("b",{children:t})]}),e.jsx("small",{children:a[t]||["Read source data","Check the input","Prepare a summary","Review results"][i%4]}),u(a.done?"Done":a.running?"Running":i===0?"Needs you":"Queued",a.done?2:i===0?3:0)]},i))})]}),e.jsxs("div",{className:"box stack",children:[e.jsxs("div",{className:"between",children:[e.jsx("b",{children:o}),u(a.done?"Completed":"Trace",2)]}),e.jsxs("div",{className:"row",children:[e.jsx("input",{className:"fill",placeholder:"Step instructions",value:a[o]||"",onChange:t=>n(o,t.target.value)}),e.jsx("button",{onClick:()=>n("fixed"+o,!0),children:a["fixed"+o]?"Approved":"Approve"})]}),h.slice(0,5).map((t,i)=>e.jsxs("button",{className:"item",style:{padding:3},onClick:()=>n("selected",i),children:[e.jsx("span",{className:"fill",children:t}),e.jsx("div",{className:"fill",children:b(92-i*15,i)}),e.jsxs("small",{children:[i+1,"s"]})]},t))]})]}),a.nav&&e.jsx("div",{className:"pop",onClick:()=>n("nav",null),children:e.jsxs("div",{className:"box stack",onClick:t=>t.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:a.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>n("nav",null),children:e.jsx(f,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Northwind ·"," ",a.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>p({}),children:"Return to Investigation"})]})}),a.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>v(null),children:[a.notice,e.jsx(f,{size:12})]})]})]})}I("c",Object.freeze(Object.defineProperty({__proto__:null,default:E},Symbol.toStringTag,{value:"Module"})));function F(){const[a,p]=y.useState({}),n=(s,r)=>p(l=>({...l,[s]:r})),v=s=>n("notice",s),c=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function k(s,r=0){const l=c[r%c.length];return e.jsx("span",{"aria-hidden":!0,className:"mark",style:{color:l,background:l+"21"},children:s.slice(0,1).toUpperCase()})}function u(s,r="tab"){return e.jsx("div",{className:"row wrap",style:{gap:2},children:s.split("|").map((l,d)=>e.jsx("button",{"aria-pressed":(a[r]||0)===d,className:(a[r]||0)===d?"active":"ghost",onClick:()=>n(r,d),children:l},l))})}function b(s="Search…"){return e.jsx("input",{type:"search",style:{width:175},placeholder:s,"aria-label":s,value:a.query||"",onChange:r=>n("query",r.target.value)})}const g=a.selected||0,h=a.tab||0,o=s=>s.toLowerCase().includes((a.query||"").toLowerCase()),t=[..."Lead with the decision, then the reasons|Works from Vienna, CET|Nothing goes out to clients on Friday afternoon|Prices in euros with the sign after the number|Priya signs off on Northwind launches|Order events use JSON|Prepare the dashboard by 8:30|Deploy only on Tuesdays|Clients call API v1|Scores to one decimal".split("|"),...a.added||[]],i=t[g];return e.jsxs("div",{className:"workspace-agent-memory",children:[e.jsx("style",{children:`.workspace-agent-memory{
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
}[data-theme=light] .workspace-agent-memory{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:s=>{s.key==="Escape"&&p(r=>({...r,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(a.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>n("compact",!(a.compact??!1)),children:[e.jsx(j,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Fieldwork ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:a.navSearch||"",onChange:s=>n("navSearch",s.target.value)}),"Thread|Inbox|Tasks|Memory|Agents|Skills|#Workspace|Schedules|Activity|Usage|Permissions|Settings".split("|").map((s,r)=>{const l=[N,C,z,S,R,A,M][r%7];return s.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:s.slice(1)},s):s.toLowerCase().includes((a.navSearch||"").toLowerCase())?e.jsxs("button",{title:s,className:(a.nav||"Memory")===s?"active":"ghost",onClick:()=>n("nav",s==="Memory"?null:s),children:[e.jsx(l,{size:14}),e.jsx("span",{children:s})]},s):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>n("nav","Alex Morgan"),children:[e.jsx(T,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsxs("section",{className:"body ",children:[e.jsxs("div",{className:"bar",children:[e.jsx("b",{children:"Memory"}),u("Saved|To review"),b("Search memory…"),e.jsxs("button",{className:"primary",onClick:()=>n("dialog",!0),children:[e.jsx(P,{size:13}),"Remember"]}),a.dialog&&e.jsx("div",{className:"pop",children:e.jsxs("form",{className:"box stack",onSubmit:s=>{s.preventDefault(),a.name?.trim()&&p(r=>({...r,added:[...r.added||[],r.name.trim()],selected:t.length,dialog:!1,name:"",query:"",tab:0}))},children:[e.jsx("h2",{children:"Remember"}),e.jsx("input",{autoFocus:!0,"aria-label":"Name",placeholder:"Name",required:!0,value:a.name||"",onChange:s=>n("name",s.target.value)}),e.jsxs("div",{className:"between",children:[e.jsx("button",{type:"button",onClick:()=>n("dialog",!1),children:"Cancel"}),e.jsx("button",{className:"primary",children:"Create"})]})]})})]}),t.map((s,r)=>a[s]==="Removed"||!o(s)||+(r===2||r===6)&&!a[s]&&!h||h&&(![2,6].includes(r)||a[s])?null:e.jsxs(O.Fragment,{children:[[0,4,7,9].includes(r)&&e.jsx("div",{className:"soft",style:{padding:9},children:["About you","Northwind","Platform","Evals"][[0,4,7,9].indexOf(r)]}),e.jsxs("button",{className:"item "+(g===r?"active":""),onClick:()=>n("selected",r),children:[e.jsx(L,{size:13}),e.jsx("span",{className:"fill",children:s}),e.jsxs("small",{children:[r%2?"Decision":"Thread"," · ",r+1,"h"]})]})]},r))]}),e.jsxs("aside",{className:"details stack",children:[e.jsxs("div",{className:"row",children:[k(i,g),e.jsx("b",{children:i})]}),e.jsx("p",{children:"Applies to · Everyone"}),e.jsxs("p",{children:["From a decision · ",g+1,"h ago"]}),e.jsx("h3",{children:"How it came up"}),e.jsx("div",{className:"box soft",children:i}),e.jsx("h3",{children:"Where it was used"}),e.jsx("p",{children:"Weekly update"}),e.jsx("p",{children:"Client dashboard"}),e.jsx("button",{onClick:()=>n(i,"Saved"),children:"Keep memory"}),e.jsx("button",{onClick:()=>n(i,"Removed"),children:"Forget"}),a[i]]}),a.nav&&e.jsx("div",{className:"pop",onClick:()=>n("nav",null),children:e.jsxs("div",{className:"box stack",onClick:s=>s.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:a.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>n("nav",null),children:e.jsx(f,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Fieldwork ·"," ",a.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>p({}),children:"Return to Memory"})]})}),a.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>v(null),children:[a.notice,e.jsx(f,{size:12})]})]})]})}I("d",Object.freeze(Object.defineProperty({__proto__:null,default:F},Symbol.toStringTag,{value:"Module"})));function U(){const[a,p]=y.useState({}),n=(t,i)=>p(s=>({...s,[t]:i})),v=t=>n("notice",t),c=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function k(t,i=0){const s=c[i%c.length];return e.jsx("span",{"aria-hidden":!0,className:"mark",style:{color:s,background:s+"21"},children:t.slice(0,1).toUpperCase()})}function u(t,i=0){return e.jsx("span",{className:"tag",style:{color:c[i%c.length]},children:t})}function b(t,i=0){return e.jsx("div",{className:"rail",children:e.jsx("span",{style:{width:t+"%",background:c[i%c.length]}})})}const g=a.selected||0;a.tab;const h=[..."Orchestrator|Researcher|Data analyst|Writer|Fact checker|Reviewer|Web search|Filing reader|Outline|Claim check|Page reader|Number check|Claim notes|Competitor scan".split("|"),...a.added||[]],o=h[g];return e.jsxs("div",{className:"workspace-agent-orchestration",children:[e.jsx("style",{children:`.workspace-agent-orchestration{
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
& .details{order:-1;width:26%}& .side{order:-2}}[data-theme=light] .workspace-agent-orchestration{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:t=>{t.key==="Escape"&&p(i=>({...i,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(a.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>n("compact",!(a.compact??!1)),children:[e.jsx(j,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Northwind ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:a.navSearch||"",onChange:t=>n("navSearch",t.target.value)}),"Overview|Agents|Executions|Workflows|Runs|Workload|Guardrails|Releases".split("|").map((t,i)=>{const s=[N,C,z,S,R,A,M][i%7];return t.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:t.slice(1)},t):t.toLowerCase().includes((a.navSearch||"").toLowerCase())?e.jsxs("button",{title:t,className:(a.nav||"Orchestration")===t?"active":"ghost",onClick:()=>n("nav",t==="Orchestration"?null:t),children:[e.jsx(s,{size:14}),e.jsx("span",{children:t})]},t):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>n("nav","Alex Morgan"),children:[e.jsx(T,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsxs("section",{className:"body dots stack",children:[e.jsxs("div",{className:"between",children:[e.jsx("b",{children:"Market research"}),e.jsxs("div",{className:"row",children:[e.jsx("button",{"aria-label":"Zoom out",onClick:()=>n("zoom",Math.max(65,(a.zoom||100)-10)),children:"−"}),e.jsx("button",{"aria-label":"Zoom in",onClick:()=>n("zoom",Math.min(120,(a.zoom||100)+10)),children:"+"}),e.jsx("button",{className:"primary",onClick:()=>{n("running",!0),n("done",!1),setTimeout(()=>{n("running",!1),n("done",!0)},1800)},disabled:a.running,children:a.running?"Running…":"Run"})]})]}),e.jsxs("div",{style:{margin:"auto",width:"95%",padding:"30px 0",transform:"scale("+(a.zoom||100)/100+")"},children:[e.jsxs("button",{className:"box stack",style:{margin:"0 auto"},onClick:()=>n("selected",0),children:[e.jsx("b",{children:h[0]}),u(a.running?"Running":a.done?"Completed":"Ready",a.done?2:0)]}),e.jsx("div",{style:{width:"50%",height:27,borderRight:"1px solid var(--line)"}}),e.jsx("div",{className:"grid",style:{"--unit":"128px",borderTop:"1px solid var(--line)",paddingTop:13},children:h.slice(1).map((t,i)=>e.jsxs("button",{className:"box stack",style:{alignItems:"start",border:"1px solid "+(g===i+1?"var(--blue)":"var(--line)")},onClick:()=>n("selected",i+1),children:[e.jsxs("div",{className:"row",children:[k(t,i),e.jsx("b",{children:t})]}),e.jsx("small",{children:a[t]||["Read source data","Check the input","Prepare a summary","Review results"][i%4]}),u(a.done?"Done":a.running?"Running":i===0?"Needs you":"Queued",a.done?2:i===0?3:0)]},i))})]}),e.jsxs("div",{className:"box stack",children:[e.jsxs("div",{className:"between",children:[e.jsx("b",{children:o}),u(a.done?"Completed":"Trace",2)]}),e.jsxs("div",{className:"row",children:[e.jsx("input",{className:"fill",placeholder:"Step instructions",value:a[o]||"",onChange:t=>n(o,t.target.value)}),e.jsx("button",{onClick:()=>n("fixed"+o,!0),children:a["fixed"+o]?"Approved":"Approve"})]}),h.slice(0,5).map((t,i)=>e.jsxs("button",{className:"item",style:{padding:3},onClick:()=>n("selected",i),children:[e.jsx("span",{className:"fill",children:t}),e.jsx("div",{className:"fill",children:b(92-i*15,i)}),e.jsxs("small",{children:[i+1,"s"]})]},t))]})]}),a.nav&&e.jsx("div",{className:"pop",onClick:()=>n("nav",null),children:e.jsxs("div",{className:"box stack",onClick:t=>t.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:a.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>n("nav",null),children:e.jsx(f,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Northwind ·"," ",a.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>p({}),children:"Return to Orchestration"})]})}),a.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>v(null),children:[a.notice,e.jsx(f,{size:12})]})]})]})}I("e",Object.freeze(Object.defineProperty({__proto__:null,default:U},Symbol.toStringTag,{value:"Module"})));function G(){const[a,p]=y.useState({}),n=(r,l)=>p(d=>({...d,[r]:l})),v=r=>n("notice",r),c=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function k(r,l=0){const d=c[l%c.length];return e.jsx("span",{"aria-hidden":!0,className:"mark",style:{color:d,background:d+"21"},children:r.slice(0,1).toUpperCase()})}function u(r,l=0){return e.jsx("span",{className:"tag",style:{color:c[l%c.length]},children:r})}function b(r,l=0){return e.jsx("div",{className:"rail",children:e.jsx("span",{style:{width:r+"%",background:c[l%c.length]}})})}function g(r,l="tab"){return e.jsx("div",{className:"row wrap",style:{gap:2},children:r.split("|").map((d,x)=>e.jsx("button",{"aria-pressed":(a[l]||0)===x,className:(a[l]||0)===x?"active":"ghost",onClick:()=>n(l,x),children:d},d))})}function h(r,l){return e.jsx("select",{"aria-label":r,value:a[r]??l.split("|")[0],onChange:d=>n(r,d.target.value),children:l.split("|").map(d=>e.jsx("option",{children:d},d))})}const o=a.selected||0,t=a.tab||0,i=[..."Gmail|Slack|GitHub|Google Drive|Stripe|Google Calendar|Web".split("|"),...a.added||[]],s=i[o];return e.jsxs("div",{className:"workspace-agent-permissions",children:[e.jsx("style",{children:`.workspace-agent-permissions{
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
}[data-theme=light] .workspace-agent-permissions{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:r=>{r.key==="Escape"&&p(l=>({...l,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(a.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>n("compact",!(a.compact??!1)),children:[e.jsx(j,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Fieldwork ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:a.navSearch||"",onChange:r=>n("navSearch",r.target.value)}),"Thread|Inbox|Tasks|Memory|Agents|Skills|#Workspace|Schedules|Activity|Usage|Permissions|Settings".split("|").map((r,l)=>{const d=[N,C,z,S,R,A,M][l%7];return r.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:r.slice(1)},r):r.toLowerCase().includes((a.navSearch||"").toLowerCase())?e.jsxs("button",{title:r,className:(a.nav||"Permissions")===r?"active":"ghost",onClick:()=>n("nav",r==="Permissions"?null:r),children:[e.jsx(d,{size:14}),e.jsx("span",{children:r})]},r):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>n("nav","Alex Morgan"),children:[e.jsx(T,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsx("section",{className:"body ",children:e.jsxs("div",{className:"center stack",children:[e.jsx("h2",{children:"Permissions"}),e.jsx("p",{className:"sub",children:"What your agent can do without asking you first"}),e.jsx("h3",{children:"How much it does on its own"}),e.jsxs("div",{className:"box stack",children:[g("Careful|Balanced|Hands-off"),e.jsxs("p",{children:["Does ",[5,14,19][t]," things on its own · asks before"," ",[19,10,5][t]]}),b([21,58,79][t])]}),e.jsx("h3",{children:"Apps"}),e.jsx("div",{className:"list",children:i.map((r,l)=>e.jsxs("button",{className:"item "+(l===o?"active":""),onClick:()=>n("selected",l),children:[k(r,l),e.jsx("span",{className:"fill",children:r}),e.jsxs("small",{children:[t+1," on its own · ",3-t," ask before"]}),e.jsx(q,{size:12})]},r))}),e.jsx("h3",{children:"Red lines"}),["Delete email","Post in a public channel","Transfer funds"].map(r=>e.jsxs("div",{className:"between",children:[r,u("Always ask",3)]},r))]})}),e.jsxs("aside",{className:"details stack",children:[e.jsxs("div",{className:"row",children:[k(s,o),e.jsx("b",{children:s})]}),["Read","Create","Update","Delete"].map((r,l)=>e.jsxs("div",{className:"between",children:[r," ",h(s+r,l<=t?"Allow|Ask|Never":"Ask|Never|Allow")]},r)),e.jsx("h3",{children:"Lately"}),e.jsx("p",{children:"Read account details"}),e.jsx("p",{children:"Updated workspace data"})]}),a.nav&&e.jsx("div",{className:"pop",onClick:()=>n("nav",null),children:e.jsxs("div",{className:"box stack",onClick:r=>r.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:a.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>n("nav",null),children:e.jsx(f,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Fieldwork ·"," ",a.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>p({}),children:"Return to Permissions"})]})}),a.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>v(null),children:[a.notice,e.jsx(f,{size:12})]})]})]})}I("f",Object.freeze(Object.defineProperty({__proto__:null,default:G},Symbol.toStringTag,{value:"Module"})));function X(){const[a,p]=y.useState({}),n=(i,s)=>p(r=>({...r,[i]:s})),v=i=>n("notice",i),c=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function k(i,s=0){const r=c[s%c.length];return e.jsx("span",{"aria-hidden":!0,className:"mark",style:{color:r,background:r+"21"},children:i.slice(0,1).toUpperCase()})}function u(i,s=0){return e.jsx("span",{className:"tag",style:{color:c[s%c.length]},children:i})}function b(i,s=0){return e.jsx("div",{className:"rail",children:e.jsx("span",{style:{width:i+"%",background:c[s%c.length]}})})}const g=a.selected||0;a.tab;const h=[..."v15|v14|v13|v12|v11|v10".split("|"),...a.added||[]],o=h[g],t=["Shorter answers and a new lookup","Warmer tone","Lower temperature","French and Spanish","Order status","Initial launch"];return e.jsxs("div",{className:"workspace-agent-releases",children:[e.jsx("style",{children:`.workspace-agent-releases{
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
}[data-theme=light] .workspace-agent-releases{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:i=>{i.key==="Escape"&&p(s=>({...s,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(a.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>n("compact",!(a.compact??!1)),children:[e.jsx(j,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Northwind ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:a.navSearch||"",onChange:i=>n("navSearch",i.target.value)}),"Overview|Agents|Executions|Workflows|Runs|Workload|Guardrails|Releases".split("|").map((i,s)=>{const r=[N,C,z,S,R,A,M][s%7];return i.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:i.slice(1)},i):i.toLowerCase().includes((a.navSearch||"").toLowerCase())?e.jsxs("button",{title:i,className:(a.nav||"Releases")===i?"active":"ghost",onClick:()=>n("nav",i==="Releases"?null:i),children:[e.jsx(r,{size:14}),e.jsx("span",{children:i})]},i):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>n("nav","Alex Morgan"),children:[e.jsx(T,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsxs("section",{className:"body ",children:[e.jsxs("div",{className:"bar",children:["Releases"," ",e.jsxs("button",{className:"primary",onClick:()=>n("dialog",!0),children:[e.jsx(P,{size:13}),"New release"]}),a.dialog&&e.jsx("div",{className:"pop",children:e.jsxs("form",{className:"box stack",onSubmit:i=>{i.preventDefault(),a.name?.trim()&&p(s=>({...s,added:[...s.added||[],s.name.trim()],selected:h.length,dialog:!1,name:"",query:"",tab:0}))},children:[e.jsx("h2",{children:"New release"}),e.jsx("input",{autoFocus:!0,"aria-label":"Name",placeholder:"Name",required:!0,value:a.name||"",onChange:i=>n("name",i.target.value)}),e.jsxs("div",{className:"between",children:[e.jsx("button",{type:"button",onClick:()=>n("dialog",!1),children:"Cancel"}),e.jsx("button",{className:"primary",children:"Create"})]})]})})]}),e.jsxs("div",{className:"box stack",children:[e.jsxs("div",{className:"between",children:[e.jsxs("b",{children:[o," is rolling out"]}),e.jsx("button",{onClick:()=>n(o,0),children:"Roll back"}),e.jsx("button",{className:"primary",onClick:()=>n(o,Math.min(100,(a[o]??5)+25)),children:"Promote"})]}),b(a[o]??5),e.jsxs("small",{children:[a[o]??5,"% of traffic"]})]}),e.jsx("h3",{children:"Metrics"}),["Runs","Success rate","Thumbs down","Latency","Cost per run","Guardrail catches"].map((i,s)=>e.jsxs("div",{className:"between item",children:[e.jsx("span",{className:"fill",children:i}),["1,927","94.1%","3.1%","6.3s","$0.42","1.8%"][s],u(["1,100","97.3%","2.4%","6.2s","$0.50","1.4%"][s],2)]},i)),e.jsx("h3",{children:"All releases"}),h.map((i,s)=>e.jsxs("button",{className:"item",onClick:()=>n("selected",s),children:[i,e.jsx("span",{className:"fill",children:t[s]}),u(s?"Retired":"Rolling out",s?1:0)]},i))]}),e.jsxs("aside",{className:"details stack",children:[e.jsxs("div",{className:"row",children:[k(o,g),e.jsx("b",{children:o})]}),e.jsx("h2",{children:t[g]}),e.jsx("h3",{children:"Rollout"}),[5,25,50,100].map(i=>e.jsxs("button",{onClick:()=>n(o,i),children:[i,"%"]},i)),e.jsx("h3",{children:"Prompt"}),e.jsx("p",{style:{color:"var(--red)"},children:"− Answer in complete sentences."}),e.jsx("p",{style:{color:"var(--green)"},children:"+ Answer in at most four sentences."})]}),a.nav&&e.jsx("div",{className:"pop",onClick:()=>n("nav",null),children:e.jsxs("div",{className:"box stack",onClick:i=>i.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:a.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>n("nav",null),children:e.jsx(f,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Northwind ·"," ",a.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>p({}),children:"Return to Releases"})]})}),a.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>v(null),children:[a.notice,e.jsx(f,{size:12})]})]})]})}I("g",Object.freeze(Object.defineProperty({__proto__:null,default:X},Symbol.toStringTag,{value:"Module"})));function V(){const[a,p]=y.useState({}),n=(o,t)=>p(i=>({...i,[o]:t})),v=o=>n("notice",o),c=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function k(o,t=0){const i=c[t%c.length];return e.jsx("span",{"aria-hidden":!0,className:"mark",style:{color:i,background:i+"21"},children:o.slice(0,1).toUpperCase()})}function u(o){return e.jsx("div",{className:"grid",style:{"--unit":"110px"},children:o.split("|").map((t,i)=>{let[s,r,l]=t.split(":");return e.jsxs("div",{className:"box",children:[e.jsx("small",{children:s}),e.jsxs("div",{className:"row wrap",children:[e.jsx("h2",{children:r}),e.jsx("small",{style:{color:l?.startsWith("-")?"var(--red)":"var(--green)"},children:l})]})]},s)})})}const b=a.selected||0;a.tab;const g=[..."Plan the migration|Read the schema|Read 16 migrations|Write migration 0042|Open pull request|Reviewer checks the diff|Run the test suite|Write the review|Dry run on staging|Retry on staging|Add the missing index|Update pull request|Run the tests again|Guard checks the data rules|Scan for personal data|Check row access".split("|"),...a.added||[]],h=g[b];return e.jsxs("div",{className:"workspace-agent-run-detail",children:[e.jsx("style",{children:`.workspace-agent-run-detail{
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
}[data-theme=light] .workspace-agent-run-detail{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:o=>{o.key==="Escape"&&p(t=>({...t,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(a.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>n("compact",!(a.compact??!1)),children:[e.jsx(j,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Fieldwork ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:a.navSearch||"",onChange:o=>n("navSearch",o.target.value)}),"Thread|Inbox|Tasks|Memory|Agents|Skills|#Workspace|Schedules|Activity|Usage|Permissions|Settings".split("|").map((o,t)=>{const i=[N,C,z,S,R,A,M][t%7];return o.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:o.slice(1)},o):o.toLowerCase().includes((a.navSearch||"").toLowerCase())?e.jsxs("button",{title:o,className:(a.nav||"Run Detail")===o?"active":"ghost",onClick:()=>n("nav",o==="Run Detail"?null:o),children:[e.jsx(i,{size:14}),e.jsx("span",{children:o})]},o):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>n("nav","Alex Morgan"),children:[e.jsx(T,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsxs("section",{className:"body ",children:[e.jsxs("div",{className:"bar",children:[e.jsx("b",{children:"Migrate users table"}),e.jsxs("button",{onClick:()=>n("paused",!a.paused),children:[a.paused?"Resume":"Pause"," run"]})]}),e.jsxs("div",{className:"",children:[u("Time:44s|Cost:€0.76|Tokens:46.8k|Steps:16:-2 failed"),e.jsx("div",{className:"between",style:{paddingLeft:"39%"},children:Array.from({length:6},(o,t)=>e.jsxs("small",{children:[t*10,"s"]},t))}),g.map((o,t)=>e.jsx("div",{className:"row "+(b===t?"active":""),children:e.jsxs("button",{className:"item fill",style:{paddingBlock:8},onClick:()=>n("selected",t),children:[e.jsx("span",{style:{width:"38%",paddingLeft:t%3*5},children:o}),e.jsx("div",{className:"fill",style:{background:"repeating-linear-gradient(90deg,var(--line) 0 1px,transparent 1px 20%)"},children:e.jsx("div",{style:{marginLeft:t*75/g.length+"%",width:5+t*7%18+"%",height:13,borderRadius:3,background:c[t%6]+"55",borderLeft:"2px solid "+c[t%6]}})}),e.jsx("small",{children:a.paused?"Paused":t*2%9+1+"s"})]})},t))]})]}),e.jsxs("aside",{className:"details stack",children:[e.jsxs("div",{className:"row",children:[k(h,b),e.jsx("b",{children:h})]}),e.jsxs("p",{children:["Started · +",b+1,"s"]}),e.jsx("p",{children:"Took · 4.1s"}),e.jsx("p",{children:"Tokens · 14,032"}),e.jsx("h3",{children:"Input"}),e.jsxs("p",{className:"box soft",children:[h," for the users table."]}),e.jsx("h3",{children:"Output"}),e.jsx("code",{children:"CREATE TABLE users (id INTEGER, name TEXT)"}),e.jsx("button",{onClick:()=>n(h,"Completed"),children:a[h]||"Retry step"})]}),a.nav&&e.jsx("div",{className:"pop",onClick:()=>n("nav",null),children:e.jsxs("div",{className:"box stack",onClick:o=>o.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:a.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>n("nav",null),children:e.jsx(f,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Fieldwork ·"," ",a.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>p({}),children:"Return to Run Detail"})]})}),a.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>v(null),children:[a.notice,e.jsx(f,{size:12})]})]})]})}I("h",Object.freeze(Object.defineProperty({__proto__:null,default:V},Symbol.toStringTag,{value:"Module"})))})}}));
