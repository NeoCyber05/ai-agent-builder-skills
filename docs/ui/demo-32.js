System.register(["./runtime.js"],(function(C,G){"use strict";var N,e,b,z,S,A,M,P,W,H,I,D;return{setters:[j=>{N=j.r,e=j.j,b=j.X,z=j.g,S=j.L,A=j.I,M=j.h,P=j.F,W=j.U,H=j.S,I=j.C,D=j.i}],execute:(function(){function j(){const[i,x]=N.useState({}),s=(t,l)=>x(h=>({...h,[t]:l})),v=t=>s("notice",t),p=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function c(t,l=0){return e.jsx("span",{className:"tag",style:{color:p[l%p.length]},children:t})}function a(t,l=!1){let h=i[t]??l;return e.jsx("button",{type:"button",role:"switch","aria-checked":h,"aria-label":t,className:"toggle",onClick:()=>s(t,!h)})}function r(t,l="tab"){return e.jsx("div",{className:"row wrap",style:{gap:2},children:t.split("|").map((h,u)=>e.jsx("button",{"aria-pressed":(i[l]||0)===u,className:(i[l]||0)===u?"active":"ghost",onClick:()=>s(l,u),children:h},h))})}function o(t=22,l=0,h=80){return e.jsx("div",{className:"row",style:{height:h,alignItems:"end",gap:4},children:Array.from({length:t},(u,k)=>e.jsx("div",{className:"fill",style:{height:12+Math.abs(Math.sin(k*35+4)*50)+k*27/t+"%",background:p[l],opacity:k<t/2?.35:.85,borderRadius:2}},k))})}i.selected;const y=i.tab||0,d=["What's your company's website?","What's your company called?","How should your assistant sound?","Your assistant is ready"],n=i.step??3,m=i[0]||["northwind.com"],g=i[1]||["Northwind","Northwind Co."],w=n?g:m,f=i.name??(g[0]||"")+" Assistant",F=["Friendly","Neutral","Formal"];return e.jsxs("div",{className:"workspace-onboarding-ready",children:[e.jsx("style",{children:`.workspace-onboarding-ready{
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
& .body{background:var(--back)}
 & .preview{display:grid;grid-template-columns:27% 1fr;border-radius:18px;overflow:hidden;background:var(--page);border:1px solid var(--line);min-height:475px;box-shadow:0 20px 64px #0002;mask-image:linear-gradient(#000 75%,transparent)}
 & .mock-nav{display:flex;flex-direction:column;gap:19px;padding:22px 14px;background:var(--back);border-right:1px solid var(--line)}
 & .mock-nav small:first-of-type{color:var(--ink);background:var(--high);padding:7px;border-radius:5px}
 & .mock-content{padding:24px 18px}
 & .mock-chart{filter:grayscale(.75);opacity:.5}
 & .mock-bars{height:83px;background:repeating-linear-gradient(0deg,var(--line) 0 5px,transparent 5px 23px);opacity:.45;margin-top:15px}
 & .stepmarks{display:flex;gap:4px;align-self:center;margin-bottom:14px}
 & .stepmarks span{background:var(--line);width:19px;height:4px;border-radius:4px}
 & .stepmarks span.past{background:var(--ink)}
 & .body>.grid{gap:5cqw;grid-template-columns:1fr 1.1fr!important}
 & .body form{box-shadow:-22px 0 57px #3c7de023,24px 0 57px #a647ab20;border:1px solid var(--line);margin-top:12px}
 & .body button.primary{padding:10px 12px;margin-top:9px}
 @container(max-width:755px){& .body>.grid{grid-template-columns:1fr!important}& .mock-nav{display:none}& .preview{grid-template-columns:1fr;min-height:340px}}
 }[data-theme=light] .workspace-onboarding-ready{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:t=>{t.key==="Escape"&&x(l=>({...l,dialog:null,notice:null,nav:null}))},children:[e.jsxs("section",{className:"body ",children:[e.jsxs("div",{className:"bar",children:[e.jsx("button",{onClick:()=>s("step",Math.max(n-1,0)),children:"← Back"}),e.jsx("small",{children:"Logged in as alex@example.com"})]}),e.jsxs("div",{className:"grid",style:{"--unit":"355px",minHeight:"87%",alignItems:"center"},children:[e.jsxs("div",{className:"stack",style:{width:"min(100%,350px)",margin:"auto"},children:[e.jsx("div",{className:"stepmarks",children:[0,1,2,3].map(t=>e.jsx("span",{className:t<=n?"past":""},t))}),e.jsx("h1",{style:{textAlign:"center"},children:d[n]}),n<2?e.jsxs(e.Fragment,{children:[e.jsx("small",{style:{textAlign:"center"},children:n?"Add short forms, too.":"Your assistant learns from your sources."}),e.jsxs("form",{className:"row box",onSubmit:t=>{t.preventDefault(),i.input?.trim()&&(s(n,[...w,i.input]),s("input",""))},children:[e.jsx("input",{className:"fill",value:i.input||"",onChange:t=>s("input",t.target.value),placeholder:n?"Add a short form":"Add another domain"}),e.jsx("button",{"aria-label":"Add",type:"submit",children:"+"})]}),e.jsx("div",{className:"row wrap",children:w.map((t,l)=>e.jsxs("button",{onClick:()=>s(n,w.filter((h,u)=>l!==u)),children:[t," ×"]},l))})]}):n===2?e.jsxs(e.Fragment,{children:[e.jsx("label",{children:"Name"}),e.jsx("input",{value:f,onChange:t=>s("name",t.target.value)}),"Tone ",r("Friendly|Neutral|Formal")," Reply length"," ",r("Short|Balanced|Detailed","length"),e.jsxs("div",{className:"between",children:["Hand over to a person ",a("handover",!0)]}),i.handover!==!1&&e.jsx("input",{value:i.email??"support@northwind.com",onChange:t=>s("email",t.target.value)})]}):["Learns from","Name","Voice","Hands over to"].map((t,l)=>e.jsxs("div",{className:"between",children:[t,e.jsx("b",{children:[m[0],f,F[y],i.handover===!1?"Off":i.email??"support@northwind.com"][l]}),e.jsx("button",{onClick:()=>s("step",l?2:0),children:"Edit"})]},t)),e.jsxs("button",{className:"primary",disabled:n<2&&!w.length,onClick:()=>n===3?s("live",!0):s("step",n+1),children:[n===3?"Open dashboard":"Continue"," →"]})]}),e.jsxs("div",{className:"preview",children:[e.jsxs("div",{className:"mock-nav",children:[e.jsxs("b",{children:["◈　",g[0]]}),["Overview","Chats","Knowledge","Reports","Settings"].map(t=>e.jsx("small",{children:t},t)),e.jsx("div",{className:"mock-bars"})]}),e.jsxs("div",{className:"mock-content stack",children:[e.jsxs("div",{className:"between",children:[e.jsx("b",{children:n===0?"Knowledge":n===2?"Test chat":"Overview"}),c(i.live?"Live":"Preview",i.live?2:0)]}),n===0&&e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"mock-chart",children:o(15,0)}),e.jsx("h3",{children:"Sources"}),e.jsx("div",{className:"list",children:m.map((t,l)=>e.jsxs("div",{className:"item",children:[e.jsxs("b",{className:"fill",children:["◎　",t]}),c("Learning")]},l))}),e.jsx("div",{className:"mock-bars"})]}),n===3&&e.jsxs("div",{className:"row",children:[e.jsxs("div",{className:"box fill",children:[e.jsx("small",{children:"Knowledge"}),e.jsxs("h2",{children:[m.length," sources"]})]}),e.jsxs("div",{className:"box fill",children:[e.jsx("small",{children:"Conversations"}),e.jsx("h2",{children:"0"})]})]}),n!==0&&n!==2&&e.jsx("h3",{children:"Your assistant"}),n===2&&e.jsx("div",{className:"box soft",style:{alignSelf:"end"},children:"Can I change my plan mid-month?"}),e.jsxs("div",{className:"box stack",children:[e.jsxs("div",{className:"row",children:[e.jsx("span",{className:"mark",style:{background:"#396dec",color:"white"},children:"✦"}),e.jsx("b",{children:f})]}),n===2?e.jsxs("p",{children:[["Absolutely!","Yes.","Certainly."][y]," You can switch plans at any time."," ",i.length!==0&&"We’ll prorate the difference.",i.length===2&&" Open Billing and select your new plan to confirm."]}):e.jsxs("p",{children:[["Hi!","Hello.","Welcome."][y]," I’m ",f,". Ask me about ",g[0],", products, plans or your account."]}),n===2&&i.handover!==!1&&e.jsxs("small",{children:["Need help? ",i.email??"support@northwind.com"]}),n===1&&e.jsx("div",{className:"row wrap",children:g.slice(1).map((t,l)=>e.jsx("span",{children:c(t)},l))})]}),n!==0&&e.jsxs(e.Fragment,{children:[e.jsx("h3",{children:"Conversations"}),e.jsx("div",{className:"mock-chart",children:o(18,0,110)}),e.jsx("div",{className:"mock-bars"})]})]})]})]})]}),i.nav&&e.jsx("div",{className:"pop",onClick:()=>s("nav",null),children:e.jsxs("div",{className:"box stack",onClick:t=>t.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:i.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>s("nav",null),children:e.jsx(b,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Acme ·"," ",i.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>x({}),children:"Return to Ready"})]})}),i.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>v(null),children:[i.notice,e.jsx(b,{size:12})]})]})]})}C("o",Object.freeze(Object.defineProperty({__proto__:null,default:j},Symbol.toStringTag,{value:"Module"})));function T(){const[i,x]=N.useState({}),s=(t,l)=>x(h=>({...h,[t]:l})),v=t=>s("notice",t),p=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function c(t,l=0){return e.jsx("span",{className:"tag",style:{color:p[l%p.length]},children:t})}function a(t,l=!1){let h=i[t]??l;return e.jsx("button",{type:"button",role:"switch","aria-checked":h,"aria-label":t,className:"toggle",onClick:()=>s(t,!h)})}function r(t,l="tab"){return e.jsx("div",{className:"row wrap",style:{gap:2},children:t.split("|").map((h,u)=>e.jsx("button",{"aria-pressed":(i[l]||0)===u,className:(i[l]||0)===u?"active":"ghost",onClick:()=>s(l,u),children:h},h))})}function o(t=22,l=0,h=80){return e.jsx("div",{className:"row",style:{height:h,alignItems:"end",gap:4},children:Array.from({length:t},(u,k)=>e.jsx("div",{className:"fill",style:{height:12+Math.abs(Math.sin(k*35+4)*50)+k*27/t+"%",background:p[l],opacity:k<t/2?.35:.85,borderRadius:2}},k))})}i.selected;const y=i.tab||0,d=["What's your company's website?","What's your company called?","How should your assistant sound?","Your assistant is ready"],n=i.step??2,m=i[0]||["northwind.com"],g=i[1]||["Northwind","Northwind Co."],w=n?g:m,f=i.name??(g[0]||"")+" Assistant",F=["Friendly","Neutral","Formal"];return e.jsxs("div",{className:"workspace-onboarding-tone",children:[e.jsx("style",{children:`.workspace-onboarding-tone{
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
& .body{background:var(--back)}
 & .preview{display:grid;grid-template-columns:27% 1fr;border-radius:18px;overflow:hidden;background:var(--page);border:1px solid var(--line);min-height:475px;box-shadow:0 20px 64px #0002;mask-image:linear-gradient(#000 75%,transparent)}
 & .mock-nav{display:flex;flex-direction:column;gap:19px;padding:22px 14px;background:var(--back);border-right:1px solid var(--line)}
 & .mock-nav small:first-of-type{color:var(--ink);background:var(--high);padding:7px;border-radius:5px}
 & .mock-content{padding:24px 18px}
 & .mock-chart{filter:grayscale(.75);opacity:.5}
 & .mock-bars{height:83px;background:repeating-linear-gradient(0deg,var(--line) 0 5px,transparent 5px 23px);opacity:.45;margin-top:15px}
 & .stepmarks{display:flex;gap:4px;align-self:center;margin-bottom:14px}
 & .stepmarks span{background:var(--line);width:19px;height:4px;border-radius:4px}
 & .stepmarks span.past{background:var(--ink)}
 & .body>.grid{gap:5cqw;grid-template-columns:1fr 1.1fr!important}
 & .body form{box-shadow:-22px 0 57px #3c7de023,24px 0 57px #a647ab20;border:1px solid var(--line);margin-top:12px}
 & .body button.primary{padding:10px 12px;margin-top:9px}
 @container(max-width:755px){& .body>.grid{grid-template-columns:1fr!important}& .mock-nav{display:none}& .preview{grid-template-columns:1fr;min-height:340px}}
 }[data-theme=light] .workspace-onboarding-tone{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:t=>{t.key==="Escape"&&x(l=>({...l,dialog:null,notice:null,nav:null}))},children:[e.jsxs("section",{className:"body ",children:[e.jsxs("div",{className:"bar",children:[e.jsx("button",{onClick:()=>s("step",Math.max(n-1,0)),children:"← Back"}),e.jsx("small",{children:"Logged in as alex@example.com"})]}),e.jsxs("div",{className:"grid",style:{"--unit":"355px",minHeight:"87%",alignItems:"center"},children:[e.jsxs("div",{className:"stack",style:{width:"min(100%,350px)",margin:"auto"},children:[e.jsx("div",{className:"stepmarks",children:[0,1,2,3].map(t=>e.jsx("span",{className:t<=n?"past":""},t))}),e.jsx("h1",{style:{textAlign:"center"},children:d[n]}),n<2?e.jsxs(e.Fragment,{children:[e.jsx("small",{style:{textAlign:"center"},children:n?"Add short forms, too.":"Your assistant learns from your sources."}),e.jsxs("form",{className:"row box",onSubmit:t=>{t.preventDefault(),i.input?.trim()&&(s(n,[...w,i.input]),s("input",""))},children:[e.jsx("input",{className:"fill",value:i.input||"",onChange:t=>s("input",t.target.value),placeholder:n?"Add a short form":"Add another domain"}),e.jsx("button",{"aria-label":"Add",type:"submit",children:"+"})]}),e.jsx("div",{className:"row wrap",children:w.map((t,l)=>e.jsxs("button",{onClick:()=>s(n,w.filter((h,u)=>l!==u)),children:[t," ×"]},l))})]}):n===2?e.jsxs(e.Fragment,{children:[e.jsx("label",{children:"Name"}),e.jsx("input",{value:f,onChange:t=>s("name",t.target.value)}),"Tone ",r("Friendly|Neutral|Formal")," Reply length"," ",r("Short|Balanced|Detailed","length"),e.jsxs("div",{className:"between",children:["Hand over to a person ",a("handover",!0)]}),i.handover!==!1&&e.jsx("input",{value:i.email??"support@northwind.com",onChange:t=>s("email",t.target.value)})]}):["Learns from","Name","Voice","Hands over to"].map((t,l)=>e.jsxs("div",{className:"between",children:[t,e.jsx("b",{children:[m[0],f,F[y],i.handover===!1?"Off":i.email??"support@northwind.com"][l]}),e.jsx("button",{onClick:()=>s("step",l?2:0),children:"Edit"})]},t)),e.jsxs("button",{className:"primary",disabled:n<2&&!w.length,onClick:()=>n===3?s("live",!0):s("step",n+1),children:[n===3?"Open dashboard":"Continue"," →"]})]}),e.jsxs("div",{className:"preview",children:[e.jsxs("div",{className:"mock-nav",children:[e.jsxs("b",{children:["◈　",g[0]]}),["Overview","Chats","Knowledge","Reports","Settings"].map(t=>e.jsx("small",{children:t},t)),e.jsx("div",{className:"mock-bars"})]}),e.jsxs("div",{className:"mock-content stack",children:[e.jsxs("div",{className:"between",children:[e.jsx("b",{children:n===0?"Knowledge":n===2?"Test chat":"Overview"}),c(i.live?"Live":"Preview",i.live?2:0)]}),n===0&&e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"mock-chart",children:o(15,0)}),e.jsx("h3",{children:"Sources"}),e.jsx("div",{className:"list",children:m.map((t,l)=>e.jsxs("div",{className:"item",children:[e.jsxs("b",{className:"fill",children:["◎　",t]}),c("Learning")]},l))}),e.jsx("div",{className:"mock-bars"})]}),n===3&&e.jsxs("div",{className:"row",children:[e.jsxs("div",{className:"box fill",children:[e.jsx("small",{children:"Knowledge"}),e.jsxs("h2",{children:[m.length," sources"]})]}),e.jsxs("div",{className:"box fill",children:[e.jsx("small",{children:"Conversations"}),e.jsx("h2",{children:"0"})]})]}),n!==0&&n!==2&&e.jsx("h3",{children:"Your assistant"}),n===2&&e.jsx("div",{className:"box soft",style:{alignSelf:"end"},children:"Can I change my plan mid-month?"}),e.jsxs("div",{className:"box stack",children:[e.jsxs("div",{className:"row",children:[e.jsx("span",{className:"mark",style:{background:"#396dec",color:"white"},children:"✦"}),e.jsx("b",{children:f})]}),n===2?e.jsxs("p",{children:[["Absolutely!","Yes.","Certainly."][y]," You can switch plans at any time."," ",i.length!==0&&"We’ll prorate the difference.",i.length===2&&" Open Billing and select your new plan to confirm."]}):e.jsxs("p",{children:[["Hi!","Hello.","Welcome."][y]," I’m ",f,". Ask me about ",g[0],", products, plans or your account."]}),n===2&&i.handover!==!1&&e.jsxs("small",{children:["Need help? ",i.email??"support@northwind.com"]}),n===1&&e.jsx("div",{className:"row wrap",children:g.slice(1).map((t,l)=>e.jsx("span",{children:c(t)},l))})]}),n!==0&&e.jsxs(e.Fragment,{children:[e.jsx("h3",{children:"Conversations"}),e.jsx("div",{className:"mock-chart",children:o(18,0,110)}),e.jsx("div",{className:"mock-bars"})]})]})]})]})]}),i.nav&&e.jsx("div",{className:"pop",onClick:()=>s("nav",null),children:e.jsxs("div",{className:"box stack",onClick:t=>t.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:i.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>s("nav",null),children:e.jsx(b,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Acme ·"," ",i.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>x({}),children:"Return to Tone"})]})}),i.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>v(null),children:[i.notice,e.jsx(b,{size:12})]})]})]})}C("a",Object.freeze(Object.defineProperty({__proto__:null,default:T},Symbol.toStringTag,{value:"Module"})));function L(){const[i,x]=N.useState({}),s=(t,l)=>x(h=>({...h,[t]:l})),v=t=>s("notice",t),p=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function c(t,l=0){return e.jsx("span",{className:"tag",style:{color:p[l%p.length]},children:t})}function a(t,l=!1){let h=i[t]??l;return e.jsx("button",{type:"button",role:"switch","aria-checked":h,"aria-label":t,className:"toggle",onClick:()=>s(t,!h)})}function r(t,l="tab"){return e.jsx("div",{className:"row wrap",style:{gap:2},children:t.split("|").map((h,u)=>e.jsx("button",{"aria-pressed":(i[l]||0)===u,className:(i[l]||0)===u?"active":"ghost",onClick:()=>s(l,u),children:h},h))})}function o(t=22,l=0,h=80){return e.jsx("div",{className:"row",style:{height:h,alignItems:"end",gap:4},children:Array.from({length:t},(u,k)=>e.jsx("div",{className:"fill",style:{height:12+Math.abs(Math.sin(k*35+4)*50)+k*27/t+"%",background:p[l],opacity:k<t/2?.35:.85,borderRadius:2}},k))})}i.selected;const y=i.tab||0,d=["What's your company's website?","What's your company called?","How should your assistant sound?","Your assistant is ready"],n=i.step??0,m=i[0]||["northwind.com"],g=i[1]||["Northwind","Northwind Co."],w=n?g:m,f=i.name??(g[0]||"")+" Assistant",F=["Friendly","Neutral","Formal"];return e.jsxs("div",{className:"workspace-onboarding-website",children:[e.jsx("style",{children:`.workspace-onboarding-website{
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
& .body{background:var(--back)}
 & .preview{display:grid;grid-template-columns:27% 1fr;border-radius:18px;overflow:hidden;background:var(--page);border:1px solid var(--line);min-height:475px;box-shadow:0 20px 64px #0002;mask-image:linear-gradient(#000 75%,transparent)}
 & .mock-nav{display:flex;flex-direction:column;gap:19px;padding:22px 14px;background:var(--back);border-right:1px solid var(--line)}
 & .mock-nav small:first-of-type{color:var(--ink);background:var(--high);padding:7px;border-radius:5px}
 & .mock-content{padding:24px 18px}
 & .mock-chart{filter:grayscale(.75);opacity:.5}
 & .mock-bars{height:83px;background:repeating-linear-gradient(0deg,var(--line) 0 5px,transparent 5px 23px);opacity:.45;margin-top:15px}
 & .stepmarks{display:flex;gap:4px;align-self:center;margin-bottom:14px}
 & .stepmarks span{background:var(--line);width:19px;height:4px;border-radius:4px}
 & .stepmarks span.past{background:var(--ink)}
 & .body>.grid{gap:5cqw;grid-template-columns:1fr 1.1fr!important}
 & .body form{box-shadow:-22px 0 57px #3c7de023,24px 0 57px #a647ab20;border:1px solid var(--line);margin-top:12px}
 & .body button.primary{padding:10px 12px;margin-top:9px}
 @container(max-width:755px){& .body>.grid{grid-template-columns:1fr!important}& .mock-nav{display:none}& .preview{grid-template-columns:1fr;min-height:340px}}
 }[data-theme=light] .workspace-onboarding-website{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:t=>{t.key==="Escape"&&x(l=>({...l,dialog:null,notice:null,nav:null}))},children:[e.jsxs("section",{className:"body ",children:[e.jsxs("div",{className:"bar",children:[e.jsx("button",{onClick:()=>s("step",Math.max(n-1,0)),children:"← Back"}),e.jsx("small",{children:"Logged in as alex@example.com"})]}),e.jsxs("div",{className:"grid",style:{"--unit":"355px",minHeight:"87%",alignItems:"center"},children:[e.jsxs("div",{className:"stack",style:{width:"min(100%,350px)",margin:"auto"},children:[e.jsx("div",{className:"stepmarks",children:[0,1,2,3].map(t=>e.jsx("span",{className:t<=n?"past":""},t))}),e.jsx("h1",{style:{textAlign:"center"},children:d[n]}),n<2?e.jsxs(e.Fragment,{children:[e.jsx("small",{style:{textAlign:"center"},children:n?"Add short forms, too.":"Your assistant learns from your sources."}),e.jsxs("form",{className:"row box",onSubmit:t=>{t.preventDefault(),i.input?.trim()&&(s(n,[...w,i.input]),s("input",""))},children:[e.jsx("input",{className:"fill",value:i.input||"",onChange:t=>s("input",t.target.value),placeholder:n?"Add a short form":"Add another domain"}),e.jsx("button",{"aria-label":"Add",type:"submit",children:"+"})]}),e.jsx("div",{className:"row wrap",children:w.map((t,l)=>e.jsxs("button",{onClick:()=>s(n,w.filter((h,u)=>l!==u)),children:[t," ×"]},l))})]}):n===2?e.jsxs(e.Fragment,{children:[e.jsx("label",{children:"Name"}),e.jsx("input",{value:f,onChange:t=>s("name",t.target.value)}),"Tone ",r("Friendly|Neutral|Formal")," Reply length"," ",r("Short|Balanced|Detailed","length"),e.jsxs("div",{className:"between",children:["Hand over to a person ",a("handover",!0)]}),i.handover!==!1&&e.jsx("input",{value:i.email??"support@northwind.com",onChange:t=>s("email",t.target.value)})]}):["Learns from","Name","Voice","Hands over to"].map((t,l)=>e.jsxs("div",{className:"between",children:[t,e.jsx("b",{children:[m[0],f,F[y],i.handover===!1?"Off":i.email??"support@northwind.com"][l]}),e.jsx("button",{onClick:()=>s("step",l?2:0),children:"Edit"})]},t)),e.jsxs("button",{className:"primary",disabled:n<2&&!w.length,onClick:()=>n===3?s("live",!0):s("step",n+1),children:[n===3?"Open dashboard":"Continue"," →"]})]}),e.jsxs("div",{className:"preview",children:[e.jsxs("div",{className:"mock-nav",children:[e.jsxs("b",{children:["◈　",g[0]]}),["Overview","Chats","Knowledge","Reports","Settings"].map(t=>e.jsx("small",{children:t},t)),e.jsx("div",{className:"mock-bars"})]}),e.jsxs("div",{className:"mock-content stack",children:[e.jsxs("div",{className:"between",children:[e.jsx("b",{children:n===0?"Knowledge":n===2?"Test chat":"Overview"}),c(i.live?"Live":"Preview",i.live?2:0)]}),n===0&&e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"mock-chart",children:o(15,0)}),e.jsx("h3",{children:"Sources"}),e.jsx("div",{className:"list",children:m.map((t,l)=>e.jsxs("div",{className:"item",children:[e.jsxs("b",{className:"fill",children:["◎　",t]}),c("Learning")]},l))}),e.jsx("div",{className:"mock-bars"})]}),n===3&&e.jsxs("div",{className:"row",children:[e.jsxs("div",{className:"box fill",children:[e.jsx("small",{children:"Knowledge"}),e.jsxs("h2",{children:[m.length," sources"]})]}),e.jsxs("div",{className:"box fill",children:[e.jsx("small",{children:"Conversations"}),e.jsx("h2",{children:"0"})]})]}),n!==0&&n!==2&&e.jsx("h3",{children:"Your assistant"}),n===2&&e.jsx("div",{className:"box soft",style:{alignSelf:"end"},children:"Can I change my plan mid-month?"}),e.jsxs("div",{className:"box stack",children:[e.jsxs("div",{className:"row",children:[e.jsx("span",{className:"mark",style:{background:"#396dec",color:"white"},children:"✦"}),e.jsx("b",{children:f})]}),n===2?e.jsxs("p",{children:[["Absolutely!","Yes.","Certainly."][y]," You can switch plans at any time."," ",i.length!==0&&"We’ll prorate the difference.",i.length===2&&" Open Billing and select your new plan to confirm."]}):e.jsxs("p",{children:[["Hi!","Hello.","Welcome."][y]," I’m ",f,". Ask me about ",g[0],", products, plans or your account."]}),n===2&&i.handover!==!1&&e.jsxs("small",{children:["Need help? ",i.email??"support@northwind.com"]}),n===1&&e.jsx("div",{className:"row wrap",children:g.slice(1).map((t,l)=>e.jsx("span",{children:c(t)},l))})]}),n!==0&&e.jsxs(e.Fragment,{children:[e.jsx("h3",{children:"Conversations"}),e.jsx("div",{className:"mock-chart",children:o(18,0,110)}),e.jsx("div",{className:"mock-bars"})]})]})]})]})]}),i.nav&&e.jsx("div",{className:"pop",onClick:()=>s("nav",null),children:e.jsxs("div",{className:"box stack",onClick:t=>t.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:i.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>s("nav",null),children:e.jsx(b,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Acme ·"," ",i.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>x({}),children:"Return to Website"})]})}),i.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>v(null),children:[i.notice,e.jsx(b,{size:12})]})]})]})}C("b",Object.freeze(Object.defineProperty({__proto__:null,default:L},Symbol.toStringTag,{value:"Module"})));function O(){const[i,x]=N.useState({}),s=(a,r)=>x(o=>({...o,[a]:r})),v=a=>s("notice",a),p=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function c(a,r=0){const o=p[r%p.length];return e.jsx("span",{"aria-hidden":!0,className:"mark",style:{color:o,background:o+"21"},children:a.slice(0,1).toUpperCase()})}return i.selected,i.tab,e.jsxs("div",{className:"workspace-settings-general",children:[e.jsx("style",{children:`.workspace-settings-general{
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
}[data-theme=light] .workspace-settings-general{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:a=>{a.key==="Escape"&&x(r=>({...r,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(i.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>s("compact",!(i.compact??!1)),children:[e.jsx(z,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Settings ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:i.navSearch||"",onChange:a=>s("navSearch",a.target.value)}),"#Personal|Profile|Preferences|Notifications|Privacy|#Workspace|General|Members|Models|Security|Billing".split("|").map((a,r)=>{const o=[S,A,M,P,W,H,I][r%7];return a.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:a.slice(1)},a):a.toLowerCase().includes((i.navSearch||"").toLowerCase())?e.jsxs("button",{title:a,className:(i.nav||"General")===a?"active":"ghost",onClick:()=>s("nav",a==="General"?null:a),children:[e.jsx(o,{size:14}),e.jsx("span",{children:a})]},a):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>s("nav","Alex Morgan"),children:[e.jsx(D,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsx("section",{className:"body ",children:e.jsxs("div",{className:"center",style:{maxWidth:570},children:[e.jsx("h1",{children:"General"}),e.jsx("small",{children:"Set up the basics of your workspace."}),e.jsx("h3",{}),e.jsxs("div",{className:"list",children:[e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Workspace icon",e.jsx("small",{})]}),e.jsxs("label",{className:"row",children:[i.photo?e.jsx("img",{width:"32",height:"32",alt:"Workspace avatar",src:i.photo}):c("Acme"),e.jsx("span",{className:"tag",children:"Upload"}),e.jsx("input",{hidden:!0,type:"file",accept:"image/*",onChange:a=>{if(a.target.files[0]){const r=new FileReader;r.onload=()=>s("photo",r.result),r.readAsDataURL(a.target.files[0])}}})]})]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Workspace name",e.jsx("small",{children:"Shown in the sidebar and invites"})]}),e.jsx("input",{type:"text",style:{width:"45%"},"aria-label":"Workspace name",value:i["Workspace name"]??"Acme",onChange:a=>s("Workspace name",a.target.value)})]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Workspace URL",e.jsx("small",{children:"Your workspace address"})]}),e.jsx("input",{type:"text",style:{width:"45%"},"aria-label":"Workspace URL",value:i["Workspace URL"]??"app.example.org/acme",onChange:a=>s("Workspace URL",a.target.value)})]})]}),e.jsx("h3",{children:"Company context"}),e.jsx("div",{className:"list",children:e.jsx("div",{className:"item",style:{minHeight:53},children:e.jsx("textarea",{style:{width:"100%"},placeholder:"Describe your company…",rows:5,value:i["Describe your company…"]||"",onChange:a=>s("Describe your company…",a.target.value)})})}),e.jsx("h3",{children:"Danger zone"}),e.jsx("div",{className:"list",children:e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Delete workspace",e.jsx("small",{children:"All files, chats and agents will be lost."})]}),e.jsx("button",{style:{color:"var(--red)"},onClick:()=>s("confirm","Delete workspace"),children:i["Delete workspace"]?"Done":"Delete workspace"})]})}),i.confirm&&e.jsx("div",{className:"pop",children:e.jsxs("div",{className:"box stack",children:[e.jsxs("h2",{children:[i.confirm,"?"]}),e.jsx("p",{children:"This change applies to the local preview."}),i.confirm==="Delete workspace"&&e.jsx("input",{placeholder:"Type the workspace name",onChange:a=>s("verify",a.target.value)}),e.jsxs("div",{className:"between",children:[e.jsx("button",{onClick:()=>s("confirm",null),children:"Cancel"}),e.jsx("button",{disabled:i.confirm==="Delete workspace"&&i.verify!==(i["Workspace name"]??"Acme"),onClick:()=>{s(i.confirm,!0),s("confirm",null)},children:"Confirm"})]})]})})]})}),i.nav&&e.jsx("div",{className:"pop",onClick:()=>s("nav",null),children:e.jsxs("div",{className:"box stack",onClick:a=>a.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:i.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>s("nav",null),children:e.jsx(b,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Settings ·"," ",i.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>x({}),children:"Return to General"})]})}),i.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>v(null),children:[i.notice,e.jsx(b,{size:12})]})]})]})}C("s",Object.freeze(Object.defineProperty({__proto__:null,default:O},Symbol.toStringTag,{value:"Module"})));function _(){const[i,x]=N.useState({}),s=(a,r)=>x(o=>({...o,[a]:r})),v=a=>s("notice",a);function p(a,r=!1){let o=i[a]??r;return e.jsx("button",{type:"button",role:"switch","aria-checked":o,"aria-label":a,className:"toggle",onClick:()=>s(a,!o)})}function c(a,r){return e.jsx("select",{"aria-label":a,value:i[a]??r.split("|")[0],onChange:o=>s(a,o.target.value),children:r.split("|").map(o=>e.jsx("option",{children:o},o))})}return i.selected,i.tab,e.jsxs("div",{className:"workspace-settings-models",children:[e.jsx("style",{children:`.workspace-settings-models{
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
}[data-theme=light] .workspace-settings-models{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:a=>{a.key==="Escape"&&x(r=>({...r,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(i.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>s("compact",!(i.compact??!1)),children:[e.jsx(z,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Settings ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:i.navSearch||"",onChange:a=>s("navSearch",a.target.value)}),"#Personal|Profile|Preferences|Notifications|Privacy|#Workspace|General|Members|Models|Security|Billing".split("|").map((a,r)=>{const o=[S,A,M,P,W,H,I][r%7];return a.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:a.slice(1)},a):a.toLowerCase().includes((i.navSearch||"").toLowerCase())?e.jsxs("button",{title:a,className:(i.nav||"Models")===a?"active":"ghost",onClick:()=>s("nav",a==="Models"?null:a),children:[e.jsx(o,{size:14}),e.jsx("span",{children:a})]},a):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>s("nav","Alex Morgan"),children:[e.jsx(D,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsx("section",{className:"body ",children:e.jsxs("div",{className:"center",style:{maxWidth:570},children:[e.jsx("h1",{children:"Models"}),e.jsx("small",{children:"Choose the models people in your workspace can use."}),e.jsx("h3",{children:"Defaults"}),e.jsxs("div",{className:"list",children:[e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Chat model",e.jsx("small",{children:"Used when you start a new chat"})]}),c("Chat model","Auto|GPT-6|Sonnet 5.5")]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Image model",e.jsx("small",{})]}),c("Image model","GPT Image 2|Auto")]})]}),e.jsx("h3",{children:"Hosted in the EU"}),e.jsxs("div",{className:"list",children:[e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Anthropic · Claude Opus 5.5",e.jsx("small",{})]}),p("Anthropic · Claude Opus 5.5",!0)]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Claude Sonnet 5.5",e.jsx("small",{})]}),p("Claude Sonnet 5.5",!0)]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Claude Haiku 5.5",e.jsx("small",{})]}),p("Claude Haiku 5.5",!0)]})]}),e.jsx("h3",{children:"Hosted in the US"}),e.jsxs("div",{className:"list",children:[e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["OpenAI · GPT-6",e.jsx("small",{})]}),p("OpenAI · GPT-6",!0)]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Google · Gemini 3 Pro",e.jsx("small",{})]}),p("Google · Gemini 3 Pro",!1)]})]}),e.jsx("h3",{children:"Custom endpoint"}),e.jsxs("div",{className:"list",children:[e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Endpoint URL",e.jsx("small",{})]}),e.jsx("input",{type:"text",style:{width:"45%"},"aria-label":"Endpoint URL",value:i["Endpoint URL"]??"https://",onChange:a=>s("Endpoint URL",a.target.value)})]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["API key",e.jsx("small",{})]}),e.jsx("input",{type:"password",style:{width:"45%"},"aria-label":"API key",value:i["API key"]??"",onChange:a=>s("API key",a.target.value)})]})]}),i.confirm&&e.jsx("div",{className:"pop",children:e.jsxs("div",{className:"box stack",children:[e.jsxs("h2",{children:[i.confirm,"?"]}),e.jsx("p",{children:"This change applies to the local preview."}),i.confirm==="Delete workspace"&&e.jsx("input",{placeholder:"Type the workspace name",onChange:a=>s("verify",a.target.value)}),e.jsxs("div",{className:"between",children:[e.jsx("button",{onClick:()=>s("confirm",null),children:"Cancel"}),e.jsx("button",{disabled:i.confirm==="Delete workspace"&&i.verify!==(i["Workspace name"]??"Acme"),onClick:()=>{s(i.confirm,!0),s("confirm",null)},children:"Confirm"})]})]})})]})}),i.nav&&e.jsx("div",{className:"pop",onClick:()=>s("nav",null),children:e.jsxs("div",{className:"box stack",onClick:a=>a.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:i.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>s("nav",null),children:e.jsx(b,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Settings ·"," ",i.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>x({}),children:"Return to Models"})]})}),i.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>v(null),children:[i.notice,e.jsx(b,{size:12})]})]})]})}C("c",Object.freeze(Object.defineProperty({__proto__:null,default:_},Symbol.toStringTag,{value:"Module"})));function E(){const[i,x]=N.useState({}),s=(a,r)=>x(o=>({...o,[a]:r})),v=a=>s("notice",a);function p(a,r=!1){let o=i[a]??r;return e.jsx("button",{type:"button",role:"switch","aria-checked":o,"aria-label":a,className:"toggle",onClick:()=>s(a,!o)})}function c(a,r){return e.jsx("select",{"aria-label":a,value:i[a]??r.split("|")[0],onChange:o=>s(a,o.target.value),children:r.split("|").map(o=>e.jsx("option",{children:o},o))})}return i.selected,i.tab,e.jsxs("div",{className:"workspace-settings-notifications",children:[e.jsx("style",{children:`.workspace-settings-notifications{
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
}[data-theme=light] .workspace-settings-notifications{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:a=>{a.key==="Escape"&&x(r=>({...r,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(i.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>s("compact",!(i.compact??!1)),children:[e.jsx(z,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Settings ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:i.navSearch||"",onChange:a=>s("navSearch",a.target.value)}),"#Personal|Profile|Preferences|Notifications|Privacy|#Workspace|General|Members|Models|Security|Billing".split("|").map((a,r)=>{const o=[S,A,M,P,W,H,I][r%7];return a.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:a.slice(1)},a):a.toLowerCase().includes((i.navSearch||"").toLowerCase())?e.jsxs("button",{title:a,className:(i.nav||"Notifications")===a?"active":"ghost",onClick:()=>s("nav",a==="Notifications"?null:a),children:[e.jsx(o,{size:14}),e.jsx("span",{children:a})]},a):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>s("nav","Alex Morgan"),children:[e.jsx(D,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsx("section",{className:"body ",children:e.jsxs("div",{className:"center",style:{maxWidth:570},children:[e.jsx("h1",{children:"Notifications"}),e.jsx("small",{children:"Choose what you hear about and where."}),e.jsx("h3",{children:"Digest"}),e.jsxs("div",{className:"list",children:[e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Daily digest",e.jsx("small",{children:"Approvals, replies and mentions"})]}),p("Daily digest",!0)]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Send at",e.jsx("small",{})]}),c("Send at","08:00|09:00|12:00|17:00")]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Weekly usage report",e.jsx("small",{})]}),p("Weekly usage report",!1)]})]}),e.jsx("h3",{children:"Notification types"}),e.jsxs("div",{className:"list",children:[e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Mentions",e.jsx("small",{})]}),c("Mentions","Email and mobile|Email|Mobile|Inbox only")]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Replies",e.jsx("small",{})]}),c("Replies","Email and mobile|Email|Mobile|Inbox only")]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Approvals",e.jsx("small",{})]}),c("Approvals","Email and mobile|Email|Mobile|Inbox only")]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Finished runs",e.jsx("small",{})]}),c("Finished runs","Email and mobile|Email|Mobile|Inbox only")]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Failed runs",e.jsx("small",{})]}),c("Failed runs","Email and mobile|Email|Mobile|Inbox only")]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Shared with you",e.jsx("small",{})]}),c("Shared with you","Email and mobile|Email|Mobile|Inbox only")]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Access requests",e.jsx("small",{})]}),c("Access requests","Email and mobile|Email|Mobile|Inbox only")]})]}),e.jsx("h3",{children:"Quiet hours"}),e.jsxs("div",{className:"list",children:[e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Pause at night",e.jsx("small",{})]}),p("Pause at night",!0)]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["From",e.jsx("small",{})]}),c("From","22:00|21:00")]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Until",e.jsx("small",{})]}),c("Until","07:00|08:00")]})]}),i.confirm&&e.jsx("div",{className:"pop",children:e.jsxs("div",{className:"box stack",children:[e.jsxs("h2",{children:[i.confirm,"?"]}),e.jsx("p",{children:"This change applies to the local preview."}),i.confirm==="Delete workspace"&&e.jsx("input",{placeholder:"Type the workspace name",onChange:a=>s("verify",a.target.value)}),e.jsxs("div",{className:"between",children:[e.jsx("button",{onClick:()=>s("confirm",null),children:"Cancel"}),e.jsx("button",{disabled:i.confirm==="Delete workspace"&&i.verify!==(i["Workspace name"]??"Acme"),onClick:()=>{s(i.confirm,!0),s("confirm",null)},children:"Confirm"})]})]})})]})}),i.nav&&e.jsx("div",{className:"pop",onClick:()=>s("nav",null),children:e.jsxs("div",{className:"box stack",onClick:a=>a.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:i.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>s("nav",null),children:e.jsx(b,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Settings ·"," ",i.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>x({}),children:"Return to Notifications"})]})}),i.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>v(null),children:[i.notice,e.jsx(b,{size:12})]})]})]})}C("d",Object.freeze(Object.defineProperty({__proto__:null,default:E},Symbol.toStringTag,{value:"Module"})));function R(){const[i,x]=N.useState({}),s=(a,r)=>x(o=>({...o,[a]:r})),v=a=>s("notice",a);function p(a,r=!1){let o=i[a]??r;return e.jsx("button",{type:"button",role:"switch","aria-checked":o,"aria-label":a,className:"toggle",onClick:()=>s(a,!o)})}function c(a,r){return e.jsx("select",{"aria-label":a,value:i[a]??r.split("|")[0],onChange:o=>s(a,o.target.value),children:r.split("|").map(o=>e.jsx("option",{children:o},o))})}return i.selected,i.tab,e.jsxs("div",{className:"workspace-settings-preferences",children:[e.jsx("style",{children:`.workspace-settings-preferences{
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
}[data-theme=light] .workspace-settings-preferences{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:a=>{a.key==="Escape"&&x(r=>({...r,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(i.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>s("compact",!(i.compact??!1)),children:[e.jsx(z,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Settings ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:i.navSearch||"",onChange:a=>s("navSearch",a.target.value)}),"#Personal|Profile|Preferences|Notifications|Privacy|#Workspace|General|Members|Models|Security|Billing".split("|").map((a,r)=>{const o=[S,A,M,P,W,H,I][r%7];return a.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:a.slice(1)},a):a.toLowerCase().includes((i.navSearch||"").toLowerCase())?e.jsxs("button",{title:a,className:(i.nav||"Preferences")===a?"active":"ghost",onClick:()=>s("nav",a==="Preferences"?null:a),children:[e.jsx(o,{size:14}),e.jsx("span",{children:a})]},a):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>s("nav","Alex Morgan"),children:[e.jsx(D,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsx("section",{className:"body ",children:e.jsxs("div",{className:"center",style:{maxWidth:570},children:[e.jsx("h1",{children:"Preferences"}),e.jsx("small",{children:"Manage your personal preferences."}),e.jsx("h3",{children:"Models"}),e.jsxs("div",{className:"list",children:[e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Default model",e.jsx("small",{})]}),c("Default model","Claude Sonnet 5.5|Auto|GPT-6")]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Image model",e.jsx("small",{})]}),c("Image model","GPT Image 2|Auto")]})]}),e.jsx("h3",{}),e.jsxs("div",{className:"list",children:[e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Language",e.jsx("small",{})]}),c("Language","English|German|Vietnamese")]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Appearance",e.jsx("small",{})]}),c("Appearance","System|Light|Dark")]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Find app actions on its own",e.jsx("small",{})]}),p("Find app actions on its own",!1)]})]}),e.jsx("h3",{children:"Chat tools"}),e.jsxs("div",{className:"grid",children:[e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Web search",e.jsx("small",{})]}),p("Web search",!0)]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Image generation",e.jsx("small",{})]}),p("Image generation",!0)]}),e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Memory",e.jsx("small",{})]}),p("Memory",!1)]})]}),e.jsx("h3",{children:"Custom instructions"}),e.jsx("div",{className:"list",children:e.jsx("div",{className:"item",style:{minHeight:53},children:e.jsx("textarea",{style:{width:"100%"},placeholder:"What should your assistant know?",rows:5,value:i["What should your assistant know?"]||"",onChange:a=>s("What should your assistant know?",a.target.value)})})}),e.jsx("h3",{children:"Memories"}),e.jsx("div",{className:"list",children:e.jsxs("div",{className:"item",style:{minHeight:53},children:[e.jsxs("div",{className:"fill",children:["Forget saved details",e.jsx("small",{})]}),e.jsx("button",{style:{color:"var(--red)"},onClick:()=>s("confirm","Forget saved details"),children:i["Forget saved details"]?"Done":"Forget saved details"})]})}),i.confirm&&e.jsx("div",{className:"pop",children:e.jsxs("div",{className:"box stack",children:[e.jsxs("h2",{children:[i.confirm,"?"]}),e.jsx("p",{children:"This change applies to the local preview."}),i.confirm==="Delete workspace"&&e.jsx("input",{placeholder:"Type the workspace name",onChange:a=>s("verify",a.target.value)}),e.jsxs("div",{className:"between",children:[e.jsx("button",{onClick:()=>s("confirm",null),children:"Cancel"}),e.jsx("button",{disabled:i.confirm==="Delete workspace"&&i.verify!==(i["Workspace name"]??"Acme"),onClick:()=>{s(i.confirm,!0),s("confirm",null)},children:"Confirm"})]})]})})]})}),i.nav&&e.jsx("div",{className:"pop",onClick:()=>s("nav",null),children:e.jsxs("div",{className:"box stack",onClick:a=>a.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:i.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>s("nav",null),children:e.jsx(b,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Settings ·"," ",i.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>x({}),children:"Return to Preferences"})]})}),i.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>v(null),children:[i.notice,e.jsx(b,{size:12})]})]})]})}C("e",Object.freeze(Object.defineProperty({__proto__:null,default:R},Symbol.toStringTag,{value:"Module"})));function q(){const[i,x]=N.useState({}),s=(d,n)=>x(m=>({...m,[d]:n})),v=d=>s("notice",d),p=["#379cfc","#bb7af6","#28b998","#f5a550","#ef6e98","#748aff"];function c(d,n=0){return e.jsx("div",{className:"rail",children:e.jsx("span",{style:{width:d+"%",background:p[n%p.length]}})})}function a(d,n=!1){let m=i[d]??n;return e.jsx("button",{type:"button",role:"switch","aria-checked":m,"aria-label":d,className:"toggle",onClick:()=>s(d,!m)})}function r(d,n="tab"){return e.jsx("div",{className:"row wrap",style:{gap:2},children:d.split("|").map((m,g)=>e.jsx("button",{"aria-pressed":(i[n]||0)===g,className:(i[n]||0)===g?"active":"ghost",onClick:()=>s(n,g),children:m},m))})}function o(d){return e.jsx("div",{className:"grid",style:{"--unit":"110px"},children:d.split("|").map((n,m)=>{let[g,w,f]=n.split(":");return e.jsxs("div",{className:"box",children:[e.jsx("small",{children:g}),e.jsxs("div",{className:"row wrap",children:[e.jsx("h2",{children:w}),e.jsx("small",{style:{color:f?.startsWith("-")?"var(--red)":"var(--green)"},children:f})]})]},g)})})}i.selected;const y=i.tab||0;return e.jsxs("div",{className:"workspace-settings-subscription",children:[e.jsx("style",{children:`.workspace-settings-subscription{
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
}[data-theme=light] .workspace-settings-subscription{color-scheme:light;--back:#f5f5f6;--page:#fff;--tile:#f6f6f8;--high:#eeeef1;--line:#dddde3;--sub:#676770;--ink:#1e1e22;--blue:#136dc9;--green:#178654;--orange:#ad6c0d;--red:#c13526}`}),e.jsxs("div",{className:"frame",onKeyDown:d=>{d.key==="Escape"&&x(n=>({...n,dialog:null,notice:null,nav:null}))},children:[e.jsxs("nav",{className:"side "+(i.compact??!1?"compact":""),children:[e.jsxs("button",{className:"ghost","aria-label":"Toggle sidebar",onClick:()=>s("compact",!(i.compact??!1)),children:[e.jsx(z,{size:14}),e.jsx("span",{style:{color:"var(--ink)"},children:"Settings ⌄"})]}),e.jsx("input",{type:"search","aria-label":"Search navigation",placeholder:"Search…",value:i.navSearch||"",onChange:d=>s("navSearch",d.target.value)}),"#Personal|Profile|Preferences|Notifications|Privacy|#Workspace|General|Members|Models|Security|Billing".split("|").map((d,n)=>{const m=[S,A,M,P,W,H,I][n%7];return d.startsWith("#")?e.jsx("small",{style:{margin:"16px 7px 3px"},children:d.slice(1)},d):d.toLowerCase().includes((i.navSearch||"").toLowerCase())?e.jsxs("button",{title:d,className:(i.nav||"Billing")===d?"active":"ghost",onClick:()=>s("nav",d==="Billing"?null:d),children:[e.jsx(m,{size:14}),e.jsx("span",{children:d})]},d):null}),e.jsx("span",{className:"fill"}),e.jsxs("button",{className:"ghost",onClick:()=>s("nav","Alex Morgan"),children:[e.jsx(D,{size:14}),e.jsx("span",{children:"Alex Morgan"})]})]}),e.jsx("section",{className:"body ",children:e.jsxs("div",{className:"center stack",children:[e.jsx("h1",{children:"Billing"}),e.jsx("small",{children:"See your plan, what you pay and what you’ve used."}),e.jsxs("div",{className:"box stack",children:[e.jsxs("div",{className:"between",children:[e.jsxs("div",{children:[e.jsxs("h2",{children:[i.plan||"Pro"," plan"]}),e.jsx("small",{children:"6 members · monthly billing"})]}),e.jsxs("div",{children:["Upcoming bill",e.jsxs("h1",{children:["USD"," ",{Pro:49,Team:69,Business:89,Free:0}[i.plan||"Pro"]*6]})]})]}),o("Seats:6 / 10|Credits:34,990|Storage:12.8 GB|Agent runs:2,310"),c(72)]}),e.jsxs("div",{className:"between",children:[e.jsx("h3",{children:"Plans & add-ons"}),r("Monthly|Yearly −20%")]}),e.jsx("div",{className:"grid",children:["Team","Business"].map((d,n)=>e.jsxs("div",{className:"box stack",children:[e.jsx("b",{children:d}),e.jsxs("h1",{children:["USD ",((69+n*20)*(y?.8:1)).toFixed(0)]}),e.jsx("small",{children:"per member per month"}),e.jsx("p",{children:"✓ Shared chat and agents"}),e.jsx("p",{children:"✓ Unlimited meetings"}),e.jsxs("p",{children:["✓ ",n?"Enterprise sign-on":"Team workspaces"]}),e.jsx("button",{className:"primary",onClick:()=>s("plan",d),children:i.plan===d?"Current plan":"Choose "+d})]},d))}),e.jsxs("div",{className:"between",children:["Extra storage ",a("Extra storage")]}),e.jsx("h3",{children:"Billing address"}),e.jsx("input",{"aria-label":"Address",placeholder:"Company address"}),e.jsx("h3",{children:"Invoices"}),e.jsx("button",{onClick:()=>v("November · Paid · $294"),children:"November 2026"}),e.jsx("button",{onClick:()=>s("plan","Free"),children:"Cancel plan"})]})}),i.nav&&e.jsx("div",{className:"pop",onClick:()=>s("nav",null),children:e.jsxs("div",{className:"box stack",onClick:d=>d.stopPropagation(),children:[e.jsxs("div",{className:"between",children:[e.jsx("h2",{children:i.nav}),e.jsx("button",{"aria-label":"Close",onClick:()=>s("nav",null),children:e.jsx(b,{size:14})})]}),e.jsxs("p",{className:"sub",children:["Settings ·"," ",i.nav==="Alex Morgan"?"alex@example.com":"Workspace shortcuts"]}),e.jsx("button",{onClick:()=>x({}),children:"Return to Billing"})]})}),i.notice&&e.jsxs("button",{className:"toast",role:"status",onClick:()=>v(null),children:[i.notice,e.jsx(b,{size:12})]})]})]})}C("f",Object.freeze(Object.defineProperty({__proto__:null,default:q},Symbol.toStringTag,{value:"Module"})))})}}));
