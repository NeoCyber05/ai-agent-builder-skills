System.register(["./runtime.js"],(function(ne,Qi){"use strict";var s,e;return{setters:[Le=>{s=Le.r,e=Le.j}],execute:(function(){function gt({notices:t,onDismiss:i,className:f}){const[M,v]=s.useState(t),[I,y]=s.useState(new Set),d=s.useRef(new Set),[_,j]=s.useState(t);t!==_&&(j(t),v(t.filter(r=>!d.current.has(r.id))));const[$,L]=s.useState({}),h=s.useRef(new Map),m=M.filter(r=>!I.has(r.id)),E=Math.min(m.length-1,2);s.useLayoutEffect(()=>{const r=()=>{const g={};h.current.forEach((w,b)=>g[b]=w.scrollHeight+w.offsetHeight-w.clientHeight),L(g)};r();const n=new ResizeObserver(r);return h.current.forEach(g=>n.observe(g)),()=>n.disconnect()},[M]);const l=r=>{y(n=>new Set(n).add(r.id)),i?.(r),window.setTimeout(()=>{d.current.add(r.id),v(n=>n.filter(g=>g.id!==r.id)),y(n=>{const g=new Set(n);return g.delete(r.id),g})},320)},o=m[0]?$[m[0].id]??0:0;return e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-notification-stack-clean",precedence:"default",children:bt}),e.jsx("section",{className:["ui-nsc",f].filter(Boolean).join(" "),"aria-label":"Notifications",style:{height:m.length?o+E*12:0},children:M.map(r=>{const n=m.findIndex(R=>R.id===r.id),g=n===-1,w=Math.max(0,n);if(!g&&w>3)return null;const b=!g&&w>0,T=g||w===0?0:o-Math.min($[r.id]??o,o)+Math.min(w,2)*12,x=g?1:1-Math.min(w,2)*.05;return e.jsxs("article",{ref:R=>{R?h.current.set(r.id,R):h.current.delete(r.id)},className:"ui-nsc__card","data-depth":g?void 0:w,"data-leaving":g||void 0,"aria-labelledby":`${r.id}-title`,"aria-hidden":b||void 0,inert:b||g,style:{zIndex:g?10:10-w,transform:g?void 0:`translateY(${T}px) scale(${x})`,opacity:w>2?0:void 0,maxHeight:b&&o?o:void 0},children:[e.jsx(mt,{kind:r.pattern??"orbit"}),e.jsxs("div",{className:"ui-nsc__body",children:[e.jsxs("div",{className:"ui-nsc__top",children:[r.badge?e.jsx("span",{className:"ui-nsc__badge",dir:"auto",title:r.badge,children:r.badge}):e.jsx("span",{}),e.jsx("button",{type:"button",className:"ui-nsc__close","aria-label":`Dismiss ${r.title}`,onClick:R=>{R.stopPropagation(),l(r)},children:e.jsx(ft,{})})]}),e.jsx("h3",{id:`${r.id}-title`,className:"ui-nsc__title",dir:"auto",children:r.title}),e.jsx("p",{className:"ui-nsc__text",dir:"auto",children:r.text}),r.action&&(r.action.href?e.jsxs("a",{className:"ui-nsc__btn",dir:"auto",href:r.action.href,onClick:r.action.onClick,...r.action.external?{target:"_blank",rel:"noreferrer"}:{},children:[r.action.label,r.action.external&&e.jsx(xt,{})]}):e.jsx("button",{type:"button",className:"ui-nsc__btn",dir:"auto",onClick:r.action.onClick,children:r.action.label}))]})]},r.id)})})]})}function mt({kind:t}){return e.jsxs("svg",{className:"ui-nsc__pattern",viewBox:"0 0 220 160",fill:"none","aria-hidden":"true",children:[t==="orbit"&&e.jsxs(e.Fragment,{children:[e.jsx("circle",{cx:"190",cy:"10",r:"46"}),e.jsx("circle",{cx:"190",cy:"10",r:"86"}),e.jsx("circle",{cx:"190",cy:"10",r:"128"}),e.jsx("path",{d:"M60 160 220 0M0 58h220M150 0v160"}),e.jsx("circle",{cx:"150",cy:"58",r:"3.5",className:"ui-nsc__dot"})]}),t==="grid"&&e.jsxs(e.Fragment,{children:[[30,60,90,120,150,180,210].map(i=>e.jsx("path",{d:`M${i} 0v160`},`x${i}`)),[20,50,80,110,140].map(i=>e.jsx("path",{d:`M0 ${i}h220`},`y${i}`)),e.jsx("rect",{x:"150",y:"50",width:"30",height:"30",className:"ui-nsc__fill"}),e.jsx("circle",{cx:"180",cy:"50",r:"3.5",className:"ui-nsc__dot"})]}),t==="rays"&&e.jsxs(e.Fragment,{children:[[0,1,2,3,4,5,6,7].map(i=>e.jsx("path",{d:`M210 6 L${210-Math.cos(i*Math.PI/16)*230} ${6+Math.sin(i*Math.PI/16)*230}`},i)),e.jsx("path",{d:"M120 6a90 90 0 0 0 90 90"}),e.jsx("circle",{cx:"146",cy:"70",r:"3.5",className:"ui-nsc__dot"})]})]})}const ft=()=>e.jsx("svg",{viewBox:"0 0 16 16",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.1",strokeLinecap:"round","aria-hidden":"true",children:e.jsx("path",{d:"m4 4 8 8M12 4l-8 8"})}),xt=()=>e.jsx("svg",{viewBox:"0 0 16 16",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.1",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:e.jsx("path",{d:"M5 11 11 5M6 5h5v5"})}),bt=`
/* Colors and motion as variables – override them on .ui-nsc */
.ui-nsc {
  --ui-nsc-card: var(--aui-surface, #ffffff);
  --ui-nsc-strong: var(--aui-ink, #000000);
  --ui-nsc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-nsc-text: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-nsc-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-nsc-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-nsc-wash: var(--aui-subtle, rgba(0, 0, 0, 0.03));
  --ui-nsc-fill: var(--aui-subtle, rgba(0, 0, 0, 0.06));
  --ui-nsc-art: rgba(0, 0, 0, 0.07);
  --ui-nsc-accent: rgba(0, 96, 226, 0.765);
  --ui-nsc-accent-bg: rgba(0, 96, 226, 0.05);
  --ui-nsc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  /* Strokes are shadows: a 0.5px hairline plus a soft lift */
  --ui-nsc-shadow: 0 0 0 0.5px var(--aui-border, rgba(0, 0, 0, 0.06)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-nsc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.1)), 0 1px 1px -1px rgba(0, 0, 0, 0.12), 0 1px 3px 0 rgba(0, 0, 0, 0.07);
  --ui-nsc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  position: relative;
  box-sizing: border-box;
  container-type: inline-size;
  width: 100%;
  max-width: 380px;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  font-weight: 400;
  line-height: 20px;
  color: var(--ui-nsc-ink);
  text-align: left;
  -webkit-font-smoothing: antialiased;
  transition: height 460ms var(--ui-nsc-ease);
}
.ui-nsc *, .ui-nsc *::before, .ui-nsc *::after { box-sizing: border-box; }
:where(.ui-nsc) button { margin: 0; padding: 0; border: 0; background: none; font: inherit; color: inherit; cursor: pointer; -webkit-tap-highlight-color: transparent; }
:where(.ui-nsc) svg { flex: none; }
.ui-nsc button:focus-visible,
.ui-nsc a:focus-visible { outline: 2px solid var(--ui-nsc-focus); outline-offset: 2px; }

/* One white card per notice – the edge is a shadow, not a border */
.ui-nsc__card {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  overflow: hidden;
  border-radius: var(--aui-radius-lg, 10px);
  background: var(--ui-nsc-card);
  box-shadow: var(--aui-shadow-card, var(--ui-nsc-shadow));
  transform-origin: 50% 100%;
  transition:
    transform 460ms var(--ui-nsc-ease),
    opacity 300ms ease,
    box-shadow 300ms ease;
}
/* Cards behind show only their edge */
.ui-nsc__card > * { transition: opacity 260ms ease; }
.ui-nsc__card:not([data-depth="0"]) > * { opacity: 0; }
.ui-nsc__card[data-leaving] {
  opacity: 0;
  transform: translateX(40px) scale(0.98) !important;
  transition: transform 320ms var(--ui-nsc-ease), opacity 240ms ease;
}

/* Quiet hairline art in the top-right corner, with one blue mark */
.ui-nsc__pattern {
  position: absolute;
  top: 0;
  right: 0;
  width: 220px;
  height: 160px;
  stroke: var(--ui-nsc-art);
  stroke-width: 0.75;
  pointer-events: none;
  -webkit-mask-image: radial-gradient(120% 110% at 100% 0%, #000 20%, transparent 70%);
  mask-image: radial-gradient(120% 110% at 100% 0%, #000 20%, transparent 70%);
}
.ui-nsc__dot { fill: var(--ui-nsc-accent); stroke: none; }
.ui-nsc__fill { fill: var(--ui-nsc-accent-bg); }

.ui-nsc__body {
  position: relative;
  padding: 12px 12px 16px 16px;
}
.ui-nsc__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-height: 28px;
  margin-bottom: 8px;
}
/* Tiny label: tinted fill, 10px uppercase */
.ui-nsc__badge {
  padding: 2px 6px;
  border-radius: var(--aui-radius-sm, 5px);
  background: var(--ui-nsc-fill);
  font-size: 10px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  color: var(--ui-nsc-text);
  min-width: 0;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
/* Ghost icon button */
.ui-nsc__close {
  display: grid;
  flex: none;
  place-items: center;
  width: 28px;
  height: 28px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  transition: background-color 140ms ease, color 140ms ease;
}
:where(.ui-nsc) .ui-nsc__close { color: var(--ui-nsc-icon); }
.ui-nsc__close:hover { background: var(--ui-nsc-wash); color: var(--ui-nsc-ink); }
.ui-nsc__title {
  margin: 0;
  padding-right: 4px;
  font-size: 15px;
  font-weight: 500;
  line-height: 24px;
  color: var(--ui-nsc-strong);
  text-align: start;
  overflow-wrap: anywhere;
}
.ui-nsc__text {
  margin: 2px 0 0;
  padding-right: 4px;
  max-width: 38ch;
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-nsc-text);
  text-align: start;
  overflow-wrap: anywhere;
  white-space: pre-line;
}
/* Secondary button: white with the card's hairline shadow */
.ui-nsc__btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  /* Grows with a long label instead of leaving the card */
  min-height: 28px;
  max-width: 100%;
  margin-top: 12px;
  padding: 4px 10px;
  border-radius: calc(var(--aui-radius, 7px) - 1px);
  text-align: start;
  overflow-wrap: anywhere;
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  text-decoration: none;
  transition: background-color 140ms ease, box-shadow 140ms ease, transform 160ms var(--ui-nsc-ease);
}
:where(.ui-nsc) .ui-nsc__btn { background: var(--ui-nsc-card); box-shadow: var(--ui-nsc-shadow); color: var(--ui-nsc-strong); }
.ui-nsc__btn:has(svg) { padding: 4px 8px 4px 10px; }
.ui-nsc__btn:hover { box-shadow: var(--ui-nsc-shadow-hover); }
.ui-nsc__btn:active { transform: scale(0.97); }
.ui-nsc__btn svg { color: var(--ui-nsc-icon); }

/* Narrow stacks (phones) */
@container (max-width: 340px) {
  .ui-nsc__body { padding: 10px 10px 14px 14px; }
  .ui-nsc__text { max-width: none; }
}
/* Touch screens: bigger tap targets */
@media (pointer: coarse) {
  .ui-nsc__close { width: 36px; height: 36px; margin: -4px -4px -4px 0; }
  .ui-nsc__btn { min-height: 36px; padding: 8px 14px; }
  .ui-nsc__btn:has(svg) { padding: 8px 12px 8px 14px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-nsc, .ui-nsc__card, .ui-nsc__card > * { transition: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-nsc {
  --ui-nsc-card: var(--aui-surface, #1c1c1e);
  --ui-nsc-strong: var(--aui-ink, #ffffff);
  --ui-nsc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-nsc-text: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-nsc-icon: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-nsc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-nsc-wash: var(--aui-subtle, rgba(255, 255, 255, 0.04));
  --ui-nsc-fill: var(--aui-subtle, rgba(255, 255, 255, 0.08));
  --ui-nsc-art: rgba(255, 255, 255, 0.07);
  --ui-nsc-accent: var(--aui-blue, #4fb0fe);
  --ui-nsc-accent-bg: rgba(77, 141, 255, 0.1);
  --ui-nsc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  --ui-nsc-shadow: 0 0 0 0.5px var(--aui-border, rgba(255, 255, 255, 0.1)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-nsc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.16)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
}
:where(.dark, [data-theme="dark"]) .ui-nsc .ui-nsc__btn { background: rgba(255, 255, 255, 0.04); }
`;ne("n",Object.freeze(Object.defineProperty({__proto__:null,NotificationStack:gt},Symbol.toStringTag,{value:"Module"})));const He=12;function vt({notices:t,onDismiss:i,className:f}){const[M,v]=s.useState(t),[I,y]=s.useState(new Set),d=s.useRef(new Set),[_,j]=s.useState(t);t!==_&&(j(t),v(t.filter(r=>!d.current.has(r.id))));const[$,L]=s.useState({}),h=s.useRef(new Map),m=M.filter(r=>!I.has(r.id)),E=Math.min(m.length-1,2);s.useLayoutEffect(()=>{const r=()=>{const g={};h.current.forEach((w,b)=>g[b]=w.scrollHeight+w.offsetHeight-w.clientHeight),L(g)};r();const n=new ResizeObserver(r);return h.current.forEach(g=>n.observe(g)),()=>n.disconnect()},[M]);const l=r=>{y(n=>new Set(n).add(r.id)),i?.(r),window.setTimeout(()=>{d.current.add(r.id),v(n=>n.filter(g=>g.id!==r.id)),y(n=>{const g=new Set(n);return g.delete(r.id),g})},320)},o=m[0]?$[m[0].id]??0:0;return e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-notification-stack",precedence:"default",children:kt}),e.jsx("section",{className:["ui-ns",f].filter(Boolean).join(" "),"aria-label":"Notifications",style:{height:m.length?o+E*He:0},children:M.map(r=>{const n=m.findIndex(R=>R.id===r.id),g=n===-1,w=Math.max(0,n);if(!g&&w>3)return null;const b=!g&&w>0,T=g||w===0?0:o-Math.min($[r.id]??o,o)+Math.min(w,2)*He,x=g?1:1-Math.min(w,2)*.05;return e.jsxs("article",{ref:R=>{R?h.current.set(r.id,R):h.current.delete(r.id)},className:"ui-ns__card","data-depth":g?void 0:w,"data-leaving":g||void 0,"aria-labelledby":`${r.id}-title`,"aria-hidden":b||void 0,inert:b||g,style:{zIndex:g?10:10-w,transform:g?void 0:`translateY(${T}px) scale(${x})`,opacity:w>2?0:void 0,maxHeight:b&&o?o:void 0},children:[e.jsx(_t,{kind:r.pattern??"orbit"}),e.jsxs("div",{className:"ui-ns__body",children:[e.jsxs("div",{className:"ui-ns__top",children:[r.badge?e.jsx("span",{className:"ui-ns__badge",dir:"auto",title:r.badge,children:r.badge}):e.jsx("span",{}),e.jsx("button",{type:"button",className:"ui-ns__close","aria-label":`Dismiss ${r.title}`,onClick:R=>{R.stopPropagation(),l(r)},children:e.jsx(wt,{})})]}),e.jsx("h3",{id:`${r.id}-title`,className:"ui-ns__title",dir:"auto",children:r.title}),e.jsx("p",{className:"ui-ns__text",dir:"auto",children:r.text}),r.action&&(r.action.href?e.jsxs("a",{className:"ui-ns__btn",dir:"auto",href:r.action.href,onClick:r.action.onClick,...r.action.external?{target:"_blank",rel:"noreferrer"}:{},children:[r.action.label,r.action.external&&e.jsx(yt,{})]}):e.jsx("button",{type:"button",className:"ui-ns__btn",dir:"auto",onClick:r.action.onClick,children:r.action.label}))]})]},r.id)})})]})}function _t({kind:t}){return e.jsxs("svg",{className:"ui-ns__pattern",viewBox:"0 0 220 160",fill:"none","aria-hidden":"true",children:[t==="orbit"&&e.jsxs(e.Fragment,{children:[e.jsx("circle",{cx:"190",cy:"10",r:"46"}),e.jsx("circle",{cx:"190",cy:"10",r:"86"}),e.jsx("circle",{cx:"190",cy:"10",r:"128"}),e.jsx("path",{d:"M60 160 220 0M0 58h220M150 0v160"}),e.jsx("circle",{cx:"150",cy:"58",r:"3.5",className:"ui-ns__dot"})]}),t==="grid"&&e.jsxs(e.Fragment,{children:[[30,60,90,120,150,180,210].map(i=>e.jsx("path",{d:`M${i} 0v160`},`x${i}`)),[20,50,80,110,140].map(i=>e.jsx("path",{d:`M0 ${i}h220`},`y${i}`)),e.jsx("rect",{x:"150",y:"50",width:"30",height:"30",className:"ui-ns__fill"}),e.jsx("circle",{cx:"180",cy:"50",r:"3.5",className:"ui-ns__dot"})]}),t==="rays"&&e.jsxs(e.Fragment,{children:[[0,1,2,3,4,5,6,7].map(i=>e.jsx("path",{d:`M210 6 L${210-Math.cos(i*Math.PI/16)*230} ${6+Math.sin(i*Math.PI/16)*230}`},i)),e.jsx("path",{d:"M120 6a90 90 0 0 0 90 90"}),e.jsx("circle",{cx:"146",cy:"70",r:"3.5",className:"ui-ns__dot"})]})]})}const wt=()=>e.jsx("svg",{viewBox:"0 0 16 16",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.4",strokeLinecap:"round","aria-hidden":"true",children:e.jsx("path",{d:"m4 4 8 8M12 4l-8 8"})}),yt=()=>e.jsx("svg",{viewBox:"0 0 16 16",width:"14",height:"14",fill:"none",stroke:"currentColor",strokeWidth:"1.4",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:e.jsx("path",{d:"M5 11 11 5M6 5h5v5"})}),kt=`
.ui-ns {
  --ui-ns-card: var(--aui-surface, #ffffff);
  --ui-ns-line: var(--aui-border, #e5e5e5);
  --ui-ns-ink: var(--aui-ink, #171717);
  --ui-ns-muted: var(--aui-muted, #737373);
  --ui-ns-art: #e3e3e3;
  --ui-ns-accent: var(--aui-blue, #4fb0fe);
  --ui-ns-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-ns-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  position: relative;
  box-sizing: border-box;
  width: 100%;
  max-width: 380px;
  font-family: var(--aui-font, "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  color: var(--ui-ns-ink);
  -webkit-font-smoothing: antialiased;
  transition: height 460ms var(--ui-ns-ease);
}
.ui-ns *, .ui-ns *::before, .ui-ns *::after { box-sizing: border-box; }

.ui-ns__card {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  overflow: hidden;
  background: var(--ui-ns-card);
  border: 1px solid var(--ui-ns-line);
  border-radius: calc(var(--aui-radius-lg, 16px) + 4px);
  box-shadow:
    0 1px 2px rgba(0, 0, 0, 0.03),
    0 8px 24px rgba(0, 0, 0, 0.035);
  transform-origin: 50% 100%;
  transition:
    transform 460ms var(--ui-ns-ease),
    opacity 300ms ease,
    box-shadow 300ms ease;
}
/* Cards behind show only their edge */
.ui-ns__card > * { transition: opacity 260ms ease; }
.ui-ns__card:not([data-depth="0"]) > * { opacity: 0; }
.ui-ns__card[data-leaving] {
  opacity: 0;
  transform: translateX(40px) scale(0.98) !important;
  transition: transform 320ms var(--ui-ns-ease), opacity 240ms ease;
}

.ui-ns__pattern {
  position: absolute;
  top: 0;
  right: 0;
  width: 220px;
  height: 160px;
  stroke: var(--ui-ns-art);
  stroke-width: 1;
  pointer-events: none;
  /* Only the top-right corner, fading out towards the text */
  -webkit-mask-image: radial-gradient(120% 110% at 100% 0%, #000 20%, transparent 70%);
  mask-image: radial-gradient(120% 110% at 100% 0%, #000 20%, transparent 70%);
}
.ui-ns__dot { fill: #d4d4d4; stroke: none; }
.ui-ns__fill { fill: #f5f5f5; }

.ui-ns__body {
  position: relative;
  padding: 18px 20px 20px;
}
.ui-ns__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-height: 26px;
  margin-bottom: 14px;
}
.ui-ns__badge {
  padding: 2px 9px;
  border-radius: 999px;
  background: #fff;
  box-shadow: inset 0 0 0 1px var(--ui-ns-line);
  font-size: 11px;
  font-weight: 500;
  line-height: 18px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--aui-muted, #525252);
  min-width: 0;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.ui-ns__close {
  display: grid;
  flex: none;
  place-items: center;
  width: 28px;
  height: 28px;
  margin: -2px -6px 0 0;
  padding: 0;
  border: 0;
  border-radius: calc(var(--aui-radius-sm, 7px) + 1px);
  background: transparent;
  color: var(--ui-ns-muted);
  cursor: pointer;
  transition: background-color 140ms ease, color 140ms ease;
}
.ui-ns__close:hover { background: var(--aui-subtle, rgba(0, 0, 0, 0.05)); color: var(--ui-ns-ink); }
.ui-ns__title {
  margin: 0;
  font-size: 16px;
  font-weight: 500;
  line-height: 22px;
  letter-spacing: -0.01em;
  text-align: start;
  overflow-wrap: anywhere;
}
.ui-ns__text {
  margin: 6px 0 0;
  max-width: 34ch;
  font-size: 14px;
  line-height: 21px;
  color: var(--ui-ns-muted);
  text-align: start;
  overflow-wrap: anywhere;
  white-space: pre-line;
}
.ui-ns__btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  /* Grows with a long label instead of leaving the card */
  min-height: 32px;
  max-width: 100%;
  margin-top: 16px;
  padding: 6px 12px;
  border: 0;
  border-radius: calc(var(--aui-radius, 10px) - 1px);
  background: var(--aui-surface, #fff);
  box-shadow: 0 0 0 1px var(--ui-ns-line), 0 1px 2px rgba(0, 0, 0, 0.04);
  font: inherit;
  font-size: 13px;
  font-weight: 500;
  color: var(--ui-ns-ink);
  text-align: start;
  overflow-wrap: anywhere;
  text-decoration: none;
  cursor: pointer;
  transition: background-color 160ms ease, transform 160ms ease;
}
.ui-ns__btn:hover { background: #f7f7f7; }
.ui-ns__btn:active { transform: scale(0.98); }
.ui-ns__btn svg { flex: none; color: var(--ui-ns-muted); }
.ui-ns button:focus-visible,
.ui-ns a:focus-visible { outline: 2px solid var(--ui-ns-focus); outline-offset: 2px; }

@media (prefers-reduced-motion: reduce) {
  .ui-ns, .ui-ns__card, .ui-ns__card > * { transition: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-ns {
  --ui-ns-card: var(--aui-surface, #232326);
  --ui-ns-line: var(--aui-border, rgba(255, 255, 255, 0.1));
  --ui-ns-ink: var(--aui-ink, #ededed);
  --ui-ns-muted: var(--aui-muted, #8f8f8f);
  --ui-ns-art: rgba(255, 255, 255, 0.08);
  --ui-ns-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
:where(.dark, [data-theme="dark"]) .ui-ns__card {
  box-shadow:
    var(--aui-shadow-card, 0 1px 2px rgba(0, 0, 0, 0.4),
    0 8px 24px rgba(0, 0, 0, 0.35));
}
:where(.dark, [data-theme="dark"]) .ui-ns__dot { fill: rgba(255, 255, 255, 0.22); }
:where(.dark, [data-theme="dark"]) .ui-ns__fill { fill: rgba(255, 255, 255, 0.04); }
:where(.dark, [data-theme="dark"]) .ui-ns__badge { background: #2a2a2d; color: var(--aui-muted, #c4c4c4); }
:where(.dark, [data-theme="dark"]) .ui-ns__close:hover { background: var(--aui-subtle, rgba(255, 255, 255, 0.06)); }
:where(.dark, [data-theme="dark"]) .ui-ns__btn {
  background: var(--aui-surface, #2a2a2d);
  box-shadow: 0 0 0 1px var(--ui-ns-line), 0 1px 2px rgba(0, 0, 0, 0.4);
}
:where(.dark, [data-theme="dark"]) .ui-ns__btn:hover { background: #313135; }
`;ne("a",Object.freeze(Object.defineProperty({__proto__:null,NotificationStack:vt},Symbol.toStringTag,{value:"Module"})));function jt({value:t,defaultValue:i=null,onValueChange:f,min:M,max:v,step:I=1,largeStep:y,unit:d,prefix:_,locale:j,formatOptions:$,label:L,hint:h,error:m,optional:E=!1,size:l="md",className:o,inputClassName:r,id:n,name:g,form:w,disabled:b,readOnly:T,placeholder:x,onKeyDown:R,onBlur:U,ref:k,"aria-describedby":p,...C}){const S=s.useId(),A=n??`${S}-input`,H=`${S}-message`,W=s.useRef(null),[z,P]=s.useState(i),K=t!==void 0,le=K?t:z,B=le!=null&&Number.isFinite(le)?le:null,[Y,Z]=s.useState(null),X=I>0&&Number.isFinite(I)?I:1,oe=y&&y>0?y:X*10,O=M??-1/0,G=v??1/0,se=s.useMemo(()=>{try{return new Intl.NumberFormat(j,$)}catch{return new Intl.NumberFormat(void 0,$)}},[j,$]),pe=$?.style==="percent",ee=s.useMemo(()=>Ct(se),[se]),de=Y??(B===null?"":se.format(B)),he=!!m||C["aria-invalid"]===!0||C["aria-invalid"]==="true",ge=Se(m)?m:Se(h)?h:null,F=Nt.includes(l)?l:"md",ce=L==null&&!C["aria-label"]&&!C["aria-labelledby"]&&typeof x=="string"?x:void 0,te=a=>Math.min(G,Math.max(O,a)),Q=a=>{K||P(a),a!==B&&f?.(a)},ue=a=>{let u=a.replace(/[\s  ]/g,"");if(u==="")return null;ee.group&&(u=u.split(ee.group).join("")),ee.decimal!=="."&&(u=u.split(ee.decimal).join("."));const N=/^[-−]|[-−]$|^\(.*\)$/.test(u);if(u=u.replace(/[^\d.]/g,""),u===""||u==="."||(u.match(/\./g)?.length??0)>1)return NaN;const D=Number(u)*(N?-1:1);return pe?D/100:D},we=()=>{if(Y===null)return;const a=ue(Y);if(Z(null),a===null)return Q(null);Number.isFinite(a)&&Q(te(Re(a,X)))},q=(a,u=X)=>{if(b||T)return;const N=Y!==null?ue(Y):B,D=N!==null&&Number.isFinite(N)?N:null,V=Number.isFinite(O)?O:0;let J;if(D===null)J=te(Number.isFinite(O)?O:0);else if(u!==X)J=te(Re(V+Math.round((D+a*u-V)/X)*X,X));else{const be=(D-V)/u,je=a>0?Math.floor(be+1e-9)+1:Math.ceil(be-1e-9)-1;J=te(Re(V+je*u,u))}if(Z(null),J===D){Y!==null&&Q(J);return}Q(J),De(W.current,a)},me=B!==null&&B<=O,fe=B!==null&&B>=G,ie=s.useRef(null),re=()=>{ie.current&&window.clearTimeout(ie.current.timer),ie.current=null},ae=s.useRef(q);ae.current=q;const ye=a=>{re(),ae.current(a);const u=N=>{ie.current={dir:a,timer:window.setTimeout(()=>{ae.current(a),u(N>=400?120:Math.max(40,N*.9))},N)}};u(400)};s.useEffect(()=>re,[]),s.useEffect(()=>{ie.current&&(ie.current.dir>0&&fe||ie.current.dir<0&&me)&&re()},[fe,me]);const ke=typeof d=="string"?d:"",xe=B===null?void 0:`${typeof _=="string"?_:""}${se.format(B)}${ke?` ${ke}`:""}`,c=a=>{const u=b||T||(a>0?fe:me);return e.jsx("button",{type:"button",className:"ui-nmic__step",tabIndex:-1,"aria-label":a>0?"Increase":"Decrease","aria-controls":A,"aria-disabled":u||void 0,disabled:b,onPointerDown:N=>{N.button===0&&(N.preventDefault(),u||ye(a))},onPointerUp:re,onPointerLeave:re,onPointerCancel:re,onContextMenu:N=>N.preventDefault(),onClick:N=>{N.detail===0&&!u&&q(a)},children:a>0?e.jsx($t,{}):e.jsx(zt,{})})};return e.jsxs("div",{className:["ui-nmic",o].filter(Boolean).join(" "),"data-size":F,"data-invalid":he||void 0,"data-disabled":b||void 0,"data-readonly":T||void 0,children:[e.jsx("style",{href:"ui-number-input-clean",precedence:"default",children:St}),L!=null&&e.jsxs("div",{className:"ui-nmic__head",children:[e.jsx("label",{className:"ui-nmic__label",htmlFor:A,children:L}),E&&e.jsx("span",{className:"ui-nmic__optional",children:"Optional"})]}),e.jsxs("div",{className:"ui-nmic__box",onPointerDown:a=>{a.target===W.current||a.target.closest("button")||(a.preventDefault(),W.current?.focus())},children:[_!=null&&e.jsx("span",{className:"ui-nmic__affix","data-side":"start",children:_}),e.jsx("input",{...C,ref:a=>{W.current=a,typeof k=="function"?k(a):k&&(k.current=a)},id:A,className:["ui-nmic__input",r].filter(Boolean).join(" "),type:"text",inputMode:O<0?"text":!Number.isInteger(X)||ee.decimals||pe?"decimal":"numeric",role:"spinbutton",autoComplete:"off",autoCorrect:"off",spellCheck:!1,value:de,placeholder:x,disabled:b,readOnly:T,form:w,"aria-label":C["aria-label"]??ce,"aria-valuenow":B??void 0,"aria-valuemin":Number.isFinite(O)?O:void 0,"aria-valuemax":Number.isFinite(G)?G:void 0,"aria-valuetext":xe,"aria-invalid":he||void 0,"aria-describedby":[p,ge?H:null].filter(Boolean).join(" ")||void 0,style:{width:`calc(${Math.max(2,(de||x||"").length)}ch + 2px)`,...C.style},onChange:a=>Z(a.target.value.replace(Mt,"")),onBlur:a=>{we(),U?.(a)},onKeyDown:a=>{if(R?.(a),a.defaultPrevented||a.nativeEvent.isComposing)return;const u={ArrowUp:()=>q(1),ArrowDown:()=>q(-1),PageUp:()=>q(1,oe),PageDown:()=>q(-1,oe),Enter:()=>we(),Escape:()=>Z(null)};Number.isFinite(O)&&(u.Home=()=>(Z(null),Q(O),De(W.current,-1))),Number.isFinite(G)&&(u.End=()=>(Z(null),Q(G),De(W.current,1)));const N=u[a.key];!N||T||a.key==="Escape"&&Y===null||(a.key!=="Enter"&&a.preventDefault(),N())}}),d!=null&&e.jsx("span",{className:"ui-nmic__affix","data-side":"end",children:d}),e.jsxs("span",{className:"ui-nmic__steps",children:[c(-1),c(1)]})]}),g&&e.jsx("input",{type:"hidden",name:g,form:w,value:B??"",disabled:b}),ge&&e.jsx("p",{className:"ui-nmic__message",id:H,dir:"auto","aria-live":Se(m)?"polite":void 0,children:ge},Se(m)?"error":"hint")]})}const Nt=["sm","md","lg"],Mt=/[^\d.,'’\s  \-−%]/g,Se=t=>t!=null&&typeof t!="boolean"&&t!=="";function Ct(t){const i=t.formatToParts(-12345.6789);return{group:i.find(f=>f.type==="group")?.value??"",decimal:i.find(f=>f.type==="decimal")?.value??".",decimals:(t.resolvedOptions().minimumFractionDigits??0)>0}}function Re(t,i){const f=Math.max(10,(String(i).split(".")[1]??"").length);return Number(t.toFixed(Math.min(f,15)))}function De(t,i){!t||typeof t.animate!="function"||window.matchMedia?.("(prefers-reduced-motion: reduce)").matches||t.animate([{transform:`translateY(${i*5}px)`,opacity:.35,filter:"blur(1.5px)"},{transform:"none",opacity:1,filter:"none"}],{duration:220,easing:"cubic-bezier(0.22, 1, 0.36, 1)"})}function zt(){return e.jsx("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round","aria-hidden":"true",children:e.jsx("path",{d:"M20 12H4"})})}function $t(){return e.jsx("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round","aria-hidden":"true",children:e.jsx("path",{d:"M12 4v16M20 12H4"})})}const St=`
/* Colors and motion as variables – override them on .ui-nmic (see Theming in the docs) */
.ui-nmic {
  --ui-nmic-title: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-nmic-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-nmic-subtle: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-nmic-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.3));
  --ui-nmic-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-nmic-surface: var(--aui-surface, #ffffff);
  --ui-nmic-wash: rgba(0, 0, 0, 0.04);
  --ui-nmic-press: rgba(0, 0, 0, 0.07);
  --ui-nmic-readonly: rgba(0, 0, 0, 0.02);
  --ui-nmic-shadow: 0 0 0 0.5px var(--aui-border, rgba(0, 0, 0, 0.08)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-nmic-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.13)), 0 1px 1px -1px rgba(0, 0, 0, 0.12), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  --ui-nmic-shadow-focus: 0 0 0 1px var(--aui-border-strong, rgba(0, 0, 0, 0.28)), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  --ui-nmic-danger: var(--aui-danger, #c4320a);
  --ui-nmic-danger-edge: color-mix(in srgb, var(--aui-red, #f04438) 55%, transparent);
  --ui-nmic-danger-edge-focus: rgba(229, 72, 77, 0.8);
  --ui-nmic-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-nmic-ease: cubic-bezier(0.22, 1, 0.36, 1);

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
  color: var(--ui-nmic-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-nmic[data-size="sm"] { --h: 28px; --px: 8px; --radius: calc(var(--aui-radius, 7px) - 1px); }
.ui-nmic[data-size="lg"] { --h: 36px; --px: 12px; --fs: 14px; --radius: calc(var(--aui-radius, 7px) + 1px); }
/* Touch screens: a comfortable tap height, and 16px text so iOS doesn't zoom in on focus */
@media (pointer: coarse) {
  .ui-nmic { --fs: 16px; }
  .ui-nmic[data-size="sm"] { --h: 36px; }
  .ui-nmic[data-size="md"] { --h: 40px; }
  .ui-nmic[data-size="lg"] { --h: 44px; }
}

.ui-nmic__head { display: flex; align-items: baseline; gap: 6px; min-width: 0; }
.ui-nmic__label { min-width: 0; font-weight: 500; color: var(--ui-nmic-title); overflow-wrap: anywhere; cursor: default; }
.ui-nmic__optional { flex: none; font-size: 12px; line-height: 16px; color: var(--ui-nmic-subtle); }

/* The box: white, a hairline shadow as its edge; hover and focus only make that edge firmer – no ring */
.ui-nmic__box {
  display: flex;
  align-items: center;
  gap: 4px;
  box-sizing: border-box;
  height: var(--h);
  min-width: 0;
  padding-inline: var(--px) 4px;
  border-radius: var(--radius);
  background: var(--ui-nmic-surface);
  box-shadow: var(--ui-nmic-shadow);
  cursor: text;
  transition: box-shadow 140ms ease, background-color 140ms ease;
}
.ui-nmic__box:hover { box-shadow: var(--ui-nmic-shadow-hover); }
.ui-nmic__box:has(.ui-nmic__input:focus) { box-shadow: var(--ui-nmic-shadow-focus); }
.ui-nmic[data-invalid] .ui-nmic__box { box-shadow: 0 0 0 1px var(--ui-nmic-danger-edge), 0 1px 2px 0 rgba(0, 0, 0, 0.05); }
.ui-nmic[data-invalid] .ui-nmic__box:has(.ui-nmic__input:focus) { box-shadow: 0 0 0 1px var(--ui-nmic-danger-edge-focus), 0 1px 2px 0 rgba(0, 0, 0, 0.05); }
.ui-nmic[data-readonly] .ui-nmic__box { background: var(--ui-nmic-readonly); box-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.08); cursor: default; }
.ui-nmic[data-disabled] .ui-nmic__box { background: var(--ui-nmic-readonly); box-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06); cursor: not-allowed; }
.ui-nmic[data-disabled] { opacity: 0.55; }

/* The value: as wide as its text (set inline), so the unit follows it; it shrinks before the buttons do */
.ui-nmic__input {
  flex: 0 1 auto;
  min-width: 2ch;
  max-width: 100%;
  height: 100%;
  margin: 0;
  padding: 0;
  border: 0;
  outline: 0;
  background: transparent;
  font: inherit;
  font-size: var(--fs);
  font-variant-numeric: tabular-nums;
  color: var(--ui-nmic-ink);
  text-overflow: ellipsis;
  -webkit-appearance: none;
  appearance: none;
}
.ui-nmic__input::placeholder { color: var(--ui-nmic-faint); opacity: 1; }
.ui-nmic__input:disabled { cursor: not-allowed; }

/* Prefix and unit: quiet text right against the value */
.ui-nmic__affix {
  display: inline-flex;
  flex: 0 1 auto;
  align-items: center;
  min-width: 0;
  max-width: 40%;
  font-size: var(--fs);
  color: var(--ui-nmic-subtle);
  white-space: nowrap;
  user-select: none;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ui-nmic__affix[data-side="start"] { margin-inline-end: -2px; }
.ui-nmic__affix > svg { display: block; width: 16px; height: 16px; flex: none; color: var(--ui-nmic-icon); }

/* − and +: two small ghost buttons at the end */
.ui-nmic__steps { display: flex; flex: none; gap: 2px; margin-inline-start: auto; padding-inline-start: 4px; }
.ui-nmic__step {
  display: grid;
  place-items: center;
  position: relative;
  width: calc(var(--h) - 8px);
  height: calc(var(--h) - 8px);
  max-width: 26px;
  max-height: 26px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: calc(var(--radius) - 3px);
  background: transparent;
  color: var(--ui-nmic-icon);
  cursor: pointer;
  touch-action: manipulation;
  user-select: none;
  -webkit-user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 140ms ease, color 140ms ease;
}
.ui-nmic__step:hover:not([aria-disabled]):not(:disabled) { background: var(--ui-nmic-wash); color: var(--ui-nmic-ink); }
.ui-nmic__step:active:not([aria-disabled]):not(:disabled) { background: var(--ui-nmic-press); }
.ui-nmic__step:focus-visible { outline: 2px solid var(--ui-nmic-focus); outline-offset: -2px; }
.ui-nmic__step[aria-disabled], .ui-nmic__step:disabled { opacity: 0.35; cursor: default; }
.ui-nmic__step svg { display: block; transition: transform 120ms var(--ui-nmic-ease); }
.ui-nmic__step:active:not([aria-disabled]):not(:disabled) svg { transform: scale(0.86); }
.ui-nmic[data-readonly] .ui-nmic__steps { display: none; }
/* Touch screens: bigger buttons and a hit area that reaches past them */
@media (pointer: coarse) {
  .ui-nmic__step { width: 32px; height: 32px; max-width: none; max-height: none; }
  .ui-nmic__step::before { content: ""; position: absolute; inset: -4px 0; }
}

/* Under the field: the hint, or the error in its place */
.ui-nmic__message {
  margin: 0;
  font-size: 12px;
  line-height: 16px;
  color: var(--ui-nmic-subtle);
  overflow-wrap: anywhere;
  animation: ui-nmic-message 260ms var(--ui-nmic-ease);
}
.ui-nmic[data-invalid] .ui-nmic__message { color: var(--ui-nmic-danger); }

@keyframes ui-nmic-message {
  from { opacity: 0; transform: translateY(-3px); filter: blur(2px); }
}

@media (prefers-reduced-motion: reduce) {
  .ui-nmic * { animation-duration: 1ms !important; transition-duration: 1ms !important; }
  .ui-nmic__box { transition-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-nmic {
  --ui-nmic-title: var(--aui-ink, rgba(255, 255, 255, 0.92));
  --ui-nmic-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-nmic-subtle: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-nmic-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.3));
  --ui-nmic-icon: var(--aui-muted, rgba(255, 255, 255, 0.5));
  --ui-nmic-surface: var(--aui-surface, #1c1c1e);
  --ui-nmic-wash: rgba(255, 255, 255, 0.07);
  --ui-nmic-press: rgba(255, 255, 255, 0.11);
  --ui-nmic-readonly: rgba(255, 255, 255, 0.03);
  --ui-nmic-shadow: 0 0 0 0.5px var(--aui-border, rgba(255, 255, 255, 0.14)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-nmic-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.2)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-nmic-shadow-focus: 0 0 0 1px var(--aui-border-strong, rgba(255, 255, 255, 0.3)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-nmic-danger: var(--aui-danger, #ff8a7a);
  --ui-nmic-danger-edge: color-mix(in srgb, var(--aui-red, #ff6b5f) 50%, transparent);
  --ui-nmic-danger-edge-focus: rgba(255, 99, 105, 0.75);
  --ui-nmic-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
:where(.dark, [data-theme="dark"]) .ui-nmic[data-readonly] .ui-nmic__box,
:where(.dark, [data-theme="dark"]) .ui-nmic[data-disabled] .ui-nmic__box { box-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.12); }
`;ne("b",Object.freeze(Object.defineProperty({__proto__:null,NumberInput:jt},Symbol.toStringTag,{value:"Module"})));function It({value:t,defaultValue:i=null,onValueChange:f,min:M,max:v,step:I=1,largeStep:y,unit:d,prefix:_,locale:j,formatOptions:$,label:L,hint:h,error:m,optional:E=!1,size:l="md",className:o,inputClassName:r,id:n,name:g,form:w,disabled:b,readOnly:T,placeholder:x,onKeyDown:R,onBlur:U,ref:k,"aria-describedby":p,...C}){const S=s.useId(),A=n??`${S}-input`,H=`${S}-message`,W=s.useRef(null),[z,P]=s.useState(i),K=t!==void 0,le=K?t:z,B=le!=null&&Number.isFinite(le)?le:null,[Y,Z]=s.useState(null),X=I>0&&Number.isFinite(I)?I:1,oe=y&&y>0?y:X*10,O=M??-1/0,G=v??1/0,se=s.useMemo(()=>{try{return new Intl.NumberFormat(j,$)}catch{return new Intl.NumberFormat(void 0,$)}},[j,$]),pe=$?.style==="percent",ee=s.useMemo(()=>Lt(se),[se]),de=Y??(B===null?"":se.format(B)),he=!!m||C["aria-invalid"]===!0||C["aria-invalid"]==="true",ge=Ie(m)?m:Ie(h)?h:null,F=Et.includes(l)?l:"md",ce=L==null&&!C["aria-label"]&&!C["aria-labelledby"]&&typeof x=="string"?x:void 0,te=a=>Math.min(G,Math.max(O,a)),Q=a=>{K||P(a),a!==B&&f?.(a)},ue=a=>{let u=a.replace(/[\s  ]/g,"");if(u==="")return null;ee.group&&(u=u.split(ee.group).join("")),ee.decimal!=="."&&(u=u.split(ee.decimal).join("."));const N=/^[-−]|[-−]$|^\(.*\)$/.test(u);if(u=u.replace(/[^\d.]/g,""),u===""||u==="."||(u.match(/\./g)?.length??0)>1)return NaN;const D=Number(u)*(N?-1:1);return pe?D/100:D},we=()=>{if(Y===null)return;const a=ue(Y);if(Z(null),a===null)return Q(null);Number.isFinite(a)&&Q(te(Ae(a,X)))},q=(a,u=X)=>{if(b||T)return;const N=Y!==null?ue(Y):B,D=N!==null&&Number.isFinite(N)?N:null,V=Number.isFinite(O)?O:0;let J;if(D===null)J=te(Number.isFinite(O)?O:0);else if(u!==X)J=te(Ae(V+Math.round((D+a*u-V)/X)*X,X));else{const be=(D-V)/u,je=a>0?Math.floor(be+1e-9)+1:Math.ceil(be-1e-9)-1;J=te(Ae(V+je*u,u))}if(Z(null),J===D){Y!==null&&Q(J);return}Q(J),Pe(W.current,a)},me=B!==null&&B<=O,fe=B!==null&&B>=G,ie=s.useRef(null),re=()=>{ie.current&&window.clearTimeout(ie.current.timer),ie.current=null},ae=s.useRef(q);ae.current=q;const ye=a=>{re(),ae.current(a);const u=N=>{ie.current={dir:a,timer:window.setTimeout(()=>{ae.current(a),u(N>=400?120:Math.max(40,N*.9))},N)}};u(400)};s.useEffect(()=>re,[]),s.useEffect(()=>{ie.current&&(ie.current.dir>0&&fe||ie.current.dir<0&&me)&&re()},[fe,me]);const ke=typeof d=="string"?d:"",xe=B===null?void 0:`${typeof _=="string"?_:""}${se.format(B)}${ke?` ${ke}`:""}`,c=a=>{const u=b||T||(a>0?fe:me);return e.jsx("button",{type:"button",className:"ui-nmi__step",tabIndex:-1,"aria-label":a>0?"Increase":"Decrease","aria-controls":A,"aria-disabled":u||void 0,disabled:b,onPointerDown:N=>{N.button===0&&(N.preventDefault(),u||ye(a))},onPointerUp:re,onPointerLeave:re,onPointerCancel:re,onContextMenu:N=>N.preventDefault(),onClick:N=>{N.detail===0&&!u&&q(a)},children:a>0?e.jsx(Dt,{}):e.jsx(Rt,{})})};return e.jsxs("div",{className:["ui-nmi",o].filter(Boolean).join(" "),"data-size":F,"data-invalid":he||void 0,"data-disabled":b||void 0,"data-readonly":T||void 0,children:[e.jsx("style",{href:"ui-number-input",precedence:"default",children:At}),L!=null&&e.jsxs("div",{className:"ui-nmi__head",children:[e.jsx("label",{className:"ui-nmi__label",htmlFor:A,children:L}),E&&e.jsx("span",{className:"ui-nmi__optional",children:"Optional"})]}),e.jsxs("div",{className:"ui-nmi__box",onPointerDown:a=>{a.target===W.current||a.target.closest("button")||(a.preventDefault(),W.current?.focus())},children:[_!=null&&e.jsx("span",{className:"ui-nmi__affix","data-side":"start",children:_}),e.jsx("input",{...C,ref:a=>{W.current=a,typeof k=="function"?k(a):k&&(k.current=a)},id:A,className:["ui-nmi__input",r].filter(Boolean).join(" "),type:"text",inputMode:O<0?"text":!Number.isInteger(X)||ee.decimals||pe?"decimal":"numeric",role:"spinbutton",autoComplete:"off",autoCorrect:"off",spellCheck:!1,value:de,placeholder:x,disabled:b,readOnly:T,form:w,"aria-label":C["aria-label"]??ce,"aria-valuenow":B??void 0,"aria-valuemin":Number.isFinite(O)?O:void 0,"aria-valuemax":Number.isFinite(G)?G:void 0,"aria-valuetext":xe,"aria-invalid":he||void 0,"aria-describedby":[p,ge?H:null].filter(Boolean).join(" ")||void 0,style:{width:`calc(${Math.max(2,(de||x||"").length)}ch + 2px)`,...C.style},onChange:a=>Z(a.target.value.replace(Tt,"")),onBlur:a=>{we(),U?.(a)},onKeyDown:a=>{if(R?.(a),a.defaultPrevented||a.nativeEvent.isComposing)return;const u={ArrowUp:()=>q(1),ArrowDown:()=>q(-1),PageUp:()=>q(1,oe),PageDown:()=>q(-1,oe),Enter:()=>we(),Escape:()=>Z(null)};Number.isFinite(O)&&(u.Home=()=>(Z(null),Q(O),Pe(W.current,-1))),Number.isFinite(G)&&(u.End=()=>(Z(null),Q(G),Pe(W.current,1)));const N=u[a.key];!N||T||a.key==="Escape"&&Y===null||(a.key!=="Enter"&&a.preventDefault(),N())}}),d!=null&&e.jsx("span",{className:"ui-nmi__affix","data-side":"end",children:d}),e.jsxs("span",{className:"ui-nmi__steps",children:[c(-1),c(1)]})]}),g&&e.jsx("input",{type:"hidden",name:g,form:w,value:B??"",disabled:b}),ge&&e.jsx("p",{className:"ui-nmi__message",id:H,dir:"auto","aria-live":Ie(m)?"polite":void 0,children:ge},Ie(m)?"error":"hint")]})}const Et=["sm","md","lg"],Tt=/[^\d.,'’\s  \-−%]/g,Ie=t=>t!=null&&typeof t!="boolean"&&t!=="";function Lt(t){const i=t.formatToParts(-12345.6789);return{group:i.find(f=>f.type==="group")?.value??"",decimal:i.find(f=>f.type==="decimal")?.value??".",decimals:(t.resolvedOptions().minimumFractionDigits??0)>0}}function Ae(t,i){const f=Math.max(10,(String(i).split(".")[1]??"").length);return Number(t.toFixed(Math.min(f,15)))}function Pe(t,i){!t||typeof t.animate!="function"||window.matchMedia?.("(prefers-reduced-motion: reduce)").matches||t.animate([{transform:`translateY(${i*5}px)`,opacity:.35,filter:"blur(1.5px)"},{transform:"none",opacity:1,filter:"none"}],{duration:220,easing:"cubic-bezier(0.22, 1, 0.36, 1)"})}function Rt(){return e.jsx("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round","aria-hidden":"true",children:e.jsx("path",{d:"M20 12H4"})})}function Dt(){return e.jsx("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round","aria-hidden":"true",children:e.jsx("path",{d:"M12 4v16M20 12H4"})})}const At=`
/* Colors and motion as variables – override them on .ui-nmi (see Theming in the docs) */
.ui-nmi {
  --ui-nmi-title: var(--aui-ink, #171717);
  --ui-nmi-ink: var(--aui-ink, #171717);
  --ui-nmi-subtle: var(--aui-muted, #8f8f8f);
  --ui-nmi-faint: var(--aui-placeholder, #b5b5b5);
  --ui-nmi-icon: var(--aui-muted, #8f8f8f);
  --ui-nmi-surface: var(--aui-surface, #ffffff);
  --ui-nmi-wash: #f4f4f5;
  --ui-nmi-press: #ebebed;
  --ui-nmi-readonly: #fafafa;
  --ui-nmi-line: var(--aui-border, #e6e6e8);
  --ui-nmi-shadow: 0 0 0 1px var(--ui-nmi-line), 0 1px 2px rgba(0, 0, 0, 0.04);
  --ui-nmi-shadow-hover: 0 0 0 1px var(--aui-border-strong, #d4d4d8), 0 1px 2px rgba(0, 0, 0, 0.04);
  --ui-nmi-shadow-focus: 0 0 0 1px var(--aui-border-strong, #b4b4bb), 0 1px 2px rgba(0, 0, 0, 0.04);
  --ui-nmi-danger: var(--aui-danger, #c4320a);
  --ui-nmi-danger-edge: #ff8a7a;
  --ui-nmi-danger-edge-focus: #f04438;
  --ui-nmi-danger-wash: color-mix(in srgb, var(--aui-red, #f04438) 4%, transparent);
  --ui-nmi-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-nmi-ease: cubic-bezier(0.22, 1, 0.36, 1);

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
  color: var(--ui-nmi-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-nmi[data-size="sm"] { --h: 32px; --px: 10px; --fs: 13px; --radius: calc(var(--aui-radius, 10px) - 1px); }
.ui-nmi[data-size="lg"] { --h: 40px; --px: 14px; --fs: 14px; --radius: calc(var(--aui-radius, 10px) + 2px); }
/* Touch screens: a comfortable tap height, and 16px text so iOS doesn't zoom in on focus */
@media (pointer: coarse) {
  .ui-nmi { --fs: 16px; }
  .ui-nmi[data-size="sm"] { --h: 36px; }
  .ui-nmi[data-size="md"] { --h: 40px; }
  .ui-nmi[data-size="lg"] { --h: 44px; }
}

.ui-nmi__head { display: flex; align-items: baseline; gap: 6px; min-width: 0; padding: 0 2px; }
.ui-nmi__label { min-width: 0; font-size: 13px; font-weight: 500; color: var(--ui-nmi-title); overflow-wrap: anywhere; cursor: default; }
.ui-nmi__optional { flex: none; font-size: 12px; line-height: 16px; color: var(--ui-nmi-subtle); }

/* The box: white with a 1px gray edge; hover and focus only darken that edge – no ring */
.ui-nmi__box {
  display: flex;
  align-items: center;
  gap: 4px;
  box-sizing: border-box;
  height: var(--h);
  min-width: 0;
  padding-inline: var(--px) 5px;
  border-radius: var(--radius);
  background: var(--ui-nmi-surface);
  box-shadow: var(--ui-nmi-shadow);
  cursor: text;
  transition: box-shadow 160ms ease, background-color 160ms ease;
}
.ui-nmi__box:hover { box-shadow: var(--ui-nmi-shadow-hover); }
.ui-nmi__box:has(.ui-nmi__input:focus) { box-shadow: var(--ui-nmi-shadow-focus); }
.ui-nmi[data-invalid] .ui-nmi__box { background: var(--ui-nmi-danger-wash); box-shadow: 0 0 0 1px var(--ui-nmi-danger-edge), 0 1px 2px rgba(0, 0, 0, 0.04); }
.ui-nmi[data-invalid] .ui-nmi__box:has(.ui-nmi__input:focus) { box-shadow: 0 0 0 1px var(--ui-nmi-danger-edge-focus), 0 1px 2px rgba(0, 0, 0, 0.04); }
.ui-nmi[data-readonly] .ui-nmi__box { background: var(--ui-nmi-readonly); box-shadow: 0 0 0 1px var(--ui-nmi-line); cursor: default; }
.ui-nmi[data-disabled] .ui-nmi__box { background: var(--ui-nmi-readonly); box-shadow: 0 0 0 1px var(--ui-nmi-line); cursor: not-allowed; }
.ui-nmi[data-disabled] { opacity: 0.55; }

/* The value: as wide as its text (set inline), so the unit follows it; it shrinks before the buttons do */
.ui-nmi__input {
  flex: 0 1 auto;
  min-width: 2ch;
  max-width: 100%;
  height: 100%;
  margin: 0;
  padding: 0;
  border: 0;
  outline: 0;
  background: transparent;
  font: inherit;
  font-size: var(--fs);
  font-variant-numeric: tabular-nums;
  color: var(--ui-nmi-ink);
  text-overflow: ellipsis;
  -webkit-appearance: none;
  appearance: none;
}
.ui-nmi__input::placeholder { color: var(--ui-nmi-faint); opacity: 1; }
.ui-nmi__input:disabled { cursor: not-allowed; }

/* Prefix and unit: quiet text right against the value */
.ui-nmi__affix {
  display: inline-flex;
  flex: 0 1 auto;
  align-items: center;
  min-width: 0;
  max-width: 40%;
  font-size: var(--fs);
  color: var(--ui-nmi-subtle);
  white-space: nowrap;
  user-select: none;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ui-nmi__affix[data-side="start"] { margin-inline-end: -2px; }
.ui-nmi__affix > svg { display: block; width: 16px; height: 16px; flex: none; color: var(--ui-nmi-icon); }

/* − and +: two small buttons at the end */
.ui-nmi__steps { display: flex; flex: none; gap: 2px; margin-inline-start: auto; padding-inline-start: 4px; }
.ui-nmi__step {
  display: grid;
  place-items: center;
  position: relative;
  width: calc(var(--h) - 10px);
  height: calc(var(--h) - 10px);
  max-width: 28px;
  max-height: 28px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: calc(var(--radius) - 4px);
  background: transparent;
  color: var(--ui-nmi-icon);
  cursor: pointer;
  touch-action: manipulation;
  user-select: none;
  -webkit-user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 140ms ease, color 140ms ease;
}
.ui-nmi__step:hover:not([aria-disabled]):not(:disabled) { background: var(--ui-nmi-wash); color: var(--ui-nmi-ink); }
.ui-nmi__step:active:not([aria-disabled]):not(:disabled) { background: var(--ui-nmi-press); }
.ui-nmi__step:focus-visible { outline: 2px solid var(--ui-nmi-focus); outline-offset: -2px; }
.ui-nmi__step[aria-disabled], .ui-nmi__step:disabled { opacity: 0.35; cursor: default; }
.ui-nmi__step svg { display: block; transition: transform 120ms var(--ui-nmi-ease); }
.ui-nmi__step:active:not([aria-disabled]):not(:disabled) svg { transform: scale(0.86); }
.ui-nmi[data-readonly] .ui-nmi__steps { display: none; }
/* Touch screens: bigger buttons and a hit area that reaches past them */
@media (pointer: coarse) {
  .ui-nmi__step { width: 32px; height: 32px; max-width: none; max-height: none; }
  .ui-nmi__step::before { content: ""; position: absolute; inset: -4px 0; }
}

/* Under the field: the hint, or the error in its place */
.ui-nmi__message {
  margin: 0;
  padding: 0 2px;
  font-size: 12.5px;
  line-height: 17px;
  color: var(--ui-nmi-subtle);
  overflow-wrap: anywhere;
  animation: ui-nmi-message 260ms var(--ui-nmi-ease);
}
.ui-nmi[data-invalid] .ui-nmi__message { color: var(--ui-nmi-danger); }

@keyframes ui-nmi-message {
  from { opacity: 0; transform: translateY(-3px); filter: blur(2px); }
}

@media (prefers-reduced-motion: reduce) {
  .ui-nmi * { animation-duration: 1ms !important; transition-duration: 1ms !important; }
  .ui-nmi__box { transition-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-nmi {
  --ui-nmi-title: var(--aui-ink, #ededed);
  --ui-nmi-ink: var(--aui-ink, #ededed);
  --ui-nmi-subtle: var(--aui-muted, #8b8b92);
  --ui-nmi-faint: var(--aui-placeholder, #5c5c63);
  --ui-nmi-icon: var(--aui-muted, #8b8b92);
  --ui-nmi-surface: var(--aui-surface, #19191b);
  --ui-nmi-wash: #26262a;
  --ui-nmi-press: #2e2e33;
  --ui-nmi-readonly: #151517;
  --ui-nmi-line: var(--aui-border, #2a2a2e);
  --ui-nmi-shadow: 0 0 0 1px var(--ui-nmi-line);
  --ui-nmi-shadow-hover: 0 0 0 1px var(--aui-border-strong, #3a3a40);
  --ui-nmi-shadow-focus: 0 0 0 1px var(--aui-border-strong, #4e4e55);
  --ui-nmi-danger: var(--aui-danger, #ff8a7a);
  --ui-nmi-danger-edge: color-mix(in srgb, var(--aui-red, #ff6b5f) 45%, transparent);
  --ui-nmi-danger-edge-focus: rgba(255, 99, 105, 0.75);
  --ui-nmi-danger-wash: color-mix(in srgb, var(--aui-red, #ff6b5f) 6%, transparent);
  --ui-nmi-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;ne("c",Object.freeze(Object.defineProperty({__proto__:null,NumberInput:It},Symbol.toStringTag,{value:"Module"})));const Be=t=>String(t).padStart(2,"0"),Pt=t=>t>=86400?`${Math.floor(t/86400)}d ${Math.floor(t%86400/3600)}h`:t>=3600?`${Math.floor(t/3600)}:${Be(Math.floor(t%3600/60))}:${Be(t%60)}`:`${Math.floor(t/60)}:${Be(t%60)}`,Bt=24,Ft=t=>t.normalize("NFKC").replace(/[\u0660-\u0669]/g,i=>String(i.charCodeAt(0)-1632)).replace(/[\u06f0-\u06f9]/g,i=>String(i.charCodeAt(0)-1776)),Ht=()=>typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,Oe={check:"M5.5 12.5l4 4L18.5 8",alert:"M12 8v4.5M12 16h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z"};function Ot({length:t=6,separator:i=!1,numeric:f=!0,value:M,defaultValue:v="",onChange:I,onComplete:y,status:d="idle",errorMessage:_="That code didn't work. Try again.",clearOnError:j=!0,successLabel:$="Verified",onResend:L,resendIn:h=30,align:m="start",disabled:E=!1,autoFocus:l=!1,label:o="Verification code",className:r}){const n=Number.isFinite(t)?Math.min(Bt,Math.max(1,Math.floor(t))):6,g=Number.isFinite(h)&&h>0?Math.floor(h):0,w=c=>{let a="";for(const u of Ft(String(c??""))){const N=f?/[0-9]/.test(u)?u:"":/[a-z0-9]/i.test(u)?u.toUpperCase():"";N&&a.length<n&&(a+=N)}return a},[b,T]=s.useState(()=>w(v)),x=w(M??b),[R,U]=s.useState(Math.min(x.length,n-1)),[k,p]=s.useState(!1),[C,S]=s.useState(!1),[A,H]=s.useState(!1),[W,z]=s.useState(!1),[P,K]=s.useState(g),[le,B]=s.useState(""),Y=s.useRef(null),Z=s.useRef(null),X=s.useRef(null),oe=s.useRef(null),O=s.useRef(null),G=s.useRef([]),se=s.useRef([]),pe=s.useId(),ee=s.useRef(x),de=s.useRef([]),he=s.useRef([]),ge=s.useRef(0);if(ee.current!==x){const c=ee.current,a=[...x].map((D,V)=>D!==c[V]),u=a.indexOf(!0),N=a.filter(Boolean).length>1;a.forEach((D,V)=>{D&&(de.current[V]=++ge.current,he.current[V]=N?(V-u)*45:0)}),ee.current=x}const F=Math.min(R,x.length,n-1),ce=i===!0?Math.floor(n/2):typeof i=="number"?i:0,te=d==="verifying"||d==="success",Q=te||W||E,ue=d==="error"&&C,we=!te&&!E&&(k||x.length>0&&x.length<n),q=(c,a,u=!0)=>{M===void 0&&T(c),c!==x&&I?.(c),U(Math.max(0,Math.min(a,c.length,n-1))),u&&(C&&c.length&&S(!1),c.length===n&&c!==x&&y?.(c))},me=c=>{if(Q)return;const a=c.value,u=c.selectionStart??a.length,N=w(a),D=w(a.slice(0,u)).length;if(N===x){c.value=x,ae();return}q(N,D)},fe=c=>{if(c.preventDefault(),Q)return;const a=w(c.clipboardData.getData("text"));if(!a)return;if(a.length>=n)return q(a.slice(0,n),n-1);const u=(x.slice(0,F)+a+x.slice(F+a.length)).slice(0,n);q(u,F+a.length)},ie=c=>{const a=Math.min(x.length,n-1),u={ArrowLeft:F-1,ArrowRight:F+1,Home:0,End:a,ArrowUp:0,ArrowDown:a};c.key in u&&!c.shiftKey&&!c.metaKey&&(c.preventDefault(),U(Math.max(0,Math.min(u[c.key],a))))},re=c=>{let a=G.current.findIndex(u=>u&&c<u.getBoundingClientRect().right+4);a<0&&(a=n-1),U(Math.min(a,x.length,n-1)),requestAnimationFrame(ae)},ae=()=>{const c=Y.current;if(!c||document.activeElement!==c)return;const a=Math.min(R,x.length,n-1);a<x.length?c.setSelectionRange(a,a+1):c.setSelectionRange(a,a)};s.useLayoutEffect(ae),s.useEffect(()=>{l&&Y.current?.focus({preventScroll:!0})},[l]),s.useLayoutEffect(()=>{const c=X.current,a=G.current[F];if(c&&a){const D=!c.dataset.ready;D&&(c.style.transition="none"),c.style.width=`${a.offsetWidth}px`,c.style.height=`${a.offsetHeight}px`,c.style.transform=`translate(${a.offsetLeft}px, ${a.offsetTop}px)`,D&&(c.dataset.ready="1",c.offsetWidth,c.style.transition="")}const u=oe.current,N=Z.current;if(u&&N&&O.current){const D=d==="success"?O.current.offsetWidth:N.offsetWidth;u.style.width=`${D}px`;const V=N.parentElement?.parentElement;let J=0;if(V&&D>N.offsetWidth){const be=V.getBoundingClientRect(),je=N.getBoundingClientRect(),$e=je.left+je.width/2-D/2;J=Math.min(Math.max($e,be.left),be.right-D)-$e}u.style.marginLeft=J?`${J}px`:""}}),s.useEffect(()=>{const c=Z.current;if(!c)return;const a=new ResizeObserver(()=>{const u=X.current,N=G.current[F];u&&N&&(u.style.width=`${N.offsetWidth}px`,u.style.height=`${N.offsetHeight}px`,u.style.transform=`translate(${N.offsetLeft}px, ${N.offsetTop}px)`),oe.current&&d!=="success"&&(oe.current.style.width=`${c.offsetWidth}px`)});return a.observe(c),()=>a.disconnect()},[F,d]);const ye=s.useRef(d);s.useEffect(()=>{const c=ye.current;if(ye.current=d,d!==c){if(d==="verifying"&&B("Verifying code"),d==="success"&&B($),d!=="error"){S(!1);return}S(!0),B(typeof _=="string"?_:"That code didn't work"),Ht()||Z.current?.animate([{transform:"none"},{transform:"translateX(-6px)"},{transform:"translateX(5px)"},{transform:"translateX(-3px)"},{transform:"translateX(2px)"},{transform:"none"}],{duration:420,easing:"ease-out"}),j&&(z(!0),se.current.push(window.setTimeout(()=>H(!0),700),window.setTimeout(()=>{H(!1),z(!1),q("",0,!1)},980)))}},[d]),s.useEffect(()=>()=>se.current.forEach(clearTimeout),[]),s.useEffect(()=>{if(P<=0){L&&g>0&&B("You can resend the code now");return}const c=window.setTimeout(()=>K(a=>a-1),1e3);return()=>clearTimeout(c)},[P]);const ke=()=>{L?.(),K(g),B("A new code is on its way")},xe=[];for(let c=0;c<n;c++){ce>0&&ce<n&&c===ce&&xe.push(e.jsx("span",{className:"ui-otpc__sep"},"sep"));const a=x[c];xe.push(e.jsx("span",{ref:u=>{G.current[c]=u},className:"ui-otpc__box","data-filled":a?"":void 0,style:{"--i":c},children:a&&e.jsx("span",{className:"ui-otpc__char",style:{animationDelay:`${he.current[c]??0}ms`},children:a},de.current[c])},c))}return e.jsxs("div",{className:["ui-otpc",r].filter(Boolean).join(" "),"data-status":d,"data-error":ue||void 0,"data-align":m,"data-disabled":E||void 0,children:[e.jsx("style",{href:"ui-otp-input-clean",precedence:"default",children:Wt}),e.jsx("div",{className:"ui-otpc__field",children:e.jsxs("div",{ref:Z,className:"ui-otpc__slots",dir:"ltr","data-clearing":A||void 0,style:{"--n":n,"--sep-w":ce>0&&ce<n?"calc(var(--ui-otpc-gap) + 8px)":"0px"},children:[xe,e.jsx("span",{ref:X,className:"ui-otpc__ring","data-show":we||void 0,"aria-hidden":"true",children:e.jsx("span",{className:"ui-otpc__caret","data-show":k&&!x[F]&&!Q||void 0})}),e.jsx("span",{ref:oe,className:"ui-otpc__pill","aria-hidden":"true",children:e.jsxs("span",{ref:O,className:"ui-otpc__pill-inner",children:[e.jsx("svg",{viewBox:"0 0 24 24",className:"ui-otpc__check","aria-hidden":"true",children:e.jsx("path",{d:Oe.check,pathLength:1})}),e.jsx("span",{className:"ui-otpc__pill-text",title:$,children:$})]})}),e.jsx("input",{ref:Y,className:"ui-otpc__input",type:"text",value:x,inputMode:f?"numeric":"text",pattern:f?"[0-9]*":void 0,autoComplete:"one-time-code",autoCapitalize:f?"off":"characters",autoCorrect:"off",spellCheck:!1,enterKeyHint:"done","aria-label":`${o}, ${n} ${f?n===1?"digit":"digits":n===1?"character":"characters"}`,"aria-invalid":ue||void 0,"aria-describedby":ue?`${pe}-msg`:void 0,disabled:E,readOnly:te||W,onChange:c=>me(c.currentTarget),onPaste:fe,onKeyDown:ie,onFocus:()=>{p(!0),requestAnimationFrame(ae)},onBlur:()=>p(!1),onPointerUp:c=>re(c.clientX),onSelect:c=>{const a=c.currentTarget,u=F<x.length?[F,F+1]:[F,F];(a.selectionStart!==u[0]||a.selectionEnd!==u[1])&&ae()}})]})}),e.jsx("div",{className:"ui-otpc__msg","data-show":ue||void 0,children:e.jsx("div",{className:"ui-otpc__msg-inner",children:e.jsxs("p",{id:`${pe}-msg`,className:"ui-otpc__msg-text",children:[e.jsx("svg",{viewBox:"0 0 24 24",className:"ui-otpc__alert","aria-hidden":"true",children:e.jsx("path",{d:Oe.alert})}),e.jsx("span",{children:_})]})})}),L&&e.jsxs("div",{className:"ui-otpc__resend","data-hidden":d==="success"||void 0,children:[e.jsx("span",{className:"ui-otpc__resend-q",children:"Didn't get a code?"})," ",P>0?e.jsxs("span",{className:"ui-otpc__swap ui-otpc__wait",children:["Resend in"," ",e.jsx("span",{className:"ui-otpc__time",children:Pt(P)})]},"wait"):e.jsx("button",{type:"button",className:"ui-otpc__swap ui-otpc__resend-btn",onClick:ke,disabled:E||te,children:"Resend code"},"go")]}),e.jsx("span",{className:"ui-otpc__live","aria-live":"polite",children:le})]})}const Wt=`
/* Colors, size and motion as variables – override them on .ui-otpc */
.ui-otpc {
  --ui-otpc-box: 40px;
  --ui-otpc-gap: 8px;
  --ui-otpc-card: var(--aui-surface, #ffffff);
  --ui-otpc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-otpc-strong: #000000;
  --ui-otpc-text: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-otpc-muted: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-otpc-faint: rgba(0, 0, 0, 0.27);
  --ui-otpc-icon: rgba(0, 0, 0, 0.447);
  --ui-otpc-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-otpc-fill: rgba(0, 0, 0, 0.06);
  --ui-otpc-wash: var(--aui-subtle, rgba(0, 0, 0, 0.03));
  --ui-otpc-shine: rgba(255, 255, 255, 0.82);
  --ui-otpc-accent: rgba(0, 96, 226, 0.765);
  --ui-otpc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-otpc-halo: rgba(0, 96, 226, 0.35);
  --ui-otpc-danger: var(--aui-red, #f04438);
  --ui-otpc-success: var(--aui-success, #1e8a4f);
  --ui-otpc-danger-tint: color-mix(in srgb, var(--aui-red, #f04438) 8%, transparent);
  --ui-otpc-success-tint: color-mix(in srgb, var(--aui-green, #5fc88a) 8%, transparent);
  /* Strokes are shadows: a 0.5px hairline plus a soft lift */
  --ui-otpc-lift: 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-otpc-shadow: var(--aui-shadow-card, 0 0 0 0.5px var(--ui-otpc-line), var(--ui-otpc-lift));
  --ui-otpc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  box-sizing: border-box;
  container-type: inline-size;
  display: grid;
  justify-self: stretch; /* it sizes the boxes from its own width, so it must never shrink to fit them */
  width: 100%;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  color: var(--ui-otpc-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-otpc *, .ui-otpc *::before, .ui-otpc *::after { box-sizing: border-box; }
:where(.ui-otpc) button { margin: 0; padding: 0; border: 0; background: none; font: inherit; color: inherit; cursor: pointer; }
.ui-otpc[data-align="center"] { justify-items: center; text-align: center; }
.ui-otpc[data-disabled] { opacity: 0.55; }

.ui-otpc__field { display: flex; min-width: 0; padding: 3px 0; }
.ui-otpc[data-align="center"] .ui-otpc__field { justify-content: center; }

/* The cells scale down to fit their container (phones at 320px), up to --ui-otpc-box */
.ui-otpc__slots {
  --size: min(var(--ui-otpc-box), calc((100cqi - 6px - (var(--n) - 1) * var(--ui-otpc-gap) - var(--sep-w)) / var(--n)));
  position: relative;
  display: flex;
  align-items: center;
  gap: var(--ui-otpc-gap);
}
/* White cells with the card's hairline shadow */
.ui-otpc__box {
  position: relative;
  display: grid;
  place-items: center;
  flex: none;
  width: var(--size);
  height: calc(var(--size) * 1.1);
  overflow: hidden;
  border-radius: calc(var(--size) * 0.2);
  background: var(--ui-otpc-card);
  box-shadow: var(--ui-otpc-shadow);
  font-size: min(15px, calc(var(--size) * 0.375));
  line-height: 24px;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  color: var(--ui-otpc-ink);
  transition: box-shadow 220ms ease, background-color 220ms ease, color 220ms ease, transform 380ms var(--ui-otpc-ease), opacity 260ms ease;
}
.ui-otpc__sep { flex: none; width: 8px; height: 1px; border-radius: 1px; background: var(--ui-otpc-faint); transition: opacity 200ms ease; }

/* Digits pop in – a small lift out of a blur, no bounce */
.ui-otpc__char { display: block; animation: ui-otpc-pop 280ms var(--ui-otpc-ease) both; }
.ui-otpc__slots[data-clearing] .ui-otpc__char { animation: ui-otpc-out 240ms ease both; animation-delay: calc((var(--n) - var(--i)) * 22ms) !important; }

/* One blue outline glides from cell to cell; its thin caret blinks softly in an empty cell */
.ui-otpc__ring {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 1;
  display: grid;
  place-items: center;
  border-radius: calc(var(--size) * 0.2);
  box-shadow: 0 0 0 0.5px var(--ui-otpc-accent), 0 0 0 2px var(--ui-otpc-halo);
  opacity: 0;
  pointer-events: none;
  transition: transform 260ms var(--ui-otpc-ease), width 260ms var(--ui-otpc-ease), opacity 180ms ease, box-shadow 220ms ease;
}
.ui-otpc__ring[data-show] { opacity: 1; }
.ui-otpc__caret { width: 1px; height: 18px; max-height: 42%; border-radius: 1px; background: var(--ui-otpc-accent); opacity: 0; }
.ui-otpc__caret[data-show] { animation: ui-otpc-blink 1.1s ease-in-out infinite; }

/* The real input lies over the cells, invisible – it takes taps, keys, paste and SMS autofill */
.ui-otpc__input {
  position: absolute;
  inset: 0;
  z-index: 2;
  width: 100%;
  height: 100%;
  margin: 0;
  padding: 0;
  border: 0;
  outline: none;
  background: transparent;
  color: transparent;
  -webkit-text-fill-color: transparent;
  caret-color: transparent;
  font-size: 16px; /* iOS doesn't zoom into inputs of 16px and up */
  letter-spacing: -1em;
  cursor: text;
  appearance: none;
}
.ui-otpc__input::selection { background: transparent; }
.ui-otpc__input:-webkit-autofill { -webkit-box-shadow: 0 0 0 100px transparent inset; transition: background-color 9999s; }
.ui-otpc__input[readonly], .ui-otpc__input:disabled { cursor: default; }

/* Verifying: the digits turn gray and a lighter band passes over the cells, one after another */
.ui-otpc__box::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(100deg, transparent 20%, var(--ui-otpc-shine) 50%, transparent 80%);
  transform: translateX(-120%);
  opacity: 0;
  pointer-events: none;
}
.ui-otpc[data-status="verifying"] .ui-otpc__box::after { opacity: 1; animation: ui-otpc-shimmer 1.3s ease-in-out infinite; animation-delay: calc(var(--i) * 70ms); }
.ui-otpc[data-status="verifying"] .ui-otpc__box { background: var(--ui-otpc-wash); box-shadow: 0 0 0 0.5px var(--ui-otpc-line); color: var(--ui-otpc-text); }

/* Error: no red strokes – the cells get a faint red fill and the digits turn red */
.ui-otpc[data-error] .ui-otpc__box { background: var(--ui-otpc-danger-tint); color: var(--ui-otpc-danger); }

/* Success: the cells slide together and fade while one frame morphs into the "Verified" chip */
.ui-otpc__pill {
  position: absolute;
  top: 50%;
  left: 50%;
  z-index: 1;
  display: grid;
  place-items: center;
  height: calc(var(--size) * 1.1);
  overflow: hidden;
  border-radius: calc(var(--size) * 0.2);
  background: var(--ui-otpc-card);
  box-shadow: var(--ui-otpc-shadow);
  opacity: 0;
  transform: translate(-50%, -50%);
  pointer-events: none;
  transition: width 300ms var(--ui-otpc-ease), background-color 300ms ease, opacity 160ms ease 140ms;
}
.ui-otpc__pill-inner {
  display: inline-flex;
  max-width: 100cqi; /* a long label shortens instead of leaving the field */
  align-items: center;
  gap: 6px;
  padding: 0 14px 0 12px;
  font-size: 13px;
  line-height: 20px;
  font-weight: 500;
  white-space: nowrap;
  color: var(--ui-otpc-ink);
  opacity: 0;
  transition: opacity 160ms ease;
}
.ui-otpc__pill-text { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.ui-otpc__check { width: 16px; height: 16px; flex: none; fill: none; stroke: var(--ui-otpc-success); stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.ui-otpc__check path { stroke-dasharray: 1; stroke-dashoffset: 1; transition: stroke-dashoffset 120ms ease; }
.ui-otpc[data-status="success"] .ui-otpc__box {
  transform: translateX(calc(((var(--n) - 1) / 2 - var(--i)) * (var(--size) + var(--ui-otpc-gap)))) scale(0.7);
  opacity: 0;
  transition: transform 340ms var(--ui-otpc-ease), opacity 220ms ease 120ms;
}
.ui-otpc[data-status="success"] .ui-otpc__sep { opacity: 0; }
.ui-otpc[data-status="success"] .ui-otpc__pill {
  background: var(--ui-otpc-success-tint);
  opacity: 1;
  transition: width 460ms var(--ui-otpc-ease) 220ms, background-color 300ms ease 300ms, opacity 160ms ease 120ms;
}
.ui-otpc[data-status="success"] .ui-otpc__pill-inner { opacity: 1; transition: opacity 240ms ease 460ms; }
.ui-otpc[data-status="success"] .ui-otpc__check path { stroke-dashoffset: 0; transition: stroke-dashoffset 380ms var(--ui-otpc-ease) 560ms; }

/* The error message grows in below, then folds away */
.ui-otpc__msg { display: grid; grid-template-rows: 0fr; width: 100%; transition: grid-template-rows 300ms var(--ui-otpc-ease); }
.ui-otpc__msg[data-show] { grid-template-rows: 1fr; }
.ui-otpc__msg-inner { min-height: 0; overflow: hidden; }
.ui-otpc__msg-text {
  margin: 0;
  overflow-wrap: anywhere;
  padding-top: 8px;
  font-size: 12px;
  line-height: 16px;
  text-wrap: balance;
  color: var(--ui-otpc-text);
  opacity: 0;
  transform: translateY(-4px);
  transition: opacity 200ms ease, transform 300ms var(--ui-otpc-ease);
}
.ui-otpc__msg[data-show] .ui-otpc__msg-text { opacity: 1; transform: none; transition-delay: 60ms; }
/* The icon sits inline, so a wrapped message stays centered with it */
.ui-otpc__alert { display: inline-block; width: 14px; height: 14px; margin-right: 6px; vertical-align: -3px; fill: none; stroke: var(--ui-otpc-danger); stroke-width: 1.7; stroke-linecap: round; }

/* Resend: a countdown that turns into a tab-style button */
.ui-otpc__resend {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 8px;
  min-height: 28px;
  margin-top: 12px;
  font-size: 12px;
  line-height: 16px;
  font-variant-numeric: tabular-nums;
  color: var(--ui-otpc-muted);
  transition: opacity 220ms ease;
}
.ui-otpc[data-align="center"] .ui-otpc__resend { justify-content: center; }
.ui-otpc__resend[data-hidden] { opacity: 0; visibility: hidden; transition: opacity 220ms ease, visibility 0s 220ms; }
.ui-otpc__swap { display: inline-block; animation: ui-otpc-in 260ms var(--ui-otpc-ease) both; }
.ui-otpc__wait { color: var(--ui-otpc-text); }
.ui-otpc__time { display: inline-block; min-width: 3.4ch; text-align: left; color: var(--ui-otpc-ink); }
.ui-otpc__resend-btn {
  position: relative;
  padding: 4px 10px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  box-shadow: inset 0 0 0 0.5px var(--ui-otpc-line);
  font-size: 13px;
  line-height: 20px;
  font-weight: 500;
  color: var(--ui-otpc-text);
  transition: background-color 160ms ease, color 160ms ease;
}
.ui-otpc__resend-btn:hover { background: var(--ui-otpc-wash); color: var(--ui-otpc-ink); }
.ui-otpc__resend-btn:active { background: var(--ui-otpc-fill); }
.ui-otpc__resend-btn:focus-visible { outline: 2px solid var(--ui-otpc-focus); outline-offset: 2px; }
.ui-otpc__resend-btn:disabled { color: var(--aui-placeholder, var(--ui-otpc-faint)); background: none; cursor: default; }
.ui-otpc__live { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

@keyframes ui-otpc-pop { from { opacity: 0; transform: translateY(4px) scale(0.7); filter: blur(3px); } to { opacity: 1; transform: none; filter: none; } }
@keyframes ui-otpc-out { to { opacity: 0; transform: translateY(-4px) scale(0.8); filter: blur(2px); } }
@keyframes ui-otpc-blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
@keyframes ui-otpc-shimmer { 0% { transform: translateX(-120%); } 55%, 100% { transform: translateX(120%); } }
@keyframes ui-otpc-in { from { opacity: 0; transform: translateY(3px); filter: blur(2px); } to { opacity: 1; transform: none; filter: none; } }

/* Narrow containers (phones): tighter gaps, the question before "Resend" drops first */
@container (max-width: 340px) {
  .ui-otpc__slots { --ui-otpc-gap: 6px; }
  .ui-otpc__sep { width: 6px; }
}
@container (max-width: 250px) {
  .ui-otpc__resend-q { display: none; }
}
/* Touch screens: a taller Resend button */
@media (hover: none) and (pointer: coarse) {
  .ui-otpc__resend-btn { padding: 7px 12px; }
}
@media (prefers-reduced-motion: reduce) {
  .ui-otpc *, .ui-otpc *::before, .ui-otpc *::after { animation: none !important; transition: none !important; }
  .ui-otpc__caret[data-show] { opacity: 1; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-otpc {
  --ui-otpc-card: var(--aui-surface, #1c1c1e);
  --ui-otpc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-otpc-strong: #ffffff;
  --ui-otpc-text: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-otpc-muted: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-otpc-faint: rgba(255, 255, 255, 0.3);
  --ui-otpc-icon: rgba(255, 255, 255, 0.5);
  --ui-otpc-line: var(--aui-border, rgba(255, 255, 255, 0.1));
  --ui-otpc-fill: rgba(255, 255, 255, 0.08);
  --ui-otpc-wash: var(--aui-subtle, rgba(255, 255, 255, 0.03));
  --ui-otpc-shine: rgba(255, 255, 255, 0.1);
  --ui-otpc-accent: var(--aui-blue, #4fb0fe);
  --ui-otpc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  --ui-otpc-halo: rgba(77, 141, 255, 0.5);
  --ui-otpc-danger: var(--aui-red, #ff6b5f);
  --ui-otpc-success: var(--aui-green, #5fc88a);
  --ui-otpc-danger-tint: color-mix(in srgb, var(--aui-red, #ff6b5f) 14%, transparent);
  --ui-otpc-success-tint: color-mix(in srgb, var(--aui-green, #7dcf9f) 14%, transparent);
  --ui-otpc-lift: 0 1px 2px 0 rgba(0, 0, 0, 0.4);
}
`;ne("o",Object.freeze(Object.defineProperty({__proto__:null,OtpInput:Ot},Symbol.toStringTag,{value:"Module"})));const Fe=t=>String(t).padStart(2,"0"),Ut=t=>t>=86400?`${Math.floor(t/86400)}d ${Math.floor(t%86400/3600)}h`:t>=3600?`${Math.floor(t/3600)}:${Fe(Math.floor(t%3600/60))}:${Fe(t%60)}`:`${Math.floor(t/60)}:${Fe(t%60)}`,Vt=24,Xt=t=>t.normalize("NFKC").replace(/[\u0660-\u0669]/g,i=>String(i.charCodeAt(0)-1632)).replace(/[\u06f0-\u06f9]/g,i=>String(i.charCodeAt(0)-1776)),qt=()=>typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,We={check:"M5.5 12.5l4 4L18.5 8",alert:"M12 8v4.5M12 16h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z"};function Kt({length:t=6,separator:i=!1,numeric:f=!0,value:M,defaultValue:v="",onChange:I,onComplete:y,status:d="idle",errorMessage:_="That code didn't work. Try again.",clearOnError:j=!0,successLabel:$="Verified",onResend:L,resendIn:h=30,align:m="start",disabled:E=!1,autoFocus:l=!1,label:o="Verification code",className:r}){const n=Number.isFinite(t)?Math.min(Vt,Math.max(1,Math.floor(t))):6,g=Number.isFinite(h)&&h>0?Math.floor(h):0,w=c=>{let a="";for(const u of Xt(String(c??""))){const N=f?/[0-9]/.test(u)?u:"":/[a-z0-9]/i.test(u)?u.toUpperCase():"";N&&a.length<n&&(a+=N)}return a},[b,T]=s.useState(()=>w(v)),x=w(M??b),[R,U]=s.useState(Math.min(x.length,n-1)),[k,p]=s.useState(!1),[C,S]=s.useState(!1),[A,H]=s.useState(!1),[W,z]=s.useState(!1),[P,K]=s.useState(g),[le,B]=s.useState(""),Y=s.useRef(null),Z=s.useRef(null),X=s.useRef(null),oe=s.useRef(null),O=s.useRef(null),G=s.useRef([]),se=s.useRef([]),pe=s.useId(),ee=s.useRef(x),de=s.useRef([]),he=s.useRef([]),ge=s.useRef(0);if(ee.current!==x){const c=ee.current,a=[...x].map((D,V)=>D!==c[V]),u=a.indexOf(!0),N=a.filter(Boolean).length>1;a.forEach((D,V)=>{D&&(de.current[V]=++ge.current,he.current[V]=N?(V-u)*45:0)}),ee.current=x}const F=Math.min(R,x.length,n-1),ce=i===!0?Math.floor(n/2):typeof i=="number"?i:0,te=d==="verifying"||d==="success",Q=te||W||E,ue=d==="error"&&C,we=!te&&!E&&(k||x.length>0&&x.length<n),q=(c,a,u=!0)=>{M===void 0&&T(c),c!==x&&I?.(c),U(Math.max(0,Math.min(a,c.length,n-1))),u&&(C&&c.length&&S(!1),c.length===n&&c!==x&&y?.(c))},me=c=>{if(Q)return;const a=c.value,u=c.selectionStart??a.length,N=w(a),D=w(a.slice(0,u)).length;if(N===x){c.value=x,ae();return}q(N,D)},fe=c=>{if(c.preventDefault(),Q)return;const a=w(c.clipboardData.getData("text"));if(!a)return;if(a.length>=n)return q(a.slice(0,n),n-1);const u=(x.slice(0,F)+a+x.slice(F+a.length)).slice(0,n);q(u,F+a.length)},ie=c=>{const a=Math.min(x.length,n-1),u={ArrowLeft:F-1,ArrowRight:F+1,Home:0,End:a,ArrowUp:0,ArrowDown:a};c.key in u&&!c.shiftKey&&!c.metaKey&&(c.preventDefault(),U(Math.max(0,Math.min(u[c.key],a))))},re=c=>{let a=G.current.findIndex(u=>u&&c<u.getBoundingClientRect().right+4);a<0&&(a=n-1),U(Math.min(a,x.length,n-1)),requestAnimationFrame(ae)},ae=()=>{const c=Y.current;if(!c||document.activeElement!==c)return;const a=Math.min(R,x.length,n-1);a<x.length?c.setSelectionRange(a,a+1):c.setSelectionRange(a,a)};s.useLayoutEffect(ae),s.useEffect(()=>{l&&Y.current?.focus({preventScroll:!0})},[l]),s.useLayoutEffect(()=>{const c=X.current,a=G.current[F];if(c&&a){const D=!c.dataset.ready;D&&(c.style.transition="none"),c.style.width=`${a.offsetWidth}px`,c.style.height=`${a.offsetHeight}px`,c.style.transform=`translate(${a.offsetLeft}px, ${a.offsetTop}px)`,D&&(c.dataset.ready="1",c.offsetWidth,c.style.transition="")}const u=oe.current,N=Z.current;if(u&&N&&O.current){const D=d==="success"?O.current.offsetWidth:N.offsetWidth;u.style.width=`${D}px`;const V=N.parentElement?.parentElement;let J=0;if(V&&D>N.offsetWidth){const be=V.getBoundingClientRect(),je=N.getBoundingClientRect(),$e=je.left+je.width/2-D/2;J=Math.min(Math.max($e,be.left),be.right-D)-$e}u.style.marginLeft=J?`${J}px`:""}}),s.useEffect(()=>{const c=Z.current;if(!c)return;const a=new ResizeObserver(()=>{const u=X.current,N=G.current[F];u&&N&&(u.style.width=`${N.offsetWidth}px`,u.style.height=`${N.offsetHeight}px`,u.style.transform=`translate(${N.offsetLeft}px, ${N.offsetTop}px)`),oe.current&&d!=="success"&&(oe.current.style.width=`${c.offsetWidth}px`)});return a.observe(c),()=>a.disconnect()},[F,d]);const ye=s.useRef(d);s.useEffect(()=>{const c=ye.current;if(ye.current=d,d!==c){if(d==="verifying"&&B("Verifying code"),d==="success"&&B($),d!=="error"){S(!1);return}S(!0),B(typeof _=="string"?_:"That code didn't work"),qt()||Z.current?.animate([{transform:"none"},{transform:"translateX(-6px)"},{transform:"translateX(5px)"},{transform:"translateX(-3px)"},{transform:"translateX(2px)"},{transform:"none"}],{duration:420,easing:"ease-out"}),j&&(z(!0),se.current.push(window.setTimeout(()=>H(!0),700),window.setTimeout(()=>{H(!1),z(!1),q("",0,!1)},980)))}},[d]),s.useEffect(()=>()=>se.current.forEach(clearTimeout),[]),s.useEffect(()=>{if(P<=0){L&&g>0&&B("You can resend the code now");return}const c=window.setTimeout(()=>K(a=>a-1),1e3);return()=>clearTimeout(c)},[P]);const ke=()=>{L?.(),K(g),B("A new code is on its way")},xe=[];for(let c=0;c<n;c++){ce>0&&ce<n&&c===ce&&xe.push(e.jsx("span",{className:"ui-otp__sep"},"sep"));const a=x[c];xe.push(e.jsx("span",{ref:u=>{G.current[c]=u},className:"ui-otp__box","data-filled":a?"":void 0,style:{"--i":c},children:a&&e.jsx("span",{className:"ui-otp__char",style:{animationDelay:`${he.current[c]??0}ms`},children:a},de.current[c])},c))}return e.jsxs("div",{className:["ui-otp",r].filter(Boolean).join(" "),"data-status":d,"data-error":ue||void 0,"data-align":m,"data-disabled":E||void 0,children:[e.jsx("style",{href:"ui-otp-input",precedence:"default",children:Yt}),e.jsx("div",{className:"ui-otp__field",children:e.jsxs("div",{ref:Z,className:"ui-otp__slots",dir:"ltr","data-clearing":A||void 0,style:{"--n":n,"--sep-w":ce>0&&ce<n?"calc(var(--ui-otp-gap) + 10px)":"0px"},children:[xe,e.jsx("span",{ref:X,className:"ui-otp__ring","data-show":we||void 0,"aria-hidden":"true",children:e.jsx("span",{className:"ui-otp__caret","data-show":k&&!x[F]&&!Q||void 0})}),e.jsx("span",{ref:oe,className:"ui-otp__pill","aria-hidden":"true",children:e.jsxs("span",{ref:O,className:"ui-otp__pill-inner",children:[e.jsx("svg",{viewBox:"0 0 24 24",className:"ui-otp__check","aria-hidden":"true",children:e.jsx("path",{d:We.check,pathLength:1})}),e.jsx("span",{className:"ui-otp__pill-text",title:$,children:$})]})}),e.jsx("input",{ref:Y,className:"ui-otp__input",type:"text",value:x,inputMode:f?"numeric":"text",pattern:f?"[0-9]*":void 0,autoComplete:"one-time-code",autoCapitalize:f?"off":"characters",autoCorrect:"off",spellCheck:!1,enterKeyHint:"done","aria-label":`${o}, ${n} ${f?n===1?"digit":"digits":n===1?"character":"characters"}`,"aria-invalid":ue||void 0,"aria-describedby":ue?`${pe}-msg`:void 0,disabled:E,readOnly:te||W,onChange:c=>me(c.currentTarget),onPaste:fe,onKeyDown:ie,onFocus:()=>{p(!0),requestAnimationFrame(ae)},onBlur:()=>p(!1),onPointerUp:c=>re(c.clientX),onSelect:c=>{const a=c.currentTarget,u=F<x.length?[F,F+1]:[F,F];(a.selectionStart!==u[0]||a.selectionEnd!==u[1])&&ae()}})]})}),e.jsx("div",{className:"ui-otp__msg","data-show":ue||void 0,children:e.jsx("div",{className:"ui-otp__msg-inner",children:e.jsxs("p",{id:`${pe}-msg`,className:"ui-otp__msg-text",children:[e.jsx("svg",{viewBox:"0 0 24 24",className:"ui-otp__alert","aria-hidden":"true",children:e.jsx("path",{d:We.alert})}),e.jsx("span",{children:_})]})})}),L&&e.jsxs("div",{className:"ui-otp__resend","data-hidden":d==="success"||void 0,children:[e.jsx("span",{className:"ui-otp__resend-q",children:"Didn't get a code?"})," ",P>0?e.jsxs("span",{className:"ui-otp__swap ui-otp__wait",children:["Resend in"," ",e.jsx("span",{className:"ui-otp__time",children:Ut(P)})]},"wait"):e.jsx("button",{type:"button",className:"ui-otp__swap ui-otp__resend-btn",onClick:ke,disabled:E||te,children:"Resend code"},"go")]}),e.jsx("span",{className:"ui-otp__live","aria-live":"polite",children:le})]})}const Yt=`
/* Colors, size and motion as variables – override them on .ui-otp */
.ui-otp {
  --ui-otp-box: 48px;
  --ui-otp-gap: 8px;
  --ui-otp-bg: var(--aui-subtle, #fafafa);
  --ui-otp-card: var(--aui-surface, #ffffff);
  --ui-otp-line: var(--aui-border, #e4e4e7);
  --ui-otp-line-strong: var(--aui-border-strong, #cfcfd4);
  --ui-otp-ink: var(--aui-ink, #171717);
  --ui-otp-text: var(--aui-ink, #404040);
  --ui-otp-muted: var(--aui-muted, #8f8f8f);
  --ui-otp-faint: #c4c4c8;
  --ui-otp-halo: rgba(23, 23, 23, 0.07);
  --ui-otp-wait: #f2f2f3;
  --ui-otp-shine: rgba(255, 255, 255, 0.95);
  --ui-otp-danger: var(--aui-red, #f04438);
  --ui-otp-danger-line: color-mix(in srgb, var(--aui-red, #f04438) 60%, transparent);
  --ui-otp-danger-halo: color-mix(in srgb, var(--aui-red, #f04438) 12%, transparent);
  --ui-otp-success: var(--aui-success, #1e8a4f);
  --ui-otp-accent: var(--aui-blue, #4fb0fe);
  --ui-otp-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-otp-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  box-sizing: border-box;
  container-type: inline-size;
  display: grid;
  justify-self: stretch; /* it sizes the boxes from its own width, so it must never shrink to fit them */
  width: 100%;
  font-family: var(--aui-font, "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13.5px;
  line-height: 1.45;
  color: var(--ui-otp-text);
  -webkit-font-smoothing: antialiased;
}
.ui-otp *, .ui-otp *::before, .ui-otp *::after { box-sizing: border-box; }
.ui-otp[data-align="center"] { justify-items: center; text-align: center; }
.ui-otp[data-disabled] { opacity: 0.55; }

.ui-otp__field { display: flex; min-width: 0; }
.ui-otp[data-align="center"] .ui-otp__field { justify-content: center; }

/* The boxes scale down to fit their container (phones at 320px), up to --ui-otp-box */
.ui-otp__slots {
  --size: min(var(--ui-otp-box), calc((100cqi - (var(--n) - 1) * var(--ui-otp-gap) - var(--sep-w)) / var(--n)));
  position: relative;
  display: flex;
  align-items: center;
  gap: var(--ui-otp-gap);
}
.ui-otp__box {
  position: relative;
  display: grid;
  place-items: center;
  flex: none;
  width: var(--size);
  height: calc(var(--size) * 1.18);
  overflow: hidden;
  border-radius: calc(var(--size) * 0.24);
  background: var(--ui-otp-bg);
  box-shadow: inset 0 0 0 1px var(--ui-otp-line);
  font-size: calc(var(--size) * 0.46);
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  color: var(--ui-otp-ink);
  transition: box-shadow 220ms ease, background-color 220ms ease, transform 380ms var(--ui-otp-ease), opacity 260ms ease;
}
.ui-otp__box[data-filled] { background: var(--ui-otp-card); box-shadow: inset 0 0 0 1px var(--ui-otp-line-strong); }
.ui-otp__sep { flex: none; width: 10px; height: 2px; border-radius: 1px; background: var(--ui-otp-faint); transition: opacity 200ms ease; }

/* Digits pop in – a small lift out of a blur, no bounce */
.ui-otp__char { display: block; animation: ui-otp-pop 280ms var(--ui-otp-ease) both; }
.ui-otp__slots[data-clearing] .ui-otp__char { animation: ui-otp-out 240ms ease both; animation-delay: calc((var(--n) - var(--i)) * 22ms) !important; }

/* One ring glides from box to box; its caret blinks softly in an empty box */
.ui-otp__ring {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 1;
  display: grid;
  place-items: center;
  border-radius: calc(var(--size) * 0.24);
  box-shadow: inset 0 0 0 1.5px var(--ui-otp-ink), 0 0 0 4px var(--ui-otp-halo);
  opacity: 0;
  pointer-events: none;
  transition: transform 260ms var(--ui-otp-ease), width 260ms var(--ui-otp-ease), opacity 180ms ease, box-shadow 220ms ease;
}
.ui-otp__ring[data-show] { opacity: 1; }
.ui-otp__caret { width: 1.5px; height: 40%; border-radius: 1px; background: var(--ui-otp-ink); opacity: 0; }
.ui-otp__caret[data-show] { animation: ui-otp-blink 1.1s ease-in-out infinite; }

/* The real input lies over the boxes, invisible – it takes taps, keys, paste and SMS autofill */
.ui-otp__input {
  position: absolute;
  inset: 0;
  z-index: 2;
  width: 100%;
  height: 100%;
  margin: 0;
  padding: 0;
  border: 0;
  outline: none;
  background: transparent;
  color: transparent;
  -webkit-text-fill-color: transparent;
  caret-color: transparent;
  font-size: 16px; /* iOS doesn't zoom into inputs of 16px and up */
  letter-spacing: -1em;
  cursor: text;
  appearance: none;
}
.ui-otp__input::selection { background: transparent; }
.ui-otp__input:-webkit-autofill { -webkit-box-shadow: 0 0 0 100px transparent inset; transition: background-color 9999s; }
.ui-otp__input[readonly], .ui-otp__input:disabled { cursor: default; }

/* Verifying: a soft light passes over the boxes, one after another */
.ui-otp__box::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(100deg, transparent 20%, var(--ui-otp-shine) 50%, transparent 80%);
  transform: translateX(-120%);
  opacity: 0;
  pointer-events: none;
}
.ui-otp[data-status="verifying"] .ui-otp__box::after { opacity: 1; animation: ui-otp-shimmer 1.3s ease-in-out infinite; animation-delay: calc(var(--i) * 70ms); }
.ui-otp[data-status="verifying"] .ui-otp__box { background: var(--ui-otp-wait); box-shadow: inset 0 0 0 1px var(--ui-otp-line); color: var(--ui-otp-text); }

/* Error: only the borders turn red */
.ui-otp[data-error] .ui-otp__box { box-shadow: inset 0 0 0 1px var(--ui-otp-danger-line); }
.ui-otp[data-error] .ui-otp__ring { box-shadow: inset 0 0 0 1.5px var(--ui-otp-danger), 0 0 0 4px var(--ui-otp-danger-halo); }
.ui-otp[data-error] .ui-otp__caret { background: var(--ui-otp-danger); }

/* Success: the boxes slide together and fade while one frame morphs into the "Verified" pill */
.ui-otp__pill {
  position: absolute;
  top: 50%;
  left: 50%;
  z-index: 1;
  display: grid;
  place-items: center;
  height: calc(var(--size) * 1.18);
  overflow: hidden;
  border-radius: calc(var(--size) * 0.24);
  background: var(--ui-otp-card);
  box-shadow: inset 0 0 0 1px var(--ui-otp-line-strong);
  opacity: 0;
  transform: translate(-50%, -50%);
  pointer-events: none;
  transition: width 300ms var(--ui-otp-ease), height 300ms var(--ui-otp-ease), border-radius 300ms var(--ui-otp-ease), opacity 160ms ease 140ms;
}
.ui-otp__pill-inner {
  display: inline-flex;
  max-width: 100cqi; /* a long label shortens instead of leaving the field */
  align-items: center;
  gap: 6px;
  padding: 0 15px 0 12px;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  white-space: nowrap;
  color: var(--ui-otp-ink);
  opacity: 0;
  transition: opacity 160ms ease;
}
.ui-otp__pill-text { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.ui-otp__check { flex: none; width: 17px; height: 17px; fill: none; stroke: var(--ui-otp-success); stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; }
.ui-otp__check path { stroke-dasharray: 1; stroke-dashoffset: 1; transition: stroke-dashoffset 120ms ease; }
.ui-otp[data-status="success"] .ui-otp__box {
  transform: translateX(calc(((var(--n) - 1) / 2 - var(--i)) * (var(--size) + var(--ui-otp-gap)))) scale(0.7);
  opacity: 0;
  transition: transform 340ms var(--ui-otp-ease), opacity 220ms ease 120ms;
}
.ui-otp[data-status="success"] .ui-otp__sep { opacity: 0; }
/* The pill settles at a compact height, not the height of the boxes */
.ui-otp[data-status="success"] .ui-otp__pill {
  height: 36px;
  border-radius: 999px;
  opacity: 1;
  transition: width 460ms var(--ui-otp-ease) 220ms, height 460ms var(--ui-otp-ease) 220ms, border-radius 460ms var(--ui-otp-ease) 220ms, opacity 160ms ease 120ms;
}
.ui-otp[data-status="success"] .ui-otp__pill-inner { opacity: 1; transition: opacity 240ms ease 460ms; }
.ui-otp[data-status="success"] .ui-otp__check path { stroke-dashoffset: 0; transition: stroke-dashoffset 380ms var(--ui-otp-ease) 560ms; }

/* The error message grows in below, then folds away */
.ui-otp__msg { display: grid; grid-template-rows: 0fr; width: 100%; transition: grid-template-rows 300ms var(--ui-otp-ease); }
.ui-otp__msg[data-show] { grid-template-rows: 1fr; }
.ui-otp__msg-inner { min-height: 0; overflow: hidden; }
.ui-otp__msg-text {
  margin: 0;
  overflow-wrap: anywhere;
  padding-top: 10px;
  font-size: 13px;
  text-wrap: balance;
  color: var(--ui-otp-text);
  opacity: 0;
  transform: translateY(-4px);
  transition: opacity 200ms ease, transform 300ms var(--ui-otp-ease);
}
.ui-otp__msg[data-show] .ui-otp__msg-text { opacity: 1; transform: none; transition-delay: 60ms; }
/* The icon sits inline, so a wrapped message stays centered with it */
.ui-otp__alert { display: inline-block; width: 15px; height: 15px; margin-right: 6px; vertical-align: -3px; fill: none; stroke: var(--ui-otp-danger); stroke-width: 2; stroke-linecap: round; }

/* Resend: a countdown that turns into a button */
.ui-otp__resend { margin-top: 14px; font-size: 13px; font-variant-numeric: tabular-nums; color: var(--ui-otp-muted); transition: opacity 220ms ease; }
.ui-otp__resend[data-hidden] { opacity: 0; visibility: hidden; transition: opacity 220ms ease, visibility 0s 220ms; }
.ui-otp__swap { display: inline-block; animation: ui-otp-in 260ms var(--ui-otp-ease) both; }
.ui-otp__wait { color: var(--ui-otp-text); }
.ui-otp__time { display: inline-block; min-width: 3.4ch; text-align: left; }
.ui-otp__resend-btn {
  position: relative;
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  font: inherit;
  font-weight: 500;
  border-radius: 4px;
  color: var(--ui-otp-accent);
  cursor: pointer;
}
.ui-otp__resend-btn::before { content: ""; position: absolute; inset: -6px -8px; border-radius: 8px; }
.ui-otp__resend-btn:hover { text-decoration: underline; text-underline-offset: 3px; }
.ui-otp__resend-btn:focus-visible { outline: 2px solid var(--ui-otp-focus); outline-offset: 2px; }
.ui-otp__resend-btn:disabled { color: var(--ui-otp-muted); cursor: default; text-decoration: none; }
.ui-otp__live { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

@keyframes ui-otp-pop { from { opacity: 0; transform: translateY(4px) scale(0.7); filter: blur(3px); } to { opacity: 1; transform: none; filter: none; } }
@keyframes ui-otp-out { to { opacity: 0; transform: translateY(-4px) scale(0.8); filter: blur(2px); } }
@keyframes ui-otp-blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
@keyframes ui-otp-shimmer { 0% { transform: translateX(-120%); } 55%, 100% { transform: translateX(120%); } }
@keyframes ui-otp-in { from { opacity: 0; transform: translateY(3px); filter: blur(2px); } to { opacity: 1; transform: none; filter: none; } }

/* Narrow containers (phones): tighter gaps, the question before "Resend" drops first */
@container (max-width: 360px) {
  .ui-otp__slots { --ui-otp-gap: 6px; }
  .ui-otp__sep { width: 8px; }
}
@container (max-width: 250px) {
  .ui-otp__resend-q { display: none; }
}
/* Touch screens: a bigger target for Resend */
@media (hover: none) and (pointer: coarse) {
  .ui-otp__resend-btn::before { inset: -11px -12px; }
}
@media (prefers-reduced-motion: reduce) {
  .ui-otp *, .ui-otp *::before, .ui-otp *::after { animation: none !important; transition: none !important; }
  .ui-otp__caret[data-show] { opacity: 1; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-otp {
  --ui-otp-bg: var(--aui-subtle, #1d1d20);
  --ui-otp-card: var(--aui-surface, #19191b);
  --ui-otp-line: var(--aui-border, #2a2a2e);
  --ui-otp-line-strong: var(--aui-border-strong, #3a3a40);
  --ui-otp-ink: var(--aui-ink, #ededed);
  --ui-otp-text: var(--aui-ink, #c8c8cc);
  --ui-otp-muted: var(--aui-muted, #8b8b92);
  --ui-otp-faint: #4a4a50;
  --ui-otp-halo: rgba(255, 255, 255, 0.08);
  --ui-otp-wait: #1d1d20;
  --ui-otp-shine: rgba(255, 255, 255, 0.07);
  --ui-otp-danger: var(--aui-red, #ff6b5f);
  --ui-otp-danger-line: color-mix(in srgb, var(--aui-red, #ff6b5f) 55%, transparent);
  --ui-otp-danger-halo: color-mix(in srgb, var(--aui-red, #ff6b5f) 14%, transparent);
  --ui-otp-success: var(--aui-green, #5fc88a);
  --ui-otp-accent: var(--aui-blue, #4fb0fe);
  --ui-otp-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;ne("d",Object.freeze(Object.defineProperty({__proto__:null,OtpInput:Kt},Symbol.toStringTag,{value:"Module"})));const ve=new Intl.NumberFormat("en-US");function Zt({page:t,onPageChange:i,total:f,pageSize:M=20,pageCount:v,pageSizes:I,onPageSizeChange:y,siblings:d=1,compact:_=!1,disabled:j=!1,className:$,"aria-label":L="Pagination",ref:h,...m}){const E=s.useId(),l=Math.max(1,Math.floor(M)||1),o=f!=null&&Number.isFinite(f)?Math.max(0,Math.floor(f)):null,r=Math.max(1,o!=null?Math.ceil(o/l):Math.floor(v??1)||1),n=Math.min(r,Math.max(1,Math.floor(t)||1)),g=Math.max(0,Math.floor(d)||0),w=s.useRef(null),[b,T]=s.useState(!1),x=s.useRef(0),R=`${r}|${g}|${_}`,[U,k]=s.useState(R);U!==R&&(k(R),T(!1)),s.useLayoutEffect(()=>{const z=w.current;!z||b||_||z.scrollWidth>z.clientWidth+1&&(x.current=z.clientWidth,T(!0))}),s.useEffect(()=>{const z=w.current;if(!z||typeof ResizeObserver>"u")return;const P=new ResizeObserver(()=>{z.clientWidth>x.current+1&&T(!1)});return P.observe(z),()=>P.disconnect()},[]);const p=s.useRef(!1);s.useLayoutEffect(()=>{p.current&&(p.current=!1,w.current?.querySelector(`[data-page="${n}"]`)?.focus({preventScroll:!0}))},[n]);const C=(z,P=!1)=>{if(j)return;const K=Math.min(r,Math.max(1,z));K!==n&&(p.current=P&&!!w.current?.contains(document.activeElement),i(K))},S=o===0?0:(n-1)*l+1,A=o==null?0:Math.min(n*l,o),H=!_&&!b,W=I?.length?[...new Set([...I,l])].filter(z=>z>0).sort((z,P)=>z-P):null;return e.jsxs("nav",{...m,ref:z=>{w.current=z,typeof h=="function"?h(z):h&&(h.current=z)},"aria-label":L,className:["ui-pgnc",$].filter(Boolean).join(" "),"data-disabled":j||void 0,style:{...m.style,"--ui-pgnc-digits":ve.format(r).length},children:[e.jsx("style",{href:"ui-pagination-clean",precedence:"default",children:Jt}),e.jsxs("div",{className:"ui-pgnc__info",children:[W&&e.jsxs("label",{className:"ui-pgnc__size",children:[e.jsx("span",{className:"ui-pgnc__size-label",children:"Rows per page"}),e.jsxs("span",{className:"ui-pgnc__select",children:[e.jsx("select",{id:`${E}-size`,value:l,disabled:j,onChange:z=>{const P=Number(z.target.value);y?.(P);const K=Math.floor((n-1)*l/P)+1;K!==n&&i(K)},children:W.map(z=>e.jsx("option",{value:z,children:ve.format(z)},z))}),e.jsx(Qt,{})]})]}),e.jsx("span",{className:"ui-pgnc__range","aria-live":"polite","aria-atomic":"true",children:o!=null?o===0?"0 of 0":e.jsxs(e.Fragment,{children:[ve.format(S),"–",ve.format(A)," ",e.jsx("span",{className:"ui-pgnc__of",children:"of"})," ",ve.format(o)]}):e.jsxs(e.Fragment,{children:["Page ",ve.format(n)," ",e.jsx("span",{className:"ui-pgnc__of",children:"of"})," ",ve.format(r)]})})]}),e.jsxs("ul",{className:"ui-pgnc__pages",children:[e.jsx("li",{children:e.jsx("button",{type:"button",className:"ui-pgnc__step","aria-label":"Previous page","aria-disabled":j||n<=1||void 0,onClick:()=>C(n-1),children:e.jsx(Ue,{dir:"left"})})}),H&&Gt(n,r,g).map((z,P)=>z===0?e.jsx("li",{className:"ui-pgnc__gap","aria-hidden":"true",children:"…"},P):e.jsx("li",{children:e.jsx("button",{type:"button",className:"ui-pgnc__num","data-page":z,"aria-label":`Page ${ve.format(z)}`,"aria-current":z===n?"page":void 0,"aria-disabled":j||void 0,onClick:()=>C(z,!0),children:ve.format(z)})},P)),e.jsx("li",{children:e.jsx("button",{type:"button",className:"ui-pgnc__step","aria-label":"Next page","aria-disabled":j||n>=r||void 0,onClick:()=>C(n+1),children:e.jsx(Ue,{dir:"right"})})})]})]})}function Gt(t,i,f){const M=2*f+5,v=(I,y)=>Array.from({length:y-I+1},(d,_)=>I+_);return i<=M?v(1,i):t-f<=3?[...v(1,M-2),0,i]:t+f>=i-2?[1,0,...v(i-(M-3),i)]:[1,0,...v(t-f,t+f),0,i]}function Ue({dir:t}){return e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",focusable:"false","aria-hidden":"true",children:e.jsx("path",{d:t==="left"?"M15 6s-6 4.42-6 6 6 6 6 6":"M9 6s6 4.42 6 6-6 6-6 6"})})}function Qt(){return e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",focusable:"false","aria-hidden":"true",children:e.jsx("path",{d:"M18 9s-4.42 6-6 6-6-6-6-6"})})}const Jt=`
/* Colors as variables – override them on .ui-pgnc (see Theming in the docs) */
.ui-pgnc {
  --ui-pgnc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-pgnc-text: rgba(0, 0, 0, 0.61);
  --ui-pgnc-muted: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-pgnc-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.27));
  --ui-pgnc-wash: rgba(0, 0, 0, 0.04);
  --ui-pgnc-active: var(--aui-subtle, rgba(0, 0, 0, 0.06));
  --ui-pgnc-surface: var(--aui-surface, #ffffff);
  --ui-pgnc-shadow: 0 0 0 0.5px var(--aui-border, rgba(0, 0, 0, 0.06)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-pgnc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.1)), 0 2px 6px -1px rgba(0, 0, 0, 0.08), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-pgnc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-pgnc-radius: var(--aui-radius, 6px);
  --ui-pgnc-h: 28px;

  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 16px;
  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  font-variant-numeric: tabular-nums;
  color: var(--ui-pgnc-muted);
  white-space: nowrap;
  -webkit-font-smoothing: antialiased;
}
.ui-pgnc *, .ui-pgnc *::before, .ui-pgnc *::after { box-sizing: border-box; }
.ui-pgnc svg { display: block; flex: none; }

.ui-pgnc__info { display: flex; align-items: center; gap: 16px; min-width: 0; }
.ui-pgnc__range { color: var(--ui-pgnc-text); }
.ui-pgnc__of { color: var(--ui-pgnc-muted); }

/* Rows per page: a quiet label and a small white field – the browser's own list opens from it */
.ui-pgnc__size { display: inline-flex; align-items: center; gap: 8px; cursor: default; }
.ui-pgnc__select { position: relative; display: inline-flex; align-items: center; }
.ui-pgnc__select > select {
  appearance: none;
  height: var(--ui-pgnc-h);
  margin: 0;
  padding: 0 26px 0 10px;
  border: 0;
  border-radius: var(--ui-pgnc-radius);
  background: var(--ui-pgnc-surface);
  box-shadow: var(--ui-pgnc-shadow);
  font: inherit;
  font-weight: 500;
  color: var(--ui-pgnc-ink);
  cursor: pointer;
  transition: box-shadow 140ms ease;
}
.ui-pgnc__select > select:hover:not(:disabled) { box-shadow: var(--ui-pgnc-shadow-hover); }
.ui-pgnc__select > svg { position: absolute; right: 8px; width: 12px; height: 12px; color: var(--ui-pgnc-muted); pointer-events: none; }
.ui-pgnc__select > select:dir(rtl) { padding: 0 10px 0 26px; }
.ui-pgnc__select > select:dir(rtl) + svg { right: auto; left: 8px; }

/* The arrows and the numbers: one row, every number as wide as the longest */
.ui-pgnc__pages { display: flex; align-items: center; gap: 2px; margin: 0 0 0 auto; padding: 0; list-style: none; }
.ui-pgnc__pages > li { display: flex; }
.ui-pgnc__num,
.ui-pgnc__step {
  position: relative;
  display: inline-grid;
  place-items: center;
  height: var(--ui-pgnc-h);
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: var(--ui-pgnc-radius);
  background: none;
  font: inherit;
  color: var(--ui-pgnc-text);
  cursor: pointer;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 120ms ease, color 120ms ease;
}
.ui-pgnc__num { min-width: max(var(--ui-pgnc-h), calc(var(--ui-pgnc-digits, 1) * 1ch + 14px)); padding: 0 7px; }
.ui-pgnc__step { width: var(--ui-pgnc-h); color: var(--ui-pgnc-muted); }
.ui-pgnc__step > svg { width: 14px; height: 14px; }
.ui-pgnc__step > svg:dir(rtl) { transform: scaleX(-1); }
.ui-pgnc__num:hover:not([aria-disabled]),
.ui-pgnc__step:hover:not([aria-disabled]) { background: var(--ui-pgnc-wash); color: var(--ui-pgnc-ink); }
/* The page you're on: a gray fill, like an active tab */
.ui-pgnc__num[aria-current="page"],
.ui-pgnc__num[aria-current="page"]:hover { background: var(--ui-pgnc-active); color: var(--ui-pgnc-ink); font-weight: 500; cursor: default; }
.ui-pgnc__step[aria-disabled] { opacity: 0.4; cursor: default; }
.ui-pgnc__num:focus-visible,
.ui-pgnc__step:focus-visible,
.ui-pgnc__select > select:focus-visible { outline: 2px solid var(--ui-pgnc-focus); outline-offset: 2px; }
.ui-pgnc__select > select:focus:not(:focus-visible) { outline: none; }
.ui-pgnc__gap { display: grid; place-items: center; min-width: 20px; height: var(--ui-pgnc-h); color: var(--ui-pgnc-faint); user-select: none; }

/* While rows load: everything stays, nothing can be pressed */
.ui-pgnc[data-disabled] .ui-pgnc__pages,
.ui-pgnc[data-disabled] .ui-pgnc__size { opacity: 0.5; }
.ui-pgnc[data-disabled] button { cursor: default; }
.ui-pgnc[data-disabled] .ui-pgnc__num[aria-current="page"] { background: var(--ui-pgnc-active); }

/* Touch screens: every number and arrow a finger can hit */
@media (pointer: coarse) {
  .ui-pgnc { --ui-pgnc-h: 36px; font-size: 15px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-pgnc__num, .ui-pgnc__step, .ui-pgnc__select > select { transition-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-pgnc {
  --ui-pgnc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-pgnc-text: rgba(255, 255, 255, 0.62);
  --ui-pgnc-muted: var(--aui-muted, rgba(255, 255, 255, 0.45));
  --ui-pgnc-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.28));
  --ui-pgnc-wash: rgba(255, 255, 255, 0.06);
  --ui-pgnc-active: var(--aui-subtle, rgba(255, 255, 255, 0.09));
  --ui-pgnc-surface: var(--aui-surface, #1b1b1e);
  --ui-pgnc-shadow: 0 0 0 0.5px var(--aui-border, rgba(255, 255, 255, 0.1)), 0 1px 2px rgba(0, 0, 0, 0.4);
  --ui-pgnc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.16)), 0 2px 6px rgba(0, 0, 0, 0.4);
  --ui-pgnc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  color-scheme: dark;
}
`;ne("p",Object.freeze(Object.defineProperty({__proto__:null,Pagination:Zt},Symbol.toStringTag,{value:"Module"})));const _e=new Intl.NumberFormat("en-US");function ei({page:t,onPageChange:i,total:f,pageSize:M=20,pageCount:v,pageSizes:I,onPageSizeChange:y,siblings:d=1,compact:_=!1,disabled:j=!1,className:$,"aria-label":L="Pagination",ref:h,...m}){const E=s.useId(),l=Math.max(1,Math.floor(M)||1),o=f!=null&&Number.isFinite(f)?Math.max(0,Math.floor(f)):null,r=Math.max(1,o!=null?Math.ceil(o/l):Math.floor(v??1)||1),n=Math.min(r,Math.max(1,Math.floor(t)||1)),g=Math.max(0,Math.floor(d)||0),w=s.useRef(null),[b,T]=s.useState(!1),x=s.useRef(0),R=`${r}|${g}|${_}`,[U,k]=s.useState(R);U!==R&&(k(R),T(!1)),s.useLayoutEffect(()=>{const z=w.current;!z||b||_||z.scrollWidth>z.clientWidth+1&&(x.current=z.clientWidth,T(!0))}),s.useEffect(()=>{const z=w.current;if(!z||typeof ResizeObserver>"u")return;const P=new ResizeObserver(()=>{z.clientWidth>x.current+1&&T(!1)});return P.observe(z),()=>P.disconnect()},[]);const p=s.useRef(!1);s.useLayoutEffect(()=>{p.current&&(p.current=!1,w.current?.querySelector(`[data-page="${n}"]`)?.focus({preventScroll:!0}))},[n]);const C=(z,P=!1)=>{if(j)return;const K=Math.min(r,Math.max(1,z));K!==n&&(p.current=P&&!!w.current?.contains(document.activeElement),i(K))},S=o===0?0:(n-1)*l+1,A=o==null?0:Math.min(n*l,o),H=!_&&!b,W=I?.length?[...new Set([...I,l])].filter(z=>z>0).sort((z,P)=>z-P):null;return e.jsxs("nav",{...m,ref:z=>{w.current=z,typeof h=="function"?h(z):h&&(h.current=z)},"aria-label":L,className:["ui-pgn",$].filter(Boolean).join(" "),"data-disabled":j||void 0,style:{...m.style,"--ui-pgn-digits":_e.format(r).length},children:[e.jsx("style",{href:"ui-pagination",precedence:"default",children:ai}),e.jsxs("div",{className:"ui-pgn__info",children:[W&&e.jsxs("label",{className:"ui-pgn__size",children:[e.jsx("span",{className:"ui-pgn__size-label",children:"Rows per page"}),e.jsxs("span",{className:"ui-pgn__select",children:[e.jsx("select",{id:`${E}-size`,value:l,disabled:j,onChange:z=>{const P=Number(z.target.value);y?.(P);const K=Math.floor((n-1)*l/P)+1;K!==n&&i(K)},children:W.map(z=>e.jsx("option",{value:z,children:_e.format(z)},z))}),e.jsx(ii,{})]})]}),e.jsx("span",{className:"ui-pgn__range","aria-live":"polite","aria-atomic":"true",children:o!=null?o===0?"0 of 0":e.jsxs(e.Fragment,{children:[_e.format(S),"–",_e.format(A)," ",e.jsx("span",{className:"ui-pgn__of",children:"of"})," ",_e.format(o)]}):e.jsxs(e.Fragment,{children:["Page ",_e.format(n)," ",e.jsx("span",{className:"ui-pgn__of",children:"of"})," ",_e.format(r)]})})]}),e.jsxs("ul",{className:"ui-pgn__pages",children:[e.jsx("li",{children:e.jsx("button",{type:"button",className:"ui-pgn__step","aria-label":"Previous page","aria-disabled":j||n<=1||void 0,onClick:()=>C(n-1),children:e.jsx(Ve,{dir:"left"})})}),H&&ti(n,r,g).map((z,P)=>z===0?e.jsx("li",{className:"ui-pgn__gap","aria-hidden":"true",children:"…"},P):e.jsx("li",{children:e.jsx("button",{type:"button",className:"ui-pgn__num","data-page":z,"aria-label":`Page ${_e.format(z)}`,"aria-current":z===n?"page":void 0,"aria-disabled":j||void 0,onClick:()=>C(z,!0),children:_e.format(z)})},P)),e.jsx("li",{children:e.jsx("button",{type:"button",className:"ui-pgn__step","aria-label":"Next page","aria-disabled":j||n>=r||void 0,onClick:()=>C(n+1),children:e.jsx(Ve,{dir:"right"})})})]})]})}function ti(t,i,f){const M=2*f+5,v=(I,y)=>Array.from({length:y-I+1},(d,_)=>I+_);return i<=M?v(1,i):t-f<=3?[...v(1,M-2),0,i]:t+f>=i-2?[1,0,...v(i-(M-3),i)]:[1,0,...v(t-f,t+f),0,i]}function Ve({dir:t}){return e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",focusable:"false","aria-hidden":"true",children:e.jsx("path",{d:t==="left"?"M15 6s-6 4.42-6 6 6 6 6 6":"M9 6s6 4.42 6 6-6 6-6 6"})})}function ii(){return e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",focusable:"false","aria-hidden":"true",children:e.jsx("path",{d:"M18 9s-4.42 6-6 6-6-6-6-6"})})}const ai=`
/* Colors as variables – override them on .ui-pgn (see Theming in the docs) */
.ui-pgn {
  --ui-pgn-ink: var(--aui-ink, #171717);
  --ui-pgn-text: #404040;
  --ui-pgn-muted: var(--aui-muted, #737373);
  --ui-pgn-faint: var(--aui-placeholder, #a3a3a3);
  --ui-pgn-wash: #f0f0f0;
  --ui-pgn-active: var(--aui-subtle, #ebebeb);
  --ui-pgn-surface: var(--aui-surface, #ffffff);
  --ui-pgn-surface-hover: #fafafa;
  --ui-pgn-line: var(--aui-border, #e5e5e5);
  --ui-pgn-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);
  --ui-pgn-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-pgn-radius: calc(var(--aui-radius, 12px) - 2px);
  --ui-pgn-h: 32px;

  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 16px;
  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13.5px;
  line-height: 20px;
  font-weight: 400;
  font-variant-numeric: tabular-nums;
  color: var(--ui-pgn-muted);
  white-space: nowrap;
  -webkit-font-smoothing: antialiased;
}
.ui-pgn *, .ui-pgn *::before, .ui-pgn *::after { box-sizing: border-box; }
.ui-pgn svg { display: block; flex: none; }

.ui-pgn__info { display: flex; align-items: center; gap: 16px; min-width: 0; }
.ui-pgn__range { color: var(--ui-pgn-text); }
.ui-pgn__of { color: var(--ui-pgn-muted); }

/* Rows per page: a quiet label and a small white field – the browser's own list opens from it */
.ui-pgn__size { display: inline-flex; align-items: center; gap: 8px; cursor: default; }
.ui-pgn__select { position: relative; display: inline-flex; align-items: center; }
.ui-pgn__select > select {
  appearance: none;
  height: var(--ui-pgn-h);
  margin: 0;
  padding: 0 28px 0 11px;
  border: 1px solid var(--ui-pgn-line);
  border-radius: var(--ui-pgn-radius);
  background: var(--ui-pgn-surface);
  box-shadow: var(--ui-pgn-shadow);
  font: inherit;
  font-weight: 500;
  color: var(--ui-pgn-ink);
  cursor: pointer;
  transition: background-color 140ms ease;
}
.ui-pgn__select > select:hover:not(:disabled) { background: var(--ui-pgn-surface-hover); }
.ui-pgn__select > svg { position: absolute; right: 9px; width: 14px; height: 14px; color: var(--ui-pgn-muted); pointer-events: none; }
.ui-pgn__select > select:dir(rtl) { padding: 0 11px 0 28px; }
.ui-pgn__select > select:dir(rtl) + svg { right: auto; left: 9px; }

/* The arrows and the numbers: one row, every number as wide as the longest */
.ui-pgn__pages { display: flex; align-items: center; gap: 4px; margin: 0 0 0 auto; padding: 0; list-style: none; }
.ui-pgn__pages > li { display: flex; }
.ui-pgn__num,
.ui-pgn__step {
  position: relative;
  display: inline-grid;
  place-items: center;
  height: var(--ui-pgn-h);
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: var(--ui-pgn-radius);
  background: none;
  font: inherit;
  color: var(--ui-pgn-text);
  cursor: pointer;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 120ms ease, color 120ms ease;
}
.ui-pgn__num { min-width: max(var(--ui-pgn-h), calc(var(--ui-pgn-digits, 1) * 1ch + 16px)); padding: 0 8px; }
.ui-pgn__step { width: var(--ui-pgn-h); border: 1px solid var(--ui-pgn-line); background: var(--ui-pgn-surface); box-shadow: var(--ui-pgn-shadow); color: var(--ui-pgn-muted); }
.ui-pgn__step > svg { width: 16px; height: 16px; }
.ui-pgn__step > svg:dir(rtl) { transform: scaleX(-1); }
.ui-pgn__num:hover:not([aria-disabled]) { background: var(--ui-pgn-wash); color: var(--ui-pgn-ink); }
.ui-pgn__step:hover:not([aria-disabled]) { background: var(--ui-pgn-surface-hover); color: var(--ui-pgn-ink); }
/* The page you're on: a gray fill, like an active tab */
.ui-pgn__num[aria-current="page"],
.ui-pgn__num[aria-current="page"]:hover { background: var(--ui-pgn-active); color: var(--ui-pgn-ink); font-weight: 500; cursor: default; }
.ui-pgn__step[aria-disabled] { opacity: 0.45; box-shadow: none; cursor: default; }
.ui-pgn__num:focus-visible,
.ui-pgn__step:focus-visible,
.ui-pgn__select > select:focus-visible { outline: 2px solid var(--ui-pgn-focus); outline-offset: 2px; }
.ui-pgn__select > select:focus:not(:focus-visible) { outline: none; }
.ui-pgn__gap { display: grid; place-items: center; min-width: 20px; height: var(--ui-pgn-h); color: var(--ui-pgn-faint); user-select: none; }

/* While rows load: everything stays, nothing can be pressed */
.ui-pgn[data-disabled] .ui-pgn__pages,
.ui-pgn[data-disabled] .ui-pgn__size { opacity: 0.5; }
.ui-pgn[data-disabled] button { cursor: default; }
.ui-pgn[data-disabled] .ui-pgn__num[aria-current="page"] { background: var(--ui-pgn-active); }

/* Touch screens: every number and arrow a finger can hit */
@media (pointer: coarse) {
  .ui-pgn { --ui-pgn-h: 40px; font-size: 15px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-pgn__num, .ui-pgn__step, .ui-pgn__select > select { transition-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-pgn {
  --ui-pgn-ink: var(--aui-ink, #ededed);
  --ui-pgn-text: #d4d4d8;
  --ui-pgn-muted: var(--aui-muted, #8f8f8f);
  --ui-pgn-faint: var(--aui-placeholder, #5c5c63);
  --ui-pgn-wash: rgba(255, 255, 255, 0.06);
  --ui-pgn-active: var(--aui-subtle, rgba(255, 255, 255, 0.1));
  --ui-pgn-surface: var(--aui-surface, #232326);
  --ui-pgn-surface-hover: #2a2a2d;
  --ui-pgn-line: var(--aui-border, rgba(255, 255, 255, 0.1));
  --ui-pgn-shadow: 0 1px 2px rgba(0, 0, 0, 0.4);
  --ui-pgn-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  color-scheme: dark;
}
`;ne("e",Object.freeze(Object.defineProperty({__proto__:null,Pagination:ei},Symbol.toStringTag,{value:"Module"})));function ri({open:t,onClose:i,children:f,side:M="bottom",align:v="start",offset:I=6,anchor:y,title:d,description:_,width:j,focusOnOpen:$=!0,unstyled:L,className:h,style:m,role:E="dialog",ref:l,...o}){const r=s.useId(),n=`${r}-title`,g=`${r}-desc`,w=s.useRef(null),b=s.useRef(i);b.current=i;const T=s.useRef(!t);t||(T.current=!0);const x=()=>y?.current??w.current?.parentElement??null,R=k=>!!k&&(!!w.current?.contains(k)||!!x()?.contains(k));if(s.useLayoutEffect(()=>{const k=w.current;if(!t||!k)return;si(k);const p=()=>{const S=x();S&&ui(k,S.getBoundingClientRect(),M,v,I)};p(),window.addEventListener("resize",p),window.addEventListener("scroll",p,!0);const C=typeof ResizeObserver>"u"?null:new ResizeObserver(p);return C?.observe(k),()=>{window.removeEventListener("resize",p),window.removeEventListener("scroll",p,!0),C?.disconnect(),ci(k)}},[t,M,v,I]),s.useEffect(()=>{const k=w.current;if(!t||!k)return;$&&T.current&&!k.contains(document.activeElement)&&(ni(k)??k).focus({preventScroll:!0});const p=Xe(x(),k);let C=k.contains(document.activeElement);const S=()=>C=!0,A=H=>C=!!H.relatedTarget&&k.contains(H.relatedTarget);return k.addEventListener("focusin",S),k.addEventListener("focusout",A),()=>{k.removeEventListener("focusin",S),k.removeEventListener("focusout",A),C&&oi(p)}},[t]),s.useEffect(()=>{if(!t)return;const k=S=>{R(S.target)||b.current()},p=S=>{if(S.key!=="Escape"||S.defaultPrevented)return;const A=S.target?.closest?.("[popover]");if(A&&A!==w.current&&w.current?.contains(A))return;S.preventDefault(),S.stopPropagation();const H=R(document.activeElement),W=Xe(x(),w.current);b.current(),H&&W?.focus({preventScroll:!0})},C=S=>{const A=S.relatedTarget;R(S.target)&&A&&!R(A)&&b.current()};return document.addEventListener("pointerdown",k,!0),window.addEventListener("keydown",p,!0),document.addEventListener("focusout",C),()=>{document.removeEventListener("pointerdown",k,!0),window.removeEventListener("keydown",p,!0),document.removeEventListener("focusout",C)}},[t]),!t)return null;const U=Ne(d)||Ne(_);return e.jsxs("div",{...o,ref:k=>{w.current=k,typeof l=="function"?l(k):l&&(l.current=k)},className:["ui-popc",h].filter(Boolean).join(" "),"data-unstyled":L||void 0,role:E,"aria-labelledby":Ne(d)?n:o["aria-labelledby"],"aria-describedby":Ne(_)?g:o["aria-describedby"],tabIndex:-1,popover:"manual","data-side":M,"data-align":v,style:j!=null?{...m,width:j,maxWidth:"calc(100vw - 16px)"}:m,children:[e.jsx("style",{href:"ui-popover-clean",precedence:"default",children:li}),U&&e.jsxs("div",{className:"ui-popc__head",children:[Ne(d)&&e.jsx("p",{className:"ui-popc__title",id:n,children:d}),Ne(_)&&e.jsx("p",{className:"ui-popc__desc",id:g,children:_})]}),f]})}const Ne=t=>t!=null&&typeof t!="boolean"&&t!=="",ni=t=>[...t.querySelectorAll("input, textarea, select, button, [href], [tabindex]")].find(i=>i.tabIndex>=0&&!i.disabled&&i.getClientRects().length>0);function Xe(t,i){if(!t)return null;if(t.matches("button, [href], input, [tabindex]"))return t;for(const f of t.querySelectorAll("button, [href], input, [tabindex]"))if(!i?.contains(f))return f;return null}const oi=t=>window.setTimeout(()=>{const i=document.activeElement;t?.isConnected&&(!i||i===document.body)&&t.focus({preventScroll:!0})});function si(t){"showPopover"in t&&!t.matches(":popover-open")&&t.showPopover()}function ci(t){"hidePopover"in t&&t.isConnected&&t.matches(":popover-open")&&t.hidePopover()}function ui(t,i,f,M,v){const y=document.documentElement.clientWidth||window.innerWidth,d=window.innerHeight;t.style.maxHeight="";const _=t.offsetWidth,j=t.offsetHeight,$={bottom:d-i.bottom-v-8,top:i.top-v-8,right:y-i.right-v-8,left:i.left-v-8},L={top:"bottom",bottom:"top",left:"right",right:"left"};let h=f,m=M;$[h]<(h==="top"||h==="bottom"?j:_)&&$[L[h]]>$[h]&&(h=L[h]),(h==="left"||h==="right")&&$[h]<_&&(h=$.bottom>=$.top?"bottom":"top");let E,l;if(h==="top"||h==="bottom"){const o=Math.min(j,Math.max(120,$[h]));E=h==="bottom"?i.bottom+v:i.top-v-o,l=m==="start"?i.left:m==="end"?i.right-_:i.left+i.width/2-_/2,m==="start"&&l+_>y-8&&i.right-_>=8?(m="end",l=i.right-_):m==="end"&&l<8&&i.left+_<=y-8&&(m="start",l=i.left),l=Math.min(Math.max(8,l),y-8-_),j>o&&(t.style.maxHeight=`${o}px`)}else l=h==="right"?i.right+v:i.left-v-_,E=m==="start"?i.top:m==="end"?i.bottom-j:i.top+i.height/2-j/2,m==="start"&&E+j>d-8&&i.bottom-j>=8?(m="end",E=i.bottom-j):m==="end"&&E<8&&i.top+j<=d-8&&(m="start",E=i.top),E=Math.min(Math.max(8,E),Math.max(8,d-8-j)),j>d-16&&(t.style.maxHeight=`${d-16}px`);t.style.top=`${Math.round(E)}px`,t.style.left=`${Math.round(l)}px`,t.dataset.side=h,t.dataset.align=m}const li=`
/* Colors and motion as variables – override them on .ui-popc (see Theming in the docs) */
.ui-popc {
  --ui-popc-surface: var(--aui-overlay, var(--aui-surface, #ffffff));
  --ui-popc-strong: var(--aui-ink, #000000);
  --ui-popc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-popc-muted: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-popc-shadow: var(--aui-shadow-popover, 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.1)), 0 12px 32px -8px rgba(0, 0, 0, 0.16));
  --ui-popc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

  /* A white card in the top layer: a 0.5px edge and a soft drop */
  position: fixed;
  inset: auto;
  z-index: 1000;
  display: block;
  box-sizing: border-box;
  max-height: calc(100vh - 16px);
  margin: 0;
  border: 0;
  transform-origin: top left;
  animation: ui-popc-in 220ms var(--ui-popc-ease) both;
  max-width: calc(100vw - 16px);
}
/* Unstyled: the browser's popover look switched off at no weight, so any class of yours wins */
:where(.ui-popc) { padding: 0; background: none; color: inherit; overflow: visible; }
/* The card itself – left out with unstyled, so your own classes draw it */
.ui-popc:not([data-unstyled]) {
  /* Fits its content up to 360px – a long URL or name wraps instead of stretching it; the width prop lifts the cap */
  max-width: min(360px, calc(100vw - 16px));
  padding: 14px;
  border-radius: calc(var(--aui-radius-lg, 10px) + 2px);
  background: var(--ui-popc-surface);
  box-shadow: var(--ui-popc-shadow);
  color: var(--ui-popc-ink);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  text-align: start;
  overflow: auto;
  overscroll-behavior: contain;
  -webkit-font-smoothing: antialiased;
}
.ui-popc::backdrop { display: none; }
.ui-popc:focus { outline: none; }
.ui-popc *, .ui-popc *::before, .ui-popc *::after { box-sizing: border-box; }

/* It grows out of the side and edge it is attached to */
.ui-popc[data-align="end"] { transform-origin: top right; }
.ui-popc[data-align="center"] { transform-origin: top center; }
.ui-popc[data-side="top"] { transform-origin: bottom left; animation-name: ui-popc-in-up; }
.ui-popc[data-side="top"][data-align="end"] { transform-origin: bottom right; }
.ui-popc[data-side="top"][data-align="center"] { transform-origin: bottom center; }
.ui-popc[data-side="right"] { transform-origin: top left; animation-name: ui-popc-in-right; }
.ui-popc[data-side="right"][data-align="end"] { transform-origin: bottom left; }
.ui-popc[data-side="right"][data-align="center"] { transform-origin: center left; }
.ui-popc[data-side="left"] { transform-origin: top right; animation-name: ui-popc-in-left; }
.ui-popc[data-side="left"][data-align="end"] { transform-origin: bottom right; }
.ui-popc[data-side="left"][data-align="center"] { transform-origin: center right; }

.ui-popc__head { display: grid; gap: 2px; min-width: 0; }
.ui-popc__head:not(:last-child) { margin-bottom: 12px; }
.ui-popc__title { margin: 0; font-weight: 500; color: var(--ui-popc-strong); overflow-wrap: anywhere; }
.ui-popc__desc { margin: 0; font-size: 12px; line-height: 16px; color: var(--ui-popc-muted); overflow-wrap: anywhere; }

@keyframes ui-popc-in { from { opacity: 0; transform: scale(0.96) translateY(-4px); } }
@keyframes ui-popc-in-up { from { opacity: 0; transform: scale(0.96) translateY(4px); } }
@keyframes ui-popc-in-right { from { opacity: 0; transform: scale(0.96) translateX(-4px); } }
@keyframes ui-popc-in-left { from { opacity: 0; transform: scale(0.96) translateX(4px); } }

/* Touch screens: 15px text, so it reads like the rest of a phone UI */
@media (pointer: coarse) {
  .ui-popc { padding: 16px; font-size: 15px; line-height: 22px; }
  .ui-popc__desc { font-size: 13px; line-height: 18px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-popc { animation-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-popc {
  --ui-popc-surface: var(--aui-overlay, var(--aui-surface, #1b1b1e));
  --ui-popc-strong: var(--aui-ink, #ffffff);
  --ui-popc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-popc-muted: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-popc-shadow: var(--aui-shadow-popover, 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.14)), 0 12px 32px -8px rgba(0, 0, 0, 0.6));
  color-scheme: dark;
}
`;ne("f",Object.freeze(Object.defineProperty({__proto__:null,Popover:ri},Symbol.toStringTag,{value:"Module"})));function pi({open:t,onClose:i,children:f,side:M="bottom",align:v="start",offset:I=6,anchor:y,title:d,description:_,width:j,focusOnOpen:$=!0,unstyled:L,className:h,style:m,role:E="dialog",ref:l,...o}){const r=s.useId(),n=`${r}-title`,g=`${r}-desc`,w=s.useRef(null),b=s.useRef(i);b.current=i;const T=s.useRef(!t);t||(T.current=!0);const x=()=>y?.current??w.current?.parentElement??null,R=k=>!!k&&(!!w.current?.contains(k)||!!x()?.contains(k));if(s.useLayoutEffect(()=>{const k=w.current;if(!t||!k)return;gi(k);const p=()=>{const S=x();S&&fi(k,S.getBoundingClientRect(),M,v,I)};p(),window.addEventListener("resize",p),window.addEventListener("scroll",p,!0);const C=typeof ResizeObserver>"u"?null:new ResizeObserver(p);return C?.observe(k),()=>{window.removeEventListener("resize",p),window.removeEventListener("scroll",p,!0),C?.disconnect(),mi(k)}},[t,M,v,I]),s.useEffect(()=>{const k=w.current;if(!t||!k)return;$&&T.current&&!k.contains(document.activeElement)&&(di(k)??k).focus({preventScroll:!0});const p=qe(x(),k);let C=k.contains(document.activeElement);const S=()=>C=!0,A=H=>C=!!H.relatedTarget&&k.contains(H.relatedTarget);return k.addEventListener("focusin",S),k.addEventListener("focusout",A),()=>{k.removeEventListener("focusin",S),k.removeEventListener("focusout",A),C&&hi(p)}},[t]),s.useEffect(()=>{if(!t)return;const k=S=>{R(S.target)||b.current()},p=S=>{if(S.key!=="Escape"||S.defaultPrevented)return;const A=S.target?.closest?.("[popover]");if(A&&A!==w.current&&w.current?.contains(A))return;S.preventDefault(),S.stopPropagation();const H=R(document.activeElement),W=qe(x(),w.current);b.current(),H&&W?.focus({preventScroll:!0})},C=S=>{const A=S.relatedTarget;R(S.target)&&A&&!R(A)&&b.current()};return document.addEventListener("pointerdown",k,!0),window.addEventListener("keydown",p,!0),document.addEventListener("focusout",C),()=>{document.removeEventListener("pointerdown",k,!0),window.removeEventListener("keydown",p,!0),document.removeEventListener("focusout",C)}},[t]),!t)return null;const U=Me(d)||Me(_);return e.jsxs("div",{...o,ref:k=>{w.current=k,typeof l=="function"?l(k):l&&(l.current=k)},className:["ui-pop",h].filter(Boolean).join(" "),"data-unstyled":L||void 0,role:E,"aria-labelledby":Me(d)?n:o["aria-labelledby"],"aria-describedby":Me(_)?g:o["aria-describedby"],tabIndex:-1,popover:"manual","data-side":M,"data-align":v,style:j!=null?{...m,width:j,maxWidth:"calc(100vw - 16px)"}:m,children:[e.jsx("style",{href:"ui-popover",precedence:"default",children:xi}),U&&e.jsxs("div",{className:"ui-pop__head",children:[Me(d)&&e.jsx("p",{className:"ui-pop__title",id:n,children:d}),Me(_)&&e.jsx("p",{className:"ui-pop__desc",id:g,children:_})]}),f]})}const Me=t=>t!=null&&typeof t!="boolean"&&t!=="",di=t=>[...t.querySelectorAll("input, textarea, select, button, [href], [tabindex]")].find(i=>i.tabIndex>=0&&!i.disabled&&i.getClientRects().length>0);function qe(t,i){if(!t)return null;if(t.matches("button, [href], input, [tabindex]"))return t;for(const f of t.querySelectorAll("button, [href], input, [tabindex]"))if(!i?.contains(f))return f;return null}const hi=t=>window.setTimeout(()=>{const i=document.activeElement;t?.isConnected&&(!i||i===document.body)&&t.focus({preventScroll:!0})});function gi(t){"showPopover"in t&&!t.matches(":popover-open")&&t.showPopover()}function mi(t){"hidePopover"in t&&t.isConnected&&t.matches(":popover-open")&&t.hidePopover()}function fi(t,i,f,M,v){const y=document.documentElement.clientWidth||window.innerWidth,d=window.innerHeight;t.style.maxHeight="";const _=t.offsetWidth,j=t.offsetHeight,$={bottom:d-i.bottom-v-8,top:i.top-v-8,right:y-i.right-v-8,left:i.left-v-8},L={top:"bottom",bottom:"top",left:"right",right:"left"};let h=f,m=M;$[h]<(h==="top"||h==="bottom"?j:_)&&$[L[h]]>$[h]&&(h=L[h]),(h==="left"||h==="right")&&$[h]<_&&(h=$.bottom>=$.top?"bottom":"top");let E,l;if(h==="top"||h==="bottom"){const o=Math.min(j,Math.max(120,$[h]));E=h==="bottom"?i.bottom+v:i.top-v-o,l=m==="start"?i.left:m==="end"?i.right-_:i.left+i.width/2-_/2,m==="start"&&l+_>y-8&&i.right-_>=8?(m="end",l=i.right-_):m==="end"&&l<8&&i.left+_<=y-8&&(m="start",l=i.left),l=Math.min(Math.max(8,l),y-8-_),j>o&&(t.style.maxHeight=`${o}px`)}else l=h==="right"?i.right+v:i.left-v-_,E=m==="start"?i.top:m==="end"?i.bottom-j:i.top+i.height/2-j/2,m==="start"&&E+j>d-8&&i.bottom-j>=8?(m="end",E=i.bottom-j):m==="end"&&E<8&&i.top+j<=d-8&&(m="start",E=i.top),E=Math.min(Math.max(8,E),Math.max(8,d-8-j)),j>d-16&&(t.style.maxHeight=`${d-16}px`);t.style.top=`${Math.round(E)}px`,t.style.left=`${Math.round(l)}px`,t.dataset.side=h,t.dataset.align=m}const xi=`
/* Colors and motion as variables – override them on .ui-pop (see Theming in the docs) */
.ui-pop {
  --ui-pop-surface: var(--aui-overlay, var(--aui-surface, #ffffff));
  --ui-pop-strong: var(--aui-ink, #171717);
  --ui-pop-ink: var(--aui-ink, #171717);
  --ui-pop-muted: var(--aui-muted, #8f8f8f);
  --ui-pop-shadow: var(--aui-shadow-popover, 0 0 0 1px rgba(0, 0, 0, 0.06), 0 18px 40px -12px rgba(0, 0, 0, 0.18), 0 4px 12px -4px rgba(0, 0, 0, 0.06));
  --ui-pop-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

  /* A white card in the top layer: a 1px edge and a deeper drop */
  position: fixed;
  inset: auto;
  z-index: 1000;
  display: block;
  box-sizing: border-box;
  max-height: calc(100vh - 16px);
  margin: 0;
  border: 0;
  transform-origin: top left;
  animation: ui-pop-in 220ms var(--ui-pop-ease) both;
  max-width: calc(100vw - 16px);
}
/* Unstyled: the browser's popover look switched off at no weight, so any class of yours wins */
:where(.ui-pop) { padding: 0; background: none; color: inherit; overflow: visible; }
/* The card itself – left out with unstyled, so your own classes draw it */
.ui-pop:not([data-unstyled]) {
  /* Fits its content up to 360px – a long URL or name wraps instead of stretching it; the width prop lifts the cap */
  max-width: min(360px, calc(100vw - 16px));
  padding: 16px;
  border-radius: calc(var(--aui-radius-lg, 10px) + 6px);
  background: var(--ui-pop-surface);
  box-shadow: var(--ui-pop-shadow);
  color: var(--ui-pop-ink);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13.5px;
  line-height: 20px;
  font-weight: 400;
  text-align: start;
  overflow: auto;
  overscroll-behavior: contain;
  -webkit-font-smoothing: antialiased;
}
.ui-pop::backdrop { display: none; }
.ui-pop:focus { outline: none; }
.ui-pop *, .ui-pop *::before, .ui-pop *::after { box-sizing: border-box; }

/* It grows out of the side and edge it is attached to */
.ui-pop[data-align="end"] { transform-origin: top right; }
.ui-pop[data-align="center"] { transform-origin: top center; }
.ui-pop[data-side="top"] { transform-origin: bottom left; animation-name: ui-pop-in-up; }
.ui-pop[data-side="top"][data-align="end"] { transform-origin: bottom right; }
.ui-pop[data-side="top"][data-align="center"] { transform-origin: bottom center; }
.ui-pop[data-side="right"] { transform-origin: top left; animation-name: ui-pop-in-right; }
.ui-pop[data-side="right"][data-align="end"] { transform-origin: bottom left; }
.ui-pop[data-side="right"][data-align="center"] { transform-origin: center left; }
.ui-pop[data-side="left"] { transform-origin: top right; animation-name: ui-pop-in-left; }
.ui-pop[data-side="left"][data-align="end"] { transform-origin: bottom right; }
.ui-pop[data-side="left"][data-align="center"] { transform-origin: center right; }

.ui-pop__head { display: grid; gap: 2px; min-width: 0; }
.ui-pop__head:not(:last-child) { margin-bottom: 14px; }
.ui-pop__title { margin: 0; font-weight: 500; color: var(--ui-pop-strong); overflow-wrap: anywhere; }
.ui-pop__desc { margin: 0; font-size: 12.5px; line-height: 17px; color: var(--ui-pop-muted); overflow-wrap: anywhere; }

@keyframes ui-pop-in { from { opacity: 0; transform: scale(0.96) translateY(-4px); } }
@keyframes ui-pop-in-up { from { opacity: 0; transform: scale(0.96) translateY(4px); } }
@keyframes ui-pop-in-right { from { opacity: 0; transform: scale(0.96) translateX(-4px); } }
@keyframes ui-pop-in-left { from { opacity: 0; transform: scale(0.96) translateX(4px); } }

/* Touch screens: 15px text, so it reads like the rest of a phone UI */
@media (pointer: coarse) {
  .ui-pop { padding: 16px; font-size: 15px; line-height: 22px; }
  .ui-pop__desc { font-size: 13px; line-height: 18px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-pop { animation-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-pop {
  --ui-pop-surface: var(--aui-overlay, var(--aui-surface, #19191b));
  --ui-pop-strong: var(--aui-ink, #ededed);
  --ui-pop-ink: var(--aui-ink, #ededed);
  --ui-pop-muted: var(--aui-muted, #8b8b92);
  --ui-pop-shadow: var(--aui-shadow-popover, 0 0 0 1px rgba(255, 255, 255, 0.06), 0 18px 40px -12px rgba(0, 0, 0, 0.6));
  color-scheme: dark;
}
`;ne("g",Object.freeze(Object.defineProperty({__proto__:null,Popover:pi},Symbol.toStringTag,{value:"Module"})));const Ke=new Intl.NumberFormat("en"),Ye=t=>typeof t=="number"&&Number.isFinite(t)?t:0;function bi({name:t,email:i,avatar:f,items:M=ki,setup:v,className:I}){const y=s.useRef(null),d=(Array.isArray(M)?M:[]).filter(l=>!!l&&typeof l=="object"),[_,j]=s.useState(!1),$=typeof t=="string"?t.trim():"",[L,h]=s.useState(!1),m=s.useRef(null);s.useEffect(()=>{const l=m.current;if(!l)return;const o=new IntersectionObserver(([r])=>r.isIntersecting&&(h(!0),o.disconnect()),{threshold:.3});return o.observe(l),()=>o.disconnect()},[]);const E=l=>{const o=[...y.current?.querySelectorAll("button")??[]],r=o.indexOf(document.activeElement),n=l.key==="ArrowDown"?(r+1)%o.length:l.key==="ArrowUp"?(r-1+o.length)%o.length:l.key==="Home"?0:l.key==="End"?o.length-1:null;n!==null&&(l.preventDefault(),o[n]?.focus())};return e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-profile-menu-clean",precedence:"default",children:ji}),e.jsx("section",{ref:m,className:["ui-pmc",I].filter(Boolean).join(" "),"data-filled":L||void 0,children:e.jsxs("div",{className:"ui-pmc__card",children:[e.jsxs("header",{className:"ui-pmc__user",children:[e.jsx("span",{className:"ui-pmc__avatar",onErrorCapture:()=>j(!0),children:f&&!_?f:e.jsx(wi,{})}),e.jsxs("span",{className:"ui-pmc__who",children:[$&&e.jsx("span",{className:"ui-pmc__name",dir:"auto",title:$,children:$}),e.jsx("span",{className:"ui-pmc__email",dir:"auto",title:i,children:i})]})]}),e.jsx("div",{ref:y,className:"ui-pmc__items",role:"menu","aria-label":"Account",onKeyDown:E,children:d.map((l,o)=>e.jsxs("button",{type:"button",role:"menuitem",className:"ui-pmc__item",onClick:l.onSelect,children:[e.jsx("span",{className:"ui-pmc__icon",children:l.icon}),e.jsx("span",{className:"ui-pmc__label",dir:"auto",title:l.label,children:l.label}),l.badge&&e.jsx("span",{className:"ui-pmc__badge",dir:"auto",title:l.badge,children:l.badge})]},`${l.id}-${o}`))}),v&&e.jsx(vi,{...v})]})})]})}function vi({done:t,total:i,next:f,onContinue:M}){const v=Math.max(0,Ye(i)),I=Math.min(v,Math.max(0,Ye(t))),y=v>0?I/v:0,d=Math.round(y*100),_=f&&I<v;return e.jsxs("div",{className:"ui-pmc__setup",children:[e.jsxs("div",{className:"ui-pmc__setup-head",children:[e.jsx("span",{className:"ui-pmc__setup-title",children:"Profile setup"}),e.jsxs("span",{className:"ui-pmc__setup-count",children:[Ke.format(I),"/",Ke.format(v)]})]}),e.jsx("span",{className:"ui-pmc__track",role:"progressbar","aria-label":"Profile setup","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":d,children:e.jsx("span",{className:"ui-pmc__fill",style:{transform:`scaleX(${y})`}})}),_&&e.jsxs("button",{type:"button",className:"ui-pmc__next",onClick:M,children:[e.jsxs("span",{className:"ui-pmc__next-label",dir:"auto",title:f,children:[e.jsx("span",{className:"ui-pmc__next-hint",children:"Next:"})," ",f]}),e.jsx(yi,{})]})]})}const Ce=({children:t})=>e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.1",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:t}),Ze=()=>e.jsxs(Ce,{children:[e.jsx("path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"}),e.jsx("circle",{cx:"12",cy:"12",r:"3"})]}),_i=()=>e.jsx(Ce,{children:e.jsx("path",{d:"m5 8 6 6M4 14l6-6 2-3M2 5h12M7 2h1M22 22l-5-10-5 10M14 18h6"})}),Ge=()=>e.jsxs(Ce,{children:[e.jsx("path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"}),e.jsx("path",{d:"M14 2v4a2 2 0 0 0 2 2h4M16 13H8M16 17H8M10 9H8"})]}),Qe=()=>e.jsxs(Ce,{children:[e.jsx("rect",{x:"3",y:"3",width:"7",height:"7",rx:"1.5"}),e.jsx("rect",{x:"3",y:"14",width:"7",height:"7",rx:"1.5"}),e.jsx("rect",{x:"14",y:"14",width:"7",height:"7",rx:"1.5"}),e.jsx("path",{d:"M17.5 3v7M14 6.5h7"})]}),Je=()=>e.jsx(Ce,{children:e.jsx("path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"})}),wi=()=>e.jsxs("svg",{viewBox:"0 0 40 40","aria-hidden":"true",children:[e.jsx("circle",{cx:"20",cy:"20",r:"20",fill:"currentColor",opacity:"0.1"}),e.jsx("circle",{cx:"20",cy:"16",r:"4.75",fill:"currentColor"}),e.jsx("path",{d:"M11.5 28.25c.9-4 4.3-6.75 8.5-6.75s7.6 2.75 8.5 6.75c.15.7-.4 1.25-1.1 1.25H12.6c-.7 0-1.25-.55-1.1-1.25Z",fill:"currentColor"})]}),yi=()=>e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.1",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:e.jsx("path",{d:"M5 12h14M13 6l6 6-6 6"})}),ki=[{id:"settings",label:"Settings",icon:e.jsx(Ze,{})},{id:"docs",label:"Docs",icon:e.jsx(Ge,{})},{id:"apps",label:"Apps",icon:e.jsx(Qe,{}),badge:"New"},{id:"logout",label:"Logout",icon:e.jsx(Je,{})}],ji=`
/* Colors and motion as variables – override them on .ui-pmc */
.ui-pmc {
  --ui-pmc-card: var(--aui-overlay, #ffffff);
  --ui-pmc-strong: var(--aui-ink, #000000);
  --ui-pmc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-pmc-text: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-pmc-muted: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-pmc-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.27));
  --ui-pmc-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-pmc-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-pmc-wash: var(--aui-subtle, rgba(0, 0, 0, 0.03));
  --ui-pmc-hover: var(--aui-subtle, rgba(0, 0, 0, 0.06));
  --ui-pmc-track: rgba(0, 0, 0, 0.06);
  --ui-pmc-accent: rgba(0, 96, 226, 0.765);
  --ui-pmc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-pmc-badge: #e12a1d;
  --ui-pmc-badge-wash: color-mix(in srgb, var(--aui-red, #f04438) 8%, transparent);
  /* Strokes are shadows: a 0.5px hairline plus a soft lift, like a popover */
  --ui-pmc-shadow: var(--aui-shadow-popover, 0 0 0 0.5px rgba(0, 0, 0, 0.08), 0 12px 28px -10px rgba(0, 0, 0, 0.16), 0 1px 2px 0 rgba(0, 0, 0, 0.05));
  --ui-pmc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  box-sizing: border-box;
  container-type: inline-size;
  width: 100%;
  max-width: 260px;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  color: var(--ui-pmc-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-pmc *, .ui-pmc *::before, .ui-pmc *::after { box-sizing: border-box; }
:where(.ui-pmc) button { margin: 0; padding: 0; border: 0; background: none; font: inherit; color: inherit; text-align: left; cursor: pointer; }
:where(.ui-pmc) svg { display: block; flex: none; }

/* One white menu card – the edge is a shadow, not a border */
.ui-pmc__card {
  padding: 4px;
  border-radius: var(--aui-radius-lg, 10px);
  background: var(--ui-pmc-card);
  box-shadow: var(--ui-pmc-shadow);
}

/* The signed-in user, separated from the actions by a hairline */
.ui-pmc__user {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0 -4px 4px;
  padding: 8px 12px 10px;
  border-bottom: 0.5px solid var(--ui-pmc-line);
}
.ui-pmc__avatar {
  flex: none;
  width: 32px;
  height: 32px;
  overflow: hidden;
  border-radius: 50%;
  color: var(--ui-pmc-accent);
}
.ui-pmc__avatar > * { display: block; width: 100%; height: 100%; object-fit: cover; }
.ui-pmc__who { display: grid; min-width: 0; }
.ui-pmc__name {
  overflow: hidden;
  font-weight: 500;
  color: var(--ui-pmc-strong);
  white-space: nowrap;
  text-overflow: ellipsis;
}
.ui-pmc__email {
  overflow: hidden;
  font-size: 12px;
  line-height: 16px;
  color: var(--ui-pmc-muted);
  white-space: nowrap;
  text-overflow: ellipsis;
}

/* Actions: quiet rows, a subtle fill on hover that fades out again */
/* The column may shrink, so long labels shorten instead of widening the card; a long list scrolls */
.ui-pmc__items { display: grid; grid-template-columns: minmax(0, 1fr); gap: 0; max-height: 320px; overflow-y: auto; overscroll-behavior: contain; }
.ui-pmc__item {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  height: 32px;
  padding: 0 8px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  color: var(--ui-pmc-ink);
  transition: background-color 140ms ease;
}
.ui-pmc__item:hover { background: var(--ui-pmc-hover); transition-duration: 60ms; }
.ui-pmc__item:focus-visible { background: var(--ui-pmc-hover); outline: none; }
.ui-pmc__item:active { background: rgba(0, 0, 0, 0.08); }

.ui-pmc__icon {
  display: grid;
  place-items: center;
  flex: none;
  width: 16px;
  height: 16px;
  color: var(--ui-pmc-icon);
  transition: color 140ms ease;
}
.ui-pmc__icon svg { width: 16px; height: 16px; }
.ui-pmc__icon svg * { vector-effect: non-scaling-stroke; }
.ui-pmc__item:hover .ui-pmc__icon,
.ui-pmc__item:focus-visible .ui-pmc__icon { color: var(--ui-pmc-ink); }

.ui-pmc__label {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.ui-pmc__badge {
  flex: none;
  max-width: 50%;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  padding: 0 6px;
  border-radius: var(--aui-radius-sm, 5px);
  background: var(--ui-pmc-badge-wash);
  font-size: 11px;
  font-weight: 500;
  line-height: 18px;
  color: var(--ui-pmc-badge);
}

/* Profile setup: the last row of the card, under a hairline */
.ui-pmc__setup {
  margin: 4px -4px -4px;
  padding: 10px 12px 12px;
  border-top: 0.5px solid var(--ui-pmc-line);
}
.ui-pmc__setup:has(.ui-pmc__next) { padding-bottom: 6px; }
.ui-pmc__setup-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 12px;
  line-height: 16px;
}
.ui-pmc__setup-title { color: var(--ui-pmc-text); font-weight: 500; }
.ui-pmc__setup-count { font-variant-numeric: tabular-nums; color: var(--ui-pmc-muted); }
.ui-pmc__track {
  display: block;
  height: 4px;
  margin-top: 8px;
  overflow: hidden;
  border-radius: 2px;
  background: var(--ui-pmc-track);
}
.ui-pmc__fill {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: var(--ui-pmc-accent);
  transform-origin: left center;
  scale: 0 1;
  transition: scale 900ms var(--ui-pmc-ease) 150ms;
}
.ui-pmc[data-filled] .ui-pmc__fill { scale: 1 1; }
.ui-pmc__next {
  display: flex;
  align-items: center;
  gap: 8px;
  width: calc(100% + 16px);
  height: 28px;
  margin: 6px -8px 0;
  padding: 0 8px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  color: var(--ui-pmc-ink);
  transition: background-color 140ms ease;
}
.ui-pmc__next:hover { background: var(--ui-pmc-wash); }
.ui-pmc__next:focus-visible { outline: 2px solid var(--ui-pmc-focus); outline-offset: 2px; }
.ui-pmc__next-label {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.ui-pmc__next-hint { color: var(--ui-pmc-muted); }
.ui-pmc__next svg {
  width: 16px;
  height: 16px;
  color: var(--ui-pmc-icon);
  transition: transform 200ms var(--ui-pmc-ease), color 140ms ease;
}
.ui-pmc__next svg * { vector-effect: non-scaling-stroke; }
.ui-pmc__next:hover svg { transform: translateX(2px); color: var(--ui-pmc-ink); }

/* Touch screens: taller rows */
@media (hover: none) and (pointer: coarse) {
  .ui-pmc__item { height: 40px; }
  .ui-pmc__next { height: 36px; }
}
@media (prefers-reduced-motion: reduce) {
  .ui-pmc__item, .ui-pmc__icon, .ui-pmc__fill, .ui-pmc__next, .ui-pmc__next svg { transition: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-pmc {
  --ui-pmc-card: var(--aui-overlay, #1c1c1e);
  --ui-pmc-strong: var(--aui-ink, #ffffff);
  --ui-pmc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-pmc-text: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-pmc-muted: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-pmc-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.3));
  --ui-pmc-icon: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-pmc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-pmc-wash: var(--aui-subtle, rgba(255, 255, 255, 0.04));
  --ui-pmc-hover: var(--aui-subtle, rgba(255, 255, 255, 0.08));
  --ui-pmc-track: rgba(255, 255, 255, 0.1);
  --ui-pmc-accent: var(--aui-blue, #4fb0fe);
  --ui-pmc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  --ui-pmc-badge: var(--aui-danger, #ff8a7a);
  --ui-pmc-badge-wash: color-mix(in srgb, var(--aui-red, #ff6b5f) 14%, transparent);
  --ui-pmc-shadow: var(--aui-shadow-popover, 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px rgba(0, 0, 0, 0.4));
}
:where(.dark, [data-theme="dark"]) .ui-pmc__item:active { background: rgba(255, 255, 255, 0.1); }
`;ne("h",Object.freeze(Object.defineProperty({__proto__:null,AppsIcon:Qe,DocsIcon:Ge,LanguageIcon:_i,LogoutIcon:Je,ProfileMenu:bi,SettingsIcon:Ze},Symbol.toStringTag,{value:"Module"})));const et=new Intl.NumberFormat("en"),tt=t=>typeof t=="number"&&Number.isFinite(t)?t:0;function Ni({name:t,email:i,avatar:f,items:M=Si,setup:v,className:I}){const y=s.useRef(null),d=(Array.isArray(M)?M:[]).filter(l=>!!l&&typeof l=="object"),[_,j]=s.useState(!1),$=typeof t=="string"?t.trim():"",[L,h]=s.useState(!1),m=s.useRef(null);s.useEffect(()=>{const l=m.current;if(!l)return;const o=new IntersectionObserver(([r])=>r.isIntersecting&&(h(!0),o.disconnect()),{threshold:.3});return o.observe(l),()=>o.disconnect()},[]);const E=l=>{const o=[...y.current?.querySelectorAll("button")??[]],r=o.indexOf(document.activeElement),n=l.key==="ArrowDown"?(r+1)%o.length:l.key==="ArrowUp"?(r-1+o.length)%o.length:l.key==="Home"?0:l.key==="End"?o.length-1:null;n!==null&&(l.preventDefault(),o[n]?.focus())};return e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-profile-menu",precedence:"default",children:Ii}),e.jsxs("section",{ref:m,className:["ui-pm",I].filter(Boolean).join(" "),"data-filled":L||void 0,children:[e.jsxs("div",{className:"ui-pm__card",children:[e.jsxs("header",{className:"ui-pm__user",children:[e.jsx("span",{className:"ui-pm__avatar",onErrorCapture:()=>j(!0),children:f&&!_?f:e.jsx(zi,{})}),e.jsxs("span",{className:"ui-pm__who",children:[$&&e.jsx("span",{className:"ui-pm__name",dir:"auto",title:$,children:$}),e.jsx("span",{className:"ui-pm__email",dir:"auto",title:i,children:i})]})]}),e.jsx("div",{ref:y,className:"ui-pm__items",role:"menu","aria-label":"Account",onKeyDown:E,children:d.map((l,o)=>e.jsxs("button",{type:"button",role:"menuitem",className:"ui-pm__item",onClick:l.onSelect,children:[e.jsx("span",{className:"ui-pm__icon",children:l.icon}),e.jsx("span",{className:"ui-pm__label",dir:"auto",title:l.label,children:l.label}),l.badge&&e.jsx("span",{className:"ui-pm__badge",dir:"auto",title:l.badge,children:l.badge})]},`${l.id}-${o}`))})]}),v&&e.jsx(Mi,{...v})]})]})}function Mi({done:t,total:i,next:f,onContinue:M}){const v=Math.max(0,tt(i)),I=Math.min(v,Math.max(0,tt(t))),y=v>0?I/v:0,d=Math.round(y*100),_=f&&I<v;return e.jsxs("div",{className:"ui-pm__setup",children:[e.jsxs("div",{className:"ui-pm__setup-head",children:[e.jsx("span",{className:"ui-pm__setup-title",children:"Profile setup"}),e.jsxs("span",{className:"ui-pm__setup-count",children:[et.format(I),"/",et.format(v)]})]}),e.jsx("span",{className:"ui-pm__track",role:"progressbar","aria-label":"Profile setup","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":d,children:e.jsx("span",{className:"ui-pm__fill",style:{transform:`scaleX(${y})`}})}),_&&e.jsxs("button",{type:"button",className:"ui-pm__next",onClick:M,children:[e.jsxs("span",{className:"ui-pm__next-label",dir:"auto",title:f,children:[e.jsx("span",{className:"ui-pm__next-hint",children:"Next:"})," ",f]}),e.jsx($i,{})]})]})}const ze=({children:t})=>e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:t}),it=()=>e.jsxs(ze,{children:[e.jsx("path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"}),e.jsx("circle",{cx:"12",cy:"12",r:"3"})]}),Ci=()=>e.jsx(ze,{children:e.jsx("path",{d:"m5 8 6 6M4 14l6-6 2-3M2 5h12M7 2h1M22 22l-5-10-5 10M14 18h6"})}),at=()=>e.jsxs(ze,{children:[e.jsx("path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"}),e.jsx("path",{d:"M14 2v4a2 2 0 0 0 2 2h4M16 13H8M16 17H8M10 9H8"})]}),rt=()=>e.jsxs(ze,{children:[e.jsx("rect",{x:"3",y:"3",width:"7",height:"7",rx:"1.5"}),e.jsx("rect",{x:"3",y:"14",width:"7",height:"7",rx:"1.5"}),e.jsx("rect",{x:"14",y:"14",width:"7",height:"7",rx:"1.5"}),e.jsx("path",{d:"M17.5 3v7M14 6.5h7"})]}),nt=()=>e.jsx(ze,{children:e.jsx("path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"})}),zi=()=>e.jsxs("svg",{viewBox:"0 0 40 40","aria-hidden":"true",children:[e.jsx("circle",{cx:"20",cy:"20",r:"20",fill:"currentColor",opacity:"0.1"}),e.jsx("circle",{cx:"20",cy:"16",r:"4.75",fill:"currentColor"}),e.jsx("path",{d:"M11.5 28.25c.9-4 4.3-6.75 8.5-6.75s7.6 2.75 8.5 6.75c.15.7-.4 1.25-1.1 1.25H12.6c-.7 0-1.25-.55-1.1-1.25Z",fill:"currentColor"})]}),$i=()=>e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:e.jsx("path",{d:"M5 12h14M13 6l6 6-6 6"})}),Si=[{id:"settings",label:"Settings",icon:e.jsx(it,{})},{id:"docs",label:"Docs",icon:e.jsx(at,{})},{id:"apps",label:"Apps",icon:e.jsx(rt,{}),badge:"New"},{id:"logout",label:"Logout",icon:e.jsx(nt,{})}],Ii=`
.ui-pm {
  --ui-pm-card: var(--aui-overlay, #ffffff);
  --ui-pm-line: var(--aui-border, #ececec);
  --ui-pm-ink: var(--aui-ink, #171717);
  --ui-pm-text: var(--aui-ink, #404040);
  --ui-pm-muted: var(--aui-muted, #8f8f8f);
  --ui-pm-icon: var(--aui-muted, #737373);
  --ui-pm-hover: var(--aui-subtle, #f5f5f5);
  --ui-pm-off: #f0f0f0;
  --ui-pm-fill: var(--aui-blue, #4fb0fe);
  --ui-pm-badge: #e12a1d;
  --ui-pm-badge-wash: #fff0f3;
  --ui-pm-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  --ui-pm-tray: #f0f0f0;
  box-sizing: border-box;
  width: 100%;
  max-width: 320px;
  /* Like the Chat Composer: the white menu card sits on a gray tray, the setup progress lives in the tray below */
  background: var(--ui-pm-tray);
  /* The gray tray frames the white card on every side */
  padding: 6px;
  border-radius: calc(var(--aui-radius-lg, 16px) + 6px);
  font-family: var(--aui-font, "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  color: var(--ui-pm-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-pm *, .ui-pm *::before, .ui-pm *::after { box-sizing: border-box; }
.ui-pm__card {
  padding: 16px 8px 8px;
  background: var(--ui-pm-card);
  border: 1px solid var(--aui-border, #e5e5e5);
  border-radius: var(--aui-radius-lg, 16px);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);
}

.ui-pm__user {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 0 10px 12px;
}
.ui-pm__avatar {
  flex: none;
  width: 42px;
  height: 42px;
  overflow: hidden;
  border-radius: 50%;
  color: var(--ui-pm-fill);
}
.ui-pm__avatar > * { display: block; width: 100%; height: 100%; object-fit: cover; }
.ui-pm__who {
  display: grid;
  min-width: 0;
}
.ui-pm__name {
  overflow-wrap: anywhere;
  font-size: 15px;
  font-weight: 500;
  line-height: 22px;
}
.ui-pm__email {
  overflow: hidden;
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-pm-muted);
  white-space: nowrap;
  text-overflow: ellipsis;
}

/* The column may shrink, so long labels shorten instead of widening the card; a long list scrolls */
.ui-pm__items {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 2px;
  max-height: 380px;
  overflow-y: auto;
  overscroll-behavior: contain;
}
.ui-pm__item {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  height: 36px;
  padding: 0 12px;
  border-radius: calc(var(--aui-radius-sm, 7px) + 5px);
}
.ui-pm__item {
  margin: 0;
  border: 0;
  background: transparent;
  font: inherit;
  text-align: left;
  color: var(--ui-pm-text);
  cursor: pointer;
  transition: background-color 160ms ease, color 160ms ease;
}
.ui-pm__item:hover,
.ui-pm__item:focus-visible {
  background: var(--ui-pm-hover);
  color: var(--ui-pm-ink);
  outline: none;
}
.ui-pm__item:active { background: #efefef; }

.ui-pm__icon {
  display: grid;
  place-items: center;
  flex: none;
  width: 20px;
  height: 20px;
  color: var(--ui-pm-icon);
  transition: color 160ms ease;
}
.ui-pm__icon svg { width: 20px; height: 20px; }
.ui-pm__item:hover .ui-pm__icon,
.ui-pm__item:focus-visible .ui-pm__icon { color: var(--ui-pm-ink); }

.ui-pm__label {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  font-size: 14px;
  line-height: 20px;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.ui-pm__badge {
  flex: none;
  max-width: 50%;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--ui-pm-badge-wash);
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
  color: var(--ui-pm-badge);
}

/* Profile setup in the gray extension – kept to two short lines and a bar */
.ui-pm__setup {
  padding: 10px 18px 12px;
}
.ui-pm__setup-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  font-size: 13px;
  line-height: 18px;
}
.ui-pm__setup-title { color: var(--ui-pm-text); font-weight: 500; }
.ui-pm__setup-count {
  font-variant-numeric: tabular-nums;
  color: var(--ui-pm-muted);
}
.ui-pm__track {
  display: block;
  height: 4px;
  margin-top: 7px;
  overflow: hidden;
  border-radius: 2px;
  background: rgba(0, 0, 0, 0.07);
}
.ui-pm__fill {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: var(--ui-pm-fill);
  transform-origin: left center;
  scale: 0 1;
  transition: scale 900ms var(--ui-pm-ease) 150ms;
}
.ui-pm[data-filled] .ui-pm__fill { scale: 1 1; }
.ui-pm__next {
  display: flex;
  align-items: center;
  gap: 8px;
  width: calc(100% + 16px);
  margin: 6px -8px 0;
  padding: 3px 8px;
  border: 0;
  border-radius: calc(var(--aui-radius-sm, 7px) + 1px);
  background: transparent;
  font: inherit;
  text-align: left;
  color: var(--ui-pm-ink);
  cursor: pointer;
  transition: background-color 160ms ease;
}
.ui-pm__next:hover,
.ui-pm__next:focus-visible {
  background: var(--aui-subtle, rgba(0, 0, 0, 0.04));
  outline: none;
}
.ui-pm__next-label {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  font-size: 13px;
  line-height: 20px;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.ui-pm__next-hint { color: var(--ui-pm-muted); }
.ui-pm__next svg {
  flex: none;
  width: 14px;
  height: 14px;
  color: var(--ui-pm-icon);
  transition: transform 200ms var(--ui-pm-ease), color 160ms ease;
}
.ui-pm__next:hover svg { transform: translateX(2px); color: var(--ui-pm-ink); }

@media (prefers-reduced-motion: reduce) {
  .ui-pm__item, .ui-pm__icon, .ui-pm__fill, .ui-pm__next, .ui-pm__next svg { transition: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-pm {
  --ui-pm-card: var(--aui-overlay, #232326);
  --ui-pm-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-pm-ink: var(--aui-ink, #ededed);
  --ui-pm-text: var(--aui-ink, #c4c4c4);
  --ui-pm-muted: var(--aui-muted, #8f8f8f);
  --ui-pm-icon: var(--aui-muted, #8f8f8f);
  --ui-pm-hover: var(--aui-subtle, #2a2a2d);
  --ui-pm-off: #161618;
  --ui-pm-badge: var(--aui-danger, #ff8a7a);
  --ui-pm-badge-wash: color-mix(in srgb, var(--aui-red, #ff6b5f) 16%, transparent);
  --ui-pm-tray: #161618;
}
:where(.dark, [data-theme="dark"]) .ui-pm__card {
  border-color: var(--aui-border, rgba(255, 255, 255, 0.08));
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.4);
}
:where(.dark, [data-theme="dark"]) .ui-pm__avatar { color: var(--aui-info, #4fb0fe); }
:where(.dark, [data-theme="dark"]) .ui-pm__item:active { background: #313135; }
:where(.dark, [data-theme="dark"]) .ui-pm__track { background: rgba(255, 255, 255, 0.1); }
:where(.dark, [data-theme="dark"]) .ui-pm__next:hover,
:where(.dark, [data-theme="dark"]) .ui-pm__next:focus-visible { background: var(--aui-subtle, rgba(255, 255, 255, 0.06)); }
`;ne("i",Object.freeze(Object.defineProperty({__proto__:null,AppsIcon:rt,DocsIcon:at,LanguageIcon:Ci,LogoutIcon:nt,ProfileMenu:Ni,SettingsIcon:it},Symbol.toStringTag,{value:"Module"})));function Ei({title:t="Getting started",steps:i,autoPlay:f=!1,interval:M=2200,onChange:v,className:I}){const[y,d]=s.useState(()=>new Set(i.filter(o=>o.done).map(o=>o.id))),[_,j]=s.useState(f),$=s.useRef(new Set(i.map(o=>o.id))),L=i.map(o=>o.id).join("|");s.useEffect(()=>{const o=i.filter(r=>!$.current.has(r.id));o.forEach(r=>$.current.add(r.id)),o.some(r=>r.done)&&d(r=>new Set([...r,...o.filter(n=>n.done).map(n=>n.id)]))},[L]);const h=i.length,m=i.filter(o=>y.has(o.id)).length,E=h?m/h:0,l=o=>{const r=new Set(y);r.has(o)?r.delete(o):r.add(o),d(r),v?.(i.map(n=>({...n,done:r.has(n.id)})))};return s.useEffect(()=>{if(!_)return;const o=i.find(n=>!y.has(n.id)),r=window.setTimeout(()=>{o?l(o.id):d(new Set(i.filter(n=>n.done).map(n=>n.id)))},o?M:M*2);return()=>clearTimeout(r)},[_,y]),e.jsxs("div",{className:["ui-progressc",I].filter(Boolean).join(" "),"data-complete":m===h||void 0,onPointerDown:()=>j(!1),onKeyDown:()=>j(!1),children:[e.jsx("style",{href:"ui-progress-tracker-clean",precedence:"default",children:Ti}),e.jsxs("div",{className:"ui-progressc__head",children:[e.jsx("h3",{className:"ui-progressc__title",dir:"auto",title:t,children:t}),e.jsxs("span",{className:"ui-progressc__count","aria-hidden":"true",children:[e.jsx("span",{className:"ui-progressc__digit",children:Ee.format(m)},m),"/",Ee.format(h)]})]}),e.jsx("div",{className:"ui-progressc__bar",role:"progressbar","aria-label":t,"aria-valuemin":0,"aria-valuemax":h,"aria-valuenow":m,"aria-valuetext":`${Ee.format(m)} of ${Ee.format(h)} done`,children:e.jsx("span",{className:"ui-progressc__fill",style:{transform:`scaleX(${E})`},children:e.jsx("span",{className:"ui-progressc__shine"},m)})}),e.jsx("ul",{className:"ui-progressc__list",children:i.map((o,r)=>{const n=y.has(o.id);return e.jsx("li",{style:{animationDelay:`${180+Math.min(r,12)*90}ms`},children:e.jsxs("button",{type:"button",role:"checkbox","aria-checked":n,className:"ui-progressc__step",onClick:()=>l(o.id),children:[e.jsx("span",{className:"ui-progressc__check","aria-hidden":"true",children:e.jsx("svg",{viewBox:"0 0 24 24",children:e.jsx("path",{d:"M6.5 12.5l3.5 3.5 7.5-8",pathLength:1})})}),e.jsx("span",{className:"ui-progressc__label",title:o.label||void 0,children:e.jsx("span",{dir:"auto",children:o.label||" "})}),o.icon&&e.jsx("span",{className:"ui-progressc__icon","aria-hidden":"true",children:o.icon})]})},o.id)})})]})}const Ee=new Intl.NumberFormat("en"),Ti=`
/* Colors and motion as variables – override them on .ui-progressc (see Theming in the docs) */
.ui-progressc {
  --ui-pgc-card: var(--aui-surface, #ffffff);
  --ui-pgc-strong: var(--aui-ink, #000000);
  --ui-pgc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-pgc-muted: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-pgc-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.27));
  --ui-pgc-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-pgc-ring: var(--aui-border-strong, rgba(0, 0, 0, 0.2));
  --ui-pgc-track: rgba(0, 0, 0, 0.06);
  --ui-pgc-hover: var(--aui-subtle, rgba(0, 0, 0, 0.03));
  --ui-pgc-accent: rgba(0, 96, 226, 0.765);
  --ui-pgc-on-accent: #ffffff;
  --ui-pgc-shine: rgba(255, 255, 255, 0.82);
  --ui-pgc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  /* Strokes are shadows: a 0.5px hairline plus a soft lift */
  --ui-pgc-shadow: var(--aui-shadow-card, 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05));
  --ui-pgc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

  container-type: inline-size;
  box-sizing: border-box;
  width: 100%;
  max-width: 340px;
  padding: 14px 6px 6px;
  background: var(--ui-pgc-card);
  border-radius: var(--aui-radius-lg, 10px);
  box-shadow: var(--ui-pgc-shadow);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  font-weight: 400;
  line-height: 20px;
  color: var(--ui-pgc-ink);
  text-align: left;
  -webkit-font-smoothing: antialiased;
}
.ui-progressc *,
.ui-progressc *::before,
.ui-progressc *::after {
  box-sizing: border-box;
}
:where(.ui-progressc) button {
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  font: inherit;
  letter-spacing: inherit;
  color: inherit;
  cursor: pointer;
}

/* Header: the title and a quiet counter */
.ui-progressc__head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  padding: 0 10px;
}
.ui-progressc__title {
  margin: 0;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--ui-pgc-strong);
  font-size: 15px;
  font-weight: 500;
  line-height: 24px;
}
.ui-progressc__count {
  font-size: 12px;
  line-height: 16px;
  color: var(--ui-pgc-muted);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
/* The number rolls in from below whenever it changes */
.ui-progressc__digit {
  display: inline-block;
  color: var(--ui-pgc-ink);
  animation: ui-progressc-roll 560ms var(--ui-pgc-ease);
}

/* A thin blue bar on a gray track */
.ui-progressc__bar {
  position: relative;
  height: 4px;
  margin: 10px 10px 8px;
  border-radius: 2px;
  background: var(--ui-pgc-track);
  overflow: hidden;
}
.ui-progressc__fill {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: var(--ui-pgc-accent);
  transform-origin: 0 50%;
  overflow: hidden;
  transition: transform 1100ms var(--ui-pgc-ease);
}
/* A light band – always lighter than the bar – sweeps across */
.ui-progressc__shine {
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, transparent 30%, var(--ui-pgc-shine) 50%, transparent 70%) 0 0 / 220% 100%
    no-repeat;
  animation: ui-progressc-shine 1400ms ease-out both;
}

.ui-progressc__list {
  display: grid;
  /* One column that never grows past the card, so long labels shorten instead of pushing rows out */
  grid-template-columns: minmax(0, 1fr);
  gap: 0;
  margin: 0;
  padding: 0;
  list-style: none;
}
/* On mount the card settles in, then the rows fade up one after another */
.ui-progressc {
  animation: ui-progressc-in 520ms var(--ui-pgc-ease) both;
}
.ui-progressc__list > li {
  position: relative;
  animation: ui-progressc-row-in 640ms var(--ui-pgc-ease) both;
}

.ui-progressc__step {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 6px 10px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  background: transparent;
  font-size: 13px;
  line-height: 20px;
  text-align: left;
  transition: background-color 90ms ease-out;
}
.ui-progressc__step:hover {
  background: var(--ui-pgc-hover);
}
.ui-progressc__step:focus-visible {
  outline: 2px solid var(--ui-pgc-focus);
  outline-offset: -2px;
}

/* Checkbox: a hairline ring that fills blue and pops, then the tick draws itself */
.ui-progressc__check {
  position: relative;
  flex: none;
  display: grid;
  place-items: center;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: transparent;
  box-shadow: inset 0 0 0 1px var(--ui-pgc-ring);
  transition:
    background-color 220ms var(--ui-pgc-ease),
    box-shadow 220ms var(--ui-pgc-ease);
}
.ui-progressc__check svg {
  width: 12px;
  height: 12px;
  fill: none;
  stroke: var(--ui-pgc-on-accent);
  stroke-width: 2.2;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  transition: stroke-dashoffset 120ms ease-in;
}
.ui-progressc__step[aria-checked="true"] .ui-progressc__check {
  background: var(--ui-pgc-accent);
  box-shadow: inset 0 0 0 1px transparent;
  animation: ui-progressc-pop 560ms var(--ui-pgc-ease);
}
.ui-progressc__step[aria-checked="true"] .ui-progressc__check svg {
  stroke-dashoffset: 0;
  transition: stroke-dashoffset 420ms var(--ui-pgc-ease) 160ms;
}

/* Label: grays out while a thin line strikes through it */
.ui-progressc__label {
  flex: 1;
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: color 300ms ease;
}
.ui-progressc__label > span {
  background: linear-gradient(var(--ui-pgc-faint), var(--ui-pgc-faint)) 0 60% / 0% 1px no-repeat;
  transition: background-size 380ms var(--ui-pgc-ease);
}
.ui-progressc__step[aria-checked="true"] .ui-progressc__label {
  color: var(--ui-pgc-muted);
}
.ui-progressc__step[aria-checked="true"] .ui-progressc__label > span {
  background-size: 100% 1px;
  transition: background-size 620ms var(--ui-pgc-ease) 220ms;
}

.ui-progressc__icon {
  flex: none;
  display: grid;
  place-items: center;
  width: 16px;
  height: 16px;
  color: var(--ui-pgc-icon);
  transition: opacity 300ms ease;
}
/* Any icon – an svg or an image of any shape – fits its 16px tile */
.ui-progressc__icon {
  overflow: hidden;
}
.ui-progressc__icon > :is(svg, img) {
  width: 100%;
  height: 100%;
  object-fit: contain;
}
.ui-progressc__step[aria-checked="true"] .ui-progressc__icon {
  opacity: 0.45;
}

/* Touch screens: taller rows */
@media (pointer: coarse) {
  .ui-progressc__step {
    padding-top: 10px;
    padding-bottom: 10px;
  }
}
/* Narrow cards: a little less inset */
@container (max-width: 300px) {
  .ui-progressc__head { padding: 0 8px; }
  .ui-progressc__bar { margin-left: 8px; margin-right: 8px; }
  .ui-progressc__step { padding-left: 8px; padding-right: 8px; }
}

@keyframes ui-progressc-pop {
  0% { transform: scale(0.9); }
  60% { transform: scale(1.08); }
  100% { transform: scale(1); }
}
@keyframes ui-progressc-in {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
}
@keyframes ui-progressc-row-in {
  from {
    opacity: 0;
    filter: blur(3px);
    transform: translateY(8px);
  }
}
@keyframes ui-progressc-roll {
  from { opacity: 0; transform: translateY(60%); }
  to { opacity: 1; transform: none; }
}
@keyframes ui-progressc-shine {
  from { background-position: 120% 0; opacity: 1; }
  to { background-position: -20% 0; opacity: 0; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-progressc,
  .ui-progressc *,
  .ui-progressc *::before,
  .ui-progressc *::after {
    animation: none !important;
    transition-duration: 1ms !important;
    transition-delay: 0ms !important;
  }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-progressc {
  --ui-pgc-card: var(--aui-surface, #1c1c1e);
  --ui-pgc-strong: var(--aui-ink, #ffffff);
  --ui-pgc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-pgc-muted: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-pgc-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.3));
  --ui-pgc-icon: var(--aui-muted, rgba(255, 255, 255, 0.5));
  --ui-pgc-ring: var(--aui-border-strong, rgba(255, 255, 255, 0.24));
  --ui-pgc-track: rgba(255, 255, 255, 0.08);
  --ui-pgc-hover: var(--aui-subtle, rgba(255, 255, 255, 0.04));
  --ui-pgc-accent: var(--aui-blue, #4fb0fe);
  --ui-pgc-on-accent: #ffffff;
  --ui-pgc-shine: #ffffff;
  --ui-pgc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  --ui-pgc-shadow: var(--aui-shadow-card, 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.4));
}
`;ne("j",Object.freeze(Object.defineProperty({__proto__:null,ProgressTracker:Ei},Symbol.toStringTag,{value:"Module"})));function Li({title:t="Getting started",steps:i,autoPlay:f=!1,interval:M=2200,onChange:v,className:I}){const[y,d]=s.useState(()=>new Set(i.filter(o=>o.done).map(o=>o.id))),[_,j]=s.useState(f),$=s.useRef(new Set(i.map(o=>o.id))),L=i.map(o=>o.id).join("|");s.useEffect(()=>{const o=i.filter(r=>!$.current.has(r.id));o.forEach(r=>$.current.add(r.id)),o.some(r=>r.done)&&d(r=>new Set([...r,...o.filter(n=>n.done).map(n=>n.id)]))},[L]);const h=i.length,m=i.filter(o=>y.has(o.id)).length,E=h?m/h:0,l=o=>{const r=new Set(y);r.has(o)?r.delete(o):r.add(o),d(r),v?.(i.map(n=>({...n,done:r.has(n.id)})))};return s.useEffect(()=>{if(!_)return;const o=i.find(n=>!y.has(n.id)),r=window.setTimeout(()=>{o?l(o.id):d(new Set(i.filter(n=>n.done).map(n=>n.id)))},o?M:M*2);return()=>clearTimeout(r)},[_,y]),e.jsxs("div",{className:["ui-progress",I].filter(Boolean).join(" "),"data-complete":m===h||void 0,onPointerDown:()=>j(!1),onKeyDown:()=>j(!1),children:[e.jsx("style",{href:"ui-progress-tracker",precedence:"default",children:Ri}),e.jsxs("div",{className:"ui-progress__head",children:[e.jsx("h3",{className:"ui-progress__title",dir:"auto",title:t,children:t}),e.jsxs("span",{className:"ui-progress__count","aria-hidden":"true",children:[e.jsx("span",{className:"ui-progress__digit",children:Te.format(m)},m),"/",Te.format(h)]})]}),e.jsx("div",{className:"ui-progress__bar",role:"progressbar","aria-label":t,"aria-valuemin":0,"aria-valuemax":h,"aria-valuenow":m,"aria-valuetext":`${Te.format(m)} of ${Te.format(h)} done`,children:e.jsx("span",{className:"ui-progress__fill",style:{transform:`scaleX(${E})`},children:e.jsx("span",{className:"ui-progress__shine"},m)})}),e.jsx("ul",{className:"ui-progress__list",children:i.map((o,r)=>{const n=y.has(o.id);return e.jsx("li",{style:{animationDelay:`${180+Math.min(r,12)*90}ms`},children:e.jsxs("button",{type:"button",role:"checkbox","aria-checked":n,className:"ui-progress__step",onClick:()=>l(o.id),children:[e.jsx("span",{className:"ui-progress__check","aria-hidden":"true",children:e.jsx("svg",{viewBox:"0 0 24 24",children:e.jsx("path",{d:"M6.5 12.5l3.5 3.5 7.5-8",pathLength:1})})}),e.jsx("span",{className:"ui-progress__label",title:o.label||void 0,children:e.jsx("span",{dir:"auto",children:o.label||" "})}),o.icon&&e.jsx("span",{className:"ui-progress__icon","aria-hidden":"true",children:o.icon})]})},o.id)})})]})}const Te=new Intl.NumberFormat("en"),Ri=`
/* Colors and motion as variables – override them on .ui-progress (see Theming in the docs) */
.ui-progress {
  --ui-pg-card: var(--aui-surface, #ffffff);
  --ui-pg-line: var(--aui-border, #e5e5e5);
  --ui-pg-ink: var(--aui-ink, #171717);
  --ui-pg-muted: var(--aui-muted, #a3a3a3);
  --ui-pg-ring: var(--aui-border-strong, #8f8f8f);
  --ui-pg-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-pg-track: #f0f0f0;
  --ui-pg-hover: var(--aui-subtle, #f7f7f7);
  --ui-pg-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  --ui-pg-pop: cubic-bezier(0.34, 1.56, 0.64, 1);

  box-sizing: border-box;
  width: 100%;
  max-width: 360px;
  padding: 22px 16px 14px;
  background: var(--ui-pg-card);
  border: 1px solid var(--ui-pg-line);
  border-radius: calc(var(--aui-radius-lg, 16px) + 4px);
  box-shadow:
    0 1px 2px rgba(0, 0, 0, 0.03),
    0 8px 24px rgba(0, 0, 0, 0.035);
  font-family: var(--aui-font, "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  color: var(--ui-pg-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-progress *,
.ui-progress *::before,
.ui-progress *::after {
  box-sizing: border-box;
}

.ui-progress__head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  padding: 0 6px;
}
.ui-progress__title {
  margin: 0;
  min-width: 0;
  overflow-wrap: anywhere;
  font-size: 16px;
  font-weight: 500;
  letter-spacing: -0.01em;
}
.ui-progress__count {
  font-size: 14px;
  color: var(--ui-pg-muted);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
/* The number rolls in from below whenever it changes */
.ui-progress__digit {
  display: inline-block;
  animation: ui-progress-roll 560ms var(--ui-pg-ease);
}

.ui-progress__bar {
  position: relative;
  height: 8px;
  margin: 16px 6px 12px;
  border-radius: 999px;
  background: var(--ui-pg-track);
  overflow: hidden;
}
.ui-progress__fill {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: var(--ui-pg-ink);
  transform-origin: 0 50%;
  overflow: hidden;
  transition: transform 1100ms var(--ui-pg-ease);
}
.ui-progress__shine {
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, transparent 30%, rgba(255, 255, 255, 0.28) 50%, transparent 70%) 0 0 / 220% 100%
    no-repeat;
  animation: ui-progress-shine 1400ms ease-out both;
}

.ui-progress__list {
  display: grid;
  /* One column that never grows past the card, so long labels shorten instead of pushing rows out */
  grid-template-columns: minmax(0, 1fr);
  gap: 2px;
  margin: 0;
  padding: 0;
  list-style: none;
}
/* On mount the card settles in, then the rows fade up one after another */
.ui-progress {
  animation: ui-progress-in 520ms var(--ui-pg-ease) both;
}
.ui-progress__list > li {
  position: relative;
  animation: ui-progress-row-in 640ms var(--ui-pg-ease) both;
}

.ui-progress__step {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  margin: 0;
  padding: 9px 6px;
  border: 0;
  border-radius: calc(var(--aui-radius-sm, 7px) + 5px);
  background: transparent;
  font: inherit;
  font-size: 15px;
  line-height: 1.45;
  color: inherit;
  text-align: left;
  cursor: pointer;
  transition: background-color 160ms ease;
}
.ui-progress__step:hover {
  background: var(--ui-pg-hover);
}
.ui-progress__step:focus-visible {
  outline: 2px solid var(--ui-pg-focus);
  outline-offset: -2px;
}

/* Checkbox: the ring fills and pops, then the tick draws itself */
.ui-progress__check {
  position: relative;
  flex: none;
  display: grid;
  place-items: center;
  width: 20px;
  height: 20px;
  border: 1.5px solid var(--ui-pg-ring);
  border-radius: 50%;
  background: transparent;
  transition:
    background-color 220ms var(--ui-pg-ease),
    border-color 220ms var(--ui-pg-ease);
}
.ui-progress__check svg {
  width: 14px;
  height: 14px;
  fill: none;
  stroke: var(--aui-on-primary, #ffffff);
  stroke-width: 2.4;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  transition: stroke-dashoffset 120ms ease-in;
}
.ui-progress__step[aria-checked="true"] .ui-progress__check {
  background: var(--aui-primary, var(--ui-pg-ink));
  border-color: var(--aui-primary, var(--ui-pg-ink));
  animation: ui-progress-pop 560ms var(--ui-pg-ease);
}
.ui-progress__step[aria-checked="true"] .ui-progress__check svg {
  stroke-dashoffset: 0;
  transition: stroke-dashoffset 420ms var(--ui-pg-ease) 160ms;
}

/* Label: grays out while a line strikes through it, line by line */
.ui-progress__label {
  flex: 1;
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: color 300ms ease;
}
.ui-progress__label > span {
  background: linear-gradient(currentColor, currentColor) 0 58% / 0% 1.5px no-repeat;
  transition: background-size 380ms var(--ui-pg-ease);
}
.ui-progress__step[aria-checked="true"] .ui-progress__label {
  color: var(--ui-pg-muted);
}
.ui-progress__step[aria-checked="true"] .ui-progress__label > span {
  background-size: 100% 1.5px;
  transition: background-size 620ms var(--ui-pg-ease) 220ms;
}

.ui-progress__icon {
  flex: none;
  display: grid;
  place-items: center;
  width: 18px;
  height: 18px;
  transition: opacity 300ms ease;
}
/* Any icon – an svg or an image of any shape – fits its 16px tile */
.ui-progress__icon {
  overflow: hidden;
}
.ui-progress__icon > :is(svg, img) {
  width: 100%;
  height: 100%;
  object-fit: contain;
}
.ui-progress__step[aria-checked="true"] .ui-progress__icon {
  opacity: 0.45;
}

@keyframes ui-progress-pop {
  0% { transform: scale(0.9); }
  60% { transform: scale(1.06); }
  100% { transform: scale(1); }
}
@keyframes ui-progress-in {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
}
@keyframes ui-progress-row-in {
  from {
    opacity: 0;
    filter: blur(3px);
    transform: translateY(8px);
  }
}
@keyframes ui-progress-roll {
  from { opacity: 0; transform: translateY(60%); }
  to { opacity: 1; transform: none; }
}
@keyframes ui-progress-shine {
  from { background-position: 120% 0; opacity: 1; }
  to { background-position: -20% 0; opacity: 0; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-progress,
  .ui-progress *,
  .ui-progress *::before,
  .ui-progress *::after {
    animation: none !important;
    transition-duration: 1ms !important;
    transition-delay: 0ms !important;
  }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-progress {
  --ui-pg-card: var(--aui-surface, #232326);
  --ui-pg-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-pg-ink: var(--aui-ink, #ededed);
  --ui-pg-muted: var(--aui-muted, #8f8f8f);
  --ui-pg-ring: var(--aui-border-strong, #6b6b70);
  --ui-pg-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  --ui-pg-track: rgba(255, 255, 255, 0.1);
  --ui-pg-hover: var(--aui-subtle, #2a2a2d);
  box-shadow:
    var(--aui-shadow-card, 0 1px 2px rgba(0, 0, 0, 0.4),
    0 8px 24px rgba(0, 0, 0, 0.35));
}
/* The filled check is light in dark mode, so the tick turns dark */
:where(.dark, [data-theme="dark"]) .ui-progress__check svg { stroke: var(--aui-on-primary, #121213); }
:where(.dark, [data-theme="dark"]) .ui-progress__shine {
  background-image: linear-gradient(90deg, transparent 30%, rgba(255, 255, 255, 0.7) 50%, transparent 70%);
}
`;ne("k",Object.freeze(Object.defineProperty({__proto__:null,ProgressTracker:Li},Symbol.toStringTag,{value:"Module"})));function Di(t){return e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-rating-clean",precedence:"default",children:Wi}),t.variant==="thumbs"?e.jsx(Fi,{...t}):e.jsx(Bi,{...t})]})}const Ai=new Intl.NumberFormat("en",{maximumFractionDigits:1}),Pi=(t,i)=>`${Ai.format(t)} out of ${i}`;function Bi({variant:t,value:i,defaultValue:f=null,onValueChange:M,max:v=5,readOnly:I,disabled:y,size:d="md",allowClear:_=!0,getValueLabel:j=Pi,name:$,className:L,...h}){const[m,E]=ut(i,f,M),[l,o]=s.useState(null),[r,n]=s.useState({upTo:0,n:0}),g=Math.min(50,Math.max(1,Math.floor(Number(v)||5))),w=Array.from({length:g},(p,C)=>C+1),b=["ui-rtgc",L].filter(Boolean).join(" "),T=d==="sm"||d==="lg"?d:"md";if(I){const p=typeof m=="number"&&Number.isFinite(m)?Math.min(g,Math.max(0,m)):null,C=p==null?0:Math.round(p*2)/2;return e.jsx("div",{...h,role:"img","aria-label":h["aria-label"]??(p==null?"No rating":j(p,g)),className:b,"data-size":T,"data-readonly":"",children:w.map(S=>e.jsx("span",{className:"ui-rtgc__star",children:e.jsx(st,{fill:Math.min(1,Math.max(0,C-(S-1)))})},S))})}const x=typeof m=="number"?Math.min(g,Math.max(1,Math.round(m))):null,R=l??x??0,U=p=>{E(p),p!=null&&n(C=>({upTo:p,n:C.n+1}))},k=p=>{if((p.key==="Delete"||p.key==="Backspace")&&_){p.preventDefault(),U(null);return}const C=getComputedStyle(p.currentTarget).direction==="rtl",S=x??0,A=p.key==="Home"?1:p.key==="End"?g:p.key==="ArrowUp"||p.key===(C?"ArrowLeft":"ArrowRight")?S+1:p.key==="ArrowDown"||p.key===(C?"ArrowRight":"ArrowLeft")?S-1:null;if(A==null)return;p.preventDefault();const H=Math.min(g,Math.max(1,A));o(null),U(H),p.currentTarget.parentElement?.children[H-1]?.focus()};return e.jsxs("div",{...h,role:"radiogroup","aria-label":h["aria-label"]??(h["aria-labelledby"]?void 0:"Rating"),"aria-disabled":y||void 0,className:b,"data-size":T,"data-disabled":y||void 0,onPointerLeave:p=>{o(null),h.onPointerLeave?.(p)},children:[w.map(p=>{const C=r.n>0&&p<=r.upTo&&p<=(x??0);return e.jsx("button",{type:"button",role:"radio",className:"ui-rtgc__star","aria-checked":x===p,"aria-label":j(p,g),tabIndex:p===(x??1)?0:-1,disabled:y,"data-hover":l===p||void 0,onPointerEnter:S=>{S.pointerType==="mouse"&&o(p)},onClick:()=>U(x===p&&_?null:p),onKeyDown:k,children:e.jsx(st,{fill:p<=R?1:0,pop:C,delay:(p-1)*40,preview:l!=null},C?`pop-${r.n}`:"rest")},p)}),$&&e.jsx("input",{type:"hidden",name:$,value:x??""})]})}const ot="M13.7276 3.44418L15.4874 6.99288C15.7274 7.48687 16.3673 7.9607 16.9073 8.05143L20.0969 8.58575C22.1367 8.92853 22.6167 10.4206 21.1468 11.8925L18.6671 14.3927C18.2471 14.8161 18.0172 15.6327 18.1471 16.2175L18.8571 19.3125C19.417 21.7623 18.1271 22.71 15.9774 21.4296L12.9877 19.6452C12.4478 19.3226 11.5579 19.3226 11.0079 19.6452L8.01827 21.4296C5.8785 22.71 4.57865 21.7522 5.13859 19.3125L5.84851 16.2175C5.97849 15.6327 5.74852 14.8161 5.32856 14.3927L2.84884 11.8925C1.389 10.4206 1.85895 8.92853 3.89872 8.58575L7.08837 8.05143C7.61831 7.9607 8.25824 7.48687 8.49821 6.99288L10.258 3.44418C11.2179 1.51861 12.7777 1.51861 13.7276 3.44418Z";function st({fill:t,pop:i,delay:f=0,preview:M}){return e.jsxs("span",{className:"ui-rtgc__glyph","data-pop":i||void 0,"data-preview":M||void 0,style:{"--ui-rtgc-f":t,animationDelay:`${f}ms`},"aria-hidden":"true",children:[e.jsx("svg",{viewBox:"0 0 24 24",className:"ui-rtgc__empty",focusable:"false",children:e.jsx("path",{d:ot,fill:"currentColor",stroke:"currentColor",strokeWidth:"1.5",strokeLinejoin:"round"})}),t>0&&e.jsx("svg",{viewBox:"0 0 24 24",className:"ui-rtgc__fill",focusable:"false",children:e.jsx("path",{d:ot,fill:"currentColor",stroke:"currentColor",strokeWidth:"1.5",strokeLinejoin:"round"})})]})}function Fi({variant:t,value:i,defaultValue:f=null,onValueChange:M,labels:v,readOnly:I,disabled:y,size:d="md",allowClear:_=!0,name:j,className:$,...L}){const[h,m]=ut(i,f,M),[E,l]=s.useState(0),o=["ui-rtgc","ui-rtgc--thumbs",$].filter(Boolean).join(" "),r=d==="sm"||d==="lg"?d:"md",n={up:v?.up??"Good response",down:v?.down??"Bad response"},g=h==="up"||h==="down"?h:null,w=b=>{m(b),b&&l(T=>T+1)};return I?e.jsx("div",{...L,role:"img","aria-label":L["aria-label"]??(g?`Rated: ${n[g]}`:"Not rated"),className:o,"data-size":r,"data-readonly":"",children:["up","down"].map(b=>e.jsx("span",{className:"ui-rtgc__thumb","data-on":g===b||void 0,children:e.jsx(ct,{down:b==="down",solid:g===b})},b))}):e.jsxs("div",{...L,role:"radiogroup","aria-label":L["aria-label"]??(L["aria-labelledby"]?void 0:"Rate this response"),"aria-disabled":y||void 0,className:o,"data-size":r,"data-disabled":y||void 0,children:[["up","down"].map(b=>e.jsx("button",{type:"button",role:"radio",className:"ui-rtgc__thumb","aria-checked":g===b,"aria-label":n[b],title:n[b],tabIndex:b===(g??"up")?0:-1,disabled:y,"data-on":g===b||void 0,onClick:()=>w(g===b&&_?null:b),onKeyDown:T=>{if((T.key==="Delete"||T.key==="Backspace")&&_){T.preventDefault(),w(null);return}if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"].includes(T.key))return;T.preventDefault();const x=T.key==="Home"?"up":T.key==="End"||b==="up"?"down":"up";w(x),T.currentTarget.parentElement?.children[x==="up"?0:1]?.focus()},children:e.jsx(ct,{down:b==="down",solid:g===b,pop:g===b&&E>0},g===b?`pop-${E}`:"rest")},b)),j&&e.jsx("input",{type:"hidden",name:j,value:g??""})]})}const Hi=["M2 12.5C2 11.3954 2.89543 10.5 4 10.5C5.65685 10.5 7 11.8431 7 13.5V17.5C7 19.1569 5.65685 20.5 4 20.5C2.89543 20.5 2 19.6046 2 18.5V12.5Z","M15.4787 7.80626L15.2124 8.66634C14.9942 9.37111 14.8851 9.72349 14.969 10.0018C15.0369 10.2269 15.1859 10.421 15.389 10.5487C15.64 10.7065 16.0197 10.7065 16.7791 10.7065H17.1831C19.7532 10.7065 21.0382 10.7065 21.6452 11.4673C21.7145 11.5542 21.7762 11.6467 21.8296 11.7437C22.2965 12.5921 21.7657 13.7351 20.704 16.0211C19.7297 18.1189 19.2425 19.1678 18.338 19.7852C18.2505 19.8449 18.1605 19.9013 18.0683 19.9541C17.116 20.5 15.9362 20.5 13.5764 20.5H13.0646C10.2057 20.5 8.77628 20.5 7.88814 19.6395C7 18.7789 7 17.3939 7 14.6239V13.6503C7 12.1946 7 11.4668 7.25834 10.8006C7.51668 10.1344 8.01135 9.58664 9.00069 8.49112L13.0921 3.96056C13.1947 3.84694 13.246 3.79012 13.2913 3.75075C13.7135 3.38328 14.3652 3.42464 14.7344 3.84235C14.774 3.8871 14.8172 3.94991 14.9036 4.07554C15.0388 4.27205 15.1064 4.37031 15.1654 4.46765C15.6928 5.33913 15.8524 6.37436 15.6108 7.35715C15.5838 7.46692 15.5488 7.5801 15.4787 7.80626Z"],Oi=["M2 11.5C2 12.6046 2.89543 13.5 4 13.5C5.65685 13.5 7 12.1569 7 10.5V6.5C7 4.84315 5.65685 3.5 4 3.5C2.89543 3.5 2 4.39543 2 5.5V11.5Z","M15.4787 16.1937L15.2124 15.3337C14.9942 14.6289 14.8851 14.2765 14.969 13.9982C15.0369 13.7731 15.1859 13.579 15.389 13.4513C15.64 13.2935 16.0197 13.2935 16.7791 13.2935H17.1831C19.7532 13.2935 21.0382 13.2935 21.6452 12.5327C21.7145 12.4458 21.7762 12.3533 21.8296 12.2563C22.2965 11.4079 21.7657 10.2649 20.704 7.9789C19.7297 5.88111 19.2425 4.83222 18.338 4.21485C18.2505 4.15508 18.1605 4.0987 18.0683 4.04586C17.116 3.5 15.9362 3.5 13.5764 3.5H13.0646C10.2057 3.5 8.77628 3.5 7.88814 4.36053C7 5.22106 7 6.60607 7 9.37607V10.3497C7 11.8054 7 12.5332 7.25834 13.1994C7.51668 13.8656 8.01135 14.4134 9.00069 15.5089L13.0921 20.0394C13.1947 20.1531 13.246 20.2099 13.2913 20.2493C13.7135 20.6167 14.3652 20.5754 14.7344 20.1577C14.774 20.1129 14.8172 20.0501 14.9036 19.9245C15.0388 19.728 15.1064 19.6297 15.1654 19.5323C15.6928 18.6609 15.8524 17.6256 15.6108 16.6429C15.5838 16.5331 15.5488 16.4199 15.4787 16.1937Z"];function ct({down:t,solid:i,pop:f}){return e.jsx("svg",{viewBox:"0 0 24 24",className:"ui-rtgc__icon","data-down":t||void 0,"data-pop":f||void 0,focusable:"false","aria-hidden":"true",children:(t?Oi:Hi).map((M,v)=>e.jsx("path",{d:M,fill:i?"currentColor":"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"},v))})}function ut(t,i,f){const[M,v]=s.useState(i),I=t!==void 0;return[I?t:M,d=>{I||v(d),f?.(d)}]}const Wi=`
/* Colors and motion as variables – override them on .ui-rtgc (see Theming in the docs) */
.ui-rtgc {
  --ui-rtgc-star: #e8b000;
  --ui-rtgc-empty: rgba(0, 0, 0, 0.1);
  --ui-rtgc-empty-hover: rgba(0, 0, 0, 0.16);
  --ui-rtgc-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-rtgc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-rtgc-wash: rgba(0, 0, 0, 0.04);
  --ui-rtgc-wash-on: rgba(0, 0, 0, 0.06);
  --ui-rtgc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-rtgc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

  /* A star's size, the space around it (its hit area) and a thumb button's size */
  --s: 18px;
  --pad: 3px;
  --b: 28px;
  --i: 16px;

  display: inline-flex;
  align-items: center;
  gap: 2px;
  min-width: 0;
  max-width: 100%;
  flex-wrap: wrap;
  vertical-align: middle;
  -webkit-tap-highlight-color: transparent;
}
.ui-rtgc[data-size="sm"] { --s: 14px; --pad: 2px; --b: 24px; --i: 14px; gap: 1px; }
.ui-rtgc[data-size="lg"] { --s: 24px; --pad: 3px; --b: 32px; --i: 18px; }
.ui-rtgc[data-readonly] { gap: 2px; }
.ui-rtgc[data-readonly][data-size="sm"] { gap: 1px; }
.ui-rtgc[data-disabled] { opacity: 0.5; }

/* A star: its button is the glyph plus a little room, so the hit area is bigger than the star */
.ui-rtgc__star {
  display: grid;
  flex: none;
  place-items: center;
  margin: 0;
  padding: var(--pad);
  border: 0;
  border-radius: 6px;
  background: none;
  color: inherit;
  font: inherit;
  cursor: pointer;
}
.ui-rtgc[data-readonly] .ui-rtgc__star { padding: 0; cursor: default; }
.ui-rtgc__star:disabled { cursor: not-allowed; }
.ui-rtgc__star:focus-visible { outline: 2px solid var(--ui-rtgc-focus); outline-offset: 2px; }

.ui-rtgc__glyph { position: relative; display: block; width: var(--s); height: var(--s); transition: transform 160ms var(--ui-rtgc-ease); }
.ui-rtgc__glyph svg { position: absolute; inset: 0; display: block; width: 100%; height: 100%; overflow: visible; }
.ui-rtgc__empty { color: var(--ui-rtgc-empty); transition: color 140ms ease; }
/* The fill is a second star on top, clipped from the start side – whole, or half for a read-only 4.5 */
.ui-rtgc__fill { color: var(--ui-rtgc-star); clip-path: inset(0 calc((1 - var(--ui-rtgc-f)) * 100%) 0 0); }
.ui-rtgc:dir(rtl) .ui-rtgc__fill { clip-path: inset(0 0 0 calc((1 - var(--ui-rtgc-f)) * 100%)); }
.ui-rtgc__star:not(:disabled):hover .ui-rtgc__empty { color: var(--ui-rtgc-empty-hover); }
.ui-rtgc__star[data-hover] .ui-rtgc__glyph { transform: scale(1.12); }
.ui-rtgc__star:not(:disabled):active .ui-rtgc__glyph { transform: scale(0.9); }
/* A choice: the stars up to it pop one after the other */
.ui-rtgc__glyph[data-pop] { animation: ui-rtgc-pop 420ms var(--ui-rtgc-ease) both; }

/* Thumbs: two quiet icon buttons; the chosen one fills in ink and sits on a soft wash */
.ui-rtgc__thumb {
  display: grid;
  flex: none;
  place-items: center;
  width: var(--b);
  height: var(--b);
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 6px;
  background: none;
  color: var(--ui-rtgc-icon);
  font: inherit;
  cursor: pointer;
  transition: background-color 140ms ease, color 140ms ease;
}
.ui-rtgc[data-readonly] .ui-rtgc__thumb { width: auto; height: auto; cursor: default; }
.ui-rtgc[data-readonly] .ui-rtgc__thumb:not([data-on]) { opacity: 0.45; }
.ui-rtgc__thumb:not(:disabled):hover { background: var(--ui-rtgc-wash); color: var(--ui-rtgc-ink); }
.ui-rtgc__thumb[data-on] { color: var(--ui-rtgc-ink); }
.ui-rtgc:not([data-readonly]) .ui-rtgc__thumb[data-on] { background: var(--ui-rtgc-wash-on); }
.ui-rtgc__thumb:disabled { cursor: not-allowed; }
.ui-rtgc__thumb:focus-visible { outline: 2px solid var(--ui-rtgc-focus); outline-offset: 2px; }
.ui-rtgc__icon { display: block; width: var(--i); height: var(--i); }
.ui-rtgc__icon[data-pop] { animation: ui-rtgc-thumb 460ms var(--ui-rtgc-ease); transform-origin: 30% 70%; }
.ui-rtgc__icon[data-pop][data-down] { animation-name: ui-rtgc-thumb-down; transform-origin: 30% 30%; }

@keyframes ui-rtgc-pop { 0% { transform: scale(0.6); } 55% { transform: scale(1.22); } 100% { transform: scale(1); } }
@keyframes ui-rtgc-thumb { 0% { transform: scale(0.8) rotate(0); } 45% { transform: scale(1.18) rotate(-12deg); } 100% { transform: scale(1) rotate(0); } }
@keyframes ui-rtgc-thumb-down { 0% { transform: scale(0.8) rotate(0); } 45% { transform: scale(1.18) rotate(12deg); } 100% { transform: scale(1) rotate(0); } }

/* Touch screens: a hit area of at least 32px per star and 36px per thumb */
@media (pointer: coarse) {
  .ui-rtgc { --pad: 7px; --b: 36px; }
  .ui-rtgc[data-size="sm"] { --pad: 9px; --b: 32px; }
  .ui-rtgc[data-size="lg"] { --pad: 6px; --b: 40px; }
  .ui-rtgc:not([data-readonly]) { gap: 0; }
  .ui-rtgc__star[data-hover] .ui-rtgc__glyph { transform: none; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-rtgc__glyph, .ui-rtgc__empty, .ui-rtgc__thumb { transition: none; }
  .ui-rtgc__glyph[data-pop], .ui-rtgc__icon[data-pop] { animation: none; }
  .ui-rtgc__star[data-hover] .ui-rtgc__glyph, .ui-rtgc__star:active .ui-rtgc__glyph { transform: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-rtgc {
  --ui-rtgc-star: #f0bd1a;
  --ui-rtgc-empty: rgba(255, 255, 255, 0.14);
  --ui-rtgc-empty-hover: rgba(255, 255, 255, 0.22);
  --ui-rtgc-icon: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-rtgc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-rtgc-wash: rgba(255, 255, 255, 0.06);
  --ui-rtgc-wash-on: rgba(255, 255, 255, 0.09);
  --ui-rtgc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;ne("r",Object.freeze(Object.defineProperty({__proto__:null,Rating:Di},Symbol.toStringTag,{value:"Module"})));function Ui(t){return e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-rating",precedence:"default",children:Gi}),t.variant==="thumbs"?e.jsx(Ki,{...t}):e.jsx(qi,{...t})]})}const Vi=new Intl.NumberFormat("en",{maximumFractionDigits:1}),Xi=(t,i)=>`${Vi.format(t)} out of ${i}`;function qi({variant:t,value:i,defaultValue:f=null,onValueChange:M,max:v=5,readOnly:I,disabled:y,size:d="md",allowClear:_=!0,getValueLabel:j=Xi,name:$,className:L,...h}){const[m,E]=ht(i,f,M),[l,o]=s.useState(null),[r,n]=s.useState({upTo:0,n:0}),g=Math.min(50,Math.max(1,Math.floor(Number(v)||5))),w=Array.from({length:g},(p,C)=>C+1),b=["ui-rtg",L].filter(Boolean).join(" "),T=d==="sm"||d==="lg"?d:"md";if(I){const p=typeof m=="number"&&Number.isFinite(m)?Math.min(g,Math.max(0,m)):null,C=p==null?0:Math.round(p*2)/2;return e.jsx("div",{...h,role:"img","aria-label":h["aria-label"]??(p==null?"No rating":j(p,g)),className:b,"data-size":T,"data-readonly":"",children:w.map(S=>e.jsx("span",{className:"ui-rtg__star",children:e.jsx(pt,{fill:Math.min(1,Math.max(0,C-(S-1)))})},S))})}const x=typeof m=="number"?Math.min(g,Math.max(1,Math.round(m))):null,R=l??x??0,U=p=>{E(p),p!=null&&n(C=>({upTo:p,n:C.n+1}))},k=p=>{if((p.key==="Delete"||p.key==="Backspace")&&_){p.preventDefault(),U(null);return}const C=getComputedStyle(p.currentTarget).direction==="rtl",S=x??0,A=p.key==="Home"?1:p.key==="End"?g:p.key==="ArrowUp"||p.key===(C?"ArrowLeft":"ArrowRight")?S+1:p.key==="ArrowDown"||p.key===(C?"ArrowRight":"ArrowLeft")?S-1:null;if(A==null)return;p.preventDefault();const H=Math.min(g,Math.max(1,A));o(null),U(H),p.currentTarget.parentElement?.children[H-1]?.focus()};return e.jsxs("div",{...h,role:"radiogroup","aria-label":h["aria-label"]??(h["aria-labelledby"]?void 0:"Rating"),"aria-disabled":y||void 0,className:b,"data-size":T,"data-disabled":y||void 0,onPointerLeave:p=>{o(null),h.onPointerLeave?.(p)},children:[w.map(p=>{const C=r.n>0&&p<=r.upTo&&p<=(x??0);return e.jsx("button",{type:"button",role:"radio",className:"ui-rtg__star","aria-checked":x===p,"aria-label":j(p,g),tabIndex:p===(x??1)?0:-1,disabled:y,"data-hover":l===p||void 0,onPointerEnter:S=>{S.pointerType==="mouse"&&o(p)},onClick:()=>U(x===p&&_?null:p),onKeyDown:k,children:e.jsx(pt,{fill:p<=R?1:0,pop:C,delay:(p-1)*40,preview:l!=null},C?`pop-${r.n}`:"rest")},p)}),$&&e.jsx("input",{type:"hidden",name:$,value:x??""})]})}const lt="M13.7276 3.44418L15.4874 6.99288C15.7274 7.48687 16.3673 7.9607 16.9073 8.05143L20.0969 8.58575C22.1367 8.92853 22.6167 10.4206 21.1468 11.8925L18.6671 14.3927C18.2471 14.8161 18.0172 15.6327 18.1471 16.2175L18.8571 19.3125C19.417 21.7623 18.1271 22.71 15.9774 21.4296L12.9877 19.6452C12.4478 19.3226 11.5579 19.3226 11.0079 19.6452L8.01827 21.4296C5.8785 22.71 4.57865 21.7522 5.13859 19.3125L5.84851 16.2175C5.97849 15.6327 5.74852 14.8161 5.32856 14.3927L2.84884 11.8925C1.389 10.4206 1.85895 8.92853 3.89872 8.58575L7.08837 8.05143C7.61831 7.9607 8.25824 7.48687 8.49821 6.99288L10.258 3.44418C11.2179 1.51861 12.7777 1.51861 13.7276 3.44418Z";function pt({fill:t,pop:i,delay:f=0,preview:M}){return e.jsxs("span",{className:"ui-rtg__glyph","data-pop":i||void 0,"data-preview":M||void 0,style:{"--ui-rtg-f":t,animationDelay:`${f}ms`},"aria-hidden":"true",children:[e.jsx("svg",{viewBox:"0 0 24 24",className:"ui-rtg__empty",focusable:"false",children:e.jsx("path",{d:lt,fill:"currentColor",stroke:"currentColor",strokeWidth:"1.5",strokeLinejoin:"round"})}),t>0&&e.jsx("svg",{viewBox:"0 0 24 24",className:"ui-rtg__fill",focusable:"false",children:e.jsx("path",{d:lt,fill:"currentColor",stroke:"currentColor",strokeWidth:"1.5",strokeLinejoin:"round"})})]})}function Ki({variant:t,value:i,defaultValue:f=null,onValueChange:M,labels:v,readOnly:I,disabled:y,size:d="md",allowClear:_=!0,name:j,className:$,...L}){const[h,m]=ht(i,f,M),[E,l]=s.useState(0),o=["ui-rtg","ui-rtg--thumbs",$].filter(Boolean).join(" "),r=d==="sm"||d==="lg"?d:"md",n={up:v?.up??"Good response",down:v?.down??"Bad response"},g=h==="up"||h==="down"?h:null,w=b=>{m(b),b&&l(T=>T+1)};return I?e.jsx("div",{...L,role:"img","aria-label":L["aria-label"]??(g?`Rated: ${n[g]}`:"Not rated"),className:o,"data-size":r,"data-readonly":"",children:["up","down"].map(b=>e.jsx("span",{className:"ui-rtg__thumb","data-on":g===b||void 0,children:e.jsx(dt,{down:b==="down",solid:g===b})},b))}):e.jsxs("div",{...L,role:"radiogroup","aria-label":L["aria-label"]??(L["aria-labelledby"]?void 0:"Rate this response"),"aria-disabled":y||void 0,className:o,"data-size":r,"data-disabled":y||void 0,children:[["up","down"].map(b=>e.jsx("button",{type:"button",role:"radio",className:"ui-rtg__thumb","aria-checked":g===b,"aria-label":n[b],title:n[b],tabIndex:b===(g??"up")?0:-1,disabled:y,"data-on":g===b||void 0,onClick:()=>w(g===b&&_?null:b),onKeyDown:T=>{if((T.key==="Delete"||T.key==="Backspace")&&_){T.preventDefault(),w(null);return}if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"].includes(T.key))return;T.preventDefault();const x=T.key==="Home"?"up":T.key==="End"||b==="up"?"down":"up";w(x),T.currentTarget.parentElement?.children[x==="up"?0:1]?.focus()},children:e.jsx(dt,{down:b==="down",solid:g===b,pop:g===b&&E>0},g===b?`pop-${E}`:"rest")},b)),j&&e.jsx("input",{type:"hidden",name:j,value:g??""})]})}const Yi=["M2 12.5C2 11.3954 2.89543 10.5 4 10.5C5.65685 10.5 7 11.8431 7 13.5V17.5C7 19.1569 5.65685 20.5 4 20.5C2.89543 20.5 2 19.6046 2 18.5V12.5Z","M15.4787 7.80626L15.2124 8.66634C14.9942 9.37111 14.8851 9.72349 14.969 10.0018C15.0369 10.2269 15.1859 10.421 15.389 10.5487C15.64 10.7065 16.0197 10.7065 16.7791 10.7065H17.1831C19.7532 10.7065 21.0382 10.7065 21.6452 11.4673C21.7145 11.5542 21.7762 11.6467 21.8296 11.7437C22.2965 12.5921 21.7657 13.7351 20.704 16.0211C19.7297 18.1189 19.2425 19.1678 18.338 19.7852C18.2505 19.8449 18.1605 19.9013 18.0683 19.9541C17.116 20.5 15.9362 20.5 13.5764 20.5H13.0646C10.2057 20.5 8.77628 20.5 7.88814 19.6395C7 18.7789 7 17.3939 7 14.6239V13.6503C7 12.1946 7 11.4668 7.25834 10.8006C7.51668 10.1344 8.01135 9.58664 9.00069 8.49112L13.0921 3.96056C13.1947 3.84694 13.246 3.79012 13.2913 3.75075C13.7135 3.38328 14.3652 3.42464 14.7344 3.84235C14.774 3.8871 14.8172 3.94991 14.9036 4.07554C15.0388 4.27205 15.1064 4.37031 15.1654 4.46765C15.6928 5.33913 15.8524 6.37436 15.6108 7.35715C15.5838 7.46692 15.5488 7.5801 15.4787 7.80626Z"],Zi=["M2 11.5C2 12.6046 2.89543 13.5 4 13.5C5.65685 13.5 7 12.1569 7 10.5V6.5C7 4.84315 5.65685 3.5 4 3.5C2.89543 3.5 2 4.39543 2 5.5V11.5Z","M15.4787 16.1937L15.2124 15.3337C14.9942 14.6289 14.8851 14.2765 14.969 13.9982C15.0369 13.7731 15.1859 13.579 15.389 13.4513C15.64 13.2935 16.0197 13.2935 16.7791 13.2935H17.1831C19.7532 13.2935 21.0382 13.2935 21.6452 12.5327C21.7145 12.4458 21.7762 12.3533 21.8296 12.2563C22.2965 11.4079 21.7657 10.2649 20.704 7.9789C19.7297 5.88111 19.2425 4.83222 18.338 4.21485C18.2505 4.15508 18.1605 4.0987 18.0683 4.04586C17.116 3.5 15.9362 3.5 13.5764 3.5H13.0646C10.2057 3.5 8.77628 3.5 7.88814 4.36053C7 5.22106 7 6.60607 7 9.37607V10.3497C7 11.8054 7 12.5332 7.25834 13.1994C7.51668 13.8656 8.01135 14.4134 9.00069 15.5089L13.0921 20.0394C13.1947 20.1531 13.246 20.2099 13.2913 20.2493C13.7135 20.6167 14.3652 20.5754 14.7344 20.1577C14.774 20.1129 14.8172 20.0501 14.9036 19.9245C15.0388 19.728 15.1064 19.6297 15.1654 19.5323C15.6928 18.6609 15.8524 17.6256 15.6108 16.6429C15.5838 16.5331 15.5488 16.4199 15.4787 16.1937Z"];function dt({down:t,solid:i,pop:f}){return e.jsx("svg",{viewBox:"0 0 24 24",className:"ui-rtg__icon","data-down":t||void 0,"data-pop":f||void 0,focusable:"false","aria-hidden":"true",children:(t?Zi:Yi).map((M,v)=>e.jsx("path",{d:M,fill:i?"currentColor":"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"},v))})}function ht(t,i,f){const[M,v]=s.useState(i),I=t!==void 0;return[I?t:M,d=>{I||v(d),f?.(d)}]}const Gi=`
/* Colors and motion as variables – override them on .ui-rtg (see Theming in the docs) */
.ui-rtg {
  --ui-rtg-star: #f5b000;
  --ui-rtg-empty: #e4e4e7;
  --ui-rtg-empty-hover: #d4d4d8;
  --ui-rtg-icon: var(--aui-muted, #8f8f8f);
  --ui-rtg-ink: var(--aui-ink, #171717);
  --ui-rtg-wash: #f4f4f5;
  --ui-rtg-wash-on: #ececee;
  --ui-rtg-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-rtg-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

  /* A star's size, the space around it (its hit area) and a thumb button's size */
  --s: 20px;
  --pad: 3px;
  --b: 32px;
  --i: 18px;

  display: inline-flex;
  align-items: center;
  gap: 2px;
  min-width: 0;
  max-width: 100%;
  flex-wrap: wrap;
  vertical-align: middle;
  -webkit-tap-highlight-color: transparent;
}
.ui-rtg[data-size="sm"] { --s: 16px; --pad: 2px; --b: 28px; --i: 16px; gap: 1px; }
.ui-rtg[data-size="lg"] { --s: 26px; --pad: 3px; --b: 36px; --i: 20px; }
.ui-rtg[data-readonly] { gap: 2px; }
.ui-rtg[data-readonly][data-size="sm"] { gap: 1px; }
.ui-rtg[data-disabled] { opacity: 0.5; }

/* A star: its button is the glyph plus a little room, so the hit area is bigger than the star */
.ui-rtg__star {
  display: grid;
  flex: none;
  place-items: center;
  margin: 0;
  padding: var(--pad);
  border: 0;
  border-radius: 8px;
  background: none;
  color: inherit;
  font: inherit;
  cursor: pointer;
}
.ui-rtg[data-readonly] .ui-rtg__star { padding: 0; cursor: default; }
.ui-rtg__star:disabled { cursor: not-allowed; }
.ui-rtg__star:focus-visible { outline: 2px solid var(--ui-rtg-focus); outline-offset: 2px; }

.ui-rtg__glyph { position: relative; display: block; width: var(--s); height: var(--s); transition: transform 160ms var(--ui-rtg-ease); }
.ui-rtg__glyph svg { position: absolute; inset: 0; display: block; width: 100%; height: 100%; overflow: visible; }
.ui-rtg__empty { color: var(--ui-rtg-empty); transition: color 140ms ease; }
/* The fill is a second star on top, clipped from the start side – whole, or half for a read-only 4.5 */
.ui-rtg__fill { color: var(--ui-rtg-star); clip-path: inset(0 calc((1 - var(--ui-rtg-f)) * 100%) 0 0); }
.ui-rtg:dir(rtl) .ui-rtg__fill { clip-path: inset(0 0 0 calc((1 - var(--ui-rtg-f)) * 100%)); }
.ui-rtg__star:not(:disabled):hover .ui-rtg__empty { color: var(--ui-rtg-empty-hover); }
.ui-rtg__star[data-hover] .ui-rtg__glyph { transform: scale(1.12); }
.ui-rtg__star:not(:disabled):active .ui-rtg__glyph { transform: scale(0.9); }
/* A choice: the stars up to it pop one after the other */
.ui-rtg__glyph[data-pop] { animation: ui-rtg-pop 420ms var(--ui-rtg-ease) both; }

/* Thumbs: two icon buttons; the chosen one fills in ink and sits on a gray wash */
.ui-rtg__thumb {
  display: grid;
  flex: none;
  place-items: center;
  width: var(--b);
  height: var(--b);
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 9px;
  background: none;
  color: var(--ui-rtg-icon);
  font: inherit;
  cursor: pointer;
  transition: background-color 140ms ease, color 140ms ease;
}
.ui-rtg[data-readonly] .ui-rtg__thumb { width: auto; height: auto; cursor: default; }
.ui-rtg[data-readonly] .ui-rtg__thumb:not([data-on]) { opacity: 0.45; }
.ui-rtg__thumb:not(:disabled):hover { background: var(--ui-rtg-wash); color: var(--ui-rtg-ink); }
.ui-rtg__thumb[data-on] { color: var(--ui-rtg-ink); }
.ui-rtg:not([data-readonly]) .ui-rtg__thumb[data-on] { background: var(--ui-rtg-wash-on); }
.ui-rtg__thumb:disabled { cursor: not-allowed; }
.ui-rtg__thumb:focus-visible { outline: 2px solid var(--ui-rtg-focus); outline-offset: 2px; }
.ui-rtg__icon { display: block; width: var(--i); height: var(--i); }
.ui-rtg__icon[data-pop] { animation: ui-rtg-thumb 460ms var(--ui-rtg-ease); transform-origin: 30% 70%; }
.ui-rtg__icon[data-pop][data-down] { animation-name: ui-rtg-thumb-down; transform-origin: 30% 30%; }

@keyframes ui-rtg-pop { 0% { transform: scale(0.6); } 55% { transform: scale(1.22); } 100% { transform: scale(1); } }
@keyframes ui-rtg-thumb { 0% { transform: scale(0.8) rotate(0); } 45% { transform: scale(1.18) rotate(-12deg); } 100% { transform: scale(1) rotate(0); } }
@keyframes ui-rtg-thumb-down { 0% { transform: scale(0.8) rotate(0); } 45% { transform: scale(1.18) rotate(12deg); } 100% { transform: scale(1) rotate(0); } }

/* Touch screens: a hit area of at least 32px per star and 36px per thumb */
@media (pointer: coarse) {
  .ui-rtg { --pad: 6px; --b: 40px; }
  .ui-rtg[data-size="sm"] { --pad: 8px; --b: 36px; }
  .ui-rtg[data-size="lg"] { --pad: 5px; --b: 44px; }
  .ui-rtg:not([data-readonly]) { gap: 0; }
  .ui-rtg__star[data-hover] .ui-rtg__glyph { transform: none; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-rtg__glyph, .ui-rtg__empty, .ui-rtg__thumb { transition: none; }
  .ui-rtg__glyph[data-pop], .ui-rtg__icon[data-pop] { animation: none; }
  .ui-rtg__star[data-hover] .ui-rtg__glyph, .ui-rtg__star:active .ui-rtg__glyph { transform: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-rtg {
  --ui-rtg-star: #f0bd1a;
  --ui-rtg-empty: #2e2e33;
  --ui-rtg-empty-hover: #3a3a40;
  --ui-rtg-icon: var(--aui-muted, #8b8b92);
  --ui-rtg-ink: var(--aui-ink, #ededed);
  --ui-rtg-wash: #232326;
  --ui-rtg-wash-on: #2a2a2e;
  --ui-rtg-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;ne("l",Object.freeze(Object.defineProperty({__proto__:null,Rating:Ui},Symbol.toStringTag,{value:"Module"})))})}}));
