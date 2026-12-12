System.register(["./runtime.js"],(function(R,$){"use strict";var j,e,N,C,z,S,A,M,T,W,I,f,_,L,D,O,U,F;return{setters:[b=>{j=b.r,e=b.j,N=b.g,C=b.L,z=b.I,S=b.h,A=b.F,M=b.U,T=b.S,W=b.C,I=b.i,f=b.X,_=b.l,L=b.k,D=b.R,O=b.m,U=b.p,F=b.A}],execute:(function(){function b(){const[a,x]=j.useState({}),s=(t,n)=>x(u=>({...u,[t]:n})),v=t=>s("notice",t),p=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function k(t,n=0){const u=p[n%p.length];return e.jsx("span",{"aria-hidden":!0,className:"mark",style:{color:u,background:u+"21"},children:t.slice(0,1).toUpperCase()})}function m(t,n=0){return e.jsx("span",{className:"tag",style:{color:p[n%p.length]},children:t})}function w(t,n=!1){let u=a[t]??n;return e.jsx("button",{type:"button",role:"switch","aria-checked":u,"aria-label":t,className:"toggle",onClick:()=>s(t,!u)})}function c(t=1,n=165){return e.jsxs("svg",{width:"100%",height:n,viewBox:"0 0 600 180",preserveAspectRatio:"none",role:"img","aria-label":"Weekly trend",children:[[30,75,120,165].map(u=>e.jsx("path",{d:"M0 "+u+"H600",stroke:"var(--line)",strokeWidth:".7"},u)),Array.from({length:t},(u,o)=>{let r=Array.from({length:13},(d,g)=>[g*50,Math.min(170,Math.max(8,(t===1?148:46+o*27)-g*(t===1?9:1.7)+Math.sin(g*.84+o*2)*12+Math.cos(g*2.1)*5+(a.tab||0)*Math.cos(g)*8))].join(",")).join(" ");return e.jsxs("g",{children:[e.jsx("polygon",{points:"0,180 "+r+" 600,180",fill:p[o],opacity:t===1?.08:.025}),e.jsx("polyline",{points:r,stroke:p[o],strokeWidth:"1.55",fill:"none"})]},o)})]})}const h=a.selected||0;a.tab;const l=[..."Competitor scan|Inbox triage|Northwind numbers|Standup notes|Weekly update|Invoice reminders|Nightly evals".split("|"),...a.added||[]],i=l[h];return e.jsxs("div",{className:"workspace-agent-schedules",children:[e.jsx("style",{children:`.workspace-agent-schedules{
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
}[data-theme=light] .workspace-agent-schedules{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:t=>{t.key==="Escape"&&x(n=>({...n,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(a.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>s("compact",!(a.compact??!1)),children:[e.jsx(N,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Fieldwork ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:a.navSearch||"",onChange:t=>s("navSearch",t.target.value)}),"Thread|Inbox|Tasks|Memory|Agents|Skills|#Workspace|Schedules|Activity|Usage|Permissions|Settings".split("|").map((t,n)=>{const u=[C,z,S,A,M,T,W][n%7];return t.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:t.slice(1)},t):t.toLowerCase().includes((a.navSearch||"").toLowerCase())?e.jsxs("button",{title:t,className:(a.nav||"Schedules")===t?"active":"ghost",onClick:()=>s("nav",t==="Schedules"?null:t),children:[e.jsx(u,{size:14}),e.jsx("span",{children:t})]},t):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>s("nav","Alex Morgan"),children:[e.jsx(I,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsxs("section",{className:"body ",children:[e.jsxs("div",{className:"bar",children:[e.jsx("b",{children:"Schedules"}),e.jsxs("button",{onClick:()=>s("paused",!a.paused),children:[a.paused?"Resume":"Pause"," run"]})]}),e.jsxs("div",{className:"",children:[e.jsx("h3",{children:"Around now"}),e.jsxs("div",{className:"box",children:[e.jsx("small",{children:"Agent activity · 1 action / 10 min"}),c(1,120),e.jsxs("div",{className:"between",children:[e.jsx("small",{children:"9:00"}),"12:00 → Next · Competitor scan",e.jsx("small",{children:"20:00"})]})]}),e.jsx("h3",{children:"Schedules"}),l.map((t,n)=>e.jsxs("div",{className:"row "+(h===n?"active":""),children:[e.jsxs("button",{className:"item fill",style:{paddingBlock:8},onClick:()=>s("selected",n),children:[e.jsxs("span",{style:{width:"38%",paddingLeft:n%3*5},children:[t,e.jsx("small",{children:["Every Saturday","Every 2 hours","Every weekday"][n%3]})]}),e.jsx("span",{className:"fill",children:a[t]===!1?"Paused":"Today "+(13+n)+":30"}),m(a["run"+t]?"Running":"Done",a["run"+t]?0:2)]}),w(t,!0)]},n))]})]}),e.jsxs("aside",{className:"details stack",children:[e.jsxs("div",{className:"row",children:[k(i,h),e.jsx("b",{children:i})]}),e.jsx("small",{children:"Every Saturday at 13:30"}),e.jsx("button",{className:"primary",onClick:()=>s("run"+i,!a["run"+i]),children:a["run"+i]?"Stop run":"Run now"}),e.jsx("h3",{children:"Next runs"}),e.jsx("p",{children:"Today · 13:30"}),e.jsx("p",{children:"Dec 19 · 13:30"}),e.jsx("h3",{children:"Last runs"}),e.jsx("p",{children:"2 updates found · Done"}),e.jsx("p",{children:"No changes · Done"})]}),a.nav&&e.jsx("div",{className:"pop",onClick:()=>s("nav",null),children:e.jsxs("div",{className:"box stack",onClick:t=>t.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:a.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>s("nav",null),children:e.jsx(f,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Fieldwork ·"," ",a.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>x({}),children:"Return to Schedules"})]})}),a.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>v(null),children:[a.notice,e.jsx(f,{size:12})]})]})]})}R("a",Object.freeze(Object.defineProperty({__proto__:null,default:b},Symbol.toStringTag,{value:"Module"})));function E(){const[a,x]=j.useState({}),s=(r,d)=>x(g=>({...g,[r]:d})),v=r=>s("notice",r),p=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function k(r,d=0){const g=p[d%p.length];return e.jsx("span",{"aria-hidden":!0,className:"mark",style:{color:g,background:g+"21"},children:r.slice(0,1).toUpperCase()})}function m(r,d=!1){let g=a[r]??d;return e.jsx("button",{type:"button",role:"switch","aria-checked":g,"aria-label":r,className:"toggle",onClick:()=>s(r,!g)})}function w(r,d="tab"){return e.jsx("div",{className:"row wrap",style:{gap:2},children:r.split("|").map((g,y)=>e.jsx("button",{"aria-pressed":(a[d]||0)===y,className:(a[d]||0)===y?"active":"ghost",onClick:()=>s(d,y),children:g},g))})}function c(r="Search…"){return e.jsx("input",{type:"search",style:{width:175},placeholder:r,"aria-label":r,value:a.query||"",onChange:d=>s("query",d.target.value)})}function h(r=22,d=0,g=80){return e.jsx("div",{className:"row",style:{height:g,alignItems:"end",gap:4},children:Array.from({length:r},(y,P)=>e.jsx("div",{className:"fill",style:{height:12+Math.abs(Math.sin(P*35+4)*50)+P*27/r+"%",background:p[d],opacity:P<r/2?.35:.85,borderRadius:2}},P))})}const l=a.selected||0,i=a.tab||0,t=r=>r.toLowerCase().includes((a.query||"").toLowerCase()),n=[..."Brand voice|Weekly report|Meeting notes|Deep research|Competitor watch|Code review|Release notes|Spreadsheet analysis|Chart maker".split("|"),...a.added||[]],u=n[l],o="Writes in Fieldwork’s tone, warm and direct.|Turns a week of work into a one-page update.|Writes clear notes from a call.|Reads widely, checks sources.|Compares changes across sites.|Reviews code and flags risks.|Writes release notes.|Cleans a sheet, finds trends.|Turns data into a chart.".split("|");return e.jsxs("div",{className:"workspace-agent-skills",children:[e.jsx("style",{children:`.workspace-agent-skills{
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
}[data-theme=light] .workspace-agent-skills{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:r=>{r.key==="Escape"&&x(d=>({...d,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(a.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>s("compact",!(a.compact??!1)),children:[e.jsx(N,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Fieldwork ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:a.navSearch||"",onChange:r=>s("navSearch",r.target.value)}),"Thread|Inbox|Tasks|Memory|Agents|Skills|#Workspace|Schedules|Activity|Usage|Permissions|Settings".split("|").map((r,d)=>{const g=[C,z,S,A,M,T,W][d%7];return r.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:r.slice(1)},r):r.toLowerCase().includes((a.navSearch||"").toLowerCase())?e.jsxs("button",{title:r,className:(a.nav||"Skills")===r?"active":"ghost",onClick:()=>s("nav",r==="Skills"?null:r),children:[e.jsx(g,{size:14}),e.jsx("span",{children:r})]},r):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>s("nav","Alex Morgan"),children:[e.jsx(I,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsxs("section",{className:"body ",children:[e.jsxs("div",{className:"bar",children:[e.jsx("b",{children:"Skills"}),c("Search skills…"),e.jsxs("button",{className:"primary",onClick:()=>s("dialog",!0),children:[e.jsx(_,{size:13}),"New skill"]}),a.dialog&&e.jsx("div",{className:"pop",children:e.jsxs("form",{className:"box stack",onSubmit:r=>{r.preventDefault(),a.name?.trim()&&x(d=>({...d,added:[...d.added||[],d.name.trim()],selected:n.length,dialog:!1,name:"",query:"",tab:0}))},children:[e.jsx("h2",{children:"New skill"}),e.jsx("input",{autoFocus:!0,"aria-label":"Name",placeholder:"Name",required:!0,value:a.name||"",onChange:r=>s("name",r.target.value)}),e.jsxs("div",{className:"between",children:[e.jsx("button",{type:"button",onClick:()=>s("dialog",!1),children:"Cancel"}),e.jsx("button",{className:"primary",children:"Create"})]})]})})]}),w("All|Writing|Research|Engineering|Data|Documents"),e.jsx("h3",{children:"Installed"}),e.jsx("div",{className:"grid",style:{"--unit":"150px"},children:n.map((r,d)=>!t(r)||i&&d%5!==i-1?null:e.jsxs("div",{className:"box stack",children:[e.jsxs("div",{className:"row",children:[e.jsxs("button",{className:"item fill",style:{padding:0},onClick:()=>s("selected",d),children:[k(r,d),e.jsx("b",{children:r})]}),m(r,d!==2)]}),e.jsx("button",{className:"item",style:{padding:0},onClick:()=>s("selected",d),children:e.jsx("small",{children:o[d]||"Ready to configure"})}),e.jsxs("div",{className:"between",children:[e.jsx("small",{children:d%2?"Built-in":"Yours"}),e.jsxs("small",{children:[38-d*3," runs"]})]})]},d))}),e.jsx("h3",{children:"Discover"}),e.jsx("div",{className:"grid",children:["PDF forms","Translate & localize","Slide deck","Invoice extraction","Inventory analysis","Move to tasks"].map(r=>e.jsxs("button",{className:"item box",disabled:n.includes(r),onClick:()=>s("added",[...a.added||[],r]),children:[n.includes(r)?e.jsx(L,{size:14}):e.jsx(_,{size:14})," ",r]},r))})]}),e.jsxs("aside",{className:"details stack",children:[e.jsxs("div",{className:"row",children:[k(u,l),e.jsx("b",{children:u})]}),e.jsx("p",{className:"sub",children:o[l]}),e.jsx("h3",{children:"Runs · Last two weeks"}),h(14,l%5),e.jsx("h3",{children:"When it steps in"}),e.jsx("textarea",{rows:4,"aria-label":"Instructions",value:a["text"+u]??o[l]??"",onChange:r=>s("text"+u,r.target.value)}),e.jsx("h3",{children:"Recent runs"}),e.jsx("p",{children:"Weekly update"}),e.jsx("p",{children:"Onboarding emails"})]}),a.nav&&e.jsx("div",{className:"pop",onClick:()=>s("nav",null),children:e.jsxs("div",{className:"box stack",onClick:r=>r.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:a.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>s("nav",null),children:e.jsx(f,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Fieldwork ·"," ",a.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>x({}),children:"Return to Skills"})]})}),a.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>v(null),children:[a.notice,e.jsx(f,{size:12})]})]})]})}R("b",Object.freeze(Object.defineProperty({__proto__:null,default:E},Symbol.toStringTag,{value:"Module"})));function B(){const[a,x]=j.useState({}),s=(c,h)=>x(l=>({...l,[c]:h})),v=c=>s("notice",c),p=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function k(c,h="tab"){return e.jsx("div",{className:"row wrap",style:{gap:2},children:c.split("|").map((l,i)=>e.jsx("button",{"aria-pressed":(a[h]||0)===i,className:(a[h]||0)===i?"active":"ghost",onClick:()=>s(h,i),children:l},l))})}const m=a.selected||0;a.tab;const w=[..."Looked at 4 past posts|Read brand voice|Read 14 gift ideas|Planned the post|Wrote the post".split("|"),...a.added||[]];return e.jsxs("div",{className:"workspace-agent-step-inspector",children:[e.jsx("style",{children:`.workspace-agent-step-inspector{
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
& .details{order:-1;width:20%}& .side{order:-2}}[data-theme=light] .workspace-agent-step-inspector{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:c=>{c.key==="Escape"&&x(h=>({...h,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(a.compact??!0?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>s("compact",!(a.compact??!0)),children:[e.jsx(N,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Acme ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:a.navSearch||"",onChange:c=>s("navSearch",c.target.value)}),"New chat|Folders|Integrations|#Projects|Q3 Campaign|Brand assets|Hiring|Research".split("|").map((c,h)=>{const l=[C,z,S,A,M,T,W][h%7];return c.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:c.slice(1)},c):c.toLowerCase().includes((a.navSearch||"").toLowerCase())?e.jsxs("button",{title:c,className:(a.nav||"Step Inspector")===c?"active":"ghost",onClick:()=>s("nav",c==="Step Inspector"?null:c),children:[e.jsx(l,{size:14}),e.jsx("span",{children:c})]},c):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>s("nav","Alex Morgan"),children:[e.jsx(I,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsxs("section",{className:"body ",children:[e.jsxs("div",{className:"bar",children:[e.jsx("b",{children:"Weekly content posts"}),e.jsxs("button",{onClick:()=>s("paused",!a.paused),children:[a.paused?"Resume":"Pause"," run"]})]}),e.jsxs("div",{className:"center stack",children:[k("Every Monday|Read ideas|Write post|Check post|Save to sheet"),e.jsx("h2",{children:["Brewing at home","Meet the roaster","Holiday gift guide"][a.post??2]}),e.jsx("h3",{children:"Input"}),e.jsx("p",{children:"Gift ideas for coffee lovers under $30 · list them all with prices"}),e.jsx("h3",{children:"What the agent did"}),e.jsx("div",{className:"between",style:{paddingLeft:"39%"},children:Array.from({length:6},(c,h)=>e.jsxs("small",{children:[h*10,"s"]},h))}),w.map((c,h)=>e.jsx("div",{className:"row "+(m===h?"active":""),children:e.jsxs("button",{className:"item fill",style:{paddingBlock:8},onClick:()=>s("selected",h),children:[e.jsx("span",{style:{width:"38%",paddingLeft:h%3*5},children:c}),e.jsx("div",{className:"fill",style:{background:"repeating-linear-gradient(90deg,var(--line) 0 1px,transparent 1px 20%)"},children:e.jsx("div",{style:{marginLeft:h*75/w.length+"%",width:5+h*7%18+"%",height:13,borderRadius:3,background:p[h%6]+"55",borderLeft:"2px solid "+p[h%6]}})}),e.jsx("small",{children:a.paused?"Paused":h*2%9+1+"s"})]})},h)),e.jsx("h3",{children:"Output"}),e.jsx("p",{children:a.fixed?"Five small gifts for coffee lovers under $30.":"Still looking for a gift? Here are 14 ideas under $30 for the coffee lover in your life."}),e.jsxs("div",{className:"between",children:[a.fixed?"Within the caption limit":"Too long · maximum 2200 characters",e.jsx("button",{onClick:()=>v("The generated caption exceeded the size limit."),children:"Ask why"}),e.jsx("button",{onClick:()=>s("fixed",!0),children:"Re-run"})]})]})]}),e.jsxs("aside",{className:"details stack",children:[e.jsx("h3",{children:"Posts written"}),["Brewing at home","Meet the roaster","Holiday gift guide"].map((c,h)=>e.jsx("button",{className:"item "+((a.post??2)===h?"active":""),onClick:()=>s("post",h),children:c},c))]}),a.nav&&e.jsx("div",{className:"pop",onClick:()=>s("nav",null),children:e.jsxs("div",{className:"box stack",onClick:c=>c.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:a.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>s("nav",null),children:e.jsx(f,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Acme ·"," ",a.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>x({}),children:"Return to Step Inspector"})]})}),a.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>v(null),children:[a.notice,e.jsx(f,{size:12})]})]})]})}R("c",Object.freeze(Object.defineProperty({__proto__:null,default:B},Symbol.toStringTag,{value:"Module"})));function X(){const[a,x]=j.useState({}),s=(t,n)=>x(u=>({...u,[t]:n})),v=t=>s("notice",t),p=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function k(t,n=0){const u=p[n%p.length];return e.jsx("span",{"aria-hidden":!0,className:"mark",style:{color:u,background:u+"21"},children:t.slice(0,1).toUpperCase()})}function m(t,n=0){return e.jsx("span",{className:"tag",style:{color:p[n%p.length]},children:t})}function w(t,n="tab"){return e.jsx("div",{className:"row wrap",style:{gap:2},children:t.split("|").map((u,o)=>e.jsx("button",{"aria-pressed":(a[n]||0)===o,className:(a[n]||0)===o?"active":"ghost",onClick:()=>s(n,o),children:u},u))})}const c=a.selected||0,h=a.tab||0,l=[..."Ingest pipeline|Client dashboard|Weekly update|Onboarding emails|Billing webhooks|API migration|Support triage|Launch post|Benchmark suite".split("|"),...a.added||[]],i=l[c];return e.jsxs("div",{className:"workspace-agent-tasks",children:[e.jsx("style",{children:`.workspace-agent-tasks{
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
}[data-theme=light] .workspace-agent-tasks{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:t=>{t.key==="Escape"&&x(n=>({...n,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(a.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>s("compact",!(a.compact??!1)),children:[e.jsx(N,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Fieldwork ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:a.navSearch||"",onChange:t=>s("navSearch",t.target.value)}),"Thread|Inbox|Tasks|Memory|Agents|Skills|#Workspace|Schedules|Activity|Usage|Permissions|Settings".split("|").map((t,n)=>{const u=[C,z,S,A,M,T,W][n%7];return t.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:t.slice(1)},t):t.toLowerCase().includes((a.navSearch||"").toLowerCase())?e.jsxs("button",{title:t,className:(a.nav||"Tasks")===t?"active":"ghost",onClick:()=>s("nav",t==="Tasks"?null:t),children:[e.jsx(u,{size:14}),e.jsx("span",{children:t})]},t):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>s("nav","Alex Morgan"),children:[e.jsx(I,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsxs("section",{className:"body ",children:[e.jsxs("div",{className:"bar",children:[e.jsx("b",{children:"Tasks"}),w("Active|Done"),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"primary",onClick:()=>s("dialog",!0),children:[e.jsx(_,{size:13}),"New task"]}),a.dialog&&e.jsx("div",{className:"pop",children:e.jsxs("form",{className:"box stack",onSubmit:t=>{t.preventDefault(),a.name?.trim()&&x(n=>({...n,added:[...n.added||[],n.name.trim()],selected:l.length,dialog:!1,name:"",query:"",tab:0}))},children:[e.jsx("h2",{children:"New task"}),e.jsx("input",{autoFocus:!0,"aria-label":"Name",placeholder:"Name",required:!0,value:a.name||"",onChange:t=>s("name",t.target.value)}),e.jsxs("div",{className:"between",children:[e.jsx("button",{type:"button",onClick:()=>s("dialog",!1),children:"Cancel"}),e.jsx("button",{className:"primary",children:"Create"})]})]})})]}),e.jsx("div",{className:"stack",children:l.map((t,n)=>h&&n%3===2?null:e.jsxs(D.Fragment,{children:[n%3===0&&e.jsx("div",{className:"soft",style:{padding:7,borderRadius:6},children:["Northwind","Platform","Studio"][n/3]||"New tasks"}),e.jsxs("button",{className:"item "+(c===n?"active":""),onClick:()=>s("selected",n),children:[e.jsx(O,{size:13,color:p[n%4]}),e.jsx("span",{children:t}),e.jsx("span",{className:"sub fill",children:["Picking a queue","Choosing an empty state","Ready to send","Writing the draft"][n%4]}),a[t]?m(a[t],2):n%2===0&&m("Needs you",3),e.jsxs("small",{children:[n+1,"h"]})]})]},n))})]}),e.jsxs("aside",{className:"details stack",children:[e.jsxs("div",{className:"row",children:[k(i,c),e.jsx("b",{children:i})]}),e.jsx("p",{className:"sub",children:"Process events in order, keep a copy for replay and handle bursts up to 20k a minute."}),e.jsx("h3",{children:"Needs you"}),e.jsx("p",{children:"Use a durable queue for the incoming events?"}),a[i]?m(a[i],2):e.jsxs("div",{className:"row",children:[e.jsx("button",{onClick:()=>s(i,"Rejected"),children:"Reject"}),e.jsxs("button",{className:"primary",onClick:()=>s(i,"Approved"),children:[e.jsx(L,{size:13}),"Approve"]})]}),e.jsx("h3",{children:"Steps"}),["Draft the exact schema","Load test at 20k a minute","Pick a queue","Deploy to staging"].map((t,n)=>e.jsxs("div",{className:"row",children:[n<2||a[i]==="Approved"?e.jsx(L,{size:13,color:"var(--blue)"}):e.jsx(O,{size:12})," ",t]},t)),e.jsx("h3",{children:"Artifacts"}),e.jsxs("div",{className:"row wrap",children:[m("ingest-design.md")," ",m("load-test-results.csv",2)," ",m("events.json",3)]})]}),a.nav&&e.jsx("div",{className:"pop",onClick:()=>s("nav",null),children:e.jsxs("div",{className:"box stack",onClick:t=>t.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:a.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>s("nav",null),children:e.jsx(f,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Fieldwork ·"," ",a.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>x({}),children:"Return to Tasks"})]})}),a.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>v(null),children:[a.notice,e.jsx(f,{size:12})]})]})]})}R("d",Object.freeze(Object.defineProperty({__proto__:null,default:X},Symbol.toStringTag,{value:"Module"})));function H(){const[a,x]=j.useState({}),s=(i,t)=>x(n=>({...n,[i]:t})),v=i=>s("notice",i),p=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function k(i,t=0){const n=p[t%p.length];return e.jsx("span",{"aria-hidden":!0,className:"mark",style:{color:n,background:n+"21"},children:i.slice(0,1).toUpperCase()})}function m(i,t=0){return e.jsx("span",{className:"tag",style:{color:p[t%p.length]},children:i})}function w(i,t=!1){let n=a[i]??t;return e.jsx("button",{type:"button",role:"switch","aria-checked":n,"aria-label":i,className:"toggle",onClick:()=>s(i,!n)})}function c(i,t){return e.jsx("select",{"aria-label":i,value:a[i]??t.split("|")[0],onChange:n=>s(i,n.target.value),children:t.split("|").map(n=>e.jsx("option",{children:n},n))})}function h(i="Ask anything…"){return e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"stack",children:(a.messages||[]).map((t,n)=>e.jsxs("div",{className:"stack",children:[e.jsx("div",{className:"box soft",style:{alignSelf:"end"},children:t}),e.jsx("p",{children:l(t)})]},n))}),e.jsxs("form",{className:"box stack",style:{marginTop:"auto"},onSubmit:t=>{t.preventDefault(),a.draft?.trim()&&x(n=>({...n,draft:"",messages:[...n.messages||[],n.draft.trim()]}))},children:[e.jsx("input",{style:{background:"transparent"},"aria-label":"Message",placeholder:i,value:a.draft||"",onChange:t=>s("draft",t.target.value)}),e.jsxs("div",{className:"row",children:[e.jsxs("button",{type:"button",className:"ghost",onClick:()=>s("tools",!a.tools),children:[e.jsx(_,{size:14})," ",a.tools?"Hide tools":"Request approval"]}),e.jsx("span",{className:"fill"}),c("Model","Auto|Sonnet|GPT"),e.jsx("button",{type:"submit","aria-label":"Send message",children:e.jsx(F,{size:14})})]}),a.tools&&e.jsxs("div",{className:"between",children:["Web search ",w("Web search",!0)," Read files"," ",w("Files")]})]})]})}a.selected,a.tab;const l=i=>"I’ve added “"+i+"” to the working notes. You can review the updated brief here.";return e.jsxs("div",{className:"workspace-agent-thread",children:[e.jsx("style",{children:`.workspace-agent-thread{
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
}[data-theme=light] .workspace-agent-thread{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:i=>{i.key==="Escape"&&x(t=>({...t,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(a.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>s("compact",!(a.compact??!1)),children:[e.jsx(N,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Fieldwork ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:a.navSearch||"",onChange:i=>s("navSearch",i.target.value)}),"Thread|Inbox|Tasks|Memory|Agents|Skills|#Workspace|Schedules|Activity|Usage|Permissions|Settings".split("|").map((i,t)=>{const n=[C,z,S,A,M,T,W][t%7];return i.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:i.slice(1)},i):i.toLowerCase().includes((a.navSearch||"").toLowerCase())?e.jsxs("button",{title:i,className:(a.nav||"Thread")===i?"active":"ghost",onClick:()=>s("nav",i==="Thread"?null:i),children:[e.jsx(n,{size:14}),e.jsx("span",{children:i})]},i):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>s("nav","Alex Morgan"),children:[e.jsx(I,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsx("section",{className:"body ",children:e.jsxs("div",{className:"stack",style:{margin:"0 auto",maxWidth:650,minHeight:"100%",padding:"2%"},children:[e.jsx("div",{className:"box soft",style:{alignSelf:"end",maxWidth:"80%"},children:"Morning, Northwind wants the ingest pipeline, the client dashboard and the weekly update. Keep the API migration moving too."}),e.jsxs("div",{className:"row",children:[e.jsx(U,{size:15,color:"var(--blue)"}),e.jsx("b",{children:"Assistant"})]}),e.jsx("p",{children:"I split it into four tasks and started them side by side. I’ll ask when a decision is needed."}),["Client dashboard","API migration"].map((i,t)=>e.jsxs("button",{className:"item box",onClick:()=>s(i,!a[i]),children:[k(i,t),i,e.jsx("span",{className:"fill"}),a[i]?"In progress · 3 steps complete":"Open"]},i)),e.jsx("div",{className:"box soft",style:{alignSelf:"end",maxWidth:"80%"},children:"How did the ingest load test go?"}),e.jsx("p",{children:"It passed at 20k events per minute. The p95 latency stayed under 100 ms."}),m("load-test-results.csv",2),h()]})}),a.nav&&e.jsx("div",{className:"pop",onClick:()=>s("nav",null),children:e.jsxs("div",{className:"box stack",onClick:i=>i.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:a.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>s("nav",null),children:e.jsx(f,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Fieldwork ·"," ",a.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>x({}),children:"Return to Thread"})]})}),a.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>v(null),children:[a.notice,e.jsx(f,{size:12})]})]})]})}R("e",Object.freeze(Object.defineProperty({__proto__:null,default:H},Symbol.toStringTag,{value:"Module"})));function K(){const[a,x]=j.useState({}),s=(i,t)=>x(n=>({...n,[i]:t})),v=i=>s("notice",i),p=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function k(i,t=0){const n=p[t%p.length];return e.jsx("span",{"aria-hidden":!0,className:"mark",style:{color:n,background:n+"21"},children:i.slice(0,1).toUpperCase()})}function m(i,t=0){return e.jsx("span",{className:"tag",style:{color:p[t%p.length]},children:i})}function w(i,t=0){return e.jsx("div",{className:"rail",children:e.jsx("span",{style:{width:i+"%",background:p[t%p.length]}})})}const c=a.selected||0;a.tab;const h=[..."Ops agent|Web|Files|Notion|Stripe|Linear|Slack|Gmail".split("|"),...a.added||[]],l=h[c];return e.jsxs("div",{className:"workspace-agent-tool-calls",children:[e.jsx("style",{children:`.workspace-agent-tool-calls{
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
& .details{order:-1;width:26%}& .side{order:-2}}[data-theme=light] .workspace-agent-tool-calls{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:i=>{i.key==="Escape"&&x(t=>({...t,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(a.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>s("compact",!(a.compact??!1)),children:[e.jsx(N,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Northwind ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:a.navSearch||"",onChange:i=>s("navSearch",i.target.value)}),"Overview|Agents|Executions|Workflows|Runs|Workload|Guardrails|Releases".split("|").map((i,t)=>{const n=[C,z,S,A,M,T,W][t%7];return i.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:i.slice(1)},i):i.toLowerCase().includes((a.navSearch||"").toLowerCase())?e.jsxs("button",{title:i,className:(a.nav||"Tool Calls")===i?"active":"ghost",onClick:()=>s("nav",i==="Tool Calls"?null:i),children:[e.jsx(n,{size:14}),e.jsx("span",{children:i})]},i):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>s("nav","Alex Morgan"),children:[e.jsx(I,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsxs("section",{className:"body dots stack",children:[e.jsxs("div",{className:"between",children:[e.jsx("b",{children:"Ops agent"}),e.jsxs("div",{className:"row",children:[e.jsx("button",{"aria-label":"Zoom out",onClick:()=>s("zoom",Math.max(65,(a.zoom||100)-10)),children:"−"}),e.jsx("button",{"aria-label":"Zoom in",onClick:()=>s("zoom",Math.min(120,(a.zoom||100)+10)),children:"+"}),e.jsx("button",{className:"primary",onClick:()=>{s("running",!0),s("done",!1),setTimeout(()=>{s("running",!1),s("done",!0)},1800)},disabled:a.running,children:a.running?"Running…":"Run"})]})]}),e.jsxs("div",{style:{margin:"auto",width:"95%",padding:"30px 0",transform:"scale("+(a.zoom||100)/100+")"},children:[e.jsxs("button",{className:"box stack",style:{margin:"0 auto"},onClick:()=>s("selected",0),children:[e.jsx("b",{children:h[0]}),m(a.running?"Running":a.done?"Completed":"Ready",a.done?2:0)]}),e.jsx("div",{style:{width:"50%",height:27,borderRight:"1px solid var(--line)"}}),e.jsx("div",{className:"grid",style:{"--unit":"140px",borderTop:"1px solid var(--line)",paddingTop:13},children:h.slice(1).map((i,t)=>e.jsxs("button",{className:"box stack",style:{alignItems:"start",border:"1px solid "+(c===t+1?"var(--blue)":"var(--line)")},onClick:()=>s("selected",t+1),children:[e.jsxs("div",{className:"row",children:[k(i,t),e.jsx("b",{children:i})]}),e.jsx("small",{children:a[i]||["Read source data","Check the input","Prepare a summary","Review results"][t%4]}),m(a.done?"Done":a.running?"Running":t===0?"Needs you":"Queued",a.done?2:t===0?3:0)]},t))})]}),e.jsxs("div",{className:"box stack",children:[e.jsxs("div",{className:"between",children:[e.jsx("b",{children:l}),m(a.done?"Completed":"Trace",2)]}),e.jsxs("div",{className:"row",children:[e.jsx("input",{className:"fill",placeholder:"Step instructions",value:a[l]||"",onChange:i=>s(l,i.target.value)}),e.jsx("button",{onClick:()=>s("fixed"+l,!0),children:a["fixed"+l]?"Approved":"Approve"})]}),h.slice(0,5).map((i,t)=>e.jsxs("button",{className:"item",style:{padding:3},onClick:()=>s("selected",t),children:[e.jsx("span",{className:"fill",children:i}),e.jsx("div",{className:"fill",children:w(92-t*15,t)}),e.jsxs("small",{children:[t+1,"s"]})]},i))]})]}),a.nav&&e.jsx("div",{className:"pop",onClick:()=>s("nav",null),children:e.jsxs("div",{className:"box stack",onClick:i=>i.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:a.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>s("nav",null),children:e.jsx(f,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Northwind ·"," ",a.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>x({}),children:"Return to Tool Calls"})]})}),a.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>v(null),children:[a.notice,e.jsx(f,{size:12})]})]})]})}R("f",Object.freeze(Object.defineProperty({__proto__:null,default:K},Symbol.toStringTag,{value:"Module"})));function G(){const[a,x]=j.useState({}),s=(o,r)=>x(d=>({...d,[o]:r})),v=o=>s("notice",o),p=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function k(o,r=0){const d=p[r%p.length];return e.jsx("span",{"aria-hidden":!0,className:"mark",style:{color:d,background:d+"21"},children:o.slice(0,1).toUpperCase()})}function m(o,r=0){return e.jsx("div",{className:"rail",children:e.jsx("span",{style:{width:o+"%",background:p[r%p.length]}})})}function w(o,r="tab"){return e.jsx("div",{className:"row wrap",style:{gap:2},children:o.split("|").map((d,g)=>e.jsx("button",{"aria-pressed":(a[r]||0)===g,className:(a[r]||0)===g?"active":"ghost",onClick:()=>s(r,g),children:d},d))})}function c(o=22,r=0,d=80){return e.jsx("div",{className:"row",style:{height:d,alignItems:"end",gap:4},children:Array.from({length:o},(g,y)=>e.jsx("div",{className:"fill",style:{height:12+Math.abs(Math.sin(y*35+4)*50)+y*27/o+"%",background:p[r],opacity:y<o/2?.35:.85,borderRadius:2}},y))})}function h(o=1,r=165){return e.jsxs("svg",{width:"100%",height:r,viewBox:"0 0 600 180",preserveAspectRatio:"none",role:"img","aria-label":"Weekly trend",children:[[30,75,120,165].map(d=>e.jsx("path",{d:"M0 "+d+"H600",stroke:"var(--line)",strokeWidth:".7"},d)),Array.from({length:o},(d,g)=>{let y=Array.from({length:13},(P,q)=>[q*50,Math.min(170,Math.max(8,(o===1?148:46+g*27)-q*(o===1?9:1.7)+Math.sin(q*.84+g*2)*12+Math.cos(q*2.1)*5+(a.tab||0)*Math.cos(q)*8))].join(",")).join(" ");return e.jsxs("g",{children:[e.jsx("polygon",{points:"0,180 "+y+" 600,180",fill:p[g],opacity:o===1?.08:.025}),e.jsx("polyline",{points:y,stroke:p[g],strokeWidth:"1.55",fill:"none"})]},g)})]})}function l(o){return e.jsx("div",{className:"grid",style:{"--unit":"110px"},children:o.split("|").map((r,d)=>{let[g,y,P]=r.split(":");return e.jsxs("div",{className:"box",children:[e.jsx("small",{children:g}),e.jsxs("div",{className:"row wrap",children:[e.jsx("h2",{children:y}),e.jsx("small",{style:{color:P?.startsWith("-")?"var(--red)":"var(--green)"},children:P})]})]},g)})})}const i=a.selected||0,t=a.tab||0,n=[..."Northwind|Platform|Evals|Internal".split("|"),...a.added||[]],u=n[i];return e.jsxs("div",{className:"workspace-agent-usage",children:[e.jsx("style",{children:`.workspace-agent-usage{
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
}[data-theme=light] .workspace-agent-usage{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:o=>{o.key==="Escape"&&x(r=>({...r,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(a.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>s("compact",!(a.compact??!1)),children:[e.jsx(N,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Fieldwork ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:a.navSearch||"",onChange:o=>s("navSearch",o.target.value)}),"Thread|Inbox|Tasks|Memory|Agents|Skills|#Workspace|Schedules|Activity|Usage|Permissions|Settings".split("|").map((o,r)=>{const d=[C,z,S,A,M,T,W][r%7];return o.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:o.slice(1)},o):o.toLowerCase().includes((a.navSearch||"").toLowerCase())?e.jsxs("button",{title:o,className:(a.nav||"Usage")===o?"active":"ghost",onClick:()=>s("nav",o==="Usage"?null:o),children:[e.jsx(d,{size:14}),e.jsx("span",{children:o})]},o):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>s("nav","Alex Morgan"),children:[e.jsx(I,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsxs("section",{className:"body ",children:[e.jsx("div",{className:"bar",children:e.jsx("b",{children:"Usage · November"})}),e.jsxs("div",{className:"stack center",children:[e.jsxs("div",{className:"box fill",children:[e.jsx("small",{children:"Spent in November"}),e.jsx("h1",{children:"€270.88"}),h(1,150),e.jsxs("div",{className:"between",children:[e.jsx("small",{children:"Nov 1"}),e.jsx("small",{children:"Today"})]}),l("Tasks:158|Runs:1,248|Per task:€1.46|Tokens:46.3M")]}),e.jsxs("div",{className:"between",children:[e.jsx("h3",{children:"Where it went"}),w("Projects|Models")]}),e.jsx("div",{className:"list",children:(t?["Sonnet","Opus","GPT-6","Gemini"]:n).map((o,r)=>e.jsxs("button",{className:"item "+(a.selected===r?"active":""),onClick:()=>{s("selected",r)},children:[k(o,r),e.jsx("span",{className:"fill",children:o}),e.jsx("div",{className:"fill",children:m(91-r*13,r)}),"€",[118.82,82.18,46.3,23.6][r]]},o))})]})]}),e.jsxs("aside",{className:"details stack",children:[e.jsxs("div",{className:"row",children:[k(u,i),e.jsx("b",{children:u})]}),e.jsxs("h1",{children:["€",[118.82,82.18,46.3,23.6][i]]}),c(27,3),e.jsx("h3",{children:"What cost the most"}),["Competitor scan","Ingest pipeline","Client dashboard","Weekly update"].map((o,r)=>e.jsxs("div",{className:"between",children:[o,e.jsxs("b",{children:["€",31-r*6,".20"]})]},o))]}),a.nav&&e.jsx("div",{className:"pop",onClick:()=>s("nav",null),children:e.jsxs("div",{className:"box stack",onClick:o=>o.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:a.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>s("nav",null),children:e.jsx(f,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Fieldwork ·"," ",a.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>x({}),children:"Return to Usage"})]})}),a.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>v(null),children:[a.notice,e.jsx(f,{size:12})]})]})]})}R("g",Object.freeze(Object.defineProperty({__proto__:null,default:G},Symbol.toStringTag,{value:"Module"})));function V(){const[a,x]=j.useState({}),s=(l,i)=>x(t=>({...t,[l]:i})),v=l=>s("notice",l),p=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function k(l,i=0){const t=p[i%p.length];return e.jsx("span",{"aria-hidden":!0,className:"mark",style:{color:t,background:t+"21"},children:l.slice(0,1).toUpperCase()})}function m(l,i=0){return e.jsx("div",{className:"rail",children:e.jsx("span",{style:{width:l+"%",background:p[i%p.length]}})})}function w(l=36){return e.jsx("div",{className:"grid",style:{gridTemplateColumns:"repeat("+l+",1fr)",gap:3},children:Array.from({length:l*7},(i,t)=>e.jsx("div",{title:"Activity · "+t*73%95+"%",style:{aspectRatio:"1.08",borderRadius:2,background:"#1396fe",opacity:.12+Math.abs(Math.cos(t*22.2)*Math.sin(t%l*3/l))*.87}},t))})}function c(l){return e.jsx("div",{className:"grid",style:{"--unit":"110px"},children:l.split("|").map((i,t)=>{let[n,u,o]=i.split(":");return e.jsxs("div",{className:"box",children:[e.jsx("small",{children:n}),e.jsxs("div",{className:"row wrap",children:[e.jsx("h2",{children:u}),e.jsx("small",{style:{color:o?.startsWith("-")?"var(--red)":"var(--green)"},children:o})]})]},n)})})}a.selected,a.tab;const h=[..."Support agent|Research agent|Code reviewer|Triage agent|Billing agent|Report writer".split("|"),...a.added||[]];return e.jsxs("div",{className:"workspace-agent-workload",children:[e.jsx("style",{children:`.workspace-agent-workload{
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
}[data-theme=light] .workspace-agent-workload{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:l=>{l.key==="Escape"&&x(i=>({...i,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(a.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>s("compact",!(a.compact??!1)),children:[e.jsx(N,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Northwind ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:a.navSearch||"",onChange:l=>s("navSearch",l.target.value)}),"Overview|Agents|Executions|Workflows|Runs|Workload|Guardrails|Releases".split("|").map((l,i)=>{const t=[C,z,S,A,M,T,W][i%7];return l.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:l.slice(1)},l):l.toLowerCase().includes((a.navSearch||"").toLowerCase())?e.jsxs("button",{title:l,className:(a.nav||"Workload")===l?"active":"ghost",onClick:()=>s("nav",l==="Workload"?null:l),children:[e.jsx(t,{size:14}),e.jsx("span",{children:l})]},l):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>s("nav","Alex Morgan"),children:[e.jsx(I,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsxs("section",{className:"body ",children:[e.jsx("div",{className:"bar",children:e.jsx("b",{children:"Workload"})}),e.jsxs("div",{className:"stack center",children:[c("Runs:1,935:+12%|Busiest hour:12:00|Longest wait:4m 04s"),e.jsx("h3",{children:"Activity"}),e.jsxs("div",{className:"box",children:[w(48),e.jsx("div",{className:"between",children:"00:00　06:00　12:00　18:00"})]}),e.jsx("div",{className:"between",children:e.jsx("h3",{children:"Agents"})}),e.jsx("div",{className:"list",children:h.map((l,i)=>e.jsxs("button",{className:"item "+(a.selected===i?"active":""),onClick:()=>{s("selected",i),v(l+" · "+(80-i*9)+" runs in this period")},children:[k(l,i),e.jsx("span",{className:"fill",children:l}),e.jsx("div",{className:"fill",children:m(91-i*13,i)}),81-i*13,"% · ",780-i*117," runs"]},l))})]})]}),a.nav&&e.jsx("div",{className:"pop",onClick:()=>s("nav",null),children:e.jsxs("div",{className:"box stack",onClick:l=>l.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:a.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>s("nav",null),children:e.jsx(f,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Northwind ·"," ",a.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>x({}),children:"Return to Workload"})]})}),a.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>v(null),children:[a.notice,e.jsx(f,{size:12})]})]})]})}R("h",Object.freeze(Object.defineProperty({__proto__:null,default:V},Symbol.toStringTag,{value:"Module"})))})}}));
