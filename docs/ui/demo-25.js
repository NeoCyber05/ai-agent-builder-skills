System.register(["./runtime.js"],(function(y,ge){"use strict";var b,e,R,_,L,$,O,I,P,W,q,F,z,k,G;return{setters:[m=>{b=m.r,e=m.j,R=m.P,_=m.L,L=m.I,$=m.a,O=m.F,I=m.U,P=m.S,W=m.C,q=m.b,F=m.R,z=m.X,k=m.G,G=m.c}],execute:(function(){function m(){const[t,a]=b.useState({}),i=(p,g)=>a(w=>({...w,[p]:g})),o=p=>i("notice",p),l=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function x(p,g=0){const w=l[g%l.length];return e.jsx("span",{"aria-hidden":!0,className:"mark",style:{color:w,background:w+"21"},children:p.slice(0,1).toUpperCase()})}function h(p,g=0){return e.jsx("span",{className:"tag",style:{color:l[g%l.length]},children:p})}function c(p,g="tab"){return e.jsx("div",{className:"row wrap",style:{gap:2},children:p.split("|").map((w,T)=>e.jsx("button",{"aria-pressed":(t[g]||0)===T,className:(t[g]||0)===T?"active":"ghost",onClick:()=>i(g,T),children:w},w))})}function d(p="Search…"){return e.jsx("input",{type:"search",style:{width:175},placeholder:p,"aria-label":p,value:t.query||"",onChange:g=>i("query",g.target.value)})}const r=t.selected||0,s=t.tab||0,n=p=>p.toLowerCase().includes((t.query||"").toLowerCase()),u=[..."Sent the weekly update to Priya Shah|Refunded 20 € to Hannah Kim|Posted the staging link in #platform|Opened pull request #4821|Booked a review call with Tom Becker|Created the launch checklist|Merged #479|Sent an invoice reminder|Added Jen Tucker to staging keys".split("|"),...t.added||[]],f=u[r],v="Gmail|Stripe|Slack|GitHub|Calendar|Drive|GitHub|Gmail|Slack".split("|"),j="13:24|12:58|12:37|11:21|10:30|16:35|13:12|08:35|08:30".split("|"),U=(p,g)=>g%3===1?e.jsx("small",{children:"Final"}):t[p]?h("Undone",2):e.jsx("button",{onClick:()=>i(p,!0),children:"↶ Undo"});return e.jsxs("div",{className:"workspace-agent-activity",children:[e.jsx("style",{children:`.workspace-agent-activity{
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
}[data-theme=light] .workspace-agent-activity{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:p=>{p.key==="Escape"&&a(g=>({...g,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(t.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>i("compact",!(t.compact??!1)),children:[e.jsx(R,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Fieldwork ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:t.navSearch||"",onChange:p=>i("navSearch",p.target.value)}),"Thread|Inbox|Tasks|Memory|Agents|Skills|#Workspace|Schedules|Activity|Usage|Permissions|Settings".split("|").map((p,g)=>{const w=[_,L,$,O,I,P,W][g%7];return p.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:p.slice(1)},p):p.toLowerCase().includes((t.navSearch||"").toLowerCase())?e.jsxs("button",{title:p,className:(t.nav||"Activity")===p?"active":"ghost",onClick:()=>i("nav",p==="Activity"?null:p),children:[e.jsx(w,{size:14}),e.jsx("span",{children:p})]},p):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>i("nav","Alex Morgan"),children:[e.jsx(q,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsxs("section",{className:"body ",children:[e.jsxs("div",{className:"bar",children:[e.jsx("b",{children:"Activity"}),c("All|On its own|You approved|Undone"),d("Search activity…")]}),u.map((p,g)=>!n(p)||s&&s!==(t[p]?3:2-g%2)?null:e.jsxs(F.Fragment,{children:[[0,5].includes(g)&&e.jsx("h3",{children:g?"Yesterday":"Today"}),e.jsxs("div",{className:"row "+(r===g?"active":""),style:{borderRadius:8,paddingRight:8},children:[e.jsxs("button",{className:"item fill",onClick:()=>i("selected",g),children:[e.jsx("small",{children:j[g]}),x(v[g],g),e.jsxs("span",{style:{textDecoration:t[p]?"line-through":""},children:[p,e.jsxs("small",{children:[g%2?"On its own":"You approved"," · ",v[g]]})]})]}),U(p,g)]})]},p))]}),e.jsxs("aside",{className:"details stack",children:[e.jsxs("div",{className:"row",children:[x(f,r),e.jsx("b",{children:f})]}),e.jsxs("p",{children:[v[r]," · alex@example.com"]}),e.jsx("h3",{children:"What happened"}),e.jsxs("p",{children:[f," at ",j[r],"."]}),e.jsx("h3",{children:"Why it could"}),e.jsx("p",{children:r%2?"Allowed by workspace rules":"You approved this action"}),e.jsx("h3",{children:"Taking it back"}),U(f,r)]}),t.nav&&e.jsx("div",{className:"pop",onClick:()=>i("nav",null),children:e.jsxs("div",{className:"box stack",onClick:p=>p.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:t.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>i("nav",null),children:e.jsx(z,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Fieldwork ·"," ",t.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>a({}),children:"Return to Activity"})]})}),t.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>o(null),children:[t.notice,e.jsx(z,{size:12})]})]})]})}y("a",Object.freeze(Object.defineProperty({__proto__:null,default:m},Symbol.toStringTag,{value:"Module"})));const Y=`.demo-tool-access-map {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 635px;
  width: 100%;
  margin: auto;
  color: #ededee;
  font:
    500 11px/1.45 "Inter Variable",
    Inter,
    system-ui,
    sans-serif;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  text-align: left;
  & * {
    box-sizing: border-box;
  }
  & :is(button, input, select, textarea) {
    font: inherit;
    color: inherit;
    letter-spacing: inherit;
    border: 0;
    background: transparent;
    border-radius: 6px;
    padding: 4px 7px;
    min-width: 0;
  }
  & button {
    text-align: inherit;
    cursor: pointer;
    transition: background 0.15s;
  }
  & button:hover,
  & button[aria-pressed="true"] {
    background-color: #ffffff14;
    color: white;
  }
  & button:disabled {
    opacity: 0.45;
    cursor: default;
  }
  & small {
    color: #a3a3aa;
    font-size: 0.9em;
  }
  & b {
    font-weight: 620;
  }
  & svg {
    flex-shrink: 0;
  }
  & .row {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
  }
  & .wrap {
    flex-wrap: wrap;
  }
  & .end {
    margin-left: auto;
  }
  & .stack {
    display: flex;
    flex-direction: column;
    gap: 7px;
  }
  & .tile {
    border-radius: 8px;
    background: #272729;
    border: 1px solid #313134;
    padding: 9px;
  }
  & .tabs {
    display: flex;
    gap: 4px;
    flex-wrap: wrap;
    align-items: center;
  }
  & .grid {
    display: grid;
    gap: 8px;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  & .center {
    text-align: center;
  }
  & .node {
    padding: 10px;
    border: 1px solid #303034;
    border-radius: 9px;
    background: #1c1c1f;
    box-shadow: 0 2px 3px #0002;
  }
  @container (max-width:405px) {
    & .node {
      font-size: 10px;
      padding: 5px !important;
      overflow-wrap: anywhere;
    }
  }
  @container (max-width:460px) {
    & .panel {
      padding: 10px;
    }
    & .row {
      gap: 5px;
    }
    & .mobile-stack {
      grid-template-columns: 1fr;
      display: grid;
    }
    & .wide {
      display: none;
    }
  }
}
`;function H({labels:t,value:a,onChange:i}){return e.jsx("div",{className:"tabs",children:t.map((o,l)=>e.jsx("button",{"aria-pressed":l===a,onClick:()=>i(l),children:o},o))})}function K({paths:t}){return e.jsx("svg",{"aria-hidden":"true",viewBox:"0 0 100 100",preserveAspectRatio:"none",style:{position:"absolute",inset:0,width:"100%",height:"100%",zIndex:-1},children:t.map(([a,i,o,l,x="#388ad2",h=1],c)=>e.jsx("path",{d:`M${a} ${i} C${(a+o)/2} ${i},${(a+o)/2} ${l},${o} ${l}`,vectorEffect:"non-scaling-stroke",stroke:x,strokeWidth:h,fill:"none"},c))})}function V(){const[t,a]=b.useState(1),[i,o]=b.useState(""),[l,x]=b.useState(0),h=["GitHub|Last call 7.8s","Terminal|Last call 10s","Stripe|Last call 5.2s","Figma|Last call 1.2s","Database|Last call 280ms"],c=["Web search|Not used yet","Notion|No access","Slack|No access","HubSpot|No access"],d=["Researcher","Coder","Writer","Analyst"];function r(s){return e.jsx("div",{className:"stack",children:s.map(n=>e.jsxs("button",{className:"node",style:{padding:9},"aria-pressed":i===n,onClick:()=>o(n),children:[e.jsxs("b",{children:["◈　",n.split("|")[0]]}),e.jsx("br",{}),e.jsx("small",{children:n.split("|")[1]})]},n))})}return e.jsxs("div",{className:"demo-tool-access-map",children:[e.jsx("style",{children:Y}),e.jsxs("div",{className:"stack",children:[e.jsxs("div",{className:"row",children:[e.jsx("b",{children:"Tool access"}),e.jsxs("small",{className:"end",children:["6/9 tools · ",10+l," calls"]})]}),e.jsx(H,{labels:d,value:t,onChange:a}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",alignItems:"center",gap:"7%",position:"relative",isolation:"isolate"},children:[e.jsx(K,{paths:[...h.map((s,n)=>[25,10+20*n,45,50]),...c.map((s,n)=>[54,50,76,(n+.5)*100/c.length,n>0&&c.length===4?"#444":"#388ad2"])]}),r(h),e.jsxs("div",{className:"node",children:[e.jsxs("b",{children:["⠿　",d[t]]}),e.jsx("p",{children:e.jsx("small",{children:["Research pricing","Build the pricing page and wire up checkout","Draft copy","Check margins"][t]})})]}),r(c)]}),i&&e.jsxs("div",{className:"tile row wrap",children:[i.replace("|"," · "),h.includes(i)&&e.jsxs("button",{onClick:()=>x(l+1),children:["Replay · ",l]}),e.jsx("button",{className:"end",onClick:()=>o(""),children:"Close"})]})]})]})}y("t",Object.freeze(Object.defineProperty({__proto__:null,default:V},Symbol.toStringTag,{value:"Module"})));function X({children:t,...a}){return e.jsx("div",{className:"r",...a,children:t})}function Q({children:t,n:a=2}){return e.jsx("div",{className:"g",style:{"--cols":a},children:t})}function J({onAction:t}){const a=["#519bff","#9765ef","#ed5095","#ed9b32","#18c6b0","#929195"],[i,o]=b.useState(-1),l=d=>{o(d===i?-1:d),t?.(d)},[x,h]=b.useState(!1),c=[170,151,75,128,212,203,285,168,190,124,159,131,108,149,184,165,182,104,199,156,202,166,112,152,183,169,153,123];return e.jsxs("div",{className:"ex-tool-activity",style:{width:"100%",maxWidth:490},children:[e.jsx("style",{children:`.ex-tool-activity{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-tool-activity *{box-sizing:border-box;min-width:0}
.ex-tool-activity :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-tool-activity :is(button,select,summary){cursor:pointer}
.ex-tool-activity button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-tool-activity button:hover,.ex-tool-activity button[aria-pressed=true]{background:#8883}
.ex-tool-activity button:disabled{opacity:.4;cursor:default}
.ex-tool-activity .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-tool-activity .primary:hover{opacity:.84}
.ex-tool-activity .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-tool-activity .r+.r{margin-top:9px}
.ex-tool-activity .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-tool-activity .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-tool-activity .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-tool-activity .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-tool-activity .tabs button[aria-pressed=true],.ex-tool-activity .tabs button:hover{color:inherit;background:#8883}
.ex-tool-activity small,.ex-tool-activity .quiet{color:var(--dim);font-weight:430}
.ex-tool-activity small{font-size:11.5px}
.ex-tool-activity .push{margin-left:auto}
.ex-tool-activity .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-tool-activity hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-tool-activity progress{accent-color:var(--blue)}
.ex-tool-activity :is(h2,h3,p){margin:0}
.ex-tool-activity button svg{flex:none}
.ex-tool-activity option{background:var(--plate)}
@container(max-width:620px){.ex-tool-activity .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-tool-activity .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-tool-activity *{animation:none!important;transition:none!important}}
.ex-tool-activity .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-tool-activity .line+.line{border-top:1px solid var(--line)}.ex-tool-activity button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-tool-activity .strip{overflow:auto}.ex-tool-activity .dot{width:7px;height:7px;border-radius:2px;flex:none}`}),e.jsxs("div",{className:"box",children:[e.jsxs(X,{children:[e.jsx(k,{size:14,color:"#389bf8"}),e.jsx("b",{children:"Research agent activity"}),e.jsx("button",{className:"push",onClick:()=>h(!x),children:x?"Close":"Open →"})]}),e.jsx("hr",{}),e.jsxs(Q,{children:[e.jsxs("div",{children:[e.jsx("small",{children:i<0?"TODAY · 132":"DAY "+(i%14+1)}),e.jsxs("p",{children:[e.jsx("b",{className:"big",children:i<0?"1,902":c[i%28]})," calls"]}),e.jsx("small",{children:"14 days · 5 tools"})]}),e.jsx("div",{style:{display:"grid",gap:6,gridTemplateColumns:"repeat(14,1fr)"},children:Array.from({length:70},(d,r)=>e.jsx("button",{"aria-label":"Inspect tool "+(Math.floor(r/14)+1)+" day "+(r%14+1),style:{background:[0,2,1,4,3].map(s=>a[s])[Math.floor(r/14)],opacity:i===r?1:c[r%28]<105+Math.floor(r/14)*20?.16:.85,padding:0,height:9,borderRadius:4},onClick:()=>l(r)},r))})]}),x&&["Search","Read","Fetch","Write","Shell"].map((d,r)=>e.jsxs("div",{className:"line",children:[d,e.jsx("span",{className:"push",children:[620,475,355,302,150][r]})]},d))]})]})}y("b",Object.freeze(Object.defineProperty({__proto__:null,default:J},Symbol.toStringTag,{value:"Module"})));function C({children:t,...a}){return e.jsx("div",{className:"r",...a,children:t})}function Z({names:t,value:a,set:i}){return e.jsx("div",{className:"tabs",children:t.split("|").map((o,l)=>e.jsx("button",{"aria-pressed":l===a,onClick:()=>i(l),children:o},o))})}function ee({children:t,color:a="#64baff"}){return e.jsx("span",{style:{fontSize:"0.86em",borderRadius:5,padding:"3px 6px",background:a+"20",color:a},children:t})}function te({onAction:t}){const a=["#519bff","#9765ef","#ed5095","#ed9b32","#18c6b0","#929195"],[i,o]=b.useState(-1),l=n=>{o(n===i?-1:n),t?.(n)},[x,h]=b.useState(0),[c,d]=b.useState(""),r=["shell.run · pnpm test","browser.open · staging","gpt-5 mini · audit","github.create_pull_request","claude-sonnet · draft","notion.fetch_page","github.search_code","claude-opus · review","gemini-pro · check","browser.open · app"],s=["You","Lead","Researcher","Coder","GitHub","Vercel"];return e.jsxs("div",{className:"ex-tool-calls-network",style:{width:"100%",maxWidth:820},children:[e.jsx("style",{children:`.ex-tool-calls-network{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-tool-calls-network *{box-sizing:border-box;min-width:0}
.ex-tool-calls-network :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-tool-calls-network :is(button,select,summary){cursor:pointer}
.ex-tool-calls-network button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-tool-calls-network button:hover,.ex-tool-calls-network button[aria-pressed=true]{background:#8883}
.ex-tool-calls-network button:disabled{opacity:.4;cursor:default}
.ex-tool-calls-network .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-tool-calls-network .primary:hover{opacity:.84}
.ex-tool-calls-network .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-tool-calls-network .r+.r{margin-top:9px}
.ex-tool-calls-network .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-tool-calls-network .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-tool-calls-network .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-tool-calls-network .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-tool-calls-network .tabs button[aria-pressed=true],.ex-tool-calls-network .tabs button:hover{color:inherit;background:#8883}
.ex-tool-calls-network small,.ex-tool-calls-network .quiet{color:var(--dim);font-weight:430}
.ex-tool-calls-network small{font-size:11.5px}
.ex-tool-calls-network .push{margin-left:auto}
.ex-tool-calls-network .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-tool-calls-network hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-tool-calls-network progress{accent-color:var(--blue)}
.ex-tool-calls-network :is(h2,h3,p){margin:0}
.ex-tool-calls-network button svg{flex:none}
.ex-tool-calls-network option{background:var(--plate)}
@container(max-width:620px){.ex-tool-calls-network .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-tool-calls-network .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-tool-calls-network *{animation:none!important;transition:none!important}}
.ex-tool-calls-network .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-tool-calls-network .line+.line{border-top:1px solid var(--line)}.ex-tool-calls-network button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-tool-calls-network .strip{overflow:auto}.ex-tool-calls-network .dot{width:7px;height:7px;border-radius:2px;flex:none}.ex-tool-calls-network .timeline{min-width:650px;position:relative;min-height:260px;background:repeating-linear-gradient(to right,#8882 0 1px,transparent 1px 20%)}.ex-tool-calls-network .span{height:30px;display:flex;align-items:center}.ex-tool-calls-network .timeline button:hover{z-index:1;position:relative;background:var(--plate)!important;min-width:max-content}`}),e.jsxs("div",{className:"box",children:[e.jsxs(C,{children:[e.jsx(k,{size:14,color:"#389bf8"}),e.jsx("b",{children:"All 30"}),e.jsx(Z,{names:"All|Tools|LLM|Errors",value:x,set:h})]}),e.jsx("hr",{}),e.jsxs(C,{children:[e.jsx("small",{children:i<0?"Run · select a span":r[i]+" · "+(5+i)+"s"}),e.jsx("input",{type:"search",className:"push",placeholder:"Filter calls",onChange:n=>d(n.target.value)})]}),e.jsx("div",{className:"strip",children:e.jsxs("div",{className:"timeline",children:[e.jsx(C,{style:{justifyContent:"space-between",padding:"10px 0"},children:["0s","15s","30s","45s","1m","1m 15s"].map(n=>e.jsx("small",{children:n},n))}),r.map((n,u)=>{const f=u*80/r.length,v=6+u%4*3,j=a[u===8?2:u%5];return!n.toLowerCase().includes(c.toLowerCase())||x===3&&u!==1||x===2&&![2,4,7,8].includes(u)||x===1&&[2,4,7,8].includes(u)?null:e.jsxs("div",{className:"span",style:{},children:[e.jsxs("small",{style:{width:"32%",color:"inherit"},children:[n," ",u===8?" !":""]}),e.jsx("div",{style:{position:"relative",flex:1},children:e.jsxs("button",{title:n,onClick:()=>l(u),style:{marginLeft:f+"%",width:v+"%",height:23,padding:2,fontSize:11,overflow:"visible",whiteSpace:"nowrap",background:j+(i===u?"88":"25"),borderBottom:"2px solid "+j},children:[v,"s"]})})]},n)})]})}),i>=0&&e.jsxs(ee,{children:[r[i]," · ",s[i%6]," · ",i===8?"Failed":"Complete"]})]})]})}y("c",Object.freeze(Object.defineProperty({__proto__:null,default:te},Symbol.toStringTag,{value:"Module"})));function N({children:t,...a}){return e.jsx("div",{className:"r",...a,children:t})}function A({children:t,color:a="#64baff"}){return e.jsx("span",{style:{fontSize:"0.86em",borderRadius:5,padding:"3px 6px",background:a+"20",color:a},children:t})}function ae({onAction:t}){const a=["#519bff","#9765ef","#ed5095","#ed9b32","#18c6b0","#929195"],[i,o]=b.useState(-1),l=n=>{o(n===i?-1:n),t?.(n)},[x,h]=b.useState(0),[c,d]=b.useState(""),r=["Orchestrator","Plan the launch","Researcher","Writer","Coder","Create branch","Write pricing page","Create price","Run checkout tests","Fix coupon handling","Run tests again","Open pull request"],s=["You","Lead","Researcher","Coder","GitHub","Vercel"];return e.jsxs("div",{className:"ex-trace-waterfall",style:{width:"100%",maxWidth:820},children:[e.jsx("style",{children:`.ex-trace-waterfall{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-trace-waterfall *{box-sizing:border-box;min-width:0}
.ex-trace-waterfall :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-trace-waterfall :is(button,select,summary){cursor:pointer}
.ex-trace-waterfall button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-trace-waterfall button:hover,.ex-trace-waterfall button[aria-pressed=true]{background:#8883}
.ex-trace-waterfall button:disabled{opacity:.4;cursor:default}
.ex-trace-waterfall .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-trace-waterfall .primary:hover{opacity:.84}
.ex-trace-waterfall .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-trace-waterfall .r+.r{margin-top:9px}
.ex-trace-waterfall .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-trace-waterfall .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-trace-waterfall .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-trace-waterfall .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-trace-waterfall .tabs button[aria-pressed=true],.ex-trace-waterfall .tabs button:hover{color:inherit;background:#8883}
.ex-trace-waterfall small,.ex-trace-waterfall .quiet{color:var(--dim);font-weight:430}
.ex-trace-waterfall small{font-size:11.5px}
.ex-trace-waterfall .push{margin-left:auto}
.ex-trace-waterfall .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-trace-waterfall hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-trace-waterfall progress{accent-color:var(--blue)}
.ex-trace-waterfall :is(h2,h3,p){margin:0}
.ex-trace-waterfall button svg{flex:none}
.ex-trace-waterfall option{background:var(--plate)}
@container(max-width:620px){.ex-trace-waterfall .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-trace-waterfall .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-trace-waterfall *{animation:none!important;transition:none!important}}
.ex-trace-waterfall .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-trace-waterfall .line+.line{border-top:1px solid var(--line)}.ex-trace-waterfall button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-trace-waterfall .strip{overflow:auto}.ex-trace-waterfall .dot{width:7px;height:7px;border-radius:2px;flex:none}.ex-trace-waterfall .timeline{min-width:650px;position:relative;min-height:260px;background:repeating-linear-gradient(to right,#8882 0 1px,transparent 1px 20%)}.ex-trace-waterfall .span{height:30px;display:flex;align-items:center}.ex-trace-waterfall .timeline button:hover{z-index:1;position:relative;background:var(--plate)!important;min-width:max-content}`}),e.jsxs("div",{className:"box",children:[e.jsxs(N,{children:[e.jsx(k,{size:14,color:"#389bf8"}),e.jsx("b",{children:"Trace"}),e.jsx("small",{children:"Launch the new pricing page by Friday"}),e.jsx("span",{className:"push"}),e.jsx(A,{children:"Live"})]}),e.jsx("hr",{}),e.jsx(N,{children:["Duration · 1m 13s","Cost · $0.49","Tokens · 99.7K","Tool calls · 12","Errors · 1"].map(n=>e.jsx(A,{children:n},n))}),e.jsx("hr",{}),e.jsxs(N,{children:[e.jsx("small",{children:i<0?"Run · select a span":r[i]+" · "+(5+i)+"s"}),e.jsx("input",{type:"search",className:"push",placeholder:"Filter calls",onChange:n=>d(n.target.value)})]}),e.jsx("div",{className:"strip",children:e.jsxs("div",{className:"timeline",children:[e.jsx(N,{style:{justifyContent:"space-between",padding:"10px 0"},children:["0s","15s","30s","45s","1m","1m 15s"].map(n=>e.jsx("small",{children:n},n))}),r.map((n,u)=>{const f=u*80/r.length,v=[100,12,34,33,63,4,21,8,8,10,8,9][u],j=a[u===8?2:u%5];return n.toLowerCase().includes(c.toLowerCase())?e.jsxs("div",{className:"span",style:{},children:[e.jsxs("small",{style:{width:"32%",color:"inherit"},children:[n," ",u===8?" !":""]}),e.jsx("div",{style:{position:"relative",flex:1},children:e.jsxs("button",{title:n,onClick:()=>l(u),style:{marginLeft:f+"%",width:v+"%",height:23,padding:2,fontSize:11,overflow:"visible",whiteSpace:"nowrap",background:j+(i===u?"88":"25"),borderBottom:"2px solid "+j},children:[v,"s"]})})]},n):null})]})}),i>=0&&e.jsxs(A,{children:[r[i]," · ",s[i%6]," · ",i===8?"Failed":"Complete"]})]})]})}y("d",Object.freeze(Object.defineProperty({__proto__:null,default:ae},Symbol.toStringTag,{value:"Module"})));function M({children:t,...a}){return e.jsx("div",{className:"r",...a,children:t})}function re({children:t,n:a=2}){return e.jsx("div",{className:"g",style:{"--cols":a},children:t})}function B({names:t,value:a,set:i}){return e.jsx("div",{className:"tabs",children:t.split("|").map((o,l)=>e.jsx("button",{"aria-pressed":l===a,onClick:()=>i(l),children:o},o))})}function ie({children:t,color:a="#64baff"}){return e.jsx("span",{style:{fontSize:"0.86em",borderRadius:5,padding:"3px 6px",background:a+"20",color:a},children:t})}function E({values:t=[40,28,39,61,48,66,45,32,48,70],color:a="#31a9ff",h:i=55,bars:o=!1,fill:l=!0}){const x=b.useId().replaceAll(":",""),h=t.map((c,d)=>[d*300/(t.length-1),100-c].join(",")).join(" ");return e.jsxs("svg",{style:{display:"block",overflow:"visible"},width:"100%",height:i,viewBox:"0 0 300 100",preserveAspectRatio:"none",children:[e.jsx("defs",{children:e.jsxs("linearGradient",{id:x,x2:"0",y2:"1",children:[e.jsx("stop",{stopColor:a,stopOpacity:".22"}),e.jsx("stop",{offset:"1",stopColor:a,stopOpacity:"0"})]})}),o?t.map((c,d)=>e.jsx("rect",{x:d*300/t.length,y:100-c,width:175/t.length,height:c,rx:"2",fill:a},d)):e.jsxs(e.Fragment,{children:[l&&e.jsx("polygon",{points:"0,100 "+h+" 300,100",fill:"url(#"+x+")"}),e.jsx("polyline",{points:h,strokeWidth:"1.6",vectorEffect:"non-scaling-stroke",stroke:a,fill:"none"})]})]})}function ne({series:t,colors:a=["#46b5ff","#e453ac","#9750ea","#16b997","#888"],bars:i=!1,fill:o=!0,labels:l=["Mar 3","Mar 6","Mar 9"],height:x=180,unit:h="$"}){const[c,d]=b.useState(null);return e.jsxs("div",{children:[e.jsxs("div",{tabIndex:0,role:"group","aria-label":"Chart. Arrow keys inspect values.",onKeyDown:r=>{r.key.startsWith("Arrow")&&d(Math.max(0,Math.min(t[0].length-1,(c??0)+(r.key==="ArrowRight"?1:-1))))},onBlur:()=>d(null),onPointerMove:r=>{let s=r.currentTarget.getBoundingClientRect();d(Math.max(0,Math.min(t[0].length-1,Math.floor((r.clientX-s.left)*t[0].length/s.width))))},onPointerLeave:()=>d(null),style:{position:"relative",height:x,background:"repeating-linear-gradient(to top,#8883 0px 1px,transparent 1px 25%)"},children:[t.map((r,s)=>e.jsx("div",{style:{position:"absolute",inset:0},children:e.jsx(E,{h:x,color:a[s%a.length],values:r,bars:i,fill:o&&s===0})},s)),c!==null&&e.jsx("div",{style:{position:"absolute",left:(c+.3)/t[0].length*100+"%",top:0,bottom:0,borderLeft:"1px dashed #999",pointerEvents:"none"},children:e.jsx("div",{className:"box",style:{transform:c>t[0].length/2?"translateX(-100%)":"",minWidth:70},children:t.map((r,s)=>e.jsxs("div",{style:{color:a[s%a.length]},children:[h,r[c]]},s))})})]}),e.jsx(M,{style:{justifyContent:"space-between"},children:l.map(r=>e.jsx("small",{children:r},r))})]})}function se({onAction:t}){const[a,i]=b.useState(0),[o,l]=b.useState(0),[x,h]=b.useState(1),c=[["$2.7k","257.7M","1.18s","0.35%"],["$10.8k","1.1B","1.04s","0.22%"],["$34.5k","3.5B","0.98s","0.18%"]][a],d=(s=0,n=a?24:8)=>Array.from({length:n},(u,f)=>Math.round(45+Math.sin((f+s)*1.34)*12+Math.cos(f*.4+s*5)*17+14*Math.sin(f*4.7+s)+f/4)),r=["Spend","Tokens","Avg. latency","Error rate"];return e.jsxs("div",{className:"ex-trend-chart",style:{width:"100%",maxWidth:680},children:[e.jsx("style",{children:`.ex-trend-chart{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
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
`}),e.jsxs("div",{className:"box",children:[e.jsxs(M,{children:[e.jsxs("b",{children:["AI ",r[o].toLowerCase()]}),e.jsx("div",{className:"push",children:e.jsx(B,{names:"Line|Area|Bar",value:x,set:h})}),e.jsx(B,{names:"7D|30D",value:a,set:i})]}),e.jsxs(M,{children:[e.jsx("span",{className:"big",children:c[o]}),e.jsx(ie,{color:"#43bb82",children:"↑ 16.5%"})]}),e.jsx("br",{}),e.jsx(ne,{series:x===2?[d(o)]:[d(o),d(o+1)],colors:["#299dff","#838386"],fill:x===1,bars:x===2,unit:o?"":"$"}),e.jsx("hr",{}),e.jsx(re,{n:3,children:r.map((s,n)=>n!==o&&e.jsxs("button",{style:{display:"block",textAlign:"left"},onClick:()=>l(n),children:[e.jsx("small",{children:s}),e.jsx("h3",{children:c[n]}),e.jsx(E,{values:d(n),h:48})]},s))})]})]})}y("e",Object.freeze(Object.defineProperty({__proto__:null,default:se},Symbol.toStringTag,{value:"Module"})));function D({children:t,...a}){return e.jsx("div",{className:"r",...a,children:t})}function oe({children:t,n:a=2}){return e.jsx("div",{className:"g",style:{"--cols":a},children:t})}function le({names:t,value:a,set:i}){return e.jsx("div",{className:"tabs",children:t.split("|").map((o,l)=>e.jsx("button",{"aria-pressed":l===a,onClick:()=>i(l),children:o},o))})}function ce({v:t,color:a="#46aaff"}){return e.jsx("div",{style:{height:5,borderRadius:10,background:"#8883",overflow:"hidden"},children:e.jsx("div",{style:{background:a,width:t+"%",height:"100%",transition:"width .3s"}})})}function de({values:t=[40,28,39,61,48,66,45,32,48,70],color:a="#31a9ff",h:i=55,bars:o=!1,fill:l=!0}){const x=b.useId().replaceAll(":",""),h=t.map((c,d)=>[d*300/(t.length-1),100-c].join(",")).join(" ");return e.jsxs("svg",{style:{display:"block",overflow:"visible"},width:"100%",height:i,viewBox:"0 0 300 100",preserveAspectRatio:"none",children:[e.jsx("defs",{children:e.jsxs("linearGradient",{id:x,x2:"0",y2:"1",children:[e.jsx("stop",{stopColor:a,stopOpacity:".22"}),e.jsx("stop",{offset:"1",stopColor:a,stopOpacity:"0"})]})}),o?t.map((c,d)=>e.jsx("rect",{x:d*300/t.length,y:100-c,width:175/t.length,height:c,rx:"2",fill:a},d)):e.jsxs(e.Fragment,{children:[l&&e.jsx("polygon",{points:"0,100 "+h+" 300,100",fill:"url(#"+x+")"}),e.jsx("polyline",{points:h,strokeWidth:"1.6",vectorEffect:"non-scaling-stroke",stroke:a,fill:"none"})]})]})}function pe({onAction:t}){const[a,i]=b.useState(0),[o,l]=b.useState(null),x=["Chat","Search","API"],h=[1280,540,320].map(r=>Math.round(r*[1,.8,.36][a])),c=h.reduce((r,s)=>r+s),d=["#4cbcff","#2666bb","#224279","#3a4764","#79808a"];return e.jsxs("div",{className:"ex-usage-meter",style:{width:"100%",maxWidth:368},children:[e.jsx("style",{children:`.ex-usage-meter{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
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
`}),e.jsxs("div",{className:"box",children:[e.jsxs(D,{children:[e.jsx("b",{children:"Acme AI"}),e.jsx("div",{className:"push",children:e.jsx(le,{names:"This mo|Last mo|7 days",value:a,set:i})})]}),e.jsx("br",{}),e.jsxs(D,{children:[e.jsx("strong",{className:"big",children:c.toLocaleString()}),e.jsx("small",{children:"of 10,000 credits"})]}),e.jsx("div",{style:{display:"flex",margin:"14px 0",borderRadius:5,overflow:"hidden",background:"#8882"},children:h.map((r,s)=>e.jsx("span",{style:{background:d[s],height:o===s?9:6,width:r/1e4*100+"%"}},s))}),x.map((r,s)=>e.jsxs("button",{className:"r",style:{width:"100%",background:o===s?"#8882":"transparent",border:0},onClick:()=>l(s),onPointerEnter:()=>l(s),children:[e.jsx("span",{style:{color:d[s]},children:"■"}),r,e.jsx("b",{className:"push",children:h[s].toLocaleString()}),e.jsxs("small",{children:[Math.round(h[s]*100/c),"%"]})]},r)),e.jsx("hr",{}),e.jsx(de,{bars:!0,values:[40,55,60,32,57,38,18].map(r=>r/(a+1))}),e.jsx("hr",{}),e.jsx(oe,{n:3,children:[25,68,43].map((r,s)=>e.jsxs("div",{children:[e.jsxs("small",{children:[["Seats","Storage","Projects"][s]," ",r,"%"]}),e.jsx(ce,{v:r})]},s))}),e.jsx("hr",{}),e.jsxs("small",{children:[1e4-c," credits left"]})]})]})}y("u",Object.freeze(Object.defineProperty({__proto__:null,default:pe},Symbol.toStringTag,{value:"Module"})));function S({children:t,...a}){return e.jsx("div",{className:"r",...a,children:t})}function xe({v:t,color:a="#46aaff"}){return e.jsx("div",{style:{height:5,borderRadius:10,background:"#8883",overflow:"hidden"},children:e.jsx("div",{style:{background:a,width:t+"%",height:"100%",transition:"width .3s"}})})}function he({children:t,color:a="#64baff"}){return e.jsx("span",{style:{fontSize:"0.86em",borderRadius:5,padding:"3px 6px",background:a+"20",color:a},children:t})}function ue({onAction:t}){const a=["#519bff","#9765ef","#ed5095","#ed9b32","#18c6b0","#929195"],[i,o]=b.useState(-1),l=r=>{o(r===i?-1:r),t?.(r)},[x,h]=b.useState(!0),[c,d]=b.useState(1);return e.jsxs("div",{className:"ex-voice-session",style:{width:"100%",maxWidth:510},children:[e.jsx("style",{children:`.ex-voice-session{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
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
.ex-voice-session .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-voice-session .line+.line{border-top:1px solid var(--line)}.ex-voice-session button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-voice-session .strip{overflow:auto}.ex-voice-session .dot{width:7px;height:7px;border-radius:2px;flex:none}.ex-voice-session p{margin:13px 0}@keyframes voice-session-wave{to{transform:scaleY(.35)}}`}),e.jsxs("div",{className:"box",children:[e.jsxs(S,{children:[e.jsx(k,{size:14,color:"#389bf8"}),e.jsx("b",{children:"Atlas"}),e.jsx("small",{children:"Billing support"}),e.jsx("button",{className:"push","aria-label":"Session settings",onClick:()=>l(0),children:e.jsx(G,{size:15})})]}),e.jsx("hr",{}),i===0&&e.jsxs("label",{children:["Speed"," ",e.jsxs("select",{value:c,onChange:r=>d(Number(r.target.value)),children:[e.jsx("option",{children:"1"}),e.jsx("option",{children:"2"})]})]}),e.jsxs(S,{children:["Turn 6 ",e.jsx(he,{children:x?"Thinking":"Paused"})]}),e.jsx("p",{children:"Atlas　The renewal ran before the switch was applied. I’ll fix that."}),e.jsx("p",{children:"Maya　Thanks. I think April was charged twice too."}),["Maya","Atlas"].map((r,s)=>e.jsxs(S,{children:[e.jsx("small",{children:r}),e.jsx("div",{style:{display:"flex",alignItems:"center",flex:1,height:52,gap:2},children:Array.from({length:70},(n,u)=>e.jsx("div",{style:{flex:1,height:(s?u>40:u<32)?4+Math.abs(Math.sin(u*4)*Math.sin(u/6))*28:2,background:s?a[0]:"#888",animation:"KEY-wave "+.8/c+"s ease-in-out -"+u*.09+"s infinite alternate",animationPlayState:x?"running":"paused"}},u))})]},r)),e.jsx("hr",{}),e.jsxs(S,{children:[e.jsx("b",{className:"big",children:"3,055"})," ms ",e.jsx("small",{children:"voice to voice"}),e.jsx("button",{className:"push",onClick:()=>h(!x),children:x?"Pause":"Resume"})]}),e.jsx(xe,{v:72})]})]})}y("v",Object.freeze(Object.defineProperty({__proto__:null,default:ue},Symbol.toStringTag,{value:"Module"})))})}}));
