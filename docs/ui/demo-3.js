System.register(["./runtime.js"],(function(X,Ka){"use strict";var a,e;return{setters:[Re=>{a=Re.r,e=Re.j}],execute:(function(){function Re({trigger:i,items:t,align:m="start",side:u="bottom",title:o,header:g,open:c,defaultOpen:k=!1,onOpenChange:S,menuClassName:x,width:j,empty:z="Nothing here yet",className:d,"aria-label":p}){const E=a.useId(),y=`${E}-trigger`,T=`${E}-menu`,C=`${E}-title`,[I,H]=a.useState(k),b=c??I,R=a.useRef(null),M=a.useRef(null),B=a.useRef("first"),A=a.useRef(!b);b||(A.current=!0);const D=a.useRef(y),U=Array.isArray(t)?t.filter(Boolean):[],F=r=>{r!==b&&(c===void 0&&H(r),S?.(r))},s=()=>ri(R.current,M.current),f=r=>{r==="now"&&s()?.focus({preventScroll:!0}),F(!1),r===!0&&ni(s())},$=r=>{B.current=r?.detail?"menu":"first",F(!b)};a.useEffect(()=>{const r=s();r&&(r.id||(r.id=y),r.hasAttribute("aria-haspopup")||r.setAttribute("aria-haspopup","menu"),D.current=r.id)},[]),a.useLayoutEffect(()=>{const r=M.current;if(!b||!r)return;He(r);const N=()=>R.current&&Ke(r,R.current.getBoundingClientRect(),u,m,6);N(),window.addEventListener("resize",N),window.addEventListener("scroll",N,!0);const O=typeof ResizeObserver>"u"?null:new ResizeObserver(N);return O?.observe(r),()=>{window.removeEventListener("resize",N),window.removeEventListener("scroll",N,!0),O?.disconnect(),Ue(r)}},[b,u,m]),a.useEffect(()=>{if(!b)return;const r=M.current?.querySelector(":scope > .ui-dmc__list"),N=B.current;if(!r||!A.current)return;if(N==="menu")return r.focus({preventScroll:!0});const O=he(r),_=O.find(L=>L.getAttribute("aria-checked")==="true");de((N==="last"?O[O.length-1]:_??O[0])??r)},[b]),a.useEffect(()=>{if(!b)return;const r=N=>{N.composedPath().includes(R.current)||f(!1)};return document.addEventListener("pointerdown",r,!0),()=>document.removeEventListener("pointerdown",r,!0)});const h=r=>{b||r.key!=="ArrowDown"&&r.key!=="ArrowUp"||M.current?.contains(r.target)||(r.preventDefault(),B.current=r.key==="ArrowUp"?"last":"first",F(!0))},n=r=>{const N=r.relatedTarget;b&&N&&!R.current?.contains(N)&&f(!1)},l={id:y,"aria-haspopup":"menu","aria-expanded":b,"aria-controls":b?T:void 0,onClick:$};return e.jsxs("span",{ref:R,className:["ui-dmc",d].filter(Boolean).join(" "),onKeyDown:h,onBlur:n,children:[e.jsx("style",{href:"ui-dropdown-menu-clean",precedence:"default",children:ui}),i({open:b,toggle:$,triggerProps:l}),b&&e.jsxs("div",{ref:M,className:["ui-dmc__panel",x].filter(Boolean).join(" "),popover:"manual","data-side":u,"data-align":m,style:j!=null?{width:j,maxWidth:"calc(100vw - 16px)"}:void 0,children:[g,o&&e.jsx("span",{className:"ui-dmc__title",id:C,children:o}),e.jsx(qe,{id:T,items:U,empty:z,labelledBy:o?C:p?void 0:D.current,label:o?void 0:p,onPick:()=>f(!0),onClose:f})]})]})}function qe({id:i,items:t,empty:m,labelledBy:u,label:o,onPick:g,onClose:c,onBack:k}){const S=a.useId(),x=a.useRef(null),[j,z]=a.useState(null),[d,p]=a.useState(null),E=a.useRef(0),y=a.useRef(null),T=a.useRef({text:"",at:0});a.useEffect(()=>()=>window.clearTimeout(E.current),[]);const C=()=>{window.clearTimeout(E.current),y.current=null},I=(s,f,$)=>{window.clearTimeout(E.current),y.current=$,E.current=window.setTimeout(()=>{y.current=null,s()},f)},H=s=>x.current?.querySelector(`:scope > [data-index="${s}"]`)??null,b=(s,f)=>{C(),p($=>$?.index===s?f?{index:s,focus:f}:$:{index:s,focus:f}),f&&d?.index===s&&de(he(document.getElementById(`${S}-sub`)?.querySelector(".ui-dmc__list")??null)[0])},R=()=>{const s=d?.index;p(null),s!=null&&de(H(s))},M=(s,f)=>{const $=t[s];if(!(!$||$.disabled)){if($.submenu){!f&&d?.index===s&&!d.focus?p(null):b(s,f);return}$.onSelect?.(),$.keepOpen||g()}},B=s=>{const f=Date.now();T.current.text=f-T.current.at>700?s:T.current.text+s,T.current.at=f;const $=T.current.text.toLowerCase(),h=he(x.current),n=h.indexOf(document.activeElement?.shadowRoot?.activeElement??document.activeElement),l=$.length===1?n+1:Math.max(n,0);for(let r=0;r<h.length;r++){const N=h[(l+r)%h.length];if((t[Number(N.dataset.index)]?.label??"").toLowerCase().startsWith($))return de(N)}},A=s=>{const f=he(x.current),$=f.indexOf(document.activeElement?.shadowRoot?.activeElement??document.activeElement),h=$>=0?Number(f[$].dataset.index):-1,n=h>=0?t[h]:void 0,l=()=>{s.preventDefault(),s.stopPropagation()},r=N=>{l(),d&&p(null),f.length&&de(f[(N+f.length)%f.length])};switch(s.key){case"ArrowDown":return r($+1);case"ArrowUp":return r($<0?-1:$-1);case"Home":case"PageUp":return r(0);case"End":case"PageDown":return r(-1);case"ArrowRight":n?.submenu&&(l(),b(h,!0));return;case"ArrowLeft":k&&(l(),k());return;case"Escape":return l(),k?k():c("now");case"Enter":case" ":return l(),s.key===" "&&Date.now()-T.current.at<700?B(" "):M(h,!0);case"Tab":return c("now");default:s.key.length===1&&!s.metaKey&&!s.ctrlKey&&!s.altKey&&(l(),B(s.key))}},D=s=>{const f=s.target;if(f===x.current||f.parentElement!==x.current)return z(null);z({top:f.offsetTop,height:f.offsetHeight,danger:f.hasAttribute("data-danger")})},U=s=>{const f=s.relatedTarget;(!f||f.parentElement!==x.current)&&z(null)},F=d?t[d.index]?.submenu:void 0;return e.jsxs(e.Fragment,{children:[e.jsxs("div",{ref:x,id:i,className:"ui-dmc__list",role:"menu","aria-orientation":"vertical","aria-labelledby":u,"aria-label":o,tabIndex:-1,onKeyDown:A,onFocus:D,onBlur:U,onPointerLeave:()=>{C(),x.current?.contains(document.activeElement?.shadowRoot?.activeElement??document.activeElement)&&(document.activeElement?.shadowRoot?.activeElement??document.activeElement)!==x.current&&x.current?.focus({preventScroll:!0})},children:[j&&e.jsx("span",{className:"ui-dmc__glow","aria-hidden":"true","data-danger":j.danger||void 0,style:{transform:`translateY(${j.top}px)`,height:j.height}}),t.length===0&&e.jsx("span",{className:"ui-dmc__empty",children:m}),t.map((s,f)=>{const $=s.checked!==void 0&&!s.submenu,h=$?s.type==="checkbox"?"menuitemcheckbox":"menuitemradio":"menuitem",n=d?.index===f;return e.jsxs(a.Fragment,{children:[s.divider&&f>0&&e.jsx("span",{className:"ui-dmc__sep",role:"separator"}),e.jsxs("div",{className:"ui-dmc__item",role:h,tabIndex:-1,"data-index":f,"aria-checked":$?!!s.checked:void 0,"aria-disabled":s.disabled||void 0,"aria-haspopup":s.submenu?"menu":void 0,"aria-expanded":s.submenu?n:void 0,"aria-controls":s.submenu&&n?`${S}-sub-list`:void 0,"data-danger":s.danger||void 0,"data-rich":s.description?"":void 0,"data-open":n||void 0,onPointerDown:l=>l.preventDefault(),onPointerMove:l=>{const r=l.currentTarget;if(s.disabled){(document.activeElement?.shadowRoot?.activeElement??document.activeElement)!==x.current&&x.current?.focus({preventScroll:!0});return}(document.activeElement?.shadowRoot?.activeElement??document.activeElement)!==r&&r.focus({preventScroll:!0}),s.submenu?n?C():y.current!==f&&I(()=>b(f,!1),90,f):d?y.current!==-1&&I(()=>p(null),220,-1):C()},onClick:l=>M(f,l.detail===0),children:[(s.logo||s.icon)&&e.jsx("span",{className:"ui-dmc__icon","data-logo":s.logo?"":void 0,"aria-hidden":"true",children:s.logo??e.jsx(si,{icon:s.icon})}),e.jsxs("span",{className:"ui-dmc__label",children:[e.jsx("span",{className:"ui-dmc__text",title:s.label,children:s.label}),s.description&&e.jsx("span",{className:"ui-dmc__desc",title:s.description,children:s.description})]}),s.shortcut&&e.jsx("kbd",{className:"ui-dmc__kbd",children:s.shortcut}),s.submenu&&e.jsx("span",{className:"ui-dmc__more","aria-hidden":"true",children:e.jsx(ci,{})}),$&&e.jsx("span",{className:"ui-dmc__check","aria-hidden":"true",children:s.checked&&e.jsx(di,{})})]})]},`${f}-${s.label}`)})]}),d&&F&&e.jsx(ti,{id:`${S}-sub`,listId:`${S}-sub-list`,row:()=>H(d.index),items:F,focus:d.focus,label:t[d.index]?.label,onEnter:()=>C(),onBack:R,onPick:g,onClose:c})]})}function ti({id:i,listId:t,row:m,items:u,focus:o,label:g,onEnter:c,onBack:k,onPick:S,onClose:x}){const j=a.useRef(null);return a.useLayoutEffect(()=>{const z=j.current;if(!z)return;He(z);const d=()=>{const p=m()?.getBoundingClientRect();p&&Ke(z,new DOMRect(p.left-4,p.top-4,p.width+8,p.height+8),"right","start",4)};return d(),window.addEventListener("resize",d),window.addEventListener("scroll",d,!0),()=>{window.removeEventListener("resize",d),window.removeEventListener("scroll",d,!0),Ue(z)}},[]),a.useEffect(()=>{o&&de(he(j.current?.querySelector(".ui-dmc__list")??null)[0])},[o]),e.jsx("div",{ref:j,id:i,className:"ui-dmc__panel","data-sub":"",popover:"manual",onPointerEnter:c,children:e.jsx(qe,{id:t,items:u,label:g,onPick:S,onClose:x,onBack:k})})}const he=i=>i?[...i.querySelectorAll(':scope > [role^="menuitem"]:not([aria-disabled="true"])')]:[];function de(i){i&&(i.focus({preventScroll:!0}),i.scrollIntoView?.({block:"nearest"}))}function ri(i,t){if(!i)return null;const m=i.querySelectorAll("button, [href], input, [tabindex]");for(const u of m)if(!t?.contains(u))return u;return null}const ni=i=>window.setTimeout(()=>{const t=document.activeElement?.shadowRoot?.activeElement??document.activeElement;i?.isConnected&&(!t||t===document.body)&&i.focus({preventScroll:!0})});function He(i){"showPopover"in i&&!i.matches(":popover-open")&&i.showPopover()}function Ue(i){"hidePopover"in i&&i.isConnected&&i.matches(":popover-open")&&i.hidePopover()}function Ke(i,t,m,u,o){i.style.setProperty("--ui-dmc-trigger-w",`${Math.round(t.width)}px`);const c=document.documentElement.clientWidth||window.innerWidth,k=window.innerHeight;i.style.maxHeight="";const S=i.offsetWidth,x=i.offsetHeight,j={bottom:k-t.bottom-o-8,top:t.top-o-8,right:c-t.right-o-8,left:t.left-o-8},z={top:"bottom",bottom:"top",left:"right",right:"left"};let d=m,p=u,E,y;const T=d==="top"||d==="bottom";if(j[d]<(T?x:S)&&j[z[d]]>j[d]&&(d=z[d]),!T&&j[d]<S)d="bottom",E=t.bottom-2,y=Math.min(Math.max(8,t.left+16),c-8-S),i.style.maxHeight=`${Math.max(120,k-E-8)}px`;else if(d==="top"||d==="bottom"){const C=Math.min(x,Math.max(120,j[d]));E=d==="bottom"?t.bottom+o:t.top-o-C,y=p==="start"?t.left:t.right-S,p==="start"&&y+S>c-8&&t.right-S>=8?(p="end",y=t.right-S):p==="end"&&y<8&&t.left+S<=c-8&&(p="start",y=t.left),y=Math.min(Math.max(8,y),c-8-S),x>C&&(i.style.maxHeight=`${C}px`)}else y=d==="right"?t.right+o:t.left-o-S,E=p==="start"?t.top:t.bottom-x,E+x>k-8&&(E=Math.max(8,k-8-x)),E<8&&(E=8),x>k-16&&(i.style.maxHeight=`${k-16}px`);i.style.top=`${Math.round(E)}px`,i.style.left=`${Math.round(y)}px`,i.dataset.side=d,i.dataset.align=p}const oi=i=>Array.isArray(i)&&i.length>0&&i.every(t=>Array.isArray(t)&&typeof t[0]=="string");function si({icon:i}){return oi(i)?e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:i.map(([t,{key:m,...u}],o)=>a.createElement(t,{...u,key:String(m??o)}))}):e.jsx(e.Fragment,{children:i})}function ci(){return e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:e.jsx("path",{d:"M9 6s6 4.42 6 6-6 6-6 6"})})}function di(){return e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:e.jsx("path",{className:"ui-dmc__tick",d:"M5 14 8.5 17.5 19 6.5",pathLength:1})})}const ui=`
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
`;X("d",Object.freeze(Object.defineProperty({__proto__:null,DropdownMenu:Re},Symbol.toStringTag,{value:"Module"})));function li({trigger:i,items:t,align:m="start",side:u="bottom",title:o,header:g,open:c,defaultOpen:k=!1,onOpenChange:S,menuClassName:x,width:j,empty:z="Nothing here yet",className:d,"aria-label":p}){const E=a.useId(),y=`${E}-trigger`,T=`${E}-menu`,C=`${E}-title`,[I,H]=a.useState(k),b=c??I,R=a.useRef(null),M=a.useRef(null),B=a.useRef("first"),A=a.useRef(!b);b||(A.current=!0);const D=a.useRef(y),U=Array.isArray(t)?t.filter(Boolean):[],F=r=>{r!==b&&(c===void 0&&H(r),S?.(r))},s=()=>mi(R.current,M.current),f=r=>{r==="now"&&s()?.focus({preventScroll:!0}),F(!1),r===!0&&fi(s())},$=r=>{B.current=r?.detail?"menu":"first",F(!b)};a.useEffect(()=>{const r=s();r&&(r.id||(r.id=y),r.hasAttribute("aria-haspopup")||r.setAttribute("aria-haspopup","menu"),D.current=r.id)},[]),a.useLayoutEffect(()=>{const r=M.current;if(!b||!r)return;Ve(r);const N=()=>R.current&&Ge(r,R.current.getBoundingClientRect(),u,m,6);N(),window.addEventListener("resize",N),window.addEventListener("scroll",N,!0);const O=typeof ResizeObserver>"u"?null:new ResizeObserver(N);return O?.observe(r),()=>{window.removeEventListener("resize",N),window.removeEventListener("scroll",N,!0),O?.disconnect(),Ye(r)}},[b,u,m]),a.useEffect(()=>{if(!b)return;const r=M.current?.querySelector(":scope > .ui-dm__list"),N=B.current;if(!r||!A.current)return;if(N==="menu")return r.focus({preventScroll:!0});const O=xe(r),_=O.find(L=>L.getAttribute("aria-checked")==="true");ue((N==="last"?O[O.length-1]:_??O[0])??r)},[b]),a.useEffect(()=>{if(!b)return;const r=N=>{N.composedPath().includes(R.current)||f(!1)};return document.addEventListener("pointerdown",r,!0),()=>document.removeEventListener("pointerdown",r,!0)});const h=r=>{b||r.key!=="ArrowDown"&&r.key!=="ArrowUp"||M.current?.contains(r.target)||(r.preventDefault(),B.current=r.key==="ArrowUp"?"last":"first",F(!0))},n=r=>{const N=r.relatedTarget;b&&N&&!R.current?.contains(N)&&f(!1)},l={id:y,"aria-haspopup":"menu","aria-expanded":b,"aria-controls":b?T:void 0,onClick:$};return e.jsxs("span",{ref:R,className:["ui-dm",d].filter(Boolean).join(" "),onKeyDown:h,onBlur:n,children:[e.jsx("style",{href:"ui-dropdown-menu",precedence:"default",children:vi}),i({open:b,toggle:$,triggerProps:l}),b&&e.jsxs("div",{ref:M,className:["ui-dm__panel",x].filter(Boolean).join(" "),popover:"manual","data-side":u,"data-align":m,style:j!=null?{width:j,maxWidth:"calc(100vw - 16px)"}:void 0,children:[g,o&&e.jsx("span",{className:"ui-dm__title",id:C,children:o}),e.jsx(We,{id:T,items:U,empty:z,labelledBy:o?C:p?void 0:D.current,label:o?void 0:p,onPick:()=>f(!0),onClose:f})]})]})}function We({id:i,items:t,empty:m,labelledBy:u,label:o,onPick:g,onClose:c,onBack:k}){const S=a.useId(),x=a.useRef(null),[j,z]=a.useState(null),[d,p]=a.useState(null),E=a.useRef(0),y=a.useRef(null),T=a.useRef({text:"",at:0});a.useEffect(()=>()=>window.clearTimeout(E.current),[]);const C=()=>{window.clearTimeout(E.current),y.current=null},I=(s,f,$)=>{window.clearTimeout(E.current),y.current=$,E.current=window.setTimeout(()=>{y.current=null,s()},f)},H=s=>x.current?.querySelector(`:scope > [data-index="${s}"]`)??null,b=(s,f)=>{C(),p($=>$?.index===s?f?{index:s,focus:f}:$:{index:s,focus:f}),f&&d?.index===s&&ue(xe(document.getElementById(`${S}-sub`)?.querySelector(".ui-dm__list")??null)[0])},R=()=>{const s=d?.index;p(null),s!=null&&ue(H(s))},M=(s,f)=>{const $=t[s];if(!(!$||$.disabled)){if($.submenu){!f&&d?.index===s&&!d.focus?p(null):b(s,f);return}$.onSelect?.(),$.keepOpen||g()}},B=s=>{const f=Date.now();T.current.text=f-T.current.at>700?s:T.current.text+s,T.current.at=f;const $=T.current.text.toLowerCase(),h=xe(x.current),n=h.indexOf(document.activeElement?.shadowRoot?.activeElement??document.activeElement),l=$.length===1?n+1:Math.max(n,0);for(let r=0;r<h.length;r++){const N=h[(l+r)%h.length];if((t[Number(N.dataset.index)]?.label??"").toLowerCase().startsWith($))return ue(N)}},A=s=>{const f=xe(x.current),$=f.indexOf(document.activeElement?.shadowRoot?.activeElement??document.activeElement),h=$>=0?Number(f[$].dataset.index):-1,n=h>=0?t[h]:void 0,l=()=>{s.preventDefault(),s.stopPropagation()},r=N=>{l(),d&&p(null),f.length&&ue(f[(N+f.length)%f.length])};switch(s.key){case"ArrowDown":return r($+1);case"ArrowUp":return r($<0?-1:$-1);case"Home":case"PageUp":return r(0);case"End":case"PageDown":return r(-1);case"ArrowRight":n?.submenu&&(l(),b(h,!0));return;case"ArrowLeft":k&&(l(),k());return;case"Escape":return l(),k?k():c("now");case"Enter":case" ":return l(),s.key===" "&&Date.now()-T.current.at<700?B(" "):M(h,!0);case"Tab":return c("now");default:s.key.length===1&&!s.metaKey&&!s.ctrlKey&&!s.altKey&&(l(),B(s.key))}},D=s=>{const f=s.target;if(f===x.current||f.parentElement!==x.current)return z(null);z({top:f.offsetTop,height:f.offsetHeight,danger:f.hasAttribute("data-danger")})},U=s=>{const f=s.relatedTarget;(!f||f.parentElement!==x.current)&&z(null)},F=d?t[d.index]?.submenu:void 0;return e.jsxs(e.Fragment,{children:[e.jsxs("div",{ref:x,id:i,className:"ui-dm__list",role:"menu","aria-orientation":"vertical","aria-labelledby":u,"aria-label":o,tabIndex:-1,onKeyDown:A,onFocus:D,onBlur:U,onPointerLeave:()=>{C(),x.current?.contains(document.activeElement?.shadowRoot?.activeElement??document.activeElement)&&(document.activeElement?.shadowRoot?.activeElement??document.activeElement)!==x.current&&x.current?.focus({preventScroll:!0})},children:[j&&e.jsx("span",{className:"ui-dm__glow","aria-hidden":"true","data-danger":j.danger||void 0,style:{transform:`translateY(${j.top}px)`,height:j.height}}),t.length===0&&e.jsx("span",{className:"ui-dm__empty",children:m}),t.map((s,f)=>{const $=s.checked!==void 0&&!s.submenu,h=$?s.type==="checkbox"?"menuitemcheckbox":"menuitemradio":"menuitem",n=d?.index===f;return e.jsxs(a.Fragment,{children:[s.divider&&f>0&&e.jsx("span",{className:"ui-dm__sep",role:"separator"}),e.jsxs("div",{className:"ui-dm__item",role:h,tabIndex:-1,"data-index":f,"aria-checked":$?!!s.checked:void 0,"aria-disabled":s.disabled||void 0,"aria-haspopup":s.submenu?"menu":void 0,"aria-expanded":s.submenu?n:void 0,"aria-controls":s.submenu&&n?`${S}-sub-list`:void 0,"data-danger":s.danger||void 0,"data-rich":s.description?"":void 0,"data-open":n||void 0,onPointerDown:l=>l.preventDefault(),onPointerMove:l=>{const r=l.currentTarget;if(s.disabled){(document.activeElement?.shadowRoot?.activeElement??document.activeElement)!==x.current&&x.current?.focus({preventScroll:!0});return}(document.activeElement?.shadowRoot?.activeElement??document.activeElement)!==r&&r.focus({preventScroll:!0}),s.submenu?n?C():y.current!==f&&I(()=>b(f,!1),90,f):d?y.current!==-1&&I(()=>p(null),220,-1):C()},onClick:l=>M(f,l.detail===0),children:[(s.logo||s.icon)&&e.jsx("span",{className:"ui-dm__icon","data-logo":s.logo?"":void 0,"aria-hidden":"true",children:s.logo??e.jsx(xi,{icon:s.icon})}),e.jsxs("span",{className:"ui-dm__label",children:[e.jsx("span",{className:"ui-dm__text",title:s.label,children:s.label}),s.description&&e.jsx("span",{className:"ui-dm__desc",title:s.description,children:s.description})]}),s.shortcut&&e.jsx("kbd",{className:"ui-dm__kbd",children:s.shortcut}),s.submenu&&e.jsx("span",{className:"ui-dm__more","aria-hidden":"true",children:e.jsx(gi,{})}),$&&e.jsx("span",{className:"ui-dm__check","aria-hidden":"true",children:s.checked&&e.jsx(bi,{})})]})]},`${f}-${s.label}`)})]}),d&&F&&e.jsx(pi,{id:`${S}-sub`,listId:`${S}-sub-list`,row:()=>H(d.index),items:F,focus:d.focus,label:t[d.index]?.label,onEnter:()=>C(),onBack:R,onPick:g,onClose:c})]})}function pi({id:i,listId:t,row:m,items:u,focus:o,label:g,onEnter:c,onBack:k,onPick:S,onClose:x}){const j=a.useRef(null);return a.useLayoutEffect(()=>{const z=j.current;if(!z)return;Ve(z);const d=()=>{const p=m()?.getBoundingClientRect();p&&Ge(z,new DOMRect(p.left-4,p.top-4,p.width+8,p.height+8),"right","start",4)};return d(),window.addEventListener("resize",d),window.addEventListener("scroll",d,!0),()=>{window.removeEventListener("resize",d),window.removeEventListener("scroll",d,!0),Ye(z)}},[]),a.useEffect(()=>{o&&ue(xe(j.current?.querySelector(".ui-dm__list")??null)[0])},[o]),e.jsx("div",{ref:j,id:i,className:"ui-dm__panel","data-sub":"",popover:"manual",onPointerEnter:c,children:e.jsx(We,{id:t,items:u,label:g,onPick:S,onClose:x,onBack:k})})}const xe=i=>i?[...i.querySelectorAll(':scope > [role^="menuitem"]:not([aria-disabled="true"])')]:[];function ue(i){i&&(i.focus({preventScroll:!0}),i.scrollIntoView?.({block:"nearest"}))}function mi(i,t){if(!i)return null;const m=i.querySelectorAll("button, [href], input, [tabindex]");for(const u of m)if(!t?.contains(u))return u;return null}const fi=i=>window.setTimeout(()=>{const t=document.activeElement?.shadowRoot?.activeElement??document.activeElement;i?.isConnected&&(!t||t===document.body)&&i.focus({preventScroll:!0})});function Ve(i){"showPopover"in i&&!i.matches(":popover-open")&&i.showPopover()}function Ye(i){"hidePopover"in i&&i.isConnected&&i.matches(":popover-open")&&i.hidePopover()}function Ge(i,t,m,u,o){i.style.setProperty("--ui-dm-trigger-w",`${Math.round(t.width)}px`);const c=document.documentElement.clientWidth||window.innerWidth,k=window.innerHeight;i.style.maxHeight="";const S=i.offsetWidth,x=i.offsetHeight,j={bottom:k-t.bottom-o-8,top:t.top-o-8,right:c-t.right-o-8,left:t.left-o-8},z={top:"bottom",bottom:"top",left:"right",right:"left"};let d=m,p=u,E,y;const T=d==="top"||d==="bottom";if(j[d]<(T?x:S)&&j[z[d]]>j[d]&&(d=z[d]),!T&&j[d]<S)d="bottom",E=t.bottom-2,y=Math.min(Math.max(8,t.left+16),c-8-S),i.style.maxHeight=`${Math.max(120,k-E-8)}px`;else if(d==="top"||d==="bottom"){const C=Math.min(x,Math.max(120,j[d]));E=d==="bottom"?t.bottom+o:t.top-o-C,y=p==="start"?t.left:t.right-S,p==="start"&&y+S>c-8&&t.right-S>=8?(p="end",y=t.right-S):p==="end"&&y<8&&t.left+S<=c-8&&(p="start",y=t.left),y=Math.min(Math.max(8,y),c-8-S),x>C&&(i.style.maxHeight=`${C}px`)}else y=d==="right"?t.right+o:t.left-o-S,E=p==="start"?t.top:t.bottom-x,E+x>k-8&&(E=Math.max(8,k-8-x)),E<8&&(E=8),x>k-16&&(i.style.maxHeight=`${k-16}px`);i.style.top=`${Math.round(E)}px`,i.style.left=`${Math.round(y)}px`,i.dataset.side=d,i.dataset.align=p}const hi=i=>Array.isArray(i)&&i.length>0&&i.every(t=>Array.isArray(t)&&typeof t[0]=="string");function xi({icon:i}){return hi(i)?e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:i.map(([t,{key:m,...u}],o)=>a.createElement(t,{...u,key:String(m??o)}))}):e.jsx(e.Fragment,{children:i})}function gi(){return e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:e.jsx("path",{d:"M9 6s6 4.42 6 6-6 6-6 6"})})}function bi(){return e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:e.jsx("path",{className:"ui-dm__tick",d:"M5 14 8.5 17.5 19 6.5",pathLength:1})})}const vi=`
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
`;X("a",Object.freeze(Object.defineProperty({__proto__:null,DropdownMenu:li},Symbol.toStringTag,{value:"Module"})));const _i=[{name:"Jonas Weber",email:"jonas@northwind.io"},{name:"Lena Hart",email:"lena@northwind.io"},{name:"Finance team",email:"billing@northwind.io"}],ge=i=>i.name.trim().split(/\s+/)[0]??"",wi=i=>i.trim().split(/\s+/).map(t=>t.match(/[\p{L}\p{N}]/u)?.[0]??"").join("").slice(0,2).toUpperCase(),Xe=i=>i.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),yi={name:"",email:""},ki=[{id:"friendly",label:"Friendly",body:i=>`Hi ${ge(i)}, a heads-up that your Growth plan renews on October 9 for $8,900 a year. If you'd like to add seats or switch to monthly billing, you can review the quote here:`},{id:"short",label:"Short",body:i=>`Hi ${ge(i)}, your Growth plan renews on October 9 ($8,900/year). Quote for changes:`},{id:"formal",label:"Formal",body:i=>`Dear ${i.name}, this is a reminder that your Growth subscription is scheduled to renew on October 9 at $8,900 per year. Should you wish to adjust seats or billing, please review the attached quote:`}];function ji({reference:i="SUB-1182",account:t="Northwind Logistics",amount:m="$8,900",status:u="Renews in 5 days",agent:o="Renewal agent",contacts:g=_i,attachment:c="Renewal-quote.pdf",tones:k=ki,link:S={label:"Review quote",href:"#"},onSend:x,onDiscard:j,className:z}){const[d,p]=a.useState(g[0]??yi),[E,y]=a.useState(c),[T,C]=a.useState(k[0]?.id??""),[I,H]=a.useState(null),[b,R]=a.useState(!1),[M,B]=a.useState(!1),[A,D]=a.useState("draft"),[U,F]=a.useState(0),s=a.useRef(null),f=Ni(s),$=a.useRef(null),h=a.useRef(null),n=a.useRef([]),l=k.find(v=>v.id===T)?.body(d)??"",r=I??l;a.useEffect(()=>()=>n.current.forEach(v=>window.clearTimeout(v)),[]),a.useEffect(()=>{if(!M)return;const v=V=>{h.current?.contains(V.target)||B(!1)},W=V=>V.key==="Escape"&&B(!1);return document.addEventListener("pointerdown",v),document.addEventListener("keydown",W),()=>{document.removeEventListener("pointerdown",v),document.removeEventListener("keydown",W)}},[M]),a.useLayoutEffect(()=>{const v=$.current;v&&(v.style.height="auto",v.style.height=`${v.scrollHeight}px`)},[b,r]);const N=()=>{H(r),R(!0),requestAnimationFrame(()=>{const v=$.current;v&&(v.focus(),v.setSelectionRange(v.value.length,v.value.length))})},O=v=>{v===T&&I===null||(C(v),H(null),R(!1),F(W=>W+1))},_=v=>{p(v),B(!1);const W=d.name.trim(),V=[W&&Xe(W),ge(d)&&`\\b${Xe(ge(d))}\\b`].filter(Boolean);I!==null&&V.length&&H(I.replace(new RegExp(V.join("|"),"g"),Q=>Q===W?v.name.trim():ge(v)))},L=()=>{A!=="draft"||!d.email||(R(!1),D("sending"),n.current.push(window.setTimeout(()=>{D("sent"),x?.({to:d,body:`${r} ${S.label}: ${S.href}`,attachment:E})},900)))},P=()=>{R(!1),D("discarded"),j?.()},q=()=>D("draft"),Y=A==="draft"||A==="sending",G=A==="sent"?{text:"Sent",tone:"ok"}:A==="discarded"?{text:"Discarded",tone:"muted"}:{text:"Ready for review",tone:"ok"};return e.jsxs("div",{className:["ui-edc",z].filter(Boolean).join(" "),"data-phase":A,children:[e.jsx("style",{href:"ui-email-draft-clean",precedence:"default",children:Ei}),e.jsxs("div",{className:"ui-edc__record",children:[e.jsxs("div",{className:"ui-edc__ref",children:[e.jsx("span",{className:"ui-edc__id",title:i,children:i}),u&&e.jsx("span",{className:"ui-edc__status",dir:"auto",title:u,children:u}),e.jsx("span",{className:"ui-edc__amount",children:m})]}),e.jsx("span",{className:"ui-edc__account",dir:"auto",children:t})]}),e.jsx("div",{className:"ui-edc__outer",ref:f,"data-menu":M?"":void 0,children:e.jsx("div",{ref:s,children:Y?e.jsxs("div",{className:"ui-edc__draft","data-sending":A==="sending"?"":void 0,children:[e.jsxs("div",{className:"ui-edc__meta",children:[e.jsxs("div",{className:"ui-edc__to",ref:h,children:[e.jsx("span",{className:"ui-edc__label",children:"To"}),d.email?e.jsxs("button",{type:"button",className:"ui-edc__recipient","aria-haspopup":"listbox","aria-expanded":M,title:`${d.name} <${d.email}>`,onClick:()=>B(v=>!v),children:[e.jsx("span",{className:"ui-edc__name",dir:"auto",children:d.name}),e.jsx("span",{className:"ui-edc__email",children:d.email}),e.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:e.jsx("path",{d:"m8 10 4 4 4-4"})})]}):e.jsx("span",{className:"ui-edc__email",children:"No recipient"}),M&&e.jsx("ul",{className:"ui-edc__menu",role:"listbox","aria-label":"Recipient",children:g.map((v,W)=>e.jsx("li",{children:e.jsxs("button",{type:"button",role:"option","aria-selected":v.email===d.email,onClick:()=>_(v),children:[e.jsx("span",{className:"ui-edc__avatar","aria-hidden":"true",children:wi(v.name)}),e.jsxs("span",{className:"ui-edc__menu-text",dir:"auto",children:[v.name,e.jsx("small",{children:v.email})]}),v.email===d.email&&e.jsx("svg",{className:"ui-edc__tick",viewBox:"0 0 24 24","aria-hidden":"true",children:e.jsx("path",{d:"m6 12.5 4 4 8-9"})})]})},`${v.email}-${W}`))})]}),E?e.jsxs("span",{className:"ui-edc__file",children:[e.jsx(be,{children:e.jsx("path",{d:"m15.5 7.5-6.4 6.4a1.8 1.8 0 0 0 2.5 2.5l6.7-6.7a3.5 3.5 0 0 0-5-5l-6.9 6.9a5.2 5.2 0 0 0 7.4 7.4l6-6"})}),e.jsx("span",{className:"ui-edc__file-name",title:E,children:E}),e.jsx("button",{type:"button","aria-label":`Remove ${E}`,onClick:()=>y(null),children:e.jsx(be,{children:e.jsx("path",{d:"M7 7l10 10M17 7 7 17"})})})]}):c&&e.jsxs("button",{type:"button",className:"ui-edc__attach",onClick:()=>y(c),children:[e.jsx(be,{children:e.jsx("path",{d:"M12 6v12M6 12h12"})}),e.jsxs("span",{className:"ui-edc__file-name",title:c,children:["Attach ",c]})]})]}),e.jsx("div",{className:"ui-edc__body",children:b?e.jsx("textarea",{ref:$,className:"ui-edc__edit",dir:"auto",value:I??"",onChange:v=>H(v.target.value),onKeyDown:v=>{v.key==="Enter"&&(v.metaKey||v.ctrlKey)&&(v.preventDefault(),L()),v.key==="Escape"&&R(!1)},onBlur:()=>R(!1),"aria-label":"Email text"}):e.jsxs("p",{className:"ui-edc__text",dir:"auto",onClick:N,title:"Click to edit",children:[r," ",e.jsx("a",{href:S.href,onClick:v=>v.stopPropagation(),children:S.label})]},U)}),e.jsxs("div",{className:"ui-edc__tune",children:[e.jsxs("div",{className:"ui-edc__tones",role:"group","aria-label":"Tone",children:[k.map(v=>e.jsx("button",{type:"button","aria-pressed":T===v.id&&I===null,onClick:()=>O(v.id),children:v.label},v.id)),e.jsx("button",{type:"button",className:"ui-edc__edit-btn","aria-pressed":b,"aria-label":"Edit text",onClick:N,children:e.jsx(be,{children:e.jsx("path",{d:"M14.5 5.5 18.5 9.5M5 19l1-4L15.5 5.5l4 4L10 19l-5 0Z"})})})]}),e.jsx("span",{className:"ui-edc__hint",children:"⌘ Enter to send"})]})]}):e.jsxs("div",{className:"ui-edc__receipt",role:"status",children:[e.jsx("span",{className:"ui-edc__receipt-icon","data-tone":A==="sent"?"ok":"muted","aria-hidden":"true",children:e.jsx(be,{children:A==="sent"?e.jsx("path",{d:"m6 12.5 4 4 8-9"}):e.jsx("path",{d:"M7 7l10 10M17 7 7 17"})})}),e.jsx("span",{className:"ui-edc__receipt-text",children:A==="sent"?e.jsxs(e.Fragment,{children:["Sent to ",e.jsx("b",{dir:"auto",children:d.name}),E?` with ${E}`:""]}):"Draft discarded"}),e.jsx("button",{type:"button",className:"ui-edc__undo",onClick:q,children:"Undo"})]})})}),e.jsxs("div",{className:"ui-edc__foot",children:[e.jsx("span",{className:"ui-edc__agent",title:o,children:o}),e.jsx("span",{className:"ui-edc__badge","data-tone":G.tone,children:G.text},G.text),Y&&e.jsxs("div",{className:"ui-edc__buttons",children:[e.jsx("button",{type:"button",className:"ui-edc__secondary",onClick:P,disabled:A==="sending",children:"Discard"}),e.jsx("button",{type:"button",className:"ui-edc__primary",onClick:L,disabled:A==="sending"||!d.email,children:A==="sending"?e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"ui-edc__spinner","aria-hidden":"true"}),"Sending"]}):"Send email"})]})]})]})}const be=({children:i})=>e.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:i});function Ni(i){const t=a.useRef(null);return a.useLayoutEffect(()=>{const m=t.current,u=i.current;if(!m||!u)return;const o=()=>{m.style.height=`${u.offsetHeight}px`};o();const g=new ResizeObserver(o);g.observe(u);const c=requestAnimationFrame(()=>m.setAttribute("data-smooth",""));return()=>{g.disconnect(),cancelAnimationFrame(c)}},[i]),t}const Ei=`
/* Colors and motion as variables – override them on .ui-edc */
.ui-edc {
  --ui-edc-card: #ffffff;
  --ui-edc-strong: #000000;
  --ui-edc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-edc-text: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-edc-muted: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-edc-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.27));
  --ui-edc-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-edc-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-edc-fill: rgba(0, 0, 0, 0.06);
  --ui-edc-wash: var(--aui-subtle, rgba(0, 0, 0, 0.03));
  --ui-edc-solid: var(--aui-primary, rgba(0, 0, 0, 0.88));
  --ui-edc-on-solid: var(--aui-on-primary, #fcfcfc);
  --ui-edc-accent: rgba(0, 96, 226, 0.765);
  --ui-edc-ok: var(--aui-success, #1e8a4f);
  --ui-edc-ok-bg: color-mix(in srgb, var(--aui-green, #5fc88a) 8%, transparent);
  --ui-edc-warn: #b48906;
  --ui-edc-warn-bg: color-mix(in srgb, var(--aui-amber, #e8b000) 12%, transparent);
  /* Strokes are shadows: a 0.5px hairline plus a soft lift */
  --ui-edc-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-edc-shadow-pop: var(--aui-shadow-popover, 0 0 0 0.5px rgba(0, 0, 0, 0.08), 0 12px 28px -10px rgba(0, 0, 0, 0.16), 0 1px 2px 0 rgba(0, 0, 0, 0.05));
  --ui-edc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-edc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  position: relative;
  box-sizing: border-box;
  container-type: inline-size;
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 480px;
  border-radius: var(--aui-radius-lg, 10px);
  background: var(--aui-surface, var(--ui-edc-card));
  box-shadow: var(--aui-shadow-card, var(--ui-edc-shadow));
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  color: var(--ui-edc-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-edc *, .ui-edc *::before, .ui-edc *::after { box-sizing: border-box; }
:where(.ui-edc) button {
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
.ui-edc button:focus-visible, .ui-edc a:focus-visible { outline: 2px solid var(--ui-edc-focus); outline-offset: 2px; }
:where(.ui-edc) svg {
  display: block;
  width: 16px;
  height: 16px;
  flex: none;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.6;
  stroke-linecap: round;
  stroke-linejoin: round;
}

/* ---------- The record, heading the card ---------- */

.ui-edc__record { display: grid; padding: 12px 16px; border-bottom: 0.5px solid var(--ui-edc-line); }
.ui-edc__ref { display: flex; align-items: center; gap: 8px; min-width: 0; }
/* The status gives way first, then the reference – the amount never does */
.ui-edc__id { flex: 0 1 auto; min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; font-size: 15px; font-weight: 500; line-height: 24px; color: var(--ui-edc-strong); }
.ui-edc__status {
  flex: 0 100 auto;
  min-width: 0;
  overflow: hidden;
  padding: 2px 6px;
  border-radius: var(--aui-radius-sm, 5px);
  background: var(--ui-edc-warn-bg);
  font-size: 12px;
  font-weight: 500;
  line-height: 16px;
  color: var(--ui-edc-warn);
  white-space: nowrap;
  text-overflow: ellipsis;
}
.ui-edc__amount {
  flex: none;
  margin-left: auto;
  font-size: 15px;
  font-weight: 500;
  line-height: 24px;
  font-variant-numeric: tabular-nums;
  color: var(--ui-edc-strong);
}
.ui-edc__account { overflow-wrap: anywhere; font-size: 12px; line-height: 16px; color: var(--ui-edc-text); }

/* ---------- The email: only this part changes height ---------- */

.ui-edc__outer { position: relative; overflow: hidden; overflow: clip; }
/* The recipient menu may reach out of the card while it's open – the height doesn't move then */
.ui-edc__outer[data-menu] { overflow: visible; z-index: 2; }
.ui-edc__outer[data-smooth] { transition: height 360ms var(--ui-edc-ease); }

.ui-edc__draft { animation: ui-edc-in 320ms var(--ui-edc-ease) both; transition: opacity 220ms ease; }
.ui-edc__draft[data-sending] { opacity: 0.6; pointer-events: none; }

.ui-edc__meta {
  display: flex;
  min-width: 0;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 12px 10px 16px;
  border-bottom: 0.5px solid var(--ui-edc-line);
}
.ui-edc__to { position: relative; display: flex; align-items: center; gap: 8px; min-width: 0; }
.ui-edc__label { flex: none; font-size: 13px; color: var(--ui-edc-muted); }
/* Recipient: the button-switch look – a hairline, the address in gray */
.ui-edc__recipient {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  height: 28px;
  padding: 0 6px 0 10px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  box-shadow: inset 0 0 0 0.5px var(--ui-edc-line);
  font-size: 13px;
  font-weight: 500;
  white-space: nowrap;
  color: var(--ui-edc-ink);
  transition: background-color 160ms ease;
}
.ui-edc__recipient:hover,
.ui-edc__recipient[aria-expanded="true"] { background: var(--ui-edc-wash); }
/* A long name shortens; the address gives way before it */
.ui-edc__name { flex: 0 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.ui-edc__email { flex: 0 100 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; font-weight: 400; color: var(--ui-edc-muted); }
.ui-edc__recipient svg { color: var(--ui-edc-icon); transition: transform 220ms var(--ui-edc-ease); }
.ui-edc__recipient[aria-expanded="true"] svg { transform: rotate(180deg); }

/* Recipient menu: a white popover */
.ui-edc__menu {
  position: absolute;
  top: calc(100% + 6px);
  left: 26px;
  z-index: 5;
  display: grid;
  gap: 2px;
  width: 260px;
  max-width: calc(100cqw - 40px);
  max-height: 288px;
  overflow-y: auto;
  overscroll-behavior: contain;
  margin: 0;
  padding: 4px;
  list-style: none;
  border-radius: var(--aui-radius-lg, 10px);
  background: var(--aui-overlay, var(--ui-edc-card));
  box-shadow: var(--ui-edc-shadow-pop);
  animation: ui-edc-menu 200ms var(--ui-edc-ease) both;
  transform-origin: top left;
}
.ui-edc__menu button {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 6px 8px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  text-align: left;
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-edc-ink);
}
.ui-edc__menu button:hover { background: var(--ui-edc-fill); }
.ui-edc__avatar {
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  flex: none;
  border-radius: 6px;
  background: var(--ui-edc-fill);
  font-size: 10px;
  font-weight: 500;
  letter-spacing: 0.5px;
  color: var(--ui-edc-text);
}
.ui-edc__menu-text { display: grid; flex: 1; min-width: 0; overflow-wrap: anywhere; }
.ui-edc__menu-text small { overflow: hidden; font-size: 12px; line-height: 16px; white-space: nowrap; text-overflow: ellipsis; color: var(--ui-edc-muted); }
.ui-edc__tick { color: var(--ui-edc-accent); stroke-width: 1.8; }

/* Attachment */
.ui-edc__file {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  font-size: 13px;
  white-space: nowrap;
  color: var(--ui-edc-text);
}
.ui-edc__file > svg { color: var(--ui-edc-icon); }
.ui-edc__file-name { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.ui-edc__file button {
  display: grid;
  place-items: center;
  flex: none;
  width: 24px;
  height: 24px;
  margin-left: -2px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  color: var(--ui-edc-icon);
  transition: background-color 160ms ease, color 160ms ease;
}
.ui-edc__file button svg { width: 14px; height: 14px; }
.ui-edc__file button:hover { background: var(--ui-edc-wash); color: var(--ui-edc-ink); }
.ui-edc__attach {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  height: 28px;
  padding: 0 8px 0 6px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  font-size: 13px;
  white-space: nowrap;
  color: var(--ui-edc-text);
  transition: background-color 160ms ease, color 160ms ease;
  animation: ui-edc-fade 220ms ease both;
}
.ui-edc__attach svg { color: var(--ui-edc-icon); }
.ui-edc__attach:hover { background: var(--ui-edc-wash); color: var(--ui-edc-ink); }

/* Body */
.ui-edc__body { padding: 14px 16px 2px; }
.ui-edc__text {
  margin: -4px -6px;
  padding: 4px 6px;
  border-radius: calc(var(--aui-radius, 7px) - 1px);
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-edc-ink);
  white-space: pre-line;
  overflow-wrap: anywhere;
  cursor: text;
  transition: background-color 160ms ease;
  animation: ui-edc-fade 280ms ease both;
}
.ui-edc__text:hover { background: var(--ui-edc-wash); }
.ui-edc__text a {
  color: var(--ui-edc-strong);
  font-weight: 500;
  text-decoration: underline;
  text-decoration-color: var(--ui-edc-faint);
  text-decoration-thickness: 1px;
  text-underline-offset: 3px;
  transition: text-decoration-color 160ms ease;
}
.ui-edc__text a:hover { text-decoration-color: currentColor; }
.ui-edc__edit {
  display: block;
  width: calc(100% + 12px);
  margin: -4px -6px;
  padding: 4px 6px;
  border: 0;
  border-radius: calc(var(--aui-radius, 7px) - 1px);
  background: var(--ui-edc-wash);
  box-shadow: inset 0 0 0 0.5px var(--ui-edc-line);
  outline: none;
  resize: none;
  overflow: hidden;
  font: inherit;
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-edc-strong);
  caret-color: var(--ui-edc-accent);
}

/* Tones and the pencil */
.ui-edc__tune {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 14px 12px 14px 16px;
}
.ui-edc__tones { display: flex; flex-wrap: wrap; align-items: center; gap: 4px; min-width: 0; }
.ui-edc__tones button {
  display: inline-flex;
  align-items: center;
  height: 28px;
  padding: 4px 10px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  box-shadow: inset 0 0 0 0.5px var(--ui-edc-line);
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  white-space: nowrap;
  color: var(--ui-edc-text);
  transition: background-color 160ms ease, color 160ms ease;
}
.ui-edc__tones button:hover { background: var(--ui-edc-wash); color: var(--ui-edc-ink); }
.ui-edc__tones button[aria-pressed="true"] { background: var(--ui-edc-fill); color: var(--ui-edc-ink); }
/* Edit: a ghost icon button */
.ui-edc__tones .ui-edc__edit-btn {
  justify-content: center;
  width: 28px;
  margin-left: 4px;
  padding: 0;
  box-shadow: none;
  color: var(--ui-edc-icon);
}
.ui-edc__tones .ui-edc__edit-btn:hover { color: var(--ui-edc-ink); }
.ui-edc__tones .ui-edc__edit-btn[aria-pressed="true"] { background: var(--ui-edc-fill); color: var(--ui-edc-ink); }
.ui-edc__hint { flex: none; font-size: 12px; line-height: 16px; white-space: nowrap; color: var(--ui-edc-faint); }

/* ---------- Receipt after send / discard ---------- */

.ui-edc__receipt {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 12px 12px 16px;
  font-size: 13px;
  color: var(--ui-edc-text);
  animation: ui-edc-in 320ms var(--ui-edc-ease) both;
}
.ui-edc__receipt b { font-weight: 500; color: var(--ui-edc-strong); }
.ui-edc__receipt-icon {
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  flex: none;
  border-radius: 6px;
  background: var(--ui-edc-fill);
  color: var(--ui-edc-icon);
}
.ui-edc__receipt-icon[data-tone="ok"] { background: var(--ui-edc-ok-bg); color: var(--ui-edc-ok); }
.ui-edc__receipt-icon svg { width: 14px; height: 14px; stroke-width: 2; }
.ui-edc__receipt-text { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ui-edc__undo {
  flex: none;
  height: 28px;
  padding: 0 10px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  font-size: 13px;
  font-weight: 500;
  color: var(--ui-edc-ink);
  transition: background-color 160ms ease;
}
.ui-edc__undo:hover { background: var(--ui-edc-wash); }

/* ---------- The last row ---------- */

/* Discard and Send drop to their own row when the row runs out of room */
.ui-edc__foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  min-height: 48px;
  padding: 10px 10px 10px 16px;
  border-top: 0.5px solid var(--ui-edc-line);
}
.ui-edc__agent { min-width: 0; overflow: hidden; font-size: 13px; white-space: nowrap; text-overflow: ellipsis; color: var(--ui-edc-ink); }
.ui-edc__badge {
  flex: none;
  padding: 2px 6px;
  border-radius: var(--aui-radius-sm, 5px);
  font-size: 12px;
  font-weight: 500;
  line-height: 16px;
  white-space: nowrap;
  animation: ui-edc-fade 260ms ease both;
}
.ui-edc__badge[data-tone="ok"] { background: var(--ui-edc-ok-bg); color: var(--ui-edc-ok); }
.ui-edc__badge[data-tone="muted"] { background: var(--ui-edc-fill); color: var(--ui-edc-text); }
.ui-edc__buttons { display: flex; flex: none; gap: 8px; margin-left: auto; }
.ui-edc__secondary,
.ui-edc__primary {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 28px;
  padding: 0 10px;
  border-radius: calc(var(--aui-radius, 7px) - 1px);
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  white-space: nowrap;
  transition: background-color 160ms ease, box-shadow 160ms ease, transform 160ms var(--ui-edc-ease);
}
/* Discard: white with the card's hairline shadow */
.ui-edc__secondary { background: var(--ui-edc-card); box-shadow: var(--ui-edc-shadow); color: var(--ui-edc-strong); }
.ui-edc__secondary:hover:not(:disabled) { background: linear-gradient(var(--ui-edc-wash), var(--ui-edc-wash)), var(--ui-edc-card); }
/* Send: the dark chip */
.ui-edc__primary { background: var(--ui-edc-solid); color: var(--ui-edc-on-solid); }
.ui-edc__primary:hover:not(:disabled) { background: var(--ui-edc-strong); }
.ui-edc__secondary:disabled, .ui-edc__primary:disabled { cursor: default; }
.ui-edc__secondary:not(:disabled):active, .ui-edc__primary:not(:disabled):active { transform: scale(0.97); }
.ui-edc__spinner {
  width: 12px;
  height: 12px;
  border: 1.5px solid color-mix(in srgb, var(--ui-edc-on-solid) 30%, transparent);
  border-top-color: var(--ui-edc-on-solid);
  border-radius: 50%;
  animation: ui-edc-spin 700ms linear infinite;
}

@keyframes ui-edc-in { from { opacity: 0; transform: translateY(4px); } }
@keyframes ui-edc-fade { from { opacity: 0; } }
@keyframes ui-edc-menu { from { opacity: 0; transform: scale(0.97) translateY(-4px); } }
@keyframes ui-edc-spin { to { transform: rotate(360deg); } }

/* Narrow containers (phones): the address, hint and author step back */
@container (max-width: 440px) {
  .ui-edc__email, .ui-edc__hint { display: none; }
}
@container (max-width: 380px) {
  .ui-edc__record { padding: 12px 14px; }
  .ui-edc__meta, .ui-edc__tune, .ui-edc__receipt, .ui-edc__foot { padding-left: 14px; }
  .ui-edc__body { padding-left: 14px; padding-right: 14px; }
  .ui-edc[data-phase="draft"] .ui-edc__agent,
  .ui-edc[data-phase="sending"] .ui-edc__agent { display: none; }
  .ui-edc__tones { gap: 2px; }
  .ui-edc__tones button { padding: 4px 8px; }
  .ui-edc__tones .ui-edc__edit-btn { margin-left: 2px; }
}
/* Touch screens: taller hit targets */
@media (pointer: coarse) {
  .ui-edc__recipient, .ui-edc__tones button, .ui-edc__secondary, .ui-edc__primary, .ui-edc__undo, .ui-edc__attach { height: 34px; }
  .ui-edc__tones .ui-edc__edit-btn { width: 34px; }
  .ui-edc__file button { width: 30px; height: 30px; }
  .ui-edc__menu button { padding: 9px 8px; }
}
@media (prefers-reduced-motion: reduce) {
  .ui-edc__outer[data-smooth] { transition: none; }
  .ui-edc__draft, .ui-edc__receipt, .ui-edc__text, .ui-edc__badge, .ui-edc__menu, .ui-edc__attach { animation: none; }
}

/* Text fields: no focus box while typing – also against global :focus-visible rules of the host page */
.ui-edc input:not([type="checkbox"]):not([type="radio"]):focus-visible,
.ui-edc textarea:focus-visible,
.ui-edc [contenteditable]:focus-visible { outline: none; }

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-edc {
  --ui-edc-card: #1c1c1e;
  --ui-edc-strong: #ffffff;
  --ui-edc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-edc-text: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-edc-muted: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-edc-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.3));
  --ui-edc-icon: var(--aui-muted, rgba(255, 255, 255, 0.5));
  --ui-edc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-edc-fill: rgba(255, 255, 255, 0.08);
  --ui-edc-wash: var(--aui-subtle, rgba(255, 255, 255, 0.04));
  --ui-edc-solid: var(--aui-primary, rgba(255, 255, 255, 0.92));
  --ui-edc-on-solid: var(--aui-on-primary, #161618);
  --ui-edc-accent: var(--aui-blue, #4fb0fe);
  --ui-edc-ok: var(--aui-green, #5fc88a);
  --ui-edc-ok-bg: color-mix(in srgb, var(--aui-green, #7dcf9f) 14%, transparent);
  --ui-edc-warn: var(--aui-amber, #e6c24d);
  --ui-edc-warn-bg: color-mix(in srgb, var(--aui-amber, #e6c24d) 14%, transparent);
  --ui-edc-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-edc-shadow-pop: var(--aui-shadow-popover, 0 0 0 0.5px rgba(255, 255, 255, 0.12), 0 12px 28px -10px rgba(0, 0, 0, 0.6));
  --ui-edc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
:where(.dark, [data-theme="dark"]) .ui-edc__primary:hover:not(:disabled) { background: #ffffff; }
`;X("e",Object.freeze(Object.defineProperty({__proto__:null,EmailDraft:ji},Symbol.toStringTag,{value:"Module"})));const Si=[{name:"Jonas Weber",email:"jonas@northwind.io"},{name:"Lena Hart",email:"lena@northwind.io"},{name:"Finance team",email:"billing@northwind.io"}],ve=i=>i.name.trim().split(/\s+/)[0]??"",$i=i=>i.trim().split(/\s+/).map(t=>t.match(/[\p{L}\p{N}]/u)?.[0]??"").join("").slice(0,2).toUpperCase(),Ze=i=>i.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),zi={name:"",email:""},Ti=[{id:"friendly",label:"Friendly",body:i=>`Hi ${ve(i)}, a heads-up that your Growth plan renews on October 9 for $8,900 a year. If you'd like to add seats or switch to monthly billing, you can review the quote here:`},{id:"short",label:"Short",body:i=>`Hi ${ve(i)}, your Growth plan renews on October 9 ($8,900/year). Quote for changes:`},{id:"formal",label:"Formal",body:i=>`Dear ${i.name}, this is a reminder that your Growth subscription is scheduled to renew on October 9 at $8,900 per year. Should you wish to adjust seats or billing, please review the attached quote:`}];function Ci({reference:i="SUB-1182",account:t="Northwind Logistics",amount:m="$8,900",status:u="Renews in 5 days",agent:o="Renewal agent",contacts:g=Si,attachment:c="Renewal-quote.pdf",tones:k=Ti,link:S={label:"Review quote",href:"#"},onSend:x,onDiscard:j,className:z}){const[d,p]=a.useState(g[0]??zi),[E,y]=a.useState(c),[T,C]=a.useState(k[0]?.id??""),[I,H]=a.useState(null),[b,R]=a.useState(!1),[M,B]=a.useState(!1),[A,D]=a.useState("draft"),[U,F]=a.useState(0),s=a.useRef(null),f=Ri(s),$=a.useRef(null),h=a.useRef(null),n=a.useRef([]),l=k.find(v=>v.id===T)?.body(d)??"",r=I??l;a.useEffect(()=>()=>n.current.forEach(v=>window.clearTimeout(v)),[]),a.useEffect(()=>{if(!M)return;const v=V=>{h.current?.contains(V.target)||B(!1)},W=V=>V.key==="Escape"&&B(!1);return document.addEventListener("pointerdown",v),document.addEventListener("keydown",W),()=>{document.removeEventListener("pointerdown",v),document.removeEventListener("keydown",W)}},[M]),a.useLayoutEffect(()=>{const v=$.current;v&&(v.style.height="auto",v.style.height=`${v.scrollHeight}px`)},[b,r]);const N=()=>{H(r),R(!0),requestAnimationFrame(()=>{const v=$.current;v&&(v.focus(),v.setSelectionRange(v.value.length,v.value.length))})},O=v=>{v===T&&I===null||(C(v),H(null),R(!1),F(W=>W+1))},_=v=>{p(v),B(!1);const W=d.name.trim(),V=[W&&Ze(W),ve(d)&&`\\b${Ze(ve(d))}\\b`].filter(Boolean);I!==null&&V.length&&H(I.replace(new RegExp(V.join("|"),"g"),Q=>Q===W?v.name.trim():ve(v)))},L=()=>{A!=="draft"||!d.email||(R(!1),D("sending"),n.current.push(window.setTimeout(()=>{D("sent"),x?.({to:d,body:`${r} ${S.label}: ${S.href}`,attachment:E})},900)))},P=()=>{R(!1),D("discarded"),j?.()},q=()=>D("draft"),Y=A==="draft"||A==="sending",G=A==="sent"?{text:"Sent",tone:"ok"}:A==="discarded"?{text:"Discarded",tone:"muted"}:{text:"Ready for review",tone:"ok"};return e.jsxs("div",{className:["ui-ed",z].filter(Boolean).join(" "),children:[e.jsx("style",{href:"ui-email-draft",precedence:"default",children:Mi}),e.jsxs("div",{className:"ui-ed__record",children:[e.jsxs("div",{className:"ui-ed__ref",children:[e.jsx("span",{className:"ui-ed__id",title:i,children:i}),u&&e.jsx("span",{className:"ui-ed__status",dir:"auto",title:u,children:u}),e.jsx("span",{className:"ui-ed__amount",children:m})]}),e.jsx("span",{className:"ui-ed__account",dir:"auto",children:t})]}),e.jsx("div",{className:"ui-ed__outer",ref:f,children:e.jsx("div",{ref:s,children:Y?e.jsxs("div",{className:"ui-ed__card","data-sending":A==="sending"?"":void 0,children:[e.jsxs("div",{className:"ui-ed__meta",children:[e.jsxs("div",{className:"ui-ed__to",ref:h,children:[e.jsx("span",{className:"ui-ed__label",children:"to"}),d.email?e.jsxs("button",{type:"button",className:"ui-ed__recipient","aria-haspopup":"listbox","aria-expanded":M,title:`${d.name} <${d.email}>`,onClick:()=>B(v=>!v),children:[e.jsx("span",{className:"ui-ed__name",dir:"auto",children:d.name})," ",e.jsxs("span",{className:"ui-ed__email",children:["(",d.email,")"]}),e.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:e.jsx("path",{d:"m7 10 5 5 5-5"})})]}):e.jsx("span",{className:"ui-ed__email",children:"No recipient"}),M&&e.jsx("ul",{className:"ui-ed__menu",role:"listbox","aria-label":"Recipient",children:g.map((v,W)=>e.jsx("li",{children:e.jsxs("button",{type:"button",role:"option","aria-selected":v.email===d.email,onClick:()=>_(v),children:[e.jsx("span",{className:"ui-ed__avatar","aria-hidden":"true",children:$i(v.name)}),e.jsxs("span",{className:"ui-ed__menu-text",dir:"auto",children:[v.name,e.jsx("small",{children:v.email})]}),v.email===d.email&&e.jsx("svg",{className:"ui-ed__tick",viewBox:"0 0 24 24","aria-hidden":"true",children:e.jsx("path",{d:"m6 12.5 4 4 8-9"})})]})},`${v.email}-${W}`))})]}),E?e.jsxs("span",{className:"ui-ed__file",children:[e.jsx(_e,{children:e.jsx("path",{d:"m15.5 7.5-6.4 6.4a1.8 1.8 0 0 0 2.5 2.5l6.7-6.7a3.5 3.5 0 0 0-5-5l-6.9 6.9a5.2 5.2 0 0 0 7.4 7.4l6-6"})}),e.jsx("span",{className:"ui-ed__file-name",title:E,children:E}),e.jsx("button",{type:"button","aria-label":`Remove ${E}`,onClick:()=>y(null),children:e.jsx(_e,{children:e.jsx("path",{d:"M7 7l10 10M17 7 7 17"})})})]}):c&&e.jsxs("button",{type:"button",className:"ui-ed__attach",onClick:()=>y(c),children:[e.jsx(_e,{children:e.jsx("path",{d:"M12 6v12M6 12h12"})}),e.jsxs("span",{className:"ui-ed__file-name",title:c,children:["Attach ",c]})]})]}),e.jsx("div",{className:"ui-ed__body",children:b?e.jsx("textarea",{ref:$,className:"ui-ed__edit",dir:"auto",value:I??"",onChange:v=>H(v.target.value),onKeyDown:v=>{v.key==="Enter"&&(v.metaKey||v.ctrlKey)&&(v.preventDefault(),L()),v.key==="Escape"&&R(!1)},onBlur:()=>R(!1),"aria-label":"Email text"}):e.jsxs("p",{className:"ui-ed__text",dir:"auto",onClick:N,title:"Click to edit",children:[r," ",e.jsx("a",{href:S.href,onClick:v=>v.stopPropagation(),children:S.label})]},U)}),e.jsxs("div",{className:"ui-ed__actions",children:[e.jsxs("div",{className:"ui-ed__tones",role:"group","aria-label":"Tone",children:[k.map(v=>e.jsx("button",{type:"button","aria-pressed":T===v.id&&I===null,onClick:()=>O(v.id),children:v.label},v.id)),e.jsx("button",{type:"button",className:"ui-ed__edit-btn","aria-pressed":b,"aria-label":"Edit text",onClick:N,children:e.jsx(_e,{children:e.jsx("path",{d:"M14.5 5.5 18.5 9.5M5 19l1-4L15.5 5.5l4 4L10 19l-5 0Z"})})})]}),e.jsxs("div",{className:"ui-ed__buttons",children:[e.jsx("button",{type:"button",className:"ui-ed__secondary",onClick:P,disabled:A==="sending",children:"Discard"}),e.jsx("button",{type:"button",className:"ui-ed__primary",onClick:L,disabled:A==="sending"||!d.email,children:A==="sending"?e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"ui-ed__spinner","aria-hidden":"true"}),"Sending"]}):"Send email"})]})]})]}):e.jsxs("div",{className:"ui-ed__receipt",role:"status",children:[e.jsx("span",{className:"ui-ed__receipt-icon","data-tone":A==="sent"?"ok":"muted","aria-hidden":"true",children:e.jsx(_e,{children:A==="sent"?e.jsx("path",{d:"m6 12.5 4 4 8-9"}):e.jsx("path",{d:"M7 7l10 10M17 7 7 17"})})}),e.jsx("span",{className:"ui-ed__receipt-text",children:A==="sent"?e.jsxs(e.Fragment,{children:["Sent to ",e.jsx("b",{dir:"auto",children:d.name}),E?` with ${E}`:""]}):"Draft discarded"}),e.jsx("button",{type:"button",className:"ui-ed__undo",onClick:q,children:"Undo"})]})})}),e.jsxs("div",{className:"ui-ed__foot",children:[e.jsx("span",{className:"ui-ed__agent",title:o,children:o}),e.jsx("span",{className:"ui-ed__badge","data-tone":G.tone,children:G.text},G.text),Y&&e.jsx("span",{className:"ui-ed__hint",children:"⌘ Enter to send"})]})]})}const _e=({children:i})=>e.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:i});function Ri(i){const t=a.useRef(null);return a.useLayoutEffect(()=>{const m=t.current,u=i.current;if(!m||!u)return;const o=()=>{m.style.height=`${u.offsetHeight}px`};o();const g=new ResizeObserver(o);g.observe(u);const c=requestAnimationFrame(()=>m.setAttribute("data-smooth",""));return()=>{g.disconnect(),cancelAnimationFrame(c)}},[i]),t}const Mi=`
.ui-ed {
  --ui-ed-tray: var(--aui-subtle, #f0f0f0);
  --ui-ed-card: #ffffff;
  --ui-ed-card-line: var(--aui-border, #e5e5e5);
  --ui-ed-line: var(--aui-border, #ececec);
  --ui-ed-ink: var(--aui-ink, #171717);
  --ui-ed-text: var(--aui-ink, #404040);
  --ui-ed-muted: var(--aui-muted, #8f8f8f);
  --ui-ed-chip: #f5f5f5;
  --ui-ed-chip-line: #ebebeb;
  --ui-ed-hover: var(--aui-subtle, #f5f5f5);
  --ui-ed-warn: var(--aui-warning, #b25e00);
  --ui-ed-warn-bg: #fdeedd;
  --ui-ed-ok: var(--aui-success, #1e8a4f);
  --ui-ed-ok-bg: #e6f5ec;
  --ui-ed-btn-top: #323137;
  --ui-ed-btn-bottom: #201e25;
  --ui-ed-btn-ring: #0d0d0d;
  --ui-ed-btn-text: #ffffff;
  --ui-ed-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-ed-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);
  --ui-ed-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  width: 100%;
  max-width: 520px;
  container-type: inline-size;
  padding: 6px;
  border-radius: calc(var(--aui-radius-lg, 16px) + 4px);
  background: var(--ui-ed-tray);
  font-family: var(--aui-font, "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  color: var(--ui-ed-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-ed *, .ui-ed *::before, .ui-ed *::after { box-sizing: border-box; }
.ui-ed button { font: inherit; color: inherit; margin: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.ui-ed button:focus-visible, .ui-ed a:focus-visible { outline: 2px solid var(--ui-ed-focus); outline-offset: 2px; }
.ui-ed svg { width: 15px; height: 15px; flex: none; fill: none; stroke: currentColor; stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; }

/* ---------- Record on the tray ---------- */

.ui-ed__record { display: grid; gap: 2px; padding: 8px 10px 10px; }
.ui-ed__ref { display: flex; align-items: center; gap: 8px; min-width: 0; }
/* The status gives way first, then the reference – the amount never does */
.ui-ed__id { flex: 0 1 auto; min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; font-size: 15px; font-weight: 500; letter-spacing: -0.01em; }
.ui-ed__status {
  flex: 0 100 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  padding: 2px 8px;
  border-radius: calc(var(--aui-radius-sm, 7px) + 1px);
  background: var(--ui-ed-warn-bg);
  font-size: 12.5px;
  font-weight: 500;
  color: var(--ui-ed-warn);
  white-space: nowrap;
}
.ui-ed__amount { flex: none; margin-left: auto; white-space: nowrap; font-size: 15px; font-weight: 500; font-variant-numeric: tabular-nums; }
.ui-ed__account { overflow-wrap: anywhere; font-size: 13px; color: var(--ui-ed-muted); }

.ui-ed__outer { position: relative; }
.ui-ed__outer[data-smooth] { transition: height 360ms var(--ui-ed-ease); }

/* ---------- Email card ---------- */

.ui-ed__card {
  border: 1px solid var(--ui-ed-card-line);
  border-radius: var(--aui-radius-lg, 16px);
  background: var(--aui-surface, var(--ui-ed-card));
  box-shadow: var(--ui-ed-shadow);
  animation: ui-ed-in 320ms var(--ui-ed-ease) both;
  transition: opacity 220ms ease;
}
.ui-ed__card[data-sending] { opacity: 0.7; pointer-events: none; }

.ui-ed__meta {
  display: flex;
  min-width: 0;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin: 0 14px;
  padding: 12px 0 11px;
  border-bottom: 1px solid var(--ui-ed-line);
}
.ui-ed__to { position: relative; display: flex; align-items: center; gap: 6px; min-width: 0; }
.ui-ed__label { font-size: 13px; color: var(--ui-ed-muted); }
.ui-ed__recipient {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
  height: 26px;
  padding: 0 6px 0 8px;
  border: 0;
  border-radius: calc(var(--aui-radius-sm, 7px) + 1px);
  background: var(--ui-ed-chip);
  box-shadow: inset 0 0 0 1px var(--aui-border, var(--ui-ed-chip-line));
  font-size: 13px;
  white-space: nowrap;
  overflow: hidden;
  transition: background-color 160ms ease;
}
.ui-ed__recipient:hover { background: color-mix(in srgb, var(--ui-ed-chip) 80%, var(--ui-ed-ink) 6%); }
/* A long name shortens; the address gives way before it */
.ui-ed__name { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.ui-ed__email { flex: 0 100 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; color: var(--ui-ed-muted); }
.ui-ed__recipient svg { width: 14px; height: 14px; color: var(--ui-ed-muted); transition: transform 220ms var(--ui-ed-ease); }
.ui-ed__recipient[aria-expanded="true"] svg { transform: rotate(180deg); }

.ui-ed__menu {
  position: absolute;
  top: calc(100% + 6px);
  left: 18px;
  z-index: 5;
  display: grid;
  gap: 2px;
  min-width: 250px;
  max-width: calc(100cqw - 36px);
  max-height: 288px;
  overflow-y: auto;
  overscroll-behavior: contain;
  margin: 0;
  padding: 5px;
  list-style: none;
  border-radius: calc(var(--aui-radius-lg, 16px) - 4px);
  background: var(--aui-overlay, var(--ui-ed-card));
  box-shadow: var(--aui-shadow-popover, 0 0 0 1px var(--ui-ed-card-line), 0 10px 30px rgba(0, 0, 0, 0.1));
  animation: ui-ed-menu 200ms var(--ui-ed-ease) both;
  transform-origin: top left;
}
.ui-ed__menu button {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 7px 8px;
  border: 0;
  border-radius: calc(var(--aui-radius-sm, 7px) + 1px);
  background: none;
  text-align: left;
  font-size: 13px;
}
.ui-ed__menu button:hover { background: var(--ui-ed-hover); }
.ui-ed__avatar {
  display: grid;
  place-items: center;
  width: 26px;
  height: 26px;
  flex: none;
  border-radius: 50%;
  background: var(--ui-ed-chip);
  box-shadow: inset 0 0 0 1px var(--ui-ed-chip-line);
  font-size: 10.5px;
  font-weight: 600;
  color: var(--ui-ed-text);
}
.ui-ed__menu-text { display: grid; flex: 1; min-width: 0; overflow-wrap: anywhere; }
.ui-ed__menu-text small { font-size: 12px; color: var(--ui-ed-muted); overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.ui-ed__tick { color: var(--ui-ed-ink); }

.ui-ed__file {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  min-width: 0;
  font-size: 13px;
  color: var(--ui-ed-muted);
  white-space: nowrap;
}
/* The file name shortens, the remove button always stays in reach */
.ui-ed__file-name { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.ui-ed__file button,
.ui-ed__attach {
  display: grid;
  place-items: center;
  border: 0;
  background: none;
  color: var(--ui-ed-muted) !important;
  transition: background-color 160ms ease, color 160ms ease;
}
.ui-ed__file button { flex: none; width: 20px; height: 20px; padding: 0; border-radius: calc(var(--aui-radius-sm, 7px) - 1px); }
.ui-ed__file button svg { width: 13px; height: 13px; }
.ui-ed__file button:hover { background: var(--ui-ed-hover); color: var(--ui-ed-ink) !important; }
.ui-ed__attach { display: inline-flex; min-width: 0; gap: 4px; padding: 3px 6px; border-radius: calc(var(--aui-radius-sm, 7px) + 1px); font-size: 13px; white-space: nowrap; }
.ui-ed__attach:hover { background: var(--ui-ed-hover); color: var(--ui-ed-ink) !important; }

/* Body */
.ui-ed__body { padding: 12px 14px 4px; }
.ui-ed__text {
  margin: -4px -6px;
  padding: 4px 6px;
  border-radius: calc(var(--aui-radius, 10px) - 2px);
  font-size: 15px;
  line-height: 1.6;
  color: var(--ui-ed-text);
  white-space: pre-line;
  overflow-wrap: anywhere;
  cursor: text;
  transition: background-color 160ms ease;
  animation: ui-ed-fade 280ms ease both;
}
.ui-ed__text:hover { background: var(--ui-ed-hover); }
.ui-ed__text a {
  color: var(--ui-ed-text);
  text-decoration: underline;
  text-decoration-color: color-mix(in srgb, var(--ui-ed-text) 35%, transparent);
  text-decoration-thickness: 1.5px;
  text-underline-offset: 4px;
}
.ui-ed__text a:hover { text-decoration-color: currentColor; }
.ui-ed__edit {
  display: block;
  width: calc(100% + 12px);
  margin: -4px -6px;
  padding: 4px 6px;
  border: 0;
  border-radius: calc(var(--aui-radius, 10px) - 2px);
  background: var(--ui-ed-hover);
  box-shadow: inset 0 0 0 1px var(--aui-border, var(--ui-ed-chip-line));
  outline: none;
  resize: none;
  overflow: hidden;
  font: inherit;
  font-size: 15px;
  line-height: 1.6;
  color: var(--ui-ed-ink);
}

/* Actions */
.ui-ed__actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  padding: 10px 10px 10px 14px;
}
.ui-ed__tones { display: flex; flex-wrap: wrap; align-items: center; gap: 2px; min-width: 0; }
.ui-ed__tones button {
  display: inline-flex;
  align-items: center;
  height: 28px;
  padding: 0 9px;
  border: 0;
  border-radius: calc(var(--aui-radius-sm, 7px) + 1px);
  background: none;
  font-size: 12.5px;
  color: var(--ui-ed-muted) !important;
  transition: background-color 160ms ease, color 160ms ease;
}
.ui-ed__tones button:hover { color: var(--ui-ed-ink) !important; }
.ui-ed__tones button[aria-pressed="true"] { background: var(--aui-subtle, var(--ui-ed-chip)); color: var(--ui-ed-ink) !important; box-shadow: inset 0 0 0 1px var(--aui-border, var(--ui-ed-chip-line)); }
.ui-ed__tones .ui-ed__edit-btn { width: 28px; padding: 0; justify-content: center; margin-left: 4px; }
.ui-ed__buttons { display: flex; gap: 8px; margin-left: auto; }
.ui-ed__secondary,
.ui-ed__primary {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 36px;
  padding: 0 14px;
  border: 0;
  border-radius: var(--aui-radius, 10px);
  font-size: 14px;
  font-weight: 500;
  transition: background-color 160ms ease, transform 160ms ease, filter 160ms ease;
}
.ui-ed__secondary { background: var(--ui-ed-card); box-shadow: inset 0 0 0 1px var(--ui-ed-card-line); color: var(--ui-ed-text) !important; }
.ui-ed__secondary:hover { background: var(--ui-ed-hover); }
.ui-ed__primary {
  background: linear-gradient(180deg, var(--ui-ed-btn-top), var(--ui-ed-btn-bottom));
  box-shadow: 0 0 0 1px var(--ui-ed-btn-ring), inset 0 1px 0 rgba(255, 255, 255, 0.12);
  color: var(--ui-ed-btn-text) !important;
}
.ui-ed__primary:hover { filter: brightness(1.12); }
.ui-ed__secondary:active, .ui-ed__primary:active { transform: scale(0.98); }
.ui-ed__spinner {
  width: 13px;
  height: 13px;
  border: 1.8px solid color-mix(in srgb, var(--ui-ed-btn-text) 30%, transparent);
  border-top-color: var(--ui-ed-btn-text);
  border-radius: 50%;
  animation: ui-ed-spin 700ms linear infinite;
}

/* ---------- Receipt after send / discard ---------- */

.ui-ed__receipt {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 10px 12px 12px;
  border: 1px solid var(--ui-ed-card-line);
  border-radius: var(--aui-radius-lg, 16px);
  background: var(--aui-surface, var(--ui-ed-card));
  box-shadow: var(--ui-ed-shadow);
  font-size: 14px;
  color: var(--ui-ed-text);
  animation: ui-ed-in 320ms var(--ui-ed-ease) both;
}
.ui-ed__receipt b { font-weight: 500; color: var(--ui-ed-ink); }
.ui-ed__receipt-icon {
  display: grid;
  place-items: center;
  width: 26px;
  height: 26px;
  flex: none;
  border-radius: 50%;
  background: var(--ui-ed-chip);
  color: var(--ui-ed-muted);
}
.ui-ed__receipt-icon[data-tone="ok"] { background: var(--ui-ed-ok-bg); color: var(--ui-ed-ok); }
.ui-ed__receipt-icon svg { width: 14px; height: 14px; stroke-width: 2.2; }
.ui-ed__receipt-text { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ui-ed__undo {
  padding: 4px 8px;
  border: 0;
  border-radius: calc(var(--aui-radius-sm, 7px) + 1px);
  background: none;
  font-size: 13px;
  font-weight: 500;
  color: var(--ui-ed-ink) !important;
  transition: background-color 160ms ease;
}
.ui-ed__undo:hover { background: var(--ui-ed-hover); }

/* ---------- Footer on the tray ---------- */

.ui-ed__foot { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; padding: 10px 10px 6px; }
.ui-ed__agent { min-width: 0; overflow-wrap: anywhere; font-size: 14px; color: var(--ui-ed-ink); }
.ui-ed__badge {
  flex: none;
  white-space: nowrap;
  padding: 2px 8px;
  border-radius: calc(var(--aui-radius-sm, 7px) + 1px);
  font-size: 12.5px;
  font-weight: 500;
  animation: ui-ed-fade 260ms ease both;
}
.ui-ed__badge[data-tone="ok"] { background: var(--ui-ed-ok-bg); color: var(--ui-ed-ok); }
.ui-ed__badge[data-tone="muted"] { background: var(--aui-subtle, var(--ui-ed-chip)); color: var(--ui-ed-muted); }
.ui-ed__hint { margin-left: auto; font-size: 12px; color: var(--ui-ed-muted); }

@keyframes ui-ed-in { from { opacity: 0; transform: translateY(4px) scale(0.99); } }
@keyframes ui-ed-fade { from { opacity: 0; } }
@keyframes ui-ed-menu { from { opacity: 0; transform: scale(0.96) translateY(-4px); } }
@keyframes ui-ed-spin { to { transform: rotate(360deg); } }

@media (max-width: 480px) {
  .ui-ed__email, .ui-ed__hint { display: none; }
}
@media (prefers-reduced-motion: reduce) {
  .ui-ed__outer[data-smooth] { transition: none; }
  .ui-ed__card, .ui-ed__receipt, .ui-ed__text, .ui-ed__badge, .ui-ed__menu { animation: none; }
}


/* Text fields: no focus box while typing – also against global :focus-visible rules of the host page */
.ui-ed input:not([type="checkbox"]):not([type="radio"]):focus-visible,
.ui-ed textarea:focus-visible,
.ui-ed [contenteditable]:focus-visible { outline: none; }
/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-ed {
  --ui-ed-tray: var(--aui-subtle, #161618);
  --ui-ed-card: #232326;
  --ui-ed-card-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-ed-line: var(--aui-border, rgba(255, 255, 255, 0.07));
  --ui-ed-ink: var(--aui-ink, #ededed);
  --ui-ed-text: var(--aui-ink, #c4c4c4);
  --ui-ed-muted: var(--aui-muted, #8f8f8f);
  --ui-ed-chip: #2a2a2d;
  --ui-ed-chip-line: rgba(255, 255, 255, 0.08);
  --ui-ed-hover: var(--aui-subtle, rgba(255, 255, 255, 0.05));
  --ui-ed-warn: var(--aui-orange, #f2a15c);
  --ui-ed-warn-bg: color-mix(in srgb, var(--aui-orange, #f2a15c) 14%, transparent);
  --ui-ed-ok: var(--aui-success, #7dcf9f);
  --ui-ed-ok-bg: color-mix(in srgb, var(--aui-green, #7dcf9f) 14%, transparent);
  --ui-ed-btn-top: #f4f4f5;
  --ui-ed-btn-bottom: #e4e4e7;
  --ui-ed-btn-ring: rgba(0, 0, 0, 0.6);
  --ui-ed-btn-text: #121213;
  --ui-ed-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  --ui-ed-shadow: 0 1px 2px rgba(0, 0, 0, 0.4);
}
`;X("b",Object.freeze(Object.defineProperty({__proto__:null,EmailDraft:Ci},Symbol.toStringTag,{value:"Module"})));const Qe=4;function Ai({groups:i,value:t,defaultValue:m={},onChange:u,defaultOpen:o,title:g="Filters",hints:c=!0,className:k}){const S=(Array.isArray(i)?i:[]).filter(_=>!!_&&typeof _=="object").map(_=>({..._,label:String(_.label??""),options:(Array.isArray(_.options)?_.options:[]).filter(L=>!!L&&typeof L=="object").map(L=>({...L,label:String(L.label??"")}))})),x=a.useId(),[j,z]=a.useState(m),d=t??j,[p,E]=a.useState(()=>new Set(o??S.slice(0,1).map(_=>_.id))),[y,T]=a.useState(null),C=a.useRef(null),I=a.useRef(null),H=Li(I),b=a.useRef(null),[R,M]=a.useState(1/0),B=_=>{t===void 0&&z(_),u?.(_)},A=_=>Array.isArray(d[_])?d[_]:[],D=(_,L)=>A(_).includes(L),U=(_,L)=>{const P=A(_);B({...d,[_]:P.includes(L)?P.filter(q=>q!==L):[...P,L]})},F=_=>E(L=>{const P=new Set(L);return P.has(_)?P.delete(_):P.add(_),P}),s=new Set,f=S.flatMap(_=>_.options.filter(L=>D(_.id,L.id)&&!s.has(`${_.id}\0${L.id}`)&&!!s.add(`${_.id}\0${L.id}`)).map(L=>({group:_,option:L,label:`${_.chipPrefix??""}${L.label}`}))),$=f.map(_=>`${_.group.id}:${_.option.id}:${_.label}`).join("|");a.useLayoutEffect(()=>{const _=I.current,L=b.current;if(!_||!L)return;const P=()=>{const Y=[...L.children].map(ne=>ne.offsetWidth+Qe),G=Y.pop()??0,v=getComputedStyle(_),W=_.clientWidth-parseFloat(v.paddingLeft)-parseFloat(v.paddingRight)+Qe;let V=0,Q=0;for(;Q<Y.length;Q++){const ne=Q+1<Y.length?G:0;if(V+Y[Q]+ne>W)break;V+=Y[Q]}M(Q)};P();const q=new ResizeObserver(P);return q.observe(_),()=>q.disconnect()},[$]);const h=f.slice(0,R),n=f.slice(R),l=S.flatMap((_,L)=>[{kind:"group",group:_,gi:L},...p.has(_.id)?_.options.map((P,q)=>({kind:"option",group:_,option:P,gi:L,oi:q})):[]]),r=_=>_.kind==="group"?`g:${_.gi}`:`o:${_.gi}:${_.oi}`,N=_=>{T(_),C.current?.querySelector(`[data-key="${CSS.escape(_)}"]`)?.focus()},O=_=>{const L=l.findIndex(q=>r(q)===y),P=l[L];if(_.key==="ArrowDown"||_.key==="ArrowUp"){_.preventDefault();const q=l[Math.max(0,Math.min(l.length-1,L+(_.key==="ArrowDown"?1:-1)))]??l[0];N(r(q))}else if(_.key==="Home"||_.key==="End")_.preventDefault(),N(r(l[_.key==="Home"?0:l.length-1]));else if(P&&(_.key==="ArrowRight"||_.key==="ArrowLeft")){_.preventDefault();const q=P.group.id;_.key==="ArrowRight"&&!p.has(q)&&F(q),_.key==="ArrowLeft"&&(p.has(q)&&F(q),N(`g:${P.gi}`))}else P&&(_.key==="Enter"||_.key===" ")&&(_.preventDefault(),P.kind==="group"?F(P.group.id):U(P.group.id,P.option.id))};return e.jsxs("div",{className:["ui-fmc",k].filter(Boolean).join(" "),children:[e.jsx("style",{href:"ui-filter-menu-clean",precedence:"default",children:Ii}),e.jsxs("div",{className:"ui-fmc__head",children:[e.jsx("span",{className:"ui-fmc__title",dir:"auto",title:g,children:g}),e.jsx("button",{type:"button",className:"ui-fmc__clear",disabled:f.length===0,onClick:()=>B({}),children:"Clear all"})]}),e.jsx("div",{className:"ui-fmc__chips-outer",ref:H,children:e.jsxs("div",{className:"ui-fmc__chips",ref:I,"data-empty":f.length===0||void 0,"aria-live":"polite",children:[e.jsxs("div",{className:"ui-fmc__measure",ref:b,"aria-hidden":"true",children:[f.map((_,L)=>e.jsxs("span",{className:"ui-fmc__chip",children:[e.jsx("span",{className:"ui-fmc__chip-label",children:_.label}),e.jsx("span",{className:"ui-fmc__chip-x"})]},L)),e.jsx("span",{className:"ui-fmc__chip ui-fmc__more",children:"+99"})]}),h.map((_,L)=>e.jsxs("span",{className:"ui-fmc__chip",children:[e.jsx("span",{className:"ui-fmc__chip-label",dir:"auto",title:_.label,children:_.label}),e.jsx("button",{type:"button",className:"ui-fmc__chip-x","aria-label":`Remove ${_.label}`,onClick:()=>U(_.group.id,_.option.id),children:e.jsx("svg",{viewBox:"0 0 16 16","aria-hidden":"true",children:e.jsx("path",{d:"M4.5 4.5l7 7M11.5 4.5l-7 7"})})})]},L)),n.length>0&&e.jsx("span",{className:"ui-fmc__chip ui-fmc__more",title:n.map(_=>_.label).join(", "),"aria-label":`${n.length} more: ${n.map(_=>_.label).join(", ")}`,children:e.jsxs("span",{className:"ui-fmc__roll",children:["+",n.length]},n.length)})]})}),e.jsx("div",{className:"ui-fmc__groups",ref:C,onKeyDown:O,children:S.map((_,L)=>{const P=p.has(_.id),q=new Set(A(_.id).filter(G=>_.options.some(v=>v.id===G))).size,Y=`g:${L}`;return e.jsxs("section",{className:"ui-fmc__group","data-open":P?"":void 0,children:[e.jsxs("button",{type:"button",className:"ui-fmc__group-head","data-key":Y,tabIndex:y===Y||y===null&&L===0?0:-1,"aria-expanded":P,"aria-controls":`${x}-${L}`,onFocus:()=>T(Y),onClick:()=>F(_.id),children:[e.jsx("svg",{className:"ui-fmc__chevron",viewBox:"0 0 16 16","aria-hidden":"true",children:e.jsx("path",{d:"M4.5 6.25 8 9.75l3.5-3.5"})}),e.jsx("span",{className:"ui-fmc__group-label",dir:"auto",title:_.label,children:_.label}),e.jsx("span",{className:"ui-fmc__group-count",children:_.options.length.toLocaleString("en-US")}),e.jsx("span",{className:"ui-fmc__group-picked","aria-live":"polite",children:q>0&&e.jsx("span",{className:"ui-fmc__roll",children:`${q} filter${q===1?"":"s"}`},q)})]}),e.jsx("div",{className:"ui-fmc__panel",id:`${x}-${L}`,role:"group","aria-label":_.label,children:e.jsx("div",{className:"ui-fmc__panel-inner",children:_.options.map((G,v)=>{const W=`o:${L}:${v}`,V=D(_.id,G.id);return e.jsxs("button",{type:"button",role:"checkbox","aria-checked":V,className:"ui-fmc__option","data-key":W,tabIndex:P&&y===W?0:-1,onFocus:()=>T(W),onClick:()=>U(_.id,G.id),children:[e.jsx("span",{className:"ui-fmc__box","aria-hidden":"true",children:e.jsx("svg",{viewBox:"0 0 16 16",children:e.jsx("path",{d:"m4.25 8.25 2.5 2.5 5-5.5"})})}),e.jsx("span",{className:"ui-fmc__option-label",dir:"auto",title:G.label,children:G.label})]},`${G.id}#${v}`)})})})]},`${_.id}#${L}`)})}),c&&e.jsxs("div",{className:"ui-fmc__hints","aria-hidden":"true",children:[e.jsxs("span",{className:"ui-fmc__hint",children:[e.jsx("kbd",{children:"↑"}),e.jsx("kbd",{children:"↓"}),e.jsx("span",{children:"to navigate"})]}),e.jsxs("span",{className:"ui-fmc__hint",children:[e.jsx("kbd",{children:"↵"}),e.jsx("span",{children:"to select"})]})]})]})}function Li(i){const t=a.useRef(null);return a.useLayoutEffect(()=>{const m=t.current,u=i.current;if(!m||!u)return;const o=()=>{m.style.height=`${u.offsetHeight}px`};o();const g=new ResizeObserver(o);g.observe(u);const c=requestAnimationFrame(()=>m.setAttribute("data-smooth",""));return()=>{g.disconnect(),cancelAnimationFrame(c)}},[i]),t}const Ii=`
/* Colors and motion as variables – override them on .ui-fmc */
.ui-fmc {
  --ui-fmc-card: #ffffff;
  --ui-fmc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-fmc-strong: var(--aui-ink, #000000);
  --ui-fmc-text: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-fmc-muted: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-fmc-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.27));
  --ui-fmc-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-fmc-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-fmc-fill: rgba(0, 0, 0, 0.06);
  --ui-fmc-fill-strong: rgba(0, 0, 0, 0.1);
  --ui-fmc-wash: var(--aui-subtle, rgba(0, 0, 0, 0.03));
  --ui-fmc-box-ring: var(--aui-border-strong, rgba(0, 0, 0, 0.22));
  --ui-fmc-accent: rgba(0, 96, 226, 0.765);
  --ui-fmc-check: #ffffff;
  --ui-fmc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  /* Strokes are shadows: a 0.5px hairline plus a soft lift */
  --ui-fmc-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-fmc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  --ui-fmc-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
  box-sizing: border-box;
  width: 100%;
  max-width: 400px;
  container-type: inline-size;
  overflow: hidden;
  border-radius: var(--aui-radius-lg, 10px);
  background: var(--aui-surface, var(--ui-fmc-card));
  box-shadow: var(--aui-shadow-card, var(--ui-fmc-shadow));
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  color: var(--ui-fmc-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-fmc *, .ui-fmc *::before, .ui-fmc *::after { box-sizing: border-box; }
:where(.ui-fmc) button { margin: 0; padding: 0; border: 0; background: none; font: inherit; color: inherit; text-align: left; cursor: pointer; -webkit-tap-highlight-color: transparent; }
:where(.ui-fmc) svg { display: block; flex: none; }
.ui-fmc button:focus-visible { outline: 2px solid var(--ui-fmc-focus); outline-offset: 2px; }

/* ---------- Header ---------- */

.ui-fmc__head { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 12px 10px 8px 16px; }
.ui-fmc__title { min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; text-align: start; font-size: 15px; line-height: 24px; font-weight: 500; color: var(--ui-fmc-strong); }
/* Clear all: a quiet ghost button */
.ui-fmc__clear {
  flex: none;
  height: 28px;
  padding: 0 8px !important;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  font-size: 13px;
  font-weight: 500;
  color: var(--ui-fmc-text);
  transition: color 160ms ease, background-color 160ms ease;
}
.ui-fmc__clear:hover:not(:disabled) { background: var(--ui-fmc-wash); color: var(--ui-fmc-ink); }
.ui-fmc__clear:disabled { color: var(--ui-fmc-faint); cursor: default; }

/* ---------- Chips: one line, the rest go into "+N" ---------- */

.ui-fmc__chips-outer { overflow: hidden; }
.ui-fmc__chips-outer[data-smooth] { transition: height 320ms var(--ui-fmc-ease); }
.ui-fmc__chips { position: relative; display: flex; flex-wrap: nowrap; gap: 4px; padding: 0 16px 12px; overflow: hidden; }
.ui-fmc__chips[data-empty] { padding-bottom: 0; }
.ui-fmc__measure { position: absolute; top: 0; left: 0; display: flex; gap: 4px; width: max-content; visibility: hidden; pointer-events: none; }
.ui-fmc__chip {
  display: inline-flex;
  flex: none;
  align-items: center;
  gap: 2px;
  height: 24px;
  padding: 0 3px 0 8px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  background: var(--aui-subtle, var(--ui-fmc-fill));
  font-size: 12px;
  line-height: 16px;
  font-weight: 500;
  color: var(--ui-fmc-ink);
  white-space: nowrap;
  animation: ui-fmc-chip-in 260ms var(--ui-fmc-ease) both;
}
.ui-fmc__chip-label { min-width: 0; max-width: 180px; overflow: hidden; text-overflow: ellipsis; }
.ui-fmc__chip-x {
  display: grid;
  place-items: center;
  flex: none;
  width: 18px;
  height: 18px;
  border-radius: calc(var(--aui-radius-sm, 5px) - 1px);
  color: var(--ui-fmc-icon);
  transition: background-color 140ms ease, color 140ms ease;
}
.ui-fmc__chip-x:hover { background: var(--ui-fmc-fill); color: var(--ui-fmc-ink); }
.ui-fmc__chip-x svg { width: 12px; height: 12px; fill: none; stroke: currentColor; stroke-width: 1.4; stroke-linecap: round; }
.ui-fmc__more { padding: 0 8px; color: var(--ui-fmc-text); font-variant-numeric: tabular-nums; cursor: default; }
.ui-fmc__roll { display: inline-block; animation: ui-fmc-roll 300ms var(--ui-fmc-ease) both; }

/* ---------- Groups ---------- */

.ui-fmc__groups { display: grid; grid-template-columns: minmax(0, 1fr); padding: 4px; border-top: 0.5px solid var(--ui-fmc-line); }
.ui-fmc__group-head {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  height: 32px;
  padding: 0 8px !important;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  /* Hover comes in crisp and fades out when the pointer moves on */
  transition: background-color 140ms ease;
}
.ui-fmc__group-head:hover { background: var(--ui-fmc-wash); transition-duration: 90ms; }
.ui-fmc__group-head:focus-visible, .ui-fmc__option:focus-visible { outline-offset: -2px; }
.ui-fmc__chevron {
  width: 16px;
  height: 16px;
  fill: none;
  stroke: var(--ui-fmc-icon);
  stroke-width: 1.1;
  stroke-linecap: round;
  stroke-linejoin: round;
  transform: rotate(-90deg);
  transition: transform 260ms var(--ui-fmc-ease);
}
.ui-fmc__group[data-open] .ui-fmc__chevron { transform: none; }
.ui-fmc__group-label { min-width: 0; overflow: hidden; text-overflow: ellipsis; text-align: start; font-weight: 500; color: var(--ui-fmc-ink); white-space: nowrap; }
.ui-fmc__group-count { flex: none; font-size: 12px; line-height: 16px; color: var(--ui-fmc-faint); font-variant-numeric: tabular-nums; }
.ui-fmc__group-picked { display: inline-flex; flex: none; margin-left: auto; overflow: hidden; font-size: 12px; line-height: 16px; color: var(--ui-fmc-muted); font-variant-numeric: tabular-nums; white-space: nowrap; }

.ui-fmc__panel {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 320ms var(--ui-fmc-ease);
}
.ui-fmc__group[data-open] .ui-fmc__panel { grid-template-rows: 1fr; }
.ui-fmc__panel-inner {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  min-height: 0;
  overflow: hidden;
  padding: 0;
  opacity: 0;
  transition: opacity 220ms ease, padding 320ms var(--ui-fmc-ease);
}
.ui-fmc__group[data-open] .ui-fmc__panel-inner { opacity: 1; padding: 0 0 4px; }
/* A long list scrolls inside the open group, so the card keeps a sane height */
.ui-fmc__group[data-open] .ui-fmc__panel-inner { max-height: 320px; overflow-x: hidden; overflow-y: auto; overscroll-behavior: contain; }

/* Options sit under the group's label, the checkbox lined up with its text */
.ui-fmc__option {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  height: 32px;
  padding: 0 8px 0 32px !important;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  color: var(--ui-fmc-ink);
  transition: background-color 140ms ease;
}
.ui-fmc__option:hover { background: var(--ui-fmc-wash); transition-duration: 90ms; }
.ui-fmc__option-label { min-width: 0; text-align: start; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
/* Checkbox: 14px with a hairline, blue when picked; the check draws itself in */
.ui-fmc__box {
  display: grid;
  place-items: center;
  flex: none;
  width: 14px;
  height: 14px;
  border-radius: 4px;
  background: var(--ui-fmc-card);
  box-shadow: inset 0 0 0 0.5px var(--ui-fmc-box-ring), 0 1px 1px 0 rgba(0, 0, 0, 0.04);
  transition: background-color 160ms ease, box-shadow 160ms ease;
}
.ui-fmc__box svg {
  width: 12px;
  height: 12px;
  fill: none;
  stroke: var(--ui-fmc-check);
  stroke-width: 1.6;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 12;
  stroke-dashoffset: 12;
  transition: stroke-dashoffset 240ms var(--ui-fmc-ease);
}
.ui-fmc__option[aria-checked="true"] .ui-fmc__box { background: var(--ui-fmc-accent); box-shadow: none; }
.ui-fmc__option[aria-checked="true"] .ui-fmc__box svg { stroke-dashoffset: 0; transition-delay: 40ms; }

/* ---------- Keyboard hints: the last row of the card ---------- */

.ui-fmc__hints {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  height: 32px;
  padding: 0 12px;
  border-top: 0.5px solid var(--ui-fmc-line);
  font-size: 12px;
  line-height: 16px;
  color: var(--ui-fmc-muted);
}
.ui-fmc__hint { display: inline-flex; align-items: center; gap: 2px; white-space: nowrap; }
.ui-fmc__hint > span { margin-left: 4px; }
.ui-fmc kbd {
  display: inline-grid;
  place-items: center;
  min-width: 16px;
  height: 16px;
  padding: 0 4px;
  border-radius: calc(var(--aui-radius-sm, 5px) - 1px);
  background: var(--ui-fmc-card);
  box-shadow: var(--ui-fmc-shadow);
  font-family: inherit;
  font-size: 10px;
  line-height: 16px;
  font-weight: 500;
  color: var(--ui-fmc-text);
}

@keyframes ui-fmc-chip-in { from { opacity: 0; transform: scale(0.9); } }
@keyframes ui-fmc-roll { from { opacity: 0; transform: translateY(60%); } to { opacity: 1; transform: none; } }

/* Narrow: a bit less side padding, shorter chips */
@container (max-width: 320px) {
  .ui-fmc__head { padding-left: 14px; }
  .ui-fmc__chips { padding-left: 14px; padding-right: 14px; }
  .ui-fmc__chip-label { max-width: 132px; }
}
/* Touch screens: taller rows and buttons */
@media (hover: none) and (pointer: coarse) {
  .ui-fmc__clear { height: 36px; }
  .ui-fmc__chip { height: 32px; }
  .ui-fmc__chip-x { width: 26px; height: 26px; }
  .ui-fmc__group-head { height: 44px; }
  .ui-fmc__option { height: 44px; }
  .ui-fmc__box { width: 18px; height: 18px; border-radius: 5px; }
  .ui-fmc__box svg { width: 14px; height: 14px; }
  .ui-fmc__hints { display: none; }
}
@media (prefers-reduced-motion: reduce) {
  .ui-fmc *, .ui-fmc *::before, .ui-fmc *::after { animation: none !important; transition: none !important; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-fmc {
  --ui-fmc-card: #1c1c1e;
  --ui-fmc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-fmc-strong: var(--aui-ink, #ffffff);
  --ui-fmc-text: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-fmc-muted: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-fmc-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.3));
  --ui-fmc-icon: var(--aui-muted, rgba(255, 255, 255, 0.5));
  --ui-fmc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-fmc-fill: rgba(255, 255, 255, 0.08);
  --ui-fmc-fill-strong: rgba(255, 255, 255, 0.13);
  --ui-fmc-wash: var(--aui-subtle, rgba(255, 255, 255, 0.04));
  --ui-fmc-box-ring: var(--aui-border-strong, rgba(255, 255, 255, 0.28));
  --ui-fmc-accent: var(--aui-blue, #4fb0fe);
  --ui-fmc-check: #ffffff;
  --ui-fmc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  --ui-fmc-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
}
`;X("f",Object.freeze(Object.defineProperty({__proto__:null,FilterMenu:Ai},Symbol.toStringTag,{value:"Module"})));function Oi({groups:i,value:t,defaultValue:m={},onChange:u,defaultOpen:o,title:g="Filters",hints:c=!0,className:k}){const S=(Array.isArray(i)?i:[]).filter(h=>!!h&&typeof h=="object").map(h=>({...h,label:String(h.label??""),options:(Array.isArray(h.options)?h.options:[]).filter(n=>!!n&&typeof n=="object").map(n=>({...n,label:String(n.label??"")}))})),x=a.useId(),[j,z]=a.useState(m),d=t??j,[p,E]=a.useState(()=>new Set(o??S.slice(0,1).map(h=>h.id))),[y,T]=a.useState(null),C=a.useRef(null),I=a.useRef(null),H=Pi(I),b=h=>{t===void 0&&z(h),u?.(h)},R=h=>Array.isArray(d[h])?d[h]:[],M=(h,n)=>R(h).includes(n),B=(h,n)=>{const l=R(h);b({...d,[h]:l.includes(n)?l.filter(r=>r!==n):[...l,n]})},A=h=>E(n=>{const l=new Set(n);return l.has(h)?l.delete(h):l.add(h),l}),D=new Set,U=S.flatMap(h=>h.options.filter(n=>M(h.id,n.id)&&!D.has(`${h.id}\0${n.id}`)&&!!D.add(`${h.id}\0${n.id}`)).map(n=>({group:h,option:n,label:`${h.chipPrefix??""}${n.label}`}))),F=S.flatMap((h,n)=>[{kind:"group",group:h,gi:n},...p.has(h.id)?h.options.map((l,r)=>({kind:"option",group:h,option:l,gi:n,oi:r})):[]]),s=h=>h.kind==="group"?`g:${h.gi}`:`o:${h.gi}:${h.oi}`,f=h=>{T(h),C.current?.querySelector(`[data-key="${CSS.escape(h)}"]`)?.focus()},$=h=>{const n=F.findIndex(r=>s(r)===y),l=F[n];if(h.key==="ArrowDown"||h.key==="ArrowUp"){h.preventDefault();const r=F[Math.max(0,Math.min(F.length-1,n+(h.key==="ArrowDown"?1:-1)))]??F[0];f(s(r))}else if(h.key==="Home"||h.key==="End")h.preventDefault(),f(s(F[h.key==="Home"?0:F.length-1]));else if(l&&(h.key==="ArrowRight"||h.key==="ArrowLeft")){h.preventDefault();const r=l.group.id;h.key==="ArrowRight"&&!p.has(r)&&A(r),h.key==="ArrowLeft"&&(p.has(r)&&A(r),f(`g:${l.gi}`))}else l&&(h.key==="Enter"||h.key===" ")&&(h.preventDefault(),l.kind==="group"?A(l.group.id):B(l.group.id,l.option.id))};return e.jsxs("div",{className:["ui-fm",k].filter(Boolean).join(" "),children:[e.jsx("style",{href:"ui-filter-menu",precedence:"default",children:Di}),e.jsxs("div",{className:"ui-fm__card",children:[e.jsxs("div",{className:"ui-fm__head",children:[e.jsx("span",{className:"ui-fm__title",dir:"auto",title:g,children:g}),e.jsx("button",{type:"button",className:"ui-fm__clear",disabled:U.length===0,onClick:()=>b({}),children:"Clear all"})]}),e.jsx("div",{className:"ui-fm__chips-outer",ref:H,children:e.jsx("div",{className:"ui-fm__chips",ref:I,"aria-live":"polite",children:U.map((h,n)=>e.jsxs("span",{className:"ui-fm__chip",children:[e.jsx("span",{className:"ui-fm__chip-label",dir:"auto",title:h.label,children:h.label}),e.jsx("button",{type:"button","aria-label":`Remove ${h.label}`,onClick:()=>B(h.group.id,h.option.id),children:e.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:e.jsx("path",{d:"M6.5 6.5l11 11M17.5 6.5l-11 11"})})})]},n))})}),e.jsx("div",{className:"ui-fm__groups",ref:C,onKeyDown:$,children:S.map((h,n)=>{const l=p.has(h.id),r=new Set(R(h.id).filter(O=>h.options.some(_=>_.id===O))).size,N=`g:${n}`;return e.jsxs("section",{className:"ui-fm__group","data-open":l?"":void 0,children:[e.jsxs("button",{type:"button",className:"ui-fm__group-head","data-key":N,tabIndex:y===N||y===null&&n===0?0:-1,"aria-expanded":l,"aria-controls":`${x}-${n}`,onFocus:()=>T(N),onClick:()=>A(h.id),children:[e.jsx("svg",{className:"ui-fm__chevron",viewBox:"0 0 24 24","aria-hidden":"true",children:e.jsx("path",{d:"M6.5 9.5 12 15l5.5-5.5"})}),e.jsx("span",{className:"ui-fm__group-label",dir:"auto",title:h.label,children:h.label}),e.jsx("span",{className:"ui-fm__group-count",children:h.options.length.toLocaleString("en-US")}),e.jsx("span",{className:"ui-fm__group-picked","aria-live":"polite",children:r>0?`${r} filter${r===1?"":"s"}`:""})]}),e.jsx("div",{className:"ui-fm__panel",id:`${x}-${n}`,role:"group","aria-label":h.label,children:e.jsx("div",{className:"ui-fm__panel-inner",children:h.options.map((O,_)=>{const L=`o:${n}:${_}`,P=M(h.id,O.id);return e.jsxs("button",{type:"button",role:"checkbox","aria-checked":P,className:"ui-fm__option","data-key":L,tabIndex:l&&y===L?0:-1,onFocus:()=>T(L),onClick:()=>B(h.id,O.id),children:[e.jsx("span",{className:"ui-fm__box","aria-hidden":"true",children:e.jsx("svg",{viewBox:"0 0 24 24",children:e.jsx("path",{d:"m6 12.5 4 4 8-9"})})}),e.jsx("span",{className:"ui-fm__option-label",dir:"auto",title:O.label,children:O.label})]},`${O.id}#${_}`)})})})]},`${h.id}#${n}`)})})]}),c&&e.jsxs("div",{className:"ui-fm__hints","aria-hidden":"true",children:[e.jsxs("span",{className:"ui-fm__hint",children:[e.jsx("kbd",{children:e.jsx("svg",{viewBox:"0 0 24 24",children:e.jsx("path",{d:"M12 5v14m0 0-5-5m5 5 5-5"})})}),e.jsx("kbd",{children:e.jsx("svg",{viewBox:"0 0 24 24",children:e.jsx("path",{d:"M12 19V5m0 0-5 5m5-5 5 5"})})}),"To navigate"]}),e.jsxs("span",{className:"ui-fm__hint",children:[e.jsx("kbd",{children:e.jsx("svg",{viewBox:"0 0 24 24",children:e.jsx("path",{d:"M18 6v6.5a2 2 0 0 1-2 2H7m0 0 3.5-3.5M7 14.5 10.5 18"})})}),"To select"]})]})]})}function Pi(i){const t=a.useRef(null);return a.useLayoutEffect(()=>{const m=t.current,u=i.current;if(!m||!u)return;const o=()=>{m.style.height=`${u.offsetHeight}px`};o();const g=new ResizeObserver(o);g.observe(u);const c=requestAnimationFrame(()=>m.setAttribute("data-smooth",""));return()=>{g.disconnect(),cancelAnimationFrame(c)}},[i]),t}const Di=`
.ui-fm {
  --ui-fm-tray: var(--aui-subtle, #f0f0f0);
  --ui-fm-card: var(--aui-surface, #ffffff);
  --ui-fm-card-line: var(--aui-border, #e5e5e5);
  --ui-fm-ink: var(--aui-ink, #171717);
  --ui-fm-text: var(--aui-ink, #404040);
  --ui-fm-muted: var(--aui-muted, #8f8f8f);
  --ui-fm-chip: var(--aui-subtle, #f3f3f3);
  --ui-fm-chip-hover: #ebebeb;
  --ui-fm-box: #f0f0f0;
  --ui-fm-box-line: var(--aui-border-strong, #e3e3e3);
  --ui-fm-check: var(--aui-on-primary, #ffffff);
  --ui-fm-row-hover: var(--aui-subtle, #f7f7f7);
  --ui-fm-kbd: #ffffff;
  --ui-fm-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-fm-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);
  --ui-fm-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  width: 100%;
  max-width: 420px;
  padding: 6px;
  border-radius: calc(var(--aui-radius-lg, 16px) + 8px);
  background: var(--ui-fm-tray);
  font-family: var(--aui-font, "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  color: var(--ui-fm-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-fm *, .ui-fm *::before, .ui-fm *::after { box-sizing: border-box; }
.ui-fm button { font: inherit; color: inherit; margin: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.ui-fm button:focus-visible { outline: 2px solid var(--ui-fm-focus); outline-offset: 2px; }

.ui-fm__card {
  padding: 16px 16px 10px;
  border: 1px solid var(--ui-fm-card-line);
  border-radius: calc(var(--aui-radius-lg, 16px) + 4px);
  background: var(--ui-fm-card);
  box-shadow: var(--ui-fm-shadow);
}

/* ---------- Header ---------- */

.ui-fm__head { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 0 2px; }
.ui-fm__title { min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; text-align: start; font-size: 15px; font-weight: 600; letter-spacing: -0.01em; }
.ui-fm__clear {
  flex: none;
  padding: 4px 6px;
  margin-right: -6px !important;
  border: 0;
  border-radius: calc(var(--aui-radius-sm, 7px) + 1px);
  background: none;
  font-size: 13px;
  color: var(--ui-fm-muted) !important;
  transition: color 160ms ease, background-color 160ms ease, opacity 200ms ease;
}
.ui-fm__clear:hover:not(:disabled) { color: var(--ui-fm-ink) !important; background: var(--ui-fm-row-hover); }
.ui-fm__clear:disabled { opacity: 0.45; cursor: default; }

/* ---------- Chips ---------- */

.ui-fm__chips-outer { overflow: hidden; }
.ui-fm__chips-outer[data-smooth] { transition: height 320ms var(--ui-fm-ease); }
.ui-fm__chips { display: flex; flex-wrap: wrap; gap: 6px; padding-top: 12px; }
.ui-fm__chips:empty { padding-top: 0; }
.ui-fm__chip {
  display: inline-flex;
  min-width: 0;
  max-width: 100%;
  align-items: center;
  gap: 2px;
  height: 30px;
  padding: 0 4px 0 11px;
  border-radius: calc(var(--aui-radius-sm, 7px) + 3px);
  background: var(--ui-fm-chip);
  font-size: 13px;
  color: var(--ui-fm-text);
  white-space: nowrap;
  animation: ui-fm-chip-in 260ms var(--ui-fm-ease) both;
}
.ui-fm__chip-label { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.ui-fm__chip button {
  display: grid;
  flex: none;
  place-items: center;
  width: 22px;
  height: 22px;
  padding: 0;
  border: 0;
  border-radius: calc(var(--aui-radius-sm, 7px) - 1px);
  background: none;
  color: var(--ui-fm-muted);
  transition: background-color 160ms ease, color 160ms ease;
}
.ui-fm__chip button:hover { background: var(--ui-fm-chip-hover); color: var(--ui-fm-ink); }
.ui-fm__chip svg { width: 14px; height: 14px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; }

/* ---------- Groups ---------- */

.ui-fm__groups { display: grid; grid-template-columns: minmax(0, 1fr); padding-top: 6px; }
.ui-fm__group-head {
  display: flex;
  align-items: center;
  gap: 7px;
  width: calc(100% + 12px);
  height: 36px;
  margin: 2px -6px 0 !important;
  padding: 0 8px 0 6px;
  border: 0;
  border-radius: calc(var(--aui-radius-sm, 7px) + 3px);
  background: none;
  text-align: left;
  transition: background-color 160ms ease;
}
.ui-fm__group-head:hover { background: var(--ui-fm-row-hover); }
.ui-fm__chevron {
  width: 16px;
  height: 16px;
  flex: none;
  fill: none;
  stroke: var(--ui-fm-text);
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
  transform: rotate(-90deg);
  transition: transform 260ms var(--ui-fm-ease);
}
.ui-fm__group[data-open] .ui-fm__chevron { transform: none; }
.ui-fm__group-label { min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; text-align: start; font-size: 14px; font-weight: 500; }
.ui-fm__group-count { flex: none; font-size: 12.5px; color: var(--ui-fm-muted); font-variant-numeric: tabular-nums; }
.ui-fm__group-picked { flex: none; margin-left: auto; white-space: nowrap; font-size: 12.5px; color: var(--ui-fm-muted); }

.ui-fm__panel {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 320ms var(--ui-fm-ease);
}
.ui-fm__group[data-open] .ui-fm__panel { grid-template-rows: 1fr; }
.ui-fm__panel-inner {
  min-height: 0;
  overflow: hidden;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1px;
  padding: 0 0 0;
  opacity: 0;
  transition: opacity 220ms ease, padding 320ms var(--ui-fm-ease);
}
.ui-fm__group[data-open] .ui-fm__panel-inner { opacity: 1; padding: 2px 0 6px; }
/* A long list scrolls inside the open group, so the card keeps a sane height */
.ui-fm__group[data-open] .ui-fm__panel-inner { max-height: 340px; overflow-x: hidden; overflow-y: auto; overscroll-behavior: contain; }

.ui-fm__option {
  display: flex;
  align-items: center;
  gap: 12px;
  width: calc(100% + 12px);
  height: 34px;
  margin: 0 -6px !important;
  padding: 0 6px;
  border: 0;
  border-radius: calc(var(--aui-radius-sm, 7px) + 3px);
  background: none;
  font-size: 14px;
  color: var(--ui-fm-text) !important;
  text-align: left;
  transition: background-color 160ms ease;
}
.ui-fm__option-label { min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; text-align: start; }
.ui-fm__option:hover { background: var(--ui-fm-row-hover); }
.ui-fm__option:focus-visible { outline-offset: -2px; }
.ui-fm__box {
  display: grid;
  place-items: center;
  width: 20px;
  height: 20px;
  flex: none;
  border-radius: 6px;
  background: var(--ui-fm-box);
  box-shadow: inset 0 0 0 1px var(--ui-fm-box-line);
  transition: background-color 180ms ease, box-shadow 180ms ease;
}
.ui-fm__box svg {
  width: 14px;
  height: 14px;
  fill: none;
  stroke: var(--ui-fm-check);
  stroke-width: 2.2;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 20;
  stroke-dashoffset: 20;
  transition: stroke-dashoffset 260ms var(--ui-fm-ease);
}
.ui-fm__option[aria-checked="true"] .ui-fm__box { background: var(--aui-primary, var(--ui-fm-ink)); box-shadow: inset 0 0 0 1px var(--aui-primary, var(--ui-fm-ink)); }
.ui-fm__option[aria-checked="true"] .ui-fm__box svg { stroke-dashoffset: 0; }

/* ---------- Keyboard hints on the tray ---------- */

.ui-fm__hints { display: flex; justify-content: space-between; gap: 12px; padding: 10px 8px 4px; }
.ui-fm__hint { display: inline-flex; align-items: center; gap: 5px; font-size: 12.5px; color: var(--ui-fm-text); }
.ui-fm__hint kbd {
  display: grid;
  place-items: center;
  width: 22px;
  height: 22px;
  border-radius: calc(var(--aui-radius-sm, 7px) - 1px);
  background: var(--ui-fm-kbd);
  box-shadow: 0 0 0 1px var(--ui-fm-card-line), 0 1px 1px rgba(0, 0, 0, 0.04);
}
.ui-fm__hint kbd:last-of-type { margin-right: 4px; }
.ui-fm__hint svg { width: 13px; height: 13px; fill: none; stroke: var(--ui-fm-text); stroke-width: 1.9; stroke-linecap: round; stroke-linejoin: round; }

@keyframes ui-fm-chip-in { from { opacity: 0; transform: scale(0.9); } }

@media (prefers-reduced-motion: reduce) {
  .ui-fm__chips-outer[data-smooth], .ui-fm__panel, .ui-fm__panel-inner, .ui-fm__chevron, .ui-fm__box svg { transition: none; }
  .ui-fm__chip { animation: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-fm {
  --ui-fm-tray: var(--aui-subtle, #161618);
  --ui-fm-card: var(--aui-surface, #232326);
  --ui-fm-card-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-fm-ink: var(--aui-ink, #ededed);
  --ui-fm-text: var(--aui-ink, #c4c4c4);
  --ui-fm-muted: var(--aui-muted, #8f8f8f);
  --ui-fm-chip: var(--aui-subtle, #2a2a2d);
  --ui-fm-chip-hover: #313135;
  --ui-fm-box: #2a2a2d;
  --ui-fm-box-line: var(--aui-border-strong, rgba(255, 255, 255, 0.1));
  --ui-fm-check: var(--aui-on-primary, #121213);
  --ui-fm-row-hover: var(--aui-subtle, rgba(255, 255, 255, 0.05));
  --ui-fm-kbd: #232326;
  --ui-fm-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  --ui-fm-shadow: 0 1px 2px rgba(0, 0, 0, 0.4);
}
`;X("c",Object.freeze(Object.defineProperty({__proto__:null,FilterMenu:Oi},Symbol.toStringTag,{value:"Module"})));function Bi({label:i,hint:t,error:m,required:u=!1,optional:o=!1,counter:g,disabled:c=!1,htmlFor:k,className:S,children:x,...j}){const z=a.useId(),d=typeof x=="function"?null:a.isValidElement(x)?x:null,p=d?.props??{},E=typeof p.id=="string"&&p.id||k||`${z}-control`,y=`${z}-label`,T=`${z}-message`,C=`${z}-count`,I=!!m,H=we(m)?m:we(t)?t:null,b=we(g),R=[typeof p["aria-describedby"]=="string"?p["aria-describedby"]:null,H?T:null,b?C:null].filter(Boolean).join(" ")||void 0,M={id:E,"aria-describedby":R,"aria-invalid":I||void 0,"aria-required":u||void 0,labelId:y,disabled:c||void 0};let B=null;if(typeof x=="function")B=x(M);else if(d){const A=typeof d.type=="string"?d.type:null,D=A!==null&&Fi.includes(A),U=p["aria-label"]!=null||p["aria-labelledby"]!=null;B=a.cloneElement(d,{id:E,"aria-describedby":R,"aria-invalid":I||p["aria-invalid"]||void 0,"aria-required":u||p["aria-required"]||void 0,...D&&u?{required:!0}:null,...A!==null&&!D&&!U&&i!=null?{"aria-labelledby":y}:null,...c?{disabled:!0}:null})}return e.jsxs("div",{...j,className:["ui-fldc",S].filter(Boolean).join(" "),"data-invalid":I||void 0,"data-disabled":c||void 0,children:[e.jsx("style",{href:"ui-form-field-clean",precedence:"default",children:qi}),i!=null&&e.jsxs("div",{className:"ui-fldc__head",children:[e.jsxs("label",{className:"ui-fldc__label",id:y,htmlFor:E,children:[i,u&&e.jsx("span",{className:"ui-fldc__required","aria-hidden":"true",children:"*"})]}),o&&!u&&e.jsx("span",{className:"ui-fldc__optional",children:"Optional"})]}),B,(H||b)&&e.jsxs("div",{className:"ui-fldc__foot",children:[e.jsx("p",{className:"ui-fldc__message",id:T,dir:"auto","aria-live":we(m)?"polite":void 0,children:H},we(m)?"error":"hint"),b&&e.jsx("span",{className:"ui-fldc__count",id:C,children:g})]})]})}const Fi=["input","select","textarea"],we=i=>i!=null&&typeof i!="boolean"&&i!=="",qi=`
/* Colors and motion as variables – override them on .ui-fldc (see Theming in the docs) */
.ui-fldc {
  --ui-fldc-title: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-fldc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-fldc-muted: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-fldc-subtle: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-fldc-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.3));
  --ui-fldc-danger: var(--aui-danger, #c4320a);
  --ui-fldc-ease: cubic-bezier(0.22, 1, 0.36, 1);

  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-fldc-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-fldc[data-disabled] { opacity: 0.55; }

.ui-fldc__head { display: flex; align-items: baseline; gap: 6px; min-width: 0; }
.ui-fldc__label { min-width: 0; font-weight: 500; color: var(--ui-fldc-title); overflow-wrap: anywhere; cursor: default; }
/* The required mark: quiet, right after the last word, never alone on a line */
.ui-fldc__required { margin-inline-start: 2px; color: var(--ui-fldc-subtle); font-weight: 400; white-space: nowrap; }
.ui-fldc__optional { flex: none; font-size: 12px; line-height: 16px; color: var(--ui-fldc-subtle); }

/* Under the control: the hint, or the error in its place, and the count */
.ui-fldc__foot { display: flex; align-items: flex-start; gap: 12px; min-width: 0; }
.ui-fldc__message {
  flex: 1;
  min-width: 0;
  margin: 0;
  font-size: 12px;
  line-height: 16px;
  color: var(--ui-fldc-subtle);
  overflow-wrap: anywhere;
  animation: ui-fldc-message 260ms var(--ui-fldc-ease);
}
.ui-fldc[data-invalid] .ui-fldc__message { color: var(--ui-fldc-danger); }
.ui-fldc__count { flex: none; margin-inline-start: auto; font-size: 12px; line-height: 16px; font-variant-numeric: tabular-nums; color: var(--ui-fldc-faint); white-space: nowrap; }

@keyframes ui-fldc-message {
  from { opacity: 0; transform: translateY(-3px); filter: blur(2px); }
}
@media (prefers-reduced-motion: reduce) {
  .ui-fldc__message { animation-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-fldc {
  --ui-fldc-title: var(--aui-ink, rgba(255, 255, 255, 0.92));
  --ui-fldc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-fldc-muted: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-fldc-subtle: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-fldc-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.3));
  --ui-fldc-danger: var(--aui-danger, #ff8a7a);
}
`;X("g",Object.freeze(Object.defineProperty({__proto__:null,FormField:Bi},Symbol.toStringTag,{value:"Module"})));function Hi({label:i,hint:t,error:m,required:u=!1,optional:o=!1,counter:g,disabled:c=!1,htmlFor:k,className:S,children:x,...j}){const z=a.useId(),d=typeof x=="function"?null:a.isValidElement(x)?x:null,p=d?.props??{},E=typeof p.id=="string"&&p.id||k||`${z}-control`,y=`${z}-label`,T=`${z}-message`,C=`${z}-count`,I=!!m,H=ye(m)?m:ye(t)?t:null,b=ye(g),R=[typeof p["aria-describedby"]=="string"?p["aria-describedby"]:null,H?T:null,b?C:null].filter(Boolean).join(" ")||void 0,M={id:E,"aria-describedby":R,"aria-invalid":I||void 0,"aria-required":u||void 0,labelId:y,disabled:c||void 0};let B=null;if(typeof x=="function")B=x(M);else if(d){const A=typeof d.type=="string"?d.type:null,D=A!==null&&Ui.includes(A),U=p["aria-label"]!=null||p["aria-labelledby"]!=null;B=a.cloneElement(d,{id:E,"aria-describedby":R,"aria-invalid":I||p["aria-invalid"]||void 0,"aria-required":u||p["aria-required"]||void 0,...D&&u?{required:!0}:null,...A!==null&&!D&&!U&&i!=null?{"aria-labelledby":y}:null,...c?{disabled:!0}:null})}return e.jsxs("div",{...j,className:["ui-fld",S].filter(Boolean).join(" "),"data-invalid":I||void 0,"data-disabled":c||void 0,children:[e.jsx("style",{href:"ui-form-field",precedence:"default",children:Ki}),i!=null&&e.jsxs("div",{className:"ui-fld__head",children:[e.jsxs("label",{className:"ui-fld__label",id:y,htmlFor:E,children:[i,u&&e.jsx("span",{className:"ui-fld__required","aria-hidden":"true",children:"*"})]}),o&&!u&&e.jsx("span",{className:"ui-fld__optional",children:"Optional"})]}),B,(H||b)&&e.jsxs("div",{className:"ui-fld__foot",children:[e.jsx("p",{className:"ui-fld__message",id:T,dir:"auto","aria-live":ye(m)?"polite":void 0,children:H},ye(m)?"error":"hint"),b&&e.jsx("span",{className:"ui-fld__count",id:C,children:g})]})]})}const Ui=["input","select","textarea"],ye=i=>i!=null&&typeof i!="boolean"&&i!=="",Ki=`
/* Colors and motion as variables – override them on .ui-fld (see Theming in the docs) */
.ui-fld {
  --ui-fld-ink: var(--aui-ink, #171717);
  --ui-fld-muted: var(--aui-muted, #8f8f8f);
  --ui-fld-faint: var(--aui-placeholder, #b5b5b5);
  --ui-fld-danger: var(--aui-danger, #c4320a);
  --ui-fld-ease: cubic-bezier(0.22, 1, 0.36, 1);

  display: flex;
  flex-direction: column;
  gap: 7px;
  min-width: 0;
  font-family: var(--aui-font, "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13.5px;
  line-height: 20px;
  color: var(--ui-fld-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-fld[data-disabled] { opacity: 0.55; }

.ui-fld__head { display: flex; align-items: baseline; gap: 6px; min-width: 0; padding: 0 2px; }
.ui-fld__label { min-width: 0; font-size: 13px; font-weight: 500; color: var(--ui-fld-ink); overflow-wrap: anywhere; cursor: default; }
/* The required mark: quiet, right after the last word */
.ui-fld__required { margin-inline-start: 2px; color: var(--ui-fld-muted); font-weight: 400; white-space: nowrap; }
.ui-fld__optional { flex: none; font-size: 12px; line-height: 16px; color: var(--ui-fld-muted); }

/* Under the control: the hint, or the error in its place, and the count */
.ui-fld__foot { display: flex; align-items: flex-start; gap: 12px; min-width: 0; padding: 0 2px; }
.ui-fld__message {
  flex: 1;
  min-width: 0;
  margin: 0;
  font-size: 12.5px;
  line-height: 17px;
  color: var(--ui-fld-muted);
  overflow-wrap: anywhere;
  animation: ui-fld-message 260ms var(--ui-fld-ease);
}
.ui-fld[data-invalid] .ui-fld__message { color: var(--ui-fld-danger); }
.ui-fld__count { flex: none; margin-inline-start: auto; font-size: 12px; line-height: 17px; font-variant-numeric: tabular-nums; color: var(--ui-fld-faint); white-space: nowrap; }

@keyframes ui-fld-message {
  from { opacity: 0; transform: translateY(-3px); filter: blur(2px); }
}
@media (prefers-reduced-motion: reduce) {
  .ui-fld__message { animation-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-fld {
  --ui-fld-ink: var(--aui-ink, #ededed);
  --ui-fld-muted: var(--aui-muted, #8b8b92);
  --ui-fld-faint: var(--aui-placeholder, #5c5c63);
  --ui-fld-danger: var(--aui-danger, #ff8a7a);
}
`;X("h",Object.freeze(Object.defineProperty({__proto__:null,FormField:Hi},Symbol.toStringTag,{value:"Module"})));const le={current:null};function Wi({content:i,children:t,side:m="bottom",align:u="start",offset:o=8,openDelay:g=600,closeDelay:c=300,width:k,disabled:S,open:x,onOpenChange:j,className:z}){const d=a.useRef(null),p=a.useRef(null),E=a.useRef(0),y=a.useRef(null),T=a.useRef(!1),[C,I]=a.useState(!1),H=i==null||typeof i=="boolean"||i==="",b=!S&&!H&&(x??C),R=a.useRef(b);R.current=b;const M=a.useRef(()=>{});M.current=n=>{window.clearTimeout(E.current),y.current=null,x===void 0&&I(n),n!==R.current&&j?.(n)};const B=a.useRef({close:()=>M.current(!1)}),A=()=>{window.clearTimeout(E.current),!(S||H||T.current||R.current)&&(E.current=window.setTimeout(()=>M.current(!0),Math.max(0,g)))},D=()=>{window.clearTimeout(E.current),R.current&&(E.current=window.setTimeout(()=>M.current(!1),Math.max(0,c)))},U=()=>{window.clearTimeout(E.current),y.current=null};if(a.useEffect(()=>{if(!b)return;const n=B.current;return le.current&&le.current!==n&&le.current.close(),le.current=n,()=>{le.current===n&&(le.current=null)}},[b]),a.useEffect(()=>()=>window.clearTimeout(E.current),[]),a.useLayoutEffect(()=>{const n=p.current;if(!b||!n)return;Yi(n);const l=()=>d.current&&Xi(n,d.current,m,u,o);l(),window.addEventListener("resize",l),window.addEventListener("scroll",l,!0);const r=typeof ResizeObserver>"u"?null:new ResizeObserver(l);return r?.observe(n),()=>{window.removeEventListener("resize",l),window.removeEventListener("scroll",l,!0),r?.disconnect(),Gi(n)}},[b,m,u,o]),a.useEffect(()=>{if(!b)return;const n=N=>{if(N.key!=="Escape"||N.defaultPrevented)return;N.preventDefault(),N.stopPropagation(),T.current=!0;const O=p.current?.contains(document.activeElement);M.current(!1),O&&d.current?.focus({preventScroll:!0})},l=N=>{const O=y.current;!O||N.pointerType==="touch"||Je(O,N.clientX,N.clientY)||(y.current=null,D())},r=N=>{const O=N.target;!p.current?.contains(O)&&!d.current?.contains(O)&&M.current(!1)};return window.addEventListener("keydown",n,!0),document.addEventListener("pointermove",l),document.addEventListener("pointerdown",r,!0),()=>{window.removeEventListener("keydown",n,!0),document.removeEventListener("pointermove",l),document.removeEventListener("pointerdown",r,!0)}},[b]),!a.isValidElement(t))return e.jsx(e.Fragment,{children:t});const F=t.props,s=(n,l)=>F[n]?.(l),f=(n,l)=>r=>{s(n,r),r.defaultPrevented||l(r)},$=(n,l)=>{if(T.current=!1,n.pointerType==="touch")return;const r=p.current?.getBoundingClientRect(),N=n.relatedTarget;if(N instanceof Node&&(p.current?.contains(N)||d.current?.contains(N)))return U();if(l&&R.current&&r&&(y.current=Vi([{x:n.clientX,y:n.clientY},{x:r.left,y:r.top},{x:r.right,y:r.top},{x:r.right,y:r.bottom},{x:r.left,y:r.bottom}]),Je(y.current,n.clientX,n.clientY)))return window.clearTimeout(E.current);y.current=null,R.current?D():window.clearTimeout(E.current)},h=a.cloneElement(t,{ref:n=>{d.current=n;const l=F.ref;typeof l=="function"?l(n):l&&(l.current=n)},onPointerEnter:f("onPointerEnter",n=>{n.pointerType!=="touch"&&(R.current?U():A())}),onPointerLeave:f("onPointerLeave",n=>$(n,!0)),onPointerDown:f("onPointerDown",()=>{T.current=!0,M.current(!1)}),onFocus:f("onFocus",n=>{let l=!0;try{l=n.currentTarget.matches(":focus-visible")}catch{}l&&A()}),onBlur:f("onBlur",n=>{T.current=!1,!(n.relatedTarget instanceof Node&&p.current?.contains(n.relatedTarget))&&(R.current?M.current(!1):window.clearTimeout(E.current))})});return e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-hover-card-clean",precedence:"default",children:Zi}),h,b&&e.jsx("div",{ref:p,className:["ui-hvcc",z].filter(Boolean).join(" "),popover:"manual","data-side":m,"data-align":u,style:k!=null?{width:k,maxWidth:"calc(100vw - 16px)"}:void 0,onPointerEnter:n=>n.pointerType!=="touch"&&U(),onPointerLeave:n=>$(n,!1),onBlur:n=>{const l=n.relatedTarget;l instanceof Node&&(p.current?.contains(l)||d.current?.contains(l))||M.current(!1)},children:i})]})}function Vi(i){const t=[...i].sort((g,c)=>g.x-c.x||g.y-c.y),m=(g,c,k)=>(c.x-g.x)*(k.y-g.y)-(c.y-g.y)*(k.x-g.x),u=[];for(const g of t){for(;u.length>=2&&m(u[u.length-2],u[u.length-1],g)<=0;)u.pop();u.push(g)}const o=[];for(const g of[...t].reverse()){for(;o.length>=2&&m(o[o.length-2],o[o.length-1],g)<=0;)o.pop();o.push(g)}return u.slice(0,-1).concat(o.slice(0,-1))}function Je(i,t,m){if(i.length<3)return!1;for(let u=0;u<i.length;u++){const o=i[u],g=i[(u+1)%i.length],c=Math.hypot(g.x-o.x,g.y-o.y)||1;if(((g.x-o.x)*(m-o.y)-(g.y-o.y)*(t-o.x))/c<-4)return!1}return!0}function Yi(i){"showPopover"in i&&!i.matches(":popover-open")&&i.showPopover()}function Gi(i){"hidePopover"in i&&i.isConnected&&i.matches(":popover-open")&&i.hidePopover()}function Xi(i,t,m,u,o){const c=t.getBoundingClientRect(),k=document.documentElement.clientWidth||window.innerWidth,S=window.innerHeight;i.style.maxHeight="";const x=i.offsetWidth,j=i.offsetHeight,z={bottom:S-c.bottom-o-8,top:c.top-o-8,right:k-c.right-o-8,left:c.left-o-8},d={top:"bottom",bottom:"top",left:"right",right:"left"};let p=m;z[p]<(p==="top"||p==="bottom"?j:x)&&z[d[p]]>z[p]&&(p=d[p]),(p==="left"||p==="right")&&z[p]<x&&(p=z.bottom>=z.top?"bottom":"top");const E=getComputedStyle(t).direction==="rtl";let y=(p==="top"||p==="bottom")&&E&&u!=="center"?u==="start"?"end":"start":u,T,C;if(p==="top"||p==="bottom"){const I=Math.min(j,Math.max(120,z[p]));T=p==="bottom"?c.bottom+o:c.top-o-I,C=y==="start"?c.left:y==="end"?c.right-x:c.left+c.width/2-x/2,y==="start"&&C+x>k-8&&c.right-x>=8?(y="end",C=c.right-x):y==="end"&&C<8&&c.left+x<=k-8&&(y="start",C=c.left),C=Math.min(Math.max(8,C),k-8-x),j>I&&(i.style.maxHeight=`${I}px`)}else C=p==="right"?c.right+o:c.left-o-x,T=y==="start"?c.top:y==="end"?c.bottom-j:c.top+c.height/2-j/2,T=Math.min(Math.max(8,T),Math.max(8,S-8-j)),j>S-16&&(i.style.maxHeight=`${S-16}px`);i.style.top=`${Math.round(T)}px`,i.style.left=`${Math.round(C)}px`,i.dataset.side=p,i.dataset.align=y}const Zi=`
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
`;X("i",Object.freeze(Object.defineProperty({__proto__:null,HoverCard:Wi},Symbol.toStringTag,{value:"Module"})));const pe={current:null};function Qi({content:i,children:t,side:m="bottom",align:u="start",offset:o=8,openDelay:g=600,closeDelay:c=300,width:k,disabled:S,open:x,onOpenChange:j,className:z}){const d=a.useRef(null),p=a.useRef(null),E=a.useRef(0),y=a.useRef(null),T=a.useRef(!1),[C,I]=a.useState(!1),H=i==null||typeof i=="boolean"||i==="",b=!S&&!H&&(x??C),R=a.useRef(b);R.current=b;const M=a.useRef(()=>{});M.current=n=>{window.clearTimeout(E.current),y.current=null,x===void 0&&I(n),n!==R.current&&j?.(n)};const B=a.useRef({close:()=>M.current(!1)}),A=()=>{window.clearTimeout(E.current),!(S||H||T.current||R.current)&&(E.current=window.setTimeout(()=>M.current(!0),Math.max(0,g)))},D=()=>{window.clearTimeout(E.current),R.current&&(E.current=window.setTimeout(()=>M.current(!1),Math.max(0,c)))},U=()=>{window.clearTimeout(E.current),y.current=null};if(a.useEffect(()=>{if(!b)return;const n=B.current;return pe.current&&pe.current!==n&&pe.current.close(),pe.current=n,()=>{pe.current===n&&(pe.current=null)}},[b]),a.useEffect(()=>()=>window.clearTimeout(E.current),[]),a.useLayoutEffect(()=>{const n=p.current;if(!b||!n)return;ea(n);const l=()=>d.current&&aa(n,d.current,m,u,o);l(),window.addEventListener("resize",l),window.addEventListener("scroll",l,!0);const r=typeof ResizeObserver>"u"?null:new ResizeObserver(l);return r?.observe(n),()=>{window.removeEventListener("resize",l),window.removeEventListener("scroll",l,!0),r?.disconnect(),ia(n)}},[b,m,u,o]),a.useEffect(()=>{if(!b)return;const n=N=>{if(N.key!=="Escape"||N.defaultPrevented)return;N.preventDefault(),N.stopPropagation(),T.current=!0;const O=p.current?.contains(document.activeElement);M.current(!1),O&&d.current?.focus({preventScroll:!0})},l=N=>{const O=y.current;!O||N.pointerType==="touch"||ei(O,N.clientX,N.clientY)||(y.current=null,D())},r=N=>{const O=N.target;!p.current?.contains(O)&&!d.current?.contains(O)&&M.current(!1)};return window.addEventListener("keydown",n,!0),document.addEventListener("pointermove",l),document.addEventListener("pointerdown",r,!0),()=>{window.removeEventListener("keydown",n,!0),document.removeEventListener("pointermove",l),document.removeEventListener("pointerdown",r,!0)}},[b]),!a.isValidElement(t))return e.jsx(e.Fragment,{children:t});const F=t.props,s=(n,l)=>F[n]?.(l),f=(n,l)=>r=>{s(n,r),r.defaultPrevented||l(r)},$=(n,l)=>{if(T.current=!1,n.pointerType==="touch")return;const r=p.current?.getBoundingClientRect(),N=n.relatedTarget;if(N instanceof Node&&(p.current?.contains(N)||d.current?.contains(N)))return U();if(l&&R.current&&r&&(y.current=Ji([{x:n.clientX,y:n.clientY},{x:r.left,y:r.top},{x:r.right,y:r.top},{x:r.right,y:r.bottom},{x:r.left,y:r.bottom}]),ei(y.current,n.clientX,n.clientY)))return window.clearTimeout(E.current);y.current=null,R.current?D():window.clearTimeout(E.current)},h=a.cloneElement(t,{ref:n=>{d.current=n;const l=F.ref;typeof l=="function"?l(n):l&&(l.current=n)},onPointerEnter:f("onPointerEnter",n=>{n.pointerType!=="touch"&&(R.current?U():A())}),onPointerLeave:f("onPointerLeave",n=>$(n,!0)),onPointerDown:f("onPointerDown",()=>{T.current=!0,M.current(!1)}),onFocus:f("onFocus",n=>{let l=!0;try{l=n.currentTarget.matches(":focus-visible")}catch{}l&&A()}),onBlur:f("onBlur",n=>{T.current=!1,!(n.relatedTarget instanceof Node&&p.current?.contains(n.relatedTarget))&&(R.current?M.current(!1):window.clearTimeout(E.current))})});return e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-hover-card",precedence:"default",children:ta}),h,b&&e.jsx("div",{ref:p,className:["ui-hvc",z].filter(Boolean).join(" "),popover:"manual","data-side":m,"data-align":u,style:k!=null?{width:k,maxWidth:"calc(100vw - 16px)"}:void 0,onPointerEnter:n=>n.pointerType!=="touch"&&U(),onPointerLeave:n=>$(n,!1),onBlur:n=>{const l=n.relatedTarget;l instanceof Node&&(p.current?.contains(l)||d.current?.contains(l))||M.current(!1)},children:i})]})}function Ji(i){const t=[...i].sort((g,c)=>g.x-c.x||g.y-c.y),m=(g,c,k)=>(c.x-g.x)*(k.y-g.y)-(c.y-g.y)*(k.x-g.x),u=[];for(const g of t){for(;u.length>=2&&m(u[u.length-2],u[u.length-1],g)<=0;)u.pop();u.push(g)}const o=[];for(const g of[...t].reverse()){for(;o.length>=2&&m(o[o.length-2],o[o.length-1],g)<=0;)o.pop();o.push(g)}return u.slice(0,-1).concat(o.slice(0,-1))}function ei(i,t,m){if(i.length<3)return!1;for(let u=0;u<i.length;u++){const o=i[u],g=i[(u+1)%i.length],c=Math.hypot(g.x-o.x,g.y-o.y)||1;if(((g.x-o.x)*(m-o.y)-(g.y-o.y)*(t-o.x))/c<-4)return!1}return!0}function ea(i){"showPopover"in i&&!i.matches(":popover-open")&&i.showPopover()}function ia(i){"hidePopover"in i&&i.isConnected&&i.matches(":popover-open")&&i.hidePopover()}function aa(i,t,m,u,o){const c=t.getBoundingClientRect(),k=document.documentElement.clientWidth||window.innerWidth,S=window.innerHeight;i.style.maxHeight="";const x=i.offsetWidth,j=i.offsetHeight,z={bottom:S-c.bottom-o-8,top:c.top-o-8,right:k-c.right-o-8,left:c.left-o-8},d={top:"bottom",bottom:"top",left:"right",right:"left"};let p=m;z[p]<(p==="top"||p==="bottom"?j:x)&&z[d[p]]>z[p]&&(p=d[p]),(p==="left"||p==="right")&&z[p]<x&&(p=z.bottom>=z.top?"bottom":"top");const E=getComputedStyle(t).direction==="rtl";let y=(p==="top"||p==="bottom")&&E&&u!=="center"?u==="start"?"end":"start":u,T,C;if(p==="top"||p==="bottom"){const I=Math.min(j,Math.max(120,z[p]));T=p==="bottom"?c.bottom+o:c.top-o-I,C=y==="start"?c.left:y==="end"?c.right-x:c.left+c.width/2-x/2,y==="start"&&C+x>k-8&&c.right-x>=8?(y="end",C=c.right-x):y==="end"&&C<8&&c.left+x<=k-8&&(y="start",C=c.left),C=Math.min(Math.max(8,C),k-8-x),j>I&&(i.style.maxHeight=`${I}px`)}else C=p==="right"?c.right+o:c.left-o-x,T=y==="start"?c.top:y==="end"?c.bottom-j:c.top+c.height/2-j/2,T=Math.min(Math.max(8,T),Math.max(8,S-8-j)),j>S-16&&(i.style.maxHeight=`${S-16}px`);i.style.top=`${Math.round(T)}px`,i.style.left=`${Math.round(C)}px`,i.dataset.side=p,i.dataset.align=y}const ta=`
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
`;X("j",Object.freeze(Object.defineProperty({__proto__:null,HoverCard:Qi},Symbol.toStringTag,{value:"Module"})));function ra({icon:i,label:t,variant:m="ghost",size:u="md",pressed:o,title:g,className:c,type:k="button",...S}){const x=na.includes(m)?m:"ghost",j=u==="sm"?"sm":"md";return e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-icon-button-clean",precedence:"default",children:da}),e.jsx("button",{type:k,className:["ui-icbc",c].filter(Boolean).join(" "),"data-variant":x,"data-size":j,"aria-label":t,title:g??t,"aria-pressed":o,...S,children:e.jsx("span",{className:"ui-icbc__icon","aria-hidden":"true",children:e.jsx(sa,{icon:i})})})]})}const na=["ghost","secondary","primary"],oa=i=>Array.isArray(i)&&i.length>0&&i.every(t=>Array.isArray(t)&&typeof t[0]=="string");function sa({icon:i}){return oa(i)?e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:i.map(([t,{key:m,...u}],o)=>a.createElement(t,{...u,key:String(m??o),..."strokeWidth"in u?{strokeWidth:ca}:null}))}):e.jsx(e.Fragment,{children:i})}const ca=1.9,da=`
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
`;X("k",Object.freeze(Object.defineProperty({__proto__:null,IconButton:ra},Symbol.toStringTag,{value:"Module"})));function ua({icon:i,label:t,variant:m="ghost",size:u="md",pressed:o,title:g,className:c,type:k="button",...S}){const x=la.includes(m)?m:"ghost",j=u==="sm"?"sm":"md";return e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-icon-button",precedence:"default",children:ha}),e.jsx("button",{type:k,className:["ui-icb",c].filter(Boolean).join(" "),"data-variant":x,"data-size":j,"aria-label":t,title:g??t,"aria-pressed":o,...S,children:e.jsx("span",{className:"ui-icb__icon","aria-hidden":"true",children:e.jsx(ma,{icon:i})})})]})}const la=["ghost","secondary","primary"],pa=i=>Array.isArray(i)&&i.length>0&&i.every(t=>Array.isArray(t)&&typeof t[0]=="string");function ma({icon:i}){return pa(i)?e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:i.map(([t,{key:m,...u}],o)=>a.createElement(t,{...u,key:String(m??o),..."strokeWidth"in u?{strokeWidth:fa}:null}))}):e.jsx(e.Fragment,{children:i})}const fa=1.75,ha=`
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
`;X("l",Object.freeze(Object.defineProperty({__proto__:null,IconButton:ua},Symbol.toStringTag,{value:"Module"})));function xa({keys:i,size:t="sm",platform:m,className:u,children:o,...g}){const c=ka(),k=m==="mac"||m==="other"?m:c,x=(i==null?[]:(typeof i=="string"?[i]:[...i]).filter(j=>typeof j=="string"&&j.trim()!=="")).map(j=>_a(j,k));return!x.length&&(o==null||o===!1||o==="")?null:e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-kbd-clean",precedence:"default",children:ja}),e.jsx("kbd",{className:["ui-kbdc",u].filter(Boolean).join(" "),"data-size":t==="md"?"md":"sm","data-os":k,...g,children:x.length?e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"ui-kbdc__keys","aria-hidden":"true",children:x.map((j,z)=>e.jsx("span",{className:"ui-kbdc__key","data-glyph":j.glyph?"":void 0,children:j.label},z))}),e.jsx("span",{className:"ui-kbdc__sr",children:x.map(j=>j.spoken).join(" ")})]}):o})]})}const ga={mod:{mac:"⌘",other:"Ctrl",spoken:["Command","Control"],glyph:!0},cmd:{mac:"⌘",other:"⌘",spoken:["Command","Command"],glyph:!0},ctrl:{mac:"⌃",other:"Ctrl",spoken:["Control","Control"],glyph:!0},alt:{mac:"⌥",other:"Alt",spoken:["Option","Alt"],glyph:!0},shift:{mac:"⇧",other:"Shift",spoken:["Shift","Shift"],glyph:!0},enter:{mac:"↵",other:"Enter",spoken:["Return","Enter"],glyph:!0},esc:{mac:"Esc",other:"Esc",spoken:["Escape","Escape"]},tab:{mac:"Tab",other:"Tab",spoken:["Tab","Tab"]},space:{mac:"Space",other:"Space",spoken:["Space","Space"]},backspace:{mac:"⌫",other:"Backspace",spoken:["Delete","Backspace"],glyph:!0},delete:{mac:"⌦",other:"Del",spoken:["Forward delete","Delete"],glyph:!0},up:{mac:"↑",other:"↑",spoken:["Up arrow","Up arrow"],glyph:!0},down:{mac:"↓",other:"↓",spoken:["Down arrow","Down arrow"],glyph:!0},left:{mac:"←",other:"←",spoken:["Left arrow","Left arrow"],glyph:!0},right:{mac:"→",other:"→",spoken:["Right arrow","Right arrow"],glyph:!0},pageup:{mac:"PgUp",other:"PgUp",spoken:["Page up","Page up"]},pagedown:{mac:"PgDn",other:"PgDn",spoken:["Page down","Page down"]},home:{mac:"Home",other:"Home",spoken:["Home","Home"]},end:{mac:"End",other:"End",spoken:["End","End"]}},ba={command:"cmd",meta:"cmd","⌘":"cmd",control:"ctrl",option:"alt",opt:"alt",return:"enter",escape:"esc",del:"delete",arrowup:"up",arrowdown:"down",arrowleft:"left",arrowright:"right",pgup:"pageup",pgdn:"pagedown"},va={".":"Period",",":"Comma","/":"Slash","\\":"Backslash","?":"Question mark","[":"Left bracket","]":"Right bracket","-":"Minus","+":"Plus","=":"Equals",";":"Semicolon","'":"Quote","`":"Backtick"},_a=(i,t)=>{const m=i.trim(),u=ba[m.toLowerCase()]??m.toLowerCase(),o=ga[u];if(o){const c=t==="mac",k=c?o.mac:o.other;return{label:k,spoken:o.spoken[c?0:1],glyph:!!o.glyph&&k.length===1}}const g=m.length===1?m.toUpperCase():m;return{label:g,spoken:va[m]??g,glyph:!1}},wa=()=>()=>{},ya=()=>{if(typeof navigator>"u")return!1;const i=navigator;return/mac|iphone|ipad|ipod/i.test(i.userAgentData?.platform||i.platform||i.userAgent||"")},ka=()=>a.useSyncExternalStore(wa,ya,()=>!1)?"mac":"other",ja=`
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
`;X("m",Object.freeze(Object.defineProperty({__proto__:null,Kbd:xa},Symbol.toStringTag,{value:"Module"})));function Na({keys:i,size:t="sm",platform:m,className:u,children:o,...g}){const c=Ra(),k=m==="mac"||m==="other"?m:c,x=(i==null?[]:(typeof i=="string"?[i]:[...i]).filter(j=>typeof j=="string"&&j.trim()!=="")).map(j=>za(j,k));return!x.length&&(o==null||o===!1||o==="")?null:e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-kbd",precedence:"default",children:Ma}),e.jsx("kbd",{className:["ui-kbd",u].filter(Boolean).join(" "),"data-size":t==="md"?"md":"sm","data-os":k,...g,children:x.length?e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"ui-kbd__keys","aria-hidden":"true",children:x.map((j,z)=>e.jsx("span",{className:"ui-kbd__key","data-glyph":j.glyph?"":void 0,children:j.label},z))}),e.jsx("span",{className:"ui-kbd__sr",children:x.map(j=>j.spoken).join(" ")})]}):o})]})}const Ea={mod:{mac:"⌘",other:"Ctrl",spoken:["Command","Control"],glyph:!0},cmd:{mac:"⌘",other:"⌘",spoken:["Command","Command"],glyph:!0},ctrl:{mac:"⌃",other:"Ctrl",spoken:["Control","Control"],glyph:!0},alt:{mac:"⌥",other:"Alt",spoken:["Option","Alt"],glyph:!0},shift:{mac:"⇧",other:"Shift",spoken:["Shift","Shift"],glyph:!0},enter:{mac:"↵",other:"Enter",spoken:["Return","Enter"],glyph:!0},esc:{mac:"Esc",other:"Esc",spoken:["Escape","Escape"]},tab:{mac:"Tab",other:"Tab",spoken:["Tab","Tab"]},space:{mac:"Space",other:"Space",spoken:["Space","Space"]},backspace:{mac:"⌫",other:"Backspace",spoken:["Delete","Backspace"],glyph:!0},delete:{mac:"⌦",other:"Del",spoken:["Forward delete","Delete"],glyph:!0},up:{mac:"↑",other:"↑",spoken:["Up arrow","Up arrow"],glyph:!0},down:{mac:"↓",other:"↓",spoken:["Down arrow","Down arrow"],glyph:!0},left:{mac:"←",other:"←",spoken:["Left arrow","Left arrow"],glyph:!0},right:{mac:"→",other:"→",spoken:["Right arrow","Right arrow"],glyph:!0},pageup:{mac:"PgUp",other:"PgUp",spoken:["Page up","Page up"]},pagedown:{mac:"PgDn",other:"PgDn",spoken:["Page down","Page down"]},home:{mac:"Home",other:"Home",spoken:["Home","Home"]},end:{mac:"End",other:"End",spoken:["End","End"]}},Sa={command:"cmd",meta:"cmd","⌘":"cmd",control:"ctrl",option:"alt",opt:"alt",return:"enter",escape:"esc",del:"delete",arrowup:"up",arrowdown:"down",arrowleft:"left",arrowright:"right",pgup:"pageup",pgdn:"pagedown"},$a={".":"Period",",":"Comma","/":"Slash","\\":"Backslash","?":"Question mark","[":"Left bracket","]":"Right bracket","-":"Minus","+":"Plus","=":"Equals",";":"Semicolon","'":"Quote","`":"Backtick"},za=(i,t)=>{const m=i.trim(),u=Sa[m.toLowerCase()]??m.toLowerCase(),o=Ea[u];if(o){const c=t==="mac",k=c?o.mac:o.other;return{label:k,spoken:o.spoken[c?0:1],glyph:!!o.glyph&&k.length===1}}const g=m.length===1?m.toUpperCase():m;return{label:g,spoken:$a[m]??g,glyph:!1}},Ta=()=>()=>{},Ca=()=>{if(typeof navigator>"u")return!1;const i=navigator;return/mac|iphone|ipad|ipod/i.test(i.userAgentData?.platform||i.platform||i.userAgent||"")},Ra=()=>a.useSyncExternalStore(Ta,Ca,()=>!1)?"mac":"other",Ma=`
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
`;X("n",Object.freeze(Object.defineProperty({__proto__:null,Kbd:Na},Symbol.toStringTag,{value:"Module"})));const Aa=()=>typeof window<"u"&&window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;function ke({id:i,children:t,className:m}){const u=a.useRef({id:i,node:t}),[o,g]=a.useState(i),[c,k]=a.useState(null);return o!==i&&(g(i),k(u.current)),u.current={id:i,node:t},a.useEffect(()=>{if(!c)return;const S=window.setTimeout(()=>k(null),300);return()=>window.clearTimeout(S)},[c]),e.jsxs("span",{className:["ui-mac__swap",m].filter(Boolean).join(" "),children:[c&&e.jsx("span",{className:"ui-mac__swap-item","data-out":"","aria-hidden":"true",children:c.node},`out-${c.id}`),e.jsx("span",{className:"ui-mac__swap-item",children:t},i)]})}function La({version:i,children:t,className:m}){const u=a.useRef(null),[o,g]=a.useState(void 0);return a.useEffect(()=>{const c=u.current;if(!c||typeof ResizeObserver>"u")return;const k=new ResizeObserver(()=>g(c.offsetHeight));return k.observe(c),()=>k.disconnect()},[]),e.jsxs("div",{className:["ui-mac-text",m].filter(Boolean).join(" "),style:{height:o},children:[e.jsx("style",{href:"ui-message-actions-clean",precedence:"default",children:ii}),e.jsx("div",{ref:u,className:"ui-mac-text__inner",dir:"auto",children:e.jsx(ke,{id:String(i),className:"ui-mac-text__swap",children:t})})]})}const ae=({d:i,solid:t})=>e.jsx("svg",{viewBox:"0 0 16 16",className:"ui-mac__glyph","data-solid":t||void 0,"aria-hidden":"true",children:e.jsx("path",{d:i})}),Ia=()=>e.jsxs("svg",{viewBox:"0 0 16 16",className:"ui-mac__glyph","aria-hidden":"true",children:[e.jsx("path",{className:"ui-mac__fill",d:"M7.4 3.2a.6.6 0 0 1 1 .46v8.68a.6.6 0 0 1-1 .46L4.6 10.5H3A1.5 1.5 0 0 1 1.5 9V7A1.5 1.5 0 0 1 3 5.5h1.6l2.8-2.3Z"}),e.jsx("path",{d:"M10.6 6.2a2.6 2.6 0 0 1 0 3.6M12.4 4.4a5.2 5.2 0 0 1 0 7.2"})]}),te={copy:"M5.5 2A1.5 1.5 0 0 0 4 3.5V4h5A3 3 0 0 1 12 7v5h.5a1.5 1.5 0 0 0 1.5-1.5v-7A1.5 1.5 0 0 0 12.5 2h-7ZM3.5 5A1.5 1.5 0 0 0 2 6.5v6A1.5 1.5 0 0 0 3.5 14H9a1.5 1.5 0 0 0 1.5-1.5v-6A1.5 1.5 0 0 0 9 5H3.5Z",check:"M1.5 8a6.5 6.5 0 1 1 13 0 6.5 6.5 0 0 1-13 0Zm8.9-1.2a.5.5 0 0 0-.8-.6L7.44 9.23 6.35 8.15a.5.5 0 1 0-.7.7l1.5 1.5a.5.5 0 0 0 .76-.06l2.5-3.5Z",tick:"M3.5 8.5 6.5 11.5 12.5 4.5",redo:"M13 8a5 5 0 1 1-1.46-3.54M13 2.5v2.5h-2.5",thumb:"M4.5 7v6.5H3a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1h1.5Zm1 6.5h5.95a1.5 1.5 0 0 0 1.47-1.2l.86-4.3A1.5 1.5 0 0 0 12.31 6.2H9.5l.42-2.08A1.4 1.4 0 0 0 7.3 3.1L5.5 6.8v6.7Z",next:"M10.85 7.65a.5.5 0 0 1 0 .7L7.2 12a.5.5 0 0 1-.7-.7L9.79 8 6.5 4.7a.5.5 0 1 1 .7-.7l3.65 3.65Z",close:"m4.5 4.5 7 7m0-7-7 7"},Me=["copy","regenerate","feedback","speak"],Oa=i=>Array.isArray(i)?[...new Set(i)].filter(t=>Me.includes(t)):Me,Ae=(i,t)=>typeof i=="number"&&Number.isFinite(i)?Math.floor(i):t,me=i=>i.toLocaleString("en-US"),Pa=["Not accurate","Too long","Didn't follow instructions","Other"];function Da({text:i,actions:t=Me,versions:m,version:u,defaultVersion:o,onVersionChange:g,onCopy:c,onRegenerate:k,regenerating:S=!1,onFeedback:x,reasons:j=Pa,onSpeak:z,speaking:d,speakDuration:p,quiet:E=!0,label:y="Message actions",className:T}){const C=a.useId(),I=Oa(t),H=a.useRef(null);a.useEffect(()=>{const w=H.current,K=E?w?.closest("[data-ui-message]"):null;if(!w||!K)return;let se=!1;const ce=()=>w.toggleAttribute("data-hot",se||K.contains(document.activeElement)),Te=()=>(se=!0,ce()),Ce=()=>(se=!1,ce()),re=()=>requestAnimationFrame(ce);return K.addEventListener("pointerenter",Te),K.addEventListener("pointerleave",Ce),K.addEventListener("focusin",re),K.addEventListener("focusout",re),()=>{K.removeEventListener("pointerenter",Te),K.removeEventListener("pointerleave",Ce),K.removeEventListener("focusin",re),K.removeEventListener("focusout",re),w.removeAttribute("data-hot")}},[E]);const b=Math.max(1,Ae(typeof m=="number"?m:Array.isArray(m)?m.length:1,1)),[R,M]=a.useState(()=>Math.min(b-1,Math.max(0,Ae(o,b-1)))),[B,A]=a.useState(b),[D,U]=a.useState(null),[F,s]=a.useState(!1),[f,$]=a.useState(null),[h,n]=a.useState(""),[l,r]=a.useState(!1);B!==b&&(b>B&&(M(b-1),U(null),s(!1)),A(b));const N=Math.min(b-1,Math.max(0,Ae(u,R))),O=w=>{const K=Math.min(b-1,Math.max(0,w));K!==N&&(u===void 0&&M(K),g?.(K),P(`Version ${me(K+1)} of ${me(b)}`))},[_,L]=a.useState(""),P=w=>L(K=>K===w?`${w} `:w),[q,Y]=a.useState(0);a.useEffect(()=>{if(!q)return;const w=window.setTimeout(()=>Y(0),1600);return()=>window.clearTimeout(w)},[q]);const G=()=>{try{i!==void 0&&navigator.clipboard?.writeText(i).catch(()=>{})}catch{}c?.(i),Y(Date.now()),P("Copied")},[v,W]=a.useState(0),V=()=>{W(w=>w+1),k?.(),P("Regenerating")},Q=()=>{if(D==="up"){U(null),x?.(null);return}U("up"),s(!1),x?.("up"),P("Marked as good response")},ne=()=>{if(D==="down"){U(null),s(!1),x?.(null);return}U("down"),s(!0),r(!1),$(null),n(""),x?.("down"),P("Marked as bad response. Tell us what went wrong below")},Ne=()=>{!f||l||(x?.("down",f==="Other"?h.trim()||"Other":f),r(!0),P("Thanks for the feedback"))};a.useEffect(()=>{if(!l)return;const w=window.setTimeout(()=>s(!1),Aa()?1200:1500);return()=>window.clearTimeout(w)},[l]);const Ee=a.useRef(null),Se=()=>{s(!1),Ee.current?.focus()},[oe,$e]=a.useState(!1),Z=d??oe,Oe=i?i.trim().split(/\s+/).length:0,ze=typeof p=="number"&&p>0?p:Math.max(2600,Oe*380);a.useEffect(()=>{if(d!==void 0||!oe)return;const w=window.setTimeout(()=>{$e(!1),z?.(!1),P("Finished reading")},ze);return()=>window.clearTimeout(w)},[oe,d,ze]);const Pe=()=>{const w=!Z;d===void 0&&$e(w),z?.(w),P(w?"Reading aloud":"Stopped reading")},De=!!q||F||Z||S,J=w=>e.jsxs("span",{className:"ui-mac__item","data-flash":w.flash?"":void 0,children:[e.jsx("button",{ref:w.refEl,type:"button",className:`ui-mac__btn ui-mac__btn--${w.key}`,"aria-label":w.labelText,"aria-pressed":w.pressed,"aria-expanded":w.expanded,"aria-controls":w.controls,onClick:w.onClick,...w.extra,children:w.children}),e.jsx("span",{className:"ui-mac__tip","aria-hidden":"true",children:e.jsx(ke,{id:w.tip,children:w.tip})})]},w.key),Be=I.map(w=>w==="copy"?J({key:"copy",tip:q?"Copied":"Copy",labelText:q?"Copied":"Copy message",onClick:G,flash:!!q,extra:{"data-done":q?"":void 0},children:e.jsxs("span",{className:"ui-mac__icon ui-mac__morph",children:[e.jsx("span",{className:"ui-mac__layer","data-on":q?void 0:"",children:e.jsx(ae,{d:te.copy,solid:!0})}),e.jsx("span",{className:"ui-mac__layer ui-mac__layer--check","data-on":q?"":void 0,children:e.jsx(ae,{d:te.check,solid:!0})})]})}):w==="regenerate"?e.jsxs("span",{className:"ui-mac__regen",children:[J({key:"regenerate",tip:S?"Writing…":"Regenerate",labelText:"Regenerate response",onClick:V,extra:{"data-busy":S?"":void 0},children:e.jsx("span",{className:"ui-mac__icon",children:e.jsx("span",{className:"ui-mac__spin","data-spin":v?"":void 0,children:e.jsx(ae,{d:te.redo})},v)})}),e.jsx("span",{className:"ui-mac__versions","data-open":b>1?"":void 0,inert:b<2,children:e.jsxs("span",{className:"ui-mac__versions-clip",role:"group","aria-label":"Versions",children:[e.jsx("button",{type:"button",className:"ui-mac__step","data-dir":"prev","aria-label":"Previous version",disabled:N===0,onClick:()=>O(N-1),children:e.jsx(ae,{d:te.next,solid:!0})}),e.jsxs("span",{className:"ui-mac__count","aria-label":`Version ${me(N+1)} of ${me(b)}`,children:[e.jsx(ke,{id:String(N),className:"ui-mac__count-now",children:me(N+1)}),e.jsx("span",{"aria-hidden":"true",children:"/"}),e.jsx(ke,{id:String(b),children:me(b)})]}),e.jsx("button",{type:"button",className:"ui-mac__step","data-dir":"next","aria-label":"Next version",disabled:N>=b-1,onClick:()=>O(N+1),children:e.jsx(ae,{d:te.next,solid:!0})})]})})]},"regenerate"):w==="feedback"?e.jsxs(a.Fragment,{children:[J({key:"up",tip:D==="up"?"Thanks!":"Good response",labelText:"Good response",pressed:D==="up",onClick:Q,children:e.jsx("span",{className:"ui-mac__icon ui-mac__thumb",children:e.jsx(ae,{d:te.thumb,solid:!0})})}),J({key:"down",tip:"Bad response",labelText:"Bad response",pressed:D==="down",expanded:F,controls:`${C}-feedback`,onClick:ne,refEl:Ee,children:e.jsx("span",{className:"ui-mac__icon ui-mac__thumb",children:e.jsx(ae,{d:te.thumb,solid:!0})})})]},"feedback"):J({key:"speak",tip:Z?"Stop":"Read aloud",labelText:Z?"Stop reading":"Read aloud",pressed:Z,onClick:Pe,children:e.jsxs("span",{className:"ui-mac__icon ui-mac__morph",children:[e.jsx("span",{className:"ui-mac__layer","data-on":Z?void 0:"",children:e.jsx(Ia,{})}),e.jsxs("span",{className:"ui-mac__layer ui-mac__eq","data-on":Z?"":void 0,children:[e.jsx("i",{}),e.jsx("i",{}),e.jsx("i",{}),e.jsx("i",{})]})]})})),Fe=w=>{w.key==="Escape"&&(w.stopPropagation(),Se())};return e.jsxs("div",{ref:H,className:["ui-mac",T].filter(Boolean).join(" "),"data-quiet":E?"":void 0,"data-active":De?"":void 0,children:[e.jsx("style",{href:"ui-message-actions-clean",precedence:"default",children:ii}),e.jsx("div",{className:"ui-mac__bar",role:"group","aria-label":y,children:Be}),I.includes("feedback")&&e.jsx("div",{id:`${C}-feedback`,className:"ui-mac__fold","data-open":F?"":void 0,inert:!F,children:e.jsx("div",{className:"ui-mac__clip",children:e.jsxs("div",{className:"ui-mac__panel",role:"group","aria-labelledby":`${C}-ask`,onKeyDown:Fe,children:[e.jsxs("div",{className:"ui-mac__panel-head",children:[e.jsx("span",{id:`${C}-ask`,className:"ui-mac__ask",children:"What went wrong?"}),e.jsx("button",{type:"button",className:"ui-mac__close","aria-label":"Close feedback",onClick:Se,children:e.jsx(ae,{d:te.close})})]}),e.jsxs("div",{className:"ui-mac__chips",children:[(Array.isArray(j)?j:[]).map((w,K)=>e.jsx("button",{type:"button",className:"ui-mac__chip","aria-pressed":f===w,disabled:l,onClick:()=>$(f===w?null:w),title:w,dir:"auto",children:w},`${w}-${K}`)),e.jsx("button",{type:"button",className:"ui-mac__send","data-sent":l?"":void 0,disabled:!f,"aria-disabled":l||void 0,onClick:Ne,children:e.jsx(ke,{id:l?"sent":"send",children:l?e.jsxs(e.Fragment,{children:[e.jsx(ae,{d:te.tick}),"Thanks!"]}):"Send"})})]}),Array.isArray(j)&&j.includes("Other")&&e.jsx("div",{className:"ui-mac__fold","data-open":f==="Other"&&!l?"":void 0,inert:f!=="Other"||l,children:e.jsx("div",{className:"ui-mac__clip",children:e.jsx("input",{className:"ui-mac__input",value:h,placeholder:"Tell us more (optional)",dir:"auto","aria-label":"What went wrong, in your words",onChange:w=>n(w.target.value),onKeyDown:w=>{w.key==="Enter"&&Ne()}})})})]})})}),e.jsx("span",{className:"ui-mac__sr","aria-live":"polite",children:_})]})}const ii=`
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
`;X("o",Object.freeze(Object.defineProperty({__proto__:null,MessageActions:Da,MessageText:La},Symbol.toStringTag,{value:"Module"})));const Ba=()=>typeof window<"u"&&window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;function je({id:i,children:t,className:m}){const u=a.useRef({id:i,node:t}),[o,g]=a.useState(i),[c,k]=a.useState(null);return o!==i&&(g(i),k(u.current)),u.current={id:i,node:t},a.useEffect(()=>{if(!c)return;const S=window.setTimeout(()=>k(null),300);return()=>window.clearTimeout(S)},[c]),e.jsxs("span",{className:["ui-ma__swap",m].filter(Boolean).join(" "),children:[c&&e.jsx("span",{className:"ui-ma__swap-item","data-out":"","aria-hidden":"true",children:c.node},`out-${c.id}`),e.jsx("span",{className:"ui-ma__swap-item",children:t},i)]})}function Fa({version:i,children:t,className:m}){const u=a.useRef(null),[o,g]=a.useState(void 0);return a.useEffect(()=>{const c=u.current;if(!c||typeof ResizeObserver>"u")return;const k=new ResizeObserver(()=>g(c.offsetHeight));return k.observe(c),()=>k.disconnect()},[]),e.jsxs("div",{className:["ui-ma-text",m].filter(Boolean).join(" "),style:{height:o},children:[e.jsx("style",{href:"ui-message-actions",precedence:"default",children:ai}),e.jsx("div",{ref:u,className:"ui-ma-text__inner",dir:"auto",children:e.jsx(je,{id:String(i),className:"ui-ma-text__swap",children:t})})]})}const ee=({d:i})=>e.jsx("svg",{viewBox:"0 0 24 24",className:"ui-ma__glyph","aria-hidden":"true",children:e.jsx("path",{d:i})}),ie={copy:"M9 9.5A1.5 1.5 0 0 1 10.5 8h8A1.5 1.5 0 0 1 20 9.5v9a1.5 1.5 0 0 1-1.5 1.5h-8A1.5 1.5 0 0 1 9 18.5zM15 8V5.5A1.5 1.5 0 0 0 13.5 4h-8A1.5 1.5 0 0 0 4 5.5v9A1.5 1.5 0 0 0 5.5 16H9",check:"M5.5 12.5l4.2 4.2L18.5 7.8",redo:"M19.5 12a7.5 7.5 0 1 1-2.2-5.3L19.5 9M19.5 4.5V9H15",thumb:"M7.5 10.5v9M7.5 10.5l3.3-6a1.8 1.8 0 0 1 3.3 1.2l-.6 3.8H18a2 2 0 0 1 2 2.3l-1.2 6.4a2 2 0 0 1-2 1.8H5a1 1 0 0 1-1-1v-7.5a1 1 0 0 1 1-1z",speaker:"M11 5.5 6.8 9H4v6h2.8l4.2 3.5zM15.2 9.2a4 4 0 0 1 0 5.6M17.9 6.6a7.8 7.8 0 0 1 0 10.8",prev:"m14.5 7-5 5 5 5",next:"m9.5 7 5 5-5 5",close:"m7.5 7.5 9 9m0-9-9 9"},Le=["copy","regenerate","feedback","speak"],qa=i=>Array.isArray(i)?[...new Set(i)].filter(t=>Le.includes(t)):Le,Ie=(i,t)=>typeof i=="number"&&Number.isFinite(i)?Math.floor(i):t,fe=i=>i.toLocaleString("en-US"),Ha=["Not accurate","Too long","Didn't follow instructions","Other"];function Ua({text:i,actions:t=Le,versions:m,version:u,defaultVersion:o,onVersionChange:g,onCopy:c,onRegenerate:k,regenerating:S=!1,onFeedback:x,reasons:j=Ha,onSpeak:z,speaking:d,speakDuration:p,quiet:E=!0,label:y="Message actions",className:T}){const C=a.useId(),I=qa(t),H=a.useRef(null);a.useEffect(()=>{const w=H.current,K=E?w?.closest("[data-ui-message]"):null;if(!w||!K)return;let se=!1;const ce=()=>w.toggleAttribute("data-hot",se||K.contains(document.activeElement)),Te=()=>(se=!0,ce()),Ce=()=>(se=!1,ce()),re=()=>requestAnimationFrame(ce);return K.addEventListener("pointerenter",Te),K.addEventListener("pointerleave",Ce),K.addEventListener("focusin",re),K.addEventListener("focusout",re),()=>{K.removeEventListener("pointerenter",Te),K.removeEventListener("pointerleave",Ce),K.removeEventListener("focusin",re),K.removeEventListener("focusout",re),w.removeAttribute("data-hot")}},[E]);const b=Math.max(1,Ie(typeof m=="number"?m:Array.isArray(m)?m.length:1,1)),[R,M]=a.useState(()=>Math.min(b-1,Math.max(0,Ie(o,b-1)))),[B,A]=a.useState(b),[D,U]=a.useState(null),[F,s]=a.useState(!1),[f,$]=a.useState(null),[h,n]=a.useState(""),[l,r]=a.useState(!1);B!==b&&(b>B&&(M(b-1),U(null),s(!1)),A(b));const N=Math.min(b-1,Math.max(0,Ie(u,R))),O=w=>{const K=Math.min(b-1,Math.max(0,w));K!==N&&(u===void 0&&M(K),g?.(K),P(`Version ${fe(K+1)} of ${fe(b)}`))},[_,L]=a.useState(""),P=w=>L(K=>K===w?`${w} `:w),[q,Y]=a.useState(0);a.useEffect(()=>{if(!q)return;const w=window.setTimeout(()=>Y(0),1600);return()=>window.clearTimeout(w)},[q]);const G=()=>{try{i!==void 0&&navigator.clipboard?.writeText(i).catch(()=>{})}catch{}c?.(i),Y(Date.now()),P("Copied")},[v,W]=a.useState(0),V=()=>{W(w=>w+1),k?.(),P("Regenerating")},Q=()=>{if(D==="up"){U(null),x?.(null);return}U("up"),s(!1),x?.("up"),P("Marked as good response")},ne=()=>{if(D==="down"){U(null),s(!1),x?.(null);return}U("down"),s(!0),r(!1),$(null),n(""),x?.("down"),P("Marked as bad response. Tell us what went wrong below")},Ne=()=>{!f||l||(x?.("down",f==="Other"?h.trim()||"Other":f),r(!0),P("Thanks for the feedback"))};a.useEffect(()=>{if(!l)return;const w=window.setTimeout(()=>s(!1),Ba()?1200:1500);return()=>window.clearTimeout(w)},[l]);const Ee=a.useRef(null),Se=()=>{s(!1),Ee.current?.focus()},[oe,$e]=a.useState(!1),Z=d??oe,Oe=i?i.trim().split(/\s+/).length:0,ze=typeof p=="number"&&p>0?p:Math.max(2600,Oe*380);a.useEffect(()=>{if(d!==void 0||!oe)return;const w=window.setTimeout(()=>{$e(!1),z?.(!1),P("Finished reading")},ze);return()=>window.clearTimeout(w)},[oe,d,ze]);const Pe=()=>{const w=!Z;d===void 0&&$e(w),z?.(w),P(w?"Reading aloud":"Stopped reading")},De=!!q||F||Z||S,J=w=>e.jsxs("span",{className:"ui-ma__item","data-flash":w.flash?"":void 0,children:[e.jsx("button",{ref:w.refEl,type:"button",className:`ui-ma__btn ui-ma__btn--${w.key}`,"aria-label":w.labelText,"aria-pressed":w.pressed,"aria-expanded":w.expanded,"aria-controls":w.controls,onClick:w.onClick,...w.extra,children:w.children}),e.jsx("span",{className:"ui-ma__tip","aria-hidden":"true",children:e.jsx(je,{id:w.tip,children:w.tip})})]},w.key),Be=I.map(w=>w==="copy"?J({key:"copy",tip:q?"Copied":"Copy",labelText:q?"Copied":"Copy message",onClick:G,flash:!!q,extra:{"data-done":q?"":void 0},children:e.jsxs("span",{className:"ui-ma__icon ui-ma__morph",children:[e.jsx("span",{className:"ui-ma__layer","data-on":q?void 0:"",children:e.jsx(ee,{d:ie.copy})}),e.jsx("span",{className:"ui-ma__layer ui-ma__layer--check","data-on":q?"":void 0,children:e.jsx(ee,{d:ie.check})})]})}):w==="regenerate"?e.jsxs("span",{className:"ui-ma__regen",children:[J({key:"regenerate",tip:S?"Writing…":"Regenerate",labelText:"Regenerate response",onClick:V,extra:{"data-busy":S?"":void 0},children:e.jsx("span",{className:"ui-ma__icon",children:e.jsx("span",{className:"ui-ma__spin","data-spin":v?"":void 0,children:e.jsx(ee,{d:ie.redo})},v)})}),e.jsx("span",{className:"ui-ma__versions","data-open":b>1?"":void 0,inert:b<2,children:e.jsxs("span",{className:"ui-ma__versions-clip",role:"group","aria-label":"Versions",children:[e.jsx("button",{type:"button",className:"ui-ma__step","data-dir":"prev","aria-label":"Previous version",disabled:N===0,onClick:()=>O(N-1),children:e.jsx(ee,{d:ie.prev})}),e.jsxs("span",{className:"ui-ma__count","aria-label":`Version ${fe(N+1)} of ${fe(b)}`,children:[e.jsx(je,{id:String(N),className:"ui-ma__count-now",children:fe(N+1)}),e.jsx("span",{"aria-hidden":"true",children:"/"}),e.jsx(je,{id:String(b),children:fe(b)})]}),e.jsx("button",{type:"button",className:"ui-ma__step","data-dir":"next","aria-label":"Next version",disabled:N>=b-1,onClick:()=>O(N+1),children:e.jsx(ee,{d:ie.next})})]})})]},"regenerate"):w==="feedback"?e.jsxs(a.Fragment,{children:[J({key:"up",tip:D==="up"?"Thanks!":"Good response",labelText:"Good response",pressed:D==="up",onClick:Q,children:e.jsx("span",{className:"ui-ma__icon ui-ma__thumb",children:e.jsx(ee,{d:ie.thumb})})}),J({key:"down",tip:"Bad response",labelText:"Bad response",pressed:D==="down",expanded:F,controls:`${C}-feedback`,onClick:ne,refEl:Ee,children:e.jsx("span",{className:"ui-ma__icon ui-ma__thumb",children:e.jsx(ee,{d:ie.thumb})})})]},"feedback"):J({key:"speak",tip:Z?"Stop":"Read aloud",labelText:Z?"Stop reading":"Read aloud",pressed:Z,onClick:Pe,children:e.jsxs("span",{className:"ui-ma__icon ui-ma__morph",children:[e.jsx("span",{className:"ui-ma__layer","data-on":Z?void 0:"",children:e.jsx(ee,{d:ie.speaker})}),e.jsxs("span",{className:"ui-ma__layer ui-ma__eq","data-on":Z?"":void 0,children:[e.jsx("i",{}),e.jsx("i",{}),e.jsx("i",{}),e.jsx("i",{})]})]})})),Fe=w=>{w.key==="Escape"&&(w.stopPropagation(),Se())};return e.jsxs("div",{ref:H,className:["ui-ma",T].filter(Boolean).join(" "),"data-quiet":E?"":void 0,"data-active":De?"":void 0,children:[e.jsx("style",{href:"ui-message-actions",precedence:"default",children:ai}),e.jsx("div",{className:"ui-ma__bar",role:"group","aria-label":y,children:Be}),I.includes("feedback")&&e.jsx("div",{id:`${C}-feedback`,className:"ui-ma__fold","data-open":F?"":void 0,inert:!F,children:e.jsx("div",{className:"ui-ma__clip",children:e.jsxs("div",{className:"ui-ma__panel",role:"group","aria-labelledby":`${C}-ask`,onKeyDown:Fe,children:[e.jsxs("div",{className:"ui-ma__panel-head",children:[e.jsx("span",{id:`${C}-ask`,className:"ui-ma__ask",children:"What went wrong?"}),e.jsx("button",{type:"button",className:"ui-ma__close","aria-label":"Close feedback",onClick:Se,children:e.jsx(ee,{d:ie.close})})]}),e.jsxs("div",{className:"ui-ma__chips",children:[(Array.isArray(j)?j:[]).map((w,K)=>e.jsx("button",{type:"button",className:"ui-ma__chip","aria-pressed":f===w,disabled:l,onClick:()=>$(f===w?null:w),title:w,dir:"auto",children:w},`${w}-${K}`)),e.jsx("button",{type:"button",className:"ui-ma__send","data-sent":l?"":void 0,disabled:!f,"aria-disabled":l||void 0,onClick:Ne,children:e.jsx(je,{id:l?"sent":"send",children:l?e.jsxs(e.Fragment,{children:[e.jsx(ee,{d:ie.check}),"Thanks!"]}):"Send"})})]}),Array.isArray(j)&&j.includes("Other")&&e.jsx("div",{className:"ui-ma__fold","data-open":f==="Other"&&!l?"":void 0,inert:f!=="Other"||l,children:e.jsx("div",{className:"ui-ma__clip",children:e.jsx("input",{className:"ui-ma__input",value:h,placeholder:"Tell us more (optional)",dir:"auto","aria-label":"What went wrong, in your words",onChange:w=>n(w.target.value),onKeyDown:w=>{w.key==="Enter"&&Ne()}})})})]})})}),e.jsx("span",{className:"ui-ma__sr","aria-live":"polite",children:_})]})}const ai=`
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
`;X("p",Object.freeze(Object.defineProperty({__proto__:null,MessageActions:Ua,MessageText:Fa},Symbol.toStringTag,{value:"Module"})))})}}));
