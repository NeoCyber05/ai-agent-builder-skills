System.register(["./runtime.js"],(function(k,Z){"use strict";var d,e,z,q,S,C,y,N,R;return{setters:[w=>{d=w.r,e=w.j,z=w.l,q=w._,S=w.K,C=w.$,y=w.s,N=w.p,R=w.R}],execute:(function(){function w({children:r,...t}){return e.jsx("div",{className:"r",...t,children:r})}function _({onAction:r}){const[t,l]=d.useState(!1),[p,a]=d.useState("");return e.jsxs("div",{className:"ex-agent-mode",style:{width:"100%",maxWidth:630},children:[e.jsx("style",{children:`.ex-agent-mode{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-agent-mode *{box-sizing:border-box;min-width:0}
.ex-agent-mode :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-agent-mode :is(button,select,summary){cursor:pointer}
.ex-agent-mode button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-agent-mode button:hover,.ex-agent-mode button[aria-pressed=true]{background:#8883}
.ex-agent-mode button:disabled{opacity:.4;cursor:default}
.ex-agent-mode .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-agent-mode .primary:hover{opacity:.84}
.ex-agent-mode .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-agent-mode .r+.r{margin-top:9px}
.ex-agent-mode .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-agent-mode .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-agent-mode .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-agent-mode .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-agent-mode .tabs button[aria-pressed=true],.ex-agent-mode .tabs button:hover{color:inherit;background:#8883}
.ex-agent-mode small,.ex-agent-mode .quiet{color:var(--dim);font-weight:430}
.ex-agent-mode small{font-size:11.5px}
.ex-agent-mode .push{margin-left:auto}
.ex-agent-mode .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-agent-mode hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-agent-mode progress{accent-color:var(--blue)}
.ex-agent-mode :is(h2,h3,p){margin:0}
.ex-agent-mode button svg{flex:none}
.ex-agent-mode option{background:var(--plate)}
@container(max-width:620px){.ex-agent-mode .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-agent-mode .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-agent-mode *{animation:none!important;transition:none!important}}
.ex-agent-mode .art{position:relative;width:100%;aspect-ratio:1.6;display:grid;place-items:center;overflow:hidden;isolation:isolate;border-radius:15px;font-size:clamp(10px,2.2cqw,17px)}.ex-agent-mode .glass{background:light-dark(#ffffffca,#121215dc);border:1px solid #8883;box-shadow:0 12px 28px #0002;backdrop-filter:blur(8px);border-radius:2.2cqw;padding:2.5cqw}.ex-agent-mode .art button{font-size:inherit}.ex-agent-mode .art small{font-size:.85em}.ex-agent-mode .art{background:radial-gradient(at 0 60%,#405eae,transparent),linear-gradient(#10111b,#384383)}.ex-agent-mode .glass{position:absolute;left:7%;width:86%;padding:4cqw;border-radius:5cqw;font-size:3cqw}.ex-agent-mode input{display:block;background:none;border:0;width:100%;font-size:4cqw;margin-bottom:5cqw;padding:0}.ex-agent-mode .pointer{position:absolute;left:49%;top:79%;animation:agent-mode-move 4s infinite ease-in-out;pointer-events:none}.ex-agent-mode button[aria-pressed=true]{background:#416cbe;color:white}@keyframes agent-mode-move{45%,58%{transform:translate(-14cqw,-14cqw) scale(.82)}}`}),e.jsxs("div",{className:"art",children:[e.jsxs("div",{className:"glass",children:[e.jsx("input",{placeholder:"Ask anything",value:p,onChange:u=>a(u.target.value)}),e.jsxs(w,{children:[e.jsx(z,{size:17}),e.jsx(q,{size:17}),e.jsxs("button",{"aria-pressed":t,onClick:()=>{l(!t),r?.(!t)},children:[e.jsx(S,{size:19})," Agent ",t?"on":""]}),e.jsx(C,{size:17,style:{marginLeft:"auto"}})]})]}),e.jsx("span",{className:"pointer",children:e.jsx(y,{size:36,fill:"#38384e",color:"#fff"})})]})]})}k("a",Object.freeze(Object.defineProperty({__proto__:null,default:_},Symbol.toStringTag,{value:"Module"})));function T({onAction:r}){const[t,l]=d.useState(!1);return e.jsxs("div",{className:"ex-glass-folder",style:{width:"100%",maxWidth:630},children:[e.jsx("style",{children:`.ex-glass-folder{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-glass-folder *{box-sizing:border-box;min-width:0}
.ex-glass-folder :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-glass-folder :is(button,select,summary){cursor:pointer}
.ex-glass-folder button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-glass-folder button:hover,.ex-glass-folder button[aria-pressed=true]{background:#8883}
.ex-glass-folder button:disabled{opacity:.4;cursor:default}
.ex-glass-folder .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-glass-folder .primary:hover{opacity:.84}
.ex-glass-folder .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-glass-folder .r+.r{margin-top:9px}
.ex-glass-folder .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-glass-folder .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-glass-folder .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-glass-folder .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-glass-folder .tabs button[aria-pressed=true],.ex-glass-folder .tabs button:hover{color:inherit;background:#8883}
.ex-glass-folder small,.ex-glass-folder .quiet{color:var(--dim);font-weight:430}
.ex-glass-folder small{font-size:11.5px}
.ex-glass-folder .push{margin-left:auto}
.ex-glass-folder .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-glass-folder hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-glass-folder progress{accent-color:var(--blue)}
.ex-glass-folder :is(h2,h3,p){margin:0}
.ex-glass-folder button svg{flex:none}
.ex-glass-folder option{background:var(--plate)}
@container(max-width:620px){.ex-glass-folder .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-glass-folder .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-glass-folder *{animation:none!important;transition:none!important}}
.ex-glass-folder .art{position:relative;width:100%;aspect-ratio:1.6;display:grid;place-items:center;overflow:hidden;isolation:isolate;border-radius:15px;font-size:clamp(10px,2.2cqw,17px)}.ex-glass-folder .glass{background:light-dark(#ffffffca,#121215dc);border:1px solid #8883;box-shadow:0 12px 28px #0002;backdrop-filter:blur(8px);border-radius:2.2cqw;padding:2.5cqw}.ex-glass-folder .art button{font-size:inherit}.ex-glass-folder .art small{font-size:.85em}.ex-glass-folder .art{perspective:700px}.ex-glass-folder button.folder{position:relative;width:38%;height:47%;background:linear-gradient(160deg,#51a5df,#0c466d);border-radius:2.5cqw;box-shadow:0 3cqw 5cqw #0006;transform-style:preserve-3d}
.ex-glass-folder .folder:before{content:'';position:absolute;left:0;top:-2cqw;width:36%;height:4cqw;background:#51a5df;border-radius:2cqw 3cqw 0 0}
.ex-glass-folder .sheet,.ex-glass-folder .cover{position:absolute;bottom:0;border-radius:2cqw;transition:transform .55s cubic-bezier(.2,.7,.3,1)}
.ex-glass-folder .sheet{width:80%;height:89%;background:#263643;transform:rotate(5deg);color:#8196a8;padding:1cqw}
.ex-glass-folder .sheet:nth-child(2){background:#334658;transform:rotate(-5deg)}
.ex-glass-folder .cover{inset:13% 0 0;background:linear-gradient(#71ceff55,#0970ad88);backdrop-filter:blur(2cqw);box-shadow:inset 0 0 2cqw #8bd4ff99;transform-origin:bottom}
.ex-glass-folder .folder:is(:hover,[aria-pressed=true]) .cover{transform:rotateX(-40deg)}
.ex-glass-folder .folder:is(:hover,[aria-pressed=true]) .sheet:first-child{transform:translate(4cqw,-9cqw) rotate(16deg)}
.ex-glass-folder .folder:is(:hover,[aria-pressed=true]) .sheet:nth-child(2){transform:translate(-5cqw,-6cqw) rotate(-15deg)}`}),e.jsx("div",{className:"art",children:e.jsxs("button",{"aria-label":"Open folder","aria-pressed":t,className:"folder",onClick:()=>l(!t),children:[e.jsx("span",{className:"sheet",children:"Brief"}),e.jsx("span",{className:"sheet",children:"Design"}),e.jsx("span",{className:"cover"})]})})]})}k("g",Object.freeze(Object.defineProperty({__proto__:null,default:T},Symbol.toStringTag,{value:"Module"})));function W({children:r,...t}){return e.jsx("div",{className:"r",...t,children:r})}function O({onAction:r}){const t="CREATE A WEEKLY SUMMARY",[l,p]=d.useState(1),[a,u]=d.useState(null);d.useEffect(()=>{if(a!==null||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;const s=setInterval(()=>p(i=>(i+1)%(t.length+9)),165);return()=>clearInterval(s)},[a]);const h=a??t.slice(0,l);return e.jsxs("div",{className:"ex-glow-keyboard",style:{width:"100%",maxWidth:630},children:[e.jsx("style",{children:`.ex-glow-keyboard{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-glow-keyboard *{box-sizing:border-box;min-width:0}
.ex-glow-keyboard :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-glow-keyboard :is(button,select,summary){cursor:pointer}
.ex-glow-keyboard button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-glow-keyboard button:hover,.ex-glow-keyboard button[aria-pressed=true]{background:#8883}
.ex-glow-keyboard button:disabled{opacity:.4;cursor:default}
.ex-glow-keyboard .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-glow-keyboard .primary:hover{opacity:.84}
.ex-glow-keyboard .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-glow-keyboard .r+.r{margin-top:9px}
.ex-glow-keyboard .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-glow-keyboard .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-glow-keyboard .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-glow-keyboard .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-glow-keyboard .tabs button[aria-pressed=true],.ex-glow-keyboard .tabs button:hover{color:inherit;background:#8883}
.ex-glow-keyboard small,.ex-glow-keyboard .quiet{color:var(--dim);font-weight:430}
.ex-glow-keyboard small{font-size:11.5px}
.ex-glow-keyboard .push{margin-left:auto}
.ex-glow-keyboard .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-glow-keyboard hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-glow-keyboard progress{accent-color:var(--blue)}
.ex-glow-keyboard :is(h2,h3,p){margin:0}
.ex-glow-keyboard button svg{flex:none}
.ex-glow-keyboard option{background:var(--plate)}
@container(max-width:620px){.ex-glow-keyboard .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-glow-keyboard .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-glow-keyboard *{animation:none!important;transition:none!important}}
.ex-glow-keyboard .art{position:relative;width:100%;aspect-ratio:1.6;display:grid;place-items:center;overflow:hidden;isolation:isolate;border-radius:15px;font-size:clamp(10px,2.2cqw,17px)}.ex-glow-keyboard .glass{background:light-dark(#ffffffca,#121215dc);border:1px solid #8883;box-shadow:0 12px 28px #0002;backdrop-filter:blur(8px);border-radius:2.2cqw;padding:2.5cqw}.ex-glow-keyboard .art button{font-size:inherit}.ex-glow-keyboard .art small{font-size:.85em}.ex-glow-keyboard .art{background:#111113;color:white}.ex-glow-keyboard .art:before{content:'';position:absolute;inset:32% -15% -25%;z-index:-1;background:radial-gradient(ellipse at 48% 72%,#ffd2ee 0%,#fb68aa 10%,#fa653986 25%,transparent 42%),linear-gradient(transparent 40%,#aa346788 56%,#5a8ffe 76%,white 85%);filter:blur(4cqw);animation:glow-keyboard-glow 7s infinite alternate ease-in-out}@keyframes glow-keyboard-glow{to{transform:translateX(9%) scale(1.27,.89)}}.ex-glow-keyboard .glass{margin-bottom:3cqw}.ex-glow-keyboard center button{width:7.4cqw;height:7cqw;margin:.4cqw;border-radius:1.35cqw;padding:0;background:#ffffff16;box-shadow:inset 0 1px #ffffff50;backdrop-filter:blur(6px)}.ex-glow-keyboard center button[aria-pressed=true]{background:#ffffff88;box-shadow:0 0 5cqw #acd9ff}`}),e.jsx("div",{className:"art",children:e.jsxs("div",{style:{width:"85%"},children:[e.jsx("div",{className:"glass",children:e.jsxs(W,{children:[e.jsx(N,{size:18}),h.toLowerCase()||"Ask anything…",e.jsx("button",{className:"push",title:"Replay",onClick:()=>{p(0),u(null)},children:"↻"})]})}),["QWERTYUIOP","ASDFGHJKL","ZXCVBNM"].map(s=>e.jsx("center",{children:[...s].map(i=>e.jsx("button",{onClick:()=>u((a??"").slice(-23)+i),"aria-pressed":h.endsWith(i),children:i},i))},s))]})})]})}k("b",Object.freeze(Object.defineProperty({__proto__:null,default:O},Symbol.toStringTag,{value:"Module"})));function P({onAction:r}){const[t,l]=d.useState(1);return e.jsxs("div",{className:"ex-inspect-agent-card",style:{width:"100%",maxWidth:630},children:[e.jsx("style",{children:`.ex-inspect-agent-card{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-inspect-agent-card *{box-sizing:border-box;min-width:0}
.ex-inspect-agent-card :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-inspect-agent-card :is(button,select,summary){cursor:pointer}
.ex-inspect-agent-card button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-inspect-agent-card button:hover,.ex-inspect-agent-card button[aria-pressed=true]{background:#8883}
.ex-inspect-agent-card button:disabled{opacity:.4;cursor:default}
.ex-inspect-agent-card .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-inspect-agent-card .primary:hover{opacity:.84}
.ex-inspect-agent-card .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-inspect-agent-card .r+.r{margin-top:9px}
.ex-inspect-agent-card .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-inspect-agent-card .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-inspect-agent-card .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-inspect-agent-card .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-inspect-agent-card .tabs button[aria-pressed=true],.ex-inspect-agent-card .tabs button:hover{color:inherit;background:#8883}
.ex-inspect-agent-card small,.ex-inspect-agent-card .quiet{color:var(--dim);font-weight:430}
.ex-inspect-agent-card small{font-size:11.5px}
.ex-inspect-agent-card .push{margin-left:auto}
.ex-inspect-agent-card .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-inspect-agent-card hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-inspect-agent-card progress{accent-color:var(--blue)}
.ex-inspect-agent-card :is(h2,h3,p){margin:0}
.ex-inspect-agent-card button svg{flex:none}
.ex-inspect-agent-card option{background:var(--plate)}
@container(max-width:620px){.ex-inspect-agent-card .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-inspect-agent-card .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-inspect-agent-card *{animation:none!important;transition:none!important}}
.ex-inspect-agent-card .art{position:relative;width:100%;aspect-ratio:1.6;display:grid;place-items:center;overflow:hidden;isolation:isolate;border-radius:15px;font-size:clamp(10px,2.2cqw,17px)}.ex-inspect-agent-card .glass{background:light-dark(#ffffffca,#121215dc);border:1px solid #8883;box-shadow:0 12px 28px #0002;backdrop-filter:blur(8px);border-radius:2.2cqw;padding:2.5cqw}.ex-inspect-agent-card .art button{font-size:inherit}.ex-inspect-agent-card .art small{font-size:.85em}.ex-inspect-agent-card .inspect{width:66%;transform:perspective(500px) rotateX(21deg) rotateZ(4deg);border:1px dashed #ea546777;border-radius:3cqw;padding:2cqw;background:#1112;box-shadow:0 4cqw 9cqw #0003}
.ex-inspect-agent-card .inspect button{width:100%;height:11cqw;margin:1cqw 0;border:1px dashed transparent;justify-content:start;opacity:.32;position:relative;background:#8882}
.ex-inspect-agent-card .inspect button[aria-pressed=true]{border-color:#499bff;background:linear-gradient(#398cff30 10%,transparent 10%,transparent 90%,#398cff30 90%);opacity:1}
.ex-inspect-agent-card .inspect small,.ex-inspect-agent-card .inspect span{position:absolute;background:#408aff;color:white;top:-2.5cqw;padding:1px 5px;font-size:1.8cqw;border-radius:3px}.ex-inspect-agent-card .inspect span{right:0;top:90%}`}),e.jsxs("div",{className:"art",children:[e.jsx("div",{className:"inspect",children:["Researcher　 ·　 Compare five plans","⌘　 Coder　　　　● Running","Build and wire up checkout"].map((p,a)=>e.jsxs("button",{"aria-pressed":a===t,onPointerEnter:()=>l(a),onClick:()=>l(a),children:[p,a===t&&e.jsxs(e.Fragment,{children:[e.jsx("small",{children:["Frame","Header","Body"][a]}),e.jsxs("span",{children:["W Fill　",260-a*12,"px"]})]})]},a))}),e.jsx(y,{style:{position:"absolute",pointerEvents:"none",left:"62%",top:32+t*17+"%",transition:".3s"},fill:"#333",color:"#fff"})]})]})}k("i",Object.freeze(Object.defineProperty({__proto__:null,default:P},Symbol.toStringTag,{value:"Module"})));function D({onAction:r}){const[t,l]=d.useState(1);return e.jsxs("div",{className:"ex-inspect-composer",style:{width:"100%",maxWidth:630},children:[e.jsx("style",{children:`.ex-inspect-composer{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-inspect-composer *{box-sizing:border-box;min-width:0}
.ex-inspect-composer :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-inspect-composer :is(button,select,summary){cursor:pointer}
.ex-inspect-composer button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-inspect-composer button:hover,.ex-inspect-composer button[aria-pressed=true]{background:#8883}
.ex-inspect-composer button:disabled{opacity:.4;cursor:default}
.ex-inspect-composer .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-inspect-composer .primary:hover{opacity:.84}
.ex-inspect-composer .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-inspect-composer .r+.r{margin-top:9px}
.ex-inspect-composer .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-inspect-composer .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-inspect-composer .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-inspect-composer .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-inspect-composer .tabs button[aria-pressed=true],.ex-inspect-composer .tabs button:hover{color:inherit;background:#8883}
.ex-inspect-composer small,.ex-inspect-composer .quiet{color:var(--dim);font-weight:430}
.ex-inspect-composer small{font-size:11.5px}
.ex-inspect-composer .push{margin-left:auto}
.ex-inspect-composer .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-inspect-composer hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-inspect-composer progress{accent-color:var(--blue)}
.ex-inspect-composer :is(h2,h3,p){margin:0}
.ex-inspect-composer button svg{flex:none}
.ex-inspect-composer option{background:var(--plate)}
@container(max-width:620px){.ex-inspect-composer .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-inspect-composer .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-inspect-composer *{animation:none!important;transition:none!important}}
.ex-inspect-composer .art{position:relative;width:100%;aspect-ratio:1.6;display:grid;place-items:center;overflow:hidden;isolation:isolate;border-radius:15px;font-size:clamp(10px,2.2cqw,17px)}.ex-inspect-composer .glass{background:light-dark(#ffffffca,#121215dc);border:1px solid #8883;box-shadow:0 12px 28px #0002;backdrop-filter:blur(8px);border-radius:2.2cqw;padding:2.5cqw}.ex-inspect-composer .art button{font-size:inherit}.ex-inspect-composer .art small{font-size:.85em}.ex-inspect-composer .inspect{width:66%;transform:perspective(500px) rotateX(21deg) rotateZ(-3deg);border:1px dashed #ea546777;border-radius:3cqw;padding:2cqw;background:#1112;box-shadow:0 4cqw 9cqw #0003}
.ex-inspect-composer .inspect button{width:100%;height:11cqw;margin:1cqw 0;border:1px dashed transparent;justify-content:start;opacity:.32;position:relative;background:#8882}
.ex-inspect-composer .inspect button[aria-pressed=true]{border-color:#499bff;background:linear-gradient(#398cff30 10%,transparent 10%,transparent 90%,#398cff30 90%);opacity:1}
.ex-inspect-composer .inspect small,.ex-inspect-composer .inspect span{position:absolute;background:#408aff;color:white;top:-2.5cqw;padding:1px 5px;font-size:1.8cqw;border-radius:3px}.ex-inspect-composer .inspect span{right:0;top:90%}`}),e.jsxs("div",{className:"art",children:[e.jsx("div",{className:"inspect",children:["＋　 Auto　⌄　　　　　　　　↑","Ask the agents to ship the new pricing page","Work in a folder　　Connect apps"].map((p,a)=>e.jsxs("button",{"aria-pressed":a===t,onPointerEnter:()=>l(a),onClick:()=>l(a),children:[p,a===t&&e.jsxs(e.Fragment,{children:[e.jsx("small",{children:["Frame","Message","Body"][a]}),e.jsxs("span",{children:["W Fill　",260-a*12,"px"]})]})]},a))}),e.jsx(y,{style:{position:"absolute",pointerEvents:"none",left:"62%",top:32+t*17+"%",transition:".3s"},fill:"#333",color:"#fff"})]})]})}k("c",Object.freeze(Object.defineProperty({__proto__:null,default:D},Symbol.toStringTag,{value:"Module"})));function M({children:r,...t}){return e.jsx("div",{className:"r",...t,children:r})}function I({children:r,n:t=2}){return e.jsx("div",{className:"g",style:{"--cols":t},children:r})}function F({children:r,color:t="#64baff"}){return e.jsx("span",{style:{fontSize:"0.86em",borderRadius:5,padding:"3px 6px",background:t+"20",color:t},children:r})}function B({values:r=[40,28,39,61,48,66,45,32,48,70],color:t="#31a9ff",h:l=55,bars:p=!1,fill:a=!0}){const u=d.useId().replaceAll(":",""),h=r.map((s,i)=>[i*300/(r.length-1),100-s].join(",")).join(" ");return e.jsxs("svg",{style:{display:"block",overflow:"visible"},width:"100%",height:l,viewBox:"0 0 300 100",preserveAspectRatio:"none",children:[e.jsx("defs",{children:e.jsxs("linearGradient",{id:u,x2:"0",y2:"1",children:[e.jsx("stop",{stopColor:t,stopOpacity:".22"}),e.jsx("stop",{offset:"1",stopColor:t,stopOpacity:"0"})]})}),p?r.map((s,i)=>e.jsx("rect",{x:i*300/r.length,y:100-s,width:175/r.length,height:s,rx:"2",fill:t},i)):e.jsxs(e.Fragment,{children:[a&&e.jsx("polygon",{points:"0,100 "+h+" 300,100",fill:"url(#"+u+")"}),e.jsx("polyline",{points:h,strokeWidth:"1.6",vectorEffect:"non-scaling-stroke",stroke:t,fill:"none"})]})]})}function L({series:r,colors:t=["#46b5ff","#e453ac","#9750ea","#16b997","#888"],bars:l=!1,fill:p=!0,labels:a=["Mar 3","Mar 6","Mar 9"],height:u=180,unit:h="$"}){const[s,i]=d.useState(null);return e.jsxs("div",{children:[e.jsxs("div",{tabIndex:0,role:"group","aria-label":"Chart. Arrow keys inspect values.",onKeyDown:n=>{n.key.startsWith("Arrow")&&i(Math.max(0,Math.min(r[0].length-1,(s??0)+(n.key==="ArrowRight"?1:-1))))},onBlur:()=>i(null),onPointerMove:n=>{let o=n.currentTarget.getBoundingClientRect();i(Math.max(0,Math.min(r[0].length-1,Math.floor((n.clientX-o.left)*r[0].length/o.width))))},onPointerLeave:()=>i(null),style:{position:"relative",height:u,background:"repeating-linear-gradient(to top,#8883 0px 1px,transparent 1px 25%)"},children:[r.map((n,o)=>e.jsx("div",{style:{position:"absolute",inset:0},children:e.jsx(B,{h:u,color:t[o%t.length],values:n,bars:l,fill:p&&o===0})},o)),s!==null&&e.jsx("div",{style:{position:"absolute",left:(s+.3)/r[0].length*100+"%",top:0,bottom:0,borderLeft:"1px dashed #999",pointerEvents:"none"},children:e.jsx("div",{className:"box",style:{transform:s>r[0].length/2?"translateX(-100%)":"",minWidth:70},children:r.map((n,o)=>e.jsxs("div",{style:{color:t[o%t.length]},children:[h,n[s]]},o))})})]}),e.jsx(M,{style:{justifyContent:"space-between"},children:a.map(n=>e.jsx("small",{children:n},n))})]})}function E({onAction:r}){const[t,l]=d.useState(0),[p,a]=d.useState(0),[u,h]=d.useState(1),s=(b=0,f=t?24:8)=>Array.from({length:f},(x,m)=>Math.round(45+Math.sin((m+b)*1.34)*12+Math.cos(m*.4+b*5)*17+14*Math.sin(m*4.7+b)+m/4)),[i,n]=d.useState(["How did revenue develop last quarter?"]),[o,c]=d.useState("");return e.jsxs("div",{className:"ex-revenue-chat",style:{width:"100%",maxWidth:750},children:[e.jsx("style",{children:`.ex-revenue-chat{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-revenue-chat *{box-sizing:border-box;min-width:0}
.ex-revenue-chat :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-revenue-chat :is(button,select,summary){cursor:pointer}
.ex-revenue-chat button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-revenue-chat button:hover,.ex-revenue-chat button[aria-pressed=true]{background:#8883}
.ex-revenue-chat button:disabled{opacity:.4;cursor:default}
.ex-revenue-chat .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-revenue-chat .primary:hover{opacity:.84}
.ex-revenue-chat .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-revenue-chat .r+.r{margin-top:9px}
.ex-revenue-chat .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-revenue-chat .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-revenue-chat .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-revenue-chat .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-revenue-chat .tabs button[aria-pressed=true],.ex-revenue-chat .tabs button:hover{color:inherit;background:#8883}
.ex-revenue-chat small,.ex-revenue-chat .quiet{color:var(--dim);font-weight:430}
.ex-revenue-chat small{font-size:11.5px}
.ex-revenue-chat .push{margin-left:auto}
.ex-revenue-chat .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-revenue-chat hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-revenue-chat progress{accent-color:var(--blue)}
.ex-revenue-chat :is(h2,h3,p){margin:0}
.ex-revenue-chat button svg{flex:none}
.ex-revenue-chat option{background:var(--plate)}
@container(max-width:620px){.ex-revenue-chat .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-revenue-chat .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-revenue-chat *{animation:none!important;transition:none!important}}
`}),e.jsx("div",{style:{textAlign:"right"},children:e.jsx("span",{className:"box",children:i.at(-1)})}),e.jsx("br",{}),e.jsx("p",{children:"✦　Revenue closed at $1.24M, up 18% year over year. Growth peaked in August and then settled above last quarter."}),e.jsx("br",{}),e.jsx(I,{n:3,children:["Revenue","New MRR","Churn"].map((b,f)=>e.jsxs("button",{style:{display:"block",textAlign:"left"},onClick:()=>a(f),"aria-pressed":p===f,children:[e.jsx("small",{children:b}),e.jsx("h2",{children:["$1.24M","$86K","2.1%"][f]})]},b))}),e.jsx("br",{}),e.jsxs("div",{className:"box",children:[e.jsxs(M,{children:["Weekly totals ",e.jsx(F,{children:"This year"}),e.jsx("small",{children:"Last year"})]}),e.jsx(L,{series:[s(p,14),s(p+2,14)],colors:["#42aaff","#82858c"],labels:["Jul","Aug","Sep"]})]}),e.jsx("br",{}),e.jsxs("form",{className:"r",onSubmit:b=>{b.preventDefault(),o.trim()&&(a(/churn/i.test(o)?2:/mrr/i.test(o)?1:0),n([...i,o]),r?.(o),c(""))},children:[e.jsx("input",{style:{flex:1},placeholder:"Ask about revenue, MRR or churn",value:o,onChange:b=>c(b.target.value)}),e.jsx("button",{children:"↑"})]})]})}k("r",Object.freeze(Object.defineProperty({__proto__:null,default:E},Symbol.toStringTag,{value:"Module"})));function $({children:r,...t}){return e.jsx("div",{className:"r",...t,children:r})}function A({children:r,n:t=2}){return e.jsx("div",{className:"g",style:{"--cols":t},children:r})}function K({v:r,color:t="#46aaff"}){return e.jsx("div",{style:{height:5,borderRadius:10,background:"#8883",overflow:"hidden"},children:e.jsx("div",{style:{background:t,width:r+"%",height:"100%",transition:"width .3s"}})})}function G({children:r,color:t="#64baff"}){return e.jsx("span",{style:{fontSize:"0.86em",borderRadius:5,padding:"3px 6px",background:t+"20",color:t},children:r})}function X({onAction:r}){const[t,l]=d.useState(null),p=["Launch lead","Researcher","Writer","Release","Support lead","Ops","Designer"],a=["Plan launch","Compare pricing","Write copy","Merge checkout fix","Refund customer","Rotate credentials","Prepare assets"],[u,h]=d.useState(["Running","Running","Running","Needs you","Needs you","Failed","Done"]),s={"Needs you":"#dfab53",Running:"#51aaff",Failed:"#ef725a",Done:"#4acb8b"};function i(n){h(u.map((o,c)=>c===n?o==="Running"?"Done":"Running":o)),l(null),r?.(n)}return e.jsxs("div",{className:"ex-run-inspector",style:{width:"100%",maxWidth:970},children:[e.jsx("style",{children:`.ex-run-inspector{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-run-inspector *{box-sizing:border-box;min-width:0}
.ex-run-inspector :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-run-inspector :is(button,select,summary){cursor:pointer}
.ex-run-inspector button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-run-inspector button:hover,.ex-run-inspector button[aria-pressed=true]{background:#8883}
.ex-run-inspector button:disabled{opacity:.4;cursor:default}
.ex-run-inspector .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-run-inspector .primary:hover{opacity:.84}
.ex-run-inspector .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-run-inspector .r+.r{margin-top:9px}
.ex-run-inspector .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-run-inspector .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-run-inspector .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-run-inspector .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-run-inspector .tabs button[aria-pressed=true],.ex-run-inspector .tabs button:hover{color:inherit;background:#8883}
.ex-run-inspector small,.ex-run-inspector .quiet{color:var(--dim);font-weight:430}
.ex-run-inspector small{font-size:11.5px}
.ex-run-inspector .push{margin-left:auto}
.ex-run-inspector .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-run-inspector hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-run-inspector progress{accent-color:var(--blue)}
.ex-run-inspector :is(h2,h3,p){margin:0}
.ex-run-inspector button svg{flex:none}
.ex-run-inspector option{background:var(--plate)}
@container(max-width:620px){.ex-run-inspector .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-run-inspector .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-run-inspector *{animation:none!important;transition:none!important}}
`}),e.jsx("b",{children:"✦　Launch the new pricing page by Friday"}),e.jsx("hr",{}),e.jsx(A,{n:6,children:["Duration","Cost","Tokens","Model calls","Tool calls","Limits"].map((n,o)=>e.jsxs("div",{children:[e.jsx("small",{children:n}),e.jsx("h3",{children:["1m 22s","$0.42","106k",5,14,1][o]})]},n))}),e.jsx("br",{}),[[0,5],[1,2,3]].map((n,o)=>e.jsxs(R.Fragment,{children:[!!o&&e.jsx("div",{style:{height:32,border:"1px solid #3798fa",margin:"0 17%",borderBottom:0}}),e.jsx(A,{n:n.length,children:n.map(c=>e.jsxs("div",{className:"box",children:[e.jsxs("button",{style:{width:"100%",justifyContent:"space-between"},onClick:()=>l(t===c?null:c),children:[p[c],e.jsx(G,{color:s[u[c]],children:u[c]})]}),e.jsx("small",{children:a[c]}),e.jsx("hr",{}),["Load context","Inspect files","Prepare result"].map((b,f)=>e.jsxs($,{children:[e.jsx("small",{children:b}),e.jsx("div",{style:{width:"24%",marginLeft:"auto"},children:e.jsx(K,{v:32+f*22-c*3})}),f+2,".",c,"s"]},b)),t===c&&e.jsxs(e.Fragment,{children:[e.jsx("hr",{}),e.jsxs("code",{children:["Trace #0",c," · ",a[c]]}),e.jsx("button",{onClick:()=>i(c),children:"Continue"})]})]},c))})]},o))]})}k("d",Object.freeze(Object.defineProperty({__proto__:null,default:X},Symbol.toStringTag,{value:"Module"})));function j({children:r,...t}){return e.jsx("div",{className:"r",...t,children:r})}function H({children:r,n:t=2}){return e.jsx("div",{className:"g",style:{"--cols":t},children:r})}function Q({children:r,color:t="#64baff"}){return e.jsx("span",{style:{fontSize:"0.86em",borderRadius:5,padding:"3px 6px",background:t+"20",color:t},children:r})}function Y({onAction:r}){const[t,l]=d.useState(["Add the launch banner","Campaign messaging","Follow up with beta customers","Review homepage copy","Run event tests","Publish release notes","Stage checkout","Rework dashboard","Dark mode for dashboard","Audit forms"].map((x,m)=>({id:m,title:x,status:Math.floor(m/3),label:["Design","Billing","Web"][m%3]}))),[p,a]=d.useState(""),[u,h]=d.useState(""),[s,i]=d.useState(null),[n,o]=d.useState(!1),c=["Todo","In review","In progress","Done"],b=t.find(x=>x.id===s);function f(x,m){const g=t.map(v=>v.id===x?{...v,...m}:v);l(g),r?.(g)}return e.jsxs("div",{className:"ex-task-board",style:{width:"100%",maxWidth:980},children:[e.jsx("style",{children:`.ex-task-board{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-task-board *{box-sizing:border-box;min-width:0}
.ex-task-board :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-task-board :is(button,select,summary){cursor:pointer}
.ex-task-board button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-task-board button:hover,.ex-task-board button[aria-pressed=true]{background:#8883}
.ex-task-board button:disabled{opacity:.4;cursor:default}
.ex-task-board .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-task-board .primary:hover{opacity:.84}
.ex-task-board .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-task-board .r+.r{margin-top:9px}
.ex-task-board .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-task-board .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-task-board .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-task-board .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-task-board .tabs button[aria-pressed=true],.ex-task-board .tabs button:hover{color:inherit;background:#8883}
.ex-task-board small,.ex-task-board .quiet{color:var(--dim);font-weight:430}
.ex-task-board small{font-size:11.5px}
.ex-task-board .push{margin-left:auto}
.ex-task-board .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-task-board hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-task-board progress{accent-color:var(--blue)}
.ex-task-board :is(h2,h3,p){margin:0}
.ex-task-board button svg{flex:none}
.ex-task-board option{background:var(--plate)}
@container(max-width:620px){.ex-task-board .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-task-board .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-task-board *{animation:none!important;transition:none!important}}
`}),e.jsxs(j,{children:[e.jsx("b",{children:"Product / Sprint 12"}),e.jsx("input",{className:"push",placeholder:"Search tasks",value:p,onChange:x=>a(x.target.value)}),e.jsxs("select",{value:u,onChange:x=>h(x.target.value),children:[e.jsx("option",{value:"",children:"All labels"}),e.jsx("option",{children:"Design"}),e.jsx("option",{children:"Billing"}),e.jsx("option",{children:"Web"})]}),e.jsx("button",{"aria-pressed":n,onClick:()=>o(!n),children:"Compact"})]}),e.jsx("hr",{}),b&&e.jsx("div",{className:"box",children:e.jsxs(j,{children:[e.jsx("input",{style:{flex:1},value:b.title,"aria-label":"Task title",onChange:x=>f(s,{title:x.target.value})}),e.jsx("select",{value:b.status,onChange:x=>f(s,{status:+x.target.value}),children:c.map((x,m)=>e.jsx("option",{value:m,children:x},x))}),e.jsx("button",{onClick:()=>i(null),children:"Close"})]})}),e.jsx(H,{n:4,children:c.map((x,m)=>e.jsxs("div",{className:"box",onDragOver:g=>g.preventDefault(),onDrop:g=>{g.preventDefault(),f(+g.dataTransfer.getData("text/plain"),{status:m})},children:[e.jsxs(j,{children:[e.jsx("b",{children:x}),e.jsx("button",{className:"push","aria-label":"Add to "+x,onClick:()=>{const g=Date.now();l([...t,{id:g,title:"New task",status:m,label:u||"Web"}]),a(""),i(g)},children:"＋"})]}),t.filter(g=>g.status===m&&(!u||g.label===u)&&g.title.toLowerCase().includes(p.toLowerCase())).map(g=>e.jsxs("button",{draggable:!0,onDragStart:v=>v.dataTransfer.setData("text/plain",String(g.id)),onClick:()=>i(g.id),style:{marginTop:10,padding:10,display:"block",width:"100%",textAlign:"left",overflowWrap:"anywhere"},children:[g.title,!n&&e.jsxs(e.Fragment,{children:[e.jsx("br",{}),e.jsxs("small",{children:["NW-",297+g.id%100," · Sep 24"]}),e.jsx("br",{}),e.jsx(Q,{children:g.label})]})]},g.id))]},x))})]})}k("t",Object.freeze(Object.defineProperty({__proto__:null,default:Y},Symbol.toStringTag,{value:"Module"})))})}}));
