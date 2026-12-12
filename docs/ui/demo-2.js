System.register(["./runtime.js"],(function(Z,qr){"use strict";var d,t;return{setters:[Oe=>{d=Oe.r,t=Oe.j}],execute:(function(){function Oe({code:e,language:i,filename:c,showLineNumbers:l=!1,highlightLines:a,wrap:g=!1,maxHeight:f,copyable:p=!0,onCopy:h,className:o,style:x}){const v=typeof e=="string"?e:e==null?"":String(e),n=v.replace(/\r\n?/g,`
`).replace(/\n$/,""),_=ki(i),b=d.useMemo(()=>Ni(Si(n,_)),[n,_]),k=d.useMemo(()=>new Set(Array.isArray(a)?a:[]),[a]),M=c||yi(i),T=d.useRef(null),[D,P]=d.useState(!1),[C,z]=d.useState(!1);d.useLayoutEffect(()=>{const s=T.current;if(!s)return;const m=()=>P(s.scrollWidth>s.clientWidth+1||s.scrollHeight>s.clientHeight+1);m();const $=new ResizeObserver(m);return $.observe(s),s.firstElementChild&&$.observe(s.firstElementChild),()=>$.disconnect()},[n,g,f,l]),d.useEffect(()=>{if(!C)return;const s=window.setTimeout(()=>z(!1),1400);return()=>window.clearTimeout(s)},[C]);const L=()=>$i(v).then(s=>{s&&(z(!0),h?.(v))}),j=!!M||p,R=String(b.length).length;return t.jsxs("figure",{className:["ui-codec",o].filter(Boolean).join(" "),"data-wrap":g||void 0,"data-numbers":l||void 0,style:{...x,"--ui-codec-digits":R},children:[t.jsx("style",{href:"ui-code-block-clean",precedence:"default",children:Ci}),j&&t.jsxs("figcaption",{className:"ui-codec__head",children:[t.jsx("span",{className:"ui-codec__label",dir:"auto",title:M||void 0,children:M}),p&&t.jsxs("button",{type:"button",className:"ui-codec__copy","data-copied":C||void 0,"aria-label":C?"Copied":"Copy code",title:C?"Copied":"Copy code",onClick:L,children:[t.jsxs("svg",{className:"ui-codec__copy-icon",viewBox:"0 0 16 16","aria-hidden":"true",children:[t.jsx("rect",{x:"5.5",y:"5.5",width:"8.5",height:"8.5",rx:"2"}),t.jsx("path",{d:"M10.5 3.75v-.25A1.5 1.5 0 0 0 9 2H3.5A1.5 1.5 0 0 0 2 3.5V9a1.5 1.5 0 0 0 1.5 1.5h.25"})]}),t.jsx("svg",{className:"ui-codec__copy-done",viewBox:"0 0 16 16","aria-hidden":"true",children:t.jsx("path",{d:"M3.5 8.4 6.6 11.3 12.5 4.9"})})]})]}),p&&t.jsx("span",{className:"ui-codec__sr",role:"status",children:C?"Copied":""}),t.jsx("div",{ref:T,className:"ui-codec__scroll",style:f!=null?{maxHeight:f}:void 0,tabIndex:D?0:void 0,role:D?"region":void 0,"aria-label":D?`${M||"Code"}, code`:void 0,children:t.jsx("pre",{className:"ui-codec__pre",dir:"ltr",children:t.jsx("code",{className:"ui-codec__code",children:b.map((s,m)=>t.jsxs("span",{className:"ui-codec__line","data-marked":k.has(m+1)||void 0,children:[l&&t.jsx("span",{className:"ui-codec__ln","aria-hidden":"true",children:m+1}),t.jsx("span",{className:"ui-codec__text",children:s.map(([$,r],u)=>$?t.jsx("span",{className:`ui-codec__t-${$}`,children:r},u):r)})]},m))})})})]})}const _i={ts:"js",tsx:"js",typescript:"js",js:"js",jsx:"js",javascript:"js",mjs:"js",cjs:"js",json:"json",jsonc:"json",bash:"bash",sh:"bash",shell:"bash",zsh:"bash",console:"bash",python:"python",py:"python"},wi={ts:"TypeScript",typescript:"TypeScript",tsx:"TSX",js:"JavaScript",javascript:"JavaScript",jsx:"JSX",mjs:"JavaScript",cjs:"JavaScript",json:"JSON",jsonc:"JSON",bash:"Bash",sh:"Shell",shell:"Shell",zsh:"Zsh",console:"Terminal",python:"Python",py:"Python"},ki=e=>e?_i[e.toLowerCase()]??null:null,yi=e=>e?wi[e.toLowerCase()]??e:"",Xe="(?![\\s\\S])",Ct=`\\/\\*[\\s\\S]*?(?:\\*\\/|${Xe})`,ji={js:[["com",`\\/\\/[^\\n]*|${Ct}`],["str","\"(?:[^\"\\\\\\n]|\\\\.)*\"?|'(?:[^'\\\\\\n]|\\\\.)*'?|`(?:[^`\\\\]|\\\\[\\s\\S])*`?"],["num","\\b0[xXbBoO][\\da-fA-F_]+n?\\b|\\b\\d[\\d_]*(?:\\.\\d+)?(?:[eE][+-]?\\d+)?n?\\b"],["lit","\\b(?:true|false|null|undefined|NaN|Infinity)\\b"],["kw","\\b(?:abstract|as|async|await|break|case|catch|class|const|continue|debugger|declare|default|delete|do|else|enum|export|extends|finally|for|from|function|if|implements|import|in|instanceof|interface|keyof|let|new|of|private|protected|public|readonly|return|satisfies|static|super|switch|this|throw|try|type|typeof|var|void|while|with|yield)\\b"],["fn","(?<![\\w$])[A-Za-z_$][\\w$]*(?=\\s*\\()"]],json:[["com",`\\/\\/[^\\n]*|${Ct}`],["key",'"(?:[^"\\\\\\n]|\\\\.)*"(?=\\s*:)'],["str",'"(?:[^"\\\\\\n]|\\\\.)*"?'],["num","-?\\b\\d+(?:\\.\\d+)?(?:[eE][+-]?\\d+)?\\b"],["lit","\\b(?:true|false|null)\\b"]],bash:[["com","(?<![^\\s;|&(])#[^\\n]*"],["str",`"(?:[^"\\\\]|\\\\[\\s\\S])*"?|'[^']*'?`],["var","\\$\\{[^}\\n]*\\}?|\\$[A-Za-z_]\\w*|\\$[0-9@#?*$!-]"],["kw","\\b(?:if|then|else|elif|fi|for|in|do|done|while|until|case|esac|function|return|export|local|readonly|unset|exit)\\b"],["fn","(?<=^[ \\t]*|[|;&(][ \\t]*)[A-Za-z_.\\/~][\\w.\\/~+-]*(?![\\w=])"]],python:[["com","#[^\\n]*"],["str",`(?:\\b[rRbBuUfF]{1,2})?(?:"""[\\s\\S]*?(?:"""|${Xe})|'''[\\s\\S]*?(?:'''|${Xe})|"(?:[^"\\\\\\n]|\\\\.)*"?|'(?:[^'\\\\\\n]|\\\\.)*'?)`],["fn","@[A-Za-z_][\\w.]*"],["num","\\b0[xXoObB][\\da-fA-F_]+\\b|\\b\\d[\\d_]*(?:\\.\\d+)?(?:[eE][+-]?\\d+)?j?\\b"],["lit","\\b(?:True|False|None|self|cls)\\b"],["kw","\\b(?:and|as|assert|async|await|break|case|class|continue|def|del|elif|else|except|finally|for|from|global|if|import|in|is|lambda|match|nonlocal|not|or|pass|raise|return|try|while|with|yield)\\b"],["fn","\\b[A-Za-z_]\\w*(?=\\s*\\()"]]},Mt=new Map;function Ei(e){let i=Mt.get(e);if(!i){const c=ji[e];i={re:new RegExp(c.map(([,l])=>`(${l})`).join("|"),"gm"),kinds:c.map(([l])=>l)},Mt.set(e,i)}return i}function Si(e,i){if(!i||!e)return[[null,e]];const{re:c,kinds:l}=Ei(i);c.lastIndex=0;const a=[];let g=0,f;for(;f=c.exec(e);){if(!f[0]){c.lastIndex++;continue}f.index>g&&a.push([null,e.slice(g,f.index)]);const p=f.findIndex((h,o)=>o>0&&h!==void 0);a.push([l[p-1]??null,f[0]]),g=f.index+f[0].length}return g<e.length&&a.push([null,e.slice(g)]),a}function Ni(e){const i=[[]];for(const[c,l]of e)l.split(`
`).forEach((a,g)=>{g&&i.push([]),a&&i[i.length-1].push([c,a])});return i}async function $i(e){try{return await navigator.clipboard.writeText(e),!0}catch{const i=document.createElement("textarea");i.value=e,i.setAttribute("readonly",""),i.style.cssText="position:fixed;opacity:0;pointer-events:none",document.body.appendChild(i),i.select();let c=!1;try{c=document.execCommand("copy")}catch{c=!1}return i.remove(),c}}const Ci=`
/* Colors as variables – override them on .ui-codec (see Theming in the docs) */
.ui-codec {
  --ui-codec-bg: #fafafa;
  --ui-codec-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-codec-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-codec-muted: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-codec-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.27));
  --ui-codec-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-codec-wash: rgba(0, 0, 0, 0.04);
  --ui-codec-mark: rgba(0, 96, 226, 0.06);
  --ui-codec-mark-edge: rgba(0, 96, 226, 0.5);
  --ui-codec-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-codec-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  --ui-codec-mono: var(--aui-font-mono, ui-monospace, "SF Mono", SFMono-Regular, Menlo, Consolas, monospace);
  /* Tokens */
  --ui-codec-com: rgba(0, 0, 0, 0.42);
  --ui-codec-str: #0b8576;
  --ui-codec-kw: #8a35d6;
  --ui-codec-num: #b25e00;
  --ui-codec-lit: #b25e00;
  --ui-codec-fn: #1f63c9;
  --ui-codec-key: rgba(0, 0, 0, 0.88);
  --ui-codec-var: #1f63c9;

  box-sizing: border-box;
  position: relative;
  display: flex;
  flex-direction: column;
  min-width: 0;
  margin: 0;
  overflow: hidden;
  border-radius: var(--aui-radius-lg, 10px);
  background: var(--ui-codec-bg);
  box-shadow: 0 0 0 0.5px var(--ui-codec-line);
  color: var(--ui-codec-ink);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  -webkit-font-smoothing: antialiased;
}
.ui-codec *, .ui-codec *::before, .ui-codec *::after { box-sizing: border-box; }

/* Header: the name on the left, copy on the right – 36px, the button as far from the right edge as from the top */
.ui-codec__head {
  position: relative;
  display: flex;
  flex: none;
  align-items: center;
  gap: 8px;
  height: 36px;
  padding: 0 6px 0 14px;
  box-shadow: inset 0 -0.5px 0 var(--ui-codec-line);
}
.ui-codec__label {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  font-size: 12px;
  line-height: 16px;
  font-weight: 500;
  color: var(--ui-codec-muted);
  white-space: nowrap;
  text-overflow: ellipsis;
}
.ui-codec__sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

/* Copy: a quiet ghost button; the copy glyph blurs into a check */
.ui-codec__copy {
  all: unset;
  position: relative;
  display: grid;
  flex: none;
  place-items: center;
  width: 24px;
  height: 24px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  color: var(--ui-codec-icon);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 140ms ease, color 140ms ease;
}
.ui-codec__copy svg {
  position: absolute;
  width: 15px;
  height: 15px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.4;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: opacity 200ms ease, transform 320ms var(--ui-codec-ease), filter 200ms ease;
}
.ui-codec__copy-icon rect { fill: currentColor; stroke: none; }
.ui-codec__copy .ui-codec__copy-done { opacity: 0; transform: scale(0.6); filter: blur(2px); stroke-width: 1.7; }
.ui-codec__copy[data-copied] { color: var(--ui-codec-ink); }
.ui-codec__copy[data-copied] .ui-codec__copy-icon { opacity: 0; transform: scale(0.6); filter: blur(2px); }
.ui-codec__copy[data-copied] .ui-codec__copy-done { opacity: 1; transform: none; filter: none; }
.ui-codec__copy:focus-visible { outline: 2px solid var(--ui-codec-focus); outline-offset: 2px; }
@media (hover: hover) {
  .ui-codec__copy:hover { background: var(--ui-codec-wash); color: var(--ui-codec-ink); }
}

/* The code: scrolls sideways (or wraps) and, past maxHeight, down – never wider than its container */
.ui-codec__scroll {
  position: relative;
  flex: 1 1 auto;
  min-width: 0;
  min-height: 0;
  overflow: auto;
  overscroll-behavior-x: contain;
  scrollbar-width: thin;
  scrollbar-color: rgba(0, 0, 0, 0.16) transparent;
}
.ui-codec__scroll:focus-visible { outline: 2px solid var(--ui-codec-focus); outline-offset: -2px; }
.ui-codec__pre {
  margin: 0;
  padding: 10px 0;
  font-family: var(--ui-codec-mono);
  font-size: 12px;
  line-height: 20px;
  color: var(--ui-codec-ink);
  tab-size: 2;
  text-align: left;
}
.ui-codec__code { display: block; width: max-content; min-width: 100%; font: inherit; }
.ui-codec[data-wrap] .ui-codec__code { width: auto; }

.ui-codec__line { display: flex; min-height: 20px; padding: 0 14px; }
.ui-codec__text { flex: 1 0 auto; white-space: pre; }
.ui-codec[data-wrap] .ui-codec__text { flex: 1 1 auto; min-width: 0; white-space: pre-wrap; overflow-wrap: anywhere; }
.ui-codec__line[data-marked] { background: var(--ui-codec-mark); box-shadow: inset 2px 0 0 var(--ui-codec-mark-edge); }

/* Line numbers stay in place while long lines scroll sideways */
.ui-codec[data-numbers] .ui-codec__line { padding-left: 0; }
.ui-codec__ln {
  position: sticky;
  left: 0;
  z-index: 1;
  flex: none;
  min-width: calc(var(--ui-codec-digits, 2) * 1ch + 30px);
  padding: 0 14px 0 16px;
  background: var(--ui-codec-bg);
  color: var(--ui-codec-faint);
  text-align: right;
  font-variant-numeric: tabular-nums;
  -webkit-user-select: none;
  user-select: none;
}
.ui-codec__line[data-marked] .ui-codec__ln {
  background: linear-gradient(var(--ui-codec-mark), var(--ui-codec-mark)), var(--ui-codec-bg);
  box-shadow: inset 2px 0 0 var(--ui-codec-mark-edge);
  color: var(--ui-codec-muted);
}

.ui-codec__t-com { color: var(--ui-codec-com); }
.ui-codec__t-str { color: var(--ui-codec-str); }
.ui-codec__t-kw { color: var(--ui-codec-kw); }
.ui-codec__t-num { color: var(--ui-codec-num); }
.ui-codec__t-lit { color: var(--ui-codec-lit); }
.ui-codec__t-fn { color: var(--ui-codec-fn); }
.ui-codec__t-key { color: var(--ui-codec-key); }
.ui-codec__t-var { color: var(--ui-codec-var); }

/* Touch screens: a bigger hit area around the copy button, the look stays */
@media (pointer: coarse) {
  .ui-codec__copy::after { content: ""; position: absolute; inset: -6px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-codec__copy, .ui-codec__copy svg { transition: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-codec {
  --ui-codec-bg: #1c1c1e;
  --ui-codec-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-codec-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-codec-muted: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-codec-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.28));
  --ui-codec-icon: var(--aui-muted, rgba(255, 255, 255, 0.5));
  --ui-codec-wash: rgba(255, 255, 255, 0.06);
  --ui-codec-mark: rgba(77, 141, 255, 0.1);
  --ui-codec-mark-edge: rgba(77, 141, 255, 0.6);
  --ui-codec-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  --ui-codec-com: rgba(255, 255, 255, 0.38);
  --ui-codec-str: #4fc3b4;
  --ui-codec-kw: #cfaef5;
  --ui-codec-num: #f2a15c;
  --ui-codec-lit: #f2a15c;
  --ui-codec-fn: #7cb4ff;
  --ui-codec-key: rgba(255, 255, 255, 0.9);
  --ui-codec-var: #7cb4ff;
}
:where(.dark, [data-theme="dark"]) .ui-codec__scroll { scrollbar-color: rgba(255, 255, 255, 0.18) transparent; }
`;Z("c",Object.freeze(Object.defineProperty({__proto__:null,CodeBlock:Oe},Symbol.toStringTag,{value:"Module"})));function Mi({code:e,language:i,filename:c,showLineNumbers:l=!1,highlightLines:a,wrap:g=!1,maxHeight:f,copyable:p=!0,onCopy:h,className:o,style:x}){const v=typeof e=="string"?e:e==null?"":String(e),n=v.replace(/\r\n?/g,`
`).replace(/\n$/,""),_=Di(i),b=d.useMemo(()=>Pi(Ai(n,_)),[n,_]),k=d.useMemo(()=>new Set(Array.isArray(a)?a:[]),[a]),M=c||Li(i),T=d.useRef(null),[D,P]=d.useState(!1),[C,z]=d.useState(!1);d.useLayoutEffect(()=>{const s=T.current;if(!s)return;const m=()=>P(s.scrollWidth>s.clientWidth+1||s.scrollHeight>s.clientHeight+1);m();const $=new ResizeObserver(m);return $.observe(s),s.firstElementChild&&$.observe(s.firstElementChild),()=>$.disconnect()},[n,g,f,l]),d.useEffect(()=>{if(!C)return;const s=window.setTimeout(()=>z(!1),1400);return()=>window.clearTimeout(s)},[C]);const L=()=>Oi(v).then(s=>{s&&(z(!0),h?.(v))}),j=!!M||p,R=String(b.length).length;return t.jsxs("figure",{className:["ui-code",o].filter(Boolean).join(" "),"data-wrap":g||void 0,"data-numbers":l||void 0,style:{...x,"--ui-code-digits":R},children:[t.jsx("style",{href:"ui-code-block",precedence:"default",children:Bi}),j&&t.jsxs("figcaption",{className:"ui-code__head",children:[t.jsx("span",{className:"ui-code__label",dir:"auto",title:M||void 0,children:M}),p&&t.jsxs("button",{type:"button",className:"ui-code__copy","data-copied":C||void 0,"aria-label":C?"Copied":"Copy code",title:C?"Copied":"Copy code",onClick:L,children:[t.jsxs("svg",{className:"ui-code__copy-icon",viewBox:"0 0 16 16","aria-hidden":"true",children:[t.jsx("rect",{x:"5.5",y:"5.5",width:"8.5",height:"8.5",rx:"2"}),t.jsx("path",{d:"M10.5 3.75v-.25A1.5 1.5 0 0 0 9 2H3.5A1.5 1.5 0 0 0 2 3.5V9a1.5 1.5 0 0 0 1.5 1.5h.25"})]}),t.jsx("svg",{className:"ui-code__copy-done",viewBox:"0 0 16 16","aria-hidden":"true",children:t.jsx("path",{d:"M3.5 8.4 6.6 11.3 12.5 4.9"})})]})]}),p&&t.jsx("span",{className:"ui-code__sr",role:"status",children:C?"Copied":""}),t.jsx("div",{ref:T,className:"ui-code__scroll",style:f!=null?{maxHeight:f}:void 0,tabIndex:D?0:void 0,role:D?"region":void 0,"aria-label":D?`${M||"Code"}, code`:void 0,children:t.jsx("pre",{className:"ui-code__pre",dir:"ltr",children:t.jsx("code",{className:"ui-code__code",children:b.map((s,m)=>t.jsxs("span",{className:"ui-code__line","data-marked":k.has(m+1)||void 0,children:[l&&t.jsx("span",{className:"ui-code__ln","aria-hidden":"true",children:m+1}),t.jsx("span",{className:"ui-code__text",children:s.map(([$,r],u)=>$?t.jsx("span",{className:`ui-code__t-${$}`,children:r},u):r)})]},m))})})})]})}const Ti={ts:"js",tsx:"js",typescript:"js",js:"js",jsx:"js",javascript:"js",mjs:"js",cjs:"js",json:"json",jsonc:"json",bash:"bash",sh:"bash",shell:"bash",zsh:"bash",console:"bash",python:"python",py:"python"},zi={ts:"TypeScript",typescript:"TypeScript",tsx:"TSX",js:"JavaScript",javascript:"JavaScript",jsx:"JSX",mjs:"JavaScript",cjs:"JavaScript",json:"JSON",jsonc:"JSON",bash:"Bash",sh:"Shell",shell:"Shell",zsh:"Zsh",console:"Terminal",python:"Python",py:"Python"},Di=e=>e?Ti[e.toLowerCase()]??null:null,Li=e=>e?zi[e.toLowerCase()]??e:"",Ge="(?![\\s\\S])",Tt=`\\/\\*[\\s\\S]*?(?:\\*\\/|${Ge})`,Ri={js:[["com",`\\/\\/[^\\n]*|${Tt}`],["str","\"(?:[^\"\\\\\\n]|\\\\.)*\"?|'(?:[^'\\\\\\n]|\\\\.)*'?|`(?:[^`\\\\]|\\\\[\\s\\S])*`?"],["num","\\b0[xXbBoO][\\da-fA-F_]+n?\\b|\\b\\d[\\d_]*(?:\\.\\d+)?(?:[eE][+-]?\\d+)?n?\\b"],["lit","\\b(?:true|false|null|undefined|NaN|Infinity)\\b"],["kw","\\b(?:abstract|as|async|await|break|case|catch|class|const|continue|debugger|declare|default|delete|do|else|enum|export|extends|finally|for|from|function|if|implements|import|in|instanceof|interface|keyof|let|new|of|private|protected|public|readonly|return|satisfies|static|super|switch|this|throw|try|type|typeof|var|void|while|with|yield)\\b"],["fn","(?<![\\w$])[A-Za-z_$][\\w$]*(?=\\s*\\()"]],json:[["com",`\\/\\/[^\\n]*|${Tt}`],["key",'"(?:[^"\\\\\\n]|\\\\.)*"(?=\\s*:)'],["str",'"(?:[^"\\\\\\n]|\\\\.)*"?'],["num","-?\\b\\d+(?:\\.\\d+)?(?:[eE][+-]?\\d+)?\\b"],["lit","\\b(?:true|false|null)\\b"]],bash:[["com","(?<![^\\s;|&(])#[^\\n]*"],["str",`"(?:[^"\\\\]|\\\\[\\s\\S])*"?|'[^']*'?`],["var","\\$\\{[^}\\n]*\\}?|\\$[A-Za-z_]\\w*|\\$[0-9@#?*$!-]"],["kw","\\b(?:if|then|else|elif|fi|for|in|do|done|while|until|case|esac|function|return|export|local|readonly|unset|exit)\\b"],["fn","(?<=^[ \\t]*|[|;&(][ \\t]*)[A-Za-z_.\\/~][\\w.\\/~+-]*(?![\\w=])"]],python:[["com","#[^\\n]*"],["str",`(?:\\b[rRbBuUfF]{1,2})?(?:"""[\\s\\S]*?(?:"""|${Ge})|'''[\\s\\S]*?(?:'''|${Ge})|"(?:[^"\\\\\\n]|\\\\.)*"?|'(?:[^'\\\\\\n]|\\\\.)*'?)`],["fn","@[A-Za-z_][\\w.]*"],["num","\\b0[xXoObB][\\da-fA-F_]+\\b|\\b\\d[\\d_]*(?:\\.\\d+)?(?:[eE][+-]?\\d+)?j?\\b"],["lit","\\b(?:True|False|None|self|cls)\\b"],["kw","\\b(?:and|as|assert|async|await|break|case|class|continue|def|del|elif|else|except|finally|for|from|global|if|import|in|is|lambda|match|nonlocal|not|or|pass|raise|return|try|while|with|yield)\\b"],["fn","\\b[A-Za-z_]\\w*(?=\\s*\\()"]]},zt=new Map;function Ii(e){let i=zt.get(e);if(!i){const c=Ri[e];i={re:new RegExp(c.map(([,l])=>`(${l})`).join("|"),"gm"),kinds:c.map(([l])=>l)},zt.set(e,i)}return i}function Ai(e,i){if(!i||!e)return[[null,e]];const{re:c,kinds:l}=Ii(i);c.lastIndex=0;const a=[];let g=0,f;for(;f=c.exec(e);){if(!f[0]){c.lastIndex++;continue}f.index>g&&a.push([null,e.slice(g,f.index)]);const p=f.findIndex((h,o)=>o>0&&h!==void 0);a.push([l[p-1]??null,f[0]]),g=f.index+f[0].length}return g<e.length&&a.push([null,e.slice(g)]),a}function Pi(e){const i=[[]];for(const[c,l]of e)l.split(`
`).forEach((a,g)=>{g&&i.push([]),a&&i[i.length-1].push([c,a])});return i}async function Oi(e){try{return await navigator.clipboard.writeText(e),!0}catch{const i=document.createElement("textarea");i.value=e,i.setAttribute("readonly",""),i.style.cssText="position:fixed;opacity:0;pointer-events:none",document.body.appendChild(i),i.select();let c=!1;try{c=document.execCommand("copy")}catch{c=!1}return i.remove(),c}}const Bi=`
/* Colors as variables – override them on .ui-code (see Theming in the docs) */
.ui-code {
  --ui-code-tray: var(--aui-subtle, #f4f4f4);
  --ui-code-bg: var(--aui-surface, #ffffff);
  --ui-code-line: var(--aui-border, #e7e7e7);
  --ui-code-ink: var(--aui-ink, #171717);
  --ui-code-muted: var(--aui-muted, #737373);
  --ui-code-faint: #b4b4b4;
  --ui-code-icon: var(--aui-muted, #8a8a8a);
  --ui-code-wash: rgba(0, 0, 0, 0.05);
  --ui-code-mark: rgba(0, 96, 226, 0.06);
  --ui-code-mark-edge: rgba(0, 96, 226, 0.5);
  --ui-code-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-code-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  --ui-code-mono: var(--aui-font-mono, ui-monospace, "SF Mono", SFMono-Regular, Menlo, Consolas, monospace);
  --ui-code-r: calc(var(--aui-radius, 10px) + 2px);
  --ui-code-pad: 3px;
  /* Tokens */
  --ui-code-com: #9a9a9a;
  --ui-code-str: #0b8576;
  --ui-code-kw: #8a35d6;
  --ui-code-num: #b25e00;
  --ui-code-lit: #b25e00;
  --ui-code-fn: #1f63c9;
  --ui-code-key: #171717;
  --ui-code-var: #1f63c9;

  box-sizing: border-box;
  position: relative;
  display: flex;
  flex-direction: column;
  min-width: 0;
  margin: 0;
  padding: var(--ui-code-pad);
  border-radius: var(--ui-code-r);
  background: var(--ui-code-tray);
  color: var(--ui-code-ink);
  font-family: var(--aui-font, "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13.5px;
  line-height: 20px;
  -webkit-font-smoothing: antialiased;
}
.ui-code *, .ui-code *::before, .ui-code *::after { box-sizing: border-box; }

/* Header on the tray: the name on the left, copy on the right – the button as far from the right edge as from the top */
.ui-code__head {
  display: flex;
  flex: none;
  align-items: center;
  gap: 8px;
  height: 32px;
  padding: 0 3px 0 13px;
}
.ui-code__label {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  font-size: 12.5px;
  line-height: 16px;
  font-weight: 500;
  color: var(--ui-code-muted);
  white-space: nowrap;
  text-overflow: ellipsis;
}
.ui-code__sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

/* Copy: a ghost button on the tray; the copy glyph blurs into a check */
.ui-code__copy {
  all: unset;
  position: relative;
  display: grid;
  flex: none;
  place-items: center;
  width: 26px;
  height: 26px;
  border-radius: calc(var(--ui-code-r) - 5px);
  color: var(--ui-code-icon);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 160ms ease, color 160ms ease;
}
.ui-code__copy svg {
  position: absolute;
  width: 15px;
  height: 15px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.4;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: opacity 200ms ease, transform 320ms var(--ui-code-ease), filter 200ms ease;
}
.ui-code__copy-icon rect { fill: none; stroke: currentColor; }
.ui-code__copy .ui-code__copy-done { opacity: 0; transform: scale(0.6); filter: blur(2px); stroke-width: 1.7; }
.ui-code__copy[data-copied] { color: var(--ui-code-ink); }
.ui-code__copy[data-copied] .ui-code__copy-icon { opacity: 0; transform: scale(0.6); filter: blur(2px); }
.ui-code__copy[data-copied] .ui-code__copy-done { opacity: 1; transform: none; filter: none; }
.ui-code__copy:focus-visible { outline: 2px solid var(--ui-code-focus); outline-offset: 2px; }
@media (hover: hover) {
  .ui-code__copy:hover { background: var(--ui-code-wash); color: var(--ui-code-ink); }
}

/* The white card with the code: scrolls sideways (or wraps) and, past maxHeight, down – never wider than its container */
.ui-code__scroll {
  position: relative;
  flex: 1 1 auto;
  min-width: 0;
  min-height: 0;
  overflow: auto;
  overscroll-behavior-x: contain;
  border-radius: calc(var(--ui-code-r) - var(--ui-code-pad));
  background: var(--ui-code-bg);
  box-shadow: 0 0 0 1px var(--ui-code-line), 0 1px 2px rgba(0, 0, 0, 0.04);
  scrollbar-width: thin;
  scrollbar-color: rgba(0, 0, 0, 0.18) transparent;
}
.ui-code__scroll:focus-visible { outline: 2px solid var(--ui-code-focus); outline-offset: -2px; }
.ui-code__pre {
  margin: 0;
  padding: 12px 0;
  font-family: var(--ui-code-mono);
  font-size: 12.5px;
  line-height: 20px;
  color: var(--ui-code-ink);
  tab-size: 2;
  text-align: left;
}
.ui-code__code { display: block; width: max-content; min-width: 100%; font: inherit; }
.ui-code[data-wrap] .ui-code__code { width: auto; }

.ui-code__line { display: flex; min-height: 20px; padding: 0 16px; }
.ui-code__text { flex: 1 0 auto; white-space: pre; }
.ui-code[data-wrap] .ui-code__text { flex: 1 1 auto; min-width: 0; white-space: pre-wrap; overflow-wrap: anywhere; }
.ui-code__line[data-marked] { background: var(--ui-code-mark); box-shadow: inset 2px 0 0 var(--ui-code-mark-edge); }

/* Line numbers stay in place while long lines scroll sideways */
.ui-code[data-numbers] .ui-code__line { padding-left: 0; }
.ui-code__ln {
  position: sticky;
  left: 0;
  z-index: 1;
  flex: none;
  min-width: calc(var(--ui-code-digits, 2) * 1ch + 32px);
  padding: 0 14px 0 18px;
  background: var(--ui-code-bg);
  color: var(--ui-code-faint);
  text-align: right;
  font-variant-numeric: tabular-nums;
  -webkit-user-select: none;
  user-select: none;
}
.ui-code__line[data-marked] .ui-code__ln {
  background: linear-gradient(var(--ui-code-mark), var(--ui-code-mark)), var(--ui-code-bg);
  box-shadow: inset 2px 0 0 var(--ui-code-mark-edge);
  color: var(--ui-code-muted);
}

.ui-code__t-com { color: var(--ui-code-com); }
.ui-code__t-str { color: var(--ui-code-str); }
.ui-code__t-kw { color: var(--ui-code-kw); }
.ui-code__t-num { color: var(--ui-code-num); }
.ui-code__t-lit { color: var(--ui-code-lit); }
.ui-code__t-fn { color: var(--ui-code-fn); }
.ui-code__t-key { color: var(--ui-code-key); }
.ui-code__t-var { color: var(--ui-code-var); }

/* Touch screens: a bigger hit area around the copy button, the look stays */
@media (pointer: coarse) {
  .ui-code__copy::after { content: ""; position: absolute; inset: -5px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-code__copy, .ui-code__copy svg { transition: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-code {
  --ui-code-tray: var(--aui-subtle, #1d1d20);
  --ui-code-bg: var(--aui-surface, #161618);
  --ui-code-line: var(--aui-border, rgba(255, 255, 255, 0.1));
  --ui-code-ink: var(--aui-ink, #ededed);
  --ui-code-muted: var(--aui-muted, #8b8b92);
  --ui-code-faint: #55555b;
  --ui-code-icon: var(--aui-muted, #8b8b92);
  --ui-code-wash: rgba(255, 255, 255, 0.07);
  --ui-code-mark: rgba(77, 141, 255, 0.1);
  --ui-code-mark-edge: rgba(77, 141, 255, 0.6);
  --ui-code-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  --ui-code-com: #6e6e75;
  --ui-code-str: var(--aui-teal, #4fc3b4);
  --ui-code-kw: #cfaef5;
  --ui-code-num: var(--aui-orange, #f2a15c);
  --ui-code-lit: var(--aui-orange, #f2a15c);
  --ui-code-fn: #7cb4ff;
  --ui-code-key: #ededed;
  --ui-code-var: #7cb4ff;
}
:where(.dark, [data-theme="dark"]) .ui-code__scroll { box-shadow: 0 0 0 1px var(--ui-code-line); scrollbar-color: rgba(255, 255, 255, 0.2) transparent; }
`;Z("a",Object.freeze(Object.defineProperty({__proto__:null,CodeBlock:Mi},Symbol.toStringTag,{value:"Module"})));const Ze="#0190fe";function Fi({value:e,defaultValue:i,onValueChange:c,alpha:l,presets:a,open:g,defaultOpen:f=!1,onOpenChange:p,label:h="Color",showValue:o=!0,size:x="md",side:v="bottom",align:n="start",name:_,className:b,disabled:k,ref:M,onClick:T,...D}){const[P,C]=Qe(e,i??Ze,c),[z,L]=Qe(g,f,p),j=d.useId(),R=d.useRef(null),s=d.useRef(null),m=d.useRef(null),$=d.useRef(L);$.current=L;const r=d.useRef(!z);z||(r.current=!0);const u=ce(P),E=u?se(u,!1).toUpperCase():P,I=u&&l&&u.a<1?`${Math.round(u.a*100)}%`:null,O=N=>!!N&&(!!m.current?.contains(N)||!!R.current?.contains(N));return d.useLayoutEffect(()=>{const N=m.current;if(!z||!N)return;"showPopover"in N&&!N.matches(":popover-open")&&N.showPopover();const w=()=>{s.current&&Wi(N,s.current.getBoundingClientRect(),v,n)};w(),window.addEventListener("resize",w),window.addEventListener("scroll",w,!0);const S=typeof ResizeObserver>"u"?null:new ResizeObserver(w);return S?.observe(N),()=>{window.removeEventListener("resize",w),window.removeEventListener("scroll",w,!0),S?.disconnect(),"hidePopover"in N&&N.isConnected&&N.matches(":popover-open")&&N.hidePopover()}},[z,v,n]),d.useEffect(()=>{const N=m.current;if(!z||!N)return;r.current&&!N.contains(document.activeElement)&&N.querySelector("[role=slider]")?.focus({preventScroll:!0}),r.current=!1;const w=()=>$.current(!1);let S=N.contains(document.activeElement);const H=()=>S=!0,Y=A=>S=!!A.relatedTarget&&N.contains(A.relatedTarget);N.addEventListener("focusin",H),N.addEventListener("focusout",Y);const X=A=>{O(A.target)||w()},W=A=>{if(A.key!=="Escape"||A.defaultPrevented)return;A.preventDefault(),A.stopPropagation();const V=O(document.activeElement);w(),V&&s.current?.focus({preventScroll:!0})},G=A=>{const V=A.relatedTarget;O(A.target)&&V&&!O(V)&&w()};return document.addEventListener("pointerdown",X,!0),window.addEventListener("keydown",W,!0),document.addEventListener("focusout",G),()=>{document.removeEventListener("pointerdown",X,!0),window.removeEventListener("keydown",W,!0),document.removeEventListener("focusout",G),N.removeEventListener("focusin",H),N.removeEventListener("focusout",Y);const A=s.current;S&&window.setTimeout(()=>{const V=document.activeElement;A?.isConnected&&(!V||V===document.body)&&A.focus({preventScroll:!0})})}},[z]),t.jsxs("span",{ref:R,className:["ui-clpc",b].filter(Boolean).join(" "),"data-size":x==="sm"?"sm":"md",children:[t.jsx("style",{href:"ui-color-picker-clean",precedence:"default",children:Rt}),t.jsxs("button",{...D,ref:N=>{s.current=N,typeof M=="function"?M(N):M&&(M.current=N)},type:"button",className:"ui-clpc__trigger","data-bare":!o||void 0,disabled:k,"aria-haspopup":"dialog","aria-expanded":z,"aria-controls":z?`${j}-card`:void 0,onClick:N=>{T?.(N),N.defaultPrevented||L(!z)},children:[t.jsx("span",{className:"ui-clpc__swatch",style:{"--ui-clpc-c":u?et(u):P},"aria-hidden":"true"}),t.jsxs("span",{className:o?"ui-clpc__value":"ui-clpc__sr",children:[t.jsxs("span",{className:"ui-clpc__sr",children:[h,": "]}),E,I&&t.jsxs("span",{className:"ui-clpc__alpha",children:[" ",I]})]})]}),_&&t.jsx("input",{type:"hidden",name:_,value:u?se(u,!!l):P}),z&&t.jsx("div",{ref:m,id:`${j}-card`,className:"ui-clpc__pop",role:"dialog","aria-label":h,popover:"manual","data-side":v,"data-align":n,children:t.jsx(Dt,{value:P,onChange:C,alpha:l,presets:a})})]})}function Hi({value:e,defaultValue:i,onValueChange:c,alpha:l,presets:a,className:g,...f}){const[p,h]=Qe(e,i??Ze,c);return t.jsxs("div",{...f,className:["ui-clpc","ui-clpc--inline",g].filter(Boolean).join(" "),children:[t.jsx("style",{href:"ui-color-picker-clean",precedence:"default",children:Rt}),t.jsx(Dt,{value:p,onChange:h,alpha:l,presets:a})]})}function Dt({value:e,onChange:i,alpha:c,presets:l}){const[a,g]=d.useState(()=>Fe(ce(e)??ce(Ze),0,c)),[f,p]=d.useState(e),[h,o]=d.useState(null),x=d.useRef(null),v=d.useRef(null),n=d.useRef(null);if(e!==f){p(e);const s=ce(e);s&&se(s,!!c)!==se(tt(a),!!c)&&g(Fe(s,a.h,c,a.s))}const _=tt(a),b=se(_,!!c),k=s=>{g(s);const m=se(tt(s),!!c);m!==e&&i(m)},M=Math.round(a.s*100),T=Math.round(a.v*100),D=Math.round(a.h),P=Math.round(a.a*100),C=(l??[]).map(s=>typeof s=="string"?{value:s,label:s.toUpperCase()}:s),z=C.findIndex(s=>{const m=ce(s.value);return!!m&&se(m,!!c)===b}),[L,j]=d.useState(!1),R=s=>{const m=ce(s);return m&&k(Fe(c?m:{...m,a:1},a.h,c,a.s)),!!m};return t.jsxs("div",{className:"ui-clpc__panel",style:{"--ui-clpc-c":et(_),"--ui-clpc-solid":et({..._,a:1}),"--ui-clpc-hue":`hsl(${D} 100% 50%)`},children:[t.jsx("div",{ref:x,className:"ui-clpc__area",role:"slider",tabIndex:0,dir:"ltr","aria-label":"Saturation and brightness","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":M,"aria-valuetext":`Saturation ${M}%, brightness ${T}%`,...Je(x,(s,m)=>k({...a,s,v:1-m}),!0),onKeyDown:s=>{const m=s.shiftKey?10:1,r={ArrowRight:[m,0],ArrowLeft:[-m,0],ArrowUp:[0,m],ArrowDown:[0,-m],PageUp:[0,10],PageDown:[0,-10],Home:[-100,0],End:[100,0]}[s.key];r&&(s.preventDefault(),k({...a,s:ae(M+r[0],0,100)/100,v:ae(T+r[1],0,100)/100}))},children:t.jsx("span",{className:"ui-clpc__thumb",style:{left:`${a.s*100}%`,top:`${(1-a.v)*100}%`}})}),t.jsx("div",{ref:v,className:"ui-clpc__slider ui-clpc__slider--hue",role:"slider",tabIndex:0,dir:"ltr","aria-label":"Hue","aria-orientation":"horizontal","aria-valuemin":0,"aria-valuemax":360,"aria-valuenow":D,"aria-valuetext":`${D}°, ${Yi(D)}`,...Je(v,s=>k({...a,h:s*360})),onKeyDown:s=>{const m=Lt(s,D,360);m!=null&&k({...a,h:m})},children:t.jsx("span",{className:"ui-clpc__knob",style:{"--p":a.h/360,background:`hsl(${D} 100% 50%)`}})}),c&&t.jsx("div",{ref:n,className:"ui-clpc__slider ui-clpc__slider--alpha",role:"slider",tabIndex:0,dir:"ltr","aria-label":"Opacity","aria-orientation":"horizontal","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":P,"aria-valuetext":`${P}%`,...Je(n,s=>k({...a,a:Math.round(s*100)/100})),onKeyDown:s=>{const m=Lt(s,P,100);m!=null&&k({...a,a:m/100})},children:t.jsx("span",{className:"ui-clpc__knob",style:{"--p":a.a}})}),t.jsxs("div",{className:"ui-clpc__fields",children:[t.jsx("span",{className:"ui-clpc__preview","aria-hidden":"true"}),t.jsxs("label",{className:"ui-clpc__hex","data-invalid":L||void 0,children:[t.jsx("span",{className:"ui-clpc__hash","aria-hidden":"true",children:"#"}),t.jsx("input",{className:"ui-clpc__input",value:h??b.slice(1).toUpperCase(),"aria-label":"Hex color","aria-invalid":L||void 0,spellCheck:!1,autoComplete:"off",autoCapitalize:"off",onChange:s=>{const m=s.target.value;o(m),j(!1),Ui.test(m.trim())&&R(m)},onBlur:()=>{h!=null&&R(h),o(null),j(!1)},onKeyDown:s=>{s.key!=="Enter"||h==null||(s.preventDefault(),R(h)?o(null):j(!0))}})]}),c&&t.jsxs("span",{className:"ui-clpc__pct",children:[P,"%"]})]}),C.length>0&&t.jsx("div",{className:"ui-clpc__presets",role:"radiogroup","aria-label":"Presets",children:C.map((s,m)=>t.jsx("button",{type:"button",role:"radio",className:"ui-clpc__preset","aria-checked":m===z,"aria-label":s.label,title:s.label,tabIndex:m===(z>=0?z:0)?0:-1,style:{"--ui-clpc-p":s.value},onClick:()=>{const $=ce(s.value);$&&k(Fe(c?$:{...$,a:1},a.h,c,a.s))},onKeyDown:$=>{const r=getComputedStyle($.currentTarget).direction==="rtl",u={ArrowRight:r?-1:1,ArrowDown:1,ArrowLeft:r?1:-1,ArrowUp:-1}[$.key],E=$.key==="Home"?0:$.key==="End"?C.length-1:u!=null?(m+u+C.length)%C.length:null;if(E==null)return;$.preventDefault();const I=$.currentTarget.parentElement?.children[E];I?.focus(),I?.click()}},`${s.value}-${m}`))})]})}function Je(e,i,c=!1){const l=a=>{const g=e.current;if(!g)return;const f=g.getBoundingClientRect(),p=c?0:f.height/2,h=ae((a.clientX-f.left-p)/Math.max(1,f.width-p*2),0,1),o=ae((a.clientY-f.top)/Math.max(1,f.height),0,1);i(h,o)};return{onPointerDown:a=>{a.button===0&&(e.current?.setPointerCapture(a.pointerId),e.current?.focus({preventScroll:!0}),a.preventDefault(),l(a))},onPointerMove:a=>{e.current?.hasPointerCapture(a.pointerId)&&l(a)},onPointerUp:a=>{e.current?.hasPointerCapture(a.pointerId)&&e.current.releasePointerCapture(a.pointerId)}}}function Lt(e,i,c){const l=e.shiftKey?10:1,a={ArrowRight:i+l,ArrowUp:i+l,ArrowLeft:i-l,ArrowDown:i-l,PageUp:i+10,PageDown:i-10,Home:0,End:c};return e.key in a?(e.preventDefault(),ae(a[e.key],0,c)):null}function Qe(e,i,c){const[l,a]=d.useState(i),g=e!==void 0;return[g?e:l,p=>{g||a(p),c?.(p)}]}function Wi(e,i,c,l){const f=document.documentElement.clientWidth||window.innerWidth,p=window.innerHeight;e.style.maxHeight="";const h=e.offsetWidth,o=e.offsetHeight,x={bottom:p-i.bottom-6-8,top:i.top-6-8};let v=c;x[v]<o&&x[v==="top"?"bottom":"top"]>x[v]&&(v=v==="top"?"bottom":"top");const n=Math.min(o,Math.max(160,x[v])),_=v==="bottom"?i.bottom+6:i.top-6-n;let b=l,k=b==="start"?i.left:i.right-h;b==="start"&&k+h>f-8&&i.right-h>=8?(b="end",k=i.right-h):b==="end"&&k<8&&i.left+h<=f-8&&(b="start",k=i.left),k=Math.min(Math.max(8,k),f-8-h),o>n&&(e.style.maxHeight=`${n}px`),e.style.top=`${Math.round(_)}px`,e.style.left=`${Math.round(k)}px`,e.dataset.side=v,e.dataset.align=b}const ae=(e,i,c)=>Math.min(c,Math.max(i,e)),Be=e=>Math.round(ae(e,0,255)).toString(16).padStart(2,"0"),Ui=/^(#?([0-9a-f]{6}|[0-9a-f]{8})|rgba?\(.*\))$/i,Ki=/^-?(\d+\.?\d*|\.\d+)%?$/;function ce(e){const i=String(e??"").trim().toLowerCase(),c=/^#?([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/.exec(i)?.[1];if(c){const p=c.length<=4?[...c].map(o=>o+o).join(""):c,h=o=>parseInt(p.slice(o,o+2),16);return{r:h(0),g:h(2),b:h(4),a:p.length===8?h(6)/255:1}}const l=/^rgba?\(([^)]*)\)$/.exec(i)?.[1];if(l==null)return null;const a=l.trim().split(/\s*[,/]\s*|\s+/).filter(Boolean);if(a.length!==3&&a.length!==4||!a.every(p=>Ki.test(p)))return null;const g=p=>ae(Math.round(p.endsWith("%")?parseFloat(p)*2.55:parseFloat(p)),0,255),f=a[3]==null?1:ae(a[3].endsWith("%")?parseFloat(a[3])/100:parseFloat(a[3]),0,1);return{r:g(a[0]),g:g(a[1]),b:g(a[2]),a:f}}const se=(e,i)=>`#${Be(e.r)}${Be(e.g)}${Be(e.b)}${i&&e.a<1?Be(e.a*255):""}`,et=e=>`rgb(${Math.round(e.r)} ${Math.round(e.g)} ${Math.round(e.b)} / ${e.a})`;function tt({h:e,s:i,v:c,a:l}){const a=g=>{const f=(g+e/60)%6;return Math.round((c-c*i*Math.max(0,Math.min(f,4-f,1)))*255)};return{r:a(5),g:a(3),b:a(1),a:l}}function Fe({r:e,g:i,b:c,a:l},a,g,f=0){const p=e/255,h=i/255,o=c/255,x=Math.max(p,h,o),v=x-Math.min(p,h,o);let n=a;return v>0&&(n=x===p?(h-o)/v%6:x===h?(o-p)/v+2:(p-h)/v+4,n=(n*60+360)%360),{h:n,s:x===0?f:v/x,v:x,a:g?l:1}}const Yi=e=>e<15?"red":e<45?"orange":e<70?"yellow":e<165?"green":e<195?"cyan":e<255?"blue":e<290?"purple":e<335?"pink":"red",Rt=`
/* Colors and motion as variables – override them on .ui-clpc (see Theming in the docs) */
.ui-clpc {
  --ui-clpc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-clpc-strong: var(--aui-ink, #000000);
  --ui-clpc-muted: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-clpc-surface: var(--aui-surface, #ffffff);
  --ui-clpc-overlay: var(--aui-overlay, var(--aui-surface, #ffffff));
  --ui-clpc-hover: rgba(0, 0, 0, 0.04);
  --ui-clpc-hairline: rgba(0, 0, 0, 0.1);
  --ui-clpc-check: #e6e6e6;
  --ui-clpc-shadow: 0 0 0 0.5px var(--aui-border, rgba(0, 0, 0, 0.08)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-clpc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.14)), 0 1px 1px -1px rgba(0, 0, 0, 0.12), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  --ui-clpc-edge-focus: 0 0 0 1px var(--aui-border-strong, rgba(0, 0, 0, 0.28)), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  --ui-clpc-danger-edge: rgba(229, 72, 77, 0.8);
  --ui-clpc-pop-shadow: var(--aui-shadow-popover, 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.1)), 0 12px 32px -8px rgba(0, 0, 0, 0.16));
  --ui-clpc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-clpc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  --ui-clpc-mono: ui-monospace, "SF Mono", SFMono-Regular, Menlo, Consolas, monospace;

  --h: 28px;
  --radius: var(--aui-radius, 6px);

  position: relative;
  display: inline-flex;
  min-width: 0;
  vertical-align: middle;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-clpc-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-clpc[data-size="sm"] { --h: 24px; }
.ui-clpc--inline { display: block; }
.ui-clpc *, .ui-clpc *::before, .ui-clpc *::after { box-sizing: border-box; }
.ui-clpc__sr { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }

/* The button: a white tool with a hairline shadow, the swatch and the hex in a fixed-width face, so it never jumps */
.ui-clpc__trigger {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  height: var(--h);
  margin: 0;
  padding: 0 10px 0 6px;
  border: 0;
  border-radius: var(--radius);
  background: var(--ui-clpc-surface);
  box-shadow: var(--ui-clpc-shadow);
  font: inherit;
  color: var(--ui-clpc-strong);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: box-shadow 140ms ease;
}
.ui-clpc[data-size="sm"] .ui-clpc__trigger { padding: 0 8px 0 4px; }
.ui-clpc__trigger[data-bare] { justify-content: center; width: var(--h); padding: 0; }
.ui-clpc__trigger:hover:not(:disabled), .ui-clpc__trigger[aria-expanded="true"] { box-shadow: var(--ui-clpc-shadow-hover); }
.ui-clpc__trigger:disabled { opacity: 0.5; cursor: not-allowed; }
.ui-clpc__trigger:focus-visible { outline: 2px solid var(--ui-clpc-focus); outline-offset: 2px; }

/* A swatch over a checkerboard, so a see-through color reads as see-through */
.ui-clpc__swatch, .ui-clpc__preview {
  flex: none;
  background: linear-gradient(var(--ui-clpc-c), var(--ui-clpc-c)), repeating-conic-gradient(var(--ui-clpc-check) 0 25%, #fff 0 50%) 0 0 / 8px 8px;
  box-shadow: inset 0 0 0 0.5px var(--ui-clpc-hairline);
}
.ui-clpc__swatch { width: 16px; height: 16px; border-radius: 4px; }
.ui-clpc[data-size="sm"] .ui-clpc__swatch { width: 14px; height: 14px; border-radius: 3px; }
.ui-clpc__value { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-family: var(--ui-clpc-mono); font-size: 12px; font-weight: 500; letter-spacing: 0; }
.ui-clpc__alpha { color: var(--ui-clpc-muted); }

/* The card in the top layer: a 0.5px edge and a soft drop */
.ui-clpc__pop {
  position: fixed;
  inset: auto;
  z-index: 1000;
  box-sizing: border-box;
  max-width: calc(100vw - 16px);
  max-height: calc(100vh - 16px);
  margin: 0;
  padding: 12px;
  border: 0;
  border-radius: calc(var(--aui-radius-lg, 10px) + 2px);
  background: var(--ui-clpc-overlay);
  box-shadow: var(--ui-clpc-pop-shadow);
  color: var(--ui-clpc-ink);
  font: inherit;
  overflow: auto;
  overscroll-behavior: contain;
  transform-origin: top left;
  animation: ui-clpc-in 220ms var(--ui-clpc-ease) both;
}
.ui-clpc__pop::backdrop { display: none; }
.ui-clpc__pop[data-align="end"] { transform-origin: top right; }
.ui-clpc__pop[data-side="top"] { transform-origin: bottom left; animation-name: ui-clpc-in-up; }
.ui-clpc__pop[data-side="top"][data-align="end"] { transform-origin: bottom right; }

.ui-clpc__panel { display: grid; gap: 12px; width: 232px; max-width: 100%; }
.ui-clpc--inline .ui-clpc__panel { width: 100%; }

/* Saturation left to right, brightness bottom to top, over the hue */
.ui-clpc__area {
  position: relative;
  height: 148px;
  border-radius: var(--radius);
  background: linear-gradient(to top, #000, rgba(0, 0, 0, 0)), linear-gradient(to right, #fff, rgba(255, 255, 255, 0)), var(--ui-clpc-hue);
  box-shadow: inset 0 0 0 0.5px var(--ui-clpc-hairline);
  cursor: crosshair;
  touch-action: none;
  user-select: none;
  -webkit-user-select: none;
}
.ui-clpc__thumb, .ui-clpc__knob {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  box-shadow: 0 0 0 2px #fff, 0 0 0 2.5px rgba(0, 0, 0, 0.18), 0 1px 4px 1px rgba(0, 0, 0, 0.24);
}
.ui-clpc__thumb { width: 12px; height: 12px; margin: -6px 0 0 -6px; background: var(--ui-clpc-solid); }

/* The sliders: a 10px rail, the knob stops half its height from each end */
.ui-clpc__slider { position: relative; height: 10px; border-radius: 999px; cursor: pointer; touch-action: none; user-select: none; -webkit-user-select: none; box-shadow: inset 0 0 0 0.5px var(--ui-clpc-hairline); }
.ui-clpc__slider--hue { background: linear-gradient(to right, #f00 0%, #ff0 16.67%, #0f0 33.33%, #0ff 50%, #00f 66.67%, #f0f 83.33%, #f00 100%); }
.ui-clpc__slider--alpha { background: linear-gradient(to right, transparent, var(--ui-clpc-solid)), repeating-conic-gradient(var(--ui-clpc-check) 0 25%, #fff 0 50%) 0 0 / 8px 8px; }
.ui-clpc__knob { top: 50%; left: calc(5px + (100% - 10px) * var(--p)); width: 14px; height: 14px; margin: -7px 0 0 -7px; background: transparent; }
.ui-clpc__slider--alpha .ui-clpc__knob { background: linear-gradient(var(--ui-clpc-c), var(--ui-clpc-c)), repeating-conic-gradient(var(--ui-clpc-check) 0 25%, #fff 0 50%) 0 0 / 6px 6px; }
.ui-clpc__area:focus-visible, .ui-clpc__slider:focus-visible { outline: 2px solid var(--ui-clpc-focus); outline-offset: 2px; }

/* The hex field: no ring, only its edge firms up */
.ui-clpc__fields { display: flex; align-items: center; gap: 8px; min-width: 0; }
.ui-clpc__preview { width: 28px; height: 28px; border-radius: var(--radius); }
.ui-clpc__hex {
  display: flex;
  flex: 1 1 auto;
  align-items: center;
  gap: 2px;
  min-width: 0;
  height: 28px;
  padding: 0 8px;
  border-radius: var(--radius);
  background: var(--ui-clpc-surface);
  box-shadow: var(--ui-clpc-shadow);
  cursor: text;
  transition: box-shadow 140ms ease;
}
.ui-clpc__hex:hover { box-shadow: var(--ui-clpc-shadow-hover); }
.ui-clpc__hex:focus-within { box-shadow: var(--ui-clpc-edge-focus); }
.ui-clpc__hex[data-invalid] { box-shadow: 0 0 0 1px var(--ui-clpc-danger-edge); }
.ui-clpc__hash { flex: none; font-family: var(--ui-clpc-mono); font-size: 12px; color: var(--ui-clpc-muted); }
.ui-clpc__input {
  flex: 1 1 auto;
  width: 0;
  min-width: 0;
  height: 100%;
  margin: 0;
  padding: 0;
  border: 0;
  outline: 0;
  background: transparent;
  font-family: var(--ui-clpc-mono);
  font-size: 12px;
  font-weight: 500;
  color: var(--ui-clpc-strong);
}
.ui-clpc__pct { flex: none; width: 36px; font-size: 12px; line-height: 16px; text-align: end; font-variant-numeric: tabular-nums; color: var(--ui-clpc-muted); }

/* Presets: round swatches; the chosen one gets a ring in its own color */
.ui-clpc__presets { display: flex; flex-wrap: wrap; gap: 8px; padding: 2px; }
.ui-clpc__preset {
  flex: none;
  width: 20px;
  height: 20px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: linear-gradient(var(--ui-clpc-p), var(--ui-clpc-p)), repeating-conic-gradient(var(--ui-clpc-check) 0 25%, #fff 0 50%) 0 0 / 8px 8px;
  box-shadow: inset 0 0 0 0.5px var(--ui-clpc-hairline);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: transform 140ms var(--ui-clpc-ease), box-shadow 140ms ease;
}
.ui-clpc__preset:hover { transform: scale(1.1); }
.ui-clpc__preset[aria-checked="true"] { box-shadow: inset 0 0 0 0.5px var(--ui-clpc-hairline), 0 0 0 2px var(--ui-clpc-overlay), 0 0 0 3.5px var(--ui-clpc-p); }
.ui-clpc__preset:focus-visible { outline: 2px solid var(--ui-clpc-focus); outline-offset: 2px; }

@keyframes ui-clpc-in { from { opacity: 0; transform: scale(0.96) translateY(-4px); } }
@keyframes ui-clpc-in-up { from { opacity: 0; transform: scale(0.96) translateY(4px); } }

/* Touch screens: a bigger button, thumbs and swatches, and 16px in the field so iOS doesn't zoom in */
@media (pointer: coarse) {
  .ui-clpc { --h: 36px; }
  .ui-clpc[data-size="sm"] { --h: 32px; }
  .ui-clpc__area { height: 168px; }
  .ui-clpc__slider { height: 14px; }
  .ui-clpc__knob { left: calc(7px + (100% - 14px) * var(--p)); width: 20px; height: 20px; margin: -10px 0 0 -10px; }
  .ui-clpc__thumb { width: 16px; height: 16px; margin: -8px 0 0 -8px; }
  .ui-clpc__panel { gap: 14px; }
  .ui-clpc__hex, .ui-clpc__preview { height: 36px; }
  .ui-clpc__preview { width: 36px; }
  .ui-clpc__input { font-size: 16px; }
  .ui-clpc__presets { gap: 10px; }
  .ui-clpc__preset { width: 28px; height: 28px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-clpc__pop { animation-duration: 1ms; }
  .ui-clpc__preset { transition: none; }
  .ui-clpc__preset:hover { transform: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-clpc {
  --ui-clpc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-clpc-strong: var(--aui-ink, #ffffff);
  --ui-clpc-muted: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-clpc-surface: var(--aui-surface, #1f1f22);
  --ui-clpc-overlay: var(--aui-overlay, var(--aui-surface, #1b1b1e));
  --ui-clpc-hover: rgba(255, 255, 255, 0.06);
  --ui-clpc-hairline: rgba(255, 255, 255, 0.14);
  --ui-clpc-shadow: 0 0 0 0.5px var(--aui-border, rgba(255, 255, 255, 0.14)), 0 1px 2px rgba(0, 0, 0, 0.4);
  --ui-clpc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.24)), 0 1px 2px rgba(0, 0, 0, 0.4);
  --ui-clpc-edge-focus: 0 0 0 1px var(--aui-border-strong, rgba(255, 255, 255, 0.34));
  --ui-clpc-danger-edge: rgba(255, 99, 105, 0.8);
  --ui-clpc-pop-shadow: var(--aui-shadow-popover, 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.14)), 0 12px 32px -8px rgba(0, 0, 0, 0.6));
  --ui-clpc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  color-scheme: dark;
}
`;Z("b",Object.freeze(Object.defineProperty({__proto__:null,ColorPicker:Fi,ColorPickerPanel:Hi},Symbol.toStringTag,{value:"Module"})));const it="#0190fe";function qi({value:e,defaultValue:i,onValueChange:c,alpha:l,presets:a,open:g,defaultOpen:f=!1,onOpenChange:p,label:h="Color",showValue:o=!0,size:x="md",side:v="bottom",align:n="start",name:_,className:b,disabled:k,ref:M,onClick:T,...D}){const[P,C]=rt(e,i??it,c),[z,L]=rt(g,f,p),j=d.useId(),R=d.useRef(null),s=d.useRef(null),m=d.useRef(null),$=d.useRef(L);$.current=L;const r=d.useRef(!z);z||(r.current=!0);const u=de(P),E=u?le(u,!1).toUpperCase():P,I=u&&l&&u.a<1?`${Math.round(u.a*100)}%`:null,O=N=>!!N&&(!!m.current?.contains(N)||!!R.current?.contains(N));return d.useLayoutEffect(()=>{const N=m.current;if(!z||!N)return;"showPopover"in N&&!N.matches(":popover-open")&&N.showPopover();const w=()=>{s.current&&Xi(N,s.current.getBoundingClientRect(),v,n)};w(),window.addEventListener("resize",w),window.addEventListener("scroll",w,!0);const S=typeof ResizeObserver>"u"?null:new ResizeObserver(w);return S?.observe(N),()=>{window.removeEventListener("resize",w),window.removeEventListener("scroll",w,!0),S?.disconnect(),"hidePopover"in N&&N.isConnected&&N.matches(":popover-open")&&N.hidePopover()}},[z,v,n]),d.useEffect(()=>{const N=m.current;if(!z||!N)return;r.current&&!N.contains(document.activeElement)&&N.querySelector("[role=slider]")?.focus({preventScroll:!0}),r.current=!1;const w=()=>$.current(!1);let S=N.contains(document.activeElement);const H=()=>S=!0,Y=A=>S=!!A.relatedTarget&&N.contains(A.relatedTarget);N.addEventListener("focusin",H),N.addEventListener("focusout",Y);const X=A=>{O(A.target)||w()},W=A=>{if(A.key!=="Escape"||A.defaultPrevented)return;A.preventDefault(),A.stopPropagation();const V=O(document.activeElement);w(),V&&s.current?.focus({preventScroll:!0})},G=A=>{const V=A.relatedTarget;O(A.target)&&V&&!O(V)&&w()};return document.addEventListener("pointerdown",X,!0),window.addEventListener("keydown",W,!0),document.addEventListener("focusout",G),()=>{document.removeEventListener("pointerdown",X,!0),window.removeEventListener("keydown",W,!0),document.removeEventListener("focusout",G),N.removeEventListener("focusin",H),N.removeEventListener("focusout",Y);const A=s.current;S&&window.setTimeout(()=>{const V=document.activeElement;A?.isConnected&&(!V||V===document.body)&&A.focus({preventScroll:!0})})}},[z]),t.jsxs("span",{ref:R,className:["ui-clp",b].filter(Boolean).join(" "),"data-size":x==="sm"?"sm":"md",children:[t.jsx("style",{href:"ui-color-picker",precedence:"default",children:Pt}),t.jsxs("button",{...D,ref:N=>{s.current=N,typeof M=="function"?M(N):M&&(M.current=N)},type:"button",className:"ui-clp__trigger","data-bare":!o||void 0,disabled:k,"aria-haspopup":"dialog","aria-expanded":z,"aria-controls":z?`${j}-card`:void 0,onClick:N=>{T?.(N),N.defaultPrevented||L(!z)},children:[t.jsx("span",{className:"ui-clp__swatch",style:{"--ui-clp-c":u?nt(u):P},"aria-hidden":"true"}),t.jsxs("span",{className:o?"ui-clp__value":"ui-clp__sr",children:[t.jsxs("span",{className:"ui-clp__sr",children:[h,": "]}),E,I&&t.jsxs("span",{className:"ui-clp__alpha",children:[" ",I]})]})]}),_&&t.jsx("input",{type:"hidden",name:_,value:u?le(u,!!l):P}),z&&t.jsx("div",{ref:m,id:`${j}-card`,className:"ui-clp__pop",role:"dialog","aria-label":h,popover:"manual","data-side":v,"data-align":n,children:t.jsx(It,{value:P,onChange:C,alpha:l,presets:a})})]})}function Vi({value:e,defaultValue:i,onValueChange:c,alpha:l,presets:a,className:g,...f}){const[p,h]=rt(e,i??it,c);return t.jsxs("div",{...f,className:["ui-clp","ui-clp--inline",g].filter(Boolean).join(" "),children:[t.jsx("style",{href:"ui-color-picker",precedence:"default",children:Pt}),t.jsx(It,{value:p,onChange:h,alpha:l,presets:a})]})}function It({value:e,onChange:i,alpha:c,presets:l}){const[a,g]=d.useState(()=>We(de(e)??de(it),0,c)),[f,p]=d.useState(e),[h,o]=d.useState(null),x=d.useRef(null),v=d.useRef(null),n=d.useRef(null);if(e!==f){p(e);const s=de(e);s&&le(s,!!c)!==le(ot(a),!!c)&&g(We(s,a.h,c,a.s))}const _=ot(a),b=le(_,!!c),k=s=>{g(s);const m=le(ot(s),!!c);m!==e&&i(m)},M=Math.round(a.s*100),T=Math.round(a.v*100),D=Math.round(a.h),P=Math.round(a.a*100),C=(l??[]).map(s=>typeof s=="string"?{value:s,label:s.toUpperCase()}:s),z=C.findIndex(s=>{const m=de(s.value);return!!m&&le(m,!!c)===b}),[L,j]=d.useState(!1),R=s=>{const m=de(s);return m&&k(We(c?m:{...m,a:1},a.h,c,a.s)),!!m};return t.jsxs("div",{className:"ui-clp__panel",style:{"--ui-clp-c":nt(_),"--ui-clp-solid":nt({..._,a:1}),"--ui-clp-hue":`hsl(${D} 100% 50%)`},children:[t.jsx("div",{ref:x,className:"ui-clp__area",role:"slider",tabIndex:0,dir:"ltr","aria-label":"Saturation and brightness","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":M,"aria-valuetext":`Saturation ${M}%, brightness ${T}%`,...at(x,(s,m)=>k({...a,s,v:1-m}),!0),onKeyDown:s=>{const m=s.shiftKey?10:1,r={ArrowRight:[m,0],ArrowLeft:[-m,0],ArrowUp:[0,m],ArrowDown:[0,-m],PageUp:[0,10],PageDown:[0,-10],Home:[-100,0],End:[100,0]}[s.key];r&&(s.preventDefault(),k({...a,s:re(M+r[0],0,100)/100,v:re(T+r[1],0,100)/100}))},children:t.jsx("span",{className:"ui-clp__thumb",style:{left:`${a.s*100}%`,top:`${(1-a.v)*100}%`}})}),t.jsx("div",{ref:v,className:"ui-clp__slider ui-clp__slider--hue",role:"slider",tabIndex:0,dir:"ltr","aria-label":"Hue","aria-orientation":"horizontal","aria-valuemin":0,"aria-valuemax":360,"aria-valuenow":D,"aria-valuetext":`${D}°, ${Ji(D)}`,...at(v,s=>k({...a,h:s*360})),onKeyDown:s=>{const m=At(s,D,360);m!=null&&k({...a,h:m})},children:t.jsx("span",{className:"ui-clp__knob",style:{"--p":a.h/360,background:`hsl(${D} 100% 50%)`}})}),c&&t.jsx("div",{ref:n,className:"ui-clp__slider ui-clp__slider--alpha",role:"slider",tabIndex:0,dir:"ltr","aria-label":"Opacity","aria-orientation":"horizontal","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":P,"aria-valuetext":`${P}%`,...at(n,s=>k({...a,a:Math.round(s*100)/100})),onKeyDown:s=>{const m=At(s,P,100);m!=null&&k({...a,a:m/100})},children:t.jsx("span",{className:"ui-clp__knob",style:{"--p":a.a}})}),t.jsxs("div",{className:"ui-clp__fields",children:[t.jsx("span",{className:"ui-clp__preview","aria-hidden":"true"}),t.jsxs("label",{className:"ui-clp__hex","data-invalid":L||void 0,children:[t.jsx("span",{className:"ui-clp__hash","aria-hidden":"true",children:"#"}),t.jsx("input",{className:"ui-clp__input",value:h??b.slice(1).toUpperCase(),"aria-label":"Hex color","aria-invalid":L||void 0,spellCheck:!1,autoComplete:"off",autoCapitalize:"off",onChange:s=>{const m=s.target.value;o(m),j(!1),Gi.test(m.trim())&&R(m)},onBlur:()=>{h!=null&&R(h),o(null),j(!1)},onKeyDown:s=>{s.key!=="Enter"||h==null||(s.preventDefault(),R(h)?o(null):j(!0))}})]}),c&&t.jsxs("span",{className:"ui-clp__pct",children:[P,"%"]})]}),C.length>0&&t.jsx("div",{className:"ui-clp__presets",role:"radiogroup","aria-label":"Presets",children:C.map((s,m)=>t.jsx("button",{type:"button",role:"radio",className:"ui-clp__preset","aria-checked":m===z,"aria-label":s.label,title:s.label,tabIndex:m===(z>=0?z:0)?0:-1,style:{"--ui-clp-p":s.value},onClick:()=>{const $=de(s.value);$&&k(We(c?$:{...$,a:1},a.h,c,a.s))},onKeyDown:$=>{const r=getComputedStyle($.currentTarget).direction==="rtl",u={ArrowRight:r?-1:1,ArrowDown:1,ArrowLeft:r?1:-1,ArrowUp:-1}[$.key],E=$.key==="Home"?0:$.key==="End"?C.length-1:u!=null?(m+u+C.length)%C.length:null;if(E==null)return;$.preventDefault();const I=$.currentTarget.parentElement?.children[E];I?.focus(),I?.click()}},`${s.value}-${m}`))})]})}function at(e,i,c=!1){const l=a=>{const g=e.current;if(!g)return;const f=g.getBoundingClientRect(),p=c?0:f.height/2,h=re((a.clientX-f.left-p)/Math.max(1,f.width-p*2),0,1),o=re((a.clientY-f.top)/Math.max(1,f.height),0,1);i(h,o)};return{onPointerDown:a=>{a.button===0&&(e.current?.setPointerCapture(a.pointerId),e.current?.focus({preventScroll:!0}),a.preventDefault(),l(a))},onPointerMove:a=>{e.current?.hasPointerCapture(a.pointerId)&&l(a)},onPointerUp:a=>{e.current?.hasPointerCapture(a.pointerId)&&e.current.releasePointerCapture(a.pointerId)}}}function At(e,i,c){const l=e.shiftKey?10:1,a={ArrowRight:i+l,ArrowUp:i+l,ArrowLeft:i-l,ArrowDown:i-l,PageUp:i+10,PageDown:i-10,Home:0,End:c};return e.key in a?(e.preventDefault(),re(a[e.key],0,c)):null}function rt(e,i,c){const[l,a]=d.useState(i),g=e!==void 0;return[g?e:l,p=>{g||a(p),c?.(p)}]}function Xi(e,i,c,l){const f=document.documentElement.clientWidth||window.innerWidth,p=window.innerHeight;e.style.maxHeight="";const h=e.offsetWidth,o=e.offsetHeight,x={bottom:p-i.bottom-6-8,top:i.top-6-8};let v=c;x[v]<o&&x[v==="top"?"bottom":"top"]>x[v]&&(v=v==="top"?"bottom":"top");const n=Math.min(o,Math.max(160,x[v])),_=v==="bottom"?i.bottom+6:i.top-6-n;let b=l,k=b==="start"?i.left:i.right-h;b==="start"&&k+h>f-8&&i.right-h>=8?(b="end",k=i.right-h):b==="end"&&k<8&&i.left+h<=f-8&&(b="start",k=i.left),k=Math.min(Math.max(8,k),f-8-h),o>n&&(e.style.maxHeight=`${n}px`),e.style.top=`${Math.round(_)}px`,e.style.left=`${Math.round(k)}px`,e.dataset.side=v,e.dataset.align=b}const re=(e,i,c)=>Math.min(c,Math.max(i,e)),He=e=>Math.round(re(e,0,255)).toString(16).padStart(2,"0"),Gi=/^(#?([0-9a-f]{6}|[0-9a-f]{8})|rgba?\(.*\))$/i,Zi=/^-?(\d+\.?\d*|\.\d+)%?$/;function de(e){const i=String(e??"").trim().toLowerCase(),c=/^#?([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/.exec(i)?.[1];if(c){const p=c.length<=4?[...c].map(o=>o+o).join(""):c,h=o=>parseInt(p.slice(o,o+2),16);return{r:h(0),g:h(2),b:h(4),a:p.length===8?h(6)/255:1}}const l=/^rgba?\(([^)]*)\)$/.exec(i)?.[1];if(l==null)return null;const a=l.trim().split(/\s*[,/]\s*|\s+/).filter(Boolean);if(a.length!==3&&a.length!==4||!a.every(p=>Zi.test(p)))return null;const g=p=>re(Math.round(p.endsWith("%")?parseFloat(p)*2.55:parseFloat(p)),0,255),f=a[3]==null?1:re(a[3].endsWith("%")?parseFloat(a[3])/100:parseFloat(a[3]),0,1);return{r:g(a[0]),g:g(a[1]),b:g(a[2]),a:f}}const le=(e,i)=>`#${He(e.r)}${He(e.g)}${He(e.b)}${i&&e.a<1?He(e.a*255):""}`,nt=e=>`rgb(${Math.round(e.r)} ${Math.round(e.g)} ${Math.round(e.b)} / ${e.a})`;function ot({h:e,s:i,v:c,a:l}){const a=g=>{const f=(g+e/60)%6;return Math.round((c-c*i*Math.max(0,Math.min(f,4-f,1)))*255)};return{r:a(5),g:a(3),b:a(1),a:l}}function We({r:e,g:i,b:c,a:l},a,g,f=0){const p=e/255,h=i/255,o=c/255,x=Math.max(p,h,o),v=x-Math.min(p,h,o);let n=a;return v>0&&(n=x===p?(h-o)/v%6:x===h?(o-p)/v+2:(p-h)/v+4,n=(n*60+360)%360),{h:n,s:x===0?f:v/x,v:x,a:g?l:1}}const Ji=e=>e<15?"red":e<45?"orange":e<70?"yellow":e<165?"green":e<195?"cyan":e<255?"blue":e<290?"purple":e<335?"pink":"red",Pt=`
/* Colors and motion as variables – override them on .ui-clp (see Theming in the docs) */
.ui-clp {
  --ui-clp-ink: var(--aui-ink, #171717);
  --ui-clp-strong: var(--aui-ink, #171717);
  --ui-clp-muted: var(--aui-muted, #8f8f8f);
  --ui-clp-surface: var(--aui-surface, #ffffff);
  --ui-clp-overlay: var(--aui-overlay, var(--aui-surface, #ffffff));
  --ui-clp-hover: rgba(0, 0, 0, 0.04);
  --ui-clp-hairline: rgba(0, 0, 0, 0.08);
  --ui-clp-check: #e6e6e6;
  --ui-clp-shadow: 0 0 0 1px var(--aui-border, #e6e6e8), 0 1px 2px rgba(0, 0, 0, 0.04);
  --ui-clp-shadow-hover: 0 0 0 1px var(--aui-border-strong, #d4d4d8), 0 1px 2px rgba(0, 0, 0, 0.05);
  --ui-clp-edge-focus: 0 0 0 1px var(--aui-border-strong, #b4b4bb), 0 1px 2px rgba(0, 0, 0, 0.05);
  --ui-clp-danger-edge: #f04438;
  --ui-clp-pop-shadow: var(--aui-shadow-popover, 0 0 0 1px rgba(0, 0, 0, 0.06), 0 18px 40px -12px rgba(0, 0, 0, 0.18), 0 4px 12px -4px rgba(0, 0, 0, 0.06));
  --ui-clp-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-clp-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  --ui-clp-mono: ui-monospace, "SF Mono", SFMono-Regular, Menlo, Consolas, monospace;

  --h: 32px;
  --radius: var(--aui-radius, 9px);

  position: relative;
  display: inline-flex;
  min-width: 0;
  vertical-align: middle;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13.5px;
  line-height: 20px;
  color: var(--ui-clp-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-clp[data-size="sm"] { --h: 28px; --radius: calc(var(--aui-radius, 9px) - 1px); }
.ui-clp--inline { display: block; }
.ui-clp *, .ui-clp *::before, .ui-clp *::after { box-sizing: border-box; }
.ui-clp__sr { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }

/* The button: white with a 1px edge, the swatch and the hex in a fixed-width face, so it never jumps */
.ui-clp__trigger {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  height: var(--h);
  margin: 0;
  padding: 0 12px 0 8px;
  border: 0;
  border-radius: var(--radius);
  background: var(--ui-clp-surface);
  box-shadow: var(--ui-clp-shadow);
  font: inherit;
  color: var(--ui-clp-strong);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: box-shadow 140ms ease;
}
.ui-clp[data-size="sm"] .ui-clp__trigger { padding: 0 10px 0 6px; }
.ui-clp__trigger[data-bare] { justify-content: center; width: var(--h); padding: 0; }
.ui-clp__trigger:hover:not(:disabled), .ui-clp__trigger[aria-expanded="true"] { box-shadow: var(--ui-clp-shadow-hover); }
.ui-clp__trigger:disabled { opacity: 0.5; cursor: not-allowed; }
.ui-clp__trigger:focus-visible { outline: 2px solid var(--ui-clp-focus); outline-offset: 2px; }

/* A swatch over a checkerboard, so a see-through color reads as see-through */
.ui-clp__swatch, .ui-clp__preview {
  flex: none;
  background: linear-gradient(var(--ui-clp-c), var(--ui-clp-c)), repeating-conic-gradient(var(--ui-clp-check) 0 25%, #fff 0 50%) 0 0 / 8px 8px;
  box-shadow: inset 0 0 0 0.5px var(--ui-clp-hairline);
}
.ui-clp__swatch { width: 18px; height: 18px; border-radius: 6px; }
.ui-clp[data-size="sm"] .ui-clp__swatch { width: 16px; height: 16px; border-radius: 5px; }
.ui-clp__value { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-family: var(--ui-clp-mono); font-size: 12px; font-weight: 500; letter-spacing: 0; }
.ui-clp__alpha { color: var(--ui-clp-muted); }

/* The card in the top layer: a 1px edge and a deeper drop */
.ui-clp__pop {
  position: fixed;
  inset: auto;
  z-index: 1000;
  box-sizing: border-box;
  max-width: calc(100vw - 16px);
  max-height: calc(100vh - 16px);
  margin: 0;
  padding: 14px;
  border: 0;
  border-radius: calc(var(--aui-radius-lg, 10px) + 6px);
  background: var(--ui-clp-overlay);
  box-shadow: var(--ui-clp-pop-shadow);
  color: var(--ui-clp-ink);
  font: inherit;
  overflow: auto;
  overscroll-behavior: contain;
  transform-origin: top left;
  animation: ui-clp-in 220ms var(--ui-clp-ease) both;
}
.ui-clp__pop::backdrop { display: none; }
.ui-clp__pop[data-align="end"] { transform-origin: top right; }
.ui-clp__pop[data-side="top"] { transform-origin: bottom left; animation-name: ui-clp-in-up; }
.ui-clp__pop[data-side="top"][data-align="end"] { transform-origin: bottom right; }

.ui-clp__panel { display: grid; gap: 14px; width: 236px; max-width: 100%; }
.ui-clp--inline .ui-clp__panel { width: 100%; }

/* Saturation left to right, brightness bottom to top, over the hue */
.ui-clp__area {
  position: relative;
  height: 152px;
  border-radius: calc(var(--radius) + 1px);
  background: linear-gradient(to top, #000, rgba(0, 0, 0, 0)), linear-gradient(to right, #fff, rgba(255, 255, 255, 0)), var(--ui-clp-hue);
  box-shadow: inset 0 0 0 1px var(--ui-clp-hairline);
  cursor: crosshair;
  touch-action: none;
  user-select: none;
  -webkit-user-select: none;
}
.ui-clp__thumb, .ui-clp__knob {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  box-shadow: 0 0 0 2px #fff, 0 0 0 2.5px rgba(0, 0, 0, 0.18), 0 1px 4px 1px rgba(0, 0, 0, 0.24);
}
.ui-clp__thumb { width: 12px; height: 12px; margin: -6px 0 0 -6px; background: var(--ui-clp-solid); }

/* The sliders: a 12px rail, the knob stops half its height from each end */
.ui-clp__slider { position: relative; height: 12px; border-radius: 999px; cursor: pointer; touch-action: none; user-select: none; -webkit-user-select: none; box-shadow: inset 0 0 0 1px var(--ui-clp-hairline); }
.ui-clp__slider--hue { background: linear-gradient(to right, #f00 0%, #ff0 16.67%, #0f0 33.33%, #0ff 50%, #00f 66.67%, #f0f 83.33%, #f00 100%); }
.ui-clp__slider--alpha { background: linear-gradient(to right, transparent, var(--ui-clp-solid)), repeating-conic-gradient(var(--ui-clp-check) 0 25%, #fff 0 50%) 0 0 / 8px 8px; }
.ui-clp__knob { top: 50%; left: calc(6px + (100% - 12px) * var(--p)); width: 16px; height: 16px; margin: -8px 0 0 -8px; background: transparent; }
.ui-clp__slider--alpha .ui-clp__knob { background: linear-gradient(var(--ui-clp-c), var(--ui-clp-c)), repeating-conic-gradient(var(--ui-clp-check) 0 25%, #fff 0 50%) 0 0 / 6px 6px; }
.ui-clp__area:focus-visible, .ui-clp__slider:focus-visible { outline: 2px solid var(--ui-clp-focus); outline-offset: 2px; }

/* The hex field: no ring, only its edge firms up */
.ui-clp__fields { display: flex; align-items: center; gap: 8px; min-width: 0; }
.ui-clp__preview { width: 32px; height: 32px; border-radius: var(--radius); }
.ui-clp__hex {
  display: flex;
  flex: 1 1 auto;
  align-items: center;
  gap: 2px;
  min-width: 0;
  height: 32px;
  padding: 0 10px;
  border-radius: var(--radius);
  background: var(--ui-clp-surface);
  box-shadow: var(--ui-clp-shadow);
  cursor: text;
  transition: box-shadow 140ms ease;
}
.ui-clp__hex:hover { box-shadow: var(--ui-clp-shadow-hover); }
.ui-clp__hex:focus-within { box-shadow: var(--ui-clp-edge-focus); }
.ui-clp__hex[data-invalid] { box-shadow: 0 0 0 1px var(--ui-clp-danger-edge); }
.ui-clp__hash { flex: none; font-family: var(--ui-clp-mono); font-size: 12px; color: var(--ui-clp-muted); }
.ui-clp__input {
  flex: 1 1 auto;
  width: 0;
  min-width: 0;
  height: 100%;
  margin: 0;
  padding: 0;
  border: 0;
  outline: 0;
  background: transparent;
  font-family: var(--ui-clp-mono);
  font-size: 12px;
  font-weight: 500;
  color: var(--ui-clp-strong);
}
.ui-clp__pct { flex: none; width: 36px; font-size: 12px; line-height: 16px; text-align: end; font-variant-numeric: tabular-nums; color: var(--ui-clp-muted); }

/* Presets: round swatches; the chosen one gets a ring in its own color */
.ui-clp__presets { display: flex; flex-wrap: wrap; gap: 8px; padding: 2px; }
.ui-clp__preset {
  flex: none;
  width: 22px;
  height: 22px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: linear-gradient(var(--ui-clp-p), var(--ui-clp-p)), repeating-conic-gradient(var(--ui-clp-check) 0 25%, #fff 0 50%) 0 0 / 8px 8px;
  box-shadow: inset 0 0 0 0.5px var(--ui-clp-hairline);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: transform 140ms var(--ui-clp-ease), box-shadow 140ms ease;
}
.ui-clp__preset:hover { transform: scale(1.1); }
.ui-clp__preset[aria-checked="true"] { box-shadow: inset 0 0 0 0.5px var(--ui-clp-hairline), 0 0 0 2px var(--ui-clp-overlay), 0 0 0 3.5px var(--ui-clp-p); }
.ui-clp__preset:focus-visible { outline: 2px solid var(--ui-clp-focus); outline-offset: 2px; }

@keyframes ui-clp-in { from { opacity: 0; transform: scale(0.96) translateY(-4px); } }
@keyframes ui-clp-in-up { from { opacity: 0; transform: scale(0.96) translateY(4px); } }

/* Touch screens: a bigger button, thumbs and swatches, and 16px in the field so iOS doesn't zoom in */
@media (pointer: coarse) {
  .ui-clp { --h: 40px; }
  .ui-clp[data-size="sm"] { --h: 36px; }
  .ui-clp__area { height: 176px; }
  .ui-clp__slider { height: 14px; }
  .ui-clp__knob { left: calc(7px + (100% - 14px) * var(--p)); width: 20px; height: 20px; margin: -10px 0 0 -10px; }
  .ui-clp__thumb { width: 16px; height: 16px; margin: -8px 0 0 -8px; }
  .ui-clp__panel { gap: 14px; }
  .ui-clp__hex, .ui-clp__preview { height: 40px; }
  .ui-clp__preview { width: 40px; }
  .ui-clp__input { font-size: 16px; }
  .ui-clp__presets { gap: 10px; }
  .ui-clp__preset { width: 28px; height: 28px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-clp__pop { animation-duration: 1ms; }
  .ui-clp__preset { transition: none; }
  .ui-clp__preset:hover { transform: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-clp {
  --ui-clp-ink: var(--aui-ink, #ededed);
  --ui-clp-strong: var(--aui-ink, #ededed);
  --ui-clp-muted: var(--aui-muted, #8b8b92);
  --ui-clp-surface: var(--aui-surface, #1c1c1e);
  --ui-clp-overlay: var(--aui-overlay, var(--aui-surface, #19191b));
  --ui-clp-hover: rgba(255, 255, 255, 0.06);
  --ui-clp-hairline: rgba(255, 255, 255, 0.1);
  --ui-clp-shadow: 0 0 0 1px var(--aui-border, #2a2a2e);
  --ui-clp-shadow-hover: 0 0 0 1px var(--aui-border-strong, #3a3a40);
  --ui-clp-edge-focus: 0 0 0 1px var(--aui-border-strong, #4a4a52);
  --ui-clp-danger-edge: rgba(255, 99, 105, 0.8);
  --ui-clp-pop-shadow: var(--aui-shadow-popover, 0 0 0 1px rgba(255, 255, 255, 0.06), 0 18px 40px -12px rgba(0, 0, 0, 0.6));
  --ui-clp-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  color-scheme: dark;
}
`;Z("d",Object.freeze(Object.defineProperty({__proto__:null,ColorPicker:qi,ColorPickerPanel:Vi},Symbol.toStringTag,{value:"Module"})));function Qi(e,i){const c=Math.max(0,Math.round((i-e)/1e3));if(c<45)return"just now";const l=Math.round(c/60);if(l<60)return`${l}min ago`;const a=Math.round(l/60);if(a<24)return`${a}h ago`;const g=Math.round(a/24);return g<30?`${g}d ago`:g<365?`${Math.round(g/30)}mo ago`:`${Math.round(g/365)}y ago`}const ea=new Intl.NumberFormat("en"),ta=e=>e.split(/\s+/).map(i=>Array.from(i).find(c=>/[\p{L}\p{N}]/u.test(c))).filter(Boolean).slice(0,2).join("").toUpperCase();function ia({title:e="Comment",messages:i,currentUser:c,assistant:l,onReply:a,onClose:g,className:f}){const[p,h]=d.useState(i),[o]=d.useState(()=>new Set(i.filter(j=>j.author.assistant).map(j=>j.id))),[x,v]=d.useState(new Set),[n,_]=d.useState(""),[b,k]=d.useState(!1),[M,T]=d.useState(()=>Date.now()),D=d.useRef(null),P=ra(D);d.useEffect(()=>{const j=window.setInterval(()=>T(Date.now()),3e4);return()=>window.clearInterval(j)},[]),d.useEffect(()=>{D.current?.scrollTo({top:D.current.scrollHeight,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})},[p.length,b]);const C=async()=>{const j=n.trim();if(!j||b)return;_(""),T(Date.now()),z(!0),h(s=>[...s,{id:`m-${Date.now()}`,author:c,createdAt:Date.now(),text:j}]);const R=a?.(j);if(R){k(!0);try{const s=await R;s&&h(m=>[...m,{...s,createdAt:Date.now()}])}finally{k(!1),T(Date.now())}}},z=j=>{const R=D.current;R&&(R.style.maxHeight=j?`${R.offsetHeight}px`:"")},L=j=>{z(!1),v(R=>{const s=new Set(R);return s.has(j)?s.delete(j):s.add(j),s})};return t.jsxs(t.Fragment,{children:[t.jsx("style",{href:"ui-comment-thread-clean",precedence:"default",children:na}),t.jsxs("section",{className:["ui-ctc",f].filter(Boolean).join(" "),"aria-label":e,children:[t.jsxs("header",{className:"ui-ctc__head",children:[t.jsx("h3",{className:"ui-ctc__title",title:e,dir:"auto",children:e}),t.jsxs("span",{className:"ui-ctc__count",children:[ea.format(p.length)," ",p.length===1?"message":"messages"]}),g&&t.jsx("button",{type:"button",className:"ui-ctc__icon-btn","aria-label":"Close comment",onClick:g,children:t.jsx(Bt,{d:"m4.5 4.5 7 7M11.5 4.5l-7 7"})})]}),t.jsx("div",{className:"ui-ctc__morph",ref:P,children:t.jsxs("div",{className:"ui-ctc__scroll",ref:D,"aria-live":"polite",children:[p.map(j=>{const R=x.has(j.id),s=/^\/edit\b/i.test(j.text.trim());return t.jsxs("article",{className:"ui-ctc__msg","data-delayed":o.has(j.id)||void 0,children:[t.jsxs("div",{className:"ui-ctc__meta",children:[t.jsx(Ot,{author:j.author}),t.jsx("span",{className:"ui-ctc__name",title:j.author.name,dir:"auto",children:j.author.name}),t.jsx("time",{className:"ui-ctc__time",dateTime:new Date(j.createdAt).toISOString(),children:Qi(+j.createdAt,M)})]}),j.text&&t.jsx("p",{className:"ui-ctc__text",dir:"auto",children:s?t.jsxs(t.Fragment,{children:[t.jsx("span",{className:"ui-ctc__command",children:"/edit"})," ",j.text.trim().replace(/^\/edit\s*/i,"")]}):j.text}),j.status&&t.jsxs("div",{className:"ui-ctc__status",children:[t.jsxs("button",{type:"button",className:"ui-ctc__status-btn","aria-expanded":R,disabled:!j.details?.length,onClick:()=>L(j.id),children:[t.jsx("svg",{viewBox:"0 0 16 16",className:"ui-ctc__check","aria-hidden":"true",children:t.jsx("path",{d:"M1.5 8a6.5 6.5 0 1 1 13 0 6.5 6.5 0 0 1-13 0Zm8.9-1.2a.5.5 0 0 0-.8-.6L7.44 9.23 6.35 8.15a.5.5 0 1 0-.7.7l1.5 1.5a.5.5 0 0 0 .76-.06l2.5-3.5Z"})}),t.jsx("span",{className:"ui-ctc__status-text",title:j.status,dir:"auto",children:j.status}),!!j.details?.length&&t.jsx("span",{className:"ui-ctc__chevron",children:t.jsx(Bt,{d:"m5 6.5 3 3 3-3"})})]}),!!j.details?.length&&t.jsx("div",{className:"ui-ctc__details","data-open":R||void 0,inert:!R,children:t.jsx("ul",{children:j.details.map((m,$)=>t.jsx("li",{dir:"auto",style:{"--i":$},children:m},$))})})]})]},j.id)}),b&&l&&t.jsxs("article",{className:"ui-ctc__msg","aria-label":`${l.name} is thinking`,children:[t.jsxs("div",{className:"ui-ctc__meta",children:[t.jsx(Ot,{author:l}),t.jsx("span",{className:"ui-ctc__name",children:l.name})]}),t.jsx("p",{className:"ui-ctc__text",children:t.jsx("span",{className:"ui-ctc__thinking","data-text":"Thinking…",children:"Thinking…"})})]})]})}),t.jsxs("form",{className:"ui-ctc__composer",onSubmit:j=>{j.preventDefault(),C()},children:[t.jsx("input",{className:"ui-ctc__input",value:n,onChange:j=>_(j.target.value),placeholder:l?`Reply, or ask @${l.name}…`:"Add comment…","aria-label":"Reply"}),t.jsx("button",{type:"submit",className:"ui-ctc__send","aria-label":"Send reply",disabled:!n.trim()||b,children:t.jsx("svg",{viewBox:"0 0 16 16","aria-hidden":"true",children:t.jsx("path",{d:"M8 12.5v-9M4.25 7.25 8 3.5l3.75 3.75"})})})]})]})]})}function Ot({author:e}){const[i,c]=d.useState(!1);return e.avatar&&typeof e.avatar!="string"?t.jsx("span",{className:"ui-ctc__avatar",children:e.avatar}):typeof e.avatar=="string"&&!i?t.jsx("img",{className:"ui-ctc__avatar",src:e.avatar,alt:"",width:20,height:20,loading:"lazy",onError:()=>c(!0)}):t.jsx("span",{className:"ui-ctc__avatar ui-ctc__avatar--initials","aria-hidden":"true",children:ta(e.name)})}function aa(){const e=d.useId();return t.jsxs("svg",{viewBox:"0 0 24 24",width:"24",height:"24","aria-hidden":"true",children:[t.jsx("defs",{children:t.jsxs("linearGradient",{id:`${e}-fill`,x1:"3",y1:"3",x2:"21",y2:"21",gradientUnits:"userSpaceOnUse",children:[t.jsx("stop",{offset:"0",stopColor:"#5b9dff"}),t.jsx("stop",{offset:"0.5",stopColor:"#2f6bff"}),t.jsx("stop",{offset:"1",stopColor:"#8b5cf6"})]})}),t.jsx("circle",{cx:"12",cy:"12",r:"12",fill:`url(#${e}-fill)`})]})}const Bt=({d:e})=>t.jsx("svg",{viewBox:"0 0 16 16",className:"ui-ctc__glyph","aria-hidden":"true",children:t.jsx("path",{d:e})});function ra(e){const i=d.useRef(null);return d.useLayoutEffect(()=>{const c=i.current,l=e.current;if(!c||!l)return;const a=()=>{c.style.height=`${l.offsetHeight}px`};a();const g=new ResizeObserver(a);g.observe(l);const f=requestAnimationFrame(()=>c.setAttribute("data-smooth",""));return()=>{g.disconnect(),cancelAnimationFrame(f)}},[e]),i}const na=`
/* Colors and motion as variables – override them on .ui-ctc */
.ui-ctc {
  --ui-ctc-card: var(--aui-surface, #ffffff);
  --ui-ctc-strong: var(--aui-ink, #000000);
  --ui-ctc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-ctc-text: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-ctc-muted: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-ctc-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.27));
  --ui-ctc-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-ctc-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-ctc-tree: rgba(0, 0, 0, 0.1);
  --ui-ctc-fill: rgba(0, 0, 0, 0.06);
  --ui-ctc-wash: var(--aui-subtle, rgba(0, 0, 0, 0.03));
  --ui-ctc-solid: var(--aui-primary, rgba(0, 0, 0, 0.88));
  --ui-ctc-on-solid: var(--aui-on-primary, #fcfcfc);
  --ui-ctc-accent: rgba(0, 96, 226, 0.765);
  --ui-ctc-ok: var(--aui-success, #1e8a4f);
  --ui-ctc-shine: rgba(255, 255, 255, 0.82);
  --ui-ctc-avatar-ring: rgba(0, 0, 0, 0.08);
  /* Strokes are shadows: a 0.5px hairline plus a soft lift */
  --ui-ctc-shadow: var(--aui-shadow-card, 0 0 0 0.5px var(--aui-border, rgba(0, 0, 0, 0.06)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05));
  --ui-ctc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-ctc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  box-sizing: border-box;
  container-type: inline-size;
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 420px;
  overflow: hidden;
  border-radius: var(--aui-radius-lg, 10px);
  background: var(--ui-ctc-card);
  box-shadow: var(--ui-ctc-shadow);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  color: var(--ui-ctc-ink);
  -webkit-font-smoothing: antialiased;
  -webkit-tap-highlight-color: transparent;
}
.ui-ctc *, .ui-ctc *::before, .ui-ctc *::after { box-sizing: border-box; }
:where(.ui-ctc) button {
  appearance: none;
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  font: inherit;
  color: inherit;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}
:where(.ui-ctc) svg { display: block; flex: none; }
.ui-ctc button:focus-visible { outline: 2px solid var(--ui-ctc-focus); outline-offset: 2px; }
.ui-ctc__glyph { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 1.1; stroke-linecap: round; stroke-linejoin: round; }

/* ---------- Header ---------- */
.ui-ctc__head {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 48px;
  padding: 10px 10px 10px 16px;
  border-bottom: 0.5px solid var(--ui-ctc-line);
}
/* A long title takes two lines at most – the count and close stay in place */
.ui-ctc__title { display: -webkit-box; min-width: 0; overflow: hidden; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow-wrap: anywhere; margin: 0; font-size: 13px; font-weight: 500; line-height: 20px; color: var(--ui-ctc-strong); }
.ui-ctc__count { flex: none; margin-right: auto; white-space: nowrap; font-size: 12px; line-height: 16px; color: var(--ui-ctc-muted); font-variant-numeric: tabular-nums; }
/* Close: a ghost icon button */
.ui-ctc__icon-btn {
  display: grid;
  place-items: center;
  flex: none;
  width: 28px;
  height: 28px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  color: var(--ui-ctc-icon);
  transition: background-color 160ms ease, color 160ms ease;
}
.ui-ctc__icon-btn:hover { background: var(--ui-ctc-wash); color: var(--ui-ctc-ink); }

/* ---------- The conversation ---------- */
.ui-ctc__scroll {
  display: grid;
  gap: 16px;
  align-content: start;
  min-height: var(--ui-ctc-min-height, 0px);
  max-height: var(--ui-ctc-max-height, 340px);
  padding: 16px 16px 12px;
  overflow-y: auto;
  scrollbar-width: none;
  /* Soft edges at the top and towards the reply row, so nothing ends in a hard cut */
  -webkit-mask-image: linear-gradient(transparent, #000 12px, #000 calc(100% - 10px), transparent);
  mask-image: linear-gradient(transparent, #000 12px, #000 calc(100% - 10px), transparent);
}
.ui-ctc__scroll::-webkit-scrollbar { display: none; }
/* Each message builds up piece by piece: name row, text, status – the assistant's first reply a beat later */
.ui-ctc__msg { --ui-ctc-d: 0ms; min-width: 0; }
.ui-ctc__msg[data-delayed] { --ui-ctc-d: 700ms; }
.ui-ctc__msg > * { animation: ui-ctc-in 420ms var(--ui-ctc-ease) both; animation-delay: var(--ui-ctc-d); }
.ui-ctc__msg > :nth-child(2) { animation-delay: calc(var(--ui-ctc-d) + 80ms); }
.ui-ctc__msg > :nth-child(3) { animation-delay: calc(var(--ui-ctc-d) + 160ms); }
.ui-ctc__meta { display: flex; align-items: center; gap: 8px; min-width: 0; }
.ui-ctc__avatar {
  display: grid;
  place-items: center;
  flex: none;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  object-fit: cover;
  overflow: hidden;
}
img.ui-ctc__avatar { box-shadow: 0 0 0 0.5px var(--ui-ctc-avatar-ring); }
.ui-ctc__avatar svg { width: 100%; height: 100%; }
.ui-ctc__avatar--initials { background: var(--ui-ctc-fill); font-size: 9px; font-weight: 500; line-height: 1; color: var(--ui-ctc-text); }
.ui-ctc__name { min-width: 0; overflow: hidden; font-size: 13px; font-weight: 500; line-height: 20px; white-space: nowrap; text-overflow: ellipsis; color: var(--ui-ctc-strong); }
.ui-ctc__time { flex: none; margin-left: auto; font-size: 12px; line-height: 16px; white-space: nowrap; color: var(--ui-ctc-faint); font-variant-numeric: tabular-nums; }
/* Text and status line up with the name, not the avatar */
.ui-ctc__text { margin: 4px 0 0 28px; font-size: 13px; line-height: 20px; overflow-wrap: anywhere; white-space: pre-line; text-align: start; color: var(--ui-ctc-ink); }
/* "/edit": a small gray tag */
.ui-ctc__command {
  display: inline-block;
  margin-right: 1px;
  padding: 0 5px;
  border-radius: var(--aui-radius-sm, 5px);
  background: var(--aui-subtle, var(--ui-ctc-fill));
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
  color: var(--ui-ctc-text);
}

/* Status: a ghost row – a green check, the line, and a chevron to fold the details open */
.ui-ctc__status { margin: 4px 0 0 22px; }
.ui-ctc__status-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  max-width: 100%;
  height: 28px;
  padding: 0 4px 0 6px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  color: var(--ui-ctc-ink);
  transition: background-color 160ms ease;
}
.ui-ctc__status-btn:hover:not(:disabled) { background: var(--ui-ctc-wash); }
.ui-ctc__status-btn:disabled { cursor: default; }
.ui-ctc__status-text { min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.ui-ctc__check { width: 16px; height: 16px; fill: var(--ui-ctc-ok); }
.ui-ctc__chevron { display: grid; flex: none; color: var(--ui-ctc-icon); transition: transform 260ms var(--ui-ctc-ease), color 160ms ease; }
.ui-ctc__status-btn:hover .ui-ctc__chevron { color: var(--ui-ctc-ink); }
.ui-ctc__status-btn[aria-expanded="true"] .ui-ctc__chevron { transform: rotate(180deg); }
.ui-ctc__details {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 320ms var(--ui-ctc-ease);
}
.ui-ctc__details[data-open] { grid-template-rows: 1fr; }
.ui-ctc__details ul {
  min-height: 0;
  overflow: hidden;
  margin: 0;
  padding: 0 0 0 28px;
  list-style: none;
}
.ui-ctc__details li {
  position: relative;
  margin-top: 4px;
  font-size: 13px;
  line-height: 20px;
  overflow-wrap: anywhere;
  text-align: start;
  color: var(--ui-ctc-text);
  /* Closing: lines fade out quickly while the box folds */
  opacity: 0;
  transform: translateY(-4px);
  transition: opacity 160ms ease, transform 220ms var(--ui-ctc-ease);
}
/* Opening: lines come in one after another */
.ui-ctc__details[data-open] li {
  opacity: 1;
  transform: none;
  transition-duration: 320ms, 420ms;
  transition-delay: calc(60ms + var(--i, 0) * 60ms);
}
/* Thin tree lines: each line gets its own corner – down on the axis of the check icon, then a rounded turn right */
.ui-ctc__details li:first-child { margin-top: 2px; }
.ui-ctc__details li::before {
  content: "";
  position: absolute;
  left: -14.5px;
  top: -3px;
  width: 9px;
  height: 13.5px;
  border-left: 1px solid var(--ui-ctc-tree);
  border-bottom: 1px solid var(--ui-ctc-tree);
  border-bottom-left-radius: 5px;
}
/* The first branch starts with a small gap under the check icon */
.ui-ctc__details li:first-child::before { top: -6px; height: 16.5px; }

/* "Thinking…": a lighter band sweeps across the gray text */
.ui-ctc__thinking { position: relative; display: inline-block; color: var(--ui-ctc-muted); }
.ui-ctc__thinking::after {
  content: attr(data-text);
  content: attr(data-text) / "";
  position: absolute;
  inset: 0;
  white-space: nowrap;
  color: transparent;
  background: linear-gradient(90deg, transparent 38%, var(--ui-ctc-shine) 50%, transparent 62%) 100% 0 / 300% 100% no-repeat;
  -webkit-background-clip: text;
  background-clip: text;
  animation: ui-ctc-sweep 1.4s linear infinite;
  pointer-events: none;
}

/* ---------- Reply row: lies right in the card ---------- */
.ui-ctc__composer {
  flex: none;
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0;
  padding: 4px 10px 10px 16px;
}
.ui-ctc__input {
  flex: 1;
  min-width: 0;
  height: 28px;
  margin: 0;
  padding: 0;
  border: 0;
  outline: none;
  background: transparent;
  font: inherit;
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-ctc-strong);
  caret-color: var(--ui-ctc-accent);
}
.ui-ctc__input::placeholder { color: var(--ui-ctc-faint); opacity: 1; }
/* Send: the dark chip – a quiet gray tile until there is something to send */
.ui-ctc__send {
  display: grid;
  place-items: center;
  flex: none;
  width: 28px;
  height: 28px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  background: var(--ui-ctc-solid);
  color: var(--ui-ctc-on-solid);
  transition: background-color 180ms ease, color 180ms ease, transform 160ms var(--ui-ctc-ease);
}
.ui-ctc__send:disabled { background: var(--ui-ctc-fill); color: var(--ui-ctc-faint); cursor: default; }
.ui-ctc__send:not(:disabled):active { transform: scale(0.94); }
.ui-ctc__send svg { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; }

@keyframes ui-ctc-in { from { opacity: 0; transform: translateY(4px); } }
@keyframes ui-ctc-sweep { from { background-position: 100% 0; } to { background-position: 0% 0; } }

/* Height changes glide instead of jumping */
.ui-ctc__morph { flex: none; overflow: hidden; }
.ui-ctc__morph[data-smooth] { transition: height 380ms var(--ui-ctc-ease); }

/* Narrow containers: a little less padding */
@container (max-width: 340px) {
  .ui-ctc__head { padding-left: 12px; }
  .ui-ctc__scroll { padding-left: 12px; padding-right: 12px; }
  .ui-ctc__composer { padding-left: 12px; }
}
/* Touch screens: taller hit targets */
@media (pointer: coarse) {
  .ui-ctc__icon-btn, .ui-ctc__send { width: 34px; height: 34px; }
  .ui-ctc__status-btn { height: 34px; }
  .ui-ctc__input { height: 34px; }
  .ui-ctc__details li:first-child::before { top: -9px; height: 19.5px; }
}
@media (prefers-reduced-motion: reduce) {
  .ui-ctc__msg > *, .ui-ctc__thinking::after { animation: none; }
  .ui-ctc__details, .ui-ctc__details li, .ui-ctc__chevron, .ui-ctc__morph[data-smooth] { transition: none; }
}

/* Text fields: no focus box while typing – also against global :focus-visible rules of the host page */
.ui-ctc input:not([type="checkbox"]):not([type="radio"]):focus-visible,
.ui-ctc textarea:focus-visible,
.ui-ctc [contenteditable]:focus-visible { outline: none; }

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-ctc {
  --ui-ctc-card: var(--aui-surface, #1c1c1e);
  --ui-ctc-strong: var(--aui-ink, #ffffff);
  --ui-ctc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-ctc-text: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-ctc-muted: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-ctc-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.3));
  --ui-ctc-icon: var(--aui-muted, rgba(255, 255, 255, 0.5));
  --ui-ctc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-ctc-tree: rgba(255, 255, 255, 0.14);
  --ui-ctc-fill: rgba(255, 255, 255, 0.08);
  --ui-ctc-wash: var(--aui-subtle, rgba(255, 255, 255, 0.04));
  --ui-ctc-solid: var(--aui-primary, rgba(255, 255, 255, 0.92));
  --ui-ctc-on-solid: var(--aui-on-primary, #161618);
  --ui-ctc-accent: var(--aui-blue, #4fb0fe);
  --ui-ctc-ok: var(--aui-green, #5fc88a);
  --ui-ctc-shine: #ffffff;
  --ui-ctc-avatar-ring: rgba(255, 255, 255, 0.1);
  --ui-ctc-shadow: var(--aui-shadow-card, 0 0 0 0.5px var(--aui-border, rgba(255, 255, 255, 0.1)), 0 1px 2px 0 rgba(0, 0, 0, 0.4));
  --ui-ctc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;Z("e",Object.freeze(Object.defineProperty({__proto__:null,AssistantMark:aa,CommentThread:ia},Symbol.toStringTag,{value:"Module"})));function oa(e,i){const c=Math.max(0,Math.round((i-e)/1e3));if(c<45)return"just now";const l=Math.round(c/60);if(l<60)return`${l}min ago`;const a=Math.round(l/60);if(a<24)return`${a}h ago`;const g=Math.round(a/24);return g<30?`${g}d ago`:g<365?`${Math.round(g/30)}mo ago`:`${Math.round(g/365)}y ago`}const ca=new Intl.NumberFormat("en"),sa=e=>e.split(/\s+/).map(i=>Array.from(i).find(c=>/[\p{L}\p{N}]/u.test(c))).filter(Boolean).slice(0,2).join("").toUpperCase();function da({title:e="Comment",messages:i,currentUser:c,assistant:l,onReply:a,onClose:g,className:f}){const[p,h]=d.useState(i),[o]=d.useState(()=>new Set(i.filter(j=>j.author.assistant).map(j=>j.id))),[x,v]=d.useState(new Set),[n,_]=d.useState(""),[b,k]=d.useState(!1),[M,T]=d.useState(()=>Date.now()),D=d.useRef(null),P=ua(D);d.useEffect(()=>{const j=window.setInterval(()=>T(Date.now()),3e4);return()=>window.clearInterval(j)},[]),d.useEffect(()=>{D.current?.scrollTo({top:D.current.scrollHeight,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})},[p.length,b]);const C=async()=>{const j=n.trim();if(!j||b)return;_(""),T(Date.now()),z(!0),h(s=>[...s,{id:`m-${Date.now()}`,author:c,createdAt:Date.now(),text:j}]);const R=a?.(j);if(R){k(!0);try{const s=await R;s&&h(m=>[...m,{...s,createdAt:Date.now()}])}finally{k(!1),T(Date.now())}}},z=j=>{const R=D.current;R&&(R.style.maxHeight=j?`${R.offsetHeight}px`:"")},L=j=>{z(!1),v(R=>{const s=new Set(R);return s.has(j)?s.delete(j):s.add(j),s})};return t.jsxs(t.Fragment,{children:[t.jsx("style",{href:"ui-comment-thread",precedence:"default",children:pa}),t.jsxs("section",{className:["ui-ct",f].filter(Boolean).join(" "),"aria-label":e,children:[t.jsxs("header",{className:"ui-ct__head",children:[t.jsx("h3",{className:"ui-ct__title",title:e,dir:"auto",children:e}),t.jsxs("span",{className:"ui-ct__count",children:[ca.format(p.length)," ",p.length===1?"message":"messages"]}),g&&t.jsx("button",{type:"button",className:"ui-ct__icon-btn","aria-label":"Close comment",onClick:g,children:t.jsx(Ue,{d:"m4 4 8 8M12 4l-8 8"})})]}),t.jsx("div",{className:"ui-ct__card ui-ct__morph",ref:P,children:t.jsxs("div",{className:"ui-ct__scroll",ref:D,"aria-live":"polite",children:[p.map(j=>{const R=x.has(j.id),s=/^\/edit\b/i.test(j.text.trim());return t.jsxs("article",{className:"ui-ct__msg","data-delayed":o.has(j.id)||void 0,children:[t.jsxs("div",{className:"ui-ct__meta",children:[t.jsx(Ft,{author:j.author}),t.jsx("span",{className:"ui-ct__name",title:j.author.name,dir:"auto",children:j.author.name}),t.jsx("time",{className:"ui-ct__time",dateTime:new Date(j.createdAt).toISOString(),children:oa(+j.createdAt,M)})]}),j.text&&t.jsx("p",{className:"ui-ct__text",dir:"auto",children:s?t.jsxs(t.Fragment,{children:[t.jsx("span",{className:"ui-ct__command",children:"/Edit"})," ",j.text.trim().replace(/^\/edit\s*/i,"")]}):j.text}),j.status&&t.jsxs("div",{className:"ui-ct__status",children:[t.jsxs("button",{type:"button",className:"ui-ct__status-btn","aria-expanded":R,disabled:!j.details?.length,onClick:()=>L(j.id),children:[t.jsx("span",{className:"ui-ct__check",children:t.jsx(Ue,{d:"m4 8.3 2.6 2.6L12 5.4",size:12})}),t.jsx("span",{className:"ui-ct__status-text",title:j.status,dir:"auto",children:j.status}),!!j.details?.length&&t.jsx("span",{className:"ui-ct__chevron",children:t.jsx(Ue,{d:"m4.5 6.25 3.5 3.5 3.5-3.5",size:14})})]}),!!j.details?.length&&t.jsx("div",{className:"ui-ct__details","data-open":R||void 0,inert:!R,children:t.jsx("ul",{children:j.details.map((m,$)=>t.jsx("li",{dir:"auto",style:{"--i":$},children:m},$))})})]})]},j.id)}),b&&l&&t.jsxs("article",{className:"ui-ct__msg","aria-label":`${l.name} is thinking`,children:[t.jsxs("div",{className:"ui-ct__meta",children:[t.jsx(Ft,{author:l}),t.jsx("span",{className:"ui-ct__name",children:l.name})]}),t.jsx("p",{className:"ui-ct__thinking",children:"Thinking…"})]})]})}),t.jsxs("form",{className:"ui-ct__composer",onSubmit:j=>{j.preventDefault(),C()},children:[t.jsx("input",{className:"ui-ct__input",value:n,onChange:j=>_(j.target.value),placeholder:l?`Reply, or ask @${l.name}…`:"Add comment…","aria-label":"Reply"}),t.jsx("button",{type:"submit",className:"ui-ct__send","aria-label":"Send reply",disabled:!n.trim()||b,children:t.jsx(Ue,{d:"M8 13V3M3.5 7.5 8 3l4.5 4.5",size:14})})]})]})]})}function Ft({author:e}){const[i,c]=d.useState(!1);return e.avatar&&typeof e.avatar!="string"?t.jsx("span",{className:"ui-ct__avatar",children:e.avatar}):typeof e.avatar=="string"&&!i?t.jsx("img",{className:"ui-ct__avatar",src:e.avatar,alt:"",width:24,height:24,loading:"lazy",onError:()=>c(!0)}):t.jsx("span",{className:"ui-ct__avatar ui-ct__avatar--initials","aria-hidden":"true",children:sa(e.name)})}function la(){const e=d.useId();return t.jsxs("svg",{viewBox:"0 0 24 24",width:"24",height:"24","aria-hidden":"true",children:[t.jsx("defs",{children:t.jsxs("linearGradient",{id:`${e}-fill`,x1:"3",y1:"3",x2:"21",y2:"21",gradientUnits:"userSpaceOnUse",children:[t.jsx("stop",{offset:"0",stopColor:"#5b9dff"}),t.jsx("stop",{offset:"0.5",stopColor:"#2f6bff"}),t.jsx("stop",{offset:"1",stopColor:"#8b5cf6"})]})}),t.jsx("circle",{cx:"12",cy:"12",r:"12",fill:`url(#${e}-fill)`})]})}const Ue=({d:e,size:i=16})=>t.jsx("svg",{viewBox:"0 0 16 16",width:i,height:i,fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:t.jsx("path",{d:e})});function ua(e){const i=d.useRef(null);return d.useLayoutEffect(()=>{const c=i.current,l=e.current;if(!c||!l)return;const a=()=>{c.style.height=`${l.offsetHeight}px`};a();const g=new ResizeObserver(a);g.observe(l);const f=requestAnimationFrame(()=>c.setAttribute("data-smooth",""));return()=>{g.disconnect(),cancelAnimationFrame(f)}},[e]),i}const pa=`
.ui-ct {
  --ui-ct-tray: var(--aui-subtle, #f0f0f0);
  --ui-ct-card: var(--aui-surface, #ffffff);
  --ui-ct-ink: var(--aui-ink, #171717);
  --ui-ct-text: var(--aui-ink, #404040);
  --ui-ct-muted: var(--aui-muted, #8f8f8f);
  --ui-ct-accent: var(--aui-blue, #4fb0fe);
  --ui-ct-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-ct-ok: var(--aui-success, #1e8a4f);
  --ui-ct-accent-text: var(--aui-blue, #4fb0fe);
  --ui-ct-border: var(--aui-border, #e5e5e5);
  --ui-ct-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);
  --ui-ct-hover: var(--aui-subtle, rgba(0, 0, 0, 0.05));
  --ui-ct-row-hover: var(--aui-subtle, #f5f5f5);
  --ui-ct-initials: #eef7ff;
  --ui-ct-dot: #d4d4d4;
  --ui-ct-subtle: var(--aui-placeholder, #a3a3a3);
  --ui-ct-avatar-ring: rgba(0, 0, 0, 0.06);
  --ui-ct-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  box-sizing: border-box;
  width: 100%;
  max-width: 420px;
  /* Like the Chat Composer: a gray tray with heading and reply field, the white card sits on top of it */
  background: var(--ui-ct-tray);
  /* The gray tray frames the white card on every side */
  padding: 6px;
  border-radius: calc(var(--aui-radius-lg, 16px) + 6px);
  font-family: var(--aui-font, "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  color: var(--ui-ct-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-ct *, .ui-ct *::before, .ui-ct *::after { box-sizing: border-box; }
.ui-ct button { margin: 0; font: inherit; color: inherit; cursor: pointer; }
.ui-ct button:focus-visible { outline: 2px solid var(--ui-ct-focus); outline-offset: 2px; }

.ui-ct__head {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 46px;
  padding: 6px 10px 6px 18px;
}
/* A long title takes two lines at most – the count and close stay in place */
.ui-ct__title { display: -webkit-box; min-width: 0; overflow: hidden; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow-wrap: anywhere; margin: 0; font-size: 15px; font-weight: 500; line-height: 22px; }
.ui-ct__count { flex: none; margin-right: auto; white-space: nowrap; font-size: 12.5px; color: var(--ui-ct-muted); }
.ui-ct__icon-btn {
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  padding: 0;
  border: 0;
  border-radius: calc(var(--aui-radius-sm, 7px) + 1px);
  background: transparent;
  color: var(--ui-ct-muted) !important;
  transition: background-color 140ms ease, color 140ms ease;
}
.ui-ct__icon-btn:hover { background: var(--ui-ct-hover); color: var(--ui-ct-ink) !important; }

.ui-ct__card {
  background: var(--ui-ct-card);
  border: 1px solid var(--ui-ct-border);
  border-radius: var(--aui-radius-lg, 16px);
  box-shadow: var(--ui-ct-shadow);
}
.ui-ct__scroll {
  display: grid;
  gap: 18px;
  align-content: start;
  min-height: var(--ui-ct-min-height, 0px);
  max-height: var(--ui-ct-max-height, 340px);
  padding: 16px 18px 18px;
  overflow-y: auto;
  scrollbar-width: thin;
}
/* Each message builds up piece by piece: name row, text, status – the assistant's first reply a beat later */
.ui-ct__msg { --ui-ct-d: 0ms; min-width: 0; }
.ui-ct__msg[data-delayed] { --ui-ct-d: 700ms; }
.ui-ct__msg > * { animation: ui-ct-in 420ms var(--ui-ct-ease) both; animation-delay: var(--ui-ct-d); }
.ui-ct__msg > :nth-child(2) { animation-delay: calc(var(--ui-ct-d) + 80ms); }
.ui-ct__msg > :nth-child(3) { animation-delay: calc(var(--ui-ct-d) + 160ms); }
.ui-ct__meta { display: flex; align-items: center; gap: 9px; min-width: 0; }
.ui-ct__avatar {
  display: grid;
  place-items: center;
  flex: none;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  object-fit: cover;
  overflow: hidden;
}
img.ui-ct__avatar { box-shadow: 0 0 0 1px var(--ui-ct-avatar-ring); }
.ui-ct__avatar svg { width: 100%; height: 100%; }
.ui-ct__avatar--initials { background: var(--ui-ct-initials); font-size: 9px; font-weight: 600; color: var(--ui-ct-accent-text); }
.ui-ct__name { min-width: 0; overflow: hidden; font-size: 14px; font-weight: 500; line-height: 20px; white-space: nowrap; text-overflow: ellipsis; }
.ui-ct__time { flex: none; margin-left: auto; white-space: nowrap; font-size: 12.5px; color: var(--ui-ct-muted); font-variant-numeric: tabular-nums; }
.ui-ct__text { margin: 8px 0 0; font-size: 14px; line-height: 21px; overflow-wrap: anywhere; white-space: pre-line; text-align: start; color: var(--ui-ct-text); }
.ui-ct__command { color: var(--ui-ct-muted); }

.ui-ct__status { margin-top: 8px; }
.ui-ct__status-btn {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  max-width: 100%;
  height: 26px;
  padding: 0 6px 0 8px;
  border: 0;
  border-radius: calc(var(--aui-radius-sm, 7px) + 1px);
  background: transparent;
  font-size: 14px !important;
  transition: background-color 140ms ease;
}
/* The global button reset sets margin: 0 – shift the row so the check icon sits centered under the avatars */
.ui-ct .ui-ct__status-btn { margin-left: -4px; }
.ui-ct__status-btn:hover:not(:disabled) { background: var(--ui-ct-row-hover); }
.ui-ct__status-btn:disabled { cursor: default; }
.ui-ct__status-text { min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.ui-ct__check, .ui-ct__chevron { flex: none; }
.ui-ct__check {
  display: grid;
  place-items: center;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: var(--ui-ct-ok);
  color: #fff;
}
.ui-ct__chevron { display: grid; color: var(--ui-ct-muted); transition: transform 260ms var(--ui-ct-ease); }
.ui-ct__status-btn[aria-expanded="true"] .ui-ct__chevron { transform: rotate(180deg); }
.ui-ct__details {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 320ms var(--ui-ct-ease);
}
.ui-ct__details[data-open] { grid-template-rows: 1fr; }
.ui-ct__details ul {
  min-height: 0;
  overflow: hidden;
  margin: 0;
  padding: 0 0 0 28px;
  list-style: none;
}
.ui-ct__details li {
  position: relative;
  margin-top: 6px;
  font-size: 13px;
  line-height: 19px;
  overflow-wrap: anywhere;
  text-align: start;
  color: var(--ui-ct-muted);
  /* Closing: lines fade out quickly while the box folds */
  opacity: 0;
  transform: translateY(-4px);
  transition: opacity 160ms ease, transform 220ms var(--ui-ct-ease);
}
/* Opening: lines come in one after another */
.ui-ct__details[data-open] li {
  opacity: 1;
  transform: none;
  transition-duration: 320ms, 420ms;
  transition-delay: calc(60ms + var(--i, 0) * 60ms);
}
/* Tree lines instead of dots: each line gets its own corner – down on the axis of the check icon, then a rounded turn right */
.ui-ct__details li:first-child { margin-top: 5px; }
.ui-ct__details li::before {
  content: "";
  position: absolute;
  left: -16.625px;
  top: -3px;
  width: 10.5px;
  height: 13px;
  border-left: 1.25px solid var(--ui-ct-dot);
  border-bottom: 1.25px solid var(--ui-ct-dot);
  border-bottom-left-radius: 5px;
}
/* The first branch starts with a small gap under the check icon */
.ui-ct__details li:first-child::before {
  top: -5px;
  height: 15px;
}

.ui-ct__thinking {
  display: inline-block;
  margin: 8px 0 0;
  font-size: 14px;
  background: linear-gradient(90deg, var(--ui-ct-subtle) 0%, var(--ui-ct-subtle) 35%, rgba(255, 255, 255, 0.9) 50%, var(--ui-ct-subtle) 65%, var(--ui-ct-subtle) 100%);
  background-size: 300% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: ui-ct-shine 1.6s linear infinite;
}

.ui-ct__composer {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 9px 9px 18px;
}
.ui-ct__input {
  flex: 1;
  min-width: 0;
  height: 32px;
  border: 0;
  outline: none;
  background: transparent;
  font: inherit;
  font-size: 14px;
  color: var(--ui-ct-ink);
}
.ui-ct__input::placeholder { color: var(--ui-ct-subtle); }
.ui-ct__send {
  display: grid;
  place-items: center;
  flex: none;
  width: 30px;
  height: 30px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: linear-gradient(#323137, #201e25);
  box-shadow: 0 0 0 1px #0d0d0d, 0 2px 4px rgba(0, 0, 0, 0.1);
  color: #fff !important;
  transition: opacity 160ms ease, transform 160ms ease;
}
.ui-ct__send:disabled { opacity: 0.3; cursor: default; }
.ui-ct__send:not(:disabled):active { transform: scale(0.94); }

@keyframes ui-ct-in { from { opacity: 0; transform: translateY(4px); } }
@keyframes ui-ct-shine { from { background-position: 100% 0; } to { background-position: 0% 0; } }
@media (prefers-reduced-motion: reduce) {
  .ui-ct__msg > *, .ui-ct__thinking { animation: none; }
  .ui-ct__details, .ui-ct__details li, .ui-ct__chevron { transition: none; }
}

/* Height changes glide instead of jumping */
.ui-ct__morph { overflow: hidden; }
.ui-ct__morph[data-smooth] { transition: height 380ms var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1)); }
@media (prefers-reduced-motion: reduce) { .ui-ct__morph[data-smooth] { transition: none; } }


/* Text fields: no focus box while typing – also against global :focus-visible rules of the host page */
.ui-ct input:not([type="checkbox"]):not([type="radio"]):focus-visible,
.ui-ct textarea:focus-visible,
.ui-ct [contenteditable]:focus-visible { outline: none; }
/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-ct {
  --ui-ct-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  --ui-ct-tray: var(--aui-subtle, #161618);
  --ui-ct-card: var(--aui-surface, #232326);
  --ui-ct-ink: var(--aui-ink, #ededed);
  --ui-ct-text: var(--aui-ink, #c4c4c4);
  --ui-ct-muted: var(--aui-muted, #8f8f8f);
  --ui-ct-ok: #1e8a4f;
  --ui-ct-accent-text: var(--aui-info, #4fb0fe);
  --ui-ct-border: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-ct-shadow: 0 1px 2px rgba(0, 0, 0, 0.4);
  --ui-ct-hover: var(--aui-subtle, rgba(255, 255, 255, 0.06));
  --ui-ct-row-hover: var(--aui-subtle, rgba(255, 255, 255, 0.06));
  --ui-ct-initials: color-mix(in srgb, var(--aui-blue, #4fb0fe) 16%, transparent);
  --ui-ct-dot: rgba(255, 255, 255, 0.14);
  --ui-ct-subtle: var(--aui-placeholder, #6b6b70);
  --ui-ct-avatar-ring: rgba(255, 255, 255, 0.08);
}
:where(.dark, [data-theme="dark"]) .ui-ct__send {
  background: linear-gradient(#f4f4f5, #e4e4e7);
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.6), 0 2px 4px rgba(0, 0, 0, 0.35), inset 0 1px 0 #ffffff;
  color: #121213 !important;
}
`;Z("f",Object.freeze(Object.defineProperty({__proto__:null,AssistantMark:la,CommentThread:da},Symbol.toStringTag,{value:"Module"})));const ha=500,fa=10,ma=e=>e.key==="ContextMenu"||e.shiftKey&&e.key==="F10",ga='button, [href], input, select, textarea, summary, [tabindex]:not([tabindex="-1"])',ct=e=>!!e?.closest('input, textarea, select, [contenteditable=""], [contenteditable="true"]');function xa({children:e,items:i,title:c,"aria-label":l="Actions",disabled:a,onOpenChange:g,width:f,menuClassName:p}){const h=d.useId(),o=d.useRef(null),[x,v]=d.useState(null),n=d.useRef(0),_=d.useRef(0),b=d.useRef(null),k=d.useRef(g);k.current=g;const M=s=>{const m=typeof i=="function"?i(s):i;return Array.isArray(m)?m.filter(Boolean):[]},T=(s,m,$,r)=>{if(a||!M($).length)return!1;const u=document.activeElement?.shadowRoot?.activeElement??document.activeElement,E=o.current,I=$.closest(ga),O=u&&E?.contains(u)?u:I&&E?.contains(I)?I:E&&E.tabIndex>=0?E:null;return v({x:s,y:m,target:$,back:O,keyboard:r,n:++n.current}),k.current?.(!0,$),!0},D=s=>{const m=x?.back??null;s==="now"&&m?.focus({preventScroll:!0}),v(null),k.current?.(!1,null),s===!0&&_a(m)};d.useEffect(()=>()=>window.clearTimeout(b.current?.timer),[]);const P=()=>{window.clearTimeout(b.current?.timer),b.current=null};if(!d.isValidElement(e))return t.jsx(t.Fragment,{children:e});const C=e.props,z=(s,m)=>C[s]?.(m),L=(s,m)=>$=>{z(s,$),$.defaultPrevented||m($)},j=d.cloneElement(e,{ref:s=>{o.current=s;const m=C.ref;typeof m=="function"?m(s):m&&(m.current=s)},style:a?C.style:{WebkitTouchCallout:"none",...C.style},onContextMenu:L("onContextMenu",s=>{if(Date.now()-_.current<600)return s.preventDefault();const m=s.target;if(a||ct(m))return;const $=!!b.current;P(),T(s.clientX,s.clientY,m,!1)&&(s.preventDefault(),$&&(_.current=Date.now()))}),onKeyDown:L("onKeyDown",s=>{if(!ma(s)||a)return;const m=s.target;if(ct(m))return;const $=m.getBoundingClientRect(),u=getComputedStyle(m).direction==="rtl"?$.right-Math.min(12,$.width/2):$.left+Math.min(12,$.width/2);T(u,$.top+Math.min($.height,26),m,!0)&&(s.preventDefault(),_.current=Date.now())}),onPointerDown:L("onPointerDown",s=>{if(P(),s.pointerType!=="touch"||a||ct(s.target))return;const m=s.target,{clientX:$,clientY:r}=s;b.current={x:$,y:r,timer:window.setTimeout(()=>{b.current=null,T($,r,m,!1)&&(_.current=Date.now())},ha)}}),onPointerMove:L("onPointerMove",s=>{const m=b.current;m&&Math.hypot(s.clientX-m.x,s.clientY-m.y)>fa&&P()}),onPointerUp:L("onPointerUp",P),onPointerCancel:L("onPointerCancel",P),onClickCapture:s=>{Date.now()-_.current<600&&(s.preventDefault(),s.stopPropagation()),z("onClickCapture",s)}}),R=x?M(x.target):[];return t.jsxs(t.Fragment,{children:[t.jsx("style",{href:"ui-context-menu-clean",precedence:"default",children:Ea}),j,x&&R.length>0&&t.jsx(va,{id:`${h}-menu`,at:x,items:R,title:c,label:l,width:f,className:p,onClose:D},x.n)]})}function va({id:e,at:i,items:c,title:l,label:a,width:g,className:f,onClose:p}){const h=d.useRef(null),o=d.useRef(p);o.current=p;const x=`${e}-title`;d.useLayoutEffect(()=>{const n=h.current;if(!n)return;Wt(n);const _=getComputedStyle(i.target).direction==="rtl",b=()=>Kt(n,new DOMRect(i.x,i.y,0,0),"bottom",_?"end":"start",0);b();const k=typeof ResizeObserver>"u"?null:new ResizeObserver(b);return k?.observe(n),()=>{k?.disconnect(),Ut(n)}},[]),d.useEffect(()=>{const n=h.current?.querySelector(":scope > .ui-ctxc__list");if(n){if(!i.keyboard)return n.focus({preventScroll:!0});xe(Ee(n)[0]??n)}},[]),d.useEffect(()=>{const n=M=>M instanceof Node&&!!h.current?.contains(M),_=M=>!n(M.composedPath()[0])&&o.current(!1),b=M=>{const T=M.target;n(T)||(T===document||T instanceof Node&&T.contains(i.target))&&o.current(!1)},k=()=>o.current(!1);return document.addEventListener("pointerdown",_,!0),window.addEventListener("scroll",b,!0),window.addEventListener("resize",k),window.addEventListener("blur",k),()=>{document.removeEventListener("pointerdown",_,!0),window.removeEventListener("scroll",b,!0),window.removeEventListener("resize",k),window.removeEventListener("blur",k)}},[]);const v=n=>n.stopPropagation();return t.jsxs("div",{ref:h,className:["ui-ctxc","ui-ctxc__panel",f].filter(Boolean).join(" "),popover:"manual",style:g!=null?{width:g,maxWidth:"calc(100vw - 16px)"}:void 0,onClick:v,onDoubleClick:v,onPointerDown:v,onMouseDown:v,onContextMenu:n=>{n.preventDefault(),n.stopPropagation()},children:[l&&t.jsx("span",{className:"ui-ctxc__title",id:x,children:l}),t.jsx(Ht,{id:e,items:c,labelledBy:l?x:void 0,label:l?void 0:a,onPick:()=>p(!0),onClose:p})]})}function Ht({id:e,items:i,empty:c,labelledBy:l,label:a,onPick:g,onClose:f,onBack:p}){const h=d.useId(),o=d.useRef(null),[x,v]=d.useState(null),[n,_]=d.useState(null),b=d.useRef(0),k=d.useRef(null),M=d.useRef({text:"",at:0});d.useEffect(()=>()=>window.clearTimeout(b.current),[]);const T=()=>{window.clearTimeout(b.current),k.current=null},D=(r,u,E)=>{window.clearTimeout(b.current),k.current=E,b.current=window.setTimeout(()=>{k.current=null,r()},u)},P=r=>o.current?.querySelector(`:scope > [data-index="${r}"]`)??null,C=(r,u)=>{T(),_(E=>E?.index===r?u?{index:r,focus:u}:E:{index:r,focus:u}),u&&n?.index===r&&xe(Ee(document.getElementById(`${h}-sub`)?.querySelector(".ui-ctxc__list")??null)[0])},z=()=>{const r=n?.index;_(null),r!=null&&xe(P(r))},L=(r,u)=>{const E=i[r];if(!(!E||E.disabled)){if(E.submenu){!u&&n?.index===r&&!n.focus?_(null):C(r,u);return}E.onSelect?.(),E.keepOpen||g()}},j=r=>{const u=Date.now();M.current.text=u-M.current.at>700?r:M.current.text+r,M.current.at=u;const E=M.current.text.toLowerCase(),I=Ee(o.current),O=I.indexOf(document.activeElement?.shadowRoot?.activeElement??document.activeElement),N=E.length===1?O+1:Math.max(O,0);for(let w=0;w<I.length;w++){const S=I[(N+w)%I.length];if((i[Number(S.dataset.index)]?.label??"").toLowerCase().startsWith(E))return xe(S)}},R=r=>{const u=Ee(o.current),E=u.indexOf(document.activeElement?.shadowRoot?.activeElement??document.activeElement),I=E>=0?Number(u[E].dataset.index):-1,O=I>=0?i[I]:void 0,N=()=>{r.preventDefault(),r.stopPropagation()},w=S=>{N(),n&&_(null),u.length&&xe(u[(S+u.length)%u.length])};switch(r.key){case"ArrowDown":return w(E+1);case"ArrowUp":return w(E<0?-1:E-1);case"Home":case"PageUp":return w(0);case"End":case"PageDown":return w(-1);case"ArrowRight":O?.submenu&&(N(),C(I,!0));return;case"ArrowLeft":p&&(N(),p());return;case"Escape":return N(),p?p():f("now");case"Enter":case" ":return N(),r.key===" "&&Date.now()-M.current.at<700?j(" "):L(I,!0);case"Tab":return f("now");default:r.key.length===1&&!r.metaKey&&!r.ctrlKey&&!r.altKey&&(N(),j(r.key))}},s=r=>{const u=r.target;if(u===o.current||u.parentElement!==o.current)return v(null);v({top:u.offsetTop,height:u.offsetHeight,danger:u.hasAttribute("data-danger")})},m=r=>{const u=r.relatedTarget;(!u||u.parentElement!==o.current)&&v(null)},$=n?i[n.index]?.submenu:void 0;return t.jsxs(t.Fragment,{children:[t.jsxs("div",{ref:o,id:e,className:"ui-ctxc__list",role:"menu","aria-orientation":"vertical","aria-labelledby":l,"aria-label":a,tabIndex:-1,onKeyDown:R,onFocus:s,onBlur:m,onPointerLeave:()=>{T(),o.current?.contains(document.activeElement?.shadowRoot?.activeElement??document.activeElement)&&(document.activeElement?.shadowRoot?.activeElement??document.activeElement)!==o.current&&o.current?.focus({preventScroll:!0})},children:[x&&t.jsx("span",{className:"ui-ctxc__glow","aria-hidden":"true","data-danger":x.danger||void 0,style:{transform:`translateY(${x.top}px)`,height:x.height}}),i.length===0&&t.jsx("span",{className:"ui-ctxc__empty",children:c}),i.map((r,u)=>{const E=r.checked!==void 0&&!r.submenu,I=E?r.type==="checkbox"?"menuitemcheckbox":"menuitemradio":"menuitem",O=n?.index===u;return t.jsxs(d.Fragment,{children:[r.divider&&u>0&&t.jsx("span",{className:"ui-ctxc__sep",role:"separator"}),t.jsxs("div",{className:"ui-ctxc__item",role:I,tabIndex:-1,"data-index":u,"aria-checked":E?!!r.checked:void 0,"aria-disabled":r.disabled||void 0,"aria-haspopup":r.submenu?"menu":void 0,"aria-expanded":r.submenu?O:void 0,"aria-controls":r.submenu&&O?`${h}-sub-list`:void 0,"data-danger":r.danger||void 0,"data-rich":r.description?"":void 0,"data-open":O||void 0,onPointerDown:N=>N.preventDefault(),onPointerMove:N=>{const w=N.currentTarget;if(r.disabled){(document.activeElement?.shadowRoot?.activeElement??document.activeElement)!==o.current&&o.current?.focus({preventScroll:!0});return}(document.activeElement?.shadowRoot?.activeElement??document.activeElement)!==w&&w.focus({preventScroll:!0}),r.submenu?O?T():k.current!==u&&D(()=>C(u,!1),90,u):n?k.current!==-1&&D(()=>_(null),220,-1):T()},onClick:N=>L(u,N.detail===0),children:[(r.logo||r.icon)&&t.jsx("span",{className:"ui-ctxc__icon","data-logo":r.logo?"":void 0,"aria-hidden":"true",children:r.logo??t.jsx(ka,{icon:r.icon})}),t.jsxs("span",{className:"ui-ctxc__label",children:[t.jsx("span",{className:"ui-ctxc__text",title:r.label,children:r.label}),r.description&&t.jsx("span",{className:"ui-ctxc__desc",title:r.description,children:r.description})]}),r.shortcut&&t.jsx("kbd",{className:"ui-ctxc__kbd",children:r.shortcut}),r.submenu&&t.jsx("span",{className:"ui-ctxc__more","aria-hidden":"true",children:t.jsx(ya,{})}),E&&t.jsx("span",{className:"ui-ctxc__check","aria-hidden":"true",children:r.checked&&t.jsx(ja,{})})]})]},`${u}-${r.label}`)})]}),n&&$&&t.jsx(ba,{id:`${h}-sub`,listId:`${h}-sub-list`,row:()=>P(n.index),items:$,focus:n.focus,label:i[n.index]?.label,onEnter:()=>T(),onBack:z,onPick:g,onClose:f})]})}function ba({id:e,listId:i,row:c,items:l,focus:a,label:g,onEnter:f,onBack:p,onPick:h,onClose:o}){const x=d.useRef(null);return d.useLayoutEffect(()=>{const v=x.current;if(!v)return;Wt(v);const n=()=>{const _=c()?.getBoundingClientRect();_&&Kt(v,new DOMRect(_.left-4,_.top-4,_.width+8,_.height+8),"right","start",4)};return n(),window.addEventListener("resize",n),window.addEventListener("scroll",n,!0),()=>{window.removeEventListener("resize",n),window.removeEventListener("scroll",n,!0),Ut(v)}},[]),d.useEffect(()=>{a&&xe(Ee(x.current?.querySelector(".ui-ctxc__list")??null)[0])},[a]),t.jsx("div",{ref:x,id:e,className:"ui-ctxc__panel","data-sub":"",popover:"manual",onPointerEnter:f,children:t.jsx(Ht,{id:i,items:l,label:g,onPick:h,onClose:o,onBack:p})})}const Ee=e=>e?[...e.querySelectorAll(':scope > [role^="menuitem"]:not([aria-disabled="true"])')]:[];function xe(e){e&&(e.focus({preventScroll:!0}),e.scrollIntoView?.({block:"nearest"}))}const _a=e=>window.setTimeout(()=>{const i=document.activeElement?.shadowRoot?.activeElement??document.activeElement;e?.isConnected&&(!i||i===document.body)&&e.focus({preventScroll:!0})});function Wt(e){"showPopover"in e&&!e.matches(":popover-open")&&e.showPopover()}function Ut(e){"hidePopover"in e&&e.isConnected&&e.matches(":popover-open")&&e.hidePopover()}function Kt(e,i,c,l,a){const f=document.documentElement.clientWidth||window.innerWidth,p=window.innerHeight;e.style.maxHeight="";const h=e.offsetWidth,o=e.offsetHeight,x={bottom:p-i.bottom-a-8,top:i.top-a-8,right:f-i.right-a-8,left:i.left-a-8},v={top:"bottom",bottom:"top",left:"right",right:"left"};let n=c,_=l,b,k;const M=n==="top"||n==="bottom";if(x[n]<(M?o:h)&&x[v[n]]>x[n]&&(n=v[n]),!M&&x[n]<h)n="bottom",b=i.bottom-2,k=Math.min(Math.max(8,i.left+16),f-8-h),e.style.maxHeight=`${Math.max(120,p-b-8)}px`;else if(n==="top"||n==="bottom"){const T=Math.min(o,Math.max(120,x[n]));b=n==="bottom"?i.bottom+a:i.top-a-T,k=_==="start"?i.left:i.right-h,_==="start"&&k+h>f-8&&i.right-h>=8?(_="end",k=i.right-h):_==="end"&&k<8&&i.left+h<=f-8&&(_="start",k=i.left),k=Math.min(Math.max(8,k),f-8-h),o>T&&(e.style.maxHeight=`${T}px`)}else k=n==="right"?i.right+a:i.left-a-h,b=_==="start"?i.top:i.bottom-o,b+o>p-8&&(b=Math.max(8,p-8-o)),b<8&&(b=8),o>p-16&&(e.style.maxHeight=`${p-16}px`);e.style.top=`${Math.round(b)}px`,e.style.left=`${Math.round(k)}px`,e.dataset.side=n,e.dataset.align=_}const wa=e=>Array.isArray(e)&&e.length>0&&e.every(i=>Array.isArray(i)&&typeof i[0]=="string");function ka({icon:e}){return wa(e)?t.jsx("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:e.map(([i,{key:c,...l}],a)=>d.createElement(i,{...l,key:String(c??a)}))}):t.jsx(t.Fragment,{children:e})}function ya(){return t.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:t.jsx("path",{d:"M9 6s6 4.42 6 6-6 6-6 6"})})}function ja(){return t.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:t.jsx("path",{className:"ui-ctxc__tick",d:"M5 14 8.5 17.5 19 6.5",pathLength:1})})}const Ea=`
/* Colors and motion as variables – override them on .ui-ctxc (see Theming in the docs) */
.ui-ctxc {
  --ui-ctxc-surface: var(--aui-overlay, var(--aui-surface, #ffffff));
  --ui-ctxc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-ctxc-text: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-ctxc-icon: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-ctxc-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.27));
  --ui-ctxc-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-ctxc-glow: rgba(0, 0, 0, 0.035);
  --ui-ctxc-danger: var(--aui-red, #f04438);
  --ui-ctxc-danger-glow: color-mix(in srgb, var(--aui-red, #f04438) 8%, transparent);
  --ui-ctxc-shadow: var(--aui-shadow-popover, 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.1)), 0 12px 32px -8px rgba(0, 0, 0, 0.16));
  --ui-ctxc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-ctxc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  --ui-ctxc-radius: calc(var(--aui-radius-lg, 10px) + 2px);
  --ui-ctxc-row-radius: calc(var(--aui-radius-sm, 5px) + 3px);
}

/* The menu: a white card in the top layer, a 0.5px edge and a soft drop */
.ui-ctxc__panel {
  position: fixed;
  inset: auto;
  z-index: 1000;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  min-width: 168px;
  /* Fits its content up to 320px – long items shorten with … (full text on hover) instead of stretching it; the width prop lifts the cap */
  max-width: min(320px, calc(100vw - 16px));
  max-height: calc(100vh - 16px);
  margin: 0;
  padding: 4px;
  border: 0;
  border-radius: var(--ui-ctxc-radius);
  background: var(--ui-ctxc-surface);
  box-shadow: var(--ui-ctxc-shadow);
  color: var(--ui-ctxc-ink);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  text-align: start;
  overflow: visible;
  -webkit-font-smoothing: antialiased;
  transform-origin: top left;
  animation: ui-ctxc-in 220ms var(--ui-ctxc-ease) both;
}
.ui-ctxc__panel::backdrop { display: none; }
.ui-ctxc__panel[data-align="end"] { transform-origin: top right; }
.ui-ctxc__panel[data-side="top"] { transform-origin: bottom left; animation-name: ui-ctxc-in-up; }
.ui-ctxc__panel[data-side="top"][data-align="end"] { transform-origin: bottom right; }
.ui-ctxc__panel[data-side="right"] { transform-origin: top left; animation-name: ui-ctxc-in-side; animation-duration: 160ms; }
.ui-ctxc__panel[data-side="left"] { transform-origin: top right; animation-name: ui-ctxc-in-side; animation-duration: 160ms; }

.ui-ctxc__title { display: block; flex: none; padding: 6px 10px 4px; font-size: 12px; line-height: 16px; font-weight: 500; color: var(--ui-ctxc-faint); }

/* The rows; a long menu scrolls inside the card */
.ui-ctxc__list {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-content: start;
  gap: 1px;
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
}
.ui-ctxc__list:focus { outline: none; }

/* One soft highlight that glides between the rows */
.ui-ctxc__glow {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  border-radius: var(--ui-ctxc-row-radius);
  background: var(--ui-ctxc-glow);
  pointer-events: none;
  transition: transform 180ms var(--ui-ctxc-ease), height 180ms var(--ui-ctxc-ease), background-color 120ms ease;
}
.ui-ctxc__glow[data-danger] { background: var(--ui-ctxc-danger-glow); }

.ui-ctxc__item {
  position: relative;
  display: flex;
  align-items: center;
  gap: 9px;
  box-sizing: border-box;
  min-width: 0;
  min-height: 32px;
  padding: 0 10px;
  border-radius: var(--ui-ctxc-row-radius);
  color: var(--ui-ctxc-text);
  white-space: nowrap;
  cursor: pointer;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition: color 120ms ease;
}
.ui-ctxc__item[data-rich] { min-height: 44px; padding: 6px 10px; }
.ui-ctxc__item:focus { outline: none; color: var(--ui-ctxc-ink); }
.ui-ctxc__item:focus-visible { outline: 2px solid var(--ui-ctxc-focus); outline-offset: -2px; }
/* The item whose submenu is open keeps a highlight while the focus is in the submenu */
.ui-ctxc__item[data-open] { color: var(--ui-ctxc-ink); }
.ui-ctxc__item[data-open]:not(:focus) { background: var(--ui-ctxc-glow); }
.ui-ctxc__item[aria-checked="true"] { color: var(--ui-ctxc-ink); font-weight: 500; }
.ui-ctxc__item[data-danger], .ui-ctxc__item[data-danger]:focus { color: var(--ui-ctxc-danger); }
.ui-ctxc__item[aria-disabled="true"] { color: var(--ui-ctxc-faint); cursor: default; }

.ui-ctxc__icon { display: grid; flex: none; place-items: center; width: 16px; height: 16px; color: var(--ui-ctxc-icon); transition: color 120ms ease; }
.ui-ctxc__icon > svg { display: block; width: 15px; height: 15px; }
.ui-ctxc__icon[data-logo] > svg, .ui-ctxc__icon[data-logo] > img { width: 14px; height: 14px; }
.ui-ctxc__item:focus .ui-ctxc__icon:not([data-logo]), .ui-ctxc__item[data-open] .ui-ctxc__icon:not([data-logo]) { color: var(--ui-ctxc-ink); }
.ui-ctxc__item[data-danger] .ui-ctxc__icon { color: var(--ui-ctxc-danger); }
.ui-ctxc__item[aria-disabled="true"] .ui-ctxc__icon { opacity: 0.5; color: var(--ui-ctxc-icon); }

/* Long names stay on one line – the full name on hover */
.ui-ctxc__label { display: grid; flex: 1; gap: 1px; min-width: 0; }
.ui-ctxc__text, .ui-ctxc__desc { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.ui-ctxc__desc { font-size: 12px; line-height: 16px; font-weight: 400; color: var(--ui-ctxc-faint); }

.ui-ctxc__kbd { flex: none; padding-left: 16px; font: inherit; font-size: 12px; font-weight: 400; letter-spacing: 0.04em; color: var(--ui-ctxc-faint); }
.ui-ctxc__more, .ui-ctxc__check { display: grid; flex: none; place-items: center; width: 14px; height: 14px; }
.ui-ctxc__more { color: var(--ui-ctxc-faint); }
.ui-ctxc__check { color: var(--ui-ctxc-ink); }
.ui-ctxc__more > svg, .ui-ctxc__check > svg { display: block; width: 14px; height: 14px; }
.ui-ctxc__tick { stroke-dasharray: 1; animation: ui-ctxc-draw 280ms 40ms var(--ui-ctxc-ease) both; }

.ui-ctxc__sep { display: block; height: 1px; margin: 4px 6px; background: var(--ui-ctxc-line); }
.ui-ctxc__empty { display: block; padding: 6px 8px; color: var(--ui-ctxc-faint); }

@keyframes ui-ctxc-in { from { opacity: 0; transform: scale(0.96) translateY(-4px); } }
@keyframes ui-ctxc-in-up { from { opacity: 0; transform: scale(0.96) translateY(4px); } }
@keyframes ui-ctxc-in-side { from { opacity: 0; transform: scale(0.98); } }
@keyframes ui-ctxc-draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }

/* Touch screens: rows a finger can hit */
@media (pointer: coarse) {
  .ui-ctxc__item { min-height: 40px; }
  .ui-ctxc__item[data-rich] { min-height: 48px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-ctxc__panel, .ui-ctxc__tick { animation-duration: 1ms; }
  .ui-ctxc__glow, .ui-ctxc__item, .ui-ctxc__icon { transition-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-ctxc {
  --ui-ctxc-surface: var(--aui-overlay, var(--aui-surface, #1b1b1e));
  --ui-ctxc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-ctxc-text: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-ctxc-icon: var(--aui-muted, rgba(255, 255, 255, 0.45));
  --ui-ctxc-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.28));
  --ui-ctxc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-ctxc-glow: rgba(255, 255, 255, 0.06);
  --ui-ctxc-danger: var(--aui-red, #ff6b5f);
  --ui-ctxc-danger-glow: color-mix(in srgb, var(--aui-red, #ff6b5f) 14%, transparent);
  --ui-ctxc-shadow: var(--aui-shadow-popover, 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.14)), 0 12px 32px -8px rgba(0, 0, 0, 0.6));
  --ui-ctxc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  color-scheme: dark;
}
`;Z("g",Object.freeze(Object.defineProperty({__proto__:null,ContextMenu:xa},Symbol.toStringTag,{value:"Module"})));const Sa=500,Na=10,$a=e=>e.key==="ContextMenu"||e.shiftKey&&e.key==="F10",Ca='button, [href], input, select, textarea, summary, [tabindex]:not([tabindex="-1"])',st=e=>!!e?.closest('input, textarea, select, [contenteditable=""], [contenteditable="true"]');function Ma({children:e,items:i,title:c,"aria-label":l="Actions",disabled:a,onOpenChange:g,width:f,menuClassName:p}){const h=d.useId(),o=d.useRef(null),[x,v]=d.useState(null),n=d.useRef(0),_=d.useRef(0),b=d.useRef(null),k=d.useRef(g);k.current=g;const M=s=>{const m=typeof i=="function"?i(s):i;return Array.isArray(m)?m.filter(Boolean):[]},T=(s,m,$,r)=>{if(a||!M($).length)return!1;const u=document.activeElement?.shadowRoot?.activeElement??document.activeElement,E=o.current,I=$.closest(Ca),O=u&&E?.contains(u)?u:I&&E?.contains(I)?I:E&&E.tabIndex>=0?E:null;return v({x:s,y:m,target:$,back:O,keyboard:r,n:++n.current}),k.current?.(!0,$),!0},D=s=>{const m=x?.back??null;s==="now"&&m?.focus({preventScroll:!0}),v(null),k.current?.(!1,null),s===!0&&Da(m)};d.useEffect(()=>()=>window.clearTimeout(b.current?.timer),[]);const P=()=>{window.clearTimeout(b.current?.timer),b.current=null};if(!d.isValidElement(e))return t.jsx(t.Fragment,{children:e});const C=e.props,z=(s,m)=>C[s]?.(m),L=(s,m)=>$=>{z(s,$),$.defaultPrevented||m($)},j=d.cloneElement(e,{ref:s=>{o.current=s;const m=C.ref;typeof m=="function"?m(s):m&&(m.current=s)},style:a?C.style:{WebkitTouchCallout:"none",...C.style},onContextMenu:L("onContextMenu",s=>{if(Date.now()-_.current<600)return s.preventDefault();const m=s.target;if(a||st(m))return;const $=!!b.current;P(),T(s.clientX,s.clientY,m,!1)&&(s.preventDefault(),$&&(_.current=Date.now()))}),onKeyDown:L("onKeyDown",s=>{if(!$a(s)||a)return;const m=s.target;if(st(m))return;const $=m.getBoundingClientRect(),u=getComputedStyle(m).direction==="rtl"?$.right-Math.min(12,$.width/2):$.left+Math.min(12,$.width/2);T(u,$.top+Math.min($.height,26),m,!0)&&(s.preventDefault(),_.current=Date.now())}),onPointerDown:L("onPointerDown",s=>{if(P(),s.pointerType!=="touch"||a||st(s.target))return;const m=s.target,{clientX:$,clientY:r}=s;b.current={x:$,y:r,timer:window.setTimeout(()=>{b.current=null,T($,r,m,!1)&&(_.current=Date.now())},Sa)}}),onPointerMove:L("onPointerMove",s=>{const m=b.current;m&&Math.hypot(s.clientX-m.x,s.clientY-m.y)>Na&&P()}),onPointerUp:L("onPointerUp",P),onPointerCancel:L("onPointerCancel",P),onClickCapture:s=>{Date.now()-_.current<600&&(s.preventDefault(),s.stopPropagation()),z("onClickCapture",s)}}),R=x?M(x.target):[];return t.jsxs(t.Fragment,{children:[t.jsx("style",{href:"ui-context-menu",precedence:"default",children:Pa}),j,x&&R.length>0&&t.jsx(Ta,{id:`${h}-menu`,at:x,items:R,title:c,label:l,width:f,className:p,onClose:D},x.n)]})}function Ta({id:e,at:i,items:c,title:l,label:a,width:g,className:f,onClose:p}){const h=d.useRef(null),o=d.useRef(p);o.current=p;const x=`${e}-title`;d.useLayoutEffect(()=>{const n=h.current;if(!n)return;qt(n);const _=getComputedStyle(i.target).direction==="rtl",b=()=>Xt(n,new DOMRect(i.x,i.y,0,0),"bottom",_?"end":"start",0);b();const k=typeof ResizeObserver>"u"?null:new ResizeObserver(b);return k?.observe(n),()=>{k?.disconnect(),Vt(n)}},[]),d.useEffect(()=>{const n=h.current?.querySelector(":scope > .ui-ctx__list");if(n){if(!i.keyboard)return n.focus({preventScroll:!0});ve(Se(n)[0]??n)}},[]),d.useEffect(()=>{const n=M=>M instanceof Node&&!!h.current?.contains(M),_=M=>!n(M.composedPath()[0])&&o.current(!1),b=M=>{const T=M.target;n(T)||(T===document||T instanceof Node&&T.contains(i.target))&&o.current(!1)},k=()=>o.current(!1);return document.addEventListener("pointerdown",_,!0),window.addEventListener("scroll",b,!0),window.addEventListener("resize",k),window.addEventListener("blur",k),()=>{document.removeEventListener("pointerdown",_,!0),window.removeEventListener("scroll",b,!0),window.removeEventListener("resize",k),window.removeEventListener("blur",k)}},[]);const v=n=>n.stopPropagation();return t.jsxs("div",{ref:h,className:["ui-ctx","ui-ctx__panel",f].filter(Boolean).join(" "),popover:"manual",style:g!=null?{width:g,maxWidth:"calc(100vw - 16px)"}:void 0,onClick:v,onDoubleClick:v,onPointerDown:v,onMouseDown:v,onContextMenu:n=>{n.preventDefault(),n.stopPropagation()},children:[l&&t.jsx("span",{className:"ui-ctx__title",id:x,children:l}),t.jsx(Yt,{id:e,items:c,labelledBy:l?x:void 0,label:l?void 0:a,onPick:()=>p(!0),onClose:p})]})}function Yt({id:e,items:i,empty:c,labelledBy:l,label:a,onPick:g,onClose:f,onBack:p}){const h=d.useId(),o=d.useRef(null),[x,v]=d.useState(null),[n,_]=d.useState(null),b=d.useRef(0),k=d.useRef(null),M=d.useRef({text:"",at:0});d.useEffect(()=>()=>window.clearTimeout(b.current),[]);const T=()=>{window.clearTimeout(b.current),k.current=null},D=(r,u,E)=>{window.clearTimeout(b.current),k.current=E,b.current=window.setTimeout(()=>{k.current=null,r()},u)},P=r=>o.current?.querySelector(`:scope > [data-index="${r}"]`)??null,C=(r,u)=>{T(),_(E=>E?.index===r?u?{index:r,focus:u}:E:{index:r,focus:u}),u&&n?.index===r&&ve(Se(document.getElementById(`${h}-sub`)?.querySelector(".ui-ctx__list")??null)[0])},z=()=>{const r=n?.index;_(null),r!=null&&ve(P(r))},L=(r,u)=>{const E=i[r];if(!(!E||E.disabled)){if(E.submenu){!u&&n?.index===r&&!n.focus?_(null):C(r,u);return}E.onSelect?.(),E.keepOpen||g()}},j=r=>{const u=Date.now();M.current.text=u-M.current.at>700?r:M.current.text+r,M.current.at=u;const E=M.current.text.toLowerCase(),I=Se(o.current),O=I.indexOf(document.activeElement?.shadowRoot?.activeElement??document.activeElement),N=E.length===1?O+1:Math.max(O,0);for(let w=0;w<I.length;w++){const S=I[(N+w)%I.length];if((i[Number(S.dataset.index)]?.label??"").toLowerCase().startsWith(E))return ve(S)}},R=r=>{const u=Se(o.current),E=u.indexOf(document.activeElement?.shadowRoot?.activeElement??document.activeElement),I=E>=0?Number(u[E].dataset.index):-1,O=I>=0?i[I]:void 0,N=()=>{r.preventDefault(),r.stopPropagation()},w=S=>{N(),n&&_(null),u.length&&ve(u[(S+u.length)%u.length])};switch(r.key){case"ArrowDown":return w(E+1);case"ArrowUp":return w(E<0?-1:E-1);case"Home":case"PageUp":return w(0);case"End":case"PageDown":return w(-1);case"ArrowRight":O?.submenu&&(N(),C(I,!0));return;case"ArrowLeft":p&&(N(),p());return;case"Escape":return N(),p?p():f("now");case"Enter":case" ":return N(),r.key===" "&&Date.now()-M.current.at<700?j(" "):L(I,!0);case"Tab":return f("now");default:r.key.length===1&&!r.metaKey&&!r.ctrlKey&&!r.altKey&&(N(),j(r.key))}},s=r=>{const u=r.target;if(u===o.current||u.parentElement!==o.current)return v(null);v({top:u.offsetTop,height:u.offsetHeight,danger:u.hasAttribute("data-danger")})},m=r=>{const u=r.relatedTarget;(!u||u.parentElement!==o.current)&&v(null)},$=n?i[n.index]?.submenu:void 0;return t.jsxs(t.Fragment,{children:[t.jsxs("div",{ref:o,id:e,className:"ui-ctx__list",role:"menu","aria-orientation":"vertical","aria-labelledby":l,"aria-label":a,tabIndex:-1,onKeyDown:R,onFocus:s,onBlur:m,onPointerLeave:()=>{T(),o.current?.contains(document.activeElement?.shadowRoot?.activeElement??document.activeElement)&&(document.activeElement?.shadowRoot?.activeElement??document.activeElement)!==o.current&&o.current?.focus({preventScroll:!0})},children:[x&&t.jsx("span",{className:"ui-ctx__glow","aria-hidden":"true","data-danger":x.danger||void 0,style:{transform:`translateY(${x.top}px)`,height:x.height}}),i.length===0&&t.jsx("span",{className:"ui-ctx__empty",children:c}),i.map((r,u)=>{const E=r.checked!==void 0&&!r.submenu,I=E?r.type==="checkbox"?"menuitemcheckbox":"menuitemradio":"menuitem",O=n?.index===u;return t.jsxs(d.Fragment,{children:[r.divider&&u>0&&t.jsx("span",{className:"ui-ctx__sep",role:"separator"}),t.jsxs("div",{className:"ui-ctx__item",role:I,tabIndex:-1,"data-index":u,"aria-checked":E?!!r.checked:void 0,"aria-disabled":r.disabled||void 0,"aria-haspopup":r.submenu?"menu":void 0,"aria-expanded":r.submenu?O:void 0,"aria-controls":r.submenu&&O?`${h}-sub-list`:void 0,"data-danger":r.danger||void 0,"data-rich":r.description?"":void 0,"data-open":O||void 0,onPointerDown:N=>N.preventDefault(),onPointerMove:N=>{const w=N.currentTarget;if(r.disabled){(document.activeElement?.shadowRoot?.activeElement??document.activeElement)!==o.current&&o.current?.focus({preventScroll:!0});return}(document.activeElement?.shadowRoot?.activeElement??document.activeElement)!==w&&w.focus({preventScroll:!0}),r.submenu?O?T():k.current!==u&&D(()=>C(u,!1),90,u):n?k.current!==-1&&D(()=>_(null),220,-1):T()},onClick:N=>L(u,N.detail===0),children:[(r.logo||r.icon)&&t.jsx("span",{className:"ui-ctx__icon","data-logo":r.logo?"":void 0,"aria-hidden":"true",children:r.logo??t.jsx(Ra,{icon:r.icon})}),t.jsxs("span",{className:"ui-ctx__label",children:[t.jsx("span",{className:"ui-ctx__text",title:r.label,children:r.label}),r.description&&t.jsx("span",{className:"ui-ctx__desc",title:r.description,children:r.description})]}),r.shortcut&&t.jsx("kbd",{className:"ui-ctx__kbd",children:r.shortcut}),r.submenu&&t.jsx("span",{className:"ui-ctx__more","aria-hidden":"true",children:t.jsx(Ia,{})}),E&&t.jsx("span",{className:"ui-ctx__check","aria-hidden":"true",children:r.checked&&t.jsx(Aa,{})})]})]},`${u}-${r.label}`)})]}),n&&$&&t.jsx(za,{id:`${h}-sub`,listId:`${h}-sub-list`,row:()=>P(n.index),items:$,focus:n.focus,label:i[n.index]?.label,onEnter:()=>T(),onBack:z,onPick:g,onClose:f})]})}function za({id:e,listId:i,row:c,items:l,focus:a,label:g,onEnter:f,onBack:p,onPick:h,onClose:o}){const x=d.useRef(null);return d.useLayoutEffect(()=>{const v=x.current;if(!v)return;qt(v);const n=()=>{const _=c()?.getBoundingClientRect();_&&Xt(v,new DOMRect(_.left-4,_.top-4,_.width+8,_.height+8),"right","start",4)};return n(),window.addEventListener("resize",n),window.addEventListener("scroll",n,!0),()=>{window.removeEventListener("resize",n),window.removeEventListener("scroll",n,!0),Vt(v)}},[]),d.useEffect(()=>{a&&ve(Se(x.current?.querySelector(".ui-ctx__list")??null)[0])},[a]),t.jsx("div",{ref:x,id:e,className:"ui-ctx__panel","data-sub":"",popover:"manual",onPointerEnter:f,children:t.jsx(Yt,{id:i,items:l,label:g,onPick:h,onClose:o,onBack:p})})}const Se=e=>e?[...e.querySelectorAll(':scope > [role^="menuitem"]:not([aria-disabled="true"])')]:[];function ve(e){e&&(e.focus({preventScroll:!0}),e.scrollIntoView?.({block:"nearest"}))}const Da=e=>window.setTimeout(()=>{const i=document.activeElement?.shadowRoot?.activeElement??document.activeElement;e?.isConnected&&(!i||i===document.body)&&e.focus({preventScroll:!0})});function qt(e){"showPopover"in e&&!e.matches(":popover-open")&&e.showPopover()}function Vt(e){"hidePopover"in e&&e.isConnected&&e.matches(":popover-open")&&e.hidePopover()}function Xt(e,i,c,l,a){const f=document.documentElement.clientWidth||window.innerWidth,p=window.innerHeight;e.style.maxHeight="";const h=e.offsetWidth,o=e.offsetHeight,x={bottom:p-i.bottom-a-8,top:i.top-a-8,right:f-i.right-a-8,left:i.left-a-8},v={top:"bottom",bottom:"top",left:"right",right:"left"};let n=c,_=l,b,k;const M=n==="top"||n==="bottom";if(x[n]<(M?o:h)&&x[v[n]]>x[n]&&(n=v[n]),!M&&x[n]<h)n="bottom",b=i.bottom-2,k=Math.min(Math.max(8,i.left+16),f-8-h),e.style.maxHeight=`${Math.max(120,p-b-8)}px`;else if(n==="top"||n==="bottom"){const T=Math.min(o,Math.max(120,x[n]));b=n==="bottom"?i.bottom+a:i.top-a-T,k=_==="start"?i.left:i.right-h,_==="start"&&k+h>f-8&&i.right-h>=8?(_="end",k=i.right-h):_==="end"&&k<8&&i.left+h<=f-8&&(_="start",k=i.left),k=Math.min(Math.max(8,k),f-8-h),o>T&&(e.style.maxHeight=`${T}px`)}else k=n==="right"?i.right+a:i.left-a-h,b=_==="start"?i.top:i.bottom-o,b+o>p-8&&(b=Math.max(8,p-8-o)),b<8&&(b=8),o>p-16&&(e.style.maxHeight=`${p-16}px`);e.style.top=`${Math.round(b)}px`,e.style.left=`${Math.round(k)}px`,e.dataset.side=n,e.dataset.align=_}const La=e=>Array.isArray(e)&&e.length>0&&e.every(i=>Array.isArray(i)&&typeof i[0]=="string");function Ra({icon:e}){return La(e)?t.jsx("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:e.map(([i,{key:c,...l}],a)=>d.createElement(i,{...l,key:String(c??a)}))}):t.jsx(t.Fragment,{children:e})}function Ia(){return t.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:t.jsx("path",{d:"M9 6s6 4.42 6 6-6 6-6 6"})})}function Aa(){return t.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:t.jsx("path",{className:"ui-ctx__tick",d:"M5 14 8.5 17.5 19 6.5",pathLength:1})})}const Pa=`
/* Colors and motion as variables – override them on .ui-ctx (see Theming in the docs) */
.ui-ctx {
  --ui-ctx-surface: var(--aui-overlay, var(--aui-surface, #ffffff));
  --ui-ctx-ink: var(--aui-ink, #171717);
  --ui-ctx-text: var(--aui-ink, #262626);
  --ui-ctx-icon: var(--aui-muted, #8f8f8f);
  --ui-ctx-faint: var(--aui-placeholder, #a3a3a3);
  --ui-ctx-line: var(--aui-border, #ececec);
  --ui-ctx-glow: #f4f4f5;
  --ui-ctx-danger: var(--aui-danger, #d92d20);
  --ui-ctx-danger-glow: color-mix(in srgb, var(--aui-red, #f04438) 8%, transparent);
  --ui-ctx-shadow: var(--aui-shadow-popover, 0 0 0 1px rgba(0, 0, 0, 0.06), 0 18px 40px -12px rgba(0, 0, 0, 0.18), 0 4px 12px -4px rgba(0, 0, 0, 0.06));
  --ui-ctx-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-ctx-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  --ui-ctx-radius: calc(var(--aui-radius-lg, 10px) + 4px);
  --ui-ctx-row-radius: calc(var(--aui-radius-sm, 5px) + 4px);
}

/* The menu: a white card in the top layer, a 1px edge and a deeper drop */
.ui-ctx__panel {
  position: fixed;
  inset: auto;
  z-index: 1000;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  min-width: 180px;
  /* Fits its content up to 320px – long items shorten with … (full text on hover) instead of stretching it; the width prop lifts the cap */
  max-width: min(320px, calc(100vw - 16px));
  max-height: calc(100vh - 16px);
  margin: 0;
  padding: 5px;
  border: 0;
  border-radius: var(--ui-ctx-radius);
  background: var(--ui-ctx-surface);
  box-shadow: var(--ui-ctx-shadow);
  color: var(--ui-ctx-ink);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13.5px;
  line-height: 20px;
  font-weight: 400;
  text-align: start;
  overflow: visible;
  -webkit-font-smoothing: antialiased;
  transform-origin: top left;
  animation: ui-ctx-in 220ms var(--ui-ctx-ease) both;
}
.ui-ctx__panel::backdrop { display: none; }
.ui-ctx__panel[data-align="end"] { transform-origin: top right; }
.ui-ctx__panel[data-side="top"] { transform-origin: bottom left; animation-name: ui-ctx-in-up; }
.ui-ctx__panel[data-side="top"][data-align="end"] { transform-origin: bottom right; }
.ui-ctx__panel[data-side="right"] { transform-origin: top left; animation-name: ui-ctx-in-side; animation-duration: 160ms; }
.ui-ctx__panel[data-side="left"] { transform-origin: top right; animation-name: ui-ctx-in-side; animation-duration: 160ms; }

.ui-ctx__title { display: block; flex: none; padding: 7px 10px 5px; font-size: 12px; line-height: 16px; font-weight: 500; color: var(--ui-ctx-icon); }

/* The rows; a long menu scrolls inside the card */
.ui-ctx__list {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-content: start;
  gap: 1px;
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
}
.ui-ctx__list:focus { outline: none; }

/* One soft highlight that glides between the rows */
.ui-ctx__glow {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  border-radius: var(--ui-ctx-row-radius);
  background: var(--ui-ctx-glow);
  pointer-events: none;
  transition: transform 180ms var(--ui-ctx-ease), height 180ms var(--ui-ctx-ease), background-color 120ms ease;
}
.ui-ctx__glow[data-danger] { background: var(--ui-ctx-danger-glow); }

.ui-ctx__item {
  position: relative;
  display: flex;
  align-items: center;
  gap: 9px;
  box-sizing: border-box;
  min-width: 0;
  min-height: 34px;
  padding: 0 10px;
  border-radius: var(--ui-ctx-row-radius);
  color: var(--ui-ctx-text);
  white-space: nowrap;
  cursor: pointer;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition: color 120ms ease;
}
.ui-ctx__item[data-rich] { min-height: 46px; padding: 7px 10px; }
.ui-ctx__item:focus { outline: none; color: var(--ui-ctx-ink); }
.ui-ctx__item:focus-visible { outline: 2px solid var(--ui-ctx-focus); outline-offset: -2px; }
/* The item whose submenu is open keeps a highlight while the focus is in the submenu */
.ui-ctx__item[data-open] { color: var(--ui-ctx-ink); }
.ui-ctx__item[data-open]:not(:focus) { background: var(--ui-ctx-glow); }
.ui-ctx__item[aria-checked="true"] { color: var(--ui-ctx-ink); font-weight: 500; }
.ui-ctx__item[data-danger], .ui-ctx__item[data-danger]:focus { color: var(--ui-ctx-danger); }
.ui-ctx__item[aria-disabled="true"] { color: var(--ui-ctx-faint); cursor: default; }

.ui-ctx__icon { display: grid; flex: none; place-items: center; width: 16px; height: 16px; color: var(--ui-ctx-icon); transition: color 120ms ease; }
.ui-ctx__icon > svg { display: block; width: 16px; height: 16px; }
.ui-ctx__icon[data-logo] > svg, .ui-ctx__icon[data-logo] > img { width: 14px; height: 14px; }
.ui-ctx__item:focus .ui-ctx__icon:not([data-logo]), .ui-ctx__item[data-open] .ui-ctx__icon:not([data-logo]) { color: var(--ui-ctx-ink); }
.ui-ctx__item[data-danger] .ui-ctx__icon { color: var(--ui-ctx-danger); }
.ui-ctx__item[aria-disabled="true"] .ui-ctx__icon { opacity: 0.5; color: var(--ui-ctx-icon); }

/* Long names stay on one line – the full name on hover */
.ui-ctx__label { display: grid; flex: 1; gap: 1px; min-width: 0; }
.ui-ctx__text, .ui-ctx__desc { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.ui-ctx__desc { font-size: 12.5px; line-height: 17px; font-weight: 400; color: var(--ui-ctx-icon); }

.ui-ctx__kbd { flex: none; padding-left: 16px; font: inherit; font-size: 12px; font-weight: 400; letter-spacing: 0.04em; color: var(--ui-ctx-faint); }
.ui-ctx__more, .ui-ctx__check { display: grid; flex: none; place-items: center; width: 14px; height: 14px; }
.ui-ctx__more { color: var(--ui-ctx-faint); }
.ui-ctx__check { color: var(--ui-ctx-ink); }
.ui-ctx__more > svg, .ui-ctx__check > svg { display: block; width: 14px; height: 14px; }
.ui-ctx__tick { stroke-dasharray: 1; animation: ui-ctx-draw 280ms 40ms var(--ui-ctx-ease) both; }

.ui-ctx__sep { display: block; height: 1px; margin: 5px 4px; background: var(--ui-ctx-line); }
.ui-ctx__empty { display: block; padding: 6px 8px; color: var(--ui-ctx-faint); }

@keyframes ui-ctx-in { from { opacity: 0; transform: scale(0.96) translateY(-4px); } }
@keyframes ui-ctx-in-up { from { opacity: 0; transform: scale(0.96) translateY(4px); } }
@keyframes ui-ctx-in-side { from { opacity: 0; transform: scale(0.98); } }
@keyframes ui-ctx-draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }

/* Touch screens: rows a finger can hit */
@media (pointer: coarse) {
  .ui-ctx__item { min-height: 40px; }
  .ui-ctx__item[data-rich] { min-height: 48px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-ctx__panel, .ui-ctx__tick { animation-duration: 1ms; }
  .ui-ctx__glow, .ui-ctx__item, .ui-ctx__icon { transition-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-ctx {
  --ui-ctx-surface: var(--aui-overlay, var(--aui-surface, #19191b));
  --ui-ctx-ink: var(--aui-ink, #ededed);
  --ui-ctx-text: var(--aui-ink, #e4e4e7);
  --ui-ctx-icon: var(--aui-muted, #8b8b92);
  --ui-ctx-faint: var(--aui-placeholder, #5c5c63);
  --ui-ctx-line: var(--aui-border, #2a2a2e);
  --ui-ctx-glow: #26262a;
  --ui-ctx-danger: var(--aui-danger, #ff8a7a);
  --ui-ctx-danger-glow: color-mix(in srgb, var(--aui-red, #ff6b5f) 14%, transparent);
  --ui-ctx-shadow: var(--aui-shadow-popover, 0 0 0 1px rgba(255, 255, 255, 0.06), 0 18px 40px -12px rgba(0, 0, 0, 0.6));
  --ui-ctx-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  color-scheme: dark;
}
`;Z("h",Object.freeze(Object.defineProperty({__proto__:null,ContextMenu:Ma},Symbol.toStringTag,{value:"Module"})));const Ne=e=>e instanceof Date&&!Number.isNaN(e.getTime()),ue=e=>new Date(e.getFullYear(),e.getMonth(),e.getDate()),ne=(e,i)=>new Date(e.getFullYear(),e.getMonth(),e.getDate()+i),be=e=>new Date(e.getFullYear(),e.getMonth(),1),Oa=(e,i)=>new Date(e,i+1,0).getDate(),dt=(e,i)=>new Date(e.getFullYear(),e.getMonth()+i,Math.min(e.getDate(),Oa(e.getFullYear(),e.getMonth()+i))),_e=(e,i)=>!!e&&!!i&&e.getTime()===i.getTime(),lt=(e,i)=>e.getFullYear()===i.getFullYear()&&e.getMonth()===i.getMonth(),ut=(e,i,c)=>i&&e<i?i:c&&e>c?c:e,Gt=e=>String(e).padStart(2,"0"),Ba=e=>`${String(e.getFullYear()).padStart(4,"0")}-${Gt(e.getMonth()+1)}-${Gt(e.getDate())}`;function Fa(e,i){const c=be(e),l=ne(c,-((c.getDay()-i+7)%7));return Array.from({length:6},(a,g)=>Array.from({length:7},(f,p)=>ne(l,g*7+p)))}function Ha(e){if(e)try{return Intl.getCanonicalLocales(e)[0]}catch{return}}const Wa=new Set(["US","CA","MX","BR","JP","KR","TW","HK","IL","PH","IN","ZA","SA","PE","CO","VE","GT","PR"]);function Ua(e){try{const i=new Intl.Locale(e??new Intl.DateTimeFormat().resolvedOptions().locale),c=i.getWeekInfo?.()??i.weekInfo;if(c&&c.firstDay>=1&&c.firstDay<=7)return c.firstDay%7;const l=i.maximize().region;return l&&Wa.has(l)?0:1}catch{return 1}}function Ka({value:e,defaultValue:i=null,onChange:c,min:l,max:a,isDateDisabled:g,locale:f,weekStartsOn:p,placeholder:h="Pick a date",label:o,hint:x,error:v,optional:n=!1,size:_="md",disabled:b=!1,name:k,required:M,today:T,defaultOpen:D=!1,id:P,className:C,"aria-label":z,ref:L}){const j=d.useId(),R=P??`${j}-trigger`,s=`${j}-panel`,m=`${j}-label`,$=`${j}-title`,r=`${j}-message`,u=Ha(f),E=d.useMemo(()=>{const y=B=>new Intl.DateTimeFormat(u,{...B,calendar:"gregory"});return{value:y({weekday:"short",month:"short",day:"numeric",year:"numeric"}),month:y({month:"long",year:"numeric"}),long:y({weekday:"long",month:"long",day:"numeric",year:"numeric"}),day:B=>y({day:"numeric"}).formatToParts(B).find(F=>F.type==="day")?.value??String(B.getDate()),wdShort:y({weekday:"short"}),wdNarrow:y({weekday:"narrow"}),wdLong:y({weekday:"long"})}},[u]),I=p!=null&&p>=0&&p<=6?Math.floor(p):Ua(u),O=Ne(T)?ue(T).getTime():void 0,N=d.useMemo(()=>O!=null?new Date(O):ue(new Date),[O]),w=Ne(l)?ue(l):void 0,S=Ne(a)&&(!w||ue(a)>=w)?ue(a):void 0,H=y=>!!w&&y<w||!!S&&y>S||!!g?.(y),[Y,X]=d.useState(()=>Ne(i)?ue(i):null),W=e!==void 0?Ne(e)?ue(e):null:Y,G=()=>ut(W??N,w,S),[A,V]=d.useState(D&&!b),[U,ie]=d.useState(G),[q,he]=d.useState(()=>be(G())),[De,Le]=d.useState(1),ee=d.useRef(null),te=d.useRef(null),J=d.useRef(!1),Re=!!v,fe=Ke(v)?v:Ke(x)?x:null,wt=Ya.includes(_)?_:"md",Ie=()=>{if(b)return;const y=G();ie(y),he(be(y)),J.current=!0,V(!0)},Q=(y=!0)=>{V(!1),J.current=!1,y&&ee.current?.focus({preventScroll:!0})},Ae=y=>{H(y)||(e===void 0&&X(y),_e(y,W)||c?.(y),Q())},kt=y=>{const B=be(y);B.getTime()!==q.getTime()&&(Le(B>q?1:-1),he(B))},Pe=y=>{J.current=!1;const B=new Date(q.getFullYear(),q.getMonth()+y,1);ie(ut(dt(U,y),w,S)),Le(y>0?1:-1),he(B)},yt=!w||be(w)<q,jt=!S||be(S)>q;d.useLayoutEffect(()=>{const y=te.current;if(!A||!y)return;"showPopover"in y&&!y.matches(":popover-open")&&y.showPopover();const B=()=>{const F=ee.current;F&&qa(y,F)};return B(),window.addEventListener("resize",B),window.addEventListener("scroll",B,!0),()=>{window.removeEventListener("resize",B),window.removeEventListener("scroll",B,!0),"hidePopover"in y&&y.isConnected&&y.matches(":popover-open")&&y.hidePopover()}},[A]),d.useLayoutEffect(()=>{!A||!J.current||te.current?.querySelector(`[data-day="${U.getTime()}"]`)?.focus({preventScroll:!0})},[A,U,q]),d.useEffect(()=>{if(!A)return;const y=B=>{const F=B.target;ee.current?.contains(F)||te.current?.contains(F)||Q(!1)};return document.addEventListener("pointerdown",y,!0),()=>document.removeEventListener("pointerdown",y,!0)},[A]);const Et=y=>{const F=getComputedStyle(y.currentTarget).direction==="rtl"?-1:1;let K=null;switch(y.key){case"ArrowLeft":K=ne(U,-F);break;case"ArrowRight":K=ne(U,F);break;case"ArrowUp":K=ne(U,-7);break;case"ArrowDown":K=ne(U,7);break;case"PageUp":K=dt(U,y.shiftKey?-12:-1);break;case"PageDown":K=dt(U,y.shiftKey?12:1);break;case"Home":K=ne(U,-((U.getDay()-I+7)%7));break;case"End":K=ne(U,6-(U.getDay()-I+7)%7);break;case"Enter":case" ":y.preventDefault(),Ae(U);return;default:return}y.preventDefault(),K=ut(K,w,S),J.current=!0,ie(K),kt(K)},me=Fa(q,I),ge=me.flat(),St=ge.some(y=>_e(y,U))?U:ge.find(y=>lt(y,q)&&!H(y))??ge.find(y=>lt(y,q)),Nt=me[0].map(y=>{const B=E.wdShort.format(y).replace(/\.$/,""),F=/^\p{Script=Latin}/u.test(B)?B.slice(0,2):B.length>3?E.wdNarrow.format(y):B;return{key:y.getDay(),text:F,long:E.wdLong.format(y)}});return t.jsxs("div",{className:["ui-dpkc",C].filter(Boolean).join(" "),"data-size":wt,"data-open":A||void 0,"data-invalid":Re||void 0,"data-disabled":b||void 0,children:[t.jsx("style",{href:"ui-date-picker-clean",precedence:"default",children:Ga}),o!=null&&t.jsxs("div",{className:"ui-dpkc__head",children:[t.jsx("label",{className:"ui-dpkc__label",id:m,htmlFor:R,children:o}),n&&t.jsx("span",{className:"ui-dpkc__optional",children:"Optional"})]}),t.jsxs("button",{ref:y=>{ee.current=y,typeof L=="function"?L(y):L&&(L.current=y)},id:R,type:"button",className:"ui-dpkc__trigger","aria-haspopup":"dialog","aria-expanded":A,"aria-controls":A?s:void 0,"aria-label":z?`${z}, ${W?E.long.format(W):h}`:void 0,"aria-labelledby":z?void 0:o!=null?`${m} ${R}`:void 0,"aria-describedby":fe?r:void 0,"aria-invalid":Re||void 0,"aria-required":M||void 0,disabled:b,onClick:()=>A?Q():Ie(),onKeyDown:y=>{!A&&(y.key==="ArrowDown"||y.key==="ArrowUp")?(y.preventDefault(),Ie()):A&&y.key==="Escape"&&(y.preventDefault(),Q())},children:[t.jsx("span",{className:"ui-dpkc__icon","aria-hidden":"true",children:t.jsx(Va,{})}),t.jsx("span",{className:"ui-dpkc__value","data-empty":W?void 0:"",children:W?E.value.format(W):h},W?W.getTime():"empty"),t.jsx("span",{className:"ui-dpkc__chevron","aria-hidden":"true",children:t.jsx(Xa,{})})]}),k&&t.jsx("input",{type:"hidden",name:k,value:W?Ba(W):""}),A&&t.jsxs("div",{ref:te,id:s,className:"ui-dpkc__panel",role:"dialog","aria-modal":"false","aria-labelledby":$,popover:"manual",onKeyDown:y=>{y.key==="Escape"&&(y.preventDefault(),y.stopPropagation(),Q())},onBlur:y=>{const B=y.relatedTarget;B&&!te.current?.contains(B)&&!ee.current?.contains(B)&&Q(!1)},children:[t.jsxs("div",{className:"ui-dpkc__nav",children:[t.jsx("button",{type:"button",className:"ui-dpkc__arrow","aria-label":"Previous month",disabled:!yt,onClick:()=>Pe(-1),children:t.jsx(Zt,{d:"M15 6C15 6 9 10.42 9 12C9 13.58 15 18 15 18"})}),t.jsx("div",{className:"ui-dpkc__title",id:$,"aria-live":"polite",children:t.jsx("span",{"data-dir":De,children:E.month.format(q)},q.getTime())}),t.jsx("button",{type:"button",className:"ui-dpkc__arrow","aria-label":"Next month",disabled:!jt,onClick:()=>Pe(1),children:t.jsx(Zt,{d:"M9 6C9 6 15 10.42 15 12C15 13.58 9 18 9 18"})})]}),t.jsxs("div",{role:"grid","aria-labelledby":$,className:"ui-dpkc__grid",onKeyDown:Et,onPointerDown:()=>J.current=!1,children:[t.jsx("div",{role:"row",className:"ui-dpkc__weekdays",children:Nt.map(y=>t.jsx("span",{role:"columnheader","aria-label":y.long,className:"ui-dpkc__weekday",children:t.jsx("abbr",{title:y.long,children:y.text})},y.key))}),t.jsx("div",{className:"ui-dpkc__weeks","data-dir":De,children:me.map((y,B)=>t.jsx("div",{role:"row",className:"ui-dpkc__week",children:y.map(F=>{const K=_e(F,W),$t=H(F);return t.jsx("span",{role:"gridcell","aria-selected":K,className:"ui-dpkc__cell",children:t.jsx("button",{type:"button",className:"ui-dpkc__day","data-day":F.getTime(),"data-outside":!lt(F,q)||void 0,"data-chosen":K||void 0,tabIndex:_e(F,St)?0:-1,"aria-label":E.long.format(F),"aria-current":_e(F,N)?"date":void 0,"aria-disabled":$t||void 0,onClick:()=>Ae(F),onFocus:()=>_e(F,U)||ie(F),children:E.day(F)})},F.getTime())})},B))},q.getTime())]})]}),fe&&t.jsx("p",{className:"ui-dpkc__message",id:r,"aria-live":Ke(v)?"polite":void 0,children:fe},Ke(v)?"error":"hint")]})}const Ya=["sm","md","lg"],Ke=e=>e!=null&&typeof e!="boolean"&&e!=="";function qa(e,i){const c=i.getBoundingClientRect(),l=6,a=8,g=document.documentElement.clientWidth||window.innerWidth,f=window.innerHeight,p=e.offsetWidth,h=e.offsetHeight,o=f-c.bottom-l-a,x=c.top-l-a,v=o<h&&x>o,n=getComputedStyle(i).direction==="rtl",_=Math.min(Math.max(a,n?c.right-p:c.left),Math.max(a,g-a-p)),b=v?Math.max(a,c.top-l-h):c.bottom+l;e.style.left=`${Math.round(_)}px`,e.style.top=`${Math.round(b)}px`,e.toggleAttribute("data-up",v)}function Va(){return t.jsxs("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[t.jsx("path",{d:"M16 2V6M8 2V6"}),t.jsx("path",{d:"M13 4H11C7.23 4 5.34 4 4.17 5.17C3 6.34 3 8.23 3 12V14C3 17.77 3 19.66 4.17 20.83C5.34 22 7.23 22 11 22H13C16.77 22 18.66 22 19.83 20.83C21 19.66 21 17.77 21 14V12C21 8.23 21 6.34 19.83 5.17C18.66 4 16.77 4 13 4Z"}),t.jsx("path",{d:"M3 10H21"}),t.jsx("path",{d:"M12 14H12.01M12 18H12.01M7.5 14H7.51M7.5 18H7.51M16.5 14H16.51",strokeWidth:"2"})]})}function Zt({d:e}){return t.jsx("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:t.jsx("path",{d:e})})}function Xa(){return t.jsx("svg",{viewBox:"0 0 24 24",width:"14",height:"14",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:t.jsx("path",{d:"M18 9C18 9 13.58 15 12 15C10.42 15 6 9 6 9"})})}const Ga=`
/* Colors and motion as variables – override them on .ui-dpkc (see Theming in the docs) */
.ui-dpkc {
  --ui-dpkc-title: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-dpkc-strong: var(--aui-ink, #000000);
  --ui-dpkc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-dpkc-subtle: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-dpkc-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.27));
  --ui-dpkc-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-dpkc-surface: var(--aui-surface, #ffffff);
  --ui-dpkc-card: var(--aui-overlay, var(--aui-surface, #ffffff));
  --ui-dpkc-wash: rgba(0, 0, 0, 0.045);
  --ui-dpkc-readonly: rgba(0, 0, 0, 0.02);
  /* The chosen day: a dark chip; today: blue text and a dot */
  --ui-dpkc-chip: var(--aui-primary, rgba(0, 0, 0, 0.88));
  --ui-dpkc-on-chip: var(--aui-on-primary, #fcfcfc);
  --ui-dpkc-accent: rgba(0, 96, 226, 0.765);
  --ui-dpkc-today-on-chip: var(--aui-blue, #4fb0fe);
  --ui-dpkc-shadow: 0 0 0 0.5px var(--aui-border, rgba(0, 0, 0, 0.08)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-dpkc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.13)), 0 1px 1px -1px rgba(0, 0, 0, 0.12), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  --ui-dpkc-shadow-open: 0 0 0 1px var(--aui-border-strong, rgba(0, 0, 0, 0.28)), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  --ui-dpkc-shadow-pop: var(--aui-shadow-popover, 0 0 0 0.5px rgba(0, 0, 0, 0.08), 0 8px 24px -6px rgba(0, 0, 0, 0.14), 0 2px 6px -2px rgba(0, 0, 0, 0.06));
  --ui-dpkc-danger: var(--aui-danger, #c4320a);
  --ui-dpkc-danger-edge: color-mix(in srgb, var(--aui-red, #f04438) 55%, transparent);
  --ui-dpkc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-dpkc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  --ui-dpkc-spring: cubic-bezier(0.34, 1.56, 0.64, 1);

  --h: 32px;
  --px: 10px;
  --fs: 13px;
  --radius: var(--aui-radius, 7px);
  --cell: 32px;

  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-dpkc-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-dpkc[data-size="sm"] { --h: 28px; --px: 8px; --radius: calc(var(--aui-radius, 7px) - 1px); }
.ui-dpkc[data-size="lg"] { --h: 36px; --px: 12px; --fs: 14px; --radius: calc(var(--aui-radius, 7px) + 1px); }
/* Touch screens: a comfortable tap height, 16px text and bigger days */
@media (pointer: coarse) {
  .ui-dpkc { --fs: 16px; --cell: 40px; }
  .ui-dpkc[data-size="sm"] { --h: 34px; }
  .ui-dpkc[data-size="md"] { --h: 38px; }
  .ui-dpkc[data-size="lg"] { --h: 40px; }
}
.ui-dpkc *, .ui-dpkc *::before, .ui-dpkc *::after { box-sizing: border-box; }
:where(.ui-dpkc) button { margin: 0; padding: 0; border: 0; background: none; font: inherit; color: inherit; cursor: pointer; -webkit-tap-highlight-color: transparent; }
:where(.ui-dpkc) svg { display: block; flex: none; }
.ui-dpkc button:focus-visible { outline: 2px solid var(--ui-dpkc-focus); outline-offset: 2px; }

.ui-dpkc__head { display: flex; align-items: baseline; gap: 6px; min-width: 0; }
.ui-dpkc__label { min-width: 0; font-weight: 500; color: var(--ui-dpkc-title); overflow-wrap: anywhere; cursor: default; }
.ui-dpkc__optional { flex: none; font-size: 12px; line-height: 16px; color: var(--ui-dpkc-subtle); }

/* The field: the Text Field's look – white, a hairline edge that firms up on hover and while open */
.ui-dpkc__trigger {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  height: var(--h);
  min-width: 0;
  padding: 0 calc(var(--px) - 2px) 0 var(--px);
  border-radius: var(--radius);
  background: var(--ui-dpkc-surface);
  box-shadow: var(--ui-dpkc-shadow);
  font-size: var(--fs);
  color: var(--ui-dpkc-ink);
  text-align: start;
  transition: box-shadow 140ms ease, background-color 140ms ease;
}
.ui-dpkc__trigger:hover { box-shadow: var(--ui-dpkc-shadow-hover); }
.ui-dpkc[data-open] .ui-dpkc__trigger { box-shadow: var(--ui-dpkc-shadow-open); }
.ui-dpkc[data-invalid] .ui-dpkc__trigger { box-shadow: 0 0 0 1px var(--ui-dpkc-danger-edge), 0 1px 2px 0 rgba(0, 0, 0, 0.05); }
.ui-dpkc__trigger:disabled { background: var(--ui-dpkc-readonly); box-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06); cursor: not-allowed; }
.ui-dpkc[data-disabled] { opacity: 0.55; }
.ui-dpkc__icon, .ui-dpkc__chevron { display: grid; flex: none; place-items: center; width: 16px; height: 16px; color: var(--ui-dpkc-icon); }
.ui-dpkc__chevron { transition: transform 240ms var(--ui-dpkc-ease); }
.ui-dpkc[data-open] .ui-dpkc__chevron { transform: rotate(180deg); }
.ui-dpkc__value { flex: 1; min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; font-variant-numeric: tabular-nums; animation: ui-dpkc-value 240ms var(--ui-dpkc-ease) both; }
.ui-dpkc__value[data-empty] { color: var(--ui-dpkc-faint); animation: none; }

/* The card: white in the top layer, a 0.5px edge and a soft drop */
.ui-dpkc__panel {
  position: fixed;
  inset: auto;
  z-index: 1000;
  width: calc(var(--cell) * 7 + 16px);
  max-width: calc(100vw - 16px);
  margin: 0;
  padding: 8px;
  border: 0;
  border-radius: 10px;
  background: var(--ui-dpkc-card);
  box-shadow: var(--ui-dpkc-shadow-pop);
  color: var(--ui-dpkc-ink);
  font: inherit;
  font-size: 13px;
  overflow: hidden;
  transform-origin: top left;
  animation: ui-dpkc-open 200ms var(--ui-dpkc-ease) both;
}
.ui-dpkc__panel:dir(rtl) { transform-origin: top right; }
.ui-dpkc__panel[data-up] { transform-origin: bottom left; animation-name: ui-dpkc-open-up; }
.ui-dpkc__panel::backdrop { display: none; }

/* Month name between the two arrows */
.ui-dpkc__nav { display: flex; align-items: center; gap: 4px; height: 28px; margin-bottom: 4px; }
.ui-dpkc__title { flex: 1; min-width: 0; overflow: hidden; text-align: center; font-weight: 500; white-space: nowrap; color: var(--ui-dpkc-strong); }
.ui-dpkc__title > span { display: block; overflow: hidden; text-overflow: ellipsis; animation: ui-dpkc-fade 220ms var(--ui-dpkc-ease) both; }
.ui-dpkc__arrow { display: grid; flex: none; place-items: center; width: 28px; height: 28px; border-radius: 6px; color: var(--ui-dpkc-icon); transition: background-color 120ms ease, color 120ms ease; }
.ui-dpkc__arrow:hover:not(:disabled) { background: var(--ui-dpkc-wash); color: var(--ui-dpkc-ink); }
.ui-dpkc__arrow:disabled { opacity: 0.35; cursor: default; }
.ui-dpkc__arrow:dir(rtl) svg { transform: scaleX(-1); }

/* The month: weekday heads and six weeks of days that touch */
.ui-dpkc__grid { display: grid; }
.ui-dpkc__weekdays, .ui-dpkc__week { display: grid; grid-template-columns: repeat(7, minmax(0, var(--cell))); justify-content: center; }
.ui-dpkc__weekday { height: 24px; overflow: hidden; font-size: 10px; font-weight: 500; line-height: 24px; letter-spacing: 0.5px; text-transform: uppercase; text-align: center; white-space: nowrap; color: var(--ui-dpkc-subtle); }
.ui-dpkc__weekday abbr { text-decoration: none; cursor: default; }
.ui-dpkc__weeks { animation: ui-dpkc-slide 260ms var(--ui-dpkc-ease) both; }
.ui-dpkc__weeks[data-dir="-1"] { animation-name: ui-dpkc-slide-back; }
.ui-dpkc__cell { display: grid; height: var(--cell); }
.ui-dpkc__day {
  position: relative;
  margin: 2px;
  border-radius: 6px;
  font-size: 13px;
  line-height: 20px;
  font-variant-numeric: tabular-nums;
  color: var(--ui-dpkc-ink);
  transition: background-color 120ms ease, color 120ms ease, transform 160ms var(--ui-dpkc-ease);
}
.ui-dpkc__day:hover:not([aria-disabled]):not([data-chosen]) { background: var(--ui-dpkc-wash); }
.ui-dpkc__day:active:not([aria-disabled]) { transform: scale(0.94); }
/* Days of the months around: quieter, still a press away */
.ui-dpkc__day[data-outside] { color: var(--ui-dpkc-subtle); }
.ui-dpkc__day[aria-disabled] { color: var(--ui-dpkc-faint); cursor: default; }
/* The days touch each other: their ring sits inside */
.ui-dpkc .ui-dpkc__day:focus-visible { outline-offset: -2px; }
/* Today: blue, with a small dot under the number */
.ui-dpkc__day[aria-current="date"] { color: var(--ui-dpkc-accent); font-weight: 500; }
.ui-dpkc__day[aria-current="date"]::after { content: ""; position: absolute; left: 50%; bottom: 3px; width: 4px; height: 4px; margin-left: -2px; border-radius: 50%; background: currentColor; }
/* The chosen day: a dark chip that pops in */
.ui-dpkc__day[data-chosen] { background: var(--ui-dpkc-chip); color: var(--ui-dpkc-on-chip); font-weight: 500; animation: ui-dpkc-pick 380ms var(--ui-dpkc-spring); }
.ui-dpkc__day[data-chosen][aria-current="date"]::after { background: var(--ui-dpkc-today-on-chip); }

.ui-dpkc__message { margin: 0; font-size: 12px; line-height: 16px; color: var(--ui-dpkc-subtle); overflow-wrap: anywhere; animation: ui-dpkc-message 260ms var(--ui-dpkc-ease); }
.ui-dpkc[data-invalid] .ui-dpkc__message { color: var(--ui-dpkc-danger); }

@keyframes ui-dpkc-open { from { opacity: 0; transform: translateY(-4px) scale(0.98); } }
@keyframes ui-dpkc-open-up { from { opacity: 0; transform: translateY(4px) scale(0.98); } }
@keyframes ui-dpkc-slide { from { opacity: 0; transform: translateX(12px); } }
@keyframes ui-dpkc-slide-back { from { opacity: 0; transform: translateX(-12px); } }
@keyframes ui-dpkc-fade { from { opacity: 0; } }
@keyframes ui-dpkc-value { from { opacity: 0; transform: translateY(3px); } }
@keyframes ui-dpkc-pick { 0% { transform: scale(0.82); } 60% { transform: scale(1.06); } 100% { transform: scale(1); } }
@keyframes ui-dpkc-message { from { opacity: 0; transform: translateY(-3px); filter: blur(2px); } }

@media (prefers-reduced-motion: reduce) {
  .ui-dpkc *, .ui-dpkc *::before, .ui-dpkc *::after { animation-duration: 1ms !important; transition-duration: 1ms !important; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-dpkc {
  --ui-dpkc-title: var(--aui-ink, rgba(255, 255, 255, 0.92));
  --ui-dpkc-strong: var(--aui-ink, #ffffff);
  --ui-dpkc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-dpkc-subtle: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-dpkc-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.28));
  --ui-dpkc-icon: var(--aui-muted, rgba(255, 255, 255, 0.5));
  --ui-dpkc-surface: var(--aui-surface, #1c1c1e);
  --ui-dpkc-card: var(--aui-overlay, var(--aui-surface, #1f1f22));
  --ui-dpkc-wash: rgba(255, 255, 255, 0.07);
  --ui-dpkc-readonly: rgba(255, 255, 255, 0.03);
  --ui-dpkc-chip: var(--aui-primary, rgba(255, 255, 255, 0.9));
  --ui-dpkc-on-chip: var(--aui-on-primary, #111113);
  --ui-dpkc-accent: var(--aui-blue, #4fb0fe);
  --ui-dpkc-today-on-chip: #0070d6;
  --ui-dpkc-shadow: 0 0 0 0.5px var(--aui-border, rgba(255, 255, 255, 0.14)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-dpkc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.2)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-dpkc-shadow-open: 0 0 0 1px var(--aui-border-strong, rgba(255, 255, 255, 0.3)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-dpkc-shadow-pop: var(--aui-shadow-popover, 0 0 0 0.5px rgba(255, 255, 255, 0.12), 0 12px 32px -8px rgba(0, 0, 0, 0.6));
  --ui-dpkc-danger: var(--aui-danger, #ff8a7a);
  --ui-dpkc-danger-edge: color-mix(in srgb, var(--aui-red, #ff6b5f) 50%, transparent);
  --ui-dpkc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  color-scheme: dark;
}
`;Z("i",Object.freeze(Object.defineProperty({__proto__:null,DatePicker:Ka},Symbol.toStringTag,{value:"Module"})));const $e=e=>e instanceof Date&&!Number.isNaN(e.getTime()),pe=e=>new Date(e.getFullYear(),e.getMonth(),e.getDate()),oe=(e,i)=>new Date(e.getFullYear(),e.getMonth(),e.getDate()+i),we=e=>new Date(e.getFullYear(),e.getMonth(),1),Za=(e,i)=>new Date(e,i+1,0).getDate(),pt=(e,i)=>new Date(e.getFullYear(),e.getMonth()+i,Math.min(e.getDate(),Za(e.getFullYear(),e.getMonth()+i))),ke=(e,i)=>!!e&&!!i&&e.getTime()===i.getTime(),ht=(e,i)=>e.getFullYear()===i.getFullYear()&&e.getMonth()===i.getMonth(),ft=(e,i,c)=>i&&e<i?i:c&&e>c?c:e,Jt=e=>String(e).padStart(2,"0"),Ja=e=>`${String(e.getFullYear()).padStart(4,"0")}-${Jt(e.getMonth()+1)}-${Jt(e.getDate())}`;function Qa(e,i){const c=we(e),l=oe(c,-((c.getDay()-i+7)%7));return Array.from({length:6},(a,g)=>Array.from({length:7},(f,p)=>oe(l,g*7+p)))}function er(e){if(e)try{return Intl.getCanonicalLocales(e)[0]}catch{return}}const tr=new Set(["US","CA","MX","BR","JP","KR","TW","HK","IL","PH","IN","ZA","SA","PE","CO","VE","GT","PR"]);function ir(e){try{const i=new Intl.Locale(e??new Intl.DateTimeFormat().resolvedOptions().locale),c=i.getWeekInfo?.()??i.weekInfo;if(c&&c.firstDay>=1&&c.firstDay<=7)return c.firstDay%7;const l=i.maximize().region;return l&&tr.has(l)?0:1}catch{return 1}}function ar({value:e,defaultValue:i=null,onChange:c,min:l,max:a,isDateDisabled:g,locale:f,weekStartsOn:p,placeholder:h="Pick a date",label:o,hint:x,error:v,optional:n=!1,size:_="md",disabled:b=!1,name:k,required:M,today:T,defaultOpen:D=!1,id:P,className:C,"aria-label":z,ref:L}){const j=d.useId(),R=P??`${j}-trigger`,s=`${j}-panel`,m=`${j}-label`,$=`${j}-title`,r=`${j}-message`,u=er(f),E=d.useMemo(()=>{const y=B=>new Intl.DateTimeFormat(u,{...B,calendar:"gregory"});return{value:y({weekday:"short",month:"short",day:"numeric",year:"numeric"}),month:y({month:"long",year:"numeric"}),long:y({weekday:"long",month:"long",day:"numeric",year:"numeric"}),day:B=>y({day:"numeric"}).formatToParts(B).find(F=>F.type==="day")?.value??String(B.getDate()),wdShort:y({weekday:"short"}),wdNarrow:y({weekday:"narrow"}),wdLong:y({weekday:"long"})}},[u]),I=p!=null&&p>=0&&p<=6?Math.floor(p):ir(u),O=$e(T)?pe(T).getTime():void 0,N=d.useMemo(()=>O!=null?new Date(O):pe(new Date),[O]),w=$e(l)?pe(l):void 0,S=$e(a)&&(!w||pe(a)>=w)?pe(a):void 0,H=y=>!!w&&y<w||!!S&&y>S||!!g?.(y),[Y,X]=d.useState(()=>$e(i)?pe(i):null),W=e!==void 0?$e(e)?pe(e):null:Y,G=()=>ft(W??N,w,S),[A,V]=d.useState(D&&!b),[U,ie]=d.useState(G),[q,he]=d.useState(()=>we(G())),[De,Le]=d.useState(1),ee=d.useRef(null),te=d.useRef(null),J=d.useRef(!1),Re=!!v,fe=Ye(v)?v:Ye(x)?x:null,wt=rr.includes(_)?_:"md",Ie=()=>{if(b)return;const y=G();ie(y),he(we(y)),J.current=!0,V(!0)},Q=(y=!0)=>{V(!1),J.current=!1,y&&ee.current?.focus({preventScroll:!0})},Ae=y=>{H(y)||(e===void 0&&X(y),ke(y,W)||c?.(y),Q())},kt=y=>{const B=we(y);B.getTime()!==q.getTime()&&(Le(B>q?1:-1),he(B))},Pe=y=>{J.current=!1;const B=new Date(q.getFullYear(),q.getMonth()+y,1);ie(ft(pt(U,y),w,S)),Le(y>0?1:-1),he(B)},yt=!w||we(w)<q,jt=!S||we(S)>q;d.useLayoutEffect(()=>{const y=te.current;if(!A||!y)return;"showPopover"in y&&!y.matches(":popover-open")&&y.showPopover();const B=()=>{const F=ee.current;F&&nr(y,F)};return B(),window.addEventListener("resize",B),window.addEventListener("scroll",B,!0),()=>{window.removeEventListener("resize",B),window.removeEventListener("scroll",B,!0),"hidePopover"in y&&y.isConnected&&y.matches(":popover-open")&&y.hidePopover()}},[A]),d.useLayoutEffect(()=>{!A||!J.current||te.current?.querySelector(`[data-day="${U.getTime()}"]`)?.focus({preventScroll:!0})},[A,U,q]),d.useEffect(()=>{if(!A)return;const y=B=>{const F=B.target;ee.current?.contains(F)||te.current?.contains(F)||Q(!1)};return document.addEventListener("pointerdown",y,!0),()=>document.removeEventListener("pointerdown",y,!0)},[A]);const Et=y=>{const F=getComputedStyle(y.currentTarget).direction==="rtl"?-1:1;let K=null;switch(y.key){case"ArrowLeft":K=oe(U,-F);break;case"ArrowRight":K=oe(U,F);break;case"ArrowUp":K=oe(U,-7);break;case"ArrowDown":K=oe(U,7);break;case"PageUp":K=pt(U,y.shiftKey?-12:-1);break;case"PageDown":K=pt(U,y.shiftKey?12:1);break;case"Home":K=oe(U,-((U.getDay()-I+7)%7));break;case"End":K=oe(U,6-(U.getDay()-I+7)%7);break;case"Enter":case" ":y.preventDefault(),Ae(U);return;default:return}y.preventDefault(),K=ft(K,w,S),J.current=!0,ie(K),kt(K)},me=Qa(q,I),ge=me.flat(),St=ge.some(y=>ke(y,U))?U:ge.find(y=>ht(y,q)&&!H(y))??ge.find(y=>ht(y,q)),Nt=me[0].map(y=>{const B=E.wdShort.format(y).replace(/\.$/,""),F=/^\p{Script=Latin}/u.test(B)?B.slice(0,2):B.length>3?E.wdNarrow.format(y):B;return{key:y.getDay(),text:F,long:E.wdLong.format(y)}});return t.jsxs("div",{className:["ui-dpk",C].filter(Boolean).join(" "),"data-size":wt,"data-open":A||void 0,"data-invalid":Re||void 0,"data-disabled":b||void 0,children:[t.jsx("style",{href:"ui-date-picker",precedence:"default",children:sr}),o!=null&&t.jsxs("div",{className:"ui-dpk__head",children:[t.jsx("label",{className:"ui-dpk__label",id:m,htmlFor:R,children:o}),n&&t.jsx("span",{className:"ui-dpk__optional",children:"Optional"})]}),t.jsxs("button",{ref:y=>{ee.current=y,typeof L=="function"?L(y):L&&(L.current=y)},id:R,type:"button",className:"ui-dpk__trigger","aria-haspopup":"dialog","aria-expanded":A,"aria-controls":A?s:void 0,"aria-label":z?`${z}, ${W?E.long.format(W):h}`:void 0,"aria-labelledby":z?void 0:o!=null?`${m} ${R}`:void 0,"aria-describedby":fe?r:void 0,"aria-invalid":Re||void 0,"aria-required":M||void 0,disabled:b,onClick:()=>A?Q():Ie(),onKeyDown:y=>{!A&&(y.key==="ArrowDown"||y.key==="ArrowUp")?(y.preventDefault(),Ie()):A&&y.key==="Escape"&&(y.preventDefault(),Q())},children:[t.jsx("span",{className:"ui-dpk__icon","aria-hidden":"true",children:t.jsx(or,{})}),t.jsx("span",{className:"ui-dpk__value","data-empty":W?void 0:"",children:W?E.value.format(W):h},W?W.getTime():"empty"),t.jsx("span",{className:"ui-dpk__chevron","aria-hidden":"true",children:t.jsx(cr,{})})]}),k&&t.jsx("input",{type:"hidden",name:k,value:W?Ja(W):""}),A&&t.jsxs("div",{ref:te,id:s,className:"ui-dpk__panel",role:"dialog","aria-modal":"false","aria-labelledby":$,popover:"manual",onKeyDown:y=>{y.key==="Escape"&&(y.preventDefault(),y.stopPropagation(),Q())},onBlur:y=>{const B=y.relatedTarget;B&&!te.current?.contains(B)&&!ee.current?.contains(B)&&Q(!1)},children:[t.jsxs("div",{className:"ui-dpk__nav",children:[t.jsx("button",{type:"button",className:"ui-dpk__arrow","aria-label":"Previous month",disabled:!yt,onClick:()=>Pe(-1),children:t.jsx(Qt,{d:"M15 6C15 6 9 10.42 9 12C9 13.58 15 18 15 18"})}),t.jsx("div",{className:"ui-dpk__title",id:$,"aria-live":"polite",children:t.jsx("span",{"data-dir":De,children:E.month.format(q)},q.getTime())}),t.jsx("button",{type:"button",className:"ui-dpk__arrow","aria-label":"Next month",disabled:!jt,onClick:()=>Pe(1),children:t.jsx(Qt,{d:"M9 6C9 6 15 10.42 15 12C15 13.58 9 18 9 18"})})]}),t.jsxs("div",{role:"grid","aria-labelledby":$,className:"ui-dpk__grid",onKeyDown:Et,onPointerDown:()=>J.current=!1,children:[t.jsx("div",{role:"row",className:"ui-dpk__weekdays",children:Nt.map(y=>t.jsx("span",{role:"columnheader","aria-label":y.long,className:"ui-dpk__weekday",children:t.jsx("abbr",{title:y.long,children:y.text})},y.key))}),t.jsx("div",{className:"ui-dpk__weeks","data-dir":De,children:me.map((y,B)=>t.jsx("div",{role:"row",className:"ui-dpk__week",children:y.map(F=>{const K=ke(F,W),$t=H(F);return t.jsx("span",{role:"gridcell","aria-selected":K,className:"ui-dpk__cell",children:t.jsx("button",{type:"button",className:"ui-dpk__day","data-day":F.getTime(),"data-outside":!ht(F,q)||void 0,"data-chosen":K||void 0,tabIndex:ke(F,St)?0:-1,"aria-label":E.long.format(F),"aria-current":ke(F,N)?"date":void 0,"aria-disabled":$t||void 0,onClick:()=>Ae(F),onFocus:()=>ke(F,U)||ie(F),children:E.day(F)})},F.getTime())})},B))},q.getTime())]})]}),fe&&t.jsx("p",{className:"ui-dpk__message",id:r,"aria-live":Ye(v)?"polite":void 0,children:fe},Ye(v)?"error":"hint")]})}const rr=["sm","md","lg"],Ye=e=>e!=null&&typeof e!="boolean"&&e!=="";function nr(e,i){const c=i.getBoundingClientRect(),l=6,a=8,g=document.documentElement.clientWidth||window.innerWidth,f=window.innerHeight,p=e.offsetWidth,h=e.offsetHeight,o=f-c.bottom-l-a,x=c.top-l-a,v=o<h&&x>o,n=getComputedStyle(i).direction==="rtl",_=Math.min(Math.max(a,n?c.right-p:c.left),Math.max(a,g-a-p)),b=v?Math.max(a,c.top-l-h):c.bottom+l;e.style.left=`${Math.round(_)}px`,e.style.top=`${Math.round(b)}px`,e.toggleAttribute("data-up",v)}function or(){return t.jsxs("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[t.jsx("path",{d:"M16 2V6M8 2V6"}),t.jsx("path",{d:"M13 4H11C7.23 4 5.34 4 4.17 5.17C3 6.34 3 8.23 3 12V14C3 17.77 3 19.66 4.17 20.83C5.34 22 7.23 22 11 22H13C16.77 22 18.66 22 19.83 20.83C21 19.66 21 17.77 21 14V12C21 8.23 21 6.34 19.83 5.17C18.66 4 16.77 4 13 4Z"}),t.jsx("path",{d:"M3 10H21"}),t.jsx("path",{d:"M12 14H12.01M12 18H12.01M7.5 14H7.51M7.5 18H7.51M16.5 14H16.51",strokeWidth:"2"})]})}function Qt({d:e}){return t.jsx("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:t.jsx("path",{d:e})})}function cr(){return t.jsx("svg",{viewBox:"0 0 24 24",width:"14",height:"14",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:t.jsx("path",{d:"M18 9C18 9 13.58 15 12 15C10.42 15 6 9 6 9"})})}const sr=`
/* Colors and motion as variables – override them on .ui-dpk (see Theming in the docs) */
.ui-dpk {
  --ui-dpk-title: var(--aui-ink, #171717);
  --ui-dpk-strong: var(--aui-ink, #171717);
  --ui-dpk-ink: var(--aui-ink, #171717);
  --ui-dpk-subtle: var(--aui-muted, #8f8f8f);
  --ui-dpk-faint: var(--aui-placeholder, #c4c4c7);
  --ui-dpk-icon: var(--aui-muted, #8f8f8f);
  --ui-dpk-surface: var(--aui-surface, #ffffff);
  --ui-dpk-card: var(--aui-overlay, var(--aui-surface, #ffffff));
  --ui-dpk-line: var(--aui-border, #e6e6e8);
  --ui-dpk-edge: var(--aui-border-strong, #d4d4d8);
  --ui-dpk-edge-open: var(--aui-border-strong, #b4b4bb);
  --ui-dpk-hover: var(--aui-subtle, #f2f2f3);
  --ui-dpk-readonly: #fafafa;
  /* The chosen day: a blue chip */
  --ui-dpk-accent: var(--aui-blue, #4fb0fe);
  --ui-dpk-on-accent: #ffffff;
  --ui-dpk-shadow-pop: var(--aui-shadow-popover, 0 0 0 1px rgba(0, 0, 0, 0.06), 0 18px 40px -12px rgba(0, 0, 0, 0.18), 0 4px 12px -4px rgba(0, 0, 0, 0.06));
  --ui-dpk-danger: var(--aui-danger, #c4320a);
  --ui-dpk-danger-edge: #ff8a7a;
  --ui-dpk-danger-wash: color-mix(in srgb, var(--aui-red, #f04438) 4%, transparent);
  --ui-dpk-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-dpk-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  --ui-dpk-spring: cubic-bezier(0.34, 1.56, 0.64, 1);

  --h: 36px;
  --px: 12px;
  --fs: 13.5px;
  --radius: var(--aui-radius, 10px);
  --cell: 34px;

  display: flex;
  flex-direction: column;
  gap: 7px;
  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13.5px;
  line-height: 20px;
  color: var(--ui-dpk-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-dpk[data-size="sm"] { --h: 32px; --px: 10px; --fs: 13px; --radius: calc(var(--aui-radius, 10px) - 1px); }
.ui-dpk[data-size="lg"] { --h: 40px; --px: 14px; --fs: 14px; --radius: calc(var(--aui-radius, 10px) + 2px); }
/* Touch screens: a comfortable tap height, 16px text and bigger days */
@media (pointer: coarse) {
  .ui-dpk { --fs: 16px; --cell: 40px; }
  .ui-dpk[data-size="sm"] { --h: 36px; }
  .ui-dpk[data-size="md"] { --h: 40px; }
  .ui-dpk[data-size="lg"] { --h: 44px; }
}
.ui-dpk *, .ui-dpk *::before, .ui-dpk *::after { box-sizing: border-box; }
:where(.ui-dpk) button { margin: 0; padding: 0; border: 0; background: none; font: inherit; color: inherit; cursor: pointer; -webkit-tap-highlight-color: transparent; }
:where(.ui-dpk) svg { display: block; flex: none; }
.ui-dpk button:focus-visible { outline: 2px solid var(--ui-dpk-focus); outline-offset: 2px; }

.ui-dpk__head { display: flex; align-items: baseline; gap: 6px; min-width: 0; padding: 0 2px; }
.ui-dpk__label { min-width: 0; font-size: 13px; font-weight: 500; color: var(--ui-dpk-title); overflow-wrap: anywhere; cursor: default; }
.ui-dpk__optional { flex: none; font-size: 12px; line-height: 16px; color: var(--ui-dpk-subtle); }

/* The field: the Text Field's look – white with a 1px gray edge that darkens on hover and while open */
.ui-dpk__trigger {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  height: var(--h);
  min-width: 0;
  padding: 0 calc(var(--px) - 2px) 0 var(--px);
  border-radius: var(--radius);
  background: var(--ui-dpk-surface);
  box-shadow: 0 0 0 1px var(--ui-dpk-line), 0 1px 2px rgba(0, 0, 0, 0.04);
  font-size: var(--fs);
  color: var(--ui-dpk-ink);
  text-align: start;
  transition: box-shadow 140ms ease, background-color 140ms ease;
}
.ui-dpk__trigger:hover { box-shadow: 0 0 0 1px var(--ui-dpk-edge), 0 1px 2px rgba(0, 0, 0, 0.04); }
.ui-dpk[data-open] .ui-dpk__trigger { box-shadow: 0 0 0 1px var(--ui-dpk-edge-open), 0 1px 2px rgba(0, 0, 0, 0.04); }
.ui-dpk[data-invalid] .ui-dpk__trigger { background: var(--ui-dpk-danger-wash); box-shadow: 0 0 0 1px var(--ui-dpk-danger-edge), 0 1px 2px rgba(0, 0, 0, 0.04); }
.ui-dpk__trigger:disabled { background: var(--ui-dpk-readonly); box-shadow: 0 0 0 1px var(--ui-dpk-line); cursor: not-allowed; }
.ui-dpk[data-disabled] { opacity: 0.55; }
.ui-dpk__icon, .ui-dpk__chevron { display: grid; flex: none; place-items: center; width: 16px; height: 16px; color: var(--ui-dpk-icon); }
.ui-dpk__chevron { transition: transform 240ms var(--ui-dpk-ease); }
.ui-dpk[data-open] .ui-dpk__chevron { transform: rotate(180deg); }
.ui-dpk__value { flex: 1; min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; font-variant-numeric: tabular-nums; animation: ui-dpk-value 260ms var(--ui-dpk-ease) both; }
.ui-dpk__value[data-empty] { color: var(--ui-dpk-faint); animation: none; }

/* The card: white in the top layer, a 1px edge and a deeper drop */
.ui-dpk__panel {
  position: fixed;
  inset: auto;
  z-index: 1000;
  width: calc(var(--cell) * 7 + 20px);
  max-width: calc(100vw - 16px);
  margin: 0;
  padding: 10px;
  border: 0;
  border-radius: 16px;
  background: var(--ui-dpk-card);
  box-shadow: var(--ui-dpk-shadow-pop);
  color: var(--ui-dpk-ink);
  font: inherit;
  font-size: 13px;
  overflow: hidden;
  transform-origin: top left;
  animation: ui-dpk-open 220ms var(--ui-dpk-ease) both;
}
.ui-dpk__panel:dir(rtl) { transform-origin: top right; }
.ui-dpk__panel[data-up] { transform-origin: bottom left; animation-name: ui-dpk-open-up; }
.ui-dpk__panel::backdrop { display: none; }

/* Month name between the two arrows */
.ui-dpk__nav { display: flex; align-items: center; gap: 4px; height: 30px; margin-bottom: 4px; }
.ui-dpk__title { flex: 1; min-width: 0; overflow: hidden; text-align: center; font-size: 13.5px; font-weight: 600; white-space: nowrap; color: var(--ui-dpk-strong); }
.ui-dpk__title > span { display: block; overflow: hidden; text-overflow: ellipsis; animation: ui-dpk-fade 240ms var(--ui-dpk-ease) both; }
.ui-dpk__arrow { display: grid; flex: none; place-items: center; width: 30px; height: 30px; border-radius: 9px; color: var(--ui-dpk-icon); transition: background-color 140ms ease, color 140ms ease; }
.ui-dpk__arrow:hover:not(:disabled) { background: var(--ui-dpk-hover); color: var(--ui-dpk-ink); }
.ui-dpk__arrow:disabled { opacity: 0.35; cursor: default; }
.ui-dpk__arrow:dir(rtl) svg { transform: scaleX(-1); }

/* The month: weekday heads and six weeks of days that touch */
.ui-dpk__grid { display: grid; }
.ui-dpk__weekdays, .ui-dpk__week { display: grid; grid-template-columns: repeat(7, minmax(0, var(--cell))); justify-content: center; }
.ui-dpk__weekday { height: 26px; overflow: hidden; font-size: 11px; font-weight: 500; line-height: 26px; text-align: center; white-space: nowrap; color: var(--ui-dpk-subtle); }
.ui-dpk__weekday abbr { text-decoration: none; cursor: default; }
.ui-dpk__weeks { animation: ui-dpk-slide 300ms var(--ui-dpk-ease) both; }
.ui-dpk__weeks[data-dir="-1"] { animation-name: ui-dpk-slide-back; }
.ui-dpk__cell { display: grid; height: var(--cell); }
.ui-dpk__day {
  position: relative;
  margin: 2px;
  border-radius: 9px;
  font-size: 12.5px;
  line-height: 20px;
  font-variant-numeric: tabular-nums;
  color: var(--ui-dpk-ink);
  transition: background-color 200ms ease, color 200ms ease, transform 160ms var(--ui-dpk-ease);
}
.ui-dpk__day:hover:not([aria-disabled]):not([data-chosen]) { background: var(--ui-dpk-hover); }
.ui-dpk__day:active:not([aria-disabled]) { transform: scale(0.94); }
/* Days of the months around: quieter, still a press away */
.ui-dpk__day[data-outside] { color: var(--ui-dpk-subtle); }
.ui-dpk__day[aria-disabled] { color: var(--ui-dpk-faint); cursor: default; }
/* The days touch each other: their ring sits inside */
.ui-dpk .ui-dpk__day:focus-visible { outline-offset: -2px; }
/* Today: a small dot under the number */
.ui-dpk__day[aria-current="date"] { font-weight: 600; }
.ui-dpk__day[aria-current="date"]::after { content: ""; position: absolute; left: 50%; bottom: 4px; width: 3px; height: 3px; margin-left: -1.5px; border-radius: 50%; background: currentColor; opacity: 0.55; }
/* The chosen day: a blue chip that pops in */
.ui-dpk__day[data-chosen] { background: var(--ui-dpk-accent); color: var(--ui-dpk-on-accent); font-weight: 600; animation: ui-dpk-pick 380ms var(--ui-dpk-spring); }
.ui-dpk__day[data-chosen][aria-current="date"]::after { opacity: 0.85; }

.ui-dpk__message { margin: 0; padding: 0 2px; font-size: 12.5px; line-height: 17px; color: var(--ui-dpk-subtle); overflow-wrap: anywhere; animation: ui-dpk-message 260ms var(--ui-dpk-ease); }
.ui-dpk[data-invalid] .ui-dpk__message { color: var(--ui-dpk-danger); }

@keyframes ui-dpk-open { from { opacity: 0; transform: translateY(-4px) scale(0.98); } }
@keyframes ui-dpk-open-up { from { opacity: 0; transform: translateY(4px) scale(0.98); } }
@keyframes ui-dpk-slide { from { opacity: 0; transform: translateX(14px); } }
@keyframes ui-dpk-slide-back { from { opacity: 0; transform: translateX(-14px); } }
@keyframes ui-dpk-fade { from { opacity: 0; } }
@keyframes ui-dpk-value { from { opacity: 0; transform: translateY(4px); filter: blur(2px); } }
@keyframes ui-dpk-pick { 0% { transform: scale(0.82); } 60% { transform: scale(1.06); } 100% { transform: scale(1); } }
@keyframes ui-dpk-message { from { opacity: 0; transform: translateY(-3px); filter: blur(2px); } }

@media (prefers-reduced-motion: reduce) {
  .ui-dpk *, .ui-dpk *::before, .ui-dpk *::after { animation-duration: 1ms !important; transition-duration: 1ms !important; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-dpk {
  --ui-dpk-title: var(--aui-ink, #ededed);
  --ui-dpk-strong: var(--aui-ink, #ededed);
  --ui-dpk-ink: var(--aui-ink, #ededed);
  --ui-dpk-subtle: var(--aui-muted, #8b8b92);
  --ui-dpk-faint: var(--aui-placeholder, #4a4a50);
  --ui-dpk-icon: var(--aui-muted, #8b8b92);
  --ui-dpk-surface: var(--aui-surface, #19191b);
  --ui-dpk-card: var(--aui-overlay, var(--aui-surface, #19191b));
  --ui-dpk-line: var(--aui-border, #2a2a2e);
  --ui-dpk-edge: var(--aui-border-strong, #3a3a40);
  --ui-dpk-edge-open: var(--aui-border-strong, #4e4e55);
  --ui-dpk-hover: var(--aui-subtle, #232326);
  --ui-dpk-readonly: #151517;
  --ui-dpk-accent: var(--aui-blue, #4fb0fe);
  --ui-dpk-on-accent: #0d0d10;
  --ui-dpk-shadow-pop: var(--aui-shadow-popover, 0 0 0 1px rgba(255, 255, 255, 0.06), 0 18px 40px -12px rgba(0, 0, 0, 0.6));
  --ui-dpk-danger: var(--aui-danger, #ff8a7a);
  --ui-dpk-danger-edge: color-mix(in srgb, var(--aui-red, #ff6b5f) 45%, transparent);
  --ui-dpk-danger-wash: color-mix(in srgb, var(--aui-red, #ff6b5f) 6%, transparent);
  --ui-dpk-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  color-scheme: dark;
}
`;Z("j",Object.freeze(Object.defineProperty({__proto__:null,DatePicker:ar},Symbol.toStringTag,{value:"Module"})));function dr({decisions:e,onDecide:i,className:c}){const[l,a]=d.useState(()=>Object.fromEntries(e.map(o=>[o.id,{open:!o.collapsed}]))),g=(o,x)=>a(v=>({...v,[o]:{...v[o],...x}})),f=e.filter(o=>!l[o.id]?.answered).length,p=new Intl.NumberFormat("en").format(f),h=(o,x)=>{g(o.id,{answered:x==="primary"?o.primary:o.secondary}),i?.(o,x),window.setTimeout(()=>{a(v=>{const n={...v,[o.id]:{...v[o.id],gone:!0}},_=e.find(b=>b.id!==o.id&&!n[b.id]?.open&&!n[b.id]?.answered);return _&&(n[_.id]={...n[_.id],open:!0}),n})},1100)};return t.jsxs(t.Fragment,{children:[t.jsx("style",{href:"ui-decision-inbox-clean",precedence:"default",children:ur}),t.jsxs("section",{className:["ui-dic",c].filter(Boolean).join(" "),"data-clear":f===0||void 0,children:[t.jsx("header",{className:"ui-dic__head","aria-live":"polite",children:f>0?t.jsxs(t.Fragment,{children:[t.jsx(lr,{}),t.jsxs("span",{children:[p," ",f===1?"needs":"need"," your input"]})]}):t.jsxs(t.Fragment,{children:[t.jsx(ei,{}),t.jsx("span",{children:"All caught up"})]})}),t.jsxs("div",{className:"ui-dic__card",children:[e.map(o=>{const x=l[o.id]??{open:!0};return t.jsx("div",{className:"ui-dic__row","data-gone":x.gone||void 0,inert:x.gone,children:t.jsx("div",{className:"ui-dic__row-inner",children:t.jsxs("div",{className:"ui-dic__item","data-open":x.open||void 0,"data-answered":x.answered?!0:void 0,children:[x.open?t.jsx("p",{className:"ui-dic__title",dir:"auto",children:o.title}):t.jsx("button",{type:"button",className:"ui-dic__title ui-dic__title--folded",dir:"auto",title:o.title,onClick:()=>g(o.id,{open:!0}),children:o.title}),t.jsx("div",{className:"ui-dic__body","data-open":x.open||void 0,children:t.jsxs("div",{className:"ui-dic__body-inner",children:[o.detail&&t.jsx("p",{className:"ui-dic__detail",dir:"auto",children:o.detail}),t.jsx("div",{className:"ui-dic__actions",children:x.answered?t.jsxs("span",{className:"ui-dic__done",role:"status",children:[t.jsx(ei,{}),t.jsx("span",{dir:"auto",children:x.answered})]}):t.jsxs(t.Fragment,{children:[t.jsx("button",{type:"button",className:"ui-dic__btn ui-dic__btn--primary",dir:"auto",onClick:()=>h(o,"primary"),children:o.primary}),t.jsx("button",{type:"button",className:"ui-dic__btn",dir:"auto",onClick:()=>h(o,"secondary"),children:o.secondary})]})})]})})]})})},o.id)}),t.jsx("p",{className:"ui-dic__empty",children:"Nothing waiting on you – new decisions show up here."})]})]})]})}const lr=()=>t.jsxs("svg",{className:"ui-dic__glyph",viewBox:"0 0 16 16",width:"16",height:"16","aria-hidden":"true",children:[t.jsx("path",{d:"M6.7 2.3a1.5 1.5 0 0 1 2.6 0l5.4 9.4A1.5 1.5 0 0 1 13.4 14H2.6a1.5 1.5 0 0 1-1.3-2.3Z",fill:"currentColor"}),t.jsx("path",{className:"ui-dic__cut",d:"M8 5.8v3.2",strokeWidth:"1.4",strokeLinecap:"round",fill:"none"}),t.jsx("circle",{className:"ui-dic__cut-dot",cx:"8",cy:"11.3",r:"0.8"})]}),ei=()=>t.jsxs("svg",{className:"ui-dic__glyph",viewBox:"0 0 16 16",width:"16",height:"16","aria-hidden":"true",children:[t.jsx("circle",{cx:"8",cy:"8",r:"6.5",fill:"currentColor"}),t.jsx("path",{className:"ui-dic__cut",d:"m5.3 8.2 1.8 1.8 3.6-3.8",fill:"none",strokeWidth:"1.4",strokeLinecap:"round",strokeLinejoin:"round"})]}),ur=`
/* Colors and motion as variables – override them on .ui-dic */
.ui-dic {
  --ui-dic-card: var(--aui-surface, #ffffff);
  --ui-dic-strong: var(--aui-ink, #000000);
  --ui-dic-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-dic-text: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-dic-muted: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-dic-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.27));
  --ui-dic-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-dic-wash: var(--aui-subtle, rgba(0, 0, 0, 0.03));
  --ui-dic-alert: var(--aui-amber, #e8b000);
  --ui-dic-ok: var(--aui-success, #1e8a4f);
  --ui-dic-ok-bg: color-mix(in srgb, var(--aui-green, #5fc88a) 8%, transparent);
  --ui-dic-solid: var(--aui-primary, rgba(0, 0, 0, 0.88));
  --ui-dic-solid-hover: rgba(0, 0, 0, 0.8);
  --ui-dic-on-solid: var(--aui-on-primary, #fcfcfc);
  /* Strokes are shadows: a 0.5px hairline plus a soft lift */
  --ui-dic-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-dic-shadow-hover: 0 0 0 0.5px rgba(0, 0, 0, 0.1), 0 1px 1px -1px rgba(0, 0, 0, 0.12), 0 1px 3px 0 rgba(0, 0, 0, 0.07);
  --ui-dic-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-dic-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  box-sizing: border-box;
  container-type: inline-size;
  width: 100%;
  max-width: 440px;
  overflow: hidden;
  /* One white card – the edge is a shadow, not a border */
  border-radius: var(--aui-radius-lg, 10px);
  background: var(--ui-dic-card);
  box-shadow: var(--aui-shadow-card, var(--ui-dic-shadow));
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  font-weight: 400;
  line-height: 20px;
  color: var(--ui-dic-ink);
  text-align: left;
  -webkit-font-smoothing: antialiased;
}
.ui-dic *, .ui-dic *::before, .ui-dic *::after { box-sizing: border-box; }
:where(.ui-dic) button { margin: 0; padding: 0; border: 0; background: none; font: inherit; color: inherit; cursor: pointer; -webkit-tap-highlight-color: transparent; }
:where(.ui-dic) svg { display: block; flex: none; }
.ui-dic button:focus-visible { outline: 2px solid var(--ui-dic-focus); outline-offset: 2px; }

.ui-dic__glyph { width: 16px; height: 16px; }
.ui-dic__cut { stroke: var(--ui-dic-card); }
.ui-dic__cut-dot { fill: var(--ui-dic-card); }

/* The heading row at the top of the card: an amber mark while something waits, a green one when all is done */
.ui-dic__head {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 44px;
  padding: 0 16px;
  border-bottom: 0.5px solid var(--ui-dic-line);
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  color: var(--ui-dic-ink);
}
.ui-dic__head .ui-dic__glyph { color: var(--ui-dic-alert); animation: ui-dic-pop 360ms var(--ui-dic-ease) both; }
.ui-dic[data-clear] .ui-dic__head .ui-dic__glyph { color: var(--ui-dic-ok); }
.ui-dic__head span { animation: ui-dic-in 320ms var(--ui-dic-ease) both; }

/* Rows fold away with a height transition once answered */
.ui-dic__row {
  display: grid;
  grid-template-rows: 1fr;
  transition: grid-template-rows 460ms var(--ui-dic-ease), opacity 300ms ease;
}
.ui-dic__row[data-gone] { grid-template-rows: 0fr; opacity: 0; }
.ui-dic__row-inner { min-height: 0; overflow: hidden; }
.ui-dic__row + .ui-dic__row .ui-dic__item { border-top: 0.5px solid var(--ui-dic-line); }
.ui-dic__row[data-gone] + .ui-dic__row .ui-dic__item { border-top-color: transparent; }

.ui-dic__item { padding: 14px 16px 16px; }
.ui-dic__item:not([data-open]) { padding: 0; }
.ui-dic__title {
  display: block;
  width: 100%;
  margin: 0;
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  text-align: start;
  color: var(--ui-dic-strong);
  overflow-wrap: anywhere;
}
/* A folded decision: one muted line that opens on click */
:where(.ui-dic) .ui-dic__title--folded {
  /* Still one line however long the title – it opens in full on click */
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  padding: 14px 16px;
  font-weight: 400;
  color: var(--ui-dic-muted);
  transition: color 140ms ease, background-color 140ms ease;
}
.ui-dic__title--folded:hover { background: var(--ui-dic-wash); color: var(--ui-dic-ink); }
.ui-dic button.ui-dic__title--folded:focus-visible { outline-offset: -2px; }

.ui-dic__body {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 420ms var(--ui-dic-ease);
}
.ui-dic__body[data-open] { grid-template-rows: 1fr; }
/* Room around the buttons so the clipping for the fold never cuts their focus ring and shadow */
.ui-dic__body-inner {
  min-height: 0;
  overflow: hidden;
  margin: 0 -4px -4px;
  padding: 0 4px 4px;
}
.ui-dic__detail {
  margin: 2px 0 0;
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-dic-text);
  white-space: pre-line;
  overflow-wrap: anywhere;
}
.ui-dic__actions {
  display: flex;
  align-items: center;
  /* Long or translated answers go on a second line instead of out of the card */
  flex-wrap: wrap;
  gap: 8px;
  min-height: 28px;
  margin-top: 12px;
}

/* Secondary: white with the card's hairline shadow */
.ui-dic__btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  max-width: 100%;
  min-height: 28px;
  padding: 4px 10px;
  border-radius: calc(var(--aui-radius, 7px) - 1px);
  text-align: center;
  overflow-wrap: anywhere;
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  transition: background-color 140ms ease, box-shadow 140ms ease, transform 160ms var(--ui-dic-ease);
}
:where(.ui-dic) .ui-dic__btn { background: var(--ui-dic-card); box-shadow: var(--ui-dic-shadow); color: var(--ui-dic-strong); }
.ui-dic__btn:hover { box-shadow: var(--ui-dic-shadow-hover); }
.ui-dic__btn:active { transform: scale(0.97); }
/* Primary: a dark chip */
:where(.ui-dic) .ui-dic__btn--primary { background: var(--ui-dic-solid); box-shadow: none; color: var(--ui-dic-on-solid); }
.ui-dic__btn--primary:hover { background: var(--ui-dic-solid-hover); box-shadow: none; }

/* The answer: a minimal green fill in the place of the buttons */
.ui-dic__done {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  max-width: 100%;
  min-height: 28px;
  padding: 4px 10px 4px 8px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  background: var(--ui-dic-ok-bg);
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  color: var(--ui-dic-ok);
  overflow-wrap: anywhere;
  animation: ui-dic-in 360ms var(--ui-dic-ease);
}
.ui-dic__done > span { min-width: 0; }

.ui-dic__empty {
  display: none;
  margin: 0;
  padding: 14px 16px;
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-dic-muted);
}
.ui-dic[data-clear] .ui-dic__empty { display: block; animation: ui-dic-in 420ms var(--ui-dic-ease) 300ms both; }

@keyframes ui-dic-in {
  from { opacity: 0; transform: translateY(3px); }
}
@keyframes ui-dic-pop {
  from { opacity: 0; transform: scale(0.6); }
}

/* Narrow cards (phones) */
@container (max-width: 340px) {
  .ui-dic__head { padding: 0 14px; }
  .ui-dic__item { padding: 12px 14px 14px; }
  :where(.ui-dic) .ui-dic__title--folded { padding: 14px 14px; }
  .ui-dic__empty { padding: 14px; }
}
/* Touch screens: bigger tap targets */
@media (pointer: coarse) {
  .ui-dic__btn, .ui-dic__done { min-height: 36px; padding: 8px 14px; }
  .ui-dic__done { padding: 8px 14px 8px 12px; }
  .ui-dic__actions { min-height: 36px; }
  :where(.ui-dic) .ui-dic__title--folded { padding-top: 14px; padding-bottom: 14px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-dic__row, .ui-dic__body { transition: none; }
  .ui-dic__done, .ui-dic__empty, .ui-dic__head .ui-dic__glyph, .ui-dic__head span { animation: none !important; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-dic {
  --ui-dic-card: var(--aui-surface, #1c1c1e);
  --ui-dic-strong: var(--aui-ink, #ffffff);
  --ui-dic-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-dic-text: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-dic-muted: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-dic-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.3));
  --ui-dic-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-dic-wash: var(--aui-subtle, rgba(255, 255, 255, 0.04));
  --ui-dic-alert: var(--aui-amber, #e6c24d);
  --ui-dic-ok: var(--aui-green, #5fc88a);
  --ui-dic-ok-bg: color-mix(in srgb, var(--aui-green, #7dcf9f) 14%, transparent);
  /* The primary inverts: a light chip with dark text */
  --ui-dic-solid: var(--aui-primary, rgba(255, 255, 255, 0.9));
  --ui-dic-solid-hover: rgba(255, 255, 255, 0.82);
  --ui-dic-on-solid: var(--aui-on-primary, #161618);
  --ui-dic-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-dic-shadow-hover: 0 0 0 0.5px rgba(255, 255, 255, 0.16), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-dic-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;Z("k",Object.freeze(Object.defineProperty({__proto__:null,DecisionInbox:dr},Symbol.toStringTag,{value:"Module"})));function pr({decisions:e,onDecide:i,className:c}){const[l,a]=d.useState(()=>Object.fromEntries(e.map(o=>[o.id,{open:!o.collapsed}]))),g=(o,x)=>a(v=>({...v,[o]:{...v[o],...x}})),f=e.filter(o=>!l[o.id]?.answered).length,p=new Intl.NumberFormat("en").format(f),h=(o,x)=>{g(o.id,{answered:x==="primary"?o.primary:o.secondary}),i?.(o,x),window.setTimeout(()=>{a(v=>{const n={...v,[o.id]:{...v[o.id],gone:!0}},_=e.find(b=>b.id!==o.id&&!n[b.id]?.open&&!n[b.id]?.answered);return _&&(n[_.id]={...n[_.id],open:!0}),n})},1100)};return t.jsxs(t.Fragment,{children:[t.jsx("style",{href:"ui-decision-inbox",precedence:"default",children:fr}),t.jsxs("section",{className:["ui-di",c].filter(Boolean).join(" "),"data-clear":f===0||void 0,children:[t.jsx("header",{className:"ui-di__head","aria-live":"polite",children:f>0?t.jsxs(t.Fragment,{children:[t.jsx(hr,{}),t.jsxs("span",{children:[p," ",f===1?"needs":"need"," your input"]})]}):t.jsxs(t.Fragment,{children:[t.jsx(ti,{}),t.jsx("span",{children:"All caught up"})]})}),t.jsxs("div",{className:"ui-di__card",children:[e.map(o=>{const x=l[o.id]??{open:!0};return t.jsx("div",{className:"ui-di__row","data-gone":x.gone||void 0,inert:x.gone,children:t.jsx("div",{className:"ui-di__row-inner",children:t.jsxs("div",{className:"ui-di__item","data-open":x.open||void 0,"data-answered":x.answered?!0:void 0,children:[x.open?t.jsx("p",{className:"ui-di__title",dir:"auto",children:o.title}):t.jsx("button",{type:"button",className:"ui-di__title ui-di__title--folded",dir:"auto",title:o.title,onClick:()=>g(o.id,{open:!0}),children:o.title}),t.jsx("div",{className:"ui-di__body","data-open":x.open||void 0,children:t.jsxs("div",{className:"ui-di__body-inner",children:[o.detail&&t.jsx("p",{className:"ui-di__detail",dir:"auto",children:o.detail}),t.jsx("div",{className:"ui-di__actions",children:x.answered?t.jsxs("span",{className:"ui-di__done",role:"status",children:[t.jsx(ti,{}),t.jsx("span",{dir:"auto",children:x.answered})]}):t.jsxs(t.Fragment,{children:[t.jsx("button",{type:"button",className:"ui-di__btn ui-di__btn--primary",dir:"auto",onClick:()=>h(o,"primary"),children:o.primary}),t.jsx("button",{type:"button",className:"ui-di__btn",dir:"auto",onClick:()=>h(o,"secondary"),children:o.secondary})]})})]})})]})})},o.id)}),t.jsx("p",{className:"ui-di__empty",children:"Nothing waiting on you – new decisions show up here."})]})]})]})}const hr=()=>t.jsxs("svg",{viewBox:"0 0 16 16",width:"16",height:"16","aria-hidden":"true",children:[t.jsx("path",{d:"M6.7 2.3a1.5 1.5 0 0 1 2.6 0l5.4 9.4A1.5 1.5 0 0 1 13.4 14H2.6a1.5 1.5 0 0 1-1.3-2.3Z",fill:"currentColor"}),t.jsx("path",{d:"M8 5.6v3.6",stroke:"#fff",strokeWidth:"1.5",strokeLinecap:"round"}),t.jsx("circle",{cx:"8",cy:"11.4",r:"0.85",fill:"#fff"})]}),ti=()=>t.jsxs("svg",{viewBox:"0 0 16 16",width:"16",height:"16","aria-hidden":"true",children:[t.jsx("circle",{cx:"8",cy:"8",r:"7",fill:"currentColor"}),t.jsx("path",{d:"m5 8.2 2 2 4-4.2",fill:"none",stroke:"#fff",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round"})]}),fr=`
.ui-di {
  --ui-di-tray: var(--aui-subtle, #f0f0f0);
  --ui-di-card: var(--aui-surface, #ffffff);
  --ui-di-line: var(--aui-border, #f0f0f0);
  --ui-di-ink: var(--aui-ink, #171717);
  --ui-di-text: var(--aui-ink, #404040);
  --ui-di-muted: var(--aui-muted, #8f8f8f);
  --ui-di-faint: var(--aui-placeholder, #b5b5b5);
  --ui-di-alert: #e6730e;
  --ui-di-ok: var(--aui-success, #1e8a4f);
  --ui-di-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-di-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  box-sizing: border-box;
  width: 100%;
  max-width: 440px;
  /* Like the Chat Composer: a gray tray with the heading, the white card sits on top of it */
  background: var(--ui-di-tray);
  /* The gray tray frames the white card on every side */
  padding: 6px;
  border-radius: calc(var(--aui-radius-lg, 16px) + 6px);
  font-family: var(--aui-font, "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  color: var(--ui-di-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-di *, .ui-di *::before, .ui-di *::after { box-sizing: border-box; }
.ui-di button { margin: 0; font: inherit; cursor: pointer; }
.ui-di button:focus-visible { outline: 2px solid var(--ui-di-focus); outline-offset: 2px; }

.ui-di__head {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 11px 18px 10px;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  color: var(--ui-di-alert);
  transition: color 300ms ease;
}
.ui-di[data-clear] .ui-di__head { color: var(--ui-di-ok); }

.ui-di__card {
  overflow: hidden;
  background: var(--ui-di-card);
  border: 1px solid var(--aui-border, #e5e5e5);
  border-radius: var(--aui-radius-lg, 16px);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);
}

/* Rows fold away with a height transition once answered */
.ui-di__row {
  display: grid;
  grid-template-rows: 1fr;
  transition: grid-template-rows 460ms var(--ui-di-ease), opacity 300ms ease;
}
.ui-di__row[data-gone] { grid-template-rows: 0fr; opacity: 0; }
.ui-di__row-inner { min-height: 0; overflow: hidden; }
.ui-di__row + .ui-di__row .ui-di__item { border-top: 1px solid var(--ui-di-line); }
.ui-di__row[data-gone] + .ui-di__row .ui-di__item { border-top-color: transparent; }

.ui-di__item { padding: 16px 20px 14px; }
.ui-di__item:not([data-open]) { padding-bottom: 16px; }
.ui-di__title {
  display: block;
  width: 100%;
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  text-align: start;
  color: var(--ui-di-ink);
  overflow-wrap: anywhere;
}
.ui-di__title--folded {
  /* Still one line however long the title – it opens in full on click */
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  color: var(--ui-di-faint);
  transition: color 160ms ease;
}
.ui-di__title--folded:hover { color: var(--ui-di-muted); }

.ui-di__body {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 420ms var(--ui-di-ease);
}
.ui-di__body[data-open] { grid-template-rows: 1fr; }
/* Room around the buttons so the clipping for the fold never cuts their ring and shadow */
.ui-di__body-inner {
  min-height: 0;
  overflow: hidden;
  margin: 0 -4px -4px;
  padding: 0 4px 4px;
}
.ui-di__detail {
  margin: 4px 0 0;
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-di-muted);
  white-space: pre-line;
  overflow-wrap: anywhere;
}
.ui-di__actions {
  display: flex;
  align-items: center;
  /* Long or translated answers go on a second line instead of out of the card */
  flex-wrap: wrap;
  gap: 8px;
  min-height: 30px;
  margin-top: 12px;
}

.ui-di__btn {
  max-width: 100%;
  min-height: 30px;
  padding: 5px 12px;
  border: 0;
  border-radius: calc(var(--aui-radius, 10px) - 1px);
  background: var(--aui-surface, #fff);
  box-shadow: 0 0 0 1px var(--aui-border, #e5e5e5), 0 1px 2px rgba(0, 0, 0, 0.04);
  font-size: 13px !important;
  font-weight: 500;
  line-height: 20px;
  color: var(--ui-di-ink);
  overflow-wrap: anywhere;
  transition: background-color 160ms ease, transform 160ms ease;
}
.ui-di__btn:hover { background: #f7f7f7; }
.ui-di__btn:active { transform: scale(0.98); }
.ui-di__btn--primary {
  background: linear-gradient(#323137, #201e25);
  box-shadow: 0 0 0 1px #0d0d0d, 0 2px 4px rgba(0, 0, 0, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.12);
  color: #fff;
}
.ui-di__btn--primary:hover { background: linear-gradient(#3b3a41, #26242b); }

.ui-di__done {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  max-width: 100%;
  color: var(--ui-di-ok);
  overflow-wrap: anywhere;
  animation: ui-di-in 360ms var(--ui-di-ease);
}
.ui-di__done > span { min-width: 0; }

.ui-di__empty {
  display: none;
  margin: 0;
  padding: 18px 20px;
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-di-muted);
}
.ui-di[data-clear] .ui-di__empty { display: block; animation: ui-di-in 420ms var(--ui-di-ease) 300ms both; }

@keyframes ui-di-in {
  from { opacity: 0; transform: translateY(3px); }
}

@media (prefers-reduced-motion: reduce) {
  .ui-di__row, .ui-di__body { transition: none; }
  .ui-di__done, .ui-di__empty { animation: none !important; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-di {
  --ui-di-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  --ui-di-tray: var(--aui-subtle, #161618);
  --ui-di-card: var(--aui-surface, #232326);
  --ui-di-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-di-ink: var(--aui-ink, #ededed);
  --ui-di-text: var(--aui-ink, #c4c4c4);
  --ui-di-muted: var(--aui-muted, #8f8f8f);
  --ui-di-faint: var(--aui-placeholder, #6b6b70);
  --ui-di-alert: var(--aui-orange, #f28a2e);
  --ui-di-ok: #41bd74;
}
:where(.dark, [data-theme="dark"]) .ui-di__card {
  border-color: var(--aui-border, rgba(255, 255, 255, 0.08));
  box-shadow: var(--aui-shadow-card, 0 1px 2px rgba(0, 0, 0, 0.4));
}
:where(.dark, [data-theme="dark"]) .ui-di__btn {
  background: var(--aui-surface, #2a2a2d);
  box-shadow: 0 0 0 1px var(--aui-border, rgba(255, 255, 255, 0.1)), 0 1px 2px rgba(0, 0, 0, 0.4);
}
:where(.dark, [data-theme="dark"]) .ui-di__btn:hover { background: #313135; }
/* The dark primary button inverts, like on the site */
:where(.dark, [data-theme="dark"]) .ui-di__btn--primary {
  background: linear-gradient(#f4f4f5, #e4e4e7);
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.6), 0 2px 4px rgba(0, 0, 0, 0.3), inset 0 1px 0 #ffffff;
  color: #121213;
}
:where(.dark, [data-theme="dark"]) .ui-di__btn--primary:hover { background: linear-gradient(#ffffff, #ececef); }
`;Z("l",Object.freeze(Object.defineProperty({__proto__:null,DecisionInbox:pr},Symbol.toStringTag,{value:"Module"})));function mr({open:e,defaultOpen:i,onOpenChange:c,trigger:l,title:a,description:g,size:f="md",width:p,initialFocus:h,contained:o,children:x,footer:v,closeOnBackdrop:n=!0,closeButton:_=!0,closeLabel:b="Close",...k}){const[M,T,D]=ai(e,i,c);return t.jsxs(t.Fragment,{children:[ri(l,M,T,D),t.jsx(ii,{...k,open:M,onDismiss:()=>T(!1),title:a,description:g,size:f,width:p,initialFocus:h,contained:o,closeOnBackdrop:n,opener:D,close:_?{label:b,onClick:()=>T(!1)}:void 0,footer:v,children:x})]})}function gr({open:e,defaultOpen:i,onOpenChange:c,trigger:l,title:a,description:g,size:f="sm",width:p,initialFocus:h,contained:o,children:x,confirmLabel:v="Confirm",cancelLabel:n="Cancel",onConfirm:_,onCancel:b,danger:k,...M}){const[T,D,P]=ai(e,i,c),[C,z]=d.useState(!1),L=d.useRef(null),j=()=>{C||(b?.(),D(!1))},R=async()=>{if(C)return;const s=_?.();if(!s||typeof s.then!="function")return D(!1);z(!0);try{await s,D(!1)}catch{}finally{z(!1)}};return t.jsxs(t.Fragment,{children:[ri(l,T,D,P),t.jsx(ii,{...M,alert:!0,open:T,onDismiss:j,title:a,description:g,size:f,width:p,initialFocus:h??L,contained:o,closeOnBackdrop:!1,busy:C,opener:P,footer:t.jsxs(t.Fragment,{children:[t.jsx("button",{ref:L,type:"button",className:"ui-dlgc__btn",disabled:C,onClick:j,children:n}),t.jsxs("button",{type:"button",className:"ui-dlgc__btn","data-tone":k?"danger":"primary","data-busy":C||void 0,"aria-disabled":C||void 0,onClick:R,children:[t.jsx("span",{className:"ui-dlgc__btn-label",children:v}),C&&t.jsx("span",{className:"ui-dlgc__spin","aria-hidden":"true"})]})]}),children:x})]})}const mt=200;function ii({open:e,onDismiss:i,title:c,description:l,size:a="md",width:g,initialFocus:f,contained:p,closeOnBackdrop:h,opener:o,alert:x,busy:v,close:n,footer:_,children:b,className:k,style:M,...T}){const D=d.useId(),P=`${D}-title`,C=`${D}-desc`,z=d.useRef(null),L=d.useRef(null),j=d.useRef(i);j.current=i;const R=d.useRef(v);R.current=v;const s=d.useRef(e),[m,$]=d.useState(e),[r,u]=d.useState(!1),[E,I]=d.useState(e);e!==E&&(I(e),e?($(!0),u(!1)):m&&u(!0)),d.useEffect(()=>{if(!r)return;const S=window.setTimeout(()=>{$(!1),u(!1)},ni()?0:mt);return()=>window.clearTimeout(S)},[r]),d.useLayoutEffect(()=>{const S=z.current;if(!m||!S)return;const H=o.current??document.activeElement;o.current=null;const Y=!p;S.open||(Y?S.showModal():S.show()),Y&&br(),(Y||!s.current)&&(f?.current??S.querySelector("[data-autofocus]")??gt(S.querySelector(".ui-dlgc__body"))??gt(S.querySelector(".ui-dlgc__foot"))??gt(S)??L.current)?.focus({preventScroll:!0}),s.current=!1;const X=A=>{A.preventDefault(),R.current||j.current()},W=()=>{if(!S.open){if(!R.current)return j.current();Y?S.showModal():S.show()}},G=A=>{A.key==="Escape"&&(A.stopPropagation(),!Y&&!A.defaultPrevented&&X(A)),A.key==="Tab"&&!Y&&vr(A,S)};return S.addEventListener("cancel",X),S.addEventListener("close",W),S.addEventListener("keydown",G),()=>{S.removeEventListener("cancel",X),S.removeEventListener("close",W),S.removeEventListener("keydown",G);const A=S.contains(document.activeElement);S.open&&S.close(),Y&&_r();const V=document.activeElement;H?.isConnected&&(A||!V||V===document.body)&&H.focus({preventScroll:!0})}},[m]);const O=d.useRef(!1),N=S=>{const H=O.current&&S.target===S.currentTarget;if(O.current=!1,!(!H||r)){if(h&&!v)return j.current();ni()||L.current?.animate([{transform:"scale(1)"},{transform:"scale(1.012)"},{transform:"scale(1)"}],{duration:240,easing:"ease-out"})}};if(!m)return null;const w=g!=null?{"--ui-dlgc-w":typeof g=="number"?`${g}px`:g}:void 0;return t.jsxs("dialog",{...T,ref:z,className:["ui-dlgc",k].filter(Boolean).join(" "),style:M,role:x?"alertdialog":T.role,"aria-modal":p?!0:void 0,"aria-labelledby":P,"aria-describedby":qe(l)?C:T["aria-describedby"],"aria-busy":v||void 0,"data-contained":p||void 0,"data-leaving":r||void 0,onPointerDown:S=>O.current=S.target===S.currentTarget,onClick:N,children:[t.jsx("style",{href:"ui-dialog-clean",precedence:"default",children:wr}),t.jsxs("div",{ref:L,className:"ui-dlgc__panel","data-size":a,"data-alert":x||void 0,tabIndex:-1,style:w,children:[t.jsxs("div",{className:"ui-dlgc__head",children:[t.jsxs("div",{className:"ui-dlgc__heading",children:[t.jsx("h2",{className:"ui-dlgc__title",id:P,children:c}),qe(l)&&t.jsx("p",{className:"ui-dlgc__desc",id:C,children:l})]}),n&&t.jsx("button",{type:"button",className:"ui-dlgc__close","aria-label":n.label,title:n.label,onClick:n.onClick,children:t.jsx("svg",{viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",focusable:"false",children:t.jsx("path",{d:"M18 6L6.00081 17.9992M17.9992 18L6 6.00085",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round"})})})]}),qe(b)&&t.jsx("div",{className:"ui-dlgc__body",children:b}),qe(_)&&t.jsx("div",{className:"ui-dlgc__foot",children:_})]})]})}function ai(e,i,c){const[l,a]=d.useState(i??!1),g=d.useRef(null),f=e!==void 0,p=f?e:l;return[p,o=>{o!==p&&(f||a(o),c?.(o))},g]}function ri(e,i,c,l){return d.isValidElement(e)?d.cloneElement(e,{"aria-haspopup":"dialog","aria-expanded":i,onClick:a=>{e.props.onClick?.(a),!a.defaultPrevented&&(l.current=a.currentTarget,c(!0))}}):null}const qe=e=>e!=null&&typeof e!="boolean"&&e!=="",ni=()=>typeof window<"u"&&window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,xr="input, textarea, select, button, [href], [tabindex], [contenteditable='true']",oi=e=>e?[...e.querySelectorAll(xr)].filter(i=>i.tabIndex>=0&&!i.disabled&&i.getClientRects().length>0):[],gt=e=>oi(e)[0]??null;function vr(e,i){const c=oi(i);if(!c.length)return e.preventDefault();const l=c[0],a=c[c.length-1],g=document.activeElement,f=!g||!c.includes(g);e.shiftKey&&(g===l||f)?(e.preventDefault(),a.focus()):!e.shiftKey&&(g===a||f)&&(e.preventDefault(),l.focus())}let xt=0,Ce=null;function br(){if(xt++>0)return;const e=document.documentElement,i=window.innerWidth-e.clientWidth;Ce={overflow:e.style.overflow,gutter:e.style.scrollbarGutter},e.style.overflow="hidden",i>0&&(e.style.scrollbarGutter="stable")}function _r(){if(--xt>0||!Ce)return;xt=0;const e=document.documentElement;e.style.overflow=Ce.overflow,e.style.scrollbarGutter=Ce.gutter,Ce=null}const wr=`
/* Colors and motion as variables – override them on .ui-dlgc (see Theming in the docs) */
.ui-dlgc {
  --ui-dlgc-scrim: rgba(0, 0, 0, 0.16);
  --ui-dlgc-surface: var(--aui-overlay, var(--aui-surface, #ffffff));
  --ui-dlgc-strong: var(--aui-ink, #000000);
  --ui-dlgc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-dlgc-text: rgba(0, 0, 0, 0.61);
  --ui-dlgc-icon: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-dlgc-line: var(--aui-border, rgba(0, 0, 0, 0.07));
  --ui-dlgc-wash: rgba(0, 0, 0, 0.04);
  --ui-dlgc-shadow: var(--aui-shadow-popover, 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.1)), 0 24px 48px -12px rgba(0, 0, 0, 0.22), 0 4px 12px -4px rgba(0, 0, 0, 0.06));
  --ui-dlgc-btn: var(--aui-surface, #ffffff);
  --ui-dlgc-btn-shadow: 0 0 0 0.5px var(--aui-border, rgba(0, 0, 0, 0.06)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-dlgc-btn-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.1)), 0 1px 1px -1px rgba(0, 0, 0, 0.12), 0 1px 3px 0 rgba(0, 0, 0, 0.07);
  --ui-dlgc-solid: var(--aui-primary, rgba(0, 0, 0, 0.88));
  --ui-dlgc-solid-hover: rgba(0, 0, 0, 0.8);
  --ui-dlgc-on-solid: var(--aui-on-primary, #fcfcfc);
  --ui-dlgc-danger: var(--aui-danger, #c4320a);
  --ui-dlgc-danger-bg: rgba(240, 68, 56, 0.08);
  --ui-dlgc-danger-bg-hover: rgba(240, 68, 56, 0.13);
  --ui-dlgc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-dlgc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

  /* The layer: the whole window (or its frame when contained), dimmed, the card in the middle */
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  max-width: none;
  max-height: none;
  margin: 0;
  padding: 24px 16px;
  border: 0;
  background: var(--ui-dlgc-scrim);
  color: var(--ui-dlgc-ink);
  overflow: hidden;
  overscroll-behavior: contain;
  container: ui-dlgc / size;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  text-align: start;
  -webkit-font-smoothing: antialiased;
  animation: ui-dlgc-scrim 180ms ease both;
}
.ui-dlgc:not([open]) { display: none; }
.ui-dlgc::backdrop { background: transparent; }
.ui-dlgc[data-contained] { position: absolute; z-index: 70; }
.ui-dlgc *, .ui-dlgc *::before, .ui-dlgc *::after { box-sizing: border-box; }

/* The card: white with a 0.5px edge and a soft drop; the header and the actions stay, the content scrolls */
.ui-dlgc__panel {
  --ui-dlgc-w: 480px;
  position: relative;
  display: flex;
  flex-direction: column;
  width: var(--ui-dlgc-w);
  max-width: 100%;
  max-height: 100%;
  min-height: 0;
  border-radius: calc(var(--aui-radius-lg, 10px) + 4px);
  background: var(--ui-dlgc-surface);
  box-shadow: var(--ui-dlgc-shadow);
  /* Normally only the content scrolls; when even the title and the actions don't fit (a short frame, a phone on its
     side) the whole card scrolls, so the actions stay reachable */
  overflow: hidden auto;
  animation: ui-dlgc-in 240ms var(--ui-dlgc-ease) both;
}
.ui-dlgc__panel[data-size="sm"] { --ui-dlgc-w: 400px; }
.ui-dlgc__panel[data-size="lg"] { --ui-dlgc-w: 720px; }
.ui-dlgc__panel:focus { outline: none; }

/* Title and quiet line; the × sits on the title's first line */
.ui-dlgc__head {
  display: flex;
  flex: none;
  align-items: flex-start;
  gap: 12px;
  padding-block: 16px 0;
  padding-inline: 20px 12px;
}
.ui-dlgc__head:not(:has(.ui-dlgc__close)) { padding-inline-end: 20px; }
.ui-dlgc__head:last-child { padding-bottom: 20px; }
.ui-dlgc__panel[data-alert] .ui-dlgc__head { padding-top: 20px; }
.ui-dlgc__heading { display: grid; flex: 1; gap: 4px; min-width: 0; }
.ui-dlgc__title { margin: 0; font-size: 15px; line-height: 22px; font-weight: 500; letter-spacing: -0.005em; color: var(--ui-dlgc-strong); overflow-wrap: anywhere; }
.ui-dlgc__desc { margin: 0; color: var(--ui-dlgc-text); overflow-wrap: anywhere; }

.ui-dlgc__close {
  position: relative;
  display: grid;
  flex: none;
  place-items: center;
  width: 28px;
  height: 28px;
  margin: -3px 0 0;
  padding: 0;
  border: 0;
  border-radius: var(--aui-radius, 6px);
  background: transparent;
  color: var(--ui-dlgc-icon);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 140ms ease, color 140ms ease, transform 160ms var(--ui-dlgc-ease);
}
.ui-dlgc__close svg { display: block; width: 15px; height: 15px; }
.ui-dlgc__close:hover { background: var(--ui-dlgc-wash); color: var(--ui-dlgc-ink); }
.ui-dlgc__close:active { transform: scale(0.94); }

/*
 * The content scrolls between the fixed header and footer. A hairline shows at the top once it is scrolled and at
 * the bottom while there is more – drawn by covers that scroll along with the content, so no script is needed
 */
.ui-dlgc__body {
  flex: 1 1 auto;
  min-height: 0;
  padding: 12px 20px 20px;
  overflow: auto;
  overscroll-behavior: contain;
  overflow-wrap: anywhere;
  background:
    linear-gradient(var(--ui-dlgc-surface) 0 0) top / 100% 2px no-repeat local,
    linear-gradient(var(--ui-dlgc-surface) 0 0) bottom / 100% 2px no-repeat local,
    linear-gradient(var(--ui-dlgc-line) 0 0) top / 100% 1px no-repeat scroll,
    linear-gradient(var(--ui-dlgc-line) 0 0) bottom / 100% 1px no-repeat scroll,
    var(--ui-dlgc-surface);
}

/* The actions, aligned to the end; they wrap onto a second line rather than squeezing */
.ui-dlgc__foot {
  display: flex;
  flex: none;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  padding: 0 16px 16px;
}
.ui-dlgc__body + .ui-dlgc__foot { padding-top: 0; }
.ui-dlgc__head + .ui-dlgc__foot { padding-top: 20px; }

/* AlertDialog's own two buttons – the clean Button's secondary, dark chip and red fill */
.ui-dlgc__btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 28px;
  min-width: 0;
  max-width: 100%;
  margin: 0;
  padding: 0 10px;
  border: 0;
  border-radius: var(--aui-radius, 6px);
  background: var(--ui-dlgc-btn);
  box-shadow: var(--ui-dlgc-btn-shadow);
  color: var(--ui-dlgc-strong);
  font: inherit;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 140ms ease, box-shadow 140ms ease, color 140ms ease, transform 160ms var(--ui-dlgc-ease), opacity 140ms ease;
}
.ui-dlgc__btn:hover:not(:disabled) { box-shadow: var(--ui-dlgc-btn-shadow-hover); }
.ui-dlgc__btn[data-tone="primary"] { background: var(--ui-dlgc-solid); box-shadow: none; color: var(--ui-dlgc-on-solid); }
.ui-dlgc__btn[data-tone="primary"]:hover { background: var(--ui-dlgc-solid-hover); box-shadow: none; }
.ui-dlgc__btn[data-tone="danger"] { background: var(--ui-dlgc-danger-bg); box-shadow: none; color: var(--ui-dlgc-danger); }
.ui-dlgc__btn[data-tone="danger"]:hover { background: var(--ui-dlgc-danger-bg-hover); box-shadow: none; }
.ui-dlgc__btn:active:not(:disabled):not([data-busy]) { transform: scale(0.97); }
.ui-dlgc__btn:disabled { opacity: 0.4; cursor: default; }
.ui-dlgc__btn-label { overflow: hidden; text-overflow: ellipsis; }
/* Busy: the label keeps the width, a small arc turns in its place */
.ui-dlgc__btn[data-busy] { cursor: progress; }
.ui-dlgc__btn[data-busy] .ui-dlgc__btn-label { visibility: hidden; }
.ui-dlgc__spin {
  position: absolute;
  inset: 0;
  width: 14px;
  height: 14px;
  margin: auto;
  border: 1.5px solid currentColor;
  border-inline-end-color: transparent;
  border-radius: 50%;
  animation: ui-dlgc-turn 700ms linear infinite;
}

.ui-dlgc :is(.ui-dlgc__close, .ui-dlgc__btn):focus-visible {
  outline: 2px solid var(--ui-dlgc-focus);
  outline-offset: 2px;
}

/* The way out: the backdrop fades, the card shrinks a little as it goes */
.ui-dlgc[data-leaving] { pointer-events: none; animation: ui-dlgc-scrim-out ${mt}ms ease both; }
.ui-dlgc[data-leaving] .ui-dlgc__panel { animation: ui-dlgc-out 150ms ease-in both; }

@keyframes ui-dlgc-scrim { from { background-color: transparent; } }
@keyframes ui-dlgc-scrim-out { to { background-color: transparent; } }
@keyframes ui-dlgc-in { from { opacity: 0; transform: translateY(6px) scale(0.97); } }
@keyframes ui-dlgc-out { to { opacity: 0; transform: scale(0.98); } }
@keyframes ui-dlgc-sheet-in { from { transform: translateY(100%); } }
@keyframes ui-dlgc-sheet-out { to { transform: translateY(100%); } }
@keyframes ui-dlgc-turn { to { transform: rotate(1turn); } }

/*
 * Phones (or a narrow frame): a sheet from the bottom – full width, the actions within the thumb's reach and above
 * the home bar, the content scrolling under the title
 */
@container ui-dlgc (max-width: 520px) {
  .ui-dlgc__panel {
    /* Out over the layer's padding to the edges and the bottom; at least 40px of backdrop stay above it */
    width: calc(100% + 32px);
    max-width: none;
    max-height: calc(100% + 8px);
    margin: auto -16px -24px;
    border-end-start-radius: 0;
    border-end-end-radius: 0;
    animation: ui-dlgc-sheet-in 320ms var(--ui-dlgc-ease) both;
  }
  .ui-dlgc__foot, .ui-dlgc__head:last-child { padding-bottom: max(16px, env(safe-area-inset-bottom)); }
  .ui-dlgc__panel[data-alert] .ui-dlgc__btn { flex: 1 1 0; }
  .ui-dlgc[data-leaving] .ui-dlgc__panel { animation: ui-dlgc-sheet-out ${mt}ms cubic-bezier(0.4, 0, 1, 1) both; }
}

/* Touch screens: bigger targets – the look stays */
@media (pointer: coarse) {
  .ui-dlgc__btn { height: 36px; padding: 0 14px; }
  .ui-dlgc__close { width: 32px; height: 32px; margin: -5px -2px 0 0; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-dlgc, .ui-dlgc__panel, .ui-dlgc[data-leaving], .ui-dlgc[data-leaving] .ui-dlgc__panel { animation-duration: 1ms; }
  .ui-dlgc__spin { animation-duration: 1.6s; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-dlgc {
  --ui-dlgc-scrim: rgba(0, 0, 0, 0.5);
  --ui-dlgc-surface: var(--aui-overlay, var(--aui-surface, #1b1b1e));
  --ui-dlgc-strong: var(--aui-ink, #ffffff);
  --ui-dlgc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-dlgc-text: rgba(255, 255, 255, 0.62);
  --ui-dlgc-icon: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-dlgc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-dlgc-wash: rgba(255, 255, 255, 0.06);
  --ui-dlgc-shadow: var(--aui-shadow-popover, 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.14)), 0 24px 48px -12px rgba(0, 0, 0, 0.6));
  --ui-dlgc-btn: #232326;
  --ui-dlgc-btn-shadow: 0 0 0 0.5px var(--aui-border, rgba(255, 255, 255, 0.12)), 0 1px 2px rgba(0, 0, 0, 0.4);
  --ui-dlgc-btn-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.18)), 0 1px 3px rgba(0, 0, 0, 0.45);
  --ui-dlgc-solid: var(--aui-primary, rgba(255, 255, 255, 0.9));
  --ui-dlgc-solid-hover: rgba(255, 255, 255, 0.82);
  --ui-dlgc-on-solid: var(--aui-on-primary, #161618);
  --ui-dlgc-danger: var(--aui-danger, #ff8a7a);
  --ui-dlgc-danger-bg: rgba(255, 107, 95, 0.14);
  --ui-dlgc-danger-bg-hover: rgba(255, 107, 95, 0.2);
  --ui-dlgc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  color-scheme: dark;
}

/* Hover of the dark chip follows its fill – also a brand color from --aui-primary */
@supports (color: color-mix(in srgb, red 50%, transparent)) {
  .ui-dlgc { --ui-dlgc-solid-hover: color-mix(in srgb, var(--ui-dlgc-solid) 91%, transparent); }
}
`;Z("m",Object.freeze(Object.defineProperty({__proto__:null,AlertDialog:gr,Dialog:mr},Symbol.toStringTag,{value:"Module"})));function kr({open:e,defaultOpen:i,onOpenChange:c,trigger:l,title:a,description:g,size:f="md",width:p,initialFocus:h,contained:o,children:x,footer:v,closeOnBackdrop:n=!0,closeButton:_=!0,closeLabel:b="Close",...k}){const[M,T,D]=si(e,i,c);return t.jsxs(t.Fragment,{children:[di(l,M,T,D),t.jsx(ci,{...k,open:M,onDismiss:()=>T(!1),title:a,description:g,size:f,width:p,initialFocus:h,contained:o,closeOnBackdrop:n,opener:D,close:_?{label:b,onClick:()=>T(!1)}:void 0,footer:v,children:x})]})}function yr({open:e,defaultOpen:i,onOpenChange:c,trigger:l,title:a,description:g,size:f="sm",width:p,initialFocus:h,contained:o,children:x,confirmLabel:v="Confirm",cancelLabel:n="Cancel",onConfirm:_,onCancel:b,danger:k,...M}){const[T,D,P]=si(e,i,c),[C,z]=d.useState(!1),L=d.useRef(null),j=()=>{C||(b?.(),D(!1))},R=async()=>{if(C)return;const s=_?.();if(!s||typeof s.then!="function")return D(!1);z(!0);try{await s,D(!1)}catch{}finally{z(!1)}};return t.jsxs(t.Fragment,{children:[di(l,T,D,P),t.jsx(ci,{...M,alert:!0,open:T,onDismiss:j,title:a,description:g,size:f,width:p,initialFocus:h??L,contained:o,closeOnBackdrop:!1,busy:C,opener:P,footer:t.jsxs(t.Fragment,{children:[t.jsx("button",{ref:L,type:"button",className:"ui-dlg__btn",disabled:C,onClick:j,children:n}),t.jsxs("button",{type:"button",className:"ui-dlg__btn","data-tone":k?"danger":"primary","data-busy":C||void 0,"aria-disabled":C||void 0,onClick:R,children:[t.jsx("span",{className:"ui-dlg__btn-label",children:v}),C&&t.jsx("span",{className:"ui-dlg__spin","aria-hidden":"true"})]})]}),children:x})]})}const vt=200;function ci({open:e,onDismiss:i,title:c,description:l,size:a="md",width:g,initialFocus:f,contained:p,closeOnBackdrop:h,opener:o,alert:x,busy:v,close:n,footer:_,children:b,className:k,style:M,...T}){const D=d.useId(),P=`${D}-title`,C=`${D}-desc`,z=d.useRef(null),L=d.useRef(null),j=d.useRef(i);j.current=i;const R=d.useRef(v);R.current=v;const s=d.useRef(e),[m,$]=d.useState(e),[r,u]=d.useState(!1),[E,I]=d.useState(e);e!==E&&(I(e),e?($(!0),u(!1)):m&&u(!0)),d.useEffect(()=>{if(!r)return;const S=window.setTimeout(()=>{$(!1),u(!1)},li()?0:vt);return()=>window.clearTimeout(S)},[r]),d.useLayoutEffect(()=>{const S=z.current;if(!m||!S)return;const H=o.current??document.activeElement;o.current=null;const Y=!p;S.open||(Y?S.showModal():S.show()),Y&&Sr(),(Y||!s.current)&&(f?.current??S.querySelector("[data-autofocus]")??bt(S.querySelector(".ui-dlg__body"))??bt(S.querySelector(".ui-dlg__foot"))??bt(S)??L.current)?.focus({preventScroll:!0}),s.current=!1;const X=A=>{A.preventDefault(),R.current||j.current()},W=()=>{if(!S.open){if(!R.current)return j.current();Y?S.showModal():S.show()}},G=A=>{A.key==="Escape"&&(A.stopPropagation(),!Y&&!A.defaultPrevented&&X(A)),A.key==="Tab"&&!Y&&Er(A,S)};return S.addEventListener("cancel",X),S.addEventListener("close",W),S.addEventListener("keydown",G),()=>{S.removeEventListener("cancel",X),S.removeEventListener("close",W),S.removeEventListener("keydown",G);const A=S.contains(document.activeElement);S.open&&S.close(),Y&&Nr();const V=document.activeElement;H?.isConnected&&(A||!V||V===document.body)&&H.focus({preventScroll:!0})}},[m]);const O=d.useRef(!1),N=S=>{const H=O.current&&S.target===S.currentTarget;if(O.current=!1,!(!H||r)){if(h&&!v)return j.current();li()||L.current?.animate([{transform:"scale(1)"},{transform:"scale(1.012)"},{transform:"scale(1)"}],{duration:240,easing:"ease-out"})}};if(!m)return null;const w=g!=null?{"--ui-dlg-w":typeof g=="number"?`${g}px`:g}:void 0;return t.jsxs("dialog",{...T,ref:z,className:["ui-dlg",k].filter(Boolean).join(" "),style:M,role:x?"alertdialog":T.role,"aria-modal":p?!0:void 0,"aria-labelledby":P,"aria-describedby":Ve(l)?C:T["aria-describedby"],"aria-busy":v||void 0,"data-contained":p||void 0,"data-leaving":r||void 0,onPointerDown:S=>O.current=S.target===S.currentTarget,onClick:N,children:[t.jsx("style",{href:"ui-dialog",precedence:"default",children:$r}),t.jsxs("div",{ref:L,className:"ui-dlg__panel","data-size":a,"data-alert":x||void 0,tabIndex:-1,style:w,children:[t.jsxs("div",{className:"ui-dlg__card",children:[t.jsxs("div",{className:"ui-dlg__head",children:[t.jsxs("div",{className:"ui-dlg__heading",children:[t.jsx("h2",{className:"ui-dlg__title",id:P,children:c}),Ve(l)&&t.jsx("p",{className:"ui-dlg__desc",id:C,children:l})]}),n&&t.jsx("button",{type:"button",className:"ui-dlg__close","aria-label":n.label,title:n.label,onClick:n.onClick,children:t.jsx("svg",{viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",focusable:"false",children:t.jsx("path",{d:"M18 6L6.00081 17.9992M17.9992 18L6 6.00085",stroke:"currentColor",strokeWidth:"1.75",strokeLinecap:"round",strokeLinejoin:"round"})})})]}),Ve(b)&&t.jsx("div",{className:"ui-dlg__body",children:b})]}),Ve(_)&&t.jsx("div",{className:"ui-dlg__foot",children:_})]})]})}function si(e,i,c){const[l,a]=d.useState(i??!1),g=d.useRef(null),f=e!==void 0,p=f?e:l;return[p,o=>{o!==p&&(f||a(o),c?.(o))},g]}function di(e,i,c,l){return d.isValidElement(e)?d.cloneElement(e,{"aria-haspopup":"dialog","aria-expanded":i,onClick:a=>{e.props.onClick?.(a),!a.defaultPrevented&&(l.current=a.currentTarget,c(!0))}}):null}const Ve=e=>e!=null&&typeof e!="boolean"&&e!=="",li=()=>typeof window<"u"&&window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,jr="input, textarea, select, button, [href], [tabindex], [contenteditable='true']",ui=e=>e?[...e.querySelectorAll(jr)].filter(i=>i.tabIndex>=0&&!i.disabled&&i.getClientRects().length>0):[],bt=e=>ui(e)[0]??null;function Er(e,i){const c=ui(i);if(!c.length)return e.preventDefault();const l=c[0],a=c[c.length-1],g=document.activeElement,f=!g||!c.includes(g);e.shiftKey&&(g===l||f)?(e.preventDefault(),a.focus()):!e.shiftKey&&(g===a||f)&&(e.preventDefault(),l.focus())}let _t=0,Me=null;function Sr(){if(_t++>0)return;const e=document.documentElement,i=window.innerWidth-e.clientWidth;Me={overflow:e.style.overflow,gutter:e.style.scrollbarGutter},e.style.overflow="hidden",i>0&&(e.style.scrollbarGutter="stable")}function Nr(){if(--_t>0||!Me)return;_t=0;const e=document.documentElement;e.style.overflow=Me.overflow,e.style.scrollbarGutter=Me.gutter,Me=null}const $r=`
/* Colors and motion as variables – override them on .ui-dlg (see Theming in the docs) */
.ui-dlg {
  --ui-dlg-scrim: rgba(0, 0, 0, 0.18);
  --ui-dlg-tray: var(--aui-subtle, #f0f0f0);
  --ui-dlg-surface: var(--aui-surface, #ffffff);
  --ui-dlg-strong: var(--aui-ink, #171717);
  --ui-dlg-ink: var(--aui-ink, #171717);
  --ui-dlg-text: var(--aui-muted, #6b6b6b);
  --ui-dlg-icon: var(--aui-muted, #737373);
  --ui-dlg-line: var(--aui-border, #ececec);
  --ui-dlg-wash: #f0f0f0;
  --ui-dlg-shadow: var(--aui-shadow-popover, 0 0 0 1px rgba(0, 0, 0, 0.04), 0 24px 56px -12px rgba(0, 0, 0, 0.28), 0 6px 16px -6px rgba(0, 0, 0, 0.08));
  --ui-dlg-btn: var(--aui-surface, #ffffff);
  --ui-dlg-btn-hover: #fafafa;
  --ui-dlg-btn-line: var(--aui-border, #e5e5e5);
  --ui-dlg-on-dark: #fafafa;
  --ui-dlg-dark-top: #323137;
  --ui-dlg-dark-bottom: #201e25;
  --ui-dlg-dark-hover-top: #3c3b42;
  --ui-dlg-dark-hover-bottom: #29272f;
  --ui-dlg-edge-top: #4b4951;
  --ui-dlg-edge-bottom: #18171b;
  --ui-dlg-ring: #0d0d0d;
  --ui-dlg-danger: var(--aui-danger, #c4320a);
  --ui-dlg-danger-bg: #ffe9e6;
  --ui-dlg-danger-bg-hover: #ffdcd6;
  --ui-dlg-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-dlg-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

  /* The layer: the whole window (or its frame when contained), dimmed, the card in the middle */
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  max-width: none;
  max-height: none;
  margin: 0;
  padding: 24px 16px;
  border: 0;
  background: var(--ui-dlg-scrim);
  color: var(--ui-dlg-ink);
  overflow: hidden;
  overscroll-behavior: contain;
  container: ui-dlg / size;
  font-family: var(--aui-font, "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13.5px;
  line-height: 20px;
  font-weight: 400;
  letter-spacing: -0.006em;
  text-align: start;
  -webkit-font-smoothing: antialiased;
  animation: ui-dlg-scrim 180ms ease both;
}
.ui-dlg:not([open]) { display: none; }
.ui-dlg::backdrop { background: transparent; }
.ui-dlg[data-contained] { position: absolute; z-index: 70; }
.ui-dlg *, .ui-dlg *::before, .ui-dlg *::after { box-sizing: border-box; }

/* The gray tray: the white card on top, the actions on the tray below it */
.ui-dlg__panel {
  --ui-dlg-w: 480px;
  position: relative;
  display: flex;
  flex-direction: column;
  width: var(--ui-dlg-w);
  max-width: 100%;
  max-height: 100%;
  min-height: 0;
  padding: 4px;
  border-radius: calc(var(--aui-radius-lg, 16px) + 4px);
  background: var(--ui-dlg-tray);
  box-shadow: var(--ui-dlg-shadow);
  animation: ui-dlg-in 260ms var(--ui-dlg-ease) both;
}
.ui-dlg__panel[data-size="sm"] { --ui-dlg-w: 400px; }
.ui-dlg__panel[data-size="lg"] { --ui-dlg-w: 720px; }
.ui-dlg__panel:focus { outline: none; }

/* The white card: header and content; the content scrolls, the header stays */
.ui-dlg__card {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  min-height: 0;
  border-radius: var(--aui-radius-lg, 16px);
  background: var(--ui-dlg-surface);
  box-shadow: var(--aui-shadow-card, 0 0 0 1px var(--ui-dlg-line), 0 1px 2px rgba(0, 0, 0, 0.04));
  /* Normally only the content scrolls; when even the title doesn't fit (a short frame, a phone on its side) the card
     scrolls as a whole – the actions sit on the tray below it and stay in view */
  overflow: hidden auto;
}

/* Title and quiet line; the × sits on the title's first line */
.ui-dlg__head {
  display: flex;
  flex: none;
  align-items: flex-start;
  gap: 12px;
  padding-block: 18px 0;
  padding-inline: 20px 13px;
}
.ui-dlg__head:not(:has(.ui-dlg__close)) { padding-inline-end: 20px; }
.ui-dlg__head:last-child { padding-bottom: 20px; }
.ui-dlg__panel[data-alert] .ui-dlg__head { padding-top: 20px; }
.ui-dlg__heading { display: grid; flex: 1; gap: 4px; min-width: 0; }
.ui-dlg__title { margin: 0; font-size: 15px; line-height: 22px; font-weight: 500; letter-spacing: -0.01em; color: var(--ui-dlg-strong); overflow-wrap: anywhere; }
.ui-dlg__desc { margin: 0; color: var(--ui-dlg-text); overflow-wrap: anywhere; }

.ui-dlg__close {
  position: relative;
  display: grid;
  flex: none;
  place-items: center;
  width: 32px;
  height: 32px;
  margin: -5px 0 0;
  padding: 0;
  border: 0;
  border-radius: calc(var(--aui-radius, 12px) - 2px);
  background: transparent;
  color: var(--ui-dlg-icon);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 160ms ease, color 160ms ease, transform 160ms var(--ui-dlg-ease);
}
.ui-dlg__close svg { display: block; width: 16px; height: 16px; }
.ui-dlg__close:hover { background: var(--ui-dlg-wash); color: var(--ui-dlg-ink); }
.ui-dlg__close:active { transform: scale(0.94); }

/*
 * The content scrolls under the fixed header. A hairline shows at the top once it is scrolled and at the bottom
 * while there is more – drawn by covers that scroll along with the content, so no script is needed
 */
.ui-dlg__body {
  flex: 1 1 auto;
  min-height: 0;
  padding: 12px 20px 20px;
  overflow: auto;
  overscroll-behavior: contain;
  overflow-wrap: anywhere;
  background:
    linear-gradient(var(--ui-dlg-surface) 0 0) top / 100% 2px no-repeat local,
    linear-gradient(var(--ui-dlg-surface) 0 0) bottom / 100% 2px no-repeat local,
    linear-gradient(var(--ui-dlg-line) 0 0) top / 100% 1px no-repeat scroll,
    linear-gradient(var(--ui-dlg-line) 0 0) bottom / 100% 1px no-repeat scroll,
    var(--ui-dlg-surface);
}

/* The actions on the tray, aligned to the end – as far from the card as from the tray's edge */
.ui-dlg__foot {
  display: flex;
  flex: none;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  padding: 8px 4px 4px;
}

/* AlertDialog's own two buttons – the classic Button's secondary, dark gradient and red fill, at its small size */
.ui-dlg__btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 32px;
  min-width: 0;
  max-width: 100%;
  margin: 0;
  padding: 0 12px;
  border: 1px solid var(--ui-dlg-btn-line);
  border-radius: calc(var(--aui-radius, 12px) - 2px);
  background: var(--ui-dlg-btn);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);
  color: var(--ui-dlg-ink);
  font: inherit;
  font-size: 13px;
  font-weight: 500;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 160ms ease, box-shadow 160ms ease, color 160ms ease, transform 160ms var(--ui-dlg-ease), opacity 160ms ease;
}
.ui-dlg__btn:hover:not(:disabled) { background: var(--ui-dlg-btn-hover); }
.ui-dlg__btn[data-tone="primary"] {
  border-color: transparent;
  background:
    linear-gradient(var(--ui-dlg-dark-top), var(--ui-dlg-dark-bottom)) padding-box,
    linear-gradient(var(--ui-dlg-edge-top), var(--ui-dlg-edge-bottom)) border-box;
  box-shadow: 0 0 0 1px var(--ui-dlg-ring), 0 2px 4px rgba(0, 0, 0, 0.1);
  color: var(--ui-dlg-on-dark);
}
.ui-dlg__btn[data-tone="primary"]:hover {
  background:
    linear-gradient(var(--ui-dlg-dark-hover-top), var(--ui-dlg-dark-hover-bottom)) padding-box,
    linear-gradient(var(--ui-dlg-edge-top), var(--ui-dlg-edge-bottom)) border-box;
}
.ui-dlg__btn[data-tone="danger"] { border-color: transparent; background: var(--ui-dlg-danger-bg); box-shadow: none; color: var(--ui-dlg-danger); }
.ui-dlg__btn[data-tone="danger"]:hover { background: var(--ui-dlg-danger-bg-hover); }
.ui-dlg__btn:active:not(:disabled):not([data-busy]) { transform: scale(0.97); }
.ui-dlg__btn:disabled { opacity: 0.4; cursor: default; }
.ui-dlg__btn-label { overflow: hidden; text-overflow: ellipsis; line-height: 20px; }
/* Busy: the label keeps the width, a small arc turns in its place */
.ui-dlg__btn[data-busy] { cursor: progress; }
.ui-dlg__btn[data-busy] .ui-dlg__btn-label { visibility: hidden; }
.ui-dlg__spin {
  position: absolute;
  inset: 0;
  width: 14px;
  height: 14px;
  margin: auto;
  border: 1.5px solid currentColor;
  border-inline-end-color: transparent;
  border-radius: 50%;
  animation: ui-dlg-turn 700ms linear infinite;
}

.ui-dlg :is(.ui-dlg__close, .ui-dlg__btn):focus-visible {
  outline: 2px solid var(--ui-dlg-focus);
  outline-offset: 2px;
}

/* The way out: the backdrop fades, the card shrinks a little as it goes */
.ui-dlg[data-leaving] { pointer-events: none; animation: ui-dlg-scrim-out ${vt}ms ease both; }
.ui-dlg[data-leaving] .ui-dlg__panel { animation: ui-dlg-out 150ms ease-in both; }

@keyframes ui-dlg-scrim { from { background-color: transparent; } }
@keyframes ui-dlg-scrim-out { to { background-color: transparent; } }
@keyframes ui-dlg-in { from { opacity: 0; transform: translateY(8px) scale(0.97); } }
@keyframes ui-dlg-out { to { opacity: 0; transform: scale(0.98); } }
@keyframes ui-dlg-sheet-in { from { transform: translateY(100%); } }
@keyframes ui-dlg-sheet-out { to { transform: translateY(100%); } }
@keyframes ui-dlg-turn { to { transform: rotate(1turn); } }

/*
 * Phones (or a narrow frame): a sheet from the bottom – full width, the actions within the thumb's reach and above
 * the home bar, the content scrolling under the title
 */
@container ui-dlg (max-width: 520px) {
  .ui-dlg__panel {
    /* Out over the layer's padding to the edges and the bottom; at least 40px of backdrop stay above it */
    width: calc(100% + 32px);
    max-width: none;
    max-height: calc(100% + 8px);
    margin: auto -16px -24px;
    padding-bottom: max(4px, env(safe-area-inset-bottom));
    border-end-start-radius: 0;
    border-end-end-radius: 0;
    animation: ui-dlg-sheet-in 320ms var(--ui-dlg-ease) both;
  }
  .ui-dlg__panel[data-alert] .ui-dlg__btn { flex: 1 1 0; }
  .ui-dlg[data-leaving] .ui-dlg__panel { animation: ui-dlg-sheet-out ${vt}ms cubic-bezier(0.4, 0, 1, 1) both; }
}

/* Touch screens: bigger targets – the look stays */
@media (pointer: coarse) {
  .ui-dlg__btn { height: 40px; padding: 0 16px; }
  .ui-dlg__close { width: 36px; height: 36px; margin: -7px -2px 0 0; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-dlg, .ui-dlg__panel, .ui-dlg[data-leaving], .ui-dlg[data-leaving] .ui-dlg__panel { animation-duration: 1ms; }
  .ui-dlg__spin { animation-duration: 1.6s; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-dlg {
  --ui-dlg-scrim: rgba(0, 0, 0, 0.5);
  --ui-dlg-tray: var(--aui-subtle, #111113);
  --ui-dlg-surface: var(--aui-surface, #19191b);
  --ui-dlg-strong: var(--aui-ink, #ededed);
  --ui-dlg-ink: var(--aui-ink, #ededed);
  --ui-dlg-text: var(--aui-muted, #a1a1a1);
  --ui-dlg-icon: var(--aui-muted, #8b8b92);
  --ui-dlg-line: var(--aui-border, #2a2a2e);
  --ui-dlg-wash: rgba(255, 255, 255, 0.06);
  --ui-dlg-shadow: var(--aui-shadow-popover, 0 0 0 1px rgba(255, 255, 255, 0.06), 0 24px 56px -12px rgba(0, 0, 0, 0.7));
  --ui-dlg-btn: #232326;
  --ui-dlg-btn-hover: #2a2a2d;
  --ui-dlg-btn-line: var(--aui-border, rgba(255, 255, 255, 0.1));
  /* The dark gradient turns light, like the Button's primary */
  --ui-dlg-on-dark: #121213;
  --ui-dlg-dark-top: #f4f4f5;
  --ui-dlg-dark-bottom: #e4e4e7;
  --ui-dlg-dark-hover-top: #ffffff;
  --ui-dlg-dark-hover-bottom: #ececef;
  --ui-dlg-edge-top: #ffffff;
  --ui-dlg-edge-bottom: #d4d4d8;
  --ui-dlg-ring: rgba(0, 0, 0, 0.6);
  --ui-dlg-danger: var(--aui-danger, #ff8a7a);
  --ui-dlg-danger-bg: rgba(255, 107, 95, 0.16);
  --ui-dlg-danger-bg-hover: rgba(255, 107, 95, 0.22);
  --ui-dlg-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  color-scheme: dark;
}
`;Z("n",Object.freeze(Object.defineProperty({__proto__:null,AlertDialog:yr,Dialog:kr},Symbol.toStringTag,{value:"Module"})));function Cr({trigger:e,items:i,align:c="start",side:l="bottom",title:a,header:g,open:f,defaultOpen:p=!1,onOpenChange:h,menuClassName:o,width:x,empty:v="Nothing here yet",className:n,"aria-label":_}){const b=d.useId(),k=`${b}-trigger`,M=`${b}-menu`,T=`${b}-title`,[D,P]=d.useState(p),C=f??D,z=d.useRef(null),L=d.useRef(null),j=d.useRef("first"),R=d.useRef(!C);C||(R.current=!0);const s=d.useRef(k),m=Array.isArray(i)?i.filter(Boolean):[],$=w=>{w!==C&&(f===void 0&&P(w),h?.(w))},r=()=>Tr(z.current,L.current),u=w=>{w==="now"&&r()?.focus({preventScroll:!0}),$(!1),w===!0&&zr(r())},E=w=>{j.current=w?.detail?"menu":"first",$(!C)};d.useEffect(()=>{const w=r();w&&(w.id||(w.id=k),w.hasAttribute("aria-haspopup")||w.setAttribute("aria-haspopup","menu"),s.current=w.id)},[]),d.useLayoutEffect(()=>{const w=L.current;if(!C||!w)return;hi(w);const S=()=>z.current&&mi(w,z.current.getBoundingClientRect(),l,c,6);S(),window.addEventListener("resize",S),window.addEventListener("scroll",S,!0);const H=typeof ResizeObserver>"u"?null:new ResizeObserver(S);return H?.observe(w),()=>{window.removeEventListener("resize",S),window.removeEventListener("scroll",S,!0),H?.disconnect(),fi(w)}},[C,l,c]),d.useEffect(()=>{if(!C)return;const w=L.current?.querySelector(":scope > .ui-dmc__list"),S=j.current;if(!w||!R.current)return;if(S==="menu")return w.focus({preventScroll:!0});const H=Te(w),Y=H.find(X=>X.getAttribute("aria-checked")==="true");ye((S==="last"?H[H.length-1]:Y??H[0])??w)},[C]),d.useEffect(()=>{if(!C)return;const w=S=>{S.composedPath().includes(z.current)||u(!1)};return document.addEventListener("pointerdown",w,!0),()=>document.removeEventListener("pointerdown",w,!0)});const I=w=>{C||w.key!=="ArrowDown"&&w.key!=="ArrowUp"||L.current?.contains(w.target)||(w.preventDefault(),j.current=w.key==="ArrowUp"?"last":"first",$(!0))},O=w=>{const S=w.relatedTarget;C&&S&&!z.current?.contains(S)&&u(!1)},N={id:k,"aria-haspopup":"menu","aria-expanded":C,"aria-controls":C?M:void 0,onClick:E};return t.jsxs("span",{ref:z,className:["ui-dmc",n].filter(Boolean).join(" "),onKeyDown:I,onBlur:O,children:[t.jsx("style",{href:"ui-dropdown-menu-clean",precedence:"default",children:Ar}),e({open:C,toggle:E,triggerProps:N}),C&&t.jsxs("div",{ref:L,className:["ui-dmc__panel",o].filter(Boolean).join(" "),popover:"manual","data-side":l,"data-align":c,style:x!=null?{width:x,maxWidth:"calc(100vw - 16px)"}:void 0,children:[g,a&&t.jsx("span",{className:"ui-dmc__title",id:T,children:a}),t.jsx(pi,{id:M,items:m,empty:v,labelledBy:a?T:_?void 0:s.current,label:a?void 0:_,onPick:()=>u(!0),onClose:u})]})]})}function pi({id:e,items:i,empty:c,labelledBy:l,label:a,onPick:g,onClose:f,onBack:p}){const h=d.useId(),o=d.useRef(null),[x,v]=d.useState(null),[n,_]=d.useState(null),b=d.useRef(0),k=d.useRef(null),M=d.useRef({text:"",at:0});d.useEffect(()=>()=>window.clearTimeout(b.current),[]);const T=()=>{window.clearTimeout(b.current),k.current=null},D=(r,u,E)=>{window.clearTimeout(b.current),k.current=E,b.current=window.setTimeout(()=>{k.current=null,r()},u)},P=r=>o.current?.querySelector(`:scope > [data-index="${r}"]`)??null,C=(r,u)=>{T(),_(E=>E?.index===r?u?{index:r,focus:u}:E:{index:r,focus:u}),u&&n?.index===r&&ye(Te(document.getElementById(`${h}-sub`)?.querySelector(".ui-dmc__list")??null)[0])},z=()=>{const r=n?.index;_(null),r!=null&&ye(P(r))},L=(r,u)=>{const E=i[r];if(!(!E||E.disabled)){if(E.submenu){!u&&n?.index===r&&!n.focus?_(null):C(r,u);return}E.onSelect?.(),E.keepOpen||g()}},j=r=>{const u=Date.now();M.current.text=u-M.current.at>700?r:M.current.text+r,M.current.at=u;const E=M.current.text.toLowerCase(),I=Te(o.current),O=I.indexOf(document.activeElement?.shadowRoot?.activeElement??document.activeElement),N=E.length===1?O+1:Math.max(O,0);for(let w=0;w<I.length;w++){const S=I[(N+w)%I.length];if((i[Number(S.dataset.index)]?.label??"").toLowerCase().startsWith(E))return ye(S)}},R=r=>{const u=Te(o.current),E=u.indexOf(document.activeElement?.shadowRoot?.activeElement??document.activeElement),I=E>=0?Number(u[E].dataset.index):-1,O=I>=0?i[I]:void 0,N=()=>{r.preventDefault(),r.stopPropagation()},w=S=>{N(),n&&_(null),u.length&&ye(u[(S+u.length)%u.length])};switch(r.key){case"ArrowDown":return w(E+1);case"ArrowUp":return w(E<0?-1:E-1);case"Home":case"PageUp":return w(0);case"End":case"PageDown":return w(-1);case"ArrowRight":O?.submenu&&(N(),C(I,!0));return;case"ArrowLeft":p&&(N(),p());return;case"Escape":return N(),p?p():f("now");case"Enter":case" ":return N(),r.key===" "&&Date.now()-M.current.at<700?j(" "):L(I,!0);case"Tab":return f("now");default:r.key.length===1&&!r.metaKey&&!r.ctrlKey&&!r.altKey&&(N(),j(r.key))}},s=r=>{const u=r.target;if(u===o.current||u.parentElement!==o.current)return v(null);v({top:u.offsetTop,height:u.offsetHeight,danger:u.hasAttribute("data-danger")})},m=r=>{const u=r.relatedTarget;(!u||u.parentElement!==o.current)&&v(null)},$=n?i[n.index]?.submenu:void 0;return t.jsxs(t.Fragment,{children:[t.jsxs("div",{ref:o,id:e,className:"ui-dmc__list",role:"menu","aria-orientation":"vertical","aria-labelledby":l,"aria-label":a,tabIndex:-1,onKeyDown:R,onFocus:s,onBlur:m,onPointerLeave:()=>{T(),o.current?.contains(document.activeElement?.shadowRoot?.activeElement??document.activeElement)&&(document.activeElement?.shadowRoot?.activeElement??document.activeElement)!==o.current&&o.current?.focus({preventScroll:!0})},children:[x&&t.jsx("span",{className:"ui-dmc__glow","aria-hidden":"true","data-danger":x.danger||void 0,style:{transform:`translateY(${x.top}px)`,height:x.height}}),i.length===0&&t.jsx("span",{className:"ui-dmc__empty",children:c}),i.map((r,u)=>{const E=r.checked!==void 0&&!r.submenu,I=E?r.type==="checkbox"?"menuitemcheckbox":"menuitemradio":"menuitem",O=n?.index===u;return t.jsxs(d.Fragment,{children:[r.divider&&u>0&&t.jsx("span",{className:"ui-dmc__sep",role:"separator"}),t.jsxs("div",{className:"ui-dmc__item",role:I,tabIndex:-1,"data-index":u,"aria-checked":E?!!r.checked:void 0,"aria-disabled":r.disabled||void 0,"aria-haspopup":r.submenu?"menu":void 0,"aria-expanded":r.submenu?O:void 0,"aria-controls":r.submenu&&O?`${h}-sub-list`:void 0,"data-danger":r.danger||void 0,"data-rich":r.description?"":void 0,"data-open":O||void 0,onPointerDown:N=>N.preventDefault(),onPointerMove:N=>{const w=N.currentTarget;if(r.disabled){(document.activeElement?.shadowRoot?.activeElement??document.activeElement)!==o.current&&o.current?.focus({preventScroll:!0});return}(document.activeElement?.shadowRoot?.activeElement??document.activeElement)!==w&&w.focus({preventScroll:!0}),r.submenu?O?T():k.current!==u&&D(()=>C(u,!1),90,u):n?k.current!==-1&&D(()=>_(null),220,-1):T()},onClick:N=>L(u,N.detail===0),children:[(r.logo||r.icon)&&t.jsx("span",{className:"ui-dmc__icon","data-logo":r.logo?"":void 0,"aria-hidden":"true",children:r.logo??t.jsx(Lr,{icon:r.icon})}),t.jsxs("span",{className:"ui-dmc__label",children:[t.jsx("span",{className:"ui-dmc__text",title:r.label,children:r.label}),r.description&&t.jsx("span",{className:"ui-dmc__desc",title:r.description,children:r.description})]}),r.shortcut&&t.jsx("kbd",{className:"ui-dmc__kbd",children:r.shortcut}),r.submenu&&t.jsx("span",{className:"ui-dmc__more","aria-hidden":"true",children:t.jsx(Rr,{})}),E&&t.jsx("span",{className:"ui-dmc__check","aria-hidden":"true",children:r.checked&&t.jsx(Ir,{})})]})]},`${u}-${r.label}`)})]}),n&&$&&t.jsx(Mr,{id:`${h}-sub`,listId:`${h}-sub-list`,row:()=>P(n.index),items:$,focus:n.focus,label:i[n.index]?.label,onEnter:()=>T(),onBack:z,onPick:g,onClose:f})]})}function Mr({id:e,listId:i,row:c,items:l,focus:a,label:g,onEnter:f,onBack:p,onPick:h,onClose:o}){const x=d.useRef(null);return d.useLayoutEffect(()=>{const v=x.current;if(!v)return;hi(v);const n=()=>{const _=c()?.getBoundingClientRect();_&&mi(v,new DOMRect(_.left-4,_.top-4,_.width+8,_.height+8),"right","start",4)};return n(),window.addEventListener("resize",n),window.addEventListener("scroll",n,!0),()=>{window.removeEventListener("resize",n),window.removeEventListener("scroll",n,!0),fi(v)}},[]),d.useEffect(()=>{a&&ye(Te(x.current?.querySelector(".ui-dmc__list")??null)[0])},[a]),t.jsx("div",{ref:x,id:e,className:"ui-dmc__panel","data-sub":"",popover:"manual",onPointerEnter:f,children:t.jsx(pi,{id:i,items:l,label:g,onPick:h,onClose:o,onBack:p})})}const Te=e=>e?[...e.querySelectorAll(':scope > [role^="menuitem"]:not([aria-disabled="true"])')]:[];function ye(e){e&&(e.focus({preventScroll:!0}),e.scrollIntoView?.({block:"nearest"}))}function Tr(e,i){if(!e)return null;const c=e.querySelectorAll("button, [href], input, [tabindex]");for(const l of c)if(!i?.contains(l))return l;return null}const zr=e=>window.setTimeout(()=>{const i=document.activeElement?.shadowRoot?.activeElement??document.activeElement;e?.isConnected&&(!i||i===document.body)&&e.focus({preventScroll:!0})});function hi(e){"showPopover"in e&&!e.matches(":popover-open")&&e.showPopover()}function fi(e){"hidePopover"in e&&e.isConnected&&e.matches(":popover-open")&&e.hidePopover()}function mi(e,i,c,l,a){e.style.setProperty("--ui-dmc-trigger-w",`${Math.round(i.width)}px`);const f=document.documentElement.clientWidth||window.innerWidth,p=window.innerHeight;e.style.maxHeight="";const h=e.offsetWidth,o=e.offsetHeight,x={bottom:p-i.bottom-a-8,top:i.top-a-8,right:f-i.right-a-8,left:i.left-a-8},v={top:"bottom",bottom:"top",left:"right",right:"left"};let n=c,_=l,b,k;const M=n==="top"||n==="bottom";if(x[n]<(M?o:h)&&x[v[n]]>x[n]&&(n=v[n]),!M&&x[n]<h)n="bottom",b=i.bottom-2,k=Math.min(Math.max(8,i.left+16),f-8-h),e.style.maxHeight=`${Math.max(120,p-b-8)}px`;else if(n==="top"||n==="bottom"){const T=Math.min(o,Math.max(120,x[n]));b=n==="bottom"?i.bottom+a:i.top-a-T,k=_==="start"?i.left:i.right-h,_==="start"&&k+h>f-8&&i.right-h>=8?(_="end",k=i.right-h):_==="end"&&k<8&&i.left+h<=f-8&&(_="start",k=i.left),k=Math.min(Math.max(8,k),f-8-h),o>T&&(e.style.maxHeight=`${T}px`)}else k=n==="right"?i.right+a:i.left-a-h,b=_==="start"?i.top:i.bottom-o,b+o>p-8&&(b=Math.max(8,p-8-o)),b<8&&(b=8),o>p-16&&(e.style.maxHeight=`${p-16}px`);e.style.top=`${Math.round(b)}px`,e.style.left=`${Math.round(k)}px`,e.dataset.side=n,e.dataset.align=_}const Dr=e=>Array.isArray(e)&&e.length>0&&e.every(i=>Array.isArray(i)&&typeof i[0]=="string");function Lr({icon:e}){return Dr(e)?t.jsx("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:e.map(([i,{key:c,...l}],a)=>d.createElement(i,{...l,key:String(c??a)}))}):t.jsx(t.Fragment,{children:e})}function Rr(){return t.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:t.jsx("path",{d:"M9 6s6 4.42 6 6-6 6-6 6"})})}function Ir(){return t.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:t.jsx("path",{className:"ui-dmc__tick",d:"M5 14 8.5 17.5 19 6.5",pathLength:1})})}const Ar=`
/* Colors and motion as variables – override them on .ui-dmc (see Theming in the docs) */
.ui-dmc {
  --ui-dmc-surface: var(--aui-overlay, var(--aui-surface, #ffffff));
  --ui-dmc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-dmc-text: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-dmc-icon: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-dmc-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.27));
  --ui-dmc-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-dmc-glow: rgba(0, 0, 0, 0.035);
  --ui-dmc-danger: var(--aui-red, #f04438);
  --ui-dmc-danger-glow: color-mix(in srgb, var(--aui-red, #f04438) 8%, transparent);
  --ui-dmc-shadow: var(--aui-shadow-popover, 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.1)), 0 12px 32px -8px rgba(0, 0, 0, 0.16));
  --ui-dmc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-dmc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  --ui-dmc-radius: calc(var(--aui-radius-lg, 10px) + 2px);
  --ui-dmc-row-radius: calc(var(--aui-radius-sm, 5px) + 3px);

  position: relative;
  display: inline-flex;
  min-width: 0;
}

/* The menu: a white card in the top layer, a 0.5px edge and a soft drop */
.ui-dmc__panel {
  position: fixed;
  inset: auto;
  z-index: 1000;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  min-width: 168px;
  /* Fits its content up to 320px – long items shorten with … (full text on hover) instead of stretching it; the width prop lifts the cap */
  max-width: min(320px, calc(100vw - 16px));
  max-height: calc(100vh - 16px);
  margin: 0;
  padding: 4px;
  border: 0;
  border-radius: var(--ui-dmc-radius);
  background: var(--ui-dmc-surface);
  box-shadow: var(--ui-dmc-shadow);
  color: var(--ui-dmc-ink);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  text-align: start;
  overflow: visible;
  -webkit-font-smoothing: antialiased;
  transform-origin: top left;
  animation: ui-dmc-in 220ms var(--ui-dmc-ease) both;
}
.ui-dmc__panel::backdrop { display: none; }
.ui-dmc__panel[data-align="end"] { transform-origin: top right; }
.ui-dmc__panel[data-side="top"] { transform-origin: bottom left; animation-name: ui-dmc-in-up; }
.ui-dmc__panel[data-side="top"][data-align="end"] { transform-origin: bottom right; }
.ui-dmc__panel[data-side="right"] { transform-origin: top left; animation-name: ui-dmc-in-side; animation-duration: 160ms; }
.ui-dmc__panel[data-side="left"] { transform-origin: top right; animation-name: ui-dmc-in-side; animation-duration: 160ms; }

.ui-dmc__title { display: block; flex: none; padding: 6px 10px 4px; font-size: 12px; line-height: 16px; font-weight: 500; color: var(--ui-dmc-faint); }

/* The rows; a long menu scrolls inside the card */
.ui-dmc__list {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-content: start;
  gap: 1px;
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
}
.ui-dmc__list:focus { outline: none; }

/* One soft highlight that glides between the rows */
.ui-dmc__glow {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  border-radius: var(--ui-dmc-row-radius);
  background: var(--ui-dmc-glow);
  pointer-events: none;
  transition: transform 180ms var(--ui-dmc-ease), height 180ms var(--ui-dmc-ease), background-color 120ms ease;
}
.ui-dmc__glow[data-danger] { background: var(--ui-dmc-danger-glow); }

.ui-dmc__item {
  position: relative;
  display: flex;
  align-items: center;
  gap: 9px;
  box-sizing: border-box;
  min-width: 0;
  min-height: 32px;
  padding: 0 10px;
  border-radius: var(--ui-dmc-row-radius);
  color: var(--ui-dmc-text);
  white-space: nowrap;
  cursor: pointer;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition: color 120ms ease;
}
.ui-dmc__item[data-rich] { min-height: 44px; padding: 6px 10px; }
.ui-dmc__item:focus { outline: none; color: var(--ui-dmc-ink); }
.ui-dmc__item:focus-visible { outline: 2px solid var(--ui-dmc-focus); outline-offset: -2px; }
/* The item whose submenu is open keeps a highlight while the focus is in the submenu */
.ui-dmc__item[data-open] { color: var(--ui-dmc-ink); }
.ui-dmc__item[data-open]:not(:focus) { background: var(--ui-dmc-glow); }
.ui-dmc__item[aria-checked="true"] { color: var(--ui-dmc-ink); font-weight: 500; }
.ui-dmc__item[data-danger], .ui-dmc__item[data-danger]:focus { color: var(--ui-dmc-danger); }
.ui-dmc__item[aria-disabled="true"] { color: var(--ui-dmc-faint); cursor: default; }

.ui-dmc__icon { display: grid; flex: none; place-items: center; width: 16px; height: 16px; color: var(--ui-dmc-icon); transition: color 120ms ease; }
.ui-dmc__icon > svg { display: block; width: 15px; height: 15px; }
.ui-dmc__icon[data-logo] > svg, .ui-dmc__icon[data-logo] > img { width: 14px; height: 14px; }
.ui-dmc__item:focus .ui-dmc__icon:not([data-logo]), .ui-dmc__item[data-open] .ui-dmc__icon:not([data-logo]) { color: var(--ui-dmc-ink); }
.ui-dmc__item[data-danger] .ui-dmc__icon { color: var(--ui-dmc-danger); }
.ui-dmc__item[aria-disabled="true"] .ui-dmc__icon { opacity: 0.5; color: var(--ui-dmc-icon); }

/* Long names stay on one line – the full name on hover */
.ui-dmc__label { display: grid; flex: 1; gap: 1px; min-width: 0; }
.ui-dmc__text, .ui-dmc__desc { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.ui-dmc__desc { font-size: 12px; line-height: 16px; font-weight: 400; color: var(--ui-dmc-faint); }

.ui-dmc__kbd { flex: none; padding-left: 16px; font: inherit; font-size: 12px; font-weight: 400; letter-spacing: 0.04em; color: var(--ui-dmc-faint); }
.ui-dmc__more, .ui-dmc__check { display: grid; flex: none; place-items: center; width: 14px; height: 14px; }
.ui-dmc__more { color: var(--ui-dmc-faint); }
.ui-dmc__check { color: var(--ui-dmc-ink); }
.ui-dmc__more > svg, .ui-dmc__check > svg { display: block; width: 14px; height: 14px; }
.ui-dmc__tick { stroke-dasharray: 1; animation: ui-dmc-draw 280ms 40ms var(--ui-dmc-ease) both; }

.ui-dmc__sep { display: block; height: 1px; margin: 4px 6px; background: var(--ui-dmc-line); }
.ui-dmc__empty { display: block; padding: 6px 8px; color: var(--ui-dmc-faint); }

@keyframes ui-dmc-in { from { opacity: 0; transform: scale(0.96) translateY(-4px); } }
@keyframes ui-dmc-in-up { from { opacity: 0; transform: scale(0.96) translateY(4px); } }
@keyframes ui-dmc-in-side { from { opacity: 0; transform: scale(0.98); } }
@keyframes ui-dmc-draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }

/* Touch screens: rows a finger can hit */
@media (pointer: coarse) {
  .ui-dmc__item { min-height: 40px; }
  .ui-dmc__item[data-rich] { min-height: 48px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-dmc__panel, .ui-dmc__tick { animation-duration: 1ms; }
  .ui-dmc__glow, .ui-dmc__item, .ui-dmc__icon { transition-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-dmc {
  --ui-dmc-surface: var(--aui-overlay, var(--aui-surface, #1b1b1e));
  --ui-dmc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-dmc-text: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-dmc-icon: var(--aui-muted, rgba(255, 255, 255, 0.45));
  --ui-dmc-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.28));
  --ui-dmc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-dmc-glow: rgba(255, 255, 255, 0.06);
  --ui-dmc-danger: var(--aui-red, #ff6b5f);
  --ui-dmc-danger-glow: color-mix(in srgb, var(--aui-red, #ff6b5f) 14%, transparent);
  --ui-dmc-shadow: var(--aui-shadow-popover, 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.14)), 0 12px 32px -8px rgba(0, 0, 0, 0.6));
  --ui-dmc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  color-scheme: dark;
}
`;Z("o",Object.freeze(Object.defineProperty({__proto__:null,DropdownMenu:Cr},Symbol.toStringTag,{value:"Module"})));function Pr({trigger:e,items:i,align:c="start",side:l="bottom",title:a,header:g,open:f,defaultOpen:p=!1,onOpenChange:h,menuClassName:o,width:x,empty:v="Nothing here yet",className:n,"aria-label":_}){const b=d.useId(),k=`${b}-trigger`,M=`${b}-menu`,T=`${b}-title`,[D,P]=d.useState(p),C=f??D,z=d.useRef(null),L=d.useRef(null),j=d.useRef("first"),R=d.useRef(!C);C||(R.current=!0);const s=d.useRef(k),m=Array.isArray(i)?i.filter(Boolean):[],$=w=>{w!==C&&(f===void 0&&P(w),h?.(w))},r=()=>Br(z.current,L.current),u=w=>{w==="now"&&r()?.focus({preventScroll:!0}),$(!1),w===!0&&Fr(r())},E=w=>{j.current=w?.detail?"menu":"first",$(!C)};d.useEffect(()=>{const w=r();w&&(w.id||(w.id=k),w.hasAttribute("aria-haspopup")||w.setAttribute("aria-haspopup","menu"),s.current=w.id)},[]),d.useLayoutEffect(()=>{const w=L.current;if(!C||!w)return;xi(w);const S=()=>z.current&&bi(w,z.current.getBoundingClientRect(),l,c,6);S(),window.addEventListener("resize",S),window.addEventListener("scroll",S,!0);const H=typeof ResizeObserver>"u"?null:new ResizeObserver(S);return H?.observe(w),()=>{window.removeEventListener("resize",S),window.removeEventListener("scroll",S,!0),H?.disconnect(),vi(w)}},[C,l,c]),d.useEffect(()=>{if(!C)return;const w=L.current?.querySelector(":scope > .ui-dm__list"),S=j.current;if(!w||!R.current)return;if(S==="menu")return w.focus({preventScroll:!0});const H=ze(w),Y=H.find(X=>X.getAttribute("aria-checked")==="true");je((S==="last"?H[H.length-1]:Y??H[0])??w)},[C]),d.useEffect(()=>{if(!C)return;const w=S=>{S.composedPath().includes(z.current)||u(!1)};return document.addEventListener("pointerdown",w,!0),()=>document.removeEventListener("pointerdown",w,!0)});const I=w=>{C||w.key!=="ArrowDown"&&w.key!=="ArrowUp"||L.current?.contains(w.target)||(w.preventDefault(),j.current=w.key==="ArrowUp"?"last":"first",$(!0))},O=w=>{const S=w.relatedTarget;C&&S&&!z.current?.contains(S)&&u(!1)},N={id:k,"aria-haspopup":"menu","aria-expanded":C,"aria-controls":C?M:void 0,onClick:E};return t.jsxs("span",{ref:z,className:["ui-dm",n].filter(Boolean).join(" "),onKeyDown:I,onBlur:O,children:[t.jsx("style",{href:"ui-dropdown-menu",precedence:"default",children:Yr}),e({open:C,toggle:E,triggerProps:N}),C&&t.jsxs("div",{ref:L,className:["ui-dm__panel",o].filter(Boolean).join(" "),popover:"manual","data-side":l,"data-align":c,style:x!=null?{width:x,maxWidth:"calc(100vw - 16px)"}:void 0,children:[g,a&&t.jsx("span",{className:"ui-dm__title",id:T,children:a}),t.jsx(gi,{id:M,items:m,empty:v,labelledBy:a?T:_?void 0:s.current,label:a?void 0:_,onPick:()=>u(!0),onClose:u})]})]})}function gi({id:e,items:i,empty:c,labelledBy:l,label:a,onPick:g,onClose:f,onBack:p}){const h=d.useId(),o=d.useRef(null),[x,v]=d.useState(null),[n,_]=d.useState(null),b=d.useRef(0),k=d.useRef(null),M=d.useRef({text:"",at:0});d.useEffect(()=>()=>window.clearTimeout(b.current),[]);const T=()=>{window.clearTimeout(b.current),k.current=null},D=(r,u,E)=>{window.clearTimeout(b.current),k.current=E,b.current=window.setTimeout(()=>{k.current=null,r()},u)},P=r=>o.current?.querySelector(`:scope > [data-index="${r}"]`)??null,C=(r,u)=>{T(),_(E=>E?.index===r?u?{index:r,focus:u}:E:{index:r,focus:u}),u&&n?.index===r&&je(ze(document.getElementById(`${h}-sub`)?.querySelector(".ui-dm__list")??null)[0])},z=()=>{const r=n?.index;_(null),r!=null&&je(P(r))},L=(r,u)=>{const E=i[r];if(!(!E||E.disabled)){if(E.submenu){!u&&n?.index===r&&!n.focus?_(null):C(r,u);return}E.onSelect?.(),E.keepOpen||g()}},j=r=>{const u=Date.now();M.current.text=u-M.current.at>700?r:M.current.text+r,M.current.at=u;const E=M.current.text.toLowerCase(),I=ze(o.current),O=I.indexOf(document.activeElement?.shadowRoot?.activeElement??document.activeElement),N=E.length===1?O+1:Math.max(O,0);for(let w=0;w<I.length;w++){const S=I[(N+w)%I.length];if((i[Number(S.dataset.index)]?.label??"").toLowerCase().startsWith(E))return je(S)}},R=r=>{const u=ze(o.current),E=u.indexOf(document.activeElement?.shadowRoot?.activeElement??document.activeElement),I=E>=0?Number(u[E].dataset.index):-1,O=I>=0?i[I]:void 0,N=()=>{r.preventDefault(),r.stopPropagation()},w=S=>{N(),n&&_(null),u.length&&je(u[(S+u.length)%u.length])};switch(r.key){case"ArrowDown":return w(E+1);case"ArrowUp":return w(E<0?-1:E-1);case"Home":case"PageUp":return w(0);case"End":case"PageDown":return w(-1);case"ArrowRight":O?.submenu&&(N(),C(I,!0));return;case"ArrowLeft":p&&(N(),p());return;case"Escape":return N(),p?p():f("now");case"Enter":case" ":return N(),r.key===" "&&Date.now()-M.current.at<700?j(" "):L(I,!0);case"Tab":return f("now");default:r.key.length===1&&!r.metaKey&&!r.ctrlKey&&!r.altKey&&(N(),j(r.key))}},s=r=>{const u=r.target;if(u===o.current||u.parentElement!==o.current)return v(null);v({top:u.offsetTop,height:u.offsetHeight,danger:u.hasAttribute("data-danger")})},m=r=>{const u=r.relatedTarget;(!u||u.parentElement!==o.current)&&v(null)},$=n?i[n.index]?.submenu:void 0;return t.jsxs(t.Fragment,{children:[t.jsxs("div",{ref:o,id:e,className:"ui-dm__list",role:"menu","aria-orientation":"vertical","aria-labelledby":l,"aria-label":a,tabIndex:-1,onKeyDown:R,onFocus:s,onBlur:m,onPointerLeave:()=>{T(),o.current?.contains(document.activeElement?.shadowRoot?.activeElement??document.activeElement)&&(document.activeElement?.shadowRoot?.activeElement??document.activeElement)!==o.current&&o.current?.focus({preventScroll:!0})},children:[x&&t.jsx("span",{className:"ui-dm__glow","aria-hidden":"true","data-danger":x.danger||void 0,style:{transform:`translateY(${x.top}px)`,height:x.height}}),i.length===0&&t.jsx("span",{className:"ui-dm__empty",children:c}),i.map((r,u)=>{const E=r.checked!==void 0&&!r.submenu,I=E?r.type==="checkbox"?"menuitemcheckbox":"menuitemradio":"menuitem",O=n?.index===u;return t.jsxs(d.Fragment,{children:[r.divider&&u>0&&t.jsx("span",{className:"ui-dm__sep",role:"separator"}),t.jsxs("div",{className:"ui-dm__item",role:I,tabIndex:-1,"data-index":u,"aria-checked":E?!!r.checked:void 0,"aria-disabled":r.disabled||void 0,"aria-haspopup":r.submenu?"menu":void 0,"aria-expanded":r.submenu?O:void 0,"aria-controls":r.submenu&&O?`${h}-sub-list`:void 0,"data-danger":r.danger||void 0,"data-rich":r.description?"":void 0,"data-open":O||void 0,onPointerDown:N=>N.preventDefault(),onPointerMove:N=>{const w=N.currentTarget;if(r.disabled){(document.activeElement?.shadowRoot?.activeElement??document.activeElement)!==o.current&&o.current?.focus({preventScroll:!0});return}(document.activeElement?.shadowRoot?.activeElement??document.activeElement)!==w&&w.focus({preventScroll:!0}),r.submenu?O?T():k.current!==u&&D(()=>C(u,!1),90,u):n?k.current!==-1&&D(()=>_(null),220,-1):T()},onClick:N=>L(u,N.detail===0),children:[(r.logo||r.icon)&&t.jsx("span",{className:"ui-dm__icon","data-logo":r.logo?"":void 0,"aria-hidden":"true",children:r.logo??t.jsx(Wr,{icon:r.icon})}),t.jsxs("span",{className:"ui-dm__label",children:[t.jsx("span",{className:"ui-dm__text",title:r.label,children:r.label}),r.description&&t.jsx("span",{className:"ui-dm__desc",title:r.description,children:r.description})]}),r.shortcut&&t.jsx("kbd",{className:"ui-dm__kbd",children:r.shortcut}),r.submenu&&t.jsx("span",{className:"ui-dm__more","aria-hidden":"true",children:t.jsx(Ur,{})}),E&&t.jsx("span",{className:"ui-dm__check","aria-hidden":"true",children:r.checked&&t.jsx(Kr,{})})]})]},`${u}-${r.label}`)})]}),n&&$&&t.jsx(Or,{id:`${h}-sub`,listId:`${h}-sub-list`,row:()=>P(n.index),items:$,focus:n.focus,label:i[n.index]?.label,onEnter:()=>T(),onBack:z,onPick:g,onClose:f})]})}function Or({id:e,listId:i,row:c,items:l,focus:a,label:g,onEnter:f,onBack:p,onPick:h,onClose:o}){const x=d.useRef(null);return d.useLayoutEffect(()=>{const v=x.current;if(!v)return;xi(v);const n=()=>{const _=c()?.getBoundingClientRect();_&&bi(v,new DOMRect(_.left-4,_.top-4,_.width+8,_.height+8),"right","start",4)};return n(),window.addEventListener("resize",n),window.addEventListener("scroll",n,!0),()=>{window.removeEventListener("resize",n),window.removeEventListener("scroll",n,!0),vi(v)}},[]),d.useEffect(()=>{a&&je(ze(x.current?.querySelector(".ui-dm__list")??null)[0])},[a]),t.jsx("div",{ref:x,id:e,className:"ui-dm__panel","data-sub":"",popover:"manual",onPointerEnter:f,children:t.jsx(gi,{id:i,items:l,label:g,onPick:h,onClose:o,onBack:p})})}const ze=e=>e?[...e.querySelectorAll(':scope > [role^="menuitem"]:not([aria-disabled="true"])')]:[];function je(e){e&&(e.focus({preventScroll:!0}),e.scrollIntoView?.({block:"nearest"}))}function Br(e,i){if(!e)return null;const c=e.querySelectorAll("button, [href], input, [tabindex]");for(const l of c)if(!i?.contains(l))return l;return null}const Fr=e=>window.setTimeout(()=>{const i=document.activeElement?.shadowRoot?.activeElement??document.activeElement;e?.isConnected&&(!i||i===document.body)&&e.focus({preventScroll:!0})});function xi(e){"showPopover"in e&&!e.matches(":popover-open")&&e.showPopover()}function vi(e){"hidePopover"in e&&e.isConnected&&e.matches(":popover-open")&&e.hidePopover()}function bi(e,i,c,l,a){e.style.setProperty("--ui-dm-trigger-w",`${Math.round(i.width)}px`);const f=document.documentElement.clientWidth||window.innerWidth,p=window.innerHeight;e.style.maxHeight="";const h=e.offsetWidth,o=e.offsetHeight,x={bottom:p-i.bottom-a-8,top:i.top-a-8,right:f-i.right-a-8,left:i.left-a-8},v={top:"bottom",bottom:"top",left:"right",right:"left"};let n=c,_=l,b,k;const M=n==="top"||n==="bottom";if(x[n]<(M?o:h)&&x[v[n]]>x[n]&&(n=v[n]),!M&&x[n]<h)n="bottom",b=i.bottom-2,k=Math.min(Math.max(8,i.left+16),f-8-h),e.style.maxHeight=`${Math.max(120,p-b-8)}px`;else if(n==="top"||n==="bottom"){const T=Math.min(o,Math.max(120,x[n]));b=n==="bottom"?i.bottom+a:i.top-a-T,k=_==="start"?i.left:i.right-h,_==="start"&&k+h>f-8&&i.right-h>=8?(_="end",k=i.right-h):_==="end"&&k<8&&i.left+h<=f-8&&(_="start",k=i.left),k=Math.min(Math.max(8,k),f-8-h),o>T&&(e.style.maxHeight=`${T}px`)}else k=n==="right"?i.right+a:i.left-a-h,b=_==="start"?i.top:i.bottom-o,b+o>p-8&&(b=Math.max(8,p-8-o)),b<8&&(b=8),o>p-16&&(e.style.maxHeight=`${p-16}px`);e.style.top=`${Math.round(b)}px`,e.style.left=`${Math.round(k)}px`,e.dataset.side=n,e.dataset.align=_}const Hr=e=>Array.isArray(e)&&e.length>0&&e.every(i=>Array.isArray(i)&&typeof i[0]=="string");function Wr({icon:e}){return Hr(e)?t.jsx("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:e.map(([i,{key:c,...l}],a)=>d.createElement(i,{...l,key:String(c??a)}))}):t.jsx(t.Fragment,{children:e})}function Ur(){return t.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:t.jsx("path",{d:"M9 6s6 4.42 6 6-6 6-6 6"})})}function Kr(){return t.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:t.jsx("path",{className:"ui-dm__tick",d:"M5 14 8.5 17.5 19 6.5",pathLength:1})})}const Yr=`
/* Colors and motion as variables – override them on .ui-dm (see Theming in the docs) */
.ui-dm {
  --ui-dm-surface: var(--aui-overlay, var(--aui-surface, #ffffff));
  --ui-dm-ink: var(--aui-ink, #171717);
  --ui-dm-text: var(--aui-ink, #262626);
  --ui-dm-icon: var(--aui-muted, #8f8f8f);
  --ui-dm-faint: var(--aui-placeholder, #a3a3a3);
  --ui-dm-line: var(--aui-border, #ececec);
  --ui-dm-glow: #f4f4f5;
  --ui-dm-danger: var(--aui-danger, #d92d20);
  --ui-dm-danger-glow: color-mix(in srgb, var(--aui-red, #f04438) 8%, transparent);
  --ui-dm-shadow: var(--aui-shadow-popover, 0 0 0 1px rgba(0, 0, 0, 0.06), 0 18px 40px -12px rgba(0, 0, 0, 0.18), 0 4px 12px -4px rgba(0, 0, 0, 0.06));
  --ui-dm-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-dm-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  --ui-dm-radius: calc(var(--aui-radius-lg, 10px) + 4px);
  --ui-dm-row-radius: calc(var(--aui-radius-sm, 5px) + 4px);

  position: relative;
  display: inline-flex;
  min-width: 0;
}

/* The menu: a white card in the top layer, a 1px edge and a deeper drop */
.ui-dm__panel {
  position: fixed;
  inset: auto;
  z-index: 1000;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  min-width: 180px;
  /* Fits its content up to 320px – long items shorten with … (full text on hover) instead of stretching it; the width prop lifts the cap */
  max-width: min(320px, calc(100vw - 16px));
  max-height: calc(100vh - 16px);
  margin: 0;
  padding: 5px;
  border: 0;
  border-radius: var(--ui-dm-radius);
  background: var(--ui-dm-surface);
  box-shadow: var(--ui-dm-shadow);
  color: var(--ui-dm-ink);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13.5px;
  line-height: 20px;
  font-weight: 400;
  text-align: start;
  overflow: visible;
  -webkit-font-smoothing: antialiased;
  transform-origin: top left;
  animation: ui-dm-in 220ms var(--ui-dm-ease) both;
}
.ui-dm__panel::backdrop { display: none; }
.ui-dm__panel[data-align="end"] { transform-origin: top right; }
.ui-dm__panel[data-side="top"] { transform-origin: bottom left; animation-name: ui-dm-in-up; }
.ui-dm__panel[data-side="top"][data-align="end"] { transform-origin: bottom right; }
.ui-dm__panel[data-side="right"] { transform-origin: top left; animation-name: ui-dm-in-side; animation-duration: 160ms; }
.ui-dm__panel[data-side="left"] { transform-origin: top right; animation-name: ui-dm-in-side; animation-duration: 160ms; }

.ui-dm__title { display: block; flex: none; padding: 7px 10px 5px; font-size: 12px; line-height: 16px; font-weight: 500; color: var(--ui-dm-icon); }

/* The rows; a long menu scrolls inside the card */
.ui-dm__list {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-content: start;
  gap: 1px;
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
}
.ui-dm__list:focus { outline: none; }

/* One soft highlight that glides between the rows */
.ui-dm__glow {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  border-radius: var(--ui-dm-row-radius);
  background: var(--ui-dm-glow);
  pointer-events: none;
  transition: transform 180ms var(--ui-dm-ease), height 180ms var(--ui-dm-ease), background-color 120ms ease;
}
.ui-dm__glow[data-danger] { background: var(--ui-dm-danger-glow); }

.ui-dm__item {
  position: relative;
  display: flex;
  align-items: center;
  gap: 9px;
  box-sizing: border-box;
  min-width: 0;
  min-height: 34px;
  padding: 0 10px;
  border-radius: var(--ui-dm-row-radius);
  color: var(--ui-dm-text);
  white-space: nowrap;
  cursor: pointer;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition: color 120ms ease;
}
.ui-dm__item[data-rich] { min-height: 46px; padding: 7px 10px; }
.ui-dm__item:focus { outline: none; color: var(--ui-dm-ink); }
.ui-dm__item:focus-visible { outline: 2px solid var(--ui-dm-focus); outline-offset: -2px; }
/* The item whose submenu is open keeps a highlight while the focus is in the submenu */
.ui-dm__item[data-open] { color: var(--ui-dm-ink); }
.ui-dm__item[data-open]:not(:focus) { background: var(--ui-dm-glow); }
.ui-dm__item[aria-checked="true"] { color: var(--ui-dm-ink); font-weight: 500; }
.ui-dm__item[data-danger], .ui-dm__item[data-danger]:focus { color: var(--ui-dm-danger); }
.ui-dm__item[aria-disabled="true"] { color: var(--ui-dm-faint); cursor: default; }

.ui-dm__icon { display: grid; flex: none; place-items: center; width: 16px; height: 16px; color: var(--ui-dm-icon); transition: color 120ms ease; }
.ui-dm__icon > svg { display: block; width: 16px; height: 16px; }
.ui-dm__icon[data-logo] > svg, .ui-dm__icon[data-logo] > img { width: 14px; height: 14px; }
.ui-dm__item:focus .ui-dm__icon:not([data-logo]), .ui-dm__item[data-open] .ui-dm__icon:not([data-logo]) { color: var(--ui-dm-ink); }
.ui-dm__item[data-danger] .ui-dm__icon { color: var(--ui-dm-danger); }
.ui-dm__item[aria-disabled="true"] .ui-dm__icon { opacity: 0.5; color: var(--ui-dm-icon); }

/* Long names stay on one line – the full name on hover */
.ui-dm__label { display: grid; flex: 1; gap: 1px; min-width: 0; }
.ui-dm__text, .ui-dm__desc { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.ui-dm__desc { font-size: 12.5px; line-height: 17px; font-weight: 400; color: var(--ui-dm-icon); }

.ui-dm__kbd { flex: none; padding-left: 16px; font: inherit; font-size: 12px; font-weight: 400; letter-spacing: 0.04em; color: var(--ui-dm-faint); }
.ui-dm__more, .ui-dm__check { display: grid; flex: none; place-items: center; width: 14px; height: 14px; }
.ui-dm__more { color: var(--ui-dm-faint); }
.ui-dm__check { color: var(--ui-dm-ink); }
.ui-dm__more > svg, .ui-dm__check > svg { display: block; width: 14px; height: 14px; }
.ui-dm__tick { stroke-dasharray: 1; animation: ui-dm-draw 280ms 40ms var(--ui-dm-ease) both; }

.ui-dm__sep { display: block; height: 1px; margin: 5px 4px; background: var(--ui-dm-line); }
.ui-dm__empty { display: block; padding: 6px 8px; color: var(--ui-dm-faint); }

@keyframes ui-dm-in { from { opacity: 0; transform: scale(0.96) translateY(-4px); } }
@keyframes ui-dm-in-up { from { opacity: 0; transform: scale(0.96) translateY(4px); } }
@keyframes ui-dm-in-side { from { opacity: 0; transform: scale(0.98); } }
@keyframes ui-dm-draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }

/* Touch screens: rows a finger can hit */
@media (pointer: coarse) {
  .ui-dm__item { min-height: 40px; }
  .ui-dm__item[data-rich] { min-height: 48px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-dm__panel, .ui-dm__tick { animation-duration: 1ms; }
  .ui-dm__glow, .ui-dm__item, .ui-dm__icon { transition-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-dm {
  --ui-dm-surface: var(--aui-overlay, var(--aui-surface, #19191b));
  --ui-dm-ink: var(--aui-ink, #ededed);
  --ui-dm-text: var(--aui-ink, #e4e4e7);
  --ui-dm-icon: var(--aui-muted, #8b8b92);
  --ui-dm-faint: var(--aui-placeholder, #5c5c63);
  --ui-dm-line: var(--aui-border, #2a2a2e);
  --ui-dm-glow: #26262a;
  --ui-dm-danger: var(--aui-danger, #ff8a7a);
  --ui-dm-danger-glow: color-mix(in srgb, var(--aui-red, #ff6b5f) 14%, transparent);
  --ui-dm-shadow: var(--aui-shadow-popover, 0 0 0 1px rgba(255, 255, 255, 0.06), 0 18px 40px -12px rgba(0, 0, 0, 0.6));
  --ui-dm-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  color-scheme: dark;
}
`;Z("p",Object.freeze(Object.defineProperty({__proto__:null,DropdownMenu:Pr},Symbol.toStringTag,{value:"Module"})))})}}));
