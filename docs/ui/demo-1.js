System.register(["./runtime.js"],(function(B,Zi){"use strict";var d,t;return{setters:[ie=>{d=ie.r,t=ie.j}],execute:(function(){function ie({variant:e="primary",size:i="md",loading:n=!1,icon:c,iconRight:a,children:l,className:x,disabled:h,onClick:p,onPointerEnter:f,type:w="button",ref:v,...s}){const y=typeof l=="string"?l:void 0,k=l!=null&&l!==!1&&l!=="",m=!k&&!!(c||a),N=Ze.includes(e)?e:"primary",S=Je.includes(i)?i:"md",E=d.useRef(null),T=d.useRef(0),[M,z]=d.useState(!1);d.useEffect(()=>z(!0),[]);const I=y??"label",_=n&&c?"spinner":Ne(c),$=Ne(a),r=`${I}|${_}|${$}`,u=d.useRef(r);return d.useLayoutEffect(()=>{const b=E.current;if(!b)return;const o=b.getBoundingClientRect().width,g=T.current,C=u.current!==r;T.current=o,u.current=r,!(!C||!g||Math.abs(g-o)<.5)&&(window.matchMedia("(prefers-reduced-motion: reduce)").matches||b.animate([{width:`${g}px`},{width:`${o}px`}],{duration:480,easing:"cubic-bezier(0.25, 1, 0.5, 1)"}))}),t.jsxs(t.Fragment,{children:[t.jsx("style",{href:"ui-button-clean",precedence:"default",children:et}),t.jsxs("button",{type:w,className:["ui-buttonc",x].filter(Boolean).join(" "),"data-variant":N,"data-size":S,"data-loading":n||void 0,"data-icon-only":m||void 0,"data-icon-left":!m&&!!c||void 0,"data-icon-right":!m&&!!a||void 0,"data-ready":M||void 0,ref:b=>{E.current=b,typeof v=="function"?v(b):v&&(v.current=b)},disabled:h,"aria-busy":n||void 0,"aria-disabled":n||void 0,onClick:b=>{if(n){b.preventDefault();return}p?.(b)},onPointerEnter:b=>{const o=b.currentTarget.querySelector(".ui-buttonc__label");o&&y&&!s.title&&(o.title=o.scrollWidth>o.clientWidth+1?y:""),f?.(b)},...s,children:[c&&t.jsx("span",{className:"ui-buttonc__icon","aria-hidden":"true",onErrorCapture:je,children:n?t.jsx(Ge,{}):c},`icon-${_}`),k&&t.jsx("span",{className:"ui-buttonc__label","data-text":y,dir:"auto",children:l},`label-${I}`),a&&t.jsx("span",{className:"ui-buttonc__icon","aria-hidden":"true",onErrorCapture:je,children:a},`icon-right-${$}`)]})]})}const Ze=["primary","secondary","ghost","destructive"],Je=["sm","md","lg"],je=e=>{e.target instanceof HTMLImageElement&&(e.target.style.visibility="hidden")},Ge=()=>t.jsxs("svg",{className:"ui-buttonc__spinner",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",children:[t.jsx("circle",{cx:"12",cy:"12",r:"8.5",opacity:.2}),t.jsx("path",{d:"M12 3.5a8.5 8.5 0 0 1 8.5 8.5"})]}),se=new WeakMap;let Qe=1;function Ne(e){if(!d.isValidElement(e)||typeof e.type=="string")return 0;const i=e.type;return se.has(i)||se.set(i,Qe++),se.get(i)}const et=`
/* Colors and motion as variables – override them on .ui-buttonc (see Theming in the docs) */
.ui-buttonc {
  --ui-btnc-title: var(--aui-ink, #000);
  --ui-btnc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-btnc-muted: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-btnc-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-btnc-solid: var(--aui-primary, rgba(0, 0, 0, 0.88));
  --ui-btnc-solid-hover: rgba(0, 0, 0, 0.8);
  --ui-btnc-on-solid: var(--aui-on-primary, #fcfcfc);
  --ui-btnc-surface: var(--aui-surface, #ffffff);
  --ui-btnc-shadow: 0 0 0 0.5px var(--aui-border, rgba(0, 0, 0, 0.06)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-btnc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.1)), 0 1px 1px -1px rgba(0, 0, 0, 0.12), 0 1px 3px 0 rgba(0, 0, 0, 0.07);
  --ui-btnc-wash: rgba(0, 0, 0, 0.03);
  --ui-btnc-danger: var(--aui-danger, #c4320a);
  --ui-btnc-danger-bg: color-mix(in srgb, var(--aui-red, #f04438) 8%, transparent);
  --ui-btnc-danger-bg-hover: color-mix(in srgb, var(--aui-red, #f04438) 12%, transparent);
  --ui-btnc-shine: rgba(255, 255, 255, 0.82);
  --ui-btnc-shine-on-solid: #ffffff;
  --ui-btnc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-btnc-ease: cubic-bezier(0.22, 1, 0.36, 1);
  --ui-btnc-load: 650ms;

  --h: 28px;
  --px: 10px;
  --gap: 6px;
  --fs: 13px;
  --lh: 20px;
  --icon: 16px;
  --radius: var(--aui-radius, 6px);

  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--gap);
  box-sizing: border-box;
  height: var(--h);
  padding: 0 var(--px);
  margin: 0;
  border: 0;
  border-radius: var(--radius);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: var(--fs);
  font-weight: 500;
  line-height: var(--lh);
  letter-spacing: 0;
  max-width: 100%;
  min-width: 0;
  white-space: nowrap;
  text-decoration: none;
  cursor: pointer;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  -webkit-font-smoothing: antialiased;
  transition:
    background-color 140ms ease,
    color 140ms ease,
    box-shadow 140ms ease,
    transform 160ms var(--ui-btnc-ease),
    opacity 140ms ease;
}

/* Sizes: 24 · 28 · 32 high (taller on touch screens, see below) */
.ui-buttonc[data-size="sm"] {
  --h: 24px;
  --px: 8px;
  --gap: 4px;
  --fs: 12px;
  --lh: 16px;
  --icon: 14px;
  --radius: var(--aui-radius, 6px);
}
.ui-buttonc[data-size="lg"] {
  --h: 32px;
  --px: 12px;
  --gap: 6px;
  --fs: 13px;
  --icon: 16px;
  --radius: var(--aui-radius, 6px);
}
/* Touch screens: every size grows to a comfortable tap height – 32 · 34 · 36 – the look stays the same */
@media (pointer: coarse) {
  .ui-buttonc[data-size="sm"] { --h: 32px; }
  .ui-buttonc[data-size="md"] { --h: 34px; }
  .ui-buttonc[data-size="lg"] { --h: 36px; }
}
/* An icon sits closer to the edge than the text, so both look evenly spaced */
.ui-buttonc[data-icon-left] {
  padding-left: calc(var(--px) - 2px);
}
.ui-buttonc[data-icon-right] {
  padding-right: calc(var(--px) - 2px);
}
.ui-buttonc[data-icon-only] {
  width: var(--h);
  padding: 0;
}

/* primary: a dark chip */
.ui-buttonc[data-variant="primary"] {
  background: var(--ui-btnc-solid);
  color: var(--ui-btnc-on-solid);
}
.ui-buttonc[data-variant="primary"]:hover:not(:disabled) {
  background: var(--ui-btnc-solid-hover);
}

/* secondary: white with the card's hairline shadow */
.ui-buttonc[data-variant="secondary"] {
  background: var(--ui-btnc-surface);
  color: var(--ui-btnc-title);
  box-shadow: var(--ui-btnc-shadow);
}
.ui-buttonc[data-variant="secondary"] .ui-buttonc__icon {
  color: var(--ui-btnc-icon);
}
.ui-buttonc[data-variant="secondary"]:hover:not(:disabled) {
  box-shadow: var(--ui-btnc-shadow-hover);
}

/* ghost: a muted label, a soft wash appears on hover */
.ui-buttonc[data-variant="ghost"] {
  background: transparent;
  color: var(--ui-btnc-muted);
}
.ui-buttonc[data-variant="ghost"] .ui-buttonc__icon {
  color: var(--ui-btnc-icon);
}
.ui-buttonc[data-variant="ghost"]:hover:not(:disabled) {
  background: var(--ui-btnc-wash);
  color: var(--ui-btnc-ink);
}
.ui-buttonc[data-variant="ghost"]:hover:not(:disabled) .ui-buttonc__icon {
  color: var(--ui-btnc-ink);
}

/* destructive: red label on a minimal red fill, no stroke */
.ui-buttonc[data-variant="destructive"] {
  background: var(--ui-btnc-danger-bg);
  color: var(--ui-btnc-danger);
}
.ui-buttonc[data-variant="destructive"]:hover:not(:disabled) {
  background: var(--ui-btnc-danger-bg-hover);
}

.ui-buttonc .ui-buttonc__icon {
  transition: color 140ms ease;
}
.ui-buttonc:active:not(:disabled):not([data-loading]) {
  transform: scale(0.97);
}
.ui-buttonc:focus-visible {
  outline: 2px solid var(--ui-btnc-focus);
  outline-offset: 2px;
}
.ui-buttonc:disabled {
  opacity: 0.4;
  cursor: default;
}
.ui-buttonc[data-loading] {
  cursor: default;
}

.ui-buttonc__icon {
  display: grid;
  place-items: center;
  flex: none;
  width: var(--icon);
  height: var(--icon);
}
.ui-buttonc__icon {
  overflow: hidden;
}
.ui-buttonc__icon > svg,
.ui-buttonc__icon > img {
  display: block;
  width: 100%;
  height: 100%;
}
.ui-buttonc__icon > img {
  object-fit: contain;
}

/* Morph: the button clips while its width glides; changed parts blur in */
.ui-buttonc {
  overflow: clip;
}
.ui-buttonc[data-ready] .ui-buttonc__label {
  animation: ui-buttonc-label-in 480ms cubic-bezier(0.25, 1, 0.5, 1) both;
}
.ui-buttonc[data-ready] .ui-buttonc__icon {
  animation: ui-buttonc-icon-in 520ms cubic-bezier(0.25, 1, 0.5, 1) both;
}

/* Loading: a light band sweeps across a copy of the dimmed label */
/* A label too long for its parent ends in "…" – the full text shows on hover */
.ui-buttonc__label {
  position: relative;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ui-buttonc__label::after {
  content: attr(data-text);
  content: attr(data-text) / "";
  position: absolute;
  inset: 0;
  white-space: nowrap;
  color: transparent;
  background: linear-gradient(90deg, transparent 38%, var(--ui-btnc-shine) 50%, transparent 62%) 100% 0 / 300% 100%
    no-repeat;
  -webkit-background-clip: text;
  background-clip: text;
  opacity: 0;
  pointer-events: none;
}
.ui-buttonc[data-variant="primary"] .ui-buttonc__label::after {
  --ui-btnc-shine: var(--ui-btnc-shine-on-solid);
}
.ui-buttonc[data-loading] .ui-buttonc__label {
  color: color-mix(in srgb, currentColor 50%, transparent);
}
.ui-buttonc[data-loading] .ui-buttonc__label::after {
  opacity: 1;
  animation: ui-buttonc-sweep calc(var(--ui-btnc-load) * 1.6) linear infinite;
}
.ui-buttonc__spinner {
  animation: ui-buttonc-spin 900ms linear infinite;
}

@keyframes ui-buttonc-label-in {
  from {
    opacity: 0;
    filter: blur(3px);
    transform: translateY(25%);
  }
}
@keyframes ui-buttonc-icon-in {
  from {
    opacity: 0;
    filter: blur(2px);
    transform: scale(0.7);
  }
}

@keyframes ui-buttonc-spin {
  to {
    transform: rotate(1turn);
  }
}

@keyframes ui-buttonc-sweep {
  from {
    background-position: 100% 0;
  }
  to {
    background-position: 0% 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ui-buttonc[data-ready] .ui-buttonc__label,
  .ui-buttonc[data-ready] .ui-buttonc__icon {
    animation: none;
  }
  .ui-buttonc {
    transition-duration: 1ms;
  }
  .ui-buttonc[data-loading] .ui-buttonc__label::after {
    animation: none;
    opacity: 0;
  }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-buttonc {
  /* primary inverts: a light chip with dark text */
  --ui-btnc-solid: var(--aui-primary, rgba(255, 255, 255, 0.9));
  --ui-btnc-solid-hover: rgba(255, 255, 255, 0.82);
  --ui-btnc-on-solid: var(--aui-on-primary, #161618);
  --ui-btnc-shine-on-solid: #ffffff;

  --ui-btnc-title: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-btnc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-btnc-muted: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-btnc-icon: var(--aui-muted, rgba(255, 255, 255, 0.5));
  --ui-btnc-surface: var(--aui-surface, #1c1c1e);
  --ui-btnc-shadow: 0 0 0 0.5px var(--aui-border, rgba(255, 255, 255, 0.1)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-btnc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.16)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-btnc-wash: rgba(255, 255, 255, 0.06);
  --ui-btnc-danger: var(--aui-danger, #ff8a7a);
  --ui-btnc-danger-bg: color-mix(in srgb, var(--aui-red, #ff6b5f) 14%, transparent);
  --ui-btnc-danger-bg-hover: color-mix(in srgb, var(--aui-red, #ff6b5f) 20%, transparent);
  --ui-btnc-shine: #ffffff;
  --ui-btnc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}

/* Hover of the primary button follows its fill – also a brand color from --aui-primary. Browsers without
   color-mix() (Safari before 16.2) keep the fixed hover above */
@supports (color: color-mix(in srgb, red 50%, transparent)) {
  .ui-buttonc {
    --ui-btnc-solid-hover: color-mix(in srgb, var(--ui-btnc-solid) 91%, transparent);
  }
}
`;B("b",Object.freeze(Object.defineProperty({__proto__:null,Button:ie},Symbol.toStringTag,{value:"Module"})));function tt({variant:e="primary",size:i="md",loading:n=!1,icon:c,iconRight:a,children:l,className:x,disabled:h,onClick:p,onPointerEnter:f,type:w="button",ref:v,...s}){const y=typeof l=="string"?l:void 0,k=l!=null&&l!==!1&&l!=="",m=!k&&!!(c||a),N=it.includes(e)?e:"primary",S=at.includes(i)?i:"md",E=d.useRef(null),T=d.useRef(0),[M,z]=d.useState(!1);d.useEffect(()=>z(!0),[]);const I=y??"label",_=n&&c?"spinner":Ce(c),$=Ce(a),r=`${I}|${_}|${$}`,u=d.useRef(r);return d.useLayoutEffect(()=>{const b=E.current;if(!b)return;const o=b.getBoundingClientRect().width,g=T.current,C=u.current!==r;T.current=o,u.current=r,!(!C||!g||Math.abs(g-o)<.5)&&(window.matchMedia("(prefers-reduced-motion: reduce)").matches||b.animate([{width:`${g}px`},{width:`${o}px`}],{duration:480,easing:"cubic-bezier(0.25, 1, 0.5, 1)"}))}),t.jsxs(t.Fragment,{children:[t.jsx("style",{href:"ui-button",precedence:"default",children:ot}),t.jsxs("button",{type:w,className:["ui-button",x].filter(Boolean).join(" "),"data-variant":N,"data-size":S,"data-loading":n||void 0,"data-icon-only":m||void 0,"data-ready":M||void 0,ref:b=>{E.current=b,typeof v=="function"?v(b):v&&(v.current=b)},disabled:h,"aria-busy":n||void 0,"aria-disabled":n||void 0,onClick:b=>{if(n){b.preventDefault();return}p?.(b)},onPointerEnter:b=>{const o=b.currentTarget.querySelector(".ui-button__label");o&&y&&!s.title&&(o.title=o.scrollWidth>o.clientWidth+1?y:""),f?.(b)},...s,children:[c&&t.jsx("span",{className:"ui-button__icon","aria-hidden":"true",onErrorCapture:Se,children:n?t.jsx(rt,{}):c},`icon-${_}`),k&&t.jsx("span",{className:"ui-button__label","data-text":y,dir:"auto",children:l},`label-${I}`),a&&t.jsx("span",{className:"ui-button__icon","aria-hidden":"true",onErrorCapture:Se,children:a},`icon-right-${$}`)]})]})}const it=["primary","secondary","ghost","destructive"],at=["sm","md","lg"],Se=e=>{e.target instanceof HTMLImageElement&&(e.target.style.visibility="hidden")},rt=()=>t.jsxs("svg",{className:"ui-button__spinner",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",children:[t.jsx("circle",{cx:"12",cy:"12",r:"8.5",opacity:.2}),t.jsx("path",{d:"M12 3.5a8.5 8.5 0 0 1 8.5 8.5"})]}),ue=new WeakMap;let nt=1;function Ce(e){if(!d.isValidElement(e)||typeof e.type=="string")return 0;const i=e.type;return ue.has(i)||ue.set(i,nt++),ue.get(i)}const ot=`
/* Colors and motion as variables – override them on .ui-button (see Theming in the docs) */
.ui-button {
  --ui-btn-ink: var(--aui-ink, #171717);
  --ui-btn-on-ink: #fafafa;
  --ui-btn-dark-top: #323137;
  --ui-btn-dark-bottom: #201e25;
  --ui-btn-dark-hover-top: #3c3b42;
  --ui-btn-dark-hover-bottom: #29272f;
  --ui-btn-edge-top: #4b4951;
  --ui-btn-edge-mid: #31303a;
  --ui-btn-edge-bottom: #18171b;
  --ui-btn-ring: #0d0d0d;
  --ui-btn-dark-shadow: rgba(0, 0, 0, 0.1);
  --ui-btn-surface: var(--aui-surface, #ffffff);
  --ui-btn-surface-hover: #fafafa;
  --ui-btn-surface-shadow: rgba(0, 0, 0, 0.06);
  --ui-btn-line: var(--aui-border, #e5e5e5);
  --ui-btn-muted: var(--aui-muted, #737373);
  --ui-btn-hover: #404040;
  --ui-btn-fill: #f0f0f0;
  --ui-btn-shine: rgba(255, 255, 255, 0.82);
  --ui-btn-shine-on-ink: rgba(255, 255, 255, 0.95);
  --ui-btn-danger: var(--aui-danger, #c4320a);
  --ui-btn-danger-bg: #ffe9e6;
  --ui-btn-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-btn-ease: cubic-bezier(0.22, 1, 0.36, 1);
  --ui-btn-load: 650ms;

  --h: 40px;
  --px: 16px;
  --gap: 8px;
  --fs: 14px;
  --icon: 18px;
  --radius: var(--aui-radius, 12px);

  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--gap);
  height: var(--h);
  padding: 0 var(--px);
  margin: 0;
  border: 1px solid transparent;
  border-radius: var(--radius);
  font-family: var(--aui-font, "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: var(--fs);
  font-weight: 500;
  line-height: 1;
  letter-spacing: -0.01em;
  max-width: 100%;
  min-width: 0;
  white-space: nowrap;
  text-decoration: none;
  cursor: pointer;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  -webkit-font-smoothing: antialiased;
  transition:
    background-color 160ms ease,
    border-color 160ms ease,
    color 160ms ease,
    box-shadow 160ms ease,
    transform 160ms var(--ui-btn-ease),
    opacity 160ms ease;
}

.ui-button[data-size="sm"] {
  --h: 32px;
  --px: 12px;
  --gap: 6px;
  --fs: 13px;
  --icon: 16px;
  --radius: calc(var(--aui-radius, 12px) - 2px);
}
.ui-button[data-size="lg"] {
  --h: 48px;
  --px: 20px;
  --gap: 10px;
  --fs: 15px;
  --icon: 20px;
  --radius: calc(var(--aui-radius, 12px) + 2px);
}
.ui-button[data-icon-only] {
  width: var(--h);
  padding: 0;
}

/* primary: like the send button */
/* primary: a dark gradient with a light edge running down the border and a 1px ring */
.ui-button[data-variant="primary"] {
  background:
    linear-gradient(var(--ui-btn-dark-top), var(--ui-btn-dark-bottom)) padding-box,
    linear-gradient(var(--ui-btn-edge-top), var(--ui-btn-edge-mid), var(--ui-btn-edge-bottom)) border-box;
  color: var(--ui-btn-on-ink);
  box-shadow:
    0 0 0 1px var(--ui-btn-ring),
    0 2px 4px var(--ui-btn-dark-shadow);
}
.ui-button[data-variant="primary"]:hover:not(:disabled) {
  background:
    linear-gradient(var(--ui-btn-dark-hover-top), var(--ui-btn-dark-hover-bottom)) padding-box,
    linear-gradient(var(--ui-btn-edge-top), var(--ui-btn-edge-mid), var(--ui-btn-edge-bottom)) border-box;
}

/* secondary: white with the card outline */
.ui-button[data-variant="secondary"] {
  background: var(--ui-btn-surface);
  border-color: var(--ui-btn-line);
  color: var(--ui-btn-ink);
  box-shadow: 0 1px 2px var(--ui-btn-surface-shadow);
}
.ui-button[data-variant="secondary"]:hover:not(:disabled) {
  background: var(--ui-btn-surface-hover);
}

/* ghost: a muted label, the gray layer appears on hover */
.ui-button[data-variant="ghost"] {
  background: transparent;
  color: var(--ui-btn-muted);
}
.ui-button[data-variant="ghost"]:hover:not(:disabled) {
  background: var(--ui-btn-fill);
  color: var(--ui-btn-hover);
}

/* destructive: red label on a light red fill */
.ui-button[data-variant="destructive"] {
  background: var(--ui-btn-danger-bg);
  color: var(--ui-btn-danger);
}
.ui-button[data-variant="destructive"]:hover:not(:disabled) {
  background: color-mix(in srgb, var(--ui-btn-danger-bg) 88%, var(--ui-btn-danger));
}
.ui-button[data-variant="destructive"] .ui-button__label::after {
  --ui-btn-shine: rgba(255, 255, 255, 0.82);
}

.ui-button:active:not(:disabled):not([data-loading]) {
  transform: scale(0.97);
}
.ui-button:focus-visible {
  outline: 2px solid var(--ui-btn-focus);
  outline-offset: 2px;
}
.ui-button:disabled {
  opacity: 0.4;
  cursor: default;
}
.ui-button[data-loading] {
  cursor: default;
}

.ui-button__icon {
  display: grid;
  place-items: center;
  flex: none;
  width: var(--icon);
  height: var(--icon);
}
.ui-button__icon {
  overflow: hidden;
}
.ui-button__icon > svg,
.ui-button__icon > img {
  display: block;
  width: 100%;
  height: 100%;
}
.ui-button__icon > img {
  object-fit: contain;
}

/* Morph: the button clips while its width glides; changed parts blur in */
.ui-button {
  overflow: clip;
}
.ui-button[data-ready] .ui-button__label {
  animation: ui-button-label-in 480ms cubic-bezier(0.25, 1, 0.5, 1) both;
}
.ui-button[data-ready] .ui-button__icon {
  animation: ui-button-icon-in 520ms cubic-bezier(0.25, 1, 0.5, 1) both;
}

/* Loading: a band sweeps across a copy of the label, like "Request approval" in the Chat Composer */
/* A label too long for its parent ends in "…" – the full text shows on hover */
.ui-button__label {
  position: relative;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  /* Room for descenders now that the label clips */
  line-height: normal;
}
.ui-button__label::after {
  content: attr(data-text);
  content: attr(data-text) / "";
  position: absolute;
  inset: 0;
  white-space: nowrap;
  color: transparent;
  background: linear-gradient(90deg, transparent 38%, var(--ui-btn-shine) 50%, transparent 62%) 100% 0 / 300% 100%
    no-repeat;
  -webkit-background-clip: text;
  background-clip: text;
  opacity: 0;
  pointer-events: none;
}
.ui-button[data-variant="primary"] .ui-button__label::after {
  --ui-btn-shine: var(--ui-btn-shine-on-ink);
}
.ui-button[data-loading] .ui-button__label {
  color: color-mix(in srgb, currentColor 55%, transparent);
}
.ui-button[data-loading] .ui-button__label::after {
  opacity: 1;
  animation: ui-button-sweep calc(var(--ui-btn-load) * 1.6) linear infinite;
}
.ui-button__spinner {
  animation: ui-button-spin 900ms linear infinite;
}

@keyframes ui-button-label-in {
  from {
    opacity: 0;
    filter: blur(3px);
    transform: translateY(25%);
  }
}
@keyframes ui-button-icon-in {
  from {
    opacity: 0;
    filter: blur(2px);
    transform: scale(0.7);
  }
}

@keyframes ui-button-spin {
  to {
    transform: rotate(1turn);
  }
}

@keyframes ui-button-sweep {
  from {
    background-position: 100% 0;
  }
  to {
    background-position: 0% 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ui-button[data-ready] .ui-button__label,
  .ui-button[data-ready] .ui-button__icon {
    animation: none;
  }
  .ui-button {
    transition-duration: 1ms;
  }
  .ui-button[data-loading] .ui-button__label::after {
    animation: none;
    opacity: 0;
  }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-button {
  /* primary inverts: a light gradient with dark text */
  --ui-btn-on-ink: #121213;
  --ui-btn-dark-top: #f4f4f5;
  --ui-btn-dark-bottom: #e4e4e7;
  --ui-btn-dark-hover-top: #ffffff;
  --ui-btn-dark-hover-bottom: #ececef;
  --ui-btn-edge-top: #ffffff;
  --ui-btn-edge-mid: #ececef;
  --ui-btn-edge-bottom: #d4d4d8;
  --ui-btn-ring: rgba(0, 0, 0, 0.6);
  --ui-btn-dark-shadow: rgba(0, 0, 0, 0.4);
  --ui-btn-shine-on-ink: rgba(255, 255, 255, 0.9);

  --ui-btn-ink: var(--aui-ink, #ededed);
  --ui-btn-surface: var(--aui-surface, #232326);
  --ui-btn-surface-hover: #2a2a2d;
  --ui-btn-surface-shadow: rgba(0, 0, 0, 0.4);
  --ui-btn-line: var(--aui-border, rgba(255, 255, 255, 0.1));
  --ui-btn-muted: var(--aui-muted, #8f8f8f);
  --ui-btn-hover: #ededed;
  --ui-btn-fill: rgba(255, 255, 255, 0.06);
  --ui-btn-shine: rgba(237, 237, 237, 0.95);
  --ui-btn-danger: var(--aui-danger, #ff8a7a);
  --ui-btn-danger-bg: color-mix(in srgb, var(--aui-red, #ff6b5f) 16%, transparent);
  --ui-btn-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;B("a",Object.freeze(Object.defineProperty({__proto__:null,Button:tt},Symbol.toStringTag,{value:"Module"})));function ct({as:e="div",interactive:i,selected:n,className:c,children:a,...l}){const x=["div","section","article","li"].includes(e)?e:"div";return t.jsxs(t.Fragment,{children:[t.jsx("style",{href:"ui-card-clean",precedence:"default",children:dt}),t.jsx(x,{className:["ui-crdc",c].filter(Boolean).join(" "),"data-interactive":i?"":void 0,"data-selected":n?"":void 0,...l,children:a})]})}function st({title:e,description:i,icon:n,action:c,titleAs:a="h3",className:l,children:x,...h}){const p=["h2","h3","h4","p"].includes(a)?a:"h3",f=w=>w!=null&&w!==!1&&w!=="";return t.jsxs("div",{className:["ui-crdc__head",l].filter(Boolean).join(" "),...h,children:[f(n)&&t.jsx("span",{className:"ui-crdc__icon",children:n}),t.jsxs("div",{className:"ui-crdc__titles",children:[f(e)&&t.jsx(p,{className:"ui-crdc__title",children:e}),f(i)&&t.jsx("p",{className:"ui-crdc__desc",children:i}),x]}),f(c)&&t.jsx("div",{className:"ui-crdc__action",children:c})]})}function ut({className:e,...i}){return t.jsx("div",{className:["ui-crdc__body",e].filter(Boolean).join(" "),...i})}function lt({className:e,...i}){return t.jsx("div",{className:["ui-crdc__foot",e].filter(Boolean).join(" "),...i})}const dt=`
/* Colors as variables – override them on .ui-crdc (see Theming in the docs) */
.ui-crdc {
  --ui-crdc-surface: var(--aui-surface, #ffffff);
  --ui-crdc-strong: var(--aui-ink, #000000);
  --ui-crdc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-crdc-muted: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-crdc-shadow: var(--aui-shadow-card, 0 0 0 0.5px var(--aui-border, rgba(0, 0, 0, 0.06)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05));
  --ui-crdc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.1)), 0 2px 6px -1px rgba(0, 0, 0, 0.08), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-crdc-selected: color-mix(in srgb, var(--ui-crdc-ink) 3.5%, var(--ui-crdc-surface));
  --ui-crdc-shadow-selected: 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.14)), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-crdc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-crdc-radius: var(--aui-radius-lg, 10px);
  --ui-crdc-pad: 16px;

  position: relative;
  display: flex;
  flex-direction: column;
  gap: 12px;
  box-sizing: border-box;
  min-width: 0;
  margin: 0;
  padding: var(--ui-crdc-pad);
  border-radius: var(--ui-crdc-radius);
  background: var(--ui-crdc-surface);
  box-shadow: var(--ui-crdc-shadow);
  color: var(--ui-crdc-ink);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  text-align: start;
  list-style: none;
  -webkit-font-smoothing: antialiased;
  transition: box-shadow 160ms ease, background-color 160ms ease;
}
.ui-crdc *, .ui-crdc *::before, .ui-crdc *::after { box-sizing: border-box; }

/* ----- Header: icon · title and quiet line · action ----- */
.ui-crdc__head { display: flex; align-items: flex-start; gap: 12px; min-width: 0; }
.ui-crdc__icon { display: flex; flex: none; align-items: center; justify-content: center; min-width: 20px; min-height: 20px; color: var(--ui-crdc-muted); }
/* A larger icon tile sits beside both lines; a 16px icon on the title's line */
.ui-crdc__icon > svg { display: block; width: 16px; height: 16px; }
.ui-crdc__titles { display: grid; flex: 1; gap: 2px; min-width: 0; }
.ui-crdc__title { margin: 0; font-size: 13px; line-height: 20px; font-weight: 500; letter-spacing: 0; color: var(--ui-crdc-strong); overflow-wrap: anywhere; }
.ui-crdc__desc { margin: 0; font-size: 13px; line-height: 20px; color: var(--ui-crdc-muted); overflow-wrap: anywhere; }
/* The action sits on the title's line, centred on it – a 28px button reaches 4px above and below */
.ui-crdc__action { display: flex; flex: none; align-items: center; gap: 4px; height: 20px; }

/* ----- Content and footer ----- */
.ui-crdc__body { min-width: 0; overflow-wrap: anywhere; }
.ui-crdc__foot { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; min-width: 0; min-height: 28px; font-size: 12px; line-height: 16px; color: var(--ui-crdc-muted); }

/* ----- Interactive: the whole card is a click target ----- */
.ui-crdc[data-interactive] { cursor: pointer; }
.ui-crdc[data-interactive]:hover { box-shadow: var(--ui-crdc-shadow-hover); }
/* The title's link or button reads like the title and stretches over the whole card */
.ui-crdc[data-interactive] .ui-crdc__title :is(a, button) {
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  font: inherit;
  color: inherit;
  text-align: inherit;
  text-decoration: none;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}
.ui-crdc[data-interactive] .ui-crdc__title :is(a, button)::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 0;
  border-radius: var(--ui-crdc-radius);
}
/* Other controls in the card stay clickable above the stretched title */
.ui-crdc[data-interactive] :is(a, button, input, select, textarea, label, summary, [tabindex]):not(.ui-crdc__title *) {
  position: relative;
  z-index: 1;
}
/* The ring goes around the whole card, not the title text */
.ui-crdc[data-interactive] .ui-crdc__title :is(a, button):focus-visible { outline: none; }
.ui-crdc[data-interactive] .ui-crdc__title :is(a, button):focus-visible::after {
  outline: 2px solid var(--ui-crdc-focus);
  outline-offset: 2px;
}

/* ----- Selected: a gray fill and a firmer edge, no colored ring ----- */
.ui-crdc[data-selected] { background: var(--ui-crdc-selected); box-shadow: var(--ui-crdc-shadow-selected); }
.ui-crdc[data-selected][data-interactive]:hover { box-shadow: var(--ui-crdc-shadow-selected); }

/* Touch screens: no hover lift that sticks after a tap */
@media (hover: none) {
  .ui-crdc[data-interactive]:hover:not([data-selected]) { box-shadow: var(--ui-crdc-shadow); }
}
@media (prefers-reduced-motion: reduce) {
  .ui-crdc { transition: none; }
}
/* Windows high contrast: shadows are dropped – a border keeps the card's edge */
@media (forced-colors: active) {
  .ui-crdc { border: 1px solid CanvasText; }
  .ui-crdc[data-selected] { border: 2px solid Highlight; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-crdc {
  --ui-crdc-surface: var(--aui-surface, #1b1b1e);
  --ui-crdc-strong: var(--aui-ink, #ffffff);
  --ui-crdc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-crdc-muted: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-crdc-shadow: var(--aui-shadow-card, 0 0 0 0.5px var(--aui-border, rgba(255, 255, 255, 0.1)), 0 1px 2px rgba(0, 0, 0, 0.4));
  --ui-crdc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.16)), 0 2px 6px rgba(0, 0, 0, 0.4);
  --ui-crdc-selected: color-mix(in srgb, var(--ui-crdc-ink) 6%, var(--ui-crdc-surface));
  --ui-crdc-shadow-selected: 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.2)), 0 1px 2px rgba(0, 0, 0, 0.4);
  --ui-crdc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;B("c",Object.freeze(Object.defineProperty({__proto__:null,Card:ct,CardContent:ut,CardFooter:lt,CardHeader:st},Symbol.toStringTag,{value:"Module"})));function pt({as:e="div",interactive:i,selected:n,className:c,children:a,...l}){const x=["div","section","article","li"].includes(e)?e:"div",h=d.Children.toArray(a),p=v=>d.isValidElement(v)&&v.type===$e,f=h.filter(v=>!p(v)),w=h.filter(p);return t.jsxs(t.Fragment,{children:[t.jsx("style",{href:"ui-card",precedence:"default",children:xt}),t.jsxs(x,{className:["ui-crd",c].filter(Boolean).join(" "),"data-interactive":i?"":void 0,"data-selected":n?"":void 0,...l,children:[f.length>0&&t.jsx("div",{className:"ui-crd__card",children:f}),w]})]})}function ht({title:e,description:i,icon:n,action:c,titleAs:a="h3",className:l,children:x,...h}){const p=["h2","h3","h4","p"].includes(a)?a:"h3",f=w=>w!=null&&w!==!1&&w!=="";return t.jsxs("div",{className:["ui-crd__head",l].filter(Boolean).join(" "),...h,children:[f(n)&&t.jsx("span",{className:"ui-crd__icon",children:n}),t.jsxs("div",{className:"ui-crd__titles",children:[f(e)&&t.jsx(p,{className:"ui-crd__title",children:e}),f(i)&&t.jsx("p",{className:"ui-crd__desc",children:i}),x]}),f(c)&&t.jsx("div",{className:"ui-crd__action",children:c})]})}function ft({className:e,...i}){return t.jsx("div",{className:["ui-crd__body",e].filter(Boolean).join(" "),...i})}function $e({className:e,...i}){return t.jsx("div",{className:["ui-crd__foot",e].filter(Boolean).join(" "),...i})}const xt=`
/* Colors as variables – override them on .ui-crd (see Theming in the docs) */
.ui-crd {
  --ui-crd-tray: var(--aui-subtle, #f0f0f0);
  --ui-crd-tray-selected: #e6e6e6;
  --ui-crd-surface: var(--aui-surface, #ffffff);
  --ui-crd-strong: var(--aui-ink, #171717);
  --ui-crd-ink: var(--aui-ink, #404040);
  --ui-crd-muted: var(--aui-muted, #6b6b6b);
  --ui-crd-faint: #8f8f8f;
  --ui-crd-line: var(--aui-border, #ececec);
  --ui-crd-line-strong: var(--aui-border-strong, #d9d9d9);
  --ui-crd-shadow: var(--aui-shadow-card, 0 0 0 1px var(--ui-crd-line), 0 1px 2px rgba(0, 0, 0, 0.04));
  --ui-crd-shadow-hover: 0 0 0 1px var(--ui-crd-line-strong), 0 2px 6px -1px rgba(0, 0, 0, 0.08);
  --ui-crd-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-crd-radius: calc(var(--aui-radius-lg, 16px) + 4px);
  --ui-crd-pad: 16px;

  position: relative;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  min-width: 0;
  margin: 0;
  padding: 4px;
  border-radius: var(--ui-crd-radius);
  background: var(--ui-crd-tray);
  color: var(--ui-crd-ink);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  text-align: start;
  list-style: none;
  -webkit-font-smoothing: antialiased;
  transition: background-color 160ms ease;
}
.ui-crd *, .ui-crd *::before, .ui-crd *::after { box-sizing: border-box; }

/* The white card on the tray */
.ui-crd__card {
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 0;
  padding: var(--ui-crd-pad);
  border-radius: var(--aui-radius-lg, 16px);
  background: var(--ui-crd-surface);
  box-shadow: var(--ui-crd-shadow);
  transition: box-shadow 160ms ease;
}

/* ----- Header: icon · title and quiet line · action ----- */
.ui-crd__head { display: flex; align-items: flex-start; gap: 12px; min-width: 0; }
.ui-crd__icon { display: flex; flex: none; align-items: center; justify-content: center; min-width: 20px; min-height: 20px; color: var(--ui-crd-muted); }
.ui-crd__icon > svg { display: block; width: 16px; height: 16px; }
.ui-crd__titles { display: grid; flex: 1; gap: 2px; min-width: 0; }
.ui-crd__title { margin: 0; font-size: 14px; line-height: 20px; font-weight: 500; letter-spacing: -0.01em; color: var(--ui-crd-strong); overflow-wrap: anywhere; }
.ui-crd__desc { margin: 0; font-size: 13px; line-height: 20px; color: var(--ui-crd-muted); overflow-wrap: anywhere; }
/* The action sits on the title's line, centred on it – a 32px button reaches 6px above and below */
.ui-crd__action { display: flex; flex: none; align-items: center; gap: 4px; height: 20px; }

/* ----- Content ----- */
.ui-crd__body { min-width: 0; overflow-wrap: anywhere; }

/* ----- Footer on the tray: text lines up with the card's text, a 32px button sits 6px from the tray's edges ----- */
.ui-crd__foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  min-width: 0;
  min-height: 40px;
  padding-block: 4px 0;
  padding-inline: var(--ui-crd-pad) 2px;
  font-size: 12.5px;
  line-height: 18px;
  color: var(--ui-crd-faint);
}
/* A footer alone, without a card above it */
.ui-crd__foot:first-child { padding-block: 0; }

/* ----- Interactive: the whole card is a click target ----- */
.ui-crd[data-interactive] { cursor: pointer; }
.ui-crd[data-interactive]:hover .ui-crd__card { box-shadow: var(--ui-crd-shadow-hover); }
/* The title's link or button reads like the title and stretches over the whole card */
.ui-crd[data-interactive] .ui-crd__title :is(a, button) {
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  font: inherit;
  color: inherit;
  text-align: inherit;
  text-decoration: none;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}
.ui-crd[data-interactive] .ui-crd__title :is(a, button)::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 0;
  border-radius: var(--ui-crd-radius);
}
/* Other controls in the card stay clickable above the stretched title */
.ui-crd[data-interactive] :is(a, button, input, select, textarea, label, summary, [tabindex]):not(.ui-crd__title *) {
  position: relative;
  z-index: 1;
}
/* The ring goes around the whole tray, not the title text */
.ui-crd[data-interactive] .ui-crd__title :is(a, button):focus-visible { outline: none; }
.ui-crd[data-interactive] .ui-crd__title :is(a, button):focus-visible::after {
  outline: 2px solid var(--ui-crd-focus);
  outline-offset: 2px;
}

/* ----- Selected: a darker tray and a firmer edge, no colored ring ----- */
.ui-crd[data-selected] { background: var(--ui-crd-tray-selected); }
.ui-crd[data-selected] .ui-crd__card { box-shadow: 0 0 0 1px var(--ui-crd-line-strong), 0 1px 2px rgba(0, 0, 0, 0.04); }

/* Touch screens: no hover lift that sticks after a tap */
@media (hover: none) {
  .ui-crd[data-interactive]:hover:not([data-selected]) .ui-crd__card { box-shadow: var(--ui-crd-shadow); }
}
@media (prefers-reduced-motion: reduce) {
  .ui-crd, .ui-crd__card { transition: none; }
}
/* Windows high contrast: shadows are dropped – a border keeps the card's edge */
@media (forced-colors: active) {
  .ui-crd__card { border: 1px solid CanvasText; }
  .ui-crd[data-selected] { outline: 2px solid Highlight; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-crd {
  --ui-crd-tray: var(--aui-subtle, #111113);
  --ui-crd-tray-selected: #26262a;
  --ui-crd-surface: var(--aui-surface, #19191b);
  --ui-crd-strong: var(--aui-ink, #ededed);
  --ui-crd-ink: var(--aui-ink, #c8c8cc);
  --ui-crd-muted: var(--aui-muted, #a1a1a6);
  --ui-crd-faint: #8b8b92;
  --ui-crd-line: var(--aui-border, #2a2a2e);
  --ui-crd-line-strong: var(--aui-border-strong, #3a3a40);
  --ui-crd-shadow: var(--aui-shadow-card, 0 0 0 1px var(--ui-crd-line));
  --ui-crd-shadow-hover: 0 0 0 1px var(--ui-crd-line-strong), 0 2px 6px rgba(0, 0, 0, 0.4);
  --ui-crd-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;B("d",Object.freeze(Object.defineProperty({__proto__:null,Card:pt,CardContent:ft,CardFooter:$e,CardHeader:ht},Symbol.toStringTag,{value:"Module"})));function bt({title:e="What's changed",period:i,icon:n,changes:c,className:a}){return t.jsxs(t.Fragment,{children:[t.jsx("style",{href:"ui-change-summary-clean",precedence:"default",children:_t}),t.jsxs("section",{className:["ui-csc",a].filter(Boolean).join(" "),"aria-label":e,children:[t.jsxs("header",{className:"ui-csc__head",children:[t.jsxs("span",{className:"ui-csc__title",children:[t.jsx("span",{className:"ui-csc__icon",children:n??t.jsx(gt,{})}),t.jsx("span",{className:"ui-csc__title-text",dir:"auto",title:e,children:e})]}),i&&t.jsx("span",{className:"ui-csc__period",dir:"auto",title:i,children:i})]}),c.length>0&&t.jsx("dl",{className:"ui-csc__list",children:c.map((l,x)=>{const h=l.tone==="good"||l.tone==="bad"?l.tone:"neutral",p=l.direction??(h==="bad"?"down":"up");return t.jsxs("div",{className:"ui-csc__row",style:{animationDelay:`${120+Math.min(x,12)*70}ms`},children:[t.jsx("dt",{className:"ui-csc__label",dir:"auto",title:l.label,children:l.label}),t.jsxs("dd",{className:"ui-csc__change",children:[t.jsx("span",{className:"ui-csc__trend","data-tone":h,"aria-hidden":"true",children:h==="neutral"?t.jsx(vt,{}):t.jsx(mt,{down:p==="down"})}),t.jsx("span",{className:"ui-csc__text",dir:"auto",title:l.change,children:l.change})]})]},`${x}-${l.label}`)})})]})]})}const gt=()=>t.jsx("svg",{viewBox:"0 0 16 16",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.1",strokeLinecap:"round","aria-hidden":"true",children:t.jsx("path",{d:"M2.5 4h4M2.5 8h8M6.5 12h7M9.5 4h1"})}),mt=({down:e})=>t.jsx("svg",{viewBox:"0 0 12 12",width:"12",height:"12",fill:"none",stroke:"currentColor",strokeWidth:"1.25",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:e?t.jsx("path",{d:"M6 2.5v7M3 6.5l3 3 3-3"}):t.jsx("path",{d:"M6 9.5v-7M3 5.5l3-3 3 3"})}),vt=()=>t.jsx("svg",{viewBox:"0 0 12 12",width:"12",height:"12",fill:"none",stroke:"currentColor",strokeWidth:"1.25",strokeLinecap:"round","aria-hidden":"true",children:t.jsx("path",{d:"M3 6h6"})}),_t=`
/* Colors and motion as variables – override them on .ui-csc */
.ui-csc {
  --ui-csc-card: var(--aui-surface, #ffffff);
  --ui-csc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-csc-strong: var(--aui-ink, #000000);
  --ui-csc-text: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-csc-muted: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-csc-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-csc-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-csc-wash: var(--aui-subtle, rgba(0, 0, 0, 0.015));
  --ui-csc-good: var(--aui-success, #1e8a4f);
  --ui-csc-good-fill: color-mix(in srgb, var(--aui-green, #5fc88a) 8%, transparent);
  --ui-csc-bad: var(--aui-red, #f04438);
  --ui-csc-bad-fill: color-mix(in srgb, var(--aui-red, #f04438) 8%, transparent);
  --ui-csc-neutral-fill: var(--aui-subtle, rgba(0, 0, 0, 0.04));
  /* Strokes are shadows: a 0.5px hairline plus a soft lift */
  --ui-csc-shadow: var(--aui-shadow-card, 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05));
  --ui-csc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  box-sizing: border-box;
  width: 100%;
  max-width: 480px;
  container-type: inline-size;
  overflow: hidden;
  border-radius: var(--aui-radius-lg, 10px);
  background: var(--ui-csc-card);
  box-shadow: var(--ui-csc-shadow);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  color: var(--ui-csc-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-csc *, .ui-csc *::before, .ui-csc *::after { box-sizing: border-box; }
:where(.ui-csc) svg { display: block; flex: none; }

/* Heading row: icon + title, the period on the right */
.ui-csc__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  height: 44px;
  padding: 0 16px;
}
.ui-csc__title {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  font-weight: 500;
  white-space: nowrap;
  color: var(--ui-csc-strong);
}
.ui-csc__icon { display: grid; place-items: center; flex: none; width: 16px; height: 16px; overflow: hidden; color: var(--ui-csc-icon); }
/* A custom icon – an image too – fits the 16px tile */
.ui-csc__icon > :is(img, svg) { width: 16px; height: 16px; object-fit: contain; }
.ui-csc__title-text { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
/* The period shortens before it pushes the title out */
.ui-csc__period { flex: 0 1 auto; min-width: 0; max-width: 50%; overflow: hidden; font-size: 12px; line-height: 16px; white-space: nowrap; text-overflow: ellipsis; color: var(--ui-csc-muted); }

/* One row per metric, each under a hairline */
.ui-csc__list { margin: 0; }
.ui-csc__row {
  display: grid;
  grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
  align-items: center;
  gap: 16px;
  min-height: 48px;
  padding: 0 16px;
  border-top: 0.5px solid var(--ui-csc-line);
  animation: ui-csc-in 520ms var(--ui-csc-ease) both;
  transition: background-color 140ms ease;
}
.ui-csc__row:hover { background: var(--ui-csc-wash); }
.ui-csc__label {
  overflow: hidden;
  font-weight: 500;
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow-wrap: anywhere;
  text-align: start;
  color: var(--ui-csc-ink);
}
.ui-csc__change {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  margin: 0;
  color: var(--ui-csc-text);
}
/* The change keeps its numbers: it wraps up to three lines instead of being cut off */
.ui-csc__text { display: -webkit-box; overflow: hidden; white-space: pre-line; overflow-wrap: anywhere; text-align: start; -webkit-line-clamp: 3; -webkit-box-orient: vertical; }

/* Trend mark: a small tinted square, no strokes */
.ui-csc__trend {
  display: grid;
  place-items: center;
  flex: none;
  width: 20px;
  height: 20px;
  border-radius: 5px;
}
.ui-csc__trend[data-tone="good"] { background: var(--ui-csc-good-fill); color: var(--ui-csc-good); }
.ui-csc__trend[data-tone="bad"] { background: var(--ui-csc-bad-fill); color: var(--ui-csc-bad); }
.ui-csc__trend[data-tone="neutral"] { background: var(--ui-csc-neutral-fill); color: var(--ui-csc-icon); }

/* Narrow: each metric stacks above its change, so the text wraps instead of being cut off */
@container (max-width: 400px) {
  .ui-csc__head { padding: 0 14px; }
  .ui-csc__row { grid-template-columns: minmax(0, 1fr); gap: 4px; padding: 10px 14px; }
  .ui-csc__label { white-space: normal; }
  .ui-csc__change { align-items: flex-start; }
}
/* Touch screens: a little more room per row */
@media (pointer: coarse) {
  .ui-csc__row { min-height: 52px; }
}

@keyframes ui-csc-in {
  from { opacity: 0; transform: translateY(4px); }
}
@media (prefers-reduced-motion: reduce) {
  .ui-csc__row { animation: none; transition: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-csc {
  --ui-csc-card: var(--aui-surface, #1c1c1e);
  --ui-csc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-csc-strong: var(--aui-ink, #ffffff);
  --ui-csc-text: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-csc-muted: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-csc-icon: var(--aui-muted, rgba(255, 255, 255, 0.5));
  --ui-csc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-csc-wash: var(--aui-subtle, rgba(255, 255, 255, 0.025));
  --ui-csc-good: var(--aui-green, #5fc88a);
  --ui-csc-good-fill: color-mix(in srgb, var(--aui-green, #7dcf9f) 14%, transparent);
  --ui-csc-bad: var(--aui-red, #ff6b5f);
  --ui-csc-bad-fill: color-mix(in srgb, var(--aui-red, #ff6b5f) 14%, transparent);
  --ui-csc-neutral-fill: var(--aui-subtle, rgba(255, 255, 255, 0.08));
  --ui-csc-shadow: var(--aui-shadow-card, 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.4));
}
`;B("e",Object.freeze(Object.defineProperty({__proto__:null,ChangeSummary:bt},Symbol.toStringTag,{value:"Module"})));function wt({title:e="What's changed",period:i,icon:n,changes:c,className:a}){return t.jsxs(t.Fragment,{children:[t.jsx("style",{href:"ui-change-summary",precedence:"default",children:Nt}),t.jsxs("section",{className:["ui-cs",a].filter(Boolean).join(" "),"aria-label":e,children:[t.jsxs("header",{className:"ui-cs__head",children:[t.jsxs("span",{className:"ui-cs__title",children:[t.jsx("span",{className:"ui-cs__icon",children:n??t.jsx(kt,{})}),t.jsx("span",{className:"ui-cs__title-text",dir:"auto",title:e,children:e})]}),i&&t.jsx("span",{className:"ui-cs__period",dir:"auto",title:i,children:i})]}),c.length>0&&t.jsx("dl",{className:"ui-cs__card",children:c.map((l,x)=>{const h=l.tone==="good"||l.tone==="bad"?l.tone:"neutral",p=l.direction??(h==="bad"?"down":"up");return t.jsxs("div",{className:"ui-cs__row",style:{animationDelay:`${120+Math.min(x,12)*70}ms`},children:[t.jsx("dt",{className:"ui-cs__label",dir:"auto",title:l.label,children:l.label}),t.jsxs("dd",{className:"ui-cs__change",children:[t.jsx("span",{className:"ui-cs__trend","data-tone":h,"aria-hidden":"true",children:h==="neutral"?t.jsx(jt,{}):t.jsx(yt,{down:p==="down"})}),t.jsx("span",{className:"ui-cs__text",dir:"auto",title:l.change,children:l.change})]})]},`${x}-${l.label}`)})})]})]})}const kt=()=>t.jsx("svg",{viewBox:"0 0 16 16",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round","aria-hidden":"true",children:t.jsx("path",{d:"M2.5 4h4M2.5 8h8M6.5 12h7M9.5 4h1"})}),yt=({down:e})=>t.jsx("svg",{viewBox:"0 0 12 12",width:"12",height:"12",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:e?t.jsx("path",{d:"M6 2.5v7M3 6.5l3 3 3-3"}):t.jsx("path",{d:"M6 9.5v-7M3 5.5l3-3 3 3"})}),jt=()=>t.jsx("svg",{viewBox:"0 0 12 12",width:"12",height:"12",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round","aria-hidden":"true",children:t.jsx("path",{d:"M3 6h6"})}),Nt=`
.ui-cs {
  --ui-cs-tray: var(--aui-subtle, #f0f0f0);
  --ui-cs-card: var(--aui-surface, #ffffff);
  --ui-cs-line: var(--aui-border, #f0f0f0);
  --ui-cs-ink: var(--aui-ink, #171717);
  --ui-cs-muted: var(--aui-muted, #737373);
  --ui-cs-accent: var(--aui-blue, #4fb0fe);
  --ui-cs-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  box-sizing: border-box;
  width: 100%;
  max-width: 480px;
  container-type: inline-size;
  /* Like the Chat Composer: a gray tray with the heading, the white card sits on top of it */
  background: var(--ui-cs-tray);
  /* The gray tray frames the white card on every side */
  padding: 6px;
  border-radius: calc(var(--aui-radius-lg, 16px) + 6px);
  font-family: var(--aui-font, "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  color: var(--ui-cs-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-cs *, .ui-cs *::before, .ui-cs *::after { box-sizing: border-box; }

.ui-cs__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 11px 18px 10px;
  font-size: 14px;
  line-height: 20px;
}
.ui-cs__title {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  font-weight: 500;
  color: var(--ui-cs-accent);
}
.ui-cs__icon { display: grid; place-items: center; flex: none; width: 16px; height: 16px; overflow: hidden; }
/* A custom icon – an image too – fits the 16px tile */
.ui-cs__icon > :is(img, svg) { display: block; width: 16px; height: 16px; object-fit: contain; }
.ui-cs__title-text { min-width: 0; overflow-wrap: anywhere; }
/* The period shortens before it squeezes the title */
.ui-cs__period { flex: 0 1 auto; min-width: 0; max-width: 50%; overflow: hidden; font-size: 13px; white-space: nowrap; text-overflow: ellipsis; color: var(--ui-cs-muted); }

.ui-cs__card {
  margin: 0;
  overflow: hidden;
  background: var(--ui-cs-card);
  border: 1px solid var(--aui-border, #e5e5e5);
  border-radius: var(--aui-radius-lg, 16px);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);
}
.ui-cs__row {
  display: grid;
  grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
  align-items: center;
  gap: 16px;
  min-height: 52px;
  padding: 0 20px;
  animation: ui-cs-in 520ms var(--ui-cs-ease) both;
  transition: background-color 140ms ease;
}
.ui-cs__row + .ui-cs__row { border-top: 1px solid var(--ui-cs-line); }
.ui-cs__row:hover { background: var(--aui-subtle, #fafafa); }
.ui-cs__label {
  overflow: hidden;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow-wrap: anywhere;
  text-align: start;
}
.ui-cs__change {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  color: var(--ui-cs-muted);
}
/* The change keeps its numbers: it wraps up to three lines instead of being cut off */
.ui-cs__text { display: -webkit-box; overflow: hidden; white-space: pre-line; overflow-wrap: anywhere; text-align: start; -webkit-line-clamp: 3; -webkit-box-orient: vertical; }
/* Narrow: each metric stacks above its change, so the text wraps instead of being cut off */
@container (max-width: 400px) {
  .ui-cs__row { grid-template-columns: minmax(0, 1fr); gap: 4px; padding: 11px 16px; }
  .ui-cs__label { white-space: normal; }
  .ui-cs__change { align-items: flex-start; }
}
.ui-cs__trend {
  display: grid;
  place-items: center;
  flex: none;
  width: 20px;
  height: 20px;
  border-radius: 6px;
}
.ui-cs__trend[data-tone="good"] { background: #eef9f3; color: var(--aui-success, #1e8a4f); }
.ui-cs__trend[data-tone="bad"] { background: #fff0f0; color: var(--aui-red, #f04438); }
.ui-cs__trend[data-tone="neutral"] { background: var(--aui-subtle, #f5f5f5); color: var(--aui-muted, #8f8f8f); }

@keyframes ui-cs-in {
  from { opacity: 0; transform: translateY(4px); }
}
@media (prefers-reduced-motion: reduce) {
  .ui-cs__row { animation: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-cs {
  --ui-cs-tray: var(--aui-subtle, #161618);
  --ui-cs-card: var(--aui-surface, #232326);
  --ui-cs-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-cs-ink: var(--aui-ink, #ededed);
  --ui-cs-muted: var(--aui-muted, #8f8f8f);
  --ui-cs-accent: var(--aui-blue, #4fb0fe);
}
:where(.dark, [data-theme="dark"]) .ui-cs__card {
  border-color: var(--aui-border, rgba(255, 255, 255, 0.08));
  box-shadow: var(--aui-shadow-card, 0 1px 2px rgba(0, 0, 0, 0.4));
}
:where(.dark, [data-theme="dark"]) .ui-cs__row:hover { background: var(--aui-subtle, #2a2a2d); }
:where(.dark, [data-theme="dark"]) .ui-cs__trend[data-tone="good"] { background: color-mix(in srgb, var(--aui-green, #7dcf9f) 18%, transparent); color: #41bd74; }
:where(.dark, [data-theme="dark"]) .ui-cs__trend[data-tone="bad"] { background: color-mix(in srgb, var(--aui-red, #ff6b5f) 16%, transparent); color: var(--aui-red, #ff6b5f); }
:where(.dark, [data-theme="dark"]) .ui-cs__trend[data-tone="neutral"] { background: var(--aui-subtle, #2a2a2d); color: var(--aui-muted, #8f8f8f); }
`;B("f",Object.freeze(Object.defineProperty({__proto__:null,ChangeSummary:wt},Symbol.toStringTag,{value:"Module"})));function St({label:e,description:i,indeterminate:n=!1,error:c,variant:a="plain",className:l,id:x,disabled:h,ref:p,"aria-describedby":f,...w}){const v=d.useId(),s=x??`${v}-input`,y=`${v}-desc`,k=`${v}-error`,m=d.useRef(null),N=c!=null&&typeof c!="boolean"&&c!=="";return d.useEffect(()=>{m.current&&(m.current.indeterminate=n)},[n]),t.jsxs("div",{className:["ui-chkc",l].filter(Boolean).join(" "),"data-variant":a==="card"?"card":"plain","data-invalid":c?!0:void 0,"data-disabled":h||void 0,children:[t.jsx("style",{href:"ui-checkbox-clean",precedence:"default",children:Ct}),t.jsxs("label",{className:"ui-chkc__row",htmlFor:s,children:[t.jsxs("span",{className:"ui-chkc__control",children:[t.jsx("input",{...w,ref:S=>{m.current=S,S&&(S.indeterminate=n),typeof p=="function"?p(S):p&&(p.current=S)},id:s,type:"checkbox",className:"ui-chkc__input",disabled:h,"aria-invalid":c?!0:void 0,"aria-describedby":[f,i?y:null,N?k:null].filter(Boolean).join(" ")||void 0,"data-indeterminate":n||void 0}),t.jsx("span",{className:"ui-chkc__box","aria-hidden":"true",children:t.jsxs("svg",{className:"ui-chkc__mark",viewBox:"0 0 16 16",width:"16",height:"16",children:[t.jsx("path",{className:"ui-chkc__tick",d:"M4 8.5 6.75 11.25 12 5",pathLength:1}),t.jsx("path",{className:"ui-chkc__dash",d:"M4.5 8h7",pathLength:1})]})})]}),(e!=null||i!=null)&&t.jsxs("span",{className:"ui-chkc__text",children:[e!=null&&t.jsx("span",{className:"ui-chkc__label",children:e}),i!=null&&t.jsx("span",{className:"ui-chkc__desc",id:y,children:i})]})]}),N&&t.jsx("p",{className:"ui-chkc__error",id:k,"aria-live":"polite",children:c})]})}const Ct=`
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
`;B("g",Object.freeze(Object.defineProperty({__proto__:null,Checkbox:St},Symbol.toStringTag,{value:"Module"})));function $t({label:e,description:i,indeterminate:n=!1,error:c,variant:a="plain",className:l,id:x,disabled:h,ref:p,"aria-describedby":f,...w}){const v=d.useId(),s=x??`${v}-input`,y=`${v}-desc`,k=`${v}-error`,m=d.useRef(null),N=c!=null&&typeof c!="boolean"&&c!=="";return d.useEffect(()=>{m.current&&(m.current.indeterminate=n)},[n]),t.jsxs("div",{className:["ui-chk",l].filter(Boolean).join(" "),"data-variant":a==="card"?"card":"plain","data-invalid":c?!0:void 0,"data-disabled":h||void 0,children:[t.jsx("style",{href:"ui-checkbox",precedence:"default",children:Mt}),t.jsxs("label",{className:"ui-chk__row",htmlFor:s,children:[t.jsxs("span",{className:"ui-chk__control",children:[t.jsx("input",{...w,ref:S=>{m.current=S,S&&(S.indeterminate=n),typeof p=="function"?p(S):p&&(p.current=S)},id:s,type:"checkbox",className:"ui-chk__input",disabled:h,"aria-invalid":c?!0:void 0,"aria-describedby":[f,i?y:null,N?k:null].filter(Boolean).join(" ")||void 0,"data-indeterminate":n||void 0}),t.jsx("span",{className:"ui-chk__box","aria-hidden":"true",children:t.jsxs("svg",{className:"ui-chk__mark",viewBox:"0 0 16 16",width:"16",height:"16",children:[t.jsx("path",{className:"ui-chk__tick",d:"M4 8.5 6.75 11.25 12 5",pathLength:1}),t.jsx("path",{className:"ui-chk__dash",d:"M4.5 8h7",pathLength:1})]})})]}),(e!=null||i!=null)&&t.jsxs("span",{className:"ui-chk__text",children:[e!=null&&t.jsx("span",{className:"ui-chk__label",children:e}),i!=null&&t.jsx("span",{className:"ui-chk__desc",id:y,children:i})]})]}),N&&t.jsx("p",{className:"ui-chk__error",id:k,"aria-live":"polite",children:c})]})}const Mt=`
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
`;B("h",Object.freeze(Object.defineProperty({__proto__:null,Checkbox:$t},Symbol.toStringTag,{value:"Module"})));function zt({code:e,language:i,filename:n,showLineNumbers:c=!1,highlightLines:a,wrap:l=!1,maxHeight:x,copyable:h=!0,onCopy:p,className:f,style:w}){const v=typeof e=="string"?e:e==null?"":String(e),s=v.replace(/\r\n?/g,`
`).replace(/\n$/,""),y=It(i),k=d.useMemo(()=>At(Dt(s,y)),[s,y]),m=d.useMemo(()=>new Set(Array.isArray(a)?a:[]),[a]),N=n||Lt(i),S=d.useRef(null),[E,T]=d.useState(!1),[M,z]=d.useState(!1);d.useLayoutEffect(()=>{const r=S.current;if(!r)return;const u=()=>T(r.scrollWidth>r.clientWidth+1||r.scrollHeight>r.clientHeight+1);u();const b=new ResizeObserver(u);return b.observe(r),r.firstElementChild&&b.observe(r.firstElementChild),()=>b.disconnect()},[s,l,x,c]),d.useEffect(()=>{if(!M)return;const r=window.setTimeout(()=>z(!1),1400);return()=>window.clearTimeout(r)},[M]);const I=()=>Bt(v).then(r=>{r&&(z(!0),p?.(v))}),_=!!N||h,$=String(k.length).length;return t.jsxs("figure",{className:["ui-codec",f].filter(Boolean).join(" "),"data-wrap":l||void 0,"data-numbers":c||void 0,style:{...w,"--ui-codec-digits":$},children:[t.jsx("style",{href:"ui-code-block-clean",precedence:"default",children:Ot}),_&&t.jsxs("figcaption",{className:"ui-codec__head",children:[t.jsx("span",{className:"ui-codec__label",dir:"auto",title:N||void 0,children:N}),h&&t.jsxs("button",{type:"button",className:"ui-codec__copy","data-copied":M||void 0,"aria-label":M?"Copied":"Copy code",title:M?"Copied":"Copy code",onClick:I,children:[t.jsxs("svg",{className:"ui-codec__copy-icon",viewBox:"0 0 16 16","aria-hidden":"true",children:[t.jsx("rect",{x:"5.5",y:"5.5",width:"8.5",height:"8.5",rx:"2"}),t.jsx("path",{d:"M10.5 3.75v-.25A1.5 1.5 0 0 0 9 2H3.5A1.5 1.5 0 0 0 2 3.5V9a1.5 1.5 0 0 0 1.5 1.5h.25"})]}),t.jsx("svg",{className:"ui-codec__copy-done",viewBox:"0 0 16 16","aria-hidden":"true",children:t.jsx("path",{d:"M3.5 8.4 6.6 11.3 12.5 4.9"})})]})]}),h&&t.jsx("span",{className:"ui-codec__sr",role:"status",children:M?"Copied":""}),t.jsx("div",{ref:S,className:"ui-codec__scroll",style:x!=null?{maxHeight:x}:void 0,tabIndex:E?0:void 0,role:E?"region":void 0,"aria-label":E?`${N||"Code"}, code`:void 0,children:t.jsx("pre",{className:"ui-codec__pre",dir:"ltr",children:t.jsx("code",{className:"ui-codec__code",children:k.map((r,u)=>t.jsxs("span",{className:"ui-codec__line","data-marked":m.has(u+1)||void 0,children:[c&&t.jsx("span",{className:"ui-codec__ln","aria-hidden":"true",children:u+1}),t.jsx("span",{className:"ui-codec__text",children:r.map(([b,o],g)=>b?t.jsx("span",{className:`ui-codec__t-${b}`,children:o},g):o)})]},u))})})})]})}const Et={ts:"js",tsx:"js",typescript:"js",js:"js",jsx:"js",javascript:"js",mjs:"js",cjs:"js",json:"json",jsonc:"json",bash:"bash",sh:"bash",shell:"bash",zsh:"bash",console:"bash",python:"python",py:"python"},Tt={ts:"TypeScript",typescript:"TypeScript",tsx:"TSX",js:"JavaScript",javascript:"JavaScript",jsx:"JSX",mjs:"JavaScript",cjs:"JavaScript",json:"JSON",jsonc:"JSON",bash:"Bash",sh:"Shell",shell:"Shell",zsh:"Zsh",console:"Terminal",python:"Python",py:"Python"},It=e=>e?Et[e.toLowerCase()]??null:null,Lt=e=>e?Tt[e.toLowerCase()]??e:"",le="(?![\\s\\S])",Me=`\\/\\*[\\s\\S]*?(?:\\*\\/|${le})`,Pt={js:[["com",`\\/\\/[^\\n]*|${Me}`],["str","\"(?:[^\"\\\\\\n]|\\\\.)*\"?|'(?:[^'\\\\\\n]|\\\\.)*'?|`(?:[^`\\\\]|\\\\[\\s\\S])*`?"],["num","\\b0[xXbBoO][\\da-fA-F_]+n?\\b|\\b\\d[\\d_]*(?:\\.\\d+)?(?:[eE][+-]?\\d+)?n?\\b"],["lit","\\b(?:true|false|null|undefined|NaN|Infinity)\\b"],["kw","\\b(?:abstract|as|async|await|break|case|catch|class|const|continue|debugger|declare|default|delete|do|else|enum|export|extends|finally|for|from|function|if|implements|import|in|instanceof|interface|keyof|let|new|of|private|protected|public|readonly|return|satisfies|static|super|switch|this|throw|try|type|typeof|var|void|while|with|yield)\\b"],["fn","(?<![\\w$])[A-Za-z_$][\\w$]*(?=\\s*\\()"]],json:[["com",`\\/\\/[^\\n]*|${Me}`],["key",'"(?:[^"\\\\\\n]|\\\\.)*"(?=\\s*:)'],["str",'"(?:[^"\\\\\\n]|\\\\.)*"?'],["num","-?\\b\\d+(?:\\.\\d+)?(?:[eE][+-]?\\d+)?\\b"],["lit","\\b(?:true|false|null)\\b"]],bash:[["com","(?<![^\\s;|&(])#[^\\n]*"],["str",`"(?:[^"\\\\]|\\\\[\\s\\S])*"?|'[^']*'?`],["var","\\$\\{[^}\\n]*\\}?|\\$[A-Za-z_]\\w*|\\$[0-9@#?*$!-]"],["kw","\\b(?:if|then|else|elif|fi|for|in|do|done|while|until|case|esac|function|return|export|local|readonly|unset|exit)\\b"],["fn","(?<=^[ \\t]*|[|;&(][ \\t]*)[A-Za-z_.\\/~][\\w.\\/~+-]*(?![\\w=])"]],python:[["com","#[^\\n]*"],["str",`(?:\\b[rRbBuUfF]{1,2})?(?:"""[\\s\\S]*?(?:"""|${le})|'''[\\s\\S]*?(?:'''|${le})|"(?:[^"\\\\\\n]|\\\\.)*"?|'(?:[^'\\\\\\n]|\\\\.)*'?)`],["fn","@[A-Za-z_][\\w.]*"],["num","\\b0[xXoObB][\\da-fA-F_]+\\b|\\b\\d[\\d_]*(?:\\.\\d+)?(?:[eE][+-]?\\d+)?j?\\b"],["lit","\\b(?:True|False|None|self|cls)\\b"],["kw","\\b(?:and|as|assert|async|await|break|case|class|continue|def|del|elif|else|except|finally|for|from|global|if|import|in|is|lambda|match|nonlocal|not|or|pass|raise|return|try|while|with|yield)\\b"],["fn","\\b[A-Za-z_]\\w*(?=\\s*\\()"]]},ze=new Map;function Rt(e){let i=ze.get(e);if(!i){const n=Pt[e];i={re:new RegExp(n.map(([,c])=>`(${c})`).join("|"),"gm"),kinds:n.map(([c])=>c)},ze.set(e,i)}return i}function Dt(e,i){if(!i||!e)return[[null,e]];const{re:n,kinds:c}=Rt(i);n.lastIndex=0;const a=[];let l=0,x;for(;x=n.exec(e);){if(!x[0]){n.lastIndex++;continue}x.index>l&&a.push([null,e.slice(l,x.index)]);const h=x.findIndex((p,f)=>f>0&&p!==void 0);a.push([c[h-1]??null,x[0]]),l=x.index+x[0].length}return l<e.length&&a.push([null,e.slice(l)]),a}function At(e){const i=[[]];for(const[n,c]of e)c.split(`
`).forEach((a,l)=>{l&&i.push([]),a&&i[i.length-1].push([n,a])});return i}async function Bt(e){try{return await navigator.clipboard.writeText(e),!0}catch{const i=document.createElement("textarea");i.value=e,i.setAttribute("readonly",""),i.style.cssText="position:fixed;opacity:0;pointer-events:none",document.body.appendChild(i),i.select();let n=!1;try{n=document.execCommand("copy")}catch{n=!1}return i.remove(),n}}const Ot=`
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
`;B("i",Object.freeze(Object.defineProperty({__proto__:null,CodeBlock:zt},Symbol.toStringTag,{value:"Module"})));function Ht({code:e,language:i,filename:n,showLineNumbers:c=!1,highlightLines:a,wrap:l=!1,maxHeight:x,copyable:h=!0,onCopy:p,className:f,style:w}){const v=typeof e=="string"?e:e==null?"":String(e),s=v.replace(/\r\n?/g,`
`).replace(/\n$/,""),y=Wt(i),k=d.useMemo(()=>Xt(Yt(s,y)),[s,y]),m=d.useMemo(()=>new Set(Array.isArray(a)?a:[]),[a]),N=n||Kt(i),S=d.useRef(null),[E,T]=d.useState(!1),[M,z]=d.useState(!1);d.useLayoutEffect(()=>{const r=S.current;if(!r)return;const u=()=>T(r.scrollWidth>r.clientWidth+1||r.scrollHeight>r.clientHeight+1);u();const b=new ResizeObserver(u);return b.observe(r),r.firstElementChild&&b.observe(r.firstElementChild),()=>b.disconnect()},[s,l,x,c]),d.useEffect(()=>{if(!M)return;const r=window.setTimeout(()=>z(!1),1400);return()=>window.clearTimeout(r)},[M]);const I=()=>Zt(v).then(r=>{r&&(z(!0),p?.(v))}),_=!!N||h,$=String(k.length).length;return t.jsxs("figure",{className:["ui-code",f].filter(Boolean).join(" "),"data-wrap":l||void 0,"data-numbers":c||void 0,style:{...w,"--ui-code-digits":$},children:[t.jsx("style",{href:"ui-code-block",precedence:"default",children:Jt}),_&&t.jsxs("figcaption",{className:"ui-code__head",children:[t.jsx("span",{className:"ui-code__label",dir:"auto",title:N||void 0,children:N}),h&&t.jsxs("button",{type:"button",className:"ui-code__copy","data-copied":M||void 0,"aria-label":M?"Copied":"Copy code",title:M?"Copied":"Copy code",onClick:I,children:[t.jsxs("svg",{className:"ui-code__copy-icon",viewBox:"0 0 16 16","aria-hidden":"true",children:[t.jsx("rect",{x:"5.5",y:"5.5",width:"8.5",height:"8.5",rx:"2"}),t.jsx("path",{d:"M10.5 3.75v-.25A1.5 1.5 0 0 0 9 2H3.5A1.5 1.5 0 0 0 2 3.5V9a1.5 1.5 0 0 0 1.5 1.5h.25"})]}),t.jsx("svg",{className:"ui-code__copy-done",viewBox:"0 0 16 16","aria-hidden":"true",children:t.jsx("path",{d:"M3.5 8.4 6.6 11.3 12.5 4.9"})})]})]}),h&&t.jsx("span",{className:"ui-code__sr",role:"status",children:M?"Copied":""}),t.jsx("div",{ref:S,className:"ui-code__scroll",style:x!=null?{maxHeight:x}:void 0,tabIndex:E?0:void 0,role:E?"region":void 0,"aria-label":E?`${N||"Code"}, code`:void 0,children:t.jsx("pre",{className:"ui-code__pre",dir:"ltr",children:t.jsx("code",{className:"ui-code__code",children:k.map((r,u)=>t.jsxs("span",{className:"ui-code__line","data-marked":m.has(u+1)||void 0,children:[c&&t.jsx("span",{className:"ui-code__ln","aria-hidden":"true",children:u+1}),t.jsx("span",{className:"ui-code__text",children:r.map(([b,o],g)=>b?t.jsx("span",{className:`ui-code__t-${b}`,children:o},g):o)})]},u))})})})]})}const Ft={ts:"js",tsx:"js",typescript:"js",js:"js",jsx:"js",javascript:"js",mjs:"js",cjs:"js",json:"json",jsonc:"json",bash:"bash",sh:"bash",shell:"bash",zsh:"bash",console:"bash",python:"python",py:"python"},Ut={ts:"TypeScript",typescript:"TypeScript",tsx:"TSX",js:"JavaScript",javascript:"JavaScript",jsx:"JSX",mjs:"JavaScript",cjs:"JavaScript",json:"JSON",jsonc:"JSON",bash:"Bash",sh:"Shell",shell:"Shell",zsh:"Zsh",console:"Terminal",python:"Python",py:"Python"},Wt=e=>e?Ft[e.toLowerCase()]??null:null,Kt=e=>e?Ut[e.toLowerCase()]??e:"",de="(?![\\s\\S])",Ee=`\\/\\*[\\s\\S]*?(?:\\*\\/|${de})`,qt={js:[["com",`\\/\\/[^\\n]*|${Ee}`],["str","\"(?:[^\"\\\\\\n]|\\\\.)*\"?|'(?:[^'\\\\\\n]|\\\\.)*'?|`(?:[^`\\\\]|\\\\[\\s\\S])*`?"],["num","\\b0[xXbBoO][\\da-fA-F_]+n?\\b|\\b\\d[\\d_]*(?:\\.\\d+)?(?:[eE][+-]?\\d+)?n?\\b"],["lit","\\b(?:true|false|null|undefined|NaN|Infinity)\\b"],["kw","\\b(?:abstract|as|async|await|break|case|catch|class|const|continue|debugger|declare|default|delete|do|else|enum|export|extends|finally|for|from|function|if|implements|import|in|instanceof|interface|keyof|let|new|of|private|protected|public|readonly|return|satisfies|static|super|switch|this|throw|try|type|typeof|var|void|while|with|yield)\\b"],["fn","(?<![\\w$])[A-Za-z_$][\\w$]*(?=\\s*\\()"]],json:[["com",`\\/\\/[^\\n]*|${Ee}`],["key",'"(?:[^"\\\\\\n]|\\\\.)*"(?=\\s*:)'],["str",'"(?:[^"\\\\\\n]|\\\\.)*"?'],["num","-?\\b\\d+(?:\\.\\d+)?(?:[eE][+-]?\\d+)?\\b"],["lit","\\b(?:true|false|null)\\b"]],bash:[["com","(?<![^\\s;|&(])#[^\\n]*"],["str",`"(?:[^"\\\\]|\\\\[\\s\\S])*"?|'[^']*'?`],["var","\\$\\{[^}\\n]*\\}?|\\$[A-Za-z_]\\w*|\\$[0-9@#?*$!-]"],["kw","\\b(?:if|then|else|elif|fi|for|in|do|done|while|until|case|esac|function|return|export|local|readonly|unset|exit)\\b"],["fn","(?<=^[ \\t]*|[|;&(][ \\t]*)[A-Za-z_.\\/~][\\w.\\/~+-]*(?![\\w=])"]],python:[["com","#[^\\n]*"],["str",`(?:\\b[rRbBuUfF]{1,2})?(?:"""[\\s\\S]*?(?:"""|${de})|'''[\\s\\S]*?(?:'''|${de})|"(?:[^"\\\\\\n]|\\\\.)*"?|'(?:[^'\\\\\\n]|\\\\.)*'?)`],["fn","@[A-Za-z_][\\w.]*"],["num","\\b0[xXoObB][\\da-fA-F_]+\\b|\\b\\d[\\d_]*(?:\\.\\d+)?(?:[eE][+-]?\\d+)?j?\\b"],["lit","\\b(?:True|False|None|self|cls)\\b"],["kw","\\b(?:and|as|assert|async|await|break|case|class|continue|def|del|elif|else|except|finally|for|from|global|if|import|in|is|lambda|match|nonlocal|not|or|pass|raise|return|try|while|with|yield)\\b"],["fn","\\b[A-Za-z_]\\w*(?=\\s*\\()"]]},Te=new Map;function Vt(e){let i=Te.get(e);if(!i){const n=qt[e];i={re:new RegExp(n.map(([,c])=>`(${c})`).join("|"),"gm"),kinds:n.map(([c])=>c)},Te.set(e,i)}return i}function Yt(e,i){if(!i||!e)return[[null,e]];const{re:n,kinds:c}=Vt(i);n.lastIndex=0;const a=[];let l=0,x;for(;x=n.exec(e);){if(!x[0]){n.lastIndex++;continue}x.index>l&&a.push([null,e.slice(l,x.index)]);const h=x.findIndex((p,f)=>f>0&&p!==void 0);a.push([c[h-1]??null,x[0]]),l=x.index+x[0].length}return l<e.length&&a.push([null,e.slice(l)]),a}function Xt(e){const i=[[]];for(const[n,c]of e)c.split(`
`).forEach((a,l)=>{l&&i.push([]),a&&i[i.length-1].push([n,a])});return i}async function Zt(e){try{return await navigator.clipboard.writeText(e),!0}catch{const i=document.createElement("textarea");i.value=e,i.setAttribute("readonly",""),i.style.cssText="position:fixed;opacity:0;pointer-events:none",document.body.appendChild(i),i.select();let n=!1;try{n=document.execCommand("copy")}catch{n=!1}return i.remove(),n}}const Jt=`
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
`;B("j",Object.freeze(Object.defineProperty({__proto__:null,CodeBlock:Ht},Symbol.toStringTag,{value:"Module"})));const pe="#0190fe";function Gt({value:e,defaultValue:i,onValueChange:n,alpha:c,presets:a,open:l,defaultOpen:x=!1,onOpenChange:h,label:p="Color",showValue:f=!0,size:w="md",side:v="bottom",align:s="start",name:y,className:k,disabled:m,ref:N,onClick:S,...E}){const[T,M]=fe(e,i??pe,n),[z,I]=fe(l,x,h),_=d.useId(),$=d.useRef(null),r=d.useRef(null),u=d.useRef(null),b=d.useRef(I);b.current=I;const o=d.useRef(!z);z||(o.current=!0);const g=U(T),C=g?W(g,!1).toUpperCase():T,P=g&&c&&g.a<1?`${Math.round(g.a*100)}%`:null,R=j=>!!j&&(!!u.current?.contains(j)||!!$.current?.contains(j));return d.useLayoutEffect(()=>{const j=u.current;if(!z||!j)return;"showPopover"in j&&!j.matches(":popover-open")&&j.showPopover();const L=()=>{r.current&&ei(j,r.current.getBoundingClientRect(),v,s)};L(),window.addEventListener("resize",L),window.addEventListener("scroll",L,!0);const A=typeof ResizeObserver>"u"?null:new ResizeObserver(L);return A?.observe(j),()=>{window.removeEventListener("resize",L),window.removeEventListener("scroll",L,!0),A?.disconnect(),"hidePopover"in j&&j.isConnected&&j.matches(":popover-open")&&j.hidePopover()}},[z,v,s]),d.useEffect(()=>{const j=u.current;if(!z||!j)return;o.current&&!j.contains(document.activeElement)&&j.querySelector("[role=slider]")?.focus({preventScroll:!0}),o.current=!1;const L=()=>b.current(!1);let A=j.contains(document.activeElement);const J=()=>A=!0,G=D=>A=!!D.relatedTarget&&j.contains(D.relatedTarget);j.addEventListener("focusin",J),j.addEventListener("focusout",G);const Q=D=>{R(D.target)||L()},ee=D=>{if(D.key!=="Escape"||D.defaultPrevented)return;D.preventDefault(),D.stopPropagation();const O=R(document.activeElement);L(),O&&r.current?.focus({preventScroll:!0})},te=D=>{const O=D.relatedTarget;R(D.target)&&O&&!R(O)&&L()};return document.addEventListener("pointerdown",Q,!0),window.addEventListener("keydown",ee,!0),document.addEventListener("focusout",te),()=>{document.removeEventListener("pointerdown",Q,!0),window.removeEventListener("keydown",ee,!0),document.removeEventListener("focusout",te),j.removeEventListener("focusin",J),j.removeEventListener("focusout",G);const D=r.current;A&&window.setTimeout(()=>{const O=document.activeElement;D?.isConnected&&(!O||O===document.body)&&D.focus({preventScroll:!0})})}},[z]),t.jsxs("span",{ref:$,className:["ui-clpc",k].filter(Boolean).join(" "),"data-size":w==="sm"?"sm":"md",children:[t.jsx("style",{href:"ui-color-picker-clean",precedence:"default",children:Pe}),t.jsxs("button",{...E,ref:j=>{r.current=j,typeof N=="function"?N(j):N&&(N.current=j)},type:"button",className:"ui-clpc__trigger","data-bare":!f||void 0,disabled:m,"aria-haspopup":"dialog","aria-expanded":z,"aria-controls":z?`${_}-card`:void 0,onClick:j=>{S?.(j),j.defaultPrevented||I(!z)},children:[t.jsx("span",{className:"ui-clpc__swatch",style:{"--ui-clpc-c":g?xe(g):T},"aria-hidden":"true"}),t.jsxs("span",{className:f?"ui-clpc__value":"ui-clpc__sr",children:[t.jsxs("span",{className:"ui-clpc__sr",children:[p,": "]}),C,P&&t.jsxs("span",{className:"ui-clpc__alpha",children:[" ",P]})]})]}),y&&t.jsx("input",{type:"hidden",name:y,value:g?W(g,!!c):T}),z&&t.jsx("div",{ref:u,id:`${_}-card`,className:"ui-clpc__pop",role:"dialog","aria-label":p,popover:"manual","data-side":v,"data-align":s,children:t.jsx(Ie,{value:T,onChange:M,alpha:c,presets:a})})]})}function Qt({value:e,defaultValue:i,onValueChange:n,alpha:c,presets:a,className:l,...x}){const[h,p]=fe(e,i??pe,n);return t.jsxs("div",{...x,className:["ui-clpc","ui-clpc--inline",l].filter(Boolean).join(" "),children:[t.jsx("style",{href:"ui-color-picker-clean",precedence:"default",children:Pe}),t.jsx(Ie,{value:h,onChange:p,alpha:c,presets:a})]})}function Ie({value:e,onChange:i,alpha:n,presets:c}){const[a,l]=d.useState(()=>re(U(e)??U(pe),0,n)),[x,h]=d.useState(e),[p,f]=d.useState(null),w=d.useRef(null),v=d.useRef(null),s=d.useRef(null);if(e!==x){h(e);const r=U(e);r&&W(r,!!n)!==W(be(a),!!n)&&l(re(r,a.h,n,a.s))}const y=be(a),k=W(y,!!n),m=r=>{l(r);const u=W(be(r),!!n);u!==e&&i(u)},N=Math.round(a.s*100),S=Math.round(a.v*100),E=Math.round(a.h),T=Math.round(a.a*100),M=(c??[]).map(r=>typeof r=="string"?{value:r,label:r.toUpperCase()}:r),z=M.findIndex(r=>{const u=U(r.value);return!!u&&W(u,!!n)===k}),[I,_]=d.useState(!1),$=r=>{const u=U(r);return u&&m(re(n?u:{...u,a:1},a.h,n,a.s)),!!u};return t.jsxs("div",{className:"ui-clpc__panel",style:{"--ui-clpc-c":xe(y),"--ui-clpc-solid":xe({...y,a:1}),"--ui-clpc-hue":`hsl(${E} 100% 50%)`},children:[t.jsx("div",{ref:w,className:"ui-clpc__area",role:"slider",tabIndex:0,dir:"ltr","aria-label":"Saturation and brightness","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":N,"aria-valuetext":`Saturation ${N}%, brightness ${S}%`,...he(w,(r,u)=>m({...a,s:r,v:1-u}),!0),onKeyDown:r=>{const u=r.shiftKey?10:1,o={ArrowRight:[u,0],ArrowLeft:[-u,0],ArrowUp:[0,u],ArrowDown:[0,-u],PageUp:[0,10],PageDown:[0,-10],Home:[-100,0],End:[100,0]}[r.key];o&&(r.preventDefault(),m({...a,s:H(N+o[0],0,100)/100,v:H(S+o[1],0,100)/100}))},children:t.jsx("span",{className:"ui-clpc__thumb",style:{left:`${a.s*100}%`,top:`${(1-a.v)*100}%`}})}),t.jsx("div",{ref:v,className:"ui-clpc__slider ui-clpc__slider--hue",role:"slider",tabIndex:0,dir:"ltr","aria-label":"Hue","aria-orientation":"horizontal","aria-valuemin":0,"aria-valuemax":360,"aria-valuenow":E,"aria-valuetext":`${E}°, ${ai(E)}`,...he(v,r=>m({...a,h:r*360})),onKeyDown:r=>{const u=Le(r,E,360);u!=null&&m({...a,h:u})},children:t.jsx("span",{className:"ui-clpc__knob",style:{"--p":a.h/360,background:`hsl(${E} 100% 50%)`}})}),n&&t.jsx("div",{ref:s,className:"ui-clpc__slider ui-clpc__slider--alpha",role:"slider",tabIndex:0,dir:"ltr","aria-label":"Opacity","aria-orientation":"horizontal","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":T,"aria-valuetext":`${T}%`,...he(s,r=>m({...a,a:Math.round(r*100)/100})),onKeyDown:r=>{const u=Le(r,T,100);u!=null&&m({...a,a:u/100})},children:t.jsx("span",{className:"ui-clpc__knob",style:{"--p":a.a}})}),t.jsxs("div",{className:"ui-clpc__fields",children:[t.jsx("span",{className:"ui-clpc__preview","aria-hidden":"true"}),t.jsxs("label",{className:"ui-clpc__hex","data-invalid":I||void 0,children:[t.jsx("span",{className:"ui-clpc__hash","aria-hidden":"true",children:"#"}),t.jsx("input",{className:"ui-clpc__input",value:p??k.slice(1).toUpperCase(),"aria-label":"Hex color","aria-invalid":I||void 0,spellCheck:!1,autoComplete:"off",autoCapitalize:"off",onChange:r=>{const u=r.target.value;f(u),_(!1),ti.test(u.trim())&&$(u)},onBlur:()=>{p!=null&&$(p),f(null),_(!1)},onKeyDown:r=>{r.key!=="Enter"||p==null||(r.preventDefault(),$(p)?f(null):_(!0))}})]}),n&&t.jsxs("span",{className:"ui-clpc__pct",children:[T,"%"]})]}),M.length>0&&t.jsx("div",{className:"ui-clpc__presets",role:"radiogroup","aria-label":"Presets",children:M.map((r,u)=>t.jsx("button",{type:"button",role:"radio",className:"ui-clpc__preset","aria-checked":u===z,"aria-label":r.label,title:r.label,tabIndex:u===(z>=0?z:0)?0:-1,style:{"--ui-clpc-p":r.value},onClick:()=>{const b=U(r.value);b&&m(re(n?b:{...b,a:1},a.h,n,a.s))},onKeyDown:b=>{const o=getComputedStyle(b.currentTarget).direction==="rtl",g={ArrowRight:o?-1:1,ArrowDown:1,ArrowLeft:o?1:-1,ArrowUp:-1}[b.key],C=b.key==="Home"?0:b.key==="End"?M.length-1:g!=null?(u+g+M.length)%M.length:null;if(C==null)return;b.preventDefault();const P=b.currentTarget.parentElement?.children[C];P?.focus(),P?.click()}},`${r.value}-${u}`))})]})}function he(e,i,n=!1){const c=a=>{const l=e.current;if(!l)return;const x=l.getBoundingClientRect(),h=n?0:x.height/2,p=H((a.clientX-x.left-h)/Math.max(1,x.width-h*2),0,1),f=H((a.clientY-x.top)/Math.max(1,x.height),0,1);i(p,f)};return{onPointerDown:a=>{a.button===0&&(e.current?.setPointerCapture(a.pointerId),e.current?.focus({preventScroll:!0}),a.preventDefault(),c(a))},onPointerMove:a=>{e.current?.hasPointerCapture(a.pointerId)&&c(a)},onPointerUp:a=>{e.current?.hasPointerCapture(a.pointerId)&&e.current.releasePointerCapture(a.pointerId)}}}function Le(e,i,n){const c=e.shiftKey?10:1,a={ArrowRight:i+c,ArrowUp:i+c,ArrowLeft:i-c,ArrowDown:i-c,PageUp:i+10,PageDown:i-10,Home:0,End:n};return e.key in a?(e.preventDefault(),H(a[e.key],0,n)):null}function fe(e,i,n){const[c,a]=d.useState(i),l=e!==void 0;return[l?e:c,h=>{l||a(h),n?.(h)}]}function ei(e,i,n,c){const x=document.documentElement.clientWidth||window.innerWidth,h=window.innerHeight;e.style.maxHeight="";const p=e.offsetWidth,f=e.offsetHeight,w={bottom:h-i.bottom-6-8,top:i.top-6-8};let v=n;w[v]<f&&w[v==="top"?"bottom":"top"]>w[v]&&(v=v==="top"?"bottom":"top");const s=Math.min(f,Math.max(160,w[v])),y=v==="bottom"?i.bottom+6:i.top-6-s;let k=c,m=k==="start"?i.left:i.right-p;k==="start"&&m+p>x-8&&i.right-p>=8?(k="end",m=i.right-p):k==="end"&&m<8&&i.left+p<=x-8&&(k="start",m=i.left),m=Math.min(Math.max(8,m),x-8-p),f>s&&(e.style.maxHeight=`${s}px`),e.style.top=`${Math.round(y)}px`,e.style.left=`${Math.round(m)}px`,e.dataset.side=v,e.dataset.align=k}const H=(e,i,n)=>Math.min(n,Math.max(i,e)),ae=e=>Math.round(H(e,0,255)).toString(16).padStart(2,"0"),ti=/^(#?([0-9a-f]{6}|[0-9a-f]{8})|rgba?\(.*\))$/i,ii=/^-?(\d+\.?\d*|\.\d+)%?$/;function U(e){const i=String(e??"").trim().toLowerCase(),n=/^#?([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/.exec(i)?.[1];if(n){const h=n.length<=4?[...n].map(f=>f+f).join(""):n,p=f=>parseInt(h.slice(f,f+2),16);return{r:p(0),g:p(2),b:p(4),a:h.length===8?p(6)/255:1}}const c=/^rgba?\(([^)]*)\)$/.exec(i)?.[1];if(c==null)return null;const a=c.trim().split(/\s*[,/]\s*|\s+/).filter(Boolean);if(a.length!==3&&a.length!==4||!a.every(h=>ii.test(h)))return null;const l=h=>H(Math.round(h.endsWith("%")?parseFloat(h)*2.55:parseFloat(h)),0,255),x=a[3]==null?1:H(a[3].endsWith("%")?parseFloat(a[3])/100:parseFloat(a[3]),0,1);return{r:l(a[0]),g:l(a[1]),b:l(a[2]),a:x}}const W=(e,i)=>`#${ae(e.r)}${ae(e.g)}${ae(e.b)}${i&&e.a<1?ae(e.a*255):""}`,xe=e=>`rgb(${Math.round(e.r)} ${Math.round(e.g)} ${Math.round(e.b)} / ${e.a})`;function be({h:e,s:i,v:n,a:c}){const a=l=>{const x=(l+e/60)%6;return Math.round((n-n*i*Math.max(0,Math.min(x,4-x,1)))*255)};return{r:a(5),g:a(3),b:a(1),a:c}}function re({r:e,g:i,b:n,a:c},a,l,x=0){const h=e/255,p=i/255,f=n/255,w=Math.max(h,p,f),v=w-Math.min(h,p,f);let s=a;return v>0&&(s=w===h?(p-f)/v%6:w===p?(f-h)/v+2:(h-p)/v+4,s=(s*60+360)%360),{h:s,s:w===0?x:v/w,v:w,a:l?c:1}}const ai=e=>e<15?"red":e<45?"orange":e<70?"yellow":e<165?"green":e<195?"cyan":e<255?"blue":e<290?"purple":e<335?"pink":"red",Pe=`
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
`;B("k",Object.freeze(Object.defineProperty({__proto__:null,ColorPicker:Gt,ColorPickerPanel:Qt},Symbol.toStringTag,{value:"Module"})));const ge="#0190fe";function ri({value:e,defaultValue:i,onValueChange:n,alpha:c,presets:a,open:l,defaultOpen:x=!1,onOpenChange:h,label:p="Color",showValue:f=!0,size:w="md",side:v="bottom",align:s="start",name:y,className:k,disabled:m,ref:N,onClick:S,...E}){const[T,M]=ve(e,i??ge,n),[z,I]=ve(l,x,h),_=d.useId(),$=d.useRef(null),r=d.useRef(null),u=d.useRef(null),b=d.useRef(I);b.current=I;const o=d.useRef(!z);z||(o.current=!0);const g=K(T),C=g?q(g,!1).toUpperCase():T,P=g&&c&&g.a<1?`${Math.round(g.a*100)}%`:null,R=j=>!!j&&(!!u.current?.contains(j)||!!$.current?.contains(j));return d.useLayoutEffect(()=>{const j=u.current;if(!z||!j)return;"showPopover"in j&&!j.matches(":popover-open")&&j.showPopover();const L=()=>{r.current&&oi(j,r.current.getBoundingClientRect(),v,s)};L(),window.addEventListener("resize",L),window.addEventListener("scroll",L,!0);const A=typeof ResizeObserver>"u"?null:new ResizeObserver(L);return A?.observe(j),()=>{window.removeEventListener("resize",L),window.removeEventListener("scroll",L,!0),A?.disconnect(),"hidePopover"in j&&j.isConnected&&j.matches(":popover-open")&&j.hidePopover()}},[z,v,s]),d.useEffect(()=>{const j=u.current;if(!z||!j)return;o.current&&!j.contains(document.activeElement)&&j.querySelector("[role=slider]")?.focus({preventScroll:!0}),o.current=!1;const L=()=>b.current(!1);let A=j.contains(document.activeElement);const J=()=>A=!0,G=D=>A=!!D.relatedTarget&&j.contains(D.relatedTarget);j.addEventListener("focusin",J),j.addEventListener("focusout",G);const Q=D=>{R(D.target)||L()},ee=D=>{if(D.key!=="Escape"||D.defaultPrevented)return;D.preventDefault(),D.stopPropagation();const O=R(document.activeElement);L(),O&&r.current?.focus({preventScroll:!0})},te=D=>{const O=D.relatedTarget;R(D.target)&&O&&!R(O)&&L()};return document.addEventListener("pointerdown",Q,!0),window.addEventListener("keydown",ee,!0),document.addEventListener("focusout",te),()=>{document.removeEventListener("pointerdown",Q,!0),window.removeEventListener("keydown",ee,!0),document.removeEventListener("focusout",te),j.removeEventListener("focusin",J),j.removeEventListener("focusout",G);const D=r.current;A&&window.setTimeout(()=>{const O=document.activeElement;D?.isConnected&&(!O||O===document.body)&&D.focus({preventScroll:!0})})}},[z]),t.jsxs("span",{ref:$,className:["ui-clp",k].filter(Boolean).join(" "),"data-size":w==="sm"?"sm":"md",children:[t.jsx("style",{href:"ui-color-picker",precedence:"default",children:Ae}),t.jsxs("button",{...E,ref:j=>{r.current=j,typeof N=="function"?N(j):N&&(N.current=j)},type:"button",className:"ui-clp__trigger","data-bare":!f||void 0,disabled:m,"aria-haspopup":"dialog","aria-expanded":z,"aria-controls":z?`${_}-card`:void 0,onClick:j=>{S?.(j),j.defaultPrevented||I(!z)},children:[t.jsx("span",{className:"ui-clp__swatch",style:{"--ui-clp-c":g?_e(g):T},"aria-hidden":"true"}),t.jsxs("span",{className:f?"ui-clp__value":"ui-clp__sr",children:[t.jsxs("span",{className:"ui-clp__sr",children:[p,": "]}),C,P&&t.jsxs("span",{className:"ui-clp__alpha",children:[" ",P]})]})]}),y&&t.jsx("input",{type:"hidden",name:y,value:g?q(g,!!c):T}),z&&t.jsx("div",{ref:u,id:`${_}-card`,className:"ui-clp__pop",role:"dialog","aria-label":p,popover:"manual","data-side":v,"data-align":s,children:t.jsx(Re,{value:T,onChange:M,alpha:c,presets:a})})]})}function ni({value:e,defaultValue:i,onValueChange:n,alpha:c,presets:a,className:l,...x}){const[h,p]=ve(e,i??ge,n);return t.jsxs("div",{...x,className:["ui-clp","ui-clp--inline",l].filter(Boolean).join(" "),children:[t.jsx("style",{href:"ui-color-picker",precedence:"default",children:Ae}),t.jsx(Re,{value:h,onChange:p,alpha:c,presets:a})]})}function Re({value:e,onChange:i,alpha:n,presets:c}){const[a,l]=d.useState(()=>oe(K(e)??K(ge),0,n)),[x,h]=d.useState(e),[p,f]=d.useState(null),w=d.useRef(null),v=d.useRef(null),s=d.useRef(null);if(e!==x){h(e);const r=K(e);r&&q(r,!!n)!==q(we(a),!!n)&&l(oe(r,a.h,n,a.s))}const y=we(a),k=q(y,!!n),m=r=>{l(r);const u=q(we(r),!!n);u!==e&&i(u)},N=Math.round(a.s*100),S=Math.round(a.v*100),E=Math.round(a.h),T=Math.round(a.a*100),M=(c??[]).map(r=>typeof r=="string"?{value:r,label:r.toUpperCase()}:r),z=M.findIndex(r=>{const u=K(r.value);return!!u&&q(u,!!n)===k}),[I,_]=d.useState(!1),$=r=>{const u=K(r);return u&&m(oe(n?u:{...u,a:1},a.h,n,a.s)),!!u};return t.jsxs("div",{className:"ui-clp__panel",style:{"--ui-clp-c":_e(y),"--ui-clp-solid":_e({...y,a:1}),"--ui-clp-hue":`hsl(${E} 100% 50%)`},children:[t.jsx("div",{ref:w,className:"ui-clp__area",role:"slider",tabIndex:0,dir:"ltr","aria-label":"Saturation and brightness","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":N,"aria-valuetext":`Saturation ${N}%, brightness ${S}%`,...me(w,(r,u)=>m({...a,s:r,v:1-u}),!0),onKeyDown:r=>{const u=r.shiftKey?10:1,o={ArrowRight:[u,0],ArrowLeft:[-u,0],ArrowUp:[0,u],ArrowDown:[0,-u],PageUp:[0,10],PageDown:[0,-10],Home:[-100,0],End:[100,0]}[r.key];o&&(r.preventDefault(),m({...a,s:F(N+o[0],0,100)/100,v:F(S+o[1],0,100)/100}))},children:t.jsx("span",{className:"ui-clp__thumb",style:{left:`${a.s*100}%`,top:`${(1-a.v)*100}%`}})}),t.jsx("div",{ref:v,className:"ui-clp__slider ui-clp__slider--hue",role:"slider",tabIndex:0,dir:"ltr","aria-label":"Hue","aria-orientation":"horizontal","aria-valuemin":0,"aria-valuemax":360,"aria-valuenow":E,"aria-valuetext":`${E}°, ${ui(E)}`,...me(v,r=>m({...a,h:r*360})),onKeyDown:r=>{const u=De(r,E,360);u!=null&&m({...a,h:u})},children:t.jsx("span",{className:"ui-clp__knob",style:{"--p":a.h/360,background:`hsl(${E} 100% 50%)`}})}),n&&t.jsx("div",{ref:s,className:"ui-clp__slider ui-clp__slider--alpha",role:"slider",tabIndex:0,dir:"ltr","aria-label":"Opacity","aria-orientation":"horizontal","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":T,"aria-valuetext":`${T}%`,...me(s,r=>m({...a,a:Math.round(r*100)/100})),onKeyDown:r=>{const u=De(r,T,100);u!=null&&m({...a,a:u/100})},children:t.jsx("span",{className:"ui-clp__knob",style:{"--p":a.a}})}),t.jsxs("div",{className:"ui-clp__fields",children:[t.jsx("span",{className:"ui-clp__preview","aria-hidden":"true"}),t.jsxs("label",{className:"ui-clp__hex","data-invalid":I||void 0,children:[t.jsx("span",{className:"ui-clp__hash","aria-hidden":"true",children:"#"}),t.jsx("input",{className:"ui-clp__input",value:p??k.slice(1).toUpperCase(),"aria-label":"Hex color","aria-invalid":I||void 0,spellCheck:!1,autoComplete:"off",autoCapitalize:"off",onChange:r=>{const u=r.target.value;f(u),_(!1),ci.test(u.trim())&&$(u)},onBlur:()=>{p!=null&&$(p),f(null),_(!1)},onKeyDown:r=>{r.key!=="Enter"||p==null||(r.preventDefault(),$(p)?f(null):_(!0))}})]}),n&&t.jsxs("span",{className:"ui-clp__pct",children:[T,"%"]})]}),M.length>0&&t.jsx("div",{className:"ui-clp__presets",role:"radiogroup","aria-label":"Presets",children:M.map((r,u)=>t.jsx("button",{type:"button",role:"radio",className:"ui-clp__preset","aria-checked":u===z,"aria-label":r.label,title:r.label,tabIndex:u===(z>=0?z:0)?0:-1,style:{"--ui-clp-p":r.value},onClick:()=>{const b=K(r.value);b&&m(oe(n?b:{...b,a:1},a.h,n,a.s))},onKeyDown:b=>{const o=getComputedStyle(b.currentTarget).direction==="rtl",g={ArrowRight:o?-1:1,ArrowDown:1,ArrowLeft:o?1:-1,ArrowUp:-1}[b.key],C=b.key==="Home"?0:b.key==="End"?M.length-1:g!=null?(u+g+M.length)%M.length:null;if(C==null)return;b.preventDefault();const P=b.currentTarget.parentElement?.children[C];P?.focus(),P?.click()}},`${r.value}-${u}`))})]})}function me(e,i,n=!1){const c=a=>{const l=e.current;if(!l)return;const x=l.getBoundingClientRect(),h=n?0:x.height/2,p=F((a.clientX-x.left-h)/Math.max(1,x.width-h*2),0,1),f=F((a.clientY-x.top)/Math.max(1,x.height),0,1);i(p,f)};return{onPointerDown:a=>{a.button===0&&(e.current?.setPointerCapture(a.pointerId),e.current?.focus({preventScroll:!0}),a.preventDefault(),c(a))},onPointerMove:a=>{e.current?.hasPointerCapture(a.pointerId)&&c(a)},onPointerUp:a=>{e.current?.hasPointerCapture(a.pointerId)&&e.current.releasePointerCapture(a.pointerId)}}}function De(e,i,n){const c=e.shiftKey?10:1,a={ArrowRight:i+c,ArrowUp:i+c,ArrowLeft:i-c,ArrowDown:i-c,PageUp:i+10,PageDown:i-10,Home:0,End:n};return e.key in a?(e.preventDefault(),F(a[e.key],0,n)):null}function ve(e,i,n){const[c,a]=d.useState(i),l=e!==void 0;return[l?e:c,h=>{l||a(h),n?.(h)}]}function oi(e,i,n,c){const x=document.documentElement.clientWidth||window.innerWidth,h=window.innerHeight;e.style.maxHeight="";const p=e.offsetWidth,f=e.offsetHeight,w={bottom:h-i.bottom-6-8,top:i.top-6-8};let v=n;w[v]<f&&w[v==="top"?"bottom":"top"]>w[v]&&(v=v==="top"?"bottom":"top");const s=Math.min(f,Math.max(160,w[v])),y=v==="bottom"?i.bottom+6:i.top-6-s;let k=c,m=k==="start"?i.left:i.right-p;k==="start"&&m+p>x-8&&i.right-p>=8?(k="end",m=i.right-p):k==="end"&&m<8&&i.left+p<=x-8&&(k="start",m=i.left),m=Math.min(Math.max(8,m),x-8-p),f>s&&(e.style.maxHeight=`${s}px`),e.style.top=`${Math.round(y)}px`,e.style.left=`${Math.round(m)}px`,e.dataset.side=v,e.dataset.align=k}const F=(e,i,n)=>Math.min(n,Math.max(i,e)),ne=e=>Math.round(F(e,0,255)).toString(16).padStart(2,"0"),ci=/^(#?([0-9a-f]{6}|[0-9a-f]{8})|rgba?\(.*\))$/i,si=/^-?(\d+\.?\d*|\.\d+)%?$/;function K(e){const i=String(e??"").trim().toLowerCase(),n=/^#?([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/.exec(i)?.[1];if(n){const h=n.length<=4?[...n].map(f=>f+f).join(""):n,p=f=>parseInt(h.slice(f,f+2),16);return{r:p(0),g:p(2),b:p(4),a:h.length===8?p(6)/255:1}}const c=/^rgba?\(([^)]*)\)$/.exec(i)?.[1];if(c==null)return null;const a=c.trim().split(/\s*[,/]\s*|\s+/).filter(Boolean);if(a.length!==3&&a.length!==4||!a.every(h=>si.test(h)))return null;const l=h=>F(Math.round(h.endsWith("%")?parseFloat(h)*2.55:parseFloat(h)),0,255),x=a[3]==null?1:F(a[3].endsWith("%")?parseFloat(a[3])/100:parseFloat(a[3]),0,1);return{r:l(a[0]),g:l(a[1]),b:l(a[2]),a:x}}const q=(e,i)=>`#${ne(e.r)}${ne(e.g)}${ne(e.b)}${i&&e.a<1?ne(e.a*255):""}`,_e=e=>`rgb(${Math.round(e.r)} ${Math.round(e.g)} ${Math.round(e.b)} / ${e.a})`;function we({h:e,s:i,v:n,a:c}){const a=l=>{const x=(l+e/60)%6;return Math.round((n-n*i*Math.max(0,Math.min(x,4-x,1)))*255)};return{r:a(5),g:a(3),b:a(1),a:c}}function oe({r:e,g:i,b:n,a:c},a,l,x=0){const h=e/255,p=i/255,f=n/255,w=Math.max(h,p,f),v=w-Math.min(h,p,f);let s=a;return v>0&&(s=w===h?(p-f)/v%6:w===p?(f-h)/v+2:(h-p)/v+4,s=(s*60+360)%360),{h:s,s:w===0?x:v/w,v:w,a:l?c:1}}const ui=e=>e<15?"red":e<45?"orange":e<70?"yellow":e<165?"green":e<195?"cyan":e<255?"blue":e<290?"purple":e<335?"pink":"red",Ae=`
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
`;B("l",Object.freeze(Object.defineProperty({__proto__:null,ColorPicker:ri,ColorPickerPanel:ni},Symbol.toStringTag,{value:"Module"})));function li(e,i){const n=Math.max(0,Math.round((i-e)/1e3));if(n<45)return"just now";const c=Math.round(n/60);if(c<60)return`${c}min ago`;const a=Math.round(c/60);if(a<24)return`${a}h ago`;const l=Math.round(a/24);return l<30?`${l}d ago`:l<365?`${Math.round(l/30)}mo ago`:`${Math.round(l/365)}y ago`}const di=new Intl.NumberFormat("en"),pi=e=>e.split(/\s+/).map(i=>Array.from(i).find(n=>/[\p{L}\p{N}]/u.test(n))).filter(Boolean).slice(0,2).join("").toUpperCase();function hi({title:e="Comment",messages:i,currentUser:n,assistant:c,onReply:a,onClose:l,className:x}){const[h,p]=d.useState(i),[f]=d.useState(()=>new Set(i.filter(_=>_.author.assistant).map(_=>_.id))),[w,v]=d.useState(new Set),[s,y]=d.useState(""),[k,m]=d.useState(!1),[N,S]=d.useState(()=>Date.now()),E=d.useRef(null),T=xi(E);d.useEffect(()=>{const _=window.setInterval(()=>S(Date.now()),3e4);return()=>window.clearInterval(_)},[]),d.useEffect(()=>{E.current?.scrollTo({top:E.current.scrollHeight,behavior:"smooth"})},[h.length,k]);const M=async()=>{const _=s.trim();if(!_||k)return;y(""),S(Date.now()),z(!0),p(r=>[...r,{id:`m-${Date.now()}`,author:n,createdAt:Date.now(),text:_}]);const $=a?.(_);if($){m(!0);try{const r=await $;r&&p(u=>[...u,{...r,createdAt:Date.now()}])}finally{m(!1),S(Date.now())}}},z=_=>{const $=E.current;$&&($.style.maxHeight=_?`${$.offsetHeight}px`:"")},I=_=>{z(!1),v($=>{const r=new Set($);return r.has(_)?r.delete(_):r.add(_),r})};return t.jsxs(t.Fragment,{children:[t.jsx("style",{href:"ui-comment-thread-clean",precedence:"default",children:bi}),t.jsxs("section",{className:["ui-ctc",x].filter(Boolean).join(" "),"aria-label":e,children:[t.jsxs("header",{className:"ui-ctc__head",children:[t.jsx("h3",{className:"ui-ctc__title",title:e,dir:"auto",children:e}),t.jsxs("span",{className:"ui-ctc__count",children:[di.format(h.length)," ",h.length===1?"message":"messages"]}),l&&t.jsx("button",{type:"button",className:"ui-ctc__icon-btn","aria-label":"Close comment",onClick:l,children:t.jsx(Oe,{d:"m4.5 4.5 7 7M11.5 4.5l-7 7"})})]}),t.jsx("div",{className:"ui-ctc__morph",ref:T,children:t.jsxs("div",{className:"ui-ctc__scroll",ref:E,"aria-live":"polite",children:[h.map(_=>{const $=w.has(_.id),r=/^\/edit\b/i.test(_.text.trim());return t.jsxs("article",{className:"ui-ctc__msg","data-delayed":f.has(_.id)||void 0,children:[t.jsxs("div",{className:"ui-ctc__meta",children:[t.jsx(Be,{author:_.author}),t.jsx("span",{className:"ui-ctc__name",title:_.author.name,dir:"auto",children:_.author.name}),t.jsx("time",{className:"ui-ctc__time",dateTime:new Date(_.createdAt).toISOString(),children:li(+_.createdAt,N)})]}),_.text&&t.jsx("p",{className:"ui-ctc__text",dir:"auto",children:r?t.jsxs(t.Fragment,{children:[t.jsx("span",{className:"ui-ctc__command",children:"/edit"})," ",_.text.trim().replace(/^\/edit\s*/i,"")]}):_.text}),_.status&&t.jsxs("div",{className:"ui-ctc__status",children:[t.jsxs("button",{type:"button",className:"ui-ctc__status-btn","aria-expanded":$,disabled:!_.details?.length,onClick:()=>I(_.id),children:[t.jsx("svg",{viewBox:"0 0 16 16",className:"ui-ctc__check","aria-hidden":"true",children:t.jsx("path",{d:"M1.5 8a6.5 6.5 0 1 1 13 0 6.5 6.5 0 0 1-13 0Zm8.9-1.2a.5.5 0 0 0-.8-.6L7.44 9.23 6.35 8.15a.5.5 0 1 0-.7.7l1.5 1.5a.5.5 0 0 0 .76-.06l2.5-3.5Z"})}),t.jsx("span",{className:"ui-ctc__status-text",title:_.status,dir:"auto",children:_.status}),!!_.details?.length&&t.jsx("span",{className:"ui-ctc__chevron",children:t.jsx(Oe,{d:"m5 6.5 3 3 3-3"})})]}),!!_.details?.length&&t.jsx("div",{className:"ui-ctc__details","data-open":$||void 0,inert:!$,children:t.jsx("ul",{children:_.details.map((u,b)=>t.jsx("li",{dir:"auto",style:{"--i":b},children:u},b))})})]})]},_.id)}),k&&c&&t.jsxs("article",{className:"ui-ctc__msg","aria-label":`${c.name} is thinking`,children:[t.jsxs("div",{className:"ui-ctc__meta",children:[t.jsx(Be,{author:c}),t.jsx("span",{className:"ui-ctc__name",children:c.name})]}),t.jsx("p",{className:"ui-ctc__text",children:t.jsx("span",{className:"ui-ctc__thinking","data-text":"Thinking…",children:"Thinking…"})})]})]})}),t.jsxs("form",{className:"ui-ctc__composer",onSubmit:_=>{_.preventDefault(),M()},children:[t.jsx("input",{className:"ui-ctc__input",value:s,onChange:_=>y(_.target.value),placeholder:c?`Reply, or ask @${c.name}…`:"Add comment…","aria-label":"Reply"}),t.jsx("button",{type:"submit",className:"ui-ctc__send","aria-label":"Send reply",disabled:!s.trim()||k,children:t.jsx("svg",{viewBox:"0 0 16 16","aria-hidden":"true",children:t.jsx("path",{d:"M8 12.5v-9M4.25 7.25 8 3.5l3.75 3.75"})})})]})]})]})}function Be({author:e}){const[i,n]=d.useState(!1);return e.avatar&&typeof e.avatar!="string"?t.jsx("span",{className:"ui-ctc__avatar",children:e.avatar}):typeof e.avatar=="string"&&!i?t.jsx("img",{className:"ui-ctc__avatar",src:e.avatar,alt:"",width:20,height:20,loading:"lazy",onError:()=>n(!0)}):t.jsx("span",{className:"ui-ctc__avatar ui-ctc__avatar--initials","aria-hidden":"true",children:pi(e.name)})}function fi(){const e=d.useId();return t.jsxs("svg",{viewBox:"0 0 24 24",width:"24",height:"24","aria-hidden":"true",children:[t.jsx("defs",{children:t.jsxs("linearGradient",{id:`${e}-fill`,x1:"3",y1:"3",x2:"21",y2:"21",gradientUnits:"userSpaceOnUse",children:[t.jsx("stop",{offset:"0",stopColor:"#5b9dff"}),t.jsx("stop",{offset:"0.5",stopColor:"#2f6bff"}),t.jsx("stop",{offset:"1",stopColor:"#8b5cf6"})]})}),t.jsx("circle",{cx:"12",cy:"12",r:"12",fill:`url(#${e}-fill)`})]})}const Oe=({d:e})=>t.jsx("svg",{viewBox:"0 0 16 16",className:"ui-ctc__glyph","aria-hidden":"true",children:t.jsx("path",{d:e})});function xi(e){const i=d.useRef(null);return d.useLayoutEffect(()=>{const n=i.current,c=e.current;if(!n||!c)return;const a=()=>{n.style.height=`${c.offsetHeight}px`};a();const l=new ResizeObserver(a);l.observe(c);const x=requestAnimationFrame(()=>n.setAttribute("data-smooth",""));return()=>{l.disconnect(),cancelAnimationFrame(x)}},[e]),i}const bi=`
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
`;B("m",Object.freeze(Object.defineProperty({__proto__:null,AssistantMark:fi,CommentThread:hi},Symbol.toStringTag,{value:"Module"})));function gi(e,i){const n=Math.max(0,Math.round((i-e)/1e3));if(n<45)return"just now";const c=Math.round(n/60);if(c<60)return`${c}min ago`;const a=Math.round(c/60);if(a<24)return`${a}h ago`;const l=Math.round(a/24);return l<30?`${l}d ago`:l<365?`${Math.round(l/30)}mo ago`:`${Math.round(l/365)}y ago`}const mi=new Intl.NumberFormat("en"),vi=e=>e.split(/\s+/).map(i=>Array.from(i).find(n=>/[\p{L}\p{N}]/u.test(n))).filter(Boolean).slice(0,2).join("").toUpperCase();function _i({title:e="Comment",messages:i,currentUser:n,assistant:c,onReply:a,onClose:l,className:x}){const[h,p]=d.useState(i),[f]=d.useState(()=>new Set(i.filter(_=>_.author.assistant).map(_=>_.id))),[w,v]=d.useState(new Set),[s,y]=d.useState(""),[k,m]=d.useState(!1),[N,S]=d.useState(()=>Date.now()),E=d.useRef(null),T=ki(E);d.useEffect(()=>{const _=window.setInterval(()=>S(Date.now()),3e4);return()=>window.clearInterval(_)},[]),d.useEffect(()=>{E.current?.scrollTo({top:E.current.scrollHeight,behavior:"smooth"})},[h.length,k]);const M=async()=>{const _=s.trim();if(!_||k)return;y(""),S(Date.now()),z(!0),p(r=>[...r,{id:`m-${Date.now()}`,author:n,createdAt:Date.now(),text:_}]);const $=a?.(_);if($){m(!0);try{const r=await $;r&&p(u=>[...u,{...r,createdAt:Date.now()}])}finally{m(!1),S(Date.now())}}},z=_=>{const $=E.current;$&&($.style.maxHeight=_?`${$.offsetHeight}px`:"")},I=_=>{z(!1),v($=>{const r=new Set($);return r.has(_)?r.delete(_):r.add(_),r})};return t.jsxs(t.Fragment,{children:[t.jsx("style",{href:"ui-comment-thread",precedence:"default",children:yi}),t.jsxs("section",{className:["ui-ct",x].filter(Boolean).join(" "),"aria-label":e,children:[t.jsxs("header",{className:"ui-ct__head",children:[t.jsx("h3",{className:"ui-ct__title",title:e,dir:"auto",children:e}),t.jsxs("span",{className:"ui-ct__count",children:[mi.format(h.length)," ",h.length===1?"message":"messages"]}),l&&t.jsx("button",{type:"button",className:"ui-ct__icon-btn","aria-label":"Close comment",onClick:l,children:t.jsx(ce,{d:"m4 4 8 8M12 4l-8 8"})})]}),t.jsx("div",{className:"ui-ct__card ui-ct__morph",ref:T,children:t.jsxs("div",{className:"ui-ct__scroll",ref:E,"aria-live":"polite",children:[h.map(_=>{const $=w.has(_.id),r=/^\/edit\b/i.test(_.text.trim());return t.jsxs("article",{className:"ui-ct__msg","data-delayed":f.has(_.id)||void 0,children:[t.jsxs("div",{className:"ui-ct__meta",children:[t.jsx(He,{author:_.author}),t.jsx("span",{className:"ui-ct__name",title:_.author.name,dir:"auto",children:_.author.name}),t.jsx("time",{className:"ui-ct__time",dateTime:new Date(_.createdAt).toISOString(),children:gi(+_.createdAt,N)})]}),_.text&&t.jsx("p",{className:"ui-ct__text",dir:"auto",children:r?t.jsxs(t.Fragment,{children:[t.jsx("span",{className:"ui-ct__command",children:"/Edit"})," ",_.text.trim().replace(/^\/edit\s*/i,"")]}):_.text}),_.status&&t.jsxs("div",{className:"ui-ct__status",children:[t.jsxs("button",{type:"button",className:"ui-ct__status-btn","aria-expanded":$,disabled:!_.details?.length,onClick:()=>I(_.id),children:[t.jsx("span",{className:"ui-ct__check",children:t.jsx(ce,{d:"m4 8.3 2.6 2.6L12 5.4",size:12})}),t.jsx("span",{className:"ui-ct__status-text",title:_.status,dir:"auto",children:_.status}),!!_.details?.length&&t.jsx("span",{className:"ui-ct__chevron",children:t.jsx(ce,{d:"m4.5 6.25 3.5 3.5 3.5-3.5",size:14})})]}),!!_.details?.length&&t.jsx("div",{className:"ui-ct__details","data-open":$||void 0,inert:!$,children:t.jsx("ul",{children:_.details.map((u,b)=>t.jsx("li",{dir:"auto",style:{"--i":b},children:u},b))})})]})]},_.id)}),k&&c&&t.jsxs("article",{className:"ui-ct__msg","aria-label":`${c.name} is thinking`,children:[t.jsxs("div",{className:"ui-ct__meta",children:[t.jsx(He,{author:c}),t.jsx("span",{className:"ui-ct__name",children:c.name})]}),t.jsx("p",{className:"ui-ct__thinking",children:"Thinking…"})]})]})}),t.jsxs("form",{className:"ui-ct__composer",onSubmit:_=>{_.preventDefault(),M()},children:[t.jsx("input",{className:"ui-ct__input",value:s,onChange:_=>y(_.target.value),placeholder:c?`Reply, or ask @${c.name}…`:"Add comment…","aria-label":"Reply"}),t.jsx("button",{type:"submit",className:"ui-ct__send","aria-label":"Send reply",disabled:!s.trim()||k,children:t.jsx(ce,{d:"M8 13V3M3.5 7.5 8 3l4.5 4.5",size:14})})]})]})]})}function He({author:e}){const[i,n]=d.useState(!1);return e.avatar&&typeof e.avatar!="string"?t.jsx("span",{className:"ui-ct__avatar",children:e.avatar}):typeof e.avatar=="string"&&!i?t.jsx("img",{className:"ui-ct__avatar",src:e.avatar,alt:"",width:24,height:24,loading:"lazy",onError:()=>n(!0)}):t.jsx("span",{className:"ui-ct__avatar ui-ct__avatar--initials","aria-hidden":"true",children:vi(e.name)})}function wi(){const e=d.useId();return t.jsxs("svg",{viewBox:"0 0 24 24",width:"24",height:"24","aria-hidden":"true",children:[t.jsx("defs",{children:t.jsxs("linearGradient",{id:`${e}-fill`,x1:"3",y1:"3",x2:"21",y2:"21",gradientUnits:"userSpaceOnUse",children:[t.jsx("stop",{offset:"0",stopColor:"#5b9dff"}),t.jsx("stop",{offset:"0.5",stopColor:"#2f6bff"}),t.jsx("stop",{offset:"1",stopColor:"#8b5cf6"})]})}),t.jsx("circle",{cx:"12",cy:"12",r:"12",fill:`url(#${e}-fill)`})]})}const ce=({d:e,size:i=16})=>t.jsx("svg",{viewBox:"0 0 16 16",width:i,height:i,fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:t.jsx("path",{d:e})});function ki(e){const i=d.useRef(null);return d.useLayoutEffect(()=>{const n=i.current,c=e.current;if(!n||!c)return;const a=()=>{n.style.height=`${c.offsetHeight}px`};a();const l=new ResizeObserver(a);l.observe(c);const x=requestAnimationFrame(()=>n.setAttribute("data-smooth",""));return()=>{l.disconnect(),cancelAnimationFrame(x)}},[e]),i}const yi=`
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
`;B("n",Object.freeze(Object.defineProperty({__proto__:null,AssistantMark:wi,CommentThread:_i},Symbol.toStringTag,{value:"Module"})));const ji=500,Ni=10,Si=e=>e.key==="ContextMenu"||e.shiftKey&&e.key==="F10",Ci='button, [href], input, select, textarea, summary, [tabindex]:not([tabindex="-1"])',ke=e=>!!e?.closest('input, textarea, select, [contenteditable=""], [contenteditable="true"]');function $i({children:e,items:i,title:n,"aria-label":c="Actions",disabled:a,onOpenChange:l,width:x,menuClassName:h}){const p=d.useId(),f=d.useRef(null),[w,v]=d.useState(null),s=d.useRef(0),y=d.useRef(0),k=d.useRef(null),m=d.useRef(l);m.current=l;const N=r=>{const u=typeof i=="function"?i(r):i;return Array.isArray(u)?u.filter(Boolean):[]},S=(r,u,b,o)=>{if(a||!N(b).length)return!1;const g=document.activeElement,C=f.current,P=b.closest(Ci),R=g&&C?.contains(g)?g:P&&C?.contains(P)?P:C&&C.tabIndex>=0?C:null;return v({x:r,y:u,target:b,back:R,keyboard:o,n:++s.current}),m.current?.(!0,b),!0},E=r=>{const u=w?.back??null;r==="now"&&u?.focus({preventScroll:!0}),v(null),m.current?.(!1,null),r===!0&&Ei(u)};d.useEffect(()=>()=>window.clearTimeout(k.current?.timer),[]);const T=()=>{window.clearTimeout(k.current?.timer),k.current=null};if(!d.isValidElement(e))return t.jsx(t.Fragment,{children:e});const M=e.props,z=(r,u)=>M[r]?.(u),I=(r,u)=>b=>{z(r,b),b.defaultPrevented||u(b)},_=d.cloneElement(e,{ref:r=>{f.current=r;const u=M.ref;typeof u=="function"?u(r):u&&(u.current=r)},style:a?M.style:{WebkitTouchCallout:"none",...M.style},onContextMenu:I("onContextMenu",r=>{if(Date.now()-y.current<600)return r.preventDefault();const u=r.target;if(a||ke(u))return;const b=!!k.current;T(),S(r.clientX,r.clientY,u,!1)&&(r.preventDefault(),b&&(y.current=Date.now()))}),onKeyDown:I("onKeyDown",r=>{if(!Si(r)||a)return;const u=r.target;if(ke(u))return;const b=u.getBoundingClientRect(),g=getComputedStyle(u).direction==="rtl"?b.right-Math.min(12,b.width/2):b.left+Math.min(12,b.width/2);S(g,b.top+Math.min(b.height,26),u,!0)&&(r.preventDefault(),y.current=Date.now())}),onPointerDown:I("onPointerDown",r=>{if(T(),r.pointerType!=="touch"||a||ke(r.target))return;const u=r.target,{clientX:b,clientY:o}=r;k.current={x:b,y:o,timer:window.setTimeout(()=>{k.current=null,S(b,o,u,!1)&&(y.current=Date.now())},ji)}}),onPointerMove:I("onPointerMove",r=>{const u=k.current;u&&Math.hypot(r.clientX-u.x,r.clientY-u.y)>Ni&&T()}),onPointerUp:I("onPointerUp",T),onPointerCancel:I("onPointerCancel",T),onClickCapture:r=>{Date.now()-y.current<600&&(r.preventDefault(),r.stopPropagation()),z("onClickCapture",r)}}),$=w?N(w.target):[];return t.jsxs(t.Fragment,{children:[t.jsx("style",{href:"ui-context-menu-clean",precedence:"default",children:Ri}),_,w&&$.length>0&&t.jsx(Mi,{id:`${p}-menu`,at:w,items:$,title:n,label:c,width:x,className:h,onClose:E},w.n)]})}function Mi({id:e,at:i,items:n,title:c,label:a,width:l,className:x,onClose:h}){const p=d.useRef(null),f=d.useRef(h);f.current=h;const w=`${e}-title`;d.useLayoutEffect(()=>{const s=p.current;if(!s)return;Ue(s);const y=getComputedStyle(i.target).direction==="rtl",k=()=>Ke(s,new DOMRect(i.x,i.y,0,0),"bottom",y?"end":"start",0);k();const m=typeof ResizeObserver>"u"?null:new ResizeObserver(k);return m?.observe(s),()=>{m?.disconnect(),We(s)}},[]),d.useEffect(()=>{const s=p.current?.querySelector(":scope > .ui-ctxc__list");if(s){if(!i.keyboard)return s.focus({preventScroll:!0});V(X(s)[0]??s)}},[]),d.useEffect(()=>{const s=N=>N instanceof Node&&!!p.current?.contains(N),y=N=>!s(N.target)&&f.current(!1),k=N=>{const S=N.target;s(S)||(S===document||S instanceof Node&&S.contains(i.target))&&f.current(!1)},m=()=>f.current(!1);return document.addEventListener("pointerdown",y,!0),window.addEventListener("scroll",k,!0),window.addEventListener("resize",m),window.addEventListener("blur",m),()=>{document.removeEventListener("pointerdown",y,!0),window.removeEventListener("scroll",k,!0),window.removeEventListener("resize",m),window.removeEventListener("blur",m)}},[]);const v=s=>s.stopPropagation();return t.jsxs("div",{ref:p,className:["ui-ctxc","ui-ctxc__panel",x].filter(Boolean).join(" "),popover:"manual",style:l!=null?{width:l,maxWidth:"calc(100vw - 16px)"}:void 0,onClick:v,onDoubleClick:v,onPointerDown:v,onMouseDown:v,onContextMenu:s=>{s.preventDefault(),s.stopPropagation()},children:[c&&t.jsx("span",{className:"ui-ctxc__title",id:w,children:c}),t.jsx(Fe,{id:e,items:n,labelledBy:c?w:void 0,label:c?void 0:a,onPick:()=>h(!0),onClose:h})]})}function Fe({id:e,items:i,empty:n,labelledBy:c,label:a,onPick:l,onClose:x,onBack:h}){const p=d.useId(),f=d.useRef(null),[w,v]=d.useState(null),[s,y]=d.useState(null),k=d.useRef(0),m=d.useRef(null),N=d.useRef({text:"",at:0});d.useEffect(()=>()=>window.clearTimeout(k.current),[]);const S=()=>{window.clearTimeout(k.current),m.current=null},E=(o,g,C)=>{window.clearTimeout(k.current),m.current=C,k.current=window.setTimeout(()=>{m.current=null,o()},g)},T=o=>f.current?.querySelector(`:scope > [data-index="${o}"]`)??null,M=(o,g)=>{S(),y(C=>C?.index===o?g?{index:o,focus:g}:C:{index:o,focus:g}),g&&s?.index===o&&V(X(document.getElementById(`${p}-sub`)?.querySelector(".ui-ctxc__list")??null)[0])},z=()=>{const o=s?.index;y(null),o!=null&&V(T(o))},I=(o,g)=>{const C=i[o];if(!(!C||C.disabled)){if(C.submenu){!g&&s?.index===o&&!s.focus?y(null):M(o,g);return}C.onSelect?.(),C.keepOpen||l()}},_=o=>{const g=Date.now();N.current.text=g-N.current.at>700?o:N.current.text+o,N.current.at=g;const C=N.current.text.toLowerCase(),P=X(f.current),R=P.indexOf(document.activeElement),j=C.length===1?R+1:Math.max(R,0);for(let L=0;L<P.length;L++){const A=P[(j+L)%P.length];if((i[Number(A.dataset.index)]?.label??"").toLowerCase().startsWith(C))return V(A)}},$=o=>{const g=X(f.current),C=g.indexOf(document.activeElement),P=C>=0?Number(g[C].dataset.index):-1,R=P>=0?i[P]:void 0,j=()=>{o.preventDefault(),o.stopPropagation()},L=A=>{j(),s&&y(null),g.length&&V(g[(A+g.length)%g.length])};switch(o.key){case"ArrowDown":return L(C+1);case"ArrowUp":return L(C<0?-1:C-1);case"Home":case"PageUp":return L(0);case"End":case"PageDown":return L(-1);case"ArrowRight":R?.submenu&&(j(),M(P,!0));return;case"ArrowLeft":h&&(j(),h());return;case"Escape":return j(),h?h():x("now");case"Enter":case" ":return j(),o.key===" "&&Date.now()-N.current.at<700?_(" "):I(P,!0);case"Tab":return x("now");default:o.key.length===1&&!o.metaKey&&!o.ctrlKey&&!o.altKey&&(j(),_(o.key))}},r=o=>{const g=o.target;if(g===f.current||g.parentElement!==f.current)return v(null);v({top:g.offsetTop,height:g.offsetHeight,danger:g.hasAttribute("data-danger")})},u=o=>{const g=o.relatedTarget;(!g||g.parentElement!==f.current)&&v(null)},b=s?i[s.index]?.submenu:void 0;return t.jsxs(t.Fragment,{children:[t.jsxs("div",{ref:f,id:e,className:"ui-ctxc__list",role:"menu","aria-orientation":"vertical","aria-labelledby":c,"aria-label":a,tabIndex:-1,onKeyDown:$,onFocus:r,onBlur:u,onPointerLeave:()=>{S(),f.current?.contains(document.activeElement)&&document.activeElement!==f.current&&f.current?.focus({preventScroll:!0})},children:[w&&t.jsx("span",{className:"ui-ctxc__glow","aria-hidden":"true","data-danger":w.danger||void 0,style:{transform:`translateY(${w.top}px)`,height:w.height}}),i.length===0&&t.jsx("span",{className:"ui-ctxc__empty",children:n}),i.map((o,g)=>{const C=o.checked!==void 0&&!o.submenu,P=C?o.type==="checkbox"?"menuitemcheckbox":"menuitemradio":"menuitem",R=s?.index===g;return t.jsxs(d.Fragment,{children:[o.divider&&g>0&&t.jsx("span",{className:"ui-ctxc__sep",role:"separator"}),t.jsxs("div",{className:"ui-ctxc__item",role:P,tabIndex:-1,"data-index":g,"aria-checked":C?!!o.checked:void 0,"aria-disabled":o.disabled||void 0,"aria-haspopup":o.submenu?"menu":void 0,"aria-expanded":o.submenu?R:void 0,"aria-controls":o.submenu&&R?`${p}-sub-list`:void 0,"data-danger":o.danger||void 0,"data-rich":o.description?"":void 0,"data-open":R||void 0,onPointerDown:j=>j.preventDefault(),onPointerMove:j=>{const L=j.currentTarget;if(o.disabled){document.activeElement!==f.current&&f.current?.focus({preventScroll:!0});return}document.activeElement!==L&&L.focus({preventScroll:!0}),o.submenu?R?S():m.current!==g&&E(()=>M(g,!1),90,g):s?m.current!==-1&&E(()=>y(null),220,-1):S()},onClick:j=>I(g,j.detail===0),children:[(o.logo||o.icon)&&t.jsx("span",{className:"ui-ctxc__icon","data-logo":o.logo?"":void 0,"aria-hidden":"true",children:o.logo??t.jsx(Ii,{icon:o.icon})}),t.jsxs("span",{className:"ui-ctxc__label",children:[t.jsx("span",{className:"ui-ctxc__text",title:o.label,children:o.label}),o.description&&t.jsx("span",{className:"ui-ctxc__desc",title:o.description,children:o.description})]}),o.shortcut&&t.jsx("kbd",{className:"ui-ctxc__kbd",children:o.shortcut}),o.submenu&&t.jsx("span",{className:"ui-ctxc__more","aria-hidden":"true",children:t.jsx(Li,{})}),C&&t.jsx("span",{className:"ui-ctxc__check","aria-hidden":"true",children:o.checked&&t.jsx(Pi,{})})]})]},`${g}-${o.label}`)})]}),s&&b&&t.jsx(zi,{id:`${p}-sub`,listId:`${p}-sub-list`,row:()=>T(s.index),items:b,focus:s.focus,label:i[s.index]?.label,onEnter:()=>S(),onBack:z,onPick:l,onClose:x})]})}function zi({id:e,listId:i,row:n,items:c,focus:a,label:l,onEnter:x,onBack:h,onPick:p,onClose:f}){const w=d.useRef(null);return d.useLayoutEffect(()=>{const v=w.current;if(!v)return;Ue(v);const s=()=>{const y=n()?.getBoundingClientRect();y&&Ke(v,new DOMRect(y.left-4,y.top-4,y.width+8,y.height+8),"right","start",4)};return s(),window.addEventListener("resize",s),window.addEventListener("scroll",s,!0),()=>{window.removeEventListener("resize",s),window.removeEventListener("scroll",s,!0),We(v)}},[]),d.useEffect(()=>{a&&V(X(w.current?.querySelector(".ui-ctxc__list")??null)[0])},[a]),t.jsx("div",{ref:w,id:e,className:"ui-ctxc__panel","data-sub":"",popover:"manual",onPointerEnter:x,children:t.jsx(Fe,{id:i,items:c,label:l,onPick:p,onClose:f,onBack:h})})}const X=e=>e?[...e.querySelectorAll(':scope > [role^="menuitem"]:not([aria-disabled="true"])')]:[];function V(e){e&&(e.focus({preventScroll:!0}),e.scrollIntoView?.({block:"nearest"}))}const Ei=e=>window.setTimeout(()=>{const i=document.activeElement;e?.isConnected&&(!i||i===document.body)&&e.focus({preventScroll:!0})});function Ue(e){"showPopover"in e&&!e.matches(":popover-open")&&e.showPopover()}function We(e){"hidePopover"in e&&e.isConnected&&e.matches(":popover-open")&&e.hidePopover()}function Ke(e,i,n,c,a){const x=document.documentElement.clientWidth||window.innerWidth,h=window.innerHeight;e.style.maxHeight="";const p=e.offsetWidth,f=e.offsetHeight,w={bottom:h-i.bottom-a-8,top:i.top-a-8,right:x-i.right-a-8,left:i.left-a-8},v={top:"bottom",bottom:"top",left:"right",right:"left"};let s=n,y=c,k,m;const N=s==="top"||s==="bottom";if(w[s]<(N?f:p)&&w[v[s]]>w[s]&&(s=v[s]),!N&&w[s]<p)s="bottom",k=i.bottom-2,m=Math.min(Math.max(8,i.left+16),x-8-p),e.style.maxHeight=`${Math.max(120,h-k-8)}px`;else if(s==="top"||s==="bottom"){const S=Math.min(f,Math.max(120,w[s]));k=s==="bottom"?i.bottom+a:i.top-a-S,m=y==="start"?i.left:i.right-p,y==="start"&&m+p>x-8&&i.right-p>=8?(y="end",m=i.right-p):y==="end"&&m<8&&i.left+p<=x-8&&(y="start",m=i.left),m=Math.min(Math.max(8,m),x-8-p),f>S&&(e.style.maxHeight=`${S}px`)}else m=s==="right"?i.right+a:i.left-a-p,k=y==="start"?i.top:i.bottom-f,k+f>h-8&&(k=Math.max(8,h-8-f)),k<8&&(k=8),f>h-16&&(e.style.maxHeight=`${h-16}px`);e.style.top=`${Math.round(k)}px`,e.style.left=`${Math.round(m)}px`,e.dataset.side=s,e.dataset.align=y}const Ti=e=>Array.isArray(e)&&e.length>0&&e.every(i=>Array.isArray(i)&&typeof i[0]=="string");function Ii({icon:e}){return Ti(e)?t.jsx("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:e.map(([i,{key:n,...c}],a)=>d.createElement(i,{...c,key:String(n??a)}))}):t.jsx(t.Fragment,{children:e})}function Li(){return t.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:t.jsx("path",{d:"M9 6s6 4.42 6 6-6 6-6 6"})})}function Pi(){return t.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:t.jsx("path",{className:"ui-ctxc__tick",d:"M5 14 8.5 17.5 19 6.5",pathLength:1})})}const Ri=`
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
`;B("o",Object.freeze(Object.defineProperty({__proto__:null,ContextMenu:$i},Symbol.toStringTag,{value:"Module"})));const Di=500,Ai=10,Bi=e=>e.key==="ContextMenu"||e.shiftKey&&e.key==="F10",Oi='button, [href], input, select, textarea, summary, [tabindex]:not([tabindex="-1"])',ye=e=>!!e?.closest('input, textarea, select, [contenteditable=""], [contenteditable="true"]');function Hi({children:e,items:i,title:n,"aria-label":c="Actions",disabled:a,onOpenChange:l,width:x,menuClassName:h}){const p=d.useId(),f=d.useRef(null),[w,v]=d.useState(null),s=d.useRef(0),y=d.useRef(0),k=d.useRef(null),m=d.useRef(l);m.current=l;const N=r=>{const u=typeof i=="function"?i(r):i;return Array.isArray(u)?u.filter(Boolean):[]},S=(r,u,b,o)=>{if(a||!N(b).length)return!1;const g=document.activeElement,C=f.current,P=b.closest(Oi),R=g&&C?.contains(g)?g:P&&C?.contains(P)?P:C&&C.tabIndex>=0?C:null;return v({x:r,y:u,target:b,back:R,keyboard:o,n:++s.current}),m.current?.(!0,b),!0},E=r=>{const u=w?.back??null;r==="now"&&u?.focus({preventScroll:!0}),v(null),m.current?.(!1,null),r===!0&&Wi(u)};d.useEffect(()=>()=>window.clearTimeout(k.current?.timer),[]);const T=()=>{window.clearTimeout(k.current?.timer),k.current=null};if(!d.isValidElement(e))return t.jsx(t.Fragment,{children:e});const M=e.props,z=(r,u)=>M[r]?.(u),I=(r,u)=>b=>{z(r,b),b.defaultPrevented||u(b)},_=d.cloneElement(e,{ref:r=>{f.current=r;const u=M.ref;typeof u=="function"?u(r):u&&(u.current=r)},style:a?M.style:{WebkitTouchCallout:"none",...M.style},onContextMenu:I("onContextMenu",r=>{if(Date.now()-y.current<600)return r.preventDefault();const u=r.target;if(a||ye(u))return;const b=!!k.current;T(),S(r.clientX,r.clientY,u,!1)&&(r.preventDefault(),b&&(y.current=Date.now()))}),onKeyDown:I("onKeyDown",r=>{if(!Bi(r)||a)return;const u=r.target;if(ye(u))return;const b=u.getBoundingClientRect(),g=getComputedStyle(u).direction==="rtl"?b.right-Math.min(12,b.width/2):b.left+Math.min(12,b.width/2);S(g,b.top+Math.min(b.height,26),u,!0)&&(r.preventDefault(),y.current=Date.now())}),onPointerDown:I("onPointerDown",r=>{if(T(),r.pointerType!=="touch"||a||ye(r.target))return;const u=r.target,{clientX:b,clientY:o}=r;k.current={x:b,y:o,timer:window.setTimeout(()=>{k.current=null,S(b,o,u,!1)&&(y.current=Date.now())},Di)}}),onPointerMove:I("onPointerMove",r=>{const u=k.current;u&&Math.hypot(r.clientX-u.x,r.clientY-u.y)>Ai&&T()}),onPointerUp:I("onPointerUp",T),onPointerCancel:I("onPointerCancel",T),onClickCapture:r=>{Date.now()-y.current<600&&(r.preventDefault(),r.stopPropagation()),z("onClickCapture",r)}}),$=w?N(w.target):[];return t.jsxs(t.Fragment,{children:[t.jsx("style",{href:"ui-context-menu",precedence:"default",children:Xi}),_,w&&$.length>0&&t.jsx(Fi,{id:`${p}-menu`,at:w,items:$,title:n,label:c,width:x,className:h,onClose:E},w.n)]})}function Fi({id:e,at:i,items:n,title:c,label:a,width:l,className:x,onClose:h}){const p=d.useRef(null),f=d.useRef(h);f.current=h;const w=`${e}-title`;d.useLayoutEffect(()=>{const s=p.current;if(!s)return;Ve(s);const y=getComputedStyle(i.target).direction==="rtl",k=()=>Xe(s,new DOMRect(i.x,i.y,0,0),"bottom",y?"end":"start",0);k();const m=typeof ResizeObserver>"u"?null:new ResizeObserver(k);return m?.observe(s),()=>{m?.disconnect(),Ye(s)}},[]),d.useEffect(()=>{const s=p.current?.querySelector(":scope > .ui-ctx__list");if(s){if(!i.keyboard)return s.focus({preventScroll:!0});Y(Z(s)[0]??s)}},[]),d.useEffect(()=>{const s=N=>N instanceof Node&&!!p.current?.contains(N),y=N=>!s(N.target)&&f.current(!1),k=N=>{const S=N.target;s(S)||(S===document||S instanceof Node&&S.contains(i.target))&&f.current(!1)},m=()=>f.current(!1);return document.addEventListener("pointerdown",y,!0),window.addEventListener("scroll",k,!0),window.addEventListener("resize",m),window.addEventListener("blur",m),()=>{document.removeEventListener("pointerdown",y,!0),window.removeEventListener("scroll",k,!0),window.removeEventListener("resize",m),window.removeEventListener("blur",m)}},[]);const v=s=>s.stopPropagation();return t.jsxs("div",{ref:p,className:["ui-ctx","ui-ctx__panel",x].filter(Boolean).join(" "),popover:"manual",style:l!=null?{width:l,maxWidth:"calc(100vw - 16px)"}:void 0,onClick:v,onDoubleClick:v,onPointerDown:v,onMouseDown:v,onContextMenu:s=>{s.preventDefault(),s.stopPropagation()},children:[c&&t.jsx("span",{className:"ui-ctx__title",id:w,children:c}),t.jsx(qe,{id:e,items:n,labelledBy:c?w:void 0,label:c?void 0:a,onPick:()=>h(!0),onClose:h})]})}function qe({id:e,items:i,empty:n,labelledBy:c,label:a,onPick:l,onClose:x,onBack:h}){const p=d.useId(),f=d.useRef(null),[w,v]=d.useState(null),[s,y]=d.useState(null),k=d.useRef(0),m=d.useRef(null),N=d.useRef({text:"",at:0});d.useEffect(()=>()=>window.clearTimeout(k.current),[]);const S=()=>{window.clearTimeout(k.current),m.current=null},E=(o,g,C)=>{window.clearTimeout(k.current),m.current=C,k.current=window.setTimeout(()=>{m.current=null,o()},g)},T=o=>f.current?.querySelector(`:scope > [data-index="${o}"]`)??null,M=(o,g)=>{S(),y(C=>C?.index===o?g?{index:o,focus:g}:C:{index:o,focus:g}),g&&s?.index===o&&Y(Z(document.getElementById(`${p}-sub`)?.querySelector(".ui-ctx__list")??null)[0])},z=()=>{const o=s?.index;y(null),o!=null&&Y(T(o))},I=(o,g)=>{const C=i[o];if(!(!C||C.disabled)){if(C.submenu){!g&&s?.index===o&&!s.focus?y(null):M(o,g);return}C.onSelect?.(),C.keepOpen||l()}},_=o=>{const g=Date.now();N.current.text=g-N.current.at>700?o:N.current.text+o,N.current.at=g;const C=N.current.text.toLowerCase(),P=Z(f.current),R=P.indexOf(document.activeElement),j=C.length===1?R+1:Math.max(R,0);for(let L=0;L<P.length;L++){const A=P[(j+L)%P.length];if((i[Number(A.dataset.index)]?.label??"").toLowerCase().startsWith(C))return Y(A)}},$=o=>{const g=Z(f.current),C=g.indexOf(document.activeElement),P=C>=0?Number(g[C].dataset.index):-1,R=P>=0?i[P]:void 0,j=()=>{o.preventDefault(),o.stopPropagation()},L=A=>{j(),s&&y(null),g.length&&Y(g[(A+g.length)%g.length])};switch(o.key){case"ArrowDown":return L(C+1);case"ArrowUp":return L(C<0?-1:C-1);case"Home":case"PageUp":return L(0);case"End":case"PageDown":return L(-1);case"ArrowRight":R?.submenu&&(j(),M(P,!0));return;case"ArrowLeft":h&&(j(),h());return;case"Escape":return j(),h?h():x("now");case"Enter":case" ":return j(),o.key===" "&&Date.now()-N.current.at<700?_(" "):I(P,!0);case"Tab":return x("now");default:o.key.length===1&&!o.metaKey&&!o.ctrlKey&&!o.altKey&&(j(),_(o.key))}},r=o=>{const g=o.target;if(g===f.current||g.parentElement!==f.current)return v(null);v({top:g.offsetTop,height:g.offsetHeight,danger:g.hasAttribute("data-danger")})},u=o=>{const g=o.relatedTarget;(!g||g.parentElement!==f.current)&&v(null)},b=s?i[s.index]?.submenu:void 0;return t.jsxs(t.Fragment,{children:[t.jsxs("div",{ref:f,id:e,className:"ui-ctx__list",role:"menu","aria-orientation":"vertical","aria-labelledby":c,"aria-label":a,tabIndex:-1,onKeyDown:$,onFocus:r,onBlur:u,onPointerLeave:()=>{S(),f.current?.contains(document.activeElement)&&document.activeElement!==f.current&&f.current?.focus({preventScroll:!0})},children:[w&&t.jsx("span",{className:"ui-ctx__glow","aria-hidden":"true","data-danger":w.danger||void 0,style:{transform:`translateY(${w.top}px)`,height:w.height}}),i.length===0&&t.jsx("span",{className:"ui-ctx__empty",children:n}),i.map((o,g)=>{const C=o.checked!==void 0&&!o.submenu,P=C?o.type==="checkbox"?"menuitemcheckbox":"menuitemradio":"menuitem",R=s?.index===g;return t.jsxs(d.Fragment,{children:[o.divider&&g>0&&t.jsx("span",{className:"ui-ctx__sep",role:"separator"}),t.jsxs("div",{className:"ui-ctx__item",role:P,tabIndex:-1,"data-index":g,"aria-checked":C?!!o.checked:void 0,"aria-disabled":o.disabled||void 0,"aria-haspopup":o.submenu?"menu":void 0,"aria-expanded":o.submenu?R:void 0,"aria-controls":o.submenu&&R?`${p}-sub-list`:void 0,"data-danger":o.danger||void 0,"data-rich":o.description?"":void 0,"data-open":R||void 0,onPointerDown:j=>j.preventDefault(),onPointerMove:j=>{const L=j.currentTarget;if(o.disabled){document.activeElement!==f.current&&f.current?.focus({preventScroll:!0});return}document.activeElement!==L&&L.focus({preventScroll:!0}),o.submenu?R?S():m.current!==g&&E(()=>M(g,!1),90,g):s?m.current!==-1&&E(()=>y(null),220,-1):S()},onClick:j=>I(g,j.detail===0),children:[(o.logo||o.icon)&&t.jsx("span",{className:"ui-ctx__icon","data-logo":o.logo?"":void 0,"aria-hidden":"true",children:o.logo??t.jsx(qi,{icon:o.icon})}),t.jsxs("span",{className:"ui-ctx__label",children:[t.jsx("span",{className:"ui-ctx__text",title:o.label,children:o.label}),o.description&&t.jsx("span",{className:"ui-ctx__desc",title:o.description,children:o.description})]}),o.shortcut&&t.jsx("kbd",{className:"ui-ctx__kbd",children:o.shortcut}),o.submenu&&t.jsx("span",{className:"ui-ctx__more","aria-hidden":"true",children:t.jsx(Vi,{})}),C&&t.jsx("span",{className:"ui-ctx__check","aria-hidden":"true",children:o.checked&&t.jsx(Yi,{})})]})]},`${g}-${o.label}`)})]}),s&&b&&t.jsx(Ui,{id:`${p}-sub`,listId:`${p}-sub-list`,row:()=>T(s.index),items:b,focus:s.focus,label:i[s.index]?.label,onEnter:()=>S(),onBack:z,onPick:l,onClose:x})]})}function Ui({id:e,listId:i,row:n,items:c,focus:a,label:l,onEnter:x,onBack:h,onPick:p,onClose:f}){const w=d.useRef(null);return d.useLayoutEffect(()=>{const v=w.current;if(!v)return;Ve(v);const s=()=>{const y=n()?.getBoundingClientRect();y&&Xe(v,new DOMRect(y.left-4,y.top-4,y.width+8,y.height+8),"right","start",4)};return s(),window.addEventListener("resize",s),window.addEventListener("scroll",s,!0),()=>{window.removeEventListener("resize",s),window.removeEventListener("scroll",s,!0),Ye(v)}},[]),d.useEffect(()=>{a&&Y(Z(w.current?.querySelector(".ui-ctx__list")??null)[0])},[a]),t.jsx("div",{ref:w,id:e,className:"ui-ctx__panel","data-sub":"",popover:"manual",onPointerEnter:x,children:t.jsx(qe,{id:i,items:c,label:l,onPick:p,onClose:f,onBack:h})})}const Z=e=>e?[...e.querySelectorAll(':scope > [role^="menuitem"]:not([aria-disabled="true"])')]:[];function Y(e){e&&(e.focus({preventScroll:!0}),e.scrollIntoView?.({block:"nearest"}))}const Wi=e=>window.setTimeout(()=>{const i=document.activeElement;e?.isConnected&&(!i||i===document.body)&&e.focus({preventScroll:!0})});function Ve(e){"showPopover"in e&&!e.matches(":popover-open")&&e.showPopover()}function Ye(e){"hidePopover"in e&&e.isConnected&&e.matches(":popover-open")&&e.hidePopover()}function Xe(e,i,n,c,a){const x=document.documentElement.clientWidth||window.innerWidth,h=window.innerHeight;e.style.maxHeight="";const p=e.offsetWidth,f=e.offsetHeight,w={bottom:h-i.bottom-a-8,top:i.top-a-8,right:x-i.right-a-8,left:i.left-a-8},v={top:"bottom",bottom:"top",left:"right",right:"left"};let s=n,y=c,k,m;const N=s==="top"||s==="bottom";if(w[s]<(N?f:p)&&w[v[s]]>w[s]&&(s=v[s]),!N&&w[s]<p)s="bottom",k=i.bottom-2,m=Math.min(Math.max(8,i.left+16),x-8-p),e.style.maxHeight=`${Math.max(120,h-k-8)}px`;else if(s==="top"||s==="bottom"){const S=Math.min(f,Math.max(120,w[s]));k=s==="bottom"?i.bottom+a:i.top-a-S,m=y==="start"?i.left:i.right-p,y==="start"&&m+p>x-8&&i.right-p>=8?(y="end",m=i.right-p):y==="end"&&m<8&&i.left+p<=x-8&&(y="start",m=i.left),m=Math.min(Math.max(8,m),x-8-p),f>S&&(e.style.maxHeight=`${S}px`)}else m=s==="right"?i.right+a:i.left-a-p,k=y==="start"?i.top:i.bottom-f,k+f>h-8&&(k=Math.max(8,h-8-f)),k<8&&(k=8),f>h-16&&(e.style.maxHeight=`${h-16}px`);e.style.top=`${Math.round(k)}px`,e.style.left=`${Math.round(m)}px`,e.dataset.side=s,e.dataset.align=y}const Ki=e=>Array.isArray(e)&&e.length>0&&e.every(i=>Array.isArray(i)&&typeof i[0]=="string");function qi({icon:e}){return Ki(e)?t.jsx("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:e.map(([i,{key:n,...c}],a)=>d.createElement(i,{...c,key:String(n??a)}))}):t.jsx(t.Fragment,{children:e})}function Vi(){return t.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:t.jsx("path",{d:"M9 6s6 4.42 6 6-6 6-6 6"})})}function Yi(){return t.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:t.jsx("path",{className:"ui-ctx__tick",d:"M5 14 8.5 17.5 19 6.5",pathLength:1})})}const Xi=`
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
`;B("p",Object.freeze(Object.defineProperty({__proto__:null,ContextMenu:Hi},Symbol.toStringTag,{value:"Module"})))})}}));
