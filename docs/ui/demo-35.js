System.register(["./runtime.js"],(function(v,te){"use strict";var l,e,S,q,M,N,y,D,R;return{setters:[w=>{l=w.r,e=w.j,S=w.l,q=w.z,M=w.B,N=w.D,y=w.E,D=w.p,R=w.R}],execute:(function(){function w({children:t,...r}){return e.jsx("div",{className:"r",...r,children:t})}function _({onAction:t}){const[r,p]=l.useState(!1),[d,a]=l.useState("");return e.jsxs("div",{className:"ex-agent-mode",style:{width:"100%",maxWidth:630},children:[e.jsx("style",{children:`.ex-agent-mode{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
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
.ex-agent-mode .art{position:relative;width:100%;aspect-ratio:1.6;display:grid;place-items:center;overflow:hidden;isolation:isolate;border-radius:15px;font-size:clamp(10px,2.2cqw,17px)}.ex-agent-mode .glass{background:light-dark(#ffffffca,#121215dc);border:1px solid #8883;box-shadow:0 12px 28px #0002;backdrop-filter:blur(8px);border-radius:2.2cqw;padding:2.5cqw}.ex-agent-mode .art button{font-size:inherit}.ex-agent-mode .art small{font-size:.85em}.ex-agent-mode .art{background:radial-gradient(at 0 60%,#405eae,transparent),linear-gradient(#10111b,#384383)}.ex-agent-mode .glass{position:absolute;left:18%;width:95%;padding:5cqw;border-radius:7cqw;font-size:3.3cqw}.ex-agent-mode input{display:block;background:none;border:0;font-size:5cqw;margin-bottom:5cqw;padding:0}.ex-agent-mode .pointer{position:absolute;left:72%;top:85%;animation:agent-mode-move 4s infinite ease-in-out;pointer-events:none}.ex-agent-mode button[aria-pressed=true]{background:#416cbe;color:white}@keyframes agent-mode-move{45%,58%{transform:translate(-14cqw,-14cqw) scale(.82)}}`}),e.jsxs("div",{className:"art",children:[e.jsxs("div",{className:"glass",children:[e.jsx("input",{placeholder:"Ask anything",value:d,onChange:c=>a(c.target.value)}),e.jsxs(w,{children:[e.jsx(S,{}),e.jsx(q,{size:17}),e.jsxs("button",{"aria-pressed":r,onClick:()=>{p(!r),t?.(!r)},children:[e.jsx(M,{size:19})," Agent ",r?"on":""]}),e.jsx(N,{size:17})]})]}),e.jsx("span",{className:"pointer",children:e.jsx(y,{size:36,fill:"#38384e",color:"#fff"})})]})]})}v("a",Object.freeze(Object.defineProperty({__proto__:null,default:_},Symbol.toStringTag,{value:"Module"})));function E({onAction:t}){const[r,p]=l.useState(!1);return e.jsxs("div",{className:"ex-glass-folder",style:{width:"100%",maxWidth:630},children:[e.jsx("style",{children:`.ex-glass-folder{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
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
.ex-glass-folder .folder:is(:hover,[aria-pressed=true]) .sheet:nth-child(2){transform:translate(-5cqw,-6cqw) rotate(-15deg)}`}),e.jsx("div",{className:"art",children:e.jsxs("button",{"aria-label":"Open folder","aria-pressed":r,className:"folder",onClick:()=>p(!r),children:[e.jsx("span",{className:"sheet",children:"Brief"}),e.jsx("span",{className:"sheet",children:"Design"}),e.jsx("span",{className:"cover"})]})})]})}v("g",Object.freeze(Object.defineProperty({__proto__:null,default:E},Symbol.toStringTag,{value:"Module"})));function P({children:t,...r}){return e.jsx("div",{className:"r",...r,children:t})}function T({onAction:t}){const r="CREATE A WEEKLY SUMMARY",[p,d]=l.useState(1),[a,c]=l.useState(null);l.useEffect(()=>{if(a!==null||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;const n=setInterval(()=>d(i=>(i+1)%(r.length+9)),165);return()=>clearInterval(n)},[a]);const b=a??r.slice(0,p);return e.jsxs("div",{className:"ex-glow-keyboard",style:{width:"100%",maxWidth:630},children:[e.jsx("style",{children:`.ex-glow-keyboard{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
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
.ex-glow-keyboard .art{position:relative;width:100%;aspect-ratio:1.6;display:grid;place-items:center;overflow:hidden;isolation:isolate;border-radius:15px;font-size:clamp(10px,2.2cqw,17px)}.ex-glow-keyboard .glass{background:light-dark(#ffffffca,#121215dc);border:1px solid #8883;box-shadow:0 12px 28px #0002;backdrop-filter:blur(8px);border-radius:2.2cqw;padding:2.5cqw}.ex-glow-keyboard .art button{font-size:inherit}.ex-glow-keyboard .art small{font-size:.85em}.ex-glow-keyboard .art{background:#111113;color:white}.ex-glow-keyboard .art:before{content:'';position:absolute;inset:32% -15% -25%;z-index:-1;background:radial-gradient(ellipse at 48% 72%,#ffd2ee 0%,#fb68aa 10%,#fa653986 25%,transparent 42%),linear-gradient(transparent 40%,#aa346788 56%,#5a8ffe 76%,white 85%);filter:blur(4cqw);animation:glow-keyboard-glow 7s infinite alternate ease-in-out}@keyframes glow-keyboard-glow{to{transform:translateX(9%) scale(1.27,.89)}}.ex-glow-keyboard .glass{margin-bottom:3cqw}.ex-glow-keyboard center button{width:7.4cqw;height:7cqw;margin:.4cqw;border-radius:1.35cqw;padding:0;background:#ffffff16;box-shadow:inset 0 1px #ffffff50;backdrop-filter:blur(6px)}.ex-glow-keyboard center button[aria-pressed=true]{background:#ffffff88;box-shadow:0 0 5cqw #acd9ff}`}),e.jsx("div",{className:"art",children:e.jsxs("div",{style:{width:"85%"},children:[e.jsx("div",{className:"glass",children:e.jsxs(P,{children:[e.jsx(D,{size:18}),b.toLowerCase()||"Ask anything…",e.jsx("button",{className:"push",title:"Replay",onClick:()=>{d(0),c(null)},children:"↻"})]})}),["QWERTYUIOP","ASDFGHJKL","ZXCVBNM"].map(n=>e.jsx("center",{children:[...n].map(i=>e.jsx("button",{onClick:()=>c((a??"").slice(-23)+i),"aria-pressed":b.endsWith(i),children:i},i))},n))]})})]})}v("b",Object.freeze(Object.defineProperty({__proto__:null,default:T},Symbol.toStringTag,{value:"Module"})));function W({onAction:t}){const[r,p]=l.useState(1);return e.jsxs("div",{className:"ex-inspect-agent-card",style:{width:"100%",maxWidth:630},children:[e.jsx("style",{children:`.ex-inspect-agent-card{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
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
.ex-inspect-agent-card .inspect small,.ex-inspect-agent-card .inspect span{position:absolute;background:#408aff;color:white;top:-2.5cqw;padding:1px 5px;font-size:1.8cqw;border-radius:3px}.ex-inspect-agent-card .inspect span{right:0;top:90%}`}),e.jsxs("div",{className:"art",children:[e.jsx("div",{className:"inspect",children:["Researcher　 ·　 Compare five plans","⌘　 Coder　　　　● Running","Build and wire up checkout"].map((d,a)=>e.jsxs("button",{"aria-pressed":a===r,onPointerEnter:()=>p(a),onClick:()=>p(a),children:[d,a===r&&e.jsxs(e.Fragment,{children:[e.jsx("small",{children:["Frame","Header","Body"][a]}),e.jsxs("span",{children:["W Fill　",260-a*12,"px"]})]})]},a))}),e.jsx(y,{style:{position:"absolute",pointerEvents:"none",left:"62%",top:32+r*17+"%",transition:".3s"},fill:"#333",color:"#fff"})]})]})}v("i",Object.freeze(Object.defineProperty({__proto__:null,default:W},Symbol.toStringTag,{value:"Module"})));const O={"notion-icon":"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20268%22%3E%3Cpath%20fill%3D%22%23fff%22%20d%3D%22M16.092%2011.538L164.09.608c18.179-1.56%2022.85-.508%2034.28%207.801l47.243%2033.282C253.406%2047.414%20256%2048.975%20256%2055.207v182.527c0%2011.439-4.155%2018.205-18.696%2019.24L65.44%20267.378c-10.913.517-16.11-1.043-21.825-8.327L8.826%20213.814C2.586%20205.487%200%20199.254%200%20191.97V29.726c0-9.352%204.155-17.153%2016.092-18.188%22%2F%3E%3Cpath%20d%3D%22M164.09.608L16.092%2011.538C4.155%2012.573%200%2020.374%200%2029.726v162.245c0%207.284%202.585%2013.516%208.826%2021.843l34.789%2045.237c5.715%207.284%2010.912%208.844%2021.825%208.327l171.864-10.404c14.532-1.035%2018.696-7.801%2018.696-19.24V55.207c0-5.911-2.336-7.614-9.21-12.66l-1.185-.856L198.37%208.409C186.94.1%20182.27-.952%20164.09.608M69.327%2052.22c-14.033.945-17.216%201.159-25.186-5.323L23.876%2030.778c-2.06-2.086-1.026-4.69%204.163-5.207l142.274-10.395c11.947-1.043%2018.17%203.12%2022.842%206.758l24.401%2017.68c1.043.525%203.638%203.637.517%203.637L71.146%2052.095zm-16.36%20183.954V81.222c0-6.767%202.077-9.887%208.3-10.413L230.02%2060.93c5.724-.517%208.31%203.12%208.31%209.879v153.917c0%206.767-1.044%2012.49-10.387%2013.008l-161.487%209.361c-9.343.517-13.489-2.594-13.489-10.921M212.377%2089.53c1.034%204.681%200%209.362-4.681%209.897l-7.783%201.542v114.404c-6.758%203.637-12.981%205.715-18.18%205.715c-8.308%200-10.386-2.604-16.609-10.396l-50.898-80.079v77.476l16.1%203.646s0%209.362-12.989%209.362l-35.814%202.077c-1.043-2.086%200-7.284%203.63-8.318l9.351-2.595V109.823l-12.98-1.052c-1.044-4.68%201.55-11.439%208.826-11.965l38.426-2.585l52.958%2081.113v-71.76l-13.498-1.552c-1.043-5.733%203.111-9.896%208.3-10.404z%22%2F%3E%3C%2Fsvg%3E","slack-icon":"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20256%22%3E%3Cpath%20fill%3D%22%23e01e5a%22%20d%3D%22M53.841%20161.32c0%2014.832-11.987%2026.82-26.819%2026.82S.203%20176.152.203%20161.32c0-14.831%2011.987-26.818%2026.82-26.818H53.84zm13.41%200c0-14.831%2011.987-26.818%2026.819-26.818s26.819%2011.987%2026.819%2026.819v67.047c0%2014.832-11.987%2026.82-26.82%2026.82c-14.83%200-26.818-11.988-26.818-26.82z%22%2F%3E%3Cpath%20fill%3D%22%2336c5f0%22%20d%3D%22M94.07%2053.638c-14.832%200-26.82-11.987-26.82-26.819S79.239%200%2094.07%200s26.819%2011.987%2026.819%2026.819v26.82zm0%2013.613c14.832%200%2026.819%2011.987%2026.819%2026.819s-11.987%2026.819-26.82%2026.819H26.82C11.987%20120.889%200%20108.902%200%2094.069c0-14.83%2011.987-26.818%2026.819-26.818z%22%2F%3E%3Cpath%20fill%3D%22%232eb67d%22%20d%3D%22M201.55%2094.07c0-14.832%2011.987-26.82%2026.818-26.82s26.82%2011.988%2026.82%2026.82s-11.988%2026.819-26.82%2026.819H201.55zm-13.41%200c0%2014.832-11.988%2026.819-26.82%2026.819c-14.831%200-26.818-11.987-26.818-26.82V26.82C134.502%2011.987%20146.489%200%20161.32%200s26.819%2011.987%2026.819%2026.819z%22%2F%3E%3Cpath%20fill%3D%22%23ecb22e%22%20d%3D%22M161.32%20201.55c14.832%200%2026.82%2011.987%2026.82%2026.818s-11.988%2026.82-26.82%2026.82c-14.831%200-26.818-11.988-26.818-26.82V201.55zm0-13.41c-14.831%200-26.818-11.988-26.818-26.82c0-14.831%2011.987-26.818%2026.819-26.818h67.25c14.832%200%2026.82%2011.987%2026.82%2026.819s-11.988%2026.819-26.82%2026.819z%22%2F%3E%3C%2Fsvg%3E",figma:"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20384%22%3E%3Cpath%20fill%3D%22%230acf83%22%20d%3D%22M64%20384c35.328%200%2064-28.672%2064-64v-64H64c-35.328%200-64%2028.672-64%2064s28.672%2064%2064%2064%22%2F%3E%3Cpath%20fill%3D%22%23a259ff%22%20d%3D%22M0%20192c0-35.328%2028.672-64%2064-64h64v128H64c-35.328%200-64-28.672-64-64%22%2F%3E%3Cpath%20fill%3D%22%23f24e1e%22%20d%3D%22M0%2064C0%2028.672%2028.672%200%2064%200h64v128H64C28.672%20128%200%2099.328%200%2064%22%2F%3E%3Cpath%20fill%3D%22%23ff7262%22%20d%3D%22M128%200h64c35.328%200%2064%2028.672%2064%2064s-28.672%2064-64%2064h-64z%22%2F%3E%3Cpath%20fill%3D%22%231abcfe%22%20d%3D%22M256%20192c0%2035.328-28.672%2064-64%2064s-64-28.672-64-64s28.672-64%2064-64s64%2028.672%2064%2064%22%2F%3E%3C%2Fsvg%3E"};function j(t){return e.jsx("img",{src:O[t],width:18,height:18,alt:"",style:{flexShrink:0}})}function z({children:t,...r}){return e.jsx("div",{className:"r",...r,children:t})}function L({children:t,n:r=2}){return e.jsx("div",{className:"g",style:{"--cols":r},children:t})}function I({names:t,value:r,set:p}){return e.jsx("div",{className:"tabs",children:t.split("|").map((d,a)=>e.jsx("button",{"aria-pressed":a===r,onClick:()=>p(a),children:d},d))})}function B({children:t,color:r="#64baff"}){return e.jsx("span",{style:{fontSize:"0.86em",borderRadius:5,padding:"3px 6px",background:r+"20",color:r},children:t})}function $({onAction:t}){const[r,p]=l.useState(1),[d,a]=l.useState(-1);return e.jsxs("div",{className:"ex-pricing-plans",style:{width:"100%",maxWidth:910},children:[e.jsx("style",{children:`.ex-pricing-plans{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
.ex-pricing-plans *{box-sizing:border-box;min-width:0}
.ex-pricing-plans :is(button,input,textarea,select){font:inherit;color:inherit;background:var(--wash);border:1px solid var(--line);padding:7px 10px;border-radius:7px;max-width:100%}
.ex-pricing-plans :is(button,select,summary){cursor:pointer}
.ex-pricing-plans button{display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:.2s}
.ex-pricing-plans button:hover,.ex-pricing-plans button[aria-pressed=true]{background:#8883}
.ex-pricing-plans button:disabled{opacity:.4;cursor:default}
.ex-pricing-plans .primary{background:light-dark(#202022,#eee);color:light-dark(white,#222)}
.ex-pricing-plans .primary:hover{opacity:.84}
.ex-pricing-plans .r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.ex-pricing-plans .r+.r{margin-top:9px}
.ex-pricing-plans .g{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:10px}
.ex-pricing-plans .box{background:var(--plate);border:1px solid #8882;border-radius:13px;box-shadow:0 2px 4px #0001;padding:16px}
.ex-pricing-plans .tabs{display:inline-flex;flex-wrap:wrap;gap:2px;border-radius:8px;background:#8881;padding:3px}
.ex-pricing-plans .tabs button{background:none;border:0;color:var(--dim);padding:4px 9px;font-size:12px}
.ex-pricing-plans .tabs button[aria-pressed=true],.ex-pricing-plans .tabs button:hover{color:inherit;background:#8883}
.ex-pricing-plans small,.ex-pricing-plans .quiet{color:var(--dim);font-weight:430}
.ex-pricing-plans small{font-size:11.5px}
.ex-pricing-plans .push{margin-left:auto}
.ex-pricing-plans .big{font-size:25px;font-weight:620;letter-spacing:-.04em}
.ex-pricing-plans hr{border:0;border-top:1px solid var(--line);margin:14px 0}
.ex-pricing-plans progress{accent-color:var(--blue)}
.ex-pricing-plans :is(h2,h3,p){margin:0}
.ex-pricing-plans button svg{flex:none}
.ex-pricing-plans option{background:var(--plate)}
@container(max-width:620px){.ex-pricing-plans .g{grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr))}.ex-pricing-plans .box{padding:11px}}
@media(prefers-reduced-motion:reduce){.ex-pricing-plans *{animation:none!important;transition:none!important}}
`}),e.jsxs("center",{children:[e.jsx("h2",{children:"Choose your plan"}),e.jsx("p",{className:"quiet",children:"Start with a 14-day trial"}),e.jsx("br",{}),e.jsx(I,{names:"Monthly|Yearly −20%",value:r,set:p})]}),e.jsx("br",{}),e.jsx(L,{n:3,children:["Starter","Growth","Scale"].map((c,b)=>e.jsxs("div",{className:"box",children:[e.jsxs(z,{children:[c,b===1&&e.jsx(B,{children:"Popular"})]}),e.jsxs("div",{className:"big",children:["$"," ",[[30,99,249],[24,79,199]][r][b]," ",e.jsx("small",{children:"per month"})]}),e.jsxs("small",{children:["Billed ",r?"annually":"monthly"]}),e.jsx("br",{}),e.jsx("br",{}),e.jsx("button",{style:{width:"100%"},className:b===1?"primary":"",onClick:()=>{a(b),t?.({name:c,year:r})},children:d===b?"Selected ✓":"Start free trial"}),e.jsx("hr",{}),["Monthly visitors","Seats","Workspaces"].map((n,i)=>e.jsxs(z,{children:[n,e.jsx("b",{className:"push",children:[["10k","100k","1M"],[2,10,"Unlimited"],[1,3,10]][i][b]})]},n)),e.jsx("hr",{}),e.jsxs("details",{open:!0,children:[e.jsx("summary",{children:"Plan details"}),e.jsx("br",{}),e.jsxs(z,{children:[j("notion-icon"),j("slack-icon"),j("figma")]}),e.jsx("hr",{}),"✓ Unlimited dashboards",e.jsx("br",{}),"✓ Custom domains",e.jsx("br",{}),b>0&&"✓ API access"]})]},c))})]})}v("p",Object.freeze(Object.defineProperty({__proto__:null,default:$},Symbol.toStringTag,{value:"Module"})));function F({children:t,...r}){return e.jsx("div",{className:"r",...r,children:t})}function G({children:t,n:r=2}){return e.jsx("div",{className:"g",style:{"--cols":r},children:t})}function H({children:t,color:r="#64baff"}){return e.jsx("span",{style:{fontSize:"0.86em",borderRadius:5,padding:"3px 6px",background:r+"20",color:r},children:t})}function K({values:t=[40,28,39,61,48,66,45,32,48,70],color:r="#31a9ff",h:p=55,bars:d=!1,fill:a=!0}){const c=l.useId().replaceAll(":",""),b=t.map((n,i)=>[i*300/(t.length-1),100-n].join(",")).join(" ");return e.jsxs("svg",{style:{display:"block",overflow:"visible"},width:"100%",height:p,viewBox:"0 0 300 100",preserveAspectRatio:"none",children:[e.jsx("defs",{children:e.jsxs("linearGradient",{id:c,x2:"0",y2:"1",children:[e.jsx("stop",{stopColor:r,stopOpacity:".22"}),e.jsx("stop",{offset:"1",stopColor:r,stopOpacity:"0"})]})}),d?t.map((n,i)=>e.jsx("rect",{x:i*300/t.length,y:100-n,width:175/t.length,height:n,rx:"2",fill:r},i)):e.jsxs(e.Fragment,{children:[a&&e.jsx("polygon",{points:"0,100 "+b+" 300,100",fill:"url(#"+c+")"}),e.jsx("polyline",{points:b,strokeWidth:"1.6",vectorEffect:"non-scaling-stroke",stroke:r,fill:"none"})]})]})}function V({series:t,colors:r=["#46b5ff","#e453ac","#9750ea","#16b997","#888"],bars:p=!1,fill:d=!0,labels:a=["Mar 3","Mar 6","Mar 9"],height:c=180,unit:b="$"}){const[n,i]=l.useState(null);return e.jsxs("div",{children:[e.jsxs("div",{tabIndex:0,role:"group","aria-label":"Chart. Arrow keys inspect values.",onKeyDown:o=>{o.key.startsWith("Arrow")&&i(Math.max(0,Math.min(t[0].length-1,(n??0)+(o.key==="ArrowRight"?1:-1))))},onBlur:()=>i(null),onPointerMove:o=>{let s=o.currentTarget.getBoundingClientRect();i(Math.max(0,Math.min(t[0].length-1,Math.floor((o.clientX-s.left)*t[0].length/s.width))))},onPointerLeave:()=>i(null),style:{position:"relative",height:c,background:"repeating-linear-gradient(to top,#8883 0px 1px,transparent 1px 25%)"},children:[t.map((o,s)=>e.jsx("div",{style:{position:"absolute",inset:0},children:e.jsx(K,{h:c,color:r[s%r.length],values:o,bars:p,fill:d&&s===0})},s)),n!==null&&e.jsx("div",{style:{position:"absolute",left:(n+.3)/t[0].length*100+"%",top:0,bottom:0,borderLeft:"1px dashed #999",pointerEvents:"none"},children:e.jsx("div",{className:"box",style:{transform:n>t[0].length/2?"translateX(-100%)":"",minWidth:70},children:t.map((o,s)=>e.jsxs("div",{style:{color:r[s%r.length]},children:[b,o[n]]},s))})})]}),e.jsx(F,{style:{justifyContent:"space-between"},children:a.map(o=>e.jsx("small",{children:o},o))})]})}function X({onAction:t}){const[r,p]=l.useState(0),[d,a]=l.useState(0),[c,b]=l.useState(1),n=(h=0,m=r?24:8)=>Array.from({length:m},(g,f)=>Math.round(45+Math.sin((f+h)*1.34)*12+Math.cos(f*.4+h*5)*17+14*Math.sin(f*4.7+h)+f/4)),[i,o]=l.useState(["How did revenue develop last quarter?"]),[s,x]=l.useState("");return e.jsxs("div",{className:"ex-revenue-chat",style:{width:"100%",maxWidth:750},children:[e.jsx("style",{children:`.ex-revenue-chat{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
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
`}),e.jsx("div",{style:{textAlign:"right"},children:e.jsx("span",{className:"box",children:i.at(-1)})}),e.jsx("br",{}),e.jsx("p",{children:"✦　Revenue closed at $1.24M, up 18% year over year. Growth peaked in August and then settled above last quarter."}),e.jsx("br",{}),e.jsx(G,{n:3,children:["Revenue","New MRR","Churn"].map((h,m)=>e.jsxs("button",{style:{display:"block",textAlign:"left"},onClick:()=>a(m),"aria-pressed":d===m,children:[e.jsx("small",{children:h}),e.jsx("h2",{children:["$1.24M","$86K","2.1%"][m]})]},h))}),e.jsx("br",{}),e.jsxs("div",{className:"box",children:[e.jsxs(F,{children:["Weekly totals ",e.jsx(H,{children:"This year"}),e.jsx("small",{children:"Last year"})]}),e.jsx(V,{series:[n(d,14),n(d+2,14)],colors:["#42aaff","#82858c"],labels:["Jul","Aug","Sep"]})]}),e.jsx("br",{}),e.jsxs("form",{className:"r",onSubmit:h=>{h.preventDefault(),s.trim()&&(a(/churn/i.test(s)?2:/mrr/i.test(s)?1:0),o([...i,s]),t?.(s),x(""))},children:[e.jsx("input",{style:{flex:1},placeholder:"Ask about revenue, MRR or churn",value:s,onChange:h=>x(h.target.value)}),e.jsx("button",{children:"↑"})]})]})}v("r",Object.freeze(Object.defineProperty({__proto__:null,default:X},Symbol.toStringTag,{value:"Module"})));function Y({children:t,...r}){return e.jsx("div",{className:"r",...r,children:t})}function A({children:t,n:r=2}){return e.jsx("div",{className:"g",style:{"--cols":r},children:t})}function U({v:t,color:r="#46aaff"}){return e.jsx("div",{style:{height:5,borderRadius:10,background:"#8883",overflow:"hidden"},children:e.jsx("div",{style:{background:r,width:t+"%",height:"100%",transition:"width .3s"}})})}function Q({children:t,color:r="#64baff"}){return e.jsx("span",{style:{fontSize:"0.86em",borderRadius:5,padding:"3px 6px",background:r+"20",color:r},children:t})}function J({onAction:t}){const[r,p]=l.useState(null),d=["Launch lead","Researcher","Writer","Release","Support lead","Ops","Designer"],a=["Plan launch","Compare pricing","Write copy","Merge checkout fix","Refund customer","Rotate credentials","Prepare assets"],[c,b]=l.useState(["Running","Running","Running","Needs you","Needs you","Failed","Done"]),n={"Needs you":"#dfab53",Running:"#51aaff",Failed:"#ef725a",Done:"#4acb8b"};function i(o){b(c.map((s,x)=>x===o?s==="Running"?"Done":"Running":s)),p(null),t?.(o)}return e.jsxs("div",{className:"ex-run-inspector",style:{width:"100%",maxWidth:970},children:[e.jsx("style",{children:`.ex-run-inspector{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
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
`}),e.jsx("b",{children:"✦　Launch the new pricing page by Friday"}),e.jsx("hr",{}),e.jsx(A,{n:6,children:["Duration","Cost","Tokens","Model calls","Tool calls","Limits"].map((o,s)=>e.jsxs("div",{children:[e.jsx("small",{children:o}),e.jsx("h3",{children:["1m 22s","$0.42","106k",5,14,1][s]})]},o))}),e.jsx("br",{}),[[0,5],[1,2,3]].map((o,s)=>e.jsxs(R.Fragment,{children:[!!s&&e.jsx("div",{style:{height:32,border:"1px solid #3798fa",margin:"0 17%",borderBottom:0}}),e.jsx(A,{n:o.length,children:o.map(x=>e.jsxs("div",{className:"box",children:[e.jsxs("button",{style:{width:"100%",justifyContent:"space-between"},onClick:()=>p(r===x?null:x),children:[d[x],e.jsx(Q,{color:n[c[x]],children:c[x]})]}),e.jsx("small",{children:a[x]}),e.jsx("hr",{}),["Load context","Inspect files","Prepare result"].map((h,m)=>e.jsxs(Y,{children:[e.jsx("small",{children:h}),e.jsx("div",{style:{width:"24%",marginLeft:"auto"},children:e.jsx(U,{v:32+m*22-x*3})}),m+2,".",x,"s"]},h)),r===x&&e.jsxs(e.Fragment,{children:[e.jsx("hr",{}),e.jsxs("code",{children:["Trace #0",x," · ",a[x]]}),e.jsx("button",{onClick:()=>i(x),children:"Continue"})]})]},x))})]},s))]})}v("c",Object.freeze(Object.defineProperty({__proto__:null,default:J},Symbol.toStringTag,{value:"Module"})));function C({children:t,...r}){return e.jsx("div",{className:"r",...r,children:t})}function Z({children:t,n:r=2}){return e.jsx("div",{className:"g",style:{"--cols":r},children:t})}function ee({children:t,color:r="#64baff"}){return e.jsx("span",{style:{fontSize:"0.86em",borderRadius:5,padding:"3px 6px",background:r+"20",color:r},children:t})}function re({onAction:t}){const[r,p]=l.useState(["Add the launch banner","Campaign messaging","Follow up with beta customers","Review homepage copy","Run event tests","Publish release notes","Stage checkout","Rework dashboard","Dark mode for dashboard","Audit forms"].map((g,f)=>({id:f,title:g,status:Math.floor(f/3),label:["Design","Billing","Web"][f%3]}))),[d,a]=l.useState(""),[c,b]=l.useState(""),[n,i]=l.useState(null),[o,s]=l.useState(!1),x=["Todo","In review","In progress","Done"],h=r.find(g=>g.id===n);function m(g,f){const u=r.map(k=>k.id===g?{...k,...f}:k);p(u),t?.(u)}return e.jsxs("div",{className:"ex-task-board",style:{width:"100%",maxWidth:980},children:[e.jsx("style",{children:`.ex-task-board{box-sizing:border-box;font:500 13px/1.48 Inter,system-ui,sans-serif;letter-spacing:-.015em;color:light-dark(#19191b,#ededee);--plate:light-dark(white,#1d1d1f);--dim:light-dark(#66666b,#a09fa5);--line:#8883;--wash:#8881;--blue:#48acff;container-type:inline-size}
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
`}),e.jsxs(C,{children:[e.jsx("b",{children:"Product / Sprint 12"}),e.jsx("input",{className:"push",placeholder:"Search tasks",value:d,onChange:g=>a(g.target.value)}),e.jsxs("select",{value:c,onChange:g=>b(g.target.value),children:[e.jsx("option",{value:"",children:"All labels"}),e.jsx("option",{children:"Design"}),e.jsx("option",{children:"Billing"}),e.jsx("option",{children:"Web"})]}),e.jsx("button",{"aria-pressed":o,onClick:()=>s(!o),children:"Compact"})]}),e.jsx("hr",{}),h&&e.jsx("div",{className:"box",children:e.jsxs(C,{children:[e.jsx("input",{style:{flex:1},value:h.title,"aria-label":"Task title",onChange:g=>m(n,{title:g.target.value})}),e.jsx("select",{value:h.status,onChange:g=>m(n,{status:+g.target.value}),children:x.map((g,f)=>e.jsx("option",{value:f,children:g},g))}),e.jsx("button",{onClick:()=>i(null),children:"Close"})]})}),e.jsx(Z,{n:4,children:x.map((g,f)=>e.jsxs("div",{className:"box",onDragOver:u=>u.preventDefault(),onDrop:u=>{u.preventDefault(),m(+u.dataTransfer.getData("text/plain"),{status:f})},children:[e.jsxs(C,{children:[e.jsx("b",{children:g}),e.jsx("button",{className:"push","aria-label":"Add to "+g,onClick:()=>{const u=Date.now();p([...r,{id:u,title:"New task",status:f,label:c||"Web"}]),a(""),i(u)},children:"＋"})]}),r.filter(u=>u.status===f&&(!c||u.label===c)&&u.title.toLowerCase().includes(d.toLowerCase())).map(u=>e.jsxs("button",{draggable:!0,onDragStart:k=>k.dataTransfer.setData("text/plain",String(u.id)),onClick:()=>i(u.id),style:{marginTop:10,padding:10,display:"block",width:"100%",textAlign:"left",overflowWrap:"anywhere"},children:[u.title,!o&&e.jsxs(e.Fragment,{children:[e.jsx("br",{}),e.jsxs("small",{children:["NW-",297+u.id%100," · Sep 24"]}),e.jsx("br",{}),e.jsx(ee,{children:u.label})]})]},u.id))]},g))})]})}v("t",Object.freeze(Object.defineProperty({__proto__:null,default:re},Symbol.toStringTag,{value:"Module"})))})}}));
