System.register(["./runtime.js"],(function(y,ie){"use strict";var m,e,S,C,M,P,_;return{setters:[w=>{m=w.r,e=w.j,S=w.X,C=w.G,M=w.n,P=w.z,_=w.R}],execute:(function(){function w({children:r,...a}){return e.jsx("div",{className:"r",...a,children:r})}function T({children:r,n:a=2}){return e.jsx("div",{className:"g",style:{"--cols":a},children:r})}function E({onAction:r}){const[a,c]=m.useState("2026-01-01"),[l,b]=m.useState("Milestone"),[p,x]=m.useState([{name:"Set-up fee",repeats:1,price:4999}]),[d,i]=m.useState(null),[s,h]=m.useState(null),n=t=>Math.max(+s,p.reduce((o,g)=>o+g.price*(t?1:g.repeats),0)*(1-d/100)).toLocaleString("en-US",{style:"currency",currency:"USD"});function u(t,o,g){x(p.map((f,j)=>t===j?{...f,[o]:g}:f))}return e.jsxs("div",{className:"ex-billing-schedule",style:{width:"100%",maxWidth:580},children:[e.jsx("style",{children:`.ex-billing-schedule{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-billing-schedule *{box-sizing:border-box;min-width:0}
.ex-billing-schedule :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-billing-schedule :is(button,select,summary){cursor:pointer}
.ex-billing-schedule button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-billing-schedule button:hover,.ex-billing-schedule button[aria-pressed=true]{background:#8883}
.ex-billing-schedule button:disabled{opacity:.4;cursor:default}
.ex-billing-schedule .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-billing-schedule .primary:hover{opacity:.84}
.ex-billing-schedule .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-billing-schedule .r+.r{margin-top:9px}
.ex-billing-schedule .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-billing-schedule .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-billing-schedule .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-billing-schedule .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-billing-schedule .tabs button[aria-pressed=true],.ex-billing-schedule .tabs button:hover{color:inherit;background:#8883}
.ex-billing-schedule small,.ex-billing-schedule .quiet{color:var(--dim);font-weight:430}
.ex-billing-schedule small{font-size:11.5px}
.ex-billing-schedule .push{margin-left:auto}
.ex-billing-schedule .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-billing-schedule hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-billing-schedule progress{accent-color:var(--blue)}
.ex-billing-schedule :is(h2,h3,p){margin:0}
.ex-billing-schedule button svg{flex:none}
.ex-billing-schedule option{background:var(--plate)}
@container(max-width:620px){.ex-billing-schedule .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-billing-schedule .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-billing-schedule *{animation:none!important;transition:none!important}}
.ex-billing-schedule label>*{width:100%;display:block;margin-top:5px}.ex-billing-schedule .line{display:grid;grid-template-columns:1.4fr 1fr 1fr 28px;gap:5px;align-items:center;margin-bottom:10px}.ex-billing-schedule .line input{background:none;border-color:transparent;padding-inline:4px}`}),e.jsxs("div",{className:"box",children:[e.jsx("b",{children:"Create a billing schedule"}),e.jsxs("p",{style:{margin:"8px 0 17px"},children:["Build-out phase",e.jsxs("small",{children:[a,"　→　",l]})]}),e.jsxs(T,{children:[e.jsxs("label",{children:["Start date",e.jsx("input",{type:"date",value:a,onChange:t=>c(t.target.value)})]}),e.jsxs("label",{children:["Duration",e.jsxs("select",{value:l,onChange:t=>b(t.target.value),children:[e.jsx("option",{children:"Milestone"}),e.jsx("option",{children:"Monthly"}),e.jsx("option",{children:"Quarterly"})]})]})]}),e.jsx("hr",{}),e.jsxs("div",{className:"line",children:[e.jsx("small",{children:"NAME"}),e.jsx("small",{children:"REPEATS"}),e.jsx("small",{children:"PRICE ($)"})]}),p.map((t,o)=>e.jsxs("div",{className:"line",children:[Object.keys(t).map(g=>e.jsx("input",{"aria-label":g,type:g==="name"?"text":"number",min:0,value:t[g],onChange:f=>u(o,g,f.target.value)},g)),e.jsx("button",{"aria-label":"Remove product",onClick:()=>x(p.filter((g,f)=>f!==o)),children:"×"})]},o)),e.jsxs(w,{children:[e.jsx("button",{onClick:()=>x([...p,{name:"Product",repeats:1,price:100}]),children:"＋ Add product"}),e.jsx("button",{className:"push",onClick:()=>i(d===null?10:null),children:"Discount %"}),e.jsx("button",{onClick:()=>h(s===null?100:null),children:"Minimum $"})]}),d!==null&&e.jsxs("label",{children:["Discount %",e.jsx("input",{type:"number",min:"0",max:"100",value:d,onChange:t=>i(Math.min(100,t.target.value))})]}),s!==null&&e.jsxs("label",{children:["Minimum $",e.jsx("input",{type:"number",value:s,onChange:t=>h(t.target.value)})]}),e.jsx("hr",{}),e.jsxs(w,{children:[e.jsx("small",{children:"First invoice"}),e.jsx("b",{children:n(!0)}),e.jsx("small",{className:"push",children:"Phase total"}),e.jsx("b",{children:n(!1)})]})]})]})}y("b",Object.freeze(Object.defineProperty({__proto__:null,default:E},Symbol.toStringTag,{value:"Module"})));const N=["#44adff","#b282ff","#f451a5","#ffad4f","#3bcbba","#65d593","#f77961","#8e97ff"];function I({i:r=0}){return e.jsx("span",{className:"mark",style:{color:N[r%N.length]}})}function $({children:r,close:a}){return e.jsxs("div",{className:"foot line",role:"status",children:[e.jsx("span",{className:"fill",children:r}),e.jsx("button",{type:"button","aria-label":"Close details",onClick:a,children:e.jsx(S,{size:"1.2em"})})]})}const z=[["Research agent","Market scan　　　 Draft brief","0","100","46m","Waiting for source approval"],["Code agent","Fix checkout bug　　　 Refactor billing","3","97","21m","Requested merge"],["Deploy agent","Build v2.4　　　　　 1h 7m","12","70","1h 33m","Release approval"],["Support agent","Answer 14 tickets　　　 Inbox sweep","18","82","14m","Refund confirmation"]];function q(){const[r,a]=m.useState(-1);return e.jsxs("div",{className:"local-blocked-on-you",children:[e.jsx("style",{children:W}),e.jsxs("div",{className:"surface",children:[e.jsxs("div",{className:"line head",children:[e.jsx("b",{children:"Blocked on you"}),e.jsx("small",{className:"end",children:"● 1 waiting　 2h 54m lost"})]}),e.jsxs("div",{className:"timeline",children:[e.jsxs("div",{className:"line",children:[e.jsx("div",{className:"who"}),e.jsx("div",{className:"line fill",style:{justifyContent:"space-between"},children:["9:00","10:00","11:00","Now"].map(c=>e.jsx("small",{children:c},c))}),e.jsx("div",{className:"duration"})]}),z.map(([c,l,b,p,x,d],i)=>e.jsxs("div",{className:"lane line",children:[e.jsxs("div",{className:"who",children:[e.jsx(I,{i})," ",c]}),e.jsxs("div",{className:"track",children:[e.jsx("i",{style:{position:"absolute",left:[24,43,27,49][i]+"%",width:[18,12,45,10][i]+"%",insetBlock:"20%",zIndex:1,pointerEvents:"none",background:"repeating-linear-gradient(125deg,#62234588 0 2px,#33192b44 2px 5px)"}}),e.jsx("button",{type:"button",className:"span","aria-pressed":i===r,onClick:()=>a(i),title:l+" · "+d,style:{left:b+"%",width:p+"%",color:N[i%8],backgroundColor:N[i%8]+"21"},children:e.jsx("span",{children:l})})]}),e.jsx("small",{className:"duration",children:x})]},c))]}),r>=0&&e.jsxs($,{close:()=>a(-1),children:[e.jsx("b",{children:z[r][1]})," · ",z[r][5]]})]})]})}const W=`.local-blocked-on-you {
  width: 100%;
  max-width: 675px;
  margin: auto;
  container-type: inline-size;
  font:
    500 11px/1.4 "Inter Variable",
    Inter,
    Arial,
    sans-serif;
  letter-spacing: -0.022em;
  color: #ececef;
  color-scheme: dark;
  text-align: left;
  --line: #343438;
  --shade: #2b2b2e;
  --gray: #a0a0a6;
  --blue: #57b3ff;
  --green: #64d991;
  --orange: #ffb347;
  --red: #f37077;
  * {
    box-sizing: border-box;
    min-width: 0;
  }
  .surface {
    background: #1d1d20;
    border-radius: 1em;
    padding: 1em;
    border: 1px solid #29292d;
    overflow-wrap: anywhere;
  }
  button,
  input,
  select,
  textarea {
    font: inherit;
    letter-spacing: inherit;
    color: inherit;
    border: none;
    background: transparent;
    padding: 0;
    text-align: inherit;
  }
  button,
  select {
    cursor: pointer;
    border-radius: 0.45em;
  }
  button:enabled:hover,
  button[aria-pressed="true"] {
    background-color: #ffffff12;
    color: white;
  }
  button:disabled {
    opacity: 0.52;
  }
  button:focus-visible,
  input:focus-visible {
    outline: 2px solid var(--blue);
  }
  input:not([type="checkbox"]),
  textarea,
  select {
    background: var(--shade);
    padding: 0.45em 0.7em;
    border-radius: 0.5em;
  }
  svg {
    flex-shrink: 0;
  }
  b,
  strong {
    font-weight: 620;
  }
  small {
    font-size: 0.87em;
    color: var(--gray);
  }
  .line {
    display: flex;
    align-items: center;
    gap: 0.6em;
  }
  .fill {
    flex: 1;
  }
  .end {
    margin-left: auto;
  }
  .chip,
  code,
  kbd {
    display: inline-flex;
    align-items: center;
    gap: 0.4em;
    padding: 0.2em 0.5em;
    border-radius: 0.4em;
    background: var(--shade);
    font-size: 0.88em;
  }
  .cta,
  .cta:enabled:hover {
    background: #f2f2f3;
    color: #151518;
    padding: 0.5em 0.85em;
    font-weight: 600;
  }
  .foot {
    border-top: 1px solid var(--line);
    margin-top: 0.8em;
    padding-top: 0.85em;
  }
  .head {
    margin-bottom: 0.85em;
  }
  .meter i {
    display: block;
    height: 100%;
    border-radius: inherit;
  }
  .cols {
    display: grid;
    grid-template-columns: repeat(var(--columns, 3), minmax(0, 1fr));
    gap: 0.8em;
  }
  .mark {
    display: inline-block;
    flex-shrink: 0;
    width: 0.68em;
    height: 0.68em;
    border-radius: 2px;
    background: currentColor;
  }
  @container (max-width:440px) {
    .surface {
      font-size: min(11px, 4cqw);
      padding: 0.8em;
    }
    .line {
      gap: 0.4em;
    }
    .cols {
      gap: 0.4em;
    }
  }
  .timeline {
    font-size: min(11px, 2.8cqw);
  }
  .who {
    width: 20%;
  }
  .duration {
    width: 10%;
    text-align: right;
  }
  .lane {
    border-bottom: 1px solid #36363a;
  }
  .track {
    position: relative;
    flex: 1;
    height: 3.45em;
    background: repeating-linear-gradient(
      90deg,
      #36363a 0 1px,
      transparent 1px 25%
    );
  }
  .span {
    position: absolute;
    top: 20%;
    height: 60%;
    border: 1px solid currentColor;
    border-radius: 0.35em;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    padding: 0 0.45em;
    font-size: 0.91em;
  }
  .span span {
    color: #ededf2;
  }
  .span[aria-pressed="true"] {
    outline: 1px solid currentColor;
  }
  .span {
    border-color: #ffffff18;
  }
  .track {
    border-right: 1px solid #ae99e7;
  }
}
`;y("a",Object.freeze(Object.defineProperty({__proto__:null,default:q},Symbol.toStringTag,{value:"Module"})));function L({children:r,...a}){return e.jsx("div",{className:"r",...a,children:r})}function F({children:r,n:a=2}){return e.jsx("div",{className:"g",style:{"--cols":a},children:r})}function B({onAction:r}){const[a,c]=m.useState(0),[l,b]=m.useState(0),[p,x]=m.useState(0),[d,i]=m.useState(null),s=[["Backlog","Todo","In progress","Review","Done","Paused"],["Web","Mobile","Backend","Sales","Design","Ops"]][l],h=["#e66a56","#ffc844","#2ba8fb","#92c8ed","#ddd"],n=[26,38,36,12,94,6].map((t,o)=>Math.round((l?36+o%3*9-o*3:t)*(a?1.8:1))),u=t=>[.07,.2,.24,.26,.23].map((o,g,f)=>f[(t+g+p)%5]);return e.jsxs("div",{className:"ex-breakdown-chart",style:{width:"100%",maxWidth:610},children:[e.jsx("style",{children:`.ex-breakdown-chart{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-breakdown-chart *{box-sizing:border-box;min-width:0}
.ex-breakdown-chart :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-breakdown-chart :is(button,select,summary){cursor:pointer}
.ex-breakdown-chart button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-breakdown-chart button:hover,.ex-breakdown-chart button[aria-pressed=true]{background:#8883}
.ex-breakdown-chart button:disabled{opacity:.4;cursor:default}
.ex-breakdown-chart .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-breakdown-chart .primary:hover{opacity:.84}
.ex-breakdown-chart .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-breakdown-chart .r+.r{margin-top:9px}
.ex-breakdown-chart .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-breakdown-chart .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-breakdown-chart .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-breakdown-chart .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-breakdown-chart .tabs button[aria-pressed=true],.ex-breakdown-chart .tabs button:hover{color:inherit;background:#8883}
.ex-breakdown-chart small,.ex-breakdown-chart .quiet{color:var(--dim);font-weight:430}
.ex-breakdown-chart small{font-size:11.5px}
.ex-breakdown-chart .push{margin-left:auto}
.ex-breakdown-chart .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-breakdown-chart hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-breakdown-chart progress{accent-color:var(--blue)}
.ex-breakdown-chart :is(h2,h3,p){margin:0}
.ex-breakdown-chart button svg{flex:none}
.ex-breakdown-chart option{background:var(--plate)}
@container(max-width:620px){.ex-breakdown-chart .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-breakdown-chart .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-breakdown-chart *{animation:none!important;transition:none!important}}
.ex-breakdown-chart .stack{display:flex;align-items:end;justify-content:space-around;height:190px;margin:14px auto;background:repeating-linear-gradient(to top,#8883 0 1px,transparent 1px 20%)}.ex-breakdown-chart .stack button{flex-direction:column-reverse;padding:0;gap:0;width:5%;overflow:hidden}.ex-breakdown-chart .stack span{display:block;width:100%}.ex-breakdown-chart .entry{display:grid;grid-template-columns:2fr repeat(6,1fr);padding:6px 0;border-top:1px solid #8883;font-size:clamp(9px,2.3cqw,13px)}.ex-breakdown-chart .entry small{font-size:inherit}`}),e.jsxs("div",{className:"box",children:[e.jsxs(L,{children:[e.jsx("b",{children:"Sprint 24"}),e.jsxs("span",{className:"push",children:[n.reduce((t,o)=>t+o)," ",a?"hours":"tasks"]})]}),e.jsx("br",{}),e.jsx(F,{n:3,children:[["Measure","Task count","Time spent"],["Slice","Status","Team"],["Segment","Priority","Size"]].map(([t,o,g],f)=>e.jsxs("label",{children:[e.jsx("small",{children:t}),e.jsxs("select",{style:{width:"100%"},onChange:j=>[c,b,x][f](+j.target.value),children:[e.jsx("option",{value:"0",children:o}),e.jsx("option",{value:"1",children:g})]})]},o))}),e.jsx("div",{className:"stack",children:n.map((t,o)=>e.jsx("button",{"aria-label":s[o],onPointerEnter:()=>i(o),onFocus:()=>i(o),style:{height:t/Math.max(...n)*90+"%",opacity:d===null||d===o?1:.6},children:u(o).map((g,f)=>e.jsx("span",{style:{height:g*100+"%",background:h[f]}},f))},o))}),e.jsxs("div",{className:"entry",children:[e.jsx("small",{children:l?"TEAM":"STATUS"}),e.jsx("small",{children:"Total"}),(p?["XS","S","M","L","XL"]:["Urgent","High","Med","Low","None"]).map((t,o)=>e.jsx("small",{style:{color:h[o]},children:t},o))]}),n.map((t,o)=>e.jsxs("div",{className:"entry",onPointerEnter:()=>i(o),onPointerLeave:()=>i(null),style:{background:d===o?"#8882":""},children:[e.jsx("span",{children:s[o]}),e.jsx("b",{children:t}),u(o).map((g,f,j)=>e.jsx("span",{children:f===4?t-j.slice(0,4).reduce((ne,oe)=>ne+Math.round(oe*t),0):Math.round(t*g)},f))]},o))]})]})}y("c",Object.freeze(Object.defineProperty({__proto__:null,default:B},Symbol.toStringTag,{value:"Module"})));function D({children:r,...a}){return e.jsx("div",{className:"r",...a,children:r})}function G({children:r,n:a=2}){return e.jsx("div",{className:"g",style:{"--cols":a},children:r})}function H({names:r,value:a,set:c}){return e.jsx("div",{className:"tabs",children:r.split("|").map((l,b)=>e.jsx("button",{"aria-pressed":b===a,onClick:()=>c(b),children:l},l))})}function V({onAction:r}){const[a,c]=m.useState(1),[l,b]=m.useState(0),[p,x]=m.useState(null),d=["Standup","Focus time","1:1 Lena and Jonas","Standup","Investor update","Sprint planning","Customer call","Onboarding","Interview","Design review"],i=n=>new Date(2026,1,2+l+n),s=n=>n.toLocaleDateString("en",{month:"short",day:"numeric"}),h=[1,7,30,365][a];return e.jsxs("div",{className:"ex-calendar",style:{width:"100%",maxWidth:810},children:[e.jsx("style",{children:`.ex-calendar{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-calendar *{box-sizing:border-box;min-width:0}
.ex-calendar :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-calendar :is(button,select,summary){cursor:pointer}
.ex-calendar button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-calendar button:hover,.ex-calendar button[aria-pressed=true]{background:#8883}
.ex-calendar button:disabled{opacity:.4;cursor:default}
.ex-calendar .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-calendar .primary:hover{opacity:.84}
.ex-calendar .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-calendar .r+.r{margin-top:9px}
.ex-calendar .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-calendar .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-calendar .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-calendar .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-calendar .tabs button[aria-pressed=true],.ex-calendar .tabs button:hover{color:inherit;background:#8883}
.ex-calendar small,.ex-calendar .quiet{color:var(--dim);font-weight:430}
.ex-calendar small{font-size:11.5px}
.ex-calendar .push{margin-left:auto}
.ex-calendar .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-calendar hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-calendar progress{accent-color:var(--blue)}
.ex-calendar :is(h2,h3,p){margin:0}
.ex-calendar button svg{flex:none}
.ex-calendar option{background:var(--plate)}
@container(max-width:620px){.ex-calendar .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-calendar .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-calendar *{animation:none!important;transition:none!important}}
.ex-calendar .day{height:422px;position:relative;border-left:1px solid #8882;background:repeating-linear-gradient(#8883 0px 1px,transparent 1px 85px)}.ex-calendar .day button{font-size:12px;display:block;text-align:left;padding:7px}.ex-calendar .day small{display:block}`}),e.jsxs("div",{className:"box",children:[e.jsxs(D,{children:[e.jsxs("b",{children:[s(i(0))," – ",s(i(h-1)),", ",i(0).getFullYear()]}),e.jsx("div",{className:"push",children:e.jsx(H,{value:a,set:c,names:"Day|Week|Month|Year"})}),e.jsx("button",{onClick:()=>b(l-h),children:"‹"}),e.jsx("button",{onClick:()=>b(0),children:"Today"}),e.jsx("button",{onClick:()=>b(l+h),children:"›"})]}),e.jsx("hr",{}),a<2?e.jsx("div",{style:{overflowX:"auto"},children:e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"54px repeat("+(a?6:1)+",1fr)",minWidth:a?640:200},children:[e.jsx("div",{children:["","9 AM","10 AM","11 AM","12 PM","1 PM"].map((n,u)=>e.jsx("div",{style:{height:u?85:30},children:e.jsx("small",{children:n})},u))}),Array.from({length:a?6:1},(n,u)=>e.jsxs("div",{children:[e.jsx("center",{style:{height:30},children:s(i(u))}),e.jsx("div",{className:"day",children:d.map((t,o)=>(o%5+l%6+6)%6===(a?u:0)&&e.jsxs("button",{style:{background:["#138afa32","#8565cf42","#16aa9433","#e8773933","#ed466334"][o%5],position:"absolute",left:3,right:3,top:o%3*34+(o>=5?169:5),height:o%3?103:62},onClick:()=>x(t+" · "+s(i(u))),children:[t,e.jsxs("small",{children:[9+Math.floor((o%3*34+(o>=5?169:5))/85),":00"]})]},o))})]},u))]})}):e.jsx(G,{n:a===2?7:4,children:Array.from({length:a===2?30:12},(n,u)=>e.jsx("button",{onClick:()=>{b(l+u*(a===2?1:30)),c(a-2)},children:s(i(u*(a===2?1:30)))},u))}),p&&e.jsxs(D,{children:[e.jsx("b",{children:p}),e.jsx("button",{className:"push",onClick:()=>x(null),children:"Close"})]})]})]})}y("d",Object.freeze(Object.defineProperty({__proto__:null,default:V},Symbol.toStringTag,{value:"Module"})));const v=["#44adff","#b282ff","#f451a5","#ffad4f","#3bcbba","#65d593","#f77961","#8e97ff"];function Y({children:r,color:a="#b5b5bb"}){return e.jsx("span",{className:"chip",style:{color:a,background:a+"1a"},children:r})}function U({i:r=0}){return e.jsx("span",{className:"mark",style:{color:v[r%v.length]}})}function Q({children:r,close:a}){return e.jsxs("div",{className:"foot line",role:"status",children:[e.jsx("span",{className:"fill",children:r}),e.jsx("button",{type:"button","aria-label":"Close details",onClick:a,children:e.jsx(S,{size:"1.2em"})})]})}const k=[{name:"Read the claim",model:"Intake agent",description:"Done · 2s",status:"",x:16,y:21,width:27,info:"Extracted claim details"},{name:"Check the cover",model:"Policy agent",description:"Done · 2s",status:"",x:16,y:52,width:27,info:"Matched policy and cover"},{name:"Claim opened",model:"",description:"Complete",status:"",x:16,y:82,width:27,info:"The claim is ready to assess"},{name:"Assess the damage",model:"Vision agent",description:"Done · 2s",status:"",x:50,y:21,width:27,info:"Photos verified"},{name:"Price the repair",model:"Estimate agent",description:"Done · 2s",status:"",x:50,y:52,width:27,info:"Repair estimate $2,480"},{name:"Site visit",model:"Thomas Lee",description:"Optional",status:"",x:50,y:82,width:27,info:"No site visit required"},{name:"Approve the payout",model:"Mara Lindqvist",description:"Needs approval",status:"",x:84,y:21,width:27,info:"Review repair estimate and coverage"},{name:"Pay out $2,480",model:"Stripe",description:"Waiting",status:"",x:84,y:52,width:27,info:"Needs approval before payout"},{name:"Claim settled",model:"",description:"Waiting",status:"",x:84,y:82,width:27,info:"Waiting on settlement"}],X=[[0,1],[1,2],[0,3],[3,4],[4,5],[4,6],[6,7],[7,8]];function J(){const[r,a]=m.useState(-1),[c,l]=m.useState(0),[b,p]=m.useState([]);return e.jsxs("div",{className:"local-case-model",children:[e.jsx("style",{children:K}),e.jsxs("div",{className:"surface",children:[e.jsxs("div",{className:"line head",children:[[8621,8652,8639].map((x,d)=>e.jsxs("button",{type:"button",className:"chip","aria-pressed":c===d,onClick:()=>l(d),children:[e.jsx(U,{i:d}),"Claim #",x]},d)),e.jsx("small",{className:"end hide",children:"Claim form　 Policy　 Photos"})]}),e.jsx("div",{className:"cols",children:["Intake","Assessment","Settlement"].map(x=>e.jsx("small",{children:x},x))}),e.jsxs("div",{className:"diagram",children:[e.jsx("svg",{"aria-hidden":"true",className:"edges",width:"100%",height:"100%",viewBox:"0 0 100 100",preserveAspectRatio:"none",children:X.map(([x,d,i=0],s)=>{const h=k[x],n=k[d],u=(h.y+n.y)/2,t=(h.x+n.x)/2,o=Math.abs(h.y-n.y)>20?"M"+h.x+" "+h.y+" V"+u+" H"+n.x+" V"+n.y:"M"+h.x+" "+h.y+" H"+t+" V"+n.y+" H"+n.x;return e.jsx("path",{d:o,fill:"none",stroke:r===x||r===d?v[i%8]:r<0?v[i%8]+"77":"#343438",vectorEffect:"non-scaling-stroke",strokeWidth:r===x||r===d?1.5:.8,strokeLinejoin:"round"},s)})}),k.map(({name:x,model:d,description:i,status:s,x:h,y:n,width:u},t)=>e.jsxs("button",{type:"button",className:"node",style:{left:h+"%",top:n+"%",width:u+"%"},onClick:()=>{a(r===t?-1:t)},"aria-pressed":r===t,children:[e.jsx("b",{children:t===7?"Pay out $"+[2480,1600,3200][c]:x}),e.jsx("small",{children:d}),e.jsx(Y,{color:t===6&&!b.includes(c)?v[3]:v[5],children:t>=6&&b.includes(c)?t===6?"Approved":"Ready":i})]},t))]}),r>=0&&e.jsxs(Q,{close:()=>a(-1),children:[e.jsx("b",{children:k[r].name})," ·"," ",k[r].info||k[r].description||k[r].model," ",r===6&&!b.includes(c)&&e.jsx("button",{type:"button",className:"chip",onClick:()=>p([...b,c]),children:"Approve"})]})]})]})}const K=`.local-case-model {
  width: 100%;
  max-width: 585px;
  margin: auto;
  container-type: inline-size;
  font:
    500 10px/1.4 "Inter Variable",
    Inter,
    Arial,
    sans-serif;
  letter-spacing: -0.022em;
  color: #ececef;
  color-scheme: dark;
  text-align: left;
  --line: #343438;
  --shade: #2b2b2e;
  --gray: #a0a0a6;
  --blue: #57b3ff;
  --green: #64d991;
  --orange: #ffb347;
  --red: #f37077;
  * {
    box-sizing: border-box;
    min-width: 0;
  }
  .surface {
    background: #1d1d20;
    border-radius: 1em;
    padding: 1em;
    border: 1px solid #29292d;
    overflow-wrap: anywhere;
  }
  button,
  input,
  select,
  textarea {
    font: inherit;
    letter-spacing: inherit;
    color: inherit;
    border: none;
    background: transparent;
    padding: 0;
    text-align: inherit;
  }
  button,
  select {
    cursor: pointer;
    border-radius: 0.45em;
  }
  button:enabled:hover,
  button[aria-pressed="true"] {
    background-color: #ffffff12;
    color: white;
  }
  button:disabled {
    opacity: 0.52;
  }
  button:focus-visible,
  input:focus-visible {
    outline: 2px solid var(--blue);
  }
  input:not([type="checkbox"]),
  textarea,
  select {
    background: var(--shade);
    padding: 0.45em 0.7em;
    border-radius: 0.5em;
  }
  svg {
    flex-shrink: 0;
  }
  b,
  strong {
    font-weight: 620;
  }
  small {
    font-size: 0.87em;
    color: var(--gray);
  }
  .line {
    display: flex;
    align-items: center;
    gap: 0.6em;
  }
  .fill {
    flex: 1;
  }
  .end {
    margin-left: auto;
  }
  .chip,
  code,
  kbd {
    display: inline-flex;
    align-items: center;
    gap: 0.4em;
    padding: 0.2em 0.5em;
    border-radius: 0.4em;
    background: var(--shade);
    font-size: 0.88em;
  }
  .cta,
  .cta:enabled:hover {
    background: #f2f2f3;
    color: #151518;
    padding: 0.5em 0.85em;
    font-weight: 600;
  }
  .foot {
    border-top: 1px solid var(--line);
    margin-top: 0.8em;
    padding-top: 0.85em;
  }
  .head {
    margin-bottom: 0.85em;
  }
  .meter {
    height: 0.32em;
    border-radius: 5px;
    background: #353538;
    overflow: hidden;
  }
  .meter i {
    display: block;
    height: 100%;
    border-radius: inherit;
  }
  .cols {
    display: grid;
    grid-template-columns: repeat(var(--columns, 3), minmax(0, 1fr));
    gap: 0.8em;
  }
  .mark {
    display: inline-block;
    flex-shrink: 0;
    width: 0.68em;
    height: 0.68em;
    border-radius: 2px;
    background: currentColor;
  }
  @container (max-width:440px) {
    .surface {
      font-size: min(10px, 4cqw);
      padding: 0.8em;
    }
    .hide {
      display: none;
    }
    .line {
      gap: 0.4em;
    }
    .cols {
      gap: 0.4em;
    }
  }
  .surface {
    container-type: inline-size;
    font-size: min(10px, 2.55cqw);
  }
  .diagram {
    position: relative;
    height: 26em;
  }
  .edges {
    position: absolute;
    inset: 0;
    pointer-events: none;
  }
  .node {
    position: absolute;
    transform: translate(-50%, -50%);
    background: #202023;
    border: 1px solid #2a2a2e;
    box-shadow: 0 3px 7px #0002;
    padding: 0.84em;
    border-radius: 0.8em;
  }
  .node[aria-pressed="true"],
  .node:enabled:hover {
    background: #2a2d34;
    border-color: #518ed0;
  }
  .node small {
    display: block;
  }
  .node .desc {
    margin-top: 0.7em;
    color: #ccccd1;
    white-space: pre-line;
  }
  .node .chip {
    font-size: 0.84em;
  }
  .node .mark {
    box-shadow: 0 0 0 0.38em #2e2f33;
    margin: 0.4em;
  }
  .node .meter {
    margin-top: 0.6em;
  }
  @container (max-width:470px) {
    .node {
      padding: 0.55em;
    }
    .node .chip {
      font-size: 0.78em;
    }
    .node .mark {
      margin: 0.2em;
    }
    .diagram {
      height: 29.9em;
    }
  }
  .diagram {
    background: repeating-linear-gradient(
      90deg,
      #ffffff08 0 32%,
      transparent 32% 34%
    );
  }
  .node {
    background: #19191c;
  }
  .node .chip {
    margin-top: 0.45em;
  }
  @container (max-width:440px) {
    .diagram {
      height: 34em;
    }
  }
}
`;y("e",Object.freeze(Object.defineProperty({__proto__:null,default:J},Symbol.toStringTag,{value:"Module"})));function A({children:r,...a}){return e.jsx("div",{className:"r",...a,children:r})}function Z({onAction:r}){const[a,c]=m.useState(1),[l,b]=m.useState(!1),p=[["Tokenwise","How the cache works","Prompt caching saves time by reusing computation from the beginning of each request. "],["Latency Notes","Designing cache-friendly prompts","Keep the first part identical. Place shared tools, rules and documents first, then append the details that change. "],["Inference Weekly","Performance measurement","Compare the time to first token before and after your changes."]];return e.jsxs("div",{className:"ex-cited-answer",style:{width:"100%",maxWidth:460},children:[e.jsx("style",{children:`.ex-cited-answer{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-cited-answer *{box-sizing:border-box;min-width:0}
.ex-cited-answer :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-cited-answer :is(button,select,summary){cursor:pointer}
.ex-cited-answer button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-cited-answer button:hover,.ex-cited-answer button[aria-pressed=true]{background:#8883}
.ex-cited-answer button:disabled{opacity:.4;cursor:default}
.ex-cited-answer .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-cited-answer .primary:hover{opacity:.84}
.ex-cited-answer .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-cited-answer .r+.r{margin-top:9px}
.ex-cited-answer .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-cited-answer .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-cited-answer .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-cited-answer .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-cited-answer .tabs button[aria-pressed=true],.ex-cited-answer .tabs button:hover{color:inherit;background:#8883}
.ex-cited-answer small,.ex-cited-answer .quiet{color:var(--dim);font-weight:430}
.ex-cited-answer small{font-size:11.5px}
.ex-cited-answer .push{margin-left:auto}
.ex-cited-answer .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-cited-answer hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-cited-answer progress{accent-color:var(--blue)}
.ex-cited-answer :is(h2,h3,p){margin:0}
.ex-cited-answer button svg{flex:none}
.ex-cited-answer option{background:var(--plate)}
@container(max-width:620px){.ex-cited-answer .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-cited-answer .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-cited-answer *{animation:none!important;transition:none!important}}
.ex-cited-answer button{padding:3px 6px;font-size:12px}`}),e.jsxs("div",{className:"box",children:[e.jsx("small",{children:"▥　3 sources · 12 pages read"}),e.jsx("p",{style:{lineHeight:1.8,margin:"15px 0"},children:p.map(([x,,d],i)=>e.jsxs("span",{style:{background:a===i?"#5e95fe35":""},children:[d,e.jsx("button",{onMouseEnter:()=>c(i),onFocus:()=>c(i),onClick:()=>c(i),children:i+1})," "]},x))}),e.jsx(A,{children:p.map(([x],d)=>e.jsx("button",{"aria-pressed":a===d,onClick:()=>c(d),children:x},x))}),e.jsx("hr",{}),e.jsx("small",{children:p[a][0]}),e.jsx("h3",{children:p[a][1]}),e.jsx("hr",{}),e.jsxs(A,{children:[e.jsxs("small",{children:["Quote from ",p[a][0]]}),e.jsx("button",{className:"push",onClick:()=>b(!l),children:"Follow up →"})]}),l&&e.jsx("textarea",{"aria-label":"Question",defaultValue:p[a][2],style:{width:"100%"}},a)]})]})}y("f",Object.freeze(Object.defineProperty({__proto__:null,default:Z},Symbol.toStringTag,{value:"Module"})));function O({children:r,...a}){return e.jsx("div",{className:"r",...a,children:r})}function ee({names:r,value:a,set:c}){return e.jsx("div",{className:"tabs",children:r.split("|").map((l,b)=>e.jsx("button",{"aria-pressed":b===a,onClick:()=>c(b),children:l},l))})}function ae({children:r,color:a="#64baff"}){return e.jsx("span",{style:{fontSize:"0.86em",borderRadius:5,padding:"3px 6px",background:a+"20",color:a},children:r})}function re({onAction:r}){const a=["#519bff","#9765ef","#ed5095","#ed9b32","#18c6b0","#929195"],[c,l]=m.useState(-1),b=i=>{l(i===c?-1:i),r?.(i)},[p,x]=m.useState(0),d=["You","Writer","Orchestrator","Coder"];return e.jsxs("div",{className:"ex-collaboration-stream",style:{width:"100%",maxWidth:530},children:[e.jsx("style",{children:`.ex-collaboration-stream{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-collaboration-stream *{box-sizing:border-box;min-width:0}
.ex-collaboration-stream :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-collaboration-stream :is(button,select,summary){cursor:pointer}
.ex-collaboration-stream button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-collaboration-stream button:hover,.ex-collaboration-stream button[aria-pressed=true]{background:#8883}
.ex-collaboration-stream button:disabled{opacity:.4;cursor:default}
.ex-collaboration-stream .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-collaboration-stream .primary:hover{opacity:.84}
.ex-collaboration-stream .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-collaboration-stream .r+.r{margin-top:9px}
.ex-collaboration-stream .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-collaboration-stream .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-collaboration-stream .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-collaboration-stream .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-collaboration-stream .tabs button[aria-pressed=true],.ex-collaboration-stream .tabs button:hover{color:inherit;background:#8883}
.ex-collaboration-stream small,.ex-collaboration-stream .quiet{color:var(--dim);font-weight:430}
.ex-collaboration-stream small{font-size:11.5px}
.ex-collaboration-stream .push{margin-left:auto}
.ex-collaboration-stream .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-collaboration-stream hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-collaboration-stream progress{accent-color:var(--blue)}
.ex-collaboration-stream :is(h2,h3,p){margin:0}
.ex-collaboration-stream button svg{flex:none}
.ex-collaboration-stream option{background:var(--plate)}
@container(max-width:620px){.ex-collaboration-stream .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-collaboration-stream .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-collaboration-stream *{animation:none!important;transition:none!important}}
.ex-collaboration-stream .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-collaboration-stream .line+.line{border-top:1px solid var(--line)}.ex-collaboration-stream button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-collaboration-stream .strip{overflow:auto}.ex-collaboration-stream .dot{width:7px;height:7px;border-radius:2px;flex:none}.ex-collaboration-stream .msg{border-left:1px solid #8884;padding:15px;margin-left:8px}.ex-collaboration-stream .quote{background:#8882;border-radius:7px;padding:8px;margin:8px 0}.ex-collaboration-stream .msg button{margin-top:8px}`}),e.jsxs("div",{className:"box",children:[e.jsxs(O,{children:[e.jsx(C,{size:14,color:"#389bf8"}),e.jsx("b",{children:"Live"}),e.jsx(ee,{names:"Everyone|You|Writer|Orchestrator|Coder",value:p,set:x})]}),e.jsx("hr",{}),["Check plan limits before we ship.","Copy for the three plans is ready in Notion. Free says no seat limit.","Here is everything you need – copy, prices and the Figma frames.","Updating the pricing table now."].map((i,s)=>(p===0||s===p-1)&&e.jsxs("div",{className:"msg",children:[e.jsxs(O,{children:[e.jsx(M,{size:14,color:a[s]}),e.jsx("b",{children:d[s]}),e.jsxs("small",{className:"push",children:["14:0",s]})]}),e.jsxs("div",{className:"quote",children:["To"," ",e.jsx(ae,{color:a[(s+1)%4],children:d[(s+1)%4]}),e.jsx("p",{children:["Check plans","Draft the copy","Handoff","Code changes"][s]})]}),e.jsx("p",{children:i}),e.jsxs("button",{onClick:()=>b(s),children:[e.jsx(P,{size:13}),["limits.md","plans-copy.md","Pricing / Desktop","pricing.tsx"][s]]}),c===s&&e.jsx("pre",{children:["Free · 10 seats","Pro · $19 monthly","1280 × 840","const seats = 10"][s]})]},i))]})]})}y("g",Object.freeze(Object.defineProperty({__proto__:null,default:re},Symbol.toStringTag,{value:"Module"})));function R({children:r,...a}){return e.jsx("div",{className:"r",...a,children:r})}function te({onAction:r}){const[a,c]=m.useState(""),[l,b]=m.useState([]),[p,x]=m.useState(0),[d,i]=m.useState(!0),s=["Maya Chen|Product Designer","Jonas Weber|Design Lead","Priya Raman|Brand Designer","Sara Okafor|Staff Engineer","Leo Martins|Frontend","Iris Park|DevOps"].filter(n=>n.toLowerCase().includes(a.toLowerCase())),h=n=>{const u=l.includes(n)?l.filter(t=>t!==n):[...l,n];b(u),r?.(u)};return e.jsxs("div",{className:"ex-combobox",style:{width:"100%",maxWidth:400},children:[e.jsx("style",{children:`.ex-combobox{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-combobox *{box-sizing:border-box;min-width:0}
.ex-combobox :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-combobox :is(button,select,summary){cursor:pointer}
.ex-combobox button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-combobox button:hover,.ex-combobox button[aria-pressed=true]{background:#8883}
.ex-combobox button:disabled{opacity:.4;cursor:default}
.ex-combobox .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-combobox .primary:hover{opacity:.84}
.ex-combobox .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-combobox .r+.r{margin-top:9px}
.ex-combobox .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-combobox .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-combobox .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-combobox .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-combobox .tabs button[aria-pressed=true],.ex-combobox .tabs button:hover{color:inherit;background:#8883}
.ex-combobox small,.ex-combobox .quiet{color:var(--dim);font-weight:430}
.ex-combobox small{font-size:11.5px}
.ex-combobox .push{margin-left:auto}
.ex-combobox .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-combobox hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-combobox progress{accent-color:var(--blue)}
.ex-combobox :is(h2,h3,p){margin:0}
.ex-combobox button svg{flex:none}
.ex-combobox option{background:var(--plate)}
@container(max-width:620px){.ex-combobox .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-combobox .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-combobox *{animation:none!important;transition:none!important}}
.ex-combobox button,.ex-combobox input{border:0}.ex-combobox input{flex:1}.ex-combobox .box{margin-top:7px}.ex-combobox .box>small{display:block;margin:14px 0 5px}`}),e.jsx("b",{children:"Reviewers"}),e.jsxs("div",{className:"box",children:[e.jsxs(R,{children:[l.map(n=>e.jsxs("button",{onClick:()=>h(n),children:[n.split("|")[0]," ×"]},n)),e.jsx("input",{"aria-label":"Find reviewers",placeholder:"Add reviewers…",value:a,onFocus:()=>i(!0),onChange:n=>{c(n.target.value),x(0),i(!0)},onKeyDown:n=>{n.key==="Escape"&&i(!1),s.length&&n.key==="Enter"&&h(s[p]),s.length&&["ArrowDown","ArrowUp"].includes(n.key)&&(n.preventDefault(),x((p+(n.key==="ArrowDown"?1:-1)+s.length)%s.length))}}),e.jsx("button",{className:"push","aria-expanded":d,onClick:()=>i(!d),children:"⌄"})]}),d&&e.jsxs(e.Fragment,{children:[s.map((n,u)=>{const[t,o]=n.split("|");return e.jsxs(_.Fragment,{children:[(u===0||o==="Staff Engineer")&&e.jsx("small",{children:/Designer|Lead/.test(o)?"DESIGN":"ENGINEERING"}),e.jsxs("button",{style:{justifyContent:"flex-start",width:"100%",background:p===u?"#8882":"none"},onMouseEnter:()=>x(u),onClick:()=>h(n),children:[e.jsx("b",{children:t.split(" ").map(g=>g[0]).join("")})," ",t," ",e.jsx("small",{children:o}),l.includes(n)&&" ✓"]})]},n)}),!s.length&&"No reviewers found",e.jsx("hr",{}),e.jsxs(R,{children:[l.length," selected",e.jsx("small",{className:"push",children:"↑ ↓ to move　Enter to select"})]})]})]})]})}y("h",Object.freeze(Object.defineProperty({__proto__:null,default:te},Symbol.toStringTag,{value:"Module"})))})}}));
