System.register(["./runtime.js"],(function(z,U){"use strict";var N,e,w,A,M,H,I,W,P,_,D,L;return{setters:[k=>{N=k.r,e=k.j,w=k.X,A=k.g,M=k.L,H=k.I,I=k.h,W=k.F,P=k.U,_=k.S,D=k.C,L=k.i}],execute:(function(){function k(){const[i,x]=N.useState({}),t=(a,s)=>x(c=>({...c,[a]:s})),j=a=>t("notice",a),p=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function m(a,s=0){return e.jsx("span",{className:"tag",style:{color:p[s%p.length]},children:a})}function n(a,s=0){return e.jsx("div",{className:"rail",children:e.jsx("span",{style:{width:a+"%",background:p[s%p.length]}})})}function d(a,s=!1){let c=i[a]??s;return e.jsx("button",{type:"button",role:"switch","aria-checked":c,"aria-label":a,className:"toggle",onClick:()=>t(a,!c)})}function o(a,s="tab"){return e.jsx("div",{className:"row wrap",style:{gap:2},children:a.split("|").map((c,h)=>e.jsx("button",{"aria-pressed":(i[s]||0)===h,className:(i[s]||0)===h?"active":"ghost",onClick:()=>t(s,h),children:c},c))})}function C(a=22,s=0,c=80){return e.jsx("div",{className:"row",style:{height:c,alignItems:"end",gap:4},children:Array.from({length:a},(h,v)=>e.jsx("div",{className:"fill",style:{height:12+Math.abs(Math.sin(v*35+4)*50)+v*27/a+"%",background:p[s],opacity:v<a/2?.35:.85,borderRadius:2}},v))})}i.selected;const r=i.tab||0,g=["What's your company's website?","What's your company called?","How should your assistant sound?","Your assistant is ready"],l=i.step??1,u=i[0]||["northwind.com"],y=i[1]||["Northwind","Northwind Co."],b=l?y:u,f=i.name??(y[0]||"")+" Assistant",S=["Friendly","Neutral","Formal"];return e.jsxs("div",{className:"workspace-onboarding-brand",children:[e.jsx("style",{children:`.workspace-onboarding-brand{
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
& .body{background:var(--back)}}[data-theme=light] .workspace-onboarding-brand{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:a=>{a.key==="Escape"&&x(s=>({...s,dialog:null,notice:null,nav:null}))},children:[e.jsxs("section",{className:"body ",children:[e.jsxs("div",{className:"bar",children:[e.jsx("button",{onClick:()=>t("step",Math.max(l-1,0)),children:"← Back"}),e.jsx("small",{children:"Logged in as alex@example.com"})]}),e.jsxs("div",{className:"grid",style:{"--unit":"355px",minHeight:"87%",alignItems:"center"},children:[e.jsxs("div",{className:"stack",style:{width:"min(100%,350px)",margin:"auto"},children:[n((l+1)*25),e.jsx("h1",{style:{textAlign:"center"},children:g[l]}),l<2?e.jsxs(e.Fragment,{children:[e.jsx("small",{style:{textAlign:"center"},children:l?"Add short forms, too.":"Your assistant learns from your sources."}),e.jsxs("form",{className:"row box",onSubmit:a=>{a.preventDefault(),i.input?.trim()&&(t(l,[...b,i.input]),t("input",""))},children:[e.jsx("input",{className:"fill",value:i.input||"",onChange:a=>t("input",a.target.value),placeholder:l?"Add a short form":"Add another domain"}),e.jsx("button",{"aria-label":"Add",type:"submit",children:"+"})]}),e.jsx("div",{className:"row wrap",children:b.map((a,s)=>e.jsxs("button",{onClick:()=>t(l,b.filter((c,h)=>s!==h)),children:[a," ×"]},s))})]}):l===2?e.jsxs(e.Fragment,{children:[e.jsx("label",{children:"Name"}),e.jsx("input",{value:f,onChange:a=>t("name",a.target.value)}),"Tone ",o("Friendly|Neutral|Formal")," Reply length"," ",o("Short|Balanced|Detailed","length"),e.jsxs("div",{className:"between",children:["Hand over to a person ",d("handover",!0)]}),i.handover!==!1&&e.jsx("input",{value:i.email??"support@northwind.com",onChange:a=>t("email",a.target.value)})]}):["Learns from","Name","Voice","Hands over to"].map((a,s)=>e.jsxs("div",{className:"between",children:[a,e.jsx("b",{children:[u[0],f,S[r],i.email??"support@northwind.com"][s]}),e.jsx("button",{onClick:()=>t("step",s?2:0),children:"Edit"})]},a)),e.jsxs("button",{className:"primary",disabled:l<2&&!b.length,onClick:()=>l===3?t("live",!0):t("step",l+1),children:[l===3?"Open dashboard":"Continue"," →"]})]}),e.jsxs("div",{className:"box stack",style:{padding:"10%",minHeight:450,opacity:i.live?1:.85},children:[e.jsx("small",{children:"Northwind / Overview"}),e.jsx("h3",{children:"Knowledge"}),u.map(a=>e.jsxs("div",{className:"between",children:[a,m(i.live?"Live":"Learning")]},a)),e.jsx("h3",{children:f}),e.jsxs("div",{className:"box soft",children:[["Hi!","Hello.","Welcome."][r]," I’m ",f,". Ask me about"," ",y[0],"."," ",i.length===2?"I can also explain plans and billing options.":""]}),e.jsx("h3",{children:"Conversations"}),C(15,0)]})]})]}),i.nav&&e.jsx("div",{className:"pop",onClick:()=>t("nav",null),children:e.jsxs("div",{className:"box stack",onClick:a=>a.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:i.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>t("nav",null),children:e.jsx(w,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Acme ·"," ",i.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>x({}),children:"Return to Brand"})]})}),i.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>j(null),children:[i.notice,e.jsx(w,{size:12})]})]})]})}z("o",Object.freeze(Object.defineProperty({__proto__:null,default:k},Symbol.toStringTag,{value:"Module"})));function E(){const[i,x]=N.useState({}),t=(a,s)=>x(c=>({...c,[a]:s})),j=a=>t("notice",a),p=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function m(a,s=0){return e.jsx("span",{className:"tag",style:{color:p[s%p.length]},children:a})}function n(a,s=0){return e.jsx("div",{className:"rail",children:e.jsx("span",{style:{width:a+"%",background:p[s%p.length]}})})}function d(a,s=!1){let c=i[a]??s;return e.jsx("button",{type:"button",role:"switch","aria-checked":c,"aria-label":a,className:"toggle",onClick:()=>t(a,!c)})}function o(a,s="tab"){return e.jsx("div",{className:"row wrap",style:{gap:2},children:a.split("|").map((c,h)=>e.jsx("button",{"aria-pressed":(i[s]||0)===h,className:(i[s]||0)===h?"active":"ghost",onClick:()=>t(s,h),children:c},c))})}function C(a=22,s=0,c=80){return e.jsx("div",{className:"row",style:{height:c,alignItems:"end",gap:4},children:Array.from({length:a},(h,v)=>e.jsx("div",{className:"fill",style:{height:12+Math.abs(Math.sin(v*35+4)*50)+v*27/a+"%",background:p[s],opacity:v<a/2?.35:.85,borderRadius:2}},v))})}i.selected;const r=i.tab||0,g=["What's your company's website?","What's your company called?","How should your assistant sound?","Your assistant is ready"],l=i.step??3,u=i[0]||["northwind.com"],y=i[1]||["Northwind","Northwind Co."],b=l?y:u,f=i.name??(y[0]||"")+" Assistant",S=["Friendly","Neutral","Formal"];return e.jsxs("div",{className:"workspace-onboarding-ready",children:[e.jsx("style",{children:`.workspace-onboarding-ready{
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
& .body{background:var(--back)}}[data-theme=light] .workspace-onboarding-ready{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:a=>{a.key==="Escape"&&x(s=>({...s,dialog:null,notice:null,nav:null}))},children:[e.jsxs("section",{className:"body ",children:[e.jsxs("div",{className:"bar",children:[e.jsx("button",{onClick:()=>t("step",Math.max(l-1,0)),children:"← Back"}),e.jsx("small",{children:"Logged in as alex@example.com"})]}),e.jsxs("div",{className:"grid",style:{"--unit":"355px",minHeight:"87%",alignItems:"center"},children:[e.jsxs("div",{className:"stack",style:{width:"min(100%,350px)",margin:"auto"},children:[n((l+1)*25),e.jsx("h1",{style:{textAlign:"center"},children:g[l]}),l<2?e.jsxs(e.Fragment,{children:[e.jsx("small",{style:{textAlign:"center"},children:l?"Add short forms, too.":"Your assistant learns from your sources."}),e.jsxs("form",{className:"row box",onSubmit:a=>{a.preventDefault(),i.input?.trim()&&(t(l,[...b,i.input]),t("input",""))},children:[e.jsx("input",{className:"fill",value:i.input||"",onChange:a=>t("input",a.target.value),placeholder:l?"Add a short form":"Add another domain"}),e.jsx("button",{"aria-label":"Add",type:"submit",children:"+"})]}),e.jsx("div",{className:"row wrap",children:b.map((a,s)=>e.jsxs("button",{onClick:()=>t(l,b.filter((c,h)=>s!==h)),children:[a," ×"]},s))})]}):l===2?e.jsxs(e.Fragment,{children:[e.jsx("label",{children:"Name"}),e.jsx("input",{value:f,onChange:a=>t("name",a.target.value)}),"Tone ",o("Friendly|Neutral|Formal")," Reply length"," ",o("Short|Balanced|Detailed","length"),e.jsxs("div",{className:"between",children:["Hand over to a person ",d("handover",!0)]}),i.handover!==!1&&e.jsx("input",{value:i.email??"support@northwind.com",onChange:a=>t("email",a.target.value)})]}):["Learns from","Name","Voice","Hands over to"].map((a,s)=>e.jsxs("div",{className:"between",children:[a,e.jsx("b",{children:[u[0],f,S[r],i.email??"support@northwind.com"][s]}),e.jsx("button",{onClick:()=>t("step",s?2:0),children:"Edit"})]},a)),e.jsxs("button",{className:"primary",disabled:l<2&&!b.length,onClick:()=>l===3?t("live",!0):t("step",l+1),children:[l===3?"Open dashboard":"Continue"," →"]})]}),e.jsxs("div",{className:"box stack",style:{padding:"10%",minHeight:450,opacity:i.live?1:.85},children:[e.jsx("small",{children:"Northwind / Overview"}),e.jsx("h3",{children:"Knowledge"}),u.map(a=>e.jsxs("div",{className:"between",children:[a,m(i.live?"Live":"Learning")]},a)),e.jsx("h3",{children:f}),e.jsxs("div",{className:"box soft",children:[["Hi!","Hello.","Welcome."][r]," I’m ",f,". Ask me about"," ",y[0],"."," ",i.length===2?"I can also explain plans and billing options.":""]}),e.jsx("h3",{children:"Conversations"}),C(15,0)]})]})]}),i.nav&&e.jsx("div",{className:"pop",onClick:()=>t("nav",null),children:e.jsxs("div",{className:"box stack",onClick:a=>a.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:i.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>t("nav",null),children:e.jsx(w,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Acme ·"," ",i.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>x({}),children:"Return to Ready"})]})}),i.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>j(null),children:[i.notice,e.jsx(w,{size:12})]})]})]})}z("a",Object.freeze(Object.defineProperty({__proto__:null,default:E},Symbol.toStringTag,{value:"Module"})));function F(){const[i,x]=N.useState({}),t=(a,s)=>x(c=>({...c,[a]:s})),j=a=>t("notice",a),p=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function m(a,s=0){return e.jsx("span",{className:"tag",style:{color:p[s%p.length]},children:a})}function n(a,s=0){return e.jsx("div",{className:"rail",children:e.jsx("span",{style:{width:a+"%",background:p[s%p.length]}})})}function d(a,s=!1){let c=i[a]??s;return e.jsx("button",{type:"button",role:"switch","aria-checked":c,"aria-label":a,className:"toggle",onClick:()=>t(a,!c)})}function o(a,s="tab"){return e.jsx("div",{className:"row wrap",style:{gap:2},children:a.split("|").map((c,h)=>e.jsx("button",{"aria-pressed":(i[s]||0)===h,className:(i[s]||0)===h?"active":"ghost",onClick:()=>t(s,h),children:c},c))})}function C(a=22,s=0,c=80){return e.jsx("div",{className:"row",style:{height:c,alignItems:"end",gap:4},children:Array.from({length:a},(h,v)=>e.jsx("div",{className:"fill",style:{height:12+Math.abs(Math.sin(v*35+4)*50)+v*27/a+"%",background:p[s],opacity:v<a/2?.35:.85,borderRadius:2}},v))})}i.selected;const r=i.tab||0,g=["What's your company's website?","What's your company called?","How should your assistant sound?","Your assistant is ready"],l=i.step??2,u=i[0]||["northwind.com"],y=i[1]||["Northwind","Northwind Co."],b=l?y:u,f=i.name??(y[0]||"")+" Assistant",S=["Friendly","Neutral","Formal"];return e.jsxs("div",{className:"workspace-onboarding-tone",children:[e.jsx("style",{children:`.workspace-onboarding-tone{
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
& .body{background:var(--back)}}[data-theme=light] .workspace-onboarding-tone{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:a=>{a.key==="Escape"&&x(s=>({...s,dialog:null,notice:null,nav:null}))},children:[e.jsxs("section",{className:"body ",children:[e.jsxs("div",{className:"bar",children:[e.jsx("button",{onClick:()=>t("step",Math.max(l-1,0)),children:"← Back"}),e.jsx("small",{children:"Logged in as alex@example.com"})]}),e.jsxs("div",{className:"grid",style:{"--unit":"355px",minHeight:"87%",alignItems:"center"},children:[e.jsxs("div",{className:"stack",style:{width:"min(100%,350px)",margin:"auto"},children:[n((l+1)*25),e.jsx("h1",{style:{textAlign:"center"},children:g[l]}),l<2?e.jsxs(e.Fragment,{children:[e.jsx("small",{style:{textAlign:"center"},children:l?"Add short forms, too.":"Your assistant learns from your sources."}),e.jsxs("form",{className:"row box",onSubmit:a=>{a.preventDefault(),i.input?.trim()&&(t(l,[...b,i.input]),t("input",""))},children:[e.jsx("input",{className:"fill",value:i.input||"",onChange:a=>t("input",a.target.value),placeholder:l?"Add a short form":"Add another domain"}),e.jsx("button",{"aria-label":"Add",type:"submit",children:"+"})]}),e.jsx("div",{className:"row wrap",children:b.map((a,s)=>e.jsxs("button",{onClick:()=>t(l,b.filter((c,h)=>s!==h)),children:[a," ×"]},s))})]}):l===2?e.jsxs(e.Fragment,{children:[e.jsx("label",{children:"Name"}),e.jsx("input",{value:f,onChange:a=>t("name",a.target.value)}),"Tone ",o("Friendly|Neutral|Formal")," Reply length"," ",o("Short|Balanced|Detailed","length"),e.jsxs("div",{className:"between",children:["Hand over to a person ",d("handover",!0)]}),i.handover!==!1&&e.jsx("input",{value:i.email??"support@northwind.com",onChange:a=>t("email",a.target.value)})]}):["Learns from","Name","Voice","Hands over to"].map((a,s)=>e.jsxs("div",{className:"between",children:[a,e.jsx("b",{children:[u[0],f,S[r],i.email??"support@northwind.com"][s]}),e.jsx("button",{onClick:()=>t("step",s?2:0),children:"Edit"})]},a)),e.jsxs("button",{className:"primary",disabled:l<2&&!b.length,onClick:()=>l===3?t("live",!0):t("step",l+1),children:[l===3?"Open dashboard":"Continue"," →"]})]}),e.jsxs("div",{className:"box stack",style:{padding:"10%",minHeight:450,opacity:i.live?1:.85},children:[e.jsx("small",{children:"Northwind / Overview"}),e.jsx("h3",{children:"Knowledge"}),u.map(a=>e.jsxs("div",{className:"between",children:[a,m(i.live?"Live":"Learning")]},a)),e.jsx("h3",{children:f}),e.jsxs("div",{className:"box soft",children:[["Hi!","Hello.","Welcome."][r]," I’m ",f,". Ask me about"," ",y[0],"."," ",i.length===2?"I can also explain plans and billing options.":""]}),e.jsx("h3",{children:"Conversations"}),C(15,0)]})]})]}),i.nav&&e.jsx("div",{className:"pop",onClick:()=>t("nav",null),children:e.jsxs("div",{className:"box stack",onClick:a=>a.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:i.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>t("nav",null),children:e.jsx(w,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Acme ·"," ",i.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>x({}),children:"Return to Tone"})]})}),i.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>j(null),children:[i.notice,e.jsx(w,{size:12})]})]})]})}z("b",Object.freeze(Object.defineProperty({__proto__:null,default:F},Symbol.toStringTag,{value:"Module"})));function R(){const[i,x]=N.useState({}),t=(a,s)=>x(c=>({...c,[a]:s})),j=a=>t("notice",a),p=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function m(a,s=0){return e.jsx("span",{className:"tag",style:{color:p[s%p.length]},children:a})}function n(a,s=0){return e.jsx("div",{className:"rail",children:e.jsx("span",{style:{width:a+"%",background:p[s%p.length]}})})}function d(a,s=!1){let c=i[a]??s;return e.jsx("button",{type:"button",role:"switch","aria-checked":c,"aria-label":a,className:"toggle",onClick:()=>t(a,!c)})}function o(a,s="tab"){return e.jsx("div",{className:"row wrap",style:{gap:2},children:a.split("|").map((c,h)=>e.jsx("button",{"aria-pressed":(i[s]||0)===h,className:(i[s]||0)===h?"active":"ghost",onClick:()=>t(s,h),children:c},c))})}function C(a=22,s=0,c=80){return e.jsx("div",{className:"row",style:{height:c,alignItems:"end",gap:4},children:Array.from({length:a},(h,v)=>e.jsx("div",{className:"fill",style:{height:12+Math.abs(Math.sin(v*35+4)*50)+v*27/a+"%",background:p[s],opacity:v<a/2?.35:.85,borderRadius:2}},v))})}i.selected;const r=i.tab||0,g=["What's your company's website?","What's your company called?","How should your assistant sound?","Your assistant is ready"],l=i.step??0,u=i[0]||["northwind.com"],y=i[1]||["Northwind","Northwind Co."],b=l?y:u,f=i.name??(y[0]||"")+" Assistant",S=["Friendly","Neutral","Formal"];return e.jsxs("div",{className:"workspace-onboarding-website",children:[e.jsx("style",{children:`.workspace-onboarding-website{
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
& .body{background:var(--back)}}[data-theme=light] .workspace-onboarding-website{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:a=>{a.key==="Escape"&&x(s=>({...s,dialog:null,notice:null,nav:null}))},children:[e.jsxs("section",{className:"body ",children:[e.jsxs("div",{className:"bar",children:[e.jsx("button",{onClick:()=>t("step",Math.max(l-1,0)),children:"← Back"}),e.jsx("small",{children:"Logged in as alex@example.com"})]}),e.jsxs("div",{className:"grid",style:{"--unit":"355px",minHeight:"87%",alignItems:"center"},children:[e.jsxs("div",{className:"stack",style:{width:"min(100%,350px)",margin:"auto"},children:[n((l+1)*25),e.jsx("h1",{style:{textAlign:"center"},children:g[l]}),l<2?e.jsxs(e.Fragment,{children:[e.jsx("small",{style:{textAlign:"center"},children:l?"Add short forms, too.":"Your assistant learns from your sources."}),e.jsxs("form",{className:"row box",onSubmit:a=>{a.preventDefault(),i.input?.trim()&&(t(l,[...b,i.input]),t("input",""))},children:[e.jsx("input",{className:"fill",value:i.input||"",onChange:a=>t("input",a.target.value),placeholder:l?"Add a short form":"Add another domain"}),e.jsx("button",{"aria-label":"Add",type:"submit",children:"+"})]}),e.jsx("div",{className:"row wrap",children:b.map((a,s)=>e.jsxs("button",{onClick:()=>t(l,b.filter((c,h)=>s!==h)),children:[a," ×"]},s))})]}):l===2?e.jsxs(e.Fragment,{children:[e.jsx("label",{children:"Name"}),e.jsx("input",{value:f,onChange:a=>t("name",a.target.value)}),"Tone ",o("Friendly|Neutral|Formal")," Reply length"," ",o("Short|Balanced|Detailed","length"),e.jsxs("div",{className:"between",children:["Hand over to a person ",d("handover",!0)]}),i.handover!==!1&&e.jsx("input",{value:i.email??"support@northwind.com",onChange:a=>t("email",a.target.value)})]}):["Learns from","Name","Voice","Hands over to"].map((a,s)=>e.jsxs("div",{className:"between",children:[a,e.jsx("b",{children:[u[0],f,S[r],i.email??"support@northwind.com"][s]}),e.jsx("button",{onClick:()=>t("step",s?2:0),children:"Edit"})]},a)),e.jsxs("button",{className:"primary",disabled:l<2&&!b.length,onClick:()=>l===3?t("live",!0):t("step",l+1),children:[l===3?"Open dashboard":"Continue"," →"]})]}),e.jsxs("div",{className:"box stack",style:{padding:"10%",minHeight:450,opacity:i.live?1:.85},children:[e.jsx("small",{children:"Northwind / Overview"}),e.jsx("h3",{children:"Knowledge"}),u.map(a=>e.jsxs("div",{className:"between",children:[a,m(i.live?"Live":"Learning")]},a)),e.jsx("h3",{children:f}),e.jsxs("div",{className:"box soft",children:[["Hi!","Hello.","Welcome."][r]," I’m ",f,". Ask me about"," ",y[0],"."," ",i.length===2?"I can also explain plans and billing options.":""]}),e.jsx("h3",{children:"Conversations"}),C(15,0)]})]})]}),i.nav&&e.jsx("div",{className:"pop",onClick:()=>t("nav",null),children:e.jsxs("div",{className:"box stack",onClick:a=>a.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:i.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>t("nav",null),children:e.jsx(w,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Acme ·"," ",i.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>x({}),children:"Return to Website"})]})}),i.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>j(null),children:[i.notice,e.jsx(w,{size:12})]})]})]})}z("c",Object.freeze(Object.defineProperty({__proto__:null,default:R},Symbol.toStringTag,{value:"Module"})));function T(){const[i,x]=N.useState({}),t=(n,d)=>x(o=>({...o,[n]:d})),j=n=>t("notice",n),p=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function m(n,d=0){const o=p[d%p.length];return e.jsx("span",{"aria-hidden":!0,className:"mark",style:{color:o,background:o+"21"},children:n.slice(0,1).toUpperCase()})}return i.selected,i.tab,e.jsxs("div",{className:"workspace-settings-general",children:[e.jsx("style",{children:`.workspace-settings-general{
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
}[data-theme=light] .workspace-settings-general{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:n=>{n.key==="Escape"&&x(d=>({...d,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(i.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>t("compact",!(i.compact??!1)),children:[e.jsx(A,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Settings ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:i.navSearch||"",onChange:n=>t("navSearch",n.target.value)}),"#Personal|Profile|Preferences|Notifications|Privacy|#Workspace|General|Members|Models|Security|Billing".split("|").map((n,d)=>{const o=[M,H,I,W,P,_,D][d%7];return n.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:n.slice(1)},n):n.toLowerCase().includes((i.navSearch||"").toLowerCase())?e.jsxs("button",{title:n,className:(i.nav||"General")===n?"active":"ghost",onClick:()=>t("nav",n==="General"?null:n),children:[e.jsx(o,{size:14}),e.jsx("span",{children:n})]},n):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>t("nav","Alex Morgan"),children:[e.jsx(L,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsx("section",{className:"body ",children:e.jsxs("div",{className:"center",style:{maxWidth:570},children:[e.jsx("h1",{children:"General"}),e.jsx("small",{children:"Set up the basics of your workspace."}),e.jsx("h3",{}),e.jsxs("div",{className:"list",children:[e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Workspace icon",e.jsx("small",{})]}),e.jsxs("label",{className:"row",children:[i.photo?e.jsx("img",{width:"32",height:"32",alt:"Workspace avatar",src:i.photo}):m("Acme"),e.jsx("span",{className:"tag",children:"Upload"}),e.jsx("input",{hidden:!0,type:"file",accept:"image/*",onChange:n=>{if(n.target.files[0]){const d=new FileReader;d.onload=()=>t("photo",d.result),d.readAsDataURL(n.target.files[0])}}})]})]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Workspace name",e.jsx("small",{children:"Shown in the sidebar and invites"})]}),e.jsx("input",{type:"text",style:{width:"45%"},"aria-label":"Workspace name",value:i["Workspace name"]??"Acme",onChange:n=>t("Workspace name",n.target.value)})]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Workspace URL",e.jsx("small",{children:"Your workspace address"})]}),e.jsx("input",{type:"text",style:{width:"45%"},"aria-label":"Workspace URL",value:i["Workspace URL"]??"app.example.org/acme",onChange:n=>t("Workspace URL",n.target.value)})]})]}),e.jsx("h3",{children:"Company context"}),e.jsx("div",{className:"list",children:e.jsx("div",{className:"item",style:{minHeight:53},children:e.jsx("textarea",{style:{width:"100%"},placeholder:"Describe your company…",rows:5,value:i["Describe your company…"]||"",onChange:n=>t("Describe your company…",n.target.value)})})}),e.jsx("h3",{children:"Danger zone"}),e.jsx("div",{className:"list",children:e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Delete workspace",e.jsx("small",{children:"All files, chats and agents will be lost."})]}),e.jsx("button",{style:{color:"var(--red)"},onClick:()=>t("confirm","Delete workspace"),children:i["Delete workspace"]?"Done":"Delete workspace"})]})}),i.confirm&&e.jsx("div",{className:"pop",children:e.jsxs("div",{className:"box stack",children:[e.jsxs("h2",{children:[i.confirm,"?"]}),e.jsx("p",{children:"This change applies to the local preview."}),i.confirm==="Delete workspace"&&e.jsx("input",{placeholder:"Type the workspace name",onChange:n=>t("verify",n.target.value)}),e.jsxs("div",{className:"between",children:[e.jsx("button",{onClick:()=>t("confirm",null),children:"Cancel"}),e.jsx("button",{disabled:i.confirm==="Delete workspace"&&i.verify!==(i["Workspace name"]??"Acme"),onClick:()=>{t(i.confirm,!0),t("confirm",null)},children:"Confirm"})]})]})})]})}),i.nav&&e.jsx("div",{className:"pop",onClick:()=>t("nav",null),children:e.jsxs("div",{className:"box stack",onClick:n=>n.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:i.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>t("nav",null),children:e.jsx(w,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Settings ·"," ",i.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>x({}),children:"Return to General"})]})}),i.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>j(null),children:[i.notice,e.jsx(w,{size:12})]})]})]})}z("s",Object.freeze(Object.defineProperty({__proto__:null,default:T},Symbol.toStringTag,{value:"Module"})));function O(){const[i,x]=N.useState({}),t=(n,d)=>x(o=>({...o,[n]:d})),j=n=>t("notice",n);function p(n,d=!1){let o=i[n]??d;return e.jsx("button",{type:"button",role:"switch","aria-checked":o,"aria-label":n,className:"toggle",onClick:()=>t(n,!o)})}function m(n,d){return e.jsx("select",{"aria-label":n,value:i[n]??d.split("|")[0],onChange:o=>t(n,o.target.value),children:d.split("|").map(o=>e.jsx("option",{children:o},o))})}return i.selected,i.tab,e.jsxs("div",{className:"workspace-settings-models",children:[e.jsx("style",{children:`.workspace-settings-models{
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
}[data-theme=light] .workspace-settings-models{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:n=>{n.key==="Escape"&&x(d=>({...d,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(i.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>t("compact",!(i.compact??!1)),children:[e.jsx(A,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Settings ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:i.navSearch||"",onChange:n=>t("navSearch",n.target.value)}),"#Personal|Profile|Preferences|Notifications|Privacy|#Workspace|General|Members|Models|Security|Billing".split("|").map((n,d)=>{const o=[M,H,I,W,P,_,D][d%7];return n.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:n.slice(1)},n):n.toLowerCase().includes((i.navSearch||"").toLowerCase())?e.jsxs("button",{title:n,className:(i.nav||"Models")===n?"active":"ghost",onClick:()=>t("nav",n==="Models"?null:n),children:[e.jsx(o,{size:14}),e.jsx("span",{children:n})]},n):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>t("nav","Alex Morgan"),children:[e.jsx(L,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsx("section",{className:"body ",children:e.jsxs("div",{className:"center",style:{maxWidth:570},children:[e.jsx("h1",{children:"Models"}),e.jsx("small",{children:"Choose the models people in your workspace can use."}),e.jsx("h3",{children:"Defaults"}),e.jsxs("div",{className:"list",children:[e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Chat model",e.jsx("small",{children:"Used when you start a new chat"})]}),m("Chat model","Auto|GPT-6|Sonnet 5.5")]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Image model",e.jsx("small",{})]}),m("Image model","GPT Image 2|Auto")]})]}),e.jsx("h3",{children:"Hosted in the EU"}),e.jsxs("div",{className:"list",children:[e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Anthropic · Claude Opus 5.5",e.jsx("small",{})]}),p("Anthropic · Claude Opus 5.5",!0)]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Claude Sonnet 5.5",e.jsx("small",{})]}),p("Claude Sonnet 5.5",!0)]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Claude Haiku 5.5",e.jsx("small",{})]}),p("Claude Haiku 5.5",!0)]})]}),e.jsx("h3",{children:"Hosted in the US"}),e.jsxs("div",{className:"list",children:[e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["OpenAI · GPT-6",e.jsx("small",{})]}),p("OpenAI · GPT-6",!0)]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Google · Gemini 3 Pro",e.jsx("small",{})]}),p("Google · Gemini 3 Pro",!1)]})]}),e.jsx("h3",{children:"Custom endpoint"}),e.jsxs("div",{className:"list",children:[e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Endpoint URL",e.jsx("small",{})]}),e.jsx("input",{type:"text",style:{width:"45%"},"aria-label":"Endpoint URL",value:i["Endpoint URL"]??"https://",onChange:n=>t("Endpoint URL",n.target.value)})]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["API key",e.jsx("small",{})]}),e.jsx("input",{type:"password",style:{width:"45%"},"aria-label":"API key",value:i["API key"]??"",onChange:n=>t("API key",n.target.value)})]})]}),i.confirm&&e.jsx("div",{className:"pop",children:e.jsxs("div",{className:"box stack",children:[e.jsxs("h2",{children:[i.confirm,"?"]}),e.jsx("p",{children:"This change applies to the local preview."}),i.confirm==="Delete workspace"&&e.jsx("input",{placeholder:"Type the workspace name",onChange:n=>t("verify",n.target.value)}),e.jsxs("div",{className:"between",children:[e.jsx("button",{onClick:()=>t("confirm",null),children:"Cancel"}),e.jsx("button",{disabled:i.confirm==="Delete workspace"&&i.verify!==(i["Workspace name"]??"Acme"),onClick:()=>{t(i.confirm,!0),t("confirm",null)},children:"Confirm"})]})]})})]})}),i.nav&&e.jsx("div",{className:"pop",onClick:()=>t("nav",null),children:e.jsxs("div",{className:"box stack",onClick:n=>n.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:i.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>t("nav",null),children:e.jsx(w,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Settings ·"," ",i.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>x({}),children:"Return to Models"})]})}),i.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>j(null),children:[i.notice,e.jsx(w,{size:12})]})]})]})}z("d",Object.freeze(Object.defineProperty({__proto__:null,default:O},Symbol.toStringTag,{value:"Module"})));function q(){const[i,x]=N.useState({}),t=(n,d)=>x(o=>({...o,[n]:d})),j=n=>t("notice",n);function p(n,d=!1){let o=i[n]??d;return e.jsx("button",{type:"button",role:"switch","aria-checked":o,"aria-label":n,className:"toggle",onClick:()=>t(n,!o)})}function m(n,d){return e.jsx("select",{"aria-label":n,value:i[n]??d.split("|")[0],onChange:o=>t(n,o.target.value),children:d.split("|").map(o=>e.jsx("option",{children:o},o))})}return i.selected,i.tab,e.jsxs("div",{className:"workspace-settings-notifications",children:[e.jsx("style",{children:`.workspace-settings-notifications{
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
}[data-theme=light] .workspace-settings-notifications{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:n=>{n.key==="Escape"&&x(d=>({...d,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(i.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>t("compact",!(i.compact??!1)),children:[e.jsx(A,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Settings ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:i.navSearch||"",onChange:n=>t("navSearch",n.target.value)}),"#Personal|Profile|Preferences|Notifications|Privacy|#Workspace|General|Members|Models|Security|Billing".split("|").map((n,d)=>{const o=[M,H,I,W,P,_,D][d%7];return n.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:n.slice(1)},n):n.toLowerCase().includes((i.navSearch||"").toLowerCase())?e.jsxs("button",{title:n,className:(i.nav||"Notifications")===n?"active":"ghost",onClick:()=>t("nav",n==="Notifications"?null:n),children:[e.jsx(o,{size:14}),e.jsx("span",{children:n})]},n):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>t("nav","Alex Morgan"),children:[e.jsx(L,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsx("section",{className:"body ",children:e.jsxs("div",{className:"center",style:{maxWidth:570},children:[e.jsx("h1",{children:"Notifications"}),e.jsx("small",{children:"Choose what you hear about and where."}),e.jsx("h3",{children:"Digest"}),e.jsxs("div",{className:"list",children:[e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Daily digest",e.jsx("small",{children:"Approvals, replies and mentions"})]}),p("Daily digest",!0)]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Send at",e.jsx("small",{})]}),m("Send at","08:00|09:00|12:00|17:00")]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Weekly usage report",e.jsx("small",{})]}),p("Weekly usage report",!1)]})]}),e.jsx("h3",{children:"Notification types"}),e.jsxs("div",{className:"list",children:[e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Mentions",e.jsx("small",{})]}),m("Mentions","Email and mobile|Email|Mobile|Inbox only")]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Replies",e.jsx("small",{})]}),m("Replies","Email and mobile|Email|Mobile|Inbox only")]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Approvals",e.jsx("small",{})]}),m("Approvals","Email and mobile|Email|Mobile|Inbox only")]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Finished runs",e.jsx("small",{})]}),m("Finished runs","Email and mobile|Email|Mobile|Inbox only")]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Failed runs",e.jsx("small",{})]}),m("Failed runs","Email and mobile|Email|Mobile|Inbox only")]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Shared with you",e.jsx("small",{})]}),m("Shared with you","Email and mobile|Email|Mobile|Inbox only")]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Access requests",e.jsx("small",{})]}),m("Access requests","Email and mobile|Email|Mobile|Inbox only")]})]}),e.jsx("h3",{children:"Quiet hours"}),e.jsxs("div",{className:"list",children:[e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Pause at night",e.jsx("small",{})]}),p("Pause at night",!0)]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["From",e.jsx("small",{})]}),m("From","22:00|21:00")]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Until",e.jsx("small",{})]}),m("Until","07:00|08:00")]})]}),i.confirm&&e.jsx("div",{className:"pop",children:e.jsxs("div",{className:"box stack",children:[e.jsxs("h2",{children:[i.confirm,"?"]}),e.jsx("p",{children:"This change applies to the local preview."}),i.confirm==="Delete workspace"&&e.jsx("input",{placeholder:"Type the workspace name",onChange:n=>t("verify",n.target.value)}),e.jsxs("div",{className:"between",children:[e.jsx("button",{onClick:()=>t("confirm",null),children:"Cancel"}),e.jsx("button",{disabled:i.confirm==="Delete workspace"&&i.verify!==(i["Workspace name"]??"Acme"),onClick:()=>{t(i.confirm,!0),t("confirm",null)},children:"Confirm"})]})]})})]})}),i.nav&&e.jsx("div",{className:"pop",onClick:()=>t("nav",null),children:e.jsxs("div",{className:"box stack",onClick:n=>n.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:i.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>t("nav",null),children:e.jsx(w,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Settings ·"," ",i.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>x({}),children:"Return to Notifications"})]})}),i.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>j(null),children:[i.notice,e.jsx(w,{size:12})]})]})]})}z("e",Object.freeze(Object.defineProperty({__proto__:null,default:q},Symbol.toStringTag,{value:"Module"})));function B(){const[i,x]=N.useState({}),t=(r,g)=>x(l=>({...l,[r]:g})),j=r=>t("notice",r),p=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function m(r,g=0){return e.jsx("div",{className:"rail",children:e.jsx("span",{style:{width:r+"%",background:p[g%p.length]}})})}function n(r,g=!1){let l=i[r]??g;return e.jsx("button",{type:"button",role:"switch","aria-checked":l,"aria-label":r,className:"toggle",onClick:()=>t(r,!l)})}function d(r,g="tab"){return e.jsx("div",{className:"row wrap",style:{gap:2},children:r.split("|").map((l,u)=>e.jsx("button",{"aria-pressed":(i[g]||0)===u,className:(i[g]||0)===u?"active":"ghost",onClick:()=>t(g,u),children:l},l))})}function o(r){return e.jsx("div",{className:"grid",style:{"--unit":"110px"},children:r.split("|").map((g,l)=>{let[u,y,b]=g.split(":");return e.jsxs("div",{className:"box",children:[e.jsx("small",{children:u}),e.jsxs("div",{className:"row wrap",children:[e.jsx("h2",{children:y}),e.jsx("small",{style:{color:b?.startsWith("-")?"var(--red)":"var(--green)"},children:b})]})]},u)})})}i.selected;const C=i.tab||0;return e.jsxs("div",{className:"workspace-settings-subscription",children:[e.jsx("style",{children:`.workspace-settings-subscription{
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
}[data-theme=light] .workspace-settings-subscription{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:r=>{r.key==="Escape"&&x(g=>({...g,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(i.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>t("compact",!(i.compact??!1)),children:[e.jsx(A,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Settings ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:i.navSearch||"",onChange:r=>t("navSearch",r.target.value)}),"#Personal|Profile|Preferences|Notifications|Privacy|#Workspace|General|Members|Models|Security|Billing".split("|").map((r,g)=>{const l=[M,H,I,W,P,_,D][g%7];return r.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:r.slice(1)},r):r.toLowerCase().includes((i.navSearch||"").toLowerCase())?e.jsxs("button",{title:r,className:(i.nav||"Billing")===r?"active":"ghost",onClick:()=>t("nav",r==="Billing"?null:r),children:[e.jsx(l,{size:14}),e.jsx("span",{children:r})]},r):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>t("nav","Alex Morgan"),children:[e.jsx(L,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsx("section",{className:"body ",children:e.jsxs("div",{className:"center stack",children:[e.jsx("h1",{children:"Billing"}),e.jsx("small",{children:"See your plan, what you pay and what you’ve used."}),e.jsxs("div",{className:"box stack",children:[e.jsxs("div",{className:"between",children:[e.jsxs("div",{children:[e.jsxs("h2",{children:[i.plan||"Pro"," plan"]}),e.jsx("small",{children:"6 members · monthly billing"})]}),e.jsxs("div",{children:["Upcoming bill",e.jsxs("h1",{children:["USD"," ",{Pro:49,Team:69,Business:89,Free:0}[i.plan||"Pro"]*6]})]})]}),o("Seats:6 / 10|Credits:34,990|Storage:12.8 GB|Agent runs:2,310"),m(72)]}),e.jsxs("div",{className:"between",children:[e.jsx("h3",{children:"Plans & add-ons"}),d("Monthly|Yearly −20%")]}),e.jsx("div",{className:"grid",children:["Team","Business"].map((r,g)=>e.jsxs("div",{className:"box stack",children:[e.jsx("b",{children:r}),e.jsxs("h1",{children:["USD ",((69+g*20)*(C?.8:1)).toFixed(0)]}),e.jsx("small",{children:"per member per month"}),e.jsx("p",{children:"✓ Shared chat and agents"}),e.jsx("p",{children:"✓ Unlimited meetings"}),e.jsxs("p",{children:["✓ ",g?"Enterprise sign-on":"Team workspaces"]}),e.jsx("button",{className:"primary",onClick:()=>t("plan",r),children:i.plan===r?"Current plan":"Choose "+r})]},r))}),e.jsxs("div",{className:"between",children:["Extra storage ",n("Extra storage")]}),e.jsx("h3",{children:"Billing address"}),e.jsx("input",{"aria-label":"Address",placeholder:"Company address"}),e.jsx("h3",{children:"Invoices"}),e.jsx("button",{onClick:()=>j("November · Paid · $294"),children:"November 2026"}),e.jsx("button",{onClick:()=>t("plan","Free"),children:"Cancel plan"})]})}),i.nav&&e.jsx("div",{className:"pop",onClick:()=>t("nav",null),children:e.jsxs("div",{className:"box stack",onClick:r=>r.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:i.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>t("nav",null),children:e.jsx(w,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Settings ·"," ",i.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>x({}),children:"Return to Billing"})]})}),i.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>j(null),children:[i.notice,e.jsx(w,{size:12})]})]})]})}z("f",Object.freeze(Object.defineProperty({__proto__:null,default:B},Symbol.toStringTag,{value:"Module"})))})}}));
