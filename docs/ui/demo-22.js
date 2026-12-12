System.register(["./runtime.js"],(function(m,D){"use strict";var p,e,g;return{setters:[b=>{p=b.r,e=b.j,g=b.R}],execute:(function(){const b=`.demo-plan-vs-actual {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 585px;
  width: 100%;
  margin: auto;
  color: #ededee;
  font:
    500 12px/1.45 "Inter Variable",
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
  & .grow {
    flex: 1;
    min-width: 0;
  }
  & .stack {
    display: flex;
    flex-direction: column;
    gap: 7px;
  }
  & .panel {
    border: 1px solid #2c2c30;
    background: #1d1d1f;
    border-radius: 13px;
    padding: 14px;
    box-shadow: 0 3px 8px #0001;
  }
  & .rule {
    border-top: 1px solid #353539;
    padding-top: 10px;
    margin-top: 10px;
  }
  & .ok {
    color: #68d79b;
  }
  & .warn {
    color: #ffb455;
  }
  & .chart {
    position: relative;
    background: repeating-linear-gradient(
      90deg,
      #ffffff12 0 1px,
      transparent 1px 16.667%
    );
  }


& .timeline{display:grid;grid-template-columns:29% minmax(0,1fr) 36px;align-items:center;gap:6px;padding:0 4px;min-height:32px;text-align:left}
& .timeline>:last-child{text-align:right}
& .scale{display:grid;grid-template-columns:repeat(6,minmax(0,1fr))}
& .scale small{font-size:10px}
& .timeline .chart{height:100%;min-height:32px}
& .timeline .chart::after{content:"";position:absolute;top:0;bottom:0;left:88.75%;border-left:1px solid #5eafea}
& .timeline .chart::before{content:"";position:absolute;top:0;bottom:0;left:72.92%;border-left:1px dashed #87858e}
& .duration,& .planned{position:absolute;top:50%;transform:translateY(-50%);height:11px;border-radius:3px}
& .planned{border:1px dashed #aba6b4;z-index:1;height:15px}
@container(max-width:410px){& .scale small:nth-child(even){visibility:hidden}& .timeline{font-size:11px}}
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
`;function y(){const[a,o]=p.useState(-1),t=[20,40,60,30,45,35,15],n=[16,52,85,28,38,55,19];return e.jsxs("div",{className:"demo-plan-vs-actual",children:[e.jsx("style",{children:b}),e.jsxs("div",{className:"panel stack",children:[e.jsxs("div",{className:"row wrap",children:[e.jsx("b",{children:"☷ Plan vs actual"}),e.jsx("small",{children:"Ship the pricing page"}),e.jsx("span",{className:"end",children:"3:33 / 2:55"}),e.jsx("span",{className:"warn",children:"+38s behind"})]}),e.jsxs("div",{className:"rule",children:[e.jsxs("div",{className:"timeline",children:[e.jsx("small",{children:"STEP"}),e.jsx("div",{className:"scale",children:["0:00","0:40","1:20","2:00","2:40","3:20"].map(l=>e.jsx("small",{children:l},l))}),e.jsx("small",{children:"Δ"})]}),["Read the brief","Draft the copy","Build the layout","Write the tests","Wire up Stripe","Run tests and fix","Open the pull request"].map((l,s)=>{const i=n[s]-t[s];return e.jsxs("button",{className:"timeline","aria-pressed":s===a,onClick:()=>o(s),style:{width:"100%"},children:[e.jsxs("span",{children:["✓ ",l]}),e.jsxs("div",{className:"chart",children:[e.jsx("div",{className:"planned",style:{left:[0,20,20,80,80,125,160][s]/2.4+"%",width:t[s]/2.4+"%"}}),e.jsx("div",{className:"duration",style:{left:[0,16,16,101,101,139,194][s]/2.4+"%",width:n[s]/2.4+"%",background:"linear-gradient(to right,#805fb9 "+t[s]/n[s]*100+"%,#c08038 0)"}})]}),e.jsxs("small",{className:i>0?"warn":"ok",children:[i>0?"+":"",i,"s"]})]},l)})]}),e.jsx("small",{className:"rule",children:a<0?"□ Plan　Actual · purple　Over plan · amber　　ETA 3:33":"Planned "+t[a]+"s · Actual "+n[a]+"s"})]})]})}m("p",Object.freeze(Object.defineProperty({__proto__:null,default:y},Symbol.toStringTag,{value:"Module"})));function j({children:a,color:o="#64baff"}){return e.jsx("span",{style:{fontSize:"0.86em",borderRadius:5,padding:"3px 6px",background:o+"20",color:o},children:a})}function w({onAction:a}){const[o,t]=p.useState(!1),[n,l]=p.useState([0,1,2]);return e.jsxs("div",{className:"ex-project-card",style:{width:"100%",maxWidth:390},children:[e.jsx("style",{children:`.ex-project-card{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-project-card *{box-sizing:border-box;min-width:0}
.ex-project-card :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-project-card :is(button,select,summary){cursor:pointer}
.ex-project-card button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-project-card button:hover,.ex-project-card button[aria-pressed=true]{background:#8883}
.ex-project-card button:disabled{opacity:.4;cursor:default}
.ex-project-card .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-project-card .primary:hover{opacity:.84}
.ex-project-card .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-project-card .r+.r{margin-top:9px}
.ex-project-card .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-project-card .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-project-card .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-project-card .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-project-card .tabs button[aria-pressed=true],.ex-project-card .tabs button:hover{color:inherit;background:#8883}
.ex-project-card small,.ex-project-card .quiet{color:var(--dim);font-weight:430}
.ex-project-card small{font-size:11.5px}
.ex-project-card .push{margin-left:auto}
.ex-project-card .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-project-card hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-project-card progress{accent-color:var(--blue)}
.ex-project-card :is(h2,h3,p){margin:0}
.ex-project-card button svg{flex:none}
.ex-project-card option{background:var(--plate)}
@container(max-width:620px){.ex-project-card .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-project-card .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-project-card *{animation:none!important;transition:none!important}}
`}),e.jsxs("div",{className:"box",onPointerEnter:()=>t(!0),onPointerLeave:()=>t(!1),children:[e.jsxs("button",{onClick:()=>t(!0),style:{textAlign:"left",width:"100%",background:"none",border:0,padding:0},children:[e.jsx("span",{style:{borderRadius:"50%",padding:3,background:"conic-gradient(#249cff "+n.length*72+"deg,#8884 0deg)"},children:e.jsx("span",{style:{display:"grid",placeItems:"center",width:30,height:30,background:"var(--plate)",borderRadius:30},children:n.length})}),e.jsxs("div",{children:["Onboarding flow",e.jsx("br",{}),e.jsx(j,{color:"#ddb242",children:n.length===5?"Complete":"In progress"})," ",e.jsx("small",{children:"Due Oct 24"})]}),e.jsx("span",{className:"push",children:"Ⓜ Ⓙ Ⓟ"})]}),o&&e.jsxs(e.Fragment,{children:[e.jsx("hr",{}),["Outline milestones","Prepare copy","Create mockups","Review forms","Ship release"].map((s,i)=>e.jsxs("label",{className:"r",children:[e.jsx("input",{type:"checkbox",checked:n.includes(i),onChange:()=>l(n.includes(i)?n.filter(r=>r!==i):[...n,i])}),s]},s)),e.jsx("button",{onClick:()=>t(!1),children:"Close"})]})]})]})}m("a",Object.freeze(Object.defineProperty({__proto__:null,default:w},Symbol.toStringTag,{value:"Module"})));const k=`.demo-prompt-history {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 540px;
  width: 100%;
  margin: auto;
  color: #ededee;
  font:
    500 12px/1.45 "Inter Variable",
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
  & .end {
    margin-left: auto;
  }
  & .grow {
    flex: 1;
    min-width: 0;
  }
  & .stack {
    display: flex;
    flex-direction: column;
    gap: 7px;
  }
  & .panel {
    border: 1px solid #2c2c30;
    background: #1d1d1f;
    border-radius: 13px;
    padding: 14px;
    box-shadow: 0 3px 8px #0001;
  }
  & .tile {
    border-radius: 8px;
    background: #272729;
    border: 1px solid #313134;
    padding: 9px;
  }
  & .blue {
    color: #59adff;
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
`;function v(){const[a,o]=p.useState(["Draft a launch email for our new pricing","Make it shorter","Add a line about the free tier","Make it more playful"]),[t,n]=p.useState(-1),[l,s]=p.useState("");return e.jsxs("div",{className:"demo-prompt-history",children:[e.jsx("style",{children:k}),e.jsxs("div",{className:"panel stack",children:[e.jsxs("div",{className:"row",children:[e.jsx("b",{children:"⚯ Prompt history"}),e.jsx("small",{children:"Launch email"}),e.jsxs("small",{className:"end",children:[a.length," prompts · ",a.length-2," versions"]})]}),a.map((i,r)=>e.jsxs("div",{style:{borderLeft:"1px solid #438bd8",marginLeft:r>2?15:0},children:[e.jsxs("button",{className:"row",style:{width:"100%",opacity:r>0&&r<a.length-1?.56:1},onClick:()=>{n(r),s(i)},children:[e.jsx("span",{className:"blue",children:"⠿"}),i,e.jsxs("small",{className:"end wide",children:["launch-email.docx　$0.0",r%4+1]})]}),t===r&&e.jsxs("form",{className:"row tile",onSubmit:d=>{d.preventDefault(),o([...a,l]),n(-1)},children:[e.jsx("input",{className:"grow",value:l,required:!0,onChange:d=>s(d.target.value)}),e.jsx("button",{children:"Branch"}),e.jsx("button",{type:"button",onClick:()=>n(-1),children:"×"})]})]},r))]})]})}m("b",Object.freeze(Object.defineProperty({__proto__:null,default:v},Symbol.toStringTag,{value:"Module"})));function N({children:a,...o}){return e.jsx("div",{className:"r",...o,children:a})}function S({onAction:a}){const o=[["Summarize a meeting","Summarize {planning} with {the team}. List decisions and owners."],["Write release notes","Write release notes for {Relay} {2.4} for {existing users}. Keep the tone {friendly} and group changes into New, Improved and Fixed."],["Explain an error","Explain {this timeout} to {a beginner}."],["Draft a cold email","Write to {Priya} about {our new launch}."]],[t,n]=p.useState(1),[l,s]=p.useState(""),[i,r]=p.useState({}),[d,u]=p.useState(""),h=o[t][1].split(/[{}]/),f=h.map((c,x)=>i[t+"-"+x]??c).join("");return e.jsxs("div",{className:"ex-prompt-library",style:{width:"100%",maxWidth:680},children:[e.jsx("style",{children:`.ex-prompt-library{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-prompt-library *{box-sizing:border-box;min-width:0}
.ex-prompt-library :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-prompt-library :is(button,select,summary){cursor:pointer}
.ex-prompt-library button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-prompt-library button:hover,.ex-prompt-library button[aria-pressed=true]{background:#8883}
.ex-prompt-library button:disabled{opacity:.4;cursor:default}
.ex-prompt-library .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-prompt-library .primary:hover{opacity:.84}
.ex-prompt-library .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-prompt-library .r+.r{margin-top:9px}
.ex-prompt-library .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-prompt-library .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-prompt-library .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-prompt-library .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-prompt-library .tabs button[aria-pressed=true],.ex-prompt-library .tabs button:hover{color:inherit;background:#8883}
.ex-prompt-library small,.ex-prompt-library .quiet{color:var(--dim);font-weight:430}
.ex-prompt-library small{font-size:11.5px}
.ex-prompt-library .push{margin-left:auto}
.ex-prompt-library .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-prompt-library hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-prompt-library progress{accent-color:var(--blue)}
.ex-prompt-library :is(h2,h3,p){margin:0}
.ex-prompt-library button svg{flex:none}
.ex-prompt-library option{background:var(--plate)}
@container(max-width:620px){.ex-prompt-library .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-prompt-library .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-prompt-library *{animation:none!important;transition:none!important}}
.ex-prompt-library .split{display:grid;grid-template-columns:32% 1fr;gap:15px}.ex-prompt-library .split input{margin:3px 0}.ex-prompt-library p{overflow-wrap:anywhere}@container(max-width:480px){.ex-prompt-library .split{grid-template-columns:1fr}}`}),e.jsxs("div",{className:"box",children:[e.jsxs("div",{className:"split",children:[e.jsxs("div",{children:[e.jsx("b",{children:"Prompts"}),e.jsx("input",{value:l,onChange:c=>s(c.target.value),placeholder:"Search templates…"}),o.map(([c],x)=>c.toLowerCase().includes(l.toLowerCase())&&e.jsx("button",{style:{display:"block",marginTop:5},"aria-pressed":x===t,onClick:()=>{u(""),n(x)},children:c},c))]}),e.jsxs("div",{children:[e.jsx("b",{children:o[t][0]}),e.jsx("br",{}),e.jsx("br",{}),h.map((c,x)=>x%2?e.jsx("input",{"aria-label":"Variable "+x,style:{width:(i[t+"-"+x]??c).length+3+"ch",background:"#4477dd44",padding:4},value:i[t+"-"+x]??c,onChange:V=>{r({...i,[t+"-"+x]:V.target.value}),u("")}},x):c),e.jsx("hr",{}),e.jsx("small",{children:"PREVIEW"}),e.jsx("p",{className:"box",children:f})]})]}),e.jsx("hr",{}),e.jsxs(N,{children:[e.jsxs("small",{children:["~",Math.ceil(f.length/4)," tokens"]}),e.jsx("button",{className:"push",onClick:async()=>{await navigator.clipboard.writeText(f),u("Copied")},children:d||"Copy"}),e.jsx("button",{className:"primary",onClick:()=>{a?.(f),u("Selected")},children:"Use prompt →"})]})]})]})}m("c",Object.freeze(Object.defineProperty({__proto__:null,default:S},Symbol.toStringTag,{value:"Module"})));const z=`.demo-rate-limit-planner {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 580px;
  width: 100%;
  margin: auto;
  color: #ededee;
  font:
    500 12px/1.45 "Inter Variable",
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
  & .grow {
    flex: 1;
    min-width: 0;
  }
  & .stack {
    display: flex;
    flex-direction: column;
    gap: 7px;
  }
  & .panel {
    border: 1px solid #2c2c30;
    background: #1d1d1f;
    border-radius: 13px;
    padding: 14px;
    box-shadow: 0 3px 8px #0001;
  }
  & .tile {
    border-radius: 8px;
    background: #272729;
    border: 1px solid #313134;
    padding: 9px;
  }
  & .ok {
    color: #68d79b;
  }
  & .bad {
    color: #ff8478;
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
`;function C(){const[a,o]=p.useState([3,8,9,12]),t=[46,82,74,36],n=["#888","#ad71ef","#41bfb7","#e549a0"],l=Array.from({length:49},(i,r)=>a.reduce((d,u,h)=>d+t[h]*Math.max(0,1-Math.abs(u-r/2)/3),0)),s=Math.round(Math.max(...l));return e.jsxs("div",{className:"demo-rate-limit-planner",children:[e.jsx("style",{children:z}),e.jsxs("div",{className:"panel stack",children:[e.jsxs("div",{className:"row wrap",children:[e.jsx("b",{children:"Rate limit"}),e.jsxs("span",{className:"end "+(s>120?"bad":"ok"),children:["Peak ",s,"k"]}),e.jsx("button",{className:"tile",onClick:()=>o([3,8,13,18]),children:"Spread out"})]}),e.jsx("small",{children:"4 runs · 41M tokens · 120k / min"}),e.jsxs("svg",{viewBox:"0 0 500 150",children:[e.jsx("path",{d:"M110 44H495",stroke:"salmon",strokeDasharray:"2 4"}),e.jsx("polyline",{points:l.map((i,r)=>110+r*8+","+(140-i*.8)).join(" "),fill:"none",stroke:"#ba80ff",strokeWidth:"2"}),e.jsx("text",{x:"69",y:"48",fill:"salmon",fontSize:"11",children:"120k"})]}),a.map((i,r)=>e.jsxs("label",{className:"row",children:[e.jsx("span",{style:{width:"25%"},children:["Inbox triage","Lead research","Report writer","Code review"][r]}),(6+i)%24,":00",e.jsx("input",{className:"grow",style:{accentColor:n[r]},type:"range",min:"0",max:"22",value:i,onChange:d=>o(a.map((u,h)=>r===h?+d.target.value:u))}),t[r],"k"]},r)),e.jsx("small",{children:s>120?"Over limit · separate overlapping runs":"All runs under limit"})]})]})}m("r",Object.freeze(Object.defineProperty({__proto__:null,default:C},Symbol.toStringTag,{value:"Module"})));const P=`.demo-reasoning-summary {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 460px;
  width: 100%;
  margin: auto;
  color: #ededee;
  font:
    500 14px/1.45 "Inter Variable",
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
  & .end {
    margin-left: auto;
  }
  & .stack {
    display: flex;
    flex-direction: column;
    gap: 7px;
  }
  & .panel {
    border: 1px solid #2c2c30;
    background: #1d1d1f;
    border-radius: 13px;
    padding: 14px;
    box-shadow: 0 3px 8px #0001;
  }
  & .rule {
    border-top: 1px solid #353539;
    padding-top: 10px;
    margin-top: 10px;
  }
  & .grid {
    display: grid;
    gap: 8px;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  & .mark {
    color: #429bff;
    font-weight: bold;
    letter-spacing: 0;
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
`;function _({value:a,color:o="#419dfa",height:t=6}){return e.jsx("div",{style:{height:t,background:"#ffffff11",borderRadius:4,overflow:"hidden"},children:e.jsx("div",{style:{width:Math.min(100,a)+"%",height:"100%",background:o,transition:"width .4s"}})})}function R(){const[a,o]=p.useState(!1),[t,n]=p.useState(-1),l=[3.3,2.2,1.6,1.8],s=["#ff4e3a","#e4b822","#60c794","#239eff"];return e.jsxs("div",{className:"demo-reasoning-summary",children:[e.jsx("style",{children:P}),e.jsxs("div",{className:"panel stack",children:[e.jsxs("div",{className:"row",children:[e.jsx("span",{className:"mark",children:"⠿"}),"Reasoning",e.jsx("b",{className:"end",children:"8.9s"})]}),e.jsx("div",{className:"row",style:{gap:2,margin:"10px 0"},children:l.map((i,r)=>e.jsx("div",{style:{flex:i},children:e.jsx(_,{value:100,color:s[r],height:8})},i))}),e.jsx("div",{className:"grid",children:["Search","Analyze","Code","Test"].map((i,r)=>e.jsxs("button",{className:"row","aria-pressed":t===r,onClick:()=>n(t===r?-1:r),children:[e.jsx("span",{style:{color:s[r]},children:"◈"}),i,e.jsxs("b",{className:"end",children:[l[r],"s"]})]},i))}),e.jsx("div",{className:"rule stack",children:["Claude Opus 5.5","Grok 5","GPT-5.5"].map((i,r)=>e.jsxs("div",{className:"row",style:{opacity:t===-1||Math.min(2,t)===r?1:.4},children:["✦ ",i,e.jsx("small",{className:"end",children:["Researching 3.3s","Analyzing 2.2s","Solving 3.4s"][r]})]},i))}),e.jsx("button",{className:"rule",onClick:()=>o(!a),children:"◉ ◈ ◍ ◇　Searched 24 sources　☷"}),a&&e.jsx("small",{children:"GitHub · 9　Notion · 6　Linear · 5　Figma · 4"})]})]})}m("d",Object.freeze(Object.defineProperty({__proto__:null,default:R},Symbol.toStringTag,{value:"Module"})));const M=`.demo-repo-map {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 560px;
  width: 100%;
  margin: auto;
  color: #ededee;
  font:
    500 10px/1.45 "Inter Variable",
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
  & .end {
    margin-left: auto;
  }
  & .stack {
    display: flex;
    flex-direction: column;
    gap: 7px;
  }
  & .clip {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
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
`;function O({labels:a,value:o,onChange:t}){return e.jsx("div",{className:"tabs",children:a.map((n,l)=>e.jsx("button",{"aria-pressed":l===o,onClick:()=>t(l),children:n},n))})}function T(){const[a,o]=p.useState(-1),[t,n]=p.useState(null),l="layout.tsx page.ts page.tsx auth.ts session.ts auth.test.ts session.test.ts home.tsx route.ts login.spec.ts LoginForm.tsx Sidebar.tsx Dialog.tsx api.ts db.ts auth.md package.json Header.tsx Toast.tsx utils.ts setup.md README.md index.ts".split(" "),s=["#3b3248","#2a4049","#32433c","#2d2d30"];return e.jsxs("div",{className:"demo-repo-map",children:[e.jsx("style",{children:M}),e.jsxs("div",{className:"stack",children:[e.jsxs("div",{className:"row",children:[e.jsx("b",{children:"▱ acme/web"}),e.jsx("small",{children:"feat/token-refresh"}),e.jsx("small",{className:"end",children:"12 of 23 files changed"})]}),e.jsx(O,{value:a,onChange:i=>o(a===i?-1:i),labels:["⠿ Auth agent","⠿ UI agent","⠿ Test agent"]}),e.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(9,minmax(0,1fr))",gridAutoFlow:"dense",gridAutoRows:43,gap:3},children:l.map((i,r)=>{const d=r%2?3:r%3;return e.jsxs("button",{className:"clip",style:{gridColumn:"span "+(r%3===0?2:1),gridRow:"span "+(r%4<2?2:1),background:s[d],padding:4,opacity:a<0||a===d?1:.4,outline:t===r?"1px dashed #569cff":"none"},onClick:()=>n(r),children:[i,e.jsx("br",{}),e.jsx("small",{children:d===3?90+r*7+" lines":"+"+(r+12)+" −"+r})]},i)})}),t!==null&&e.jsxs("small",{children:["src/",l[t]," · ",90+t*7," lines"]})]})]})}m("e",Object.freeze(Object.defineProperty({__proto__:null,default:T},Symbol.toStringTag,{value:"Module"})));const I=`.demo-rerank-list {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 390px;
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
  & .end {
    margin-left: auto;
  }
  & .grow {
    flex: 1;
    min-width: 0;
  }
  & .stack {
    display: flex;
    flex-direction: column;
    gap: 7px;
  }
  & .panel {
    border: 1px solid #2c2c30;
    background: #1d1d1f;
    border-radius: 13px;
    padding: 14px;
    box-shadow: 0 3px 8px #0001;
  }
  & .tile {
    border-radius: 8px;
    background: #272729;
    border: 1px solid #313134;
    padding: 9px;
  }
  & .clip {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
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
`;function A({value:a,color:o="#419dfa",height:t=6}){return e.jsx("div",{style:{height:t,background:"#ffffff11",borderRadius:4,overflow:"hidden"},children:e.jsx("div",{style:{width:Math.min(100,a)+"%",height:"100%",background:o,transition:"width .4s"}})})}function L(a,o,t=1e3){const[n,l]=g.useState(a),[s,i]=g.useState(!0);return g.useEffect(()=>{if(s&&n<o){const d=setTimeout(()=>l(n+1),t);return()=>clearTimeout(d)}},[n,s,o,t]),[n,e.jsx("button",{onClick:()=>{n===o&&l(0),i(n===o||!s)},children:n===o?"Replay":s?"Pause":"Resume"}),l]}function E(){const[a,o]=L(1,6,1300),[t,n]=p.useState(-1),l=["Billing › Payment methods","Billing › Pending holds","Pricing","Charged twice on the 1st","Refunds","Invoices › Proration"],s=[.22,.93,.12,.98,.62,.34],i=[0,1,2,3,4,5];return a===6&&i.sort((r,d)=>s[d]-s[r]),e.jsxs("div",{className:"demo-rerank-list",children:[e.jsx("style",{children:I}),e.jsxs("div",{className:"panel stack",children:[e.jsxs("div",{className:"row",children:[e.jsx("b",{children:"⠿　Reranker"}),e.jsxs("small",{className:"end",children:["Reranking ",a,"/6"]}),o]}),e.jsx("b",{children:"⌕　Why was my card charged twice?"}),e.jsxs("div",{className:"tile stack",children:[e.jsx("small",{children:"6 chunks　　　　　　Relevance"}),i.map((r,d)=>e.jsxs("button",{className:"row","aria-pressed":t===r,onClick:()=>n(r),style:{borderTop:a===6&&d===3?"1px dashed #56bcff":"none",opacity:a===6&&d>2?.5:1},children:[d+1,e.jsxs("div",{className:"grow",children:[e.jsx("b",{children:l[r]}),e.jsx("div",{className:t===r?"":"clip",children:e.jsx("small",{children:["Add a card under Settings → Billing.","A pending hold may appear beside the charge.","Plans are billed monthly.","One charge was temporary and disappeared.","Refunds take 5–10 business days.","Mid-month upgrades add prorated charges."][r]})})]}),e.jsx("div",{style:{width:"12%"},children:e.jsx(A,{value:s[r]*100,color:r<a?"#368fdb":"#666"})}),s[r].toFixed(2)]},r))]})]})]})}m("f",Object.freeze(Object.defineProperty({__proto__:null,default:E},Symbol.toStringTag,{value:"Module"})))})}}));
