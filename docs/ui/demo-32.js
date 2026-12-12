System.register(["./runtime.js"],(function(S,L){"use strict";var u,e,f,b,v,j,w,y,k,N,C,p;return{setters:[x=>{u=x.r,e=x.j,f=x.P,b=x.L,v=x.I,j=x.a,w=x.F,y=x.U,k=x.S,N=x.C,C=x.b,p=x.X}],execute:(function(){function x(){const[i,c]=u.useState({}),s=(a,t)=>c(l=>({...l,[a]:t})),h=a=>s("notice",a),r=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function n(a,t=0){const l=r[t%r.length];return e.jsx("span",{"aria-hidden":!0,className:"mark",style:{color:l,background:l+"21"},children:a.slice(0,1).toUpperCase()})}return i.selected,i.tab,e.jsxs("div",{className:"workspace-settings-general",children:[e.jsx("style",{children:`.workspace-settings-general{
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
}[data-theme=light] .workspace-settings-general{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:a=>{a.key==="Escape"&&c(t=>({...t,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(i.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>s("compact",!(i.compact??!1)),children:[e.jsx(f,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Settings ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:i.navSearch||"",onChange:a=>s("navSearch",a.target.value)}),"#Personal|Profile|Preferences|Notifications|Privacy|#Workspace|General|Members|Models|Security|Billing".split("|").map((a,t)=>{const l=[b,v,j,w,y,k,N][t%7];return a.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:a.slice(1)},a):a.toLowerCase().includes((i.navSearch||"").toLowerCase())?e.jsxs("button",{title:a,className:(i.nav||"General")===a?"active":"ghost",onClick:()=>s("nav",a==="General"?null:a),children:[e.jsx(l,{size:14}),e.jsx("span",{children:a})]},a):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>s("nav","Alex Morgan"),children:[e.jsx(C,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsx("section",{className:"body ",children:e.jsxs("div",{className:"center",style:{maxWidth:570},children:[e.jsx("h1",{children:"General"}),e.jsx("small",{children:"Set up the basics of your workspace."}),e.jsx("h3",{}),e.jsxs("div",{className:"list",children:[e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Workspace icon",e.jsx("small",{})]}),e.jsxs("label",{className:"row",children:[i.photo?e.jsx("img",{width:"32",height:"32",alt:"Workspace avatar",src:i.photo}):n("Acme"),e.jsx("span",{className:"tag",children:"Upload"}),e.jsx("input",{hidden:!0,type:"file",accept:"image/*",onChange:a=>{if(a.target.files[0]){const t=new FileReader;t.onload=()=>s("photo",t.result),t.readAsDataURL(a.target.files[0])}}})]})]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Workspace name",e.jsx("small",{children:"Shown in the sidebar and invites"})]}),e.jsx("input",{type:"text",style:{width:"45%"},"aria-label":"Workspace name",value:i["Workspace name"]??"Acme",onChange:a=>s("Workspace name",a.target.value)})]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Workspace URL",e.jsx("small",{children:"Your workspace address"})]}),e.jsx("input",{type:"text",style:{width:"45%"},"aria-label":"Workspace URL",value:i["Workspace URL"]??"app.example.org/acme",onChange:a=>s("Workspace URL",a.target.value)})]})]}),e.jsx("h3",{children:"Company context"}),e.jsx("div",{className:"list",children:e.jsx("div",{className:"item",style:{minHeight:53},children:e.jsx("textarea",{style:{width:"100%"},placeholder:"Describe your company…",rows:5,value:i["Describe your company…"]||"",onChange:a=>s("Describe your company…",a.target.value)})})}),e.jsx("h3",{children:"Danger zone"}),e.jsx("div",{className:"list",children:e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Delete workspace",e.jsx("small",{children:"All files, chats and agents will be lost."})]}),e.jsx("button",{style:{color:"var(--red)"},onClick:()=>s("confirm","Delete workspace"),children:i["Delete workspace"]?"Done":"Delete workspace"})]})}),i.confirm&&e.jsx("div",{className:"pop",children:e.jsxs("div",{className:"box stack",children:[e.jsxs("h2",{children:[i.confirm,"?"]}),e.jsx("p",{children:"This change applies to the local preview."}),i.confirm==="Delete workspace"&&e.jsx("input",{placeholder:"Type the workspace name",onChange:a=>s("verify",a.target.value)}),e.jsxs("div",{className:"between",children:[e.jsx("button",{onClick:()=>s("confirm",null),children:"Cancel"}),e.jsx("button",{disabled:i.confirm==="Delete workspace"&&i.verify!==(i["Workspace name"]??"Acme"),onClick:()=>{s(i.confirm,!0),s("confirm",null)},children:"Confirm"})]})]})})]})}),i.nav&&e.jsx("div",{className:"pop",onClick:()=>s("nav",null),children:e.jsxs("div",{className:"box stack",onClick:a=>a.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:i.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>s("nav",null),children:e.jsx(p,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Settings ·"," ",i.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>c({}),children:"Return to General"})]})}),i.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>h(null),children:[i.notice,e.jsx(p,{size:12})]})]})]})}S("s",Object.freeze(Object.defineProperty({__proto__:null,default:x},Symbol.toStringTag,{value:"Module"})));function A(){const[i,c]=u.useState({}),s=(a,t)=>c(l=>({...l,[a]:t})),h=a=>s("notice",a);function r(a,t=!1){let l=i[a]??t;return e.jsx("button",{type:"button",role:"switch","aria-checked":l,"aria-label":a,className:"toggle",onClick:()=>s(a,!l)})}function n(a,t){return e.jsx("select",{"aria-label":a,value:i[a]??t.split("|")[0],onChange:l=>s(a,l.target.value),children:t.split("|").map(l=>e.jsx("option",{children:l},l))})}return i.selected,i.tab,e.jsxs("div",{className:"workspace-settings-models",children:[e.jsx("style",{children:`.workspace-settings-models{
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
}[data-theme=light] .workspace-settings-models{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:a=>{a.key==="Escape"&&c(t=>({...t,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(i.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>s("compact",!(i.compact??!1)),children:[e.jsx(f,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Settings ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:i.navSearch||"",onChange:a=>s("navSearch",a.target.value)}),"#Personal|Profile|Preferences|Notifications|Privacy|#Workspace|General|Members|Models|Security|Billing".split("|").map((a,t)=>{const l=[b,v,j,w,y,k,N][t%7];return a.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:a.slice(1)},a):a.toLowerCase().includes((i.navSearch||"").toLowerCase())?e.jsxs("button",{title:a,className:(i.nav||"Models")===a?"active":"ghost",onClick:()=>s("nav",a==="Models"?null:a),children:[e.jsx(l,{size:14}),e.jsx("span",{children:a})]},a):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>s("nav","Alex Morgan"),children:[e.jsx(C,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsx("section",{className:"body ",children:e.jsxs("div",{className:"center",style:{maxWidth:570},children:[e.jsx("h1",{children:"Models"}),e.jsx("small",{children:"Choose the models people in your workspace can use."}),e.jsx("h3",{children:"Defaults"}),e.jsxs("div",{className:"list",children:[e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Chat model",e.jsx("small",{children:"Used when you start a new chat"})]}),n("Chat model","Auto|GPT-6|Sonnet 5.5")]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Image model",e.jsx("small",{})]}),n("Image model","GPT Image 2|Auto")]})]}),e.jsx("h3",{children:"Hosted in the EU"}),e.jsxs("div",{className:"list",children:[e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Anthropic · Claude Opus 5.5",e.jsx("small",{})]}),r("Anthropic · Claude Opus 5.5",!0)]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Claude Sonnet 5.5",e.jsx("small",{})]}),r("Claude Sonnet 5.5",!0)]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Claude Haiku 5.5",e.jsx("small",{})]}),r("Claude Haiku 5.5",!0)]})]}),e.jsx("h3",{children:"Hosted in the US"}),e.jsxs("div",{className:"list",children:[e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["OpenAI · GPT-6",e.jsx("small",{})]}),r("OpenAI · GPT-6",!0)]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Google · Gemini 3 Pro",e.jsx("small",{})]}),r("Google · Gemini 3 Pro",!1)]})]}),e.jsx("h3",{children:"Custom endpoint"}),e.jsxs("div",{className:"list",children:[e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Endpoint URL",e.jsx("small",{})]}),e.jsx("input",{type:"text",style:{width:"45%"},"aria-label":"Endpoint URL",value:i["Endpoint URL"]??"https://",onChange:a=>s("Endpoint URL",a.target.value)})]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["API key",e.jsx("small",{})]}),e.jsx("input",{type:"password",style:{width:"45%"},"aria-label":"API key",value:i["API key"]??"",onChange:a=>s("API key",a.target.value)})]})]}),i.confirm&&e.jsx("div",{className:"pop",children:e.jsxs("div",{className:"box stack",children:[e.jsxs("h2",{children:[i.confirm,"?"]}),e.jsx("p",{children:"This change applies to the local preview."}),i.confirm==="Delete workspace"&&e.jsx("input",{placeholder:"Type the workspace name",onChange:a=>s("verify",a.target.value)}),e.jsxs("div",{className:"between",children:[e.jsx("button",{onClick:()=>s("confirm",null),children:"Cancel"}),e.jsx("button",{disabled:i.confirm==="Delete workspace"&&i.verify!==(i["Workspace name"]??"Acme"),onClick:()=>{s(i.confirm,!0),s("confirm",null)},children:"Confirm"})]})]})})]})}),i.nav&&e.jsx("div",{className:"pop",onClick:()=>s("nav",null),children:e.jsxs("div",{className:"box stack",onClick:a=>a.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:i.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>s("nav",null),children:e.jsx(p,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Settings ·"," ",i.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>c({}),children:"Return to Models"})]})}),i.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>h(null),children:[i.notice,e.jsx(p,{size:12})]})]})]})}S("a",Object.freeze(Object.defineProperty({__proto__:null,default:A},Symbol.toStringTag,{value:"Module"})));function M(){const[i,c]=u.useState({}),s=(a,t)=>c(l=>({...l,[a]:t})),h=a=>s("notice",a);function r(a,t=!1){let l=i[a]??t;return e.jsx("button",{type:"button",role:"switch","aria-checked":l,"aria-label":a,className:"toggle",onClick:()=>s(a,!l)})}function n(a,t){return e.jsx("select",{"aria-label":a,value:i[a]??t.split("|")[0],onChange:l=>s(a,l.target.value),children:t.split("|").map(l=>e.jsx("option",{children:l},l))})}return i.selected,i.tab,e.jsxs("div",{className:"workspace-settings-notifications",children:[e.jsx("style",{children:`.workspace-settings-notifications{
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
}[data-theme=light] .workspace-settings-notifications{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:a=>{a.key==="Escape"&&c(t=>({...t,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(i.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>s("compact",!(i.compact??!1)),children:[e.jsx(f,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Settings ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:i.navSearch||"",onChange:a=>s("navSearch",a.target.value)}),"#Personal|Profile|Preferences|Notifications|Privacy|#Workspace|General|Members|Models|Security|Billing".split("|").map((a,t)=>{const l=[b,v,j,w,y,k,N][t%7];return a.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:a.slice(1)},a):a.toLowerCase().includes((i.navSearch||"").toLowerCase())?e.jsxs("button",{title:a,className:(i.nav||"Notifications")===a?"active":"ghost",onClick:()=>s("nav",a==="Notifications"?null:a),children:[e.jsx(l,{size:14}),e.jsx("span",{children:a})]},a):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>s("nav","Alex Morgan"),children:[e.jsx(C,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsx("section",{className:"body ",children:e.jsxs("div",{className:"center",style:{maxWidth:570},children:[e.jsx("h1",{children:"Notifications"}),e.jsx("small",{children:"Choose what you hear about and where."}),e.jsx("h3",{children:"Digest"}),e.jsxs("div",{className:"list",children:[e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Daily digest",e.jsx("small",{children:"Approvals, replies and mentions"})]}),r("Daily digest",!0)]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Send at",e.jsx("small",{})]}),n("Send at","08:00|09:00|12:00|17:00")]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Weekly usage report",e.jsx("small",{})]}),r("Weekly usage report",!1)]})]}),e.jsx("h3",{children:"Notification types"}),e.jsxs("div",{className:"list",children:[e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Mentions",e.jsx("small",{})]}),n("Mentions","Email and mobile|Email|Mobile|Inbox only")]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Replies",e.jsx("small",{})]}),n("Replies","Email and mobile|Email|Mobile|Inbox only")]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Approvals",e.jsx("small",{})]}),n("Approvals","Email and mobile|Email|Mobile|Inbox only")]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Finished runs",e.jsx("small",{})]}),n("Finished runs","Email and mobile|Email|Mobile|Inbox only")]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Failed runs",e.jsx("small",{})]}),n("Failed runs","Email and mobile|Email|Mobile|Inbox only")]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Shared with you",e.jsx("small",{})]}),n("Shared with you","Email and mobile|Email|Mobile|Inbox only")]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Access requests",e.jsx("small",{})]}),n("Access requests","Email and mobile|Email|Mobile|Inbox only")]})]}),e.jsx("h3",{children:"Quiet hours"}),e.jsxs("div",{className:"list",children:[e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Pause at night",e.jsx("small",{})]}),r("Pause at night",!0)]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["From",e.jsx("small",{})]}),n("From","22:00|21:00")]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Until",e.jsx("small",{})]}),n("Until","07:00|08:00")]})]}),i.confirm&&e.jsx("div",{className:"pop",children:e.jsxs("div",{className:"box stack",children:[e.jsxs("h2",{children:[i.confirm,"?"]}),e.jsx("p",{children:"This change applies to the local preview."}),i.confirm==="Delete workspace"&&e.jsx("input",{placeholder:"Type the workspace name",onChange:a=>s("verify",a.target.value)}),e.jsxs("div",{className:"between",children:[e.jsx("button",{onClick:()=>s("confirm",null),children:"Cancel"}),e.jsx("button",{disabled:i.confirm==="Delete workspace"&&i.verify!==(i["Workspace name"]??"Acme"),onClick:()=>{s(i.confirm,!0),s("confirm",null)},children:"Confirm"})]})]})})]})}),i.nav&&e.jsx("div",{className:"pop",onClick:()=>s("nav",null),children:e.jsxs("div",{className:"box stack",onClick:a=>a.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:i.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>s("nav",null),children:e.jsx(p,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Settings ·"," ",i.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>c({}),children:"Return to Notifications"})]})}),i.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>h(null),children:[i.notice,e.jsx(p,{size:12})]})]})]})}S("b",Object.freeze(Object.defineProperty({__proto__:null,default:M},Symbol.toStringTag,{value:"Module"})));function H(){const[i,c]=u.useState({}),s=(a,t)=>c(l=>({...l,[a]:t})),h=a=>s("notice",a);function r(a,t=!1){let l=i[a]??t;return e.jsx("button",{type:"button",role:"switch","aria-checked":l,"aria-label":a,className:"toggle",onClick:()=>s(a,!l)})}function n(a,t){return e.jsx("select",{"aria-label":a,value:i[a]??t.split("|")[0],onChange:l=>s(a,l.target.value),children:t.split("|").map(l=>e.jsx("option",{children:l},l))})}return i.selected,i.tab,e.jsxs("div",{className:"workspace-settings-preferences",children:[e.jsx("style",{children:`.workspace-settings-preferences{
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
}[data-theme=light] .workspace-settings-preferences{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:a=>{a.key==="Escape"&&c(t=>({...t,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(i.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>s("compact",!(i.compact??!1)),children:[e.jsx(f,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Settings ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:i.navSearch||"",onChange:a=>s("navSearch",a.target.value)}),"#Personal|Profile|Preferences|Notifications|Privacy|#Workspace|General|Members|Models|Security|Billing".split("|").map((a,t)=>{const l=[b,v,j,w,y,k,N][t%7];return a.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:a.slice(1)},a):a.toLowerCase().includes((i.navSearch||"").toLowerCase())?e.jsxs("button",{title:a,className:(i.nav||"Preferences")===a?"active":"ghost",onClick:()=>s("nav",a==="Preferences"?null:a),children:[e.jsx(l,{size:14}),e.jsx("span",{children:a})]},a):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>s("nav","Alex Morgan"),children:[e.jsx(C,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsx("section",{className:"body ",children:e.jsxs("div",{className:"center",style:{maxWidth:570},children:[e.jsx("h1",{children:"Preferences"}),e.jsx("small",{children:"Manage your personal preferences."}),e.jsx("h3",{children:"Models"}),e.jsxs("div",{className:"list",children:[e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Default model",e.jsx("small",{})]}),n("Default model","Claude Sonnet 5.5|Auto|GPT-6")]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Image model",e.jsx("small",{})]}),n("Image model","GPT Image 2|Auto")]})]}),e.jsx("h3",{}),e.jsxs("div",{className:"list",children:[e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Language",e.jsx("small",{})]}),n("Language","English|German|Vietnamese")]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Appearance",e.jsx("small",{})]}),n("Appearance","System|Light|Dark")]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Find app actions on its own",e.jsx("small",{})]}),r("Find app actions on its own",!1)]})]}),e.jsx("h3",{children:"Chat tools"}),e.jsxs("div",{className:"grid",children:[e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Web search",e.jsx("small",{})]}),r("Web search",!0)]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Image generation",e.jsx("small",{})]}),r("Image generation",!0)]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Memory",e.jsx("small",{})]}),r("Memory",!1)]})]}),e.jsx("h3",{children:"Custom instructions"}),e.jsx("div",{className:"list",children:e.jsx("div",{className:"item",style:{minHeight:53},children:e.jsx("textarea",{style:{width:"100%"},placeholder:"What should your assistant know?",rows:5,value:i["What should your assistant know?"]||"",onChange:a=>s("What should your assistant know?",a.target.value)})})}),e.jsx("h3",{children:"Memories"}),e.jsx("div",{className:"list",children:e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Forget saved details",e.jsx("small",{})]}),e.jsx("button",{style:{color:"var(--red)"},onClick:()=>s("confirm","Forget saved details"),children:i["Forget saved details"]?"Done":"Forget saved details"})]})}),i.confirm&&e.jsx("div",{className:"pop",children:e.jsxs("div",{className:"box stack",children:[e.jsxs("h2",{children:[i.confirm,"?"]}),e.jsx("p",{children:"This change applies to the local preview."}),i.confirm==="Delete workspace"&&e.jsx("input",{placeholder:"Type the workspace name",onChange:a=>s("verify",a.target.value)}),e.jsxs("div",{className:"between",children:[e.jsx("button",{onClick:()=>s("confirm",null),children:"Cancel"}),e.jsx("button",{disabled:i.confirm==="Delete workspace"&&i.verify!==(i["Workspace name"]??"Acme"),onClick:()=>{s(i.confirm,!0),s("confirm",null)},children:"Confirm"})]})]})})]})}),i.nav&&e.jsx("div",{className:"pop",onClick:()=>s("nav",null),children:e.jsxs("div",{className:"box stack",onClick:a=>a.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:i.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>s("nav",null),children:e.jsx(p,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Settings ·"," ",i.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>c({}),children:"Return to Preferences"})]})}),i.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>h(null),children:[i.notice,e.jsx(p,{size:12})]})]})]})}S("c",Object.freeze(Object.defineProperty({__proto__:null,default:H},Symbol.toStringTag,{value:"Module"})));function D(){const[i,c]=u.useState({}),s=(n,a)=>c(t=>({...t,[n]:a})),h=n=>s("notice",n);function r(n,a=!1){let t=i[n]??a;return e.jsx("button",{type:"button",role:"switch","aria-checked":t,"aria-label":n,className:"toggle",onClick:()=>s(n,!t)})}return i.selected,i.tab,e.jsxs("div",{className:"workspace-settings-privacy",children:[e.jsx("style",{children:`.workspace-settings-privacy{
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
}[data-theme=light] .workspace-settings-privacy{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:n=>{n.key==="Escape"&&c(a=>({...a,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(i.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>s("compact",!(i.compact??!1)),children:[e.jsx(f,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Settings ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:i.navSearch||"",onChange:n=>s("navSearch",n.target.value)}),"#Personal|Profile|Preferences|Notifications|Privacy|#Workspace|General|Members|Models|Security|Billing".split("|").map((n,a)=>{const t=[b,v,j,w,y,k,N][a%7];return n.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:n.slice(1)},n):n.toLowerCase().includes((i.navSearch||"").toLowerCase())?e.jsxs("button",{title:n,className:(i.nav||"Privacy")===n?"active":"ghost",onClick:()=>s("nav",n==="Privacy"?null:n),children:[e.jsx(t,{size:14}),e.jsx("span",{children:n})]},n):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>s("nav","Alex Morgan"),children:[e.jsx(C,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsx("section",{className:"body ",children:e.jsxs("div",{className:"center",style:{maxWidth:570},children:[e.jsx("h1",{children:"Privacy"}),e.jsx("small",{children:"Decide what you share and where you’re signed in."}),e.jsx("h3",{children:"Data and cookies"}),e.jsxs("div",{className:"list",children:[e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Ad measurement",e.jsx("small",{})]}),r("Ad measurement",!1)]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Product analytics",e.jsx("small",{})]}),r("Product analytics",!0)]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Improve models with my chats",e.jsx("small",{})]}),r("Improve models with my chats",!1)]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Cookies on this browser",e.jsx("small",{})]}),r("Cookies on this browser",!0)]})]}),e.jsx("h3",{children:"Emails"}),e.jsx("div",{className:"list",children:e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Product updates",e.jsx("small",{})]}),r("Product updates",!0)]})}),e.jsx("h3",{children:"Active sessions"}),e.jsxs("div",{className:"list",children:[e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Chrome on macOS · This device",e.jsx("small",{})]}),r("Chrome on macOS · This device",!0)]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Safari on iPhone",e.jsx("small",{})]}),e.jsx("button",{style:{color:"var(--red)"},onClick:()=>s("confirm","Safari on iPhone"),children:i["Safari on iPhone"]?"Done":"Sign out"})]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Desktop app on Windows",e.jsx("small",{})]}),e.jsx("button",{style:{color:"var(--red)"},onClick:()=>s("confirm","Desktop app on Windows"),children:i["Desktop app on Windows"]?"Done":"Sign out"})]})]}),e.jsx("h3",{children:"Shared chats"}),e.jsx("div",{className:"list",children:e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Share via public links",e.jsx("small",{})]}),r("Share via public links",!1)]})}),e.jsx("h3",{children:"Danger zone"}),e.jsxs("div",{className:"list",children:[e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Export chats",e.jsx("small",{})]}),e.jsx("button",{style:{color:"var(--red)"},onClick:()=>s("confirm","Export chats"),children:i["Export chats"]?"Done":"Export chats"})]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Delete all chats",e.jsx("small",{})]}),e.jsx("button",{style:{color:"var(--red)"},onClick:()=>s("confirm","Delete all chats"),children:i["Delete all chats"]?"Done":"Delete all chats"})]})]}),i.confirm&&e.jsx("div",{className:"pop",children:e.jsxs("div",{className:"box stack",children:[e.jsxs("h2",{children:[i.confirm,"?"]}),e.jsx("p",{children:"This change applies to the local preview."}),i.confirm==="Delete workspace"&&e.jsx("input",{placeholder:"Type the workspace name",onChange:n=>s("verify",n.target.value)}),e.jsxs("div",{className:"between",children:[e.jsx("button",{onClick:()=>s("confirm",null),children:"Cancel"}),e.jsx("button",{disabled:i.confirm==="Delete workspace"&&i.verify!==(i["Workspace name"]??"Acme"),onClick:()=>{s(i.confirm,!0),s("confirm",null)},children:"Confirm"})]})]})})]})}),i.nav&&e.jsx("div",{className:"pop",onClick:()=>s("nav",null),children:e.jsxs("div",{className:"box stack",onClick:n=>n.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:i.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>s("nav",null),children:e.jsx(p,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Settings ·"," ",i.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>c({}),children:"Return to Privacy"})]})}),i.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>h(null),children:[i.notice,e.jsx(p,{size:12})]})]})]})}S("d",Object.freeze(Object.defineProperty({__proto__:null,default:D},Symbol.toStringTag,{value:"Module"})));function W(){const[i,c]=u.useState({}),s=(t,l)=>c(m=>({...m,[t]:l})),h=t=>s("notice",t),r=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function n(t,l=0){const m=r[l%r.length];return e.jsx("span",{"aria-hidden":!0,className:"mark",style:{color:m,background:m+"21"},children:t.slice(0,1).toUpperCase()})}function a(t,l){return e.jsx("select",{"aria-label":t,value:i[t]??l.split("|")[0],onChange:m=>s(t,m.target.value),children:l.split("|").map(m=>e.jsx("option",{children:m},m))})}return i.selected,i.tab,e.jsxs("div",{className:"workspace-settings-profile",children:[e.jsx("style",{children:`.workspace-settings-profile{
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
}[data-theme=light] .workspace-settings-profile{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:t=>{t.key==="Escape"&&c(l=>({...l,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(i.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>s("compact",!(i.compact??!1)),children:[e.jsx(f,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Settings ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:i.navSearch||"",onChange:t=>s("navSearch",t.target.value)}),"#Personal|Profile|Preferences|Notifications|Privacy|#Workspace|General|Members|Models|Security|Billing".split("|").map((t,l)=>{const m=[b,v,j,w,y,k,N][l%7];return t.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:t.slice(1)},t):t.toLowerCase().includes((i.navSearch||"").toLowerCase())?e.jsxs("button",{title:t,className:(i.nav||"Profile")===t?"active":"ghost",onClick:()=>s("nav",t==="Profile"?null:t),children:[e.jsx(m,{size:14}),e.jsx("span",{children:t})]},t):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>s("nav","Alex Morgan"),children:[e.jsx(C,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsx("section",{className:"body ",children:e.jsxs("div",{className:"center",style:{maxWidth:570},children:[e.jsx("h1",{children:"Profile"}),e.jsx("small",{children:"Manage your personal details."}),e.jsx("h3",{}),e.jsxs("div",{className:"list",children:[e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Profile picture",e.jsx("small",{})]}),e.jsxs("label",{className:"row",children:[i.photo?e.jsx("img",{width:"32",height:"32",alt:"Workspace avatar",src:i.photo}):n("AM"),e.jsx("span",{className:"tag",children:"Upload"}),e.jsx("input",{hidden:!0,type:"file",accept:"image/*",onChange:t=>{if(t.target.files[0]){const l=new FileReader;l.onload=()=>s("photo",l.result),l.readAsDataURL(t.target.files[0])}}})]})]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["First name",e.jsx("small",{})]}),e.jsx("input",{type:"text",style:{width:"45%"},"aria-label":"First name",value:i["First name"]??"Alex",onChange:t=>s("First name",t.target.value)})]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Last name",e.jsx("small",{})]}),e.jsx("input",{type:"text",style:{width:"45%"},"aria-label":"Last name",value:i["Last name"]??"Morgan",onChange:t=>s("Last name",t.target.value)})]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Role",e.jsx("small",{children:"Help us tailor the assistant to your work"})]}),a("Role","Choose your role|Designer|Engineer|Manager")]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Email",e.jsx("small",{})]}),e.jsx("input",{type:"text",style:{width:"45%"},"aria-label":"Email",value:i.Email??"alex@acme.com",onChange:t=>s("Email",t.target.value)})]})]}),e.jsx("h3",{children:"Time preferences"}),e.jsxs("div",{className:"list",children:[e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Timezone",e.jsx("small",{})]}),a("Timezone","Europe/Vienna|Asia/Saigon|America/New_York")]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Start week on",e.jsx("small",{})]}),a("Start week on","Monday|Sunday")]})]}),e.jsx("h3",{children:"Personal context"}),e.jsx("div",{className:"list",children:e.jsx("div",{className:"item",style:{minHeight:53},children:e.jsx("textarea",{style:{width:"100%"},placeholder:"Describe what you do and how you work…",rows:5,value:i["Describe what you do and how you work…"]||"",onChange:t=>s("Describe what you do and how you work…",t.target.value)})})}),e.jsx("h3",{children:"Password"}),e.jsxs("div",{className:"list",children:[e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Current password",e.jsx("small",{})]}),e.jsx("input",{type:"password",style:{width:"45%"},"aria-label":"Current password",value:i["Current password"]??"",onChange:t=>s("Current password",t.target.value)})]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["New password",e.jsx("small",{})]}),e.jsx("input",{type:"password",style:{width:"45%"},"aria-label":"New password",value:i["New password"]??"",onChange:t=>s("New password",t.target.value)})]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Change password",e.jsx("small",{})]}),e.jsx("button",{style:{color:"var(--red)"},onClick:()=>s("confirm","Change password"),children:i["Change password"]?"Done":"Change password"})]})]}),i.confirm&&e.jsx("div",{className:"pop",children:e.jsxs("div",{className:"box stack",children:[e.jsxs("h2",{children:[i.confirm,"?"]}),e.jsx("p",{children:"This change applies to the local preview."}),i.confirm==="Delete workspace"&&e.jsx("input",{placeholder:"Type the workspace name",onChange:t=>s("verify",t.target.value)}),e.jsxs("div",{className:"between",children:[e.jsx("button",{onClick:()=>s("confirm",null),children:"Cancel"}),e.jsx("button",{disabled:i.confirm==="Delete workspace"&&i.verify!==(i["Workspace name"]??"Acme"),onClick:()=>{s(i.confirm,!0),s("confirm",null)},children:"Confirm"})]})]})})]})}),i.nav&&e.jsx("div",{className:"pop",onClick:()=>s("nav",null),children:e.jsxs("div",{className:"box stack",onClick:t=>t.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:i.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>s("nav",null),children:e.jsx(p,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Settings ·"," ",i.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>c({}),children:"Return to Profile"})]})}),i.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>h(null),children:[i.notice,e.jsx(p,{size:12})]})]})]})}S("e",Object.freeze(Object.defineProperty({__proto__:null,default:W},Symbol.toStringTag,{value:"Module"})));function I(){const[i,c]=u.useState({}),s=(a,t)=>c(l=>({...l,[a]:t})),h=a=>s("notice",a);function r(a,t=!1){let l=i[a]??t;return e.jsx("button",{type:"button",role:"switch","aria-checked":l,"aria-label":a,className:"toggle",onClick:()=>s(a,!l)})}function n(a,t){return e.jsx("select",{"aria-label":a,value:i[a]??t.split("|")[0],onChange:l=>s(a,l.target.value),children:t.split("|").map(l=>e.jsx("option",{children:l},l))})}return i.selected,i.tab,e.jsxs("div",{className:"workspace-settings-security",children:[e.jsx("style",{children:`.workspace-settings-security{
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
}[data-theme=light] .workspace-settings-security{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:a=>{a.key==="Escape"&&c(t=>({...t,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(i.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>s("compact",!(i.compact??!1)),children:[e.jsx(f,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Settings ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:i.navSearch||"",onChange:a=>s("navSearch",a.target.value)}),"#Personal|Profile|Preferences|Notifications|Privacy|#Workspace|General|Members|Models|Security|Billing".split("|").map((a,t)=>{const l=[b,v,j,w,y,k,N][t%7];return a.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:a.slice(1)},a):a.toLowerCase().includes((i.navSearch||"").toLowerCase())?e.jsxs("button",{title:a,className:(i.nav||"Security")===a?"active":"ghost",onClick:()=>s("nav",a==="Security"?null:a),children:[e.jsx(l,{size:14}),e.jsx("span",{children:a})]},a):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>s("nav","Alex Morgan"),children:[e.jsx(C,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsx("section",{className:"body ",children:e.jsxs("div",{className:"center",style:{maxWidth:570},children:[e.jsx("h1",{children:"Security"}),e.jsx("small",{children:"Decide who can sign in to your workspace."}),e.jsx("h3",{children:"Email domains"}),e.jsxs("div",{className:"list",children:[e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["acme.com",e.jsx("small",{})]}),r("acme.com",!0)]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["acme.io",e.jsx("small",{})]}),r("acme.io",!1)]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Add domain",e.jsx("small",{})]}),e.jsx("input",{type:"text",style:{width:"45%"},"aria-label":"Add domain",value:i["Add domain"]??"",onChange:a=>s("Add domain",a.target.value)})]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Join by domain",e.jsx("small",{})]}),r("Join by domain",!0)]})]}),e.jsx("h3",{children:"Sign-in"}),e.jsxs("div",{className:"list",children:[e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Require single sign-on (SAML)",e.jsx("small",{})]}),r("Require single sign-on (SAML)",!0)]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Two-step verification",e.jsx("small",{children:"Use an authenticator app to verify sign-ins"})]}),r("Two-step verification",!1)]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Session length",e.jsx("small",{})]}),n("Session length","20 days|7 days|24 hours")]})]}),e.jsx("h3",{children:"Identity provider"}),e.jsxs("div",{className:"list",children:[e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Audience URI",e.jsx("small",{})]}),e.jsx("input",{type:"text",style:{width:"45%"},"aria-label":"Audience URI",value:i["Audience URI"]??"https://example.org/saml",onChange:a=>s("Audience URI",a.target.value)})]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["ACS URL",e.jsx("small",{})]}),e.jsx("input",{type:"text",style:{width:"45%"},"aria-label":"ACS URL",value:i["ACS URL"]??"https://example.org/acs",onChange:a=>s("ACS URL",a.target.value)})]})]}),e.jsx("h3",{children:"IP allowlist"}),e.jsxs("div",{className:"list",children:[e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Restrict sign-in by IP",e.jsx("small",{})]}),r("Restrict sign-in by IP",!1)]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Allowed ranges",e.jsx("small",{})]}),e.jsx("input",{type:"text",style:{width:"45%"},"aria-label":"Allowed ranges",value:i["Allowed ranges"]??"",onChange:a=>s("Allowed ranges",a.target.value)})]})]}),e.jsx("h3",{children:"Danger zone"}),e.jsx("div",{className:"list",children:e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Sign everyone out",e.jsx("small",{})]}),e.jsx("button",{style:{color:"var(--red)"},onClick:()=>s("confirm","Sign everyone out"),children:i["Sign everyone out"]?"Done":"Sign everyone out"})]})}),i.confirm&&e.jsx("div",{className:"pop",children:e.jsxs("div",{className:"box stack",children:[e.jsxs("h2",{children:[i.confirm,"?"]}),e.jsx("p",{children:"This change applies to the local preview."}),i.confirm==="Delete workspace"&&e.jsx("input",{placeholder:"Type the workspace name",onChange:a=>s("verify",a.target.value)}),e.jsxs("div",{className:"between",children:[e.jsx("button",{onClick:()=>s("confirm",null),children:"Cancel"}),e.jsx("button",{disabled:i.confirm==="Delete workspace"&&i.verify!==(i["Workspace name"]??"Acme"),onClick:()=>{s(i.confirm,!0),s("confirm",null)},children:"Confirm"})]})]})})]})}),i.nav&&e.jsx("div",{className:"pop",onClick:()=>s("nav",null),children:e.jsxs("div",{className:"box stack",onClick:a=>a.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:i.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>s("nav",null),children:e.jsx(p,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Settings ·"," ",i.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>c({}),children:"Return to Security"})]})}),i.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>h(null),children:[i.notice,e.jsx(p,{size:12})]})]})]})}S("f",Object.freeze(Object.defineProperty({__proto__:null,default:I},Symbol.toStringTag,{value:"Module"})));function T(){const[i,c]=u.useState({}),s=(o,d)=>c(g=>({...g,[o]:d})),h=o=>s("notice",o),r=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function n(o,d=0){return e.jsx("div",{className:"rail",children:e.jsx("span",{style:{width:o+"%",background:r[d%r.length]}})})}function a(o,d=!1){let g=i[o]??d;return e.jsx("button",{type:"button",role:"switch","aria-checked":g,"aria-label":o,className:"toggle",onClick:()=>s(o,!g)})}function t(o,d="tab"){return e.jsx("div",{className:"row wrap",style:{gap:2},children:o.split("|").map((g,z)=>e.jsx("button",{"aria-pressed":(i[d]||0)===z,className:(i[d]||0)===z?"active":"ghost",onClick:()=>s(d,z),children:g},g))})}function l(o){return e.jsx("div",{className:"grid",style:{"--unit":"110px"},children:o.split("|").map((d,g)=>{let[z,E,P]=d.split(":");return e.jsxs("div",{className:"box",children:[e.jsx("small",{children:z}),e.jsxs("div",{className:"row wrap",children:[e.jsx("h2",{children:E}),e.jsx("small",{style:{color:P?.startsWith("-")?"var(--red)":"var(--green)"},children:P})]})]},z)})})}i.selected;const m=i.tab||0;return e.jsxs("div",{className:"workspace-settings-subscription",children:[e.jsx("style",{children:`.workspace-settings-subscription{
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
}[data-theme=light] .workspace-settings-subscription{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:o=>{o.key==="Escape"&&c(d=>({...d,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(i.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>s("compact",!(i.compact??!1)),children:[e.jsx(f,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Settings ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:i.navSearch||"",onChange:o=>s("navSearch",o.target.value)}),"#Personal|Profile|Preferences|Notifications|Privacy|#Workspace|General|Members|Models|Security|Billing".split("|").map((o,d)=>{const g=[b,v,j,w,y,k,N][d%7];return o.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:o.slice(1)},o):o.toLowerCase().includes((i.navSearch||"").toLowerCase())?e.jsxs("button",{title:o,className:(i.nav||"Billing")===o?"active":"ghost",onClick:()=>s("nav",o==="Billing"?null:o),children:[e.jsx(g,{size:14}),e.jsx("span",{children:o})]},o):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>s("nav","Alex Morgan"),children:[e.jsx(C,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsx("section",{className:"body ",children:e.jsxs("div",{className:"center stack",children:[e.jsx("h1",{children:"Billing"}),e.jsx("small",{children:"See your plan, what you pay and what you’ve used."}),e.jsxs("div",{className:"box stack",children:[e.jsxs("div",{className:"between",children:[e.jsxs("div",{children:[e.jsxs("h2",{children:[i.plan||"Pro"," plan"]}),e.jsx("small",{children:"6 members · monthly billing"})]}),e.jsxs("div",{children:["Upcoming bill",e.jsxs("h1",{children:["USD"," ",{Pro:49,Team:69,Business:89,Free:0}[i.plan||"Pro"]*6]})]})]}),l("Seats:6 / 10|Credits:34,990|Storage:12.8 GB|Agent runs:2,310"),n(72)]}),e.jsxs("div",{className:"between",children:[e.jsx("h3",{children:"Plans & add-ons"}),t("Monthly|Yearly −20%")]}),e.jsx("div",{className:"grid",children:["Team","Business"].map((o,d)=>e.jsxs("div",{className:"box stack",children:[e.jsx("b",{children:o}),e.jsxs("h1",{children:["USD ",((69+d*20)*(m?.8:1)).toFixed(0)]}),e.jsx("small",{children:"per member per month"}),e.jsx("p",{children:"✓ Shared chat and agents"}),e.jsx("p",{children:"✓ Unlimited meetings"}),e.jsxs("p",{children:["✓ ",d?"Enterprise sign-on":"Team workspaces"]}),e.jsx("button",{className:"primary",onClick:()=>s("plan",o),children:i.plan===o?"Current plan":"Choose "+o})]},o))}),e.jsxs("div",{className:"between",children:["Extra storage ",a("Extra storage")]}),e.jsx("h3",{children:"Billing address"}),e.jsx("input",{"aria-label":"Address",placeholder:"Company address"}),e.jsx("h3",{children:"Invoices"}),e.jsx("button",{onClick:()=>h("November · Paid · $294"),children:"November 2026"}),e.jsx("button",{onClick:()=>s("plan","Free"),children:"Cancel plan"})]})}),i.nav&&e.jsx("div",{className:"pop",onClick:()=>s("nav",null),children:e.jsxs("div",{className:"box stack",onClick:o=>o.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:i.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>s("nav",null),children:e.jsx(p,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Settings ·"," ",i.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>c({}),children:"Return to Billing"})]})}),i.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>h(null),children:[i.notice,e.jsx(p,{size:12})]})]})]})}S("g",Object.freeze(Object.defineProperty({__proto__:null,default:T},Symbol.toStringTag,{value:"Module"})))})}}));
