System.register(["./runtime.js"],(function(oe,sa){"use strict";var e,r;return{setters:[ke=>{e=ke.j,r=ke.r}],execute:(function(){function ke({size:a=14,label:f,className:s,...g}){return e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-spinner-clean",precedence:"default",children:Xe}),e.jsxs("svg",{...g,className:["ui-spnc",s].filter(Boolean).join(" "),viewBox:"0 0 16 16",width:a,height:a,...f?{role:"status","aria-label":f}:{"aria-hidden":!0},children:[e.jsx("circle",{cx:"8",cy:"8",r:"6",fill:"none",stroke:"currentColor",strokeOpacity:"0.18",strokeWidth:"1.8"}),e.jsx("path",{d:"M8 2a6 6 0 0 1 6 6",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round"})]})]})}const Xe=`
/* One turn every --ui-spnc-speed – override it on .ui-spnc (see Theming in the docs) */
.ui-spnc {
  --ui-spnc-speed: 800ms;
  display: inline-block;
  flex: none;
  vertical-align: middle;
  animation: ui-spnc-turn var(--ui-spnc-speed) linear infinite;
}
@keyframes ui-spnc-turn { to { rotate: 360deg; } }

/* Reduced motion: it still turns – it is the only sign that work goes on – but slowly */
@media (prefers-reduced-motion: reduce) {
  .ui-spnc { --ui-spnc-speed: 2400ms; }
}
`;oe("s",Object.freeze(Object.defineProperty({__proto__:null,Spinner:ke},Symbol.toStringTag,{value:"Module"})));function Ge({size:a=14,label:f,className:s,...g}){return e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-spinner",precedence:"default",children:Je}),e.jsxs("svg",{...g,className:["ui-spn",s].filter(Boolean).join(" "),viewBox:"0 0 16 16",width:a,height:a,...f?{role:"status","aria-label":f}:{"aria-hidden":!0},children:[e.jsx("circle",{cx:"8",cy:"8",r:"6",fill:"none",stroke:"currentColor",strokeOpacity:"0.2",strokeWidth:"2"}),e.jsx("path",{d:"M8 2a6 6 0 0 1 6 6",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round"})]})]})}const Je=`
/* One turn every --ui-spn-speed – override it on .ui-spn (see Theming in the docs) */
.ui-spn {
  --ui-spn-speed: 750ms;
  display: inline-block;
  flex: none;
  vertical-align: middle;
  animation: ui-spn-turn var(--ui-spn-speed) linear infinite;
}
@keyframes ui-spn-turn { to { rotate: 360deg; } }

/* Reduced motion: it still turns – it is the only sign that work goes on – but slowly */
@media (prefers-reduced-motion: reduce) {
  .ui-spn { --ui-spn-speed: 2400ms; }
}
`;oe("a",Object.freeze(Object.defineProperty({__proto__:null,Spinner:Ge},Symbol.toStringTag,{value:"Module"})));function Qe({label:a,description:f,placement:s="start",size:g="md",className:x,id:b,disabled:m,ref:z,"aria-describedby":k,...v}){const p=r.useId(),c=b??`${p}-input`,M=`${p}-desc`;return e.jsxs("div",{className:["ui-swc",x].filter(Boolean).join(" "),"data-placement":s==="end"?"end":"start","data-size":g==="sm"?"sm":"md","data-disabled":m||void 0,children:[e.jsx("style",{href:"ui-switch-clean",precedence:"default",children:et}),e.jsxs("label",{className:"ui-swc__row",htmlFor:c,children:[e.jsxs("span",{className:"ui-swc__control",children:[e.jsx("input",{...v,ref:z,id:c,type:"checkbox",role:"switch",className:"ui-swc__input",disabled:m,"aria-describedby":[k,f?M:null].filter(Boolean).join(" ")||void 0}),e.jsx("span",{className:"ui-swc__track","aria-hidden":"true",children:e.jsx("span",{className:"ui-swc__thumb"})})]}),(a!=null||f!=null)&&e.jsxs("span",{className:"ui-swc__text",children:[a!=null&&e.jsx("span",{className:"ui-swc__label",children:a}),f!=null&&e.jsx("span",{className:"ui-swc__desc",id:M,children:f})]})]})]})}const et=`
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
`;oe("b",Object.freeze(Object.defineProperty({__proto__:null,Switch:Qe},Symbol.toStringTag,{value:"Module"})));function tt({label:a,description:f,placement:s="start",size:g="md",className:x,id:b,disabled:m,ref:z,"aria-describedby":k,...v}){const p=r.useId(),c=b??`${p}-input`,M=`${p}-desc`;return e.jsxs("div",{className:["ui-sw",x].filter(Boolean).join(" "),"data-placement":s==="end"?"end":"start","data-size":g==="sm"?"sm":"md","data-disabled":m||void 0,children:[e.jsx("style",{href:"ui-switch",precedence:"default",children:at}),e.jsxs("label",{className:"ui-sw__row",htmlFor:c,children:[e.jsxs("span",{className:"ui-sw__control",children:[e.jsx("input",{...v,ref:z,id:c,type:"checkbox",role:"switch",className:"ui-sw__input",disabled:m,"aria-describedby":[k,f?M:null].filter(Boolean).join(" ")||void 0}),e.jsx("span",{className:"ui-sw__track","aria-hidden":"true",children:e.jsx("span",{className:"ui-sw__thumb"})})]}),(a!=null||f!=null)&&e.jsxs("span",{className:"ui-sw__text",children:[a!=null&&e.jsx("span",{className:"ui-sw__label",children:a}),f!=null&&e.jsx("span",{className:"ui-sw__desc",id:M,children:f})]})]})]})}const at=`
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
`;oe("_",Object.freeze(Object.defineProperty({__proto__:null,Switch:tt},Symbol.toStringTag,{value:"Module"})));function it({value:a,defaultValue:f=[],onChange:s,label:g,hint:x,error:b,optional:m=!1,placeholder:z="Add…",validate:k,normalize:v=$=>$.trim(),splitOnSpace:p=!1,max:c,avatar:M=!1,disabled:D=!1,name:O,id:B,className:P,"aria-label":ie,ref:X}){const $=r.useId(),A=B??`${$}-input`,L=`${$}-label`,R=`${$}-message`,o=`${$}-live`,[u,I]=r.useState(f),h=a??u,[_,F]=r.useState(""),[j,re]=r.useState(""),[G,T]=r.useState(!1),[J,Y]=r.useState(null),[S,Q]=r.useState(""),Z=r.useRef(null),E=r.useRef(null),ee=c!=null&&h.length>=c,W=b!=null&&typeof b!="boolean"&&b!==""?b:j||null,te=!!b||!!j,q=W??(x!=null&&typeof x!="boolean"&&x!==""?x:null),U=p?/[\s,;]+/:/[,;\n]+/,y=i=>{a===void 0&&I(i),s?.(i)},n=(i,w="")=>{const N=i.split(U).map(v).filter(Boolean);if(!N.length){F(w);return}const H=[],de=[];let ce="";for(const ae of N){const pe=k?k(ae):!0;pe!==!0?(de.push(ae),ce||=pe):h.includes(ae)||H.includes(ae)?Y({tag:ae,n:Date.now()}):c!=null&&h.length+H.length>=c?(de.push(ae),ce||=`Up to ${c} at a time.`):H.push(ae)}H.length&&(y([...h,...H]),Q(H.length===1?`${H[0]} added`:`${H.length} added`)),F([de.join(p?" ":", "),w].filter(Boolean).join(p?" ":", ")),re(ce)},C=(i,w=!0)=>{y(h.filter(N=>N!==i)),Q(`${i} removed`),w&&Z.current?.focus()},d=()=>[...E.current?.querySelectorAll(".ui-tagc__chip")??[]],V=i=>{if(i.nativeEvent.isComposing)return;const w=i.key===","||i.key===";"||p&&i.key===" ";if((i.key==="Enter"||i.key==="Tab"||w)&&_.trim()){i.preventDefault(),n(_);return}if(w){i.preventDefault();return}if(i.key==="Backspace"&&!_&&h.length){i.preventDefault(),G?(C(h[h.length-1]),T(!1)):T(!0);return}if(i.key==="ArrowLeft"&&i.currentTarget.selectionStart===0&&h.length){i.preventDefault(),d().at(-1)?.focus();return}i.key==="Escape"&&_&&(i.preventDefault(),F(""),re("")),T(!1)},le=(i,w)=>{const N=d();if(i.key==="ArrowLeft")i.preventDefault(),N[Math.max(0,w-1)]?.focus();else if(i.key==="ArrowRight")i.preventDefault(),w+1<N.length?N[w+1].focus():Z.current?.focus();else if(i.key==="Backspace"||i.key==="Delete"){i.preventDefault();const H=N[w+1]??null;C(h[w],!1),window.setTimeout(()=>H&&H.isConnected?H.focus():Z.current?.focus())}},ne=i=>{const w=i.clipboardData.getData("text");U.test(w.trim())&&(i.preventDefault(),n(_+(_?p?" ":",":"")+w))};return e.jsxs("div",{className:["ui-tagc",P].filter(Boolean).join(" "),"data-invalid":te||void 0,"data-disabled":D||void 0,children:[e.jsx("style",{href:"ui-tag-input-clean",precedence:"default",children:rt}),g!=null&&e.jsxs("div",{className:"ui-tagc__head",children:[e.jsx("label",{className:"ui-tagc__label",id:L,htmlFor:A,children:g}),m&&e.jsx("span",{className:"ui-tagc__optional",children:"Optional"})]}),e.jsxs("div",{ref:E,className:"ui-tagc__box",onPointerDown:i=>{i.target===i.currentTarget&&(i.preventDefault(),Z.current?.focus())},children:[h.map((i,w)=>e.jsxs("span",{className:"ui-tagc__chip",tabIndex:-1,title:i,"data-armed":G&&w===h.length-1||void 0,"data-flash":J?.tag===i?J.n:void 0,onKeyDown:N=>le(N,w),onAnimationEnd:N=>N.animationName==="ui-tagc-flash"&&Y(null),children:[M&&e.jsx("span",{className:"ui-tagc__avatar","aria-hidden":"true",children:(Array.from(i)[0]??"").toUpperCase()}),e.jsx("span",{className:"ui-tagc__text",children:i}),!D&&e.jsx("button",{type:"button",className:"ui-tagc__remove",tabIndex:-1,"aria-label":`Remove ${i}`,onPointerDown:N=>N.preventDefault(),onClick:()=>C(i),children:e.jsx("svg",{viewBox:"0 0 12 12",width:"10",height:"10","aria-hidden":"true",children:e.jsx("path",{d:"M3 3l6 6M9 3l-6 6"})})})]},i)),e.jsx("input",{ref:i=>{Z.current=i,typeof X=="function"?X(i):X&&(X.current=i)},id:A,className:"ui-tagc__input",value:_,placeholder:ee?"":h.length?"Add more…":z,disabled:D||ee,dir:"auto",autoComplete:"off",spellCheck:!1,"aria-label":ie,"aria-invalid":te||void 0,"aria-describedby":[q?R:null,o].filter(Boolean).join(" "),onChange:i=>{const w=i.target.value;T(!1),j&&re("");const N=w.split(U);N.length>1?n(N.slice(0,-1).join(","),N[N.length-1]):F(w)},onKeyDown:V,onPaste:ne,onBlur:()=>{T(!1),_.trim()&&n(_)}})]}),O&&h.map(i=>e.jsx("input",{type:"hidden",name:O,value:i},i)),(q||c!=null)&&e.jsxs("div",{className:"ui-tagc__foot",children:[q&&e.jsx("p",{className:"ui-tagc__message",id:R,"aria-live":W?"polite":void 0,children:q},W?"error":"hint"),c!=null&&e.jsxs("span",{className:"ui-tagc__count","data-full":ee||void 0,children:[h.length,"/",c]})]}),e.jsx("span",{className:"ui-tagc__sr",id:o,role:"status",children:S})]})}const rt=`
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
`;oe("t",Object.freeze(Object.defineProperty({__proto__:null,TagInput:it},Symbol.toStringTag,{value:"Module"})));function nt({value:a,defaultValue:f=[],onChange:s,label:g,hint:x,error:b,optional:m=!1,placeholder:z="Add…",validate:k,normalize:v=$=>$.trim(),splitOnSpace:p=!1,max:c,avatar:M=!1,disabled:D=!1,name:O,id:B,className:P,"aria-label":ie,ref:X}){const $=r.useId(),A=B??`${$}-input`,L=`${$}-label`,R=`${$}-message`,o=`${$}-live`,[u,I]=r.useState(f),h=a??u,[_,F]=r.useState(""),[j,re]=r.useState(""),[G,T]=r.useState(!1),[J,Y]=r.useState(null),[S,Q]=r.useState(""),Z=r.useRef(null),E=r.useRef(null),ee=c!=null&&h.length>=c,W=b!=null&&typeof b!="boolean"&&b!==""?b:j||null,te=!!b||!!j,q=W??(x!=null&&typeof x!="boolean"&&x!==""?x:null),U=p?/[\s,;]+/:/[,;\n]+/,y=i=>{a===void 0&&I(i),s?.(i)},n=(i,w="")=>{const N=i.split(U).map(v).filter(Boolean);if(!N.length){F(w);return}const H=[],de=[];let ce="";for(const ae of N){const pe=k?k(ae):!0;pe!==!0?(de.push(ae),ce||=pe):h.includes(ae)||H.includes(ae)?Y({tag:ae,n:Date.now()}):c!=null&&h.length+H.length>=c?(de.push(ae),ce||=`Up to ${c} at a time.`):H.push(ae)}H.length&&(y([...h,...H]),Q(H.length===1?`${H[0]} added`:`${H.length} added`)),F([de.join(p?" ":", "),w].filter(Boolean).join(p?" ":", ")),re(ce)},C=(i,w=!0)=>{y(h.filter(N=>N!==i)),Q(`${i} removed`),w&&Z.current?.focus()},d=()=>[...E.current?.querySelectorAll(".ui-tag__chip")??[]],V=i=>{if(i.nativeEvent.isComposing)return;const w=i.key===","||i.key===";"||p&&i.key===" ";if((i.key==="Enter"||i.key==="Tab"||w)&&_.trim()){i.preventDefault(),n(_);return}if(w){i.preventDefault();return}if(i.key==="Backspace"&&!_&&h.length){i.preventDefault(),G?(C(h[h.length-1]),T(!1)):T(!0);return}if(i.key==="ArrowLeft"&&i.currentTarget.selectionStart===0&&h.length){i.preventDefault(),d().at(-1)?.focus();return}i.key==="Escape"&&_&&(i.preventDefault(),F(""),re("")),T(!1)},le=(i,w)=>{const N=d();if(i.key==="ArrowLeft")i.preventDefault(),N[Math.max(0,w-1)]?.focus();else if(i.key==="ArrowRight")i.preventDefault(),w+1<N.length?N[w+1].focus():Z.current?.focus();else if(i.key==="Backspace"||i.key==="Delete"){i.preventDefault();const H=N[w+1]??null;C(h[w],!1),window.setTimeout(()=>H&&H.isConnected?H.focus():Z.current?.focus())}},ne=i=>{const w=i.clipboardData.getData("text");U.test(w.trim())&&(i.preventDefault(),n(_+(_?p?" ":",":"")+w))};return e.jsxs("div",{className:["ui-tag",P].filter(Boolean).join(" "),"data-invalid":te||void 0,"data-disabled":D||void 0,children:[e.jsx("style",{href:"ui-tag-input",precedence:"default",children:ot}),g!=null&&e.jsxs("div",{className:"ui-tag__head",children:[e.jsx("label",{className:"ui-tag__label",id:L,htmlFor:A,children:g}),m&&e.jsx("span",{className:"ui-tag__optional",children:"Optional"})]}),e.jsxs("div",{ref:E,className:"ui-tag__box",onPointerDown:i=>{i.target===i.currentTarget&&(i.preventDefault(),Z.current?.focus())},children:[h.map((i,w)=>e.jsxs("span",{className:"ui-tag__chip",tabIndex:-1,title:i,"data-armed":G&&w===h.length-1||void 0,"data-flash":J?.tag===i?J.n:void 0,onKeyDown:N=>le(N,w),onAnimationEnd:N=>N.animationName==="ui-tag-flash"&&Y(null),children:[M&&e.jsx("span",{className:"ui-tag__avatar","aria-hidden":"true",children:(Array.from(i)[0]??"").toUpperCase()}),e.jsx("span",{className:"ui-tag__text",children:i}),!D&&e.jsx("button",{type:"button",className:"ui-tag__remove",tabIndex:-1,"aria-label":`Remove ${i}`,onPointerDown:N=>N.preventDefault(),onClick:()=>C(i),children:e.jsx("svg",{viewBox:"0 0 12 12",width:"10",height:"10","aria-hidden":"true",children:e.jsx("path",{d:"M3 3l6 6M9 3l-6 6"})})})]},i)),e.jsx("input",{ref:i=>{Z.current=i,typeof X=="function"?X(i):X&&(X.current=i)},id:A,className:"ui-tag__input",value:_,placeholder:ee?"":h.length?"Add more…":z,disabled:D||ee,dir:"auto",autoComplete:"off",spellCheck:!1,"aria-label":ie,"aria-invalid":te||void 0,"aria-describedby":[q?R:null,o].filter(Boolean).join(" "),onChange:i=>{const w=i.target.value;T(!1),j&&re("");const N=w.split(U);N.length>1?n(N.slice(0,-1).join(","),N[N.length-1]):F(w)},onKeyDown:V,onPaste:ne,onBlur:()=>{T(!1),_.trim()&&n(_)}})]}),O&&h.map(i=>e.jsx("input",{type:"hidden",name:O,value:i},i)),(q||c!=null)&&e.jsxs("div",{className:"ui-tag__foot",children:[q&&e.jsx("p",{className:"ui-tag__message",id:R,"aria-live":W?"polite":void 0,children:q},W?"error":"hint"),c!=null&&e.jsxs("span",{className:"ui-tag__count","data-full":ee||void 0,children:[h.length,"/",c]})]}),e.jsx("span",{className:"ui-tag__sr",id:o,role:"status",children:S})]})}const ot=`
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
`;oe("c",Object.freeze(Object.defineProperty({__proto__:null,TagInput:nt},Symbol.toStringTag,{value:"Module"})));function st({label:a,hint:f,error:s,optional:g=!1,counter:x=!1,minRows:b=3,maxRows:m=10,expandable:z=!1,expandedRows:k=16,expanded:v,onExpandedChange:p,onSubmitShortcut:c,className:M,inputClassName:D,id:O,value:B,defaultValue:P,onChange:ie,onKeyDown:X,disabled:$,readOnly:A,maxLength:L,ref:R,"aria-describedby":o,...u}){const I=r.useId(),h=O??`${I}-input`,_=`${I}-message`,F=`${I}-count`,j=r.useRef(null),[re,G]=r.useState(String(P??"")),T=B!=null?String(B):re,[J,Y]=r.useState(!1),S=z&&(v??J),[Q,Z]=r.useState(!1),E=r.useRef(0);r.useEffect(()=>()=>window.clearTimeout(E.current),[]);const ee=!!s||u["aria-invalid"]===!0||u["aria-invalid"]==="true",W=ye(s)?s:ye(f)?f:null,te=x&&typeof L=="number",q=a==null&&!u["aria-label"]&&!u["aria-labelledby"]&&typeof u.placeholder=="string"?u.placeholder:void 0,U=()=>{const n=j.current;if(!n)return;const C=getComputedStyle(n),d=parseFloat(C.lineHeight)||20,V=parseFloat(C.paddingTop)+parseFloat(C.paddingBottom),le=(S?Math.max(k,b):b)*d+V,ne=(S?Math.max(k,m):Math.max(m,b))*d+V,i=n.style.height;n.style.height="auto";const w=n.scrollHeight,N=Math.min(Math.max(w,le),ne);n.style.height=i,n.offsetHeight,n.style.height=`${N}px`,n.style.overflowY=w>ne+1?"auto":"hidden"};r.useLayoutEffect(U,[T,S,b,m,k]),r.useEffect(()=>{const n=j.current;if(!n||typeof ResizeObserver>"u")return;let C=n.clientWidth;const d=new ResizeObserver(()=>{n.clientWidth!==C&&(C=n.clientWidth,U())}),V=window.matchMedia("(pointer: coarse)");return V.addEventListener("change",U),d.observe(n),()=>{d.disconnect(),V.removeEventListener("change",U)}}),r.useEffect(()=>{const n=j.current?.form;if(!n||B!==void 0)return;const C=()=>window.setTimeout(()=>G(j.current?.value??""));return n.addEventListener("reset",C),()=>n.removeEventListener("reset",C)},[B]);const y=()=>{const n=!S;Z(!0),window.clearTimeout(E.current),E.current=window.setTimeout(()=>Z(!1),320),v===void 0&&Y(n),p?.(n)};return e.jsxs("div",{className:["ui-tac",M].filter(Boolean).join(" "),"data-invalid":ee||void 0,"data-disabled":$||void 0,"data-readonly":A||void 0,"data-expandable":z||void 0,children:[e.jsx("style",{href:"ui-text-area-clean",precedence:"default",children:ct}),a!=null&&e.jsxs("div",{className:"ui-tac__head",children:[e.jsx("label",{className:"ui-tac__label",htmlFor:h,children:a}),g&&e.jsx("span",{className:"ui-tac__optional",children:"Optional"})]}),e.jsxs("div",{className:"ui-tac__box",children:[e.jsx("textarea",{...u,ref:n=>{j.current=n,typeof R=="function"?R(n):R&&(R.current=n)},id:h,className:["ui-tac__input",D].filter(Boolean).join(" "),rows:b,value:B,defaultValue:P,disabled:$,readOnly:A,maxLength:L,dir:u.dir??"auto","aria-label":u["aria-label"]??q,"aria-invalid":ee||void 0,"aria-describedby":[o,W?_:null,te?F:null].filter(Boolean).join(" ")||void 0,"aria-keyshortcuts":c?"Meta+Enter Control+Enter":u["aria-keyshortcuts"],"data-gliding":Q||void 0,onChange:n=>{B===void 0&&G(n.target.value),ie?.(n)},onKeyDown:n=>{c&&n.key==="Enter"&&(n.metaKey||n.ctrlKey)&&!n.nativeEvent.isComposing&&(n.preventDefault(),c(n.currentTarget.value)),X?.(n)}}),z&&!$&&e.jsx("button",{type:"button",className:"ui-tac__expand","aria-label":S?"Less room":"More room","aria-pressed":S,"aria-controls":h,onClick:y,children:e.jsx("span",{className:"ui-tac__swap",children:S?e.jsx(lt,{}):e.jsx(ut,{})},S?"less":"more")})]}),(W||te)&&e.jsxs("div",{className:"ui-tac__foot",children:[e.jsx("p",{className:"ui-tac__message",id:_,dir:"auto","aria-live":ye(s)?"polite":void 0,children:W},ye(s)?"error":"hint"),te&&e.jsxs("span",{className:"ui-tac__count",id:F,"data-full":T.length===L||void 0,"data-over":T.length>L||void 0,children:[T.length.toLocaleString(),"/",L.toLocaleString()]})]})]})}const ye=a=>a!=null&&typeof a!="boolean"&&a!=="";function ut(){return e.jsx("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:e.jsx("path",{d:"M16.5 3h4.5v4.5M21 3l-6 6M7.5 21H3v-4.5M3 21l6-6"})})}function lt(){return e.jsx("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:e.jsx("path",{d:"M14.5 5v4.5H19M14.5 9.5 20 4M9.5 19v-4.5H5M9.5 14.5 4 20"})})}const ct=`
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
`;oe("d",Object.freeze(Object.defineProperty({__proto__:null,TextArea:st},Symbol.toStringTag,{value:"Module"})));function dt({label:a,hint:f,error:s,optional:g=!1,counter:x=!1,minRows:b=3,maxRows:m=10,expandable:z=!1,expandedRows:k=16,expanded:v,onExpandedChange:p,onSubmitShortcut:c,className:M,inputClassName:D,id:O,value:B,defaultValue:P,onChange:ie,onKeyDown:X,disabled:$,readOnly:A,maxLength:L,ref:R,"aria-describedby":o,...u}){const I=r.useId(),h=O??`${I}-input`,_=`${I}-message`,F=`${I}-count`,j=r.useRef(null),[re,G]=r.useState(String(P??"")),T=B!=null?String(B):re,[J,Y]=r.useState(!1),S=z&&(v??J),[Q,Z]=r.useState(!1),E=r.useRef(0);r.useEffect(()=>()=>window.clearTimeout(E.current),[]);const ee=!!s||u["aria-invalid"]===!0||u["aria-invalid"]==="true",W=je(s)?s:je(f)?f:null,te=x&&typeof L=="number",q=a==null&&!u["aria-label"]&&!u["aria-labelledby"]&&typeof u.placeholder=="string"?u.placeholder:void 0,U=()=>{const n=j.current;if(!n)return;const C=getComputedStyle(n),d=parseFloat(C.lineHeight)||20,V=parseFloat(C.paddingTop)+parseFloat(C.paddingBottom),le=(S?Math.max(k,b):b)*d+V,ne=(S?Math.max(k,m):Math.max(m,b))*d+V,i=n.style.height;n.style.height="auto";const w=n.scrollHeight,N=Math.min(Math.max(w,le),ne);n.style.height=i,n.offsetHeight,n.style.height=`${N}px`,n.style.overflowY=w>ne+1?"auto":"hidden"};r.useLayoutEffect(U,[T,S,b,m,k]),r.useEffect(()=>{const n=j.current;if(!n||typeof ResizeObserver>"u")return;let C=n.clientWidth;const d=new ResizeObserver(()=>{n.clientWidth!==C&&(C=n.clientWidth,U())}),V=window.matchMedia("(pointer: coarse)");return V.addEventListener("change",U),d.observe(n),()=>{d.disconnect(),V.removeEventListener("change",U)}}),r.useEffect(()=>{const n=j.current?.form;if(!n||B!==void 0)return;const C=()=>window.setTimeout(()=>G(j.current?.value??""));return n.addEventListener("reset",C),()=>n.removeEventListener("reset",C)},[B]);const y=()=>{const n=!S;Z(!0),window.clearTimeout(E.current),E.current=window.setTimeout(()=>Z(!1),320),v===void 0&&Y(n),p?.(n)};return e.jsxs("div",{className:["ui-ta",M].filter(Boolean).join(" "),"data-invalid":ee||void 0,"data-disabled":$||void 0,"data-readonly":A||void 0,"data-expandable":z||void 0,children:[e.jsx("style",{href:"ui-text-area",precedence:"default",children:gt}),a!=null&&e.jsxs("div",{className:"ui-ta__head",children:[e.jsx("label",{className:"ui-ta__label",htmlFor:h,children:a}),g&&e.jsx("span",{className:"ui-ta__optional",children:"Optional"})]}),e.jsxs("div",{className:"ui-ta__box",children:[e.jsx("textarea",{...u,ref:n=>{j.current=n,typeof R=="function"?R(n):R&&(R.current=n)},id:h,className:["ui-ta__input",D].filter(Boolean).join(" "),rows:b,value:B,defaultValue:P,disabled:$,readOnly:A,maxLength:L,dir:u.dir??"auto","aria-label":u["aria-label"]??q,"aria-invalid":ee||void 0,"aria-describedby":[o,W?_:null,te?F:null].filter(Boolean).join(" ")||void 0,"aria-keyshortcuts":c?"Meta+Enter Control+Enter":u["aria-keyshortcuts"],"data-gliding":Q||void 0,onChange:n=>{B===void 0&&G(n.target.value),ie?.(n)},onKeyDown:n=>{c&&n.key==="Enter"&&(n.metaKey||n.ctrlKey)&&!n.nativeEvent.isComposing&&(n.preventDefault(),c(n.currentTarget.value)),X?.(n)}}),z&&!$&&e.jsx("button",{type:"button",className:"ui-ta__expand","aria-label":S?"Less room":"More room","aria-pressed":S,"aria-controls":h,onClick:y,children:e.jsx("span",{className:"ui-ta__swap",children:S?e.jsx(ft,{}):e.jsx(pt,{})},S?"less":"more")})]}),(W||te)&&e.jsxs("div",{className:"ui-ta__foot",children:[e.jsx("p",{className:"ui-ta__message",id:_,dir:"auto","aria-live":je(s)?"polite":void 0,children:W},je(s)?"error":"hint"),te&&e.jsxs("span",{className:"ui-ta__count",id:F,"data-full":T.length===L||void 0,"data-over":T.length>L||void 0,children:[T.length.toLocaleString(),"/",L.toLocaleString()]})]})]})}const je=a=>a!=null&&typeof a!="boolean"&&a!=="";function pt(){return e.jsx("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:e.jsx("path",{d:"M16.5 3h4.5v4.5M21 3l-6 6M7.5 21H3v-4.5M3 21l6-6"})})}function ft(){return e.jsx("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:e.jsx("path",{d:"M14.5 5v4.5H19M14.5 9.5 20 4M9.5 19v-4.5H5M9.5 14.5 4 20"})})}const gt=`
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
`;oe("e",Object.freeze(Object.defineProperty({__proto__:null,TextArea:dt},Symbol.toStringTag,{value:"Module"})));function ht({label:a,hint:f,error:s,prefix:g,suffix:x,size:b="md",optional:m=!1,clearable:z=!1,copyable:k=!1,counter:v=!1,onClear:p,onKeyDown:c,className:M,inputClassName:D,id:O,type:B="text",value:P,defaultValue:ie,onChange:X,disabled:$,readOnly:A,maxLength:L,ref:R,"aria-describedby":o,...u}){const I=r.useId(),h=O??`${I}-input`,_=`${I}-message`,F=`${I}-count`,j=r.useRef(null),[re,G]=r.useState(String(ie??"")),T=P!=null?String(P):re,J=B==="password",[Y,S]=r.useState(!1),[Q,Z]=r.useState(!1),E=r.useRef(0);r.useEffect(()=>()=>window.clearTimeout(E.current),[]);const ee=!!s||u["aria-invalid"]===!0||u["aria-invalid"]==="true",W=Ne(s)?s:Ne(f)?f:null,te=v&&typeof L=="number",q=a==null&&!u["aria-label"]&&!u["aria-labelledby"]&&typeof u.placeholder=="string"?u.placeholder:void 0;r.useEffect(()=>{const d=j.current?.form;if(!d||P!==void 0)return;const V=()=>window.setTimeout(()=>G(j.current?.value??""));return d.addEventListener("reset",V),()=>d.removeEventListener("reset",V)},[P]);const U=z&&!$&&!A&&T.length>0,y=xt.includes(b)?b:"md",n=()=>{const d=j.current;d&&(Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value")?.set?.call(d,""),d.dispatchEvent(new Event("input",{bubbles:!0})),d.focus(),p?.())},C=async()=>{try{await navigator.clipboard.writeText(T)}catch{j.current?.select();return}Z(!0),window.clearTimeout(E.current),E.current=window.setTimeout(()=>Z(!1),1600)};return e.jsxs("div",{className:["ui-tfc",M].filter(Boolean).join(" "),"data-size":y,"data-invalid":ee||void 0,"data-disabled":$||void 0,"data-readonly":A||void 0,children:[e.jsx("style",{href:"ui-text-field-clean",precedence:"default",children:kt}),a!=null&&e.jsxs("div",{className:"ui-tfc__head",children:[e.jsx("label",{className:"ui-tfc__label",htmlFor:h,children:a}),m&&e.jsx("span",{className:"ui-tfc__optional",children:"Optional"})]}),e.jsxs("div",{className:"ui-tfc__box",onPointerDown:d=>{d.target===j.current||d.target.closest("button")||(d.preventDefault(),j.current?.focus())},children:[g!=null&&e.jsx("span",{className:"ui-tfc__affix","data-side":"start",children:typeof g=="string"?e.jsx("span",{className:"ui-tfc__affix-text",children:g}):g}),e.jsx("input",{...u,ref:d=>{j.current=d,typeof R=="function"?R(d):R&&(R.current=d)},id:h,className:["ui-tfc__input",D].filter(Boolean).join(" "),type:J&&Y?"text":B,value:P,defaultValue:ie,disabled:$,readOnly:A,maxLength:L,"aria-label":u["aria-label"]??q,"aria-invalid":ee||void 0,"aria-describedby":[o,W?_:null,te?F:null].filter(Boolean).join(" ")||void 0,dir:u.dir??"auto","data-revealed":J?Y?"true":"false":void 0,onKeyDown:d=>{d.key==="Escape"&&U&&(d.preventDefault(),n()),c?.(d)},onChange:d=>{P===void 0&&G(d.target.value),X?.(d)}}),x!=null&&e.jsx("span",{className:"ui-tfc__affix","data-side":"end",children:x}),U&&e.jsx("button",{type:"button",className:"ui-tfc__action","aria-label":"Clear",tabIndex:-1,onClick:n,children:e.jsx(mt,{})}),J&&!$&&e.jsx("button",{type:"button",className:"ui-tfc__action","aria-label":Y?"Hide password":"Show password","aria-pressed":Y,onClick:()=>S(d=>!d),children:e.jsx("span",{className:"ui-tfc__swap",children:Y?e.jsx(vt,{}):e.jsx(bt,{})},Y?"hide":"show")}),k&&e.jsx("button",{type:"button",className:"ui-tfc__action","data-copied":Q||void 0,"aria-label":Q?"Copied":"Copy",onClick:C,disabled:$||!T,children:e.jsx("span",{className:"ui-tfc__swap",children:Q?e.jsx(wt,{}):e.jsx(_t,{})},Q?"done":"copy")}),k&&e.jsx("span",{className:"ui-tfc__sr",role:"status",children:Q?"Copied":""})]}),(W||te)&&e.jsxs("div",{className:"ui-tfc__foot",children:[e.jsx("p",{className:"ui-tfc__message",id:_,dir:"auto","aria-live":Ne(s)?"polite":void 0,children:W},Ne(s)?"error":"hint"),te&&e.jsxs("span",{className:"ui-tfc__count",id:F,"data-full":T.length===L||void 0,"data-over":T.length>L||void 0,children:[T.length,"/",L]})]})]})}const xt=["sm","md","lg"],Ne=a=>a!=null&&typeof a!="boolean"&&a!=="";function mt(){return e.jsx("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"currentColor","aria-hidden":"true",children:e.jsx("path",{d:"M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm3.53 12.22a.75.75 0 1 1-1.06 1.06L12 13.06l-2.47 2.47a.75.75 0 0 1-1.06-1.06L10.94 12 8.47 9.53a.75.75 0 0 1 1.06-1.06L12 10.94l2.47-2.47a.75.75 0 1 1 1.06 1.06L13.06 12l2.47 2.47Z"})})}function bt(){return e.jsxs("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[e.jsx("path",{d:"M21.544 11.045C21.848 11.471 22 11.685 22 12c0 .316-.152.529-.456.955C20.178 14.871 16.689 19 12 19c-4.69 0-8.178-4.13-9.544-6.045C2.152 12.529 2 12.315 2 12c0-.316.152-.529.456-.955C3.822 9.129 7.311 5 12 5c4.69 0 8.178 4.13 9.544 6.045Z"}),e.jsx("path",{d:"M15 12a3 3 0 1 0-6 0 3 3 0 0 0 6 0Z"})]})}function vt(){return e.jsxs("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[e.jsx("path",{d:"M19.439 15.439c.996-.91 1.719-1.82 2.105-2.36.304-.426.456-.64.456-.955 0-.316-.152-.529-.456-.955C20.178 9.253 16.689 5.124 12 5.124c-.908 0-1.77.155-2.582.418M6.74 6.869c-2.09 1.267-3.6 3.083-4.284 4.04-.304.426-.456.64-.456.955 0 .316.152.529.456.955C3.822 14.735 7.311 18.864 12 18.864c2.008 0 3.786-.757 5.26-1.746"}),e.jsx("path",{d:"M9.858 10a2.98 2.98 0 0 0-.858 2.124 3 3 0 0 0 5.124 2.12M3 3l18 18"})]})}function _t(){return e.jsxs("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[e.jsx("path",{d:"M9 15c0-2.828 0-4.243.879-5.121C10.757 9 12.172 9 15 9h1c2.828 0 4.243 0 5.121.879C22 10.757 22 12.172 22 15v1c0 2.828 0 4.243-.879 5.121C20.243 22 18.828 22 16 22h-1c-2.828 0-4.243 0-5.121-.879C9 20.243 9 18.828 9 16v-1Z"}),e.jsx("path",{d:"M17 9c-.003-2.957-.047-4.489-.908-5.538a4 4 0 0 0-.554-.554C14.43 2 12.788 2 9.5 2c-3.287 0-4.931 0-6.038.908a4 4 0 0 0-.554.554C2 4.57 2 6.212 2 9.5c0 3.287 0 4.931.908 6.038a4 4 0 0 0 .554.554c1.05.86 2.58.906 5.538.908"})]})}function wt(){return e.jsx("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:e.jsx("path",{className:"ui-tfc__check",d:"M5 12.5 9.5 17 19 7",pathLength:1})})}const kt=`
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
`;oe("f",Object.freeze(Object.defineProperty({__proto__:null,TextField:ht},Symbol.toStringTag,{value:"Module"})));function yt({label:a,hint:f,error:s,prefix:g,suffix:x,size:b="md",optional:m=!1,clearable:z=!1,copyable:k=!1,counter:v=!1,onClear:p,onKeyDown:c,className:M,inputClassName:D,id:O,type:B="text",value:P,defaultValue:ie,onChange:X,disabled:$,readOnly:A,maxLength:L,ref:R,"aria-describedby":o,...u}){const I=r.useId(),h=O??`${I}-input`,_=`${I}-message`,F=`${I}-count`,j=r.useRef(null),[re,G]=r.useState(String(ie??"")),T=P!=null?String(P):re,J=B==="password",[Y,S]=r.useState(!1),[Q,Z]=r.useState(!1),E=r.useRef(0);r.useEffect(()=>()=>window.clearTimeout(E.current),[]);const ee=!!s||u["aria-invalid"]===!0||u["aria-invalid"]==="true",W=ze(s)?s:ze(f)?f:null,te=v&&typeof L=="number",q=a==null&&!u["aria-label"]&&!u["aria-labelledby"]&&typeof u.placeholder=="string"?u.placeholder:void 0;r.useEffect(()=>{const d=j.current?.form;if(!d||P!==void 0)return;const V=()=>window.setTimeout(()=>G(j.current?.value??""));return d.addEventListener("reset",V),()=>d.removeEventListener("reset",V)},[P]);const U=z&&!$&&!A&&T.length>0,y=jt.includes(b)?b:"md",n=()=>{const d=j.current;d&&(Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value")?.set?.call(d,""),d.dispatchEvent(new Event("input",{bubbles:!0})),d.focus(),p?.())},C=async()=>{try{await navigator.clipboard.writeText(T)}catch{j.current?.select();return}Z(!0),window.clearTimeout(E.current),E.current=window.setTimeout(()=>Z(!1),1600)};return e.jsxs("div",{className:["ui-tf",M].filter(Boolean).join(" "),"data-size":y,"data-invalid":ee||void 0,"data-disabled":$||void 0,"data-readonly":A||void 0,children:[e.jsx("style",{href:"ui-text-field",precedence:"default",children:Tt}),a!=null&&e.jsxs("div",{className:"ui-tf__head",children:[e.jsx("label",{className:"ui-tf__label",htmlFor:h,children:a}),m&&e.jsx("span",{className:"ui-tf__optional",children:"Optional"})]}),e.jsxs("div",{className:"ui-tf__box",onPointerDown:d=>{d.target===j.current||d.target.closest("button")||(d.preventDefault(),j.current?.focus())},children:[g!=null&&e.jsx("span",{className:"ui-tf__affix","data-side":"start",children:typeof g=="string"?e.jsx("span",{className:"ui-tf__affix-text",children:g}):g}),e.jsx("input",{...u,ref:d=>{j.current=d,typeof R=="function"?R(d):R&&(R.current=d)},id:h,className:["ui-tf__input",D].filter(Boolean).join(" "),type:J&&Y?"text":B,value:P,defaultValue:ie,disabled:$,readOnly:A,maxLength:L,"aria-label":u["aria-label"]??q,"aria-invalid":ee||void 0,"aria-describedby":[o,W?_:null,te?F:null].filter(Boolean).join(" ")||void 0,dir:u.dir??"auto","data-revealed":J?Y?"true":"false":void 0,onKeyDown:d=>{d.key==="Escape"&&U&&(d.preventDefault(),n()),c?.(d)},onChange:d=>{P===void 0&&G(d.target.value),X?.(d)}}),x!=null&&e.jsx("span",{className:"ui-tf__affix","data-side":"end",children:x}),U&&e.jsx("button",{type:"button",className:"ui-tf__action","aria-label":"Clear",tabIndex:-1,onClick:n,children:e.jsx(Nt,{})}),J&&!$&&e.jsx("button",{type:"button",className:"ui-tf__action","aria-label":Y?"Hide password":"Show password","aria-pressed":Y,onClick:()=>S(d=>!d),children:e.jsx("span",{className:"ui-tf__swap",children:Y?e.jsx(Ct,{}):e.jsx(zt,{})},Y?"hide":"show")}),k&&e.jsx("button",{type:"button",className:"ui-tf__action","data-copied":Q||void 0,"aria-label":Q?"Copied":"Copy",onClick:C,disabled:$||!T,children:e.jsx("span",{className:"ui-tf__swap",children:Q?e.jsx(St,{}):e.jsx(It,{})},Q?"done":"copy")}),k&&e.jsx("span",{className:"ui-tf__sr",role:"status",children:Q?"Copied":""})]}),(W||te)&&e.jsxs("div",{className:"ui-tf__foot",children:[e.jsx("p",{className:"ui-tf__message",id:_,dir:"auto","aria-live":ze(s)?"polite":void 0,children:W},ze(s)?"error":"hint"),te&&e.jsxs("span",{className:"ui-tf__count",id:F,"data-full":T.length===L||void 0,"data-over":T.length>L||void 0,children:[T.length,"/",L]})]})]})}const jt=["sm","md","lg"],ze=a=>a!=null&&typeof a!="boolean"&&a!=="";function Nt(){return e.jsx("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"currentColor","aria-hidden":"true",children:e.jsx("path",{d:"M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm3.53 12.22a.75.75 0 1 1-1.06 1.06L12 13.06l-2.47 2.47a.75.75 0 0 1-1.06-1.06L10.94 12 8.47 9.53a.75.75 0 0 1 1.06-1.06L12 10.94l2.47-2.47a.75.75 0 1 1 1.06 1.06L13.06 12l2.47 2.47Z"})})}function zt(){return e.jsxs("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[e.jsx("path",{d:"M21.544 11.045C21.848 11.471 22 11.685 22 12c0 .316-.152.529-.456.955C20.178 14.871 16.689 19 12 19c-4.69 0-8.178-4.13-9.544-6.045C2.152 12.529 2 12.315 2 12c0-.316.152-.529.456-.955C3.822 9.129 7.311 5 12 5c4.69 0 8.178 4.13 9.544 6.045Z"}),e.jsx("path",{d:"M15 12a3 3 0 1 0-6 0 3 3 0 0 0 6 0Z"})]})}function Ct(){return e.jsxs("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[e.jsx("path",{d:"M19.439 15.439c.996-.91 1.719-1.82 2.105-2.36.304-.426.456-.64.456-.955 0-.316-.152-.529-.456-.955C20.178 9.253 16.689 5.124 12 5.124c-.908 0-1.77.155-2.582.418M6.74 6.869c-2.09 1.267-3.6 3.083-4.284 4.04-.304.426-.456.64-.456.955 0 .316.152.529.456.955C3.822 14.735 7.311 18.864 12 18.864c2.008 0 3.786-.757 5.26-1.746"}),e.jsx("path",{d:"M9.858 10a2.98 2.98 0 0 0-.858 2.124 3 3 0 0 0 5.124 2.12M3 3l18 18"})]})}function It(){return e.jsxs("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[e.jsx("path",{d:"M9 15c0-2.828 0-4.243.879-5.121C10.757 9 12.172 9 15 9h1c2.828 0 4.243 0 5.121.879C22 10.757 22 12.172 22 15v1c0 2.828 0 4.243-.879 5.121C20.243 22 18.828 22 16 22h-1c-2.828 0-4.243 0-5.121-.879C9 20.243 9 18.828 9 16v-1Z"}),e.jsx("path",{d:"M17 9c-.003-2.957-.047-4.489-.908-5.538a4 4 0 0 0-.554-.554C14.43 2 12.788 2 9.5 2c-3.287 0-4.931 0-6.038.908a4 4 0 0 0-.554.554C2 4.57 2 6.212 2 9.5c0 3.287 0 4.931.908 6.038a4 4 0 0 0 .554.554c1.05.86 2.58.906 5.538.908"})]})}function St(){return e.jsx("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:e.jsx("path",{className:"ui-tf__check",d:"M5 12.5 9.5 17 19 7",pathLength:1})})}const Tt=`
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
`;oe("g",Object.freeze(Object.defineProperty({__proto__:null,TextField:yt},Symbol.toStringTag,{value:"Module"})));const Ae=1440,Oe=a=>String(a).padStart(2,"0"),Ce=a=>{const f=typeof a=="string"?a.trim().match(/^(\d{1,2}):(\d{2})(?::\d{2}(?:\.\d+)?)?$/):null;if(!f)return null;const s=Number(f[1]),g=Number(f[2]);return s<24&&g<60?s*60+g:null},Re=a=>`${Oe(Math.floor(a/60))}:${Oe(a%60)}`,me=a=>a.toLowerCase().replace(/[.\s\u00a0\u202f]/g,""),Mt=[1632,1776,2406,2534,2662,2790,2918,3046,3174,3302,3430,3664,3792,3872,4160,6112,6160,65296],Me=a=>a.replace(/\p{Nd}/gu,f=>{const s=f.codePointAt(0),g=Mt.find(x=>s>=x&&s<=x+9);return g==null?f:String(s-g)});function Dt(a){if(a)try{return Intl.getCanonicalLocales(a)[0]}catch{return}}function Fe(a,f,s){const g=Me(a).trim().toLowerCase();if(!g)return null;let x="",b="",m,z=0;const k=g.match(/^(\D*?)\s*(\d{1,2})(?:\s*[:.h]\s*(\d{2}))?\s*(\D*)$/),v=k?null:g.match(/^(\D*?)\s*(\d{3,4})\s*(\D*)$/);if(k)[,x,,,b]=k,m=Number(k[2]),z=k[3]?Number(k[3]):0;else if(v)[,x,,b]=v,m=Number(v[2].slice(0,-2)),z=Number(v[2].slice(-2));else return null;const p=me(x),c=me(b);if(p&&c)return null;const M=p||c,D=M?f.has(M)?"am":s.has(M)?"pm":void 0:null;if(D===void 0||z>59)return null;if(D){if(m<1||m>12)return null;m=m%12+(D==="pm"?12:0)}else if(m===24&&z===0)m=0;else if(m>23)return null;return m*60+z}function $t({value:a,defaultValue:f=null,onChange:s,step:g=15,min:x,max:b,hourCycle:m,locale:z,placeholder:k,label:v,hint:p,error:c,optional:M=!1,size:D="md",disabled:O=!1,name:B,required:P,id:ie,className:X,"aria-label":$,ref:A}){const L=r.useId(),R=ie??`${L}-input`,o=`${L}-list`,u=`${L}-label`,I=`${L}-message`,h=t=>`${L}-option-${t}`,_=Dt(z),{format:F,am:j,pm:re}=r.useMemo(()=>{const t=m===12||m===24?m===12:/h1[12]/.test(new Intl.DateTimeFormat(_,{hour:"numeric"}).resolvedOptions().hourCycle??""),l=new Intl.DateTimeFormat(_,{hour:t?"numeric":"2-digit",minute:"2-digit",hourCycle:t?"h12":"h23"}),K=ue=>{const he=new Intl.DateTimeFormat(_,{hour:"numeric",hourCycle:"h12"}).formatToParts(new Date(2e3,0,1,ue)).find(Pe=>Pe.type==="dayPeriod");return he?me(he.value):""};return{format:ue=>l.format(new Date(2e3,0,1,Math.floor(ue/60),ue%60)),am:new Set(["a","am",K(1)].filter(Boolean)),pm:new Set(["p","pm",K(13)].filter(Boolean))}},[_,m]),G=Number.isFinite(g)?Math.min(Ae,Math.max(1,Math.round(g))):15,T=Ce(x)??0,J=Ce(b),Y=J!=null&&J>=T?J:Ae-1,S=r.useMemo(()=>{const t=[];for(let l=T;l<=Y;l+=G)t.push(l);return t},[T,Y,G]),[Q,Z]=r.useState(()=>Ce(f)),E=a!==void 0?Ce(a):Q,ee=E!=null?F(E):"",[W,te]=r.useState(ee),[q,U]=r.useState(!1),[y,n]=r.useState(!1),[C,d]=r.useState(-1),[V,le]=r.useState(null),ne=r.useRef(!1),i=r.useRef(!1),w=r.useRef(null),N=r.useRef(null),H=r.useRef(null),de=q?W:ee,ce=!!c,ae=Ie(c)?c:Ie(p)?p:null,pe=Lt.includes(D)?D:"md",ve=t=>{const l=S.findIndex(K=>K>=t);return l<0?S.length-1:l},$e=()=>{const t=new Date;return t.getHours()*60+t.getMinutes()},fe=t=>{if(O||!S.length)return;const l=E!=null?S.indexOf(E):-1;d(l>=0?l:ve(E??$e())),ne.current=!1,i.current=!0,n(!0)},se=()=>{n(!1),le(null)},xe=t=>{a===void 0&&Z(t),t!==E&&s?.(t==null?null:Re(t)),U(!1)},_e=t=>{t<0||t>=S.length||(xe(S[t]),se())},we=()=>{if(!q)return;const t=W.trim()?Fe(W,j,re):null;W.trim()?t!=null&&t>=T&&t<=Y?xe(t):U(!1):xe(null)},Le=t=>{if(te(t),U(!0),ne.current=!1,!S.length)return;const l=t.trim()?Fe(t,j,re):null,K=me(Me(t)),ue=l!=null?ve(l):K?S.findIndex(he=>me(Me(F(he))).startsWith(K)):-1;y||(i.current=!0,n(!0)),ue>=0&&d(ue)};r.useLayoutEffect(()=>{const t=H.current;if(!y||!t)return;"showPopover"in t&&!t.matches(":popover-open")&&t.showPopover();const l=K=>{K?.type==="scroll"&&K.target instanceof Node&&t.contains(K.target)||N.current&&Et(t,N.current)};return l(),window.addEventListener("resize",l),window.addEventListener("scroll",l,!0),()=>{window.removeEventListener("resize",l),window.removeEventListener("scroll",l,!0),"hidePopover"in t&&t.isConnected&&t.matches(":popover-open")&&t.hidePopover()}},[y]),r.useLayoutEffect(()=>{if(!y||C<0)return;const t=H.current,l=t?.querySelector(`[data-index="${C}"]`);!t||!l||(le({top:l.offsetTop,height:l.offsetHeight}),i.current?(t.scrollTop=l.offsetTop-(t.clientHeight-l.offsetHeight)/2,i.current=!1):l.scrollIntoView({block:"nearest"}))},[C,y]),r.useEffect(()=>{if(!y)return;const t=l=>{const K=l.target;N.current?.contains(K)||H.current?.contains(K)||se()};return document.addEventListener("pointerdown",t,!0),()=>document.removeEventListener("pointerdown",t,!0)},[y]);const ge=t=>{if(!y)return fe();ne.current=!0,d(l=>Math.min(S.length-1,Math.max(0,(l<0?0:l)+t)))},Ee=t=>{if(O)return;const l=Math.max(1,Math.round(60/G));switch(t.key){case"ArrowDown":t.preventDefault(),t.altKey&&!y?fe():ge(1);break;case"ArrowUp":t.preventDefault(),ge(-1);break;case"PageDown":if(!y)return;t.preventDefault(),ge(l);break;case"PageUp":if(!y)return;t.preventDefault(),ge(-l);break;case"Enter":y&&ne.current&&C>=0?(t.preventDefault(),_e(C)):(q||y)&&(t.preventDefault(),we(),se());break;case"Escape":y?(t.preventDefault(),t.stopPropagation(),se()):q&&(t.preventDefault(),U(!1));break;case"Tab":se();break}},Be=k??F(540);return e.jsxs("div",{className:["ui-tpkc",X].filter(Boolean).join(" "),"data-size":pe,"data-open":y||void 0,"data-invalid":ce||void 0,"data-disabled":O||void 0,children:[e.jsx("style",{href:"ui-time-picker-clean",precedence:"default",children:Ot}),v!=null&&e.jsxs("div",{className:"ui-tpkc__head",children:[e.jsx("label",{className:"ui-tpkc__label",id:u,htmlFor:R,children:v}),M&&e.jsx("span",{className:"ui-tpkc__optional",children:"Optional"})]}),e.jsxs("div",{ref:N,className:"ui-tpkc__box",onClick:()=>w.current?.focus(),children:[e.jsx("span",{className:"ui-tpkc__icon","aria-hidden":"true",children:e.jsx(Bt,{})}),e.jsx("input",{ref:t=>{w.current=t,typeof A=="function"?A(t):A&&(A.current=t)},id:R,className:"ui-tpkc__input",type:"text",role:"combobox",inputMode:"text",autoComplete:"off",autoCorrect:"off",spellCheck:!1,"aria-autocomplete":"list","aria-expanded":y,"aria-controls":o,"aria-activedescendant":y&&C>=0?h(C):void 0,"aria-label":$,"aria-describedby":ae?I:void 0,"aria-invalid":ce||void 0,"aria-required":P||void 0,placeholder:Be,disabled:O,value:de,onChange:t=>Le(t.target.value),onKeyDown:Ee,onPointerDown:()=>!y&&fe(),onBlur:()=>{we(),se()}}),e.jsx("button",{type:"button",className:"ui-tpkc__toggle",tabIndex:-1,"aria-label":y?"Hide times":"Show times",disabled:O,onPointerDown:t=>t.preventDefault(),onClick:t=>{t.stopPropagation(),w.current?.focus(),y?se():fe()},children:e.jsx(Pt,{})})]}),B&&e.jsx("input",{type:"hidden",name:B,value:E!=null?Re(E):""}),y&&e.jsxs("div",{ref:H,id:o,className:"ui-tpkc__list",role:"listbox","aria-labelledby":v!=null?u:void 0,"aria-label":v==null?$??"Times":void 0,popover:"manual",children:[V&&e.jsx("span",{className:"ui-tpkc__glow","aria-hidden":"true",style:{transform:`translateY(${V.top}px)`,height:V.height}}),S.map((t,l)=>e.jsxs("div",{id:h(l),className:"ui-tpkc__option",role:"option","data-index":l,"aria-selected":t===E,"data-active":l===C||void 0,onPointerMove:()=>{ne.current=!0,l!==C&&d(l)},onPointerDown:K=>K.preventDefault(),onClick:()=>_e(l),children:[e.jsx("span",{className:"ui-tpkc__time",children:F(t)}),e.jsx("span",{className:"ui-tpkc__check","aria-hidden":"true",children:t===E&&e.jsx(At,{})})]},t))]}),ae&&e.jsx("p",{className:"ui-tpkc__message",id:I,"aria-live":Ie(c)?"polite":void 0,children:ae},Ie(c)?"error":"hint")]})}const Lt=["sm","md","lg"],Ie=a=>a!=null&&typeof a!="boolean"&&a!=="";function Et(a,f){const s=f.getBoundingClientRect(),g=4,x=8,b=document.documentElement.clientWidth||window.innerWidth,m=window.innerHeight,z=Math.min(Math.max(s.width,120),b-2*x);a.style.width=`${z}px`;const k=Math.min(a.scrollHeight,264),v=m-s.bottom-g-x,p=s.top-g-x,c=v<Math.min(k,160)&&p>v,M=Math.max(120,Math.min(264,c?p:v));a.style.maxHeight=`${M}px`;const D=Math.min(k,M);a.style.left=`${Math.round(Math.min(Math.max(x,s.left),b-x-z))}px`,a.style.top=`${Math.round(c?s.top-g-D:s.bottom+g)}px`,a.toggleAttribute("data-up",c)}function Bt(){return e.jsxs("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[e.jsx("circle",{cx:"12",cy:"12",r:"10"}),e.jsx("path",{d:"M12 8V12L14 14"})]})}function Pt(){return e.jsx("svg",{viewBox:"0 0 24 24",width:"14",height:"14",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:e.jsx("path",{d:"M18 9C18 9 13.58 15 12 15C10.42 15 6 9 6 9"})})}function At(){return e.jsx("svg",{viewBox:"0 0 24 24",width:"14",height:"14",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:e.jsx("path",{className:"ui-tpkc__tick",d:"M5 14L8.5 17.5L19 6.5",pathLength:1})})}const Ot=`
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
`;oe("h",Object.freeze(Object.defineProperty({__proto__:null,TimePicker:$t},Symbol.toStringTag,{value:"Module"})));const He=1440,We=a=>String(a).padStart(2,"0"),Se=a=>{const f=typeof a=="string"?a.trim().match(/^(\d{1,2}):(\d{2})(?::\d{2}(?:\.\d+)?)?$/):null;if(!f)return null;const s=Number(f[1]),g=Number(f[2]);return s<24&&g<60?s*60+g:null},Ue=a=>`${We(Math.floor(a/60))}:${We(a%60)}`,be=a=>a.toLowerCase().replace(/[.\s\u00a0\u202f]/g,""),Rt=[1632,1776,2406,2534,2662,2790,2918,3046,3174,3302,3430,3664,3792,3872,4160,6112,6160,65296],De=a=>a.replace(/\p{Nd}/gu,f=>{const s=f.codePointAt(0),g=Rt.find(x=>s>=x&&s<=x+9);return g==null?f:String(s-g)});function Ft(a){if(a)try{return Intl.getCanonicalLocales(a)[0]}catch{return}}function Ke(a,f,s){const g=De(a).trim().toLowerCase();if(!g)return null;let x="",b="",m,z=0;const k=g.match(/^(\D*?)\s*(\d{1,2})(?:\s*[:.h]\s*(\d{2}))?\s*(\D*)$/),v=k?null:g.match(/^(\D*?)\s*(\d{3,4})\s*(\D*)$/);if(k)[,x,,,b]=k,m=Number(k[2]),z=k[3]?Number(k[3]):0;else if(v)[,x,,b]=v,m=Number(v[2].slice(0,-2)),z=Number(v[2].slice(-2));else return null;const p=be(x),c=be(b);if(p&&c)return null;const M=p||c,D=M?f.has(M)?"am":s.has(M)?"pm":void 0:null;if(D===void 0||z>59)return null;if(D){if(m<1||m>12)return null;m=m%12+(D==="pm"?12:0)}else if(m===24&&z===0)m=0;else if(m>23)return null;return m*60+z}function Ht({value:a,defaultValue:f=null,onChange:s,step:g=15,min:x,max:b,hourCycle:m,locale:z,placeholder:k,label:v,hint:p,error:c,optional:M=!1,size:D="md",disabled:O=!1,name:B,required:P,id:ie,className:X,"aria-label":$,ref:A}){const L=r.useId(),R=ie??`${L}-input`,o=`${L}-list`,u=`${L}-label`,I=`${L}-message`,h=t=>`${L}-option-${t}`,_=Ft(z),{format:F,am:j,pm:re}=r.useMemo(()=>{const t=m===12||m===24?m===12:/h1[12]/.test(new Intl.DateTimeFormat(_,{hour:"numeric"}).resolvedOptions().hourCycle??""),l=new Intl.DateTimeFormat(_,{hour:t?"numeric":"2-digit",minute:"2-digit",hourCycle:t?"h12":"h23"}),K=ue=>{const he=new Intl.DateTimeFormat(_,{hour:"numeric",hourCycle:"h12"}).formatToParts(new Date(2e3,0,1,ue)).find(Pe=>Pe.type==="dayPeriod");return he?be(he.value):""};return{format:ue=>l.format(new Date(2e3,0,1,Math.floor(ue/60),ue%60)),am:new Set(["a","am",K(1)].filter(Boolean)),pm:new Set(["p","pm",K(13)].filter(Boolean))}},[_,m]),G=Number.isFinite(g)?Math.min(He,Math.max(1,Math.round(g))):15,T=Se(x)??0,J=Se(b),Y=J!=null&&J>=T?J:He-1,S=r.useMemo(()=>{const t=[];for(let l=T;l<=Y;l+=G)t.push(l);return t},[T,Y,G]),[Q,Z]=r.useState(()=>Se(f)),E=a!==void 0?Se(a):Q,ee=E!=null?F(E):"",[W,te]=r.useState(ee),[q,U]=r.useState(!1),[y,n]=r.useState(!1),[C,d]=r.useState(-1),[V,le]=r.useState(null),ne=r.useRef(!1),i=r.useRef(!1),w=r.useRef(null),N=r.useRef(null),H=r.useRef(null),de=q?W:ee,ce=!!c,ae=Te(c)?c:Te(p)?p:null,pe=Wt.includes(D)?D:"md",ve=t=>{const l=S.findIndex(K=>K>=t);return l<0?S.length-1:l},$e=()=>{const t=new Date;return t.getHours()*60+t.getMinutes()},fe=t=>{if(O||!S.length)return;const l=E!=null?S.indexOf(E):-1;d(l>=0?l:ve(E??$e())),ne.current=!1,i.current=!0,n(!0)},se=()=>{n(!1),le(null)},xe=t=>{a===void 0&&Z(t),t!==E&&s?.(t==null?null:Ue(t)),U(!1)},_e=t=>{t<0||t>=S.length||(xe(S[t]),se())},we=()=>{if(!q)return;const t=W.trim()?Ke(W,j,re):null;W.trim()?t!=null&&t>=T&&t<=Y?xe(t):U(!1):xe(null)},Le=t=>{if(te(t),U(!0),ne.current=!1,!S.length)return;const l=t.trim()?Ke(t,j,re):null,K=be(De(t)),ue=l!=null?ve(l):K?S.findIndex(he=>be(De(F(he))).startsWith(K)):-1;y||(i.current=!0,n(!0)),ue>=0&&d(ue)};r.useLayoutEffect(()=>{const t=H.current;if(!y||!t)return;"showPopover"in t&&!t.matches(":popover-open")&&t.showPopover();const l=K=>{K?.type==="scroll"&&K.target instanceof Node&&t.contains(K.target)||N.current&&Ut(t,N.current)};return l(),window.addEventListener("resize",l),window.addEventListener("scroll",l,!0),()=>{window.removeEventListener("resize",l),window.removeEventListener("scroll",l,!0),"hidePopover"in t&&t.isConnected&&t.matches(":popover-open")&&t.hidePopover()}},[y]),r.useLayoutEffect(()=>{if(!y||C<0)return;const t=H.current,l=t?.querySelector(`[data-index="${C}"]`);!t||!l||(le({top:l.offsetTop,height:l.offsetHeight}),i.current?(t.scrollTop=l.offsetTop-(t.clientHeight-l.offsetHeight)/2,i.current=!1):l.scrollIntoView({block:"nearest"}))},[C,y]),r.useEffect(()=>{if(!y)return;const t=l=>{const K=l.target;N.current?.contains(K)||H.current?.contains(K)||se()};return document.addEventListener("pointerdown",t,!0),()=>document.removeEventListener("pointerdown",t,!0)},[y]);const ge=t=>{if(!y)return fe();ne.current=!0,d(l=>Math.min(S.length-1,Math.max(0,(l<0?0:l)+t)))},Ee=t=>{if(O)return;const l=Math.max(1,Math.round(60/G));switch(t.key){case"ArrowDown":t.preventDefault(),t.altKey&&!y?fe():ge(1);break;case"ArrowUp":t.preventDefault(),ge(-1);break;case"PageDown":if(!y)return;t.preventDefault(),ge(l);break;case"PageUp":if(!y)return;t.preventDefault(),ge(-l);break;case"Enter":y&&ne.current&&C>=0?(t.preventDefault(),_e(C)):(q||y)&&(t.preventDefault(),we(),se());break;case"Escape":y?(t.preventDefault(),t.stopPropagation(),se()):q&&(t.preventDefault(),U(!1));break;case"Tab":se();break}},Be=k??F(540);return e.jsxs("div",{className:["ui-tpk",X].filter(Boolean).join(" "),"data-size":pe,"data-open":y||void 0,"data-invalid":ce||void 0,"data-disabled":O||void 0,children:[e.jsx("style",{href:"ui-time-picker",precedence:"default",children:Zt}),v!=null&&e.jsxs("div",{className:"ui-tpk__head",children:[e.jsx("label",{className:"ui-tpk__label",id:u,htmlFor:R,children:v}),M&&e.jsx("span",{className:"ui-tpk__optional",children:"Optional"})]}),e.jsxs("div",{ref:N,className:"ui-tpk__box",onClick:()=>w.current?.focus(),children:[e.jsx("span",{className:"ui-tpk__icon","aria-hidden":"true",children:e.jsx(Kt,{})}),e.jsx("input",{ref:t=>{w.current=t,typeof A=="function"?A(t):A&&(A.current=t)},id:R,className:"ui-tpk__input",type:"text",role:"combobox",inputMode:"text",autoComplete:"off",autoCorrect:"off",spellCheck:!1,"aria-autocomplete":"list","aria-expanded":y,"aria-controls":o,"aria-activedescendant":y&&C>=0?h(C):void 0,"aria-label":$,"aria-describedby":ae?I:void 0,"aria-invalid":ce||void 0,"aria-required":P||void 0,placeholder:Be,disabled:O,value:de,onChange:t=>Le(t.target.value),onKeyDown:Ee,onPointerDown:()=>!y&&fe(),onBlur:()=>{we(),se()}}),e.jsx("button",{type:"button",className:"ui-tpk__toggle",tabIndex:-1,"aria-label":y?"Hide times":"Show times",disabled:O,onPointerDown:t=>t.preventDefault(),onClick:t=>{t.stopPropagation(),w.current?.focus(),y?se():fe()},children:e.jsx(Yt,{})})]}),B&&e.jsx("input",{type:"hidden",name:B,value:E!=null?Ue(E):""}),y&&e.jsxs("div",{ref:H,id:o,className:"ui-tpk__list",role:"listbox","aria-labelledby":v!=null?u:void 0,"aria-label":v==null?$??"Times":void 0,popover:"manual",children:[V&&e.jsx("span",{className:"ui-tpk__glow","aria-hidden":"true",style:{transform:`translateY(${V.top}px)`,height:V.height}}),S.map((t,l)=>e.jsxs("div",{id:h(l),className:"ui-tpk__option",role:"option","data-index":l,"aria-selected":t===E,"data-active":l===C||void 0,onPointerMove:()=>{ne.current=!0,l!==C&&d(l)},onPointerDown:K=>K.preventDefault(),onClick:()=>_e(l),children:[e.jsx("span",{className:"ui-tpk__time",children:F(t)}),e.jsx("span",{className:"ui-tpk__check","aria-hidden":"true",children:t===E&&e.jsx(Vt,{})})]},t))]}),ae&&e.jsx("p",{className:"ui-tpk__message",id:I,"aria-live":Te(c)?"polite":void 0,children:ae},Te(c)?"error":"hint")]})}const Wt=["sm","md","lg"],Te=a=>a!=null&&typeof a!="boolean"&&a!=="";function Ut(a,f){const s=f.getBoundingClientRect(),g=4,x=8,b=document.documentElement.clientWidth||window.innerWidth,m=window.innerHeight,z=Math.min(Math.max(s.width,120),b-2*x);a.style.width=`${z}px`;const k=Math.min(a.scrollHeight,264),v=m-s.bottom-g-x,p=s.top-g-x,c=v<Math.min(k,160)&&p>v,M=Math.max(120,Math.min(264,c?p:v));a.style.maxHeight=`${M}px`;const D=Math.min(k,M);a.style.left=`${Math.round(Math.min(Math.max(x,s.left),b-x-z))}px`,a.style.top=`${Math.round(c?s.top-g-D:s.bottom+g)}px`,a.toggleAttribute("data-up",c)}function Kt(){return e.jsxs("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[e.jsx("circle",{cx:"12",cy:"12",r:"10"}),e.jsx("path",{d:"M12 8V12L14 14"})]})}function Yt(){return e.jsx("svg",{viewBox:"0 0 24 24",width:"14",height:"14",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:e.jsx("path",{d:"M18 9C18 9 13.58 15 12 15C10.42 15 6 9 6 9"})})}function Vt(){return e.jsx("svg",{viewBox:"0 0 24 24",width:"14",height:"14",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:e.jsx("path",{className:"ui-tpk__tick",d:"M5 14L8.5 17.5L19 6.5",pathLength:1})})}const Zt=`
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
`;oe("i",Object.freeze(Object.defineProperty({__proto__:null,TimePicker:Ht},Symbol.toStringTag,{value:"Module"})));function qt({title:a="Tips",tips:f,onClose:s,closeLabel:g="Close",className:x}){const[b,m]=r.useState(new Set),z=new Map,k=f.map(p=>{const c=z.get(p.id)??0;return z.set(p.id,c+1),{tip:p,key:c?`${p.id}#${c}`:p.id}}),v=k.filter(p=>b.has(p.key)).length;return e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-tips-panel-clean",precedence:"default",children:Jt}),e.jsxs("section",{className:["ui-tpc",x].filter(Boolean).join(" "),"aria-label":a,children:[e.jsxs("header",{className:"ui-tpc__head",children:[e.jsx("h3",{className:"ui-tpc__title",dir:"auto",children:a}),e.jsxs("span",{className:"ui-tpc__count","aria-live":"polite",children:[Ye.format(v),"/",Ye.format(f.length)," done"]})]}),e.jsx("div",{className:"ui-tpc__body",children:e.jsx("ul",{className:"ui-tpc__grid",children:k.map(({tip:p,key:c},M)=>{const D=b.has(c);return e.jsxs("li",{className:"ui-tpc__tip","data-done":D||void 0,style:{animationDelay:`${80+Math.min(M,12)*50}ms`},children:[e.jsx("p",{className:"ui-tpc__tip-title",dir:"auto",children:p.title}),e.jsx("p",{className:"ui-tpc__tip-text",dir:"auto",children:p.description}),D?e.jsxs("span",{className:"ui-tpc__done",role:"status",children:[e.jsx(Gt,{}),p.doneLabel??"Done"]}):e.jsx("button",{type:"button",className:["ui-tpc__btn",p.primary&&"ui-tpc__btn--primary"].filter(Boolean).join(" "),onClick:()=>{m(O=>new Set(O).add(c)),p.onAction?.()},children:p.action})]},c)})})}),s&&e.jsx("footer",{className:"ui-tpc__foot",children:e.jsx("button",{type:"button",className:"ui-tpc__btn",onClick:s,children:g})})]})]})}const Ye=new Intl.NumberFormat("en"),Xt=({children:a})=>e.jsx("kbd",{className:"ui-tpc__kbd",children:a}),Gt=()=>e.jsxs("svg",{viewBox:"0 0 16 16",width:"16",height:"16","aria-hidden":"true",children:[e.jsx("circle",{cx:"8",cy:"8",r:"6.5",fill:"currentColor"}),e.jsx("path",{d:"m5.6 8.1 1.7 1.7 3.2-3.4",fill:"none",stroke:"#fff",strokeWidth:"1.3",strokeLinecap:"round",strokeLinejoin:"round"})]}),Jt=`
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
`;oe("j",Object.freeze(Object.defineProperty({__proto__:null,Kbd:Xt,TipsPanel:qt},Symbol.toStringTag,{value:"Module"})));function Qt({title:a="Tips",tips:f,onClose:s,closeLabel:g="Close",className:x}){const[b,m]=r.useState(new Set),z=new Map,k=f.map(p=>{const c=z.get(p.id)??0;return z.set(p.id,c+1),{tip:p,key:c?`${p.id}#${c}`:p.id}}),v=k.filter(p=>b.has(p.key)).length;return e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-tips-panel",precedence:"default",children:aa}),e.jsxs("section",{className:["ui-tp",x].filter(Boolean).join(" "),"aria-label":a,children:[e.jsxs("header",{className:"ui-tp__head",children:[e.jsx("h3",{className:"ui-tp__title",dir:"auto",children:a}),e.jsxs("span",{className:"ui-tp__count","aria-live":"polite",children:[Ve.format(v),"/",Ve.format(f.length)," done"]})]}),e.jsx("div",{className:"ui-tp__card",children:e.jsx("ul",{className:"ui-tp__grid",children:k.map(({tip:p,key:c},M)=>{const D=b.has(c);return e.jsxs("li",{className:"ui-tp__tip","data-done":D||void 0,style:{animationDelay:`${80+Math.min(M,12)*50}ms`},children:[e.jsx("p",{className:"ui-tp__tip-title",dir:"auto",children:p.title}),e.jsx("p",{className:"ui-tp__tip-text",dir:"auto",children:p.description}),D?e.jsxs("span",{className:"ui-tp__done",role:"status",children:[e.jsx(ta,{}),p.doneLabel??"Done"]}):e.jsx("button",{type:"button",className:["ui-tp__btn",p.primary&&"ui-tp__btn--primary"].filter(Boolean).join(" "),onClick:()=>{m(O=>new Set(O).add(c)),p.onAction?.()},children:p.action})]},c)})})}),s&&e.jsx("footer",{className:"ui-tp__foot",children:e.jsx("button",{type:"button",className:"ui-tp__btn",onClick:s,children:g})})]})]})}const Ve=new Intl.NumberFormat("en"),ea=({children:a})=>e.jsx("kbd",{className:"ui-tp__kbd",children:a}),ta=()=>e.jsxs("svg",{viewBox:"0 0 16 16",width:"16",height:"16","aria-hidden":"true",children:[e.jsx("circle",{cx:"8",cy:"8",r:"7",fill:"currentColor"}),e.jsx("path",{d:"m5 8.2 2 2 4-4.2",fill:"none",stroke:"#fff",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round"})]}),aa=`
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
`;oe("k",Object.freeze(Object.defineProperty({__proto__:null,Kbd:ea,TipsPanel:Qt},Symbol.toStringTag,{value:"Module"})));function ia(a){const{items:f,size:s="md",variant:g="buttons",disabled:x=!1,"aria-label":b,"aria-labelledby":m,className:z}=a,k=a.type==="single",v=r.useMemo(()=>{const o=new Set;return(Array.isArray(f)?f:[]).filter(u=>!u||u.value==null||o.has(String(u.value))?!1:(o.add(String(u.value)),!0))},[f]),p=s==="sm"||s==="lg"?s:"md",c=g==="tray"?"tray":"buttons",[M,D]=r.useState(()=>Ze(a.defaultValue)),O=a.value!==void 0,B=O?Ze(a.value):M,P=r.useRef(null),[ie,X]=r.useState(null),$=o=>{const u=v.find(_=>_.value===o);if(!u||u.disabled||x)return;const I=B.includes(o),h=k?I?[]:[o]:v.map(_=>_.value).filter(_=>_===o?!I:B.includes(_));O||D(h),a.type==="single"?a.onChange?.(h[0]??null):a.onChange?.(h)},A=v.filter(o=>!o.disabled&&!x),L=A.find(o=>o.value===ie)?.value??A.find(o=>B.includes(o.value))?.value??A[0]?.value,R=o=>{if(!A.length||o.altKey||o.ctrlKey||o.metaKey)return;const u=Array.from(P.current?.querySelectorAll(":scope > .ui-tglc__item:not(:disabled)")??[]),I=u.indexOf(document.activeElement);if(I<0)return;const h=P.current?getComputedStyle(P.current).direction==="rtl":!1,_=h?"ArrowLeft":"ArrowRight",F=h?"ArrowRight":"ArrowLeft";let j=-1;o.key===_||o.key==="ArrowDown"?j=(I+1)%u.length:o.key===F||o.key==="ArrowUp"?j=(I-1+u.length)%u.length:o.key==="Home"?j=0:o.key==="End"&&(j=u.length-1),!(j<0)&&(o.preventDefault(),u[j].focus())};return e.jsxs("div",{ref:P,role:"group","aria-label":b,"aria-labelledby":m,"aria-disabled":x||void 0,className:["ui-tglc",z].filter(Boolean).join(" "),"data-size":p,"data-variant":c,"data-disabled":x||void 0,onKeyDown:R,children:[e.jsx("style",{href:"ui-toggle-group-clean",precedence:"default",children:ra}),v.map(o=>{const u=B.includes(o.value),I=o.label??(o.icon?null:String(o.value)),h=I==null;return e.jsxs("button",{type:"button",className:"ui-tglc__item","aria-pressed":u,"aria-label":o.ariaLabel,title:h?o.ariaLabel:void 0,"data-icon-only":h||void 0,disabled:o.disabled||x,tabIndex:o.value===L?0:-1,onFocus:()=>X(o.value),onClick:()=>$(o.value),children:[o.icon!=null&&e.jsx("span",{className:"ui-tglc__icon","aria-hidden":"true",children:o.icon}),I!=null&&e.jsx("span",{className:"ui-tglc__label",dir:"auto",children:I})]},String(o.value))})]})}function Ze(a){return Array.isArray(a)?a.filter(f=>f!=null):a==null?[]:[a]}const ra=`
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
`;oe("l",Object.freeze(Object.defineProperty({__proto__:null,ToggleGroup:ia},Symbol.toStringTag,{value:"Module"})));function na(a){const{items:f,size:s="md",variant:g="tray",disabled:x=!1,"aria-label":b,"aria-labelledby":m,className:z}=a,k=a.type==="single",v=r.useMemo(()=>{const o=new Set;return(Array.isArray(f)?f:[]).filter(u=>!u||u.value==null||o.has(String(u.value))?!1:(o.add(String(u.value)),!0))},[f]),p=s==="sm"||s==="lg"?s:"md",c=g==="buttons"?"buttons":"tray",[M,D]=r.useState(()=>qe(a.defaultValue)),O=a.value!==void 0,B=O?qe(a.value):M,P=r.useRef(null),[ie,X]=r.useState(null),$=o=>{const u=v.find(_=>_.value===o);if(!u||u.disabled||x)return;const I=B.includes(o),h=k?I?[]:[o]:v.map(_=>_.value).filter(_=>_===o?!I:B.includes(_));O||D(h),a.type==="single"?a.onChange?.(h[0]??null):a.onChange?.(h)},A=v.filter(o=>!o.disabled&&!x),L=A.find(o=>o.value===ie)?.value??A.find(o=>B.includes(o.value))?.value??A[0]?.value,R=o=>{if(!A.length||o.altKey||o.ctrlKey||o.metaKey)return;const u=Array.from(P.current?.querySelectorAll(":scope > .ui-tgl__item:not(:disabled)")??[]),I=u.indexOf(document.activeElement);if(I<0)return;const h=P.current?getComputedStyle(P.current).direction==="rtl":!1,_=h?"ArrowLeft":"ArrowRight",F=h?"ArrowRight":"ArrowLeft";let j=-1;o.key===_||o.key==="ArrowDown"?j=(I+1)%u.length:o.key===F||o.key==="ArrowUp"?j=(I-1+u.length)%u.length:o.key==="Home"?j=0:o.key==="End"&&(j=u.length-1),!(j<0)&&(o.preventDefault(),u[j].focus())};return e.jsxs("div",{ref:P,role:"group","aria-label":b,"aria-labelledby":m,"aria-disabled":x||void 0,className:["ui-tgl",z].filter(Boolean).join(" "),"data-size":p,"data-variant":c,"data-disabled":x||void 0,onKeyDown:R,children:[e.jsx("style",{href:"ui-toggle-group",precedence:"default",children:oa}),v.map(o=>{const u=B.includes(o.value),I=o.label??(o.icon?null:String(o.value)),h=I==null;return e.jsxs("button",{type:"button",className:"ui-tgl__item","aria-pressed":u,"aria-label":o.ariaLabel,title:h?o.ariaLabel:void 0,"data-icon-only":h||void 0,disabled:o.disabled||x,tabIndex:o.value===L?0:-1,onFocus:()=>X(o.value),onClick:()=>$(o.value),children:[o.icon!=null&&e.jsx("span",{className:"ui-tgl__icon","aria-hidden":"true",children:o.icon}),I!=null&&e.jsx("span",{className:"ui-tgl__label",dir:"auto",children:I})]},String(o.value))})]})}function qe(a){return Array.isArray(a)?a.filter(f=>f!=null):a==null?[]:[a]}const oa=`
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
`;oe("m",Object.freeze(Object.defineProperty({__proto__:null,ToggleGroup:na},Symbol.toStringTag,{value:"Module"})))})}}));
