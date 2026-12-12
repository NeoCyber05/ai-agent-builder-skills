System.register(["./runtime.js"],(function(f,ye){"use strict";var g,e,_,z,N,O,T,I,W,L;return{setters:[m=>{g=m.r,e=m.j,_=m.B,z=m.X,N=m.e,O=m.q,T=m.k,I=m.J,W=m.P,L=m.a}],execute:(function(){const m=["#44adff","#b282ff","#f451a5","#ffad4f","#3bcbba","#65d593","#f77961","#8e97ff"];function $({i:t=0}){return e.jsx("span",{className:"mark",style:{color:m[t%m.length]}})}function V({children:t,close:n}){return e.jsxs("div",{className:"foot line",role:"status",children:[e.jsx("span",{className:"fill",children:t}),e.jsx("button",{type:"button","aria-label":"Close details",onClick:n,children:e.jsx(z,{size:"1.2em"})})]})}const y=[{name:"Lena Hoffmann",model:"Operations lead",description:"Leads 2 people",status:"",x:50,y:13,width:25,info:"Noah Bennett and Mara Lindqvist report to Lena"},{name:"Noah Bennett",model:"Support lead",description:"Owns 2 agents",status:"",x:24,y:39,width:24,info:"Triage and Refunds escalate to Noah"},{name:"Mara Lindqvist",model:"Engineering lead",description:"Owns 3 agents",status:"",x:75,y:39,width:25,info:"Code review, Test runner and Docs writer"},{name:"Triage",model:"Haiku 4.5",description:"Working",status:"",x:12,y:66,width:23,info:"Sorting new customer tickets"},{name:"Refunds",model:"Sonnet 4.5",description:"Working",status:"",x:38,y:66,width:23,info:"Reviewing refund requests"},{name:"Code review",model:"GPT-5",description:"Working",status:"",x:75,y:66,width:24,info:"Checking recent changes"},{name:"Test runner",model:"Gemini 2.5",description:"Working",status:"",x:62,y:91,width:23,info:"Testing checkout changes"},{name:"Docs writer",model:"Sonnet 4.5",description:"Idle",status:"",x:88,y:91,width:23,info:"Waiting for tests to pass"}],Q=[[0,1],[0,2],[1,3],[1,4],[2,5],[5,6],[5,7]];function U(){const[t,n]=g.useState(-1);return e.jsxs("div",{className:"local-agent-org-chart",children:[e.jsx("style",{children:X}),e.jsxs("div",{className:"surface",children:[e.jsxs("div",{className:"line head",children:[e.jsx("b",{children:"Operations"}),e.jsx("small",{className:"end",children:"3 people · 4/5 working"})]}),e.jsxs("div",{className:"diagram",children:[e.jsx("svg",{"aria-hidden":"true",className:"edges",width:"100%",height:"100%",viewBox:"0 0 100 100",preserveAspectRatio:"none",children:Q.map(([o,u,c=0],d)=>{const l=y[o],a=y[u],s=(l.y+a.y)/2,r=(l.x+a.x)/2,i=Math.abs(l.y-a.y)>20?"M"+l.x+" "+l.y+" V"+s+" H"+a.x+" V"+a.y:"M"+l.x+" "+l.y+" H"+r+" V"+a.y+" H"+a.x;return e.jsx("path",{d:i,fill:"none",stroke:t===o||t===u?m[c%8]:t<0?m[c%8]+"77":"#343438",vectorEffect:"non-scaling-stroke",strokeWidth:t===o||t===u?1.5:.8,strokeLinejoin:"round"},d)})}),y.map(({name:o,model:u,description:c,status:d,x:l,y:a,width:s},r)=>e.jsxs("button",{type:"button",className:"node",style:{left:l+"%",top:a+"%",width:s+"%"},onClick:()=>{n(t===r?-1:r)},"aria-pressed":t===r,children:[e.jsxs("div",{className:"line panel",children:[e.jsx("span",{className:"avatar",style:{background:m[r]+"44"},children:r<3?o.split(" ").map(i=>i[0]).join(""):e.jsx(_,{size:"1.2em"})}),e.jsxs("span",{children:[e.jsx("b",{children:o}),e.jsx("small",{children:u})]})]}),e.jsxs("div",{className:"line",children:[e.jsx($,{i:r+1}),e.jsx($,{i:r+2}),e.jsx("small",{className:"end",children:c})]})]},r))]}),t>=0&&e.jsxs(V,{close:()=>n(-1),children:[e.jsx("b",{children:y[t].name})," ·"," ",y[t].info||y[t].description||y[t].model," "]})]})]})}const X=`.local-agent-org-chart {
  width: 100%;
  max-width: 746px;
  margin: auto;
  container-type: inline-size;
  font:
    500 12px/1.4 "Inter Variable",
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
  .panel {
    background: #232326;
    padding: 0.85em;
    border: 1px solid #29292d;
    border-radius: 0.8em;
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
      font-size: min(12px, 4cqw);
      padding: 0.8em;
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
    font-size: min(12px, 2.55cqw);
  }
  .diagram {
    position: relative;
    height: 37em;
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
      height: 42.55em;
    }
  }
  .node {
    padding: 0;
  }
  .node .line {
    padding: 0.5em;
  }
  .node .panel {
    background: #2c2d31;
  }
  .avatar {
    display: grid;
    place-items: center;
    border-radius: 100%;
    width: 2em;
    height: 2em;
  }
  .edges path {
    stroke: #55555b;
  }
}
`;f("a",Object.freeze(Object.defineProperty({__proto__:null,default:U},Symbol.toStringTag,{value:"Module"})));function J({children:t,...n}){return e.jsx("div",{className:"r",...n,children:t})}function K({onAction:t}){const n=["#519bff","#9765ef","#ed5095","#ed9b32","#18c6b0","#929195"],[o,u]=g.useState(-1),c=x=>{u(x===o?-1:x),t?.(x)},d=[["Lena · Codex","Priya · Claude Code","Ava · Claude Code","Eli · Gemini CLI","Sam · Claude Code"],["Same files","Out of sync","Contradicts","Contradicts","Same files","Same files","Same work","Same work"],["Marco · Gemini CLI","Sam · Codex","Tom · Claude Code","Noah · Codex"]],l=[[0,0,1,0,2],[1,0,2,0,2],[0,1,1,1,3],[1,1,2,0,3],[0,1,1,2,2],[1,2,2,1,2],[0,3,1,3,2],[1,3,2,0,2],[0,0,1,4,5],[1,4,2,1,5],[0,2,1,5,5],[1,5,2,2,5],[0,4,1,6,3],[1,6,2,2,3],[0,3,1,7,3],[1,7,2,3,3]],[a,s]=g.useState(0),r=(x,h)=>[95+x*570/(d.length-1),204+(h-(d[x].length-1)/2)*Math.min(76,384/d[x].length)],i=(x,h)=>x*10+h,p=([x,h,j,b,S])=>o<0||[i(x,h),i(j,b)].includes(o);return e.jsxs("div",{className:"ex-agent-overlap-map",style:{width:"100%",maxWidth:810},children:[e.jsx("style",{children:`.ex-agent-overlap-map{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-agent-overlap-map *{box-sizing:border-box;min-width:0}
.ex-agent-overlap-map :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-agent-overlap-map :is(button,select,summary){cursor:pointer}
.ex-agent-overlap-map button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-agent-overlap-map button:hover,.ex-agent-overlap-map button[aria-pressed=true]{background:#8883}
.ex-agent-overlap-map button:disabled{opacity:.4;cursor:default}
.ex-agent-overlap-map .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-agent-overlap-map .primary:hover{opacity:.84}
.ex-agent-overlap-map .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-agent-overlap-map .r+.r{margin-top:9px}
.ex-agent-overlap-map .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-agent-overlap-map .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-agent-overlap-map .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-agent-overlap-map .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-agent-overlap-map .tabs button[aria-pressed=true],.ex-agent-overlap-map .tabs button:hover{color:inherit;background:#8883}
.ex-agent-overlap-map small,.ex-agent-overlap-map .quiet{color:var(--dim);font-weight:430}
.ex-agent-overlap-map small{font-size:11.5px}
.ex-agent-overlap-map .push{margin-left:auto}
.ex-agent-overlap-map .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-agent-overlap-map hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-agent-overlap-map progress{accent-color:var(--blue)}
.ex-agent-overlap-map :is(h2,h3,p){margin:0}
.ex-agent-overlap-map button svg{flex:none}
.ex-agent-overlap-map option{background:var(--plate)}
@container(max-width:620px){.ex-agent-overlap-map .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-agent-overlap-map .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-agent-overlap-map *{animation:none!important;transition:none!important}}
.ex-agent-overlap-map .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-agent-overlap-map .line+.line{border-top:1px solid var(--line)}.ex-agent-overlap-map button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-agent-overlap-map .strip{overflow:auto}.ex-agent-overlap-map .dot{width:7px;height:7px;border-radius:2px;flex:none}`}),e.jsxs("div",{className:"box",children:[e.jsxs(J,{children:[e.jsx(N,{size:14,color:"#389bf8"}),e.jsx("b",{children:"Agent overlaps"}),e.jsx("small",{className:"push",children:"Needs a decision · Heads-up · Minor"})]}),e.jsx("hr",{}),e.jsx("div",{className:"strip",children:e.jsxs("div",{style:{position:"relative",width:760,height:405,margin:"auto"},children:[e.jsx("svg",{width:760,height:405,children:l.map(([x,h,j,b,S,A],M)=>{const[k,q]=r(x,h),[P,F]=r(j,b);return e.jsx("path",{fill:"none",stroke:n[S],strokeWidth:A||2,opacity:p(l[M])?.45:.09,d:"M"+k+" "+q+" C"+(k+P)/2+" "+q+" "+(k+P)/2+" "+F+" "+P+" "+F},M)})}),d.map((x,h)=>x.map((j,b)=>{if(!j)return null;const[S,A]=r(h,b),[M,k,q]=j.split("|");return e.jsxs("button",{style:{position:"absolute",left:S,top:A,transform:"translate(-50%,-50%)",width:h===1?120:174,display:"block",textAlign:"left",padding:"8px 12px",color:h===1?n[b%3+2]:"inherit",background:"var(--plate)",outline:o===i(h,b)?"2px solid var(--blue)":""},onClick:()=>c(i(h,b)),children:[e.jsx("b",{children:M}),k&&e.jsx("div",{children:e.jsxs("small",{children:[a?q:k," ",q&&!a?" · "+q:""]})})]},i(h,b))}))]})}),e.jsx("small",{children:o<0?"Jonas is in sync":d[Math.floor(o/10)][o%10].split("|")[0]+" · "+l.filter(p).length+" connections"})]})]})}f("b",Object.freeze(Object.defineProperty({__proto__:null,default:K},Symbol.toStringTag,{value:"Module"})));const Y=[["Pull Q3 revenue and ARR","1.3s"],["Summarize product launches","1.1s"],["Draft the board memo","1.3s"],["Build the KPI slides","0.4s"],["Send the draft to Maya for review",""]];function Z(){const[t,n]=g.useState(3),[o,u]=g.useState(!1);return e.jsxs("div",{className:"local-agent-plan",children:[e.jsx("style",{children:ee}),e.jsxs("div",{className:"surface",children:[e.jsxs("small",{className:"line",children:[e.jsx(O,{size:"1em"})," Plan · 5 steps"]}),e.jsx("div",{className:"head",style:{marginTop:".5em",fontSize:"1.1em"},children:e.jsx("b",{children:"Prepare the Q3 board update"})}),e.jsx("div",{className:"rail",children:Y.map(([c,d],l)=>e.jsxs("button",{type:"button",onClick:()=>n(l+1),className:"item line "+(l>t?"fade":""),children:[e.jsx("span",{className:"point "+(l>=t?"pending":""),children:l<t?e.jsx(T,{size:"1em"}):l===t?e.jsx(I,{size:"1em"}):l+1}),c,e.jsx("span",{className:"end fade",children:d})]},c))}),e.jsxs("div",{className:"foot line fade",children:[t===5?"Completed":(o?"Paused":"Running")+" · "+(t+1)+" of 5",e.jsx("span",{className:"fill"}),t===5?e.jsx("button",{type:"button",onClick:()=>n(0),children:"Restart"}):e.jsxs(e.Fragment,{children:[e.jsx("button",{type:"button","aria-label":o?"Resume":"Pause",onClick:()=>u(!o),children:o?e.jsx(W,{size:"1em"}):e.jsx(L,{size:"1em"})}),e.jsx("button",{type:"button",disabled:o,onClick:()=>n(t+1),children:"Next"})]})]})]})]})}const ee='.local-agent-plan { width:100%; max-width:494px; margin:auto; container-type:inline-size; font:500 16px/1.4 "Inter Variable",Inter,Arial,sans-serif; letter-spacing:-.022em;color:#ececef; color-scheme:dark;text-align:left; --line:#343438;--shade:#2b2b2e;--gray:#a0a0a6;--blue:#57b3ff; --green:#64d991;--orange:#ffb347;--red:#f37077; *{box-sizing:border-box; min-width:0} .surface{background:#1d1d20; border-radius:1em;padding:1em;border:1px solid #29292d;overflow-wrap:anywhere} button,input,select,textarea{font:inherit;letter-spacing:inherit;color:inherit;border:none;background:transparent;padding:0;text-align:inherit} button,select{cursor:pointer;border-radius:.45em} button:enabled:hover,button[aria-pressed=true]{background-color:#ffffff12;color:white} button:disabled{opacity:.52} button:focus-visible,input:focus-visible{outline:2px solid var(--blue)} input:not([type=checkbox]),textarea,select{background:var(--shade); padding:.45em .7em; border-radius:.5em} svg{flex-shrink:0} b,strong{font-weight:620} small{font-size:.87em;color:var(--gray)} .line{display:flex; align-items:center;gap:.6em} .fill{flex:1} .end{margin-left:auto} .fade{color:var(--gray)} .blue{color:var(--blue)} .chip,code,kbd{display:inline-flex;align-items:center;gap:.4em;padding:.2em .5em;border-radius:.4em;background:var(--shade);font-size:.88em} .cta,.cta:enabled:hover{background:#f2f2f3;color:#151518;padding:.5em .85em;font-weight:600} .item{width:100%;padding:.45em .2em} .foot{border-top:1px solid var(--line);margin-top:.8em;padding-top:.85em} .head{margin-bottom:.85em} .meter i{display:block;height:100%;border-radius:inherit} .cols{display:grid;grid-template-columns:repeat(var(--columns,3),minmax(0,1fr));gap:.8em} @container (max-width:440px){ .surface{font-size:min(16px,4cqw);padding:.8em} .line{gap:.4em} .cols{gap:.4em} } .rail{position:relative;} .rail:before{content:"";position:absolute;left:.58em;top:1em;bottom:1em;border-left:1px solid #398cc7;pointer-events:none}.rail .point{display:grid;place-items:center;width:1.25em;height:1.25em;border-radius:50%;flex:none;background:#203d55;color:#64baff;z-index:1}.rail .pending{background:#1d1d20;border:1px dashed #838388}.rail .item{padding:.65em 0}.rail .point:not(.pending){background:var(--blue);color:white} }';f("c",Object.freeze(Object.defineProperty({__proto__:null,default:Z},Symbol.toStringTag,{value:"Module"})));function B({children:t,...n}){return e.jsx("div",{className:"r",...n,children:t})}function D({children:t,n=2}){return e.jsx("div",{className:"g",style:{"--cols":n},children:t})}function C({children:t,color:n="#64baff"}){return e.jsx("span",{style:{fontSize:"0.86em",borderRadius:5,padding:"3px 6px",background:n+"20",color:n},children:t})}function te({values:t=[40,28,39,61,48,66,45,32,48,70],color:n="#31a9ff",h:o=55,bars:u=!1,fill:c=!0}){const d=g.useId().replaceAll(":",""),l=t.map((a,s)=>[s*300/(t.length-1),100-a].join(",")).join(" ");return e.jsxs("svg",{style:{display:"block",overflow:"visible"},width:"100%",height:o,viewBox:"0 0 300 100",preserveAspectRatio:"none",children:[e.jsx("defs",{children:e.jsxs("linearGradient",{id:d,x2:"0",y2:"1",children:[e.jsx("stop",{stopColor:n,stopOpacity:".22"}),e.jsx("stop",{offset:"1",stopColor:n,stopOpacity:"0"})]})}),u?t.map((a,s)=>e.jsx("rect",{x:s*300/t.length,y:100-a,width:175/t.length,height:a,rx:"2",fill:n},s)):e.jsxs(e.Fragment,{children:[c&&e.jsx("polygon",{points:"0,100 "+l+" 300,100",fill:"url(#"+d+")"}),e.jsx("polyline",{points:l,strokeWidth:"1.6",vectorEffect:"non-scaling-stroke",stroke:n,fill:"none"})]})]})}function ne({series:t,colors:n=["#46b5ff","#e453ac","#9750ea","#16b997","#888"],bars:o=!1,fill:u=!0,labels:c=["Mar 3","Mar 6","Mar 9"],height:d=180,unit:l="$"}){const[a,s]=g.useState(null);return e.jsxs("div",{children:[e.jsxs("div",{tabIndex:0,role:"group","aria-label":"Chart. Arrow keys inspect values.",onKeyDown:r=>{r.key.startsWith("Arrow")&&s(Math.max(0,Math.min(t[0].length-1,(a??0)+(r.key==="ArrowRight"?1:-1))))},onBlur:()=>s(null),onPointerMove:r=>{let i=r.currentTarget.getBoundingClientRect();s(Math.max(0,Math.min(t[0].length-1,Math.floor((r.clientX-i.left)*t[0].length/i.width))))},onPointerLeave:()=>s(null),style:{position:"relative",height:d,background:"repeating-linear-gradient(to top,#8883 0px 1px,transparent 1px 25%)"},children:[t.map((r,i)=>e.jsx("div",{style:{position:"absolute",inset:0},children:e.jsx(te,{h:d,color:n[i%n.length],values:r,bars:o,fill:u&&i===0})},i)),a!==null&&e.jsx("div",{style:{position:"absolute",left:(a+.3)/t[0].length*100+"%",top:0,bottom:0,borderLeft:"1px dashed #999",pointerEvents:"none"},children:e.jsx("div",{className:"box",style:{transform:a>t[0].length/2?"translateX(-100%)":"",minWidth:70},children:t.map((r,i)=>e.jsxs("div",{style:{color:n[i%n.length]},children:[l,r[a]]},i))})})]}),e.jsx(B,{style:{justifyContent:"space-between"},children:c.map(r=>e.jsx("small",{children:r},r))})]})}function ae({onAction:t}){const n=["#519bff","#9765ef","#ed5095","#ed9b32","#18c6b0","#929195"],[o,u]=g.useState(-1),c=i=>{u(i===o?-1:i),t?.(i)},[d,l]=g.useState(!1),[a,s]=g.useState(4),r=["Score lead · #alpine","Post digest to #support","Summarize ticket #4954","Classify 12 support emails"];return e.jsxs("div",{className:"ex-agent-queue",style:{width:"100%",maxWidth:680},children:[e.jsx("style",{children:`.ex-agent-queue{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-agent-queue *{box-sizing:border-box;min-width:0}
.ex-agent-queue :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-agent-queue :is(button,select,summary){cursor:pointer}
.ex-agent-queue button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-agent-queue button:hover,.ex-agent-queue button[aria-pressed=true]{background:#8883}
.ex-agent-queue button:disabled{opacity:.4;cursor:default}
.ex-agent-queue .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-agent-queue .primary:hover{opacity:.84}
.ex-agent-queue .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-agent-queue .r+.r{margin-top:9px}
.ex-agent-queue .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-agent-queue .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-agent-queue .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-agent-queue .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-agent-queue .tabs button[aria-pressed=true],.ex-agent-queue .tabs button:hover{color:inherit;background:#8883}
.ex-agent-queue small,.ex-agent-queue .quiet{color:var(--dim);font-weight:430}
.ex-agent-queue small{font-size:11.5px}
.ex-agent-queue .push{margin-left:auto}
.ex-agent-queue .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-agent-queue hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-agent-queue progress{accent-color:var(--blue)}
.ex-agent-queue :is(h2,h3,p){margin:0}
.ex-agent-queue button svg{flex:none}
.ex-agent-queue option{background:var(--plate)}
@container(max-width:620px){.ex-agent-queue .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-agent-queue .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-agent-queue *{animation:none!important;transition:none!important}}
.ex-agent-queue .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-agent-queue .line+.line{border-top:1px solid var(--line)}.ex-agent-queue button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-agent-queue .strip{overflow:auto}.ex-agent-queue .dot{width:7px;height:7px;border-radius:2px;flex:none}`}),e.jsxs("div",{className:"box",children:[e.jsxs(B,{children:[e.jsx(N,{size:14,color:"#389bf8"}),e.jsx("b",{children:"Queue"}),e.jsx("small",{children:"agent-jobs"}),e.jsx(C,{children:d?"Paused":"Live"}),e.jsx("button",{className:"push",onClick:()=>l(!d),children:d?"Resume":"Pause"}),e.jsx("button",{onClick:()=>s(Math.max(1,a-1)),children:"−"}),a,e.jsx("button",{onClick:()=>s(Math.min(8,a+1)),children:"+"})]}),e.jsx("hr",{}),e.jsx(D,{n:4,children:["Waiting|"+Math.max(0,4-a),"Running|"+(d?0:Math.min(a,4))+"/"+a,"Throughput|"+(d?0:82)+"/min","Wait p95|13s"].map(i=>e.jsxs("div",{children:[e.jsx("small",{children:i.split("|")[0]}),e.jsx("h3",{children:i.split("|")[1]})]},i))}),e.jsx("hr",{}),e.jsxs(D,{n:3,children:[e.jsx("small",{children:a<4?"Queued · "+r.slice(a).join(", "):"Nothing waiting"}),e.jsx("div",{children:r.slice(0,a).map((i,p)=>e.jsxs("button",{className:"line",onClick:()=>c(p),children:[e.jsx(C,{color:n[p],children:i}),o===p?"Details · 0.5s":""]},i))}),e.jsxs("div",{children:[e.jsx(C,{color:"#32b368",children:"Done · 136"}),e.jsx("p",{}),e.jsx(C,{color:"#ef6957",children:"Failed · 3"})]})]}),e.jsx("hr",{}),e.jsx("small",{children:"QUEUE DEPTH"}),e.jsx(ne,{height:100,unit:"",series:[[30,42,25,8,10,0,6,40,30,24,18,7,24,63,52,23,6,19,4]],colors:[n[1]],labels:["96s ago","now"]})]})]})}f("d",Object.freeze(Object.defineProperty({__proto__:null,default:ae},Symbol.toStringTag,{value:"Module"})));function E({children:t,...n}){return e.jsx("div",{className:"r",...n,children:t})}function re({children:t,n=2}){return e.jsx("div",{className:"g",style:{"--cols":n},children:t})}function ie({values:t=[40,28,39,61,48,66,45,32,48,70],color:n="#31a9ff",h:o=55,bars:u=!1,fill:c=!0}){const d=g.useId().replaceAll(":",""),l=t.map((a,s)=>[s*300/(t.length-1),100-a].join(",")).join(" ");return e.jsxs("svg",{style:{display:"block",overflow:"visible"},width:"100%",height:o,viewBox:"0 0 300 100",preserveAspectRatio:"none",children:[e.jsx("defs",{children:e.jsxs("linearGradient",{id:d,x2:"0",y2:"1",children:[e.jsx("stop",{stopColor:n,stopOpacity:".22"}),e.jsx("stop",{offset:"1",stopColor:n,stopOpacity:"0"})]})}),u?t.map((a,s)=>e.jsx("rect",{x:s*300/t.length,y:100-a,width:175/t.length,height:a,rx:"2",fill:n},s)):e.jsxs(e.Fragment,{children:[c&&e.jsx("polygon",{points:"0,100 "+l+" 300,100",fill:"url(#"+d+")"}),e.jsx("polyline",{points:l,strokeWidth:"1.6",vectorEffect:"non-scaling-stroke",stroke:n,fill:"none"})]})]})}function oe({series:t,colors:n=["#46b5ff","#e453ac","#9750ea","#16b997","#888"],bars:o=!1,fill:u=!0,labels:c=["Mar 3","Mar 6","Mar 9"],height:d=180,unit:l="$"}){const[a,s]=g.useState(null);return e.jsxs("div",{children:[e.jsxs("div",{tabIndex:0,role:"group","aria-label":"Chart. Arrow keys inspect values.",onKeyDown:r=>{r.key.startsWith("Arrow")&&s(Math.max(0,Math.min(t[0].length-1,(a??0)+(r.key==="ArrowRight"?1:-1))))},onBlur:()=>s(null),onPointerMove:r=>{let i=r.currentTarget.getBoundingClientRect();s(Math.max(0,Math.min(t[0].length-1,Math.floor((r.clientX-i.left)*t[0].length/i.width))))},onPointerLeave:()=>s(null),style:{position:"relative",height:d,background:"repeating-linear-gradient(to top,#8883 0px 1px,transparent 1px 25%)"},children:[t.map((r,i)=>e.jsx("div",{style:{position:"absolute",inset:0},children:e.jsx(ie,{h:d,color:n[i%n.length],values:r,bars:o,fill:u&&i===0})},i)),a!==null&&e.jsx("div",{style:{position:"absolute",left:(a+.3)/t[0].length*100+"%",top:0,bottom:0,borderLeft:"1px dashed #999",pointerEvents:"none"},children:e.jsx("div",{className:"box",style:{transform:a>t[0].length/2?"translateX(-100%)":"",minWidth:70},children:t.map((r,i)=>e.jsxs("div",{style:{color:n[i%n.length]},children:[l,r[a]]},i))})})]}),e.jsx(E,{style:{justifyContent:"space-between"},children:c.map(r=>e.jsx("small",{children:r},r))})]})}function se({onAction:t}){const[n,o]=g.useState(-1),u=a=>{o(a===n?-1:a),t?.(a)},[c,d]=g.useState([0,0,1,2,2,2]),l=["Refund $240 to Acme Corp","Merge the checkout fix","Contact sync to the CRM","Answered support tickets","Closed stale pull requests","Triaged new issues"];return e.jsxs("div",{className:"ex-agent-recap",style:{width:"100%",maxWidth:780},children:[e.jsx("style",{children:`.ex-agent-recap{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-agent-recap *{box-sizing:border-box;min-width:0}
.ex-agent-recap :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-agent-recap :is(button,select,summary){cursor:pointer}
.ex-agent-recap button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-agent-recap button:hover,.ex-agent-recap button[aria-pressed=true]{background:#8883}
.ex-agent-recap button:disabled{opacity:.4;cursor:default}
.ex-agent-recap .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-agent-recap .primary:hover{opacity:.84}
.ex-agent-recap .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-agent-recap .r+.r{margin-top:9px}
.ex-agent-recap .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-agent-recap .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-agent-recap .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-agent-recap .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-agent-recap .tabs button[aria-pressed=true],.ex-agent-recap .tabs button:hover{color:inherit;background:#8883}
.ex-agent-recap small,.ex-agent-recap .quiet{color:var(--dim);font-weight:430}
.ex-agent-recap small{font-size:11.5px}
.ex-agent-recap .push{margin-left:auto}
.ex-agent-recap .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-agent-recap hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-agent-recap progress{accent-color:var(--blue)}
.ex-agent-recap :is(h2,h3,p){margin:0}
.ex-agent-recap button svg{flex:none}
.ex-agent-recap option{background:var(--plate)}
@container(max-width:620px){.ex-agent-recap .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-agent-recap .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-agent-recap *{animation:none!important;transition:none!important}}
.ex-agent-recap .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-agent-recap .line+.line{border-top:1px solid var(--line)}.ex-agent-recap button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-agent-recap .strip{overflow:auto}.ex-agent-recap .dot{width:7px;height:7px;border-radius:2px;flex:none}.ex-agent-recap .lane{padding:7px;background:#8881;border-radius:12px}.ex-agent-recap .box .box{padding:10px;margin-top:6px}.ex-agent-recap .lane button{font-size:11px;margin-top:7px}`}),e.jsxs("div",{className:"box",children:[e.jsxs(E,{children:[e.jsx(N,{size:14,color:"#389bf8"}),e.jsx("b",{children:"While you were away"}),e.jsx("small",{children:"Since 6:40 PM"}),e.jsxs("small",{className:"push",children:[c.filter(a=>a===2).length," done ·"," ",c.filter(a=>!a).length," need you"]})]}),e.jsx("hr",{}),e.jsx(oe,{series:[[31,84,25,56,3,0,71,8,0,0,12,57,44,63,7,3,51,3,0]],colors:["#aaa"],height:90,unit:"",labels:["6:40 PM","8:00 AM"]}),e.jsx("hr",{}),e.jsx(re,{n:3,children:["Needs you","Failed","Done"].map((a,s)=>e.jsxs("div",{className:"lane",children:[e.jsx("small",{children:a}),l.map((r,i)=>c[i]===s&&e.jsxs("div",{className:"box",children:[r,e.jsx("p",{children:e.jsxs("small",{children:[s===1?"Token expired":s===0?"Awaiting your review":"Completed"," ","· ",i+1,"h ago"]})}),e.jsx("button",{onClick:()=>{d(c.map((p,x)=>x===i?s===2?0:2:p)),u(i)},children:["Approve","Retry","Undo"][s]})]},r))]},a))})]})]})}f("e",Object.freeze(Object.defineProperty({__proto__:null,default:se},Symbol.toStringTag,{value:"Module"})));const G=["#44adff","#b282ff","#f451a5","#ffad4f","#3bcbba","#65d593","#f77961","#8e97ff"];function le({i:t=0}){return e.jsx("span",{className:"mark",style:{color:G[t%G.length]}})}function de({children:t,close:n}){return e.jsxs("div",{className:"foot line",role:"status",children:[e.jsx("span",{className:"fill",children:t}),e.jsx("button",{type:"button","aria-label":"Close details",onClick:n,children:e.jsx(z,{size:"1.2em"})})]})}const R=[["Migration","1,284 repos to Node 22","0","60","","Late by two weeks"],["Backfill","Backfill product embeddings","46","46","","Waiting on migration"],["Localization","Translate docs into 6 languages","12","58","","4 languages complete"],["Security","Security review of 340 pull requests","29","40","","Review in progress"],["Release","Write the v4 release notes","72","28","","Depends on security review"],["Analysis","Churn analysis for Q2","0","52","","In progress"]];function ce(){const[t,n]=g.useState(-1);return e.jsxs("div",{className:"local-agent-roadmap",children:[e.jsx("style",{children:pe}),e.jsxs("div",{className:"surface",children:[e.jsxs("div",{className:"timeline",children:[e.jsxs("div",{className:"line",children:[e.jsx("div",{className:"who"}),e.jsx("div",{className:"line fill",style:{justifyContent:"space-between"},children:["APR　　　","MAY　　　","JUN　　　","JUL　　　","AUG"].map(o=>e.jsx("small",{children:o},o))}),e.jsx("div",{className:"duration"})]}),R.map(([o,u,c,d,l,a],s)=>e.jsxs("div",{className:"lane line",children:[e.jsxs("div",{className:"who",children:[e.jsx(le,{i:s})," ",o]}),e.jsx("div",{className:"track",children:e.jsx("button",{type:"button",className:"span","aria-pressed":s===t,onClick:()=>n(s),title:u+" · "+a,style:{left:c+"%",width:d+"%",color:"#aa9ee0",backgroundColor:"#282730"},children:e.jsx("span",{children:u})})}),e.jsx("small",{className:"duration",children:l})]},o))]}),t>=0&&e.jsxs(de,{close:()=>n(-1),children:[e.jsx("b",{children:R[t][1]})," · ",R[t][5]]})]})]})}const pe=`.local-agent-roadmap {
  width: 100%;
  max-width: 754px;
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
  .duration,
  .who {
    display: none;
  }
  .track {
    height: 5.2em;
  }
  .span {
    top: 52%;
    height: 34%;
    overflow: visible;
    background-image: repeating-linear-gradient(
      135deg,
      #494059 0 1px,
      transparent 1px 5px
    );
  }
  .span > span {
    position: absolute;
    bottom: 130%;
    left: 0;
  }
  .lane {
    border: 0;
  }
  .timeline {
    position: relative;
  }
  .timeline:after {
    content: "Jun 9";
    position: absolute;
    left: 55%;
    top: 0;
    bottom: 0;
    border-left: 1px solid #aa9ee0;
    color: #aa9ee0;
    pointer-events: none;
  }
}
`;f("f",Object.freeze(Object.defineProperty({__proto__:null,default:ce},Symbol.toStringTag,{value:"Module"})));const w=["#44adff","#b282ff","#f451a5","#ffad4f","#3bcbba","#65d593","#f77961","#8e97ff"];function ue({children:t,color:n="#b5b5bb"}){return e.jsx("span",{className:"chip",style:{color:n,background:n+"1a"},children:t})}function xe({value:t,color:n="#44adff"}){return e.jsx("div",{className:"meter",children:e.jsx("i",{style:{width:t+"%",background:n}})})}function ge({i:t=0}){return e.jsx("span",{className:"mark",style:{color:w[t%w.length]}})}function me({children:t,close:n}){return e.jsxs("div",{className:"foot line",role:"status",children:[e.jsx("span",{className:"fill",children:t}),e.jsx("button",{type:"button","aria-label":"Close details",onClick:n,children:e.jsx(z,{size:"1.2em"})})]})}const v=[{name:"Refund for order #84",model:"marla@northwind.io",description:"I was charged twice for the same order.",status:"New",x:50,y:12,width:34,info:"The payment appeared twice on my card. Can I get a refund?"},{name:"Router",model:"Claude Haiku",description:"Waiting for requests",status:"Idle",x:50,y:49,width:33,info:"98% Billing · 2% Tech support · duplicate charge"},{name:"Billing",model:"Claude Sonnet",description:`Waiting for work
↳ Invoice address change`,status:"",x:16,y:86,width:31,info:"Invoices, subscriptions and refunds"},{name:"Tech support",model:"GPT-5",description:`Waiting for work
↳ API returns 502`,status:"",x:50,y:86,width:31,info:"Bug reports and troubleshooting"},{name:"Sales",model:"Gemini Flash",description:`Waiting for work
↳ Nothing yet`,status:"",x:84,y:86,width:31,info:"Demo requests and pricing"},{name:"Human",model:"",description:"",status:"",x:76,y:49,width:14,info:"Escalate low-confidence tickets"}],he=[[0,1],[1,2],[1,3],[1,4],[1,5]];function be(){const[t,n]=g.useState(-1),[o,u]=g.useState("");return e.jsxs("div",{className:"local-agent-router",children:[e.jsx("style",{children:fe}),e.jsxs("div",{className:"surface",children:[e.jsxs("div",{className:"line head",children:[e.jsx("b",{children:"Support inbox"}),e.jsx("small",{className:"end",children:"2 routed"})]}),e.jsxs("div",{className:"diagram",children:[e.jsx("svg",{"aria-hidden":"true",className:"edges",width:"100%",height:"100%",viewBox:"0 0 100 100",preserveAspectRatio:"none",children:he.map(([c,d,l=0],a)=>{const s=v[c],r=v[d],i=(s.y+r.y)/2,p=(s.x+r.x)/2,x=Math.abs(s.y-r.y)>20?"M"+s.x+" "+s.y+" V"+i+" H"+r.x+" V"+r.y:"M"+s.x+" "+s.y+" H"+p+" V"+r.y+" H"+r.x;return e.jsx("path",{d:x,fill:"none",stroke:t===c||t===d?w[l%8]:t<0?w[l%8]+"77":"#343438",vectorEffect:"non-scaling-stroke",strokeWidth:t===c||t===d?1.5:.8,strokeLinejoin:"round"},a)})}),v.map(({name:c,model:d,description:l,status:a,x:s,y:r,width:i},p)=>e.jsxs("button",{type:"button",className:"node",style:{left:s+"%",top:r+"%",width:i+"%",borderColor:o===c?w[0]:void 0},onClick:()=>{n(t===p?-1:p)},"aria-pressed":t===p,children:[e.jsxs("div",{className:"line",children:[e.jsx(ge,{i:p}),e.jsxs("div",{className:"fill",children:[e.jsx("b",{children:c}),e.jsx("small",{children:d})]}),a&&e.jsx(ue,{color:p===0?w[2]:w[0],children:p===0&&o?"Routed":a})]}),e.jsx("div",{className:"desc",children:c===o?"Refund for order #84":l}),p===1&&e.jsxs(e.Fragment,{children:[e.jsx(xe,{value:98}),e.jsx("small",{children:o||"98% sure · Billing"})]})]},p))]}),t>=0&&e.jsxs(me,{close:()=>n(-1),children:[e.jsx("b",{children:v[t].name})," ·"," ",v[t].info||v[t].description||v[t].model," ",t>=2&&e.jsx("button",{type:"button",className:"chip",onClick:()=>u(v[t].name),children:"Route here"})]})]})]})}const fe=`.local-agent-router {
  width: 100%;
  max-width: 785px;
  margin: auto;
  container-type: inline-size;
  font:
    500 12px/1.4 "Inter Variable",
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
      font-size: min(12px, 4cqw);
      padding: 0.8em;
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
    font-size: min(12px, 2.55cqw);
  }
  .diagram {
    position: relative;
    height: 34em;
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
      height: 39.099999999999994em;
    }
  }
  .node .desc {
    line-height: 2;
  }
  .node .meter {
    margin-bottom: 0.45em;
  }
}
`;f("g",Object.freeze(Object.defineProperty({__proto__:null,default:be},Symbol.toStringTag,{value:"Module"})));function H({children:t,...n}){return e.jsx("div",{className:"r",...n,children:t})}function ve({children:t,color:n="#64baff"}){return e.jsx("span",{style:{fontSize:"0.86em",borderRadius:5,padding:"3px 6px",background:n+"20",color:n},children:t})}function je({onAction:t}){const n=["#519bff","#9765ef","#ed5095","#ed9b32","#18c6b0","#929195"],[o,u]=g.useState(-1),c=p=>{u(p===o?-1:p),t?.(p)},[d,l]=g.useState(0),[a,s]=g.useState(""),r=["Fix the checkout crash","Plan: find, patch, preview","Find the cause","Prepare a branch",'search_code("emptyCart")',"3 matches","Fix null check","Open preview"],i=["You","Lead","Researcher","Coder","GitHub","Vercel"];return e.jsxs("div",{className:"ex-agent-sequence",style:{width:"100%",maxWidth:820},children:[e.jsx("style",{children:`.ex-agent-sequence{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-agent-sequence *{box-sizing:border-box;min-width:0}
.ex-agent-sequence :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-agent-sequence :is(button,select,summary){cursor:pointer}
.ex-agent-sequence button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-agent-sequence button:hover,.ex-agent-sequence button[aria-pressed=true]{background:#8883}
.ex-agent-sequence button:disabled{opacity:.4;cursor:default}
.ex-agent-sequence .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-agent-sequence .primary:hover{opacity:.84}
.ex-agent-sequence .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-agent-sequence .r+.r{margin-top:9px}
.ex-agent-sequence .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-agent-sequence .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-agent-sequence .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-agent-sequence .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-agent-sequence .tabs button[aria-pressed=true],.ex-agent-sequence .tabs button:hover{color:inherit;background:#8883}
.ex-agent-sequence small,.ex-agent-sequence .quiet{color:var(--dim);font-weight:430}
.ex-agent-sequence small{font-size:11.5px}
.ex-agent-sequence .push{margin-left:auto}
.ex-agent-sequence .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-agent-sequence hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-agent-sequence progress{accent-color:var(--blue)}
.ex-agent-sequence :is(h2,h3,p){margin:0}
.ex-agent-sequence button svg{flex:none}
.ex-agent-sequence option{background:var(--plate)}
@container(max-width:620px){.ex-agent-sequence .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-agent-sequence .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-agent-sequence *{animation:none!important;transition:none!important}}
.ex-agent-sequence .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-agent-sequence .line+.line{border-top:1px solid var(--line)}.ex-agent-sequence button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-agent-sequence .strip{overflow:auto}.ex-agent-sequence .dot{width:7px;height:7px;border-radius:2px;flex:none}.ex-agent-sequence .timeline{min-width:650px;position:relative;min-height:260px;background:repeating-linear-gradient(to right,#8882 0 1px,transparent 1px 20%)}.ex-agent-sequence .span{height:30px;display:flex;align-items:center}.ex-agent-sequence .timeline button:hover{z-index:1;position:relative;background:var(--plate)!important;min-width:max-content}`}),e.jsxs("div",{className:"box",children:[e.jsxs(H,{children:[e.jsx(N,{size:14,color:"#389bf8"}),e.jsx("b",{children:"Fix the checkout crash"}),e.jsx("small",{className:"push",children:"3 working · 8 messages"})]}),e.jsx("hr",{}),e.jsx("div",{className:"strip",children:e.jsxs("div",{className:"timeline",children:[e.jsx(H,{style:{justifyContent:"space-between",padding:"10px 0"},children:i.map(p=>e.jsx("small",{children:p},p))}),r.map((p,x)=>{const h=[0,17,17,17,50,33,50,65][x],j=[17,36,17,34,18,34,20,30][x],b=n[x===8?2:x%5];return p.toLowerCase().includes(a.toLowerCase())?e.jsxs("div",{className:"span",style:{},children:[e.jsxs("small",{children:["0:0",x]}),e.jsx("div",{style:{position:"relative",flex:1},children:e.jsxs("button",{title:p,onClick:()=>c(x),style:{marginLeft:h+"%",width:j+"%",height:23,padding:2,fontSize:11,overflow:"visible",whiteSpace:"nowrap",background:b+(o===x?"88":"25"),borderBottom:"2px solid "+b},children:[p," →"]})})]},p):null})]})}),o>=0&&e.jsxs(ve,{children:[r[o]," · ",i[o%6]," · ",o===8?"Failed":"Complete"]})]})]})}f("h",Object.freeze(Object.defineProperty({__proto__:null,default:je},Symbol.toStringTag,{value:"Module"})))})}}));
