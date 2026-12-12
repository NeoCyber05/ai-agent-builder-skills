System.register(["./runtime.js"],(function(G,wr){"use strict";var d,t;return{setters:[Ie=>{d=Ie.r,t=Ie.j}],execute:(function(){function Ie({label:e,description:i,indeterminate:r=!1,error:c,variant:a="plain",className:h,id:x,disabled:p,ref:f,"aria-describedby":n,...b}){const m=d.useId(),s=x??`${m}-input`,y=`${m}-desc`,v=`${m}-error`,k=d.useRef(null),$=c!=null&&typeof c!="boolean"&&c!=="";return d.useEffect(()=>{k.current&&(k.current.indeterminate=r)},[r]),t.jsxs("div",{className:["ui-chkc",h].filter(Boolean).join(" "),"data-variant":a==="card"?"card":"plain","data-invalid":c?!0:void 0,"data-disabled":p||void 0,children:[t.jsx("style",{href:"ui-checkbox-clean",precedence:"default",children:si}),t.jsxs("label",{className:"ui-chkc__row",htmlFor:s,children:[t.jsxs("span",{className:"ui-chkc__control",children:[t.jsx("input",{...b,ref:S=>{k.current=S,S&&(S.indeterminate=r),typeof f=="function"?f(S):f&&(f.current=S)},id:s,type:"checkbox",className:"ui-chkc__input",disabled:p,"aria-invalid":c?!0:void 0,"aria-describedby":[n,i?y:null,$?v:null].filter(Boolean).join(" ")||void 0,"data-indeterminate":r||void 0}),t.jsx("span",{className:"ui-chkc__box","aria-hidden":"true",children:t.jsxs("svg",{className:"ui-chkc__mark",viewBox:"0 0 16 16",width:"16",height:"16",children:[t.jsx("path",{className:"ui-chkc__tick",d:"M4 8.5 6.75 11.25 12 5",pathLength:1}),t.jsx("path",{className:"ui-chkc__dash",d:"M4.5 8h7",pathLength:1})]})})]}),(e!=null||i!=null)&&t.jsxs("span",{className:"ui-chkc__text",children:[e!=null&&t.jsx("span",{className:"ui-chkc__label",children:e}),i!=null&&t.jsx("span",{className:"ui-chkc__desc",id:y,children:i})]})]}),$&&t.jsx("p",{className:"ui-chkc__error",id:v,"aria-live":"polite",children:c})]})}const si=`
/* Colors and motion as variables – override them on .ui-chkc (see Theming in the docs) */
.ui-chkc {
  --ui-chkc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-chkc-subtle: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-chkc-surface: var(--aui-surface, #ffffff);
  --ui-chkc-edge: var(--aui-border-strong, rgba(0, 0, 0, 0.18));
  --ui-chkc-edge-hover: rgba(0, 0, 0, 0.32);
  --ui-chkc-fill: var(--aui-primary, rgba(0, 0, 0, 0.88));
  --ui-chkc-on-fill: var(--aui-on-primary, #ffffff);
  --ui-chkc-card-shadow: 0 0 0 0.5px var(--aui-border, rgba(0, 0, 0, 0.08)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-chkc-card-shadow-hover: 0 0 0 0.5px rgba(0, 0, 0, 0.08), 0 4px 12px -6px rgba(0, 0, 0, 0.09), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-chkc-card-shadow-on: 0 0 0 0.5px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-chkc-card-wash: rgba(0, 0, 0, 0.025);
  --ui-chkc-danger: var(--aui-danger, #c4320a);
  --ui-chkc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-chkc-ease: cubic-bezier(0.22, 1, 0.36, 1);

  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-chkc-ink);
  -webkit-font-smoothing: antialiased;
}

.ui-chkc__row { display: flex; align-items: flex-start; gap: 10px; min-width: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.ui-chkc[data-disabled] .ui-chkc__row { cursor: not-allowed; opacity: 0.5; }

/* The box sits on the first line of the label, centered on it */
.ui-chkc__control { position: relative; display: grid; flex: none; place-items: center; width: 16px; height: 20px; }
/* The real input covers the box (and a bit more, for touch) – invisible, but it takes the clicks and the focus */
.ui-chkc__input { position: absolute; inset: -6px; width: calc(100% + 12px); height: calc(100% + 12px); margin: 0; opacity: 0; cursor: inherit; }
.ui-chkc__box {
  display: grid;
  place-items: center;
  width: 16px;
  height: 16px;
  box-sizing: border-box;
  border-radius: 4.5px;
  background: var(--ui-chkc-surface);
  box-shadow: inset 0 0 0 1px var(--ui-chkc-edge), 0 1px 1px rgba(0, 0, 0, 0.04);
  color: var(--ui-chkc-on-fill);
  pointer-events: none;
  transition: background-color 160ms ease, box-shadow 160ms ease, transform 160ms var(--ui-chkc-ease);
}
.ui-chkc__row:hover .ui-chkc__input:not(:checked):not(:indeterminate):not(:disabled) + .ui-chkc__box { box-shadow: inset 0 0 0 1px var(--ui-chkc-edge-hover), 0 1px 1px rgba(0, 0, 0, 0.04); }
.ui-chkc__input:active:not(:disabled) + .ui-chkc__box { transform: scale(0.9); }
.ui-chkc__input:is(:checked, :indeterminate) + .ui-chkc__box { background: var(--ui-chkc-fill); box-shadow: none; }
.ui-chkc__input:focus-visible + .ui-chkc__box { outline: 2px solid var(--ui-chkc-focus); outline-offset: 2px; }
.ui-chkc[data-invalid] .ui-chkc__input:not(:checked) + .ui-chkc__box { box-shadow: inset 0 0 0 1px var(--ui-chkc-danger); }

/* The check draws itself; the dash grows from the middle */
.ui-chkc__mark { display: block; width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.ui-chkc__tick, .ui-chkc__dash { stroke-dasharray: 1; stroke-dashoffset: 1; }
.ui-chkc__input:checked:not(:indeterminate) + .ui-chkc__box .ui-chkc__tick { stroke-dashoffset: 0; transition: stroke-dashoffset 260ms 40ms var(--ui-chkc-ease); }
.ui-chkc__input:indeterminate + .ui-chkc__box .ui-chkc__dash { stroke-dashoffset: 0; transition: stroke-dashoffset 200ms var(--ui-chkc-ease); }

.ui-chkc__text { display: grid; min-width: 0; }
.ui-chkc__label { color: var(--ui-chkc-ink); overflow-wrap: anywhere; }
.ui-chkc__desc { font-size: 12px; line-height: 16px; color: var(--ui-chkc-subtle); overflow-wrap: anywhere; }
.ui-chkc__error { margin: 0 0 0 26px; font-size: 12px; line-height: 16px; color: var(--ui-chkc-danger); overflow-wrap: anywhere; animation: ui-chkc-message 260ms var(--ui-chkc-ease); }

/* Card: a bordered row, clickable as a whole – a soft shadow on hover; checked, it takes a faint gray fill (no dark edge) */
.ui-chkc[data-variant="card"] .ui-chkc__row {
  padding: 10px 12px;
  border-radius: 8px;
  background: var(--ui-chkc-surface);
  box-shadow: var(--ui-chkc-card-shadow);
  transition: box-shadow 200ms ease, background-color 200ms ease;
}
.ui-chkc[data-variant="card"]:not([data-disabled]) .ui-chkc__row:hover { box-shadow: var(--ui-chkc-card-shadow-hover); }
.ui-chkc[data-variant="card"] .ui-chkc__row:has(.ui-chkc__input:checked) { background: var(--ui-chkc-card-wash); box-shadow: var(--ui-chkc-card-shadow-on); }
.ui-chkc[data-variant="card"]:not([data-disabled]) .ui-chkc__row:has(.ui-chkc__input:checked):hover { box-shadow: var(--ui-chkc-card-shadow-hover); }
.ui-chkc[data-variant="card"] .ui-chkc__label { font-weight: 500; }
.ui-chkc[data-variant="card"] .ui-chkc__error { margin-left: 2px; }

/* Touch screens: 16px text and a bigger box */
@media (pointer: coarse) {
  .ui-chkc { font-size: 15px; line-height: 22px; }
  .ui-chkc__control { width: 20px; height: 22px; }
  .ui-chkc__box { width: 20px; height: 20px; border-radius: 5.5px; }
  .ui-chkc__mark { width: 18px; height: 18px; }
}

@keyframes ui-chkc-message {
  from { opacity: 0; transform: translateY(-3px); filter: blur(2px); }
}

@media (prefers-reduced-motion: reduce) {
  .ui-chkc *, .ui-chkc__row { transition-duration: 1ms !important; animation-duration: 1ms !important; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-chkc {
  --ui-chkc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-chkc-subtle: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-chkc-surface: var(--aui-surface, #1c1c1e);
  --ui-chkc-edge: var(--aui-border-strong, rgba(255, 255, 255, 0.22));
  --ui-chkc-edge-hover: rgba(255, 255, 255, 0.36);
  --ui-chkc-fill: var(--aui-primary, rgba(255, 255, 255, 0.9));
  --ui-chkc-on-fill: var(--aui-on-primary, #161618);
  --ui-chkc-card-shadow: 0 0 0 0.5px var(--aui-border, rgba(255, 255, 255, 0.14)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-chkc-card-shadow-hover: 0 0 0 0.5px rgba(255, 255, 255, 0.16), 0 6px 14px -6px rgba(0, 0, 0, 0.45);
  --ui-chkc-card-shadow-on: 0 0 0 0.5px rgba(255, 255, 255, 0.18), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-chkc-card-wash: rgba(255, 255, 255, 0.045);
  --ui-chkc-danger: var(--aui-danger, #ff8a7a);
  --ui-chkc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;G("c",Object.freeze(Object.defineProperty({__proto__:null,Checkbox:Ie},Symbol.toStringTag,{value:"Module"})));function di({label:e,description:i,indeterminate:r=!1,error:c,variant:a="plain",className:h,id:x,disabled:p,ref:f,"aria-describedby":n,...b}){const m=d.useId(),s=x??`${m}-input`,y=`${m}-desc`,v=`${m}-error`,k=d.useRef(null),$=c!=null&&typeof c!="boolean"&&c!=="";return d.useEffect(()=>{k.current&&(k.current.indeterminate=r)},[r]),t.jsxs("div",{className:["ui-chk",h].filter(Boolean).join(" "),"data-variant":a==="card"?"card":"plain","data-invalid":c?!0:void 0,"data-disabled":p||void 0,children:[t.jsx("style",{href:"ui-checkbox",precedence:"default",children:li}),t.jsxs("label",{className:"ui-chk__row",htmlFor:s,children:[t.jsxs("span",{className:"ui-chk__control",children:[t.jsx("input",{...b,ref:S=>{k.current=S,S&&(S.indeterminate=r),typeof f=="function"?f(S):f&&(f.current=S)},id:s,type:"checkbox",className:"ui-chk__input",disabled:p,"aria-invalid":c?!0:void 0,"aria-describedby":[n,i?y:null,$?v:null].filter(Boolean).join(" ")||void 0,"data-indeterminate":r||void 0}),t.jsx("span",{className:"ui-chk__box","aria-hidden":"true",children:t.jsxs("svg",{className:"ui-chk__mark",viewBox:"0 0 16 16",width:"16",height:"16",children:[t.jsx("path",{className:"ui-chk__tick",d:"M4 8.5 6.75 11.25 12 5",pathLength:1}),t.jsx("path",{className:"ui-chk__dash",d:"M4.5 8h7",pathLength:1})]})})]}),(e!=null||i!=null)&&t.jsxs("span",{className:"ui-chk__text",children:[e!=null&&t.jsx("span",{className:"ui-chk__label",children:e}),i!=null&&t.jsx("span",{className:"ui-chk__desc",id:y,children:i})]})]}),$&&t.jsx("p",{className:"ui-chk__error",id:v,"aria-live":"polite",children:c})]})}const li=`
/* Colors and motion as variables – override them on .ui-chk (see Theming in the docs) */
.ui-chk {
  --ui-chk-ink: var(--aui-ink, #171717);
  --ui-chk-subtle: var(--aui-muted, #8f8f8f);
  --ui-chk-surface: var(--aui-surface, #ffffff);
  --ui-chk-edge: var(--aui-border-strong, #d4d4d8);
  --ui-chk-edge-hover: #a1a1aa;
  --ui-chk-fill: var(--aui-primary, #171717);
  --ui-chk-on-fill: var(--aui-on-primary, #ffffff);
  --ui-chk-card-shadow: 0 0 0 1px var(--aui-border, #e6e6e8), 0 1px 2px rgba(0, 0, 0, 0.04);
  --ui-chk-card-shadow-hover: 0 0 0 1px #e6e6e8, 0 4px 12px -6px rgba(0, 0, 0, 0.09), 0 1px 2px rgba(0, 0, 0, 0.04);
  --ui-chk-card-shadow-on: 0 0 0 1px #e6e6e8, 0 1px 2px rgba(0, 0, 0, 0.04);
  --ui-chk-card-wash: #f7f7f8;
  --ui-chk-danger: var(--aui-danger, #c4320a);
  --ui-chk-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-chk-ease: cubic-bezier(0.22, 1, 0.36, 1);

  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13.5px;
  line-height: 20px;
  color: var(--ui-chk-ink);
  -webkit-font-smoothing: antialiased;
}

.ui-chk__row { display: flex; align-items: flex-start; gap: 10px; min-width: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.ui-chk[data-disabled] .ui-chk__row { cursor: not-allowed; opacity: 0.5; }

/* The box sits on the first line of the label, centered on it */
.ui-chk__control { position: relative; display: grid; flex: none; place-items: center; width: 16px; height: 20px; }
/* The real input covers the box (and a bit more, for touch) – invisible, but it takes the clicks and the focus */
.ui-chk__input { position: absolute; inset: -6px; width: calc(100% + 12px); height: calc(100% + 12px); margin: 0; opacity: 0; cursor: inherit; }
.ui-chk__box {
  display: grid;
  place-items: center;
  width: 16px;
  height: 16px;
  box-sizing: border-box;
  border-radius: 5px;
  background: var(--ui-chk-surface);
  box-shadow: inset 0 0 0 1px var(--ui-chk-edge), 0 1px 1px rgba(0, 0, 0, 0.04);
  color: var(--ui-chk-on-fill);
  pointer-events: none;
  transition: background-color 160ms ease, box-shadow 160ms ease, transform 160ms var(--ui-chk-ease);
}
.ui-chk__row:hover .ui-chk__input:not(:checked):not(:indeterminate):not(:disabled) + .ui-chk__box { box-shadow: inset 0 0 0 1px var(--ui-chk-edge-hover), 0 1px 1px rgba(0, 0, 0, 0.04); }
.ui-chk__input:active:not(:disabled) + .ui-chk__box { transform: scale(0.9); }
.ui-chk__input:is(:checked, :indeterminate) + .ui-chk__box { background: var(--ui-chk-fill); box-shadow: none; }
.ui-chk__input:focus-visible + .ui-chk__box { outline: 2px solid var(--ui-chk-focus); outline-offset: 2px; }
.ui-chk[data-invalid] .ui-chk__input:not(:checked) + .ui-chk__box { box-shadow: inset 0 0 0 1px var(--ui-chk-danger); }

/* The check draws itself; the dash grows from the middle */
.ui-chk__mark { display: block; width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.ui-chk__tick, .ui-chk__dash { stroke-dasharray: 1; stroke-dashoffset: 1; }
.ui-chk__input:checked:not(:indeterminate) + .ui-chk__box .ui-chk__tick { stroke-dashoffset: 0; transition: stroke-dashoffset 260ms 40ms var(--ui-chk-ease); }
.ui-chk__input:indeterminate + .ui-chk__box .ui-chk__dash { stroke-dashoffset: 0; transition: stroke-dashoffset 200ms var(--ui-chk-ease); }

.ui-chk__text { display: grid; min-width: 0; }
.ui-chk__label { color: var(--ui-chk-ink); overflow-wrap: anywhere; }
.ui-chk__desc { font-size: 12.5px; line-height: 17px; color: var(--ui-chk-subtle); overflow-wrap: anywhere; }
.ui-chk__error { margin: 0 0 0 26px; font-size: 12px; line-height: 16px; color: var(--ui-chk-danger); overflow-wrap: anywhere; animation: ui-chk-message 260ms var(--ui-chk-ease); }

/* Card: a bordered row, clickable as a whole – a soft shadow on hover; checked, it takes a faint gray fill (no dark edge) */
.ui-chk[data-variant="card"] .ui-chk__row {
  padding: 12px 14px;
  border-radius: 12px;
  background: var(--ui-chk-surface);
  box-shadow: var(--ui-chk-card-shadow);
  transition: box-shadow 200ms ease, background-color 200ms ease;
}
.ui-chk[data-variant="card"]:not([data-disabled]) .ui-chk__row:hover { box-shadow: var(--ui-chk-card-shadow-hover); }
.ui-chk[data-variant="card"] .ui-chk__row:has(.ui-chk__input:checked) { background: var(--ui-chk-card-wash); box-shadow: var(--ui-chk-card-shadow-on); }
.ui-chk[data-variant="card"]:not([data-disabled]) .ui-chk__row:has(.ui-chk__input:checked):hover { box-shadow: var(--ui-chk-card-shadow-hover); }
.ui-chk[data-variant="card"] .ui-chk__label { font-weight: 500; }
.ui-chk[data-variant="card"] .ui-chk__error { margin-left: 2px; }

/* Touch screens: 16px text and a bigger box */
@media (pointer: coarse) {
  .ui-chk { font-size: 15px; line-height: 22px; }
  .ui-chk__control { width: 20px; height: 22px; }
  .ui-chk__box { width: 20px; height: 20px; border-radius: 5.5px; }
  .ui-chk__mark { width: 18px; height: 18px; }
}

@keyframes ui-chk-message {
  from { opacity: 0; transform: translateY(-3px); filter: blur(2px); }
}

@media (prefers-reduced-motion: reduce) {
  .ui-chk *, .ui-chk__row { transition-duration: 1ms !important; animation-duration: 1ms !important; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-chk {
  --ui-chk-ink: var(--aui-ink, #ededed);
  --ui-chk-subtle: var(--aui-muted, #8b8b92);
  --ui-chk-surface: var(--aui-surface, #19191b);
  --ui-chk-edge: var(--aui-border-strong, #3a3a40);
  --ui-chk-edge-hover: #55555c;
  --ui-chk-fill: var(--aui-primary, #ededed);
  --ui-chk-on-fill: var(--aui-on-primary, #161618);
  --ui-chk-card-shadow: 0 0 0 1px var(--aui-border, #2a2a2e), 0 1px 2px rgba(0, 0, 0, 0.2);
  --ui-chk-card-shadow-hover: 0 0 0 1px #2a2a2e, 0 6px 14px -6px rgba(0, 0, 0, 0.45);
  --ui-chk-card-shadow-on: 0 0 0 1px #2f2f34, 0 1px 2px rgba(0, 0, 0, 0.2);
  --ui-chk-card-wash: #1f1f22;
  --ui-chk-danger: var(--aui-danger, #ff8a7a);
  --ui-chk-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;G("a",Object.freeze(Object.defineProperty({__proto__:null,Checkbox:di},Symbol.toStringTag,{value:"Module"})));function ui({code:e,language:i,filename:r,showLineNumbers:c=!1,highlightLines:a,wrap:h=!1,maxHeight:x,copyable:p=!0,onCopy:f,className:n,style:b}){const m=typeof e=="string"?e:e==null?"":String(e),s=m.replace(/\r\n?/g,`
`).replace(/\n$/,""),y=fi(i),v=d.useMemo(()=>vi(bi(s,y)),[s,y]),k=d.useMemo(()=>new Set(Array.isArray(a)?a:[]),[a]),$=r||gi(i),S=d.useRef(null),[T,P]=d.useState(!1),[z,L]=d.useState(!1);d.useLayoutEffect(()=>{const o=S.current;if(!o)return;const l=()=>P(o.scrollWidth>o.clientWidth+1||o.scrollHeight>o.clientHeight+1);l();const j=new ResizeObserver(l);return j.observe(o),o.firstElementChild&&j.observe(o.firstElementChild),()=>j.disconnect()},[s,h,x,c]),d.useEffect(()=>{if(!z)return;const o=window.setTimeout(()=>L(!1),1400);return()=>window.clearTimeout(o)},[z]);const R=()=>_i(m).then(o=>{o&&(L(!0),f?.(m))}),_=!!$||p,D=String(v.length).length;return t.jsxs("figure",{className:["ui-codec",n].filter(Boolean).join(" "),"data-wrap":h||void 0,"data-numbers":c||void 0,style:{...b,"--ui-codec-digits":D},children:[t.jsx("style",{href:"ui-code-block-clean",precedence:"default",children:wi}),_&&t.jsxs("figcaption",{className:"ui-codec__head",children:[t.jsx("span",{className:"ui-codec__label",dir:"auto",title:$||void 0,children:$}),p&&t.jsxs("button",{type:"button",className:"ui-codec__copy","data-copied":z||void 0,"aria-label":z?"Copied":"Copy code",title:z?"Copied":"Copy code",onClick:R,children:[t.jsxs("svg",{className:"ui-codec__copy-icon",viewBox:"0 0 16 16","aria-hidden":"true",children:[t.jsx("rect",{x:"5.5",y:"5.5",width:"8.5",height:"8.5",rx:"2"}),t.jsx("path",{d:"M10.5 3.75v-.25A1.5 1.5 0 0 0 9 2H3.5A1.5 1.5 0 0 0 2 3.5V9a1.5 1.5 0 0 0 1.5 1.5h.25"})]}),t.jsx("svg",{className:"ui-codec__copy-done",viewBox:"0 0 16 16","aria-hidden":"true",children:t.jsx("path",{d:"M3.5 8.4 6.6 11.3 12.5 4.9"})})]})]}),p&&t.jsx("span",{className:"ui-codec__sr",role:"status",children:z?"Copied":""}),t.jsx("div",{ref:S,className:"ui-codec__scroll",style:x!=null?{maxHeight:x}:void 0,tabIndex:T?0:void 0,role:T?"region":void 0,"aria-label":T?`${$||"Code"}, code`:void 0,children:t.jsx("pre",{className:"ui-codec__pre",dir:"ltr",children:t.jsx("code",{className:"ui-codec__code",children:v.map((o,l)=>t.jsxs("span",{className:"ui-codec__line","data-marked":k.has(l+1)||void 0,children:[c&&t.jsx("span",{className:"ui-codec__ln","aria-hidden":"true",children:l+1}),t.jsx("span",{className:"ui-codec__text",children:o.map(([j,u],w)=>j?t.jsx("span",{className:`ui-codec__t-${j}`,children:u},w):u)})]},l))})})})]})}const pi={ts:"js",tsx:"js",typescript:"js",js:"js",jsx:"js",javascript:"js",mjs:"js",cjs:"js",json:"json",jsonc:"json",bash:"bash",sh:"bash",shell:"bash",zsh:"bash",console:"bash",python:"python",py:"python"},hi={ts:"TypeScript",typescript:"TypeScript",tsx:"TSX",js:"JavaScript",javascript:"JavaScript",jsx:"JSX",mjs:"JavaScript",cjs:"JavaScript",json:"JSON",jsonc:"JSON",bash:"Bash",sh:"Shell",shell:"Shell",zsh:"Zsh",console:"Terminal",python:"Python",py:"Python"},fi=e=>e?pi[e.toLowerCase()]??null:null,gi=e=>e?hi[e.toLowerCase()]??e:"",Ye="(?![\\s\\S])",Nt=`\\/\\*[\\s\\S]*?(?:\\*\\/|${Ye})`,xi={js:[["com",`\\/\\/[^\\n]*|${Nt}`],["str","\"(?:[^\"\\\\\\n]|\\\\.)*\"?|'(?:[^'\\\\\\n]|\\\\.)*'?|`(?:[^`\\\\]|\\\\[\\s\\S])*`?"],["num","\\b0[xXbBoO][\\da-fA-F_]+n?\\b|\\b\\d[\\d_]*(?:\\.\\d+)?(?:[eE][+-]?\\d+)?n?\\b"],["lit","\\b(?:true|false|null|undefined|NaN|Infinity)\\b"],["kw","\\b(?:abstract|as|async|await|break|case|catch|class|const|continue|debugger|declare|default|delete|do|else|enum|export|extends|finally|for|from|function|if|implements|import|in|instanceof|interface|keyof|let|new|of|private|protected|public|readonly|return|satisfies|static|super|switch|this|throw|try|type|typeof|var|void|while|with|yield)\\b"],["fn","(?<![\\w$])[A-Za-z_$][\\w$]*(?=\\s*\\()"]],json:[["com",`\\/\\/[^\\n]*|${Nt}`],["key",'"(?:[^"\\\\\\n]|\\\\.)*"(?=\\s*:)'],["str",'"(?:[^"\\\\\\n]|\\\\.)*"?'],["num","-?\\b\\d+(?:\\.\\d+)?(?:[eE][+-]?\\d+)?\\b"],["lit","\\b(?:true|false|null)\\b"]],bash:[["com","(?<![^\\s;|&(])#[^\\n]*"],["str",`"(?:[^"\\\\]|\\\\[\\s\\S])*"?|'[^']*'?`],["var","\\$\\{[^}\\n]*\\}?|\\$[A-Za-z_]\\w*|\\$[0-9@#?*$!-]"],["kw","\\b(?:if|then|else|elif|fi|for|in|do|done|while|until|case|esac|function|return|export|local|readonly|unset|exit)\\b"],["fn","(?<=^[ \\t]*|[|;&(][ \\t]*)[A-Za-z_.\\/~][\\w.\\/~+-]*(?![\\w=])"]],python:[["com","#[^\\n]*"],["str",`(?:\\b[rRbBuUfF]{1,2})?(?:"""[\\s\\S]*?(?:"""|${Ye})|'''[\\s\\S]*?(?:'''|${Ye})|"(?:[^"\\\\\\n]|\\\\.)*"?|'(?:[^'\\\\\\n]|\\\\.)*'?)`],["fn","@[A-Za-z_][\\w.]*"],["num","\\b0[xXoObB][\\da-fA-F_]+\\b|\\b\\d[\\d_]*(?:\\.\\d+)?(?:[eE][+-]?\\d+)?j?\\b"],["lit","\\b(?:True|False|None|self|cls)\\b"],["kw","\\b(?:and|as|assert|async|await|break|case|class|continue|def|del|elif|else|except|finally|for|from|global|if|import|in|is|lambda|match|nonlocal|not|or|pass|raise|return|try|while|with|yield)\\b"],["fn","\\b[A-Za-z_]\\w*(?=\\s*\\()"]]},St=new Map;function mi(e){let i=St.get(e);if(!i){const r=xi[e];i={re:new RegExp(r.map(([,c])=>`(${c})`).join("|"),"gm"),kinds:r.map(([c])=>c)},St.set(e,i)}return i}function bi(e,i){if(!i||!e)return[[null,e]];const{re:r,kinds:c}=mi(i);r.lastIndex=0;const a=[];let h=0,x;for(;x=r.exec(e);){if(!x[0]){r.lastIndex++;continue}x.index>h&&a.push([null,e.slice(h,x.index)]);const p=x.findIndex((f,n)=>n>0&&f!==void 0);a.push([c[p-1]??null,x[0]]),h=x.index+x[0].length}return h<e.length&&a.push([null,e.slice(h)]),a}function vi(e){const i=[[]];for(const[r,c]of e)c.split(`
`).forEach((a,h)=>{h&&i.push([]),a&&i[i.length-1].push([r,a])});return i}async function _i(e){try{return await navigator.clipboard.writeText(e),!0}catch{const i=document.createElement("textarea");i.value=e,i.setAttribute("readonly",""),i.style.cssText="position:fixed;opacity:0;pointer-events:none",document.body.appendChild(i),i.select();let r=!1;try{r=document.execCommand("copy")}catch{r=!1}return i.remove(),r}}const wi=`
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
`;G("b",Object.freeze(Object.defineProperty({__proto__:null,CodeBlock:ui},Symbol.toStringTag,{value:"Module"})));function ki({code:e,language:i,filename:r,showLineNumbers:c=!1,highlightLines:a,wrap:h=!1,maxHeight:x,copyable:p=!0,onCopy:f,className:n,style:b}){const m=typeof e=="string"?e:e==null?"":String(e),s=m.replace(/\r\n?/g,`
`).replace(/\n$/,""),y=Ni(i),v=d.useMemo(()=>Ei(Mi(s,y)),[s,y]),k=d.useMemo(()=>new Set(Array.isArray(a)?a:[]),[a]),$=r||Si(i),S=d.useRef(null),[T,P]=d.useState(!1),[z,L]=d.useState(!1);d.useLayoutEffect(()=>{const o=S.current;if(!o)return;const l=()=>P(o.scrollWidth>o.clientWidth+1||o.scrollHeight>o.clientHeight+1);l();const j=new ResizeObserver(l);return j.observe(o),o.firstElementChild&&j.observe(o.firstElementChild),()=>j.disconnect()},[s,h,x,c]),d.useEffect(()=>{if(!z)return;const o=window.setTimeout(()=>L(!1),1400);return()=>window.clearTimeout(o)},[z]);const R=()=>zi(m).then(o=>{o&&(L(!0),f?.(m))}),_=!!$||p,D=String(v.length).length;return t.jsxs("figure",{className:["ui-code",n].filter(Boolean).join(" "),"data-wrap":h||void 0,"data-numbers":c||void 0,style:{...b,"--ui-code-digits":D},children:[t.jsx("style",{href:"ui-code-block",precedence:"default",children:Ti}),_&&t.jsxs("figcaption",{className:"ui-code__head",children:[t.jsx("span",{className:"ui-code__label",dir:"auto",title:$||void 0,children:$}),p&&t.jsxs("button",{type:"button",className:"ui-code__copy","data-copied":z||void 0,"aria-label":z?"Copied":"Copy code",title:z?"Copied":"Copy code",onClick:R,children:[t.jsxs("svg",{className:"ui-code__copy-icon",viewBox:"0 0 16 16","aria-hidden":"true",children:[t.jsx("rect",{x:"5.5",y:"5.5",width:"8.5",height:"8.5",rx:"2"}),t.jsx("path",{d:"M10.5 3.75v-.25A1.5 1.5 0 0 0 9 2H3.5A1.5 1.5 0 0 0 2 3.5V9a1.5 1.5 0 0 0 1.5 1.5h.25"})]}),t.jsx("svg",{className:"ui-code__copy-done",viewBox:"0 0 16 16","aria-hidden":"true",children:t.jsx("path",{d:"M3.5 8.4 6.6 11.3 12.5 4.9"})})]})]}),p&&t.jsx("span",{className:"ui-code__sr",role:"status",children:z?"Copied":""}),t.jsx("div",{ref:S,className:"ui-code__scroll",style:x!=null?{maxHeight:x}:void 0,tabIndex:T?0:void 0,role:T?"region":void 0,"aria-label":T?`${$||"Code"}, code`:void 0,children:t.jsx("pre",{className:"ui-code__pre",dir:"ltr",children:t.jsx("code",{className:"ui-code__code",children:v.map((o,l)=>t.jsxs("span",{className:"ui-code__line","data-marked":k.has(l+1)||void 0,children:[c&&t.jsx("span",{className:"ui-code__ln","aria-hidden":"true",children:l+1}),t.jsx("span",{className:"ui-code__text",children:o.map(([j,u],w)=>j?t.jsx("span",{className:`ui-code__t-${j}`,children:u},w):u)})]},l))})})})]})}const yi={ts:"js",tsx:"js",typescript:"js",js:"js",jsx:"js",javascript:"js",mjs:"js",cjs:"js",json:"json",jsonc:"json",bash:"bash",sh:"bash",shell:"bash",zsh:"bash",console:"bash",python:"python",py:"python"},ji={ts:"TypeScript",typescript:"TypeScript",tsx:"TSX",js:"JavaScript",javascript:"JavaScript",jsx:"JSX",mjs:"JavaScript",cjs:"JavaScript",json:"JSON",jsonc:"JSON",bash:"Bash",sh:"Shell",shell:"Shell",zsh:"Zsh",console:"Terminal",python:"Python",py:"Python"},Ni=e=>e?yi[e.toLowerCase()]??null:null,Si=e=>e?ji[e.toLowerCase()]??e:"",Ke="(?![\\s\\S])",Ct=`\\/\\*[\\s\\S]*?(?:\\*\\/|${Ke})`,Ci={js:[["com",`\\/\\/[^\\n]*|${Ct}`],["str","\"(?:[^\"\\\\\\n]|\\\\.)*\"?|'(?:[^'\\\\\\n]|\\\\.)*'?|`(?:[^`\\\\]|\\\\[\\s\\S])*`?"],["num","\\b0[xXbBoO][\\da-fA-F_]+n?\\b|\\b\\d[\\d_]*(?:\\.\\d+)?(?:[eE][+-]?\\d+)?n?\\b"],["lit","\\b(?:true|false|null|undefined|NaN|Infinity)\\b"],["kw","\\b(?:abstract|as|async|await|break|case|catch|class|const|continue|debugger|declare|default|delete|do|else|enum|export|extends|finally|for|from|function|if|implements|import|in|instanceof|interface|keyof|let|new|of|private|protected|public|readonly|return|satisfies|static|super|switch|this|throw|try|type|typeof|var|void|while|with|yield)\\b"],["fn","(?<![\\w$])[A-Za-z_$][\\w$]*(?=\\s*\\()"]],json:[["com",`\\/\\/[^\\n]*|${Ct}`],["key",'"(?:[^"\\\\\\n]|\\\\.)*"(?=\\s*:)'],["str",'"(?:[^"\\\\\\n]|\\\\.)*"?'],["num","-?\\b\\d+(?:\\.\\d+)?(?:[eE][+-]?\\d+)?\\b"],["lit","\\b(?:true|false|null)\\b"]],bash:[["com","(?<![^\\s;|&(])#[^\\n]*"],["str",`"(?:[^"\\\\]|\\\\[\\s\\S])*"?|'[^']*'?`],["var","\\$\\{[^}\\n]*\\}?|\\$[A-Za-z_]\\w*|\\$[0-9@#?*$!-]"],["kw","\\b(?:if|then|else|elif|fi|for|in|do|done|while|until|case|esac|function|return|export|local|readonly|unset|exit)\\b"],["fn","(?<=^[ \\t]*|[|;&(][ \\t]*)[A-Za-z_.\\/~][\\w.\\/~+-]*(?![\\w=])"]],python:[["com","#[^\\n]*"],["str",`(?:\\b[rRbBuUfF]{1,2})?(?:"""[\\s\\S]*?(?:"""|${Ke})|'''[\\s\\S]*?(?:'''|${Ke})|"(?:[^"\\\\\\n]|\\\\.)*"?|'(?:[^'\\\\\\n]|\\\\.)*'?)`],["fn","@[A-Za-z_][\\w.]*"],["num","\\b0[xXoObB][\\da-fA-F_]+\\b|\\b\\d[\\d_]*(?:\\.\\d+)?(?:[eE][+-]?\\d+)?j?\\b"],["lit","\\b(?:True|False|None|self|cls)\\b"],["kw","\\b(?:and|as|assert|async|await|break|case|class|continue|def|del|elif|else|except|finally|for|from|global|if|import|in|is|lambda|match|nonlocal|not|or|pass|raise|return|try|while|with|yield)\\b"],["fn","\\b[A-Za-z_]\\w*(?=\\s*\\()"]]},$t=new Map;function $i(e){let i=$t.get(e);if(!i){const r=Ci[e];i={re:new RegExp(r.map(([,c])=>`(${c})`).join("|"),"gm"),kinds:r.map(([c])=>c)},$t.set(e,i)}return i}function Mi(e,i){if(!i||!e)return[[null,e]];const{re:r,kinds:c}=$i(i);r.lastIndex=0;const a=[];let h=0,x;for(;x=r.exec(e);){if(!x[0]){r.lastIndex++;continue}x.index>h&&a.push([null,e.slice(h,x.index)]);const p=x.findIndex((f,n)=>n>0&&f!==void 0);a.push([c[p-1]??null,x[0]]),h=x.index+x[0].length}return h<e.length&&a.push([null,e.slice(h)]),a}function Ei(e){const i=[[]];for(const[r,c]of e)c.split(`
`).forEach((a,h)=>{h&&i.push([]),a&&i[i.length-1].push([r,a])});return i}async function zi(e){try{return await navigator.clipboard.writeText(e),!0}catch{const i=document.createElement("textarea");i.value=e,i.setAttribute("readonly",""),i.style.cssText="position:fixed;opacity:0;pointer-events:none",document.body.appendChild(i),i.select();let r=!1;try{r=document.execCommand("copy")}catch{r=!1}return i.remove(),r}}const Ti=`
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
`;G("d",Object.freeze(Object.defineProperty({__proto__:null,CodeBlock:ki},Symbol.toStringTag,{value:"Module"})));const qe="#0190fe";function Di({value:e,defaultValue:i,onValueChange:r,alpha:c,presets:a,open:h,defaultOpen:x=!1,onOpenChange:p,label:f="Color",showValue:n=!0,size:b="md",side:m="bottom",align:s="start",name:y,className:v,disabled:k,ref:$,onClick:S,...T}){const[P,z]=Xe(e,i??qe,r),[L,R]=Xe(h,x,p),_=d.useId(),D=d.useRef(null),o=d.useRef(null),l=d.useRef(null),j=d.useRef(R);j.current=R;const u=d.useRef(!L);L||(u.current=!0);const w=ce(P),M=w?se(w,!1).toUpperCase():P,O=w&&c&&w.a<1?`${Math.round(w.a*100)}%`:null,F=N=>!!N&&(!!l.current?.contains(N)||!!D.current?.contains(N));return d.useLayoutEffect(()=>{const N=l.current;if(!L||!N)return;"showPopover"in N&&!N.matches(":popover-open")&&N.showPopover();const I=()=>{o.current&&Ii(N,o.current.getBoundingClientRect(),m,s)};I(),window.addEventListener("resize",I),window.addEventListener("scroll",I,!0);const C=typeof ResizeObserver>"u"?null:new ResizeObserver(I);return C?.observe(N),()=>{window.removeEventListener("resize",I),window.removeEventListener("scroll",I,!0),C?.disconnect(),"hidePopover"in N&&N.isConnected&&N.matches(":popover-open")&&N.hidePopover()}},[L,m,s]),d.useEffect(()=>{const N=l.current;if(!L||!N)return;u.current&&!N.contains(document.activeElement)&&N.querySelector("[role=slider]")?.focus({preventScroll:!0}),u.current=!1;const I=()=>j.current(!1);let C=N.contains(document.activeElement);const V=()=>C=!0,q=E=>C=!!E.relatedTarget&&N.contains(E.relatedTarget);N.addEventListener("focusin",V),N.addEventListener("focusout",q);const Z=E=>{F(E.target)||I()},H=E=>{if(E.key!=="Escape"||E.defaultPrevented)return;E.preventDefault(),E.stopPropagation();const K=F(document.activeElement);I(),K&&o.current?.focus({preventScroll:!0})},X=E=>{const K=E.relatedTarget;F(E.target)&&K&&!F(K)&&I()};return document.addEventListener("pointerdown",Z,!0),window.addEventListener("keydown",H,!0),document.addEventListener("focusout",X),()=>{document.removeEventListener("pointerdown",Z,!0),window.removeEventListener("keydown",H,!0),document.removeEventListener("focusout",X),N.removeEventListener("focusin",V),N.removeEventListener("focusout",q);const E=o.current;C&&window.setTimeout(()=>{const K=document.activeElement;E?.isConnected&&(!K||K===document.body)&&E.focus({preventScroll:!0})})}},[L]),t.jsxs("span",{ref:D,className:["ui-clpc",v].filter(Boolean).join(" "),"data-size":b==="sm"?"sm":"md",children:[t.jsx("style",{href:"ui-color-picker-clean",precedence:"default",children:zt}),t.jsxs("button",{...T,ref:N=>{o.current=N,typeof $=="function"?$(N):$&&($.current=N)},type:"button",className:"ui-clpc__trigger","data-bare":!n||void 0,disabled:k,"aria-haspopup":"dialog","aria-expanded":L,"aria-controls":L?`${_}-card`:void 0,onClick:N=>{S?.(N),N.defaultPrevented||R(!L)},children:[t.jsx("span",{className:"ui-clpc__swatch",style:{"--ui-clpc-c":w?Ze(w):P},"aria-hidden":"true"}),t.jsxs("span",{className:n?"ui-clpc__value":"ui-clpc__sr",children:[t.jsxs("span",{className:"ui-clpc__sr",children:[f,": "]}),M,O&&t.jsxs("span",{className:"ui-clpc__alpha",children:[" ",O]})]})]}),y&&t.jsx("input",{type:"hidden",name:y,value:w?se(w,!!c):P}),L&&t.jsx("div",{ref:l,id:`${_}-card`,className:"ui-clpc__pop",role:"dialog","aria-label":f,popover:"manual","data-side":m,"data-align":s,children:t.jsx(Mt,{value:P,onChange:z,alpha:c,presets:a})})]})}function Li({value:e,defaultValue:i,onValueChange:r,alpha:c,presets:a,className:h,...x}){const[p,f]=Xe(e,i??qe,r);return t.jsxs("div",{...x,className:["ui-clpc","ui-clpc--inline",h].filter(Boolean).join(" "),children:[t.jsx("style",{href:"ui-color-picker-clean",precedence:"default",children:zt}),t.jsx(Mt,{value:p,onChange:f,alpha:c,presets:a})]})}function Mt({value:e,onChange:i,alpha:r,presets:c}){const[a,h]=d.useState(()=>Pe(ce(e)??ce(qe),0,r)),[x,p]=d.useState(e),[f,n]=d.useState(null),b=d.useRef(null),m=d.useRef(null),s=d.useRef(null);if(e!==x){p(e);const o=ce(e);o&&se(o,!!r)!==se(Ge(a),!!r)&&h(Pe(o,a.h,r,a.s))}const y=Ge(a),v=se(y,!!r),k=o=>{h(o);const l=se(Ge(o),!!r);l!==e&&i(l)},$=Math.round(a.s*100),S=Math.round(a.v*100),T=Math.round(a.h),P=Math.round(a.a*100),z=(c??[]).map(o=>typeof o=="string"?{value:o,label:o.toUpperCase()}:o),L=z.findIndex(o=>{const l=ce(o.value);return!!l&&se(l,!!r)===v}),[R,_]=d.useState(!1),D=o=>{const l=ce(o);return l&&k(Pe(r?l:{...l,a:1},a.h,r,a.s)),!!l};return t.jsxs("div",{className:"ui-clpc__panel",style:{"--ui-clpc-c":Ze(y),"--ui-clpc-solid":Ze({...y,a:1}),"--ui-clpc-hue":`hsl(${T} 100% 50%)`},children:[t.jsx("div",{ref:b,className:"ui-clpc__area",role:"slider",tabIndex:0,dir:"ltr","aria-label":"Saturation and brightness","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":$,"aria-valuetext":`Saturation ${$}%, brightness ${S}%`,...Ve(b,(o,l)=>k({...a,s:o,v:1-l}),!0),onKeyDown:o=>{const l=o.shiftKey?10:1,u={ArrowRight:[l,0],ArrowLeft:[-l,0],ArrowUp:[0,l],ArrowDown:[0,-l],PageUp:[0,10],PageDown:[0,-10],Home:[-100,0],End:[100,0]}[o.key];u&&(o.preventDefault(),k({...a,s:ae($+u[0],0,100)/100,v:ae(S+u[1],0,100)/100}))},children:t.jsx("span",{className:"ui-clpc__thumb",style:{left:`${a.s*100}%`,top:`${(1-a.v)*100}%`}})}),t.jsx("div",{ref:m,className:"ui-clpc__slider ui-clpc__slider--hue",role:"slider",tabIndex:0,dir:"ltr","aria-label":"Hue","aria-orientation":"horizontal","aria-valuemin":0,"aria-valuemax":360,"aria-valuenow":T,"aria-valuetext":`${T}°, ${Ai(T)}`,...Ve(m,o=>k({...a,h:o*360})),onKeyDown:o=>{const l=Et(o,T,360);l!=null&&k({...a,h:l})},children:t.jsx("span",{className:"ui-clpc__knob",style:{"--p":a.h/360,background:`hsl(${T} 100% 50%)`}})}),r&&t.jsx("div",{ref:s,className:"ui-clpc__slider ui-clpc__slider--alpha",role:"slider",tabIndex:0,dir:"ltr","aria-label":"Opacity","aria-orientation":"horizontal","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":P,"aria-valuetext":`${P}%`,...Ve(s,o=>k({...a,a:Math.round(o*100)/100})),onKeyDown:o=>{const l=Et(o,P,100);l!=null&&k({...a,a:l/100})},children:t.jsx("span",{className:"ui-clpc__knob",style:{"--p":a.a}})}),t.jsxs("div",{className:"ui-clpc__fields",children:[t.jsx("span",{className:"ui-clpc__preview","aria-hidden":"true"}),t.jsxs("label",{className:"ui-clpc__hex","data-invalid":R||void 0,children:[t.jsx("span",{className:"ui-clpc__hash","aria-hidden":"true",children:"#"}),t.jsx("input",{className:"ui-clpc__input",value:f??v.slice(1).toUpperCase(),"aria-label":"Hex color","aria-invalid":R||void 0,spellCheck:!1,autoComplete:"off",autoCapitalize:"off",onChange:o=>{const l=o.target.value;n(l),_(!1),Ri.test(l.trim())&&D(l)},onBlur:()=>{f!=null&&D(f),n(null),_(!1)},onKeyDown:o=>{o.key!=="Enter"||f==null||(o.preventDefault(),D(f)?n(null):_(!0))}})]}),r&&t.jsxs("span",{className:"ui-clpc__pct",children:[P,"%"]})]}),z.length>0&&t.jsx("div",{className:"ui-clpc__presets",role:"radiogroup","aria-label":"Presets",children:z.map((o,l)=>t.jsx("button",{type:"button",role:"radio",className:"ui-clpc__preset","aria-checked":l===L,"aria-label":o.label,title:o.label,tabIndex:l===(L>=0?L:0)?0:-1,style:{"--ui-clpc-p":o.value},onClick:()=>{const j=ce(o.value);j&&k(Pe(r?j:{...j,a:1},a.h,r,a.s))},onKeyDown:j=>{const u=getComputedStyle(j.currentTarget).direction==="rtl",w={ArrowRight:u?-1:1,ArrowDown:1,ArrowLeft:u?1:-1,ArrowUp:-1}[j.key],M=j.key==="Home"?0:j.key==="End"?z.length-1:w!=null?(l+w+z.length)%z.length:null;if(M==null)return;j.preventDefault();const O=j.currentTarget.parentElement?.children[M];O?.focus(),O?.click()}},`${o.value}-${l}`))})]})}function Ve(e,i,r=!1){const c=a=>{const h=e.current;if(!h)return;const x=h.getBoundingClientRect(),p=r?0:x.height/2,f=ae((a.clientX-x.left-p)/Math.max(1,x.width-p*2),0,1),n=ae((a.clientY-x.top)/Math.max(1,x.height),0,1);i(f,n)};return{onPointerDown:a=>{a.button===0&&(e.current?.setPointerCapture(a.pointerId),e.current?.focus({preventScroll:!0}),a.preventDefault(),c(a))},onPointerMove:a=>{e.current?.hasPointerCapture(a.pointerId)&&c(a)},onPointerUp:a=>{e.current?.hasPointerCapture(a.pointerId)&&e.current.releasePointerCapture(a.pointerId)}}}function Et(e,i,r){const c=e.shiftKey?10:1,a={ArrowRight:i+c,ArrowUp:i+c,ArrowLeft:i-c,ArrowDown:i-c,PageUp:i+10,PageDown:i-10,Home:0,End:r};return e.key in a?(e.preventDefault(),ae(a[e.key],0,r)):null}function Xe(e,i,r){const[c,a]=d.useState(i),h=e!==void 0;return[h?e:c,p=>{h||a(p),r?.(p)}]}function Ii(e,i,r,c){const x=document.documentElement.clientWidth||window.innerWidth,p=window.innerHeight;e.style.maxHeight="";const f=e.offsetWidth,n=e.offsetHeight,b={bottom:p-i.bottom-6-8,top:i.top-6-8};let m=r;b[m]<n&&b[m==="top"?"bottom":"top"]>b[m]&&(m=m==="top"?"bottom":"top");const s=Math.min(n,Math.max(160,b[m])),y=m==="bottom"?i.bottom+6:i.top-6-s;let v=c,k=v==="start"?i.left:i.right-f;v==="start"&&k+f>x-8&&i.right-f>=8?(v="end",k=i.right-f):v==="end"&&k<8&&i.left+f<=x-8&&(v="start",k=i.left),k=Math.min(Math.max(8,k),x-8-f),n>s&&(e.style.maxHeight=`${s}px`),e.style.top=`${Math.round(y)}px`,e.style.left=`${Math.round(k)}px`,e.dataset.side=m,e.dataset.align=v}const ae=(e,i,r)=>Math.min(r,Math.max(i,e)),Re=e=>Math.round(ae(e,0,255)).toString(16).padStart(2,"0"),Ri=/^(#?([0-9a-f]{6}|[0-9a-f]{8})|rgba?\(.*\))$/i,Pi=/^-?(\d+\.?\d*|\.\d+)%?$/;function ce(e){const i=String(e??"").trim().toLowerCase(),r=/^#?([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/.exec(i)?.[1];if(r){const p=r.length<=4?[...r].map(n=>n+n).join(""):r,f=n=>parseInt(p.slice(n,n+2),16);return{r:f(0),g:f(2),b:f(4),a:p.length===8?f(6)/255:1}}const c=/^rgba?\(([^)]*)\)$/.exec(i)?.[1];if(c==null)return null;const a=c.trim().split(/\s*[,/]\s*|\s+/).filter(Boolean);if(a.length!==3&&a.length!==4||!a.every(p=>Pi.test(p)))return null;const h=p=>ae(Math.round(p.endsWith("%")?parseFloat(p)*2.55:parseFloat(p)),0,255),x=a[3]==null?1:ae(a[3].endsWith("%")?parseFloat(a[3])/100:parseFloat(a[3]),0,1);return{r:h(a[0]),g:h(a[1]),b:h(a[2]),a:x}}const se=(e,i)=>`#${Re(e.r)}${Re(e.g)}${Re(e.b)}${i&&e.a<1?Re(e.a*255):""}`,Ze=e=>`rgb(${Math.round(e.r)} ${Math.round(e.g)} ${Math.round(e.b)} / ${e.a})`;function Ge({h:e,s:i,v:r,a:c}){const a=h=>{const x=(h+e/60)%6;return Math.round((r-r*i*Math.max(0,Math.min(x,4-x,1)))*255)};return{r:a(5),g:a(3),b:a(1),a:c}}function Pe({r:e,g:i,b:r,a:c},a,h,x=0){const p=e/255,f=i/255,n=r/255,b=Math.max(p,f,n),m=b-Math.min(p,f,n);let s=a;return m>0&&(s=b===p?(f-n)/m%6:b===f?(n-p)/m+2:(p-f)/m+4,s=(s*60+360)%360),{h:s,s:b===0?x:m/b,v:b,a:h?c:1}}const Ai=e=>e<15?"red":e<45?"orange":e<70?"yellow":e<165?"green":e<195?"cyan":e<255?"blue":e<290?"purple":e<335?"pink":"red",zt=`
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
`;G("e",Object.freeze(Object.defineProperty({__proto__:null,ColorPicker:Di,ColorPickerPanel:Li},Symbol.toStringTag,{value:"Module"})));const Je="#0190fe";function Oi({value:e,defaultValue:i,onValueChange:r,alpha:c,presets:a,open:h,defaultOpen:x=!1,onOpenChange:p,label:f="Color",showValue:n=!0,size:b="md",side:m="bottom",align:s="start",name:y,className:v,disabled:k,ref:$,onClick:S,...T}){const[P,z]=et(e,i??Je,r),[L,R]=et(h,x,p),_=d.useId(),D=d.useRef(null),o=d.useRef(null),l=d.useRef(null),j=d.useRef(R);j.current=R;const u=d.useRef(!L);L||(u.current=!0);const w=de(P),M=w?le(w,!1).toUpperCase():P,O=w&&c&&w.a<1?`${Math.round(w.a*100)}%`:null,F=N=>!!N&&(!!l.current?.contains(N)||!!D.current?.contains(N));return d.useLayoutEffect(()=>{const N=l.current;if(!L||!N)return;"showPopover"in N&&!N.matches(":popover-open")&&N.showPopover();const I=()=>{o.current&&Fi(N,o.current.getBoundingClientRect(),m,s)};I(),window.addEventListener("resize",I),window.addEventListener("scroll",I,!0);const C=typeof ResizeObserver>"u"?null:new ResizeObserver(I);return C?.observe(N),()=>{window.removeEventListener("resize",I),window.removeEventListener("scroll",I,!0),C?.disconnect(),"hidePopover"in N&&N.isConnected&&N.matches(":popover-open")&&N.hidePopover()}},[L,m,s]),d.useEffect(()=>{const N=l.current;if(!L||!N)return;u.current&&!N.contains(document.activeElement)&&N.querySelector("[role=slider]")?.focus({preventScroll:!0}),u.current=!1;const I=()=>j.current(!1);let C=N.contains(document.activeElement);const V=()=>C=!0,q=E=>C=!!E.relatedTarget&&N.contains(E.relatedTarget);N.addEventListener("focusin",V),N.addEventListener("focusout",q);const Z=E=>{F(E.target)||I()},H=E=>{if(E.key!=="Escape"||E.defaultPrevented)return;E.preventDefault(),E.stopPropagation();const K=F(document.activeElement);I(),K&&o.current?.focus({preventScroll:!0})},X=E=>{const K=E.relatedTarget;F(E.target)&&K&&!F(K)&&I()};return document.addEventListener("pointerdown",Z,!0),window.addEventListener("keydown",H,!0),document.addEventListener("focusout",X),()=>{document.removeEventListener("pointerdown",Z,!0),window.removeEventListener("keydown",H,!0),document.removeEventListener("focusout",X),N.removeEventListener("focusin",V),N.removeEventListener("focusout",q);const E=o.current;C&&window.setTimeout(()=>{const K=document.activeElement;E?.isConnected&&(!K||K===document.body)&&E.focus({preventScroll:!0})})}},[L]),t.jsxs("span",{ref:D,className:["ui-clp",v].filter(Boolean).join(" "),"data-size":b==="sm"?"sm":"md",children:[t.jsx("style",{href:"ui-color-picker",precedence:"default",children:Lt}),t.jsxs("button",{...T,ref:N=>{o.current=N,typeof $=="function"?$(N):$&&($.current=N)},type:"button",className:"ui-clp__trigger","data-bare":!n||void 0,disabled:k,"aria-haspopup":"dialog","aria-expanded":L,"aria-controls":L?`${_}-card`:void 0,onClick:N=>{S?.(N),N.defaultPrevented||R(!L)},children:[t.jsx("span",{className:"ui-clp__swatch",style:{"--ui-clp-c":w?tt(w):P},"aria-hidden":"true"}),t.jsxs("span",{className:n?"ui-clp__value":"ui-clp__sr",children:[t.jsxs("span",{className:"ui-clp__sr",children:[f,": "]}),M,O&&t.jsxs("span",{className:"ui-clp__alpha",children:[" ",O]})]})]}),y&&t.jsx("input",{type:"hidden",name:y,value:w?le(w,!!c):P}),L&&t.jsx("div",{ref:l,id:`${_}-card`,className:"ui-clp__pop",role:"dialog","aria-label":f,popover:"manual","data-side":m,"data-align":s,children:t.jsx(Tt,{value:P,onChange:z,alpha:c,presets:a})})]})}function Bi({value:e,defaultValue:i,onValueChange:r,alpha:c,presets:a,className:h,...x}){const[p,f]=et(e,i??Je,r);return t.jsxs("div",{...x,className:["ui-clp","ui-clp--inline",h].filter(Boolean).join(" "),children:[t.jsx("style",{href:"ui-color-picker",precedence:"default",children:Lt}),t.jsx(Tt,{value:p,onChange:f,alpha:c,presets:a})]})}function Tt({value:e,onChange:i,alpha:r,presets:c}){const[a,h]=d.useState(()=>Oe(de(e)??de(Je),0,r)),[x,p]=d.useState(e),[f,n]=d.useState(null),b=d.useRef(null),m=d.useRef(null),s=d.useRef(null);if(e!==x){p(e);const o=de(e);o&&le(o,!!r)!==le(it(a),!!r)&&h(Oe(o,a.h,r,a.s))}const y=it(a),v=le(y,!!r),k=o=>{h(o);const l=le(it(o),!!r);l!==e&&i(l)},$=Math.round(a.s*100),S=Math.round(a.v*100),T=Math.round(a.h),P=Math.round(a.a*100),z=(c??[]).map(o=>typeof o=="string"?{value:o,label:o.toUpperCase()}:o),L=z.findIndex(o=>{const l=de(o.value);return!!l&&le(l,!!r)===v}),[R,_]=d.useState(!1),D=o=>{const l=de(o);return l&&k(Oe(r?l:{...l,a:1},a.h,r,a.s)),!!l};return t.jsxs("div",{className:"ui-clp__panel",style:{"--ui-clp-c":tt(y),"--ui-clp-solid":tt({...y,a:1}),"--ui-clp-hue":`hsl(${T} 100% 50%)`},children:[t.jsx("div",{ref:b,className:"ui-clp__area",role:"slider",tabIndex:0,dir:"ltr","aria-label":"Saturation and brightness","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":$,"aria-valuetext":`Saturation ${$}%, brightness ${S}%`,...Qe(b,(o,l)=>k({...a,s:o,v:1-l}),!0),onKeyDown:o=>{const l=o.shiftKey?10:1,u={ArrowRight:[l,0],ArrowLeft:[-l,0],ArrowUp:[0,l],ArrowDown:[0,-l],PageUp:[0,10],PageDown:[0,-10],Home:[-100,0],End:[100,0]}[o.key];u&&(o.preventDefault(),k({...a,s:re($+u[0],0,100)/100,v:re(S+u[1],0,100)/100}))},children:t.jsx("span",{className:"ui-clp__thumb",style:{left:`${a.s*100}%`,top:`${(1-a.v)*100}%`}})}),t.jsx("div",{ref:m,className:"ui-clp__slider ui-clp__slider--hue",role:"slider",tabIndex:0,dir:"ltr","aria-label":"Hue","aria-orientation":"horizontal","aria-valuemin":0,"aria-valuemax":360,"aria-valuenow":T,"aria-valuetext":`${T}°, ${Wi(T)}`,...Qe(m,o=>k({...a,h:o*360})),onKeyDown:o=>{const l=Dt(o,T,360);l!=null&&k({...a,h:l})},children:t.jsx("span",{className:"ui-clp__knob",style:{"--p":a.h/360,background:`hsl(${T} 100% 50%)`}})}),r&&t.jsx("div",{ref:s,className:"ui-clp__slider ui-clp__slider--alpha",role:"slider",tabIndex:0,dir:"ltr","aria-label":"Opacity","aria-orientation":"horizontal","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":P,"aria-valuetext":`${P}%`,...Qe(s,o=>k({...a,a:Math.round(o*100)/100})),onKeyDown:o=>{const l=Dt(o,P,100);l!=null&&k({...a,a:l/100})},children:t.jsx("span",{className:"ui-clp__knob",style:{"--p":a.a}})}),t.jsxs("div",{className:"ui-clp__fields",children:[t.jsx("span",{className:"ui-clp__preview","aria-hidden":"true"}),t.jsxs("label",{className:"ui-clp__hex","data-invalid":R||void 0,children:[t.jsx("span",{className:"ui-clp__hash","aria-hidden":"true",children:"#"}),t.jsx("input",{className:"ui-clp__input",value:f??v.slice(1).toUpperCase(),"aria-label":"Hex color","aria-invalid":R||void 0,spellCheck:!1,autoComplete:"off",autoCapitalize:"off",onChange:o=>{const l=o.target.value;n(l),_(!1),Hi.test(l.trim())&&D(l)},onBlur:()=>{f!=null&&D(f),n(null),_(!1)},onKeyDown:o=>{o.key!=="Enter"||f==null||(o.preventDefault(),D(f)?n(null):_(!0))}})]}),r&&t.jsxs("span",{className:"ui-clp__pct",children:[P,"%"]})]}),z.length>0&&t.jsx("div",{className:"ui-clp__presets",role:"radiogroup","aria-label":"Presets",children:z.map((o,l)=>t.jsx("button",{type:"button",role:"radio",className:"ui-clp__preset","aria-checked":l===L,"aria-label":o.label,title:o.label,tabIndex:l===(L>=0?L:0)?0:-1,style:{"--ui-clp-p":o.value},onClick:()=>{const j=de(o.value);j&&k(Oe(r?j:{...j,a:1},a.h,r,a.s))},onKeyDown:j=>{const u=getComputedStyle(j.currentTarget).direction==="rtl",w={ArrowRight:u?-1:1,ArrowDown:1,ArrowLeft:u?1:-1,ArrowUp:-1}[j.key],M=j.key==="Home"?0:j.key==="End"?z.length-1:w!=null?(l+w+z.length)%z.length:null;if(M==null)return;j.preventDefault();const O=j.currentTarget.parentElement?.children[M];O?.focus(),O?.click()}},`${o.value}-${l}`))})]})}function Qe(e,i,r=!1){const c=a=>{const h=e.current;if(!h)return;const x=h.getBoundingClientRect(),p=r?0:x.height/2,f=re((a.clientX-x.left-p)/Math.max(1,x.width-p*2),0,1),n=re((a.clientY-x.top)/Math.max(1,x.height),0,1);i(f,n)};return{onPointerDown:a=>{a.button===0&&(e.current?.setPointerCapture(a.pointerId),e.current?.focus({preventScroll:!0}),a.preventDefault(),c(a))},onPointerMove:a=>{e.current?.hasPointerCapture(a.pointerId)&&c(a)},onPointerUp:a=>{e.current?.hasPointerCapture(a.pointerId)&&e.current.releasePointerCapture(a.pointerId)}}}function Dt(e,i,r){const c=e.shiftKey?10:1,a={ArrowRight:i+c,ArrowUp:i+c,ArrowLeft:i-c,ArrowDown:i-c,PageUp:i+10,PageDown:i-10,Home:0,End:r};return e.key in a?(e.preventDefault(),re(a[e.key],0,r)):null}function et(e,i,r){const[c,a]=d.useState(i),h=e!==void 0;return[h?e:c,p=>{h||a(p),r?.(p)}]}function Fi(e,i,r,c){const x=document.documentElement.clientWidth||window.innerWidth,p=window.innerHeight;e.style.maxHeight="";const f=e.offsetWidth,n=e.offsetHeight,b={bottom:p-i.bottom-6-8,top:i.top-6-8};let m=r;b[m]<n&&b[m==="top"?"bottom":"top"]>b[m]&&(m=m==="top"?"bottom":"top");const s=Math.min(n,Math.max(160,b[m])),y=m==="bottom"?i.bottom+6:i.top-6-s;let v=c,k=v==="start"?i.left:i.right-f;v==="start"&&k+f>x-8&&i.right-f>=8?(v="end",k=i.right-f):v==="end"&&k<8&&i.left+f<=x-8&&(v="start",k=i.left),k=Math.min(Math.max(8,k),x-8-f),n>s&&(e.style.maxHeight=`${s}px`),e.style.top=`${Math.round(y)}px`,e.style.left=`${Math.round(k)}px`,e.dataset.side=m,e.dataset.align=v}const re=(e,i,r)=>Math.min(r,Math.max(i,e)),Ae=e=>Math.round(re(e,0,255)).toString(16).padStart(2,"0"),Hi=/^(#?([0-9a-f]{6}|[0-9a-f]{8})|rgba?\(.*\))$/i,Ui=/^-?(\d+\.?\d*|\.\d+)%?$/;function de(e){const i=String(e??"").trim().toLowerCase(),r=/^#?([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/.exec(i)?.[1];if(r){const p=r.length<=4?[...r].map(n=>n+n).join(""):r,f=n=>parseInt(p.slice(n,n+2),16);return{r:f(0),g:f(2),b:f(4),a:p.length===8?f(6)/255:1}}const c=/^rgba?\(([^)]*)\)$/.exec(i)?.[1];if(c==null)return null;const a=c.trim().split(/\s*[,/]\s*|\s+/).filter(Boolean);if(a.length!==3&&a.length!==4||!a.every(p=>Ui.test(p)))return null;const h=p=>re(Math.round(p.endsWith("%")?parseFloat(p)*2.55:parseFloat(p)),0,255),x=a[3]==null?1:re(a[3].endsWith("%")?parseFloat(a[3])/100:parseFloat(a[3]),0,1);return{r:h(a[0]),g:h(a[1]),b:h(a[2]),a:x}}const le=(e,i)=>`#${Ae(e.r)}${Ae(e.g)}${Ae(e.b)}${i&&e.a<1?Ae(e.a*255):""}`,tt=e=>`rgb(${Math.round(e.r)} ${Math.round(e.g)} ${Math.round(e.b)} / ${e.a})`;function it({h:e,s:i,v:r,a:c}){const a=h=>{const x=(h+e/60)%6;return Math.round((r-r*i*Math.max(0,Math.min(x,4-x,1)))*255)};return{r:a(5),g:a(3),b:a(1),a:c}}function Oe({r:e,g:i,b:r,a:c},a,h,x=0){const p=e/255,f=i/255,n=r/255,b=Math.max(p,f,n),m=b-Math.min(p,f,n);let s=a;return m>0&&(s=b===p?(f-n)/m%6:b===f?(n-p)/m+2:(p-f)/m+4,s=(s*60+360)%360),{h:s,s:b===0?x:m/b,v:b,a:h?c:1}}const Wi=e=>e<15?"red":e<45?"orange":e<70?"yellow":e<165?"green":e<195?"cyan":e<255?"blue":e<290?"purple":e<335?"pink":"red",Lt=`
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
`;G("f",Object.freeze(Object.defineProperty({__proto__:null,ColorPicker:Oi,ColorPickerPanel:Bi},Symbol.toStringTag,{value:"Module"})));function Yi(e,i){const r=Math.max(0,Math.round((i-e)/1e3));if(r<45)return"just now";const c=Math.round(r/60);if(c<60)return`${c}min ago`;const a=Math.round(c/60);if(a<24)return`${a}h ago`;const h=Math.round(a/24);return h<30?`${h}d ago`:h<365?`${Math.round(h/30)}mo ago`:`${Math.round(h/365)}y ago`}const Ki=new Intl.NumberFormat("en"),qi=e=>e.split(/\s+/).map(i=>Array.from(i).find(r=>/[\p{L}\p{N}]/u.test(r))).filter(Boolean).slice(0,2).join("").toUpperCase();function Vi({title:e="Comment",messages:i,currentUser:r,assistant:c,onReply:a,onClose:h,className:x}){const[p,f]=d.useState(i),[n]=d.useState(()=>new Set(i.filter(_=>_.author.assistant).map(_=>_.id))),[b,m]=d.useState(new Set),[s,y]=d.useState(""),[v,k]=d.useState(!1),[$,S]=d.useState(()=>Date.now()),T=d.useRef(null),P=Zi(T);d.useEffect(()=>{const _=window.setInterval(()=>S(Date.now()),3e4);return()=>window.clearInterval(_)},[]),d.useEffect(()=>{T.current?.scrollTo({top:T.current.scrollHeight,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})},[p.length,v]);const z=async()=>{const _=s.trim();if(!_||v)return;y(""),S(Date.now()),L(!0),f(o=>[...o,{id:`m-${Date.now()}`,author:r,createdAt:Date.now(),text:_}]);const D=a?.(_);if(D){k(!0);try{const o=await D;o&&f(l=>[...l,{...o,createdAt:Date.now()}])}finally{k(!1),S(Date.now())}}},L=_=>{const D=T.current;D&&(D.style.maxHeight=_?`${D.offsetHeight}px`:"")},R=_=>{L(!1),m(D=>{const o=new Set(D);return o.has(_)?o.delete(_):o.add(_),o})};return t.jsxs(t.Fragment,{children:[t.jsx("style",{href:"ui-comment-thread-clean",precedence:"default",children:Gi}),t.jsxs("section",{className:["ui-ctc",x].filter(Boolean).join(" "),"aria-label":e,children:[t.jsxs("header",{className:"ui-ctc__head",children:[t.jsx("h3",{className:"ui-ctc__title",title:e,dir:"auto",children:e}),t.jsxs("span",{className:"ui-ctc__count",children:[Ki.format(p.length)," ",p.length===1?"message":"messages"]}),h&&t.jsx("button",{type:"button",className:"ui-ctc__icon-btn","aria-label":"Close comment",onClick:h,children:t.jsx(Rt,{d:"m4.5 4.5 7 7M11.5 4.5l-7 7"})})]}),t.jsx("div",{className:"ui-ctc__morph",ref:P,children:t.jsxs("div",{className:"ui-ctc__scroll",ref:T,"aria-live":"polite",children:[p.map(_=>{const D=b.has(_.id),o=/^\/edit\b/i.test(_.text.trim());return t.jsxs("article",{className:"ui-ctc__msg","data-delayed":n.has(_.id)||void 0,children:[t.jsxs("div",{className:"ui-ctc__meta",children:[t.jsx(It,{author:_.author}),t.jsx("span",{className:"ui-ctc__name",title:_.author.name,dir:"auto",children:_.author.name}),t.jsx("time",{className:"ui-ctc__time",dateTime:new Date(_.createdAt).toISOString(),children:Yi(+_.createdAt,$)})]}),_.text&&t.jsx("p",{className:"ui-ctc__text",dir:"auto",children:o?t.jsxs(t.Fragment,{children:[t.jsx("span",{className:"ui-ctc__command",children:"/edit"})," ",_.text.trim().replace(/^\/edit\s*/i,"")]}):_.text}),_.status&&t.jsxs("div",{className:"ui-ctc__status",children:[t.jsxs("button",{type:"button",className:"ui-ctc__status-btn","aria-expanded":D,disabled:!_.details?.length,onClick:()=>R(_.id),children:[t.jsx("svg",{viewBox:"0 0 16 16",className:"ui-ctc__check","aria-hidden":"true",children:t.jsx("path",{d:"M1.5 8a6.5 6.5 0 1 1 13 0 6.5 6.5 0 0 1-13 0Zm8.9-1.2a.5.5 0 0 0-.8-.6L7.44 9.23 6.35 8.15a.5.5 0 1 0-.7.7l1.5 1.5a.5.5 0 0 0 .76-.06l2.5-3.5Z"})}),t.jsx("span",{className:"ui-ctc__status-text",title:_.status,dir:"auto",children:_.status}),!!_.details?.length&&t.jsx("span",{className:"ui-ctc__chevron",children:t.jsx(Rt,{d:"m5 6.5 3 3 3-3"})})]}),!!_.details?.length&&t.jsx("div",{className:"ui-ctc__details","data-open":D||void 0,inert:!D,children:t.jsx("ul",{children:_.details.map((l,j)=>t.jsx("li",{dir:"auto",style:{"--i":j},children:l},j))})})]})]},_.id)}),v&&c&&t.jsxs("article",{className:"ui-ctc__msg","aria-label":`${c.name} is thinking`,children:[t.jsxs("div",{className:"ui-ctc__meta",children:[t.jsx(It,{author:c}),t.jsx("span",{className:"ui-ctc__name",children:c.name})]}),t.jsx("p",{className:"ui-ctc__text",children:t.jsx("span",{className:"ui-ctc__thinking","data-text":"Thinking…",children:"Thinking…"})})]})]})}),t.jsxs("form",{className:"ui-ctc__composer",onSubmit:_=>{_.preventDefault(),z()},children:[t.jsx("input",{className:"ui-ctc__input",value:s,onChange:_=>y(_.target.value),placeholder:c?`Reply, or ask @${c.name}…`:"Add comment…","aria-label":"Reply"}),t.jsx("button",{type:"submit",className:"ui-ctc__send","aria-label":"Send reply",disabled:!s.trim()||v,children:t.jsx("svg",{viewBox:"0 0 16 16","aria-hidden":"true",children:t.jsx("path",{d:"M8 12.5v-9M4.25 7.25 8 3.5l3.75 3.75"})})})]})]})]})}function It({author:e}){const[i,r]=d.useState(!1);return e.avatar&&typeof e.avatar!="string"?t.jsx("span",{className:"ui-ctc__avatar",children:e.avatar}):typeof e.avatar=="string"&&!i?t.jsx("img",{className:"ui-ctc__avatar",src:e.avatar,alt:"",width:20,height:20,loading:"lazy",onError:()=>r(!0)}):t.jsx("span",{className:"ui-ctc__avatar ui-ctc__avatar--initials","aria-hidden":"true",children:qi(e.name)})}function Xi(){const e=d.useId();return t.jsxs("svg",{viewBox:"0 0 24 24",width:"24",height:"24","aria-hidden":"true",children:[t.jsx("defs",{children:t.jsxs("linearGradient",{id:`${e}-fill`,x1:"3",y1:"3",x2:"21",y2:"21",gradientUnits:"userSpaceOnUse",children:[t.jsx("stop",{offset:"0",stopColor:"#5b9dff"}),t.jsx("stop",{offset:"0.5",stopColor:"#2f6bff"}),t.jsx("stop",{offset:"1",stopColor:"#8b5cf6"})]})}),t.jsx("circle",{cx:"12",cy:"12",r:"12",fill:`url(#${e}-fill)`})]})}const Rt=({d:e})=>t.jsx("svg",{viewBox:"0 0 16 16",className:"ui-ctc__glyph","aria-hidden":"true",children:t.jsx("path",{d:e})});function Zi(e){const i=d.useRef(null);return d.useLayoutEffect(()=>{const r=i.current,c=e.current;if(!r||!c)return;const a=()=>{r.style.height=`${c.offsetHeight}px`};a();const h=new ResizeObserver(a);h.observe(c);const x=requestAnimationFrame(()=>r.setAttribute("data-smooth",""));return()=>{h.disconnect(),cancelAnimationFrame(x)}},[e]),i}const Gi=`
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
`;G("g",Object.freeze(Object.defineProperty({__proto__:null,AssistantMark:Xi,CommentThread:Vi},Symbol.toStringTag,{value:"Module"})));function Ji(e,i){const r=Math.max(0,Math.round((i-e)/1e3));if(r<45)return"just now";const c=Math.round(r/60);if(c<60)return`${c}min ago`;const a=Math.round(c/60);if(a<24)return`${a}h ago`;const h=Math.round(a/24);return h<30?`${h}d ago`:h<365?`${Math.round(h/30)}mo ago`:`${Math.round(h/365)}y ago`}const Qi=new Intl.NumberFormat("en"),ea=e=>e.split(/\s+/).map(i=>Array.from(i).find(r=>/[\p{L}\p{N}]/u.test(r))).filter(Boolean).slice(0,2).join("").toUpperCase();function ta({title:e="Comment",messages:i,currentUser:r,assistant:c,onReply:a,onClose:h,className:x}){const[p,f]=d.useState(i),[n]=d.useState(()=>new Set(i.filter(_=>_.author.assistant).map(_=>_.id))),[b,m]=d.useState(new Set),[s,y]=d.useState(""),[v,k]=d.useState(!1),[$,S]=d.useState(()=>Date.now()),T=d.useRef(null),P=aa(T);d.useEffect(()=>{const _=window.setInterval(()=>S(Date.now()),3e4);return()=>window.clearInterval(_)},[]),d.useEffect(()=>{T.current?.scrollTo({top:T.current.scrollHeight,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})},[p.length,v]);const z=async()=>{const _=s.trim();if(!_||v)return;y(""),S(Date.now()),L(!0),f(o=>[...o,{id:`m-${Date.now()}`,author:r,createdAt:Date.now(),text:_}]);const D=a?.(_);if(D){k(!0);try{const o=await D;o&&f(l=>[...l,{...o,createdAt:Date.now()}])}finally{k(!1),S(Date.now())}}},L=_=>{const D=T.current;D&&(D.style.maxHeight=_?`${D.offsetHeight}px`:"")},R=_=>{L(!1),m(D=>{const o=new Set(D);return o.has(_)?o.delete(_):o.add(_),o})};return t.jsxs(t.Fragment,{children:[t.jsx("style",{href:"ui-comment-thread",precedence:"default",children:ra}),t.jsxs("section",{className:["ui-ct",x].filter(Boolean).join(" "),"aria-label":e,children:[t.jsxs("header",{className:"ui-ct__head",children:[t.jsx("h3",{className:"ui-ct__title",title:e,dir:"auto",children:e}),t.jsxs("span",{className:"ui-ct__count",children:[Qi.format(p.length)," ",p.length===1?"message":"messages"]}),h&&t.jsx("button",{type:"button",className:"ui-ct__icon-btn","aria-label":"Close comment",onClick:h,children:t.jsx(Be,{d:"m4 4 8 8M12 4l-8 8"})})]}),t.jsx("div",{className:"ui-ct__card ui-ct__morph",ref:P,children:t.jsxs("div",{className:"ui-ct__scroll",ref:T,"aria-live":"polite",children:[p.map(_=>{const D=b.has(_.id),o=/^\/edit\b/i.test(_.text.trim());return t.jsxs("article",{className:"ui-ct__msg","data-delayed":n.has(_.id)||void 0,children:[t.jsxs("div",{className:"ui-ct__meta",children:[t.jsx(Pt,{author:_.author}),t.jsx("span",{className:"ui-ct__name",title:_.author.name,dir:"auto",children:_.author.name}),t.jsx("time",{className:"ui-ct__time",dateTime:new Date(_.createdAt).toISOString(),children:Ji(+_.createdAt,$)})]}),_.text&&t.jsx("p",{className:"ui-ct__text",dir:"auto",children:o?t.jsxs(t.Fragment,{children:[t.jsx("span",{className:"ui-ct__command",children:"/Edit"})," ",_.text.trim().replace(/^\/edit\s*/i,"")]}):_.text}),_.status&&t.jsxs("div",{className:"ui-ct__status",children:[t.jsxs("button",{type:"button",className:"ui-ct__status-btn","aria-expanded":D,disabled:!_.details?.length,onClick:()=>R(_.id),children:[t.jsx("span",{className:"ui-ct__check",children:t.jsx(Be,{d:"m4 8.3 2.6 2.6L12 5.4",size:12})}),t.jsx("span",{className:"ui-ct__status-text",title:_.status,dir:"auto",children:_.status}),!!_.details?.length&&t.jsx("span",{className:"ui-ct__chevron",children:t.jsx(Be,{d:"m4.5 6.25 3.5 3.5 3.5-3.5",size:14})})]}),!!_.details?.length&&t.jsx("div",{className:"ui-ct__details","data-open":D||void 0,inert:!D,children:t.jsx("ul",{children:_.details.map((l,j)=>t.jsx("li",{dir:"auto",style:{"--i":j},children:l},j))})})]})]},_.id)}),v&&c&&t.jsxs("article",{className:"ui-ct__msg","aria-label":`${c.name} is thinking`,children:[t.jsxs("div",{className:"ui-ct__meta",children:[t.jsx(Pt,{author:c}),t.jsx("span",{className:"ui-ct__name",children:c.name})]}),t.jsx("p",{className:"ui-ct__thinking",children:"Thinking…"})]})]})}),t.jsxs("form",{className:"ui-ct__composer",onSubmit:_=>{_.preventDefault(),z()},children:[t.jsx("input",{className:"ui-ct__input",value:s,onChange:_=>y(_.target.value),placeholder:c?`Reply, or ask @${c.name}…`:"Add comment…","aria-label":"Reply"}),t.jsx("button",{type:"submit",className:"ui-ct__send","aria-label":"Send reply",disabled:!s.trim()||v,children:t.jsx(Be,{d:"M8 13V3M3.5 7.5 8 3l4.5 4.5",size:14})})]})]})]})}function Pt({author:e}){const[i,r]=d.useState(!1);return e.avatar&&typeof e.avatar!="string"?t.jsx("span",{className:"ui-ct__avatar",children:e.avatar}):typeof e.avatar=="string"&&!i?t.jsx("img",{className:"ui-ct__avatar",src:e.avatar,alt:"",width:24,height:24,loading:"lazy",onError:()=>r(!0)}):t.jsx("span",{className:"ui-ct__avatar ui-ct__avatar--initials","aria-hidden":"true",children:ea(e.name)})}function ia(){const e=d.useId();return t.jsxs("svg",{viewBox:"0 0 24 24",width:"24",height:"24","aria-hidden":"true",children:[t.jsx("defs",{children:t.jsxs("linearGradient",{id:`${e}-fill`,x1:"3",y1:"3",x2:"21",y2:"21",gradientUnits:"userSpaceOnUse",children:[t.jsx("stop",{offset:"0",stopColor:"#5b9dff"}),t.jsx("stop",{offset:"0.5",stopColor:"#2f6bff"}),t.jsx("stop",{offset:"1",stopColor:"#8b5cf6"})]})}),t.jsx("circle",{cx:"12",cy:"12",r:"12",fill:`url(#${e}-fill)`})]})}const Be=({d:e,size:i=16})=>t.jsx("svg",{viewBox:"0 0 16 16",width:i,height:i,fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:t.jsx("path",{d:e})});function aa(e){const i=d.useRef(null);return d.useLayoutEffect(()=>{const r=i.current,c=e.current;if(!r||!c)return;const a=()=>{r.style.height=`${c.offsetHeight}px`};a();const h=new ResizeObserver(a);h.observe(c);const x=requestAnimationFrame(()=>r.setAttribute("data-smooth",""));return()=>{h.disconnect(),cancelAnimationFrame(x)}},[e]),i}const ra=`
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
`;G("h",Object.freeze(Object.defineProperty({__proto__:null,AssistantMark:ia,CommentThread:ta},Symbol.toStringTag,{value:"Module"})));const oa=500,na=10,ca=e=>e.key==="ContextMenu"||e.shiftKey&&e.key==="F10",sa='button, [href], input, select, textarea, summary, [tabindex]:not([tabindex="-1"])',at=e=>!!e?.closest('input, textarea, select, [contenteditable=""], [contenteditable="true"]');function da({children:e,items:i,title:r,"aria-label":c="Actions",disabled:a,onOpenChange:h,width:x,menuClassName:p}){const f=d.useId(),n=d.useRef(null),[b,m]=d.useState(null),s=d.useRef(0),y=d.useRef(0),v=d.useRef(null),k=d.useRef(h);k.current=h;const $=o=>{const l=typeof i=="function"?i(o):i;return Array.isArray(l)?l.filter(Boolean):[]},S=(o,l,j,u)=>{if(a||!$(j).length)return!1;const w=document.activeElement?.shadowRoot?.activeElement??document.activeElement,M=n.current,O=j.closest(sa),F=w&&M?.contains(w)?w:O&&M?.contains(O)?O:M&&M.tabIndex>=0?M:null;return m({x:o,y:l,target:j,back:F,keyboard:u,n:++s.current}),k.current?.(!0,j),!0},T=o=>{const l=b?.back??null;o==="now"&&l?.focus({preventScroll:!0}),m(null),k.current?.(!1,null),o===!0&&pa(l)};d.useEffect(()=>()=>window.clearTimeout(v.current?.timer),[]);const P=()=>{window.clearTimeout(v.current?.timer),v.current=null};if(!d.isValidElement(e))return t.jsx(t.Fragment,{children:e});const z=e.props,L=(o,l)=>z[o]?.(l),R=(o,l)=>j=>{L(o,j),j.defaultPrevented||l(j)},_=d.cloneElement(e,{ref:o=>{n.current=o;const l=z.ref;typeof l=="function"?l(o):l&&(l.current=o)},style:a?z.style:{WebkitTouchCallout:"none",...z.style},onContextMenu:R("onContextMenu",o=>{if(Date.now()-y.current<600)return o.preventDefault();const l=o.target;if(a||at(l))return;const j=!!v.current;P(),S(o.clientX,o.clientY,l,!1)&&(o.preventDefault(),j&&(y.current=Date.now()))}),onKeyDown:R("onKeyDown",o=>{if(!ca(o)||a)return;const l=o.target;if(at(l))return;const j=l.getBoundingClientRect(),w=getComputedStyle(l).direction==="rtl"?j.right-Math.min(12,j.width/2):j.left+Math.min(12,j.width/2);S(w,j.top+Math.min(j.height,26),l,!0)&&(o.preventDefault(),y.current=Date.now())}),onPointerDown:R("onPointerDown",o=>{if(P(),o.pointerType!=="touch"||a||at(o.target))return;const l=o.target,{clientX:j,clientY:u}=o;v.current={x:j,y:u,timer:window.setTimeout(()=>{v.current=null,S(j,u,l,!1)&&(y.current=Date.now())},oa)}}),onPointerMove:R("onPointerMove",o=>{const l=v.current;l&&Math.hypot(o.clientX-l.x,o.clientY-l.y)>na&&P()}),onPointerUp:R("onPointerUp",P),onPointerCancel:R("onPointerCancel",P),onClickCapture:o=>{Date.now()-y.current<600&&(o.preventDefault(),o.stopPropagation()),L("onClickCapture",o)}}),D=b?$(b.target):[];return t.jsxs(t.Fragment,{children:[t.jsx("style",{href:"ui-context-menu-clean",precedence:"default",children:ma}),_,b&&D.length>0&&t.jsx(la,{id:`${f}-menu`,at:b,items:D,title:r,label:c,width:x,className:p,onClose:T},b.n)]})}function la({id:e,at:i,items:r,title:c,label:a,width:h,className:x,onClose:p}){const f=d.useRef(null),n=d.useRef(p);n.current=p;const b=`${e}-title`;d.useLayoutEffect(()=>{const s=f.current;if(!s)return;Ot(s);const y=getComputedStyle(i.target).direction==="rtl",v=()=>Ft(s,new DOMRect(i.x,i.y,0,0),"bottom",y?"end":"start",0);v();const k=typeof ResizeObserver>"u"?null:new ResizeObserver(v);return k?.observe(s),()=>{k?.disconnect(),Bt(s)}},[]),d.useEffect(()=>{const s=f.current?.querySelector(":scope > .ui-ctxc__list");if(s){if(!i.keyboard)return s.focus({preventScroll:!0});me(ye(s)[0]??s)}},[]),d.useEffect(()=>{const s=$=>$ instanceof Node&&!!f.current?.contains($),y=$=>!s($.composedPath()[0])&&n.current(!1),v=$=>{const S=$.target;s(S)||(S===document||S instanceof Node&&S.contains(i.target))&&n.current(!1)},k=()=>n.current(!1);return document.addEventListener("pointerdown",y,!0),window.addEventListener("scroll",v,!0),window.addEventListener("resize",k),window.addEventListener("blur",k),()=>{document.removeEventListener("pointerdown",y,!0),window.removeEventListener("scroll",v,!0),window.removeEventListener("resize",k),window.removeEventListener("blur",k)}},[]);const m=s=>s.stopPropagation();return t.jsxs("div",{ref:f,className:["ui-ctxc","ui-ctxc__panel",x].filter(Boolean).join(" "),popover:"manual",style:h!=null?{width:h,maxWidth:"calc(100vw - 16px)"}:void 0,onClick:m,onDoubleClick:m,onPointerDown:m,onMouseDown:m,onContextMenu:s=>{s.preventDefault(),s.stopPropagation()},children:[c&&t.jsx("span",{className:"ui-ctxc__title",id:b,children:c}),t.jsx(At,{id:e,items:r,labelledBy:c?b:void 0,label:c?void 0:a,onPick:()=>p(!0),onClose:p})]})}function At({id:e,items:i,empty:r,labelledBy:c,label:a,onPick:h,onClose:x,onBack:p}){const f=d.useId(),n=d.useRef(null),[b,m]=d.useState(null),[s,y]=d.useState(null),v=d.useRef(0),k=d.useRef(null),$=d.useRef({text:"",at:0});d.useEffect(()=>()=>window.clearTimeout(v.current),[]);const S=()=>{window.clearTimeout(v.current),k.current=null},T=(u,w,M)=>{window.clearTimeout(v.current),k.current=M,v.current=window.setTimeout(()=>{k.current=null,u()},w)},P=u=>n.current?.querySelector(`:scope > [data-index="${u}"]`)??null,z=(u,w)=>{S(),y(M=>M?.index===u?w?{index:u,focus:w}:M:{index:u,focus:w}),w&&s?.index===u&&me(ye(document.getElementById(`${f}-sub`)?.querySelector(".ui-ctxc__list")??null)[0])},L=()=>{const u=s?.index;y(null),u!=null&&me(P(u))},R=(u,w)=>{const M=i[u];if(!(!M||M.disabled)){if(M.submenu){!w&&s?.index===u&&!s.focus?y(null):z(u,w);return}M.onSelect?.(),M.keepOpen||h()}},_=u=>{const w=Date.now();$.current.text=w-$.current.at>700?u:$.current.text+u,$.current.at=w;const M=$.current.text.toLowerCase(),O=ye(n.current),F=O.indexOf(document.activeElement?.shadowRoot?.activeElement??document.activeElement),N=M.length===1?F+1:Math.max(F,0);for(let I=0;I<O.length;I++){const C=O[(N+I)%O.length];if((i[Number(C.dataset.index)]?.label??"").toLowerCase().startsWith(M))return me(C)}},D=u=>{const w=ye(n.current),M=w.indexOf(document.activeElement?.shadowRoot?.activeElement??document.activeElement),O=M>=0?Number(w[M].dataset.index):-1,F=O>=0?i[O]:void 0,N=()=>{u.preventDefault(),u.stopPropagation()},I=C=>{N(),s&&y(null),w.length&&me(w[(C+w.length)%w.length])};switch(u.key){case"ArrowDown":return I(M+1);case"ArrowUp":return I(M<0?-1:M-1);case"Home":case"PageUp":return I(0);case"End":case"PageDown":return I(-1);case"ArrowRight":F?.submenu&&(N(),z(O,!0));return;case"ArrowLeft":p&&(N(),p());return;case"Escape":return N(),p?p():x("now");case"Enter":case" ":return N(),u.key===" "&&Date.now()-$.current.at<700?_(" "):R(O,!0);case"Tab":return x("now");default:u.key.length===1&&!u.metaKey&&!u.ctrlKey&&!u.altKey&&(N(),_(u.key))}},o=u=>{const w=u.target;if(w===n.current||w.parentElement!==n.current)return m(null);m({top:w.offsetTop,height:w.offsetHeight,danger:w.hasAttribute("data-danger")})},l=u=>{const w=u.relatedTarget;(!w||w.parentElement!==n.current)&&m(null)},j=s?i[s.index]?.submenu:void 0;return t.jsxs(t.Fragment,{children:[t.jsxs("div",{ref:n,id:e,className:"ui-ctxc__list",role:"menu","aria-orientation":"vertical","aria-labelledby":c,"aria-label":a,tabIndex:-1,onKeyDown:D,onFocus:o,onBlur:l,onPointerLeave:()=>{S(),n.current?.contains(document.activeElement?.shadowRoot?.activeElement??document.activeElement)&&(document.activeElement?.shadowRoot?.activeElement??document.activeElement)!==n.current&&n.current?.focus({preventScroll:!0})},children:[b&&t.jsx("span",{className:"ui-ctxc__glow","aria-hidden":"true","data-danger":b.danger||void 0,style:{transform:`translateY(${b.top}px)`,height:b.height}}),i.length===0&&t.jsx("span",{className:"ui-ctxc__empty",children:r}),i.map((u,w)=>{const M=u.checked!==void 0&&!u.submenu,O=M?u.type==="checkbox"?"menuitemcheckbox":"menuitemradio":"menuitem",F=s?.index===w;return t.jsxs(d.Fragment,{children:[u.divider&&w>0&&t.jsx("span",{className:"ui-ctxc__sep",role:"separator"}),t.jsxs("div",{className:"ui-ctxc__item",role:O,tabIndex:-1,"data-index":w,"aria-checked":M?!!u.checked:void 0,"aria-disabled":u.disabled||void 0,"aria-haspopup":u.submenu?"menu":void 0,"aria-expanded":u.submenu?F:void 0,"aria-controls":u.submenu&&F?`${f}-sub-list`:void 0,"data-danger":u.danger||void 0,"data-rich":u.description?"":void 0,"data-open":F||void 0,onPointerDown:N=>N.preventDefault(),onPointerMove:N=>{const I=N.currentTarget;if(u.disabled){(document.activeElement?.shadowRoot?.activeElement??document.activeElement)!==n.current&&n.current?.focus({preventScroll:!0});return}(document.activeElement?.shadowRoot?.activeElement??document.activeElement)!==I&&I.focus({preventScroll:!0}),u.submenu?F?S():k.current!==w&&T(()=>z(w,!1),90,w):s?k.current!==-1&&T(()=>y(null),220,-1):S()},onClick:N=>R(w,N.detail===0),children:[(u.logo||u.icon)&&t.jsx("span",{className:"ui-ctxc__icon","data-logo":u.logo?"":void 0,"aria-hidden":"true",children:u.logo??t.jsx(fa,{icon:u.icon})}),t.jsxs("span",{className:"ui-ctxc__label",children:[t.jsx("span",{className:"ui-ctxc__text",title:u.label,children:u.label}),u.description&&t.jsx("span",{className:"ui-ctxc__desc",title:u.description,children:u.description})]}),u.shortcut&&t.jsx("kbd",{className:"ui-ctxc__kbd",children:u.shortcut}),u.submenu&&t.jsx("span",{className:"ui-ctxc__more","aria-hidden":"true",children:t.jsx(ga,{})}),M&&t.jsx("span",{className:"ui-ctxc__check","aria-hidden":"true",children:u.checked&&t.jsx(xa,{})})]})]},`${w}-${u.label}`)})]}),s&&j&&t.jsx(ua,{id:`${f}-sub`,listId:`${f}-sub-list`,row:()=>P(s.index),items:j,focus:s.focus,label:i[s.index]?.label,onEnter:()=>S(),onBack:L,onPick:h,onClose:x})]})}function ua({id:e,listId:i,row:r,items:c,focus:a,label:h,onEnter:x,onBack:p,onPick:f,onClose:n}){const b=d.useRef(null);return d.useLayoutEffect(()=>{const m=b.current;if(!m)return;Ot(m);const s=()=>{const y=r()?.getBoundingClientRect();y&&Ft(m,new DOMRect(y.left-4,y.top-4,y.width+8,y.height+8),"right","start",4)};return s(),window.addEventListener("resize",s),window.addEventListener("scroll",s,!0),()=>{window.removeEventListener("resize",s),window.removeEventListener("scroll",s,!0),Bt(m)}},[]),d.useEffect(()=>{a&&me(ye(b.current?.querySelector(".ui-ctxc__list")??null)[0])},[a]),t.jsx("div",{ref:b,id:e,className:"ui-ctxc__panel","data-sub":"",popover:"manual",onPointerEnter:x,children:t.jsx(At,{id:i,items:c,label:h,onPick:f,onClose:n,onBack:p})})}const ye=e=>e?[...e.querySelectorAll(':scope > [role^="menuitem"]:not([aria-disabled="true"])')]:[];function me(e){e&&(e.focus({preventScroll:!0}),e.scrollIntoView?.({block:"nearest"}))}const pa=e=>window.setTimeout(()=>{const i=document.activeElement?.shadowRoot?.activeElement??document.activeElement;e?.isConnected&&(!i||i===document.body)&&e.focus({preventScroll:!0})});function Ot(e){"showPopover"in e&&!e.matches(":popover-open")&&e.showPopover()}function Bt(e){"hidePopover"in e&&e.isConnected&&e.matches(":popover-open")&&e.hidePopover()}function Ft(e,i,r,c,a){const x=document.documentElement.clientWidth||window.innerWidth,p=window.innerHeight;e.style.maxHeight="";const f=e.offsetWidth,n=e.offsetHeight,b={bottom:p-i.bottom-a-8,top:i.top-a-8,right:x-i.right-a-8,left:i.left-a-8},m={top:"bottom",bottom:"top",left:"right",right:"left"};let s=r,y=c,v,k;const $=s==="top"||s==="bottom";if(b[s]<($?n:f)&&b[m[s]]>b[s]&&(s=m[s]),!$&&b[s]<f)s="bottom",v=i.bottom-2,k=Math.min(Math.max(8,i.left+16),x-8-f),e.style.maxHeight=`${Math.max(120,p-v-8)}px`;else if(s==="top"||s==="bottom"){const S=Math.min(n,Math.max(120,b[s]));v=s==="bottom"?i.bottom+a:i.top-a-S,k=y==="start"?i.left:i.right-f,y==="start"&&k+f>x-8&&i.right-f>=8?(y="end",k=i.right-f):y==="end"&&k<8&&i.left+f<=x-8&&(y="start",k=i.left),k=Math.min(Math.max(8,k),x-8-f),n>S&&(e.style.maxHeight=`${S}px`)}else k=s==="right"?i.right+a:i.left-a-f,v=y==="start"?i.top:i.bottom-n,v+n>p-8&&(v=Math.max(8,p-8-n)),v<8&&(v=8),n>p-16&&(e.style.maxHeight=`${p-16}px`);e.style.top=`${Math.round(v)}px`,e.style.left=`${Math.round(k)}px`,e.dataset.side=s,e.dataset.align=y}const ha=e=>Array.isArray(e)&&e.length>0&&e.every(i=>Array.isArray(i)&&typeof i[0]=="string");function fa({icon:e}){return ha(e)?t.jsx("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:e.map(([i,{key:r,...c}],a)=>d.createElement(i,{...c,key:String(r??a)}))}):t.jsx(t.Fragment,{children:e})}function ga(){return t.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:t.jsx("path",{d:"M9 6s6 4.42 6 6-6 6-6 6"})})}function xa(){return t.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:t.jsx("path",{className:"ui-ctxc__tick",d:"M5 14 8.5 17.5 19 6.5",pathLength:1})})}const ma=`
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
`;G("i",Object.freeze(Object.defineProperty({__proto__:null,ContextMenu:da},Symbol.toStringTag,{value:"Module"})));const ba=500,va=10,_a=e=>e.key==="ContextMenu"||e.shiftKey&&e.key==="F10",wa='button, [href], input, select, textarea, summary, [tabindex]:not([tabindex="-1"])',rt=e=>!!e?.closest('input, textarea, select, [contenteditable=""], [contenteditable="true"]');function ka({children:e,items:i,title:r,"aria-label":c="Actions",disabled:a,onOpenChange:h,width:x,menuClassName:p}){const f=d.useId(),n=d.useRef(null),[b,m]=d.useState(null),s=d.useRef(0),y=d.useRef(0),v=d.useRef(null),k=d.useRef(h);k.current=h;const $=o=>{const l=typeof i=="function"?i(o):i;return Array.isArray(l)?l.filter(Boolean):[]},S=(o,l,j,u)=>{if(a||!$(j).length)return!1;const w=document.activeElement?.shadowRoot?.activeElement??document.activeElement,M=n.current,O=j.closest(wa),F=w&&M?.contains(w)?w:O&&M?.contains(O)?O:M&&M.tabIndex>=0?M:null;return m({x:o,y:l,target:j,back:F,keyboard:u,n:++s.current}),k.current?.(!0,j),!0},T=o=>{const l=b?.back??null;o==="now"&&l?.focus({preventScroll:!0}),m(null),k.current?.(!1,null),o===!0&&Na(l)};d.useEffect(()=>()=>window.clearTimeout(v.current?.timer),[]);const P=()=>{window.clearTimeout(v.current?.timer),v.current=null};if(!d.isValidElement(e))return t.jsx(t.Fragment,{children:e});const z=e.props,L=(o,l)=>z[o]?.(l),R=(o,l)=>j=>{L(o,j),j.defaultPrevented||l(j)},_=d.cloneElement(e,{ref:o=>{n.current=o;const l=z.ref;typeof l=="function"?l(o):l&&(l.current=o)},style:a?z.style:{WebkitTouchCallout:"none",...z.style},onContextMenu:R("onContextMenu",o=>{if(Date.now()-y.current<600)return o.preventDefault();const l=o.target;if(a||rt(l))return;const j=!!v.current;P(),S(o.clientX,o.clientY,l,!1)&&(o.preventDefault(),j&&(y.current=Date.now()))}),onKeyDown:R("onKeyDown",o=>{if(!_a(o)||a)return;const l=o.target;if(rt(l))return;const j=l.getBoundingClientRect(),w=getComputedStyle(l).direction==="rtl"?j.right-Math.min(12,j.width/2):j.left+Math.min(12,j.width/2);S(w,j.top+Math.min(j.height,26),l,!0)&&(o.preventDefault(),y.current=Date.now())}),onPointerDown:R("onPointerDown",o=>{if(P(),o.pointerType!=="touch"||a||rt(o.target))return;const l=o.target,{clientX:j,clientY:u}=o;v.current={x:j,y:u,timer:window.setTimeout(()=>{v.current=null,S(j,u,l,!1)&&(y.current=Date.now())},ba)}}),onPointerMove:R("onPointerMove",o=>{const l=v.current;l&&Math.hypot(o.clientX-l.x,o.clientY-l.y)>va&&P()}),onPointerUp:R("onPointerUp",P),onPointerCancel:R("onPointerCancel",P),onClickCapture:o=>{Date.now()-y.current<600&&(o.preventDefault(),o.stopPropagation()),L("onClickCapture",o)}}),D=b?$(b.target):[];return t.jsxs(t.Fragment,{children:[t.jsx("style",{href:"ui-context-menu",precedence:"default",children:Ea}),_,b&&D.length>0&&t.jsx(ya,{id:`${f}-menu`,at:b,items:D,title:r,label:c,width:x,className:p,onClose:T},b.n)]})}function ya({id:e,at:i,items:r,title:c,label:a,width:h,className:x,onClose:p}){const f=d.useRef(null),n=d.useRef(p);n.current=p;const b=`${e}-title`;d.useLayoutEffect(()=>{const s=f.current;if(!s)return;Ut(s);const y=getComputedStyle(i.target).direction==="rtl",v=()=>Yt(s,new DOMRect(i.x,i.y,0,0),"bottom",y?"end":"start",0);v();const k=typeof ResizeObserver>"u"?null:new ResizeObserver(v);return k?.observe(s),()=>{k?.disconnect(),Wt(s)}},[]),d.useEffect(()=>{const s=f.current?.querySelector(":scope > .ui-ctx__list");if(s){if(!i.keyboard)return s.focus({preventScroll:!0});be(je(s)[0]??s)}},[]),d.useEffect(()=>{const s=$=>$ instanceof Node&&!!f.current?.contains($),y=$=>!s($.composedPath()[0])&&n.current(!1),v=$=>{const S=$.target;s(S)||(S===document||S instanceof Node&&S.contains(i.target))&&n.current(!1)},k=()=>n.current(!1);return document.addEventListener("pointerdown",y,!0),window.addEventListener("scroll",v,!0),window.addEventListener("resize",k),window.addEventListener("blur",k),()=>{document.removeEventListener("pointerdown",y,!0),window.removeEventListener("scroll",v,!0),window.removeEventListener("resize",k),window.removeEventListener("blur",k)}},[]);const m=s=>s.stopPropagation();return t.jsxs("div",{ref:f,className:["ui-ctx","ui-ctx__panel",x].filter(Boolean).join(" "),popover:"manual",style:h!=null?{width:h,maxWidth:"calc(100vw - 16px)"}:void 0,onClick:m,onDoubleClick:m,onPointerDown:m,onMouseDown:m,onContextMenu:s=>{s.preventDefault(),s.stopPropagation()},children:[c&&t.jsx("span",{className:"ui-ctx__title",id:b,children:c}),t.jsx(Ht,{id:e,items:r,labelledBy:c?b:void 0,label:c?void 0:a,onPick:()=>p(!0),onClose:p})]})}function Ht({id:e,items:i,empty:r,labelledBy:c,label:a,onPick:h,onClose:x,onBack:p}){const f=d.useId(),n=d.useRef(null),[b,m]=d.useState(null),[s,y]=d.useState(null),v=d.useRef(0),k=d.useRef(null),$=d.useRef({text:"",at:0});d.useEffect(()=>()=>window.clearTimeout(v.current),[]);const S=()=>{window.clearTimeout(v.current),k.current=null},T=(u,w,M)=>{window.clearTimeout(v.current),k.current=M,v.current=window.setTimeout(()=>{k.current=null,u()},w)},P=u=>n.current?.querySelector(`:scope > [data-index="${u}"]`)??null,z=(u,w)=>{S(),y(M=>M?.index===u?w?{index:u,focus:w}:M:{index:u,focus:w}),w&&s?.index===u&&be(je(document.getElementById(`${f}-sub`)?.querySelector(".ui-ctx__list")??null)[0])},L=()=>{const u=s?.index;y(null),u!=null&&be(P(u))},R=(u,w)=>{const M=i[u];if(!(!M||M.disabled)){if(M.submenu){!w&&s?.index===u&&!s.focus?y(null):z(u,w);return}M.onSelect?.(),M.keepOpen||h()}},_=u=>{const w=Date.now();$.current.text=w-$.current.at>700?u:$.current.text+u,$.current.at=w;const M=$.current.text.toLowerCase(),O=je(n.current),F=O.indexOf(document.activeElement?.shadowRoot?.activeElement??document.activeElement),N=M.length===1?F+1:Math.max(F,0);for(let I=0;I<O.length;I++){const C=O[(N+I)%O.length];if((i[Number(C.dataset.index)]?.label??"").toLowerCase().startsWith(M))return be(C)}},D=u=>{const w=je(n.current),M=w.indexOf(document.activeElement?.shadowRoot?.activeElement??document.activeElement),O=M>=0?Number(w[M].dataset.index):-1,F=O>=0?i[O]:void 0,N=()=>{u.preventDefault(),u.stopPropagation()},I=C=>{N(),s&&y(null),w.length&&be(w[(C+w.length)%w.length])};switch(u.key){case"ArrowDown":return I(M+1);case"ArrowUp":return I(M<0?-1:M-1);case"Home":case"PageUp":return I(0);case"End":case"PageDown":return I(-1);case"ArrowRight":F?.submenu&&(N(),z(O,!0));return;case"ArrowLeft":p&&(N(),p());return;case"Escape":return N(),p?p():x("now");case"Enter":case" ":return N(),u.key===" "&&Date.now()-$.current.at<700?_(" "):R(O,!0);case"Tab":return x("now");default:u.key.length===1&&!u.metaKey&&!u.ctrlKey&&!u.altKey&&(N(),_(u.key))}},o=u=>{const w=u.target;if(w===n.current||w.parentElement!==n.current)return m(null);m({top:w.offsetTop,height:w.offsetHeight,danger:w.hasAttribute("data-danger")})},l=u=>{const w=u.relatedTarget;(!w||w.parentElement!==n.current)&&m(null)},j=s?i[s.index]?.submenu:void 0;return t.jsxs(t.Fragment,{children:[t.jsxs("div",{ref:n,id:e,className:"ui-ctx__list",role:"menu","aria-orientation":"vertical","aria-labelledby":c,"aria-label":a,tabIndex:-1,onKeyDown:D,onFocus:o,onBlur:l,onPointerLeave:()=>{S(),n.current?.contains(document.activeElement?.shadowRoot?.activeElement??document.activeElement)&&(document.activeElement?.shadowRoot?.activeElement??document.activeElement)!==n.current&&n.current?.focus({preventScroll:!0})},children:[b&&t.jsx("span",{className:"ui-ctx__glow","aria-hidden":"true","data-danger":b.danger||void 0,style:{transform:`translateY(${b.top}px)`,height:b.height}}),i.length===0&&t.jsx("span",{className:"ui-ctx__empty",children:r}),i.map((u,w)=>{const M=u.checked!==void 0&&!u.submenu,O=M?u.type==="checkbox"?"menuitemcheckbox":"menuitemradio":"menuitem",F=s?.index===w;return t.jsxs(d.Fragment,{children:[u.divider&&w>0&&t.jsx("span",{className:"ui-ctx__sep",role:"separator"}),t.jsxs("div",{className:"ui-ctx__item",role:O,tabIndex:-1,"data-index":w,"aria-checked":M?!!u.checked:void 0,"aria-disabled":u.disabled||void 0,"aria-haspopup":u.submenu?"menu":void 0,"aria-expanded":u.submenu?F:void 0,"aria-controls":u.submenu&&F?`${f}-sub-list`:void 0,"data-danger":u.danger||void 0,"data-rich":u.description?"":void 0,"data-open":F||void 0,onPointerDown:N=>N.preventDefault(),onPointerMove:N=>{const I=N.currentTarget;if(u.disabled){(document.activeElement?.shadowRoot?.activeElement??document.activeElement)!==n.current&&n.current?.focus({preventScroll:!0});return}(document.activeElement?.shadowRoot?.activeElement??document.activeElement)!==I&&I.focus({preventScroll:!0}),u.submenu?F?S():k.current!==w&&T(()=>z(w,!1),90,w):s?k.current!==-1&&T(()=>y(null),220,-1):S()},onClick:N=>R(w,N.detail===0),children:[(u.logo||u.icon)&&t.jsx("span",{className:"ui-ctx__icon","data-logo":u.logo?"":void 0,"aria-hidden":"true",children:u.logo??t.jsx(Ca,{icon:u.icon})}),t.jsxs("span",{className:"ui-ctx__label",children:[t.jsx("span",{className:"ui-ctx__text",title:u.label,children:u.label}),u.description&&t.jsx("span",{className:"ui-ctx__desc",title:u.description,children:u.description})]}),u.shortcut&&t.jsx("kbd",{className:"ui-ctx__kbd",children:u.shortcut}),u.submenu&&t.jsx("span",{className:"ui-ctx__more","aria-hidden":"true",children:t.jsx($a,{})}),M&&t.jsx("span",{className:"ui-ctx__check","aria-hidden":"true",children:u.checked&&t.jsx(Ma,{})})]})]},`${w}-${u.label}`)})]}),s&&j&&t.jsx(ja,{id:`${f}-sub`,listId:`${f}-sub-list`,row:()=>P(s.index),items:j,focus:s.focus,label:i[s.index]?.label,onEnter:()=>S(),onBack:L,onPick:h,onClose:x})]})}function ja({id:e,listId:i,row:r,items:c,focus:a,label:h,onEnter:x,onBack:p,onPick:f,onClose:n}){const b=d.useRef(null);return d.useLayoutEffect(()=>{const m=b.current;if(!m)return;Ut(m);const s=()=>{const y=r()?.getBoundingClientRect();y&&Yt(m,new DOMRect(y.left-4,y.top-4,y.width+8,y.height+8),"right","start",4)};return s(),window.addEventListener("resize",s),window.addEventListener("scroll",s,!0),()=>{window.removeEventListener("resize",s),window.removeEventListener("scroll",s,!0),Wt(m)}},[]),d.useEffect(()=>{a&&be(je(b.current?.querySelector(".ui-ctx__list")??null)[0])},[a]),t.jsx("div",{ref:b,id:e,className:"ui-ctx__panel","data-sub":"",popover:"manual",onPointerEnter:x,children:t.jsx(Ht,{id:i,items:c,label:h,onPick:f,onClose:n,onBack:p})})}const je=e=>e?[...e.querySelectorAll(':scope > [role^="menuitem"]:not([aria-disabled="true"])')]:[];function be(e){e&&(e.focus({preventScroll:!0}),e.scrollIntoView?.({block:"nearest"}))}const Na=e=>window.setTimeout(()=>{const i=document.activeElement?.shadowRoot?.activeElement??document.activeElement;e?.isConnected&&(!i||i===document.body)&&e.focus({preventScroll:!0})});function Ut(e){"showPopover"in e&&!e.matches(":popover-open")&&e.showPopover()}function Wt(e){"hidePopover"in e&&e.isConnected&&e.matches(":popover-open")&&e.hidePopover()}function Yt(e,i,r,c,a){const x=document.documentElement.clientWidth||window.innerWidth,p=window.innerHeight;e.style.maxHeight="";const f=e.offsetWidth,n=e.offsetHeight,b={bottom:p-i.bottom-a-8,top:i.top-a-8,right:x-i.right-a-8,left:i.left-a-8},m={top:"bottom",bottom:"top",left:"right",right:"left"};let s=r,y=c,v,k;const $=s==="top"||s==="bottom";if(b[s]<($?n:f)&&b[m[s]]>b[s]&&(s=m[s]),!$&&b[s]<f)s="bottom",v=i.bottom-2,k=Math.min(Math.max(8,i.left+16),x-8-f),e.style.maxHeight=`${Math.max(120,p-v-8)}px`;else if(s==="top"||s==="bottom"){const S=Math.min(n,Math.max(120,b[s]));v=s==="bottom"?i.bottom+a:i.top-a-S,k=y==="start"?i.left:i.right-f,y==="start"&&k+f>x-8&&i.right-f>=8?(y="end",k=i.right-f):y==="end"&&k<8&&i.left+f<=x-8&&(y="start",k=i.left),k=Math.min(Math.max(8,k),x-8-f),n>S&&(e.style.maxHeight=`${S}px`)}else k=s==="right"?i.right+a:i.left-a-f,v=y==="start"?i.top:i.bottom-n,v+n>p-8&&(v=Math.max(8,p-8-n)),v<8&&(v=8),n>p-16&&(e.style.maxHeight=`${p-16}px`);e.style.top=`${Math.round(v)}px`,e.style.left=`${Math.round(k)}px`,e.dataset.side=s,e.dataset.align=y}const Sa=e=>Array.isArray(e)&&e.length>0&&e.every(i=>Array.isArray(i)&&typeof i[0]=="string");function Ca({icon:e}){return Sa(e)?t.jsx("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:e.map(([i,{key:r,...c}],a)=>d.createElement(i,{...c,key:String(r??a)}))}):t.jsx(t.Fragment,{children:e})}function $a(){return t.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:t.jsx("path",{d:"M9 6s6 4.42 6 6-6 6-6 6"})})}function Ma(){return t.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:t.jsx("path",{className:"ui-ctx__tick",d:"M5 14 8.5 17.5 19 6.5",pathLength:1})})}const Ea=`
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
`;G("j",Object.freeze(Object.defineProperty({__proto__:null,ContextMenu:ka},Symbol.toStringTag,{value:"Module"})));const Ne=e=>e instanceof Date&&!Number.isNaN(e.getTime()),ue=e=>new Date(e.getFullYear(),e.getMonth(),e.getDate()),oe=(e,i)=>new Date(e.getFullYear(),e.getMonth(),e.getDate()+i),ve=e=>new Date(e.getFullYear(),e.getMonth(),1),za=(e,i)=>new Date(e,i+1,0).getDate(),ot=(e,i)=>new Date(e.getFullYear(),e.getMonth()+i,Math.min(e.getDate(),za(e.getFullYear(),e.getMonth()+i))),_e=(e,i)=>!!e&&!!i&&e.getTime()===i.getTime(),nt=(e,i)=>e.getFullYear()===i.getFullYear()&&e.getMonth()===i.getMonth(),ct=(e,i,r)=>i&&e<i?i:r&&e>r?r:e,Kt=e=>String(e).padStart(2,"0"),Ta=e=>`${String(e.getFullYear()).padStart(4,"0")}-${Kt(e.getMonth()+1)}-${Kt(e.getDate())}`;function Da(e,i){const r=ve(e),c=oe(r,-((r.getDay()-i+7)%7));return Array.from({length:6},(a,h)=>Array.from({length:7},(x,p)=>oe(c,h*7+p)))}function La(e){if(e)try{return Intl.getCanonicalLocales(e)[0]}catch{return}}const Ia=new Set(["US","CA","MX","BR","JP","KR","TW","HK","IL","PH","IN","ZA","SA","PE","CO","VE","GT","PR"]);function Ra(e){try{const i=new Intl.Locale(e??new Intl.DateTimeFormat().resolvedOptions().locale),r=i.getWeekInfo?.()??i.weekInfo;if(r&&r.firstDay>=1&&r.firstDay<=7)return r.firstDay%7;const c=i.maximize().region;return c&&Ia.has(c)?0:1}catch{return 1}}function Pa({value:e,defaultValue:i=null,onChange:r,min:c,max:a,isDateDisabled:h,locale:x,weekStartsOn:p,placeholder:f="Pick a date",label:n,hint:b,error:m,optional:s=!1,size:y="md",disabled:v=!1,name:k,required:$,today:S,defaultOpen:T=!1,id:P,className:z,"aria-label":L,ref:R}){const _=d.useId(),D=P??`${_}-trigger`,o=`${_}-panel`,l=`${_}-label`,j=`${_}-title`,u=`${_}-message`,w=La(x),M=d.useMemo(()=>{const g=A=>new Intl.DateTimeFormat(w,{...A,calendar:"gregory"});return{value:g({weekday:"short",month:"short",day:"numeric",year:"numeric"}),month:g({month:"long",year:"numeric"}),long:g({weekday:"long",month:"long",day:"numeric",year:"numeric"}),day:A=>g({day:"numeric"}).formatToParts(A).find(B=>B.type==="day")?.value??String(A.getDate()),wdShort:g({weekday:"short"}),wdNarrow:g({weekday:"narrow"}),wdLong:g({weekday:"long"})}},[w]),O=p!=null&&p>=0&&p<=6?Math.floor(p):Ra(w),F=Ne(S)?ue(S).getTime():void 0,N=d.useMemo(()=>F!=null?new Date(F):ue(new Date),[F]),I=Ne(c)?ue(c):void 0,C=Ne(a)&&(!I||ue(a)>=I)?ue(a):void 0,V=g=>!!I&&g<I||!!C&&g>C||!!h?.(g),[q,Z]=d.useState(()=>Ne(i)?ue(i):null),H=e!==void 0?Ne(e)?ue(e):null:q,X=()=>ct(H??N,I,C),[E,K]=d.useState(T&&!v),[U,ie]=d.useState(X),[Y,he]=d.useState(()=>ve(X())),[Me,Ee]=d.useState(1),ee=d.useRef(null),te=d.useRef(null),J=d.useRef(!1),ze=!!m,fe=Fe(m)?m:Fe(b)?b:null,mt=Aa.includes(y)?y:"md",Te=()=>{if(v)return;const g=X();ie(g),he(ve(g)),J.current=!0,K(!0)},Q=(g=!0)=>{K(!1),J.current=!1,g&&ee.current?.focus({preventScroll:!0})},De=g=>{V(g)||(e===void 0&&Z(g),_e(g,H)||r?.(g),Q())},bt=g=>{const A=ve(g);A.getTime()!==Y.getTime()&&(Ee(A>Y?1:-1),he(A))},Le=g=>{J.current=!1;const A=new Date(Y.getFullYear(),Y.getMonth()+g,1);ie(ct(ot(U,g),I,C)),Ee(g>0?1:-1),he(A)},vt=!I||ve(I)<Y,_t=!C||ve(C)>Y;d.useLayoutEffect(()=>{const g=te.current;if(!E||!g)return;"showPopover"in g&&!g.matches(":popover-open")&&g.showPopover();const A=()=>{const B=ee.current;B&&Oa(g,B)};return A(),window.addEventListener("resize",A),window.addEventListener("scroll",A,!0),()=>{window.removeEventListener("resize",A),window.removeEventListener("scroll",A,!0),"hidePopover"in g&&g.isConnected&&g.matches(":popover-open")&&g.hidePopover()}},[E]),d.useLayoutEffect(()=>{!E||!J.current||te.current?.querySelector(`[data-day="${U.getTime()}"]`)?.focus({preventScroll:!0})},[E,U,Y]),d.useEffect(()=>{if(!E)return;const g=A=>{const B=A.target;ee.current?.contains(B)||te.current?.contains(B)||Q(!1)};return document.addEventListener("pointerdown",g,!0),()=>document.removeEventListener("pointerdown",g,!0)},[E]);const wt=g=>{const B=getComputedStyle(g.currentTarget).direction==="rtl"?-1:1;let W=null;switch(g.key){case"ArrowLeft":W=oe(U,-B);break;case"ArrowRight":W=oe(U,B);break;case"ArrowUp":W=oe(U,-7);break;case"ArrowDown":W=oe(U,7);break;case"PageUp":W=ot(U,g.shiftKey?-12:-1);break;case"PageDown":W=ot(U,g.shiftKey?12:1);break;case"Home":W=oe(U,-((U.getDay()-O+7)%7));break;case"End":W=oe(U,6-(U.getDay()-O+7)%7);break;case"Enter":case" ":g.preventDefault(),De(U);return;default:return}g.preventDefault(),W=ct(W,I,C),J.current=!0,ie(W),bt(W)},ge=Da(Y,O),xe=ge.flat(),kt=xe.some(g=>_e(g,U))?U:xe.find(g=>nt(g,Y)&&!V(g))??xe.find(g=>nt(g,Y)),yt=ge[0].map(g=>{const A=M.wdShort.format(g).replace(/\.$/,""),B=/^\p{Script=Latin}/u.test(A)?A.slice(0,2):A.length>3?M.wdNarrow.format(g):A;return{key:g.getDay(),text:B,long:M.wdLong.format(g)}});return t.jsxs("div",{className:["ui-dpkc",z].filter(Boolean).join(" "),"data-size":mt,"data-open":E||void 0,"data-invalid":ze||void 0,"data-disabled":v||void 0,children:[t.jsx("style",{href:"ui-date-picker-clean",precedence:"default",children:Ha}),n!=null&&t.jsxs("div",{className:"ui-dpkc__head",children:[t.jsx("label",{className:"ui-dpkc__label",id:l,htmlFor:D,children:n}),s&&t.jsx("span",{className:"ui-dpkc__optional",children:"Optional"})]}),t.jsxs("button",{ref:g=>{ee.current=g,typeof R=="function"?R(g):R&&(R.current=g)},id:D,type:"button",className:"ui-dpkc__trigger","aria-haspopup":"dialog","aria-expanded":E,"aria-controls":E?o:void 0,"aria-label":L?`${L}, ${H?M.long.format(H):f}`:void 0,"aria-labelledby":L?void 0:n!=null?`${l} ${D}`:void 0,"aria-describedby":fe?u:void 0,"aria-invalid":ze||void 0,"aria-required":$||void 0,disabled:v,onClick:()=>E?Q():Te(),onKeyDown:g=>{!E&&(g.key==="ArrowDown"||g.key==="ArrowUp")?(g.preventDefault(),Te()):E&&g.key==="Escape"&&(g.preventDefault(),Q())},children:[t.jsx("span",{className:"ui-dpkc__icon","aria-hidden":"true",children:t.jsx(Ba,{})}),t.jsx("span",{className:"ui-dpkc__value","data-empty":H?void 0:"",children:H?M.value.format(H):f},H?H.getTime():"empty"),t.jsx("span",{className:"ui-dpkc__chevron","aria-hidden":"true",children:t.jsx(Fa,{})})]}),k&&t.jsx("input",{type:"hidden",name:k,value:H?Ta(H):""}),E&&t.jsxs("div",{ref:te,id:o,className:"ui-dpkc__panel",role:"dialog","aria-modal":"false","aria-labelledby":j,popover:"manual",onKeyDown:g=>{g.key==="Escape"&&(g.preventDefault(),g.stopPropagation(),Q())},onBlur:g=>{const A=g.relatedTarget;A&&!te.current?.contains(A)&&!ee.current?.contains(A)&&Q(!1)},children:[t.jsxs("div",{className:"ui-dpkc__nav",children:[t.jsx("button",{type:"button",className:"ui-dpkc__arrow","aria-label":"Previous month",disabled:!vt,onClick:()=>Le(-1),children:t.jsx(qt,{d:"M15 6C15 6 9 10.42 9 12C9 13.58 15 18 15 18"})}),t.jsx("div",{className:"ui-dpkc__title",id:j,"aria-live":"polite",children:t.jsx("span",{"data-dir":Me,children:M.month.format(Y)},Y.getTime())}),t.jsx("button",{type:"button",className:"ui-dpkc__arrow","aria-label":"Next month",disabled:!_t,onClick:()=>Le(1),children:t.jsx(qt,{d:"M9 6C9 6 15 10.42 15 12C15 13.58 9 18 9 18"})})]}),t.jsxs("div",{role:"grid","aria-labelledby":j,className:"ui-dpkc__grid",onKeyDown:wt,onPointerDown:()=>J.current=!1,children:[t.jsx("div",{role:"row",className:"ui-dpkc__weekdays",children:yt.map(g=>t.jsx("span",{role:"columnheader","aria-label":g.long,className:"ui-dpkc__weekday",children:t.jsx("abbr",{title:g.long,children:g.text})},g.key))}),t.jsx("div",{className:"ui-dpkc__weeks","data-dir":Me,children:ge.map((g,A)=>t.jsx("div",{role:"row",className:"ui-dpkc__week",children:g.map(B=>{const W=_e(B,H),jt=V(B);return t.jsx("span",{role:"gridcell","aria-selected":W,className:"ui-dpkc__cell",children:t.jsx("button",{type:"button",className:"ui-dpkc__day","data-day":B.getTime(),"data-outside":!nt(B,Y)||void 0,"data-chosen":W||void 0,tabIndex:_e(B,kt)?0:-1,"aria-label":M.long.format(B),"aria-current":_e(B,N)?"date":void 0,"aria-disabled":jt||void 0,onClick:()=>De(B),onFocus:()=>_e(B,U)||ie(B),children:M.day(B)})},B.getTime())})},A))},Y.getTime())]})]}),fe&&t.jsx("p",{className:"ui-dpkc__message",id:u,"aria-live":Fe(m)?"polite":void 0,children:fe},Fe(m)?"error":"hint")]})}const Aa=["sm","md","lg"],Fe=e=>e!=null&&typeof e!="boolean"&&e!=="";function Oa(e,i){const r=i.getBoundingClientRect(),c=6,a=8,h=document.documentElement.clientWidth||window.innerWidth,x=window.innerHeight,p=e.offsetWidth,f=e.offsetHeight,n=x-r.bottom-c-a,b=r.top-c-a,m=n<f&&b>n,s=getComputedStyle(i).direction==="rtl",y=Math.min(Math.max(a,s?r.right-p:r.left),Math.max(a,h-a-p)),v=m?Math.max(a,r.top-c-f):r.bottom+c;e.style.left=`${Math.round(y)}px`,e.style.top=`${Math.round(v)}px`,e.toggleAttribute("data-up",m)}function Ba(){return t.jsxs("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[t.jsx("path",{d:"M16 2V6M8 2V6"}),t.jsx("path",{d:"M13 4H11C7.23 4 5.34 4 4.17 5.17C3 6.34 3 8.23 3 12V14C3 17.77 3 19.66 4.17 20.83C5.34 22 7.23 22 11 22H13C16.77 22 18.66 22 19.83 20.83C21 19.66 21 17.77 21 14V12C21 8.23 21 6.34 19.83 5.17C18.66 4 16.77 4 13 4Z"}),t.jsx("path",{d:"M3 10H21"}),t.jsx("path",{d:"M12 14H12.01M12 18H12.01M7.5 14H7.51M7.5 18H7.51M16.5 14H16.51",strokeWidth:"2"})]})}function qt({d:e}){return t.jsx("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:t.jsx("path",{d:e})})}function Fa(){return t.jsx("svg",{viewBox:"0 0 24 24",width:"14",height:"14",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:t.jsx("path",{d:"M18 9C18 9 13.58 15 12 15C10.42 15 6 9 6 9"})})}const Ha=`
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
`;G("k",Object.freeze(Object.defineProperty({__proto__:null,DatePicker:Pa},Symbol.toStringTag,{value:"Module"})));const Se=e=>e instanceof Date&&!Number.isNaN(e.getTime()),pe=e=>new Date(e.getFullYear(),e.getMonth(),e.getDate()),ne=(e,i)=>new Date(e.getFullYear(),e.getMonth(),e.getDate()+i),we=e=>new Date(e.getFullYear(),e.getMonth(),1),Ua=(e,i)=>new Date(e,i+1,0).getDate(),st=(e,i)=>new Date(e.getFullYear(),e.getMonth()+i,Math.min(e.getDate(),Ua(e.getFullYear(),e.getMonth()+i))),ke=(e,i)=>!!e&&!!i&&e.getTime()===i.getTime(),dt=(e,i)=>e.getFullYear()===i.getFullYear()&&e.getMonth()===i.getMonth(),lt=(e,i,r)=>i&&e<i?i:r&&e>r?r:e,Vt=e=>String(e).padStart(2,"0"),Wa=e=>`${String(e.getFullYear()).padStart(4,"0")}-${Vt(e.getMonth()+1)}-${Vt(e.getDate())}`;function Ya(e,i){const r=we(e),c=ne(r,-((r.getDay()-i+7)%7));return Array.from({length:6},(a,h)=>Array.from({length:7},(x,p)=>ne(c,h*7+p)))}function Ka(e){if(e)try{return Intl.getCanonicalLocales(e)[0]}catch{return}}const qa=new Set(["US","CA","MX","BR","JP","KR","TW","HK","IL","PH","IN","ZA","SA","PE","CO","VE","GT","PR"]);function Va(e){try{const i=new Intl.Locale(e??new Intl.DateTimeFormat().resolvedOptions().locale),r=i.getWeekInfo?.()??i.weekInfo;if(r&&r.firstDay>=1&&r.firstDay<=7)return r.firstDay%7;const c=i.maximize().region;return c&&qa.has(c)?0:1}catch{return 1}}function Xa({value:e,defaultValue:i=null,onChange:r,min:c,max:a,isDateDisabled:h,locale:x,weekStartsOn:p,placeholder:f="Pick a date",label:n,hint:b,error:m,optional:s=!1,size:y="md",disabled:v=!1,name:k,required:$,today:S,defaultOpen:T=!1,id:P,className:z,"aria-label":L,ref:R}){const _=d.useId(),D=P??`${_}-trigger`,o=`${_}-panel`,l=`${_}-label`,j=`${_}-title`,u=`${_}-message`,w=Ka(x),M=d.useMemo(()=>{const g=A=>new Intl.DateTimeFormat(w,{...A,calendar:"gregory"});return{value:g({weekday:"short",month:"short",day:"numeric",year:"numeric"}),month:g({month:"long",year:"numeric"}),long:g({weekday:"long",month:"long",day:"numeric",year:"numeric"}),day:A=>g({day:"numeric"}).formatToParts(A).find(B=>B.type==="day")?.value??String(A.getDate()),wdShort:g({weekday:"short"}),wdNarrow:g({weekday:"narrow"}),wdLong:g({weekday:"long"})}},[w]),O=p!=null&&p>=0&&p<=6?Math.floor(p):Va(w),F=Se(S)?pe(S).getTime():void 0,N=d.useMemo(()=>F!=null?new Date(F):pe(new Date),[F]),I=Se(c)?pe(c):void 0,C=Se(a)&&(!I||pe(a)>=I)?pe(a):void 0,V=g=>!!I&&g<I||!!C&&g>C||!!h?.(g),[q,Z]=d.useState(()=>Se(i)?pe(i):null),H=e!==void 0?Se(e)?pe(e):null:q,X=()=>lt(H??N,I,C),[E,K]=d.useState(T&&!v),[U,ie]=d.useState(X),[Y,he]=d.useState(()=>we(X())),[Me,Ee]=d.useState(1),ee=d.useRef(null),te=d.useRef(null),J=d.useRef(!1),ze=!!m,fe=He(m)?m:He(b)?b:null,mt=Za.includes(y)?y:"md",Te=()=>{if(v)return;const g=X();ie(g),he(we(g)),J.current=!0,K(!0)},Q=(g=!0)=>{K(!1),J.current=!1,g&&ee.current?.focus({preventScroll:!0})},De=g=>{V(g)||(e===void 0&&Z(g),ke(g,H)||r?.(g),Q())},bt=g=>{const A=we(g);A.getTime()!==Y.getTime()&&(Ee(A>Y?1:-1),he(A))},Le=g=>{J.current=!1;const A=new Date(Y.getFullYear(),Y.getMonth()+g,1);ie(lt(st(U,g),I,C)),Ee(g>0?1:-1),he(A)},vt=!I||we(I)<Y,_t=!C||we(C)>Y;d.useLayoutEffect(()=>{const g=te.current;if(!E||!g)return;"showPopover"in g&&!g.matches(":popover-open")&&g.showPopover();const A=()=>{const B=ee.current;B&&Ga(g,B)};return A(),window.addEventListener("resize",A),window.addEventListener("scroll",A,!0),()=>{window.removeEventListener("resize",A),window.removeEventListener("scroll",A,!0),"hidePopover"in g&&g.isConnected&&g.matches(":popover-open")&&g.hidePopover()}},[E]),d.useLayoutEffect(()=>{!E||!J.current||te.current?.querySelector(`[data-day="${U.getTime()}"]`)?.focus({preventScroll:!0})},[E,U,Y]),d.useEffect(()=>{if(!E)return;const g=A=>{const B=A.target;ee.current?.contains(B)||te.current?.contains(B)||Q(!1)};return document.addEventListener("pointerdown",g,!0),()=>document.removeEventListener("pointerdown",g,!0)},[E]);const wt=g=>{const B=getComputedStyle(g.currentTarget).direction==="rtl"?-1:1;let W=null;switch(g.key){case"ArrowLeft":W=ne(U,-B);break;case"ArrowRight":W=ne(U,B);break;case"ArrowUp":W=ne(U,-7);break;case"ArrowDown":W=ne(U,7);break;case"PageUp":W=st(U,g.shiftKey?-12:-1);break;case"PageDown":W=st(U,g.shiftKey?12:1);break;case"Home":W=ne(U,-((U.getDay()-O+7)%7));break;case"End":W=ne(U,6-(U.getDay()-O+7)%7);break;case"Enter":case" ":g.preventDefault(),De(U);return;default:return}g.preventDefault(),W=lt(W,I,C),J.current=!0,ie(W),bt(W)},ge=Ya(Y,O),xe=ge.flat(),kt=xe.some(g=>ke(g,U))?U:xe.find(g=>dt(g,Y)&&!V(g))??xe.find(g=>dt(g,Y)),yt=ge[0].map(g=>{const A=M.wdShort.format(g).replace(/\.$/,""),B=/^\p{Script=Latin}/u.test(A)?A.slice(0,2):A.length>3?M.wdNarrow.format(g):A;return{key:g.getDay(),text:B,long:M.wdLong.format(g)}});return t.jsxs("div",{className:["ui-dpk",z].filter(Boolean).join(" "),"data-size":mt,"data-open":E||void 0,"data-invalid":ze||void 0,"data-disabled":v||void 0,children:[t.jsx("style",{href:"ui-date-picker",precedence:"default",children:er}),n!=null&&t.jsxs("div",{className:"ui-dpk__head",children:[t.jsx("label",{className:"ui-dpk__label",id:l,htmlFor:D,children:n}),s&&t.jsx("span",{className:"ui-dpk__optional",children:"Optional"})]}),t.jsxs("button",{ref:g=>{ee.current=g,typeof R=="function"?R(g):R&&(R.current=g)},id:D,type:"button",className:"ui-dpk__trigger","aria-haspopup":"dialog","aria-expanded":E,"aria-controls":E?o:void 0,"aria-label":L?`${L}, ${H?M.long.format(H):f}`:void 0,"aria-labelledby":L?void 0:n!=null?`${l} ${D}`:void 0,"aria-describedby":fe?u:void 0,"aria-invalid":ze||void 0,"aria-required":$||void 0,disabled:v,onClick:()=>E?Q():Te(),onKeyDown:g=>{!E&&(g.key==="ArrowDown"||g.key==="ArrowUp")?(g.preventDefault(),Te()):E&&g.key==="Escape"&&(g.preventDefault(),Q())},children:[t.jsx("span",{className:"ui-dpk__icon","aria-hidden":"true",children:t.jsx(Ja,{})}),t.jsx("span",{className:"ui-dpk__value","data-empty":H?void 0:"",children:H?M.value.format(H):f},H?H.getTime():"empty"),t.jsx("span",{className:"ui-dpk__chevron","aria-hidden":"true",children:t.jsx(Qa,{})})]}),k&&t.jsx("input",{type:"hidden",name:k,value:H?Wa(H):""}),E&&t.jsxs("div",{ref:te,id:o,className:"ui-dpk__panel",role:"dialog","aria-modal":"false","aria-labelledby":j,popover:"manual",onKeyDown:g=>{g.key==="Escape"&&(g.preventDefault(),g.stopPropagation(),Q())},onBlur:g=>{const A=g.relatedTarget;A&&!te.current?.contains(A)&&!ee.current?.contains(A)&&Q(!1)},children:[t.jsxs("div",{className:"ui-dpk__nav",children:[t.jsx("button",{type:"button",className:"ui-dpk__arrow","aria-label":"Previous month",disabled:!vt,onClick:()=>Le(-1),children:t.jsx(Xt,{d:"M15 6C15 6 9 10.42 9 12C9 13.58 15 18 15 18"})}),t.jsx("div",{className:"ui-dpk__title",id:j,"aria-live":"polite",children:t.jsx("span",{"data-dir":Me,children:M.month.format(Y)},Y.getTime())}),t.jsx("button",{type:"button",className:"ui-dpk__arrow","aria-label":"Next month",disabled:!_t,onClick:()=>Le(1),children:t.jsx(Xt,{d:"M9 6C9 6 15 10.42 15 12C15 13.58 9 18 9 18"})})]}),t.jsxs("div",{role:"grid","aria-labelledby":j,className:"ui-dpk__grid",onKeyDown:wt,onPointerDown:()=>J.current=!1,children:[t.jsx("div",{role:"row",className:"ui-dpk__weekdays",children:yt.map(g=>t.jsx("span",{role:"columnheader","aria-label":g.long,className:"ui-dpk__weekday",children:t.jsx("abbr",{title:g.long,children:g.text})},g.key))}),t.jsx("div",{className:"ui-dpk__weeks","data-dir":Me,children:ge.map((g,A)=>t.jsx("div",{role:"row",className:"ui-dpk__week",children:g.map(B=>{const W=ke(B,H),jt=V(B);return t.jsx("span",{role:"gridcell","aria-selected":W,className:"ui-dpk__cell",children:t.jsx("button",{type:"button",className:"ui-dpk__day","data-day":B.getTime(),"data-outside":!dt(B,Y)||void 0,"data-chosen":W||void 0,tabIndex:ke(B,kt)?0:-1,"aria-label":M.long.format(B),"aria-current":ke(B,N)?"date":void 0,"aria-disabled":jt||void 0,onClick:()=>De(B),onFocus:()=>ke(B,U)||ie(B),children:M.day(B)})},B.getTime())})},A))},Y.getTime())]})]}),fe&&t.jsx("p",{className:"ui-dpk__message",id:u,"aria-live":He(m)?"polite":void 0,children:fe},He(m)?"error":"hint")]})}const Za=["sm","md","lg"],He=e=>e!=null&&typeof e!="boolean"&&e!=="";function Ga(e,i){const r=i.getBoundingClientRect(),c=6,a=8,h=document.documentElement.clientWidth||window.innerWidth,x=window.innerHeight,p=e.offsetWidth,f=e.offsetHeight,n=x-r.bottom-c-a,b=r.top-c-a,m=n<f&&b>n,s=getComputedStyle(i).direction==="rtl",y=Math.min(Math.max(a,s?r.right-p:r.left),Math.max(a,h-a-p)),v=m?Math.max(a,r.top-c-f):r.bottom+c;e.style.left=`${Math.round(y)}px`,e.style.top=`${Math.round(v)}px`,e.toggleAttribute("data-up",m)}function Ja(){return t.jsxs("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[t.jsx("path",{d:"M16 2V6M8 2V6"}),t.jsx("path",{d:"M13 4H11C7.23 4 5.34 4 4.17 5.17C3 6.34 3 8.23 3 12V14C3 17.77 3 19.66 4.17 20.83C5.34 22 7.23 22 11 22H13C16.77 22 18.66 22 19.83 20.83C21 19.66 21 17.77 21 14V12C21 8.23 21 6.34 19.83 5.17C18.66 4 16.77 4 13 4Z"}),t.jsx("path",{d:"M3 10H21"}),t.jsx("path",{d:"M12 14H12.01M12 18H12.01M7.5 14H7.51M7.5 18H7.51M16.5 14H16.51",strokeWidth:"2"})]})}function Xt({d:e}){return t.jsx("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:t.jsx("path",{d:e})})}function Qa(){return t.jsx("svg",{viewBox:"0 0 24 24",width:"14",height:"14",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:t.jsx("path",{d:"M18 9C18 9 13.58 15 12 15C10.42 15 6 9 6 9"})})}const er=`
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
`;G("l",Object.freeze(Object.defineProperty({__proto__:null,DatePicker:Xa},Symbol.toStringTag,{value:"Module"})));function tr({decisions:e,onDecide:i,className:r}){const[c,a]=d.useState(()=>Object.fromEntries(e.map(n=>[n.id,{open:!n.collapsed}]))),h=(n,b)=>a(m=>({...m,[n]:{...m[n],...b}})),x=e.filter(n=>!c[n.id]?.answered).length,p=new Intl.NumberFormat("en").format(x),f=(n,b)=>{h(n.id,{answered:b==="primary"?n.primary:n.secondary}),i?.(n,b),window.setTimeout(()=>{a(m=>{const s={...m,[n.id]:{...m[n.id],gone:!0}},y=e.find(v=>v.id!==n.id&&!s[v.id]?.open&&!s[v.id]?.answered);return y&&(s[y.id]={...s[y.id],open:!0}),s})},1100)};return t.jsxs(t.Fragment,{children:[t.jsx("style",{href:"ui-decision-inbox-clean",precedence:"default",children:ar}),t.jsxs("section",{className:["ui-dic",r].filter(Boolean).join(" "),"data-clear":x===0||void 0,children:[t.jsx("header",{className:"ui-dic__head","aria-live":"polite",children:x>0?t.jsxs(t.Fragment,{children:[t.jsx(ir,{}),t.jsxs("span",{children:[p," ",x===1?"needs":"need"," your input"]})]}):t.jsxs(t.Fragment,{children:[t.jsx(Zt,{}),t.jsx("span",{children:"All caught up"})]})}),t.jsxs("div",{className:"ui-dic__card",children:[e.map(n=>{const b=c[n.id]??{open:!0};return t.jsx("div",{className:"ui-dic__row","data-gone":b.gone||void 0,inert:b.gone,children:t.jsx("div",{className:"ui-dic__row-inner",children:t.jsxs("div",{className:"ui-dic__item","data-open":b.open||void 0,"data-answered":b.answered?!0:void 0,children:[b.open?t.jsx("p",{className:"ui-dic__title",dir:"auto",children:n.title}):t.jsx("button",{type:"button",className:"ui-dic__title ui-dic__title--folded",dir:"auto",title:n.title,onClick:()=>h(n.id,{open:!0}),children:n.title}),t.jsx("div",{className:"ui-dic__body","data-open":b.open||void 0,children:t.jsxs("div",{className:"ui-dic__body-inner",children:[n.detail&&t.jsx("p",{className:"ui-dic__detail",dir:"auto",children:n.detail}),t.jsx("div",{className:"ui-dic__actions",children:b.answered?t.jsxs("span",{className:"ui-dic__done",role:"status",children:[t.jsx(Zt,{}),t.jsx("span",{dir:"auto",children:b.answered})]}):t.jsxs(t.Fragment,{children:[t.jsx("button",{type:"button",className:"ui-dic__btn ui-dic__btn--primary",dir:"auto",onClick:()=>f(n,"primary"),children:n.primary}),t.jsx("button",{type:"button",className:"ui-dic__btn",dir:"auto",onClick:()=>f(n,"secondary"),children:n.secondary})]})})]})})]})})},n.id)}),t.jsx("p",{className:"ui-dic__empty",children:"Nothing waiting on you – new decisions show up here."})]})]})]})}const ir=()=>t.jsxs("svg",{className:"ui-dic__glyph",viewBox:"0 0 16 16",width:"16",height:"16","aria-hidden":"true",children:[t.jsx("path",{d:"M6.7 2.3a1.5 1.5 0 0 1 2.6 0l5.4 9.4A1.5 1.5 0 0 1 13.4 14H2.6a1.5 1.5 0 0 1-1.3-2.3Z",fill:"currentColor"}),t.jsx("path",{className:"ui-dic__cut",d:"M8 5.8v3.2",strokeWidth:"1.4",strokeLinecap:"round",fill:"none"}),t.jsx("circle",{className:"ui-dic__cut-dot",cx:"8",cy:"11.3",r:"0.8"})]}),Zt=()=>t.jsxs("svg",{className:"ui-dic__glyph",viewBox:"0 0 16 16",width:"16",height:"16","aria-hidden":"true",children:[t.jsx("circle",{cx:"8",cy:"8",r:"6.5",fill:"currentColor"}),t.jsx("path",{className:"ui-dic__cut",d:"m5.3 8.2 1.8 1.8 3.6-3.8",fill:"none",strokeWidth:"1.4",strokeLinecap:"round",strokeLinejoin:"round"})]}),ar=`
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
`;G("m",Object.freeze(Object.defineProperty({__proto__:null,DecisionInbox:tr},Symbol.toStringTag,{value:"Module"})));function rr({decisions:e,onDecide:i,className:r}){const[c,a]=d.useState(()=>Object.fromEntries(e.map(n=>[n.id,{open:!n.collapsed}]))),h=(n,b)=>a(m=>({...m,[n]:{...m[n],...b}})),x=e.filter(n=>!c[n.id]?.answered).length,p=new Intl.NumberFormat("en").format(x),f=(n,b)=>{h(n.id,{answered:b==="primary"?n.primary:n.secondary}),i?.(n,b),window.setTimeout(()=>{a(m=>{const s={...m,[n.id]:{...m[n.id],gone:!0}},y=e.find(v=>v.id!==n.id&&!s[v.id]?.open&&!s[v.id]?.answered);return y&&(s[y.id]={...s[y.id],open:!0}),s})},1100)};return t.jsxs(t.Fragment,{children:[t.jsx("style",{href:"ui-decision-inbox",precedence:"default",children:nr}),t.jsxs("section",{className:["ui-di",r].filter(Boolean).join(" "),"data-clear":x===0||void 0,children:[t.jsx("header",{className:"ui-di__head","aria-live":"polite",children:x>0?t.jsxs(t.Fragment,{children:[t.jsx(or,{}),t.jsxs("span",{children:[p," ",x===1?"needs":"need"," your input"]})]}):t.jsxs(t.Fragment,{children:[t.jsx(Gt,{}),t.jsx("span",{children:"All caught up"})]})}),t.jsxs("div",{className:"ui-di__card",children:[e.map(n=>{const b=c[n.id]??{open:!0};return t.jsx("div",{className:"ui-di__row","data-gone":b.gone||void 0,inert:b.gone,children:t.jsx("div",{className:"ui-di__row-inner",children:t.jsxs("div",{className:"ui-di__item","data-open":b.open||void 0,"data-answered":b.answered?!0:void 0,children:[b.open?t.jsx("p",{className:"ui-di__title",dir:"auto",children:n.title}):t.jsx("button",{type:"button",className:"ui-di__title ui-di__title--folded",dir:"auto",title:n.title,onClick:()=>h(n.id,{open:!0}),children:n.title}),t.jsx("div",{className:"ui-di__body","data-open":b.open||void 0,children:t.jsxs("div",{className:"ui-di__body-inner",children:[n.detail&&t.jsx("p",{className:"ui-di__detail",dir:"auto",children:n.detail}),t.jsx("div",{className:"ui-di__actions",children:b.answered?t.jsxs("span",{className:"ui-di__done",role:"status",children:[t.jsx(Gt,{}),t.jsx("span",{dir:"auto",children:b.answered})]}):t.jsxs(t.Fragment,{children:[t.jsx("button",{type:"button",className:"ui-di__btn ui-di__btn--primary",dir:"auto",onClick:()=>f(n,"primary"),children:n.primary}),t.jsx("button",{type:"button",className:"ui-di__btn",dir:"auto",onClick:()=>f(n,"secondary"),children:n.secondary})]})})]})})]})})},n.id)}),t.jsx("p",{className:"ui-di__empty",children:"Nothing waiting on you – new decisions show up here."})]})]})]})}const or=()=>t.jsxs("svg",{viewBox:"0 0 16 16",width:"16",height:"16","aria-hidden":"true",children:[t.jsx("path",{d:"M6.7 2.3a1.5 1.5 0 0 1 2.6 0l5.4 9.4A1.5 1.5 0 0 1 13.4 14H2.6a1.5 1.5 0 0 1-1.3-2.3Z",fill:"currentColor"}),t.jsx("path",{d:"M8 5.6v3.6",stroke:"#fff",strokeWidth:"1.5",strokeLinecap:"round"}),t.jsx("circle",{cx:"8",cy:"11.4",r:"0.85",fill:"#fff"})]}),Gt=()=>t.jsxs("svg",{viewBox:"0 0 16 16",width:"16",height:"16","aria-hidden":"true",children:[t.jsx("circle",{cx:"8",cy:"8",r:"7",fill:"currentColor"}),t.jsx("path",{d:"m5 8.2 2 2 4-4.2",fill:"none",stroke:"#fff",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round"})]}),nr=`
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
`;G("n",Object.freeze(Object.defineProperty({__proto__:null,DecisionInbox:rr},Symbol.toStringTag,{value:"Module"})));function cr({open:e,defaultOpen:i,onOpenChange:r,trigger:c,title:a,description:h,size:x="md",width:p,initialFocus:f,contained:n,children:b,footer:m,closeOnBackdrop:s=!0,closeButton:y=!0,closeLabel:v="Close",...k}){const[$,S,T]=Qt(e,i,r);return t.jsxs(t.Fragment,{children:[ei(c,$,S,T),t.jsx(Jt,{...k,open:$,onDismiss:()=>S(!1),title:a,description:h,size:x,width:p,initialFocus:f,contained:n,closeOnBackdrop:s,opener:T,close:y?{label:v,onClick:()=>S(!1)}:void 0,footer:m,children:b})]})}function sr({open:e,defaultOpen:i,onOpenChange:r,trigger:c,title:a,description:h,size:x="sm",width:p,initialFocus:f,contained:n,children:b,confirmLabel:m="Confirm",cancelLabel:s="Cancel",onConfirm:y,onCancel:v,danger:k,...$}){const[S,T,P]=Qt(e,i,r),[z,L]=d.useState(!1),R=d.useRef(null),_=()=>{z||(v?.(),T(!1))},D=async()=>{if(z)return;const o=y?.();if(!o||typeof o.then!="function")return T(!1);L(!0);try{await o,T(!1)}catch{}finally{L(!1)}};return t.jsxs(t.Fragment,{children:[ei(c,S,T,P),t.jsx(Jt,{...$,alert:!0,open:S,onDismiss:_,title:a,description:h,size:x,width:p,initialFocus:f??R,contained:n,closeOnBackdrop:!1,busy:z,opener:P,footer:t.jsxs(t.Fragment,{children:[t.jsx("button",{ref:R,type:"button",className:"ui-dlgc__btn",disabled:z,onClick:_,children:s}),t.jsxs("button",{type:"button",className:"ui-dlgc__btn","data-tone":k?"danger":"primary","data-busy":z||void 0,"aria-disabled":z||void 0,onClick:D,children:[t.jsx("span",{className:"ui-dlgc__btn-label",children:m}),z&&t.jsx("span",{className:"ui-dlgc__spin","aria-hidden":"true"})]})]}),children:b})]})}const ut=200;function Jt({open:e,onDismiss:i,title:r,description:c,size:a="md",width:h,initialFocus:x,contained:p,closeOnBackdrop:f,opener:n,alert:b,busy:m,close:s,footer:y,children:v,className:k,style:$,...S}){const T=d.useId(),P=`${T}-title`,z=`${T}-desc`,L=d.useRef(null),R=d.useRef(null),_=d.useRef(i);_.current=i;const D=d.useRef(m);D.current=m;const o=d.useRef(e),[l,j]=d.useState(e),[u,w]=d.useState(!1),[M,O]=d.useState(e);e!==M&&(O(e),e?(j(!0),w(!1)):l&&w(!0)),d.useEffect(()=>{if(!u)return;const C=window.setTimeout(()=>{j(!1),w(!1)},ti()?0:ut);return()=>window.clearTimeout(C)},[u]),d.useLayoutEffect(()=>{const C=L.current;if(!l||!C)return;const V=n.current??document.activeElement;n.current=null;const q=!p;C.open||(q?C.showModal():C.show()),q&&ur(),(q||!o.current)&&(x?.current??C.querySelector("[data-autofocus]")??pt(C.querySelector(".ui-dlgc__body"))??pt(C.querySelector(".ui-dlgc__foot"))??pt(C)??R.current)?.focus({preventScroll:!0}),o.current=!1;const Z=E=>{E.preventDefault(),D.current||_.current()},H=()=>{if(!C.open){if(!D.current)return _.current();q?C.showModal():C.show()}},X=E=>{E.key==="Escape"&&(E.stopPropagation(),!q&&!E.defaultPrevented&&Z(E)),E.key==="Tab"&&!q&&lr(E,C)};return C.addEventListener("cancel",Z),C.addEventListener("close",H),C.addEventListener("keydown",X),()=>{C.removeEventListener("cancel",Z),C.removeEventListener("close",H),C.removeEventListener("keydown",X);const E=C.contains(document.activeElement);C.open&&C.close(),q&&pr();const K=document.activeElement;V?.isConnected&&(E||!K||K===document.body)&&V.focus({preventScroll:!0})}},[l]);const F=d.useRef(!1),N=C=>{const V=F.current&&C.target===C.currentTarget;if(F.current=!1,!(!V||u)){if(f&&!m)return _.current();ti()||R.current?.animate([{transform:"scale(1)"},{transform:"scale(1.012)"},{transform:"scale(1)"}],{duration:240,easing:"ease-out"})}};if(!l)return null;const I=h!=null?{"--ui-dlgc-w":typeof h=="number"?`${h}px`:h}:void 0;return t.jsxs("dialog",{...S,ref:L,className:["ui-dlgc",k].filter(Boolean).join(" "),style:$,role:b?"alertdialog":S.role,"aria-modal":p?!0:void 0,"aria-labelledby":P,"aria-describedby":Ue(c)?z:S["aria-describedby"],"aria-busy":m||void 0,"data-contained":p||void 0,"data-leaving":u||void 0,onPointerDown:C=>F.current=C.target===C.currentTarget,onClick:N,children:[t.jsx("style",{href:"ui-dialog-clean",precedence:"default",children:hr}),t.jsxs("div",{ref:R,className:"ui-dlgc__panel","data-size":a,"data-alert":b||void 0,tabIndex:-1,style:I,children:[t.jsxs("div",{className:"ui-dlgc__head",children:[t.jsxs("div",{className:"ui-dlgc__heading",children:[t.jsx("h2",{className:"ui-dlgc__title",id:P,children:r}),Ue(c)&&t.jsx("p",{className:"ui-dlgc__desc",id:z,children:c})]}),s&&t.jsx("button",{type:"button",className:"ui-dlgc__close","aria-label":s.label,title:s.label,onClick:s.onClick,children:t.jsx("svg",{viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",focusable:"false",children:t.jsx("path",{d:"M18 6L6.00081 17.9992M17.9992 18L6 6.00085",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round"})})})]}),Ue(v)&&t.jsx("div",{className:"ui-dlgc__body",children:v}),Ue(y)&&t.jsx("div",{className:"ui-dlgc__foot",children:y})]})]})}function Qt(e,i,r){const[c,a]=d.useState(i??!1),h=d.useRef(null),x=e!==void 0,p=x?e:c;return[p,n=>{n!==p&&(x||a(n),r?.(n))},h]}function ei(e,i,r,c){return d.isValidElement(e)?d.cloneElement(e,{"aria-haspopup":"dialog","aria-expanded":i,onClick:a=>{e.props.onClick?.(a),!a.defaultPrevented&&(c.current=a.currentTarget,r(!0))}}):null}const Ue=e=>e!=null&&typeof e!="boolean"&&e!=="",ti=()=>typeof window<"u"&&window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,dr="input, textarea, select, button, [href], [tabindex], [contenteditable='true']",ii=e=>e?[...e.querySelectorAll(dr)].filter(i=>i.tabIndex>=0&&!i.disabled&&i.getClientRects().length>0):[],pt=e=>ii(e)[0]??null;function lr(e,i){const r=ii(i);if(!r.length)return e.preventDefault();const c=r[0],a=r[r.length-1],h=document.activeElement,x=!h||!r.includes(h);e.shiftKey&&(h===c||x)?(e.preventDefault(),a.focus()):!e.shiftKey&&(h===a||x)&&(e.preventDefault(),c.focus())}let ht=0,Ce=null;function ur(){if(ht++>0)return;const e=document.documentElement,i=window.innerWidth-e.clientWidth;Ce={overflow:e.style.overflow,gutter:e.style.scrollbarGutter},e.style.overflow="hidden",i>0&&(e.style.scrollbarGutter="stable")}function pr(){if(--ht>0||!Ce)return;ht=0;const e=document.documentElement;e.style.overflow=Ce.overflow,e.style.scrollbarGutter=Ce.gutter,Ce=null}const hr=`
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
.ui-dlgc[data-leaving] { pointer-events: none; animation: ui-dlgc-scrim-out ${ut}ms ease both; }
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
  .ui-dlgc[data-leaving] .ui-dlgc__panel { animation: ui-dlgc-sheet-out ${ut}ms cubic-bezier(0.4, 0, 1, 1) both; }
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
`;G("o",Object.freeze(Object.defineProperty({__proto__:null,AlertDialog:sr,Dialog:cr},Symbol.toStringTag,{value:"Module"})));function fr({open:e,defaultOpen:i,onOpenChange:r,trigger:c,title:a,description:h,size:x="md",width:p,initialFocus:f,contained:n,children:b,footer:m,closeOnBackdrop:s=!0,closeButton:y=!0,closeLabel:v="Close",...k}){const[$,S,T]=ri(e,i,r);return t.jsxs(t.Fragment,{children:[oi(c,$,S,T),t.jsx(ai,{...k,open:$,onDismiss:()=>S(!1),title:a,description:h,size:x,width:p,initialFocus:f,contained:n,closeOnBackdrop:s,opener:T,close:y?{label:v,onClick:()=>S(!1)}:void 0,footer:m,children:b})]})}function gr({open:e,defaultOpen:i,onOpenChange:r,trigger:c,title:a,description:h,size:x="sm",width:p,initialFocus:f,contained:n,children:b,confirmLabel:m="Confirm",cancelLabel:s="Cancel",onConfirm:y,onCancel:v,danger:k,...$}){const[S,T,P]=ri(e,i,r),[z,L]=d.useState(!1),R=d.useRef(null),_=()=>{z||(v?.(),T(!1))},D=async()=>{if(z)return;const o=y?.();if(!o||typeof o.then!="function")return T(!1);L(!0);try{await o,T(!1)}catch{}finally{L(!1)}};return t.jsxs(t.Fragment,{children:[oi(c,S,T,P),t.jsx(ai,{...$,alert:!0,open:S,onDismiss:_,title:a,description:h,size:x,width:p,initialFocus:f??R,contained:n,closeOnBackdrop:!1,busy:z,opener:P,footer:t.jsxs(t.Fragment,{children:[t.jsx("button",{ref:R,type:"button",className:"ui-dlg__btn",disabled:z,onClick:_,children:s}),t.jsxs("button",{type:"button",className:"ui-dlg__btn","data-tone":k?"danger":"primary","data-busy":z||void 0,"aria-disabled":z||void 0,onClick:D,children:[t.jsx("span",{className:"ui-dlg__btn-label",children:m}),z&&t.jsx("span",{className:"ui-dlg__spin","aria-hidden":"true"})]})]}),children:b})]})}const ft=200;function ai({open:e,onDismiss:i,title:r,description:c,size:a="md",width:h,initialFocus:x,contained:p,closeOnBackdrop:f,opener:n,alert:b,busy:m,close:s,footer:y,children:v,className:k,style:$,...S}){const T=d.useId(),P=`${T}-title`,z=`${T}-desc`,L=d.useRef(null),R=d.useRef(null),_=d.useRef(i);_.current=i;const D=d.useRef(m);D.current=m;const o=d.useRef(e),[l,j]=d.useState(e),[u,w]=d.useState(!1),[M,O]=d.useState(e);e!==M&&(O(e),e?(j(!0),w(!1)):l&&w(!0)),d.useEffect(()=>{if(!u)return;const C=window.setTimeout(()=>{j(!1),w(!1)},ni()?0:ft);return()=>window.clearTimeout(C)},[u]),d.useLayoutEffect(()=>{const C=L.current;if(!l||!C)return;const V=n.current??document.activeElement;n.current=null;const q=!p;C.open||(q?C.showModal():C.show()),q&&br(),(q||!o.current)&&(x?.current??C.querySelector("[data-autofocus]")??gt(C.querySelector(".ui-dlg__body"))??gt(C.querySelector(".ui-dlg__foot"))??gt(C)??R.current)?.focus({preventScroll:!0}),o.current=!1;const Z=E=>{E.preventDefault(),D.current||_.current()},H=()=>{if(!C.open){if(!D.current)return _.current();q?C.showModal():C.show()}},X=E=>{E.key==="Escape"&&(E.stopPropagation(),!q&&!E.defaultPrevented&&Z(E)),E.key==="Tab"&&!q&&mr(E,C)};return C.addEventListener("cancel",Z),C.addEventListener("close",H),C.addEventListener("keydown",X),()=>{C.removeEventListener("cancel",Z),C.removeEventListener("close",H),C.removeEventListener("keydown",X);const E=C.contains(document.activeElement);C.open&&C.close(),q&&vr();const K=document.activeElement;V?.isConnected&&(E||!K||K===document.body)&&V.focus({preventScroll:!0})}},[l]);const F=d.useRef(!1),N=C=>{const V=F.current&&C.target===C.currentTarget;if(F.current=!1,!(!V||u)){if(f&&!m)return _.current();ni()||R.current?.animate([{transform:"scale(1)"},{transform:"scale(1.012)"},{transform:"scale(1)"}],{duration:240,easing:"ease-out"})}};if(!l)return null;const I=h!=null?{"--ui-dlg-w":typeof h=="number"?`${h}px`:h}:void 0;return t.jsxs("dialog",{...S,ref:L,className:["ui-dlg",k].filter(Boolean).join(" "),style:$,role:b?"alertdialog":S.role,"aria-modal":p?!0:void 0,"aria-labelledby":P,"aria-describedby":We(c)?z:S["aria-describedby"],"aria-busy":m||void 0,"data-contained":p||void 0,"data-leaving":u||void 0,onPointerDown:C=>F.current=C.target===C.currentTarget,onClick:N,children:[t.jsx("style",{href:"ui-dialog",precedence:"default",children:_r}),t.jsxs("div",{ref:R,className:"ui-dlg__panel","data-size":a,"data-alert":b||void 0,tabIndex:-1,style:I,children:[t.jsxs("div",{className:"ui-dlg__card",children:[t.jsxs("div",{className:"ui-dlg__head",children:[t.jsxs("div",{className:"ui-dlg__heading",children:[t.jsx("h2",{className:"ui-dlg__title",id:P,children:r}),We(c)&&t.jsx("p",{className:"ui-dlg__desc",id:z,children:c})]}),s&&t.jsx("button",{type:"button",className:"ui-dlg__close","aria-label":s.label,title:s.label,onClick:s.onClick,children:t.jsx("svg",{viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",focusable:"false",children:t.jsx("path",{d:"M18 6L6.00081 17.9992M17.9992 18L6 6.00085",stroke:"currentColor",strokeWidth:"1.75",strokeLinecap:"round",strokeLinejoin:"round"})})})]}),We(v)&&t.jsx("div",{className:"ui-dlg__body",children:v})]}),We(y)&&t.jsx("div",{className:"ui-dlg__foot",children:y})]})]})}function ri(e,i,r){const[c,a]=d.useState(i??!1),h=d.useRef(null),x=e!==void 0,p=x?e:c;return[p,n=>{n!==p&&(x||a(n),r?.(n))},h]}function oi(e,i,r,c){return d.isValidElement(e)?d.cloneElement(e,{"aria-haspopup":"dialog","aria-expanded":i,onClick:a=>{e.props.onClick?.(a),!a.defaultPrevented&&(c.current=a.currentTarget,r(!0))}}):null}const We=e=>e!=null&&typeof e!="boolean"&&e!=="",ni=()=>typeof window<"u"&&window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,xr="input, textarea, select, button, [href], [tabindex], [contenteditable='true']",ci=e=>e?[...e.querySelectorAll(xr)].filter(i=>i.tabIndex>=0&&!i.disabled&&i.getClientRects().length>0):[],gt=e=>ci(e)[0]??null;function mr(e,i){const r=ci(i);if(!r.length)return e.preventDefault();const c=r[0],a=r[r.length-1],h=document.activeElement,x=!h||!r.includes(h);e.shiftKey&&(h===c||x)?(e.preventDefault(),a.focus()):!e.shiftKey&&(h===a||x)&&(e.preventDefault(),c.focus())}let xt=0,$e=null;function br(){if(xt++>0)return;const e=document.documentElement,i=window.innerWidth-e.clientWidth;$e={overflow:e.style.overflow,gutter:e.style.scrollbarGutter},e.style.overflow="hidden",i>0&&(e.style.scrollbarGutter="stable")}function vr(){if(--xt>0||!$e)return;xt=0;const e=document.documentElement;e.style.overflow=$e.overflow,e.style.scrollbarGutter=$e.gutter,$e=null}const _r=`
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
.ui-dlg[data-leaving] { pointer-events: none; animation: ui-dlg-scrim-out ${ft}ms ease both; }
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
  .ui-dlg[data-leaving] .ui-dlg__panel { animation: ui-dlg-sheet-out ${ft}ms cubic-bezier(0.4, 0, 1, 1) both; }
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
`;G("p",Object.freeze(Object.defineProperty({__proto__:null,AlertDialog:gr,Dialog:fr},Symbol.toStringTag,{value:"Module"})))})}}));
