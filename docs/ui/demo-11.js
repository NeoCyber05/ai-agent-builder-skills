System.register(["./runtime.js"],(function(u,ve){"use strict";var x,e,k,w,S,F,R,A,E,N,T,_,L,W;return{setters:[p=>{x=p.r,e=p.j,k=p.X,w=p.e,S=p.k,F=p.L,R=p.q,A=p.F,E=p.s,N=p.t,T=p.N,_=p.p,L=p.B,W=p.u}],execute:(function(){const p=["#44adff","#b282ff","#f451a5","#ffad4f","#3bcbba","#65d593","#f77961","#8e97ff"];function H({children:n,color:t="#b5b5bb"}){return e.jsx("span",{className:"chip",style:{color:t,background:t+"1a"},children:n})}function P({value:n,color:t="#44adff"}){return e.jsx("div",{className:"meter",children:e.jsx("i",{style:{width:n+"%",background:t}})})}function V({i:n=0}){return e.jsx("span",{className:"mark",style:{color:p[n%p.length]}})}function q({children:n,close:t}){return e.jsxs("div",{className:"foot line",role:"status",children:[e.jsx("span",{className:"fill",children:n}),e.jsx("button",{type:"button","aria-label":"Close details",onClick:t,children:e.jsx(k,{size:"1.2em"})})]})}const h=[{name:"Lead",model:"Claude Opus",description:"Watching the patch",status:"Working",x:50,y:14,width:30,info:"Assigned the crash to Researcher"},{name:"Researcher",model:"Claude Sonnet",description:"Found the cause",status:"Done",x:17,y:47,width:29,info:"Confirmed empty cart triggers the crash"},{name:"Coder",model:"Claude Sonnet",description:"Writing 2 tests",status:"Working",x:50,y:47,width:29,info:"Received the empty cart fix from Lead"},{name:"Reviewer",model:"Claude Opus",description:"Waiting for work",status:"Idle",x:83,y:47,width:29,info:"Waiting for a patch from Coder"},{name:"Web search",model:"",description:"Found 3 matches",status:"Done",x:19,y:75,width:28,info:"Three related issues in the tracker"},{name:"Linter",model:"",description:"Linting 3 files",status:"",x:52,y:75,width:28,info:"No errors in checkout.ts"},{name:"Docs writer",model:"",description:"Idle",status:"",x:84,y:75,width:27,info:"Watching for approval from Reviewer"},{name:"Test runner",model:"",description:"Waiting for build",status:"",x:52,y:95,width:28,info:"Run checkout test suite"}],I=[[0,1],[0,2],[0,3],[1,4,1],[2,5],[2,7],[3,6,5]];function B(){const[n,t]=x.useState(-1);return e.jsxs("div",{className:"local-agent-crew",children:[e.jsx("style",{children:U}),e.jsxs("div",{className:"surface",children:[e.jsxs("div",{className:"line head",children:[e.jsx("b",{children:"Fix the checkout crash"}),e.jsx("small",{className:"end",children:"3 working　 8 agents"})]}),e.jsxs("div",{className:"diagram",children:[e.jsx("svg",{"aria-hidden":"true",className:"edges",width:"100%",height:"100%",viewBox:"0 0 100 100",preserveAspectRatio:"none",children:I.map(([s,o,l=0],c)=>{const i=h[s],r=h[o],d=(i.y+r.y)/2,a=(i.x+r.x)/2,f=Math.abs(i.y-r.y)>20?"M"+i.x+" "+i.y+" V"+d+" H"+r.x+" V"+r.y:"M"+i.x+" "+i.y+" H"+a+" V"+r.y+" H"+r.x;return e.jsx("path",{d:f,fill:"none",stroke:n===s||n===o?p[l%8]:n<0?p[l%8]+"77":"#343438",vectorEffect:"non-scaling-stroke",strokeWidth:n===s||n===o?1.5:.8,strokeLinejoin:"round"},c)})}),h.map(({name:s,model:o,description:l,status:c,x:i,y:r,width:d},a)=>e.jsxs("button",{type:"button",className:"node",style:{left:i+"%",top:r+"%",width:d+"%"},onClick:()=>{t(n===a?-1:a)},"aria-pressed":n===a,children:[e.jsxs("div",{className:"line",children:[e.jsx(V,{i:a}),e.jsxs("div",{className:"fill",children:[e.jsx("b",{children:s}),e.jsx("small",{children:o})]}),c&&e.jsx(H,{color:c==="Working"?p[0]:c==="Done"?p[5]:"#aaaabb",children:c})]}),e.jsx("div",{className:"desc",children:l}),e.jsxs("div",{className:"line",children:[e.jsx("div",{className:"fill",children:e.jsx(P,{value:[29,52,56,3,41,41,5,0][a],color:p[a]})}),e.jsx("small",{children:["58k / 200k","104k / 200k","112k / 200k","6k / 200k","26k / 64k","13k / 32k","6k / 128k","0 / 32k"][a]})]}),a<4&&e.jsx("small",{className:"foot",children:["↳ Researcher · Root cause","↳ Web search · 3 matches","↳ Lead · Guard empty carts","↳ Awaiting patch"][a]})]},a))]}),n>=0&&e.jsxs(q,{close:()=>t(-1),children:[e.jsx("b",{children:h[n].name})," ·"," ",h[n].info||h[n].description||h[n].model," "]})]})]})}const U=`.local-agent-crew {
  width: 100%;
  max-width: 760px;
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
    height: 36em;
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
      height: 41.4em;
    }
  }
  .surface {
    background: #202023;
    border: none;
  }
  .node {
    background: #1c1c1e;
  }
  .node .foot {
    font-size: 0.82em;
  }
  .node .desc {
    margin-bottom: 0.5em;
  }
}
`;u("a",Object.freeze(Object.defineProperty({__proto__:null,default:B},Symbol.toStringTag,{value:"Module"})));const X={"anthropic-icon":"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20176%22%3E%3Cpath%20fill%3D%22%23181818%22%20d%3D%22m147.487%200l70.081%20175.78H256L185.919%200zM66.183%20106.221l23.98-61.774l23.98%2061.774zM70.07%200L0%20175.78h39.18l14.33-36.914h73.308l14.328%2036.914h39.179L110.255%200z%22%2F%3E%3C%2Fsvg%3E","google-gmail":"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20204%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22SVGHzDbHcwG%22%20x1%3D%22165%22%20x2%3D%22165%22%20y1%3D%2244%22%20y2%3D%22166%22%20gradientUnits%3D%22userSpaceOnUse%22%3E%3Cstop%20stop-color%3D%22%2360d673%22%2F%3E%3Cstop%20offset%3D%22.17%22%20stop-color%3D%22%2342c868%22%2F%3E%3Cstop%20offset%3D%22.39%22%20stop-color%3D%22%230ebc5f%22%2F%3E%3Cstop%20offset%3D%22.62%22%20stop-color%3D%22%2300a9bb%22%2F%3E%3Cstop%20offset%3D%22.86%22%20stop-color%3D%22%233c90ff%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%233186ff%22%2F%3E%3C%2FlinearGradient%3E%3ClinearGradient%20id%3D%22SVG41ATXboZ%22%20x1%3D%228%22%20x2%3D%22184%22%20y1%3D%2246.13%22%20y2%3D%2246.13%22%20gradientUnits%3D%22userSpaceOnUse%22%3E%3Cstop%20offset%3D%22.08%22%20stop-color%3D%22%23ff63a0%22%2F%3E%3Cstop%20offset%3D%22.3%22%20stop-color%3D%22%23fc413d%22%2F%3E%3Cstop%20offset%3D%22.5%22%20stop-color%3D%22%23fc413d%22%2F%3E%3Cstop%20offset%3D%22.65%22%20stop-color%3D%22%23fc413d%22%2F%3E%3Cstop%20offset%3D%22.72%22%20stop-color%3D%22%23fc5c30%22%2F%3E%3Cstop%20offset%3D%22.86%22%20stop-color%3D%22%23feb10c%22%2F%3E%3Cstop%20offset%3D%22.91%22%20stop-color%3D%22%23fec700%22%2F%3E%3Cstop%20offset%3D%22.96%22%20stop-color%3D%22%23ffdb0f%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Cpath%20fill%3D%22url(%23SVGHzDbHcwG)%22%20d%3D%22M146%2044h38v110c0%206.627-5.373%2012-12%2012h-20a6%206%200%200%201-6-6z%22%20transform%3D%22translate(-11.636%20-37.818)scale(1.45454)%22%2F%3E%3Cpath%20fill%3D%22%23fc413d%22%20d%3D%22M55.273%2026.182H0v160c0%209.638%207.816%2017.454%2017.455%2017.454h29.09a8.727%208.727%200%200%200%208.728-8.728z%22%2F%3E%3Cpath%20fill%3D%22url(%23SVG41ATXboZ)%22%20d%3D%22M39.226%2030.456c-8.033-6.752-20.018-5.714-26.77%202.319c-6.752%208.032-5.714%2020.017%202.319%2026.77l76.078%2063.949a8%208%200%200%200%2010.295%200l76.078-63.95c8.032-6.752%209.07-18.737%202.318-26.77c-6.752-8.032-18.737-9.07-26.769-2.318L96%2078.18z%22%20transform%3D%22translate(-11.636%20-37.818)scale(1.45454)%22%2F%3E%3C%2Fsvg%3E"};function G(n){return e.jsx("img",{src:X[n],width:18,height:18,alt:"",style:{flexShrink:0}})}function Q({children:n,...t}){return e.jsx("div",{className:"r",...t,children:n})}function Y({children:n,n:t=2}){return e.jsx("div",{className:"g",style:{"--cols":t},children:n})}function Z({names:n,value:t,set:s}){return e.jsx("div",{className:"tabs",children:n.split("|").map((o,l)=>e.jsx("button",{"aria-pressed":l===t,onClick:()=>s(l),children:o},o))})}function J({onAction:n}){const[t,s]=x.useState(-1),[o,l]=x.useState(!1),[c,i]=x.useState(0);return e.jsxs("div",{className:"ex-agent-cursors",style:{width:"100%",maxWidth:680},children:[e.jsx("style",{children:`.ex-agent-cursors{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-agent-cursors *{box-sizing:border-box;min-width:0}
.ex-agent-cursors :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-agent-cursors :is(button,select,summary){cursor:pointer}
.ex-agent-cursors button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-agent-cursors button:hover,.ex-agent-cursors button[aria-pressed=true]{background:#8883}
.ex-agent-cursors button:disabled{opacity:.4;cursor:default}
.ex-agent-cursors .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-agent-cursors .primary:hover{opacity:.84}
.ex-agent-cursors .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-agent-cursors .r+.r{margin-top:9px}
.ex-agent-cursors .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-agent-cursors .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-agent-cursors .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-agent-cursors .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-agent-cursors .tabs button[aria-pressed=true],.ex-agent-cursors .tabs button:hover{color:inherit;background:#8883}
.ex-agent-cursors small,.ex-agent-cursors .quiet{color:var(--dim);font-weight:430}
.ex-agent-cursors small{font-size:11.5px}
.ex-agent-cursors .push{margin-left:auto}
.ex-agent-cursors .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-agent-cursors hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-agent-cursors progress{accent-color:var(--blue)}
.ex-agent-cursors :is(h2,h3,p){margin:0}
.ex-agent-cursors button svg{flex:none}
.ex-agent-cursors option{background:var(--plate)}
@container(max-width:620px){.ex-agent-cursors .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-agent-cursors .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-agent-cursors *{animation:none!important;transition:none!important}}
.ex-agent-cursors .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-agent-cursors .line+.line{border-top:1px solid var(--line)}.ex-agent-cursors button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-agent-cursors .strip{overflow:auto}.ex-agent-cursors .dot{width:7px;height:7px;border-radius:2px;flex:none}.ex-agent-cursors article{padding:20px 12px 0 28px}.ex-agent-cursors article>*{margin-bottom:16px;position:relative}.ex-agent-cursors i{position:absolute;left:-27px;background:white;padding:3px;border-radius:50%;display:flex;animation:agent-cursors-cursor 4s ease infinite alternate}.ex-agent-cursors pre{padding:15px;background:#8881}.ex-agent-cursors mark{background:#8884;color:inherit;border-right:2px solid}@keyframes agent-cursors-cursor{to{transform:translateY(23px)}}`}),e.jsxs("div",{className:"box",children:[e.jsxs(Q,{children:[e.jsx(w,{size:14,color:"#389bf8"}),e.jsx("b",{children:"Product / Launches"}),e.jsx("span",{className:"push"}),e.jsxs("small",{children:[o?0:2," suggestions"]}),e.jsx("button",{className:"primary",onClick:()=>l(!o),children:o?"Undo":"Accept all"})]}),e.jsx("hr",{}),e.jsx(Z,{names:"Doc|Table",value:c,set:i}),c?e.jsx(e.Fragment,{children:["Headline · plan","Rollout · Nov 16"].map(r=>e.jsxs("div",{className:"line",children:[e.jsx(S,{size:15}),r,e.jsx("small",{className:"push",children:o?"Approved":"Pending"})]},r))}):e.jsxs("article",{children:[e.jsxs("h2",{children:["Pulse 2.0 – launch ",!o&&e.jsx("s",{children:"brief"})," ",e.jsx("mark",{children:"plan"})]}),e.jsxs("p",{children:[e.jsx("i",{children:G("anthropic-icon")}),"Teams lose 38% of their week to status updates. Pulse turns that work into a short daily brief, so nobody has to be the one."]}),e.jsxs(Y,{children:[e.jsx("div",{style:{borderRadius:8,background:"linear-gradient(120deg,#7773,#aaa4)"}}),e.jsx("p",{children:"The brief itself is one calm screen a team lead reads on Monday morning. Short, current and written from the work."})]}),e.jsx("h3",{children:"Rollout"}),e.jsxs("pre",{children:[e.jsx("i",{children:G("google-gmail")}),"const rollout = {",e.jsx("br",{}),' waitlist: "Nov 2",',e.jsx("br",{})," everyone: ",!o&&e.jsx("s",{children:"Nov 30"})," ",e.jsx("mark",{children:"Nov 16"}),e.jsx("br",{}),"}"]})]})]})]})}u("b",Object.freeze(Object.defineProperty({__proto__:null,default:J},Symbol.toStringTag,{value:"Module"})));function M({children:n,...t}){return e.jsx("div",{className:"r",...t,children:n})}function K({onAction:n}){const[t,s]=x.useState(-1),o=a=>{s(a===t?-1:a),n?.(a)},[l,c]=x.useState(""),[i,r]=x.useState(!1),d=["Planner","Coder","Writer","Reviewer","Release","Support Agent"];return e.jsxs("div",{className:"ex-agent-finder",style:{width:"100%",maxWidth:810},children:[e.jsx("style",{children:`.ex-agent-finder{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-agent-finder *{box-sizing:border-box;min-width:0}
.ex-agent-finder :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-agent-finder :is(button,select,summary){cursor:pointer}
.ex-agent-finder button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-agent-finder button:hover,.ex-agent-finder button[aria-pressed=true]{background:#8883}
.ex-agent-finder button:disabled{opacity:.4;cursor:default}
.ex-agent-finder .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-agent-finder .primary:hover{opacity:.84}
.ex-agent-finder .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-agent-finder .r+.r{margin-top:9px}
.ex-agent-finder .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-agent-finder .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-agent-finder .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-agent-finder .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-agent-finder .tabs button[aria-pressed=true],.ex-agent-finder .tabs button:hover{color:inherit;background:#8883}
.ex-agent-finder small,.ex-agent-finder .quiet{color:var(--dim);font-weight:430}
.ex-agent-finder small{font-size:11.5px}
.ex-agent-finder .push{margin-left:auto}
.ex-agent-finder .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-agent-finder hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-agent-finder progress{accent-color:var(--blue)}
.ex-agent-finder :is(h2,h3,p){margin:0}
.ex-agent-finder button svg{flex:none}
.ex-agent-finder option{background:var(--plate)}
@container(max-width:620px){.ex-agent-finder .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-agent-finder .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-agent-finder *{animation:none!important;transition:none!important}}
.ex-agent-finder .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-agent-finder .line+.line{border-top:1px solid var(--line)}.ex-agent-finder button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-agent-finder .strip{overflow:auto}.ex-agent-finder .dot{width:7px;height:7px;border-radius:2px;flex:none}.ex-agent-finder .folders{display:grid;grid-template-columns:1fr 200px}@container(max-width:520px){.ex-agent-finder .folders{grid-template-columns:1fr}}`}),e.jsxs("div",{className:"box",children:[e.jsxs(M,{children:[e.jsx(w,{size:14,color:"#389bf8"}),e.jsx("b",{children:"Launch v2.4"}),e.jsx("span",{className:"push"}),e.jsx("button",{"aria-label":"View",onClick:()=>r(!i),children:i?e.jsx(F,{size:14}):e.jsx(R,{size:14})}),e.jsx("input",{style:{width:120},placeholder:"Search",value:l,onChange:a=>c(a.target.value)})]}),e.jsx("hr",{}),e.jsxs("div",{className:"folders",children:[e.jsx("div",{style:{display:"grid",gridTemplateColumns:i?"1fr":"repeat(auto-fit,minmax(85px,1fr))",alignContent:"start"},children:d.map((a,f)=>a.toLowerCase().includes(l.toLowerCase())&&e.jsxs("button",{style:{flexDirection:i?"row":"column",border:0,background:t===f?"#4395f533":"transparent"},onClick:()=>o(f),children:[e.jsx(A,{fill:"#56b6f7",stroke:"#5fbcff",size:i?22:44}),a]},a))}),e.jsxs("div",{style:{textAlign:"center",padding:16,background:"var(--wash)"},children:[e.jsx(E,{fill:"#56b6f7",color:"#56b6f7",size:55}),e.jsx("h3",{children:d[t]||"Launch v2.4"}),e.jsx("small",{children:"Running for 1 h 48 min"}),e.jsx("hr",{}),["Agents","Tool calls","Failed calls","Tokens"].map((a,f)=>e.jsxs(M,{children:[e.jsx("small",{children:a}),e.jsx("b",{className:"push",children:[t<0?15:1,15+(t+1)*4,1,279224-32e3*(t+1)][f]})]},a))]})]}),e.jsx("hr",{}),e.jsxs("small",{children:["Launch v2.4 / ",d[t]||"6 items"]})]})]})}u("c",Object.freeze(Object.defineProperty({__proto__:null,default:K},Symbol.toStringTag,{value:"Module"})));function ee({children:n,...t}){return e.jsx("div",{className:"r",...t,children:n})}function ne({v:n,color:t="#46aaff"}){return e.jsx("div",{style:{height:5,borderRadius:10,background:"#8883",overflow:"hidden"},children:e.jsx("div",{style:{background:t,width:n+"%",height:"100%",transition:"width .3s"}})})}function C({children:n,color:t="#64baff"}){return e.jsx("span",{style:{fontSize:"0.86em",borderRadius:5,padding:"3px 6px",background:t+"20",color:t},children:n})}function te({onAction:n}){const t=["#519bff","#9765ef","#ed5095","#ed9b32","#18c6b0","#929195"],[s,o]=x.useState(-1),l=r=>{o(r===s?-1:r),n?.(r)},c=["Auditor","Fuzzer","Prover","Gas review"],i=["totalSupply can differ from the sum of balances","Owner can mint without a cap","Loop reads storage on every pass","Return value of transfer not checked"];return e.jsxs("div",{className:"ex-agent-findings",style:{width:"100%",maxWidth:680},children:[e.jsx("style",{children:`.ex-agent-findings{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-agent-findings *{box-sizing:border-box;min-width:0}
.ex-agent-findings :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-agent-findings :is(button,select,summary){cursor:pointer}
.ex-agent-findings button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-agent-findings button:hover,.ex-agent-findings button[aria-pressed=true]{background:#8883}
.ex-agent-findings button:disabled{opacity:.4;cursor:default}
.ex-agent-findings .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-agent-findings .primary:hover{opacity:.84}
.ex-agent-findings .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-agent-findings .r+.r{margin-top:9px}
.ex-agent-findings .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-agent-findings .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-agent-findings .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-agent-findings .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-agent-findings .tabs button[aria-pressed=true],.ex-agent-findings .tabs button:hover{color:inherit;background:#8883}
.ex-agent-findings small,.ex-agent-findings .quiet{color:var(--dim);font-weight:430}
.ex-agent-findings small{font-size:11.5px}
.ex-agent-findings .push{margin-left:auto}
.ex-agent-findings .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-agent-findings hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-agent-findings progress{accent-color:var(--blue)}
.ex-agent-findings :is(h2,h3,p){margin:0}
.ex-agent-findings button svg{flex:none}
.ex-agent-findings option{background:var(--plate)}
@container(max-width:620px){.ex-agent-findings .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-agent-findings .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-agent-findings *{animation:none!important;transition:none!important}}
.ex-agent-findings .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-agent-findings .line+.line{border-top:1px solid var(--line)}.ex-agent-findings button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-agent-findings .strip{overflow:auto}.ex-agent-findings .dot{width:7px;height:7px;border-radius:2px;flex:none}`}),e.jsxs("div",{className:"box",children:[e.jsxs(ee,{children:[e.jsx(w,{size:14,color:"#389bf8"}),e.jsx("b",{children:"Verification"}),e.jsx("small",{children:"32 of 64 checks"}),e.jsx("span",{className:"push"}),e.jsx(C,{color:"#fa8061",children:"2 critical"}),e.jsx(C,{color:"#faa527",children:"2 warnings"})]}),e.jsx("hr",{}),c.map((r,d)=>e.jsxs("button",{className:"line","aria-pressed":s===d,onClick:()=>l(d),children:[e.jsx(N,{size:15,color:t[d]}),e.jsxs("span",{children:[r,e.jsx("br",{}),e.jsx("small",{children:["Checking access control on mint","Shrinking a failing case","Checking balance conservation","Checking loop costs"][d]})]}),e.jsx("div",{className:"push",style:{width:"24%"},children:e.jsx(ne,{v:[46,50,42,70][d]})}),e.jsx("small",{children:["11/24","9/18","5/12","7/10"][d]})]},r)),e.jsx("hr",{}),e.jsx("small",{children:"LATEST FINDINGS"}),i.map((r,d)=>(s<0||[2,0,3,1][d]===s)&&e.jsxs("details",{children:[e.jsxs("summary",{style:{padding:"10px 0"},children:[e.jsx(C,{color:t[d%2+2],children:d%2?"!":"×"})," ",r]}),e.jsxs("small",{children:[c[[2,0,3,1][d]]," · Token.sol · line ",24+d*15]})]},r))]})]})}u("d",Object.freeze(Object.defineProperty({__proto__:null,default:te},Symbol.toStringTag,{value:"Module"})));function D({children:n,...t}){return e.jsx("div",{className:"r",...t,children:n})}function re({names:n,value:t,set:s}){return e.jsx("div",{className:"tabs",children:n.split("|").map((o,l)=>e.jsx("button",{"aria-pressed":l===t,onClick:()=>s(l),children:o},o))})}function ae({children:n,color:t="#64baff"}){return e.jsx("span",{style:{fontSize:"0.86em",borderRadius:5,padding:"3px 6px",background:t+"20",color:t},children:n})}function ie({onAction:n}){const t=["#519bff","#9765ef","#ed5095","#ed9b32","#18c6b0","#929195"],[s,o]=x.useState(-1),l=g=>{o(g===s?-1:g),n?.(g)},[c,i]=x.useState(0),[r,d]=x.useState(""),a=["Orchestrator","Planner","Researcher","Coder","Docs","Test runner","Search","Read","Patch","Repro","Refactor","Run tests","Review"],f=["You","Lead","Researcher","Coder","GitHub","Vercel"];return e.jsxs("div",{className:"ex-agent-flame-graph",style:{width:"100%",maxWidth:820},children:[e.jsx("style",{children:`.ex-agent-flame-graph{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-agent-flame-graph *{box-sizing:border-box;min-width:0}
.ex-agent-flame-graph :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-agent-flame-graph :is(button,select,summary){cursor:pointer}
.ex-agent-flame-graph button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-agent-flame-graph button:hover,.ex-agent-flame-graph button[aria-pressed=true]{background:#8883}
.ex-agent-flame-graph button:disabled{opacity:.4;cursor:default}
.ex-agent-flame-graph .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-agent-flame-graph .primary:hover{opacity:.84}
.ex-agent-flame-graph .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-agent-flame-graph .r+.r{margin-top:9px}
.ex-agent-flame-graph .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-agent-flame-graph .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-agent-flame-graph .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-agent-flame-graph .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-agent-flame-graph .tabs button[aria-pressed=true],.ex-agent-flame-graph .tabs button:hover{color:inherit;background:#8883}
.ex-agent-flame-graph small,.ex-agent-flame-graph .quiet{color:var(--dim);font-weight:430}
.ex-agent-flame-graph small{font-size:11.5px}
.ex-agent-flame-graph .push{margin-left:auto}
.ex-agent-flame-graph .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-agent-flame-graph hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-agent-flame-graph progress{accent-color:var(--blue)}
.ex-agent-flame-graph :is(h2,h3,p){margin:0}
.ex-agent-flame-graph button svg{flex:none}
.ex-agent-flame-graph option{background:var(--plate)}
@container(max-width:620px){.ex-agent-flame-graph .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-agent-flame-graph .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-agent-flame-graph *{animation:none!important;transition:none!important}}
.ex-agent-flame-graph .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-agent-flame-graph .line+.line{border-top:1px solid var(--line)}.ex-agent-flame-graph button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-agent-flame-graph .strip{overflow:auto}.ex-agent-flame-graph .dot{width:7px;height:7px;border-radius:2px;flex:none}.ex-agent-flame-graph .timeline{min-width:650px;position:relative;min-height:260px;background:repeating-linear-gradient(to right,#8882 0 1px,transparent 1px 20%)}.ex-agent-flame-graph .span{height:30px;display:flex;align-items:center}.ex-agent-flame-graph .timeline button:hover{z-index:1;position:relative;background:var(--plate)!important;min-width:max-content}`}),e.jsxs("div",{className:"box",children:[e.jsxs(D,{children:[e.jsx(w,{size:14,color:"#389bf8"}),e.jsx("b",{children:"Ship v2.4"}),e.jsx("span",{className:"push"}),e.jsx(re,{names:"Time|Tokens|Cost",value:c,set:i})]}),e.jsx("hr",{}),e.jsxs(D,{children:[e.jsx("small",{children:s<0?"Run · select a span":a[s]+" · "+(5+s)+"s"}),e.jsx("input",{type:"search",className:"push",placeholder:"Filter calls",onChange:g=>d(g.target.value)})]}),e.jsx("div",{className:"strip",children:e.jsxs("div",{className:"timeline",children:[e.jsx(D,{style:{justifyContent:"space-between",padding:"10px 0"},children:["0s","15s","30s","45s","1m","1m 15s"].map(g=>e.jsx("small",{children:g},g))}),a.map((g,m)=>{const ye=[0,1,20,46,31,67,3,20,48,74,80,87,91][m],z=[100,18,25,54,13,32,12,10,16,24,16,12,6][m],$=t[m===8?2:m%5];return g.toLowerCase().includes(r.toLowerCase())?e.jsx("div",{className:"span",style:{position:"absolute",left:ye+"%",width:z+"%",top:40+[0,1,1,1,2,2,2,2,2,3,4,5,6][m]*28},children:e.jsx("div",{style:{position:"relative",flex:1},children:e.jsxs("button",{title:g,onClick:()=>l(m),style:{marginLeft:0,width:"100%",height:23,padding:2,fontSize:11,overflow:"visible",whiteSpace:"nowrap",background:$+(s===m?"88":"25"),borderBottom:"2px solid "+$},children:[g," ",c===2?"$"+(z*.01).toFixed(2):c?z+"k":z+"s"]})})},g):null})]})}),s>=0&&e.jsxs(ae,{children:[a[s]," · ",f[s%6]," · ",s===8?"Failed":"Complete"]})]})]})}u("e",Object.freeze(Object.defineProperty({__proto__:null,default:ie},Symbol.toStringTag,{value:"Module"})));function O({children:n,...t}){return e.jsx("div",{className:"r",...t,children:n})}function se({children:n,color:t="#64baff"}){return e.jsx("span",{style:{fontSize:"0.86em",borderRadius:5,padding:"3px 6px",background:t+"20",color:t},children:n})}function oe({onAction:n}){const t=["#519bff","#9765ef","#ed5095","#ed9b32","#18c6b0","#929195"],[s,o]=x.useState(-1),l=i=>{o(i===s?-1:i),n?.(i)},c=["Launch lead","Support lead","Release manager","Market analyst"];return e.jsxs("div",{className:"ex-agent-fleet",style:{width:"100%",maxWidth:680},children:[e.jsx("style",{children:`.ex-agent-fleet{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-agent-fleet *{box-sizing:border-box;min-width:0}
.ex-agent-fleet :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-agent-fleet :is(button,select,summary){cursor:pointer}
.ex-agent-fleet button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-agent-fleet button:hover,.ex-agent-fleet button[aria-pressed=true]{background:#8883}
.ex-agent-fleet button:disabled{opacity:.4;cursor:default}
.ex-agent-fleet .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-agent-fleet .primary:hover{opacity:.84}
.ex-agent-fleet .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-agent-fleet .r+.r{margin-top:9px}
.ex-agent-fleet .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-agent-fleet .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-agent-fleet .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-agent-fleet .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-agent-fleet .tabs button[aria-pressed=true],.ex-agent-fleet .tabs button:hover{color:inherit;background:#8883}
.ex-agent-fleet small,.ex-agent-fleet .quiet{color:var(--dim);font-weight:430}
.ex-agent-fleet small{font-size:11.5px}
.ex-agent-fleet .push{margin-left:auto}
.ex-agent-fleet .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-agent-fleet hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-agent-fleet progress{accent-color:var(--blue)}
.ex-agent-fleet :is(h2,h3,p){margin:0}
.ex-agent-fleet button svg{flex:none}
.ex-agent-fleet option{background:var(--plate)}
@container(max-width:620px){.ex-agent-fleet .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-agent-fleet .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-agent-fleet *{animation:none!important;transition:none!important}}
.ex-agent-fleet .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-agent-fleet .line+.line{border-top:1px solid var(--line)}.ex-agent-fleet button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-agent-fleet .strip{overflow:auto}.ex-agent-fleet .dot{width:7px;height:7px;border-radius:2px;flex:none}.ex-agent-fleet .fleet{display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:14px}@container(max-width:535px){.ex-agent-fleet .fleet{display:block}}`}),e.jsxs("div",{className:"box",children:[e.jsxs(O,{children:[e.jsx(w,{size:14,color:"#389bf8"}),e.jsx("b",{children:"Fleet"}),e.jsx("span",{className:"push"}),e.jsx("small",{children:"4 agents / 14 sub-agents · 7 running"}),e.jsx("b",{children:"$4.86"})]}),e.jsx("hr",{}),e.jsxs("div",{className:"fleet",children:[e.jsx("div",{children:c.map((i,r)=>e.jsx("button",{className:"line","aria-pressed":s===r,onClick:()=>l(r),children:e.jsxs("div",{style:{flex:1},children:[e.jsxs(O,{children:[e.jsx(N,{color:t[r],size:15}),i,e.jsx("span",{className:"push"}),e.jsx(se,{color:r===3?"#29ba79":t[0],children:r===3?"Done":"Running"})]}),e.jsx("p",{style:{margin:"8px 0"},children:["Launch the new pricing page by Friday","Answer 48 open tickets in the queue","Ship version 2.4 to the App Store","Write the weekly competitor report"][r]}),e.jsxs("small",{children:[["1 needs you","2/4 running","1 failed","All 3 done"][r]," ","· $",[2.16,1.21,.62,.87][r]]})]})},i))}),e.jsx("div",{children:s<0?e.jsx("small",{children:"─"}):e.jsxs("div",{className:"box",children:[e.jsx("b",{children:c[s]}),e.jsx("hr",{}),[["Design","Copy","QA"],["Triage","Billing","Product","Help"],["Build","Sign","Review","Deploy"],["Search","Compare","Write"]][s].map((i,r)=>e.jsxs("div",{className:"line",children:[e.jsx(T,{size:15}),i,e.jsx("small",{className:"push",children:s===3||r===0?"Complete":"In progress"})]},i))]})})]})]})]})}u("f",Object.freeze(Object.defineProperty({__proto__:null,default:oe},Symbol.toStringTag,{value:"Module"})));const j=["#44adff","#b282ff","#f451a5","#ffad4f","#3bcbba","#65d593","#f77961","#8e97ff"];function de({i:n=0}){return e.jsx("span",{className:"mark",style:{color:j[n%j.length]}})}function le({children:n,close:t}){return e.jsxs("div",{className:"foot line",role:"status",children:[e.jsx("span",{className:"fill",children:n}),e.jsx("button",{type:"button","aria-label":"Close details",onClick:t,children:e.jsx(k,{size:"1.2em"})})]})}const b=[{name:"You",model:"",description:"",status:"",x:33,y:10,width:13,info:"Sent the release brief"},{name:"Notion",model:"",description:"",status:"",x:59,y:10,width:14,info:"Read project brief"},{name:"Slack",model:"",description:"",status:"",x:11,y:31,width:15,info:"Posted summary"},{name:"Writer",model:"Sonnet 5.5",description:"",status:"",x:36,y:31,width:17,info:"Drafting release notes"},{name:"Researcher",model:"Sonnet 5.5",description:"",status:"",x:62,y:31,width:19,info:"Read 6 sources"},{name:"Web search",model:"",description:"",status:"",x:87,y:31,width:19,info:"4 queries"},{name:"Orchestrator",model:"Opus 5.5",description:"",status:"",x:50,y:49,width:19,info:"5 agents online"},{name:"Stripe",model:"",description:"",status:"",x:17,y:63,width:14,info:"Retrieved plan limits"},{name:"Coder",model:"GPT-5",description:"",status:"",x:36,y:63,width:16,info:"Updated checkout"},{name:"Analyst",model:"Gemini",description:"",status:"",x:62,y:63,width:16,info:"Verifying revenue"},{name:"HubSpot",model:"",description:"",status:"",x:86,y:63,width:16,info:"Synced 42 contacts"},{name:"GitHub",model:"",description:"",status:"",x:36,y:85,width:16,info:"Opened PR 482"},{name:"Database",model:"",description:"",status:"",x:63,y:85,width:18,info:"Read 234 rows"}],ce=[[0,6],[1,3],[2,3],[3,6,5],[4,6,5],[4,5],[7,8],[8,11],[6,8],[6,9],[9,10,6],[9,12]];function pe(){const[n,t]=x.useState(-1);return e.jsxs("div",{className:"local-agent-graph",children:[e.jsx("style",{children:ge}),e.jsxs("div",{className:"surface",children:[e.jsxs("div",{className:"line head",children:[e.jsx("b",{children:"✧ Agent graph"}),e.jsx("small",{className:"end",children:"5 agents　7 tools　36 calls/min　$0.32"})]}),e.jsxs("div",{className:"diagram",children:[e.jsx("svg",{"aria-hidden":"true",className:"edges",width:"100%",height:"100%",viewBox:"0 0 100 100",preserveAspectRatio:"none",children:ce.map(([s,o,l=0],c)=>{const i=b[s],r=b[o],d=(i.y+r.y)/2,a=(i.x+r.x)/2,f=Math.abs(i.y-r.y)>20?"M"+i.x+" "+i.y+" V"+d+" H"+r.x+" V"+r.y:"M"+i.x+" "+i.y+" H"+a+" V"+r.y+" H"+r.x;return e.jsx("path",{d:f,fill:"none",stroke:n===s||n===o?j[l%8]:n<0?j[l%8]+"77":"#343438",vectorEffect:"non-scaling-stroke",strokeWidth:n===s||n===o?1.5:.8,strokeLinejoin:"round"},c)})}),b.map(({name:s,model:o,description:l,status:c,x:i,y:r,width:d},a)=>e.jsxs("button",{type:"button",className:"node",style:{left:i+"%",top:r+"%",width:d+"%"},onClick:()=>{t(n===a?-1:a)},"aria-pressed":n===a,children:[e.jsx("span",{className:"symbol",style:{color:j[a%8]},children:a===6?e.jsx(_,{size:"1.7em"}):o?e.jsx(L,{size:"1.4em"}):e.jsx(W,{size:"1.3em"})}),e.jsx("b",{children:s}),e.jsx("small",{children:o})]},a))]}),e.jsx("div",{className:"line",style:{justifyContent:"center"},children:["Call","Answer","Needs you","Failed"].map((s,o)=>e.jsxs("small",{children:[e.jsx(de,{i:[0,5,3,6][o]})," ",s]},s))}),n>=0&&e.jsxs(le,{close:()=>t(-1),children:[e.jsx("b",{children:b[n].name})," ·"," ",b[n].info||b[n].description||b[n].model," "]})]})]})}const ge=`.local-agent-graph {
  width: 100%;
  max-width: 530px;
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
    height: 33em;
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
      height: 37.949999999999996em;
    }
  }
  .node {
    background: transparent;
    border: 0;
    box-shadow: none;
    text-align: center;
    padding: 0;
  }
  .symbol {
    display: grid;
    place-items: center;
    margin: auto auto 0.4em;
    width: 3.3em;
    height: 3.3em;
    background: #29292c;
    border-radius: 0.8em;
    box-shadow: 0 3px 7px #0005;
  }
  .edges path {
    opacity: 0.6;
  }
}
`;u("g",Object.freeze(Object.defineProperty({__proto__:null,default:pe},Symbol.toStringTag,{value:"Module"})));const y=["#44adff","#b282ff","#f451a5","#ffad4f","#3bcbba","#65d593","#f77961","#8e97ff"];function xe({children:n,color:t="#b5b5bb"}){return e.jsx("span",{className:"chip",style:{color:t,background:t+"1a"},children:n})}function fe({i:n=0}){return e.jsx("span",{className:"mark",style:{color:y[n%y.length]}})}function me({children:n,close:t}){return e.jsxs("div",{className:"foot line",role:"status",children:[e.jsx("span",{className:"fill",children:n}),e.jsx("button",{type:"button","aria-label":"Close details",onClick:t,children:e.jsx(k,{size:"1.2em"})})]})}const v=[{name:"Researcher",model:"Opus 5.5 · $1.33",description:"Find the sources, pull the facts and decide the angle.",status:"",x:16,y:19,width:32,info:"12 sources and 4 references"},{name:"Writer",model:"GPT-5 · $0.62",description:"Turn the brief into a first draft in the team’s voice.",status:"",x:50,y:19,width:32,info:"Drafted 1,092 words"},{name:"Reviewer",model:"Gemini Pro",description:"Checks every claim against its source before it ships.",status:"Working",x:84,y:19,width:32,info:"Checking claims against 12 sources"},{name:"Researcher → Writer",model:"4 handoffs",description:`Reply to churned team
High priority · 12 sources
Support macro for refunds
50 examples · refund policy`,status:"",x:33,y:72,width:31,info:"Sources attached to each brief"},{name:"Writer → Reviewer",model:"4 handoffs",description:`Reply to churned team
Draft v1 · 1,092 words
Support macro for refunds
Macro draft · warm tone`,status:"",x:67,y:72,width:31,info:"Reviewer received the first draft"}],ue=[[0,3],[1,3],[1,4],[2,4]];function he(){const[n,t]=x.useState(-1),[s,o]=x.useState(!1);return e.jsxs("div",{className:"local-agent-handoff",children:[e.jsx("style",{children:be}),e.jsxs("div",{className:"surface",children:[e.jsxs("div",{className:"diagram",children:[e.jsx("svg",{"aria-hidden":"true",className:"edges",width:"100%",height:"100%",viewBox:"0 0 100 100",preserveAspectRatio:"none",children:ue.map(([l,c,i=0],r)=>{const d=v[l],a=v[c],f=(d.y+a.y)/2,g=(d.x+a.x)/2,m=Math.abs(d.y-a.y)>20?"M"+d.x+" "+d.y+" V"+f+" H"+a.x+" V"+a.y:"M"+d.x+" "+d.y+" H"+g+" V"+a.y+" H"+a.x;return e.jsx("path",{d:m,fill:"none",stroke:n===l||n===c?y[i%8]:n<0?y[i%8]+"77":"#343438",vectorEffect:"non-scaling-stroke",strokeWidth:n===l||n===c?1.5:.8,strokeLinejoin:"round"},r)})}),v.map(({name:l,model:c,description:i,status:r,x:d,y:a,width:f},g)=>e.jsxs("button",{type:"button",className:"node",style:{left:d+"%",top:a+"%",width:f+"%"},onClick:()=>{t(n===g?-1:g)},"aria-pressed":n===g,children:[e.jsxs("div",{className:"line",children:[e.jsx(fe,{i:g}),e.jsxs("div",{className:"fill",children:[e.jsx("b",{children:l}),c&&e.jsx("small",{children:c})]}),r&&e.jsx(xe,{color:/Working|Running|Calling|Sorting|Active/.test(r)?y[0]:/Done|Pass/.test(r)?y[5]:/Needs|Review|Blocking|Waiting/.test(r)?y[3]:"#acacb2",children:r})]}),i&&e.jsx("div",{className:"desc",children:i})]},g))]}),n>=0&&e.jsxs(me,{close:()=>t(-1),children:[e.jsx("b",{children:v[n].name})," ·"," ",v[n].info||v[n].description||v[n].model," ",n===3&&e.jsx("button",{type:"button",className:"chip",onClick:()=>o(!0),children:s?"Sent":"Pass to reviewer"})]})]})]})}const be=`.local-agent-handoff {
  width: 100%;
  max-width: 738px;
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
  .blue {
    color: var(--blue);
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
  .surface {
    container-type: inline-size;
    font-size: min(11px, 2.55cqw);
  }
  .diagram {
    position: relative;
    height: 32em;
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
      height: 36.8em;
    }
  }
  .node .desc {
    line-height: 1.9;
  }
  .node {
    background: #1b1b1e;
  }
  .node:nth-of-type(n + 4) .desc {
    padding: 0.7em;
    background: #242427;
  }
  .edges path {
    stroke: var(--blue);
  }
}
`;u("h",Object.freeze(Object.defineProperty({__proto__:null,default:he},Symbol.toStringTag,{value:"Module"})))})}}));
