System.register(["./runtime.js"],(function(N,ie){"use strict";var y,e,z,S,A,R,I,M,T,P,q,E,j,W,_,D,F,B;return{setters:[k=>{y=k.r,e=k.j,z=k.g,S=k.L,A=k.I,R=k.h,I=k.F,M=k.U,T=k.S,P=k.C,q=k.i,E=k.R,j=k.X,W=k.k,_=k.l,D=k.m,F=k.e,B=k.n}],execute:(function(){function k(){const[t,d]=y.useState({}),s=(a,n)=>d(b=>({...b,[a]:n})),w=a=>s("notice",a),x=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function v(a,n=0){const b=x[n%x.length];return e.jsx("span",{"aria-hidden":!0,className:"mark",style:{color:b,background:b+"21"},children:a.slice(0,1).toUpperCase()})}function u(a,n=0){return e.jsx("span",{className:"tag",style:{color:x[n%x.length]},children:a})}function m(a,n="tab"){return e.jsx("div",{className:"row wrap",style:{gap:2},children:a.split("|").map((b,C)=>e.jsx("button",{"aria-pressed":(t[n]||0)===C,className:(t[n]||0)===C?"active":"ghost",onClick:()=>s(n,C),children:b},b))})}function h(a="Search…"){return e.jsx("input",{type:"search",style:{width:175},placeholder:a,"aria-label":a,value:t.query||"",onChange:n=>s("query",n.target.value)})}const c=t.selected||0,l=t.tab||0,p=a=>a.toLowerCase().includes((t.query||"").toLowerCase()),g=[..."Sent the weekly update to Priya Shah|Refunded 20 € to Hannah Kim|Posted the staging link in #platform|Opened pull request #4821|Booked a review call with Tom Becker|Created the launch checklist|Merged #479|Sent an invoice reminder|Added Jen Tucker to staging keys".split("|"),...t.added||[]],f=g[c],o="Gmail|Stripe|Slack|GitHub|Calendar|Drive|GitHub|Gmail|Slack".split("|"),i="13:24|12:58|12:37|11:21|10:30|16:35|13:12|08:35|08:30".split("|"),r=(a,n)=>n%3===1?e.jsx("small",{children:"Final"}):t[a]?u("Undone",2):e.jsx("button",{onClick:()=>s(a,!0),children:"↶ Undo"});return e.jsxs("div",{className:"workspace-agent-activity",children:[e.jsx("style",{children:`.workspace-agent-activity{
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
}[data-theme=light] .workspace-agent-activity{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:a=>{a.key==="Escape"&&d(n=>({...n,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(t.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>s("compact",!(t.compact??!1)),children:[e.jsx(z,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Fieldwork ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:t.navSearch||"",onChange:a=>s("navSearch",a.target.value)}),"Thread|Inbox|Tasks|Memory|Agents|Skills|#Workspace|Schedules|Activity|Usage|Permissions|Settings".split("|").map((a,n)=>{const b=[S,A,R,I,M,T,P][n%7];return a.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:a.slice(1)},a):a.toLowerCase().includes((t.navSearch||"").toLowerCase())?e.jsxs("button",{title:a,className:(t.nav||"Activity")===a?"active":"ghost",onClick:()=>s("nav",a==="Activity"?null:a),children:[e.jsx(b,{size:14}),e.jsx("span",{children:a})]},a):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>s("nav","Alex Morgan"),children:[e.jsx(q,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsxs("section",{className:"body ",children:[e.jsxs("div",{className:"bar",children:[e.jsx("b",{children:"Activity"}),m("All|On its own|You approved|Undone"),h("Search activity…")]}),g.map((a,n)=>!p(a)||l&&l!==(t[a]?3:2-n%2)?null:e.jsxs(E.Fragment,{children:[[0,5].includes(n)&&e.jsx("h3",{children:n?"Yesterday":"Today"}),e.jsxs("div",{className:"row "+(c===n?"active":""),style:{borderRadius:8,paddingRight:8},children:[e.jsxs("button",{className:"item fill",onClick:()=>s("selected",n),children:[e.jsx("small",{children:i[n]}),v(o[n],n),e.jsxs("span",{style:{textDecoration:t[a]?"line-through":""},children:[a,e.jsxs("small",{children:[n%2?"On its own":"You approved"," · ",o[n]]})]})]}),r(a,n)]})]},a))]}),e.jsxs("aside",{className:"details stack",children:[e.jsxs("div",{className:"row",children:[v(f,c),e.jsx("b",{children:f})]}),e.jsxs("p",{children:[o[c]," · alex@example.com"]}),e.jsx("h3",{children:"What happened"}),e.jsxs("p",{children:[f," at ",i[c],"."]}),e.jsx("h3",{children:"Why it could"}),e.jsx("p",{children:c%2?"Allowed by workspace rules":"You approved this action"}),e.jsx("h3",{children:"Taking it back"}),r(f,c)]}),t.nav&&e.jsx("div",{className:"pop",onClick:()=>s("nav",null),children:e.jsxs("div",{className:"box stack",onClick:a=>a.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:t.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>s("nav",null),children:e.jsx(j,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Fieldwork ·"," ",t.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>d({}),children:"Return to Activity"})]})}),t.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>w(null),children:[t.notice,e.jsx(j,{size:12})]})]})]})}N("a",Object.freeze(Object.defineProperty({__proto__:null,default:k},Symbol.toStringTag,{value:"Module"})));function U(){const[t,d]=y.useState({}),s=(l,p)=>d(g=>({...g,[l]:p})),w=l=>s("notice",l),x=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function v(l,p=0){const g=x[p%x.length];return e.jsx("span",{"aria-hidden":!0,className:"mark",style:{color:g,background:g+"21"},children:l.slice(0,1).toUpperCase()})}function u(l,p=0){return e.jsx("span",{className:"tag",style:{color:x[p%x.length]},children:l})}const m=t.selected||0;t.tab;const h=[..."Weekly support digest|Ticket #5012 · Refund request|Look up order #1043|Review digest|Ticket #4922 · Forward message|Refund $240 · order #1043|Carrier tracking #4622|Ticket #4420 · invoice copy|Competitor pricing scan|Reply · invoice copy|Reply · refund #4132".split("|"),...t.added||[]],c=h[m];return e.jsxs("div",{className:"workspace-agent-executions",children:[e.jsx("style",{children:`.workspace-agent-executions{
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
}[data-theme=light] .workspace-agent-executions{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:l=>{l.key==="Escape"&&d(p=>({...p,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(t.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>s("compact",!(t.compact??!1)),children:[e.jsx(z,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Northwind ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:t.navSearch||"",onChange:l=>s("navSearch",l.target.value)}),"Overview|Agents|Executions|Workflows|Runs|Workload|Guardrails|Releases".split("|").map((l,p)=>{const g=[S,A,R,I,M,T,P][p%7];return l.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:l.slice(1)},l):l.toLowerCase().includes((t.navSearch||"").toLowerCase())?e.jsxs("button",{title:l,className:(t.nav||"Executions")===l?"active":"ghost",onClick:()=>s("nav",l==="Executions"?null:l),children:[e.jsx(g,{size:14}),e.jsx("span",{children:l})]},l):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>s("nav","Alex Morgan"),children:[e.jsx(q,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsxs("section",{className:"body ",children:[e.jsxs("div",{className:"bar",children:[e.jsx("b",{children:"Support Ops"}),e.jsxs("button",{onClick:()=>s("paused",!t.paused),children:[t.paused?"Resume":"Pause"," run"]})]}),e.jsxs("div",{className:"",children:[e.jsx("div",{className:"between",style:{paddingLeft:"39%"},children:Array.from({length:6},(l,p)=>e.jsxs("small",{children:[p*10,"s"]},p))}),h.map((l,p)=>e.jsx("div",{className:"row "+(m===p?"active":""),children:e.jsxs("button",{className:"item fill",style:{paddingBlock:8},onClick:()=>s("selected",p),children:[e.jsx("span",{style:{width:"38%",paddingLeft:p%3*5},children:l}),e.jsx("div",{className:"fill",style:{background:"repeating-linear-gradient(90deg,var(--line) 0 1px,transparent 1px 20%)"},children:e.jsx("div",{style:{marginLeft:p*75/h.length+"%",width:5+p*7%18+"%",height:13,borderRadius:3,background:x[p%6]+"55",borderLeft:"2px solid "+x[p%6]}})}),e.jsx("small",{children:t.paused?"Paused":p*2%9+1+"s"})]})},p))]})]}),e.jsxs("aside",{className:"details stack",children:[e.jsxs("div",{className:"row",children:[v(c,m),e.jsx("b",{children:c})]}),e.jsx("p",{children:"Time · 14:35:22"}),e.jsx("p",{children:"Trigger · Handoff"}),e.jsx("p",{children:"Cost · $0.22 · 1.7k tokens"}),e.jsx("p",{className:"box soft",children:"The request exceeds the automatic approval limit."}),t[c]?u(t[c],2):e.jsxs("div",{className:"row",children:[e.jsx("button",{onClick:()=>s(c,"Rejected"),children:"Reject"}),e.jsxs("button",{className:"primary",onClick:()=>s(c,"Approved"),children:[e.jsx(W,{size:13}),"Approve"]})]}),e.jsx("h3",{children:"Steps"}),e.jsx("p",{children:"Check policy"}),e.jsx("p",{children:"Ask for approval"})]}),t.nav&&e.jsx("div",{className:"pop",onClick:()=>s("nav",null),children:e.jsxs("div",{className:"box stack",onClick:l=>l.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:t.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>s("nav",null),children:e.jsx(j,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Northwind ·"," ",t.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>d({}),children:"Return to Executions"})]})}),t.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>w(null),children:[t.notice,e.jsx(j,{size:12})]})]})]})}N("b",Object.freeze(Object.defineProperty({__proto__:null,default:U},Symbol.toStringTag,{value:"Module"})));function K(){const[t,d]=y.useState({}),s=(o,i)=>d(r=>({...r,[o]:i})),w=o=>s("notice",o),x=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function v(o,i=0){const r=x[i%x.length];return e.jsx("span",{"aria-hidden":!0,className:"mark",style:{color:r,background:r+"21"},children:o.slice(0,1).toUpperCase()})}function u(o,i=0){return e.jsx("span",{className:"tag",style:{color:x[i%x.length]},children:o})}function m(o,i=0){return e.jsx("div",{className:"rail",children:e.jsx("span",{style:{width:o+"%",background:x[i%x.length]}})})}function h(o,i=!1){let r=t[o]??i;return e.jsx("button",{type:"button",role:"switch","aria-checked":r,"aria-label":o,className:"toggle",onClick:()=>s(o,!r)})}function c(o=22,i=0,r=80){return e.jsx("div",{className:"row",style:{height:r,alignItems:"end",gap:4},children:Array.from({length:o},(a,n)=>e.jsx("div",{className:"fill",style:{height:12+Math.abs(Math.sin(n*35+4)*50)+n*27/o+"%",background:x[i],opacity:n<o/2?.35:.85,borderRadius:2}},n))})}function l(o,i){return e.jsx("select",{"aria-label":o,value:t[o]??i.split("|")[0],onChange:r=>s(o,r.target.value),children:i.split("|").map(r=>e.jsx("option",{children:r},r))})}const p=t.selected||0;t.tab;const g=[..."Credit numbers & IBANs|Prompt injection|Refund limit|Delivery promises|Read-only research|Spend cap|Competitor mentions".split("|"),...t.added||[]],f=g[p];return e.jsxs("div",{className:"workspace-agent-guardrails",children:[e.jsx("style",{children:`.workspace-agent-guardrails{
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
}[data-theme=light] .workspace-agent-guardrails{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:o=>{o.key==="Escape"&&d(i=>({...i,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(t.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>s("compact",!(t.compact??!1)),children:[e.jsx(z,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Northwind ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:t.navSearch||"",onChange:o=>s("navSearch",o.target.value)}),"Overview|Agents|Executions|Workflows|Runs|Workload|Guardrails|Releases".split("|").map((o,i)=>{const r=[S,A,R,I,M,T,P][i%7];return o.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:o.slice(1)},o):o.toLowerCase().includes((t.navSearch||"").toLowerCase())?e.jsxs("button",{title:o,className:(t.nav||"Guardrails")===o?"active":"ghost",onClick:()=>s("nav",o==="Guardrails"?null:o),children:[e.jsx(r,{size:14}),e.jsx("span",{children:o})]},o):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>s("nav","Alex Morgan"),children:[e.jsx(q,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsxs("section",{className:"body ",children:[e.jsxs("div",{className:"bar",children:[e.jsx("b",{children:"Guardrails"}),e.jsxs("button",{className:"primary",onClick:()=>s("dialog",!0),children:[e.jsx(_,{size:13}),"New rule"]}),t.dialog&&e.jsx("div",{className:"pop",children:e.jsxs("form",{className:"box stack",onSubmit:o=>{o.preventDefault(),t.name?.trim()&&d(i=>({...i,added:[...i.added||[],i.name.trim()],selected:g.length,dialog:!1,name:"",query:"",tab:0}))},children:[e.jsx("h2",{children:"New rule"}),e.jsx("input",{autoFocus:!0,"aria-label":"Name",placeholder:"Name",required:!0,value:t.name||"",onChange:o=>s("name",o.target.value)}),e.jsxs("div",{className:"between",children:[e.jsx("button",{type:"button",onClick:()=>s("dialog",!1),children:"Cancel"}),e.jsx("button",{className:"primary",children:"Create"})]})]})})]}),e.jsxs("div",{className:"",children:[e.jsx("h3",{children:"1,310 checks in the last hour"}),m(88),e.jsx("small",{children:"Passed 1,255　 Flagged 33　 Blocked 22"}),e.jsx("h3",{children:"Rules"}),g.map((o,i)=>e.jsxs("div",{className:"row "+(p===i?"active":""),children:[e.jsxs("button",{className:"item fill",style:{paddingBlock:8},onClick:()=>s("selected",i),children:[e.jsxs("span",{style:{width:"38%",paddingLeft:i%3*5},children:[o,e.jsx("small",{children:"Checks before every action"})]}),e.jsx("div",{className:"fill",children:c(16,i%5,12)}),u(["Block","Monitor","Ask you"][i%3],i%3+1)]}),h(o,!0)]},i))]})]}),e.jsxs("aside",{className:"details stack",children:[e.jsxs("div",{className:"row",children:[v(f,p),e.jsx("b",{children:f})]}),e.jsx("p",{children:"Ask before a refund over $200."}),l(f+"mode","Enforce|Monitor only"),e.jsxs("div",{className:"box soft stack",children:[e.jsx("p",{children:"Refund $240 for order #1043 · arrived damaged"}),t[f]?u(t[f],2):e.jsxs("div",{className:"row",children:[e.jsx("button",{onClick:()=>s(f,"Rejected"),children:"Reject"}),e.jsxs("button",{className:"primary",onClick:()=>s(f,"Approved"),children:[e.jsx(W,{size:13}),"Approve"]})]})]}),e.jsx("h3",{children:"Test this rule"}),e.jsx("input",{type:"number",placeholder:"Amount",onChange:o=>s("amount",+o.target.value)}),t.amount>200?"Requires approval":"Within limit"]}),t.nav&&e.jsx("div",{className:"pop",onClick:()=>s("nav",null),children:e.jsxs("div",{className:"box stack",onClick:o=>o.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:t.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>s("nav",null),children:e.jsx(j,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Northwind ·"," ",t.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>d({}),children:"Return to Guardrails"})]})}),t.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>w(null),children:[t.notice,e.jsx(j,{size:12})]})]})]})}N("c",Object.freeze(Object.defineProperty({__proto__:null,default:K},Symbol.toStringTag,{value:"Module"})));function V(){const[t,d]=y.useState({}),s=(i,r)=>d(a=>({...a,[i]:r})),w=i=>s("notice",i),x=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function v(i,r=0){const a=x[r%x.length];return e.jsx("span",{"aria-hidden":!0,className:"mark",style:{color:a,background:a+"21"},children:i.slice(0,1).toUpperCase()})}function u(i,r=0){return e.jsx("span",{className:"tag",style:{color:x[r%x.length]},children:i})}function m(i,r="tab"){return e.jsx("div",{className:"row wrap",style:{gap:2},children:i.split("|").map((a,n)=>e.jsx("button",{"aria-pressed":(t[r]||0)===n,className:(t[r]||0)===n?"active":"ghost",onClick:()=>s(r,n),children:a},a))})}const h=t.selected||0,c=t.tab||0,l=[..."Migrate users table|Review PR #482|Weekly metrics digest|Clean up CRM contacts|Release notes v2.4|Onboarding emails|API migration|Dependency audit".split("|"),...t.added||[]],p=l[h],g="Needs you|Running|Done".split("|"),f=(i,r)=>t[i]??r%g.length,o="Split users into accounts and profiles.|Check webhook handling and retries.|Summarize activity this week.|Merge duplicate contacts.|Draft a release summary.|Rewrite three welcome emails.|Validate existing integrations.|Check packages for updates.".split("|");return e.jsxs("div",{className:"workspace-agent-inbox-board",children:[e.jsx("style",{children:`.workspace-agent-inbox-board{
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
}[data-theme=light] .workspace-agent-inbox-board{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:i=>{i.key==="Escape"&&d(r=>({...r,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(t.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>s("compact",!(t.compact??!1)),children:[e.jsx(z,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Fieldwork ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:t.navSearch||"",onChange:i=>s("navSearch",i.target.value)}),"Thread|Inbox|Tasks|Memory|Skills|#Workspace|Schedules|Activity|Usage|Settings".split("|").map((i,r)=>{const a=[S,A,R,I,M,T,P][r%7];return i.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:i.slice(1)},i):i.toLowerCase().includes((t.navSearch||"").toLowerCase())?e.jsxs("button",{title:i,className:(t.nav||"Inbox")===i?"active":"ghost",onClick:()=>s("nav",i==="Inbox"?null:i),children:[e.jsx(a,{size:14}),e.jsx("span",{children:i})]},i):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>s("nav","Alex Morgan"),children:[e.jsx(q,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsxs("section",{className:"body ",children:[e.jsxs("div",{className:"bar",children:[m("All tasks|Open|Completed"),e.jsx("span",{className:"fill"}),e.jsx("button",{onClick:()=>s("list",!t.list),children:t.list?"Board":"List"}),e.jsxs("button",{className:"primary",onClick:()=>s("dialog",!0),children:[e.jsx(_,{size:13}),"New task"]}),t.dialog&&e.jsx("div",{className:"pop",children:e.jsxs("form",{className:"box stack",onSubmit:i=>{i.preventDefault(),t.name?.trim()&&d(r=>({...r,added:[...r.added||[],r.name.trim()],selected:l.length,dialog:!1,name:"",query:"",tab:0}))},children:[e.jsx("h2",{children:"New task"}),e.jsx("input",{autoFocus:!0,"aria-label":"Name",placeholder:"Name",required:!0,value:t.name||"",onChange:i=>s("name",i.target.value)}),e.jsxs("div",{className:"between",children:[e.jsx("button",{type:"button",onClick:()=>s("dialog",!1),children:"Cancel"}),e.jsx("button",{className:"primary",children:"Create"})]})]})})]}),e.jsx("div",{className:t.list?"stack":"grid",style:{"--unit":"145px",minHeight:"88%"},children:g.map((i,r)=>c===1&&r===g.length-1||c===2&&r!==g.length-1?null:e.jsxs("div",{className:"box stack",style:{padding:8},onDragOver:a=>a.preventDefault(),onDrop:a=>{a.preventDefault(),s(a.dataTransfer.getData("text/plain"),r)},children:[e.jsxs("div",{className:"bar",children:[e.jsx("b",{children:i}),l.filter((a,n)=>f(a,n)===r).length]}),l.map((a,n)=>f(a,n)===r&&e.jsxs("div",{className:"stack box soft",draggable:!0,onDragStart:b=>b.dataTransfer.setData("text/plain",a),children:[e.jsx("button",{className:"item",style:{padding:0},onClick:()=>s("selected",n),children:a}),e.jsx("small",{children:o[n]||"New task for review"}),e.jsxs("div",{className:"between",children:[e.jsx("button",{className:"ghost",onClick:()=>s(a,(r+1)%g.length),children:r===g.length-1?"Reopen":"Move →"}),u("#"+(482+n),r)]})]},n))]},i))})]}),e.jsxs("aside",{className:"details stack",children:[e.jsxs("div",{className:"row",children:[v(p,h),e.jsx("b",{children:p})]}),e.jsx("p",{children:o[h]}),e.jsxs("div",{className:"row",children:[e.jsx("button",{className:"primary",onClick:()=>s(p,2),children:"Approve"}),e.jsx("button",{onClick:()=>s(p,1),children:"Retry"})]}),e.jsxs("p",{children:["Status · ",g[f(p,h)]]}),e.jsx("p",{children:"Agent · Builder"}),e.jsx("h3",{children:"Steps"}),["Draft the exact schema","Load test at 20k a minute","Pick a queue","Deploy to staging"].map((i,r)=>e.jsxs("div",{className:"row",children:[r<2||t[p]==="Approved"?e.jsx(W,{size:13,color:"var(--blue)"}):e.jsx(D,{size:12})," ",i]},i)),e.jsx("h3",{children:"Artifacts"}),e.jsxs("div",{className:"row wrap",children:[u("ingest-design.md")," ",u("load-test-results.csv",2)," ",u("events.json",3)]})]}),t.nav&&e.jsx("div",{className:"pop",onClick:()=>s("nav",null),children:e.jsxs("div",{className:"box stack",onClick:i=>i.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:t.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>s("nav",null),children:e.jsx(j,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Fieldwork ·"," ",t.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>d({}),children:"Return to Inbox"})]})}),t.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>w(null),children:[t.notice,e.jsx(j,{size:12})]})]})]})}N("d",Object.freeze(Object.defineProperty({__proto__:null,default:V},Symbol.toStringTag,{value:"Module"})));function X(){const[t,d]=y.useState({}),s=(a,n)=>d(b=>({...b,[a]:n})),w=a=>s("notice",a),x=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function v(a,n=0){const b=x[n%x.length];return e.jsx("span",{"aria-hidden":!0,className:"mark",style:{color:b,background:b+"21"},children:a.slice(0,1).toUpperCase()})}function u(a,n=0){return e.jsx("span",{className:"tag",style:{color:x[n%x.length]},children:a})}function m(a,n=!1){let b=t[a]??n;return e.jsx("button",{type:"button",role:"switch","aria-checked":b,"aria-label":a,className:"toggle",onClick:()=>s(a,!b)})}function h(a,n="tab"){return e.jsx("div",{className:"row wrap",style:{gap:2},children:a.split("|").map((b,C)=>e.jsx("button",{"aria-pressed":(t[n]||0)===C,className:(t[n]||0)===C?"active":"ghost",onClick:()=>s(n,C),children:b},b))})}function c(a=22,n=0,b=80){return e.jsx("div",{className:"row",style:{height:b,alignItems:"end",gap:4},children:Array.from({length:a},(C,O)=>e.jsx("div",{className:"fill",style:{height:12+Math.abs(Math.sin(O*35+4)*50)+O*27/a+"%",background:x[n],opacity:O<a/2?.35:.85,borderRadius:2}},O))})}const l=t.selected||0,p=t.tab||0,g=a=>a.toLowerCase().includes((t.query||"").toLowerCase()),f=[..."Builder|Reviewer|Writer|Ops|Researcher|Support".split("|"),...t.added||[]],o=f[l],i="Writes and ships code|Reviews pull requests|Drafts posts, emails and notes|Keeps tools and systems tidy|Reads widely and briefs|Answers customer questions".split("|"),r=a=>t[f[a]]?["Paused",3]:a<2?["Working",1]:["Idle",2];return e.jsxs("div",{className:"workspace-agents",children:[e.jsx("style",{children:`.workspace-agents{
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
}[data-theme=light] .workspace-agents{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:a=>{a.key==="Escape"&&d(n=>({...n,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(t.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>s("compact",!(t.compact??!1)),children:[e.jsx(z,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Fieldwork ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:t.navSearch||"",onChange:a=>s("navSearch",a.target.value)}),"Thread|Inbox|Tasks|Memory|Agents|Skills|#Workspace|Schedules|Activity|Usage|Permissions|Settings".split("|").map((a,n)=>{const b=[S,A,R,I,M,T,P][n%7];return a.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:a.slice(1)},a):a.toLowerCase().includes((t.navSearch||"").toLowerCase())?e.jsxs("button",{title:a,className:(t.nav||"Agents")===a?"active":"ghost",onClick:()=>s("nav",a==="Agents"?null:a),children:[e.jsx(b,{size:14}),e.jsx("span",{children:a})]},a):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>s("nav","Alex Morgan"),children:[e.jsx(q,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsxs("section",{className:"body ",children:[e.jsxs("div",{className:"bar",children:[h("All agents|Working|Idle|Paused"),e.jsxs("button",{className:"primary",onClick:()=>s("dialog",!0),children:[e.jsx(_,{size:13}),"New agent"]}),t.dialog&&e.jsx("div",{className:"pop",children:e.jsxs("form",{className:"box stack",onSubmit:a=>{a.preventDefault(),t.name?.trim()&&d(n=>({...n,added:[...n.added||[],n.name.trim()],selected:f.length,dialog:!1,name:"",query:"",tab:0}))},children:[e.jsx("h2",{children:"New agent"}),e.jsx("input",{autoFocus:!0,"aria-label":"Name",placeholder:"Name",required:!0,value:t.name||"",onChange:a=>s("name",a.target.value)}),e.jsxs("div",{className:"between",children:[e.jsx("button",{type:"button",onClick:()=>s("dialog",!1),children:"Cancel"}),e.jsx("button",{className:"primary",children:"Create"})]})]})})]}),e.jsx("div",{className:"grid",style:{"--unit":"220px"},children:f.map((a,n)=>!g(a)||p&&r(n)[1]!==p?null:e.jsxs("div",{className:"box stack",children:[e.jsxs("div",{className:"row",children:[e.jsxs("button",{className:"item fill",style:{padding:0},onClick:()=>s("selected",n),children:[v(a,n),e.jsx("b",{children:a})]}),u(...r(n))]}),e.jsx("button",{className:"item",style:{padding:0},onClick:()=>s("selected",n),children:e.jsx("small",{children:i[n]||"Ready to configure"})}),e.jsxs("div",{className:"between",children:[e.jsxs("small",{children:["◈ Access to ",3+n," apps"]}),e.jsxs("small",{children:[38-n*3," runs"]})]})]},n))})]}),e.jsxs("aside",{className:"details stack",children:[e.jsxs("div",{className:"row",children:[v(o,l),e.jsx("b",{children:o})]}),e.jsx("p",{className:"sub",children:i[l]}),e.jsxs("div",{className:"between",children:["Pause agent ",m(o)]}),e.jsx("p",{children:"Model · Opus 5.5"}),e.jsx("p",{children:"Reports to · Alex Morgan"}),e.jsx("h3",{children:"Runs · Last two weeks"}),c(14,l%5),e.jsx("h3",{children:"Instructions"}),e.jsx("textarea",{rows:4,"aria-label":"Instructions",value:t["text"+o]??i[l]??"",onChange:a=>s("text"+o,a.target.value)}),e.jsx("h3",{children:"Recent runs"}),e.jsx("p",{children:"Weekly update"}),e.jsx("p",{children:"Onboarding emails"})]}),t.nav&&e.jsx("div",{className:"pop",onClick:()=>s("nav",null),children:e.jsxs("div",{className:"box stack",onClick:a=>a.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:t.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>s("nav",null),children:e.jsx(j,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Fieldwork ·"," ",t.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>d({}),children:"Return to Agents"})]})}),t.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>w(null),children:[t.notice,e.jsx(j,{size:12})]})]})]})}N("e",Object.freeze(Object.defineProperty({__proto__:null,default:X},Symbol.toStringTag,{value:"Module"})));function H(){const[t,d]=y.useState({}),s=(i,r)=>d(a=>({...a,[i]:r})),w=i=>s("notice",i),x=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function v(i,r=0){const a=x[r%x.length];return e.jsx("span",{"aria-hidden":!0,className:"mark",style:{color:a,background:a+"21"},children:i.slice(0,1).toUpperCase()})}function u(i,r=0){return e.jsx("span",{className:"tag",style:{color:x[r%x.length]},children:i})}function m(i,r="tab"){return e.jsx("div",{className:"row wrap",style:{gap:2},children:i.split("|").map((a,n)=>e.jsx("button",{"aria-pressed":(t[r]||0)===n,className:(t[r]||0)===n?"active":"ghost",onClick:()=>s(r,n),children:a},a))})}const h=t.selected||0,c=t.tab||0,l=[..."Which queue should the ingest service use?|Which empty state for the dashboard?|Send the weekly update to Northwind?|What tone should the launch post have?|Keep the old API until March?".split("|"),...t.added||[]],p=l[h],g="Ingest pipeline|Client dashboard|Weekly update|Onboarding emails|Billing webhooks|API migration|Support triage|Launch post|Benchmark suite".split("|"),f=[["Kafka","SQS","Postgres queue"],["Getting started guide","Sample data","Blank canvas"],["Send now","Save draft","Schedule tomorrow"],["Personal","Concise","Technical"],["Extend support","Retire early","Ask the team"]],o=["Events arrive in bursts of up to 20k a minute. We need to preserve order and replay a day of events.","New accounts have no records yet.","All six sections are ready for review.","The launch audience is mostly developers.","Two clients are still using the previous API."];return e.jsxs("div",{className:"workspace-inbox",children:[e.jsx("style",{children:`.workspace-inbox{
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
}[data-theme=light] .workspace-inbox{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:i=>{i.key==="Escape"&&d(r=>({...r,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(t.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>s("compact",!(t.compact??!1)),children:[e.jsx(z,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Fieldwork ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:t.navSearch||"",onChange:i=>s("navSearch",i.target.value)}),"Thread|Inbox|Tasks|Memory|Agents|Skills|#Workspace|Schedules|Activity|Usage|Permissions|Settings".split("|").map((i,r)=>{const a=[S,A,R,I,M,T,P][r%7];return i.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:i.slice(1)},i):i.toLowerCase().includes((t.navSearch||"").toLowerCase())?e.jsxs("button",{title:i,className:(t.nav||"Inbox")===i?"active":"ghost",onClick:()=>s("nav",i==="Inbox"?null:i),children:[e.jsx(a,{size:14}),e.jsx("span",{children:i})]},i):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>s("nav","Alex Morgan"),children:[e.jsx(q,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsx("section",{className:"body ",children:e.jsxs("div",{className:"row",style:{alignItems:"stretch",height:"100%"},children:[e.jsxs("div",{className:"hide-small",style:{width:"36%",borderRight:"1px solid var(--line)",paddingRight:10},children:[e.jsxs("div",{className:"bar",children:["Inbox ",m("Open|Done")]}),l.map((i,r)=>+!!t[i]===c&&e.jsxs("button",{className:"item "+(h===r?"active":""),onClick:()=>s("selected",r),children:[v(i,r),e.jsxs("span",{children:[i,e.jsx("small",{children:g[r]})]})]},i))]}),e.jsxs("div",{className:"fill center stack",style:{padding:"4%",alignSelf:"center"},children:[e.jsxs("small",{children:[g[h]," · ready for review"]}),e.jsx("h1",{children:p}),e.jsx("p",{className:"sub",children:o[h]}),e.jsx("div",{className:"list",children:f[h].map((i,r)=>e.jsxs("button",{className:"item "+((t.choice||0)===r?"active":""),onClick:()=>s("choice",r),children:[r+1," ",i," ",r===0&&u("Recommended")]},i))}),e.jsxs("div",{className:"row",children:[e.jsx("input",{className:"fill",placeholder:"Or tell it something else…",value:t.other||"",onChange:i=>s("other",i.target.value)}),e.jsx("button",{onClick:()=>s("selected",(h+1)%l.length),children:"Later"}),e.jsx("button",{className:"primary",onClick:()=>d(i=>({...i,[p]:i.other||f[h][i.choice||0],other:"",choice:0,selected:(h+1)%l.length})),children:"Send"})]}),t[p]&&e.jsxs("p",{children:["Sent · ",t[p]]})]})]})}),e.jsxs("aside",{className:"details stack",children:[e.jsx("b",{children:g[h]}),e.jsx("p",{children:o[h]}),e.jsxs("p",{children:["State · ",t[p]||"Waiting on you"]}),e.jsx("h3",{children:"Steps"}),["Draft the exact schema","Load test at 20k a minute","Pick a queue","Deploy to staging"].map((i,r)=>e.jsxs("div",{className:"row",children:[r<2||t[p]==="Approved"?e.jsx(W,{size:13,color:"var(--blue)"}):e.jsx(D,{size:12})," ",i]},i)),e.jsx("h3",{children:"Artifacts"}),e.jsxs("div",{className:"row wrap",children:[u("ingest-design.md")," ",u("load-test-results.csv",2)," ",u("events.json",3)]})]}),t.nav&&e.jsx("div",{className:"pop",onClick:()=>s("nav",null),children:e.jsxs("div",{className:"box stack",onClick:i=>i.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:t.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>s("nav",null),children:e.jsx(j,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Fieldwork ·"," ",t.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>d({}),children:"Return to Inbox"})]})}),t.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>w(null),children:[t.notice,e.jsx(j,{size:12})]})]})]})}N("i",Object.freeze(Object.defineProperty({__proto__:null,default:H},Symbol.toStringTag,{value:"Module"})));function G({children:t,...d}){return e.jsx("div",{className:"r",...d,children:t})}function Y({children:t,n:d=2}){return e.jsx("div",{className:"g",style:{"--cols":d},children:t})}function $({names:t,value:d,set:s}){return e.jsx("div",{className:"tabs",children:t.split("|").map((w,x)=>e.jsx("button",{"aria-pressed":x===d,onClick:()=>s(x),children:w},w))})}function J({v:t,color:d="#46aaff"}){return e.jsx("div",{style:{height:5,borderRadius:10,background:"#8883",overflow:"hidden"},children:e.jsx("div",{style:{background:d,width:t+"%",height:"100%",transition:"width .3s"}})})}function Q({values:t=[40,28,39,61,48,66,45,32,48,70],color:d="#31a9ff",h:s=55,bars:w=!1,fill:x=!0}){const v=y.useId().replaceAll(":",""),u=t.map((m,h)=>[h*300/(t.length-1),100-m].join(",")).join(" ");return e.jsxs("svg",{style:{display:"block",overflow:"visible"},width:"100%",height:s,viewBox:"0 0 300 100",preserveAspectRatio:"none",children:[e.jsx("defs",{children:e.jsxs("linearGradient",{id:v,x2:"0",y2:"1",children:[e.jsx("stop",{stopColor:d,stopOpacity:".22"}),e.jsx("stop",{offset:"1",stopColor:d,stopOpacity:"0"})]})}),w?t.map((m,h)=>e.jsx("rect",{x:h*300/t.length,y:100-m,width:175/t.length,height:m,rx:"2",fill:d},h)):e.jsxs(e.Fragment,{children:[x&&e.jsx("polygon",{points:"0,100 "+u+" 300,100",fill:"url(#"+v+")"}),e.jsx("polyline",{points:u,strokeWidth:"1.6",vectorEffect:"non-scaling-stroke",stroke:d,fill:"none"})]})]})}function Z({onAction:t}){const[d,s]=y.useState(0),[w,x]=y.useState(null),v=["Chat","Search","API"],u=[1280,540,320].map(c=>Math.round(c*[1,.8,.36][d])),m=u.reduce((c,l)=>c+l),h=["#4cbcff","#2666bb","#224279","#3a4764","#79808a"];return e.jsxs("div",{className:"ex-usage-meter",style:{width:"100%",maxWidth:368},children:[e.jsx("style",{children:`.ex-usage-meter{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-usage-meter *{box-sizing:border-box;min-width:0}
.ex-usage-meter :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-usage-meter :is(button,select,summary){cursor:pointer}
.ex-usage-meter button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-usage-meter button:hover,.ex-usage-meter button[aria-pressed=true]{background:#8883}
.ex-usage-meter button:disabled{opacity:.4;cursor:default}
.ex-usage-meter .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-usage-meter .primary:hover{opacity:.84}
.ex-usage-meter .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-usage-meter .r+.r{margin-top:9px}
.ex-usage-meter .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-usage-meter .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-usage-meter .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-usage-meter .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-usage-meter .tabs button[aria-pressed=true],.ex-usage-meter .tabs button:hover{color:inherit;background:#8883}
.ex-usage-meter small,.ex-usage-meter .quiet{color:var(--dim);font-weight:430}
.ex-usage-meter small{font-size:11.5px}
.ex-usage-meter .push{margin-left:auto}
.ex-usage-meter .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-usage-meter hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-usage-meter progress{accent-color:var(--blue)}
.ex-usage-meter :is(h2,h3,p){margin:0}
.ex-usage-meter button svg{flex:none}
.ex-usage-meter option{background:var(--plate)}
@container(max-width:620px){.ex-usage-meter .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-usage-meter .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-usage-meter *{animation:none!important;transition:none!important}}
`}),e.jsxs("div",{className:"box",children:[e.jsxs(G,{children:[e.jsx("b",{children:"Acme AI"}),e.jsx("div",{className:"push",children:e.jsx($,{names:"This mo|Last mo|7 days",value:d,set:s})})]}),e.jsx("br",{}),e.jsxs(G,{children:[e.jsx("strong",{className:"big",children:m.toLocaleString()}),e.jsx("small",{children:"of 10,000 credits"})]}),e.jsx("div",{style:{display:"flex",margin:"14px 0",borderRadius:5,overflow:"hidden",background:"#8882"},children:u.map((c,l)=>e.jsx("span",{style:{background:h[l],height:w===l?9:6,width:c/1e4*100+"%"}},l))}),v.map((c,l)=>e.jsxs("button",{className:"r",style:{width:"100%",background:w===l?"#8882":"transparent",border:0},onClick:()=>x(l),onPointerEnter:()=>x(l),children:[e.jsx("span",{style:{color:h[l]},children:"■"}),c,e.jsx("b",{className:"push",children:u[l].toLocaleString()}),e.jsxs("small",{children:[Math.round(u[l]*100/m),"%"]})]},c)),e.jsx("hr",{}),e.jsx(Q,{bars:!0,values:[40,55,60,32,57,38,18].map(c=>c/(d+1))}),e.jsx("hr",{}),e.jsx(Y,{n:3,children:[25,68,43].map((c,l)=>e.jsxs("div",{children:[e.jsxs("small",{children:[["Seats","Storage","Projects"][l]," ",c,"%"]}),e.jsx(J,{v:c})]},l))}),e.jsx("hr",{}),e.jsxs("small",{children:[1e4-m," credits left"]})]})]})}N("u",Object.freeze(Object.defineProperty({__proto__:null,default:Z},Symbol.toStringTag,{value:"Module"})));function L({children:t,...d}){return e.jsx("div",{className:"r",...d,children:t})}function ee({v:t,color:d="#46aaff"}){return e.jsx("div",{style:{height:5,borderRadius:10,background:"#8883",overflow:"hidden"},children:e.jsx("div",{style:{background:d,width:t+"%",height:"100%",transition:"width .3s"}})})}function te({children:t,color:d="#64baff"}){return e.jsx("span",{style:{fontSize:"0.86em",borderRadius:5,padding:"3px 6px",background:d+"20",color:d},children:t})}function ae({onAction:t}){const d=["#519bff","#9765ef","#ed5095","#ed9b32","#18c6b0","#929195"],[s,w]=y.useState(-1),x=c=>{w(c===s?-1:c),t?.(c)},[v,u]=y.useState(!0),[m,h]=y.useState(1);return e.jsxs("div",{className:"ex-voice-session",style:{width:"100%",maxWidth:510},children:[e.jsx("style",{children:`.ex-voice-session{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-voice-session *{box-sizing:border-box;min-width:0}
.ex-voice-session :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-voice-session :is(button,select,summary){cursor:pointer}
.ex-voice-session button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-voice-session button:hover,.ex-voice-session button[aria-pressed=true]{background:#8883}
.ex-voice-session button:disabled{opacity:.4;cursor:default}
.ex-voice-session .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-voice-session .primary:hover{opacity:.84}
.ex-voice-session .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-voice-session .r+.r{margin-top:9px}
.ex-voice-session .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-voice-session .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-voice-session .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-voice-session .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-voice-session .tabs button[aria-pressed=true],.ex-voice-session .tabs button:hover{color:inherit;background:#8883}
.ex-voice-session small,.ex-voice-session .quiet{color:var(--dim);font-weight:430}
.ex-voice-session small{font-size:11.5px}
.ex-voice-session .push{margin-left:auto}
.ex-voice-session .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-voice-session hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-voice-session progress{accent-color:var(--blue)}
.ex-voice-session :is(h2,h3,p){margin:0}
.ex-voice-session button svg{flex:none}
.ex-voice-session option{background:var(--plate)}
@container(max-width:620px){.ex-voice-session .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-voice-session .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-voice-session *{animation:none!important;transition:none!important}}
.ex-voice-session .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-voice-session .line+.line{border-top:1px solid var(--line)}.ex-voice-session button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-voice-session .strip{overflow:auto}.ex-voice-session .dot{width:7px;height:7px;border-radius:2px;flex:none}.ex-voice-session p{margin:13px 0}@keyframes voice-session-wave{to{transform:scaleY(.35)}}`}),e.jsxs("div",{className:"box",children:[e.jsxs(L,{children:[e.jsx(F,{size:14,color:"#389bf8"}),e.jsx("b",{children:"Atlas"}),e.jsx("small",{children:"Billing support"}),e.jsx("button",{className:"push","aria-label":"Session settings",onClick:()=>x(0),children:e.jsx(B,{size:15})})]}),e.jsx("hr",{}),s===0&&e.jsxs("label",{children:["Speed"," ",e.jsxs("select",{value:m,onChange:c=>h(Number(c.target.value)),children:[e.jsx("option",{children:"1"}),e.jsx("option",{children:"2"})]})]}),e.jsxs(L,{children:["Turn 6 ",e.jsx(te,{children:v?"Thinking":"Paused"})]}),e.jsx("p",{children:"Atlas　The renewal ran before the switch was applied. I’ll fix that."}),e.jsx("p",{children:"Maya　Thanks. I think April was charged twice too."}),["Maya","Atlas"].map((c,l)=>e.jsxs(L,{children:[e.jsx("small",{children:c}),e.jsx("div",{style:{display:"flex",alignItems:"center",flex:1,height:52,gap:2},children:Array.from({length:70},(p,g)=>e.jsx("div",{style:{flex:1,height:(l?g>40:g<32)?4+Math.abs(Math.sin(g*4)*Math.sin(g/6))*28:2,background:l?d[0]:"#888",animation:"KEY-wave "+.8/m+"s ease-in-out -"+g*.09+"s infinite alternate",animationPlayState:v?"running":"paused"}},g))})]},c)),e.jsx("hr",{}),e.jsxs(L,{children:[e.jsx("b",{className:"big",children:"3,055"})," ms ",e.jsx("small",{children:"voice to voice"}),e.jsx("button",{className:"push",onClick:()=>u(!v),children:v?"Pause":"Resume"})]}),e.jsx(ee,{v:72})]})]})}N("v",Object.freeze(Object.defineProperty({__proto__:null,default:ae},Symbol.toStringTag,{value:"Module"})))})}}));
