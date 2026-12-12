System.register(["./runtime.js"],(function(G,zi){"use strict";var n,e;return{setters:[le=>{n=le.r,e=le.j}],execute:(function(){function le({open:t,onClose:i,children:C,side:A="bottom",align:d="start",offset:_=6,anchor:x,title:z,description:u,width:k,focusOnOpen:h=!0,unstyled:M,className:r,style:c,role:j="dialog",ref:m,...o}){const w=n.useId(),L=`${w}-title`,E=`${w}-desc`,D=n.useRef(null),p=n.useRef(i);p.current=i;const g=n.useRef(!t);t||(g.current=!0);const v=()=>x?.current??D.current?.parentElement??null,$=b=>!!b&&(!!D.current?.contains(b)||!!v()?.contains(b));if(n.useLayoutEffect(()=>{const b=D.current;if(!t||!b)return;Qe(b);const s=()=>{const f=v();f&&tt(b,f.getBoundingClientRect(),A,d,_)};s(),window.addEventListener("resize",s),window.addEventListener("scroll",s,!0);const N=typeof ResizeObserver>"u"?null:new ResizeObserver(s);return N?.observe(b),()=>{window.removeEventListener("resize",s),window.removeEventListener("scroll",s,!0),N?.disconnect(),et(b)}},[t,A,d,_]),n.useEffect(()=>{const b=D.current;if(!t||!b)return;h&&g.current&&!b.contains(document.activeElement)&&(Ge(b)??b).focus({preventScroll:!0});const s=we(v(),b);let N=b.contains(document.activeElement);const f=()=>N=!0,P=O=>N=!!O.relatedTarget&&b.contains(O.relatedTarget);return b.addEventListener("focusin",f),b.addEventListener("focusout",P),()=>{b.removeEventListener("focusin",f),b.removeEventListener("focusout",P),N&&Je(s)}},[t]),n.useEffect(()=>{if(!t)return;const b=f=>{$(f.target)||p.current()},s=f=>{if(f.key!=="Escape"||f.defaultPrevented)return;const P=f.target?.closest?.("[popover]");if(P&&P!==D.current&&D.current?.contains(P))return;f.preventDefault(),f.stopPropagation();const O=$(document.activeElement),y=we(v(),D.current);p.current(),O&&y?.focus({preventScroll:!0})},N=f=>{const P=f.relatedTarget;$(f.target)&&P&&!$(P)&&p.current()};return document.addEventListener("pointerdown",b,!0),window.addEventListener("keydown",s,!0),document.addEventListener("focusout",N),()=>{document.removeEventListener("pointerdown",b,!0),window.removeEventListener("keydown",s,!0),document.removeEventListener("focusout",N)}},[t]),!t)return null;const T=ie(z)||ie(u);return e.jsxs("div",{...o,ref:b=>{D.current=b,typeof m=="function"?m(b):m&&(m.current=b)},className:["ui-popc",r].filter(Boolean).join(" "),"data-unstyled":M||void 0,role:j,"aria-labelledby":ie(z)?L:o["aria-labelledby"],"aria-describedby":ie(u)?E:o["aria-describedby"],tabIndex:-1,popover:"manual","data-side":A,"data-align":d,style:k!=null?{...c,width:k,maxWidth:"calc(100vw - 16px)"}:c,children:[e.jsx("style",{href:"ui-popover-clean",precedence:"default",children:it}),T&&e.jsxs("div",{className:"ui-popc__head",children:[ie(z)&&e.jsx("p",{className:"ui-popc__title",id:L,children:z}),ie(u)&&e.jsx("p",{className:"ui-popc__desc",id:E,children:u})]}),C]})}const ie=t=>t!=null&&typeof t!="boolean"&&t!=="",Ge=t=>[...t.querySelectorAll("input, textarea, select, button, [href], [tabindex]")].find(i=>i.tabIndex>=0&&!i.disabled&&i.getClientRects().length>0);function we(t,i){if(!t)return null;if(t.matches("button, [href], input, [tabindex]"))return t;for(const C of t.querySelectorAll("button, [href], input, [tabindex]"))if(!i?.contains(C))return C;return null}const Je=t=>window.setTimeout(()=>{const i=document.activeElement;t?.isConnected&&(!i||i===document.body)&&t.focus({preventScroll:!0})});function Qe(t){"showPopover"in t&&!t.matches(":popover-open")&&t.showPopover()}function et(t){"hidePopover"in t&&t.isConnected&&t.matches(":popover-open")&&t.hidePopover()}function tt(t,i,C,A,d){const x=document.documentElement.clientWidth||window.innerWidth,z=window.innerHeight;t.style.maxHeight="";const u=t.offsetWidth,k=t.offsetHeight,h={bottom:z-i.bottom-d-8,top:i.top-d-8,right:x-i.right-d-8,left:i.left-d-8},M={top:"bottom",bottom:"top",left:"right",right:"left"};let r=C,c=A;h[r]<(r==="top"||r==="bottom"?k:u)&&h[M[r]]>h[r]&&(r=M[r]),(r==="left"||r==="right")&&h[r]<u&&(r=h.bottom>=h.top?"bottom":"top");let j,m;if(r==="top"||r==="bottom"){const o=Math.min(k,Math.max(120,h[r]));j=r==="bottom"?i.bottom+d:i.top-d-o,m=c==="start"?i.left:c==="end"?i.right-u:i.left+i.width/2-u/2,c==="start"&&m+u>x-8&&i.right-u>=8?(c="end",m=i.right-u):c==="end"&&m<8&&i.left+u<=x-8&&(c="start",m=i.left),m=Math.min(Math.max(8,m),x-8-u),k>o&&(t.style.maxHeight=`${o}px`)}else m=r==="right"?i.right+d:i.left-d-u,j=c==="start"?i.top:c==="end"?i.bottom-k:i.top+i.height/2-k/2,c==="start"&&j+k>z-8&&i.bottom-k>=8?(c="end",j=i.bottom-k):c==="end"&&j<8&&i.top+k<=z-8&&(c="start",j=i.top),j=Math.min(Math.max(8,j),Math.max(8,z-8-k)),k>z-16&&(t.style.maxHeight=`${z-16}px`);t.style.top=`${Math.round(j)}px`,t.style.left=`${Math.round(m)}px`,t.dataset.side=r,t.dataset.align=c}const it=`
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
`;G("p",Object.freeze(Object.defineProperty({__proto__:null,Popover:le},Symbol.toStringTag,{value:"Module"})));function rt({open:t,onClose:i,children:C,side:A="bottom",align:d="start",offset:_=6,anchor:x,title:z,description:u,width:k,focusOnOpen:h=!0,unstyled:M,className:r,style:c,role:j="dialog",ref:m,...o}){const w=n.useId(),L=`${w}-title`,E=`${w}-desc`,D=n.useRef(null),p=n.useRef(i);p.current=i;const g=n.useRef(!t);t||(g.current=!0);const v=()=>x?.current??D.current?.parentElement??null,$=b=>!!b&&(!!D.current?.contains(b)||!!v()?.contains(b));if(n.useLayoutEffect(()=>{const b=D.current;if(!t||!b)return;nt(b);const s=()=>{const f=v();f&&ct(b,f.getBoundingClientRect(),A,d,_)};s(),window.addEventListener("resize",s),window.addEventListener("scroll",s,!0);const N=typeof ResizeObserver>"u"?null:new ResizeObserver(s);return N?.observe(b),()=>{window.removeEventListener("resize",s),window.removeEventListener("scroll",s,!0),N?.disconnect(),ot(b)}},[t,A,d,_]),n.useEffect(()=>{const b=D.current;if(!t||!b)return;h&&g.current&&!b.contains(document.activeElement)&&(at(b)??b).focus({preventScroll:!0});const s=ye(v(),b);let N=b.contains(document.activeElement);const f=()=>N=!0,P=O=>N=!!O.relatedTarget&&b.contains(O.relatedTarget);return b.addEventListener("focusin",f),b.addEventListener("focusout",P),()=>{b.removeEventListener("focusin",f),b.removeEventListener("focusout",P),N&&st(s)}},[t]),n.useEffect(()=>{if(!t)return;const b=f=>{$(f.target)||p.current()},s=f=>{if(f.key!=="Escape"||f.defaultPrevented)return;const P=f.target?.closest?.("[popover]");if(P&&P!==D.current&&D.current?.contains(P))return;f.preventDefault(),f.stopPropagation();const O=$(document.activeElement),y=ye(v(),D.current);p.current(),O&&y?.focus({preventScroll:!0})},N=f=>{const P=f.relatedTarget;$(f.target)&&P&&!$(P)&&p.current()};return document.addEventListener("pointerdown",b,!0),window.addEventListener("keydown",s,!0),document.addEventListener("focusout",N),()=>{document.removeEventListener("pointerdown",b,!0),window.removeEventListener("keydown",s,!0),document.removeEventListener("focusout",N)}},[t]),!t)return null;const T=re(z)||re(u);return e.jsxs("div",{...o,ref:b=>{D.current=b,typeof m=="function"?m(b):m&&(m.current=b)},className:["ui-pop",r].filter(Boolean).join(" "),"data-unstyled":M||void 0,role:j,"aria-labelledby":re(z)?L:o["aria-labelledby"],"aria-describedby":re(u)?E:o["aria-describedby"],tabIndex:-1,popover:"manual","data-side":A,"data-align":d,style:k!=null?{...c,width:k,maxWidth:"calc(100vw - 16px)"}:c,children:[e.jsx("style",{href:"ui-popover",precedence:"default",children:ut}),T&&e.jsxs("div",{className:"ui-pop__head",children:[re(z)&&e.jsx("p",{className:"ui-pop__title",id:L,children:z}),re(u)&&e.jsx("p",{className:"ui-pop__desc",id:E,children:u})]}),C]})}const re=t=>t!=null&&typeof t!="boolean"&&t!=="",at=t=>[...t.querySelectorAll("input, textarea, select, button, [href], [tabindex]")].find(i=>i.tabIndex>=0&&!i.disabled&&i.getClientRects().length>0);function ye(t,i){if(!t)return null;if(t.matches("button, [href], input, [tabindex]"))return t;for(const C of t.querySelectorAll("button, [href], input, [tabindex]"))if(!i?.contains(C))return C;return null}const st=t=>window.setTimeout(()=>{const i=document.activeElement;t?.isConnected&&(!i||i===document.body)&&t.focus({preventScroll:!0})});function nt(t){"showPopover"in t&&!t.matches(":popover-open")&&t.showPopover()}function ot(t){"hidePopover"in t&&t.isConnected&&t.matches(":popover-open")&&t.hidePopover()}function ct(t,i,C,A,d){const x=document.documentElement.clientWidth||window.innerWidth,z=window.innerHeight;t.style.maxHeight="";const u=t.offsetWidth,k=t.offsetHeight,h={bottom:z-i.bottom-d-8,top:i.top-d-8,right:x-i.right-d-8,left:i.left-d-8},M={top:"bottom",bottom:"top",left:"right",right:"left"};let r=C,c=A;h[r]<(r==="top"||r==="bottom"?k:u)&&h[M[r]]>h[r]&&(r=M[r]),(r==="left"||r==="right")&&h[r]<u&&(r=h.bottom>=h.top?"bottom":"top");let j,m;if(r==="top"||r==="bottom"){const o=Math.min(k,Math.max(120,h[r]));j=r==="bottom"?i.bottom+d:i.top-d-o,m=c==="start"?i.left:c==="end"?i.right-u:i.left+i.width/2-u/2,c==="start"&&m+u>x-8&&i.right-u>=8?(c="end",m=i.right-u):c==="end"&&m<8&&i.left+u<=x-8&&(c="start",m=i.left),m=Math.min(Math.max(8,m),x-8-u),k>o&&(t.style.maxHeight=`${o}px`)}else m=r==="right"?i.right+d:i.left-d-u,j=c==="start"?i.top:c==="end"?i.bottom-k:i.top+i.height/2-k/2,c==="start"&&j+k>z-8&&i.bottom-k>=8?(c="end",j=i.bottom-k):c==="end"&&j<8&&i.top+k<=z-8&&(c="start",j=i.top),j=Math.min(Math.max(8,j),Math.max(8,z-8-k)),k>z-16&&(t.style.maxHeight=`${z-16}px`);t.style.top=`${Math.round(j)}px`,t.style.left=`${Math.round(m)}px`,t.dataset.side=r,t.dataset.align=c}const ut=`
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
`;G("a",Object.freeze(Object.defineProperty({__proto__:null,Popover:rt},Symbol.toStringTag,{value:"Module"})));const ke=new Intl.NumberFormat("en"),ze=t=>typeof t=="number"&&Number.isFinite(t)?t:0;function lt({name:t,email:i,avatar:C,items:A=ft,setup:d,className:_}){const x=n.useRef(null),z=(Array.isArray(A)?A:[]).filter(m=>!!m&&typeof m=="object"),[u,k]=n.useState(!1),h=typeof t=="string"?t.trim():"",[M,r]=n.useState(!1),c=n.useRef(null);n.useEffect(()=>{const m=c.current;if(!m)return;const o=new IntersectionObserver(([w])=>w.isIntersecting&&(r(!0),o.disconnect()),{threshold:.3});return o.observe(m),()=>o.disconnect()},[]);const j=m=>{const o=[...x.current?.querySelectorAll("button")??[]],w=o.indexOf(document.activeElement),L=m.key==="ArrowDown"?(w+1)%o.length:m.key==="ArrowUp"?(w-1+o.length)%o.length:m.key==="Home"?0:m.key==="End"?o.length-1:null;L!==null&&(m.preventDefault(),o[L]?.focus())};return e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-profile-menu-clean",precedence:"default",children:mt}),e.jsx("section",{ref:c,className:["ui-pmc",_].filter(Boolean).join(" "),"data-filled":M||void 0,children:e.jsxs("div",{className:"ui-pmc__card",children:[e.jsxs("header",{className:"ui-pmc__user",children:[e.jsx("span",{className:"ui-pmc__avatar",onErrorCapture:()=>k(!0),children:C&&!u?C:e.jsx(gt,{})}),e.jsxs("span",{className:"ui-pmc__who",children:[h&&e.jsx("span",{className:"ui-pmc__name",dir:"auto",title:h,children:h}),e.jsx("span",{className:"ui-pmc__email",dir:"auto",title:i,children:i})]})]}),e.jsx("div",{ref:x,className:"ui-pmc__items",role:"menu","aria-label":"Account",onKeyDown:j,children:z.map((m,o)=>e.jsxs("button",{type:"button",role:"menuitem",className:"ui-pmc__item",onClick:m.onSelect,children:[e.jsx("span",{className:"ui-pmc__icon",children:m.icon}),e.jsx("span",{className:"ui-pmc__label",dir:"auto",title:m.label,children:m.label}),m.badge&&e.jsx("span",{className:"ui-pmc__badge",dir:"auto",title:m.badge,children:m.badge})]},`${m.id}-${o}`))}),d&&e.jsx(dt,{...d})]})})]})}function dt({done:t,total:i,next:C,onContinue:A}){const d=Math.max(0,ze(i)),_=Math.min(d,Math.max(0,ze(t))),x=d>0?_/d:0,z=Math.round(x*100),u=C&&_<d;return e.jsxs("div",{className:"ui-pmc__setup",children:[e.jsxs("div",{className:"ui-pmc__setup-head",children:[e.jsx("span",{className:"ui-pmc__setup-title",children:"Profile setup"}),e.jsxs("span",{className:"ui-pmc__setup-count",children:[ke.format(_),"/",ke.format(d)]})]}),e.jsx("span",{className:"ui-pmc__track",role:"progressbar","aria-label":"Profile setup","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":z,children:e.jsx("span",{className:"ui-pmc__fill",style:{transform:`scaleX(${x})`}})}),u&&e.jsxs("button",{type:"button",className:"ui-pmc__next",onClick:A,children:[e.jsxs("span",{className:"ui-pmc__next-label",dir:"auto",title:C,children:[e.jsx("span",{className:"ui-pmc__next-hint",children:"Next:"})," ",C]}),e.jsx(ht,{})]})]})}const ne=({children:t})=>e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.1",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:t}),je=()=>e.jsxs(ne,{children:[e.jsx("path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"}),e.jsx("circle",{cx:"12",cy:"12",r:"3"})]}),pt=()=>e.jsx(ne,{children:e.jsx("path",{d:"m5 8 6 6M4 14l6-6 2-3M2 5h12M7 2h1M22 22l-5-10-5 10M14 18h6"})}),Ce=()=>e.jsxs(ne,{children:[e.jsx("path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"}),e.jsx("path",{d:"M14 2v4a2 2 0 0 0 2 2h4M16 13H8M16 17H8M10 9H8"})]}),Me=()=>e.jsxs(ne,{children:[e.jsx("rect",{x:"3",y:"3",width:"7",height:"7",rx:"1.5"}),e.jsx("rect",{x:"3",y:"14",width:"7",height:"7",rx:"1.5"}),e.jsx("rect",{x:"14",y:"14",width:"7",height:"7",rx:"1.5"}),e.jsx("path",{d:"M17.5 3v7M14 6.5h7"})]}),Ne=()=>e.jsx(ne,{children:e.jsx("path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"})}),gt=()=>e.jsxs("svg",{viewBox:"0 0 40 40","aria-hidden":"true",children:[e.jsx("circle",{cx:"20",cy:"20",r:"20",fill:"currentColor",opacity:"0.1"}),e.jsx("circle",{cx:"20",cy:"16",r:"4.75",fill:"currentColor"}),e.jsx("path",{d:"M11.5 28.25c.9-4 4.3-6.75 8.5-6.75s7.6 2.75 8.5 6.75c.15.7-.4 1.25-1.1 1.25H12.6c-.7 0-1.25-.55-1.1-1.25Z",fill:"currentColor"})]}),ht=()=>e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.1",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:e.jsx("path",{d:"M5 12h14M13 6l6 6-6 6"})}),ft=[{id:"settings",label:"Settings",icon:e.jsx(je,{})},{id:"docs",label:"Docs",icon:e.jsx(Ce,{})},{id:"apps",label:"Apps",icon:e.jsx(Me,{}),badge:"New"},{id:"logout",label:"Logout",icon:e.jsx(Ne,{})}],mt=`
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
`;G("b",Object.freeze(Object.defineProperty({__proto__:null,AppsIcon:Me,DocsIcon:Ce,LanguageIcon:pt,LogoutIcon:Ne,ProfileMenu:lt,SettingsIcon:je},Symbol.toStringTag,{value:"Module"})));const Se=new Intl.NumberFormat("en"),Ae=t=>typeof t=="number"&&Number.isFinite(t)?t:0;function bt({name:t,email:i,avatar:C,items:A=yt,setup:d,className:_}){const x=n.useRef(null),z=(Array.isArray(A)?A:[]).filter(m=>!!m&&typeof m=="object"),[u,k]=n.useState(!1),h=typeof t=="string"?t.trim():"",[M,r]=n.useState(!1),c=n.useRef(null);n.useEffect(()=>{const m=c.current;if(!m)return;const o=new IntersectionObserver(([w])=>w.isIntersecting&&(r(!0),o.disconnect()),{threshold:.3});return o.observe(m),()=>o.disconnect()},[]);const j=m=>{const o=[...x.current?.querySelectorAll("button")??[]],w=o.indexOf(document.activeElement),L=m.key==="ArrowDown"?(w+1)%o.length:m.key==="ArrowUp"?(w-1+o.length)%o.length:m.key==="Home"?0:m.key==="End"?o.length-1:null;L!==null&&(m.preventDefault(),o[L]?.focus())};return e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-profile-menu",precedence:"default",children:kt}),e.jsxs("section",{ref:c,className:["ui-pm",_].filter(Boolean).join(" "),"data-filled":M||void 0,children:[e.jsxs("div",{className:"ui-pm__card",children:[e.jsxs("header",{className:"ui-pm__user",children:[e.jsx("span",{className:"ui-pm__avatar",onErrorCapture:()=>k(!0),children:C&&!u?C:e.jsx(_t,{})}),e.jsxs("span",{className:"ui-pm__who",children:[h&&e.jsx("span",{className:"ui-pm__name",dir:"auto",title:h,children:h}),e.jsx("span",{className:"ui-pm__email",dir:"auto",title:i,children:i})]})]}),e.jsx("div",{ref:x,className:"ui-pm__items",role:"menu","aria-label":"Account",onKeyDown:j,children:z.map((m,o)=>e.jsxs("button",{type:"button",role:"menuitem",className:"ui-pm__item",onClick:m.onSelect,children:[e.jsx("span",{className:"ui-pm__icon",children:m.icon}),e.jsx("span",{className:"ui-pm__label",dir:"auto",title:m.label,children:m.label}),m.badge&&e.jsx("span",{className:"ui-pm__badge",dir:"auto",title:m.badge,children:m.badge})]},`${m.id}-${o}`))})]}),d&&e.jsx(vt,{...d})]})]})}function vt({done:t,total:i,next:C,onContinue:A}){const d=Math.max(0,Ae(i)),_=Math.min(d,Math.max(0,Ae(t))),x=d>0?_/d:0,z=Math.round(x*100),u=C&&_<d;return e.jsxs("div",{className:"ui-pm__setup",children:[e.jsxs("div",{className:"ui-pm__setup-head",children:[e.jsx("span",{className:"ui-pm__setup-title",children:"Profile setup"}),e.jsxs("span",{className:"ui-pm__setup-count",children:[Se.format(_),"/",Se.format(d)]})]}),e.jsx("span",{className:"ui-pm__track",role:"progressbar","aria-label":"Profile setup","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":z,children:e.jsx("span",{className:"ui-pm__fill",style:{transform:`scaleX(${x})`}})}),u&&e.jsxs("button",{type:"button",className:"ui-pm__next",onClick:A,children:[e.jsxs("span",{className:"ui-pm__next-label",dir:"auto",title:C,children:[e.jsx("span",{className:"ui-pm__next-hint",children:"Next:"})," ",C]}),e.jsx(wt,{})]})]})}const oe=({children:t})=>e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:t}),$e=()=>e.jsxs(oe,{children:[e.jsx("path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"}),e.jsx("circle",{cx:"12",cy:"12",r:"3"})]}),xt=()=>e.jsx(oe,{children:e.jsx("path",{d:"m5 8 6 6M4 14l6-6 2-3M2 5h12M7 2h1M22 22l-5-10-5 10M14 18h6"})}),Le=()=>e.jsxs(oe,{children:[e.jsx("path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"}),e.jsx("path",{d:"M14 2v4a2 2 0 0 0 2 2h4M16 13H8M16 17H8M10 9H8"})]}),Re=()=>e.jsxs(oe,{children:[e.jsx("rect",{x:"3",y:"3",width:"7",height:"7",rx:"1.5"}),e.jsx("rect",{x:"3",y:"14",width:"7",height:"7",rx:"1.5"}),e.jsx("rect",{x:"14",y:"14",width:"7",height:"7",rx:"1.5"}),e.jsx("path",{d:"M17.5 3v7M14 6.5h7"})]}),Te=()=>e.jsx(oe,{children:e.jsx("path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"})}),_t=()=>e.jsxs("svg",{viewBox:"0 0 40 40","aria-hidden":"true",children:[e.jsx("circle",{cx:"20",cy:"20",r:"20",fill:"currentColor",opacity:"0.1"}),e.jsx("circle",{cx:"20",cy:"16",r:"4.75",fill:"currentColor"}),e.jsx("path",{d:"M11.5 28.25c.9-4 4.3-6.75 8.5-6.75s7.6 2.75 8.5 6.75c.15.7-.4 1.25-1.1 1.25H12.6c-.7 0-1.25-.55-1.1-1.25Z",fill:"currentColor"})]}),wt=()=>e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:e.jsx("path",{d:"M5 12h14M13 6l6 6-6 6"})}),yt=[{id:"settings",label:"Settings",icon:e.jsx($e,{})},{id:"docs",label:"Docs",icon:e.jsx(Le,{})},{id:"apps",label:"Apps",icon:e.jsx(Re,{}),badge:"New"},{id:"logout",label:"Logout",icon:e.jsx(Te,{})}],kt=`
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
`;G("c",Object.freeze(Object.defineProperty({__proto__:null,AppsIcon:Re,DocsIcon:Le,LanguageIcon:xt,LogoutIcon:Te,ProfileMenu:bt,SettingsIcon:$e},Symbol.toStringTag,{value:"Module"})));function zt({title:t="Getting started",steps:i,autoPlay:C=!1,interval:A=2200,onChange:d,className:_}){const[x,z]=n.useState(()=>new Set(i.filter(o=>o.done).map(o=>o.id))),[u,k]=n.useState(C),h=n.useRef(new Set(i.map(o=>o.id))),M=i.map(o=>o.id).join("|");n.useEffect(()=>{const o=i.filter(w=>!h.current.has(w.id));o.forEach(w=>h.current.add(w.id)),o.some(w=>w.done)&&z(w=>new Set([...w,...o.filter(L=>L.done).map(L=>L.id)]))},[M]);const r=i.length,c=i.filter(o=>x.has(o.id)).length,j=r?c/r:0,m=o=>{const w=new Set(x);w.has(o)?w.delete(o):w.add(o),z(w),d?.(i.map(L=>({...L,done:w.has(L.id)})))};return n.useEffect(()=>{if(!u)return;const o=i.find(L=>!x.has(L.id)),w=window.setTimeout(()=>{o?m(o.id):z(new Set(i.filter(L=>L.done).map(L=>L.id)))},o?A:A*2);return()=>clearTimeout(w)},[u,x]),e.jsxs("div",{className:["ui-progressc",_].filter(Boolean).join(" "),"data-complete":c===r||void 0,onPointerDown:()=>k(!1),onKeyDown:()=>k(!1),children:[e.jsx("style",{href:"ui-progress-tracker-clean",precedence:"default",children:jt}),e.jsxs("div",{className:"ui-progressc__head",children:[e.jsx("h3",{className:"ui-progressc__title",dir:"auto",title:t,children:t}),e.jsxs("span",{className:"ui-progressc__count","aria-hidden":"true",children:[e.jsx("span",{className:"ui-progressc__digit",children:de.format(c)},c),"/",de.format(r)]})]}),e.jsx("div",{className:"ui-progressc__bar",role:"progressbar","aria-label":t,"aria-valuemin":0,"aria-valuemax":r,"aria-valuenow":c,"aria-valuetext":`${de.format(c)} of ${de.format(r)} done`,children:e.jsx("span",{className:"ui-progressc__fill",style:{transform:`scaleX(${j})`},children:e.jsx("span",{className:"ui-progressc__shine"},c)})}),e.jsx("ul",{className:"ui-progressc__list",children:i.map((o,w)=>{const L=x.has(o.id);return e.jsx("li",{style:{animationDelay:`${180+Math.min(w,12)*90}ms`},children:e.jsxs("button",{type:"button",role:"checkbox","aria-checked":L,className:"ui-progressc__step",onClick:()=>m(o.id),children:[e.jsx("span",{className:"ui-progressc__check","aria-hidden":"true",children:e.jsx("svg",{viewBox:"0 0 24 24",children:e.jsx("path",{d:"M6.5 12.5l3.5 3.5 7.5-8",pathLength:1})})}),e.jsx("span",{className:"ui-progressc__label",title:o.label||void 0,children:e.jsx("span",{dir:"auto",children:o.label||" "})}),o.icon&&e.jsx("span",{className:"ui-progressc__icon","aria-hidden":"true",children:o.icon})]})},o.id)})})]})}const de=new Intl.NumberFormat("en"),jt=`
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
`;G("d",Object.freeze(Object.defineProperty({__proto__:null,ProgressTracker:zt},Symbol.toStringTag,{value:"Module"})));function Ct({title:t="Getting started",steps:i,autoPlay:C=!1,interval:A=2200,onChange:d,className:_}){const[x,z]=n.useState(()=>new Set(i.filter(o=>o.done).map(o=>o.id))),[u,k]=n.useState(C),h=n.useRef(new Set(i.map(o=>o.id))),M=i.map(o=>o.id).join("|");n.useEffect(()=>{const o=i.filter(w=>!h.current.has(w.id));o.forEach(w=>h.current.add(w.id)),o.some(w=>w.done)&&z(w=>new Set([...w,...o.filter(L=>L.done).map(L=>L.id)]))},[M]);const r=i.length,c=i.filter(o=>x.has(o.id)).length,j=r?c/r:0,m=o=>{const w=new Set(x);w.has(o)?w.delete(o):w.add(o),z(w),d?.(i.map(L=>({...L,done:w.has(L.id)})))};return n.useEffect(()=>{if(!u)return;const o=i.find(L=>!x.has(L.id)),w=window.setTimeout(()=>{o?m(o.id):z(new Set(i.filter(L=>L.done).map(L=>L.id)))},o?A:A*2);return()=>clearTimeout(w)},[u,x]),e.jsxs("div",{className:["ui-progress",_].filter(Boolean).join(" "),"data-complete":c===r||void 0,onPointerDown:()=>k(!1),onKeyDown:()=>k(!1),children:[e.jsx("style",{href:"ui-progress-tracker",precedence:"default",children:Mt}),e.jsxs("div",{className:"ui-progress__head",children:[e.jsx("h3",{className:"ui-progress__title",dir:"auto",title:t,children:t}),e.jsxs("span",{className:"ui-progress__count","aria-hidden":"true",children:[e.jsx("span",{className:"ui-progress__digit",children:pe.format(c)},c),"/",pe.format(r)]})]}),e.jsx("div",{className:"ui-progress__bar",role:"progressbar","aria-label":t,"aria-valuemin":0,"aria-valuemax":r,"aria-valuenow":c,"aria-valuetext":`${pe.format(c)} of ${pe.format(r)} done`,children:e.jsx("span",{className:"ui-progress__fill",style:{transform:`scaleX(${j})`},children:e.jsx("span",{className:"ui-progress__shine"},c)})}),e.jsx("ul",{className:"ui-progress__list",children:i.map((o,w)=>{const L=x.has(o.id);return e.jsx("li",{style:{animationDelay:`${180+Math.min(w,12)*90}ms`},children:e.jsxs("button",{type:"button",role:"checkbox","aria-checked":L,className:"ui-progress__step",onClick:()=>m(o.id),children:[e.jsx("span",{className:"ui-progress__check","aria-hidden":"true",children:e.jsx("svg",{viewBox:"0 0 24 24",children:e.jsx("path",{d:"M6.5 12.5l3.5 3.5 7.5-8",pathLength:1})})}),e.jsx("span",{className:"ui-progress__label",title:o.label||void 0,children:e.jsx("span",{dir:"auto",children:o.label||" "})}),o.icon&&e.jsx("span",{className:"ui-progress__icon","aria-hidden":"true",children:o.icon})]})},o.id)})})]})}const pe=new Intl.NumberFormat("en"),Mt=`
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
`;G("e",Object.freeze(Object.defineProperty({__proto__:null,ProgressTracker:Ct},Symbol.toStringTag,{value:"Module"})));function Nt(t){return e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-rating-clean",precedence:"default",children:Et}),t.variant==="thumbs"?e.jsx(Lt,{...t}):e.jsx($t,{...t})]})}const St=new Intl.NumberFormat("en",{maximumFractionDigits:1}),At=(t,i)=>`${St.format(t)} out of ${i}`;function $t({variant:t,value:i,defaultValue:C=null,onValueChange:A,max:d=5,readOnly:_,disabled:x,size:z="md",allowClear:u=!0,getValueLabel:k=At,name:h,className:M,...r}){const[c,j]=De(i,C,A),[m,o]=n.useState(null),[w,L]=n.useState({upTo:0,n:0}),E=Math.min(50,Math.max(1,Math.floor(Number(d)||5))),D=Array.from({length:E},(s,N)=>N+1),p=["ui-rtgc",M].filter(Boolean).join(" "),g=z==="sm"||z==="lg"?z:"md";if(_){const s=typeof c=="number"&&Number.isFinite(c)?Math.min(E,Math.max(0,c)):null,N=s==null?0:Math.round(s*2)/2;return e.jsx("div",{...r,role:"img","aria-label":r["aria-label"]??(s==null?"No rating":k(s,E)),className:p,"data-size":g,"data-readonly":"",children:D.map(f=>e.jsx("span",{className:"ui-rtgc__star",children:e.jsx(Pe,{fill:Math.min(1,Math.max(0,N-(f-1)))})},f))})}const v=typeof c=="number"?Math.min(E,Math.max(1,Math.round(c))):null,$=m??v??0,T=s=>{j(s),s!=null&&L(N=>({upTo:s,n:N.n+1}))},b=s=>{if((s.key==="Delete"||s.key==="Backspace")&&u){s.preventDefault(),T(null);return}const N=getComputedStyle(s.currentTarget).direction==="rtl",f=v??0,P=s.key==="Home"?1:s.key==="End"?E:s.key==="ArrowUp"||s.key===(N?"ArrowLeft":"ArrowRight")?f+1:s.key==="ArrowDown"||s.key===(N?"ArrowRight":"ArrowLeft")?f-1:null;if(P==null)return;s.preventDefault();const O=Math.min(E,Math.max(1,P));o(null),T(O),s.currentTarget.parentElement?.children[O-1]?.focus()};return e.jsxs("div",{...r,role:"radiogroup","aria-label":r["aria-label"]??(r["aria-labelledby"]?void 0:"Rating"),"aria-disabled":x||void 0,className:p,"data-size":g,"data-disabled":x||void 0,onPointerLeave:s=>{o(null),r.onPointerLeave?.(s)},children:[D.map(s=>{const N=w.n>0&&s<=w.upTo&&s<=(v??0);return e.jsx("button",{type:"button",role:"radio",className:"ui-rtgc__star","aria-checked":v===s,"aria-label":k(s,E),tabIndex:s===(v??1)?0:-1,disabled:x,"data-hover":m===s||void 0,onPointerEnter:f=>{f.pointerType==="mouse"&&o(s)},onClick:()=>T(v===s&&u?null:s),onKeyDown:b,children:e.jsx(Pe,{fill:s<=$?1:0,pop:N,delay:(s-1)*40,preview:m!=null},N?`pop-${w.n}`:"rest")},s)}),h&&e.jsx("input",{type:"hidden",name:h,value:v??""})]})}const Ee="M13.7276 3.44418L15.4874 6.99288C15.7274 7.48687 16.3673 7.9607 16.9073 8.05143L20.0969 8.58575C22.1367 8.92853 22.6167 10.4206 21.1468 11.8925L18.6671 14.3927C18.2471 14.8161 18.0172 15.6327 18.1471 16.2175L18.8571 19.3125C19.417 21.7623 18.1271 22.71 15.9774 21.4296L12.9877 19.6452C12.4478 19.3226 11.5579 19.3226 11.0079 19.6452L8.01827 21.4296C5.8785 22.71 4.57865 21.7522 5.13859 19.3125L5.84851 16.2175C5.97849 15.6327 5.74852 14.8161 5.32856 14.3927L2.84884 11.8925C1.389 10.4206 1.85895 8.92853 3.89872 8.58575L7.08837 8.05143C7.61831 7.9607 8.25824 7.48687 8.49821 6.99288L10.258 3.44418C11.2179 1.51861 12.7777 1.51861 13.7276 3.44418Z";function Pe({fill:t,pop:i,delay:C=0,preview:A}){return e.jsxs("span",{className:"ui-rtgc__glyph","data-pop":i||void 0,"data-preview":A||void 0,style:{"--ui-rtgc-f":t,animationDelay:`${C}ms`},"aria-hidden":"true",children:[e.jsx("svg",{viewBox:"0 0 24 24",className:"ui-rtgc__empty",focusable:"false",children:e.jsx("path",{d:Ee,fill:"currentColor",stroke:"currentColor",strokeWidth:"1.5",strokeLinejoin:"round"})}),t>0&&e.jsx("svg",{viewBox:"0 0 24 24",className:"ui-rtgc__fill",focusable:"false",children:e.jsx("path",{d:Ee,fill:"currentColor",stroke:"currentColor",strokeWidth:"1.5",strokeLinejoin:"round"})})]})}function Lt({variant:t,value:i,defaultValue:C=null,onValueChange:A,labels:d,readOnly:_,disabled:x,size:z="md",allowClear:u=!0,name:k,className:h,...M}){const[r,c]=De(i,C,A),[j,m]=n.useState(0),o=["ui-rtgc","ui-rtgc--thumbs",h].filter(Boolean).join(" "),w=z==="sm"||z==="lg"?z:"md",L={up:d?.up??"Good response",down:d?.down??"Bad response"},E=r==="up"||r==="down"?r:null,D=p=>{c(p),p&&m(g=>g+1)};return _?e.jsx("div",{...M,role:"img","aria-label":M["aria-label"]??(E?`Rated: ${L[E]}`:"Not rated"),className:o,"data-size":w,"data-readonly":"",children:["up","down"].map(p=>e.jsx("span",{className:"ui-rtgc__thumb","data-on":E===p||void 0,children:e.jsx(Ie,{down:p==="down",solid:E===p})},p))}):e.jsxs("div",{...M,role:"radiogroup","aria-label":M["aria-label"]??(M["aria-labelledby"]?void 0:"Rate this response"),"aria-disabled":x||void 0,className:o,"data-size":w,"data-disabled":x||void 0,children:[["up","down"].map(p=>e.jsx("button",{type:"button",role:"radio",className:"ui-rtgc__thumb","aria-checked":E===p,"aria-label":L[p],title:L[p],tabIndex:p===(E??"up")?0:-1,disabled:x,"data-on":E===p||void 0,onClick:()=>D(E===p&&u?null:p),onKeyDown:g=>{if((g.key==="Delete"||g.key==="Backspace")&&u){g.preventDefault(),D(null);return}if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"].includes(g.key))return;g.preventDefault();const v=g.key==="Home"?"up":g.key==="End"||p==="up"?"down":"up";D(v),g.currentTarget.parentElement?.children[v==="up"?0:1]?.focus()},children:e.jsx(Ie,{down:p==="down",solid:E===p,pop:E===p&&j>0},E===p?`pop-${j}`:"rest")},p)),k&&e.jsx("input",{type:"hidden",name:k,value:E??""})]})}const Rt=["M2 12.5C2 11.3954 2.89543 10.5 4 10.5C5.65685 10.5 7 11.8431 7 13.5V17.5C7 19.1569 5.65685 20.5 4 20.5C2.89543 20.5 2 19.6046 2 18.5V12.5Z","M15.4787 7.80626L15.2124 8.66634C14.9942 9.37111 14.8851 9.72349 14.969 10.0018C15.0369 10.2269 15.1859 10.421 15.389 10.5487C15.64 10.7065 16.0197 10.7065 16.7791 10.7065H17.1831C19.7532 10.7065 21.0382 10.7065 21.6452 11.4673C21.7145 11.5542 21.7762 11.6467 21.8296 11.7437C22.2965 12.5921 21.7657 13.7351 20.704 16.0211C19.7297 18.1189 19.2425 19.1678 18.338 19.7852C18.2505 19.8449 18.1605 19.9013 18.0683 19.9541C17.116 20.5 15.9362 20.5 13.5764 20.5H13.0646C10.2057 20.5 8.77628 20.5 7.88814 19.6395C7 18.7789 7 17.3939 7 14.6239V13.6503C7 12.1946 7 11.4668 7.25834 10.8006C7.51668 10.1344 8.01135 9.58664 9.00069 8.49112L13.0921 3.96056C13.1947 3.84694 13.246 3.79012 13.2913 3.75075C13.7135 3.38328 14.3652 3.42464 14.7344 3.84235C14.774 3.8871 14.8172 3.94991 14.9036 4.07554C15.0388 4.27205 15.1064 4.37031 15.1654 4.46765C15.6928 5.33913 15.8524 6.37436 15.6108 7.35715C15.5838 7.46692 15.5488 7.5801 15.4787 7.80626Z"],Tt=["M2 11.5C2 12.6046 2.89543 13.5 4 13.5C5.65685 13.5 7 12.1569 7 10.5V6.5C7 4.84315 5.65685 3.5 4 3.5C2.89543 3.5 2 4.39543 2 5.5V11.5Z","M15.4787 16.1937L15.2124 15.3337C14.9942 14.6289 14.8851 14.2765 14.969 13.9982C15.0369 13.7731 15.1859 13.579 15.389 13.4513C15.64 13.2935 16.0197 13.2935 16.7791 13.2935H17.1831C19.7532 13.2935 21.0382 13.2935 21.6452 12.5327C21.7145 12.4458 21.7762 12.3533 21.8296 12.2563C22.2965 11.4079 21.7657 10.2649 20.704 7.9789C19.7297 5.88111 19.2425 4.83222 18.338 4.21485C18.2505 4.15508 18.1605 4.0987 18.0683 4.04586C17.116 3.5 15.9362 3.5 13.5764 3.5H13.0646C10.2057 3.5 8.77628 3.5 7.88814 4.36053C7 5.22106 7 6.60607 7 9.37607V10.3497C7 11.8054 7 12.5332 7.25834 13.1994C7.51668 13.8656 8.01135 14.4134 9.00069 15.5089L13.0921 20.0394C13.1947 20.1531 13.246 20.2099 13.2913 20.2493C13.7135 20.6167 14.3652 20.5754 14.7344 20.1577C14.774 20.1129 14.8172 20.0501 14.9036 19.9245C15.0388 19.728 15.1064 19.6297 15.1654 19.5323C15.6928 18.6609 15.8524 17.6256 15.6108 16.6429C15.5838 16.5331 15.5488 16.4199 15.4787 16.1937Z"];function Ie({down:t,solid:i,pop:C}){return e.jsx("svg",{viewBox:"0 0 24 24",className:"ui-rtgc__icon","data-down":t||void 0,"data-pop":C||void 0,focusable:"false","aria-hidden":"true",children:(t?Tt:Rt).map((A,d)=>e.jsx("path",{d:A,fill:i?"currentColor":"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"},d))})}function De(t,i,C){const[A,d]=n.useState(i),_=t!==void 0;return[_?t:A,z=>{_||d(z),C?.(z)}]}const Et=`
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
`;G("r",Object.freeze(Object.defineProperty({__proto__:null,Rating:Nt},Symbol.toStringTag,{value:"Module"})));function Pt(t){return e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-rating",precedence:"default",children:Ft}),t.variant==="thumbs"?e.jsx(Wt,{...t}):e.jsx(Ht,{...t})]})}const It=new Intl.NumberFormat("en",{maximumFractionDigits:1}),Dt=(t,i)=>`${It.format(t)} out of ${i}`;function Ht({variant:t,value:i,defaultValue:C=null,onValueChange:A,max:d=5,readOnly:_,disabled:x,size:z="md",allowClear:u=!0,getValueLabel:k=Dt,name:h,className:M,...r}){const[c,j]=Oe(i,C,A),[m,o]=n.useState(null),[w,L]=n.useState({upTo:0,n:0}),E=Math.min(50,Math.max(1,Math.floor(Number(d)||5))),D=Array.from({length:E},(s,N)=>N+1),p=["ui-rtg",M].filter(Boolean).join(" "),g=z==="sm"||z==="lg"?z:"md";if(_){const s=typeof c=="number"&&Number.isFinite(c)?Math.min(E,Math.max(0,c)):null,N=s==null?0:Math.round(s*2)/2;return e.jsx("div",{...r,role:"img","aria-label":r["aria-label"]??(s==null?"No rating":k(s,E)),className:p,"data-size":g,"data-readonly":"",children:D.map(f=>e.jsx("span",{className:"ui-rtg__star",children:e.jsx(We,{fill:Math.min(1,Math.max(0,N-(f-1)))})},f))})}const v=typeof c=="number"?Math.min(E,Math.max(1,Math.round(c))):null,$=m??v??0,T=s=>{j(s),s!=null&&L(N=>({upTo:s,n:N.n+1}))},b=s=>{if((s.key==="Delete"||s.key==="Backspace")&&u){s.preventDefault(),T(null);return}const N=getComputedStyle(s.currentTarget).direction==="rtl",f=v??0,P=s.key==="Home"?1:s.key==="End"?E:s.key==="ArrowUp"||s.key===(N?"ArrowLeft":"ArrowRight")?f+1:s.key==="ArrowDown"||s.key===(N?"ArrowRight":"ArrowLeft")?f-1:null;if(P==null)return;s.preventDefault();const O=Math.min(E,Math.max(1,P));o(null),T(O),s.currentTarget.parentElement?.children[O-1]?.focus()};return e.jsxs("div",{...r,role:"radiogroup","aria-label":r["aria-label"]??(r["aria-labelledby"]?void 0:"Rating"),"aria-disabled":x||void 0,className:p,"data-size":g,"data-disabled":x||void 0,onPointerLeave:s=>{o(null),r.onPointerLeave?.(s)},children:[D.map(s=>{const N=w.n>0&&s<=w.upTo&&s<=(v??0);return e.jsx("button",{type:"button",role:"radio",className:"ui-rtg__star","aria-checked":v===s,"aria-label":k(s,E),tabIndex:s===(v??1)?0:-1,disabled:x,"data-hover":m===s||void 0,onPointerEnter:f=>{f.pointerType==="mouse"&&o(s)},onClick:()=>T(v===s&&u?null:s),onKeyDown:b,children:e.jsx(We,{fill:s<=$?1:0,pop:N,delay:(s-1)*40,preview:m!=null},N?`pop-${w.n}`:"rest")},s)}),h&&e.jsx("input",{type:"hidden",name:h,value:v??""})]})}const He="M13.7276 3.44418L15.4874 6.99288C15.7274 7.48687 16.3673 7.9607 16.9073 8.05143L20.0969 8.58575C22.1367 8.92853 22.6167 10.4206 21.1468 11.8925L18.6671 14.3927C18.2471 14.8161 18.0172 15.6327 18.1471 16.2175L18.8571 19.3125C19.417 21.7623 18.1271 22.71 15.9774 21.4296L12.9877 19.6452C12.4478 19.3226 11.5579 19.3226 11.0079 19.6452L8.01827 21.4296C5.8785 22.71 4.57865 21.7522 5.13859 19.3125L5.84851 16.2175C5.97849 15.6327 5.74852 14.8161 5.32856 14.3927L2.84884 11.8925C1.389 10.4206 1.85895 8.92853 3.89872 8.58575L7.08837 8.05143C7.61831 7.9607 8.25824 7.48687 8.49821 6.99288L10.258 3.44418C11.2179 1.51861 12.7777 1.51861 13.7276 3.44418Z";function We({fill:t,pop:i,delay:C=0,preview:A}){return e.jsxs("span",{className:"ui-rtg__glyph","data-pop":i||void 0,"data-preview":A||void 0,style:{"--ui-rtg-f":t,animationDelay:`${C}ms`},"aria-hidden":"true",children:[e.jsx("svg",{viewBox:"0 0 24 24",className:"ui-rtg__empty",focusable:"false",children:e.jsx("path",{d:He,fill:"currentColor",stroke:"currentColor",strokeWidth:"1.5",strokeLinejoin:"round"})}),t>0&&e.jsx("svg",{viewBox:"0 0 24 24",className:"ui-rtg__fill",focusable:"false",children:e.jsx("path",{d:He,fill:"currentColor",stroke:"currentColor",strokeWidth:"1.5",strokeLinejoin:"round"})})]})}function Wt({variant:t,value:i,defaultValue:C=null,onValueChange:A,labels:d,readOnly:_,disabled:x,size:z="md",allowClear:u=!0,name:k,className:h,...M}){const[r,c]=Oe(i,C,A),[j,m]=n.useState(0),o=["ui-rtg","ui-rtg--thumbs",h].filter(Boolean).join(" "),w=z==="sm"||z==="lg"?z:"md",L={up:d?.up??"Good response",down:d?.down??"Bad response"},E=r==="up"||r==="down"?r:null,D=p=>{c(p),p&&m(g=>g+1)};return _?e.jsx("div",{...M,role:"img","aria-label":M["aria-label"]??(E?`Rated: ${L[E]}`:"Not rated"),className:o,"data-size":w,"data-readonly":"",children:["up","down"].map(p=>e.jsx("span",{className:"ui-rtg__thumb","data-on":E===p||void 0,children:e.jsx(Be,{down:p==="down",solid:E===p})},p))}):e.jsxs("div",{...M,role:"radiogroup","aria-label":M["aria-label"]??(M["aria-labelledby"]?void 0:"Rate this response"),"aria-disabled":x||void 0,className:o,"data-size":w,"data-disabled":x||void 0,children:[["up","down"].map(p=>e.jsx("button",{type:"button",role:"radio",className:"ui-rtg__thumb","aria-checked":E===p,"aria-label":L[p],title:L[p],tabIndex:p===(E??"up")?0:-1,disabled:x,"data-on":E===p||void 0,onClick:()=>D(E===p&&u?null:p),onKeyDown:g=>{if((g.key==="Delete"||g.key==="Backspace")&&u){g.preventDefault(),D(null);return}if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"].includes(g.key))return;g.preventDefault();const v=g.key==="Home"?"up":g.key==="End"||p==="up"?"down":"up";D(v),g.currentTarget.parentElement?.children[v==="up"?0:1]?.focus()},children:e.jsx(Be,{down:p==="down",solid:E===p,pop:E===p&&j>0},E===p?`pop-${j}`:"rest")},p)),k&&e.jsx("input",{type:"hidden",name:k,value:E??""})]})}const Bt=["M2 12.5C2 11.3954 2.89543 10.5 4 10.5C5.65685 10.5 7 11.8431 7 13.5V17.5C7 19.1569 5.65685 20.5 4 20.5C2.89543 20.5 2 19.6046 2 18.5V12.5Z","M15.4787 7.80626L15.2124 8.66634C14.9942 9.37111 14.8851 9.72349 14.969 10.0018C15.0369 10.2269 15.1859 10.421 15.389 10.5487C15.64 10.7065 16.0197 10.7065 16.7791 10.7065H17.1831C19.7532 10.7065 21.0382 10.7065 21.6452 11.4673C21.7145 11.5542 21.7762 11.6467 21.8296 11.7437C22.2965 12.5921 21.7657 13.7351 20.704 16.0211C19.7297 18.1189 19.2425 19.1678 18.338 19.7852C18.2505 19.8449 18.1605 19.9013 18.0683 19.9541C17.116 20.5 15.9362 20.5 13.5764 20.5H13.0646C10.2057 20.5 8.77628 20.5 7.88814 19.6395C7 18.7789 7 17.3939 7 14.6239V13.6503C7 12.1946 7 11.4668 7.25834 10.8006C7.51668 10.1344 8.01135 9.58664 9.00069 8.49112L13.0921 3.96056C13.1947 3.84694 13.246 3.79012 13.2913 3.75075C13.7135 3.38328 14.3652 3.42464 14.7344 3.84235C14.774 3.8871 14.8172 3.94991 14.9036 4.07554C15.0388 4.27205 15.1064 4.37031 15.1654 4.46765C15.6928 5.33913 15.8524 6.37436 15.6108 7.35715C15.5838 7.46692 15.5488 7.5801 15.4787 7.80626Z"],Ot=["M2 11.5C2 12.6046 2.89543 13.5 4 13.5C5.65685 13.5 7 12.1569 7 10.5V6.5C7 4.84315 5.65685 3.5 4 3.5C2.89543 3.5 2 4.39543 2 5.5V11.5Z","M15.4787 16.1937L15.2124 15.3337C14.9942 14.6289 14.8851 14.2765 14.969 13.9982C15.0369 13.7731 15.1859 13.579 15.389 13.4513C15.64 13.2935 16.0197 13.2935 16.7791 13.2935H17.1831C19.7532 13.2935 21.0382 13.2935 21.6452 12.5327C21.7145 12.4458 21.7762 12.3533 21.8296 12.2563C22.2965 11.4079 21.7657 10.2649 20.704 7.9789C19.7297 5.88111 19.2425 4.83222 18.338 4.21485C18.2505 4.15508 18.1605 4.0987 18.0683 4.04586C17.116 3.5 15.9362 3.5 13.5764 3.5H13.0646C10.2057 3.5 8.77628 3.5 7.88814 4.36053C7 5.22106 7 6.60607 7 9.37607V10.3497C7 11.8054 7 12.5332 7.25834 13.1994C7.51668 13.8656 8.01135 14.4134 9.00069 15.5089L13.0921 20.0394C13.1947 20.1531 13.246 20.2099 13.2913 20.2493C13.7135 20.6167 14.3652 20.5754 14.7344 20.1577C14.774 20.1129 14.8172 20.0501 14.9036 19.9245C15.0388 19.728 15.1064 19.6297 15.1654 19.5323C15.6928 18.6609 15.8524 17.6256 15.6108 16.6429C15.5838 16.5331 15.5488 16.4199 15.4787 16.1937Z"];function Be({down:t,solid:i,pop:C}){return e.jsx("svg",{viewBox:"0 0 24 24",className:"ui-rtg__icon","data-down":t||void 0,"data-pop":C||void 0,focusable:"false","aria-hidden":"true",children:(t?Ot:Bt).map((A,d)=>e.jsx("path",{d:A,fill:i?"currentColor":"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"},d))})}function Oe(t,i,C){const[A,d]=n.useState(i),_=t!==void 0;return[_?t:A,z=>{_||d(z),C?.(z)}]}const Ft=`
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
`;G("f",Object.freeze(Object.defineProperty({__proto__:null,Rating:Pt},Symbol.toStringTag,{value:"Module"})));const be={like:["Like","likes"],comment:["Comment","comments"],repost:["Repost","reposts"],share:["Share","shares"]},Fe=new Intl.NumberFormat("en",{notation:"compact",maximumFractionDigits:1}),Ue=new Intl.NumberFormat("en"),Ut=t=>t>=1e4&&t<1e6?Fe.format(Math.round(t/1e3)*1e3):Fe.format(t),Vt=t=>typeof t=="number"&&Number.isFinite(t)&&t>0?Math.floor(t):0;function qt({reactions:t={},onReact:i,actions:C=["like","comment","repost","share"],className:A}){const d=(Array.isArray(C)?C:[]).filter((h,M,r)=>h in be&&r.indexOf(h)===M),[_,x]=n.useState(()=>Object.fromEntries(Object.keys(be).map(h=>[h,{count:Vt(t?.[h]?.count),active:t?.[h]?.active===!0}]))),[z,u]=n.useState({}),k=h=>{const M=_[h],r={active:!M.active,count:Math.max(0,M.count+(M.active?-1:1))};x(c=>({...c,[h]:r})),u(c=>({...c,[h]:(c[h]??0)+1})),i?.(h,r)};return d.length?e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-reaction-bar-clean",precedence:"default",children:Kt}),e.jsx("div",{className:["ui-rbc",A].filter(Boolean).join(" "),role:"group","aria-label":"Reactions",children:d.map(h=>{const{count:M,active:r}=_[h],[c,j]=be[h];return e.jsxs("button",{type:"button",className:"ui-rbc__btn","data-kind":h,"aria-pressed":r,"aria-label":`${c}${M?`, ${Ue.format(M)} ${M===1?j.slice(0,-1):j}`:""}`,title:M>=1e3?`${Ue.format(M)} ${j}`:void 0,onClick:()=>k(h),children:[e.jsx("span",{className:"ui-rbc__icon","data-pop":z[h]?!0:void 0,children:Yt[h]},z[h]??0),e.jsx(Xt,{value:M})]},h)})})]}):null}function Xt({value:t}){const i=t>0?Ut(t):"",C=n.useRef(null),A=n.useRef(null),d=n.useRef(!0);return n.useLayoutEffect(()=>{const _=C.current,x=A.current;!_||!x||(_.style.width=`${x.offsetWidth}px`,d.current&&(d.current=!1,requestAnimationFrame(()=>_.setAttribute("data-smooth",""))))},[i]),e.jsx("span",{className:"ui-rbc__count",ref:C,"aria-hidden":"true",children:e.jsx("span",{className:"ui-rbc__digits",ref:A,children:i.split("").map((_,x)=>e.jsx("span",{className:"ui-rbc__digit",children:_},`${i.length-x}-${_}`))})})}const ge=({children:t})=>e.jsx("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.65",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:t}),Yt={like:e.jsx(ge,{children:e.jsx("path",{className:"ui-rbc__fill",d:"M19.46 4c-2.68-1.65-5.02-.99-6.43.07-.57.43-.86.65-1.03.65s-.46-.22-1.03-.65C9.56 3.01 7.22 2.35 4.54 4 1.02 6.15.22 13.27 8.34 19.28 9.89 20.43 10.66 21 12 21s2.11-.57 3.66-1.72C23.78 13.27 22.98 6.15 19.46 4Z"})}),comment:e.jsx(ge,{children:e.jsx("path",{className:"ui-rbc__fill",d:"M12 21.5c5.52 0 10-4.25 10-9.5S17.52 2.5 12 2.5 2 6.75 2 12c0 1.36.3 2.65.84 3.82.15.31.2.66.1 1l-.6 2.23a1.08 1.08 0 0 0 1.6 1.59l2.22-.6c.34-.09.69-.04 1 .1 1.17.55 2.46.86 4.84.86Z"})}),repost:e.jsxs(ge,{children:[e.jsx("path",{d:"M16.5 3.5 19 6l-2.5 2.5"}),e.jsx("path",{d:"M19 6H8a4 4 0 0 0-4 4v1"}),e.jsx("path",{d:"M7.5 20.5 5 18l2.5-2.5"}),e.jsx("path",{d:"M5 18h11a4 4 0 0 0 4-4v-1"})]}),share:e.jsxs(ge,{children:[e.jsx("path",{d:"M21 3 10.5 13.5"}),e.jsx("path",{d:"M21 3 14.6 20.6a.5.5 0 0 1-.93.05L10.5 13.5 3.35 10.33a.5.5 0 0 1 .05-.93Z"})]})},Kt=`
.ui-rbc {
  --ui-rbc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-rbc-text: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-rbc-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-rbc-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-rbc-wash: var(--aui-subtle, rgba(0, 0, 0, 0.03));
  --ui-rbc-accent: rgba(0, 96, 226, 0.765);
  --ui-rbc-mine: rgba(0, 96, 226, 0.05);
  --ui-rbc-mine-line: rgba(0, 96, 226, 0.35);
  --ui-rbc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-rbc-ease: cubic-bezier(0.85, 0, 0.15, 1);
  --ui-rbc-h: 28px;
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 4px;
  max-width: 100%;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  color: var(--ui-rbc-text);
  -webkit-font-smoothing: antialiased;
}
.ui-rbc *, .ui-rbc *::before, .ui-rbc *::after { box-sizing: border-box; }
:where(.ui-rbc) button { margin: 0; padding: 0; border: 0; background: none; font: inherit; color: inherit; cursor: pointer; }
:where(.ui-rbc) svg { display: block; flex: none; }

/* A chip: the tab-chip look – inset hairline, radius 6. Without a count it is a square-ish icon chip */
.ui-rbc__btn {
  position: relative;
  display: inline-flex;
  flex: none;
  align-items: center;
  height: var(--ui-rbc-h);
  padding: 0 8px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  box-shadow: inset 0 0 0 0.5px var(--ui-rbc-line);
  color: var(--ui-rbc-text);
  transition: background-color 90ms ease, box-shadow 160ms ease, color 160ms ease;
  -webkit-tap-highlight-color: transparent;
}
.ui-rbc__btn:focus-visible { outline: 2px solid var(--ui-rbc-focus); outline-offset: 2px; }
@media (hover: hover) {
  .ui-rbc__btn:hover { background-color: var(--ui-rbc-wash); color: var(--ui-rbc-ink); }
  .ui-rbc__btn:hover .ui-rbc__icon { color: var(--ui-rbc-ink); }
}
/* Your own reaction: a minimal blue tint with a light blue hairline */
.ui-rbc__btn[aria-pressed="true"],
.ui-rbc__btn[aria-pressed="true"]:hover {
  background-color: var(--ui-rbc-mine);
  box-shadow: inset 0 0 0 0.5px var(--ui-rbc-mine-line);
  color: var(--ui-rbc-accent);
}

.ui-rbc__icon { display: grid; place-items: center; flex: none; width: 16px; height: 16px; color: var(--ui-rbc-icon); transition: color 160ms ease; }
.ui-rbc__fill { fill: transparent; transition: fill 160ms ease; }
.ui-rbc__btn[aria-pressed="true"] .ui-rbc__icon { color: var(--ui-rbc-accent); }
.ui-rbc__btn[aria-pressed="true"] .ui-rbc__fill { fill: currentColor; }
/* Press pop: shrinks, springs past full size, settles */
.ui-rbc__icon[data-pop] { animation: ui-rbc-pop 320ms cubic-bezier(0.65, 0, 0.35, 1); }

/* Count: the width glides, digits roll */
.ui-rbc__count {
  display: inline-block;
  overflow: hidden;
  width: 0;
  height: 20px;
}
.ui-rbc__count[data-smooth] { transition: width 400ms var(--ui-rbc-ease); }
.ui-rbc__digits {
  display: inline-flex;
  padding: 0 2px 0 6px;
  line-height: 20px;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.ui-rbc__digits:empty { padding: 0; }
.ui-rbc__digit { display: inline-block; animation: ui-rbc-roll 400ms var(--ui-rbc-ease) both; }

@keyframes ui-rbc-pop {
  0% { transform: scale(1); }
  35% { transform: scale(0.75); }
  70% { transform: scale(1.12); }
  100% { transform: scale(1); }
}
@keyframes ui-rbc-roll {
  from { opacity: 0; transform: translateY(70%); }
}

/* Touch screens: taller chips */
@media (hover: none) and (pointer: coarse) {
  .ui-rbc { --ui-rbc-h: 36px; gap: 6px; }
  .ui-rbc__btn { padding: 0 10px; }
}
@media (prefers-reduced-motion: reduce) {
  .ui-rbc__icon[data-pop], .ui-rbc__digit { animation: none; }
  .ui-rbc__count[data-smooth] { transition: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-rbc {
  --ui-rbc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-rbc-text: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-rbc-icon: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-rbc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-rbc-wash: var(--aui-subtle, rgba(255, 255, 255, 0.04));
  --ui-rbc-accent: var(--aui-blue, #4fb0fe);
  --ui-rbc-mine: rgba(77, 141, 255, 0.14);
  --ui-rbc-mine-line: rgba(77, 141, 255, 0.4);
  --ui-rbc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;G("g",Object.freeze(Object.defineProperty({__proto__:null,ReactionBar:qt},Symbol.toStringTag,{value:"Module"})));const ve={like:["Like","likes"],comment:["Comment","comments"],repost:["Repost","reposts"],share:["Share","shares"]},Ve=new Intl.NumberFormat("en",{notation:"compact",maximumFractionDigits:1}),qe=new Intl.NumberFormat("en"),Zt=t=>t>=1e4&&t<1e6?Ve.format(Math.round(t/1e3)*1e3):Ve.format(t),Gt=t=>typeof t=="number"&&Number.isFinite(t)&&t>0?Math.floor(t):0;function Jt({reactions:t={},onReact:i,actions:C=["like","comment","repost","share"],className:A}){const d=(Array.isArray(C)?C:[]).filter((h,M,r)=>h in ve&&r.indexOf(h)===M),[_,x]=n.useState(()=>Object.fromEntries(Object.keys(ve).map(h=>[h,{count:Gt(t?.[h]?.count),active:t?.[h]?.active===!0}]))),[z,u]=n.useState({}),k=h=>{const M=_[h],r={active:!M.active,count:Math.max(0,M.count+(M.active?-1:1))};x(c=>({...c,[h]:r})),u(c=>({...c,[h]:(c[h]??0)+1})),i?.(h,r)};return d.length?e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-reaction-bar",precedence:"default",children:ti}),e.jsx("div",{className:["ui-rb",A].filter(Boolean).join(" "),role:"group","aria-label":"Reactions",children:d.map(h=>{const{count:M,active:r}=_[h],[c,j]=ve[h];return e.jsxs("button",{type:"button",className:"ui-rb__btn","data-kind":h,"aria-pressed":r,"aria-label":`${c}${M?`, ${qe.format(M)} ${M===1?j.slice(0,-1):j}`:""}`,title:M>=1e3?`${qe.format(M)} ${j}`:void 0,onClick:()=>k(h),children:[e.jsx("span",{className:"ui-rb__icon","data-pop":z[h]?!0:void 0,children:ei[h]},z[h]??0),e.jsx(Qt,{value:M})]},h)})})]}):null}function Qt({value:t}){const i=t>0?Zt(t):"",C=n.useRef(null),A=n.useRef(null),d=n.useRef(!0);return n.useLayoutEffect(()=>{const _=C.current,x=A.current;!_||!x||(_.style.width=`${x.offsetWidth}px`,d.current&&(d.current=!1,requestAnimationFrame(()=>_.setAttribute("data-smooth",""))))},[i]),e.jsx("span",{className:"ui-rb__count",ref:C,"aria-hidden":"true",children:e.jsx("span",{className:"ui-rb__digits",ref:A,children:i.split("").map((_,x)=>e.jsx("span",{className:"ui-rb__digit",children:_},`${i.length-x}-${_}`))})})}const he=({children:t})=>e.jsx("svg",{viewBox:"0 0 24 24",width:"22",height:"22",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:t}),ei={like:e.jsx(he,{children:e.jsx("path",{className:"ui-rb__fill",d:"M19.46 4c-2.68-1.65-5.02-.99-6.43.07-.57.43-.86.65-1.03.65s-.46-.22-1.03-.65C9.56 3.01 7.22 2.35 4.54 4 1.02 6.15.22 13.27 8.34 19.28 9.89 20.43 10.66 21 12 21s2.11-.57 3.66-1.72C23.78 13.27 22.98 6.15 19.46 4Z"})}),comment:e.jsx(he,{children:e.jsx("path",{className:"ui-rb__fill",d:"M12 21.5c5.52 0 10-4.25 10-9.5S17.52 2.5 12 2.5 2 6.75 2 12c0 1.36.3 2.65.84 3.82.15.31.2.66.1 1l-.6 2.23a1.08 1.08 0 0 0 1.6 1.59l2.22-.6c.34-.09.69-.04 1 .1 1.17.55 2.46.86 4.84.86Z"})}),repost:e.jsxs(he,{children:[e.jsx("path",{d:"M16.5 3.5 19 6l-2.5 2.5"}),e.jsx("path",{d:"M19 6H8a4 4 0 0 0-4 4v1"}),e.jsx("path",{d:"M7.5 20.5 5 18l2.5-2.5"}),e.jsx("path",{d:"M5 18h11a4 4 0 0 0 4-4v-1"})]}),share:e.jsxs(he,{children:[e.jsx("path",{d:"M21 3 10.5 13.5"}),e.jsx("path",{d:"M21 3 14.6 20.6a.5.5 0 0 1-.93.05L10.5 13.5 3.35 10.33a.5.5 0 0 1 .05-.93Z"})]})},ti=`
.ui-rb {
  --ui-rb-ink: var(--aui-ink, #404040);
  --ui-rb-like: var(--aui-pink, #ee3e9e);
  --ui-rb-comment: var(--aui-blue, #4fb0fe);
  --ui-rb-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-rb-repost: var(--aui-purple, #a651f0);
  --ui-rb-share: var(--aui-ink, #171717);
  --ui-rb-ease: cubic-bezier(0.85, 0, 0.15, 1);
  --ui-rb-soft: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  justify-content: center;
  gap: 2px;
  max-width: 100%;
  padding: 4px 10px;
  /* Half its one-row height – a pill; if huge counts wrap it to a second row it stays a rounded card */
  border-radius: 25px;
  background: var(--aui-surface, #fff);
  box-shadow: var(--aui-shadow-card, 0 0 0 1px var(--aui-border, #ececec), 0 1px 2px rgba(0, 0, 0, 0.04), 0 4px 12px rgba(0, 0, 0, 0.03));
  font-family: var(--aui-font, "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  -webkit-font-smoothing: antialiased;
}
.ui-rb *, .ui-rb *::before, .ui-rb *::after { box-sizing: border-box; }

.ui-rb__btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  min-width: 42px;
  height: 42px;
  margin: 0;
  padding: 0 10px;
  border: 0;
  border-radius: 999px;
  background: transparent;
  font: inherit;
  color: var(--ui-rb-ink);
  cursor: pointer;
  transition: background-color 160ms ease;
  -webkit-tap-highlight-color: transparent;
}
.ui-rb__btn:hover { background: var(--aui-subtle, #f5f5f5); }
.ui-rb__btn:focus-visible { outline: 2px solid var(--ui-rb-focus); outline-offset: 2px; }
.ui-rb__btn[data-kind="like"] { --ui-rb-tone: var(--ui-rb-like); }
.ui-rb__btn[data-kind="comment"] { --ui-rb-tone: var(--ui-rb-comment); }
.ui-rb__btn[data-kind="repost"] { --ui-rb-tone: var(--ui-rb-repost); }
.ui-rb__btn[data-kind="share"] { --ui-rb-tone: var(--ui-rb-share); }

.ui-rb__icon { display: grid; place-items: center; flex: none; }
.ui-rb__icon svg { transition: color 200ms ease; }
.ui-rb__fill { fill: transparent; transition: fill 200ms ease; }
.ui-rb__btn[aria-pressed="true"] { color: var(--ui-rb-tone); }
.ui-rb__btn[aria-pressed="true"] .ui-rb__fill { fill: currentColor; }
/* Press pop: shrinks, springs past full size, settles */
.ui-rb__icon[data-pop] { animation: ui-rb-pop 320ms cubic-bezier(0.65, 0, 0.35, 1); }

/* Count: the width glides, digits roll */
.ui-rb__count {
  display: inline-block;
  overflow: hidden;
  width: 0;
  height: 20px;
}
.ui-rb__count[data-smooth] { transition: width 400ms var(--ui-rb-ease); }
.ui-rb__digits {
  display: inline-flex;
  padding-left: 6px;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.ui-rb__digits:empty { padding-left: 0; }
.ui-rb__digit { display: inline-block; animation: ui-rb-roll 400ms var(--ui-rb-ease) both; }

@keyframes ui-rb-pop {
  0% { transform: scale(1); }
  35% { transform: scale(0.75); }
  70% { transform: scale(1.12); }
  100% { transform: scale(1); }
}
@keyframes ui-rb-roll {
  from { opacity: 0; transform: translateY(70%); }
}
@media (prefers-reduced-motion: reduce) {
  .ui-rb__icon[data-pop], .ui-rb__digit { animation: none; }
  .ui-rb__count[data-smooth] { transition: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-rb {
  --ui-rb-ink: var(--aui-ink, #c4c4c4);
  --ui-rb-like: var(--aui-pink, #f06db5);
  --ui-rb-comment: var(--aui-blue, #4fb0fe);
  --ui-rb-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  --ui-rb-repost: var(--aui-purple, #b98af0);
  --ui-rb-share: var(--aui-ink, #ededed);
  background: var(--aui-surface, #232326);
  box-shadow: var(--aui-shadow-card, 0 0 0 1px var(--aui-border, rgba(255, 255, 255, 0.08)), 0 1px 2px rgba(0, 0, 0, 0.4), 0 4px 12px rgba(0, 0, 0, 0.35));
}
:where(.dark, [data-theme="dark"]) .ui-rb__btn:hover { background: var(--aui-subtle, rgba(255, 255, 255, 0.06)); }
`;G("h",Object.freeze(Object.defineProperty({__proto__:null,ReactionBar:Jt},Symbol.toStringTag,{value:"Module"})));const xe=n.createContext(null),J=.01,ee="data-rszc-panel";function ii({direction:t="horizontal",onLayout:i,keyboardStep:C=5,className:A,style:d,children:_,ref:x,...z}){const u=n.useRef(null),k=n.useRef(new Map).current,[h,M]=n.useState({}),r=n.useRef(h);r.current=h;const[c,j]=n.useState(0),m=n.useRef(i);m.current=i;const o=n.useRef(0),w=n.useCallback(()=>u.current?[...u.current.children].filter(p=>p.hasAttribute(ee)).map(p=>p.getAttribute(ee)):[],[]);n.useLayoutEffect(()=>{const p=w(),g=r.current;if(!p.length)return;for(const f of[...k.keys()])p.includes(f)||k.delete(f);const v=p.filter(f=>g[f]!=null||k.get(f)?.initial!=null),$=v.reduce((f,P)=>f+(g[P]??k.get(P).initial),0),T=p.length>v.length?Math.max(0,100-$)/(p.length-v.length):0;let b=p.map(f=>g[f]??k.get(f)?.initial??T);const s=b.reduce((f,P)=>f+P,0)||1;b=b.map(f=>f*100/s),p.length===Object.keys(g).length&&p.every((f,P)=>Math.abs((g[f]??-1)-b[P])<J)||M(Object.fromEntries(p.map((f,P)=>[f,b[P]])))},[c,w,k]);const L=n.useCallback(()=>(j(p=>p+1),()=>j(p=>p+1)),[]),E=n.useMemo(()=>({direction:t,sizes:h,configs:k,step:C,register:L,read:()=>w().map(p=>r.current[p]??0),dragging:p=>u.current?.toggleAttribute("data-resizing",p),resize:(p,g,v)=>{const $=w(),T=Xe(p),b=T?$.indexOf(T):-1;if(b<0||b>=$.length-1)return;const s=$.map(O=>r.current[O]??0),N=g(s,$.map(O=>k.get(O)??{min:0,max:100,collapsible:!1,collapsed:0}),b);if(!N||N.every((O,y)=>Math.abs(O-s[y])<J))return;const f=u.current;f&&v&&(f.setAttribute("data-snap",""),window.clearTimeout(o.current),o.current=window.setTimeout(()=>f.removeAttribute("data-snap"),240));const P=Object.fromEntries($.map((O,y)=>[O,N[y]]));r.current=P,M(P),m.current?.(N.map(O=>Math.round(O*100)/100))}}),[t,h,k,C,L,w]),D=n.useCallback(p=>{u.current=p,ni(x,p)},[x]);return e.jsxs(xe.Provider,{value:E,children:[e.jsx("style",{href:"ui-resizable-clean",precedence:"default",children:oi}),e.jsx("div",{ref:D,className:["ui-rszc",A].filter(Boolean).join(" "),"data-direction":t,style:d,...z,children:_})]})}function ri({defaultSize:t,minSize:i=0,maxSize:C=100,collapsible:A=!1,collapsedSize:d=0,id:_,className:x,style:z,children:u,...k}){const h=n.useContext(xe),M=n.useId(),r=_??M,c=fe(i,0,100);h?.configs.set(r,{min:c,max:fe(C,c,100),collapsible:A,collapsed:fe(d,0,c),initial:t}),n.useLayoutEffect(()=>{if(h)return h.register()},[r]);const j=h?.sizes[r]??t,m=h?.configs.get(r),o=!!m?.collapsible&&j!=null&&j<=m.collapsed+J,w=o&&j<=J;return e.jsx("div",{id:r,className:["ui-rszc__panel",x].filter(Boolean).join(" "),[ee]:r,"data-collapsed":o?"":void 0,inert:w||void 0,style:{flex:`${j??1} 1 0px`,...z},...k,children:u})}function ai({withHandle:t=!1,className:i,"aria-label":C,...A}){const d=n.useContext(xe),_=n.useRef(null),x=n.useRef(null),z=n.useRef({}),[u,k]=n.useState({}),[h,M]=n.useState(!1),r=(d?.direction??"horizontal")==="horizontal";if(n.useLayoutEffect(()=>{const g=_.current;if(!g)return;const v=Xe(g)??void 0,$=si(g)??void 0;(v!==u.before||$!==u.after)&&k({before:v,after:$})}),!d)return null;const c=u.before?d.configs.get(u.before):void 0,j=u.before?d.sizes[u.before]:void 0,m=()=>r&&!!_.current&&getComputedStyle(_.current).direction==="rtl",o=g=>{const v=_.current,$=v?.parentElement;if(g.button!==0||!v||!$)return;g.preventDefault(),v.focus({preventScroll:!0});const T=$.getBoundingClientRect(),b=r?T.width/($.offsetWidth||1):T.height/($.offsetHeight||1),s=[...$.children].filter(N=>N.hasAttribute(ee)).reduce((N,f)=>N+(r?f.offsetWidth:f.offsetHeight),0)*(b||1);x.current={pos:r?g.clientX:g.clientY,px:Math.max(1,s),sizes:d.read(),sign:m()?-1:1},v.setPointerCapture(g.pointerId),M(!0),d.dragging(!0)},w=g=>{const v=x.current;if(!v||!_.current||!v.sizes.length)return;const $=((r?g.clientX:g.clientY)-v.pos)/v.px*100*v.sign;d.resize(_.current,(T,b,s)=>ae(v.sizes,b,s,$))},L=()=>{x.current&&(x.current=null,M(!1),d.dragging(!1))},E=()=>{const g=_.current;g&&d.resize(g,(v,$,T)=>{const b=$[T].collapsible?T:$[T+1].collapsible?T+1:-1;if(b<0)return null;const s=$[b],N=b===T?u.before:u.after,f=b===T?1:-1;if(v[b]<=s.collapsed+J){const P=fe(z.current[N??""]??s.initial??s.min,s.min,s.max);return ae(v,$,T,(P-v[b])*f,!0)}return N&&(z.current[N]=v[b]),ae(v,$,T,(s.collapsed-v[b])*f)},!0)},D=g=>{const v=_.current;if(!v)return;const $=d.step*(g.shiftKey?2:1),T=r?m()?"ArrowRight":"ArrowLeft":"ArrowUp",b=r?m()?"ArrowLeft":"ArrowRight":"ArrowDown";g.key===T||g.key===b?(g.preventDefault(),d.resize(v,(s,N,f)=>ae(s,N,f,g.key===b?$:-$,!0),!0)):g.key==="Home"||g.key==="End"?(g.preventDefault(),d.resize(v,(s,N,f)=>ae(s,N,f,(g.key==="Home"?N[f].min:N[f].max)-s[f],!0),!0)):g.key==="Enter"&&(g.preventDefault(),E())},p=()=>{const g=_.current;g&&d.resize(g,(v,$,T)=>$[T].initial==null?null:ae(v,$,T,$[T].initial-v[T],!0),!0)};return e.jsx("div",{ref:_,className:["ui-rszc__handle",i].filter(Boolean).join(" "),role:"separator",tabIndex:0,"aria-orientation":r?"vertical":"horizontal","aria-label":C??"Resize","aria-controls":u.before,"aria-valuenow":j!=null?Math.round(j):void 0,"aria-valuemin":c?Math.round(c.collapsible?c.collapsed:c.min):0,"aria-valuemax":c?Math.round(c.max):100,"data-dragging":h||void 0,onPointerDown:o,onPointerMove:w,onPointerUp:L,onPointerCancel:L,onLostPointerCapture:L,onDoubleClick:p,onKeyDown:D,...A,children:t&&e.jsx("span",{className:"ui-rszc__grip","aria-hidden":"true"})})}const fe=(t,i,C)=>Math.min(C,Math.max(i,t));function Xe(t){let i=t.previousElementSibling;for(;i&&!i.hasAttribute(ee);)i=i.previousElementSibling;return i?.getAttribute(ee)??null}function si(t){let i=t.nextElementSibling;for(;i&&!i.hasAttribute(ee);)i=i.nextElementSibling;return i?.getAttribute(ee)??null}function ae(t,i,C,A,d=!1){const _=t.slice();if(Math.abs(A)<J)return _;const x=A>0?C:C+1,z=[];if(A>0)for(let r=C+1;r<t.length;r++)z.push(r);else for(let r=C;r>=0;r--)z.push(r);const u=i[x];let k=Math.abs(A);const h=u.collapsible&&t[x]<=u.collapsed+J&&u.min>u.collapsed;if(h){if(!d&&k<(u.min-u.collapsed)/2)return _;k=Math.max(k,u.min-u.collapsed)}if(k=Math.min(k,u.max-t[x]),k<=J)return _;let M=0;for(const r of z){const c=i[r],j=k-M;if(j<=J)break;const m=Math.max(0,t[r]-c.min),o=!(c.collapsible&&t[r]<=c.collapsed+J);if(r===z[0]&&c.collapsible&&o&&j>m+(c.min-c.collapsed)/2&&t[x]+(t[r]-c.collapsed)<=u.max+J){M+=t[r]-c.collapsed,_[r]=c.collapsed;break}if(!o)continue;const w=Math.min(m,j);_[r]=t[r]-w,M+=w}return h&&M<u.min-u.collapsed-J?t.slice():(_[x]=t[x]+M,_)}function ni(t,i){typeof t=="function"?t(i):t&&(t.current=i)}const oi=`
/* Colors as variables – override them on .ui-rszc (see Theming in the docs) */
.ui-rszc {
  --ui-rszc-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-rszc-line-active: rgba(0, 0, 0, 0.22);
  --ui-rszc-grip: var(--aui-surface, #ffffff);
  --ui-rszc-grip-edge: rgba(0, 0, 0, 0.1);
  --ui-rszc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-rszc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

  /* Fills what it is put in; the panes share it by their sizes */
  display: flex;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
}
.ui-rszc[data-direction="vertical"] { flex-direction: column; }
.ui-rszc *, .ui-rszc *::before, .ui-rszc *::after { box-sizing: border-box; }
.ui-rszc[data-resizing] { user-select: none; -webkit-user-select: none; }
.ui-rszc[data-direction="horizontal"][data-resizing] { cursor: col-resize; }
.ui-rszc[data-direction="vertical"][data-resizing] { cursor: row-resize; }
/* While dragging, iframes and text under the pointer don't catch it */
.ui-rszc[data-resizing] > .ui-rszc__panel { pointer-events: none; }

/* A pane: its share of the room, never pushed wider by its content; it scrolls when the content doesn't fit */
.ui-rszc__panel { position: relative; min-width: 0; min-height: 0; overflow: auto; }
.ui-rszc[data-snap] > .ui-rszc__panel { transition: flex-grow 220ms var(--ui-rszc-ease); }

/* The handle: a 0.5px hairline in the layout, a 12px grab strip over it */
.ui-rszc__handle {
  position: relative;
  z-index: 1;
  flex: none;
  outline: none;
  touch-action: none;
  user-select: none;
  border: 0 solid var(--ui-rszc-line);
  transition: border-color 150ms ease;
}
/* A border, so it stays one crisp device pixel on any screen */
.ui-rszc[data-direction="horizontal"] > .ui-rszc__handle { width: 0; border-inline-start-width: 0.5px; cursor: col-resize; }
.ui-rszc[data-direction="vertical"] > .ui-rszc__handle { height: 0; border-top-width: 0.5px; cursor: row-resize; }
.ui-rszc__handle::after { content: ""; position: absolute; border-radius: 4px; }
.ui-rszc[data-direction="horizontal"] > .ui-rszc__handle::after { top: 0; bottom: 0; left: -6px; right: -6px; }
.ui-rszc[data-direction="vertical"] > .ui-rszc__handle::after { left: 0; right: 0; top: -6px; bottom: -6px; }
/* The line firms up under the pointer (after a short rest, so passing over it stays calm) and while dragging */
.ui-rszc__handle:hover { border-color: var(--ui-rszc-line-active); transition-delay: 120ms; }
.ui-rszc__handle[data-dragging], .ui-rszc__handle:focus-visible { border-color: var(--ui-rszc-line-active); transition-delay: 0ms; }
/* Keyboard focus: the ring around the grab strip, inside it, so the panes' edges never cut it */
.ui-rszc__handle:focus-visible::after { outline: 2px solid var(--ui-rszc-focus); outline-offset: -2px; }

/* The grip: a small white pill on the line */
.ui-rszc__grip {
  position: absolute;
  z-index: 1;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  border-radius: 999px;
  background: var(--ui-rszc-grip);
  box-shadow: 0 0 0 0.5px var(--ui-rszc-grip-edge), 0 1px 2px rgba(0, 0, 0, 0.06);
  pointer-events: none;
}
.ui-rszc[data-direction="horizontal"] .ui-rszc__grip { width: 6px; height: 24px; }
.ui-rszc[data-direction="vertical"] .ui-rszc__grip { width: 24px; height: 6px; }

/* Touch screens: a wider strip for the finger and a bigger grip */
@media (pointer: coarse) {
  .ui-rszc[data-direction="horizontal"] > .ui-rszc__handle::after { left: -12px; right: -12px; }
  .ui-rszc[data-direction="vertical"] > .ui-rszc__handle::after { top: -12px; bottom: -12px; }
  .ui-rszc[data-direction="horizontal"] .ui-rszc__grip { width: 8px; height: 32px; }
  .ui-rszc[data-direction="vertical"] .ui-rszc__grip { width: 32px; height: 8px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-rszc[data-snap] > .ui-rszc__panel { transition: none; }
  .ui-rszc__handle { transition: none; }
}

/* Windows high contrast: the line keeps a system color */
@media (forced-colors: active) {
  .ui-rszc__handle { border-color: CanvasText; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-rszc {
  --ui-rszc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-rszc-line-active: rgba(255, 255, 255, 0.3);
  --ui-rszc-grip: var(--aui-surface, #1f1f22);
  --ui-rszc-grip-edge: rgba(255, 255, 255, 0.16);
  --ui-rszc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;G("i",Object.freeze(Object.defineProperty({__proto__:null,ResizableHandle:ai,ResizablePanel:ri,ResizablePanelGroup:ii},Symbol.toStringTag,{value:"Module"})));const _e=n.createContext(null),Q=.01,te="data-rsz-panel";function ci({direction:t="horizontal",onLayout:i,keyboardStep:C=5,className:A,style:d,children:_,ref:x,...z}){const u=n.useRef(null),k=n.useRef(new Map).current,[h,M]=n.useState({}),r=n.useRef(h);r.current=h;const[c,j]=n.useState(0),m=n.useRef(i);m.current=i;const o=n.useRef(0),w=n.useCallback(()=>u.current?[...u.current.children].filter(p=>p.hasAttribute(te)).map(p=>p.getAttribute(te)):[],[]);n.useLayoutEffect(()=>{const p=w(),g=r.current;if(!p.length)return;for(const f of[...k.keys()])p.includes(f)||k.delete(f);const v=p.filter(f=>g[f]!=null||k.get(f)?.initial!=null),$=v.reduce((f,P)=>f+(g[P]??k.get(P).initial),0),T=p.length>v.length?Math.max(0,100-$)/(p.length-v.length):0;let b=p.map(f=>g[f]??k.get(f)?.initial??T);const s=b.reduce((f,P)=>f+P,0)||1;b=b.map(f=>f*100/s),p.length===Object.keys(g).length&&p.every((f,P)=>Math.abs((g[f]??-1)-b[P])<Q)||M(Object.fromEntries(p.map((f,P)=>[f,b[P]])))},[c,w,k]);const L=n.useCallback(()=>(j(p=>p+1),()=>j(p=>p+1)),[]),E=n.useMemo(()=>({direction:t,sizes:h,configs:k,step:C,register:L,read:()=>w().map(p=>r.current[p]??0),dragging:p=>u.current?.toggleAttribute("data-resizing",p),resize:(p,g,v)=>{const $=w(),T=Ye(p),b=T?$.indexOf(T):-1;if(b<0||b>=$.length-1)return;const s=$.map(O=>r.current[O]??0),N=g(s,$.map(O=>k.get(O)??{min:0,max:100,collapsible:!1,collapsed:0}),b);if(!N||N.every((O,y)=>Math.abs(O-s[y])<Q))return;const f=u.current;f&&v&&(f.setAttribute("data-snap",""),window.clearTimeout(o.current),o.current=window.setTimeout(()=>f.removeAttribute("data-snap"),240));const P=Object.fromEntries($.map((O,y)=>[O,N[y]]));r.current=P,M(P),m.current?.(N.map(O=>Math.round(O*100)/100))}}),[t,h,k,C,L,w]),D=n.useCallback(p=>{u.current=p,pi(x,p)},[x]);return e.jsxs(_e.Provider,{value:E,children:[e.jsx("style",{href:"ui-resizable",precedence:"default",children:gi}),e.jsx("div",{ref:D,className:["ui-rsz",A].filter(Boolean).join(" "),"data-direction":t,style:d,...z,children:_})]})}function ui({defaultSize:t,minSize:i=0,maxSize:C=100,collapsible:A=!1,collapsedSize:d=0,id:_,className:x,style:z,children:u,...k}){const h=n.useContext(_e),M=n.useId(),r=_??M,c=me(i,0,100);h?.configs.set(r,{min:c,max:me(C,c,100),collapsible:A,collapsed:me(d,0,c),initial:t}),n.useLayoutEffect(()=>{if(h)return h.register()},[r]);const j=h?.sizes[r]??t,m=h?.configs.get(r),o=!!m?.collapsible&&j!=null&&j<=m.collapsed+Q,w=o&&j<=Q;return e.jsx("div",{id:r,className:["ui-rsz__panel",x].filter(Boolean).join(" "),[te]:r,"data-collapsed":o?"":void 0,inert:w||void 0,style:{flex:`${j??1} 1 0px`,...z},...k,children:u})}function li({withHandle:t=!1,className:i,"aria-label":C,...A}){const d=n.useContext(_e),_=n.useRef(null),x=n.useRef(null),z=n.useRef({}),[u,k]=n.useState({}),[h,M]=n.useState(!1),r=(d?.direction??"horizontal")==="horizontal";if(n.useLayoutEffect(()=>{const g=_.current;if(!g)return;const v=Ye(g)??void 0,$=di(g)??void 0;(v!==u.before||$!==u.after)&&k({before:v,after:$})}),!d)return null;const c=u.before?d.configs.get(u.before):void 0,j=u.before?d.sizes[u.before]:void 0,m=()=>r&&!!_.current&&getComputedStyle(_.current).direction==="rtl",o=g=>{const v=_.current,$=v?.parentElement;if(g.button!==0||!v||!$)return;g.preventDefault(),v.focus({preventScroll:!0});const T=$.getBoundingClientRect(),b=r?T.width/($.offsetWidth||1):T.height/($.offsetHeight||1),s=[...$.children].filter(N=>N.hasAttribute(te)).reduce((N,f)=>N+(r?f.offsetWidth:f.offsetHeight),0)*(b||1);x.current={pos:r?g.clientX:g.clientY,px:Math.max(1,s),sizes:d.read(),sign:m()?-1:1},v.setPointerCapture(g.pointerId),M(!0),d.dragging(!0)},w=g=>{const v=x.current;if(!v||!_.current||!v.sizes.length)return;const $=((r?g.clientX:g.clientY)-v.pos)/v.px*100*v.sign;d.resize(_.current,(T,b,s)=>se(v.sizes,b,s,$))},L=()=>{x.current&&(x.current=null,M(!1),d.dragging(!1))},E=()=>{const g=_.current;g&&d.resize(g,(v,$,T)=>{const b=$[T].collapsible?T:$[T+1].collapsible?T+1:-1;if(b<0)return null;const s=$[b],N=b===T?u.before:u.after,f=b===T?1:-1;if(v[b]<=s.collapsed+Q){const P=me(z.current[N??""]??s.initial??s.min,s.min,s.max);return se(v,$,T,(P-v[b])*f,!0)}return N&&(z.current[N]=v[b]),se(v,$,T,(s.collapsed-v[b])*f)},!0)},D=g=>{const v=_.current;if(!v)return;const $=d.step*(g.shiftKey?2:1),T=r?m()?"ArrowRight":"ArrowLeft":"ArrowUp",b=r?m()?"ArrowLeft":"ArrowRight":"ArrowDown";g.key===T||g.key===b?(g.preventDefault(),d.resize(v,(s,N,f)=>se(s,N,f,g.key===b?$:-$,!0),!0)):g.key==="Home"||g.key==="End"?(g.preventDefault(),d.resize(v,(s,N,f)=>se(s,N,f,(g.key==="Home"?N[f].min:N[f].max)-s[f],!0),!0)):g.key==="Enter"&&(g.preventDefault(),E())},p=()=>{const g=_.current;g&&d.resize(g,(v,$,T)=>$[T].initial==null?null:se(v,$,T,$[T].initial-v[T],!0),!0)};return e.jsx("div",{ref:_,className:["ui-rsz__handle",i].filter(Boolean).join(" "),role:"separator",tabIndex:0,"aria-orientation":r?"vertical":"horizontal","aria-label":C??"Resize","aria-controls":u.before,"aria-valuenow":j!=null?Math.round(j):void 0,"aria-valuemin":c?Math.round(c.collapsible?c.collapsed:c.min):0,"aria-valuemax":c?Math.round(c.max):100,"data-dragging":h||void 0,onPointerDown:o,onPointerMove:w,onPointerUp:L,onPointerCancel:L,onLostPointerCapture:L,onDoubleClick:p,onKeyDown:D,...A,children:t&&e.jsx("span",{className:"ui-rsz__grip","aria-hidden":"true"})})}const me=(t,i,C)=>Math.min(C,Math.max(i,t));function Ye(t){let i=t.previousElementSibling;for(;i&&!i.hasAttribute(te);)i=i.previousElementSibling;return i?.getAttribute(te)??null}function di(t){let i=t.nextElementSibling;for(;i&&!i.hasAttribute(te);)i=i.nextElementSibling;return i?.getAttribute(te)??null}function se(t,i,C,A,d=!1){const _=t.slice();if(Math.abs(A)<Q)return _;const x=A>0?C:C+1,z=[];if(A>0)for(let r=C+1;r<t.length;r++)z.push(r);else for(let r=C;r>=0;r--)z.push(r);const u=i[x];let k=Math.abs(A);const h=u.collapsible&&t[x]<=u.collapsed+Q&&u.min>u.collapsed;if(h){if(!d&&k<(u.min-u.collapsed)/2)return _;k=Math.max(k,u.min-u.collapsed)}if(k=Math.min(k,u.max-t[x]),k<=Q)return _;let M=0;for(const r of z){const c=i[r],j=k-M;if(j<=Q)break;const m=Math.max(0,t[r]-c.min),o=!(c.collapsible&&t[r]<=c.collapsed+Q);if(r===z[0]&&c.collapsible&&o&&j>m+(c.min-c.collapsed)/2&&t[x]+(t[r]-c.collapsed)<=u.max+Q){M+=t[r]-c.collapsed,_[r]=c.collapsed;break}if(!o)continue;const w=Math.min(m,j);_[r]=t[r]-w,M+=w}return h&&M<u.min-u.collapsed-Q?t.slice():(_[x]=t[x]+M,_)}function pi(t,i){typeof t=="function"?t(i):t&&(t.current=i)}const gi=`
/* Colors as variables – override them on .ui-rsz (see Theming in the docs) */
.ui-rsz {
  --ui-rsz-line: var(--aui-border, #ececec);
  --ui-rsz-line-active: #c4c4c8;
  --ui-rsz-grip: var(--aui-surface, #ffffff);
  --ui-rsz-grip-edge: #e1e1e4;
  --ui-rsz-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-rsz-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

  /* Fills what it is put in; the panes share it by their sizes */
  display: flex;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
}
.ui-rsz[data-direction="vertical"] { flex-direction: column; }
.ui-rsz *, .ui-rsz *::before, .ui-rsz *::after { box-sizing: border-box; }
.ui-rsz[data-resizing] { user-select: none; -webkit-user-select: none; }
.ui-rsz[data-direction="horizontal"][data-resizing] { cursor: col-resize; }
.ui-rsz[data-direction="vertical"][data-resizing] { cursor: row-resize; }
/* While dragging, iframes and text under the pointer don't catch it */
.ui-rsz[data-resizing] > .ui-rsz__panel { pointer-events: none; }

/* A pane: its share of the room, never pushed wider by its content; it scrolls when the content doesn't fit */
.ui-rsz__panel { position: relative; min-width: 0; min-height: 0; overflow: auto; }
.ui-rsz[data-snap] > .ui-rsz__panel { transition: flex-grow 220ms var(--ui-rsz-ease); }

/* The handle: a 1px line in the layout, a 12px grab strip over it */
.ui-rsz__handle {
  position: relative;
  z-index: 1;
  flex: none;
  outline: none;
  touch-action: none;
  user-select: none;
  border: 0 solid var(--ui-rsz-line);
  transition: border-color 150ms ease;
}
.ui-rsz[data-direction="horizontal"] > .ui-rsz__handle { width: 0; border-inline-start-width: 1px; cursor: col-resize; }
.ui-rsz[data-direction="vertical"] > .ui-rsz__handle { height: 0; border-top-width: 1px; cursor: row-resize; }
.ui-rsz__handle::after { content: ""; position: absolute; border-radius: 4px; }
.ui-rsz[data-direction="horizontal"] > .ui-rsz__handle::after { top: 0; bottom: 0; left: -6px; right: -6px; }
.ui-rsz[data-direction="vertical"] > .ui-rsz__handle::after { left: 0; right: 0; top: -6px; bottom: -6px; }
/* The line firms up under the pointer (after a short rest, so passing over it stays calm) and while dragging */
.ui-rsz__handle:hover { border-color: var(--ui-rsz-line-active); transition-delay: 120ms; }
.ui-rsz__handle[data-dragging], .ui-rsz__handle:focus-visible { border-color: var(--ui-rsz-line-active); transition-delay: 0ms; }
/* Keyboard focus: the ring around the grab strip, inside it, so the panes' edges never cut it */
.ui-rsz__handle:focus-visible::after { outline: 2px solid var(--ui-rsz-focus); outline-offset: -2px; }

/* The grip: a small white pill on the line, a 1px edge */
.ui-rsz__grip {
  position: absolute;
  z-index: 1;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  border-radius: 999px;
  background: var(--ui-rsz-grip);
  box-shadow: 0 0 0 1px var(--ui-rsz-grip-edge), 0 1px 2px rgba(0, 0, 0, 0.06);
  pointer-events: none;
}
.ui-rsz[data-direction="horizontal"] .ui-rsz__grip { width: 8px; height: 28px; }
.ui-rsz[data-direction="vertical"] .ui-rsz__grip { width: 28px; height: 8px; }

/* Touch screens: a wider strip for the finger and a bigger grip */
@media (pointer: coarse) {
  .ui-rsz[data-direction="horizontal"] > .ui-rsz__handle::after { left: -12px; right: -12px; }
  .ui-rsz[data-direction="vertical"] > .ui-rsz__handle::after { top: -12px; bottom: -12px; }
  .ui-rsz[data-direction="horizontal"] .ui-rsz__grip { width: 10px; height: 36px; }
  .ui-rsz[data-direction="vertical"] .ui-rsz__grip { width: 36px; height: 10px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-rsz[data-snap] > .ui-rsz__panel { transition: none; }
  .ui-rsz__handle { transition: none; }
}

/* Windows high contrast: the line keeps a system color */
@media (forced-colors: active) {
  .ui-rsz__handle { border-color: CanvasText; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-rsz {
  --ui-rsz-line: var(--aui-border, #26262a);
  --ui-rsz-line-active: #4a4a50;
  --ui-rsz-grip: var(--aui-surface, #1c1c1e);
  --ui-rsz-grip-edge: #34343a;
  --ui-rsz-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;G("j",Object.freeze(Object.defineProperty({__proto__:null,ResizableHandle:li,ResizablePanel:ui,ResizablePanelGroup:ci},Symbol.toStringTag,{value:"Module"})));function hi({orientation:t="vertical",type:i="hover",fade:C=!1,maxHeight:A,viewportRef:d,onScroll:_,className:x,style:z,children:u,"aria-label":k,"aria-labelledby":h,ref:M,...r}){const c=n.useRef(null),j=n.useRef(null),m=n.useRef(null),o=n.useRef({y:null,x:null}),w=n.useRef(0),L=n.useRef(null),[E,D]=n.useState(!1),p=t!=="horizontal",g=t!=="vertical",v=n.useCallback(()=>{const y=j.current,R=c.current;if(!y||!R)return;const B=getComputedStyle(R),V=B.direction==="rtl",F=parseFloat(B.getPropertyValue("--ui-sac-fade"))||24,q={y:p&&y.scrollHeight-y.clientHeight>1,x:g&&y.scrollWidth-y.clientWidth>1};for(const U of["y","x"]){R.toggleAttribute(`data-scroll-${U}`,q[U]);const Y=o.current[U],Z=Y?.parentElement;if(!q[U]||!Y||!Z)continue;const X=U==="y"?y.clientHeight:y.clientWidth,a=U==="y"?y.scrollHeight:y.scrollWidth,l=Math.abs(U==="y"?y.scrollTop:y.scrollLeft),S=U==="y"?Z.clientHeight:Z.clientWidth,H=Math.max(Math.min(24,S),Math.round(S*X/a)),I=a-X>0?(S-H)*Math.min(l,a-X)/(a-X):0;U==="y"?(Y.style.height=`${H}px`,Y.style.transform=`translate3d(0, ${I}px, 0)`):(Y.style.width=`${H}px`,Y.style.transform=`translate3d(${V?-I:I}px, 0, 0)`);const W=a-X-l;R.style.setProperty(`--ui-sac-${U}-start`,`${Math.min(l,F)}px`),R.style.setProperty(`--ui-sac-${U}-end`,`${Math.min(Math.max(W,0),F)}px`)}q.y||(R.style.setProperty("--ui-sac-y-start","0px"),R.style.setProperty("--ui-sac-y-end","0px")),q.x||(R.style.setProperty("--ui-sac-x-start","0px"),R.style.setProperty("--ui-sac-x-end","0px")),D(q.x||q.y)},[g,p]);n.useLayoutEffect(()=>{if(v(),typeof ResizeObserver>"u")return;const y=new ResizeObserver(()=>v());return j.current&&y.observe(j.current),m.current&&y.observe(m.current),()=>y.disconnect()},[v]),n.useEffect(()=>()=>window.clearTimeout(w.current),[]);const $=y=>{v();const R=c.current;R&&(R.setAttribute("data-scrolling",""),window.clearTimeout(w.current),w.current=window.setTimeout(()=>R.removeAttribute("data-scrolling"),800)),_?.(y)},T=y=>R=>{const B=j.current,V=o.current[y],F=V?.parentElement;if(R.button!==0||!B||!V||!F)return;R.preventDefault(),R.stopPropagation();const q=F.getBoundingClientRect(),U=y==="y"?q.height/(F.offsetHeight||1):q.width/(F.offsetWidth||1),Y=y==="y"?F.clientHeight:F.clientWidth,Z=y==="y"?V.offsetHeight:V.offsetWidth,X=y==="y"?B.scrollHeight-B.clientHeight:B.scrollWidth-B.clientWidth;L.current={axis:y,from:y==="y"?R.clientY:R.clientX,start:y==="y"?B.scrollTop:B.scrollLeft,per:X/Math.max(1,Y-Z)/(U||1)},V.setPointerCapture(R.pointerId),c.current?.setAttribute("data-dragging","")},b=y=>{const R=L.current,B=j.current;if(!R||!B)return;const V=((R.axis==="y"?y.clientY:y.clientX)-R.from)*R.per;R.axis==="y"?B.scrollTop=R.start+V:B.scrollLeft=R.start+V},s=()=>{L.current=null,c.current?.removeAttribute("data-dragging")},N=y=>R=>{const B=j.current,V=o.current[y];if(R.button!==0||!B||!V||R.target===V)return;R.preventDefault();const F=V.getBoundingClientRect(),q=y==="y"?R.clientY<F.top:getComputedStyle(B).direction==="rtl"?R.clientX>F.right:R.clientX<F.left,U=(y==="y"?B.clientHeight:B.clientWidth)*.9*(q?-1:1),Y=y==="x"&&getComputedStyle(B).direction==="rtl"?-1:1,Z=!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;B.scrollBy({[y==="y"?"top":"left"]:U*Y,behavior:Z?"smooth":"auto"})},f=n.useCallback(y=>{j.current=y,Ke(d,y)},[d]),P=n.useCallback(y=>{c.current=y,Ke(M,y)},[M]),O=y=>e.jsx("div",{className:"ui-sac__bar","data-axis":y,"aria-hidden":"true",onPointerDown:N(y),children:e.jsx("div",{className:"ui-sac__thumb",ref:R=>{o.current[y]=R},onPointerDown:T(y),onPointerMove:b,onPointerUp:s,onPointerCancel:s,onLostPointerCapture:s})});return e.jsxs("div",{ref:P,className:["ui-sac",x].filter(Boolean).join(" "),"data-orientation":t,"data-type":i,"data-fade":C?"":void 0,style:A!=null?{maxHeight:A,...z}:z,...r,children:[e.jsx("style",{href:"ui-scroll-area-clean",precedence:"default",children:fi}),e.jsx("div",{ref:f,className:"ui-sac__viewport",tabIndex:E?0:void 0,role:k||h?"region":void 0,"aria-label":k,"aria-labelledby":h,onScroll:$,children:e.jsx("div",{ref:m,className:"ui-sac__content",children:u})}),p&&O("y"),g&&O("x")]})}function Ke(t,i){typeof t=="function"?t(i):t&&(t.current=i)}const fi=`
/* The fades' lengths animate as you near an end */
@property --ui-sac-y-start { syntax: "<length>"; inherits: true; initial-value: 0px; }
@property --ui-sac-y-end { syntax: "<length>"; inherits: true; initial-value: 0px; }
@property --ui-sac-x-start { syntax: "<length>"; inherits: true; initial-value: 0px; }
@property --ui-sac-x-end { syntax: "<length>"; inherits: true; initial-value: 0px; }

/* Colors and sizes as variables – override them on .ui-sac (see Theming in the docs) */
.ui-sac {
  --ui-sac-thumb: rgba(0, 0, 0, 0.2);
  --ui-sac-thumb-hover: rgba(0, 0, 0, 0.34);
  --ui-sac-thumb-active: rgba(0, 0, 0, 0.45);
  --ui-sac-size: 5px;
  --ui-sac-size-hover: 7px;
  --ui-sac-inset: 2px;
  --ui-sac-fade: 24px;
  --ui-sac-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-sac-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

  /* A column, so a height or max-height on the box is what the viewport fills */
  position: relative;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
}
.ui-sac *, .ui-sac *::before, .ui-sac *::after { box-sizing: border-box; }

/* The element that scrolls: the browser's own scrolling, its bar hidden – ours is drawn on top */
.ui-sac__viewport {
  flex: 1 1 auto;
  min-width: 0;
  min-height: 0;
  border-radius: inherit;
  overflow: hidden;
  overscroll-behavior: contain;
  scrollbar-width: none;
  -webkit-overflow-scrolling: touch;
}
.ui-sac__viewport::-webkit-scrollbar { display: none; }
.ui-sac[data-orientation="vertical"] > .ui-sac__viewport { overflow-y: auto; }
.ui-sac[data-orientation="horizontal"] > .ui-sac__viewport { overflow-x: auto; }
.ui-sac[data-orientation="both"] > .ui-sac__viewport { overflow: auto; }
.ui-sac__viewport:focus { outline: none; }
/* Inside the box, so no card edge or overflow cuts it */
.ui-sac__viewport:focus-visible { outline: 2px solid var(--ui-sac-focus); outline-offset: -2px; }

/* Sideways the content keeps its natural width, so a wide row really overflows; text still wraps at the box */
.ui-sac:not([data-orientation="vertical"]) .ui-sac__content { min-width: fit-content; }

/* Soft fades where there is more – a mask, so it works on any background */
.ui-sac[data-fade][data-scroll-y] > .ui-sac__viewport {
  -webkit-mask-image: linear-gradient(to bottom, transparent, #000 var(--ui-sac-y-start), #000 calc(100% - var(--ui-sac-y-end)), transparent);
  mask-image: linear-gradient(to bottom, transparent, #000 var(--ui-sac-y-start), #000 calc(100% - var(--ui-sac-y-end)), transparent);
}
.ui-sac[data-fade][data-scroll-x]:not([data-scroll-y]) > .ui-sac__viewport {
  -webkit-mask-image: linear-gradient(to right, transparent, #000 var(--ui-sac-x-start), #000 calc(100% - var(--ui-sac-x-end)), transparent);
  mask-image: linear-gradient(to right, transparent, #000 var(--ui-sac-x-start), #000 calc(100% - var(--ui-sac-x-end)), transparent);
}
.ui-sac[data-fade][dir="rtl"][data-scroll-x]:not([data-scroll-y]) > .ui-sac__viewport,
[dir="rtl"] .ui-sac[data-fade][data-scroll-x]:not([data-scroll-y]) > .ui-sac__viewport {
  -webkit-mask-image: linear-gradient(to left, transparent, #000 var(--ui-sac-x-start), #000 calc(100% - var(--ui-sac-x-end)), transparent);
  mask-image: linear-gradient(to left, transparent, #000 var(--ui-sac-x-start), #000 calc(100% - var(--ui-sac-x-end)), transparent);
}
.ui-sac[data-fade] {
  transition: --ui-sac-y-start 160ms ease, --ui-sac-y-end 160ms ease, --ui-sac-x-start 160ms ease, --ui-sac-x-end 160ms ease;
}

/* The bar: a 10px strip over the content's edge, the thumb in it – hidden until there is something to scroll */
.ui-sac__bar {
  position: absolute;
  z-index: 1;
  display: none;
  opacity: 0;
  touch-action: none;
  user-select: none;
  transition: opacity 280ms var(--ui-sac-ease);
}
.ui-sac__bar[data-axis="y"] { top: var(--ui-sac-inset); bottom: var(--ui-sac-inset); inset-inline-end: 0; width: 10px; }
.ui-sac__bar[data-axis="x"] { left: var(--ui-sac-inset); right: var(--ui-sac-inset); bottom: 0; height: 10px; }
/* Both bars: each stops short of the corner the other one runs into */
.ui-sac[data-scroll-y][data-scroll-x] > .ui-sac__bar[data-axis="y"] { bottom: 10px; }
.ui-sac[data-scroll-y][data-scroll-x] > .ui-sac__bar[data-axis="x"] { inset-inline-end: 10px; }
.ui-sac[data-scroll-y] > .ui-sac__bar[data-axis="y"], .ui-sac[data-scroll-x] > .ui-sac__bar[data-axis="x"] { display: block; }

.ui-sac__thumb {
  position: absolute;
  border-radius: 999px;
  background: var(--ui-sac-thumb);
  cursor: default;
  transition: background-color 150ms ease, width 150ms var(--ui-sac-ease), height 150ms var(--ui-sac-ease);
  will-change: transform;
}
/* A wider, invisible grab area around the thin thumb */
.ui-sac__thumb::before { content: ""; position: absolute; inset: -4px; }
.ui-sac__bar[data-axis="y"] > .ui-sac__thumb { top: 0; inset-inline-end: var(--ui-sac-inset); width: var(--ui-sac-size); }
.ui-sac__bar[data-axis="x"] > .ui-sac__thumb { inset-inline-start: 0; bottom: var(--ui-sac-inset); height: var(--ui-sac-size); }
.ui-sac__bar[data-axis="y"]:hover > .ui-sac__thumb, .ui-sac[data-dragging] > .ui-sac__bar[data-axis="y"] > .ui-sac__thumb { width: var(--ui-sac-size-hover); }
.ui-sac__bar[data-axis="x"]:hover > .ui-sac__thumb, .ui-sac[data-dragging] > .ui-sac__bar[data-axis="x"] > .ui-sac__thumb { height: var(--ui-sac-size-hover); }
.ui-sac__bar:hover > .ui-sac__thumb { background: var(--ui-sac-thumb-hover); }
.ui-sac[data-dragging] .ui-sac__thumb { background: var(--ui-sac-thumb-active); }
.ui-sac[data-dragging] { user-select: none; }

/* When it shows: hover – while the pointer is over the box or it scrolls · scroll – only while it scrolls · always */
.ui-sac[data-type="always"] > .ui-sac__bar,
.ui-sac[data-scrolling] > .ui-sac__bar,
.ui-sac[data-dragging] > .ui-sac__bar { opacity: 1; transition-duration: 120ms; }
@media (hover: hover) {
  .ui-sac[data-type="hover"]:hover > .ui-sac__bar { opacity: 1; transition-duration: 120ms; }
}
/* Faded out it lets the pointer through to the content under it */
.ui-sac > .ui-sac__bar { pointer-events: none; }
.ui-sac:is([data-type="always"], [data-scrolling], [data-dragging]) > .ui-sac__bar { pointer-events: auto; }
@media (hover: hover) {
  .ui-sac[data-type="hover"]:hover > .ui-sac__bar { pointer-events: auto; }
}

/* Touch screens: the finger scrolls the content – the bar only shows where you are, a little thicker */
@media (pointer: coarse) {
  .ui-sac { --ui-sac-size: 4px; --ui-sac-size-hover: 4px; }
  .ui-sac > .ui-sac__bar { pointer-events: none; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-sac__bar, .ui-sac__thumb, .ui-sac[data-fade] { transition-duration: 1ms !important; }
}

/* Windows high contrast: the thumb keeps a system color */
@media (forced-colors: active) {
  .ui-sac__thumb { background: CanvasText; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-sac {
  --ui-sac-thumb: rgba(255, 255, 255, 0.2);
  --ui-sac-thumb-hover: rgba(255, 255, 255, 0.34);
  --ui-sac-thumb-active: rgba(255, 255, 255, 0.46);
  --ui-sac-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;G("s",Object.freeze(Object.defineProperty({__proto__:null,ScrollArea:hi},Symbol.toStringTag,{value:"Module"})));function mi({orientation:t="vertical",type:i="hover",fade:C=!1,maxHeight:A,viewportRef:d,onScroll:_,className:x,style:z,children:u,"aria-label":k,"aria-labelledby":h,ref:M,...r}){const c=n.useRef(null),j=n.useRef(null),m=n.useRef(null),o=n.useRef({y:null,x:null}),w=n.useRef(0),L=n.useRef(null),[E,D]=n.useState(!1),p=t!=="horizontal",g=t!=="vertical",v=n.useCallback(()=>{const y=j.current,R=c.current;if(!y||!R)return;const B=getComputedStyle(R),V=B.direction==="rtl",F=parseFloat(B.getPropertyValue("--ui-sa-fade"))||28,q={y:p&&y.scrollHeight-y.clientHeight>1,x:g&&y.scrollWidth-y.clientWidth>1};for(const U of["y","x"]){R.toggleAttribute(`data-scroll-${U}`,q[U]);const Y=o.current[U],Z=Y?.parentElement;if(!q[U]||!Y||!Z)continue;const X=U==="y"?y.clientHeight:y.clientWidth,a=U==="y"?y.scrollHeight:y.scrollWidth,l=Math.abs(U==="y"?y.scrollTop:y.scrollLeft),S=U==="y"?Z.clientHeight:Z.clientWidth,H=Math.max(Math.min(24,S),Math.round(S*X/a)),I=a-X>0?(S-H)*Math.min(l,a-X)/(a-X):0;U==="y"?(Y.style.height=`${H}px`,Y.style.transform=`translate3d(0, ${I}px, 0)`):(Y.style.width=`${H}px`,Y.style.transform=`translate3d(${V?-I:I}px, 0, 0)`);const W=a-X-l;R.style.setProperty(`--ui-sa-${U}-start`,`${Math.min(l,F)}px`),R.style.setProperty(`--ui-sa-${U}-end`,`${Math.min(Math.max(W,0),F)}px`)}q.y||(R.style.setProperty("--ui-sa-y-start","0px"),R.style.setProperty("--ui-sa-y-end","0px")),q.x||(R.style.setProperty("--ui-sa-x-start","0px"),R.style.setProperty("--ui-sa-x-end","0px")),D(q.x||q.y)},[g,p]);n.useLayoutEffect(()=>{if(v(),typeof ResizeObserver>"u")return;const y=new ResizeObserver(()=>v());return j.current&&y.observe(j.current),m.current&&y.observe(m.current),()=>y.disconnect()},[v]),n.useEffect(()=>()=>window.clearTimeout(w.current),[]);const $=y=>{v();const R=c.current;R&&(R.setAttribute("data-scrolling",""),window.clearTimeout(w.current),w.current=window.setTimeout(()=>R.removeAttribute("data-scrolling"),800)),_?.(y)},T=y=>R=>{const B=j.current,V=o.current[y],F=V?.parentElement;if(R.button!==0||!B||!V||!F)return;R.preventDefault(),R.stopPropagation();const q=F.getBoundingClientRect(),U=y==="y"?q.height/(F.offsetHeight||1):q.width/(F.offsetWidth||1),Y=y==="y"?F.clientHeight:F.clientWidth,Z=y==="y"?V.offsetHeight:V.offsetWidth,X=y==="y"?B.scrollHeight-B.clientHeight:B.scrollWidth-B.clientWidth;L.current={axis:y,from:y==="y"?R.clientY:R.clientX,start:y==="y"?B.scrollTop:B.scrollLeft,per:X/Math.max(1,Y-Z)/(U||1)},V.setPointerCapture(R.pointerId),c.current?.setAttribute("data-dragging","")},b=y=>{const R=L.current,B=j.current;if(!R||!B)return;const V=((R.axis==="y"?y.clientY:y.clientX)-R.from)*R.per;R.axis==="y"?B.scrollTop=R.start+V:B.scrollLeft=R.start+V},s=()=>{L.current=null,c.current?.removeAttribute("data-dragging")},N=y=>R=>{const B=j.current,V=o.current[y];if(R.button!==0||!B||!V||R.target===V)return;R.preventDefault();const F=V.getBoundingClientRect(),q=y==="y"?R.clientY<F.top:getComputedStyle(B).direction==="rtl"?R.clientX>F.right:R.clientX<F.left,U=(y==="y"?B.clientHeight:B.clientWidth)*.9*(q?-1:1),Y=y==="x"&&getComputedStyle(B).direction==="rtl"?-1:1,Z=!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;B.scrollBy({[y==="y"?"top":"left"]:U*Y,behavior:Z?"smooth":"auto"})},f=n.useCallback(y=>{j.current=y,Ze(d,y)},[d]),P=n.useCallback(y=>{c.current=y,Ze(M,y)},[M]),O=y=>e.jsx("div",{className:"ui-sa__bar","data-axis":y,"aria-hidden":"true",onPointerDown:N(y),children:e.jsx("div",{className:"ui-sa__thumb",ref:R=>{o.current[y]=R},onPointerDown:T(y),onPointerMove:b,onPointerUp:s,onPointerCancel:s,onLostPointerCapture:s})});return e.jsxs("div",{ref:P,className:["ui-sa",x].filter(Boolean).join(" "),"data-orientation":t,"data-type":i,"data-fade":C?"":void 0,style:A!=null?{maxHeight:A,...z}:z,...r,children:[e.jsx("style",{href:"ui-scroll-area",precedence:"default",children:bi}),e.jsx("div",{ref:f,className:"ui-sa__viewport",tabIndex:E?0:void 0,role:k||h?"region":void 0,"aria-label":k,"aria-labelledby":h,onScroll:$,children:e.jsx("div",{ref:m,className:"ui-sa__content",children:u})}),p&&O("y"),g&&O("x")]})}function Ze(t,i){typeof t=="function"?t(i):t&&(t.current=i)}const bi=`
/* The fades' lengths animate as you near an end */
@property --ui-sa-y-start { syntax: "<length>"; inherits: true; initial-value: 0px; }
@property --ui-sa-y-end { syntax: "<length>"; inherits: true; initial-value: 0px; }
@property --ui-sa-x-start { syntax: "<length>"; inherits: true; initial-value: 0px; }
@property --ui-sa-x-end { syntax: "<length>"; inherits: true; initial-value: 0px; }

/* Colors and sizes as variables – override them on .ui-sa (see Theming in the docs) */
.ui-sa {
  --ui-sa-thumb: rgba(0, 0, 0, 0.22);
  --ui-sa-thumb-hover: rgba(0, 0, 0, 0.36);
  --ui-sa-thumb-active: rgba(0, 0, 0, 0.48);
  --ui-sa-size: 6px;
  --ui-sa-size-hover: 8px;
  --ui-sa-inset: 2px;
  --ui-sa-fade: 28px;
  --ui-sa-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-sa-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

  /* A column, so a height or max-height on the box is what the viewport fills */
  position: relative;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
}
.ui-sa *, .ui-sa *::before, .ui-sa *::after { box-sizing: border-box; }

/* The element that scrolls: the browser's own scrolling, its bar hidden – ours is drawn on top */
.ui-sa__viewport {
  flex: 1 1 auto;
  min-width: 0;
  min-height: 0;
  border-radius: inherit;
  overflow: hidden;
  overscroll-behavior: contain;
  scrollbar-width: none;
  -webkit-overflow-scrolling: touch;
}
.ui-sa__viewport::-webkit-scrollbar { display: none; }
.ui-sa[data-orientation="vertical"] > .ui-sa__viewport { overflow-y: auto; }
.ui-sa[data-orientation="horizontal"] > .ui-sa__viewport { overflow-x: auto; }
.ui-sa[data-orientation="both"] > .ui-sa__viewport { overflow: auto; }
.ui-sa__viewport:focus { outline: none; }
/* Inside the box, so no card edge or overflow cuts it */
.ui-sa__viewport:focus-visible { outline: 2px solid var(--ui-sa-focus); outline-offset: -2px; }

/* Sideways the content keeps its natural width, so a wide row really overflows; text still wraps at the box */
.ui-sa:not([data-orientation="vertical"]) .ui-sa__content { min-width: fit-content; }

/* Soft fades where there is more – a mask, so it works on any background */
.ui-sa[data-fade][data-scroll-y] > .ui-sa__viewport {
  -webkit-mask-image: linear-gradient(to bottom, transparent, #000 var(--ui-sa-y-start), #000 calc(100% - var(--ui-sa-y-end)), transparent);
  mask-image: linear-gradient(to bottom, transparent, #000 var(--ui-sa-y-start), #000 calc(100% - var(--ui-sa-y-end)), transparent);
}
.ui-sa[data-fade][data-scroll-x]:not([data-scroll-y]) > .ui-sa__viewport {
  -webkit-mask-image: linear-gradient(to right, transparent, #000 var(--ui-sa-x-start), #000 calc(100% - var(--ui-sa-x-end)), transparent);
  mask-image: linear-gradient(to right, transparent, #000 var(--ui-sa-x-start), #000 calc(100% - var(--ui-sa-x-end)), transparent);
}
.ui-sa[data-fade][dir="rtl"][data-scroll-x]:not([data-scroll-y]) > .ui-sa__viewport,
[dir="rtl"] .ui-sa[data-fade][data-scroll-x]:not([data-scroll-y]) > .ui-sa__viewport {
  -webkit-mask-image: linear-gradient(to left, transparent, #000 var(--ui-sa-x-start), #000 calc(100% - var(--ui-sa-x-end)), transparent);
  mask-image: linear-gradient(to left, transparent, #000 var(--ui-sa-x-start), #000 calc(100% - var(--ui-sa-x-end)), transparent);
}
.ui-sa[data-fade] {
  transition: --ui-sa-y-start 160ms ease, --ui-sa-y-end 160ms ease, --ui-sa-x-start 160ms ease, --ui-sa-x-end 160ms ease;
}

/* The bar: a 10px strip over the content's edge, the thumb in it – hidden until there is something to scroll */
.ui-sa__bar {
  position: absolute;
  z-index: 1;
  display: none;
  opacity: 0;
  touch-action: none;
  user-select: none;
  transition: opacity 280ms var(--ui-sa-ease);
}
.ui-sa__bar[data-axis="y"] { top: var(--ui-sa-inset); bottom: var(--ui-sa-inset); inset-inline-end: 0; width: 10px; }
.ui-sa__bar[data-axis="x"] { left: var(--ui-sa-inset); right: var(--ui-sa-inset); bottom: 0; height: 10px; }
/* Both bars: each stops short of the corner the other one runs into */
.ui-sa[data-scroll-y][data-scroll-x] > .ui-sa__bar[data-axis="y"] { bottom: 10px; }
.ui-sa[data-scroll-y][data-scroll-x] > .ui-sa__bar[data-axis="x"] { inset-inline-end: 10px; }
.ui-sa[data-scroll-y] > .ui-sa__bar[data-axis="y"], .ui-sa[data-scroll-x] > .ui-sa__bar[data-axis="x"] { display: block; }

.ui-sa__thumb {
  position: absolute;
  border-radius: 999px;
  background: var(--ui-sa-thumb);
  cursor: default;
  transition: background-color 150ms ease, width 150ms var(--ui-sa-ease), height 150ms var(--ui-sa-ease);
  will-change: transform;
}
/* A wider, invisible grab area around the thin thumb */
.ui-sa__thumb::before { content: ""; position: absolute; inset: -4px; }
.ui-sa__bar[data-axis="y"] > .ui-sa__thumb { top: 0; inset-inline-end: var(--ui-sa-inset); width: var(--ui-sa-size); }
.ui-sa__bar[data-axis="x"] > .ui-sa__thumb { inset-inline-start: 0; bottom: var(--ui-sa-inset); height: var(--ui-sa-size); }
.ui-sa__bar[data-axis="y"]:hover > .ui-sa__thumb, .ui-sa[data-dragging] > .ui-sa__bar[data-axis="y"] > .ui-sa__thumb { width: var(--ui-sa-size-hover); }
.ui-sa__bar[data-axis="x"]:hover > .ui-sa__thumb, .ui-sa[data-dragging] > .ui-sa__bar[data-axis="x"] > .ui-sa__thumb { height: var(--ui-sa-size-hover); }
.ui-sa__bar:hover > .ui-sa__thumb { background: var(--ui-sa-thumb-hover); }
.ui-sa[data-dragging] .ui-sa__thumb { background: var(--ui-sa-thumb-active); }
.ui-sa[data-dragging] { user-select: none; }

/* When it shows: hover – while the pointer is over the box or it scrolls · scroll – only while it scrolls · always */
.ui-sa[data-type="always"] > .ui-sa__bar,
.ui-sa[data-scrolling] > .ui-sa__bar,
.ui-sa[data-dragging] > .ui-sa__bar { opacity: 1; transition-duration: 120ms; }
@media (hover: hover) {
  .ui-sa[data-type="hover"]:hover > .ui-sa__bar { opacity: 1; transition-duration: 120ms; }
}
/* Faded out it lets the pointer through to the content under it */
.ui-sa > .ui-sa__bar { pointer-events: none; }
.ui-sa:is([data-type="always"], [data-scrolling], [data-dragging]) > .ui-sa__bar { pointer-events: auto; }
@media (hover: hover) {
  .ui-sa[data-type="hover"]:hover > .ui-sa__bar { pointer-events: auto; }
}

/* Touch screens: the finger scrolls the content – the bar only shows where you are, a little thicker */
@media (pointer: coarse) {
  .ui-sa { --ui-sa-size: 4px; --ui-sa-size-hover: 4px; }
  .ui-sa > .ui-sa__bar { pointer-events: none; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-sa__bar, .ui-sa__thumb, .ui-sa[data-fade] { transition-duration: 1ms !important; }
}

/* Windows high contrast: the thumb keeps a system color */
@media (forced-colors: active) {
  .ui-sa__thumb { background: CanvasText; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-sa {
  --ui-sa-thumb: rgba(255, 255, 255, 0.22);
  --ui-sa-thumb-hover: rgba(255, 255, 255, 0.36);
  --ui-sa-thumb-active: rgba(255, 255, 255, 0.5);
  --ui-sa-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;G("k",Object.freeze(Object.defineProperty({__proto__:null,ScrollArea:mi},Symbol.toStringTag,{value:"Module"})));function vi({options:t,value:i,defaultValue:C,onChange:A,size:d="md",variant:_="buttons",fullWidth:x=!1,kind:z="radio",disabled:u=!1,"aria-label":k,"aria-labelledby":h,className:M}){const r=n.useMemo(()=>{const a=new Set;return(Array.isArray(t)?t:[]).filter(l=>!l||l.value==null||a.has(String(l.value))?!1:(a.add(String(l.value)),!0))},[t]),c=d==="sm"||d==="lg"?d:"md",j=_==="tray"||_==="underline"?_:"buttons",[m,o]=n.useState(()=>C??r.find(a=>!a.disabled)?.value),w=i!==void 0?i:m,L=n.useRef(null),E=n.useRef(null),D=n.useRef(null),p=n.useRef(null),g=n.useRef(w);g.current=w;const v=n.useRef(!1),$=n.useRef(0),T=n.useRef(void 0),b=n.useRef(null),s=()=>Array.from(D.current?.querySelectorAll(":scope > .ui-segc__opt")??[]),N=r.findIndex(a=>a.value===w),f=N>=0?N:r.findIndex(a=>!a.disabled),P=a=>{const l=r.find(S=>S.value===a);!l||l.disabled||u||a===g.current||(g.current=a,i===void 0&&o(a),A?.(a))},O=()=>{const a=s();if(!a.length||!D.current)return;const l=getComputedStyle(a[0]),S=parseFloat(l.paddingLeft)+parseFloat(l.paddingRight),H=a.map(I=>I.firstElementChild.offsetWidth+S);x?(D.current.style.setProperty("--ui-segc-min",`${Math.max(...H)}px`),a.forEach(I=>I.style.width="")):a.forEach((I,W)=>I.style.width=`${H[W]}px`)},y=a=>{const l=D.current,S=p.current;if(!l||!S)return;const H=l.querySelector(":scope > .ui-segc__opt[data-active]");if(!H||!H.offsetWidth){S.style.opacity="0";return}let I=H.offsetLeft,W=H.offsetWidth;if(j==="underline"){const ue=H.firstElementChild;I+=ue.offsetLeft,W=ue.offsetWidth}const K=!S.dataset.ready||!a&&!v.current,ce=parseFloat(S.style.left)||0;!K&&I!==ce&&(S.dataset.dir=I>ce?"right":"left"),K&&(S.style.transition="none"),S.style.opacity="1",S.style.left=`${I}px`,S.style.right=`${l.clientWidth-I-W}px`,K&&(S.dataset.ready="1",S.offsetWidth,S.style.transition="")},R=()=>{const a=E.current;if(!a)return;const l=a.scrollWidth-a.clientWidth;L.current?.toggleAttribute("data-overflow",l>1),a.style.setProperty("--ui-segc-fade-l",a.scrollLeft>1?"24px":"0px"),a.style.setProperty("--ui-segc-fade-r",a.scrollLeft<l-1?"24px":"0px")},B=a=>{const l=E.current,S=D.current,H=S?.querySelector(":scope > .ui-segc__opt[data-active]");if(!l||!S||!H||l.scrollWidth<=l.clientWidth+1)return;const I=S.offsetLeft+H.offsetLeft-(l.clientWidth-H.offsetWidth)/2;l.scrollTo({left:Math.max(0,I),behavior:a?"smooth":"auto"})};n.useLayoutEffect(()=>{const a=D.current,l=E.current;if(!a||!l)return;const S=()=>{O(),y(!1),R()};S();const H=requestAnimationFrame(()=>L.current?.setAttribute("data-ready",""));let I=0;const W=new ResizeObserver(()=>{cancelAnimationFrame(I),I=requestAnimationFrame(S)});return W.observe(l),W.observe(a),a.querySelectorAll(".ui-segc__opt, .ui-segc__content").forEach(K=>W.observe(K)),()=>{W.disconnect(),cancelAnimationFrame(I),cancelAnimationFrame(H)}},[r.length,x,j,c]),n.useLayoutEffect(()=>{if(T.current===w)return;const a=T.current===void 0;T.current=w,a||(v.current=!0,clearTimeout($.current),$.current=window.setTimeout(()=>v.current=!1,240)),y(!a),B(!a);const l=D.current;!a&&l&&l.contains(document.activeElement)&&s()[N]?.focus({preventScroll:!0})},[w]),n.useEffect(()=>()=>clearTimeout($.current),[]);const V=a=>{const l=r.filter(K=>!K.disabled);if(!l.length||u)return;const S=z==="radio"?["ArrowLeft","ArrowUp"]:["ArrowLeft"],H=z==="radio"?["ArrowRight","ArrowDown"]:["ArrowRight"],I=l.findIndex(K=>K.value===g.current);let W;S.includes(a.key)?W=l[(I-1+l.length)%l.length]:H.includes(a.key)?W=l[(I+1)%l.length]:a.key==="Home"?W=l[0]:a.key==="End"&&(W=l[l.length-1]),W&&(a.preventDefault(),P(W.value),s()[r.indexOf(W)]?.focus())},F=a=>{let l=-1,S=1/0;return s().forEach((H,I)=>{const W=H.getBoundingClientRect(),K=a<W.left?W.left-a:a>W.right?a-W.right:0;K<S&&(S=K,l=I)}),r[l]},q=()=>{b.current=null,L.current?.removeAttribute("data-pressed")},U=a=>{if(u||a.button!==0)return;const l=F(a.clientX);if(!l||l.disabled)return;const S=a.pointerType==="touch",H=!S||l.value===g.current;if(b.current={id:a.pointerId,touch:S,drag:H,x:a.clientX,moved:!1},H&&L.current?.setAttribute("data-pressed",""),!S){P(l.value);try{a.currentTarget.setPointerCapture(a.pointerId)}catch{}}},Y=a=>{const l=b.current;if(!l||l.id!==a.pointerId||!l.moved&&Math.abs(a.clientX-l.x)<(l.touch?8:3)||(l.moved=!0,!l.drag))return;const S=F(a.clientX);S&&!S.disabled&&P(S.value)},Z=a=>{const l=b.current;if(!(!l||l.id!==a.pointerId)){if(l.touch&&!l.moved){const S=F(a.clientX);S&&P(S.value)}q()}},X=z==="tabs";return e.jsxs("div",{ref:L,className:["ui-segc",M].filter(Boolean).join(" "),"data-size":c,"data-variant":j,"data-full":x||void 0,"data-disabled":u||void 0,children:[e.jsx("style",{href:"ui-segmented-control-clean",precedence:"default",children:_i}),e.jsx("div",{ref:E,className:"ui-segc__scroller",onScroll:R,children:e.jsxs("div",{ref:D,className:"ui-segc__track",role:X?"tablist":"radiogroup","aria-label":k,"aria-labelledby":h,"aria-disabled":u||void 0,"aria-orientation":X?"horizontal":void 0,onKeyDown:V,onPointerDown:U,onPointerMove:Y,onPointerUp:Z,onPointerCancel:q,onLostPointerCapture:q,children:[e.jsx("span",{ref:p,className:"ui-segc__pill","aria-hidden":"true"}),r.map((a,l)=>{const S=l===N,H=a.label??(a.icon?null:String(a.value)),I=xi(a.count);return e.jsx("button",{type:"button",className:"ui-segc__opt",role:X?"tab":"radio","aria-checked":X?void 0:S,"aria-selected":X?S:void 0,"aria-controls":X?a.controls:void 0,"aria-label":a.ariaLabel,"data-active":S||void 0,disabled:a.disabled||u,tabIndex:l===f?0:-1,onClick:()=>P(a.value),children:e.jsxs("span",{className:"ui-segc__content",children:[a.icon&&e.jsx("span",{className:"ui-segc__icon",onErrorCapture:W=>W.target.style.visibility="hidden",children:a.icon}),H!=null&&e.jsx("span",{className:"ui-segc__label",dir:"auto",children:H}),I!=null&&I!==""&&e.jsx("span",{className:"ui-segc__count",children:I},String(I)),a.badge!=null&&e.jsx("span",{className:"ui-segc__badge",children:a.badge})]})},String(a.value))})]})})]})}const xi=t=>typeof t=="number"?Number.isFinite(t)?t.toLocaleString("en-US"):null:t,_i=`
/* Animatable custom properties: the equal segment width and the soft edges glide too */
@property --ui-segc-min { syntax: "<length>"; inherits: true; initial-value: 0px; }
@property --ui-segc-fade-l { syntax: "<length>"; inherits: false; initial-value: 0px; }
@property --ui-segc-fade-r { syntax: "<length>"; inherits: false; initial-value: 0px; }

.ui-segc {
  --ui-segc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-segc-text: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-segc-hover-text: rgba(0, 0, 0, 0.75);
  --ui-segc-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-segc-wash: var(--aui-subtle, rgba(0, 0, 0, 0.03));
  --ui-segc-fill: rgba(0, 0, 0, 0.06);
  --ui-segc-track: var(--aui-subtle, rgba(0, 0, 0, 0.04));
  --ui-segc-card: var(--aui-surface, #ffffff);
  --ui-segc-card-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-segc-accent: rgba(0, 96, 226, 0.765);
  --ui-segc-accent-soft: rgba(0, 96, 226, 0.08);
  --ui-segc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-segc-ease: cubic-bezier(0.25, 0.9, 0.3, 1);
  /* Size: md – 28px chips, 4px 10px */
  --ui-segc-h: 28px;
  --ui-segc-px: 10px;
  --ui-segc-fs: 13px;
  --ui-segc-lh: 20px;
  --ui-segc-icon: 16px;
  --ui-segc-gap: 8px;
  --ui-segc-pad: 2px;
  --ui-segc-ring: 4px;
  box-sizing: border-box;
  display: inline-flex;
  max-width: 100%;
  min-width: 0;
  vertical-align: middle;
  border-radius: calc(var(--aui-radius, 7px) + 1px);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: var(--ui-segc-fs);
  font-weight: 500;
  line-height: var(--ui-segc-lh);
  color: var(--ui-segc-text);
  -webkit-font-smoothing: antialiased;
}
.ui-segc[data-size="sm"] { --ui-segc-h: 24px; --ui-segc-px: 8px; --ui-segc-fs: 12px; --ui-segc-lh: 16px; --ui-segc-icon: 14px; --ui-segc-gap: 6px; }
.ui-segc[data-size="lg"] { --ui-segc-h: 32px; --ui-segc-px: 12px; --ui-segc-icon: 16px; --ui-segc-gap: 8px; }
.ui-segc[data-full] { display: flex; width: 100%; }
.ui-segc[data-disabled] { opacity: 0.5; pointer-events: none; }
.ui-segc *, .ui-segc *::before, .ui-segc *::after { box-sizing: border-box; }
:where(.ui-segc) button { margin: 0; padding: 0; border: 0; background: none; font: inherit; color: inherit; cursor: pointer; }
:where(.ui-segc) svg { display: block; flex: none; }

/* Scrolls sideways only when it doesn't fit; the padding keeps focus rings from being cut off */
.ui-segc__scroller {
  position: relative;
  flex: 1;
  min-width: 0;
  overflow-x: auto;
  overflow-y: hidden;
  padding: var(--ui-segc-pad);
  border-radius: inherit;
  overscroll-behavior-x: contain;
  scrollbar-width: none;
  -webkit-mask-image: linear-gradient(to right, transparent, #000 var(--ui-segc-fade-l), #000 calc(100% - var(--ui-segc-fade-r)), transparent);
  mask-image: linear-gradient(to right, transparent, #000 var(--ui-segc-fade-l), #000 calc(100% - var(--ui-segc-fade-r)), transparent);
  transition: --ui-segc-fade-l 160ms ease, --ui-segc-fade-r 160ms ease;
}
.ui-segc__scroller::-webkit-scrollbar { display: none; }

.ui-segc__track {
  position: relative;
  display: flex;
  width: max-content;
  min-width: 100%;
  /* Horizontal drags move the indicator; vertical ones still scroll the page */
  touch-action: pan-y;
  -webkit-user-select: none;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
}
/* When it scrolls, swipes scroll it instead of dragging the indicator */
.ui-segc[data-overflow] .ui-segc__track { touch-action: pan-x pan-y; }
/* Equal segments, each as wide as the widest one needs */
.ui-segc[data-full] .ui-segc__track { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(var(--ui-segc-min), 1fr); }
.ui-segc[data-ready] .ui-segc__track { transition: --ui-segc-min 200ms var(--ui-segc-ease); }

/* An option */
.ui-segc__opt {
  position: relative;
  z-index: 1;
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  height: var(--ui-segc-h);
  padding: 0 var(--ui-segc-px);
  overflow: clip;
  border-radius: calc(var(--aui-radius, 7px) - 1px);
  white-space: nowrap;
  /* Hover washes are short and crisp, in and out */
  transition: color 90ms ease, background-color 90ms ease;
}
.ui-segc[data-ready]:not([data-full]) .ui-segc__opt { transition: color 90ms ease, background-color 90ms ease, width 200ms var(--ui-segc-ease); }
.ui-segc__opt[data-active] { color: var(--ui-segc-ink); }
.ui-segc__opt:disabled { opacity: 0.4; cursor: not-allowed; }
.ui-segc__opt:focus-visible { outline: 2px solid var(--ui-segc-focus); outline-offset: -2px; }
@media (hover: hover) {
  .ui-segc__opt:not([data-active]):not(:disabled):hover { background-color: var(--ui-segc-wash); }
}

.ui-segc__content { display: inline-flex; flex: none; align-items: center; gap: 6px; }
.ui-segc[data-size="sm"] .ui-segc__content { gap: 5px; }
.ui-segc__icon { display: grid; place-items: center; width: var(--ui-segc-icon); height: var(--ui-segc-icon); color: var(--aui-muted, rgba(0, 0, 0, 0.447)); transition: color 90ms ease; }
.ui-segc__opt[data-active] .ui-segc__icon { color: var(--ui-segc-ink); }
.ui-segc__icon svg, .ui-segc__icon img { width: 100%; height: 100%; }
/* Images fill the tile without leaving it, whatever their shape */
.ui-segc__icon { overflow: hidden; }
.ui-segc__icon img { display: block; object-fit: contain; }
.ui-segc__label { display: block; }

.ui-segc__count {
  display: inline-grid;
  place-items: center;
  min-width: 16px;
  height: 16px;
  padding: 0 4px;
  border-radius: var(--aui-radius-sm, 5px);
  background: var(--ui-segc-fill);
  font-size: 11px;
  line-height: 16px;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  color: var(--ui-segc-text);
  animation: ui-segc-in 200ms var(--ui-segc-ease) both;
}
.ui-segc__opt[data-active] .ui-segc__count { background: var(--ui-segc-card); box-shadow: 0 0 0 0.5px var(--ui-segc-line); color: var(--ui-segc-ink); }
.ui-segc[data-size="sm"] .ui-segc__count { min-width: 14px; height: 14px; padding: 0 3px; border-radius: calc(var(--aui-radius-sm, 5px) - 1px); font-size: 10px; line-height: 14px; }
.ui-segc__badge {
  display: inline-flex;
  align-items: center;
  height: 18px;
  padding: 0 6px;
  border-radius: var(--aui-radius-sm, 5px);
  background: var(--ui-segc-accent-soft);
  font-size: 11px;
  line-height: 16px;
  font-weight: 500;
  color: var(--ui-segc-accent);
}
.ui-segc[data-size="sm"] .ui-segc__badge { height: 16px; padding: 0 5px; font-size: 10px; }

/* The indicator: left and right edges slide separately – the one facing the target leads a touch. Short and crisp */
.ui-segc__pill {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  right: 100%;
  z-index: 0;
  border-radius: calc(var(--aui-radius, 7px) - 1px);
  background: var(--ui-segc-fill);
  opacity: 0;
  pointer-events: none;
  transition: left 200ms var(--ui-segc-ease), right 200ms var(--ui-segc-ease), scale 120ms var(--ui-segc-ease), opacity 120ms ease;
}
.ui-segc__pill[data-dir="right"] { transition-duration: 220ms, 160ms, 120ms, 120ms; }
.ui-segc__pill[data-dir="left"] { transition-duration: 160ms, 220ms, 120ms, 120ms; }
/* Press feedback: the indicator gives a little while held or dragged */
.ui-segc[data-pressed]:not([data-variant="underline"]) .ui-segc__pill { scale: 0.97; }

/* Buttons (default): separate chips with a hairline; the light-gray fill slides to the active one.
   The control reaches a few px past its box so focus rings are never clipped, and still lines up with its neighbours */
.ui-segc[data-variant="buttons"] { --ui-segc-pad: var(--ui-segc-ring); margin: calc(var(--ui-segc-ring) * -1); max-width: calc(100% + var(--ui-segc-ring) * 2); }
.ui-segc[data-variant="buttons"][data-full] { width: calc(100% + var(--ui-segc-ring) * 2); }
.ui-segc[data-variant="buttons"] .ui-segc__track { gap: var(--ui-segc-gap); }
.ui-segc[data-variant="buttons"] .ui-segc__opt { box-shadow: inset 0 0 0 0.5px var(--ui-segc-line); }
.ui-segc[data-variant="buttons"] .ui-segc__opt:focus-visible { outline-offset: 2px; }

/* Tray: a compact light-gray track with a white raised pill */
.ui-segc[data-variant="tray"] { background: var(--ui-segc-track); }
.ui-segc[data-variant="tray"] .ui-segc__opt { height: calc(var(--ui-segc-h) - var(--ui-segc-pad) * 2); }
.ui-segc[data-variant="tray"] .ui-segc__pill { background: var(--ui-segc-card); box-shadow: var(--ui-segc-card-shadow); }

/* Underline: text tabs on a hairline */
.ui-segc[data-variant="underline"] { --ui-segc-px: 2px; --ui-segc-gap: 20px; border-radius: 0; box-shadow: inset 0 -0.5px 0 var(--ui-segc-line); }
.ui-segc[data-variant="underline"] .ui-segc__scroller { padding: 0; }
.ui-segc[data-variant="underline"]:not([data-full]) .ui-segc__track { gap: var(--ui-segc-gap); }
.ui-segc[data-variant="underline"][data-full] { --ui-segc-px: 10px; }
.ui-segc[data-variant="underline"] .ui-segc__opt { height: calc(var(--ui-segc-h) + 6px); }
.ui-segc[data-variant="underline"] .ui-segc__opt:focus-visible { outline-offset: -2px; }
.ui-segc[data-variant="underline"] .ui-segc__pill { top: auto; height: 1.5px; border-radius: 1.5px 1.5px 0 0; background: var(--ui-segc-ink); }
@media (hover: hover) {
  .ui-segc[data-variant="underline"] .ui-segc__opt:not([data-active]):not(:disabled):hover { background-color: transparent; color: var(--ui-segc-hover-text); }
}

@keyframes ui-segc-in { from { opacity: 0; transform: translateY(2px); filter: blur(2px); } to { opacity: 1; transform: none; filter: none; } }

/* Touch screens: every option at least 40px tall */
@media (hover: none) and (pointer: coarse) {
  .ui-segc[data-size] { --ui-segc-h: 40px; }
  .ui-segc[data-size="lg"] { --ui-segc-h: 44px; }
  .ui-segc[data-variant="tray"][data-size] { --ui-segc-h: 44px; }
  .ui-segc[data-variant="underline"] .ui-segc__opt { height: var(--ui-segc-h); }
}
@media (prefers-reduced-motion: reduce) {
  .ui-segc *, .ui-segc *::before, .ui-segc *::after { animation: none !important; transition: none !important; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-segc {
  --ui-segc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-segc-text: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-segc-hover-text: rgba(255, 255, 255, 0.78);
  --ui-segc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-segc-wash: var(--aui-subtle, rgba(255, 255, 255, 0.04));
  --ui-segc-fill: rgba(255, 255, 255, 0.08);
  --ui-segc-track: var(--aui-subtle, rgba(255, 255, 255, 0.05));
  --ui-segc-card: var(--aui-surface, #2c2c2f);
  --ui-segc-card-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px rgba(0, 0, 0, 0.4);
  --ui-segc-accent: var(--aui-blue, #4fb0fe);
  --ui-segc-accent-soft: rgba(77, 141, 255, 0.14);
  --ui-segc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
:where(.dark, [data-theme="dark"]) .ui-segc__icon { color: var(--aui-muted, rgba(255, 255, 255, 0.46)); }
:where(.dark, [data-theme="dark"]) .ui-segc__opt[data-active] .ui-segc__icon { color: var(--ui-segc-ink); }
`;G("l",Object.freeze(Object.defineProperty({__proto__:null,SegmentedControl:vi},Symbol.toStringTag,{value:"Module"})));function wi({options:t,value:i,defaultValue:C,onChange:A,size:d="md",variant:_="tray",fullWidth:x=!1,kind:z="radio",disabled:u=!1,"aria-label":k,"aria-labelledby":h,className:M}){const r=n.useMemo(()=>{const a=new Set;return(Array.isArray(t)?t:[]).filter(l=>!l||l.value==null||a.has(String(l.value))?!1:(a.add(String(l.value)),!0))},[t]),c=d==="sm"||d==="lg"?d:"md",j=_==="underline"?_:"tray",[m,o]=n.useState(()=>C??r.find(a=>!a.disabled)?.value),w=i!==void 0?i:m,L=n.useRef(null),E=n.useRef(null),D=n.useRef(null),p=n.useRef(null),g=n.useRef(w);g.current=w;const v=n.useRef(!1),$=n.useRef(0),T=n.useRef(void 0),b=n.useRef(null),s=()=>Array.from(D.current?.querySelectorAll(":scope > .ui-seg__opt")??[]),N=r.findIndex(a=>a.value===w),f=N>=0?N:r.findIndex(a=>!a.disabled),P=a=>{const l=r.find(S=>S.value===a);!l||l.disabled||u||a===g.current||(g.current=a,i===void 0&&o(a),A?.(a))},O=()=>{const a=s();if(!a.length||!D.current)return;const l=getComputedStyle(a[0]),S=parseFloat(l.paddingLeft)+parseFloat(l.paddingRight),H=a.map(I=>I.firstElementChild.offsetWidth+S);x?(D.current.style.setProperty("--ui-seg-min",`${Math.max(...H)}px`),a.forEach(I=>I.style.width="")):a.forEach((I,W)=>I.style.width=`${H[W]}px`)},y=a=>{const l=D.current,S=p.current;if(!l||!S)return;const H=l.querySelector(":scope > .ui-seg__opt[data-active]");if(!H||!H.offsetWidth){S.style.opacity="0";return}let I=H.offsetLeft,W=H.offsetWidth;if(j==="underline"){const ue=H.firstElementChild;I+=ue.offsetLeft,W=ue.offsetWidth}const K=!S.dataset.ready||!a&&!v.current,ce=parseFloat(S.style.left)||0;!K&&I!==ce&&(S.dataset.dir=I>ce?"right":"left"),K&&(S.style.transition="none"),S.style.opacity="1",S.style.left=`${I}px`,S.style.right=`${l.clientWidth-I-W}px`,K&&(S.dataset.ready="1",S.offsetWidth,S.style.transition="")},R=()=>{const a=E.current;if(!a)return;const l=a.scrollWidth-a.clientWidth;L.current?.toggleAttribute("data-overflow",l>1),a.style.setProperty("--ui-seg-fade-l",a.scrollLeft>1?"24px":"0px"),a.style.setProperty("--ui-seg-fade-r",a.scrollLeft<l-1?"24px":"0px")},B=a=>{const l=E.current,S=D.current,H=S?.querySelector(":scope > .ui-seg__opt[data-active]");if(!l||!S||!H||l.scrollWidth<=l.clientWidth+1)return;const I=S.offsetLeft+H.offsetLeft-(l.clientWidth-H.offsetWidth)/2;l.scrollTo({left:Math.max(0,I),behavior:a?"smooth":"auto"})};n.useLayoutEffect(()=>{const a=D.current,l=E.current;if(!a||!l)return;const S=()=>{O(),y(!1),R()};S();const H=requestAnimationFrame(()=>L.current?.setAttribute("data-ready",""));let I=0;const W=new ResizeObserver(()=>{cancelAnimationFrame(I),I=requestAnimationFrame(S)});return W.observe(l),W.observe(a),a.querySelectorAll(".ui-seg__opt, .ui-seg__content").forEach(K=>W.observe(K)),()=>{W.disconnect(),cancelAnimationFrame(I),cancelAnimationFrame(H)}},[r.length,x,j,c]),n.useLayoutEffect(()=>{if(T.current===w)return;const a=T.current===void 0;T.current=w,a||(v.current=!0,clearTimeout($.current),$.current=window.setTimeout(()=>v.current=!1,440)),y(!a),B(!a);const l=D.current;!a&&l&&l.contains(document.activeElement)&&s()[N]?.focus({preventScroll:!0})},[w]),n.useEffect(()=>()=>clearTimeout($.current),[]);const V=a=>{const l=r.filter(K=>!K.disabled);if(!l.length||u)return;const S=z==="radio"?["ArrowLeft","ArrowUp"]:["ArrowLeft"],H=z==="radio"?["ArrowRight","ArrowDown"]:["ArrowRight"],I=l.findIndex(K=>K.value===g.current);let W;S.includes(a.key)?W=l[(I-1+l.length)%l.length]:H.includes(a.key)?W=l[(I+1)%l.length]:a.key==="Home"?W=l[0]:a.key==="End"&&(W=l[l.length-1]),W&&(a.preventDefault(),P(W.value),s()[r.indexOf(W)]?.focus())},F=a=>{let l=-1,S=1/0;return s().forEach((H,I)=>{const W=H.getBoundingClientRect(),K=a<W.left?W.left-a:a>W.right?a-W.right:0;K<S&&(S=K,l=I)}),r[l]},q=()=>{b.current=null,L.current?.removeAttribute("data-pressed")},U=a=>{if(u||a.button!==0)return;const l=F(a.clientX);if(!l||l.disabled)return;const S=a.pointerType==="touch",H=!S||l.value===g.current;if(b.current={id:a.pointerId,touch:S,drag:H,x:a.clientX,moved:!1},H&&L.current?.setAttribute("data-pressed",""),!S){P(l.value);try{a.currentTarget.setPointerCapture(a.pointerId)}catch{}}},Y=a=>{const l=b.current;if(!l||l.id!==a.pointerId||!l.moved&&Math.abs(a.clientX-l.x)<(l.touch?8:3)||(l.moved=!0,!l.drag))return;const S=F(a.clientX);S&&!S.disabled&&P(S.value)},Z=a=>{const l=b.current;if(!(!l||l.id!==a.pointerId)){if(l.touch&&!l.moved){const S=F(a.clientX);S&&P(S.value)}q()}},X=z==="tabs";return e.jsxs("div",{ref:L,className:["ui-seg",M].filter(Boolean).join(" "),"data-size":c,"data-variant":j,"data-full":x||void 0,"data-disabled":u||void 0,children:[e.jsx("style",{href:"ui-segmented-control",precedence:"default",children:ki}),e.jsx("div",{ref:E,className:"ui-seg__scroller",onScroll:R,children:e.jsxs("div",{ref:D,className:"ui-seg__track",role:X?"tablist":"radiogroup","aria-label":k,"aria-labelledby":h,"aria-disabled":u||void 0,"aria-orientation":X?"horizontal":void 0,onKeyDown:V,onPointerDown:U,onPointerMove:Y,onPointerUp:Z,onPointerCancel:q,onLostPointerCapture:q,children:[e.jsx("span",{ref:p,className:"ui-seg__pill","aria-hidden":"true"}),r.map((a,l)=>{const S=l===N,H=a.label??(a.icon?null:String(a.value)),I=yi(a.count);return e.jsx("button",{type:"button",className:"ui-seg__opt",role:X?"tab":"radio","aria-checked":X?void 0:S,"aria-selected":X?S:void 0,"aria-controls":X?a.controls:void 0,"aria-label":a.ariaLabel,"data-active":S||void 0,disabled:a.disabled||u,tabIndex:l===f?0:-1,onClick:()=>P(a.value),children:e.jsxs("span",{className:"ui-seg__content",children:[a.icon&&e.jsx("span",{className:"ui-seg__icon",onErrorCapture:W=>W.target.style.visibility="hidden",children:a.icon}),H!=null&&e.jsxs("span",{className:"ui-seg__label",dir:"auto",children:[e.jsx("span",{className:"ui-seg__text",children:H}),e.jsx("span",{className:"ui-seg__text ui-seg__text-bold","aria-hidden":"true",children:H})]}),I!=null&&I!==""&&e.jsx("span",{className:"ui-seg__count",children:I},String(I)),a.badge!=null&&e.jsx("span",{className:"ui-seg__badge",children:a.badge})]})},String(a.value))})]})})]})}const yi=t=>typeof t=="number"?Number.isFinite(t)?t.toLocaleString("en-US"):null:t,ki=`
/* Animatable custom properties: the equal segment width and the soft edges glide too */
@property --ui-seg-min { syntax: "<length>"; inherits: true; initial-value: 0px; }
@property --ui-seg-fade-l { syntax: "<length>"; inherits: false; initial-value: 0px; }
@property --ui-seg-fade-r { syntax: "<length>"; inherits: false; initial-value: 0px; }

.ui-seg {
  --ui-seg-tray: var(--aui-subtle, #f0f0f0);
  --ui-seg-pill: var(--aui-surface, #ffffff);
  --ui-seg-line: var(--aui-border, #ececec);
  --ui-seg-ink: var(--aui-ink, #171717);
  --ui-seg-text: var(--aui-ink, #404040);
  --ui-seg-soft: var(--aui-muted, #737373);
  --ui-seg-muted: var(--aui-muted, #8f8f8f);
  --ui-seg-count: rgba(0, 0, 0, 0.06);
  --ui-seg-accent: var(--aui-blue, #4fb0fe);
  --ui-seg-accent-soft: color-mix(in srgb, var(--aui-blue, #0190fe) 10%, transparent);
  --ui-seg-pill-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.08), 0 1px 2px rgba(0, 0, 0, 0.08), 0 2px 8px -2px rgba(0, 0, 0, 0.06);
  --ui-seg-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-seg-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  /* Size: md */
  --ui-seg-h: 30px;
  --ui-seg-px: 12px;
  --ui-seg-fs: 13.5px;
  --ui-seg-r: calc(var(--aui-radius, 10px) + 1px);
  --ui-seg-pad: 3px;
  --ui-seg-icon: 15px;
  --ui-seg-gap: 20px;
  box-sizing: border-box;
  display: inline-flex;
  max-width: 100%;
  min-width: 0;
  vertical-align: middle;
  border-radius: var(--ui-seg-r);
  background: var(--ui-seg-tray);
  font-family: var(--aui-font, "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: var(--ui-seg-fs);
  line-height: 1;
  color: var(--ui-seg-soft);
  -webkit-font-smoothing: antialiased;
}
.ui-seg[data-size="sm"] { --ui-seg-h: 26px; --ui-seg-px: 10px; --ui-seg-fs: 12.5px; --ui-seg-r: calc(var(--aui-radius, 10px) - 1px); --ui-seg-pad: 2px; --ui-seg-icon: 14px; --ui-seg-gap: 16px; }
.ui-seg[data-size="lg"] { --ui-seg-h: 36px; --ui-seg-px: 16px; --ui-seg-fs: 14px; --ui-seg-r: calc(var(--aui-radius, 10px) + 3px); --ui-seg-pad: 4px; --ui-seg-icon: 16px; --ui-seg-gap: 24px; }
.ui-seg[data-full] { display: flex; width: 100%; }
.ui-seg[data-disabled] { opacity: 0.5; pointer-events: none; }
.ui-seg *, .ui-seg *::before, .ui-seg *::after { box-sizing: border-box; }
:where(.ui-seg) button { margin: 0; border: 0; background: none; font: inherit; color: inherit; cursor: pointer; }
:where(.ui-seg) svg { display: block; flex: none; }

/* Scrolls sideways only when it doesn't fit; the padding keeps focus rings from being cut off */
.ui-seg__scroller {
  position: relative;
  flex: 1;
  min-width: 0;
  overflow-x: auto;
  overflow-y: hidden;
  padding: var(--ui-seg-pad);
  border-radius: inherit;
  overscroll-behavior-x: contain;
  scrollbar-width: none;
  -webkit-mask-image: linear-gradient(to right, transparent, #000 var(--ui-seg-fade-l), #000 calc(100% - var(--ui-seg-fade-r)), transparent);
  mask-image: linear-gradient(to right, transparent, #000 var(--ui-seg-fade-l), #000 calc(100% - var(--ui-seg-fade-r)), transparent);
  transition: --ui-seg-fade-l 200ms ease, --ui-seg-fade-r 200ms ease;
}
.ui-seg__scroller::-webkit-scrollbar { display: none; }

.ui-seg__track {
  position: relative;
  display: flex;
  width: max-content;
  min-width: 100%;
  /* Horizontal drags move the pill; vertical ones still scroll the page */
  touch-action: pan-y;
  -webkit-user-select: none;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
}
/* When it scrolls, swipes scroll it instead of dragging the pill */
.ui-seg[data-overflow] .ui-seg__track { touch-action: pan-x pan-y; }
/* Equal segments, each as wide as the widest one needs */
.ui-seg[data-full] .ui-seg__track { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(var(--ui-seg-min), 1fr); }
.ui-seg[data-ready] .ui-seg__track { transition: --ui-seg-min 320ms var(--ui-seg-ease); }

/* An option */
.ui-seg__opt {
  position: relative;
  z-index: 1;
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  height: var(--ui-seg-h);
  padding: 0 var(--ui-seg-px);
  overflow: clip;
  border-radius: calc(var(--ui-seg-r) - var(--ui-seg-pad));
  white-space: nowrap;
  transition: color 200ms ease;
}
.ui-seg[data-ready]:not([data-full]) .ui-seg__opt { transition: color 200ms ease, width 320ms var(--ui-seg-ease); }
.ui-seg__opt[data-active] { color: var(--ui-seg-ink); }
.ui-seg__opt:disabled { opacity: 0.4; cursor: not-allowed; }
.ui-seg__opt:focus-visible { outline: 2px solid var(--ui-seg-focus); outline-offset: -2px; }
@media (hover: hover) {
  .ui-seg__opt:not([data-active]):not(:disabled):hover { color: var(--ui-seg-text); }
}

.ui-seg__content { display: inline-flex; flex: none; align-items: center; gap: 6px; }
.ui-seg__icon { display: grid; place-items: center; width: var(--ui-seg-icon); height: var(--ui-seg-icon); }
.ui-seg__icon svg, .ui-seg__icon img { width: 100%; height: 100%; }
/* Images fill the tile without leaving it, whatever their shape */
.ui-seg__icon { overflow: hidden; }
.ui-seg__icon img { display: block; object-fit: contain; }

/* Regular and semibold copies of the label crossfade */
.ui-seg__label { display: grid; justify-items: center; }
.ui-seg__text { grid-area: 1 / 1; font-weight: 500; transition: opacity 200ms ease; }
.ui-seg__text-bold { font-weight: 600; opacity: 0; }
.ui-seg__opt[data-active] .ui-seg__text { opacity: 0; }
.ui-seg__opt[data-active] .ui-seg__text-bold { opacity: 1; }

.ui-seg__count {
  display: inline-grid;
  place-items: center;
  min-width: 18px;
  height: 18px;
  padding: 0 5px;
  border-radius: 9px;
  background: var(--ui-seg-count);
  font-size: 11px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  color: var(--ui-seg-text);
  animation: ui-seg-in 260ms var(--ui-seg-ease) both;
}
.ui-seg[data-size="sm"] .ui-seg__count { min-width: 16px; height: 16px; padding: 0 4px; font-size: 10.5px; }
.ui-seg__badge {
  display: inline-flex;
  align-items: center;
  height: 18px;
  padding: 0 6px;
  border-radius: calc(var(--aui-radius-sm, 7px) - 1px);
  background: var(--ui-seg-accent-soft);
  font-size: 11px;
  font-weight: 500;
  color: var(--ui-seg-accent);
}

/* The indicator: left and right edges glide separately – the one facing the target leads, so it stretches and settles */
.ui-seg__pill {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  right: 100%;
  z-index: 0;
  border-radius: calc(var(--ui-seg-r) - var(--ui-seg-pad));
  background: var(--ui-seg-pill);
  box-shadow: var(--ui-seg-pill-shadow);
  opacity: 0;
  pointer-events: none;
  transition: left 380ms var(--ui-seg-ease), right 380ms var(--ui-seg-ease), scale 200ms var(--ui-seg-ease), opacity 160ms ease;
}
.ui-seg__pill[data-dir="right"] { transition-duration: 400ms, 270ms, 200ms, 160ms; }
.ui-seg__pill[data-dir="left"] { transition-duration: 270ms, 400ms, 200ms, 160ms; }
/* Press feedback: the pill gives a little while held or dragged */
.ui-seg[data-pressed]:not([data-variant="underline"]) .ui-seg__pill { scale: 0.97; }

/* Underline variant: text tabs on a hairline */
.ui-seg[data-variant="underline"] { --ui-seg-px: 2px; border-radius: 0; background: none; box-shadow: inset 0 -1px 0 var(--ui-seg-line); }
.ui-seg[data-variant="underline"] .ui-seg__scroller { padding: 0; }
.ui-seg[data-variant="underline"]:not([data-full]) .ui-seg__track { gap: var(--ui-seg-gap); }
.ui-seg[data-variant="underline"][data-full] { --ui-seg-px: 10px; }
.ui-seg[data-variant="underline"] .ui-seg__opt { height: calc(var(--ui-seg-h) + 6px); border-radius: 6px; }
.ui-seg[data-variant="underline"] .ui-seg__opt:focus-visible { outline-offset: -2px; }
.ui-seg[data-variant="underline"] .ui-seg__pill { top: auto; height: 2px; border-radius: 2px 2px 0 0; background: var(--ui-seg-ink); box-shadow: none; }

@keyframes ui-seg-in { from { opacity: 0; transform: translateY(3px); filter: blur(2px); } to { opacity: 1; transform: none; filter: none; } }

/* Touch screens: every option at least 40px tall */
@media (hover: none) and (pointer: coarse) {
  .ui-seg[data-size] { --ui-seg-h: 40px; }
  .ui-seg[data-size="lg"] { --ui-seg-h: 44px; }
  .ui-seg[data-variant="underline"] .ui-seg__opt { height: var(--ui-seg-h); }
}
@media (prefers-reduced-motion: reduce) {
  .ui-seg *, .ui-seg *::before, .ui-seg *::after { animation: none !important; transition: none !important; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-seg {
  --ui-seg-tray: var(--aui-subtle, #111113);
  --ui-seg-pill: var(--aui-surface, #26262a);
  --ui-seg-line: var(--aui-border, #2a2a2e);
  --ui-seg-ink: var(--aui-ink, #ededed);
  --ui-seg-text: var(--aui-ink, #c8c8cc);
  --ui-seg-soft: var(--aui-muted, #8b8b92);
  --ui-seg-muted: var(--aui-muted, #8b8b92);
  --ui-seg-count: rgba(255, 255, 255, 0.08);
  --ui-seg-accent: var(--aui-blue, #4fb0fe);
  --ui-seg-accent-soft: color-mix(in srgb, var(--aui-blue, #4fb0fe) 14%, transparent);
  --ui-seg-pill-shadow: 0 0 0 1px rgba(255, 255, 255, 0.06), 0 1px 2px rgba(0, 0, 0, 0.4);
  --ui-seg-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;G("m",Object.freeze(Object.defineProperty({__proto__:null,SegmentedControl:wi},Symbol.toStringTag,{value:"Module"})))})}}));
