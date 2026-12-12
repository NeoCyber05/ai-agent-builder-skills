System.register(["./runtime.js"],(function(I,U){"use strict";var k,e,j,y,N,C,z,S,A,M,R,q,b,P,T,H,D;return{setters:[g=>{k=g.r,e=g.j,j=g.P,y=g.L,N=g.I,C=g.a,z=g.F,S=g.U,A=g.S,M=g.C,R=g.b,q=g.s,b=g.X,P=g.e,T=g.A,H=g.d,D=g.f}],execute:(function(){function g(){const[a,h]=k.useState({}),s=(n,p)=>h(t=>({...t,[n]:p})),u=n=>s("notice",n);function x(n,p=!1){let t=a[n]??p;return e.jsx("button",{type:"button",role:"switch","aria-checked":t,"aria-label":n,className:"toggle",onClick:()=>s(n,!t)})}function f(n,p){return e.jsx("select",{"aria-label":n,value:a[n]??p.split("|")[0],onChange:t=>s(n,t.target.value),children:p.split("|").map(t=>e.jsx("option",{children:t},t))})}function m(n="Ask anything…"){return e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"stack",children:(a.messages||[]).map((p,t)=>e.jsxs("div",{className:"stack",children:[e.jsx("div",{className:"box soft",style:{alignSelf:"end"},children:p}),e.jsx("p",{children:w(p)})]},t))}),e.jsxs("form",{className:"box stack",style:{marginTop:"auto"},onSubmit:p=>{p.preventDefault(),a.draft?.trim()&&h(t=>({...t,draft:"",messages:[...t.messages||[],t.draft.trim()]}))},children:[e.jsx("input",{style:{background:"transparent"},"aria-label":"Message",placeholder:n,value:a.draft||"",onChange:p=>s("draft",p.target.value)}),e.jsxs("div",{className:"row",children:[e.jsxs("button",{type:"button",className:"ghost",onClick:()=>s("tools",!a.tools),children:[e.jsx(P,{size:14})," ",a.tools?"Hide tools":"Request approval"]}),e.jsx("span",{className:"fill"}),f("Model","Auto|Sonnet|GPT"),e.jsx("button",{type:"submit","aria-label":"Send message",children:e.jsx(T,{size:14})})]}),a.tools&&e.jsxs("div",{className:"between",children:["Web search ",x("Web search",!0)," Read files"," ",x("Files")]})]})]})}a.selected,a.tab;const w=n=>"I’ve added “"+n+"” to the working notes. You can review the updated brief here.";return e.jsxs("div",{className:"workspace-agent-chat-progress",children:[e.jsx("style",{children:`.workspace-agent-chat-progress{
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
}[data-theme=light] .workspace-agent-chat-progress{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:n=>{n.key==="Escape"&&h(p=>({...p,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(a.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>s("compact",!(a.compact??!1)),children:[e.jsx(j,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Acme ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:a.navSearch||"",onChange:n=>s("navSearch",n.target.value)}),"New chat|Folders|Integrations|#Projects|Q3 Campaign|Brand assets|Hiring|Research".split("|").map((n,p)=>{const t=[y,N,C,z,S,A,M][p%7];return n.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:n.slice(1)},n):n.toLowerCase().includes((a.navSearch||"").toLowerCase())?e.jsxs("button",{title:n,className:(a.nav||"New chat")===n?"active":"ghost",onClick:()=>s("nav",n==="New chat"?null:n),children:[e.jsx(t,{size:14}),e.jsx("span",{children:n})]},n):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>s("nav","Alex Morgan"),children:[e.jsx(R,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsx("section",{className:"body ",children:e.jsxs("div",{className:"stack",style:{margin:"0 auto",maxWidth:650,minHeight:"100%",padding:"2%"},children:[e.jsx("div",{className:"box soft",style:{alignSelf:"end",maxWidth:"80%"},children:"Can you automate the follow-up after our sales calls? The notes are in Notion, the team list is in Drive."}),e.jsxs("div",{className:"row",children:[e.jsx(q,{size:15,color:"var(--blue)"}),e.jsx("b",{children:"Assistant"})]}),e.jsx("p",{children:"I read your last twelve call notes. The notes are in a Notion database and every owner has a matching entry in Drive."}),e.jsx("div",{className:"box",children:"↗ drive.read_file　Team Directory"}),e.jsx("b",{children:"What happens after each call"}),e.jsxs("p",{children:["① Read each call note",e.jsx("br",{}),"② Match the owner to a team email",e.jsx("br",{}),"③ Send a follow-up with the next steps"]}),e.jsx("div",{className:"box soft",style:{alignSelf:"end",maxWidth:"80%"},children:"How do you match the names?"}),e.jsx("p",{children:"I matched the person field against the directory by email."}),m()]})}),e.jsxs("aside",{className:"details stack",children:[e.jsx("b",{children:"Progress"}),e.jsx("p",{children:"3 steps"}),["Draft team email","Find owners in Drive","Prepare follow-up"].map(n=>e.jsxs("div",{className:"between",children:[n,x(n,!0)]},n)),e.jsx("h3",{children:"Outputs"}),["Northwind follow-up","Team Directory","Offer template","call-notes.md"].map(n=>e.jsx("button",{className:"item",onClick:()=>u(n+" · Ready for review"),children:n},n)),e.jsx("h3",{children:"Used in this session"}),e.jsxs("small",{children:["Uploads · 1",e.jsx("br",{}),"Connected apps · 3",e.jsx("br",{}),"Web search · 2 pages"]})]}),a.nav&&e.jsx("div",{className:"pop",onClick:()=>s("nav",null),children:e.jsxs("div",{className:"box stack",onClick:n=>n.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:a.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>s("nav",null),children:e.jsx(b,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Acme ·"," ",a.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>h({}),children:"Return to New chat"})]})}),a.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>u(null),children:[a.notice,e.jsx(b,{size:12})]})]})]})}I("a",Object.freeze(Object.defineProperty({__proto__:null,default:g},Symbol.toStringTag,{value:"Module"})));function O(){const[a,h]=k.useState({}),s=(l,o)=>h(d=>({...d,[l]:o})),u=l=>s("notice",l),x=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function f(l,o=0){return e.jsx("span",{className:"tag",style:{color:x[o%x.length]},children:l})}function m(l,o=0){return e.jsx("div",{className:"rail",children:e.jsx("span",{style:{width:l+"%",background:x[o%x.length]}})})}function w(l){return e.jsx("div",{className:"grid",style:{"--unit":"110px"},children:l.split("|").map((o,d)=>{let[i,r,c]=o.split(":");return e.jsxs("div",{className:"box",children:[e.jsx("small",{children:i}),e.jsxs("div",{className:"row wrap",children:[e.jsx("h2",{children:r}),e.jsx("small",{style:{color:c?.startsWith("-")?"var(--red)":"var(--green)"},children:c})]})]},i)})})}const n=a.selected||0;a.tab;const p=[..."Pull Q3 revenue and churn|Read last quarter’s board memo|Update the memo draft|Send the draft to Maya|Book a review".split("|"),...a.added||[]],t=p[n];return e.jsxs("div",{className:"workspace-agent-run",children:[e.jsx("style",{children:`.workspace-agent-run{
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
}[data-theme=light] .workspace-agent-run{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:l=>{l.key==="Escape"&&h(o=>({...o,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(a.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>s("compact",!(a.compact??!1)),children:[e.jsx(j,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Acme ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:a.navSearch||"",onChange:l=>s("navSearch",l.target.value)}),"New chat|Folders|Integrations|#Projects|Q3 Campaign|Brand assets|Hiring|Research".split("|").map((l,o)=>{const d=[y,N,C,z,S,A,M][o%7];return l.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:l.slice(1)},l):l.toLowerCase().includes((a.navSearch||"").toLowerCase())?e.jsxs("button",{title:l,className:(a.nav||"Run")===l?"active":"ghost",onClick:()=>s("nav",l==="Run"?null:l),children:[e.jsx(d,{size:14}),e.jsx("span",{children:l})]},l):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>s("nav","Alex Morgan"),children:[e.jsx(R,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsxs("section",{className:"body stack",children:[e.jsx("h1",{children:"Prepare the Q3 board update"}),m((n+1)*20),w("Steps:5|Tool calls:8|Time:04m|Cost:$0.14"),e.jsxs("div",{className:"box stack",children:[e.jsx("h3",{children:"Plan"}),p.map((l,o)=>e.jsxs("button",{className:"item",onClick:()=>s("selected",o),children:[o<=n?e.jsx(H,{size:14}):e.jsx(D,{size:14}),l]},l))]}),e.jsx("h3",{children:"Activity"}),e.jsx("p",{children:t}),e.jsx("small",{children:"Read Q3 numbers from Stripe and Drive"})]}),e.jsxs("aside",{className:"details stack",children:[" ",e.jsx("b",{children:"Draft"}),e.jsx("p",{children:"Revenue grew 16% this quarter. Churn improved to 2.1%, led by gains in enterprise accounts."}),a[t]?f(a[t],2):e.jsxs("div",{className:"row",children:[e.jsx("button",{onClick:()=>s(t,"Rejected"),children:"Reject"}),e.jsxs("button",{className:"primary",onClick:()=>s(t,"Approved"),children:[e.jsx(H,{size:13}),"Approve"]})]}),e.jsx("h3",{children:"Files"}),e.jsx("p",{children:"board-memo.md"}),e.jsx("p",{children:"q3-revenue.csv"})]}),a.nav&&e.jsx("div",{className:"pop",onClick:()=>s("nav",null),children:e.jsxs("div",{className:"box stack",onClick:l=>l.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:a.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>s("nav",null),children:e.jsx(b,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Acme ·"," ",a.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>h({}),children:"Return to Run"})]})}),a.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>u(null),children:[a.notice,e.jsx(b,{size:12})]})]})]})}I("b",Object.freeze(Object.defineProperty({__proto__:null,default:O},Symbol.toStringTag,{value:"Module"})));function L(){const[a,h]=k.useState({}),s=(t,l)=>h(o=>({...o,[t]:l})),u=t=>s("notice",t),x=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function f(t,l=0){return e.jsx("span",{className:"tag",style:{color:x[l%x.length]},children:t})}function m(t,l=!1){let o=a[t]??l;return e.jsx("button",{type:"button",role:"switch","aria-checked":o,"aria-label":t,className:"toggle",onClick:()=>s(t,!o)})}function w(t,l){return e.jsx("select",{"aria-label":t,value:a[t]??l.split("|")[0],onChange:o=>s(t,o.target.value),children:l.split("|").map(o=>e.jsx("option",{children:o},o))})}function n(t="Ask anything…"){return e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"stack",children:(a.messages||[]).map((l,o)=>e.jsxs("div",{className:"stack",children:[e.jsx("div",{className:"box soft",style:{alignSelf:"end"},children:l}),e.jsx("p",{children:p(l)})]},o))}),e.jsxs("form",{className:"box stack",style:{marginTop:"auto"},onSubmit:l=>{l.preventDefault(),a.draft?.trim()&&h(o=>({...o,draft:"",messages:[...o.messages||[],o.draft.trim()]}))},children:[e.jsx("input",{style:{background:"transparent"},"aria-label":"Message",placeholder:t,value:a.draft||"",onChange:l=>s("draft",l.target.value)}),e.jsxs("div",{className:"row",children:[e.jsxs("button",{type:"button",className:"ghost",onClick:()=>s("tools",!a.tools),children:[e.jsx(P,{size:14})," ",a.tools?"Hide tools":"Request approval"]}),e.jsx("span",{className:"fill"}),w("Model","Auto|Sonnet|GPT"),e.jsx("button",{type:"submit","aria-label":"Send message",children:e.jsx(T,{size:14})})]}),a.tools&&e.jsxs("div",{className:"between",children:["Web search ",m("Web search",!0)," Read files"," ",m("Files")]})]})]})}a.selected,a.tab;const p=t=>"I’ve added “"+t+"” to the working notes. You can review the updated brief here.";return e.jsxs("div",{className:"workspace-ai-chat-connection",children:[e.jsx("style",{children:`.workspace-ai-chat-connection{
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
& .details{width:67%;background:var(--page);padding:4cqw}& .body{background:var(--tile)}}[data-theme=light] .workspace-ai-chat-connection{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:t=>{t.key==="Escape"&&h(l=>({...l,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(a.compact??!0?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>s("compact",!(a.compact??!0)),children:[e.jsx(j,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Acme ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:a.navSearch||"",onChange:t=>s("navSearch",t.target.value)}),"New chat|Folders|Integrations|#Projects|Q3 Campaign|Brand assets|Hiring|Research".split("|").map((t,l)=>{const o=[y,N,C,z,S,A,M][l%7];return t.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:t.slice(1)},t):t.toLowerCase().includes((a.navSearch||"").toLowerCase())?e.jsxs("button",{title:t,className:(a.nav||"New chat")===t?"active":"ghost",onClick:()=>s("nav",t==="New chat"?null:t),children:[e.jsx(o,{size:14}),e.jsx("span",{children:t})]},t):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>s("nav","Alex Morgan"),children:[e.jsx(R,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsx("section",{className:"body ",children:e.jsxs("div",{className:"stack",style:{margin:"0 auto",maxWidth:650,minHeight:"100%",padding:"2%"},children:[e.jsx("div",{className:"box soft",style:{alignSelf:"end",maxWidth:"80%"},children:"Write post fails with a 401 since Monday. Can you fix the OpenAI connection?"}),e.jsxs("div",{className:"row",children:[e.jsx(q,{size:15,color:"var(--blue)"}),e.jsx("b",{children:"Assistant"})]}),e.jsx("p",{children:"The organization ID and API key belong to different workspaces. I can test the matching organization before saving."}),n()]})}),e.jsxs("aside",{className:"details stack",children:[e.jsx("b",{children:"OpenAI"}),e.jsx("h3",{children:"Settings"}),e.jsxs("div",{className:"box stack",children:[e.jsx("small",{children:"API key · sk-demo••••••••"}),e.jsxs("label",{children:["Organization"," ",e.jsx("input",{value:a.org??"org_old",onChange:t=>{s("org",t.target.value),s("tested",!1)}})]}),e.jsx("small",{children:"Base URL · api.openai.com"})]}),e.jsx("h3",{children:"Checks"}),["Reached server","API key active","Key and organization match","Model answers","Usage left"].map((t,l)=>e.jsxs("div",{className:"item",children:[f(l===2&&!a.tested?"!":"✓",l===2&&!a.tested?3:2),t]},t)),e.jsx("button",{onClick:()=>{s("org","org_northwind"),s("tested",!0)},children:"Repair and test"}),e.jsx("button",{disabled:!a.tested,onClick:()=>u("Connection saved locally"),children:"Save connection"})]}),a.nav&&e.jsx("div",{className:"pop",onClick:()=>s("nav",null),children:e.jsxs("div",{className:"box stack",onClick:t=>t.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:a.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>s("nav",null),children:e.jsx(b,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Acme ·"," ",a.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>h({}),children:"Return to New chat"})]})}),a.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>u(null),children:[a.notice,e.jsx(b,{size:12})]})]})]})}I("c",Object.freeze(Object.defineProperty({__proto__:null,default:L},Symbol.toStringTag,{value:"Module"})));function B(){const[a,h]=k.useState({}),s=(d,i)=>h(r=>({...r,[d]:i})),u=d=>s("notice",d),x=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function f(d,i=!1){let r=a[d]??i;return e.jsx("button",{type:"button",role:"switch","aria-checked":r,"aria-label":d,className:"toggle",onClick:()=>s(d,!r)})}function m(d,i="tab"){return e.jsx("div",{className:"row wrap",style:{gap:2},children:d.split("|").map((r,c)=>e.jsx("button",{"aria-pressed":(a[i]||0)===c,className:(a[i]||0)===c?"active":"ghost",onClick:()=>s(i,c),children:r},r))})}function w(d=1,i=165){return e.jsxs("svg",{width:"100%",height:i,viewBox:"0 0 600 180",preserveAspectRatio:"none",role:"img","aria-label":"Weekly trend",children:[[30,75,120,165].map(r=>e.jsx("path",{d:"M0 "+r+"H600",stroke:"var(--line)",strokeWidth:".7"},r)),Array.from({length:d},(r,c)=>{let v=Array.from({length:13},(_,W)=>[W*50,Math.min(170,Math.max(8,(d===1?148:46+c*27)-W*(d===1?9:1.7)+Math.sin(W*.84+c*2)*12+Math.cos(W*2.1)*5+(a.tab||0)*Math.cos(W)*8))].join(",")).join(" ");return e.jsxs("g",{children:[e.jsx("polygon",{points:"0,180 "+v+" 600,180",fill:x[c],opacity:d===1?.08:.025}),e.jsx("polyline",{points:v,stroke:x[c],strokeWidth:"1.55",fill:"none"})]},c)})]})}function n(d){return e.jsx("div",{className:"grid",style:{"--unit":"110px"},children:d.split("|").map((i,r)=>{let[c,v,_]=i.split(":");return e.jsxs("div",{className:"box",children:[e.jsx("small",{children:c}),e.jsxs("div",{className:"row wrap",children:[e.jsx("h2",{children:v}),e.jsx("small",{style:{color:_?.startsWith("-")?"var(--red)":"var(--green)"},children:_})]})]},c)})})}function p(d,i){return e.jsx("select",{"aria-label":d,value:a[d]??i.split("|")[0],onChange:r=>s(d,r.target.value),children:i.split("|").map(r=>e.jsx("option",{children:r},r))})}function t(d="Ask anything…"){return e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"stack",children:(a.messages||[]).map((i,r)=>e.jsxs("div",{className:"stack",children:[e.jsx("div",{className:"box soft",style:{alignSelf:"end"},children:i}),e.jsx("p",{children:o(i)})]},r))}),e.jsxs("form",{className:"box stack",style:{marginTop:"auto"},onSubmit:i=>{i.preventDefault(),a.draft?.trim()&&h(r=>({...r,draft:"",messages:[...r.messages||[],r.draft.trim()]}))},children:[e.jsx("input",{style:{background:"transparent"},"aria-label":"Message",placeholder:d,value:a.draft||"",onChange:i=>s("draft",i.target.value)}),e.jsxs("div",{className:"row",children:[e.jsxs("button",{type:"button",className:"ghost",onClick:()=>s("tools",!a.tools),children:[e.jsx(P,{size:14})," ",a.tools?"Hide tools":"Request approval"]}),e.jsx("span",{className:"fill"}),p("Model","Auto|Sonnet|GPT"),e.jsx("button",{type:"submit","aria-label":"Send message",children:e.jsx(T,{size:14})})]}),a.tools&&e.jsxs("div",{className:"between",children:["Web search ",f("Web search",!0)," Read files"," ",f("Files")]})]})]})}a.selected;const l=a.tab||0,o=d=>"I’ve added “"+d+"” to the working notes. You can review the updated brief here.";return e.jsxs("div",{className:"workspace-ai-chat-revenue",children:[e.jsx("style",{children:`.workspace-ai-chat-revenue{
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
}[data-theme=light] .workspace-ai-chat-revenue{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:d=>{d.key==="Escape"&&h(i=>({...i,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(a.compact??!0?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>s("compact",!(a.compact??!0)),children:[e.jsx(j,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Acme ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:a.navSearch||"",onChange:d=>s("navSearch",d.target.value)}),"New chat|Folders|Integrations|#Projects|Q3 Campaign|Brand assets|Hiring|Research".split("|").map((d,i)=>{const r=[y,N,C,z,S,A,M][i%7];return d.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:d.slice(1)},d):d.toLowerCase().includes((a.navSearch||"").toLowerCase())?e.jsxs("button",{title:d,className:(a.nav||"New chat")===d?"active":"ghost",onClick:()=>s("nav",d==="New chat"?null:d),children:[e.jsx(r,{size:14}),e.jsx("span",{children:d})]},d):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>s("nav","Alex Morgan"),children:[e.jsx(R,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsx("section",{className:"body ",children:e.jsxs("div",{className:"stack",style:{margin:"0 auto",maxWidth:650,minHeight:"100%",padding:"2%"},children:[e.jsx("div",{className:"box soft",style:{alignSelf:"end",maxWidth:"80%"},children:"How did revenue develop last quarter?"}),e.jsxs("div",{className:"row",children:[e.jsx(q,{size:15,color:"var(--blue)"}),e.jsx("b",{children:"Assistant"})]}),e.jsx("p",{children:"Q3 closed at $1.24M, up 16% year over year. Growth was steady through August and jumped in September."}),n("Revenue:$1.24M:+16%|New MRR:$86K:+9.4%|Churn:2.1%:-0.6%"),e.jsxs("div",{className:"box",children:[e.jsx("small",{children:["Weekly revenue","Revenue by region","Q4 forecast"][l]}),w([2,4,1][l]),e.jsxs("div",{className:"between",children:["W27 ",e.jsx("small",{children:"W32"})," W39"]})]}),m("This year|Split by region|Forecast Q4"),e.jsx("p",{children:["September brought the strongest growth.","North America leads, followed by Europe.","At this pace Q4 could reach $1.38M."][l]}),t()]})}),a.nav&&e.jsx("div",{className:"pop",onClick:()=>s("nav",null),children:e.jsxs("div",{className:"box stack",onClick:d=>d.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:a.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>s("nav",null),children:e.jsx(b,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Acme ·"," ",a.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>h({}),children:"Return to New chat"})]})}),a.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>u(null),children:[a.notice,e.jsx(b,{size:12})]})]})]})}I("d",Object.freeze(Object.defineProperty({__proto__:null,default:B},Symbol.toStringTag,{value:"Module"})));function Q(){const[a,h]=k.useState({}),s=(i,r)=>h(c=>({...c,[i]:r})),u=i=>s("notice",i),x=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function f(i,r=!1){let c=a[i]??r;return e.jsx("button",{type:"button",role:"switch","aria-checked":c,"aria-label":i,className:"toggle",onClick:()=>s(i,!c)})}function m(i,r="tab"){return e.jsx("div",{className:"row wrap",style:{gap:2},children:i.split("|").map((c,v)=>e.jsx("button",{"aria-pressed":(a[r]||0)===v,className:(a[r]||0)===v?"active":"ghost",onClick:()=>s(r,v),children:c},c))})}function w(i=1,r=165){return e.jsxs("svg",{width:"100%",height:r,viewBox:"0 0 600 180",preserveAspectRatio:"none",role:"img","aria-label":"Weekly trend",children:[[30,75,120,165].map(c=>e.jsx("path",{d:"M0 "+c+"H600",stroke:"var(--line)",strokeWidth:".7"},c)),Array.from({length:i},(c,v)=>{let _=Array.from({length:13},(W,F)=>[F*50,Math.min(170,Math.max(8,(i===1?148:46+v*27)-F*(i===1?9:1.7)+Math.sin(F*.84+v*2)*12+Math.cos(F*2.1)*5+(a.tab||0)*Math.cos(F)*8))].join(",")).join(" ");return e.jsxs("g",{children:[e.jsx("polygon",{points:"0,180 "+_+" 600,180",fill:x[v],opacity:i===1?.08:.025}),e.jsx("polyline",{points:_,stroke:x[v],strokeWidth:"1.55",fill:"none"})]},v)})]})}function n(i){return e.jsx("div",{className:"grid",style:{"--unit":"110px"},children:i.split("|").map((r,c)=>{let[v,_,W]=r.split(":");return e.jsxs("div",{className:"box",children:[e.jsx("small",{children:v}),e.jsxs("div",{className:"row wrap",children:[e.jsx("h2",{children:_}),e.jsx("small",{style:{color:W?.startsWith("-")?"var(--red)":"var(--green)"},children:W})]})]},v)})})}function p(i,r){return e.jsx("select",{"aria-label":i,value:a[i]??r.split("|")[0],onChange:c=>s(i,c.target.value),children:r.split("|").map(c=>e.jsx("option",{children:c},c))})}function t(i="Ask anything…"){return e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"stack",children:(a.messages||[]).map((r,c)=>e.jsxs("div",{className:"stack",children:[e.jsx("div",{className:"box soft",style:{alignSelf:"end"},children:r}),e.jsx("p",{children:o(r)})]},c))}),e.jsxs("form",{className:"box stack",style:{marginTop:"auto"},onSubmit:r=>{r.preventDefault(),a.draft?.trim()&&h(c=>({...c,draft:"",messages:[...c.messages||[],c.draft.trim()]}))},children:[e.jsx("input",{style:{background:"transparent"},"aria-label":"Message",placeholder:i,value:a.draft||"",onChange:r=>s("draft",r.target.value)}),e.jsxs("div",{className:"row",children:[e.jsxs("button",{type:"button",className:"ghost",onClick:()=>s("tools",!a.tools),children:[e.jsx(P,{size:14})," ",a.tools?"Hide tools":"Request approval"]}),e.jsx("span",{className:"fill"}),p("Model","Auto|Sonnet|GPT"),e.jsx("button",{type:"submit","aria-label":"Send message",children:e.jsx(T,{size:14})})]}),a.tools&&e.jsxs("div",{className:"between",children:["Web search ",f("Web search",!0)," Read files"," ",f("Files")]})]})]})}a.selected;const l=a.tab||0,o=i=>"I’ve added “"+i+"” to the working notes. You can review the updated brief here.",d=["Cache prompts","Route short tasks","Limit replies"];return e.jsxs("div",{className:"workspace-ai-chat-spend",children:[e.jsx("style",{children:`.workspace-ai-chat-spend{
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
}[data-theme=light] .workspace-ai-chat-spend{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:i=>{i.key==="Escape"&&h(r=>({...r,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(a.compact??!0?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>s("compact",!(a.compact??!0)),children:[e.jsx(j,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Acme ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:a.navSearch||"",onChange:i=>s("navSearch",i.target.value)}),"New chat|Folders|Integrations|#Projects|Q3 Campaign|Brand assets|Hiring|Research".split("|").map((i,r)=>{const c=[y,N,C,z,S,A,M][r%7];return i.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:i.slice(1)},i):i.toLowerCase().includes((a.navSearch||"").toLowerCase())?e.jsxs("button",{title:i,className:(a.nav||"New chat")===i?"active":"ghost",onClick:()=>s("nav",i==="New chat"?null:i),children:[e.jsx(c,{size:14}),e.jsx("span",{children:i})]},i):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>s("nav","Alex Morgan"),children:[e.jsx(R,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsx("section",{className:"body ",children:e.jsxs("div",{className:"stack",style:{margin:"0 auto",maxWidth:650,minHeight:"100%",padding:"2%"},children:[e.jsxs("div",{className:"row",children:[e.jsx(q,{size:15,color:"var(--blue)"}),e.jsx("b",{children:"Assistant"})]}),e.jsx("p",{children:"You spent $48.2K on AI this month, up 22% from October. Opus accounts for more than half."}),n("Spend this month:$48.2K:-22%|Cost per user:$3.10:-6%|Runs:18.4K:+3.5%"),e.jsxs("div",{className:"box",children:[e.jsx("b",{children:"November"}),l===1?w(2):e.jsx("div",{className:"row",style:{alignItems:"end",height:160},children:["Anthropic","OpenAI","Google"].map((i,r)=>e.jsxs("button",{className:"ghost fill stack",onClick:()=>u(i+" · "+[71,21,8][r]+"%"),children:[e.jsx("div",{style:{height:[103,30,11][r],background:x[[3,2,0][r]],width:58}}),i]},i))})]}),m("By provider|Show trend|Where can we save?"),l===2&&e.jsxs("div",{className:"box stack",children:[d.map(i=>e.jsxs("label",{className:"between",children:[i,e.jsx("input",{type:"range",max:"10",value:a[i]||0,onChange:r=>s(i,+r.target.value)})]},i)),e.jsxs("h2",{children:["Forecast · USD"," ",(48200*(1-d.reduce((i,r)=>i+(a[r]||0),0)/100)).toFixed(0)]})]}),t()]})}),a.nav&&e.jsx("div",{className:"pop",onClick:()=>s("nav",null),children:e.jsxs("div",{className:"box stack",onClick:i=>i.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:a.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>s("nav",null),children:e.jsx(b,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Acme ·"," ",a.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>h({}),children:"Return to New chat"})]})}),a.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>u(null),children:[a.notice,e.jsx(b,{size:12})]})]})]})}I("e",Object.freeze(Object.defineProperty({__proto__:null,default:Q},Symbol.toStringTag,{value:"Module"})));function K(){const[a,h]=k.useState({}),s=(i,r)=>h(c=>({...c,[i]:r})),u=i=>s("notice",i),x=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function f(i,r=0){const c=x[r%x.length];return e.jsx("span",{"aria-hidden":!0,className:"mark",style:{color:c,background:c+"21"},children:i.slice(0,1).toUpperCase()})}function m(i,r=0){return e.jsx("span",{className:"tag",style:{color:x[r%x.length]},children:i})}function w(i,r=!1){let c=a[i]??r;return e.jsx("button",{type:"button",role:"switch","aria-checked":c,"aria-label":i,className:"toggle",onClick:()=>s(i,!c)})}function n(i,r){return e.jsx("select",{"aria-label":i,value:a[i]??r.split("|")[0],onChange:c=>s(i,c.target.value),children:r.split("|").map(c=>e.jsx("option",{children:c},c))})}function p(i="Ask anything…"){return e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"stack",children:(a.messages||[]).map((r,c)=>e.jsxs("div",{className:"stack",children:[e.jsx("div",{className:"box soft",style:{alignSelf:"end"},children:r}),e.jsx("p",{children:d(r)})]},c))}),e.jsxs("form",{className:"box stack",style:{marginTop:"auto"},onSubmit:r=>{r.preventDefault(),a.draft?.trim()&&h(c=>({...c,draft:"",messages:[...c.messages||[],c.draft.trim()]}))},children:[e.jsx("input",{style:{background:"transparent"},"aria-label":"Message",placeholder:i,value:a.draft||"",onChange:r=>s("draft",r.target.value)}),e.jsxs("div",{className:"row",children:[e.jsxs("button",{type:"button",className:"ghost",onClick:()=>s("tools",!a.tools),children:[e.jsx(P,{size:14})," ",a.tools?"Hide tools":"Request approval"]}),e.jsx("span",{className:"fill"}),n("Model","Auto|Sonnet|GPT"),e.jsx("button",{type:"submit","aria-label":"Send message",children:e.jsx(T,{size:14})})]}),a.tools&&e.jsxs("div",{className:"between",children:["Web search ",w("Web search",!0)," Read files"," ",w("Files")]})]})]})}const t=a.selected||0;a.tab;const l=[..."Read content ideas|Write post|Check post|Ask for a brief".split("|"),...a.added||[]],o=l[t],d=i=>"I’ve added “"+i+"” to the working notes. You can review the updated brief here.";return e.jsxs("div",{className:"workspace-ai-chat-workflow",children:[e.jsx("style",{children:`.workspace-ai-chat-workflow{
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
& .details{order:-1;width:26%}& .side{order:-2}}[data-theme=light] .workspace-ai-chat-workflow{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:i=>{i.key==="Escape"&&h(r=>({...r,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(a.compact??!0?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>s("compact",!(a.compact??!0)),children:[e.jsx(j,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Acme ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:a.navSearch||"",onChange:i=>s("navSearch",i.target.value)}),"New chat|Folders|Integrations|#Projects|Q3 Campaign|Brand assets|Hiring|Research".split("|").map((i,r)=>{const c=[y,N,C,z,S,A,M][r%7];return i.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:i.slice(1)},i):i.toLowerCase().includes((a.navSearch||"").toLowerCase())?e.jsxs("button",{title:i,className:(a.nav||"Workflow Builder")===i?"active":"ghost",onClick:()=>s("nav",i==="Workflow Builder"?null:i),children:[e.jsx(c,{size:14}),e.jsx("span",{children:i})]},i):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>s("nav","Alex Morgan"),children:[e.jsx(R,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsxs("section",{className:"body dots stack",children:[e.jsxs("div",{className:"between",children:[e.jsx("b",{children:"Weekly content posts"}),e.jsxs("div",{className:"row",children:[e.jsx("button",{"aria-label":"Zoom out",onClick:()=>s("zoom",Math.max(65,(a.zoom||100)-10)),children:"−"}),e.jsx("button",{"aria-label":"Zoom in",onClick:()=>s("zoom",Math.min(120,(a.zoom||100)+10)),children:"+"}),e.jsx("button",{className:"primary",onClick:()=>{s("running",!0),s("done",!1),setTimeout(()=>{s("running",!1),s("done",!0)},1800)},disabled:a.running,children:a.running?"Running…":"Run"})]})]}),e.jsxs("div",{style:{margin:"auto",width:"95%",padding:"30px 0",transform:"scale("+(a.zoom||100)/100+")"},children:[e.jsxs("button",{className:"box stack",style:{margin:"0 auto"},onClick:()=>s("selected",0),children:[e.jsx("b",{children:l[0]}),m(a.running?"Running":a.done?"Completed":"Ready",a.done?2:0)]}),e.jsx("div",{style:{width:"50%",height:27,borderRight:"1px solid var(--line)"}}),e.jsx("div",{className:"grid",style:{"--unit":"140px",borderTop:"1px solid var(--line)",paddingTop:13},children:l.slice(1).map((i,r)=>e.jsxs("button",{className:"box stack",style:{alignItems:"start",border:"1px solid "+(t===r+1?"var(--blue)":"var(--line)")},onClick:()=>s("selected",r+1),children:[e.jsxs("div",{className:"row",children:[f(i,r),e.jsx("b",{children:i})]}),e.jsx("small",{children:a[i]||["Read source data","Check the input","Prepare a summary","Review results"][r%4]}),m(a.done?"Done":a.running?"Running":r===0?"Needs you":"Queued",a.done?2:r===0?3:0)]},r))})]}),e.jsxs("div",{className:"box stack",children:[e.jsxs("div",{className:"between",children:[e.jsx("b",{children:o}),m(a.done?"Completed":"Trace",2)]}),e.jsxs("div",{className:"row",children:[e.jsx("input",{className:"fill",placeholder:"Step instructions",value:a[o]||"",onChange:i=>s(o,i.target.value)}),e.jsx("button",{onClick:()=>s("fixed"+o,!0),children:a["fixed"+o]?"Approved":"Approve"})]})]})]}),e.jsxs("aside",{className:"details stack",children:[e.jsx("b",{children:"Assistant"}),e.jsx("div",{className:"box soft",style:{alignSelf:"end",maxWidth:"80%"},children:"Every Monday, turn my content ideas into Instagram posts."}),e.jsx("p",{children:"I will read the ideas sheet each Monday, draft a caption, check the post and ask you for any missing details."}),p()]}),a.nav&&e.jsx("div",{className:"pop",onClick:()=>s("nav",null),children:e.jsxs("div",{className:"box stack",onClick:i=>i.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:a.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>s("nav",null),children:e.jsx(b,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Acme ·"," ",a.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>h({}),children:"Return to Workflow Builder"})]})}),a.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>u(null),children:[a.notice,e.jsx(b,{size:12})]})]})]})}I("f",Object.freeze(Object.defineProperty({__proto__:null,default:K},Symbol.toStringTag,{value:"Module"})));function E(){const[a,h]=k.useState({}),s=(n,p)=>h(t=>({...t,[n]:p})),u=n=>s("notice",n);function x(n,p=!1){let t=a[n]??p;return e.jsx("button",{type:"button",role:"switch","aria-checked":t,"aria-label":n,className:"toggle",onClick:()=>s(n,!t)})}function f(n,p){return e.jsx("select",{"aria-label":n,value:a[n]??p.split("|")[0],onChange:t=>s(n,t.target.value),children:p.split("|").map(t=>e.jsx("option",{children:t},t))})}function m(n="Ask anything…"){return e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"stack",children:(a.messages||[]).map((p,t)=>e.jsxs("div",{className:"stack",children:[e.jsx("div",{className:"box soft",style:{alignSelf:"end"},children:p}),e.jsx("p",{children:w(p)})]},t))}),e.jsxs("form",{className:"box stack",style:{marginTop:"auto"},onSubmit:p=>{p.preventDefault(),a.draft?.trim()&&h(t=>({...t,draft:"",messages:[...t.messages||[],t.draft.trim()]}))},children:[e.jsx("input",{style:{background:"transparent"},"aria-label":"Message",placeholder:n,value:a.draft||"",onChange:p=>s("draft",p.target.value)}),e.jsxs("div",{className:"row",children:[e.jsxs("button",{type:"button",className:"ghost",onClick:()=>s("tools",!a.tools),children:[e.jsx(P,{size:14})," ",a.tools?"Hide tools":"Request approval"]}),e.jsx("span",{className:"fill"}),f("Model","Auto|Sonnet|GPT"),e.jsx("button",{type:"submit","aria-label":"Send message",children:e.jsx(T,{size:14})})]}),a.tools&&e.jsxs("div",{className:"between",children:["Web search ",x("Web search",!0)," Read files"," ",x("Files")]})]})]})}a.selected,a.tab;const w=n=>"I’ve added “"+n+"” to the working notes. You can review the updated brief here.";return e.jsxs("div",{className:"workspace-assistant-home",children:[e.jsx("style",{children:`.workspace-assistant-home{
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
}[data-theme=light] .workspace-assistant-home{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:n=>{n.key==="Escape"&&h(p=>({...p,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(a.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>s("compact",!(a.compact??!1)),children:[e.jsx(j,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Acme ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:a.navSearch||"",onChange:n=>s("navSearch",n.target.value)}),"New chat|Folders|Integrations|#Projects|Q3 Campaign|Brand assets|Hiring|Research".split("|").map((n,p)=>{const t=[y,N,C,z,S,A,M][p%7];return n.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:n.slice(1)},n):n.toLowerCase().includes((a.navSearch||"").toLowerCase())?e.jsxs("button",{title:n,className:(a.nav||"New chat")===n?"active":"ghost",onClick:()=>s("nav",n==="New chat"?null:n),children:[e.jsx(t,{size:14}),e.jsx("span",{children:n})]},n):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>s("nav","Alex Morgan"),children:[e.jsx(R,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsx("section",{className:"body ",children:e.jsxs("div",{className:"center stack",style:{justifyContent:"center",minHeight:"90%"},children:[e.jsx("h1",{style:{textAlign:"center",marginBottom:14},children:"Good afternoon! What's next on your list?"}),e.jsx("div",{className:"stack",children:m("Help me brainstorm ideas for…")}),e.jsxs("div",{className:"between",children:[e.jsx("small",{children:"Work in a folder"}),e.jsx("button",{onClick:()=>s("apps",!a.apps),children:"Connect apps"})]}),a.apps&&["Drive","Notion","Slack"].map(n=>e.jsxs("div",{className:"between",children:[n,x(n)]},n)),e.jsx("div",{className:"row wrap",style:{justifyContent:"center"},children:["Company knowledge","Create document","Create presentation","Create table","Generate image","Deep research","Visualize data"].map(n=>e.jsxs("button",{className:"ghost",onClick:()=>s("draft",n+" "),children:[e.jsx(q,{size:13}),n]},n))})]})}),a.nav&&e.jsx("div",{className:"pop",onClick:()=>s("nav",null),children:e.jsxs("div",{className:"box stack",onClick:n=>n.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:a.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>s("nav",null),children:e.jsx(b,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Acme ·"," ",a.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>h({}),children:"Return to New chat"})]})}),a.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>u(null),children:[a.notice,e.jsx(b,{size:12})]})]})]})}I("g",Object.freeze(Object.defineProperty({__proto__:null,default:E},Symbol.toStringTag,{value:"Module"})));function G(){const[a,h]=k.useState({}),s=(t,l)=>h(o=>({...o,[t]:l})),u=t=>s("notice",t);function x(t,l=!1){let o=a[t]??l;return e.jsx("button",{type:"button",role:"switch","aria-checked":o,"aria-label":t,className:"toggle",onClick:()=>s(t,!o)})}function f(t=36){return e.jsx("div",{className:"grid",style:{gridTemplateColumns:"repeat("+t+",1fr)",gap:3},children:Array.from({length:t*7},(l,o)=>e.jsx("div",{title:"Activity · "+o*73%95+"%",style:{aspectRatio:"1.08",borderRadius:2,background:"#1396fe",opacity:.12+Math.abs(Math.cos(o*22.2)*Math.sin(o%t*3/t))*.87}},o))})}function m(t){return e.jsx("div",{className:"grid",style:{"--unit":"110px"},children:t.split("|").map((l,o)=>{let[d,i,r]=l.split(":");return e.jsxs("div",{className:"box",children:[e.jsx("small",{children:d}),e.jsxs("div",{className:"row wrap",children:[e.jsx("h2",{children:i}),e.jsx("small",{style:{color:r?.startsWith("-")?"var(--red)":"var(--green)"},children:r})]})]},d)})})}function w(t,l){return e.jsx("select",{"aria-label":t,value:a[t]??l.split("|")[0],onChange:o=>s(t,o.target.value),children:l.split("|").map(o=>e.jsx("option",{children:o},o))})}function n(t="Ask anything…"){return e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"stack",children:(a.messages||[]).map((l,o)=>e.jsxs("div",{className:"stack",children:[e.jsx("div",{className:"box soft",style:{alignSelf:"end"},children:l}),e.jsx("p",{children:p(l)})]},o))}),e.jsxs("form",{className:"box stack",style:{marginTop:"auto"},onSubmit:l=>{l.preventDefault(),a.draft?.trim()&&h(o=>({...o,draft:"",messages:[...o.messages||[],o.draft.trim()]}))},children:[e.jsx("input",{style:{background:"transparent"},"aria-label":"Message",placeholder:t,value:a.draft||"",onChange:l=>s("draft",l.target.value)}),e.jsxs("div",{className:"row",children:[e.jsxs("button",{type:"button",className:"ghost",onClick:()=>s("tools",!a.tools),children:[e.jsx(P,{size:14})," ",a.tools?"Hide tools":"Request approval"]}),e.jsx("span",{className:"fill"}),w("Model","Auto|Sonnet|GPT"),e.jsx("button",{type:"submit","aria-label":"Send message",children:e.jsx(T,{size:14})})]}),a.tools&&e.jsxs("div",{className:"between",children:["Web search ",x("Web search",!0)," Read files"," ",x("Files")]})]})]})}a.selected,a.tab;const p=t=>"I’ve added “"+t+"” to the working notes. You can review the updated brief here.";return e.jsxs("div",{className:"workspace-assistant-overview",children:[e.jsx("style",{children:`.workspace-assistant-overview{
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
}[data-theme=light] .workspace-assistant-overview{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:t=>{t.key==="Escape"&&h(l=>({...l,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(a.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>s("compact",!(a.compact??!1)),children:[e.jsx(j,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Acme ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:a.navSearch||"",onChange:t=>s("navSearch",t.target.value)}),"New chat|Folders|Integrations|#Projects|Q3 Campaign|Brand assets|Hiring|Research".split("|").map((t,l)=>{const o=[y,N,C,z,S,A,M][l%7];return t.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:t.slice(1)},t):t.toLowerCase().includes((a.navSearch||"").toLowerCase())?e.jsxs("button",{title:t,className:(a.nav||"New chat")===t?"active":"ghost",onClick:()=>s("nav",t==="New chat"?null:t),children:[e.jsx(o,{size:14}),e.jsx("span",{children:t})]},t):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>s("nav","Alex Morgan"),children:[e.jsx(R,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsx("section",{className:"body ",children:e.jsxs("div",{className:"center stack",style:{justifyContent:"center",minHeight:"90%"},children:[e.jsx("h1",{style:{textAlign:"center",marginBottom:14},children:"✦　Assistant"}),e.jsx("div",{className:"stack",children:n("Help me brainstorm ideas for…")}),e.jsxs("div",{className:"between",children:[e.jsx("small",{children:"Work in a folder"}),e.jsx("button",{onClick:()=>s("apps",!a.apps),children:"Connect apps"})]}),a.apps&&["Drive","Notion","Slack"].map(t=>e.jsxs("div",{className:"between",children:[t,x(t)]},t)),e.jsxs("div",{className:"grid",children:[e.jsxs("div",{className:"box stack",children:[e.jsx("b",{children:"Activity"}),f(),e.jsx("small",{children:"87 chats · 214 files · 38 automations"})]}),e.jsxs("div",{className:"box stack",children:[e.jsx("b",{children:"Recent chats"}),["Q3 launch messaging","Ad hooks for linen overshirt","Summer campaign"].map(t=>e.jsx("button",{className:"ghost",onClick:()=>s("draft",t),children:t},t))]})]}),m("Usage:1,284|Files made:18|Chats:36:+12")]})}),a.nav&&e.jsx("div",{className:"pop",onClick:()=>s("nav",null),children:e.jsxs("div",{className:"box stack",onClick:t=>t.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:a.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>s("nav",null),children:e.jsx(b,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Acme ·"," ",a.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>h({}),children:"Return to New chat"})]})}),a.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>u(null),children:[a.notice,e.jsx(b,{size:12})]})]})]})}I("h",Object.freeze(Object.defineProperty({__proto__:null,default:G},Symbol.toStringTag,{value:"Module"})))})}}));
