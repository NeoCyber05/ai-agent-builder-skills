System.register(["./runtime.js"],(function(N,de){"use strict";var y,e,S,z,A,M,R,I,T,P,W,G,j,_,O,B,D,F;return{setters:[w=>{y=w.r,e=w.j,S=w.g,z=w.L,A=w.I,M=w.h,R=w.F,I=w.U,T=w.S,P=w.C,W=w.i,G=w.R,j=w.X,_=w.k,O=w.l,B=w.m,D=w.e,F=w.n}],execute:(function(){function w(){const[t,r]=y.useState({}),i=(a,l)=>r(k=>({...k,[a]:l})),g=a=>i("notice",a),c=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function b(a,l=0){const k=c[l%c.length];return e.jsx("span",{"aria-hidden":!0,className:"mark",style:{color:k,background:k+"21"},children:a.slice(0,1).toUpperCase()})}function m(a,l=0){return e.jsx("span",{className:"tag",style:{color:c[l%c.length]},children:a})}function u(a,l="tab"){return e.jsx("div",{className:"row wrap",style:{gap:2},children:a.split("|").map((k,C)=>e.jsx("button",{"aria-pressed":(t[l]||0)===C,className:(t[l]||0)===C?"active":"ghost",onClick:()=>i(l,C),children:k},k))})}function h(a="Search…"){return e.jsx("input",{type:"search",style:{width:175},placeholder:a,"aria-label":a,value:t.query||"",onChange:l=>i("query",l.target.value)})}const d=t.selected||0,n=t.tab||0,x=a=>a.toLowerCase().includes((t.query||"").toLowerCase()),f=[..."Sent the weekly update to Priya Shah|Refunded 20 € to Hannah Kim|Posted the staging link in #platform|Opened pull request #4821|Booked a review call with Tom Becker|Created the launch checklist|Merged #479|Sent an invoice reminder|Added Jen Tucker to staging keys".split("|"),...t.added||[]],v=f[d],o="Gmail|Stripe|Slack|GitHub|Calendar|Drive|GitHub|Gmail|Slack".split("|"),s="13:24|12:58|12:37|11:21|10:30|16:35|13:12|08:35|08:30".split("|"),p=(a,l)=>l%3===1?e.jsx("small",{children:"Final"}):t[a]?m("Undone",2):e.jsx("button",{onClick:()=>i(a,!0),children:"↶ Undo"});return e.jsxs("div",{className:"workspace-agent-activity",children:[e.jsx("style",{children:`.workspace-agent-activity{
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
}[data-theme=light] .workspace-agent-activity{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:a=>{a.key==="Escape"&&r(l=>({...l,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(t.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>i("compact",!(t.compact??!1)),children:[e.jsx(S,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Fieldwork ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:t.navSearch||"",onChange:a=>i("navSearch",a.target.value)}),"Thread|Inbox|Tasks|Memory|Agents|Skills|#Workspace|Schedules|Activity|Usage|Permissions|Settings".split("|").map((a,l)=>{const k=[z,A,M,R,I,T,P][l%7];return a.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:a.slice(1)},a):a.toLowerCase().includes((t.navSearch||"").toLowerCase())?e.jsxs("button",{title:a,className:(t.nav||"Activity")===a?"active":"ghost",onClick:()=>i("nav",a==="Activity"?null:a),children:[e.jsx(k,{size:14}),e.jsx("span",{children:a})]},a):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>i("nav","Alex Morgan"),children:[e.jsx(W,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsxs("section",{className:"body ",children:[e.jsxs("div",{className:"bar",children:[e.jsx("b",{children:"Activity"}),u("All|On its own|You approved|Undone"),h("Search activity…")]}),f.map((a,l)=>!x(a)||n&&n!==(t[a]?3:2-l%2)?null:e.jsxs(G.Fragment,{children:[[0,5].includes(l)&&e.jsx("h3",{children:l?"Yesterday":"Today"}),e.jsxs("div",{className:"row "+(d===l?"active":""),style:{borderRadius:8,paddingRight:8},children:[e.jsxs("button",{className:"item fill",onClick:()=>i("selected",l),children:[e.jsx("small",{children:s[l]}),b(o[l],l),e.jsxs("span",{style:{textDecoration:t[a]?"line-through":""},children:[a,e.jsxs("small",{children:[l%2?"On its own":"You approved"," · ",o[l]]})]})]}),p(a,l)]})]},a))]}),e.jsxs("aside",{className:"details stack",children:[e.jsxs("div",{className:"row",children:[b(v,d),e.jsx("b",{children:v})]}),e.jsxs("p",{children:[o[d]," · alex@example.com"]}),e.jsx("h3",{children:"What happened"}),e.jsxs("p",{children:[v," at ",s[d],"."]}),e.jsx("h3",{children:"Why it could"}),e.jsx("p",{children:d%2?"Allowed by workspace rules":"You approved this action"}),e.jsx("h3",{children:"Taking it back"}),p(v,d)]}),t.nav&&e.jsx("div",{className:"pop",onClick:()=>i("nav",null),children:e.jsxs("div",{className:"box stack",onClick:a=>a.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:t.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>i("nav",null),children:e.jsx(j,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Fieldwork ·"," ",t.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>r({}),children:"Return to Activity"})]})}),t.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>g(null),children:[t.notice,e.jsx(j,{size:12})]})]})]})}N("a",Object.freeze(Object.defineProperty({__proto__:null,default:w},Symbol.toStringTag,{value:"Module"})));function X(){const[t,r]=y.useState({}),i=(n,x)=>r(f=>({...f,[n]:x})),g=n=>i("notice",n),c=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function b(n,x=0){const f=c[x%c.length];return e.jsx("span",{"aria-hidden":!0,className:"mark",style:{color:f,background:f+"21"},children:n.slice(0,1).toUpperCase()})}function m(n,x=0){return e.jsx("span",{className:"tag",style:{color:c[x%c.length]},children:n})}const u=t.selected||0;t.tab;const h=[..."Weekly support digest|Ticket #5012 · Refund request|Look up order #1043|Review digest|Ticket #4922 · Forward message|Refund $240 · order #1043|Carrier tracking #4622|Ticket #4420 · invoice copy|Competitor pricing scan|Reply · invoice copy|Reply · refund #4132".split("|"),...t.added||[]],d=h[u];return e.jsxs("div",{className:"workspace-agent-executions",children:[e.jsx("style",{children:`.workspace-agent-executions{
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
}[data-theme=light] .workspace-agent-executions{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:n=>{n.key==="Escape"&&r(x=>({...x,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(t.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>i("compact",!(t.compact??!1)),children:[e.jsx(S,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Northwind ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:t.navSearch||"",onChange:n=>i("navSearch",n.target.value)}),"Overview|Agents|Executions|Workflows|Runs|Workload|Guardrails|Releases".split("|").map((n,x)=>{const f=[z,A,M,R,I,T,P][x%7];return n.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:n.slice(1)},n):n.toLowerCase().includes((t.navSearch||"").toLowerCase())?e.jsxs("button",{title:n,className:(t.nav||"Executions")===n?"active":"ghost",onClick:()=>i("nav",n==="Executions"?null:n),children:[e.jsx(f,{size:14}),e.jsx("span",{children:n})]},n):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>i("nav","Alex Morgan"),children:[e.jsx(W,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsxs("section",{className:"body ",children:[e.jsxs("div",{className:"bar",children:[e.jsx("b",{children:"Support Ops"}),e.jsxs("button",{onClick:()=>i("paused",!t.paused),children:[t.paused?"Resume":"Pause"," run"]})]}),e.jsxs("div",{className:"",children:[e.jsx("div",{className:"between",style:{paddingLeft:"39%"},children:Array.from({length:6},(n,x)=>e.jsxs("small",{children:[x*10,"s"]},x))}),h.map((n,x)=>e.jsx("div",{className:"row "+(u===x?"active":""),children:e.jsxs("button",{className:"item fill",style:{paddingBlock:8},onClick:()=>i("selected",x),children:[e.jsx("span",{style:{width:"38%",paddingLeft:x%3*5},children:n}),e.jsx("div",{className:"fill",style:{background:"repeating-linear-gradient(90deg,var(--line) 0 1px,transparent 1px 20%)"},children:e.jsx("div",{style:{marginLeft:x*75/h.length+"%",width:5+x*7%18+"%",height:13,borderRadius:3,background:c[x%6]+"55",borderLeft:"2px solid "+c[x%6]}})}),e.jsx("small",{children:t.paused?"Paused":x*2%9+1+"s"})]})},x))]})]}),e.jsxs("aside",{className:"details stack",children:[e.jsxs("div",{className:"row",children:[b(d,u),e.jsx("b",{children:d})]}),e.jsx("p",{children:"Time · 14:35:22"}),e.jsx("p",{children:"Trigger · Handoff"}),e.jsx("p",{children:"Cost · $0.22 · 1.7k tokens"}),e.jsx("p",{className:"box soft",children:"The request exceeds the automatic approval limit."}),t[d]?m(t[d],2):e.jsxs("div",{className:"row",children:[e.jsx("button",{onClick:()=>i(d,"Rejected"),children:"Reject"}),e.jsxs("button",{className:"primary",onClick:()=>i(d,"Approved"),children:[e.jsx(_,{size:13}),"Approve"]})]}),e.jsx("h3",{children:"Steps"}),e.jsx("p",{children:"Check policy"}),e.jsx("p",{children:"Ask for approval"})]}),t.nav&&e.jsx("div",{className:"pop",onClick:()=>i("nav",null),children:e.jsxs("div",{className:"box stack",onClick:n=>n.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:t.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>i("nav",null),children:e.jsx(j,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Northwind ·"," ",t.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>r({}),children:"Return to Executions"})]})}),t.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>g(null),children:[t.notice,e.jsx(j,{size:12})]})]})]})}N("b",Object.freeze(Object.defineProperty({__proto__:null,default:X},Symbol.toStringTag,{value:"Module"})));function V(){const[t,r]=y.useState({}),i=(o,s)=>r(p=>({...p,[o]:s})),g=o=>i("notice",o),c=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function b(o,s=0){const p=c[s%c.length];return e.jsx("span",{"aria-hidden":!0,className:"mark",style:{color:p,background:p+"21"},children:o.slice(0,1).toUpperCase()})}function m(o,s=0){return e.jsx("span",{className:"tag",style:{color:c[s%c.length]},children:o})}function u(o,s=0){return e.jsx("div",{className:"rail",children:e.jsx("span",{style:{width:o+"%",background:c[s%c.length]}})})}function h(o,s=!1){let p=t[o]??s;return e.jsx("button",{type:"button",role:"switch","aria-checked":p,"aria-label":o,className:"toggle",onClick:()=>i(o,!p)})}function d(o=22,s=0,p=80){return e.jsx("div",{className:"row",style:{height:p,alignItems:"end",gap:4},children:Array.from({length:o},(a,l)=>e.jsx("div",{className:"fill",style:{height:12+Math.abs(Math.sin(l*35+4)*50)+l*27/o+"%",background:c[s],opacity:l<o/2?.35:.85,borderRadius:2}},l))})}function n(o,s){return e.jsx("select",{"aria-label":o,value:t[o]??s.split("|")[0],onChange:p=>i(o,p.target.value),children:s.split("|").map(p=>e.jsx("option",{children:p},p))})}const x=t.selected||0;t.tab;const f=[..."Credit numbers & IBANs|Prompt injection|Refund limit|Delivery promises|Read-only research|Spend cap|Competitor mentions".split("|"),...t.added||[]],v=f[x];return e.jsxs("div",{className:"workspace-agent-guardrails",children:[e.jsx("style",{children:`.workspace-agent-guardrails{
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
}[data-theme=light] .workspace-agent-guardrails{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:o=>{o.key==="Escape"&&r(s=>({...s,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(t.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>i("compact",!(t.compact??!1)),children:[e.jsx(S,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Northwind ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:t.navSearch||"",onChange:o=>i("navSearch",o.target.value)}),"Overview|Agents|Executions|Workflows|Runs|Workload|Guardrails|Releases".split("|").map((o,s)=>{const p=[z,A,M,R,I,T,P][s%7];return o.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:o.slice(1)},o):o.toLowerCase().includes((t.navSearch||"").toLowerCase())?e.jsxs("button",{title:o,className:(t.nav||"Guardrails")===o?"active":"ghost",onClick:()=>i("nav",o==="Guardrails"?null:o),children:[e.jsx(p,{size:14}),e.jsx("span",{children:o})]},o):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>i("nav","Alex Morgan"),children:[e.jsx(W,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsxs("section",{className:"body ",children:[e.jsxs("div",{className:"bar",children:[e.jsx("b",{children:"Guardrails"}),e.jsxs("button",{className:"primary",onClick:()=>i("dialog",!0),children:[e.jsx(O,{size:13}),"New rule"]}),t.dialog&&e.jsx("div",{className:"pop",children:e.jsxs("form",{className:"box stack",onSubmit:o=>{o.preventDefault(),t.name?.trim()&&r(s=>({...s,added:[...s.added||[],s.name.trim()],selected:f.length,dialog:!1,name:"",query:"",tab:0}))},children:[e.jsx("h2",{children:"New rule"}),e.jsx("input",{autoFocus:!0,"aria-label":"Name",placeholder:"Name",required:!0,value:t.name||"",onChange:o=>i("name",o.target.value)}),e.jsxs("div",{className:"between",children:[e.jsx("button",{type:"button",onClick:()=>i("dialog",!1),children:"Cancel"}),e.jsx("button",{className:"primary",children:"Create"})]})]})})]}),e.jsxs("div",{className:"",children:[e.jsx("h3",{children:"1,310 checks in the last hour"}),u(88),e.jsx("small",{children:"Passed 1,255　 Flagged 33　 Blocked 22"}),e.jsx("h3",{children:"Rules"}),f.map((o,s)=>e.jsxs("div",{className:"row "+(x===s?"active":""),children:[e.jsxs("button",{className:"item fill",style:{paddingBlock:8},onClick:()=>i("selected",s),children:[e.jsxs("span",{style:{width:"38%",paddingLeft:s%3*5},children:[o,e.jsx("small",{children:"Checks before every action"})]}),e.jsx("div",{className:"fill",children:d(16,s%5,12)}),m(["Block","Monitor","Ask you"][s%3],s%3+1)]}),h(o,!0)]},s))]})]}),e.jsxs("aside",{className:"details stack",children:[e.jsxs("div",{className:"row",children:[b(v,x),e.jsx("b",{children:v})]}),e.jsx("p",{children:"Ask before a refund over $200."}),n(v+"mode","Enforce|Monitor only"),e.jsxs("div",{className:"box soft stack",children:[e.jsx("p",{children:"Refund $240 for order #1043 · arrived damaged"}),t[v]?m(t[v],2):e.jsxs("div",{className:"row",children:[e.jsx("button",{onClick:()=>i(v,"Rejected"),children:"Reject"}),e.jsxs("button",{className:"primary",onClick:()=>i(v,"Approved"),children:[e.jsx(_,{size:13}),"Approve"]})]})]}),e.jsx("h3",{children:"Test this rule"}),e.jsx("input",{type:"number",placeholder:"Amount",onChange:o=>i("amount",+o.target.value)}),t.amount>200?"Requires approval":"Within limit"]}),t.nav&&e.jsx("div",{className:"pop",onClick:()=>i("nav",null),children:e.jsxs("div",{className:"box stack",onClick:o=>o.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:t.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>i("nav",null),children:e.jsx(j,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Northwind ·"," ",t.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>r({}),children:"Return to Guardrails"})]})}),t.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>g(null),children:[t.notice,e.jsx(j,{size:12})]})]})]})}N("c",Object.freeze(Object.defineProperty({__proto__:null,default:V},Symbol.toStringTag,{value:"Module"})));function Y(){const[t,r]=y.useState({}),i=(a,l)=>r(k=>({...k,[a]:l})),g=a=>i("notice",a),c=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function b(a,l=0){const k=c[l%c.length];return e.jsx("span",{"aria-hidden":!0,className:"mark",style:{color:k,background:k+"21"},children:a.slice(0,1).toUpperCase()})}function m(a,l=0){return e.jsx("span",{className:"tag",style:{color:c[l%c.length]},children:a})}function u(a,l=!1){let k=t[a]??l;return e.jsx("button",{type:"button",role:"switch","aria-checked":k,"aria-label":a,className:"toggle",onClick:()=>i(a,!k)})}function h(a,l="tab"){return e.jsx("div",{className:"row wrap",style:{gap:2},children:a.split("|").map((k,C)=>e.jsx("button",{"aria-pressed":(t[l]||0)===C,className:(t[l]||0)===C?"active":"ghost",onClick:()=>i(l,C),children:k},k))})}function d(a=22,l=0,k=80){return e.jsx("div",{className:"row",style:{height:k,alignItems:"end",gap:4},children:Array.from({length:a},(C,L)=>e.jsx("div",{className:"fill",style:{height:12+Math.abs(Math.sin(L*35+4)*50)+L*27/a+"%",background:c[l],opacity:L<a/2?.35:.85,borderRadius:2}},L))})}const n=t.selected||0,x=t.tab||0,f=a=>a.toLowerCase().includes((t.query||"").toLowerCase()),v=[..."Builder|Reviewer|Writer|Ops|Researcher|Support".split("|"),...t.added||[]],o=v[n],s="Writes and ships code|Reviews pull requests|Drafts posts, emails and notes|Keeps tools and systems tidy|Reads widely and briefs|Answers customer questions".split("|"),p=a=>t[v[a]]?["Paused",3]:a<2?["Working",1]:["Idle",2];return e.jsxs("div",{className:"workspace-agents",children:[e.jsx("style",{children:`.workspace-agents{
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
}[data-theme=light] .workspace-agents{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:a=>{a.key==="Escape"&&r(l=>({...l,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(t.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>i("compact",!(t.compact??!1)),children:[e.jsx(S,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Fieldwork ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:t.navSearch||"",onChange:a=>i("navSearch",a.target.value)}),"Thread|Inbox|Tasks|Memory|Agents|Skills|#Workspace|Schedules|Activity|Usage|Permissions|Settings".split("|").map((a,l)=>{const k=[z,A,M,R,I,T,P][l%7];return a.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:a.slice(1)},a):a.toLowerCase().includes((t.navSearch||"").toLowerCase())?e.jsxs("button",{title:a,className:(t.nav||"Agents")===a?"active":"ghost",onClick:()=>i("nav",a==="Agents"?null:a),children:[e.jsx(k,{size:14}),e.jsx("span",{children:a})]},a):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>i("nav","Alex Morgan"),children:[e.jsx(W,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsxs("section",{className:"body ",children:[e.jsxs("div",{className:"bar",children:[h("All agents|Working|Idle|Paused"),e.jsxs("button",{className:"primary",onClick:()=>i("dialog",!0),children:[e.jsx(O,{size:13}),"New agent"]}),t.dialog&&e.jsx("div",{className:"pop",children:e.jsxs("form",{className:"box stack",onSubmit:a=>{a.preventDefault(),t.name?.trim()&&r(l=>({...l,added:[...l.added||[],l.name.trim()],selected:v.length,dialog:!1,name:"",query:"",tab:0}))},children:[e.jsx("h2",{children:"New agent"}),e.jsx("input",{autoFocus:!0,"aria-label":"Name",placeholder:"Name",required:!0,value:t.name||"",onChange:a=>i("name",a.target.value)}),e.jsxs("div",{className:"between",children:[e.jsx("button",{type:"button",onClick:()=>i("dialog",!1),children:"Cancel"}),e.jsx("button",{className:"primary",children:"Create"})]})]})})]}),e.jsx("div",{className:"grid",style:{"--unit":"220px"},children:v.map((a,l)=>!f(a)||x&&p(l)[1]!==x?null:e.jsxs("div",{className:"box stack",children:[e.jsxs("div",{className:"row",children:[e.jsxs("button",{className:"item fill",style:{padding:0},onClick:()=>i("selected",l),children:[b(a,l),e.jsx("b",{children:a})]}),m(...p(l))]}),e.jsx("button",{className:"item",style:{padding:0},onClick:()=>i("selected",l),children:e.jsx("small",{children:s[l]||"Ready to configure"})}),e.jsxs("div",{className:"between",children:[e.jsxs("small",{children:["◈ Access to ",3+l," apps"]}),e.jsxs("small",{children:[38-l*3," runs"]})]})]},l))})]}),e.jsxs("aside",{className:"details stack",children:[e.jsxs("div",{className:"row",children:[b(o,n),e.jsx("b",{children:o})]}),e.jsx("p",{className:"sub",children:s[n]}),e.jsxs("div",{className:"between",children:["Pause agent ",u(o)]}),e.jsx("p",{children:"Model · Opus 5.5"}),e.jsx("p",{children:"Reports to · Alex Morgan"}),e.jsx("h3",{children:"Runs · Last two weeks"}),d(14,n%5),e.jsx("h3",{children:"Instructions"}),e.jsx("textarea",{rows:4,"aria-label":"Instructions",value:t["text"+o]??s[n]??"",onChange:a=>i("text"+o,a.target.value)}),e.jsx("h3",{children:"Recent runs"}),e.jsx("p",{children:"Weekly update"}),e.jsx("p",{children:"Onboarding emails"})]}),t.nav&&e.jsx("div",{className:"pop",onClick:()=>i("nav",null),children:e.jsxs("div",{className:"box stack",onClick:a=>a.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:t.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>i("nav",null),children:e.jsx(j,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Fieldwork ·"," ",t.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>r({}),children:"Return to Agents"})]})}),t.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>g(null),children:[t.notice,e.jsx(j,{size:12})]})]})]})}N("d",Object.freeze(Object.defineProperty({__proto__:null,default:Y},Symbol.toStringTag,{value:"Module"})));function H(){const[t,r]=y.useState({}),i=(s,p)=>r(a=>({...a,[s]:p})),g=s=>i("notice",s),c=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function b(s,p=0){const a=c[p%c.length];return e.jsx("span",{"aria-hidden":!0,className:"mark",style:{color:a,background:a+"21"},children:s.slice(0,1).toUpperCase()})}function m(s,p=0){return e.jsx("span",{className:"tag",style:{color:c[p%c.length]},children:s})}function u(s,p="tab"){return e.jsx("div",{className:"row wrap",style:{gap:2},children:s.split("|").map((a,l)=>e.jsx("button",{"aria-pressed":(t[p]||0)===l,className:(t[p]||0)===l?"active":"ghost",onClick:()=>i(p,l),children:a},a))})}const h=t.selected||0,d=t.tab||0,n=[..."Which queue should the ingest service use?|Which empty state for the dashboard?|Send the weekly update to Northwind?|What tone should the launch post have?|Keep the old API until March?".split("|"),...t.added||[]],x=n[h],f="Ingest pipeline|Client dashboard|Weekly update|Onboarding emails|Billing webhooks|API migration|Support triage|Launch post|Benchmark suite".split("|"),v=[["Kafka","SQS","Postgres queue"],["Getting started guide","Sample data","Blank canvas"],["Send now","Save draft","Schedule tomorrow"],["Personal","Concise","Technical"],["Extend support","Retire early","Ask the team"]],o=["Events arrive in bursts of up to 20k a minute. We need to preserve order and replay a day of events.","New accounts have no records yet.","All six sections are ready for review.","The launch audience is mostly developers.","Two clients are still using the previous API."];return e.jsxs("div",{className:"workspace-inbox",children:[e.jsx("style",{children:`.workspace-inbox{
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
}[data-theme=light] .workspace-inbox{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:s=>{s.key==="Escape"&&r(p=>({...p,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(t.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>i("compact",!(t.compact??!1)),children:[e.jsx(S,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Fieldwork ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:t.navSearch||"",onChange:s=>i("navSearch",s.target.value)}),"Thread|Inbox|Tasks|Memory|Agents|Skills|#Workspace|Schedules|Activity|Usage|Permissions|Settings".split("|").map((s,p)=>{const a=[z,A,M,R,I,T,P][p%7];return s.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:s.slice(1)},s):s.toLowerCase().includes((t.navSearch||"").toLowerCase())?e.jsxs("button",{title:s,className:(t.nav||"Inbox")===s?"active":"ghost",onClick:()=>i("nav",s==="Inbox"?null:s),children:[e.jsx(a,{size:14}),e.jsx("span",{children:s})]},s):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>i("nav","Alex Morgan"),children:[e.jsx(W,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsx("section",{className:"body ",children:e.jsxs("div",{className:"row",style:{alignItems:"stretch",height:"100%"},children:[e.jsxs("div",{className:"hide-small",style:{width:"36%",borderRight:"1px solid var(--line)",paddingRight:10},children:[e.jsxs("div",{className:"bar",children:["Inbox ",u("Open|Done")]}),n.map((s,p)=>+!!t[s]===d&&e.jsxs("button",{className:"item "+(h===p?"active":""),onClick:()=>i("selected",p),children:[b(s,p),e.jsxs("span",{children:[s,e.jsx("small",{children:f[p]})]})]},s))]}),e.jsxs("div",{className:"fill center stack",style:{padding:"4%",alignSelf:"center"},children:[e.jsxs("small",{children:[f[h]," · ready for review"]}),e.jsx("h1",{children:x}),e.jsx("p",{className:"sub",children:o[h]}),e.jsx("div",{className:"list",children:v[h].map((s,p)=>e.jsxs("button",{className:"item "+((t.choice||0)===p?"active":""),onClick:()=>i("choice",p),children:[p+1," ",s," ",p===0&&m("Recommended")]},s))}),e.jsxs("div",{className:"row",children:[e.jsx("input",{className:"fill",placeholder:"Or tell it something else…",value:t.other||"",onChange:s=>i("other",s.target.value)}),e.jsx("button",{onClick:()=>i("selected",(h+1)%n.length),children:"Later"}),e.jsx("button",{className:"primary",onClick:()=>r(s=>({...s,[x]:s.other||v[h][s.choice||0],other:"",choice:0,selected:(h+1)%n.length})),children:"Send"})]}),t[x]&&e.jsxs("p",{children:["Sent · ",t[x]]})]})]})}),e.jsxs("aside",{className:"details stack",children:[e.jsx("b",{children:f[h]}),e.jsx("p",{children:o[h]}),e.jsxs("p",{children:["State · ",t[x]||"Waiting on you"]}),e.jsx("h3",{children:"Steps"}),["Draft the exact schema","Load test at 20k a minute","Pick a queue","Deploy to staging"].map((s,p)=>e.jsxs("div",{className:"row",children:[p<2||t[x]==="Approved"?e.jsx(_,{size:13,color:"var(--blue)"}):e.jsx(B,{size:12})," ",s]},s)),e.jsx("h3",{children:"Artifacts"}),e.jsxs("div",{className:"row wrap",children:[m("ingest-design.md")," ",m("load-test-results.csv",2)," ",m("events.json",3)]})]}),t.nav&&e.jsx("div",{className:"pop",onClick:()=>i("nav",null),children:e.jsxs("div",{className:"box stack",onClick:s=>s.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:t.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>i("nav",null),children:e.jsx(j,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Fieldwork ·"," ",t.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>r({}),children:"Return to Inbox"})]})}),t.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>g(null),children:[t.notice,e.jsx(j,{size:12})]})]})]})}N("i",Object.freeze(Object.defineProperty({__proto__:null,default:H},Symbol.toStringTag,{value:"Module"})));function E({children:t,...r}){return e.jsx("div",{className:"r",...r,children:t})}function J({children:t,n:r=2}){return e.jsx("div",{className:"g",style:{"--cols":r},children:t})}function $({names:t,value:r,set:i}){return e.jsx("div",{className:"tabs",children:t.split("|").map((g,c)=>e.jsx("button",{"aria-pressed":c===r,onClick:()=>i(c),children:g},g))})}function Q({children:t,color:r="#64baff"}){return e.jsx("span",{style:{fontSize:"0.86em",borderRadius:5,padding:"3px 6px",background:r+"20",color:r},children:t})}function U({values:t=[40,28,39,61,48,66,45,32,48,70],color:r="#31a9ff",h:i=55,bars:g=!1,fill:c=!0}){const b=y.useId().replaceAll(":",""),m=t.map((u,h)=>[h*300/(t.length-1),100-u].join(",")).join(" ");return e.jsxs("svg",{style:{display:"block",overflow:"visible"},width:"100%",height:i,viewBox:"0 0 300 100",preserveAspectRatio:"none",children:[e.jsx("defs",{children:e.jsxs("linearGradient",{id:b,x2:"0",y2:"1",children:[e.jsx("stop",{stopColor:r,stopOpacity:".22"}),e.jsx("stop",{offset:"1",stopColor:r,stopOpacity:"0"})]})}),g?t.map((u,h)=>e.jsx("rect",{x:h*300/t.length,y:100-u,width:175/t.length,height:u,rx:"2",fill:r},h)):e.jsxs(e.Fragment,{children:[c&&e.jsx("polygon",{points:"0,100 "+m+" 300,100",fill:"url(#"+b+")"}),e.jsx("polyline",{points:m,strokeWidth:"1.6",vectorEffect:"non-scaling-stroke",stroke:r,fill:"none"})]})]})}function Z({series:t,colors:r=["#46b5ff","#e453ac","#9750ea","#16b997","#888"],bars:i=!1,fill:g=!0,labels:c=["Mar 3","Mar 6","Mar 9"],height:b=180,unit:m="$"}){const[u,h]=y.useState(null);return e.jsxs("div",{children:[e.jsxs("div",{tabIndex:0,role:"group","aria-label":"Chart. Arrow keys inspect values.",onKeyDown:d=>{d.key.startsWith("Arrow")&&h(Math.max(0,Math.min(t[0].length-1,(u??0)+(d.key==="ArrowRight"?1:-1))))},onBlur:()=>h(null),onPointerMove:d=>{let n=d.currentTarget.getBoundingClientRect();h(Math.max(0,Math.min(t[0].length-1,Math.floor((d.clientX-n.left)*t[0].length/n.width))))},onPointerLeave:()=>h(null),style:{position:"relative",height:b,background:"repeating-linear-gradient(to top,#8883 0px 1px,transparent 1px 25%)"},children:[t.map((d,n)=>e.jsx("div",{style:{position:"absolute",inset:0},children:e.jsx(U,{h:b,color:r[n%r.length],values:d,bars:i,fill:g&&n===0})},n)),u!==null&&e.jsx("div",{style:{position:"absolute",left:(u+.3)/t[0].length*100+"%",top:0,bottom:0,borderLeft:"1px dashed #999",pointerEvents:"none"},children:e.jsx("div",{className:"box",style:{transform:u>t[0].length/2?"translateX(-100%)":"",minWidth:70},children:t.map((d,n)=>e.jsxs("div",{style:{color:r[n%r.length]},children:[m,d[u]]},n))})})]}),e.jsx(E,{style:{justifyContent:"space-between"},children:c.map(d=>e.jsx("small",{children:d},d))})]})}function ee({onAction:t}){const[r,i]=y.useState(0),[g,c]=y.useState(0),[b,m]=y.useState(1),u=[["$2.7k","257.7M","1.18s","0.35%"],["$10.8k","1.1B","1.04s","0.22%"],["$34.5k","3.5B","0.98s","0.18%"]][r],h=(n=0,x=r?24:8)=>Array.from({length:x},(f,v)=>Math.round(45+Math.sin((v+n)*1.34)*12+Math.cos(v*.4+n*5)*17+14*Math.sin(v*4.7+n)+v/4)),d=["Spend","Tokens","Avg. latency","Error rate"];return e.jsxs("div",{className:"ex-trend-chart",style:{width:"100%",maxWidth:680},children:[e.jsx("style",{children:`.ex-trend-chart{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-trend-chart *{box-sizing:border-box;min-width:0}
.ex-trend-chart :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-trend-chart :is(button,select,summary){cursor:pointer}
.ex-trend-chart button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-trend-chart button:hover,.ex-trend-chart button[aria-pressed=true]{background:#8883}
.ex-trend-chart button:disabled{opacity:.4;cursor:default}
.ex-trend-chart .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-trend-chart .primary:hover{opacity:.84}
.ex-trend-chart .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-trend-chart .r+.r{margin-top:9px}
.ex-trend-chart .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-trend-chart .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-trend-chart .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-trend-chart .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-trend-chart .tabs button[aria-pressed=true],.ex-trend-chart .tabs button:hover{color:inherit;background:#8883}
.ex-trend-chart small,.ex-trend-chart .quiet{color:var(--dim);font-weight:430}
.ex-trend-chart small{font-size:11.5px}
.ex-trend-chart .push{margin-left:auto}
.ex-trend-chart .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-trend-chart hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-trend-chart progress{accent-color:var(--blue)}
.ex-trend-chart :is(h2,h3,p){margin:0}
.ex-trend-chart button svg{flex:none}
.ex-trend-chart option{background:var(--plate)}
@container(max-width:620px){.ex-trend-chart .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-trend-chart .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-trend-chart *{animation:none!important;transition:none!important}}
`}),e.jsxs("div",{className:"box",children:[e.jsxs(E,{children:[e.jsxs("b",{children:["AI ",d[g].toLowerCase()]}),e.jsx("div",{className:"push",children:e.jsx($,{names:"Line|Area|Bar",value:b,set:m})}),e.jsx($,{names:"7D|30D",value:r,set:i})]}),e.jsxs(E,{children:[e.jsx("span",{className:"big",children:u[g]}),e.jsx(Q,{color:"#43bb82",children:"↑ 16.5%"})]}),e.jsx("br",{}),e.jsx(Z,{series:b===2?[h(g)]:[h(g),h(g+1)],colors:["#299dff","#838386"],fill:b===1,bars:b===2,unit:g?"":"$"}),e.jsx("hr",{}),e.jsx(J,{n:3,children:d.map((n,x)=>x!==g&&e.jsxs("button",{style:{display:"block",textAlign:"left"},onClick:()=>c(x),children:[e.jsx("small",{children:n}),e.jsx("h3",{children:u[x]}),e.jsx(U,{values:h(x),h:48})]},n))})]})]})}N("t",Object.freeze(Object.defineProperty({__proto__:null,default:ee},Symbol.toStringTag,{value:"Module"})));function K({children:t,...r}){return e.jsx("div",{className:"r",...r,children:t})}function te({children:t,n:r=2}){return e.jsx("div",{className:"g",style:{"--cols":r},children:t})}function ae({names:t,value:r,set:i}){return e.jsx("div",{className:"tabs",children:t.split("|").map((g,c)=>e.jsx("button",{"aria-pressed":c===r,onClick:()=>i(c),children:g},g))})}function ie({v:t,color:r="#46aaff"}){return e.jsx("div",{style:{height:5,borderRadius:10,background:"#8883",overflow:"hidden"},children:e.jsx("div",{style:{background:r,width:t+"%",height:"100%",transition:"width .3s"}})})}function se({values:t=[40,28,39,61,48,66,45,32,48,70],color:r="#31a9ff",h:i=55,bars:g=!1,fill:c=!0}){const b=y.useId().replaceAll(":",""),m=t.map((u,h)=>[h*300/(t.length-1),100-u].join(",")).join(" ");return e.jsxs("svg",{style:{display:"block",overflow:"visible"},width:"100%",height:i,viewBox:"0 0 300 100",preserveAspectRatio:"none",children:[e.jsx("defs",{children:e.jsxs("linearGradient",{id:b,x2:"0",y2:"1",children:[e.jsx("stop",{stopColor:r,stopOpacity:".22"}),e.jsx("stop",{offset:"1",stopColor:r,stopOpacity:"0"})]})}),g?t.map((u,h)=>e.jsx("rect",{x:h*300/t.length,y:100-u,width:175/t.length,height:u,rx:"2",fill:r},h)):e.jsxs(e.Fragment,{children:[c&&e.jsx("polygon",{points:"0,100 "+m+" 300,100",fill:"url(#"+b+")"}),e.jsx("polyline",{points:m,strokeWidth:"1.6",vectorEffect:"non-scaling-stroke",stroke:r,fill:"none"})]})]})}function ne({onAction:t}){const[r,i]=y.useState(0),[g,c]=y.useState(null),b=["Chat","Search","API"],m=[1280,540,320].map(d=>Math.round(d*[1,.8,.36][r])),u=m.reduce((d,n)=>d+n),h=["#4cbcff","#2666bb","#224279","#3a4764","#79808a"];return e.jsxs("div",{className:"ex-usage-meter",style:{width:"100%",maxWidth:368},children:[e.jsx("style",{children:`.ex-usage-meter{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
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
`}),e.jsxs("div",{className:"box",children:[e.jsxs(K,{children:[e.jsx("b",{children:"Acme AI"}),e.jsx("div",{className:"push",children:e.jsx(ae,{names:"This mo|Last mo|7 days",value:r,set:i})})]}),e.jsx("br",{}),e.jsxs(K,{children:[e.jsx("strong",{className:"big",children:u.toLocaleString()}),e.jsx("small",{children:"of 10,000 credits"})]}),e.jsx("div",{style:{display:"flex",margin:"14px 0",borderRadius:5,overflow:"hidden",background:"#8882"},children:m.map((d,n)=>e.jsx("span",{style:{background:h[n],height:g===n?9:6,width:d/1e4*100+"%"}},n))}),b.map((d,n)=>e.jsxs("button",{className:"r",style:{width:"100%",background:g===n?"#8882":"transparent",border:0},onClick:()=>c(n),onPointerEnter:()=>c(n),children:[e.jsx("span",{style:{color:h[n]},children:"■"}),d,e.jsx("b",{className:"push",children:m[n].toLocaleString()}),e.jsxs("small",{children:[Math.round(m[n]*100/u),"%"]})]},d)),e.jsx("hr",{}),e.jsx(se,{bars:!0,values:[40,55,60,32,57,38,18].map(d=>d/(r+1))}),e.jsx("hr",{}),e.jsx(te,{n:3,children:[25,68,43].map((d,n)=>e.jsxs("div",{children:[e.jsxs("small",{children:[["Seats","Storage","Projects"][n]," ",d,"%"]}),e.jsx(ie,{v:d})]},n))}),e.jsx("hr",{}),e.jsxs("small",{children:[1e4-u," credits left"]})]})]})}N("u",Object.freeze(Object.defineProperty({__proto__:null,default:ne},Symbol.toStringTag,{value:"Module"})));function q({children:t,...r}){return e.jsx("div",{className:"r",...r,children:t})}function re({v:t,color:r="#46aaff"}){return e.jsx("div",{style:{height:5,borderRadius:10,background:"#8883",overflow:"hidden"},children:e.jsx("div",{style:{background:r,width:t+"%",height:"100%",transition:"width .3s"}})})}function le({children:t,color:r="#64baff"}){return e.jsx("span",{style:{fontSize:"0.86em",borderRadius:5,padding:"3px 6px",background:r+"20",color:r},children:t})}function oe({onAction:t}){const r=["#519bff","#9765ef","#ed5095","#ed9b32","#18c6b0","#929195"],[i,g]=y.useState(-1),c=d=>{g(d===i?-1:d),t?.(d)},[b,m]=y.useState(!0),[u,h]=y.useState(1);return e.jsxs("div",{className:"ex-voice-session",style:{width:"100%",maxWidth:510},children:[e.jsx("style",{children:`.ex-voice-session{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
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
.ex-voice-session .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-voice-session .line+.line{border-top:1px solid var(--line)}.ex-voice-session button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-voice-session .strip{overflow:auto}.ex-voice-session .dot{width:7px;height:7px;border-radius:2px;flex:none}.ex-voice-session p{margin:13px 0}@keyframes voice-session-wave{to{transform:scaleY(.35)}}`}),e.jsxs("div",{className:"box",children:[e.jsxs(q,{children:[e.jsx(D,{size:14,color:"#389bf8"}),e.jsx("b",{children:"Atlas"}),e.jsx("small",{children:"Billing support"}),e.jsx("button",{className:"push","aria-label":"Session settings",onClick:()=>c(0),children:e.jsx(F,{size:15})})]}),e.jsx("hr",{}),i===0&&e.jsxs("label",{children:["Speed"," ",e.jsxs("select",{value:u,onChange:d=>h(Number(d.target.value)),children:[e.jsx("option",{children:"1"}),e.jsx("option",{children:"2"})]})]}),e.jsxs(q,{children:["Turn 6 ",e.jsx(le,{children:b?"Thinking":"Paused"})]}),e.jsx("p",{children:"Atlas　The renewal ran before the switch was applied. I’ll fix that."}),e.jsx("p",{children:"Maya　Thanks. I think April was charged twice too."}),["Maya","Atlas"].map((d,n)=>e.jsxs(q,{children:[e.jsx("small",{children:d}),e.jsx("div",{style:{display:"flex",alignItems:"center",flex:1,height:52,gap:2},children:Array.from({length:70},(x,f)=>e.jsx("div",{style:{flex:1,height:(n?f>40:f<32)?4+Math.abs(Math.sin(f*4)*Math.sin(f/6))*28:2,background:n?r[0]:"#888",animation:"KEY-wave "+.8/u+"s ease-in-out -"+f*.09+"s infinite alternate",animationPlayState:b?"running":"paused"}},f))})]},d)),e.jsx("hr",{}),e.jsxs(q,{children:[e.jsx("b",{className:"big",children:"3,055"})," ms ",e.jsx("small",{children:"voice to voice"}),e.jsx("button",{className:"push",onClick:()=>m(!b),children:b?"Pause":"Resume"})]}),e.jsx(re,{v:72})]})]})}N("v",Object.freeze(Object.defineProperty({__proto__:null,default:oe},Symbol.toStringTag,{value:"Module"})))})}}));
