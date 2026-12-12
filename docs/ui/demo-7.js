System.register(["./runtime.js"],(function(e1,O2){"use strict";var i,e;return{setters:[f1=>{i=f1.r,e=f1.j}],execute:(function(){const f1=[1,-.84,1.12],R1=[0,.42,.18],T1=(r,o)=>o>0?(r%o+o)%o:0,g1=(r,o,d)=>Math.min(d,Math.max(o,r)),B1=r=>(typeof Intl.Segmenter=="function"?new Intl.Segmenter().segment(r)[Symbol.iterator]().next().value?.segment:Array.from(r)[0])??"",O1=/^(jr|sr|i{1,3}|iv|v|vi|phd|md|esq)\.?,?$/i,D1=r=>{const o=r.split(/\s+/).filter(Boolean),d=o.filter(u=>/^\p{L}/u.test(u)),z=d.length?d:o,L=z.length>1?z.filter((u,M)=>M===0||!O1.test(u)):z;return(L.length>1?[L[0],L[L.length-1]]:L).map(u=>B1(u).toUpperCase()).join("")||"?"},x1=r=>{const o=r.currentTarget,d=o.scrollWidth>o.clientWidth+1||o.scrollHeight>o.clientHeight+1;o.title=d?o.textContent??"":""};function P1({src:r,name:o}){const[d,z]=i.useState(null);return r&&d!==r?e.jsx("img",{className:"ui-twc__avatar",src:r,alt:"",width:32,height:32,loading:"lazy",decoding:"async",draggable:!1,onError:()=>z(r)}):e.jsx("span",{className:"ui-twc__avatar ui-twc__avatar--initials","aria-hidden":"true",children:D1(o)})}const I1=(r,o)=>Math.min(o,r>=740?3:r>=480?2:1);function H1({items:r,columns:o=3,speed:d=28,pauseOnHover:z=!0,label:L="What customers say",className:R}){const u=i.useRef(null),M=i.useRef([]),_=i.useRef([]),E=i.useRef([]),b=i.useRef([]),C=i.useRef([]),T=i.useRef([]),A=i.useRef([]),[D,I]=i.useState(o),F=Math.max(1,Math.min(D,r.length)),[g,B]=i.useState([]),[x,S]=i.useState(!1),P=Array.from({length:F},(n,t)=>r.filter((a,l)=>l%F===t)),w=i.useRef({speed:d,pauseOnHover:z,count:F});w.current={speed:d,pauseOnHover:z,count:F},i.useEffect(()=>{const n=window.matchMedia("(prefers-reduced-motion: reduce)"),t=()=>S(n.matches);return t(),n.addEventListener("change",t),()=>n.removeEventListener("change",t)},[]),i.useLayoutEffect(()=>{const n=u.current;if(!n)return;const t=()=>I(I1(n.clientWidth,o));t();const a=new ResizeObserver(t);return a.observe(n),()=>a.disconnect()},[o]),i.useEffect(()=>{if(x)return;const n=()=>{const a=P.map((l,h)=>{const m=E.current[h],p=M.current[h];if(!m||!p)return 2;const v=p.getBoundingClientRect().height/(p.offsetHeight||1)||1,k=m.getBoundingClientRect().height/v,N=b.current[h]??={y:k*(R1[h]??0),v:0,h:k,drag:null,seek:0};return N.h>0&&k>0&&N.h!==k&&(N.y=N.y/N.h*k),N.h=k,k>0?Math.min(12,Math.ceil(p.clientHeight/k)+1):2});b.current.length=P.length,B(l=>l.length===a.length&&l.every((h,m)=>h===a[m])?l:a)};n();const t=new ResizeObserver(n);for(const a of[...E.current.slice(0,F),...M.current.slice(0,F)])a&&t.observe(a);return()=>t.disconnect()},[x,F,r]),i.useEffect(()=>{const n=u.current;if(x||!n)return;let t=0,a=0,l=!1;const h=p=>{const v=a?Math.min(.05,(p-a)/1e3):0;a=p;const{speed:k,pauseOnHover:N,count:G}=w.current;for(let y=0;y<G;y++){const f=b.current[y],X=_.current[y];if(!f||!X||f.h<=0)continue;const V=G===1?1:f1[y%3],Q=T.current[y]||A.current[y]||N&&C.current[y];if(!f.drag){const t1=Q?0:k*V,s=Math.abs(f.v-t1)>Math.max(120,k*2)?.55:Q?.32:.7;if(f.v+=(t1-f.v)*(1-Math.exp(-v/s)),f.y+=f.v*v,f.seek){const c=f.seek*(1-Math.exp(-v/.12));f.y+=c,f.seek=Math.abs(f.seek-c)<.5?0:f.seek-c}}f.y=A.current[y]?g1(f.y,-f.h,f.h*2):T1(f.y,f.h),X.style.transform=`translate3d(0, ${-(f.h+f.y)}px, 0)`}t=l?requestAnimationFrame(h):0},m=new IntersectionObserver(([p])=>{l=p.isIntersecting,l&&!t&&(a=0,t=requestAnimationFrame(h))});return m.observe(n),()=>{m.disconnect(),cancelAnimationFrame(t)}},[x]);const H=n=>t=>{const a=b.current[n];if(a){if(t.pointerType==="touch"){T.current[n]=!0;return}t.button===0&&(a.drag={id:t.pointerId,lastY:t.clientY,lastT:t.timeStamp,moved:0,captured:!1},a.v=0)}},U=n=>t=>{const a=b.current[n],l=a?.drag;if(!a||!l||l.id!==t.pointerId)return;const h=t.currentTarget,m=h.getBoundingClientRect().height/(h.offsetHeight||1)||1,p=(t.clientY-l.lastY)/m,v=Math.max(1,t.timeStamp-l.lastT)/1e3;l.moved+=Math.abs(p),!l.captured&&l.moved>4&&(l.captured=!0,h.setPointerCapture(t.pointerId),h.setAttribute("data-dragging","")),a.y-=p,a.v=a.v*.6+-p/v*.4,l.lastY=t.clientY,l.lastT=t.timeStamp},Z=n=>t=>{T.current[n]=!1;const a=b.current[n],l=a?.drag;if(!(!a||!l||l.id!==t.pointerId)&&(t.timeStamp-l.lastT>80&&(a.v=0),a.v=g1(a.v,-2400,2400),a.drag=null,t.currentTarget.removeAttribute("data-dragging"),l.captured)){const h=t.currentTarget,m=p=>{p.preventDefault(),p.stopPropagation()};h.addEventListener("click",m,{capture:!0,once:!0}),setTimeout(()=>h.removeEventListener("click",m,{capture:!0}),0)}},J=n=>t=>{const a=b.current[n],l=M.current[n];if(x||!a||!l||a.h<=0||!t.currentTarget.matches(":focus-visible"))return;const m=t.currentTarget.parentElement.offsetTop,p=t.currentTarget.offsetHeight,v=l.clientHeight,k=Math.min(56,v*.12);a.y=[a.y-a.h,a.y,a.y+a.h].reduce((G,y)=>Math.abs(m-y-v/2)<Math.abs(m-G-v/2)?y:G);const N=m-a.y;p>v-k*2||N<k?a.seek=N-k:N+p>v-k?a.seek=N+p-(v-k):a.seek=0},K=(n,t,a,l)=>{const h=[n.role?.trim(),n.company?.trim()].filter(Boolean).join(" · "),m=n.rating?g1(Math.round(n.rating),1,5):0;return e.jsx("li",{className:"ui-twc__item",children:e.jsxs("figure",{className:"ui-twc__card",tabIndex:a?0:void 0,onFocus:a?J(t):void 0,children:[m&&Number.isFinite(m)?e.jsx("div",{className:"ui-twc__stars",role:"img","aria-label":`Rated ${m} out of 5`,children:Array.from({length:5},(p,v)=>e.jsx("svg",{viewBox:"0 0 16 16","aria-hidden":"true","data-on":v<m||void 0,children:e.jsx("path",{d:"M8 1.6l1.9 3.95 4.35.6-3.17 3.03.78 4.32L8 11.43 4.14 13.5l.78-4.32L1.75 6.15l4.35-.6L8 1.6z"})},v))}):null,n.quote.trim()&&e.jsx("blockquote",{className:"ui-twc__quote",children:e.jsx("p",{dir:"auto",onPointerEnter:x1,children:n.quote.trim()})}),e.jsxs("figcaption",{className:"ui-twc__who",children:[e.jsx(P1,{src:n.avatar,name:n.name}),e.jsxs("span",{className:"ui-twc__id",children:[e.jsxs("span",{className:"ui-twc__name",children:[e.jsx("span",{className:"ui-twc__name-text",dir:"auto",onPointerEnter:x1,children:n.name.trim()}),n.verified?e.jsxs("svg",{className:"ui-twc__verified",viewBox:"0 0 16 16",role:"img","aria-label":"Verified customer",children:[e.jsx("circle",{cx:"8",cy:"8",r:"7"}),e.jsx("path",{d:"M5.2 8.1l1.9 1.9 3.7-3.8",fill:"none",stroke:"var(--ui-twc-card)",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round"})]}):null]}),h?e.jsx("span",{className:"ui-twc__meta",dir:"auto",onPointerEnter:x1,children:h}):null]})]})]})},l)},$=["ui-twc",R].filter(Boolean).join(" ");return e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-testimonial-wall-clean",precedence:"default",children:U1}),e.jsxs("div",{ref:u,className:$,role:"region","aria-label":L,"data-cols":F,"data-static":x||void 0,style:{"--ui-twc-cols":F},"data-empty":r.length===0||void 0,children:[r.length===0&&e.jsx("p",{className:"ui-twc__empty",children:"No quotes yet"}),r.length>0&&P.map((n,t)=>x?e.jsx("div",{className:"ui-twc__col",children:e.jsx("ul",{className:"ui-twc__set",children:n.map((a,l)=>K(a,t,!0,String(l)))})},t):e.jsx("div",{ref:a=>{M.current[t]=a},className:"ui-twc__col",onPointerEnter:a=>{a.pointerType!=="touch"&&(C.current[t]=!0)},onPointerLeave:()=>C.current[t]=!1,onPointerDown:H(t),onPointerMove:U(t),onPointerUp:Z(t),onPointerCancel:Z(t),onFocus:a=>A.current[t]=a.target.matches(":focus-visible"),onBlur:a=>{a.currentTarget.contains(a.relatedTarget)||(A.current[t]=!1)},children:e.jsx("div",{ref:a=>{_.current[t]=a},className:"ui-twc__track",style:{transform:`translate3d(0, ${-((b.current[t]?.h??0)+(b.current[t]?.y??0))}px, 0)`},children:Array.from({length:1+Math.max(2,g[t]??2)},(a,l)=>{const h=l===1;return e.jsx("ul",{ref:h?m=>{E.current[t]=m}:void 0,className:"ui-twc__set","aria-hidden":!h||void 0,inert:!h||void 0,children:n.map((m,p)=>K(m,t,h,`${l}-${p}`))},h?"real":l)})})},t))]})]})}const U1=`
.ui-twc {
  --ui-twc-card: var(--aui-surface, #ffffff);
  --ui-twc-title: var(--aui-ink, #000000);
  --ui-twc-text: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-twc-muted: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-twc-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.27));
  --ui-twc-star: rgba(0, 0, 0, 0.36);
  --ui-twc-star-off: rgba(0, 0, 0, 0.08);
  --ui-twc-initials: #f5f5f5;
  --ui-twc-initials-ink: rgba(0, 0, 0, 0.45);
  --ui-twc-ring: rgba(0, 0, 0, 0.06);
  --ui-twc-shadow: var(--aui-shadow-card, 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05));
  --ui-twc-lift: 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 2px 4px 0 rgba(0, 0, 0, 0.04), 0 12px 24px -12px rgba(0, 0, 0, 0.12);
  --ui-twc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-twc-gap: 16px;
  --ui-twc-fade: 120px;
  --ui-twc-dim: 0.6;
  --ui-twc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  container-type: inline-size;
  display: grid;
  grid-template-columns: repeat(var(--ui-twc-cols, 3), minmax(0, 1fr));
  /* One row exactly as tall as the wall, so a column's height never follows its (repeated) content */
  grid-template-rows: minmax(0, 1fr);
  gap: var(--ui-twc-gap);
  width: 100%;
  min-width: 0;
  height: var(--ui-twc-height, 600px);
  /* Room at the sides for the lifted card's shadow and the focus ring; the wall clips everything else */
  padding-inline: 12px;
  box-sizing: border-box;
  overflow: hidden;
  /* A long, eased fade – the cards dissolve into the white instead of hitting an edge */
  -webkit-mask-image: linear-gradient(180deg, transparent 0, rgba(0, 0, 0, 0.35) calc(var(--ui-twc-fade) * 0.4), #000 var(--ui-twc-fade), #000 calc(100% - var(--ui-twc-fade)), rgba(0, 0, 0, 0.35) calc(100% - var(--ui-twc-fade) * 0.4), transparent 100%);
  mask-image: linear-gradient(180deg, transparent 0, rgba(0, 0, 0, 0.35) calc(var(--ui-twc-fade) * 0.4), #000 var(--ui-twc-fade), #000 calc(100% - var(--ui-twc-fade)), rgba(0, 0, 0, 0.35) calc(100% - var(--ui-twc-fade) * 0.4), transparent 100%);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  font-weight: 400;
  line-height: 20px;
  -webkit-font-smoothing: antialiased;
}
:where(.ui-twc) *, :where(.ui-twc) *::before, :where(.ui-twc) *::after { box-sizing: border-box; }

.ui-twc[data-empty] { display: grid; place-items: center; height: auto; min-height: 160px; -webkit-mask-image: none; mask-image: none; }
.ui-twc .ui-twc__empty { margin: 0; font-size: 13px; line-height: 20px; color: var(--ui-twc-muted); }

.ui-twc__col {
  position: relative;
  min-width: 0;
  min-height: 0;
  height: 100%;
  cursor: grab;
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;
}
.ui-twc__col[data-dragging] { cursor: grabbing; }
.ui-twc__track { will-change: transform; }
.ui-twc .ui-twc__set {
  position: relative;
  display: flex;
  flex-direction: column;
  margin: 0;
  padding: 0;
  list-style: none;
}
/* Every card carries its gap below, so one set's height is exactly the wrap distance */
.ui-twc .ui-twc__item { margin: 0 0 var(--ui-twc-gap); }

.ui-twc .ui-twc__card {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin: 0;
  padding: 20px;
  border-radius: calc(var(--aui-radius-lg, 10px) + 2px);
  background: var(--ui-twc-card);
  box-shadow: var(--ui-twc-shadow);
  color: var(--ui-twc-text);
  transition: transform 320ms var(--ui-twc-ease), box-shadow 320ms var(--ui-twc-ease), opacity 320ms var(--ui-twc-ease);
}
.ui-twc__card:focus { outline: none; }
.ui-twc__card:focus-visible { outline: 2px solid var(--ui-twc-focus); outline-offset: 2px; }

/* Stars sit a little closer to the quote they rate */
.ui-twc .ui-twc__stars { display: flex; gap: 2px; margin-bottom: -6px; }
.ui-twc__stars svg { display: block; width: 12px; height: 12px; fill: var(--ui-twc-star-off); }
.ui-twc__stars svg[data-on] { fill: var(--ui-twc-star); }

.ui-twc .ui-twc__quote { margin: 0; }
.ui-twc .ui-twc__quote p {
  margin: 0;
  font-size: 14px;
  font-weight: 400;
  line-height: 22px;
  letter-spacing: -0.084px;
  color: var(--ui-twc-text);
  text-wrap: pretty;
  overflow-wrap: break-word;
  /* Line breaks in a quote are kept; very long quotes stop at ten lines so a card never outgrows the wall */
  white-space: pre-line;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 10;
  line-clamp: 10;
  overflow: hidden;
}

.ui-twc .ui-twc__who { display: flex; align-items: center; gap: 10px; min-width: 0; margin: 0; }
.ui-twc__avatar {
  flex: none;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  object-fit: cover;
  background: var(--ui-twc-initials);
  /* A 0.5px ring keeps light photos from melting into the card */
  box-shadow: 0 0 0 0.5px var(--ui-twc-ring);
  pointer-events: none;
}
.ui-twc__avatar--initials {
  display: grid;
  place-items: center;
  font-size: 12px;
  font-weight: 500;
  line-height: 16px;
  color: var(--ui-twc-initials-ink);
}
.ui-twc__id { display: grid; gap: 0; min-width: 0; }
.ui-twc__name {
  display: flex;
  /* Top-aligned, so the check stays on the first line when a long name wraps */
  align-items: flex-start;
  gap: 4px;
  min-width: 0;
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  color: var(--ui-twc-title);
}
/* The name identifies the person: it wraps to a second line (an email-like name breaks anywhere) and only then is cut */
.ui-twc__name-text {
  display: -webkit-box;
  min-width: 0;
  overflow: hidden;
  overflow-wrap: anywhere;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  line-clamp: 2;
}
.ui-twc__verified { flex: none; margin-top: 3px; display: block; width: 14px; height: 14px; fill: var(--ui-twc-faint); }
/* Role and company wrap once at most, then end in an ellipsis */
.ui-twc__meta {
  min-width: 0;
  overflow: hidden;
  overflow-wrap: anywhere;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  font-size: 12px;
  line-height: 16px;
  color: var(--ui-twc-muted);
}

/* Hover: the card under the pointer lifts a little, the rest of the wall steps back */
@media (hover: hover) {
  .ui-twc__col:not([data-dragging]) .ui-twc__card:hover { transform: translateY(-2px); box-shadow: var(--ui-twc-lift); }
  .ui-twc:has(.ui-twc__col:not([data-dragging]) .ui-twc__card:hover) .ui-twc__card:not(:hover) { opacity: var(--ui-twc-dim); }
}
/* Keyboard focus gets the same lift */
.ui-twc .ui-twc__card:focus-visible { transform: translateY(-2px); box-shadow: var(--ui-twc-lift); }

/* Touch screens: a little more room inside the cards, so a resting finger never covers the text it holds */
@media (pointer: coarse) {
  .ui-twc .ui-twc__card { padding: 20px 20px 22px; }
}

/* Narrow walls (one column on phones): a little less padding, so the quote keeps its width */
@container (max-width: 479px) {
  .ui-twc .ui-twc__card { padding: 18px; }
}
@container (max-width: 739px) {
  .ui-twc__col { --ui-twc-gap: 12px; }
}

/* Reduced motion: a static masonry that shows every quote – no fixed height, no fade */
.ui-twc[data-static] {
  height: auto;
  grid-template-rows: auto;
  overflow: visible;
  -webkit-mask-image: none;
  mask-image: none;
}
.ui-twc[data-static] .ui-twc__col { height: auto; cursor: auto; user-select: auto; -webkit-user-select: auto; }

@media (prefers-reduced-motion: reduce) {
  .ui-twc .ui-twc__card { transition: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-twc {
  --ui-twc-card: var(--aui-surface, #1c1c1e);
  --ui-twc-title: var(--aui-ink, #ffffff);
  --ui-twc-text: var(--aui-ink, rgba(255, 255, 255, 0.88));
  --ui-twc-muted: var(--aui-muted, rgba(255, 255, 255, 0.45));
  --ui-twc-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.27));
  --ui-twc-star: rgba(255, 255, 255, 0.4);
  --ui-twc-star-off: rgba(255, 255, 255, 0.1);
  --ui-twc-initials: #2a2a2d;
  --ui-twc-initials-ink: rgba(255, 255, 255, 0.45);
  --ui-twc-ring: rgba(255, 255, 255, 0.08);
  --ui-twc-shadow: var(--aui-shadow-card, 0 0 0 0.5px rgba(255, 255, 255, 0.08), 0 1px 2px 0 rgba(0, 0, 0, 0.4));
  --ui-twc-lift: 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.4), 0 12px 24px -12px rgba(0, 0, 0, 0.6);
  --ui-twc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;e1("t",Object.freeze(Object.defineProperty({__proto__:null,TestimonialWall:H1},Symbol.toStringTag,{value:"Module"})));const q1=[1,-.84,1.12],W1=[0,.42,.18],G1=(r,o)=>o>0?(r%o+o)%o:0,b1=(r,o,d)=>Math.min(d,Math.max(o,r)),Y1=r=>(typeof Intl.Segmenter=="function"?new Intl.Segmenter().segment(r)[Symbol.iterator]().next().value?.segment:Array.from(r)[0])??"",V1=/^(jr|sr|i{1,3}|iv|v|vi|phd|md|esq)\.?,?$/i,Z1=r=>{const o=r.split(/\s+/).filter(Boolean),d=o.filter(u=>/^\p{L}/u.test(u)),z=d.length?d:o,L=z.length>1?z.filter((u,M)=>M===0||!V1.test(u)):z;return(L.length>1?[L[0],L[L.length-1]]:L).map(u=>Y1(u).toUpperCase()).join("")||"?"},v1=r=>{const o=r.currentTarget,d=o.scrollWidth>o.clientWidth+1||o.scrollHeight>o.clientHeight+1;o.title=d?o.textContent??"":""};function X1({src:r,name:o}){const[d,z]=i.useState(null);return r&&d!==r?e.jsx("img",{className:"ui-tw__avatar",src:r,alt:"",width:36,height:36,loading:"lazy",decoding:"async",draggable:!1,onError:()=>z(r)}):e.jsx("span",{className:"ui-tw__avatar ui-tw__avatar--initials","aria-hidden":"true",children:Z1(o)})}const K1=(r,o)=>Math.min(o,r>=740?3:r>=480?2:1);function J1({items:r,columns:o=3,speed:d=28,pauseOnHover:z=!0,label:L="What customers say",className:R}){const u=i.useRef(null),M=i.useRef([]),_=i.useRef([]),E=i.useRef([]),b=i.useRef([]),C=i.useRef([]),T=i.useRef([]),A=i.useRef([]),[D,I]=i.useState(o),F=Math.max(1,Math.min(D,r.length)),[g,B]=i.useState([]),[x,S]=i.useState(!1),P=Array.from({length:F},(n,t)=>r.filter((a,l)=>l%F===t)),w=i.useRef({speed:d,pauseOnHover:z,count:F});w.current={speed:d,pauseOnHover:z,count:F},i.useEffect(()=>{const n=window.matchMedia("(prefers-reduced-motion: reduce)"),t=()=>S(n.matches);return t(),n.addEventListener("change",t),()=>n.removeEventListener("change",t)},[]),i.useLayoutEffect(()=>{const n=u.current;if(!n)return;const t=()=>I(K1(n.clientWidth,o));t();const a=new ResizeObserver(t);return a.observe(n),()=>a.disconnect()},[o]),i.useEffect(()=>{if(x)return;const n=()=>{const a=P.map((l,h)=>{const m=E.current[h],p=M.current[h];if(!m||!p)return 2;const v=p.getBoundingClientRect().height/(p.offsetHeight||1)||1,k=m.getBoundingClientRect().height/v,N=b.current[h]??={y:k*(W1[h]??0),v:0,h:k,drag:null,seek:0};return N.h>0&&k>0&&N.h!==k&&(N.y=N.y/N.h*k),N.h=k,k>0?Math.min(12,Math.ceil(p.clientHeight/k)+1):2});b.current.length=P.length,B(l=>l.length===a.length&&l.every((h,m)=>h===a[m])?l:a)};n();const t=new ResizeObserver(n);for(const a of[...E.current.slice(0,F),...M.current.slice(0,F)])a&&t.observe(a);return()=>t.disconnect()},[x,F,r]),i.useEffect(()=>{const n=u.current;if(x||!n)return;let t=0,a=0,l=!1;const h=p=>{const v=a?Math.min(.05,(p-a)/1e3):0;a=p;const{speed:k,pauseOnHover:N,count:G}=w.current;for(let y=0;y<G;y++){const f=b.current[y],X=_.current[y];if(!f||!X||f.h<=0)continue;const V=G===1?1:q1[y%3],Q=T.current[y]||A.current[y]||N&&C.current[y];if(!f.drag){const t1=Q?0:k*V,s=Math.abs(f.v-t1)>Math.max(120,k*2)?.55:Q?.32:.7;if(f.v+=(t1-f.v)*(1-Math.exp(-v/s)),f.y+=f.v*v,f.seek){const c=f.seek*(1-Math.exp(-v/.12));f.y+=c,f.seek=Math.abs(f.seek-c)<.5?0:f.seek-c}}f.y=A.current[y]?b1(f.y,-f.h,f.h*2):G1(f.y,f.h),X.style.transform=`translate3d(0, ${-(f.h+f.y)}px, 0)`}t=l?requestAnimationFrame(h):0},m=new IntersectionObserver(([p])=>{l=p.isIntersecting,l&&!t&&(a=0,t=requestAnimationFrame(h))});return m.observe(n),()=>{m.disconnect(),cancelAnimationFrame(t)}},[x]);const H=n=>t=>{const a=b.current[n];if(a){if(t.pointerType==="touch"){T.current[n]=!0;return}t.button===0&&(a.drag={id:t.pointerId,lastY:t.clientY,lastT:t.timeStamp,moved:0,captured:!1},a.v=0)}},U=n=>t=>{const a=b.current[n],l=a?.drag;if(!a||!l||l.id!==t.pointerId)return;const h=t.currentTarget,m=h.getBoundingClientRect().height/(h.offsetHeight||1)||1,p=(t.clientY-l.lastY)/m,v=Math.max(1,t.timeStamp-l.lastT)/1e3;l.moved+=Math.abs(p),!l.captured&&l.moved>4&&(l.captured=!0,h.setPointerCapture(t.pointerId),h.setAttribute("data-dragging","")),a.y-=p,a.v=a.v*.6+-p/v*.4,l.lastY=t.clientY,l.lastT=t.timeStamp},Z=n=>t=>{T.current[n]=!1;const a=b.current[n],l=a?.drag;if(!(!a||!l||l.id!==t.pointerId)&&(t.timeStamp-l.lastT>80&&(a.v=0),a.v=b1(a.v,-2400,2400),a.drag=null,t.currentTarget.removeAttribute("data-dragging"),l.captured)){const h=t.currentTarget,m=p=>{p.preventDefault(),p.stopPropagation()};h.addEventListener("click",m,{capture:!0,once:!0}),setTimeout(()=>h.removeEventListener("click",m,{capture:!0}),0)}},J=n=>t=>{const a=b.current[n],l=M.current[n];if(x||!a||!l||a.h<=0||!t.currentTarget.matches(":focus-visible"))return;const m=t.currentTarget.parentElement.offsetTop,p=t.currentTarget.offsetHeight,v=l.clientHeight,k=Math.min(56,v*.12);a.y=[a.y-a.h,a.y,a.y+a.h].reduce((G,y)=>Math.abs(m-y-v/2)<Math.abs(m-G-v/2)?y:G);const N=m-a.y;p>v-k*2||N<k?a.seek=N-k:N+p>v-k?a.seek=N+p-(v-k):a.seek=0},K=(n,t,a,l)=>{const h=[n.role?.trim(),n.company?.trim()].filter(Boolean).join(" · "),m=n.rating?b1(Math.round(n.rating),1,5):0;return e.jsx("li",{className:"ui-tw__item",children:e.jsxs("figure",{className:"ui-tw__card",tabIndex:a?0:void 0,onFocus:a?J(t):void 0,children:[m&&Number.isFinite(m)?e.jsx("div",{className:"ui-tw__stars",role:"img","aria-label":`Rated ${m} out of 5`,children:Array.from({length:5},(p,v)=>e.jsx("svg",{viewBox:"0 0 16 16","aria-hidden":"true","data-on":v<m||void 0,children:e.jsx("path",{d:"M8 1.6l1.9 3.95 4.35.6-3.17 3.03.78 4.32L8 11.43 4.14 13.5l.78-4.32L1.75 6.15l4.35-.6L8 1.6z"})},v))}):null,n.quote.trim()&&e.jsx("blockquote",{className:"ui-tw__quote",children:e.jsx("p",{dir:"auto",onPointerEnter:v1,children:n.quote.trim()})}),e.jsxs("figcaption",{className:"ui-tw__who",children:[e.jsx(X1,{src:n.avatar,name:n.name}),e.jsxs("span",{className:"ui-tw__id",children:[e.jsxs("span",{className:"ui-tw__name",children:[e.jsx("span",{className:"ui-tw__name-text",dir:"auto",onPointerEnter:v1,children:n.name.trim()}),n.verified?e.jsxs("svg",{className:"ui-tw__verified",viewBox:"0 0 16 16",role:"img","aria-label":"Verified customer",children:[e.jsx("circle",{cx:"8",cy:"8",r:"7"}),e.jsx("path",{d:"M5.2 8.1l1.9 1.9 3.7-3.8",fill:"none",stroke:"var(--ui-tw-card)",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round"})]}):null]}),h?e.jsx("span",{className:"ui-tw__meta",dir:"auto",onPointerEnter:v1,children:h}):null]})]})]})},l)},$=["ui-tw",R].filter(Boolean).join(" ");return e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-testimonial-wall",precedence:"default",children:Q1}),e.jsxs("div",{ref:u,className:$,role:"region","aria-label":L,"data-cols":F,"data-static":x||void 0,style:{"--ui-tw-cols":F},"data-empty":r.length===0||void 0,children:[r.length===0&&e.jsx("p",{className:"ui-tw__empty",children:"No quotes yet"}),r.length>0&&P.map((n,t)=>x?e.jsx("div",{className:"ui-tw__col",children:e.jsx("ul",{className:"ui-tw__set",children:n.map((a,l)=>K(a,t,!0,String(l)))})},t):e.jsx("div",{ref:a=>{M.current[t]=a},className:"ui-tw__col",onPointerEnter:a=>{a.pointerType!=="touch"&&(C.current[t]=!0)},onPointerLeave:()=>C.current[t]=!1,onPointerDown:H(t),onPointerMove:U(t),onPointerUp:Z(t),onPointerCancel:Z(t),onFocus:a=>A.current[t]=a.target.matches(":focus-visible"),onBlur:a=>{a.currentTarget.contains(a.relatedTarget)||(A.current[t]=!1)},children:e.jsx("div",{ref:a=>{_.current[t]=a},className:"ui-tw__track",style:{transform:`translate3d(0, ${-((b.current[t]?.h??0)+(b.current[t]?.y??0))}px, 0)`},children:Array.from({length:1+Math.max(2,g[t]??2)},(a,l)=>{const h=l===1;return e.jsx("ul",{ref:h?m=>{E.current[t]=m}:void 0,className:"ui-tw__set","aria-hidden":!h||void 0,inert:!h||void 0,children:n.map((m,p)=>K(m,t,h,`${l}-${p}`))},h?"real":l)})})},t))]})]})}const Q1=`
.ui-tw {
  --ui-tw-card: var(--aui-surface, #ffffff);
  --ui-tw-line: var(--aui-border, #ececec);
  --ui-tw-ink: var(--aui-ink, #171717);
  --ui-tw-text: var(--aui-ink, #404040);
  --ui-tw-muted: var(--aui-muted, #8f8f8f);
  --ui-tw-faint: var(--aui-placeholder, #b5b5b5);
  --ui-tw-star: #a3a3a8;
  --ui-tw-star-off: #e2e2e5;
  --ui-tw-initials: #f0f0f1;
  --ui-tw-shadow: var(--aui-shadow-card, 0 0 0 1px var(--ui-tw-line), 0 1px 2px rgba(0, 0, 0, 0.04));
  --ui-tw-lift: 0 0 0 1px var(--ui-tw-line), 0 2px 4px rgba(0, 0, 0, 0.03), 0 12px 28px -10px rgba(0, 0, 0, 0.14);
  --ui-tw-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-tw-gap: 16px;
  --ui-tw-fade: 96px;
  --ui-tw-dim: 0.62;
  --ui-tw-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  container-type: inline-size;
  display: grid;
  grid-template-columns: repeat(var(--ui-tw-cols, 3), minmax(0, 1fr));
  /* One row exactly as tall as the wall, so a column's height never follows its (repeated) content */
  grid-template-rows: minmax(0, 1fr);
  gap: var(--ui-tw-gap);
  width: 100%;
  min-width: 0;
  height: var(--ui-tw-height, 600px);
  /* Room at the sides for the lifted card's shadow; the wall clips everything else */
  padding-inline: 12px;
  box-sizing: border-box;
  overflow: hidden;
  -webkit-mask-image: linear-gradient(180deg, transparent, #000 var(--ui-tw-fade), #000 calc(100% - var(--ui-tw-fade)), transparent);
  mask-image: linear-gradient(180deg, transparent, #000 var(--ui-tw-fade), #000 calc(100% - var(--ui-tw-fade)), transparent);
  font-family: var(--aui-font, "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  -webkit-font-smoothing: antialiased;
}

.ui-tw[data-empty] { display: grid; place-items: center; height: auto; min-height: 160px; -webkit-mask-image: none; mask-image: none; }
.ui-tw__empty { margin: 0; font-size: 14px; color: var(--ui-tw-muted); }

.ui-tw__col {
  position: relative;
  min-width: 0;
  min-height: 0;
  height: 100%;
  cursor: grab;
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;
}
.ui-tw__col[data-dragging] { cursor: grabbing; }
.ui-tw__track { will-change: transform; }
.ui-tw__set {
  position: relative;
  display: flex;
  flex-direction: column;
  margin: 0;
  padding: 0;
  list-style: none;
}
/* Every card carries its gap below, so one set's height is exactly the wrap distance */
.ui-tw__item { margin-bottom: var(--ui-tw-gap); }

.ui-tw__card {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin: 0;
  padding: 18px 20px 18px;
  border-radius: var(--aui-radius-lg, 16px);
  background: var(--ui-tw-card);
  box-shadow: var(--ui-tw-shadow);
  color: var(--ui-tw-text);
  transition: transform 320ms var(--ui-tw-ease), box-shadow 320ms var(--ui-tw-ease), opacity 320ms var(--ui-tw-ease);
}
.ui-tw__card:focus { outline: none; }
.ui-tw__card:focus-visible { outline: 2px solid var(--ui-tw-focus); outline-offset: 2px; }

.ui-tw__stars { display: flex; gap: 2px; margin-bottom: -4px; }
.ui-tw__stars svg { width: 13px; height: 13px; fill: var(--ui-tw-star-off); }
.ui-tw__stars svg[data-on] { fill: var(--ui-tw-star); }

.ui-tw__quote { margin: 0; }
.ui-tw__quote p {
  margin: 0;
  font-size: 14px;
  line-height: 1.6;
  letter-spacing: -0.006em;
  text-wrap: pretty;
  overflow-wrap: break-word;
  /* Line breaks in a quote are kept; very long quotes stop at ten lines so a card never outgrows the wall */
  white-space: pre-line;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 10;
  line-clamp: 10;
  overflow: hidden;
}

.ui-tw__who { display: flex; align-items: center; gap: 10px; min-width: 0; }
.ui-tw__avatar {
  flex: none;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  object-fit: cover;
  background: var(--ui-tw-initials);
  /* A hairline ring keeps light photos from melting into the card */
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.05);
  pointer-events: none;
}
.ui-tw__avatar--initials {
  display: grid;
  place-items: center;
  font-size: 12.5px;
  font-weight: 600;
  letter-spacing: 0.01em;
  color: var(--ui-tw-muted);
}
.ui-tw__id { display: grid; gap: 1px; min-width: 0; }
.ui-tw__name {
  display: flex;
  /* Top-aligned, so the check stays on the first line when a long name wraps */
  align-items: flex-start;
  gap: 5px;
  min-width: 0;
  font-size: 13.5px;
  font-weight: 500;
  line-height: 18px;
  color: var(--ui-tw-ink);
}
/* The name identifies the person: it wraps to a second line (an email-like name breaks anywhere) and only then is cut */
.ui-tw__name-text {
  display: -webkit-box;
  min-width: 0;
  overflow: hidden;
  overflow-wrap: anywhere;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  line-clamp: 2;
}
.ui-tw__verified { flex: none; margin-top: 2px; width: 14px; height: 14px; fill: var(--ui-tw-faint); }
/* Role and company wrap once at most, then end in an ellipsis */
.ui-tw__meta {
  min-width: 0;
  overflow: hidden;
  overflow-wrap: anywhere;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  font-size: 12.5px;
  line-height: 17px;
  color: var(--ui-tw-muted);
}

/* Hover: the card under the pointer lifts a little, the rest of the wall steps back */
@media (hover: hover) {
  .ui-tw__col:not([data-dragging]) .ui-tw__card:hover { transform: translateY(-3px); box-shadow: var(--ui-tw-lift); }
  .ui-tw:has(.ui-tw__col:not([data-dragging]) .ui-tw__card:hover) .ui-tw__card:not(:hover) { opacity: var(--ui-tw-dim); }
}
/* Keyboard focus gets the same lift */
.ui-tw__card:focus-visible { transform: translateY(-3px); box-shadow: var(--ui-tw-lift); }

/* Narrow walls (one column on phones): roomier, more readable quotes */
@container (max-width: 479px) {
  .ui-tw__card { padding: 18px 18px 18px; }
  .ui-tw__quote p { font-size: 15px; line-height: 1.58; }
}
@container (max-width: 739px) {
  .ui-tw__col { --ui-tw-gap: 14px; }
}

/* Reduced motion: a static masonry that shows every quote – no fixed height, no fade */
.ui-tw[data-static] {
  height: auto;
  grid-template-rows: auto;
  overflow: visible;
  -webkit-mask-image: none;
  mask-image: none;
}
.ui-tw[data-static] .ui-tw__col { height: auto; cursor: auto; user-select: auto; -webkit-user-select: auto; }

@media (prefers-reduced-motion: reduce) {
  .ui-tw__card { transition: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tw {
  --ui-tw-card: var(--aui-surface, #19191b);
  --ui-tw-line: var(--aui-border, #2a2a2e);
  --ui-tw-ink: var(--aui-ink, #ededed);
  --ui-tw-text: var(--aui-ink, #c8c8cc);
  --ui-tw-muted: var(--aui-muted, #8b8b92);
  --ui-tw-faint: var(--aui-placeholder, #6b6b72);
  --ui-tw-star: #7a7a82;
  --ui-tw-star-off: #2f2f34;
  --ui-tw-initials: #232327;
  --ui-tw-shadow: var(--aui-shadow-card, 0 0 0 1px var(--ui-tw-line));
  --ui-tw-lift: 0 0 0 1px #34343a, 0 12px 28px -10px rgba(0, 0, 0, 0.6);
  --ui-tw-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
:where(.dark, [data-theme="dark"]) .ui-tw__avatar { box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.06); }
`;e1("a",Object.freeze(Object.defineProperty({__proto__:null,TestimonialWall:J1},Symbol.toStringTag,{value:"Module"})));const k1=22,w1=420,z1=700,e2=160,_1=2600,t2=600;function a2({prompt:r="Build a team to work my inbound pipeline",members:o,className:d,label:z}){const L="ui-atm"+i.useId().replace(/[^a-zA-Z0-9_-]/g,""),[R,u]=i.useState(0),[M,_]=i.useState("typing");i.useEffect(()=>{if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){u(r.length),_("team");return}const b=[],C=(A,D)=>b.push(window.setTimeout(A,D)),T=()=>{_("typing"),u(0);for(let I=1;I<=r.length;I++)C(()=>u(I),500+I*k1);const A=500+r.length*k1;C(()=>_("sent"),A+w1),C(()=>_("team"),A+w1+z1*.55);const D=A+w1+z1+e2*3+500;C(()=>_("reset"),D+_1),C(T,D+_1+t2)};return T(),()=>b.forEach(A=>window.clearTimeout(A))},[r]);const E=["M300 110C300 162 102 152 102 196","M300 110V196","M300 110C300 162 498 152 498 196"];return e.jsxs("div",{className:["ui-atm",d].filter(Boolean).join(" "),"data-phase":M,role:"img","aria-label":z??`A prompt – “${r}” – builds a team of three agents: ${o.map(b=>b.role).join(", ")}`,children:[e.jsx("style",{href:"ui-agent-team",precedence:"default",children:r2}),e.jsxs("svg",{className:"ui-atm-lines",viewBox:"0 0 600 400","aria-hidden":"true",children:[e.jsx("defs",{children:E.map((b,C)=>e.jsx("mask",{id:`${L}-reveal-${C}`,maskUnits:"userSpaceOnUse",x:"0",y:"0",width:"600",height:"400",children:e.jsx("path",{className:"ui-atm-reveal",d:b,pathLength:1})},C))}),E.map((b,C)=>e.jsx("path",{className:"ui-atm-line",d:b,mask:`url(#${L}-reveal-${C})`},C))]}),e.jsx("div",{className:"ui-atm-halo","aria-hidden":"true"}),e.jsxs("div",{className:"ui-atm-prompt","aria-hidden":"true",children:[e.jsx("span",{className:"ui-atm-text",children:e.jsxs("bdi",{className:"ui-atm-typed",children:[r.slice(0,R),e.jsx("span",{className:"ui-atm-caret"})]})}),e.jsx("span",{className:"ui-atm-send",children:e.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:e.jsx("path",{d:"M12 18.5v-13M6.5 11 12 5.5l5.5 5.5"})})})]}),o.map((b,C)=>e.jsxs("div",{className:"ui-atm-agent",style:{left:`calc(${102+C*198} * var(--u))`,"--i":C},"aria-hidden":"true",children:[e.jsxs("div",{className:"ui-atm-node",children:[e.jsx("span",{className:"ui-atm-face",children:e.jsx("img",{src:b.avatar,alt:"",draggable:!1})}),e.jsx("span",{className:"ui-atm-dot"})]}),e.jsxs("div",{className:"ui-atm-role",children:[b.tools&&b.tools.length>0&&e.jsx("span",{className:"ui-atm-tools",children:b.tools.slice(0,2).map(T=>e.jsx("span",{className:"ui-atm-tool",children:i2[T]},T))}),e.jsx("span",{children:b.role})]})]},C))]})}const o1=({children:r})=>e.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:r}),i2={linkedin:e.jsx(o1,{children:e.jsx("svg",{x:"2",y:"2",width:"20",height:"20",viewBox:"0 0 256 256",children:e.jsx("path",{d:"M218.123 218.127h-37.931v-59.403c0-14.165-.253-32.4-19.728-32.4-19.756 0-22.779 15.434-22.779 31.369v60.43h-37.93V95.967h36.413v16.694h.51a39.907 39.907 0 0 1 35.928-19.733c38.445 0 45.533 25.288 45.533 58.186l-.016 67.013ZM56.955 79.27c-12.157.002-22.014-9.852-22.016-22.009-.002-12.157 9.851-22.014 22.008-22.016 12.157-.003 22.014 9.851 22.016 22.008A22.013 22.013 0 0 1 56.955 79.27m18.966 138.858H37.95V95.967h37.97v122.16ZM237.033.018H18.89C8.58-.098.125 8.161-.001 18.471v219.053c.122 10.315 8.576 18.582 18.89 18.474h218.144c10.336.128 18.823-8.139 18.966-18.474V18.454c-.147-10.33-8.635-18.588-18.966-18.453",fill:"#0A66C2"})})}),hubspot:e.jsx(o1,{children:e.jsx("path",{fill:"#FF7A59",d:"M18.164 7.93V5.084a2.198 2.198 0 001.267-1.978v-.067A2.2 2.2 0 0017.238.845h-.067a2.2 2.2 0 00-2.193 2.193v.067a2.196 2.196 0 001.252 1.973l.013.006v2.852a6.22 6.22 0 00-2.969 1.31l.012-.01-7.828-6.095A2.497 2.497 0 104.3 4.656l-.012.006 7.697 5.991a6.176 6.176 0 00-1.038 3.446c0 1.343.425 2.588 1.147 3.607l-.013-.02-2.342 2.343a1.968 1.968 0 00-.58-.095h-.002a2.033 2.033 0 102.033 2.033 1.978 1.978 0 00-.1-.595l.005.014 2.317-2.317a6.247 6.247 0 104.782-11.134l-.036-.005zm-.964 9.378a3.206 3.206 0 113.215-3.207v.002a3.206 3.206 0 01-3.207 3.207z"})}),slack:e.jsx(o1,{children:e.jsx("svg",{x:"2",y:"2",width:"20",height:"20",viewBox:"0 0 2447.6 2452.5",children:e.jsxs("g",{clipRule:"evenodd",fillRule:"evenodd",children:[e.jsx("path",{d:"m897.4 0c-135.3.1-244.8 109.9-244.7 245.2-.1 135.3 109.5 245.1 244.8 245.2h244.8v-245.1c.1-135.3-109.5-245.1-244.9-245.3.1 0 .1 0 0 0m0 654h-652.6c-135.3.1-244.9 109.9-244.8 245.2-.2 135.3 109.4 245.1 244.7 245.3h652.7c135.3-.1 244.9-109.9 244.8-245.2.1-135.4-109.5-245.2-244.8-245.3z",fill:"#36c5f0"}),e.jsx("path",{d:"m2447.6 899.2c.1-135.3-109.5-245.1-244.8-245.2-135.3.1-244.9 109.9-244.8 245.2v245.3h244.8c135.3-.1 244.9-109.9 244.8-245.3zm-652.7 0v-654c.1-135.2-109.4-245-244.7-245.2-135.3.1-244.9 109.9-244.8 245.2v654c-.2 135.3 109.4 245.1 244.7 245.3 135.3-.1 244.9-109.9 244.8-245.3z",fill:"#2eb67d"}),e.jsx("path",{d:"m1550.1 2452.5c135.3-.1 244.9-109.9 244.8-245.2.1-135.3-109.5-245.1-244.8-245.2h-244.8v245.2c-.1 135.2 109.5 245 244.8 245.2zm0-654.1h652.7c135.3-.1 244.9-109.9 244.8-245.2.2-135.3-109.4-245.1-244.7-245.3h-652.7c-135.3.1-244.9 109.9-244.8 245.2-.1 135.4 109.4 245.2 244.7 245.3z",fill:"#ecb22e"}),e.jsx("path",{d:"m0 1553.2c-.1 135.3 109.5 245.1 244.8 245.2 135.3-.1 244.9-109.9 244.8-245.2v-245.2h-244.8c-135.3.1-244.9 109.9-244.8 245.2zm652.7 0v654c-.2 135.3 109.4 245.1 244.7 245.3 135.3-.1 244.9-109.9 244.8-245.2v-653.9c.2-135.3-109.4-245.1-244.7-245.3-135.4 0-244.9 109.8-244.8 245.1 0 0 0 .1 0 0",fill:"#e01e5a"})]})})}),gmail:e.jsx(o1,{children:e.jsx("svg",{x:"2",y:"2",width:"20",height:"20",viewBox:"0 49.4 512 399.42",children:e.jsxs("g",{fill:"none",fillRule:"evenodd",children:[e.jsxs("g",{fillRule:"nonzero",children:[e.jsx("path",{fill:"#4285f4",d:"M34.91 448.818h81.454V251L0 163.727V413.91c0 19.287 15.622 34.91 34.91 34.91z"}),e.jsx("path",{fill:"#34a853",d:"M395.636 448.818h81.455c19.287 0 34.909-15.622 34.909-34.909V163.727L395.636 251z"}),e.jsx("path",{fill:"#fbbc04",d:"M395.636 99.727V251L512 163.727v-46.545c0-43.142-49.25-67.782-83.782-41.891z"})]}),e.jsx("path",{fill:"#ea4335",d:"M116.364 251V99.727L256 204.455 395.636 99.727V251L256 355.727z"}),e.jsx("path",{fill:"#c5221f",fillRule:"nonzero",d:"M0 117.182v46.545L116.364 251V99.727L83.782 75.291C49.25 49.4 0 74.04 0 117.18z"})]})})}),salesforce:e.jsx(o1,{children:e.jsxs("svg",{x:"1",y:"1",width:"22",height:"22",viewBox:".5 .5 999 699.242",children:[e.jsx("path",{fill:"#00A1E0",d:"M416.224 76.763c32.219-33.57 77.074-54.391 126.682-54.391 65.946 0 123.48 36.772 154.12 91.361 26.626-11.896 56.098-18.514 87.106-18.514 118.94 0 215.368 97.268 215.368 217.247 0 119.993-96.428 217.261-215.368 217.261a213.735 213.735 0 0 1-42.422-4.227c-26.981 48.128-78.397 80.646-137.412 80.646-24.705 0-48.072-5.706-68.877-15.853-27.352 64.337-91.077 109.448-165.348 109.448-77.344 0-143.261-48.939-168.563-117.574-11.057 2.348-22.513 3.572-34.268 3.572C75.155 585.74.5 510.317.5 417.262c0-62.359 33.542-116.807 83.378-145.937-10.26-23.608-15.967-49.665-15.967-77.06C67.911 87.25 154.79.5 261.948.5c62.914 0 118.827 29.913 154.276 76.263"}),e.jsx("path",{fill:"#FFF",d:"M145.196 363.11c-.626 1.637.228 1.979.427 2.263 1.878 1.366 3.786 2.349 5.707 3.444 10.189 5.407 19.81 6.986 29.871 6.986 20.492 0 33.214-10.9 33.214-28.447v-.341c0-16.224-14.358-22.115-27.835-26.37l-1.75-.569c-10.161-3.302-18.927-6.147-18.927-12.836v-.355c0-5.721 5.123-9.934 13.064-9.934 8.823 0 19.297 2.932 26.042 6.66 0 0 1.978 1.281 2.704-.64.398-1.025 3.814-10.218 4.17-11.214.384-1.082-.299-1.879-.996-2.306-7.699-4.682-18.344-7.884-29.358-7.884l-2.049.014c-18.756 0-31.848 11.328-31.848 27.565v.342c0 17.119 14.444 22.669 27.978 26.54l2.177.669c9.862 3.031 18.358 5.635 18.358 12.58v.342c0 6.347-5.521 11.071-14.43 11.071-3.458 0-14.487-.071-26.398-7.6-1.438-.84-2.277-1.451-3.387-2.12-.583-.37-2.049-1.011-2.689.925l-4.045 11.215zm299.998 0c-.626 1.637.228 1.979.427 2.263 1.878 1.366 3.786 2.349 5.706 3.444 10.189 5.407 19.811 6.986 29.871 6.986 20.492 0 33.215-10.9 33.215-28.447v-.341c0-16.224-14.359-22.115-27.836-26.37l-1.75-.569c-10.161-3.302-18.928-6.147-18.928-12.836v-.355c0-5.721 5.123-9.934 13.064-9.934 8.823 0 19.297 2.932 26.043 6.66 0 0 1.978 1.281 2.703-.64.398-1.025 3.814-10.218 4.17-11.214.385-1.082-.299-1.879-.996-2.306-7.699-4.682-18.344-7.884-29.358-7.884l-2.05.014c-18.756 0-31.848 11.328-31.848 27.565v.342c0 17.119 14.444 22.669 27.978 26.54l2.177.669c9.862 3.031 18.373 5.635 18.373 12.58v.342c0 6.347-5.536 11.071-14.445 11.071-3.457 0-14.486-.071-26.397-7.6-1.438-.84-2.291-1.423-3.372-2.12-.371-.242-2.107-.911-2.705.925l-4.042 11.215zm204.801-34.37c0 9.919-1.85 17.731-5.493 23.253-3.601 5.465-9.051 8.126-16.649 8.126-7.613 0-13.035-2.647-16.579-8.126-3.587-5.507-5.407-13.334-5.407-23.253 0-9.904 1.82-17.703 5.407-23.168 3.544-5.407 8.966-8.04 16.579-8.04 7.599 0 13.049 2.633 16.664 8.04 3.629 5.464 5.478 13.263 5.478 23.168m17.106-18.386c-1.68-5.679-4.298-10.688-7.784-14.857-3.487-4.184-7.898-7.542-13.136-9.99-5.223-2.433-11.398-3.671-18.328-3.671-6.945 0-13.121 1.238-18.344 3.671-5.237 2.448-9.648 5.807-13.149 9.99-3.472 4.184-6.091 9.193-7.784 14.857-1.665 5.649-2.505 11.825-2.505 18.386s.84 12.751 2.505 18.386c1.693 5.664 4.298 10.674 7.799 14.857 3.486 4.184 7.912 7.528 13.135 9.904 5.236 2.377 11.398 3.586 18.344 3.586 6.93 0 13.092-1.209 18.328-3.586 5.223-2.376 9.648-5.721 13.136-9.904 3.486-4.17 6.104-9.179 7.784-14.857 1.68-5.649 2.519-11.84 2.519-18.386s-.841-12.737-2.52-18.386m140.467 47.116c-.569-1.665-2.177-1.039-2.177-1.039-2.49.954-5.138 1.836-7.955 2.277-2.861.44-6.006.669-9.379.669-8.281 0-14.856-2.462-19.566-7.329-4.725-4.867-7.372-12.736-7.344-23.381.029-9.691 2.362-16.978 6.561-22.527 4.17-5.521 10.517-8.354 18.984-8.354 7.059 0 12.438.811 18.072 2.59 0 0 1.352.583 1.992-1.181 1.494-4.156 2.604-7.13 4.198-11.698.456-1.295-.654-1.85-1.053-2.007-2.22-.868-7.457-2.276-11.413-2.874-3.7-.569-8.026-.868-12.836-.868-7.188 0-13.591 1.224-19.069 3.672-5.465 2.433-10.104 5.791-13.775 9.976-3.672 4.184-6.461 9.192-8.325 14.856-1.85 5.649-2.789 11.854-2.789 18.415 0 14.188 3.828 25.657 11.385 34.054 7.57 8.425 18.941 12.708 33.77 12.708 8.766 0 17.76-1.778 24.221-4.326 0 0 1.238-.598.697-2.034l-4.199-11.599zm29.929-38.232c.811-5.507 2.334-10.09 4.682-13.661 3.544-5.422 8.951-8.396 16.551-8.396s12.623 2.988 16.223 8.396c2.391 3.571 3.43 8.354 3.843 13.661h-41.299zm57.592-12.111c-1.451-5.479-5.052-11.015-7.414-13.548-3.729-4.013-7.371-6.816-10.986-8.382-4.725-2.021-10.389-3.358-16.593-3.358-7.229 0-13.79 1.21-19.112 3.714-5.336 2.505-9.818 5.921-13.334 10.176-3.516 4.24-6.162 9.292-7.842 15.027-1.693 5.707-2.547 11.926-2.547 18.485 0 6.675.883 12.894 2.633 18.486 1.765 5.636 4.582 10.602 8.396 14.714 3.799 4.142 8.695 7.387 14.558 9.648 5.821 2.249 12.894 3.416 21.019 3.401 16.722-.057 25.53-3.785 29.159-5.792.641-.355 1.253-.981.483-2.774l-3.785-10.603c-.568-1.579-2.177-.996-2.177-.996-4.142 1.537-10.032 4.298-23.766 4.27-8.979-.014-15.64-2.661-19.81-6.803-4.283-4.24-6.375-10.474-6.745-19.268l57.905.057s1.522-.028 1.68-1.509c.057-.624 1.993-11.895-1.722-24.945m-521.327 12.111c.825-5.507 2.334-10.09 4.682-13.661 3.543-5.422 8.951-8.396 16.55-8.396s12.623 2.988 16.237 8.396c2.376 3.571 3.415 8.354 3.828 13.661h-41.297zm57.577-12.111c-1.451-5.479-5.037-11.015-7.399-13.548-3.729-4.013-7.372-6.816-10.986-8.382-4.725-2.021-10.388-3.358-16.593-3.358-7.215 0-13.79 1.21-19.112 3.714-5.336 2.505-9.819 5.921-13.334 10.176-3.515 4.24-6.162 9.292-7.841 15.027-1.679 5.707-2.547 11.926-2.547 18.485 0 6.675.882 12.894 2.633 18.486 1.765 5.636 4.583 10.602 8.396 14.714 3.8 4.142 8.695 7.387 14.558 9.648 5.821 2.249 12.893 3.416 21.019 3.401 16.721-.057 25.53-3.785 29.159-5.792.641-.355 1.252-.981.484-2.774l-3.771-10.603c-.584-1.579-2.191-.996-2.191-.996-4.141 1.537-10.019 4.298-23.78 4.27-8.965-.014-15.625-2.661-19.795-6.803-4.284-4.24-6.375-10.474-6.746-19.268l57.905.057s1.522-.028 1.679-1.509c.055-.624 1.99-11.895-1.738-24.945m-182.738 50.026c-2.263-1.808-2.576-2.263-3.344-3.43-1.139-1.779-1.722-4.312-1.722-7.528 0-5.095 1.679-8.752 5.166-11.214-.042.015 4.981-4.34 16.792-4.184 8.296.114 15.71 1.338 15.71 1.338v26.327h.014s-7.357 1.579-15.639 2.077c-11.783.712-17.02-3.4-16.977-3.386m23.039-40.686c-2.348-.171-5.394-.271-9.037-.271-4.966 0-9.762.626-14.259 1.836-4.525 1.209-8.595 3.103-12.096 5.606a27.927 27.927 0 0 0-8.396 9.549c-2.049 3.814-3.088 8.311-3.088 13.349 0 5.123.882 9.577 2.647 13.221 1.765 3.657 4.312 6.702 7.556 9.051 3.216 2.348 7.187 4.069 11.797 5.108 4.54 1.039 9.691 1.565 15.327 1.565 5.934 0 11.854-.483 17.589-1.466 5.678-.968 12.651-2.377 14.586-2.817a146.25 146.25 0 0 0 4.056-1.039c1.438-.355 1.324-1.893 1.324-1.893l-.029-52.952c0-11.613-3.102-20.223-9.207-25.559-6.077-5.322-15.028-8.013-26.597-8.013-4.341 0-11.328.599-15.512 1.438 0 0-12.651 2.448-17.86 6.518 0 0-1.138.712-.512 2.306l4.099 11.015c.512 1.423 1.893.939 1.893.939s.441-.171.954-.47c11.143-6.062 25.231-5.877 25.231-5.877 6.262 0 11.072 1.252 14.316 3.742 3.159 2.419 4.767 6.076 4.767 13.789v2.448c-4.981-.711-9.549-1.123-9.549-1.123m467.029-29.836c.44-1.31-.484-1.936-.869-2.078-.981-.384-5.905-1.423-9.705-1.665-7.271-.441-11.312.783-14.928 2.405-3.586 1.622-7.57 4.24-9.791 7.215v-7.044c0-.982-.697-1.765-1.665-1.765h-14.843c-.967 0-1.664.782-1.664 1.765v86.366c0 .968.797 1.765 1.764 1.765h15.213a1.76 1.76 0 0 0 1.75-1.765v-43.147c0-5.792.641-11.569 1.922-15.198 1.252-3.587 2.96-6.461 5.066-8.525 2.12-2.049 4.525-3.486 7.158-4.297 2.689-.826 5.663-1.096 7.77-1.096 3.031 0 6.361.782 6.361.782 1.109.128 1.736-.555 2.105-1.565.997-2.647 3.815-10.574 4.356-12.153"}),e.jsx("path",{fill:"#FFF",d:"M595.874 246.603c-1.85-.569-3.529-.954-5.721-1.366-2.221-.398-4.867-.598-7.869-.598-10.475 0-18.729 2.96-24.52 8.794-5.764 5.807-9.678 14.644-11.642 26.271l-.712 3.913h-13.148s-1.594-.057-1.936 1.68l-2.148 12.053c-.157 1.139.342 1.864 1.878 1.864h12.794l-12.979 72.463c-1.011 5.835-2.178 10.631-3.473 14.273-1.267 3.587-2.504 6.276-4.041 8.24-1.48 1.879-2.875 3.273-5.295 4.084-1.992.669-4.297.982-6.816.982-1.395 0-3.258-.229-4.639-.513-1.366-.271-2.092-.569-3.131-1.011 0 0-1.494-.568-2.092.926-.47 1.238-3.885 10.615-4.298 11.769-.398 1.152.171 2.049.896 2.319 1.708.598 2.974.996 5.294 1.551 3.217.755 5.934.797 8.481.797 5.322 0 10.189-.754 14.217-2.205 4.042-1.466 7.57-4.014 10.701-7.457 3.373-3.729 5.493-7.628 7.515-12.964 2.006-5.266 3.729-11.812 5.094-19.439l13.05-73.815h19.069s1.607.057 1.936-1.693l2.162-12.039c.143-1.152-.341-1.864-1.893-1.864h-18.514c.1-.412.939-6.931 3.06-13.063.911-2.604 2.618-4.725 4.056-6.177 1.424-1.423 3.06-2.433 4.854-3.017 1.835-.598 3.928-.882 6.219-.882 1.736 0 3.457.199 4.752.469 1.793.385 2.49.584 2.961.727 1.893.569 2.148.014 2.519-.896l4.426-12.153c.455-1.312-.669-1.867-1.067-2.023m-258.68 125.231c0 .968-.697 1.751-1.665 1.751h-15.355c-.968 0-1.651-.783-1.651-1.751v-123.58c0-.967.683-1.75 1.651-1.75h15.355c.968 0 1.665.783 1.665 1.75v123.58z"})]})})},r2=`
.ui-atm {
  /* 1 unit of the 600 × 400 layout grid */
  --u: calc(100cqw / 600);
  --ui-atm-surface: #ffffff;
  --ui-atm-ring: rgba(10, 10, 10, 0.06);
  --ui-atm-text: #171717;
  --ui-atm-accent: #2f6bff;
  --ui-atm-caret: #171717;
  /* Same pink → violet as the Get Pro button */
  --ui-atm-halo-from: rgba(221, 6, 116, 0.18);
  --ui-atm-halo-to: rgba(94, 62, 224, 0.18);
  --ui-atm-dash: #e4e7ec; /* same gray as the lines in Outreach Branches */
  --ui-atm-face: #eef0f4;
  --ui-atm-online: #34c46a;
  --ui-atm-dot-ring: #e2f6e9;
  --ui-atm-dot-edge: rgba(52, 196, 106, 0.1);
  --ui-atm-tool-ring: #e5e5e5;
  --ui-atm-shadow: 0 calc(10 * var(--u)) calc(24 * var(--u)) rgba(0, 0, 0, 0.07), 0 calc(2 * var(--u)) calc(5 * var(--u)) rgba(0, 0, 0, 0.05);
  --ui-atm-ease: cubic-bezier(0.7, 0, 0.25, 1);
  --ui-atm-pop: cubic-bezier(0.34, 1.4, 0.64, 1);
  position: relative;
  width: 100%;
  aspect-ratio: 3 / 2;
  overflow: hidden;
  container-type: inline-size;
  font-family: "Inter", ui-sans-serif, system-ui, -apple-system, sans-serif;
  -webkit-font-smoothing: antialiased;
}
.ui-atm *, .ui-atm *::before, .ui-atm *::after { box-sizing: border-box; }

/* ---------- Dashed lines, revealed top to bottom ---------- */

.ui-atm-lines { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.ui-atm-line {
  fill: none;
  stroke: var(--ui-atm-dash);
  stroke-width: 2.4;
  stroke-linecap: round;
  stroke-dasharray: 6 7.23;
}
.ui-atm-reveal {
  fill: none;
  stroke: #fff;
  stroke-width: 8;
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  transition: stroke-dashoffset 700ms var(--ui-atm-ease);
}
.ui-atm:is([data-phase="sent"], [data-phase="team"]) .ui-atm-reveal { stroke-dashoffset: 0; }
.ui-atm[data-phase="reset"] .ui-atm-lines { opacity: 0; transition: opacity 500ms ease; }

/* ---------- Prompt ---------- */

.ui-atm-halo {
  position: absolute;
  left: 50%;
  top: calc(52 * var(--u));
  width: calc(400 * var(--u));
  height: calc(68 * var(--u));
  transform: translateX(-50%) scale(0.9);
  border-radius: 999px;
  background: linear-gradient(90deg, var(--ui-atm-halo-from), var(--ui-atm-halo-to));
  filter: blur(calc(22 * var(--u)));
  opacity: 0;
  transition: opacity 700ms ease, transform 900ms var(--ui-atm-ease);
}
.ui-atm:is([data-phase="sent"], [data-phase="team"]) .ui-atm-halo { opacity: 1; transform: translateX(-50%) scale(1); }

.ui-atm-prompt {
  position: absolute;
  left: 50%;
  top: calc(60 * var(--u));
  display: flex;
  align-items: center;
  gap: calc(12 * var(--u));
  width: calc(380 * var(--u));
  height: calc(52 * var(--u));
  padding: 0 calc(8 * var(--u)) 0 calc(20 * var(--u));
  transform: translateX(-50%);
  border-radius: 999px;
  background: var(--ui-atm-surface);
  box-shadow: 0 0 0 calc(1 * var(--u)) var(--ui-atm-ring), var(--ui-atm-shadow);
}
.ui-atm-text {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  /* A long prompt keeps its newest letters in view as it types: right-to-left overflow, left-aligned while it fits */
  direction: rtl;
  text-align: left;
  font-size: calc(15 * var(--u));
  line-height: 1.3;
  letter-spacing: -0.01em;
  white-space: nowrap;
  color: var(--ui-atm-text);
}
.ui-atm-typed { direction: ltr; unicode-bidi: isolate; }
.ui-atm-caret {
  display: inline-block;
  width: calc(1.6 * var(--u));
  height: calc(17 * var(--u));
  margin-left: calc(2 * var(--u));
  vertical-align: calc(-3 * var(--u));
  border-radius: 1px;
  background: var(--ui-atm-caret);
  animation: ui-atm-blink 1s steps(1) infinite;
}
.ui-atm-send {
  flex: none;
  display: grid;
  place-items: center;
  width: calc(36 * var(--u));
  height: calc(36 * var(--u));
  border-radius: 50%;
  background: var(--ui-atm-accent);
  transition: transform 200ms var(--ui-atm-pop), filter 200ms ease;
}
.ui-atm-send svg {
  width: calc(18 * var(--u));
  height: calc(18 * var(--u));
  fill: none;
  stroke: #fff;
  stroke-width: 2.2;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.ui-atm[data-phase="sent"] .ui-atm-send { animation: ui-atm-press 380ms var(--ui-atm-ease); }
.ui-atm[data-phase="reset"] .ui-atm-text { opacity: 0; transition: opacity 400ms ease; }

/* ---------- Agents ---------- */

.ui-atm-agent {
  position: absolute;
  top: calc(196 * var(--u));
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: calc(14 * var(--u));
  transform: translateX(-50%);
}
.ui-atm-node,
.ui-atm-role {
  opacity: 0;
  transform: translateY(calc(10 * var(--u))) scale(0.92);
  transition: opacity 360ms ease, transform 520ms var(--ui-atm-pop);
}
.ui-atm[data-phase="team"] .ui-atm-node {
  opacity: 1;
  transform: none;
  transition-delay: calc(var(--i) * 160ms);
}
.ui-atm[data-phase="team"] .ui-atm-role {
  opacity: 1;
  transform: none;
  transition-delay: calc(var(--i) * 160ms + 120ms);
}
.ui-atm[data-phase="reset"] .ui-atm-node,
.ui-atm[data-phase="reset"] .ui-atm-role { transform: none; transition: opacity 500ms ease; }

.ui-atm-node {
  position: relative;
  width: calc(84 * var(--u));
  height: calc(84 * var(--u));
  padding: calc(5 * var(--u));
  border-radius: 50%;
  background: var(--ui-atm-surface);
  box-shadow: inset 0 0 0 calc(1 * var(--u)) var(--ui-atm-ring), var(--ui-atm-shadow);
}
.ui-atm-face {
  display: block;
  width: 100%;
  height: 100%;
  overflow: hidden;
  border-radius: 50%;
  background: var(--ui-atm-face);
}
.ui-atm-face img { display: block; width: 100%; height: 100%; object-fit: cover; user-select: none; }
.ui-atm-dot {
  position: absolute;
  right: calc(1 * var(--u));
  bottom: calc(3 * var(--u));
  width: calc(24 * var(--u));
  height: calc(24 * var(--u));
  border: calc(7 * var(--u)) solid var(--ui-atm-dot-ring);
  border-radius: 50%;
  background: var(--ui-atm-online);
  box-shadow: 0 0 0 calc(2 * var(--u)) var(--ui-atm-dot-edge);
  transform: scale(0);
  transition: transform 420ms var(--ui-atm-pop);
}
.ui-atm[data-phase="team"] .ui-atm-dot { transform: scale(1); transition-delay: calc(var(--i) * 160ms + 360ms); }

/* Role pill: overlapping tool circles first, then the role */
.ui-atm-role {
  display: flex;
  align-items: center;
  gap: calc(10 * var(--u));
  height: calc(42 * var(--u));
  padding: 0 calc(15 * var(--u)) 0 calc(7 * var(--u));
  border-radius: 999px;
  background: var(--ui-atm-surface);
  box-shadow: 0 0 0 calc(1 * var(--u)) var(--ui-atm-ring), var(--ui-atm-shadow);
  font-size: calc(12.5 * var(--u));
  font-weight: 500;
  letter-spacing: -0.01em;
  white-space: nowrap;
  color: var(--ui-atm-text);
}
.ui-atm-role:not(:has(.ui-atm-tools)) { padding-left: calc(15 * var(--u)); }
/* A long role ends in … inside its pill – the pills never run into each other */
.ui-atm-role { max-width: calc(184 * var(--u)); }
.ui-atm-role > span:last-child { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.ui-atm-tools { display: flex; }
.ui-atm-tool {
  display: grid;
  place-items: center;
  width: calc(26 * var(--u));
  height: calc(26 * var(--u));
  border-radius: 50%;
  background: var(--ui-atm-surface);
  box-shadow: 0 0 0 calc(1 * var(--u)) var(--ui-atm-tool-ring), 0 calc(1.5 * var(--u)) calc(3 * var(--u)) rgba(0, 0, 0, 0.08);
}
/* The second circle sits slightly over the first */
.ui-atm-tool + .ui-atm-tool { margin-left: calc(-8 * var(--u)); }
.ui-atm-tool svg { width: calc(14 * var(--u)); height: calc(14 * var(--u)); }

@keyframes ui-atm-blink { 50% { opacity: 0; } }
@keyframes ui-atm-press {
  0% { transform: scale(1); }
  40% { transform: scale(0.86); }
  100% { transform: scale(1); }
}

@media (prefers-reduced-motion: reduce) {
  .ui-atm *, .ui-atm *::before { transition: none !important; animation: none !important; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-atm {
  --ui-atm-surface: #232326;
  --ui-atm-ring: rgba(255, 255, 255, 0.08);
  --ui-atm-text: #ededed;
  --ui-atm-accent: #2f6bff;
  --ui-atm-caret: #ededed;
  --ui-atm-halo-from: rgba(244, 114, 182, 0.16);
  --ui-atm-halo-to: rgba(167, 139, 250, 0.16);
  --ui-atm-dash: rgba(255, 255, 255, 0.14);
  --ui-atm-face: #2e2e33;
  --ui-atm-online: #3fd17a;
  --ui-atm-dot-ring: #24392c;
  --ui-atm-dot-edge: rgba(63, 209, 122, 0.12);
  --ui-atm-tool-ring: rgba(255, 255, 255, 0.12);
  --ui-atm-shadow: 0 calc(10 * var(--u)) calc(24 * var(--u)) rgba(0, 0, 0, 0.4), 0 calc(2 * var(--u)) calc(5 * var(--u)) rgba(0, 0, 0, 0.3);
}
:where(.dark, [data-theme="dark"]) .ui-atm-tool { background: #f4f4f5; }
`;e1("b",Object.freeze(Object.defineProperty({__proto__:null,AgentTeam:a2},Symbol.toStringTag,{value:"Module"})));const s2=7,y1=110;function n2({items:r,index:o,defaultIndex:d,onIndexChange:z,onSelect:L,itemWidth:R=280,itemHeight:u=280,angle:M=50,reflection:_=!0,caption:E=!0,renderCaption:b,controls:C=!0,ticks:T=!0,sound:A=!1,"aria-label":D="Cover flow",className:I}){const F=r.length,g=Math.max(F-1,0),x=(s=>Math.min(Math.max(s,0),g))(o??d??Math.floor(g/2)),[S,P]=i.useState(x),[w,H]=i.useState(1),[U,Z]=i.useState(1),J=i.useRef(null),K=i.useRef([]),$=i.useRef({pos:x,target:x,vel:0,raf:0,last:0,active:x}),n=i.useRef({angle:M,scale:U,itemWidth:R,onIndexChange:z,sound:A,count:F});n.current={angle:M,scale:U,itemWidth:R,onIndexChange:z,sound:A,count:F};const t=i.useRef(!1);i.useEffect(()=>{const s=window.matchMedia("(prefers-reduced-motion: reduce)");t.current=s.matches;const c=()=>t.current=s.matches;return s.addEventListener("change",c),()=>s.removeEventListener("change",c)},[]);const a=i.useRef(null),l=()=>{const s=a.current;if(!s||s.state!=="running")return;const c=s.currentTime,j=s.createOscillator(),O=s.createGain();j.type="triangle",j.frequency.setValueAtTime(2200,c),j.frequency.exponentialRampToValueAtTime(900,c+.03),O.gain.setValueAtTime(1e-4,c),O.gain.exponentialRampToValueAtTime(.05,c+.004),O.gain.exponentialRampToValueAtTime(1e-4,c+.045),j.connect(O).connect(s.destination),j.start(c),j.stop(c+.05)},h=()=>{if(!n.current.sound)return;const s=window.AudioContext??window.webkitAudioContext;!a.current&&s&&(a.current=new s),a.current?.state==="suspended"&&a.current.resume()};i.useEffect(()=>()=>{a.current?.close()},[]);const m=i.useCallback(()=>{const{pos:s}=$.current,{angle:c,scale:j,itemWidth:O}=n.current,q=O*.78*j,Y=O*.27*j,h1=O*.7*j;K.current.forEach((r1,R2)=>{if(!r1)return;const p1=R2-s,u1=Math.abs(p1);if(u1>s2+1){r1.style.visibility="hidden";return}const d1=Math.min(u1,1),$1=Math.sign(p1),T2=$1*(d1*q+Math.max(u1-1,0)*Y);r1.style.visibility="";const B2=1-d1*.08-Math.min(Math.max(u1-1,0),4)*.015;r1.style.transform=`translate3d(${T2}px, 0, ${-d1*h1}px) rotateY(${-$1*d1*c}deg) scale(${B2.toFixed(4)})`,r1.style.zIndex=String(1e3-Math.round(u1*10)),r1.style.setProperty("--ui-cf-t",d1.toFixed(3)),r1.style.setProperty("--ui-cf-d",Math.min(Math.max(p1,-1.5),1.5).toFixed(3)),r1.dataset.side=p1<0?"left":"right"});const a1=Math.round(Math.min(Math.max(s,0),n.current.count-1));a1!==$.current.active&&(H(a1>$.current.active?1:-1),$.current.active=a1,P(a1),n.current.onIndexChange?.(a1),l())},[]),p=i.useCallback(()=>{const s=$.current;if(s.raf)return;s.last=performance.now();const c=j=>{const O=Math.min(j-s.last,32)/1e3;s.last=j;const q=190,Y=2*Math.sqrt(q)*.92;if(s.vel+=(q*(s.target-s.pos)-Y*s.vel)*O,s.pos+=s.vel*O,Math.abs(s.target-s.pos)<6e-4&&Math.abs(s.vel)<.002){s.pos=s.target,s.vel=0,s.raf=0,m();return}m(),s.raf=requestAnimationFrame(c)};s.raf=requestAnimationFrame(c)},[m]),v=i.useCallback(s=>{const c=$.current;c.target=Math.min(Math.max(Math.round(s),0),n.current.count-1),t.current?(c.pos=c.target,c.vel=0,m()):p()},[m,p]);i.useEffect(()=>()=>cancelAnimationFrame($.current.raf),[]),i.useEffect(()=>{o!==void 0&&o!==Math.round($.current.target)&&v(o)},[o,v]),i.useEffect(()=>{$.current.target>g?v(g):m()},[g,v,m]),i.useLayoutEffect(()=>{const s=J.current;if(!s)return;const c=()=>Z(Math.min(1,Math.max(.5,s.clientWidth/(R*3.2))));c();const j=new ResizeObserver(c);return j.observe(s),()=>j.disconnect()},[R]),i.useLayoutEffect(m);const k=i.useRef(0);i.useEffect(()=>{const s=J.current;if(!s)return;const c=j=>{const O=j.shiftKey&&!j.deltaX?j.deltaY:j.deltaX;if(Math.abs(O)<=Math.abs(j.deltaY)&&!j.shiftKey)return;j.preventDefault(),h();const q=$.current,Y=y1*n.current.scale*1.4;q.target=Math.min(Math.max(q.target+O/Y,-.35),n.current.count-1+.35),p(),window.clearTimeout(k.current),k.current=window.setTimeout(()=>v(q.target+Math.sign(O)*.3),110)};return s.addEventListener("wheel",c,{passive:!1}),()=>{s.removeEventListener("wheel",c),window.clearTimeout(k.current)}},[p,v]);const N=i.useRef(null),G=s=>{if(s.button!==0)return;h();const c=s.target.closest("[data-cf-index]");N.current={id:s.pointerId,x:s.clientX,from:$.current.pos,moved:!1,hit:c?Number(c.dataset.cfIndex):null,samples:[{x:s.clientX,t:performance.now()}]}},y=s=>{const c=N.current;if(!c||c.id!==s.pointerId)return;const j=s.clientX-c.x;if(!c.moved){if(Math.abs(j)<6)return;c.moved=!0,s.currentTarget.setPointerCapture(s.pointerId),s.currentTarget.dataset.dragging=""}const O=$.current;cancelAnimationFrame(O.raf),O.raf=0;let q=c.from-j/(y1*n.current.scale);const Y=n.current.count-1;q<0&&(q=q*.3),q>Y&&(q=Y+(q-Y)*.3),O.pos=O.target=q,O.vel=0,c.samples.push({x:s.clientX,t:performance.now()}),c.samples.length>6&&c.samples.shift(),m()},f=s=>{const c=N.current;if(!c||c.id!==s.pointerId)return;if(N.current=null,delete s.currentTarget.dataset.dragging,!c.moved){if(c.hit===null)return;c.hit===Math.round($.current.target)?L?.(r[c.hit],c.hit):v(c.hit);return}const j=c.samples[0],O=c.samples[c.samples.length-1],q=Math.max(O.t-j.t,1),Y=-((O.x-j.x)/q)*1e3/(y1*n.current.scale),h1=$.current;h1.vel=t.current?0:Y;let a1=Math.round(h1.pos+Y*.18);Math.abs(Y)>.8&&a1===Math.round(c.from)&&(a1+=Math.sign(Y)),v(a1)},X=s=>{const c=Math.round($.current.target),j={ArrowLeft:c-1,ArrowRight:c+1,Home:0,End:g};s.key in j?(s.preventDefault(),h(),v(j[s.key])):(s.key==="Enter"||s.key===" ")&&L&&s.target===s.currentTarget&&(s.preventDefault(),L(r[c],c))},V=r[S],Q=Math.round(R*U),t1=Math.round(u*U),s1=(s,c=!1)=>e.jsx("div",{className:"ui-cf__media",children:s.cover??(s.image?e.jsx("img",{src:s.image,alt:c?"":s.alt??s.title??"",draggable:!1,loading:"lazy",decoding:"async",onError:j=>j.currentTarget.style.visibility="hidden"}):null)});return e.jsxs("div",{className:["ui-cf",I].filter(Boolean).join(" "),style:{"--ui-cf-w":`${Q}px`,"--ui-cf-h":`${t1}px`},"data-reflection":_||void 0,children:[e.jsx("style",{href:"ui-cover-flow",precedence:"default",children:o2}),e.jsx("div",{ref:J,className:"ui-cf__viewport",role:"region","aria-roledescription":"carousel","aria-label":D,tabIndex:0,onKeyDown:X,onPointerDown:G,onPointerMove:y,onPointerUp:f,onPointerCancel:f,"data-selectable":L?"":void 0,children:e.jsx("div",{className:"ui-cf__stage",style:{perspective:`${Math.round(1e3*U)}px`},children:r.map((s,c)=>e.jsxs("div",{ref:j=>{K.current[c]=j},className:"ui-cf__item","data-cf-index":c,"data-active":c===S||void 0,role:"group","aria-roledescription":"slide","aria-label":`${c+1} of ${F}${s.title?`: ${s.title}`:""}`,"aria-hidden":c!==S||void 0,children:[e.jsx("div",{className:"ui-cf__ground","aria-hidden":"true"}),e.jsx("div",{className:"ui-cf__card",children:s1(s)}),_&&e.jsx("div",{className:"ui-cf__reflection","aria-hidden":"true",inert:!0,children:e.jsx("div",{className:"ui-cf__card",children:s1(s,!0)})})]},s.id))})}),(E||C||T)&&e.jsxs("div",{className:"ui-cf__footer",children:[e.jsxs("div",{className:"ui-cf__row",children:[C&&e.jsx("button",{type:"button",className:"ui-cf__nav","aria-label":"Previous",disabled:S===0,onClick:()=>v(Math.round($.current.target)-1),children:e.jsx("svg",{viewBox:"0 0 16 16","aria-hidden":"true",children:e.jsx("path",{d:"M10 3.5 5.5 8l4.5 4.5"})})}),E&&e.jsx("div",{className:"ui-cf__caption","aria-live":"polite",children:e.jsx("div",{className:"ui-cf__caption-in","data-dir":w>0?"next":"prev",children:V&&(b?b(V,S):e.jsxs(e.Fragment,{children:[V.title&&e.jsx("div",{className:"ui-cf__title",children:V.title}),V.subtitle&&e.jsx("div",{className:"ui-cf__subtitle",children:V.subtitle})]}))},V?.id)}),C&&e.jsx("button",{type:"button",className:"ui-cf__nav","aria-label":"Next",disabled:S===g,onClick:()=>v(Math.round($.current.target)+1),children:e.jsx("svg",{viewBox:"0 0 16 16","aria-hidden":"true",children:e.jsx("path",{d:"M6 3.5 10.5 8 6 12.5"})})})]}),T&&F>15&&e.jsxs("div",{className:"ui-cf__counter","aria-hidden":"true",children:[S+1," / ",F]}),T&&F>1&&F<=15&&e.jsx("div",{className:"ui-cf__ticks",children:r.map((s,c)=>e.jsx("button",{type:"button",tabIndex:-1,className:"ui-cf__tick","aria-label":`Show ${s.title??`cover ${c+1}`}`,"aria-current":c===S||void 0,onClick:()=>v(c)},s.id))})]})]})}const o2=`
.ui-cf {
  --ui-cf-ink: #171717;
  --ui-cf-muted: #8a8a8a;
  --ui-cf-card: #f1f1f1;
  --ui-cf-edge: rgba(0, 0, 0, 0.08);
  --ui-cf-dim: rgba(255, 255, 255, 0.24);
  --ui-cf-shadow: 0 1px 2px rgba(0, 0, 0, 0.05), 0 10px 20px -12px rgba(0, 0, 0, 0.18);
  --ui-cf-reflect: 0.22;
  --ui-cf-ground: rgba(0, 0, 0, 0.16);
  --ui-cf-tick: rgba(0, 0, 0, 0.16);
  --ui-cf-nav: #ffffff;
  --ui-cf-nav-line: #e7e7e7;
  --ui-cf-focus: rgba(23, 23, 23, 0.25);
  --ui-cf-ease: cubic-bezier(0.22, 1, 0.36, 1);
  display: grid;
  gap: 4px;
  width: 100%;
  min-width: 0;
  font-family: "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  -webkit-font-smoothing: antialiased;
}

/* Soft fade on both sides, so the stacks run out instead of being cut off */
.ui-cf__viewport {
  position: relative;
  overflow: hidden;
  padding: calc(var(--ui-cf-h) * 0.08) 0 0;
  height: calc(var(--ui-cf-h) * 1.08);
  border-radius: 12px;
  outline: none;
  cursor: grab;
  touch-action: pan-y;
  user-select: none;
  -webkit-user-select: none;
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 9%, #000 91%, transparent);
  mask-image: linear-gradient(90deg, transparent, #000 9%, #000 91%, transparent);
}
.ui-cf[data-reflection] .ui-cf__viewport { height: calc(var(--ui-cf-h) * 1.4); }
.ui-cf__viewport[data-dragging] { cursor: grabbing; }
.ui-cf__viewport:focus-visible .ui-cf__item[data-active] .ui-cf__card {
  box-shadow: var(--ui-cf-shadow), 0 0 0 3px var(--ui-cf-focus);
}

.ui-cf__stage {
  position: relative;
  height: var(--ui-cf-h);
  transform-style: preserve-3d;
}
.ui-cf__item {
  position: absolute;
  top: 0;
  left: 50%;
  width: var(--ui-cf-w);
  height: var(--ui-cf-h);
  margin-left: calc(var(--ui-cf-w) / -2);
  transform-style: preserve-3d;
  will-change: transform;
}
.ui-cf__viewport[data-selectable] .ui-cf__item[data-active] { cursor: pointer; }
.ui-cf__card {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  border-radius: 12px;
  background: var(--ui-cf-card);
  box-shadow: var(--ui-cf-shadow);
}
.ui-cf__media {
  position: absolute;
  inset: 0 -8%;
  transform: translateX(calc(var(--ui-cf-d, 0) * -5%));
}
.ui-cf__media > img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  pointer-events: none;
}
/* A soft shadow on the floor that fades as a cover turns away */
.ui-cf__ground {
  position: absolute;
  left: 10%;
  right: 10%;
  bottom: -3px;
  height: 8px;
  border-radius: 50%;
  background: var(--ui-cf-ground);
  filter: blur(5px);
  opacity: calc(1 - var(--ui-cf-t, 0) * 0.7);
  pointer-events: none;
}
/* Hairline edge, a dim that grows as a cover turns away, and a sheen on the side facing the light */
.ui-cf__card::before,
.ui-cf__card::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
}
.ui-cf__card::before {
  z-index: 2;
  box-shadow: inset 0 0 0 1px var(--ui-cf-edge);
  background: linear-gradient(90deg, rgba(255, 255, 255, 0.22), transparent 45%);
  opacity: calc(var(--ui-cf-t, 0) * 0.9);
}
.ui-cf__item[data-side="right"] .ui-cf__card::before {
  background: linear-gradient(270deg, rgba(255, 255, 255, 0.22), transparent 45%);
}
.ui-cf__card::after {
  z-index: 1;
  background: var(--ui-cf-dim);
  opacity: var(--ui-cf-t, 0);
}

/* The floor: a flipped copy that fades out – a mask, so it works on any background */
.ui-cf__reflection {
  position: absolute;
  top: 100%;
  left: 0;
  width: 100%;
  height: 32%;
  margin-top: 2px;
  overflow: hidden;
  pointer-events: none;
  -webkit-mask-image: linear-gradient(to bottom, rgba(0, 0, 0, var(--ui-cf-reflect)), transparent 85%);
  mask-image: linear-gradient(to bottom, rgba(0, 0, 0, var(--ui-cf-reflect)), transparent 85%);
}
.ui-cf__reflection > .ui-cf__card {
  height: var(--ui-cf-h);
  transform: scaleY(-1);
  transform-origin: 50% calc(var(--ui-cf-h) / 2);
  box-shadow: none;
}
.ui-cf__reflection > .ui-cf__card {
  position: absolute;
  bottom: auto;
  top: 0;
}

/* Caption with previous / next on either side, position ticks below */
.ui-cf__footer {
  position: relative;
  z-index: 1;
  display: grid;
  justify-items: center;
  gap: 14px;
  margin-top: calc(var(--ui-cf-h) * -0.04);
}
.ui-cf:not([data-reflection]) .ui-cf__footer { margin-top: 12px; }
.ui-cf__row {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  min-height: 44px;
}
.ui-cf__counter { color: var(--ui-cf-muted); font-size: 12px; line-height: 14px; font-variant-numeric: tabular-nums; }
.ui-cf__ticks {
  display: flex;
  align-items: center;
  gap: 2px;
}
.ui-cf__tick {
  display: grid;
  place-items: center;
  width: 14px;
  height: 14px;
  padding: 0;
  border: 0;
  background: none;
  cursor: pointer;
}
.ui-cf__tick::before {
  content: "";
  width: 5px;
  height: 5px;
  border-radius: 999px;
  background: var(--ui-cf-tick);
  transition: width 320ms var(--ui-cf-ease), background-color 200ms ease;
}
.ui-cf__tick[aria-current]::before {
  width: 14px;
  background: var(--ui-cf-ink);
}
.ui-cf__tick:hover::before { background: var(--ui-cf-muted); }
.ui-cf__tick[aria-current]:hover::before { background: var(--ui-cf-ink); }
.ui-cf__caption {
  display: grid;
  min-width: min(220px, 50vw);
  text-align: center;
}
.ui-cf__caption-in { animation: ui-cf-in 420ms var(--ui-cf-ease) both; }
.ui-cf__caption-in[data-dir="prev"] { animation-name: ui-cf-in-prev; }
.ui-cf__title {
  color: var(--ui-cf-ink);
  font-size: 15px;
  font-weight: 600;
  letter-spacing: -0.01em;
  line-height: 1.35;
}
.ui-cf__subtitle {
  color: var(--ui-cf-muted);
  font-size: 13px;
  line-height: 1.4;
}
.ui-cf__nav {
  display: grid;
  place-items: center;
  flex: none;
  width: 32px;
  height: 32px;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: var(--ui-cf-nav);
  box-shadow: inset 0 0 0 1px var(--ui-cf-nav-line), 0 1px 2px rgba(0, 0, 0, 0.05);
  color: var(--ui-cf-ink);
  cursor: pointer;
  transition: transform 160ms var(--ui-cf-ease), opacity 160ms ease;
}
.ui-cf__nav:active { transform: scale(0.92); }
.ui-cf__nav:disabled { opacity: 0.35; cursor: default; transform: none; }
.ui-cf__nav:focus-visible { outline: 2px solid var(--ui-cf-focus); outline-offset: 2px; }
.ui-cf__nav svg {
  width: 14px;
  height: 14px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.7;
  stroke-linecap: round;
  stroke-linejoin: round;
}
@media (pointer: coarse) {
  .ui-cf__nav { width: 40px; height: 40px; }
}

/* The caption rises in from the direction of travel */
@keyframes ui-cf-in {
  from { opacity: 0; transform: translate(14px, 4px); filter: blur(3px); }
  to { opacity: 1; transform: none; filter: none; }
}
@keyframes ui-cf-in-prev {
  from { opacity: 0; transform: translate(-14px, 4px); filter: blur(3px); }
  to { opacity: 1; transform: none; filter: none; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-cf__caption-in { animation: none; }
  .ui-cf__media { transform: none; }
  .ui-cf__tick::before { transition: none; }
  .ui-cf__nav { transition: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-cf {
  --ui-cf-ink: #ededed;
  --ui-cf-muted: #8f8f8f;
  --ui-cf-card: #1d1d20;
  --ui-cf-edge: rgba(255, 255, 255, 0.1);
  --ui-cf-dim: rgba(0, 0, 0, 0.5);
  --ui-cf-shadow: 0 1px 2px rgba(0, 0, 0, 0.3), 0 12px 24px -14px rgba(0, 0, 0, 0.6);
  --ui-cf-reflect: 0.3;
  --ui-cf-ground: rgba(0, 0, 0, 0.45);
  --ui-cf-tick: rgba(255, 255, 255, 0.2);
  --ui-cf-nav: #1d1d20;
  --ui-cf-nav-line: rgba(255, 255, 255, 0.1);
  --ui-cf-focus: rgba(255, 255, 255, 0.35);
}
`;e1("c",Object.freeze(Object.defineProperty({__proto__:null,CoverFlow:n2},Symbol.toStringTag,{value:"Module"})));function l2({className:r,label:o="Stacked calendar cards marked empty, with a disabled join meeting button"}){const d="ui-ec"+i.useId().replace(/[^a-zA-Z0-9_-]/g,"");return e.jsxs("div",{className:["ui-ec",r].filter(Boolean).join(" "),role:"img","aria-label":o,children:[e.jsx("style",{href:"ui-empty-calendar",precedence:"default",children:c2}),e.jsxs("svg",{className:"ui-ec-art",viewBox:"0 0 320 240","aria-hidden":"true",children:[e.jsxs("defs",{children:[e.jsx("filter",{id:`${d}-blur`,x:"-30%",y:"-100%",width:"160%",height:"300%",children:e.jsx("feGaussianBlur",{stdDeviation:"14"})}),e.jsx("filter",{id:`${d}-shadow`,x:"-20%",y:"-20%",width:"140%",height:"140%",children:e.jsx("feDropShadow",{className:"ui-ec-drop",dx:"0",dy:"3",stdDeviation:"4",floodColor:"#000000",floodOpacity:"0.06"})}),e.jsxs("linearGradient",{id:`${d}-blob`,x1:"0%",y1:"0%",x2:"100%",y2:"0%",children:[e.jsx("stop",{offset:"0%",stopColor:"#FFA0AB",stopOpacity:"0.25"}),e.jsx("stop",{offset:"33%",stopColor:"#FFB89E",stopOpacity:"0.25"}),e.jsx("stop",{offset:"66%",stopColor:"#C8A8E5",stopOpacity:"0.25"}),e.jsx("stop",{offset:"100%",stopColor:"#A8B5FF",stopOpacity:"0.25"})]}),e.jsxs("linearGradient",{id:`${d}-stroke`,x1:"0%",y1:"0%",x2:"100%",y2:"0%",children:[e.jsx("stop",{className:"ui-ec-edge",offset:"0%",stopColor:"#E4E7EC"}),e.jsx("stop",{offset:"18%",stopColor:"#FFB5BC"}),e.jsx("stop",{offset:"40%",stopColor:"#FFC5AB"}),e.jsx("stop",{offset:"60%",stopColor:"#D5BBEF"}),e.jsx("stop",{offset:"82%",stopColor:"#B5C0FF"}),e.jsx("stop",{className:"ui-ec-edge",offset:"100%",stopColor:"#E4E7EC"})]})]}),e.jsxs("g",{transform:"translate(30 47) scale(0.814)",children:[e.jsx("g",{className:"ui-ec-back ui-ec-back-left",children:e.jsx(L1,{shadow:`url(#${d}-shadow)`})}),e.jsx("g",{className:"ui-ec-back ui-ec-back-right",children:e.jsx(L1,{shadow:`url(#${d}-shadow)`})}),e.jsxs("g",{className:"ui-ec-front",children:[e.jsx("ellipse",{className:"ui-ec-blob",cx:"160",cy:"152",rx:"125",ry:"35",fill:`url(#${d}-blob)`,filter:`url(#${d}-blur)`}),e.jsx(L1,{shadow:`url(#${d}-shadow)`}),e.jsx("path",{d:"M40 150 A 10 10 0 0 0 50 160 L270 160 A 10 10 0 0 0 280 150",fill:"none",stroke:`url(#${d}-stroke)`,strokeWidth:"0.5"})]})]})]})]})}function L1({shadow:r}){return e.jsxs(e.Fragment,{children:[e.jsx("rect",{className:"ui-ec-card",x:"40",y:"20",width:"240",height:"140",rx:"10",fill:"#FFFFFF",stroke:"#E4E7EC",strokeWidth:"0.5",filter:r}),e.jsx("text",{className:"ui-ec-title",x:"56",y:"48",fontSize:"13",fontWeight:"500",fill:"#8A8A8A",children:"Calendar"}),e.jsxs("g",{transform:"translate(218 34)",children:[e.jsx("rect",{className:"ui-ec-badge",width:"46",height:"18",rx:"5",fill:"#FEF8EF"}),e.jsx("text",{x:"23",y:"12",textAnchor:"middle",fontSize:"9",fontWeight:"600",letterSpacing:"0.06em",fill:"#FAB082",children:"EMPTY"})]}),e.jsx("rect",{className:"ui-ec-bar",x:"56",y:"64",width:"208",height:"7",rx:"2",fill:"#EFF1F4"}),e.jsx("rect",{className:"ui-ec-bar",x:"56",y:"74",width:"208",height:"7",rx:"2",fill:"#EFF1F4"}),e.jsx("rect",{className:"ui-ec-bar",x:"56",y:"84",width:"168",height:"7",rx:"2",fill:"#EFF1F4"}),e.jsxs("g",{transform:"translate(56 104)",children:[e.jsx("rect",{className:"ui-ec-btn",width:"208",height:"40",rx:"8",fill:"#F4F4F6",stroke:"#E4E7EC",strokeWidth:"0.5"}),e.jsxs("g",{className:"ui-ec-btn-ink",transform:"translate(64 14)",fill:"none",stroke:"#9A9AA3",strokeWidth:"1.3",strokeLinecap:"round",strokeLinejoin:"round",children:[e.jsx("circle",{cx:"6",cy:"6",r:"5"}),e.jsx("line",{x1:"2.5",y1:"9.5",x2:"9.5",y2:"2.5"})]}),e.jsx("text",{className:"ui-ec-btn-label",x:"84",y:"24",fontSize:"10",fontWeight:"500",fill:"#9A9AA3",children:"Join meeting"})]})]})}const c2=`
.ui-ec {
  position: relative;
  width: 100%;
  aspect-ratio: 3 / 2;
  overflow: hidden;
  font-family: "Inter", ui-sans-serif, system-ui, -apple-system, sans-serif;
}
.ui-ec-art {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
}

/* Placeholder lines shimmer softly */
.ui-ec-bar { animation: ui-ec-shimmer 2.4s ease-in-out infinite; }
@keyframes ui-ec-shimmer {
  0%, 100% { fill: #EFF1F4; }
  50% { fill: #DDE1E5; }
}

/* The glow under the front card breathes */
.ui-ec-blob {
  transform-origin: 160px 152px;
  animation: ui-ec-breathe 5s ease-in-out infinite;
}
@keyframes ui-ec-breathe {
  0%, 100% { opacity: 0.85; transform: scale(1); }
  50% { opacity: 1; transform: scale(1.06); }
}

/* Front card: lifts and tilts on hover */
.ui-ec-front {
  transform-origin: 160px 90px;
  transition: transform 0.35s cubic-bezier(0.22, 0.61, 0.36, 1);
}
.ui-ec-front:hover { transform: translate(0, -8px) rotate(2deg); }

/* Back cards: fanned out, slide further on hover */
.ui-ec-back {
  transform-box: fill-box;
  transform-origin: center;
  transition: transform 0.35s cubic-bezier(0.22, 0.61, 0.36, 1);
}
.ui-ec-back-left { transform: translate(-22px, 0) rotate(-3deg); }
.ui-ec-back-left:hover { transform: translate(-48px, 4px) rotate(-7deg); }
.ui-ec-back-right { transform: translate(22px, 0) rotate(3deg); }
.ui-ec-back-right:hover { transform: translate(48px, 4px) rotate(7deg); }

@media (prefers-reduced-motion: reduce) {
  .ui-ec-bar, .ui-ec-blob { animation: none; }
  .ui-ec-front, .ui-ec-back { transition: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-ec-card { fill: #232326; stroke: rgba(255, 255, 255, 0.08); }
:where(.dark, [data-theme="dark"]) .ui-ec-drop { flood-opacity: 0.4; }
:where(.dark, [data-theme="dark"]) .ui-ec-edge { stop-color: #3a3a3f; }
:where(.dark, [data-theme="dark"]) .ui-ec-title { fill: #8f8f8f; }
:where(.dark, [data-theme="dark"]) .ui-ec-badge { fill: rgba(250, 176, 130, 0.16); }
:where(.dark, [data-theme="dark"]) .ui-ec-bar { fill: #2a2a2d; }
@media (prefers-reduced-motion: no-preference) {
  :where(.dark, [data-theme="dark"]) .ui-ec-bar { animation-name: ui-ec-shimmer-dark; }
}
:where(.dark, [data-theme="dark"]) .ui-ec-btn { fill: #2a2a2d; stroke: rgba(255, 255, 255, 0.08); }
:where(.dark, [data-theme="dark"]) .ui-ec-btn-ink { stroke: #6b6b70; }
:where(.dark, [data-theme="dark"]) .ui-ec-btn-label { fill: #6b6b70; }
@keyframes ui-ec-shimmer-dark {
  0%, 100% { fill: #2a2a2d; }
  50% { fill: #36363b; }
}
`;e1("e",Object.freeze(Object.defineProperty({__proto__:null,EmptyCalendar:l2},Symbol.toStringTag,{value:"Module"})));const u2=["0s","-7.33s","-14.66s"];function d2({className:r,label:o="A Grok tile with data nodes orbiting around it"}){const d="ui-eo"+i.useId().replace(/[^a-zA-Z0-9_-]/g,"");return e.jsxs("div",{className:["ui-eo",r].filter(Boolean).join(" "),role:"img","aria-label":o,children:[e.jsx("style",{href:"ui-enrichment-orbit",precedence:"default",children:f2}),e.jsxs("svg",{className:"ui-eo-art",viewBox:"0 0 320 240","aria-hidden":"true",children:[e.jsxs("defs",{children:[e.jsxs("filter",{id:`${d}-tile`,x:"-30%",y:"-30%",width:"160%",height:"160%",children:[e.jsx("feGaussianBlur",{in:"SourceAlpha",stdDeviation:"4",result:"dropBlur"}),e.jsx("feOffset",{in:"dropBlur",dx:"0",dy:"3",result:"dropOffset"}),e.jsx("feFlood",{className:"ui-eo-drop",floodColor:"#000000",floodOpacity:"0.06",result:"dropColor"}),e.jsx("feComposite",{in:"dropColor",in2:"dropOffset",operator:"in",result:"dropShadow"}),e.jsx("feOffset",{in:"SourceAlpha",dx:"0",dy:"-4",result:"alphaUp"}),e.jsx("feComposite",{in:"SourceAlpha",in2:"alphaUp",operator:"out",result:"sliver"}),e.jsx("feFlood",{className:"ui-eo-sliver",floodColor:"#EAECEF",floodOpacity:"1",result:"innerColor"}),e.jsx("feComposite",{in:"innerColor",in2:"sliver",operator:"in",result:"innerShadow"}),e.jsxs("feMerge",{children:[e.jsx("feMergeNode",{in:"dropShadow"}),e.jsx("feMergeNode",{in:"SourceGraphic"}),e.jsx("feMergeNode",{in:"innerShadow"})]})]}),e.jsxs("filter",{id:`${d}-node`,x:"-60%",y:"-60%",width:"220%",height:"220%",children:[e.jsx("feGaussianBlur",{in:"SourceAlpha",stdDeviation:"2.5",result:"dropBlur"}),e.jsx("feOffset",{in:"dropBlur",dx:"0",dy:"2",result:"dropOffset"}),e.jsx("feFlood",{className:"ui-eo-drop",floodColor:"#000000",floodOpacity:"0.07",result:"dropColor"}),e.jsx("feComposite",{in:"dropColor",in2:"dropOffset",operator:"in",result:"dropShadow"}),e.jsx("feOffset",{in:"SourceAlpha",dx:"0",dy:"-3",result:"alphaUp"}),e.jsx("feComposite",{in:"SourceAlpha",in2:"alphaUp",operator:"out",result:"sliver"}),e.jsx("feFlood",{className:"ui-eo-sliver",floodColor:"#EAECEF",floodOpacity:"1",result:"innerColor"}),e.jsx("feComposite",{in:"innerColor",in2:"sliver",operator:"in",result:"innerShadow"}),e.jsxs("feMerge",{children:[e.jsx("feMergeNode",{in:"dropShadow"}),e.jsx("feMergeNode",{in:"SourceGraphic"}),e.jsx("feMergeNode",{in:"innerShadow"})]})]}),e.jsxs("linearGradient",{id:`${d}-comet`,children:[e.jsx("stop",{offset:"0%",stopColor:"#FF6B5C",stopOpacity:"0"}),e.jsx("stop",{offset:"22%",stopColor:"#FFB89E",stopOpacity:"0.9"}),e.jsx("stop",{offset:"50%",stopColor:"#C8A8E5",stopOpacity:"0.9"}),e.jsx("stop",{offset:"78%",stopColor:"#A8B5FF",stopOpacity:"0.9"}),e.jsx("stop",{offset:"100%",stopColor:"#A8B5FF",stopOpacity:"0"})]})]}),e.jsxs("g",{className:"ui-eo-rings",fill:"none",stroke:"#E4E7EC",strokeWidth:"1.2",children:[e.jsx("circle",{cx:"160",cy:"120",r:"56",strokeOpacity:"0.45"}),e.jsx("circle",{cx:"160",cy:"120",r:"80"})]}),e.jsx("g",{className:"ui-eo-spin",children:e.jsx("path",{fill:"none",stroke:`url(#${d}-comet)`,strokeWidth:"1.6",strokeLinecap:"round",d:"M114.1 54.5 A80 80 0 0 1 205.9 54.5"})}),e.jsx("g",{className:"ui-eo-spin ui-eo-reverse",children:e.jsx("path",{fill:"none",stroke:`url(#${d}-comet)`,strokeWidth:"1.6",strokeLinecap:"round",d:"M120.4 80.4 A56 56 0 0 1 199.6 80.4"})}),e.jsx("rect",{className:"ui-eo-tile",x:"134",y:"94",width:"52",height:"52",rx:"12",fill:"#FFFFFF",stroke:"#E4E7EC",strokeWidth:"0.5",filter:`url(#${d}-tile)`}),e.jsx(m2,{x:147,y:107,size:26}),u2.map(z=>e.jsx("g",{className:"ui-eo-orbit",style:{animationDelay:z},children:e.jsxs("g",{className:"ui-eo-upright",style:{animationDelay:z},children:[e.jsx("circle",{className:"ui-eo-tile",cx:"160",cy:"40",r:"17",fill:"#FFFFFF",stroke:"#E4E7EC",strokeWidth:"0.5",filter:`url(#${d}-node)`}),e.jsx("g",{transform:"translate(154 34) scale(0.0288)",className:"ui-eo-icon",fill:"#6B6F76",fillOpacity:"0.55",children:e.jsx("path",{d:"M278 88C278 115.614 300.386 138 328 138H366C393.614 138 416 160.386 416 188V228C416 255.614 393.614 278 366 278H328C300.386 278 278 300.386 278 328V366C278 393.614 255.614 416 228 416H188C160.386 416 138 393.614 138 366V328C138 300.386 115.614 278 88 278H50C22.3858 278 0 255.614 0 228V188C0 160.386 22.3858 138 50 138H88C115.614 138 138 115.614 138 88V50C138 22.3858 160.386 0 188 0H228C255.614 0 278 22.3858 278 50V88ZM140 226C140 253.614 162.386 276 190 276H226C253.614 276 276 253.614 276 226V190C276 162.386 253.614 140 226 140H190C162.386 140 140 162.386 140 190V226Z"})})]})},z))]})]})}const f2=`
.ui-eo {
  position: relative;
  width: 100%;
  aspect-ratio: 3 / 2;
  overflow: hidden;
}
.ui-eo-art {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
}

/* Comets: one full turn around the center every 7 s */
.ui-eo-spin {
  transform-origin: 160px 120px;
  animation: ui-eo-turn 7s linear infinite;
}
.ui-eo-reverse { animation-direction: reverse; }

/* Nodes: one orbit every 22 s, turned back around their own center to stay upright */
.ui-eo-orbit {
  transform-origin: 160px 120px;
  animation: ui-eo-turn 22s linear infinite;
}
.ui-eo-upright {
  transform-box: fill-box;
  transform-origin: center;
  animation: ui-eo-turn 22s linear infinite reverse;
}
@keyframes ui-eo-turn {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

/* Reduced motion: everything stays put, the nodes keep their staggered spots on the ring */
@media (prefers-reduced-motion: reduce) {
  .ui-eo-spin, .ui-eo-orbit, .ui-eo-upright { animation-play-state: paused; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-eo-rings { stroke: rgba(255, 255, 255, 0.14); }
:where(.dark, [data-theme="dark"]) .ui-eo-tile { fill: #232326; stroke: rgba(255, 255, 255, 0.08); }
:where(.dark, [data-theme="dark"]) .ui-eo-drop { flood-opacity: 0.4; }
:where(.dark, [data-theme="dark"]) .ui-eo-sliver { flood-color: #1a1a1c; }
:where(.dark, [data-theme="dark"]) .ui-eo-icon { fill: #c4c4c4; }
:where(.dark, [data-theme="dark"]) .ui-eo-mark { fill: #ededed; }
`,m2=({x:r,y:o,size:d})=>e.jsxs("svg",{x:r,y:o,width:d,height:d,viewBox:"0 0 33.4 32",overflow:"visible",children:[e.jsx("path",{className:"ui-eo-mark",fill:"#171717",d:"M12.8734 20.5407L23.9549 12.3506C24.4982 11.9491 25.2747 12.1057 25.5336 12.7294C26.896 16.0185 26.2873 19.9712 23.5766 22.6851C20.866 25.3989 17.0944 25.9941 13.6471 24.6386L9.88123 26.3843C15.2826 30.0806 21.8416 29.1665 25.9403 25.0601C29.1914 21.8051 30.1983 17.3683 29.2568 13.3673L29.2653 13.3758C27.9 7.49809 29.601 5.14871 33.0853 0.344576C33.1677 0.230667 33.2502 0.116757 33.3327 0L28.7476 4.59055V4.57631L12.8706 20.5436"}),e.jsx("path",{className:"ui-eo-mark",fill:"#171717",d:"M10.5867 22.5312C6.70979 18.8234 7.37821 13.0852 10.6862 9.77618C13.1323 7.3271 17.14 6.32755 20.6385 7.79698L24.3959 6.05986C23.719 5.57005 22.8514 5.04322 21.8559 4.67301C17.3562 2.81914 11.969 3.7418 8.31115 7.40114C4.79271 10.9238 3.68626 16.3402 5.58628 20.9621C7.0056 24.4164 4.67893 26.8597 2.3352 29.3259C1.50465 30.2001 0.67126 31.0744 0 31.9999L10.5838 22.534"})]});e1("d",Object.freeze(Object.defineProperty({__proto__:null,EnrichmentOrbit:d2},Symbol.toStringTag,{value:"Module"})));const h2=[{cx:115,cy:93,r:43},{cx:163,cy:111,r:39},{cx:156,cy:155,r:31},{cx:107,cy:155,r:35},{cx:72,cy:126,r:34}],j1={x:80,y:100,width:80,height:65},W={y:106,w:18,h:31,left:96.5,right:127.5},l1=120,M1=120,p2=180,F1=[{x:0,y:0},{x:-1,y:.05},{x:1,y:-.05},{x:0,y:0},{x:.65,y:-.55},{x:-.7,y:.35}],n1=(r,o,d)=>`translate(${r} ${o}) ${d} translate(${-r} ${-o})`,m1=({offset:r,color:o,opacity:d})=>e.jsx("stop",{offset:r,style:{stopColor:`var(--ui-fc-${o})`,stopOpacity:d}});function g2({background:r=!0,color:o="blue",followPointer:d=!0,className:z,label:L="A frosted white cloud with eyes that floats, looks around and blinks"}){const R=i.useId().replace(/[^a-zA-Z0-9_-]/g,""),u=g=>`fc${R}-${g}`,M=i.useRef(null),_=i.useRef(null),E=i.useRef(null),b=i.useRef(null),C=i.useRef(null),T=i.useRef(null),A=i.useRef(null),D=i.useRef(null);i.useEffect(()=>{const g=M.current;if(!g)return;const B=window.matchMedia("(prefers-reduced-motion: reduce)").matches,x={x:0,y:0,vx:0,vy:0},S={x:0,y:0},P={p:0,v:0};let w=!1,H=1.2,U=1.8,Z=-1,J=!1,K=-1,$=0,n=0,t=0;const a=(y,f=.16)=>y<0||y>f?1:1-.9*Math.sin(y/f*Math.PI),l=()=>{const y=B?0:Math.sin(t*1.1)*5,f=B?0:Math.sin(t*1.1+Math.PI/2)*.012,X=1+f-P.p*.12,V=1-f+P.p*.1;_.current?.setAttribute("transform",`translate(0 ${y.toFixed(2)}) ${n1(l1,p2,`scale(${V.toFixed(4)} ${X.toFixed(4)})`)}`),E.current?.setAttribute("transform",`translate(${(x.x*4).toFixed(2)} ${(x.y*2).toFixed(2)}) ${n1(l1,M1,`rotate(${(x.x*2.5).toFixed(2)}) scale(${(1-Math.abs(x.x)*.025).toFixed(4)} 1)`)}`),b.current?.setAttribute("transform",`translate(${(x.x*12).toFixed(2)} ${(x.y*7).toFixed(2)})`),A.current?.setAttribute("transform",`translate(${(-x.x*7).toFixed(2)} ${(-x.y*3).toFixed(2)})`);const Q=Z<0?1:Math.min(a(t-Z),J?a(t-Z-.26):1),t1=a(t-K,.34),s1=W.y+W.h/2;C.current?.setAttribute("transform",n1(W.left+W.w/2,s1,`scale(1 ${Q.toFixed(3)})`)),T.current?.setAttribute("transform",n1(W.right+W.w/2,s1,`scale(1 ${Math.min(Q,t1).toFixed(3)})`));const s=(y+5)/10;D.current?.setAttribute("transform",n1(l1,210,`scale(${(1-s*.12).toFixed(3)} 1)`)),D.current?.setAttribute("opacity",(.34-s*.1).toFixed(3))},h=y=>{const f=Math.min(.05,(y-(n||y))/1e3);if(n=y,t+=f,!w&&t>H){const X=F1[Math.floor(Math.random()*F1.length)];S.x=X.x,S.y=X.y,H=t+1.4+Math.random()*2.2}t>U&&(Z=t,J=Math.random()<.25,U=t+2.4+Math.random()*3),x.vx+=((S.x-x.x)*70-x.vx*13)*f,x.vy+=((S.y-x.y)*70-x.vy*13)*f,x.x+=x.vx*f,x.y+=x.vy*f,P.v+=(-P.p*220-P.v*9)*f,P.p+=P.v*f,l(),$=requestAnimationFrame(h)},m=()=>{$||B||(n=0,$=requestAnimationFrame(h))},p=()=>{cancelAnimationFrame($),$=0},v=new IntersectionObserver(([y])=>y.isIntersecting?m():p());v.observe(g);const k=y=>{if(!d)return;const f=g.getBoundingClientRect();w=!0,S.x=Math.max(-1,Math.min(1,((y.clientX-f.left)/f.width-.5)*2.4)),S.y=Math.max(-1,Math.min(1,((y.clientY-f.top)/f.height-.5)*2.4))},N=()=>{w=!1,S.x=0,S.y=0,H=t+1.2},G=()=>{P.p=.9,P.v=0,K=t+.12,B&&(m(),window.setTimeout(p,1200))};return g.addEventListener("pointermove",k),g.addEventListener("pointerleave",N),g.addEventListener("pointerdown",G),l(),()=>{p(),v.disconnect(),g.removeEventListener("pointermove",k),g.removeEventListener("pointerleave",N),g.removeEventListener("pointerdown",G)}},[d]);const I=h2.map((g,B)=>e.jsx("circle",{...g},B)),F=(g,B,x)=>{const S={x:g,y:W.y,width:W.w,height:W.h,rx:W.w/2};return e.jsxs("g",{ref:B,children:[e.jsx("rect",{...S,x:g-1.5,y:W.y-1,width:W.w+3,height:W.h+3,rx:W.w/2+1.5,className:"ui-fc__eye-drop",filter:`url(#${u("edge")})`}),e.jsx("rect",{...S,fill:`url(#${u("hole")})`}),e.jsx("clipPath",{id:u(`clip-${x}`),children:e.jsx("rect",{...S})}),e.jsx("rect",{...S,y:W.y+2.5,className:"ui-fc__eye-shade",fill:"none",strokeWidth:"5",filter:`url(#${u("edge")})`,clipPath:`url(#${u(`clip-${x}`)})`})]})};return e.jsxs("div",{ref:M,className:["ui-fc",z].filter(Boolean).join(" "),"data-bg":r||void 0,"data-color":o,role:"img","aria-label":L,children:[e.jsx("style",{href:"ui-frost-cloud",precedence:"default",children:x2}),e.jsxs("svg",{viewBox:"0 0 240 240","aria-hidden":"true",children:[e.jsxs("defs",{children:[e.jsxs("filter",{id:u("goo"),x:"0",y:"0",width:"240",height:"240",filterUnits:"userSpaceOnUse",children:[e.jsx("feGaussianBlur",{stdDeviation:"3.5"}),e.jsx("feColorMatrix",{values:"1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 28 -12"})]}),e.jsx("filter",{id:u("soft"),x:"0",y:"0",width:"240",height:"240",filterUnits:"userSpaceOnUse",children:e.jsx("feGaussianBlur",{stdDeviation:"12"})}),e.jsx("filter",{id:u("halo"),x:"0",y:"0",width:"240",height:"240",filterUnits:"userSpaceOnUse",children:e.jsx("feGaussianBlur",{stdDeviation:"9"})}),e.jsx("filter",{id:u("edge"),x:"0",y:"0",width:"240",height:"240",filterUnits:"userSpaceOnUse",children:e.jsx("feGaussianBlur",{stdDeviation:"1.6"})}),e.jsx("filter",{id:u("shade"),x:"0",y:"0",width:"240",height:"240",filterUnits:"userSpaceOnUse",children:e.jsx("feGaussianBlur",{stdDeviation:"5"})}),e.jsxs("g",{id:u("shape"),filter:`url(#${u("goo")})`,children:[I,e.jsx("rect",{...j1})]}),e.jsx("mask",{id:u("mask"),maskUnits:"userSpaceOnUse",x:"0",y:"0",width:"240",height:"240",children:e.jsx("use",{href:`#${u("shape")}`,fill:"#fff"})}),e.jsxs("linearGradient",{id:u("frost"),x1:"0",y1:"50",x2:"0",y2:"192",gradientUnits:"userSpaceOnUse",children:[e.jsx(m1,{offset:0,color:"white"}),e.jsx(m1,{offset:1,color:"frost",opacity:.97})]}),e.jsxs("linearGradient",{id:u("hole"),x1:"0",y1:"0",x2:"0",y2:"1",children:[e.jsx(m1,{offset:0,color:"hole-1"}),e.jsx(m1,{offset:1,color:"hole-2"})]})]}),e.jsx("ellipse",{ref:D,className:"ui-fc__shadow",cx:l1,cy:"210",rx:"54",ry:"7",filter:`url(#${u("shade")})`}),e.jsx("g",{ref:_,children:e.jsxs("g",{ref:E,children:[e.jsx("use",{href:`#${u("shape")}`,className:"ui-fc__halo",filter:`url(#${u("halo")})`}),e.jsx("use",{href:`#${u("shape")}`,className:"ui-fc__edge",filter:`url(#${u("edge")})`}),e.jsxs("g",{mask:`url(#${u("mask")})`,children:[e.jsx("rect",{width:"240",height:"240",fill:`url(#${u("frost")})`}),e.jsxs("g",{filter:`url(#${u("soft")})`,className:"ui-fc__tint",transform:`translate(-6 18) ${n1(l1,M1,"scale(0.84 0.78)")}`,children:[I,e.jsx("rect",{...j1})]}),e.jsx("ellipse",{ref:A,cx:"108",cy:"78",rx:"34",ry:"14",fill:"#fff",opacity:"0.75",filter:`url(#${u("shade")})`})]}),e.jsxs("g",{ref:b,children:[F(W.left,C,"l"),F(W.right,T,"r")]})]})})]})]})}const x2=`
/* Palette as variables – blue, or red-orange via data-color="orange" */
.ui-fc {
  --ui-fc-sky-top: #2475ea;
  --ui-fc-sky-bottom: #4ac8f5;
  --ui-fc-sky-light: rgba(110, 225, 255, 0.55);
  --ui-fc-white: #ffffff;
  --ui-fc-frost: #eef8ff;
  --ui-fc-tint: rgba(70, 165, 235, 0.2);
  --ui-fc-hole-1: #3aaef2;
  --ui-fc-hole-2: #62cdfa;
  --ui-fc-eye-drop: rgba(40, 130, 210, 0.1);
  --ui-fc-eye-shade: rgba(10, 90, 190, 0.24);
  --ui-fc-halo: rgba(30, 150, 255, 0.2);
  --ui-fc-edge: rgba(20, 120, 240, 0.4);
  --ui-fc-shadow: rgba(10, 90, 200, 0.55);
  --ui-fc-ground: rgba(10, 80, 190, 0.4);
  position: relative;
  display: grid;
  place-items: center;
  width: 100%;
  aspect-ratio: 1;
  cursor: pointer;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  touch-action: manipulation;
}
.ui-fc[data-color="orange"] {
  --ui-fc-sky-top: #e94135;
  --ui-fc-sky-bottom: #fa9842;
  --ui-fc-sky-light: rgba(255, 205, 150, 0.5);
  --ui-fc-frost: #fff5f0;
  --ui-fc-tint: rgba(235, 110, 70, 0.2);
  --ui-fc-hole-1: #f05f42;
  --ui-fc-hole-2: #fba05b;
  --ui-fc-eye-drop: rgba(200, 70, 40, 0.1);
  --ui-fc-eye-shade: rgba(170, 40, 20, 0.24);
  --ui-fc-halo: rgba(240, 100, 60, 0.2);
  --ui-fc-edge: rgba(220, 80, 40, 0.4);
  --ui-fc-shadow: rgba(170, 50, 20, 0.5);
  --ui-fc-ground: rgba(150, 30, 10, 0.36);
}
.ui-fc svg { display: block; width: 100%; max-width: 320px; overflow: visible; }
.ui-fc__halo { fill: var(--ui-fc-halo); }
.ui-fc__edge { fill: var(--ui-fc-edge); }
.ui-fc__shadow { fill: var(--ui-fc-shadow); }
.ui-fc__tint { fill: var(--ui-fc-tint); }
.ui-fc__eye-drop { fill: var(--ui-fc-eye-drop); }
.ui-fc__eye-shade { stroke: var(--ui-fc-eye-shade); }

/* The sky: darker at the top, lighter at the bottom, a brighter patch behind the cloud – fills the whole box */
.ui-fc[data-bg] {
  --ui-fc-halo: rgba(255, 255, 255, 0.75);
  --ui-fc-edge: rgba(255, 255, 255, 0.5);
  --ui-fc-shadow: var(--ui-fc-ground);
  background:
    radial-gradient(60% 55% at 62% 42%, var(--ui-fc-sky-light), transparent 70%),
    linear-gradient(180deg, var(--ui-fc-sky-top), var(--ui-fc-sky-bottom));
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> – a deeper sky */
:where(.dark, [data-theme="dark"]) .ui-fc {
  --ui-fc-sky-top: #1659c8;
  --ui-fc-sky-bottom: #2aa6e6;
  --ui-fc-sky-light: rgba(90, 205, 255, 0.45);
  --ui-fc-ground: rgba(5, 50, 140, 0.5);
}
:where(.dark, [data-theme="dark"]) .ui-fc[data-color="orange"] {
  --ui-fc-sky-top: #bf2722;
  --ui-fc-sky-bottom: #ed701d;
  --ui-fc-sky-light: rgba(255, 175, 120, 0.42);
  --ui-fc-ground: rgba(110, 15, 5, 0.5);
}
:where(.dark, [data-theme="dark"]) .ui-fc:not([data-bg]) {
  --ui-fc-halo: rgba(255, 255, 255, 0.35);
  --ui-fc-edge: rgba(255, 255, 255, 0.25);
}
`;e1("f",Object.freeze(Object.defineProperty({__proto__:null,FrostCloud:g2},Symbol.toStringTag,{value:"Module"})));const b2=360;function v2({className:r,label:o="A chat with three unanswered messages marked as read"}){const d=i.useRef(null),[z,L]=i.useState(0),[R,u]=i.useState(!1);return i.useEffect(()=>{const M=d.current;if(!M)return;const _=new IntersectionObserver(([E])=>{E.isIntersecting&&(u(!0),_.disconnect())},{threshold:.35});return _.observe(M),()=>_.disconnect()},[]),i.useEffect(()=>{const M=d.current;if(!M)return;const _=()=>L(M.clientWidth/b2);_();const E=new ResizeObserver(_);return E.observe(M),()=>E.disconnect()},[]),e.jsxs("div",{ref:d,className:["ui-gc",r].filter(Boolean).join(" "),role:"img","aria-label":o,children:[e.jsx("style",{href:"ui-ghosted-chat",precedence:"default",children:w2}),e.jsx("div",{className:"ui-gc-stage","aria-hidden":"true","data-play":R||void 0,style:{transform:`scale(${z})`,visibility:z>0?"visible":"hidden"},children:e.jsxs("div",{className:"ui-gc-content",children:[e.jsx("span",{className:"ui-gc-status",children:"No new messages"}),e.jsxs("div",{className:"ui-gc-bubbles",children:[e.jsx("div",{className:"ui-gc-bubble",children:e.jsx("span",{children:"Hi team!"})}),e.jsx("div",{className:"ui-gc-bubble",children:e.jsx("span",{children:"Are you by any chance looking for a recruiter?"})}),e.jsx("div",{className:"ui-gc-bubble ui-gc-bubble-last",children:e.jsx("span",{className:"ui-gc-alert",children:"Hello?"})}),e.jsx("span",{className:"ui-gc-read",children:"Read"})]}),e.jsx("div",{className:"ui-gc-bubble ui-gc-reply",children:e.jsx("span",{children:"👎"})})]})})]})}const w2=`
.ui-gc {
  --ui-gc-bubble: #FFFFFF;
  --ui-gc-bubble-border: #EDEDED;
  --ui-gc-bubble-shadow: 0 2px 6px rgba(28, 29, 31, 0.08), 0 1px 2px rgba(28, 29, 31, 0.05);
  --ui-gc-text: #4A4C52;
  --ui-gc-ink: #202020;
  --ui-gc-status: #9A9DA3;
  --ui-gc-read: #A8ABB1;
  position: relative;
  width: 100%;
  aspect-ratio: 3 / 2;
  overflow: hidden;
  font-family: "Inter", ui-sans-serif, system-ui, -apple-system, sans-serif;
}
.ui-gc *, .ui-gc *::before, .ui-gc *::after { box-sizing: border-box; margin: 0; }

/* Fixed 360 × 240 artboard, scaled from the top-left corner */
.ui-gc-stage {
  position: absolute;
  left: 0;
  top: 0;
  z-index: 1;
  width: 360px;
  height: 240px;
  padding: 22px 22px 0;
  transform-origin: 0 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
}
/* A touch smaller than the frame, so the chat has room to breathe */
.ui-gc-content {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  transform: scale(0.86);
  transform-origin: 50% 45%;
}

/* Arrival: everything waits hidden, then fades in one after another */
.ui-gc-status,
.ui-gc-bubbles > * {
  opacity: 0;
}
.ui-gc-stage[data-play] .ui-gc-status {
  animation: ui-gc-fade 500ms ease-out 100ms both;
}
.ui-gc-stage[data-play] .ui-gc-bubbles > .ui-gc-bubble {
  animation: ui-gc-arrive 620ms cubic-bezier(0.22, 1, 0.36, 1) both;
}
.ui-gc-stage[data-play] .ui-gc-bubbles > .ui-gc-bubble:nth-child(1) { animation-delay: 500ms; }
.ui-gc-stage[data-play] .ui-gc-bubbles > .ui-gc-bubble:nth-child(2) { animation-delay: 1300ms; }
.ui-gc-stage[data-play] .ui-gc-bubbles > .ui-gc-bubble:nth-child(3) { animation-delay: 2300ms; }
.ui-gc-stage[data-play] .ui-gc-read {
  animation: ui-gc-fade 500ms ease-out 3200ms both;
}
@keyframes ui-gc-arrive {
  from { opacity: 0; transform: translateY(10px) scale(0.92); filter: blur(2px); }
  to { opacity: 1; transform: none; filter: none; }
}
@keyframes ui-gc-fade {
  from { opacity: 0; }
  to { opacity: 1; }
}
.ui-gc-bubbles > .ui-gc-bubble { transform-origin: 100% 100%; }

.ui-gc-status {
  font-size: 11px;
  line-height: 1.4;
  color: var(--ui-gc-status);
  letter-spacing: 0.01em;
  transition: color 0.3s ease;
}
.ui-gc-bubbles {
  width: 100%;
  padding-right: 14px;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 5px;
  transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}
.ui-gc-bubble {
  max-width: min(68%, 26ch);
  width: fit-content;
  padding: 7px 12px;
  background: var(--ui-gc-bubble);
  border: 1px solid var(--ui-gc-bubble-border);
  border-radius: 14px 14px 4px 14px;
  box-shadow: var(--ui-gc-bubble-shadow);
  font-size: 12.5px;
  line-height: 1.3;
  font-weight: 500;
  color: var(--ui-gc-text);
}

/* "Hello?" – a red shine sweeps through the text */
.ui-gc-alert {
  display: inline-block;
  font-weight: 500;
  background-image: linear-gradient(90deg, var(--ui-gc-ink) 0%, var(--ui-gc-ink) 38%, #FF4D47 50%, var(--ui-gc-ink) 62%, var(--ui-gc-ink) 100%);
  background-size: 300% 100%;
  background-position: 100% 0;
  background-repeat: no-repeat;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  color: transparent;
  animation: ui-gc-shine 4.5s ease-in-out infinite;
}
@keyframes ui-gc-shine {
  0% { background-position: 100% 0; }
  35%, 100% { background-position: 0% 0; }
}

/* Last bubble: soft colored glow underneath */
.ui-gc-bubble-last {
  position: relative;
  isolation: isolate;
  padding: 6px 11px;
  margin-bottom: 6px;
  /* The surface moves to ::before so the glow can sit behind it */
  background: transparent;
  border-color: transparent;
  box-shadow: none;
}
.ui-gc-bubble-last::before {
  content: "";
  position: absolute;
  inset: -1px;
  z-index: -1;
  background: var(--ui-gc-bubble);
  border: 1px solid var(--ui-gc-bubble-border);
  border-radius: inherit;
  box-shadow: var(--ui-gc-bubble-shadow);
}
.ui-gc-bubble-last::after {
  content: "";
  position: absolute;
  left: 50%;
  bottom: -6px;
  transform: translateX(-50%);
  width: 100%;
  height: 22px;
  background: linear-gradient(90deg, #FFA0AB 0%, #FFB89E 33%, #C8A8E5 66%, #A8B5FF 100%);
  opacity: 0.6;
  filter: blur(12px);
  border-radius: 50%;
  pointer-events: none;
  z-index: -2;
}
.ui-gc-read {
  font-size: 10.5px;
  line-height: 1.4;
  color: var(--ui-gc-read);
  margin-top: 2px;
  transition: color 0.3s ease;
}

/* Thumbs-down reply – hidden, pops in on hover */
.ui-gc-reply {
  position: absolute;
  left: 64px; /* from the padded chat column */
  bottom: 68px;
  max-width: none;
  width: auto;
  padding: 6px 12px;
  background: #155EEF;
  border: 1px solid #155EEF;
  border-radius: 14px 14px 14px 4px;
  color: #FFFFFF;
  font-size: 15px;
  line-height: 1.1;
  box-shadow: 0 4px 12px rgba(21, 94, 239, 0.22), 0 1px 2px rgba(21, 94, 239, 0.18);
  opacity: 0;
  transform: translateY(14px) scale(0.92);
  transform-origin: bottom left;
  transition: opacity 0.35s ease, transform 0.45s cubic-bezier(0.34, 1.4, 0.64, 1);
  pointer-events: none;
}
/* Hover hides the status texts via their color, so the arrival animation (opacity) is left alone */
.ui-gc:hover .ui-gc-status,
.ui-gc:hover .ui-gc-read { color: transparent; }
.ui-gc:hover .ui-gc-bubbles { transform: translateY(-12px); }
.ui-gc:hover .ui-gc-reply { opacity: 1; transform: translateY(0) scale(1); }

@media (prefers-reduced-motion: reduce) {
  .ui-gc-alert { animation: none; background-position: 0% 0; }
  .ui-gc-status, .ui-gc-bubbles, .ui-gc-read, .ui-gc-reply { transition: none; }
  .ui-gc-status, .ui-gc-bubbles > * { opacity: 1; animation: none !important; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-gc {
  --ui-gc-bubble: #232326;
  --ui-gc-bubble-border: rgba(255, 255, 255, 0.08);
  --ui-gc-bubble-shadow: 0 2px 6px rgba(0, 0, 0, 0.35), 0 1px 2px rgba(0, 0, 0, 0.4);
  --ui-gc-text: #c4c4c4;
  --ui-gc-ink: #ededed;
  --ui-gc-status: #8f8f8f;
  --ui-gc-read: #8f8f8f;
}
:where(.dark, [data-theme="dark"]) .ui-gc-bubble-last::after { opacity: 0.45; }
:where(.dark, [data-theme="dark"]) .ui-gc-reply {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4), 0 1px 2px rgba(0, 0, 0, 0.4);
}
`;e1("g",Object.freeze(Object.defineProperty({__proto__:null,GhostedChat:v2},Symbol.toStringTag,{value:"Module"})));const i1=[{value:"dach",name:"DACH",label:"Map of the DACH region: Germany, Austria and Switzerland"},{value:"us",name:"United States",label:"Map of the United States"},{value:"cn",name:"China",label:"Map of China"},{value:"in",name:"India",label:"Map of India"},{value:"br",name:"Brazil",label:"Map of Brazil"},{value:"jp",name:"Japan",label:"Map of Japan"}];function y2({region:r,defaultRegion:o="dach",onRegionChange:d,showSwitcher:z=!0,className:L,label:R}){const u="ui-rd"+i.useId().replace(/[^a-zA-Z0-9_-]/g,""),M=i.useRef(null),[_,E]=i.useState(o),b=r??_,C=i1.find(g=>g.value===b)??i1[0],T=g=>{r===void 0&&E(g),g!==b&&d?.(g)},[A,D]=i.useState([{key:0,region:b,phase:"idle"}]);i.useEffect(()=>{D(g=>{const B=g[g.length-1];return B.region===b?g:[...g.map(x=>({...x,phase:"exit"})),{key:B.key+1,region:b,phase:"enter"}]})},[b]),i.useEffect(()=>{if(!A.some(B=>B.phase==="exit"))return;const g=setTimeout(()=>D(B=>B.filter(x=>x.phase!=="exit")),480);return()=>clearTimeout(g)},[A]);const[I,F]=i.useState(1);return i.useEffect(()=>{const g=M.current;if(!g)return;const B=()=>F(Math.min(1,Math.max(.62,g.clientWidth/540)));B();const x=new ResizeObserver(B);return x.observe(g),()=>x.disconnect()},[]),e.jsxs("div",{ref:M,className:["ui-rd",L].filter(Boolean).join(" "),style:{"--ui-rd-s":I},children:[e.jsx("style",{href:"ui-region-dach",precedence:"default",children:$2}),e.jsx("div",{className:"ui-rd-map",role:"img","aria-label":typeof R=="function"?R(b):R??C.label,children:e.jsxs("svg",{className:"ui-rd-art",viewBox:"0 0 540 440","aria-hidden":"true",children:[e.jsxs("defs",{children:[e.jsx("filter",{id:`${u}-shadow`,x:"-15%",y:"-15%",width:"130%",height:"130%",children:e.jsx("feDropShadow",{className:"ui-rd-drop",dx:"0",dy:"3",stdDeviation:"3.5",floodColor:"#1F2128",floodOpacity:"0.07"})}),e.jsxs("linearGradient",{id:`${u}-shine`,gradientUnits:"userSpaceOnUse",x1:"0",y1:"0",x2:"540",y2:"220",children:[e.jsx("stop",{offset:"0%",stopColor:"#FFA0AB"}),e.jsx("stop",{offset:"33%",stopColor:"#FFB89E"}),e.jsx("stop",{offset:"66%",stopColor:"#C8A8E5"}),e.jsx("stop",{offset:"100%",stopColor:"#A8B5FF"})]}),e.jsx("filter",{id:`${u}-blur`,x:"-20%",y:"-20%",width:"140%",height:"140%",children:e.jsx("feGaussianBlur",{stdDeviation:"4"})})]}),A.map(g=>e.jsx(L2,{id:`${u}-${g.key}`,shared:u,region:g.region,phase:g.phase},g.key))]})}),z&&e.jsx(k2,{value:b,onChange:T})]})}function L2({id:r,shared:o,region:d,phase:z}){const L=S2[d],[R,u,M]=L.fade;return e.jsxs("g",{className:"ui-rd-layer","data-phase":z,children:[e.jsxs("defs",{children:[e.jsxs("mask",{id:`${r}-outside`,maskUnits:"userSpaceOnUse",x:"0",y:"0",width:"540",height:"440",children:[e.jsx("rect",{x:"0",y:"0",width:"540",height:"440",fill:"#FFFFFF"}),L.land.map((_,E)=>e.jsx("path",{d:_,fill:"#000000"},E))]}),e.jsxs("radialGradient",{id:`${r}-fade`,cx:R,cy:u,r:M,gradientUnits:"userSpaceOnUse",children:[e.jsx("stop",{offset:"0%",stopColor:"#FFFFFF",stopOpacity:"0.9"}),e.jsx("stop",{offset:"65%",stopColor:"#FFFFFF",stopOpacity:"0.6"}),e.jsx("stop",{offset:"90%",stopColor:"#FFFFFF",stopOpacity:"0.18"}),e.jsx("stop",{offset:"100%",stopColor:"#FFFFFF",stopOpacity:"0"})]}),e.jsx("mask",{id:`${r}-neighbors`,maskUnits:"userSpaceOnUse",x:"0",y:"0",width:"540",height:"440",children:e.jsx("rect",{x:"0",y:"0",width:"540",height:"440",fill:`url(#${r}-fade)`})})]}),e.jsx("g",{mask:`url(#${r}-neighbors)`,className:"ui-rd-neighbors",fill:"none",stroke:"#A6ABB3",strokeWidth:"0.7",strokeLinejoin:"round",strokeLinecap:"round",children:L.neighbors.map((_,E)=>e.jsx("path",{d:_},E))}),e.jsx("g",{className:"ui-rd-land",filter:`url(#${o}-shadow)`,fill:"#F8F8F8",stroke:"#D6D9DE",strokeWidth:"0.9",strokeLinejoin:"round",children:L.land.map((_,E)=>e.jsx("path",{d:_},E))}),e.jsxs("g",{fill:"none",stroke:`url(#${o}-shine)`,strokeLinecap:"round",strokeLinejoin:"round",children:[e.jsx("path",{className:"ui-rd-band",d:L.perimeter,pathLength:1e3,strokeWidth:"6",strokeDasharray:"180 820",filter:`url(#${o}-blur)`,mask:`url(#${r}-outside)`,opacity:"0.45"}),e.jsx("path",{className:"ui-rd-band",d:L.perimeter,pathLength:1e3,strokeWidth:"1.4",strokeDasharray:"200 800",opacity:"0.32"}),e.jsx("path",{className:"ui-rd-band ui-rd-band--1",d:L.perimeter,pathLength:1e3,strokeWidth:"1.4",strokeDasharray:"140 860",strokeDashoffset:"-30",opacity:"0.55"}),e.jsx("path",{className:"ui-rd-band ui-rd-band--2",d:L.perimeter,pathLength:1e3,strokeWidth:"1.4",strokeDasharray:"80 920",strokeDashoffset:"-60"})]})]})}function k2({value:r,onChange:o}){const d="ui-rd-menu"+i.useId().replace(/[^a-zA-Z0-9_-]/g,""),z=i.useRef(null),L=i.useRef(null),R=i.useRef([]),[u,M]=i.useState(!1),[_,E]=i.useState(0),[b,C]=i.useState({w:0,h:0}),[T,A]=i.useState({y:0,h:0,glide:!1}),[D,I]=i.useState(!1),F=i.useRef(!1),g=Math.max(0,i1.findIndex(w=>w.value===r));i.useLayoutEffect(()=>{const w=z.current;w&&C({w:w.offsetWidth,h:w.offsetHeight})},[r,u]);const B=()=>{E(g),I(!1),M(!0)},x=w=>{M(!1),w&&z.current?.focus()},S=w=>{o(i1[w].value),x(!0)};i.useEffect(()=>{u&&L.current?.focus({preventScroll:!0})},[u]),i.useLayoutEffect(()=>{const w=R.current[_];w&&A({y:w.offsetTop,h:w.offsetHeight,glide:F.current&&D}),F.current=D},[_,u,D]),i.useEffect(()=>{if(!u)return;const w=H=>{const U=H.target;L.current?.contains(U)||z.current?.contains(U)||x(!1)};return document.addEventListener("pointerdown",w),()=>document.removeEventListener("pointerdown",w)},[u]);const P=w=>{const H=i1.length-1,U={ArrowDown:Math.min(H,_+1),ArrowUp:Math.max(0,_-1),Home:0,End:H};w.key in U?(w.preventDefault(),E(U[w.key]),I(!0)):w.key==="Enter"||w.key===" "?(w.preventDefault(),S(_)):w.key==="Escape"?(w.preventDefault(),w.stopPropagation(),x(!0)):w.key==="Tab"&&x(!1)};return e.jsxs("div",{className:"ui-rd-switch",children:[e.jsxs("button",{ref:z,type:"button",className:"ui-rd-trigger","aria-haspopup":"listbox","aria-expanded":u,"aria-controls":`${d}-list`,"aria-label":`Region: ${i1[g].name}`,onClick:()=>u?x(!1):B(),onKeyDown:w=>{(w.key==="ArrowDown"||w.key==="ArrowUp")&&(w.preventDefault(),B())},children:[e.jsx("span",{children:i1[g].name}),e.jsx(z2,{})]}),e.jsx("div",{className:"ui-rd-menu","data-open":u,style:{"--from-w":`${b.w}px`,"--from-h":`${b.h}px`},inert:!u,children:e.jsxs("div",{ref:L,id:`${d}-list`,className:"ui-rd-panel",role:"listbox",tabIndex:-1,"aria-label":"Select a region","aria-activedescendant":`${d}-${_}`,onKeyDown:P,onPointerLeave:()=>I(!1),children:[e.jsx("span",{className:"ui-rd-fill","aria-hidden":"true","data-glide":T.glide,style:{transform:`translateY(${T.y}px)`,height:T.h,opacity:D?1:0}}),i1.map((w,H)=>e.jsxs("div",{ref:U=>{R.current[H]=U},id:`${d}-${H}`,role:"option","aria-selected":H===g,className:"ui-rd-option",onPointerEnter:()=>{E(H),I(!0)},onClick:()=>S(H),children:[e.jsx("span",{className:"ui-rd-option-name",children:w.name}),e.jsx("span",{className:"ui-rd-check","aria-hidden":"true",children:e.jsx(_2,{})})]},w.value))]})})]})}const z2=()=>e.jsx("svg",{className:"ui-rd-chevron",viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:e.jsx("path",{d:"M18 9.00005C18 9.00005 13.5811 15 12 15C10.4188 15 6 9 6 9",className:"ui-rd-chevron-ink",stroke:"#737373",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})}),_2=()=>e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.75,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:e.jsx("path",{d:"M5 14L8.5 17.5L19 6.5"})}),c1=r=>r.slice(0,r.indexOf("z")+1),j2=["M224.98 12.00L225.49 29.46L254.61 39.99L254.30 56.03L283.60 47.55L299.80 35.17L332.34 53.01L345.94 67.40L352.68 90.40L344.64 102.46L355.10 118.56L362.23 142.73L359.99 158.31L371.80 187.16L358.94 191.88L351.34 186.69L344.12 195.29L323.42 204.04L312.72 215.30L291.78 225.14L296.83 238.57L299.88 257.62L314.58 268.48L330.85 287.91L320.69 308.74L310.34 314.48L314.42 343.92L311.74 351.60L302.75 342.35L288.94 340.96L268.34 349.07L242.92 347.14L238.82 359.07L224.24 346.52L215.54 349.01L184.66 335.19L178.75 345.01L154.24 344.69L157.89 312.50L172.46 281.56L130.94 273.23L117.34 261.40L118.97 241.59L113.21 231.39L116.49 200.85L111.64 153.50L128.95 153.48L136.26 136.48L143.44 95.10L138.05 79.82L143.68 70.25L167.76 67.80L173.11 77.76L192.68 55.48L186.09 38.55L184.77 12.92L206.54 18.88L224.98 12.00Z","M215.54 349.01L216.66 357.03L212.25 368.09L225.29 376.32L239.99 377.54L237.70 396.07L225.01 403.69L203.69 398.03L197.45 416.25L183.72 417.69L178.73 410.53L162.57 425.85L148.68 428.00L136.28 418.32L126.38 398.51L112.62 405.59L113.05 385.13L134.12 359.73L133.20 348.25L146.32 352.41L154.24 344.69L178.75 345.01L184.66 335.19L215.54 349.01Z","M428.36 321.97L426.17 340.43L409.94 340.52L415.52 350.31L405.96 379.40L400.46 387.03L375.26 388.16L360.72 398.41L336.92 394.91L295.71 383.24L289.28 367.52L260.80 375.37L257.45 383.97L239.99 377.54L225.29 376.32L212.25 368.09L216.66 357.03L215.54 349.01L224.24 346.52L238.82 359.07L242.92 347.14L268.34 349.07L288.94 340.96L302.75 342.35L311.74 351.60L314.42 343.92L310.34 314.48L320.69 308.74L330.85 287.91L352.26 302.45L368.47 283.97L378.61 280.59L400.98 294.38L414.51 292.04L427.80 300.57L425.48 306.31L428.36 321.97Z"],M2=["M42.47 220.05L62.58 241.35L77.37 237.83L102.58 258.43L109.02 262.36L117.34 261.40L130.94 273.23L172.46 281.56L157.89 312.50L154.24 344.69L146.32 352.41L133.20 348.25L134.12 359.73L113.05 385.13L112.62 405.59L126.38 398.51L136.28 418.32L135.09 431.09L143.57 448.06L133.58 461.82L141.00 496.78L156.62 502.52L153.33 522.13L127.22 547.66L70.39 535.42L28.42 550.08L25.12 577.30L-8.28 583.15L-40.71 562.71L-51.18 572.48L-104.23 551.95L-115.71 534.38L-100.81 507.27L-95.32 417.25L-125.06 369.83L-146.31 346.96L-190.35 329.58L-193.25 296.63L-155.89 286.80L-107.50 298.43L-116.64 247.28L-89.43 266.66L-22.34 231.43L-13.69 194.40L11.51 185.27L15.68 201.16L29.08 201.91L42.47 220.05Z","M114.11 78.55L138.05 79.82L143.44 95.10L136.26 136.48L128.95 153.48L111.64 153.50L116.49 200.85L100.65 190.30L82.41 170.52L55.70 179.91L34.60 176.36L49.45 163.94L74.68 97.46L114.11 78.55Z","M34.60 176.36L55.70 179.91L82.41 170.52L100.65 190.30L116.49 200.85L113.21 231.39L105.70 233.09L102.58 258.43L77.37 237.83L62.58 241.35L42.47 220.05L29.08 201.91L15.68 201.16L11.51 185.27L34.60 176.36Z","M371.80 187.16L359.99 158.31L362.23 142.73L355.10 118.56L344.64 102.46L352.68 90.40L345.94 67.40L365.63 54.13L410.60 33.24L446.89 17.95L475.65 25.58L477.82 36.60L505.61 37.17L541.10 42.30L594.09 41.62L608.87 46.46L615.79 60.38L617.04 80.37L625.03 97.56L624.86 115.57L607.58 124.79L616.47 145.73L617.02 165.85L631.51 205.30L628.42 217.97L614.12 223.23L587.96 260.82L595.39 281.12L589.10 278.49L561.72 261.12L540.98 267.50L527.37 262.86L510.35 272.55L495.81 256.53L483.97 262.66L482.34 259.94L469.08 237.69L447.66 234.96L444.92 220.81L425.16 215.75L420.86 227.42L405.20 218.08L407.00 205.64L385.46 201.71L371.80 187.16Z","M427.80 300.57L414.51 292.04L400.98 294.38L378.61 280.59L368.47 283.97L352.26 302.45L330.85 287.91L314.58 268.48L299.88 257.62L296.83 238.57L291.78 225.14L312.72 215.30L323.42 204.04L344.12 195.29L351.34 186.69L358.94 191.88L371.80 187.16L385.46 201.71L407.00 205.64L405.20 218.08L420.86 227.42L425.16 215.75L444.92 220.81L447.66 234.96L469.08 237.69L482.34 259.94L473.75 259.99L469.28 268.13L462.67 270.09L460.78 280.37L455.27 282.52L454.49 286.72L444.65 291.40L431.88 290.63L427.80 300.57Z","M482.34 259.94L483.97 262.66L495.81 256.53L510.35 272.55L527.37 262.86L540.98 267.50L561.72 261.12L589.10 278.49L581.11 290.25L575.49 308.47L569.34 313.09L538.48 299.36L529.03 302.11L522.28 312.74L508.75 318.39L505.63 315.50L491.60 322.51L480.15 323.85L477.83 332.93L453.64 338.46L443.02 333.54L428.36 321.97L425.48 306.31L427.80 300.57L431.88 290.63L444.65 291.40L454.49 286.72L455.27 282.52L460.78 280.37L462.67 270.09L469.28 268.13L473.75 259.99L482.34 259.94Z","M405.96 379.40L415.52 350.31L409.94 340.52L426.17 340.43L428.36 321.97L443.02 333.54L453.64 338.46L477.83 332.93L480.15 323.85L491.60 322.51L505.63 315.50L508.75 318.39L522.28 312.74L529.03 302.11L538.48 299.36L569.34 313.09L575.49 308.47L591.48 320.76L593.49 332.87L575.89 342.35L562.26 372.99L544.84 403.64L521.73 412.16L503.75 410.16L481.67 422.04L470.90 428.79L447.10 420.10L425.56 400.72L416.40 395.16L410.80 379.90L405.96 379.40Z","M336.92 394.91L360.72 398.41L375.26 388.16L400.46 387.03L405.96 379.40L410.80 379.90L416.40 395.16L393.46 407.16L390.66 425.42L380.65 430.04L380.75 442.67L369.44 441.79L359.64 434.42L354.37 442.04L334.28 440.50L340.70 436.40L333.80 417.16L336.92 394.91Z","M295.71 383.24L336.92 394.91L333.80 417.16L340.70 436.40L317.76 429.82L294.33 445.86L295.93 468.29L292.40 481.16L301.84 504.17L328.86 526.92L343.35 564.28L375.42 600.70L398.00 600.42L405.02 610.40L396.94 619.41L422.75 635.74L443.90 649.41L468.61 672.97L471.60 681.41L466.21 697.59L450.22 676.50L425.18 669.06L413.06 698.29L433.88 715.04L430.46 738.62L418.43 741.30L403.04 780.06L391.02 783.54L391.13 769.72L397.01 745.49L403.28 735.83L392.02 709.65L383.23 686.86L371.27 681.23L362.76 661.73L344.24 653.51L331.78 635.35L310.45 632.42L287.94 612.02L261.58 582.61L241.99 556.58L233.00 511.91L218.66 506.66L195.22 491.74L181.95 497.85L165.30 518.82L153.33 522.13L156.62 502.52L141.00 496.78L133.58 461.82L143.57 448.06L135.09 431.09L136.28 418.32L148.68 428.00L162.57 425.85L178.73 410.53L183.72 417.69L197.45 416.25L203.69 398.03L225.01 403.69L237.70 396.07L239.99 377.54L257.45 383.97L260.80 375.37L289.28 367.52L295.71 383.24Z","M253.52 -54.67L246.48 -37.63L237.89 -42.54L217.15 -10.00L224.98 12.00L206.54 18.88L184.77 12.92L173.07 -12.16L172.19 -58.35L177.00 -70.55L185.26 -84.11L210.65 -86.91L220.77 -99.38L243.95 -112.13L242.97 -88.89L234.44 -74.17L237.89 -61.51L253.52 -54.67Z"],F2="M224.98 12.00L225.49 29.46L254.61 39.99L254.30 56.03L283.60 47.55L299.80 35.17L332.34 53.01L345.94 67.40L352.68 90.40L344.64 102.46L355.10 118.56L362.23 142.73L359.99 158.31L371.80 187.16L358.94 191.88L351.34 186.69L344.12 195.29L323.42 204.04L312.72 215.30L291.78 225.14L296.83 238.57L299.88 257.62L314.58 268.48L330.85 287.91L352.26 302.45L368.47 283.97L378.61 280.59L400.98 294.38L414.51 292.04L427.80 300.57L425.48 306.31L428.36 321.97L426.17 340.43L409.94 340.52L415.52 350.31L405.96 379.40L400.46 387.03L375.26 388.16L360.72 398.41L336.92 394.91L295.71 383.24L289.28 367.52L260.80 375.37L257.45 383.97L239.99 377.54L237.70 396.07L225.01 403.69L203.69 398.03L197.45 416.25L183.72 417.69L178.73 410.53L162.57 425.85L148.68 428.00L136.28 418.32L126.38 398.51L112.62 405.59L113.05 385.13L134.12 359.73L133.20 348.25L146.32 352.41L154.24 344.69L157.89 312.50L172.46 281.56L130.94 273.23L117.34 261.40L118.97 241.59L113.21 231.39L116.49 200.85L111.64 153.50L128.95 153.48L136.26 136.48L143.44 95.10L138.05 79.82L143.68 70.25L167.76 67.80L173.11 77.76L192.68 55.48L186.09 38.55L184.77 12.92L206.54 18.88Z",N1="M463.3 109.2l 2.4-.7 3.5-1 3.5-1.1 3.4-1.1 3.5-1.1 3.5-1.1 3.5-1.1 3.4-1.2 0-2.6 .4-1.3 1.2 0 1-1 .7-.6 .8 .7 .3-.8-.1-1.2 .8-.6-.5-.8 .3-2.1 .8-1.1 .1-1.3 .3-1 .1-1-.7-1.4-.2-1.2-.2-1.3 .2-1.3 .5-1.5-.4-1.6-.4-1.8 .5-2 .6-2.2 .3-1.3 .5-2.4 .4-1.6 .2-.8 .2-.9 .8-.1 .8 0 .3 1.1 .5 .7 1.1 .4 .9-.2 1-1.1 1.3-.9 .7-.7 1-.8 1.4 .4 1.8 .8 1.4 .6 .7 1.8 .8 1.8 .8 2 .6 1.4 .7 1.9 .7 1.5 .8 2 .5 1.1 .3 .9 .3 .9 .3 .9 1 .4 1.1 .2 .9-.3 .9 .4-.1 .8 .1 .8 .7 .7 .1 .9 1 1 .9 .4 .6-.8 .9 0 .5 .9 .7 1.1 .3 1.4 .8-.1-.5 2.8-1.6 .3-.5 .8-.8 .5 0 .9-1 .5-.9 .3 0 1.7-.7 .9-.8-.2-.8-.5-.8 .1-.4 .7-.8 .4-.5 1.4 .4 .9-.8 .2-1.1 0-.3-1.3-.8 .1-.2-1.5-.3 1.3-.7 1 .4 1-.1 2.5 .3 .9-.3 .9-.6 .9-1 .2-.6 .8-.4 .9-.5-.7-.1 1.1-.6-.6-.4 1.4-.8-.5 .5 1.3-1.1 .5-.6-.6-.7 .5-.7 1.2-.4 1.4 .8 .4-.7 2.2-.8 2-.2 3-.5 1 .2 1.7 0 1.6 .8 1.1 1 .4 .8 0-.9 1.4-.7 1.2-.3 1-.6 1.5 2.3 .2 .8 .2 1.8 1.9 1 1 .9 1.6 1 .3 1.2-.1 1.2-1 1-1.1-1.4-1.5-1.1-.8 2.1 .6 1 1.8 .5 1.1-1 .8-2.8 1.7-.5 .7-1.4 1.1-.2-.8-.6-1.3-2 2.9-.9 .5-.6 .8-.9-1.7 .1-1.5-.8 1.2-.9-.8 0 .8-.3 1 .5 2.3-.4 1.1-1.9 1.3-1.5 .3-1.2 .6-1.6 1-1 0-.8 .8-3.3 1.1-1.4 1.1-1.2 .9-3.1 3-.6 .9-.6 1.4-.5 .7-.6 .9-.2-1.7-.2-1.9-.5-1.3-1-.8 .8 1.3 .6 1.7 .1 1-.3 2.2-.6 1.1-.5 .7-.2 1.6 .4 .9 1.8-.2 .9 .1 .3 .9 .2 1 0 1 .1 1.3 .3 1.9 .2 1.7-.6-2.5-.3 .8 .2 2.7-.3 1.6-.4 1.2-.8 0 .4 .8 0 1.3-.7 .7-.6 .9-.1 1.1-.7 3-1 1.1-.3-1.4-.2-1.2-.8-.3-.8-.1-.8 .2-1.1-.7-1.3-.3-2.1-1.5-.4-1.3 .1-1.5 .3-1.1 .5-.7 1.7-1 .2-.9-.5 .7-1.3 .7-.6 .6-.4 .8-.1 .9-.6 1.1 .5 1.1 .2 .9 .7 .8 1.4 1.2 .8 2.3 1.2 1.3 1.6 1.5 1.1 .3 .1 1.9-.4 .7 .7-.4 1 1 .2 1-.1 .8-.4-.7-.1 1.7-.6 .9-.2 1.6-.4 1-.9 5.9 .3 .9-1 .8-.5 .7-.3 2.4-.3 2-.6-.6-.5-2.3 .1-3 .5-1.9 .5-1 .1-1.8-1.8 .3 0-.8 .1-.8-.7-.5-.8-.2 .3-1.3-.2-1.2-.6 .8-.7 .4-1 0-1-.3-.8-.8-.4-.7-.1-1.4 1.4-.4 1.1-.2-2-.9-1.2-.5-.3 .9 0-1.4 1.1-.8-.4-.7-1.3 .4-.1-1.3 1.2-.1 .2-1.2-.7 .4-.6-1.5 .4-1.8 .6-.8 .9-.2 .9-.4-1.3-.1 .7-.9-.8-1.3-.9 .5 .1 1.2-.4 1-.8-.1-.1 1-.8-.5 0 1-.2 1-1.6 .2 1.1 1.2 .9 .9-1.2 .4 .5 .7 .4 .7 .1 1.3 .1 1.3 1 2.5 .6 .6 .9 1.1-1.2-.1-1.7-1.4-.5-.8 .3 .9 .5 1 2.8 1.7 .6 .8 .6 1.3-.7-.4-.7-.4-1.4-.4-1.8 0-1.4-1.3 .1 1.3-.7-.6-.8-1-1.3 .9-.8 .1-.3-1.1 .5-2.2 .7-.9 .1-.9-.5-1.4 .2 1.5-.3 .8-.5 .7-.7 1.1 0 1 .1 1.7 .9 .5 1.1-.7 2.5 1.7 2.6 .1 1.1 .3 1 .8 1.2 .3 1.1 .7 0 1.2 .1 1-1.1 .9-4.2-2.4-1.9-1.6-1.4-.6 1.8 1.3 1 1 1.7 1.3 1 .4 1 .9 .7 .4 1.9 .2-.5 .7 1.1 .2 .3 .8 .1 .9-1.4 0 .4 1-1.4 .3-2.7-1.9 1.9 1.9 1.3 .6 1.1 .2 .9 .6 .7 1.1-1 1-1.2-.7-1.2-.6-.5-.9-3.9-.3-2.4 .4 2.6 .2 .9 .3 1.6 .2 1-.1 .7 1.4 1.5 .8 .4 .7 .9-.1 1.3-1.2 1 0 1.4-.1 1 1.7 .9 1.2 2.6 4.9 3 3.8 .4 .7-2.8-3-1.3-1.9-1.7-3.4-.4-.7-.2 .8-.1 1.3 1 .9 .9 1.3 .9 1.8-.8-.6-.8-.2-1.1-.1-1-.3 .3 .8 .1 .9-.8-.1-.9 .6-.7 1.1-1.2 1-1.3-.4-.6-.9-.4-.9 .2 1.2 .5 1.2 .1 .9 1.2-.1 1-.4 1.4-.3 .9-.4 1.9-.6 .4 1.1 .1 1.2 .2 1.2 .7-.6-.3-2.2 1-1.1 1 .5 .7 1.6 .1 1.6-1.5 2.2-1 1.9-1.6 .6-1.3-.1-.9 .2-.7-1.2-.9-.1 0 1-1 .6-1.5-.1-1.7-.4 .8 .7 4.1 .7 1 .5-.4 .8-.2 .9 .1 1-1.3 1.4-.9 0-2.5-1.3 1.4 1.4 .9 .4 1.6 0 2.7-1.3 1.1 .4-.5 1.4-.6 1-1 .3-.8 .5-.8 .8-.9 .3-1.6 .4-.8 .1-.9 1.4-1.1 .2-.5-.9 0 1.4 .5 .7-1.1 1.3-1.1 1.5-.8 1.1-.8 1.9 0 1.3-.1 1.5-.3-1.7-.6-1.1 .3 2.2-.2 1.2-4 .8-1.6 .9-2.3 2.5-.6 1-1.6 3.6-.2 2.2-.6-.8-.1-1.2-.3 1.2 .8 1.6-1.6 2.1-.7 .4-.9 .5-.1 1.2-1 1.3-.6 .7-1.4 0 .6 .9-.3 .8-.8 .8-.9 .6-1.1 .4-1.2 1.2-1.1 0-1.1 0-.7 .4 1.2 .3 .7 .5 .1 .9-.8 1-1-1.2-.5 .9-1.2-1.2 .2 1 .5 .8 .7 .5-.3 1.4-.9 .5 0 1.1-.4 1.2-1.1 .9-.5 .7 .2 1.1-.9 .9 .5 1.1-.7 .5 .8 .5-.3 .8-.6 1.4-.9 .4 1.2 .9-.7 1.3-.8-.2-.1 1 .2 1.4-.1 1.3 0 1.4 .3 .9 .7 1 1.5 4.5 .8 1.5 1.7 4.1 2.2 3.9 3.1 4.7 4.6 5.4 .6 .8-.3 .8-.1 .8 .2 1.2 .3 1.1 .7 1.3 1.2 1.9-2.3-3.1-.4-1.8-.3-2.5-.3 1 0 .9-.9-.9 .2-1.5-.9-.5-.3-1.3-.3 1.3 .5 .9 .8 2.1 .9 1.3 .6 1 6.7 11.2 1.3 1.3 .6 1.1 .8 2.2 .6 2.9 .1 5.6 .5 3.7-.9 1.4-.6 1.7 0 2.4-.2 1.3-1.1 1.5-.8 .1-1.9 1.4-1.4 0-1.7 .8-1.1 .2-.8-1 .2-1.1 2.1 .7-.3-1-.9-.2-2.4-2.7-1.6-1.6-.4-1.2-2.4-.3-1.8-.9-1.4-1.8-1.1-3.5-.8-.2 .1-1.7 .6-1.3-.9 .9-.4 1.1-.8 .1-.7-1.8-.2-2.3 .4-1-.9 .1-.8 .5 .2 .8-.8 .4-1.4-.8-1.2-1.4-2.6-3.9-1.2-1 .8-.5 1-2.1 .8-1.4 .3-.8-.7-.8-.8 .5-.7-.9-1.1 .1 .6 .7 .4 1.5-.4 .8-.9 .3-.8-.7-.5-.8 .3-5.1 .5-3.2-.4-3.6-.3-1.4-1.5-1.9-6.4-4-5.2-5.2-4.1-1.6-2.8 .9-.6 1.2 .1 .9-.8 .1-1 .3-2.5 2-1 .1-.8 .5-2.2 .8-1.4 .6-1.2-1-.1-.9 .4 .7 .8 .2-.6-1.4-1.8-1-2.1-1.6 .7-.4-.7-.4 .5-1.3-1.4 .7 0 1-1.2-.5-3.6-1-3.1-.4 2.3-.7 1.2 .2-.5-.7-1-.2-1.3 .3-.8-.1-.8 .5-.7 .6-.8 .4-3.1 .8-2.5 .7 .8-.8 1.4-.6 .2-1-.5-.8-.7 1-1.1-.3 0 1-.7 .9-2.3 1.5 .3-.9-.8 0-1 1.5-4.1 .9 1.1-.5 1.2-.5-.4-.7-.5-.7-.8-.4-.1-1.4-.4-.8-.8-.8-.5 1.7-.2 1.9-1.4 .8-1.1 0-3.7 .7-1.4-.5-.9 0-1.6 .7-1.8 .7-1.1-.1-1.2 1.7-1.5 .9-4.1-1-1-.9-.9-.1-1.1-.1-1 1.4-.8 1.8 1.5 .8 1.2 .4 1.9-.6 1.1-.9 .9-.1 .7-.7 .8 .3-.4 .9-.7 .5 .5 1.4 1.3 .2 .6-1.3 .7-.8 1 .1 .1 .8 .5 .7 .1 1-1 .8-.8 .2-.6 .7-.7 .5-.6 .9 .6 1 1.1 .5 .8 .8 3 .8 1.5 .9 1.2 .4 0 .8-1 .7-.4 1.1-.9-.8-1 1.2-.3-.9-1.1-1.5-.9-.6-1.2-.5-1.1 0-.8-.2-.4-1-3.8-1.2 .7 .9 .7 1.5-.3 1.2-.1 .8-1.1 1.1-1.2-1.8-.9-.5-1.3 .1-.9 .5-.9 1.6-.8 .3-2.8-.6-3.3-.9 .6-.6 .9 .1-1.1-1.7-.1-1.3-.9 .7-2.1-.4-1.8-2.2-1.7 .1-.8-1.1-1.4 .6-1.1 1.3 .8 1-2.1 .9-4.5-.2-1.4-.4-1.8-.8-2.5-.7-1.2-.1-1.1 .3-3.4 .2-1.4 .7-.7-1.1 .8-.5 .4-.8-.3-.8-1.5 2.1 .7 1.1-2.3 .8-5.2 2.6-1.9 1.3 2.4-2.1-.8-.3-1.4 .5 0-1.5-.2-1.2-1 .1-.6 .9-1-.4-.1 2.3 .7 .9 .6 1.1-1.4 1.4-1.3 1.2-.1 1.1-1.3 1.5-1.3 .9-2.9 2-.8 .4-1.3 1-1.9 .7-1.7 1.1 .5-.7 1.3-1-1.1 .2-1.8-.4-1.1 .1-.8 .8-.9-.7-.6-.8 .7 2.8 1.1 .4-.7 .6-.8 .5-1.3 .4-1.1-1-.2 1.3-.1 1.2-.9 .8-.5-.8-.9 .8-.9 .1-.7 .7 1.4 .1-.4 1.3-1.1 1.4-.9 .3-1.4-.2 1 2.5-.9 3.2-.7 1.1-.9 .2-1.8-1-1-.8 .9 2.2 2.3 .6 .1 .8-.4 1.5-.5 1 .4 .8 .4 1.8 .3 .9 .4 2.6 .4 1.1 2.2 4 .8 .5 0 .9-1.6 .2-.8 .7-1 0-1.7-1.2-2.4-.7-3.2-.2-2.2-.6-1.2-.9-1.2-.5-1.3-.2-1.1-.4-.8-.8-1.2-.5-1.6-.3-1.1-.6-.7-1.4-.7-2.5-.8-1.5-1.5-2 0-1.6-.2-.8-.5-.7 .2-1.4 0-.8-.2-1-1-1.2-1.8-1.1-1.5-1.8-1.2-2.3-1.2-1.5-1.2-.9-.8-1.1-.5-1.3 .1-.9-.8-1.4-1.6-2.6-.9-1.9-.2-1.2-1.1-1.5-1.8-1.7-1-1.1-.3-.8-2.8-2.2-.8-1.4-1.4-.4-.7-.5-2 .3-2.6-.3-1.9-.4-1.1-.6-.8 0-.5 .8-1 .4-1.5 .1-1.4 1.3-1.2 2.5-.5 1.6-.2 1.2-1.5 1-.8 1.1-.9 .5-1-.1-1.8-.9-2.5-1.9-2-1.1-1.5-.5-1.3-.9-1.1-1.2-1.1-.8-.9-.5-1.1-1.4-1.1-2.3-.6-1.7 .1-1.8-1.4-4-.8-1.8-.6-.8-1.3-1-1.8-1.3-2.5-2.3-3-3.5-2.1-2.1-1.3-.8-1.1-1.3-.8-1.7-.9-1.2-2.5-.3-2.4-.2-2.3-.2-2.3-.3-2.4-.2-2.3-.2-2.4-.3-2.3-.2-.1 1.4-.2 1.4-.1 1.4-.2 1.4-3.7-.4-3.8-.4-3.8-.4-3.8-.4-3.8-.4-3.7-.5-3.8-.5-3.7-.4-4.9-2.6-4.8-2.5-4.7-2.6-4.8-2.6-4.7-2.6-4.8-2.7-4.6-2.7-4.7-2.7 .6-.6 1-1.7-1.2-.1-3-.3-3.1-.3-3-.2-3-.3-3-.3-3-.3-3-.3-3-.4 .1-1.4-1-.4 0-1.9 .3-.8 .1-.8-.2-2.1-1.1-2.8-2.7-3.7-1.5-1.3-1-1.6-.8-.5-1-.3-1.5-.2 .5-1.4-.8-2.2-.9-.4-2.4-.4-2.9-1.8-.8-.9-.1-1.2-1.2-1.3-1.7-1.5-1.2 0-1.3-.5-1.9-1.2-1.1-.3-2.3-.4-.8-.3-.6-1.1-.8-.7 .4-1 .2-1.1 .3-2.5 .7-1.5-.6-1.2-1.3-1-.1-.9 .5-1-.2-.9-1.1-1-.7-1.8-1.2-1.2-.3-1.6-.7-1.1-.1-.9-1.2-3.3-1.6-2.7 0-1.3 .4-1.8 1.1-.8 .6-.9 .2-.8-.4-1.9-2.6-1.4-1.5-3.3 .4-2-.3-2.4 .3-1.3 .3-1.5 1.2 .1-.3 1.7 .5 .9 .6 .6 .4 .9 .8 .5-.3-.9 0-1.1-.3-1.5-.5-.9 0-1.4-.3-.9 .8-.4 1-.2 1.3 .2 3.5 1.2 .8-.2 1 .4-.8-.6-1.2-.3-1.3-.2-.9-.9-1.7 .3-1.5-1.3-1.5-.1-.6 1.9-.1 1.5-1-.8-.8-.6-.6-.7-.8-1.3-1.3 .1 .6-1.2 .4-1.6 .6 1.5-.1-1-.5-1.2-.6-2.5-1.3-1.5-.8-2-1.8-3.6 .5-2.6 0-3.4 .9-1.7 .3-1.3 .1-2-.2-1.2-1.2-3.5-1.4-2.5 .1-1.6 .3-1.5 .9-1.2 .7-1.2 .8-.3 .4-.9 1.1-1.6 .6-2.3 1.5-2.6 .2-.9 .2-2.1 0-1.3-.5-1.1 .7-1.1 .3-1.2-.7-2.1 .2-2.3 .2-1 .8-2.4 0-1.2-.3-2 .9-1.4 .6-.8 2.2-3.7 1.6-.6-.9-.1 1-1.5 .8-1.2 2-4.8 1.4-3.3 .7-1 .2-1.2 .7-1.5 .4-1.6 3.3-7.3 .1-.9 .7-1.2 .8-3.3 1.2-3.6 0-1 2.4 1.2 1.4-.1 .7 1.1 1.6 .5-1.3-1.3-.3-.8-1.5-.4-2.1-.6-1.4-.6 .6-1 .4-1.5 .5-1.4-.1 1.1 .2 1.3 .7-1.2 .7-1.4-.4-.8-.8-.7 .2-1.6 2.5-.5-1-.6-.9-1-.5 1 .1-.8 .2-.9 .2-1.6-.1-2.6 .5-3.3-.2-1.7-.8-1.9 0-.9 .4-2.3 .7-1.5 .2-1.2 1.9 1.6 1.7 1.4 .5 .7 .8 .7 5.2 2.2 1.2-.1 .8 1.2 .9 .3 1.3-.4-.2 .8 0 .8 .2 1.1-1.5 2.1-2.9 1.7-1.1 1.2-.3 .9 .9 .2 1-.3-.8-.1-.2-.8 1.1-1.1 .7-.4 1-.4 1.2-1 1.1-.6 .4-1 .3 1.4-1.2 1-.3 1.2-.1 1.1-.1 .9-.8 2-.9-.6-.9 1.1 .1-1.5-1 .3-1 1.2 .4 .7 .9 .1 .8 .7 1-.5 .9-1.2 1.1-.1 .8-.6 .4-2 .3-.9 0-.9 .4-.9 .2-.9 .8-.8 1.1-1.1-.3-1.1-.3-1.2-.2 1-.8-.8 0-.9 .7-.6 .3-1.4-.6-.9-.3-.9 .9 .3 .5-.8 .4-1.4 .1-1.1-.8-.3-.3-1.3 .1-1.8 .8 .2 3.3 1 3.4 .9 3.3 1 3.4 .9 3.3 .9 3.4 .9 3.4 .9 3.4 .8 3.4 .8 3.4 .9 3.4 .8 3.4 .8 3.4 .7 3.4 .8 3.5 .7 3.4 .7 3.4 .7 3.5 .7 3.4 .6 3.5 .7 3.4 .6 3.5 .6 3.4 .6 3.5 .6 3.5 .5 3.5 .6 3.4 .5 3.5 .5 3.5 .5 3.5 .4 3.5 .5 3.5 .4 3.5 .4 3.5 .4 3.5 .4 3.5 .4 3.5 .3 3.5 .3 3.5 .3 3.5 .3 3.6 .3 3.5 .3 3.5 .2 3.5 .2 3.5 .2 3.6 .2 3.5 .2 3.5 .1 3.6 .2 3.5 .1 3.5 .1 3.5 0 3.6 .1 3.5 0 3.5 .1 3.6 0 3.5 0 3.5-.1 3.6 0 3.5-.1 3.5 0 3.5-.1 3.6-.2 3.5-.1 2-.1-.1-2.6-.1-2.1 1.8 .2 .7 .5 .2 2.3 .4 1.5 .9 1.7 .3 1.1 2.3 .8 2.9 .4 1.8 .5 .4 .7 .9 .3 1.2-.3 .8-.3 .6-.8 1-.2 .9 0 .8 0 1.9 .6 .9 .3 1.3 .8 1.1 1.2 .5 1 .9-.7 1-.2 1.5 .4 1.3 1.2 1.9 1 1.1 .5 1.1-.1 1.4-.7 1.3-1.3 1.1-.3 1.1 .9 1.6 .1 2.4-.1 1.9-.4 1 1.2 .8 .2 1-.4 1.9 0 .8 0 1.5-.5 .7-.4 .9-.7 1.3-1 2.2-1.6 1.9-.7 1.9 .7 1.6 .7 2.2 .9 2.3 1 2.5 1.1 2.7 1.1 2.2 .9 1.6 .7 2.5 1 1.7 .7 1.8 .8 1.8 .7 1.8 .7 1.8 .8 1.8 .7 1.9 .7 .7 1.6 .6 1.6 1.2 1 1.1 .9 .9-.7 .9-.4 1.1-.6 .7 .5-.1 .8 .5 .8 .2 1 .3 .8 .7 .9 .6 .7 1.8-.6 .8-.4 1.3 .6 .7 .7-.6 2.4 1.8 .8 2.1 .9 2.6 1 1.5 .6 2 .9 .7 1.7 .6 1.5 .7 2 .8 2 .8 2.1 .8 2.2 .9 2.4 .8 2.1 .8 2.3 1.2 3-.3 1.3-.5 2.8-.4 2.6 0 4.3-.2 1.5-.7 1-.8 1-.8 1.5-1.2 .9-.7 1.2-.1 1.4 .4 2.1 1.4 1.5 1.6 .8 1.8 .6 2.3-.4 1.9-1.7 1.9-1.8 1.7-1.6 2-1.9 1.8-1.7 2.2-1 3-1.3 3.7-1.6 1.7-1.4 2.2-1.7 2.5-2 2.2-1.8 1.1-.9 .6-1 0-.9-.7-.5-.6-.9-.9-2.6-1.6-2.1 1.4-1.1 1.2-1 .9-.8 2.3-.6 2.1-.5 3-.7 2.5-.6 2.9-.7 1.6-.5 2.3-.6 .5-2.2 .5-1.9 .6-1.9 1.4-2.5 .5-1.3 .9-1 1.1-1 .3-.8 2.5-4.7 1.4-2.1 1.3-1.3 1.1-.7 .8-.2zM31.7-30l-1.2 1-1.8 .8-.9 .5-1.6-1.2 .2-1.1zm465.6 182.5l-.4 1 1-.5 1.2-1.6 .9-.6 .8 .2 .8-.7 .8-.5-3.2 3.3-.8 .5-.9 1-1 .7-.7 .4-3.4 2.7-3.7 1.8-1.3 .5-1.1 .7 .7-.9-.8-.2-.3 .8-.7 .4-.2-1.3 .7-1.6 1-.8 .4-.7 .6-.6 1.1-.5 .9-.6 .9 0 .8-.4 1.3-.8 1.8-.7 1.7-.8 .6-.6 1.2-1.7 .8-.6-1 1.8zm23.2-53.4l-.9 .5 .2 .9-1-.2-.3-.9 .2-1 .9-.4 .7 .7zm-36.6 63.6l-.4-1.1 .7-.8 .4 .8zm29.6-20.8l-2.3 1.4 .5-1.7 1.5-.1zm-6.9 .8l-.9 .6 0-1.3 0-.8zm12-1l-2.3 .5 1.1-.8 .2-.9 .8 .8zm-33.1 82.2l-1.1-.9 .8 .3zm2.8 7.4l-1.3 .7 1.2-1.2-.1-2.6-.2-1.2-.8-1.9 1 1.9 .3 1.5 .1 2.2zm-2.2 1.2l-1.6 1.4 .8-1zm-5.6 8.6l .4-1.6 1.3-2.4-.7 1.7zm-39.1 114.1l-1.1 .3-.9-1.1 .8 .8zm21 12.9l-1.9 2.7 .9-2 .7-1.1 .4-.8-.1-.8 .8-.7zm-132.8-37.2l-2.4-.8 .8-.9 1.4 .4 .4 .8zm-57.1 22.7l .3-1 1-1.8 .7 .4-.9 .9zm2.8-3.2l .9-1 1.8-1.4 1.1-.5-1.4 1.3zm-6.4 10.8l-.4 .7 .1-1.1 .9-2.4 1.8-3.3 .8-.5-2.1 3.5zm25.2-23.9l 1.8-1.8 .4-.7-.4 1.1zm-23 38.1l-1.1-2.1-1.6-6.1-.1-3.5 .2-1.3 .5 5 1.7 6.2zm-240.3-124.6l-1.4-.4 .9-.3zm6.6 12.1l-1.1-.3-.1-.8 .9 .3zm10.2 7.3l-1.3-.4-.3-1.3-.5-1.1 .8 .8 1 1.7zm-14.5-17.4l-1.2-.3-.6-1.4 1.9 .3 .6 .7zm2.1-1.6l 1.9 1.1 1.2-.1-2.7 .5-.7-.5-.1-1zm13.7 12.1l .4 1-1.5-.4-.3-1.3-.6-.8 1.7 1zm7.4-198.4l-.8-.1-.4 .8-.6-.6 .9-.9zm-2.5 1.5l-1-.4 .1-1 1 .9zm2.2 5.2l-.1 1.7 1.1 .9-.6 .7-.4-1-.6-.8 .2-1.2-.5-.8-.2-.9 1.1-1.2 .8 .2 0 .8-1.4 .3 .6 .7zm431.3 101.3l-.6 2.2 .6-3.1zm-5.2 25.2l .4-2.6 .3-2.3 .1-.8 .1 1.6-.3 1.5zm-29.5 178.1l-1.1-.8 1.2 .4zm3.2-1.4l-1 .2 2.2-1zm-16.6-77l 0 3.1-.3-1-.2-1zm10.9 79.5l-.1-1.1 .5 .9zm10.1-36.2l .3 .9-1.3-1.9-1.8-3.1-1.1-2.4 .6 .6 .6 1.3zm-99.2-15.8l-.5 .8 .4-1zm3-6.6l-1.1 0-.7-.5 1.7 .3zm5.2-1.1l-.9 .4-1.4 .1 1.9-.7zm-12.2 3.5l-1.3 .4 .7-.7 .9-.8zm4.6 3l-.1-1.5-.6-1.6 .5 .7 .2 .8zm42.8-3.4l-1.1 .6-1.2-.1 .8-.2 1.8-.8 .6-.6 .8-.3zm-349.8-239.4l-1.1 .2 .3-.8 .4-.7zm.5-13.6l-.7-.5 .4-1 .4 1.3z",N2="M461.5 441.9l 2.8-.5-1.6 1.2-1.5 .3zm15.7-7.4l-1.6 .8 1.2-.9zM568.3 386.1l-2 .2 1.7-1zm-2.7-.3l-1.8-.4 1.5 .2zm-5.1 1.4l 2.2 0-1.6 1.1zM316.2 470l 4.1-.4 4.1-.6 1.4-.7 3.3-2 3.3-.5 2.9-.5 1.2 1.3 1 1.6 2.5 .1 1.9-1.3 1.9-1.2-.5-1.8-.5-1.6-1.2 1 3.6-2.8 2.1-1.6 2.4-2.7 .3-4.7 2.1-2.5 0-3.9-.1-1.9-.2-2.2 .2-1.9 1-3.8 1.9-1.6 3.4-1.9 11.8-3.2 1.5-.6 1.8-1.3 3.9-.7 1.4-.8 4.2 .4 3.6 .5 2.7 0-1.7-1.1 2-.6 2.1-.4 1.6 1.4 1.4 2.7 .2 2.9-.4 1.5-.6 1.4-1.4 2.1-1.8 1.7-2.1 3.7-.4 1.7 .7 2.4-1.7 1.7-1.1 1.9 2.2 .6 .5 1.5-1.7 1-.2 1.6 1.2-.9-.3 3.4-.4 3.2-.8 1.8-.2 2.7-.9 2.3-1.4-2-1.3-.9 .3-2.6-2.2 .3-.7 2.7-2.2 .7-1.4 2.4-1.6 2.9zm-121.3 0l-1.7-2.3-2.5-2.6-1.6-1.1-2.7-1.4-1.5-1-2.4-.9-3.9-2.2-1.2-1.7-.7-1.6-2-1.9-2.2-3.5-.9-3.2-1.1-2 1.6-1.3 1.9 0 1.5-.8-.7-2.2-2-.4 1.3-1.8 1.2-1.2 1-2.7 0-1.6-2.2-3.1-1-2.6-1.3-2.2 .3-4.2-1.5-3.8-1.7-2-3.2-3.8-1.8-1.8-1.7-3.3-1.8-2.2-2.2-3.6-1.6-1.8-7.4-6.4 2.6 1.7 .3-1.6-1.8-.4-1.6-.5-1.5-1.1-.6-2.2-2-2.6-.7-1.4 1.5 .9-2.5-2.4-3.5-2.7-.8-2.1-2.8 .4 1.9-2.5-1.5 .6-2.2 .3-2-1.9-.1-3.8 1-1.2 1-1.3 1.8 .1-1-1.4-.5-2.3-2.1-2.5-2.2 0-1.6-1.1-.6-1.5-.2-1.9-3.8-2.1-2-2.3-.7-1.7-.4-2.6 .6-1.7-1.8-1.8-1.9 .1-2-1.2-1.6-2.1-1.7-3.7-2.2-1.3-1.4-2.5-.6-1.4-1.3-2-1.1-1.7-.3-3.2-1.6-1.3 0-2.4-1.5-2.5-.6-2-.7-1.6 0-1.8-.4-2.3-1.1-2.8-.8-1.9-.4-1.9 .5-1.7-.1-1.5 1-1.5-1.4-.9-3-1.2-1.4-.9 .1-1.6-1.2-1.3-1.8-1.2-1.7 1.2-1.8-.8-2.7-2.8-1.5-.8-2.2-2 .8 1.5 .2 1.9-.8 1.3-1.1 4.7 .9 2.7 .2 2.5-.1 1.8 .4 1.5-.7 3.4 .6 2.8 1.4 1.9 2.1 2.4 1 1.8 2.3 2.5 2.4 4.7 .2 2.3 1.8 .9 1.2 1.1 .8 3.8 1.4 .9 .8 1.5 .6 1.9 .1 2.7-.1 2.2 1.8 2.3 2.2 2.1 .3 2.2 .8 2.2 1.9 1.6 1 3.2 0 2 1 1.5-.4-2.4 .4-1.5 2.3 2.5 .1 1.6 .6 2.3 .5 1.9 .6 1.8-.2 2.4 .2 1.9 1.4 2.9 1.3 2.1 1 3.6 1.4 2 .6 1.7-.7 2.4 .3 4.2 1.2 1.7 1.4 .6 1.2-1.4 3.3 2 1.4 2 .8 1.3 1 1.8 .2 1.8 1.9 1 .9 1.6-.7 3.2-2.2 1.5-1.2 1.1-2.4 .9-1.8-1.7-.7-4.3-1-2.4-3.7-3.2-1.3-1.9-1.4-1.3-1.5-1.9-4.1-3.4-1.6-1.6-1.1-1.6-1.5-.4-2.5-3.7-.4-2.6 1-3.4 .5-2.1-.5-1.8 .1-1.7-.3-1.9-1.9-4.1-1.5-1-1.5-.7-3.6-4-.9-1.8 0-2.9-1.6 1.7-1.7-.3-2 .6-1.5-2.1-.8-1.3-1.7-.6-1-1.7-2.4-1-1.2-1-.3-2-2.1-2.4-1.3-1.8-1.4-1.2 2-.9 2.8 1.1 2.2-.4 1.4 1.8 1.7 .8-1-2.1-.8-1.4 2.4-3.3 .9-2.5-.7-2.4-1.6-1.8-3.2-5.2-1.9-2.7-1.1-1.5-1.8-.9-1.4-1.6-2.4-2.3-1-1.2-.5-2.4-.1-1.9 .2-2.8-1.7-1.7-.1-1.9 .3-1.8-2.3-3.8 .2-2-1-3.2-1.3-2-.2-2.6 .8-1.8-2-2.3-.3-2.7-1-1.5-.4-3.1 3 .4 3 .3 3 .3 3 .3 3 .3 3 .2 3.1 .3 3 .3 .2 1.8 4.1 3.3 4.6 2.7 4.8 2.7 4.7 2.6 4.8 2.6 4.7 2.6 4.8 2.5 4.9 2.6 3.7 .4 3.8 .5 3.7 .5 3.8 .4 3.8 .4 3.8 .4 3.8 .4 3.7 .4 .3-2.8 .3-2.8 2.3 .2 2.4 .3 2.3 .2 2.4 .2 2.3 .3 2.3 .2 2.4 .2 2.3 .2 1.1 1.3 .8 1.7 1.1 1.3 1.3 .8 2.1 2.1 3 3.5 2.5 2.3 1.8 1.3 1.3 1 1.4 2.6 1.4 4-.1 1.8 .6 1.7 1.1 2.3 1.1 1.4 2 1.3 1.1 1.2 1.3 .9 1.5 .5 2 1.1 2.5 1.9 1.8 .9 1.9-.4 1.6-1.8 .9-1.5 .5-1.6 1.2-2.5 1.4-1.3 1.5-.1 1.5-1.2 1.9 .6 1.9 .4 2.6 .3 1.6 0 1.9 .2 1.4 1.8 2.8 2.2 1.3 1.9 1.8 1.7 1.1 1.5 1.1 3.1 1.6 2.6 .8 1.4 .4 2.2 2 2 1.2 1.5 1.2 2.3 1.5 1.8 1.8 1.1 1 1.2 .2 1.8 .3 2.1 0 1.9 1.7 2.5 .8 1.5 .7 2.4 .7 1.5 2.7 .9 2 1.3 2.4 .6 2.4 1.4 2.2 .6 3.2 .2 2.4 .7 1.7 1.2 1.8-.7 1.6-.2-.2 2.5-.7 2.1-2.2 4.5-1 2.7-1.7 7.8-.5 5.2-.1 2.4-.4 6 .2 4.5-.8 2-.4 2 .9 4.2 .2 2.2 2.2 3.7 1.2 1.2 1.5 1.1 .3 2.2-.9 2.1-.2-2.4-.4-1.8-1.6-1.9-1.9-3.2 1.4 5.2 1.4 1.5 2 4.7 1.9 3.7 1 2.3 5 5.2 3.1 3.9 1.1 3.7 1 2.7 2 1.8 1.7 1.7 .9 1.9 1.7 1.1-1.8-.5 1.3 1.2 2.4 .7-1.2-.9 2 .5 4.6 .1 2 1.5 2.7 .6zm199.3-30.1l-.7-2.2 1.7-1.1zm-288 19.1l-1.7-.8 1.5 0zm-11.4-131.6l-3.3-3.8-.7-1.5 .2-2 1.7 1.4 .2 1.9 1.8 .8 0 2.1zm-23.7 8.6l-2-.8 1.3-1.3 .1-1.5 1 2.3zm34-6.5l-1.2 2.8-2.4-1.3 .9-4 2.2-.6 .2 1.5zm-65.5-10.8l-1.3-2.4 1.4 1.1zm299.2 146.8l-1.6 .1 2.7-1.4zm-213.4-72.1l-.9-2.3 1.1 1.9zm-12.4-25l-1.4 1.9 .5-2.3zm-9 19.3l-3.4-2.2 1.8 .2zm-3.9-2.4l-1-1.5-.4-1.5 .1-2.3 1.2-4.1-1 4.9 .6 2.1 .5 1.9zM511.5 443.2l 1.5 .2 1.6-.1 2.7 .6 5.6 .7 1.7 1.9-1.9 1.8-2.6 .1-1.8-.1-1.3 .8-1.6 1-1.7 2.1-2.1-1-3.7 .5-2.4-1.1-1.5-.5-1.1-1.3-3.1 0-.6-1.5 1.1-1.5 1.5-.3 1.8-1.1 5.7-.8zM570 431.7l-2.3 .7-1.4 1-1.4 .6-4.8 .7-2.7 .1-1.5 .4-1.5 .7-1.9 1.8-1.9 .2-2.7-.9-2.8-.3-.2-3.5 1.7-.9 1.5-.1 1.6 .1 3.4-.5 9.2-1 1.5-.1 1.3-1.4 2.8-1.3 .5-1.7-1.6-.4-2.4-1.3-2.3-1.7 0-2.2 .3-2.7-2-.5-2.4-.5-3.1 .5-1.6-.6 1.1-2.1 2.1-1.2 2.7-1 2.9-.4 2.5 .4 2.6 .2 2.8-.6zm-7.1-5.2l-3.2 .7-2.7-.7 1.2-1.2 3.1 .5zM449.6 395.7l 3.1 0 2.4-.6 2.2 .5 1.9-.7 4.1-1 1.3 .9 2.2 .5 2.3-.5 2.5 .4 1.6-.4 1.9 1.4 1.8 1.8 2.4 1.1 2.1 .4 3.3-.8 1.5 .1 7.7 1.6 2.3 1.3 1.4 .6 2.8 .7 1.6-.2-1.2-1.1 3 1.1 1.6 .7-1.5 1.1 1.6 1.3 1.5-1.7 2.2 1.1 1 1.5 1.6-.7 2.1 .6 3.5-.3 2.3 .7 2.1-.3 2-.4 1.7 1.1 .3 1.9-1.5 .7 2.7 .6 2.1-.3 1.4-.6 3.1-.2 2.8 .6 3 1.7 1.5 .3 1.8-.4 1.3 .9-.6 1.6-2.2 1.1-2.5 .9-2.3 1.3-1.7 1.3-1.8-.5-1.4 1.8-3 .8-2.6-.3-4.6 .7-4.1 1.4-3 .9-2.5 1.2-2.5 .5-2.8 1.1-3 .7 1.5-3.2 3.5-3.6 1-1.6-1.3-1.7-2.1-1-2.8 .5-3.1 .4-1.6 .3-1.5-.3-2.6-1.6-1.8-.7-1.6-3.3-1.6-2.4-2.3-.9-4.1 1.7-2 0-6.7-.7-2.8-.5-2.2-.9-1.1-1.1-1.2-.9-5.4 1.9-1.9-.7-1-1.5-.2 1.6-1.5 .8-5.5-.2-1.9-.8-1.5-1 3.6-1.6 .5-1.7-1.8-.7-10.4 1.5-1.2 1.4-1.6 1.3-1 1.3-1.9 1.9-2.1 1.8-1.8 .2-3 .7-.8 2.6-1.6 .8-3.4 2.3-.8-1.6-1.5 .3-1.7 1.2 2.6-2.7 1.9-.4-.4-2.7 0-1.6 .8-1.3 1.7-2 9.4-5.9 6.7-2.1 3.4-2 2.8-.9zm50.1 5.5l-1.9-.1-1.3-1 1.7-.3 1.7 0zm-4.8-3.3l-1.8 0-1.3-1 2.1 0zm-7.5-1.8l 1.6 0 1.6-.5-2 1.4-1.6-.2zm9.5 3.4l-1.6-.1-.1-1.7 1.4 .8zm-53 17.3l-3.2 2.2-2.6 .1-1.5-1.3 1.6 .3-.7-3 .8-2 2.8-.1 1.7 1.6 .9 1.6zm35.1-20.4l-2.1-.1-1.4-1 3.1 1zM10.6-26.2l 1.9 1.2 .4 2.2-1.1 1.5-3.1 .4 2.5 1.2 .9-1.3 1.2-2.1 1.6 0 2.1-.5-.6 1.5-1.9 1.7-1.1 1.2-.9 1.4-1.2 2.4-1.2 1.1-2.7-.1-1.8-1.9 1.4-.7-.3-1.5-.9-1.9 .2-3 .5-1.7 1.5-2.5zm.8 13.5l 0 2.4-2 1.1-.2 1.7 1.6 1.4-1.6 1 .3 1.9 .9 1.3 .3 1.5-1.3 1.4-.9-1.6-.1-2.3-.9-2.4-.8-3.3-.4-1.8 1.4-1.2-1.8-1.8 2.6-.1 2.2-.1zm19.4 42.9l 3.1 2.8 3.5 2 2.4 1.8 1.6 .8 1 1.8 .1 2 .8 3.8 .5 1.7 0 2.7 1 1.7 3 2.6 1.2 1.4 .6 1.6 .2 2.3 .4 1.8 .1 3.3 .9-1.2 .3 3.2-1.8 .2-3.5-.9-1.3-1.1-1.8-1.5-2.1-1.8-1.1-1.1-1.6-2 2.3-1.9 1.4-1.2 .6-1.5-1 1.4-2.7 .3-2.4-.1-1.2-1.6-1.1-1.2 1.9-.6-.9-1.3-1.3-.8 .9-1.3-1.7-.8-1.8-1-.7-1.5 3.6-.2-1.4-.7-1.1-1.1-.5-2.3-1.4-1.4-1.8 .2-.2-1.6 .5-1.6-1.5 0-1.7-1.7-1.6-.1 1-1.9 .2-2 2.1 .3 .8 1.3 .3-1.7-1.3-1.4-1.4 1-1.4-.6-1-1.9 .1-1.8 2.3-.7 2.7 1.5zm251.6-60.2l 0 1.8 .4-1.8 8.2 0 .9 2.1 .7 1.8 .9 2.8 2.1 4.5 .6 1.8-.2 1.5-.7 2.1-1.2 1.5 1.9-1.4 1.5-.1 1.9-.6 5.9-2.8 1.5-.3 2.1 .2 1.8 .7 2 1 2.1 .7 3.2 .5 2.8 .4 2.1 1.4 1.8 1.2 1.4 .7 1.4 .7 1.6 1.4 2.8 3.2 2.1 .7 2.7 .4 4.1 1.2 1.8 .4 2.3 .4 2.2 1.1 1.3 1.2 1.6 .8-.5 3.3 .8-1.8 1.9-1.1 1.6 .1 2.4-.7 1.8-.5 3.1-.2 3.4 0 1.5-.5 1.6 .7 1.6-.3 1.5 .7 1.8 2.4 0 4.8 0 1.6 .7 2.1 1.2 1.1 1.3 2.2 .5 1.8 0 1.6 1.1 3-.1 2-.2 1.8 1.1 1.7 1.6 1.1 1.7 1.7 2.6 2.3-.1 1.8 1.7 .8 1.7 1.1 2.8 .9 2.5 1.7 1.3 1.4 1.1 1.6 .8 1.6-1.4 1.9-.9 2 1.1-1.1 1.2-1.8 1.6-.5 2.5 .5 3.1 2.3 2 1.2 1.2 1.2-1.3-1.7-1.9-1.3-1.2-1.5-.1-2 .4-1.5 .3-1.6 1.4-1 1.4 .9 1.4 1 1.1 1.9 .2-1.7 .6-1.6-2.7-2.4 .3-1.6 .1-1.5 1.2-2.6 .3-1.6-.7-1.7-1-1.5-1.2-.9-.8-1.6-.3-1.7-1.6-1.5-.9-1.9-1-2.4-.9-1.7-1-1.8 .4-1.6-.9-1.3-1.7-1.5-.8-1.4-1.4-1.2-1.1-1.7-.9-1.2 3.9-4.6 2.6-2.4 1.9-2.3 1.3-1.4 .9-1.7 1.9-3.2 .6-1.6 .8-2.9 .7-1.9 .4-1.5-.3-3.3-.5-1.7-.7-2.5 160.2-1.3-1 2.8-1.3 4.2-2.3 1-2.7 2.3-1 2.1-1.5 1.3-1.5 .9-.1 1.8-.9 4.9-.1 1.5-.8 2-.4 2.9-1 1.6-.8 2.8-2.4 1.5-2.6 1.2-2.2 2-3.3 2.9-1.4-.7-2.5 .6-1.6 .3-2.7 .9-1.5 .9-1.4 .6-3 1.9-2.2 .2-2 1.6-2.6 .6-2.4 1.6-2.4 .7-4 2.3-1.6 .2-.7 1.6-1.8 .7-1.1 1.1-.9 1.7-1.1 1.4-.2 5.5 .6 1.9-.3 1.5-4.7 3.2-1.4 1.3-.5 1.6-1.2 1.7-1.4 3-1.1 3.9-.2 2.6-.8 2.1-1.3 1.4-2.2-.3-3.4-.1-5.3 .7 1.7 .5 2.7-.7 3.3 .3 1.5 0 2 .7 .2 1.9 0 1.7-1.6 5-.8 1.4-.8 4.1-1.6 2.4-.8 1.3-.6 2-2.5 2.2-2 .8-.9 1.3-1.2 1.1-2.8 4.5-2.1 1.8-.8 2.1-.5 2.4-.9 2.5-1.9 .9-1 2.3-3.3 1.4 3 .4-.4 1.6-1.8 2.1-2.2 3.3-2.3 1.1-1.3 1.3-1.4 2.1-2.4 4.3-1.5 2.2-1 1.8-1.8 3-.6 1.9-.5 1.9-.5 2.2-2.3 .6-1.6 .5-2.9 .7-2.5 .6-3 .7-2.1 .5-2.3 .6-2.1 1.8-1.4 1.1 1.2 1.5 .8 2.8 1.1 1.3 .7 1.4-1.7 1.9-2.2 1.8-2.5 2-2.2 1.7-1.7 1.4-3.7 1.6-3 1.3-2.2 1-1.8 1.7-2 1.9-1.7 1.6-1.9 1.8-1.9 1.7-2.3 .4-1.8-.6-1.6-.8-1.4-1.5-.4-2.1 .3-2.1 1.7-1.4 .8-1.5 1.5-2 .2-1.5 0-3.6 .4-3.3 .5-2.8-.9-4.3-.8-2.3-.8-2.1-.9-2.4-.8-2.2-.8-2.1-.8-2-.7-2-.6-1.5-.7-1.7-2-.9-1.5-.6-2.6-1-2.1-.9-1.8-.8 .6-2.4-1.6-1.3-2.4 1-1.9-1.6-.5-1.8-.4-1.6-1.8 .1-1.3 1-1.6-.8-1.2-1-.6-1.6-.7-1.6-1.9-.7-1.8-.7-1.8-.8-1.8-.7-1.8-.7-1.8-.8-1.7-.7-1.8-.8-2.3-.9-2.2-.9-2.7-1.1-2.5-1.1-2.3-1-1.6-.6-2.2-1-1.9-.7-1.9 .7-2.2 1.6-1.3 1-1.6 1.1-1.5 .5-2.7 0-1.8 .2-1-1.2-1.9 .4-2.4 .1-1.6-.1-2.2-.6-1.3 1.3-1.4 .7-2.2-.4-1.9-1-1.3-1.2-1.5-.4-1.4 .9-1.4-1.9-2-1.1-2.3-.8-2.2-.1-1.6 1-2 .6-1.3-1-1.8-.5-2.9-.4-1.8-.4-.8-1.5-.9-1.7-.4-1.5-.2-1.7-2.5-1.3 .1 2.1 .1 2.6-2 .1-3.5 .1-3.6 .2-3.5 .1-3.5 0-3.5 .1-3.6 0-3.5 .1-3.5 0-3.6 0-3.5-.1-3.5 0-3.6-.1-3.5 0-3.5-.1-3.5-.1-3.6-.2-3.5-.1-3.5-.2-3.6-.2-3.5-.2-3.5-.2-3.5-.2-3.5-.3-3.6-.3-3.5-.3-3.5-.3-3.5-.3-3.5-.3-3.5-.4-3.5-.4-3.5-.4-3.5-.4-3.5-.4-3.5-.5-3.5-.4-3.5-.5-3.5-.5-3.4-.5-3.5-.6-3.5-.5-3.5-.6-3.4-.6-3.5-.6-3.4-.6-3.5-.7-3.4-.6-3.5-.7-3.4-.7-3.4-.7-3.5-.7-3.4-.8-3.4-.7-3.4-.8-3.4-.8-3.4-.9-3.4-.8-3.4-.8-3.4-.9-3.4-.9-3.3-.9-3.4-.9-3.3-1-3.4-.9-3.3-1-1.6-1.5-1.4 .8 .4-1.7-.5-1.5 2.2-.3 .9-1.2-2.5 0 .6-3.1-1.4 1.3-1.5 .3-2.4-1.8-.9-1.8 .8-1.6 .8 1.6 1.9 .3-1.5-.8-.2-1.6 .7-2.2 1.4-1-.8-1.6 .1 1.6-1.2 1-1.2 1.2-2 .4-1.4-.9-1.1-2.4-.1-1.5-.4-2.6-.3-1.6 1.5-1.8 1.2-1.4 .5-1.9-1.2 1.7-1.5 1.6-3.2-.9 .2-1.9-1.3 1.7-1.6-.9-1.9-.4-2.2-1.2 1.6-.7 1.5-.1-2.2-.8 .4-1.7 0-2.1-3.8-.4-2.1-1.1-.9-1.3-.7-1.6 0-2.5 1.3-1.7 2.4-1.6 3.5 .5 1.8 .3-2-1-2.3-.7-2.3 1.1-1.6-1.1 .5-2.2 2-2.2 .5-2.6 2.2-.6 2.7-.3 1.1 1.8 .3 1.5 .6 1.9-.4-2.3-.9-2.3 0-1.8 2.2-1.3 .8-1.4-1.3 1.3-4.6 2.3-1.5-.1-2.2 1.5-1.6 2.2-1.6 1.6 .4-2.7-.4-2.4 3.1-1 .5-1.7-1.8 .5 1.6-2.9 1.4-1.9-1.6-.9 .5-4.1-.4-1.6-1.1-1.6-1.2-1 .2-2.2 1.8-1.4 .1 1.8 1.8 2.6 1.5 .1 1.3 1 .7 2.3-.4-2.5-1.5-1.2-1.5-.8-.3-2.3 .6-1.4 1.6-.2-2.3-.7-3.1 1.3-1.1 1.9-2.2 .9-1.2 .9-.9-2.6 .1-1.9-1.8-2.2 1.3-2.4 1.6-.9 .8-1.4 2.1 0 1.5-.3-1.9-.7-1.5 0-.9-1.6-.1-2.1 .9-1.3 .9-1.2 2.3-1.4 2.6-2.5zm287.6 84.9l 0 1.5 0 1.7 0 1.9-2.3-.1-2.2-2.8-.6-1.4-.1-1.6 .5-2.2 0-5 0-2.1 .8-3 1.4-1.1 2 2.4 .5 2 0 7.7-1.6 2.8 1.1-1.1zm0 11.2l-1.2 1-2.2 3-1.5 1.6-1.4 2-1.7 1.6-1.7 1.8-1.8 1.9-2 .7 .6 1.7-1.4 1.1-1.9-.9-.8 2-1.9 0 .5 1.6 .5 1.6-.5 1.7-1 2.7-.6 1.6-1.2 3.3-1.6 1.5 .4 1.5-1.8 .7-1.5 .5-1.6-1.7-1.6-.5-3-2.4-.7-3.8 .9-3.1-1.6 2.5 .4-1.9 1.6-1.9 1.6-1.9-1.5 1.2 4.5-7.9 .9-1.2 2-1.9 1.3 1 2.4 .6-1-1.3 2.6-3.4 2.2-1.2-1.6-.3-2.3 1.2-1.5 .3-1.9 1.1-2.2 .7-.7 1.5-1.6 0 .2-1.5 1.3-2.7 .6-2.1-1.6-.8-.8 3.5-1.7 2-1.4 1.6-1.4 2.5-2.2 2.5-2.2-.3 .2-1.5-.9 1.5 .9 1.2-1.2 1.7-2.7 1.8-1.6 .5-1.7 0-1.6-.1-1.9 0-.4-1.6-1-1.3-.6-1.4-1.5 .2-1.5-.5-.3-1.5-1.1-2.3-.8-2-.7-1.5-.7-1.9-.6-1.4-.8-2-.8-1.8-.7-1.8-1.4-.6-1.8-.8-2.1-.3-1 1.4-1.3 .9-1.5 1.3-1.5-.4-.8-1.8-1.6 .1-.4 1.7-.4 1.6-.5 2.4-.9 3.5-.5 2 .4 1.8 .4 1.6-.5 1.5 0 2.6 .5 2.2 0 2.4-.9 2.4-.3 2.1-.5 2-1.5 1.3-2.2 1-.4 3.9-3.4 1.2-3.5 1.1-3.5 1.1-3.5 1.1-3.4 1.1-3.5 1.1-3.5 1-2 .6 2.6-3.2 1.7-1.2 1.8-2.6 1.6-.9 0-2.2 .3-2.3 .5-1.6 .2-2.1 1-1.5 1.8-1.6 1.3-2.7 1.7-1.8 .6-1.7 1.4-1.5 1.7-.9 1.6-1.4 1.3-.9 1.7-1.9 3-3.5 .7-1.4 .6-2.5 .8-1.5 .9-3.7 .9-3.1 .2-2 .9-1.4 1.4-3.7 .9-1.5 1.5-1.9 1.6-2.9 2.2-2.3 1.8-2.5 2.8-2.6 3.1-3.5 2.7-2.3 2.1-1.1 2.4-1.6 5.5-1.4 2.4 .2 3.2 1.1 1.1 1.2-2.5 .6 2.8 .9 .7 1.7 0 1.8-1.8 1.6-.2 2-1.1 1.5-1.6 2.6-1.6 .6-2.6-.1-1.7-.4-.7 1.6-1.8 .8-2.5 2.1 1.8-1.4 2.1 .2 3.1-.2 2.5 1.9 1.5-.5 .6-1.4 2.2-2 2.9 .4-.3 2.3 .6 2.6-.6 2.2-1.1 2.3 2.2-.7 1.7-.4 .3 2.3 1.7 1.9 2 1.8 1.1 1.7 1.4 1 2.7-.9 2.6-.4-.3 2.2 1.7 .1 1.9 .6 1.4-.9 1.5 .2 2.1-.6 1.6-.6 1.8-.3 2.3 .6 1.5-2.3 1.2-2.5 1.5 1.5 2.1 0 1.7-.9 2.2 1.4-.8 2zm0-49.2l-2.7 1.6 .1-1.6 .8-2.2 .6 1.6zm0-1.7l-.6-3.3-.2-2.7zm0-8.8l-1.4-1.4 0-1.7 1.4-.7zm0-4.7l-1.3-.9-.8-4.9-.5-2.4-.7-3.5-.1-1.8-.4-1.5 .6-1.6-.2-2.2-.1-2.8-.5-2 .7-2.2 1.4-2.2 .6-1.6zm-24.9 19.9l-3 1.7-2.7 .4-2 .5-2 .2-4.8-.3-1.6-1.2-2.2-.7-4.9-.2 .8-2 3.8-.8 3.7-.8 1.7-.2 2 0 2.1 .2 4.9 .7 2.9 .4 1.8 1.2zm-.3 37.7l .5-1.6 2-.1 1.6-.1 2.6-.8 1.8-1.1 2.1-1.4 1.9-1 .7 1.6-.7 1.4-1.2 1.6 .8 2.1-1.2 1.5-1.8-.6-1-1.4-.9-1.3-1.2 1.7-2.7 1.7-1.7-.4-1.6-1-2.1 .7-.7-1.6-2.6 0-.4-1.6 .3-2 .9-2.7 .9 1.7-.1 2 2.2 1 .7 1.5zm-155.3-32.5l-2.1 .3-2.8-.6-3.9-.5-1.8-.8 .7-1.7 4-1.6 1.6 0 2.2 1.6 1.3 1.2 .8 1.6zm2.5-44.6l-.5-1.7 0-1.7 1.1 1.7zm-1.2-1.3l-.3 2.7 0 2.4-.6-3.1-1.1 2.8-1.2 1.1 0-2.8-1.4 2.3-1.3 .9 .7-3 .8-1.9 .3-2.1-.3-1.5 .6 2.6-.1 1.6 .8-1.3 0-2.4-.3-1.8 1.3 .8 1.4 .9zm-6.8 2.5l .2-1.9 1.4-1.8-.1 1.7zm-358.2-.7l-1.6 .9-.9-1.7 1.3-1.3 1.2 1zm-1.5 10.4l-1.2-3-1-2.4 .5-1.8 1.3 1.7 1.1 2 .3 2.8zm3.5-20.8l 2.7-1.3-.9 1.4-1.6 .3zm4.3 27l-1.3 3.9-1.3 1.8-.9 1.2-.1-1.9 .4-1.6 .9-1.9-1.5 .7-.5-2.3 .1-1.9 1.1-1.3 1.1-1.6 1.9 1.5zm16.9 51.9l-1.4-1.2-.8-1.5 1.6 .7zm-18.7-7.2l-1.7-2.1 .6-1.4 1.6 .9-.1 1.8zm13.2-2.1l-.4-3 1.2-1.1 .5 1.5-.5 1.9zm-16.3-38.6l-1-1.7-.1-1.7 1.5 1.4zm2.2 15l-.9-2.4 1.5-.5 0 1.6zm1.3-12.2l .3-2 .7-1.7 1.7-.5-1.5 2.7-.9 1.3zm-2-10.6l-.5-1.5 1.1-1.2zm22.8 66.8l-.5-2.4 .7 2zm503.2-19.3l-.9-1.6 1.2-3 .9-1.2-.8 2.5-.4 1.7zm-22.8 2l-.1 1.9-.4-1.5zm-60.7 55.7l-1.8 .5-1.4 .8 1.8-2.2 .8-2.1 .5 2zm-85.6-123.5l-.9-1.4 1 1.2zm16.5 57l-1.7 .1 1.6-2 .3 1.7zm-349.6 26.7l-1.1-1.1-.6-2.2 1.1 2.2zm-7.7-17.7l .4-1.8 .3 1.5zM374.8 470l 1.7-3 .7-2 1.8-.6 .3 1.5 2.7-.2 .7 1.5-.5 2.8zm9.7 0l .5-2.2-.2 2.2zM494.8 372.7l-.9 1.3 1.5-1 1.4 2.7 .1 3.1-2.2 .4-.7-1.6-.9-1.8-2.1-1.8 1.7-.9 1.5-.7zm1-21.5l-1.4-.9 .6-2.2-.3-1.7-.1-1.7-.5-1.7-3.6-2.8-3.3 0-1.6 .4 1.6-.8 2.9-.3 2.1 1.6 1.3 .8 2.6 1.1 .8 2.3-1.2 1.5 .4 3.6zm58.5 46.3l-1 3-2.6 1.2-2.9 .9-.4-1.6 1.3-2 2.6-.2 1.8-1.1 .6-1.6zm-61.5-30.2l .3 1.5 .3 1.5-1.4 1.5-1.6 1.4-1.3-1.3-1.5-.6-2.3-1.3 2.1-.8 .1-3.4-1-3.4 2.1 .2 1 1.6 1.9 2.2zm-12.8-23.2l 2.1-.2 2.3-.6 1.6-.8-3 2.1-2.9 1.6-1.5 1.1-1.5 0-2.4-1.6 2.3 .9 1.6-1.3 .1-1.8zm16.5 18.4l-2.1 .5 2.2-1.4zm42.3 19.2l-2 .7-1-1.4 1.6 .6zm-7.5-15.5l-.6 1.6-.6-1.8zm7.2 22.2l .6-1.6 1-1.6 .9-1.5-1.1-1.7 1.3-1 .6 2.3-1.1 2.7-1.2 1zm-35.3-33.6l 2.1 1 1.6 .1 2 1.4 1.4 3.6-.1 1.7-1.5-.2 .7-2 .1-2.3-1.6-1-1.2-.9-1.5 0-1.6-.8-1.7 .5 .3-1.7zm15.8 22.5l-3.6-.9 1.8 .2zm10.6 4.6l-1.9-1.8-1.9-.1-.4-1.9-1.7-2.2-1.1-1.3 1.9 1.5 2 3.3 1.6 .4zm-8.4-14.8l-1.7 1.2 .4-1.8-2.6-2.2-2.1-1.6 2.9 1.9zm29.8 15.2l 2.5-.2-1.7 .7-2 .4zm3.8 11l-1.4 1 .4-1.5z",C1="M330.8 391.7l-.7-.6-1.2-.9-1.7 .4-1.8 .3-1.3-.1-.9-1.1-1 0-1.2-.9-.7-1.1-.8-.2-1.5-.7-1 0-.4-1.7-.1-1.2-.7-.9-.6-.8 .1-1.2 .3-.8 1.3-.8 .3-.8 .4-.8-1.6-1.1-.9-.3-1 .2-1.1 .4-1-.1-.7-.9-1.2-.2-.8 0-1 .6-1.3-.5-.9-.7-1.6-.4-.6-1.2-1.5-1.4-.8-.4-.9 .7-2 1-.9 .4-.9 .7-.1 1-.2 1.2-1.1 1-1.2 0-2.2 1.4-.8-.1-.6-.7-1-.3-1 .5-.4 1-.2 .9-.8 .6-3-2.6-.7 .4-.5 1.4-1.8-1.7-.9 .5-.8 .9-.6 1-.7 .5-.7 .6-.8-.2-.6-.7-.5-.7-1.1-.7-1.3-.6-.9-.4-.9 0-.6 1-.7 1.1-.8 .9-.6 .6-.9 0-1.6-.3-1.1 .6-.8-1.2-1 .3-.5 1.5-.6 .6-.1 1.3 .1 1.2 .3 .8 1 1.2 .5 1.2 0 1.9-.1 .8-.2 1.6 0 .9 .9 .9-.9 .9-1.1-.3-.9-.6-1 0-1.8 .5-.7-1.1 0-1.2-.1-1.5-.6-.6-.1-1.5-1.2-.4-2 .9-1.7 1.6-.8 .4-1.7-.2-1-.2-1.4 .4-.8-.3-.6-.9 .2-1.1-1.3-.5-.4-.7 0-1.6 .2-1-1.4-.7-2.4-.6-2.2-.3-.9 .1-1.1-.3-.2-.8 .3-1 .5-1 1-1.4 .1-1 0-1.1 .5-1.6 .9-1.1 .4-.9-.8-.7-.8-.4-1.3-.1-1.7-.4-2-.8 .2-1.3 .1-.8-.7-1.2 .2-1.6-.4-1.3-1.1-1.2 .3-1.4 1.4-1.4-2.6 .1-.9-.5-1.4-.1-1.6 0-2 .4-2 .8-.8 .6-.8 .3-1.3-.2 .1-.9 1.4-1.5 .2-1.1-.3-1-.5-1.3-.9-.8 .1-1.6 .6-1.6 .9-.5 .8-.5-.3-1.1 .1-.8 .6-1.3 .6-1.1 1 .3 1-.6 .6-.6 .4-.8 .5-1.7 1.6 .1 1.1-1.2 .8-1.2 .9-.4 1.1-.4-.6-1.6-.3-.8 1.1-.7 .1-1.8 .5-1.5 .3-1.7 .1-1.3 0-1 0-1.1-.1-1.9-.3-1.7 .1-2.6-.2-1.7-1.4-1-1 .1-.7 1.1-.7-.7-.3-.8-1-3.5-.1-1-.1-1-.7-.8-.9-1.2-.6-.6-1 0-.7-1.3-.9-.6-1 .6-.8 1.1-.8 1.1-2.1-1.1-.7-.4-1 .3-1.4-.3-1.8-1.2-2.2 .4-.7 .4-.8-.6 .5-.9 .8-1.2 1.9-1.7-.2-.8-.7-1.5-.3-1-.9 .2-1.9 1.2-.3-2 1.5-.8 .7-.5-1-.5-.9-1.6-.9-.8-1.5 .5-1.9 .7-2 1.1-.2 .8-.8 .9-1.4-.1-1.3-.7-1.4-.7-2.3-.5-.3-.9-1.1-.8-1.6 1-1.8 .7-1 .9-.9 .8-1 .1-.5 1.1-.8 .6-1.5 .7-1 .4-3 .1-1.1 .1-1.1 1.5-.5 1-.9 .8-1.7 .9-1.8 .8-.7 .9 .3 .8-1.5 1.1-1.4 .5-1.4-.2-1.2 .1-1.9 .7-1.5-.4-1.1-.3-.8 0 .3-1.9-1.4-.8-1.3-.6-.8-.8-1.3 .4-.8 .5-1.1-.3-2.4-1.2-.9-.2-1.5-.1-1.2-.3 .1-1 0-.8-1.2-.6-1.1-.4-1.2-.3-.9 .1-.8 .3-.8 .7-1 .2-1.2 .4-1.7 1.5-1.4 1.3-1.2 1.2-.8 1.2-.8 .8-.9 .5-.8 1.6-1.1-1.5 0-1.1 1.1-2.6 .4-1.2-.3-1.6-1.7-1.2-.9 .2-1.1 .4-1.6 .3-1.4 0-.4 .8-.8-.2-.9-.3-2.6 .4-1.3-.2-.9-.1-1.7-.3-1.5-.4-1-1.3-.8-.5-.9-.5-.8-.5-.5-.9-.8-.2-1.2 1.4-1.1 .2-.8-.5-.9-.9-.3-.8-1-.1-.2 1-.9 .8-.6-1-.5-1.8-.7-1.1-.7-.8-2.7-.5-1.9-.5-.8-.4 .3-2 .5-.9-.8-.6-2.2 .3-.9-.5-.7-.6-1.8-1.9-.5-.7-.8-.9-.7-.7-.3-1.5-.2-1.4-.2-.8-.7-.5-.7-.5-1.6 .3-1.2 .2-.9-.1-.9-1.6-.8-1.7-.9-1.6-.6-.8-1.4-.3-1.4-1.1-1.7-2.1-1.3-1.6-2.2-1.9-.5-.7-.3-1.6-.3-1.1-1.7-.7-2-.8-2.3 .1-2.1 2.4-.9 .4-1-.9-.3-.9 0-.8-1-.9-1-1.1-.5-.7-.6-.6-1.7-1.1-1.3-.9-.6-.7 .4-.8 0-.9-1-.5-1.2-1.6-1-1.2-1.2-.3-1 0-.6-.7-.8-1-1-2.4-.7-2.1-.9-.4-.6 .9-1.2 0-.9-.2 .4-1.5 .3-1.3 .6-.7-.7-1.6 .2-.8 .5-.8 .3-.8-.4-.8-1.1-2.6-.2-1.1 .2-1.1 0-.9-.1-.9 1.3 0 1 .2 .9 .5 .1 1.1 .5 .8 .6 .8 1.4 0 .8-.8 .9-.1 .7-2.3 0-1.2 .4-1.6-.4-.7 .1-1.3 .2-1.3-.7-1-.5-.8-.5-1.1-.4-.9 .3-1.8 .4-1.8 0-.9 .1-1.5 .4-.8 1.9-.7 .6-.7-.1-1.1-1.3-1.5-.6-1-1.3-.8-1.5-1-.4-2.1-.2-2.1-.2-2.4-.2-1.4 .9-2.2-.8-.5-.9 0-1.1-.6-1.3-.3-1.1-.3-1.2-.8-1.7-1-1.7-1.2-.8-.8-1-1.1-.4-.7 .2-1.3-1.6 .1-1.3 0-.8-.5 0-1.5-.7-.7-.6-.9 .4-.9 1.2-2.6 0-.9 .1-.8-.2-1-.6-1.3-.8-.8-.7-.5-1.1 .1-.2-2-1.7-1.6-.7-.4-1-.1-.8-.4-.6-.6-1.3-.7-.8-.5-.8-1.2 1.9-.6 1.1-.1 .7 .5 1 .5 1.2-.3 .8-.4 .5-1.2-.6-1.1-.5-.7 .4-1.3 .5-.9 .1-1.8 0-1.4-.2-.9 .2-1 .2-.9 1-1.3-.4-1.4-1.6-1.6-1.7-1.3-.8-.2-1.2 .2-.6 .6-1.2-.7-.4-1.8 .1-1.4 .1-.8 1-.4-.1-1.2-.2-.9-.2-1.6 .4-.7 .5-1 .8-.5 1 0 1-.8 .3-1.6 0-1.1 .7-.7 .8-.9 .7-.6 .8-.1 1.3 .2 1.6 0 2.1-1 1.5-.2 .6-1 .8-.6 .9 .9 .9 .2 1.2 .1 2.8-.9 .3 1.4-.3 2.2 1.7 .9 1.3-.5 1.3 .4 1-.4 .2 1 .8-.2 .9-.4 1.2-1.2 .6-.9 .4-.8 .9-.7 1.5-1.5 .8-.3 2.2 .9 .8 .2 2.4 .9 1.2 0 .9-.1 1.1 .3 1.4 .1 2.5-1.7 .5-1 1.7-.6 1.9-.6 3.8-.9 1.4-.4 1.8 0 2.4-.3 .9-.9 3.2 .4 .3-1.1 .3-.8 .4-.7 0-1.5 .1-1.4 .2-1.2 .7-1.1 2.1-.9 1 0-.5-.9-.5-.8 1.3-.8 1.1-.2 .9 .6 .4-1.2 0-.8-.3-1 .5-.7 0-1.7-.1-1.5-.1-2.5-.3-1.9 .1-1.5 .4-1.7 .2-1.3 .5-1.2 .5-.8 .7-.5-.4-1.1-.7-.7-1-.2-1.1-.1-.7-1 .8-.8 1.1-.5 1.4 .1 1.5-.1 .9-.1 1 0 1.1 .2 2.1 .1 2.5-.3 2.3-.2 .8-.2 .4 1.5 .5 .7 .9 .4 1.1-.1 1.2 0 .8 .9 .9 .6 .8-.9 .4-.8 .3-.9-.1-.8-1-.6-.8-.8 .1-.8 .5-.8 1-1.4 1.2-2 .8-1.7 1.7-2.3 1.5-2.4 2.3-3.5 .4-.7 .4-1.2 .8-.6 2.3 1.7 1.3 1.1 1.3 .8 1.4 .6 .8 .1 1.7 .2 1.4 .5 1 .3 .3 1.3 .8 .4 1.4-.5 .8-.4 1.1-.6 1 0 1 0 1-1.2 .8-.6 .3-1-.2-1.8 .4-2.9 .2-1.9 .6-1.5 .8-1.6 .8-1.1 .6-.7 2.4 0 1.6-.1 .9-.2 .8 0 1.7-1.2 .6-.6 .6-1.8 0-.9 .3-.8 1.2-.7 1.3 0 1.3 .3 1.3 .6 .8-.4 1.2-.1 1.1 0-.1 1 .2 .9-.6 .6-.7 .6 .5 1.1 .8 .5 .7 .8-.5 .7-.4 .9 1.2 .7 1.1 .6 .6 .9 .7 .4 .2 .8-.1 1.1 .7 .7 1 .9 .9 .8 1 .9 1.7-.2 1.1 .1 1 1.6 .5 .7 .8 .5 1.1-.6 .6 1.1 .8 1.2 .9 .5 .1 .9 .4 1.1 .1 1.2 0 .9 .4 1.4 .4 1.3 .4 1.2 1.1 .7 .2 .9 .4 1.6-.1 1 .1 1.1-.8 1.9-.5 .7 0 1.7 .2 .9 0 .8-1.1 1.1-.9 .7-.9 1.3-.5 1.5 0 1.4 .3 1.2 .6 1.3 0 .8 1.5 0 1.2 1 .7 .4 1 0 1.1 .7 1.2 .3 .9 .1 1.4 .2 1.1 .5 2 .5 1.3 .2 1.7-.1 1 .3 2.9 .7 1.8 .7 1 .6 .7 .9 .8 1.3 .7 .6 1.9 .5 1.2 1.6 1 .7 1.6 1.5 1.2 .7 1.4 .6 2.5 0-.1 .9-.3 1 0 .8 1.1 .7 .7 1.1 .7 2.7 1 3.3 .1 1.3 .3 .8 1.3 1.3 .7 1 1 1.1 .3 .9 0 1.2 2.2 .2 1.8-.1 3.1-.1 4.3 .9 4.4 .9 3.9 .7 1.9 .3 4.3 .8 2.5-.6 1.9-.5 .9 .1 3.6 .8 2.1 .3 2.7 .5 1.9 .2 1.5 .1 1.4 .4 1.8 2.4 .8 .9 1.5 .7 3.5 .8 2 .4 2.3 .6 1.5 .8 1.7 .9 2.2 1.2 2.4-.5 2.7-.6 1.6-.4 0 2.5 2.4 .2 1.8 .4 1.1-.7 .7-.9 1-.4 1.7-1 2.9-1.7 3.8-1.7 1.7-.9 1.4-.7 1.8-.5 1.6-.2 1.6-.4 3.8-.8 2.7-.4 .9-.3 1.4 0 1.8 0 1.2 .1 1.5-.2 2.2-.3 1.7-.1 .9-.2 1.2-.7 .9-.6 1.3-.7 1.6-.7 1.1-.7 .7-.4 .9-.4 .5-.8 .4-.7 .8-1.1 .6-1 1-1.5 .5-.7 .8-1.1 1.4-.7 2.1-1.1 .8-.3 .7-.9 .5-.7 1.3-.8 .4-.8-.6-1.4-1.8-1.7-.8-.7-.7-.9-.4-.9-.8-1 .5-1.7 .4-1.9 .4-1.8 .4-.9 .5-.8 1-1.2 1.1-.3 2.1 0 1 0 .7 .4 .9 1 1 .3 2.8 .6 1.2 0 .9 0 1.3 .1 1 .1 1.3-1 .9-.9 1.1-.7 1-1.4 .8-.8 .9-1.1 .5-.9 .1-1.1 .9-.6 .8-.2 1.5 .3 1.9-.4 2.1-.6 .8-.4 1.1-.3 .7-1 1-1.2 .7-.7 1.2-.9 0-1.2 .1-1.4 .5-1.6 .6-.8 .4-.7 .3-.9 .9-.5 .6-.8 1.6 0 1.3-.2 .9-.1 .5-1 .1-1.2 1.1-.8 .7 .4 1 .2 1.1-1.4 1.1-.7 1.8-.9 2.1 0 1.1-.2 .4-.7 1.3-.1 .7 .4 1.1 .4 1.4 0 1-.3 1.2 0 .9-.4 .8-.7-.1-1.3-.1-.8-1.1-1.2-.5-1.2-1.5-1.3-2-1.5-.7-.4-.6-.6-1-.6-.6-1-1-.4-1.6-.4-.7-.6-1.2-1.2-2.5-.2-.8-.2-.8 .2-1.5 .5-1 1.2-.7 1.3-.6 .9-.5 .8-1.5-.5-1.1-.6-.9-.2-1.6-.2-.8 .2-1 .5-1 .1-1.1 0-1.1 .9-.5 1-.7 .4-.7-.5-.9-.6-.8-.8-.6-.7-.6-2.1 .8-.7 1-.9-.1-1.1-.2-1.2 0-1.4 .8-1.4 .3-1.1 .3-1.9 .3-1.2 .3-1.5 .8-2.9 .8-3.3 .4-1.7 1.7 .8 1 .3 1.8 .5 1.7-.1 1.8 .6 .9 .1 2.3-2.4 1.6-2.1 2-1.7 1.6-.5 1.1-.6 .7-.7 .2-1.1-.1-1.4-.5-.8-.8-.1 .2-1.3 0-.9 .3-.9 .5-.9 .2-.9-.1-1 .3-1 .5-1.1 .3-.9-.1-.8 .2-1.1 .7-1.9 .2-2.1 .9-1.6 1.6-1.8 .8-1.6 .2-1.5-.3-1.2-.8-.9-.4-1.1 .1-1.1-.5-.8-1-.3-1.1 0-1.3 .6-.8-.2-.3-.9 .1-.9 .7-.7 1.1-1.7 1.4-2.7 1.5-1.6 2.8-1 2.1-1.2 2.1-1.2 1.5-.8 1.3 .1 1.5-.5 1.3-.6 1.1-.9 1-.3 .9 .1 .9-.2 1.2-.1 2 .7 1.2 .3 1 0 .7 .6 .8 .3 1.2-.1 1.4 .6 .8-1 1.8-.1 1.6 .6 .9 .2 1.1 .2 .2 .8 .8 .3 1.4 .7 .9 .5 .1 1 .4 .8 .9 .1 .8 .9 .7 .4 .5 1 .7 .9 .7 .8 .4 1 .7 1.1 1.4 1.3 .6 .8 .2 1.1 .9 .5 .5 1 .6 .8 .4 1.2 .7 .9 1.4 1.8 1.8 1.4 1.1 1.1 .6 .9 .2 .8 .1 1.1 .6 1.1 2.2 1 0 1.7 .2 1.1 .4 1.1 .6 .7 .8 .3 .8 .8 .9 .3 1.5 .2 1.7-.4 1.9-1 1.2-.4 .8 .5 .5 .8 .9-.1 1.2 .5 .8-.3 1 0 .7-.7 1 .6 1.1 .2 1.1 .6 2.6 1.9 1.5 .5 1.2 0 1.4-.4 .8 .8 0 1.1 .2 .9 1.2 1 .8 .4 .8 .9 .2 .9-.1 1.6 .6 1.2 1.2 .7 .8 .7 .4 .9 .8 .6 .9-.3 1.2-.9 1.1-.2 .8 .2 1.7-.5 2.4-1.3 1.6-.7 .8-.1 .4-.8 0-1.5 .2-.8 1.1-.8 .7-1.3 .7-.7 1.1-.4 1.2-.4 .6-.6 .4-1.1 .9-1.1 2.1-1.9 .9-.4 .9-.2 .9 .1 1 .4 .5 1.1-.2 .9 0 .8 1.3 1.4 .6 .6 .8 .8 0 1.2-.3 1.3-.4 1.1-.7 .4-.6 1-.4 1.1 .7 1.1 .1 1.5 0 1.1 .2 1.1 .5 1.9 0 1.3-.2 1.5 .4 .7 .4 1 .2 1-.5 1 .2 1.4 0 1.4-.5 .9-.1 1.1 .1 1.2 .4 1.1-.8 .9-.6 1 .1 2.1 .3 1.2 .5 .9-.5 .9-.4 .7-.9-.1-.9 0-1.5 0-1.5 .1-1.6 0-.9 0-1.3-.1-.7-.5-.5 1.3-.5 1.4-.5 1.7-1.4 1.4-1.3 .7-.5 1 .5 1 .8 .9 1.2 1.9 2.5 4.1-.1 .8 .8 3.4 .5 1.5 .5 .8 .7 .5 .2 1.1 0 .9 .2 1.4-.3 1 .2 1.3-.3 1-1 .5-1.1 .7-1 .6-.6 .6-.3 1.1 .9 0 .9 1-1.1 .2-.9-.3-.7-.5-1-1.9-1-.3-.7-.5-.8 .3-.9 .4 .1 .8-.1 1.5 .4 1.9 .2 1.5-.6 .6-.7 .9-.9-.3-.8 .5-.5 1.3 .2 1.1-.7 1.1-.7 1.1-.9 .7-1.6 .6-1.6 .6-1 .1-1.2 .5-.8 .5 .2 1 .6 .6 .6 .7 .6 .6 .8 .3 .6 1-.4 1.7-.5 .7-1.1-.5-.8 .1-1.8 .7-.9 .1-1.4 0-1.3 0-.8 0-.6-.7-.8-.7-.6-.6-1-.2-.7 1-.7 .5-.6 .8-.1 1.7 .1 1.2-.6 1-.4 1.3-.4 1.1-.7 .9-.3 1.3-.5 1-.9 .4-.7 .4-.7 .5-.2 .8-.7 .6-.8 1.2-.8 .4-1 .8-.8 .8-.4 1-.9 .3-.8 1.1-.3 .8-1.6 2-.6 1.1 .1 1.2-.6 1-1.1 1.3-2.9 .9-1.1-.5-.3 1.2-.8 .4-1.1 .3-.9 1.1-1.6 .5-.5 .7-1 .5-3.7 3.5-.7 1.3-.7 1.5-.5 .8-.9 .9-.9 .7-1.2 .1 .2 1.2-1.2 1-1.6 .6-.6 .6-1.1-.4-.4-1.1 .7-.5 3.8-2.6-.7-1.2 .9-1.7-2.2 .1-1.4 .3-.6-.8-.5-1 1-1.1 .9-.3-.6-1.3 .2-1.1 2.1-1.7 .4-1.2 .7-1.1 1.3-2.9 .3-1.7-1-1-.5-.9-2.8-1.3-.5-1.4-.3 1.2-1.3 .6-3.7 .1-.7 .8-.5 1.2-.5 .8-.6 .6-.4 .8-1.7 4.5-.9 .5-4 3.2-2 1.4-1.5 2-.4 1.1-.3 1.2 0 1.8-1.2 2.4-1.1 .8-1.3 .3-1.1 0-1.3 .9-1.4 .8-1.5-1.2-1-.3-1.5 .7-.6 .7-1 3.5-.2 1.9 1.3 2.9 1.2 1.1 2.4 1.1 4.9 .3 1-.6 1.1-.2 1.4 .8 1.1 1.4 .2 1.1 .7 1.1-.7 .9-.1 1.7 .3 1.8 1.7 1.3 1.7 .4 1.4-.1 2.7-.8 1-1.3-.3-1.1 2.2-2.1 1.1-1.7-.4-.7 3.8-2.4 2.9 .8 1.7 1.1 1.6-.1 1.2 .6 1.3 .3 1.5-.2 1.4-.1 .6-1.2 1.1 .7 1.6 .2 1.4-.3 .9-.4 0 1.3 .5 1.5-.6 .6-.4 .9 .8 .7-.4 1.1-.8 1.1-1 0-.5-.8-1.4-.2-1.1 .3-2 1.8-2.1 1.6-2.2 1.3-.7 .8-1.6 0-.7 .4 .9 .7 .3 1-1.1 .1-.6 1.4 .4 2-1.4 .9-1 .9-.7-.6 0-.9-1.5 .1-.5 .7 .9 1.4 1 .2-.6 .7-1.3 1.1-.4 1.5-.6 .6-.7 1-.8 .5-.8 1.5-.5 1.4-.8 .8-.3 2.3-1.1 1.3-.2 1.9 .5 1.1 1.4-.2 .8 .3 1.7 1.2 1.8 .7 1.9 .2 2.4 1.1 .7 .4 .7 1.1 1.6 3.3 1 1.6 .2 .8 1.3 1.5 1.6 2.7 1.7 2.3 .6 1.9-.3 1 .2 1.1 1.5 .9 3.1 .7 1.1 .7 .4 1.9 1 .8 1.9 .5 .8 .5 1 .9 .3 .9 .4 1.3-1 .2-.8 0-3.4-1.1-.8 .1-1.1 .5-1.7 0-2.1-1.5-1.3-.4-1.4 0-2.9 2.1-.8 0-.6 .6 1.6 .1 1.4-.8 1.3-1 2.1 0 .5 .7 .5 1.1 1.6 .5 1.1 .1 1.6 .8 1.7 1.4 3.3 1.3 1.5 1.5 .6 1.1 .7 1.6-.9 .7-.9 .2-1.4 .6-.9 .7-.9 1.2-2.7 2.2-.4 1.1-.3 .9-.6 .6-2-.1-1.7 .4-1.8 1.5 1.1 .2 1.3-.8 1.6 1.7 2.6-.8 2.2-2.1 1-.2 .8 .1 1 .5 2.9 2.3 1.3 .1 1.4 .4 1.4 0-1.6 1.4-1.8 2.6-.9 .7-.6 .8 1.8-.7 1.1-1.3 1.1-.2 .5 1.3 .2 4.1-1.4-.8-.8-.2-1.7 .5-.7 1.4 .8 0 1.6 .9-.1 1.2-1 0 1.3 .7-.1 1-1 .8-.3 .9 .8 1.2 1 1.6 .2 .9-1.1-.2-1.3 1.3-.8 .3-.8-1.3-1.1 .8-.4 1.6-.5 1.5-1.4 .6 .3 .8-1.1 2.4 0 1.3-.7 .8 .6 1-.1 .8-.5 1.2-.6 .8-.7 1.3-.9 .9-1.1 2.6-.2 1.3 0 1.2-1 1.2-.9-.2-.2-.8-.8-1.2-.9 1-1.4-.5 .6 1.2 1.1 .6 .7 .6 .6 1 .6 .9-.7 .9-.9 .9-1.1 1.4-1 1-.9 .2-1.5-.4-1 0 1.5 1.5 .8 .1 .8-.2 .8-.7 1.2-.2 .4 1-.2 1.1-.4 1.5 0 1.3 1.1 1.6-.2 .8-1-.3-.9-.5-.8 .3-.8-.1-.8 .3 0 1.1 .8 .5 .6 .7-2.7 .5-1 1.3 .6 1.3-.3 1-.9 .3-1.1 .9 0 .8-.2 1.9-.9 .5-1.6 0-1.1 .6-1.1-.5-1.1 .1-.7 .9 .1 .9-.8 .2-.9 .1 .4 .9 1.6-.1 .5 1.5-1.4 1.8-.6 1.2-1 .1-.6 .9-.3 1.3-1.7 .1 0 .8-.2 1.8-.8-.1-.2-.8-1 .9-.8 .7-1.2-.2-1.3-.1-.3 2.3-1 .9-1.3 .5 .8 .8-1.1 .8-.4 2.5-.5 .8-1.3 .2-1-.4-.4 .8-1.5 .6-2.1 1.2-1-.1-1.2-.2-.9 .4-.5 1.3-1.2 .1-1.1-.5-1-.4-1.1 .6-.7 .9-1 .4-.6 .8-1.1 0-.5-1.2-1.2 .6-.4 .9 .2 1-1.5-.4-.9 0-.7 .6-.8-.2-1 .3-.8 .5-.9-.1-1.2-.7-.9-1.4-1-.7-.8-1.8-.2-1.2-.8-.2-.7 .6 .1 1.3-1.2 .4 1.2 1.3 .6 1.1 .8 1 .2 2.2 .3 1.1-.2 .9-.7 .4-1.2 .5-1 .9-1.2 .3-.7-1.5-.8 1.1-.1 2.1-.8 .7-1.1-.6-.8 .6-.7 .5-.7 1-1-.4-.9-.6 .1-.9-.8-.2 .5 2-.9 .8-1.2-.2-.8-.4-1-.3-.9 0-.1 .8-.6 .7-1 .1-.6 .8-1.1 1.1-2.2 .5-.8 .6-1.1 0-.8 .2-.9-.3-.6 1-1.2 .5-1.2 .2-1.2 1.3-.9 .7-1.1 0-.4-1.1-.3 .9-.2 .9-1.9 1.6-.3 1.1 .3 .9 2 .2 .1 .9-.6 1 2.3 1.6-.3 1-.3 .8-1.1 .8-2.4 .5-2-.2-.6-.8 1-.5-.4-.8-1-.3-.8-1.2 .2-1-.5-.8-.9-1 .1-2-.3-.9 .8-1.2 .1-1.2 1.5-.5 .1-1.2-1.1 0-.8-.8-.8 .4-1-1.6-.8-.2 .3 1.8-1.1 .7-1 .4-1.3 .1-.8 .3-.6-.7 0-1.2-.8-.3-1.1 .1-.8-.1-.8 .1-1.1-1-.9-1 0-1-1.3 .1 .1 .8 .2 1 .3 .8-.8 .7-.7-.8-.8 .7-.6 .8-1.1 0-.8 .4zm104.8-43.9l-.9 .7-.1-1.1 .8 .2zm24.7-85.4l-.8 .4-2.6-.5-1.9-.7-1.3-1.1 1-.6 1.2 .2 .4 .7 .9 .4 2.4 .6zm7.1 16.5l-1.4-.2-1.3 .1-.7-1.3 1.3-.3 1.8 .5zm-.6 3.4l-.9-.3 .8 .1zm-15.9 52l-.7 .7-.6-.9-.2-1.1 .8-.8 .7 .6-.2 1zm-94 60.7l 1.4 0-.1 1.3-.9-.4-.9 .2-.8-.3zm103.9-92.9l-.8 .4-.5-.8 .6-.9 .6 .6zm-71.6 70.7l-.9-.2-.7-.7 1.3 .4zm-7 14.4l-.7-.7 .3-.8 .8-.4-.4 .8zm-1.6-.3l-1 .3 1-1.1zm-17.6 20.1l .9 1.2 .4 1.3 .2 1.2-1.1 .9-.9 .4-1.8 3.1-.4 1-.4 .9-.4 1.8-.3 1.9-.8 1.3-1.2 .4-1.4 1.2-1.1 .8-.3 1-2.2 .4-.6 .6-.6 1-1.2 .5-.8 .1-1.3-.6-2.4-.4-1.7-.4-1.2-.5-2.5-1.2-.4-2.4-.4-1.3-.1-4.5 .5-.8 1-1 1.2-.8 1.7-1.6 1.2-.7 1-1.1-1.1 0 .5-.9 .9-.7 1.2 .1 1-.2 .7-.8 .8-.2 2.7 .1 1.9-.5 .9-.7 1.9 0 .6 .7 0-1 2.1 .8-.1-1.1 .7-.7 1.1 .8 .7 .4z",C2="M328 470l .1-2.7-.5-1.8 1.2-1.6 .7-1.6-1-1.5-2.6-1.8-1.2-1.3-.8-1.3 2.1-1.4-.1-1.7-1.5-.7-1.7-1.5-1.6-.8-.9-1.8-1.7 .7-1.2-1.6-.7-2.4-.4-1.5-1.9-2.1-3.7-3-1.1-1.2-1.4-1.3-1.7-2.1-.5-1.7-1.5-1.9-2-.9-1.2-1.1-.9-1.2 .6-1.9-1.6-1.3-3.1-.8-2.2-1.4-4.5-2.9-2.1-.8 1.3-1.8 .2-1.6 .8-1.3 4.6 .7 2.1-1.6 .8-1.7 1.2-1.3-.5-1.7-2-.4-.9-1.9-2.5-.5 1-1.2 1.1-1.4-1.4-.9-1.2-1-1.6-1.1-1.6-.3-1.8 1-1.8 1.6-1.7-.2-3.7-1.2-3.5-4.1-.2-1.5 .4-1.9 .6-1.4-1.2-1.2-1.6 .8-.9-2.2-1.3-1.2-2-2.5-1.3-1.2 0-1.5 1.4-1.5 1-1.8 2.1 .1 2.4 1.3 1.1 1.4 1.5-.4 1.3-1.5 1.2-1.5 1.8 1.9 1-1.5 3.7 2.2 1-1.5 1.4-1.5 1.6 1 2.4-1.1 1.8-.2 1.3-2.2 1-1.7 2.9-1.4 1.7-.3 1.5 1.4 2.2 1.6 1.6 1.2 1.6-.6 1.6 0 1.1 1.1 2.1-.3 1.9 .1 1.6 1.1-.7 1.6-1.3 .8-.4 2 1.1 1.2 .3 1.7 0 1.8 2.3 .2 1.4 .6 1.9 2 1.9 1.1 3.1-.2 1.7-.4 1.2 .9-2.1 1.9-1.9 .8-1.6 1.7-.2 1.6-2 1.3-1.5-.5-1.5 .5-1.7-.5 .2 2.2-1.9 3.2 .2 1.6-1.8 2.1-2.5 2.5-2 .7-1.7 4-.3 2.3-.7 2.9-1 1.8 1.2 2.1 .9 1.5 .9 1.6 2 2 1.9 1.1 1.9 1.8 1 1.2-.1 2.5 2.9 3.9 2.1 1.6 2.2 1.8 .8 1.8 1.9 1.1 2.2 1.6 2 1.6 1.3 1.9 1.7-.3 2 1.9 1.3 1.4 1.4 1.7 2.1 3.2 1.1 1.1 1.7 1.1 1 2.1 .5 2 1 2.2 .8 2.8zm-1-74.8l-1.6 1.4-.1-1.6zm-6 5.5l-1.3-.8 1.6 0zM-30 72l 2 1.2 2.3 .4 1.9-.2 1.2 1.2 .4 2.2 .8 2 .6 2.4 .1 1.9 0 2.5 1.9-.2-.4 2.3-.9 1.6-.7 1.4-1 1.6-1.1 2.4 .9 1.6 2.2 1.1-.9 2.9-.3 1.5-.7 3.1-.3 2 2.4 1.4 1.5 .5 2.4 .8 1.6 .6 1.6 .6 .3 1.8-.9 2.2 .2 1.8 1.5 2 1.6 .1 .5-1.9 1.3-1.2 2.2-1.1 2.1-.9 1.6-1.4 1.9-.1 2.1-.9 2.1-.1 1.5 0 2.9-1.3 2-.9 1.5 .8 1.2-.9 2.1-.2 1.5 .5-1.5 1.6-1.6 0-1.5 1-1.6 .3-1.3 .9-2.7 .8 1.2 2 1.9 .6 .2 2.6 1.2 1.3 1.8 1.4 1.4 .6 1-2.3 1.5 .3 .6-1.5 .9 1.3 .3 1.5 .3 1.7 1.5 .7-.4 1.7 1.5 .3 1.4 2.5 1.6 .8 2.3 1.3-3.6 .9-1.8 .9-1.4-1.1-.7 1.6-1.5-.9-1.9 .7-1.3 .8-2 .4-1.1-1.1-.9-1.2-2.3-.8-1.7-.2-2.1-.4-.4-1.7-1.1-1.1 2.2-1.4 1.6-.7 0-1.6 .1-1.5-.6-1.6-1.4 .8-1.9 .5-3.4 .4-1.8-1.8-1.7-.1-.9 1.3-.8 3-.8 1.3-2.4-1.3-2.6-.5 2 1.4-1.5 .7 .1 1.6-1.7 .1-1.8 2-1.4 .7-1.6-.9-2.5-1.6-1.4-.9-1.6 .1-1.4 .6-1.6 2.2 1.7 1.9-.1 1.7 1.5 1 1.7 1-1.7 2.9-.6 2.3 .6 2.5 .3 1.7-1.1 1.3-1.4 .8-2.2 1.7-1.9 1.2-.9 1.2zm37.6 63.2l-1.6-.6 .3-1.7 2.1 .6-.7 1.6zM226 470l-1.2-1.8-.9-1.3-.4-1.9-.2-1.9 1.2-1.4 1.9-.8 1.2-2.3 .1-2.3 .3-1.9 2.8-2.6 .8-1.3-2.2-.2-1-2.4-.7-1.4-.5-2.9-2.3-2.9-2.1-2.7-1.4-1.9-1.4-1.7-.9-1.4 .4-1.5-.8-2.7-.6-1.5-1.6-.8-.7-1.5 1.5 0 1.7-.6 .6-4.2 1.2-2.1-.1-1.6 .4-2.2 1.1-1.4 1.1-1.7 2.4 .8 1.5 .1 4.2-.8 1.7 .1 1.2-3 1.3-.8 1.6 .4 1.8-.3 .5-1.6 1.6-.6 1.5-.2 1.3-.9 2.5 1.3 1.5-.6 1.8 1.6 1.1 1.2-.3 1.5-1.3 2.7 1.2 2.3 2.5 .5 1.8-.9 2.7 .3 .4 2.9 .9 2.7-.7 3.3-.7 2-1.1 1.5 .8 2.2 0 1.6-1.6 3.9-1.1 2.4 1.5 .8 2.8-1.2 1.3-1 1.6-1.1 1.5-.8 .9-1.6 1.9-.5 1.8-1.5 1.4 .7 1.3 1.2 2.2 .9 .7 1.5 2.1-1.2 2-.5 1.1-1.7 1.2-1.3 1-1.7 2.2-.1 1.5 .4 1.8 .7 1.7 0 1.2 1.1 1.6 2.6 1.4 1.9 1.2 1.3 1.2 1 2.2 1.7 .9 1.8-.6 2.5-.2 2.1 .1 2.7 .8 2 1.5 1.4 1.1 2 3.2 1.4 .5 1.6 1 1.2 1.8 .9-.1 2.4-1.1 1.4-.2 2.7 .6 2.1-.4 3.1zM-30 151.3l .9-1.2 1.9-1.2 2.2-1.7 1.4-.8 1.1-1.3-.3-1.7-.6-2.5 .6-2.3 1.7-2-1-1.8-1.6-.5-.2-1.7-1.8-1.8 1.4-2.9 1.4-.6 1.6-.1 1.4 .9 1.2 .9 1.7 1 1.7 .4 1.6-1.6 1.4-.7 1.2-1 1.2-.9-1.9-1.5 2.9-.1 2 1.3 1.2-1.3 .2-2.9 1.5-1.4 1.7 .1 .7 1.4 3.3 .1 2.8-.4 1.1-1.3 1.2 1.9-.1 1.5 .1 1.6-1.7 .7-1.8 .7 .7 1.8 .1 1.5 2.4 .6-1.7 .7-1.4 1.1-1.2-1.1-1.2-1.1-1.3-1.4-2.5-.8-2.1-.1-1 1.5-1.3-.8-1.1 1.4-.4 1.9-.5 1.6 2.6 .4 2.8 1.3 1.5 .5 2.1 .6 1.7 .8 .3 2 2.2 .9 1.3-.8 2 0 1.4 .7 .9 1.7-.2 1.7 2.4 .3 .9 1.4 2-.2 1.8 .2 2.5 1 1.9 .7 2 0 2.2 .2-.2 1.9-.2 2.3 .5 1.5-1.2 1-.2 2.2 .4 1.8 1.8 .1 2 0 1.7 1.3 1.6 1.6-.6 2.7-.4 1.9 .2 2.3-.1 1.8-1 1.8 1.2 2.2-1.3 1.6-1.5-.4-1.1-1.7-1.8-.6-1.5-.7-1.9 .5-3.1 .1 .4-1.7-1.7-1.8-2.6 0-3.1 .6-1.5 .7-1.4 1.3-2.7-.4-2 .3-2.3 .9-1.5 .4-1.6-1.1 .1-3.5 .8-2.9 .9-1.7 .8-1.8 1.1-2 .6-1.5-1.5-.2 .6-3.1-.1-1.7-1.2-1.8-1.3-1-2.6 .5-1.4 1.3-1.3 1-2 .9-.6 2-1.3 1.8-1.7-.5-1.2-1-1.6-.4-2.2 .5-.7 2.2-1.2 1.3-1.4-.7-.6-1.6-.9-1.2-1.8 .1-1.8 .4-1.5 0-1.6 .9-1.8 .1zm33.3-16.9l-1.5-.6 1.5 .4zM467.6 364.4l-.8 2.9 .2 2.7-.1 2.5-1.8-.9-1.3-3-1.5-1.3-1.9-.9-1.1-1.8-1.2-2.7-.9-1.3 .1-2.4-.3-2.6 .1-2.1 3.6-9.5 1-2.1 1.2-2.2 1.1-2.7 3.1-2 1.3-1.6 1.9 .8 1.8 .5 1 1.4-.8 1.9 .4 2-.4 4.2-.7 1.9-.1 3.2-.3 2.3-.1 2.8-.4 3-.7 2.5-1.1 2.4zM488.5 181.8l-.1-1.6 1.2-2.6 .8-1.8 1.2-1 3.1-.9 1.7-.6 1.5-.2 1.6-.8 .9-2.5 3.9 3 2.9 2.7 2.4 1.9 3.7 3.8 1.3 2.2 .5 1.5 1 1.9 .6 3.1 0 1.8 .6 2 .9 1.4 1.2 3.5 0 2.2-.2 2.1-.6 2-1.8 1.5-1.7 .5-2.5 .6-.1 2.1-1.5 .6-1.6 .2-2.1 .2-1.8 .9 1.1 1.4-.7 1.4-1.4-1.5-.9 1.4 1.1 1.1-.5 1.7-2-.1 .5-1.5-2 1.2-.7 2.2-1.5-.5-1 1.5-1.4-.7-1.6-.8-.6-1.4 2.1-.2 .2-1.6-1.5 .4-1.5-2.3-.1-2 .2-2.9 1.1-1.6-.5-1.6 .9-2.1-.9-1.5-1.8-1.4-.4-1.9-.4-1.6-1.1-2.3-2.2 .7-.7-2.1 1-1.2 1.8-1.2 2 .3 1.1 1.2 .6-1.5-2.1-1.4-.5-2.2-1.1-1.1-.8-1.5-1.3-1.6zm27 28.6l-2 .3 .7-2.5zm-6 1.5l-1.3 1.2-1-1.4 1.8-.5zm-15.3 9.1l-.5-1.8 1.5 .1zm-6.6-38.4l .3 1.5-1.7-1.6zm10.4 51.1l-1.5-.3 1-2.3 3-1.8 2-.1 .2 2-1.3 1.1zM.4-30l-1.8 .9-1.5 .3-1.6-.5-1.7 .3-1.8 .3 .9 1.8 0 1.8 .7 1.6 1.5 2 1.7 2.3 .5 1.8-1.4 1.8-1.2 1.3-1.2 1.1-1.5 .3-2.2-.2-2.1-.7-1.2-.9-.8-1.7-.7-1.4-1.6 1.1-1.8 1-1.6-.2 .3-1.6-1.5-1.3-1.4-1.4-.2-2.6-.5-3.1-1.8-1.1-1.8-.8-1.4 .8-1.5-.4-.2-2.6zm487.8 0l-1.1 1.1-.8 2.4 1 2.3 4.3 .1 2.2-1.3 2-.8 1.8-.1 .7 2.3 1.2 3.2 .4 1.5 .9 1.2 1.6-1.2 .5-2.5-1.5-.7 .9-2.3 1.7-.8-.2 1.8 1.6 1.6 .7 3.1-.8 1.3 2.9-.4 2.3-3.1-.2-2.3 1.6 .5-.2 1.9-.2 2 1.3-1.2 0-2.2-1.2-3.3-1-1.8 2.3-1 2.3-1.3 4.9 0 2.4 2 3.2 1.3 2.4 .1 2.2 1 1.9 1-.3 2.5-2.2 0 2.3 1.4 2.5 2.1 .4 2.6 2.1 1.1 1.5 2.1 .7 1.4-.4 2.8-.7 1.7 .6 2.4 0 2.4 .9 1.9 .4 3.1 1.1 2.8 2.6 4.1 .7 2.6 1.1 1.4 1 1.7 .8 3.1 .4 2 .7 1.8 .4 2.7 1 2.8-.1 2.6-.9 2.3-.5 2.9-.6 1.4-.1 3.3 .1 3.2-1.3 4.7 .2 2.1 0 1.9 .6 2.3-.3 3.8-.8 4.5-1.1 4.1-.9 3.5-1.5 3.4-.6 2.7-.3 2.1-.9 2.3 0 2.2-1.5 2.1-.8 5.3 .2 1.7-1.1 2.2-.2 2.1-1.3 1.7-1.1 2.1-3.1 4.2-.7 1.5-1.9 2.1-2.7 1.8-1.9 1.1-1.8-.2-1.5-.5-1.9 .2-1.3 .8-1.1-4-1.9 2.1-.8-1.7-1.5 .8-1.3 3.6-.3 2.2-.7 1.7-1.5 1.2-2.2 .3 1.1 1.5-.1 2.4-1.9-1.2-.4-1.7-1.5-.4 .9-1.7 1.6-1 1.5-.8 .1-1.9 .1-2.8-.2-2-1.2-1.3-.5-1.5-.8-3.4-2.4-4.9-.8-1.3-1.2-1.5-.3-1.6 1.4-.8 1.4-1.3 .6-1.4 .1-1.5 .7-1.5 1.6 .2 1.6 0 1.6 0 1.5-.1 1.5 0 1.8 .1 .9-1.6-.8-2.1-.1-2.1 .9-1.3 .1-1.7-.2-2 .7-1.9-.4-1.5 .7-1.6-.6-2-.2-2.2-.5-2.9-.2-2.5-.1-1.5-.5-1.8 .8-1.4 1.1-1.5 .2-2.1-1.3-1.8-1.3-1.4 .2-1.7-1.5-1.5-1.8 .1-3 2.3-1.3 2.2-1.8 1-1.8 1.1-1.3 2-.7 2.4-1.2 .9-1.6 .7-2.4 1.3-1.7 .5-1.9 0-1.2 .9-1.7-.3-1.2-1.6-1.8-1.9 .1-1.6-.7-1.4-1.9-1.6-.6-2.2-2.2-.4-2.7-.5-2.6-1.9-1.7-.6-1.5-.8-1.7 .7-2-.2-1.4-.7-2-.1-1.9 1-1.7 .4-1.5-.2-1.7-1.1-1.4-1-.6-2.2 0-1.7-1.6-.6-.9-1.3-.6-2.1-1.7-2-1.8-1.4-1.1-1.1-1-1.6-.7-1.6-.8-1.4-1.1-1.6-2-2.1-1.1-2.1-1-1.6-1.6-1.5-1.7-1-.4-1.6-1.7-1.4-1.5-.3-1-1.2-2.8-.6-1.8 .1-2.2 .4-2-.2-1.3-.9-1.6 0-2-.7-1.7 .2-2.3 .3-2.4 1.5-1.5 .5-2.8 .7-2.1 1.2-2.1 1.2-2.8 1-1.5 1.6-1.4 2.7-1.1 1.7-.8 1.6 1.1 1.1 2.4-.6 1.5 1.1 .3 2.2 1.1 2.1-.2 1.5-.8 1.6-1.6 1.8-.9 1.6-.2 2.1-.7 1.9-.1 1.9-.8 2-.2 2-.7 1.8-.3 1.8 .6 1.4 .6 2.2-.9 1.8-2.7 1.1-2 1.7-1.6 2.1-1.9 2.3-3.1-.6-1.7 .1-1.8-.5-2.7-1.1-2.7-1.3-1.6-.2-1.4 .9-1.4 1-2.2 .1-2.7-1.5-1.8-1.2-1.6-.5-2.1 .2-2.2 .9-1.2 1.3-2.1 1.3-1.7 1.7-1.4 2.3-1.2 1.5-1.5 .9-1.5-.2-2.9 1.6-1.8 .4-1.9 .5-1.8 .4-3.6 2.4-2.2 0-1.6-.2-2.4 .3-1.9-.3-1.7-.2-2.2-.6-2.4 .1-2.2 .3-1.7-.7-1.5-1.4-1.4-.7-.8-1.6 0-2.1-2.4-.6-2.1 .1-1.5-.5-1.6-1.8-1.8-1.2-2.5 0-2.1-.1-1.5-.8-2.5-.3-2-.2-1.2 .9-3 .6-1.6 .4-1.5 1-1.4 .7-1.6-.1-1.7 .3-1.5-.5-1.4-.9-2.7-.8-2.3-1.5-1.5-.9-.2-2-.6-2.1-.2-1.7-.3-1.8-.2-1.6-2.1-.8-1.8-.6-1.9-.1-1.6-.9-2.6-1.3-1.7-.8-1.7-.1-2.2-.4-1.3-1.4-2.2-.6-1.6-1-1.5-1.2-1.2 1.6-1.3 1.7-2.1 .8-.9 1.5-1.5 1.4-1 1.9-.8 2.5 .5 1.9 .4 2.1 1 1.6 .8 1.7-.7 2.2-.8 1.7-1.3 .8-1.6 .5-1.5 1.1-1.4 1-1.6-.3-1-1.5-2-.4-1.5-.2-1.5 .1-1.4-1.1-1.5-.2-2.5 .3-1.8-.2-1.6 0-1.2-1.4-1.5-.1-1.5-1.2-.9-2-.2-2.4-1.4-.9-2-.2-2.1-.5-1.7-.4-1.8-.6-.3-1.5-1.6 .6-1.7-.8-.8-1.3-1.4 1.7-1.7-.2-1.9 .1-1.5 1-1.5 .9-2.1 .2-1.8 .9-1.5 1-2.2 .3-2 .4-1.2 1.2-1.7 .2-1.1 1.2-.6 1.4-1.5 .7-1.5 0-1.7 1.1-1.9 0-1.4-.6-1.6-.2-1.7 .8-1.1 1.7-1.7 .3-1.8 .1-2 .1-.3-1.5-1.6-1.2-.9-2.4-1.1-1.2 1-1.3-2.4 .2-1.5 .8-1.6 .2-3.6-2-1.5-.2-.7-1.9-.6-1.8 .3-1.9-2.3-2.2-1.4-.7-.9-2.5-.2-2-.6-2.2-1.3-1.6-2.2-1.8-1.9 0-2.5 .2-1.4 1.1-2.1-.2-1.7 0-2.2-1.2-2.1-.3 .2-1.5-1.9-1.4 .8-2.2-1.1-1.4-1.2-.9-1.6 .5-1.2 1.1-.5 1.6-1.6 0-1.3 .9-1-2-.3-2.6-.3-2.7-1-6.1-.4-2.3-.7-3.9-.6-3.5-.7-3.8-.4-2.1-.5-2.3-.5-1.5-1.1-1.7-1.5-2.6-1.4-2.3-1-1.8-.3-2.1 1.6 .1 1.6-1.6-1.5-.8-1.9-.2-3 .8-1.6 .1-1.5-.2-2.2 1.6-1.7 .3-2.2 0-2 .6-.9 1.5-.9-1.3-2-1.2-1.5 0-1.6 .7-.6-1.8 1.7-2 2.3-.6 .5-1.5-2.2 .4-1.6-.8-.7-1.8-1.6-1-.9 1.4-.6-1.8 0-1.9-1.5-.1-2.6-.3-2.2-.7-1.2-1.1 1.1-1.5 .9-1.8 .7-1.9 .3-2.9 .5-2zm55.2 0l 1.5 1.9 1.6 2.7 .8 1.8 .3 2.3 1.5 2.7 1 1.4 1.8 1.7 1.1 1.6 1.5 .7 1.1 1.7 6.2 7.3 1.8 2.1 3.7 3.2 1.9 2.1 .8 4.6-3.4 1.8-1.3 1.9 .7 3.3 1.7 8.1 .4 2.1 .9 2.1 .8 1.5 .2 9.2-1.1-2.3-2-3-.5-1.8-.2-2.5-2.2-4-1.7-1.7-1.8-1.4-1.2-3.6-1.3-3.8-.4-1.5-.5-1.5-3.5-6.8-2.2-2.8-1.3-2.8-.6-2.7-1.3-2.3-1.8-1.8-2.5-1.4-1.5-.6-1.5-1.9-1.9-3.5-.5-2.1-1.3-3.9-1.3-2.6-2-2.9 .1-1.6 2.4-.6zM513.2 470l .4-2.1-1.6 .4-1.9 .3-2.7-.9-1.4-1.8-1.2-1.4-3.8-2.1-1.4-1.4-2.3-1.5-1 1.2 .4 1.8 1.3 1.4 1.1 2.8-1.9 .2-1.5-2.4-2.4-1.3-1.6-1.3-3.5-1.2-1.5 .5-1.5 1.1-.4 1.6-2.6 1.2-2.3-.9-2-1.2-2.2 1.3-.4-2.1-.3-2.1 3.1-4 0-1.8-1.7-1-1.9-.3-.4 2.5 0 1.8-1.9-.3-1.5-1.9-.9-1.3-1.5-.3-.8-2.8-1.1-2.4-1.4-5.5-1-1.2-.8-3.3 1.8-.1 2.3 1.6 1.6-.1 1.2-1.4-1-2.6-.6-2.7 .8-3.7-.1-1.5-.3-2-.1-1.9-1-2.2 .9-6.1 .6-2.5 0-1.6 2.2-1.5 2.5-.5 2.2 .2 3.9 1.5 2.9 .4 2-.7 .9-2 1.8 .7 .2 1.9-1 2.1 .2 3.5 .5 2 .9 1.5 1.4 .7 .8 1.8 1.1 1.2-.4 2.8-1.6 4.7-.7 3-1.7 .6-1.9 1.3-1.9 2 .1 1.7 .1 1.8-.8 1.4-.7 1.7 .5 1.7 1.4 2.3 1.6 2.1-.1 2.4 1.8 3.7 1.4 1.7 2.6 .9 1.5-.1 .6-1.4-.6-1.4 1.5-1.3 2.6-1.1 1.5 .2 2.1 .7 1.8 2.3 .1 1.9 1.9 .1 .6-2.3 3.7-.2 2.1 .3-2.2 1.9 .3 2 1.2 .9 1.5 1.6-.2 1.8 1.9-.2 1.8 .5 .7 2.6zm11.5 0l 2.7-.9 1.8 .9zm-50.2 0l-1.6-.8 1.3-1.4 2.1-.1 2.9-.5 1.9 .7 2.3 .1 2 1.8zm15.7-5.1l 2.4 .5-.5 2.3-2 .2-.8-1.5 .4-1.7zm15 5.1l-1.6-1.2-1.2-1 3 1.7zm11.9-11l-1.8 1.5-1.5-.6 .5-2.2-.2-2.1 .9-1.3 1.1 1.2 1.3 2.1zm-27.5-10.7l .2 2.8-.8 1.3-.3-1.6-1.4-1.6 1.6-1.3zM-30 205.9l 2.3-.3 1.8-.4 .3-2-.2-2.1-1.2-3.9 1.6-1.3 2 1.6 1.3 .9 2.1 .7 1.8 .3 2-.1 .9-1.6 .7-1.9-.6-1.6 1.2-1 2-1.5 1.6-1 1.9-1.1 1.4-1.1-.1-1.9 .8-1.3 0-1.7 .1-1.5-.1-2.1-1.1-1.8 1.4-1.6 1.8-.9 1.8-1.1 1.9 0 2.9-.8 1.7-.6 1.6 .1 1.9-.1 3.2 .8 3.6 .9 2.8 .8 1.3 .9 2.6 .3 2.4-.3 1.6-.1 1.9 1.3 1.8 .5 2.2 1.6 .1 2.1 2.1 .7 1.2 1.4 .4 1.7-.1 1.7-.7 2.3-.9 1.2 1.1 1.2 .2 1.9 2.1 .5 1.6-.1 .2 2 1.1 2.2 .2 1.7 .3 2.4 .2 1.7-1.9 1.5-1.6 .6-1.7 .9-4-.3-2.2-.1-2.3 .7-2.2-1.1-1.5-1.2-2.6-1.4-1.3-.8-1.6-1-2.4-1.3-2.5 .2-2 1.2-1.3 1.4 .9 1.4-.4 1.7 1.1 2 .5 1.6-2.2 .5-.5 1.8 .8 1.3-.6 1.8-1.6 1.2 .7 2.2 1.1 1.3 0 1.7 1.1 1.5 1.5 .6-.6 1.6 .8 2.1 1.8 .5 2 1.7 .3 2-2 .7-4.1 .7-2.1 .9-.7 3.4-1.2 2.8-.4 1.5-.8 1.8-1.8 .3-1.5 1-2.7 2.2-1.4 1-.2 2.1-1.5 1.1-1.6 .2-2 .1-2 1.8-1.1 1.7-1.9 2.3-2.6 2.5-3.6 1.2-3.1 .8-1.6 1.7-1 1.4-2.9 2.1-1 1.2zM500.9 168.4l-.7 2.7-1.2 1.6-2.2 .6-1.7 .4-2.5 .7-1.7 .8-.9 1.5-1 2.6-.4 1.9-2.7 .1-1.3 .9-2.4 .1-1.8-.9-1.1 2.3-1 1.2-1.4-1-2 0 .4-1.9-1.8-.1-1.9 .2 .5-1.6 .1-3 2.4-2.8 1.6-.5-1.9-.3-1.5-1.2 1-5.2-.7-1.5-2.1-1.3-2.9-.7-1.3 1.1-1.6-1.5-1.5-.6-.6-1.4 .4-2.3 1.6-2 1.1-1.9 1.3-1.3 1.8-1.6 1.6-1.6 .9-1.4 1.4-.9 1.4-1.4 1-2.2 .8-2.4 .5-2.2 .1-1.7 .9-1.3 1.6-.9 1.4 1.1 1.9 1 2.1-.2 1.5 .1 1.8-.7 1.9 .4 .8-1.7-.5-1.7-1.4-.9-1.2-1.3 .6-1.5 2.2-.6 1.6-.6 1.6-.6 1.6-1.8 .6-1.7 .4-1.8 1.7-.2 1.2-1.1-.1-1.9-.4-1.9 .1-1.5 1.2-1.2 1.9 .3 .6 1.6 1.3 1 1.7 .6 1.1 1.1 .7 1.5-1.6 .2-.8 1.3-.7 1.6-1 1.6-.4 2.4-.8 2.8 1.3 2.1 .5 3.1 .9 2-2.6 3.3-1.1 3.1-1.2 1.1-1.6 1.8-.4 1.6-1.4 1.7-2.2 1.3-1.6 2.1-2.1 1.9 .4 2.5 .4 2.2-.9 1.2 1.3 1 1.8 .2 3 1.9 1.6 .5 2.1 1.1zM127.8 308.8l .2 1.5-1.1 1.9-.7 1.7-.8 3.1 1 2.5 .2 2.4-.7 1.5-.8 1.7-2.1-.4-2.2 .1-2.2-.6-2.5-.1-1.1-1.9-2.9 .7-2.1-1-1.3-.9-1.6-.8-2.3-1-1.6 .3-1.3-1.5-1.2-1.7-2.9 .6-1.2-1.4-2-1.3-2.3-1.8 0-1.9-1.5-2-2.3-1.4-1.2-.9-2.1 .2-1.5 .2-1.9-1.1-1.6-.2-1.8 .1-1.4-.8-3.1-1.5-.2-1.8-2.3-.5-1.4-1.3-1.5-1.6-1.5-.7-1.8-.6-2.4-2.3-1.4-1.6-.8-1.5-1.6-1.8-2.2-2.1-1.4-1.6-1.7 0-1.6-1.7-1.2-1.5 .5-1.9 1.1-1.2 1.3-2 1.2-2.7 1.2-1.6 1.8-1.6 1.5-.8 1.6-1.1 1.6-.3 1 1.9 1.5-.3 2.1-2.4 2.3-.1 2 .8 1.7 .7 .5 2.1 2.8 3.2 1.3 1.6 1.7 2.1 1.4 1.1 2 1.1 .9 1.6 .8 1.7 .9 1.6 2.1-.1 1.6-.3 1.4 1 .4 2.2 .3 1.5 1.5 1.6 2.1 2.1 1.3 1.4 2.7-.1 .3 1.5-.3 2 2.7 .9 2.7 .5 1.4 1.9 .5 1.8 1.3 .9 .4-1.7 1.3 .9 1.7 1.4 1.7-1.5 1.6 .4 1.1 1.1 1.7 1 1 1.3 1.5 .4 1.7 .3 1.6 .3 2.5-.4 1.6 .3zM165.5 67.5l 1.7-.3 1.1-1.7 1.7-.8 1.6 .2 1.4 .6 1.3-.8 1.4 .7 1.3-1.3 1.7-.1 1.5-.5 .3-2.1 1.8-.3 1.1-1.1 1.7-.3 2.3-.8 1.5-.3 1.7-.9 2.4-.7 1.7-.6 1.5-.9 2.5-.6 1.7 .2 1-1.6 1.2 1.2 1.3 1 1.4-1 .9 1.7 1.4 .7 2.1 .3 2.1 .5 2 .2 1.4 .9 .2 2.4 .6 1.6 1 1.7 1.5-.1 1.4 .6 2.2 .9 1.8 .2 1.7-.6 1.7 .3 1.5 .6 1.7 .6 1.8 .2 2 .4 1 1.5 1.6 .3 1.4-1 1.5-1.1 1.6-.5 1.3-.8 .8-1.7 .7-2.2-.3-1.5-1.3-1.1-.4-2-.6-1.4 .5-2.5 .5-2.1 1.2-1.4 1.3-1.7 2.7-1.7 1-1.2 .7-1.8 1.7 .5 2.2 1.4 2.2 .6 1.3 1.4 2.2 .4 1.7 .1 1.7 .8 1.4 .7 2.2 1.1 1.8 .5 2.5 .6 2.1 .8 .2 1.6 .3 1.8 .2 1.7 .3 1.5 .1 1.6 1.3 1.2 1.6 1.6 2.6 1 1.9 1.1 2.4 .7 1.7-.3 1.6 .1 1.4-.7 1.5-1 1.6-.4 2.1-.5 1.5-.6 2.6-.2 2.5 .3 1.5 .8 2.1 .1 1.5-.2 2.1 .9 1.5 1.8 1.5 1 2.9-.1 2.1 .3 .3 2.4 .8 1.6 1.4 .7 1.5 1.4 1.7 .7 2.2-.3 2.4-.1 1.6 .3 2.3 .5 1.9 .3 1.5 .3 1.7-.7 1.6 .8 4.1-2.3 1.6-.6 2.2-.8 1.5-.3 3.2-1.5 2.3-.1 1.5-.9 1.2-1.5 1.4-2.3 1.7-1.7 2.1-1.3 1.2-1.3 1.5-1 2 .1 2.4 .3 1.8 1.2 1.5 1.1 2.4 .4 1.5-.4 2.3-1.6 1.6 .2 1.6 .4 .7 2.6-.8 3.3-.8 2.9-.3 1.5-.6 2.4-.3 1.8-.8 1.4 .2 2.6-.9 2-.2 2.8 1.4 1.5 1.6 1.1 1.2-1.4 1.7-1.1 1.5 .1 1.8-.7 1.6 .2 2 .8 1.3 .8 1.3-2 1.2-2.3 1.6-.4 2-.3 1.9-.2 1.8 1.6 1.6 .9 1.7 .5 .9 1.3 1.3 .9 2.1 1.6 1.6 1 1 1.8 1.1 1.2 .2 2.1-1.7 1.1-2.2 .3-2.5-.4-1.6-.6-1.4 1-1.9 .3-1.8 .6-1.8 .9-1.1 1.4-1.7-.6-1.2 2-1.4 1.1-2.3 0-1.2 1-1.2 1.4-1 1.5-.5 1.6 .1 1.9-.8 1.4-1.3 .9-1 1.2-1.8 1.3-2.5 .9-2.3 .5-1.5-.3-1.7 .8-.6 2-1.7 1.9-1 1.4-2 1.6-1.3 1-2.3-.2-2.1 0-2.8-.6-1.9-1.3-1.7-.4-2.1 0-2.1 1.5-.9 1.7-.4 1.8-.4 1.9-.5 1.7 1.2 1.9 1.5 1.6 1.3 1.1 .9 1.3-.2 1.5-1.3 .8-1.2 1.6-2.9 1.4-1.4 .7-1.3 1.8-1 1.5-1.4 2.1-.9 1.5-1.6 .8-2.7 1.4-2.2 1.3-2.1 .9-1.7 .1-2.2 .3-1.5 .2-3-.1-2.3 .3-2.2 .3-4.3 .9-1.6 .4-1.6 .2-1.8 .5-1.4 .7-1.7 .9-3.8 1.7-2.5 1.5-2.1 1.2-1.7 1.3-2.2 .2-3.1-.1 0-2.5-1.6 .4-2.7 .6-2.4 .5-2.2-1.2-1.7-.9-1.5-.8-2.3-.6-2-.4-3.5-.8-1.5-.7-2.2-2.9-1.8-.8-1.5-.1-1.9-.2-2.7-.5-2.1-.3-3.6-.8-2.8 .4-2.5 .6-4.3-.8-1.9-.3-3.9-.7-4.4-.9-4.3-.9-3.1 .1-1.8 .1-2 .1-.2-1.5-1.3-2-2-2.3-.4-2.1-1-3.3-.6-2.2-.8-1.6-1.1-1.5 .5-1.7-2.6-.2-1.4-.6-2.8-2.2-2.2-2.3-1.9-.5-1.5-1.9-1.7-1.5-1.8-.7-2.9-.7-2.7-.2-3.3-.7-2.5-.7-2.1-.4-2.1-.7-1.3-1.1-1.8-.2-.9-2.2-.5-1.9 .7-2.2 .9-1.3 1.6-1.3 .2-2.2 0-1.7 1.2-2.2 0-1.5-.3-2.6-1.3-1.6-.8-2.5-.4-2.3-.3-1.8-1.2-1.9-.8-1.8-1.7 .1-1.3-1.2-1-1.6-2.2 .3-1.6-1.1-1.9-1.7-.6-1.8-.9-1.2-1.7-1.5-1.2-1 .9-1.3-1.5-1.3-.3-1.5 .9-1.2zM325.9 470l-20.4 0 .2-2.4 .1-2.2-.5-2.4 .9-1.8 .7-1.9-.9-1.7-1.8-1 0-1.8-2.9-1.1-1.4-1.6-2.3-2.6-.8-2-.1-2.7 .2-2.1 .6-2.5-.9-1.8-2.2-1.7-1.2-1-1.2-1.3-1.4-1.9-1.6-2.6-1.2-1.1-1.7 0-1.8-.7-1.5-.4-2.2 .1-1 1.7-1.2 1.3-1.1 1.7-2 .5-1.5 1-1.3-1.3-2.2-.9-1.3-1.2-1.4-.7-1.8 1.5-1.9 .5-.9 1.6-1.4 .7-1.7 1.2-1.3 1-1.5 1.4-2.3-.5 .6-2.9 1.2-2.7 .5-2.1-.6-1.5 .1-2 1.4-2.9 .7-2.1-.6-2.6 0-3.1-2.8-1.5-1.7 .8-2 .4-2.2-1.7 .6-2.8 .9-2.2-1.2-1.7-1.2-1.7-1.6 1.2 .2-3.6 .7-1.5 1.8-1.1 1.7 .1-.3-1.9 1.3-1.5 1.1-2.1 1.9-.5 1.6-1.2 1.4 1 .1 1.8 2.4 0 1.5 .3 1.5 .6 0-1.8 .2-2.5 .1-2.7-1.5-2.4-.4-1.5-.4-1.6 1.3-1.7 1.3-.9 1.9 .6 1.6 .3 .9 1.5 1.3 1.2 1.5 1.7 1.5 1.4 .5 1.5 1.1 1.1 .9-1.4 1.4 1.4-.5 2-.4 1.9 .2 1.5 2.3 3.5 3.9 1.3 1.9 .9 1.6-1.3 2.8-1.5 1.6 .3 1.6 1.1 1.2 1 1.4 .9-1.1 1.4-1.2 1 2.7 .7 .6 1.7 1.5 .1 1.3 1.5-.9 1.5-1.1 2.2-1.7 1.5-3.6-.7-2.1 .1 0 2.2-1.4 1.4 .8 1.5 4.8 2.7 1.9 1.4 4.2 1.4 1.7 .9-.7 1.7 .9 1.8 1.2 1.1 1.4 .6 1.3 1.2 .9 1.8 1.1 2 2.4 2.3 1.1 1.2 3 2.2 1.8 2.3 1.1 1.4 .3 2.6 1 1.2 1.2 .9 1.7 .6 1.2 .9 2.5 1.9 1.5 .7 .1 1.7-1.9 1 .6 1.7 1.2 1.3 1.4 1 1.8 1.7-.3 2.2-1.2 1.6 .5 1.8-.5 1.7zM7 130.6l 3 .6 1.4 1.5 1.1 1.1 1.6-.5 1.7-.7 1.4-.7 1.6 1.1 .7-1.6 1.5 .8 1.8-.4 3.5-.9-1.2-1.2-2.1-1-.7-1.7-1.5-1.2-.5-1.9-1.5-.7-.3-1.7-.3-1.5-.3-1.6-1.2 1.8-1.5-.3-1 2.3-1.4-.6-1.4-1.1-1.6-1.6 .2-1.6-2-1-1-1.4 2.2-2 1.3-.9 1.6-.3 1.4-.9 1.7-.1 1.9-.3-1-1.9-.1-1.7 1.8-1.4 1.9-1.2 2.1 .4 1.9 .1 3 1.8 2.6 2 1.5 1 2.9 2.4 1.3 1.8 .8-1.9 2.7-4.1 1.5-.5 1.5-.1 1.8-.1 2.1 .9 1.5 2 1.2 1.4 1.5 1.4 2.3 1.5 2 1 1.7-1 3.3 1.2 2.2 .8 3.7 .4 2 1.4 1.8 .6 2.7 .9 1.6 .9 2.1 .5 1.9 .6 1.9 1.4 2 .9 .8 1.4 1 1.7 1.6 1.5 1.5 .6 1.8 2.1 .8 1.5-.1 1.6-2.9-.3-1.5 1-2.4 .3-1.8 0-5.2 1.3-1.9 .6-1.7 .6-3 2.7-2.5-.4-2.1 .1-2.4-.9-2.3-1.1-1.5 .3-1.5 1.5-1.3 1.5-1.3 1.5-1.4 1-1.5-.7-1.8-.1-2.9-.1 .2-2.5-3.1-.5-2.1-.3-1.5-.6-.3 1.5-2 0-2.1 1-1.6 0-1.9-.2-1.7 1.6-.7 1.8-.3 1.6-2 .8-2-.7-2.2 .3-2.4-.6-2.4-1.2-2.5-.3-1.3 1-1-1.5-2.4-.4 0-1.9-1.4-.9 .1-1.5-2-.2-1.8-.1-2.6 .3-.8-2.5-1.7-.8-1.5-.5-2.1-.6-1.5-.6-2.5-.7-.9-2 .4-1.9 1.1-1.4 1.1 1.1 .7-1.5 2.6-.2 1.8 .1 2 2.1 1.2 1.1 .9 1.3 1.7-1.3 1.9 0zm.6 4.6l .8-1.7-1.2-1.7-.7 1.6 .6 1.7zM-30-28.1l 1.7 1.1 1.4-.8 1.8 .8 1.8 1.1 .5 1.7 .1 3.3 1 1.6 2 1.8-.3 1.6 1.6 .2 1.8-1 1.6-1.1 .7 1.4 .8 1.7 1.2 .9 2.1 .7 2.2 .2 1.5-.3 1.2-1.1 1.2-1.3 1.4-1.8-.5-1.8-1.7-1.7-1.5-2.6-.7-1.6 0-1.8-.9-1.3 1.8-.8 1.7-.3 1.6 .5 1.5-.3 1.6-.5 74.1-.4-.5 2.2-.3 2.9-.7 1.9-.9 1.8-1.1 1.5 1.2 1.1 2.2 .7 1.5 0 1.7-.4 .8 1.9-.3 1.5 1.6-.3 1.9 1 .7 1.8 1.6 .8 1.6-.4 .1 1.5-2.3 .6-1.7 2-.1 1.7 2.3-.6 1.5 0 2 1.2 .9 1.3 .9-1.5 2-.6 1.6-.4 2.3 .1 1.7-1 2-.4 1.6-.1 2-.5 2.6-.1 2-.5-1.3 2.6-1.9-.2-.2 1.5 1.3 2.8 1.4 2.3 1.5 2.6 1.1 1.7 .5 1.5 .5 2.3 .4 2.1 .7 3.8 .6 3.5 .7 3.9 .4 2.3 .8 4.7 .5 4.1 .3 2.6 .3 2.2 2-1.1 1.6 0 .5-1.6 1.2-1.1 1.6-.5 1.2 .9 1.1 1.4-.9 1.4 1.5 1 .5 1.8 .9 1.2 2.2 .3 1.8 1 2 .3 1.7-.7 1.8-.4 1.9-.6 2.8 1.3 1.7 1.7 .5 1.8 .8 2-.1 2.7 1.6 1.2 2.1 1.9 .9 1.2 0 2.2 .6 2 1.9 1 2.6 1.1 1.5 .9 1.6-.6 2-1 1.6-.2-1.2 1.4 1.1 1.7 .7 2 1.2 1.2 .9 1.2-1.9 .1-1.9 .3-.9 1.2-.6 2.7-1.7 1.6-2.3 .4-1.6 .1-1.7-.2-1.3 .9-1.6 2.7-.6 1.5-.2 1.9-.2 2.2 0 1.8-.3 1.7-1.3 1.5-1.5 .3-2.1 .6-2.2 .9-.8-1.3-2.7-1.2-1.7-.2-2.2-.7-1.3-.8-1.3-1.1-1.7-1.3-1.8 1.4-2.7 4.2-1.5 2.4-1.7 2.3-.8 1.7-1.2 2-1 1.4-.6 1.6 1.8 1.4-.2 1.7-.8 1.4-1.7-1-1.6-.2-1.5 0-1-2-3.5-.1-2.5 .3-1.5 .1-1.7-.4-1.9 .1-1.5 .1-2.5 .4-.1 1.8 2.1 .3 1.3 1.1-.9 1.2-1 2-.4 2.5-.3 2 .3 1.9 .1 2.5 .1 1.5 0 1.7-.2 1.7-.1 1.8-2.3-.2-1.3 .8 1.1 1.3-2.7 .7-1.1 1.2-.3 1.7-.1 2.9-1.4-.7-.9-1.6-2.4-1.1-1.6-1.5-1-1.7-.8-1.4-2-.9-1.9-1.4-1.9-.6-2.1-.5-1.6-.9-2.3-.8-2.2-.7-1.2-1.1-3.3-.5-3.4-1-2.2-.8-2.4 .5-2.4-.9-2.3-1.5-1.5-1.4-1.2-1.4-1.5-2-1.3-.8-1.9-.5-2.2 .6-1.5 .5-2.1 3-.8 3.3-1.1-1.1-3.2-2.3-1.1-1.6-2.6-2.2-3.3-2-1.8-.1-2.8-.5-1.9 1.2-1.2 1.1-1.4 1-.8 1.3-1.9 .5-1.5-.2-1.5 .1-2.6 1.5-2.9 .4-2.1 .1-1.6 .5-1.5 .4-1.9 .4-1.3 1.5-2.6 1-2 1.3-.6 1.9-1.8 .4-1.5-2-.2-1.8 1.2-1.6-.5-1.5-1.3-1-2-1.1-2.4-.8-1.5-.5-1.8-.6-.5-1.9 .6-2.7 .6-2.8 .6-1.7-.9-1.8-2.4-1.2 1-2 1.6-2.9 .7-1.4 .9-1.6 1.3-2.4-1.9 .2-.9-1.2-.1-3.1-.6-2.4-.8-2-.4-2.2-1.2-1.2-1.9 .2-1.5 .1-1.6-1zM551.4 182.4l-1.6 .2 .5-1.6zm-5.5 74l-1.7 .5-.9-1.2 2.4-.8zm2.7-2.4l-.7-1.9 0-2.7 .9 1.6zm-13.5-18.2l-1.2-1 0-1.5 1.1-1.2 .9 2.1zm-12.8-19.2l-1.2-2.1 1.4 .8zm.3-2.9l-1-1.7 .6-2.1 .6 1.5-.5 1.7zm-2 19.5l 1.7-.2-.2 1.5zm45.4-34.6l-1.5 .3 1.5-.8zm-41.8 32.9l-.8-1.3 .3-2 1 1.3zm25.3-20.8l 1.5-.3-1.2 1.1zm-8.6 6.8l 1.8-.2 1.7-1.5 1.5 .7-.4 2.1-.4 1.6 1.7-.3 1.6-.5 .1 1.7 1 1.4 1 1.3-1.5 3.5-.2 1.6 0 1.7-.1 2.5 .1 2.9 .6 2.3-.3 3.4-1.9 .1 .2 2.2-1.4 2.1-1.7 1.7 .2-1.8-.5-2.5-1-1.5 .4-1.8-1.5-.2-.4 2 .3 1.9 1.3 1.2-3 .9-2-1.2 1.3-.8-.2-1.8-1.3-1.2-.9-2.4-.4-1.5 1.4-2 .8-3.1 .3-2-1-1.2-1.8-2.1-1-1.4-1.6-.5-.1 2 .6 1.8 1.7 0-.1 1.6-1.6-.4-1.7 .8-.6 1.4-1.1-1.6-1.5-1.4-.3-1.5 1.9 1.5 1.6 .1-1-1.4-1.5-.8-1.5-.8-.9-1.6 2.2-.3 .2-2 1.2-.9 1.6-1.4 1.1-1.9 1.5-2.6 1.5-.5 2 1.1zm29.1-10.4l-1 2.3-.3 2.3-2.5-.4-2.7 .1-3 2.9-.3 3.5-.9 1.4 .2 1.7-1.3 1.6-1.5 .3 .2-1.8-2 .5-1.1-1.4 .1-1.5-1.2-1.5-2.8 .8 1.4-2 1.6-2.5 1-2.2 0-1.5 .4-1.5 1.1-1.2 1.8 1.4 1.4-1 1.5-.5 1-1.5-.8-1.9 1.7-1.4 2-1.3 2.9 .3 2.5-.5 .6 1.9zm0-12.4l-1.6-.4-2.3 .9-1.8 1.2-1.1 1.8-1.4 1.7-1.7 .7-1.6 1.2-2 1.7-1.6 .7-1.9 1.6-2.3 .3-2 .2 0 3.6 .1 2.3-4.1-1.3-2.5 1.1-1.9 1.5-1.7-.4-1.2 .9-1.1-3.1 .6-1.8 2.3-.7 1.2-1.3 1.1-2.1 1.8-1.9 1.3-2.5 1.3-2 .9-1.9 1.3-2.2 .3-1.5 1.6-1.7 1.9-1.2 2.2 .5 1.9-1.3 2.2-.5 2.8-1.5 1.8-1.7 3.5-1.7 2.2-1.8 1.1 1.5zm-72 141.8l-.3 1.9-1.7-.6 1.9-2.1zm-3.7 3.5l-2.1 .4 .7-1.7 1.7 .3zm14.8-8.6l-1.7 .6-.1-1.7 1.3 .8zm23.7-28.2l-1 1.5-1.5 1.5-.2 1.5-.9 1.2-.2 1.9-.6-2.4 .4-1.7 1-1.6-.5-1.5 1.5 .2 1.3-2.1zm4.5-13.9l-1.4-1.1 1.5 .5zm3.1-6.7l-1.6 .6 0-1.9 1.3-.8 1-1.3-.3 2.3zM-30 269.7l 1.8-2.1 2.2-1.4 1.7-2.1 .9-1.3 3.8-1.2 3-.6 3.2-3.1 1.5-1.8 1.5-2.2 1.1-1.6 2.9-.3 1.6-.2 1.5-1.1-.1-1.6 1.7-1.5 2.7-2.2 1.5-1 1.8-.3 1.4-.9-.6-1.6 1.6-2.9 0-3 1.6-1.7 4.6-1 1.9 0 1.1-1.4-1.6-2.2-2.8-1.3-.8-2.1 .6-1.6-1.5-.6-1.5-1 .6-2-1.3-1.5-.8-1.6 1.7-1.8 .6-1.8-.8-1.3 .5-1.8 2.2-.5-.5-1.6-1.4-.6 .8-1.8-1-2 .9-1.7 1.5-1.5 2.1-.2 2.9 .8 2.4 1.4 1.3 .8 1.5 .6 2.6 2 2.2 1.1 1.5-.3 1.9-.7 3.9 .1 2.3 .3 1.1-1.1 2.2-.4 2-1.6 2.7-.8 1.5-.5 2.4-.8 1.8 .6-.6 2 .1 2.1 .2 2.4 .2 2.1 .4 2.1 1.5 1 1.3 .8 1.4 1.9 .6 1.7-2.5 1.4-.5 2.3-.4 2.7-.3 1.8 .8 1.5 .9 1.9 .2 1.7 .3 2-.4 1.6-.5 2.8-1.9 1.6-2-.8-.6-1.9-1.9-.7-1.2 .9-.2 2 1.3 3.7 .1 1.6-.7 1.6 .7 1.6-1.1 1.5-.2 1.7 1.5 .3 1.6-.7 1.2 2.5 .7 1.8 1.1 1.6 1.6 .7 1.8 1 1.6 2.1 1 1.4 .2 1.5 1.3 .9 1.7 1.1 1.1 1.3 2 2-1.6 .8-1.9 1.2-1.5 .8-1.8 1.6-1.2 1.6-.9 1.5-.8 2.5-1.9 1.9-.6 1.4 1.3 2 1.6 1.7 1.7 0 1.1 1.4 1.5 1.3 2.3 2.1 1.1 2.2 1.4 1.6 1.3 1.3 1.9 1.7 1.9 .1 2.1 2.1 1.4 1.3 1.8 .2 .7 2.1 1.9 1 2.6 1.3 1.5 .2 1.9-.1 1.9 1.1 1.5-.2 2.1-.2 1.2 .9 2.3 1.4 1.5 1.4-.2 1.9 2.5 2.4 1.4 .9 .9 1.3 2.7 .2 1.9 0 .6 2.3 2.7 .3 2.3 1 1.6 .8 1.3 .9 1.4 .9 3.4-.8 .6 1.5 1.8 1.2 2.4-.2 2.4 .1 2.4 .9 1.5-2.1 .7-1.5-.2-2.4-.9-2 .7-3.6 .7-1.7 1.1-1.9-.2-1.5 1.8-.8 1.6-.3 1.6-.7 1.7 .9 .5 1.6-.2 1.6-1.1 2.6 .6 2-1 1.5 .6 1.9 .6 1.6 1.2 .9 2.9 .6 2.1 .9 1.5 1.2 2.4 .2 1.8-.1 1.4-1 2.1 .3 1.6 1 2.4 .3 2.8 .1 1.6 .3 1.5-.7 2.4 1.1 1.8-.4 1.5 .2 .9-1.3-.6-1.5 1.1-2.1-.8-1.9-2.5-.2-1.3-1.5 .5-2 2 .1 1.5 .4 1.4-.8 1.5-.2 1.6 .4 2.6-1.1 .1-1.7 2.4-1.3 1.7-.9 1.4-1.8 1.1-1.5 4.1-.2 2.5-1.1 1.2-1.1 2-1.5 2.8-1.6 1.6-1 1.3 1.4 2 .9 1.8 .6 2 .9 1.5-1 2.2-1.9 1.9-.7 1.5-.5 1.4 2.1 1.5 .2-1.7 1.5-.5 1.7 2.1-.5 1.9 2.3-1.7 2.5-.8 1.5 2.7 .3 1.7 1.2 2 .4 1.7 .1 1.4 1.3 0 1.7 .3 1.7-1.9 1-2.1 1.5-.9 1.2 .2 1.7 1.8 3.3-1.5 .2-1.5-1.9-5.3-.2-2.2 .5-1.7 1.9-1.8 .9-2.9 2-1.7 .9-1.9 .7-.8 1.3-.1 3.2 .5 1.5-1 1.3-.6 2-1.5 1.8-2.1 1.4-1.1 1.5-.2 1.5 1.4 1.1-.6 1.9-.9 1.8-1.1 1.4-1.1 1.3-1.2 2.1-1 2.3-.6 1.5-1.1 1.1-2.2-1-1.8-.9-2 .2-1.4-1.3 0 3.4 .1 2.8-.3 2.1-.5 2.4-1.3 1.2-1.6 2.2-.5 1.9 .6 3.2-.2 1.5-1.5 .8-.7 1.5-2-1.3-1.6 .9-.6-4.6-.2-3.2-.5-1.6-.7-2.9 .1-2-.2-2.9-.3-2.2-2.1-.2-1.3 .8-1.7 2.6-.5 1.6-.2 1.8-1.5 .7-1.4-2-1.6 .2-.4-3.1-.7-2.5 .5-2 .6-1.8 1.2-.9 2-.6 1.6-1 1.9 .4 1-1.6 1.6-.5 1.6-3.3 .5-2.2 1.6 .6 0-1.9-1.6-1.3-1.6-.9-2.9-.2-3-.1-1.9-.6-2.6-.3-3.2-.2-1.8-.4-3-.6-2.5-1.1-1.4-.6 0-3.1 .1-3.2-.5-3.9-1.3 1-1.4 .8-1.8-.8-1.6-2.2-.2-2-1.1 1.3-2.1-.7-1.2-1.9-1.8-1.9 0 1.6-.8 1.3-1.7 1.3-1.3 1.7-.6 1.4 1.6 1.3 1 1.2 .7 1.6 1.3 1.1 1.8 .3 .3 1.5 1.2 1-1.4 1.1-1.5-.2-2.3-.4-1.1 2.4-2 .2-1.7 2.1 .1 1.9 1.4 1.3 1.6 1 2.5 1.1 .7 1.7-.6 2.1-1 1.9-.8 1.6 .5 1.5 1 1.4-.6 1.6 1.9 1.2-.7 1.9 .3 2.3 0 1.8 .3 2 .5 2.8-.2 2.1-.4 1.7-.1 2.1-1 1.2-1-1.3-1.3 1.6-.4-1.8 .8-3-.9-1.4-1.1 3.1-.1 2-1.5 .3-1.3-1.4-2 .7-.1-1.9 1.2-2.5-.8-2.3-1.3-2 .5 2 1.5 1.2-1.3 1.2-1.4 1.8-1.4 1-1.6 .6-5.2 .4-2.9 1.6-1.1 1.3-.4 1.5 .4 1.6 .1 2.6-1.4 2.2-.9 1.2-3.1 2.3-1.6 1.7-1.3-.8 .2 1.6-4.8 .7-3.1 .6 .1-2-3.5 .7-1.1 1.4 2.3-.3-1.8 1.6-5.4 3.5-1.1 1.7-2.9 2.6-3.4 2.7-6.1 2.7-3.4 2.7-2.3 1.6-2.6 1.2-4.4 1.3-2.8 1.5-1.1 1.6 .6 1.9-1.5 2.3-1.4 .6-4.3 .9-3.8-1.2-2 .8-1.6 3.1-1.8 1.4-1.9 .1-1.1-1.6-3.6 .3-3.9 4.6-.9 2.7 0 3.2 .4 2.6-.3 2.6-.9 1.4 .1 1.8 .6 2.4-.1 2 .4 2.4-.7-1.5-.6-1.4-1.2 1 2.2 2.4-1.8 8.2-1.4 2.5-1.4 1.5-1.3 1.4-46.6 0zM394.4 375.6l 1.8-.8 1.1 1.2-.1 1.8-2.5-.6-1.5-.5zm.1 3.5l-1.6 0 2-1.5zM220.5 470l-.5-1.5-1-2.4 0-3.7-.2-2.7-.5-5.1-1.3-1.6 .7-2.6 0-2.3 1.1-1.2-2.5 .3-1.8-1.7-1.3-2.6-.3-1.9-1.1-1.7-1.1-1.3-1.2-1-.1 2.2 .5 2-1.2 2.7-2.2 2.3-2.1 .6-1.6-1.2-.3-1.9-.2 1.5 .9 2.2-2.2 1-1.4 .9-2.8 .7-1 2.1-1.5 1.5-1.9 1.1-.8-1.8 .5-2.4-1.5 2.4-1.6 .3-1.6 .1-.4-1.8 .2-1.9-1.3 1.8-1.5 .7 0-1.8 .4-2 .5-1.7-1.5 1.1-1.1 1.1-2.3 1.8-.8-1.4 .9-4.4 1-1.3 .6-2.5 1-2.9 1.1-1.9 .5-2.9-.2-1.5-.7-1.5-.4-4.3-1.6-3.6-.9-2.6-.7-1.4-.4-3.4 .2-1.6-1.3 1.5 .2 1.8-1.8 .2-2-2.8-1-2.1 2.4 1.3 1.8 .1 1.3-1.8-1.6-1.2-.8-1.3-1.5-1.6 1.1-1.5-2.8-1.3-2-.9-.7 1.9-2-2.2 1.1-1.1-.1-2.3-2.2 2.4-.3-1.5 .2-1.5-1.1-1.8-.3 3-1.1-2.1-2.3-3.1-.6-1.7-.3-1.6-.6-2.4 .3-1.7 1.4-.8 1.4 1.1 1 1.2 .4-2.3 .1-1.6 .3-3.8 1.1-1.7 1.8 1.2 1.9-1.3 1.5-.8 .2-1.5-.5-2.2-.1-1.9 1.1-2.1 1.6-1.2 1.2-3.5 .3-2.1 .2-1.7-.8-4 1.5 .6 1.9-.1 2.3 1 1.5 .6 1.8-.7 .6-1.5 1-2.3 .9-1.7 1.4-1.7 1.1-1.4 .9-1.8 .6-1.9-1.4-1.1 .2-1.5 1.1-1.5 2.1-1.4 1.5-1.8 .3-1.6 1.3-1.4-.5-1.8-.1-1.8 .6-1.9 1.2-1.3 2.8-1.1 2.9-2 1.8-.9 1.7-1.9 2.2-.5 4-.4 2.1 2 1.5 .9-1.1-3.9-.2-1.7 .9-1.2 2.1-1.5 1.6-.7 0-2 .3-1.5 1.2-1.5 1.2-1.7 1.5 .6 1.1 1.3 2.1 1.8 .8 1.8 1.1 4.5 1 1.5 1.1-1.3 1.5 .7 .7 2.1 0 2 .2 2.3 .1 1.9 0 2.1-.4 3-.5 1.5-.1 1.8-.8 1.5 .6 1.6-2 .8-1.5 2.2-1.7-.2-.8 2-1 1.4-2 .3-1.2 2.4 .2 1.9-1.7 1-.6 1.6-.1 1.6 1.4 1.4 .3 1.7-1.6 2.6 1.2 1.1 1.6-.9 2-.8 2-.4 1.6 0 2.1 .3 2.1-.1-.7 1.7 .3 2.1 .9 1.8-.2 1.6 .6 2 1.8 2.1 1.7 .4 2.1 .5 .9 1.3-1.4 1.4-.5 1.6-.1 2.1-1 1.4-.8 2 1.3 1.1 3.1 .2 2.4 .6 1.4 .7-.3 1.9 1.1 1.6 .8 2 2.5 .2 2 .5 1.5-.5 1.7-1.6 2-.9 1.4 1.8-2.4 2.4-1.9 .5-1.1 2.1-1.3 1.5 .9 1.3-1.4 .7-1.8 .1-1.6 2.3-.7 2.5-1.9-.6-1.9 .8-1.5 .2-1.9-.6 .4 2-1.1 1.1-2.2-.4-1.8 .4-.6 2.4-1.2 1-4.2 .6-2.2 0-1.9-.9-1.4 1.1-1.9 2.1-.4 2.2 .1 1.6-1.1 1.4 .3 4.3-2 .9-2 0 .5 1.8 1.6 .8 .6 1.5 .7 1.5-.4 2.3 1 1.8 1.4 1.7 1.4 1.9 1.2 1.6 2.8 3.1 .4 2.7 .9 1.9 1 2.7 2-.9 .2 2.1-3.1 2-.5 3.1-.1 2.3 .1 1.8-2.7 1.3-1.6 .7 .1 2.6 .4 1.9 .9 1.3 1.2 1.8zm-38.1-18.5l .3-1.5 1.2-1.4-.5 2.1zm34.5-1.2l-1-2.4 1.3 .8zm-41.3-30.4l-1.2-1-.8-1.3 2.8 .3-.4 1.6zm-1.1-13.8l .1 1.5-.9-1.5zm2.1 3.9l 1.2 1.1 1.2 .9-1.5 1.1-.8-1.4-.4-1.5zM162.9 314.9l-.7 1.6 .6 1.4 1.9 .9 1.9 1-.3 1.7-.5 1.5 .6 1.9-1.8 .5-1.6 .1-2.4 0-2.3-.1-1.6-.3-2.8-.1-2.4-.3-1.6-1-2.1-.3-1.4 1-1.8 .1-1.8 0-1.6-.4-1.3-1.2-3.2-.6-2.2-1.6-.6-1.6-.8-1.5 1.6-1.1 .9-1.8 1.7-1.3 2-2.4 1.4-1.3 1.7-1.5 2.2-.6 1.6-1 2.1 .2 2.3 1-.3 1.6 2.9 .6 2.7 .9 1.7 .8 1.6-.9 1.3 .8 2.3 1 .1 1.8zM129.4 375.7l .2-2.1-.5-2.8-.3-1.8 0-2-.3-2.3 1-1.6-2-1 .4-2.1-1-1.4-.5-1.5 .8-1.6 1-1.9 .6-2.1-.7-1.7-1.5-.4-1.5-1.5-1.9-.6-1.1-1.8 1.7-3.1 1.7 .6 1.8-3.2 2.3 .4 1.5 .2 1.4-.7-1.2-1.4-.3-1.5-1.8-.3-1.3-1.1-.7-1.6-1-1.2-1.5-.8 .5-1.9 1.3-1.7 1.7-1.3 .8-1.3-.6-1.6 1.5 .8 1.4 2.1 1.4 1.4 1.5-.2-.1-1.5 1.4 1.4 .6 2.4 1.7 1.4 1.8 .3 .6-2 2.1 3.1-.4 4.3-.6 2.1 2 1.6 2.5 1.1 1.8 .6 1.9 .1 4.3 .5 2.6 .3 1.9 .6 3 .1 2.9 .2 1.6 .9 1.6 1.3 1.1 1.4-2.5-.2-.7 2.3-1.1 2.1-1.3 1.2-1.2 1.2-1.8 .4-1.8 .9-1.8-.1-1.9 1.8-.6 1.8-.5 2 .7 2.5 .4 3.1 1-1.2 .9 2.2 1.9 .6 .9-2.3 .5-1.6 1.5-1.2 .3-2.4 2.1-.1 1.5 2.7 .3 2-.2 2.9 .1 1.6 .9 2.3 .2 2.4 .1 5.5-.1 5-.1 1.6 .3 1.9-1.7-.8-1.4-1.1-1.4 .8-.3 1.7 .6 1.7 .1 1.5 .3 1.6-1.2-2.3-1.3-2.3-.1-3.9 .1-1.9-.8-2.4-.4-3.2 .2-1.8-1.2-1.1-1.8-3.7-.4-2-1.9 1.5-1.8 1.1-2.2 0-1.1-1.6-1.4-3.6 .2-2.9-.2-1.9 .1-1.7-.7 1.8-1.5-.3-1.5-.4 1.2 1.1 2 1.4-.1 1.5-1.5 .8 .8 1.8-1.5 1.5 .6 1.5 .8 2.4-.3 1.9-2.7 2.1-.9 1.6-1.5 .8-.7-1.8 1.7-2-1.6 .5-1.5-.4 0-2.2 1.1-1.7-1.6 1.8-.3 2.2-1.2 1.9-1.4 1-.7-2.1-.3-3.3-.1 2.7-.8 2.4-2 1-1.7-2.1 0-1.7zm22.2 1.9l-.3-4 .6 1.9zm4.6-1.9l-1.5-1.2 .6-1.5 .6 1.5zm-8.6 2.4l-1.9 .2 1.1-3 0-2.5-.8-1.6-.4-1.9 1.7 .5 .5 2 1.2 1.9-.8 3.7zm11.8 8l-.8-2.4 1 1.3zM-30 157.6l 1.5-.3 1.9-.7 1.5 0 1.8-.4 1.6-.1 1.1 1.2 .6 1.6 1.4 .7 1.2-1.3 .7-2.2 2.2-.5 1.6 .4 1.2 1 1.7 .5 1.3-1.8 0-1.5 1.4-.7 2.5-1.7 1.4-1.3 2.6-.5 1.3 1 1.2 1.8 .1 1.7-1.1 1.7 1.4 1.4 0 1.7-1.1 2-.8 1.8-.9 1.7-.7 1.6-.3 3.4 .6 2 2.6 .1 2.3-.9 2-.3 2.7 .4 1.4-1.3 1.5-.7 3.1-.6 1.7-.1 1.8 .8 .5 1.6 1.8 1.2 2 0 1.9-.4 1.3 .8 1.7 .9 .8 1.7-1.6-.9-2.9 .4 .7 1.5-3.2 .9-1.5 .4-2.1-1.5-3.1-.9-2.5-.7-3.1-.6-2.1-.4-2 .1-1.5-.1-2.7 1.2-1.6 .7-2.1-.1-2.8 1.6-1.5 1 .9 1.6 .3 1.5 0 2.9 0 1.7-.8 1.3 .1 1.5-1.4 1.5-1.9 1.1-1.6 1-1.3 .8-1.4 1.1 .1 2.2-.7 1.9-.9 1.6-2 .1-1.8-.3-2.1-.7-1.3-.9-2-1.6-1.6 1.3 .9 2.6 .5 3.4-.3 2-1.8 .4-1.8 .4zM40 204.5l-.2-1.7-.3-2.4-.2-1.7 2.4 .9 1.7 1 1.9 1 1.7 .4-1.6 .8-1.5 .5-2.7 .8z",E1="M226.2 64.2l 2.1 1.4 4.2 .5-1 2 .3 1.1-.7 .5 .9 .3 2.4 3.4-2.1 2.7-1.4-.8-.4 .8-2.1 .9-.4 1.4-1.6 .3-2-1.6-.4-2.4-1.3 .8-2.9 .4 .8 1.8 0 2.6 3.4 3.7-.9 2.7 1.7 2.3-1.4 1.4 .7 .9-.2 1.9 2.1 .6 1.8-2.7 .8 .3 1.2 1.5 2 4.3 2.1 1.2 1.9-.6 1.4 .4 2.5 2.4 1.2-.2 .8 .9-.7 .8 .2 1.6 5 1.4 5 3.4-1 .5-.7-.3-1.8 2.6-1.7 .9-1.2 2-1.3 .7 .2 2.1-2.1 2.7 .9 1.5-.3 1.5-.5-.2 0 1.2-1 .3-.4 1.8-.8 .9 0 1.1 2.4 1.4 1.2 1.5 1 0 1 .9 0-1.3 .8-.3 2.8 2.2 1.1 .3 .4 .8 3.3 1 1.6 3.3 1.2-.5 1 1.3 4.8 3 2.1-.9 4.7 3.2 3.4-.3 1 2.7 4.7 .6 1.9 1.6 1-.8 .3-1.2 2.5 .1 3.3 1.5 .3-.4-.5-.9 2.1-.1 1.3-1.1 2.2 1.9 4 .8 .7 1.4-.1 2.5 2.2 .2 2.6 2.2 1.8-.2 .4 1.3 1.2 .3 4-1.8 1.2 .7 .2 2 1.5 1.2 2.2-1.4 2.4 .9 1-.4 5.6 2.5 1.3-.4 2.6-2.2 1 2.4 1.4-.1 1 .8 1.4-1.2 2.2 .6 3.5-1.4 1.8 1.2 .7-1.2 .9-4.2-.3-1.6-2.5-3.4 .7-3-.3-2.4 1.4-4 0-1-.9-1.1 3.4-1 2.5-1.9 2.7 1.2 .8 2.1-1.1 4.6 .5 1.7 1.6 1.3-1.4 1.1-.5 1.3 1.3 .7 .4 2.1 .7-.6 .4 .9 1.1 0 1 1.2 3-.7 1.3 .7 1.8 .1 .4 1 2.6 0 .2-.5 3.6-.5 .5-1.2 2.1-1.1 3.1 1.4 1.6 .1 4.2-.9 3 .2 1.4-1.5 .7 0 .6 .9 2.3-.3 1.4-.9 .8 .7 .1-1.1 1 .4 1.2-.7-.2-1.5-1.2-1.7 1-2.5-1.6-2.3-3.1 .4-1.6-.9-.5-1.2 .6-2.3-1-.9 3.3 .3 .6 1.1 1.1-.1 3.3-2.2 .9 1 1-1.1 .5 .5 1.7-.6 1.8-2.1-1.3-.9 .4-1.1 3.4-2.4 2.7-1.1-.4-1.3 1.4-2.6 1.4-1.1 5.9-.7 .5-2.4 3-1.6 1-1.4-1-.9 .1-.7 2.6-1.3 .9-1.5 1.3 .3 1 1.6 2.6-.1 4.8 1.1 1.4-.7 .1-2 .5-.5 1.9 .1 .1-1.7 .6-.3 .9 .3 3.2-1 1.4 1.6 1.3-.6-.1 1.3-1.7 1.3 .6 2.3 1.9-1.6 1.1 .4 2.3 3.8-1.2 .5-1.9 4 .9 .5 2.2-1.3 1.9 0 3.3 1.1 1.7-.8 2.8 1.8-.1 1.7 1 1.3-.1 1.5-1.4 .1-3.8 4.7 .5 2.2 3.2 3.3 .4 1.3-1 .1-2.3-.9-.3-1-2-1.4-1.4 .3-.8 1-4.5 1-1.4 1.2-1 2.1-1.6 .9-.8 1.5-.9 .4-.5 .9-1 .2-.8 1.7-1.8 1-.7-.2-.9 .9-.8 2 .3 2.6 .8 1.2 .1 1.3 .9 .7-1.7 2 .4 2.6-1.6 2.6-2.9 2.7-.4 2.8 1.8 .7 .5 1.5-1.2 4.4-.8 .4-2.2 5.5-1.4 6.9-2.9-.9-1.3 .2-1.3-.8-3.2 .9-1.2-1.5-.8 .2 1.3 4.5 .8 .8 0 7.8-1.1 1.8-1.3-.6-.4 .4 .6 2.1-1.1 1.6 0 1.2 1.9 5.9-.6 .5 .3 .6-1.6-.1-.3 2.9-.9-.2-.3 .9-.7-1.2-2.1-1.3-.2 1.9-.9 .7-1.9-10-1.1-2.4-1-.7-.6-6-1.6-3.4 0-1.4-.8 .9-.6-1.1-1.6 1.4-1.3-1.1 .5 3.2-1.5 1.5-.7 1.8 .8 2.6-1 1.4-1.5 .8-.8-.6-1-2.6-1-1-.4 .5 .3 2.3-.7-.5-.7-3.5-2.2-3.7 .5-.6-.6-.7 1-1.6-.2-1.1 .6-1.2 .9-.2 .1-1.4 2.8-.2 .5-1.7 1 .9 .3-1.3 1.9 .9 .1-2.6 .9 .3-.4-.8 1.5-.1 .5-.5-.1-1.6 .6-.7 .6-3.1-.3-1.6 2.1 .6 1.2-.5 0-.9-2.5-1.8-3.5-1.2-3.8 .5-1.1 .7-1-.4-1.6 .4-2.6-.7-5.1 1.3-2.5-.2-3.3 .6-5.9-1.7-1.1 .3-.4-1.3 .3-3.6-.9-2.5 .4-2.4-.9-.6-.6-1.6-.8-.2-.1-.8-1.1 1.2 .6 .3-.5 .5 .6 .1-.7 1.7-.8-.5-1.9 .1-2.8-1.9-.8-1.9 .4-.6-.8-.7-1.3-.7-.6 .8 1.5 1.1 .2 .9-1.8-.5-.6 .8-1-.9-1 .5 .5-1-.8-1.2-3.2-1.6-.3-1.1-.8 2.3 1.9 .1 .5 1.4-.8-.1-1.1 1.2-.1 .9-2 1.2-.9 3.3 .2 1.1 .6 .7 1.6-.3 3.7 3.9 1.8 .4 1.2-.7 1.1 2.4 1.8 .5-.6 1.7-6.1 .1-.1 1.9-1.2 2.6-1 0-.5-.9-1.1 .5 .4 .9-1.1 1.4-.3 1.5 .8 .6 .5 1.4 4.8 2.3 2 .2 .3-.7 1 .7 .2 1-.8 .9 0 1 .7 .6 0 1.6-1.7 1.1-.3 3 2.4 2.3 .7-.4-.8 3.4 3.4 .5-1.2 1.9-.1 1.4 1.5 1.7-.4 1.5 .7 2.2-.3 .5 .6 .2 .7 3.4 1 1.8-.5 1 .5 2-.7 .5-1.1-1-.3 .2 1.6 1.6 1 3.2-1 .3-1.5-.6-.5-1.6 .1 1.8-.7 .3 0-1-.1 1.7-1.1 0-.4-3.7 .7-2.5-.7-.8 .6-.8-.8 .7 .5 .6-.4 1.3-.8 .1 .2-3.7-1 5.1 .1 1.1 .7-.2 .2 .4-.6 2.8-.5-.3-.3 .8-.3-.5 .4-3.3-.7-2.2-.2 4.6-.8 .4-.1-1.4-.8-.2 .3 .9-.5 .6-.3-2.1-.5-.5 .8 3.2-.7 .2-1-1.4 .3-1.8-1-2.3 .9-1.8-.4-1.2-2.5-.9-1.4-2.5 .9 2.5 2.2 .8 .4 1.2-1.5 1.1-.6 2.4-1.9 1.8-1.6 1.1-6.4 1.8-3.6 3.4-.9 2.2 .1 1.3 1.8 3.7-1.1 .5 1.4 .3 .2 .6-.8 .2 .8 .3 .6-.4-3.7 3.1-.3 1.7 .9-.3 0-.7 .2 .3-1.4 1.8 .8-.3-3.4 2-1.2 2.3 .4 .3-2.8-.8-.8-1.1 .2 1 2.8 1.4-1.4 .8-10.2 3.9-.7-.5 1.9-.7-.1-1.8-1.8-.2-2.2 1.7-2 3.6 .3 .7 1.4-1.1-.6-.4 .7-.4 0-.7 .8 .2 1.1-.7-.1 1-1.2 .3 .6 .3 3.1-1.7-5.1 3.2-5 5.1-.7-.3 .1 1 .5-.3-.5 1-4 5.6-2.3 1.6 .3 .3 1-.7-2.6 2.5-.4 1.1-4.5 2.4-3.9 3.4-.3-.3 0 .8-1.4 2.1-.6 .4-.7-.3 .7 .7-1.1 .4 .4 .6-10.2 5.6-2.1 2.3-.8 1.9 .2 .6 1.2 .3-.1-1.6 .3 .7-.4 3.2-.3 1-.4-.2 .3 .6-7.3 3.7-2.7-.6-1.9 .4-.1-.6-2 .8-1.5 5-2 1.8 .2 .9-1.4-1-.2-2.5-.1 1.9-1.1 2.5-.4-2.3-1.4-.3-3.8 1.5-1.5 1.4-.9 2.8-1.6 2.7-.5 3 .7 5.3 1 1.5-.5 .5 .7 0-.3 3.1-.6 1.2-1.1 .7 1.2-.3 .2 2.8 1.4 3.2-.4 1.5 1.3 3.5-2.4-4-.1 1.5-.5-1-.6 1 .9 1.7 2.8 1 .1 3.2-2 9.3-1.2 2.4-2.1 2 .9-.4-2 3.1-1 3.5-.5 2.7 .9 2.7-.9 .1-1.1 1.1 1.2-.9 1 .3 .3 14.6-.8 .3-2.3-.8-.2 .2 2 .8-2.8-.6 .4-.6-2.6 .2-1.6 1-.7 1.2 .6 1.8-4.1 5.1-1 2.7 .7 1.3 1.6 1.2 3.7-.3 .1 1.1 1.4 1.1-2.2-1.2-4.2-.4-8.1 2.4-3.2 3-.3 1.8 .7-.2-1.4 1.5 .2 2.3-1 1.8-4 2.4-2.5 .6-.4 .8-.8 .1-2.8-.8-4.3-3.4-6.2-7.7 1-.1-.6-.3 1.1-.3-.3-.3 .5-.3-1.2 .1-.3 .7 .1-.6-.6 .7-.9-2.4 .3-.8-.2 .3-.7-1.3 .4 1.4-1.1-2.5-1.6-8.8 .6 .3-.4 .3 .4 .9 .4-.5 .3 2.5-.2-2.2 .5 .6 .5 1.9-.5 2.2 1.4 .4 .6-.5-1.3-.5-.2-3.8-1.5-1.9-.5-1.8-.5-.2 .5 1.8-.8-1.6-.1-1 .9-.9-.6-.4 0 1-.6-.3-3.1-7.7 .3-.4-.7-.8-2-7.3-1.8-1.6-1.3-3.4-2.5-2.5-.2-.5 1.3 .2-.1-.7-1.3 .1-.2-.7 .6 0-.3-.4-.6 .4 .2 .6-1.1-.8-.7-3.1-.5 .3-3.6-8.5 1.5-.7-1.6 .2-1.6-7.3-.3-3.5 1-.3-.6-.8-.4 .7-.6-2.5-1.5-2.8-.9-2.9 1.1-.1-1.2-.8-.8-2.9 .5 .7 .5-.2-.9-1.4-.3 .7-.5-.1-.1-.8 .6-.4-.8 0-.3-1.5-.8 0-1.3-1.1 1.9-1.1-.3-.3-1.3 .7-1-1.1-.1-1.1-1.5-1.2 .7-1-.9-2.7-1.5-.9 2.5 .5-2.3-1.1 1-1.2-1.3 .5-.4-1.1 .3-.8 1.1-.4-1.6 .5-1.5-3.6-1.4-1.7 .3-.4-.8-.5 .5-1.8-.6 1-1-3.6 .3-.4-1-1.9 .1-.4 .9 .6-.8-1.1 .8-.2-.7-.1-.4-1.7 .1-3.4-.4-.7 .3-.7-1.1-3.2 .9 .3-1-1.5 .1-1.2-.6-1.1 1-.4-1.1-.6 .1-1.6-1.4-3.9 .5-.7-.4 .3-.3-.4-.2-1.8-.5-.4 .2-.9 1.4 .9 .1 .6 .2-1.2-1-.2-1-1.1 0-2.3 .5-.1 .9 .9-.7-1.2-.7-.1-.6-1.7 .1-1.5 .9-.5 .9 1.3 .3-1.1-.4-.8-1.2-.4 1.1-.7-.3-.3 1.4-.6-.9 .2-.2-2.3-.5 1.8-.6 .5-.2-.3-.7 1.5-.3-.7-.4 .1 .8-1.5 0-1.6-.5 .1 .7-1.3-.8 .7 .2-1.5 2.5 .4 1 1.1-.8-1.2-2.4-.6-.5-.7-.1-1.4 1.7-.6-1.1 0-.7-.8 .1 .9-.4-.3-.3-2.7 .5 .3 .1-1-.7 .4-.3-1.3 1.5-6.1 2-3.4 .3-2.8 .6-.4-.3-.9-.5 .2 .3-.8-.9 .4 .4-.9-.3-.4 .7-.7-.8 .1-.7-.8 1-.3-.5-1.2-1.4 .8 .2-1.3-.6 .9-.7-.1 1.6-1.3-1.1-1.1-.4 .3-.3-1.3 .8-.2-1.1-.4 2.4-.8-.1-.4-2 .8 .5-1 2.7-2 .9 0 3.2-1.5-2.7 .9-4.9 .1 .3-2.6 2.3-1.9-2.5 1-.5-.9 1.1-3 .8-.2 1.4 .7 .9-.9 1.3 .2 .1-.7-2.1 .3-2.4-.7-1.4 .7 0-.5-.9 .1 .1-1.5-1 1.4-1.1-.6-1.2 .2 .6 .4 .6-.4 0 .6 .8 .2-.1 2.1-1.8 1.4-.9-.5 .4 .4-.7 0 .3 .5-1 0 1.7 .3 .1 1.2-1.4-.9 .5 .9-1.2-.4-.2 .8 2.2 .2 1.6 2.5-1.1 2.5-1.6 1.7-.1 1.5-4.6 2.2-2.8 .7-1.2 1.2-4.3 1.4-2.1 .7-3.1-.4-5.1-3.2-3.5-3.4-2.9-4.6-4.6-4.8-.4-1.3-.7 .1-2.8-3.2-1.9-3.2 .7-1.7 1.2-.8-.1 1.1 1.7-.1-.5 1.2 .5 .8 3.5-.7 .6-.6-.1-.8 1.2 1.3 1.2-.6 .5-1 .7 .9 2.4-1.5 2.7-.1 2.8-4.7 1.7-.9 .1-1.8-.4-.4-.9 .8-.2 1.8-1.2 0-.8-.9-.2 .5-.8 .1-.4-.6 0 .9-3.9 .7-1.6 1.5-1.7-.4-4.8-1.6-6.3-4.4-1-1.4 .3-.6-.9 .1 .2-.8 .6-.1-1.1-.7 .2-.8-.7 .3-.1-.6-.5-.1 .8-.9-.5-.5 0 .6-.4 .1 .1-1.7 1 .1-.2-.6 2.7-2 2-.7-2.4 .4-.5 .7-2.3 .8-1.4 1.6-2.3-.5 1.7-.6-.8-.5 0-1.1-.5 .2 1.5-2.4 .4 .4 .6-.8 .1 .4 4.8 0 .7-5.1 .6 .1 .4 1.4 .9-1.2 .7 1 1.4-.3 1.2 .5 5 .1 1.9 1.6 3.2 .3 1.1-.4 .7-1.4 4.1-1.1 1.9-.2-.1 2.1 2.3 .7 1.3-.3-.1-.6 1-.8 1 .2 1.2-.7-1.3-.9-.2-1.6 1.5-1.3-1.7-3.8-.6-3.1-2.3-3.5 .3-3.9-.8-.5-1.4 .4-2.7-.5-1.7-2.7-.5-1.6 1.3-3.1 .4-4.3-1.2-1-3-.1-3.7-2.4-.4-1.1 1.2-4.3 6.2-5.9 1.6-3.2 3.1-2.6 1.5-.3 .9 .4 1.1 1.2 .8 2.8 1.4 .6 5.1-1.7 4.1-.1 3.9-1 .6-2.4 3.2-2.9 1.5-4 1.3-1.7 7.3-3.5 4.1-6.7 1.9-5.4 4.6-1.5 2.6-1.8-1-2.6 2.5-2.1 .2-1.1 1.2-.8 2-3.1 1 .1 3.2-2.6-1.4-.5-.3-.8 1.5-3.9-1.4-3.6 .8-1.6 1.8-1.7 1 .2 .6-1.1 1.5-.1 1.1-.9 1.6 .2 .2-.5 1.2-.3 .9-1.5-1.5-1.7-2.4-1.3-4-.2-.6-1.7 .7-3.5-1.2 1.2-2.7-.3-.3-.8-4.3-2.9-1.6-.1-2.1-1.6 .5-.8-.9-.8 .1-2.1 .8-2.1-.7-1.3 .3-3.9-.6-1.4-.3-3.6-.8-1.6 .7-2.5 2.1 0 1.1-2.7 3.6-1.5 1.1-1.7-.4-.7 .7-.6-3.5-2-1 .2-.3-2 1.2-1.2-.1-1-4.1-.6-1.1-.8-2-1.8 .4-1.4-.7-.7-2.4-.1-1 .4-3.1-1.1 1-1.5-.6-1.2 .6-2 1.4-.3 2.2-1.4 .3-1.1 1-.1 1.3-1.7-.1-1.4 3.9-.5 2.9 .8 2.3 0 .1-.8-1.8-1.2-.1-.6 3.6 1.2 1.1-1.1 1.2 0 2.3-1.3 1.2 .6 .1-.8 1.3-.4 1.8 .9 .5 1.2 .8-.9 2-.1 2.9 1.4 .5 2.4 1.6-.5 1.7 .6 1.6 1.5 1.1 2.5 1.9 .3 1 1.5 1.7 .2 .9 1.3 2.2 .4 1 1.2 .2 2.8 .6 .7 1.9 .6 .9 1.1 3 .4 .8 1.1 .6-.2 .5 2.5 1.6 .3 1.1-.6 1.5 .3 .8-1.1 1.7 .3 2-2.1 4.5-2.2 3.5-.4 1.8 .7 .7-.7-.1-.8 1.2-.5 5.1 2.5 1.6 .2 1.4-.8 1.3 2.3 2 1 .5 1.8-.5 .4-2.7 10.8-2.1 .2-.6 1.3-1.3 .6 .1 1.5-2.2-.2 .3 3.1-.7 .3 .1 1.1-1.1 1.2-3.1-.1-2.7 .6 1.2 4.9-1.3 .1zm191.3 273.4l .4 .3-.4 2.9-.7 .5-.3-.8-.3 .3 .3 1.3-.7-.1-.3 1 1.2 .6 .7 4.8-.7 1.5-.6-.5-.6 .4 1 1.2-.5 .4 .3 1.5-1.7 1.9 .5 .6-.7 .8 .1 1.4 .2-.8 .6 .5-.4 2.7-1 .9 .2 .5 .5-1 .4 .2-.5 2.4-1.3-1.3 .2-.6-1.2-1.1 0-1.4-.6-.4 .5-1.1 .7 .8 .1-3.7 .5-1.3 .5-.1 .2 .7 .8-.5-.5-.8 .5-.5-1.1-.8-.2-3.3 .8-1-.7-1.9 .8-.8 .3-2.1-.4-.2 .6-1.8-.3-2.8 1.2-2.9 1.2-.5 .7 2.4-1.3 .9zm17 86.4l-.1 3-.6 .2-.3 .8-1.1-2.4-.9-1.1-.8 0-.1-1.5 .4-.9 1.8-1 .8 .5zm-21.2 -50.7l .2 1.3-.7 .8 .5 .6-.5 .8-2.1 .1 .4-1.5-.6-.5-.1-1.6 .7-1 1.3-.7zm-69.4 -148.8l 1.1-2.4 .1 3.4-1.2-.1zm83.1 187.1l .4 1.2-1.4-.1-.7-.9 .8-1zm-9.5 -17.1l .4 1.2-.4 .5-1-.2-.4-1 .6-.8zm14.1 24.9l-1.5 1.7-.4-.7 1.4-2zm-3.2 -9l-.7 .6 .4-1-.7-.1-.3-1.1 .7-1.1zm-14.4 -46.2l 0 .7-1.1-.1 .5-1.9 .8 .7zm4.6 -8.1l .1 .9-1.5-1.1 .9-.8zm-67.3 -135.1l .4 .2-.2 1.7-.8-.5zm-98.8 89.2l .2 .5-.5 .3-1.1-1 .3-.5zm170.2 97.8l .5 .4-.9-.1-.6-.6 .2-1.3zm-9.2 -65.6l-.6 2.5-.1-2.3zm-58.9 -117l .6 .6-.7 .4-.4-.7 .1-.5z",E2="M536.2 486.4l-2.3-5.1 1.1-1.4 2.3-.2 3.9 3.3 1.8 4.2 4.5 .1 5.4 3.2 1.5 4.9 3.2 2.7 6.3 .3 2.2 1.6-57.7 0-3.4-6.4 1.6-1.1-1-1.8-.9 .5-2.3-2.5-8.4-3.8-2.9 .1-1.3-1.7-1.1-6.2-2.8-.8-7.8-9.6-5.7-.7-4.2-4.4-9.2-6.4-5.5-8.6 0-4 3-1.4 2.5 .2 3.9 1.2 3 2.8 4.5 .6 7.8-1.5 3.7 1.4 4.1-1.8 5.6 4.4 1.5 4.6 3.9 1.3 .1 3-1.2 1.6 1.1-1.1 .7 1.3 5.3 1.7 1.8 2.5 13.7 6.1 3.4 2.9 .6 4.7-.5-1.3 1.1-.5 1.1 2.6-.1-1.8 1.2-.7 3.4 5.6 5.5 2.7zm33.6 12.7l .1 .9-2.2 0 .9-1.9zm2.6 -2.5l-.9 1.8-1-2.9zm4.3 -1.7l .5 1.2-1.5-.9zm1.9 -2.2l-.1 .9-1.4-.6zm-7 .7l-1.4 .1-.2-1.3 .8-.4zm-5.3 3.7l-.5 1.5-1.7-1.1-4.7 .7-2.2-1 1.3-1.3-.6-2.1 .9-.5 1.1 1.6 2.2-.3zm1 -2l .6 .9-1.1 .4-4.3-2.1-2.3 .4 2.4-2.3zm14 -5.1l-.6 2.5-2.7-.8 1.7-1.9zm7.1 -.1l .2 2.4-1.2 1.5-2.1-1.5 .4-1.4-2.4 1-.8-.9 1.5-1.7 3.2-1zm-30.5 2l .1 3.8-1.3 .7-2-2.1-.5-4.1zm.3 -1.7l-.2 1.3-2.2-1.7-3.3-.5-1.3-1.8 6.4 .6zm-55.4 2l .4 .7-2.1-.3zm44 -10.3l .9 1.4-.7 2.5-3.1 .9-1.5-2.2 .2-1.9 3.2-1.6zm-61.5 5.6l 0 1.6-3.2-2.2 2.5-.5zm-12.1 -2.6l-2 1-3.9-2.7-3.9-.7-1.4-2.4 1.1-.3 .1-1.3 1.8 .3-.4 .9 3.5 1.2-.3 1.2 .7-.5zm-21.2 -44.1l-.7 .9-.7-1.2zm3.1 -2.8l 0 1.6-1.8-1.5zm128.4 58.1l-1.2-.9 1-.4zm-.9 -2.3l-.6 1.2-1.2-2zm-97.9 6.2l-2.7-2 2.7-.4 1.3-1.8 1.9 .8 2.8 3.4zm63.3 -77.5l 3.7 .6 2.8 3.9 7.4 4.5 6.5 8.7 1.2 7-1.7 7.9 2.2 3.2 0 8.4 2.9 3.1 1.8 .1 2.8 4 4.8 9.2 .5 3.7-2.3 .3-.8-1.5 1.2-1-1.3 .7-1.3-1.8 .8 2.7-4.4 .6-2 1.2-.4 1.6-2.2-3.4-9.6-3.3-2.3-2.5-5.5-1.8-2.5-1.9-1.7 .2-1.4-2.5-7-2.8 1.1-2.3-1.3-3.7-3.8-4.4-3.4-1.9 .5-1-2-.2-.1-1.4 2.3-.8-3.5-1.5-1-2.1 .9-3.5-.8-.7 1-.9-.9 .1 .1-1.8-3.8-3.6 .9-1.9-1.4-8.3-.5-2.8-3.3-4.8 .1-4.4 1.5-.2 1.7 2.2 3.4 .7 1.4-.8 1.6 3.4 3.4-.6 .3 4.3-1.4 2.3 2.3 2 1.6-2.5 4.1-2.2 1.7 1.8 1.9 .1 3.2-5.4zm33 44.6l-.1 1-1.1-.3 .4-2.1zm-56.6 -30.2l-.1 2.6-1.4 .1-.3-2.6zm-6.5 -12.1l-2.2 1.7-1.4-2.3 2.7-.8zm-66.3 -302.4l-3.3-1.9-1.2 .9-3.3-1.1-5 .8 2.9-5.2-2.1-3.1-1.1-.4-1.9 1.6-.6-2.3 2-2.4-1.5 .4-1.4-1.6-4.7 1-.1 1.7-1.9-.1-.6 2.5-1.4 .7-7.4-1-2.3-1.9-3.5 2.8 .9 1.6-4 3-.5 2.4-5.9 .7-1.4 1.1-1 3.9-6.1 3.5-.4 1.1 1.3 .9-1.8 2.1-3.2 1.2-.9-1-4.4 2.3-3.1-1.5-.2-1.4-4.3-1.6-2.7 2.1-4.9-1.4-2.3 .4 1.2-2.3-6.5-1.1-7.2 4.7-5.4 7.7 .5 2.7-1.3 .4-2.1-3 1.1-4.4-.6-2.1-2.7-1.4-5.9 2.6 .1 1.2-3.5-.4-1.3 1.5-4.4 .3-.1-.7-2.6 .5-6-3.6-1.6 .1-1.4 2.8-2.9-1.2-.6-2.1-1.1 1.2 .7 2.1-1.6 .6-3.9-6.1-.9 1.2-6.2-.3 .4-4.3-1.3-.5-2.9 1.4-4.6-2.5-3.1-2.8-1.6-4.4-2.1-.3-3.3 1.9-1.5-.3-4.4-6-1.3 .6-2.8-1.1-3.7-3.6-4.8-1.8-1-3.8-5.6-1.1-1.2 1.3-1.5-.6-.4 3-1.6 2.1-1.5-.1-1.5-3.3-4.6-2.8-5-1.4 .6-2.3-.9-1-3.9-2.3-3.1 .3-2.1-1.2-3.2-5.8-.8-.3-1.8 2.7-2.1-.6-.5-2.8 1.4-1.4-1.7-2.3 .9-2.7-3.4-3.7-.8-4.2 3.9-1.5 .7 2.5 2 1.6 4.5-3.4 1.4 .8 2.1-2.7-3.3-3.7 1.4-3.6-4.2-.5-2.1-1.4-.2-3.3 1.3-.1-1.4-4.4 .6-.9 5.4-.1 1.7-2.6-.3-3.1 2.2 .2-.1-1.5 1.9-1.9 2.1-.2 3.1-11.1-.4-1.9-2-1-1.3-2.3-3 .6-4.7-2.5-2.2 2-5.3-.3-6.5 4.3-6.7 .8-.5-2.5-1.4-.9-5.8-2.1-1.8-4.7-7.7-3.7-2.7-4-3.3-.1-.8-2.7-2.8-1.2-2.6 1.1-.8-1.5-3.1-.3-1.6-2 4.1-1.7 1.8 1 3.2-2.2-2.9-2.9 .9-2.3-1.7-4.4 .6-5.4-5.3-3-2.3-.1-1.1 1.9-2.5-1.1-1.1-3.8 1.7-1.4-2.2-3.7 .5-2.9 2.3-.3 1-1.6-.8-3.2 2.1-3.2 3.5-.3 4.2-3.2 1.7 .2-.1-2.6 3.8 1.1 4-2.5 1.1 4.8 6.2-1.9 .8 1.3 3.3-3.5 2.7-5.5 13-.2 3-3.1 .1-1.5 3.2-2.1 11.6-4.8 1-1.7 4.1-.4 0-4.1 359 0 0 253.2-1.6 .6 1.3 .7-1.3 1 .2-.8-3.1-1.9-5.2 1.9-1.3-1.5-3.6-.6-.2-1.7-3.7-.4-.7 .8-.7-3.7-2.2-2.7 2.3-5.7-4-1.1-2.7 1.6-1.9-1.4-3.2 1.7-4.2-1.5-3.9-3.7-.9 1.8-3.9 2-.7 1.3 .7 2.2-1.3 1.7-1.8 .1-2.3 2.6-1.6-1.7-1.8 .8-1 4.3-4.6-3.4-1.2 3.3-2.9-2.5-2.8 5.7-7.7-3.6-2.4 5.5-2.9 0-1.4 1.2-2.5-1.1-1.7 3.6 4.9 8.2-.7 .9 .2 3.5 1.6 1.1-.7 1.4-3.2-1-3.4 1.3-3.2-7.8-5.3 5.1-3.6-.4-2.2 1.7-1.1-1.5 .5-1.5-2.6-.6-.7-4.6-10.3-.1 2-5.1-1.1-3.4 1-2.8 1.6-.2-.8-1.8-2.2-.7-1.3 1.2-4.7-1.1-.1-3.2-1.6-1.6 .8-1.2-1-2-1.7-.3-.4-2.3 2.2-2.9-3.4 1.4-6 .5-5.6 4.3-1.5-1.1 2.2-3.2-1.5-3.9-1.7-.2-.2-4 2.7-1.9-1.3-2.9 1-2.6 1.4 .3 1.5-1.7 .6-4.4 2.2 .5 1.8-4.1 2.2-.7-2.2-3.3 1.8-1.2-.9-1 .2-7.8-2.7-11.1-3.2-.8-.1 1.9-1 .4-3.2-5.8-.2-2.4-3.1-2.6-1.6 .3-1.5-2.1-1.7 0-.5 3.3zm-83.3 10.8l 2.3-.4 4.9 1.4 2.7-2.1 4.5 1.8-.8 1.3 1 .9-.2 3.3 1.7 1.1 3.7-.1 1 2-1 2.8 1.4 2.9-2.2 .3-.1 1.1-.8-.7-3.7 1.2-1.3-.9-1.4 1.5-7.2 .7-4.7-1.5-2.6 2.3-3.8 1-6.1-1.8-3 .7-2.5-2.1-.7 .6-1.4-3.7 2.9-1.9-.5-2.7 6.6-9 4.1-2.8 3.8-.9 .9 1.3 3.7 .1zm-426.4 18.8l .8 1-1.4 .6zm-.5 -10.7l 2.1-2.5-.1 .8 2.4 .3-1.2-.3 1.1-2.2 1.6 .7-1.4 1 1 .7-.4 1.2-1.7-.7-.1 .9 1.6 .4-1.2 .7 .6 1.4-2.9 4.1-1.5-.9 1.3-4.7zm1.1 15.9l 1.7 7.2 5.4 8.8 13.8 7 3.7 .3 1.7 1.6 7.6 15.2 3.9 1.8-.8 3.3-7.4 10.3-7 4.4-5.5 8.5-1.1 .7-3-1.1 1.2-2.5-.7-.5-5.2 4.3-3.2 7.2 .6 10.3-1.8 .8-6.4-.6 0-85.4zm22.4 66.2l .4 1.7-4.5 4.2 .4-2.8 3.7-4.1zm176.2 -257.8l-3.6 .2-.9-2-1.6-.5 .1-1.5 4.6-3.3-1.3-.6 .8-.4-3-3.5-1.5 2.2-6.3 2.8-3.6-2.3-.8 2.5-1.2 .3 .3 5.2-7.6-.2 3.7 .6 .5 1-2.2-.2 .8 2.8-1.2-1.5 .2 1.4-.6 .8-1.2-.5-1.7 4.1-8.5-1.9-2.6 .9-2 4.3 3.2 1.5 .1 2 4.4 .6 .6 1.9-1.3 .7-.5 3.5 2.7 5.3-6.9 8.5-1.1 4.6-2.9-1.6-2.9 1.1-2.4-3.1-5.7-.5 2.5-8.4-7.6-4.7-3.1 .1-12.5-12-2.1 0-14.2-15-1.2-1.9 .1-5.9-1.6-1.2-1-3.2-.6-5.9-3-2.7-3.2 1.3-3.1-1.3 59.4 0 .8 8.8 12.8 .7 1.8 2.6-1.9 2.9 4.6 3.6 1.7-.2 0-4.3 5.4-3.6 .4-2.3 3.9-1 2.6-2.5 3.1-.4 5-4.3 7.7 0-2.4 .7-.5 1.5-1.8 .3-5.6 4.7 2.9 1.8 2.4-.7 .7 3.3 4.2 2.1 .4-1.1 .6 1.1 1.5-.1 .3-3 1.8 .4 1.1-3 1.7 5 3.1 .3-.2 2.6 1.9-.9 3.3 3 5.1 1.1-4 1.8-1.9 2.1-2.8-1.5 .2 3-2.3-1.1-2.4 1.8 .5 1.1-1.9-.2-1.5 1.3-.7-1.6-1.3 .7-2.7-1.9zm2.1 2.8l .8 0-.6 2.2-2.2-.1 0-3.6zm97.8 -28.4l-.3 1.9-1.7-1.9-102 0-5 4.3-3.1 .4-2.6 2.5-4 1-.3 2.3-5.4 3.6 0 4.3-1.7 .2-4.6-3.6 1.9-2.9-1.8-2.6-12.8-.7-.9-8.3zm-99.9 25.6l-3.3 1.6-2.3 2.6 .7-1.7-5.3-2.9-5.4 .7-.5 2.8-1 .3-.9-1.4-1 2.2 .2 4.4 9 .2 .8-.9 .2 1.4 2.8-.9 1.5 .6 1.4 2.7 2.3 0 1.4-1.6 4.1-1.1 .4 2.2 2.4 .3-.1 2.4 3.4-1.1 1.8 2.6 1.9-2.1 8.5 .4 4.8-1.2-.2 3.5 2.2 3.3-1.7 1.4 1.3 4 2.3 .9 1.1-1.9 2.3 .1 5.4 3.1-.7 5.3 1.7 4.4-1 1.8 3 3.4-1.1 1.2-2.1 1-2.5-2.3-3.8-.6-6.9 2.6-1.3-.7 1.9-2.2-5-.8-5.9 3.1-1.7 2.6-4.5 .6-5 3.4-2.1 0-2.1-5.4 2.8-11.4-3.7-.7 1.5-4.4-4.3-3.4-3.2 .7-2.5 3.8-3.5 2.2 .9 3.4-1.6 2.2-2.6-1.3-4.3 .1-1.8 1.7 .3 3.1-1.5 1.5-4.5-3.4 .2 .8-.8-.8-.3 1.1-1.6-.5-4.6 2-.2 1.3-3.1 .8-2.4-2.7 .9-4.9 4.3-5.8 1.4-.5 1.6-3.5-2.7-4.8 .5-3.5 1.3-.7-.6-1.9-4.4-.6-.1-2-3.2-1.5 1.2-3.5 3.4-1.7 8.5 1.9 1.7-4.1 1.2 .5 .6-.8-.2-1.4 1.2 1.5-.8-2.8 2.2 .2-.5-1-3.7-.6 7.6 .2-.3-5.2 1.2-.3 .8-2.5 3.6 2.3 6.3-2.8 1.1-2.1 3.9 4.4-4.6 3.3-.1 1.5 1.6 .5 .9 2zm-5.4 4.5l 2.2 1-1.4 .7zm464.3 301l-3.8-2-.4-1.6-1.1 1.8-1-.1-2.1-2.8-.9-4.6-1.5 .2-2.3-3.8-1.2 .6-6.8-4.8-4.4-6.5-1.2 .6-2.9-1.7-1.5-1.9 .9-2.5-1-1-5.3-.5-12.1-5.2 2.7-3.1-1.6-2.6 2.9-.9 5.1 .6 2-3-.5-1.6 1.9-1.7-.9-2.4-3.3 0 0-1.8-4.2-.7 2.7-3.5-7.3-3.3-3.6 2.3-1 2.9-3.3-1.7-4.1 .1-5-4.9 1.5-4.9-.7-2.2-1.2 .7-.7-1.8-.4 2.3-1.2 .5-1.3-3.3-7-6 1.2-.4 2.4-5.5 7.5 3.6 3.1-5.7 2.8 2.5 1.2-3.3 4.6 3.4 1-4.3 1.8-.8 1.6 1.7 2.3-2.6 1.8-.1 1.3-1.7-.7-2.2 .7-1.3 3.9-2 1.1-1.9 3.7 3.8 4.2 1.5 3.2-1.7 1.9 1.4 2.7-1.6 4 1.1-2.3 5.7 2.2 2.7 .7 3.7 .7-.8 3.7 .4 .2 1.7 3.6 .6 1.3 1.5 5.2-1.9 3.1 1.9-.7 .8-.4-1.2-1.8 .5 .4 .8-2 2.8-2.3 0 .3 4.3-2 1.7-1.7 0 .8-1.3-1.5 .4-.1 1.2-2-.2 1.4 .9-.9 .6-1.3-1.8-1.9 .4 1.6 .9-.5 .9 1.8 2.7-2.7 .7 .6 .9-1.2 1 .8-.3-.5 1.7 .9-.3 .4 2.4-1.3-.2 1.1 .9-2.3 .7-2.1 3.6-.8 .6-.2-1-1.6 1.9-1.4 4.9 1 4.6-1.9 4.4 2.5 4.4 .2-1.3 5.1 6.2 2.4 .4 1.3 1.8 .9-1.1 1.6 2.2-1 1.2 1.2 2.3-2.9-.4 3 .8 4.1 4.2 5 2.7 1.6 2.2-.7 .8 1.1-.5 0 98.2-2.3-1.5 2.3 2.1 0 5.8-5.9-4 5.8 5.7 .1 2.6-8.3 4.7-5.2 7.9-4.7 1.4 2.7-2.3-1.5 .4 .8-1.6-2 .2-.2-13.1 .3-1.7 2.1-1.5 .9 1-.3-1.4-4.9-3.1-2 1.5-1.6-3.7-1 .1 1.4-1.7 3.9-.7 2.6-3-1-2.3 .7-1 3.4 1 1.1-2 4.5-1.5 2 2.4 .6-1.1 3.4 1.3-.6-4.1-4.6-2.6-.3-3.5-.9-.8 1.8-.9 .8-2 5.8 .4-1.1-4 1.4-.2zm-29.8 89.6l .1 5.2-3.2-4.7 2-1.5zm18.7 -154.1l-.1 1.5-2-1.6zm-3.2 -.5l .7 1.2-1.5-.7 0-1.1zm8.4 -3.7l-.1 1.4-1.3 .7zm.1 -2.8l-2.2 2.7 .4-3.3zm5.8 133.3l-1.4 .2 1 4.2-5.7-.6-.8 2-1.8 .9 .9 .8 .3 3.5 4.6 2.6 .6 4.1-3.4-1.3-.6 1.1-2.4-2.4-4.1 1.5-1.1 2-3.4-1-.7 1 .7 2.6-2.8 3-3.4 .4-.9 1.7-3.4-1.7-4.1 .4-1.2-1.4-.4 2.3-2.4 1.1-2-1.5 .7-1.7 1.6-.4-.7-4.5-2.4-1.1-1 4.2-1.7-.5-1.2 1.2-1.3-.8-.9-4 1.2-1.3-1.4-1.9 1.5 .1-2.1-2.3-1.1 .9 1.1-1.2-1 0 .2-.9 1.2-.6-1.3 .4-1.4-1.4 1.2 3.5-4.2-7.5 .4-4.3-4.2-2.9-.3-4.5-2.6-3.6-.6-3.7 3.7-1.5-.9-.8 1.9-1.6 2.5-6.6 8.8-4.9 3.5 .9 3.7-1.5 4.9-.2 3.1-1.6 2.6 .4 1.3 2.2 1.5-2.2 2.5 3 2.4-1.2 3 .6 2.3 2 2.3-.3 .8-2.1-2.9-4 2.6-.5 .5-1.9 2.5-.1 1-2 4.6 3.3zm-40.9 24.3l-.1 .9-1.2-1.1zm-4.4 -8.3l-.2 1.5-.6-2zm-611.9 -201.1l .9 1.7-1.2 7.7-2.5 1.6 0-14.9 1.4-2.6 1.1 0-1.2 5.6zm580.1 47.5l 7 6 1.3 3.3 1.2-.5 .4-2.3 .7 1.8 1.2-.7 .7 2.2-1.5 4.9 5 4.9 4.1-.1 3.3 1.7 1-2.9 3.6-2.3 7.3 3.3-2.7 3.5 4.2 .7 0 1.8 3.3 0 .9 2.4-1.9 1.7 .5 1.6-2 3-5.1-.6-2.9 .9 1.6 2.6-2.7 3.1 12.1 5.2 5.3 .5 1 1-.9 2.5 1.5 1.9 2.9 1.7 1.2-.6 4.4 6.5 6.8 4.8 1.2-.6 2.3 3.8 1.5-.2 .9 4.6 2.1 2.8 1 .1 1.1-1.8 1.9 2.9 2.2 .4 .1 28.2-4.6-3.3-1 2-2.5 .1-.5 1.9-2.6 .5 2.9 4-.8 2.1-2.3 .3-2.3-2-3-.6-2.4 1.2-2.2-1.9-.3-1.1 2.9-1.6 1-2.2-.7-3.1 1-3.1-2.2-1.7 1.3-2.2-1.3-.9 1.5-1.5 0-3.6-3.2-1.1-.9-1.6 .6-1.4-5-.7-.8-2.1-3.8-2.8-1.2-6.9 .2-5.4-8-5.7-4.5-5.8-1.5 .8-7.6-.8-.8 1.1 .9 .8-1.6 .8-1.1 4-2.4 .6-1.9 2.6-1.2-.2-.2-1.6-7.2-2.6-1.9 2.8-1.6-.3-.5 2.4-4.1 3.2-2.9 4.3-3.4-1.1 1-4.6 1.8-2.7-.6-3.8-1.8-1.2 2.3-3.6-.6-3.1 1.1-2.2-2.7-4.7 .8-2.6-5-.2-1.4 2.1-3.6-.1-1.7-2.9 1.4-6.3-3-2.7-2.2 2.4-.9-1.6 1.5-5.9 4.7-2.3-1.8-.2 1.9-6.1 1.5-.3 3.5-3.9 2 5 3.2-1.4 3.3 .8 .6-1.2-1.6-1.3 .5-4.2-4.9-8.2 2-3.8 1.8 1.3 1.8-1.2zm-282.2 -253.4l .3 2.2-4.1 .4-1 1.7-4.9 1.3-9.9 5.6-.1 1.5-3 3.1-13 .2-2.7 5.5-3.3 3.5-.8-1.3-6.2 1.9-1.1-4.8-4 2.5-3.8-1.1 .1 2.6-1.7-.2-4.2 3.2-4 .6-1.7 3.1 .9 3-1.2 1.7-3.8-.2-3.4 1.4-7.1-.7-2.2 .5-1.1 1.9-1.8-2.6-3.4 1.1 .1-2.4-2.4-.3-.4-2.2-4.1 1.1-1.4 1.6-2.3 0-1.4-2.7-1.5-.6-2.8 .9-.2-1.4-2.5 1-7.5-.7 0-4 1-2.2 .9 1.4 1-.3 .5-2.8 5.4-.7 5.3 2.9-.7 1.7 2.3-2.6 6.6-2.6 2.7 1.9 1.3-.7 .5 1.7 1.7-1.4 1.9 .2-.5-1.1 1.6-1.4 3.4 .4-.5-2.7 2.8 1.5 1.9-2.1 4-1.8-5.1-1.1-3.3-3-1.9 .9 .2-2.6-3.1-.3-1.7-5-1.1 3-1.8-.4-.3 3-1.5 .1-.6-1.1-.4 1.1-4.2-2.1-.7-3.3-2.4 .7-2.9-1.8 5.6-4.7 1.8-.3 .5-1.5 2.4-.7 94.3 0zm-300.7 42.7l 10.3 .3-4.5 .1 4.1 1.7 .8-7.4 3.1 .9 5.1-.5 1.8-.9 1.5-3.1 7.1-3.1 8.5 1.8 2.9-2.1 6.3 2.2 1.7-1 .9 4.6 8.1 4.1 .3 1.6 1.5 .9 4.9 0 5.1 3.2 .7 4.8 5.6 3.5 2.5 5.9 9.1 1.4-.6 7.2-1.4 2 1 1.3-.3 4.8-2.7 3.5-1.6 6.4-1.8 2.2-3.1 1.3 1.7 3.1-2.8-.3-2.1 2.1-1.1 7 4.4 2.4-5.2 5.7 1.2 11.8-1.8 10.5 9.8 3.1 .9 5.3-.6 2.3-13.5 12.2 4.8 7.6 1.7 7.4 3.3 5.1 5.7 2.7 1.9 2.8 2.3 0-.8 10.6-1.3 3.1 1.8 1 3.5-.2 1.5 2.2-1.1 .6 0 2.7-1.9 3.3-4.8-.8-4.2 .6-1.7 .6-.6 2-1.7-.4-3.9 1.6-1.7 5.5-1.3 .6-1.4 6.7-3 2.8-9.3-4.3-.6-2.6-2.1 .7 .7 1.4-2.2-1.6-.9 .7-3.8-.7-5.3-2.6-5.1 .1-2.5-2.8-4.8-1.4-3.2 .5-2.2-2.5-2.5 .4 .1-1.5-5.2-1.4-1.2-4.6 .7-1.1-1-3.7 .1-8.5-1.2-.3-.4-1.9-6.1-2-6.9 1.7zm5.5 143.8l .7 .8-2.9 2-1.8 .9-1.5-.5 0-3.4 1.4 .9zm607.2 216.7l-5-7.5-.1 2.5-4-1.4-.6-1.4 1.1-1.2-.8 .8 0-1.6-1.3 .1 .5 1.5-2.6-3.1-.7 .1 .8 1.3-4.3-2.8-4.5 2.2-4.5-.5-1.4 1.3-1.7-.5 .7-12.2-4.3 .4-1.2-1.3-.4 1.5-3.8 .5-3.9 3.4 2.2 3.3-1.4 5.8 1.5 6.5-5 12.9-.2 6.6-1 .1-2.3 5 .8 2.3-1.8 .4 1.5 1.5-1.2 2 .2 4.5 2.9 5.2-1.1 .9 .3 1.5 2.7 .2 1.1-1.4 4.4-.7 2.3 9.5 2.6 2.7-.3-1.7 .7 .1 1.5 2.4 3.2 11.5 2.1 3.7-2.1-.8-.8-4.1-1.6 .7 0-3.6-2 1.2 .8 2.8 3.8 4.5 1.7 0 .3-1.1 2.7 3 2.7 1.1 5.5-.6-.9-1 3.9 1.2 3.2 4.3 4.4 2.9 0 2.3-3.2 5.4-1.9-.1-1.7-1.8-4.1 2.2-1.8 2.4-2.1-1.9 1.4-2.3-.3-4.3-3.4 .6-1.6-3.4-1.4 .8-3.4-.7-1.9-2.2-1.3 .2-.3 3.6-6.5-5.4 .6-3.5-2.7-.7 .5-2.6-.7 1.1-.7-1.1-.4 1.6-1.3-.5-1.5-4-2.3-1.8-.5 1.1-.8-.3 .3-2.9-2.3-1.5-2 .6-1.2-3.8-1 .4 .3-1.4-3 1.2 .1 2.4-2.1-.9-1.3-6.9 2-4.6-.8 .2 .7-.7-1-1.8 1.5-5 1-.3-1-.5 2.8-9.1 0-6.2 5.7-7 2.6-7.5 2.2-3.1-1.8-2.8 .2-1.6-1.2 .3-1.2-6.2-2.6-1.7-2.2-4.3-.1-1.8 1.1-1-2.2-8.8-2.3-2.8-5.6-3.5-4.6-5.5-1.5-4.1 1.3-2.7 1.5 .3 .1-1.5 2-.2-1.1-9.7 3.3-1.3 .9-4-1-1.2-2 2.9-3.4-5.8 .5-2.4-11.1-10-1.3-1.9 .8-2-2-4.6-1.9 .5-2.2-3.5 2.2 .6 3-1.6-1.8-4.7 1.8-2.9-1.1-3.9 .8-2.5 2-1.3-.1-2.3 3 1.6 3.8-.7 3.4-2.3 1.2 .7 1.2-1.2 .5-4.1 2.9 .2 2.6-1.7-1.5-3 3.1 .6 3.4-2.5 3.1 2.5 2.2-2.4 3.1 2.9-1.5 6.1 1.7 2.9 3.6 .1 1.4-2.1 5 .2-.8 2.6 2.7 4.7-1.1 2.2 .6 3.1-2.3 3.6 1.8 1.2 .6 3.8-1.8 2.7-.7 4.7 3.1 1 2.9-4.3 4.1-3.2 .5-2.4 1.6 .3 1.9-2.8 7.2 2.6 .2 1.6 1.2 .2 1.9-2.6 2.4-.6 1.1-4 1.6-.8-.8-1.2 1.8-1.1 6.3 1.2 1.7-.8 7.2 8.2 4.9 2.7 1.3 12.7 3.9 3 .8 2.1 5 .7-.6 1.4 .9 1.6 3.2 1.1 0 3.6-1.5 1.5 1.3 .9-1.3 2.2 2.2 1.7-1 3.1 .7 3.1-1 2.2-4.4 3.8-1.3-2.2-2.8-.4-2.9 1.6-4.9 .2-3.7 1.5-3.5-.9-6.3 2.8-2.7 2.3-2.3 6.4-1.9 1.6 .9 .8-3.5 1.1 .4 4.1 2.6 3.6 .3 4.5 4.2 2.9-.6 3.7zm-38.1 77.9l-1-.8 .6-2.1zm-18.6 -17.4l-1.6 2-.5-5.8 2.2 1.3zm20.9 -26.3l 0 1.8-1.5 .8-.5-2zm-.7 -2.8l .9 1.7-1.5-.6zm31.7 -31.6l .6 2-.9-.5zm-2.7 -4.4l .6 1-2 .2-.8-2.4zm-143.1 -124.1l 1.1-2.6 2.8 2.5 1.1-.5 .4-3.1 1.6 .1 .3-1.1-1.9-7.1 1.1-1.6-.5-2.4 2.3-.2 .5-4.2-.1-4.7-1.9-5.5 1.8 1.5 3.2-.9 5.5 1.5 1.4-6.9 4.2-10.3-.5-1.5-1.8-.7 .4-2.8 4.5-5.3-.4-2.6 1.7-2-1.8-3.2 .6-4.8 3.3-1.5 8-8.9 6.7-2.3 2.3 2.4 3.3 .8-4.1-6.8 3.8-4.7 1.4-.1-.8-4.5 1.4-1.4 .7-3.5 7.7 4.6 .2 2.4 3.2 5.8 1-.4 .1-1.9 3.5 1.1 2.8 13.2-.6 5.4 .9 1-1.8 1.2 2.3 3.1-.9 1.1-1.4-.2-1.6 3.9-2.4-.3-.6 4.4-1.5 1.7-1.4-.3-1 2.6 1.3 2.9-2.7 1.9 .2 4 1.7 .2 1.5 3.9-2.2 3.2 1.5 1.1 5.6-4.3 6-.5 3.4-1.4-2.2 2.9 .4 2.3 1.7 .3 1 2-.8 1.2 1.6 1.6 .1 3.2 4.7 1.1 1.3-1.2 2.2 .7 .8 1.8-1.6 .2-1 2.8 1.1 3.4-2 5.1 10.3 .1 .7 4.6 2.6 .6-.4 1.8 1.4 1.3 1.8-1.8 3.6 .4 5.3-5.1 1.5 2-1.8 3.2-3.3 1.9-1.9 6.1 1.8 .2-3.6 1.2-1.7 2.1-.8 5.5-2.3-1.5-3.4 2.5-3.1-.6 1.5 3-2.6 1.7-2.9-.2-.5 4.1-1.2 1.2-1.2-.7-3.4 2.3-3.8 .7-3-1.6 .1 2.3-2 1.3-.8 2.5 1.1 3.9-1.8 2.9 1.8 4.7-3 1.6-2.2-.6 2.2 3.5 1.9-.5 2 4.6-.8 2 1.3 1.9 11.1 10-.5 2.4 3.4 5.8 2-2.9 1 1.2-.9 4-3.3 1.3 1.1 9.7-2 .2-.1 1.5-1.5-.3-1.3 2.7 1.5 4.1 4.6 5.5 5.6 3.5 2.3 2.8 2.2 8.8-1.1 1 .1 1.8 2.2 4.3 2.6 1.7 1.2 6.2 1.2-.3-.2 1.6 1.8 2.8-2.2 3.1-2.6 7.5-5.5 6.6 .1 4.8-2.4 5.4-2-10 1 .2 1.2-2.4-.7-.4 1.7-.8-.9-2.8 1.2-2.1-1-1.5 1-1.1-.8-2.6 2.1-1-1.6-.6 .3-1.4-1.7 2.5-1.1-1.5 1.3-1.2-2.1 .2 2.2-1.9-1.4-1.8 .9-1.6-2.3 .2 2.2-1.7-1.5-1 1.3-1.3-1.2-.5 .7-2.5-1.1-.5-1-5.8-5.2-6.9-1.1-4.8 0 7.5-1.7-6.5 .4-2.3-3.6-6.5 .7-1 1.2 .9-1.2-2-1.3 1.2-.9-2.1-2.2-13.4-2.4-2.9 .3-5.9 1.3-1.3-4.8 1.6-3.1-5.8-.5-2.3 1.3-.4-1.7 .5-3.8-4.9-.7 1 1.3 .9-.7 1.6 1.1 2.5-2.5 6.7-3.1 1.7-2.4-1.4-.7-2.2 .7-.9-1.5 .8 2.5 4.8-2.6 1.6-1.6-.8 1 1-3.4 2.7-1.1-1-.5 4-3 3.5-1.7-.1 .5-5.8-1.6 5.3-1.2-.4-.6-2.8 1.6-1.5-1.2-.3-1 4.9-2.5 .5 .6-.9-.9-1.3 1.1-1.4-.9-1.1 1.5-1.9-1.7 1.4 .3 1.7-1.7 2.7-1.7-.7 2.3-3.6-2.8 3.4 1.3-2.7 .3-5.7-.8-.1-.3 3.9-.1-1.2-1.4 .9-1 3.2-2.4 1.6-.2-7.8 .9-.4 .2-5 1-.7-.4-3.3 1.1-.2 0-1.8 .6 .3-.8-3.7 .8 .1-2.8-6 .5-1.2-1.1-2.3-1.3-.1 1.2-.9-4.1-5.5 1.7-.3-1.8-1.6-1.5 .2-.3-7.4-.2 2.6-.7 .9-.9-.6 1.3 3.1-.6 1.6-3.5-2-2.9-4.1 .8-1.5 3.9 2.4 1.8-2.3-.1-1.1-3.5-2 .8-1.7-.5 1-.2-1.2-1.9 .8 1.5-3.1-2 .9-.9-1.6-1.3 .6-.6-1.7-.2 .9-.4-1-.8 .8-1.9-.5 1.6 3.4-1.8-1.9 1 2.5-3-4.3 1.9-1.3-1.6 .9 .6-5.7-2.2 6.3-1.3-1.4 2.1-1.4-1.7-2.3-.7 .6-2.1-3.3 1.8 6.1-5.1-5.8-3.3-8.2 1.7-2.4 2.7 1.2 .8 1.5 .7-.5zm90 159.4l-2 3.1-.2-1.6zm-1.5 -.9l-.2-1 .9 .3-.6 1.8zm.3 -10.1l-.1 2-.9-2.5-1.7 .1 1.2-1.5zm-1 -13.5l .4 4-1.3 1zm3.5 -.5l .3 3.8-1.4-.3-1.1-3zm.7 -2.4l .8 .4-2.4 .9-.8-3.1zm-7.7 -4.7l-.8 1.4-.8-.5 .1-.9 1.2 .1 .3-1zm5.1 -3.7l 0 1.7-1.9 2-.2-5 1.6 2.1zm-2.9 -6.8l .3 2.4-1.1-3.4 .2-.8zm-49.9 -34.9l-.2 2-1-.1zm-2.5 -3.8l-.3 2.1-2.8 3.6-.3-2.2zm38.6 -6.9l-.3 3-1.6-3.3 .8-1 1.2 .3zm-53.8 -28.1l 0 1.6-1.1 .2-2.4-2.5 1.8-.7 1.6 .4zm2.3 -8.9l-2.1 2.2-2.3-2.9 1-1zm-21.2 -34.2l 1.5 9.7-.7 .5-.8-1.5-2.7-1.2-1.7 2.4 2.5 7.7-5.6-9.4 .7-3.8-.5 .8-.1-2-1.1 .2 .5-1.4-2.1-4 .9-3.5-1.3 2.7-1.8-4-3-3 .2-2-1.9 3.1-1.8-.3 1.1 1.1-.6 1.4-1.5 .1-1.1-1.8 .4 1.3-1.2 .1-4.6-6.4-.7-5.4 1.3-1.3-1.3 .8 0-1.7-1.8 .5 1.4 .5-.2 2.2-3.9-.7 4.8 2.8-.3 2.1-1.6 .5 1.4 2.2-2 2 1.6 .6-.5 3.1 1-1.3 1.2 1.5-.4 3.8-1.8 1.7-.4-2.8-1.1 6.2-2.3 .5 .3-1.4-1.2 1 2.4-4.5-2.4 2.8 .1-2.4-1.4 2.3-1-3.8 1.5-3.1-1.7 1.1 .3 4.6-1 .3 1.3 2.6-2.2 .9-.9-1.3 .9 1.9-1.4 1.3-.9-1.5 .8-7.4-.9 5-1-4.3 .3 7.2-1.2 .6-.4-3.2-.5 4.2-1.1 .4-4.4-12.3 0-4.2-1.5-1.7 1.3-3.3-3.4-.5 .8-3.4-3.1-1.9 .3-3 1.7-1.1-.1-5.1-3.3-.2-4.8-2.3-1.3-2 1-3.8 2.6 .4 1.3-4.5 6.1-.1 .6-1.7-1.8-.5-1.1-2.4-3 .3-3.7-3.9-2.2-.4 .7-4.4 4-3.2-.5-1.4-1.9-.1 .8-2.3 3.5 2.7 .3 2.2 4.4 .1-1.7-2 .6-.8 1.3 .7 1.2 3.2 2.8 1.9 2.7 .4 1.1-3.8 2.4 3.2 .6 9.8 7 1.4 10.9-1.7 5.2 .7 4.9-1.2 6 3-1.2 1.4-2.1-.6-.8 7-2.5 1.1-.1 2.6-1.9-.9-.3 1.3-1-.9-.5 1.7-2.8 .2-2.4 5.5 3 8.5 .7 .5 .1-2.8 2.8 4.2 2.5-2.2-.8-2.6 2.2-3.3-.5-3.2 1.3 1.1 1.6-1.4 .6 1.1 .8-.9zm-8 3.7l .7 3.3-1.2 .7-.6-3.4 .5 .5zm-.8 -1.4l-.5 2-.2-2.3zm-18.9 -1l .7 .9-.8 1.1zm1.4 -.3l-.7-.3 1.5-1.2zm7.5 -4.8l .6 1.8-2 2 .4-4.2zm3.8 -3.5l 1.3 2.5-1.4-.7zm-8.6 1.9l .9 .8 0 3.6-2.2 2.8 .1-5.4-1.9-3 .1-2.2 .9-.5zm-2.2 -4.8l-1.5 2.1-.9-.8 .2-1.3zm.2 -1.5l-2.1-.1 .9-.9zm-199.1 -192.3l-.1 .8-1.6-.5-4.2 2.3-4.4-1.3-12.1 .4-4.6 1.3-4.7 2.9 0 1.2-1.9-1-.7 1.8-4.7 3.6 3.1 3.7 1.4 5.2-1.2 1.7 1.1 1.7-2.2 3.2-4.8 3.5-.3 1.6-1.3 .3 1.8 2.6-1.1 4.2-6.4 1.1-7.4-1.6-.4 1.2 1.1 2.5 1.8 .7 1.6 5.7-3.8 2.4-6 .9-.4 2.4-1.3 1.1 .5 1.7-2.6 2.5 .2 7.4-3.5 3.4-2.8 .8-1.3-2.6-2-.8-1.1 .5 1.4 .4-.5 .4-4.1-1.7-2.3 2.4-4.9 1.1 .3 1.7 1.9 .4-.2 .8-5.1 1.3-3.7-.7-.9-1.2-3.1 1.4-2.1 2.8-2.3 .6-3.1 11.9 1.3 1.5-2 1.6-14.4 2.6-6.7-1.2-3.8 .8-1.2 1.2-6-2.3-13.3-.4-18.5-8.9 13.5-12.2 .6-2.3-.9-5.3-9.8-3.1 1.8-10.5-1.2-11.8 5.2-5.7-4.4-2.4 1.1-7 2.1-2.1 2.8 .3-1.7-3.1 3.1-1.3 1.8-2.2 1.5-6.1 2.8-4.8 3.3 3.2 4.5 .5 2.2 2.4 .2 2.2 2-1.7 2.9 .8 4.8-2 .3-2.6 1.7-.8-.9-2.4 3.7 .3 5.5-1.5 1.7 .6 .4-1.5 5-1.7 5.1-11.3 3.4-1.2 5.3 .2 3.1-4.1 5.4 4 8 .1 2.4 3.1 2.9-1.1 2.6 1 .1 1.7 2.5 2.8 7.8-4.2 1.6 .5 .3-1.1 .8 .8-.2-.8 4.4 3.4 1.6-1.3-.4-3.1 1.6-1.8 4.6-.2 2.6 1.3 1.6-2.2-.9-3.4 3.5-2.2 2.5-3.8 3.2-.7 4.3 3.4-1.5 4.4 3.7 .7-2.8 11.4 2.1 5.4 2.1 0 5-3.4 4.5-.6 1.7-2.6 5.9-3.1 5 .8-1.9 2.2 1.3 .7 6.9-2.6 3.8 .6 2.5 2.3-1.8-1-4.1 1.7zm-151.3 5.4l .3-3.8-1-1.3 1.4-2 .6-7.2-9.1-1.4-2.5-5.9-5.6-3.5-.7-4.8-5.1-3.2-4.9 0-1.5-.9-.3-1.6-8.1-4.1-.8-4.6-1.8 1-6.3-2.2-2.9 2.1-8.2-1.9-7.4 3.2-1.5 3.1-1.8 .9-5.1 .5-3.1-.9 3.3-16.5 3.1-5-2.4-2.9 .9-2.2-1 2.1-.2-2.3-.6 .5 .5-2.2-4.3-.8-.4 2.3-.1-3.2 3-3.2-1.1 1.8 3.4 1.6 .3-.8 1.6 .5-1.4-2.7-1.4 .1 .1-1.7 2.8-2.3-1.7-.9-1.5 .6-3.4-2 .2 4.2-1.6-4.3 95.9 .6 2.6 3.7 0 4.3 1 3.2 1.6 1.2-.1 5.9 1.2 1.9 14.2 15 2.1 0 12.5 12 3.1-.1 7.8 5.4-1.7 2.2-.3 4.6-1.1 1.6-3.3-1-4-3.3-3.1 4.1-5.3-.2-3.1 1-5.4 11.5-5 1.7-.4 1.5-1.7-.6-5.5 1.5-3.7-.3 .9 2.4-1.7 .8-.3 2.6-4.8 2-2.9-.8-2 1.7-.2-2.2-2.2-2.4-4.5-.5zm313.4 120.4l .6 1.2-1.8 9.4 2.8 4.8-1.2 5.1-.8 .6-1.4-1.3-3.5 1.4-2.2-.6-1.4 1.2-2.4-.7-1-2.4-3.9 2.6-5.6-2.5-3.4-.5-2.2 1.4-3.1-3.9-5 1.5-.4-1.3-1.8 .2-2.6-2.2-2.4-.3-.4-3.8-4-.8-2.2-1.9-3.4 1.2 .2 1.3-5.8-1.6-1.3 2-1.9-1.6-4.7-.6-1-2.7-3.4 .3-4.7-3.2-2.1 .9-5.8-4.3-1.2 .5-1.6-3.3-7.6-4.3-.8 1.6-2-.9-3.7-3.8 2.8-4.2-.6-3 2.1-2.7-.2-2.1 6.2-6.4 1.5 .3 1.1 2.4 1.5 .1 1.6-2.1 .4-3 1.5 .6 1.2-1.3 5.8 1.2 .8 3.7 4.8 1.8 3.7 3.6 2.8 1.1 1.3-.6 4.4 6 1.5 .3 3.3-1.9 2.1 .3 1.6 4.4 3.1 2.8 4.6 2.5 2.9-1.4 1.3 .5-.4 4.3 6.2 .3 .9-1.2 3.7 6 1.8-.5-.7-2.1 1.1-1.2 .6 2.1 2.9 1.2 1.4-2.8 1.3-.1 6.3 3.6 7.1-.1 1.3-1.5zm-171.6 -124.4l 1.8 2.6-9.1-.3-1.2 3.1-4.9 2.9-1 4.7 3.1 1.1 3.4-.3 .3 2.1 2 1.8 5.2 1.4-.8 4.2 4.5 1.8-1.4 3-3.6 1.5-1.1 2.7-2.1 0-.7 2.5 1.7 6.6-.1 11 8.3 5.4 2.7 .3 1.2-1.2-.1 5.2 4 .2 3.9 3-.9 1.5-5.6 1.6-3.4 2.6-.8 1.6 1.4 3.6-1.5 3.9 1.7 1.3-4.2 2.5-5.9 7.1 1 2.6-7.2 3.3-6 12.1-7.3 3.5-2.8 5.7-3.2 2.9-.6 2.4-13.1 2.8-1.4-.6-1.9-4-2.4-.1-10.9 11.7-.8 5.4 3.7 2.4 4.2 1.1-1.7 7.4 .5 1.6 1.7 2.7 4.9 .6-.3 3.9 4.6 10.4-1.5 1.3 1.5 2.5-4.4 2.2-2.3-.7 .1-2.1-1.9 .2-4.1 1.1-1.8 1.8-3.2-.3-1.9-1.6-7.6-.3-.7-1-.9 1.2-1-1.5-.7 5.1-5-.4-2 1.6-.3-.9-.3 3-1.1-.5 .6-1.3-1-1.8-.2 2.4-1.8-2.2-.4 1.4-1.4-.6-.1 .7-1.1-.2 .4-1.8-.6 1.1-1.6-.7 .9-2.5-2.4-.4-.6-2.8 1.1-.8-1.1-.4-.8-3.2 .9 0-1.3-.4 1.5-1.8-3.5-1.6-4-.3 1.5-4.7-3.9-6.7-2.2 .2-1.5 1.6 3.1-.8 1.9 1.2-.1 1.1-2.9-1.3-7.7 1-3.2-1-3.1 1.1-5.1-1-1.4 2.1-.9-1.5-1.7 .3-4.1-1.9 .9-1.5-1.3-.2-.9 .4 .9 1.1-6.1-1-1.4 .9 .3 1.4-12-2.4-2.5 1.2 .3 1-1.5-.4 .7-1.1-1.9-.7-1.2 .7 .4 .8-4.7 .6 1-2.3-2.4-.5 1.9-7.8 1.3-.6 1.7-5.5 3.9-1.6 1.7 .4 .6-2 1.7-.6 4.2-.6 4.8 .8 1.9-3.3 0-2.7 1.1-.6-1.5-2.2-3.5 .2-1.8-1 1.3-3.1 .8-10.6-2.3 0-1.9-2.8-5.7-2.7-3.3-5.1-1.7-7.4-4.8-7.6 18.5 8.9 13.3 .4 6 2.3 1.2-1.2 3.8-.8 6.7 1.2 14.4-2.6 2-1.6-1.3-1.5 3.1-11.9 2.3-.6 2.1-2.8 3.1-1.4 .9 1.2 3.7 .7 5.1-1.3 .2-.8-1.9-.4-.3-1.7 4.9-1.1 2.3-2.4 4.1 1.7 .5-.4-1.4-.4 1.1-.5 2 .8 1.3 2.6 2.8-.8 3.5-3.4-.2-7.4 2.6-2.5-.5-1.7 1.3-1.1 .4-2.4 6-.9 3.8-2.4-1.6-5.7-1.8-.7-1.1-2.5 .6-1.4 7.2 1.8 6.4-1.1 1.1-4.2-1.8-2.6 1.3-.3 .3-1.6 4.8-3.5 2.2-3.2-1.1-1.7 1.1-1.4-.1-2-2.3-5.5-2-1.4 .7-1.4 4-2.5 .7-1.8 1.9 1 0-1.2 5.2-3.1 4.8-1.2zm98 417.4l-1.3 6.7-6.3 5.7-10.4 3.9-5.4-1.4-1.6-1.5-3.2-9.3-2.4-19.5 1.2-1.8-.7 4.6 1.4 .2-.4-3.2 2.1-7.1-.5-2.7 1.8-1.2 .8-2.3-.7-2.8 2-1.2-2-1.7 3.2 2 4.6 .1-9.1-3.3-.7-1.1 .8-.7 2.1 0 4.5 3.3-4.2-3.1 1.5-.3 8 7.6 .2 1.8 1.7 1.7-1.1-.3 .5 1.4 .9-.6 3.6 4.6 .2 1.4-1.6 .7 3.2 .2 1.2 4.9-.6-.9-.1 .8 2.3 1.9 2.1 3.7-1.6 .1 2.2 1.4 .3 2.3 1.2 .6zm-30.3 -27.3l 1.7 0 1 1.4zm2.5 -7.5l-.2-2 1.3 1.9zm340.4 90.7l-1.6 2-2.8-.4 .9-1.6zm-430.3 -17.8l-.5 1.1-1.1-.4z",A1="M135.3 56.8l 2.8 2.4 2 1.8 .9 .5 1.7 0 1.4-.3 1.4-.8 1.3-.9 1-.4 1.6 .5 .4 .9-.4 1 1 .6 .7-1.1 .5-.9 1-.7 1-1 .7-.9 .9-.6 1.2-.7 1-.4 .9 0 .7-.5 .9-.8 .6-.7 1.3-.2 1.1-.1 1-.8 1-1 .5-1.6 .3-1.5 .7-.5 1.4-.3 1.7-.8 1.2-.8 1.2-.2 .7-1 .3-1.2-.2-.8-2.1-.2-1.4 .1-2.3-.2-1.1-.3 0-1 .2-1-.3-1.4-1.1-2.1-.9-2.2-.1-1.4 .1-1.6 0-1.1-.6-.7-3.1-2.5-1.1-1.2-.3-.8-1.3-1.5 1-.5 1.2 1.2 .9 .2 3-.1 1 .4 .9 1.4 1.7 .4 1.8-.1 1-.1 1.4 .5 1.6-.6 .9 .2 1.7 1.8 1 .7 .8 1 1.2-.1 1-.8 .2-2.9 .4-.8 1-.3 .7-.5 .8-.6 3.5 .4 3.5-1.1 2.9-1 .8-1.3 1.2-.3 1-.9 1.9 .1 1-.4 1.1-1.6 .8-.5 1-.5 1.2-1.3 .3-1-.3-1-.5-.8-.7-.4 1-.2 .8 .2 1.2 .1 1.4-.2 1-.6 1.1 .2 .6 1 1 .6-.1 1-.2 .9-.1 1-.1 .8-.4 .8-.6 .7 .2 .9 1.6 .1 1.4 .3 .9 .6 .5 .7-.4 1.3 .5 .7 .7 1.5 .7 .6-.2 .8-1 1.5-.6 .9-1.4 .9 .2 1.3 .1 1.2-.5 .7-.8 2.1-.2 1-.3 2.4 0 .9 .4 1 .8 2.4 1.4 1 .1 1.6 0 1.7 .1 .9 .8 .4 0 1 1.4 .5 .6 .7 1.1 1.1 .7 .6 .9 1 1.4 .3 1.4 .4 .6 .6 1 .5 1-.5 1.3-.4 1-.1 .1-1.6 1.2-.5 .4-.8 .8-.2 1.2 .3 .9 .3 .8-.2 .3-1.2 1.2-.2 .8-.4 1.2 0 1 0 1-.8 1-1.4 1-.6 1.4-.2 .7-.4 .9 .8 .8 .2 1.4 .4 1.6-.4 .8-.1 1 0 1.5 0 1.7 .4 2.2 .4 1-.4 .1-1-.5-1.3-.6-.6-.6-.9-.6-.6 1-.7 .5-1.4 1.1 0 1.7 .9 .8-.1 3-.3 1-.6 1.1-.5 .8 .1 1.1-.6 .9 1 .8 .6 .9-.2 .7 .6 .5 .8 1.2 .3 1.2 1 1.5 .5 1.4 .2 .9-.1 1.5-.9 .8-.5 .8-.7 .7 .4 1.8 .5 1.4-.2 .8-.5 .8 .3 .4 .7 .8 .2 1 .1 .8 .2 1.1-.3 1.4-1.1 .9-.5 .5-.7 .7-1.1 .3-1.2 1.1-2.3 .6-1.2 .5-.8 0-.8 .9-1.2 1.2-1.4 .5-.9 1.2-2.1 .6-.9 .7-1 .8-1.1 .4-.7 .9-.5 1.4-2 .1-.8 .9-.1 1.5 1 1.1 1.4 1.6 4.5 .2 4.1 .7 2.2 1.8 4.6 .1 .8 .3 1 .5 1.1 .7 1.8-.4 .8 1.1 .3 .4 1.2 .4 .7 .8 1.1 1.7 .3 1.3 .2 1.4 .6 1.1 .7 .8 2.6-.3 1.6 .1 1.1-1.6 1.2-2.7 2.3-.5 .9-1.3 1.2-1.3 2.3-1.9 2.1-.6 .6-1 .1-2.1 2-2 .6-.1 1-1.2 2.3-1 1.2-2.2 2.7-.2 1 0 1.8-1.1 1-1.1 .7-.1 1.5-.9 .8-2.3-.4-3.5 1.6-1.2 .4 3.8 .1 1.3 .9 2.6-.6 3.3-2 1.2-.5 2.5-1.3 1.1-1 1.8-1.1 1.5-1 .6 .7-.9 1.2 .8 1.2 .2 .9 .4 2 1.2 1.6-.1 1.3 1.1 .9 2 1.8 1.5-1 .9-.2 1.9-.7 1 .4 2 .6 1.5-.6 2.9-1.4-.9 2.5-.7 2.4-.5 .9-.5 2.6-.5 .7-.4 .7 1.2-.6 .7-1 .5-1.7 2.2-4.6 2.3-.9 3.1-3.6 1.2 0 .7 .9 .8 .5 .1-1 1.1-.4-1.1-.5-.3-1.2 .8-1-.5-.9 1.6-1.1-.2-.9 .6-.7 .7-.7 .8-.3 .6-.9 1.2 .6 .8-.8 .9-.3 .8 .5 .8 .1 1-.5 1 .9 .3-1.1 1.8 0 .8 .4 .8 .7 1.1 .1 .9-.1 1.4 .4 1.8 1.5 1.3 .9 1 .4 1.1 .1 1.1-.1 .1 .8 .8 .2 1-.2 .8 .9 2 .8 1.5 1 .9-.1 1.1 .3 1.1 2.2 .2 1.7 1-1 .6-1.3 1.1-.4 1.7 1.4 1 .9 1.1 .7-.6 .7 1.4-.6 .6 1.1 .5 1.1 .1 1.1-.5 .7-.9 1.2-1 .4 .6 .6 1.3-1 .7-.4 .8-.2 .5 1.1 .1 1-1.5 .4 0 .8-.7 1-.3 1.1-.3 .9-.9 4.1 1 0 2-2.1 .7-2.2 .8-2.1 .8-.7 1.4 .3-.1 1.1-.9 1.1 0 1.2 1.9-1.8 .9-.6 2.2-.7 2.9 0 .2-1 .7-.4 1.5 .2 3.2 .9 1.1 .7 1.6 .7 .9 .8 3.7 1.5 2.7 .2 1.3-.6 1.6 .8 .9 .7 1.7 .5 1.7 .3 1.4-.5 3.4-.1 4.3-.6 2.5 .2 2.9 .7 2 1.4 1.7 .8 1.1 .8 1.6 .8 3.6 2.2 1.2 1.3 2.2 1.7 2.3 .8 1.1 1.7 1 .9 2.2 3 2.7 2.1 1.7 2.1 3.4 1.5 1.3 2.2 2.3 .4 1 .3 1.2 1 1.7 .6 2.1-.1 2.4 .3 1.9-.4 4.6 1.1 .7 .4 .8 1 1.6 3.5 .8 3.8 .4 3 1.1 2.3 .4 4.3 .5 1.3 0 1.1 .5 3.1-.1 1.2-.5 1.4 0 1.1-.4 1.3 .4 1.3 0 1.1-.6 1.3-1 3.4-2.3 5.5-2.1 3.2-2.8 3.2-1.9 1.6-1.3-.2 .4 1-.4 .7-1.9 2.4-1.9 1.5-1.9 2.8-2.6 1-1.4 .8-1.9 1.5-1.7 2.4-1 .1 0 1.3-1.5 2 0-1.2-1.3 1.3 .2 1.1-.7 1.7-2.5 4.7-3 3.9-.8 1.2-2.4 2.7-1.8 1.2-1-.2-.1-2.1-1.3-1.3-1 1.1-1.1 .4 .6 .6-.6 2-.1 1.2-1.3 1.3-.8 1-.4 1.2-.4 1.2 .9-.1 0 .9-.4 1-.1 2.5 .2 1.2 .5-1-1.4 7 .3 3.1 0 3.4 .3 3.4 .4 3-1 3.7-1.2 3.3-.8 2.8-.6 3-.5 1.4-.3 1.5 .3 3.6-1.3 2.1-1.4 .7-.8 .7-1.8 2.8-1.2 4.1-.2 2.2 .1 4.7-.5 1.9-.6 1.2-.6 .8-1.7 .9-1.6 2.4-.8 2.5-1 .9-.3 1.4-.9 1.5-2.1 2.2-1.4 .6-.7 .6-.5 1.3-1.4 2.2-1.1 2.8 .2 1 .1 3.5-.2 .8-1.3 .9-4.6 1.5-1.3 .6-3 2.8-.1 1.7-.1 1.1-.6 1.1-.8-.1-4.5-.2-2.5 .2-1.3-.1-1.1-.7 .2-1.5-.9-.5-.9 .7 .3 .9-.2 1.2-1.5 .1-1.6 .4-2 .2-1.7 .3-.7-.6 .8-.2 1 .2 1.2-.3-1.8-1.2-1.9 .3-1 .7-2.2-.2-2.7 .5-.4 1.6 1 .7-1 .7-2.9 .4-2.7 2-1.1 .2-1 .9-.4 1.2-2-.5-1.8 0-1.2 .2-6.7 3.2-2.4 1.3-2.7 2.7-4.6 2.9-2.4 1.8-.8 .5-.8 .4 .8 .3-.2 1.1-1 .7-1.8 1.9 .2-1.2-.9 0-1.2-.4-.3 1.4-1.3 .4-.8-.1-.9-.7 .4 1.3 1.8 .3 1 .9-1.5 2.3-1.2 .2 .9 1-.5 2.6-1 .5 .1 1.3 .4 1.8-.2 1-.1 1 .6 1.8 .1 2 .3 1.4-.4 .7 .2 1.2-.7 2 .2 2.8-.2 2.7-.3 1.4-.5 1-1 1.4-.1 1.4-2.1 1.3-2.5 1.8-2.2 2.1-2.4 3-2.9 4.6-2.6 6.6-3.1 5-1.3 1.7-1.6 2-2.2 2.4-2.9 2.3-3.2 2-1.1 1-1.1 1.3-.1-1.5-.1-1.5 1.6 .4 .8-.8 1.1-.2 2.2-2.2 1.7-.9 .9-1.4 .2-.8 0-1.6 1.7-.2 .1-.9 .3-1.1 1.6-1 .8-1.1-.2-2.9 .9 .3 .7-1.5-.9-.8-2.7 1.4-.9-.1-.1-1.1-1.3-.6-.5-.9-.6-.9 0 1.1 .1 1.1 1.1 1.3-.8 1-.4 1.3 0 1.7-.7-.8-.2 1.8-.8 .7 0 1.5-2.4 2-2 1-.6 1.6-.3 1.2-.9 1-.7 2 0 .8 .2 1.3 .4 .8-.6 .6-.8 1.1-.7 1.2-1.5 4.6-1.4 2.7-1 1.4-1.4 1.4-4.1 3.6-.9-.3-.6-.6 0-1.6 0-3.5 .4-1.1 .8-.6 .8-.9 .9-1.1 .8-.9-1-1.2-1.2-.4-1.2-.9-1-1-.5-1.1-.4-1.2-.4-.9-.6-.6-1-.9-1.7-.6-1.2-.5-1.3-1.1-1-1.3-.6-.8-3.4-1.6-1.3-1.2-1.3 0-.7-.5-.6-.9-.5-1-.8-.9-1-.9-.9 .2-1 1-1.1 .9-1.2 .1-.1-.9 .1-1.7-1-1.2-.7-1-2.2-1.8-3-2.7-1.1-.9-1 0-.9 .1-.8 .4-.6 1.3-1.8 .2-1.6-.2-.6-.8 1.9-1.6 .8-1.1 .1-.8 .7-.8 1.3-.8 1.3-1.3 1.6-1.9 .9-1.4 .3-.9 .6-.7 .9-.5 .8-1 .6-1.5 .9-1.3 1.2-.9 .6-.8 .4-.9 .8-.5 .1-.8 .8-.1 1.2 .2-.1-.8-.4-1.1 1.4-.9 1-.3 .6-.6 .7-.9 .9-.6 1.4-.3 .3-.8 1.1-.5 .5-1 .6-1.1 1.1-.1 1-.7 1.3-.2 1.5-.4 1.2-1.4 .8-.2 1.8-1.2 .9-.4 .7-1.5 .4-1.1-.1-.8-.1-1.5 .2-2.3 .1-1 .4-.7-.8-2.2-.7-1.3-.5-2.2-.2-.9-1.2-.9-1-.4-.9-.1-1.2 .4-1.1 .6-.9-.5-.8 0 0-1.5 1.4-2.3 .3-1.1 .2-2.7 1-3.6 .3-2.4-.4-1.1 0-.8 .7-.8-1.2-.8-.7-.8-.9-.5-1-.4-.9 .4-.9 .4-1.1 .7-1.6 .5-1 .2-1-.1-.8-.2-.7-1.3 0-.8-.2-1.1-.6-.6-.3-1.1 .3-1.2-.4-1-.1-1.8-.6-1.3 0-.8-.4-1.5 .3-.8-.2-1.2-1.1-1.2 0-1.1-1-1.1-1.5-.2-1.9 0-.9-.6-.8-.5-.4-.9-1.3 .1-.5 .9-1.2 .5-.8 .4-1.6 .1-.9-.3-1.1-.3-1-.2-.9 .2-1.5-.2-.9-.1-.8-.5-.8-.3-.9 .4-1.4-.3-.3-1.1 .5-1-.2-1.2 .3-1.1-.2-1.1-.2-1.1 .4-.8 .1-1.2 .3-1.1 .3-2.2-.4-.8-.2-.8-.3-.8-.1-.9-.8-1-.1-1.4-.6-.8-.7-1-.4-1.3 .9-.6 1.1-.8 1-.7-1.8-1.5-1-.9 .6-1.3 .9-2.2 .9-2.1 .7-1.6 .9-.4-.1-.9-.1-2.5 .9-2.7 .6-2.1 .7-.5-.9-1.2-.8-1.9-1.3-2.9-.1-1.1-1.2-.4-.9-.2-2.2-1.6-1.5-.8-.8-2.2-.4-1.8-.3-2.2 1.3-2.3-.1-.9 .1-1.3-.8 .3-.8 .2-4.7-.1-5-.1-4 0-3.6-.1-.2-1.4-.2-2.5-.2-1.7-.3-2.8-1.5-1.7-1.6-1.9 1.3-.5 1.3-.1-.4-5.1-.8-2.1-.3-.9-.7-.7-.2-.9 .5-.9 .2-.9-.2-.8-.4-.8-.5-.8-.9-.5-1.4-.8-2-1.1-1.7-.7-3.6 .5-1 .2-2.9-.1-.9-.5-.7-.7-1.6-1.7-.3-.9-1.5-.1-1-.1-1.8-.7-1.7-.7-.8 0-.8-.4-1.3-1.1-.9-1-.3-.9-1.2 0-.7 .5-1-.3-1.3-.7-.8-.6-1.6-.7-1-.1-1.5 .7-1.3-.2-2.1-.1-1.7-.5-.7-1.1-.4-.9-1-.4-.9-.6-1-.9-1.4-.5-.8-.3-.4-1.4-.7-1.1-.8 .3-.2-1.3-1.1-1.4-.5-.8 0-.8-.5-.8-.3-1.1 .2-.8 .4-.9-.1-1.5-.8-1.9-.5-1.3-.1-.9 .5-1.2 .8-1.6 .1-1.1-.3-1.3-.1-1-.1-1.5-.7-.9-1 .3-.6 .7-.9 .2-.7-.4-2.3 .2-3.5 .6-1.5 .5-.8 .3-1 .2-1.6 .9-3.8 3.3-.8 .5-1 .1-1.4 .8-1.6 1.4-.9 1-.5 1-1.2-.2-1.7 .2-.8 .4-.8 .9-1.1 1.6-1.3 1-1.1 .5-1.2 .6-1.1 .2-.6-.8-2.3-.4-2.4-.3-2.4 .1-1.3 .1-1 0-1.7-.1-1.3 0-1 .7-1.6 .8-1.3 .2-1.1-.3-.9-.8-1.1 .7-.1-1.8-.2-2.8-.1-2.4-.1-2-.1-2.3-.1-1.6 .7-1.3-.4-.9 .1-.8 .4-1.2-1 .5-1.2 1.1-1.2 1.1-.9 1.1-.7 .6-.8 .4-1.2 1.3-1 .3-2.8 .4-2.9 .2-2.7 .1-.4-1-.9-1.4-.1-.9-.7-1.4-1.5-.6-1.5-.4-2.2-.3-2.1 .1-2 .2 1.1-1.7 1.2-1.6-.2-1.4-1-1.2-.6-.7-.9-1-1.1-.6-.6-.9-.1-1-.8-.5-1.3-.8-.3-1-.4-1.1-.4-.8-.9-.9-.6-.9 .6-.8-.6-.8-1.4-1-.9-.7 .2-.9-.1-.9 .7-.5 .9-.5 .9-.4-.5-1.4-.6-1 .3-1.2 .8-1.5 1.9-1.9 1.8-1.2 .9-.2 .7-.4 .4-1.4-.5-1.5-.4-1.1-.1-1.4 .4-1.1 .9-1.6 .9-1.7 .1-1.6 .4-2.1 .2-1.1 0-.9 2-.7 1-.7 1.4-1.2 1.2-1.3 .9-.5 1.9-1.3 1-.8 1.4-.8 1.9-.3 1.5-.2 .9-.4 1.2-.2 .9-.5 1 0 1.8-.5 .6-.6 .5-.8 .6-.6 .9-.2 .9 0 1.1 0 1.3-.3 .7 .5 1.1 1.1 1.2-.2 .8 .4 .9-.4 .2-1.1 .3-2.2 .6-3.7 .4-3.3 .6-3.7 .6-3.8 .6-3.9 .5-3.1 .4-2.7 .3-1.7 .4-2.2 .2-1.9 0-1-.4-.9-.5-1.1-.7-.9-.3-.9-.4-.8 .3-.8-.2-1-.6-.7-.9-.3-.9-.7-1-.7-1.3-1.3-.3-2.2 0-1.9 .1-2.8 0-1.4 1.4-.2 1.2-.2 .9-.5 .9-.2 .8-.4 1-.4 .8 .7 1 .1 1 .2 .3-.9 .1-1-.3-1-.7-1.3-1.1-.5-.8 .4-.9-.2-1-.1-1.1 .2-.9-.2-.5-2.5 0-2.5 0-1.8 1.1-.3 1-.1 .7-.4 1.2 .1 .8 .3 .8 .1 2.1-.1 2.3-.1 2.5-.1 2.5-.1 2.2-.1-.2-1.3 .4-1.2 .9 0 .6 1 .5 .7 1 .4 1.3-.5 1.1-1.4 1.1-1.3 1.2-.8 1-.1 .9 .9 1.2 1.9 .9 1.5 .4 1 0 2.3 0 2zm185.8 13.3l 1 .1 1.4-.2 .9-.5 1.1-.1 1.1 .1 3.5 .6 2.2 .2 1.5 .4 .7 .9-.5 1-.4 .9-.4 1.4-.5 1.5-.3 1-.6 1-.8 1.2-.9 .7-.6 .6 .4 1.1-1.4 1.6-1.1 .4-1.5-1.1-.3 1.5-1.5 .4-.7-.4-1.1-.5-.2 1.3-.7 .8-1.7 .5-1.8 0-1-.5-1.1 .4-2.4 0-1.2 .5-1.7-1.1-.7-2-.6-1.5-.4-1.4 .4-1.2 1.4 .2 0-.8-1.2 0-.8-.7-.1-1.1 .1-2.3 .7-1.2 0-1.2 .3-1.1 .5-1 2-1.2 2.3-.4zm51.4 247.2l-.9 .5-1 .2 .5-1 .8 0zm-45.2 33.5l-.7-1.2 1.2-1.3 .1 1.6-.4 .7zm33.6-25.9l-1.5 .4 1.2-2.2 .6 1.1zm15.1-224.8l-1.1 1 .4-1.2-.2-.8 .9-1.3 .2 .9zm57.3 111.6l .7-1.3 .2-1 .7 1.1zm-1.9 4l-.7 .5-.5-.8 1.2-.5zm-59.4-133.1l-.7 .5-.3-1.1 1 .1zm-52.1-17.8l-1.1 2.8-.8 .3-1 .1-1.2-.7-1.8 0-.7-1.1 .8-1 1.6 0 2.7-.8zm-6-17.9l-1.1 .5-1.2-1.5 .2-1 .8-.4 .8 .3 .6 1.7zm-3.9 22.1l-3 2.1-.9-.7-.1-.8 .3-.9 1.7-.6 .8-.1 1 .2zm13-.1l-2.8 .3-1.3-.5 1.3-1.2 1.1-.5 1.1-.2 1.1 .3 .2 1.2zm-10.5-2.8l-.2 1.6-2-.7 .2-1.6 .9-.4 .8-.9 .3-1 0-1.4 .8-.3 .1 2.2 .1 1.3zm2.9-2.7l-1.2 .4-.1-1.7 1.7-.9 .9 .1 0 .8zm-18.1 19.5l-1.2 .2 1.5-2.7 1.3-1.2 .1-2.5 1.4-2.2 1.3-.9 1.8-.2 1 1.3-1.2 3.8-2.1 2-1.8 1.4zm30.5 282.4l-.7 .5 .3-2.5 .3-.9 .9-1 0 1.8-.9 1.5z",A2="M201.3-30l-2 1.2 1.3-1.1zm-2.6 3.7l .6-2 .2 1.7zm-116.5-3.7l 1.5 1.4 .2 2.1 1.2 .9 3.5-.9 2.3-2.5 108.2-1-1 1.3-.5 1.7-.9 2.3-4.7 1.4 1.9 .9 1.4 1 2.9-.9 1.9-.9 4.1 .3 1.5-.9 1.9 .1 1.6 .7 2 2.5-1.5 1.3-.7 1.4-1.6 .7-1.8 1.5-1.8 .5-1 1.7-1.3 1.2 1.1 1.8-.1 1.7 1.8 .4 1.5 .3-.8 2.1-2.1 .9-1.4 1-1.7-.2-1.4 .7-1.5 .3-.4 2 .5 3.2-1.8 1.7-1 1.2 2.4 2.8 2.3 2.5 2.3 2.5 1.2 1.2 0 2-1.2 1.3-1.8 1-1.1 1.6-2.2 .4-1.7 .8-2 1.6-2.9 1-2.8 .8-3.5-.3-1.5 .8-1.7 .8-.6 3.7-2.2 .9-1.8-1.7-1.7-1.8-2.5 .4-2.4-.4-1.8 .1-1.7-.4-.9-1.4-4-.3-1.5-1-1.6 .1 1.3 1.5 1.4 2 3.1 2.5 .6 1.8-.1 1.6 1 3.6 1.1 2.1 .1 2.4 1.1 1.3 2.3 .2 3.5 .1-.1 2-1.9 1.2-2.9 1.6-1.7 .5-.7 1.8-.5 1.6-2 1.8-2 .1-1.9 1.7-1.6 .5-2.2 1.1-1.6 1.5-2 1.7-1.2 2-.6-1.6-1.3-1.4-1.7 .4-1.3 .9-1.4 .8-2.6 .5-1.4-.7-2-1.8-2.8-2.4-.6-2.5-.5-1.5-.8-2.4-.9-1.9-.3-1.5-.6-1.4-.4-1.6-1.5-1.4-1.5-1.2-.9-1.2-1.6-.4 2.7-3.9 1.7-1.5 .1-1.5-1.7-2.4-1.7-1.8-.8-2.4-.7-2.1-.1-1.8-.5-2.2 .5-2.9 .1-2.2-.2-1.5 1.4-1.9 .7-2.8 .6-1.4 1.5-2.1-.5-1.6-2.6-1.1-2.2 .6-2.2 .5-3.6 .6-2.8 0-2.2-.3-1.6 .2-1.9 .9-1.7-.2-1.7-2-1.6-1.8-1.7-2.2-2-2.5-1.8 0-2.2-.6-2-.7-1.6 .1-2.2 .9-2.2 .2-2.5-.3-1.8-.1-2 .4-2.1-.2-1.5-2.3-1.5-1.5-1.5-.6-.4-1.7 .1-1.5 .3-2.3 1-1.3-.3-2.1-1.4-2.2-1.4-1.4-.6-2.4-.7-2.7-1.7-.3-1-1.2-1.5 .7-1.5 .3 .5-1.6 .8-1.4zM281 428l-1.5 2.9-1.9 2.4-2.4 2.9-1.4 1.6-1.8 .6-4.8 2.2-1.8-.4-2.4-.9-2.8-.3-1.7 .4-2.3 1.1-2.4-.5-4.3-1.9-2.9-2.3-3.4 .1-2.5 .3-1.3-1.8-2.3-2-1.9-2-.4-2 .1-2.2 .5-2.7 1.1-1.4 1.1-1.7-.4-2.2-.4-2 .3-2.6-.5-1.5 0-2 .5-1.7 .8-1.6-.1-1.6 .5-2.5 .6-2-.2-1.8 .6-2.4-.3-2.3 1.1-1.2 .6-1.7 2.5 .6 1.6 0 .8-1.5 1.7-.5 2.1 .9 3 2.7 2.2 1.8 1.3 1.6 .3 2.3 1.3 .8 1.6-1.3 1.4-.8 1.8 1.8 .8 1.4 1.8 1.4 1.8 .8 2.9 1 1.1 1.4 1 1.3 1.3 1.1 2.3 .8 1.6 1.2 1 1.5 .9 2.3 2.2 1.9 1.9 1-.5 1.5-1.7 2-1.2 1.7 0 3.5 0 1.6zM272.2 10.4l-1.8 1.8-1.4 1.9-.3 1.8 .4 1.6 0 2.2 .3 1.6 .5 1.7 1.3 2.9 1.5 1.4 .8 1.5 .3 1.9-1.9 2.9 .2 2-.3 1.8-2.2 3.8-1.5 1.3-1.7-.1-1.7-.9-1.2-1.2-1.6 .2-1.9 .4-4 .9-2.5-.8-1.4 1.1-1.2 1 1.2 1.5 1.2 1.2-.2 1.7-3.2 0-1.7-.4-1.5-.5-2-.7-1.2-2-1.2-1.8-.7-1.4-.7-1.5-1.1-1.7-.7-1.9-.6-1.7-.1-2-1.5-.2-1.9 .1-.5-1.6-2-1.7-.8-1.9-1.3-1.5-.3-1.8 1.2-1.9 .5-1.7 .6-1.7-.7-1.6 1.2-1.2 1.6-.8 2.6 0 1.1-1.1 1.1-1.2-1.2-1.3 .7-1.6 1.2-1.7 .4-2 1.5-1.7 5.4 .5 2.5 .6 3.2 .9 1.2-1.8 1.9-.2 3 .3 2.4-.4 3.4 0 5.2 .8 2.3 .6 1.1 1.4-.5 2.4zM103.4 117l-1.7 .7-2-.4-2.3-.7-2 0-1.5 .8-1.1 1.4-1.8 .5-1.9 .5-2.1 .6-1.5 .2-1.9 .3-1.4 .8-2.9 2.1-2.1 1.8-1.4 1.2-2.4 1.1-.8 2.3-.4 2.1-.1 1.6-.9 1.7-.9 1.6-.7 1.9 .8 1.7 .5 1.5-1.1 1.8-2.7 1.4-1.9 1.9-.8 1.5-.1 1.8 .8 1.3-1.3 1.1-1 1.2 .2 1.7 1.4 1.3 1 1.4 .5 1.6 .9 1.3 .7 1.6 1.3 1.3 .9 1.5 1.7 1.5 1.5 1.7 1 1.2-1 3-1.1 1.7 2-.2 2.1-.1 2.2 .3 1.5 .4 1.5 .6 .7 1.4 1 1.6 0 1.7 3.1-.1 2.9-.2 2.8-.4 2.2-1.6 1.5-1 1.6-1.6 1.4-1.3 1.3-.9-.5 2 .1 1.6-.3 2.2 .1 2.3 .1 2 .1 2.4 .2 2.8 .1 1.8 2 .1 1.7 .3 2.3-1 2.3-.7 1.7 .1 2.5 2.2 1 1.7 1.2 1.9 1 1.5 1.4 2.4 1.3 2 1.3 2.1 1.5 2.4-.6 2.1-1.7 1.5-.4 1.6 .3 4.5-.3 2.3 .1 2 .6 2.1 .9 1.3-.7 1.5-.3 1.6-1.4 1.8-.9 1.5-1 1.4 0 1.9 2.1 2.4-.6 1.5-1.5 3 2.5 5.8 1.8 .6 2.1 .9-1.6 1.4 .1 2.3-1.7 1.5-1.7 2.6-1.2 1.2-1.1 1.1 .7 1.4 .7 1.8-1.7 1.7-1.6 .6 .7 2.1-.2 2.2-2.1 2.1-2.2 .6-2.1-.3-3.6-2.2-1.3-1.3-4.2-2.4-.9-2.8-1.5-1.2-2.5-.9-2.1-1.3-1.5-.6-1.7-1.2-1.1-1.1-4.5-1.4-1.7-.9-3.3-1.2-1.4-.8-3.4-.8-4.6-2.8-2.3-.7-2-1.3-5.9-2.7-2-2.4-1.3-.8-1.6-2-2.2-1.1-2.1-1.5-.9-1.5-1.5-1.8-1.7-1.8-.3-2.1 .3-1.6 .4-3.2-.5-1.5-2.3-2.7-.9-1.3-.7-1.7-2.4-3.1-.9-1.9-1.8-1.3-1.8-1.5-.1-1.5-.9-2.8-1-1.4-3.6-2.4-.5-2.9-.9-1.9-4.2-6-1.1-1.8-1.2-3-.9-1.7-1.2-3-1.5-2.2-1.1-2-1.1-2.4-2-3.6-1-2-1.7-1.7-1.7-1.2-3.2-5.3-2-3.8-1.6-1.7-1-1.3-1.3-1.3-7.5-3.4-2.7-1.5-1.4-1.9 .8-1.5 1.7 .1 .4-2.3-.7-1.7-2.5-3.2 .5-1.6-1-1.5-1.1-1.2-.1-4.9 3.8-5.2 .9-1.7 1.5-1.2 1.5-1.6 1.7-1.4 .9 1.4 .4 1.5 .5 2.4-1.2 1.5-2 .2 .1 1.7 1.5 .4-.9 1.5 1.6 .7 1-1.2 2.4 .7 1.8 .8 1.7-.4 1.3 .9 .7 2.4 1.4 1.7 1.5 .2 1.6 0 1.2-1.3 0-1.6 1.7-1.5 .8-1.5 0-2.3 .7-2.4 .7-1.5 .7-1.5 .2-2 .5-1.8 1.6 .5 0-1.5 1.2-1.6 1.3-1.9 2.8-1.7 1.6-.6 1.5-.7 2.1-.9 2.9-1.3 2.1-1 1.8-1.5 1.5-1.2 1.2-1 1.6-1.3 2-2.8 1.5-1.9 1-1.4 1.3-3.2 .6-2.7 .4-1.6 1.5 .3-.2-2.8 .1-1.7-1.7-1.4-.7-1.8-1.5-.9 1.6-.1 2-.6 1.6-.7 1.4 1 1.8 .5 1.5 1.3 1.5 1 1.5 1.5 .7 2 .8 1.7 2.4 1 1.4 1 1.3 .9 1.5 .3 1 1.6 .9 1.4 0 1.7 1.6 .9 1.6 .4 .6 1.9-.1 1.6 1 1.7 1.4 .8 2.4-.1 2.3-.1 2.1 0 1.7-.4 1.6-.6 1.3-1.2 2-.6 1.9 1 2.1 .5 1.9-1.1 1.6-.4 2.8 1.3 1.4 .7 1.7 .7 1.9 1.2 1.6 .5-.5 2.3-1.5 2.4-1.3 2.3-2 3.5-1.2 2 2.2 .8 1.6-.6 1.5 .6 .8 1.8 1.6 1.1zM232.4 284.3l .7 1.7 1 1.4 .2 2.1 .9 1.6 .8 2 0 1.5-.6 1.8-.5 2 .3 1.7-.2 1.6-.1 1.8 .1 1.5 1.9 0 2 .7 1.7 .2 1.6-.1 2.1 .5 1.8 .2 1.5-.4 1.4-1 1.6-.5 1.2 1.4 2.1 .6 1.6 .2 1.6 1.1 .5 1.9 .8 1.6-.2 1.6 .3 1.5 .7 2.4 .4 1.7-.2 1.8 1 2.2 .2 1.7 2.3 .7 2-.5 1.7-.9 1.4-.6 2.3 .7 1.9 1.6-.7 1.6 .1 3.5-1 3.6-.3 2.1-.2 1.7-1.4 2.3 0 1.5-.1 4.6-.4 3.2-.7 2.4-1.3 1.4-1.2 1.5-1.2 1.3-2 .5-1.4 1.5-.9 1.9-1.2 1.3-2.3-.9-2 0-1.4 1.3-1.2 1.2-1.7-.9-1.9 .2-1.6-.5-4 0-4.1-1.1-3.5-.4-4.1 .5-.3-1.9 1.1-1.1 1.4-1.5 1-1.7 .5-1.5-.2-2.3 .6-1.4 1.8-2.1 .7-1.6 .8-1.3 1.4-2 .6-1.4-.9-1.5-1.7-2-1.4-.9-1.8-.7-1.6 0-1.2-.9-3-1-4.6-2.3-1.9-1.1-2.4-2-2.9-1.7-2.2-.9-1.5 .1-2.4-.4-3.3-1.1-2-1-1.8-2.1-2-.9-1.7-1.5-2.4-1.4-1.3-1.2-1.5-2-1.6-2.7-1.7-1.8-1.7-.9-1.1-1.2 .6-2.6 .8-3.1 .7-3.2 .9-3.7-.1-2.7-.1-2.7 1.4-2.4 1-1.6 .9-1.6 .9-2.7 .5-1.7 2.5-.6 4.2-1 2-.5 4.5-1.1 4.4-1.1 4.8-.2 4.5-.2 3.6 2.1 2.8 1.7 3 1.7 .5 2zM-30-26.2l 2.1 1.2 .3 2.4 1.5 .1-.6 1.8 1.7 .9 1.9-.3 0-1.7 1.9 .9 1.7 2 2 .4 1.6-.1 3.8-1.3 1.8-1.6 5.8-2.3 1.6-1.5 2.7-1.6 1.6-1.4 2.3 .2 1.5 .4 2 .1 3.3 .7 2 .2 4.4 1.7 2.6 1.7 1.3 1.9 3.4 2.3-1.2 1.8 1 1.5 1 1.8 .7 1.6-.8 1.4-.9 1.8-1.9 2-1.7-1.2-.4 1.7-1.7 3.4-2.8-3.3-2.1-3.8-.4-1.7 1.8-.9 .8-2.2 2.4 1 2 1-2.6-2-.9-1.8-1.3 1.1-1.6-.9-.4 1.5-1-2.9-1.6-1.2-1.9-1-2.4-1.6-1.7-.2-2 .3-1.2 1-1.5 .8-.7 1.6-4 4.1-2.6 .8-1 1.7 1 1.5 1 1.5 1.9 1.9 .6 1.8-2.9 1-1.6 1.7-2.4 .7-1.9 .1-.7-2.3-1.1-3-.3-2-1.2 1.1-.2 1.5-1.8 0-3.1-3.5-1.9-1.6-2.5-.5-1.4-.8-3.1 .4zm38.1 12l-.7-1.7 1.3 .9zm-28.7 11.7l-1.7-.3-.9-1.4 1.2-1.4 .3 1.5zM201.2 12.7l-2.3-2.5-2.3-2.5-2.2-2.4 .8-1.6 1.5-1.3 .1-2.3-.5-2.1 1-1.4 1.8-.2 2.4-.4 1.4-1 2.1-.9 .8-1.6-1.5-.8-1.8-.4 .1-1.7-1.1-1.4 1.3-1.6 1-1.7 1.8-.5 1.8-1.5 1.6-.7 .7-1.4 1.5-1-2-2.8 1.9 1.8 1.9 .1 2 1.1 2.9 1.9 4.2 3.5 1.2 1.4 2 2.2 .3 3.8-1.1 2.1-.3 1.6 0 2 1.2-2.4 .9-1.3 2.6 .2 2.1 .4 2 2 2 1.6 2.9 1.8 1.2 1 .6 3.1-.4 3.5-.9 2 .6 1.4-.8 1.5-1.1 1.1-1.7 0-1.5 .1-1.5 .8-.6 1.5 .3 2.1-.6 1.4-.9 2.3-.2 2.5 1.3 1.5 .8 1.9 1.2 1 .7 1.7 1.8 .7 2-.2 .3 1.7 .6 2.2 .3 1.7 1.1 1.1 .8 1.4 .8 1.7 .7 1.4 1.3 2.2 1.5 1 1.5 .8-2.2 .3-1.6 .4-1.9-.4-1.2-1-1.6 .6-1.5 .6-1 1.4-2 .8-2 .4-1.3 1-1.6 .6-1.5-.6-1.2 1-1 1.5-2.1 .7-1.5 .9-1.6-1.1-2.8-.7-1.2-1.4-1.5-1.3-1.3-.9-1.1-1.5-.5-2.8-.1-1.6-1.4-1-.8-2.4-.4-1.9 .3-2.4 1-3.1 .4-1.9 1.2-2.2 1.3-1.7 .5-1.5-1.4-2.1-.1-2-1.4-1.3-2.3-.3-.3-1.7 .5-1.6 .3-1.9-.9-1.6-1.7-1.2-1.8 .5-1.8 .2zM267.2 42.7l 1.5-.9 2.4-3.2 .8-1.8-.2-2.8 1.5-2.3 .7-1.8-.9-1.9-1.2-1.4-1.7-2.3-.5-1.6-.5-2.4 .2-1.7-.5-1.7 0-1.8 1.6-2.9 1.8-1.8 1.8-3.4 1.6-1.1 4.2 2.3 2 .2 4 1.3 1.5 1.6 3.3 2.7 1.8 .8-.4 1.8 2.9 .6 1 2.2-.4 1.7 .9-1.8 1-1.2 1.4 3.7 .5 1.6-1.3 1.5-1.2 1.8-1.2 1.3-1.3 2.7-1.3 1.9-1.3 1.6-.5 1.6-1.7 3.5-1 2.3-1.4 1.2-1.4 1.1-1.9 .1-1.6 0-1.1-1.5-1.9 1-1.8-.5-1.6-.2-1.3 .9-1.5 .9-1.6-.1-2.2-.5-1.2-1zM45.9 75.1l-2 .6-1.6-.3 1.5 1.3 .7 1.8 1.7 1.4-.1 1.7 .4 2.7-1.7-.2-.4 1.6-.6 2.7-.5 2.4-1.8 2.2-1.5 1.9-2 2.8-1.6 1.3-1.2 1-1.5 1.2-1.8 1.5-2.1 1-2.9 1.3-2.1 .9-1.5 .7-1.6 .6-2 .9-2.1 2.7-1.2 1.6 0 1.5-1.4-1-.7 2.3-.2 2-.7 1.5-.7 1.5-.7 2.4-.3 1.5 .1 1.5-1.8 1.7-.5 1.7-1.2 1.8-1.6 0-1.5-.2-1.4-1.7-.7-2.4-1.3-.9-1.7 .4-1.8-.8-1.8-.9-1.6 1.4-1.9 .3 1.2-2.5-1.5-.4-.1-1.7 2-.2 1.1-1.2-.5-1.8-.2-1.7-.4-1.7 1.1-1.2 1.4-1.2 1-1.6 .9-3.5 .9-2.2-1-2.4-.3-2.1-.3 2.9-1.1 1.8-.3-2.5-1.2 2-1.2 1.3-2.1 0-2.6-2.3-1.6-.4-1.2-1.2 1.9-1.8 0-1.6-.9-3.3 .3-2.8-1.2-3.2 2.8-2.2 1.2-2.5 1.5-.7-1.2-2 1.5-3.1 1.9-1.9 .9-1.8 .2-2.8-.4-2-.4-2.1 1.9-1 1.7-1.4 2.9-1 2.5-.7 3.4-1.3 .4-2.8 1.3 1 1.6 1.2 2.9 2 1.5 .7 1.5 .7 2.2 .7 1.6 .3 1.6 1.3 1.1 2.5 1.4 .6 1.9-.1 2.1 .9 1.6 .2 1.7-.1 1.9-.4 .4-1.5 3.4 .4 2 2 2.8 .8 1.6 1zm-50 34.6l-1.5 .4 .2-2.1 1-1.3 1.5-.4 0 1.6zM68.8-30l-1.3 2.1-.8 1.4 1.8-.1 1.5-.7 1 1.2 1.7 .3 .7 2.7 .6 2.4 1.4 1.4 1.1 1.1 .6 2.5-1 2-.1 1.7-.3 2.1 .4 1.7 1.5 .6 1.5 1.5 .7 1.6 2.1 1.1 2.8-.6 1.8 .1 2.5 .3 2.2-.2 2.2-.9 1.6-.1 2 .7 2.2 .6 1.8 0 2 2.5 1.7 2.2 1.6 1.8 1.6 1.9 1.8 .3 1.9-.9 1.6-.2 2.2 .3 2.8 0 3.6-.6 2.2-.5 2.2-.6 1.7 .5 1.1 1.2-.1 2.1-1.7 2.4-.1 1.6-1.6 2-.2 2.6-.1 2.2-.5 2.9 0 1.6 .7 1.4 .1 1.9 1.3 3.6 1.2 1.4 2.2 2.8-.1 1.5-1.7 1.5-3.4 3.3 1.7 .9 1.1 1.2 1.9 1.3 1.5 1.4 .4 1.6 .6 1.4 .3 1.5 .9 1.9 .7 1.5 .6 2.4 .4 1.8-1.8 1.3-.3-2.4 0-2.3-1.3-2.5-1.2-1.9-1.5-.9-1.6 .9-1.1 1.3-1.1 1.4-1.8 .5-1.6-2.1-1.3 1.2 .9 1.3-2.9 .1-2.5 .1-2.5 .1-2.3 .1-2.1 .1-1.6-.4-1.9 .3-1.6 .4-.5 1.8 0 2.5 0 2.7 2.5-.2 1.5 .1 1.7 0 1.3 1.6 .4 1.5-1 1.4-1.5-.3-1.8-.3-1.7 .6-1.4 .6-2.1 .3-.1 4.2 0 1.9 0 1.6 1.6 1.9 1.9 1.4 1.5 1-.1 1.8 .7 1.7 1.2 1.3 .4 1.6-.2 2.9-.4 2.2-.3 1.7-.4 2.7-.5 3.1-.6 3.9-.6 3.8-.6 3.7-.4 3.3-.6 3.7-.3 2.2-1.6-1.1-1.6-2.2-1.5-.6-1.6 .6-1.9-.7 .9-2.1 2-3.5 1.3-2.3 1.5-2.4 .8-1.5-1.9-1.3-1.3-.8-1.6-.7-1.5-.5-2.9-1.9-2.1 .4-1.9 1.1-1.6-.4-2.4-1.1-2 .6-1.3 1.2-1.6 .6-1.7 .4-2.1 0-1.7-.3-1.6 .6-1.9-.7-1.8-.5 .3-2.2-.7-2.1-.9-1.2-1.9-.2-.6-2.2-.9-1.4-1-1.6-1.5-.3-1.3-.9-1.4-1-2-.5-1-1.3-.4-1.7-1-1.8-1.7-1.5-1.5-.7-1.4-1-1.8-.8-1.3-.8-3 .1-1.6-1-1.7-.2-2.1-1.6-3.2-1.9-1.5 .7-.8 1.7-2-.3-1.6 .3-1.8-.4-1.7-.4-2.5-.4-.8-2.6-1.9-.8-1.9-1-2.2-.7-1.5-.7-1.5-.7-2.1-1.6-1.8-.8-1.5-1.6-2.1-1.9 .7-1.5 1.7-1.1 2.3 .7 .2-1.7-.8-1.4 .1-2.7 .9-1.4 2-.5 2.3-.4 1.4-1 .9-1.5 1.3-1 1.1-1.1-.2-1.7 1.8-1.4 1.1-2.1 1-1.5 2.6-4.9-1.5 .6-.3-1.9-1.2 1.1-.8-2-.8-1.3 1.7-1.6 .4-2.2 .1-2.1-.6-3.1 .1-1.5-.5-2.2-1.4-1.2 2.3-1.6-.2-3.5-1.3-1.9 1.2-3.6-.8-2-1.7-1.5-.8-1.3-1.2-1.9-.2-3.3 .6-2.5 1.6 1.1 2.9-1.7 .7-2.2 .8-1.4-.7-1.6-1-1.8-1-1.5 1-1.6 1.3 1.5 1.4 1 1.4 1.6 1 1.2-.4 1.7 1.5 .4 .2-4.1-.4-1.7-1.1-1.1 1.3-.8 5.7-4 1.5-3 1.2-1.1 1.3-.8 1.6 .1 1.6-1.4zM51.8 442l-1.5 .4 1.6-.9zm56.1 28l-.1-1.9 1-1.8 .6-1.6 0-4.4 1.3-2.5-.7-1.8 .8-1.5 .7-2.3 1.2-1.7 0-1.9 .6-3.3-.1-2.1-.2-2.7 .4-1.6 .6-2.2 1.2-1.9-.7-2.3-.2-1.5-.8-2 1.2-1.5 .8-3.4-.2-2.9-1.1-1.8-.8-4.3-.9-3.2-1.3-3.4-.2-1.9-.9-2.4-.2-4.6 2.1-2.2 .2-2.3-.1-3-.4-2.2-1.8-2.5-.8-2.9 1.1-1.7 .7-3 .6-1.4-.1-3.4 .3-2.7 1-2.2-.1-3.3 .5-3.9 .5-3.9 0-1.9 0-2.1 0-2.5-.8-1.4 .2-3.4 1.2-1.9 .2-2.3-1.6-4.1-.4-4.8 .2-2.2-.3-1.7 .1-2.1 .6-1.4-1.2-1.7-.9-1.2 0-2.1 1-1.6 .9-2.1 .4-3.2 0-3.9 .2-2.4 .1-3.6 .3-1.6-.1-1.5-1.7-6.7-.2-2.1 .1-3.3-.4-4.6-.7-2-1-3.7-1.1-4.7-.2-2.5-.4-2.1 1.7-.9 2.5-1.5 1-2.4-.5-2.2 1.4-1.5 1.7-1.7 1.8 2.8 .5 1.8 2.4 1-.2 1.7 .6 1.6 .5 2.1 .9 2.8 .2 1.6 1.2 1.3 1.9 1.5 1.5 1-.1 2.4-1.1 1.8 1.3 1.4-.1 2-1.5 .6 .9 2.3-.4 1.6 2.6 1.6-.6 1.7 .5 1.6 2.4 2.1 1.3 1.8 .1 1.5 .3 1.9 .9 1.4 .5 2.4 1.4 2.3 1 3.1 .1 2.5 .9 1.4 2.3 .2 2.2-.5 1.6-.5 2 1.8-.6 2.7-.9 4.2-.7 3.3-2.3 2.1-3 1.6-1.5 .8-1.9 1-.9 1.2-1.3 1.5-.3 2.3 1.3 1.6 .3 1.6-1.3 3 .7 2.5 1.6 4.3-.8 2.3-.4 1.6 1.3 2.6 1.2 1.4 .7 1.7-1.9 1.4-1.6 .3-1.5 1.6-.4 1.8-.8 1.8-.5 1.9-.3 2-1.4 1.6-.7 1.4-1.8 2.5-.2 1.6-.2 2.4-.3 2.9-1.5 2.3 .6 3.1 .8 2.3 .1 2.7 1.2 1.6-.8 2-1.8 .2-.2 1.6-.4 1.9-.2 1.7 .2 1.6-.5 1.5-1.1 1.2-.1 2.2 .1 1.5 1.6 2.7 1.6 .7-.5 1.9 .7 1.9 1.1 1.6 .7 2 .9 1.9 .9 1.6-.4 1.8 1 1.5 1.8-.1 .2 2-.1 2.8 .4 2.1 .4 1.6 .3 1.5-1.7 .9-.2 1.5-.8 1.6-.4 1.7-.2 2-.1 2.4-1.3 1.2 1.2 1.3 .5 1.5 .7 2.6 .1 2.1-.2 1.7-1.2 1-.8 1.4-1.4 1-1.1 1.2-.2 1.8-.4 1.7 .9 2zM115.9 260.4l-.7-1.8-.7-1.4 1.1-1.1 1.2-1.2 1-1.6 1.3-1.7 .8-1.9 1-1.7-1.3-1.8-1.5-.3-2.4-4.7 .6-3.7 1.2-1.8-1.7-2.1-.6-1.6 .9-1.6 .4-1.6 1.1-1.4 1-2.3 1.3-1.1-.8-1.7-1-2.5-.1-2 .3-2.3-.3-4.5 .4-1.6 1.2-1 .8-1.9-1.2-3.1-1.3-2.1-1.3-2-1.4-2.4-1-1.5-1.2-1.9-1-1.7-1.5-2.2 3.7-.2 2.4 .3 1.6 .1 1.3 1.1 2.3-.8 2-1 1.5-2.1 1.6-1.3 1.7-.2 1.7-.8 2.5-2.4 1.4-.8 1.8-.6 3.8-3.3 1.6-.9 1.8-.5 1.5-.5 3.5-.6 2.3-.2 1.6 .2 1.2-1 1.4 1.7-.1 1.7 .2 2.4-.8 1.6-.4 2.1 1.3 3.2 .1 1.5-.6 1.7 .6 1.4 .7 2.1 1.1 1.4 1.6 1.9 .5 1.6 1.7 .5 1.5 1.2 1.9 1 1.1 2 1.7 .5 2.1 .1 2.8-.5 2.1 .5 1.3 .9 2.3 1 1.4-.7 1.1 1.7 1.9 1.5 1.6 .4 1.7 .7 1.8 .7 1.9-.1 .9 1.2 1.6 1.7 1.6 1.2 2.3-.1 1.6 0 3-.4 2.3 .6 2 1.1 1.4 .8 1.4 1.3 .6 1.6-.7 1.8 .9 1.6 .7 2.5 .8 5.6-3.2 .2 2.2 2.3 1.5 1.7 .3 2.8 .2 1.7 .2 2.5 3.8 1.5 4 0 5 .1 4.3 .1 1.7-.5 .3 2.2-1.2 1.7 .2 2.8 .4 1.8 .3 1.7 2 1.3 2.2 1.6 1.6 0 .6 1.7 1.3 2.9 .8 1.9 .9 1.2-1.3 2.6-.9 2.7-.5 2 .7 1.4-1.6 2-.9 2.1-.9 2.2 .4 2.2 1.8 1.5-1.6 .9-1.4 1.2 .2-1.8-.3-1.6-3.2-2.1-2.8-1.7-3.6-2.1-4.5 .2-4.8 .2-4.4 1.1-4.5 1.1-2 .5-4.2 1-2.5 .6-.5 1.7-.9 2.7-.9 1.6-1 1.6-1.4 2.4 .1 2.7 .1 2.7-.9 3.7-.7 3.2-.8 3.1-.4 2.1-2-1.4-4.5-.3-4.1 .2-1.8 .1-2.5 3.9-.7 1.4-.7 3.3-1.5-2.2-1-2.2-.9-1.5-1.5-.5-2.4-.6-4.9 .1-2 .3-1.8-.9-2.1-1.4-1.6-.8-.5 1.6-.7 1.9-2.7 1.1-1.1 1.5-2.1 1.9-.5 1.6-.9 1.4-1.9 1-2.2 .5-2.1 0-1.1-1.6-.1-2.5-.8-1.7-.7-2.9-1.2-2.1-1.1-2.5-.3-1.9-.1-1.5-1.3-1.8-1.4-1.9-1.4-.9 .6-2.4-2.2-1.4-.3-1.7-.4-2 1.2-1.2 .3-1.5-1.5-1.7 1.1-2 1-1.5-1.7-1.3-1.5-1.4-1.9-1.4-.6-2.2-.6-1.7-.6-2.4-.4-1.6-.7-1.4-1.5-1.9-.9-2-1.5-1.6zM125.7 470l-.9-2 .4-1.7 .2-1.8 1.1-1.2 1.4-1 .8-1.4 1.2-1 .2-1.7-.1-2.1-.6-1.7-.6-1.6-.9-1.5 1-1.8 .1-2.4 .3-1.6 .3-2.1 .8-1.6 .2-1.5 1.5-.6-.1-1.8-.4-1.6-.4-2.1 .1-2.8-.2-2-1.8 .1-1-1.5 .4-1.8-.9-1.6-.9-1.9-.1-1.6-1-1.6-1-1.4 .2-1.6-.6-1.5-2.1-2.2-.7-2.4 .1-2.2 1.1-1.2 .5-1.5-.2-1.6 .2-1.7 .4-1.9 .2-1.6 1.8-.2 .4-1.6-.8-1.3 .1-2.2-1-3.5-.7-2.3 .9-2 1-4-.1-1.5 .5-2.5 1-1.4 1-1.4 1.2-2.2 .8-1.4 .7-3 .8-1.8 .4-1.8 .9-1.5 1.7 .2 1.7-1.1 .6-1.9-1.8-2.1-1.1-1.6-.1-1.7 1.3-2.3-1.4-4.3-1.1-2.7 .3-2.7 1.3-1.3-.9-2.1-1.1-1.8 .9-1.7 1.3-1.6 2.3-1.7 1.5-.8 3-1.6 2-1 1-4.4 .9-4.2 .6-2.7-2-1.8 1.2-1.9 .5-1.6 1.8-1.1 .4-1.6 2.3-1.3 1.8-1.2 .5-2.5 1.5 0 2.5 1.9 1.8 .9 1.7-.3 4.5-.1 2.2 .3 2.4 .8 .9 1.5 1 2.2 .8 1.9 1-1.7 1.1-2.7 1.4-3.2 1.5-.8 5.5-.2 4.2-.2 1.1 1.7 1.2 1 2.6 1.8 1.7 1.8 1.6 2.7 1.5 2 1.3 1.2 1.3 .9 1.7 1 3.1 1.9 1.3 1.1 2.5 2 3.3 1.1 2.4 .4 1.5-.1 2.2 .9 2.9 1.7 1.8 1.3 2.5 1.8 4.6 2.3 2 .5 1.6 1.2 2.2 .2 1.8 .7 1.4 .9 1.7 2 .9 1.5-.6 1.4-1.2 1.1-1 2.2-.7 1.6-1.3 .9-.7 1.4-.4 2.3 .2 1.6-.8 1.5-1.5 1.6-1 1.8-.9 1.2 4.6 .7 3.5 .4 4.1 1.1 2.7 .4 2.3-.3 1.5 .5 2-.1 1.9-.5 1.4-1.3 2 0 1.6 1 1.5-.7 .3-1.6 1.4-1.5 2.3-1.2 1.2-1.2 1.2-.9 1.3-1.2 1.4-3.6 .4-3.2 .1-4.6 1.7 .5 1.9-.6 1.6 0 1.3 .8 1.3 3.3 1.5 2.9-.5 2.3-.2 2.3 .1 1.5-.3 1.9-.7 1.5-2 1.3-1.5 .5-1.2 1.4-1.5 .4-1.8 .7-1.6 .3-.7 1.7-1.5 .9-1.7 1.1-1.6 1.5-1.6 .9-1.4 .9 .6 1.5-1.8 .1-1.2 1.5-1 1.7-1.2 .9-.9 1.3-.6 1.5-1.7 1.5-.9 1.6-.9 1.4-1.6 1.9-1.3 1.3-1.3 .8-.8 1.6-2.3 2.2-.7 1.7-1.7 2.1 .3 2.3 .1 1.6-.5 1.8-.2 1.7-1.2 2.4 .5 1.7-.4 2-1.1 1.1 .1 1.9 .5 2.1-.7 2.4 .5 5.1-1.2 1.3-1.3 2.2-.6 4 .9 2.5 .5 1.7-.1 2-.2 2.1 1.8 2.4 4.7 2.1 2 1.3 2.3 1.7 1.2 1.8 .2 1.5-1.7 2.3-.1 1.9 1.1 2.5 1.7 1.6 2.9 .4 .9 4.1-.5 2.3-2.9 5.2-2.3 2.8z",S1="M394.2 96.6l 3.4-.8-.4 3.1-.1 3.2 .4 5.2 .3 2.4 .6 2.2 1.3 1.6 1.7 1.1 2.5 3.6 1.5 4.5 1 2.2 .7 2.3 .3 1.1 .1 1-.1 1.5 .2 1.1-.1 3.8-.9 4.3 0 2.2-.9 .4-.5 1.1-1 .9-.8 .1-.6 1.6-.3 1.1-.7 1-.4 1.1-.4 2.7 0 2.7-.6 2-1.6 .5-1.8 .1-2.3 .9-2.2 4-.5 2 .1 2 .6 2.6 .8 2.5 .7 4.7-.3 7.2-.5 2.3-1.1 1.6-.9 .8-.7 .9-.9 2.3-1.6 4.8-.1 1.2 0 1.2-.4 1.6-.2 1.5 .3 1.8 .6 1.7 2.4 4.3 .9 1.2 1.1 1.2-3.8 1.4-.7 .6-2.3 2.6-.6 2.4 .1 2.5-.4 1-.6 .8-.7 .6-2.5 1.3-1.7 1.2-1.6 1.9-.6 1-1.3-.3-.8-.9 .7-1.1-.2-1.2 .3-3.3-.4-1.3 1.3-1 .5-1.6 1.4-1.3 .9-1.2 .2-.9-.9-.9-.9-.7-1.3 0-1.3 .2-.7 1-.3 1.3 0 1.1-1.9 1.8 .3 1.8 .6 .9 .7 .4-1.1 2.2-1.9-1.9-1.5-1.1-1.9 0-1.8 .5-1.5 1.4-.5 1.1-.2 1.2 .1 2.9-.5 2.4-1.2 2.1-.5 .8-1.4 1.4-1 .2-.8-.6-.5-1 .7-3.6-.1-2 1.6-1.1-1.4-1.4-1.6-.6-2.4 .8-.6 .9-.5 1.2-1.2 1.4-1.5 1.4-1.5 2.4-1.1 2.8-3.5-.9-1.9-.2-2 0-3.4-.3-3.8 .6-4.3 1 .2-.8 3.6-1.6-.2-1.4-.9-.1-2.1 .3-1.1-.1-.4-1-.8-.4-.3 2.3-1.2-.3 .3-1.4-.5-2.2 0-1.4 .7-1.1-.7-.5-.9 .2-1 .5-.9 .8-1.9 3.9-.8 2.3 1.4 1.8 3.8 2.6 .6 .6 0 1.1-.5 1.2-1 .5-4.2 .8-3.6 1.6-1.1 1.6-3.4 6.4-2.7 4.4-3.8 1.4-4.1-1.4-.9-1.6-.8-1.9-1.5-1.7-1.3-1.9-.7-2.3 .2-3.5-.6-2.2 .6-.6 2.3-1.2 .7-.7 1.3-1.7 .5-1 .1-1.4-1-.8-2.7 0-2.6 .4-1.8-.7-2.4-1.8-.8-.4-2.5-.2-1.9 .3-1.9 .5-1.9 .2-3 2.3-1.8 1.3-1.6 .6-3.3 0-1.8 .4-1.7 .6-2.4 .8-2.1 .8-1.2 .8-2-.7-4.2 1.3-2 .1-2.1-.9-1.8-1.5-1.8 .5-1.4 1.9-.8 4-.8 1.7-.4 2.1-.9-.4-5.3-4.2-4.9 .3-1.2 .2-1.4 .7-1.5 .3-1.4-.7-1.3-1-1.3 .2-1.3 .5-.1-5.8 .3-.8 .9-.9 .9-.9 2.2-.1 2.1 .4 1.6-.3 1.4-1 1.5-1.6 1.6-1.2 2.2-.9 2.1-1.1 1.9-1.6 1.8-1.7 1.6-1.3 1.8-1.1 2.7-2.5 3.6-2.9 1.4-2.2 .8-.6 3-1.1 3.9-.8 1.8 .2 1.7 2 1.1-.2 .9-.5 2.1-.2 2 .4 2 .1 2-.2 3.9-.5 2.1-.7 2-.9 7-.5 4.9-1.6 .8 .1 .7 .4 0 1.3-.6 1.4 .6 .8 .9 .6 4.6 .2 1.3 .4 1.9-.9 1.8-1.2 1.9-1.5 1.3-1.7-1.1-2.2-.2-2.3 1-2.6 1.5-2.2 1.8-1.3 1.6-1.4 3.2-4.3 2.4-3.4 .9-4.3-.4-5 2-3.7 1.9-.6 3.9-1.8 1.9-.4 .3 1.7-3 3.1-1.8 1.3-1 .4-.9 .6-.4 1.1 1.5 1.8 .4 1.4-.1 1.3 0 1.2 1.8 1.3 2 .4 .8 0 3-3.5 7-2.8 3.2-1.8 1.8-.5 1.6-.9 3.7-3.6 1.3-1.6 1.2-1.8 1.1-2.1 .7-2.3 1-1.4 5.8-3.5 1.8-1.8 .6-.9 .7-2.6 .4-2.7 .7-2.1 .9-2 1.2-2 1.4-1.9 .8-1.9 1.1-4.6 .5-2.5 .4-.9 .6-.8 .5-1 .3-1.1 .2-1.1 .2-3.3-.3-2.5-.9-2.1-.8-.6-.9 0-1.3 .2-1.1-.8 .2-.8 1.2-.2 .7-.4 .5-.8 .9-2.3 .6-2.6 0-1.1-.8-2-.7-2.4 0-1.3 .6-1.6 .9-1.2 .9-.3 .9-.1 .8-.5 .8-.7 .4-.8 .7-2.1 .2-1.2-.5-3.1 .4-.9 .6-.6 .9 .4 .8 0 1.1-.1 .9 .3 .3 .8 .7 5.3 .4 .8 .7 .5 .8-.1 .7-.9 .4-1.1 .9-.3 2.9 1.1 1-.9 .5-1.3 .6-2.3-.4-2.2-.8-.7-1.2 .8-4.8 1.6 0-2.4 .7-3.5 .5-1.1 .6-.6 1.8 .6 .8 .3zm-125.1 104.7l-.8 .8-1.4-.4-.7-1.1 .3-1.2 1.5-.9 1.3 2zm81.5-31.4l-1.5 .1 .5-.7 .1-.9 .6-1.5-1.3-.5 .1-1.7 .9-1.7 2.5-2.7 .7 .7-.7 2.7-.2 1 2 .2-1.3 3.3zm-56.9 71.4l-1.9 1.7-1.6-.2-.7-.8-.3-.9 1.6-1.5 1.3-2.1 1.2-.9 1-.5-1 3zm-78 78.1l-2.1 .3-1-.5-.9-2.6 2-1.4 2.5 1.7zm6.1-2.3l-1.6 .2 .1-1.2 1.3-2.6 .3-1.9 1.3-2.4 .9-.7 .3 .8-.6 3-1.3 2.2zm-12.7-38.3l-1.5 .6-.6-1.1 1-.9-.6-1.1 1-2.5-.1-1.1 2.7-.2 .4 1.1-.1 3.1zm-10.7-39.7l-1.1 .8-.4-1.3 .8-3.6 2 .9-.1 1.1zm2.3-4.5l-.5 1-1.1-.8-.4-.7 1.3-3 0-1.2 2.3-1.9 .4 .7-.2 2.3-1.9 2.3zm-14.9 30.8l 1.5 .4 .8 0 1.1 1.8 .2 .9-1.2 0-1.4 1.1-.9-.5-.7-1.2zm28.7 9.8l-1.5 0-.9-.9 2.3-1.2 1.6 .3-.8 1.2zm174.1-259.1l-.5 1.4-.8-2-.3-2 1.3 .3 .2 1zm3.4 4.2l-1 .2-1.2-.8-.2-1 .8-.9 .9 .3 .8 1zm-24.8 62.6l-1.1-1.5 .3-.9 .9-.5 1-.2-.7 2.8zm-83.2 154.1l-1.7 1.2-.2-.9-.8-.6 2.4-.7zm85.7-4.2l-.2 .9-.9-.2-.4-1.7 1-.1zm-176.9 32.1l-.8-1.7 .3-1 1.6-3.2 .1 1.4 .4 1.3-.1 1.2zm7.7-7.1l-1.2 .8-.9-.1 .9-1 .9-2 1.3-.4-.6 1.4zm6.1-10.3l-1.3 .8-.8-.8 .5-1.8 1.3 .2zm47.3-4.3l-.5 .8-1.5-.3 .7-.7 .4-.8 .6 .8zm-5.4 3.2l .7 .8 2-.2-.4 .8-.8 .7-1.6-.6-1-.1 0-1.1zm-46.6 43.5l-.1-1.2 1.5-1.3 .1 .9zm220.5 106.2l-1.5-2.1 .9 .2 .9 1.2zm7.4-357.4l 1.9 0 .8-.2 1.4 .2 5.8 2.7 1.7 .3 1.8-.1 1.2-.4 .9-.9 3.1-4 3.2-3.7 .5 1.1-.2 1-1.2 3.3-1.4 4.3-.2 2.1 .8 2.1 1.2 1.6 1.1 2.3 1.3 3.2 1.4 .2 .8 0 1.3-1.1 1.2-1.3 1.2-.3 1.2 .1-1.6 1-1.3 1.2-1.1 2.1-2 .4-.8 .2-1.7 1-1.4 1.1-1.4 1.2-1.5 .8-1.7 .2-2.6 1.2-1.7 .2-3.2-.6-1.5 .3-3.3 2.2-2.9 2.9-2.5 3.2-2 3.8-.8 2-.4 2.1 0 1.4-.1 1.4-.4 1-.7 .8-1.9-.3-3.2-1.8-6.1-2.5-6.6-4.1-3.7-2-6.6 1-6.2 4.4-3.1-3.1-1.2-1.1-1.4-.3-1 .1-1 .2-1.4 1.5-.5 1.1-.4 1.2 0 .9 .2 .8 1.4 1.8 1.7 1.4 2.3 .1 .8 .1 2.8 2.8 3.1 2.5 .7 .8-1.1 1-1.2 .5-1.4-.1-1.4-.3-2.4-1-1 1-1.5 2-.8 2.1-.7 1-1.7 1.4-1.9 .7-.9-.2-.8-.8-.4-.9-.3-1.2 .4-2.4 .8-2.2 .4-2.3-.9-3.1-2.5-2.4-1-1.8-.2-2.2 0-1.2 .4-2.8 .5-1.4 .8-.4 1-.3 1.5-1 1.6-1.4 1.5-1.5 1.5-1.8 .7-2-1.4-2.3-.3-1.4 .2-1.4 1.3-.7 1.5 .5 3 1.8 2.6 .2 2.7 .3 1.6-.1 .8-.3 1.1-1.7 .4-2.1-.3-2.6-.1-2.7 .6-2.2 2.1-3.6 .6-2 0-5 .7-2.2 .5-2.3 .1-4.8-1.1-4.5-1.1-2.2-1.1-2.1 .1-2 .7-1.9 .2-1.1 1.5-.5 .7-.4 .7-.9 .8-.6 1.2 1.4 2.4 2.2 3.7 3.9 4.5 6 2.8 2.8 2.9 2.6 3.3 2.6 3.5 2.3 2.1 .9 1.7 1.8zm-200.2 213.5l 2.3 .8 .9 .1 .9-.2 1.5-.8 1.4-.5 1 .4 .8 .8 .4 1-.3 1-1.7 2.2-1.5 2.3 3.1 .6 3 .2-.8 1.4-.1 1.3 .9 .7 .7 .8-.3 .8-.4 .7 1.5 1.2-.1 .8-.5 .7-4.5 4.9-1.4 2.5-.9 2.8-1 2-.6 2.1-.7 2.3-.9 2.4 .2 2.2-.4 2.1-2.5 5.3-1.5-.2-1.9-.8-1.1 0-.8 1.2 1 2.5-3.6 2.7-3.9 1.8 0-1 1-1.2 1.2-2.9-.2-2.3-.9-3 0-1.1 1.3-.4 .4-1.3-.3-.8-1.1-.3-1-.1-.8 1-1.1 2-.6 2.1 .1 1.2 .3 1 1.3 1.8-.5 1-.6 .8-4.7-2.1-1-.3-.9-.4-.7-2.5 2-.4 .8-1 .5-2.2-.8-2-.7-.8-.6-.8 .5-1.6-.1-2.1 .2-2.9 2.2-.8 1.4-1.5 1.3-1.6 1.9-3 1.6-3.2-1.3-.3-1.1-.7 1.3-1.5-.2-2-1.6-2.5-.9-3-1.5-1.4-.8-.5-1.1 .6-.9 .7 .7 2-.2 1.6 0 1.7 .8 .1 1-.3 .8 .3 .3 .9 .1 1.1-.4 1.1-.8 .5-.9-.1-.8-.7-.7-.9-1.6-.6-1.8 .9-1.9 1.9-1.5 .9 .8-1.4 .4-1.7-.6-1.2-1.5-2-.2-1.1-.1-1.4 .4-1.3 1.6 1.7 .8 1.9 1.1 1 1.6 .1-1-2.9-.4-.7-1.6-1.4-2.1-2.2-1.3-1.2 .6-2.1 .9-.4 3.1 1.2 .3-1.1-.5-1.3 1.7-.8 2.6-.6 1.1-1.1 2.5-.2 1.6-.6 1.3-2 .4-1 .6-1 3.2-1.3 .8-.2 2 .3 1.9 1.1 .9 2 .6 2.2zm54.4-10.6l 2.3 1 2.4-.2-.1 3.7 .2 1.3 .7 1.1-.4 1.6 1.1 .6-3.3 1.8-3 2.4-1.3 1.6-1.1 1.7-.7 1.9-.5 2-.9-.9-2.7-3.3-1.8-1-2.8-.6-.9 .1-6 2.8-.9 2.2-1.8 3.3-.8 1.1-.8 .3-.7 .5-.8 2.9-1.9 1.7-1.1-.1-1.9-.5-.9 .2 1.3-2.8-1.8-.4-1.9-.1 .1-1.8-1-1.1 .9-1.4 0-1.1 .8-1.4-.1-.8-1.1-.3-.7-.6 .3-2-2.2 .1-3.4 1.4-.9 0 1.4-1.1 3-1.3 1.4-.8 3-2.3 1.8-1.1 1.1-2 .4-1.2 .7-1.1 .6-1.7 .9-.5 1.7-1.5 .9 .2 1 1.9 1.3 1.5 1-.1 1.8-.6 .9-.2 2.1 .2 1.8-.8 .9-1 .3-1.3-.6-2.3 .9 .3 .8-.1 2.1-1.3 2.1-.8 2.1-.1 2.4 .9zm-192.8 182.5l-1.4 3.1-.9 .3-1-.4-.7-1.9 .8-.6 .8 .5 .8 0 1.9-2.4zm-7.9 3.8l-1.2 .1-1.4-.5-1.3-.3 1.5-1 .1-.9 3.3 1.1zm29.7-5.7l-1.7 .4-1.6-.5 .5-2.8 .8 1.4 1.2 .8zm55-33l-1.8 .7-.8 1.1-1.6 .2-1.7 1.4-1.6 .2-.1 1.2 .6 1.1-1 .1-1.2 1.2-.2 .9 .4 .8-1.5 1.4-1.5-.1 0-1.2 .3-.9 1.5-2.1 .2-2.6 1.2-.1 2.6-2 .4-.7-.9-.8 .1-.9 1.8 .1 .6 .7 1.3-.3 .5-.9 1.9-1.5 .9-1.7 1.2 1.6-.5 1.8zm15.1-20.5l-.8 .3-.9-.6-.2-2.3 .6-1.1 .8-.2 .5 2.1 .4 .9zm8.9-9.2l-1.7 1.6-1.5-1.7-1.9-1.2 1-.1 .6-1 1.4-.8 2.6-.5 .8 0 1-.6 .7-.9 1.7-.7 .4 1-.1 .8-1.3 .3-1.3 .9-1.2 1.2-1 .4zm-2.5 1.9l-1.6 0-.6-1.9 1.2 .4zm187.4-94.8l-1.1-.4 0-1 1.6 .6z",S2={dach:{land:j2,neighbors:M2,perimeter:F2,fade:[260,220,220]},us:{land:[N1],neighbors:[N2],perimeter:c1(N1),fade:[270,220,240]},cn:{land:[C1],neighbors:[C2],perimeter:c1(C1),fade:[270,220,240]},in:{land:[E1],neighbors:[E2],perimeter:c1(E1),fade:[270,220,240]},br:{land:[A1],neighbors:[A2],perimeter:c1(A1),fade:[270,220,240]},jp:{land:[S1],neighbors:["M25.8 453.3l-1.5 2.2-1.2 2.3-.8 2.3-.2 2.5-.6 2.1-.7 2.1-1.8-.9-.8-1.7 .2-2.6-1-3.3-2-3-1.6-1.2-1.1-1.5-.6-1.8-.5-1.9-.8-5.4-.9-2.6 .4-2.4 .9-1.8 .6-1.8 .1-2.7 .5-2.5 11.5-15 2.8-2.9 1.7-1.4 1.4-1.6 1.4-2.2 1.8-1.8 6.2-1.6 1.8-1.6 2.7-.1 1.4 2.2 2.8 2 1.1 2.9-1.6 1.4-.8 1.3-.3 1.5-.1 2.2-.2 2.2-2.3 4.7-2.2 2.9-.7 1.4-1.1 3.8-1.6 3.8-1.5 4.7-2.1 4.9-1.2 1.9-1.3 1.9-3 3.4zm-42.3-46.9l .6 1.5-2.9-.2zM162.6 160.4l .9-2.7 1.5-1.1 2.3-2.3 1.1-1.3 1.3-1.3 1.4-.7 3.3-.2 3.7 .6 3.4 0 2.5 .7 2.2 .1 2.2-.9 2-3.1 1.2-1.6 3.5 9.2 3.2 6.2 2.8 4.6 3.8 8.6 1 4.5-.2 2.7 .5 3.8-.8 2.1-.2 3.4-.4 1.7-.9 3.7 0 3 1.7 .4 .7 2-1.8 5.1-1.4 3.8-1.7 3.2-2.2 2.9-2.4 1-1.6 .3-3.1-.1-2.5-.8-2.2 .2-1.7 1.6 .3 1.7-1.1 1.1-1.8-.9-2-.3-1.7-2.4-2.9 .9-2.6-.1-1.3 1.2 1.4 2.4-2 1.7-.9-1.7-.6-1.6-2 .2-.4 1.6 1.2 2.5-1.4 1.4-1.5 1.6-2.3-1.9 1.6-2.2 .1-1.9-4 2.6-2.6 3.1-1.5-1.3-3.3 1.5-.7 1.7-1-2.4-2.5-3.6-.9-1.9 2.7-.1 1.6 .2 .5-1.6-1.9-1.2-.1-2.2-.9-2.5-.4-2.3 1.3-1.1 .8-1.9 1.4-2.7 2.2-1.4-1.4-1.7 1.1-1.1 3-1.7 .9-2-1.6-1.3 .9-1.7-1.3-2-.8-1.4 .4-3.5 .4-1.8-.4-3.3 0-2.2-1.7 .6-2.5-1-.9-1.9 1.1-1.9 2.4-1.5 2.3-.7 1.5-.1 1.6 1.4 1.6 .5 .6 2.2 2.1-1.1-1.3-1.5-1-2.8-.5-1.9 1-2-1.2-2.5-.3-2.9-.7-1.5-.4-2zm28.1 64.2l-1.7 1.1-2-1.9 1.3-2.2 1.5-1.4zm-11.3-1.2l-.3 1.9-1.8-1.3-1.6-1.2 1.5-2 1.9 1zm-31.4 5.4l-1.6-.6 1.9-2.7 2 0-.5 2.4zm12.7-67.7l-.4 2.7-1.4-.6-.5-3.1 2 0zm-12.8 60.3l-1.6-1.3-.9-1.8 1.3-.8 1.3 1.9zm82.8-48.4l-1.6-.1 1.5-1.4zm-83.7 79.3l-1.5 0-.9-1.5 .6-1.7 2.5-1.6 6.2-1.1 3.4 1.1 .3 1.5-1.2 2-2.9 1.1-2.2 .4zM360.5-30l-2.3 5.3-5.7 6.7-.7 1.6-.5 1.8-1.4 2.9-.8 4.1-1.7 1.7-1.5 4.3-4.7 6.5-1.2 2.3-3.7 3.6-4 5-5 4.5-1 1.8-1.9 2.1-2.1 3.1-3.1 3.1-.7 2.2-1 1.4-2.3 1-1.6 1.3-5.2 8.1-.7 1.4-3.5 4.3-2 3.2-3.2 1.9-3.4 2.7-8.2 4.8-2.3 1.8-4.5 2.2-1.9 0-3.9 1.1-2.6 1.2-1.5-.6-.8-1.8-2 .2-2.2-1.8-2 0-1.4-.8-2.7 .3 .9-7.2-.2-1.5-1.2 1.3-3.2 2.4-2.5 .3 .6-1.5 1.8-2.1-3.2 .3-1.2 1-3.4 4-2 3.4-1.6 .9-.8 1.5-1.4 1.3-2-.5-4-.9 1 3.2-1.9 3.9-1.1-1.1-1.3-2.2 .6-1.8-.8-2.3-1.4-.6 1.2-1.5 3.5-.9 2.2-.4 2.1-.2 1.2-1.4 .2-1.7 1.5-2 .7-2.3 .6-1.6 .4-1.9-1-1.6 .2-2.9 1-7.2-.6-9.5-.3-2.6-1-3.3-.1-1.9 1.5-1.2 2.1-.1 3.3-1 2-1.9 1.3-2.4 2.2-1.9 1.6 .7 2.2 1.1 1.5 .6 2.6 1 2.6 .9 1.7 .7 2.4 .8 1.4 .7 2.7-1.9-.2-1.8 .4-2 1.2-3.5 1.2-1 2.5-1.1 .3-2 .6-2.1 1-1.7 1.5-1.2 1-2.2-.1-1.5 1.9-1.6 .7-1.7 .3-2.5 1.2-3.7 1-1.9 .3-3 .5-1.8 1.1-2.4 .8-2.5-.2-2.2 1.4-1.5 1.7-1.2 2.2-.8 2.2-2.6zm48.1 0l 1.3 2 1.7 1.1 1.2 1.4 1 1.9 1.5 4.5 1.4 3.1 2 .6 1.9 .2 1.5 4.3 .8 3.4-.7 3.6-.2 2.4-.6 1.8-.4-3.9-.9-2.8-.4-2.3-1.1-1.6-3.4-.5-3-.1-1.3-1.3-1.6-.8-2.1 1.6-.9 1.9-.7 1.9-.5 2.1-1.1 5.6-.7 1.8-.9 1.8-1.8-1.9-.5-1.5-.3-1.7-1.5-5.6 .2-5 1.7-6.9 .3-2.3-.4-2.1-.6-2-.5-4zm129.5 0l-1.5 1.8-1.5-.6 1.9-1.1zm-27.4 29.3l-2 1.3 1.1-5.3 1.7-.9 1.9-3.3 4.3-4.3 3.3-.6-3.8 4.6-.3 1.6-1.7 2-2.2 1.7zm-14.5 8.5l-2.5 1.8-2.1 .9-3.2 3.3-1.2 1.8-1.7 .9-1.9-.2-.5 1.9-3.7 4.7-1.3 2.7-1.5 .6-2.6 2.9 .3-2.3 2.6-3.3 0-2.2 1.1-1.9 2.4-2.1 1.6-2.6 1.3-.8 1.4-2.1 1.5-.9-.3-1.5 .5-1.8 2.2 2.3 3.7-.9 3.6-4.5 1.2-.9 1.6 0 .1 2 .1 1.8zm-23.4 34.9l-1.5 .2 2.9-2.7zm-9-14.5l 2.3 1.2 3-.6-.6 1.4-2.9 2.2-1.8 .5-3.4 3.6-1.9 3.6-2.4 2.1-.2 3.7-1.8-1.3-.3-1.5 3.1-4.1 1.1-1.6 1.3-2.6 1.1-1.7 2-4.8zM192.2 146.3l-1.8 1.9-1.1 2.1-2 1.6-3.3 .2-1.9-.3-3.2-.5-4.5-.5-2 0-2.7 .9-1.3 1.3-1.1 1.3-2.3 2.3-1.5 1.1-.2 1.8-1.6 .4-3-2-2.8 .7-1.6 1.6-.7-2.7-1.8-.3-2.4-2.7-1.7 1.2-1.7 1.9-2.4 1.4-1.9-2.5-3.2-1.2-1.7-1.3 3.6-1.7-3-1.3-1.3-.8-2.1-.1 1.9-2.4 .4-2.3 1.8-2.6 1.7-1.3 4.1-1.7 1.8-.1 2.1 .2-1.9-1.5-1.9-.2-1.9-1.5 5.1-9.3-.2-2.9 .1-2-2.7-1.6-4.4-3-1.3-1.4-1 2.1-1.6 .5-.2-2.1-.5-1.6-2.1-1.9-.1-2.7 .5-2.1 1.7-1.4 3.9-2.3 1.1-1.1 2.1-1.3 1.7 .1 1.3-1.5 1.9-.6 2.1-.9 1.6-.1 2.1-1.4 1.7-.5 1.5-1.6 2.3-.3 1.8 0 1.4-1.2 1.4-2 1.9-1 1.3-1.6 1.5-1.8 1.7-1.3 .7-2 .8-1.9 2.1-1.8 2.3-.9 1.7-.2 1.5 1.8 .8 1.8 .6 1.6 3.5 1.4 1.5 .2 2.4 1.1 3.6 0 1.9 1.1 1.4 .7 1.9-2.2 .7-2-1.4-2.1-.6-1.4-.6-1.6-.5-2.3 2-1 2.3-.1 1.7 .5 3.1 .1 1.9-.2 2.6 .3 2.5-1.9 2-1.4 .5-1.9 1.6-1.9 1.7-.3 1.4 1.2 1.3-.9 1.8-.7 .6-2.6 .6-2 1.4-3.7 .4-1.5 1.8 0 1.5 .1 .9 1.3 1.4 1-.2 2.6 1.4 2.4 1.3 1.2 1.4 2.2 .8 1.3 .5 1.9-1.4 .6-1.7-.4-2.2 1.7-2.3 2.2-1.8 .9-2.4 2.8-.9 1.8-1.9 1.8-1.4 2.2-.2 2.1 1 2.2-.1 1.8-1.1 3.6 .1 3.9-.7 1.4-5.9 2.2-1.5 1.2-2.4 3.3-2.7 1-1.7 1.3-2.3 .6-1.7 2.3-1.6 1.2-1.9 .7-1.5 .9-3.1-.3-2.3 .6-1.7 1.8-4.9 1.9-.8 1.6 0 2.8-.2 2-.6 1.7-1.6-.1-.8 1.5 0 1.8 1.5 .8 1.3 .8 1.8 .6 1.2 1 2.6 4.1 2.2 1.9 1.8 1.6 1.1 1.5zM38.8-30l-1 2.3-1.5 .8-2.7 .6-2.5 1.3-1.9 1.2-2-.2-1.5 .1-3.2-.3-4.2-.7-2.2-1.5-2.6-.1-1.2 1.3-1.8 1.9-2.4 1.3-1.9 .8-1.6 1.2-2.4 .6-3 1.1-1.7 .8-2-.5-2.7-1.4-3.3-1.3-4.3-2.8-1.3-1.2-.7-2.2-.9-1.3-1.7-.6-2.4-.7zm-64.3 0l-1.8 .9-1.4 1.1-1.2 1.1-.1-3.1zM-20.7 406.1l-1.8 .7 .4-1.9zm87.2-129.5l-1.5 .4-4.2-2.5-2.8-2.5-1.5-2.6 2-.5 2 1.3 1.1 1.8 4.2 3.2zm2.9 32.1l-2.3-1.1-2.3-.6-.5-2.8 2.4 .5 2.8 1.9zm-3 5.5l-1.4-1.2 1.4 .7zm-54.3 78.1l-1.5 .7-.6-1.8 .2-2 1.7-1 .9 1.5-.8 1.6zm33.5-48.6l-1.6 .2-.4-1.5 1.5-1.2zm-75.6-370.5l 1.3-1.2 1.4-1.1 1.8-.9 3 0 3.1 1.2 1.7 .6 .9 1.3 .7 2.2 1.3 1.2 4.3 2.8 1.9 .8 3.4 1.6 1.7 .9 2.7-.9 2.1-.9 2.4-.4 2.5-1.6 1.9-.8 2.4-1.3 1.3-1.1 1-1.7 2-.5 3.5 1.7 3.5 .6 3.9 .4 1.5-.1 2 .2 1.9-1.2 2.5-1.3 1.7-.6 2.5-.8 1-1.9 259.9-.4-1.4 1.8-1.6 1.5-2 .3-1.7 1.5-.9 1.9 .5 2.7-1.8 2.9-.7 2-.4 3.4-1 1.9-1.4 2.3 .3 2.7-.6 2.4-1.7 1.2-.6 2.4-1 2.2-1.5 1.2-1 1.7-.6 2.1-.3 2-1.9 1-1.8 1.1-1.2 3.5-.4 2 .2 1.8-1.6 1.1-1.8 .5-2.3-.9-2.5-1-2.6-.9-2.6-1-1.5-.6-2.2-1.1-1.6-.7-.9 1.2-2 2-2 2.4-3.2 1.4-2.8 .3-1.5 1.2 .1 1.9 .7 2 .6 3.9 1.3 8.2-1.8 7.4-.1 2.7 .3 1.6 .6 2.4-.9 2.4-.7 2.3-1.1 1.5-.6 2.2-1.2 1.4-2.1 .2-2.2 .4-2.2 .3-2 1 .9 1.7 .8 2.3-2-.4-1.3-1.2-1.4-2.4 .2-2.6-1.4-1-.9-1.3-1.5-.1-1.8 0-.4 1.5-1.2 2.3-.8 3.4-.6 2.6-1.8 .7-1.3 .9-1.4-1.2-1.7 .3-1.6 1.9-.5 1.9-2 1.4-1.9 1.3-1.9 .5-3.2 0-3.1-.1-1.7-.5-2.3 .1-1.7 .3-.4 1.8 1.2 2.8 .6 1.4 1.4 2.1-.7 2-1 1.4-1.4 .7-1.4-1.4-5-.3-1.7-.5-2.2-.8-2.2-1-1.9-1-.6-1.8-.9-2.2-1.5-.9-1.9 1-3 1.3-1.3 2.8-.7 2-1.7 1.3-1.5 1.8-1.3 1.6-1.9 1-1.4 2-1.4 1.2-1.8 0-2.3 .3-1.3 1.2-1.9 .9-2.1 1.4-1.6 .1-2.1 .9-1.9 .6-1.3 1.5-1.7-.1-2.1 1.3-1.1 1.1-3.9 2.3-1.7 1.4-.7 2-1.7 1.4-2.7 1.3-5.4-.5-1.5-1.4-1.4 1.8-3.6-.1-2.1 1.2-3.1-.2-1.3 .9-1.9 .1-8.6 3.5-2 1.7-2 2-1.4 1-2.1 .8-2 .6-1.9-.6-.5 2.3-2.6 .8-3.2-.1-1.4 .6-1.6-1.2 .2-2.2 2.5-.4 7-1.9-.4-2.4 2.5-2.2-3.7-1.2-2.4-.5-.6-1.7-.2-1.9 2.4-1.2 1.8 0-.2-2.5 .9-1.7 4.8-1.4 1.4-1.7 2-1.5 4-3.9 1.5-2.7-.9-2.3-.3-1.8-3.6-3.9 .1-2.7-1.4 1.8-2.7 .2-6.1-2.3-1.6 .9-1.6 1.7-1.5 1.1-2.6 1.5-5.8 6.3-1.8 .3-8.7 2.8-4.3 .9-3.7 2.4-1.4 1.7-1.4 1.8-1.1 3-3.6 3.1-2.2 .7-2.5-.3-1.9-.8-2.6 .7-2.9 .4-1.7-3-1.5-1-2.8 .1-1.5 .9-3.9 5.1-1.6 3 .3 5.7 1.3 2.6 3.3 3.5 7.8 3.5 2-.2 2.1 .4 1.9 2.1 .7 3.1-.2 1.9 .4 2.4-1.8 .9-1.1 2.8-.7 3.3 2 3.1 2.5 1.9 2.5 .7 5 .4 2.4-1.6 .3-2 4.9-2.1 2.9-2.1-.1-1.5 7.8-1.4 4.3 3 2.2 3 2.6 .9 1.7 1.6 1.9 1.5 2.8 .6 2.3 .6 1.8-1.5 1.5 1.8 2.5 1.5 2.5 .3 1.7-.1-.8 2.2-.2 2.8-2.6 1.9 1 1.5-1.3 1.6-2.1 1.4-1.6-.6-.3-1.7-2.3-1.3-2-.1-4.6 1.8-4.4 1.3-4.6 .8-1.6 .7-2.7-1-.3 2-.1 1.9-1.9-.6-1.9 2.1-.6 3.5-2.9 .7-2.2 .7-.8-1.3 .5-1.5-2.5-.8-1.3 .9 .6 2.8 1.5 1-1.3 .8-2.8 1-1.7 2.2-1.3 .8-1.9 1.2-1.6 .3-2.2 2-1.8 2-1.8 .8-1.9 3.6-2.6 1.6-1.4 3.1 .2 2.2 2.4 .4 3.2 4.2 2.7 2.3 3 1.5 3.4 3.3 1 1.2 .5 2.3 .6 6.4 .7 3.2-.1 1.7 1.3 3.3 1.1 5.5 1.5 4.8-.1 3.6-1.1 1.5-.2 2 1.9 2.4 4.8 3.1 1.5 2-.5 3.3 1.3 2 2.8 2 1.1 1.4 1.2 2.1 .1 1.7-.2 2.4-1.8-.3-6.5-4.3-3.5-.3-2.8-1.1-2.6-3.8-2.1-1.4-2.2-.9-6.2 1.8-1.9-.3 1.8 1.5 2.8-.4 2.8-.9 3.5 1.3 .7 3.6 2.4 1.8 1.9 1 2.2 2.3 2 3.3 4.8 4.2 1.7 3.6 .5 2.2 .3 3-2 .6-1.6-.1-2.6 0-2.1 .7-2.2 1.5-5.7 2-1.4 1.6-.9 1.4-1.4 .6-3.3-1.3-3.1-.5-3.8 1.5 1.7 1 2.7-.7 1.8 3.9 4.8 .3 4.9-2.2 1.6 .3 1.4 .7 1.4 1.4 3.5 5.7 2.3 .9 2.1 1.6 2.3 .8-3.3 1.4-4.6 3.3-1.9 .6-1.4 .9 3.3 0 2.6-1.5 2.1 .3 .1 2.4-1.9 7.1-2-2.3-2.3-.6-2.1-.3-1.8 1.9 3.4 3-.7 1.9-1.7-.6 1.9 2-.8 1.5-2.2 .8-.9 1.4 .7 2.6 .7 3.3-.1 1.5-1.6-.9-3.1 1.4-2.1-2.7-2.2 .7-1.5 2.5-1.7 2.2-2.7 .1 .1 1.6-3.2 3.4-.7 2.1-1.5 .9 .4 2.1-.6 1.4-1.5 1.7-1.4 1-1.8 1.8-2.1 .8-3.1 3.8-1.1 2-.5 2.2-2.4 1.3-1.5-.7 .2-1.5-.9-1.3 .4-2.2-1.2 1.3-2.2 .2-.6 2.5 1.5 .5 .9 1.5 .5 2 .6 1.8-1.7 1.2-2 .9-2.7 1.8-2.1 1.1-1.6-.3-2.3-1.5-1.7-.6 1.8 3.4 2.7 .9 1.7-.9 2.1 .5 .3 1.9-.9 1.8-1.6 2.3-.5 2.1 1 3.4-.8 1.3-1.5-1.1-1.2-1.3-1.5 0-1.4-.7-1.5 0-.5 1.9 1.1 1.3 .6 1.6-4.7-.7-2.4 1.6 .4 2.6-1.1 1.3-1.7 .1-2.2 .8-.1 2.2-1.6 2.3-1.8 .5-2.7-1-2.2 .2-1.6-1.5-2-.4-1.5 1.1-.4 1.6-2-.4-.6 1.6 2.6 .9 .1 2.8-3.2 2.2-1.5 1.7-1.5-.3z"],perimeter:c1(S1),fade:[270,220,240]}},$2=`
.ui-rd {
  --ui-rd-ease: cubic-bezier(0.22, 1, 0.36, 1);
  position: relative;
  width: 100%;
  aspect-ratio: 540 / 440;
}
.ui-rd-map,
.ui-rd-art {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
}

/* One full loop around the border every 14 seconds; the offsets keep the layers slightly staggered */
.ui-rd-band {
  animation: ui-rd-travel 14s linear infinite;
}
.ui-rd-band--1 {
  animation-delay: -0.42s;
}
.ui-rd-band--2 {
  animation-delay: -0.84s;
}
@keyframes ui-rd-travel {
  from {
    stroke-dashoffset: 0;
  }
  to {
    stroke-dashoffset: -1000;
  }
}

/* Switching: the old map fades and grows away, the new one settles in from slightly smaller */
.ui-rd-layer {
  transform-box: view-box;
  transform-origin: 270px 220px;
}
.ui-rd-layer[data-phase="enter"] {
  animation: ui-rd-in 520ms var(--ui-rd-ease) both;
}
.ui-rd-layer[data-phase="exit"] {
  animation: ui-rd-out 320ms cubic-bezier(0.4, 0, 1, 1) both;
}
@keyframes ui-rd-in {
  from {
    opacity: 0;
    transform: scale(0.94);
  }
}
@keyframes ui-rd-out {
  to {
    opacity: 0;
    transform: scale(1.04);
  }
}

/* ---------- Region menu ---------- */
.ui-rd-switch {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 1;
  padding: 12px;
  transform: scale(var(--ui-rd-s, 1));
  transform-origin: 0 0;
  font-family: inherit;
  -webkit-font-smoothing: antialiased;
}
.ui-rd-trigger {
  display: flex;
  align-items: center;
  gap: 4px;
  height: 28px;
  margin: 0;
  padding: 0 8px 0 12px;
  border: 1px solid #e5e5e5;
  border-radius: 999px;
  background: #ffffff;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
  color: #171717;
  font: inherit;
  font-size: 13px;
  font-weight: 500;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  transition: transform 160ms var(--ui-rd-ease);
}
.ui-rd-trigger:active {
  transform: scale(0.96);
}
.ui-rd-trigger:focus-visible {
  outline: 2px solid #a8b5ff;
  outline-offset: 2px;
}
.ui-rd-chevron {
  width: 14px;
  height: 14px;
  transition: transform 220ms var(--ui-rd-ease);
}
.ui-rd-trigger[aria-expanded="true"] .ui-rd-chevron {
  transform: rotate(180deg);
}

/* Opening morphs the panel out of a trigger-sized pill in its top-left corner */
.ui-rd-menu {
  --morph: 420ms cubic-bezier(0.32, 0.72, 0, 1);
  position: absolute;
  top: calc(12px + 28px + 6px);
  left: 12px;
  width: 172px;
  /* the shadow sits on the wrapper, so it follows the morphing shape */
  filter: drop-shadow(0 6px 12px rgba(0, 0, 0, 0.08)) drop-shadow(0 1px 2.5px rgba(0, 0, 0, 0.05));
  transition: visibility 0s linear 0s;
}
.ui-rd-menu[data-open="false"] {
  visibility: hidden;
  pointer-events: none;
  transition: visibility 0s linear 300ms;
}
.ui-rd-panel {
  position: relative;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  padding: 5px;
  background: #ffffff;
  border: 1px solid #e5e5e5;
  border-radius: 16px;
  outline: none;
  clip-path: inset(0 0 0 0 round 16px);
  transition: clip-path var(--morph);
}
.ui-rd-menu[data-open="false"] .ui-rd-panel {
  clip-path: inset(0 calc(100% - var(--from-w)) calc(100% - var(--from-h)) 0 round calc(var(--from-h) / 2));
  transition: clip-path 300ms cubic-bezier(0.4, 0, 0.2, 1);
}
/* The rows fade in once the shape has opened up, and out first when closing */
.ui-rd-panel > * {
  transition:
    opacity 220ms ease-out 110ms,
    transform 380ms var(--ui-rd-ease) 60ms;
}
.ui-rd-menu[data-open="false"] .ui-rd-panel > * {
  opacity: 0;
  transition: opacity 120ms ease-in;
}
.ui-rd-menu[data-open="false"] .ui-rd-option {
  transform: translateY(-4px);
}
.ui-rd-fill {
  position: absolute;
  top: 0;
  left: 5px;
  right: 5px;
  border-radius: 10px;
  background: #f5f5f5;
  pointer-events: none;
  transition:
    transform 190ms cubic-bezier(0.25, 1, 0.3, 1),
    height 190ms cubic-bezier(0.25, 1, 0.3, 1),
    opacity 160ms ease-out;
}
.ui-rd-fill[data-glide="false"] {
  transition: opacity 160ms ease-out;
}
.ui-rd-option {
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 7px 8px 7px 10px;
  border-radius: 10px;
  color: #171717;
  font-size: 13px;
  font-weight: 500;
  line-height: 18px;
  cursor: pointer;
}
.ui-rd-option-name {
  flex: 1;
  min-width: 0;
  white-space: nowrap;
}
.ui-rd-check {
  flex: none;
  width: 15px;
  height: 15px;
  opacity: 0;
  transform: scale(0.6);
  transition:
    opacity 160ms ease-out,
    transform 260ms cubic-bezier(0.34, 1.5, 0.64, 1);
}
.ui-rd-check svg {
  display: block;
  width: 100%;
  height: 100%;
}
.ui-rd-option[aria-selected="true"] .ui-rd-check {
  opacity: 1;
  transform: none;
}

@media (prefers-reduced-motion: reduce) {
  .ui-rd-band,
  .ui-rd-layer {
    animation: none !important;
  }
  .ui-rd-layer[data-phase="exit"] {
    display: none;
  }
  .ui-rd-panel,
  .ui-rd-panel > *,
  .ui-rd-fill,
  .ui-rd-check,
  .ui-rd-chevron {
    transition: none !important;
  }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-rd-neighbors { stroke: #5c5c63; }
:where(.dark, [data-theme="dark"]) .ui-rd-land { fill: #2c2c30; stroke: #4a4a50; }
:where(.dark, [data-theme="dark"]) .ui-rd-drop { flood-color: #000000; flood-opacity: 0.45; }
:where(.dark, [data-theme="dark"]) .ui-rd-trigger {
  border-color: rgba(255, 255, 255, 0.08);
  background: #232326;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.4);
  color: #ededed;
}
:where(.dark, [data-theme="dark"]) .ui-rd-chevron-ink { stroke: #8f8f8f; }
:where(.dark, [data-theme="dark"]) .ui-rd-menu {
  filter: drop-shadow(0 6px 12px rgba(0, 0, 0, 0.4)) drop-shadow(0 1px 2.5px rgba(0, 0, 0, 0.35));
}
:where(.dark, [data-theme="dark"]) .ui-rd-panel { background: #232326; border-color: rgba(255, 255, 255, 0.08); }
:where(.dark, [data-theme="dark"]) .ui-rd-fill { background: #2a2a2d; }
:where(.dark, [data-theme="dark"]) .ui-rd-option { color: #ededed; }
`;e1("r",Object.freeze(Object.defineProperty({__proto__:null,RegionDach:y2},Symbol.toStringTag,{value:"Module"})))})}}));
