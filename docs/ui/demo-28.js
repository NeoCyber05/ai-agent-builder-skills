System.register(["./runtime.js"],(function(_,Z){"use strict";var N,e,C,z,S,A,T,W,M,R,I,k,q,L,U,O,F,E;return{setters:[m=>{N=m.r,e=m.j,C=m.g,z=m.L,S=m.I,A=m.h,T=m.F,W=m.U,M=m.S,R=m.C,I=m.i,k=m.X,q=m.l,L=m.k,U=m.R,O=m.m,F=m.p,E=m.A}],execute:(function(){function m(){const[a,g]=N.useState({}),t=(p,x)=>g(d=>({...d,[p]:x})),y=p=>t("notice",p),h=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function v(p,x=0){return e.jsx("span",{className:"tag",style:{color:h[x%h.length]},children:p})}const b=a.selected||0;a.tab;const f=[..."You|Planner|Reviewer|Coder|Tester|Writer|Vercel".split("|"),...a.added||[]];return e.jsxs("div",{className:"workspace-agent-handoffs",children:[e.jsx("style",{children:`.workspace-agent-handoffs{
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
}[data-theme=light] .workspace-agent-handoffs{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:p=>{p.key==="Escape"&&g(x=>({...x,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(a.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>t("compact",!(a.compact??!1)),children:[e.jsx(C,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Northwind ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:a.navSearch||"",onChange:p=>t("navSearch",p.target.value)}),"Overview|Agents|Executions|Workflows|Runs|Workload|Guardrails|Releases".split("|").map((p,x)=>{const d=[z,S,A,T,W,M,R][x%7];return p.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:p.slice(1)},p):p.toLowerCase().includes((a.navSearch||"").toLowerCase())?e.jsxs("button",{title:p,className:(a.nav||"Handoffs")===p?"active":"ghost",onClick:()=>t("nav",p==="Handoffs"?null:p),children:[e.jsx(d,{size:14}),e.jsx("span",{children:p})]},p):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>t("nav","Alex Morgan"),children:[e.jsx(I,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsxs("section",{className:"body ",children:[e.jsxs("div",{className:"bar",children:[e.jsx("b",{children:"Ship the billing fix"}),e.jsxs("button",{onClick:()=>t("paused",!a.paused),children:[a.paused?"Resume":"Pause"," run"]})]}),e.jsxs("div",{className:"",children:[e.jsx("div",{className:"between",style:{paddingLeft:"39%"},children:Array.from({length:6},(p,x)=>e.jsxs("small",{children:[x*10,"s"]},x))}),f.map((p,x)=>e.jsx("div",{className:"row "+(b===x?"active":""),children:e.jsxs("button",{className:"item fill",style:{paddingBlock:8},onClick:()=>t("selected",x),children:[e.jsx("span",{style:{width:"38%",paddingLeft:x%3*5},children:p}),e.jsx("div",{className:"fill",style:{background:"repeating-linear-gradient(90deg,var(--line) 0 1px,transparent 1px 20%)"},children:e.jsx("div",{style:{marginLeft:x*75/f.length+"%",width:5+x*7%18+"%",height:13,borderRadius:3,background:h[x%6]+"55",borderLeft:"2px solid "+h[x%6]}})}),e.jsx("small",{children:a.paused?"Paused":x*2%9+1+"s"})]})},x)),e.jsx("h3",{children:"Handoffs"}),f.slice(1).map((p,x)=>e.jsxs("div",{className:"item",children:[f[x]," → ",p,e.jsx("span",{className:"fill"}),x===4?e.jsx("button",{onClick:()=>t("go",!0),children:a.go?"Approved":"Approve"}):v("Delivered",2)]},p))]})]}),a.nav&&e.jsx("div",{className:"pop",onClick:()=>t("nav",null),children:e.jsxs("div",{className:"box stack",onClick:p=>p.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:a.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>t("nav",null),children:e.jsx(k,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Northwind ·"," ",a.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>g({}),children:"Return to Handoffs"})]})}),a.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>y(null),children:[a.notice,e.jsx(k,{size:12})]})]})]})}_("a",Object.freeze(Object.defineProperty({__proto__:null,default:m},Symbol.toStringTag,{value:"Module"})));function H(){const[a,g]=N.useState({}),t=(i,c)=>g(u=>({...u,[i]:c})),y=i=>t("notice",i),h=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function v(i,c=0){const u=h[c%h.length];return e.jsx("span",{"aria-hidden":!0,className:"mark",style:{color:u,background:u+"21"},children:i.slice(0,1).toUpperCase()})}function b(i,c=!1){let u=a[i]??c;return e.jsx("button",{type:"button",role:"switch","aria-checked":u,"aria-label":i,className:"toggle",onClick:()=>t(i,!u)})}function f(i,c="tab"){return e.jsx("div",{className:"row wrap",style:{gap:2},children:i.split("|").map((u,w)=>e.jsx("button",{"aria-pressed":(a[c]||0)===w,className:(a[c]||0)===w?"active":"ghost",onClick:()=>t(c,w),children:u},u))})}function p(i="Search…"){return e.jsx("input",{type:"search",style:{width:175},placeholder:i,"aria-label":i,value:a.query||"",onChange:c=>t("query",c.target.value)})}function x(i=22,c=0,u=80){return e.jsx("div",{className:"row",style:{height:u,alignItems:"end",gap:4},children:Array.from({length:i},(w,j)=>e.jsx("div",{className:"fill",style:{height:12+Math.abs(Math.sin(j*35+4)*50)+j*27/i+"%",background:h[c],opacity:j<i/2?.35:.85,borderRadius:2}},j))})}const d=a.selected||0,n=a.tab||0,s=i=>i.toLowerCase().includes((a.query||"").toLowerCase()),l=[..."Brand voice|Weekly report|Meeting notes|Deep research|Competitor watch|Code review|Release notes|Spreadsheet analysis|Chart maker".split("|"),...a.added||[]],o=l[d],r="Writes in Fieldwork’s tone, warm and direct.|Turns a week of work into a one-page update.|Writes clear notes from a call.|Reads widely, checks sources.|Compares changes across sites.|Reviews code and flags risks.|Writes release notes.|Cleans a sheet, finds trends.|Turns data into a chart.".split("|");return e.jsxs("div",{className:"workspace-agent-skills",children:[e.jsx("style",{children:`.workspace-agent-skills{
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
}[data-theme=light] .workspace-agent-skills{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:i=>{i.key==="Escape"&&g(c=>({...c,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(a.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>t("compact",!(a.compact??!1)),children:[e.jsx(C,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Fieldwork ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:a.navSearch||"",onChange:i=>t("navSearch",i.target.value)}),"Thread|Inbox|Tasks|Memory|Agents|Skills|#Workspace|Schedules|Activity|Usage|Permissions|Settings".split("|").map((i,c)=>{const u=[z,S,A,T,W,M,R][c%7];return i.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:i.slice(1)},i):i.toLowerCase().includes((a.navSearch||"").toLowerCase())?e.jsxs("button",{title:i,className:(a.nav||"Skills")===i?"active":"ghost",onClick:()=>t("nav",i==="Skills"?null:i),children:[e.jsx(u,{size:14}),e.jsx("span",{children:i})]},i):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>t("nav","Alex Morgan"),children:[e.jsx(I,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsxs("section",{className:"body ",children:[e.jsxs("div",{className:"bar",children:[e.jsx("b",{children:"Skills"}),p("Search skills…"),e.jsxs("button",{className:"primary",onClick:()=>t("dialog",!0),children:[e.jsx(q,{size:13}),"New skill"]}),a.dialog&&e.jsx("div",{className:"pop",children:e.jsxs("form",{className:"box stack",onSubmit:i=>{i.preventDefault(),a.name?.trim()&&g(c=>({...c,added:[...c.added||[],c.name.trim()],selected:l.length,dialog:!1,name:"",query:"",tab:0}))},children:[e.jsx("h2",{children:"New skill"}),e.jsx("input",{autoFocus:!0,"aria-label":"Name",placeholder:"Name",required:!0,value:a.name||"",onChange:i=>t("name",i.target.value)}),e.jsxs("div",{className:"between",children:[e.jsx("button",{type:"button",onClick:()=>t("dialog",!1),children:"Cancel"}),e.jsx("button",{className:"primary",children:"Create"})]})]})})]}),f("All|Writing|Research|Engineering|Data|Documents"),e.jsx("h3",{children:"Installed"}),e.jsx("div",{className:"grid",style:{"--unit":"150px"},children:l.map((i,c)=>!s(i)||n&&c%5!==n-1?null:e.jsxs("div",{className:"box stack",children:[e.jsxs("div",{className:"row",children:[e.jsxs("button",{className:"item fill",style:{padding:0},onClick:()=>t("selected",c),children:[v(i,c),e.jsx("b",{children:i})]}),b(i,c!==2)]}),e.jsx("button",{className:"item",style:{padding:0},onClick:()=>t("selected",c),children:e.jsx("small",{children:r[c]||"Ready to configure"})}),e.jsxs("div",{className:"between",children:[e.jsx("small",{children:c%2?"Built-in":"Yours"}),e.jsxs("small",{children:[38-c*3," runs"]})]})]},c))}),e.jsx("h3",{children:"Discover"}),e.jsx("div",{className:"grid",children:["PDF forms","Translate & localize","Slide deck","Invoice extraction","Inventory analysis","Move to tasks"].map(i=>e.jsxs("button",{className:"item box",disabled:l.includes(i),onClick:()=>t("added",[...a.added||[],i]),children:[l.includes(i)?e.jsx(L,{size:14}):e.jsx(q,{size:14})," ",i]},i))})]}),e.jsxs("aside",{className:"details stack",children:[e.jsxs("div",{className:"row",children:[v(o,d),e.jsx("b",{children:o})]}),e.jsx("p",{className:"sub",children:r[d]}),e.jsx("h3",{children:"Runs · Last two weeks"}),x(14,d%5),e.jsx("h3",{children:"When it steps in"}),e.jsx("textarea",{rows:4,"aria-label":"Instructions",value:a["text"+o]??r[d]??"",onChange:i=>t("text"+o,i.target.value)}),e.jsx("h3",{children:"Recent runs"}),e.jsx("p",{children:"Weekly update"}),e.jsx("p",{children:"Onboarding emails"})]}),a.nav&&e.jsx("div",{className:"pop",onClick:()=>t("nav",null),children:e.jsxs("div",{className:"box stack",onClick:i=>i.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:a.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>t("nav",null),children:e.jsx(k,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Fieldwork ·"," ",a.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>g({}),children:"Return to Skills"})]})}),a.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>y(null),children:[a.notice,e.jsx(k,{size:12})]})]})]})}_("b",Object.freeze(Object.defineProperty({__proto__:null,default:H},Symbol.toStringTag,{value:"Module"})));function B(){const[a,g]=N.useState({}),t=(s,l)=>g(o=>({...o,[s]:l})),y=s=>t("notice",s),h=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function v(s,l=0){const o=h[l%h.length];return e.jsx("span",{"aria-hidden":!0,className:"mark",style:{color:o,background:o+"21"},children:s.slice(0,1).toUpperCase()})}function b(s,l=0){return e.jsx("span",{className:"tag",style:{color:h[l%h.length]},children:s})}function f(s,l="tab"){return e.jsx("div",{className:"row wrap",style:{gap:2},children:s.split("|").map((o,r)=>e.jsx("button",{"aria-pressed":(a[l]||0)===r,className:(a[l]||0)===r?"active":"ghost",onClick:()=>t(l,r),children:o},o))})}const p=a.selected||0,x=a.tab||0,d=[..."Ingest pipeline|Client dashboard|Weekly update|Onboarding emails|Billing webhooks|API migration|Support triage|Launch post|Benchmark suite".split("|"),...a.added||[]],n=d[p];return e.jsxs("div",{className:"workspace-agent-tasks",children:[e.jsx("style",{children:`.workspace-agent-tasks{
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
}[data-theme=light] .workspace-agent-tasks{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:s=>{s.key==="Escape"&&g(l=>({...l,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(a.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>t("compact",!(a.compact??!1)),children:[e.jsx(C,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Fieldwork ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:a.navSearch||"",onChange:s=>t("navSearch",s.target.value)}),"Thread|Inbox|Tasks|Memory|Agents|Skills|#Workspace|Schedules|Activity|Usage|Permissions|Settings".split("|").map((s,l)=>{const o=[z,S,A,T,W,M,R][l%7];return s.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:s.slice(1)},s):s.toLowerCase().includes((a.navSearch||"").toLowerCase())?e.jsxs("button",{title:s,className:(a.nav||"Tasks")===s?"active":"ghost",onClick:()=>t("nav",s==="Tasks"?null:s),children:[e.jsx(o,{size:14}),e.jsx("span",{children:s})]},s):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>t("nav","Alex Morgan"),children:[e.jsx(I,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsxs("section",{className:"body ",children:[e.jsxs("div",{className:"bar",children:[e.jsx("b",{children:"Tasks"}),f("Active|Done"),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"primary",onClick:()=>t("dialog",!0),children:[e.jsx(q,{size:13}),"New task"]}),a.dialog&&e.jsx("div",{className:"pop",children:e.jsxs("form",{className:"box stack",onSubmit:s=>{s.preventDefault(),a.name?.trim()&&g(l=>({...l,added:[...l.added||[],l.name.trim()],selected:d.length,dialog:!1,name:"",query:"",tab:0}))},children:[e.jsx("h2",{children:"New task"}),e.jsx("input",{autoFocus:!0,"aria-label":"Name",placeholder:"Name",required:!0,value:a.name||"",onChange:s=>t("name",s.target.value)}),e.jsxs("div",{className:"between",children:[e.jsx("button",{type:"button",onClick:()=>t("dialog",!1),children:"Cancel"}),e.jsx("button",{className:"primary",children:"Create"})]})]})})]}),e.jsx("div",{className:"stack",children:d.map((s,l)=>x&&l%3===2?null:e.jsxs(U.Fragment,{children:[l%3===0&&e.jsx("div",{className:"soft",style:{padding:7,borderRadius:6},children:["Northwind","Platform","Studio"][l/3]||"New tasks"}),e.jsxs("button",{className:"item "+(p===l?"active":""),onClick:()=>t("selected",l),children:[e.jsx(O,{size:13,color:h[l%4]}),e.jsx("span",{children:s}),e.jsx("span",{className:"sub fill",children:["Picking a queue","Choosing an empty state","Ready to send","Writing the draft"][l%4]}),a[s]?b(a[s],2):l%2===0&&b("Needs you",3),e.jsxs("small",{children:[l+1,"h"]})]})]},l))})]}),e.jsxs("aside",{className:"details stack",children:[e.jsxs("div",{className:"row",children:[v(n,p),e.jsx("b",{children:n})]}),e.jsx("p",{className:"sub",children:"Process events in order, keep a copy for replay and handle bursts up to 20k a minute."}),e.jsx("h3",{children:"Needs you"}),e.jsx("p",{children:"Use a durable queue for the incoming events?"}),a[n]?b(a[n],2):e.jsxs("div",{className:"row",children:[e.jsx("button",{onClick:()=>t(n,"Rejected"),children:"Reject"}),e.jsxs("button",{className:"primary",onClick:()=>t(n,"Approved"),children:[e.jsx(L,{size:13}),"Approve"]})]}),e.jsx("h3",{children:"Steps"}),["Draft the exact schema","Load test at 20k a minute","Pick a queue","Deploy to staging"].map((s,l)=>e.jsxs("div",{className:"row",children:[l<2||a[n]==="Approved"?e.jsx(L,{size:13,color:"var(--blue)"}):e.jsx(O,{size:12})," ",s]},s)),e.jsx("h3",{children:"Artifacts"}),e.jsxs("div",{className:"row wrap",children:[b("ingest-design.md")," ",b("load-test-results.csv",2)," ",b("events.json",3)]})]}),a.nav&&e.jsx("div",{className:"pop",onClick:()=>t("nav",null),children:e.jsxs("div",{className:"box stack",onClick:s=>s.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:a.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>t("nav",null),children:e.jsx(k,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Fieldwork ·"," ",a.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>g({}),children:"Return to Tasks"})]})}),a.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>y(null),children:[a.notice,e.jsx(k,{size:12})]})]})]})}_("c",Object.freeze(Object.defineProperty({__proto__:null,default:B},Symbol.toStringTag,{value:"Module"})));function V(){const[a,g]=N.useState({}),t=(n,s)=>g(l=>({...l,[n]:s})),y=n=>t("notice",n),h=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function v(n,s=0){const l=h[s%h.length];return e.jsx("span",{"aria-hidden":!0,className:"mark",style:{color:l,background:l+"21"},children:n.slice(0,1).toUpperCase()})}function b(n,s=0){return e.jsx("span",{className:"tag",style:{color:h[s%h.length]},children:n})}function f(n,s=!1){let l=a[n]??s;return e.jsx("button",{type:"button",role:"switch","aria-checked":l,"aria-label":n,className:"toggle",onClick:()=>t(n,!l)})}function p(n,s){return e.jsx("select",{"aria-label":n,value:a[n]??s.split("|")[0],onChange:l=>t(n,l.target.value),children:s.split("|").map(l=>e.jsx("option",{children:l},l))})}function x(n="Ask anything…"){return e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"stack",children:(a.messages||[]).map((s,l)=>e.jsxs("div",{className:"stack",children:[e.jsx("div",{className:"box soft",style:{alignSelf:"end"},children:s}),e.jsx("p",{children:d(s)})]},l))}),e.jsxs("form",{className:"box stack",style:{marginTop:"auto"},onSubmit:s=>{s.preventDefault(),a.draft?.trim()&&g(l=>({...l,draft:"",messages:[...l.messages||[],l.draft.trim()]}))},children:[e.jsx("input",{style:{background:"transparent"},"aria-label":"Message",placeholder:n,value:a.draft||"",onChange:s=>t("draft",s.target.value)}),e.jsxs("div",{className:"row",children:[e.jsxs("button",{type:"button",className:"ghost",onClick:()=>t("tools",!a.tools),children:[e.jsx(q,{size:14})," ",a.tools?"Hide tools":"Request approval"]}),e.jsx("span",{className:"fill"}),p("Model","Auto|Sonnet|GPT"),e.jsx("button",{type:"submit","aria-label":"Send message",children:e.jsx(E,{size:14})})]}),a.tools&&e.jsxs("div",{className:"between",children:["Web search ",f("Web search",!0)," Read files"," ",f("Files")]})]})]})}a.selected,a.tab;const d=n=>"I’ve added “"+n+"” to the working notes. You can review the updated brief here.";return e.jsxs("div",{className:"workspace-agent-thread",children:[e.jsx("style",{children:`.workspace-agent-thread{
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
}[data-theme=light] .workspace-agent-thread{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:n=>{n.key==="Escape"&&g(s=>({...s,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(a.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>t("compact",!(a.compact??!1)),children:[e.jsx(C,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Fieldwork ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:a.navSearch||"",onChange:n=>t("navSearch",n.target.value)}),"Thread|Inbox|Tasks|Memory|Agents|Skills|#Workspace|Schedules|Activity|Usage|Permissions|Settings".split("|").map((n,s)=>{const l=[z,S,A,T,W,M,R][s%7];return n.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:n.slice(1)},n):n.toLowerCase().includes((a.navSearch||"").toLowerCase())?e.jsxs("button",{title:n,className:(a.nav||"Thread")===n?"active":"ghost",onClick:()=>t("nav",n==="Thread"?null:n),children:[e.jsx(l,{size:14}),e.jsx("span",{children:n})]},n):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>t("nav","Alex Morgan"),children:[e.jsx(I,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsx("section",{className:"body ",children:e.jsxs("div",{className:"stack",style:{margin:"0 auto",maxWidth:650,minHeight:"100%",padding:"2%"},children:[e.jsx("div",{className:"box soft",style:{alignSelf:"end",maxWidth:"80%"},children:"Morning, Northwind wants the ingest pipeline, the client dashboard and the weekly update. Keep the API migration moving too."}),e.jsxs("div",{className:"row",children:[e.jsx(F,{size:15,color:"var(--blue)"}),e.jsx("b",{children:"Assistant"})]}),e.jsx("p",{children:"I split it into four tasks and started them side by side. I’ll ask when a decision is needed."}),["Client dashboard","API migration"].map((n,s)=>e.jsxs("button",{className:"item box",onClick:()=>t(n,!a[n]),children:[v(n,s),n,e.jsx("span",{className:"fill"}),a[n]?"In progress · 3 steps complete":"Open"]},n)),e.jsx("div",{className:"box soft",style:{alignSelf:"end",maxWidth:"80%"},children:"How did the ingest load test go?"}),e.jsx("p",{children:"It passed at 20k events per minute. The p95 latency stayed under 100 ms."}),b("load-test-results.csv",2),x()]})}),a.nav&&e.jsx("div",{className:"pop",onClick:()=>t("nav",null),children:e.jsxs("div",{className:"box stack",onClick:n=>n.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:a.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>t("nav",null),children:e.jsx(k,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Fieldwork ·"," ",a.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>g({}),children:"Return to Thread"})]})}),a.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>y(null),children:[a.notice,e.jsx(k,{size:12})]})]})]})}_("d",Object.freeze(Object.defineProperty({__proto__:null,default:V},Symbol.toStringTag,{value:"Module"})));function X(){const[a,g]=N.useState({}),t=(o,r)=>g(i=>({...i,[o]:r})),y=o=>t("notice",o),h=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"],v=a.selected||0;a.tab;const b=[..."Ops agent|Web|Files|Notion|Stripe|Linear|Slack|Gmail".split("|"),...a.added||[]],f=b[v],p=[[50,66],[14,190],[38,190],[62,190],[86,190],[26,290],[50,290],[74,290]],x=[[0,1],[0,2],[0,3],[0,4],[0,5],[0,6],[0,7]],d=["7 connected tools","Search invoices","Read CSV","Update workspace","Read payments","Track open issues","Post to #billing","Send receipt"],n=["Needs you","Done","Done","Done","Done","Ready","Failed","Pending"],s=o=>a.running?"Running":a.done?"Done":a["fixed"+b[o]]?"Approved":n[o]||"Action",l=o=>["Done","Connected","Approved","Found","Traced","Action"].includes(s(o))?"var(--green)":["Needs you","Set up","Pending","Blocked","Failed"].includes(s(o))?"var(--orange)":s(o)==="Queued"?"var(--sub)":h[o%h.length];return e.jsxs("div",{className:"workspace-agent-tool-calls",children:[e.jsx("style",{children:`.workspace-agent-tool-calls{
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
}[data-theme=light] .workspace-agent-tool-calls{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:o=>{o.key==="Escape"&&g(r=>({...r,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(a.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>t("compact",!(a.compact??!1)),children:[e.jsx(C,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Northwind ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:a.navSearch||"",onChange:o=>t("navSearch",o.target.value)}),"Overview|Agents|Executions|Workflows|Runs|Workload|Guardrails|Releases".split("|").map((o,r)=>{const i=[z,S,A,T,W,M,R][r%7];return o.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:o.slice(1)},o):o.toLowerCase().includes((a.navSearch||"").toLowerCase())?e.jsxs("button",{title:o,className:(a.nav||"Tool Calls")===o?"active":"ghost",onClick:()=>t("nav",o==="Tool Calls"?null:o),children:[e.jsx(i,{size:14}),e.jsx("span",{children:o})]},o):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>t("nav","Alex Morgan"),children:[e.jsx(I,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsxs("section",{className:"body dots stack",children:[e.jsxs("div",{className:"between",children:[e.jsx("b",{children:"Ops agent"}),e.jsxs("div",{className:"row",children:[e.jsx("button",{"aria-label":"Zoom out",onClick:()=>t("zoom",Math.max(65,(a.zoom||100)-10)),children:"−"}),e.jsx("button",{"aria-label":"Zoom in",onClick:()=>t("zoom",Math.min(120,(a.zoom||100)+10)),children:"+"}),e.jsx("button",{className:"primary",onClick:()=>{t("running",!0),t("done",!1),setTimeout(()=>{t("running",!1),t("done",!0)},1800)},disabled:a.running,children:a.running?"Running…":"Run"})]})]}),e.jsx("div",{className:"canvas-scroll",children:e.jsxs("div",{className:"flow "+(a.running?"running":""),style:{width:"100%",minWidth:635,height:365,zoom:(a.zoom||100)/100},children:[e.jsx("svg",{viewBox:"0 0 1000 365",preserveAspectRatio:"none","aria-hidden":"true",children:x.map(([o,r])=>{const[i,c]=p[o],[u,w]=p[r],j=i*10,P=u*10,D=v===o||v===r,Y="M"+j+" "+c+" C"+j+" "+(c+w)/2+" "+P+" "+(c+w)/2+" "+P+" "+w;return e.jsx("path",{d:Y,fill:"none",stroke:a.done?"var(--green)":D?l(r):"var(--sub)",strokeOpacity:D?.75:.48,strokeWidth:D?1.6:1.15,vectorEffect:"non-scaling-stroke"},o+"-"+r)})}),b.map((o,r)=>e.jsxs("button",{"aria-pressed":v===r,className:"node",title:o+" · "+(a[o]||d[r]||"Configure this step"),style:{left:p[r][0]+"%",top:p[r][1],width:"21%"},onClick:()=>t("selected",r),children:[e.jsxs("div",{className:"row type",style:{color:l(r),gap:6},children:[e.jsx("span",{className:"led"}),s(r)]}),e.jsx("strong",{children:o}),e.jsx("small",{children:a[o]||d[r]||"Configure this step"})]},r))]})}),e.jsxs("div",{className:"trail stack",children:[e.jsxs("div",{className:"between",children:[e.jsx("b",{children:"Tool calls"}),e.jsxs("small",{children:[f," · ",s(v)]})]}),e.jsxs("div",{className:"row",children:[e.jsx("input",{className:"fill","aria-label":"Step instructions",placeholder:d[v]||"Step instructions",value:a[f]||"",onChange:o=>t(f,o.target.value)}),e.jsx("button",{onClick:()=>t("fixed"+f,!0),children:a["fixed"+f]?"Approved":"Approve"})]}),e.jsxs("div",{className:"between",children:[e.jsx("small",{children:"TIME"}),e.jsx("small",{children:"TOOL · INPUT"}),e.jsx("small",{children:"STATUS"})]}),b.slice(1).map((o,r)=>e.jsxs("button",{className:"item",onClick:()=>t("selected",r+1),children:[e.jsxs("small",{children:["09:4",8-r,":52"]}),e.jsx("b",{style:{width:"18%"},children:o}),e.jsx("span",{className:"fill sub",children:d[r+1]}),e.jsx("small",{style:{color:l(r+1)},children:s(r+1)})]},o))]})]}),a.nav&&e.jsx("div",{className:"pop",onClick:()=>t("nav",null),children:e.jsxs("div",{className:"box stack",onClick:o=>o.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:a.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>t("nav",null),children:e.jsx(k,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Northwind ·"," ",a.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>g({}),children:"Return to Tool Calls"})]})}),a.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>y(null),children:[a.notice,e.jsx(k,{size:12})]})]})]})}_("e",Object.freeze(Object.defineProperty({__proto__:null,default:X},Symbol.toStringTag,{value:"Module"})));function G(){const[a,g]=N.useState({}),t=(r,i)=>g(c=>({...c,[r]:i})),y=r=>t("notice",r),h=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function v(r,i=0){const c=h[i%h.length];return e.jsx("span",{"aria-hidden":!0,className:"mark",style:{color:c,background:c+"21"},children:r.slice(0,1).toUpperCase()})}function b(r,i=0){return e.jsx("div",{className:"rail",children:e.jsx("span",{style:{width:r+"%",background:h[i%h.length]}})})}function f(r,i="tab"){return e.jsx("div",{className:"row wrap",style:{gap:2},children:r.split("|").map((c,u)=>e.jsx("button",{"aria-pressed":(a[i]||0)===u,className:(a[i]||0)===u?"active":"ghost",onClick:()=>t(i,u),children:c},c))})}function p(r=22,i=0,c=80){return e.jsx("div",{className:"row",style:{height:c,alignItems:"end",gap:4},children:Array.from({length:r},(u,w)=>e.jsx("div",{className:"fill",style:{height:12+Math.abs(Math.sin(w*35+4)*50)+w*27/r+"%",background:h[i],opacity:w<r/2?.35:.85,borderRadius:2}},w))})}function x(r=1,i=165){return e.jsxs("svg",{width:"100%",height:i,viewBox:"0 0 600 180",preserveAspectRatio:"none",role:"img","aria-label":"Weekly trend",children:[[30,75,120,165].map(c=>e.jsx("path",{d:"M0 "+c+"H600",stroke:"var(--line)",strokeWidth:".7"},c)),Array.from({length:r},(c,u)=>{let w=Array.from({length:13},(j,P)=>[P*50,Math.min(170,Math.max(8,(r===1?148:46+u*27)-P*(r===1?9:1.7)+Math.sin(P*.84+u*2)*12+Math.cos(P*2.1)*5+(a.tab||0)*Math.cos(P)*8))].join(",")).join(" ");return e.jsxs("g",{children:[e.jsx("polygon",{points:"0,180 "+w+" 600,180",fill:h[u],opacity:r===1?.08:.025}),e.jsx("polyline",{points:w,stroke:h[u],strokeWidth:"1.55",fill:"none"})]},u)})]})}function d(r){return e.jsx("div",{className:"grid",style:{"--unit":"110px"},children:r.split("|").map((i,c)=>{let[u,w,j]=i.split(":");return e.jsxs("div",{className:"box",children:[e.jsx("small",{children:u}),e.jsxs("div",{className:"row wrap",children:[e.jsx("h2",{children:w}),e.jsx("small",{style:{color:j?.startsWith("-")?"var(--red)":"var(--green)"},children:j})]})]},u)})})}const n=a.selected||0,s=a.tab||0,l=[..."Northwind|Platform|Evals|Internal".split("|"),...a.added||[]],o=l[n];return e.jsxs("div",{className:"workspace-agent-usage",children:[e.jsx("style",{children:`.workspace-agent-usage{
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
}[data-theme=light] .workspace-agent-usage{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:r=>{r.key==="Escape"&&g(i=>({...i,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(a.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>t("compact",!(a.compact??!1)),children:[e.jsx(C,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Fieldwork ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:a.navSearch||"",onChange:r=>t("navSearch",r.target.value)}),"Thread|Inbox|Tasks|Memory|Agents|Skills|#Workspace|Schedules|Activity|Usage|Permissions|Settings".split("|").map((r,i)=>{const c=[z,S,A,T,W,M,R][i%7];return r.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:r.slice(1)},r):r.toLowerCase().includes((a.navSearch||"").toLowerCase())?e.jsxs("button",{title:r,className:(a.nav||"Usage")===r?"active":"ghost",onClick:()=>t("nav",r==="Usage"?null:r),children:[e.jsx(c,{size:14}),e.jsx("span",{children:r})]},r):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>t("nav","Alex Morgan"),children:[e.jsx(I,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsxs("section",{className:"body ",children:[e.jsx("div",{className:"bar",children:e.jsx("b",{children:"Usage · November"})}),e.jsxs("div",{className:"stack center",children:[e.jsxs("div",{className:"box fill",children:[e.jsx("small",{children:"Spent in November"}),e.jsx("h1",{children:"€270.88"}),x(1,150),e.jsxs("div",{className:"between",children:[e.jsx("small",{children:"Nov 1"}),e.jsx("small",{children:"Today"})]}),d("Tasks:158|Runs:1,248|Per task:€1.46|Tokens:46.3M")]}),e.jsxs("div",{className:"between",children:[e.jsx("h3",{children:"Where it went"}),f("Projects|Models")]}),e.jsx("div",{className:"list",children:(s?["Sonnet","Opus","GPT-6","Gemini"]:l).map((r,i)=>e.jsxs("button",{className:"item "+(a.selected===i?"active":""),onClick:()=>{t("selected",i)},children:[v(r,i),e.jsx("span",{className:"fill",children:r}),e.jsx("div",{className:"fill",children:b(91-i*13,i)}),"€",[118.82,82.18,46.3,23.6][i]]},r))})]})]}),e.jsxs("aside",{className:"details stack",children:[e.jsxs("div",{className:"row",children:[v(o,n),e.jsx("b",{children:o})]}),e.jsxs("h1",{children:["€",[118.82,82.18,46.3,23.6][n]]}),p(27,3),e.jsx("h3",{children:"What cost the most"}),["Competitor scan","Ingest pipeline","Client dashboard","Weekly update"].map((r,i)=>e.jsxs("div",{className:"between",children:[r,e.jsxs("b",{children:["€",31-i*6,".20"]})]},r))]}),a.nav&&e.jsx("div",{className:"pop",onClick:()=>t("nav",null),children:e.jsxs("div",{className:"box stack",onClick:r=>r.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:a.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>t("nav",null),children:e.jsx(k,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Fieldwork ·"," ",a.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>g({}),children:"Return to Usage"})]})}),a.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>y(null),children:[a.notice,e.jsx(k,{size:12})]})]})]})}_("f",Object.freeze(Object.defineProperty({__proto__:null,default:G},Symbol.toStringTag,{value:"Module"})));function K(){const[a,g]=N.useState({}),t=(d,n)=>g(s=>({...s,[d]:n})),y=d=>t("notice",d),h=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function v(d,n=0){const s=h[n%h.length];return e.jsx("span",{"aria-hidden":!0,className:"mark",style:{color:s,background:s+"21"},children:d.slice(0,1).toUpperCase()})}function b(d,n=0){return e.jsx("div",{className:"rail",children:e.jsx("span",{style:{width:d+"%",background:h[n%h.length]}})})}function f(d=36){return e.jsx("div",{className:"grid",style:{gridTemplateColumns:"repeat("+d+",1fr)",gap:3},children:Array.from({length:d*7},(n,s)=>e.jsx("div",{title:"Activity · "+s*73%95+"%",style:{aspectRatio:"1.08",borderRadius:2,background:"#1396fe",opacity:.12+Math.abs(Math.cos(s*22.2)*Math.sin(s%d*3/d))*.87}},s))})}function p(d){return e.jsx("div",{className:"grid",style:{"--unit":"110px"},children:d.split("|").map((n,s)=>{let[l,o,r]=n.split(":");return e.jsxs("div",{className:"box",children:[e.jsx("small",{children:l}),e.jsxs("div",{className:"row wrap",children:[e.jsx("h2",{children:o}),e.jsx("small",{style:{color:r?.startsWith("-")?"var(--red)":"var(--green)"},children:r})]})]},l)})})}a.selected,a.tab;const x=[..."Support agent|Research agent|Code reviewer|Triage agent|Billing agent|Report writer".split("|"),...a.added||[]];return e.jsxs("div",{className:"workspace-agent-workload",children:[e.jsx("style",{children:`.workspace-agent-workload{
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
}[data-theme=light] .workspace-agent-workload{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:d=>{d.key==="Escape"&&g(n=>({...n,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(a.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>t("compact",!(a.compact??!1)),children:[e.jsx(C,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Northwind ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:a.navSearch||"",onChange:d=>t("navSearch",d.target.value)}),"Overview|Agents|Executions|Workflows|Runs|Workload|Guardrails|Releases".split("|").map((d,n)=>{const s=[z,S,A,T,W,M,R][n%7];return d.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:d.slice(1)},d):d.toLowerCase().includes((a.navSearch||"").toLowerCase())?e.jsxs("button",{title:d,className:(a.nav||"Workload")===d?"active":"ghost",onClick:()=>t("nav",d==="Workload"?null:d),children:[e.jsx(s,{size:14}),e.jsx("span",{children:d})]},d):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>t("nav","Alex Morgan"),children:[e.jsx(I,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsxs("section",{className:"body ",children:[e.jsx("div",{className:"bar",children:e.jsx("b",{children:"Workload"})}),e.jsxs("div",{className:"stack center",children:[p("Runs:1,935:+12%|Busiest hour:12:00|Longest wait:4m 04s"),e.jsx("h3",{children:"Activity"}),e.jsxs("div",{className:"box",children:[f(48),e.jsx("div",{className:"between",children:"00:00　06:00　12:00　18:00"})]}),e.jsx("div",{className:"between",children:e.jsx("h3",{children:"Agents"})}),e.jsx("div",{className:"list",children:x.map((d,n)=>e.jsxs("button",{className:"item "+(a.selected===n?"active":""),onClick:()=>{t("selected",n),y(d+" · "+(80-n*9)+" runs in this period")},children:[v(d,n),e.jsx("span",{className:"fill",children:d}),e.jsx("div",{className:"fill",children:b(91-n*13,n)}),81-n*13,"% · ",780-n*117," runs"]},d))})]})]}),a.nav&&e.jsx("div",{className:"pop",onClick:()=>t("nav",null),children:e.jsxs("div",{className:"box stack",onClick:d=>d.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:a.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>t("nav",null),children:e.jsx(k,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Northwind ·"," ",a.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>g({}),children:"Return to Workload"})]})}),a.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>y(null),children:[a.notice,e.jsx(k,{size:12})]})]})]})}_("g",Object.freeze(Object.defineProperty({__proto__:null,default:K},Symbol.toStringTag,{value:"Module"})))})}}));
