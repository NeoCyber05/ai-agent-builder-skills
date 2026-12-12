System.register(["./runtime.js"],(function(m,$){"use strict";var d,e;return{setters:[g=>{d=g.r,e=g.j}],execute:(function(){const g=`.demo-petri-net {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 600px;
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
  & .panel {
    border: 1px solid #2c2c30;
    background: #1d1d1f;
    border-radius: 13px;
    padding: 14px;
    box-shadow: 0 3px 8px #0001;
  }
  & .ok {
    color: #68d79b;
  }
  & .blue {
    color: #59adff;
  }
  & .grid {
    display: grid;
    gap: 8px;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  & .scroll {
    overflow: auto;
    max-width: 100%;
    scrollbar-width: thin;
  }
  & .node {
    padding: 10px;
    border: 1px solid #303034;
    border-radius: 9px;
    background: #1c1c1f;
    box-shadow: 0 2px 3px #0002;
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
`;function f({paths:a}){return e.jsx("svg",{"aria-hidden":"true",viewBox:"0 0 100 100",preserveAspectRatio:"none",style:{position:"absolute",inset:0,width:"100%",height:"100%",zIndex:-1},children:a.map(([o,i,n,l,s="#388ad2",t=1],r)=>e.jsx("path",{d:`M${o} ${i} C${(o+n)/2} ${i},${(o+n)/2} ${l},${n} ${l}`,vectorEffect:"non-scaling-stroke",stroke:s,strokeWidth:t,fill:"none"},r))})}function y(){const[a,o]=d.useState([1,2]),i=["Build API","Build UI","Write docs","Integrate","Review docs","Release"],n=[[],[],[],[0,1],[2],[3,4]];return e.jsxs("div",{className:"demo-petri-net",children:[e.jsx("style",{children:g}),e.jsxs("div",{className:"panel stack",children:[e.jsxs("div",{className:"row",children:[e.jsx("b",{children:"⠿　Ship v2.4"}),e.jsxs("small",{className:"end",children:[a.length,"/6 fired"]}),e.jsx("button",{onClick:()=>o([]),children:"Reset"})]}),e.jsx("div",{className:"scroll",children:e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(3,1fr)",minWidth:450,gap:"18px 12%",position:"relative",isolation:"isolate"},children:[e.jsx(f,{paths:[[20,16,45,50],[20,50,45,50],[20,84,45,84],[58,50,80,50],[58,84,80,50]]}),i.map((l,s)=>{const t=n[s].filter(u=>a.includes(u)).length,r=t===n[s].length,p=a.includes(s);return e.jsxs("button",{className:"node stack",disabled:p||!r,onClick:()=>o([...a,s]),style:{gridArea:[[1,1],[2,1],[3,1],[2,2],[3,2],[2,3]][s].join("/"),padding:10},children:[e.jsxs("small",{children:["⠿"," ",["Backend","Frontend","Docs","QA","Review","Release"][s]," ","agent"]}),e.jsx("b",{children:l}),e.jsx("span",{className:p?"ok":"blue",children:p?"✓ Done":r?s===5?"Approve":"● Fire":t+"/"+n[s].length+" inputs"})]},l)})]})})]})]})}m("p",Object.freeze(Object.defineProperty({__proto__:null,default:y},Symbol.toStringTag,{value:"Module"})));const j=`.demo-plan-vs-actual {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 585px;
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
`;function w(){const[a,o]=d.useState(-1),i=[20,40,60,30,45,35,15],n=[16,52,85,28,38,55,14];return e.jsxs("div",{className:"demo-plan-vs-actual",children:[e.jsx("style",{children:j}),e.jsxs("div",{className:"panel stack",children:[e.jsxs("div",{className:"row wrap",children:[e.jsx("b",{children:"☷ Plan vs actual"}),e.jsx("small",{children:"Ship the pricing page"}),e.jsx("span",{className:"end",children:"3:32 / 2:55"}),e.jsx("span",{className:"warn",children:"+38s behind"})]}),e.jsxs("div",{className:"rule",children:[e.jsxs("div",{className:"row",children:[e.jsx("small",{children:"STEP"}),e.jsx("small",{className:"end",children:"0:30　　 1:00　　 1:30　　 2:00　　 2:30　　 3:00"})]}),["Read the brief","Draft the copy","Build the layout","Write the tests","Wire up Stripe","Run tests and fix","Open the pull request"].map((l,s)=>{const t=n[s]-i[s];return e.jsxs("button",{className:"row","aria-pressed":s===a,onClick:()=>o(s),style:{width:"100%"},children:[e.jsxs("span",{style:{width:"29%"},children:["✓ ",l]}),e.jsx("div",{className:"grow chart",style:{height:18},children:e.jsx("div",{style:{position:"absolute",top:4,left:[0,7,7,28,39,55,72][s]+"%",height:11,width:n[s]/2.7+"%",background:t>0?"#835022":"#564568",outline:"1px dashed #888"}})}),e.jsxs("small",{className:t>0?"warn":"ok",children:[t>0?"+":"",t,"s"]})]},l)})]}),e.jsx("small",{className:"rule",children:a<0?"▢ Plan　■ Actual　■ Over plan　　ETA 3:33":"Planned "+i[a]+"s · Actual "+n[a]+"s"})]})]})}m("a",Object.freeze(Object.defineProperty({__proto__:null,default:w},Symbol.toStringTag,{value:"Module"})));function k({children:a,color:o="#64baff"}){return e.jsx("span",{style:{fontSize:"0.86em",borderRadius:5,padding:"3px 6px",background:o+"20",color:o},children:a})}function v({onAction:a}){const[o,i]=d.useState(!1),[n,l]=d.useState([0,1,2]);return e.jsxs("div",{className:"ex-project-card",style:{width:"100%",maxWidth:390},children:[e.jsx("style",{children:`.ex-project-card{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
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
`}),e.jsxs("div",{className:"box",onPointerEnter:()=>i(!0),onPointerLeave:()=>i(!1),children:[e.jsxs("button",{onClick:()=>i(!0),style:{textAlign:"left",width:"100%",background:"none",border:0,padding:0},children:[e.jsx("span",{style:{borderRadius:"50%",padding:3,background:"conic-gradient(#249cff "+n.length*72+"deg,#8884 0deg)"},children:e.jsx("span",{style:{display:"grid",placeItems:"center",width:30,height:30,background:"var(--plate)",borderRadius:30},children:n.length})}),e.jsxs("div",{children:["Onboarding flow",e.jsx("br",{}),e.jsx(k,{color:"#ddb242",children:n.length===5?"Complete":"In progress"})," ",e.jsx("small",{children:"Due Oct 24"})]}),e.jsx("span",{className:"push",children:"Ⓜ Ⓙ Ⓟ"})]}),o&&e.jsxs(e.Fragment,{children:[e.jsx("hr",{}),["Outline milestones","Prepare copy","Create mockups","Review forms","Ship release"].map((s,t)=>e.jsxs("label",{className:"r",children:[e.jsx("input",{type:"checkbox",checked:n.includes(t),onChange:()=>l(n.includes(t)?n.filter(r=>r!==t):[...n,t])}),s]},s)),e.jsx("button",{onClick:()=>i(!1),children:"Close"})]})]})]})}m("b",Object.freeze(Object.defineProperty({__proto__:null,default:v},Symbol.toStringTag,{value:"Module"})));const N=`.demo-prompt-history {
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
`;function S(){const[a,o]=d.useState(["Draft a launch email for our new pricing","Make it shorter","Add a line about the free tier","Make it more playful"]),[i,n]=d.useState(-1),[l,s]=d.useState("");return e.jsxs("div",{className:"demo-prompt-history",children:[e.jsx("style",{children:N}),e.jsxs("div",{className:"panel stack",children:[e.jsxs("div",{className:"row",children:[e.jsx("b",{children:"⚯ Prompt history"}),e.jsx("small",{children:"Launch email"}),e.jsxs("small",{className:"end",children:[a.length," prompts · ",a.length-2," versions"]})]}),a.map((t,r)=>e.jsxs("div",{style:{borderLeft:"1px solid #438bd8",marginLeft:r>2?15:0},children:[e.jsxs("button",{className:"row",style:{width:"100%",opacity:r>0&&r<a.length-1?.56:1},onClick:()=>{n(r),s(t)},children:[e.jsx("span",{className:"blue",children:"⠿"}),t,e.jsxs("small",{className:"end wide",children:["launch-email.docx　$0.0",r%4+1]})]}),i===r&&e.jsxs("form",{className:"row tile",onSubmit:p=>{p.preventDefault(),o([...a,l]),n(-1)},children:[e.jsx("input",{className:"grow",value:l,required:!0,onChange:p=>s(p.target.value)}),e.jsx("button",{children:"Branch"}),e.jsx("button",{type:"button",onClick:()=>n(-1),children:"×"})]})]},r))]})]})}m("c",Object.freeze(Object.defineProperty({__proto__:null,default:S},Symbol.toStringTag,{value:"Module"})));function z({children:a,...o}){return e.jsx("div",{className:"r",...o,children:a})}function C({onAction:a}){const o=[["Summarize a meeting","Summarize {planning} with {the team}. List decisions and owners."],["Write release notes","Write release notes for {Relay} {2.4} for {existing users}. Keep the tone {friendly} and group changes into New, Improved and Fixed."],["Explain an error","Explain {this timeout} to {a beginner}."],["Draft a cold email","Write to {Priya} about {our new launch}."]],[i,n]=d.useState(1),[l,s]=d.useState(""),[t,r]=d.useState({}),[p,u]=d.useState(""),b=o[i][1].split(/[{}]/),h=b.map((c,x)=>t[i+"-"+x]??c).join("");return e.jsxs("div",{className:"ex-prompt-library",style:{width:"100%",maxWidth:680},children:[e.jsx("style",{children:`.ex-prompt-library{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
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
.ex-prompt-library .split{display:grid;grid-template-columns:32% 1fr;gap:15px}.ex-prompt-library .split input{margin:3px 0}.ex-prompt-library p{overflow-wrap:anywhere}@container(max-width:480px){.ex-prompt-library .split{grid-template-columns:1fr}}`}),e.jsxs("div",{className:"box",children:[e.jsxs("div",{className:"split",children:[e.jsxs("div",{children:[e.jsx("b",{children:"Prompts"}),e.jsx("input",{value:l,onChange:c=>s(c.target.value),placeholder:"Search templates…"}),o.map(([c],x)=>c.toLowerCase().includes(l.toLowerCase())&&e.jsx("button",{style:{display:"block",marginTop:5},"aria-pressed":x===i,onClick:()=>{u(""),n(x)},children:c},c))]}),e.jsxs("div",{children:[e.jsx("b",{children:o[i][0]}),e.jsx("br",{}),e.jsx("br",{}),b.map((c,x)=>x%2?e.jsx("input",{"aria-label":"Variable "+x,style:{width:(t[i+"-"+x]??c).length+3+"ch",background:"#4477dd44",padding:4},value:t[i+"-"+x]??c,onChange:L=>{r({...t,[i+"-"+x]:L.target.value}),u("")}},x):c),e.jsx("hr",{}),e.jsx("small",{children:"PREVIEW"}),e.jsx("p",{className:"box",children:h})]})]}),e.jsx("hr",{}),e.jsxs(z,{children:[e.jsxs("small",{children:["~",Math.ceil(h.length/4)," tokens"]}),e.jsx("button",{className:"push",onClick:async()=>{await navigator.clipboard.writeText(h),u("Copied")},children:p||"Copy"}),e.jsx("button",{className:"primary",onClick:()=>{a?.(h),u("Selected")},children:"Use prompt →"})]})]})]})}m("d",Object.freeze(Object.defineProperty({__proto__:null,default:C},Symbol.toStringTag,{value:"Module"})));const _=`.demo-rate-limit-planner {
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
`;function P(){const[a,o]=d.useState([3,8,9,12]),i=[46,82,74,36],n=["#888","#ad71ef","#41bfb7","#e549a0"],l=Array.from({length:49},(t,r)=>a.reduce((p,u,b)=>p+i[b]*Math.max(0,1-Math.abs(u-r/2)/3),0)),s=Math.round(Math.max(...l));return e.jsxs("div",{className:"demo-rate-limit-planner",children:[e.jsx("style",{children:_}),e.jsxs("div",{className:"panel stack",children:[e.jsxs("div",{className:"row wrap",children:[e.jsx("b",{children:"Rate limit"}),e.jsxs("span",{className:"end "+(s>120?"bad":"ok"),children:["Peak ",s,"k"]}),e.jsx("button",{className:"tile",onClick:()=>o([3,8,13,18]),children:"Spread out"})]}),e.jsx("small",{children:"4 runs · 41M tokens · 120k / min"}),e.jsxs("svg",{viewBox:"0 0 500 150",children:[e.jsx("path",{d:"M110 44H495",stroke:"salmon",strokeDasharray:"2 4"}),e.jsx("polyline",{points:l.map((t,r)=>110+r*8+","+(140-t*.8)).join(" "),fill:"none",stroke:"#ba80ff",strokeWidth:"2"}),e.jsx("text",{x:"69",y:"48",fill:"salmon",fontSize:"11",children:"120k"})]}),a.map((t,r)=>e.jsxs("label",{className:"row",children:[e.jsx("span",{style:{width:"25%"},children:["Inbox triage","Lead research","Report writer","Code review"][r]}),(6+t)%24,":00",e.jsx("input",{className:"grow",style:{accentColor:n[r]},type:"range",min:"0",max:"22",value:t,onChange:p=>o(a.map((u,b)=>r===b?+p.target.value:u))}),i[r],"k"]},r)),e.jsx("small",{children:s>120?"Over limit · separate overlapping runs":"All runs under limit"})]})]})}m("r",Object.freeze(Object.defineProperty({__proto__:null,default:P},Symbol.toStringTag,{value:"Module"})));const R=`.demo-reasoning-summary {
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
`;function I({value:a,color:o="#419dfa",height:i=6}){return e.jsx("div",{style:{height:i,background:"#ffffff11",borderRadius:4,overflow:"hidden"},children:e.jsx("div",{style:{width:Math.min(100,a)+"%",height:"100%",background:o,transition:"width .4s"}})})}function M(){const[a,o]=d.useState(!1),[i,n]=d.useState(-1),l=[3.3,2.2,1.6,1.8],s=["#ff4e3a","#e4b822","#60c794","#239eff"];return e.jsxs("div",{className:"demo-reasoning-summary",children:[e.jsx("style",{children:R}),e.jsxs("div",{className:"panel stack",children:[e.jsxs("div",{className:"row",children:[e.jsx("span",{className:"mark",children:"⠿"}),"Reasoning",e.jsx("b",{className:"end",children:"8.9s"})]}),e.jsx("div",{className:"row",style:{gap:2,margin:"10px 0"},children:l.map((t,r)=>e.jsx("div",{style:{flex:t},children:e.jsx(I,{value:100,color:s[r],height:8})},t))}),e.jsx("div",{className:"grid",children:["Search","Analyze","Code","Test"].map((t,r)=>e.jsxs("button",{className:"row","aria-pressed":i===r,onClick:()=>n(i===r?-1:r),children:[e.jsx("span",{style:{color:s[r]},children:"◈"}),t,e.jsxs("b",{className:"end",children:[l[r],"s"]})]},t))}),e.jsx("div",{className:"rule stack",children:["Claude Opus 5.5","Grok 5","GPT-5.5"].map((t,r)=>e.jsxs("div",{className:"row",style:{opacity:i===-1||Math.min(2,i)===r?1:.4},children:["✦ ",t,e.jsx("small",{className:"end",children:["Researching 3.3s","Analyzing 2.2s","Solving 3.4s"][r]})]},t))}),e.jsx("button",{className:"rule",onClick:()=>o(!a),children:"◉ ◈ ◍ ◇　Searched 24 sources　☷"}),a&&e.jsx("small",{children:"GitHub · 9　Notion · 6　Linear · 5　Figma · 4"})]})]})}m("e",Object.freeze(Object.defineProperty({__proto__:null,default:M},Symbol.toStringTag,{value:"Module"})));const O=`.demo-repo-map {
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
`;function A({labels:a,value:o,onChange:i}){return e.jsx("div",{className:"tabs",children:a.map((n,l)=>e.jsx("button",{"aria-pressed":l===o,onClick:()=>i(l),children:n},n))})}function T(){const[a,o]=d.useState(-1),[i,n]=d.useState(null),l="layout.tsx page.ts page.tsx auth.ts session.ts auth.test.ts session.test.ts home.tsx route.ts login.spec.ts LoginForm.tsx Sidebar.tsx Dialog.tsx api.ts db.ts auth.md package.json Header.tsx Toast.tsx utils.ts setup.md README.md index.ts".split(" "),s=["#3b3248","#2a4049","#32433c","#2d2d30"];return e.jsxs("div",{className:"demo-repo-map",children:[e.jsx("style",{children:O}),e.jsxs("div",{className:"stack",children:[e.jsxs("div",{className:"row",children:[e.jsx("b",{children:"▱ acme/web"}),e.jsx("small",{children:"feat/token-refresh"}),e.jsx("small",{className:"end",children:"12 of 23 files changed"})]}),e.jsx(A,{value:a,onChange:t=>o(a===t?-1:t),labels:["⠿ Auth agent","⠿ UI agent","⠿ Test agent"]}),e.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(9,minmax(0,1fr))",gridAutoFlow:"dense",gridAutoRows:43,gap:3},children:l.map((t,r)=>{const p=r%2?3:r%3;return e.jsxs("button",{className:"clip",style:{gridColumn:"span "+(r%3===0?2:1),gridRow:"span "+(r%4<2?2:1),background:s[p],padding:4,opacity:a<0||a===p?1:.4,outline:i===r?"1px dashed #569cff":"none"},onClick:()=>n(r),children:[t,e.jsx("br",{}),e.jsx("small",{children:p===3?90+r*7+" lines":"+"+(r+12)+" −"+r})]},t)})}),i!==null&&e.jsxs("small",{children:["src/",l[i]," · ",90+i*7," lines"]})]})]})}m("f",Object.freeze(Object.defineProperty({__proto__:null,default:T},Symbol.toStringTag,{value:"Module"})))})}}));
