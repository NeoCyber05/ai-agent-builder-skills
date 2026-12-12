System.register(["./runtime.js"],(function(m,oe){"use strict";var b,e,v;return{setters:[w=>{b=w.r,e=w.j,v=w.e}],execute:(function(){function w({children:r,...t}){return e.jsx("div",{className:"r",...t,children:r})}function A({children:r,color:t="#64baff"}){return e.jsx("span",{style:{fontSize:"0.86em",borderRadius:5,padding:"3px 6px",background:t+"20",color:t},children:r})}function L({onAction:r}){const t=["#519bff","#9765ef","#ed5095","#ed9b32","#18c6b0","#929195"],[a,l]=b.useState(-1),d=i=>{l(i===a?-1:i),r?.(i)},[c,u]=b.useState(!1),o=[170,151,75,128,212,203,285,168,190,124,159,131,108,149,184,165,182,104,199,156,202,166,112,152,183,169,153,123];return e.jsxs("div",{className:"ex-token-budget",style:{width:"100%",maxWidth:490},children:[e.jsx("style",{children:`.ex-token-budget{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-token-budget *{box-sizing:border-box;min-width:0}
.ex-token-budget :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-token-budget :is(button,select,summary){cursor:pointer}
.ex-token-budget button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-token-budget button:hover,.ex-token-budget button[aria-pressed=true]{background:#8883}
.ex-token-budget button:disabled{opacity:.4;cursor:default}
.ex-token-budget .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-token-budget .primary:hover{opacity:.84}
.ex-token-budget .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-token-budget .r+.r{margin-top:9px}
.ex-token-budget .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-token-budget .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-token-budget .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-token-budget .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-token-budget .tabs button[aria-pressed=true],.ex-token-budget .tabs button:hover{color:inherit;background:#8883}
.ex-token-budget small,.ex-token-budget .quiet{color:var(--dim);font-weight:430}
.ex-token-budget small{font-size:11.5px}
.ex-token-budget .push{margin-left:auto}
.ex-token-budget .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-token-budget hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-token-budget progress{accent-color:var(--blue)}
.ex-token-budget :is(h2,h3,p){margin:0}
.ex-token-budget button svg{flex:none}
.ex-token-budget option{background:var(--plate)}
@container(max-width:620px){.ex-token-budget .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-token-budget .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-token-budget *{animation:none!important;transition:none!important}}
.ex-token-budget .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-token-budget .line+.line{border-top:1px solid var(--line)}.ex-token-budget button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-token-budget .strip{overflow:auto}.ex-token-budget .dot{width:7px;height:7px;border-radius:2px;flex:none}`}),e.jsxs("div",{className:"box",children:[e.jsxs(w,{children:[e.jsx(v,{size:14,color:"#389bf8"}),e.jsx("b",{children:"Research agent tokens"}),e.jsx("button",{className:"push",onClick:()=>u(!c),children:c?"Close":"Open →"})]}),e.jsx("hr",{}),e.jsxs(w,{children:[e.jsxs("b",{className:"big",children:[a<0?Math.round(o.reduce((i,n)=>i+n)/o.length):o[a],"K"]}),e.jsx("small",{children:a<0?"avg / run":"run "+(a+1)}),e.jsx("small",{className:"push",children:"Limit · 250K"}),e.jsx(A,{color:t[2],children:"1 over budget"})]}),e.jsxs("div",{style:{display:"flex",alignItems:"end",height:120,position:"relative"},children:[e.jsx("div",{style:{position:"absolute",top:20,width:"100%",borderTop:"1px dashed #e34391"}}),o.map((i,n)=>e.jsx("button",{title:i+"k",onClick:()=>d(n),style:{padding:0,margin:"0 0.8%",flex:1,height:i*.4,background:i>250?t[2]:[t[4],t[0],t[1],t[3]][n%4]}},n))]}),e.jsx("hr",{}),e.jsx(w,{children:["Opus 5.5","GPT-5","Gemini Pro","Haiku"].map((i,n)=>e.jsx(A,{color:[t[4],t[0],t[1],t[3]][n],children:i},i))}),c&&e.jsx("p",{children:"Peak · 285K tokens on run 7 · 35K above limit"})]})]})}m("t",Object.freeze(Object.defineProperty({__proto__:null,default:L},Symbol.toStringTag,{value:"Module"})));function W({children:r,...t}){return e.jsx("div",{className:"r",...t,children:r})}function K({names:r,value:t,set:a}){return e.jsx("div",{className:"tabs",children:r.split("|").map((l,d)=>e.jsx("button",{"aria-pressed":d===t,onClick:()=>a(d),children:l},l))})}function P({onAction:r}){const t=["#519bff","#9765ef","#ed5095","#ed9b32","#18c6b0","#929195"],[a,l]=b.useState(-1),d=x=>{l(x===a?-1:x),r?.(x)},c=[["System prompt|14K|$0.07","You|8K|$0.03","Agent turns|12K|$0.05","Tool results|154K|$0.73","Files|91K|$0.38","Memory|22K|$0.12"],["Claude Sonnet|181K|$1.08","GPT-5|52K|$0.26","Gemini Flash|68K|$0.04"],["Answer delivered|244K|$1.17","Retried|55K|$0.20","Cancelled|2K|$0.01"]],u=[[0,0,1,0,1,2],[0,0,1,1,1,.56],[0,0,1,2,1,.76],[0,1,1,0,2,2],[0,1,1,1,2,.56],[0,1,1,2,2,.76],[0,2,1,0,0,3],[0,2,1,1,0,.8400000000000001],[0,2,1,2,0,1.1400000000000001],[0,3,1,0,4,26],[0,3,1,1,4,7.280000000000001],[0,3,1,2,4,9.88],[0,4,1,0,3,16],[0,4,1,1,3,4.48],[0,4,1,2,3,6.08],[0,5,1,0,0,4],[0,5,1,1,0,1.12],[0,5,1,2,0,1.52],[1,0,2,0,4,25],[1,0,2,1,3,7],[1,1,2,0,4,7],[1,1,2,1,3,3],[1,2,2,0,4,10],[1,2,2,2,2,1]],[o,i]=b.useState(0),n=(x,h)=>[109+x*271,225+(h-(c[x].length-1)/2)*Math.min(78,444/c[x].length)],p=(x,h)=>x*10+h,s=([x,h,f,g,N])=>a<0||[p(x,h),p(f,g)].includes(a);return e.jsxs("div",{className:"ex-token-flow",style:{width:"100%",maxWidth:810},children:[e.jsx("style",{children:`.ex-token-flow{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-token-flow *{box-sizing:border-box;min-width:0}
.ex-token-flow :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-token-flow :is(button,select,summary){cursor:pointer}
.ex-token-flow button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-token-flow button:hover,.ex-token-flow button[aria-pressed=true]{background:#8883}
.ex-token-flow button:disabled{opacity:.4;cursor:default}
.ex-token-flow .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-token-flow .primary:hover{opacity:.84}
.ex-token-flow .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-token-flow .r+.r{margin-top:9px}
.ex-token-flow .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-token-flow .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-token-flow .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-token-flow .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-token-flow .tabs button[aria-pressed=true],.ex-token-flow .tabs button:hover{color:inherit;background:#8883}
.ex-token-flow small,.ex-token-flow .quiet{color:var(--dim);font-weight:430}
.ex-token-flow small{font-size:11.5px}
.ex-token-flow .push{margin-left:auto}
.ex-token-flow .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-token-flow hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-token-flow progress{accent-color:var(--blue)}
.ex-token-flow :is(h2,h3,p){margin:0}
.ex-token-flow button svg{flex:none}
.ex-token-flow option{background:var(--plate)}
@container(max-width:620px){.ex-token-flow .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-token-flow .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-token-flow *{animation:none!important;transition:none!important}}
.ex-token-flow .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-token-flow .line+.line{border-top:1px solid var(--line)}.ex-token-flow button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-token-flow .strip{overflow:auto}.ex-token-flow .dot{width:7px;height:7px;border-radius:2px;flex:none}
.ex-token-flow .strip b{display:block;line-height:1.15;font-size:12px}
.ex-token-flow .meter{height:3px;margin-top:4px;background:#8882;border-radius:4px;overflow:hidden}
.ex-token-flow .meter i{display:block;height:100%;border-radius:4px;transition:width .3s}
.ex-token-flow .strip button:hover{border-color:#48acff}
@container(max-width:486px){.ex-token-flow .strip b{font-size:11px}.ex-token-flow .strip small{font-size:10px}.ex-token-flow .strip button{padding:6px 4px!important;overflow-wrap:anywhere}}
`}),e.jsxs("div",{className:"box",children:[e.jsxs(W,{children:[e.jsx(v,{size:14,color:"#389bf8"}),e.jsx("b",{children:"Answer a refund question"}),e.jsx("span",{className:"push"}),e.jsx(K,{names:"Tokens|$",value:o,set:i})]}),e.jsx("hr",{}),e.jsxs("p",{children:[e.jsx("b",{className:"big",children:o?"$1.38":"301K"})," ",e.jsxs("small",{children:[o?"cost":"tokens"," · last run 301K"]})]}),e.jsx("div",{className:"strip",children:e.jsxs("div",{style:{position:"relative",width:"100%",height:450,margin:"auto"},children:[e.jsx("svg",{viewBox:"0 0 760 450",width:"100%",height:"450",preserveAspectRatio:"none","aria-hidden":"true",children:u.map(([x,h,f,g,N,z],S)=>{const[k,y]=n(x,h),[$,F]=n(f,g);return e.jsx("path",{fill:"none",stroke:t[N],strokeWidth:o?z*parseFloat(c[x][h].split("|")[2].slice(1))*301/(parseFloat(c[x][h].split("|")[1])*1.38):z,opacity:s(u[S])?.45:.09,d:"M"+k+" "+y+" C"+(k+$)/2+" "+y+" "+(k+$)/2+" "+F+" "+$+" "+F},S)})}),c.map((x,h)=>x.map((f,g)=>{if(!f)return null;const[N,z]=n(h,g),[S,k,y]=f.split("|");return e.jsxs("button",{"aria-pressed":a===p(h,g),style:{position:"absolute",left:N/7.6+"%",top:z,transform:"translate(-50%,-50%)",width:"27%",display:"block",textAlign:"left",padding:"8px 9px",color:"inherit",background:"light-dark(#f7f8fa,#2b2c30)",outline:a===p(h,g)?"2px solid var(--blue)":""},onClick:()=>d(p(h,g)),children:[e.jsx("b",{children:S}),k&&e.jsxs("div",{children:[e.jsxs("small",{children:[o?y:k," ·"," ",Math.round(parseFloat(o?y.slice(1):k)/(o?1.38:301)*100),"%"]}),e.jsx("div",{className:"meter",children:e.jsx("i",{style:{background:t[(h*2+g)%t.length],width:Math.max(1,parseFloat(o?y.slice(1):k)/(o?1.38:301)*100)+"%"}})})]})]},p(h,g))}))]})}),e.jsx("small",{children:a<0?"Select a node to inspect connections":c[Math.floor(a/10)][a%10].split("|")[0]+" · "+u.filter(s).length+" connections"})]})]})}m("a",Object.freeze(Object.defineProperty({__proto__:null,default:P},Symbol.toStringTag,{value:"Module"})));function _({children:r,...t}){return e.jsx("div",{className:"r",...t,children:r})}function B({children:r,n:t=2}){return e.jsx("div",{className:"g",style:{"--cols":t},children:r})}function I({names:r,value:t,set:a}){return e.jsx("div",{className:"tabs",children:r.split("|").map((l,d)=>e.jsx("button",{"aria-pressed":d===t,onClick:()=>a(d),children:l},l))})}function q({onAction:r}){const[t,a]=b.useState(0),[l,d]=b.useState(16),c=[1,1,1.2,1.3,1.5,1.7,2,2.2,2.5,2.9,3.2,3.7,4,4.8,5.7,6.4,7.4,8,8.4,8.8,9.1,9.4,9.7,9.8],u=(o,i)=>c.slice(o,i).map((n,p)=>(p+o)*20+","+(190-n*15)).join(" ");return e.jsxs("div",{className:"ex-token-forecast",style:{width:"100%",maxWidth:610},children:[e.jsx("style",{children:`.ex-token-forecast{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-token-forecast *{box-sizing:border-box;min-width:0}
.ex-token-forecast :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-token-forecast :is(button,select,summary){cursor:pointer}
.ex-token-forecast button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-token-forecast button:hover,.ex-token-forecast button[aria-pressed=true]{background:#8883}
.ex-token-forecast button:disabled{opacity:.4;cursor:default}
.ex-token-forecast .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-token-forecast .primary:hover{opacity:.84}
.ex-token-forecast .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-token-forecast .r+.r{margin-top:9px}
.ex-token-forecast .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-token-forecast .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-token-forecast .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-token-forecast .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-token-forecast .tabs button[aria-pressed=true],.ex-token-forecast .tabs button:hover{color:inherit;background:#8883}
.ex-token-forecast small,.ex-token-forecast .quiet{color:var(--dim);font-weight:430}
.ex-token-forecast small{font-size:11.5px}
.ex-token-forecast .push{margin-left:auto}
.ex-token-forecast .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-token-forecast hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-token-forecast progress{accent-color:var(--blue)}
.ex-token-forecast :is(h2,h3,p){margin:0}
.ex-token-forecast button svg{flex:none}
.ex-token-forecast option{background:var(--plate)}
@container(max-width:620px){.ex-token-forecast .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-token-forecast .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-token-forecast *{animation:none!important;transition:none!important}}
`}),e.jsxs("div",{className:"box",children:[e.jsxs(_,{children:[e.jsx("b",{children:"Agent Token Forecast 2026"}),e.jsx("div",{className:"push",children:e.jsx(I,{names:"6 months|12 months",value:t,set:a})})]}),e.jsxs("svg",{viewBox:"0 0 460 210",style:{width:"100%"},onPointerMove:o=>{const i=o.currentTarget.getBoundingClientRect();d(Math.max(0,Math.min(23,Math.round((o.clientX-i.left)/i.width*23))))},children:[[10,55,100,145,190].map(o=>e.jsx("path",{d:"M0 "+o+"h460",stroke:"#8883"},o)),e.jsx("polygon",{points:"320,79 460,9 460,72",fill:"#b189ff24"}),e.jsx("polyline",{points:u(0,13),fill:"none",stroke:"#9794c8"}),e.jsx("polyline",{points:u(12,17),fill:"none",stroke:"#ff5599",strokeWidth:"2"}),e.jsx("polyline",{points:u(16,24),strokeDasharray:"4 4",fill:"none",stroke:"#b589ff"}),e.jsx("path",{d:"M"+l*20+" 5v185",stroke:"#8887"}),e.jsx("circle",{cx:l*20,cy:190-c[l]*15,r:"4",fill:"#ff739a"})]}),e.jsx(_,{style:{justifyContent:"space-between"},children:(t?"Jan Mar May Jul Sep Nov":"Jul Aug Sep Oct Nov Dec").split(" ").map(o=>e.jsx("small",{children:o},o))}),e.jsx("hr",{}),e.jsx(B,{n:3,children:["Selected period","Year-end forecast","Since rollout"].map((o,i)=>e.jsxs("div",{className:"box",children:[e.jsx("small",{children:o}),e.jsx("h2",{children:[c[l]+"M","9.8M","+80%"][i]})]},o))})]})]})}m("b",Object.freeze(Object.defineProperty({__proto__:null,default:q},Symbol.toStringTag,{value:"Module"})));const G=`.demo-tool-access-map {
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
`;function D({labels:r,value:t,onChange:a}){return e.jsx("div",{className:"tabs",children:r.map((l,d)=>e.jsx("button",{"aria-pressed":d===t,onClick:()=>a(d),children:l},l))})}function E({paths:r}){return e.jsx("svg",{"aria-hidden":"true",viewBox:"0 0 100 100",preserveAspectRatio:"none",style:{position:"absolute",inset:0,width:"100%",height:"100%",zIndex:-1},children:r.map(([t,a,l,d,c="#388ad2",u=1],o)=>e.jsx("path",{d:`M${t} ${a} C${(t+l)/2} ${a},${(t+l)/2} ${d},${l} ${d}`,vectorEffect:"non-scaling-stroke",stroke:c,strokeWidth:u,fill:"none"},o))})}function Y(){const[r,t]=b.useState(1),[a,l]=b.useState(""),[d,c]=b.useState(0),u=["GitHub|Last call 7.8s","Terminal|Last call 10s","Stripe|Last call 5.2s","Figma|Last call 1.2s","Database|Last call 280ms"],o=["Web search|Not used yet","Notion|No access","Slack|No access","HubSpot|No access"],i=["Researcher","Coder","Writer","Analyst"];function n(p){return e.jsx("div",{className:"stack",children:p.map(s=>e.jsxs("button",{className:"node",style:{padding:9},"aria-pressed":a===s,onClick:()=>l(s),children:[e.jsxs("b",{children:["◈　",s.split("|")[0]]}),e.jsx("br",{}),e.jsx("small",{children:s.split("|")[1]})]},s))})}return e.jsxs("div",{className:"demo-tool-access-map",children:[e.jsx("style",{children:G}),e.jsxs("div",{className:"stack",children:[e.jsxs("div",{className:"row",children:[e.jsx("b",{children:"Tool access"}),e.jsxs("small",{className:"end",children:["6/9 tools · ",10+d," calls"]})]}),e.jsx(D,{labels:i,value:r,onChange:t}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",alignItems:"center",gap:"7%",position:"relative",isolation:"isolate"},children:[e.jsx(E,{paths:[...u.map((p,s)=>[25,10+20*s,45,50]),...o.map((p,s)=>[54,50,76,(s+.5)*100/o.length,s>0&&o.length===4?"#444":"#388ad2"])]}),n(u),e.jsxs("div",{className:"node",children:[e.jsxs("b",{children:["⠿　",i[r]]}),e.jsx("p",{children:e.jsx("small",{children:["Research pricing","Build the pricing page and wire up checkout","Draft copy","Check margins"][r]})})]}),n(o)]}),a&&e.jsxs("div",{className:"tile row wrap",children:[a.replace("|"," · "),u.includes(a)&&e.jsxs("button",{onClick:()=>c(d+1),children:["Replay · ",d]}),e.jsx("button",{className:"end",onClick:()=>l(""),children:"Close"})]})]})]})}m("c",Object.freeze(Object.defineProperty({__proto__:null,default:Y},Symbol.toStringTag,{value:"Module"})));function H({children:r,...t}){return e.jsx("div",{className:"r",...t,children:r})}function J({children:r,n:t=2}){return e.jsx("div",{className:"g",style:{"--cols":t},children:r})}function V({onAction:r}){const t=["#519bff","#9765ef","#ed5095","#ed9b32","#18c6b0","#929195"],[a,l]=b.useState(-1),d=i=>{l(i===a?-1:i),r?.(i)},[c,u]=b.useState(!1),o=[170,151,75,128,212,203,285,168,190,124,159,131,108,149,184,165,182,104,199,156,202,166,112,152,183,169,153,123];return e.jsxs("div",{className:"ex-tool-activity",style:{width:"100%",maxWidth:490},children:[e.jsx("style",{children:`.ex-tool-activity{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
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
.ex-tool-activity .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-tool-activity .line+.line{border-top:1px solid var(--line)}.ex-tool-activity button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-tool-activity .strip{overflow:auto}.ex-tool-activity .dot{width:7px;height:7px;border-radius:2px;flex:none}`}),e.jsxs("div",{className:"box",children:[e.jsxs(H,{children:[e.jsx(v,{size:14,color:"#389bf8"}),e.jsx("b",{children:"Research agent activity"}),e.jsx("button",{className:"push",onClick:()=>u(!c),children:c?"Close":"Open →"})]}),e.jsx("hr",{}),e.jsxs(J,{children:[e.jsxs("div",{children:[e.jsx("small",{children:a<0?"TODAY · 132":"DAY "+(a%14+1)}),e.jsxs("p",{children:[e.jsx("b",{className:"big",children:a<0?"1,902":o[a%28]})," calls"]}),e.jsx("small",{children:"14 days · 5 tools"})]}),e.jsx("div",{style:{display:"grid",gap:6,gridTemplateColumns:"repeat(14,1fr)"},children:Array.from({length:70},(i,n)=>e.jsx("button",{"aria-label":"Inspect tool "+(Math.floor(n/14)+1)+" day "+(n%14+1),style:{background:[0,2,1,4,3].map(p=>t[p])[Math.floor(n/14)],opacity:a===n?1:o[n%28]<105+Math.floor(n/14)*20?.16:.85,padding:0,height:9,borderRadius:4},onClick:()=>d(n)},n))})]}),c&&["Search","Read","Fetch","Write","Shell"].map((i,n)=>e.jsxs("div",{className:"line",children:[i,e.jsx("span",{className:"push",children:[620,475,355,302,150][n]})]},i))]})]})}m("d",Object.freeze(Object.defineProperty({__proto__:null,default:V},Symbol.toStringTag,{value:"Module"})));function C({children:r,...t}){return e.jsx("div",{className:"r",...t,children:r})}function Q({names:r,value:t,set:a}){return e.jsx("div",{className:"tabs",children:r.split("|").map((l,d)=>e.jsx("button",{"aria-pressed":d===t,onClick:()=>a(d),children:l},l))})}function X({children:r,color:t="#64baff"}){return e.jsx("span",{style:{fontSize:"0.86em",borderRadius:5,padding:"3px 6px",background:t+"20",color:t},children:r})}function U({onAction:r}){const t=["#519bff","#9765ef","#ed5095","#ed9b32","#18c6b0","#929195"],[a,l]=b.useState(-1),d=s=>{l(s===a?-1:s),r?.(s)},[c,u]=b.useState(0),[o,i]=b.useState(""),n=["shell.run · pnpm test","browser.open · staging","gpt-5 mini · audit","github.create_pull_request","claude-sonnet · draft","notion.fetch_page","github.search_code","claude-opus · review","gemini-pro · check","browser.open · app"],p=["You","Lead","Researcher","Coder","GitHub","Vercel"];return e.jsxs("div",{className:"ex-tool-calls-network",style:{width:"100%",maxWidth:820},children:[e.jsx("style",{children:`.ex-tool-calls-network{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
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
.ex-tool-calls-network .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-tool-calls-network .line+.line{border-top:1px solid var(--line)}.ex-tool-calls-network button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-tool-calls-network .strip{overflow:auto}.ex-tool-calls-network .dot{width:7px;height:7px;border-radius:2px;flex:none}.ex-tool-calls-network .timeline{min-width:650px;position:relative;min-height:260px;background:repeating-linear-gradient(to right,#8882 0 1px,transparent 1px 20%)}.ex-tool-calls-network .span{height:30px;display:flex;align-items:center}.ex-tool-calls-network .timeline button:hover{z-index:1;position:relative;background:var(--plate)!important;min-width:max-content}`}),e.jsxs("div",{className:"box",children:[e.jsxs(C,{children:[e.jsx(v,{size:14,color:"#389bf8"}),e.jsx("b",{children:"All 30"}),e.jsx(Q,{names:"All|Tools|LLM|Errors",value:c,set:u})]}),e.jsx("hr",{}),e.jsxs(C,{children:[e.jsx("small",{children:a<0?"Run · select a span":n[a]+" · "+(5+a)+"s"}),e.jsx("input",{type:"search",className:"push",placeholder:"Filter calls",onChange:s=>i(s.target.value)})]}),e.jsx("div",{className:"strip",children:e.jsxs("div",{className:"timeline",children:[e.jsx(C,{style:{justifyContent:"space-between",padding:"10px 0"},children:["0s","15s","30s","45s","1m","1m 15s"].map(s=>e.jsx("small",{children:s},s))}),n.map((s,x)=>{const h=x*80/n.length,f=6+x%4*3,g=t[x===8?2:x%5];return!s.toLowerCase().includes(o.toLowerCase())||c===3&&x!==1||c===2&&![2,4,7,8].includes(x)||c===1&&[2,4,7,8].includes(x)?null:e.jsxs("div",{className:"span",style:{},children:[e.jsxs("small",{style:{width:"32%",color:"inherit"},children:[s," ",x===8?" !":""]}),e.jsx("div",{style:{position:"relative",flex:1},children:e.jsxs("button",{title:s,onClick:()=>d(x),style:{marginLeft:h+"%",width:f+"%",height:23,padding:2,fontSize:11,overflow:"visible",whiteSpace:"nowrap",background:g+(a===x?"88":"25"),borderBottom:"2px solid "+g},children:[f,"s"]})})]},s)})]})}),a>=0&&e.jsxs(X,{children:[n[a]," · ",p[a%6]," · ",a===8?"Failed":"Complete"]})]})]})}m("e",Object.freeze(Object.defineProperty({__proto__:null,default:U},Symbol.toStringTag,{value:"Module"})));function j({children:r,...t}){return e.jsx("div",{className:"r",...t,children:r})}function M({children:r,color:t="#64baff"}){return e.jsx("span",{style:{fontSize:"0.86em",borderRadius:5,padding:"3px 6px",background:t+"20",color:t},children:r})}function Z({onAction:r}){const t=["#519bff","#9765ef","#ed5095","#ed9b32","#18c6b0","#929195"],[a,l]=b.useState(-1),d=s=>{l(s===a?-1:s),r?.(s)},[c,u]=b.useState(0),[o,i]=b.useState(""),n=["Orchestrator","Plan the launch","Researcher","Writer","Coder","Create branch","Write pricing page","Create price","Run checkout tests","Fix coupon handling","Run tests again","Open pull request"],p=["You","Lead","Researcher","Coder","GitHub","Vercel"];return e.jsxs("div",{className:"ex-trace-waterfall",style:{width:"100%",maxWidth:820},children:[e.jsx("style",{children:`.ex-trace-waterfall{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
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
.ex-trace-waterfall .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-trace-waterfall .line+.line{border-top:1px solid var(--line)}.ex-trace-waterfall button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-trace-waterfall .strip{overflow:auto}.ex-trace-waterfall .dot{width:7px;height:7px;border-radius:2px;flex:none}.ex-trace-waterfall .timeline{min-width:650px;position:relative;min-height:260px;background:repeating-linear-gradient(to right,#8882 0 1px,transparent 1px 20%)}.ex-trace-waterfall .span{height:30px;display:flex;align-items:center}.ex-trace-waterfall .timeline button:hover{z-index:1;position:relative;background:var(--plate)!important;min-width:max-content}`}),e.jsxs("div",{className:"box",children:[e.jsxs(j,{children:[e.jsx(v,{size:14,color:"#389bf8"}),e.jsx("b",{children:"Trace"}),e.jsx("small",{children:"Launch the new pricing page by Friday"}),e.jsx("span",{className:"push"}),e.jsx(M,{children:"Live"})]}),e.jsx("hr",{}),e.jsx(j,{children:["Duration · 1m 13s","Cost · $0.49","Tokens · 99.7K","Tool calls · 12","Errors · 1"].map(s=>e.jsx(M,{children:s},s))}),e.jsx("hr",{}),e.jsxs(j,{children:[e.jsx("small",{children:a<0?"Run · select a span":n[a]+" · "+(5+a)+"s"}),e.jsx("input",{type:"search",className:"push",placeholder:"Filter calls",onChange:s=>i(s.target.value)})]}),e.jsx("div",{className:"strip",children:e.jsxs("div",{className:"timeline",children:[e.jsx(j,{style:{justifyContent:"space-between",padding:"10px 0"},children:["0s","15s","30s","45s","1m","1m 15s"].map(s=>e.jsx("small",{children:s},s))}),n.map((s,x)=>{const h=x*80/n.length,f=[100,12,34,33,63,4,21,8,8,10,8,9][x],g=t[x===8?2:x%5];return s.toLowerCase().includes(o.toLowerCase())?e.jsxs("div",{className:"span",style:{},children:[e.jsxs("small",{style:{width:"32%",color:"inherit"},children:[s," ",x===8?" !":""]}),e.jsx("div",{style:{position:"relative",flex:1},children:e.jsxs("button",{title:s,onClick:()=>d(x),style:{marginLeft:h+"%",width:f+"%",height:23,padding:2,fontSize:11,overflow:"visible",whiteSpace:"nowrap",background:g+(a===x?"88":"25"),borderBottom:"2px solid "+g},children:[f,"s"]})})]},s):null})]})}),a>=0&&e.jsxs(M,{children:[n[a]," · ",p[a%6]," · ",a===8?"Failed":"Complete"]})]})]})}m("f",Object.freeze(Object.defineProperty({__proto__:null,default:Z},Symbol.toStringTag,{value:"Module"})));function T({children:r,...t}){return e.jsx("div",{className:"r",...t,children:r})}function ee({children:r,n:t=2}){return e.jsx("div",{className:"g",style:{"--cols":t},children:r})}function R({names:r,value:t,set:a}){return e.jsx("div",{className:"tabs",children:r.split("|").map((l,d)=>e.jsx("button",{"aria-pressed":d===t,onClick:()=>a(d),children:l},l))})}function te({children:r,color:t="#64baff"}){return e.jsx("span",{style:{fontSize:"0.86em",borderRadius:5,padding:"3px 6px",background:t+"20",color:t},children:r})}function O({values:r=[40,28,39,61,48,66,45,32,48,70],color:t="#31a9ff",h:a=55,bars:l=!1,fill:d=!0}){const c=b.useId().replaceAll(":",""),u=r.map((o,i)=>[i*300/(r.length-1),100-o].join(",")).join(" ");return e.jsxs("svg",{style:{display:"block",overflow:"visible"},width:"100%",height:a,viewBox:"0 0 300 100",preserveAspectRatio:"none",children:[e.jsx("defs",{children:e.jsxs("linearGradient",{id:c,x2:"0",y2:"1",children:[e.jsx("stop",{stopColor:t,stopOpacity:".22"}),e.jsx("stop",{offset:"1",stopColor:t,stopOpacity:"0"})]})}),l?r.map((o,i)=>e.jsx("rect",{x:i*300/r.length,y:100-o,width:175/r.length,height:o,rx:"2",fill:t},i)):e.jsxs(e.Fragment,{children:[d&&e.jsx("polygon",{points:"0,100 "+u+" 300,100",fill:"url(#"+c+")"}),e.jsx("polyline",{points:u,strokeWidth:"1.6",vectorEffect:"non-scaling-stroke",stroke:t,fill:"none"})]})]})}function re({series:r,colors:t=["#46b5ff","#e453ac","#9750ea","#16b997","#888"],bars:a=!1,fill:l=!0,labels:d=["Mar 3","Mar 6","Mar 9"],height:c=180,unit:u="$"}){const[o,i]=b.useState(null);return e.jsxs("div",{children:[e.jsxs("div",{tabIndex:0,role:"group","aria-label":"Chart. Arrow keys inspect values.",onKeyDown:n=>{n.key.startsWith("Arrow")&&i(Math.max(0,Math.min(r[0].length-1,(o??0)+(n.key==="ArrowRight"?1:-1))))},onBlur:()=>i(null),onPointerMove:n=>{let p=n.currentTarget.getBoundingClientRect();i(Math.max(0,Math.min(r[0].length-1,Math.floor((n.clientX-p.left)*r[0].length/p.width))))},onPointerLeave:()=>i(null),style:{position:"relative",height:c,background:"repeating-linear-gradient(to top,#8883 0px 1px,transparent 1px 25%)"},children:[r.map((n,p)=>e.jsx("div",{style:{position:"absolute",inset:0},children:e.jsx(O,{h:c,color:t[p%t.length],values:n,bars:a,fill:l&&p===0})},p)),o!==null&&e.jsx("div",{style:{position:"absolute",left:(o+.3)/r[0].length*100+"%",top:0,bottom:0,borderLeft:"1px dashed #999",pointerEvents:"none"},children:e.jsx("div",{className:"box",style:{transform:o>r[0].length/2?"translateX(-100%)":"",minWidth:70},children:r.map((n,p)=>e.jsxs("div",{style:{color:t[p%t.length]},children:[u,n[o]]},p))})})]}),e.jsx(T,{style:{justifyContent:"space-between"},children:d.map(n=>e.jsx("small",{children:n},n))})]})}function ae({onAction:r}){const[t,a]=b.useState(0),[l,d]=b.useState(0),[c,u]=b.useState(1),o=[["$2.7k","257.7M","1.18s","0.35%"],["$10.8k","1.1B","1.04s","0.22%"],["$34.5k","3.5B","0.98s","0.18%"]][t],i=(p=0,s=t?24:8)=>Array.from({length:s},(x,h)=>Math.round(45+Math.sin((h+p)*1.34)*12+Math.cos(h*.4+p*5)*17+14*Math.sin(h*4.7+p)+h/4)),n=["Spend","Tokens","Avg. latency","Error rate"];return e.jsxs("div",{className:"ex-trend-chart",style:{width:"100%",maxWidth:680},children:[e.jsx("style",{children:`.ex-trend-chart{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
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
`}),e.jsxs("div",{className:"box",children:[e.jsxs(T,{children:[e.jsxs("b",{children:["AI ",n[l].toLowerCase()]}),e.jsx("div",{className:"push",children:e.jsx(R,{names:"Line|Area|Bar",value:c,set:u})}),e.jsx(R,{names:"7D|30D",value:t,set:a})]}),e.jsxs(T,{children:[e.jsx("span",{className:"big",children:o[l]}),e.jsx(te,{color:"#43bb82",children:"↑ 16.5%"})]}),e.jsx("br",{}),e.jsx(re,{series:c===2?[i(l)]:[i(l),i(l+1)],colors:["#299dff","#838386"],fill:c===1,bars:c===2,unit:l?"":"$"}),e.jsx("hr",{}),e.jsx(ee,{n:3,children:n.map((p,s)=>s!==l&&e.jsxs("button",{style:{display:"block",textAlign:"left"},onClick:()=>d(s),children:[e.jsx("small",{children:p}),e.jsx("h3",{children:o[s]}),e.jsx(O,{values:i(s),h:48})]},p))})]})]})}m("g",Object.freeze(Object.defineProperty({__proto__:null,default:ae},Symbol.toStringTag,{value:"Module"})))})}}));
