System.register(["./runtime.js"],(function(ne,La){"use strict";var o,e;return{setters:[ke=>{o=ke.r,e=ke.j}],execute:(function(){function ke({label:t,description:r,placement:n="start",size:i="md",className:s,id:g,disabled:f,ref:j,"aria-describedby":m,...k}){const d=o.useId(),u=g??`${d}-input`,_=`${d}-desc`;return e.jsxs("div",{className:["ui-swc",s].filter(Boolean).join(" "),"data-placement":n==="end"?"end":"start","data-size":i==="sm"?"sm":"md","data-disabled":f||void 0,children:[e.jsx("style",{href:"ui-switch-clean",precedence:"default",children:pt}),e.jsxs("label",{className:"ui-swc__row",htmlFor:u,children:[e.jsxs("span",{className:"ui-swc__control",children:[e.jsx("input",{...k,ref:j,id:u,type:"checkbox",role:"switch",className:"ui-swc__input",disabled:f,"aria-describedby":[m,r?_:null].filter(Boolean).join(" ")||void 0}),e.jsx("span",{className:"ui-swc__track","aria-hidden":"true",children:e.jsx("span",{className:"ui-swc__thumb"})})]}),(t!=null||r!=null)&&e.jsxs("span",{className:"ui-swc__text",children:[t!=null&&e.jsx("span",{className:"ui-swc__label",children:t}),r!=null&&e.jsx("span",{className:"ui-swc__desc",id:_,children:r})]})]})]})}const pt=`
/* Colors and motion as variables – override them on .ui-swc (see Theming in the docs) */
.ui-swc {
  --ui-swc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-swc-subtle: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-swc-off: rgba(0, 0, 0, 0.12);
  --ui-swc-off-hover: rgba(0, 0, 0, 0.18);
  --ui-swc-on: var(--aui-primary, rgba(0, 0, 0, 0.88));
  --ui-swc-on-hover: rgba(0, 0, 0, 0.78);
  --ui-swc-thumb: #ffffff;
  --ui-swc-thumb-shadow: 0 1px 2px rgba(0, 0, 0, 0.18), 0 0 0 0.5px rgba(0, 0, 0, 0.04);
  --ui-swc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-swc-ease: cubic-bezier(0.22, 1, 0.36, 1);

  /* The track: --w × --h, the thumb --h minus 4px */
  --w: 32px;
  --h: 20px;

  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-swc-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-swc[data-size="sm"] { --w: 26px; --h: 16px; }

.ui-swc__row { display: flex; align-items: flex-start; gap: 10px; min-width: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; }
/* At the end: the text first, the switch on the far right */
.ui-swc[data-placement="end"] .ui-swc__row { flex-direction: row-reverse; justify-content: space-between; gap: 16px; }
.ui-swc[data-disabled] .ui-swc__row { cursor: not-allowed; opacity: 0.5; }

/* The switch sits on the first line of the label, centered on it */
.ui-swc__control { position: relative; display: grid; flex: none; place-items: center; height: max(var(--h), 20px); }
.ui-swc__input { position: absolute; inset: -6px; width: calc(100% + 12px); height: calc(100% + 12px); margin: 0; opacity: 0; cursor: inherit; }
.ui-swc__track {
  position: relative;
  display: block;
  width: var(--w);
  height: var(--h);
  border-radius: 999px;
  background: var(--ui-swc-off);
  pointer-events: none;
  transition: background-color 200ms ease;
}
.ui-swc__thumb {
  position: absolute;
  top: 2px;
  left: 2px;
  width: calc(var(--h) - 4px);
  height: calc(var(--h) - 4px);
  border-radius: 999px;
  background: var(--ui-swc-thumb);
  box-shadow: var(--ui-swc-thumb-shadow);
  transition: transform 260ms var(--ui-swc-ease), width 160ms var(--ui-swc-ease);
}
.ui-swc__row:hover .ui-swc__input:not(:disabled):not(:checked) + .ui-swc__track { background: var(--ui-swc-off-hover); }
.ui-swc__input:checked + .ui-swc__track { background: var(--ui-swc-on); }
.ui-swc__row:hover .ui-swc__input:not(:disabled):checked + .ui-swc__track { background: var(--ui-swc-on-hover); }
.ui-swc__input:checked + .ui-swc__track .ui-swc__thumb { transform: translateX(calc(var(--w) - var(--h))); }
/* Pressed: the thumb stretches toward where it's going */
.ui-swc__input:active:not(:disabled) + .ui-swc__track .ui-swc__thumb { width: calc(var(--h) + 1px); }
.ui-swc__input:active:not(:disabled):checked + .ui-swc__track .ui-swc__thumb { transform: translateX(calc(var(--w) - var(--h) - 5px)); }
.ui-swc__input:focus-visible + .ui-swc__track { outline: 2px solid var(--ui-swc-focus); outline-offset: 2px; }

.ui-swc__text { display: grid; flex: 1; min-width: 0; }
.ui-swc__label { color: var(--ui-swc-ink); overflow-wrap: anywhere; }
.ui-swc__desc { font-size: 12px; line-height: 16px; color: var(--ui-swc-subtle); overflow-wrap: anywhere; }

/* Touch screens: a bigger switch and 15px text */
@media (pointer: coarse) {
  .ui-swc { --w: 40px; --h: 24px; font-size: 15px; line-height: 22px; }
  .ui-swc[data-size="sm"] { --w: 34px; --h: 20px; }
  .ui-swc__control { height: max(var(--h), 22px); }
}

@media (prefers-reduced-motion: reduce) {
  .ui-swc__track, .ui-swc__thumb { transition-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-swc {
  --ui-swc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-swc-subtle: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-swc-off: rgba(255, 255, 255, 0.16);
  --ui-swc-off-hover: rgba(255, 255, 255, 0.22);
  --ui-swc-on: var(--aui-primary, rgba(255, 255, 255, 0.9));
  --ui-swc-on-hover: rgba(255, 255, 255, 0.8);
  --ui-swc-thumb: #ffffff;
  --ui-swc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
:where(.dark, [data-theme="dark"]) .ui-swc__input:checked + .ui-swc__track .ui-swc__thumb { background: #161618; box-shadow: none; }
`;ne("s",Object.freeze(Object.defineProperty({__proto__:null,Switch:ke},Symbol.toStringTag,{value:"Module"})));function ft({label:t,description:r,placement:n="start",size:i="md",className:s,id:g,disabled:f,ref:j,"aria-describedby":m,...k}){const d=o.useId(),u=g??`${d}-input`,_=`${d}-desc`;return e.jsxs("div",{className:["ui-sw",s].filter(Boolean).join(" "),"data-placement":n==="end"?"end":"start","data-size":i==="sm"?"sm":"md","data-disabled":f||void 0,children:[e.jsx("style",{href:"ui-switch",precedence:"default",children:ht}),e.jsxs("label",{className:"ui-sw__row",htmlFor:u,children:[e.jsxs("span",{className:"ui-sw__control",children:[e.jsx("input",{...k,ref:j,id:u,type:"checkbox",role:"switch",className:"ui-sw__input",disabled:f,"aria-describedby":[m,r?_:null].filter(Boolean).join(" ")||void 0}),e.jsx("span",{className:"ui-sw__track","aria-hidden":"true",children:e.jsx("span",{className:"ui-sw__thumb"})})]}),(t!=null||r!=null)&&e.jsxs("span",{className:"ui-sw__text",children:[t!=null&&e.jsx("span",{className:"ui-sw__label",children:t}),r!=null&&e.jsx("span",{className:"ui-sw__desc",id:_,children:r})]})]})]})}const ht=`
/* Colors and motion as variables – override them on .ui-sw (see Theming in the docs) */
.ui-sw {
  --ui-sw-ink: var(--aui-ink, #171717);
  --ui-sw-subtle: var(--aui-muted, #8f8f8f);
  --ui-sw-off: #e2e2e2;
  --ui-sw-off-hover: #d4d4d8;
  --ui-sw-on: var(--aui-primary, #171717);
  --ui-sw-on-hover: #2e2e2e;
  --ui-sw-thumb: #ffffff;
  --ui-sw-thumb-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
  --ui-sw-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-sw-ease: cubic-bezier(0.22, 1, 0.36, 1);

  /* The track: --w × --h, the thumb --h minus 4px */
  --w: 32px;
  --h: 20px;

  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13.5px;
  line-height: 20px;
  color: var(--ui-sw-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-sw[data-size="sm"] { --w: 26px; --h: 16px; }

.ui-sw__row { display: flex; align-items: flex-start; gap: 10px; min-width: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; }
/* At the end: the text first, the switch on the far right */
.ui-sw[data-placement="end"] .ui-sw__row { flex-direction: row-reverse; justify-content: space-between; gap: 16px; }
.ui-sw[data-disabled] .ui-sw__row { cursor: not-allowed; opacity: 0.5; }

/* The switch sits on the first line of the label, centered on it */
.ui-sw__control { position: relative; display: grid; flex: none; place-items: center; height: max(var(--h), 20px); }
.ui-sw__input { position: absolute; inset: -6px; width: calc(100% + 12px); height: calc(100% + 12px); margin: 0; opacity: 0; cursor: inherit; }
.ui-sw__track {
  position: relative;
  display: block;
  width: var(--w);
  height: var(--h);
  border-radius: 999px;
  background: var(--ui-sw-off);
  pointer-events: none;
  transition: background-color 200ms ease;
}
.ui-sw__thumb {
  position: absolute;
  top: 2px;
  left: 2px;
  width: calc(var(--h) - 4px);
  height: calc(var(--h) - 4px);
  border-radius: 999px;
  background: var(--ui-sw-thumb);
  box-shadow: var(--ui-sw-thumb-shadow);
  transition: transform 260ms var(--ui-sw-ease), width 160ms var(--ui-sw-ease);
}
.ui-sw__row:hover .ui-sw__input:not(:disabled):not(:checked) + .ui-sw__track { background: var(--ui-sw-off-hover); }
.ui-sw__input:checked + .ui-sw__track { background: var(--ui-sw-on); }
.ui-sw__row:hover .ui-sw__input:not(:disabled):checked + .ui-sw__track { background: var(--ui-sw-on-hover); }
.ui-sw__input:checked + .ui-sw__track .ui-sw__thumb { transform: translateX(calc(var(--w) - var(--h))); }
/* Pressed: the thumb stretches toward where it's going */
.ui-sw__input:active:not(:disabled) + .ui-sw__track .ui-sw__thumb { width: calc(var(--h) + 1px); }
.ui-sw__input:active:not(:disabled):checked + .ui-sw__track .ui-sw__thumb { transform: translateX(calc(var(--w) - var(--h) - 5px)); }
.ui-sw__input:focus-visible + .ui-sw__track { outline: 2px solid var(--ui-sw-focus); outline-offset: 2px; }

.ui-sw__text { display: grid; flex: 1; min-width: 0; }
.ui-sw__label { color: var(--ui-sw-ink); overflow-wrap: anywhere; }
.ui-sw__desc { font-size: 12.5px; line-height: 17px; color: var(--ui-sw-subtle); overflow-wrap: anywhere; }

/* Touch screens: a bigger switch and 15px text */
@media (pointer: coarse) {
  .ui-sw { --w: 40px; --h: 24px; font-size: 15px; line-height: 22px; }
  .ui-sw[data-size="sm"] { --w: 34px; --h: 20px; }
  .ui-sw__control { height: max(var(--h), 22px); }
}

@media (prefers-reduced-motion: reduce) {
  .ui-sw__track, .ui-sw__thumb { transition-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-sw {
  --ui-sw-ink: var(--aui-ink, #ededed);
  --ui-sw-subtle: var(--aui-muted, #8b8b92);
  --ui-sw-off: #3a3a3f;
  --ui-sw-off-hover: #46464c;
  --ui-sw-on: var(--aui-primary, #ededed);
  --ui-sw-on-hover: #d4d4d8;
  --ui-sw-thumb: #ffffff;
  --ui-sw-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
:where(.dark, [data-theme="dark"]) .ui-sw__input:checked + .ui-sw__track .ui-sw__thumb { background: #161618; box-shadow: none; }
`;ne("_",Object.freeze(Object.defineProperty({__proto__:null,Switch:ft},Symbol.toStringTag,{value:"Module"})));function gt({value:t,defaultValue:r=[],onChange:n,label:i,hint:s,error:g,optional:f=!1,placeholder:j="Add…",validate:m,normalize:k=C=>C.trim(),splitOnSpace:d=!1,max:u,avatar:_=!1,disabled:w=!1,name:S,id:B,className:E,"aria-label":V,ref:H}){const C=o.useId(),A=B??`${C}-input`,M=`${C}-label`,y=`${C}-message`,l=`${C}-live`,[h,D]=o.useState(r),b=t??h,[N,F]=o.useState(""),[T,re]=o.useState(""),[J,P]=o.useState(!1),[Q,q]=o.useState(null),[O,ee]=o.useState(""),G=o.useRef(null),R=o.useRef(null),te=u!=null&&b.length>=u,W=g!=null&&typeof g!="boolean"&&g!==""?g:T||null,ae=!!g||!!T,X=W??(s!=null&&typeof s!="boolean"&&s!==""?s:null),K=d?/[\s,;]+/:/[,;\n]+/,$=c=>{t===void 0&&D(c),n?.(c)},p=(c,z="")=>{const I=c.split(K).map(k).filter(Boolean);if(!I.length){F(z);return}const U=[],de=[];let ue="";for(const ie of I){const pe=m?m(ie):!0;pe!==!0?(de.push(ie),ue||=pe):b.includes(ie)||U.includes(ie)?q({tag:ie,n:Date.now()}):u!=null&&b.length+U.length>=u?(de.push(ie),ue||=`Up to ${u} at a time.`):U.push(ie)}U.length&&($([...b,...U]),ee(U.length===1?`${U[0]} added`:`${U.length} added`)),F([de.join(d?" ":", "),z].filter(Boolean).join(d?" ":", ")),re(ue)},L=(c,z=!0)=>{$(b.filter(I=>I!==c)),ee(`${c} removed`),z&&G.current?.focus()},v=()=>[...R.current?.querySelectorAll(".ui-tagc__chip")??[]],Z=c=>{if(c.nativeEvent.isComposing)return;const z=c.key===","||c.key===";"||d&&c.key===" ";if((c.key==="Enter"||c.key==="Tab"||z)&&N.trim()){c.preventDefault(),p(N);return}if(z){c.preventDefault();return}if(c.key==="Backspace"&&!N&&b.length){c.preventDefault(),J?(L(b[b.length-1]),P(!1)):P(!0);return}if(c.key==="ArrowLeft"&&c.currentTarget.selectionStart===0&&b.length){c.preventDefault(),v().at(-1)?.focus();return}c.key==="Escape"&&N&&(c.preventDefault(),F(""),re("")),P(!1)},le=(c,z)=>{const I=v();if(c.key==="ArrowLeft")c.preventDefault(),I[Math.max(0,z-1)]?.focus();else if(c.key==="ArrowRight")c.preventDefault(),z+1<I.length?I[z+1].focus():G.current?.focus();else if(c.key==="Backspace"||c.key==="Delete"){c.preventDefault();const U=I[z+1]??null;L(b[z],!1),window.setTimeout(()=>U&&U.isConnected?U.focus():G.current?.focus())}},oe=c=>{const z=c.clipboardData.getData("text");K.test(z.trim())&&(c.preventDefault(),p(N+(N?d?" ":",":"")+z))};return e.jsxs("div",{className:["ui-tagc",E].filter(Boolean).join(" "),"data-invalid":ae||void 0,"data-disabled":w||void 0,children:[e.jsx("style",{href:"ui-tag-input-clean",precedence:"default",children:xt}),i!=null&&e.jsxs("div",{className:"ui-tagc__head",children:[e.jsx("label",{className:"ui-tagc__label",id:M,htmlFor:A,children:i}),f&&e.jsx("span",{className:"ui-tagc__optional",children:"Optional"})]}),e.jsxs("div",{ref:R,className:"ui-tagc__box",onPointerDown:c=>{c.target===c.currentTarget&&(c.preventDefault(),G.current?.focus())},children:[b.map((c,z)=>e.jsxs("span",{className:"ui-tagc__chip",tabIndex:-1,title:c,"data-armed":J&&z===b.length-1||void 0,"data-flash":Q?.tag===c?Q.n:void 0,onKeyDown:I=>le(I,z),onAnimationEnd:I=>I.animationName==="ui-tagc-flash"&&q(null),children:[_&&e.jsx("span",{className:"ui-tagc__avatar","aria-hidden":"true",children:(Array.from(c)[0]??"").toUpperCase()}),e.jsx("span",{className:"ui-tagc__text",children:c}),!w&&e.jsx("button",{type:"button",className:"ui-tagc__remove",tabIndex:-1,"aria-label":`Remove ${c}`,onPointerDown:I=>I.preventDefault(),onClick:()=>L(c),children:e.jsx("svg",{viewBox:"0 0 12 12",width:"10",height:"10","aria-hidden":"true",children:e.jsx("path",{d:"M3 3l6 6M9 3l-6 6"})})})]},c)),e.jsx("input",{ref:c=>{G.current=c,typeof H=="function"?H(c):H&&(H.current=c)},id:A,className:"ui-tagc__input",value:N,placeholder:te?"":b.length?"Add more…":j,disabled:w||te,dir:"auto",autoComplete:"off",spellCheck:!1,"aria-label":V,"aria-invalid":ae||void 0,"aria-describedby":[X?y:null,l].filter(Boolean).join(" "),onChange:c=>{const z=c.target.value;P(!1),T&&re("");const I=z.split(K);I.length>1?p(I.slice(0,-1).join(","),I[I.length-1]):F(z)},onKeyDown:Z,onPaste:oe,onBlur:()=>{P(!1),N.trim()&&p(N)}})]}),S&&b.map(c=>e.jsx("input",{type:"hidden",name:S,value:c},c)),(X||u!=null)&&e.jsxs("div",{className:"ui-tagc__foot",children:[X&&e.jsx("p",{className:"ui-tagc__message",id:y,"aria-live":W?"polite":void 0,children:X},W?"error":"hint"),u!=null&&e.jsxs("span",{className:"ui-tagc__count","data-full":te||void 0,children:[b.length,"/",u]})]}),e.jsx("span",{className:"ui-tagc__sr",id:l,role:"status",children:O})]})}const xt=`
/* Colors and motion as variables – override them on .ui-tagc (see Theming in the docs) */
.ui-tagc {
  --ui-tagc-title: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-tagc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-tagc-muted: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-tagc-subtle: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-tagc-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.3));
  --ui-tagc-surface: var(--aui-surface, #ffffff);
  --ui-tagc-chip: rgba(0, 0, 0, 0.045);
  --ui-tagc-chip-edge: rgba(0, 0, 0, 0.06);
  --ui-tagc-chip-armed: rgba(0, 0, 0, 0.1);
  --ui-tagc-avatar: rgba(0, 0, 0, 0.08);
  --ui-tagc-flash: rgba(0, 96, 226, 0.14);
  --ui-tagc-shadow: 0 0 0 0.5px var(--aui-border, rgba(0, 0, 0, 0.08)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-tagc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.13)), 0 1px 1px -1px rgba(0, 0, 0, 0.12), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  --ui-tagc-shadow-focus: 0 0 0 1px var(--aui-border-strong, rgba(0, 0, 0, 0.28)), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  --ui-tagc-danger: var(--aui-danger, #c4320a);
  --ui-tagc-danger-edge: color-mix(in srgb, var(--aui-red, #f04438) 55%, transparent);
  --ui-tagc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-tagc-ease: cubic-bezier(0.22, 1, 0.36, 1);

  --fs: 13px;

  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-tagc-ink);
  -webkit-font-smoothing: antialiased;
}
@media (pointer: coarse) {
  .ui-tagc { --fs: 16px; }
}

.ui-tagc__head { display: flex; align-items: baseline; gap: 6px; min-width: 0; }
.ui-tagc__label { min-width: 0; font-weight: 500; color: var(--ui-tagc-title); overflow-wrap: anywhere; cursor: default; }
.ui-tagc__optional { flex: none; font-size: 12px; line-height: 16px; color: var(--ui-tagc-subtle); }

/* The box: the Text Field's look; chips wrap onto new lines and it grows with them */
.ui-tagc__box {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
  box-sizing: border-box;
  min-height: 32px;
  min-width: 0;
  max-height: 156px;
  padding: 3px 4px;
  border-radius: var(--aui-radius, 7px);
  background: var(--ui-tagc-surface);
  box-shadow: var(--ui-tagc-shadow);
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
  cursor: text;
  transition: box-shadow 140ms ease;
}
.ui-tagc__box:hover { box-shadow: var(--ui-tagc-shadow-hover); }
.ui-tagc__box:focus-within { box-shadow: var(--ui-tagc-shadow-focus); }
.ui-tagc[data-invalid] .ui-tagc__box { box-shadow: 0 0 0 1px var(--ui-tagc-danger-edge), 0 1px 2px 0 rgba(0, 0, 0, 0.05); }
.ui-tagc[data-disabled] { opacity: 0.55; }
.ui-tagc[data-disabled] .ui-tagc__box { cursor: not-allowed; }

/* A chip: a soft gray pill with the text and a small × */
.ui-tagc__chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  max-width: 100%;
  height: 24px;
  box-sizing: border-box;
  padding: 0 3px 0 8px;
  border-radius: 5px;
  background: var(--ui-tagc-chip);
  box-shadow: inset 0 0 0 0.5px var(--ui-tagc-chip-edge);
  font-size: 12.5px;
  color: var(--ui-tagc-ink);
  outline: none;
  animation: ui-tagc-in 220ms var(--ui-tagc-ease) both;
  transition: background-color 140ms ease;
}
.ui-tagc__chip:has(.ui-tagc__avatar) { padding-left: 3px; }
.ui-tagc__chip:focus-visible { outline: 2px solid var(--ui-tagc-focus); outline-offset: 2px; }
.ui-tagc__chip[data-armed] { background: var(--ui-tagc-chip-armed); }
.ui-tagc__chip[data-flash] { animation: ui-tagc-flash 700ms ease; }
.ui-tagc__avatar { display: grid; flex: none; place-items: center; width: 18px; height: 18px; border-radius: 50%; background: var(--ui-tagc-avatar); font-size: 10px; font-weight: 500; color: var(--ui-tagc-muted); }
.ui-tagc__text { min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.ui-tagc__remove {
  position: relative;
  display: grid;
  flex: none;
  place-items: center;
  width: 18px;
  height: 18px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 4px;
  background: transparent;
  color: var(--ui-tagc-subtle);
  cursor: pointer;
  transition: background-color 140ms ease, color 140ms ease;
}
.ui-tagc__remove::before { content: ""; position: absolute; inset: -4px; }
.ui-tagc__remove:hover { background: var(--ui-tagc-chip-armed); color: var(--ui-tagc-ink); }
.ui-tagc__remove svg { display: block; fill: none; stroke: currentColor; stroke-width: 1.5; stroke-linecap: round; }

.ui-tagc__input {
  flex: 1 0 80px;
  min-width: 80px;
  height: 24px;
  margin: 0;
  padding: 0 6px;
  border: 0;
  outline: 0;
  background: transparent;
  font: inherit;
  font-size: var(--fs);
  color: var(--ui-tagc-ink);
}
.ui-tagc__input::placeholder { color: var(--ui-tagc-faint); opacity: 1; }
.ui-tagc__input:disabled { cursor: not-allowed; }

.ui-tagc__foot { display: flex; align-items: flex-start; gap: 12px; min-width: 0; }
.ui-tagc__message { flex: 1; min-width: 0; margin: 0; font-size: 12px; line-height: 16px; color: var(--ui-tagc-subtle); overflow-wrap: anywhere; animation: ui-tagc-message 260ms var(--ui-tagc-ease); }
.ui-tagc[data-invalid] .ui-tagc__message { color: var(--ui-tagc-danger); }
.ui-tagc__count { flex: none; margin-left: auto; font-size: 12px; line-height: 16px; font-variant-numeric: tabular-nums; color: var(--ui-tagc-faint); }
.ui-tagc__count[data-full] { color: var(--ui-tagc-muted); }
.ui-tagc__sr { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }

/* Touch screens: taller chips and a bigger × */
@media (pointer: coarse) {
  .ui-tagc__box { min-height: 40px; }
  .ui-tagc__chip { height: 30px; font-size: 14px; }
  .ui-tagc__remove { width: 24px; height: 24px; }
  .ui-tagc__input { height: 30px; }
}

@keyframes ui-tagc-in {
  from { opacity: 0; transform: scale(0.85); filter: blur(2px); }
}
@keyframes ui-tagc-flash {
  20%, 60% { background: var(--ui-tagc-flash); }
}
@keyframes ui-tagc-message {
  from { opacity: 0; transform: translateY(-3px); filter: blur(2px); }
}

@media (prefers-reduced-motion: reduce) {
  .ui-tagc * { animation-duration: 1ms !important; transition-duration: 1ms !important; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tagc {
  --ui-tagc-title: var(--aui-ink, rgba(255, 255, 255, 0.92));
  --ui-tagc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-tagc-muted: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-tagc-subtle: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-tagc-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.3));
  --ui-tagc-surface: var(--aui-surface, #1c1c1e);
  --ui-tagc-chip: rgba(255, 255, 255, 0.07);
  --ui-tagc-chip-edge: rgba(255, 255, 255, 0.08);
  --ui-tagc-chip-armed: rgba(255, 255, 255, 0.14);
  --ui-tagc-avatar: rgba(255, 255, 255, 0.12);
  --ui-tagc-flash: rgba(77, 141, 255, 0.28);
  --ui-tagc-shadow: 0 0 0 0.5px var(--aui-border, rgba(255, 255, 255, 0.14)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-tagc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.2)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-tagc-shadow-focus: 0 0 0 1px var(--aui-border-strong, rgba(255, 255, 255, 0.3)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-tagc-danger: var(--aui-danger, #ff8a7a);
  --ui-tagc-danger-edge: color-mix(in srgb, var(--aui-red, #ff6b5f) 50%, transparent);
  --ui-tagc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;ne("t",Object.freeze(Object.defineProperty({__proto__:null,TagInput:gt},Symbol.toStringTag,{value:"Module"})));function mt({value:t,defaultValue:r=[],onChange:n,label:i,hint:s,error:g,optional:f=!1,placeholder:j="Add…",validate:m,normalize:k=C=>C.trim(),splitOnSpace:d=!1,max:u,avatar:_=!1,disabled:w=!1,name:S,id:B,className:E,"aria-label":V,ref:H}){const C=o.useId(),A=B??`${C}-input`,M=`${C}-label`,y=`${C}-message`,l=`${C}-live`,[h,D]=o.useState(r),b=t??h,[N,F]=o.useState(""),[T,re]=o.useState(""),[J,P]=o.useState(!1),[Q,q]=o.useState(null),[O,ee]=o.useState(""),G=o.useRef(null),R=o.useRef(null),te=u!=null&&b.length>=u,W=g!=null&&typeof g!="boolean"&&g!==""?g:T||null,ae=!!g||!!T,X=W??(s!=null&&typeof s!="boolean"&&s!==""?s:null),K=d?/[\s,;]+/:/[,;\n]+/,$=c=>{t===void 0&&D(c),n?.(c)},p=(c,z="")=>{const I=c.split(K).map(k).filter(Boolean);if(!I.length){F(z);return}const U=[],de=[];let ue="";for(const ie of I){const pe=m?m(ie):!0;pe!==!0?(de.push(ie),ue||=pe):b.includes(ie)||U.includes(ie)?q({tag:ie,n:Date.now()}):u!=null&&b.length+U.length>=u?(de.push(ie),ue||=`Up to ${u} at a time.`):U.push(ie)}U.length&&($([...b,...U]),ee(U.length===1?`${U[0]} added`:`${U.length} added`)),F([de.join(d?" ":", "),z].filter(Boolean).join(d?" ":", ")),re(ue)},L=(c,z=!0)=>{$(b.filter(I=>I!==c)),ee(`${c} removed`),z&&G.current?.focus()},v=()=>[...R.current?.querySelectorAll(".ui-tag__chip")??[]],Z=c=>{if(c.nativeEvent.isComposing)return;const z=c.key===","||c.key===";"||d&&c.key===" ";if((c.key==="Enter"||c.key==="Tab"||z)&&N.trim()){c.preventDefault(),p(N);return}if(z){c.preventDefault();return}if(c.key==="Backspace"&&!N&&b.length){c.preventDefault(),J?(L(b[b.length-1]),P(!1)):P(!0);return}if(c.key==="ArrowLeft"&&c.currentTarget.selectionStart===0&&b.length){c.preventDefault(),v().at(-1)?.focus();return}c.key==="Escape"&&N&&(c.preventDefault(),F(""),re("")),P(!1)},le=(c,z)=>{const I=v();if(c.key==="ArrowLeft")c.preventDefault(),I[Math.max(0,z-1)]?.focus();else if(c.key==="ArrowRight")c.preventDefault(),z+1<I.length?I[z+1].focus():G.current?.focus();else if(c.key==="Backspace"||c.key==="Delete"){c.preventDefault();const U=I[z+1]??null;L(b[z],!1),window.setTimeout(()=>U&&U.isConnected?U.focus():G.current?.focus())}},oe=c=>{const z=c.clipboardData.getData("text");K.test(z.trim())&&(c.preventDefault(),p(N+(N?d?" ":",":"")+z))};return e.jsxs("div",{className:["ui-tag",E].filter(Boolean).join(" "),"data-invalid":ae||void 0,"data-disabled":w||void 0,children:[e.jsx("style",{href:"ui-tag-input",precedence:"default",children:vt}),i!=null&&e.jsxs("div",{className:"ui-tag__head",children:[e.jsx("label",{className:"ui-tag__label",id:M,htmlFor:A,children:i}),f&&e.jsx("span",{className:"ui-tag__optional",children:"Optional"})]}),e.jsxs("div",{ref:R,className:"ui-tag__box",onPointerDown:c=>{c.target===c.currentTarget&&(c.preventDefault(),G.current?.focus())},children:[b.map((c,z)=>e.jsxs("span",{className:"ui-tag__chip",tabIndex:-1,title:c,"data-armed":J&&z===b.length-1||void 0,"data-flash":Q?.tag===c?Q.n:void 0,onKeyDown:I=>le(I,z),onAnimationEnd:I=>I.animationName==="ui-tag-flash"&&q(null),children:[_&&e.jsx("span",{className:"ui-tag__avatar","aria-hidden":"true",children:(Array.from(c)[0]??"").toUpperCase()}),e.jsx("span",{className:"ui-tag__text",children:c}),!w&&e.jsx("button",{type:"button",className:"ui-tag__remove",tabIndex:-1,"aria-label":`Remove ${c}`,onPointerDown:I=>I.preventDefault(),onClick:()=>L(c),children:e.jsx("svg",{viewBox:"0 0 12 12",width:"10",height:"10","aria-hidden":"true",children:e.jsx("path",{d:"M3 3l6 6M9 3l-6 6"})})})]},c)),e.jsx("input",{ref:c=>{G.current=c,typeof H=="function"?H(c):H&&(H.current=c)},id:A,className:"ui-tag__input",value:N,placeholder:te?"":b.length?"Add more…":j,disabled:w||te,dir:"auto",autoComplete:"off",spellCheck:!1,"aria-label":V,"aria-invalid":ae||void 0,"aria-describedby":[X?y:null,l].filter(Boolean).join(" "),onChange:c=>{const z=c.target.value;P(!1),T&&re("");const I=z.split(K);I.length>1?p(I.slice(0,-1).join(","),I[I.length-1]):F(z)},onKeyDown:Z,onPaste:oe,onBlur:()=>{P(!1),N.trim()&&p(N)}})]}),S&&b.map(c=>e.jsx("input",{type:"hidden",name:S,value:c},c)),(X||u!=null)&&e.jsxs("div",{className:"ui-tag__foot",children:[X&&e.jsx("p",{className:"ui-tag__message",id:y,"aria-live":W?"polite":void 0,children:X},W?"error":"hint"),u!=null&&e.jsxs("span",{className:"ui-tag__count","data-full":te||void 0,children:[b.length,"/",u]})]}),e.jsx("span",{className:"ui-tag__sr",id:l,role:"status",children:O})]})}const vt=`
/* Colors and motion as variables – override them on .ui-tag (see Theming in the docs) */
.ui-tag {
  --ui-tag-title: var(--aui-ink, #171717);
  --ui-tag-ink: var(--aui-ink, #171717);
  --ui-tag-muted: var(--aui-muted, #404040);
  --ui-tag-subtle: var(--aui-muted, #8f8f8f);
  --ui-tag-faint: var(--aui-placeholder, #b5b5b5);
  --ui-tag-surface: var(--aui-surface, #ffffff);
  --ui-tag-line: var(--aui-border, #e6e6e8);
  --ui-tag-edge: var(--aui-border-strong, #d4d4d8);
  --ui-tag-edge-focus: var(--aui-border-strong, #b4b4bb);
  --ui-tag-chip: #f4f4f5;
  --ui-tag-chip-edge: #e6e6e8;
  --ui-tag-chip-armed: #e4e4e7;
  --ui-tag-avatar: #e9e9ec;
  --ui-tag-flash: rgba(0, 96, 226, 0.14);
  --ui-tag-danger: var(--aui-danger, #c4320a);
  --ui-tag-danger-edge: #ff8a7a;
  --ui-tag-danger-wash: color-mix(in srgb, var(--aui-red, #f04438) 4%, transparent);
  --ui-tag-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-tag-ease: cubic-bezier(0.22, 1, 0.36, 1);

  --fs: 13.5px;

  display: flex;
  flex-direction: column;
  gap: 7px;
  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-tag-ink);
  -webkit-font-smoothing: antialiased;
}
@media (pointer: coarse) {
  .ui-tag { --fs: 16px; }
}

.ui-tag__head { display: flex; align-items: baseline; gap: 6px; min-width: 0; padding: 0 2px; }
.ui-tag__label { min-width: 0; font-size: 13px; font-weight: 500; color: var(--ui-tag-title); overflow-wrap: anywhere; cursor: default; }
.ui-tag__optional { flex: none; font-size: 12px; line-height: 16px; color: var(--ui-tag-subtle); }

/* The box: the Text Field's look; chips wrap onto new lines and it grows with them */
.ui-tag__box {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
  box-sizing: border-box;
  min-height: 36px;
  min-width: 0;
  max-height: 168px;
  padding: 5px 6px;
  border-radius: var(--aui-radius, 10px);
  background: var(--ui-tag-surface);
  box-shadow: 0 0 0 1px var(--ui-tag-line), 0 1px 2px rgba(0, 0, 0, 0.04);
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
  cursor: text;
  transition: box-shadow 140ms ease;
}
.ui-tag__box:hover { box-shadow: 0 0 0 1px var(--ui-tag-edge), 0 1px 2px rgba(0, 0, 0, 0.04); }
.ui-tag__box:focus-within { box-shadow: 0 0 0 1px var(--ui-tag-edge-focus), 0 1px 2px rgba(0, 0, 0, 0.04); }
.ui-tag[data-invalid] .ui-tag__box { background: var(--ui-tag-danger-wash); box-shadow: 0 0 0 1px var(--ui-tag-danger-edge), 0 1px 2px rgba(0, 0, 0, 0.04); }
.ui-tag[data-disabled] { opacity: 0.55; }
.ui-tag[data-disabled] .ui-tag__box { cursor: not-allowed; }

/* A chip: a soft gray pill with the text and a small × */
.ui-tag__chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  max-width: 100%;
  height: 24px;
  box-sizing: border-box;
  padding: 0 3px 0 8px;
  border-radius: 7px;
  background: var(--ui-tag-chip);
  box-shadow: inset 0 0 0 1px var(--ui-tag-chip-edge);
  font-size: 13px;
  color: var(--ui-tag-ink);
  outline: none;
  animation: ui-tag-in 220ms var(--ui-tag-ease) both;
  transition: background-color 140ms ease;
}
.ui-tag__chip:has(.ui-tag__avatar) { padding-left: 3px; }
.ui-tag__chip:focus-visible { outline: 2px solid var(--ui-tag-focus); outline-offset: 2px; }
.ui-tag__chip[data-armed] { background: var(--ui-tag-chip-armed); }
.ui-tag__chip[data-flash] { animation: ui-tag-flash 700ms ease; }
.ui-tag__avatar { display: grid; flex: none; place-items: center; width: 18px; height: 18px; border-radius: 50%; background: var(--ui-tag-avatar); font-size: 10px; font-weight: 500; color: var(--ui-tag-muted); }
.ui-tag__text { min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.ui-tag__remove {
  position: relative;
  display: grid;
  flex: none;
  place-items: center;
  width: 18px;
  height: 18px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 4px;
  background: transparent;
  color: var(--ui-tag-subtle);
  cursor: pointer;
  transition: background-color 140ms ease, color 140ms ease;
}
.ui-tag__remove::before { content: ""; position: absolute; inset: -4px; }
.ui-tag__remove:hover { background: var(--ui-tag-chip-armed); color: var(--ui-tag-ink); }
.ui-tag__remove svg { display: block; fill: none; stroke: currentColor; stroke-width: 1.5; stroke-linecap: round; }

.ui-tag__input {
  flex: 1 0 80px;
  min-width: 80px;
  height: 24px;
  margin: 0;
  padding: 0 6px;
  border: 0;
  outline: 0;
  background: transparent;
  font: inherit;
  font-size: var(--fs);
  color: var(--ui-tag-ink);
}
.ui-tag__input::placeholder { color: var(--ui-tag-faint); opacity: 1; }
.ui-tag__input:disabled { cursor: not-allowed; }

.ui-tag__foot { display: flex; align-items: flex-start; gap: 12px; min-width: 0; padding: 0 2px; }
.ui-tag__message { flex: 1; min-width: 0; margin: 0; font-size: 12.5px; line-height: 17px; color: var(--ui-tag-subtle); overflow-wrap: anywhere; animation: ui-tag-message 260ms var(--ui-tag-ease); }
.ui-tag[data-invalid] .ui-tag__message { color: var(--ui-tag-danger); }
.ui-tag__count { flex: none; margin-left: auto; font-size: 12px; line-height: 16px; font-variant-numeric: tabular-nums; color: var(--ui-tag-faint); }
.ui-tag__count[data-full] { color: var(--ui-tag-muted); }
.ui-tag__sr { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }

/* Touch screens: taller chips and a bigger × */
@media (pointer: coarse) {
  .ui-tag__box { min-height: 40px; }
  .ui-tag__chip { height: 30px; font-size: 14px; }
  .ui-tag__remove { width: 24px; height: 24px; }
  .ui-tag__input { height: 30px; }
}

@keyframes ui-tag-in {
  from { opacity: 0; transform: scale(0.85); filter: blur(2px); }
}
@keyframes ui-tag-flash {
  20%, 60% { background: var(--ui-tag-flash); }
}
@keyframes ui-tag-message {
  from { opacity: 0; transform: translateY(-3px); filter: blur(2px); }
}

@media (prefers-reduced-motion: reduce) {
  .ui-tag * { animation-duration: 1ms !important; transition-duration: 1ms !important; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tag {
  --ui-tag-title: var(--aui-ink, #ededed);
  --ui-tag-ink: var(--aui-ink, #ededed);
  --ui-tag-muted: var(--aui-muted, #c8c8cc);
  --ui-tag-subtle: var(--aui-muted, #8b8b92);
  --ui-tag-faint: var(--aui-placeholder, #5c5c63);
  --ui-tag-surface: var(--aui-surface, #19191b);
  --ui-tag-line: var(--aui-border, #2a2a2e);
  --ui-tag-edge: var(--aui-border-strong, #3a3a40);
  --ui-tag-edge-focus: var(--aui-border-strong, #4e4e55);
  --ui-tag-chip: #232326;
  --ui-tag-chip-edge: #2f2f34;
  --ui-tag-chip-armed: #303035;
  --ui-tag-avatar: #2c2c31;
  --ui-tag-flash: rgba(77, 141, 255, 0.28);
  --ui-tag-danger: var(--aui-danger, #ff8a7a);
  --ui-tag-danger-edge: color-mix(in srgb, var(--aui-red, #ff6b5f) 45%, transparent);
  --ui-tag-danger-wash: color-mix(in srgb, var(--aui-red, #ff6b5f) 6%, transparent);
  --ui-tag-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;ne("a",Object.freeze(Object.defineProperty({__proto__:null,TagInput:mt},Symbol.toStringTag,{value:"Module"})));function bt({label:t,hint:r,error:n,optional:i=!1,counter:s=!1,minRows:g=3,maxRows:f=10,expandable:j=!1,expandedRows:m=16,expanded:k,onExpandedChange:d,onSubmitShortcut:u,className:_,inputClassName:w,id:S,value:B,defaultValue:E,onChange:V,onKeyDown:H,disabled:C,readOnly:A,maxLength:M,ref:y,"aria-describedby":l,...h}){const D=o.useId(),b=S??`${D}-input`,N=`${D}-message`,F=`${D}-count`,T=o.useRef(null),[re,J]=o.useState(String(E??"")),P=B!=null?String(B):re,[Q,q]=o.useState(!1),O=j&&(k??Q),[ee,G]=o.useState(!1),R=o.useRef(0);o.useEffect(()=>()=>window.clearTimeout(R.current),[]);const te=!!n||h["aria-invalid"]===!0||h["aria-invalid"]==="true",W=ye(n)?n:ye(r)?r:null,ae=s&&typeof M=="number",X=t==null&&!h["aria-label"]&&!h["aria-labelledby"]&&typeof h.placeholder=="string"?h.placeholder:void 0,K=()=>{const p=T.current;if(!p)return;const L=getComputedStyle(p),v=parseFloat(L.lineHeight)||20,Z=parseFloat(L.paddingTop)+parseFloat(L.paddingBottom),le=(O?Math.max(m,g):g)*v+Z,oe=(O?Math.max(m,f):Math.max(f,g))*v+Z,c=p.style.height;p.style.height="auto";const z=p.scrollHeight,I=Math.min(Math.max(z,le),oe);p.style.height=c,p.offsetHeight,p.style.height=`${I}px`,p.style.overflowY=z>oe+1?"auto":"hidden"};o.useLayoutEffect(K,[P,O,g,f,m]),o.useEffect(()=>{const p=T.current;if(!p||typeof ResizeObserver>"u")return;let L=p.clientWidth;const v=new ResizeObserver(()=>{p.clientWidth!==L&&(L=p.clientWidth,K())}),Z=window.matchMedia("(pointer: coarse)");return Z.addEventListener("change",K),v.observe(p),()=>{v.disconnect(),Z.removeEventListener("change",K)}}),o.useEffect(()=>{const p=T.current?.form;if(!p||B!==void 0)return;const L=()=>window.setTimeout(()=>J(T.current?.value??""));return p.addEventListener("reset",L),()=>p.removeEventListener("reset",L)},[B]);const $=()=>{const p=!O;G(!0),window.clearTimeout(R.current),R.current=window.setTimeout(()=>G(!1),320),k===void 0&&q(p),d?.(p)};return e.jsxs("div",{className:["ui-tac",_].filter(Boolean).join(" "),"data-invalid":te||void 0,"data-disabled":C||void 0,"data-readonly":A||void 0,"data-expandable":j||void 0,children:[e.jsx("style",{href:"ui-text-area-clean",precedence:"default",children:kt}),t!=null&&e.jsxs("div",{className:"ui-tac__head",children:[e.jsx("label",{className:"ui-tac__label",htmlFor:b,children:t}),i&&e.jsx("span",{className:"ui-tac__optional",children:"Optional"})]}),e.jsxs("div",{className:"ui-tac__box",children:[e.jsx("textarea",{...h,ref:p=>{T.current=p,typeof y=="function"?y(p):y&&(y.current=p)},id:b,className:["ui-tac__input",w].filter(Boolean).join(" "),rows:g,value:B,defaultValue:E,disabled:C,readOnly:A,maxLength:M,dir:h.dir??"auto","aria-label":h["aria-label"]??X,"aria-invalid":te||void 0,"aria-describedby":[l,W?N:null,ae?F:null].filter(Boolean).join(" ")||void 0,"aria-keyshortcuts":u?"Meta+Enter Control+Enter":h["aria-keyshortcuts"],"data-gliding":ee||void 0,onChange:p=>{B===void 0&&J(p.target.value),V?.(p)},onKeyDown:p=>{u&&p.key==="Enter"&&(p.metaKey||p.ctrlKey)&&!p.nativeEvent.isComposing&&(p.preventDefault(),u(p.currentTarget.value)),H?.(p)}}),j&&!C&&e.jsx("button",{type:"button",className:"ui-tac__expand","aria-label":O?"Less room":"More room","aria-pressed":O,"aria-controls":b,onClick:$,children:e.jsx("span",{className:"ui-tac__swap",children:O?e.jsx(wt,{}):e.jsx(_t,{})},O?"less":"more")})]}),(W||ae)&&e.jsxs("div",{className:"ui-tac__foot",children:[e.jsx("p",{className:"ui-tac__message",id:N,dir:"auto","aria-live":ye(n)?"polite":void 0,children:W},ye(n)?"error":"hint"),ae&&e.jsxs("span",{className:"ui-tac__count",id:F,"data-full":P.length===M||void 0,"data-over":P.length>M||void 0,children:[P.length.toLocaleString(),"/",M.toLocaleString()]})]})]})}const ye=t=>t!=null&&typeof t!="boolean"&&t!=="";function _t(){return e.jsx("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:e.jsx("path",{d:"M16.5 3h4.5v4.5M21 3l-6 6M7.5 21H3v-4.5M3 21l6-6"})})}function wt(){return e.jsx("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:e.jsx("path",{d:"M14.5 5v4.5H19M14.5 9.5 20 4M9.5 19v-4.5H5M9.5 14.5 4 20"})})}const kt=`
/* Colors and motion as variables – override them on .ui-tac (see Theming in the docs) */
.ui-tac {
  --ui-tac-title: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-tac-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-tac-muted: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-tac-subtle: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-tac-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.3));
  --ui-tac-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-tac-surface: var(--aui-surface, #ffffff);
  --ui-tac-wash: rgba(0, 0, 0, 0.04);
  --ui-tac-readonly: rgba(0, 0, 0, 0.02);
  --ui-tac-shadow: 0 0 0 0.5px var(--aui-border, rgba(0, 0, 0, 0.08)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-tac-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.13)), 0 1px 1px -1px rgba(0, 0, 0, 0.12), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  --ui-tac-shadow-focus: 0 0 0 1px var(--aui-border-strong, rgba(0, 0, 0, 0.28)), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  --ui-tac-danger: var(--aui-danger, #c4320a);
  --ui-tac-danger-edge: color-mix(in srgb, var(--aui-red, #f04438) 55%, transparent);
  --ui-tac-danger-edge-focus: rgba(229, 72, 77, 0.8);
  --ui-tac-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-tac-ease: cubic-bezier(0.22, 1, 0.36, 1);

  --fs: 13px;
  --lh: 20px;

  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-tac-ink);
  -webkit-font-smoothing: antialiased;
}
/* Touch screens: 16px text, so iOS doesn't zoom in on focus */
@media (pointer: coarse) {
  .ui-tac { --fs: 16px; --lh: 24px; }
}

.ui-tac__head { display: flex; align-items: baseline; gap: 6px; min-width: 0; }
.ui-tac__label { min-width: 0; font-weight: 500; color: var(--ui-tac-title); overflow-wrap: anywhere; cursor: default; }
.ui-tac__optional { flex: none; font-size: 12px; line-height: 16px; color: var(--ui-tac-subtle); }

/* The box: white, a hairline shadow as its edge; hover and focus only make that edge firmer */
.ui-tac__box {
  position: relative;
  display: flex;
  min-width: 0;
  border-radius: var(--aui-radius, 8px);
  background: var(--ui-tac-surface);
  box-shadow: var(--ui-tac-shadow);
  cursor: text;
  transition: box-shadow 140ms ease, background-color 140ms ease;
}
.ui-tac__box:hover { box-shadow: var(--ui-tac-shadow-hover); }
.ui-tac__box:focus-within { box-shadow: var(--ui-tac-shadow-focus); }
.ui-tac[data-invalid] .ui-tac__box { box-shadow: 0 0 0 1px var(--ui-tac-danger-edge), 0 1px 2px 0 rgba(0, 0, 0, 0.05); animation: ui-tac-nudge 320ms var(--ui-tac-ease); }
.ui-tac[data-invalid] .ui-tac__box:focus-within { box-shadow: 0 0 0 1px var(--ui-tac-danger-edge-focus), 0 1px 2px 0 rgba(0, 0, 0, 0.05); }
.ui-tac[data-readonly] .ui-tac__box { background: var(--ui-tac-readonly); box-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.08); cursor: default; }
.ui-tac[data-disabled] .ui-tac__box { background: var(--ui-tac-readonly); box-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06); cursor: not-allowed; }
.ui-tac[data-disabled] { opacity: 0.55; }

.ui-tac__input {
  display: block;
  flex: 1;
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  margin: 0;
  padding: 7px 10px;
  border: 0;
  border-radius: inherit;
  outline: 0;
  background: transparent;
  font: inherit;
  font-size: var(--fs);
  line-height: var(--lh);
  color: var(--ui-tac-ink);
  overflow-wrap: anywhere;
  resize: none;
  overflow-y: hidden;
  scrollbar-width: thin;
  -webkit-appearance: none;
  appearance: none;
}
/* The corner button keeps clear of the text */
.ui-tac[data-expandable] .ui-tac__input { padding-inline-end: 36px; }
.ui-tac__input::placeholder { color: var(--ui-tac-faint); opacity: 1; }
.ui-tac__input:disabled { cursor: not-allowed; }
.ui-tac__input[data-gliding] { transition: height 300ms var(--ui-tac-ease); }

/* More room: a small ghost button in the top corner */
.ui-tac__expand {
  position: absolute;
  top: 4px;
  inset-inline-end: 4px;
  display: grid;
  place-items: center;
  width: 26px;
  height: 26px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 5px;
  background: transparent;
  color: var(--ui-tac-icon);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 140ms ease, color 140ms ease;
}
.ui-tac__expand:hover { background: var(--ui-tac-wash); color: var(--ui-tac-ink); }
.ui-tac__expand:focus-visible { outline: 2px solid var(--ui-tac-focus); outline-offset: -2px; }
.ui-tac__expand svg { display: block; }
.ui-tac__swap { display: grid; animation: ui-tac-swap 280ms var(--ui-tac-ease); }
@media (pointer: coarse) {
  .ui-tac__expand { width: 32px; height: 32px; }
  .ui-tac__expand::before { content: ""; position: absolute; inset: -4px; }
  .ui-tac[data-expandable] .ui-tac__input { padding-inline-end: 42px; }
}

/* Under the field: the hint, or the error in its place, and the count */
.ui-tac__foot { display: flex; align-items: flex-start; gap: 12px; min-width: 0; }
.ui-tac__message {
  flex: 1;
  min-width: 0;
  margin: 0;
  font-size: 12px;
  line-height: 16px;
  color: var(--ui-tac-subtle);
  overflow-wrap: anywhere;
  animation: ui-tac-message 260ms var(--ui-tac-ease);
}
.ui-tac[data-invalid] .ui-tac__message { color: var(--ui-tac-danger); }
.ui-tac__count { flex: none; margin-left: auto; font-size: 12px; line-height: 16px; font-variant-numeric: tabular-nums; color: var(--ui-tac-faint); transition: color 140ms ease; }
.ui-tac__count[data-full] { color: var(--ui-tac-muted); }
.ui-tac__count[data-over] { color: var(--ui-tac-danger); }

@keyframes ui-tac-nudge {
  30% { transform: translateX(-3px); }
  65% { transform: translateX(2px); }
}
@keyframes ui-tac-message {
  from { opacity: 0; transform: translateY(-3px); filter: blur(2px); }
}
@keyframes ui-tac-swap {
  from { opacity: 0; transform: scale(0.6); filter: blur(2px); }
}

@media (prefers-reduced-motion: reduce) {
  .ui-tac *, .ui-tac[data-invalid] .ui-tac__box { animation-duration: 1ms !important; }
  .ui-tac__box, .ui-tac__input[data-gliding] { transition-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tac {
  --ui-tac-title: var(--aui-ink, rgba(255, 255, 255, 0.92));
  --ui-tac-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-tac-muted: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-tac-subtle: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-tac-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.3));
  --ui-tac-icon: var(--aui-muted, rgba(255, 255, 255, 0.5));
  --ui-tac-surface: var(--aui-surface, #1c1c1e);
  --ui-tac-wash: rgba(255, 255, 255, 0.07);
  --ui-tac-readonly: rgba(255, 255, 255, 0.03);
  --ui-tac-shadow: 0 0 0 0.5px var(--aui-border, rgba(255, 255, 255, 0.14)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-tac-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.2)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-tac-shadow-focus: 0 0 0 1px var(--aui-border-strong, rgba(255, 255, 255, 0.3)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-tac-danger: var(--aui-danger, #ff8a7a);
  --ui-tac-danger-edge: color-mix(in srgb, var(--aui-red, #ff6b5f) 50%, transparent);
  --ui-tac-danger-edge-focus: rgba(255, 99, 105, 0.75);
  --ui-tac-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
:where(.dark, [data-theme="dark"]) .ui-tac[data-readonly] .ui-tac__box,
:where(.dark, [data-theme="dark"]) .ui-tac[data-disabled] .ui-tac__box { box-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.12); }
`;ne("b",Object.freeze(Object.defineProperty({__proto__:null,TextArea:bt},Symbol.toStringTag,{value:"Module"})));function yt({label:t,hint:r,error:n,optional:i=!1,counter:s=!1,minRows:g=3,maxRows:f=10,expandable:j=!1,expandedRows:m=16,expanded:k,onExpandedChange:d,onSubmitShortcut:u,className:_,inputClassName:w,id:S,value:B,defaultValue:E,onChange:V,onKeyDown:H,disabled:C,readOnly:A,maxLength:M,ref:y,"aria-describedby":l,...h}){const D=o.useId(),b=S??`${D}-input`,N=`${D}-message`,F=`${D}-count`,T=o.useRef(null),[re,J]=o.useState(String(E??"")),P=B!=null?String(B):re,[Q,q]=o.useState(!1),O=j&&(k??Q),[ee,G]=o.useState(!1),R=o.useRef(0);o.useEffect(()=>()=>window.clearTimeout(R.current),[]);const te=!!n||h["aria-invalid"]===!0||h["aria-invalid"]==="true",W=je(n)?n:je(r)?r:null,ae=s&&typeof M=="number",X=t==null&&!h["aria-label"]&&!h["aria-labelledby"]&&typeof h.placeholder=="string"?h.placeholder:void 0,K=()=>{const p=T.current;if(!p)return;const L=getComputedStyle(p),v=parseFloat(L.lineHeight)||20,Z=parseFloat(L.paddingTop)+parseFloat(L.paddingBottom),le=(O?Math.max(m,g):g)*v+Z,oe=(O?Math.max(m,f):Math.max(f,g))*v+Z,c=p.style.height;p.style.height="auto";const z=p.scrollHeight,I=Math.min(Math.max(z,le),oe);p.style.height=c,p.offsetHeight,p.style.height=`${I}px`,p.style.overflowY=z>oe+1?"auto":"hidden"};o.useLayoutEffect(K,[P,O,g,f,m]),o.useEffect(()=>{const p=T.current;if(!p||typeof ResizeObserver>"u")return;let L=p.clientWidth;const v=new ResizeObserver(()=>{p.clientWidth!==L&&(L=p.clientWidth,K())}),Z=window.matchMedia("(pointer: coarse)");return Z.addEventListener("change",K),v.observe(p),()=>{v.disconnect(),Z.removeEventListener("change",K)}}),o.useEffect(()=>{const p=T.current?.form;if(!p||B!==void 0)return;const L=()=>window.setTimeout(()=>J(T.current?.value??""));return p.addEventListener("reset",L),()=>p.removeEventListener("reset",L)},[B]);const $=()=>{const p=!O;G(!0),window.clearTimeout(R.current),R.current=window.setTimeout(()=>G(!1),320),k===void 0&&q(p),d?.(p)};return e.jsxs("div",{className:["ui-ta",_].filter(Boolean).join(" "),"data-invalid":te||void 0,"data-disabled":C||void 0,"data-readonly":A||void 0,"data-expandable":j||void 0,children:[e.jsx("style",{href:"ui-text-area",precedence:"default",children:Ct}),t!=null&&e.jsxs("div",{className:"ui-ta__head",children:[e.jsx("label",{className:"ui-ta__label",htmlFor:b,children:t}),i&&e.jsx("span",{className:"ui-ta__optional",children:"Optional"})]}),e.jsxs("div",{className:"ui-ta__box",children:[e.jsx("textarea",{...h,ref:p=>{T.current=p,typeof y=="function"?y(p):y&&(y.current=p)},id:b,className:["ui-ta__input",w].filter(Boolean).join(" "),rows:g,value:B,defaultValue:E,disabled:C,readOnly:A,maxLength:M,dir:h.dir??"auto","aria-label":h["aria-label"]??X,"aria-invalid":te||void 0,"aria-describedby":[l,W?N:null,ae?F:null].filter(Boolean).join(" ")||void 0,"aria-keyshortcuts":u?"Meta+Enter Control+Enter":h["aria-keyshortcuts"],"data-gliding":ee||void 0,onChange:p=>{B===void 0&&J(p.target.value),V?.(p)},onKeyDown:p=>{u&&p.key==="Enter"&&(p.metaKey||p.ctrlKey)&&!p.nativeEvent.isComposing&&(p.preventDefault(),u(p.currentTarget.value)),H?.(p)}}),j&&!C&&e.jsx("button",{type:"button",className:"ui-ta__expand","aria-label":O?"Less room":"More room","aria-pressed":O,"aria-controls":b,onClick:$,children:e.jsx("span",{className:"ui-ta__swap",children:O?e.jsx(Nt,{}):e.jsx(jt,{})},O?"less":"more")})]}),(W||ae)&&e.jsxs("div",{className:"ui-ta__foot",children:[e.jsx("p",{className:"ui-ta__message",id:N,dir:"auto","aria-live":je(n)?"polite":void 0,children:W},je(n)?"error":"hint"),ae&&e.jsxs("span",{className:"ui-ta__count",id:F,"data-full":P.length===M||void 0,"data-over":P.length>M||void 0,children:[P.length.toLocaleString(),"/",M.toLocaleString()]})]})]})}const je=t=>t!=null&&typeof t!="boolean"&&t!=="";function jt(){return e.jsx("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:e.jsx("path",{d:"M16.5 3h4.5v4.5M21 3l-6 6M7.5 21H3v-4.5M3 21l6-6"})})}function Nt(){return e.jsx("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:e.jsx("path",{d:"M14.5 5v4.5H19M14.5 9.5 20 4M9.5 19v-4.5H5M9.5 14.5 4 20"})})}const Ct=`
/* Colors and motion as variables – override them on .ui-ta (see Theming in the docs) */
.ui-ta {
  --ui-ta-title: var(--aui-ink, #171717);
  --ui-ta-ink: var(--aui-ink, #171717);
  --ui-ta-muted: var(--aui-muted, #8f8f8f);
  --ui-ta-subtle: var(--aui-muted, #8f8f8f);
  --ui-ta-faint: var(--aui-placeholder, #b5b5b5);
  --ui-ta-icon: var(--aui-muted, #8f8f8f);
  --ui-ta-text: #404040;
  --ui-ta-surface: var(--aui-surface, #ffffff);
  --ui-ta-line: var(--aui-border, #e6e6e8);
  --ui-ta-edge: var(--aui-border-strong, #d4d4d8);
  --ui-ta-edge-focus: var(--aui-border-strong, #b4b4bb);
  --ui-ta-wash: #f4f4f5;
  --ui-ta-readonly: #fafafa;
  --ui-ta-danger: var(--aui-danger, #c4320a);
  --ui-ta-danger-edge: #ff8a7a;
  --ui-ta-danger-edge-focus: #f04438;
  --ui-ta-danger-wash: color-mix(in srgb, var(--aui-red, #f04438) 4%, transparent);
  --ui-ta-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-ta-ease: cubic-bezier(0.22, 1, 0.36, 1);

  --fs: 13.5px;
  --lh: 21px;

  display: flex;
  flex-direction: column;
  gap: 7px;
  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13.5px;
  line-height: 20px;
  color: var(--ui-ta-ink);
  -webkit-font-smoothing: antialiased;
}
/* Touch screens: 16px text, so iOS doesn't zoom in on focus */
@media (pointer: coarse) {
  .ui-ta { --fs: 16px; --lh: 24px; }
}

.ui-ta__head { display: flex; align-items: baseline; gap: 6px; min-width: 0; padding: 0 2px; }
.ui-ta__label { min-width: 0; font-size: 13px; font-weight: 500; color: var(--ui-ta-title); overflow-wrap: anywhere; cursor: default; }
.ui-ta__optional { flex: none; font-size: 12px; line-height: 16px; color: var(--ui-ta-subtle); }

/* The box: white with a 1px gray edge; hover and focus only darken that edge */
.ui-ta__box {
  position: relative;
  display: flex;
  min-width: 0;
  border-radius: var(--aui-radius, 10px);
  background: var(--ui-ta-surface);
  box-shadow: 0 0 0 1px var(--ui-ta-line), 0 1px 2px rgba(0, 0, 0, 0.04);
  cursor: text;
  transition: box-shadow 140ms ease, background-color 140ms ease;
}
.ui-ta__box:hover { box-shadow: 0 0 0 1px var(--ui-ta-edge), 0 1px 2px rgba(0, 0, 0, 0.04); }
.ui-ta__box:focus-within { box-shadow: 0 0 0 1px var(--ui-ta-edge-focus), 0 1px 2px rgba(0, 0, 0, 0.04); }
.ui-ta[data-invalid] .ui-ta__box { background: var(--ui-ta-danger-wash); box-shadow: 0 0 0 1px var(--ui-ta-danger-edge), 0 1px 2px rgba(0, 0, 0, 0.04); animation: ui-ta-nudge 320ms var(--ui-ta-ease); }
.ui-ta[data-invalid] .ui-ta__box:focus-within { box-shadow: 0 0 0 1px var(--ui-ta-danger-edge-focus), 0 1px 2px rgba(0, 0, 0, 0.04); }
.ui-ta[data-readonly] .ui-ta__box { background: var(--ui-ta-readonly); box-shadow: 0 0 0 1px var(--ui-ta-line); cursor: default; }
.ui-ta[data-disabled] .ui-ta__box { background: var(--ui-ta-readonly); box-shadow: 0 0 0 1px var(--ui-ta-line); cursor: not-allowed; }
.ui-ta[data-disabled] { opacity: 0.55; }

.ui-ta__input {
  display: block;
  flex: 1;
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  margin: 0;
  padding: 8px 12px;
  border: 0;
  border-radius: inherit;
  outline: 0;
  background: transparent;
  font: inherit;
  font-size: var(--fs);
  line-height: var(--lh);
  color: var(--ui-ta-ink);
  overflow-wrap: anywhere;
  resize: none;
  overflow-y: hidden;
  scrollbar-width: thin;
  -webkit-appearance: none;
  appearance: none;
}
/* The corner button keeps clear of the text */
.ui-ta[data-expandable] .ui-ta__input { padding-inline-end: 36px; }
.ui-ta__input::placeholder { color: var(--ui-ta-faint); opacity: 1; }
.ui-ta__input:disabled { cursor: not-allowed; }
.ui-ta__input[data-gliding] { transition: height 300ms var(--ui-ta-ease); }

/* More room: a small ghost button in the top corner */
.ui-ta__expand {
  position: absolute;
  top: 4px;
  inset-inline-end: 4px;
  display: grid;
  place-items: center;
  width: 26px;
  height: 26px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 7px;
  background: transparent;
  color: var(--ui-ta-icon);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 140ms ease, color 140ms ease;
}
.ui-ta__expand:hover { background: var(--ui-ta-wash); color: var(--ui-ta-ink); }
.ui-ta__expand:focus-visible { outline: 2px solid var(--ui-ta-focus); outline-offset: -2px; }
.ui-ta__expand svg { display: block; }
.ui-ta__swap { display: grid; animation: ui-ta-swap 280ms var(--ui-ta-ease); }
@media (pointer: coarse) {
  .ui-ta__expand { width: 32px; height: 32px; }
  .ui-ta__expand::before { content: ""; position: absolute; inset: -4px; }
  .ui-ta[data-expandable] .ui-ta__input { padding-inline-end: 42px; }
}

/* Under the field: the hint, or the error in its place, and the count */
.ui-ta__foot { display: flex; align-items: flex-start; gap: 12px; min-width: 0; padding: 0 2px; }
.ui-ta__message {
  flex: 1;
  min-width: 0;
  margin: 0;
  font-size: 12.5px;
  line-height: 17px;
  color: var(--ui-ta-subtle);
  overflow-wrap: anywhere;
  animation: ui-ta-message 260ms var(--ui-ta-ease);
}
.ui-ta[data-invalid] .ui-ta__message { color: var(--ui-ta-danger); }
.ui-ta__count { flex: none; margin-left: auto; font-size: 12px; line-height: 16px; font-variant-numeric: tabular-nums; color: var(--ui-ta-faint); transition: color 140ms ease; }
.ui-ta__count[data-full] { color: var(--ui-ta-text); }
.ui-ta__count[data-over] { color: var(--ui-ta-danger); }

@keyframes ui-ta-nudge {
  30% { transform: translateX(-3px); }
  65% { transform: translateX(2px); }
}
@keyframes ui-ta-message {
  from { opacity: 0; transform: translateY(-3px); filter: blur(2px); }
}
@keyframes ui-ta-swap {
  from { opacity: 0; transform: scale(0.6); filter: blur(2px); }
}

@media (prefers-reduced-motion: reduce) {
  .ui-ta *, .ui-ta[data-invalid] .ui-ta__box { animation-duration: 1ms !important; }
  .ui-ta__box, .ui-ta__input[data-gliding] { transition-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-ta {
  --ui-ta-title: var(--aui-ink, #ededed);
  --ui-ta-ink: var(--aui-ink, #ededed);
  --ui-ta-text: #c8c8cc;
  --ui-ta-muted: var(--aui-muted, #8b8b92);
  --ui-ta-subtle: var(--aui-muted, #8b8b92);
  --ui-ta-faint: var(--aui-placeholder, #5c5c63);
  --ui-ta-icon: var(--aui-muted, #8b8b92);
  --ui-ta-surface: var(--aui-surface, #19191b);
  --ui-ta-line: var(--aui-border, #2a2a2e);
  --ui-ta-edge: var(--aui-border-strong, #3a3a40);
  --ui-ta-edge-focus: var(--aui-border-strong, #4e4e55);
  --ui-ta-wash: #26262a;
  --ui-ta-readonly: #151517;
  --ui-ta-danger: var(--aui-danger, #ff8a7a);
  --ui-ta-danger-edge: color-mix(in srgb, var(--aui-red, #ff6b5f) 45%, transparent);
  --ui-ta-danger-edge-focus: rgba(255, 99, 105, 0.75);
  --ui-ta-danger-wash: color-mix(in srgb, var(--aui-red, #ff6b5f) 6%, transparent);
  --ui-ta-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;ne("c",Object.freeze(Object.defineProperty({__proto__:null,TextArea:yt},Symbol.toStringTag,{value:"Module"})));function zt({label:t,hint:r,error:n,prefix:i,suffix:s,size:g="md",optional:f=!1,clearable:j=!1,copyable:m=!1,counter:k=!1,onClear:d,onKeyDown:u,className:_,inputClassName:w,id:S,type:B="text",value:E,defaultValue:V,onChange:H,disabled:C,readOnly:A,maxLength:M,ref:y,"aria-describedby":l,...h}){const D=o.useId(),b=S??`${D}-input`,N=`${D}-message`,F=`${D}-count`,T=o.useRef(null),[re,J]=o.useState(String(V??"")),P=E!=null?String(E):re,Q=B==="password",[q,O]=o.useState(!1),[ee,G]=o.useState(!1),R=o.useRef(0);o.useEffect(()=>()=>window.clearTimeout(R.current),[]);const te=!!n||h["aria-invalid"]===!0||h["aria-invalid"]==="true",W=Ne(n)?n:Ne(r)?r:null,ae=k&&typeof M=="number",X=t==null&&!h["aria-label"]&&!h["aria-labelledby"]&&typeof h.placeholder=="string"?h.placeholder:void 0;o.useEffect(()=>{const v=T.current?.form;if(!v||E!==void 0)return;const Z=()=>window.setTimeout(()=>J(T.current?.value??""));return v.addEventListener("reset",Z),()=>v.removeEventListener("reset",Z)},[E]);const K=j&&!C&&!A&&P.length>0,$=St.includes(g)?g:"md",p=()=>{const v=T.current;v&&(Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value")?.set?.call(v,""),v.dispatchEvent(new Event("input",{bubbles:!0})),v.focus(),d?.())},L=async()=>{try{await navigator.clipboard.writeText(P)}catch{T.current?.select();return}G(!0),window.clearTimeout(R.current),R.current=window.setTimeout(()=>G(!1),1600)};return e.jsxs("div",{className:["ui-tfc",_].filter(Boolean).join(" "),"data-size":$,"data-invalid":te||void 0,"data-disabled":C||void 0,"data-readonly":A||void 0,children:[e.jsx("style",{href:"ui-text-field-clean",precedence:"default",children:Et}),t!=null&&e.jsxs("div",{className:"ui-tfc__head",children:[e.jsx("label",{className:"ui-tfc__label",htmlFor:b,children:t}),f&&e.jsx("span",{className:"ui-tfc__optional",children:"Optional"})]}),e.jsxs("div",{className:"ui-tfc__box",onPointerDown:v=>{v.target===T.current||v.target.closest("button")||(v.preventDefault(),T.current?.focus())},children:[i!=null&&e.jsx("span",{className:"ui-tfc__affix","data-side":"start",children:typeof i=="string"?e.jsx("span",{className:"ui-tfc__affix-text",children:i}):i}),e.jsx("input",{...h,ref:v=>{T.current=v,typeof y=="function"?y(v):y&&(y.current=v)},id:b,className:["ui-tfc__input",w].filter(Boolean).join(" "),type:Q&&q?"text":B,value:E,defaultValue:V,disabled:C,readOnly:A,maxLength:M,"aria-label":h["aria-label"]??X,"aria-invalid":te||void 0,"aria-describedby":[l,W?N:null,ae?F:null].filter(Boolean).join(" ")||void 0,dir:h.dir??"auto","data-revealed":Q?q?"true":"false":void 0,onKeyDown:v=>{v.key==="Escape"&&K&&(v.preventDefault(),p()),u?.(v)},onChange:v=>{E===void 0&&J(v.target.value),H?.(v)}}),s!=null&&e.jsx("span",{className:"ui-tfc__affix","data-side":"end",children:s}),K&&e.jsx("button",{type:"button",className:"ui-tfc__action","aria-label":"Clear",tabIndex:-1,onClick:p,children:e.jsx($t,{})}),Q&&!C&&e.jsx("button",{type:"button",className:"ui-tfc__action","aria-label":q?"Hide password":"Show password","aria-pressed":q,onClick:()=>O(v=>!v),children:e.jsx("span",{className:"ui-tfc__swap",children:q?e.jsx(Tt,{}):e.jsx(Mt,{})},q?"hide":"show")}),m&&e.jsx("button",{type:"button",className:"ui-tfc__action","data-copied":ee||void 0,"aria-label":ee?"Copied":"Copy",onClick:L,disabled:C||!P,children:e.jsx("span",{className:"ui-tfc__swap",children:ee?e.jsx(Dt,{}):e.jsx(It,{})},ee?"done":"copy")}),m&&e.jsx("span",{className:"ui-tfc__sr",role:"status",children:ee?"Copied":""})]}),(W||ae)&&e.jsxs("div",{className:"ui-tfc__foot",children:[e.jsx("p",{className:"ui-tfc__message",id:N,dir:"auto","aria-live":Ne(n)?"polite":void 0,children:W},Ne(n)?"error":"hint"),ae&&e.jsxs("span",{className:"ui-tfc__count",id:F,"data-full":P.length===M||void 0,"data-over":P.length>M||void 0,children:[P.length,"/",M]})]})]})}const St=["sm","md","lg"],Ne=t=>t!=null&&typeof t!="boolean"&&t!=="";function $t(){return e.jsx("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"currentColor","aria-hidden":"true",children:e.jsx("path",{d:"M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm3.53 12.22a.75.75 0 1 1-1.06 1.06L12 13.06l-2.47 2.47a.75.75 0 0 1-1.06-1.06L10.94 12 8.47 9.53a.75.75 0 0 1 1.06-1.06L12 10.94l2.47-2.47a.75.75 0 1 1 1.06 1.06L13.06 12l2.47 2.47Z"})})}function Mt(){return e.jsxs("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[e.jsx("path",{d:"M21.544 11.045C21.848 11.471 22 11.685 22 12c0 .316-.152.529-.456.955C20.178 14.871 16.689 19 12 19c-4.69 0-8.178-4.13-9.544-6.045C2.152 12.529 2 12.315 2 12c0-.316.152-.529.456-.955C3.822 9.129 7.311 5 12 5c4.69 0 8.178 4.13 9.544 6.045Z"}),e.jsx("path",{d:"M15 12a3 3 0 1 0-6 0 3 3 0 0 0 6 0Z"})]})}function Tt(){return e.jsxs("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[e.jsx("path",{d:"M19.439 15.439c.996-.91 1.719-1.82 2.105-2.36.304-.426.456-.64.456-.955 0-.316-.152-.529-.456-.955C20.178 9.253 16.689 5.124 12 5.124c-.908 0-1.77.155-2.582.418M6.74 6.869c-2.09 1.267-3.6 3.083-4.284 4.04-.304.426-.456.64-.456.955 0 .316.152.529.456.955C3.822 14.735 7.311 18.864 12 18.864c2.008 0 3.786-.757 5.26-1.746"}),e.jsx("path",{d:"M9.858 10a2.98 2.98 0 0 0-.858 2.124 3 3 0 0 0 5.124 2.12M3 3l18 18"})]})}function It(){return e.jsxs("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[e.jsx("path",{d:"M9 15c0-2.828 0-4.243.879-5.121C10.757 9 12.172 9 15 9h1c2.828 0 4.243 0 5.121.879C22 10.757 22 12.172 22 15v1c0 2.828 0 4.243-.879 5.121C20.243 22 18.828 22 16 22h-1c-2.828 0-4.243 0-5.121-.879C9 20.243 9 18.828 9 16v-1Z"}),e.jsx("path",{d:"M17 9c-.003-2.957-.047-4.489-.908-5.538a4 4 0 0 0-.554-.554C14.43 2 12.788 2 9.5 2c-3.287 0-4.931 0-6.038.908a4 4 0 0 0-.554.554C2 4.57 2 6.212 2 9.5c0 3.287 0 4.931.908 6.038a4 4 0 0 0 .554.554c1.05.86 2.58.906 5.538.908"})]})}function Dt(){return e.jsx("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:e.jsx("path",{className:"ui-tfc__check",d:"M5 12.5 9.5 17 19 7",pathLength:1})})}const Et=`
/* Colors and motion as variables – override them on .ui-tfc (see Theming in the docs) */
.ui-tfc {
  --ui-tfc-title: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-tfc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-tfc-muted: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-tfc-subtle: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-tfc-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.3));
  --ui-tfc-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-tfc-surface: var(--aui-surface, #ffffff);
  --ui-tfc-wash: rgba(0, 0, 0, 0.04);
  --ui-tfc-readonly: rgba(0, 0, 0, 0.02);
  --ui-tfc-shadow: 0 0 0 0.5px var(--aui-border, rgba(0, 0, 0, 0.08)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-tfc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.13)), 0 1px 1px -1px rgba(0, 0, 0, 0.12), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  --ui-tfc-shadow-focus: 0 0 0 1px var(--aui-border-strong, rgba(0, 0, 0, 0.28)), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  --ui-tfc-danger: var(--aui-danger, #c4320a);
  --ui-tfc-danger-edge: color-mix(in srgb, var(--aui-red, #f04438) 55%, transparent);
  --ui-tfc-danger-edge-focus: rgba(229, 72, 77, 0.8);
  --ui-tfc-success: var(--aui-success, #1e8a4f);
  --ui-tfc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-tfc-ease: cubic-bezier(0.22, 1, 0.36, 1);

  --h: 32px;
  --px: 10px;
  --fs: 13px;
  --radius: var(--aui-radius, 7px);

  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-tfc-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-tfc[data-size="sm"] { --h: 28px; --px: 8px; --fs: 13px; --radius: calc(var(--aui-radius, 7px) - 1px); }
.ui-tfc[data-size="lg"] { --h: 36px; --px: 12px; --fs: 14px; --radius: calc(var(--aui-radius, 7px) + 1px); }
/* Touch screens: a comfortable tap height, and 16px text so iOS doesn't zoom in on focus */
@media (pointer: coarse) {
  .ui-tfc { --fs: 16px; }
  .ui-tfc[data-size="sm"] { --h: 34px; }
  .ui-tfc[data-size="md"] { --h: 38px; }
  .ui-tfc[data-size="lg"] { --h: 40px; }
}

.ui-tfc__head { display: flex; align-items: baseline; gap: 6px; min-width: 0; }
.ui-tfc__label { min-width: 0; font-weight: 500; color: var(--ui-tfc-title); overflow-wrap: anywhere; cursor: default; }
.ui-tfc__optional { flex: none; font-size: 12px; line-height: 16px; color: var(--ui-tfc-subtle); }

/* The box: white, a hairline shadow as its edge; hover and focus only make that edge firmer */
.ui-tfc__box {
  display: flex;
  align-items: center;
  gap: 6px;
  box-sizing: border-box;
  height: var(--h);
  min-width: 0;
  padding-block: 0;
  padding-inline: var(--px) calc(var(--px) - 4px);
  border-radius: var(--radius);
  background: var(--ui-tfc-surface);
  box-shadow: var(--ui-tfc-shadow);
  cursor: text;
  transition: box-shadow 140ms ease, background-color 140ms ease;
}
/* Without a button at the end, both sides sit at the same distance */
.ui-tfc__box:not(:has(.ui-tfc__action)) { padding-inline-end: var(--px); }
.ui-tfc__box:hover { box-shadow: var(--ui-tfc-shadow-hover); }
.ui-tfc__box:focus-within { box-shadow: var(--ui-tfc-shadow-focus); }
.ui-tfc[data-invalid] .ui-tfc__box { box-shadow: 0 0 0 1px var(--ui-tfc-danger-edge), 0 1px 2px 0 rgba(0, 0, 0, 0.05); }
.ui-tfc[data-invalid] .ui-tfc__box:focus-within { box-shadow: 0 0 0 1px var(--ui-tfc-danger-edge-focus), 0 1px 2px 0 rgba(0, 0, 0, 0.05); }
.ui-tfc[data-readonly] .ui-tfc__box { background: var(--ui-tfc-readonly); box-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.08); cursor: default; }
.ui-tfc[data-disabled] .ui-tfc__box { background: var(--ui-tfc-readonly); box-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06); cursor: not-allowed; }
.ui-tfc[data-disabled] { opacity: 0.55; }
.ui-tfc[data-invalid] .ui-tfc__box { animation: ui-tfc-nudge 320ms var(--ui-tfc-ease); }

.ui-tfc__input {
  flex: 1;
  min-width: 0;
  height: 100%;
  margin: 0;
  padding: 0;
  border: 0;
  outline: 0;
  background: transparent;
  font: inherit;
  font-size: var(--fs);
  color: var(--ui-tfc-ink);
  text-overflow: ellipsis;
  -webkit-appearance: none;
  appearance: none;
}
/* Next to a prefix or suffix the value keeps at least 6em – they shrink first */
.ui-tfc__box:has(> .ui-tfc__affix) .ui-tfc__input { flex: 1 0 6em; min-width: 6em; }
.ui-tfc__input::placeholder { color: var(--ui-tfc-faint); opacity: 1; }
.ui-tfc__input:disabled { cursor: not-allowed; }
.ui-tfc__input[type="search"]::-webkit-search-cancel-button { display: none; }
.ui-tfc__input[type="number"] { -moz-appearance: textfield; font-variant-numeric: tabular-nums; }
.ui-tfc__input[type="number"]::-webkit-inner-spin-button,
.ui-tfc__input[type="number"]::-webkit-outer-spin-button { -webkit-appearance: none; margin: 0; }
/* Revealing a password: the characters come out of a short blur */
.ui-tfc__input[data-revealed] { animation: ui-tfc-reveal 260ms var(--ui-tfc-ease); }
.ui-tfc__input[data-revealed="false"] { animation-name: ui-tfc-reveal-hide; }

/* Prefix and suffix: quiet text or an icon inside the box */
.ui-tfc__affix {
  display: inline-flex;
  flex: 0 1 auto;
  align-items: center;
  min-width: 0;
  max-width: 70%;
  font-size: var(--fs);
  color: var(--ui-tfc-subtle);
  white-space: nowrap;
  user-select: none;
  overflow: hidden;
  text-overflow: ellipsis;
}
/* Text right against the value, as if it were part of it ("https://" + "acme") */
.ui-tfc__affix[data-side="start"] { margin-inline-end: -6px; }
.ui-tfc__affix[data-side="end"] { max-width: 40%; margin-inline-start: -6px; }
/* A long prefix loses its start: "…/workspaces/" stays next to the value */
.ui-tfc__affix-text { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ui-tfc__affix[data-side="start"]:dir(ltr) .ui-tfc__affix-text { direction: rtl; text-align: left; }
.ui-tfc__affix[data-side="start"]:dir(ltr) .ui-tfc__affix-text::after { content: "\\200E"; }
/* An icon keeps its distance */
.ui-tfc__affix[data-side]:has(> svg) { margin: 0; color: var(--ui-tfc-icon); }
.ui-tfc__affix > svg { display: block; width: 16px; height: 16px; flex: none; }

/* Clear, reveal and copy: small ghost buttons at the end */
.ui-tfc__action {
  display: grid;
  place-items: center;
  flex: none;
  width: calc(var(--h) - 8px);
  height: calc(var(--h) - 8px);
  position: relative;
  max-width: 26px;
  max-height: 26px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 5px;
  background: transparent;
  color: var(--ui-tfc-icon);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 140ms ease, color 140ms ease;
}
.ui-tfc__action + .ui-tfc__action { margin-left: -4px; }
/* Touch screens: bigger buttons and a hit area that reaches past them */
@media (pointer: coarse) {
  .ui-tfc__action { width: 32px; height: 32px; max-width: none; max-height: none; }
  .ui-tfc__action::before { content: ""; position: absolute; inset: -4px; }
}
.ui-tfc__action:hover:not(:disabled) { background: var(--ui-tfc-wash); color: var(--ui-tfc-ink); }
.ui-tfc__action:focus-visible { outline: 2px solid var(--ui-tfc-focus); outline-offset: -2px; }
.ui-tfc__action:disabled { opacity: 0.4; cursor: default; }
.ui-tfc__action[data-copied] { color: var(--ui-tfc-success); }
.ui-tfc__action svg { display: block; }
.ui-tfc__swap { display: grid; animation: ui-tfc-swap 280ms var(--ui-tfc-ease); }
.ui-tfc__check { stroke-dasharray: 1; animation: ui-tfc-draw 320ms 60ms var(--ui-tfc-ease) both; }

/* Under the field: the hint, or the error in its place, and the count */
.ui-tfc__foot { display: flex; align-items: flex-start; gap: 12px; min-width: 0; }
.ui-tfc__message {
  flex: 1;
  min-width: 0;
  margin: 0;
  font-size: 12px;
  line-height: 16px;
  color: var(--ui-tfc-subtle);
  overflow-wrap: anywhere;
  animation: ui-tfc-message 260ms var(--ui-tfc-ease);
}
.ui-tfc[data-invalid] .ui-tfc__message { color: var(--ui-tfc-danger); }
.ui-tfc__count { flex: none; margin-left: auto; font-size: 12px; line-height: 16px; font-variant-numeric: tabular-nums; color: var(--ui-tfc-faint); transition: color 140ms ease; }
.ui-tfc__count[data-over] { color: var(--ui-tfc-danger); }
.ui-tfc__sr { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }
.ui-tfc__count[data-full] { color: var(--ui-tfc-muted); }

@keyframes ui-tfc-nudge {
  30% { transform: translateX(-3px); }
  65% { transform: translateX(2px); }
}
@keyframes ui-tfc-message {
  from { opacity: 0; transform: translateY(-3px); filter: blur(2px); }
}
@keyframes ui-tfc-reveal {
  from { filter: blur(4px); opacity: 0.4; }
}
@keyframes ui-tfc-reveal-hide {
  from { filter: blur(3px); opacity: 0.5; }
}
@keyframes ui-tfc-swap {
  from { opacity: 0; transform: scale(0.6); filter: blur(2px); }
}
@keyframes ui-tfc-draw {
  from { stroke-dashoffset: 1; }
  to { stroke-dashoffset: 0; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-tfc *, .ui-tfc[data-invalid] .ui-tfc__box { animation-duration: 1ms !important; }
  .ui-tfc__box { transition-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tfc {
  --ui-tfc-title: var(--aui-ink, rgba(255, 255, 255, 0.92));
  --ui-tfc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-tfc-muted: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-tfc-subtle: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-tfc-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.3));
  --ui-tfc-icon: var(--aui-muted, rgba(255, 255, 255, 0.5));
  --ui-tfc-surface: var(--aui-surface, #1c1c1e);
  --ui-tfc-wash: rgba(255, 255, 255, 0.07);
  --ui-tfc-readonly: rgba(255, 255, 255, 0.03);
  --ui-tfc-shadow: 0 0 0 0.5px var(--aui-border, rgba(255, 255, 255, 0.14)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-tfc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.2)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-tfc-shadow-focus: 0 0 0 1px var(--aui-border-strong, rgba(255, 255, 255, 0.3)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-tfc-danger: var(--aui-danger, #ff8a7a);
  --ui-tfc-danger-edge: color-mix(in srgb, var(--aui-red, #ff6b5f) 50%, transparent);
  --ui-tfc-danger-edge-focus: rgba(255, 99, 105, 0.75);
  --ui-tfc-success: var(--aui-success, #7dcf9f);
  --ui-tfc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
:where(.dark, [data-theme="dark"]) .ui-tfc[data-readonly] .ui-tfc__box,
:where(.dark, [data-theme="dark"]) .ui-tfc[data-disabled] .ui-tfc__box { box-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.12); }
`;ne("d",Object.freeze(Object.defineProperty({__proto__:null,TextField:zt},Symbol.toStringTag,{value:"Module"})));function Lt({label:t,hint:r,error:n,prefix:i,suffix:s,size:g="md",optional:f=!1,clearable:j=!1,copyable:m=!1,counter:k=!1,onClear:d,onKeyDown:u,className:_,inputClassName:w,id:S,type:B="text",value:E,defaultValue:V,onChange:H,disabled:C,readOnly:A,maxLength:M,ref:y,"aria-describedby":l,...h}){const D=o.useId(),b=S??`${D}-input`,N=`${D}-message`,F=`${D}-count`,T=o.useRef(null),[re,J]=o.useState(String(V??"")),P=E!=null?String(E):re,Q=B==="password",[q,O]=o.useState(!1),[ee,G]=o.useState(!1),R=o.useRef(0);o.useEffect(()=>()=>window.clearTimeout(R.current),[]);const te=!!n||h["aria-invalid"]===!0||h["aria-invalid"]==="true",W=Ce(n)?n:Ce(r)?r:null,ae=k&&typeof M=="number",X=t==null&&!h["aria-label"]&&!h["aria-labelledby"]&&typeof h.placeholder=="string"?h.placeholder:void 0;o.useEffect(()=>{const v=T.current?.form;if(!v||E!==void 0)return;const Z=()=>window.setTimeout(()=>J(T.current?.value??""));return v.addEventListener("reset",Z),()=>v.removeEventListener("reset",Z)},[E]);const K=j&&!C&&!A&&P.length>0,$=Bt.includes(g)?g:"md",p=()=>{const v=T.current;v&&(Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value")?.set?.call(v,""),v.dispatchEvent(new Event("input",{bubbles:!0})),v.focus(),d?.())},L=async()=>{try{await navigator.clipboard.writeText(P)}catch{T.current?.select();return}G(!0),window.clearTimeout(R.current),R.current=window.setTimeout(()=>G(!1),1600)};return e.jsxs("div",{className:["ui-tf",_].filter(Boolean).join(" "),"data-size":$,"data-invalid":te||void 0,"data-disabled":C||void 0,"data-readonly":A||void 0,children:[e.jsx("style",{href:"ui-text-field",precedence:"default",children:Ht}),t!=null&&e.jsxs("div",{className:"ui-tf__head",children:[e.jsx("label",{className:"ui-tf__label",htmlFor:b,children:t}),f&&e.jsx("span",{className:"ui-tf__optional",children:"Optional"})]}),e.jsxs("div",{className:"ui-tf__box",onPointerDown:v=>{v.target===T.current||v.target.closest("button")||(v.preventDefault(),T.current?.focus())},children:[i!=null&&e.jsx("span",{className:"ui-tf__affix","data-side":"start",children:typeof i=="string"?e.jsx("span",{className:"ui-tf__affix-text",children:i}):i}),e.jsx("input",{...h,ref:v=>{T.current=v,typeof y=="function"?y(v):y&&(y.current=v)},id:b,className:["ui-tf__input",w].filter(Boolean).join(" "),type:Q&&q?"text":B,value:E,defaultValue:V,disabled:C,readOnly:A,maxLength:M,"aria-label":h["aria-label"]??X,"aria-invalid":te||void 0,"aria-describedby":[l,W?N:null,ae?F:null].filter(Boolean).join(" ")||void 0,dir:h.dir??"auto","data-revealed":Q?q?"true":"false":void 0,onKeyDown:v=>{v.key==="Escape"&&K&&(v.preventDefault(),p()),u?.(v)},onChange:v=>{E===void 0&&J(v.target.value),H?.(v)}}),s!=null&&e.jsx("span",{className:"ui-tf__affix","data-side":"end",children:s}),K&&e.jsx("button",{type:"button",className:"ui-tf__action","aria-label":"Clear",tabIndex:-1,onClick:p,children:e.jsx(At,{})}),Q&&!C&&e.jsx("button",{type:"button",className:"ui-tf__action","aria-label":q?"Hide password":"Show password","aria-pressed":q,onClick:()=>O(v=>!v),children:e.jsx("span",{className:"ui-tf__swap",children:q?e.jsx(Pt,{}):e.jsx(Ot,{})},q?"hide":"show")}),m&&e.jsx("button",{type:"button",className:"ui-tf__action","data-copied":ee||void 0,"aria-label":ee?"Copied":"Copy",onClick:L,disabled:C||!P,children:e.jsx("span",{className:"ui-tf__swap",children:ee?e.jsx(Ft,{}):e.jsx(Rt,{})},ee?"done":"copy")}),m&&e.jsx("span",{className:"ui-tf__sr",role:"status",children:ee?"Copied":""})]}),(W||ae)&&e.jsxs("div",{className:"ui-tf__foot",children:[e.jsx("p",{className:"ui-tf__message",id:N,dir:"auto","aria-live":Ce(n)?"polite":void 0,children:W},Ce(n)?"error":"hint"),ae&&e.jsxs("span",{className:"ui-tf__count",id:F,"data-full":P.length===M||void 0,"data-over":P.length>M||void 0,children:[P.length,"/",M]})]})]})}const Bt=["sm","md","lg"],Ce=t=>t!=null&&typeof t!="boolean"&&t!=="";function At(){return e.jsx("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"currentColor","aria-hidden":"true",children:e.jsx("path",{d:"M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm3.53 12.22a.75.75 0 1 1-1.06 1.06L12 13.06l-2.47 2.47a.75.75 0 0 1-1.06-1.06L10.94 12 8.47 9.53a.75.75 0 0 1 1.06-1.06L12 10.94l2.47-2.47a.75.75 0 1 1 1.06 1.06L13.06 12l2.47 2.47Z"})})}function Ot(){return e.jsxs("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[e.jsx("path",{d:"M21.544 11.045C21.848 11.471 22 11.685 22 12c0 .316-.152.529-.456.955C20.178 14.871 16.689 19 12 19c-4.69 0-8.178-4.13-9.544-6.045C2.152 12.529 2 12.315 2 12c0-.316.152-.529.456-.955C3.822 9.129 7.311 5 12 5c4.69 0 8.178 4.13 9.544 6.045Z"}),e.jsx("path",{d:"M15 12a3 3 0 1 0-6 0 3 3 0 0 0 6 0Z"})]})}function Pt(){return e.jsxs("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[e.jsx("path",{d:"M19.439 15.439c.996-.91 1.719-1.82 2.105-2.36.304-.426.456-.64.456-.955 0-.316-.152-.529-.456-.955C20.178 9.253 16.689 5.124 12 5.124c-.908 0-1.77.155-2.582.418M6.74 6.869c-2.09 1.267-3.6 3.083-4.284 4.04-.304.426-.456.64-.456.955 0 .316.152.529.456.955C3.822 14.735 7.311 18.864 12 18.864c2.008 0 3.786-.757 5.26-1.746"}),e.jsx("path",{d:"M9.858 10a2.98 2.98 0 0 0-.858 2.124 3 3 0 0 0 5.124 2.12M3 3l18 18"})]})}function Rt(){return e.jsxs("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[e.jsx("path",{d:"M9 15c0-2.828 0-4.243.879-5.121C10.757 9 12.172 9 15 9h1c2.828 0 4.243 0 5.121.879C22 10.757 22 12.172 22 15v1c0 2.828 0 4.243-.879 5.121C20.243 22 18.828 22 16 22h-1c-2.828 0-4.243 0-5.121-.879C9 20.243 9 18.828 9 16v-1Z"}),e.jsx("path",{d:"M17 9c-.003-2.957-.047-4.489-.908-5.538a4 4 0 0 0-.554-.554C14.43 2 12.788 2 9.5 2c-3.287 0-4.931 0-6.038.908a4 4 0 0 0-.554.554C2 4.57 2 6.212 2 9.5c0 3.287 0 4.931.908 6.038a4 4 0 0 0 .554.554c1.05.86 2.58.906 5.538.908"})]})}function Ft(){return e.jsx("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:e.jsx("path",{className:"ui-tf__check",d:"M5 12.5 9.5 17 19 7",pathLength:1})})}const Ht=`
/* Colors and motion as variables – override them on .ui-tf (see Theming in the docs) */
.ui-tf {
  --ui-tf-ink: var(--aui-ink, #171717);
  --ui-tf-text: #404040;
  --ui-tf-muted: var(--aui-muted, #8f8f8f);
  --ui-tf-faint: var(--aui-placeholder, #b5b5b5);
  --ui-tf-surface: var(--aui-surface, #ffffff);
  --ui-tf-line: var(--aui-border, #e6e6e8);
  --ui-tf-edge: var(--aui-border-strong, #d4d4d8);
  --ui-tf-edge-focus: var(--aui-border-strong, #b4b4bb);
  --ui-tf-wash: #f4f4f5;
  --ui-tf-readonly: #fafafa;
  --ui-tf-danger: var(--aui-danger, #c4320a);
  --ui-tf-danger-edge: #ff8a7a;
  --ui-tf-danger-edge-focus: #f04438;
  --ui-tf-danger-wash: color-mix(in srgb, var(--aui-red, #f04438) 4%, transparent);
  --ui-tf-success: var(--aui-success, #1e8a4f);
  --ui-tf-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-tf-ease: cubic-bezier(0.22, 1, 0.36, 1);

  --h: 36px;
  --px: 12px;
  --fs: 13.5px;
  --radius: var(--aui-radius, 10px);

  display: flex;
  flex-direction: column;
  gap: 7px;
  min-width: 0;
  font-family: var(--aui-font, "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13.5px;
  line-height: 20px;
  color: var(--ui-tf-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-tf[data-size="sm"] { --h: 32px; --px: 10px; --fs: 13px; --radius: calc(var(--aui-radius, 10px) - 1px); }
.ui-tf[data-size="lg"] { --h: 40px; --px: 14px; --fs: 14px; --radius: calc(var(--aui-radius, 10px) + 2px); }
/* Touch screens: a comfortable tap height, and 16px text so iOS doesn't zoom in on focus */
@media (pointer: coarse) {
  .ui-tf { --fs: 16px; }
  .ui-tf[data-size="sm"] { --h: 36px; }
  .ui-tf[data-size="md"] { --h: 40px; }
  .ui-tf[data-size="lg"] { --h: 44px; }
}

.ui-tf__head { display: flex; align-items: baseline; gap: 6px; min-width: 0; padding: 0 2px; }
.ui-tf__label { min-width: 0; font-size: 13px; font-weight: 500; color: var(--ui-tf-ink); overflow-wrap: anywhere; cursor: default; }
.ui-tf__optional { flex: none; font-size: 12px; line-height: 16px; color: var(--ui-tf-muted); }

/* The box: white with a 1px gray edge; hover and focus only darken that edge */
.ui-tf__box {
  display: flex;
  align-items: center;
  gap: 6px;
  box-sizing: border-box;
  height: var(--h);
  min-width: 0;
  padding-block: 0;
  padding-inline: var(--px) calc(var(--px) - 6px);
  border-radius: var(--radius);
  background: var(--ui-tf-surface);
  box-shadow: 0 0 0 1px var(--ui-tf-line), 0 1px 2px rgba(0, 0, 0, 0.04);
  cursor: text;
  transition: box-shadow 160ms ease, background-color 160ms ease;
}
.ui-tf__box:not(:has(.ui-tf__action)) { padding-inline-end: var(--px); }
.ui-tf__box:hover { box-shadow: 0 0 0 1px var(--ui-tf-edge), 0 1px 2px rgba(0, 0, 0, 0.04); }
.ui-tf__box:focus-within { box-shadow: 0 0 0 1px var(--ui-tf-edge-focus), 0 1px 2px rgba(0, 0, 0, 0.04); }
.ui-tf[data-invalid] .ui-tf__box { background: var(--ui-tf-danger-wash); box-shadow: 0 0 0 1px var(--ui-tf-danger-edge), 0 1px 2px rgba(0, 0, 0, 0.04); animation: ui-tf-nudge 320ms var(--ui-tf-ease); }
.ui-tf[data-invalid] .ui-tf__box:focus-within { box-shadow: 0 0 0 1px var(--ui-tf-danger-edge-focus), 0 1px 2px rgba(0, 0, 0, 0.04); }
.ui-tf[data-readonly] .ui-tf__box { background: var(--ui-tf-readonly); box-shadow: 0 0 0 1px var(--ui-tf-line); cursor: default; }
.ui-tf[data-disabled] .ui-tf__box { background: var(--ui-tf-readonly); box-shadow: 0 0 0 1px var(--ui-tf-line); cursor: not-allowed; }
.ui-tf[data-disabled] { opacity: 0.55; }

.ui-tf__input {
  flex: 1;
  min-width: 0;
  height: 100%;
  margin: 0;
  padding: 0;
  border: 0;
  outline: 0;
  background: transparent;
  font: inherit;
  font-size: var(--fs);
  color: var(--ui-tf-ink);
  text-overflow: ellipsis;
  -webkit-appearance: none;
  appearance: none;
}
/* Next to a prefix or suffix the value keeps at least 6em – they shrink first */
.ui-tf__box:has(> .ui-tf__affix) .ui-tf__input { flex: 1 0 6em; min-width: 6em; }
.ui-tf__input::placeholder { color: var(--ui-tf-faint); opacity: 1; }
.ui-tf__input:disabled { cursor: not-allowed; }
.ui-tf__input[type="search"]::-webkit-search-cancel-button { display: none; }
.ui-tf__input[type="number"] { -moz-appearance: textfield; font-variant-numeric: tabular-nums; }
.ui-tf__input[type="number"]::-webkit-inner-spin-button,
.ui-tf__input[type="number"]::-webkit-outer-spin-button { -webkit-appearance: none; margin: 0; }
/* Revealing a password: the characters come out of a short blur */
.ui-tf__input[data-revealed] { animation: ui-tf-reveal 260ms var(--ui-tf-ease); }
.ui-tf__input[data-revealed="false"] { animation-name: ui-tf-reveal-hide; }

/* Prefix and suffix: quiet text or an icon inside the box */
.ui-tf__affix {
  display: inline-flex;
  flex: 0 1 auto;
  align-items: center;
  min-width: 0;
  max-width: 70%;
  font-size: var(--fs);
  color: var(--ui-tf-muted);
  white-space: nowrap;
  user-select: none;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ui-tf__affix[data-side="start"] { margin-inline-end: -6px; }
.ui-tf__affix[data-side="end"] { max-width: 40%; margin-inline-start: -6px; }
/* A long prefix loses its start: "…/workspaces/" stays next to the value */
.ui-tf__affix-text { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ui-tf__affix[data-side="start"]:dir(ltr) .ui-tf__affix-text { direction: rtl; text-align: left; }
.ui-tf__affix[data-side="start"]:dir(ltr) .ui-tf__affix-text::after { content: "\\200E"; }
.ui-tf__affix[data-side]:has(> svg) { margin: 0; color: var(--ui-tf-muted); }
.ui-tf__affix > svg { display: block; width: 16px; height: 16px; flex: none; }

/* Clear, reveal and copy: small buttons at the end */
.ui-tf__action {
  display: grid;
  place-items: center;
  flex: none;
  width: calc(var(--h) - 10px);
  height: calc(var(--h) - 10px);
  position: relative;
  max-width: 28px;
  max-height: 28px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 7px;
  background: transparent;
  color: var(--ui-tf-muted);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 140ms ease, color 140ms ease;
}
.ui-tf__action + .ui-tf__action { margin-left: -4px; }
/* Touch screens: bigger buttons and a hit area that reaches past them */
@media (pointer: coarse) {
  .ui-tf__action { width: 32px; height: 32px; max-width: none; max-height: none; }
  .ui-tf__action::before { content: ""; position: absolute; inset: -4px; }
}
.ui-tf__action:hover:not(:disabled) { background: var(--ui-tf-wash); color: var(--ui-tf-ink); }
.ui-tf__action:focus-visible { outline: 2px solid var(--ui-tf-focus); outline-offset: -2px; }
.ui-tf__action:disabled { opacity: 0.4; cursor: default; }
.ui-tf__action[data-copied] { color: var(--ui-tf-success); }
.ui-tf__action svg { display: block; }
.ui-tf__swap { display: grid; animation: ui-tf-swap 280ms var(--ui-tf-ease); }
.ui-tf__check { stroke-dasharray: 1; animation: ui-tf-draw 320ms 60ms var(--ui-tf-ease) both; }

/* Under the field: the hint, or the error in its place, and the count */
.ui-tf__foot { display: flex; align-items: flex-start; gap: 12px; min-width: 0; padding: 0 2px; }
.ui-tf__message {
  flex: 1;
  min-width: 0;
  margin: 0;
  font-size: 12.5px;
  line-height: 17px;
  color: var(--ui-tf-muted);
  overflow-wrap: anywhere;
  animation: ui-tf-message 260ms var(--ui-tf-ease);
}
.ui-tf[data-invalid] .ui-tf__message { color: var(--ui-tf-danger); }
.ui-tf__count { flex: none; margin-left: auto; font-size: 12px; line-height: 17px; font-variant-numeric: tabular-nums; color: var(--ui-tf-faint); transition: color 140ms ease; }
.ui-tf__count[data-over] { color: var(--ui-tf-danger); }
.ui-tf__sr { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }
.ui-tf__count[data-full] { color: var(--ui-tf-text); }

@keyframes ui-tf-nudge {
  30% { transform: translateX(-3px); }
  65% { transform: translateX(2px); }
}
@keyframes ui-tf-message {
  from { opacity: 0; transform: translateY(-3px); filter: blur(2px); }
}
@keyframes ui-tf-reveal {
  from { filter: blur(4px); opacity: 0.4; }
}
@keyframes ui-tf-reveal-hide {
  from { filter: blur(3px); opacity: 0.5; }
}
@keyframes ui-tf-swap {
  from { opacity: 0; transform: scale(0.6); filter: blur(2px); }
}
@keyframes ui-tf-draw {
  from { stroke-dashoffset: 1; }
  to { stroke-dashoffset: 0; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-tf *, .ui-tf[data-invalid] .ui-tf__box { animation-duration: 1ms !important; }
  .ui-tf__box { transition-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tf {
  --ui-tf-ink: var(--aui-ink, #ededed);
  --ui-tf-text: #c8c8cc;
  --ui-tf-muted: var(--aui-muted, #8b8b92);
  --ui-tf-faint: var(--aui-placeholder, #5c5c63);
  --ui-tf-surface: var(--aui-surface, #19191b);
  --ui-tf-line: var(--aui-border, #2a2a2e);
  --ui-tf-edge: var(--aui-border-strong, #3a3a40);
  --ui-tf-edge-focus: var(--aui-border-strong, #4e4e55);
  --ui-tf-wash: #26262a;
  --ui-tf-readonly: #151517;
  --ui-tf-danger: var(--aui-danger, #ff8a7a);
  --ui-tf-danger-edge: color-mix(in srgb, var(--aui-red, #ff6b5f) 45%, transparent);
  --ui-tf-danger-edge-focus: rgba(255, 99, 105, 0.75);
  --ui-tf-danger-wash: color-mix(in srgb, var(--aui-red, #ff6b5f) 6%, transparent);
  --ui-tf-success: var(--aui-success, #7dcf9f);
  --ui-tf-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;ne("e",Object.freeze(Object.defineProperty({__proto__:null,TextField:Lt},Symbol.toStringTag,{value:"Module"})));const Oe=1440,Pe=t=>String(t).padStart(2,"0"),ze=t=>{const r=typeof t=="string"?t.trim().match(/^(\d{1,2}):(\d{2})(?::\d{2}(?:\.\d+)?)?$/):null;if(!r)return null;const n=Number(r[1]),i=Number(r[2]);return n<24&&i<60?n*60+i:null},Re=t=>`${Pe(Math.floor(t/60))}:${Pe(t%60)}`,me=t=>t.toLowerCase().replace(/[.\s\u00a0\u202f]/g,""),Ut=[1632,1776,2406,2534,2662,2790,2918,3046,3174,3302,3430,3664,3792,3872,4160,6112,6160,65296],Te=t=>t.replace(/\p{Nd}/gu,r=>{const n=r.codePointAt(0),i=Ut.find(s=>n>=s&&n<=s+9);return i==null?r:String(n-i)});function Wt(t){if(t)try{return Intl.getCanonicalLocales(t)[0]}catch{return}}function Fe(t,r,n){const i=Te(t).trim().toLowerCase();if(!i)return null;let s="",g="",f,j=0;const m=i.match(/^(\D*?)\s*(\d{1,2})(?:\s*[:.h]\s*(\d{2}))?\s*(\D*)$/),k=m?null:i.match(/^(\D*?)\s*(\d{3,4})\s*(\D*)$/);if(m)[,s,,,g]=m,f=Number(m[2]),j=m[3]?Number(m[3]):0;else if(k)[,s,,g]=k,f=Number(k[2].slice(0,-2)),j=Number(k[2].slice(-2));else return null;const d=me(s),u=me(g);if(d&&u)return null;const _=d||u,w=_?r.has(_)?"am":n.has(_)?"pm":void 0:null;if(w===void 0||j>59)return null;if(w){if(f<1||f>12)return null;f=f%12+(w==="pm"?12:0)}else if(f===24&&j===0)f=0;else if(f>23)return null;return f*60+j}function Kt({value:t,defaultValue:r=null,onChange:n,step:i=15,min:s,max:g,hourCycle:f,locale:j,placeholder:m,label:k,hint:d,error:u,optional:_=!1,size:w="md",disabled:S=!1,name:B,required:E,id:V,className:H,"aria-label":C,ref:A}){const M=o.useId(),y=V??`${M}-input`,l=`${M}-list`,h=`${M}-label`,D=`${M}-message`,b=a=>`${M}-option-${a}`,N=Wt(j),{format:F,am:T,pm:re}=o.useMemo(()=>{const a=f===12||f===24?f===12:/h1[12]/.test(new Intl.DateTimeFormat(N,{hour:"numeric"}).resolvedOptions().hourCycle??""),x=new Intl.DateTimeFormat(N,{hour:a?"numeric":"2-digit",minute:"2-digit",hourCycle:a?"h12":"h23"}),Y=ce=>{const ge=new Intl.DateTimeFormat(N,{hour:"numeric",hourCycle:"h12"}).formatToParts(new Date(2e3,0,1,ce)).find(Ae=>Ae.type==="dayPeriod");return ge?me(ge.value):""};return{format:ce=>x.format(new Date(2e3,0,1,Math.floor(ce/60),ce%60)),am:new Set(["a","am",Y(1)].filter(Boolean)),pm:new Set(["p","pm",Y(13)].filter(Boolean))}},[N,f]),J=Number.isFinite(i)?Math.min(Oe,Math.max(1,Math.round(i))):15,P=ze(s)??0,Q=ze(g),q=Q!=null&&Q>=P?Q:Oe-1,O=o.useMemo(()=>{const a=[];for(let x=P;x<=q;x+=J)a.push(x);return a},[P,q,J]),[ee,G]=o.useState(()=>ze(r)),R=t!==void 0?ze(t):ee,te=R!=null?F(R):"",[W,ae]=o.useState(te),[X,K]=o.useState(!1),[$,p]=o.useState(!1),[L,v]=o.useState(-1),[Z,le]=o.useState(null),oe=o.useRef(!1),c=o.useRef(!1),z=o.useRef(null),I=o.useRef(null),U=o.useRef(null),de=X?W:te,ue=!!u,ie=Se(u)?u:Se(d)?d:null,pe=Yt.includes(w)?w:"md",be=a=>{const x=O.findIndex(Y=>Y>=a);return x<0?O.length-1:x},De=()=>{const a=new Date;return a.getHours()*60+a.getMinutes()},fe=a=>{if(S||!O.length)return;const x=R!=null?O.indexOf(R):-1;v(x>=0?x:be(R??De())),oe.current=!1,c.current=!0,p(!0)},se=()=>{p(!1),le(null)},xe=a=>{t===void 0&&G(a),a!==R&&n?.(a==null?null:Re(a)),K(!1)},_e=a=>{a<0||a>=O.length||(xe(O[a]),se())},we=()=>{if(!X)return;const a=W.trim()?Fe(W,T,re):null;W.trim()?a!=null&&a>=P&&a<=q?xe(a):K(!1):xe(null)},Ee=a=>{if(ae(a),K(!0),oe.current=!1,!O.length)return;const x=a.trim()?Fe(a,T,re):null,Y=me(Te(a)),ce=x!=null?be(x):Y?O.findIndex(ge=>me(Te(F(ge))).startsWith(Y)):-1;$||(c.current=!0,p(!0)),ce>=0&&v(ce)};o.useLayoutEffect(()=>{const a=U.current;if(!$||!a)return;"showPopover"in a&&!a.matches(":popover-open")&&a.showPopover();const x=Y=>{Y?.type==="scroll"&&Y.target instanceof Node&&a.contains(Y.target)||I.current&&Vt(a,I.current)};return x(),window.addEventListener("resize",x),window.addEventListener("scroll",x,!0),()=>{window.removeEventListener("resize",x),window.removeEventListener("scroll",x,!0),"hidePopover"in a&&a.isConnected&&a.matches(":popover-open")&&a.hidePopover()}},[$]),o.useLayoutEffect(()=>{if(!$||L<0)return;const a=U.current,x=a?.querySelector(`[data-index="${L}"]`);!a||!x||(le({top:x.offsetTop,height:x.offsetHeight}),c.current?(a.scrollTop=x.offsetTop-(a.clientHeight-x.offsetHeight)/2,c.current=!1):x.scrollIntoView({block:"nearest"}))},[L,$]),o.useEffect(()=>{if(!$)return;const a=x=>{const Y=x.target;I.current?.contains(Y)||U.current?.contains(Y)||se()};return document.addEventListener("pointerdown",a,!0),()=>document.removeEventListener("pointerdown",a,!0)},[$]);const he=a=>{if(!$)return fe();oe.current=!0,v(x=>Math.min(O.length-1,Math.max(0,(x<0?0:x)+a)))},Le=a=>{if(S)return;const x=Math.max(1,Math.round(60/J));switch(a.key){case"ArrowDown":a.preventDefault(),a.altKey&&!$?fe():he(1);break;case"ArrowUp":a.preventDefault(),he(-1);break;case"PageDown":if(!$)return;a.preventDefault(),he(x);break;case"PageUp":if(!$)return;a.preventDefault(),he(-x);break;case"Enter":$&&oe.current&&L>=0?(a.preventDefault(),_e(L)):(X||$)&&(a.preventDefault(),we(),se());break;case"Escape":$?(a.preventDefault(),a.stopPropagation(),se()):X&&(a.preventDefault(),K(!1));break;case"Tab":se();break}},Be=m??F(540);return e.jsxs("div",{className:["ui-tpkc",H].filter(Boolean).join(" "),"data-size":pe,"data-open":$||void 0,"data-invalid":ue||void 0,"data-disabled":S||void 0,children:[e.jsx("style",{href:"ui-time-picker-clean",precedence:"default",children:Xt}),k!=null&&e.jsxs("div",{className:"ui-tpkc__head",children:[e.jsx("label",{className:"ui-tpkc__label",id:h,htmlFor:y,children:k}),_&&e.jsx("span",{className:"ui-tpkc__optional",children:"Optional"})]}),e.jsxs("div",{ref:I,className:"ui-tpkc__box",onClick:()=>z.current?.focus(),children:[e.jsx("span",{className:"ui-tpkc__icon","aria-hidden":"true",children:e.jsx(qt,{})}),e.jsx("input",{ref:a=>{z.current=a,typeof A=="function"?A(a):A&&(A.current=a)},id:y,className:"ui-tpkc__input",type:"text",role:"combobox",inputMode:"text",autoComplete:"off",autoCorrect:"off",spellCheck:!1,"aria-autocomplete":"list","aria-expanded":$,"aria-controls":l,"aria-activedescendant":$&&L>=0?b(L):void 0,"aria-label":C,"aria-describedby":ie?D:void 0,"aria-invalid":ue||void 0,"aria-required":E||void 0,placeholder:Be,disabled:S,value:de,onChange:a=>Ee(a.target.value),onKeyDown:Le,onPointerDown:()=>!$&&fe(),onBlur:()=>{we(),se()}}),e.jsx("button",{type:"button",className:"ui-tpkc__toggle",tabIndex:-1,"aria-label":$?"Hide times":"Show times",disabled:S,onPointerDown:a=>a.preventDefault(),onClick:a=>{a.stopPropagation(),z.current?.focus(),$?se():fe()},children:e.jsx(Zt,{})})]}),B&&e.jsx("input",{type:"hidden",name:B,value:R!=null?Re(R):""}),$&&e.jsxs("div",{ref:U,id:l,className:"ui-tpkc__list",role:"listbox","aria-labelledby":k!=null?h:void 0,"aria-label":k==null?C??"Times":void 0,popover:"manual",children:[Z&&e.jsx("span",{className:"ui-tpkc__glow","aria-hidden":"true",style:{transform:`translateY(${Z.top}px)`,height:Z.height}}),O.map((a,x)=>e.jsxs("div",{id:b(x),className:"ui-tpkc__option",role:"option","data-index":x,"aria-selected":a===R,"data-active":x===L||void 0,onPointerMove:()=>{oe.current=!0,x!==L&&v(x)},onPointerDown:Y=>Y.preventDefault(),onClick:()=>_e(x),children:[e.jsx("span",{className:"ui-tpkc__time",children:F(a)}),e.jsx("span",{className:"ui-tpkc__check","aria-hidden":"true",children:a===R&&e.jsx(Gt,{})})]},a))]}),ie&&e.jsx("p",{className:"ui-tpkc__message",id:D,"aria-live":Se(u)?"polite":void 0,children:ie},Se(u)?"error":"hint")]})}const Yt=["sm","md","lg"],Se=t=>t!=null&&typeof t!="boolean"&&t!=="";function Vt(t,r){const n=r.getBoundingClientRect(),i=4,s=8,g=document.documentElement.clientWidth||window.innerWidth,f=window.innerHeight,j=Math.min(Math.max(n.width,120),g-2*s);t.style.width=`${j}px`;const m=Math.min(t.scrollHeight,264),k=f-n.bottom-i-s,d=n.top-i-s,u=k<Math.min(m,160)&&d>k,_=Math.max(120,Math.min(264,u?d:k));t.style.maxHeight=`${_}px`;const w=Math.min(m,_);t.style.left=`${Math.round(Math.min(Math.max(s,n.left),g-s-j))}px`,t.style.top=`${Math.round(u?n.top-i-w:n.bottom+i)}px`,t.toggleAttribute("data-up",u)}function qt(){return e.jsxs("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[e.jsx("circle",{cx:"12",cy:"12",r:"10"}),e.jsx("path",{d:"M12 8V12L14 14"})]})}function Zt(){return e.jsx("svg",{viewBox:"0 0 24 24",width:"14",height:"14",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:e.jsx("path",{d:"M18 9C18 9 13.58 15 12 15C10.42 15 6 9 6 9"})})}function Gt(){return e.jsx("svg",{viewBox:"0 0 24 24",width:"14",height:"14",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:e.jsx("path",{className:"ui-tpkc__tick",d:"M5 14L8.5 17.5L19 6.5",pathLength:1})})}const Xt=`
/* Colors and motion as variables – override them on .ui-tpkc (see Theming in the docs) */
.ui-tpkc {
  --ui-tpkc-title: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-tpkc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-tpkc-subtle: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-tpkc-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.3));
  --ui-tpkc-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-tpkc-surface: var(--aui-surface, #ffffff);
  --ui-tpkc-menu: var(--aui-overlay, var(--aui-surface, #ffffff));
  --ui-tpkc-glow: rgba(0, 0, 0, 0.045);
  --ui-tpkc-readonly: rgba(0, 0, 0, 0.02);
  --ui-tpkc-shadow: 0 0 0 0.5px var(--aui-border, rgba(0, 0, 0, 0.08)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-tpkc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.13)), 0 1px 1px -1px rgba(0, 0, 0, 0.12), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  --ui-tpkc-edge-focus: 0 0 0 1px var(--aui-border-strong, rgba(0, 0, 0, 0.28)), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  --ui-tpkc-shadow-menu: var(--aui-shadow-popover, 0 0 0 0.5px rgba(0, 0, 0, 0.08), 0 8px 24px -6px rgba(0, 0, 0, 0.14), 0 2px 6px -2px rgba(0, 0, 0, 0.06));
  --ui-tpkc-danger: var(--aui-danger, #c4320a);
  --ui-tpkc-danger-edge: color-mix(in srgb, var(--aui-red, #f04438) 55%, transparent);
  --ui-tpkc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-tpkc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

  --h: 32px;
  --px: 10px;
  --fs: 13px;
  --radius: var(--aui-radius, 7px);

  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-tpkc-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-tpkc[data-size="sm"] { --h: 28px; --px: 8px; --radius: calc(var(--aui-radius, 7px) - 1px); }
.ui-tpkc[data-size="lg"] { --h: 36px; --px: 12px; --fs: 14px; --radius: calc(var(--aui-radius, 7px) + 1px); }
/* Touch screens: a comfortable tap height, and 16px text so iOS doesn't zoom in on focus */
@media (pointer: coarse) {
  .ui-tpkc { --fs: 16px; }
  .ui-tpkc[data-size="sm"] { --h: 34px; }
  .ui-tpkc[data-size="md"] { --h: 38px; }
  .ui-tpkc[data-size="lg"] { --h: 40px; }
}
.ui-tpkc *, .ui-tpkc *::before, .ui-tpkc *::after { box-sizing: border-box; }

.ui-tpkc__head { display: flex; align-items: baseline; gap: 6px; min-width: 0; }
.ui-tpkc__label { min-width: 0; font-weight: 500; color: var(--ui-tpkc-title); overflow-wrap: anywhere; cursor: default; }
.ui-tpkc__optional { flex: none; font-size: 12px; line-height: 16px; color: var(--ui-tpkc-subtle); }

/* The field: white, a hairline edge that firms up on hover and while typing – no ring on a text field */
.ui-tpkc__box {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  height: var(--h);
  min-width: 0;
  padding: 0 calc(var(--px) - 6px) 0 var(--px);
  border-radius: var(--radius);
  background: var(--ui-tpkc-surface);
  box-shadow: var(--ui-tpkc-shadow);
  cursor: text;
  transition: box-shadow 140ms ease, background-color 140ms ease;
}
.ui-tpkc__box:hover { box-shadow: var(--ui-tpkc-shadow-hover); }
.ui-tpkc__box:focus-within, .ui-tpkc[data-open] .ui-tpkc__box { box-shadow: var(--ui-tpkc-edge-focus); }
.ui-tpkc[data-invalid] .ui-tpkc__box { box-shadow: 0 0 0 1px var(--ui-tpkc-danger-edge), 0 1px 2px 0 rgba(0, 0, 0, 0.05); }
.ui-tpkc[data-disabled] .ui-tpkc__box { background: var(--ui-tpkc-readonly); box-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06); cursor: not-allowed; }
.ui-tpkc[data-disabled] { opacity: 0.55; }
.ui-tpkc__icon { display: grid; flex: none; place-items: center; width: 16px; height: 16px; color: var(--ui-tpkc-icon); }
.ui-tpkc__icon svg { display: block; }
.ui-tpkc__input {
  flex: 1;
  width: 100%;
  min-width: 0;
  height: 100%;
  margin: 0;
  padding: 0;
  border: 0;
  outline: none;
  background: none;
  font: inherit;
  font-size: var(--fs);
  font-variant-numeric: tabular-nums;
  color: var(--ui-tpkc-ink);
  text-overflow: ellipsis;
}
.ui-tpkc__input::placeholder { color: var(--ui-tpkc-faint); opacity: 1; }
.ui-tpkc__input:disabled { cursor: not-allowed; }
.ui-tpkc__toggle {
  display: grid;
  flex: none;
  place-items: center;
  width: 24px;
  height: 24px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 5px;
  background: none;
  color: var(--ui-tpkc-icon);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 120ms ease, color 120ms ease;
}
.ui-tpkc__toggle svg { display: block; transition: transform 240ms var(--ui-tpkc-ease); }
.ui-tpkc__toggle:hover:not(:disabled) { background: var(--ui-tpkc-glow); color: var(--ui-tpkc-ink); }
.ui-tpkc__toggle:focus-visible { outline: 2px solid var(--ui-tpkc-focus); outline-offset: -2px; }
.ui-tpkc__toggle:disabled { cursor: not-allowed; }
.ui-tpkc[data-open] .ui-tpkc__toggle svg { transform: rotate(180deg); }

/* The list: a white card in the top layer, at the field's edge */
.ui-tpkc__list {
  position: fixed;
  inset: auto;
  z-index: 1000;
  margin: 0;
  padding: 4px;
  border: 0;
  border-radius: 10px;
  background: var(--ui-tpkc-menu);
  box-shadow: var(--ui-tpkc-shadow-menu);
  color: var(--ui-tpkc-ink);
  font: inherit;
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
  transform-origin: top center;
  animation: ui-tpkc-in 200ms var(--ui-tpkc-ease) both;
}
.ui-tpkc__list[data-up] { transform-origin: bottom center; animation-name: ui-tpkc-in-up; }
.ui-tpkc__list::backdrop { display: none; }

/* One soft highlight that glides between the rows */
.ui-tpkc__glow {
  position: absolute;
  top: 0;
  left: 4px;
  right: 4px;
  border-radius: 6px;
  background: var(--ui-tpkc-glow);
  pointer-events: none;
  transition: transform 160ms var(--ui-tpkc-ease), height 160ms var(--ui-tpkc-ease);
}

.ui-tpkc__option {
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
  height: 32px;
  padding: 0 8px;
  border-radius: 6px;
  font-size: 13px;
  line-height: 20px;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  cursor: pointer;
  user-select: none;
}
.ui-tpkc__time { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.ui-tpkc__option[aria-selected="true"] .ui-tpkc__time { font-weight: 500; }
.ui-tpkc__check { display: grid; flex: none; place-items: center; width: 16px; height: 16px; color: var(--ui-tpkc-ink); }
.ui-tpkc__check svg { display: block; }
.ui-tpkc__tick { stroke-dasharray: 1; animation: ui-tpkc-draw 280ms 40ms var(--ui-tpkc-ease) both; }
@media (pointer: coarse) {
  .ui-tpkc__option { height: 40px; font-size: 15px; }
  .ui-tpkc__toggle { width: 32px; height: 32px; }
}

.ui-tpkc__message { margin: 0; font-size: 12px; line-height: 16px; color: var(--ui-tpkc-subtle); overflow-wrap: anywhere; animation: ui-tpkc-message 260ms var(--ui-tpkc-ease); }
.ui-tpkc[data-invalid] .ui-tpkc__message { color: var(--ui-tpkc-danger); }

@keyframes ui-tpkc-in { from { opacity: 0; transform: translateY(-4px) scale(0.98); } }
@keyframes ui-tpkc-in-up { from { opacity: 0; transform: translateY(4px) scale(0.98); } }
@keyframes ui-tpkc-draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
@keyframes ui-tpkc-message { from { opacity: 0; transform: translateY(-3px); filter: blur(2px); } }

@media (prefers-reduced-motion: reduce) {
  .ui-tpkc *, .ui-tpkc *::before, .ui-tpkc *::after { animation-duration: 1ms !important; transition-duration: 1ms !important; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tpkc {
  --ui-tpkc-title: var(--aui-ink, rgba(255, 255, 255, 0.92));
  --ui-tpkc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-tpkc-subtle: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-tpkc-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.3));
  --ui-tpkc-icon: var(--aui-muted, rgba(255, 255, 255, 0.5));
  --ui-tpkc-surface: var(--aui-surface, #1c1c1e);
  --ui-tpkc-menu: var(--aui-overlay, var(--aui-surface, #1f1f22));
  --ui-tpkc-glow: rgba(255, 255, 255, 0.07);
  --ui-tpkc-readonly: rgba(255, 255, 255, 0.03);
  --ui-tpkc-shadow: 0 0 0 0.5px var(--aui-border, rgba(255, 255, 255, 0.14)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-tpkc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.2)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-tpkc-edge-focus: 0 0 0 1px var(--aui-border-strong, rgba(255, 255, 255, 0.3)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-tpkc-shadow-menu: var(--aui-shadow-popover, 0 0 0 0.5px rgba(255, 255, 255, 0.12), 0 12px 32px -8px rgba(0, 0, 0, 0.6));
  --ui-tpkc-danger: var(--aui-danger, #ff8a7a);
  --ui-tpkc-danger-edge: color-mix(in srgb, var(--aui-red, #ff6b5f) 50%, transparent);
  --ui-tpkc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  color-scheme: dark;
}
:where(.dark, [data-theme="dark"]) .ui-tpkc[data-disabled] .ui-tpkc__box { box-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.12); }
`;ne("f",Object.freeze(Object.defineProperty({__proto__:null,TimePicker:Kt},Symbol.toStringTag,{value:"Module"})));const He=1440,Ue=t=>String(t).padStart(2,"0"),$e=t=>{const r=typeof t=="string"?t.trim().match(/^(\d{1,2}):(\d{2})(?::\d{2}(?:\.\d+)?)?$/):null;if(!r)return null;const n=Number(r[1]),i=Number(r[2]);return n<24&&i<60?n*60+i:null},We=t=>`${Ue(Math.floor(t/60))}:${Ue(t%60)}`,ve=t=>t.toLowerCase().replace(/[.\s\u00a0\u202f]/g,""),Jt=[1632,1776,2406,2534,2662,2790,2918,3046,3174,3302,3430,3664,3792,3872,4160,6112,6160,65296],Ie=t=>t.replace(/\p{Nd}/gu,r=>{const n=r.codePointAt(0),i=Jt.find(s=>n>=s&&n<=s+9);return i==null?r:String(n-i)});function Qt(t){if(t)try{return Intl.getCanonicalLocales(t)[0]}catch{return}}function Ke(t,r,n){const i=Ie(t).trim().toLowerCase();if(!i)return null;let s="",g="",f,j=0;const m=i.match(/^(\D*?)\s*(\d{1,2})(?:\s*[:.h]\s*(\d{2}))?\s*(\D*)$/),k=m?null:i.match(/^(\D*?)\s*(\d{3,4})\s*(\D*)$/);if(m)[,s,,,g]=m,f=Number(m[2]),j=m[3]?Number(m[3]):0;else if(k)[,s,,g]=k,f=Number(k[2].slice(0,-2)),j=Number(k[2].slice(-2));else return null;const d=ve(s),u=ve(g);if(d&&u)return null;const _=d||u,w=_?r.has(_)?"am":n.has(_)?"pm":void 0:null;if(w===void 0||j>59)return null;if(w){if(f<1||f>12)return null;f=f%12+(w==="pm"?12:0)}else if(f===24&&j===0)f=0;else if(f>23)return null;return f*60+j}function ea({value:t,defaultValue:r=null,onChange:n,step:i=15,min:s,max:g,hourCycle:f,locale:j,placeholder:m,label:k,hint:d,error:u,optional:_=!1,size:w="md",disabled:S=!1,name:B,required:E,id:V,className:H,"aria-label":C,ref:A}){const M=o.useId(),y=V??`${M}-input`,l=`${M}-list`,h=`${M}-label`,D=`${M}-message`,b=a=>`${M}-option-${a}`,N=Qt(j),{format:F,am:T,pm:re}=o.useMemo(()=>{const a=f===12||f===24?f===12:/h1[12]/.test(new Intl.DateTimeFormat(N,{hour:"numeric"}).resolvedOptions().hourCycle??""),x=new Intl.DateTimeFormat(N,{hour:a?"numeric":"2-digit",minute:"2-digit",hourCycle:a?"h12":"h23"}),Y=ce=>{const ge=new Intl.DateTimeFormat(N,{hour:"numeric",hourCycle:"h12"}).formatToParts(new Date(2e3,0,1,ce)).find(Ae=>Ae.type==="dayPeriod");return ge?ve(ge.value):""};return{format:ce=>x.format(new Date(2e3,0,1,Math.floor(ce/60),ce%60)),am:new Set(["a","am",Y(1)].filter(Boolean)),pm:new Set(["p","pm",Y(13)].filter(Boolean))}},[N,f]),J=Number.isFinite(i)?Math.min(He,Math.max(1,Math.round(i))):15,P=$e(s)??0,Q=$e(g),q=Q!=null&&Q>=P?Q:He-1,O=o.useMemo(()=>{const a=[];for(let x=P;x<=q;x+=J)a.push(x);return a},[P,q,J]),[ee,G]=o.useState(()=>$e(r)),R=t!==void 0?$e(t):ee,te=R!=null?F(R):"",[W,ae]=o.useState(te),[X,K]=o.useState(!1),[$,p]=o.useState(!1),[L,v]=o.useState(-1),[Z,le]=o.useState(null),oe=o.useRef(!1),c=o.useRef(!1),z=o.useRef(null),I=o.useRef(null),U=o.useRef(null),de=X?W:te,ue=!!u,ie=Me(u)?u:Me(d)?d:null,pe=ta.includes(w)?w:"md",be=a=>{const x=O.findIndex(Y=>Y>=a);return x<0?O.length-1:x},De=()=>{const a=new Date;return a.getHours()*60+a.getMinutes()},fe=a=>{if(S||!O.length)return;const x=R!=null?O.indexOf(R):-1;v(x>=0?x:be(R??De())),oe.current=!1,c.current=!0,p(!0)},se=()=>{p(!1),le(null)},xe=a=>{t===void 0&&G(a),a!==R&&n?.(a==null?null:We(a)),K(!1)},_e=a=>{a<0||a>=O.length||(xe(O[a]),se())},we=()=>{if(!X)return;const a=W.trim()?Ke(W,T,re):null;W.trim()?a!=null&&a>=P&&a<=q?xe(a):K(!1):xe(null)},Ee=a=>{if(ae(a),K(!0),oe.current=!1,!O.length)return;const x=a.trim()?Ke(a,T,re):null,Y=ve(Ie(a)),ce=x!=null?be(x):Y?O.findIndex(ge=>ve(Ie(F(ge))).startsWith(Y)):-1;$||(c.current=!0,p(!0)),ce>=0&&v(ce)};o.useLayoutEffect(()=>{const a=U.current;if(!$||!a)return;"showPopover"in a&&!a.matches(":popover-open")&&a.showPopover();const x=Y=>{Y?.type==="scroll"&&Y.target instanceof Node&&a.contains(Y.target)||I.current&&aa(a,I.current)};return x(),window.addEventListener("resize",x),window.addEventListener("scroll",x,!0),()=>{window.removeEventListener("resize",x),window.removeEventListener("scroll",x,!0),"hidePopover"in a&&a.isConnected&&a.matches(":popover-open")&&a.hidePopover()}},[$]),o.useLayoutEffect(()=>{if(!$||L<0)return;const a=U.current,x=a?.querySelector(`[data-index="${L}"]`);!a||!x||(le({top:x.offsetTop,height:x.offsetHeight}),c.current?(a.scrollTop=x.offsetTop-(a.clientHeight-x.offsetHeight)/2,c.current=!1):x.scrollIntoView({block:"nearest"}))},[L,$]),o.useEffect(()=>{if(!$)return;const a=x=>{const Y=x.target;I.current?.contains(Y)||U.current?.contains(Y)||se()};return document.addEventListener("pointerdown",a,!0),()=>document.removeEventListener("pointerdown",a,!0)},[$]);const he=a=>{if(!$)return fe();oe.current=!0,v(x=>Math.min(O.length-1,Math.max(0,(x<0?0:x)+a)))},Le=a=>{if(S)return;const x=Math.max(1,Math.round(60/J));switch(a.key){case"ArrowDown":a.preventDefault(),a.altKey&&!$?fe():he(1);break;case"ArrowUp":a.preventDefault(),he(-1);break;case"PageDown":if(!$)return;a.preventDefault(),he(x);break;case"PageUp":if(!$)return;a.preventDefault(),he(-x);break;case"Enter":$&&oe.current&&L>=0?(a.preventDefault(),_e(L)):(X||$)&&(a.preventDefault(),we(),se());break;case"Escape":$?(a.preventDefault(),a.stopPropagation(),se()):X&&(a.preventDefault(),K(!1));break;case"Tab":se();break}},Be=m??F(540);return e.jsxs("div",{className:["ui-tpk",H].filter(Boolean).join(" "),"data-size":pe,"data-open":$||void 0,"data-invalid":ue||void 0,"data-disabled":S||void 0,children:[e.jsx("style",{href:"ui-time-picker",precedence:"default",children:na}),k!=null&&e.jsxs("div",{className:"ui-tpk__head",children:[e.jsx("label",{className:"ui-tpk__label",id:h,htmlFor:y,children:k}),_&&e.jsx("span",{className:"ui-tpk__optional",children:"Optional"})]}),e.jsxs("div",{ref:I,className:"ui-tpk__box",onClick:()=>z.current?.focus(),children:[e.jsx("span",{className:"ui-tpk__icon","aria-hidden":"true",children:e.jsx(ia,{})}),e.jsx("input",{ref:a=>{z.current=a,typeof A=="function"?A(a):A&&(A.current=a)},id:y,className:"ui-tpk__input",type:"text",role:"combobox",inputMode:"text",autoComplete:"off",autoCorrect:"off",spellCheck:!1,"aria-autocomplete":"list","aria-expanded":$,"aria-controls":l,"aria-activedescendant":$&&L>=0?b(L):void 0,"aria-label":C,"aria-describedby":ie?D:void 0,"aria-invalid":ue||void 0,"aria-required":E||void 0,placeholder:Be,disabled:S,value:de,onChange:a=>Ee(a.target.value),onKeyDown:Le,onPointerDown:()=>!$&&fe(),onBlur:()=>{we(),se()}}),e.jsx("button",{type:"button",className:"ui-tpk__toggle",tabIndex:-1,"aria-label":$?"Hide times":"Show times",disabled:S,onPointerDown:a=>a.preventDefault(),onClick:a=>{a.stopPropagation(),z.current?.focus(),$?se():fe()},children:e.jsx(ra,{})})]}),B&&e.jsx("input",{type:"hidden",name:B,value:R!=null?We(R):""}),$&&e.jsxs("div",{ref:U,id:l,className:"ui-tpk__list",role:"listbox","aria-labelledby":k!=null?h:void 0,"aria-label":k==null?C??"Times":void 0,popover:"manual",children:[Z&&e.jsx("span",{className:"ui-tpk__glow","aria-hidden":"true",style:{transform:`translateY(${Z.top}px)`,height:Z.height}}),O.map((a,x)=>e.jsxs("div",{id:b(x),className:"ui-tpk__option",role:"option","data-index":x,"aria-selected":a===R,"data-active":x===L||void 0,onPointerMove:()=>{oe.current=!0,x!==L&&v(x)},onPointerDown:Y=>Y.preventDefault(),onClick:()=>_e(x),children:[e.jsx("span",{className:"ui-tpk__time",children:F(a)}),e.jsx("span",{className:"ui-tpk__check","aria-hidden":"true",children:a===R&&e.jsx(oa,{})})]},a))]}),ie&&e.jsx("p",{className:"ui-tpk__message",id:D,"aria-live":Me(u)?"polite":void 0,children:ie},Me(u)?"error":"hint")]})}const ta=["sm","md","lg"],Me=t=>t!=null&&typeof t!="boolean"&&t!=="";function aa(t,r){const n=r.getBoundingClientRect(),i=4,s=8,g=document.documentElement.clientWidth||window.innerWidth,f=window.innerHeight,j=Math.min(Math.max(n.width,120),g-2*s);t.style.width=`${j}px`;const m=Math.min(t.scrollHeight,264),k=f-n.bottom-i-s,d=n.top-i-s,u=k<Math.min(m,160)&&d>k,_=Math.max(120,Math.min(264,u?d:k));t.style.maxHeight=`${_}px`;const w=Math.min(m,_);t.style.left=`${Math.round(Math.min(Math.max(s,n.left),g-s-j))}px`,t.style.top=`${Math.round(u?n.top-i-w:n.bottom+i)}px`,t.toggleAttribute("data-up",u)}function ia(){return e.jsxs("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[e.jsx("circle",{cx:"12",cy:"12",r:"10"}),e.jsx("path",{d:"M12 8V12L14 14"})]})}function ra(){return e.jsx("svg",{viewBox:"0 0 24 24",width:"14",height:"14",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:e.jsx("path",{d:"M18 9C18 9 13.58 15 12 15C10.42 15 6 9 6 9"})})}function oa(){return e.jsx("svg",{viewBox:"0 0 24 24",width:"14",height:"14",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:e.jsx("path",{className:"ui-tpk__tick",d:"M5 14L8.5 17.5L19 6.5",pathLength:1})})}const na=`
/* Colors and motion as variables – override them on .ui-tpk (see Theming in the docs) */
.ui-tpk {
  --ui-tpk-title: var(--aui-ink, #171717);
  --ui-tpk-ink: var(--aui-ink, #171717);
  --ui-tpk-subtle: var(--aui-muted, #8f8f8f);
  --ui-tpk-faint: var(--aui-placeholder, #b5b5b5);
  --ui-tpk-icon: var(--aui-muted, #8f8f8f);
  --ui-tpk-surface: var(--aui-surface, #ffffff);
  --ui-tpk-menu: var(--aui-overlay, var(--aui-surface, #ffffff));
  --ui-tpk-line: var(--aui-border, #e6e6e8);
  --ui-tpk-edge: var(--aui-border-strong, #d4d4d8);
  --ui-tpk-edge-focus: var(--aui-border-strong, #b4b4bb);
  --ui-tpk-glow: #f4f4f5;
  --ui-tpk-readonly: #fafafa;
  --ui-tpk-shadow-menu: var(--aui-shadow-popover, 0 0 0 1px rgba(0, 0, 0, 0.06), 0 18px 40px -12px rgba(0, 0, 0, 0.18), 0 4px 12px -4px rgba(0, 0, 0, 0.06));
  --ui-tpk-danger: var(--aui-danger, #c4320a);
  --ui-tpk-danger-edge: #ff8a7a;
  --ui-tpk-danger-wash: color-mix(in srgb, var(--aui-red, #f04438) 4%, transparent);
  --ui-tpk-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-tpk-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

  --h: 36px;
  --px: 12px;
  --fs: 13.5px;
  --radius: var(--aui-radius, 10px);

  display: flex;
  flex-direction: column;
  gap: 7px;
  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13.5px;
  line-height: 20px;
  color: var(--ui-tpk-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-tpk[data-size="sm"] { --h: 32px; --px: 10px; --fs: 13px; --radius: calc(var(--aui-radius, 10px) - 1px); }
.ui-tpk[data-size="lg"] { --h: 40px; --px: 14px; --fs: 14px; --radius: calc(var(--aui-radius, 10px) + 2px); }
/* Touch screens: a comfortable tap height, and 16px text so iOS doesn't zoom in on focus */
@media (pointer: coarse) {
  .ui-tpk { --fs: 16px; }
  .ui-tpk[data-size="sm"] { --h: 36px; }
  .ui-tpk[data-size="md"] { --h: 40px; }
  .ui-tpk[data-size="lg"] { --h: 44px; }
}
.ui-tpk *, .ui-tpk *::before, .ui-tpk *::after { box-sizing: border-box; }

.ui-tpk__head { display: flex; align-items: baseline; gap: 6px; min-width: 0; padding: 0 2px; }
.ui-tpk__label { min-width: 0; font-size: 13px; font-weight: 500; color: var(--ui-tpk-title); overflow-wrap: anywhere; cursor: default; }
.ui-tpk__optional { flex: none; font-size: 12px; line-height: 16px; color: var(--ui-tpk-subtle); }

/* The field: white with a 1px gray edge; hover and typing only darken that edge – no ring on a text field */
.ui-tpk__box {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  height: var(--h);
  min-width: 0;
  padding: 0 calc(var(--px) - 6px) 0 var(--px);
  border-radius: var(--radius);
  background: var(--ui-tpk-surface);
  box-shadow: 0 0 0 1px var(--ui-tpk-line), 0 1px 2px rgba(0, 0, 0, 0.04);
  cursor: text;
  transition: box-shadow 160ms ease, background-color 160ms ease;
}
.ui-tpk__box:hover { box-shadow: 0 0 0 1px var(--ui-tpk-edge), 0 1px 2px rgba(0, 0, 0, 0.04); }
.ui-tpk__box:focus-within, .ui-tpk[data-open] .ui-tpk__box { box-shadow: 0 0 0 1px var(--ui-tpk-edge-focus), 0 1px 2px rgba(0, 0, 0, 0.04); }
.ui-tpk[data-invalid] .ui-tpk__box { background: var(--ui-tpk-danger-wash); box-shadow: 0 0 0 1px var(--ui-tpk-danger-edge), 0 1px 2px rgba(0, 0, 0, 0.04); }
.ui-tpk[data-disabled] .ui-tpk__box { background: var(--ui-tpk-readonly); box-shadow: 0 0 0 1px var(--ui-tpk-line); cursor: not-allowed; }
.ui-tpk[data-disabled] { opacity: 0.55; }
.ui-tpk__icon { display: grid; flex: none; place-items: center; width: 16px; height: 16px; color: var(--ui-tpk-icon); }
.ui-tpk__icon svg { display: block; }
.ui-tpk__input {
  flex: 1;
  width: 100%;
  min-width: 0;
  height: 100%;
  margin: 0;
  padding: 0;
  border: 0;
  outline: none;
  background: none;
  font: inherit;
  font-size: var(--fs);
  font-variant-numeric: tabular-nums;
  color: var(--ui-tpk-ink);
  text-overflow: ellipsis;
}
.ui-tpk__input::placeholder { color: var(--ui-tpk-faint); opacity: 1; }
.ui-tpk__input:disabled { cursor: not-allowed; }
.ui-tpk__toggle {
  display: grid;
  flex: none;
  place-items: center;
  width: 26px;
  height: 26px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 7px;
  background: none;
  color: var(--ui-tpk-icon);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 140ms ease, color 140ms ease;
}
.ui-tpk__toggle svg { display: block; transition: transform 240ms var(--ui-tpk-ease); }
.ui-tpk__toggle:hover:not(:disabled) { background: var(--ui-tpk-glow); color: var(--ui-tpk-ink); }
.ui-tpk__toggle:focus-visible { outline: 2px solid var(--ui-tpk-focus); outline-offset: -2px; }
.ui-tpk__toggle:disabled { cursor: not-allowed; }
.ui-tpk[data-open] .ui-tpk__toggle svg { transform: rotate(180deg); }

/* The list: a white card in the top layer, at the field's edge */
.ui-tpk__list {
  position: fixed;
  inset: auto;
  z-index: 1000;
  margin: 0;
  padding: 5px;
  border: 0;
  border-radius: 14px;
  background: var(--ui-tpk-menu);
  box-shadow: var(--ui-tpk-shadow-menu);
  color: var(--ui-tpk-ink);
  font: inherit;
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
  transform-origin: top center;
  animation: ui-tpk-in 200ms var(--ui-tpk-ease) both;
}
.ui-tpk__list[data-up] { transform-origin: bottom center; animation-name: ui-tpk-in-up; }
.ui-tpk__list::backdrop { display: none; }

/* One soft highlight that glides between the rows */
.ui-tpk__glow {
  position: absolute;
  top: 0;
  left: 5px;
  right: 5px;
  border-radius: 9px;
  background: var(--ui-tpk-glow);
  pointer-events: none;
  transition: transform 180ms var(--ui-tpk-ease), height 180ms var(--ui-tpk-ease);
}

.ui-tpk__option {
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
  height: 34px;
  padding: 0 10px;
  border-radius: 9px;
  font-size: 13.5px;
  line-height: 20px;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  cursor: pointer;
  user-select: none;
}
.ui-tpk__time { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.ui-tpk__option[aria-selected="true"] .ui-tpk__time { font-weight: 500; }
.ui-tpk__check { display: grid; flex: none; place-items: center; width: 16px; height: 16px; color: var(--ui-tpk-ink); }
.ui-tpk__check svg { display: block; }
.ui-tpk__tick { stroke-dasharray: 1; animation: ui-tpk-draw 280ms 40ms var(--ui-tpk-ease) both; }
@media (pointer: coarse) {
  .ui-tpk__option { height: 40px; font-size: 15px; }
  .ui-tpk__toggle { width: 34px; height: 34px; }
}

.ui-tpk__message { margin: 0; padding: 0 2px; font-size: 12.5px; line-height: 17px; color: var(--ui-tpk-subtle); overflow-wrap: anywhere; animation: ui-tpk-message 260ms var(--ui-tpk-ease); }
.ui-tpk[data-invalid] .ui-tpk__message { color: var(--ui-tpk-danger); }

@keyframes ui-tpk-in { from { opacity: 0; transform: translateY(-4px) scale(0.98); } }
@keyframes ui-tpk-in-up { from { opacity: 0; transform: translateY(4px) scale(0.98); } }
@keyframes ui-tpk-draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
@keyframes ui-tpk-message { from { opacity: 0; transform: translateY(-3px); filter: blur(2px); } }

@media (prefers-reduced-motion: reduce) {
  .ui-tpk *, .ui-tpk *::before, .ui-tpk *::after { animation-duration: 1ms !important; transition-duration: 1ms !important; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tpk {
  --ui-tpk-title: var(--aui-ink, #ededed);
  --ui-tpk-ink: var(--aui-ink, #ededed);
  --ui-tpk-subtle: var(--aui-muted, #8b8b92);
  --ui-tpk-faint: var(--aui-placeholder, #5c5c63);
  --ui-tpk-icon: var(--aui-muted, #8b8b92);
  --ui-tpk-surface: var(--aui-surface, #19191b);
  --ui-tpk-menu: var(--aui-overlay, var(--aui-surface, #19191b));
  --ui-tpk-line: var(--aui-border, #2a2a2e);
  --ui-tpk-edge: var(--aui-border-strong, #3a3a40);
  --ui-tpk-edge-focus: var(--aui-border-strong, #4e4e55);
  --ui-tpk-glow: #26262a;
  --ui-tpk-readonly: #151517;
  --ui-tpk-shadow-menu: var(--aui-shadow-popover, 0 0 0 1px rgba(255, 255, 255, 0.06), 0 18px 40px -12px rgba(0, 0, 0, 0.6));
  --ui-tpk-danger: var(--aui-danger, #ff8a7a);
  --ui-tpk-danger-edge: color-mix(in srgb, var(--aui-red, #ff6b5f) 45%, transparent);
  --ui-tpk-danger-wash: color-mix(in srgb, var(--aui-red, #ff6b5f) 6%, transparent);
  --ui-tpk-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  color-scheme: dark;
}
`;ne("g",Object.freeze(Object.defineProperty({__proto__:null,TimePicker:ea},Symbol.toStringTag,{value:"Module"})));function sa({title:t="Tips",tips:r,onClose:n,closeLabel:i="Close",className:s}){const[g,f]=o.useState(new Set),j=new Map,m=r.map(d=>{const u=j.get(d.id)??0;return j.set(d.id,u+1),{tip:d,key:u?`${d.id}#${u}`:d.id}}),k=m.filter(d=>g.has(d.key)).length;return e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-tips-panel-clean",precedence:"default",children:ua}),e.jsxs("section",{className:["ui-tpc",s].filter(Boolean).join(" "),"aria-label":t,children:[e.jsxs("header",{className:"ui-tpc__head",children:[e.jsx("h3",{className:"ui-tpc__title",dir:"auto",children:t}),e.jsxs("span",{className:"ui-tpc__count","aria-live":"polite",children:[Ye.format(k),"/",Ye.format(r.length)," done"]})]}),e.jsx("div",{className:"ui-tpc__body",children:e.jsx("ul",{className:"ui-tpc__grid",children:m.map(({tip:d,key:u},_)=>{const w=g.has(u);return e.jsxs("li",{className:"ui-tpc__tip","data-done":w||void 0,style:{animationDelay:`${80+Math.min(_,12)*50}ms`},children:[e.jsx("p",{className:"ui-tpc__tip-title",dir:"auto",children:d.title}),e.jsx("p",{className:"ui-tpc__tip-text",dir:"auto",children:d.description}),w?e.jsxs("span",{className:"ui-tpc__done",role:"status",children:[e.jsx(la,{}),d.doneLabel??"Done"]}):e.jsx("button",{type:"button",className:["ui-tpc__btn",d.primary&&"ui-tpc__btn--primary"].filter(Boolean).join(" "),onClick:()=>{f(S=>new Set(S).add(u)),d.onAction?.()},children:d.action})]},u)})})}),n&&e.jsx("footer",{className:"ui-tpc__foot",children:e.jsx("button",{type:"button",className:"ui-tpc__btn",onClick:n,children:i})})]})]})}const Ye=new Intl.NumberFormat("en"),ca=({children:t})=>e.jsx("kbd",{className:"ui-tpc__kbd",children:t}),la=()=>e.jsxs("svg",{viewBox:"0 0 16 16",width:"16",height:"16","aria-hidden":"true",children:[e.jsx("circle",{cx:"8",cy:"8",r:"6.5",fill:"currentColor"}),e.jsx("path",{d:"m5.6 8.1 1.7 1.7 3.2-3.4",fill:"none",stroke:"#fff",strokeWidth:"1.3",strokeLinecap:"round",strokeLinejoin:"round"})]}),ua=`
/* Colors and motion as variables – override them on .ui-tpc */
.ui-tpc {
  --ui-tpc-card: var(--aui-surface, #ffffff);
  --ui-tpc-strong: var(--aui-ink, #000000);
  --ui-tpc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-tpc-text: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-tpc-muted: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-tpc-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-tpc-wash: var(--aui-subtle, rgba(0, 0, 0, 0.015));
  --ui-tpc-hover: rgba(0, 0, 0, 0.03);
  --ui-tpc-ok: var(--aui-success, #1e8a4f);
  --ui-tpc-primary: var(--aui-primary, rgba(0, 0, 0, 0.88));
  --ui-tpc-primary-hover: rgba(0, 0, 0, 0.8);
  --ui-tpc-on-primary: var(--aui-on-primary, #fcfcfc);
  /* Strokes are shadows: a 0.5px hairline plus a soft lift */
  --ui-tpc-shadow: var(--aui-shadow-card, 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05));
  --ui-tpc-shadow-hover: 0 0 0 0.5px rgba(0, 0, 0, 0.1), 0 1px 1px -1px rgba(0, 0, 0, 0.12), 0 1px 3px 0 rgba(0, 0, 0, 0.07);
  --ui-tpc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  /* Height of the tip list before it scrolls */
  --ui-tpc-max-height: 420px;
  --ui-tpc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 760px;
  /* One white card – the edge is a shadow, not a border */
  border-radius: var(--aui-radius-lg, 10px);
  background: var(--ui-tpc-card);
  box-shadow: var(--ui-tpc-shadow);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  color: var(--ui-tpc-ink);
  text-align: left;
  -webkit-font-smoothing: antialiased;
}
.ui-tpc *, .ui-tpc *::before, .ui-tpc *::after { box-sizing: border-box; }
:where(.ui-tpc) button { margin: 0; padding: 0; border: 0; background: none; font: inherit; color: inherit; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.ui-tpc button:focus-visible { outline: 2px solid var(--ui-tpc-focus); outline-offset: 2px; }
:where(.ui-tpc) svg { display: block; flex: none; }

/* ----- Head ----- */
.ui-tpc__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 16px;
  border-bottom: 0.5px solid var(--ui-tpc-line);
}
.ui-tpc__title {
  min-width: 0;
  margin: 0;
  overflow-wrap: anywhere;
  font-size: 15px;
  font-weight: 500;
  line-height: 24px;
  color: var(--ui-tpc-strong);
}
.ui-tpc__count {
  flex: none;
  font-size: 12px;
  line-height: 16px;
  font-variant-numeric: tabular-nums;
  color: var(--ui-tpc-muted);
  white-space: nowrap;
}

/* ----- The tip list: the only part that scrolls ----- */
.ui-tpc__body {
  container-type: inline-size;
  max-height: var(--ui-tpc-max-height);
  overflow-y: auto;
  scrollbar-width: thin;
}
.ui-tpc__grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
  margin: 0;
  padding: 12px;
  list-style: none;
}
@container (max-width: 560px) { .ui-tpc__grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@container (max-width: 380px) { .ui-tpc__grid { grid-template-columns: minmax(0, 1fr); } }

/* Each tip is a quiet tile: a hairline drawn as an inset shadow */
.ui-tpc__tip {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 12px;
  border-radius: calc(var(--aui-radius-lg, 10px) - 2px);
  box-shadow: inset 0 0 0 0.5px var(--ui-tpc-line);
  animation: ui-tpc-in 480ms var(--ui-tpc-ease) both;
  transition: background-color 260ms ease;
}
.ui-tpc__tip[data-done] { background: var(--ui-tpc-wash); }
/* Tips are shrink-to-fit flex items – max-width keeps long words and URLs inside the tile */
.ui-tpc__tip-title {
  max-width: 100%;
  margin: 0;
  overflow-wrap: anywhere;
  text-align: start;
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  color: var(--ui-tpc-strong);
}
.ui-tpc__tip-text {
  flex: 1;
  max-width: 100%;
  overflow-wrap: anywhere;
  white-space: pre-line;
  text-align: start;
  margin: 2px 0 12px;
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-tpc-text);
}
.ui-tpc__kbd {
  display: inline-grid;
  place-items: center;
  min-width: 20px;
  height: 18px;
  padding: 0 5px;
  border-radius: var(--aui-radius-sm, 5px);
  background: var(--ui-tpc-card);
  box-shadow: var(--ui-tpc-shadow);
  font-family: inherit;
  font-size: 11px;
  font-weight: 500;
  line-height: 1;
  color: var(--ui-tpc-ink);
  vertical-align: 1px;
}

/* Secondary: white with the card shadow */
/* A long label wraps inside the tile instead of leaving it; one line stays 28px */
.ui-tpc__btn {
  display: inline-flex;
  align-items: center;
  max-width: 100%;
  min-height: 28px;
  padding: 4px 10px;
  border-radius: calc(var(--aui-radius, 7px) - 1px);
  background: var(--ui-tpc-card);
  box-shadow: var(--ui-tpc-shadow);
  font-size: 13px !important;
  font-weight: 500;
  line-height: 20px;
  color: var(--ui-tpc-strong);
  text-align: start;
  overflow-wrap: anywhere;
  transition: box-shadow 140ms ease, background-color 140ms ease, transform 160ms var(--ui-tpc-ease);
}
.ui-tpc__btn:hover { box-shadow: var(--ui-tpc-shadow-hover); }
.ui-tpc__btn:active { transform: scale(0.98); }
/* Primary: the dark chip */
.ui-tpc__btn--primary {
  background: var(--ui-tpc-primary);
  box-shadow: none;
  color: var(--ui-tpc-on-primary);
}
.ui-tpc__btn--primary:hover { background: var(--ui-tpc-primary-hover); box-shadow: none; }

.ui-tpc__done {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  max-width: 100%;
  min-height: 28px;
  overflow-wrap: anywhere;
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  color: var(--ui-tpc-ok);
  animation: ui-tpc-pop 360ms var(--ui-tpc-ease);
}

/* ----- The last row inside the card ----- */
.ui-tpc__foot {
  display: flex;
  justify-content: flex-end;
  padding: 8px;
  border-top: 0.5px solid var(--ui-tpc-line);
}

@keyframes ui-tpc-in {
  from { opacity: 0; transform: translateY(4px); }
}
@keyframes ui-tpc-pop {
  from { opacity: 0; transform: scale(0.94); }
}

@media (pointer: coarse) {
  .ui-tpc__btn, .ui-tpc__done { min-height: 34px; }
}
@media (prefers-reduced-motion: reduce) {
  .ui-tpc__tip, .ui-tpc__done { animation: none; }
  .ui-tpc__tip, .ui-tpc__btn { transition: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tpc {
  --ui-tpc-card: var(--aui-surface, #1c1c1e);
  --ui-tpc-strong: var(--aui-ink, #ffffff);
  --ui-tpc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-tpc-text: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-tpc-muted: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-tpc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-tpc-wash: var(--aui-subtle, rgba(255, 255, 255, 0.03));
  --ui-tpc-hover: rgba(255, 255, 255, 0.04);
  --ui-tpc-ok: var(--aui-green, #5fc88a);
  --ui-tpc-primary: var(--aui-primary, rgba(255, 255, 255, 0.9));
  --ui-tpc-primary-hover: rgba(255, 255, 255, 0.8);
  --ui-tpc-on-primary: var(--aui-on-primary, #1c1c1e);
  --ui-tpc-shadow: var(--aui-shadow-card, 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.4));
  --ui-tpc-shadow-hover: 0 0 0 0.5px rgba(255, 255, 255, 0.16), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-tpc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  color-scheme: dark;
}
:where(.dark, [data-theme="dark"]) .ui-tpc__btn:not(.ui-tpc__btn--primary) { background: var(--aui-surface, #232326); }
`;ne("h",Object.freeze(Object.defineProperty({__proto__:null,Kbd:ca,TipsPanel:sa},Symbol.toStringTag,{value:"Module"})));function da({title:t="Tips",tips:r,onClose:n,closeLabel:i="Close",className:s}){const[g,f]=o.useState(new Set),j=new Map,m=r.map(d=>{const u=j.get(d.id)??0;return j.set(d.id,u+1),{tip:d,key:u?`${d.id}#${u}`:d.id}}),k=m.filter(d=>g.has(d.key)).length;return e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-tips-panel",precedence:"default",children:ha}),e.jsxs("section",{className:["ui-tp",s].filter(Boolean).join(" "),"aria-label":t,children:[e.jsxs("header",{className:"ui-tp__head",children:[e.jsx("h3",{className:"ui-tp__title",dir:"auto",children:t}),e.jsxs("span",{className:"ui-tp__count","aria-live":"polite",children:[Ve.format(k),"/",Ve.format(r.length)," done"]})]}),e.jsx("div",{className:"ui-tp__card",children:e.jsx("ul",{className:"ui-tp__grid",children:m.map(({tip:d,key:u},_)=>{const w=g.has(u);return e.jsxs("li",{className:"ui-tp__tip","data-done":w||void 0,style:{animationDelay:`${80+Math.min(_,12)*50}ms`},children:[e.jsx("p",{className:"ui-tp__tip-title",dir:"auto",children:d.title}),e.jsx("p",{className:"ui-tp__tip-text",dir:"auto",children:d.description}),w?e.jsxs("span",{className:"ui-tp__done",role:"status",children:[e.jsx(fa,{}),d.doneLabel??"Done"]}):e.jsx("button",{type:"button",className:["ui-tp__btn",d.primary&&"ui-tp__btn--primary"].filter(Boolean).join(" "),onClick:()=>{f(S=>new Set(S).add(u)),d.onAction?.()},children:d.action})]},u)})})}),n&&e.jsx("footer",{className:"ui-tp__foot",children:e.jsx("button",{type:"button",className:"ui-tp__btn",onClick:n,children:i})})]})]})}const Ve=new Intl.NumberFormat("en"),pa=({children:t})=>e.jsx("kbd",{className:"ui-tp__kbd",children:t}),fa=()=>e.jsxs("svg",{viewBox:"0 0 16 16",width:"16",height:"16","aria-hidden":"true",children:[e.jsx("circle",{cx:"8",cy:"8",r:"7",fill:"currentColor"}),e.jsx("path",{d:"m5 8.2 2 2 4-4.2",fill:"none",stroke:"#fff",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round"})]}),ha=`
.ui-tp {
  --ui-tp-tray: var(--aui-subtle, #f0f0f0);
  --ui-tp-card: var(--aui-surface, #ffffff);
  --ui-tp-line: var(--aui-border, #ececec);
  --ui-tp-ink: var(--aui-ink, #171717);
  --ui-tp-muted: var(--aui-muted, #737373);
  --ui-tp-ok: var(--aui-blue, #4fb0fe);
  --ui-tp-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  /* Height of the tip list before it scrolls */
  --ui-tp-max-height: 420px;
  --ui-tp-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  box-sizing: border-box;
  width: 100%;
  max-width: 760px;
  /* Like the Chat Composer: a gray tray with heading and footer, the white card sits on top of it */
  background: var(--ui-tp-tray);
  /* The gray tray frames the white card on every side */
  padding: 6px;
  border-radius: calc(var(--aui-radius-lg, 16px) + 6px);
  font-family: var(--aui-font, "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  color: var(--ui-tp-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-tp *, .ui-tp *::before, .ui-tp *::after { box-sizing: border-box; }
.ui-tp button { margin: 0; font: inherit; cursor: pointer; }
.ui-tp button:focus-visible { outline: 2px solid var(--ui-tp-focus); outline-offset: 2px; }

.ui-tp__head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  padding: 13px 20px 12px;
}
.ui-tp__title {
  min-width: 0;
  margin: 0;
  overflow-wrap: anywhere;
  font-size: 16px;
  font-weight: 600;
  line-height: 22px;
  letter-spacing: -0.01em;
}
.ui-tp__count {
  flex: none;
  font-size: 13px;
  font-variant-numeric: tabular-nums;
  color: var(--ui-tp-muted);
}

.ui-tp__card {
  container-type: inline-size;
  max-height: var(--ui-tp-max-height);
  overflow-y: auto;
  scrollbar-width: thin;
  background: var(--ui-tp-card);
  border: 1px solid var(--aui-border, #e5e5e5);
  border-radius: var(--aui-radius-lg, 16px);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);
}
.ui-tp__grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
  margin: 0;
  padding: 14px;
  list-style: none;
}
@container (max-width: 560px) { .ui-tp__grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@container (max-width: 380px) { .ui-tp__grid { grid-template-columns: minmax(0, 1fr); } }

.ui-tp__tip {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 16px 16px 14px;
  border: 1px solid var(--ui-tp-line);
  border-radius: calc(var(--aui-radius-lg, 16px) - 2px);
  animation: ui-tp-in 480ms var(--ui-tp-ease) both;
  transition: background-color 260ms ease, border-color 260ms ease;
}
.ui-tp__tip[data-done] { background: var(--aui-subtle, #fafafa); }
/* Tips are shrink-to-fit flex items – max-width keeps long words and URLs inside the tile */
.ui-tp__tip-title {
  max-width: 100%;
  margin: 0;
  overflow-wrap: anywhere;
  text-align: start;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
}
.ui-tp__tip-text {
  flex: 1;
  max-width: 100%;
  overflow-wrap: anywhere;
  white-space: pre-line;
  text-align: start;
  margin: 6px 0 14px;
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-tp-muted);
}
.ui-tp__kbd {
  display: inline-grid;
  place-items: center;
  min-width: 20px;
  height: 20px;
  padding: 0 5px;
  border-radius: calc(var(--aui-radius-sm, 7px) - 1px);
  background: var(--aui-surface, #fff);
  box-shadow: 0 0 0 1px var(--aui-border, #e5e5e5), 0 1px 0 var(--aui-border, #e5e5e5);
  font-family: inherit;
  font-size: 11px;
  font-weight: 500;
  line-height: 1;
  color: var(--ui-tp-ink);
  vertical-align: 1px;
}

/* A long label wraps inside the tile instead of leaving it; one line stays 30px */
.ui-tp__btn {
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
  color: var(--ui-tp-ink);
  text-align: start;
  overflow-wrap: anywhere;
  transition: background-color 160ms ease, transform 160ms ease;
}
.ui-tp__btn:hover { background: #f7f7f7; }
.ui-tp__btn:active { transform: scale(0.98); }
.ui-tp__btn--primary {
  background: linear-gradient(#323137, #201e25);
  box-shadow: 0 0 0 1px #0d0d0d, 0 2px 4px rgba(0, 0, 0, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.12);
  color: #fff;
}
.ui-tp__btn--primary:hover { background: linear-gradient(#3b3a41, #26242b); }

.ui-tp__done {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  max-width: 100%;
  min-height: 30px;
  overflow-wrap: anywhere;
  font-size: 13px;
  font-weight: 500;
  color: var(--ui-tp-ok);
  animation: ui-tp-pop 360ms var(--ui-tp-ease);
}

.ui-tp__foot { padding: 8px 10px 10px; }
.ui-tp:not(:has(.ui-tp__foot)) { padding-bottom: 8px; }

@keyframes ui-tp-in {
  from { opacity: 0; transform: translateY(4px); }
}
@keyframes ui-tp-pop {
  from { opacity: 0; transform: scale(0.94); }
}
@media (prefers-reduced-motion: reduce) {
  .ui-tp__tip, .ui-tp__done { animation: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tp {
  --ui-tp-tray: var(--aui-subtle, #161618);
  --ui-tp-card: var(--aui-surface, #232326);
  --ui-tp-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-tp-ink: var(--aui-ink, #ededed);
  --ui-tp-muted: var(--aui-muted, #8f8f8f);
  --ui-tp-ok: var(--aui-blue, #4fb0fe);
  --ui-tp-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
:where(.dark, [data-theme="dark"]) .ui-tp__card {
  border-color: var(--aui-border, rgba(255, 255, 255, 0.08));
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.4);
  color-scheme: dark;
}
:where(.dark, [data-theme="dark"]) .ui-tp__tip[data-done] { background: var(--aui-subtle, #2a2a2d); }
:where(.dark, [data-theme="dark"]) .ui-tp__kbd {
  background: var(--aui-surface, #2a2a2d);
  box-shadow: 0 0 0 1px var(--aui-border, rgba(255, 255, 255, 0.1)), 0 1px 0 var(--aui-border, rgba(255, 255, 255, 0.1));
}
:where(.dark, [data-theme="dark"]) .ui-tp__btn {
  background: var(--aui-surface, #2a2a2d);
  box-shadow: 0 0 0 1px var(--aui-border, rgba(255, 255, 255, 0.1)), 0 1px 2px rgba(0, 0, 0, 0.4);
}
:where(.dark, [data-theme="dark"]) .ui-tp__btn:hover { background: #313135; }
/* The dark primary button inverts, like on the site */
:where(.dark, [data-theme="dark"]) .ui-tp__btn--primary {
  background: linear-gradient(#f4f4f5, #e4e4e7);
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.6), 0 2px 4px rgba(0, 0, 0, 0.3), inset 0 1px 0 #ffffff;
  color: #121213;
}
:where(.dark, [data-theme="dark"]) .ui-tp__btn--primary:hover { background: linear-gradient(#ffffff, #ececef); }
`;ne("i",Object.freeze(Object.defineProperty({__proto__:null,Kbd:pa,TipsPanel:da},Symbol.toStringTag,{value:"Module"})));function ga(t){const{items:r,size:n="md",variant:i="buttons",disabled:s=!1,"aria-label":g,"aria-labelledby":f,className:j}=t,m=t.type==="single",k=o.useMemo(()=>{const l=new Set;return(Array.isArray(r)?r:[]).filter(h=>!h||h.value==null||l.has(String(h.value))?!1:(l.add(String(h.value)),!0))},[r]),d=n==="sm"||n==="lg"?n:"md",u=i==="tray"?"tray":"buttons",[_,w]=o.useState(()=>qe(t.defaultValue)),S=t.value!==void 0,B=S?qe(t.value):_,E=o.useRef(null),[V,H]=o.useState(null),C=l=>{const h=k.find(N=>N.value===l);if(!h||h.disabled||s)return;const D=B.includes(l),b=m?D?[]:[l]:k.map(N=>N.value).filter(N=>N===l?!D:B.includes(N));S||w(b),t.type==="single"?t.onChange?.(b[0]??null):t.onChange?.(b)},A=k.filter(l=>!l.disabled&&!s),M=A.find(l=>l.value===V)?.value??A.find(l=>B.includes(l.value))?.value??A[0]?.value,y=l=>{if(!A.length||l.altKey||l.ctrlKey||l.metaKey)return;const h=Array.from(E.current?.querySelectorAll(":scope > .ui-tglc__item:not(:disabled)")??[]),D=h.indexOf(document.activeElement);if(D<0)return;const b=E.current?getComputedStyle(E.current).direction==="rtl":!1,N=b?"ArrowLeft":"ArrowRight",F=b?"ArrowRight":"ArrowLeft";let T=-1;l.key===N||l.key==="ArrowDown"?T=(D+1)%h.length:l.key===F||l.key==="ArrowUp"?T=(D-1+h.length)%h.length:l.key==="Home"?T=0:l.key==="End"&&(T=h.length-1),!(T<0)&&(l.preventDefault(),h[T].focus())};return e.jsxs("div",{ref:E,role:"group","aria-label":g,"aria-labelledby":f,"aria-disabled":s||void 0,className:["ui-tglc",j].filter(Boolean).join(" "),"data-size":d,"data-variant":u,"data-disabled":s||void 0,onKeyDown:y,children:[e.jsx("style",{href:"ui-toggle-group-clean",precedence:"default",children:xa}),k.map(l=>{const h=B.includes(l.value),D=l.label??(l.icon?null:String(l.value)),b=D==null;return e.jsxs("button",{type:"button",className:"ui-tglc__item","aria-pressed":h,"aria-label":l.ariaLabel,title:b?l.ariaLabel:void 0,"data-icon-only":b||void 0,disabled:l.disabled||s,tabIndex:l.value===M?0:-1,onFocus:()=>H(l.value),onClick:()=>C(l.value),children:[l.icon!=null&&e.jsx("span",{className:"ui-tglc__icon","aria-hidden":"true",children:l.icon}),D!=null&&e.jsx("span",{className:"ui-tglc__label",dir:"auto",children:D})]},String(l.value))})]})}function qe(t){return Array.isArray(t)?t.filter(r=>r!=null):t==null?[]:[t]}const xa=`
/* Colors as variables – override them on .ui-tglc (see Theming in the docs) */
.ui-tglc {
  --ui-tglc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-tglc-text: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-tglc-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-tglc-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-tglc-wash: var(--aui-subtle, rgba(0, 0, 0, 0.03));
  --ui-tglc-fill: rgba(0, 0, 0, 0.06);
  --ui-tglc-track: var(--aui-subtle, rgba(0, 0, 0, 0.04));
  --ui-tglc-card: var(--aui-surface, #ffffff);
  --ui-tglc-card-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-tglc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-tglc-ease: cubic-bezier(0.25, 0.9, 0.3, 1);
  /* Size: md – 28px chips, 4px 10px */
  --ui-tglc-h: 28px;
  --ui-tglc-px: 10px;
  --ui-tglc-fs: 13px;
  --ui-tglc-lh: 20px;
  --ui-tglc-icon-size: 16px;
  --ui-tglc-gap: 8px;
  --ui-tglc-pad: 2px;
  --ui-tglc-r: var(--aui-radius, 6px);

  box-sizing: border-box;
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--ui-tglc-gap);
  max-width: 100%;
  min-width: 0;
  vertical-align: middle;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: var(--ui-tglc-fs);
  font-weight: 500;
  line-height: var(--ui-tglc-lh);
  color: var(--ui-tglc-text);
  -webkit-font-smoothing: antialiased;
}
.ui-tglc[data-size="sm"] { --ui-tglc-h: 24px; --ui-tglc-px: 8px; --ui-tglc-fs: 12px; --ui-tglc-lh: 16px; --ui-tglc-icon-size: 14px; --ui-tglc-gap: 6px; }
.ui-tglc[data-size="lg"] { --ui-tglc-h: 32px; --ui-tglc-px: 12px; }
.ui-tglc[data-disabled] { opacity: 0.5; }
.ui-tglc *, .ui-tglc *::before, .ui-tglc *::after { box-sizing: border-box; }
/* Nothing to show – no empty track */
.ui-tglc:not(:has(> .ui-tglc__item)) { display: none; }

/* An item: the fill is its own layer, so it can grow in from the middle */
.ui-tglc__item {
  position: relative;
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  gap: 6px;
  max-width: 100%;
  min-width: var(--ui-tglc-h);
  height: var(--ui-tglc-h);
  margin: 0;
  padding: 0 var(--ui-tglc-px);
  border: 0;
  border-radius: var(--ui-tglc-r);
  background: transparent;
  color: inherit;
  font: inherit;
  white-space: nowrap;
  cursor: pointer;
  -webkit-user-select: none;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition: color 90ms ease, background-color 90ms ease, transform 160ms var(--ui-tglc-ease);
}
.ui-tglc__item::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: var(--ui-tglc-fill);
  opacity: 0;
  transform: scale(0.88);
  pointer-events: none;
  transition: opacity 120ms ease, transform 200ms var(--ui-tglc-ease);
}
.ui-tglc__item[aria-pressed="true"] { color: var(--ui-tglc-ink); }
.ui-tglc__item[aria-pressed="true"]::before { opacity: 1; transform: none; }
.ui-tglc__item[data-icon-only] { padding: 0; width: var(--ui-tglc-h); }
.ui-tglc__item:active:not(:disabled) { transform: scale(0.96); }
.ui-tglc__item:disabled { opacity: 0.4; cursor: not-allowed; }
.ui-tglc[data-disabled] .ui-tglc__item:disabled { opacity: 1; }
.ui-tglc__item:focus-visible { outline: 2px solid var(--ui-tglc-focus); outline-offset: 2px; }
@media (hover: hover) {
  .ui-tglc__item:not([aria-pressed="true"]):not(:disabled):hover { background-color: var(--ui-tglc-wash); color: var(--ui-tglc-ink); }
}

.ui-tglc__icon, .ui-tglc__label { position: relative; z-index: 1; }
.ui-tglc__icon { display: grid; flex: none; place-items: center; width: var(--ui-tglc-icon-size); height: var(--ui-tglc-icon-size); overflow: hidden; color: var(--ui-tglc-icon); transition: color 90ms ease; }
.ui-tglc__icon svg, .ui-tglc__icon img { display: block; width: 100%; height: 100%; object-fit: contain; }
.ui-tglc__item[aria-pressed="true"] .ui-tglc__icon { color: var(--ui-tglc-ink); }
@media (hover: hover) {
  .ui-tglc__item:not(:disabled):hover .ui-tglc__icon { color: var(--ui-tglc-ink); }
}
/* Long labels end in … instead of pushing the row wider than its container */
.ui-tglc__label { min-width: 0; overflow: hidden; text-overflow: ellipsis; }

/* Buttons (default): separate chips with a hairline; many of them wrap onto the next line */
.ui-tglc[data-variant="buttons"] .ui-tglc__item { box-shadow: inset 0 0 0 0.5px var(--ui-tglc-line); }

/* Tray: a compact light-gray track; pressed items are raised in white */
.ui-tglc[data-variant="tray"] {
  flex-wrap: nowrap;
  gap: 0;
  padding: var(--ui-tglc-pad);
  overflow-x: auto;
  border-radius: calc(var(--ui-tglc-r) + var(--ui-tglc-pad));
  background: var(--ui-tglc-track);
  scrollbar-width: none;
}
.ui-tglc[data-variant="tray"]::-webkit-scrollbar { display: none; }
.ui-tglc[data-variant="tray"] .ui-tglc__item { --ui-tglc-h-in: calc(var(--ui-tglc-h) - var(--ui-tglc-pad) * 2); height: var(--ui-tglc-h-in); min-width: var(--ui-tglc-h-in); }
.ui-tglc[data-variant="tray"] .ui-tglc__item[data-icon-only] { width: var(--ui-tglc-h-in); }
.ui-tglc[data-variant="tray"] .ui-tglc__item::before { background: var(--ui-tglc-card); box-shadow: var(--ui-tglc-card-shadow); }
.ui-tglc[data-variant="tray"] .ui-tglc__item:focus-visible { outline-offset: -2px; }
@media (hover: hover) {
  .ui-tglc[data-variant="tray"] .ui-tglc__item:not([aria-pressed="true"]):not(:disabled):hover { background-color: transparent; }
}

/* Touch screens: every item at least 36px tall */
@media (pointer: coarse) {
  .ui-tglc[data-size] { --ui-tglc-h: 36px; }
  .ui-tglc[data-size="lg"] { --ui-tglc-h: 40px; }
  .ui-tglc[data-variant="tray"][data-size] { --ui-tglc-h: 40px; }
}
@media (prefers-reduced-motion: reduce) {
  .ui-tglc__item, .ui-tglc__item::before, .ui-tglc__icon { transition: none; }
  .ui-tglc__item:active:not(:disabled) { transform: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tglc {
  --ui-tglc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-tglc-text: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-tglc-icon: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-tglc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-tglc-wash: var(--aui-subtle, rgba(255, 255, 255, 0.04));
  --ui-tglc-fill: rgba(255, 255, 255, 0.08);
  --ui-tglc-track: var(--aui-subtle, rgba(255, 255, 255, 0.05));
  --ui-tglc-card: var(--aui-surface, #2c2c2f);
  --ui-tglc-card-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px rgba(0, 0, 0, 0.4);
  --ui-tglc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;ne("j",Object.freeze(Object.defineProperty({__proto__:null,ToggleGroup:ga},Symbol.toStringTag,{value:"Module"})));function ma(t){const{items:r,size:n="md",variant:i="tray",disabled:s=!1,"aria-label":g,"aria-labelledby":f,className:j}=t,m=t.type==="single",k=o.useMemo(()=>{const l=new Set;return(Array.isArray(r)?r:[]).filter(h=>!h||h.value==null||l.has(String(h.value))?!1:(l.add(String(h.value)),!0))},[r]),d=n==="sm"||n==="lg"?n:"md",u=i==="buttons"?"buttons":"tray",[_,w]=o.useState(()=>Ze(t.defaultValue)),S=t.value!==void 0,B=S?Ze(t.value):_,E=o.useRef(null),[V,H]=o.useState(null),C=l=>{const h=k.find(N=>N.value===l);if(!h||h.disabled||s)return;const D=B.includes(l),b=m?D?[]:[l]:k.map(N=>N.value).filter(N=>N===l?!D:B.includes(N));S||w(b),t.type==="single"?t.onChange?.(b[0]??null):t.onChange?.(b)},A=k.filter(l=>!l.disabled&&!s),M=A.find(l=>l.value===V)?.value??A.find(l=>B.includes(l.value))?.value??A[0]?.value,y=l=>{if(!A.length||l.altKey||l.ctrlKey||l.metaKey)return;const h=Array.from(E.current?.querySelectorAll(":scope > .ui-tgl__item:not(:disabled)")??[]),D=h.indexOf(document.activeElement);if(D<0)return;const b=E.current?getComputedStyle(E.current).direction==="rtl":!1,N=b?"ArrowLeft":"ArrowRight",F=b?"ArrowRight":"ArrowLeft";let T=-1;l.key===N||l.key==="ArrowDown"?T=(D+1)%h.length:l.key===F||l.key==="ArrowUp"?T=(D-1+h.length)%h.length:l.key==="Home"?T=0:l.key==="End"&&(T=h.length-1),!(T<0)&&(l.preventDefault(),h[T].focus())};return e.jsxs("div",{ref:E,role:"group","aria-label":g,"aria-labelledby":f,"aria-disabled":s||void 0,className:["ui-tgl",j].filter(Boolean).join(" "),"data-size":d,"data-variant":u,"data-disabled":s||void 0,onKeyDown:y,children:[e.jsx("style",{href:"ui-toggle-group",precedence:"default",children:va}),k.map(l=>{const h=B.includes(l.value),D=l.label??(l.icon?null:String(l.value)),b=D==null;return e.jsxs("button",{type:"button",className:"ui-tgl__item","aria-pressed":h,"aria-label":l.ariaLabel,title:b?l.ariaLabel:void 0,"data-icon-only":b||void 0,disabled:l.disabled||s,tabIndex:l.value===M?0:-1,onFocus:()=>H(l.value),onClick:()=>C(l.value),children:[l.icon!=null&&e.jsx("span",{className:"ui-tgl__icon","aria-hidden":"true",children:l.icon}),D!=null&&e.jsx("span",{className:"ui-tgl__label",dir:"auto",children:D})]},String(l.value))})]})}function Ze(t){return Array.isArray(t)?t.filter(r=>r!=null):t==null?[]:[t]}const va=`
/* Colors as variables – override them on .ui-tgl (see Theming in the docs) */
.ui-tgl {
  --ui-tgl-tray: var(--aui-subtle, #f0f0f0);
  --ui-tgl-pill: var(--aui-surface, #ffffff);
  --ui-tgl-pill-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.08), 0 1px 2px rgba(0, 0, 0, 0.08), 0 2px 8px -2px rgba(0, 0, 0, 0.06);
  --ui-tgl-line: var(--aui-border, #e5e5e5);
  --ui-tgl-line-strong: #d4d4d4;
  --ui-tgl-chip: var(--aui-surface, #ffffff);
  --ui-tgl-fill: #f0f0f0;
  --ui-tgl-wash: rgba(0, 0, 0, 0.04);
  --ui-tgl-ink: var(--aui-ink, #171717);
  --ui-tgl-text: var(--aui-muted, #737373);
  --ui-tgl-hover-text: var(--aui-ink, #404040);
  --ui-tgl-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-tgl-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  /* Size: md */
  --ui-tgl-h: 30px;
  --ui-tgl-px: 12px;
  --ui-tgl-fs: 13.5px;
  --ui-tgl-icon-size: 15px;
  --ui-tgl-gap: 8px;
  --ui-tgl-pad: 3px;
  --ui-tgl-r: calc(var(--aui-radius, 10px) + 1px);

  box-sizing: border-box;
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--ui-tgl-gap);
  max-width: 100%;
  min-width: 0;
  vertical-align: middle;
  font-family: var(--aui-font, "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: var(--ui-tgl-fs);
  font-weight: 500;
  line-height: 20px;
  color: var(--ui-tgl-text);
  -webkit-font-smoothing: antialiased;
}
.ui-tgl[data-size="sm"] { --ui-tgl-h: 26px; --ui-tgl-px: 10px; --ui-tgl-fs: 12.5px; --ui-tgl-icon-size: 14px; --ui-tgl-gap: 6px; --ui-tgl-pad: 2px; --ui-tgl-r: calc(var(--aui-radius, 10px) - 1px); }
.ui-tgl[data-size="lg"] { --ui-tgl-h: 36px; --ui-tgl-px: 16px; --ui-tgl-fs: 14px; --ui-tgl-icon-size: 16px; --ui-tgl-pad: 4px; --ui-tgl-r: calc(var(--aui-radius, 10px) + 3px); }
.ui-tgl[data-disabled] { opacity: 0.5; }
.ui-tgl *, .ui-tgl *::before, .ui-tgl *::after { box-sizing: border-box; }
/* Nothing to show – no empty track */
.ui-tgl:not(:has(> .ui-tgl__item)) { display: none; }

/* An item: the pressed fill is its own layer, so it can grow in from the middle */
.ui-tgl__item {
  position: relative;
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  gap: 6px;
  max-width: 100%;
  min-width: var(--ui-tgl-h);
  height: var(--ui-tgl-h);
  margin: 0;
  padding: 0 var(--ui-tgl-px);
  border: 0;
  border-radius: calc(var(--ui-tgl-r) - var(--ui-tgl-pad));
  background: transparent;
  color: inherit;
  font: inherit;
  white-space: nowrap;
  cursor: pointer;
  -webkit-user-select: none;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition: color 200ms ease, background-color 160ms ease, box-shadow 160ms ease, transform 200ms var(--ui-tgl-ease);
}
.ui-tgl__item::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: var(--ui-tgl-pill);
  box-shadow: var(--ui-tgl-pill-shadow);
  opacity: 0;
  transform: scale(0.86);
  pointer-events: none;
  transition: opacity 160ms ease, transform 320ms var(--ui-tgl-ease);
}
.ui-tgl__item[aria-pressed="true"] { color: var(--ui-tgl-ink); }
.ui-tgl__item[aria-pressed="true"]::before { opacity: 1; transform: none; }
.ui-tgl__item[data-icon-only] { padding: 0; width: var(--ui-tgl-h); }
.ui-tgl__item:active:not(:disabled) { transform: scale(0.96); }
.ui-tgl__item:disabled { opacity: 0.4; cursor: not-allowed; }
.ui-tgl[data-disabled] .ui-tgl__item:disabled { opacity: 1; }
.ui-tgl__item:focus-visible { outline: 2px solid var(--ui-tgl-focus); outline-offset: 2px; }
@media (hover: hover) {
  .ui-tgl__item:not([aria-pressed="true"]):not(:disabled):hover { color: var(--ui-tgl-hover-text); }
}

.ui-tgl__icon, .ui-tgl__label { position: relative; z-index: 1; }
.ui-tgl__icon { display: grid; flex: none; place-items: center; width: var(--ui-tgl-icon-size); height: var(--ui-tgl-icon-size); overflow: hidden; }
.ui-tgl__icon svg, .ui-tgl__icon img { display: block; width: 100%; height: 100%; object-fit: contain; }
/* Long labels end in … instead of pushing the row wider than its container */
.ui-tgl__label { min-width: 0; overflow: hidden; text-overflow: ellipsis; }

/* Tray (default): the light-gray track of the Segmented Control; it scrolls sideways if it doesn't fit */
.ui-tgl[data-variant="tray"] {
  flex-wrap: nowrap;
  gap: 0;
  padding: var(--ui-tgl-pad);
  overflow-x: auto;
  border-radius: var(--ui-tgl-r);
  background: var(--ui-tgl-tray);
  scrollbar-width: none;
}
.ui-tgl[data-variant="tray"]::-webkit-scrollbar { display: none; }
.ui-tgl[data-variant="tray"] .ui-tgl__item:focus-visible { outline-offset: -2px; }

/* Buttons: separate white chips with an edge; pressed ones sink into a gray fill. Many of them wrap */
.ui-tgl[data-variant="buttons"] .ui-tgl__item {
  border-radius: calc(var(--ui-tgl-r) - 2px);
  background: var(--ui-tgl-chip);
  box-shadow: inset 0 0 0 1px var(--ui-tgl-line), 0 1px 2px rgba(0, 0, 0, 0.04);
}
.ui-tgl[data-variant="buttons"] .ui-tgl__item::before { background: var(--ui-tgl-fill); box-shadow: inset 0 0 0 1px var(--ui-tgl-line-strong); }
.ui-tgl[data-variant="buttons"] .ui-tgl__item[aria-pressed="true"] { box-shadow: none; }
@media (hover: hover) {
  .ui-tgl[data-variant="buttons"] .ui-tgl__item:not([aria-pressed="true"]):not(:disabled):hover { background: var(--aui-subtle, #fafafa); box-shadow: inset 0 0 0 1px var(--ui-tgl-line-strong), 0 1px 2px rgba(0, 0, 0, 0.04); }
}

/* Touch screens: every item at least 36px tall */
@media (pointer: coarse) {
  .ui-tgl[data-size] { --ui-tgl-h: 36px; }
  .ui-tgl[data-size="lg"] { --ui-tgl-h: 40px; }
}
@media (prefers-reduced-motion: reduce) {
  .ui-tgl__item, .ui-tgl__item::before { transition: none; }
  .ui-tgl__item:active:not(:disabled) { transform: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tgl {
  --ui-tgl-tray: var(--aui-subtle, #111113);
  --ui-tgl-pill: var(--aui-surface, #26262a);
  --ui-tgl-pill-shadow: 0 0 0 1px rgba(255, 255, 255, 0.06), 0 1px 2px rgba(0, 0, 0, 0.4);
  --ui-tgl-line: var(--aui-border, #2a2a2e);
  --ui-tgl-line-strong: #3a3a3f;
  --ui-tgl-chip: var(--aui-surface, #161618);
  --ui-tgl-fill: #26262a;
  --ui-tgl-wash: rgba(255, 255, 255, 0.05);
  --ui-tgl-ink: var(--aui-ink, #ededed);
  --ui-tgl-text: var(--aui-muted, #8b8b92);
  --ui-tgl-hover-text: var(--aui-ink, #c8c8cc);
  --ui-tgl-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
:where(.dark, [data-theme="dark"]) .ui-tgl[data-variant="buttons"] .ui-tgl__item { box-shadow: inset 0 0 0 1px var(--ui-tgl-line); }
`;ne("k",Object.freeze(Object.defineProperty({__proto__:null,ToggleGroup:ma},Symbol.toStringTag,{value:"Module"})));function ba({name:t,summary:r,icon:n,status:i,args:s,result:g,error:f,startedAt:j,duration:m,defaultOpen:k=!1,open:d,onOpenChange:u,openOnError:_=!0,onRetry:w,maxCodeHeight:S=220,className:B}){const E=o.useId(),[V,H]=o.useState(k),C=d??V,A=F=>{d===void 0&&H(F),u?.(F)},[M,y]=o.useState(i),[l,h]=o.useState(!1);i!==M&&(y(i),d===void 0&&_&&(i==="error"&&!V?(H(!0),h(!0)):M==="error"&&l&&(H(!1),h(!1))));const D=tt(i==="running",j,!1),b=i==="running"?D??0:m??D,N=i==="running"?`${t} running`:i==="success"?`${t} finished`:`${t} failed${f?`: ${f}`:""}`;return e.jsxs("div",{className:["ui-tclc",B].filter(Boolean).join(" "),"data-status":i,"data-open":C||void 0,children:[e.jsx("style",{href:"ui-tool-call-clean",precedence:"default",children:it}),e.jsx("span",{className:"ui-tclc-sr",role:"status","aria-live":"polite",children:N}),e.jsxs("button",{type:"button",className:"ui-tclc__head","aria-expanded":C,"aria-controls":`${E}-body`,onClick:()=>{h(!1),A(!C)},children:[e.jsx("span",{className:"ui-tclc__icon","aria-hidden":"true",children:n??e.jsx(et,{})}),e.jsxs("span",{className:"ui-tclc__main",children:[e.jsx("code",{className:"ui-tclc__name",title:t,children:t}),r!=null&&e.jsx("span",{className:"ui-tclc__summary",dir:"auto",title:typeof r=="string"?r:void 0,children:r})]}),e.jsxs("span",{className:"ui-tclc__status",children:[i==="running"&&e.jsx(ka,{}),i==="success"&&e.jsxs("svg",{className:"ui-tclc__ok",viewBox:"0 0 16 16","aria-hidden":"true",children:[e.jsx("circle",{cx:"8",cy:"8",r:"7"}),e.jsx("path",{d:"M5.1 8.2 7.1 10.1 10.9 6",pathLength:1})]}),i==="error"&&e.jsx(Je,{}),e.jsx("span",{className:"ui-tclc__time",children:i==="error"?"Failed":b!=null?at(b,i==="running"):null})]},i),e.jsx(Qe,{})]}),e.jsx("div",{className:"ui-tclc__body",id:`${E}-body`,inert:!C,children:e.jsx("div",{className:"ui-tclc__clip",children:e.jsxs("div",{className:"ui-tclc__sections",children:[i==="error"&&e.jsxs("div",{className:"ui-tclc__error",children:[e.jsx(Je,{}),e.jsx("p",{className:"ui-tclc__error-text",dir:"auto",children:f??"The tool call failed."}),w&&e.jsxs("button",{type:"button",className:"ui-tclc__retry",onClick:w,children:[e.jsxs("svg",{viewBox:"0 0 16 16","aria-hidden":"true",children:[e.jsx("path",{d:"M2.75 8a5.25 5.25 0 1 0 1.6-3.77"}),e.jsx("path",{d:"M2.5 2.5v2.75h2.75"})]}),"Retry"]})]}),s!==void 0&&e.jsx(Xe,{label:"Arguments",value:s,cap:S}),g!==void 0?e.jsx(Xe,{label:"Result",value:g,cap:S}):i==="running"?e.jsxs("div",{className:"ui-tclc__section",children:[e.jsx("div",{className:"ui-tclc__section-head",children:e.jsx("span",{className:"ui-tclc__label",children:"Result"})}),e.jsx("p",{className:"ui-tclc__pending",children:"Waiting for result…"})]}):null,s===void 0&&g===void 0&&i==="success"&&e.jsx("p",{className:"ui-tclc__pending",children:"No arguments or result."})]})})})]})}function _a({children:t,label:r,runningLabel:n="Using tools…",duration:i,defaultOpen:s=!1,open:g,onOpenChange:f,className:j}){const m=o.useId(),[k,d]=o.useState(s),u=g??k,_=o.Children.toArray(t).filter(o.isValidElement).map(y=>y.props),w=_.some(y=>y.status==="running"),S=_.filter(y=>y.status==="error").length,B=_.reduce((y,l)=>l.status==="running"&&l.startedAt!=null&&(y==null||l.startedAt<y)?l.startedAt:y,void 0),E=tt(w,B,!0),V=_.length&&_.every(y=>y.duration!=null)?_.reduce((y,l)=>y+(l.duration??0),0):null,H=w?E:i??V??E,C=`Used ${_.length.toLocaleString("en-US")} ${_.length===1?"tool":"tools"}`,A=w?n:r??C,M=_.slice(-3);return e.jsxs("div",{className:["ui-tclc-group",j].filter(Boolean).join(" "),"data-running":w||void 0,"data-open":u||void 0,children:[e.jsx("style",{href:"ui-tool-call-clean",precedence:"default",children:it}),e.jsx("span",{className:"ui-tclc-sr",role:"status","aria-live":"polite",children:w?n:`${C}${S?`, ${S} failed`:""}`}),e.jsxs("button",{type:"button",className:"ui-tclc-group__head","aria-expanded":u,"aria-controls":`${m}-list`,onClick:()=>{g===void 0&&d(!u),f?.(!u)},children:[e.jsx("span",{className:"ui-tclc-group__stack","aria-hidden":"true",children:M.map((y,l)=>e.jsx("span",{className:"ui-tclc__icon",children:y.icon??e.jsx(et,{})},_.length-M.length+l))}),e.jsxs("span",{className:"ui-tclc-group__title",children:[e.jsx("span",{className:w?"ui-tclc-group__label ui-tclc__shine":"ui-tclc-group__label","data-text":A,children:A}),!w&&S>0&&e.jsxs("span",{className:"ui-tclc-group__failed",children:["· ",S," failed"]}),H!=null&&e.jsxs("span",{className:"ui-tclc-group__time",children:["· ",at(H,w)]})]},w?"busy":"done"),e.jsx(Qe,{})]}),e.jsx("div",{className:"ui-tclc__body",id:`${m}-list`,inert:!u,children:e.jsx("div",{className:"ui-tclc__clip",children:e.jsx("div",{className:"ui-tclc-group__list",children:t})})})]})}const Ge=640;function Xe({label:t,value:r,cap:n}){const{text:i,json:s}=ya(r),g=o.useRef(null),[f,j]=o.useState(!1),[m,k]=o.useState(0);o.useLayoutEffect(()=>{const u=g.current,_=u?.firstElementChild;if(!u||!_)return;const w=()=>k(u.scrollHeight);w();const S=new ResizeObserver(w);return S.observe(_),()=>S.disconnect()},[i]);const d=m>n+24;return e.jsxs("div",{className:"ui-tclc__section",children:[e.jsxs("div",{className:"ui-tclc__section-head",children:[e.jsx("span",{className:"ui-tclc__label",children:t}),e.jsx(wa,{text:i,label:t.toLowerCase()})]}),e.jsx("pre",{ref:g,className:"ui-tclc__code","data-capped":d&&!f||void 0,"data-scroll":d&&f&&m>Ge||void 0,style:d?{maxHeight:f?Math.min(m,Ge):n}:void 0,children:e.jsx("code",{children:s?Na(i):i})}),d&&e.jsx("button",{type:"button",className:"ui-tclc__more","aria-expanded":f,onClick:()=>j(!f),children:f?"Show less":"Show all"})]})}function wa({text:t,label:r}){const[n,i]=o.useState(!1);return o.useEffect(()=>{if(!n)return;const s=window.setTimeout(()=>i(!1),1400);return()=>window.clearTimeout(s)},[n]),e.jsxs("button",{type:"button",className:"ui-tclc__copy","data-copied":n||void 0,"aria-label":n?"Copied":`Copy ${r}`,title:n?"Copied":`Copy ${r}`,onClick:()=>Ca(t).then(s=>s&&i(!0)),children:[e.jsxs("svg",{className:"ui-tclc__copy-icon",viewBox:"0 0 16 16","aria-hidden":"true",children:[e.jsx("rect",{x:"5.5",y:"5.5",width:"8.5",height:"8.5",rx:"2"}),e.jsx("path",{d:"M10.5 3.75v-.25A1.5 1.5 0 0 0 9 2H3.5A1.5 1.5 0 0 0 2 3.5V9a1.5 1.5 0 0 0 1.5 1.5h.25"})]}),e.jsx("svg",{className:"ui-tclc__copy-done",viewBox:"0 0 16 16","aria-hidden":"true",children:e.jsx("path",{d:"M3.5 8.4 6.6 11.3 12.5 4.9",pathLength:1})})]})}function ka(){return e.jsxs("svg",{className:"ui-tclc__spinner",viewBox:"0 0 16 16","aria-hidden":"true",children:[e.jsx("circle",{cx:"8",cy:"8",r:"6"}),e.jsx("path",{d:"M8 2a6 6 0 0 1 6 6"})]})}function Je(){return e.jsxs("svg",{className:"ui-tclc__err",viewBox:"0 0 16 16","aria-hidden":"true",children:[e.jsx("circle",{cx:"8",cy:"8",r:"7"}),e.jsx("path",{d:"M8 4.9v3.5M8 10.9v.1"})]})}function Qe(){return e.jsx("svg",{className:"ui-tclc__chevron",viewBox:"0 0 12 12","aria-hidden":"true",children:e.jsx("path",{d:"M3.5 5.25 6 7.75l2.5-2.5"})})}function et(){return e.jsx("svg",{viewBox:"0 0 16 16",children:e.jsx("path",{d:"M10.2 2.4a3.5 3.5 0 0 0-4.3 4.6L2.6 10.3a1.4 1.4 0 0 0 2 2L7.9 9a3.5 3.5 0 0 0 4.6-4.3l-2 2-1.6-.4-.4-1.6 1.7-2.3Z"})})}function tt(t,r,n){const i=o.useRef(null),s=o.useRef(0),[g,f]=o.useState(null);return o.useEffect(()=>{if(!t){i.current!==null&&(s.current+=Date.now()-i.current,i.current=null,f(s.current));return}n||(s.current=0),i.current=r??Date.now();const j=()=>f(s.current+Date.now()-(i.current??Date.now()));j();const m=window.setInterval(j,100);return()=>window.clearInterval(m)},[t,r,n]),g}function at(t,r){if(!r&&t<1e3)return`${Math.max(1,Math.round(t))}ms`;if(t<6e4)return`${(Math.floor(t/100)/10).toFixed(1)}s`;const n=Math.floor(t/1e3);if(n<3600)return`${Math.floor(n/60)}m ${String(n%60).padStart(2,"0")}s`;const i=Math.floor(n/3600);return i<24?`${i}h ${String(Math.floor(n/60)%60).padStart(2,"0")}m`:`${Math.floor(i/24)}d ${i%24}h`}function ya(t){if(typeof t=="string"){const r=t.trim();if(r.startsWith("{")||r.startsWith("["))try{return{text:JSON.stringify(JSON.parse(r),null,2),json:!0}}catch{}return{text:t,json:!1}}try{const r=JSON.stringify(t,null,2);return r===void 0?{text:String(t),json:!1}:{text:r,json:!0}}catch{return{text:String(t),json:!1}}}const ja=/("(?:[^"\\]|\\.)*")(\s*:)?|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?/g;function Na(t){const r=[],n=new RegExp(ja.source,"g");let i=0,s;for(;s=n.exec(t);){if(s.index>i&&r.push(t.slice(i,s.index)),s[1]&&s[2])r.push(e.jsx("span",{className:"ui-tclc__t-key",children:s[1]},s.index),s[2]);else{const g=s[1]?"str":/^[tfn]/.test(s[0])?"lit":"num";r.push(e.jsx("span",{className:`ui-tclc__t-${g}`,children:s[0]},s.index))}i=s.index+s[0].length}return i<t.length&&r.push(t.slice(i)),r}async function Ca(t){try{return await navigator.clipboard.writeText(t),!0}catch{const r=document.createElement("textarea");r.value=t,r.style.cssText="position:fixed;opacity:0",document.body.appendChild(r),r.select();const n=document.execCommand("copy");return r.remove(),n}}const it=`
/* Colors and motion as variables – override them on .ui-tclc / .ui-tclc-group */
.ui-tclc,
.ui-tclc-group {
  --ui-tclc-card: #ffffff;
  --ui-tclc-strong: var(--aui-ink, #000000);
  --ui-tclc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-tclc-text: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-tclc-muted: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-tclc-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.27));
  --ui-tclc-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-tclc-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-tclc-wash: var(--aui-subtle, rgba(0, 0, 0, 0.03));
  --ui-tclc-wash-big: var(--aui-subtle, rgba(0, 0, 0, 0.015));
  /* The code panel: a 2% black frame, kept opaque so the fade of capped blocks can end on it */
  --ui-tclc-code: #fafafa;
  --ui-tclc-accent: rgba(0, 96, 226, 0.765);
  --ui-tclc-red: var(--aui-red, #f04438);
  --ui-tclc-red-bg: color-mix(in srgb, var(--aui-red, #f04438) 4%, transparent);
  --ui-tclc-red-line: color-mix(in srgb, var(--aui-red, #f04438) 14%, transparent);
  --ui-tclc-key: rgba(0, 0, 0, 0.88);
  --ui-tclc-str: color-mix(in srgb, var(--aui-cyan, #14b3f0) 90%, transparent);
  --ui-tclc-num: var(--aui-warning, #b25e00);
  --ui-tclc-lit: var(--aui-purple, #a651f0);
  --ui-tclc-shine: rgba(255, 255, 255, 0.82);
  /* Strokes are shadows: a 0.5px hairline plus a soft lift */
  --ui-tclc-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-tclc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-tclc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  --ui-tclc-mono: var(--aui-font-mono, ui-monospace, "SF Mono", Menlo, monospace);
  box-sizing: border-box;
  container-type: inline-size;
  min-width: 0;
  color: var(--ui-tclc-ink);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  -webkit-font-smoothing: antialiased;
}
.ui-tclc *,
.ui-tclc-group * { box-sizing: border-box; }

.ui-tclc {
  position: relative;
  border-radius: var(--aui-radius-lg, 10px);
  background: var(--aui-surface, var(--ui-tclc-card));
  box-shadow: var(--aui-shadow-card, var(--ui-tclc-shadow));
}
.ui-tclc-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

/* Header row: icon, name + summary, status, chevron – everything truncates before it overflows */
.ui-tclc__head {
  all: unset;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  min-height: 44px;
  padding: 0 14px;
  border-radius: var(--aui-radius-lg, 10px);
  cursor: pointer;
  transition: background-color 160ms ease, border-radius 0ms linear 380ms;
}
.ui-tclc[data-open] .ui-tclc__head {
  border-radius: var(--aui-radius-lg, 10px) var(--aui-radius-lg, 10px) 0 0;
  transition: background-color 160ms ease;
}
.ui-tclc__head:focus-visible,
.ui-tclc-group__head:focus-visible,
.ui-tclc__copy:focus-visible,
.ui-tclc__more:focus-visible,
.ui-tclc__retry:focus-visible {
  outline: 2px solid var(--ui-tclc-focus);
  outline-offset: 2px;
}
@media (hover: hover) {
  .ui-tclc__head:hover { background: var(--ui-tclc-wash-big); }
  .ui-tclc__head:hover .ui-tclc__chevron { stroke: var(--ui-tclc-ink); }
  .ui-tclc-group__head:hover { background: var(--ui-tclc-wash); color: var(--ui-tclc-ink); }
  .ui-tclc__copy:hover { background: var(--ui-tclc-wash-big); color: var(--ui-tclc-ink); }
  .ui-tclc__more:hover { color: var(--ui-tclc-ink); }
  .ui-tclc__retry:hover { background: var(--ui-tclc-wash-big); }
}

/* The tool's icon: a plain 16px glyph, no tile */
.ui-tclc__icon {
  display: grid;
  place-items: center;
  flex: none;
  width: 16px;
  height: 16px;
  color: var(--ui-tclc-icon);
}
.ui-tclc__icon > svg { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 1.4; stroke-linecap: round; stroke-linejoin: round; }

.ui-tclc__main {
  display: flex;
  align-items: baseline;
  gap: 8px;
  flex: 1;
  min-width: 0;
}
.ui-tclc__name {
  flex: 0 1 auto;
  max-width: 55%;
  overflow: hidden;
  color: var(--ui-tclc-strong);
  font-family: var(--ui-tclc-mono);
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.ui-tclc__summary {
  flex: 1 1 0;
  min-width: 0;
  overflow: hidden;
  color: var(--ui-tclc-text);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.ui-tclc__status {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex: none;
  color: var(--ui-tclc-muted);
  font-size: 12px;
  line-height: 16px;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  animation: ui-tclc-in 360ms var(--ui-tclc-ease) backwards;
}
.ui-tclc[data-status="error"] .ui-tclc__status { color: var(--ui-tclc-red); font-weight: 500; }
.ui-tclc__status > svg { width: 14px; height: 14px; flex: none; fill: none; stroke-linecap: round; stroke-linejoin: round; }
.ui-tclc__spinner circle { stroke: var(--ui-tclc-line); stroke-width: 1.6; }
.ui-tclc__spinner path { stroke: var(--ui-tclc-accent); stroke-width: 1.6; }
.ui-tclc__spinner { animation: ui-tclc-spin 800ms linear infinite; }
/* Done: a solid blue dot whose white check draws itself */
.ui-tclc__ok { animation: ui-tclc-pop 460ms cubic-bezier(0.34, 1.56, 0.64, 1) both; }
.ui-tclc__ok circle { fill: var(--ui-tclc-accent); }
.ui-tclc__ok path { stroke: #fff; stroke-width: 1.5; stroke-dasharray: 1; stroke-dashoffset: 1; animation: ui-tclc-draw 360ms var(--ui-tclc-ease) 160ms forwards; }
.ui-tclc__err circle { fill: var(--ui-tclc-red); }
.ui-tclc__err path { stroke: #fff; stroke-width: 1.6; stroke-linecap: round; }

.ui-tclc__chevron {
  flex: none;
  width: 12px;
  height: 12px;
  fill: none;
  stroke: var(--ui-tclc-icon);
  stroke-width: 1.2;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: transform 360ms var(--ui-tclc-ease), stroke 160ms ease;
}
.ui-tclc[data-open] > .ui-tclc__head .ui-tclc__chevron,
.ui-tclc-group[data-open] > .ui-tclc-group__head .ui-tclc__chevron { transform: rotate(180deg); }

/* Body: grows from 0fr to 1fr, so the height animates without measuring */
.ui-tclc__body {
  display: grid;
  grid-template-rows: 0fr;
  opacity: 0;
  transition: grid-template-rows 380ms var(--ui-tclc-ease), opacity 240ms ease;
}
.ui-tclc[data-open] > .ui-tclc__body,
.ui-tclc-group[data-open] > .ui-tclc__body {
  grid-template-rows: 1fr;
  opacity: 1;
}
.ui-tclc__clip { min-height: 0; overflow: hidden; }
.ui-tclc__sections {
  display: grid;
  gap: 14px;
  padding: 12px 14px 14px;
  border-top: 0.5px solid var(--ui-tclc-line);
}

.ui-tclc__section { display: grid; gap: 6px; min-width: 0; }
.ui-tclc__section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-height: 28px;
}
/* Tiny uppercase labels: "ARGUMENTS", "RESULT" */
.ui-tclc__label {
  color: var(--ui-tclc-muted);
  font-size: 10px;
  line-height: 16px;
  font-weight: 500;
  letter-spacing: 0.5px;
  text-transform: uppercase;
}
.ui-tclc__pending { margin: 0; color: var(--ui-tclc-muted); font-size: 12px; line-height: 16px; }

/* Copy: a small white icon button with the card's hairline */
.ui-tclc__copy {
  all: unset;
  position: relative;
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  background: var(--aui-surface, var(--ui-tclc-card));
  box-shadow: var(--ui-tclc-shadow);
  color: var(--ui-tclc-icon);
  cursor: pointer;
  transition: background-color 160ms ease, color 160ms ease;
}
.ui-tclc__copy svg {
  position: absolute;
  width: 16px;
  height: 16px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.4;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: opacity 200ms ease, transform 320ms var(--ui-tclc-ease), filter 200ms ease;
}
.ui-tclc__copy-icon rect { fill: currentColor; stroke: none; }
.ui-tclc__copy-done { opacity: 0; transform: scale(0.6); filter: blur(2px); stroke-width: 1.7; }
.ui-tclc__copy[data-copied] { color: var(--ui-tclc-accent); }
.ui-tclc__copy[data-copied] .ui-tclc__copy-icon { opacity: 0; transform: scale(0.6); filter: blur(2px); }
.ui-tclc__copy[data-copied] .ui-tclc__copy-done { opacity: 1; transform: none; filter: none; }

/* Code: a faint panel with a 0.5px frame; wraps instead of scrolling sideways, capped blocks fade out */
.ui-tclc__code {
  position: relative;
  margin: 0;
  padding: 10px 12px;
  overflow: hidden;
  border-radius: calc(var(--aui-radius-sm, 5px) + 3px);
  background: var(--ui-tclc-code);
  box-shadow: inset 0 0 0 0.5px var(--ui-tclc-line);
  color: var(--ui-tclc-muted);
  font-family: var(--ui-tclc-mono);
  font-size: 12px;
  line-height: 20px;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  tab-size: 2;
  transition: max-height 420ms var(--ui-tclc-ease);
}
.ui-tclc__code code { display: block; font: inherit; }
.ui-tclc__code::after {
  content: "";
  position: absolute;
  left: 0.5px;
  right: 0.5px;
  bottom: 0.5px;
  height: 56px;
  border-radius: 0 0 calc(var(--aui-radius-sm, 5px) + 2.5px) calc(var(--aui-radius-sm, 5px) + 2.5px);
  background: linear-gradient(to bottom, transparent, var(--ui-tclc-code));
  opacity: 0;
  transition: opacity 240ms ease;
  pointer-events: none;
}
.ui-tclc__code[data-capped]::after { opacity: 1; }
.ui-tclc__code[data-scroll] { overflow-y: auto; overscroll-behavior: contain; }
.ui-tclc__t-key { color: var(--ui-tclc-key); }
.ui-tclc__t-str { color: var(--ui-tclc-str); }
.ui-tclc__t-num { color: var(--ui-tclc-num); }
.ui-tclc__t-lit { color: var(--ui-tclc-lit); }

.ui-tclc__more {
  all: unset;
  justify-self: start;
  padding: 2px 4px;
  margin-left: -4px;
  border-radius: 6px;
  color: var(--ui-tclc-text);
  font-size: 12px;
  line-height: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: color 160ms ease;
}

/* Error: the message on a faint red panel and an optional white Retry button */
.ui-tclc__error {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  padding: 8px 8px 8px 12px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 3px);
  background: var(--ui-tclc-red-bg);
  box-shadow: inset 0 0 0 0.5px var(--ui-tclc-red-line);
}
.ui-tclc__error > .ui-tclc__err { flex: none; align-self: flex-start; width: 16px; height: 16px; margin-top: 6px; }
.ui-tclc__error-text {
  flex: 1;
  min-width: 0;
  /* A stack trace stops at 10 lines and scrolls, so Retry and the arguments stay close */
  max-height: 200px;
  margin: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  white-space: pre-line;
  color: var(--ui-tclc-red);
  font-size: 13px;
  line-height: 20px;
  overflow-wrap: anywhere;
}
.ui-tclc__retry {
  all: unset;
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex: none;
  height: 28px;
  padding: 0 10px 0 6px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  background: var(--aui-surface, var(--ui-tclc-card));
  box-shadow: var(--ui-tclc-shadow);
  color: var(--ui-tclc-strong);
  font-size: 13px;
  line-height: 20px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 160ms ease;
}
.ui-tclc__retry svg { width: 16px; height: 16px; fill: none; stroke: var(--ui-tclc-icon); stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; }
.ui-tclc__retry:active svg { transform: rotate(-60deg); transition: transform 200ms var(--ui-tclc-ease); }

/* Group: one quiet line with the tool icons stacked on small white tiles, the cards below */
.ui-tclc-group { display: grid; }
.ui-tclc-group__head {
  all: unset;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 8px;
  justify-self: start;
  max-width: 100%;
  min-height: 32px;
  margin-left: -6px;
  padding: 4px 10px 4px 6px;
  border-radius: calc(var(--aui-radius, 7px) + 1px);
  color: var(--ui-tclc-ink);
  cursor: pointer;
  transition: background-color 160ms ease, color 160ms ease;
}
.ui-tclc-group__stack { display: flex; flex: none; padding: 0.5px; }
.ui-tclc-group__stack .ui-tclc__icon {
  width: 22px;
  height: 22px;
  border-radius: 6px;
  background: var(--ui-tclc-card);
  box-shadow: var(--ui-tclc-shadow);
  animation: ui-tclc-pop 420ms var(--ui-tclc-ease) both;
}
.ui-tclc-group__stack .ui-tclc__icon + .ui-tclc__icon { margin-left: -4px; }
.ui-tclc-group__stack .ui-tclc__icon > svg { width: 12px; height: 12px; stroke-width: 1.5; }
.ui-tclc-group__title {
  display: flex;
  align-items: baseline;
  gap: 6px;
  min-width: 0;
  white-space: nowrap;
  animation: ui-tclc-in 360ms var(--ui-tclc-ease) backwards;
}
.ui-tclc-group__label {
  position: relative;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  color: inherit;
  font-weight: 500;
}
.ui-tclc-group__label.ui-tclc__shine { color: var(--ui-tclc-muted); }
.ui-tclc-group__failed { flex: none; color: var(--ui-tclc-red); }
.ui-tclc-group__time { flex: none; color: var(--ui-tclc-faint); font-variant-numeric: tabular-nums; }
.ui-tclc-group__list { display: grid; gap: 8px; padding: 6px 0 2px; }

/* A soft light sweeping over "Using tools…" */
.ui-tclc__shine::after {
  content: attr(data-text);
  content: attr(data-text) / "";
  position: absolute;
  inset: 0;
  white-space: nowrap;
  color: transparent;
  background: linear-gradient(90deg, transparent 38%, var(--ui-tclc-shine) 50%, transparent 62%) 100% 0 / 300% 100% no-repeat;
  -webkit-background-clip: text;
  background-clip: text;
  animation: ui-tclc-sweep 1.8s linear infinite;
  pointer-events: none;
}

@keyframes ui-tclc-in {
  from { opacity: 0; transform: translateY(3px); filter: blur(2px); }
  to { opacity: 1; transform: none; filter: none; }
}
@keyframes ui-tclc-pop {
  from { opacity: 0; transform: scale(0.6); }
  to { opacity: 1; transform: none; }
}
@keyframes ui-tclc-spin { to { transform: rotate(360deg); } }
@keyframes ui-tclc-draw { to { stroke-dashoffset: 0; } }
@keyframes ui-tclc-sweep {
  from { background-position: 100% 0; }
  to { background-position: 0% 0; }
}

/* Narrow (phones): a little less padding, the summary gives way first */
@container (max-width: 360px) {
  .ui-tclc__head { gap: 8px; padding: 0 12px; }
  .ui-tclc__sections { padding: 12px 12px 12px; }
}
/* Touch screens: bigger tap targets */
@media (pointer: coarse) {
  .ui-tclc__head { min-height: 52px; }
}
@media (prefers-reduced-motion: reduce) {
  .ui-tclc *,
  .ui-tclc-group *,
  .ui-tclc *::after,
  .ui-tclc-group *::after {
    animation-duration: 1ms !important;
    animation-delay: 0ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 1ms !important;
  }
  .ui-tclc__shine::after { display: none; }
  .ui-tclc__ok path { stroke-dashoffset: 0; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tclc,
:where(.dark, [data-theme="dark"]) .ui-tclc-group {
  --ui-tclc-card: #1c1c1e;
  --ui-tclc-strong: var(--aui-ink, #ffffff);
  --ui-tclc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-tclc-text: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-tclc-muted: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-tclc-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.3));
  --ui-tclc-icon: var(--aui-muted, rgba(255, 255, 255, 0.5));
  --ui-tclc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-tclc-wash: var(--aui-subtle, rgba(255, 255, 255, 0.04));
  --ui-tclc-wash-big: var(--aui-subtle, rgba(255, 255, 255, 0.025));
  --ui-tclc-code: #212123;
  --ui-tclc-accent: var(--aui-blue, #4fb0fe);
  --ui-tclc-red: var(--aui-danger, #ff8a7a);
  --ui-tclc-red-bg: color-mix(in srgb, var(--aui-red, #ff6b5f) 7%, transparent);
  --ui-tclc-red-line: color-mix(in srgb, var(--aui-red, #ff6b5f) 18%, transparent);
  --ui-tclc-key: rgba(255, 255, 255, 0.9);
  --ui-tclc-str: var(--aui-cyan, #5cc6ee);
  --ui-tclc-num: var(--aui-orange, #f2a15c);
  --ui-tclc-lit: #cfaff5;
  --ui-tclc-shine: #ffffff;
  --ui-tclc-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-tclc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;ne("l",Object.freeze(Object.defineProperty({__proto__:null,ToolCallCard:ba,ToolCallGroup:_a},Symbol.toStringTag,{value:"Module"})));function za({name:t,summary:r,icon:n,status:i,args:s,result:g,error:f,startedAt:j,duration:m,defaultOpen:k=!1,open:d,onOpenChange:u,openOnError:_=!0,onRetry:w,maxCodeHeight:S=220,className:B}){const E=o.useId(),[V,H]=o.useState(k),C=d??V,A=F=>{d===void 0&&H(F),u?.(F)},[M,y]=o.useState(i),[l,h]=o.useState(!1);i!==M&&(y(i),d===void 0&&_&&(i==="error"&&!V?(H(!0),h(!0)):M==="error"&&l&&(H(!1),h(!1))));const D=lt(i==="running",j,!1),b=i==="running"?D??0:m??D,N=i==="running"?`${t} running`:i==="success"?`${t} finished`:`${t} failed${f?`: ${f}`:""}`;return e.jsxs("div",{className:["ui-tcl",B].filter(Boolean).join(" "),"data-status":i,"data-open":C||void 0,children:[e.jsx("style",{href:"ui-tool-call",precedence:"default",children:dt}),e.jsx("span",{className:"ui-tcl-sr",role:"status","aria-live":"polite",children:N}),e.jsxs("button",{type:"button",className:"ui-tcl__head","aria-expanded":C,"aria-controls":`${E}-body`,onClick:()=>{h(!1),A(!C)},children:[e.jsx("span",{className:"ui-tcl__icon","aria-hidden":"true",children:n??e.jsx(ct,{})}),e.jsxs("span",{className:"ui-tcl__main",children:[e.jsx("code",{className:"ui-tcl__name",title:t,children:t}),r!=null&&e.jsx("span",{className:"ui-tcl__summary",dir:"auto",title:typeof r=="string"?r:void 0,children:r})]}),e.jsxs("span",{className:"ui-tcl__status",children:[i==="running"&&e.jsx(Ma,{}),i==="success"&&e.jsx("svg",{className:"ui-tcl__ok",viewBox:"0 0 16 16","aria-hidden":"true",children:e.jsx("path",{d:"M3.5 8.4 6.6 11.3 12.5 4.9",pathLength:1})}),i==="error"&&e.jsx(nt,{}),e.jsx("span",{className:"ui-tcl__time",children:i==="error"?"Failed":b!=null?ut(b,i==="running"):null})]},i),e.jsx(st,{})]}),e.jsx("div",{className:"ui-tcl__body",id:`${E}-body`,inert:!C,children:e.jsx("div",{className:"ui-tcl__clip",children:e.jsxs("div",{className:"ui-tcl__sections",children:[i==="error"&&e.jsxs("div",{className:"ui-tcl__error",children:[e.jsx(nt,{}),e.jsx("p",{className:"ui-tcl__error-text",dir:"auto",children:f??"The tool call failed."}),w&&e.jsxs("button",{type:"button",className:"ui-tcl__retry",onClick:w,children:[e.jsxs("svg",{viewBox:"0 0 16 16","aria-hidden":"true",children:[e.jsx("path",{d:"M2.75 8a5.25 5.25 0 1 0 1.6-3.77"}),e.jsx("path",{d:"M2.5 2.5v2.75h2.75"})]}),"Retry"]})]}),s!==void 0&&e.jsx(ot,{label:"Arguments",value:s,cap:S}),g!==void 0?e.jsx(ot,{label:"Result",value:g,cap:S}):i==="running"?e.jsxs("div",{className:"ui-tcl__section",children:[e.jsx("div",{className:"ui-tcl__section-head",children:e.jsx("span",{className:"ui-tcl__label",children:"Result"})}),e.jsx("p",{className:"ui-tcl__pending",children:"Waiting for result…"})]}):null,s===void 0&&g===void 0&&i==="success"&&e.jsx("p",{className:"ui-tcl__pending",children:"No arguments or result."})]})})})]})}function Sa({children:t,label:r,runningLabel:n="Using tools…",duration:i,defaultOpen:s=!1,open:g,onOpenChange:f,className:j}){const m=o.useId(),[k,d]=o.useState(s),u=g??k,_=o.Children.toArray(t).filter(o.isValidElement).map(y=>y.props),w=_.some(y=>y.status==="running"),S=_.filter(y=>y.status==="error").length,B=_.reduce((y,l)=>l.status==="running"&&l.startedAt!=null&&(y==null||l.startedAt<y)?l.startedAt:y,void 0),E=lt(w,B,!0),V=_.length&&_.every(y=>y.duration!=null)?_.reduce((y,l)=>y+(l.duration??0),0):null,H=w?E:i??V??E,C=`Used ${_.length.toLocaleString("en-US")} ${_.length===1?"tool":"tools"}`,A=w?n:r??C,M=_.slice(-3);return e.jsxs("div",{className:["ui-tcl-group",j].filter(Boolean).join(" "),"data-running":w||void 0,"data-open":u||void 0,children:[e.jsx("style",{href:"ui-tool-call",precedence:"default",children:dt}),e.jsx("span",{className:"ui-tcl-sr",role:"status","aria-live":"polite",children:w?n:`${C}${S?`, ${S} failed`:""}`}),e.jsxs("button",{type:"button",className:"ui-tcl-group__head","aria-expanded":u,"aria-controls":`${m}-list`,onClick:()=>{g===void 0&&d(!u),f?.(!u)},children:[e.jsx("span",{className:"ui-tcl-group__stack","aria-hidden":"true",children:M.map((y,l)=>e.jsx("span",{className:"ui-tcl__icon",children:y.icon??e.jsx(ct,{})},_.length-M.length+l))}),e.jsxs("span",{className:"ui-tcl-group__title",children:[e.jsx("span",{className:w?"ui-tcl-group__label ui-tcl__shine":"ui-tcl-group__label","data-text":A,children:A}),!w&&S>0&&e.jsxs("span",{className:"ui-tcl-group__failed",children:["· ",S," failed"]}),H!=null&&e.jsxs("span",{className:"ui-tcl-group__time",children:["· ",ut(H,w)]})]},w?"busy":"done"),e.jsx(st,{})]}),e.jsx("div",{className:"ui-tcl__body",id:`${m}-list`,inert:!u,children:e.jsx("div",{className:"ui-tcl__clip",children:e.jsx("div",{className:"ui-tcl-group__list",children:t})})})]})}const rt=640;function ot({label:t,value:r,cap:n}){const{text:i,json:s}=Ta(r),g=o.useRef(null),[f,j]=o.useState(!1),[m,k]=o.useState(0);o.useLayoutEffect(()=>{const u=g.current,_=u?.firstElementChild;if(!u||!_)return;const w=()=>k(u.scrollHeight);w();const S=new ResizeObserver(w);return S.observe(_),()=>S.disconnect()},[i]);const d=m>n+24;return e.jsxs("div",{className:"ui-tcl__section",children:[e.jsxs("div",{className:"ui-tcl__section-head",children:[e.jsx("span",{className:"ui-tcl__label",children:t}),e.jsx($a,{text:i,label:t.toLowerCase()})]}),e.jsx("pre",{ref:g,className:"ui-tcl__code","data-capped":d&&!f||void 0,"data-scroll":d&&f&&m>rt||void 0,style:d?{maxHeight:f?Math.min(m,rt):n}:void 0,children:e.jsx("code",{children:s?Da(i):i})}),d&&e.jsx("button",{type:"button",className:"ui-tcl__more","aria-expanded":f,onClick:()=>j(!f),children:f?"Show less":"Show all"})]})}function $a({text:t,label:r}){const[n,i]=o.useState(!1);return o.useEffect(()=>{if(!n)return;const s=window.setTimeout(()=>i(!1),1400);return()=>window.clearTimeout(s)},[n]),e.jsxs("button",{type:"button",className:"ui-tcl__copy","data-copied":n||void 0,"aria-label":n?"Copied":`Copy ${r}`,title:n?"Copied":`Copy ${r}`,onClick:()=>Ea(t).then(s=>s&&i(!0)),children:[e.jsxs("svg",{className:"ui-tcl__copy-icon",viewBox:"0 0 16 16","aria-hidden":"true",children:[e.jsx("rect",{x:"5.25",y:"5.25",width:"8",height:"8",rx:"2"}),e.jsx("path",{d:"M10.75 5.25v-1a1.5 1.5 0 0 0-1.5-1.5h-4.5a2 2 0 0 0-2 2v4.5a1.5 1.5 0 0 0 1.5 1.5h1"})]}),e.jsx("svg",{className:"ui-tcl__copy-done",viewBox:"0 0 16 16","aria-hidden":"true",children:e.jsx("path",{d:"M3.5 8.4 6.6 11.3 12.5 4.9",pathLength:1})})]})}function Ma(){return e.jsxs("svg",{className:"ui-tcl__spinner",viewBox:"0 0 16 16","aria-hidden":"true",children:[e.jsx("circle",{cx:"8",cy:"8",r:"5.75"}),e.jsx("path",{d:"M8 2.25a5.75 5.75 0 0 1 5.75 5.75"})]})}function nt(){return e.jsxs("svg",{className:"ui-tcl__err",viewBox:"0 0 16 16","aria-hidden":"true",children:[e.jsx("circle",{cx:"8",cy:"8",r:"6"}),e.jsx("path",{d:"M8 5v3.4M8 10.9v.1"})]})}function st(){return e.jsx("svg",{className:"ui-tcl__chevron",viewBox:"0 0 16 16","aria-hidden":"true",children:e.jsx("path",{d:"M4.5 6.25 8 9.75l3.5-3.5"})})}function ct(){return e.jsx("svg",{viewBox:"0 0 16 16",children:e.jsx("path",{d:"M10.2 2.4a3.5 3.5 0 0 0-4.3 4.6L2.6 10.3a1.4 1.4 0 0 0 2 2L7.9 9a3.5 3.5 0 0 0 4.6-4.3l-2 2-1.6-.4-.4-1.6 1.7-2.3Z"})})}function lt(t,r,n){const i=o.useRef(null),s=o.useRef(0),[g,f]=o.useState(null);return o.useEffect(()=>{if(!t){i.current!==null&&(s.current+=Date.now()-i.current,i.current=null,f(s.current));return}n||(s.current=0),i.current=r??Date.now();const j=()=>f(s.current+Date.now()-(i.current??Date.now()));j();const m=window.setInterval(j,100);return()=>window.clearInterval(m)},[t,r,n]),g}function ut(t,r){if(!r&&t<1e3)return`${Math.max(1,Math.round(t))}ms`;if(t<6e4)return`${(Math.floor(t/100)/10).toFixed(1)}s`;const n=Math.floor(t/1e3);if(n<3600)return`${Math.floor(n/60)}m ${String(n%60).padStart(2,"0")}s`;const i=Math.floor(n/3600);return i<24?`${i}h ${String(Math.floor(n/60)%60).padStart(2,"0")}m`:`${Math.floor(i/24)}d ${i%24}h`}function Ta(t){if(typeof t=="string"){const r=t.trim();if(r.startsWith("{")||r.startsWith("["))try{return{text:JSON.stringify(JSON.parse(r),null,2),json:!0}}catch{}return{text:t,json:!1}}try{const r=JSON.stringify(t,null,2);return r===void 0?{text:String(t),json:!1}:{text:r,json:!0}}catch{return{text:String(t),json:!1}}}const Ia=/("(?:[^"\\]|\\.)*")(\s*:)?|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?/g;function Da(t){const r=[],n=new RegExp(Ia.source,"g");let i=0,s;for(;s=n.exec(t);){if(s.index>i&&r.push(t.slice(i,s.index)),s[1]&&s[2])r.push(e.jsx("span",{className:"ui-tcl__t-key",children:s[1]},s.index),s[2]);else{const g=s[1]?"str":/^[tfn]/.test(s[0])?"lit":"num";r.push(e.jsx("span",{className:`ui-tcl__t-${g}`,children:s[0]},s.index))}i=s.index+s[0].length}return i<t.length&&r.push(t.slice(i)),r}async function Ea(t){try{return await navigator.clipboard.writeText(t),!0}catch{const r=document.createElement("textarea");r.value=t,r.style.cssText="position:fixed;opacity:0",document.body.appendChild(r),r.select();const n=document.execCommand("copy");return r.remove(),n}}const dt=`
.ui-tcl,
.ui-tcl-group {
  --ui-tcl-ink: var(--aui-ink, #171717);
  --ui-tcl-text: var(--aui-muted, #6b6b6b);
  --ui-tcl-muted: var(--aui-muted, #8a8a8a);
  --ui-tcl-bg: var(--aui-surface, #ffffff);
  --ui-tcl-line: var(--aui-border, #e7e7e7);
  --ui-tcl-hover: var(--aui-subtle, #fafafa);
  --ui-tcl-tile: #f5f5f5;
  --ui-tcl-code: #fafafa;
  --ui-tcl-ring: #ffffff;
  --ui-tcl-red: var(--aui-danger, #c4320a);
  --ui-tcl-red-bg: color-mix(in srgb, var(--aui-red, #f04438) 6%, transparent);
  --ui-tcl-red-line: color-mix(in srgb, var(--aui-red, #f04438) 16%, transparent);
  --ui-tcl-key: #171717;
  --ui-tcl-str: #0b8576;
  --ui-tcl-num: var(--aui-warning, #b25e00);
  --ui-tcl-lit: #8a35d6;
  --ui-tcl-shine: rgba(255, 255, 255, 0.82);
  --ui-tcl-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-tcl-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  --ui-tcl-mono: var(--aui-font-mono, ui-monospace, "SF Mono", Menlo, monospace);
  box-sizing: border-box;
  min-width: 0;
  color: var(--ui-tcl-text);
  font-family: var(--aui-font, "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13.5px;
  line-height: 1.4;
  letter-spacing: -0.006em;
  -webkit-font-smoothing: antialiased;
}
.ui-tcl *,
.ui-tcl-group * { box-sizing: border-box; }

.ui-tcl {
  position: relative;
  border-radius: calc(var(--aui-radius-lg, 16px) - 4px);
  background: var(--ui-tcl-bg);
  box-shadow: var(--aui-shadow-card, inset 0 0 0 1px var(--ui-tcl-line), 0 1px 2px rgba(0, 0, 0, 0.04));
}
.ui-tcl-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

/* Header: icon, name + summary, status, chevron – everything truncates before it overflows */
.ui-tcl__head {
  all: unset;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  min-height: 44px;
  padding: 8px 10px 8px 9px;
  border-radius: calc(var(--aui-radius-lg, 16px) - 4px);
  cursor: pointer;
  transition: background-color 160ms ease;
}
.ui-tcl[data-open] .ui-tcl__head { border-radius: calc(var(--aui-radius-lg, 16px) - 4px) calc(var(--aui-radius-lg, 16px) - 4px) 0 0; }
.ui-tcl__head:focus-visible,
.ui-tcl-group__head:focus-visible,
.ui-tcl__copy:focus-visible,
.ui-tcl__more:focus-visible,
.ui-tcl__retry:focus-visible {
  outline: 2px solid var(--ui-tcl-focus);
  outline-offset: 2px;
}
@media (hover: hover) {
  .ui-tcl__head:hover { background: var(--ui-tcl-hover); }
  .ui-tcl-group__head:hover { background: var(--ui-tcl-hover); color: var(--ui-tcl-ink); }
  .ui-tcl__copy:hover { background: var(--ui-tcl-hover); color: var(--ui-tcl-ink); }
  .ui-tcl__more:hover { color: var(--ui-tcl-ink); }
  .ui-tcl__retry:hover { background: var(--ui-tcl-hover); }
}

.ui-tcl__icon {
  display: grid;
  place-items: center;
  flex: none;
  width: 26px;
  height: 26px;
  border-radius: 7px;
  background: var(--ui-tcl-tile);
  box-shadow: inset 0 0 0 1px var(--ui-tcl-line);
  color: var(--ui-tcl-ink);
}
.ui-tcl__icon > svg { width: 14px; height: 14px; fill: none; stroke: currentColor; stroke-width: 1.4; stroke-linecap: round; stroke-linejoin: round; }

.ui-tcl__main {
  display: flex;
  align-items: baseline;
  gap: 8px;
  flex: 1;
  min-width: 0;
}
.ui-tcl__name {
  flex: 0 1 auto;
  max-width: 55%;
  overflow: hidden;
  color: var(--ui-tcl-ink);
  font-family: var(--ui-tcl-mono);
  font-size: 12.5px;
  font-weight: 500;
  letter-spacing: 0;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.ui-tcl__summary {
  flex: 1 1 0;
  min-width: 0;
  overflow: hidden;
  color: var(--ui-tcl-text);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.ui-tcl__status {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex: none;
  color: var(--ui-tcl-muted);
  font-size: 12.5px;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  animation: ui-tcl-in 360ms var(--ui-tcl-ease) backwards;
}
.ui-tcl[data-status="error"] .ui-tcl__status { color: var(--ui-tcl-red); }
.ui-tcl__status > svg { width: 14px; height: 14px; flex: none; fill: none; stroke-linecap: round; stroke-linejoin: round; }
.ui-tcl__spinner circle { stroke: currentColor; stroke-width: 1.6; opacity: 0.22; }
.ui-tcl__spinner path { stroke: var(--ui-tcl-ink); stroke-width: 1.6; }
.ui-tcl__spinner { animation: ui-tcl-spin 800ms linear infinite; }
.ui-tcl__ok { stroke: var(--ui-tcl-ink); stroke-width: 1.8; }
.ui-tcl__ok path { stroke-dasharray: 1; stroke-dashoffset: 1; animation: ui-tcl-draw 360ms var(--ui-tcl-ease) 80ms forwards; }
.ui-tcl__err { stroke: var(--ui-tcl-red); stroke-width: 1.5; }

.ui-tcl__chevron {
  flex: none;
  width: 14px;
  height: 14px;
  fill: none;
  stroke: var(--ui-tcl-muted);
  stroke-width: 1.5;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: transform 360ms var(--ui-tcl-ease);
}
.ui-tcl[data-open] > .ui-tcl__head .ui-tcl__chevron,
.ui-tcl-group[data-open] > .ui-tcl-group__head .ui-tcl__chevron { transform: rotate(180deg); }

/* Body: grows from 0fr to 1fr, so the height animates without measuring */
.ui-tcl__body {
  display: grid;
  grid-template-rows: 0fr;
  opacity: 0;
  transition: grid-template-rows 380ms var(--ui-tcl-ease), opacity 240ms ease;
}
.ui-tcl[data-open] > .ui-tcl__body,
.ui-tcl-group[data-open] > .ui-tcl__body {
  grid-template-rows: 1fr;
  opacity: 1;
}
.ui-tcl__clip { min-height: 0; overflow: hidden; }
.ui-tcl__sections {
  display: grid;
  gap: 12px;
  padding: 12px;
  border-top: 1px solid var(--ui-tcl-line);
}

.ui-tcl__section { display: grid; gap: 6px; min-width: 0; }
.ui-tcl__section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-height: 24px;
}
.ui-tcl__label { color: var(--ui-tcl-muted); font-size: 12px; font-weight: 500; }
.ui-tcl__pending { margin: 0; color: var(--ui-tcl-muted); font-size: 12.5px; }

.ui-tcl__copy {
  all: unset;
  position: relative;
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  border-radius: calc(var(--aui-radius-sm, 7px) - 1px);
  color: var(--ui-tcl-muted);
  cursor: pointer;
  transition: background-color 160ms ease, color 160ms ease;
}
.ui-tcl__copy svg {
  position: absolute;
  width: 14px;
  height: 14px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.4;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: opacity 200ms ease, transform 320ms var(--ui-tcl-ease), filter 200ms ease;
}
.ui-tcl__copy-done { opacity: 0; transform: scale(0.6); filter: blur(2px); stroke-width: 1.7; }
.ui-tcl__copy[data-copied] { color: var(--ui-tcl-ink); }
.ui-tcl__copy[data-copied] .ui-tcl__copy-icon { opacity: 0; transform: scale(0.6); filter: blur(2px); }
.ui-tcl__copy[data-copied] .ui-tcl__copy-done { opacity: 1; transform: none; filter: none; }

/* Code: wraps instead of scrolling sideways; capped blocks fade out at the bottom */
.ui-tcl__code {
  position: relative;
  margin: 0;
  padding: 10px 12px;
  overflow: hidden;
  border-radius: calc(var(--aui-radius-sm, 7px) + 1px);
  background: var(--ui-tcl-code);
  box-shadow: inset 0 0 0 1px var(--ui-tcl-line);
  color: var(--ui-tcl-muted);
  font-family: var(--ui-tcl-mono);
  font-size: 12px;
  line-height: 1.6;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  tab-size: 2;
  transition: max-height 420ms var(--ui-tcl-ease);
}
.ui-tcl__code code { display: block; font: inherit; }
.ui-tcl__code::after {
  content: "";
  position: absolute;
  left: 1px;
  right: 1px;
  bottom: 1px;
  height: 56px;
  border-radius: 0 0 var(--aui-radius-sm, 7px) var(--aui-radius-sm, 7px);
  background: linear-gradient(to bottom, transparent, var(--ui-tcl-code));
  opacity: 0;
  transition: opacity 240ms ease;
  pointer-events: none;
}
.ui-tcl__code[data-capped]::after { opacity: 1; }
.ui-tcl__code[data-scroll] { overflow-y: auto; overscroll-behavior: contain; }
.ui-tcl__t-key { color: var(--ui-tcl-key); }
.ui-tcl__t-str { color: var(--ui-tcl-str); }
.ui-tcl__t-num { color: var(--ui-tcl-num); }
.ui-tcl__t-lit { color: var(--ui-tcl-lit); }

.ui-tcl__more {
  all: unset;
  justify-self: start;
  padding: 2px 4px;
  margin-left: -4px;
  border-radius: 5px;
  color: var(--ui-tcl-text);
  font-size: 12.5px;
  font-weight: 500;
  cursor: pointer;
  transition: color 160ms ease;
}

/* Error: the message and an optional retry */
.ui-tcl__error {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 9px 10px 9px 11px;
  border-radius: calc(var(--aui-radius-sm, 7px) + 1px);
  background: var(--ui-tcl-red-bg);
  box-shadow: inset 0 0 0 1px var(--ui-tcl-red-line);
}
.ui-tcl__error > .ui-tcl__err { flex: none; width: 14px; height: 14px; margin-top: 2px; fill: none; stroke-linecap: round; }
.ui-tcl__error-text {
  flex: 1;
  min-width: 0;
  max-height: 200px;
  margin: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  white-space: pre-line;
  color: var(--ui-tcl-red);
  font-size: 13px;
  line-height: 1.45;
  overflow-wrap: anywhere;
}
.ui-tcl__retry {
  all: unset;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  flex: none;
  height: 26px;
  margin: -3px 0;
  padding: 0 10px 0 8px;
  border-radius: var(--aui-radius-sm, 7px);
  background: var(--ui-tcl-bg);
  box-shadow: inset 0 0 0 1px var(--ui-tcl-line), 0 1px 2px rgba(0, 0, 0, 0.04);
  color: var(--ui-tcl-ink);
  font-size: 12.5px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 160ms ease;
}
.ui-tcl__retry svg { width: 13px; height: 13px; fill: none; stroke: currentColor; stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; }
.ui-tcl__retry:active svg { transform: rotate(-60deg); transition: transform 200ms var(--ui-tcl-ease); }

/* Group: one quiet line with the tool icons stacked, the cards below */
.ui-tcl-group { display: grid; }
.ui-tcl-group__head {
  all: unset;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 9px;
  justify-self: start;
  max-width: 100%;
  min-height: 36px;
  padding: 4px 10px 4px 5px;
  border-radius: var(--aui-radius, 10px);
  color: var(--ui-tcl-text);
  cursor: pointer;
  transition: background-color 160ms ease, color 160ms ease;
}
.ui-tcl-group__stack { display: flex; flex: none; }
.ui-tcl-group__stack .ui-tcl__icon {
  width: 24px;
  height: 24px;
  border-radius: 7px;
  box-shadow: inset 0 0 0 1px var(--ui-tcl-line), 0 0 0 2px var(--ui-tcl-ring);
  animation: ui-tcl-pop 420ms var(--ui-tcl-ease) both;
}
.ui-tcl-group__stack .ui-tcl__icon + .ui-tcl__icon { margin-left: -5px; }
.ui-tcl-group__stack .ui-tcl__icon > svg { width: 13px; height: 13px; }
.ui-tcl-group__title {
  display: flex;
  align-items: baseline;
  gap: 5px;
  min-width: 0;
  white-space: nowrap;
  animation: ui-tcl-in 360ms var(--ui-tcl-ease) backwards;
}
.ui-tcl-group__label {
  position: relative;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  color: inherit;
  font-weight: 500;
}
.ui-tcl-group__failed { flex: none; color: var(--ui-tcl-red); }
.ui-tcl-group__time { flex: none; color: var(--ui-tcl-muted); font-variant-numeric: tabular-nums; }
.ui-tcl-group__list { display: grid; gap: 8px; padding-top: 8px; }

/* A soft light sweeping over "Using tools…" */
.ui-tcl__shine::after {
  content: attr(data-text);
  content: attr(data-text) / "";
  position: absolute;
  inset: 0;
  white-space: nowrap;
  color: transparent;
  background: linear-gradient(90deg, transparent 38%, var(--ui-tcl-shine) 50%, transparent 62%) 100% 0 / 300% 100% no-repeat;
  -webkit-background-clip: text;
  background-clip: text;
  animation: ui-tcl-sweep 1.8s linear infinite;
  pointer-events: none;
}

@keyframes ui-tcl-in {
  from { opacity: 0; transform: translateY(3px); filter: blur(2px); }
  to { opacity: 1; transform: none; filter: none; }
}
@keyframes ui-tcl-pop {
  from { opacity: 0; transform: scale(0.6); }
  to { opacity: 1; transform: none; }
}
@keyframes ui-tcl-spin { to { transform: rotate(360deg); } }
@keyframes ui-tcl-draw { to { stroke-dashoffset: 0; } }
@keyframes ui-tcl-sweep {
  from { background-position: 100% 0; }
  to { background-position: 0% 0; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-tcl *,
  .ui-tcl-group *,
  .ui-tcl *::after,
  .ui-tcl-group *::after {
    animation-duration: 1ms !important;
    animation-delay: 0ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 1ms !important;
  }
  .ui-tcl__shine::after { display: none; }
  .ui-tcl__ok path { stroke-dashoffset: 0; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tcl,
:where(.dark, [data-theme="dark"]) .ui-tcl-group {
  --ui-tcl-ink: var(--aui-ink, #ededed);
  --ui-tcl-text: var(--aui-muted, #a1a1a1);
  --ui-tcl-muted: var(--aui-muted, #7c7c7c);
  --ui-tcl-bg: var(--aui-surface, #161618);
  --ui-tcl-line: var(--aui-border, rgba(255, 255, 255, 0.1));
  --ui-tcl-hover: var(--aui-subtle, rgba(255, 255, 255, 0.035));
  --ui-tcl-tile: #1d1d20;
  --ui-tcl-code: #1d1d20;
  --ui-tcl-ring: #161618;
  --ui-tcl-red: var(--aui-danger, #ff8a7a);
  --ui-tcl-red-bg: color-mix(in srgb, var(--aui-red, #ff6b5f) 8%, transparent);
  --ui-tcl-red-line: color-mix(in srgb, var(--aui-red, #ff6b5f) 20%, transparent);
  --ui-tcl-key: #ededed;
  --ui-tcl-str: var(--aui-teal, #4fc3b4);
  --ui-tcl-num: var(--aui-orange, #f2a15c);
  --ui-tcl-lit: #cfaef5;
  --ui-tcl-shine: rgba(255, 255, 255, 0.95);
  --ui-tcl-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
:where(.dark, [data-theme="dark"]) .ui-tcl { box-shadow: var(--aui-shadow-card, inset 0 0 0 1px var(--ui-tcl-line)); }
`;ne("m",Object.freeze(Object.defineProperty({__proto__:null,ToolCallCard:za,ToolCallGroup:Sa},Symbol.toStringTag,{value:"Module"})))})}}));
