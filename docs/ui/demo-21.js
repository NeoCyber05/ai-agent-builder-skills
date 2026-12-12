System.register(["./runtime.js"],(function(b,K){"use strict";var p,e,w,N;return{setters:[k=>{p=k.r,e=k.j,w=k.R,N=k.G}],execute:(function(){const k=`.demo-memory-graph {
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
`;function z({paths:i}){return e.jsx("svg",{"aria-hidden":"true",viewBox:"0 0 100 100",preserveAspectRatio:"none",style:{position:"absolute",inset:0,width:"100%",height:"100%",zIndex:-1},children:i.map(([r,a,t,s,n="#388ad2",l=1],o)=>e.jsx("path",{d:`M${r} ${a} C${(r+t)/2} ${a},${(r+t)/2} ${s},${t} ${s}`,vectorEffect:"non-scaling-stroke",stroke:n,strokeWidth:l,fill:"none"},o))})}function P(){const[i,r]=p.useState(0),[a,t]=p.useState(""),[s,n]=p.useState(0),l=["Likes dark mockups|redesign-drafts.fig","Redesign ships Dec 4|kickoff-notes.docx","Prefers short answers|Chat · Feedback","Product designer at Lumen|maya-cv.pdf","Q4 design budget €48k|Finance · Notion"],o=["Vercel|Deployed a preview","Notion|Read standup notes","GitHub|Opened PR #482","Linear|Listed redesign issues","Figma|Reviewed a draft"],u=["Assistant"];function h(m){return e.jsx("div",{className:"stack",children:m.map(d=>e.jsxs("button",{className:"node",style:{padding:9},"aria-pressed":a===d,onClick:()=>t(d),children:[e.jsxs("b",{children:["◈　",d.split("|")[0]]}),e.jsx("br",{}),e.jsx("small",{children:d.split("|")[1]})]},d))})}return e.jsxs("div",{className:"demo-memory-graph",children:[e.jsx("style",{children:k}),e.jsxs("div",{className:"stack",children:[e.jsxs("div",{className:"row",children:[e.jsx("b",{children:"What Assistant knows and can reach"}),e.jsx("small",{className:"end",children:"5 memories · 5 tools"})]}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",alignItems:"center",gap:"7%",position:"relative",isolation:"isolate"},children:[e.jsx(z,{paths:[...l.map((m,d)=>[25,10+20*d,45,50]),...o.map((m,d)=>[54,50,76,(d+.5)*100/o.length,d>0&&o.length===4?"#444":"#388ad2"])]}),h(l),e.jsxs("div",{className:"node",children:[e.jsxs("b",{children:["⠿　",u[i]]}),e.jsx("p",{children:e.jsx("small",{children:"Personal assistant"})})]}),h(o)]}),a&&e.jsxs("div",{className:"tile row wrap",children:[a.replace("|"," · "),e.jsx("button",{className:"end",onClick:()=>t(""),children:"Close"})]})]})]})}b("m",Object.freeze(Object.defineProperty({__proto__:null,default:P},Symbol.toStringTag,{value:"Module"})));const C=`.demo-memory-panel {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 360px;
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
  & .rule {
    border-top: 1px solid #353539;
    padding-top: 10px;
    margin-top: 10px;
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
  & .scroll {
    overflow: auto;
    max-width: 100%;
    scrollbar-width: thin;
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
`;function $({labels:i,value:r,onChange:a}){return e.jsx("div",{className:"tabs",children:i.map((t,s)=>e.jsx("button",{"aria-pressed":s===r,onClick:()=>a(s),children:t},t))})}function R(){const[i,r]=p.useState(!0),[a,t]=p.useState(0),[s,n]=p.useState(""),[l,o]=p.useState(-1),[u,h]=p.useState(null),[m,d]=p.useState(["Prefers TypeScript examples over plain JavaScript","Likes short answers first, details only when asked","Designs with Inter and a 4px spacing grid","Product designer and front-end developer at a small studio","Ships with React, Vite and Tailwind","Works in Central European Time","Pricing launch in December","Redesign the workspace"].map((c,x)=>({text:c,paused:x===1,group:x<3?1:x<6?2:3}))),f=["All","Preferences","Work","Projects"];function g(c,x){h(m),d(x?m.map((j,v)=>v===c?{...j,...x}:j):m.filter((j,v)=>v!==c)),o(-1)}return e.jsxs("div",{className:"demo-memory-panel",children:[e.jsx("style",{children:C}),e.jsxs("div",{className:"panel stack",children:[e.jsxs("div",{className:"row",children:[e.jsxs("b",{children:["Memory　",m.length]}),e.jsxs("label",{className:"end",children:["Use memory"," ",e.jsx("input",{type:"checkbox",checked:i,onChange:()=>r(!i)})]})]}),e.jsx($,{labels:f,value:a,onChange:t}),e.jsx("input",{placeholder:"Search memories…",value:s,onChange:c=>n(c.target.value)}),e.jsx("div",{className:"rule stack scroll",style:{maxHeight:275,opacity:i?1:.5},children:m.map((c,x)=>(!a||c.group===a)&&c.text.toLowerCase().includes(s.toLowerCase())&&e.jsxs("div",{children:[m[x-1]?.group!==c.group&&e.jsx("small",{children:f[c.group].toUpperCase()}),l===x?e.jsxs("form",{className:"tile",onSubmit:j=>{j.preventDefault(),g(x,{text:j.target.elements.memory.value})},children:[e.jsx("input",{style:{width:"100%"},defaultValue:c.text,name:"memory",autoFocus:!0,required:!0}),e.jsx("button",{children:"Save"}),e.jsx("button",{type:"button",onClick:()=>g(x,{paused:!c.paused}),children:c.paused?"Resume":"Pause"}),e.jsx("button",{type:"button",onClick:()=>g(x,null),children:"Forget"})]}):e.jsxs("button",{disabled:!i,onClick:()=>o(x),children:[c.text,e.jsx("br",{}),e.jsxs("small",{children:["From chat · Oct ",12-x,"　",c.paused?"Paused":""]})]})]},x))}),e.jsxs("div",{className:"row rule",children:[e.jsx("button",{disabled:!i,onClick:()=>{d([{text:"",group:a||1},...m]),n(""),o(0)},children:"＋ New memory"}),u&&e.jsx("button",{className:"end",onClick:()=>{d(u),h(null),o(-1)},children:"Undo"})]})]})]})}b("a",Object.freeze(Object.defineProperty({__proto__:null,default:R},Symbol.toStringTag,{value:"Module"})));function y({children:i,...r}){return e.jsx("div",{className:"r",...r,children:i})}function _({children:i,color:r="#64baff"}){return e.jsx("span",{style:{fontSize:"0.86em",borderRadius:5,padding:"3px 6px",background:r+"20",color:r},children:i})}function M({onAction:i}){const[r,a]=p.useState(20),t=[1800,2200,2800,2750,3100,2150,2420,2510,2600,1700,990,3300,3100,1450,2360,2320,1780,2180,2460,3100,2228];return e.jsxs("div",{className:"ex-metering-chart",style:{width:"100%",maxWidth:635},children:[e.jsx("style",{children:`.ex-metering-chart{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-metering-chart *{box-sizing:border-box;min-width:0}
.ex-metering-chart :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-metering-chart :is(button,select,summary){cursor:pointer}
.ex-metering-chart button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-metering-chart button:hover,.ex-metering-chart button[aria-pressed=true]{background:#8883}
.ex-metering-chart button:disabled{opacity:.4;cursor:default}
.ex-metering-chart .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-metering-chart .primary:hover{opacity:.84}
.ex-metering-chart .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-metering-chart .r+.r{margin-top:9px}
.ex-metering-chart .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-metering-chart .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-metering-chart .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-metering-chart .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-metering-chart .tabs button[aria-pressed=true],.ex-metering-chart .tabs button:hover{color:inherit;background:#8883}
.ex-metering-chart small,.ex-metering-chart .quiet{color:var(--dim);font-weight:430}
.ex-metering-chart small{font-size:11.5px}
.ex-metering-chart .push{margin-left:auto}
.ex-metering-chart .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-metering-chart hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-metering-chart progress{accent-color:var(--blue)}
.ex-metering-chart :is(h2,h3,p){margin:0}
.ex-metering-chart button svg{flex:none}
.ex-metering-chart option{background:var(--plate)}
@container(max-width:620px){.ex-metering-chart .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-metering-chart .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-metering-chart *{animation:none!important;transition:none!important}}
.ex-metering-chart .columns{margin:18px 0 6px;height:205px;display:flex;align-items:flex-end;justify-content:space-evenly;background:repeating-linear-gradient(to top,#8883 0 1px,transparent 1px 33%)}.ex-metering-chart .columns button{padding:0;width:2.5%;border-radius:5px 5px 0 0;transition:height .35s}`}),e.jsxs("div",{className:"box",children:[e.jsxs(y,{children:[e.jsx("b",{children:"API calls"}),e.jsx(_,{color:"#ff6ab0",children:"● Real-time"}),e.jsx("small",{className:"push",children:"Sep 1 – Sep 21"})]}),e.jsxs(y,{children:[e.jsx("small",{children:"Total volume"}),"$53,838　",e.jsxs("small",{children:["Sep ",r+1]}),t[r].toLocaleString()," calls"]}),e.jsx("div",{className:"columns",children:t.map((s,n)=>e.jsx("button",{"aria-label":"Sep "+(n+1)+" · "+s,onPointerEnter:()=>a(n),onFocus:()=>a(n),style:{height:s/42+"%",background:"linear-gradient(hsl("+(188+90*Math.sin(n*.15))+" 58% 75%),#6776ff33)",opacity:r===n?1:.75}},n))}),e.jsxs(y,{style:{justifyContent:"space-around"},children:[e.jsx("small",{children:"Sep 5"}),e.jsx("small",{children:"Sep 11"}),e.jsx("small",{children:"Sep 17"})]})]})]})}b("b",Object.freeze(Object.defineProperty({__proto__:null,default:M},Symbol.toStringTag,{value:"Module"})));function S({children:i,...r}){return e.jsx("div",{className:"r",...r,children:i})}function T({onAction:i}){const[r,a]=p.useState(1),[t,s]=p.useState(!0),[n,l]=p.useState(0),o=[["Opus 5.5","Hardest problems",2,5,5],["Sonnet 5.5","Everyday work",4,4,3],["Haiku 5.5","Quick and light",5,2,1],["Auto","Picks per message",3,4,2]];return e.jsxs("div",{className:"ex-model-picker",style:{width:"100%",maxWidth:350},children:[e.jsx("style",{children:`.ex-model-picker{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-model-picker *{box-sizing:border-box;min-width:0}
.ex-model-picker :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-model-picker :is(button,select,summary){cursor:pointer}
.ex-model-picker button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-model-picker button:hover,.ex-model-picker button[aria-pressed=true]{background:#8883}
.ex-model-picker button:disabled{opacity:.4;cursor:default}
.ex-model-picker .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-model-picker .primary:hover{opacity:.84}
.ex-model-picker .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-model-picker .r+.r{margin-top:9px}
.ex-model-picker .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-model-picker .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-model-picker .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-model-picker .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-model-picker .tabs button[aria-pressed=true],.ex-model-picker .tabs button:hover{color:inherit;background:#8883}
.ex-model-picker small,.ex-model-picker .quiet{color:var(--dim);font-weight:430}
.ex-model-picker small{font-size:11.5px}
.ex-model-picker .push{margin-left:auto}
.ex-model-picker .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-model-picker hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-model-picker progress{accent-color:var(--blue)}
.ex-model-picker :is(h2,h3,p){margin:0}
.ex-model-picker button svg{flex:none}
.ex-model-picker option{background:var(--plate)}
@container(max-width:620px){.ex-model-picker .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-model-picker .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-model-picker *{animation:none!important;transition:none!important}}
.ex-model-picker .model{width:100%;border:0;background:none;gap:10px}`}),e.jsxs("div",{className:"box",children:[e.jsxs(S,{children:[e.jsxs("button",{onClick:()=>s(!t),children:[o[r][0]," ⌄"]}),e.jsx("button",{className:"push primary",onClick:()=>i?.(o[r][0]),children:"↑"})]}),t&&e.jsxs(e.Fragment,{children:[e.jsx("hr",{}),e.jsxs(S,{children:[e.jsx("small",{children:"MODEL"}),e.jsx("small",{className:"push",children:"SPEED　QUALITY　COST"})]}),o.map(([u,h,...m],d)=>e.jsxs("button",{className:"model","aria-pressed":n===d,onPointerEnter:()=>l(d),onFocus:()=>l(d),onClick:()=>{a(d),s(!1)},children:[e.jsxs("div",{style:{flex:1,textAlign:"left"},children:[u,d===r?" ✓":"",e.jsx("br",{}),e.jsx("small",{children:h})]}),m.map((f,g)=>e.jsx("div",{style:{display:"flex",gap:2},children:Array.from({length:5},(c,x)=>e.jsx("span",{style:{height:5,width:5,background:x<f&&n===d?"#479eff":"#8885"}},x))},g))]},u)),e.jsx("hr",{}),["Extended thinking","Web search"].map(u=>e.jsxs("label",{className:"r",children:[u,e.jsx("input",{type:"checkbox",role:"switch",className:"push"})]},u)),e.jsx("hr",{}),e.jsxs("small",{children:[6-o[n][2],"s first token · $",o[n][4]*5," / M tokens"]})]})]})]})}b("c",Object.freeze(Object.defineProperty({__proto__:null,default:T},Symbol.toStringTag,{value:"Module"})));const O=`.demo-model-router {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 510px;
  width: 100%;
  margin: auto;
  color: #ededee;
  font:
    500 13px/1.45 "Inter Variable",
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
  & .ok {
    color: #68d79b;
  }
  & .tabs {
    display: flex;
    gap: 4px;
    flex-wrap: wrap;
    align-items: center;
  }
  & .big {
    font-size: 1.65em;
    font-weight: 600;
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
`;function A({value:i,color:r="#419dfa",height:a=6}){return e.jsx("div",{style:{height:a,background:"#ffffff11",borderRadius:4,overflow:"hidden"},children:e.jsx("div",{style:{width:Math.min(100,i)+"%",height:"100%",background:r,transition:"width .4s"}})})}function I({labels:i,value:r,onChange:a}){return e.jsx("div",{className:"tabs",children:i.map((t,s)=>e.jsx("button",{"aria-pressed":s===r,onClick:()=>a(s),children:t},t))})}function F({paths:i}){return e.jsx("svg",{"aria-hidden":"true",viewBox:"0 0 100 100",preserveAspectRatio:"none",style:{position:"absolute",inset:0,width:"100%",height:"100%",zIndex:-1},children:i.map(([r,a,t,s,n="#388ad2",l=1],o)=>e.jsx("path",{d:`M${r} ${a} C${(r+t)/2} ${a},${(r+t)/2} ${s},${t} ${s}`,vectorEffect:"non-scaling-stroke",stroke:n,strokeWidth:l,fill:"none"},o))})}function G(){const[i,r]=p.useState(1),a=["Claude Opus 5.5","GPT-5.5","Gemini 3 Flash","Grok 5 Fast"],t=["#e25e4c","#eabf21","#55c28b","#1c94ff"],s=[.0126,.0048,6e-4,.002],n=[[2,9,70,19],[17,42,27,14],[62,25,7,6]][i];return e.jsxs("div",{className:"demo-model-router",children:[e.jsx("style",{children:O}),e.jsxs("div",{className:"panel stack",children:[e.jsxs("div",{className:"row",children:[e.jsx("b",{children:"Model router"}),e.jsx("span",{className:"end ok",children:"● chat-prod"})]}),e.jsxs("div",{className:"row wrap",children:[e.jsx("small",{children:"Blended cost · Live policy"}),e.jsx("span",{className:"end"}),e.jsx(I,{value:i,onChange:r,labels:["Cost","Balanced","Quality"]})]}),e.jsxs("div",{children:[e.jsxs("b",{className:"big",children:["$",n.reduce((l,o,u)=>l+s[u]*o/100,0).toFixed(4)]})," ",e.jsx("small",{children:"/ 1K tokens"})]}),e.jsxs("div",{style:{position:"relative",isolation:"isolate",margin:"20px 0"},children:[e.jsx(F,{paths:n.map((l,o)=>[1,50,57,12.5+o*25,t[o],1+l/10])}),a.map((l,o)=>e.jsxs("div",{style:{marginLeft:"57%",lineHeight:"32px"},children:[e.jsx("span",{style:{color:t[o]},children:"●　✦ "}),l]},l))]}),e.jsxs("div",{className:"row",children:[e.jsx("b",{children:"Routes"}),e.jsx("small",{className:"end",children:"Share　　 p95　　 $ / 1K"})]}),a.map((l,o)=>e.jsxs("div",{className:"row",children:[e.jsx("span",{className:"grow",children:l}),e.jsx("div",{style:{width:"15%"},children:e.jsx(A,{value:n[o],color:t[o]})}),e.jsxs("small",{children:[n[o],"%　",[2.16,1.34,.51,.74][o],"s　$",s[o].toFixed(4)]})]},l))]})]})}b("d",Object.freeze(Object.defineProperty({__proto__:null,default:G},Symbol.toStringTag,{value:"Module"})));function E({children:i,...r}){return e.jsx("div",{className:"r",...r,children:i})}function L({names:i,value:r,set:a}){return e.jsx("div",{className:"tabs",children:i.split("|").map((t,s)=>e.jsx("button",{"aria-pressed":s===r,onClick:()=>a(s),children:t},t))})}function W({children:i,color:r="#64baff"}){return e.jsx("span",{style:{fontSize:"0.86em",borderRadius:5,padding:"3px 6px",background:r+"20",color:r},children:i})}function q({onAction:i}){const[r,a]=p.useState(0),[t,s]=p.useState("Tasks across all models"),n=[["Anthropic","#fc5543",4.06,"Opus|Sonnet|Haiku"],["OpenAI","#f8be0d",2.76,"GPT|Mini|Nano"],["Google","#61ca94",1.98,"Pro|Flash|Lite"],["xAI","#028fff",.96,"Grok|Mini|Fast"]],l=o=>[o.toFixed(2)+"M","$"+(o*112).toFixed(2),Math.round(o*3380)+" requests"][r];return e.jsxs("div",{className:"ex-model-usage",style:{width:"100%",maxWidth:680},children:[e.jsx("style",{children:`.ex-model-usage{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-model-usage *{box-sizing:border-box;min-width:0}
.ex-model-usage :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-model-usage :is(button,select,summary){cursor:pointer}
.ex-model-usage button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-model-usage button:hover,.ex-model-usage button[aria-pressed=true]{background:#8883}
.ex-model-usage button:disabled{opacity:.4;cursor:default}
.ex-model-usage .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-model-usage .primary:hover{opacity:.84}
.ex-model-usage .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-model-usage .r+.r{margin-top:9px}
.ex-model-usage .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-model-usage .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-model-usage .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-model-usage .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-model-usage .tabs button[aria-pressed=true],.ex-model-usage .tabs button:hover{color:inherit;background:#8883}
.ex-model-usage small,.ex-model-usage .quiet{color:var(--dim);font-weight:430}
.ex-model-usage small{font-size:11.5px}
.ex-model-usage .push{margin-left:auto}
.ex-model-usage .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-model-usage hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-model-usage progress{accent-color:var(--blue)}
.ex-model-usage :is(h2,h3,p){margin:0}
.ex-model-usage button svg{flex:none}
.ex-model-usage option{background:var(--plate)}
@container(max-width:620px){.ex-model-usage .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-model-usage .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-model-usage *{animation:none!important;transition:none!important}}
.ex-model-usage .chart{height:270px;display:flex;align-items:end;margin-top:10px;background:repeating-linear-gradient(#8882 0 1px,transparent 1px 33%)}.ex-model-usage .chart>div{width:25%;text-align:center}.ex-model-usage .chart button{margin:2px auto;padding:0;width:54%;display:block;border:0;border-radius:2px}`}),e.jsxs("div",{className:"box",children:[e.jsxs(E,{children:["This week ",e.jsx("b",{children:l(9.76)}),e.jsx(W,{color:"#4cd08d",children:"+38%"}),e.jsx("div",{className:"push",children:e.jsx(L,{names:"Tokens|Cost|Requests",value:r,set:o=>{a(o),s("Tasks across all models")}})})]}),e.jsx("div",{className:"chart",children:n.map(([o,u,h,m],d)=>e.jsxs("div",{children:[e.jsx("small",{children:l(h)}),m.split("|").map((f,g)=>{let c=h*[.18,.28,.54][g];return e.jsx("button",{"aria-label":f,onFocus:()=>s(o+" · "+f+" · "+l(c)),onPointerEnter:()=>s(o+" · "+f+" · "+l(c)),style:{background:u,opacity:.45+g*.27,height:c*(40+r*4)*Math.pow(.9,d*r)}},g)}),e.jsx("small",{children:o})]},o))}),e.jsx("hr",{}),t]})]})}b("e",Object.freeze(Object.defineProperty({__proto__:null,default:q},Symbol.toStringTag,{value:"Module"})));const D=`.demo-parallel-attempts {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 520px;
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
  & .ok {
    color: #68d79b;
  }
  & .blue {
    color: #59adff;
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
`;function B({value:i,color:r="#419dfa",height:a=6}){return e.jsx("div",{style:{height:a,background:"#ffffff11",borderRadius:4,overflow:"hidden"},children:e.jsx("div",{style:{width:Math.min(100,i)+"%",height:"100%",background:r,transition:"width .4s"}})})}function V(i,r,a=1e3){const[t,s]=w.useState(i),[n,l]=w.useState(!0);return w.useEffect(()=>{if(n&&t<r){const u=setTimeout(()=>s(t+1),a);return()=>clearTimeout(u)}},[t,n,r,a]),[t,e.jsx("button",{onClick:()=>{t===r&&s(0),l(t===r||!n)},children:t===r?"Replay":n?"Pause":"Resume"}),s]}function U(){const[i,r]=V(0,12,900),a=[56,70,53].map((s,n)=>Math.min(100,s+i*[5,6,4][n])),t=a.filter(s=>s===100).length;return e.jsxs("div",{className:"demo-parallel-attempts",children:[e.jsx("style",{children:D}),e.jsxs("div",{className:"stack",children:[e.jsxs("div",{className:"row wrap",children:[e.jsx("b",{children:"☷　Best of 3"}),e.jsx("small",{children:"Fix the flaky checkout test"}),e.jsxs("span",{className:"end",children:[t," of 3 done"]}),r]}),["Opus 5.5","GPT-6 Sol","Gemini 3.8 Pro"].map((s,n)=>e.jsxs("div",{className:"node row",children:[e.jsxs("div",{style:{width:"45%"},children:[e.jsxs("b",{children:["✦ ",s]})," ",e.jsx("small",{children:["Add a retry with backoff","Mock the payment API","Wait for the network"][n]}),e.jsx("br",{}),e.jsx("span",{className:"blue",children:a[n]<100?"Running tests "+Math.floor(a[n]/5)+"/20":"Score "+[8.1,9.4,7.5][n]})]}),e.jsx("div",{className:"grow",children:e.jsx(B,{value:a[n],color:a[n]<100?"#417caa":"#62c690"})}),a[n],"%",e.jsxs("small",{children:["$",(.17+n*.02+i*.01).toFixed(2)]})]},s)),t===3&&e.jsx("b",{className:"ok",children:"✓ GPT-6 Sol selected · 9.4"})]})]})}b("p",Object.freeze(Object.defineProperty({__proto__:null,default:U},Symbol.toStringTag,{value:"Module"})));const H=`.demo-permission-request {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 360px;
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
  & .bad {
    color: #ff8478;
  }
  & .warn {
    color: #ffb455;
  }
  & .strong {
    background: #eee;
    color: #17171a;
    font-weight: 600;
  }
  & .tabs {
    display: flex;
    gap: 4px;
    flex-wrap: wrap;
    align-items: center;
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
`;function Q({labels:i,value:r,onChange:a}){return e.jsx("div",{className:"tabs",children:i.map((t,s)=>e.jsx("button",{"aria-pressed":s===r,onClick:()=>a(s),children:t},t))})}function J(){const[i,r]=p.useState(0),[a,t]=p.useState(""),s=["Just once","1 hour","Always"];return e.jsxs("div",{className:"demo-permission-request",children:[e.jsx("style",{children:H}),e.jsx("div",{className:"panel stack",children:a?e.jsxs("div",{className:"row",children:["Push to main · ",a,e.jsx("button",{className:"end",onClick:()=>t(""),children:a==="Denied"?"Review":"Revoke"})]}):e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"row",children:[e.jsx(N,{size:19}),e.jsxs("div",{children:[e.jsx("b",{children:"Coder"})," wants to ",e.jsx("b",{children:"push to main"}),e.jsx("br",{}),e.jsx("small",{children:"acme/web"})]}),e.jsx("span",{className:"end warn",children:"⚠ Risky"})]}),e.jsx("p",{style:{marginLeft:30},children:"The fix for the flaky checkout test passed review and all 214 checks."}),e.jsx("small",{className:"rule",children:"What will happen　3"}),["src/checkout/cart.ts","tests/checkout.spec.ts","Deploys to production after the merge"].map((n,l)=>e.jsxs("div",{className:"row",children:["▧　",n,e.jsx("span",{className:"end ok",children:["+12","+31",""][l]}),e.jsx("span",{className:"bad",children:["−4","−2",""][l]})]},n)),e.jsx("div",{className:"rule",children:e.jsx(Q,{labels:s,value:i,onChange:r})}),e.jsxs("div",{className:"row",children:[e.jsx("button",{className:"end",onClick:()=>t("Denied"),children:"Deny"}),e.jsxs("button",{className:"strong",onClick:()=>t(s[i]),children:["Allow ",["once","1 hour","always"][i]," ↵"]})]})]})})]})}b("f",Object.freeze(Object.defineProperty({__proto__:null,default:J},Symbol.toStringTag,{value:"Module"})))})}}));
