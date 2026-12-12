System.register(["./runtime.js"],(function(Z,Ki){"use strict";var n,e;return{setters:[pe=>{n=pe.r,e=pe.j}],execute:(function(){const pe={like:["Like","likes"],comment:["Comment","comments"],repost:["Repost","reposts"],share:["Share","shares"]},Re=new Intl.NumberFormat("en",{notation:"compact",maximumFractionDigits:1}),Le=new Intl.NumberFormat("en"),We=i=>i>=1e4&&i<1e6?Re.format(Math.round(i/1e3)*1e3):Re.format(i),Be=i=>typeof i=="number"&&Number.isFinite(i)&&i>0?Math.floor(i):0;function Fe({reactions:i={},onReact:l,actions:_=["like","comment","repost","share"],className:j}){const w=(Array.isArray(_)?_:[]).filter((d,S,s)=>d in pe&&s.indexOf(d)===S),[c,m]=n.useState(()=>Object.fromEntries(Object.keys(pe).map(d=>[d,{count:Be(i?.[d]?.count),active:i?.[d]?.active===!0}]))),[M,b]=n.useState({}),A=d=>{const S=c[d],s={active:!S.active,count:Math.max(0,S.count+(S.active?-1:1))};m(x=>({...x,[d]:s})),b(x=>({...x,[d]:(x[d]??0)+1})),l?.(d,s)};return w.length?e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-reaction-bar-clean",precedence:"default",children:qe}),e.jsx("div",{className:["ui-rbc",j].filter(Boolean).join(" "),role:"group","aria-label":"Reactions",children:w.map(d=>{const{count:S,active:s}=c[d],[x,R]=pe[d];return e.jsxs("button",{type:"button",className:"ui-rbc__btn","data-kind":d,"aria-pressed":s,"aria-label":`${x}${S?`, ${Le.format(S)} ${S===1?R.slice(0,-1):R}`:""}`,title:S>=1e3?`${Le.format(S)} ${R}`:void 0,onClick:()=>A(d),children:[e.jsx("span",{className:"ui-rbc__icon","data-pop":M[d]?!0:void 0,children:Ue[d]},M[d]??0),e.jsx(He,{value:S})]},d)})})]}):null}function He({value:i}){const l=i>0?We(i):"",_=n.useRef(null),j=n.useRef(null),w=n.useRef(!0);return n.useLayoutEffect(()=>{const c=_.current,m=j.current;!c||!m||(c.style.width=`${m.offsetWidth}px`,w.current&&(w.current=!1,requestAnimationFrame(()=>c.setAttribute("data-smooth",""))))},[l]),e.jsx("span",{className:"ui-rbc__count",ref:_,"aria-hidden":"true",children:e.jsx("span",{className:"ui-rbc__digits",ref:j,children:l.split("").map((c,m)=>e.jsx("span",{className:"ui-rbc__digit",children:c},`${l.length-m}-${c}`))})})}const be=({children:i})=>e.jsx("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.65",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:i}),Ue={like:e.jsx(be,{children:e.jsx("path",{className:"ui-rbc__fill",d:"M19.46 4c-2.68-1.65-5.02-.99-6.43.07-.57.43-.86.65-1.03.65s-.46-.22-1.03-.65C9.56 3.01 7.22 2.35 4.54 4 1.02 6.15.22 13.27 8.34 19.28 9.89 20.43 10.66 21 12 21s2.11-.57 3.66-1.72C23.78 13.27 22.98 6.15 19.46 4Z"})}),comment:e.jsx(be,{children:e.jsx("path",{className:"ui-rbc__fill",d:"M12 21.5c5.52 0 10-4.25 10-9.5S17.52 2.5 12 2.5 2 6.75 2 12c0 1.36.3 2.65.84 3.82.15.31.2.66.1 1l-.6 2.23a1.08 1.08 0 0 0 1.6 1.59l2.22-.6c.34-.09.69-.04 1 .1 1.17.55 2.46.86 4.84.86Z"})}),repost:e.jsxs(be,{children:[e.jsx("path",{d:"M16.5 3.5 19 6l-2.5 2.5"}),e.jsx("path",{d:"M19 6H8a4 4 0 0 0-4 4v1"}),e.jsx("path",{d:"M7.5 20.5 5 18l2.5-2.5"}),e.jsx("path",{d:"M5 18h11a4 4 0 0 0 4-4v-1"})]}),share:e.jsxs(be,{children:[e.jsx("path",{d:"M21 3 10.5 13.5"}),e.jsx("path",{d:"M21 3 14.6 20.6a.5.5 0 0 1-.93.05L10.5 13.5 3.35 10.33a.5.5 0 0 1 .05-.93Z"})]})},qe=`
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
`;Z("r",Object.freeze(Object.defineProperty({__proto__:null,ReactionBar:Fe},Symbol.toStringTag,{value:"Module"})));const je={like:["Like","likes"],comment:["Comment","comments"],repost:["Repost","reposts"],share:["Share","shares"]},$e=new Intl.NumberFormat("en",{notation:"compact",maximumFractionDigits:1}),Ee=new Intl.NumberFormat("en"),Ke=i=>i>=1e4&&i<1e6?$e.format(Math.round(i/1e3)*1e3):$e.format(i),Ye=i=>typeof i=="number"&&Number.isFinite(i)&&i>0?Math.floor(i):0;function Ve({reactions:i={},onReact:l,actions:_=["like","comment","repost","share"],className:j}){const w=(Array.isArray(_)?_:[]).filter((d,S,s)=>d in je&&s.indexOf(d)===S),[c,m]=n.useState(()=>Object.fromEntries(Object.keys(je).map(d=>[d,{count:Ye(i?.[d]?.count),active:i?.[d]?.active===!0}]))),[M,b]=n.useState({}),A=d=>{const S=c[d],s={active:!S.active,count:Math.max(0,S.count+(S.active?-1:1))};m(x=>({...x,[d]:s})),b(x=>({...x,[d]:(x[d]??0)+1})),l?.(d,s)};return w.length?e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-reaction-bar",precedence:"default",children:Ge}),e.jsx("div",{className:["ui-rb",j].filter(Boolean).join(" "),role:"group","aria-label":"Reactions",children:w.map(d=>{const{count:S,active:s}=c[d],[x,R]=je[d];return e.jsxs("button",{type:"button",className:"ui-rb__btn","data-kind":d,"aria-pressed":s,"aria-label":`${x}${S?`, ${Ee.format(S)} ${S===1?R.slice(0,-1):R}`:""}`,title:S>=1e3?`${Ee.format(S)} ${R}`:void 0,onClick:()=>A(d),children:[e.jsx("span",{className:"ui-rb__icon","data-pop":M[d]?!0:void 0,children:Xe[d]},M[d]??0),e.jsx(Ze,{value:S})]},d)})})]}):null}function Ze({value:i}){const l=i>0?Ke(i):"",_=n.useRef(null),j=n.useRef(null),w=n.useRef(!0);return n.useLayoutEffect(()=>{const c=_.current,m=j.current;!c||!m||(c.style.width=`${m.offsetWidth}px`,w.current&&(w.current=!1,requestAnimationFrame(()=>c.setAttribute("data-smooth",""))))},[l]),e.jsx("span",{className:"ui-rb__count",ref:_,"aria-hidden":"true",children:e.jsx("span",{className:"ui-rb__digits",ref:j,children:l.split("").map((c,m)=>e.jsx("span",{className:"ui-rb__digit",children:c},`${l.length-m}-${c}`))})})}const me=({children:i})=>e.jsx("svg",{viewBox:"0 0 24 24",width:"22",height:"22",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:i}),Xe={like:e.jsx(me,{children:e.jsx("path",{className:"ui-rb__fill",d:"M19.46 4c-2.68-1.65-5.02-.99-6.43.07-.57.43-.86.65-1.03.65s-.46-.22-1.03-.65C9.56 3.01 7.22 2.35 4.54 4 1.02 6.15.22 13.27 8.34 19.28 9.89 20.43 10.66 21 12 21s2.11-.57 3.66-1.72C23.78 13.27 22.98 6.15 19.46 4Z"})}),comment:e.jsx(me,{children:e.jsx("path",{className:"ui-rb__fill",d:"M12 21.5c5.52 0 10-4.25 10-9.5S17.52 2.5 12 2.5 2 6.75 2 12c0 1.36.3 2.65.84 3.82.15.31.2.66.1 1l-.6 2.23a1.08 1.08 0 0 0 1.6 1.59l2.22-.6c.34-.09.69-.04 1 .1 1.17.55 2.46.86 4.84.86Z"})}),repost:e.jsxs(me,{children:[e.jsx("path",{d:"M16.5 3.5 19 6l-2.5 2.5"}),e.jsx("path",{d:"M19 6H8a4 4 0 0 0-4 4v1"}),e.jsx("path",{d:"M7.5 20.5 5 18l2.5-2.5"}),e.jsx("path",{d:"M5 18h11a4 4 0 0 0 4-4v-1"})]}),share:e.jsxs(me,{children:[e.jsx("path",{d:"M21 3 10.5 13.5"}),e.jsx("path",{d:"M21 3 14.6 20.6a.5.5 0 0 1-.93.05L10.5 13.5 3.35 10.33a.5.5 0 0 1 .05-.93Z"})]})},Ge=`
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
`;Z("a",Object.freeze(Object.defineProperty({__proto__:null,ReactionBar:Ve},Symbol.toStringTag,{value:"Module"})));const Se=n.createContext(null),ie=.01,le="data-rszc-panel";function Je({direction:i="horizontal",onLayout:l,keyboardStep:_=5,className:j,style:w,children:c,ref:m,...M}){const b=n.useRef(null),A=n.useRef(new Map).current,[d,S]=n.useState({}),s=n.useRef(d);s.current=d;const[x,R]=n.useState(0),D=n.useRef(l);D.current=l;const O=n.useRef(0),C=n.useCallback(()=>b.current?[...b.current.children].filter(y=>y.hasAttribute(le)).map(y=>y.getAttribute(le)):[],[]);n.useLayoutEffect(()=>{const y=C(),u=s.current;if(!y.length)return;for(const h of[...A.keys()])y.includes(h)||A.delete(h);const o=y.filter(h=>u[h]!=null||A.get(h)?.initial!=null),p=o.reduce((h,L)=>h+(u[L]??A.get(L).initial),0),g=y.length>o.length?Math.max(0,100-p)/(y.length-o.length):0;let z=y.map(h=>u[h]??A.get(h)?.initial??g);const v=z.reduce((h,L)=>h+L,0)||1;z=z.map(h=>h*100/v),y.length===Object.keys(u).length&&y.every((h,L)=>Math.abs((u[h]??-1)-z[L])<ie)||S(Object.fromEntries(y.map((h,L)=>[h,z[L]])))},[x,C,A]);const I=n.useCallback(()=>(R(y=>y+1),()=>R(y=>y+1)),[]),H=n.useMemo(()=>({direction:i,sizes:d,configs:A,step:_,register:I,read:()=>C().map(y=>s.current[y]??0),dragging:y=>b.current?.toggleAttribute("data-resizing",y),resize:(y,u,o)=>{const p=C(),g=Te(y),z=g?p.indexOf(g):-1;if(z<0||z>=p.length-1)return;const v=p.map(P=>s.current[P]??0),T=u(v,p.map(P=>A.get(P)??{min:0,max:100,collapsible:!1,collapsed:0}),z);if(!T||T.every((P,K)=>Math.abs(P-v[K])<ie))return;const h=b.current;h&&o&&(h.setAttribute("data-snap",""),window.clearTimeout(O.current),O.current=window.setTimeout(()=>h.removeAttribute("data-snap"),240));const L=Object.fromEntries(p.map((P,K)=>[P,T[K]]));s.current=L,S(L),D.current?.(T.map(P=>Math.round(P*100)/100))}}),[i,d,A,_,I,C]),W=n.useCallback(y=>{b.current=y,ri(m,y)},[m]);return e.jsxs(Se.Provider,{value:H,children:[e.jsx("style",{href:"ui-resizable-clean",precedence:"default",children:ti}),e.jsx("div",{ref:W,className:["ui-rszc",j].filter(Boolean).join(" "),"data-direction":i,style:w,...M,children:c})]})}function Qe({defaultSize:i,minSize:l=0,maxSize:_=100,collapsible:j=!1,collapsedSize:w=0,id:c,className:m,style:M,children:b,...A}){const d=n.useContext(Se),S=n.useId(),s=c??S,x=xe(l,0,100);d?.configs.set(s,{min:x,max:xe(_,x,100),collapsible:j,collapsed:xe(w,0,x),initial:i}),n.useLayoutEffect(()=>{if(d)return d.register()},[s]);const R=d?.sizes[s]??i,D=d?.configs.get(s),O=!!D?.collapsible&&R!=null&&R<=D.collapsed+ie,C=O&&R<=ie;return e.jsx("div",{id:s,className:["ui-rszc__panel",m].filter(Boolean).join(" "),[le]:s,"data-collapsed":O?"":void 0,inert:C||void 0,style:{flex:`${R??1} 1 0px`,...M},...A,children:b})}function ei({withHandle:i=!1,className:l,"aria-label":_,...j}){const w=n.useContext(Se),c=n.useRef(null),m=n.useRef(null),M=n.useRef({}),[b,A]=n.useState({}),[d,S]=n.useState(!1),s=(w?.direction??"horizontal")==="horizontal";if(n.useLayoutEffect(()=>{const u=c.current;if(!u)return;const o=Te(u)??void 0,p=ii(u)??void 0;(o!==b.before||p!==b.after)&&A({before:o,after:p})}),!w)return null;const x=b.before?w.configs.get(b.before):void 0,R=b.before?w.sizes[b.before]:void 0,D=()=>s&&!!c.current&&getComputedStyle(c.current).direction==="rtl",O=u=>{const o=c.current,p=o?.parentElement;if(u.button!==0||!o||!p)return;u.preventDefault(),o.focus({preventScroll:!0});const g=p.getBoundingClientRect(),z=s?g.width/(p.offsetWidth||1):g.height/(p.offsetHeight||1),v=[...p.children].filter(T=>T.hasAttribute(le)).reduce((T,h)=>T+(s?h.offsetWidth:h.offsetHeight),0)*(z||1);m.current={pos:s?u.clientX:u.clientY,px:Math.max(1,v),sizes:w.read(),sign:D()?-1:1},o.setPointerCapture(u.pointerId),S(!0),w.dragging(!0)},C=u=>{const o=m.current;if(!o||!c.current||!o.sizes.length)return;const p=((s?u.clientX:u.clientY)-o.pos)/o.px*100*o.sign;w.resize(c.current,(g,z,v)=>he(o.sizes,z,v,p))},I=()=>{m.current&&(m.current=null,S(!1),w.dragging(!1))},H=()=>{const u=c.current;u&&w.resize(u,(o,p,g)=>{const z=p[g].collapsible?g:p[g+1].collapsible?g+1:-1;if(z<0)return null;const v=p[z],T=z===g?b.before:b.after,h=z===g?1:-1;if(o[z]<=v.collapsed+ie){const L=xe(M.current[T??""]??v.initial??v.min,v.min,v.max);return he(o,p,g,(L-o[z])*h,!0)}return T&&(M.current[T]=o[z]),he(o,p,g,(v.collapsed-o[z])*h)},!0)},W=u=>{const o=c.current;if(!o)return;const p=w.step*(u.shiftKey?2:1),g=s?D()?"ArrowRight":"ArrowLeft":"ArrowUp",z=s?D()?"ArrowLeft":"ArrowRight":"ArrowDown";u.key===g||u.key===z?(u.preventDefault(),w.resize(o,(v,T,h)=>he(v,T,h,u.key===z?p:-p,!0),!0)):u.key==="Home"||u.key==="End"?(u.preventDefault(),w.resize(o,(v,T,h)=>he(v,T,h,(u.key==="Home"?T[h].min:T[h].max)-v[h],!0),!0)):u.key==="Enter"&&(u.preventDefault(),H())},y=()=>{const u=c.current;u&&w.resize(u,(o,p,g)=>p[g].initial==null?null:he(o,p,g,p[g].initial-o[g],!0),!0)};return e.jsx("div",{ref:c,className:["ui-rszc__handle",l].filter(Boolean).join(" "),role:"separator",tabIndex:0,"aria-orientation":s?"vertical":"horizontal","aria-label":_??"Resize","aria-controls":b.before,"aria-valuenow":R!=null?Math.round(R):void 0,"aria-valuemin":x?Math.round(x.collapsible?x.collapsed:x.min):0,"aria-valuemax":x?Math.round(x.max):100,"data-dragging":d||void 0,onPointerDown:O,onPointerMove:C,onPointerUp:I,onPointerCancel:I,onLostPointerCapture:I,onDoubleClick:y,onKeyDown:W,...j,children:i&&e.jsx("span",{className:"ui-rszc__grip","aria-hidden":"true"})})}const xe=(i,l,_)=>Math.min(_,Math.max(l,i));function Te(i){let l=i.previousElementSibling;for(;l&&!l.hasAttribute(le);)l=l.previousElementSibling;return l?.getAttribute(le)??null}function ii(i){let l=i.nextElementSibling;for(;l&&!l.hasAttribute(le);)l=l.nextElementSibling;return l?.getAttribute(le)??null}function he(i,l,_,j,w=!1){const c=i.slice();if(Math.abs(j)<ie)return c;const m=j>0?_:_+1,M=[];if(j>0)for(let s=_+1;s<i.length;s++)M.push(s);else for(let s=_;s>=0;s--)M.push(s);const b=l[m];let A=Math.abs(j);const d=b.collapsible&&i[m]<=b.collapsed+ie&&b.min>b.collapsed;if(d){if(!w&&A<(b.min-b.collapsed)/2)return c;A=Math.max(A,b.min-b.collapsed)}if(A=Math.min(A,b.max-i[m]),A<=ie)return c;let S=0;for(const s of M){const x=l[s],R=A-S;if(R<=ie)break;const D=Math.max(0,i[s]-x.min),O=!(x.collapsible&&i[s]<=x.collapsed+ie);if(s===M[0]&&x.collapsible&&O&&R>D+(x.min-x.collapsed)/2&&i[m]+(i[s]-x.collapsed)<=b.max+ie){S+=i[s]-x.collapsed,c[s]=x.collapsed;break}if(!O)continue;const C=Math.min(D,R);c[s]=i[s]-C,S+=C}return d&&S<b.min-b.collapsed-ie?i.slice():(c[m]=i[m]+S,c)}function ri(i,l){typeof i=="function"?i(l):i&&(i.current=l)}const ti=`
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
`;Z("b",Object.freeze(Object.defineProperty({__proto__:null,ResizableHandle:ei,ResizablePanel:Qe,ResizablePanelGroup:Je},Symbol.toStringTag,{value:"Module"})));const Ne=n.createContext(null),re=.01,ce="data-rsz-panel";function ai({direction:i="horizontal",onLayout:l,keyboardStep:_=5,className:j,style:w,children:c,ref:m,...M}){const b=n.useRef(null),A=n.useRef(new Map).current,[d,S]=n.useState({}),s=n.useRef(d);s.current=d;const[x,R]=n.useState(0),D=n.useRef(l);D.current=l;const O=n.useRef(0),C=n.useCallback(()=>b.current?[...b.current.children].filter(y=>y.hasAttribute(ce)).map(y=>y.getAttribute(ce)):[],[]);n.useLayoutEffect(()=>{const y=C(),u=s.current;if(!y.length)return;for(const h of[...A.keys()])y.includes(h)||A.delete(h);const o=y.filter(h=>u[h]!=null||A.get(h)?.initial!=null),p=o.reduce((h,L)=>h+(u[L]??A.get(L).initial),0),g=y.length>o.length?Math.max(0,100-p)/(y.length-o.length):0;let z=y.map(h=>u[h]??A.get(h)?.initial??g);const v=z.reduce((h,L)=>h+L,0)||1;z=z.map(h=>h*100/v),y.length===Object.keys(u).length&&y.every((h,L)=>Math.abs((u[h]??-1)-z[L])<re)||S(Object.fromEntries(y.map((h,L)=>[h,z[L]])))},[x,C,A]);const I=n.useCallback(()=>(R(y=>y+1),()=>R(y=>y+1)),[]),H=n.useMemo(()=>({direction:i,sizes:d,configs:A,step:_,register:I,read:()=>C().map(y=>s.current[y]??0),dragging:y=>b.current?.toggleAttribute("data-resizing",y),resize:(y,u,o)=>{const p=C(),g=Ie(y),z=g?p.indexOf(g):-1;if(z<0||z>=p.length-1)return;const v=p.map(P=>s.current[P]??0),T=u(v,p.map(P=>A.get(P)??{min:0,max:100,collapsible:!1,collapsed:0}),z);if(!T||T.every((P,K)=>Math.abs(P-v[K])<re))return;const h=b.current;h&&o&&(h.setAttribute("data-snap",""),window.clearTimeout(O.current),O.current=window.setTimeout(()=>h.removeAttribute("data-snap"),240));const L=Object.fromEntries(p.map((P,K)=>[P,T[K]]));s.current=L,S(L),D.current?.(T.map(P=>Math.round(P*100)/100))}}),[i,d,A,_,I,C]),W=n.useCallback(y=>{b.current=y,li(m,y)},[m]);return e.jsxs(Ne.Provider,{value:H,children:[e.jsx("style",{href:"ui-resizable",precedence:"default",children:ci}),e.jsx("div",{ref:W,className:["ui-rsz",j].filter(Boolean).join(" "),"data-direction":i,style:w,...M,children:c})]})}function si({defaultSize:i,minSize:l=0,maxSize:_=100,collapsible:j=!1,collapsedSize:w=0,id:c,className:m,style:M,children:b,...A}){const d=n.useContext(Ne),S=n.useId(),s=c??S,x=ve(l,0,100);d?.configs.set(s,{min:x,max:ve(_,x,100),collapsible:j,collapsed:ve(w,0,x),initial:i}),n.useLayoutEffect(()=>{if(d)return d.register()},[s]);const R=d?.sizes[s]??i,D=d?.configs.get(s),O=!!D?.collapsible&&R!=null&&R<=D.collapsed+re,C=O&&R<=re;return e.jsx("div",{id:s,className:["ui-rsz__panel",m].filter(Boolean).join(" "),[ce]:s,"data-collapsed":O?"":void 0,inert:C||void 0,style:{flex:`${R??1} 1 0px`,...M},...A,children:b})}function ni({withHandle:i=!1,className:l,"aria-label":_,...j}){const w=n.useContext(Ne),c=n.useRef(null),m=n.useRef(null),M=n.useRef({}),[b,A]=n.useState({}),[d,S]=n.useState(!1),s=(w?.direction??"horizontal")==="horizontal";if(n.useLayoutEffect(()=>{const u=c.current;if(!u)return;const o=Ie(u)??void 0,p=oi(u)??void 0;(o!==b.before||p!==b.after)&&A({before:o,after:p})}),!w)return null;const x=b.before?w.configs.get(b.before):void 0,R=b.before?w.sizes[b.before]:void 0,D=()=>s&&!!c.current&&getComputedStyle(c.current).direction==="rtl",O=u=>{const o=c.current,p=o?.parentElement;if(u.button!==0||!o||!p)return;u.preventDefault(),o.focus({preventScroll:!0});const g=p.getBoundingClientRect(),z=s?g.width/(p.offsetWidth||1):g.height/(p.offsetHeight||1),v=[...p.children].filter(T=>T.hasAttribute(ce)).reduce((T,h)=>T+(s?h.offsetWidth:h.offsetHeight),0)*(z||1);m.current={pos:s?u.clientX:u.clientY,px:Math.max(1,v),sizes:w.read(),sign:D()?-1:1},o.setPointerCapture(u.pointerId),S(!0),w.dragging(!0)},C=u=>{const o=m.current;if(!o||!c.current||!o.sizes.length)return;const p=((s?u.clientX:u.clientY)-o.pos)/o.px*100*o.sign;w.resize(c.current,(g,z,v)=>ge(o.sizes,z,v,p))},I=()=>{m.current&&(m.current=null,S(!1),w.dragging(!1))},H=()=>{const u=c.current;u&&w.resize(u,(o,p,g)=>{const z=p[g].collapsible?g:p[g+1].collapsible?g+1:-1;if(z<0)return null;const v=p[z],T=z===g?b.before:b.after,h=z===g?1:-1;if(o[z]<=v.collapsed+re){const L=ve(M.current[T??""]??v.initial??v.min,v.min,v.max);return ge(o,p,g,(L-o[z])*h,!0)}return T&&(M.current[T]=o[z]),ge(o,p,g,(v.collapsed-o[z])*h)},!0)},W=u=>{const o=c.current;if(!o)return;const p=w.step*(u.shiftKey?2:1),g=s?D()?"ArrowRight":"ArrowLeft":"ArrowUp",z=s?D()?"ArrowLeft":"ArrowRight":"ArrowDown";u.key===g||u.key===z?(u.preventDefault(),w.resize(o,(v,T,h)=>ge(v,T,h,u.key===z?p:-p,!0),!0)):u.key==="Home"||u.key==="End"?(u.preventDefault(),w.resize(o,(v,T,h)=>ge(v,T,h,(u.key==="Home"?T[h].min:T[h].max)-v[h],!0),!0)):u.key==="Enter"&&(u.preventDefault(),H())},y=()=>{const u=c.current;u&&w.resize(u,(o,p,g)=>p[g].initial==null?null:ge(o,p,g,p[g].initial-o[g],!0),!0)};return e.jsx("div",{ref:c,className:["ui-rsz__handle",l].filter(Boolean).join(" "),role:"separator",tabIndex:0,"aria-orientation":s?"vertical":"horizontal","aria-label":_??"Resize","aria-controls":b.before,"aria-valuenow":R!=null?Math.round(R):void 0,"aria-valuemin":x?Math.round(x.collapsible?x.collapsed:x.min):0,"aria-valuemax":x?Math.round(x.max):100,"data-dragging":d||void 0,onPointerDown:O,onPointerMove:C,onPointerUp:I,onPointerCancel:I,onLostPointerCapture:I,onDoubleClick:y,onKeyDown:W,...j,children:i&&e.jsx("span",{className:"ui-rsz__grip","aria-hidden":"true"})})}const ve=(i,l,_)=>Math.min(_,Math.max(l,i));function Ie(i){let l=i.previousElementSibling;for(;l&&!l.hasAttribute(ce);)l=l.previousElementSibling;return l?.getAttribute(ce)??null}function oi(i){let l=i.nextElementSibling;for(;l&&!l.hasAttribute(ce);)l=l.nextElementSibling;return l?.getAttribute(ce)??null}function ge(i,l,_,j,w=!1){const c=i.slice();if(Math.abs(j)<re)return c;const m=j>0?_:_+1,M=[];if(j>0)for(let s=_+1;s<i.length;s++)M.push(s);else for(let s=_;s>=0;s--)M.push(s);const b=l[m];let A=Math.abs(j);const d=b.collapsible&&i[m]<=b.collapsed+re&&b.min>b.collapsed;if(d){if(!w&&A<(b.min-b.collapsed)/2)return c;A=Math.max(A,b.min-b.collapsed)}if(A=Math.min(A,b.max-i[m]),A<=re)return c;let S=0;for(const s of M){const x=l[s],R=A-S;if(R<=re)break;const D=Math.max(0,i[s]-x.min),O=!(x.collapsible&&i[s]<=x.collapsed+re);if(s===M[0]&&x.collapsible&&O&&R>D+(x.min-x.collapsed)/2&&i[m]+(i[s]-x.collapsed)<=b.max+re){S+=i[s]-x.collapsed,c[s]=x.collapsed;break}if(!O)continue;const C=Math.min(D,R);c[s]=i[s]-C,S+=C}return d&&S<b.min-b.collapsed-re?i.slice():(c[m]=i[m]+S,c)}function li(i,l){typeof i=="function"?i(l):i&&(i.current=l)}const ci=`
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
`;Z("c",Object.freeze(Object.defineProperty({__proto__:null,ResizableHandle:ni,ResizablePanel:si,ResizablePanelGroup:ai},Symbol.toStringTag,{value:"Module"})));function ui({options:i,value:l,defaultValue:_,onChange:j,size:w="md",variant:c="buttons",fullWidth:m=!1,kind:M="radio",disabled:b=!1,"aria-label":A,"aria-labelledby":d,className:S}){const s=n.useMemo(()=>{const t=new Set;return(Array.isArray(i)?i:[]).filter(a=>!a||a.value==null||t.has(String(a.value))?!1:(t.add(String(a.value)),!0))},[i]),x=w==="sm"||w==="lg"?w:"md",R=c==="tray"||c==="underline"?c:"buttons",[D,O]=n.useState(()=>_??s.find(t=>!t.disabled)?.value),C=l!==void 0?l:D,I=n.useRef(null),H=n.useRef(null),W=n.useRef(null),y=n.useRef(null),u=n.useRef(C);u.current=C;const o=n.useRef(!1),p=n.useRef(0),g=n.useRef(void 0),z=n.useRef(null),v=()=>Array.from(W.current?.querySelectorAll(":scope > .ui-segc__opt")??[]),T=s.findIndex(t=>t.value===C),h=T>=0?T:s.findIndex(t=>!t.disabled),L=t=>{const a=s.find(f=>f.value===t);!a||a.disabled||b||t===u.current||(u.current=t,l===void 0&&O(t),j?.(t))},P=()=>{const t=v();if(!t.length||!W.current)return;const a=getComputedStyle(t[0]),f=parseFloat(a.paddingLeft)+parseFloat(a.paddingRight),E=t.map(N=>N.firstElementChild.offsetWidth+f);m?(W.current.style.setProperty("--ui-segc-min",`${Math.max(...E)}px`),t.forEach(N=>N.style.width="")):t.forEach((N,$)=>N.style.width=`${E[$]}px`)},K=t=>{const a=W.current,f=y.current;if(!a||!f)return;const E=a.querySelector(":scope > .ui-segc__opt[data-active]");if(!E||!E.offsetWidth){f.style.opacity="0";return}let N=E.offsetLeft,$=E.offsetWidth;if(R==="underline"){const ne=E.firstElementChild;N+=ne.offsetLeft,$=ne.offsetWidth}const F=!f.dataset.ready||!t&&!o.current,J=parseFloat(f.style.left)||0;!F&&N!==J&&(f.dataset.dir=N>J?"right":"left"),F&&(f.style.transition="none"),f.style.opacity="1",f.style.left=`${N}px`,f.style.right=`${a.clientWidth-N-$}px`,F&&(f.dataset.ready="1",f.offsetWidth,f.style.transition="")},X=()=>{const t=H.current;if(!t)return;const a=t.scrollWidth-t.clientWidth;I.current?.toggleAttribute("data-overflow",a>1),t.style.setProperty("--ui-segc-fade-l",t.scrollLeft>1?"24px":"0px"),t.style.setProperty("--ui-segc-fade-r",t.scrollLeft<a-1?"24px":"0px")},ae=t=>{const a=H.current,f=W.current,E=f?.querySelector(":scope > .ui-segc__opt[data-active]");if(!a||!f||!E||a.scrollWidth<=a.clientWidth+1)return;const N=f.offsetLeft+E.offsetLeft-(a.clientWidth-E.offsetWidth)/2;a.scrollTo({left:Math.max(0,N),behavior:t?"smooth":"auto"})};n.useLayoutEffect(()=>{const t=W.current,a=H.current;if(!t||!a)return;const f=()=>{P(),K(!1),X()};f();const E=requestAnimationFrame(()=>I.current?.setAttribute("data-ready",""));let N=0;const $=new ResizeObserver(()=>{cancelAnimationFrame(N),N=requestAnimationFrame(f)});return $.observe(a),$.observe(t),t.querySelectorAll(".ui-segc__opt, .ui-segc__content").forEach(F=>$.observe(F)),()=>{$.disconnect(),cancelAnimationFrame(N),cancelAnimationFrame(E)}},[s.length,m,R,x]),n.useLayoutEffect(()=>{if(g.current===C)return;const t=g.current===void 0;g.current=C,t||(o.current=!0,clearTimeout(p.current),p.current=window.setTimeout(()=>o.current=!1,240)),K(!t),ae(!t);const a=W.current;!t&&a&&a.contains(document.activeElement)&&v()[T]?.focus({preventScroll:!0})},[C]),n.useEffect(()=>()=>clearTimeout(p.current),[]);const G=t=>{const a=s.filter(F=>!F.disabled);if(!a.length||b)return;const f=M==="radio"?["ArrowLeft","ArrowUp"]:["ArrowLeft"],E=M==="radio"?["ArrowRight","ArrowDown"]:["ArrowRight"],N=a.findIndex(F=>F.value===u.current);let $;f.includes(t.key)?$=a[(N-1+a.length)%a.length]:E.includes(t.key)?$=a[(N+1)%a.length]:t.key==="Home"?$=a[0]:t.key==="End"&&($=a[a.length-1]),$&&(t.preventDefault(),L($.value),v()[s.indexOf($)]?.focus())},Y=t=>{let a=-1,f=1/0;return v().forEach((E,N)=>{const $=E.getBoundingClientRect(),F=t<$.left?$.left-t:t>$.right?t-$.right:0;F<f&&(f=F,a=N)}),s[a]},U=()=>{z.current=null,I.current?.removeAttribute("data-pressed")},se=t=>{if(b||t.button!==0)return;const a=Y(t.clientX);if(!a||a.disabled)return;const f=t.pointerType==="touch",E=!f||a.value===u.current;if(z.current={id:t.pointerId,touch:f,drag:E,x:t.clientX,moved:!1},E&&I.current?.setAttribute("data-pressed",""),!f){L(a.value);try{t.currentTarget.setPointerCapture(t.pointerId)}catch{}}},te=t=>{const a=z.current;if(!a||a.id!==t.pointerId||!a.moved&&Math.abs(t.clientX-a.x)<(a.touch?8:3)||(a.moved=!0,!a.drag))return;const f=Y(t.clientX);f&&!f.disabled&&L(f.value)},ue=t=>{const a=z.current;if(!(!a||a.id!==t.pointerId)){if(a.touch&&!a.moved){const f=Y(t.clientX);f&&L(f.value)}U()}},q=M==="tabs";return e.jsxs("div",{ref:I,className:["ui-segc",S].filter(Boolean).join(" "),"data-size":x,"data-variant":R,"data-full":m||void 0,"data-disabled":b||void 0,children:[e.jsx("style",{href:"ui-segmented-control-clean",precedence:"default",children:pi}),e.jsx("div",{ref:H,className:"ui-segc__scroller",onScroll:X,children:e.jsxs("div",{ref:W,className:"ui-segc__track",role:q?"tablist":"radiogroup","aria-label":A,"aria-labelledby":d,"aria-disabled":b||void 0,"aria-orientation":q?"horizontal":void 0,onKeyDown:G,onPointerDown:se,onPointerMove:te,onPointerUp:ue,onPointerCancel:U,onLostPointerCapture:U,children:[e.jsx("span",{ref:y,className:"ui-segc__pill","aria-hidden":"true"}),s.map((t,a)=>{const f=a===T,E=t.label??(t.icon?null:String(t.value)),N=di(t.count);return e.jsx("button",{type:"button",className:"ui-segc__opt",role:q?"tab":"radio","aria-checked":q?void 0:f,"aria-selected":q?f:void 0,"aria-controls":q?t.controls:void 0,"aria-label":t.ariaLabel,"data-active":f||void 0,disabled:t.disabled||b,tabIndex:a===h?0:-1,onClick:()=>L(t.value),children:e.jsxs("span",{className:"ui-segc__content",children:[t.icon&&e.jsx("span",{className:"ui-segc__icon",onErrorCapture:$=>$.target.style.visibility="hidden",children:t.icon}),E!=null&&e.jsx("span",{className:"ui-segc__label",dir:"auto",children:E}),N!=null&&N!==""&&e.jsx("span",{className:"ui-segc__count",children:N},String(N)),t.badge!=null&&e.jsx("span",{className:"ui-segc__badge",children:t.badge})]})},String(t.value))})]})})]})}const di=i=>typeof i=="number"?Number.isFinite(i)?i.toLocaleString("en-US"):null:i,pi=`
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
`;Z("s",Object.freeze(Object.defineProperty({__proto__:null,SegmentedControl:ui},Symbol.toStringTag,{value:"Module"})));function hi({options:i,value:l,defaultValue:_,onChange:j,size:w="md",variant:c="tray",fullWidth:m=!1,kind:M="radio",disabled:b=!1,"aria-label":A,"aria-labelledby":d,className:S}){const s=n.useMemo(()=>{const t=new Set;return(Array.isArray(i)?i:[]).filter(a=>!a||a.value==null||t.has(String(a.value))?!1:(t.add(String(a.value)),!0))},[i]),x=w==="sm"||w==="lg"?w:"md",R=c==="underline"?c:"tray",[D,O]=n.useState(()=>_??s.find(t=>!t.disabled)?.value),C=l!==void 0?l:D,I=n.useRef(null),H=n.useRef(null),W=n.useRef(null),y=n.useRef(null),u=n.useRef(C);u.current=C;const o=n.useRef(!1),p=n.useRef(0),g=n.useRef(void 0),z=n.useRef(null),v=()=>Array.from(W.current?.querySelectorAll(":scope > .ui-seg__opt")??[]),T=s.findIndex(t=>t.value===C),h=T>=0?T:s.findIndex(t=>!t.disabled),L=t=>{const a=s.find(f=>f.value===t);!a||a.disabled||b||t===u.current||(u.current=t,l===void 0&&O(t),j?.(t))},P=()=>{const t=v();if(!t.length||!W.current)return;const a=getComputedStyle(t[0]),f=parseFloat(a.paddingLeft)+parseFloat(a.paddingRight),E=t.map(N=>N.firstElementChild.offsetWidth+f);m?(W.current.style.setProperty("--ui-seg-min",`${Math.max(...E)}px`),t.forEach(N=>N.style.width="")):t.forEach((N,$)=>N.style.width=`${E[$]}px`)},K=t=>{const a=W.current,f=y.current;if(!a||!f)return;const E=a.querySelector(":scope > .ui-seg__opt[data-active]");if(!E||!E.offsetWidth){f.style.opacity="0";return}let N=E.offsetLeft,$=E.offsetWidth;if(R==="underline"){const ne=E.firstElementChild;N+=ne.offsetLeft,$=ne.offsetWidth}const F=!f.dataset.ready||!t&&!o.current,J=parseFloat(f.style.left)||0;!F&&N!==J&&(f.dataset.dir=N>J?"right":"left"),F&&(f.style.transition="none"),f.style.opacity="1",f.style.left=`${N}px`,f.style.right=`${a.clientWidth-N-$}px`,F&&(f.dataset.ready="1",f.offsetWidth,f.style.transition="")},X=()=>{const t=H.current;if(!t)return;const a=t.scrollWidth-t.clientWidth;I.current?.toggleAttribute("data-overflow",a>1),t.style.setProperty("--ui-seg-fade-l",t.scrollLeft>1?"24px":"0px"),t.style.setProperty("--ui-seg-fade-r",t.scrollLeft<a-1?"24px":"0px")},ae=t=>{const a=H.current,f=W.current,E=f?.querySelector(":scope > .ui-seg__opt[data-active]");if(!a||!f||!E||a.scrollWidth<=a.clientWidth+1)return;const N=f.offsetLeft+E.offsetLeft-(a.clientWidth-E.offsetWidth)/2;a.scrollTo({left:Math.max(0,N),behavior:t?"smooth":"auto"})};n.useLayoutEffect(()=>{const t=W.current,a=H.current;if(!t||!a)return;const f=()=>{P(),K(!1),X()};f();const E=requestAnimationFrame(()=>I.current?.setAttribute("data-ready",""));let N=0;const $=new ResizeObserver(()=>{cancelAnimationFrame(N),N=requestAnimationFrame(f)});return $.observe(a),$.observe(t),t.querySelectorAll(".ui-seg__opt, .ui-seg__content").forEach(F=>$.observe(F)),()=>{$.disconnect(),cancelAnimationFrame(N),cancelAnimationFrame(E)}},[s.length,m,R,x]),n.useLayoutEffect(()=>{if(g.current===C)return;const t=g.current===void 0;g.current=C,t||(o.current=!0,clearTimeout(p.current),p.current=window.setTimeout(()=>o.current=!1,440)),K(!t),ae(!t);const a=W.current;!t&&a&&a.contains(document.activeElement)&&v()[T]?.focus({preventScroll:!0})},[C]),n.useEffect(()=>()=>clearTimeout(p.current),[]);const G=t=>{const a=s.filter(F=>!F.disabled);if(!a.length||b)return;const f=M==="radio"?["ArrowLeft","ArrowUp"]:["ArrowLeft"],E=M==="radio"?["ArrowRight","ArrowDown"]:["ArrowRight"],N=a.findIndex(F=>F.value===u.current);let $;f.includes(t.key)?$=a[(N-1+a.length)%a.length]:E.includes(t.key)?$=a[(N+1)%a.length]:t.key==="Home"?$=a[0]:t.key==="End"&&($=a[a.length-1]),$&&(t.preventDefault(),L($.value),v()[s.indexOf($)]?.focus())},Y=t=>{let a=-1,f=1/0;return v().forEach((E,N)=>{const $=E.getBoundingClientRect(),F=t<$.left?$.left-t:t>$.right?t-$.right:0;F<f&&(f=F,a=N)}),s[a]},U=()=>{z.current=null,I.current?.removeAttribute("data-pressed")},se=t=>{if(b||t.button!==0)return;const a=Y(t.clientX);if(!a||a.disabled)return;const f=t.pointerType==="touch",E=!f||a.value===u.current;if(z.current={id:t.pointerId,touch:f,drag:E,x:t.clientX,moved:!1},E&&I.current?.setAttribute("data-pressed",""),!f){L(a.value);try{t.currentTarget.setPointerCapture(t.pointerId)}catch{}}},te=t=>{const a=z.current;if(!a||a.id!==t.pointerId||!a.moved&&Math.abs(t.clientX-a.x)<(a.touch?8:3)||(a.moved=!0,!a.drag))return;const f=Y(t.clientX);f&&!f.disabled&&L(f.value)},ue=t=>{const a=z.current;if(!(!a||a.id!==t.pointerId)){if(a.touch&&!a.moved){const f=Y(t.clientX);f&&L(f.value)}U()}},q=M==="tabs";return e.jsxs("div",{ref:I,className:["ui-seg",S].filter(Boolean).join(" "),"data-size":x,"data-variant":R,"data-full":m||void 0,"data-disabled":b||void 0,children:[e.jsx("style",{href:"ui-segmented-control",precedence:"default",children:fi}),e.jsx("div",{ref:H,className:"ui-seg__scroller",onScroll:X,children:e.jsxs("div",{ref:W,className:"ui-seg__track",role:q?"tablist":"radiogroup","aria-label":A,"aria-labelledby":d,"aria-disabled":b||void 0,"aria-orientation":q?"horizontal":void 0,onKeyDown:G,onPointerDown:se,onPointerMove:te,onPointerUp:ue,onPointerCancel:U,onLostPointerCapture:U,children:[e.jsx("span",{ref:y,className:"ui-seg__pill","aria-hidden":"true"}),s.map((t,a)=>{const f=a===T,E=t.label??(t.icon?null:String(t.value)),N=gi(t.count);return e.jsx("button",{type:"button",className:"ui-seg__opt",role:q?"tab":"radio","aria-checked":q?void 0:f,"aria-selected":q?f:void 0,"aria-controls":q?t.controls:void 0,"aria-label":t.ariaLabel,"data-active":f||void 0,disabled:t.disabled||b,tabIndex:a===h?0:-1,onClick:()=>L(t.value),children:e.jsxs("span",{className:"ui-seg__content",children:[t.icon&&e.jsx("span",{className:"ui-seg__icon",onErrorCapture:$=>$.target.style.visibility="hidden",children:t.icon}),E!=null&&e.jsxs("span",{className:"ui-seg__label",dir:"auto",children:[e.jsx("span",{className:"ui-seg__text",children:E}),e.jsx("span",{className:"ui-seg__text ui-seg__text-bold","aria-hidden":"true",children:E})]}),N!=null&&N!==""&&e.jsx("span",{className:"ui-seg__count",children:N},String(N)),t.badge!=null&&e.jsx("span",{className:"ui-seg__badge",children:t.badge})]})},String(t.value))})]})})]})}const gi=i=>typeof i=="number"?Number.isFinite(i)?i.toLocaleString("en-US"):null:i,fi=`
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
`;Z("d",Object.freeze(Object.defineProperty({__proto__:null,SegmentedControl:hi},Symbol.toStringTag,{value:"Module"})));function bi({options:i,value:l,defaultValue:_=null,onChange:j,placeholder:w="Choose…",label:c,hint:m,error:M,optional:b=!1,size:A="md",disabled:d=!1,name:S,required:s,id:x,className:R,"aria-label":D,ref:O}){const C=n.useId(),I=x??`${C}-trigger`,H=`${C}-list`,W=`${C}-label`,y=`${C}-message`,u=r=>`${C}-option-${r}`,[o,p]=n.useState(_),g=l!==void 0?l:o,z=i.find(r=>r.value===g)??null,[v,T]=n.useState(!1),[h,L]=n.useState(-1),[P,K]=n.useState(null),[X,ae]=n.useState(null),G=n.useRef(null),Y=n.useRef(null),U=n.useRef({text:"",at:0}),se=!!M,te=_e(M)?M:_e(m)?m:null,ue=mi.includes(A)?A:"md",q=r=>r>=0&&r<i.length&&!i[r].disabled,t=()=>i.findIndex(r=>!r.disabled),a=()=>{for(let r=i.length-1;r>=0;r--)if(!i[r].disabled)return r;return-1},f=(r,k)=>{for(let B=r+k;B>=0&&B<i.length;B+=k)if(!i[B].disabled)return B;return r},E=r=>{if(d||!i.length)return;const k=i.findIndex(B=>B.value===g);L(q(k)?k:t()),T(!0)},N=(r=!0)=>{T(!1),ae(null),K(null),r&&G.current?.focus({preventScroll:!0})},$=r=>{if(!q(r))return;const k=i[r];l===void 0&&p(k.value),k.value!==g&&j?.(k.value,k),N()},F=()=>{const r=G.current;if(!r)return;const k=r.getBoundingClientRect(),B=4,Q=8,oe=window.innerHeight-k.bottom-B-Q,ee=k.top-B-Q,V=Math.min(Y.current?.scrollHeight??280,288),de=oe<Math.min(V,160)&&ee>oe,fe=Math.max(k.width,180),Ae=Math.min(Math.max(Q,k.left),window.innerWidth-fe-Q);K({top:de?k.top-B:k.bottom+B,left:Ae,width:fe,maxHeight:Math.max(120,Math.min(288,de?ee:oe)),up:de})};n.useLayoutEffect(()=>{if(!v)return;const r=Y.current;r&&"showPopover"in r&&!r.matches(":popover-open")&&r.showPopover(),F();const k=()=>F();return window.addEventListener("resize",k),window.addEventListener("scroll",k,!0),()=>{window.removeEventListener("resize",k),window.removeEventListener("scroll",k,!0),r&&"hidePopover"in r&&r.matches(":popover-open")&&r.hidePopover()}},[v]),n.useEffect(()=>{if(!v)return;const r=k=>{const B=k.target;G.current?.contains(B)||Y.current?.contains(B)||N(!1)};return document.addEventListener("pointerdown",r,!0),()=>document.removeEventListener("pointerdown",r,!0)},[v]),n.useLayoutEffect(()=>{if(!v||h<0)return;const r=Y.current?.querySelector(`[data-index="${h}"]`);r&&(ae({top:r.offsetTop,height:r.offsetHeight}),r.scrollIntoView({block:"nearest"}))},[h,v,P]);const J=r=>{const k=Date.now();U.current.text=k-U.current.at>700?r:U.current.text+r,U.current.at=k;const B=U.current.text.toLowerCase(),Q=v?h:i.findIndex(V=>V.value===g),ee=[...i.keys()].map(V=>(V+Q+(B.length===1?1:0)+i.length)%i.length).find(V=>q(V)&&i[V].label.toLowerCase().startsWith(B));ee!==void 0&&(v?L(ee):$(ee))},ne=r=>{if(!d){if(!v){r.key==="ArrowDown"||r.key==="ArrowUp"||r.key==="Enter"||r.key===" "?(r.preventDefault(),E()):r.key.length===1&&!r.metaKey&&!r.ctrlKey&&!r.altKey&&J(r.key);return}switch(r.key){case"ArrowDown":r.preventDefault(),L(k=>f(k,1));break;case"ArrowUp":r.preventDefault(),L(k=>f(k,-1));break;case"Home":case"PageUp":r.preventDefault(),L(t());break;case"End":case"PageDown":r.preventDefault(),L(a());break;case"Enter":case" ":r.preventDefault(),r.key===" "&&Date.now()-U.current.at<700?J(" "):$(h);break;case"Escape":r.preventDefault(),N();break;case"Tab":N(!1);break;default:r.key.length===1&&!r.metaKey&&!r.ctrlKey&&!r.altKey&&J(r.key)}}};return e.jsxs("div",{className:["ui-selc",R].filter(Boolean).join(" "),"data-size":ue,"data-open":v||void 0,"data-invalid":se||void 0,"data-disabled":d||void 0,children:[e.jsx("style",{href:"ui-select-clean",precedence:"default",children:_i}),c!=null&&e.jsxs("div",{className:"ui-selc__head",children:[e.jsx("label",{className:"ui-selc__label",id:W,htmlFor:I,children:c}),b&&e.jsx("span",{className:"ui-selc__optional",children:"Optional"})]}),e.jsxs("button",{ref:r=>{G.current=r,typeof O=="function"?O(r):O&&(O.current=r)},id:I,type:"button",className:"ui-selc__trigger",role:"combobox","aria-haspopup":"listbox","aria-expanded":v,"aria-controls":H,"aria-activedescendant":v&&h>=0?u(h):void 0,"aria-label":D,"aria-labelledby":D?void 0:c!=null?`${W} ${I}`:void 0,"aria-describedby":te?y:void 0,"aria-invalid":se||void 0,"aria-required":s||void 0,disabled:d,onClick:()=>v?N():E(),onKeyDown:ne,children:[z?.icon&&e.jsx("span",{className:"ui-selc__icon","aria-hidden":"true",children:z.icon}),e.jsx("span",{className:"ui-selc__value","data-empty":z?void 0:"",title:z?.label,children:z?z.label:w}),e.jsx("span",{className:"ui-selc__chevron","aria-hidden":"true",children:e.jsx(xi,{})})]}),S&&e.jsx("input",{type:"hidden",name:S,value:g??""}),v&&e.jsxs("div",{ref:Y,id:H,className:"ui-selc__list",role:"listbox","aria-labelledby":c!=null?W:void 0,"aria-label":c==null?D??w:void 0,popover:"manual","data-up":P?.up||void 0,style:P?{top:P.up?void 0:P.top,bottom:P.up?window.innerHeight-P.top:void 0,left:P.left,width:P.width,maxHeight:P.maxHeight}:void 0,onPointerLeave:()=>L(-1),children:[X&&e.jsx("span",{className:"ui-selc__glow","aria-hidden":"true",style:{transform:`translateY(${X.top}px)`,height:X.height}}),i.map((r,k)=>e.jsxs("div",{id:u(k),className:"ui-selc__option",role:"option","data-index":k,"aria-selected":r.value===g,"aria-disabled":r.disabled||void 0,"data-active":k===h||void 0,onPointerMove:()=>r.disabled||k===h||L(k),onPointerDown:B=>B.preventDefault(),onClick:()=>$(k),children:[r.icon&&e.jsx("span",{className:"ui-selc__icon","aria-hidden":"true",children:r.icon}),e.jsxs("span",{className:"ui-selc__text",children:[e.jsx("span",{className:"ui-selc__option-label",children:r.label}),r.description&&e.jsx("span",{className:"ui-selc__option-hint",children:r.description})]}),e.jsx("span",{className:"ui-selc__check","aria-hidden":"true",children:r.value===g&&e.jsx(vi,{})})]},r.value))]}),te&&e.jsx("p",{className:"ui-selc__message",id:y,"aria-live":_e(M)?"polite":void 0,children:te},_e(M)?"error":"hint")]})}const mi=["sm","md","lg"],_e=i=>i!=null&&typeof i!="boolean"&&i!=="";function xi(){return e.jsx("svg",{viewBox:"0 0 24 24",width:"14",height:"14",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:e.jsx("path",{d:"m7 10 5 5 5-5"})})}function vi(){return e.jsx("svg",{viewBox:"0 0 24 24",width:"14",height:"14",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:e.jsx("path",{className:"ui-selc__tick",d:"M5 12.5 9.5 17 19 7",pathLength:1})})}const _i=`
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
`;Z("e",Object.freeze(Object.defineProperty({__proto__:null,Select:bi},Symbol.toStringTag,{value:"Module"})));function wi({options:i,value:l,defaultValue:_=null,onChange:j,placeholder:w="Choose…",label:c,hint:m,error:M,optional:b=!1,size:A="md",disabled:d=!1,name:S,required:s,id:x,className:R,"aria-label":D,ref:O}){const C=n.useId(),I=x??`${C}-trigger`,H=`${C}-list`,W=`${C}-label`,y=`${C}-message`,u=r=>`${C}-option-${r}`,[o,p]=n.useState(_),g=l!==void 0?l:o,z=i.find(r=>r.value===g)??null,[v,T]=n.useState(!1),[h,L]=n.useState(-1),[P,K]=n.useState(null),[X,ae]=n.useState(null),G=n.useRef(null),Y=n.useRef(null),U=n.useRef({text:"",at:0}),se=!!M,te=we(M)?M:we(m)?m:null,ue=yi.includes(A)?A:"md",q=r=>r>=0&&r<i.length&&!i[r].disabled,t=()=>i.findIndex(r=>!r.disabled),a=()=>{for(let r=i.length-1;r>=0;r--)if(!i[r].disabled)return r;return-1},f=(r,k)=>{for(let B=r+k;B>=0&&B<i.length;B+=k)if(!i[B].disabled)return B;return r},E=r=>{if(d||!i.length)return;const k=i.findIndex(B=>B.value===g);L(q(k)?k:t()),T(!0)},N=(r=!0)=>{T(!1),ae(null),K(null),r&&G.current?.focus({preventScroll:!0})},$=r=>{if(!q(r))return;const k=i[r];l===void 0&&p(k.value),k.value!==g&&j?.(k.value,k),N()},F=()=>{const r=G.current;if(!r)return;const k=r.getBoundingClientRect(),B=4,Q=8,oe=window.innerHeight-k.bottom-B-Q,ee=k.top-B-Q,V=Math.min(Y.current?.scrollHeight??280,288),de=oe<Math.min(V,160)&&ee>oe,fe=Math.max(k.width,180),Ae=Math.min(Math.max(Q,k.left),window.innerWidth-fe-Q);K({top:de?k.top-B:k.bottom+B,left:Ae,width:fe,maxHeight:Math.max(120,Math.min(288,de?ee:oe)),up:de})};n.useLayoutEffect(()=>{if(!v)return;const r=Y.current;r&&"showPopover"in r&&!r.matches(":popover-open")&&r.showPopover(),F();const k=()=>F();return window.addEventListener("resize",k),window.addEventListener("scroll",k,!0),()=>{window.removeEventListener("resize",k),window.removeEventListener("scroll",k,!0),r&&"hidePopover"in r&&r.matches(":popover-open")&&r.hidePopover()}},[v]),n.useEffect(()=>{if(!v)return;const r=k=>{const B=k.target;G.current?.contains(B)||Y.current?.contains(B)||N(!1)};return document.addEventListener("pointerdown",r,!0),()=>document.removeEventListener("pointerdown",r,!0)},[v]),n.useLayoutEffect(()=>{if(!v||h<0)return;const r=Y.current?.querySelector(`[data-index="${h}"]`);r&&(ae({top:r.offsetTop,height:r.offsetHeight}),r.scrollIntoView({block:"nearest"}))},[h,v,P]);const J=r=>{const k=Date.now();U.current.text=k-U.current.at>700?r:U.current.text+r,U.current.at=k;const B=U.current.text.toLowerCase(),Q=v?h:i.findIndex(V=>V.value===g),ee=[...i.keys()].map(V=>(V+Q+(B.length===1?1:0)+i.length)%i.length).find(V=>q(V)&&i[V].label.toLowerCase().startsWith(B));ee!==void 0&&(v?L(ee):$(ee))},ne=r=>{if(!d){if(!v){r.key==="ArrowDown"||r.key==="ArrowUp"||r.key==="Enter"||r.key===" "?(r.preventDefault(),E()):r.key.length===1&&!r.metaKey&&!r.ctrlKey&&!r.altKey&&J(r.key);return}switch(r.key){case"ArrowDown":r.preventDefault(),L(k=>f(k,1));break;case"ArrowUp":r.preventDefault(),L(k=>f(k,-1));break;case"Home":case"PageUp":r.preventDefault(),L(t());break;case"End":case"PageDown":r.preventDefault(),L(a());break;case"Enter":case" ":r.preventDefault(),r.key===" "&&Date.now()-U.current.at<700?J(" "):$(h);break;case"Escape":r.preventDefault(),N();break;case"Tab":N(!1);break;default:r.key.length===1&&!r.metaKey&&!r.ctrlKey&&!r.altKey&&J(r.key)}}};return e.jsxs("div",{className:["ui-sel",R].filter(Boolean).join(" "),"data-size":ue,"data-open":v||void 0,"data-invalid":se||void 0,"data-disabled":d||void 0,children:[e.jsx("style",{href:"ui-select",precedence:"default",children:ji}),c!=null&&e.jsxs("div",{className:"ui-sel__head",children:[e.jsx("label",{className:"ui-sel__label",id:W,htmlFor:I,children:c}),b&&e.jsx("span",{className:"ui-sel__optional",children:"Optional"})]}),e.jsxs("button",{ref:r=>{G.current=r,typeof O=="function"?O(r):O&&(O.current=r)},id:I,type:"button",className:"ui-sel__trigger",role:"combobox","aria-haspopup":"listbox","aria-expanded":v,"aria-controls":H,"aria-activedescendant":v&&h>=0?u(h):void 0,"aria-label":D,"aria-labelledby":D?void 0:c!=null?`${W} ${I}`:void 0,"aria-describedby":te?y:void 0,"aria-invalid":se||void 0,"aria-required":s||void 0,disabled:d,onClick:()=>v?N():E(),onKeyDown:ne,children:[z?.icon&&e.jsx("span",{className:"ui-sel__icon","aria-hidden":"true",children:z.icon}),e.jsx("span",{className:"ui-sel__value","data-empty":z?void 0:"",title:z?.label,children:z?z.label:w}),e.jsx("span",{className:"ui-sel__chevron","aria-hidden":"true",children:e.jsx(ki,{})})]}),S&&e.jsx("input",{type:"hidden",name:S,value:g??""}),v&&e.jsxs("div",{ref:Y,id:H,className:"ui-sel__list",role:"listbox","aria-labelledby":c!=null?W:void 0,"aria-label":c==null?D??w:void 0,popover:"manual","data-up":P?.up||void 0,style:P?{top:P.up?void 0:P.top,bottom:P.up?window.innerHeight-P.top:void 0,left:P.left,width:P.width,maxHeight:P.maxHeight}:void 0,onPointerLeave:()=>L(-1),children:[X&&e.jsx("span",{className:"ui-sel__glow","aria-hidden":"true",style:{transform:`translateY(${X.top}px)`,height:X.height}}),i.map((r,k)=>e.jsxs("div",{id:u(k),className:"ui-sel__option",role:"option","data-index":k,"aria-selected":r.value===g,"aria-disabled":r.disabled||void 0,"data-active":k===h||void 0,onPointerMove:()=>r.disabled||k===h||L(k),onPointerDown:B=>B.preventDefault(),onClick:()=>$(k),children:[r.icon&&e.jsx("span",{className:"ui-sel__icon","aria-hidden":"true",children:r.icon}),e.jsxs("span",{className:"ui-sel__text",children:[e.jsx("span",{className:"ui-sel__option-label",children:r.label}),r.description&&e.jsx("span",{className:"ui-sel__option-hint",children:r.description})]}),e.jsx("span",{className:"ui-sel__check","aria-hidden":"true",children:r.value===g&&e.jsx(zi,{})})]},r.value))]}),te&&e.jsx("p",{className:"ui-sel__message",id:y,"aria-live":we(M)?"polite":void 0,children:te},we(M)?"error":"hint")]})}const yi=["sm","md","lg"],we=i=>i!=null&&typeof i!="boolean"&&i!=="";function ki(){return e.jsx("svg",{viewBox:"0 0 24 24",width:"14",height:"14",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:e.jsx("path",{d:"m7 10 5 5 5-5"})})}function zi(){return e.jsx("svg",{viewBox:"0 0 24 24",width:"14",height:"14",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:e.jsx("path",{className:"ui-sel__tick",d:"M5 12.5 9.5 17 19 7",pathLength:1})})}const ji=`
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
`;Z("f",Object.freeze(Object.defineProperty({__proto__:null,Select:wi},Symbol.toStringTag,{value:"Module"})));function Si({orientation:i="horizontal",decorative:l=!0,label:_,className:j,...w}){const c=i==="vertical",m=!c&&_!=null&&_!==!1&&_!=="",M=m&&(typeof _=="string"||typeof _=="number")?String(_):void 0,b=l?m?{}:{role:"none"}:{role:"separator","aria-orientation":c?"vertical":void 0,"aria-label":M};return e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-separator-clean",precedence:"default",children:Ni}),e.jsx("div",{className:["ui-sepc",j].filter(Boolean).join(" "),"data-orientation":c?"vertical":"horizontal","data-label":m?"":void 0,...b,...w,children:m&&e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"ui-sepc__line","aria-hidden":"true"}),e.jsx("span",{className:"ui-sepc__label",children:_}),e.jsx("span",{className:"ui-sepc__line","aria-hidden":"true"})]})})]})}const Ni=`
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
`;Z("g",Object.freeze(Object.defineProperty({__proto__:null,Separator:Si},Symbol.toStringTag,{value:"Module"})));function Ci({orientation:i="horizontal",decorative:l=!0,label:_,className:j,...w}){const c=i==="vertical",m=!c&&_!=null&&_!==!1&&_!=="",M=m&&(typeof _=="string"||typeof _=="number")?String(_):void 0,b=l?m?{}:{role:"none"}:{role:"separator","aria-orientation":c?"vertical":void 0,"aria-label":M};return e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-separator",precedence:"default",children:Mi}),e.jsx("div",{className:["ui-sep",j].filter(Boolean).join(" "),"data-orientation":c?"vertical":"horizontal","data-label":m?"":void 0,...b,...w,children:m&&e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"ui-sep__line","aria-hidden":"true"}),e.jsx("span",{className:"ui-sep__label",children:_}),e.jsx("span",{className:"ui-sep__line","aria-hidden":"true"})]})})]})}const Mi=`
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
`;Z("h",Object.freeze(Object.defineProperty({__proto__:null,Separator:Ci},Symbol.toStringTag,{value:"Module"})));function Ai({width:i="100%",height:l=12,radius:_,line:j,className:w,style:c,...m}){const M=e.jsx("span",{...j?{}:m,className:["ui-sklc",j?null:w].filter(Boolean).join(" "),style:{width:i,height:l,borderRadius:_,...j?null:c},"aria-hidden":"true"});return e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-skeleton-clean",precedence:"default",children:Pe}),j?e.jsx("span",{...m,className:["ui-sklc__line",w].filter(Boolean).join(" "),style:{height:j===!0?"1lh":j,...c},"aria-hidden":"true",children:M}):M]})}function Ri({label:i="Loading",className:l,children:_,...j}){return e.jsxs("div",{...j,className:["ui-sklc-loading",l].filter(Boolean).join(" "),role:"status","aria-busy":"true","aria-label":i,children:[e.jsx("style",{href:"ui-skeleton-clean",precedence:"default",children:Pe}),_]})}const Pe=`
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
`;Z("i",Object.freeze(Object.defineProperty({__proto__:null,Loading:Ri,Skeleton:Ai},Symbol.toStringTag,{value:"Module"})));function Li({width:i="100%",height:l=12,radius:_,line:j,className:w,style:c,...m}){const M=e.jsx("span",{...j?{}:m,className:["ui-skl",j?null:w].filter(Boolean).join(" "),style:{width:i,height:l,borderRadius:_,...j?null:c},"aria-hidden":"true"});return e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-skeleton",precedence:"default",children:De}),j?e.jsx("span",{...m,className:["ui-skl__line",w].filter(Boolean).join(" "),style:{height:j===!0?"1lh":j,...c},"aria-hidden":"true",children:M}):M]})}function $i({label:i="Loading",className:l,children:_,...j}){return e.jsxs("div",{...j,className:["ui-skl-loading",l].filter(Boolean).join(" "),role:"status","aria-busy":"true","aria-label":i,children:[e.jsx("style",{href:"ui-skeleton",precedence:"default",children:De}),_]})}const De=`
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
`;Z("j",Object.freeze(Object.defineProperty({__proto__:null,Loading:$i,Skeleton:Li},Symbol.toStringTag,{value:"Module"})));const Ce=["No signal","Weak signal","Good signal","Strong signal"],ye=i=>{const l=Math.round(Number(i));return Number.isFinite(l)?Math.min(3,Math.max(0,l)):0},Ei=i=>/^\p{Lu}\p{Ll}/u.test(i)?i.charAt(0).toLowerCase()+i.slice(1):i;function Ti({title:i="Smart recommendation",options:l,onAccept:_,onUndo:j,defaultOpen:w=!0,className:c}){const[m,M]=n.useState(0),[b,A]=n.useState(null),[d,S]=n.useState(w),[s,x]=n.useState(!1),R=n.useRef(null),[D,O]=n.useState(!1);n.useLayoutEffect(()=>{const o=R.current,p=o?.querySelector(".ui-src__menu"),g=o?.closest(".ui-src");if(!s||!o||!p||!g||getComputedStyle(o).position==="static")return O(!1);O(o.getBoundingClientRect().right-p.offsetWidth<g.getBoundingClientRect().left-24)},[s]),n.useEffect(()=>{if(!s)return;const o=g=>!R.current?.contains(g.target)&&x(!1),p=g=>g.key==="Escape"&&x(!1);return window.addEventListener("pointerdown",o),window.addEventListener("keydown",p),()=>{window.removeEventListener("pointerdown",o),window.removeEventListener("keydown",p)}},[s]);const C=m<l.length?m:0,I=l[C];if(!I)return null;const H=C===0,W=b===C,y=ye(I.signal),u=`Accept ${Ei(String(I.label))}`;return e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-smart-recommendation-clean",precedence:"default",children:Pi}),e.jsxs("section",{className:["ui-src",c].filter(Boolean).join(" "),"aria-label":i,"data-accepted":W||void 0,children:[e.jsxs("button",{type:"button",className:"ui-src__head","aria-expanded":d,onClick:()=>S(o=>!o),children:[e.jsx(Ii,{}),e.jsx("span",{className:"ui-src__title",dir:"auto",title:i,children:i}),!H&&e.jsx("span",{className:"ui-src__pill",children:"Alternative"}),e.jsx("span",{className:"ui-src__chevron",children:e.jsx(ke,{d:"m4.5 6.25 3.5 3.5 3.5-3.5"})})]}),e.jsx("div",{className:"ui-src__body","data-open":d||void 0,inert:!d,children:e.jsx("p",{className:"ui-src__reason",dir:"auto",children:I.reason},C)}),e.jsxs("footer",{className:"ui-src__foot",children:[e.jsxs("span",{className:"ui-src__signal","data-level":y,title:Ce[y],children:[e.jsx("span",{className:"ui-src__bars","aria-hidden":"true",children:[1,2,3].map(o=>e.jsx("span",{"data-on":y>=o||void 0},o))}),Ce[y]]}),e.jsxs("div",{className:"ui-src__actions",children:[l.length>1&&!W&&e.jsxs("div",{className:"ui-src__alt",ref:R,children:[e.jsxs("button",{type:"button",className:"ui-src__btn ui-src__btn--icon","aria-haspopup":"menu","aria-expanded":s,onClick:()=>x(o=>!o),children:[e.jsx(ke,{d:"M5 12.5v-9M2.75 5.75 5 3.5l2.25 2.25M11 3.5v9M8.75 10.25 11 12.5l2.25-2.25"}),"Alternatives"]}),s&&e.jsx("div",{className:"ui-src__menu",role:"menu","data-flip":D||void 0,children:l.map((o,p)=>e.jsxs("button",{type:"button",role:"menuitemradio","aria-checked":p===C,className:"ui-src__option",onClick:()=>{M(p),x(!1),S(!0)},children:[e.jsxs("span",{className:"ui-src__option-label",children:[e.jsx("span",{className:"ui-src__option-name",dir:"auto",title:o.label,children:o.label}),p===0&&e.jsx("span",{className:"ui-src__tag",children:"Recommended"})]}),e.jsx("span",{className:"ui-src__mini","data-level":ye(o.signal),"aria-label":Ce[ye(o.signal)],children:[1,2,3].map(g=>e.jsx("span",{"data-on":ye(o.signal)>=g||void 0},g))})]},`${o.id}-${p}`))})]}),W?e.jsxs(e.Fragment,{children:[e.jsxs("span",{className:"ui-src__done",role:"status",children:[e.jsx(ke,{d:"m3.5 8.5 3 3 6-7"}),e.jsxs("span",{className:"ui-src__done-text",title:`${I.label} accepted`,children:[e.jsx("bdi",{children:I.label})," accepted"]})]}),e.jsxs("button",{type:"button",className:"ui-src__btn ui-src__btn--icon",onClick:()=>{A(null),j?.(I)},children:[e.jsx(ke,{d:"M3.5 6.5h6.25a2.75 2.75 0 0 1 0 5.5H8M5.75 4.25 3.5 6.5l2.25 2.25"}),"Undo"]})]}):e.jsx("button",{type:"button",className:"ui-src__btn ui-src__btn--primary",title:u,onClick:()=>{A(C),x(!1),_?.(I)},children:e.jsx("span",{className:"ui-src__btn-text",children:u})})]})]})]})]})}const Ii=()=>e.jsxs("svg",{viewBox:"0 0 16 16",className:"ui-src__mark","aria-hidden":"true",children:[e.jsx("path",{d:"M6.5 2.2c.2 0 .36.14.4.33.53 2.6 1.4 3.48 4 4.02a.4.4 0 0 1 0 .79c-2.6.53-3.47 1.4-4 4a.4.4 0 0 1-.8 0c-.53-2.6-1.4-3.47-4-4a.4.4 0 0 1 0-.79c2.6-.54 3.47-1.42 4-4.02a.4.4 0 0 1 .4-.33Z"}),e.jsx("path",{d:"M12 9.6c.12 0 .22.08.25.2.28 1.3.72 1.75 2.03 2.03a.25.25 0 0 1 0 .49c-1.31.28-1.75.72-2.03 2.03a.25.25 0 0 1-.5 0c-.28-1.31-.72-1.75-2.03-2.03a.25.25 0 0 1 0-.49c1.31-.28 1.75-.73 2.03-2.03a.25.25 0 0 1 .25-.2Z"})]}),ke=({d:i})=>e.jsx("svg",{viewBox:"0 0 16 16",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.1",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:e.jsx("path",{d:i})}),Pi=`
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
`;Z("k",Object.freeze(Object.defineProperty({__proto__:null,SmartRecommendation:Ti},Symbol.toStringTag,{value:"Module"})));const Me=["No signal","Weak signal","Good signal","Strong signal"],ze=i=>{const l=Math.round(Number(i));return Number.isFinite(l)?Math.min(3,Math.max(0,l)):0},Di=i=>/^\p{Lu}\p{Ll}/u.test(i)?i.charAt(0).toLowerCase()+i.slice(1):i;function Oi({title:i="Smart recommendation",options:l,onAccept:_,onUndo:j,defaultOpen:w=!0,className:c}){const[m,M]=n.useState(0),[b,A]=n.useState(null),[d,S]=n.useState(w),[s,x]=n.useState(!1),R=n.useRef(null),[D,O]=n.useState(!1);n.useLayoutEffect(()=>{const o=R.current,p=o?.querySelector(".ui-sr__menu"),g=o?.closest(".ui-sr");if(!s||!o||!p||!g||getComputedStyle(o).position==="static")return O(!1);O(o.getBoundingClientRect().right-p.offsetWidth<g.getBoundingClientRect().left-24)},[s]),n.useEffect(()=>{if(!s)return;const o=g=>!R.current?.contains(g.target)&&x(!1),p=g=>g.key==="Escape"&&x(!1);return window.addEventListener("pointerdown",o),window.addEventListener("keydown",p),()=>{window.removeEventListener("pointerdown",o),window.removeEventListener("keydown",p)}},[s]);const C=m<l.length?m:0,I=l[C];if(!I)return null;const H=C===0,W=b===C,y=ze(I.signal),u=`Accept ${Di(String(I.label))}`;return e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-smart-recommendation",precedence:"default",children:Bi}),e.jsxs("section",{className:["ui-sr",c].filter(Boolean).join(" "),"aria-label":i,"data-accepted":W||void 0,children:[e.jsxs("div",{className:"ui-sr__card",children:[e.jsxs("button",{type:"button",className:"ui-sr__head","aria-expanded":d,onClick:()=>S(o=>!o),children:[e.jsx(Wi,{}),e.jsx("span",{className:"ui-sr__title",dir:"auto",title:i,children:i}),!H&&e.jsx("span",{className:"ui-sr__pill",children:"Alternative"}),e.jsx("span",{className:"ui-sr__chevron",children:e.jsx(Oe,{d:"m4.5 6.25 3.5 3.5 3.5-3.5"})})]}),e.jsx("div",{className:"ui-sr__body","data-open":d||void 0,inert:!d,children:e.jsx("p",{className:"ui-sr__reason",dir:"auto",children:I.reason},C)})]}),e.jsxs("footer",{className:"ui-sr__foot",children:[e.jsxs("span",{className:"ui-sr__signal","data-level":y,title:Me[y],children:[e.jsx("span",{className:"ui-sr__bars","aria-hidden":"true",children:[1,2,3].map(o=>e.jsx("span",{"data-on":y>=o||void 0},o))}),Me[y]]}),e.jsxs("div",{className:"ui-sr__actions",children:[l.length>1&&!W&&e.jsxs("div",{className:"ui-sr__alt",ref:R,children:[e.jsx("button",{type:"button",className:"ui-sr__btn","aria-haspopup":"menu","aria-expanded":s,onClick:()=>x(o=>!o),children:"Alternatives"}),s&&e.jsx("div",{className:"ui-sr__menu",role:"menu","data-flip":D||void 0,children:l.map((o,p)=>e.jsxs("button",{type:"button",role:"menuitemradio","aria-checked":p===C,className:"ui-sr__option",onClick:()=>{M(p),x(!1),S(!0)},children:[e.jsxs("span",{className:"ui-sr__option-label",children:[e.jsx("span",{className:"ui-sr__option-name",dir:"auto",title:o.label,children:o.label}),p===0&&e.jsx("span",{className:"ui-sr__tag",children:"Recommended"})]}),e.jsx("span",{className:"ui-sr__mini","data-level":ze(o.signal),"aria-label":Me[ze(o.signal)],children:[1,2,3].map(g=>e.jsx("span",{"data-on":ze(o.signal)>=g||void 0},g))})]},`${o.id}-${p}`))})]}),W?e.jsxs(e.Fragment,{children:[e.jsxs("span",{className:"ui-sr__done",role:"status",children:[e.jsx(Oe,{d:"m3.5 8.5 3 3 6-7",size:14}),e.jsxs("span",{className:"ui-sr__done-text",title:`${I.label} accepted`,children:[e.jsx("bdi",{children:I.label})," accepted"]})]}),e.jsx("button",{type:"button",className:"ui-sr__btn",onClick:()=>{A(null),j?.(I)},children:"Undo"})]}):e.jsx("button",{type:"button",className:"ui-sr__btn ui-sr__btn--primary",title:u,onClick:()=>{A(C),x(!1),_?.(I)},children:e.jsx("span",{className:"ui-sr__btn-text",children:u})})]})]})]})]})}const Wi=()=>e.jsxs("svg",{className:"ui-sr__spark",viewBox:"0 0 16 16",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.4",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[e.jsx("path",{d:"M9 3.5H4A1.5 1.5 0 0 0 2.5 5v7A1.5 1.5 0 0 0 4 13.5h7a1.5 1.5 0 0 0 1.5-1.5V8"}),e.jsx("path",{d:"M12.5 1.5v4M10.5 3.5h4"})]}),Oe=({d:i,size:l=16})=>e.jsx("svg",{viewBox:"0 0 16 16",width:l,height:l,fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:e.jsx("path",{d:i})}),Bi=`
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
`;Z("l",Object.freeze(Object.defineProperty({__proto__:null,SmartRecommendation:Oi},Symbol.toStringTag,{value:"Module"})));function Fi({size:i=14,label:l,className:_,...j}){return e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-spinner-clean",precedence:"default",children:Hi}),e.jsxs("svg",{...j,className:["ui-spnc",_].filter(Boolean).join(" "),viewBox:"0 0 16 16",width:i,height:i,...l?{role:"status","aria-label":l}:{"aria-hidden":!0},children:[e.jsx("circle",{cx:"8",cy:"8",r:"6",fill:"none",stroke:"currentColor",strokeOpacity:"0.18",strokeWidth:"1.8"}),e.jsx("path",{d:"M8 2a6 6 0 0 1 6 6",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round"})]})]})}const Hi=`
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
`;Z("m",Object.freeze(Object.defineProperty({__proto__:null,Spinner:Fi},Symbol.toStringTag,{value:"Module"})));function Ui({size:i=14,label:l,className:_,...j}){return e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-spinner",precedence:"default",children:qi}),e.jsxs("svg",{...j,className:["ui-spn",_].filter(Boolean).join(" "),viewBox:"0 0 16 16",width:i,height:i,...l?{role:"status","aria-label":l}:{"aria-hidden":!0},children:[e.jsx("circle",{cx:"8",cy:"8",r:"6",fill:"none",stroke:"currentColor",strokeOpacity:"0.2",strokeWidth:"2"}),e.jsx("path",{d:"M8 2a6 6 0 0 1 6 6",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round"})]})]})}const qi=`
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
`;Z("n",Object.freeze(Object.defineProperty({__proto__:null,Spinner:Ui},Symbol.toStringTag,{value:"Module"})))})}}));
