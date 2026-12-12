System.register(["./runtime.js"],(function(u,Pe){"use strict";var h,e,T,F,k,q,O,z,H,C,W,L,N,G,D,I,V,B,S,Q,$,E,U,X,Y,J,R,K,Z,A,ee,te,ne,ie;return{setters:[o=>{h=o.r,e=o.j,T=o.b,F=o.q,k=o.k,q=o.M,O=o.s,z=o.e,H=o.L,C=o.t,W=o.F,L=o.u,N=o.v,G=o.N,D=o.W,I=o.i,V=o.B,B=o.H,S=o.w,Q=o.x,$=o.y,E=o.z,U=o.p,X=o.O,Y=o.G,J=o.D,R=o.X,K=o.E,Z=o.J,A=o.T,ee=o.K,te=o.Q,ne=o.V,ie=o.d}],execute:(function(){const o=[["Writer","#5fcaff","Tighten the headline","launch brief","launch plan"],["Planner","#50deb6","Move the release forward","Nov 30","Nov 16"]];function oe({onAction:t}){const[n,c]=h.useState([]),[f,g]=h.useState(0),[x,d]=h.useState(!1),i=p=>{c(p),t?.(p)},s=n.length===o.length,l=p=>{const[r,a,,y,m]=o[p];return n.includes(p)?m:e.jsxs("button",{type:"button",className:"editor-edit",style:{"--tint":a},"aria-pressed":f===p,onClick:()=>g(p),children:[e.jsx("s",{children:y})," ",e.jsx("mark",{children:m}),e.jsxs("span",{children:[e.jsx(O,{size:15,fill:a}),e.jsx("b",{children:r})]})]})};return e.jsxs("div",{className:"coeditor",children:[e.jsx("style",{children:de}),e.jsxs("div",{className:"editor-panel",children:[e.jsxs("header",{children:[e.jsx(T,{size:17}),e.jsx("b",{children:"Product / Launches"}),e.jsxs("button",{type:"button",className:"editor-primary",onClick:()=>i(s?[]:[0,1]),children:[s?e.jsx(F,{size:14}):e.jsx(k,{size:15}),s?"Undo all":"Accept all"]})]}),e.jsxs("div",{className:"editor-tabs",children:[["Document","Changes"].map((p,r)=>e.jsx("button",{type:"button","aria-pressed":x===!!r,onClick:()=>d(!!r),children:p},p)),e.jsxs("small",{children:[2-n.length," pending"]})]}),x?e.jsx("div",{className:"editor-changes",children:o.map(([p,r,a,y,m],w)=>e.jsxs("button",{type:"button","aria-pressed":f===w,onClick:()=>g(w),children:[e.jsx("b",{style:{color:r},children:p}),e.jsxs("span",{children:[a,e.jsxs("small",{children:[e.jsx("s",{children:y})," → ",m]})]}),n.includes(w)&&e.jsx(k,{size:16})]},p))}):e.jsxs("article",{children:[e.jsxs("h2",{children:["Pulse 2.0 ",l(0)]}),e.jsx("p",{children:"Every Monday, Pulse collects project updates into a single brief. Each team sees what shipped, what’s blocked and who can help."}),e.jsx("h3",{children:"Release schedule"}),e.jsxs("div",{className:"milestones",children:[e.jsxs("div",{children:[e.jsx("small",{children:"Private beta"}),"Oct 19"]}),e.jsxs("div",{children:[e.jsx("small",{children:"Waitlist"}),"Nov 2"]}),e.jsxs("div",{children:[e.jsx("small",{children:"Public release"}),l(1)]})]})]}),e.jsxs("footer",{"aria-live":"polite",children:[e.jsx(q,{size:17,color:o[f][1]}),e.jsx("span",{children:o[f][2]}),e.jsx("button",{type:"button",onClick:()=>{const p=n.includes(f);i(p?n.filter(r=>r!==f):[...n,f]),!p&&!n.length&&g(1-f)},children:n.includes(f)?"Undo":"Accept"})]})]})]})}const de=`
.coeditor{width:min(640px,100%);container-type:inline-size;--line:#80879632;--dim:light-dark(#616775,#b1b5bf);font:500 13px/1.55 system-ui,sans-serif;color:light-dark(#272b34,#eff1f6);text-align:left}
.coeditor *{box-sizing:border-box}
.coeditor .editor-panel{border-radius:16px;border:1px solid var(--line);background:light-dark(#fff,#1c1e24);overflow:hidden}
.coeditor :is(header,footer,.editor-tabs,button){display:flex;align-items:center;gap:8px}
.coeditor :is(header,footer){padding:14px 18px}
.coeditor header{border-bottom:1px solid var(--line)}
.coeditor button{font:inherit;border:none;background:none;color:inherit;cursor:pointer;padding:5px 9px;border-radius:7px}
.coeditor button:hover,.coeditor button[aria-pressed=true],.coeditor footer button{background:var(--line)}
.coeditor button.editor-primary,.coeditor footer button,.coeditor .editor-tabs small{margin-left:auto;white-space:nowrap}
.coeditor button.editor-primary{background:light-dark(#252831,#f2f3f6);color:light-dark(white,#14151a);font-weight:600}
.coeditor button.editor-primary:hover{opacity:.85}
.coeditor .editor-tabs{padding:12px 16px;gap:4px;color:var(--dim)}
.coeditor small{display:block;font-size:12px;color:var(--dim)}
.coeditor article,.coeditor .editor-changes{padding:10px clamp(16px,6cqw,40px) 34px}
.coeditor h2{margin:0 0 31px;font-size:clamp(17px,3.8cqw,24px);letter-spacing:-.04em;line-height:1.6}
.coeditor p{font-size:14px;font-weight:430;color:var(--dim);margin:0 0 20px;line-height:1.7}
.coeditor h3{font-size:15px;margin:0 0 8px}
.coeditor .editor-edit{display:inline-block;padding:0;position:relative;letter-spacing:inherit}
.coeditor s{font-weight:400;color:var(--dim);font-size:.8em}
.coeditor mark{color:inherit;border-right:2px solid var(--tint);background:color-mix(in srgb,var(--tint) 20%,transparent);padding:0 3px}
.coeditor .editor-edit span{display:flex;color:var(--tint);position:absolute;right:0;top:98%;font:600 10px/1.6 system-ui;letter-spacing:0;animation:coeditor-caret 4s ease-in-out infinite alternate}
.coeditor .editor-edit span b{color:#101824;background:var(--tint);padding:1px 6px;border-radius:1px 6px 6px;margin:6px 0 0 -3px}
.coeditor .milestones{display:grid;grid-template-columns:1fr 1fr 1.35fr;background:#888a9d11;border:1px solid var(--line);padding:13px 16px 26px;border-radius:10px;font-weight:650;gap:6px}
.coeditor .milestones small{font-weight:450;margin-bottom:6px}
.coeditor .editor-changes button{width:100%;text-align:left;padding:14px;gap:18px}
.coeditor footer{border-top:1px solid var(--line);color:var(--dim)}
@keyframes coeditor-caret{0%,24%{transform:translateX(-14px)}70%,100%{transform:translateX(0)}}
@media(prefers-reduced-motion:reduce){.coeditor .editor-edit span{animation:none}}
@container(max-width:430px){.coeditor .milestones{display:flex;flex-direction:column;gap:11px}.coeditor .milestones>div{display:flex;align-items:center;justify-content:space-between}.coeditor .milestones small{margin:0}.coeditor :is(header,footer,.editor-tabs){padding:12px;flex-wrap:wrap;font-size:12px}.coeditor h2{font-size:16px}}
`;u("a",Object.freeze(Object.defineProperty({__proto__:null,default:oe},Symbol.toStringTag,{value:"Module"})));function ae({children:t,...n}){return e.jsx("div",{className:"r",...n,children:t})}function le({onAction:t}){const[n,c]=h.useState(-1),f=l=>{c(l===n?-1:l),t?.(l)},[g,x]=h.useState(""),[d,i]=h.useState(!1),s=["Planner","Coder","Writer","Reviewer","Release","Support Agent"];return e.jsxs("div",{className:"ex-agent-finder",style:{width:"100%",maxWidth:810},children:[e.jsx("style",{children:`.ex-agent-finder{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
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
.ex-agent-finder .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-agent-finder .line+.line{border-top:1px solid var(--line)}.ex-agent-finder button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-agent-finder .strip{overflow:auto}.ex-agent-finder .dot{width:7px;height:7px;border-radius:2px;flex:none}.ex-agent-finder .folders{display:grid;grid-template-columns:1fr 200px}@container(max-width:520px){.ex-agent-finder .folders{grid-template-columns:1fr}}`}),e.jsxs("div",{className:"box",children:[e.jsxs(ae,{children:[e.jsx(z,{size:14,color:"#389bf8"}),e.jsx("b",{children:"Launch v2.4"}),e.jsx("span",{className:"push"}),e.jsx("button",{"aria-label":"View",onClick:()=>i(!d),children:d?e.jsx(H,{size:14}):e.jsx(C,{size:14})}),e.jsx("input",{style:{width:120},placeholder:"Search",value:g,onChange:l=>x(l.target.value)})]}),e.jsx("hr",{}),e.jsxs("div",{className:"folders",children:[e.jsx("div",{style:{display:"grid",gridTemplateColumns:d?"1fr":"repeat(auto-fit,minmax(85px,1fr))",alignContent:"start"},children:s.map((l,p)=>l.toLowerCase().includes(g.toLowerCase())&&e.jsxs("button",{style:{flexDirection:d?"row":"column",border:0,background:n===p?"#4395f533":"transparent"},onClick:()=>f(p),children:[e.jsx(W,{fill:"#56b6f7",stroke:"#5fbcff",size:d?22:44}),l]},l))}),e.jsxs("div",{style:{textAlign:"center",padding:16,background:"var(--wash)"},children:[e.jsx(L,{fill:"#56b6f7",color:"#56b6f7",size:55}),e.jsx("h3",{children:s[n]||"Launch v2.4"}),e.jsx("small",{children:"Running for 1 h 48 min"}),e.jsx("hr",{}),["Agents","Tool calls","Failed calls","Tokens"].map((l,p)=>e.jsxs(ae,{children:[e.jsx("small",{children:l}),e.jsx("b",{className:"push",children:[n<0?15:1,15+(n+1)*4,1,279224-32e3*(n+1)][p]})]},l))]})]}),e.jsx("hr",{}),e.jsxs("small",{children:["Launch v2.4 / ",s[n]||"6 items"]})]})]})}u("b",Object.freeze(Object.defineProperty({__proto__:null,default:le},Symbol.toStringTag,{value:"Module"})));function ce({children:t,...n}){return e.jsx("div",{className:"r",...n,children:t})}function pe({v:t,color:n="#46aaff"}){return e.jsx("div",{style:{height:5,borderRadius:10,background:"#8883",overflow:"hidden"},children:e.jsx("div",{style:{background:n,width:t+"%",height:"100%",transition:"width .3s"}})})}function M({children:t,color:n="#64baff"}){return e.jsx("span",{style:{fontSize:"0.86em",borderRadius:5,padding:"3px 6px",background:n+"20",color:n},children:t})}function xe({onAction:t}){const n=["#519bff","#9765ef","#ed5095","#ed9b32","#18c6b0","#929195"],[c,f]=h.useState(-1),g=i=>{f(i===c?-1:i),t?.(i)},x=["Auditor","Fuzzer","Prover","Gas review"],d=["totalSupply can differ from the sum of balances","Owner can mint without a cap","Loop reads storage on every pass","Return value of transfer not checked"];return e.jsxs("div",{className:"ex-agent-findings",style:{width:"100%",maxWidth:680},children:[e.jsx("style",{children:`.ex-agent-findings{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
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
.ex-agent-findings .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-agent-findings .line+.line{border-top:1px solid var(--line)}.ex-agent-findings button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-agent-findings .strip{overflow:auto}.ex-agent-findings .dot{width:7px;height:7px;border-radius:2px;flex:none}`}),e.jsxs("div",{className:"box",children:[e.jsxs(ce,{children:[e.jsx(z,{size:14,color:"#389bf8"}),e.jsx("b",{children:"Verification"}),e.jsx("small",{children:"32 of 64 checks"}),e.jsx("span",{className:"push"}),e.jsx(M,{color:"#fa8061",children:"2 critical"}),e.jsx(M,{color:"#faa527",children:"2 warnings"})]}),e.jsx("hr",{}),x.map((i,s)=>e.jsxs("button",{className:"line","aria-pressed":c===s,onClick:()=>g(s),children:[e.jsx(N,{size:15,color:n[s]}),e.jsxs("span",{children:[i,e.jsx("br",{}),e.jsx("small",{children:["Checking access control on mint","Shrinking a failing case","Checking balance conservation","Checking loop costs"][s]})]}),e.jsx("div",{className:"push",style:{width:"24%"},children:e.jsx(pe,{v:[46,50,42,70][s]})}),e.jsx("small",{children:["11/24","9/18","5/12","7/10"][s]})]},i)),e.jsx("hr",{}),e.jsx("small",{children:"LATEST FINDINGS"}),d.map((i,s)=>(c<0||[2,0,3,1][s]===c)&&e.jsxs("details",{children:[e.jsxs("summary",{style:{padding:"10px 0"},children:[e.jsx(M,{color:n[s%2+2],children:s%2?"!":"×"})," ",i]}),e.jsxs("small",{children:[x[[2,0,3,1][s]]," · Token.sol · line ",24+s*15]})]},i))]})]})}u("c",Object.freeze(Object.defineProperty({__proto__:null,default:xe},Symbol.toStringTag,{value:"Module"})));function _({children:t,...n}){return e.jsx("div",{className:"r",...n,children:t})}function ge({names:t,value:n,set:c}){return e.jsx("div",{className:"tabs",children:t.split("|").map((f,g)=>e.jsx("button",{"aria-pressed":g===n,onClick:()=>c(g),children:f},f))})}function fe({children:t,color:n="#64baff"}){return e.jsx("span",{style:{fontSize:"0.86em",borderRadius:5,padding:"3px 6px",background:n+"20",color:n},children:t})}function he({onAction:t}){const n=["#519bff","#9765ef","#ed5095","#ed9b32","#18c6b0","#929195"],[c,f]=h.useState(-1),g=r=>{f(r===c?-1:r),t?.(r)},[x,d]=h.useState(0),[i,s]=h.useState(""),l=["Orchestrator","Planner","Researcher","Coder","Docs","Test runner","Search","Read","Patch","Repro","Refactor","Run tests","Review"],p=["You","Lead","Researcher","Coder","GitHub","Vercel"];return e.jsxs("div",{className:"ex-agent-flame-graph",style:{width:"100%",maxWidth:820},children:[e.jsx("style",{children:`.ex-agent-flame-graph{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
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
.ex-agent-flame-graph .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-agent-flame-graph .line+.line{border-top:1px solid var(--line)}.ex-agent-flame-graph button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-agent-flame-graph .strip{overflow:auto}.ex-agent-flame-graph .dot{width:7px;height:7px;border-radius:2px;flex:none}.ex-agent-flame-graph .timeline{min-width:650px;position:relative;min-height:260px;background:repeating-linear-gradient(to right,#8882 0 1px,transparent 1px 20%)}.ex-agent-flame-graph .span{height:30px;display:flex;align-items:center}.ex-agent-flame-graph .timeline button:hover{z-index:1;position:relative;background:var(--plate)!important;min-width:max-content}`}),e.jsxs("div",{className:"box",children:[e.jsxs(_,{children:[e.jsx(z,{size:14,color:"#389bf8"}),e.jsx("b",{children:"Ship v2.4"}),e.jsx("span",{className:"push"}),e.jsx(ge,{names:"Time|Tokens|Cost",value:x,set:d})]}),e.jsx("hr",{}),e.jsxs(_,{children:[e.jsx("small",{children:c<0?"Run · select a span":l[c]+" · "+(5+c)+"s"}),e.jsx("input",{type:"search",className:"push",placeholder:"Filter calls",onChange:r=>s(r.target.value)})]}),e.jsx("div",{className:"strip",children:e.jsxs("div",{className:"timeline",children:[e.jsx(_,{style:{justifyContent:"space-between",padding:"10px 0"},children:["0s","15s","30s","45s","1m","1m 15s"].map(r=>e.jsx("small",{children:r},r))}),l.map((r,a)=>{const y=[0,1,20,46,31,67,3,20,48,74,80,87,91][a],m=[100,18,25,54,13,32,12,10,16,24,16,12,6][a],w=n[a===8?2:a%5];return r.toLowerCase().includes(i.toLowerCase())?e.jsx("div",{className:"span",style:{position:"absolute",left:y+"%",width:m+"%",top:40+[0,1,1,1,2,2,2,2,2,3,4,5,6][a]*28},children:e.jsx("div",{style:{position:"relative",flex:1},children:e.jsxs("button",{title:r,onClick:()=>g(a),style:{marginLeft:0,width:"100%",height:23,padding:2,fontSize:11,overflow:"visible",whiteSpace:"nowrap",background:w+(c===a?"88":"25"),borderBottom:"2px solid "+w},children:[r," ",x===2?"$"+(m*.01).toFixed(2):x?m+"k":m+"s"]})})},r):null})]})}),c>=0&&e.jsxs(fe,{children:[l[c]," · ",p[c%6]," · ",c===8?"Failed":"Complete"]})]})]})}u("d",Object.freeze(Object.defineProperty({__proto__:null,default:he},Symbol.toStringTag,{value:"Module"})));function re({children:t,...n}){return e.jsx("div",{className:"r",...n,children:t})}function me({children:t,color:n="#64baff"}){return e.jsx("span",{style:{fontSize:"0.86em",borderRadius:5,padding:"3px 6px",background:n+"20",color:n},children:t})}function ue({onAction:t}){const n=["#519bff","#9765ef","#ed5095","#ed9b32","#18c6b0","#929195"],[c,f]=h.useState(-1),g=d=>{f(d===c?-1:d),t?.(d)},x=["Launch lead","Support lead","Release manager","Market analyst"];return e.jsxs("div",{className:"ex-agent-fleet",style:{width:"100%",maxWidth:680},children:[e.jsx("style",{children:`.ex-agent-fleet{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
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
.ex-agent-fleet .line{display:flex;align-items:center;text-align:left;justify-content:start;gap:8px;width:100%;border:none;padding:10px;background:transparent}.ex-agent-fleet .line+.line{border-top:1px solid var(--line)}.ex-agent-fleet button.line:is(:hover,[aria-pressed=true]){background:#8882}.ex-agent-fleet .strip{overflow:auto}.ex-agent-fleet .dot{width:7px;height:7px;border-radius:2px;flex:none}.ex-agent-fleet .fleet{display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:14px}@container(max-width:535px){.ex-agent-fleet .fleet{display:block}}`}),e.jsxs("div",{className:"box",children:[e.jsxs(re,{children:[e.jsx(z,{size:14,color:"#389bf8"}),e.jsx("b",{children:"Fleet"}),e.jsx("span",{className:"push"}),e.jsx("small",{children:"4 agents / 14 sub-agents · 7 running"}),e.jsx("b",{children:"$4.86"})]}),e.jsx("hr",{}),e.jsxs("div",{className:"fleet",children:[e.jsx("div",{children:x.map((d,i)=>e.jsx("button",{className:"line","aria-pressed":c===i,onClick:()=>g(i),children:e.jsxs("div",{style:{flex:1},children:[e.jsxs(re,{children:[e.jsx(N,{color:n[i],size:15}),d,e.jsx("span",{className:"push"}),e.jsx(me,{color:i===3?"#29ba79":n[0],children:i===3?"Done":"Running"})]}),e.jsx("p",{style:{margin:"8px 0"},children:["Launch the new pricing page by Friday","Answer 48 open tickets in the queue","Ship version 2.4 to the App Store","Write the weekly competitor report"][i]}),e.jsxs("small",{children:[["1 needs you","2/4 running","1 failed","All 3 done"][i]," ","· $",[2.16,1.21,.62,.87][i]]})]})},d))}),e.jsx("div",{children:c<0?e.jsx("small",{children:"─"}):e.jsxs("div",{className:"box",children:[e.jsx("b",{children:x[c]}),e.jsx("hr",{}),[["Design","Copy","QA"],["Triage","Billing","Product","Help"],["Build","Sign","Review","Deploy"],["Search","Compare","Write"]][c].map((d,i)=>e.jsxs("div",{className:"line",children:[e.jsx(G,{size:15}),d,e.jsx("small",{className:"push",children:c===3||i===0?"Complete":"In progress"})]},d))]})})]})]})]})}u("e",Object.freeze(Object.defineProperty({__proto__:null,default:ue},Symbol.toStringTag,{value:"Module"})));const b=[["You",34,12,I,"#eaeaf1","","Sent the release brief"],["Notion",60,12,V,"#eaeaf1","","Shared the project brief"],["Slack",10,32,B,"#4fccaf","","Posted the summary"],["Writer",34,32,S,"#f59163","Sonnet 5.5","Drafted the release notes"],["Researcher",66,32,S,"#f59163","Sonnet 5.5","Read six sources"],["Web search",90,32,Q,"#52a8f3","","Ran four queries"],["Orchestrator",50,48,S,"#f59163","Opus 5.5","Coordinating the release"],["Stripe",10,65,$,"#a993ff","","Retrieved the plan limits"],["Coder",34,65,E,"#e2e2e4","GPT-5","Updated checkout"],["Analyst",66,65,U,"#609dff","Gemini 3.8","Verifying revenue"],["HubSpot",90,65,X,"#f39062","","Failed to sync 42 contacts"],["GitHub",34,85,Y,"#e2e2e4","","Opened PR #482"],["Database",66,85,J,"#46cbbc","","Read 234 rows"]],P=[[0,6,0,"M34 12H47Q49 12 49 15V48"],[1,4,1,"M60 12H64Q66 12 66 15V32"],[2,3,0],[3,6,1,"M34 32H40Q42 32 42 35V45Q42 48 44 48H50"],[4,6,1,"M66 32H60Q58 32 58 35V45Q58 48 56 48H50"],[4,5,0],[7,8,2],[8,11,0],[6,8,0,"M50 48H44Q42 48 42 51V62Q42 65 40 65H34"],[6,9,0,"M50 48H56Q58 48 58 51V62Q58 65 60 65H66"],[9,10,3],[9,12,1]],se=[["Call","#68aaff"],["Answer","#66ca9a"],["Needs you","#f4bc63"],["Failed","#fd797b"]];function be(){const[t,n]=h.useState(-1),[c,f]=h.useState(-1);function g([x,d,i]){return(c<0||i===c)&&(t<0||x===t||d===t)}return e.jsxs("div",{className:"diagram-graph",children:[e.jsx("style",{children:je}),e.jsxs("div",{className:"board",children:[e.jsxs("div",{className:"title",children:[e.jsx(D,{size:15,color:"#62b6fc"}),e.jsx("b",{children:"Agent graph"}),e.jsx("small",{className:"push",children:"5 agents"}),e.jsx("small",{children:"7 tools"}),e.jsx("small",{children:"36 calls/min"}),e.jsx("b",{children:"$0.32"})]}),e.jsxs("div",{className:"scene",children:[e.jsx("svg",{className:"wires",viewBox:"0 0 100 100",preserveAspectRatio:"none","aria-hidden":"true",children:P.map(([x,d,i,s],l)=>e.jsx("path",{d:s||"M"+b[x][1]+" "+b[x][2]+" L"+b[d][1]+" "+b[d][2],vectorEffect:"non-scaling-stroke",fill:"none",stroke:se[i][1],strokeWidth:t<0&&c<0?1:1.7,opacity:g(P[l])?t<0&&c<0?.55:1:.12},l))}),b.map(([x,d,i,s,l,p],r)=>e.jsxs("button",{type:"button",className:"vertex "+(r===6?"hub":p?"agent":""),style:{left:d+"%",top:i+"%",opacity:P.some(a=>g(a)&&a.slice(0,2).includes(r))?1:.42},"aria-pressed":t===r,onClick:()=>{n(r===t?-1:r),f(-1)},children:[e.jsx(s,{color:l,size:r===6?"2.35em":p?"2em":"1.45em"}),p&&r!==6&&e.jsx(k,{size:"1.15em",strokeWidth:3,className:"complete"}),e.jsxs("span",{className:r<2?"above":"below",children:[x,p&&e.jsx("small",{children:p})]})]},x))]}),e.jsx("div",{className:"legend",children:se.map(([x,d],i)=>e.jsxs("button",{type:"button",onClick:()=>{f(c===i?-1:i),n(-1)},"aria-pressed":c===i,children:[e.jsx("i",{style:{background:d}}),x]},x))}),t>=0&&e.jsxs("div",{className:"summary",children:[e.jsx("b",{children:b[t][0]}),b[t][6],e.jsx("button",{type:"button","aria-label":"Close details",onClick:()=>n(-1),children:e.jsx(R,{size:15})})]})]})]})}const je=`.diagram-graph {
  width: 100%;
  max-width: 730px;
  margin: auto;
  container-type: inline-size;
  --bg: #1d1d20;
  --dim: #a2a2aa;
  --fg: #f0f0f3;
  --line: #37373e;
  --blue: #65baff;
  color: var(--fg);
  font:
    500 12px/1.4 "Inter Variable",
    Inter,
    system-ui,
    sans-serif;
  letter-spacing: -0.02em;
  text-align: left;
  * {
    box-sizing: border-box;
  }
  .board {
    background: var(--bg);
    border: 1px solid #29292d;
    padding: 1.45em;
    border-radius: 14px;
  }
  .title {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.65em;
    margin-bottom: 1em;
  }
  .push {
    margin-left: auto;
  }
  b {
    font-weight: 620;
  }
  small {
    font-size: 0.92em;
    color: var(--dim);
  }
  button {
    font: inherit;
    letter-spacing: inherit;
    color: inherit;
    background: none;
    border: 0;
    padding: 0;
    cursor: pointer;
    border-radius: 0.55em;
  }
  button:focus-visible {
    outline: 2px solid var(--blue);
    outline-offset: 2px;
  }
  .summary {
    display: flex;
    align-items: center;
    gap: 0.75em;
    padding-top: 0.8em;
    border-top: 1px solid var(--line);
    margin-top: 1em;
    color: #c6c6ce;
  }
  .summary button {
    margin-left: auto;
    display: flex;
  }
  .summary b {
    color: var(--fg);
  }
  .scene {
    position: relative;
  }
  .wires {
    position: absolute;
    inset: 0;
    height: 100%;
    width: 100%;
    pointer-events: none;
  }
  @media (prefers-reduced-motion: reduce) {
    * {
      animation: none !important;
      transition: none !important;
    }
  }
  @container (max-width:480px) {
    .board {
      padding: 1em;
      font-size: 11px;
    }
  }
  max-width: 635px;
  .scene {
    height: clamp(355px, 68cqw, 430px);
    font-size: clamp(10px, 2.12cqw, 12.5px);
    background: radial-gradient(ellipse at center, #28334355, transparent 50%);
  }
  .vertex {
    display: grid;
    place-items: center;
    position: absolute;
    transform: translate(-50%, -50%);
    width: 2.85em;
    height: 2.85em;
    background: #27272b;
    border: 1px solid #37373d;
    box-shadow: 0 3px 7px #0004;
    border-radius: 0.8em;
    transition: opacity 0.2s;
  }
  .vertex.agent {
    width: 3.48em;
    height: 3.48em;
    background: #2b2b2f;
  }
  .vertex.hub {
    width: 4em;
    height: 4em;
    background: #2a2c32;
    box-shadow:
      0 2px 12px #0005,
      0 0 35px #499ffa22;
  }
  .vertex:hover,
  .vertex[aria-pressed="true"] {
    border-color: var(--blue);
    background: #263342;
    opacity: 1 !important;
    z-index: 1;
  }
  .vertex span {
    position: absolute;
    white-space: nowrap;
    line-height: 1.24;
    text-shadow:
      0 1px 2px #1d1d20,
      0 0 4px #1d1d20;
  }
  .vertex small {
    display: block;
    font-weight: 450;
  }
  .below {
    top: calc(100% + 0.5em);
  }
  .above {
    bottom: calc(100% + 0.5em);
  }
  .complete {
    position: absolute;
    top: -0.35em;
    right: -0.35em;
    background: #214336;
    border-radius: 50%;
    color: #74d7a1;
    padding: 0.15em;
  }
  .legend {
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: 0.35em;
    margin-top: 1em;
  }
  .legend button {
    display: flex;
    align-items: center;
    gap: 0.45em;
    color: var(--dim);
    padding: 0.5em;
  }
  .legend button[aria-pressed="true"],
  .legend button:hover {
    color: var(--fg);
    background: #ffffff0c;
  }
  .legend i {
    width: 1.2em;
    height: 2px;
  }
  @container (max-width:430px) {
    .legend button {
      padding: 0.25em;
    }
    .vertex.agent {
      width: 3.1em;
      height: 3.1em;
    }
    .title {
      gap: 0.5em;
    }
    .vertex span {
      letter-spacing: -0.04em;
    }
    .vertex:nth-of-type(6) span {
      right: -1.2em;
    }
  }
}
`;u("f",Object.freeze(Object.defineProperty({__proto__:null,default:be},Symbol.toStringTag,{value:"Module"})));const j=["#44adff","#b282ff","#f451a5","#ffad4f","#3bcbba","#65d593","#f77961","#8e97ff"];function ve({children:t,color:n="#b5b5bb"}){return e.jsx("span",{className:"chip",style:{color:n,background:n+"1a"},children:t})}function ye({i:t=0}){return e.jsx("span",{className:"mark",style:{color:j[t%j.length]}})}function we({children:t,close:n}){return e.jsxs("div",{className:"foot line",role:"status",children:[e.jsx("span",{className:"fill",children:t}),e.jsx("button",{type:"button","aria-label":"Close details",onClick:n,children:e.jsx(R,{size:"1.2em"})})]})}const v=[{name:"Researcher",model:"Opus 5.5 · $1.33",description:"Find the sources, pull the facts and decide the angle.",status:"",x:16,y:19,width:32,info:"12 sources and 4 references"},{name:"Writer",model:"GPT-5 · $0.62",description:"Turn the brief into a first draft in the team’s voice.",status:"",x:50,y:19,width:32,info:"Drafted 1,092 words"},{name:"Reviewer",model:"Gemini Pro",description:"Checks every claim against its source before it ships.",status:"Working",x:84,y:19,width:32,info:"Checking claims against 12 sources"},{name:"Researcher → Writer",model:"4 handoffs",description:`Reply to churned team
High priority · 12 sources
Support macro for refunds
50 examples · refund policy`,status:"",x:33,y:72,width:31,info:"Sources attached to each brief"},{name:"Writer → Reviewer",model:"4 handoffs",description:`Reply to churned team
Draft v1 · 1,092 words
Support macro for refunds
Macro draft · warm tone`,status:"",x:67,y:72,width:31,info:"Reviewer received the first draft"}],ke=[[0,3],[1,3],[1,4],[2,4]];function ze(){const[t,n]=h.useState(-1),[c,f]=h.useState(!1);return e.jsxs("div",{className:"local-agent-handoff",children:[e.jsx("style",{children:Ne}),e.jsxs("div",{className:"surface",children:[e.jsxs("div",{className:"diagram",children:[e.jsx("svg",{"aria-hidden":"true",className:"edges",width:"100%",height:"100%",viewBox:"0 0 100 100",preserveAspectRatio:"none",children:ke.map(([g,x,d=0],i)=>{const s=v[g],l=v[x],p=(s.y+l.y)/2,r=(s.x+l.x)/2,a=Math.abs(s.y-l.y)>20?"M"+s.x+" "+s.y+" V"+p+" H"+l.x+" V"+l.y:"M"+s.x+" "+s.y+" H"+r+" V"+l.y+" H"+l.x;return e.jsx("path",{d:a,fill:"none",stroke:t===g||t===x?j[d%8]:t<0?j[d%8]+"77":"#343438",vectorEffect:"non-scaling-stroke",strokeWidth:t===g||t===x?1.5:.8,strokeLinejoin:"round"},i)})}),v.map(({name:g,model:x,description:d,status:i,x:s,y:l,width:p},r)=>e.jsxs("button",{type:"button",className:"node",style:{left:s+"%",top:l+"%",width:p+"%"},onClick:()=>{n(t===r?-1:r)},"aria-pressed":t===r,children:[e.jsxs("div",{className:"line",children:[e.jsx(ye,{i:r}),e.jsxs("div",{className:"fill",children:[e.jsx("b",{children:g}),x&&e.jsx("small",{children:x})]}),i&&e.jsx(ve,{color:/Working|Running|Calling|Sorting|Active/.test(i)?j[0]:/Done|Pass/.test(i)?j[5]:/Needs|Review|Blocking|Waiting/.test(i)?j[3]:"#acacb2",children:i})]}),d&&e.jsx("div",{className:"desc",children:d})]},r))]}),t>=0&&e.jsxs(we,{close:()=>n(-1),children:[e.jsx("b",{children:v[t].name})," ·"," ",v[t].info||v[t].description||v[t].model," ",t===3&&e.jsx("button",{type:"button",className:"chip",onClick:()=>f(!0),children:c?"Sent":"Pass to reviewer"})]})]})]})}const Ne=`.local-agent-handoff {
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
  @container (max-width: 500px) {
    .surface { font-size: 11.5px; }
    .head { flex-wrap:wrap; }
    .diagram { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:.75em; height:auto; }
    .diagram .edges { display:none; }
    .diagram .node { position:static; transform:none; width:100% !important; font-size:inherit; padding:.8em; border-top:2px solid #344a64; }
    .diagram .node .line { flex-wrap:wrap; }
    .diagram .node .line .fill { flex-basis:60%; }
    .diagram .node .desc { height:auto; }
    .diagram .node .chip { font-size:.91em; }

  }
}
`;u("g",Object.freeze(Object.defineProperty({__proto__:null,default:ze},Symbol.toStringTag,{value:"Module"})));const Se=[{id:1,title:"Migrate users table",text:"Split accounts and profiles. Staging checks passed.",model:"Opus 5.5",time:"6m 14s",messages:9,tools:14,status:"waiting",steps:["Mapped schema and relations","Prepared migration","Dry run passed on staging","Confirm production change"]},{id:2,title:"Clean up CRM contacts",text:"Review possible duplicates before merging records.",model:"Sonnet 4.6",time:"2m",messages:2,tools:6,status:"failed",steps:["Imported contacts","Merge requires confirmation"]},{id:3,title:"Review PR #482",text:"Checking billing webhooks and running the test suite.",model:"Opus 5.5",time:"3m 42s",messages:12,tools:21,status:"running",steps:["Fetched pull request","Running unit tests"]},{id:4,title:"Release notes v2.4",text:"Grouping merged changes by feature and owner.",model:"Sonnet 4.6",time:"1m 8s",messages:4,tools:5,status:"running",steps:["Loaded release history","Grouping changes"]},{id:5,title:"Weekly metrics digest",text:"Combined metrics from three dashboards into one summary.",model:"Haiku 4.5",time:"18s",messages:1,tools:8,status:"done",steps:["Read dashboards","Generated summary"]}],Ce=["Needs you","Running","Done"],Re=t=>["waiting","failed"].includes(t)?0:t==="running"?1:2,Ae={waiting:A,failed:A,running:N,done:k,rejected:Z},Me={waiting:"#f1b353",failed:"#e06452",running:"#60afff",done:"#55bf8d",rejected:"#aaa"};function _e({initialTasks:t=Se,onAction:n}){const[c,f]=h.useState(t),[g,x]=h.useState(!0),[d,i]=h.useState(c[0]?.id);function s(l,p){f(r=>r.map(a=>a.id===l.id?{...a,status:p}:a)),i(null),n?.(l.id,p)}return e.jsxs("div",{className:"inbox-example",children:[e.jsx("style",{children:`
 .inbox-example{color:light-dark(#17171b,#edecef);width:100%;font:500 12px/1.4 'Inter Variable',sans-serif;container-type:inline-size;--quiet:light-dark(#636366,#98989d);--base:light-dark(#eeeef1,#19191b);--surface:light-dark(white,#202022)}
 .inbox-example *{box-sizing:border-box}
 .inbox-example :is(header,footer){padding:0;height:auto}
 .inbox-example .ix-row,.inbox-example button{display:flex;align-items:center;gap:6px}
 .inbox-example button{border:none;background:none;color:inherit;font:inherit;cursor:pointer;padding:5px 8px;border-radius:6px}
 .inbox-example button:hover{filter:brightness(1.2);text-decoration:underline}
 .inbox-example .ix-toggle{padding:3px;background:var(--base);border-radius:9px;gap:0;color:var(--quiet)}
 .inbox-example button[aria-pressed=true]{background:var(--surface);color:light-dark(#17171b,#eee)}
 .inbox-example .ix-cols{display:grid;gap:8px;align-items:start}
 .inbox-example .ix-board{grid-template-columns:repeat(3,minmax(0,1fr))}
 .inbox-example .ix-lane{padding:5px;border-radius:11px;background:var(--base);min-width:0}
 .inbox-example .ix-label{padding:6px 8px;letter-spacing:1px;font-size:10px;text-transform:uppercase;color:var(--quiet)}
 .inbox-example .ix-count{background:#8882;padding:0 5px;border-radius:5px;margin-left:auto}
 .inbox-example .ix-item{background:var(--surface);border-radius:9px;box-shadow:0 1px 3px #0002;overflow-wrap:anywhere}
 .inbox-example .ix-item+.ix-item{margin-top:5px}
 .inbox-example button.ix-summary{padding:11px;display:block;width:100%;text-align:left}
 .inbox-example .ix-desc{margin:6px 0;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;color:var(--quiet);font-weight:430}
 .inbox-example .ix-meta{color:var(--quiet);font-size:11px;gap:4px}
 .inbox-example .ix-history{padding:10px 12px;border-top:1px solid #8882;color:var(--quiet)}
 .inbox-example ol{padding-left:17px;line-height:1.5}
 .inbox-example li{color:inherit;line-height:1.5}
 .inbox-example .ix-primary{background:light-dark(#222,#eee);color:light-dark(white,#181818)}
 @container(max-width:545px){.inbox-example .ix-board{grid-template-columns:1fr}.inbox-example .ix-crumb{display:none}}
 `}),e.jsxs("div",{className:"ix-row",style:{justifyContent:"space-between",marginBottom:16},children:[e.jsxs("div",{children:[e.jsx("span",{className:"ix-crumb",style:{color:"var(--quiet)"},children:"Agents　/"}),"Agent Inbox"]}),e.jsxs("div",{className:"ix-row ix-toggle",children:[e.jsxs("button",{"aria-pressed":g,onClick:()=>x(!0),children:[e.jsx(K,{size:13}),"Board"]}),e.jsxs("button",{"aria-pressed":!g,onClick:()=>x(!1),children:[e.jsx(C,{size:13}),"List"]})]})]}),e.jsx("div",{className:"ix-cols "+(g?"ix-board":""),children:Ce.map((l,p)=>{const r=c.filter(a=>Re(a.status)===p);return e.jsxs("div",{className:"ix-lane",children:[e.jsxs("div",{className:"ix-row ix-label",children:[e.jsx(N,{size:11,fill:"#4ea5d7",color:"#4ea5d7"}),l,e.jsx("span",{className:"ix-count",children:r.length})]}),r.map(a=>{const y=Ae[a.status];return e.jsxs("div",{className:"ix-item",children:[e.jsxs("button",{type:"button",className:"ix-summary","aria-expanded":d===a.id,onClick:()=>i(d===a.id?null:a.id),children:[e.jsxs("span",{className:"ix-row",children:[e.jsx(ee,{size:15,color:"#bc90f7"}),a.title]}),e.jsx("span",{className:"ix-desc",children:a.text}),e.jsxs("span",{className:"ix-row ix-meta",children:[e.jsx(y,{size:12,color:Me[a.status]}),a.status==="running"?a.time:a.status,e.jsx("span",{style:{flex:1}}),e.jsx(te,{size:12}),a.messages,e.jsx(ne,{size:12}),a.tools]})]}),d===a.id&&e.jsxs("div",{className:"ix-history",children:[a.model,e.jsx("ol",{children:a.steps.map(m=>e.jsx("li",{children:m},m))}),e.jsxs("div",{className:"ix-row",style:{justifyContent:"flex-end"},children:[a.status==="waiting"&&e.jsxs(e.Fragment,{children:[e.jsx("button",{onClick:()=>s(a,"rejected"),children:"Reject"}),e.jsx("button",{className:"ix-primary",onClick:()=>s(a,"running"),children:"Approve"})]}),a.status==="failed"&&e.jsxs("button",{className:"ix-primary",onClick:()=>s(a,"running"),children:[e.jsx(ie,{size:12}),"Retry"]}),a.status==="running"&&e.jsx("button",{onClick:()=>s(a,"done"),children:"Mark done"})]})]})]},a.id)})]},l)})})]})}u("h",Object.freeze(Object.defineProperty({__proto__:null,default:_e},Symbol.toStringTag,{value:"Module"})))})}}));
