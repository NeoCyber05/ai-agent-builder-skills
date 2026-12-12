System.register(["./runtime.js"],(function(I,K){"use strict";var y,e,j,N,C,z,S,R,A,M,T,v,D,P,W,O,_;return{setters:[b=>{y=b.r,e=b.j,j=b.P,N=b.L,C=b.I,z=b.a,S=b.F,R=b.U,A=b.S,M=b.C,T=b.b,v=b.X,D=b.J,P=b.e,W=b.d,O=b.R,_=b.f}],execute:(function(){function b(){const[a,g]=y.useState({}),i=(n,t)=>g(s=>({...s,[n]:t})),w=n=>i("notice",n),p=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function k(n,t=0){const s=p[t%p.length];return e.jsx("span",{"aria-hidden":!0,className:"mark",style:{color:s,background:s+"21"},children:n.slice(0,1).toUpperCase()})}function u(n,t=0){return e.jsx("span",{className:"tag",style:{color:p[t%p.length]},children:n})}function f(n,t=0){return e.jsx("div",{className:"rail",children:e.jsx("span",{style:{width:n+"%",background:p[t%p.length]}})})}const c=a.selected||0;a.tab;const d=[..."Orchestrator|Researcher|Data analyst|Writer|Fact checker|Reviewer|Web search|Filing reader|Outline|Claim check|Page reader|Number check|Claim notes|Competitor scan".split("|"),...a.added||[]],o=d[c];return e.jsxs("div",{className:"workspace-agent-orchestration",children:[e.jsx("style",{children:`.workspace-agent-orchestration{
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
& .details{order:-1;width:26%}& .side{order:-2}}[data-theme=light] .workspace-agent-orchestration{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:n=>{n.key==="Escape"&&g(t=>({...t,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(a.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>i("compact",!(a.compact??!1)),children:[e.jsx(j,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Northwind ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:a.navSearch||"",onChange:n=>i("navSearch",n.target.value)}),"Overview|Agents|Executions|Workflows|Runs|Workload|Guardrails|Releases".split("|").map((n,t)=>{const s=[N,C,z,S,R,A,M][t%7];return n.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:n.slice(1)},n):n.toLowerCase().includes((a.navSearch||"").toLowerCase())?e.jsxs("button",{title:n,className:(a.nav||"Orchestration")===n?"active":"ghost",onClick:()=>i("nav",n==="Orchestration"?null:n),children:[e.jsx(s,{size:14}),e.jsx("span",{children:n})]},n):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>i("nav","Alex Morgan"),children:[e.jsx(T,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsxs("section",{className:"body dots stack",children:[e.jsxs("div",{className:"between",children:[e.jsx("b",{children:"Market research"}),e.jsxs("div",{className:"row",children:[e.jsx("button",{"aria-label":"Zoom out",onClick:()=>i("zoom",Math.max(65,(a.zoom||100)-10)),children:"−"}),e.jsx("button",{"aria-label":"Zoom in",onClick:()=>i("zoom",Math.min(120,(a.zoom||100)+10)),children:"+"}),e.jsx("button",{className:"primary",onClick:()=>{i("running",!0),i("done",!1),setTimeout(()=>{i("running",!1),i("done",!0)},1800)},disabled:a.running,children:a.running?"Running…":"Run"})]})]}),e.jsxs("div",{style:{margin:"auto",width:"95%",padding:"30px 0",transform:"scale("+(a.zoom||100)/100+")"},children:[e.jsxs("button",{className:"box stack",style:{margin:"0 auto"},onClick:()=>i("selected",0),children:[e.jsx("b",{children:d[0]}),u(a.running?"Running":a.done?"Completed":"Ready",a.done?2:0)]}),e.jsx("div",{style:{width:"50%",height:27,borderRight:"1px solid var(--line)"}}),e.jsx("div",{className:"grid",style:{"--unit":"128px",borderTop:"1px solid var(--line)",paddingTop:13},children:d.slice(1).map((n,t)=>e.jsxs("button",{className:"box stack",style:{alignItems:"start",border:"1px solid "+(c===t+1?"var(--blue)":"var(--line)")},onClick:()=>i("selected",t+1),children:[e.jsxs("div",{className:"row",children:[k(n,t),e.jsx("b",{children:n})]}),e.jsx("small",{children:a[n]||["Read source data","Check the input","Prepare a summary","Review results"][t%4]}),u(a.done?"Done":a.running?"Running":t===0?"Needs you":"Queued",a.done?2:t===0?3:0)]},t))})]}),e.jsxs("div",{className:"box stack",children:[e.jsxs("div",{className:"between",children:[e.jsx("b",{children:o}),u(a.done?"Completed":"Trace",2)]}),e.jsxs("div",{className:"row",children:[e.jsx("input",{className:"fill",placeholder:"Step instructions",value:a[o]||"",onChange:n=>i(o,n.target.value)}),e.jsx("button",{onClick:()=>i("fixed"+o,!0),children:a["fixed"+o]?"Approved":"Approve"})]}),d.slice(0,5).map((n,t)=>e.jsxs("button",{className:"item",style:{padding:3},onClick:()=>i("selected",t),children:[e.jsx("span",{className:"fill",children:n}),e.jsx("div",{className:"fill",children:f(92-t*15,t)}),e.jsxs("small",{children:[t+1,"s"]})]},n))]})]}),a.nav&&e.jsx("div",{className:"pop",onClick:()=>i("nav",null),children:e.jsxs("div",{className:"box stack",onClick:n=>n.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:a.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>i("nav",null),children:e.jsx(v,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Northwind ·"," ",a.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>g({}),children:"Return to Orchestration"})]})}),a.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>w(null),children:[a.notice,e.jsx(v,{size:12})]})]})]})}I("a",Object.freeze(Object.defineProperty({__proto__:null,default:b},Symbol.toStringTag,{value:"Module"})));function E(){const[a,g]=y.useState({}),i=(r,h)=>g(l=>({...l,[r]:h})),w=r=>i("notice",r),p=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function k(r,h=0){const l=p[h%p.length];return e.jsx("span",{"aria-hidden":!0,className:"mark",style:{color:l,background:l+"21"},children:r.slice(0,1).toUpperCase()})}function u(r,h=0){return e.jsx("span",{className:"tag",style:{color:p[h%p.length]},children:r})}function f(r,h=0){return e.jsx("div",{className:"rail",children:e.jsx("span",{style:{width:r+"%",background:p[h%p.length]}})})}function c(r,h="tab"){return e.jsx("div",{className:"row wrap",style:{gap:2},children:r.split("|").map((l,x)=>e.jsx("button",{"aria-pressed":(a[h]||0)===x,className:(a[h]||0)===x?"active":"ghost",onClick:()=>i(h,x),children:l},l))})}function d(r,h){return e.jsx("select",{"aria-label":r,value:a[r]??h.split("|")[0],onChange:l=>i(r,l.target.value),children:h.split("|").map(l=>e.jsx("option",{children:l},l))})}const o=a.selected||0,n=a.tab||0,t=[..."Gmail|Slack|GitHub|Google Drive|Stripe|Google Calendar|Web".split("|"),...a.added||[]],s=t[o];return e.jsxs("div",{className:"workspace-agent-permissions",children:[e.jsx("style",{children:`.workspace-agent-permissions{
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
}[data-theme=light] .workspace-agent-permissions{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:r=>{r.key==="Escape"&&g(h=>({...h,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(a.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>i("compact",!(a.compact??!1)),children:[e.jsx(j,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Fieldwork ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:a.navSearch||"",onChange:r=>i("navSearch",r.target.value)}),"Thread|Inbox|Tasks|Memory|Agents|Skills|#Workspace|Schedules|Activity|Usage|Permissions|Settings".split("|").map((r,h)=>{const l=[N,C,z,S,R,A,M][h%7];return r.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:r.slice(1)},r):r.toLowerCase().includes((a.navSearch||"").toLowerCase())?e.jsxs("button",{title:r,className:(a.nav||"Permissions")===r?"active":"ghost",onClick:()=>i("nav",r==="Permissions"?null:r),children:[e.jsx(l,{size:14}),e.jsx("span",{children:r})]},r):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>i("nav","Alex Morgan"),children:[e.jsx(T,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsx("section",{className:"body ",children:e.jsxs("div",{className:"center stack",children:[e.jsx("h2",{children:"Permissions"}),e.jsx("p",{className:"sub",children:"What your agent can do without asking you first"}),e.jsx("h3",{children:"How much it does on its own"}),e.jsxs("div",{className:"box stack",children:[c("Careful|Balanced|Hands-off"),e.jsxs("p",{children:["Does ",[5,14,19][n]," things on its own · asks before"," ",[19,10,5][n]]}),f([21,58,79][n])]}),e.jsx("h3",{children:"Apps"}),e.jsx("div",{className:"list",children:t.map((r,h)=>e.jsxs("button",{className:"item "+(h===o?"active":""),onClick:()=>i("selected",h),children:[k(r,h),e.jsx("span",{className:"fill",children:r}),e.jsxs("small",{children:[n+1," on its own · ",3-n," ask before"]}),e.jsx(D,{size:12})]},r))}),e.jsx("h3",{children:"Red lines"}),["Delete email","Post in a public channel","Transfer funds"].map(r=>e.jsxs("div",{className:"between",children:[r,u("Always ask",3)]},r))]})}),e.jsxs("aside",{className:"details stack",children:[e.jsxs("div",{className:"row",children:[k(s,o),e.jsx("b",{children:s})]}),["Read","Create","Update","Delete"].map((r,h)=>e.jsxs("div",{className:"between",children:[r," ",d(s+r,h<=n?"Allow|Ask|Never":"Ask|Never|Allow")]},r)),e.jsx("h3",{children:"Lately"}),e.jsx("p",{children:"Read account details"}),e.jsx("p",{children:"Updated workspace data"})]}),a.nav&&e.jsx("div",{className:"pop",onClick:()=>i("nav",null),children:e.jsxs("div",{className:"box stack",onClick:r=>r.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:a.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>i("nav",null),children:e.jsx(v,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Fieldwork ·"," ",a.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>g({}),children:"Return to Permissions"})]})}),a.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>w(null),children:[a.notice,e.jsx(v,{size:12})]})]})]})}I("b",Object.freeze(Object.defineProperty({__proto__:null,default:E},Symbol.toStringTag,{value:"Module"})));function F(){const[a,g]=y.useState({}),i=(t,s)=>g(r=>({...r,[t]:s})),w=t=>i("notice",t),p=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function k(t,s=0){const r=p[s%p.length];return e.jsx("span",{"aria-hidden":!0,className:"mark",style:{color:r,background:r+"21"},children:t.slice(0,1).toUpperCase()})}function u(t,s=0){return e.jsx("span",{className:"tag",style:{color:p[s%p.length]},children:t})}function f(t,s=0){return e.jsx("div",{className:"rail",children:e.jsx("span",{style:{width:t+"%",background:p[s%p.length]}})})}const c=a.selected||0;a.tab;const d=[..."v15|v14|v13|v12|v11|v10".split("|"),...a.added||[]],o=d[c],n=["Shorter answers and a new lookup","Warmer tone","Lower temperature","French and Spanish","Order status","Initial launch"];return e.jsxs("div",{className:"workspace-agent-releases",children:[e.jsx("style",{children:`.workspace-agent-releases{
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
}[data-theme=light] .workspace-agent-releases{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:t=>{t.key==="Escape"&&g(s=>({...s,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(a.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>i("compact",!(a.compact??!1)),children:[e.jsx(j,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Northwind ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:a.navSearch||"",onChange:t=>i("navSearch",t.target.value)}),"Overview|Agents|Executions|Workflows|Runs|Workload|Guardrails|Releases".split("|").map((t,s)=>{const r=[N,C,z,S,R,A,M][s%7];return t.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:t.slice(1)},t):t.toLowerCase().includes((a.navSearch||"").toLowerCase())?e.jsxs("button",{title:t,className:(a.nav||"Releases")===t?"active":"ghost",onClick:()=>i("nav",t==="Releases"?null:t),children:[e.jsx(r,{size:14}),e.jsx("span",{children:t})]},t):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>i("nav","Alex Morgan"),children:[e.jsx(T,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsxs("section",{className:"body ",children:[e.jsxs("div",{className:"bar",children:["Releases"," ",e.jsxs("button",{className:"primary",onClick:()=>i("dialog",!0),children:[e.jsx(P,{size:13}),"New release"]}),a.dialog&&e.jsx("div",{className:"pop",children:e.jsxs("form",{className:"box stack",onSubmit:t=>{t.preventDefault(),a.name?.trim()&&g(s=>({...s,added:[...s.added||[],s.name.trim()],selected:d.length,dialog:!1,name:"",query:"",tab:0}))},children:[e.jsx("h2",{children:"New release"}),e.jsx("input",{autoFocus:!0,"aria-label":"Name",placeholder:"Name",required:!0,value:a.name||"",onChange:t=>i("name",t.target.value)}),e.jsxs("div",{className:"between",children:[e.jsx("button",{type:"button",onClick:()=>i("dialog",!1),children:"Cancel"}),e.jsx("button",{className:"primary",children:"Create"})]})]})})]}),e.jsxs("div",{className:"box stack",children:[e.jsxs("div",{className:"between",children:[e.jsxs("b",{children:[o," is rolling out"]}),e.jsx("button",{onClick:()=>i(o,0),children:"Roll back"}),e.jsx("button",{className:"primary",onClick:()=>i(o,Math.min(100,(a[o]??5)+25)),children:"Promote"})]}),f(a[o]??5),e.jsxs("small",{children:[a[o]??5,"% of traffic"]})]}),e.jsx("h3",{children:"Metrics"}),["Runs","Success rate","Thumbs down","Latency","Cost per run","Guardrail catches"].map((t,s)=>e.jsxs("div",{className:"between item",children:[e.jsx("span",{className:"fill",children:t}),["1,927","94.1%","3.1%","6.3s","$0.42","1.8%"][s],u(["1,100","97.3%","2.4%","6.2s","$0.50","1.4%"][s],2)]},t)),e.jsx("h3",{children:"All releases"}),d.map((t,s)=>e.jsxs("button",{className:"item",onClick:()=>i("selected",s),children:[t,e.jsx("span",{className:"fill",children:n[s]}),u(s?"Retired":"Rolling out",s?1:0)]},t))]}),e.jsxs("aside",{className:"details stack",children:[e.jsxs("div",{className:"row",children:[k(o,c),e.jsx("b",{children:o})]}),e.jsx("h2",{children:n[c]}),e.jsx("h3",{children:"Rollout"}),[5,25,50,100].map(t=>e.jsxs("button",{onClick:()=>i(o,t),children:[t,"%"]},t)),e.jsx("h3",{children:"Prompt"}),e.jsx("p",{style:{color:"var(--red)"},children:"− Answer in complete sentences."}),e.jsx("p",{style:{color:"var(--green)"},children:"+ Answer in at most four sentences."})]}),a.nav&&e.jsx("div",{className:"pop",onClick:()=>i("nav",null),children:e.jsxs("div",{className:"box stack",onClick:t=>t.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:a.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>i("nav",null),children:e.jsx(v,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Northwind ·"," ",a.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>g({}),children:"Return to Releases"})]})}),a.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>w(null),children:[a.notice,e.jsx(v,{size:12})]})]})]})}I("c",Object.freeze(Object.defineProperty({__proto__:null,default:F},Symbol.toStringTag,{value:"Module"})));function U(){const[a,g]=y.useState({}),i=(o,n)=>g(t=>({...t,[o]:n})),w=o=>i("notice",o),p=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function k(o,n=0){const t=p[n%p.length];return e.jsx("span",{"aria-hidden":!0,className:"mark",style:{color:t,background:t+"21"},children:o.slice(0,1).toUpperCase()})}function u(o){return e.jsx("div",{className:"grid",style:{"--unit":"110px"},children:o.split("|").map((n,t)=>{let[s,r,h]=n.split(":");return e.jsxs("div",{className:"box",children:[e.jsx("small",{children:s}),e.jsxs("div",{className:"row wrap",children:[e.jsx("h2",{children:r}),e.jsx("small",{style:{color:h?.startsWith("-")?"var(--red)":"var(--green)"},children:h})]})]},s)})})}const f=a.selected||0;a.tab;const c=[..."Plan the migration|Read the schema|Read 16 migrations|Write migration 0042|Open pull request|Reviewer checks the diff|Run the test suite|Write the review|Dry run on staging|Retry on staging|Add the missing index|Update pull request|Run the tests again|Guard checks the data rules|Scan for personal data|Check row access".split("|"),...a.added||[]],d=c[f];return e.jsxs("div",{className:"workspace-agent-run-detail",children:[e.jsx("style",{children:`.workspace-agent-run-detail{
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
}[data-theme=light] .workspace-agent-run-detail{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:o=>{o.key==="Escape"&&g(n=>({...n,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(a.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>i("compact",!(a.compact??!1)),children:[e.jsx(j,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Fieldwork ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:a.navSearch||"",onChange:o=>i("navSearch",o.target.value)}),"Thread|Inbox|Tasks|Memory|Agents|Skills|#Workspace|Schedules|Activity|Usage|Permissions|Settings".split("|").map((o,n)=>{const t=[N,C,z,S,R,A,M][n%7];return o.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:o.slice(1)},o):o.toLowerCase().includes((a.navSearch||"").toLowerCase())?e.jsxs("button",{title:o,className:(a.nav||"Run Detail")===o?"active":"ghost",onClick:()=>i("nav",o==="Run Detail"?null:o),children:[e.jsx(t,{size:14}),e.jsx("span",{children:o})]},o):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>i("nav","Alex Morgan"),children:[e.jsx(T,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsxs("section",{className:"body ",children:[e.jsxs("div",{className:"bar",children:[e.jsx("b",{children:"Migrate users table"}),e.jsxs("button",{onClick:()=>i("paused",!a.paused),children:[a.paused?"Resume":"Pause"," run"]})]}),e.jsxs("div",{className:"",children:[u("Time:44s|Cost:€0.76|Tokens:46.8k|Steps:16:-2 failed"),e.jsx("div",{className:"between",style:{paddingLeft:"39%"},children:Array.from({length:6},(o,n)=>e.jsxs("small",{children:[n*10,"s"]},n))}),c.map((o,n)=>e.jsx("div",{className:"row "+(f===n?"active":""),children:e.jsxs("button",{className:"item fill",style:{paddingBlock:8},onClick:()=>i("selected",n),children:[e.jsx("span",{style:{width:"38%",paddingLeft:n%3*5},children:o}),e.jsx("div",{className:"fill",style:{background:"repeating-linear-gradient(90deg,var(--line) 0 1px,transparent 1px 20%)"},children:e.jsx("div",{style:{marginLeft:n*75/c.length+"%",width:5+n*7%18+"%",height:13,borderRadius:3,background:p[n%6]+"55",borderLeft:"2px solid "+p[n%6]}})}),e.jsx("small",{children:a.paused?"Paused":n*2%9+1+"s"})]})},n))]})]}),e.jsxs("aside",{className:"details stack",children:[e.jsxs("div",{className:"row",children:[k(d,f),e.jsx("b",{children:d})]}),e.jsxs("p",{children:["Started · +",f+1,"s"]}),e.jsx("p",{children:"Took · 4.1s"}),e.jsx("p",{children:"Tokens · 14,032"}),e.jsx("h3",{children:"Input"}),e.jsxs("p",{className:"box soft",children:[d," for the users table."]}),e.jsx("h3",{children:"Output"}),e.jsx("code",{children:"CREATE TABLE users (id INTEGER, name TEXT)"}),e.jsx("button",{onClick:()=>i(d,"Completed"),children:a[d]||"Retry step"})]}),a.nav&&e.jsx("div",{className:"pop",onClick:()=>i("nav",null),children:e.jsxs("div",{className:"box stack",onClick:o=>o.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:a.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>i("nav",null),children:e.jsx(v,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Fieldwork ·"," ",a.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>g({}),children:"Return to Run Detail"})]})}),a.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>w(null),children:[a.notice,e.jsx(v,{size:12})]})]})]})}I("d",Object.freeze(Object.defineProperty({__proto__:null,default:U},Symbol.toStringTag,{value:"Module"})));function B(){const[a,g]=y.useState({}),i=(t,s)=>g(r=>({...r,[t]:s})),w=t=>i("notice",t),p=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function k(t,s=0){const r=p[s%p.length];return e.jsx("span",{"aria-hidden":!0,className:"mark",style:{color:r,background:r+"21"},children:t.slice(0,1).toUpperCase()})}function u(t,s=0){return e.jsx("span",{className:"tag",style:{color:p[s%p.length]},children:t})}function f(t,s=!1){let r=a[t]??s;return e.jsx("button",{type:"button",role:"switch","aria-checked":r,"aria-label":t,className:"toggle",onClick:()=>i(t,!r)})}function c(t=1,s=165){return e.jsxs("svg",{width:"100%",height:s,viewBox:"0 0 600 180",preserveAspectRatio:"none",role:"img","aria-label":"Weekly trend",children:[[30,75,120,165].map(r=>e.jsx("path",{d:"M0 "+r+"H600",stroke:"var(--line)",strokeWidth:".7"},r)),Array.from({length:t},(r,h)=>{let l=Array.from({length:13},(x,m)=>[m*50,Math.min(170,Math.max(8,(t===1?148:46+h*27)-m*(t===1?9:1.7)+Math.sin(m*.84+h*2)*12+Math.cos(m*2.1)*5+(a.tab||0)*Math.cos(m)*8))].join(",")).join(" ");return e.jsxs("g",{children:[e.jsx("polygon",{points:"0,180 "+l+" 600,180",fill:p[h],opacity:t===1?.08:.025}),e.jsx("polyline",{points:l,stroke:p[h],strokeWidth:"1.55",fill:"none"})]},h)})]})}const d=a.selected||0;a.tab;const o=[..."Competitor scan|Inbox triage|Northwind numbers|Standup notes|Weekly update|Invoice reminders|Nightly evals".split("|"),...a.added||[]],n=o[d];return e.jsxs("div",{className:"workspace-agent-schedules",children:[e.jsx("style",{children:`.workspace-agent-schedules{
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
}[data-theme=light] .workspace-agent-schedules{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:t=>{t.key==="Escape"&&g(s=>({...s,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(a.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>i("compact",!(a.compact??!1)),children:[e.jsx(j,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Fieldwork ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:a.navSearch||"",onChange:t=>i("navSearch",t.target.value)}),"Thread|Inbox|Tasks|Memory|Agents|Skills|#Workspace|Schedules|Activity|Usage|Permissions|Settings".split("|").map((t,s)=>{const r=[N,C,z,S,R,A,M][s%7];return t.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:t.slice(1)},t):t.toLowerCase().includes((a.navSearch||"").toLowerCase())?e.jsxs("button",{title:t,className:(a.nav||"Schedules")===t?"active":"ghost",onClick:()=>i("nav",t==="Schedules"?null:t),children:[e.jsx(r,{size:14}),e.jsx("span",{children:t})]},t):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>i("nav","Alex Morgan"),children:[e.jsx(T,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsxs("section",{className:"body ",children:[e.jsxs("div",{className:"bar",children:[e.jsx("b",{children:"Schedules"}),e.jsxs("button",{onClick:()=>i("paused",!a.paused),children:[a.paused?"Resume":"Pause"," run"]})]}),e.jsxs("div",{className:"",children:[e.jsx("h3",{children:"Around now"}),e.jsxs("div",{className:"box",children:[e.jsx("small",{children:"Agent activity · 1 action / 10 min"}),c(1,120),e.jsxs("div",{className:"between",children:[e.jsx("small",{children:"9:00"}),"12:00 → Next · Competitor scan",e.jsx("small",{children:"20:00"})]})]}),e.jsx("h3",{children:"Schedules"}),o.map((t,s)=>e.jsxs("div",{className:"row "+(d===s?"active":""),children:[e.jsxs("button",{className:"item fill",style:{paddingBlock:8},onClick:()=>i("selected",s),children:[e.jsxs("span",{style:{width:"38%",paddingLeft:s%3*5},children:[t,e.jsx("small",{children:["Every Saturday","Every 2 hours","Every weekday"][s%3]})]}),e.jsx("span",{className:"fill",children:a[t]===!1?"Paused":"Today "+(13+s)+":30"}),u(a["run"+t]?"Running":"Done",a["run"+t]?0:2)]}),f(t,!0)]},s))]})]}),e.jsxs("aside",{className:"details stack",children:[e.jsxs("div",{className:"row",children:[k(n,d),e.jsx("b",{children:n})]}),e.jsx("small",{children:"Every Saturday at 13:30"}),e.jsx("button",{className:"primary",onClick:()=>i("run"+n,!a["run"+n]),children:a["run"+n]?"Stop run":"Run now"}),e.jsx("h3",{children:"Next runs"}),e.jsx("p",{children:"Today · 13:30"}),e.jsx("p",{children:"Dec 19 · 13:30"}),e.jsx("h3",{children:"Last runs"}),e.jsx("p",{children:"2 updates found · Done"}),e.jsx("p",{children:"No changes · Done"})]}),a.nav&&e.jsx("div",{className:"pop",onClick:()=>i("nav",null),children:e.jsxs("div",{className:"box stack",onClick:t=>t.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:a.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>i("nav",null),children:e.jsx(v,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Fieldwork ·"," ",a.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>g({}),children:"Return to Schedules"})]})}),a.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>w(null),children:[a.notice,e.jsx(v,{size:12})]})]})]})}I("e",Object.freeze(Object.defineProperty({__proto__:null,default:B},Symbol.toStringTag,{value:"Module"})));function G(){const[a,g]=y.useState({}),i=(l,x)=>g(m=>({...m,[l]:x})),w=l=>i("notice",l),p=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function k(l,x=0){const m=p[x%p.length];return e.jsx("span",{"aria-hidden":!0,className:"mark",style:{color:m,background:m+"21"},children:l.slice(0,1).toUpperCase()})}function u(l,x=!1){let m=a[l]??x;return e.jsx("button",{type:"button",role:"switch","aria-checked":m,"aria-label":l,className:"toggle",onClick:()=>i(l,!m)})}function f(l,x="tab"){return e.jsx("div",{className:"row wrap",style:{gap:2},children:l.split("|").map((m,L)=>e.jsx("button",{"aria-pressed":(a[x]||0)===L,className:(a[x]||0)===L?"active":"ghost",onClick:()=>i(x,L),children:m},m))})}function c(l="Search…"){return e.jsx("input",{type:"search",style:{width:175},placeholder:l,"aria-label":l,value:a.query||"",onChange:x=>i("query",x.target.value)})}function d(l=22,x=0,m=80){return e.jsx("div",{className:"row",style:{height:m,alignItems:"end",gap:4},children:Array.from({length:l},(L,q)=>e.jsx("div",{className:"fill",style:{height:12+Math.abs(Math.sin(q*35+4)*50)+q*27/l+"%",background:p[x],opacity:q<l/2?.35:.85,borderRadius:2}},q))})}const o=a.selected||0,n=a.tab||0,t=l=>l.toLowerCase().includes((a.query||"").toLowerCase()),s=[..."Brand voice|Weekly report|Meeting notes|Deep research|Competitor watch|Code review|Release notes|Spreadsheet analysis|Chart maker".split("|"),...a.added||[]],r=s[o],h="Writes in Fieldwork’s tone, warm and direct.|Turns a week of work into a one-page update.|Writes clear notes from a call.|Reads widely, checks sources.|Compares changes across sites.|Reviews code and flags risks.|Writes release notes.|Cleans a sheet, finds trends.|Turns data into a chart.".split("|");return e.jsxs("div",{className:"workspace-agent-skills",children:[e.jsx("style",{children:`.workspace-agent-skills{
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
}[data-theme=light] .workspace-agent-skills{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:l=>{l.key==="Escape"&&g(x=>({...x,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(a.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>i("compact",!(a.compact??!1)),children:[e.jsx(j,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Fieldwork ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:a.navSearch||"",onChange:l=>i("navSearch",l.target.value)}),"Thread|Inbox|Tasks|Memory|Agents|Skills|#Workspace|Schedules|Activity|Usage|Permissions|Settings".split("|").map((l,x)=>{const m=[N,C,z,S,R,A,M][x%7];return l.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:l.slice(1)},l):l.toLowerCase().includes((a.navSearch||"").toLowerCase())?e.jsxs("button",{title:l,className:(a.nav||"Skills")===l?"active":"ghost",onClick:()=>i("nav",l==="Skills"?null:l),children:[e.jsx(m,{size:14}),e.jsx("span",{children:l})]},l):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>i("nav","Alex Morgan"),children:[e.jsx(T,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsxs("section",{className:"body ",children:[e.jsxs("div",{className:"bar",children:[e.jsx("b",{children:"Skills"}),c("Search skills…"),e.jsxs("button",{className:"primary",onClick:()=>i("dialog",!0),children:[e.jsx(P,{size:13}),"New skill"]}),a.dialog&&e.jsx("div",{className:"pop",children:e.jsxs("form",{className:"box stack",onSubmit:l=>{l.preventDefault(),a.name?.trim()&&g(x=>({...x,added:[...x.added||[],x.name.trim()],selected:s.length,dialog:!1,name:"",query:"",tab:0}))},children:[e.jsx("h2",{children:"New skill"}),e.jsx("input",{autoFocus:!0,"aria-label":"Name",placeholder:"Name",required:!0,value:a.name||"",onChange:l=>i("name",l.target.value)}),e.jsxs("div",{className:"between",children:[e.jsx("button",{type:"button",onClick:()=>i("dialog",!1),children:"Cancel"}),e.jsx("button",{className:"primary",children:"Create"})]})]})})]}),f("All|Writing|Research|Engineering|Data|Documents"),e.jsx("h3",{children:"Installed"}),e.jsx("div",{className:"grid",style:{"--unit":"150px"},children:s.map((l,x)=>!t(l)||n&&x%5!==n-1?null:e.jsxs("div",{className:"box stack",children:[e.jsxs("div",{className:"row",children:[e.jsxs("button",{className:"item fill",style:{padding:0},onClick:()=>i("selected",x),children:[k(l,x),e.jsx("b",{children:l})]}),u(l,x!==2)]}),e.jsx("button",{className:"item",style:{padding:0},onClick:()=>i("selected",x),children:e.jsx("small",{children:h[x]||"Ready to configure"})}),e.jsxs("div",{className:"between",children:[e.jsx("small",{children:x%2?"Built-in":"Yours"}),e.jsxs("small",{children:[38-x*3," runs"]})]})]},x))}),e.jsx("h3",{children:"Discover"}),e.jsx("div",{className:"grid",children:["PDF forms","Translate & localize","Slide deck","Invoice extraction","Inventory analysis","Move to tasks"].map(l=>e.jsxs("button",{className:"item box",disabled:s.includes(l),onClick:()=>i("added",[...a.added||[],l]),children:[s.includes(l)?e.jsx(W,{size:14}):e.jsx(P,{size:14})," ",l]},l))})]}),e.jsxs("aside",{className:"details stack",children:[e.jsxs("div",{className:"row",children:[k(r,o),e.jsx("b",{children:r})]}),e.jsx("p",{className:"sub",children:h[o]}),e.jsx("h3",{children:"Runs · Last two weeks"}),d(14,o%5),e.jsx("h3",{children:"When it steps in"}),e.jsx("textarea",{rows:4,"aria-label":"Instructions",value:a["text"+r]??h[o]??"",onChange:l=>i("text"+r,l.target.value)}),e.jsx("h3",{children:"Recent runs"}),e.jsx("p",{children:"Weekly update"}),e.jsx("p",{children:"Onboarding emails"})]}),a.nav&&e.jsx("div",{className:"pop",onClick:()=>i("nav",null),children:e.jsxs("div",{className:"box stack",onClick:l=>l.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:a.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>i("nav",null),children:e.jsx(v,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Fieldwork ·"," ",a.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>g({}),children:"Return to Skills"})]})}),a.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>w(null),children:[a.notice,e.jsx(v,{size:12})]})]})]})}I("f",Object.freeze(Object.defineProperty({__proto__:null,default:G},Symbol.toStringTag,{value:"Module"})));function X(){const[a,g]=y.useState({}),i=(c,d)=>g(o=>({...o,[c]:d})),w=c=>i("notice",c),p=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function k(c,d="tab"){return e.jsx("div",{className:"row wrap",style:{gap:2},children:c.split("|").map((o,n)=>e.jsx("button",{"aria-pressed":(a[d]||0)===n,className:(a[d]||0)===n?"active":"ghost",onClick:()=>i(d,n),children:o},o))})}const u=a.selected||0;a.tab;const f=[..."Looked at 4 past posts|Read brand voice|Read 14 gift ideas|Planned the post|Wrote the post".split("|"),...a.added||[]];return e.jsxs("div",{className:"workspace-agent-step-inspector",children:[e.jsx("style",{children:`.workspace-agent-step-inspector{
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
& .details{order:-1;width:20%}& .side{order:-2}}[data-theme=light] .workspace-agent-step-inspector{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:c=>{c.key==="Escape"&&g(d=>({...d,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(a.compact??!0?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>i("compact",!(a.compact??!0)),children:[e.jsx(j,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Acme ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:a.navSearch||"",onChange:c=>i("navSearch",c.target.value)}),"New chat|Folders|Integrations|#Projects|Q3 Campaign|Brand assets|Hiring|Research".split("|").map((c,d)=>{const o=[N,C,z,S,R,A,M][d%7];return c.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:c.slice(1)},c):c.toLowerCase().includes((a.navSearch||"").toLowerCase())?e.jsxs("button",{title:c,className:(a.nav||"Step Inspector")===c?"active":"ghost",onClick:()=>i("nav",c==="Step Inspector"?null:c),children:[e.jsx(o,{size:14}),e.jsx("span",{children:c})]},c):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>i("nav","Alex Morgan"),children:[e.jsx(T,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsxs("section",{className:"body ",children:[e.jsxs("div",{className:"bar",children:[e.jsx("b",{children:"Weekly content posts"}),e.jsxs("button",{onClick:()=>i("paused",!a.paused),children:[a.paused?"Resume":"Pause"," run"]})]}),e.jsxs("div",{className:"center stack",children:[k("Every Monday|Read ideas|Write post|Check post|Save to sheet"),e.jsx("h2",{children:["Brewing at home","Meet the roaster","Holiday gift guide"][a.post??2]}),e.jsx("h3",{children:"Input"}),e.jsx("p",{children:"Gift ideas for coffee lovers under $30 · list them all with prices"}),e.jsx("h3",{children:"What the agent did"}),e.jsx("div",{className:"between",style:{paddingLeft:"39%"},children:Array.from({length:6},(c,d)=>e.jsxs("small",{children:[d*10,"s"]},d))}),f.map((c,d)=>e.jsx("div",{className:"row "+(u===d?"active":""),children:e.jsxs("button",{className:"item fill",style:{paddingBlock:8},onClick:()=>i("selected",d),children:[e.jsx("span",{style:{width:"38%",paddingLeft:d%3*5},children:c}),e.jsx("div",{className:"fill",style:{background:"repeating-linear-gradient(90deg,var(--line) 0 1px,transparent 1px 20%)"},children:e.jsx("div",{style:{marginLeft:d*75/f.length+"%",width:5+d*7%18+"%",height:13,borderRadius:3,background:p[d%6]+"55",borderLeft:"2px solid "+p[d%6]}})}),e.jsx("small",{children:a.paused?"Paused":d*2%9+1+"s"})]})},d)),e.jsx("h3",{children:"Output"}),e.jsx("p",{children:a.fixed?"Five small gifts for coffee lovers under $30.":"Still looking for a gift? Here are 14 ideas under $30 for the coffee lover in your life."}),e.jsxs("div",{className:"between",children:[a.fixed?"Within the caption limit":"Too long · maximum 2200 characters",e.jsx("button",{onClick:()=>w("The generated caption exceeded the size limit."),children:"Ask why"}),e.jsx("button",{onClick:()=>i("fixed",!0),children:"Re-run"})]})]})]}),e.jsxs("aside",{className:"details stack",children:[e.jsx("h3",{children:"Posts written"}),["Brewing at home","Meet the roaster","Holiday gift guide"].map((c,d)=>e.jsx("button",{className:"item "+((a.post??2)===d?"active":""),onClick:()=>i("post",d),children:c},c))]}),a.nav&&e.jsx("div",{className:"pop",onClick:()=>i("nav",null),children:e.jsxs("div",{className:"box stack",onClick:c=>c.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:a.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>i("nav",null),children:e.jsx(v,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Acme ·"," ",a.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>g({}),children:"Return to Step Inspector"})]})}),a.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>w(null),children:[a.notice,e.jsx(v,{size:12})]})]})]})}I("g",Object.freeze(Object.defineProperty({__proto__:null,default:X},Symbol.toStringTag,{value:"Module"})));function H(){const[a,g]=y.useState({}),i=(t,s)=>g(r=>({...r,[t]:s})),w=t=>i("notice",t),p=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function k(t,s=0){const r=p[s%p.length];return e.jsx("span",{"aria-hidden":!0,className:"mark",style:{color:r,background:r+"21"},children:t.slice(0,1).toUpperCase()})}function u(t,s=0){return e.jsx("span",{className:"tag",style:{color:p[s%p.length]},children:t})}function f(t,s="tab"){return e.jsx("div",{className:"row wrap",style:{gap:2},children:t.split("|").map((r,h)=>e.jsx("button",{"aria-pressed":(a[s]||0)===h,className:(a[s]||0)===h?"active":"ghost",onClick:()=>i(s,h),children:r},r))})}const c=a.selected||0,d=a.tab||0,o=[..."Ingest pipeline|Client dashboard|Weekly update|Onboarding emails|Billing webhooks|API migration|Support triage|Launch post|Benchmark suite".split("|"),...a.added||[]],n=o[c];return e.jsxs("div",{className:"workspace-agent-tasks",children:[e.jsx("style",{children:`.workspace-agent-tasks{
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
}[data-theme=light] .workspace-agent-tasks{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:t=>{t.key==="Escape"&&g(s=>({...s,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(a.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>i("compact",!(a.compact??!1)),children:[e.jsx(j,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Fieldwork ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:a.navSearch||"",onChange:t=>i("navSearch",t.target.value)}),"Thread|Inbox|Tasks|Memory|Agents|Skills|#Workspace|Schedules|Activity|Usage|Permissions|Settings".split("|").map((t,s)=>{const r=[N,C,z,S,R,A,M][s%7];return t.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:t.slice(1)},t):t.toLowerCase().includes((a.navSearch||"").toLowerCase())?e.jsxs("button",{title:t,className:(a.nav||"Tasks")===t?"active":"ghost",onClick:()=>i("nav",t==="Tasks"?null:t),children:[e.jsx(r,{size:14}),e.jsx("span",{children:t})]},t):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>i("nav","Alex Morgan"),children:[e.jsx(T,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsxs("section",{className:"body ",children:[e.jsxs("div",{className:"bar",children:[e.jsx("b",{children:"Tasks"}),f("Active|Done"),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"primary",onClick:()=>i("dialog",!0),children:[e.jsx(P,{size:13}),"New task"]}),a.dialog&&e.jsx("div",{className:"pop",children:e.jsxs("form",{className:"box stack",onSubmit:t=>{t.preventDefault(),a.name?.trim()&&g(s=>({...s,added:[...s.added||[],s.name.trim()],selected:o.length,dialog:!1,name:"",query:"",tab:0}))},children:[e.jsx("h2",{children:"New task"}),e.jsx("input",{autoFocus:!0,"aria-label":"Name",placeholder:"Name",required:!0,value:a.name||"",onChange:t=>i("name",t.target.value)}),e.jsxs("div",{className:"between",children:[e.jsx("button",{type:"button",onClick:()=>i("dialog",!1),children:"Cancel"}),e.jsx("button",{className:"primary",children:"Create"})]})]})})]}),e.jsx("div",{className:"stack",children:o.map((t,s)=>d&&s%3===2?null:e.jsxs(O.Fragment,{children:[s%3===0&&e.jsx("div",{className:"soft",style:{padding:7,borderRadius:6},children:["Northwind","Platform","Studio"][s/3]||"New tasks"}),e.jsxs("button",{className:"item "+(c===s?"active":""),onClick:()=>i("selected",s),children:[e.jsx(_,{size:13,color:p[s%4]}),e.jsx("span",{children:t}),e.jsx("span",{className:"sub fill",children:["Picking a queue","Choosing an empty state","Ready to send","Writing the draft"][s%4]}),a[t]?u(a[t],2):s%2===0&&u("Needs you",3),e.jsxs("small",{children:[s+1,"h"]})]})]},s))})]}),e.jsxs("aside",{className:"details stack",children:[e.jsxs("div",{className:"row",children:[k(n,c),e.jsx("b",{children:n})]}),e.jsx("p",{className:"sub",children:"Process events in order, keep a copy for replay and handle bursts up to 20k a minute."}),e.jsx("h3",{children:"Needs you"}),e.jsx("p",{children:"Use a durable queue for the incoming events?"}),a[n]?u(a[n],2):e.jsxs("div",{className:"row",children:[e.jsx("button",{onClick:()=>i(n,"Rejected"),children:"Reject"}),e.jsxs("button",{className:"primary",onClick:()=>i(n,"Approved"),children:[e.jsx(W,{size:13}),"Approve"]})]}),e.jsx("h3",{children:"Steps"}),["Draft the exact schema","Load test at 20k a minute","Pick a queue","Deploy to staging"].map((t,s)=>e.jsxs("div",{className:"row",children:[s<2||a[n]==="Approved"?e.jsx(W,{size:13,color:"var(--blue)"}):e.jsx(_,{size:12})," ",t]},t)),e.jsx("h3",{children:"Artifacts"}),e.jsxs("div",{className:"row wrap",children:[u("ingest-design.md")," ",u("load-test-results.csv",2)," ",u("events.json",3)]})]}),a.nav&&e.jsx("div",{className:"pop",onClick:()=>i("nav",null),children:e.jsxs("div",{className:"box stack",onClick:t=>t.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:a.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>i("nav",null),children:e.jsx(v,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Fieldwork ·"," ",a.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>g({}),children:"Return to Tasks"})]})}),a.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>w(null),children:[a.notice,e.jsx(v,{size:12})]})]})]})}I("h",Object.freeze(Object.defineProperty({__proto__:null,default:H},Symbol.toStringTag,{value:"Module"})))})}}));
