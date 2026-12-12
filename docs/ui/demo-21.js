System.register(["./runtime.js"],(function(j,se){"use strict";var u,e,y,T;return{setters:[v=>{u=v.r,e=v.j,y=v.R,T=v.G}],execute:(function(){const v=`.demo-memory-panel {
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
`;function $({labels:a,value:r,onChange:i}){return e.jsx("div",{className:"tabs",children:a.map((n,s)=>e.jsx("button",{"aria-pressed":s===r,onClick:()=>i(s),children:n},n))})}function I(){const[a,r]=u.useState(!0),[i,n]=u.useState(0),[s,t]=u.useState(""),[l,o]=u.useState(-1),[c,p]=u.useState(null),[h,m]=u.useState(["Prefers TypeScript examples over plain JavaScript","Likes short answers first, details only when asked","Designs with Inter and a 4px spacing grid","Product designer and front-end developer at a small studio","Ships with React, Vite and Tailwind","Works in Central European Time","Pricing launch in December","Redesign the workspace"].map((d,x)=>({text:d,paused:x===1,group:x<3?1:x<6?2:3}))),b=["All","Preferences","Work","Projects"];function g(d,x){p(h),m(x?h.map((w,N)=>N===d?{...w,...x}:w):h.filter((w,N)=>N!==d)),o(-1)}return e.jsxs("div",{className:"demo-memory-panel",children:[e.jsx("style",{children:v}),e.jsxs("div",{className:"panel stack",children:[e.jsxs("div",{className:"row",children:[e.jsxs("b",{children:["Memory　",h.length]}),e.jsxs("label",{className:"end",children:["Use memory"," ",e.jsx("input",{type:"checkbox",checked:a,onChange:()=>r(!a)})]})]}),e.jsx($,{labels:b,value:i,onChange:n}),e.jsx("input",{placeholder:"Search memories…",value:s,onChange:d=>t(d.target.value)}),e.jsx("div",{className:"rule stack scroll",style:{maxHeight:275,opacity:a?1:.5},children:h.map((d,x)=>(!i||d.group===i)&&d.text.toLowerCase().includes(s.toLowerCase())&&e.jsxs("div",{children:[h[x-1]?.group!==d.group&&e.jsx("small",{children:b[d.group].toUpperCase()}),l===x?e.jsxs("form",{className:"tile",onSubmit:w=>{w.preventDefault(),g(x,{text:w.target.elements.memory.value})},children:[e.jsx("input",{style:{width:"100%"},defaultValue:d.text,name:"memory",autoFocus:!0,required:!0}),e.jsx("button",{children:"Save"}),e.jsx("button",{type:"button",onClick:()=>g(x,{paused:!d.paused}),children:d.paused?"Resume":"Pause"}),e.jsx("button",{type:"button",onClick:()=>g(x,null),children:"Forget"})]}):e.jsxs("button",{disabled:!a,onClick:()=>o(x),children:[d.text,e.jsx("br",{}),e.jsxs("small",{children:["From chat · Oct ",12-x,"　",d.paused?"Paused":""]})]})]},x))}),e.jsxs("div",{className:"row rule",children:[e.jsx("button",{disabled:!a,onClick:()=>{m([{text:"",group:i||1},...h]),t(""),o(0)},children:"＋ New memory"}),c&&e.jsx("button",{className:"end",onClick:()=>{m(c),p(null),o(-1)},children:"Undo"})]})]})]})}j("m",Object.freeze(Object.defineProperty({__proto__:null,default:I},Symbol.toStringTag,{value:"Module"})));function M({children:a,...r}){return e.jsx("div",{className:"r",...r,children:a})}function F({children:a,color:r="#64baff"}){return e.jsx("span",{style:{fontSize:"0.86em",borderRadius:5,padding:"3px 6px",background:r+"20",color:r},children:a})}function E({onAction:a}){const[r,i]=u.useState(20),n=[1800,2200,2800,2750,3100,2150,2420,2510,2600,1700,990,3300,3100,1450,2360,2320,1780,2180,2460,3100,2228];return e.jsxs("div",{className:"ex-metering-chart",style:{width:"100%",maxWidth:635},children:[e.jsx("style",{children:`.ex-metering-chart{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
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
.ex-metering-chart .columns{margin:18px 0 6px;height:205px;display:flex;align-items:flex-end;justify-content:space-evenly;background:repeating-linear-gradient(to top,#8883 0 1px,transparent 1px 33%)}.ex-metering-chart .columns button{padding:0;width:2.5%;border-radius:5px 5px 0 0;transition:height .35s}`}),e.jsxs("div",{className:"box",children:[e.jsxs(M,{children:[e.jsx("b",{children:"API calls"}),e.jsx(F,{color:"#ff6ab0",children:"● Real-time"}),e.jsx("small",{className:"push",children:"Sep 1 – Sep 21"})]}),e.jsxs(M,{children:[e.jsx("small",{children:"Total volume"}),"$53,838　",e.jsxs("small",{children:["Sep ",r+1]}),n[r].toLocaleString()," calls"]}),e.jsx("div",{className:"columns",children:n.map((s,t)=>e.jsx("button",{"aria-label":"Sep "+(t+1)+" · "+s,onPointerEnter:()=>i(t),onFocus:()=>i(t),style:{height:s/42+"%",background:"linear-gradient(hsl("+(188+90*Math.sin(t*.15))+" 58% 75%),#6776ff33)",opacity:r===t?1:.75}},t))}),e.jsxs(M,{style:{justifyContent:"space-around"},children:[e.jsx("small",{children:"Sep 5"}),e.jsx("small",{children:"Sep 11"}),e.jsx("small",{children:"Sep 17"})]})]})]})}j("a",Object.freeze(Object.defineProperty({__proto__:null,default:E},Symbol.toStringTag,{value:"Module"})));function A({children:a,...r}){return e.jsx("div",{className:"r",...r,children:a})}function W({onAction:a}){const[r,i]=u.useState(1),[n,s]=u.useState(!0),[t,l]=u.useState(0),o=[["Opus 5.5","Hardest problems",2,5,5],["Sonnet 5.5","Everyday work",4,4,3],["Haiku 5.5","Quick and light",5,2,1],["Auto","Picks per message",3,4,2]];return e.jsxs("div",{className:"ex-model-picker",style:{width:"100%",maxWidth:350},children:[e.jsx("style",{children:`.ex-model-picker{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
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
.ex-model-picker .model{width:100%;border:0;background:none;gap:10px}`}),e.jsxs("div",{className:"box",children:[e.jsxs(A,{children:[e.jsxs("button",{onClick:()=>s(!n),children:[o[r][0]," ⌄"]}),e.jsx("button",{className:"push primary",onClick:()=>a?.(o[r][0]),children:"↑"})]}),n&&e.jsxs(e.Fragment,{children:[e.jsx("hr",{}),e.jsxs(A,{children:[e.jsx("small",{children:"MODEL"}),e.jsx("small",{className:"push",children:"SPEED　QUALITY　COST"})]}),o.map(([c,p,...h],m)=>e.jsxs("button",{className:"model","aria-pressed":t===m,onPointerEnter:()=>l(m),onFocus:()=>l(m),onClick:()=>{i(m),s(!1)},children:[e.jsxs("div",{style:{flex:1,textAlign:"left"},children:[c,m===r?" ✓":"",e.jsx("br",{}),e.jsx("small",{children:p})]}),h.map((b,g)=>e.jsx("div",{style:{display:"flex",gap:2},children:Array.from({length:5},(d,x)=>e.jsx("span",{style:{height:5,width:5,background:x<b&&t===m?"#479eff":"#8885"}},x))},g))]},c)),e.jsx("hr",{}),["Extended thinking","Web search"].map(c=>e.jsxs("label",{className:"r",children:[c,e.jsx("input",{type:"checkbox",role:"switch",className:"push"})]},c)),e.jsx("hr",{}),e.jsxs("small",{children:[6-o[t][2],"s first token · $",o[t][4]*5," / M tokens"]})]})]})]})}j("b",Object.freeze(Object.defineProperty({__proto__:null,default:W},Symbol.toStringTag,{value:"Module"})));const q=`.demo-model-router {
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
`;function L({value:a,color:r="#419dfa",height:i=6}){return e.jsx("div",{style:{height:i,background:"#ffffff11",borderRadius:4,overflow:"hidden"},children:e.jsx("div",{style:{width:Math.min(100,a)+"%",height:"100%",background:r,transition:"width .4s"}})})}function B({labels:a,value:r,onChange:i}){return e.jsx("div",{className:"tabs",children:a.map((n,s)=>e.jsx("button",{"aria-pressed":s===r,onClick:()=>i(s),children:n},n))})}function D({paths:a}){return e.jsx("svg",{"aria-hidden":"true",viewBox:"0 0 100 100",preserveAspectRatio:"none",style:{position:"absolute",inset:0,width:"100%",height:"100%",zIndex:-1},children:a.map(([r,i,n,s,t="#388ad2",l=1],o)=>e.jsx("path",{d:`M${r} ${i} C${(r+n)/2} ${i},${(r+n)/2} ${s},${n} ${s}`,vectorEffect:"non-scaling-stroke",stroke:t,strokeWidth:l,fill:"none"},o))})}function G(){const[a,r]=u.useState(1),i=["Claude Opus 5.5","GPT-5.5","Gemini 3 Flash","Grok 5 Fast"],n=["#e25e4c","#eabf21","#55c28b","#1c94ff"],s=[.0126,.0048,6e-4,.002],t=[[2,9,70,19],[17,42,27,14],[62,25,7,6]][a];return e.jsxs("div",{className:"demo-model-router",children:[e.jsx("style",{children:q}),e.jsxs("div",{className:"panel stack",children:[e.jsxs("div",{className:"row",children:[e.jsx("b",{children:"Model router"}),e.jsx("span",{className:"end ok",children:"● chat-prod"})]}),e.jsxs("div",{className:"row wrap",children:[e.jsx("small",{children:"Blended cost · Live policy"}),e.jsx("span",{className:"end"}),e.jsx(B,{value:a,onChange:r,labels:["Cost","Balanced","Quality"]})]}),e.jsxs("div",{children:[e.jsxs("b",{className:"big",children:["$",t.reduce((l,o,c)=>l+s[c]*o/100,0).toFixed(4)]})," ",e.jsx("small",{children:"/ 1K tokens"})]}),e.jsxs("div",{style:{position:"relative",isolation:"isolate",margin:"20px 0"},children:[e.jsx(D,{paths:t.map((l,o)=>[1,50,57,12.5+o*25,n[o],1+l/10])}),i.map((l,o)=>e.jsxs("div",{style:{marginLeft:"57%",lineHeight:"32px"},children:[e.jsx("span",{style:{color:n[o]},children:"●　✦ "}),l]},l))]}),e.jsxs("div",{className:"row",children:[e.jsx("b",{children:"Routes"}),e.jsx("small",{className:"end",children:"Share　　 p95　　 $ / 1K"})]}),i.map((l,o)=>e.jsxs("div",{className:"row",children:[e.jsx("span",{className:"grow",children:l}),e.jsx("div",{style:{width:"15%"},children:e.jsx(L,{value:t[o],color:n[o]})}),e.jsxs("small",{children:[t[o],"%　",[2.16,1.34,.51,.74][o],"s　$",s[o].toFixed(4)]})]},l))]})]})}j("c",Object.freeze(Object.defineProperty({__proto__:null,default:G},Symbol.toStringTag,{value:"Module"})));function V({children:a,...r}){return e.jsx("div",{className:"r",...r,children:a})}function U({names:a,value:r,set:i}){return e.jsx("div",{className:"tabs",children:a.split("|").map((n,s)=>e.jsx("button",{"aria-pressed":s===r,onClick:()=>i(s),children:n},n))})}function H({children:a,color:r="#64baff"}){return e.jsx("span",{style:{fontSize:"0.86em",borderRadius:5,padding:"3px 6px",background:r+"20",color:r},children:a})}function Q({onAction:a}){const[r,i]=u.useState(0),[n,s]=u.useState("Tasks across all models"),t=[["Anthropic","#fc5543",4.06,"Opus|Sonnet|Haiku"],["OpenAI","#f8be0d",2.76,"GPT|Mini|Nano"],["Google","#61ca94",1.98,"Pro|Flash|Lite"],["xAI","#028fff",.96,"Grok|Mini|Fast"]],l=o=>[o.toFixed(2)+"M","$"+(o*112).toFixed(2),Math.round(o*3380)+" requests"][r];return e.jsxs("div",{className:"ex-model-usage",style:{width:"100%",maxWidth:680},children:[e.jsx("style",{children:`.ex-model-usage{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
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
.ex-model-usage .chart{height:270px;display:flex;align-items:end;margin-top:10px;background:repeating-linear-gradient(#8882 0 1px,transparent 1px 33%)}.ex-model-usage .chart>div{width:25%;text-align:center}.ex-model-usage .chart button{margin:2px auto;padding:0;width:54%;display:block;border:0;border-radius:2px}`}),e.jsxs("div",{className:"box",children:[e.jsxs(V,{children:["This week ",e.jsx("b",{children:l(9.76)}),e.jsx(H,{color:"#4cd08d",children:"+38%"}),e.jsx("div",{className:"push",children:e.jsx(U,{names:"Tokens|Cost|Requests",value:r,set:o=>{i(o),s("Tasks across all models")}})})]}),e.jsx("div",{className:"chart",children:t.map(([o,c,p,h],m)=>e.jsxs("div",{children:[e.jsx("small",{children:l(p)}),h.split("|").map((b,g)=>{let d=p*[.18,.28,.54][g];return e.jsx("button",{"aria-label":b,onFocus:()=>s(o+" · "+b+" · "+l(d)),onPointerEnter:()=>s(o+" · "+b+" · "+l(d)),style:{background:c,opacity:.45+g*.27,height:d*(40+r*4)*Math.pow(.9,m*r)}},g)}),e.jsx("small",{children:o})]},o))}),e.jsx("hr",{}),n]})]})}j("d",Object.freeze(Object.defineProperty({__proto__:null,default:Q},Symbol.toStringTag,{value:"Module"})));const J=`.demo-parallel-attempts {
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
`;function K({value:a,color:r="#419dfa",height:i=6}){return e.jsx("div",{style:{height:i,background:"#ffffff11",borderRadius:4,overflow:"hidden"},children:e.jsx("div",{style:{width:Math.min(100,a)+"%",height:"100%",background:r,transition:"width .4s"}})})}function Y(a,r,i=1e3){const[n,s]=y.useState(a),[t,l]=y.useState(!0);return y.useEffect(()=>{if(t&&n<r){const c=setTimeout(()=>s(n+1),i);return()=>clearTimeout(c)}},[n,t,r,i]),[n,e.jsx("button",{onClick:()=>{n===r&&s(0),l(n===r||!t)},children:n===r?"Replay":t?"Pause":"Resume"}),s]}function Z(){const[a,r]=Y(0,12,900),i=[56,70,53].map((s,t)=>Math.min(100,s+a*[5,6,4][t])),n=i.filter(s=>s===100).length;return e.jsxs("div",{className:"demo-parallel-attempts",children:[e.jsx("style",{children:J}),e.jsxs("div",{className:"stack",children:[e.jsxs("div",{className:"row wrap",children:[e.jsx("b",{children:"☷　Best of 3"}),e.jsx("small",{children:"Fix the flaky checkout test"}),e.jsxs("span",{className:"end",children:[n," of 3 done"]}),r]}),["Opus 5.5","GPT-6 Sol","Gemini 3.8 Pro"].map((s,t)=>e.jsxs("div",{className:"node row",children:[e.jsxs("div",{style:{width:"45%"},children:[e.jsxs("b",{children:["✦ ",s]})," ",e.jsx("small",{children:["Add a retry with backoff","Mock the payment API","Wait for the network"][t]}),e.jsx("br",{}),e.jsx("span",{className:"blue",children:i[t]<100?"Running tests "+Math.floor(i[t]/5)+"/20":"Score "+[8.1,9.4,7.5][t]})]}),e.jsx("div",{className:"grow",children:e.jsx(K,{value:i[t],color:i[t]<100?"#417caa":"#62c690"})}),i[t],"%",e.jsxs("small",{children:["$",(.17+t*.02+a*.01).toFixed(2)]})]},s)),n===3&&e.jsx("b",{className:"ok",children:"✓ GPT-6 Sol selected · 9.4"})]})]})}j("p",Object.freeze(Object.defineProperty({__proto__:null,default:Z},Symbol.toStringTag,{value:"Module"})));const X=`.demo-permission-request {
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
`;function ee({labels:a,value:r,onChange:i}){return e.jsx("div",{className:"tabs",children:a.map((n,s)=>e.jsx("button",{"aria-pressed":s===r,onClick:()=>i(s),children:n},n))})}function te(){const[a,r]=u.useState(0),[i,n]=u.useState(""),s=["Just once","1 hour","Always"];return e.jsxs("div",{className:"demo-permission-request",children:[e.jsx("style",{children:X}),e.jsx("div",{className:"panel stack",children:i?e.jsxs("div",{className:"row",children:["Push to main · ",i,e.jsx("button",{className:"end",onClick:()=>n(""),children:i==="Denied"?"Review":"Revoke"})]}):e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"row",children:[e.jsx(T,{size:19}),e.jsxs("div",{children:[e.jsx("b",{children:"Coder"})," wants to ",e.jsx("b",{children:"push to main"}),e.jsx("br",{}),e.jsx("small",{children:"acme/web"})]}),e.jsx("span",{className:"end warn",children:"⚠ Risky"})]}),e.jsx("p",{style:{marginLeft:30},children:"The fix for the flaky checkout test passed review and all 214 checks."}),e.jsx("small",{className:"rule",children:"What will happen　3"}),["src/checkout/cart.ts","tests/checkout.spec.ts","Deploys to production after the merge"].map((t,l)=>e.jsxs("div",{className:"row",children:["▧　",t,e.jsx("span",{className:"end ok",children:["+12","+31",""][l]}),e.jsx("span",{className:"bad",children:["−4","−2",""][l]})]},t)),e.jsx("div",{className:"rule",children:e.jsx(ee,{labels:s,value:a,onChange:r})}),e.jsxs("div",{className:"row",children:[e.jsx("button",{className:"end",onClick:()=>n("Denied"),children:"Deny"}),e.jsxs("button",{className:"strong",onClick:()=>n(s[a]),children:["Allow ",["once","1 hour","always"][a]," ↵"]})]})]})})]})}j("e",Object.freeze(Object.defineProperty({__proto__:null,default:te},Symbol.toStringTag,{value:"Module"})));const re=`.demo-petri-net {
  container-type: inline-size;
  color-scheme: dark;
  max-width: 600px;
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
& .node{overflow-wrap:anywhere} & button.node[aria-pressed=true]{background:#202f43;border-color:#347db6;color:#eef6ff}
& .node{padding:11px!important;gap:6px}
& .node:disabled{opacity:1}
& .node[data-status=done]{border-color:#335c4d;background:#1d2b28}
& .node[data-status=ready]{border-color:#428cc7;background:#1b2c3e}
& .node[data-status=locked]{color:#b3b5be}
& .panel{padding:16px}
& .scroll{padding:3px}
& .node .token{font-size:11px;display:flex;gap:4px;align-items:center;min-height:16px}
& .node .token i{display:inline-block;width:9px;height:9px;border-radius:50%;border:1px solid #72788a}
& .node .token i.full{background:#65d9a6;border-color:#49aa84}
@container(max-width:500px){& .node{padding:7px!important;font-size:11px}& .node small{font-size:10px}}

}
`;function ae({links:a,vertical:r=!1}){const i=y.useRef(null),[n,s]=u.useState([]);return y.useLayoutEffect(()=>{const t=i.current.parentElement,l=Array.from(t.querySelectorAll("[data-port]"));function o(){const p=i.current.getBoundingClientRect();if(!p.width||!p.height)return;const h=i.current.clientWidth/p.width,m=i.current.clientHeight/p.height,b=new Map(l.map(d=>{const x=d.getBoundingClientRect();return[d.dataset.port,{left:(x.left-p.left)*h,right:(x.right-p.left)*h,top:(x.top-p.top)*m,bottom:(x.bottom-p.top)*m}]})),g=[];for(const[d,x,w="#449fea",N=""]of a){const f=b.get(String(d)),k=b.get(String(x));if(!f||!k)continue;const S=r||k.top>=f.bottom&&k.left<f.right,P=S?(f.left+f.right)/2:f.right,z=S?f.bottom:(f.top+f.bottom)/2,R=S?(k.left+k.right)/2:k.left,C=S?k.top:(k.top+k.bottom)/2,_=(P+R)/2,O=(z+C)/2,ie=S?"M"+P+" "+z+" V"+O+" H"+R+" V"+C:"M"+P+" "+z+" C"+_+" "+z+" "+_+" "+C+" "+R+" "+C;g.push({x:P,y:z,X:R,Y:C,d:ie,color:w,caption:N,mx:_,my:O})}s(g)}o();const c=new ResizeObserver(o);return c.observe(t),l.forEach(p=>c.observe(p)),()=>c.disconnect()},[a,r]),e.jsx("svg",{ref:i,"aria-hidden":"true",style:{position:"absolute",inset:0,width:"100%",height:"100%",pointerEvents:"none",overflow:"visible"},children:n.map(({x:t,y:l,X:o,Y:c,d:p,color:h,caption:m,mx:b,my:g},d)=>e.jsxs("g",{stroke:h,strokeWidth:"1.35",fill:"#1c1d20",children:[e.jsx("path",{d:p,fill:"none",strokeLinejoin:"round"}),e.jsx("circle",{cx:t,cy:l,r:"2.5"}),e.jsx("circle",{cx:o,cy:c,r:"2.5"}),m&&e.jsx("text",{x:b,y:g+3,fontSize:"10",textAnchor:"middle",stroke:"#1c1d20",strokeWidth:"5",paintOrder:"stroke",fill:h,children:m})]},d))})}function ne(){const[a,r]=u.useState([1,2]),i=["Build API","Build UI","Write docs","Integrate","Review docs","Release"],n=[[],[],[],[0,1],[2],[3,4]];return e.jsxs("div",{className:"demo-petri-net",children:[e.jsx("style",{children:re}),e.jsxs("div",{className:"panel stack",children:[e.jsxs("div",{className:"row",children:[e.jsx("b",{children:"⠿　Ship v2.4"}),e.jsxs("small",{className:"end",children:[a.length,"/6 fired"]}),e.jsx("button",{onClick:()=>r([]),children:"Reset"})]}),e.jsx("div",{className:"scroll",children:e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(3,minmax(0,1fr))",minWidth:0,gap:"16px 7%",position:"relative",isolation:"isolate"},children:[e.jsx(ae,{links:n.flatMap((s,t)=>s.map(l=>[l,t,a.includes(l)?"#62d7a5":"#51637a"]))}),i.map((s,t)=>{const l=n[t].filter(p=>a.includes(p)).length,o=l===n[t].length,c=a.includes(t);return e.jsxs("button",{"data-port":t,className:"node stack","data-status":c?"done":o?"ready":"locked",disabled:c||!o,onClick:()=>r([...a,t]),style:{gridArea:[[1,1],[2,1],[3,1],[2,2],[3,2],[2,3]][t].join("/"),padding:10},children:[e.jsxs("small",{children:[["Backend","Frontend","Docs","QA","Review","Release"][t]," ","agent"]}),e.jsx("b",{children:s}),e.jsxs("div",{className:"token",children:[(n[t].length?n[t]:[-1]).map(p=>e.jsx("i",{className:!c&&(p===-1||a.includes(p))?"full":""},p))," ",e.jsx("small",{children:c?"Consumed":o?"Ready":"Waiting"})]}),e.jsx("span",{className:c?"ok":"blue",children:c?"✓ Done":o?t===5?"Approve":"● Fire":l+"/"+n[t].length+" inputs"})]},s)})]})})]})]})}j("f",Object.freeze(Object.defineProperty({__proto__:null,default:ne},Symbol.toStringTag,{value:"Module"})))})}}));
