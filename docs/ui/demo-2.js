System.register(["./runtime.js"],(function(Q,$t){"use strict";var t,e;return{setters:[ne=>{t=ne.r,e=ne.j}],execute:(function(){const ne=i=>i instanceof Date&&!Number.isNaN(i.getTime()),se=i=>new Date(i.getFullYear(),i.getMonth(),i.getDate()),oe=(i,a)=>new Date(i.getFullYear(),i.getMonth(),i.getDate()+a),fe=i=>new Date(i.getFullYear(),i.getMonth(),1),Ii=(i,a)=>new Date(i,a+1,0).getDate(),Oe=(i,a)=>new Date(i.getFullYear(),i.getMonth()+a,Math.min(i.getDate(),Ii(i.getFullYear(),i.getMonth()+a))),me=(i,a)=>!!i&&!!a&&i.getTime()===a.getTime(),Be=(i,a)=>i.getFullYear()===a.getFullYear()&&i.getMonth()===a.getMonth(),Pe=(i,a,l)=>a&&i<a?a:l&&i>l?l:i,di=i=>String(i).padStart(2,"0"),Li=i=>`${String(i.getFullYear()).padStart(4,"0")}-${di(i.getMonth()+1)}-${di(i.getDate())}`;function Ri(i,a){const l=fe(i),c=oe(l,-((l.getDay()-a+7)%7));return Array.from({length:6},(p,_)=>Array.from({length:7},(x,k)=>oe(c,_*7+k)))}function Ai(i){if(i)try{return Intl.getCanonicalLocales(i)[0]}catch{return}}const Fi=new Set(["US","CA","MX","BR","JP","KR","TW","HK","IL","PH","IN","ZA","SA","PE","CO","VE","GT","PR"]);function Oi(i){try{const a=new Intl.Locale(i??new Intl.DateTimeFormat().resolvedOptions().locale),l=a.getWeekInfo?.()??a.weekInfo;if(l&&l.firstDay>=1&&l.firstDay<=7)return l.firstDay%7;const c=a.maximize().region;return c&&Fi.has(c)?0:1}catch{return 1}}function Bi({value:i,defaultValue:a=null,onChange:l,min:c,max:p,isDateDisabled:_,locale:x,weekStartsOn:k,placeholder:y="Pick a date",label:r,hint:w,error:j,optional:n=!1,size:b="md",disabled:v=!1,name:C,required:L,today:M,defaultOpen:R=!1,id:W,className:$,"aria-label":A,ref:O}){const D=t.useId(),E=W??`${D}-trigger`,P=`${D}-panel`,U=`${D}-label`,Y=`${D}-title`,d=`${D}-message`,g=Ai(x),S=t.useMemo(()=>{const o=B=>new Intl.DateTimeFormat(g,{...B,calendar:"gregory"});return{value:o({weekday:"short",month:"short",day:"numeric",year:"numeric"}),month:o({month:"long",year:"numeric"}),long:o({weekday:"long",month:"long",day:"numeric",year:"numeric"}),day:B=>o({day:"numeric"}).formatToParts(B).find(H=>H.type==="day")?.value??String(B.getDate()),wdShort:o({weekday:"short"}),wdNarrow:o({weekday:"narrow"}),wdLong:o({weekday:"long"})}},[g]),m=k!=null&&k>=0&&k<=6?Math.floor(k):Oi(g),N=ne(M)?se(M).getTime():void 0,z=t.useMemo(()=>N!=null?new Date(N):se(new Date),[N]),s=ne(c)?se(c):void 0,f=ne(p)&&(!s||se(p)>=s)?se(p):void 0,K=o=>!!s&&o<s||!!f&&o>f||!!_?.(o),[h,I]=t.useState(()=>ne(a)?se(a):null),F=i!==void 0?ne(i)?se(i):null:h,V=()=>Pe(F??z,s,f),[T,X]=t.useState(R&&!v),[u,G]=t.useState(V),[q,J]=t.useState(()=>fe(V())),[re,Ee]=t.useState(1),ae=t.useRef(null),te=t.useRef(null),ee=t.useRef(!1),Me=!!j,ce=Le(j)?j:Le(w)?w:null,Qe=Pi.includes(b)?b:"md",Te=()=>{if(v)return;const o=V();G(o),J(fe(o)),ee.current=!0,X(!0)},ie=(o=!0)=>{X(!1),ee.current=!1,o&&ae.current?.focus({preventScroll:!0})},De=o=>{K(o)||(i===void 0&&I(o),me(o,F)||l?.(o),ie())},ei=o=>{const B=fe(o);B.getTime()!==q.getTime()&&(Ee(B>q?1:-1),J(B))},Ie=o=>{ee.current=!1;const B=new Date(q.getFullYear(),q.getMonth()+o,1);G(Pe(Oe(u,o),s,f)),Ee(o>0?1:-1),J(B)},ii=!s||fe(s)<q,ai=!f||fe(f)>q;t.useLayoutEffect(()=>{const o=te.current;if(!T||!o)return;"showPopover"in o&&!o.matches(":popover-open")&&o.showPopover();const B=()=>{const H=ae.current;H&&Hi(o,H)};return B(),window.addEventListener("resize",B),window.addEventListener("scroll",B,!0),()=>{window.removeEventListener("resize",B),window.removeEventListener("scroll",B,!0),"hidePopover"in o&&o.isConnected&&o.matches(":popover-open")&&o.hidePopover()}},[T]),t.useLayoutEffect(()=>{!T||!ee.current||te.current?.querySelector(`[data-day="${u.getTime()}"]`)?.focus({preventScroll:!0})},[T,u,q]),t.useEffect(()=>{if(!T)return;const o=B=>{const H=B.target;ae.current?.contains(H)||te.current?.contains(H)||ie(!1)};return document.addEventListener("pointerdown",o,!0),()=>document.removeEventListener("pointerdown",o,!0)},[T]);const ti=o=>{const H=getComputedStyle(o.currentTarget).direction==="rtl"?-1:1;let Z=null;switch(o.key){case"ArrowLeft":Z=oe(u,-H);break;case"ArrowRight":Z=oe(u,H);break;case"ArrowUp":Z=oe(u,-7);break;case"ArrowDown":Z=oe(u,7);break;case"PageUp":Z=Oe(u,o.shiftKey?-12:-1);break;case"PageDown":Z=Oe(u,o.shiftKey?12:1);break;case"Home":Z=oe(u,-((u.getDay()-m+7)%7));break;case"End":Z=oe(u,6-(u.getDay()-m+7)%7);break;case"Enter":case" ":o.preventDefault(),De(u);return;default:return}o.preventDefault(),Z=Pe(Z,s,f),ee.current=!0,G(Z),ei(Z)},ue=Ri(q,m),pe=ue.flat(),ri=pe.some(o=>me(o,u))?u:pe.find(o=>Be(o,q)&&!K(o))??pe.find(o=>Be(o,q)),ni=ue[0].map(o=>{const B=S.wdShort.format(o).replace(/\.$/,""),H=/^\p{Script=Latin}/u.test(B)?B.slice(0,2):B.length>3?S.wdNarrow.format(o):B;return{key:o.getDay(),text:H,long:S.wdLong.format(o)}});return e.jsxs("div",{className:["ui-dpkc",$].filter(Boolean).join(" "),"data-size":Qe,"data-open":T||void 0,"data-invalid":Me||void 0,"data-disabled":v||void 0,children:[e.jsx("style",{href:"ui-date-picker-clean",precedence:"default",children:Ki}),r!=null&&e.jsxs("div",{className:"ui-dpkc__head",children:[e.jsx("label",{className:"ui-dpkc__label",id:U,htmlFor:E,children:r}),n&&e.jsx("span",{className:"ui-dpkc__optional",children:"Optional"})]}),e.jsxs("button",{ref:o=>{ae.current=o,typeof O=="function"?O(o):O&&(O.current=o)},id:E,type:"button",className:"ui-dpkc__trigger","aria-haspopup":"dialog","aria-expanded":T,"aria-controls":T?P:void 0,"aria-label":A?`${A}, ${F?S.long.format(F):y}`:void 0,"aria-labelledby":A?void 0:r!=null?`${U} ${E}`:void 0,"aria-describedby":ce?d:void 0,"aria-invalid":Me||void 0,"aria-required":L||void 0,disabled:v,onClick:()=>T?ie():Te(),onKeyDown:o=>{!T&&(o.key==="ArrowDown"||o.key==="ArrowUp")?(o.preventDefault(),Te()):T&&o.key==="Escape"&&(o.preventDefault(),ie())},children:[e.jsx("span",{className:"ui-dpkc__icon","aria-hidden":"true",children:e.jsx(qi,{})}),e.jsx("span",{className:"ui-dpkc__value","data-empty":F?void 0:"",children:F?S.value.format(F):y},F?F.getTime():"empty"),e.jsx("span",{className:"ui-dpkc__chevron","aria-hidden":"true",children:e.jsx(Wi,{})})]}),C&&e.jsx("input",{type:"hidden",name:C,value:F?Li(F):""}),T&&e.jsxs("div",{ref:te,id:P,className:"ui-dpkc__panel",role:"dialog","aria-modal":"false","aria-labelledby":Y,popover:"manual",onKeyDown:o=>{o.key==="Escape"&&(o.preventDefault(),o.stopPropagation(),ie())},onBlur:o=>{const B=o.relatedTarget;B&&!te.current?.contains(B)&&!ae.current?.contains(B)&&ie(!1)},children:[e.jsxs("div",{className:"ui-dpkc__nav",children:[e.jsx("button",{type:"button",className:"ui-dpkc__arrow","aria-label":"Previous month",disabled:!ii,onClick:()=>Ie(-1),children:e.jsx(si,{d:"M15 6C15 6 9 10.42 9 12C9 13.58 15 18 15 18"})}),e.jsx("div",{className:"ui-dpkc__title",id:Y,"aria-live":"polite",children:e.jsx("span",{"data-dir":re,children:S.month.format(q)},q.getTime())}),e.jsx("button",{type:"button",className:"ui-dpkc__arrow","aria-label":"Next month",disabled:!ai,onClick:()=>Ie(1),children:e.jsx(si,{d:"M9 6C9 6 15 10.42 15 12C15 13.58 9 18 9 18"})})]}),e.jsxs("div",{role:"grid","aria-labelledby":Y,className:"ui-dpkc__grid",onKeyDown:ti,onPointerDown:()=>ee.current=!1,children:[e.jsx("div",{role:"row",className:"ui-dpkc__weekdays",children:ni.map(o=>e.jsx("span",{role:"columnheader","aria-label":o.long,className:"ui-dpkc__weekday",children:e.jsx("abbr",{title:o.long,children:o.text})},o.key))}),e.jsx("div",{className:"ui-dpkc__weeks","data-dir":re,children:ue.map((o,B)=>e.jsx("div",{role:"row",className:"ui-dpkc__week",children:o.map(H=>{const Z=me(H,F),oi=K(H);return e.jsx("span",{role:"gridcell","aria-selected":Z,className:"ui-dpkc__cell",children:e.jsx("button",{type:"button",className:"ui-dpkc__day","data-day":H.getTime(),"data-outside":!Be(H,q)||void 0,"data-chosen":Z||void 0,tabIndex:me(H,ri)?0:-1,"aria-label":S.long.format(H),"aria-current":me(H,z)?"date":void 0,"aria-disabled":oi||void 0,onClick:()=>De(H),onFocus:()=>me(H,u)||G(H),children:S.day(H)})},H.getTime())})},B))},q.getTime())]})]}),ce&&e.jsx("p",{className:"ui-dpkc__message",id:d,"aria-live":Le(j)?"polite":void 0,children:ce},Le(j)?"error":"hint")]})}const Pi=["sm","md","lg"],Le=i=>i!=null&&typeof i!="boolean"&&i!=="";function Hi(i,a){const l=a.getBoundingClientRect(),c=6,p=8,_=document.documentElement.clientWidth||window.innerWidth,x=window.innerHeight,k=i.offsetWidth,y=i.offsetHeight,r=x-l.bottom-c-p,w=l.top-c-p,j=r<y&&w>r,n=getComputedStyle(a).direction==="rtl",b=Math.min(Math.max(p,n?l.right-k:l.left),Math.max(p,_-p-k)),v=j?Math.max(p,l.top-c-y):l.bottom+c;i.style.left=`${Math.round(b)}px`,i.style.top=`${Math.round(v)}px`,i.toggleAttribute("data-up",j)}function qi(){return e.jsxs("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[e.jsx("path",{d:"M16 2V6M8 2V6"}),e.jsx("path",{d:"M13 4H11C7.23 4 5.34 4 4.17 5.17C3 6.34 3 8.23 3 12V14C3 17.77 3 19.66 4.17 20.83C5.34 22 7.23 22 11 22H13C16.77 22 18.66 22 19.83 20.83C21 19.66 21 17.77 21 14V12C21 8.23 21 6.34 19.83 5.17C18.66 4 16.77 4 13 4Z"}),e.jsx("path",{d:"M3 10H21"}),e.jsx("path",{d:"M12 14H12.01M12 18H12.01M7.5 14H7.51M7.5 18H7.51M16.5 14H16.51",strokeWidth:"2"})]})}function si({d:i}){return e.jsx("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:e.jsx("path",{d:i})})}function Wi(){return e.jsx("svg",{viewBox:"0 0 24 24",width:"14",height:"14",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:e.jsx("path",{d:"M18 9C18 9 13.58 15 12 15C10.42 15 6 9 6 9"})})}const Ki=`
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
`;Q("d",Object.freeze(Object.defineProperty({__proto__:null,DatePicker:Bi},Symbol.toStringTag,{value:"Module"})));const ve=i=>i instanceof Date&&!Number.isNaN(i.getTime()),le=i=>new Date(i.getFullYear(),i.getMonth(),i.getDate()),de=(i,a)=>new Date(i.getFullYear(),i.getMonth(),i.getDate()+a),he=i=>new Date(i.getFullYear(),i.getMonth(),1),Yi=(i,a)=>new Date(i,a+1,0).getDate(),He=(i,a)=>new Date(i.getFullYear(),i.getMonth()+a,Math.min(i.getDate(),Yi(i.getFullYear(),i.getMonth()+a))),ge=(i,a)=>!!i&&!!a&&i.getTime()===a.getTime(),qe=(i,a)=>i.getFullYear()===a.getFullYear()&&i.getMonth()===a.getMonth(),We=(i,a,l)=>a&&i<a?a:l&&i>l?l:i,li=i=>String(i).padStart(2,"0"),Ui=i=>`${String(i.getFullYear()).padStart(4,"0")}-${li(i.getMonth()+1)}-${li(i.getDate())}`;function Vi(i,a){const l=he(i),c=de(l,-((l.getDay()-a+7)%7));return Array.from({length:6},(p,_)=>Array.from({length:7},(x,k)=>de(c,_*7+k)))}function Gi(i){if(i)try{return Intl.getCanonicalLocales(i)[0]}catch{return}}const Zi=new Set(["US","CA","MX","BR","JP","KR","TW","HK","IL","PH","IN","ZA","SA","PE","CO","VE","GT","PR"]);function Xi(i){try{const a=new Intl.Locale(i??new Intl.DateTimeFormat().resolvedOptions().locale),l=a.getWeekInfo?.()??a.weekInfo;if(l&&l.firstDay>=1&&l.firstDay<=7)return l.firstDay%7;const c=a.maximize().region;return c&&Zi.has(c)?0:1}catch{return 1}}function Ji({value:i,defaultValue:a=null,onChange:l,min:c,max:p,isDateDisabled:_,locale:x,weekStartsOn:k,placeholder:y="Pick a date",label:r,hint:w,error:j,optional:n=!1,size:b="md",disabled:v=!1,name:C,required:L,today:M,defaultOpen:R=!1,id:W,className:$,"aria-label":A,ref:O}){const D=t.useId(),E=W??`${D}-trigger`,P=`${D}-panel`,U=`${D}-label`,Y=`${D}-title`,d=`${D}-message`,g=Gi(x),S=t.useMemo(()=>{const o=B=>new Intl.DateTimeFormat(g,{...B,calendar:"gregory"});return{value:o({weekday:"short",month:"short",day:"numeric",year:"numeric"}),month:o({month:"long",year:"numeric"}),long:o({weekday:"long",month:"long",day:"numeric",year:"numeric"}),day:B=>o({day:"numeric"}).formatToParts(B).find(H=>H.type==="day")?.value??String(B.getDate()),wdShort:o({weekday:"short"}),wdNarrow:o({weekday:"narrow"}),wdLong:o({weekday:"long"})}},[g]),m=k!=null&&k>=0&&k<=6?Math.floor(k):Xi(g),N=ve(M)?le(M).getTime():void 0,z=t.useMemo(()=>N!=null?new Date(N):le(new Date),[N]),s=ve(c)?le(c):void 0,f=ve(p)&&(!s||le(p)>=s)?le(p):void 0,K=o=>!!s&&o<s||!!f&&o>f||!!_?.(o),[h,I]=t.useState(()=>ve(a)?le(a):null),F=i!==void 0?ve(i)?le(i):null:h,V=()=>We(F??z,s,f),[T,X]=t.useState(R&&!v),[u,G]=t.useState(V),[q,J]=t.useState(()=>he(V())),[re,Ee]=t.useState(1),ae=t.useRef(null),te=t.useRef(null),ee=t.useRef(!1),Me=!!j,ce=Re(j)?j:Re(w)?w:null,Qe=Qi.includes(b)?b:"md",Te=()=>{if(v)return;const o=V();G(o),J(he(o)),ee.current=!0,X(!0)},ie=(o=!0)=>{X(!1),ee.current=!1,o&&ae.current?.focus({preventScroll:!0})},De=o=>{K(o)||(i===void 0&&I(o),ge(o,F)||l?.(o),ie())},ei=o=>{const B=he(o);B.getTime()!==q.getTime()&&(Ee(B>q?1:-1),J(B))},Ie=o=>{ee.current=!1;const B=new Date(q.getFullYear(),q.getMonth()+o,1);G(We(He(u,o),s,f)),Ee(o>0?1:-1),J(B)},ii=!s||he(s)<q,ai=!f||he(f)>q;t.useLayoutEffect(()=>{const o=te.current;if(!T||!o)return;"showPopover"in o&&!o.matches(":popover-open")&&o.showPopover();const B=()=>{const H=ae.current;H&&ea(o,H)};return B(),window.addEventListener("resize",B),window.addEventListener("scroll",B,!0),()=>{window.removeEventListener("resize",B),window.removeEventListener("scroll",B,!0),"hidePopover"in o&&o.isConnected&&o.matches(":popover-open")&&o.hidePopover()}},[T]),t.useLayoutEffect(()=>{!T||!ee.current||te.current?.querySelector(`[data-day="${u.getTime()}"]`)?.focus({preventScroll:!0})},[T,u,q]),t.useEffect(()=>{if(!T)return;const o=B=>{const H=B.target;ae.current?.contains(H)||te.current?.contains(H)||ie(!1)};return document.addEventListener("pointerdown",o,!0),()=>document.removeEventListener("pointerdown",o,!0)},[T]);const ti=o=>{const H=getComputedStyle(o.currentTarget).direction==="rtl"?-1:1;let Z=null;switch(o.key){case"ArrowLeft":Z=de(u,-H);break;case"ArrowRight":Z=de(u,H);break;case"ArrowUp":Z=de(u,-7);break;case"ArrowDown":Z=de(u,7);break;case"PageUp":Z=He(u,o.shiftKey?-12:-1);break;case"PageDown":Z=He(u,o.shiftKey?12:1);break;case"Home":Z=de(u,-((u.getDay()-m+7)%7));break;case"End":Z=de(u,6-(u.getDay()-m+7)%7);break;case"Enter":case" ":o.preventDefault(),De(u);return;default:return}o.preventDefault(),Z=We(Z,s,f),ee.current=!0,G(Z),ei(Z)},ue=Vi(q,m),pe=ue.flat(),ri=pe.some(o=>ge(o,u))?u:pe.find(o=>qe(o,q)&&!K(o))??pe.find(o=>qe(o,q)),ni=ue[0].map(o=>{const B=S.wdShort.format(o).replace(/\.$/,""),H=/^\p{Script=Latin}/u.test(B)?B.slice(0,2):B.length>3?S.wdNarrow.format(o):B;return{key:o.getDay(),text:H,long:S.wdLong.format(o)}});return e.jsxs("div",{className:["ui-dpk",$].filter(Boolean).join(" "),"data-size":Qe,"data-open":T||void 0,"data-invalid":Me||void 0,"data-disabled":v||void 0,children:[e.jsx("style",{href:"ui-date-picker",precedence:"default",children:ta}),r!=null&&e.jsxs("div",{className:"ui-dpk__head",children:[e.jsx("label",{className:"ui-dpk__label",id:U,htmlFor:E,children:r}),n&&e.jsx("span",{className:"ui-dpk__optional",children:"Optional"})]}),e.jsxs("button",{ref:o=>{ae.current=o,typeof O=="function"?O(o):O&&(O.current=o)},id:E,type:"button",className:"ui-dpk__trigger","aria-haspopup":"dialog","aria-expanded":T,"aria-controls":T?P:void 0,"aria-label":A?`${A}, ${F?S.long.format(F):y}`:void 0,"aria-labelledby":A?void 0:r!=null?`${U} ${E}`:void 0,"aria-describedby":ce?d:void 0,"aria-invalid":Me||void 0,"aria-required":L||void 0,disabled:v,onClick:()=>T?ie():Te(),onKeyDown:o=>{!T&&(o.key==="ArrowDown"||o.key==="ArrowUp")?(o.preventDefault(),Te()):T&&o.key==="Escape"&&(o.preventDefault(),ie())},children:[e.jsx("span",{className:"ui-dpk__icon","aria-hidden":"true",children:e.jsx(ia,{})}),e.jsx("span",{className:"ui-dpk__value","data-empty":F?void 0:"",children:F?S.value.format(F):y},F?F.getTime():"empty"),e.jsx("span",{className:"ui-dpk__chevron","aria-hidden":"true",children:e.jsx(aa,{})})]}),C&&e.jsx("input",{type:"hidden",name:C,value:F?Ui(F):""}),T&&e.jsxs("div",{ref:te,id:P,className:"ui-dpk__panel",role:"dialog","aria-modal":"false","aria-labelledby":Y,popover:"manual",onKeyDown:o=>{o.key==="Escape"&&(o.preventDefault(),o.stopPropagation(),ie())},onBlur:o=>{const B=o.relatedTarget;B&&!te.current?.contains(B)&&!ae.current?.contains(B)&&ie(!1)},children:[e.jsxs("div",{className:"ui-dpk__nav",children:[e.jsx("button",{type:"button",className:"ui-dpk__arrow","aria-label":"Previous month",disabled:!ii,onClick:()=>Ie(-1),children:e.jsx(ci,{d:"M15 6C15 6 9 10.42 9 12C9 13.58 15 18 15 18"})}),e.jsx("div",{className:"ui-dpk__title",id:Y,"aria-live":"polite",children:e.jsx("span",{"data-dir":re,children:S.month.format(q)},q.getTime())}),e.jsx("button",{type:"button",className:"ui-dpk__arrow","aria-label":"Next month",disabled:!ai,onClick:()=>Ie(1),children:e.jsx(ci,{d:"M9 6C9 6 15 10.42 15 12C15 13.58 9 18 9 18"})})]}),e.jsxs("div",{role:"grid","aria-labelledby":Y,className:"ui-dpk__grid",onKeyDown:ti,onPointerDown:()=>ee.current=!1,children:[e.jsx("div",{role:"row",className:"ui-dpk__weekdays",children:ni.map(o=>e.jsx("span",{role:"columnheader","aria-label":o.long,className:"ui-dpk__weekday",children:e.jsx("abbr",{title:o.long,children:o.text})},o.key))}),e.jsx("div",{className:"ui-dpk__weeks","data-dir":re,children:ue.map((o,B)=>e.jsx("div",{role:"row",className:"ui-dpk__week",children:o.map(H=>{const Z=ge(H,F),oi=K(H);return e.jsx("span",{role:"gridcell","aria-selected":Z,className:"ui-dpk__cell",children:e.jsx("button",{type:"button",className:"ui-dpk__day","data-day":H.getTime(),"data-outside":!qe(H,q)||void 0,"data-chosen":Z||void 0,tabIndex:ge(H,ri)?0:-1,"aria-label":S.long.format(H),"aria-current":ge(H,z)?"date":void 0,"aria-disabled":oi||void 0,onClick:()=>De(H),onFocus:()=>ge(H,u)||G(H),children:S.day(H)})},H.getTime())})},B))},q.getTime())]})]}),ce&&e.jsx("p",{className:"ui-dpk__message",id:d,"aria-live":Re(j)?"polite":void 0,children:ce},Re(j)?"error":"hint")]})}const Qi=["sm","md","lg"],Re=i=>i!=null&&typeof i!="boolean"&&i!=="";function ea(i,a){const l=a.getBoundingClientRect(),c=6,p=8,_=document.documentElement.clientWidth||window.innerWidth,x=window.innerHeight,k=i.offsetWidth,y=i.offsetHeight,r=x-l.bottom-c-p,w=l.top-c-p,j=r<y&&w>r,n=getComputedStyle(a).direction==="rtl",b=Math.min(Math.max(p,n?l.right-k:l.left),Math.max(p,_-p-k)),v=j?Math.max(p,l.top-c-y):l.bottom+c;i.style.left=`${Math.round(b)}px`,i.style.top=`${Math.round(v)}px`,i.toggleAttribute("data-up",j)}function ia(){return e.jsxs("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[e.jsx("path",{d:"M16 2V6M8 2V6"}),e.jsx("path",{d:"M13 4H11C7.23 4 5.34 4 4.17 5.17C3 6.34 3 8.23 3 12V14C3 17.77 3 19.66 4.17 20.83C5.34 22 7.23 22 11 22H13C16.77 22 18.66 22 19.83 20.83C21 19.66 21 17.77 21 14V12C21 8.23 21 6.34 19.83 5.17C18.66 4 16.77 4 13 4Z"}),e.jsx("path",{d:"M3 10H21"}),e.jsx("path",{d:"M12 14H12.01M12 18H12.01M7.5 14H7.51M7.5 18H7.51M16.5 14H16.51",strokeWidth:"2"})]})}function ci({d:i}){return e.jsx("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:e.jsx("path",{d:i})})}function aa(){return e.jsx("svg",{viewBox:"0 0 24 24",width:"14",height:"14",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:e.jsx("path",{d:"M18 9C18 9 13.58 15 12 15C10.42 15 6 9 6 9"})})}const ta=`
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
`;Q("a",Object.freeze(Object.defineProperty({__proto__:null,DatePicker:Ji},Symbol.toStringTag,{value:"Module"})));function ra({decisions:i,onDecide:a,className:l}){const[c,p]=t.useState(()=>Object.fromEntries(i.map(r=>[r.id,{open:!r.collapsed}]))),_=(r,w)=>p(j=>({...j,[r]:{...j[r],...w}})),x=i.filter(r=>!c[r.id]?.answered).length,k=new Intl.NumberFormat("en").format(x),y=(r,w)=>{_(r.id,{answered:w==="primary"?r.primary:r.secondary}),a?.(r,w),window.setTimeout(()=>{p(j=>{const n={...j,[r.id]:{...j[r.id],gone:!0}},b=i.find(v=>v.id!==r.id&&!n[v.id]?.open&&!n[v.id]?.answered);return b&&(n[b.id]={...n[b.id],open:!0}),n})},1100)};return e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-decision-inbox-clean",precedence:"default",children:oa}),e.jsxs("section",{className:["ui-dic",l].filter(Boolean).join(" "),"data-clear":x===0||void 0,children:[e.jsx("header",{className:"ui-dic__head","aria-live":"polite",children:x>0?e.jsxs(e.Fragment,{children:[e.jsx(na,{}),e.jsxs("span",{children:[k," ",x===1?"needs":"need"," your input"]})]}):e.jsxs(e.Fragment,{children:[e.jsx(ui,{}),e.jsx("span",{children:"All caught up"})]})}),e.jsxs("div",{className:"ui-dic__card",children:[i.map(r=>{const w=c[r.id]??{open:!0};return e.jsx("div",{className:"ui-dic__row","data-gone":w.gone||void 0,inert:w.gone,children:e.jsx("div",{className:"ui-dic__row-inner",children:e.jsxs("div",{className:"ui-dic__item","data-open":w.open||void 0,"data-answered":w.answered?!0:void 0,children:[w.open?e.jsx("p",{className:"ui-dic__title",dir:"auto",children:r.title}):e.jsx("button",{type:"button",className:"ui-dic__title ui-dic__title--folded",dir:"auto",title:r.title,onClick:()=>_(r.id,{open:!0}),children:r.title}),e.jsx("div",{className:"ui-dic__body","data-open":w.open||void 0,children:e.jsxs("div",{className:"ui-dic__body-inner",children:[r.detail&&e.jsx("p",{className:"ui-dic__detail",dir:"auto",children:r.detail}),e.jsx("div",{className:"ui-dic__actions",children:w.answered?e.jsxs("span",{className:"ui-dic__done",role:"status",children:[e.jsx(ui,{}),e.jsx("span",{dir:"auto",children:w.answered})]}):e.jsxs(e.Fragment,{children:[e.jsx("button",{type:"button",className:"ui-dic__btn ui-dic__btn--primary",dir:"auto",onClick:()=>y(r,"primary"),children:r.primary}),e.jsx("button",{type:"button",className:"ui-dic__btn",dir:"auto",onClick:()=>y(r,"secondary"),children:r.secondary})]})})]})})]})})},r.id)}),e.jsx("p",{className:"ui-dic__empty",children:"Nothing waiting on you – new decisions show up here."})]})]})]})}const na=()=>e.jsxs("svg",{className:"ui-dic__glyph",viewBox:"0 0 16 16",width:"16",height:"16","aria-hidden":"true",children:[e.jsx("path",{d:"M6.7 2.3a1.5 1.5 0 0 1 2.6 0l5.4 9.4A1.5 1.5 0 0 1 13.4 14H2.6a1.5 1.5 0 0 1-1.3-2.3Z",fill:"currentColor"}),e.jsx("path",{className:"ui-dic__cut",d:"M8 5.8v3.2",strokeWidth:"1.4",strokeLinecap:"round",fill:"none"}),e.jsx("circle",{className:"ui-dic__cut-dot",cx:"8",cy:"11.3",r:"0.8"})]}),ui=()=>e.jsxs("svg",{className:"ui-dic__glyph",viewBox:"0 0 16 16",width:"16",height:"16","aria-hidden":"true",children:[e.jsx("circle",{cx:"8",cy:"8",r:"6.5",fill:"currentColor"}),e.jsx("path",{className:"ui-dic__cut",d:"m5.3 8.2 1.8 1.8 3.6-3.8",fill:"none",strokeWidth:"1.4",strokeLinecap:"round",strokeLinejoin:"round"})]}),oa=`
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
`;Q("b",Object.freeze(Object.defineProperty({__proto__:null,DecisionInbox:ra},Symbol.toStringTag,{value:"Module"})));function da({decisions:i,onDecide:a,className:l}){const[c,p]=t.useState(()=>Object.fromEntries(i.map(r=>[r.id,{open:!r.collapsed}]))),_=(r,w)=>p(j=>({...j,[r]:{...j[r],...w}})),x=i.filter(r=>!c[r.id]?.answered).length,k=new Intl.NumberFormat("en").format(x),y=(r,w)=>{_(r.id,{answered:w==="primary"?r.primary:r.secondary}),a?.(r,w),window.setTimeout(()=>{p(j=>{const n={...j,[r.id]:{...j[r.id],gone:!0}},b=i.find(v=>v.id!==r.id&&!n[v.id]?.open&&!n[v.id]?.answered);return b&&(n[b.id]={...n[b.id],open:!0}),n})},1100)};return e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-decision-inbox",precedence:"default",children:la}),e.jsxs("section",{className:["ui-di",l].filter(Boolean).join(" "),"data-clear":x===0||void 0,children:[e.jsx("header",{className:"ui-di__head","aria-live":"polite",children:x>0?e.jsxs(e.Fragment,{children:[e.jsx(sa,{}),e.jsxs("span",{children:[k," ",x===1?"needs":"need"," your input"]})]}):e.jsxs(e.Fragment,{children:[e.jsx(pi,{}),e.jsx("span",{children:"All caught up"})]})}),e.jsxs("div",{className:"ui-di__card",children:[i.map(r=>{const w=c[r.id]??{open:!0};return e.jsx("div",{className:"ui-di__row","data-gone":w.gone||void 0,inert:w.gone,children:e.jsx("div",{className:"ui-di__row-inner",children:e.jsxs("div",{className:"ui-di__item","data-open":w.open||void 0,"data-answered":w.answered?!0:void 0,children:[w.open?e.jsx("p",{className:"ui-di__title",dir:"auto",children:r.title}):e.jsx("button",{type:"button",className:"ui-di__title ui-di__title--folded",dir:"auto",title:r.title,onClick:()=>_(r.id,{open:!0}),children:r.title}),e.jsx("div",{className:"ui-di__body","data-open":w.open||void 0,children:e.jsxs("div",{className:"ui-di__body-inner",children:[r.detail&&e.jsx("p",{className:"ui-di__detail",dir:"auto",children:r.detail}),e.jsx("div",{className:"ui-di__actions",children:w.answered?e.jsxs("span",{className:"ui-di__done",role:"status",children:[e.jsx(pi,{}),e.jsx("span",{dir:"auto",children:w.answered})]}):e.jsxs(e.Fragment,{children:[e.jsx("button",{type:"button",className:"ui-di__btn ui-di__btn--primary",dir:"auto",onClick:()=>y(r,"primary"),children:r.primary}),e.jsx("button",{type:"button",className:"ui-di__btn",dir:"auto",onClick:()=>y(r,"secondary"),children:r.secondary})]})})]})})]})})},r.id)}),e.jsx("p",{className:"ui-di__empty",children:"Nothing waiting on you – new decisions show up here."})]})]})]})}const sa=()=>e.jsxs("svg",{viewBox:"0 0 16 16",width:"16",height:"16","aria-hidden":"true",children:[e.jsx("path",{d:"M6.7 2.3a1.5 1.5 0 0 1 2.6 0l5.4 9.4A1.5 1.5 0 0 1 13.4 14H2.6a1.5 1.5 0 0 1-1.3-2.3Z",fill:"currentColor"}),e.jsx("path",{d:"M8 5.6v3.6",stroke:"#fff",strokeWidth:"1.5",strokeLinecap:"round"}),e.jsx("circle",{cx:"8",cy:"11.4",r:"0.85",fill:"#fff"})]}),pi=()=>e.jsxs("svg",{viewBox:"0 0 16 16",width:"16",height:"16","aria-hidden":"true",children:[e.jsx("circle",{cx:"8",cy:"8",r:"7",fill:"currentColor"}),e.jsx("path",{d:"m5 8.2 2 2 4-4.2",fill:"none",stroke:"#fff",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round"})]}),la=`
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
`;Q("c",Object.freeze(Object.defineProperty({__proto__:null,DecisionInbox:da},Symbol.toStringTag,{value:"Module"})));function ca({open:i,defaultOpen:a,onOpenChange:l,trigger:c,title:p,description:_,size:x="md",width:k,initialFocus:y,contained:r,children:w,footer:j,closeOnBackdrop:n=!0,closeButton:b=!0,closeLabel:v="Close",...C}){const[L,M,R]=mi(i,a,l);return e.jsxs(e.Fragment,{children:[hi(c,L,M,R),e.jsx(fi,{...C,open:L,onDismiss:()=>M(!1),title:p,description:_,size:x,width:k,initialFocus:y,contained:r,closeOnBackdrop:n,opener:R,close:b?{label:v,onClick:()=>M(!1)}:void 0,footer:j,children:w})]})}function ua({open:i,defaultOpen:a,onOpenChange:l,trigger:c,title:p,description:_,size:x="sm",width:k,initialFocus:y,contained:r,children:w,confirmLabel:j="Confirm",cancelLabel:n="Cancel",onConfirm:b,onCancel:v,danger:C,...L}){const[M,R,W]=mi(i,a,l),[$,A]=t.useState(!1),O=t.useRef(null),D=()=>{$||(v?.(),R(!1))},E=async()=>{if($)return;const P=b?.();if(!P||typeof P.then!="function")return R(!1);A(!0);try{await P,R(!1)}catch{}finally{A(!1)}};return e.jsxs(e.Fragment,{children:[hi(c,M,R,W),e.jsx(fi,{...L,alert:!0,open:M,onDismiss:D,title:p,description:_,size:x,width:k,initialFocus:y??O,contained:r,closeOnBackdrop:!1,busy:$,opener:W,footer:e.jsxs(e.Fragment,{children:[e.jsx("button",{ref:O,type:"button",className:"ui-dlgc__btn",disabled:$,onClick:D,children:n}),e.jsxs("button",{type:"button",className:"ui-dlgc__btn","data-tone":C?"danger":"primary","data-busy":$||void 0,"aria-disabled":$||void 0,onClick:E,children:[e.jsx("span",{className:"ui-dlgc__btn-label",children:j}),$&&e.jsx("span",{className:"ui-dlgc__spin","aria-hidden":"true"})]})]}),children:w})]})}const Ke=200;function fi({open:i,onDismiss:a,title:l,description:c,size:p="md",width:_,initialFocus:x,contained:k,closeOnBackdrop:y,opener:r,alert:w,busy:j,close:n,footer:b,children:v,className:C,style:L,...M}){const R=t.useId(),W=`${R}-title`,$=`${R}-desc`,A=t.useRef(null),O=t.useRef(null),D=t.useRef(a);D.current=a;const E=t.useRef(j);E.current=j;const P=t.useRef(i),[U,Y]=t.useState(i),[d,g]=t.useState(!1),[S,m]=t.useState(i);i!==S&&(m(i),i?(Y(!0),g(!1)):U&&g(!0)),t.useEffect(()=>{if(!d)return;const f=window.setTimeout(()=>{Y(!1),g(!1)},gi()?0:Ke);return()=>window.clearTimeout(f)},[d]),t.useLayoutEffect(()=>{const f=A.current;if(!U||!f)return;const K=r.current??document.activeElement;r.current=null;const h=!k;f.open||(h?f.showModal():f.show()),h&&ma(),(h||!P.current)&&(x?.current??f.querySelector("[data-autofocus]")??Ye(f.querySelector(".ui-dlgc__body"))??Ye(f.querySelector(".ui-dlgc__foot"))??Ye(f)??O.current)?.focus({preventScroll:!0}),P.current=!1;const I=T=>{T.preventDefault(),E.current||D.current()},F=()=>{if(!f.open){if(!E.current)return D.current();h?f.showModal():f.show()}},V=T=>{T.key==="Escape"&&(T.stopPropagation(),!h&&!T.defaultPrevented&&I(T)),T.key==="Tab"&&!h&&fa(T,f)};return f.addEventListener("cancel",I),f.addEventListener("close",F),f.addEventListener("keydown",V),()=>{f.removeEventListener("cancel",I),f.removeEventListener("close",F),f.removeEventListener("keydown",V);const T=f.contains(document.activeElement);f.open&&f.close(),h&&ha();const X=document.activeElement;K?.isConnected&&(T||!X||X===document.body)&&K.focus({preventScroll:!0})}},[U]);const N=t.useRef(!1),z=f=>{const K=N.current&&f.target===f.currentTarget;if(N.current=!1,!(!K||d)){if(y&&!j)return D.current();gi()||O.current?.animate([{transform:"scale(1)"},{transform:"scale(1.012)"},{transform:"scale(1)"}],{duration:240,easing:"ease-out"})}};if(!U)return null;const s=_!=null?{"--ui-dlgc-w":typeof _=="number"?`${_}px`:_}:void 0;return e.jsxs("dialog",{...M,ref:A,className:["ui-dlgc",C].filter(Boolean).join(" "),style:L,role:w?"alertdialog":M.role,"aria-modal":k?!0:void 0,"aria-labelledby":W,"aria-describedby":Ae(c)?$:M["aria-describedby"],"aria-busy":j||void 0,"data-contained":k||void 0,"data-leaving":d||void 0,onPointerDown:f=>N.current=f.target===f.currentTarget,onClick:z,children:[e.jsx("style",{href:"ui-dialog-clean",precedence:"default",children:ga}),e.jsxs("div",{ref:O,className:"ui-dlgc__panel","data-size":p,"data-alert":w||void 0,tabIndex:-1,style:s,children:[e.jsxs("div",{className:"ui-dlgc__head",children:[e.jsxs("div",{className:"ui-dlgc__heading",children:[e.jsx("h2",{className:"ui-dlgc__title",id:W,children:l}),Ae(c)&&e.jsx("p",{className:"ui-dlgc__desc",id:$,children:c})]}),n&&e.jsx("button",{type:"button",className:"ui-dlgc__close","aria-label":n.label,title:n.label,onClick:n.onClick,children:e.jsx("svg",{viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",focusable:"false",children:e.jsx("path",{d:"M18 6L6.00081 17.9992M17.9992 18L6 6.00085",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round"})})})]}),Ae(v)&&e.jsx("div",{className:"ui-dlgc__body",children:v}),Ae(b)&&e.jsx("div",{className:"ui-dlgc__foot",children:b})]})]})}function mi(i,a,l){const[c,p]=t.useState(a??!1),_=t.useRef(null),x=i!==void 0,k=x?i:c;return[k,r=>{r!==k&&(x||p(r),l?.(r))},_]}function hi(i,a,l,c){return t.isValidElement(i)?t.cloneElement(i,{"aria-haspopup":"dialog","aria-expanded":a,onClick:p=>{i.props.onClick?.(p),!p.defaultPrevented&&(c.current=p.currentTarget,l(!0))}}):null}const Ae=i=>i!=null&&typeof i!="boolean"&&i!=="",gi=()=>typeof window<"u"&&window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,pa="input, textarea, select, button, [href], [tabindex], [contenteditable='true']",xi=i=>i?[...i.querySelectorAll(pa)].filter(a=>a.tabIndex>=0&&!a.disabled&&a.getClientRects().length>0):[],Ye=i=>xi(i)[0]??null;function fa(i,a){const l=xi(a);if(!l.length)return i.preventDefault();const c=l[0],p=l[l.length-1],_=document.activeElement,x=!_||!l.includes(_);i.shiftKey&&(_===c||x)?(i.preventDefault(),p.focus()):!i.shiftKey&&(_===p||x)&&(i.preventDefault(),c.focus())}let Ue=0,_e=null;function ma(){if(Ue++>0)return;const i=document.documentElement,a=window.innerWidth-i.clientWidth;_e={overflow:i.style.overflow,gutter:i.style.scrollbarGutter},i.style.overflow="hidden",a>0&&(i.style.scrollbarGutter="stable")}function ha(){if(--Ue>0||!_e)return;Ue=0;const i=document.documentElement;i.style.overflow=_e.overflow,i.style.scrollbarGutter=_e.gutter,_e=null}const ga=`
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
.ui-dlgc[data-leaving] { pointer-events: none; animation: ui-dlgc-scrim-out ${Ke}ms ease both; }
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
  .ui-dlgc[data-leaving] .ui-dlgc__panel { animation: ui-dlgc-sheet-out ${Ke}ms cubic-bezier(0.4, 0, 1, 1) both; }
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
`;Q("e",Object.freeze(Object.defineProperty({__proto__:null,AlertDialog:ua,Dialog:ca},Symbol.toStringTag,{value:"Module"})));function xa({open:i,defaultOpen:a,onOpenChange:l,trigger:c,title:p,description:_,size:x="md",width:k,initialFocus:y,contained:r,children:w,footer:j,closeOnBackdrop:n=!0,closeButton:b=!0,closeLabel:v="Close",...C}){const[L,M,R]=vi(i,a,l);return e.jsxs(e.Fragment,{children:[_i(c,L,M,R),e.jsx(bi,{...C,open:L,onDismiss:()=>M(!1),title:p,description:_,size:x,width:k,initialFocus:y,contained:r,closeOnBackdrop:n,opener:R,close:b?{label:v,onClick:()=>M(!1)}:void 0,footer:j,children:w})]})}function ba({open:i,defaultOpen:a,onOpenChange:l,trigger:c,title:p,description:_,size:x="sm",width:k,initialFocus:y,contained:r,children:w,confirmLabel:j="Confirm",cancelLabel:n="Cancel",onConfirm:b,onCancel:v,danger:C,...L}){const[M,R,W]=vi(i,a,l),[$,A]=t.useState(!1),O=t.useRef(null),D=()=>{$||(v?.(),R(!1))},E=async()=>{if($)return;const P=b?.();if(!P||typeof P.then!="function")return R(!1);A(!0);try{await P,R(!1)}catch{}finally{A(!1)}};return e.jsxs(e.Fragment,{children:[_i(c,M,R,W),e.jsx(bi,{...L,alert:!0,open:M,onDismiss:D,title:p,description:_,size:x,width:k,initialFocus:y??O,contained:r,closeOnBackdrop:!1,busy:$,opener:W,footer:e.jsxs(e.Fragment,{children:[e.jsx("button",{ref:O,type:"button",className:"ui-dlg__btn",disabled:$,onClick:D,children:n}),e.jsxs("button",{type:"button",className:"ui-dlg__btn","data-tone":C?"danger":"primary","data-busy":$||void 0,"aria-disabled":$||void 0,onClick:E,children:[e.jsx("span",{className:"ui-dlg__btn-label",children:j}),$&&e.jsx("span",{className:"ui-dlg__spin","aria-hidden":"true"})]})]}),children:w})]})}const Ve=200;function bi({open:i,onDismiss:a,title:l,description:c,size:p="md",width:_,initialFocus:x,contained:k,closeOnBackdrop:y,opener:r,alert:w,busy:j,close:n,footer:b,children:v,className:C,style:L,...M}){const R=t.useId(),W=`${R}-title`,$=`${R}-desc`,A=t.useRef(null),O=t.useRef(null),D=t.useRef(a);D.current=a;const E=t.useRef(j);E.current=j;const P=t.useRef(i),[U,Y]=t.useState(i),[d,g]=t.useState(!1),[S,m]=t.useState(i);i!==S&&(m(i),i?(Y(!0),g(!1)):U&&g(!0)),t.useEffect(()=>{if(!d)return;const f=window.setTimeout(()=>{Y(!1),g(!1)},wi()?0:Ve);return()=>window.clearTimeout(f)},[d]),t.useLayoutEffect(()=>{const f=A.current;if(!U||!f)return;const K=r.current??document.activeElement;r.current=null;const h=!k;f.open||(h?f.showModal():f.show()),h&&wa(),(h||!P.current)&&(x?.current??f.querySelector("[data-autofocus]")??Ge(f.querySelector(".ui-dlg__body"))??Ge(f.querySelector(".ui-dlg__foot"))??Ge(f)??O.current)?.focus({preventScroll:!0}),P.current=!1;const I=T=>{T.preventDefault(),E.current||D.current()},F=()=>{if(!f.open){if(!E.current)return D.current();h?f.showModal():f.show()}},V=T=>{T.key==="Escape"&&(T.stopPropagation(),!h&&!T.defaultPrevented&&I(T)),T.key==="Tab"&&!h&&_a(T,f)};return f.addEventListener("cancel",I),f.addEventListener("close",F),f.addEventListener("keydown",V),()=>{f.removeEventListener("cancel",I),f.removeEventListener("close",F),f.removeEventListener("keydown",V);const T=f.contains(document.activeElement);f.open&&f.close(),h&&ka();const X=document.activeElement;K?.isConnected&&(T||!X||X===document.body)&&K.focus({preventScroll:!0})}},[U]);const N=t.useRef(!1),z=f=>{const K=N.current&&f.target===f.currentTarget;if(N.current=!1,!(!K||d)){if(y&&!j)return D.current();wi()||O.current?.animate([{transform:"scale(1)"},{transform:"scale(1.012)"},{transform:"scale(1)"}],{duration:240,easing:"ease-out"})}};if(!U)return null;const s=_!=null?{"--ui-dlg-w":typeof _=="number"?`${_}px`:_}:void 0;return e.jsxs("dialog",{...M,ref:A,className:["ui-dlg",C].filter(Boolean).join(" "),style:L,role:w?"alertdialog":M.role,"aria-modal":k?!0:void 0,"aria-labelledby":W,"aria-describedby":Fe(c)?$:M["aria-describedby"],"aria-busy":j||void 0,"data-contained":k||void 0,"data-leaving":d||void 0,onPointerDown:f=>N.current=f.target===f.currentTarget,onClick:z,children:[e.jsx("style",{href:"ui-dialog",precedence:"default",children:ya}),e.jsxs("div",{ref:O,className:"ui-dlg__panel","data-size":p,"data-alert":w||void 0,tabIndex:-1,style:s,children:[e.jsxs("div",{className:"ui-dlg__card",children:[e.jsxs("div",{className:"ui-dlg__head",children:[e.jsxs("div",{className:"ui-dlg__heading",children:[e.jsx("h2",{className:"ui-dlg__title",id:W,children:l}),Fe(c)&&e.jsx("p",{className:"ui-dlg__desc",id:$,children:c})]}),n&&e.jsx("button",{type:"button",className:"ui-dlg__close","aria-label":n.label,title:n.label,onClick:n.onClick,children:e.jsx("svg",{viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",focusable:"false",children:e.jsx("path",{d:"M18 6L6.00081 17.9992M17.9992 18L6 6.00085",stroke:"currentColor",strokeWidth:"1.75",strokeLinecap:"round",strokeLinejoin:"round"})})})]}),Fe(v)&&e.jsx("div",{className:"ui-dlg__body",children:v})]}),Fe(b)&&e.jsx("div",{className:"ui-dlg__foot",children:b})]})]})}function vi(i,a,l){const[c,p]=t.useState(a??!1),_=t.useRef(null),x=i!==void 0,k=x?i:c;return[k,r=>{r!==k&&(x||p(r),l?.(r))},_]}function _i(i,a,l,c){return t.isValidElement(i)?t.cloneElement(i,{"aria-haspopup":"dialog","aria-expanded":a,onClick:p=>{i.props.onClick?.(p),!p.defaultPrevented&&(c.current=p.currentTarget,l(!0))}}):null}const Fe=i=>i!=null&&typeof i!="boolean"&&i!=="",wi=()=>typeof window<"u"&&window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,va="input, textarea, select, button, [href], [tabindex], [contenteditable='true']",ki=i=>i?[...i.querySelectorAll(va)].filter(a=>a.tabIndex>=0&&!a.disabled&&a.getClientRects().length>0):[],Ge=i=>ki(i)[0]??null;function _a(i,a){const l=ki(a);if(!l.length)return i.preventDefault();const c=l[0],p=l[l.length-1],_=document.activeElement,x=!_||!l.includes(_);i.shiftKey&&(_===c||x)?(i.preventDefault(),p.focus()):!i.shiftKey&&(_===p||x)&&(i.preventDefault(),c.focus())}let Ze=0,we=null;function wa(){if(Ze++>0)return;const i=document.documentElement,a=window.innerWidth-i.clientWidth;we={overflow:i.style.overflow,gutter:i.style.scrollbarGutter},i.style.overflow="hidden",a>0&&(i.style.scrollbarGutter="stable")}function ka(){if(--Ze>0||!we)return;Ze=0;const i=document.documentElement;i.style.overflow=we.overflow,i.style.scrollbarGutter=we.gutter,we=null}const ya=`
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
.ui-dlg[data-leaving] { pointer-events: none; animation: ui-dlg-scrim-out ${Ve}ms ease both; }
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
  .ui-dlg[data-leaving] .ui-dlg__panel { animation: ui-dlg-sheet-out ${Ve}ms cubic-bezier(0.4, 0, 1, 1) both; }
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
`;Q("f",Object.freeze(Object.defineProperty({__proto__:null,AlertDialog:ba,Dialog:xa},Symbol.toStringTag,{value:"Module"})));function ja({trigger:i,items:a,align:l="start",side:c="bottom",title:p,header:_,open:x,defaultOpen:k=!1,onOpenChange:y,menuClassName:r,width:w,empty:j="Nothing here yet",className:n,"aria-label":b}){const v=t.useId(),C=`${v}-trigger`,L=`${v}-menu`,M=`${v}-title`,[R,W]=t.useState(k),$=x??R,A=t.useRef(null),O=t.useRef(null),D=t.useRef("first"),E=t.useRef(!$);$||(E.current=!0);const P=t.useRef(C),U=Array.isArray(a)?a.filter(Boolean):[],Y=s=>{s!==$&&(x===void 0&&W(s),y?.(s))},d=()=>$a(A.current,O.current),g=s=>{s==="now"&&d()?.focus({preventScroll:!0}),Y(!1),s===!0&&Sa(d())},S=s=>{D.current=s?.detail?"menu":"first",Y(!$)};t.useEffect(()=>{const s=d();s&&(s.id||(s.id=C),s.hasAttribute("aria-haspopup")||s.setAttribute("aria-haspopup","menu"),P.current=s.id)},[]),t.useLayoutEffect(()=>{const s=O.current;if(!$||!s)return;ji(s);const f=()=>A.current&&$i(s,A.current.getBoundingClientRect(),c,l,6);f(),window.addEventListener("resize",f),window.addEventListener("scroll",f,!0);const K=typeof ResizeObserver>"u"?null:new ResizeObserver(f);return K?.observe(s),()=>{window.removeEventListener("resize",f),window.removeEventListener("scroll",f,!0),K?.disconnect(),Ni(s)}},[$,c,l]),t.useEffect(()=>{if(!$)return;const s=O.current?.querySelector(":scope > .ui-dmc__list"),f=D.current;if(!s||!E.current)return;if(f==="menu")return s.focus({preventScroll:!0});const K=ke(s),h=K.find(I=>I.getAttribute("aria-checked")==="true");xe((f==="last"?K[K.length-1]:h??K[0])??s)},[$]),t.useEffect(()=>{if(!$)return;const s=f=>{A.current?.contains(f.target)||g(!1)};return document.addEventListener("pointerdown",s,!0),()=>document.removeEventListener("pointerdown",s,!0)});const m=s=>{$||s.key!=="ArrowDown"&&s.key!=="ArrowUp"||O.current?.contains(s.target)||(s.preventDefault(),D.current=s.key==="ArrowUp"?"last":"first",Y(!0))},N=s=>{const f=s.relatedTarget;$&&f&&!A.current?.contains(f)&&g(!1)},z={id:C,"aria-haspopup":"menu","aria-expanded":$,"aria-controls":$?L:void 0,onClick:S};return e.jsxs("span",{ref:A,className:["ui-dmc",n].filter(Boolean).join(" "),onKeyDown:m,onBlur:N,children:[e.jsx("style",{href:"ui-dropdown-menu-clean",precedence:"default",children:Ta}),i({open:$,toggle:S,triggerProps:z}),$&&e.jsxs("div",{ref:O,className:["ui-dmc__panel",r].filter(Boolean).join(" "),popover:"manual","data-side":c,"data-align":l,style:w!=null?{width:w,maxWidth:"calc(100vw - 16px)"}:void 0,children:[_,p&&e.jsx("span",{className:"ui-dmc__title",id:M,children:p}),e.jsx(yi,{id:L,items:U,empty:j,labelledBy:p?M:b?void 0:P.current,label:p?void 0:b,onPick:()=>g(!0),onClose:g})]})]})}function yi({id:i,items:a,empty:l,labelledBy:c,label:p,onPick:_,onClose:x,onBack:k}){const y=t.useId(),r=t.useRef(null),[w,j]=t.useState(null),[n,b]=t.useState(null),v=t.useRef(0),C=t.useRef(null),L=t.useRef({text:"",at:0});t.useEffect(()=>()=>window.clearTimeout(v.current),[]);const M=()=>{window.clearTimeout(v.current),C.current=null},R=(d,g,S)=>{window.clearTimeout(v.current),C.current=S,v.current=window.setTimeout(()=>{C.current=null,d()},g)},W=d=>r.current?.querySelector(`:scope > [data-index="${d}"]`)??null,$=(d,g)=>{M(),b(S=>S?.index===d?g?{index:d,focus:g}:S:{index:d,focus:g}),g&&n?.index===d&&xe(ke(document.getElementById(`${y}-sub`)?.querySelector(".ui-dmc__list")??null)[0])},A=()=>{const d=n?.index;b(null),d!=null&&xe(W(d))},O=(d,g)=>{const S=a[d];if(!(!S||S.disabled)){if(S.submenu){!g&&n?.index===d&&!n.focus?b(null):$(d,g);return}S.onSelect?.(),S.keepOpen||_()}},D=d=>{const g=Date.now();L.current.text=g-L.current.at>700?d:L.current.text+d,L.current.at=g;const S=L.current.text.toLowerCase(),m=ke(r.current),N=m.indexOf(document.activeElement),z=S.length===1?N+1:Math.max(N,0);for(let s=0;s<m.length;s++){const f=m[(z+s)%m.length];if((a[Number(f.dataset.index)]?.label??"").toLowerCase().startsWith(S))return xe(f)}},E=d=>{const g=ke(r.current),S=g.indexOf(document.activeElement),m=S>=0?Number(g[S].dataset.index):-1,N=m>=0?a[m]:void 0,z=()=>{d.preventDefault(),d.stopPropagation()},s=f=>{z(),n&&b(null),g.length&&xe(g[(f+g.length)%g.length])};switch(d.key){case"ArrowDown":return s(S+1);case"ArrowUp":return s(S<0?-1:S-1);case"Home":case"PageUp":return s(0);case"End":case"PageDown":return s(-1);case"ArrowRight":N?.submenu&&(z(),$(m,!0));return;case"ArrowLeft":k&&(z(),k());return;case"Escape":return z(),k?k():x("now");case"Enter":case" ":return z(),d.key===" "&&Date.now()-L.current.at<700?D(" "):O(m,!0);case"Tab":return x("now");default:d.key.length===1&&!d.metaKey&&!d.ctrlKey&&!d.altKey&&(z(),D(d.key))}},P=d=>{const g=d.target;if(g===r.current||g.parentElement!==r.current)return j(null);j({top:g.offsetTop,height:g.offsetHeight,danger:g.hasAttribute("data-danger")})},U=d=>{const g=d.relatedTarget;(!g||g.parentElement!==r.current)&&j(null)},Y=n?a[n.index]?.submenu:void 0;return e.jsxs(e.Fragment,{children:[e.jsxs("div",{ref:r,id:i,className:"ui-dmc__list",role:"menu","aria-orientation":"vertical","aria-labelledby":c,"aria-label":p,tabIndex:-1,onKeyDown:E,onFocus:P,onBlur:U,onPointerLeave:()=>{M(),r.current?.contains(document.activeElement)&&document.activeElement!==r.current&&r.current?.focus({preventScroll:!0})},children:[w&&e.jsx("span",{className:"ui-dmc__glow","aria-hidden":"true","data-danger":w.danger||void 0,style:{transform:`translateY(${w.top}px)`,height:w.height}}),a.length===0&&e.jsx("span",{className:"ui-dmc__empty",children:l}),a.map((d,g)=>{const S=d.checked!==void 0&&!d.submenu,m=S?d.type==="checkbox"?"menuitemcheckbox":"menuitemradio":"menuitem",N=n?.index===g;return e.jsxs(t.Fragment,{children:[d.divider&&g>0&&e.jsx("span",{className:"ui-dmc__sep",role:"separator"}),e.jsxs("div",{className:"ui-dmc__item",role:m,tabIndex:-1,"data-index":g,"aria-checked":S?!!d.checked:void 0,"aria-disabled":d.disabled||void 0,"aria-haspopup":d.submenu?"menu":void 0,"aria-expanded":d.submenu?N:void 0,"aria-controls":d.submenu&&N?`${y}-sub-list`:void 0,"data-danger":d.danger||void 0,"data-rich":d.description?"":void 0,"data-open":N||void 0,onPointerDown:z=>z.preventDefault(),onPointerMove:z=>{const s=z.currentTarget;if(d.disabled){document.activeElement!==r.current&&r.current?.focus({preventScroll:!0});return}document.activeElement!==s&&s.focus({preventScroll:!0}),d.submenu?N?M():C.current!==g&&R(()=>$(g,!1),90,g):n?C.current!==-1&&R(()=>b(null),220,-1):M()},onClick:z=>O(g,z.detail===0),children:[(d.logo||d.icon)&&e.jsx("span",{className:"ui-dmc__icon","data-logo":d.logo?"":void 0,"aria-hidden":"true",children:d.logo??e.jsx(za,{icon:d.icon})}),e.jsxs("span",{className:"ui-dmc__label",children:[e.jsx("span",{className:"ui-dmc__text",title:d.label,children:d.label}),d.description&&e.jsx("span",{className:"ui-dmc__desc",title:d.description,children:d.description})]}),d.shortcut&&e.jsx("kbd",{className:"ui-dmc__kbd",children:d.shortcut}),d.submenu&&e.jsx("span",{className:"ui-dmc__more","aria-hidden":"true",children:e.jsx(Ea,{})}),S&&e.jsx("span",{className:"ui-dmc__check","aria-hidden":"true",children:d.checked&&e.jsx(Ma,{})})]})]},`${g}-${d.label}`)})]}),n&&Y&&e.jsx(Na,{id:`${y}-sub`,listId:`${y}-sub-list`,row:()=>W(n.index),items:Y,focus:n.focus,label:a[n.index]?.label,onEnter:()=>M(),onBack:A,onPick:_,onClose:x})]})}function Na({id:i,listId:a,row:l,items:c,focus:p,label:_,onEnter:x,onBack:k,onPick:y,onClose:r}){const w=t.useRef(null);return t.useLayoutEffect(()=>{const j=w.current;if(!j)return;ji(j);const n=()=>{const b=l()?.getBoundingClientRect();b&&$i(j,new DOMRect(b.left-4,b.top-4,b.width+8,b.height+8),"right","start",4)};return n(),window.addEventListener("resize",n),window.addEventListener("scroll",n,!0),()=>{window.removeEventListener("resize",n),window.removeEventListener("scroll",n,!0),Ni(j)}},[]),t.useEffect(()=>{p&&xe(ke(w.current?.querySelector(".ui-dmc__list")??null)[0])},[p]),e.jsx("div",{ref:w,id:i,className:"ui-dmc__panel","data-sub":"",popover:"manual",onPointerEnter:x,children:e.jsx(yi,{id:a,items:c,label:_,onPick:y,onClose:r,onBack:k})})}const ke=i=>i?[...i.querySelectorAll(':scope > [role^="menuitem"]:not([aria-disabled="true"])')]:[];function xe(i){i&&(i.focus({preventScroll:!0}),i.scrollIntoView?.({block:"nearest"}))}function $a(i,a){if(!i)return null;const l=i.querySelectorAll("button, [href], input, [tabindex]");for(const c of l)if(!a?.contains(c))return c;return null}const Sa=i=>window.setTimeout(()=>{const a=document.activeElement;i?.isConnected&&(!a||a===document.body)&&i.focus({preventScroll:!0})});function ji(i){"showPopover"in i&&!i.matches(":popover-open")&&i.showPopover()}function Ni(i){"hidePopover"in i&&i.isConnected&&i.matches(":popover-open")&&i.hidePopover()}function $i(i,a,l,c,p){i.style.setProperty("--ui-dmc-trigger-w",`${Math.round(a.width)}px`);const x=document.documentElement.clientWidth||window.innerWidth,k=window.innerHeight;i.style.maxHeight="";const y=i.offsetWidth,r=i.offsetHeight,w={bottom:k-a.bottom-p-8,top:a.top-p-8,right:x-a.right-p-8,left:a.left-p-8},j={top:"bottom",bottom:"top",left:"right",right:"left"};let n=l,b=c,v,C;const L=n==="top"||n==="bottom";if(w[n]<(L?r:y)&&w[j[n]]>w[n]&&(n=j[n]),!L&&w[n]<y)n="bottom",v=a.bottom-2,C=Math.min(Math.max(8,a.left+16),x-8-y),i.style.maxHeight=`${Math.max(120,k-v-8)}px`;else if(n==="top"||n==="bottom"){const M=Math.min(r,Math.max(120,w[n]));v=n==="bottom"?a.bottom+p:a.top-p-M,C=b==="start"?a.left:a.right-y,b==="start"&&C+y>x-8&&a.right-y>=8?(b="end",C=a.right-y):b==="end"&&C<8&&a.left+y<=x-8&&(b="start",C=a.left),C=Math.min(Math.max(8,C),x-8-y),r>M&&(i.style.maxHeight=`${M}px`)}else C=n==="right"?a.right+p:a.left-p-y,v=b==="start"?a.top:a.bottom-r,v+r>k-8&&(v=Math.max(8,k-8-r)),v<8&&(v=8),r>k-16&&(i.style.maxHeight=`${k-16}px`);i.style.top=`${Math.round(v)}px`,i.style.left=`${Math.round(C)}px`,i.dataset.side=n,i.dataset.align=b}const Ca=i=>Array.isArray(i)&&i.length>0&&i.every(a=>Array.isArray(a)&&typeof a[0]=="string");function za({icon:i}){return Ca(i)?e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:i.map(([a,{key:l,...c}],p)=>t.createElement(a,{...c,key:String(l??p)}))}):e.jsx(e.Fragment,{children:i})}function Ea(){return e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:e.jsx("path",{d:"M9 6s6 4.42 6 6-6 6-6 6"})})}function Ma(){return e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:e.jsx("path",{className:"ui-dmc__tick",d:"M5 14 8.5 17.5 19 6.5",pathLength:1})})}const Ta=`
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
`;Q("g",Object.freeze(Object.defineProperty({__proto__:null,DropdownMenu:ja},Symbol.toStringTag,{value:"Module"})));function Da({trigger:i,items:a,align:l="start",side:c="bottom",title:p,header:_,open:x,defaultOpen:k=!1,onOpenChange:y,menuClassName:r,width:w,empty:j="Nothing here yet",className:n,"aria-label":b}){const v=t.useId(),C=`${v}-trigger`,L=`${v}-menu`,M=`${v}-title`,[R,W]=t.useState(k),$=x??R,A=t.useRef(null),O=t.useRef(null),D=t.useRef("first"),E=t.useRef(!$);$||(E.current=!0);const P=t.useRef(C),U=Array.isArray(a)?a.filter(Boolean):[],Y=s=>{s!==$&&(x===void 0&&W(s),y?.(s))},d=()=>La(A.current,O.current),g=s=>{s==="now"&&d()?.focus({preventScroll:!0}),Y(!1),s===!0&&Ra(d())},S=s=>{D.current=s?.detail?"menu":"first",Y(!$)};t.useEffect(()=>{const s=d();s&&(s.id||(s.id=C),s.hasAttribute("aria-haspopup")||s.setAttribute("aria-haspopup","menu"),P.current=s.id)},[]),t.useLayoutEffect(()=>{const s=O.current;if(!$||!s)return;Ci(s);const f=()=>A.current&&Ei(s,A.current.getBoundingClientRect(),c,l,6);f(),window.addEventListener("resize",f),window.addEventListener("scroll",f,!0);const K=typeof ResizeObserver>"u"?null:new ResizeObserver(f);return K?.observe(s),()=>{window.removeEventListener("resize",f),window.removeEventListener("scroll",f,!0),K?.disconnect(),zi(s)}},[$,c,l]),t.useEffect(()=>{if(!$)return;const s=O.current?.querySelector(":scope > .ui-dm__list"),f=D.current;if(!s||!E.current)return;if(f==="menu")return s.focus({preventScroll:!0});const K=ye(s),h=K.find(I=>I.getAttribute("aria-checked")==="true");be((f==="last"?K[K.length-1]:h??K[0])??s)},[$]),t.useEffect(()=>{if(!$)return;const s=f=>{A.current?.contains(f.target)||g(!1)};return document.addEventListener("pointerdown",s,!0),()=>document.removeEventListener("pointerdown",s,!0)});const m=s=>{$||s.key!=="ArrowDown"&&s.key!=="ArrowUp"||O.current?.contains(s.target)||(s.preventDefault(),D.current=s.key==="ArrowUp"?"last":"first",Y(!0))},N=s=>{const f=s.relatedTarget;$&&f&&!A.current?.contains(f)&&g(!1)},z={id:C,"aria-haspopup":"menu","aria-expanded":$,"aria-controls":$?L:void 0,onClick:S};return e.jsxs("span",{ref:A,className:["ui-dm",n].filter(Boolean).join(" "),onKeyDown:m,onBlur:N,children:[e.jsx("style",{href:"ui-dropdown-menu",precedence:"default",children:Pa}),i({open:$,toggle:S,triggerProps:z}),$&&e.jsxs("div",{ref:O,className:["ui-dm__panel",r].filter(Boolean).join(" "),popover:"manual","data-side":c,"data-align":l,style:w!=null?{width:w,maxWidth:"calc(100vw - 16px)"}:void 0,children:[_,p&&e.jsx("span",{className:"ui-dm__title",id:M,children:p}),e.jsx(Si,{id:L,items:U,empty:j,labelledBy:p?M:b?void 0:P.current,label:p?void 0:b,onPick:()=>g(!0),onClose:g})]})]})}function Si({id:i,items:a,empty:l,labelledBy:c,label:p,onPick:_,onClose:x,onBack:k}){const y=t.useId(),r=t.useRef(null),[w,j]=t.useState(null),[n,b]=t.useState(null),v=t.useRef(0),C=t.useRef(null),L=t.useRef({text:"",at:0});t.useEffect(()=>()=>window.clearTimeout(v.current),[]);const M=()=>{window.clearTimeout(v.current),C.current=null},R=(d,g,S)=>{window.clearTimeout(v.current),C.current=S,v.current=window.setTimeout(()=>{C.current=null,d()},g)},W=d=>r.current?.querySelector(`:scope > [data-index="${d}"]`)??null,$=(d,g)=>{M(),b(S=>S?.index===d?g?{index:d,focus:g}:S:{index:d,focus:g}),g&&n?.index===d&&be(ye(document.getElementById(`${y}-sub`)?.querySelector(".ui-dm__list")??null)[0])},A=()=>{const d=n?.index;b(null),d!=null&&be(W(d))},O=(d,g)=>{const S=a[d];if(!(!S||S.disabled)){if(S.submenu){!g&&n?.index===d&&!n.focus?b(null):$(d,g);return}S.onSelect?.(),S.keepOpen||_()}},D=d=>{const g=Date.now();L.current.text=g-L.current.at>700?d:L.current.text+d,L.current.at=g;const S=L.current.text.toLowerCase(),m=ye(r.current),N=m.indexOf(document.activeElement),z=S.length===1?N+1:Math.max(N,0);for(let s=0;s<m.length;s++){const f=m[(z+s)%m.length];if((a[Number(f.dataset.index)]?.label??"").toLowerCase().startsWith(S))return be(f)}},E=d=>{const g=ye(r.current),S=g.indexOf(document.activeElement),m=S>=0?Number(g[S].dataset.index):-1,N=m>=0?a[m]:void 0,z=()=>{d.preventDefault(),d.stopPropagation()},s=f=>{z(),n&&b(null),g.length&&be(g[(f+g.length)%g.length])};switch(d.key){case"ArrowDown":return s(S+1);case"ArrowUp":return s(S<0?-1:S-1);case"Home":case"PageUp":return s(0);case"End":case"PageDown":return s(-1);case"ArrowRight":N?.submenu&&(z(),$(m,!0));return;case"ArrowLeft":k&&(z(),k());return;case"Escape":return z(),k?k():x("now");case"Enter":case" ":return z(),d.key===" "&&Date.now()-L.current.at<700?D(" "):O(m,!0);case"Tab":return x("now");default:d.key.length===1&&!d.metaKey&&!d.ctrlKey&&!d.altKey&&(z(),D(d.key))}},P=d=>{const g=d.target;if(g===r.current||g.parentElement!==r.current)return j(null);j({top:g.offsetTop,height:g.offsetHeight,danger:g.hasAttribute("data-danger")})},U=d=>{const g=d.relatedTarget;(!g||g.parentElement!==r.current)&&j(null)},Y=n?a[n.index]?.submenu:void 0;return e.jsxs(e.Fragment,{children:[e.jsxs("div",{ref:r,id:i,className:"ui-dm__list",role:"menu","aria-orientation":"vertical","aria-labelledby":c,"aria-label":p,tabIndex:-1,onKeyDown:E,onFocus:P,onBlur:U,onPointerLeave:()=>{M(),r.current?.contains(document.activeElement)&&document.activeElement!==r.current&&r.current?.focus({preventScroll:!0})},children:[w&&e.jsx("span",{className:"ui-dm__glow","aria-hidden":"true","data-danger":w.danger||void 0,style:{transform:`translateY(${w.top}px)`,height:w.height}}),a.length===0&&e.jsx("span",{className:"ui-dm__empty",children:l}),a.map((d,g)=>{const S=d.checked!==void 0&&!d.submenu,m=S?d.type==="checkbox"?"menuitemcheckbox":"menuitemradio":"menuitem",N=n?.index===g;return e.jsxs(t.Fragment,{children:[d.divider&&g>0&&e.jsx("span",{className:"ui-dm__sep",role:"separator"}),e.jsxs("div",{className:"ui-dm__item",role:m,tabIndex:-1,"data-index":g,"aria-checked":S?!!d.checked:void 0,"aria-disabled":d.disabled||void 0,"aria-haspopup":d.submenu?"menu":void 0,"aria-expanded":d.submenu?N:void 0,"aria-controls":d.submenu&&N?`${y}-sub-list`:void 0,"data-danger":d.danger||void 0,"data-rich":d.description?"":void 0,"data-open":N||void 0,onPointerDown:z=>z.preventDefault(),onPointerMove:z=>{const s=z.currentTarget;if(d.disabled){document.activeElement!==r.current&&r.current?.focus({preventScroll:!0});return}document.activeElement!==s&&s.focus({preventScroll:!0}),d.submenu?N?M():C.current!==g&&R(()=>$(g,!1),90,g):n?C.current!==-1&&R(()=>b(null),220,-1):M()},onClick:z=>O(g,z.detail===0),children:[(d.logo||d.icon)&&e.jsx("span",{className:"ui-dm__icon","data-logo":d.logo?"":void 0,"aria-hidden":"true",children:d.logo??e.jsx(Fa,{icon:d.icon})}),e.jsxs("span",{className:"ui-dm__label",children:[e.jsx("span",{className:"ui-dm__text",title:d.label,children:d.label}),d.description&&e.jsx("span",{className:"ui-dm__desc",title:d.description,children:d.description})]}),d.shortcut&&e.jsx("kbd",{className:"ui-dm__kbd",children:d.shortcut}),d.submenu&&e.jsx("span",{className:"ui-dm__more","aria-hidden":"true",children:e.jsx(Oa,{})}),S&&e.jsx("span",{className:"ui-dm__check","aria-hidden":"true",children:d.checked&&e.jsx(Ba,{})})]})]},`${g}-${d.label}`)})]}),n&&Y&&e.jsx(Ia,{id:`${y}-sub`,listId:`${y}-sub-list`,row:()=>W(n.index),items:Y,focus:n.focus,label:a[n.index]?.label,onEnter:()=>M(),onBack:A,onPick:_,onClose:x})]})}function Ia({id:i,listId:a,row:l,items:c,focus:p,label:_,onEnter:x,onBack:k,onPick:y,onClose:r}){const w=t.useRef(null);return t.useLayoutEffect(()=>{const j=w.current;if(!j)return;Ci(j);const n=()=>{const b=l()?.getBoundingClientRect();b&&Ei(j,new DOMRect(b.left-4,b.top-4,b.width+8,b.height+8),"right","start",4)};return n(),window.addEventListener("resize",n),window.addEventListener("scroll",n,!0),()=>{window.removeEventListener("resize",n),window.removeEventListener("scroll",n,!0),zi(j)}},[]),t.useEffect(()=>{p&&be(ye(w.current?.querySelector(".ui-dm__list")??null)[0])},[p]),e.jsx("div",{ref:w,id:i,className:"ui-dm__panel","data-sub":"",popover:"manual",onPointerEnter:x,children:e.jsx(Si,{id:a,items:c,label:_,onPick:y,onClose:r,onBack:k})})}const ye=i=>i?[...i.querySelectorAll(':scope > [role^="menuitem"]:not([aria-disabled="true"])')]:[];function be(i){i&&(i.focus({preventScroll:!0}),i.scrollIntoView?.({block:"nearest"}))}function La(i,a){if(!i)return null;const l=i.querySelectorAll("button, [href], input, [tabindex]");for(const c of l)if(!a?.contains(c))return c;return null}const Ra=i=>window.setTimeout(()=>{const a=document.activeElement;i?.isConnected&&(!a||a===document.body)&&i.focus({preventScroll:!0})});function Ci(i){"showPopover"in i&&!i.matches(":popover-open")&&i.showPopover()}function zi(i){"hidePopover"in i&&i.isConnected&&i.matches(":popover-open")&&i.hidePopover()}function Ei(i,a,l,c,p){i.style.setProperty("--ui-dm-trigger-w",`${Math.round(a.width)}px`);const x=document.documentElement.clientWidth||window.innerWidth,k=window.innerHeight;i.style.maxHeight="";const y=i.offsetWidth,r=i.offsetHeight,w={bottom:k-a.bottom-p-8,top:a.top-p-8,right:x-a.right-p-8,left:a.left-p-8},j={top:"bottom",bottom:"top",left:"right",right:"left"};let n=l,b=c,v,C;const L=n==="top"||n==="bottom";if(w[n]<(L?r:y)&&w[j[n]]>w[n]&&(n=j[n]),!L&&w[n]<y)n="bottom",v=a.bottom-2,C=Math.min(Math.max(8,a.left+16),x-8-y),i.style.maxHeight=`${Math.max(120,k-v-8)}px`;else if(n==="top"||n==="bottom"){const M=Math.min(r,Math.max(120,w[n]));v=n==="bottom"?a.bottom+p:a.top-p-M,C=b==="start"?a.left:a.right-y,b==="start"&&C+y>x-8&&a.right-y>=8?(b="end",C=a.right-y):b==="end"&&C<8&&a.left+y<=x-8&&(b="start",C=a.left),C=Math.min(Math.max(8,C),x-8-y),r>M&&(i.style.maxHeight=`${M}px`)}else C=n==="right"?a.right+p:a.left-p-y,v=b==="start"?a.top:a.bottom-r,v+r>k-8&&(v=Math.max(8,k-8-r)),v<8&&(v=8),r>k-16&&(i.style.maxHeight=`${k-16}px`);i.style.top=`${Math.round(v)}px`,i.style.left=`${Math.round(C)}px`,i.dataset.side=n,i.dataset.align=b}const Aa=i=>Array.isArray(i)&&i.length>0&&i.every(a=>Array.isArray(a)&&typeof a[0]=="string");function Fa({icon:i}){return Aa(i)?e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:i.map(([a,{key:l,...c}],p)=>t.createElement(a,{...c,key:String(l??p)}))}):e.jsx(e.Fragment,{children:i})}function Oa(){return e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:e.jsx("path",{d:"M9 6s6 4.42 6 6-6 6-6 6"})})}function Ba(){return e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:e.jsx("path",{className:"ui-dm__tick",d:"M5 14 8.5 17.5 19 6.5",pathLength:1})})}const Pa=`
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
`;Q("h",Object.freeze(Object.defineProperty({__proto__:null,DropdownMenu:Da},Symbol.toStringTag,{value:"Module"})));const Ha=[{name:"Jonas Weber",email:"jonas@northwind.io"},{name:"Lena Hart",email:"lena@northwind.io"},{name:"Finance team",email:"billing@northwind.io"}],je=i=>i.name.trim().split(/\s+/)[0]??"",qa=i=>i.trim().split(/\s+/).map(a=>a.match(/[\p{L}\p{N}]/u)?.[0]??"").join("").slice(0,2).toUpperCase(),Mi=i=>i.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),Wa={name:"",email:""},Ka=[{id:"friendly",label:"Friendly",body:i=>`Hi ${je(i)}, a heads-up that your Growth plan renews on October 9 for $8,900 a year. If you'd like to add seats or switch to monthly billing, you can review the quote here:`},{id:"short",label:"Short",body:i=>`Hi ${je(i)}, your Growth plan renews on October 9 ($8,900/year). Quote for changes:`},{id:"formal",label:"Formal",body:i=>`Dear ${i.name}, this is a reminder that your Growth subscription is scheduled to renew on October 9 at $8,900 per year. Should you wish to adjust seats or billing, please review the attached quote:`}];function Ya({reference:i="SUB-1182",account:a="Northwind Logistics",amount:l="$8,900",status:c="Renews in 5 days",agent:p="Renewal agent",contacts:_=Ha,attachment:x="Renewal-quote.pdf",tones:k=Ka,link:y={label:"Review quote",href:"#"},onSend:r,onDiscard:w,className:j}){const[n,b]=t.useState(_[0]??Wa),[v,C]=t.useState(x),[L,M]=t.useState(k[0]?.id??""),[R,W]=t.useState(null),[$,A]=t.useState(!1),[O,D]=t.useState(!1),[E,P]=t.useState("draft"),[U,Y]=t.useState(0),d=t.useRef(null),g=Ua(d),S=t.useRef(null),m=t.useRef(null),N=t.useRef([]),z=k.find(u=>u.id===L)?.body(n)??"",s=R??z;t.useEffect(()=>()=>N.current.forEach(u=>window.clearTimeout(u)),[]),t.useEffect(()=>{if(!O)return;const u=q=>{m.current?.contains(q.target)||D(!1)},G=q=>q.key==="Escape"&&D(!1);return document.addEventListener("pointerdown",u),document.addEventListener("keydown",G),()=>{document.removeEventListener("pointerdown",u),document.removeEventListener("keydown",G)}},[O]),t.useLayoutEffect(()=>{const u=S.current;u&&(u.style.height="auto",u.style.height=`${u.scrollHeight}px`)},[$,s]);const f=()=>{W(s),A(!0),requestAnimationFrame(()=>{const u=S.current;u&&(u.focus(),u.setSelectionRange(u.value.length,u.value.length))})},K=u=>{u===L&&R===null||(M(u),W(null),A(!1),Y(G=>G+1))},h=u=>{b(u),D(!1);const G=n.name.trim(),q=[G&&Mi(G),je(n)&&`\\b${Mi(je(n))}\\b`].filter(Boolean);R!==null&&q.length&&W(R.replace(new RegExp(q.join("|"),"g"),J=>J===G?u.name.trim():je(u)))},I=()=>{E!=="draft"||!n.email||(A(!1),P("sending"),N.current.push(window.setTimeout(()=>{P("sent"),r?.({to:n,body:`${s} ${y.label}: ${y.href}`,attachment:v})},900)))},F=()=>{A(!1),P("discarded"),w?.()},V=()=>P("draft"),T=E==="draft"||E==="sending",X=E==="sent"?{text:"Sent",tone:"ok"}:E==="discarded"?{text:"Discarded",tone:"muted"}:{text:"Ready for review",tone:"ok"};return e.jsxs("div",{className:["ui-edc",j].filter(Boolean).join(" "),"data-phase":E,children:[e.jsx("style",{href:"ui-email-draft-clean",precedence:"default",children:Va}),e.jsxs("div",{className:"ui-edc__record",children:[e.jsxs("div",{className:"ui-edc__ref",children:[e.jsx("span",{className:"ui-edc__id",title:i,children:i}),c&&e.jsx("span",{className:"ui-edc__status",dir:"auto",title:c,children:c}),e.jsx("span",{className:"ui-edc__amount",children:l})]}),e.jsx("span",{className:"ui-edc__account",dir:"auto",children:a})]}),e.jsx("div",{className:"ui-edc__outer",ref:g,"data-menu":O?"":void 0,children:e.jsx("div",{ref:d,children:T?e.jsxs("div",{className:"ui-edc__draft","data-sending":E==="sending"?"":void 0,children:[e.jsxs("div",{className:"ui-edc__meta",children:[e.jsxs("div",{className:"ui-edc__to",ref:m,children:[e.jsx("span",{className:"ui-edc__label",children:"To"}),n.email?e.jsxs("button",{type:"button",className:"ui-edc__recipient","aria-haspopup":"listbox","aria-expanded":O,title:`${n.name} <${n.email}>`,onClick:()=>D(u=>!u),children:[e.jsx("span",{className:"ui-edc__name",dir:"auto",children:n.name}),e.jsx("span",{className:"ui-edc__email",children:n.email}),e.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:e.jsx("path",{d:"m8 10 4 4 4-4"})})]}):e.jsx("span",{className:"ui-edc__email",children:"No recipient"}),O&&e.jsx("ul",{className:"ui-edc__menu",role:"listbox","aria-label":"Recipient",children:_.map((u,G)=>e.jsx("li",{children:e.jsxs("button",{type:"button",role:"option","aria-selected":u.email===n.email,onClick:()=>h(u),children:[e.jsx("span",{className:"ui-edc__avatar","aria-hidden":"true",children:qa(u.name)}),e.jsxs("span",{className:"ui-edc__menu-text",dir:"auto",children:[u.name,e.jsx("small",{children:u.email})]}),u.email===n.email&&e.jsx("svg",{className:"ui-edc__tick",viewBox:"0 0 24 24","aria-hidden":"true",children:e.jsx("path",{d:"m6 12.5 4 4 8-9"})})]})},`${u.email}-${G}`))})]}),v?e.jsxs("span",{className:"ui-edc__file",children:[e.jsx(Ne,{children:e.jsx("path",{d:"m15.5 7.5-6.4 6.4a1.8 1.8 0 0 0 2.5 2.5l6.7-6.7a3.5 3.5 0 0 0-5-5l-6.9 6.9a5.2 5.2 0 0 0 7.4 7.4l6-6"})}),e.jsx("span",{className:"ui-edc__file-name",title:v,children:v}),e.jsx("button",{type:"button","aria-label":`Remove ${v}`,onClick:()=>C(null),children:e.jsx(Ne,{children:e.jsx("path",{d:"M7 7l10 10M17 7 7 17"})})})]}):x&&e.jsxs("button",{type:"button",className:"ui-edc__attach",onClick:()=>C(x),children:[e.jsx(Ne,{children:e.jsx("path",{d:"M12 6v12M6 12h12"})}),e.jsxs("span",{className:"ui-edc__file-name",title:x,children:["Attach ",x]})]})]}),e.jsx("div",{className:"ui-edc__body",children:$?e.jsx("textarea",{ref:S,className:"ui-edc__edit",dir:"auto",value:R??"",onChange:u=>W(u.target.value),onKeyDown:u=>{u.key==="Enter"&&(u.metaKey||u.ctrlKey)&&(u.preventDefault(),I()),u.key==="Escape"&&A(!1)},onBlur:()=>A(!1),"aria-label":"Email text"}):e.jsxs("p",{className:"ui-edc__text",dir:"auto",onClick:f,title:"Click to edit",children:[s," ",e.jsx("a",{href:y.href,onClick:u=>u.stopPropagation(),children:y.label})]},U)}),e.jsxs("div",{className:"ui-edc__tune",children:[e.jsxs("div",{className:"ui-edc__tones",role:"group","aria-label":"Tone",children:[k.map(u=>e.jsx("button",{type:"button","aria-pressed":L===u.id&&R===null,onClick:()=>K(u.id),children:u.label},u.id)),e.jsx("button",{type:"button",className:"ui-edc__edit-btn","aria-pressed":$,"aria-label":"Edit text",onClick:f,children:e.jsx(Ne,{children:e.jsx("path",{d:"M14.5 5.5 18.5 9.5M5 19l1-4L15.5 5.5l4 4L10 19l-5 0Z"})})})]}),e.jsx("span",{className:"ui-edc__hint",children:"⌘ Enter to send"})]})]}):e.jsxs("div",{className:"ui-edc__receipt",role:"status",children:[e.jsx("span",{className:"ui-edc__receipt-icon","data-tone":E==="sent"?"ok":"muted","aria-hidden":"true",children:e.jsx(Ne,{children:E==="sent"?e.jsx("path",{d:"m6 12.5 4 4 8-9"}):e.jsx("path",{d:"M7 7l10 10M17 7 7 17"})})}),e.jsx("span",{className:"ui-edc__receipt-text",children:E==="sent"?e.jsxs(e.Fragment,{children:["Sent to ",e.jsx("b",{dir:"auto",children:n.name}),v?` with ${v}`:""]}):"Draft discarded"}),e.jsx("button",{type:"button",className:"ui-edc__undo",onClick:V,children:"Undo"})]})})}),e.jsxs("div",{className:"ui-edc__foot",children:[e.jsx("span",{className:"ui-edc__agent",title:p,children:p}),e.jsx("span",{className:"ui-edc__badge","data-tone":X.tone,children:X.text},X.text),T&&e.jsxs("div",{className:"ui-edc__buttons",children:[e.jsx("button",{type:"button",className:"ui-edc__secondary",onClick:F,disabled:E==="sending",children:"Discard"}),e.jsx("button",{type:"button",className:"ui-edc__primary",onClick:I,disabled:E==="sending"||!n.email,children:E==="sending"?e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"ui-edc__spinner","aria-hidden":"true"}),"Sending"]}):"Send email"})]})]})]})}const Ne=({children:i})=>e.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:i});function Ua(i){const a=t.useRef(null);return t.useLayoutEffect(()=>{const l=a.current,c=i.current;if(!l||!c)return;const p=()=>{l.style.height=`${c.offsetHeight}px`};p();const _=new ResizeObserver(p);_.observe(c);const x=requestAnimationFrame(()=>l.setAttribute("data-smooth",""));return()=>{_.disconnect(),cancelAnimationFrame(x)}},[i]),a}const Va=`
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
`;Q("i",Object.freeze(Object.defineProperty({__proto__:null,EmailDraft:Ya},Symbol.toStringTag,{value:"Module"})));const Ga=[{name:"Jonas Weber",email:"jonas@northwind.io"},{name:"Lena Hart",email:"lena@northwind.io"},{name:"Finance team",email:"billing@northwind.io"}],$e=i=>i.name.trim().split(/\s+/)[0]??"",Za=i=>i.trim().split(/\s+/).map(a=>a.match(/[\p{L}\p{N}]/u)?.[0]??"").join("").slice(0,2).toUpperCase(),Ti=i=>i.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),Xa={name:"",email:""},Ja=[{id:"friendly",label:"Friendly",body:i=>`Hi ${$e(i)}, a heads-up that your Growth plan renews on October 9 for $8,900 a year. If you'd like to add seats or switch to monthly billing, you can review the quote here:`},{id:"short",label:"Short",body:i=>`Hi ${$e(i)}, your Growth plan renews on October 9 ($8,900/year). Quote for changes:`},{id:"formal",label:"Formal",body:i=>`Dear ${i.name}, this is a reminder that your Growth subscription is scheduled to renew on October 9 at $8,900 per year. Should you wish to adjust seats or billing, please review the attached quote:`}];function Qa({reference:i="SUB-1182",account:a="Northwind Logistics",amount:l="$8,900",status:c="Renews in 5 days",agent:p="Renewal agent",contacts:_=Ga,attachment:x="Renewal-quote.pdf",tones:k=Ja,link:y={label:"Review quote",href:"#"},onSend:r,onDiscard:w,className:j}){const[n,b]=t.useState(_[0]??Xa),[v,C]=t.useState(x),[L,M]=t.useState(k[0]?.id??""),[R,W]=t.useState(null),[$,A]=t.useState(!1),[O,D]=t.useState(!1),[E,P]=t.useState("draft"),[U,Y]=t.useState(0),d=t.useRef(null),g=et(d),S=t.useRef(null),m=t.useRef(null),N=t.useRef([]),z=k.find(u=>u.id===L)?.body(n)??"",s=R??z;t.useEffect(()=>()=>N.current.forEach(u=>window.clearTimeout(u)),[]),t.useEffect(()=>{if(!O)return;const u=q=>{m.current?.contains(q.target)||D(!1)},G=q=>q.key==="Escape"&&D(!1);return document.addEventListener("pointerdown",u),document.addEventListener("keydown",G),()=>{document.removeEventListener("pointerdown",u),document.removeEventListener("keydown",G)}},[O]),t.useLayoutEffect(()=>{const u=S.current;u&&(u.style.height="auto",u.style.height=`${u.scrollHeight}px`)},[$,s]);const f=()=>{W(s),A(!0),requestAnimationFrame(()=>{const u=S.current;u&&(u.focus(),u.setSelectionRange(u.value.length,u.value.length))})},K=u=>{u===L&&R===null||(M(u),W(null),A(!1),Y(G=>G+1))},h=u=>{b(u),D(!1);const G=n.name.trim(),q=[G&&Ti(G),$e(n)&&`\\b${Ti($e(n))}\\b`].filter(Boolean);R!==null&&q.length&&W(R.replace(new RegExp(q.join("|"),"g"),J=>J===G?u.name.trim():$e(u)))},I=()=>{E!=="draft"||!n.email||(A(!1),P("sending"),N.current.push(window.setTimeout(()=>{P("sent"),r?.({to:n,body:`${s} ${y.label}: ${y.href}`,attachment:v})},900)))},F=()=>{A(!1),P("discarded"),w?.()},V=()=>P("draft"),T=E==="draft"||E==="sending",X=E==="sent"?{text:"Sent",tone:"ok"}:E==="discarded"?{text:"Discarded",tone:"muted"}:{text:"Ready for review",tone:"ok"};return e.jsxs("div",{className:["ui-ed",j].filter(Boolean).join(" "),children:[e.jsx("style",{href:"ui-email-draft",precedence:"default",children:it}),e.jsxs("div",{className:"ui-ed__record",children:[e.jsxs("div",{className:"ui-ed__ref",children:[e.jsx("span",{className:"ui-ed__id",title:i,children:i}),c&&e.jsx("span",{className:"ui-ed__status",dir:"auto",title:c,children:c}),e.jsx("span",{className:"ui-ed__amount",children:l})]}),e.jsx("span",{className:"ui-ed__account",dir:"auto",children:a})]}),e.jsx("div",{className:"ui-ed__outer",ref:g,children:e.jsx("div",{ref:d,children:T?e.jsxs("div",{className:"ui-ed__card","data-sending":E==="sending"?"":void 0,children:[e.jsxs("div",{className:"ui-ed__meta",children:[e.jsxs("div",{className:"ui-ed__to",ref:m,children:[e.jsx("span",{className:"ui-ed__label",children:"to"}),n.email?e.jsxs("button",{type:"button",className:"ui-ed__recipient","aria-haspopup":"listbox","aria-expanded":O,title:`${n.name} <${n.email}>`,onClick:()=>D(u=>!u),children:[e.jsx("span",{className:"ui-ed__name",dir:"auto",children:n.name})," ",e.jsxs("span",{className:"ui-ed__email",children:["(",n.email,")"]}),e.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:e.jsx("path",{d:"m7 10 5 5 5-5"})})]}):e.jsx("span",{className:"ui-ed__email",children:"No recipient"}),O&&e.jsx("ul",{className:"ui-ed__menu",role:"listbox","aria-label":"Recipient",children:_.map((u,G)=>e.jsx("li",{children:e.jsxs("button",{type:"button",role:"option","aria-selected":u.email===n.email,onClick:()=>h(u),children:[e.jsx("span",{className:"ui-ed__avatar","aria-hidden":"true",children:Za(u.name)}),e.jsxs("span",{className:"ui-ed__menu-text",dir:"auto",children:[u.name,e.jsx("small",{children:u.email})]}),u.email===n.email&&e.jsx("svg",{className:"ui-ed__tick",viewBox:"0 0 24 24","aria-hidden":"true",children:e.jsx("path",{d:"m6 12.5 4 4 8-9"})})]})},`${u.email}-${G}`))})]}),v?e.jsxs("span",{className:"ui-ed__file",children:[e.jsx(Se,{children:e.jsx("path",{d:"m15.5 7.5-6.4 6.4a1.8 1.8 0 0 0 2.5 2.5l6.7-6.7a3.5 3.5 0 0 0-5-5l-6.9 6.9a5.2 5.2 0 0 0 7.4 7.4l6-6"})}),e.jsx("span",{className:"ui-ed__file-name",title:v,children:v}),e.jsx("button",{type:"button","aria-label":`Remove ${v}`,onClick:()=>C(null),children:e.jsx(Se,{children:e.jsx("path",{d:"M7 7l10 10M17 7 7 17"})})})]}):x&&e.jsxs("button",{type:"button",className:"ui-ed__attach",onClick:()=>C(x),children:[e.jsx(Se,{children:e.jsx("path",{d:"M12 6v12M6 12h12"})}),e.jsxs("span",{className:"ui-ed__file-name",title:x,children:["Attach ",x]})]})]}),e.jsx("div",{className:"ui-ed__body",children:$?e.jsx("textarea",{ref:S,className:"ui-ed__edit",dir:"auto",value:R??"",onChange:u=>W(u.target.value),onKeyDown:u=>{u.key==="Enter"&&(u.metaKey||u.ctrlKey)&&(u.preventDefault(),I()),u.key==="Escape"&&A(!1)},onBlur:()=>A(!1),"aria-label":"Email text"}):e.jsxs("p",{className:"ui-ed__text",dir:"auto",onClick:f,title:"Click to edit",children:[s," ",e.jsx("a",{href:y.href,onClick:u=>u.stopPropagation(),children:y.label})]},U)}),e.jsxs("div",{className:"ui-ed__actions",children:[e.jsxs("div",{className:"ui-ed__tones",role:"group","aria-label":"Tone",children:[k.map(u=>e.jsx("button",{type:"button","aria-pressed":L===u.id&&R===null,onClick:()=>K(u.id),children:u.label},u.id)),e.jsx("button",{type:"button",className:"ui-ed__edit-btn","aria-pressed":$,"aria-label":"Edit text",onClick:f,children:e.jsx(Se,{children:e.jsx("path",{d:"M14.5 5.5 18.5 9.5M5 19l1-4L15.5 5.5l4 4L10 19l-5 0Z"})})})]}),e.jsxs("div",{className:"ui-ed__buttons",children:[e.jsx("button",{type:"button",className:"ui-ed__secondary",onClick:F,disabled:E==="sending",children:"Discard"}),e.jsx("button",{type:"button",className:"ui-ed__primary",onClick:I,disabled:E==="sending"||!n.email,children:E==="sending"?e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"ui-ed__spinner","aria-hidden":"true"}),"Sending"]}):"Send email"})]})]})]}):e.jsxs("div",{className:"ui-ed__receipt",role:"status",children:[e.jsx("span",{className:"ui-ed__receipt-icon","data-tone":E==="sent"?"ok":"muted","aria-hidden":"true",children:e.jsx(Se,{children:E==="sent"?e.jsx("path",{d:"m6 12.5 4 4 8-9"}):e.jsx("path",{d:"M7 7l10 10M17 7 7 17"})})}),e.jsx("span",{className:"ui-ed__receipt-text",children:E==="sent"?e.jsxs(e.Fragment,{children:["Sent to ",e.jsx("b",{dir:"auto",children:n.name}),v?` with ${v}`:""]}):"Draft discarded"}),e.jsx("button",{type:"button",className:"ui-ed__undo",onClick:V,children:"Undo"})]})})}),e.jsxs("div",{className:"ui-ed__foot",children:[e.jsx("span",{className:"ui-ed__agent",title:p,children:p}),e.jsx("span",{className:"ui-ed__badge","data-tone":X.tone,children:X.text},X.text),T&&e.jsx("span",{className:"ui-ed__hint",children:"⌘ Enter to send"})]})]})}const Se=({children:i})=>e.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:i});function et(i){const a=t.useRef(null);return t.useLayoutEffect(()=>{const l=a.current,c=i.current;if(!l||!c)return;const p=()=>{l.style.height=`${c.offsetHeight}px`};p();const _=new ResizeObserver(p);_.observe(c);const x=requestAnimationFrame(()=>l.setAttribute("data-smooth",""));return()=>{_.disconnect(),cancelAnimationFrame(x)}},[i]),a}const it=`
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
`;Q("j",Object.freeze(Object.defineProperty({__proto__:null,EmailDraft:Qa},Symbol.toStringTag,{value:"Module"})));function at({title:i,text:a,action:l,icon:c=ot,bare:p,tall:_,className:x,...k}){return e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-empty-state-clean",precedence:"default",children:dt}),e.jsxs("div",{className:["ui-estc",x].filter(Boolean).join(" "),"data-bare":p||void 0,"data-tall":_||void 0,...k,children:[c!=null&&c!==!1&&e.jsx("span",{className:"ui-estc__icon","aria-hidden":"true",children:e.jsx(rt,{icon:c})}),e.jsx("p",{className:"ui-estc__title",children:i}),a!=null&&a!==!1&&e.jsx("p",{className:"ui-estc__text",children:a}),l!=null&&l!==!1&&e.jsx("div",{className:"ui-estc__action",children:l})]})]})}const tt=i=>Array.isArray(i)&&i.length>0&&i.every(a=>Array.isArray(a)&&typeof a[0]=="string");function rt({icon:i}){return tt(i)?e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:i.map(([a,{key:l,...c}],p)=>t.createElement(a,{...c,key:String(l??p),..."strokeWidth"in c?{strokeWidth:nt}:null}))}):e.jsx(e.Fragment,{children:i})}const nt=1.9,Xe={stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"1.5"},ot=[["path",{d:"M8 17H16",...Xe}],["path",{d:"M8 13H12",...Xe}],["path",{d:"M13 2.5V3C13 5.82843 13 7.24264 13.8787 8.12132C14.7574 9 16.1716 9 19 9H19.5M20 10.6569V14C20 17.7712 20 19.6569 18.8284 20.8284C17.6569 22 15.7712 22 12 22C8.22876 22 6.34315 22 5.17157 20.8284C4 19.6569 4 17.7712 4 14V9.45584C4 6.21082 4 4.58831 4.88607 3.48933C5.06508 3.26731 5.26731 3.06508 5.48933 2.88607C6.58831 2 8.21082 2 11.4558 2C12.1614 2 12.5141 2 12.8372 2.11401C12.9044 2.13772 12.9702 2.165 13.0345 2.19575C13.3436 2.34355 13.593 2.593 14.0919 3.09188L18.8284 7.82843C19.4065 8.40649 19.6955 8.69552 19.8478 9.06306C20 9.4306 20 9.83935 20 10.6569Z",...Xe}]],dt=`
/* Colors as variables – override them on .ui-estc (see Theming in the docs) */
.ui-estc {
  --ui-estc-title: var(--aui-ink, #000000);
  --ui-estc-text: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-estc-icon: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-estc-tile: var(--aui-subtle, rgba(0, 0, 0, 0.04));
  --ui-estc-frame: rgba(0, 0, 0, 0.02);
  --ui-estc-line: var(--aui-border, rgba(0, 0, 0, 0.06));

  display: flex;
  flex-direction: column;
  align-items: center;
  box-sizing: border-box;
  min-width: 0;
  padding: 48px 24px 52px;
  border-radius: calc(var(--aui-radius-lg, 10px) + 2px);
  background: var(--ui-estc-frame);
  box-shadow: inset 0 0 0 0.5px var(--ui-estc-line);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  text-align: center;
  -webkit-font-smoothing: antialiased;
}
/* bare: no frame – the panel or page around it is the frame */
.ui-estc[data-bare] {
  padding: 0;
  background: none;
  box-shadow: none;
}
/* tall: fills its parent's height, the content in the middle */
.ui-estc[data-tall] {
  justify-content: center;
  min-height: 100%;
}

.ui-estc__icon {
  display: grid;
  place-items: center;
  flex: none;
  width: 42px;
  height: 42px;
  border-radius: 11px;
  background: var(--ui-estc-tile);
  color: var(--ui-estc-icon);
}
.ui-estc__icon > svg,
.ui-estc__icon > img {
  display: block;
  width: 18px;
  height: 18px;
}
.ui-estc__title {
  max-width: 100%;
  margin: 0;
  font-weight: 500;
  color: var(--ui-estc-title);
  overflow-wrap: anywhere;
}
.ui-estc__icon + .ui-estc__title { margin-top: 16px; }
.ui-estc__text {
  max-width: 430px;
  margin: 4px 0 0;
  color: var(--ui-estc-text);
  text-wrap: balance;
  overflow-wrap: anywhere;
}
.ui-estc__action {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  margin-top: 18px;
}

/* Small screens: a tighter frame */
@media (max-width: 560px) {
  .ui-estc:not([data-bare]) {
    padding: 36px 18px 40px;
  }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-estc {
  --ui-estc-title: var(--aui-ink, #ffffff);
  --ui-estc-text: var(--aui-muted, rgba(255, 255, 255, 0.45));
  --ui-estc-icon: var(--aui-muted, rgba(255, 255, 255, 0.45));
  --ui-estc-tile: var(--aui-subtle, rgba(255, 255, 255, 0.06));
  --ui-estc-frame: rgba(255, 255, 255, 0.03);
  --ui-estc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
}
`;Q("k",Object.freeze(Object.defineProperty({__proto__:null,EmptyState:at},Symbol.toStringTag,{value:"Module"})));function st({title:i,text:a,action:l,icon:c=pt,bare:p,tall:_,className:x,...k}){return e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-empty-state",precedence:"default",children:ft}),e.jsxs("div",{className:["ui-est",x].filter(Boolean).join(" "),"data-bare":p||void 0,"data-tall":_||void 0,...k,children:[c!=null&&c!==!1&&e.jsx("span",{className:"ui-est__icon","aria-hidden":"true",children:e.jsx(ct,{icon:c})}),e.jsx("p",{className:"ui-est__title",children:i}),a!=null&&a!==!1&&e.jsx("p",{className:"ui-est__text",children:a}),l!=null&&l!==!1&&e.jsx("div",{className:"ui-est__action",children:l})]})]})}const lt=i=>Array.isArray(i)&&i.length>0&&i.every(a=>Array.isArray(a)&&typeof a[0]=="string");function ct({icon:i}){return lt(i)?e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:i.map(([a,{key:l,...c}],p)=>t.createElement(a,{...c,key:String(l??p),..."strokeWidth"in c?{strokeWidth:ut}:null}))}):e.jsx(e.Fragment,{children:i})}const ut=1.75,Je={stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"1.5"},pt=[["path",{d:"M8 17H16",...Je}],["path",{d:"M8 13H12",...Je}],["path",{d:"M13 2.5V3C13 5.82843 13 7.24264 13.8787 8.12132C14.7574 9 16.1716 9 19 9H19.5M20 10.6569V14C20 17.7712 20 19.6569 18.8284 20.8284C17.6569 22 15.7712 22 12 22C8.22876 22 6.34315 22 5.17157 20.8284C4 19.6569 4 17.7712 4 14V9.45584C4 6.21082 4 4.58831 4.88607 3.48933C5.06508 3.26731 5.26731 3.06508 5.48933 2.88607C6.58831 2 8.21082 2 11.4558 2C12.1614 2 12.5141 2 12.8372 2.11401C12.9044 2.13772 12.9702 2.165 13.0345 2.19575C13.3436 2.34355 13.593 2.593 14.0919 3.09188L18.8284 7.82843C19.4065 8.40649 19.6955 8.69552 19.8478 9.06306C20 9.4306 20 9.83935 20 10.6569Z",...Je}]],ft=`
/* Colors as variables – override them on .ui-est (see Theming in the docs) */
.ui-est {
  --ui-est-title: var(--aui-ink, #171717);
  --ui-est-text: var(--aui-muted, #737373);
  --ui-est-icon: var(--aui-muted, #737373);
  --ui-est-tile: var(--aui-surface, #ffffff);
  --ui-est-tile-line: var(--aui-border, #e5e5e5);
  --ui-est-tile-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);
  --ui-est-frame: #fafafa;
  --ui-est-line: var(--aui-border, #e5e5e5);

  display: flex;
  flex-direction: column;
  align-items: center;
  box-sizing: border-box;
  min-width: 0;
  padding: 48px 24px 52px;
  border: 1px dashed var(--ui-est-line);
  border-radius: calc(var(--aui-radius, 12px) + 4px);
  background: var(--ui-est-frame);
  font-family: var(--aui-font, "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 14px;
  line-height: 21px;
  letter-spacing: -0.01em;
  text-align: center;
  -webkit-font-smoothing: antialiased;
}
/* bare: no frame – the panel or page around it is the frame */
.ui-est[data-bare] {
  padding: 0;
  border: 0;
  background: none;
}
/* tall: fills its parent's height, the content in the middle */
.ui-est[data-tall] {
  justify-content: center;
  min-height: 100%;
}

/* The icon on a small white card */
.ui-est__icon {
  display: grid;
  place-items: center;
  flex: none;
  box-sizing: border-box;
  width: 44px;
  height: 44px;
  border: 1px solid var(--ui-est-tile-line);
  border-radius: 12px;
  background: var(--ui-est-tile);
  box-shadow: var(--ui-est-tile-shadow);
  color: var(--ui-est-icon);
}
.ui-est__icon > svg,
.ui-est__icon > img {
  display: block;
  width: 20px;
  height: 20px;
}
.ui-est__title {
  max-width: 100%;
  margin: 0;
  font-weight: 500;
  color: var(--ui-est-title);
  overflow-wrap: anywhere;
}
.ui-est__icon + .ui-est__title { margin-top: 16px; }
.ui-est__text {
  max-width: 430px;
  margin: 4px 0 0;
  font-size: 13.5px;
  line-height: 20px;
  color: var(--ui-est-text);
  text-wrap: balance;
  overflow-wrap: anywhere;
}
.ui-est__action {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  margin-top: 20px;
}

/* Small screens: a tighter frame */
@media (max-width: 560px) {
  .ui-est:not([data-bare]) {
    padding: 36px 18px 40px;
  }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-est {
  --ui-est-title: var(--aui-ink, #ededed);
  --ui-est-text: var(--aui-muted, #8f8f8f);
  --ui-est-icon: var(--aui-muted, #8f8f8f);
  --ui-est-tile: var(--aui-surface, #232326);
  --ui-est-tile-line: var(--aui-border, rgba(255, 255, 255, 0.1));
  --ui-est-tile-shadow: 0 1px 2px rgba(0, 0, 0, 0.4);
  --ui-est-frame: rgba(255, 255, 255, 0.02);
  --ui-est-line: var(--aui-border, rgba(255, 255, 255, 0.12));
}
`;Q("l",Object.freeze(Object.defineProperty({__proto__:null,EmptyState:st},Symbol.toStringTag,{value:"Module"})));const Di=4;function mt({groups:i,value:a,defaultValue:l={},onChange:c,defaultOpen:p,title:_="Filters",hints:x=!0,className:k}){const y=(Array.isArray(i)?i:[]).filter(h=>!!h&&typeof h=="object").map(h=>({...h,label:String(h.label??""),options:(Array.isArray(h.options)?h.options:[]).filter(I=>!!I&&typeof I=="object").map(I=>({...I,label:String(I.label??"")}))})),r=t.useId(),[w,j]=t.useState(l),n=a??w,[b,v]=t.useState(()=>new Set(p??y.slice(0,1).map(h=>h.id))),[C,L]=t.useState(null),M=t.useRef(null),R=t.useRef(null),W=ht(R),$=t.useRef(null),[A,O]=t.useState(1/0),D=h=>{a===void 0&&j(h),c?.(h)},E=h=>Array.isArray(n[h])?n[h]:[],P=(h,I)=>E(h).includes(I),U=(h,I)=>{const F=E(h);D({...n,[h]:F.includes(I)?F.filter(V=>V!==I):[...F,I]})},Y=h=>v(I=>{const F=new Set(I);return F.has(h)?F.delete(h):F.add(h),F}),d=new Set,g=y.flatMap(h=>h.options.filter(I=>P(h.id,I.id)&&!d.has(`${h.id}\0${I.id}`)&&!!d.add(`${h.id}\0${I.id}`)).map(I=>({group:h,option:I,label:`${h.chipPrefix??""}${I.label}`}))),S=g.map(h=>`${h.group.id}:${h.option.id}:${h.label}`).join("|");t.useLayoutEffect(()=>{const h=R.current,I=$.current;if(!h||!I)return;const F=()=>{const T=[...I.children].map(re=>re.offsetWidth+Di),X=T.pop()??0,u=getComputedStyle(h),G=h.clientWidth-parseFloat(u.paddingLeft)-parseFloat(u.paddingRight)+Di;let q=0,J=0;for(;J<T.length;J++){const re=J+1<T.length?X:0;if(q+T[J]+re>G)break;q+=T[J]}O(J)};F();const V=new ResizeObserver(F);return V.observe(h),()=>V.disconnect()},[S]);const m=g.slice(0,A),N=g.slice(A),z=y.flatMap((h,I)=>[{kind:"group",group:h,gi:I},...b.has(h.id)?h.options.map((F,V)=>({kind:"option",group:h,option:F,gi:I,oi:V})):[]]),s=h=>h.kind==="group"?`g:${h.gi}`:`o:${h.gi}:${h.oi}`,f=h=>{L(h),M.current?.querySelector(`[data-key="${CSS.escape(h)}"]`)?.focus()},K=h=>{const I=z.findIndex(V=>s(V)===C),F=z[I];if(h.key==="ArrowDown"||h.key==="ArrowUp"){h.preventDefault();const V=z[Math.max(0,Math.min(z.length-1,I+(h.key==="ArrowDown"?1:-1)))]??z[0];f(s(V))}else if(h.key==="Home"||h.key==="End")h.preventDefault(),f(s(z[h.key==="Home"?0:z.length-1]));else if(F&&(h.key==="ArrowRight"||h.key==="ArrowLeft")){h.preventDefault();const V=F.group.id;h.key==="ArrowRight"&&!b.has(V)&&Y(V),h.key==="ArrowLeft"&&(b.has(V)&&Y(V),f(`g:${F.gi}`))}else F&&(h.key==="Enter"||h.key===" ")&&(h.preventDefault(),F.kind==="group"?Y(F.group.id):U(F.group.id,F.option.id))};return e.jsxs("div",{className:["ui-fmc",k].filter(Boolean).join(" "),children:[e.jsx("style",{href:"ui-filter-menu-clean",precedence:"default",children:gt}),e.jsxs("div",{className:"ui-fmc__head",children:[e.jsx("span",{className:"ui-fmc__title",dir:"auto",title:_,children:_}),e.jsx("button",{type:"button",className:"ui-fmc__clear",disabled:g.length===0,onClick:()=>D({}),children:"Clear all"})]}),e.jsx("div",{className:"ui-fmc__chips-outer",ref:W,children:e.jsxs("div",{className:"ui-fmc__chips",ref:R,"data-empty":g.length===0||void 0,"aria-live":"polite",children:[e.jsxs("div",{className:"ui-fmc__measure",ref:$,"aria-hidden":"true",children:[g.map((h,I)=>e.jsxs("span",{className:"ui-fmc__chip",children:[e.jsx("span",{className:"ui-fmc__chip-label",children:h.label}),e.jsx("span",{className:"ui-fmc__chip-x"})]},I)),e.jsx("span",{className:"ui-fmc__chip ui-fmc__more",children:"+99"})]}),m.map((h,I)=>e.jsxs("span",{className:"ui-fmc__chip",children:[e.jsx("span",{className:"ui-fmc__chip-label",dir:"auto",title:h.label,children:h.label}),e.jsx("button",{type:"button",className:"ui-fmc__chip-x","aria-label":`Remove ${h.label}`,onClick:()=>U(h.group.id,h.option.id),children:e.jsx("svg",{viewBox:"0 0 16 16","aria-hidden":"true",children:e.jsx("path",{d:"M4.5 4.5l7 7M11.5 4.5l-7 7"})})})]},I)),N.length>0&&e.jsx("span",{className:"ui-fmc__chip ui-fmc__more",title:N.map(h=>h.label).join(", "),"aria-label":`${N.length} more: ${N.map(h=>h.label).join(", ")}`,children:e.jsxs("span",{className:"ui-fmc__roll",children:["+",N.length]},N.length)})]})}),e.jsx("div",{className:"ui-fmc__groups",ref:M,onKeyDown:K,children:y.map((h,I)=>{const F=b.has(h.id),V=new Set(E(h.id).filter(X=>h.options.some(u=>u.id===X))).size,T=`g:${I}`;return e.jsxs("section",{className:"ui-fmc__group","data-open":F?"":void 0,children:[e.jsxs("button",{type:"button",className:"ui-fmc__group-head","data-key":T,tabIndex:C===T||C===null&&I===0?0:-1,"aria-expanded":F,"aria-controls":`${r}-${I}`,onFocus:()=>L(T),onClick:()=>Y(h.id),children:[e.jsx("svg",{className:"ui-fmc__chevron",viewBox:"0 0 16 16","aria-hidden":"true",children:e.jsx("path",{d:"M4.5 6.25 8 9.75l3.5-3.5"})}),e.jsx("span",{className:"ui-fmc__group-label",dir:"auto",title:h.label,children:h.label}),e.jsx("span",{className:"ui-fmc__group-count",children:h.options.length.toLocaleString("en-US")}),e.jsx("span",{className:"ui-fmc__group-picked","aria-live":"polite",children:V>0&&e.jsx("span",{className:"ui-fmc__roll",children:`${V} filter${V===1?"":"s"}`},V)})]}),e.jsx("div",{className:"ui-fmc__panel",id:`${r}-${I}`,role:"group","aria-label":h.label,children:e.jsx("div",{className:"ui-fmc__panel-inner",children:h.options.map((X,u)=>{const G=`o:${I}:${u}`,q=P(h.id,X.id);return e.jsxs("button",{type:"button",role:"checkbox","aria-checked":q,className:"ui-fmc__option","data-key":G,tabIndex:F&&C===G?0:-1,onFocus:()=>L(G),onClick:()=>U(h.id,X.id),children:[e.jsx("span",{className:"ui-fmc__box","aria-hidden":"true",children:e.jsx("svg",{viewBox:"0 0 16 16",children:e.jsx("path",{d:"m4.25 8.25 2.5 2.5 5-5.5"})})}),e.jsx("span",{className:"ui-fmc__option-label",dir:"auto",title:X.label,children:X.label})]},`${X.id}#${u}`)})})})]},`${h.id}#${I}`)})}),x&&e.jsxs("div",{className:"ui-fmc__hints","aria-hidden":"true",children:[e.jsxs("span",{className:"ui-fmc__hint",children:[e.jsx("kbd",{children:"↑"}),e.jsx("kbd",{children:"↓"}),e.jsx("span",{children:"to navigate"})]}),e.jsxs("span",{className:"ui-fmc__hint",children:[e.jsx("kbd",{children:"↵"}),e.jsx("span",{children:"to select"})]})]})]})}function ht(i){const a=t.useRef(null);return t.useLayoutEffect(()=>{const l=a.current,c=i.current;if(!l||!c)return;const p=()=>{l.style.height=`${c.offsetHeight}px`};p();const _=new ResizeObserver(p);_.observe(c);const x=requestAnimationFrame(()=>l.setAttribute("data-smooth",""));return()=>{_.disconnect(),cancelAnimationFrame(x)}},[i]),a}const gt=`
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
`;Q("m",Object.freeze(Object.defineProperty({__proto__:null,FilterMenu:mt},Symbol.toStringTag,{value:"Module"})));function xt({groups:i,value:a,defaultValue:l={},onChange:c,defaultOpen:p,title:_="Filters",hints:x=!0,className:k}){const y=(Array.isArray(i)?i:[]).filter(m=>!!m&&typeof m=="object").map(m=>({...m,label:String(m.label??""),options:(Array.isArray(m.options)?m.options:[]).filter(N=>!!N&&typeof N=="object").map(N=>({...N,label:String(N.label??"")}))})),r=t.useId(),[w,j]=t.useState(l),n=a??w,[b,v]=t.useState(()=>new Set(p??y.slice(0,1).map(m=>m.id))),[C,L]=t.useState(null),M=t.useRef(null),R=t.useRef(null),W=bt(R),$=m=>{a===void 0&&j(m),c?.(m)},A=m=>Array.isArray(n[m])?n[m]:[],O=(m,N)=>A(m).includes(N),D=(m,N)=>{const z=A(m);$({...n,[m]:z.includes(N)?z.filter(s=>s!==N):[...z,N]})},E=m=>v(N=>{const z=new Set(N);return z.has(m)?z.delete(m):z.add(m),z}),P=new Set,U=y.flatMap(m=>m.options.filter(N=>O(m.id,N.id)&&!P.has(`${m.id}\0${N.id}`)&&!!P.add(`${m.id}\0${N.id}`)).map(N=>({group:m,option:N,label:`${m.chipPrefix??""}${N.label}`}))),Y=y.flatMap((m,N)=>[{kind:"group",group:m,gi:N},...b.has(m.id)?m.options.map((z,s)=>({kind:"option",group:m,option:z,gi:N,oi:s})):[]]),d=m=>m.kind==="group"?`g:${m.gi}`:`o:${m.gi}:${m.oi}`,g=m=>{L(m),M.current?.querySelector(`[data-key="${CSS.escape(m)}"]`)?.focus()},S=m=>{const N=Y.findIndex(s=>d(s)===C),z=Y[N];if(m.key==="ArrowDown"||m.key==="ArrowUp"){m.preventDefault();const s=Y[Math.max(0,Math.min(Y.length-1,N+(m.key==="ArrowDown"?1:-1)))]??Y[0];g(d(s))}else if(m.key==="Home"||m.key==="End")m.preventDefault(),g(d(Y[m.key==="Home"?0:Y.length-1]));else if(z&&(m.key==="ArrowRight"||m.key==="ArrowLeft")){m.preventDefault();const s=z.group.id;m.key==="ArrowRight"&&!b.has(s)&&E(s),m.key==="ArrowLeft"&&(b.has(s)&&E(s),g(`g:${z.gi}`))}else z&&(m.key==="Enter"||m.key===" ")&&(m.preventDefault(),z.kind==="group"?E(z.group.id):D(z.group.id,z.option.id))};return e.jsxs("div",{className:["ui-fm",k].filter(Boolean).join(" "),children:[e.jsx("style",{href:"ui-filter-menu",precedence:"default",children:vt}),e.jsxs("div",{className:"ui-fm__card",children:[e.jsxs("div",{className:"ui-fm__head",children:[e.jsx("span",{className:"ui-fm__title",dir:"auto",title:_,children:_}),e.jsx("button",{type:"button",className:"ui-fm__clear",disabled:U.length===0,onClick:()=>$({}),children:"Clear all"})]}),e.jsx("div",{className:"ui-fm__chips-outer",ref:W,children:e.jsx("div",{className:"ui-fm__chips",ref:R,"aria-live":"polite",children:U.map((m,N)=>e.jsxs("span",{className:"ui-fm__chip",children:[e.jsx("span",{className:"ui-fm__chip-label",dir:"auto",title:m.label,children:m.label}),e.jsx("button",{type:"button","aria-label":`Remove ${m.label}`,onClick:()=>D(m.group.id,m.option.id),children:e.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:e.jsx("path",{d:"M6.5 6.5l11 11M17.5 6.5l-11 11"})})})]},N))})}),e.jsx("div",{className:"ui-fm__groups",ref:M,onKeyDown:S,children:y.map((m,N)=>{const z=b.has(m.id),s=new Set(A(m.id).filter(K=>m.options.some(h=>h.id===K))).size,f=`g:${N}`;return e.jsxs("section",{className:"ui-fm__group","data-open":z?"":void 0,children:[e.jsxs("button",{type:"button",className:"ui-fm__group-head","data-key":f,tabIndex:C===f||C===null&&N===0?0:-1,"aria-expanded":z,"aria-controls":`${r}-${N}`,onFocus:()=>L(f),onClick:()=>E(m.id),children:[e.jsx("svg",{className:"ui-fm__chevron",viewBox:"0 0 24 24","aria-hidden":"true",children:e.jsx("path",{d:"M6.5 9.5 12 15l5.5-5.5"})}),e.jsx("span",{className:"ui-fm__group-label",dir:"auto",title:m.label,children:m.label}),e.jsx("span",{className:"ui-fm__group-count",children:m.options.length.toLocaleString("en-US")}),e.jsx("span",{className:"ui-fm__group-picked","aria-live":"polite",children:s>0?`${s} filter${s===1?"":"s"}`:""})]}),e.jsx("div",{className:"ui-fm__panel",id:`${r}-${N}`,role:"group","aria-label":m.label,children:e.jsx("div",{className:"ui-fm__panel-inner",children:m.options.map((K,h)=>{const I=`o:${N}:${h}`,F=O(m.id,K.id);return e.jsxs("button",{type:"button",role:"checkbox","aria-checked":F,className:"ui-fm__option","data-key":I,tabIndex:z&&C===I?0:-1,onFocus:()=>L(I),onClick:()=>D(m.id,K.id),children:[e.jsx("span",{className:"ui-fm__box","aria-hidden":"true",children:e.jsx("svg",{viewBox:"0 0 24 24",children:e.jsx("path",{d:"m6 12.5 4 4 8-9"})})}),e.jsx("span",{className:"ui-fm__option-label",dir:"auto",title:K.label,children:K.label})]},`${K.id}#${h}`)})})})]},`${m.id}#${N}`)})})]}),x&&e.jsxs("div",{className:"ui-fm__hints","aria-hidden":"true",children:[e.jsxs("span",{className:"ui-fm__hint",children:[e.jsx("kbd",{children:e.jsx("svg",{viewBox:"0 0 24 24",children:e.jsx("path",{d:"M12 5v14m0 0-5-5m5 5 5-5"})})}),e.jsx("kbd",{children:e.jsx("svg",{viewBox:"0 0 24 24",children:e.jsx("path",{d:"M12 19V5m0 0-5 5m5-5 5 5"})})}),"To navigate"]}),e.jsxs("span",{className:"ui-fm__hint",children:[e.jsx("kbd",{children:e.jsx("svg",{viewBox:"0 0 24 24",children:e.jsx("path",{d:"M18 6v6.5a2 2 0 0 1-2 2H7m0 0 3.5-3.5M7 14.5 10.5 18"})})}),"To select"]})]})]})}function bt(i){const a=t.useRef(null);return t.useLayoutEffect(()=>{const l=a.current,c=i.current;if(!l||!c)return;const p=()=>{l.style.height=`${c.offsetHeight}px`};p();const _=new ResizeObserver(p);_.observe(c);const x=requestAnimationFrame(()=>l.setAttribute("data-smooth",""));return()=>{_.disconnect(),cancelAnimationFrame(x)}},[i]),a}const vt=`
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
`;Q("n",Object.freeze(Object.defineProperty({__proto__:null,FilterMenu:xt},Symbol.toStringTag,{value:"Module"})));function _t({label:i,hint:a,error:l,required:c=!1,optional:p=!1,counter:_,disabled:x=!1,htmlFor:k,className:y,children:r,...w}){const j=t.useId(),n=typeof r=="function"?null:t.isValidElement(r)?r:null,b=n?.props??{},v=typeof b.id=="string"&&b.id||k||`${j}-control`,C=`${j}-label`,L=`${j}-message`,M=`${j}-count`,R=!!l,W=Ce(l)?l:Ce(a)?a:null,$=Ce(_),A=[typeof b["aria-describedby"]=="string"?b["aria-describedby"]:null,W?L:null,$?M:null].filter(Boolean).join(" ")||void 0,O={id:v,"aria-describedby":A,"aria-invalid":R||void 0,"aria-required":c||void 0,labelId:C,disabled:x||void 0};let D=null;if(typeof r=="function")D=r(O);else if(n){const E=typeof n.type=="string"?n.type:null,P=E!==null&&wt.includes(E),U=b["aria-label"]!=null||b["aria-labelledby"]!=null;D=t.cloneElement(n,{id:v,"aria-describedby":A,"aria-invalid":R||b["aria-invalid"]||void 0,"aria-required":c||b["aria-required"]||void 0,...P&&c?{required:!0}:null,...E!==null&&!P&&!U&&i!=null?{"aria-labelledby":C}:null,...x?{disabled:!0}:null})}return e.jsxs("div",{...w,className:["ui-fldc",y].filter(Boolean).join(" "),"data-invalid":R||void 0,"data-disabled":x||void 0,children:[e.jsx("style",{href:"ui-form-field-clean",precedence:"default",children:kt}),i!=null&&e.jsxs("div",{className:"ui-fldc__head",children:[e.jsxs("label",{className:"ui-fldc__label",id:C,htmlFor:v,children:[i,c&&e.jsx("span",{className:"ui-fldc__required","aria-hidden":"true",children:"*"})]}),p&&!c&&e.jsx("span",{className:"ui-fldc__optional",children:"Optional"})]}),D,(W||$)&&e.jsxs("div",{className:"ui-fldc__foot",children:[e.jsx("p",{className:"ui-fldc__message",id:L,dir:"auto","aria-live":Ce(l)?"polite":void 0,children:W},Ce(l)?"error":"hint"),$&&e.jsx("span",{className:"ui-fldc__count",id:M,children:_})]})]})}const wt=["input","select","textarea"],Ce=i=>i!=null&&typeof i!="boolean"&&i!=="",kt=`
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
`;Q("o",Object.freeze(Object.defineProperty({__proto__:null,FormField:_t},Symbol.toStringTag,{value:"Module"})));function yt({label:i,hint:a,error:l,required:c=!1,optional:p=!1,counter:_,disabled:x=!1,htmlFor:k,className:y,children:r,...w}){const j=t.useId(),n=typeof r=="function"?null:t.isValidElement(r)?r:null,b=n?.props??{},v=typeof b.id=="string"&&b.id||k||`${j}-control`,C=`${j}-label`,L=`${j}-message`,M=`${j}-count`,R=!!l,W=ze(l)?l:ze(a)?a:null,$=ze(_),A=[typeof b["aria-describedby"]=="string"?b["aria-describedby"]:null,W?L:null,$?M:null].filter(Boolean).join(" ")||void 0,O={id:v,"aria-describedby":A,"aria-invalid":R||void 0,"aria-required":c||void 0,labelId:C,disabled:x||void 0};let D=null;if(typeof r=="function")D=r(O);else if(n){const E=typeof n.type=="string"?n.type:null,P=E!==null&&jt.includes(E),U=b["aria-label"]!=null||b["aria-labelledby"]!=null;D=t.cloneElement(n,{id:v,"aria-describedby":A,"aria-invalid":R||b["aria-invalid"]||void 0,"aria-required":c||b["aria-required"]||void 0,...P&&c?{required:!0}:null,...E!==null&&!P&&!U&&i!=null?{"aria-labelledby":C}:null,...x?{disabled:!0}:null})}return e.jsxs("div",{...w,className:["ui-fld",y].filter(Boolean).join(" "),"data-invalid":R||void 0,"data-disabled":x||void 0,children:[e.jsx("style",{href:"ui-form-field",precedence:"default",children:Nt}),i!=null&&e.jsxs("div",{className:"ui-fld__head",children:[e.jsxs("label",{className:"ui-fld__label",id:C,htmlFor:v,children:[i,c&&e.jsx("span",{className:"ui-fld__required","aria-hidden":"true",children:"*"})]}),p&&!c&&e.jsx("span",{className:"ui-fld__optional",children:"Optional"})]}),D,(W||$)&&e.jsxs("div",{className:"ui-fld__foot",children:[e.jsx("p",{className:"ui-fld__message",id:L,dir:"auto","aria-live":ze(l)?"polite":void 0,children:W},ze(l)?"error":"hint"),$&&e.jsx("span",{className:"ui-fld__count",id:M,children:_})]})]})}const jt=["input","select","textarea"],ze=i=>i!=null&&typeof i!="boolean"&&i!=="",Nt=`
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
`;Q("p",Object.freeze(Object.defineProperty({__proto__:null,FormField:yt},Symbol.toStringTag,{value:"Module"})))})}}));
