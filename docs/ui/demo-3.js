System.register(["./runtime.js"],(function(ge,Ya){"use strict";var t,e;return{setters:[je=>{t=je.r,e=je.j}],execute:(function(){const je={current:null};function ni({content:i,children:n,side:m="bottom",align:f="start",offset:l=8,openDelay:v=600,closeDelay:d=300,width:b,disabled:z,open:w,onOpenChange:y,className:R}){const C=t.useRef(null),x=t.useRef(null),$=t.useRef(0),S=t.useRef(null),T=t.useRef(!1),[c,h]=t.useState(!1),N=i==null||typeof i=="boolean"||i==="",g=!z&&!N&&(w??c),E=t.useRef(g);E.current=g;const I=t.useRef(()=>{});I.current=p=>{window.clearTimeout($.current),S.current=null,w===void 0&&h(p),p!==E.current&&y?.(p)};const j=t.useRef({close:()=>I.current(!1)}),O=()=>{window.clearTimeout($.current),!(z||N||T.current||E.current)&&($.current=window.setTimeout(()=>I.current(!0),Math.max(0,v)))},Y=()=>{window.clearTimeout($.current),E.current&&($.current=window.setTimeout(()=>I.current(!1),Math.max(0,d)))},q=()=>{window.clearTimeout($.current),S.current=null};if(t.useEffect(()=>{if(!g)return;const p=j.current;return je.current&&je.current!==p&&je.current.close(),je.current=p,()=>{je.current===p&&(je.current=null)}},[g]),t.useEffect(()=>()=>window.clearTimeout($.current),[]),t.useLayoutEffect(()=>{const p=x.current;if(!g||!p)return;oi(p);const r=()=>C.current&&ci(p,C.current,m,f,l);r(),window.addEventListener("resize",r),window.addEventListener("scroll",r,!0);const _=typeof ResizeObserver>"u"?null:new ResizeObserver(r);return _?.observe(p),()=>{window.removeEventListener("resize",r),window.removeEventListener("scroll",r,!0),_?.disconnect(),si(p)}},[g,m,f,l]),t.useEffect(()=>{if(!g)return;const p=M=>{if(M.key!=="Escape"||M.defaultPrevented)return;M.preventDefault(),M.stopPropagation(),T.current=!0;const K=x.current?.contains(document.activeElement);I.current(!1),K&&C.current?.focus({preventScroll:!0})},r=M=>{const K=S.current;!K||M.pointerType==="touch"||Xe(K,M.clientX,M.clientY)||(S.current=null,Y())},_=M=>{const K=M.target;!x.current?.contains(K)&&!C.current?.contains(K)&&I.current(!1)};return window.addEventListener("keydown",p,!0),document.addEventListener("pointermove",r),document.addEventListener("pointerdown",_,!0),()=>{window.removeEventListener("keydown",p,!0),document.removeEventListener("pointermove",r),document.removeEventListener("pointerdown",_,!0)}},[g]),!t.isValidElement(n))return e.jsx(e.Fragment,{children:n});const X=n.props,A=(p,r)=>X[p]?.(r),P=(p,r)=>_=>{A(p,_),_.defaultPrevented||r(_)},Q=(p,r)=>{if(T.current=!1,p.pointerType==="touch")return;const _=x.current?.getBoundingClientRect(),M=p.relatedTarget;if(M instanceof Node&&(x.current?.contains(M)||C.current?.contains(M)))return q();if(r&&E.current&&_&&(S.current=ri([{x:p.clientX,y:p.clientY},{x:_.left,y:_.top},{x:_.right,y:_.top},{x:_.right,y:_.bottom},{x:_.left,y:_.bottom}]),Xe(S.current,p.clientX,p.clientY)))return window.clearTimeout($.current);S.current=null,E.current?Y():window.clearTimeout($.current)},ie=t.cloneElement(n,{ref:p=>{C.current=p;const r=X.ref;typeof r=="function"?r(p):r&&(r.current=p)},onPointerEnter:P("onPointerEnter",p=>{p.pointerType!=="touch"&&(E.current?q():O())}),onPointerLeave:P("onPointerLeave",p=>Q(p,!0)),onPointerDown:P("onPointerDown",()=>{T.current=!0,I.current(!1)}),onFocus:P("onFocus",p=>{let r=!0;try{r=p.currentTarget.matches(":focus-visible")}catch{}r&&O()}),onBlur:P("onBlur",p=>{T.current=!1,!(p.relatedTarget instanceof Node&&x.current?.contains(p.relatedTarget))&&(E.current?I.current(!1):window.clearTimeout($.current))})});return e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-hover-card-clean",precedence:"default",children:ui}),ie,g&&e.jsx("div",{ref:x,className:["ui-hvcc",R].filter(Boolean).join(" "),popover:"manual","data-side":m,"data-align":f,style:b!=null?{width:b,maxWidth:"calc(100vw - 16px)"}:void 0,onPointerEnter:p=>p.pointerType!=="touch"&&q(),onPointerLeave:p=>Q(p,!1),onBlur:p=>{const r=p.relatedTarget;r instanceof Node&&(x.current?.contains(r)||C.current?.contains(r))||I.current(!1)},children:i})]})}function ri(i){const n=[...i].sort((v,d)=>v.x-d.x||v.y-d.y),m=(v,d,b)=>(d.x-v.x)*(b.y-v.y)-(d.y-v.y)*(b.x-v.x),f=[];for(const v of n){for(;f.length>=2&&m(f[f.length-2],f[f.length-1],v)<=0;)f.pop();f.push(v)}const l=[];for(const v of[...n].reverse()){for(;l.length>=2&&m(l[l.length-2],l[l.length-1],v)<=0;)l.pop();l.push(v)}return f.slice(0,-1).concat(l.slice(0,-1))}function Xe(i,n,m){if(i.length<3)return!1;for(let f=0;f<i.length;f++){const l=i[f],v=i[(f+1)%i.length],d=Math.hypot(v.x-l.x,v.y-l.y)||1;if(((v.x-l.x)*(m-l.y)-(v.y-l.y)*(n-l.x))/d<-4)return!1}return!0}function oi(i){"showPopover"in i&&!i.matches(":popover-open")&&i.showPopover()}function si(i){"hidePopover"in i&&i.isConnected&&i.matches(":popover-open")&&i.hidePopover()}function ci(i,n,m,f,l){const d=n.getBoundingClientRect(),b=document.documentElement.clientWidth||window.innerWidth,z=window.innerHeight;i.style.maxHeight="";const w=i.offsetWidth,y=i.offsetHeight,R={bottom:z-d.bottom-l-8,top:d.top-l-8,right:b-d.right-l-8,left:d.left-l-8},C={top:"bottom",bottom:"top",left:"right",right:"left"};let x=m;R[x]<(x==="top"||x==="bottom"?y:w)&&R[C[x]]>R[x]&&(x=C[x]),(x==="left"||x==="right")&&R[x]<w&&(x=R.bottom>=R.top?"bottom":"top");const $=getComputedStyle(n).direction==="rtl";let S=(x==="top"||x==="bottom")&&$&&f!=="center"?f==="start"?"end":"start":f,T,c;if(x==="top"||x==="bottom"){const h=Math.min(y,Math.max(120,R[x]));T=x==="bottom"?d.bottom+l:d.top-l-h,c=S==="start"?d.left:S==="end"?d.right-w:d.left+d.width/2-w/2,S==="start"&&c+w>b-8&&d.right-w>=8?(S="end",c=d.right-w):S==="end"&&c<8&&d.left+w<=b-8&&(S="start",c=d.left),c=Math.min(Math.max(8,c),b-8-w),y>h&&(i.style.maxHeight=`${h}px`)}else c=x==="right"?d.right+l:d.left-l-w,T=S==="start"?d.top:S==="end"?d.bottom-y:d.top+d.height/2-y/2,T=Math.min(Math.max(8,T),Math.max(8,z-8-y)),y>z-16&&(i.style.maxHeight=`${z-16}px`);i.style.top=`${Math.round(T)}px`,i.style.left=`${Math.round(c)}px`,i.dataset.side=x,i.dataset.align=S}const ui=`
/* Colors and motion as variables – override them on .ui-hvcc (see Theming in the docs) */
.ui-hvcc {
  --ui-hvcc-surface: var(--aui-overlay, var(--aui-surface, #ffffff));
  --ui-hvcc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-hvcc-shadow: var(--aui-shadow-popover, 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.1)), 0 12px 32px -8px rgba(0, 0, 0, 0.16));
  --ui-hvcc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-hvcc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

  /* A white card in the top layer: a 0.5px edge and a soft drop. It fits its content up to 320px; width lifts the cap */
  position: fixed;
  inset: auto;
  z-index: 1000;
  display: block;
  box-sizing: border-box;
  width: max-content;
  max-width: min(320px, calc(100vw - 16px));
  max-height: calc(100vh - 16px);
  margin: 0;
  padding: 14px;
  border: 0;
  border-radius: calc(var(--aui-radius-lg, 10px) + 2px);
  background: var(--ui-hvcc-surface);
  box-shadow: var(--ui-hvcc-shadow);
  color: var(--ui-hvcc-ink);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  text-align: start;
  overflow: auto;
  overflow-wrap: anywhere;
  overscroll-behavior: contain;
  -webkit-font-smoothing: antialiased;
  transform-origin: top left;
  animation: ui-hvcc-in 200ms var(--ui-hvcc-ease) both;
}
.ui-hvcc::backdrop { display: none; }
.ui-hvcc *, .ui-hvcc *::before, .ui-hvcc *::after { box-sizing: border-box; }
/* Links and buttons you put inside get the library's ring */
.ui-hvcc :is(a, button, [tabindex]):focus-visible { outline: 2px solid var(--ui-hvcc-focus); outline-offset: 2px; }

/* It grows out of the side and edge it is attached to */
.ui-hvcc[data-align="end"] { transform-origin: top right; }
.ui-hvcc[data-align="center"] { transform-origin: top center; }
.ui-hvcc[data-side="top"] { transform-origin: bottom left; animation-name: ui-hvcc-in-up; }
.ui-hvcc[data-side="top"][data-align="end"] { transform-origin: bottom right; }
.ui-hvcc[data-side="top"][data-align="center"] { transform-origin: bottom center; }
.ui-hvcc[data-side="right"] { transform-origin: top left; animation-name: ui-hvcc-in-right; }
.ui-hvcc[data-side="right"][data-align="end"] { transform-origin: bottom left; }
.ui-hvcc[data-side="right"][data-align="center"] { transform-origin: center left; }
.ui-hvcc[data-side="left"] { transform-origin: top right; animation-name: ui-hvcc-in-left; }
.ui-hvcc[data-side="left"][data-align="end"] { transform-origin: bottom right; }
.ui-hvcc[data-side="left"][data-align="center"] { transform-origin: center right; }

@keyframes ui-hvcc-in { from { opacity: 0; transform: scale(0.97) translateY(-4px); } }
@keyframes ui-hvcc-in-up { from { opacity: 0; transform: scale(0.97) translateY(4px); } }
@keyframes ui-hvcc-in-right { from { opacity: 0; transform: scale(0.97) translateX(-4px); } }
@keyframes ui-hvcc-in-left { from { opacity: 0; transform: scale(0.97) translateX(4px); } }

/* Touch screens with a mouse or pen (a tablet): 15px text, so it reads like the rest of the UI there */
@media (pointer: coarse) {
  .ui-hvcc { padding: 16px; font-size: 15px; line-height: 22px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-hvcc { animation: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-hvcc {
  --ui-hvcc-surface: var(--aui-overlay, var(--aui-surface, #1b1b1e));
  --ui-hvcc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-hvcc-shadow: var(--aui-shadow-popover, 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.14)), 0 12px 32px -8px rgba(0, 0, 0, 0.6));
  --ui-hvcc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  color-scheme: dark;
}
`;ge("h",Object.freeze(Object.defineProperty({__proto__:null,HoverCard:ni},Symbol.toStringTag,{value:"Module"})));const Ce={current:null};function li({content:i,children:n,side:m="bottom",align:f="start",offset:l=8,openDelay:v=600,closeDelay:d=300,width:b,disabled:z,open:w,onOpenChange:y,className:R}){const C=t.useRef(null),x=t.useRef(null),$=t.useRef(0),S=t.useRef(null),T=t.useRef(!1),[c,h]=t.useState(!1),N=i==null||typeof i=="boolean"||i==="",g=!z&&!N&&(w??c),E=t.useRef(g);E.current=g;const I=t.useRef(()=>{});I.current=p=>{window.clearTimeout($.current),S.current=null,w===void 0&&h(p),p!==E.current&&y?.(p)};const j=t.useRef({close:()=>I.current(!1)}),O=()=>{window.clearTimeout($.current),!(z||N||T.current||E.current)&&($.current=window.setTimeout(()=>I.current(!0),Math.max(0,v)))},Y=()=>{window.clearTimeout($.current),E.current&&($.current=window.setTimeout(()=>I.current(!1),Math.max(0,d)))},q=()=>{window.clearTimeout($.current),S.current=null};if(t.useEffect(()=>{if(!g)return;const p=j.current;return Ce.current&&Ce.current!==p&&Ce.current.close(),Ce.current=p,()=>{Ce.current===p&&(Ce.current=null)}},[g]),t.useEffect(()=>()=>window.clearTimeout($.current),[]),t.useLayoutEffect(()=>{const p=x.current;if(!g||!p)return;pi(p);const r=()=>C.current&&hi(p,C.current,m,f,l);r(),window.addEventListener("resize",r),window.addEventListener("scroll",r,!0);const _=typeof ResizeObserver>"u"?null:new ResizeObserver(r);return _?.observe(p),()=>{window.removeEventListener("resize",r),window.removeEventListener("scroll",r,!0),_?.disconnect(),mi(p)}},[g,m,f,l]),t.useEffect(()=>{if(!g)return;const p=M=>{if(M.key!=="Escape"||M.defaultPrevented)return;M.preventDefault(),M.stopPropagation(),T.current=!0;const K=x.current?.contains(document.activeElement);I.current(!1),K&&C.current?.focus({preventScroll:!0})},r=M=>{const K=S.current;!K||M.pointerType==="touch"||Ke(K,M.clientX,M.clientY)||(S.current=null,Y())},_=M=>{const K=M.target;!x.current?.contains(K)&&!C.current?.contains(K)&&I.current(!1)};return window.addEventListener("keydown",p,!0),document.addEventListener("pointermove",r),document.addEventListener("pointerdown",_,!0),()=>{window.removeEventListener("keydown",p,!0),document.removeEventListener("pointermove",r),document.removeEventListener("pointerdown",_,!0)}},[g]),!t.isValidElement(n))return e.jsx(e.Fragment,{children:n});const X=n.props,A=(p,r)=>X[p]?.(r),P=(p,r)=>_=>{A(p,_),_.defaultPrevented||r(_)},Q=(p,r)=>{if(T.current=!1,p.pointerType==="touch")return;const _=x.current?.getBoundingClientRect(),M=p.relatedTarget;if(M instanceof Node&&(x.current?.contains(M)||C.current?.contains(M)))return q();if(r&&E.current&&_&&(S.current=di([{x:p.clientX,y:p.clientY},{x:_.left,y:_.top},{x:_.right,y:_.top},{x:_.right,y:_.bottom},{x:_.left,y:_.bottom}]),Ke(S.current,p.clientX,p.clientY)))return window.clearTimeout($.current);S.current=null,E.current?Y():window.clearTimeout($.current)},ie=t.cloneElement(n,{ref:p=>{C.current=p;const r=X.ref;typeof r=="function"?r(p):r&&(r.current=p)},onPointerEnter:P("onPointerEnter",p=>{p.pointerType!=="touch"&&(E.current?q():O())}),onPointerLeave:P("onPointerLeave",p=>Q(p,!0)),onPointerDown:P("onPointerDown",()=>{T.current=!0,I.current(!1)}),onFocus:P("onFocus",p=>{let r=!0;try{r=p.currentTarget.matches(":focus-visible")}catch{}r&&O()}),onBlur:P("onBlur",p=>{T.current=!1,!(p.relatedTarget instanceof Node&&x.current?.contains(p.relatedTarget))&&(E.current?I.current(!1):window.clearTimeout($.current))})});return e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-hover-card",precedence:"default",children:fi}),ie,g&&e.jsx("div",{ref:x,className:["ui-hvc",R].filter(Boolean).join(" "),popover:"manual","data-side":m,"data-align":f,style:b!=null?{width:b,maxWidth:"calc(100vw - 16px)"}:void 0,onPointerEnter:p=>p.pointerType!=="touch"&&q(),onPointerLeave:p=>Q(p,!1),onBlur:p=>{const r=p.relatedTarget;r instanceof Node&&(x.current?.contains(r)||C.current?.contains(r))||I.current(!1)},children:i})]})}function di(i){const n=[...i].sort((v,d)=>v.x-d.x||v.y-d.y),m=(v,d,b)=>(d.x-v.x)*(b.y-v.y)-(d.y-v.y)*(b.x-v.x),f=[];for(const v of n){for(;f.length>=2&&m(f[f.length-2],f[f.length-1],v)<=0;)f.pop();f.push(v)}const l=[];for(const v of[...n].reverse()){for(;l.length>=2&&m(l[l.length-2],l[l.length-1],v)<=0;)l.pop();l.push(v)}return f.slice(0,-1).concat(l.slice(0,-1))}function Ke(i,n,m){if(i.length<3)return!1;for(let f=0;f<i.length;f++){const l=i[f],v=i[(f+1)%i.length],d=Math.hypot(v.x-l.x,v.y-l.y)||1;if(((v.x-l.x)*(m-l.y)-(v.y-l.y)*(n-l.x))/d<-4)return!1}return!0}function pi(i){"showPopover"in i&&!i.matches(":popover-open")&&i.showPopover()}function mi(i){"hidePopover"in i&&i.isConnected&&i.matches(":popover-open")&&i.hidePopover()}function hi(i,n,m,f,l){const d=n.getBoundingClientRect(),b=document.documentElement.clientWidth||window.innerWidth,z=window.innerHeight;i.style.maxHeight="";const w=i.offsetWidth,y=i.offsetHeight,R={bottom:z-d.bottom-l-8,top:d.top-l-8,right:b-d.right-l-8,left:d.left-l-8},C={top:"bottom",bottom:"top",left:"right",right:"left"};let x=m;R[x]<(x==="top"||x==="bottom"?y:w)&&R[C[x]]>R[x]&&(x=C[x]),(x==="left"||x==="right")&&R[x]<w&&(x=R.bottom>=R.top?"bottom":"top");const $=getComputedStyle(n).direction==="rtl";let S=(x==="top"||x==="bottom")&&$&&f!=="center"?f==="start"?"end":"start":f,T,c;if(x==="top"||x==="bottom"){const h=Math.min(y,Math.max(120,R[x]));T=x==="bottom"?d.bottom+l:d.top-l-h,c=S==="start"?d.left:S==="end"?d.right-w:d.left+d.width/2-w/2,S==="start"&&c+w>b-8&&d.right-w>=8?(S="end",c=d.right-w):S==="end"&&c<8&&d.left+w<=b-8&&(S="start",c=d.left),c=Math.min(Math.max(8,c),b-8-w),y>h&&(i.style.maxHeight=`${h}px`)}else c=x==="right"?d.right+l:d.left-l-w,T=S==="start"?d.top:S==="end"?d.bottom-y:d.top+d.height/2-y/2,T=Math.min(Math.max(8,T),Math.max(8,z-8-y)),y>z-16&&(i.style.maxHeight=`${z-16}px`);i.style.top=`${Math.round(T)}px`,i.style.left=`${Math.round(c)}px`,i.dataset.side=x,i.dataset.align=S}const fi=`
/* Colors and motion as variables – override them on .ui-hvc (see Theming in the docs) */
.ui-hvc {
  --ui-hvc-surface: var(--aui-overlay, var(--aui-surface, #ffffff));
  --ui-hvc-ink: var(--aui-ink, #171717);
  --ui-hvc-shadow: var(--aui-shadow-popover, 0 0 0 1px rgba(0, 0, 0, 0.06), 0 18px 40px -12px rgba(0, 0, 0, 0.18), 0 4px 12px -4px rgba(0, 0, 0, 0.06));
  --ui-hvc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-hvc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

  /* A white card in the top layer: a 1px edge and a deeper drop. It fits its content up to 320px; width lifts the cap */
  position: fixed;
  inset: auto;
  z-index: 1000;
  display: block;
  box-sizing: border-box;
  width: max-content;
  max-width: min(320px, calc(100vw - 16px));
  max-height: calc(100vh - 16px);
  margin: 0;
  padding: 16px;
  border: 0;
  border-radius: calc(var(--aui-radius-lg, 10px) + 6px);
  background: var(--ui-hvc-surface);
  box-shadow: var(--ui-hvc-shadow);
  color: var(--ui-hvc-ink);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13.5px;
  line-height: 20px;
  font-weight: 400;
  text-align: start;
  overflow: auto;
  overflow-wrap: anywhere;
  overscroll-behavior: contain;
  -webkit-font-smoothing: antialiased;
  transform-origin: top left;
  animation: ui-hvc-in 200ms var(--ui-hvc-ease) both;
}
.ui-hvc::backdrop { display: none; }
.ui-hvc *, .ui-hvc *::before, .ui-hvc *::after { box-sizing: border-box; }
/* Links and buttons you put inside get the library's ring */
.ui-hvc :is(a, button, [tabindex]):focus-visible { outline: 2px solid var(--ui-hvc-focus); outline-offset: 2px; }

/* It grows out of the side and edge it is attached to */
.ui-hvc[data-align="end"] { transform-origin: top right; }
.ui-hvc[data-align="center"] { transform-origin: top center; }
.ui-hvc[data-side="top"] { transform-origin: bottom left; animation-name: ui-hvc-in-up; }
.ui-hvc[data-side="top"][data-align="end"] { transform-origin: bottom right; }
.ui-hvc[data-side="top"][data-align="center"] { transform-origin: bottom center; }
.ui-hvc[data-side="right"] { transform-origin: top left; animation-name: ui-hvc-in-right; }
.ui-hvc[data-side="right"][data-align="end"] { transform-origin: bottom left; }
.ui-hvc[data-side="right"][data-align="center"] { transform-origin: center left; }
.ui-hvc[data-side="left"] { transform-origin: top right; animation-name: ui-hvc-in-left; }
.ui-hvc[data-side="left"][data-align="end"] { transform-origin: bottom right; }
.ui-hvc[data-side="left"][data-align="center"] { transform-origin: center right; }

@keyframes ui-hvc-in { from { opacity: 0; transform: scale(0.97) translateY(-4px); } }
@keyframes ui-hvc-in-up { from { opacity: 0; transform: scale(0.97) translateY(4px); } }
@keyframes ui-hvc-in-right { from { opacity: 0; transform: scale(0.97) translateX(-4px); } }
@keyframes ui-hvc-in-left { from { opacity: 0; transform: scale(0.97) translateX(4px); } }

/* Touch screens with a mouse or pen (a tablet): 15px text, so it reads like the rest of the UI there */
@media (pointer: coarse) {
  .ui-hvc { padding: 16px; font-size: 15px; line-height: 22px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-hvc { animation: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-hvc {
  --ui-hvc-surface: var(--aui-overlay, var(--aui-surface, #19191b));
  --ui-hvc-ink: var(--aui-ink, #ededed);
  --ui-hvc-shadow: var(--aui-shadow-popover, 0 0 0 1px rgba(255, 255, 255, 0.06), 0 18px 40px -12px rgba(0, 0, 0, 0.6));
  --ui-hvc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  color-scheme: dark;
}
`;ge("a",Object.freeze(Object.defineProperty({__proto__:null,HoverCard:li},Symbol.toStringTag,{value:"Module"})));function gi({icon:i,label:n,variant:m="ghost",size:f="md",pressed:l,title:v,className:d,type:b="button",...z}){const w=bi.includes(m)?m:"ghost",y=f==="sm"?"sm":"md";return e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-icon-button-clean",precedence:"default",children:wi}),e.jsx("button",{type:b,className:["ui-icbc",d].filter(Boolean).join(" "),"data-variant":w,"data-size":y,"aria-label":n,title:v??n,"aria-pressed":l,...z,children:e.jsx("span",{className:"ui-icbc__icon","aria-hidden":"true",children:e.jsx(vi,{icon:i})})})]})}const bi=["ghost","secondary","primary"],xi=i=>Array.isArray(i)&&i.length>0&&i.every(n=>Array.isArray(n)&&typeof n[0]=="string");function vi({icon:i}){return xi(i)?e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:i.map(([n,{key:m,...f}],l)=>t.createElement(n,{...f,key:String(m??l),..."strokeWidth"in f?{strokeWidth:_i}:null}))}):e.jsx(e.Fragment,{children:i})}const _i=1.9,wi=`
/* Colors as variables – override them on .ui-icbc (see Theming in the docs) */
.ui-icbc {
  --ui-icbc-icon: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-icbc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-icbc-wash: rgba(0, 0, 0, 0.04);
  --ui-icbc-pressed: var(--aui-subtle, rgba(0, 0, 0, 0.06));
  --ui-icbc-surface: var(--aui-surface, #ffffff);
  --ui-icbc-shadow: 0 0 0 0.5px var(--aui-border, rgba(0, 0, 0, 0.06)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-icbc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.1)), 0 2px 6px -1px rgba(0, 0, 0, 0.08), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-icbc-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-icbc-solid: var(--aui-primary, rgba(0, 0, 0, 0.88));
  --ui-icbc-solid-hover: rgba(0, 0, 0, 0.8);
  --ui-icbc-on-solid: var(--aui-on-primary, #fcfcfc);
  --ui-icbc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-icbc-ease: cubic-bezier(0.22, 1, 0.36, 1);

  --size: 28px;
  --icon: 15px;
  --radius: var(--aui-radius, 6px);

  position: relative;
  display: inline-grid;
  place-items: center;
  flex: none;
  box-sizing: border-box;
  width: var(--size);
  height: var(--size);
  padding: 0;
  margin: 0;
  border: 0;
  border-radius: var(--radius);
  background: transparent;
  color: var(--ui-icbc-icon);
  font: inherit;
  cursor: pointer;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition:
    background-color 140ms ease,
    color 140ms ease,
    box-shadow 140ms ease,
    transform 160ms var(--ui-icbc-ease),
    opacity 140ms ease;
}
.ui-icbc[data-size="sm"] {
  --size: 24px;
  --icon: 14px;
}

.ui-icbc__icon {
  display: grid;
  place-items: center;
  width: var(--icon);
  height: var(--icon);
  pointer-events: none;
}
.ui-icbc__icon > svg,
.ui-icbc__icon > img {
  display: block;
  width: 100%;
  height: 100%;
}

/* ghost: just the icon, a soft wash on hover */
.ui-icbc[data-variant="ghost"]:hover:not(:disabled) {
  background: var(--ui-icbc-wash);
  color: var(--ui-icbc-ink);
}
.ui-icbc[data-variant="ghost"][aria-pressed="true"] {
  background: var(--ui-icbc-pressed);
  color: var(--ui-icbc-ink);
}

/* secondary: the white tool with the card's hairline shadow */
.ui-icbc[data-variant="secondary"] {
  background: var(--ui-icbc-surface);
  box-shadow: var(--ui-icbc-shadow);
}
.ui-icbc[data-variant="secondary"]:hover:not(:disabled) {
  box-shadow: var(--ui-icbc-shadow-hover);
  color: var(--ui-icbc-ink);
}
/* Pressed sinks into a gray fill with only the hairline left */
.ui-icbc[data-variant="secondary"][aria-pressed="true"] {
  background: var(--ui-icbc-pressed);
  box-shadow: inset 0 0 0 0.5px var(--ui-icbc-line);
  color: var(--ui-icbc-ink);
}

/* primary: a dark chip */
.ui-icbc[data-variant="primary"] {
  background: var(--ui-icbc-solid);
  color: var(--ui-icbc-on-solid);
}
.ui-icbc[data-variant="primary"]:hover:not(:disabled) {
  background: var(--ui-icbc-solid-hover);
}

.ui-icbc:active:not(:disabled) {
  transform: scale(0.94);
}
.ui-icbc:focus-visible {
  outline: 2px solid var(--ui-icbc-focus);
  outline-offset: 2px;
}
.ui-icbc:disabled {
  opacity: 0.4;
  cursor: default;
}

/* Touch screens: the look stays, an invisible ring around it takes the tap (36 × 36 at least) */
@media (pointer: coarse) {
  .ui-icbc::after {
    content: "";
    position: absolute;
    inset: -4px;
  }
  .ui-icbc[data-size="sm"]::after {
    inset: -6px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ui-icbc {
    transition-duration: 1ms;
  }
  .ui-icbc:active:not(:disabled) {
    transform: none;
  }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-icbc {
  --ui-icbc-icon: var(--aui-muted, rgba(255, 255, 255, 0.45));
  --ui-icbc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-icbc-wash: rgba(255, 255, 255, 0.06);
  --ui-icbc-pressed: var(--aui-subtle, rgba(255, 255, 255, 0.09));
  --ui-icbc-surface: var(--aui-surface, #1b1b1e);
  --ui-icbc-shadow: 0 0 0 0.5px var(--aui-border, rgba(255, 255, 255, 0.1)), 0 1px 2px rgba(0, 0, 0, 0.4);
  --ui-icbc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.16)), 0 2px 6px rgba(0, 0, 0, 0.4);
  --ui-icbc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-icbc-solid: var(--aui-primary, rgba(255, 255, 255, 0.9));
  --ui-icbc-solid-hover: rgba(255, 255, 255, 0.82);
  --ui-icbc-on-solid: var(--aui-on-primary, #161618);
  --ui-icbc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}

/* Hover of the dark chip follows its fill – also a brand color from --aui-primary */
@supports (color: color-mix(in srgb, red 50%, transparent)) {
  .ui-icbc {
    --ui-icbc-solid-hover: color-mix(in srgb, var(--ui-icbc-solid) 91%, transparent);
  }
}
`;ge("i",Object.freeze(Object.defineProperty({__proto__:null,IconButton:gi},Symbol.toStringTag,{value:"Module"})));function yi({icon:i,label:n,variant:m="ghost",size:f="md",pressed:l,title:v,className:d,type:b="button",...z}){const w=ki.includes(m)?m:"ghost",y=f==="sm"?"sm":"md";return e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-icon-button",precedence:"default",children:Si}),e.jsx("button",{type:b,className:["ui-icb",d].filter(Boolean).join(" "),"data-variant":w,"data-size":y,"aria-label":n,title:v??n,"aria-pressed":l,...z,children:e.jsx("span",{className:"ui-icb__icon","aria-hidden":"true",children:e.jsx(Ni,{icon:i})})})]})}const ki=["ghost","secondary","primary"],ji=i=>Array.isArray(i)&&i.length>0&&i.every(n=>Array.isArray(n)&&typeof n[0]=="string");function Ni({icon:i}){return ji(i)?e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:i.map(([n,{key:m,...f}],l)=>t.createElement(n,{...f,key:String(m??l),..."strokeWidth"in f?{strokeWidth:Mi}:null}))}):e.jsx(e.Fragment,{children:i})}const Mi=1.75,Si=`
/* Colors as variables – override them on .ui-icb (see Theming in the docs) */
.ui-icb {
  --ui-icb-icon: var(--aui-muted, #737373);
  --ui-icb-ink: var(--aui-ink, #171717);
  --ui-icb-hover: #404040;
  --ui-icb-fill: #f0f0f0;
  --ui-icb-pressed: #e8e8e8;
  --ui-icb-surface: var(--aui-surface, #ffffff);
  --ui-icb-surface-hover: #fafafa;
  --ui-icb-surface-shadow: rgba(0, 0, 0, 0.06);
  --ui-icb-line: var(--aui-border, #e5e5e5);
  --ui-icb-on-ink: #fafafa;
  --ui-icb-dark-top: #323137;
  --ui-icb-dark-bottom: #201e25;
  --ui-icb-dark-hover-top: #3c3b42;
  --ui-icb-dark-hover-bottom: #29272f;
  --ui-icb-edge-top: #4b4951;
  --ui-icb-edge-mid: #31303a;
  --ui-icb-edge-bottom: #18171b;
  --ui-icb-ring: #0d0d0d;
  --ui-icb-dark-shadow: rgba(0, 0, 0, 0.1);
  --ui-icb-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-icb-ease: cubic-bezier(0.22, 1, 0.36, 1);

  --size: 40px;
  --icon: 18px;
  --radius: var(--aui-radius, 12px);

  position: relative;
  display: inline-grid;
  place-items: center;
  flex: none;
  box-sizing: border-box;
  width: var(--size);
  height: var(--size);
  padding: 0;
  margin: 0;
  border: 1px solid transparent;
  border-radius: var(--radius);
  background: transparent;
  color: var(--ui-icb-icon);
  font: inherit;
  cursor: pointer;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition:
    background-color 160ms ease,
    border-color 160ms ease,
    color 160ms ease,
    box-shadow 160ms ease,
    transform 160ms var(--ui-icb-ease),
    opacity 160ms ease;
}
.ui-icb[data-size="sm"] {
  --size: 32px;
  --icon: 16px;
  --radius: calc(var(--aui-radius, 12px) - 2px);
}

.ui-icb__icon {
  display: grid;
  place-items: center;
  width: var(--icon);
  height: var(--icon);
  pointer-events: none;
}
.ui-icb__icon > svg,
.ui-icb__icon > img {
  display: block;
  width: 100%;
  height: 100%;
}

/* ghost: just the icon, the gray layer appears on hover */
.ui-icb[data-variant="ghost"]:hover:not(:disabled) {
  background: var(--ui-icb-fill);
  color: var(--ui-icb-hover);
}
.ui-icb[data-variant="ghost"][aria-pressed="true"] {
  background: var(--ui-icb-pressed);
  color: var(--ui-icb-ink);
}

/* secondary: white with the card outline */
.ui-icb[data-variant="secondary"] {
  background: var(--ui-icb-surface);
  border-color: var(--ui-icb-line);
  box-shadow: 0 1px 2px var(--ui-icb-surface-shadow);
}
.ui-icb[data-variant="secondary"]:hover:not(:disabled) {
  background: var(--ui-icb-surface-hover);
  color: var(--ui-icb-hover);
}
/* Pressed sinks into the gray layer, the shadow goes */
.ui-icb[data-variant="secondary"][aria-pressed="true"] {
  background: var(--ui-icb-fill);
  box-shadow: none;
  color: var(--ui-icb-ink);
}

/* primary: a dark gradient with a light edge running down the border and a 1px ring, like the Button */
.ui-icb[data-variant="primary"] {
  background:
    linear-gradient(var(--ui-icb-dark-top), var(--ui-icb-dark-bottom)) padding-box,
    linear-gradient(var(--ui-icb-edge-top), var(--ui-icb-edge-mid), var(--ui-icb-edge-bottom)) border-box;
  color: var(--ui-icb-on-ink);
  box-shadow:
    0 0 0 1px var(--ui-icb-ring),
    0 2px 4px var(--ui-icb-dark-shadow);
}
.ui-icb[data-variant="primary"]:hover:not(:disabled) {
  background:
    linear-gradient(var(--ui-icb-dark-hover-top), var(--ui-icb-dark-hover-bottom)) padding-box,
    linear-gradient(var(--ui-icb-edge-top), var(--ui-icb-edge-mid), var(--ui-icb-edge-bottom)) border-box;
}

.ui-icb:active:not(:disabled) {
  transform: scale(0.95);
}
.ui-icb:focus-visible {
  outline: 2px solid var(--ui-icb-focus);
  outline-offset: 2px;
}
.ui-icb:disabled {
  opacity: 0.4;
  cursor: default;
}

/* Touch screens: the small size gets an invisible ring around it that takes the tap (40 × 40) */
@media (pointer: coarse) {
  .ui-icb[data-size="sm"]::after {
    content: "";
    position: absolute;
    inset: -5px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ui-icb {
    transition-duration: 1ms;
  }
  .ui-icb:active:not(:disabled) {
    transform: none;
  }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-icb {
  --ui-icb-icon: var(--aui-muted, #8f8f8f);
  --ui-icb-ink: var(--aui-ink, #ededed);
  --ui-icb-hover: #ededed;
  --ui-icb-fill: rgba(255, 255, 255, 0.06);
  --ui-icb-pressed: rgba(255, 255, 255, 0.1);
  --ui-icb-surface: var(--aui-surface, #232326);
  --ui-icb-surface-hover: #2a2a2d;
  --ui-icb-surface-shadow: rgba(0, 0, 0, 0.4);
  --ui-icb-line: var(--aui-border, rgba(255, 255, 255, 0.1));
  /* primary inverts: a light gradient with dark glyph */
  --ui-icb-on-ink: #121213;
  --ui-icb-dark-top: #f4f4f5;
  --ui-icb-dark-bottom: #e4e4e7;
  --ui-icb-dark-hover-top: #ffffff;
  --ui-icb-dark-hover-bottom: #ececef;
  --ui-icb-edge-top: #ffffff;
  --ui-icb-edge-mid: #ececef;
  --ui-icb-edge-bottom: #d4d4d8;
  --ui-icb-ring: rgba(0, 0, 0, 0.6);
  --ui-icb-dark-shadow: rgba(0, 0, 0, 0.4);
  --ui-icb-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;ge("b",Object.freeze(Object.defineProperty({__proto__:null,IconButton:yi},Symbol.toStringTag,{value:"Module"})));function zi({keys:i,size:n="sm",platform:m,className:f,children:l,...v}){const d=Li(),b=m==="mac"||m==="other"?m:d,w=(i==null?[]:(typeof i=="string"?[i]:[...i]).filter(y=>typeof y=="string"&&y.trim()!=="")).map(y=>Ei(y,b));return!w.length&&(l==null||l===!1||l==="")?null:e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-kbd-clean",precedence:"default",children:Ai}),e.jsx("kbd",{className:["ui-kbdc",f].filter(Boolean).join(" "),"data-size":n==="md"?"md":"sm","data-os":b,...v,children:w.length?e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"ui-kbdc__keys","aria-hidden":"true",children:w.map((y,R)=>e.jsx("span",{className:"ui-kbdc__key","data-glyph":y.glyph?"":void 0,children:y.label},R))}),e.jsx("span",{className:"ui-kbdc__sr",children:w.map(y=>y.spoken).join(" ")})]}):l})]})}const Ti={mod:{mac:"⌘",other:"Ctrl",spoken:["Command","Control"],glyph:!0},cmd:{mac:"⌘",other:"⌘",spoken:["Command","Command"],glyph:!0},ctrl:{mac:"⌃",other:"Ctrl",spoken:["Control","Control"],glyph:!0},alt:{mac:"⌥",other:"Alt",spoken:["Option","Alt"],glyph:!0},shift:{mac:"⇧",other:"Shift",spoken:["Shift","Shift"],glyph:!0},enter:{mac:"↵",other:"Enter",spoken:["Return","Enter"],glyph:!0},esc:{mac:"Esc",other:"Esc",spoken:["Escape","Escape"]},tab:{mac:"Tab",other:"Tab",spoken:["Tab","Tab"]},space:{mac:"Space",other:"Space",spoken:["Space","Space"]},backspace:{mac:"⌫",other:"Backspace",spoken:["Delete","Backspace"],glyph:!0},delete:{mac:"⌦",other:"Del",spoken:["Forward delete","Delete"],glyph:!0},up:{mac:"↑",other:"↑",spoken:["Up arrow","Up arrow"],glyph:!0},down:{mac:"↓",other:"↓",spoken:["Down arrow","Down arrow"],glyph:!0},left:{mac:"←",other:"←",spoken:["Left arrow","Left arrow"],glyph:!0},right:{mac:"→",other:"→",spoken:["Right arrow","Right arrow"],glyph:!0},pageup:{mac:"PgUp",other:"PgUp",spoken:["Page up","Page up"]},pagedown:{mac:"PgDn",other:"PgDn",spoken:["Page down","Page down"]},home:{mac:"Home",other:"Home",spoken:["Home","Home"]},end:{mac:"End",other:"End",spoken:["End","End"]}},Ci={command:"cmd",meta:"cmd","⌘":"cmd",control:"ctrl",option:"alt",opt:"alt",return:"enter",escape:"esc",del:"delete",arrowup:"up",arrowdown:"down",arrowleft:"left",arrowright:"right",pgup:"pageup",pgdn:"pagedown"},$i={".":"Period",",":"Comma","/":"Slash","\\":"Backslash","?":"Question mark","[":"Left bracket","]":"Right bracket","-":"Minus","+":"Plus","=":"Equals",";":"Semicolon","'":"Quote","`":"Backtick"},Ei=(i,n)=>{const m=i.trim(),f=Ci[m.toLowerCase()]??m.toLowerCase(),l=Ti[f];if(l){const d=n==="mac",b=d?l.mac:l.other;return{label:b,spoken:l.spoken[d?0:1],glyph:!!l.glyph&&b.length===1}}const v=m.length===1?m.toUpperCase():m;return{label:v,spoken:$i[m]??v,glyph:!1}},Ri=()=>()=>{},Ii=()=>{if(typeof navigator>"u")return!1;const i=navigator;return/mac|iphone|ipad|ipod/i.test(i.userAgentData?.platform||i.platform||i.userAgent||"")},Li=()=>t.useSyncExternalStore(Ri,Ii,()=>!1)?"mac":"other",Ai=`
/* Colors as variables – override them on .ui-kbdc (see Theming in the docs). The chip takes its tint from the text
   around it, so it reads on white, in dark mode and on a dark button alike */
.ui-kbdc {
  --ui-kbdc-bg: color-mix(in srgb, currentColor 7%, transparent);
  --ui-kbdc-edge: color-mix(in srgb, currentColor 6%, transparent);
  --h: 16px;
  --pad: 4px;

  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  min-width: var(--h);
  height: var(--h);
  margin: 0;
  padding: 0 var(--pad);
  border-radius: calc(var(--aui-radius-sm, 5px) - 1px);
  background: var(--ui-kbdc-bg);
  box-shadow: inset 0 0 0 0.5px var(--ui-kbdc-edge);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 10.5px;
  font-weight: 500;
  font-style: normal;
  line-height: 1;
  letter-spacing: 0.02em;
  white-space: nowrap;
  vertical-align: middle;
  font-variant-numeric: tabular-nums;
  -webkit-font-smoothing: antialiased;
  user-select: none;
}
.ui-kbdc[data-size="md"] {
  --h: 20px;
  --pad: 5px;
  border-radius: var(--aui-radius-sm, 5px);
  font-size: 12px;
}

/* A combo sits in one chip: ⌘K close together, "Ctrl K" with a small space – left to right even in RTL text, like
   the keys are pressed */
.ui-kbdc__keys {
  display: inline-flex;
  align-items: center;
  gap: 1px;
  direction: ltr;
  unicode-bidi: isolate;
}
.ui-kbdc[data-os="other"] .ui-kbdc__keys { gap: 3px; }
/* ⌘ ⇧ ⌥ and arrows look small next to letters in most fonts – a touch larger */
.ui-kbdc__key[data-glyph] { font-size: 1.1em; }

/* Read by screen readers, not drawn */
.ui-kbdc__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
}
.ui-kbdc:has(.ui-kbdc__sr) { position: relative; }

/* Windows high contrast: the tint is dropped, an edge keeps the chip visible */
@media (forced-colors: active) {
  .ui-kbdc { border: 1px solid CanvasText; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> – the tint follows the light text */
:where(.dark, [data-theme="dark"]) .ui-kbdc {
  --ui-kbdc-bg: color-mix(in srgb, currentColor 10%, transparent);
  --ui-kbdc-edge: color-mix(in srgb, currentColor 8%, transparent);
}
`;ge("k",Object.freeze(Object.defineProperty({__proto__:null,Kbd:zi},Symbol.toStringTag,{value:"Module"})));function Pi({keys:i,size:n="sm",platform:m,className:f,children:l,...v}){const d=Wi(),b=m==="mac"||m==="other"?m:d,w=(i==null?[]:(typeof i=="string"?[i]:[...i]).filter(y=>typeof y=="string"&&y.trim()!=="")).map(y=>Fi(y,b));return!w.length&&(l==null||l===!1||l==="")?null:e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-kbd",precedence:"default",children:Ui}),e.jsx("kbd",{className:["ui-kbd",f].filter(Boolean).join(" "),"data-size":n==="md"?"md":"sm","data-os":b,...v,children:w.length?e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"ui-kbd__keys","aria-hidden":"true",children:w.map((y,R)=>e.jsx("span",{className:"ui-kbd__key","data-glyph":y.glyph?"":void 0,children:y.label},R))}),e.jsx("span",{className:"ui-kbd__sr",children:w.map(y=>y.spoken).join(" ")})]}):l})]})}const Di={mod:{mac:"⌘",other:"Ctrl",spoken:["Command","Control"],glyph:!0},cmd:{mac:"⌘",other:"⌘",spoken:["Command","Command"],glyph:!0},ctrl:{mac:"⌃",other:"Ctrl",spoken:["Control","Control"],glyph:!0},alt:{mac:"⌥",other:"Alt",spoken:["Option","Alt"],glyph:!0},shift:{mac:"⇧",other:"Shift",spoken:["Shift","Shift"],glyph:!0},enter:{mac:"↵",other:"Enter",spoken:["Return","Enter"],glyph:!0},esc:{mac:"Esc",other:"Esc",spoken:["Escape","Escape"]},tab:{mac:"Tab",other:"Tab",spoken:["Tab","Tab"]},space:{mac:"Space",other:"Space",spoken:["Space","Space"]},backspace:{mac:"⌫",other:"Backspace",spoken:["Delete","Backspace"],glyph:!0},delete:{mac:"⌦",other:"Del",spoken:["Forward delete","Delete"],glyph:!0},up:{mac:"↑",other:"↑",spoken:["Up arrow","Up arrow"],glyph:!0},down:{mac:"↓",other:"↓",spoken:["Down arrow","Down arrow"],glyph:!0},left:{mac:"←",other:"←",spoken:["Left arrow","Left arrow"],glyph:!0},right:{mac:"→",other:"→",spoken:["Right arrow","Right arrow"],glyph:!0},pageup:{mac:"PgUp",other:"PgUp",spoken:["Page up","Page up"]},pagedown:{mac:"PgDn",other:"PgDn",spoken:["Page down","Page down"]},home:{mac:"Home",other:"Home",spoken:["Home","Home"]},end:{mac:"End",other:"End",spoken:["End","End"]}},Bi={command:"cmd",meta:"cmd","⌘":"cmd",control:"ctrl",option:"alt",opt:"alt",return:"enter",escape:"esc",del:"delete",arrowup:"up",arrowdown:"down",arrowleft:"left",arrowright:"right",pgup:"pageup",pgdn:"pagedown"},Oi={".":"Period",",":"Comma","/":"Slash","\\":"Backslash","?":"Question mark","[":"Left bracket","]":"Right bracket","-":"Minus","+":"Plus","=":"Equals",";":"Semicolon","'":"Quote","`":"Backtick"},Fi=(i,n)=>{const m=i.trim(),f=Bi[m.toLowerCase()]??m.toLowerCase(),l=Di[f];if(l){const d=n==="mac",b=d?l.mac:l.other;return{label:b,spoken:l.spoken[d?0:1],glyph:!!l.glyph&&b.length===1}}const v=m.length===1?m.toUpperCase():m;return{label:v,spoken:Oi[m]??v,glyph:!1}},Hi=()=>()=>{},qi=()=>{if(typeof navigator>"u")return!1;const i=navigator;return/mac|iphone|ipad|ipod/i.test(i.userAgentData?.platform||i.platform||i.userAgent||"")},Wi=()=>t.useSyncExternalStore(Hi,qi,()=>!1)?"mac":"other",Ui=`
/* Colors as variables – override them on .ui-kbd (see Theming in the docs). A small white keycap with a 1px edge and a
   slightly heavier bottom, like a key on the keyboard */
.ui-kbd {
  --ui-kbd-bg: var(--aui-surface, #ffffff);
  --ui-kbd-ink: var(--aui-muted, #616161);
  --ui-kbd-line: var(--aui-border, #e3e3e3);
  --ui-kbd-depth: #d9d9d9;
  --h: 18px;
  --pad: 5px;

  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  min-width: var(--h);
  height: var(--h);
  margin: 0;
  padding: 0 var(--pad);
  border-radius: calc(var(--aui-radius-sm, 7px) - 2px);
  background: var(--ui-kbd-bg);
  box-shadow: inset 0 0 0 1px var(--ui-kbd-line), inset 0 -1px 0 var(--ui-kbd-depth);
  color: var(--ui-kbd-ink);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 11px;
  font-weight: 500;
  font-style: normal;
  line-height: 1;
  letter-spacing: 0.02em;
  white-space: nowrap;
  vertical-align: middle;
  font-variant-numeric: tabular-nums;
  -webkit-font-smoothing: antialiased;
  user-select: none;
}
.ui-kbd[data-size="md"] {
  --h: 22px;
  --pad: 6px;
  border-radius: calc(var(--aui-radius-sm, 7px) - 1px);
  font-size: 12px;
}

/* A combo sits in one chip: ⌘K close together, "Ctrl K" with a small space – left to right even in RTL text, like
   the keys are pressed */
.ui-kbd__keys {
  display: inline-flex;
  align-items: center;
  gap: 1px;
  direction: ltr;
  unicode-bidi: isolate;
  /* The heavier bottom edge takes a pixel – the glyphs sit a half pixel higher to look centred */
  translate: 0 -0.5px;
}
.ui-kbd[data-os="other"] .ui-kbd__keys { gap: 3px; }
/* ⌘ ⇧ ⌥ and arrows look small next to letters in most fonts – a touch larger */
.ui-kbd__key[data-glyph] { font-size: 1.1em; }

/* Read by screen readers, not drawn */
.ui-kbd__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
}
.ui-kbd:has(.ui-kbd__sr) { position: relative; }

/* Windows high contrast: the shadows are dropped, an edge keeps the chip visible */
@media (forced-colors: active) {
  .ui-kbd { border: 1px solid CanvasText; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-kbd {
  --ui-kbd-bg: var(--aui-surface, #232326);
  --ui-kbd-ink: var(--aui-muted, #a1a1a6);
  --ui-kbd-line: var(--aui-border, #34343a);
  --ui-kbd-depth: #1a1a1d;
}
`;ge("c",Object.freeze(Object.defineProperty({__proto__:null,Kbd:Pi},Symbol.toStringTag,{value:"Module"})));const Vi=()=>typeof window<"u"&&window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;function Re({id:i,children:n,className:m}){const f=t.useRef({id:i,node:n}),[l,v]=t.useState(i),[d,b]=t.useState(null);return l!==i&&(v(i),b(f.current)),f.current={id:i,node:n},t.useEffect(()=>{if(!d)return;const z=window.setTimeout(()=>b(null),300);return()=>window.clearTimeout(z)},[d]),e.jsxs("span",{className:["ui-mac__swap",m].filter(Boolean).join(" "),children:[d&&e.jsx("span",{className:"ui-mac__swap-item","data-out":"","aria-hidden":"true",children:d.node},`out-${d.id}`),e.jsx("span",{className:"ui-mac__swap-item",children:n},i)]})}function Yi({version:i,children:n,className:m}){const f=t.useRef(null),[l,v]=t.useState(void 0);return t.useEffect(()=>{const d=f.current;if(!d||typeof ResizeObserver>"u")return;const b=new ResizeObserver(()=>v(d.offsetHeight));return b.observe(d),()=>b.disconnect()},[]),e.jsxs("div",{className:["ui-mac-text",m].filter(Boolean).join(" "),style:{height:l},children:[e.jsx("style",{href:"ui-message-actions-clean",precedence:"default",children:Ge}),e.jsx("div",{ref:f,className:"ui-mac-text__inner",dir:"auto",children:e.jsx(Re,{id:String(i),className:"ui-mac-text__swap",children:n})})]})}const Ne=({d:i,solid:n})=>e.jsx("svg",{viewBox:"0 0 16 16",className:"ui-mac__glyph","data-solid":n||void 0,"aria-hidden":"true",children:e.jsx("path",{d:i})}),Xi=()=>e.jsxs("svg",{viewBox:"0 0 16 16",className:"ui-mac__glyph","aria-hidden":"true",children:[e.jsx("path",{className:"ui-mac__fill",d:"M7.4 3.2a.6.6 0 0 1 1 .46v8.68a.6.6 0 0 1-1 .46L4.6 10.5H3A1.5 1.5 0 0 1 1.5 9V7A1.5 1.5 0 0 1 3 5.5h1.6l2.8-2.3Z"}),e.jsx("path",{d:"M10.6 6.2a2.6 2.6 0 0 1 0 3.6M12.4 4.4a5.2 5.2 0 0 1 0 7.2"})]}),Me={copy:"M5.5 2A1.5 1.5 0 0 0 4 3.5V4h5A3 3 0 0 1 12 7v5h.5a1.5 1.5 0 0 0 1.5-1.5v-7A1.5 1.5 0 0 0 12.5 2h-7ZM3.5 5A1.5 1.5 0 0 0 2 6.5v6A1.5 1.5 0 0 0 3.5 14H9a1.5 1.5 0 0 0 1.5-1.5v-6A1.5 1.5 0 0 0 9 5H3.5Z",check:"M1.5 8a6.5 6.5 0 1 1 13 0 6.5 6.5 0 0 1-13 0Zm8.9-1.2a.5.5 0 0 0-.8-.6L7.44 9.23 6.35 8.15a.5.5 0 1 0-.7.7l1.5 1.5a.5.5 0 0 0 .76-.06l2.5-3.5Z",tick:"M3.5 8.5 6.5 11.5 12.5 4.5",redo:"M13 8a5 5 0 1 1-1.46-3.54M13 2.5v2.5h-2.5",thumb:"M4.5 7v6.5H3a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1h1.5Zm1 6.5h5.95a1.5 1.5 0 0 0 1.47-1.2l.86-4.3A1.5 1.5 0 0 0 12.31 6.2H9.5l.42-2.08A1.4 1.4 0 0 0 7.3 3.1L5.5 6.8v6.7Z",next:"M10.85 7.65a.5.5 0 0 1 0 .7L7.2 12a.5.5 0 0 1-.7-.7L9.79 8 6.5 4.7a.5.5 0 1 1 .7-.7l3.65 3.65Z",close:"m4.5 4.5 7 7m0-7-7 7"},De=["copy","regenerate","feedback","speak"],Ki=i=>Array.isArray(i)?[...new Set(i)].filter(n=>De.includes(n)):De,Be=(i,n)=>typeof i=="number"&&Number.isFinite(i)?Math.floor(i):n,$e=i=>i.toLocaleString("en-US"),Gi=["Not accurate","Too long","Didn't follow instructions","Other"];function Zi({text:i,actions:n=De,versions:m,version:f,defaultVersion:l,onVersionChange:v,onCopy:d,onRegenerate:b,regenerating:z=!1,onFeedback:w,reasons:y=Gi,onSpeak:R,speaking:C,speakDuration:x,quiet:$=!0,label:S="Message actions",className:T}){const c=t.useId(),h=Ki(n),N=t.useRef(null);t.useEffect(()=>{const u=N.current,L=$?u?.closest("[data-ui-message]"):null;if(!u||!L)return;let fe=!1;const pe=()=>u.toggleAttribute("data-hot",fe||L.contains(document.activeElement)),o=()=>(fe=!0,pe()),a=()=>(fe=!1,pe()),s=()=>requestAnimationFrame(pe);return L.addEventListener("pointerenter",o),L.addEventListener("pointerleave",a),L.addEventListener("focusin",s),L.addEventListener("focusout",s),()=>{L.removeEventListener("pointerenter",o),L.removeEventListener("pointerleave",a),L.removeEventListener("focusin",s),L.removeEventListener("focusout",s),u.removeAttribute("data-hot")}},[$]);const g=Math.max(1,Be(typeof m=="number"?m:Array.isArray(m)?m.length:1,1)),[E,I]=t.useState(()=>Math.min(g-1,Math.max(0,Be(l,g-1)))),[j,O]=t.useState(g),[Y,q]=t.useState(null),[X,A]=t.useState(!1),[P,Q]=t.useState(null),[ie,p]=t.useState(""),[r,_]=t.useState(!1);j!==g&&(g>j&&(I(g-1),q(null),A(!1)),O(g));const M=Math.min(g-1,Math.max(0,Be(f,E))),K=u=>{const L=Math.min(g-1,Math.max(0,u));L!==M&&(f===void 0&&I(L),v?.(L),H(`Version ${$e(L+1)} of ${$e(g)}`))},[F,J]=t.useState(""),H=u=>J(L=>L===u?`${u} `:u),[D,se]=t.useState(0);t.useEffect(()=>{if(!D)return;const u=window.setTimeout(()=>se(0),1600);return()=>window.clearTimeout(u)},[D]);const V=()=>{try{i!==void 0&&navigator.clipboard?.writeText(i).catch(()=>{})}catch{}d?.(i),se(Date.now()),H("Copied")},[G,le]=t.useState(0),be=()=>{le(u=>u+1),b?.(),H("Regenerating")},te=()=>{if(Y==="up"){q(null),w?.(null);return}q("up"),A(!1),w?.("up"),H("Marked as good response")},xe=()=>{if(Y==="down"){q(null),A(!1),w?.(null);return}q("down"),A(!0),_(!1),Q(null),p(""),w?.("down"),H("Marked as bad response. Tell us what went wrong below")},me=()=>{!P||r||(w?.("down",P==="Other"?ie.trim()||"Other":P),_(!0),H("Thanks for the feedback"))};t.useEffect(()=>{if(!r)return;const u=window.setTimeout(()=>A(!1),Vi()?1200:1500);return()=>window.clearTimeout(u)},[r]);const he=t.useRef(null),W=()=>{A(!1),he.current?.focus()},[ne,ae]=t.useState(!1),U=C??ne,de=i?i.trim().split(/\s+/).length:0,ve=typeof x=="number"&&x>0?x:Math.max(2600,de*380);t.useEffect(()=>{if(C!==void 0||!ne)return;const u=window.setTimeout(()=>{ae(!1),R?.(!1),H("Finished reading")},ve);return()=>window.clearTimeout(u)},[ne,C,ve]);const Z=()=>{const u=!U;C===void 0&&ae(u),R?.(u),H(u?"Reading aloud":"Stopped reading")},_e=!!D||X||U||z,re=u=>e.jsxs("span",{className:"ui-mac__item","data-flash":u.flash?"":void 0,children:[e.jsx("button",{ref:u.refEl,type:"button",className:`ui-mac__btn ui-mac__btn--${u.key}`,"aria-label":u.labelText,"aria-pressed":u.pressed,"aria-expanded":u.expanded,"aria-controls":u.controls,onClick:u.onClick,...u.extra,children:u.children}),e.jsx("span",{className:"ui-mac__tip","aria-hidden":"true",children:e.jsx(Re,{id:u.tip,children:u.tip})})]},u.key),oe=h.map(u=>u==="copy"?re({key:"copy",tip:D?"Copied":"Copy",labelText:D?"Copied":"Copy message",onClick:V,flash:!!D,extra:{"data-done":D?"":void 0},children:e.jsxs("span",{className:"ui-mac__icon ui-mac__morph",children:[e.jsx("span",{className:"ui-mac__layer","data-on":D?void 0:"",children:e.jsx(Ne,{d:Me.copy,solid:!0})}),e.jsx("span",{className:"ui-mac__layer ui-mac__layer--check","data-on":D?"":void 0,children:e.jsx(Ne,{d:Me.check,solid:!0})})]})}):u==="regenerate"?e.jsxs("span",{className:"ui-mac__regen",children:[re({key:"regenerate",tip:z?"Writing…":"Regenerate",labelText:"Regenerate response",onClick:be,extra:{"data-busy":z?"":void 0},children:e.jsx("span",{className:"ui-mac__icon",children:e.jsx("span",{className:"ui-mac__spin","data-spin":G?"":void 0,children:e.jsx(Ne,{d:Me.redo})},G)})}),e.jsx("span",{className:"ui-mac__versions","data-open":g>1?"":void 0,inert:g<2,children:e.jsxs("span",{className:"ui-mac__versions-clip",role:"group","aria-label":"Versions",children:[e.jsx("button",{type:"button",className:"ui-mac__step","data-dir":"prev","aria-label":"Previous version",disabled:M===0,onClick:()=>K(M-1),children:e.jsx(Ne,{d:Me.next,solid:!0})}),e.jsxs("span",{className:"ui-mac__count","aria-label":`Version ${$e(M+1)} of ${$e(g)}`,children:[e.jsx(Re,{id:String(M),className:"ui-mac__count-now",children:$e(M+1)}),e.jsx("span",{"aria-hidden":"true",children:"/"}),e.jsx(Re,{id:String(g),children:$e(g)})]}),e.jsx("button",{type:"button",className:"ui-mac__step","data-dir":"next","aria-label":"Next version",disabled:M>=g-1,onClick:()=>K(M+1),children:e.jsx(Ne,{d:Me.next,solid:!0})})]})})]},"regenerate"):u==="feedback"?e.jsxs(t.Fragment,{children:[re({key:"up",tip:Y==="up"?"Thanks!":"Good response",labelText:"Good response",pressed:Y==="up",onClick:te,children:e.jsx("span",{className:"ui-mac__icon ui-mac__thumb",children:e.jsx(Ne,{d:Me.thumb,solid:!0})})}),re({key:"down",tip:"Bad response",labelText:"Bad response",pressed:Y==="down",expanded:X,controls:`${c}-feedback`,onClick:xe,refEl:he,children:e.jsx("span",{className:"ui-mac__icon ui-mac__thumb",children:e.jsx(Ne,{d:Me.thumb,solid:!0})})})]},"feedback"):re({key:"speak",tip:U?"Stop":"Read aloud",labelText:U?"Stop reading":"Read aloud",pressed:U,onClick:Z,children:e.jsxs("span",{className:"ui-mac__icon ui-mac__morph",children:[e.jsx("span",{className:"ui-mac__layer","data-on":U?void 0:"",children:e.jsx(Xi,{})}),e.jsxs("span",{className:"ui-mac__layer ui-mac__eq","data-on":U?"":void 0,children:[e.jsx("i",{}),e.jsx("i",{}),e.jsx("i",{}),e.jsx("i",{})]})]})})),ce=u=>{u.key==="Escape"&&(u.stopPropagation(),W())};return e.jsxs("div",{ref:N,className:["ui-mac",T].filter(Boolean).join(" "),"data-quiet":$?"":void 0,"data-active":_e?"":void 0,children:[e.jsx("style",{href:"ui-message-actions-clean",precedence:"default",children:Ge}),e.jsx("div",{className:"ui-mac__bar",role:"group","aria-label":S,children:oe}),h.includes("feedback")&&e.jsx("div",{id:`${c}-feedback`,className:"ui-mac__fold","data-open":X?"":void 0,inert:!X,children:e.jsx("div",{className:"ui-mac__clip",children:e.jsxs("div",{className:"ui-mac__panel",role:"group","aria-labelledby":`${c}-ask`,onKeyDown:ce,children:[e.jsxs("div",{className:"ui-mac__panel-head",children:[e.jsx("span",{id:`${c}-ask`,className:"ui-mac__ask",children:"What went wrong?"}),e.jsx("button",{type:"button",className:"ui-mac__close","aria-label":"Close feedback",onClick:W,children:e.jsx(Ne,{d:Me.close})})]}),e.jsxs("div",{className:"ui-mac__chips",children:[(Array.isArray(y)?y:[]).map((u,L)=>e.jsx("button",{type:"button",className:"ui-mac__chip","aria-pressed":P===u,disabled:r,onClick:()=>Q(P===u?null:u),title:u,dir:"auto",children:u},`${u}-${L}`)),e.jsx("button",{type:"button",className:"ui-mac__send","data-sent":r?"":void 0,disabled:!P,"aria-disabled":r||void 0,onClick:me,children:e.jsx(Re,{id:r?"sent":"send",children:r?e.jsxs(e.Fragment,{children:[e.jsx(Ne,{d:Me.tick}),"Thanks!"]}):"Send"})})]}),Array.isArray(y)&&y.includes("Other")&&e.jsx("div",{className:"ui-mac__fold","data-open":P==="Other"&&!r?"":void 0,inert:P!=="Other"||r,children:e.jsx("div",{className:"ui-mac__clip",children:e.jsx("input",{className:"ui-mac__input",value:ie,placeholder:"Tell us more (optional)",dir:"auto","aria-label":"What went wrong, in your words",onChange:u=>p(u.target.value),onKeyDown:u=>{u.key==="Enter"&&me()}})})})]})})}),e.jsx("span",{className:"ui-mac__sr","aria-live":"polite",children:F})]})}const Ge=`
/* Colors and motion as variables – override them on .ui-mac */
.ui-mac {
  --ui-mac-card: var(--aui-surface, #ffffff);
  --ui-mac-strong: var(--aui-ink, #000000);
  --ui-mac-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-mac-text: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-mac-muted: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-mac-faint: rgba(0, 0, 0, 0.27);
  --ui-mac-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-mac-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-mac-fill: rgba(0, 0, 0, 0.06);
  --ui-mac-wash: var(--aui-subtle, rgba(0, 0, 0, 0.03));
  --ui-mac-solid: var(--aui-primary, rgba(0, 0, 0, 0.88));
  --ui-mac-solid-hover: rgba(0, 0, 0, 0.8);
  --ui-mac-on-solid: var(--aui-on-primary, #fcfcfc);
  --ui-mac-accent: rgba(0, 96, 226, 0.765);
  --ui-mac-ok: var(--aui-success, #1e8a4f);
  --ui-mac-ok-bg: color-mix(in srgb, var(--aui-green, #5fc88a) 8%, transparent);
  /* Strokes are shadows: a 0.5px hairline plus a soft lift */
  --ui-mac-shadow: var(--aui-shadow-card, 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05));
  --ui-mac-shadow-pop: var(--aui-shadow-popover, 0 0 0 0.5px rgba(0, 0, 0, 0.08), 0 12px 28px -10px rgba(0, 0, 0, 0.16), 0 1px 2px 0 rgba(0, 0, 0, 0.05));
  --ui-mac-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-mac-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  box-sizing: border-box;
  display: block;
  width: 100%;
  min-width: 0;
  container-type: inline-size;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  font-weight: 400;
  line-height: 20px;
  color: var(--ui-mac-ink);
  text-align: left;
  -webkit-font-smoothing: antialiased;
}
.ui-mac *, .ui-mac *::before, .ui-mac *::after { box-sizing: border-box; }
:where(.ui-mac) button { margin: 0; padding: 0; border: 0; background: none; font: inherit; color: inherit; text-align: inherit; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.ui-mac button:focus-visible { outline: 2px solid var(--ui-mac-focus); outline-offset: 2px; }
/* Typing in a field: no ring – the caret shows where you are, the edge only firms up a little */
.ui-mac .ui-mac__input:is(:focus, :focus-visible) { outline: none; box-shadow: var(--ui-mac-shadow), inset 0 0 0 0.5px var(--aui-border-strong, var(--ui-mac-faint)); }
.ui-mac svg { display: block; flex: none; }
.ui-mac__sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

/* ----- The bar: quiet until the message is hovered, something inside is focused or busy ----- */
/* Wraps to a second row in a very narrow message instead of running out of it */
.ui-mac__bar { display: flex; flex-wrap: wrap; align-items: center; gap: 2px; min-height: 28px; transition: opacity 240ms ease; }
.ui-mac[data-quiet] .ui-mac__bar { opacity: 0.6; }
.ui-mac[data-quiet]:hover .ui-mac__bar,
.ui-mac[data-quiet]:focus-within .ui-mac__bar,
.ui-mac[data-quiet][data-active] .ui-mac__bar,
.ui-mac[data-quiet][data-hot] .ui-mac__bar { opacity: 1; }

/* Ghost icon buttons; pressed takes the selected-tab look */
.ui-mac__item { position: relative; display: inline-flex; flex: none; }
.ui-mac__btn { display: grid; place-items: center; width: 28px; height: 28px; border-radius: calc(var(--aui-radius-sm, 5px) + 1px); color: var(--ui-mac-icon); transition: background-color 160ms ease, color 160ms ease, box-shadow 160ms ease; }
.ui-mac__btn:hover { background: var(--ui-mac-wash); color: var(--ui-mac-ink); }
.ui-mac__btn:active .ui-mac__icon { transform: scale(0.9); }
.ui-mac__btn[aria-pressed="true"],
.ui-mac__btn[aria-pressed="true"]:hover { background: var(--ui-mac-fill); box-shadow: inset 0 0 0 0.5px var(--ui-mac-line); color: var(--ui-mac-ink); }
.ui-mac__btn--copy[data-done] { color: var(--ui-mac-ok); }

.ui-mac__icon { position: relative; display: grid; place-items: center; width: 16px; height: 16px; transition: transform 160ms var(--ui-mac-ease); }
.ui-mac__glyph { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 1.1; stroke-linecap: round; stroke-linejoin: round; }
.ui-mac__glyph[data-solid] { fill: currentColor; stroke: none; }
.ui-mac__fill { fill: currentColor; stroke: none; }

/* Two icons on top of each other – one blurs away while the other comes in */
.ui-mac__morph { display: grid; }
.ui-mac__layer { grid-area: 1 / 1; display: grid; place-items: center; opacity: 0; transform: scale(0.6); filter: blur(2px); transition: opacity 200ms ease, transform 300ms var(--ui-mac-ease), filter 200ms ease; }
.ui-mac__layer[data-on] { opacity: 1; transform: none; filter: none; }

/* Regenerate spins once per press, and keeps going while busy */
.ui-mac__spin { display: grid; place-items: center; }
.ui-mac__spin[data-spin] { animation: ui-mac-spin 640ms var(--ui-mac-ease); }
.ui-mac__btn[data-busy] { color: var(--ui-mac-ink); }
.ui-mac__btn[data-busy] .ui-mac__spin { animation: ui-mac-spin 900ms linear infinite; }

/* Thumbs: down is the same glyph turned upside down; a vote gives it a little pop */
.ui-mac__btn--down .ui-mac__glyph { transform: scaleY(-1); }
.ui-mac__btn[aria-pressed="true"] .ui-mac__thumb { animation: ui-mac-pop 420ms var(--ui-mac-ease); }

/* Read aloud: four bars in the accent blue that bounce while it plays */
.ui-mac__eq { display: flex; align-items: center; justify-content: center; gap: 2px; width: 16px; height: 16px; color: var(--ui-mac-accent); }
.ui-mac__eq i { display: block; width: 2px; height: 11px; border-radius: 1px; background: currentColor; transform: scaleY(0.3); }
.ui-mac__eq[data-on] i { animation: ui-mac-eq 900ms ease-in-out infinite; }
.ui-mac__eq[data-on] i:nth-child(2) { animation-delay: -300ms; animation-duration: 760ms; }
.ui-mac__eq[data-on] i:nth-child(3) { animation-delay: -520ms; animation-duration: 1000ms; }
.ui-mac__eq[data-on] i:nth-child(4) { animation-delay: -140ms; animation-duration: 820ms; }

/* ----- Tooltips: a small white popover above the button – on hover after a beat, on keyboard focus, and briefly after Copy ----- */
.ui-mac__tip { position: absolute; bottom: calc(100% + 6px); left: 50%; z-index: 3; display: block; width: max-content; padding: 2px 8px; border-radius: 6px; background: var(--aui-overlay, var(--ui-mac-card)); box-shadow: var(--ui-mac-shadow-pop); font-size: 12px; font-weight: 500; line-height: 20px; color: var(--ui-mac-ink); white-space: nowrap; pointer-events: none; opacity: 0; transform: translate(-50%, 3px); transition: opacity 140ms ease, transform 200ms var(--ui-mac-ease); }
.ui-mac__btn:focus-visible + .ui-mac__tip,
.ui-mac__item[data-flash] .ui-mac__tip { opacity: 1; transform: translate(-50%, 0); transition-delay: 0ms; }
@media (hover: hover) {
  .ui-mac__item:hover .ui-mac__tip { opacity: 1; transform: translate(-50%, 0); transition-delay: 380ms; }
}

/* ----- Version switcher: unfolds next to Regenerate once there are two versions ----- */
.ui-mac__regen { display: inline-flex; align-items: center; flex: none; }
.ui-mac__versions { display: grid; grid-template-columns: 0fr; opacity: 0; transition: grid-template-columns 420ms var(--ui-mac-ease), opacity 220ms ease; }
.ui-mac__versions[data-open] { grid-template-columns: 1fr; opacity: 1; transition: grid-template-columns 420ms var(--ui-mac-ease), opacity 320ms ease 100ms; }
.ui-mac__versions-clip { display: flex; align-items: center; min-width: 0; overflow: hidden; padding-right: 2px; }
.ui-mac__step { display: grid; flex: none; place-items: center; width: 20px; height: 28px; border-radius: calc(var(--aui-radius-sm, 5px) + 1px); color: var(--ui-mac-icon); transition: background-color 160ms ease, color 160ms ease, opacity 160ms ease; }
.ui-mac__step[data-dir="prev"] .ui-mac__glyph { transform: scaleX(-1); }
.ui-mac__step:hover:not(:disabled) { background: var(--ui-mac-wash); color: var(--ui-mac-ink); }
.ui-mac__step:disabled { cursor: default; opacity: 0.45; }
.ui-mac__count { display: inline-flex; align-items: center; gap: 2px; padding: 0 2px; font-size: 12px; line-height: 16px; color: var(--aui-placeholder, var(--ui-mac-faint)); white-space: nowrap; font-variant-numeric: tabular-nums; }
.ui-mac__count-now { color: var(--ui-mac-ink); font-weight: 500; }
.ui-mac__count > .ui-mac__swap:last-child { color: var(--ui-mac-muted); }

/* ----- Swapping text ----- */
.ui-mac__swap { display: inline-grid; min-width: 0; }
.ui-mac__swap-item { grid-area: 1 / 1; display: inline-flex; align-items: center; justify-content: center; gap: 4px; min-width: 0; animation: ui-mac-in 300ms ease backwards; }
.ui-mac__swap-item[data-out] { animation: ui-mac-out 220ms ease both; }

/* ----- Feedback row: unfolds below the bar, no card of its own – it sits in the card the bar sits in ----- */
.ui-mac__fold { display: grid; grid-template-rows: 0fr; opacity: 0; transition: grid-template-rows 420ms var(--ui-mac-ease), opacity 220ms ease; }
.ui-mac__fold[data-open] { grid-template-rows: 1fr; opacity: 1; transition: grid-template-rows 420ms var(--ui-mac-ease), opacity 320ms ease 80ms; }
.ui-mac__clip { min-height: 0; overflow: hidden; margin: -3px; padding: 3px; }  /* the 3px keep hairlines and focus rings from being clipped */
.ui-mac__panel { padding: 10px 8px 8px; }
.ui-mac__panel-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 24px; }
.ui-mac__ask { font-size: 13px; font-weight: 500; line-height: 20px; color: var(--ui-mac-strong); }
.ui-mac__close { display: grid; flex: none; place-items: center; width: 24px; height: 24px; margin-right: -4px; border-radius: calc(var(--aui-radius-sm, 5px) + 1px); color: var(--ui-mac-icon); transition: background-color 160ms ease, color 160ms ease; }
.ui-mac__close:hover { background: var(--ui-mac-wash); color: var(--ui-mac-ink); }
.ui-mac__chips { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-top: 8px; }
/* Reasons: the tab-button look – a hairline, gray text; the picked one gets the gray fill */
.ui-mac__chip { max-width: 100%; overflow: hidden; text-overflow: ellipsis; height: 28px; padding: 4px 10px; border-radius: calc(var(--aui-radius-sm, 5px) + 1px); box-shadow: inset 0 0 0 0.5px var(--ui-mac-line); font-size: 13px; font-weight: 500; line-height: 20px; color: var(--ui-mac-text); white-space: nowrap; transition: background-color 140ms ease, color 140ms ease, opacity 200ms ease; }
.ui-mac__chip:hover:not(:disabled) { background: var(--ui-mac-wash); color: var(--ui-mac-ink); }
.ui-mac__chip[aria-pressed="true"], .ui-mac__chip[aria-pressed="true"]:hover:not(:disabled) { background: var(--ui-mac-fill); color: var(--ui-mac-ink); }
.ui-mac__chip:disabled { cursor: default; }
.ui-mac__chip:disabled:not([aria-pressed="true"]) { opacity: 0.45; }
/* Send: the dark chip; once sent a soft green fill */
.ui-mac__send { display: inline-flex; align-items: center; justify-content: center; min-width: 60px; height: 28px; margin-left: auto; padding: 0 10px; border-radius: calc(var(--aui-radius-sm, 5px) + 1px); background: var(--ui-mac-solid); font-size: 13px; font-weight: 500; line-height: 20px; color: var(--ui-mac-on-solid); white-space: nowrap; transition: background-color 220ms ease, color 220ms ease, opacity 200ms ease; }
.ui-mac__send:hover:not(:disabled):not([data-sent]) { background: var(--ui-mac-solid-hover); }
.ui-mac__send:disabled { cursor: default; opacity: 0.3; }
.ui-mac__send[data-sent] { cursor: default; background: var(--ui-mac-ok-bg); color: var(--ui-mac-ok); }
.ui-mac__send .ui-mac__glyph { width: 14px; height: 14px; stroke-width: 1.5; }
.ui-mac__input { display: block; width: 100%; height: 32px; margin-top: 8px; padding: 0 10px; border: 0; border-radius: calc(var(--aui-radius, 7px) - 1px); background: var(--ui-mac-card); box-shadow: var(--ui-mac-shadow); font: inherit; font-size: 13px; line-height: 20px; color: var(--ui-mac-ink); outline: none; }
.ui-mac__input::placeholder { color: var(--aui-placeholder, var(--ui-mac-faint)); }

/* ----- Message text that crossfades between versions (MessageText) ----- */
.ui-mac-text { overflow: hidden; transition: height 360ms var(--ui-mac-ease, var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1))); }
.ui-mac-text__swap { display: grid; }
.ui-mac-text__inner { min-width: 0; overflow-wrap: anywhere; }
.ui-mac-text__swap > .ui-mac__swap-item { display: block; animation: ui-mac-text-in 420ms ease backwards; }
.ui-mac-text__swap > .ui-mac__swap-item[data-out] { animation: ui-mac-out 260ms ease both; }

@keyframes ui-mac-in { from { opacity: 0; filter: blur(2px); } }
@keyframes ui-mac-text-in { from { opacity: 0; filter: blur(3px); } }
@keyframes ui-mac-out { from { opacity: 1; } to { opacity: 0; filter: blur(2px); } }
@keyframes ui-mac-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
@keyframes ui-mac-pop { 0% { transform: scale(1); } 40% { transform: scale(1.22) rotate(-8deg); } 100% { transform: scale(1); } }
@keyframes ui-mac-eq { 0%, 100% { transform: scaleY(0.3); } 50% { transform: scaleY(1); } }

/* Narrow: the feedback row stacks its send button under the reasons */
@container (max-width: 320px) {
  .ui-mac__send { flex-basis: 100%; }
}

@media (pointer: coarse) {
  .ui-mac[data-quiet] .ui-mac__bar { opacity: 1; }
  .ui-mac__btn { width: 36px; height: 36px; }
  .ui-mac__step { width: 28px; height: 36px; }
  .ui-mac__chip, .ui-mac__send { height: 34px; padding-top: 7px; padding-bottom: 7px; }
  .ui-mac__close { width: 32px; height: 32px; }
  .ui-mac__input { height: 38px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-mac *, .ui-mac *::before, .ui-mac *::after, .ui-mac-text, .ui-mac-text * { animation: none !important; transition: none !important; }
  .ui-mac__eq[data-on] i:nth-child(odd) { transform: scaleY(0.8); }
  .ui-mac__eq[data-on] i:nth-child(even) { transform: scaleY(0.5); }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-mac {
  --ui-mac-card: var(--aui-surface, #1c1c1e);
  --ui-mac-strong: var(--aui-ink, #ffffff);
  --ui-mac-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-mac-text: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-mac-muted: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-mac-faint: rgba(255, 255, 255, 0.3);
  --ui-mac-icon: var(--aui-muted, rgba(255, 255, 255, 0.5));
  --ui-mac-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-mac-fill: rgba(255, 255, 255, 0.08);
  --ui-mac-wash: var(--aui-subtle, rgba(255, 255, 255, 0.04));
  --ui-mac-solid: var(--aui-primary, rgba(255, 255, 255, 0.9));
  --ui-mac-solid-hover: rgba(255, 255, 255, 0.8);
  --ui-mac-on-solid: var(--aui-on-primary, #1c1c1e);
  --ui-mac-accent: var(--aui-blue, #4fb0fe);
  --ui-mac-ok: var(--aui-green, #5fc88a);
  --ui-mac-ok-bg: color-mix(in srgb, var(--aui-green, #7dcf9f) 14%, transparent);
  --ui-mac-shadow: var(--aui-shadow-card, 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.4));
  --ui-mac-shadow-pop: var(--aui-shadow-popover, 0 0 0 0.5px rgba(255, 255, 255, 0.12), 0 12px 28px -10px rgba(0, 0, 0, 0.6));
  --ui-mac-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;ge("m",Object.freeze(Object.defineProperty({__proto__:null,MessageActions:Zi,MessageText:Yi},Symbol.toStringTag,{value:"Module"})));const Qi=()=>typeof window<"u"&&window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;function Ie({id:i,children:n,className:m}){const f=t.useRef({id:i,node:n}),[l,v]=t.useState(i),[d,b]=t.useState(null);return l!==i&&(v(i),b(f.current)),f.current={id:i,node:n},t.useEffect(()=>{if(!d)return;const z=window.setTimeout(()=>b(null),300);return()=>window.clearTimeout(z)},[d]),e.jsxs("span",{className:["ui-ma__swap",m].filter(Boolean).join(" "),children:[d&&e.jsx("span",{className:"ui-ma__swap-item","data-out":"","aria-hidden":"true",children:d.node},`out-${d.id}`),e.jsx("span",{className:"ui-ma__swap-item",children:n},i)]})}function Ji({version:i,children:n,className:m}){const f=t.useRef(null),[l,v]=t.useState(void 0);return t.useEffect(()=>{const d=f.current;if(!d||typeof ResizeObserver>"u")return;const b=new ResizeObserver(()=>v(d.offsetHeight));return b.observe(d),()=>b.disconnect()},[]),e.jsxs("div",{className:["ui-ma-text",m].filter(Boolean).join(" "),style:{height:l},children:[e.jsx("style",{href:"ui-message-actions",precedence:"default",children:Ze}),e.jsx("div",{ref:f,className:"ui-ma-text__inner",dir:"auto",children:e.jsx(Ie,{id:String(i),className:"ui-ma-text__swap",children:n})})]})}const ye=({d:i})=>e.jsx("svg",{viewBox:"0 0 24 24",className:"ui-ma__glyph","aria-hidden":"true",children:e.jsx("path",{d:i})}),ke={copy:"M9 9.5A1.5 1.5 0 0 1 10.5 8h8A1.5 1.5 0 0 1 20 9.5v9a1.5 1.5 0 0 1-1.5 1.5h-8A1.5 1.5 0 0 1 9 18.5zM15 8V5.5A1.5 1.5 0 0 0 13.5 4h-8A1.5 1.5 0 0 0 4 5.5v9A1.5 1.5 0 0 0 5.5 16H9",check:"M5.5 12.5l4.2 4.2L18.5 7.8",redo:"M19.5 12a7.5 7.5 0 1 1-2.2-5.3L19.5 9M19.5 4.5V9H15",thumb:"M7.5 10.5v9M7.5 10.5l3.3-6a1.8 1.8 0 0 1 3.3 1.2l-.6 3.8H18a2 2 0 0 1 2 2.3l-1.2 6.4a2 2 0 0 1-2 1.8H5a1 1 0 0 1-1-1v-7.5a1 1 0 0 1 1-1z",speaker:"M11 5.5 6.8 9H4v6h2.8l4.2 3.5zM15.2 9.2a4 4 0 0 1 0 5.6M17.9 6.6a7.8 7.8 0 0 1 0 10.8",prev:"m14.5 7-5 5 5 5",next:"m9.5 7 5 5-5 5",close:"m7.5 7.5 9 9m0-9-9 9"},Oe=["copy","regenerate","feedback","speak"],ea=i=>Array.isArray(i)?[...new Set(i)].filter(n=>Oe.includes(n)):Oe,Fe=(i,n)=>typeof i=="number"&&Number.isFinite(i)?Math.floor(i):n,Ee=i=>i.toLocaleString("en-US"),ia=["Not accurate","Too long","Didn't follow instructions","Other"];function aa({text:i,actions:n=Oe,versions:m,version:f,defaultVersion:l,onVersionChange:v,onCopy:d,onRegenerate:b,regenerating:z=!1,onFeedback:w,reasons:y=ia,onSpeak:R,speaking:C,speakDuration:x,quiet:$=!0,label:S="Message actions",className:T}){const c=t.useId(),h=ea(n),N=t.useRef(null);t.useEffect(()=>{const u=N.current,L=$?u?.closest("[data-ui-message]"):null;if(!u||!L)return;let fe=!1;const pe=()=>u.toggleAttribute("data-hot",fe||L.contains(document.activeElement)),o=()=>(fe=!0,pe()),a=()=>(fe=!1,pe()),s=()=>requestAnimationFrame(pe);return L.addEventListener("pointerenter",o),L.addEventListener("pointerleave",a),L.addEventListener("focusin",s),L.addEventListener("focusout",s),()=>{L.removeEventListener("pointerenter",o),L.removeEventListener("pointerleave",a),L.removeEventListener("focusin",s),L.removeEventListener("focusout",s),u.removeAttribute("data-hot")}},[$]);const g=Math.max(1,Fe(typeof m=="number"?m:Array.isArray(m)?m.length:1,1)),[E,I]=t.useState(()=>Math.min(g-1,Math.max(0,Fe(l,g-1)))),[j,O]=t.useState(g),[Y,q]=t.useState(null),[X,A]=t.useState(!1),[P,Q]=t.useState(null),[ie,p]=t.useState(""),[r,_]=t.useState(!1);j!==g&&(g>j&&(I(g-1),q(null),A(!1)),O(g));const M=Math.min(g-1,Math.max(0,Fe(f,E))),K=u=>{const L=Math.min(g-1,Math.max(0,u));L!==M&&(f===void 0&&I(L),v?.(L),H(`Version ${Ee(L+1)} of ${Ee(g)}`))},[F,J]=t.useState(""),H=u=>J(L=>L===u?`${u} `:u),[D,se]=t.useState(0);t.useEffect(()=>{if(!D)return;const u=window.setTimeout(()=>se(0),1600);return()=>window.clearTimeout(u)},[D]);const V=()=>{try{i!==void 0&&navigator.clipboard?.writeText(i).catch(()=>{})}catch{}d?.(i),se(Date.now()),H("Copied")},[G,le]=t.useState(0),be=()=>{le(u=>u+1),b?.(),H("Regenerating")},te=()=>{if(Y==="up"){q(null),w?.(null);return}q("up"),A(!1),w?.("up"),H("Marked as good response")},xe=()=>{if(Y==="down"){q(null),A(!1),w?.(null);return}q("down"),A(!0),_(!1),Q(null),p(""),w?.("down"),H("Marked as bad response. Tell us what went wrong below")},me=()=>{!P||r||(w?.("down",P==="Other"?ie.trim()||"Other":P),_(!0),H("Thanks for the feedback"))};t.useEffect(()=>{if(!r)return;const u=window.setTimeout(()=>A(!1),Qi()?1200:1500);return()=>window.clearTimeout(u)},[r]);const he=t.useRef(null),W=()=>{A(!1),he.current?.focus()},[ne,ae]=t.useState(!1),U=C??ne,de=i?i.trim().split(/\s+/).length:0,ve=typeof x=="number"&&x>0?x:Math.max(2600,de*380);t.useEffect(()=>{if(C!==void 0||!ne)return;const u=window.setTimeout(()=>{ae(!1),R?.(!1),H("Finished reading")},ve);return()=>window.clearTimeout(u)},[ne,C,ve]);const Z=()=>{const u=!U;C===void 0&&ae(u),R?.(u),H(u?"Reading aloud":"Stopped reading")},_e=!!D||X||U||z,re=u=>e.jsxs("span",{className:"ui-ma__item","data-flash":u.flash?"":void 0,children:[e.jsx("button",{ref:u.refEl,type:"button",className:`ui-ma__btn ui-ma__btn--${u.key}`,"aria-label":u.labelText,"aria-pressed":u.pressed,"aria-expanded":u.expanded,"aria-controls":u.controls,onClick:u.onClick,...u.extra,children:u.children}),e.jsx("span",{className:"ui-ma__tip","aria-hidden":"true",children:e.jsx(Ie,{id:u.tip,children:u.tip})})]},u.key),oe=h.map(u=>u==="copy"?re({key:"copy",tip:D?"Copied":"Copy",labelText:D?"Copied":"Copy message",onClick:V,flash:!!D,extra:{"data-done":D?"":void 0},children:e.jsxs("span",{className:"ui-ma__icon ui-ma__morph",children:[e.jsx("span",{className:"ui-ma__layer","data-on":D?void 0:"",children:e.jsx(ye,{d:ke.copy})}),e.jsx("span",{className:"ui-ma__layer ui-ma__layer--check","data-on":D?"":void 0,children:e.jsx(ye,{d:ke.check})})]})}):u==="regenerate"?e.jsxs("span",{className:"ui-ma__regen",children:[re({key:"regenerate",tip:z?"Writing…":"Regenerate",labelText:"Regenerate response",onClick:be,extra:{"data-busy":z?"":void 0},children:e.jsx("span",{className:"ui-ma__icon",children:e.jsx("span",{className:"ui-ma__spin","data-spin":G?"":void 0,children:e.jsx(ye,{d:ke.redo})},G)})}),e.jsx("span",{className:"ui-ma__versions","data-open":g>1?"":void 0,inert:g<2,children:e.jsxs("span",{className:"ui-ma__versions-clip",role:"group","aria-label":"Versions",children:[e.jsx("button",{type:"button",className:"ui-ma__step","data-dir":"prev","aria-label":"Previous version",disabled:M===0,onClick:()=>K(M-1),children:e.jsx(ye,{d:ke.prev})}),e.jsxs("span",{className:"ui-ma__count","aria-label":`Version ${Ee(M+1)} of ${Ee(g)}`,children:[e.jsx(Ie,{id:String(M),className:"ui-ma__count-now",children:Ee(M+1)}),e.jsx("span",{"aria-hidden":"true",children:"/"}),e.jsx(Ie,{id:String(g),children:Ee(g)})]}),e.jsx("button",{type:"button",className:"ui-ma__step","data-dir":"next","aria-label":"Next version",disabled:M>=g-1,onClick:()=>K(M+1),children:e.jsx(ye,{d:ke.next})})]})})]},"regenerate"):u==="feedback"?e.jsxs(t.Fragment,{children:[re({key:"up",tip:Y==="up"?"Thanks!":"Good response",labelText:"Good response",pressed:Y==="up",onClick:te,children:e.jsx("span",{className:"ui-ma__icon ui-ma__thumb",children:e.jsx(ye,{d:ke.thumb})})}),re({key:"down",tip:"Bad response",labelText:"Bad response",pressed:Y==="down",expanded:X,controls:`${c}-feedback`,onClick:xe,refEl:he,children:e.jsx("span",{className:"ui-ma__icon ui-ma__thumb",children:e.jsx(ye,{d:ke.thumb})})})]},"feedback"):re({key:"speak",tip:U?"Stop":"Read aloud",labelText:U?"Stop reading":"Read aloud",pressed:U,onClick:Z,children:e.jsxs("span",{className:"ui-ma__icon ui-ma__morph",children:[e.jsx("span",{className:"ui-ma__layer","data-on":U?void 0:"",children:e.jsx(ye,{d:ke.speaker})}),e.jsxs("span",{className:"ui-ma__layer ui-ma__eq","data-on":U?"":void 0,children:[e.jsx("i",{}),e.jsx("i",{}),e.jsx("i",{}),e.jsx("i",{})]})]})})),ce=u=>{u.key==="Escape"&&(u.stopPropagation(),W())};return e.jsxs("div",{ref:N,className:["ui-ma",T].filter(Boolean).join(" "),"data-quiet":$?"":void 0,"data-active":_e?"":void 0,children:[e.jsx("style",{href:"ui-message-actions",precedence:"default",children:Ze}),e.jsx("div",{className:"ui-ma__bar",role:"group","aria-label":S,children:oe}),h.includes("feedback")&&e.jsx("div",{id:`${c}-feedback`,className:"ui-ma__fold","data-open":X?"":void 0,inert:!X,children:e.jsx("div",{className:"ui-ma__clip",children:e.jsxs("div",{className:"ui-ma__panel",role:"group","aria-labelledby":`${c}-ask`,onKeyDown:ce,children:[e.jsxs("div",{className:"ui-ma__panel-head",children:[e.jsx("span",{id:`${c}-ask`,className:"ui-ma__ask",children:"What went wrong?"}),e.jsx("button",{type:"button",className:"ui-ma__close","aria-label":"Close feedback",onClick:W,children:e.jsx(ye,{d:ke.close})})]}),e.jsxs("div",{className:"ui-ma__chips",children:[(Array.isArray(y)?y:[]).map((u,L)=>e.jsx("button",{type:"button",className:"ui-ma__chip","aria-pressed":P===u,disabled:r,onClick:()=>Q(P===u?null:u),title:u,dir:"auto",children:u},`${u}-${L}`)),e.jsx("button",{type:"button",className:"ui-ma__send","data-sent":r?"":void 0,disabled:!P,"aria-disabled":r||void 0,onClick:me,children:e.jsx(Ie,{id:r?"sent":"send",children:r?e.jsxs(e.Fragment,{children:[e.jsx(ye,{d:ke.check}),"Thanks!"]}):"Send"})})]}),Array.isArray(y)&&y.includes("Other")&&e.jsx("div",{className:"ui-ma__fold","data-open":P==="Other"&&!r?"":void 0,inert:P!=="Other"||r,children:e.jsx("div",{className:"ui-ma__clip",children:e.jsx("input",{className:"ui-ma__input",value:ie,placeholder:"Tell us more (optional)",dir:"auto","aria-label":"What went wrong, in your words",onChange:u=>p(u.target.value),onKeyDown:u=>{u.key==="Enter"&&me()}})})})]})})}),e.jsx("span",{className:"ui-ma__sr","aria-live":"polite",children:F})]})}const Ze=`
.ui-ma {
  --ui-ma-card: var(--aui-surface, #ffffff);
  --ui-ma-line: #ececec;
  --ui-ma-ink: var(--aui-ink, #171717);
  --ui-ma-text: var(--aui-ink, #404040);
  --ui-ma-muted: var(--aui-muted, #8f8f8f);
  --ui-ma-well: var(--aui-subtle, #f4f4f5);
  --ui-ma-hover: var(--aui-subtle, rgba(23, 23, 23, 0.06));
  --ui-ma-accent: var(--aui-blue, #4fb0fe);
  --ui-ma-accent-bg: color-mix(in srgb, var(--aui-blue, #0190fe) 10%, transparent);
  --ui-ma-ok: var(--aui-success, #1e8a4f);
  --ui-ma-ok-bg: color-mix(in srgb, var(--aui-green, #5fc88a) 11%, transparent);
  --ui-ma-tip-bg: #171717;
  --ui-ma-tip-text: #ffffff;
  --ui-ma-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-ma-ease: cubic-bezier(0.32, 0.72, 0.24, 1);
  box-sizing: border-box;
  display: block;
  width: 100%;
  min-width: 0;
  container-type: inline-size;
  font-family: var(--aui-font, "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-ma-text);
  text-align: left;
  -webkit-font-smoothing: antialiased;
}
.ui-ma *, .ui-ma *::before, .ui-ma *::after { box-sizing: border-box; }
:where(.ui-ma) button { margin: 0; padding: 0; border: 0; background: none; font: inherit; color: inherit; text-align: inherit; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.ui-ma button:focus-visible { outline: 2px solid var(--ui-ma-focus); outline-offset: 2px; }
/* Typing in a field: no ring – the caret shows where you are, the edge only firms up a little */
.ui-ma .ui-ma__input:is(:focus, :focus-visible) { outline: none; box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ui-ma-ink) 14%, transparent); }
.ui-ma svg { display: block; flex: none; }
.ui-ma__sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

/* ----- The bar: quiet until the message is hovered, something inside is focused or busy ----- */
/* Wraps to a second row in a very narrow message instead of running out of it */
.ui-ma__bar { display: flex; flex-wrap: wrap; align-items: center; gap: 2px; min-height: 30px; transition: opacity 240ms ease; }
.ui-ma[data-quiet] .ui-ma__bar { opacity: 0.6; }
.ui-ma[data-quiet]:hover .ui-ma__bar,
.ui-ma[data-quiet]:focus-within .ui-ma__bar,
.ui-ma[data-quiet][data-active] .ui-ma__bar,
.ui-ma[data-quiet][data-hot] .ui-ma__bar { opacity: 1; }

.ui-ma__item { position: relative; display: inline-flex; flex: none; }
.ui-ma__btn { display: grid; place-items: center; width: 30px; height: 30px; border-radius: calc(var(--aui-radius-sm, 7px) + 1px); color: var(--ui-ma-muted); transition: background-color 160ms ease, color 160ms ease; }
.ui-ma__btn:hover { background: var(--ui-ma-hover); color: var(--ui-ma-ink); }
.ui-ma__btn:active .ui-ma__icon { transform: scale(0.9); }
.ui-ma__btn[aria-pressed="true"] { color: var(--ui-ma-ink); }
.ui-ma__btn--speak[aria-pressed="true"] { color: var(--ui-ma-accent); background: var(--ui-ma-accent-bg); }
.ui-ma__btn--copy[data-done] { color: var(--ui-ma-ok); }

.ui-ma__icon { position: relative; display: grid; place-items: center; width: 16px; height: 16px; transition: transform 160ms var(--ui-ma-ease); }
.ui-ma__glyph { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; }

/* Two icons on top of each other – one blurs away while the other comes in */
.ui-ma__morph { display: grid; }
.ui-ma__layer { grid-area: 1 / 1; display: grid; place-items: center; opacity: 0; transform: scale(0.6); filter: blur(2px); transition: opacity 200ms ease, transform 300ms var(--ui-ma-ease), filter 200ms ease; }
.ui-ma__layer[data-on] { opacity: 1; transform: none; filter: none; }
.ui-ma__layer--check .ui-ma__glyph { stroke-width: 2; stroke-dasharray: 22; stroke-dashoffset: 22; }
.ui-ma__layer--check[data-on] .ui-ma__glyph { stroke-dashoffset: 0; transition: stroke-dashoffset 340ms var(--ui-ma-ease) 60ms; }

/* Regenerate spins once per press, and keeps going while busy */
.ui-ma__spin { display: grid; place-items: center; }
.ui-ma__spin[data-spin] { animation: ui-ma-spin 640ms var(--ui-ma-ease); }
.ui-ma__btn[data-busy] { color: var(--ui-ma-ink); }
.ui-ma__btn[data-busy] .ui-ma__spin { animation: ui-ma-spin 900ms linear infinite; }

/* Thumbs: down is the same glyph turned around; a vote fills it with a little pop */
.ui-ma__btn--down .ui-ma__glyph { transform: rotate(180deg); }
.ui-ma__thumb .ui-ma__glyph { transition: fill 200ms ease; }
.ui-ma__btn[aria-pressed="true"] .ui-ma__thumb { animation: ui-ma-pop 420ms var(--ui-ma-ease); }
.ui-ma__btn[aria-pressed="true"] .ui-ma__thumb .ui-ma__glyph { fill: currentColor; }

/* Read aloud: four bars that bounce while it plays */
.ui-ma__eq { display: flex; align-items: center; justify-content: center; gap: 2px; width: 16px; height: 16px; }
.ui-ma__eq i { display: block; width: 2px; height: 12px; border-radius: 1px; background: currentColor; transform: scaleY(0.3); }
.ui-ma__eq[data-on] i { animation: ui-ma-eq 900ms ease-in-out infinite; }
.ui-ma__eq[data-on] i:nth-child(2) { animation-delay: -300ms; animation-duration: 760ms; }
.ui-ma__eq[data-on] i:nth-child(3) { animation-delay: -520ms; animation-duration: 1000ms; }
.ui-ma__eq[data-on] i:nth-child(4) { animation-delay: -140ms; animation-duration: 820ms; }

/* ----- Tooltips: above the button, on hover after a beat, on keyboard focus, and briefly after Copy ----- */
.ui-ma__tip { position: absolute; bottom: calc(100% + 6px); left: 50%; z-index: 3; display: block; width: max-content; padding: 3px 7px; border-radius: 6px; background: var(--ui-ma-tip-bg); font-size: 11.5px; font-weight: 500; line-height: 16px; color: var(--ui-ma-tip-text); white-space: nowrap; pointer-events: none; opacity: 0; transform: translate(-50%, 3px); transition: opacity 140ms ease, transform 200ms var(--ui-ma-ease); }
.ui-ma__btn:focus-visible + .ui-ma__tip,
.ui-ma__item[data-flash] .ui-ma__tip { opacity: 1; transform: translate(-50%, 0); transition-delay: 0ms; }
@media (hover: hover) {
  .ui-ma__item:hover .ui-ma__tip { opacity: 1; transform: translate(-50%, 0); transition-delay: 380ms; }
}

/* ----- Version switcher: unfolds next to Regenerate once there are two versions ----- */
.ui-ma__regen { display: inline-flex; align-items: center; flex: none; }
.ui-ma__versions { display: grid; grid-template-columns: 0fr; opacity: 0; transition: grid-template-columns 420ms var(--ui-ma-ease), opacity 220ms ease; }
.ui-ma__versions[data-open] { grid-template-columns: 1fr; opacity: 1; transition: grid-template-columns 420ms var(--ui-ma-ease), opacity 320ms ease 100ms; }
.ui-ma__versions-clip { display: flex; align-items: center; min-width: 0; overflow: hidden; padding-right: 2px; }
.ui-ma__step { display: grid; flex: none; place-items: center; width: 20px; height: 30px; border-radius: var(--aui-radius-sm, 7px); color: var(--ui-ma-muted); transition: background-color 160ms ease, color 160ms ease, opacity 160ms ease; }
.ui-ma__step .ui-ma__glyph { width: 14px; height: 14px; }
.ui-ma__step:hover:not(:disabled) { background: var(--ui-ma-hover); color: var(--ui-ma-ink); }
.ui-ma__step:disabled { cursor: default; opacity: 0.4; }
.ui-ma__count { display: inline-flex; align-items: center; gap: 2px; padding: 0 1px; font-size: 12px; color: var(--ui-ma-muted); white-space: nowrap; font-variant-numeric: tabular-nums; }
.ui-ma__count-now { color: var(--ui-ma-ink); font-weight: 500; }

/* ----- Swapping text ----- */
.ui-ma__swap { display: inline-grid; min-width: 0; }
.ui-ma__swap-item { grid-area: 1 / 1; display: inline-flex; align-items: center; justify-content: center; gap: 4px; min-width: 0; animation: ui-ma-in 300ms ease backwards; }
.ui-ma__swap-item[data-out] { animation: ui-ma-out 220ms ease both; }

/* ----- Feedback row: unfolds below the bar ----- */
.ui-ma__fold { display: grid; grid-template-rows: 0fr; opacity: 0; transition: grid-template-rows 420ms var(--ui-ma-ease), opacity 220ms ease; }
.ui-ma__fold[data-open] { grid-template-rows: 1fr; opacity: 1; transition: grid-template-rows 420ms var(--ui-ma-ease), opacity 320ms ease 80ms; }
.ui-ma__clip { min-height: 0; overflow: hidden; margin: -1px; padding: 1px; }  /* the 1px keeps the card's hairline from being clipped */
.ui-ma__panel { max-width: 440px; margin: 6px 0 0; padding: 12px 14px 14px; border-radius: var(--aui-radius-lg, 16px); background: var(--ui-ma-card); box-shadow: var(--aui-shadow-card, 0 0 0 1px var(--aui-border, var(--ui-ma-line)), 0 1px 2px rgba(0, 0, 0, 0.04)); }
.ui-ma__panel-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 24px; }
.ui-ma__ask { font-size: 12.5px; font-weight: 500; color: var(--ui-ma-ink); }
.ui-ma__close { display: grid; flex: none; place-items: center; width: 24px; height: 24px; margin-right: -4px; border-radius: var(--aui-radius-sm, 7px); color: var(--ui-ma-muted); transition: background-color 160ms ease, color 160ms ease; }
.ui-ma__close .ui-ma__glyph { width: 14px; height: 14px; }
.ui-ma__close:hover { background: var(--ui-ma-hover); color: var(--ui-ma-ink); }
.ui-ma__chips { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin-top: 6px; }
.ui-ma__chip { max-width: 100%; overflow: hidden; text-overflow: ellipsis; height: 26px; padding: 0 9px; border-radius: calc(var(--aui-radius-sm, 7px) + 1px); background: var(--ui-ma-well); font-size: 12px; color: var(--ui-ma-text); white-space: nowrap; transition: background-color 160ms ease, color 160ms ease, box-shadow 160ms ease, opacity 200ms ease; }
.ui-ma__chip:hover:not(:disabled) { background: var(--ui-ma-line); color: var(--ui-ma-ink); }
.ui-ma__chip[aria-pressed="true"], .ui-ma__chip[aria-pressed="true"]:hover:not(:disabled) { background: var(--ui-ma-accent-bg); color: var(--ui-ma-accent); }
.ui-ma__chip:disabled { cursor: default; }
.ui-ma__chip:disabled:not([aria-pressed="true"]) { opacity: 0.45; }
.ui-ma__send { display: inline-flex; align-items: center; justify-content: center; min-width: 58px; height: 26px; margin-left: auto; padding: 0 11px; border-radius: calc(var(--aui-radius-sm, 7px) + 1px); background: var(--aui-primary, var(--ui-ma-ink)); font-size: 12px; font-weight: 500; color: var(--aui-on-primary, var(--ui-ma-card)); white-space: nowrap; transition: background-color 220ms ease, color 220ms ease, opacity 200ms ease; }
.ui-ma__send:disabled { cursor: default; opacity: 0.32; }
.ui-ma__send[data-sent] { cursor: default; background: var(--ui-ma-ok-bg); color: var(--ui-ma-ok); }
.ui-ma__send .ui-ma__glyph { width: 13px; height: 13px; stroke-width: 2.2; }
.ui-ma__input { display: block; width: 100%; height: 30px; margin-top: 8px; padding: 0 10px; border: 0; border-radius: calc(var(--aui-radius, 10px) - 2px); background: var(--ui-ma-well); font: inherit; font-size: 12.5px; color: var(--ui-ma-ink); outline: none; }
.ui-ma__input::placeholder { color: var(--aui-placeholder, var(--ui-ma-muted)); }

/* ----- Message text that crossfades between versions (MessageText) ----- */
.ui-ma-text { overflow: hidden; transition: height 360ms var(--ui-ma-ease, cubic-bezier(0.32, 0.72, 0.24, 1)); }
.ui-ma-text__swap { display: grid; }
.ui-ma-text__inner { min-width: 0; overflow-wrap: anywhere; }
.ui-ma-text__swap > .ui-ma__swap-item { display: block; animation: ui-ma-text-in 420ms ease backwards; }
.ui-ma-text__swap > .ui-ma__swap-item[data-out] { animation: ui-ma-out 260ms ease both; }

@keyframes ui-ma-in { from { opacity: 0; filter: blur(2px); } }
@keyframes ui-ma-text-in { from { opacity: 0; filter: blur(3px); } }
@keyframes ui-ma-out { from { opacity: 1; } to { opacity: 0; filter: blur(2px); } }
@keyframes ui-ma-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
@keyframes ui-ma-pop { 0% { transform: scale(1); } 40% { transform: scale(1.28) rotate(-8deg); } 100% { transform: scale(1); } }
@keyframes ui-ma-eq { 0%, 100% { transform: scaleY(0.3); } 50% { transform: scaleY(1); } }

/* Narrow: the feedback row stacks its send button under the chips */
@container (max-width: 320px) {
  .ui-ma__send { flex-basis: 100%; }
}

@media (pointer: coarse) {
  .ui-ma[data-quiet] .ui-ma__bar { opacity: 1; }
  .ui-ma__btn { width: 38px; height: 38px; border-radius: calc(var(--aui-radius-sm, 7px) + 3px); }
  .ui-ma__step { width: 28px; height: 38px; }
  .ui-ma__chip, .ui-ma__send { height: 34px; }
  .ui-ma__close { width: 32px; height: 32px; }
  .ui-ma__input { height: 38px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-ma *, .ui-ma *::before, .ui-ma *::after, .ui-ma-text, .ui-ma-text * { animation: none !important; transition: none !important; }
  .ui-ma__eq[data-on] i:nth-child(odd) { transform: scaleY(0.8); }
  .ui-ma__eq[data-on] i:nth-child(even) { transform: scaleY(0.5); }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-ma {
  --ui-ma-card: var(--aui-surface, #19191b);
  --ui-ma-line: #2a2a2e;
  --ui-ma-ink: var(--aui-ink, #ededed);
  --ui-ma-text: var(--aui-ink, #c8c8cc);
  --ui-ma-muted: var(--aui-muted, #8b8b92);
  --ui-ma-well: var(--aui-subtle, #222225);
  --ui-ma-hover: var(--aui-subtle, rgba(255, 255, 255, 0.07));
  --ui-ma-accent: #90cdfe;
  --ui-ma-accent-bg: color-mix(in srgb, var(--aui-blue, #4fb0fe) 16%, transparent);
  --ui-ma-ok: var(--aui-success, #7dcf9f);
  --ui-ma-ok-bg: color-mix(in srgb, var(--aui-green, #7dcf9f) 12%, transparent);
  --ui-ma-tip-bg: #ededed;
  --ui-ma-tip-text: #171717;
  --ui-ma-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;ge("d",Object.freeze(Object.defineProperty({__proto__:null,MessageActions:aa,MessageText:Ji},Symbol.toStringTag,{value:"Module"})));const Qe=12;function ta({notices:i,onDismiss:n,className:m}){const[f,l]=t.useState(i),[v,d]=t.useState(new Set),b=t.useRef(new Set),[z,w]=t.useState(i);i!==z&&(w(i),l(i.filter(c=>!b.current.has(c.id))));const[y,R]=t.useState({}),C=t.useRef(new Map),x=f.filter(c=>!v.has(c.id)),$=Math.min(x.length-1,2);t.useLayoutEffect(()=>{const c=()=>{const N={};C.current.forEach((g,E)=>N[E]=g.scrollHeight+g.offsetHeight-g.clientHeight),R(N)};c();const h=new ResizeObserver(c);return C.current.forEach(N=>h.observe(N)),()=>h.disconnect()},[f]);const S=c=>{d(h=>new Set(h).add(c.id)),n?.(c),window.setTimeout(()=>{b.current.add(c.id),l(h=>h.filter(N=>N.id!==c.id)),d(h=>{const N=new Set(h);return N.delete(c.id),N})},320)},T=x[0]?y[x[0].id]??0:0;return e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-notification-stack-clean",precedence:"default",children:sa}),e.jsx("section",{className:["ui-nsc",m].filter(Boolean).join(" "),"aria-label":"Notifications",style:{height:x.length?T+$*Qe:0},children:f.map(c=>{const h=x.findIndex(O=>O.id===c.id),N=h===-1,g=Math.max(0,h);if(!N&&g>3)return null;const E=!N&&g>0,I=N||g===0?0:T-Math.min(y[c.id]??T,T)+Math.min(g,2)*Qe,j=N?1:1-Math.min(g,2)*.05;return e.jsxs("article",{ref:O=>{O?C.current.set(c.id,O):C.current.delete(c.id)},className:"ui-nsc__card","data-depth":N?void 0:g,"data-leaving":N||void 0,"aria-labelledby":`${c.id}-title`,"aria-hidden":E||void 0,inert:E||N,style:{zIndex:N?10:10-g,transform:N?void 0:`translateY(${I}px) scale(${j})`,opacity:g>2?0:void 0,maxHeight:E&&T?T:void 0},children:[e.jsx(na,{kind:c.pattern??"orbit"}),e.jsxs("div",{className:"ui-nsc__body",children:[e.jsxs("div",{className:"ui-nsc__top",children:[c.badge?e.jsx("span",{className:"ui-nsc__badge",dir:"auto",title:c.badge,children:c.badge}):e.jsx("span",{}),e.jsx("button",{type:"button",className:"ui-nsc__close","aria-label":`Dismiss ${c.title}`,onClick:O=>{O.stopPropagation(),S(c)},children:e.jsx(ra,{})})]}),e.jsx("h3",{id:`${c.id}-title`,className:"ui-nsc__title",dir:"auto",children:c.title}),e.jsx("p",{className:"ui-nsc__text",dir:"auto",children:c.text}),c.action&&(c.action.href?e.jsxs("a",{className:"ui-nsc__btn",dir:"auto",href:c.action.href,onClick:c.action.onClick,...c.action.external?{target:"_blank",rel:"noreferrer"}:{},children:[c.action.label,c.action.external&&e.jsx(oa,{})]}):e.jsx("button",{type:"button",className:"ui-nsc__btn",dir:"auto",onClick:c.action.onClick,children:c.action.label}))]})]},c.id)})})]})}function na({kind:i}){return e.jsxs("svg",{className:"ui-nsc__pattern",viewBox:"0 0 220 160",fill:"none","aria-hidden":"true",children:[i==="orbit"&&e.jsxs(e.Fragment,{children:[e.jsx("circle",{cx:"190",cy:"10",r:"46"}),e.jsx("circle",{cx:"190",cy:"10",r:"86"}),e.jsx("circle",{cx:"190",cy:"10",r:"128"}),e.jsx("path",{d:"M60 160 220 0M0 58h220M150 0v160"}),e.jsx("circle",{cx:"150",cy:"58",r:"3.5",className:"ui-nsc__dot"})]}),i==="grid"&&e.jsxs(e.Fragment,{children:[[30,60,90,120,150,180,210].map(n=>e.jsx("path",{d:`M${n} 0v160`},`x${n}`)),[20,50,80,110,140].map(n=>e.jsx("path",{d:`M0 ${n}h220`},`y${n}`)),e.jsx("rect",{x:"150",y:"50",width:"30",height:"30",className:"ui-nsc__fill"}),e.jsx("circle",{cx:"180",cy:"50",r:"3.5",className:"ui-nsc__dot"})]}),i==="rays"&&e.jsxs(e.Fragment,{children:[[0,1,2,3,4,5,6,7].map(n=>e.jsx("path",{d:`M210 6 L${210-Math.cos(n*Math.PI/16)*230} ${6+Math.sin(n*Math.PI/16)*230}`},n)),e.jsx("path",{d:"M120 6a90 90 0 0 0 90 90"}),e.jsx("circle",{cx:"146",cy:"70",r:"3.5",className:"ui-nsc__dot"})]})]})}const ra=()=>e.jsx("svg",{viewBox:"0 0 16 16",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.1",strokeLinecap:"round","aria-hidden":"true",children:e.jsx("path",{d:"m4 4 8 8M12 4l-8 8"})}),oa=()=>e.jsx("svg",{viewBox:"0 0 16 16",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.1",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:e.jsx("path",{d:"M5 11 11 5M6 5h5v5"})}),sa=`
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
`;ge("n",Object.freeze(Object.defineProperty({__proto__:null,NotificationStack:ta},Symbol.toStringTag,{value:"Module"})));const Je=12;function ca({notices:i,onDismiss:n,className:m}){const[f,l]=t.useState(i),[v,d]=t.useState(new Set),b=t.useRef(new Set),[z,w]=t.useState(i);i!==z&&(w(i),l(i.filter(c=>!b.current.has(c.id))));const[y,R]=t.useState({}),C=t.useRef(new Map),x=f.filter(c=>!v.has(c.id)),$=Math.min(x.length-1,2);t.useLayoutEffect(()=>{const c=()=>{const N={};C.current.forEach((g,E)=>N[E]=g.scrollHeight+g.offsetHeight-g.clientHeight),R(N)};c();const h=new ResizeObserver(c);return C.current.forEach(N=>h.observe(N)),()=>h.disconnect()},[f]);const S=c=>{d(h=>new Set(h).add(c.id)),n?.(c),window.setTimeout(()=>{b.current.add(c.id),l(h=>h.filter(N=>N.id!==c.id)),d(h=>{const N=new Set(h);return N.delete(c.id),N})},320)},T=x[0]?y[x[0].id]??0:0;return e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-notification-stack",precedence:"default",children:pa}),e.jsx("section",{className:["ui-ns",m].filter(Boolean).join(" "),"aria-label":"Notifications",style:{height:x.length?T+$*Je:0},children:f.map(c=>{const h=x.findIndex(O=>O.id===c.id),N=h===-1,g=Math.max(0,h);if(!N&&g>3)return null;const E=!N&&g>0,I=N||g===0?0:T-Math.min(y[c.id]??T,T)+Math.min(g,2)*Je,j=N?1:1-Math.min(g,2)*.05;return e.jsxs("article",{ref:O=>{O?C.current.set(c.id,O):C.current.delete(c.id)},className:"ui-ns__card","data-depth":N?void 0:g,"data-leaving":N||void 0,"aria-labelledby":`${c.id}-title`,"aria-hidden":E||void 0,inert:E||N,style:{zIndex:N?10:10-g,transform:N?void 0:`translateY(${I}px) scale(${j})`,opacity:g>2?0:void 0,maxHeight:E&&T?T:void 0},children:[e.jsx(ua,{kind:c.pattern??"orbit"}),e.jsxs("div",{className:"ui-ns__body",children:[e.jsxs("div",{className:"ui-ns__top",children:[c.badge?e.jsx("span",{className:"ui-ns__badge",dir:"auto",title:c.badge,children:c.badge}):e.jsx("span",{}),e.jsx("button",{type:"button",className:"ui-ns__close","aria-label":`Dismiss ${c.title}`,onClick:O=>{O.stopPropagation(),S(c)},children:e.jsx(la,{})})]}),e.jsx("h3",{id:`${c.id}-title`,className:"ui-ns__title",dir:"auto",children:c.title}),e.jsx("p",{className:"ui-ns__text",dir:"auto",children:c.text}),c.action&&(c.action.href?e.jsxs("a",{className:"ui-ns__btn",dir:"auto",href:c.action.href,onClick:c.action.onClick,...c.action.external?{target:"_blank",rel:"noreferrer"}:{},children:[c.action.label,c.action.external&&e.jsx(da,{})]}):e.jsx("button",{type:"button",className:"ui-ns__btn",dir:"auto",onClick:c.action.onClick,children:c.action.label}))]})]},c.id)})})]})}function ua({kind:i}){return e.jsxs("svg",{className:"ui-ns__pattern",viewBox:"0 0 220 160",fill:"none","aria-hidden":"true",children:[i==="orbit"&&e.jsxs(e.Fragment,{children:[e.jsx("circle",{cx:"190",cy:"10",r:"46"}),e.jsx("circle",{cx:"190",cy:"10",r:"86"}),e.jsx("circle",{cx:"190",cy:"10",r:"128"}),e.jsx("path",{d:"M60 160 220 0M0 58h220M150 0v160"}),e.jsx("circle",{cx:"150",cy:"58",r:"3.5",className:"ui-ns__dot"})]}),i==="grid"&&e.jsxs(e.Fragment,{children:[[30,60,90,120,150,180,210].map(n=>e.jsx("path",{d:`M${n} 0v160`},`x${n}`)),[20,50,80,110,140].map(n=>e.jsx("path",{d:`M0 ${n}h220`},`y${n}`)),e.jsx("rect",{x:"150",y:"50",width:"30",height:"30",className:"ui-ns__fill"}),e.jsx("circle",{cx:"180",cy:"50",r:"3.5",className:"ui-ns__dot"})]}),i==="rays"&&e.jsxs(e.Fragment,{children:[[0,1,2,3,4,5,6,7].map(n=>e.jsx("path",{d:`M210 6 L${210-Math.cos(n*Math.PI/16)*230} ${6+Math.sin(n*Math.PI/16)*230}`},n)),e.jsx("path",{d:"M120 6a90 90 0 0 0 90 90"}),e.jsx("circle",{cx:"146",cy:"70",r:"3.5",className:"ui-ns__dot"})]})]})}const la=()=>e.jsx("svg",{viewBox:"0 0 16 16",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.4",strokeLinecap:"round","aria-hidden":"true",children:e.jsx("path",{d:"m4 4 8 8M12 4l-8 8"})}),da=()=>e.jsx("svg",{viewBox:"0 0 16 16",width:"14",height:"14",fill:"none",stroke:"currentColor",strokeWidth:"1.4",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:e.jsx("path",{d:"M5 11 11 5M6 5h5v5"})}),pa=`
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
`;ge("e",Object.freeze(Object.defineProperty({__proto__:null,NotificationStack:ca},Symbol.toStringTag,{value:"Module"})));function ma({value:i,defaultValue:n=null,onValueChange:m,min:f,max:l,step:v=1,largeStep:d,unit:b,prefix:z,locale:w,formatOptions:y,label:R,hint:C,error:x,optional:$=!1,size:S="md",className:T,inputClassName:c,id:h,name:N,form:g,disabled:E,readOnly:I,placeholder:j,onKeyDown:O,onBlur:Y,ref:q,"aria-describedby":X,...A}){const P=t.useId(),Q=h??`${P}-input`,ie=`${P}-message`,p=t.useRef(null),[r,_]=t.useState(n),M=i!==void 0,K=M?i:r,F=K!=null&&Number.isFinite(K)?K:null,[J,H]=t.useState(null),D=v>0&&Number.isFinite(v)?v:1,se=d&&d>0?d:D*10,V=f??-1/0,G=l??1/0,le=t.useMemo(()=>{try{return new Intl.NumberFormat(w,y)}catch{return new Intl.NumberFormat(void 0,y)}},[w,y]),be=y?.style==="percent",te=t.useMemo(()=>ga(le),[le]),xe=J??(F===null?"":le.format(F)),me=!!x||A["aria-invalid"]===!0||A["aria-invalid"]==="true",he=Ae(x)?x:Ae(C)?C:null,W=ha.includes(S)?S:"md",ne=R==null&&!A["aria-label"]&&!A["aria-labelledby"]&&typeof j=="string"?j:void 0,ae=a=>Math.min(G,Math.max(V,a)),U=a=>{M||_(a),a!==F&&m?.(a)},de=a=>{let s=a.replace(/[\s  ]/g,"");if(s==="")return null;te.group&&(s=s.split(te.group).join("")),te.decimal!=="."&&(s=s.split(te.decimal).join("."));const k=/^[-−]|[-−]$|^\(.*\)$/.test(s);if(s=s.replace(/[^\d.]/g,""),s===""||s==="."||(s.match(/\./g)?.length??0)>1)return NaN;const B=Number(s)*(k?-1:1);return be?B/100:B},ve=()=>{if(J===null)return;const a=de(J);if(H(null),a===null)return U(null);Number.isFinite(a)&&U(ae(He(a,D)))},Z=(a,s=D)=>{if(E||I)return;const k=J!==null?de(J):F,B=k!==null&&Number.isFinite(k)?k:null,ee=Number.isFinite(V)?V:0;let ue;if(B===null)ue=ae(Number.isFinite(V)?V:0);else if(s!==D)ue=ae(He(ee+Math.round((B+a*s-ee)/D)*D,D));else{const we=(B-ee)/s,Te=a>0?Math.floor(we+1e-9)+1:Math.ceil(we-1e-9)-1;ue=ae(He(ee+Te*s,s))}if(H(null),ue===B){J!==null&&U(ue);return}U(ue),qe(p.current,a)},_e=F!==null&&F<=V,re=F!==null&&F>=G,oe=t.useRef(null),ce=()=>{oe.current&&window.clearTimeout(oe.current.timer),oe.current=null},u=t.useRef(Z);u.current=Z;const L=a=>{ce(),u.current(a);const s=k=>{oe.current={dir:a,timer:window.setTimeout(()=>{u.current(a),s(k>=400?120:Math.max(40,k*.9))},k)}};s(400)};t.useEffect(()=>ce,[]),t.useEffect(()=>{oe.current&&(oe.current.dir>0&&re||oe.current.dir<0&&_e)&&ce()},[re,_e]);const fe=typeof b=="string"?b:"",pe=F===null?void 0:`${typeof z=="string"?z:""}${le.format(F)}${fe?` ${fe}`:""}`,o=a=>{const s=E||I||(a>0?re:_e);return e.jsx("button",{type:"button",className:"ui-nmic__step",tabIndex:-1,"aria-label":a>0?"Increase":"Decrease","aria-controls":Q,"aria-disabled":s||void 0,disabled:E,onPointerDown:k=>{k.button===0&&(k.preventDefault(),s||L(a))},onPointerUp:ce,onPointerLeave:ce,onPointerCancel:ce,onContextMenu:k=>k.preventDefault(),onClick:k=>{k.detail===0&&!s&&Z(a)},children:a>0?e.jsx(xa,{}):e.jsx(ba,{})})};return e.jsxs("div",{className:["ui-nmic",T].filter(Boolean).join(" "),"data-size":W,"data-invalid":me||void 0,"data-disabled":E||void 0,"data-readonly":I||void 0,children:[e.jsx("style",{href:"ui-number-input-clean",precedence:"default",children:va}),R!=null&&e.jsxs("div",{className:"ui-nmic__head",children:[e.jsx("label",{className:"ui-nmic__label",htmlFor:Q,children:R}),$&&e.jsx("span",{className:"ui-nmic__optional",children:"Optional"})]}),e.jsxs("div",{className:"ui-nmic__box",onPointerDown:a=>{a.target===p.current||a.target.closest("button")||(a.preventDefault(),p.current?.focus())},children:[z!=null&&e.jsx("span",{className:"ui-nmic__affix","data-side":"start",children:z}),e.jsx("input",{...A,ref:a=>{p.current=a,typeof q=="function"?q(a):q&&(q.current=a)},id:Q,className:["ui-nmic__input",c].filter(Boolean).join(" "),type:"text",inputMode:V<0?"text":!Number.isInteger(D)||te.decimals||be?"decimal":"numeric",role:"spinbutton",autoComplete:"off",autoCorrect:"off",spellCheck:!1,value:xe,placeholder:j,disabled:E,readOnly:I,form:g,"aria-label":A["aria-label"]??ne,"aria-valuenow":F??void 0,"aria-valuemin":Number.isFinite(V)?V:void 0,"aria-valuemax":Number.isFinite(G)?G:void 0,"aria-valuetext":pe,"aria-invalid":me||void 0,"aria-describedby":[X,he?ie:null].filter(Boolean).join(" ")||void 0,style:{width:`calc(${Math.max(2,(xe||j||"").length)}ch + 2px)`,...A.style},onChange:a=>H(a.target.value.replace(fa,"")),onBlur:a=>{ve(),Y?.(a)},onKeyDown:a=>{if(O?.(a),a.defaultPrevented||a.nativeEvent.isComposing)return;const s={ArrowUp:()=>Z(1),ArrowDown:()=>Z(-1),PageUp:()=>Z(1,se),PageDown:()=>Z(-1,se),Enter:()=>ve(),Escape:()=>H(null)};Number.isFinite(V)&&(s.Home=()=>(H(null),U(V),qe(p.current,-1))),Number.isFinite(G)&&(s.End=()=>(H(null),U(G),qe(p.current,1)));const k=s[a.key];!k||I||a.key==="Escape"&&J===null||(a.key!=="Enter"&&a.preventDefault(),k())}}),b!=null&&e.jsx("span",{className:"ui-nmic__affix","data-side":"end",children:b}),e.jsxs("span",{className:"ui-nmic__steps",children:[o(-1),o(1)]})]}),N&&e.jsx("input",{type:"hidden",name:N,form:g,value:F??"",disabled:E}),he&&e.jsx("p",{className:"ui-nmic__message",id:ie,dir:"auto","aria-live":Ae(x)?"polite":void 0,children:he},Ae(x)?"error":"hint")]})}const ha=["sm","md","lg"],fa=/[^\d.,'’\s  \-−%]/g,Ae=i=>i!=null&&typeof i!="boolean"&&i!=="";function ga(i){const n=i.formatToParts(-12345.6789);return{group:n.find(m=>m.type==="group")?.value??"",decimal:n.find(m=>m.type==="decimal")?.value??".",decimals:(i.resolvedOptions().minimumFractionDigits??0)>0}}function He(i,n){const m=Math.max(10,(String(n).split(".")[1]??"").length);return Number(i.toFixed(Math.min(m,15)))}function qe(i,n){!i||typeof i.animate!="function"||window.matchMedia?.("(prefers-reduced-motion: reduce)").matches||i.animate([{transform:`translateY(${n*5}px)`,opacity:.35,filter:"blur(1.5px)"},{transform:"none",opacity:1,filter:"none"}],{duration:220,easing:"cubic-bezier(0.22, 1, 0.36, 1)"})}function ba(){return e.jsx("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round","aria-hidden":"true",children:e.jsx("path",{d:"M20 12H4"})})}function xa(){return e.jsx("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round","aria-hidden":"true",children:e.jsx("path",{d:"M12 4v16M20 12H4"})})}const va=`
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
`;ge("f",Object.freeze(Object.defineProperty({__proto__:null,NumberInput:ma},Symbol.toStringTag,{value:"Module"})));function _a({value:i,defaultValue:n=null,onValueChange:m,min:f,max:l,step:v=1,largeStep:d,unit:b,prefix:z,locale:w,formatOptions:y,label:R,hint:C,error:x,optional:$=!1,size:S="md",className:T,inputClassName:c,id:h,name:N,form:g,disabled:E,readOnly:I,placeholder:j,onKeyDown:O,onBlur:Y,ref:q,"aria-describedby":X,...A}){const P=t.useId(),Q=h??`${P}-input`,ie=`${P}-message`,p=t.useRef(null),[r,_]=t.useState(n),M=i!==void 0,K=M?i:r,F=K!=null&&Number.isFinite(K)?K:null,[J,H]=t.useState(null),D=v>0&&Number.isFinite(v)?v:1,se=d&&d>0?d:D*10,V=f??-1/0,G=l??1/0,le=t.useMemo(()=>{try{return new Intl.NumberFormat(w,y)}catch{return new Intl.NumberFormat(void 0,y)}},[w,y]),be=y?.style==="percent",te=t.useMemo(()=>ka(le),[le]),xe=J??(F===null?"":le.format(F)),me=!!x||A["aria-invalid"]===!0||A["aria-invalid"]==="true",he=Pe(x)?x:Pe(C)?C:null,W=wa.includes(S)?S:"md",ne=R==null&&!A["aria-label"]&&!A["aria-labelledby"]&&typeof j=="string"?j:void 0,ae=a=>Math.min(G,Math.max(V,a)),U=a=>{M||_(a),a!==F&&m?.(a)},de=a=>{let s=a.replace(/[\s  ]/g,"");if(s==="")return null;te.group&&(s=s.split(te.group).join("")),te.decimal!=="."&&(s=s.split(te.decimal).join("."));const k=/^[-−]|[-−]$|^\(.*\)$/.test(s);if(s=s.replace(/[^\d.]/g,""),s===""||s==="."||(s.match(/\./g)?.length??0)>1)return NaN;const B=Number(s)*(k?-1:1);return be?B/100:B},ve=()=>{if(J===null)return;const a=de(J);if(H(null),a===null)return U(null);Number.isFinite(a)&&U(ae(We(a,D)))},Z=(a,s=D)=>{if(E||I)return;const k=J!==null?de(J):F,B=k!==null&&Number.isFinite(k)?k:null,ee=Number.isFinite(V)?V:0;let ue;if(B===null)ue=ae(Number.isFinite(V)?V:0);else if(s!==D)ue=ae(We(ee+Math.round((B+a*s-ee)/D)*D,D));else{const we=(B-ee)/s,Te=a>0?Math.floor(we+1e-9)+1:Math.ceil(we-1e-9)-1;ue=ae(We(ee+Te*s,s))}if(H(null),ue===B){J!==null&&U(ue);return}U(ue),Ue(p.current,a)},_e=F!==null&&F<=V,re=F!==null&&F>=G,oe=t.useRef(null),ce=()=>{oe.current&&window.clearTimeout(oe.current.timer),oe.current=null},u=t.useRef(Z);u.current=Z;const L=a=>{ce(),u.current(a);const s=k=>{oe.current={dir:a,timer:window.setTimeout(()=>{u.current(a),s(k>=400?120:Math.max(40,k*.9))},k)}};s(400)};t.useEffect(()=>ce,[]),t.useEffect(()=>{oe.current&&(oe.current.dir>0&&re||oe.current.dir<0&&_e)&&ce()},[re,_e]);const fe=typeof b=="string"?b:"",pe=F===null?void 0:`${typeof z=="string"?z:""}${le.format(F)}${fe?` ${fe}`:""}`,o=a=>{const s=E||I||(a>0?re:_e);return e.jsx("button",{type:"button",className:"ui-nmi__step",tabIndex:-1,"aria-label":a>0?"Increase":"Decrease","aria-controls":Q,"aria-disabled":s||void 0,disabled:E,onPointerDown:k=>{k.button===0&&(k.preventDefault(),s||L(a))},onPointerUp:ce,onPointerLeave:ce,onPointerCancel:ce,onContextMenu:k=>k.preventDefault(),onClick:k=>{k.detail===0&&!s&&Z(a)},children:a>0?e.jsx(Na,{}):e.jsx(ja,{})})};return e.jsxs("div",{className:["ui-nmi",T].filter(Boolean).join(" "),"data-size":W,"data-invalid":me||void 0,"data-disabled":E||void 0,"data-readonly":I||void 0,children:[e.jsx("style",{href:"ui-number-input",precedence:"default",children:Ma}),R!=null&&e.jsxs("div",{className:"ui-nmi__head",children:[e.jsx("label",{className:"ui-nmi__label",htmlFor:Q,children:R}),$&&e.jsx("span",{className:"ui-nmi__optional",children:"Optional"})]}),e.jsxs("div",{className:"ui-nmi__box",onPointerDown:a=>{a.target===p.current||a.target.closest("button")||(a.preventDefault(),p.current?.focus())},children:[z!=null&&e.jsx("span",{className:"ui-nmi__affix","data-side":"start",children:z}),e.jsx("input",{...A,ref:a=>{p.current=a,typeof q=="function"?q(a):q&&(q.current=a)},id:Q,className:["ui-nmi__input",c].filter(Boolean).join(" "),type:"text",inputMode:V<0?"text":!Number.isInteger(D)||te.decimals||be?"decimal":"numeric",role:"spinbutton",autoComplete:"off",autoCorrect:"off",spellCheck:!1,value:xe,placeholder:j,disabled:E,readOnly:I,form:g,"aria-label":A["aria-label"]??ne,"aria-valuenow":F??void 0,"aria-valuemin":Number.isFinite(V)?V:void 0,"aria-valuemax":Number.isFinite(G)?G:void 0,"aria-valuetext":pe,"aria-invalid":me||void 0,"aria-describedby":[X,he?ie:null].filter(Boolean).join(" ")||void 0,style:{width:`calc(${Math.max(2,(xe||j||"").length)}ch + 2px)`,...A.style},onChange:a=>H(a.target.value.replace(ya,"")),onBlur:a=>{ve(),Y?.(a)},onKeyDown:a=>{if(O?.(a),a.defaultPrevented||a.nativeEvent.isComposing)return;const s={ArrowUp:()=>Z(1),ArrowDown:()=>Z(-1),PageUp:()=>Z(1,se),PageDown:()=>Z(-1,se),Enter:()=>ve(),Escape:()=>H(null)};Number.isFinite(V)&&(s.Home=()=>(H(null),U(V),Ue(p.current,-1))),Number.isFinite(G)&&(s.End=()=>(H(null),U(G),Ue(p.current,1)));const k=s[a.key];!k||I||a.key==="Escape"&&J===null||(a.key!=="Enter"&&a.preventDefault(),k())}}),b!=null&&e.jsx("span",{className:"ui-nmi__affix","data-side":"end",children:b}),e.jsxs("span",{className:"ui-nmi__steps",children:[o(-1),o(1)]})]}),N&&e.jsx("input",{type:"hidden",name:N,form:g,value:F??"",disabled:E}),he&&e.jsx("p",{className:"ui-nmi__message",id:ie,dir:"auto","aria-live":Pe(x)?"polite":void 0,children:he},Pe(x)?"error":"hint")]})}const wa=["sm","md","lg"],ya=/[^\d.,'’\s  \-−%]/g,Pe=i=>i!=null&&typeof i!="boolean"&&i!=="";function ka(i){const n=i.formatToParts(-12345.6789);return{group:n.find(m=>m.type==="group")?.value??"",decimal:n.find(m=>m.type==="decimal")?.value??".",decimals:(i.resolvedOptions().minimumFractionDigits??0)>0}}function We(i,n){const m=Math.max(10,(String(n).split(".")[1]??"").length);return Number(i.toFixed(Math.min(m,15)))}function Ue(i,n){!i||typeof i.animate!="function"||window.matchMedia?.("(prefers-reduced-motion: reduce)").matches||i.animate([{transform:`translateY(${n*5}px)`,opacity:.35,filter:"blur(1.5px)"},{transform:"none",opacity:1,filter:"none"}],{duration:220,easing:"cubic-bezier(0.22, 1, 0.36, 1)"})}function ja(){return e.jsx("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round","aria-hidden":"true",children:e.jsx("path",{d:"M20 12H4"})})}function Na(){return e.jsx("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round","aria-hidden":"true",children:e.jsx("path",{d:"M12 4v16M20 12H4"})})}const Ma=`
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
`;ge("g",Object.freeze(Object.defineProperty({__proto__:null,NumberInput:_a},Symbol.toStringTag,{value:"Module"})));const Ve=i=>String(i).padStart(2,"0"),Sa=i=>i>=86400?`${Math.floor(i/86400)}d ${Math.floor(i%86400/3600)}h`:i>=3600?`${Math.floor(i/3600)}:${Ve(Math.floor(i%3600/60))}:${Ve(i%60)}`:`${Math.floor(i/60)}:${Ve(i%60)}`,za=24,Ta=i=>i.normalize("NFKC").replace(/[\u0660-\u0669]/g,n=>String(n.charCodeAt(0)-1632)).replace(/[\u06f0-\u06f9]/g,n=>String(n.charCodeAt(0)-1776)),Ca=()=>typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,ei={check:"M5.5 12.5l4 4L18.5 8",alert:"M12 8v4.5M12 16h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z"};function $a({length:i=6,separator:n=!1,numeric:m=!0,value:f,defaultValue:l="",onChange:v,onComplete:d,status:b="idle",errorMessage:z="That code didn't work. Try again.",clearOnError:w=!0,successLabel:y="Verified",onResend:R,resendIn:C=30,align:x="start",disabled:$=!1,autoFocus:S=!1,label:T="Verification code",className:c}){const h=Number.isFinite(i)?Math.min(za,Math.max(1,Math.floor(i))):6,N=Number.isFinite(C)&&C>0?Math.floor(C):0,g=o=>{let a="";for(const s of Ta(String(o??""))){const k=m?/[0-9]/.test(s)?s:"":/[a-z0-9]/i.test(s)?s.toUpperCase():"";k&&a.length<h&&(a+=k)}return a},[E,I]=t.useState(()=>g(l)),j=g(f??E),[O,Y]=t.useState(Math.min(j.length,h-1)),[q,X]=t.useState(!1),[A,P]=t.useState(!1),[Q,ie]=t.useState(!1),[p,r]=t.useState(!1),[_,M]=t.useState(N),[K,F]=t.useState(""),J=t.useRef(null),H=t.useRef(null),D=t.useRef(null),se=t.useRef(null),V=t.useRef(null),G=t.useRef([]),le=t.useRef([]),be=t.useId(),te=t.useRef(j),xe=t.useRef([]),me=t.useRef([]),he=t.useRef(0);if(te.current!==j){const o=te.current,a=[...j].map((B,ee)=>B!==o[ee]),s=a.indexOf(!0),k=a.filter(Boolean).length>1;a.forEach((B,ee)=>{B&&(xe.current[ee]=++he.current,me.current[ee]=k?(ee-s)*45:0)}),te.current=j}const W=Math.min(O,j.length,h-1),ne=n===!0?Math.floor(h/2):typeof n=="number"?n:0,ae=b==="verifying"||b==="success",U=ae||p||$,de=b==="error"&&A,ve=!ae&&!$&&(q||j.length>0&&j.length<h),Z=(o,a,s=!0)=>{f===void 0&&I(o),o!==j&&v?.(o),Y(Math.max(0,Math.min(a,o.length,h-1))),s&&(A&&o.length&&P(!1),o.length===h&&o!==j&&d?.(o))},_e=o=>{if(U)return;const a=o.value,s=o.selectionStart??a.length,k=g(a),B=g(a.slice(0,s)).length;if(k===j){o.value=j,u();return}Z(k,B)},re=o=>{if(o.preventDefault(),U)return;const a=g(o.clipboardData.getData("text"));if(!a)return;if(a.length>=h)return Z(a.slice(0,h),h-1);const s=(j.slice(0,W)+a+j.slice(W+a.length)).slice(0,h);Z(s,W+a.length)},oe=o=>{const a=Math.min(j.length,h-1),s={ArrowLeft:W-1,ArrowRight:W+1,Home:0,End:a,ArrowUp:0,ArrowDown:a};o.key in s&&!o.shiftKey&&!o.metaKey&&(o.preventDefault(),Y(Math.max(0,Math.min(s[o.key],a))))},ce=o=>{let a=G.current.findIndex(s=>s&&o<s.getBoundingClientRect().right+4);a<0&&(a=h-1),Y(Math.min(a,j.length,h-1)),requestAnimationFrame(u)},u=()=>{const o=J.current;if(!o||document.activeElement!==o)return;const a=Math.min(O,j.length,h-1);a<j.length?o.setSelectionRange(a,a+1):o.setSelectionRange(a,a)};t.useLayoutEffect(u),t.useEffect(()=>{S&&J.current?.focus({preventScroll:!0})},[S]),t.useLayoutEffect(()=>{const o=D.current,a=G.current[W];if(o&&a){const B=!o.dataset.ready;B&&(o.style.transition="none"),o.style.width=`${a.offsetWidth}px`,o.style.height=`${a.offsetHeight}px`,o.style.transform=`translate(${a.offsetLeft}px, ${a.offsetTop}px)`,B&&(o.dataset.ready="1",o.offsetWidth,o.style.transition="")}const s=se.current,k=H.current;if(s&&k&&V.current){const B=b==="success"?V.current.offsetWidth:k.offsetWidth;s.style.width=`${B}px`;const ee=k.parentElement?.parentElement;let ue=0;if(ee&&B>k.offsetWidth){const we=ee.getBoundingClientRect(),Te=k.getBoundingClientRect(),Le=Te.left+Te.width/2-B/2;ue=Math.min(Math.max(Le,we.left),we.right-B)-Le}s.style.marginLeft=ue?`${ue}px`:""}}),t.useEffect(()=>{const o=H.current;if(!o)return;const a=new ResizeObserver(()=>{const s=D.current,k=G.current[W];s&&k&&(s.style.width=`${k.offsetWidth}px`,s.style.height=`${k.offsetHeight}px`,s.style.transform=`translate(${k.offsetLeft}px, ${k.offsetTop}px)`),se.current&&b!=="success"&&(se.current.style.width=`${o.offsetWidth}px`)});return a.observe(o),()=>a.disconnect()},[W,b]);const L=t.useRef(b);t.useEffect(()=>{const o=L.current;if(L.current=b,b!==o){if(b==="verifying"&&F("Verifying code"),b==="success"&&F(y),b!=="error"){P(!1);return}P(!0),F(typeof z=="string"?z:"That code didn't work"),Ca()||H.current?.animate([{transform:"none"},{transform:"translateX(-6px)"},{transform:"translateX(5px)"},{transform:"translateX(-3px)"},{transform:"translateX(2px)"},{transform:"none"}],{duration:420,easing:"ease-out"}),w&&(r(!0),le.current.push(window.setTimeout(()=>ie(!0),700),window.setTimeout(()=>{ie(!1),r(!1),Z("",0,!1)},980)))}},[b]),t.useEffect(()=>()=>le.current.forEach(clearTimeout),[]),t.useEffect(()=>{if(_<=0){R&&N>0&&F("You can resend the code now");return}const o=window.setTimeout(()=>M(a=>a-1),1e3);return()=>clearTimeout(o)},[_]);const fe=()=>{R?.(),M(N),F("A new code is on its way")},pe=[];for(let o=0;o<h;o++){ne>0&&ne<h&&o===ne&&pe.push(e.jsx("span",{className:"ui-otpc__sep"},"sep"));const a=j[o];pe.push(e.jsx("span",{ref:s=>{G.current[o]=s},className:"ui-otpc__box","data-filled":a?"":void 0,style:{"--i":o},children:a&&e.jsx("span",{className:"ui-otpc__char",style:{animationDelay:`${me.current[o]??0}ms`},children:a},xe.current[o])},o))}return e.jsxs("div",{className:["ui-otpc",c].filter(Boolean).join(" "),"data-status":b,"data-error":de||void 0,"data-align":x,"data-disabled":$||void 0,children:[e.jsx("style",{href:"ui-otp-input-clean",precedence:"default",children:Ea}),e.jsx("div",{className:"ui-otpc__field",children:e.jsxs("div",{ref:H,className:"ui-otpc__slots",dir:"ltr","data-clearing":Q||void 0,style:{"--n":h,"--sep-w":ne>0&&ne<h?"calc(var(--ui-otpc-gap) + 8px)":"0px"},children:[pe,e.jsx("span",{ref:D,className:"ui-otpc__ring","data-show":ve||void 0,"aria-hidden":"true",children:e.jsx("span",{className:"ui-otpc__caret","data-show":q&&!j[W]&&!U||void 0})}),e.jsx("span",{ref:se,className:"ui-otpc__pill","aria-hidden":"true",children:e.jsxs("span",{ref:V,className:"ui-otpc__pill-inner",children:[e.jsx("svg",{viewBox:"0 0 24 24",className:"ui-otpc__check","aria-hidden":"true",children:e.jsx("path",{d:ei.check,pathLength:1})}),e.jsx("span",{className:"ui-otpc__pill-text",title:y,children:y})]})}),e.jsx("input",{ref:J,className:"ui-otpc__input",type:"text",value:j,inputMode:m?"numeric":"text",pattern:m?"[0-9]*":void 0,autoComplete:"one-time-code",autoCapitalize:m?"off":"characters",autoCorrect:"off",spellCheck:!1,enterKeyHint:"done","aria-label":`${T}, ${h} ${m?h===1?"digit":"digits":h===1?"character":"characters"}`,"aria-invalid":de||void 0,"aria-describedby":de?`${be}-msg`:void 0,disabled:$,readOnly:ae||p,onChange:o=>_e(o.currentTarget),onPaste:re,onKeyDown:oe,onFocus:()=>{X(!0),requestAnimationFrame(u)},onBlur:()=>X(!1),onPointerUp:o=>ce(o.clientX),onSelect:o=>{const a=o.currentTarget,s=W<j.length?[W,W+1]:[W,W];(a.selectionStart!==s[0]||a.selectionEnd!==s[1])&&u()}})]})}),e.jsx("div",{className:"ui-otpc__msg","data-show":de||void 0,children:e.jsx("div",{className:"ui-otpc__msg-inner",children:e.jsxs("p",{id:`${be}-msg`,className:"ui-otpc__msg-text",children:[e.jsx("svg",{viewBox:"0 0 24 24",className:"ui-otpc__alert","aria-hidden":"true",children:e.jsx("path",{d:ei.alert})}),e.jsx("span",{children:z})]})})}),R&&e.jsxs("div",{className:"ui-otpc__resend","data-hidden":b==="success"||void 0,children:[e.jsx("span",{className:"ui-otpc__resend-q",children:"Didn't get a code?"})," ",_>0?e.jsxs("span",{className:"ui-otpc__swap ui-otpc__wait",children:["Resend in"," ",e.jsx("span",{className:"ui-otpc__time",children:Sa(_)})]},"wait"):e.jsx("button",{type:"button",className:"ui-otpc__swap ui-otpc__resend-btn",onClick:fe,disabled:$||ae,children:"Resend code"},"go")]}),e.jsx("span",{className:"ui-otpc__live","aria-live":"polite",children:K})]})}const Ea=`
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
`;ge("o",Object.freeze(Object.defineProperty({__proto__:null,OtpInput:$a},Symbol.toStringTag,{value:"Module"})));const Ye=i=>String(i).padStart(2,"0"),Ra=i=>i>=86400?`${Math.floor(i/86400)}d ${Math.floor(i%86400/3600)}h`:i>=3600?`${Math.floor(i/3600)}:${Ye(Math.floor(i%3600/60))}:${Ye(i%60)}`:`${Math.floor(i/60)}:${Ye(i%60)}`,Ia=24,La=i=>i.normalize("NFKC").replace(/[\u0660-\u0669]/g,n=>String(n.charCodeAt(0)-1632)).replace(/[\u06f0-\u06f9]/g,n=>String(n.charCodeAt(0)-1776)),Aa=()=>typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,ii={check:"M5.5 12.5l4 4L18.5 8",alert:"M12 8v4.5M12 16h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z"};function Pa({length:i=6,separator:n=!1,numeric:m=!0,value:f,defaultValue:l="",onChange:v,onComplete:d,status:b="idle",errorMessage:z="That code didn't work. Try again.",clearOnError:w=!0,successLabel:y="Verified",onResend:R,resendIn:C=30,align:x="start",disabled:$=!1,autoFocus:S=!1,label:T="Verification code",className:c}){const h=Number.isFinite(i)?Math.min(Ia,Math.max(1,Math.floor(i))):6,N=Number.isFinite(C)&&C>0?Math.floor(C):0,g=o=>{let a="";for(const s of La(String(o??""))){const k=m?/[0-9]/.test(s)?s:"":/[a-z0-9]/i.test(s)?s.toUpperCase():"";k&&a.length<h&&(a+=k)}return a},[E,I]=t.useState(()=>g(l)),j=g(f??E),[O,Y]=t.useState(Math.min(j.length,h-1)),[q,X]=t.useState(!1),[A,P]=t.useState(!1),[Q,ie]=t.useState(!1),[p,r]=t.useState(!1),[_,M]=t.useState(N),[K,F]=t.useState(""),J=t.useRef(null),H=t.useRef(null),D=t.useRef(null),se=t.useRef(null),V=t.useRef(null),G=t.useRef([]),le=t.useRef([]),be=t.useId(),te=t.useRef(j),xe=t.useRef([]),me=t.useRef([]),he=t.useRef(0);if(te.current!==j){const o=te.current,a=[...j].map((B,ee)=>B!==o[ee]),s=a.indexOf(!0),k=a.filter(Boolean).length>1;a.forEach((B,ee)=>{B&&(xe.current[ee]=++he.current,me.current[ee]=k?(ee-s)*45:0)}),te.current=j}const W=Math.min(O,j.length,h-1),ne=n===!0?Math.floor(h/2):typeof n=="number"?n:0,ae=b==="verifying"||b==="success",U=ae||p||$,de=b==="error"&&A,ve=!ae&&!$&&(q||j.length>0&&j.length<h),Z=(o,a,s=!0)=>{f===void 0&&I(o),o!==j&&v?.(o),Y(Math.max(0,Math.min(a,o.length,h-1))),s&&(A&&o.length&&P(!1),o.length===h&&o!==j&&d?.(o))},_e=o=>{if(U)return;const a=o.value,s=o.selectionStart??a.length,k=g(a),B=g(a.slice(0,s)).length;if(k===j){o.value=j,u();return}Z(k,B)},re=o=>{if(o.preventDefault(),U)return;const a=g(o.clipboardData.getData("text"));if(!a)return;if(a.length>=h)return Z(a.slice(0,h),h-1);const s=(j.slice(0,W)+a+j.slice(W+a.length)).slice(0,h);Z(s,W+a.length)},oe=o=>{const a=Math.min(j.length,h-1),s={ArrowLeft:W-1,ArrowRight:W+1,Home:0,End:a,ArrowUp:0,ArrowDown:a};o.key in s&&!o.shiftKey&&!o.metaKey&&(o.preventDefault(),Y(Math.max(0,Math.min(s[o.key],a))))},ce=o=>{let a=G.current.findIndex(s=>s&&o<s.getBoundingClientRect().right+4);a<0&&(a=h-1),Y(Math.min(a,j.length,h-1)),requestAnimationFrame(u)},u=()=>{const o=J.current;if(!o||document.activeElement!==o)return;const a=Math.min(O,j.length,h-1);a<j.length?o.setSelectionRange(a,a+1):o.setSelectionRange(a,a)};t.useLayoutEffect(u),t.useEffect(()=>{S&&J.current?.focus({preventScroll:!0})},[S]),t.useLayoutEffect(()=>{const o=D.current,a=G.current[W];if(o&&a){const B=!o.dataset.ready;B&&(o.style.transition="none"),o.style.width=`${a.offsetWidth}px`,o.style.height=`${a.offsetHeight}px`,o.style.transform=`translate(${a.offsetLeft}px, ${a.offsetTop}px)`,B&&(o.dataset.ready="1",o.offsetWidth,o.style.transition="")}const s=se.current,k=H.current;if(s&&k&&V.current){const B=b==="success"?V.current.offsetWidth:k.offsetWidth;s.style.width=`${B}px`;const ee=k.parentElement?.parentElement;let ue=0;if(ee&&B>k.offsetWidth){const we=ee.getBoundingClientRect(),Te=k.getBoundingClientRect(),Le=Te.left+Te.width/2-B/2;ue=Math.min(Math.max(Le,we.left),we.right-B)-Le}s.style.marginLeft=ue?`${ue}px`:""}}),t.useEffect(()=>{const o=H.current;if(!o)return;const a=new ResizeObserver(()=>{const s=D.current,k=G.current[W];s&&k&&(s.style.width=`${k.offsetWidth}px`,s.style.height=`${k.offsetHeight}px`,s.style.transform=`translate(${k.offsetLeft}px, ${k.offsetTop}px)`),se.current&&b!=="success"&&(se.current.style.width=`${o.offsetWidth}px`)});return a.observe(o),()=>a.disconnect()},[W,b]);const L=t.useRef(b);t.useEffect(()=>{const o=L.current;if(L.current=b,b!==o){if(b==="verifying"&&F("Verifying code"),b==="success"&&F(y),b!=="error"){P(!1);return}P(!0),F(typeof z=="string"?z:"That code didn't work"),Aa()||H.current?.animate([{transform:"none"},{transform:"translateX(-6px)"},{transform:"translateX(5px)"},{transform:"translateX(-3px)"},{transform:"translateX(2px)"},{transform:"none"}],{duration:420,easing:"ease-out"}),w&&(r(!0),le.current.push(window.setTimeout(()=>ie(!0),700),window.setTimeout(()=>{ie(!1),r(!1),Z("",0,!1)},980)))}},[b]),t.useEffect(()=>()=>le.current.forEach(clearTimeout),[]),t.useEffect(()=>{if(_<=0){R&&N>0&&F("You can resend the code now");return}const o=window.setTimeout(()=>M(a=>a-1),1e3);return()=>clearTimeout(o)},[_]);const fe=()=>{R?.(),M(N),F("A new code is on its way")},pe=[];for(let o=0;o<h;o++){ne>0&&ne<h&&o===ne&&pe.push(e.jsx("span",{className:"ui-otp__sep"},"sep"));const a=j[o];pe.push(e.jsx("span",{ref:s=>{G.current[o]=s},className:"ui-otp__box","data-filled":a?"":void 0,style:{"--i":o},children:a&&e.jsx("span",{className:"ui-otp__char",style:{animationDelay:`${me.current[o]??0}ms`},children:a},xe.current[o])},o))}return e.jsxs("div",{className:["ui-otp",c].filter(Boolean).join(" "),"data-status":b,"data-error":de||void 0,"data-align":x,"data-disabled":$||void 0,children:[e.jsx("style",{href:"ui-otp-input",precedence:"default",children:Da}),e.jsx("div",{className:"ui-otp__field",children:e.jsxs("div",{ref:H,className:"ui-otp__slots",dir:"ltr","data-clearing":Q||void 0,style:{"--n":h,"--sep-w":ne>0&&ne<h?"calc(var(--ui-otp-gap) + 10px)":"0px"},children:[pe,e.jsx("span",{ref:D,className:"ui-otp__ring","data-show":ve||void 0,"aria-hidden":"true",children:e.jsx("span",{className:"ui-otp__caret","data-show":q&&!j[W]&&!U||void 0})}),e.jsx("span",{ref:se,className:"ui-otp__pill","aria-hidden":"true",children:e.jsxs("span",{ref:V,className:"ui-otp__pill-inner",children:[e.jsx("svg",{viewBox:"0 0 24 24",className:"ui-otp__check","aria-hidden":"true",children:e.jsx("path",{d:ii.check,pathLength:1})}),e.jsx("span",{className:"ui-otp__pill-text",title:y,children:y})]})}),e.jsx("input",{ref:J,className:"ui-otp__input",type:"text",value:j,inputMode:m?"numeric":"text",pattern:m?"[0-9]*":void 0,autoComplete:"one-time-code",autoCapitalize:m?"off":"characters",autoCorrect:"off",spellCheck:!1,enterKeyHint:"done","aria-label":`${T}, ${h} ${m?h===1?"digit":"digits":h===1?"character":"characters"}`,"aria-invalid":de||void 0,"aria-describedby":de?`${be}-msg`:void 0,disabled:$,readOnly:ae||p,onChange:o=>_e(o.currentTarget),onPaste:re,onKeyDown:oe,onFocus:()=>{X(!0),requestAnimationFrame(u)},onBlur:()=>X(!1),onPointerUp:o=>ce(o.clientX),onSelect:o=>{const a=o.currentTarget,s=W<j.length?[W,W+1]:[W,W];(a.selectionStart!==s[0]||a.selectionEnd!==s[1])&&u()}})]})}),e.jsx("div",{className:"ui-otp__msg","data-show":de||void 0,children:e.jsx("div",{className:"ui-otp__msg-inner",children:e.jsxs("p",{id:`${be}-msg`,className:"ui-otp__msg-text",children:[e.jsx("svg",{viewBox:"0 0 24 24",className:"ui-otp__alert","aria-hidden":"true",children:e.jsx("path",{d:ii.alert})}),e.jsx("span",{children:z})]})})}),R&&e.jsxs("div",{className:"ui-otp__resend","data-hidden":b==="success"||void 0,children:[e.jsx("span",{className:"ui-otp__resend-q",children:"Didn't get a code?"})," ",_>0?e.jsxs("span",{className:"ui-otp__swap ui-otp__wait",children:["Resend in"," ",e.jsx("span",{className:"ui-otp__time",children:Ra(_)})]},"wait"):e.jsx("button",{type:"button",className:"ui-otp__swap ui-otp__resend-btn",onClick:fe,disabled:$||ae,children:"Resend code"},"go")]}),e.jsx("span",{className:"ui-otp__live","aria-live":"polite",children:K})]})}const Da=`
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
`;ge("j",Object.freeze(Object.defineProperty({__proto__:null,OtpInput:Pa},Symbol.toStringTag,{value:"Module"})));const Se=new Intl.NumberFormat("en-US");function Ba({page:i,onPageChange:n,total:m,pageSize:f=20,pageCount:l,pageSizes:v,onPageSizeChange:d,siblings:b=1,compact:z=!1,disabled:w=!1,className:y,"aria-label":R="Pagination",ref:C,...x}){const $=t.useId(),S=Math.max(1,Math.floor(f)||1),T=m!=null&&Number.isFinite(m)?Math.max(0,Math.floor(m)):null,c=Math.max(1,T!=null?Math.ceil(T/S):Math.floor(l??1)||1),h=Math.min(c,Math.max(1,Math.floor(i)||1)),N=Math.max(0,Math.floor(b)||0),g=t.useRef(null),[E,I]=t.useState(!1),j=t.useRef(0),O=`${c}|${N}|${z}`,[Y,q]=t.useState(O);Y!==O&&(q(O),I(!1)),t.useLayoutEffect(()=>{const r=g.current;!r||E||z||r.scrollWidth>r.clientWidth+1&&(j.current=r.clientWidth,I(!0))}),t.useEffect(()=>{const r=g.current;if(!r||typeof ResizeObserver>"u")return;const _=new ResizeObserver(()=>{r.clientWidth>j.current+1&&I(!1)});return _.observe(r),()=>_.disconnect()},[]);const X=t.useRef(!1);t.useLayoutEffect(()=>{X.current&&(X.current=!1,g.current?.querySelector(`[data-page="${h}"]`)?.focus({preventScroll:!0}))},[h]);const A=(r,_=!1)=>{if(w)return;const M=Math.min(c,Math.max(1,r));M!==h&&(X.current=_&&!!g.current?.contains(document.activeElement),n(M))},P=T===0?0:(h-1)*S+1,Q=T==null?0:Math.min(h*S,T),ie=!z&&!E,p=v?.length?[...new Set([...v,S])].filter(r=>r>0).sort((r,_)=>r-_):null;return e.jsxs("nav",{...x,ref:r=>{g.current=r,typeof C=="function"?C(r):C&&(C.current=r)},"aria-label":R,className:["ui-pgnc",y].filter(Boolean).join(" "),"data-disabled":w||void 0,style:{...x.style,"--ui-pgnc-digits":Se.format(c).length},children:[e.jsx("style",{href:"ui-pagination-clean",precedence:"default",children:Ha}),e.jsxs("div",{className:"ui-pgnc__info",children:[p&&e.jsxs("label",{className:"ui-pgnc__size",children:[e.jsx("span",{className:"ui-pgnc__size-label",children:"Rows per page"}),e.jsxs("span",{className:"ui-pgnc__select",children:[e.jsx("select",{id:`${$}-size`,value:S,disabled:w,onChange:r=>{const _=Number(r.target.value);d?.(_);const M=Math.floor((h-1)*S/_)+1;M!==h&&n(M)},children:p.map(r=>e.jsx("option",{value:r,children:Se.format(r)},r))}),e.jsx(Fa,{})]})]}),e.jsx("span",{className:"ui-pgnc__range","aria-live":"polite","aria-atomic":"true",children:T!=null?T===0?"0 of 0":e.jsxs(e.Fragment,{children:[Se.format(P),"–",Se.format(Q)," ",e.jsx("span",{className:"ui-pgnc__of",children:"of"})," ",Se.format(T)]}):e.jsxs(e.Fragment,{children:["Page ",Se.format(h)," ",e.jsx("span",{className:"ui-pgnc__of",children:"of"})," ",Se.format(c)]})})]}),e.jsxs("ul",{className:"ui-pgnc__pages",children:[e.jsx("li",{children:e.jsx("button",{type:"button",className:"ui-pgnc__step","aria-label":"Previous page","aria-disabled":w||h<=1||void 0,onClick:()=>A(h-1),children:e.jsx(ai,{dir:"left"})})}),ie&&Oa(h,c,N).map((r,_)=>r===0?e.jsx("li",{className:"ui-pgnc__gap","aria-hidden":"true",children:"…"},_):e.jsx("li",{children:e.jsx("button",{type:"button",className:"ui-pgnc__num","data-page":r,"aria-label":`Page ${Se.format(r)}`,"aria-current":r===h?"page":void 0,"aria-disabled":w||void 0,onClick:()=>A(r,!0),children:Se.format(r)})},_)),e.jsx("li",{children:e.jsx("button",{type:"button",className:"ui-pgnc__step","aria-label":"Next page","aria-disabled":w||h>=c||void 0,onClick:()=>A(h+1),children:e.jsx(ai,{dir:"right"})})})]})]})}function Oa(i,n,m){const f=2*m+5,l=(v,d)=>Array.from({length:d-v+1},(b,z)=>v+z);return n<=f?l(1,n):i-m<=3?[...l(1,f-2),0,n]:i+m>=n-2?[1,0,...l(n-(f-3),n)]:[1,0,...l(i-m,i+m),0,n]}function ai({dir:i}){return e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",focusable:"false","aria-hidden":"true",children:e.jsx("path",{d:i==="left"?"M15 6s-6 4.42-6 6 6 6 6 6":"M9 6s6 4.42 6 6-6 6-6 6"})})}function Fa(){return e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",focusable:"false","aria-hidden":"true",children:e.jsx("path",{d:"M18 9s-4.42 6-6 6-6-6-6-6"})})}const Ha=`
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
`;ge("p",Object.freeze(Object.defineProperty({__proto__:null,Pagination:Ba},Symbol.toStringTag,{value:"Module"})));const ze=new Intl.NumberFormat("en-US");function qa({page:i,onPageChange:n,total:m,pageSize:f=20,pageCount:l,pageSizes:v,onPageSizeChange:d,siblings:b=1,compact:z=!1,disabled:w=!1,className:y,"aria-label":R="Pagination",ref:C,...x}){const $=t.useId(),S=Math.max(1,Math.floor(f)||1),T=m!=null&&Number.isFinite(m)?Math.max(0,Math.floor(m)):null,c=Math.max(1,T!=null?Math.ceil(T/S):Math.floor(l??1)||1),h=Math.min(c,Math.max(1,Math.floor(i)||1)),N=Math.max(0,Math.floor(b)||0),g=t.useRef(null),[E,I]=t.useState(!1),j=t.useRef(0),O=`${c}|${N}|${z}`,[Y,q]=t.useState(O);Y!==O&&(q(O),I(!1)),t.useLayoutEffect(()=>{const r=g.current;!r||E||z||r.scrollWidth>r.clientWidth+1&&(j.current=r.clientWidth,I(!0))}),t.useEffect(()=>{const r=g.current;if(!r||typeof ResizeObserver>"u")return;const _=new ResizeObserver(()=>{r.clientWidth>j.current+1&&I(!1)});return _.observe(r),()=>_.disconnect()},[]);const X=t.useRef(!1);t.useLayoutEffect(()=>{X.current&&(X.current=!1,g.current?.querySelector(`[data-page="${h}"]`)?.focus({preventScroll:!0}))},[h]);const A=(r,_=!1)=>{if(w)return;const M=Math.min(c,Math.max(1,r));M!==h&&(X.current=_&&!!g.current?.contains(document.activeElement),n(M))},P=T===0?0:(h-1)*S+1,Q=T==null?0:Math.min(h*S,T),ie=!z&&!E,p=v?.length?[...new Set([...v,S])].filter(r=>r>0).sort((r,_)=>r-_):null;return e.jsxs("nav",{...x,ref:r=>{g.current=r,typeof C=="function"?C(r):C&&(C.current=r)},"aria-label":R,className:["ui-pgn",y].filter(Boolean).join(" "),"data-disabled":w||void 0,style:{...x.style,"--ui-pgn-digits":ze.format(c).length},children:[e.jsx("style",{href:"ui-pagination",precedence:"default",children:Va}),e.jsxs("div",{className:"ui-pgn__info",children:[p&&e.jsxs("label",{className:"ui-pgn__size",children:[e.jsx("span",{className:"ui-pgn__size-label",children:"Rows per page"}),e.jsxs("span",{className:"ui-pgn__select",children:[e.jsx("select",{id:`${$}-size`,value:S,disabled:w,onChange:r=>{const _=Number(r.target.value);d?.(_);const M=Math.floor((h-1)*S/_)+1;M!==h&&n(M)},children:p.map(r=>e.jsx("option",{value:r,children:ze.format(r)},r))}),e.jsx(Ua,{})]})]}),e.jsx("span",{className:"ui-pgn__range","aria-live":"polite","aria-atomic":"true",children:T!=null?T===0?"0 of 0":e.jsxs(e.Fragment,{children:[ze.format(P),"–",ze.format(Q)," ",e.jsx("span",{className:"ui-pgn__of",children:"of"})," ",ze.format(T)]}):e.jsxs(e.Fragment,{children:["Page ",ze.format(h)," ",e.jsx("span",{className:"ui-pgn__of",children:"of"})," ",ze.format(c)]})})]}),e.jsxs("ul",{className:"ui-pgn__pages",children:[e.jsx("li",{children:e.jsx("button",{type:"button",className:"ui-pgn__step","aria-label":"Previous page","aria-disabled":w||h<=1||void 0,onClick:()=>A(h-1),children:e.jsx(ti,{dir:"left"})})}),ie&&Wa(h,c,N).map((r,_)=>r===0?e.jsx("li",{className:"ui-pgn__gap","aria-hidden":"true",children:"…"},_):e.jsx("li",{children:e.jsx("button",{type:"button",className:"ui-pgn__num","data-page":r,"aria-label":`Page ${ze.format(r)}`,"aria-current":r===h?"page":void 0,"aria-disabled":w||void 0,onClick:()=>A(r,!0),children:ze.format(r)})},_)),e.jsx("li",{children:e.jsx("button",{type:"button",className:"ui-pgn__step","aria-label":"Next page","aria-disabled":w||h>=c||void 0,onClick:()=>A(h+1),children:e.jsx(ti,{dir:"right"})})})]})]})}function Wa(i,n,m){const f=2*m+5,l=(v,d)=>Array.from({length:d-v+1},(b,z)=>v+z);return n<=f?l(1,n):i-m<=3?[...l(1,f-2),0,n]:i+m>=n-2?[1,0,...l(n-(f-3),n)]:[1,0,...l(i-m,i+m),0,n]}function ti({dir:i}){return e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",focusable:"false","aria-hidden":"true",children:e.jsx("path",{d:i==="left"?"M15 6s-6 4.42-6 6 6 6 6 6":"M9 6s6 4.42 6 6-6 6-6 6"})})}function Ua(){return e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",focusable:"false","aria-hidden":"true",children:e.jsx("path",{d:"M18 9s-4.42 6-6 6-6-6-6-6"})})}const Va=`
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
`;ge("l",Object.freeze(Object.defineProperty({__proto__:null,Pagination:qa},Symbol.toStringTag,{value:"Module"})))})}}));
