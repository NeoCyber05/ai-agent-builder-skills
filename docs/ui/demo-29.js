System.register(["./runtime.js"],(function(P,ee){"use strict";var y,e,N,C,z,S,A,R,M,W,I,q,w,T,_,H,Q;return{setters:[u=>{y=u.r,e=u.j,N=u.g,C=u.L,z=u.I,S=u.h,A=u.F,R=u.U,M=u.S,W=u.C,I=u.i,q=u.p,w=u.X,T=u.l,_=u.A,H=u.k,Q=u.m}],execute:(function(){function u(){const[a,d]=y.useState({}),n=(r,h)=>d(t=>({...t,[r]:h})),m=r=>n("notice",r);function g(r,h=!1){let t=a[r]??h;return e.jsx("button",{type:"button",role:"switch","aria-checked":t,"aria-label":r,className:"toggle",onClick:()=>n(r,!t)})}function f(r,h){return e.jsx("select",{"aria-label":r,value:a[r]??h.split("|")[0],onChange:t=>n(r,t.target.value),children:h.split("|").map(t=>e.jsx("option",{children:t},t))})}function k(r="Ask anything…"){return e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"stack",children:(a.messages||[]).map((h,t)=>e.jsxs("div",{className:"stack",children:[e.jsx("div",{className:"box soft",style:{alignSelf:"end"},children:h}),e.jsx("p",{children:j(h)})]},t))}),e.jsxs("form",{className:"box stack",style:{marginTop:"auto"},onSubmit:h=>{h.preventDefault(),a.draft?.trim()&&d(t=>({...t,draft:"",messages:[...t.messages||[],t.draft.trim()]}))},children:[e.jsx("input",{style:{background:"transparent"},"aria-label":"Message",placeholder:r,value:a.draft||"",onChange:h=>n("draft",h.target.value)}),e.jsxs("div",{className:"row",children:[e.jsxs("button",{type:"button",className:"ghost",onClick:()=>n("tools",!a.tools),children:[e.jsx(T,{size:14})," ",a.tools?"Hide tools":"Request approval"]}),e.jsx("span",{className:"fill"}),f("Model","Auto|Sonnet|GPT"),e.jsx("button",{type:"submit","aria-label":"Send message",children:e.jsx(_,{size:14})})]}),a.tools&&e.jsxs("div",{className:"between",children:["Web search ",g("Web search",!0)," Read files"," ",g("Files")]})]})]})}a.selected,a.tab;const j=r=>"I’ve added “"+r+"” to the working notes. You can review the updated brief here.";return e.jsxs("div",{className:"workspace-agent-chat-progress",children:[e.jsx("style",{children:`.workspace-agent-chat-progress{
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
}[data-theme=light] .workspace-agent-chat-progress{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:r=>{r.key==="Escape"&&d(h=>({...h,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(a.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>n("compact",!(a.compact??!1)),children:[e.jsx(N,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Acme ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:a.navSearch||"",onChange:r=>n("navSearch",r.target.value)}),"New chat|Folders|Integrations|#Projects|Q3 Campaign|Brand assets|Hiring|Research".split("|").map((r,h)=>{const t=[C,z,S,A,R,M,W][h%7];return r.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:r.slice(1)},r):r.toLowerCase().includes((a.navSearch||"").toLowerCase())?e.jsxs("button",{title:r,className:(a.nav||"New chat")===r?"active":"ghost",onClick:()=>n("nav",r==="New chat"?null:r),children:[e.jsx(t,{size:14}),e.jsx("span",{children:r})]},r):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>n("nav","Alex Morgan"),children:[e.jsx(I,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsx("section",{className:"body ",children:e.jsxs("div",{className:"stack",style:{margin:"0 auto",maxWidth:650,minHeight:"100%",padding:"2%"},children:[e.jsx("div",{className:"box soft",style:{alignSelf:"end",maxWidth:"80%"},children:"Can you automate the follow-up after our sales calls? The notes are in Notion, the team list is in Drive."}),e.jsxs("div",{className:"row",children:[e.jsx(q,{size:15,color:"var(--blue)"}),e.jsx("b",{children:"Assistant"})]}),e.jsx("p",{children:"I read your last twelve call notes. The notes are in a Notion database and every owner has a matching entry in Drive."}),e.jsx("div",{className:"box",children:"↗ drive.read_file　Team Directory"}),e.jsx("b",{children:"What happens after each call"}),e.jsxs("p",{children:["① Read each call note",e.jsx("br",{}),"② Match the owner to a team email",e.jsx("br",{}),"③ Send a follow-up with the next steps"]}),e.jsx("div",{className:"box soft",style:{alignSelf:"end",maxWidth:"80%"},children:"How do you match the names?"}),e.jsx("p",{children:"I matched the person field against the directory by email."}),k()]})}),e.jsxs("aside",{className:"details stack",children:[e.jsx("b",{children:"Progress"}),e.jsx("p",{children:"3 steps"}),["Draft team email","Find owners in Drive","Prepare follow-up"].map(r=>e.jsxs("div",{className:"between",children:[r,g(r,!0)]},r)),e.jsx("h3",{children:"Outputs"}),["Northwind follow-up","Team Directory","Offer template","call-notes.md"].map(r=>e.jsx("button",{className:"item",onClick:()=>m(r+" · Ready for review"),children:r},r)),e.jsx("h3",{children:"Used in this session"}),e.jsxs("small",{children:["Uploads · 1",e.jsx("br",{}),"Connected apps · 3",e.jsx("br",{}),"Web search · 2 pages"]})]}),a.nav&&e.jsx("div",{className:"pop",onClick:()=>n("nav",null),children:e.jsxs("div",{className:"box stack",onClick:r=>r.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:a.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>n("nav",null),children:e.jsx(w,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Acme ·"," ",a.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>d({}),children:"Return to New chat"})]})}),a.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>m(null),children:[a.notice,e.jsx(w,{size:12})]})]})]})}P("a",Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})));function G(){const[a,d]=y.useState({}),n=(t,i)=>d(s=>({...s,[t]:i})),m=t=>n("notice",t);function g(t,i=!1){let s=a[t]??i;return e.jsx("button",{type:"button",role:"switch","aria-checked":s,"aria-label":t,className:"toggle",onClick:()=>n(t,!s)})}function f(t,i="tab"){return e.jsx("div",{className:"row wrap",style:{gap:2},children:t.split("|").map((s,l)=>e.jsx("button",{"aria-pressed":(a[i]||0)===l,className:(a[i]||0)===l?"active":"ghost",onClick:()=>n(i,l),children:s},s))})}function k(t,i){return e.jsx("select",{"aria-label":t,value:a[t]??i.split("|")[0],onChange:s=>n(t,s.target.value),children:i.split("|").map(s=>e.jsx("option",{children:s},s))})}function j(t="Ask anything…"){return e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"stack",children:(a.messages||[]).map((i,s)=>e.jsxs("div",{className:"stack",children:[e.jsx("div",{className:"box soft",style:{alignSelf:"end"},children:i}),e.jsx("p",{children:h(i)})]},s))}),e.jsxs("form",{className:"box stack",style:{marginTop:"auto"},onSubmit:i=>{i.preventDefault(),a.draft?.trim()&&d(s=>({...s,draft:"",messages:[...s.messages||[],s.draft.trim()]}))},children:[e.jsx("input",{style:{background:"transparent"},"aria-label":"Message",placeholder:t,value:a.draft||"",onChange:i=>n("draft",i.target.value)}),e.jsxs("div",{className:"row",children:[e.jsxs("button",{type:"button",className:"ghost",onClick:()=>n("tools",!a.tools),children:[e.jsx(T,{size:14})," ",a.tools?"Hide tools":"Request approval"]}),e.jsx("span",{className:"fill"}),k("Model","Auto|Sonnet|GPT"),e.jsx("button",{type:"submit","aria-label":"Send message",children:e.jsx(_,{size:14})})]}),a.tools&&e.jsxs("div",{className:"between",children:["Web search ",g("Web search",!0)," Read files"," ",g("Files")]})]})]})}a.selected;const r=a.tab||0,h=t=>"I’ve added “"+t+"” to the working notes. You can review the updated brief here.";return e.jsxs("div",{className:"workspace-agent-chat-rail",children:[e.jsx("style",{children:`.workspace-agent-chat-rail{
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
& .details{width:35%}}[data-theme=light] .workspace-agent-chat-rail{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:t=>{t.key==="Escape"&&d(i=>({...i,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(a.compact??!0?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>n("compact",!(a.compact??!0)),children:[e.jsx(N,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Acme ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:a.navSearch||"",onChange:t=>n("navSearch",t.target.value)}),"New chat|Folders|Integrations|#Projects|Q3 Campaign|Brand assets|Hiring|Research".split("|").map((t,i)=>{const s=[C,z,S,A,R,M,W][i%7];return t.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:t.slice(1)},t):t.toLowerCase().includes((a.navSearch||"").toLowerCase())?e.jsxs("button",{title:t,className:(a.nav||"New chat")===t?"active":"ghost",onClick:()=>n("nav",t==="New chat"?null:t),children:[e.jsx(s,{size:14}),e.jsx("span",{children:t})]},t):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>n("nav","Alex Morgan"),children:[e.jsx(I,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsx("section",{className:"body ",children:e.jsxs("div",{className:"stack",style:{margin:"0 auto",maxWidth:650,minHeight:"100%",padding:"2%"},children:[e.jsx("div",{className:"box soft",style:{alignSelf:"end",maxWidth:"80%"},children:"What’s the best fabric for a summer overshirt, linen, cotton or a blend?"}),e.jsxs("div",{className:"row",children:[e.jsx(q,{size:15,color:"var(--blue)"}),e.jsx("b",{children:"Assistant"})]}),e.jsx("p",{children:"Linen breathes best. A linen and cotton blend keeps most of the coolness while creasing less. I put the comparisons in a sheet."}),e.jsx("div",{className:"box soft",style:{alignSelf:"end",maxWidth:"80%"},children:"Which weight works best over a T-shirt?"}),e.jsx("p",{children:"Choose a linen blend around 180–200 gsm. It drapes cleanly without feeling heavy."}),j()]})}),e.jsxs("aside",{className:"details stack",children:[e.jsx("b",{children:"fabric-comparison.csv"}),e.jsx("div",{className:"row",children:f("Comparison|Sources")}),r?e.jsxs("p",{children:["Fabric guide · Summer weaves",e.jsx("br",{}),"Textile glossary · Linen"]}):e.jsx("div",{className:"wide",children:e.jsx("table",{style:{width:"100%",borderCollapse:"collapse"},children:e.jsx("tbody",{children:["Fabric|Weight|Breathes|Creases","Linen|150|Best|A lot","Blend|180|Very well|Some","Cotton|190|Well|A little","Poplin|130|Very well|Moderate"].map(t=>e.jsx("tr",{children:t.split("|").map(i=>e.jsx("td",{style:{padding:8,border:"1px solid var(--line)"},contentEditable:!0,suppressContentEditableWarning:!0,children:i},i))},t))})})})]}),a.nav&&e.jsx("div",{className:"pop",onClick:()=>n("nav",null),children:e.jsxs("div",{className:"box stack",onClick:t=>t.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:a.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>n("nav",null),children:e.jsx(w,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Acme ·"," ",a.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>d({}),children:"Return to New chat"})]})}),a.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>m(null),children:[a.notice,e.jsx(w,{size:12})]})]})]})}P("b",Object.freeze(Object.defineProperty({__proto__:null,default:G},Symbol.toStringTag,{value:"Module"})));function K(){const[a,d]=y.useState({}),n=(t,i)=>d(s=>({...s,[t]:i})),m=t=>n("notice",t);function g(t,i=!1){let s=a[t]??i;return e.jsx("button",{type:"button",role:"switch","aria-checked":s,"aria-label":t,className:"toggle",onClick:()=>n(t,!s)})}function f(t,i="tab"){return e.jsx("div",{className:"row wrap",style:{gap:2},children:t.split("|").map((s,l)=>e.jsx("button",{"aria-pressed":(a[i]||0)===l,className:(a[i]||0)===l?"active":"ghost",onClick:()=>n(i,l),children:s},s))})}function k(t,i){return e.jsx("select",{"aria-label":t,value:a[t]??i.split("|")[0],onChange:s=>n(t,s.target.value),children:i.split("|").map(s=>e.jsx("option",{children:s},s))})}function j(t="Ask anything…"){return e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"stack",children:(a.messages||[]).map((i,s)=>e.jsxs("div",{className:"stack",children:[e.jsx("div",{className:"box soft",style:{alignSelf:"end"},children:i}),e.jsx("p",{children:h(i)})]},s))}),e.jsxs("form",{className:"box stack",style:{marginTop:"auto"},onSubmit:i=>{i.preventDefault(),a.draft?.trim()&&d(s=>({...s,draft:"",messages:[...s.messages||[],s.draft.trim()]}))},children:[e.jsx("input",{style:{background:"transparent"},"aria-label":"Message",placeholder:t,value:a.draft||"",onChange:i=>n("draft",i.target.value)}),e.jsxs("div",{className:"row",children:[e.jsxs("button",{type:"button",className:"ghost",onClick:()=>n("tools",!a.tools),children:[e.jsx(T,{size:14})," ",a.tools?"Hide tools":"Request approval"]}),e.jsx("span",{className:"fill"}),k("Model","Auto|Sonnet|GPT"),e.jsx("button",{type:"submit","aria-label":"Send message",children:e.jsx(_,{size:14})})]}),a.tools&&e.jsxs("div",{className:"between",children:["Web search ",g("Web search",!0)," Read files"," ",g("Files")]})]})]})}a.selected;const r=a.tab||0,h=t=>"I’ve added “"+t+"” to the working notes. You can review the updated brief here.";return e.jsxs("div",{className:"workspace-agent-chat",children:[e.jsx("style",{children:`.workspace-agent-chat{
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
}[data-theme=light] .workspace-agent-chat{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:t=>{t.key==="Escape"&&d(i=>({...i,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(a.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>n("compact",!(a.compact??!1)),children:[e.jsx(N,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Acme ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:a.navSearch||"",onChange:t=>n("navSearch",t.target.value)}),"New chat|Folders|Integrations|#Projects|Q3 Campaign|Brand assets|Hiring|Research".split("|").map((t,i)=>{const s=[C,z,S,A,R,M,W][i%7];return t.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:t.slice(1)},t):t.toLowerCase().includes((a.navSearch||"").toLowerCase())?e.jsxs("button",{title:t,className:(a.nav||"New chat")===t?"active":"ghost",onClick:()=>n("nav",t==="New chat"?null:t),children:[e.jsx(s,{size:14}),e.jsx("span",{children:t})]},t):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>n("nav","Alex Morgan"),children:[e.jsx(I,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsx("section",{className:"body ",children:e.jsxs("div",{className:"stack",style:{margin:"0 auto",maxWidth:650,minHeight:"100%",padding:"2%"},children:[e.jsx("div",{className:"box soft",style:{alignSelf:"end",maxWidth:"80%"},children:"Design-driven"}),e.jsxs("div",{className:"row",children:[e.jsx(q,{size:15,color:"var(--blue)"}),e.jsx("b",{children:"Assistant"})]}),e.jsx("p",{children:"I’ll pull your bestseller first, then line up the creative generation. The Linen Overshirt leads this month."}),f("Campaign manager|Brand research|Creative pipeline"),e.jsx("p",{children:["I’ll coordinate the launch and channels.","I’ll gather past launch themes.","I’ll prepare variations for review."][r]}),j()]})}),e.jsxs("aside",{className:"details stack",children:[e.jsx("b",{children:"Brief"}),f("Brief|Assets|Activity"),e.jsx("h2",{children:"Linen Overshirt"}),e.jsx("p",{children:["Lightweight linen with relaxed tailoring","8 photos and 2 videos","Product imported from Shopify"][r]}),e.jsx("h3",{children:"Channels"}),["Instagram","TikTok","Facebook"].map(t=>e.jsxs("div",{className:"between",children:[t,g(t,!0)]},t)),e.jsx("h3",{children:"Palette"}),e.jsx("div",{className:"row",children:["#dbc79e","#9f9844","#fff","#24272c"].map(t=>e.jsx("div",{className:"mark",style:{background:t}},t))}),e.jsx("button",{className:"primary",onClick:()=>m("Ad draft created"),children:"Generate ads"})]}),a.nav&&e.jsx("div",{className:"pop",onClick:()=>n("nav",null),children:e.jsxs("div",{className:"box stack",onClick:t=>t.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:a.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>n("nav",null),children:e.jsx(w,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Acme ·"," ",a.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>d({}),children:"Return to New chat"})]})}),a.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>m(null),children:[a.notice,e.jsx(w,{size:12})]})]})]})}P("c",Object.freeze(Object.defineProperty({__proto__:null,default:K},Symbol.toStringTag,{value:"Module"})));function U(){const[a,d]=y.useState({}),n=(i,s)=>d(l=>({...l,[i]:s})),m=i=>n("notice",i),g=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function f(i,s=0){return e.jsx("span",{className:"tag",style:{color:g[s%g.length]},children:i})}function k(i,s=0){return e.jsx("div",{className:"rail",children:e.jsx("span",{style:{width:i+"%",background:g[s%g.length]}})})}function j(i){return e.jsx("div",{className:"grid",style:{"--unit":"110px"},children:i.split("|").map((s,l)=>{let[x,p,v]=s.split(":");return e.jsxs("div",{className:"box",children:[e.jsx("small",{children:x}),e.jsxs("div",{className:"row wrap",children:[e.jsx("h2",{children:p}),e.jsx("small",{style:{color:v?.startsWith("-")?"var(--red)":"var(--green)"},children:v})]})]},x)})})}const r=a.selected||0;a.tab;const h=[..."Pull Q3 revenue and churn|Read last quarter’s board memo|Update the memo draft|Send the draft to Maya|Book a review".split("|"),...a.added||[]],t=h[r];return e.jsxs("div",{className:"workspace-agent-run",children:[e.jsx("style",{children:`.workspace-agent-run{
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
}[data-theme=light] .workspace-agent-run{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:i=>{i.key==="Escape"&&d(s=>({...s,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(a.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>n("compact",!(a.compact??!1)),children:[e.jsx(N,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Acme ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:a.navSearch||"",onChange:i=>n("navSearch",i.target.value)}),"New chat|Folders|Integrations|#Projects|Q3 Campaign|Brand assets|Hiring|Research".split("|").map((i,s)=>{const l=[C,z,S,A,R,M,W][s%7];return i.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:i.slice(1)},i):i.toLowerCase().includes((a.navSearch||"").toLowerCase())?e.jsxs("button",{title:i,className:(a.nav||"Run")===i?"active":"ghost",onClick:()=>n("nav",i==="Run"?null:i),children:[e.jsx(l,{size:14}),e.jsx("span",{children:i})]},i):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>n("nav","Alex Morgan"),children:[e.jsx(I,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsxs("section",{className:"body stack",children:[e.jsx("h1",{children:"Prepare the Q3 board update"}),k((r+1)*20),j("Steps:5|Tool calls:8|Time:04m|Cost:$0.14"),e.jsxs("div",{className:"box stack",children:[e.jsx("h3",{children:"Plan"}),h.map((i,s)=>e.jsxs("button",{className:"item",onClick:()=>n("selected",s),children:[s<=r?e.jsx(H,{size:14}):e.jsx(Q,{size:14}),i]},i))]}),e.jsx("h3",{children:"Activity"}),e.jsx("p",{children:t}),e.jsx("small",{children:"Read Q3 numbers from Stripe and Drive"})]}),e.jsxs("aside",{className:"details stack",children:[" ",e.jsx("b",{children:"Draft"}),e.jsx("p",{children:"Revenue grew 16% this quarter. Churn improved to 2.1%, led by gains in enterprise accounts."}),a[t]?f(a[t],2):e.jsxs("div",{className:"row",children:[e.jsx("button",{onClick:()=>n(t,"Rejected"),children:"Reject"}),e.jsxs("button",{className:"primary",onClick:()=>n(t,"Approved"),children:[e.jsx(H,{size:13}),"Approve"]})]}),e.jsx("h3",{children:"Files"}),e.jsx("p",{children:"board-memo.md"}),e.jsx("p",{children:"q3-revenue.csv"})]}),a.nav&&e.jsx("div",{className:"pop",onClick:()=>n("nav",null),children:e.jsxs("div",{className:"box stack",onClick:i=>i.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:a.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>n("nav",null),children:e.jsx(w,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Acme ·"," ",a.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>d({}),children:"Return to Run"})]})}),a.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>m(null),children:[a.notice,e.jsx(w,{size:12})]})]})]})}P("d",Object.freeze(Object.defineProperty({__proto__:null,default:U},Symbol.toStringTag,{value:"Module"})));function V(){const[a,d]=y.useState({}),n=(o,c)=>d(b=>({...b,[o]:c})),m=o=>n("notice",o),g=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function f(o,c=!1){let b=a[o]??c;return e.jsx("button",{type:"button",role:"switch","aria-checked":b,"aria-label":o,className:"toggle",onClick:()=>n(o,!b)})}function k(o,c){return e.jsx("select",{"aria-label":o,value:a[o]??c.split("|")[0],onChange:b=>n(o,b.target.value),children:c.split("|").map(b=>e.jsx("option",{children:b},b))})}function j(o="Ask anything…"){return e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"stack",children:(a.messages||[]).map((c,b)=>e.jsxs("div",{className:"stack",children:[e.jsx("div",{className:"box soft",style:{alignSelf:"end"},children:c}),e.jsx("p",{children:F(c)})]},b))}),e.jsxs("form",{className:"box stack",style:{marginTop:"auto"},onSubmit:c=>{c.preventDefault(),a.draft?.trim()&&d(b=>({...b,draft:"",messages:[...b.messages||[],b.draft.trim()]}))},children:[e.jsx("input",{style:{background:"transparent"},"aria-label":"Message",placeholder:o,value:a.draft||"",onChange:c=>n("draft",c.target.value)}),e.jsxs("div",{className:"row",children:[e.jsxs("button",{type:"button",className:"ghost",onClick:()=>n("tools",!a.tools),children:[e.jsx(T,{size:14})," ",a.tools?"Hide tools":"Request approval"]}),e.jsx("span",{className:"fill"}),k("Model","Auto|Sonnet|GPT"),e.jsx("button",{type:"submit","aria-label":"Send message",children:e.jsx(_,{size:14})})]}),a.tools&&e.jsxs("div",{className:"between",children:["Web search ",f("Web search",!0)," Read files"," ",f("Files")]})]})]})}const r=a.selected||0;a.tab;const h=[..."Orchestrator|Research|Analyst|Writer|Publisher".split("|"),...a.added||[]],t=h[r],i=[[50,90],[13,243],[38,243],[62,243],[87,243]],s=[[0,1],[0,2],[0,3],[0,4]],l=["Coordinate Q4 report","Import HubSpot deals","Build growth charts","Write board memo","Deliver board packet"],x=["Running","Needs you","Queued","Queued","Queued"],p=o=>a.running?"Running":a.done?"Done":a["fixed"+h[o]]?"Approved":o===1&&a.connected?"Connected":x[o]||"Action",v=o=>["Done","Connected","Approved","Found","Traced","Action"].includes(p(o))?"var(--green)":["Needs you","Set up","Pending","Blocked","Failed"].includes(p(o))?"var(--orange)":p(o)==="Queued"?"var(--sub)":g[o%g.length],F=o=>"I’ve added “"+o+"” to the working notes. You can review the updated brief here.";return e.jsxs("div",{className:"workspace-ai-chat-agents",children:[e.jsx("style",{children:`.workspace-ai-chat-agents{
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
}[data-theme=light] .workspace-ai-chat-agents{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:o=>{o.key==="Escape"&&d(c=>({...c,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(a.compact??!0?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>n("compact",!(a.compact??!0)),children:[e.jsx(N,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Acme ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:a.navSearch||"",onChange:o=>n("navSearch",o.target.value)}),"New chat|Folders|Integrations|#Projects|Q3 Campaign|Brand assets|Hiring|Research".split("|").map((o,c)=>{const b=[C,z,S,A,R,M,W][c%7];return o.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:o.slice(1)},o):o.toLowerCase().includes((a.navSearch||"").toLowerCase())?e.jsxs("button",{title:o,className:(a.nav||"Agent Run")===o?"active":"ghost",onClick:()=>n("nav",o==="Agent Run"?null:o),children:[e.jsx(b,{size:14}),e.jsx("span",{children:o})]},o):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>n("nav","Alex Morgan"),children:[e.jsx(I,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsxs("section",{className:"body dots stack",children:[e.jsxs("div",{className:"between",children:[e.jsx("b",{children:"Prepare the Q4 board report"}),e.jsxs("div",{className:"row",children:[e.jsx("button",{"aria-label":"Zoom out",onClick:()=>n("zoom",Math.max(65,(a.zoom||100)-10)),children:"−"}),e.jsx("button",{"aria-label":"Zoom in",onClick:()=>n("zoom",Math.min(120,(a.zoom||100)+10)),children:"+"}),e.jsx("button",{className:"primary",onClick:()=>{n("running",!0),n("done",!1),setTimeout(()=>{n("running",!1),n("done",!0)},1800)},disabled:a.running,children:a.running?"Running…":"Run"})]})]}),e.jsx("div",{className:"canvas-scroll",children:e.jsxs("div",{className:"flow "+(a.running?"running":""),style:{width:"100%",minWidth:610,height:390,zoom:(a.zoom||100)/100},children:[e.jsx("svg",{viewBox:"0 0 1000 390",preserveAspectRatio:"none","aria-hidden":"true",children:s.map(([o,c])=>{const[b,D]=i[o],[Z,O]=i[c],B=b*10,E=Z*10,L=r===o||r===c,J="M"+B+" "+D+" C"+B+" "+(D+O)/2+" "+E+" "+(D+O)/2+" "+E+" "+O;return e.jsx("path",{d:J,fill:"none",stroke:a.done?"var(--green)":L?v(c):"var(--sub)",strokeOpacity:L?.75:.48,strokeWidth:L?1.6:1.15,vectorEffect:"non-scaling-stroke"},o+"-"+c)})}),h.map((o,c)=>e.jsxs("button",{"aria-pressed":r===c,className:"node",title:o+" · "+(a[o]||l[c]||"Configure this step"),style:{left:i[c][0]+"%",top:i[c][1],width:"23%"},onClick:()=>n("selected",c),children:[e.jsxs("div",{className:"row type",style:{color:v(c),gap:6},children:[e.jsx("span",{className:"led"}),p(c)]}),e.jsx("strong",{children:o}),e.jsx("small",{children:a[o]||l[c]||"Configure this step"})]},c))]})}),e.jsxs("div",{className:"trail stack",children:[e.jsxs("div",{className:"between",children:[e.jsx("b",{children:"Agent details"}),e.jsxs("small",{children:[t," · ",p(r)]})]}),e.jsxs("div",{className:"row",children:[e.jsx("input",{className:"fill","aria-label":"Step instructions",placeholder:l[r]||"Step instructions",value:a[t]||"",onChange:o=>n(t,o.target.value)}),e.jsx("button",{onClick:()=>n("fixed"+t,!0),children:a["fixed"+t]?"Approved":"Approve"})]}),!a.connected&&e.jsxs("div",{className:"between",children:[e.jsx("p",{children:"Research needs access to HubSpot."}),e.jsx("button",{onClick:()=>n("connected",!0),children:"Connect HubSpot"})]})]})]}),e.jsxs("aside",{className:"details stack",children:[e.jsx("b",{children:"Assistant"}),e.jsx("div",{className:"box soft",style:{alignSelf:"end",maxWidth:"80%"},children:"Prepare the Q4 board report and send it to the board."}),e.jsx("p",{children:"Research will pull the numbers, the analyst will build the charts, and the writer will prepare a draft."}),e.jsx("button",{onClick:()=>n("connected",!0),children:a.connected?"HubSpot connected":"Connect HubSpot"}),j()]}),a.nav&&e.jsx("div",{className:"pop",onClick:()=>n("nav",null),children:e.jsxs("div",{className:"box stack",onClick:o=>o.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:a.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>n("nav",null),children:e.jsx(w,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Acme ·"," ",a.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>d({}),children:"Return to Agent Run"})]})}),a.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>m(null),children:[a.notice,e.jsx(w,{size:12})]})]})]})}P("e",Object.freeze(Object.defineProperty({__proto__:null,default:V},Symbol.toStringTag,{value:"Module"})));function X(){const[a,d]=y.useState({}),n=(t,i)=>d(s=>({...s,[t]:i})),m=t=>n("notice",t),g=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function f(t,i=0){return e.jsx("span",{className:"tag",style:{color:g[i%g.length]},children:t})}function k(t,i=!1){let s=a[t]??i;return e.jsx("button",{type:"button",role:"switch","aria-checked":s,"aria-label":t,className:"toggle",onClick:()=>n(t,!s)})}function j(t,i){return e.jsx("select",{"aria-label":t,value:a[t]??i.split("|")[0],onChange:s=>n(t,s.target.value),children:i.split("|").map(s=>e.jsx("option",{children:s},s))})}function r(t="Ask anything…"){return e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"stack",children:(a.messages||[]).map((i,s)=>e.jsxs("div",{className:"stack",children:[e.jsx("div",{className:"box soft",style:{alignSelf:"end"},children:i}),e.jsx("p",{children:h(i)})]},s))}),e.jsxs("form",{className:"box stack",style:{marginTop:"auto"},onSubmit:i=>{i.preventDefault(),a.draft?.trim()&&d(s=>({...s,draft:"",messages:[...s.messages||[],s.draft.trim()]}))},children:[e.jsx("input",{style:{background:"transparent"},"aria-label":"Message",placeholder:t,value:a.draft||"",onChange:i=>n("draft",i.target.value)}),e.jsxs("div",{className:"row",children:[e.jsxs("button",{type:"button",className:"ghost",onClick:()=>n("tools",!a.tools),children:[e.jsx(T,{size:14})," ",a.tools?"Hide tools":"Request approval"]}),e.jsx("span",{className:"fill"}),j("Model","Auto|Sonnet|GPT"),e.jsx("button",{type:"submit","aria-label":"Send message",children:e.jsx(_,{size:14})})]}),a.tools&&e.jsxs("div",{className:"between",children:["Web search ",k("Web search",!0)," Read files"," ",k("Files")]})]})]})}a.selected,a.tab;const h=t=>"I’ve added “"+t+"” to the working notes. You can review the updated brief here.";return e.jsxs("div",{className:"workspace-ai-chat-connection",children:[e.jsx("style",{children:`.workspace-ai-chat-connection{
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
& .details{width:67%;background:var(--page);padding:4cqw}& .body{background:var(--tile)}}[data-theme=light] .workspace-ai-chat-connection{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:t=>{t.key==="Escape"&&d(i=>({...i,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(a.compact??!0?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>n("compact",!(a.compact??!0)),children:[e.jsx(N,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Acme ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:a.navSearch||"",onChange:t=>n("navSearch",t.target.value)}),"New chat|Folders|Integrations|#Projects|Q3 Campaign|Brand assets|Hiring|Research".split("|").map((t,i)=>{const s=[C,z,S,A,R,M,W][i%7];return t.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:t.slice(1)},t):t.toLowerCase().includes((a.navSearch||"").toLowerCase())?e.jsxs("button",{title:t,className:(a.nav||"New chat")===t?"active":"ghost",onClick:()=>n("nav",t==="New chat"?null:t),children:[e.jsx(s,{size:14}),e.jsx("span",{children:t})]},t):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>n("nav","Alex Morgan"),children:[e.jsx(I,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsx("section",{className:"body ",children:e.jsxs("div",{className:"stack",style:{margin:"0 auto",maxWidth:650,minHeight:"100%",padding:"2%"},children:[e.jsx("div",{className:"box soft",style:{alignSelf:"end",maxWidth:"80%"},children:"Write post fails with a 401 since Monday. Can you fix the OpenAI connection?"}),e.jsxs("div",{className:"row",children:[e.jsx(q,{size:15,color:"var(--blue)"}),e.jsx("b",{children:"Assistant"})]}),e.jsx("p",{children:"The organization ID and API key belong to different workspaces. I can test the matching organization before saving."}),r()]})}),e.jsxs("aside",{className:"details stack",children:[e.jsx("b",{children:"OpenAI"}),e.jsx("h3",{children:"Settings"}),e.jsxs("div",{className:"box stack",children:[e.jsx("small",{children:"API key · sk-demo••••••••"}),e.jsxs("label",{children:["Organization"," ",e.jsx("input",{value:a.org??"org_old",onChange:t=>{n("org",t.target.value),n("tested",!1)}})]}),e.jsx("small",{children:"Base URL · api.openai.com"})]}),e.jsx("h3",{children:"Checks"}),["Reached server","API key active","Key and organization match","Model answers","Usage left"].map((t,i)=>e.jsxs("div",{className:"item",children:[f(i===2&&!a.tested?"!":"✓",i===2&&!a.tested?3:2),t]},t)),e.jsx("button",{onClick:()=>{n("org","org_northwind"),n("tested",!0)},children:"Repair and test"}),e.jsx("button",{disabled:!a.tested,onClick:()=>m("Connection saved locally"),children:"Save connection"})]}),a.nav&&e.jsx("div",{className:"pop",onClick:()=>n("nav",null),children:e.jsxs("div",{className:"box stack",onClick:t=>t.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:a.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>n("nav",null),children:e.jsx(w,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Acme ·"," ",a.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>d({}),children:"Return to New chat"})]})}),a.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>m(null),children:[a.notice,e.jsx(w,{size:12})]})]})]})}P("f",Object.freeze(Object.defineProperty({__proto__:null,default:X},Symbol.toStringTag,{value:"Module"})));function Y(){const[a,d]=y.useState({}),n=(l,x)=>d(p=>({...p,[l]:x})),m=l=>n("notice",l),g=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function f(l,x=!1){let p=a[l]??x;return e.jsx("button",{type:"button",role:"switch","aria-checked":p,"aria-label":l,className:"toggle",onClick:()=>n(l,!p)})}function k(l,x="tab"){return e.jsx("div",{className:"row wrap",style:{gap:2},children:l.split("|").map((p,v)=>e.jsx("button",{"aria-pressed":(a[x]||0)===v,className:(a[x]||0)===v?"active":"ghost",onClick:()=>n(x,v),children:p},p))})}function j(l=1,x=165){return e.jsxs("svg",{width:"100%",height:x,viewBox:"0 0 600 180",preserveAspectRatio:"none",role:"img","aria-label":"Weekly trend",children:[[30,75,120,165].map(p=>e.jsx("path",{d:"M0 "+p+"H600",stroke:"var(--line)",strokeWidth:".7"},p)),Array.from({length:l},(p,v)=>{let F=Array.from({length:13},(o,c)=>[c*50,Math.min(170,Math.max(8,(l===1?148:46+v*27)-c*(l===1?9:1.7)+Math.sin(c*.84+v*2)*12+Math.cos(c*2.1)*5+(a.tab||0)*Math.cos(c)*8))].join(",")).join(" ");return e.jsxs("g",{children:[e.jsx("polygon",{points:"0,180 "+F+" 600,180",fill:g[v],opacity:l===1?.08:.025}),e.jsx("polyline",{points:F,stroke:g[v],strokeWidth:"1.55",fill:"none"})]},v)})]})}function r(l){return e.jsx("div",{className:"grid",style:{"--unit":"110px"},children:l.split("|").map((x,p)=>{let[v,F,o]=x.split(":");return e.jsxs("div",{className:"box",children:[e.jsx("small",{children:v}),e.jsxs("div",{className:"row wrap",children:[e.jsx("h2",{children:F}),e.jsx("small",{style:{color:o?.startsWith("-")?"var(--red)":"var(--green)"},children:o})]})]},v)})})}function h(l,x){return e.jsx("select",{"aria-label":l,value:a[l]??x.split("|")[0],onChange:p=>n(l,p.target.value),children:x.split("|").map(p=>e.jsx("option",{children:p},p))})}function t(l="Ask anything…"){return e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"stack",children:(a.messages||[]).map((x,p)=>e.jsxs("div",{className:"stack",children:[e.jsx("div",{className:"box soft",style:{alignSelf:"end"},children:x}),e.jsx("p",{children:s(x)})]},p))}),e.jsxs("form",{className:"box stack",style:{marginTop:"auto"},onSubmit:x=>{x.preventDefault(),a.draft?.trim()&&d(p=>({...p,draft:"",messages:[...p.messages||[],p.draft.trim()]}))},children:[e.jsx("input",{style:{background:"transparent"},"aria-label":"Message",placeholder:l,value:a.draft||"",onChange:x=>n("draft",x.target.value)}),e.jsxs("div",{className:"row",children:[e.jsxs("button",{type:"button",className:"ghost",onClick:()=>n("tools",!a.tools),children:[e.jsx(T,{size:14})," ",a.tools?"Hide tools":"Request approval"]}),e.jsx("span",{className:"fill"}),h("Model","Auto|Sonnet|GPT"),e.jsx("button",{type:"submit","aria-label":"Send message",children:e.jsx(_,{size:14})})]}),a.tools&&e.jsxs("div",{className:"between",children:["Web search ",f("Web search",!0)," Read files"," ",f("Files")]})]})]})}a.selected;const i=a.tab||0,s=l=>"I’ve added “"+l+"” to the working notes. You can review the updated brief here.";return e.jsxs("div",{className:"workspace-ai-chat-revenue",children:[e.jsx("style",{children:`.workspace-ai-chat-revenue{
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
}[data-theme=light] .workspace-ai-chat-revenue{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:l=>{l.key==="Escape"&&d(x=>({...x,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(a.compact??!0?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>n("compact",!(a.compact??!0)),children:[e.jsx(N,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Acme ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:a.navSearch||"",onChange:l=>n("navSearch",l.target.value)}),"New chat|Folders|Integrations|#Projects|Q3 Campaign|Brand assets|Hiring|Research".split("|").map((l,x)=>{const p=[C,z,S,A,R,M,W][x%7];return l.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:l.slice(1)},l):l.toLowerCase().includes((a.navSearch||"").toLowerCase())?e.jsxs("button",{title:l,className:(a.nav||"New chat")===l?"active":"ghost",onClick:()=>n("nav",l==="New chat"?null:l),children:[e.jsx(p,{size:14}),e.jsx("span",{children:l})]},l):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>n("nav","Alex Morgan"),children:[e.jsx(I,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsx("section",{className:"body ",children:e.jsxs("div",{className:"stack",style:{margin:"0 auto",maxWidth:650,minHeight:"100%",padding:"2%"},children:[e.jsx("div",{className:"box soft",style:{alignSelf:"end",maxWidth:"80%"},children:"How did revenue develop last quarter?"}),e.jsxs("div",{className:"row",children:[e.jsx(q,{size:15,color:"var(--blue)"}),e.jsx("b",{children:"Assistant"})]}),e.jsx("p",{children:"Q3 closed at $1.24M, up 16% year over year. Growth was steady through August and jumped in September."}),r("Revenue:$1.24M:+16%|New MRR:$86K:+9.4%|Churn:2.1%:-0.6%"),e.jsxs("div",{className:"box",children:[e.jsx("small",{children:["Weekly revenue","Revenue by region","Q4 forecast"][i]}),j([2,4,1][i]),e.jsxs("div",{className:"between",children:["W27 ",e.jsx("small",{children:"W32"})," W39"]})]}),k("This year|Split by region|Forecast Q4"),e.jsx("p",{children:["September brought the strongest growth.","North America leads, followed by Europe.","At this pace Q4 could reach $1.38M."][i]}),t()]})}),a.nav&&e.jsx("div",{className:"pop",onClick:()=>n("nav",null),children:e.jsxs("div",{className:"box stack",onClick:l=>l.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:a.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>n("nav",null),children:e.jsx(w,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Acme ·"," ",a.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>d({}),children:"Return to New chat"})]})}),a.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>m(null),children:[a.notice,e.jsx(w,{size:12})]})]})]})}P("g",Object.freeze(Object.defineProperty({__proto__:null,default:Y},Symbol.toStringTag,{value:"Module"})));function $(){const[a,d]=y.useState({}),n=(t,i)=>d(s=>({...s,[t]:i})),m=t=>n("notice",t);function g(t,i=!1){let s=a[t]??i;return e.jsx("button",{type:"button",role:"switch","aria-checked":s,"aria-label":t,className:"toggle",onClick:()=>n(t,!s)})}function f(t=36){return e.jsx("div",{className:"grid",style:{gridTemplateColumns:"repeat("+t+",1fr)",gap:3},children:Array.from({length:t*7},(i,s)=>e.jsx("div",{title:"Activity · "+s*73%95+"%",style:{aspectRatio:"1.08",borderRadius:2,background:"#1396fe",opacity:.12+Math.abs(Math.cos(s*22.2)*Math.sin(s%t*3/t))*.87}},s))})}function k(t){return e.jsx("div",{className:"grid",style:{"--unit":"110px"},children:t.split("|").map((i,s)=>{let[l,x,p]=i.split(":");return e.jsxs("div",{className:"box",children:[e.jsx("small",{children:l}),e.jsxs("div",{className:"row wrap",children:[e.jsx("h2",{children:x}),e.jsx("small",{style:{color:p?.startsWith("-")?"var(--red)":"var(--green)"},children:p})]})]},l)})})}function j(t,i){return e.jsx("select",{"aria-label":t,value:a[t]??i.split("|")[0],onChange:s=>n(t,s.target.value),children:i.split("|").map(s=>e.jsx("option",{children:s},s))})}function r(t="Ask anything…"){return e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"stack",children:(a.messages||[]).map((i,s)=>e.jsxs("div",{className:"stack",children:[e.jsx("div",{className:"box soft",style:{alignSelf:"end"},children:i}),e.jsx("p",{children:h(i)})]},s))}),e.jsxs("form",{className:"box stack",style:{marginTop:"auto"},onSubmit:i=>{i.preventDefault(),a.draft?.trim()&&d(s=>({...s,draft:"",messages:[...s.messages||[],s.draft.trim()]}))},children:[e.jsx("input",{style:{background:"transparent"},"aria-label":"Message",placeholder:t,value:a.draft||"",onChange:i=>n("draft",i.target.value)}),e.jsxs("div",{className:"row",children:[e.jsxs("button",{type:"button",className:"ghost",onClick:()=>n("tools",!a.tools),children:[e.jsx(T,{size:14})," ",a.tools?"Hide tools":"Request approval"]}),e.jsx("span",{className:"fill"}),j("Model","Auto|Sonnet|GPT"),e.jsx("button",{type:"submit","aria-label":"Send message",children:e.jsx(_,{size:14})})]}),a.tools&&e.jsxs("div",{className:"between",children:["Web search ",g("Web search",!0)," Read files"," ",g("Files")]})]})]})}a.selected,a.tab;const h=t=>"I’ve added “"+t+"” to the working notes. You can review the updated brief here.";return e.jsxs("div",{className:"workspace-assistant-overview",children:[e.jsx("style",{children:`.workspace-assistant-overview{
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
}[data-theme=light] .workspace-assistant-overview{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:t=>{t.key==="Escape"&&d(i=>({...i,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(a.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>n("compact",!(a.compact??!1)),children:[e.jsx(N,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Acme ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:a.navSearch||"",onChange:t=>n("navSearch",t.target.value)}),"New chat|Folders|Integrations|#Projects|Q3 Campaign|Brand assets|Hiring|Research".split("|").map((t,i)=>{const s=[C,z,S,A,R,M,W][i%7];return t.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:t.slice(1)},t):t.toLowerCase().includes((a.navSearch||"").toLowerCase())?e.jsxs("button",{title:t,className:(a.nav||"New chat")===t?"active":"ghost",onClick:()=>n("nav",t==="New chat"?null:t),children:[e.jsx(s,{size:14}),e.jsx("span",{children:t})]},t):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>n("nav","Alex Morgan"),children:[e.jsx(I,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsx("section",{className:"body ",children:e.jsxs("div",{className:"center stack",style:{justifyContent:"center",minHeight:"90%"},children:[e.jsx("h1",{style:{textAlign:"center",marginBottom:14},children:"✦　Assistant"}),e.jsx("div",{className:"stack",children:r("Help me brainstorm ideas for…")}),e.jsxs("div",{className:"between",children:[e.jsx("small",{children:"Work in a folder"}),e.jsx("button",{onClick:()=>n("apps",!a.apps),children:"Connect apps"})]}),a.apps&&["Drive","Notion","Slack"].map(t=>e.jsxs("div",{className:"between",children:[t,g(t)]},t)),e.jsxs("div",{className:"grid",children:[e.jsxs("div",{className:"box stack",children:[e.jsx("b",{children:"Activity"}),f(),e.jsx("small",{children:"87 chats · 214 files · 38 automations"})]}),e.jsxs("div",{className:"box stack",children:[e.jsx("b",{children:"Recent chats"}),["Q3 launch messaging","Ad hooks for linen overshirt","Summer campaign"].map(t=>e.jsx("button",{className:"ghost",onClick:()=>n("draft",t),children:t},t))]})]}),k("Usage:1,284|Files made:18|Chats:36:+12")]})}),a.nav&&e.jsx("div",{className:"pop",onClick:()=>n("nav",null),children:e.jsxs("div",{className:"box stack",onClick:t=>t.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:a.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>n("nav",null),children:e.jsx(w,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Acme ·"," ",a.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>d({}),children:"Return to New chat"})]})}),a.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>m(null),children:[a.notice,e.jsx(w,{size:12})]})]})]})}P("h",Object.freeze(Object.defineProperty({__proto__:null,default:$},Symbol.toStringTag,{value:"Module"})))})}}));
