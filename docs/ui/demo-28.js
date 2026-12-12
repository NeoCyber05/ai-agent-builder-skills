System.register(["./runtime.js"],(function(I,V){"use strict";var j,e,y,N,C,z,S,A,W,R,M,q,b,P,_;return{setters:[m=>{j=m.r,e=m.j,y=m.P,N=m.L,C=m.I,z=m.a,S=m.F,A=m.U,W=m.S,R=m.C,M=m.b,q=m.s,b=m.X,P=m.e,_=m.A}],execute:(function(){function m(){const[a,x]=j.useState({}),s=(i,t)=>x(n=>({...n,[i]:t})),f=i=>s("notice",i);function p(i,t=!1){let n=a[i]??t;return e.jsx("button",{type:"button",role:"switch","aria-checked":n,"aria-label":i,className:"toggle",onClick:()=>s(i,!n)})}function v(i,t="tab"){return e.jsx("div",{className:"row wrap",style:{gap:2},children:i.split("|").map((n,c)=>e.jsx("button",{"aria-pressed":(a[t]||0)===c,className:(a[t]||0)===c?"active":"ghost",onClick:()=>s(t,c),children:n},n))})}function u(i,t){return e.jsx("select",{"aria-label":i,value:a[i]??t.split("|")[0],onChange:n=>s(i,n.target.value),children:t.split("|").map(n=>e.jsx("option",{children:n},n))})}function g(i="Ask anything…"){return e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"stack",children:(a.messages||[]).map((t,n)=>e.jsxs("div",{className:"stack",children:[e.jsx("div",{className:"box soft",style:{alignSelf:"end"},children:t}),e.jsx("p",{children:h(t)})]},n))}),e.jsxs("form",{className:"box stack",style:{marginTop:"auto"},onSubmit:t=>{t.preventDefault(),a.draft?.trim()&&x(n=>({...n,draft:"",messages:[...n.messages||[],n.draft.trim()]}))},children:[e.jsx("input",{style:{background:"transparent"},"aria-label":"Message",placeholder:i,value:a.draft||"",onChange:t=>s("draft",t.target.value)}),e.jsxs("div",{className:"row",children:[e.jsxs("button",{type:"button",className:"ghost",onClick:()=>s("tools",!a.tools),children:[e.jsx(P,{size:14})," ",a.tools?"Hide tools":"Request approval"]}),e.jsx("span",{className:"fill"}),u("Model","Auto|Sonnet|GPT"),e.jsx("button",{type:"submit","aria-label":"Send message",children:e.jsx(_,{size:14})})]}),a.tools&&e.jsxs("div",{className:"between",children:["Web search ",p("Web search",!0)," Read files"," ",p("Files")]})]})]})}a.selected;const d=a.tab||0,h=i=>"I’ve added “"+i+"” to the working notes. You can review the updated brief here.";return e.jsxs("div",{className:"workspace-agent-chat-rail",children:[e.jsx("style",{children:`.workspace-agent-chat-rail{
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
& .details{width:35%}}[data-theme=light] .workspace-agent-chat-rail{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:i=>{i.key==="Escape"&&x(t=>({...t,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(a.compact??!0?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>s("compact",!(a.compact??!0)),children:[e.jsx(y,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Acme ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:a.navSearch||"",onChange:i=>s("navSearch",i.target.value)}),"New chat|Folders|Integrations|#Projects|Q3 Campaign|Brand assets|Hiring|Research".split("|").map((i,t)=>{const n=[N,C,z,S,A,W,R][t%7];return i.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:i.slice(1)},i):i.toLowerCase().includes((a.navSearch||"").toLowerCase())?e.jsxs("button",{title:i,className:(a.nav||"New chat")===i?"active":"ghost",onClick:()=>s("nav",i==="New chat"?null:i),children:[e.jsx(n,{size:14}),e.jsx("span",{children:i})]},i):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>s("nav","Alex Morgan"),children:[e.jsx(M,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsx("section",{className:"body ",children:e.jsxs("div",{className:"stack",style:{margin:"0 auto",maxWidth:650,minHeight:"100%",padding:"2%"},children:[e.jsx("div",{className:"box soft",style:{alignSelf:"end",maxWidth:"80%"},children:"What’s the best fabric for a summer overshirt, linen, cotton or a blend?"}),e.jsxs("div",{className:"row",children:[e.jsx(q,{size:15,color:"var(--blue)"}),e.jsx("b",{children:"Assistant"})]}),e.jsx("p",{children:"Linen breathes best. A linen and cotton blend keeps most of the coolness while creasing less. I put the comparisons in a sheet."}),e.jsx("div",{className:"box soft",style:{alignSelf:"end",maxWidth:"80%"},children:"Which weight works best over a T-shirt?"}),e.jsx("p",{children:"Choose a linen blend around 180–200 gsm. It drapes cleanly without feeling heavy."}),g()]})}),e.jsxs("aside",{className:"details stack",children:[e.jsx("b",{children:"fabric-comparison.csv"}),e.jsx("div",{className:"row",children:v("Comparison|Sources")}),d?e.jsxs("p",{children:["Fabric guide · Summer weaves",e.jsx("br",{}),"Textile glossary · Linen"]}):e.jsx("div",{className:"wide",children:e.jsx("table",{style:{width:"100%",borderCollapse:"collapse"},children:e.jsx("tbody",{children:["Fabric|Weight|Breathes|Creases","Linen|150|Best|A lot","Blend|180|Very well|Some","Cotton|190|Well|A little","Poplin|130|Very well|Moderate"].map(i=>e.jsx("tr",{children:i.split("|").map(t=>e.jsx("td",{style:{padding:8,border:"1px solid var(--line)"},contentEditable:!0,suppressContentEditableWarning:!0,children:t},t))},i))})})})]}),a.nav&&e.jsx("div",{className:"pop",onClick:()=>s("nav",null),children:e.jsxs("div",{className:"box stack",onClick:i=>i.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:a.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>s("nav",null),children:e.jsx(b,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Acme ·"," ",a.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>x({}),children:"Return to New chat"})]})}),a.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>f(null),children:[a.notice,e.jsx(b,{size:12})]})]})]})}I("a",Object.freeze(Object.defineProperty({__proto__:null,default:m},Symbol.toStringTag,{value:"Module"})));function F(){const[a,x]=j.useState({}),s=(i,t)=>x(n=>({...n,[i]:t})),f=i=>s("notice",i);function p(i,t=!1){let n=a[i]??t;return e.jsx("button",{type:"button",role:"switch","aria-checked":n,"aria-label":i,className:"toggle",onClick:()=>s(i,!n)})}function v(i,t="tab"){return e.jsx("div",{className:"row wrap",style:{gap:2},children:i.split("|").map((n,c)=>e.jsx("button",{"aria-pressed":(a[t]||0)===c,className:(a[t]||0)===c?"active":"ghost",onClick:()=>s(t,c),children:n},n))})}function u(i,t){return e.jsx("select",{"aria-label":i,value:a[i]??t.split("|")[0],onChange:n=>s(i,n.target.value),children:t.split("|").map(n=>e.jsx("option",{children:n},n))})}function g(i="Ask anything…"){return e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"stack",children:(a.messages||[]).map((t,n)=>e.jsxs("div",{className:"stack",children:[e.jsx("div",{className:"box soft",style:{alignSelf:"end"},children:t}),e.jsx("p",{children:h(t)})]},n))}),e.jsxs("form",{className:"box stack",style:{marginTop:"auto"},onSubmit:t=>{t.preventDefault(),a.draft?.trim()&&x(n=>({...n,draft:"",messages:[...n.messages||[],n.draft.trim()]}))},children:[e.jsx("input",{style:{background:"transparent"},"aria-label":"Message",placeholder:i,value:a.draft||"",onChange:t=>s("draft",t.target.value)}),e.jsxs("div",{className:"row",children:[e.jsxs("button",{type:"button",className:"ghost",onClick:()=>s("tools",!a.tools),children:[e.jsx(P,{size:14})," ",a.tools?"Hide tools":"Request approval"]}),e.jsx("span",{className:"fill"}),u("Model","Auto|Sonnet|GPT"),e.jsx("button",{type:"submit","aria-label":"Send message",children:e.jsx(_,{size:14})})]}),a.tools&&e.jsxs("div",{className:"between",children:["Web search ",p("Web search",!0)," Read files"," ",p("Files")]})]})]})}a.selected;const d=a.tab||0,h=i=>"I’ve added “"+i+"” to the working notes. You can review the updated brief here.";return e.jsxs("div",{className:"workspace-agent-chat",children:[e.jsx("style",{children:`.workspace-agent-chat{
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
}[data-theme=light] .workspace-agent-chat{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:i=>{i.key==="Escape"&&x(t=>({...t,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(a.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>s("compact",!(a.compact??!1)),children:[e.jsx(y,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Acme ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:a.navSearch||"",onChange:i=>s("navSearch",i.target.value)}),"New chat|Folders|Integrations|#Projects|Q3 Campaign|Brand assets|Hiring|Research".split("|").map((i,t)=>{const n=[N,C,z,S,A,W,R][t%7];return i.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:i.slice(1)},i):i.toLowerCase().includes((a.navSearch||"").toLowerCase())?e.jsxs("button",{title:i,className:(a.nav||"New chat")===i?"active":"ghost",onClick:()=>s("nav",i==="New chat"?null:i),children:[e.jsx(n,{size:14}),e.jsx("span",{children:i})]},i):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>s("nav","Alex Morgan"),children:[e.jsx(M,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsx("section",{className:"body ",children:e.jsxs("div",{className:"stack",style:{margin:"0 auto",maxWidth:650,minHeight:"100%",padding:"2%"},children:[e.jsx("div",{className:"box soft",style:{alignSelf:"end",maxWidth:"80%"},children:"Design-driven"}),e.jsxs("div",{className:"row",children:[e.jsx(q,{size:15,color:"var(--blue)"}),e.jsx("b",{children:"Assistant"})]}),e.jsx("p",{children:"I’ll pull your bestseller first, then line up the creative generation. The Linen Overshirt leads this month."}),v("Campaign manager|Brand research|Creative pipeline"),e.jsx("p",{children:["I’ll coordinate the launch and channels.","I’ll gather past launch themes.","I’ll prepare variations for review."][d]}),g()]})}),e.jsxs("aside",{className:"details stack",children:[e.jsx("b",{children:"Brief"}),v("Brief|Assets|Activity"),e.jsx("h2",{children:"Linen Overshirt"}),e.jsx("p",{children:["Lightweight linen with relaxed tailoring","8 photos and 2 videos","Product imported from Shopify"][d]}),e.jsx("h3",{children:"Channels"}),["Instagram","TikTok","Facebook"].map(i=>e.jsxs("div",{className:"between",children:[i,p(i,!0)]},i)),e.jsx("h3",{children:"Palette"}),e.jsx("div",{className:"row",children:["#dbc79e","#9f9844","#fff","#24272c"].map(i=>e.jsx("div",{className:"mark",style:{background:i}},i))}),e.jsx("button",{className:"primary",onClick:()=>f("Ad draft created"),children:"Generate ads"})]}),a.nav&&e.jsx("div",{className:"pop",onClick:()=>s("nav",null),children:e.jsxs("div",{className:"box stack",onClick:i=>i.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:a.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>s("nav",null),children:e.jsx(b,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Acme ·"," ",a.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>x({}),children:"Return to New chat"})]})}),a.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>f(null),children:[a.notice,e.jsx(b,{size:12})]})]})]})}I("b",Object.freeze(Object.defineProperty({__proto__:null,default:F},Symbol.toStringTag,{value:"Module"})));function H(){const[a,x]=j.useState({}),s=(d,h)=>x(i=>({...i,[d]:h})),f=d=>s("notice",d),p=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function v(d,h=0){return e.jsx("span",{className:"tag",style:{color:p[h%p.length]},children:d})}const u=a.selected||0;a.tab;const g=[..."You|Planner|Reviewer|Coder|Tester|Writer|Vercel".split("|"),...a.added||[]];return e.jsxs("div",{className:"workspace-agent-handoffs",children:[e.jsx("style",{children:`.workspace-agent-handoffs{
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
}[data-theme=light] .workspace-agent-handoffs{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:d=>{d.key==="Escape"&&x(h=>({...h,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(a.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>s("compact",!(a.compact??!1)),children:[e.jsx(y,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Northwind ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:a.navSearch||"",onChange:d=>s("navSearch",d.target.value)}),"Overview|Agents|Executions|Workflows|Runs|Workload|Guardrails|Releases".split("|").map((d,h)=>{const i=[N,C,z,S,A,W,R][h%7];return d.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:d.slice(1)},d):d.toLowerCase().includes((a.navSearch||"").toLowerCase())?e.jsxs("button",{title:d,className:(a.nav||"Handoffs")===d?"active":"ghost",onClick:()=>s("nav",d==="Handoffs"?null:d),children:[e.jsx(i,{size:14}),e.jsx("span",{children:d})]},d):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>s("nav","Alex Morgan"),children:[e.jsx(M,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsxs("section",{className:"body ",children:[e.jsxs("div",{className:"bar",children:[e.jsx("b",{children:"Ship the billing fix"}),e.jsxs("button",{onClick:()=>s("paused",!a.paused),children:[a.paused?"Resume":"Pause"," run"]})]}),e.jsxs("div",{className:"",children:[e.jsx("div",{className:"between",style:{paddingLeft:"39%"},children:Array.from({length:6},(d,h)=>e.jsxs("small",{children:[h*10,"s"]},h))}),g.map((d,h)=>e.jsx("div",{className:"row "+(u===h?"active":""),children:e.jsxs("button",{className:"item fill",style:{paddingBlock:8},onClick:()=>s("selected",h),children:[e.jsx("span",{style:{width:"38%",paddingLeft:h%3*5},children:d}),e.jsx("div",{className:"fill",style:{background:"repeating-linear-gradient(90deg,var(--line) 0 1px,transparent 1px 20%)"},children:e.jsx("div",{style:{marginLeft:h*75/g.length+"%",width:5+h*7%18+"%",height:13,borderRadius:3,background:p[h%6]+"55",borderLeft:"2px solid "+p[h%6]}})}),e.jsx("small",{children:a.paused?"Paused":h*2%9+1+"s"})]})},h)),e.jsx("h3",{children:"Handoffs"}),g.slice(1).map((d,h)=>e.jsxs("div",{className:"item",children:[g[h]," → ",d,e.jsx("span",{className:"fill"}),h===4?e.jsx("button",{onClick:()=>s("go",!0),children:a.go?"Approved":"Approve"}):v("Delivered",2)]},d))]})]}),a.nav&&e.jsx("div",{className:"pop",onClick:()=>s("nav",null),children:e.jsxs("div",{className:"box stack",onClick:d=>d.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:a.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>s("nav",null),children:e.jsx(b,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Northwind ·"," ",a.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>x({}),children:"Return to Handoffs"})]})}),a.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>f(null),children:[a.notice,e.jsx(b,{size:12})]})]})]})}I("c",Object.freeze(Object.defineProperty({__proto__:null,default:H},Symbol.toStringTag,{value:"Module"})));function U(){const[a,x]=j.useState({}),s=(t,n)=>x(c=>({...c,[t]:n})),f=t=>s("notice",t),p=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function v(t,n=0){const c=p[n%p.length];return e.jsx("span",{"aria-hidden":!0,className:"mark",style:{color:c,background:c+"21"},children:t.slice(0,1).toUpperCase()})}function u(t,n=0){return e.jsx("span",{className:"tag",style:{color:p[n%p.length]},children:t})}function g(t,n=!1){let c=a[t]??n;return e.jsx("button",{type:"button",role:"switch","aria-checked":c,"aria-label":t,className:"toggle",onClick:()=>s(t,!c)})}function d(t,n){return e.jsx("select",{"aria-label":t,value:a[t]??n.split("|")[0],onChange:c=>s(t,c.target.value),children:n.split("|").map(c=>e.jsx("option",{children:c},c))})}function h(t="Ask anything…"){return e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"stack",children:(a.messages||[]).map((n,c)=>e.jsxs("div",{className:"stack",children:[e.jsx("div",{className:"box soft",style:{alignSelf:"end"},children:n}),e.jsx("p",{children:i(n)})]},c))}),e.jsxs("form",{className:"box stack",style:{marginTop:"auto"},onSubmit:n=>{n.preventDefault(),a.draft?.trim()&&x(c=>({...c,draft:"",messages:[...c.messages||[],c.draft.trim()]}))},children:[e.jsx("input",{style:{background:"transparent"},"aria-label":"Message",placeholder:t,value:a.draft||"",onChange:n=>s("draft",n.target.value)}),e.jsxs("div",{className:"row",children:[e.jsxs("button",{type:"button",className:"ghost",onClick:()=>s("tools",!a.tools),children:[e.jsx(P,{size:14})," ",a.tools?"Hide tools":"Request approval"]}),e.jsx("span",{className:"fill"}),d("Model","Auto|Sonnet|GPT"),e.jsx("button",{type:"submit","aria-label":"Send message",children:e.jsx(_,{size:14})})]}),a.tools&&e.jsxs("div",{className:"between",children:["Web search ",g("Web search",!0)," Read files"," ",g("Files")]})]})]})}a.selected,a.tab;const i=t=>"I’ve added “"+t+"” to the working notes. You can review the updated brief here.";return e.jsxs("div",{className:"workspace-agent-thread",children:[e.jsx("style",{children:`.workspace-agent-thread{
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
}[data-theme=light] .workspace-agent-thread{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:t=>{t.key==="Escape"&&x(n=>({...n,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(a.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>s("compact",!(a.compact??!1)),children:[e.jsx(y,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Fieldwork ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:a.navSearch||"",onChange:t=>s("navSearch",t.target.value)}),"Thread|Inbox|Tasks|Memory|Agents|Skills|#Workspace|Schedules|Activity|Usage|Permissions|Settings".split("|").map((t,n)=>{const c=[N,C,z,S,A,W,R][n%7];return t.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:t.slice(1)},t):t.toLowerCase().includes((a.navSearch||"").toLowerCase())?e.jsxs("button",{title:t,className:(a.nav||"Thread")===t?"active":"ghost",onClick:()=>s("nav",t==="Thread"?null:t),children:[e.jsx(c,{size:14}),e.jsx("span",{children:t})]},t):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>s("nav","Alex Morgan"),children:[e.jsx(M,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsx("section",{className:"body ",children:e.jsxs("div",{className:"stack",style:{margin:"0 auto",maxWidth:650,minHeight:"100%",padding:"2%"},children:[e.jsx("div",{className:"box soft",style:{alignSelf:"end",maxWidth:"80%"},children:"Morning, Northwind wants the ingest pipeline, the client dashboard and the weekly update. Keep the API migration moving too."}),e.jsxs("div",{className:"row",children:[e.jsx(q,{size:15,color:"var(--blue)"}),e.jsx("b",{children:"Assistant"})]}),e.jsx("p",{children:"I split it into four tasks and started them side by side. I’ll ask when a decision is needed."}),["Client dashboard","API migration"].map((t,n)=>e.jsxs("button",{className:"item box",onClick:()=>s(t,!a[t]),children:[v(t,n),t,e.jsx("span",{className:"fill"}),a[t]?"In progress · 3 steps complete":"Open"]},t)),e.jsx("div",{className:"box soft",style:{alignSelf:"end",maxWidth:"80%"},children:"How did the ingest load test go?"}),e.jsx("p",{children:"It passed at 20k events per minute. The p95 latency stayed under 100 ms."}),u("load-test-results.csv",2),h()]})}),a.nav&&e.jsx("div",{className:"pop",onClick:()=>s("nav",null),children:e.jsxs("div",{className:"box stack",onClick:t=>t.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:a.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>s("nav",null),children:e.jsx(b,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Fieldwork ·"," ",a.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>x({}),children:"Return to Thread"})]})}),a.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>f(null),children:[a.notice,e.jsx(b,{size:12})]})]})]})}I("d",Object.freeze(Object.defineProperty({__proto__:null,default:U},Symbol.toStringTag,{value:"Module"})));function D(){const[a,x]=j.useState({}),s=(t,n)=>x(c=>({...c,[t]:n})),f=t=>s("notice",t),p=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function v(t,n=0){const c=p[n%p.length];return e.jsx("span",{"aria-hidden":!0,className:"mark",style:{color:c,background:c+"21"},children:t.slice(0,1).toUpperCase()})}function u(t,n=0){return e.jsx("span",{className:"tag",style:{color:p[n%p.length]},children:t})}function g(t,n=0){return e.jsx("div",{className:"rail",children:e.jsx("span",{style:{width:t+"%",background:p[n%p.length]}})})}const d=a.selected||0;a.tab;const h=[..."Ops agent|Web|Files|Notion|Stripe|Linear|Slack|Gmail".split("|"),...a.added||[]],i=h[d];return e.jsxs("div",{className:"workspace-agent-tool-calls",children:[e.jsx("style",{children:`.workspace-agent-tool-calls{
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
& .details{order:-1;width:26%}& .side{order:-2}}[data-theme=light] .workspace-agent-tool-calls{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:t=>{t.key==="Escape"&&x(n=>({...n,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(a.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>s("compact",!(a.compact??!1)),children:[e.jsx(y,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Northwind ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:a.navSearch||"",onChange:t=>s("navSearch",t.target.value)}),"Overview|Agents|Executions|Workflows|Runs|Workload|Guardrails|Releases".split("|").map((t,n)=>{const c=[N,C,z,S,A,W,R][n%7];return t.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:t.slice(1)},t):t.toLowerCase().includes((a.navSearch||"").toLowerCase())?e.jsxs("button",{title:t,className:(a.nav||"Tool Calls")===t?"active":"ghost",onClick:()=>s("nav",t==="Tool Calls"?null:t),children:[e.jsx(c,{size:14}),e.jsx("span",{children:t})]},t):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>s("nav","Alex Morgan"),children:[e.jsx(M,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsxs("section",{className:"body dots stack",children:[e.jsxs("div",{className:"between",children:[e.jsx("b",{children:"Ops agent"}),e.jsxs("div",{className:"row",children:[e.jsx("button",{"aria-label":"Zoom out",onClick:()=>s("zoom",Math.max(65,(a.zoom||100)-10)),children:"−"}),e.jsx("button",{"aria-label":"Zoom in",onClick:()=>s("zoom",Math.min(120,(a.zoom||100)+10)),children:"+"}),e.jsx("button",{className:"primary",onClick:()=>{s("running",!0),s("done",!1),setTimeout(()=>{s("running",!1),s("done",!0)},1800)},disabled:a.running,children:a.running?"Running…":"Run"})]})]}),e.jsxs("div",{style:{margin:"auto",width:"95%",padding:"30px 0",transform:"scale("+(a.zoom||100)/100+")"},children:[e.jsxs("button",{className:"box stack",style:{margin:"0 auto"},onClick:()=>s("selected",0),children:[e.jsx("b",{children:h[0]}),u(a.running?"Running":a.done?"Completed":"Ready",a.done?2:0)]}),e.jsx("div",{style:{width:"50%",height:27,borderRight:"1px solid var(--line)"}}),e.jsx("div",{className:"grid",style:{"--unit":"140px",borderTop:"1px solid var(--line)",paddingTop:13},children:h.slice(1).map((t,n)=>e.jsxs("button",{className:"box stack",style:{alignItems:"start",border:"1px solid "+(d===n+1?"var(--blue)":"var(--line)")},onClick:()=>s("selected",n+1),children:[e.jsxs("div",{className:"row",children:[v(t,n),e.jsx("b",{children:t})]}),e.jsx("small",{children:a[t]||["Read source data","Check the input","Prepare a summary","Review results"][n%4]}),u(a.done?"Done":a.running?"Running":n===0?"Needs you":"Queued",a.done?2:n===0?3:0)]},n))})]}),e.jsxs("div",{className:"box stack",children:[e.jsxs("div",{className:"between",children:[e.jsx("b",{children:i}),u(a.done?"Completed":"Trace",2)]}),e.jsxs("div",{className:"row",children:[e.jsx("input",{className:"fill",placeholder:"Step instructions",value:a[i]||"",onChange:t=>s(i,t.target.value)}),e.jsx("button",{onClick:()=>s("fixed"+i,!0),children:a["fixed"+i]?"Approved":"Approve"})]}),h.slice(0,5).map((t,n)=>e.jsxs("button",{className:"item",style:{padding:3},onClick:()=>s("selected",n),children:[e.jsx("span",{className:"fill",children:t}),e.jsx("div",{className:"fill",children:g(92-n*15,n)}),e.jsxs("small",{children:[n+1,"s"]})]},t))]})]}),a.nav&&e.jsx("div",{className:"pop",onClick:()=>s("nav",null),children:e.jsxs("div",{className:"box stack",onClick:t=>t.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:a.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>s("nav",null),children:e.jsx(b,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Northwind ·"," ",a.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>x({}),children:"Return to Tool Calls"})]})}),a.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>f(null),children:[a.notice,e.jsx(b,{size:12})]})]})]})}I("e",Object.freeze(Object.defineProperty({__proto__:null,default:D},Symbol.toStringTag,{value:"Module"})));function E(){const[a,x]=j.useState({}),s=(r,l)=>x(w=>({...w,[r]:l})),f=r=>s("notice",r),p=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function v(r,l=0){const w=p[l%p.length];return e.jsx("span",{"aria-hidden":!0,className:"mark",style:{color:w,background:w+"21"},children:r.slice(0,1).toUpperCase()})}function u(r,l=0){return e.jsx("div",{className:"rail",children:e.jsx("span",{style:{width:r+"%",background:p[l%p.length]}})})}function g(r,l="tab"){return e.jsx("div",{className:"row wrap",style:{gap:2},children:r.split("|").map((w,k)=>e.jsx("button",{"aria-pressed":(a[l]||0)===k,className:(a[l]||0)===k?"active":"ghost",onClick:()=>s(l,k),children:w},w))})}function d(r=22,l=0,w=80){return e.jsx("div",{className:"row",style:{height:w,alignItems:"end",gap:4},children:Array.from({length:r},(k,T)=>e.jsx("div",{className:"fill",style:{height:12+Math.abs(Math.sin(T*35+4)*50)+T*27/r+"%",background:p[l],opacity:T<r/2?.35:.85,borderRadius:2}},T))})}function h(r=1,l=165){return e.jsxs("svg",{width:"100%",height:l,viewBox:"0 0 600 180",preserveAspectRatio:"none",role:"img","aria-label":"Weekly trend",children:[[30,75,120,165].map(w=>e.jsx("path",{d:"M0 "+w+"H600",stroke:"var(--line)",strokeWidth:".7"},w)),Array.from({length:r},(w,k)=>{let T=Array.from({length:13},(O,L)=>[L*50,Math.min(170,Math.max(8,(r===1?148:46+k*27)-L*(r===1?9:1.7)+Math.sin(L*.84+k*2)*12+Math.cos(L*2.1)*5+(a.tab||0)*Math.cos(L)*8))].join(",")).join(" ");return e.jsxs("g",{children:[e.jsx("polygon",{points:"0,180 "+T+" 600,180",fill:p[k],opacity:r===1?.08:.025}),e.jsx("polyline",{points:T,stroke:p[k],strokeWidth:"1.55",fill:"none"})]},k)})]})}function i(r){return e.jsx("div",{className:"grid",style:{"--unit":"110px"},children:r.split("|").map((l,w)=>{let[k,T,O]=l.split(":");return e.jsxs("div",{className:"box",children:[e.jsx("small",{children:k}),e.jsxs("div",{className:"row wrap",children:[e.jsx("h2",{children:T}),e.jsx("small",{style:{color:O?.startsWith("-")?"var(--red)":"var(--green)"},children:O})]})]},k)})})}const t=a.selected||0,n=a.tab||0,c=[..."Northwind|Platform|Evals|Internal".split("|"),...a.added||[]],o=c[t];return e.jsxs("div",{className:"workspace-agent-usage",children:[e.jsx("style",{children:`.workspace-agent-usage{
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
}[data-theme=light] .workspace-agent-usage{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:r=>{r.key==="Escape"&&x(l=>({...l,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(a.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>s("compact",!(a.compact??!1)),children:[e.jsx(y,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Fieldwork ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:a.navSearch||"",onChange:r=>s("navSearch",r.target.value)}),"Thread|Inbox|Tasks|Memory|Agents|Skills|#Workspace|Schedules|Activity|Usage|Permissions|Settings".split("|").map((r,l)=>{const w=[N,C,z,S,A,W,R][l%7];return r.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:r.slice(1)},r):r.toLowerCase().includes((a.navSearch||"").toLowerCase())?e.jsxs("button",{title:r,className:(a.nav||"Usage")===r?"active":"ghost",onClick:()=>s("nav",r==="Usage"?null:r),children:[e.jsx(w,{size:14}),e.jsx("span",{children:r})]},r):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>s("nav","Alex Morgan"),children:[e.jsx(M,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsxs("section",{className:"body ",children:[e.jsx("div",{className:"bar",children:e.jsx("b",{children:"Usage · November"})}),e.jsxs("div",{className:"stack center",children:[e.jsxs("div",{className:"box fill",children:[e.jsx("small",{children:"Spent in November"}),e.jsx("h1",{children:"€270.88"}),h(1,150),e.jsxs("div",{className:"between",children:[e.jsx("small",{children:"Nov 1"}),e.jsx("small",{children:"Today"})]}),i("Tasks:158|Runs:1,248|Per task:€1.46|Tokens:46.3M")]}),e.jsxs("div",{className:"between",children:[e.jsx("h3",{children:"Where it went"}),g("Projects|Models")]}),e.jsx("div",{className:"list",children:(n?["Sonnet","Opus","GPT-6","Gemini"]:c).map((r,l)=>e.jsxs("button",{className:"item "+(a.selected===l?"active":""),onClick:()=>{s("selected",l)},children:[v(r,l),e.jsx("span",{className:"fill",children:r}),e.jsx("div",{className:"fill",children:u(91-l*13,l)}),"€",[118.82,82.18,46.3,23.6][l]]},r))})]})]}),e.jsxs("aside",{className:"details stack",children:[e.jsxs("div",{className:"row",children:[v(o,t),e.jsx("b",{children:o})]}),e.jsxs("h1",{children:["€",[118.82,82.18,46.3,23.6][t]]}),d(27,3),e.jsx("h3",{children:"What cost the most"}),["Competitor scan","Ingest pipeline","Client dashboard","Weekly update"].map((r,l)=>e.jsxs("div",{className:"between",children:[r,e.jsxs("b",{children:["€",31-l*6,".20"]})]},r))]}),a.nav&&e.jsx("div",{className:"pop",onClick:()=>s("nav",null),children:e.jsxs("div",{className:"box stack",onClick:r=>r.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:a.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>s("nav",null),children:e.jsx(b,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Fieldwork ·"," ",a.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>x({}),children:"Return to Usage"})]})}),a.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>f(null),children:[a.notice,e.jsx(b,{size:12})]})]})]})}I("f",Object.freeze(Object.defineProperty({__proto__:null,default:E},Symbol.toStringTag,{value:"Module"})));function B(){const[a,x]=j.useState({}),s=(i,t)=>x(n=>({...n,[i]:t})),f=i=>s("notice",i),p=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function v(i,t=0){const n=p[t%p.length];return e.jsx("span",{"aria-hidden":!0,className:"mark",style:{color:n,background:n+"21"},children:i.slice(0,1).toUpperCase()})}function u(i,t=0){return e.jsx("div",{className:"rail",children:e.jsx("span",{style:{width:i+"%",background:p[t%p.length]}})})}function g(i=36){return e.jsx("div",{className:"grid",style:{gridTemplateColumns:"repeat("+i+",1fr)",gap:3},children:Array.from({length:i*7},(t,n)=>e.jsx("div",{title:"Activity · "+n*73%95+"%",style:{aspectRatio:"1.08",borderRadius:2,background:"#1396fe",opacity:.12+Math.abs(Math.cos(n*22.2)*Math.sin(n%i*3/i))*.87}},n))})}function d(i){return e.jsx("div",{className:"grid",style:{"--unit":"110px"},children:i.split("|").map((t,n)=>{let[c,o,r]=t.split(":");return e.jsxs("div",{className:"box",children:[e.jsx("small",{children:c}),e.jsxs("div",{className:"row wrap",children:[e.jsx("h2",{children:o}),e.jsx("small",{style:{color:r?.startsWith("-")?"var(--red)":"var(--green)"},children:r})]})]},c)})})}a.selected,a.tab;const h=[..."Support agent|Research agent|Code reviewer|Triage agent|Billing agent|Report writer".split("|"),...a.added||[]];return e.jsxs("div",{className:"workspace-agent-workload",children:[e.jsx("style",{children:`.workspace-agent-workload{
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
}[data-theme=light] .workspace-agent-workload{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:i=>{i.key==="Escape"&&x(t=>({...t,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(a.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>s("compact",!(a.compact??!1)),children:[e.jsx(y,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Northwind ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:a.navSearch||"",onChange:i=>s("navSearch",i.target.value)}),"Overview|Agents|Executions|Workflows|Runs|Workload|Guardrails|Releases".split("|").map((i,t)=>{const n=[N,C,z,S,A,W,R][t%7];return i.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:i.slice(1)},i):i.toLowerCase().includes((a.navSearch||"").toLowerCase())?e.jsxs("button",{title:i,className:(a.nav||"Workload")===i?"active":"ghost",onClick:()=>s("nav",i==="Workload"?null:i),children:[e.jsx(n,{size:14}),e.jsx("span",{children:i})]},i):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>s("nav","Alex Morgan"),children:[e.jsx(M,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsxs("section",{className:"body ",children:[e.jsx("div",{className:"bar",children:e.jsx("b",{children:"Workload"})}),e.jsxs("div",{className:"stack center",children:[d("Runs:1,935:+12%|Busiest hour:12:00|Longest wait:4m 04s"),e.jsx("h3",{children:"Activity"}),e.jsxs("div",{className:"box",children:[g(48),e.jsx("div",{className:"between",children:"00:00　06:00　12:00　18:00"})]}),e.jsx("div",{className:"between",children:e.jsx("h3",{children:"Agents"})}),e.jsx("div",{className:"list",children:h.map((i,t)=>e.jsxs("button",{className:"item "+(a.selected===t?"active":""),onClick:()=>{s("selected",t),f(i+" · "+(80-t*9)+" runs in this period")},children:[v(i,t),e.jsx("span",{className:"fill",children:i}),e.jsx("div",{className:"fill",children:u(91-t*13,t)}),81-t*13,"% · ",780-t*117," runs"]},i))})]})]}),a.nav&&e.jsx("div",{className:"pop",onClick:()=>s("nav",null),children:e.jsxs("div",{className:"box stack",onClick:i=>i.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:a.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>s("nav",null),children:e.jsx(b,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Northwind ·"," ",a.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>x({}),children:"Return to Workload"})]})}),a.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>f(null),children:[a.notice,e.jsx(b,{size:12})]})]})]})}I("g",Object.freeze(Object.defineProperty({__proto__:null,default:B},Symbol.toStringTag,{value:"Module"})));function G(){const[a,x]=j.useState({}),s=(o,r)=>x(l=>({...l,[o]:r})),f=o=>s("notice",o),p=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function v(o,r=0){const l=p[r%p.length];return e.jsx("span",{"aria-hidden":!0,className:"mark",style:{color:l,background:l+"21"},children:o.slice(0,1).toUpperCase()})}function u(o,r=0){return e.jsx("span",{className:"tag",style:{color:p[r%p.length]},children:o})}function g(o,r=!1){let l=a[o]??r;return e.jsx("button",{type:"button",role:"switch","aria-checked":l,"aria-label":o,className:"toggle",onClick:()=>s(o,!l)})}function d(o,r){return e.jsx("select",{"aria-label":o,value:a[o]??r.split("|")[0],onChange:l=>s(o,l.target.value),children:r.split("|").map(l=>e.jsx("option",{children:l},l))})}function h(o="Ask anything…"){return e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"stack",children:(a.messages||[]).map((r,l)=>e.jsxs("div",{className:"stack",children:[e.jsx("div",{className:"box soft",style:{alignSelf:"end"},children:r}),e.jsx("p",{children:c(r)})]},l))}),e.jsxs("form",{className:"box stack",style:{marginTop:"auto"},onSubmit:r=>{r.preventDefault(),a.draft?.trim()&&x(l=>({...l,draft:"",messages:[...l.messages||[],l.draft.trim()]}))},children:[e.jsx("input",{style:{background:"transparent"},"aria-label":"Message",placeholder:o,value:a.draft||"",onChange:r=>s("draft",r.target.value)}),e.jsxs("div",{className:"row",children:[e.jsxs("button",{type:"button",className:"ghost",onClick:()=>s("tools",!a.tools),children:[e.jsx(P,{size:14})," ",a.tools?"Hide tools":"Request approval"]}),e.jsx("span",{className:"fill"}),d("Model","Auto|Sonnet|GPT"),e.jsx("button",{type:"submit","aria-label":"Send message",children:e.jsx(_,{size:14})})]}),a.tools&&e.jsxs("div",{className:"between",children:["Web search ",g("Web search",!0)," Read files"," ",g("Files")]})]})]})}const i=a.selected||0;a.tab;const t=[..."Orchestrator|Research|Analyst|Writer|Publisher".split("|"),...a.added||[]],n=t[i],c=o=>"I’ve added “"+o+"” to the working notes. You can review the updated brief here.";return e.jsxs("div",{className:"workspace-ai-chat-agents",children:[e.jsx("style",{children:`.workspace-ai-chat-agents{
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
& .details{order:-1;width:26%}& .side{order:-2}}[data-theme=light] .workspace-ai-chat-agents{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:o=>{o.key==="Escape"&&x(r=>({...r,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(a.compact??!0?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>s("compact",!(a.compact??!0)),children:[e.jsx(y,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Acme ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:a.navSearch||"",onChange:o=>s("navSearch",o.target.value)}),"New chat|Folders|Integrations|#Projects|Q3 Campaign|Brand assets|Hiring|Research".split("|").map((o,r)=>{const l=[N,C,z,S,A,W,R][r%7];return o.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:o.slice(1)},o):o.toLowerCase().includes((a.navSearch||"").toLowerCase())?e.jsxs("button",{title:o,className:(a.nav||"Agent Run")===o?"active":"ghost",onClick:()=>s("nav",o==="Agent Run"?null:o),children:[e.jsx(l,{size:14}),e.jsx("span",{children:o})]},o):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>s("nav","Alex Morgan"),children:[e.jsx(M,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsxs("section",{className:"body dots stack",children:[e.jsxs("div",{className:"between",children:[e.jsx("b",{children:"Prepare the Q4 board report"}),e.jsxs("div",{className:"row",children:[e.jsx("button",{"aria-label":"Zoom out",onClick:()=>s("zoom",Math.max(65,(a.zoom||100)-10)),children:"−"}),e.jsx("button",{"aria-label":"Zoom in",onClick:()=>s("zoom",Math.min(120,(a.zoom||100)+10)),children:"+"}),e.jsx("button",{className:"primary",onClick:()=>{s("running",!0),s("done",!1),setTimeout(()=>{s("running",!1),s("done",!0)},1800)},disabled:a.running,children:a.running?"Running…":"Run"})]})]}),e.jsxs("div",{style:{margin:"auto",width:"95%",padding:"30px 0",transform:"scale("+(a.zoom||100)/100+")"},children:[e.jsxs("button",{className:"box stack",style:{margin:"0 auto"},onClick:()=>s("selected",0),children:[e.jsx("b",{children:t[0]}),u(a.running?"Running":a.done?"Completed":"Ready",a.done?2:0)]}),e.jsx("div",{style:{width:"50%",height:27,borderRight:"1px solid var(--line)"}}),e.jsx("div",{className:"grid",style:{"--unit":"140px",borderTop:"1px solid var(--line)",paddingTop:13},children:t.slice(1).map((o,r)=>e.jsxs("button",{className:"box stack",style:{alignItems:"start",border:"1px solid "+(i===r+1?"var(--blue)":"var(--line)")},onClick:()=>s("selected",r+1),children:[e.jsxs("div",{className:"row",children:[v(o,r),e.jsx("b",{children:o})]}),e.jsx("small",{children:a[o]||["Read source data","Check the input","Prepare a summary","Review results"][r%4]}),u(a.done?"Done":a.running?"Running":r===0?"Needs you":"Queued",a.done?2:r===0?3:0)]},r))})]}),e.jsxs("div",{className:"box stack",children:[e.jsxs("div",{className:"between",children:[e.jsx("b",{children:n}),u(a.done?"Completed":"Trace",2)]}),e.jsxs("div",{className:"row",children:[e.jsx("input",{className:"fill",placeholder:"Step instructions",value:a[n]||"",onChange:o=>s(n,o.target.value)}),e.jsx("button",{onClick:()=>s("fixed"+n,!0),children:a["fixed"+n]?"Approved":"Approve"})]})]})]}),e.jsxs("aside",{className:"details stack",children:[e.jsx("b",{children:"Assistant"}),e.jsx("div",{className:"box soft",style:{alignSelf:"end",maxWidth:"80%"},children:"Prepare the Q4 board report and send it to the board."}),e.jsx("p",{children:"Research will pull the numbers, the analyst will build the charts, and the writer will prepare a draft."}),e.jsx("button",{onClick:()=>s("connected",!0),children:a.connected?"HubSpot connected":"Connect HubSpot"}),h()]}),a.nav&&e.jsx("div",{className:"pop",onClick:()=>s("nav",null),children:e.jsxs("div",{className:"box stack",onClick:o=>o.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:a.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>s("nav",null),children:e.jsx(b,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Acme ·"," ",a.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>x({}),children:"Return to Agent Run"})]})}),a.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>f(null),children:[a.notice,e.jsx(b,{size:12})]})]})]})}I("h",Object.freeze(Object.defineProperty({__proto__:null,default:G},Symbol.toStringTag,{value:"Module"})))})}}));
