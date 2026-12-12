System.register(["./runtime.js"],(function(ie,ga){"use strict";var n,a;return{setters:[ue=>{n=ue.r,a=ue.j}],execute:(function(){function ue({options:t,value:o,defaultValue:c=null,onChange:g,placeholder:j="Choose…",label:u,hint:x,error:b,optional:E=!1,size:P="md",disabled:v=!1,name:m,required:C,id:B,className:H,"aria-label":I,ref:F}){const N=n.useId(),_=B??`${N}-trigger`,T=`${N}-list`,A=`${N}-label`,M=`${N}-message`,O=e=>`${N}-option-${e}`,[l,h]=n.useState(c),f=o!==void 0?o:l,p=t.find(e=>e.value===f)??null,[d,U]=n.useState(!1),[w,L]=n.useState(-1),[z,R]=n.useState(null),[ee,te]=n.useState(null),$=n.useRef(null),K=n.useRef(null),D=n.useRef({text:"",at:0}),Z=!!b,Y=ce(b)?b:ce(x)?x:null,J=ye.includes(P)?P:"md",q=e=>e>=0&&e<t.length&&!t[e].disabled,Q=()=>t.findIndex(e=>!e.disabled),V=()=>{for(let e=t.length-1;e>=0;e--)if(!t[e].disabled)return e;return-1},re=(e,i)=>{for(let s=e+i;s>=0&&s<t.length;s+=i)if(!t[s].disabled)return s;return e},r=e=>{if(v||!t.length)return;const i=t.findIndex(s=>s.value===f);L(q(i)?i:Q()),U(!0)},k=(e=!0)=>{U(!1),te(null),R(null),e&&$.current?.focus({preventScroll:!0})},W=e=>{if(!q(e))return;const i=t[e];o===void 0&&h(i.value),i.value!==f&&g?.(i.value,i),k()},X=()=>{const e=$.current;if(!e)return;const i=e.getBoundingClientRect(),s=4,y=8,ae=window.innerHeight-i.bottom-s-y,G=i.top-s-y,S=Math.min(K.current?.scrollHeight??280,288),oe=ae<Math.min(S,160)&&G>ae,le=Math.max(i.width,180),ve=Math.min(Math.max(y,i.left),window.innerWidth-le-y);R({top:oe?i.top-s:i.bottom+s,left:ve,width:le,maxHeight:Math.max(120,Math.min(288,oe?G:ae)),up:oe})};n.useLayoutEffect(()=>{if(!d)return;const e=K.current;e&&"showPopover"in e&&!e.matches(":popover-open")&&e.showPopover(),X();const i=()=>X();return window.addEventListener("resize",i),window.addEventListener("scroll",i,!0),()=>{window.removeEventListener("resize",i),window.removeEventListener("scroll",i,!0),e&&"hidePopover"in e&&e.matches(":popover-open")&&e.hidePopover()}},[d]),n.useEffect(()=>{if(!d)return;const e=i=>{const s=i.target;$.current?.contains(s)||K.current?.contains(s)||k(!1)};return document.addEventListener("pointerdown",e,!0),()=>document.removeEventListener("pointerdown",e,!0)},[d]),n.useLayoutEffect(()=>{if(!d||w<0)return;const e=K.current?.querySelector(`[data-index="${w}"]`);e&&(te({top:e.offsetTop,height:e.offsetHeight}),e.scrollIntoView({block:"nearest"}))},[w,d,z]);const se=e=>{const i=Date.now();D.current.text=i-D.current.at>700?e:D.current.text+e,D.current.at=i;const s=D.current.text.toLowerCase(),y=d?w:t.findIndex(S=>S.value===f),G=[...t.keys()].map(S=>(S+y+(s.length===1?1:0)+t.length)%t.length).find(S=>q(S)&&t[S].label.toLowerCase().startsWith(s));G!==void 0&&(d?L(G):W(G))},ne=e=>{if(!v){if(!d){e.key==="ArrowDown"||e.key==="ArrowUp"||e.key==="Enter"||e.key===" "?(e.preventDefault(),r()):e.key.length===1&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&se(e.key);return}switch(e.key){case"ArrowDown":e.preventDefault(),L(i=>re(i,1));break;case"ArrowUp":e.preventDefault(),L(i=>re(i,-1));break;case"Home":case"PageUp":e.preventDefault(),L(Q());break;case"End":case"PageDown":e.preventDefault(),L(V());break;case"Enter":case" ":e.preventDefault(),e.key===" "&&Date.now()-D.current.at<700?se(" "):W(w);break;case"Escape":e.preventDefault(),k();break;case"Tab":k(!1);break;default:e.key.length===1&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&se(e.key)}}};return a.jsxs("div",{className:["ui-selc",H].filter(Boolean).join(" "),"data-size":J,"data-open":d||void 0,"data-invalid":Z||void 0,"data-disabled":v||void 0,children:[a.jsx("style",{href:"ui-select-clean",precedence:"default",children:ze}),u!=null&&a.jsxs("div",{className:"ui-selc__head",children:[a.jsx("label",{className:"ui-selc__label",id:A,htmlFor:_,children:u}),E&&a.jsx("span",{className:"ui-selc__optional",children:"Optional"})]}),a.jsxs("button",{ref:e=>{$.current=e,typeof F=="function"?F(e):F&&(F.current=e)},id:_,type:"button",className:"ui-selc__trigger",role:"combobox","aria-haspopup":"listbox","aria-expanded":d,"aria-controls":T,"aria-activedescendant":d&&w>=0?O(w):void 0,"aria-label":I,"aria-labelledby":I?void 0:u!=null?`${A} ${_}`:void 0,"aria-describedby":Y?M:void 0,"aria-invalid":Z||void 0,"aria-required":C||void 0,disabled:v,onClick:()=>d?k():r(),onKeyDown:ne,children:[p?.icon&&a.jsx("span",{className:"ui-selc__icon","aria-hidden":"true",children:p.icon}),a.jsx("span",{className:"ui-selc__value","data-empty":p?void 0:"",title:p?.label,children:p?p.label:j}),a.jsx("span",{className:"ui-selc__chevron","aria-hidden":"true",children:a.jsx(je,{})})]}),m&&a.jsx("input",{type:"hidden",name:m,value:f??""}),d&&a.jsxs("div",{ref:K,id:T,className:"ui-selc__list",role:"listbox","aria-labelledby":u!=null?A:void 0,"aria-label":u==null?I??j:void 0,popover:"manual","data-up":z?.up||void 0,style:z?{top:z.up?void 0:z.top,bottom:z.up?window.innerHeight-z.top:void 0,left:z.left,width:z.width,maxHeight:z.maxHeight}:void 0,onPointerLeave:()=>L(-1),children:[ee&&a.jsx("span",{className:"ui-selc__glow","aria-hidden":"true",style:{transform:`translateY(${ee.top}px)`,height:ee.height}}),t.map((e,i)=>a.jsxs("div",{id:O(i),className:"ui-selc__option",role:"option","data-index":i,"aria-selected":e.value===f,"aria-disabled":e.disabled||void 0,"data-active":i===w||void 0,onPointerMove:()=>e.disabled||i===w||L(i),onPointerDown:s=>s.preventDefault(),onClick:()=>W(i),children:[e.icon&&a.jsx("span",{className:"ui-selc__icon","aria-hidden":"true",children:e.icon}),a.jsxs("span",{className:"ui-selc__text",children:[a.jsx("span",{className:"ui-selc__option-label",children:e.label}),e.description&&a.jsx("span",{className:"ui-selc__option-hint",children:e.description})]}),a.jsx("span",{className:"ui-selc__check","aria-hidden":"true",children:e.value===f&&a.jsx(Ne,{})})]},e.value))]}),Y&&a.jsx("p",{className:"ui-selc__message",id:M,"aria-live":ce(b)?"polite":void 0,children:Y},ce(b)?"error":"hint")]})}const ye=["sm","md","lg"],ce=t=>t!=null&&typeof t!="boolean"&&t!=="";function je(){return a.jsx("svg",{viewBox:"0 0 24 24",width:"14",height:"14",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:a.jsx("path",{d:"m7 10 5 5 5-5"})})}function Ne(){return a.jsx("svg",{viewBox:"0 0 24 24",width:"14",height:"14",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:a.jsx("path",{className:"ui-selc__tick",d:"M5 12.5 9.5 17 19 7",pathLength:1})})}const ze=`
/* Colors and motion as variables – override them on .ui-selc (see Theming in the docs) */
.ui-selc {
  --ui-selc-title: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-selc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-selc-subtle: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-selc-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.3));
  --ui-selc-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-selc-surface: var(--aui-surface, #ffffff);
  --ui-selc-menu: var(--aui-surface, #ffffff);
  --ui-selc-glow: rgba(0, 0, 0, 0.045);
  --ui-selc-readonly: rgba(0, 0, 0, 0.02);
  --ui-selc-shadow: 0 0 0 0.5px var(--aui-border, rgba(0, 0, 0, 0.08)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-selc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.13)), 0 1px 1px -1px rgba(0, 0, 0, 0.12), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  --ui-selc-shadow-open: 0 0 0 1px var(--aui-border-strong, rgba(0, 0, 0, 0.28)), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  --ui-selc-shadow-menu: 0 0 0 0.5px rgba(0, 0, 0, 0.08), 0 8px 24px -6px rgba(0, 0, 0, 0.14), 0 2px 6px -2px rgba(0, 0, 0, 0.06);
  --ui-selc-danger: var(--aui-danger, #c4320a);
  --ui-selc-danger-edge: color-mix(in srgb, var(--aui-red, #f04438) 55%, transparent);
  --ui-selc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-selc-ease: cubic-bezier(0.22, 1, 0.36, 1);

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
  color: var(--ui-selc-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-selc[data-size="sm"] { --h: 28px; --px: 8px; --radius: calc(var(--aui-radius, 7px) - 1px); }
.ui-selc[data-size="lg"] { --h: 36px; --px: 12px; --fs: 14px; --radius: calc(var(--aui-radius, 7px) + 1px); }
/* Touch screens: a comfortable tap height and 16px text */
@media (pointer: coarse) {
  .ui-selc { --fs: 16px; }
  .ui-selc[data-size="sm"] { --h: 34px; }
  .ui-selc[data-size="md"] { --h: 38px; }
  .ui-selc[data-size="lg"] { --h: 40px; }
}

.ui-selc__head { display: flex; align-items: baseline; gap: 6px; min-width: 0; }
.ui-selc__label { min-width: 0; font-weight: 500; color: var(--ui-selc-title); overflow-wrap: anywhere; cursor: default; }
.ui-selc__optional { flex: none; font-size: 12px; line-height: 16px; color: var(--ui-selc-subtle); }

/* The field: the Text Field's look – white, a hairline edge that firms up on hover and while open */
.ui-selc__trigger {
  display: flex;
  align-items: center;
  gap: 8px;
  box-sizing: border-box;
  width: 100%;
  height: var(--h);
  min-width: 0;
  margin: 0;
  padding: 0 calc(var(--px) - 2px) 0 var(--px);
  border: 0;
  border-radius: var(--radius);
  background: var(--ui-selc-surface);
  box-shadow: var(--ui-selc-shadow);
  font: inherit;
  font-size: var(--fs);
  color: var(--ui-selc-ink);
  text-align: start;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: box-shadow 140ms ease, background-color 140ms ease;
}
.ui-selc__trigger:hover { box-shadow: var(--ui-selc-shadow-hover); }
.ui-selc[data-open] .ui-selc__trigger { box-shadow: var(--ui-selc-shadow-open); }
.ui-selc__trigger:focus-visible { outline: 2px solid var(--ui-selc-focus); outline-offset: 2px; }
.ui-selc[data-invalid] .ui-selc__trigger { box-shadow: 0 0 0 1px var(--ui-selc-danger-edge), 0 1px 2px 0 rgba(0, 0, 0, 0.05); }
.ui-selc__trigger:disabled { background: var(--ui-selc-readonly); box-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06); cursor: not-allowed; }
.ui-selc[data-disabled] { opacity: 0.55; }

.ui-selc__value { flex: 1; min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.ui-selc__value[data-empty] { color: var(--ui-selc-faint); }
.ui-selc__icon { display: grid; flex: none; place-items: center; width: 16px; height: 16px; color: var(--ui-selc-icon); }
.ui-selc__icon > svg, .ui-selc__icon > img { display: block; width: 16px; height: 16px; }
.ui-selc__chevron { display: grid; flex: none; place-items: center; width: 16px; height: 16px; color: var(--ui-selc-icon); transition: transform 240ms var(--ui-selc-ease); }
.ui-selc[data-open] .ui-selc__chevron { transform: rotate(180deg); }

/* The list: a white card in the top layer, at the field's edge */
.ui-selc__list {
  position: fixed;
  inset: auto;
  z-index: 1000;
  box-sizing: border-box;
  margin: 0;
  padding: 4px;
  border: 0;
  border-radius: 10px;
  background: var(--ui-selc-menu);
  box-shadow: var(--ui-selc-shadow-menu);
  color: var(--ui-selc-ink);
  font: inherit;
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
  transform-origin: top center;
  animation: ui-selc-in 200ms var(--ui-selc-ease) both;
}
.ui-selc__list[data-up] { transform-origin: bottom center; }
.ui-selc__list::backdrop { display: none; }

/* One soft highlight that glides between the rows */
.ui-selc__glow {
  position: absolute;
  top: 0;
  left: 4px;
  right: 4px;
  border-radius: 6px;
  background: var(--ui-selc-glow);
  pointer-events: none;
  transition: transform 180ms var(--ui-selc-ease), height 180ms var(--ui-selc-ease);
}

.ui-selc__option {
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 32px;
  padding: 6px 8px;
  box-sizing: border-box;
  border-radius: 6px;
  font-size: 13px;
  line-height: 20px;
  cursor: pointer;
  user-select: none;
}
.ui-selc__option[aria-disabled] { color: var(--ui-selc-faint); cursor: default; }
.ui-selc__option[aria-disabled] .ui-selc__icon { opacity: 0.5; }
.ui-selc__text { display: grid; flex: 1; min-width: 0; }
.ui-selc__option-label { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.ui-selc__option[aria-selected="true"] .ui-selc__option-label { font-weight: 500; }
.ui-selc__option-hint { overflow: hidden; font-size: 12px; line-height: 16px; white-space: nowrap; text-overflow: ellipsis; color: var(--ui-selc-subtle); }
.ui-selc__check { display: grid; flex: none; place-items: center; width: 16px; height: 16px; color: var(--ui-selc-ink); }
.ui-selc__tick { stroke-dasharray: 1; animation: ui-selc-draw 280ms 40ms var(--ui-selc-ease) both; }
@media (pointer: coarse) {
  .ui-selc__option { min-height: 40px; font-size: 15px; }
}

.ui-selc__message { margin: 0; font-size: 12px; line-height: 16px; color: var(--ui-selc-subtle); overflow-wrap: anywhere; animation: ui-selc-message 260ms var(--ui-selc-ease); }
.ui-selc[data-invalid] .ui-selc__message { color: var(--ui-selc-danger); }

@keyframes ui-selc-in {
  from { opacity: 0; transform: translateY(-4px) scale(0.98); }
}
.ui-selc__list[data-up] { animation-name: ui-selc-in-up; }
@keyframes ui-selc-in-up {
  from { opacity: 0; transform: translateY(4px) scale(0.98); }
}
@keyframes ui-selc-draw {
  from { stroke-dashoffset: 1; }
  to { stroke-dashoffset: 0; }
}
@keyframes ui-selc-message {
  from { opacity: 0; transform: translateY(-3px); filter: blur(2px); }
}

@media (prefers-reduced-motion: reduce) {
  .ui-selc *, .ui-selc__list { animation-duration: 1ms !important; }
  .ui-selc__glow, .ui-selc__chevron, .ui-selc__trigger { transition-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-selc {
  --ui-selc-title: var(--aui-ink, rgba(255, 255, 255, 0.92));
  --ui-selc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-selc-subtle: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-selc-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.3));
  --ui-selc-icon: var(--aui-muted, rgba(255, 255, 255, 0.5));
  --ui-selc-surface: var(--aui-surface, #1c1c1e);
  --ui-selc-menu: var(--aui-surface, #1f1f22);
  --ui-selc-glow: rgba(255, 255, 255, 0.07);
  --ui-selc-readonly: rgba(255, 255, 255, 0.03);
  --ui-selc-shadow: 0 0 0 0.5px var(--aui-border, rgba(255, 255, 255, 0.14)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-selc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.2)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-selc-shadow-open: 0 0 0 1px var(--aui-border-strong, rgba(255, 255, 255, 0.3)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-selc-shadow-menu: 0 0 0 0.5px rgba(255, 255, 255, 0.12), 0 12px 32px -8px rgba(0, 0, 0, 0.6);
  --ui-selc-danger: var(--aui-danger, #ff8a7a);
  --ui-selc-danger-edge: color-mix(in srgb, var(--aui-red, #ff6b5f) 50%, transparent);
  --ui-selc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;ie("s",Object.freeze(Object.defineProperty({__proto__:null,Select:ue},Symbol.toStringTag,{value:"Module"})));function Se({options:t,value:o,defaultValue:c=null,onChange:g,placeholder:j="Choose…",label:u,hint:x,error:b,optional:E=!1,size:P="md",disabled:v=!1,name:m,required:C,id:B,className:H,"aria-label":I,ref:F}){const N=n.useId(),_=B??`${N}-trigger`,T=`${N}-list`,A=`${N}-label`,M=`${N}-message`,O=e=>`${N}-option-${e}`,[l,h]=n.useState(c),f=o!==void 0?o:l,p=t.find(e=>e.value===f)??null,[d,U]=n.useState(!1),[w,L]=n.useState(-1),[z,R]=n.useState(null),[ee,te]=n.useState(null),$=n.useRef(null),K=n.useRef(null),D=n.useRef({text:"",at:0}),Z=!!b,Y=de(b)?b:de(x)?x:null,J=Ce.includes(P)?P:"md",q=e=>e>=0&&e<t.length&&!t[e].disabled,Q=()=>t.findIndex(e=>!e.disabled),V=()=>{for(let e=t.length-1;e>=0;e--)if(!t[e].disabled)return e;return-1},re=(e,i)=>{for(let s=e+i;s>=0&&s<t.length;s+=i)if(!t[s].disabled)return s;return e},r=e=>{if(v||!t.length)return;const i=t.findIndex(s=>s.value===f);L(q(i)?i:Q()),U(!0)},k=(e=!0)=>{U(!1),te(null),R(null),e&&$.current?.focus({preventScroll:!0})},W=e=>{if(!q(e))return;const i=t[e];o===void 0&&h(i.value),i.value!==f&&g?.(i.value,i),k()},X=()=>{const e=$.current;if(!e)return;const i=e.getBoundingClientRect(),s=4,y=8,ae=window.innerHeight-i.bottom-s-y,G=i.top-s-y,S=Math.min(K.current?.scrollHeight??280,288),oe=ae<Math.min(S,160)&&G>ae,le=Math.max(i.width,180),ve=Math.min(Math.max(y,i.left),window.innerWidth-le-y);R({top:oe?i.top-s:i.bottom+s,left:ve,width:le,maxHeight:Math.max(120,Math.min(288,oe?G:ae)),up:oe})};n.useLayoutEffect(()=>{if(!d)return;const e=K.current;e&&"showPopover"in e&&!e.matches(":popover-open")&&e.showPopover(),X();const i=()=>X();return window.addEventListener("resize",i),window.addEventListener("scroll",i,!0),()=>{window.removeEventListener("resize",i),window.removeEventListener("scroll",i,!0),e&&"hidePopover"in e&&e.matches(":popover-open")&&e.hidePopover()}},[d]),n.useEffect(()=>{if(!d)return;const e=i=>{const s=i.target;$.current?.contains(s)||K.current?.contains(s)||k(!1)};return document.addEventListener("pointerdown",e,!0),()=>document.removeEventListener("pointerdown",e,!0)},[d]),n.useLayoutEffect(()=>{if(!d||w<0)return;const e=K.current?.querySelector(`[data-index="${w}"]`);e&&(te({top:e.offsetTop,height:e.offsetHeight}),e.scrollIntoView({block:"nearest"}))},[w,d,z]);const se=e=>{const i=Date.now();D.current.text=i-D.current.at>700?e:D.current.text+e,D.current.at=i;const s=D.current.text.toLowerCase(),y=d?w:t.findIndex(S=>S.value===f),G=[...t.keys()].map(S=>(S+y+(s.length===1?1:0)+t.length)%t.length).find(S=>q(S)&&t[S].label.toLowerCase().startsWith(s));G!==void 0&&(d?L(G):W(G))},ne=e=>{if(!v){if(!d){e.key==="ArrowDown"||e.key==="ArrowUp"||e.key==="Enter"||e.key===" "?(e.preventDefault(),r()):e.key.length===1&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&se(e.key);return}switch(e.key){case"ArrowDown":e.preventDefault(),L(i=>re(i,1));break;case"ArrowUp":e.preventDefault(),L(i=>re(i,-1));break;case"Home":case"PageUp":e.preventDefault(),L(Q());break;case"End":case"PageDown":e.preventDefault(),L(V());break;case"Enter":case" ":e.preventDefault(),e.key===" "&&Date.now()-D.current.at<700?se(" "):W(w);break;case"Escape":e.preventDefault(),k();break;case"Tab":k(!1);break;default:e.key.length===1&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&se(e.key)}}};return a.jsxs("div",{className:["ui-sel",H].filter(Boolean).join(" "),"data-size":J,"data-open":d||void 0,"data-invalid":Z||void 0,"data-disabled":v||void 0,children:[a.jsx("style",{href:"ui-select",precedence:"default",children:Me}),u!=null&&a.jsxs("div",{className:"ui-sel__head",children:[a.jsx("label",{className:"ui-sel__label",id:A,htmlFor:_,children:u}),E&&a.jsx("span",{className:"ui-sel__optional",children:"Optional"})]}),a.jsxs("button",{ref:e=>{$.current=e,typeof F=="function"?F(e):F&&(F.current=e)},id:_,type:"button",className:"ui-sel__trigger",role:"combobox","aria-haspopup":"listbox","aria-expanded":d,"aria-controls":T,"aria-activedescendant":d&&w>=0?O(w):void 0,"aria-label":I,"aria-labelledby":I?void 0:u!=null?`${A} ${_}`:void 0,"aria-describedby":Y?M:void 0,"aria-invalid":Z||void 0,"aria-required":C||void 0,disabled:v,onClick:()=>d?k():r(),onKeyDown:ne,children:[p?.icon&&a.jsx("span",{className:"ui-sel__icon","aria-hidden":"true",children:p.icon}),a.jsx("span",{className:"ui-sel__value","data-empty":p?void 0:"",title:p?.label,children:p?p.label:j}),a.jsx("span",{className:"ui-sel__chevron","aria-hidden":"true",children:a.jsx(Ie,{})})]}),m&&a.jsx("input",{type:"hidden",name:m,value:f??""}),d&&a.jsxs("div",{ref:K,id:T,className:"ui-sel__list",role:"listbox","aria-labelledby":u!=null?A:void 0,"aria-label":u==null?I??j:void 0,popover:"manual","data-up":z?.up||void 0,style:z?{top:z.up?void 0:z.top,bottom:z.up?window.innerHeight-z.top:void 0,left:z.left,width:z.width,maxHeight:z.maxHeight}:void 0,onPointerLeave:()=>L(-1),children:[ee&&a.jsx("span",{className:"ui-sel__glow","aria-hidden":"true",style:{transform:`translateY(${ee.top}px)`,height:ee.height}}),t.map((e,i)=>a.jsxs("div",{id:O(i),className:"ui-sel__option",role:"option","data-index":i,"aria-selected":e.value===f,"aria-disabled":e.disabled||void 0,"data-active":i===w||void 0,onPointerMove:()=>e.disabled||i===w||L(i),onPointerDown:s=>s.preventDefault(),onClick:()=>W(i),children:[e.icon&&a.jsx("span",{className:"ui-sel__icon","aria-hidden":"true",children:e.icon}),a.jsxs("span",{className:"ui-sel__text",children:[a.jsx("span",{className:"ui-sel__option-label",children:e.label}),e.description&&a.jsx("span",{className:"ui-sel__option-hint",children:e.description})]}),a.jsx("span",{className:"ui-sel__check","aria-hidden":"true",children:e.value===f&&a.jsx(Te,{})})]},e.value))]}),Y&&a.jsx("p",{className:"ui-sel__message",id:M,"aria-live":de(b)?"polite":void 0,children:Y},de(b)?"error":"hint")]})}const Ce=["sm","md","lg"],de=t=>t!=null&&typeof t!="boolean"&&t!=="";function Ie(){return a.jsx("svg",{viewBox:"0 0 24 24",width:"14",height:"14",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:a.jsx("path",{d:"m7 10 5 5 5-5"})})}function Te(){return a.jsx("svg",{viewBox:"0 0 24 24",width:"14",height:"14",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:a.jsx("path",{className:"ui-sel__tick",d:"M5 12.5 9.5 17 19 7",pathLength:1})})}const Me=`
/* Colors and motion as variables – override them on .ui-sel (see Theming in the docs) */
.ui-sel {
  --ui-sel-title: var(--aui-ink, #171717);
  --ui-sel-ink: var(--aui-ink, #171717);
  --ui-sel-subtle: var(--aui-muted, #8f8f8f);
  --ui-sel-faint: var(--aui-placeholder, #b5b5b5);
  --ui-sel-icon: var(--aui-muted, #8f8f8f);
  --ui-sel-surface: var(--aui-surface, #ffffff);
  --ui-sel-menu: var(--aui-surface, #ffffff);
  --ui-sel-line: var(--aui-border, #e6e6e8);
  --ui-sel-edge: var(--aui-border-strong, #d4d4d8);
  --ui-sel-edge-open: var(--aui-border-strong, #b4b4bb);
  --ui-sel-glow: #f4f4f5;
  --ui-sel-readonly: #fafafa;
  --ui-sel-shadow-menu: 0 0 0 1px rgba(0, 0, 0, 0.06), 0 18px 40px -12px rgba(0, 0, 0, 0.18), 0 4px 12px -4px rgba(0, 0, 0, 0.06);
  --ui-sel-danger: var(--aui-danger, #c4320a);
  --ui-sel-danger-edge: #ff8a7a;
  --ui-sel-danger-wash: color-mix(in srgb, var(--aui-red, #f04438) 4%, transparent);
  --ui-sel-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-sel-ease: cubic-bezier(0.22, 1, 0.36, 1);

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
  color: var(--ui-sel-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-sel[data-size="sm"] { --h: 32px; --px: 10px; --fs: 13px; --radius: calc(var(--aui-radius, 10px) - 1px); }
.ui-sel[data-size="lg"] { --h: 40px; --px: 14px; --fs: 14px; --radius: calc(var(--aui-radius, 10px) + 2px); }
/* Touch screens: a comfortable tap height and 16px text */
@media (pointer: coarse) {
  .ui-sel { --fs: 16px; }
  .ui-sel[data-size="sm"] { --h: 36px; }
  .ui-sel[data-size="md"] { --h: 40px; }
  .ui-sel[data-size="lg"] { --h: 44px; }
}

.ui-sel__head { display: flex; align-items: baseline; gap: 6px; min-width: 0; padding: 0 2px; }
.ui-sel__label { min-width: 0; font-size: 13px; font-weight: 500; color: var(--ui-sel-title); overflow-wrap: anywhere; cursor: default; }
.ui-sel__optional { flex: none; font-size: 12px; line-height: 16px; color: var(--ui-sel-subtle); }

/* The field: the Text Field's look – white with a 1px gray edge that darkens on hover and while open */
.ui-sel__trigger {
  display: flex;
  align-items: center;
  gap: 8px;
  box-sizing: border-box;
  width: 100%;
  height: var(--h);
  min-width: 0;
  margin: 0;
  padding: 0 calc(var(--px) - 2px) 0 var(--px);
  border: 0;
  border-radius: var(--radius);
  background: var(--ui-sel-surface);
  box-shadow: 0 0 0 1px var(--ui-sel-line), 0 1px 2px rgba(0, 0, 0, 0.04);
  font: inherit;
  font-size: var(--fs);
  color: var(--ui-sel-ink);
  text-align: start;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: box-shadow 140ms ease, background-color 140ms ease;
}
.ui-sel__trigger:hover { box-shadow: 0 0 0 1px var(--ui-sel-edge), 0 1px 2px rgba(0, 0, 0, 0.04); }
.ui-sel[data-open] .ui-sel__trigger { box-shadow: 0 0 0 1px var(--ui-sel-edge-open), 0 1px 2px rgba(0, 0, 0, 0.04); }
.ui-sel__trigger:focus-visible { outline: 2px solid var(--ui-sel-focus); outline-offset: 2px; }
.ui-sel[data-invalid] .ui-sel__trigger { background: var(--ui-sel-danger-wash); box-shadow: 0 0 0 1px var(--ui-sel-danger-edge), 0 1px 2px rgba(0, 0, 0, 0.04); }
.ui-sel__trigger:disabled { background: var(--ui-sel-readonly); box-shadow: 0 0 0 1px var(--ui-sel-line); cursor: not-allowed; }
.ui-sel[data-disabled] { opacity: 0.55; }

.ui-sel__value { flex: 1; min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.ui-sel__value[data-empty] { color: var(--ui-sel-faint); }
.ui-sel__icon { display: grid; flex: none; place-items: center; width: 16px; height: 16px; color: var(--ui-sel-icon); }
.ui-sel__icon > svg, .ui-sel__icon > img { display: block; width: 16px; height: 16px; }
.ui-sel__chevron { display: grid; flex: none; place-items: center; width: 16px; height: 16px; color: var(--ui-sel-icon); transition: transform 240ms var(--ui-sel-ease); }
.ui-sel[data-open] .ui-sel__chevron { transform: rotate(180deg); }

/* The list: a white card in the top layer, at the field's edge */
.ui-sel__list {
  position: fixed;
  inset: auto;
  z-index: 1000;
  box-sizing: border-box;
  margin: 0;
  padding: 5px;
  border: 0;
  border-radius: 14px;
  background: var(--ui-sel-menu);
  box-shadow: var(--ui-sel-shadow-menu);
  color: var(--ui-sel-ink);
  font: inherit;
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
  transform-origin: top center;
  animation: ui-sel-in 200ms var(--ui-sel-ease) both;
}
.ui-sel__list[data-up] { transform-origin: bottom center; }
.ui-sel__list::backdrop { display: none; }

/* One soft highlight that glides between the rows */
.ui-sel__glow {
  position: absolute;
  top: 0;
  left: 5px;
  right: 5px;
  border-radius: 9px;
  background: var(--ui-sel-glow);
  pointer-events: none;
  transition: transform 180ms var(--ui-sel-ease), height 180ms var(--ui-sel-ease);
}

.ui-sel__option {
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 34px;
  padding: 7px 10px;
  box-sizing: border-box;
  border-radius: 9px;
  font-size: 13.5px;
  line-height: 20px;
  cursor: pointer;
  user-select: none;
}
.ui-sel__option[aria-disabled] { color: var(--ui-sel-faint); cursor: default; }
.ui-sel__option[aria-disabled] .ui-sel__icon { opacity: 0.5; }
.ui-sel__text { display: grid; flex: 1; min-width: 0; }
.ui-sel__option-label { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.ui-sel__option[aria-selected="true"] .ui-sel__option-label { font-weight: 500; }
.ui-sel__option-hint { overflow: hidden; font-size: 12px; line-height: 16px; white-space: nowrap; text-overflow: ellipsis; color: var(--ui-sel-subtle); }
.ui-sel__check { display: grid; flex: none; place-items: center; width: 16px; height: 16px; color: var(--ui-sel-ink); }
.ui-sel__tick { stroke-dasharray: 1; animation: ui-sel-draw 280ms 40ms var(--ui-sel-ease) both; }
@media (pointer: coarse) {
  .ui-sel__option { min-height: 40px; font-size: 15px; }
}

.ui-sel__message { margin: 0; padding: 0 2px; font-size: 12.5px; line-height: 17px; color: var(--ui-sel-subtle); overflow-wrap: anywhere; animation: ui-sel-message 260ms var(--ui-sel-ease); }
.ui-sel[data-invalid] .ui-sel__message { color: var(--ui-sel-danger); }

@keyframes ui-sel-in {
  from { opacity: 0; transform: translateY(-4px) scale(0.98); }
}
.ui-sel__list[data-up] { animation-name: ui-sel-in-up; }
@keyframes ui-sel-in-up {
  from { opacity: 0; transform: translateY(4px) scale(0.98); }
}
@keyframes ui-sel-draw {
  from { stroke-dashoffset: 1; }
  to { stroke-dashoffset: 0; }
}
@keyframes ui-sel-message {
  from { opacity: 0; transform: translateY(-3px); filter: blur(2px); }
}

@media (prefers-reduced-motion: reduce) {
  .ui-sel *, .ui-sel__list { animation-duration: 1ms !important; }
  .ui-sel__glow, .ui-sel__chevron, .ui-sel__trigger { transition-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-sel {
  --ui-sel-title: var(--aui-ink, #ededed);
  --ui-sel-ink: var(--aui-ink, #ededed);
  --ui-sel-subtle: var(--aui-muted, #8b8b92);
  --ui-sel-faint: var(--aui-placeholder, #5c5c63);
  --ui-sel-icon: var(--aui-muted, #8b8b92);
  --ui-sel-surface: var(--aui-surface, #19191b);
  --ui-sel-menu: var(--aui-surface, #19191b);
  --ui-sel-line: var(--aui-border, #2a2a2e);
  --ui-sel-edge: var(--aui-border-strong, #3a3a40);
  --ui-sel-edge-open: var(--aui-border-strong, #4e4e55);
  --ui-sel-glow: #26262a;
  --ui-sel-readonly: #151517;
  --ui-sel-shadow-menu: 0 0 0 1px rgba(255, 255, 255, 0.06), 0 18px 40px -12px rgba(0, 0, 0, 0.6);
  --ui-sel-danger: var(--aui-danger, #ff8a7a);
  --ui-sel-danger-edge: color-mix(in srgb, var(--aui-red, #ff6b5f) 45%, transparent);
  --ui-sel-danger-wash: color-mix(in srgb, var(--aui-red, #ff6b5f) 6%, transparent);
  --ui-sel-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;ie("a",Object.freeze(Object.defineProperty({__proto__:null,Select:Se},Symbol.toStringTag,{value:"Module"})));function $e({orientation:t="horizontal",decorative:o=!0,label:c,className:g,...j}){const u=t==="vertical",x=!u&&c!=null&&c!==!1&&c!=="",b=x&&(typeof c=="string"||typeof c=="number")?String(c):void 0,E=o?x?{}:{role:"none"}:{role:"separator","aria-orientation":u?"vertical":void 0,"aria-label":b};return a.jsxs(a.Fragment,{children:[a.jsx("style",{href:"ui-separator-clean",precedence:"default",children:De}),a.jsx("div",{className:["ui-sepc",g].filter(Boolean).join(" "),"data-orientation":u?"vertical":"horizontal","data-label":x?"":void 0,...E,...j,children:x&&a.jsxs(a.Fragment,{children:[a.jsx("span",{className:"ui-sepc__line","aria-hidden":"true"}),a.jsx("span",{className:"ui-sepc__label",children:c}),a.jsx("span",{className:"ui-sepc__line","aria-hidden":"true"})]})})]})}const De=`
/* Colors as variables – override them on .ui-sepc (see Theming in the docs) */
.ui-sepc {
  --ui-sepc-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-sepc-text: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-sepc-weight: 0.5px;
  flex: none;
  box-sizing: border-box;
}

/* A line across: a border, so it stays one crisp device pixel on any screen */
.ui-sepc[data-orientation="horizontal"]:not([data-label]) {
  width: 100%;
  height: 0;
  border-top: var(--ui-sepc-weight) solid var(--ui-sepc-line);
}

/* Upright between tools: 16px high, centred in its row – set height to change it */
.ui-sepc[data-orientation="vertical"] {
  display: inline-block;
  align-self: center;
  width: 0;
  vertical-align: middle;
  height: 16px;
  border-inline-start: var(--ui-sepc-weight) solid var(--ui-sepc-line);
}

/* With a label: line · word · line, the word in the middle */
.ui-sepc[data-label] {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 12px;
  line-height: 16px;
  color: var(--ui-sepc-text);
  -webkit-font-smoothing: antialiased;
}
.ui-sepc__line {
  flex: 1 1 0;
  min-width: 12px;
  height: 0;
  border-top: var(--ui-sepc-weight) solid var(--ui-sepc-line);
}
/* A long label wraps inside the middle rather than pushing the lines out */
.ui-sepc__label {
  flex: 0 1 auto;
  min-width: 0;
  max-width: 80%;
  text-align: center;
  overflow-wrap: anywhere;
}

/* Windows high contrast: the line keeps a system color */
@media (forced-colors: active) {
  .ui-sepc { --ui-sepc-line: CanvasText; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-sepc {
  --ui-sepc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-sepc-text: var(--aui-muted, rgba(255, 255, 255, 0.45));
}
`;ie("b",Object.freeze(Object.defineProperty({__proto__:null,Separator:$e},Symbol.toStringTag,{value:"Module"})));function Ee({orientation:t="horizontal",decorative:o=!0,label:c,className:g,...j}){const u=t==="vertical",x=!u&&c!=null&&c!==!1&&c!=="",b=x&&(typeof c=="string"||typeof c=="number")?String(c):void 0,E=o?x?{}:{role:"none"}:{role:"separator","aria-orientation":u?"vertical":void 0,"aria-label":b};return a.jsxs(a.Fragment,{children:[a.jsx("style",{href:"ui-separator",precedence:"default",children:Le}),a.jsx("div",{className:["ui-sep",g].filter(Boolean).join(" "),"data-orientation":u?"vertical":"horizontal","data-label":x?"":void 0,...E,...j,children:x&&a.jsxs(a.Fragment,{children:[a.jsx("span",{className:"ui-sep__line","aria-hidden":"true"}),a.jsx("span",{className:"ui-sep__label",children:c}),a.jsx("span",{className:"ui-sep__line","aria-hidden":"true"})]})})]})}const Le=`
/* Colors as variables – override them on .ui-sep (see Theming in the docs) */
.ui-sep {
  --ui-sep-line: var(--aui-border, #ececec);
  --ui-sep-text: var(--aui-muted, #8f8f8f);
  --ui-sep-weight: 1px;
  flex: none;
  box-sizing: border-box;
}

/* A line across: a border, so it stays one crisp device pixel on any screen */
.ui-sep[data-orientation="horizontal"]:not([data-label]) {
  width: 100%;
  height: 0;
  border-top: var(--ui-sep-weight) solid var(--ui-sep-line);
}

/* Upright between tools: 18px high, centred in its row – set height to change it */
.ui-sep[data-orientation="vertical"] {
  display: inline-block;
  align-self: center;
  width: 0;
  vertical-align: middle;
  height: 18px;
  border-inline-start: var(--ui-sep-weight) solid var(--ui-sep-line);
}

/* With a label: line · word · line, the word in the middle */
.ui-sep[data-label] {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 12.5px;
  line-height: 18px;
  color: var(--ui-sep-text);
  -webkit-font-smoothing: antialiased;
}
.ui-sep__line {
  flex: 1 1 0;
  min-width: 12px;
  height: 0;
  border-top: var(--ui-sep-weight) solid var(--ui-sep-line);
}
/* A long label wraps inside the middle rather than pushing the lines out */
.ui-sep__label {
  flex: 0 1 auto;
  min-width: 0;
  max-width: 80%;
  text-align: center;
  overflow-wrap: anywhere;
}

/* Windows high contrast: the line keeps a system color */
@media (forced-colors: active) {
  .ui-sep { --ui-sep-line: CanvasText; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-sep {
  --ui-sep-line: var(--aui-border, #2a2a2e);
  --ui-sep-text: var(--aui-muted, #8b8b92);
}
`;ie("c",Object.freeze(Object.defineProperty({__proto__:null,Separator:Ee},Symbol.toStringTag,{value:"Module"})));function Be({width:t="100%",height:o=12,radius:c,line:g,className:j,style:u,...x}){const b=a.jsx("span",{...g?{}:x,className:["ui-sklc",g?null:j].filter(Boolean).join(" "),style:{width:t,height:o,borderRadius:c,...g?null:u},"aria-hidden":"true"});return a.jsxs(a.Fragment,{children:[a.jsx("style",{href:"ui-skeleton-clean",precedence:"default",children:_e}),g?a.jsx("span",{...x,className:["ui-sklc__line",j].filter(Boolean).join(" "),style:{height:g===!0?"1lh":g,...u},"aria-hidden":"true",children:b}):b]})}function Ae({label:t="Loading",className:o,children:c,...g}){return a.jsxs("div",{...g,className:["ui-sklc-loading",o].filter(Boolean).join(" "),role:"status","aria-busy":"true","aria-label":t,children:[a.jsx("style",{href:"ui-skeleton-clean",precedence:"default",children:_e}),c]})}const _e=`
/* Colors and motion as variables – override them on .ui-sklc (see Theming in the docs) */
.ui-sklc {
  --ui-sklc-fill: rgba(0, 0, 0, 0.06);
  --ui-sklc-sheen: rgba(255, 255, 255, 0.7);
  --ui-sklc-speed: 1.6s;
  --ui-sklc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

  position: relative;
  display: block;
  flex: none;
  box-sizing: border-box;
  max-width: 100%;
  overflow: hidden;
  border-radius: var(--aui-radius-sm, 6px);
  background: var(--ui-sklc-fill);
}
/* The sheen: every skeleton sweeps at the same time, so a whole list breathes as one */
.ui-sklc::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, transparent, var(--ui-sklc-sheen), transparent);
  translate: -100% 0;
  animation: ui-sklc-sweep var(--ui-sklc-speed) var(--ui-sklc-ease) infinite;
}
@keyframes ui-sklc-sweep { 60%, 100% { translate: 100% 0; } }

/* line: a box one text line tall, the shape centered in it */
.ui-sklc__line { display: flex; align-items: center; min-width: 0; max-width: 100%; }

/* The wrapper fades in a beat late – a load under 150ms never shows the skeletons at all */
.ui-sklc-loading { --ui-sklc-delay: 150ms; animation: ui-sklc-in 300ms ease var(--ui-sklc-delay) both; }
@keyframes ui-sklc-in { from { opacity: 0; } }

@media (prefers-reduced-motion: reduce) {
  .ui-sklc::after { display: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-sklc {
  --ui-sklc-fill: rgba(255, 255, 255, 0.09);
  --ui-sklc-sheen: rgba(255, 255, 255, 0.06);
}
`;ie("d",Object.freeze(Object.defineProperty({__proto__:null,Loading:Ae,Skeleton:Be},Symbol.toStringTag,{value:"Module"})));function Oe({width:t="100%",height:o=12,radius:c,line:g,className:j,style:u,...x}){const b=a.jsx("span",{...g?{}:x,className:["ui-skl",g?null:j].filter(Boolean).join(" "),style:{width:t,height:o,borderRadius:c,...g?null:u},"aria-hidden":"true"});return a.jsxs(a.Fragment,{children:[a.jsx("style",{href:"ui-skeleton",precedence:"default",children:we}),g?a.jsx("span",{...x,className:["ui-skl__line",j].filter(Boolean).join(" "),style:{height:g===!0?"1lh":g,...u},"aria-hidden":"true",children:b}):b]})}function Re({label:t="Loading",className:o,children:c,...g}){return a.jsxs("div",{...g,className:["ui-skl-loading",o].filter(Boolean).join(" "),role:"status","aria-busy":"true","aria-label":t,children:[a.jsx("style",{href:"ui-skeleton",precedence:"default",children:we}),c]})}const we=`
/* Colors and motion as variables – override them on .ui-skl (see Theming in the docs) */
.ui-skl {
  --ui-skl-fill: #efefef;
  --ui-skl-sheen: rgba(255, 255, 255, 0.8);
  --ui-skl-speed: 1.6s;
  --ui-skl-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

  position: relative;
  display: block;
  flex: none;
  box-sizing: border-box;
  max-width: 100%;
  overflow: hidden;
  border-radius: var(--aui-radius-sm, 6px);
  background: var(--ui-skl-fill);
}
/* The sheen: every skeleton sweeps at the same time, so a whole list breathes as one */
.ui-skl::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, transparent, var(--ui-skl-sheen), transparent);
  translate: -100% 0;
  animation: ui-skl-sweep var(--ui-skl-speed) var(--ui-skl-ease) infinite;
}
@keyframes ui-skl-sweep { 60%, 100% { translate: 100% 0; } }

/* line: a box one text line tall, the shape centered in it */
.ui-skl__line { display: flex; align-items: center; min-width: 0; max-width: 100%; }

/* The wrapper fades in a beat late – a load under 150ms never shows the skeletons at all */
.ui-skl-loading { --ui-skl-delay: 150ms; animation: ui-skl-in 300ms ease var(--ui-skl-delay) both; }
@keyframes ui-skl-in { from { opacity: 0; } }

@media (prefers-reduced-motion: reduce) {
  .ui-skl::after { display: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-skl {
  --ui-skl-fill: #242428;
  --ui-skl-sheen: rgba(255, 255, 255, 0.05);
}
`;ie("e",Object.freeze(Object.defineProperty({__proto__:null,Loading:Re,Skeleton:Oe},Symbol.toStringTag,{value:"Module"})));const me=["No signal","Weak signal","Good signal","Strong signal"],pe=t=>{const o=Math.round(Number(t));return Number.isFinite(o)?Math.min(3,Math.max(0,o)):0},Pe=t=>/^\p{Lu}\p{Ll}/u.test(t)?t.charAt(0).toLowerCase()+t.slice(1):t;function Fe({title:t="Smart recommendation",options:o,onAccept:c,onUndo:g,defaultOpen:j=!0,className:u}){const[x,b]=n.useState(0),[E,P]=n.useState(null),[v,m]=n.useState(j),[C,B]=n.useState(!1),H=n.useRef(null),[I,F]=n.useState(!1);n.useLayoutEffect(()=>{const l=H.current,h=l?.querySelector(".ui-src__menu"),f=l?.closest(".ui-src");if(!C||!l||!h||!f||getComputedStyle(l).position==="static")return F(!1);F(l.getBoundingClientRect().right-h.offsetWidth<f.getBoundingClientRect().left-24)},[C]),n.useEffect(()=>{if(!C)return;const l=f=>!H.current?.contains(f.target)&&B(!1),h=f=>f.key==="Escape"&&B(!1);return window.addEventListener("pointerdown",l),window.addEventListener("keydown",h),()=>{window.removeEventListener("pointerdown",l),window.removeEventListener("keydown",h)}},[C]);const N=x<o.length?x:0,_=o[N];if(!_)return null;const T=N===0,A=E===N,M=pe(_.signal),O=`Accept ${Pe(String(_.label))}`;return a.jsxs(a.Fragment,{children:[a.jsx("style",{href:"ui-smart-recommendation-clean",precedence:"default",children:He}),a.jsxs("section",{className:["ui-src",u].filter(Boolean).join(" "),"aria-label":t,"data-accepted":A||void 0,children:[a.jsxs("button",{type:"button",className:"ui-src__head","aria-expanded":v,onClick:()=>m(l=>!l),children:[a.jsx(We,{}),a.jsx("span",{className:"ui-src__title",dir:"auto",title:t,children:t}),!T&&a.jsx("span",{className:"ui-src__pill",children:"Alternative"}),a.jsx("span",{className:"ui-src__chevron",children:a.jsx(he,{d:"m4.5 6.25 3.5 3.5 3.5-3.5"})})]}),a.jsx("div",{className:"ui-src__body","data-open":v||void 0,inert:!v,children:a.jsx("p",{className:"ui-src__reason",dir:"auto",children:_.reason},N)}),a.jsxs("footer",{className:"ui-src__foot",children:[a.jsxs("span",{className:"ui-src__signal","data-level":M,title:me[M],children:[a.jsx("span",{className:"ui-src__bars","aria-hidden":"true",children:[1,2,3].map(l=>a.jsx("span",{"data-on":M>=l||void 0},l))}),me[M]]}),a.jsxs("div",{className:"ui-src__actions",children:[o.length>1&&!A&&a.jsxs("div",{className:"ui-src__alt",ref:H,children:[a.jsxs("button",{type:"button",className:"ui-src__btn ui-src__btn--icon","aria-haspopup":"menu","aria-expanded":C,onClick:()=>B(l=>!l),children:[a.jsx(he,{d:"M5 12.5v-9M2.75 5.75 5 3.5l2.25 2.25M11 3.5v9M8.75 10.25 11 12.5l2.25-2.25"}),"Alternatives"]}),C&&a.jsx("div",{className:"ui-src__menu",role:"menu","data-flip":I||void 0,children:o.map((l,h)=>a.jsxs("button",{type:"button",role:"menuitemradio","aria-checked":h===N,className:"ui-src__option",onClick:()=>{b(h),B(!1),m(!0)},children:[a.jsxs("span",{className:"ui-src__option-label",children:[a.jsx("span",{className:"ui-src__option-name",dir:"auto",title:l.label,children:l.label}),h===0&&a.jsx("span",{className:"ui-src__tag",children:"Recommended"})]}),a.jsx("span",{className:"ui-src__mini","data-level":pe(l.signal),"aria-label":me[pe(l.signal)],children:[1,2,3].map(f=>a.jsx("span",{"data-on":pe(l.signal)>=f||void 0},f))})]},`${l.id}-${h}`))})]}),A?a.jsxs(a.Fragment,{children:[a.jsxs("span",{className:"ui-src__done",role:"status",children:[a.jsx(he,{d:"m3.5 8.5 3 3 6-7"}),a.jsxs("span",{className:"ui-src__done-text",title:`${_.label} accepted`,children:[a.jsx("bdi",{children:_.label})," accepted"]})]}),a.jsxs("button",{type:"button",className:"ui-src__btn ui-src__btn--icon",onClick:()=>{P(null),g?.(_)},children:[a.jsx(he,{d:"M3.5 6.5h6.25a2.75 2.75 0 0 1 0 5.5H8M5.75 4.25 3.5 6.5l2.25 2.25"}),"Undo"]})]}):a.jsx("button",{type:"button",className:"ui-src__btn ui-src__btn--primary",title:O,onClick:()=>{P(N),B(!1),c?.(_)},children:a.jsx("span",{className:"ui-src__btn-text",children:O})})]})]})]})]})}const We=()=>a.jsxs("svg",{viewBox:"0 0 16 16",className:"ui-src__mark","aria-hidden":"true",children:[a.jsx("path",{d:"M6.5 2.2c.2 0 .36.14.4.33.53 2.6 1.4 3.48 4 4.02a.4.4 0 0 1 0 .79c-2.6.53-3.47 1.4-4 4a.4.4 0 0 1-.8 0c-.53-2.6-1.4-3.47-4-4a.4.4 0 0 1 0-.79c2.6-.54 3.47-1.42 4-4.02a.4.4 0 0 1 .4-.33Z"}),a.jsx("path",{d:"M12 9.6c.12 0 .22.08.25.2.28 1.3.72 1.75 2.03 2.03a.25.25 0 0 1 0 .49c-1.31.28-1.75.72-2.03 2.03a.25.25 0 0 1-.5 0c-.28-1.31-.72-1.75-2.03-2.03a.25.25 0 0 1 0-.49c1.31-.28 1.75-.73 2.03-2.03a.25.25 0 0 1 .25-.2Z"})]}),he=({d:t})=>a.jsx("svg",{viewBox:"0 0 16 16",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.1",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:a.jsx("path",{d:t})}),He=`
/* Colors and motion as variables – override them on .ui-src */
.ui-src {
  --ui-src-card: var(--aui-surface, #ffffff);
  --ui-src-strong: var(--aui-ink, #000000);
  --ui-src-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-src-text: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-src-muted: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-src-faint: rgba(0, 0, 0, 0.27);
  --ui-src-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-src-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-src-wash: var(--aui-subtle, rgba(0, 0, 0, 0.03));
  --ui-src-fill: rgba(0, 0, 0, 0.06);
  --ui-src-bar: rgba(0, 0, 0, 0.1);
  --ui-src-accent: rgba(0, 96, 226, 0.765);
  --ui-src-accent-bg: rgba(0, 96, 226, 0.05);
  --ui-src-accent-line: rgba(0, 96, 226, 0.35);
  --ui-src-tag: rgba(0, 96, 226, 0.08);
  --ui-src-alt: var(--aui-purple, #a651f0);
  --ui-src-alt-bg: color-mix(in srgb, var(--aui-purple, #a651f0) 10%, transparent);
  --ui-src-ok: var(--aui-success, #1e8a4f);
  --ui-src-ok-bg: color-mix(in srgb, var(--aui-green, #5fc88a) 8%, transparent);
  --ui-src-warn: var(--aui-amber, #e8b000);
  --ui-src-solid: var(--aui-primary, rgba(0, 0, 0, 0.88));
  --ui-src-solid-hover: rgba(0, 0, 0, 0.8);
  --ui-src-on-solid: var(--aui-on-primary, #fcfcfc);
  /* Strokes are shadows: a 0.5px hairline plus a soft lift */
  --ui-src-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-src-shadow-hover: 0 0 0 0.5px rgba(0, 0, 0, 0.1), 0 1px 1px -1px rgba(0, 0, 0, 0.12), 0 1px 3px 0 rgba(0, 0, 0, 0.07);
  --ui-src-shadow-pop: var(--aui-shadow-popover, 0 0 0 0.5px rgba(0, 0, 0, 0.08), 0 12px 28px -10px rgba(0, 0, 0, 0.16), 0 1px 2px 0 rgba(0, 0, 0, 0.05));
  --ui-src-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-src-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  box-sizing: border-box;
  container-type: inline-size;
  width: 100%;
  max-width: 440px;
  /* One white card – the edge is a shadow, not a border */
  border-radius: var(--aui-radius-lg, 10px);
  background: var(--ui-src-card);
  box-shadow: var(--aui-shadow-card, var(--ui-src-shadow));
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  font-weight: 400;
  line-height: 20px;
  color: var(--ui-src-ink);
  text-align: left;
  -webkit-font-smoothing: antialiased;
}
.ui-src *, .ui-src *::before, .ui-src *::after { box-sizing: border-box; }
:where(.ui-src) button { margin: 0; padding: 0; border: 0; background: none; font: inherit; color: inherit; cursor: pointer; -webkit-tap-highlight-color: transparent; }
:where(.ui-src) svg { display: block; flex: none; }
.ui-src button:focus-visible { outline: 2px solid var(--ui-src-focus); outline-offset: 2px; }

/* The heading row folds the reason in and out */
.ui-src__head {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  height: 44px;
  padding: 0 12px 0 16px;
  border-radius: var(--aui-radius-lg, 10px) var(--aui-radius-lg, 10px) 0 0;
  text-align: left;
  transition: background-color 140ms ease;
}
.ui-src__head:hover { background: var(--ui-src-wash); }
.ui-src button.ui-src__head:focus-visible { outline-offset: -2px; }
.ui-src__mark { width: 16px; height: 16px; fill: var(--ui-src-accent); }
.ui-src__title { min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; font-weight: 500; color: var(--ui-src-strong); }
.ui-src__pill {
  flex: none;
  padding: 0 6px;
  border-radius: var(--aui-radius-sm, 5px);
  background: var(--ui-src-alt-bg);
  font-size: 12px;
  font-weight: 500;
  line-height: 20px;
  color: var(--ui-src-alt);
  animation: ui-src-swap 300ms var(--ui-src-ease);
}
.ui-src__chevron {
  display: grid;
  place-items: center;
  flex: none;
  width: 20px;
  height: 20px;
  margin-left: auto;
  color: var(--ui-src-icon);
  transition: transform 280ms var(--ui-src-ease), color 140ms ease;
}
.ui-src__head:hover .ui-src__chevron { color: var(--ui-src-ink); }
.ui-src__head[aria-expanded="false"] .ui-src__chevron { transform: rotate(-90deg); }

/* Only the reason folds – the last row never gets clipped */
.ui-src__body {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 340ms var(--ui-src-ease);
}
.ui-src__body[data-open] { grid-template-rows: 1fr; }
.ui-src__reason {
  min-height: 0;
  overflow: hidden;
  margin: 0;
  padding: 0 16px;
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-src-text);
  text-align: start;
  white-space: pre-line;
  overflow-wrap: anywhere;
  animation: ui-src-swap 360ms var(--ui-src-ease);
}
.ui-src__body[data-open] .ui-src__reason { padding-bottom: 14px; }
.ui-src__reason strong { font-weight: 500; color: var(--ui-src-ink); }

/* The last row: the signal on the left, the actions on the right */
.ui-src__foot {
  display: flex;
  align-items: center;
  /* Narrow cards: the actions move below the signal instead of running out of the card */
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px 10px;
  min-height: 48px;
  padding: 10px 10px 10px 16px;
  border-top: 0.5px solid var(--ui-src-line);
}
.ui-src__signal {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  line-height: 16px;
  white-space: nowrap;
  color: var(--ui-src-text);
}
.ui-src__bars, .ui-src__mini { display: inline-flex; align-items: flex-end; gap: 2px; }
.ui-src__bars span, .ui-src__mini span {
  width: 3px;
  border-radius: 1px;
  background: var(--ui-src-bar);
  transition: background-color 260ms ease;
}
.ui-src__bars span:nth-child(1), .ui-src__mini span:nth-child(1) { height: 5px; }
.ui-src__bars span:nth-child(2), .ui-src__mini span:nth-child(2) { height: 8px; }
.ui-src__bars span:nth-child(3), .ui-src__mini span:nth-child(3) { height: 11px; }
.ui-src [data-level="1"] > span[data-on] { background: var(--ui-src-warn); }
.ui-src [data-level="2"] > span[data-on] { background: var(--ui-src-accent); }
.ui-src [data-level="3"] > span[data-on] { background: var(--ui-src-ok); }
.ui-src [data-level="0"] > span:first-child { background: var(--ui-src-faint); }

/* Never wider than the row – a long label shortens in its button instead of running out of the card */
.ui-src__actions { display: flex; align-items: center; gap: 8px; min-width: 0; max-width: 100%; margin-left: auto; }
.ui-src__alt, .ui-src__btn--icon { flex: none; }

/* Secondary: white with the card's hairline shadow */
.ui-src__btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 28px;
  padding: 0 10px;
  border-radius: calc(var(--aui-radius, 7px) - 1px);
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  min-width: 0;
  max-width: 100%;
  white-space: nowrap;
  transition: background-color 140ms ease, box-shadow 140ms ease, transform 160ms var(--ui-src-ease);
}
.ui-src__btn-text { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
:where(.ui-src) .ui-src__btn { background: var(--ui-src-card); box-shadow: var(--ui-src-shadow); color: var(--ui-src-strong); }
.ui-src__btn--icon { padding: 0 10px 0 8px; }
.ui-src__btn--icon svg { color: var(--ui-src-icon); }
.ui-src__btn:hover { box-shadow: var(--ui-src-shadow-hover); }
.ui-src__btn[aria-expanded="true"] { background: var(--ui-src-wash); }
.ui-src__btn:active { transform: scale(0.97); }
/* Primary: a dark chip */
:where(.ui-src) .ui-src__btn--primary { background: var(--ui-src-solid); box-shadow: none; color: var(--ui-src-on-solid); }
.ui-src__btn--primary:hover { background: var(--ui-src-solid-hover); box-shadow: none; }

/* Accepted: a minimal green fill in the place of the button */
.ui-src__done {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  height: 28px;
  padding: 0 10px 0 8px;
  border-radius: calc(var(--aui-radius, 7px) - 1px);
  background: var(--ui-src-ok-bg);
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  color: var(--ui-src-ok);
  animation: ui-src-swap 300ms var(--ui-src-ease);
}
.ui-src__done-text { min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }

/* Alternatives: a white popover above the button */
.ui-src__alt { position: relative; }
.ui-src__menu {
  position: absolute;
  bottom: calc(100% + 6px);
  right: 0;
  z-index: 5;
  display: grid;
  gap: 2px;
  /* The column never grows with a long name; a long list scrolls */
  grid-template-columns: minmax(0, 1fr);
  width: 248px;
  max-height: min(320px, 60vh);
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 4px;
  border-radius: var(--aui-radius-lg, 10px);
  background: var(--aui-overlay, var(--ui-src-card));
  box-shadow: var(--ui-src-shadow-pop);
  animation: ui-src-drop 180ms var(--ui-src-ease);
}
.ui-src__menu[data-flip] { right: auto; left: 0; }
/* Narrow: the actions sit on their own row – the menu lines up with its right edge so it stays inside */
@container (max-width: 420px) {
  .ui-src__actions { position: relative; }
  .ui-src__alt { position: static; }
  .ui-src__menu { width: min(248px, 100cqw - 20px); }
}
.ui-src__option {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  height: 32px;
  padding: 0 10px 0 8px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  font-size: 13px;
  line-height: 20px;
  text-align: left;
  color: var(--ui-src-ink);
  transition: background-color 90ms ease-out;
}
.ui-src__option:hover { background: var(--ui-src-wash); }
/* The chosen one: a light blue fill with a hairline */
.ui-src__option[aria-checked="true"] { background: var(--ui-src-accent-bg); box-shadow: inset 0 0 0 0.5px var(--ui-src-accent-line); }
.ui-src button.ui-src__option:focus-visible { outline-offset: -2px; }
.ui-src__option-label { display: inline-flex; flex: 0 1 auto; align-items: center; gap: 6px; min-width: 0; }
.ui-src__mini { flex: none; }
.ui-src__option-name { min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.ui-src__tag {
  flex: none;
  padding: 0 5px;
  border-radius: var(--aui-radius-sm, 5px);
  background: var(--ui-src-tag);
  font-size: 11px;
  font-weight: 500;
  line-height: 18px;
  color: var(--ui-src-accent);
}

@keyframes ui-src-swap { from { opacity: 0; transform: translateY(2px); } }
@keyframes ui-src-drop { from { opacity: 0; transform: translateY(4px) scale(0.98); } }

/* Narrow cards (phones) */
@container (max-width: 340px) {
  .ui-src__head { padding: 0 10px 0 14px; }
  .ui-src__reason { padding: 0 14px; }
  .ui-src__foot { padding: 10px 10px 10px 14px; }
}
/* Touch screens: bigger tap targets */
@media (pointer: coarse) {
  .ui-src__head { height: 48px; }
  .ui-src__btn, .ui-src__done { height: 36px; }
  .ui-src__btn { padding: 0 14px; }
  .ui-src__btn--icon, .ui-src__done { padding: 0 14px 0 12px; }
  .ui-src__option { height: 40px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-src__reason, .ui-src__done, .ui-src__menu, .ui-src__pill { animation: none; }
  .ui-src__body, .ui-src__chevron { transition: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-src {
  --ui-src-card: var(--aui-surface, #1c1c1e);
  --ui-src-strong: var(--aui-ink, #ffffff);
  --ui-src-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-src-text: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-src-muted: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-src-faint: rgba(255, 255, 255, 0.3);
  --ui-src-icon: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-src-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-src-wash: var(--aui-subtle, rgba(255, 255, 255, 0.04));
  --ui-src-fill: rgba(255, 255, 255, 0.08);
  --ui-src-bar: rgba(255, 255, 255, 0.14);
  --ui-src-accent: var(--aui-blue, #4fb0fe);
  --ui-src-accent-bg: rgba(77, 141, 255, 0.14);
  --ui-src-accent-line: rgba(77, 141, 255, 0.4);
  --ui-src-tag: rgba(77, 141, 255, 0.16);
  --ui-src-alt: var(--aui-purple, #b98af0);
  --ui-src-alt-bg: color-mix(in srgb, var(--aui-purple, #b98af0) 22%, transparent);
  --ui-src-ok: var(--aui-green, #5fc88a);
  --ui-src-ok-bg: color-mix(in srgb, var(--aui-green, #7dcf9f) 14%, transparent);
  --ui-src-warn: var(--aui-amber, #e6c24d);
  /* The primary inverts: a light chip with dark text */
  --ui-src-solid: var(--aui-primary, rgba(255, 255, 255, 0.9));
  --ui-src-solid-hover: rgba(255, 255, 255, 0.82);
  --ui-src-on-solid: var(--aui-on-primary, #161618);
  --ui-src-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-src-shadow-hover: 0 0 0 0.5px rgba(255, 255, 255, 0.16), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-src-shadow-pop: var(--aui-shadow-popover, 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 12px 28px -10px rgba(0, 0, 0, 0.6), 0 1px 2px 0 rgba(0, 0, 0, 0.4));
  --ui-src-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
:where(.dark, [data-theme="dark"]) .ui-src__menu { background: var(--aui-overlay, #232326); }
`;ie("f",Object.freeze(Object.defineProperty({__proto__:null,SmartRecommendation:Fe},Symbol.toStringTag,{value:"Module"})));const be=["No signal","Weak signal","Good signal","Strong signal"],ge=t=>{const o=Math.round(Number(t));return Number.isFinite(o)?Math.min(3,Math.max(0,o)):0},Ue=t=>/^\p{Lu}\p{Ll}/u.test(t)?t.charAt(0).toLowerCase()+t.slice(1):t;function Ke({title:t="Smart recommendation",options:o,onAccept:c,onUndo:g,defaultOpen:j=!0,className:u}){const[x,b]=n.useState(0),[E,P]=n.useState(null),[v,m]=n.useState(j),[C,B]=n.useState(!1),H=n.useRef(null),[I,F]=n.useState(!1);n.useLayoutEffect(()=>{const l=H.current,h=l?.querySelector(".ui-sr__menu"),f=l?.closest(".ui-sr");if(!C||!l||!h||!f||getComputedStyle(l).position==="static")return F(!1);F(l.getBoundingClientRect().right-h.offsetWidth<f.getBoundingClientRect().left-24)},[C]),n.useEffect(()=>{if(!C)return;const l=f=>!H.current?.contains(f.target)&&B(!1),h=f=>f.key==="Escape"&&B(!1);return window.addEventListener("pointerdown",l),window.addEventListener("keydown",h),()=>{window.removeEventListener("pointerdown",l),window.removeEventListener("keydown",h)}},[C]);const N=x<o.length?x:0,_=o[N];if(!_)return null;const T=N===0,A=E===N,M=ge(_.signal),O=`Accept ${Ue(String(_.label))}`;return a.jsxs(a.Fragment,{children:[a.jsx("style",{href:"ui-smart-recommendation",precedence:"default",children:qe}),a.jsxs("section",{className:["ui-sr",u].filter(Boolean).join(" "),"aria-label":t,"data-accepted":A||void 0,children:[a.jsxs("div",{className:"ui-sr__card",children:[a.jsxs("button",{type:"button",className:"ui-sr__head","aria-expanded":v,onClick:()=>m(l=>!l),children:[a.jsx(Ye,{}),a.jsx("span",{className:"ui-sr__title",dir:"auto",title:t,children:t}),!T&&a.jsx("span",{className:"ui-sr__pill",children:"Alternative"}),a.jsx("span",{className:"ui-sr__chevron",children:a.jsx(ke,{d:"m4.5 6.25 3.5 3.5 3.5-3.5"})})]}),a.jsx("div",{className:"ui-sr__body","data-open":v||void 0,inert:!v,children:a.jsx("p",{className:"ui-sr__reason",dir:"auto",children:_.reason},N)})]}),a.jsxs("footer",{className:"ui-sr__foot",children:[a.jsxs("span",{className:"ui-sr__signal","data-level":M,title:be[M],children:[a.jsx("span",{className:"ui-sr__bars","aria-hidden":"true",children:[1,2,3].map(l=>a.jsx("span",{"data-on":M>=l||void 0},l))}),be[M]]}),a.jsxs("div",{className:"ui-sr__actions",children:[o.length>1&&!A&&a.jsxs("div",{className:"ui-sr__alt",ref:H,children:[a.jsx("button",{type:"button",className:"ui-sr__btn","aria-haspopup":"menu","aria-expanded":C,onClick:()=>B(l=>!l),children:"Alternatives"}),C&&a.jsx("div",{className:"ui-sr__menu",role:"menu","data-flip":I||void 0,children:o.map((l,h)=>a.jsxs("button",{type:"button",role:"menuitemradio","aria-checked":h===N,className:"ui-sr__option",onClick:()=>{b(h),B(!1),m(!0)},children:[a.jsxs("span",{className:"ui-sr__option-label",children:[a.jsx("span",{className:"ui-sr__option-name",dir:"auto",title:l.label,children:l.label}),h===0&&a.jsx("span",{className:"ui-sr__tag",children:"Recommended"})]}),a.jsx("span",{className:"ui-sr__mini","data-level":ge(l.signal),"aria-label":be[ge(l.signal)],children:[1,2,3].map(f=>a.jsx("span",{"data-on":ge(l.signal)>=f||void 0},f))})]},`${l.id}-${h}`))})]}),A?a.jsxs(a.Fragment,{children:[a.jsxs("span",{className:"ui-sr__done",role:"status",children:[a.jsx(ke,{d:"m3.5 8.5 3 3 6-7",size:14}),a.jsxs("span",{className:"ui-sr__done-text",title:`${_.label} accepted`,children:[a.jsx("bdi",{children:_.label})," accepted"]})]}),a.jsx("button",{type:"button",className:"ui-sr__btn",onClick:()=>{P(null),g?.(_)},children:"Undo"})]}):a.jsx("button",{type:"button",className:"ui-sr__btn ui-sr__btn--primary",title:O,onClick:()=>{P(N),B(!1),c?.(_)},children:a.jsx("span",{className:"ui-sr__btn-text",children:O})})]})]})]})]})}const Ye=()=>a.jsxs("svg",{className:"ui-sr__spark",viewBox:"0 0 16 16",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.4",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[a.jsx("path",{d:"M9 3.5H4A1.5 1.5 0 0 0 2.5 5v7A1.5 1.5 0 0 0 4 13.5h7a1.5 1.5 0 0 0 1.5-1.5V8"}),a.jsx("path",{d:"M12.5 1.5v4M10.5 3.5h4"})]}),ke=({d:t,size:o=16})=>a.jsx("svg",{viewBox:"0 0 16 16",width:o,height:o,fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:a.jsx("path",{d:t})}),qe=`
.ui-sr {
  --ui-sr-tray: var(--aui-subtle, #f0f0f0);
  --ui-sr-card: var(--aui-surface, #ffffff);
  --ui-sr-ink: var(--aui-ink, #171717);
  --ui-sr-text: var(--aui-ink, #404040);
  --ui-sr-muted: var(--aui-muted, #8f8f8f);
  --ui-sr-accent: var(--aui-blue, #4fb0fe);
  --ui-sr-ok: var(--aui-success, #1e8a4f);
  --ui-sr-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-sr-accent-text: var(--aui-blue, #4fb0fe);
  --ui-sr-border: var(--aui-border, #e5e5e5);
  --ui-sr-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);
  --ui-sr-head-hover: var(--aui-subtle, #f8f8f8);
  --ui-sr-pill: #f4f0ff;
  --ui-sr-pill-text: var(--aui-purple, #a651f0);
  --ui-sr-bar: #d4d4d4;
  --ui-sr-btn: var(--aui-surface, #fff);
  --ui-sr-btn-hover: #f7f7f7;
  --ui-sr-menu: var(--aui-overlay, #fff);
  --ui-sr-option-hover: var(--aui-subtle, #f5f5f5);
  --ui-sr-option-on: #f5f8ff;
  --ui-sr-tag: #eef7ff;
  --ui-sr-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  box-sizing: border-box;
  width: 100%;
  max-width: 440px;
  container-type: inline-size;
  /* Like the Chat Composer: the white card on a gray tray, the actions live in the tray below */
  background: var(--ui-sr-tray);
  /* The gray tray frames the white card on every side */
  padding: 6px;
  border-radius: calc(var(--aui-radius-lg, 16px) + 6px);
  font-family: var(--aui-font, "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  color: var(--ui-sr-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-sr *, .ui-sr *::before, .ui-sr *::after { box-sizing: border-box; }
.ui-sr button { margin: 0; font: inherit; color: inherit; cursor: pointer; }
.ui-sr button:focus-visible { outline: 2px solid var(--ui-sr-focus); outline-offset: 2px; }

.ui-sr__card {
  padding: 6px 8px 8px;
  background: var(--ui-sr-card);
  border: 1px solid var(--ui-sr-border);
  border-radius: var(--aui-radius-lg, 16px);
  box-shadow: var(--ui-sr-shadow);
}
.ui-sr__head {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  height: 40px;
  padding: 0 10px;
  border: 0;
  border-radius: calc(var(--aui-radius-lg, 16px) - 4px);
  background: transparent;
  text-align: left;
  transition: background-color 140ms ease;
}
.ui-sr__head:hover { background: var(--ui-sr-head-hover); }
.ui-sr button.ui-sr__head:focus-visible { outline-offset: -2px; }
.ui-sr__spark { flex: none; color: var(--ui-sr-accent-text); }
.ui-sr__title { min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; font-size: 15px; font-weight: 500; }
.ui-sr__pill {
  flex: none;
  padding: 1px 8px;
  border-radius: 999px;
  background: var(--ui-sr-pill);
  font-size: 11.5px;
  font-weight: 500;
  color: var(--ui-sr-pill-text);
}
.ui-sr__chevron { display: grid; margin-left: auto; color: var(--ui-sr-muted); transition: transform 280ms var(--ui-sr-ease); }
.ui-sr__head[aria-expanded="false"] .ui-sr__chevron { transform: rotate(-90deg); }
.ui-sr__body {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 340ms var(--ui-sr-ease);
}
.ui-sr__body[data-open] { grid-template-rows: 1fr; }
.ui-sr__reason {
  min-height: 0;
  overflow: hidden;
  margin: 0;
  padding: 0 10px;
  font-size: 14px;
  line-height: 21px;
  color: var(--ui-sr-text);
  text-align: start;
  white-space: pre-line;
  overflow-wrap: anywhere;
  animation: ui-sr-swap 360ms var(--ui-sr-ease);
}
.ui-sr__body[data-open] .ui-sr__reason { padding-bottom: 8px; }
.ui-sr__reason strong { font-weight: 500; color: var(--ui-sr-ink); }

.ui-sr__foot {
  display: flex;
  align-items: center;
  /* Narrow containers: the actions move below the signal instead of running out of the tray */
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px 10px;
  min-height: 50px;
  padding: 8px 8px 8px 16px;
}
.ui-sr__signal {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  white-space: nowrap;
  color: var(--ui-sr-muted);
}
.ui-sr__bars, .ui-sr__mini { display: inline-flex; align-items: flex-end; gap: 2px; }
.ui-sr__bars span, .ui-sr__mini span {
  width: 3px;
  border-radius: 1px;
  background: var(--ui-sr-bar);
  transition: background-color 260ms ease;
}
.ui-sr__bars span:nth-child(1), .ui-sr__mini span:nth-child(1) { height: 6px; }
.ui-sr__bars span:nth-child(2), .ui-sr__mini span:nth-child(2) { height: 9px; }
.ui-sr__bars span:nth-child(3), .ui-sr__mini span:nth-child(3) { height: 12px; }
/* Scoped to the card, so other components with data-level on the page keep their colors */
.ui-sr [data-level="1"] > span[data-on] { background: var(--aui-amber, #e8b000); }
.ui-sr [data-level="2"] > span[data-on] { background: var(--ui-sr-accent); }
.ui-sr [data-level="3"] > span[data-on] { background: var(--ui-sr-ok); }
.ui-sr__signal[data-level="0"] .ui-sr__bars span:first-child { background: #8f8f8f; }

/* Never wider than the row – a long label shortens in its button instead of running out of the tray */
.ui-sr__actions { display: flex; align-items: center; gap: 6px; min-width: 0; max-width: 100%; margin-left: auto; }
.ui-sr__alt, .ui-sr__actions > .ui-sr__btn:not(.ui-sr__btn--primary) { flex: none; }
.ui-sr__btn {
  height: 32px;
  padding: 0 12px;
  border: 0;
  border-radius: var(--aui-radius, 10px);
  background: var(--ui-sr-btn);
  box-shadow: 0 0 0 1px var(--ui-sr-border), 0 1px 2px rgba(0, 0, 0, 0.04);
  font-size: 13px !important;
  font-weight: 500;
  min-width: 0;
  max-width: 100%;
  white-space: nowrap;
  transition: background-color 160ms ease, transform 160ms ease;
}
.ui-sr__btn--primary { display: inline-flex; align-items: center; }
.ui-sr__btn-text { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.ui-sr__btn:hover { background: var(--ui-sr-btn-hover); }
.ui-sr__btn:active { transform: scale(0.98); }
.ui-sr__btn--primary {
  background: linear-gradient(#323137, #201e25);
  box-shadow: 0 0 0 1px #0d0d0d, 0 2px 4px rgba(0, 0, 0, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.12);
  color: #fff !important;
}
.ui-sr__btn--primary:hover { background: linear-gradient(#3b3a41, #26242b); }
.ui-sr__done {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  padding-right: 4px;
  font-size: 13px;
  font-weight: 500;
  color: var(--ui-sr-ok);
  animation: ui-sr-swap 300ms var(--ui-sr-ease);
}

.ui-sr__alt { position: relative; }
.ui-sr__menu {
  position: absolute;
  bottom: calc(100% + 8px);
  right: 0;
  z-index: 5;
  display: grid;
  gap: 2px;
  /* The column never grows with a long name; a long list scrolls */
  grid-template-columns: minmax(0, 1fr);
  width: 260px;
  max-height: min(320px, 60vh);
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 4px;
  border-radius: calc(var(--aui-radius-lg, 16px) - 4px);
  background: var(--ui-sr-menu);
  box-shadow: var(--aui-shadow-popover, 0 0 0 1px var(--ui-sr-border), 0 12px 30px -8px rgba(0, 0, 0, 0.2));
  animation: ui-sr-drop 180ms var(--ui-sr-ease);
}
.ui-sr__menu[data-flip] { right: auto; left: 0; }
/* Narrow: the actions sit on their own row – the menu lines up with its right edge so it stays inside */
@container (max-width: 420px) {
  .ui-sr__actions { position: relative; }
  .ui-sr__alt { position: static; }
  .ui-sr__menu { width: min(260px, 100cqw - 24px); }
}
.ui-sr__option {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  min-height: 34px;
  padding: 0 10px;
  border: 0;
  border-radius: calc(var(--aui-radius-sm, 7px) + 1px);
  background: transparent;
  font-size: 13px !important;
  text-align: left;
}
.ui-sr__option:hover { background: var(--ui-sr-option-hover); }
.ui-sr__option[aria-checked="true"] { background: var(--ui-sr-option-on); }
.ui-sr button.ui-sr__option:focus-visible { outline-offset: -2px; }
.ui-sr__option-label { display: inline-flex; flex: 0 1 auto; align-items: center; gap: 6px; min-width: 0; }
.ui-sr__option-name, .ui-sr__done-text { min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.ui-sr__tag, .ui-sr__mini { flex: none; }
.ui-sr__tag { padding: 0 6px; border-radius: 999px; background: var(--ui-sr-tag); font-size: 10.5px; font-weight: 500; line-height: 16px; color: var(--ui-sr-accent-text); }

@keyframes ui-sr-swap { from { opacity: 0; transform: translateY(2px); } }
@keyframes ui-sr-drop { from { opacity: 0; transform: translateY(4px) scale(0.98); } }
@media (prefers-reduced-motion: reduce) {
  .ui-sr__reason, .ui-sr__done, .ui-sr__menu { animation: none; }
  .ui-sr__body, .ui-sr__chevron { transition: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-sr {
  --ui-sr-tray: var(--aui-subtle, #161618);
  --ui-sr-card: var(--aui-surface, #232326);
  --ui-sr-ink: var(--aui-ink, #ededed);
  --ui-sr-text: var(--aui-ink, #c4c4c4);
  --ui-sr-muted: var(--aui-muted, #8f8f8f);
  --ui-sr-ok: #3fb971;
  --ui-sr-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  --ui-sr-accent-text: var(--aui-info, #4fb0fe);
  --ui-sr-border: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-sr-shadow: 0 1px 2px rgba(0, 0, 0, 0.4);
  --ui-sr-head-hover: var(--aui-subtle, rgba(255, 255, 255, 0.06));
  --ui-sr-pill: color-mix(in srgb, var(--aui-purple, #b98af0) 18%, transparent);
  --ui-sr-pill-text: var(--aui-purple, #b98af0);
  --ui-sr-bar: rgba(255, 255, 255, 0.14);
  --ui-sr-btn: var(--aui-surface, #2a2a2d);
  --ui-sr-btn-hover: #313135;
  --ui-sr-menu: var(--aui-overlay, #2a2a2d);
  --ui-sr-option-hover: var(--aui-subtle, #313135);
  --ui-sr-option-on: color-mix(in srgb, var(--aui-blue, #4fb0fe) 16%, transparent);
  --ui-sr-tag: color-mix(in srgb, var(--aui-blue, #4fb0fe) 16%, transparent);
}
:where(.dark, [data-theme="dark"]) .ui-sr__menu {
  box-shadow: var(--aui-shadow-popover, 0 0 0 1px rgba(255, 255, 255, 0.1), 0 12px 30px -8px rgba(0, 0, 0, 0.5));
}
:where(.dark, [data-theme="dark"]) .ui-sr__btn--primary {
  background: linear-gradient(#f4f4f5, #e4e4e7);
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.6), 0 2px 4px rgba(0, 0, 0, 0.35), inset 0 1px 0 #ffffff;
  color: #121213 !important;
}
:where(.dark, [data-theme="dark"]) .ui-sr__btn--primary:hover { background: linear-gradient(#ffffff, #ececef); }
`;ie("g",Object.freeze(Object.defineProperty({__proto__:null,SmartRecommendation:Ke},Symbol.toStringTag,{value:"Module"})));function Ve({size:t=14,label:o,className:c,...g}){return a.jsxs(a.Fragment,{children:[a.jsx("style",{href:"ui-spinner-clean",precedence:"default",children:Xe}),a.jsxs("svg",{...g,className:["ui-spnc",c].filter(Boolean).join(" "),viewBox:"0 0 16 16",width:t,height:t,...o?{role:"status","aria-label":o}:{"aria-hidden":!0},children:[a.jsx("circle",{cx:"8",cy:"8",r:"6",fill:"none",stroke:"currentColor",strokeOpacity:"0.18",strokeWidth:"1.8"}),a.jsx("path",{d:"M8 2a6 6 0 0 1 6 6",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round"})]})]})}const Xe=`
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
`;ie("h",Object.freeze(Object.defineProperty({__proto__:null,Spinner:Ve},Symbol.toStringTag,{value:"Module"})));function Ge({size:t=14,label:o,className:c,...g}){return a.jsxs(a.Fragment,{children:[a.jsx("style",{href:"ui-spinner",precedence:"default",children:Ze}),a.jsxs("svg",{...g,className:["ui-spn",c].filter(Boolean).join(" "),viewBox:"0 0 16 16",width:t,height:t,...o?{role:"status","aria-label":o}:{"aria-hidden":!0},children:[a.jsx("circle",{cx:"8",cy:"8",r:"6",fill:"none",stroke:"currentColor",strokeOpacity:"0.2",strokeWidth:"2"}),a.jsx("path",{d:"M8 2a6 6 0 0 1 6 6",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round"})]})]})}const Ze=`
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
`;ie("i",Object.freeze(Object.defineProperty({__proto__:null,Spinner:Ge},Symbol.toStringTag,{value:"Module"})));function Je({label:t,description:o,placement:c="start",size:g="md",className:j,id:u,disabled:x,ref:b,"aria-describedby":E,...P}){const v=n.useId(),m=u??`${v}-input`,C=`${v}-desc`;return a.jsxs("div",{className:["ui-swc",j].filter(Boolean).join(" "),"data-placement":c==="end"?"end":"start","data-size":g==="sm"?"sm":"md","data-disabled":x||void 0,children:[a.jsx("style",{href:"ui-switch-clean",precedence:"default",children:Qe}),a.jsxs("label",{className:"ui-swc__row",htmlFor:m,children:[a.jsxs("span",{className:"ui-swc__control",children:[a.jsx("input",{...P,ref:b,id:m,type:"checkbox",role:"switch",className:"ui-swc__input",disabled:x,"aria-describedby":[E,o?C:null].filter(Boolean).join(" ")||void 0}),a.jsx("span",{className:"ui-swc__track","aria-hidden":"true",children:a.jsx("span",{className:"ui-swc__thumb"})})]}),(t!=null||o!=null)&&a.jsxs("span",{className:"ui-swc__text",children:[t!=null&&a.jsx("span",{className:"ui-swc__label",children:t}),o!=null&&a.jsx("span",{className:"ui-swc__desc",id:C,children:o})]})]})]})}const Qe=`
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
`;ie("j",Object.freeze(Object.defineProperty({__proto__:null,Switch:Je},Symbol.toStringTag,{value:"Module"})));function ea({label:t,description:o,placement:c="start",size:g="md",className:j,id:u,disabled:x,ref:b,"aria-describedby":E,...P}){const v=n.useId(),m=u??`${v}-input`,C=`${v}-desc`;return a.jsxs("div",{className:["ui-sw",j].filter(Boolean).join(" "),"data-placement":c==="end"?"end":"start","data-size":g==="sm"?"sm":"md","data-disabled":x||void 0,children:[a.jsx("style",{href:"ui-switch",precedence:"default",children:aa}),a.jsxs("label",{className:"ui-sw__row",htmlFor:m,children:[a.jsxs("span",{className:"ui-sw__control",children:[a.jsx("input",{...P,ref:b,id:m,type:"checkbox",role:"switch",className:"ui-sw__input",disabled:x,"aria-describedby":[E,o?C:null].filter(Boolean).join(" ")||void 0}),a.jsx("span",{className:"ui-sw__track","aria-hidden":"true",children:a.jsx("span",{className:"ui-sw__thumb"})})]}),(t!=null||o!=null)&&a.jsxs("span",{className:"ui-sw__text",children:[t!=null&&a.jsx("span",{className:"ui-sw__label",children:t}),o!=null&&a.jsx("span",{className:"ui-sw__desc",id:C,children:o})]})]})]})}const aa=`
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
`;ie("_",Object.freeze(Object.defineProperty({__proto__:null,Switch:ea},Symbol.toStringTag,{value:"Module"})));function ia({value:t,defaultValue:o=[],onChange:c,label:g,hint:j,error:u,optional:x=!1,placeholder:b="Add…",validate:E,normalize:P=T=>T.trim(),splitOnSpace:v=!1,max:m,avatar:C=!1,disabled:B=!1,name:H,id:I,className:F,"aria-label":N,ref:_}){const T=n.useId(),A=I??`${T}-input`,M=`${T}-label`,O=`${T}-message`,l=`${T}-live`,[h,f]=n.useState(o),p=t??h,[d,U]=n.useState(""),[w,L]=n.useState(""),[z,R]=n.useState(!1),[ee,te]=n.useState(null),[$,K]=n.useState(""),D=n.useRef(null),Z=n.useRef(null),Y=m!=null&&p.length>=m,J=u!=null&&typeof u!="boolean"&&u!==""?u:w||null,q=!!u||!!w,Q=J??(j!=null&&typeof j!="boolean"&&j!==""?j:null),V=v?/[\s,;]+/:/[,;\n]+/,re=e=>{t===void 0&&f(e),c?.(e)},r=(e,i="")=>{const s=e.split(V).map(P).filter(Boolean);if(!s.length){U(i);return}const y=[],ae=[];let G="";for(const S of s){const oe=E?E(S):!0;oe!==!0?(ae.push(S),G||=oe):p.includes(S)||y.includes(S)?te({tag:S,n:Date.now()}):m!=null&&p.length+y.length>=m?(ae.push(S),G||=`Up to ${m} at a time.`):y.push(S)}y.length&&(re([...p,...y]),K(y.length===1?`${y[0]} added`:`${y.length} added`)),U([ae.join(v?" ":", "),i].filter(Boolean).join(v?" ":", ")),L(G)},k=(e,i=!0)=>{re(p.filter(s=>s!==e)),K(`${e} removed`),i&&D.current?.focus()},W=()=>[...Z.current?.querySelectorAll(".ui-tagc__chip")??[]],X=e=>{if(e.nativeEvent.isComposing)return;const i=e.key===","||e.key===";"||v&&e.key===" ";if((e.key==="Enter"||e.key==="Tab"||i)&&d.trim()){e.preventDefault(),r(d);return}if(i){e.preventDefault();return}if(e.key==="Backspace"&&!d&&p.length){e.preventDefault(),z?(k(p[p.length-1]),R(!1)):R(!0);return}if(e.key==="ArrowLeft"&&e.currentTarget.selectionStart===0&&p.length){e.preventDefault(),W().at(-1)?.focus();return}e.key==="Escape"&&d&&(e.preventDefault(),U(""),L("")),R(!1)},se=(e,i)=>{const s=W();if(e.key==="ArrowLeft")e.preventDefault(),s[Math.max(0,i-1)]?.focus();else if(e.key==="ArrowRight")e.preventDefault(),i+1<s.length?s[i+1].focus():D.current?.focus();else if(e.key==="Backspace"||e.key==="Delete"){e.preventDefault();const y=s[i+1]??null;k(p[i],!1),window.setTimeout(()=>y&&y.isConnected?y.focus():D.current?.focus())}},ne=e=>{const i=e.clipboardData.getData("text");V.test(i.trim())&&(e.preventDefault(),r(d+(d?v?" ":",":"")+i))};return a.jsxs("div",{className:["ui-tagc",F].filter(Boolean).join(" "),"data-invalid":q||void 0,"data-disabled":B||void 0,children:[a.jsx("style",{href:"ui-tag-input-clean",precedence:"default",children:ta}),g!=null&&a.jsxs("div",{className:"ui-tagc__head",children:[a.jsx("label",{className:"ui-tagc__label",id:M,htmlFor:A,children:g}),x&&a.jsx("span",{className:"ui-tagc__optional",children:"Optional"})]}),a.jsxs("div",{ref:Z,className:"ui-tagc__box",onPointerDown:e=>{e.target===e.currentTarget&&(e.preventDefault(),D.current?.focus())},children:[p.map((e,i)=>a.jsxs("span",{className:"ui-tagc__chip",tabIndex:-1,title:e,"data-armed":z&&i===p.length-1||void 0,"data-flash":ee?.tag===e?ee.n:void 0,onKeyDown:s=>se(s,i),onAnimationEnd:s=>s.animationName==="ui-tagc-flash"&&te(null),children:[C&&a.jsx("span",{className:"ui-tagc__avatar","aria-hidden":"true",children:(Array.from(e)[0]??"").toUpperCase()}),a.jsx("span",{className:"ui-tagc__text",children:e}),!B&&a.jsx("button",{type:"button",className:"ui-tagc__remove",tabIndex:-1,"aria-label":`Remove ${e}`,onPointerDown:s=>s.preventDefault(),onClick:()=>k(e),children:a.jsx("svg",{viewBox:"0 0 12 12",width:"10",height:"10","aria-hidden":"true",children:a.jsx("path",{d:"M3 3l6 6M9 3l-6 6"})})})]},e)),a.jsx("input",{ref:e=>{D.current=e,typeof _=="function"?_(e):_&&(_.current=e)},id:A,className:"ui-tagc__input",value:d,placeholder:Y?"":p.length?"Add more…":b,disabled:B||Y,dir:"auto",autoComplete:"off",spellCheck:!1,"aria-label":N,"aria-invalid":q||void 0,"aria-describedby":[Q?O:null,l].filter(Boolean).join(" "),onChange:e=>{const i=e.target.value;R(!1),w&&L("");const s=i.split(V);s.length>1?r(s.slice(0,-1).join(","),s[s.length-1]):U(i)},onKeyDown:X,onPaste:ne,onBlur:()=>{R(!1),d.trim()&&r(d)}})]}),H&&p.map(e=>a.jsx("input",{type:"hidden",name:H,value:e},e)),(Q||m!=null)&&a.jsxs("div",{className:"ui-tagc__foot",children:[Q&&a.jsx("p",{className:"ui-tagc__message",id:O,"aria-live":J?"polite":void 0,children:Q},J?"error":"hint"),m!=null&&a.jsxs("span",{className:"ui-tagc__count","data-full":Y||void 0,children:[p.length,"/",m]})]}),a.jsx("span",{className:"ui-tagc__sr",id:l,role:"status",children:$})]})}const ta=`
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
`;ie("t",Object.freeze(Object.defineProperty({__proto__:null,TagInput:ia},Symbol.toStringTag,{value:"Module"})));function ra({value:t,defaultValue:o=[],onChange:c,label:g,hint:j,error:u,optional:x=!1,placeholder:b="Add…",validate:E,normalize:P=T=>T.trim(),splitOnSpace:v=!1,max:m,avatar:C=!1,disabled:B=!1,name:H,id:I,className:F,"aria-label":N,ref:_}){const T=n.useId(),A=I??`${T}-input`,M=`${T}-label`,O=`${T}-message`,l=`${T}-live`,[h,f]=n.useState(o),p=t??h,[d,U]=n.useState(""),[w,L]=n.useState(""),[z,R]=n.useState(!1),[ee,te]=n.useState(null),[$,K]=n.useState(""),D=n.useRef(null),Z=n.useRef(null),Y=m!=null&&p.length>=m,J=u!=null&&typeof u!="boolean"&&u!==""?u:w||null,q=!!u||!!w,Q=J??(j!=null&&typeof j!="boolean"&&j!==""?j:null),V=v?/[\s,;]+/:/[,;\n]+/,re=e=>{t===void 0&&f(e),c?.(e)},r=(e,i="")=>{const s=e.split(V).map(P).filter(Boolean);if(!s.length){U(i);return}const y=[],ae=[];let G="";for(const S of s){const oe=E?E(S):!0;oe!==!0?(ae.push(S),G||=oe):p.includes(S)||y.includes(S)?te({tag:S,n:Date.now()}):m!=null&&p.length+y.length>=m?(ae.push(S),G||=`Up to ${m} at a time.`):y.push(S)}y.length&&(re([...p,...y]),K(y.length===1?`${y[0]} added`:`${y.length} added`)),U([ae.join(v?" ":", "),i].filter(Boolean).join(v?" ":", ")),L(G)},k=(e,i=!0)=>{re(p.filter(s=>s!==e)),K(`${e} removed`),i&&D.current?.focus()},W=()=>[...Z.current?.querySelectorAll(".ui-tag__chip")??[]],X=e=>{if(e.nativeEvent.isComposing)return;const i=e.key===","||e.key===";"||v&&e.key===" ";if((e.key==="Enter"||e.key==="Tab"||i)&&d.trim()){e.preventDefault(),r(d);return}if(i){e.preventDefault();return}if(e.key==="Backspace"&&!d&&p.length){e.preventDefault(),z?(k(p[p.length-1]),R(!1)):R(!0);return}if(e.key==="ArrowLeft"&&e.currentTarget.selectionStart===0&&p.length){e.preventDefault(),W().at(-1)?.focus();return}e.key==="Escape"&&d&&(e.preventDefault(),U(""),L("")),R(!1)},se=(e,i)=>{const s=W();if(e.key==="ArrowLeft")e.preventDefault(),s[Math.max(0,i-1)]?.focus();else if(e.key==="ArrowRight")e.preventDefault(),i+1<s.length?s[i+1].focus():D.current?.focus();else if(e.key==="Backspace"||e.key==="Delete"){e.preventDefault();const y=s[i+1]??null;k(p[i],!1),window.setTimeout(()=>y&&y.isConnected?y.focus():D.current?.focus())}},ne=e=>{const i=e.clipboardData.getData("text");V.test(i.trim())&&(e.preventDefault(),r(d+(d?v?" ":",":"")+i))};return a.jsxs("div",{className:["ui-tag",F].filter(Boolean).join(" "),"data-invalid":q||void 0,"data-disabled":B||void 0,children:[a.jsx("style",{href:"ui-tag-input",precedence:"default",children:sa}),g!=null&&a.jsxs("div",{className:"ui-tag__head",children:[a.jsx("label",{className:"ui-tag__label",id:M,htmlFor:A,children:g}),x&&a.jsx("span",{className:"ui-tag__optional",children:"Optional"})]}),a.jsxs("div",{ref:Z,className:"ui-tag__box",onPointerDown:e=>{e.target===e.currentTarget&&(e.preventDefault(),D.current?.focus())},children:[p.map((e,i)=>a.jsxs("span",{className:"ui-tag__chip",tabIndex:-1,title:e,"data-armed":z&&i===p.length-1||void 0,"data-flash":ee?.tag===e?ee.n:void 0,onKeyDown:s=>se(s,i),onAnimationEnd:s=>s.animationName==="ui-tag-flash"&&te(null),children:[C&&a.jsx("span",{className:"ui-tag__avatar","aria-hidden":"true",children:(Array.from(e)[0]??"").toUpperCase()}),a.jsx("span",{className:"ui-tag__text",children:e}),!B&&a.jsx("button",{type:"button",className:"ui-tag__remove",tabIndex:-1,"aria-label":`Remove ${e}`,onPointerDown:s=>s.preventDefault(),onClick:()=>k(e),children:a.jsx("svg",{viewBox:"0 0 12 12",width:"10",height:"10","aria-hidden":"true",children:a.jsx("path",{d:"M3 3l6 6M9 3l-6 6"})})})]},e)),a.jsx("input",{ref:e=>{D.current=e,typeof _=="function"?_(e):_&&(_.current=e)},id:A,className:"ui-tag__input",value:d,placeholder:Y?"":p.length?"Add more…":b,disabled:B||Y,dir:"auto",autoComplete:"off",spellCheck:!1,"aria-label":N,"aria-invalid":q||void 0,"aria-describedby":[Q?O:null,l].filter(Boolean).join(" "),onChange:e=>{const i=e.target.value;R(!1),w&&L("");const s=i.split(V);s.length>1?r(s.slice(0,-1).join(","),s[s.length-1]):U(i)},onKeyDown:X,onPaste:ne,onBlur:()=>{R(!1),d.trim()&&r(d)}})]}),H&&p.map(e=>a.jsx("input",{type:"hidden",name:H,value:e},e)),(Q||m!=null)&&a.jsxs("div",{className:"ui-tag__foot",children:[Q&&a.jsx("p",{className:"ui-tag__message",id:O,"aria-live":J?"polite":void 0,children:Q},J?"error":"hint"),m!=null&&a.jsxs("span",{className:"ui-tag__count","data-full":Y||void 0,children:[p.length,"/",m]})]}),a.jsx("span",{className:"ui-tag__sr",id:l,role:"status",children:$})]})}const sa=`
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
`;ie("k",Object.freeze(Object.defineProperty({__proto__:null,TagInput:ra},Symbol.toStringTag,{value:"Module"})));function na({label:t,hint:o,error:c,optional:g=!1,counter:j=!1,minRows:u=3,maxRows:x=10,expandable:b=!1,expandedRows:E=16,expanded:P,onExpandedChange:v,onSubmitShortcut:m,className:C,inputClassName:B,id:H,value:I,defaultValue:F,onChange:N,onKeyDown:_,disabled:T,readOnly:A,maxLength:M,ref:O,"aria-describedby":l,...h}){const f=n.useId(),p=H??`${f}-input`,d=`${f}-message`,U=`${f}-count`,w=n.useRef(null),[L,z]=n.useState(String(F??"")),R=I!=null?String(I):L,[ee,te]=n.useState(!1),$=b&&(P??ee),[K,D]=n.useState(!1),Z=n.useRef(0);n.useEffect(()=>()=>window.clearTimeout(Z.current),[]);const Y=!!c||h["aria-invalid"]===!0||h["aria-invalid"]==="true",J=fe(c)?c:fe(o)?o:null,q=j&&typeof M=="number",Q=t==null&&!h["aria-label"]&&!h["aria-labelledby"]&&typeof h.placeholder=="string"?h.placeholder:void 0,V=()=>{const r=w.current;if(!r)return;const k=getComputedStyle(r),W=parseFloat(k.lineHeight)||20,X=parseFloat(k.paddingTop)+parseFloat(k.paddingBottom),se=($?Math.max(E,u):u)*W+X,ne=($?Math.max(E,x):Math.max(x,u))*W+X,e=r.style.height;r.style.height="auto";const i=r.scrollHeight,s=Math.min(Math.max(i,se),ne);r.style.height=e,r.offsetHeight,r.style.height=`${s}px`,r.style.overflowY=i>ne+1?"auto":"hidden"};n.useLayoutEffect(V,[R,$,u,x,E]),n.useEffect(()=>{const r=w.current;if(!r||typeof ResizeObserver>"u")return;let k=r.clientWidth;const W=new ResizeObserver(()=>{r.clientWidth!==k&&(k=r.clientWidth,V())}),X=window.matchMedia("(pointer: coarse)");return X.addEventListener("change",V),W.observe(r),()=>{W.disconnect(),X.removeEventListener("change",V)}}),n.useEffect(()=>{const r=w.current?.form;if(!r||I!==void 0)return;const k=()=>window.setTimeout(()=>z(w.current?.value??""));return r.addEventListener("reset",k),()=>r.removeEventListener("reset",k)},[I]);const re=()=>{const r=!$;D(!0),window.clearTimeout(Z.current),Z.current=window.setTimeout(()=>D(!1),320),P===void 0&&te(r),v?.(r)};return a.jsxs("div",{className:["ui-tac",C].filter(Boolean).join(" "),"data-invalid":Y||void 0,"data-disabled":T||void 0,"data-readonly":A||void 0,"data-expandable":b||void 0,children:[a.jsx("style",{href:"ui-text-area-clean",precedence:"default",children:ua}),t!=null&&a.jsxs("div",{className:"ui-tac__head",children:[a.jsx("label",{className:"ui-tac__label",htmlFor:p,children:t}),g&&a.jsx("span",{className:"ui-tac__optional",children:"Optional"})]}),a.jsxs("div",{className:"ui-tac__box",children:[a.jsx("textarea",{...h,ref:r=>{w.current=r,typeof O=="function"?O(r):O&&(O.current=r)},id:p,className:["ui-tac__input",B].filter(Boolean).join(" "),rows:u,value:I,defaultValue:F,disabled:T,readOnly:A,maxLength:M,dir:h.dir??"auto","aria-label":h["aria-label"]??Q,"aria-invalid":Y||void 0,"aria-describedby":[l,J?d:null,q?U:null].filter(Boolean).join(" ")||void 0,"aria-keyshortcuts":m?"Meta+Enter Control+Enter":h["aria-keyshortcuts"],"data-gliding":K||void 0,onChange:r=>{I===void 0&&z(r.target.value),N?.(r)},onKeyDown:r=>{m&&r.key==="Enter"&&(r.metaKey||r.ctrlKey)&&!r.nativeEvent.isComposing&&(r.preventDefault(),m(r.currentTarget.value)),_?.(r)}}),b&&!T&&a.jsx("button",{type:"button",className:"ui-tac__expand","aria-label":$?"Less room":"More room","aria-pressed":$,"aria-controls":p,onClick:re,children:a.jsx("span",{className:"ui-tac__swap",children:$?a.jsx(la,{}):a.jsx(oa,{})},$?"less":"more")})]}),(J||q)&&a.jsxs("div",{className:"ui-tac__foot",children:[a.jsx("p",{className:"ui-tac__message",id:d,dir:"auto","aria-live":fe(c)?"polite":void 0,children:J},fe(c)?"error":"hint"),q&&a.jsxs("span",{className:"ui-tac__count",id:U,"data-full":R.length===M||void 0,"data-over":R.length>M||void 0,children:[R.length.toLocaleString(),"/",M.toLocaleString()]})]})]})}const fe=t=>t!=null&&typeof t!="boolean"&&t!=="";function oa(){return a.jsx("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:a.jsx("path",{d:"M16.5 3h4.5v4.5M21 3l-6 6M7.5 21H3v-4.5M3 21l6-6"})})}function la(){return a.jsx("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:a.jsx("path",{d:"M14.5 5v4.5H19M14.5 9.5 20 4M9.5 19v-4.5H5M9.5 14.5 4 20"})})}const ua=`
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
`;ie("l",Object.freeze(Object.defineProperty({__proto__:null,TextArea:na},Symbol.toStringTag,{value:"Module"})));function ca({label:t,hint:o,error:c,optional:g=!1,counter:j=!1,minRows:u=3,maxRows:x=10,expandable:b=!1,expandedRows:E=16,expanded:P,onExpandedChange:v,onSubmitShortcut:m,className:C,inputClassName:B,id:H,value:I,defaultValue:F,onChange:N,onKeyDown:_,disabled:T,readOnly:A,maxLength:M,ref:O,"aria-describedby":l,...h}){const f=n.useId(),p=H??`${f}-input`,d=`${f}-message`,U=`${f}-count`,w=n.useRef(null),[L,z]=n.useState(String(F??"")),R=I!=null?String(I):L,[ee,te]=n.useState(!1),$=b&&(P??ee),[K,D]=n.useState(!1),Z=n.useRef(0);n.useEffect(()=>()=>window.clearTimeout(Z.current),[]);const Y=!!c||h["aria-invalid"]===!0||h["aria-invalid"]==="true",J=xe(c)?c:xe(o)?o:null,q=j&&typeof M=="number",Q=t==null&&!h["aria-label"]&&!h["aria-labelledby"]&&typeof h.placeholder=="string"?h.placeholder:void 0,V=()=>{const r=w.current;if(!r)return;const k=getComputedStyle(r),W=parseFloat(k.lineHeight)||20,X=parseFloat(k.paddingTop)+parseFloat(k.paddingBottom),se=($?Math.max(E,u):u)*W+X,ne=($?Math.max(E,x):Math.max(x,u))*W+X,e=r.style.height;r.style.height="auto";const i=r.scrollHeight,s=Math.min(Math.max(i,se),ne);r.style.height=e,r.offsetHeight,r.style.height=`${s}px`,r.style.overflowY=i>ne+1?"auto":"hidden"};n.useLayoutEffect(V,[R,$,u,x,E]),n.useEffect(()=>{const r=w.current;if(!r||typeof ResizeObserver>"u")return;let k=r.clientWidth;const W=new ResizeObserver(()=>{r.clientWidth!==k&&(k=r.clientWidth,V())}),X=window.matchMedia("(pointer: coarse)");return X.addEventListener("change",V),W.observe(r),()=>{W.disconnect(),X.removeEventListener("change",V)}}),n.useEffect(()=>{const r=w.current?.form;if(!r||I!==void 0)return;const k=()=>window.setTimeout(()=>z(w.current?.value??""));return r.addEventListener("reset",k),()=>r.removeEventListener("reset",k)},[I]);const re=()=>{const r=!$;D(!0),window.clearTimeout(Z.current),Z.current=window.setTimeout(()=>D(!1),320),P===void 0&&te(r),v?.(r)};return a.jsxs("div",{className:["ui-ta",C].filter(Boolean).join(" "),"data-invalid":Y||void 0,"data-disabled":T||void 0,"data-readonly":A||void 0,"data-expandable":b||void 0,children:[a.jsx("style",{href:"ui-text-area",precedence:"default",children:ha}),t!=null&&a.jsxs("div",{className:"ui-ta__head",children:[a.jsx("label",{className:"ui-ta__label",htmlFor:p,children:t}),g&&a.jsx("span",{className:"ui-ta__optional",children:"Optional"})]}),a.jsxs("div",{className:"ui-ta__box",children:[a.jsx("textarea",{...h,ref:r=>{w.current=r,typeof O=="function"?O(r):O&&(O.current=r)},id:p,className:["ui-ta__input",B].filter(Boolean).join(" "),rows:u,value:I,defaultValue:F,disabled:T,readOnly:A,maxLength:M,dir:h.dir??"auto","aria-label":h["aria-label"]??Q,"aria-invalid":Y||void 0,"aria-describedby":[l,J?d:null,q?U:null].filter(Boolean).join(" ")||void 0,"aria-keyshortcuts":m?"Meta+Enter Control+Enter":h["aria-keyshortcuts"],"data-gliding":K||void 0,onChange:r=>{I===void 0&&z(r.target.value),N?.(r)},onKeyDown:r=>{m&&r.key==="Enter"&&(r.metaKey||r.ctrlKey)&&!r.nativeEvent.isComposing&&(r.preventDefault(),m(r.currentTarget.value)),_?.(r)}}),b&&!T&&a.jsx("button",{type:"button",className:"ui-ta__expand","aria-label":$?"Less room":"More room","aria-pressed":$,"aria-controls":p,onClick:re,children:a.jsx("span",{className:"ui-ta__swap",children:$?a.jsx(pa,{}):a.jsx(da,{})},$?"less":"more")})]}),(J||q)&&a.jsxs("div",{className:"ui-ta__foot",children:[a.jsx("p",{className:"ui-ta__message",id:d,dir:"auto","aria-live":xe(c)?"polite":void 0,children:J},xe(c)?"error":"hint"),q&&a.jsxs("span",{className:"ui-ta__count",id:U,"data-full":R.length===M||void 0,"data-over":R.length>M||void 0,children:[R.length.toLocaleString(),"/",M.toLocaleString()]})]})]})}const xe=t=>t!=null&&typeof t!="boolean"&&t!=="";function da(){return a.jsx("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:a.jsx("path",{d:"M16.5 3h4.5v4.5M21 3l-6 6M7.5 21H3v-4.5M3 21l6-6"})})}function pa(){return a.jsx("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:a.jsx("path",{d:"M14.5 5v4.5H19M14.5 9.5 20 4M9.5 19v-4.5H5M9.5 14.5 4 20"})})}const ha=`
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
`;ie("m",Object.freeze(Object.defineProperty({__proto__:null,TextArea:ca},Symbol.toStringTag,{value:"Module"})))})}}));
