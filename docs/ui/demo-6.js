System.register(["./runtime.js"],(function(te,Qi){"use strict";var a,e;return{setters:[ke=>{a=ke.r,e=ke.j}],execute:(function(){function ke(t){const i=t.trim();return i?((typeof Intl<"u"&&"Segmenter"in Intl?new Intl.Segmenter(void 0,{granularity:"grapheme"}).segment(i)[Symbol.iterator]().next().value?.segment:Array.from(i)[0])??"?").toLocaleUpperCase():"?"}function pt({logo:t,named:i}){const[l,r]=a.useState(!1),o=t.svg??(t.src&&!l?e.jsx("img",{src:t.src,alt:"",draggable:!1,onError:()=>r(!0)}):null);return!o&&i?null:e.jsx("span",{className:"ui-lmc__mark","aria-hidden":"true",children:o??e.jsx("span",{className:"ui-lmc__tile",children:ke(t.name)})})}const ft=(t,i)=>i>0?(t%i+i)%i:0,ht=(t,i,l)=>Math.min(l,Math.max(i,t));function mt({logos:t,speed:i=40,direction:l="left",rows:r=1,gap:o=56,pauseOnHover:C=!0,grayscale:h=!0,labels:j="none",label:_="Logos of companies using the product",className:y}){const b=a.useRef(null),w=a.useRef([]),N=a.useRef([]),m=a.useRef([]),z=a.useRef([]),O=a.useRef(!1),S=a.useRef(!1),[H,K]=a.useState([]),[E,W]=a.useState(!1),U=r===2&&t.length>1?[{logos:t.filter((s,f)=>f%2===0),dir:l==="left"?1:-1},{logos:t.filter((s,f)=>f%2===1),dir:l==="left"?-1:1}]:[{logos:t,dir:l==="left"?1:-1}],D=a.useRef({speed:i,pauseOnHover:C,split:U});D.current={speed:i,pauseOnHover:C,split:U},a.useEffect(()=>{const s=window.matchMedia("(prefers-reduced-motion: reduce)"),f=()=>W(s.matches);return f(),s.addEventListener("change",f),()=>s.removeEventListener("change",f)},[]),a.useEffect(()=>{if(E)return;const s=()=>{const v=U.map((n,p)=>{const I=N.current[p],u=m.current[p];if(!I||!u)return 2;const d=I.getBoundingClientRect().width,x=z.current[p]??={x:p*d*.5,v:0,w:d,drag:null,seek:0};return x.w>0&&d>0&&x.w!==d&&(x.x=x.x/x.w*d),x.w=d,d>0?Math.ceil(u.clientWidth/d)+1:2});K(n=>n.length===v.length&&n.every((p,I)=>p===v[I])?n:v)};s();const f=new ResizeObserver(s);for(const v of[...N.current,...m.current])v&&f.observe(v);return()=>f.disconnect()},[E,U.length,t,o,j]),a.useEffect(()=>{const s=b.current;if(E||!s)return;let f=0,v=0,n=!1;const p=u=>{const d=v?Math.min(.05,(u-v)/1e3):0;v=u;const{speed:x,pauseOnHover:L,split:V}=D.current,X=L&&(O.current||S.current);V.forEach((R,G)=>{const k=z.current[G],$=w.current[G];if(!(!k||!$||k.w<=0)){if(!k.drag){const J=X?0:x*R.dir,ie=Math.abs(k.v-J)>Math.max(120,x*2)?.55:X?.32:.7;if(k.v+=(J-k.v)*(1-Math.exp(-d/ie)),k.x+=k.v*d,k.seek){const ee=k.seek*(1-Math.exp(-d/.12));k.x+=ee,k.seek=Math.abs(k.seek-ee)<.5?0:k.seek-ee}}k.x=ft(k.x,k.w),$.style.transform=`translate3d(${-k.x}px, 0, 0)`}}),f=n?requestAnimationFrame(p):0},I=new IntersectionObserver(([u])=>{n=u.isIntersecting,n&&!f&&(v=0,f=requestAnimationFrame(p))});return I.observe(s),()=>{I.disconnect(),cancelAnimationFrame(f)}},[E]);const g=s=>f=>{const v=z.current[s];!v||f.pointerType==="mouse"&&f.button!==0||(v.drag={id:f.pointerId,lastX:f.clientX,lastT:f.timeStamp,moved:0,captured:!1},v.v=0)},T=s=>f=>{const v=z.current[s],n=v?.drag;if(!v||!n||n.id!==f.pointerId)return;const p=f.clientX-n.lastX,I=Math.max(1,f.timeStamp-n.lastT)/1e3;n.moved+=Math.abs(p),!n.captured&&n.moved>4&&(n.captured=!0,f.currentTarget.setPointerCapture(f.pointerId),f.currentTarget.setAttribute("data-dragging","")),v.x-=p,v.v=v.v*.6+-p/I*.4,n.lastX=f.clientX,n.lastT=f.timeStamp},A=s=>f=>{const v=z.current[s],n=v?.drag;if(!(!v||!n||n.id!==f.pointerId)&&(f.timeStamp-n.lastT>80&&(v.v=0),v.v=ht(v.v,-2400,2400),v.drag=null,f.currentTarget.removeAttribute("data-dragging"),n.captured)){const p=f.currentTarget,I=u=>{u.preventDefault(),u.stopPropagation()};p.addEventListener("click",I,{capture:!0,once:!0}),setTimeout(()=>p.removeEventListener("click",I,{capture:!0}),0)}},P=s=>f=>{const v=z.current[s],n=m.current[s];if(E||!v||!n)return;const p=n.getBoundingClientRect(),I=f.currentTarget.getBoundingClientRect(),u=Math.min(96,p.width*.15);I.left<p.left+u?v.seek=I.left-(p.left+u):I.right>p.right-u&&(v.seek=I.right-(p.right-u))},q=(s,f,v,n)=>{const p=e.jsxs(e.Fragment,{children:[e.jsx(pt,{logo:s,named:j!=="none"}),j!=="none"?e.jsx("span",{className:"ui-lmc__name",title:s.name,children:s.name}):e.jsx("span",{className:"ui-lmc__sr",children:s.name})]});return e.jsx("li",{className:"ui-lmc__item",style:{"--ui-lmc-brand":s.color,"--ui-lmc-scale":s.scale},children:s.href?e.jsx("a",{className:"ui-lmc__link",href:s.href,draggable:!1,tabIndex:v?void 0:-1,onFocus:v?P(f):void 0,children:p}):e.jsx("span",{className:"ui-lmc__link",children:p})},`${n}-${s.name}`)},B=t.some(s=>s.href),F=s=>{if(s.key!=="ArrowLeft"&&s.key!=="ArrowRight")return;const f=s.key==="ArrowLeft";if(s.target instanceof HTMLAnchorElement){const v=Array.from(s.target.closest("ul")?.querySelectorAll("a[href]")??[]),n=v[v.indexOf(s.target)+(f?-1:1)];n&&(s.preventDefault(),n.focus());return}if(!(E||s.target!==s.currentTarget)){s.preventDefault();for(const v of z.current)v&&(v.seek+=f?-160:160)}};if(t.length===0)return null;const Q={"--ui-lmc-gap":`${o}px`},Z=["ui-lmc",y].filter(Boolean).join(" ");return e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-logo-marquee-clean",precedence:"default",children:gt}),e.jsx("div",{ref:b,className:Z,style:Q,role:"region","aria-label":_,tabIndex:!B&&!E?0:void 0,onKeyDown:F,"data-labels":j,"data-grayscale":h||void 0,"data-static":E||void 0,onPointerEnter:s=>{s.pointerType!=="touch"&&(O.current=!0)},onPointerLeave:()=>O.current=!1,onFocus:s=>S.current=s.target.matches(":focus-visible"),onBlur:s=>{s.currentTarget.contains(s.relatedTarget)||(S.current=!1)},children:E?e.jsx("ul",{className:"ui-lmc__wrap",children:t.map((s,f)=>q(s,0,!0,f))}):U.map((s,f)=>e.jsx("div",{ref:v=>{m.current[f]=v},className:"ui-lmc__row",onPointerDown:g(f),onPointerMove:T(f),onPointerUp:A(f),onPointerCancel:A(f),children:e.jsx("div",{ref:v=>{w.current[f]=v},className:"ui-lmc__track",children:Array.from({length:Math.max(2,H[f]??2)},(v,n)=>e.jsx("ul",{ref:n===0?p=>{N.current[f]=p}:void 0,className:"ui-lmc__set","aria-hidden":n>0||void 0,inert:n>0||void 0,children:s.logos.map((p,I)=>q(p,f,n===0,I))},n))})},f))})]})}const gt=`
.ui-lmc {
  --ui-lmc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-lmc-h: 24px;
  --ui-lmc-g: var(--ui-lmc-gap, 56px);
  --ui-lmc-row-gap: 24px;
  --ui-lmc-fade: min(20%, 168px);
  --ui-lmc-muted: rgba(0, 0, 0, 0.36);
  --ui-lmc-ink: rgba(0, 0, 0, 0.88);
  --ui-lmc-label: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-lmc-dim: 0.6;
  --ui-lmc-accent: var(--aui-info, #0070d6);
  --ui-lmc-tile: #fff;
  --ui-lmc-tile-ink: rgba(0, 0, 0, 0.61);
  --ui-lmc-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-lmc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  container-type: inline-size;
  display: grid;
  gap: var(--ui-lmc-row-gap);
  width: 100%;
  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  -webkit-font-smoothing: antialiased;
}
.ui-lmc *, .ui-lmc *::before, .ui-lmc *::after { box-sizing: border-box; }
/* Narrow containers (phones): smaller logos, tighter gaps */
@container (max-width: 520px) {
  .ui-lmc__row, .ui-lmc__wrap { --ui-lmc-h: 20px; --ui-lmc-g: calc(var(--ui-lmc-gap, 56px) * 0.62); }
  .ui-lmc { --ui-lmc-row-gap: 20px; }
}

.ui-lmc__row {
  overflow: hidden;
  /* Vertical page scroll stays native; horizontal swipes scrub the strip */
  touch-action: pan-y;
  cursor: grab;
  user-select: none;
  -webkit-user-select: none;
  /* A long, eased fade – the marks dissolve into the white instead of hitting an edge */
  -webkit-mask-image: linear-gradient(90deg, transparent 0, rgba(0, 0, 0, 0.35) calc(var(--ui-lmc-fade) * 0.4), #000 var(--ui-lmc-fade), #000 calc(100% - var(--ui-lmc-fade)), rgba(0, 0, 0, 0.35) calc(100% - var(--ui-lmc-fade) * 0.4), transparent 100%);
  mask-image: linear-gradient(90deg, transparent 0, rgba(0, 0, 0, 0.35) calc(var(--ui-lmc-fade) * 0.4), #000 var(--ui-lmc-fade), #000 calc(100% - var(--ui-lmc-fade)), rgba(0, 0, 0, 0.35) calc(100% - var(--ui-lmc-fade) * 0.4), transparent 100%);
  /* Room for focus rings so they aren't clipped */
  padding-block: 8px;
}
.ui-lmc__row[data-dragging] { cursor: grabbing; }
.ui-lmc__track {
  display: flex;
  width: max-content;
  will-change: transform;
}
.ui-lmc__set,
.ui-lmc__wrap {
  display: flex;
  align-items: center;
  margin: 0;
  padding: 0;
  list-style: none;
}
.ui-lmc__set { flex: none; }
/* Every logo carries its gap on the right, so one set's width is exactly the wrap distance */
.ui-lmc__item { flex: none; margin-inline-end: var(--ui-lmc-g); }

.ui-lmc__link {
  display: flex;
  align-items: center;
  gap: calc(var(--ui-lmc-h) * 0.36);
  border-radius: 6px;
  color: var(--ui-lmc-muted);
  text-decoration: none;
  transition: color 240ms var(--ui-lmc-ease), opacity 240ms var(--ui-lmc-ease);
  -webkit-user-drag: none;
}
.ui-lmc[data-labels="below"] .ui-lmc__link { flex-direction: column; gap: 8px; }
.ui-lmc:focus-visible { outline: 2px solid var(--ui-lmc-focus); outline-offset: -2px; }
.ui-lmc__link:focus-visible { outline: 2px solid var(--ui-lmc-focus); outline-offset: 2px; }

/* Consistent optical height: every mark fills the same box, nudged by its own scale */
.ui-lmc__mark {
  display: grid;
  place-items: center;
  height: var(--ui-lmc-h);
  transition: color 240ms var(--ui-lmc-ease);
}
.ui-lmc__mark > svg,
.ui-lmc__mark > img {
  display: block;
  height: calc(var(--ui-lmc-h) * var(--ui-lmc-scale, 1));
  width: auto;
  max-width: calc(var(--ui-lmc-h) * 5);
  pointer-events: none;
}
.ui-lmc__name {
  /* A long company name ends in an ellipsis; the full name is in the title */
  max-width: calc(var(--ui-lmc-h) * 9);
  overflow: hidden;
  font-size: calc(var(--ui-lmc-h) * 0.66);
  font-weight: 500;
  letter-spacing: -0.01em;
  line-height: 1.2;
  white-space: nowrap;
  text-overflow: ellipsis;
}
/* A logo without artwork: a small white tile with a hairline shadow and its first letter */
.ui-lmc__tile {
  display: grid;
  place-items: center;
  width: var(--ui-lmc-h);
  height: var(--ui-lmc-h);
  border-radius: 6px;
  background: var(--ui-lmc-tile);
  box-shadow: var(--ui-lmc-shadow);
  color: var(--ui-lmc-tile-ink);
  font-size: calc(var(--ui-lmc-h) * 0.5);
  font-weight: 500;
  line-height: 1;
}
.ui-lmc[data-labels="below"] .ui-lmc__name {
  font-size: 12px;
  font-weight: 400;
  line-height: 16px;
  letter-spacing: 0;
  color: var(--ui-lmc-label);
}
.ui-lmc__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}

/* Grayscale: quiet gray marks, images without colour – the hovered logo lifts to its brand colour */
.ui-lmc[data-grayscale] .ui-lmc__mark > img { filter: grayscale(1); opacity: 0.5; transition: filter 240ms var(--ui-lmc-ease), opacity 240ms var(--ui-lmc-ease); }
.ui-lmc:not([data-grayscale]) .ui-lmc__mark { color: var(--ui-lmc-brand, var(--ui-lmc-ink)); }
.ui-lmc:not([data-grayscale]) .ui-lmc__link { color: var(--ui-lmc-ink); }
@media (hover: hover) {
  .ui-lmc__link:hover,
  .ui-lmc__link:focus-visible { color: var(--ui-lmc-ink); }
  .ui-lmc[data-grayscale] .ui-lmc__link:hover .ui-lmc__mark,
  .ui-lmc[data-grayscale] .ui-lmc__link:focus-visible .ui-lmc__mark { color: var(--ui-lmc-brand, var(--ui-lmc-ink)); }
  .ui-lmc[data-grayscale] .ui-lmc__link:hover img { filter: none; opacity: 1; }
  /* Full colour: the others step back while one is hovered */
  .ui-lmc:not([data-grayscale]) .ui-lmc__set:has(.ui-lmc__link:hover) .ui-lmc__link:not(:hover) { opacity: var(--ui-lmc-dim); }
  /* No colour flicker under the pointer while scrubbing */
  .ui-lmc[data-grayscale] .ui-lmc__row[data-dragging] .ui-lmc__link { color: var(--ui-lmc-muted); }
  .ui-lmc[data-grayscale] .ui-lmc__row[data-dragging] .ui-lmc__mark { color: inherit; }
}

/* Reduced motion: a static, centred, wrapping row */
.ui-lmc__wrap {
  flex-wrap: wrap;
  justify-content: center;
  row-gap: calc(var(--ui-lmc-g) * 0.5);
  padding: 8px 16px;
}
.ui-lmc__wrap .ui-lmc__item { margin-inline: calc(var(--ui-lmc-g) * 0.5); }

@media (pointer: coarse) {
  /* Bigger touch targets for linked logos */
  a.ui-lmc__link { min-height: 44px; padding-inline: 4px; }
}
@media (prefers-reduced-motion: reduce) {
  .ui-lmc__link, .ui-lmc__mark, .ui-lmc__mark > img { transition: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-lmc {
  --ui-lmc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  --ui-lmc-muted: rgba(255, 255, 255, 0.4);
  --ui-lmc-ink: rgba(255, 255, 255, 0.88);
  --ui-lmc-label: var(--aui-muted, rgba(255, 255, 255, 0.45));
  --ui-lmc-accent: var(--aui-info, #4fb0fe);
  --ui-lmc-tile: #1c1c1e;
  --ui-lmc-tile-ink: rgba(255, 255, 255, 0.61);
  --ui-lmc-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.08), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
}
`;te("l",Object.freeze(Object.defineProperty({__proto__:null,LogoMarquee:mt},Symbol.toStringTag,{value:"Module"})));function vt(t){const i=t.trim();return i?((typeof Intl<"u"&&"Segmenter"in Intl?new Intl.Segmenter(void 0,{granularity:"grapheme"}).segment(i)[Symbol.iterator]().next().value?.segment:Array.from(i)[0])??"?").toLocaleUpperCase():"?"}function xt({logo:t,named:i}){const[l,r]=a.useState(!1),o=t.svg??(t.src&&!l?e.jsx("img",{src:t.src,alt:"",draggable:!1,onError:()=>r(!0)}):null);return!o&&i?null:e.jsx("span",{className:"ui-lm__mark","aria-hidden":"true",children:o??e.jsx("span",{className:"ui-lm__tile",children:vt(t.name)})})}const bt=(t,i)=>i>0?(t%i+i)%i:0,_t=(t,i,l)=>Math.min(l,Math.max(i,t));function wt({logos:t,speed:i=40,direction:l="left",rows:r=1,gap:o=56,pauseOnHover:C=!0,grayscale:h=!0,labels:j="none",label:_="Logos of companies using the product",className:y}){const b=a.useRef(null),w=a.useRef([]),N=a.useRef([]),m=a.useRef([]),z=a.useRef([]),O=a.useRef(!1),S=a.useRef(!1),[H,K]=a.useState([]),[E,W]=a.useState(!1),U=r===2&&t.length>1?[{logos:t.filter((s,f)=>f%2===0),dir:l==="left"?1:-1},{logos:t.filter((s,f)=>f%2===1),dir:l==="left"?-1:1}]:[{logos:t,dir:l==="left"?1:-1}],D=a.useRef({speed:i,pauseOnHover:C,split:U});D.current={speed:i,pauseOnHover:C,split:U},a.useEffect(()=>{const s=window.matchMedia("(prefers-reduced-motion: reduce)"),f=()=>W(s.matches);return f(),s.addEventListener("change",f),()=>s.removeEventListener("change",f)},[]),a.useEffect(()=>{if(E)return;const s=()=>{const v=U.map((n,p)=>{const I=N.current[p],u=m.current[p];if(!I||!u)return 2;const d=I.getBoundingClientRect().width,x=z.current[p]??={x:p*d*.5,v:0,w:d,drag:null,seek:0};return x.w>0&&d>0&&x.w!==d&&(x.x=x.x/x.w*d),x.w=d,d>0?Math.ceil(u.clientWidth/d)+1:2});K(n=>n.length===v.length&&n.every((p,I)=>p===v[I])?n:v)};s();const f=new ResizeObserver(s);for(const v of[...N.current,...m.current])v&&f.observe(v);return()=>f.disconnect()},[E,U.length,t,o,j]),a.useEffect(()=>{const s=b.current;if(E||!s)return;let f=0,v=0,n=!1;const p=u=>{const d=v?Math.min(.05,(u-v)/1e3):0;v=u;const{speed:x,pauseOnHover:L,split:V}=D.current,X=L&&(O.current||S.current);V.forEach((R,G)=>{const k=z.current[G],$=w.current[G];if(!(!k||!$||k.w<=0)){if(!k.drag){const J=X?0:x*R.dir,ie=Math.abs(k.v-J)>Math.max(120,x*2)?.55:X?.32:.7;if(k.v+=(J-k.v)*(1-Math.exp(-d/ie)),k.x+=k.v*d,k.seek){const ee=k.seek*(1-Math.exp(-d/.12));k.x+=ee,k.seek=Math.abs(k.seek-ee)<.5?0:k.seek-ee}}k.x=bt(k.x,k.w),$.style.transform=`translate3d(${-k.x}px, 0, 0)`}}),f=n?requestAnimationFrame(p):0},I=new IntersectionObserver(([u])=>{n=u.isIntersecting,n&&!f&&(v=0,f=requestAnimationFrame(p))});return I.observe(s),()=>{I.disconnect(),cancelAnimationFrame(f)}},[E]);const g=s=>f=>{const v=z.current[s];!v||f.pointerType==="mouse"&&f.button!==0||(v.drag={id:f.pointerId,lastX:f.clientX,lastT:f.timeStamp,moved:0,captured:!1},v.v=0)},T=s=>f=>{const v=z.current[s],n=v?.drag;if(!v||!n||n.id!==f.pointerId)return;const p=f.clientX-n.lastX,I=Math.max(1,f.timeStamp-n.lastT)/1e3;n.moved+=Math.abs(p),!n.captured&&n.moved>4&&(n.captured=!0,f.currentTarget.setPointerCapture(f.pointerId),f.currentTarget.setAttribute("data-dragging","")),v.x-=p,v.v=v.v*.6+-p/I*.4,n.lastX=f.clientX,n.lastT=f.timeStamp},A=s=>f=>{const v=z.current[s],n=v?.drag;if(!(!v||!n||n.id!==f.pointerId)&&(f.timeStamp-n.lastT>80&&(v.v=0),v.v=_t(v.v,-2400,2400),v.drag=null,f.currentTarget.removeAttribute("data-dragging"),n.captured)){const p=f.currentTarget,I=u=>{u.preventDefault(),u.stopPropagation()};p.addEventListener("click",I,{capture:!0,once:!0}),setTimeout(()=>p.removeEventListener("click",I,{capture:!0}),0)}},P=s=>f=>{const v=z.current[s],n=m.current[s];if(E||!v||!n)return;const p=n.getBoundingClientRect(),I=f.currentTarget.getBoundingClientRect(),u=Math.min(96,p.width*.15);I.left<p.left+u?v.seek=I.left-(p.left+u):I.right>p.right-u&&(v.seek=I.right-(p.right-u))},q=(s,f,v,n)=>{const p=e.jsxs(e.Fragment,{children:[e.jsx(xt,{logo:s,named:j!=="none"}),j!=="none"?e.jsx("span",{className:"ui-lm__name",title:s.name,children:s.name}):e.jsx("span",{className:"ui-lm__sr",children:s.name})]});return e.jsx("li",{className:"ui-lm__item",style:{"--ui-lm-brand":s.color,"--ui-lm-scale":s.scale},children:s.href?e.jsx("a",{className:"ui-lm__link",href:s.href,draggable:!1,tabIndex:v?void 0:-1,onFocus:v?P(f):void 0,children:p}):e.jsx("span",{className:"ui-lm__link",children:p})},`${n}-${s.name}`)},B=t.some(s=>s.href),F=s=>{if(s.key!=="ArrowLeft"&&s.key!=="ArrowRight")return;const f=s.key==="ArrowLeft";if(s.target instanceof HTMLAnchorElement){const v=Array.from(s.target.closest("ul")?.querySelectorAll("a[href]")??[]),n=v[v.indexOf(s.target)+(f?-1:1)];n&&(s.preventDefault(),n.focus());return}if(!(E||s.target!==s.currentTarget)){s.preventDefault();for(const v of z.current)v&&(v.seek+=f?-160:160)}};if(t.length===0)return null;const Q={"--ui-lm-gap":`${o}px`},Z=["ui-lm",y].filter(Boolean).join(" ");return e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-logo-marquee",precedence:"default",children:kt}),e.jsx("div",{ref:b,className:Z,style:Q,role:"region","aria-label":_,tabIndex:!B&&!E?0:void 0,onKeyDown:F,"data-labels":j,"data-grayscale":h||void 0,"data-static":E||void 0,onPointerEnter:s=>{s.pointerType!=="touch"&&(O.current=!0)},onPointerLeave:()=>O.current=!1,onFocus:s=>S.current=s.target.matches(":focus-visible"),onBlur:s=>{s.currentTarget.contains(s.relatedTarget)||(S.current=!1)},children:E?e.jsx("ul",{className:"ui-lm__wrap",children:t.map((s,f)=>q(s,0,!0,f))}):U.map((s,f)=>e.jsx("div",{ref:v=>{m.current[f]=v},className:"ui-lm__row",onPointerDown:g(f),onPointerMove:T(f),onPointerUp:A(f),onPointerCancel:A(f),children:e.jsx("div",{ref:v=>{w.current[f]=v},className:"ui-lm__track",children:Array.from({length:Math.max(2,H[f]??2)},(v,n)=>e.jsx("ul",{ref:n===0?p=>{N.current[f]=p}:void 0,className:"ui-lm__set","aria-hidden":n>0||void 0,inert:n>0||void 0,children:s.logos.map((p,I)=>q(p,f,n===0,I))},n))})},f))})]})}const kt=`
.ui-lm {
  --ui-lm-h: 28px;
  --ui-lm-g: var(--ui-lm-gap, 56px);
  --ui-lm-row-gap: 20px;
  --ui-lm-fade: min(14%, 120px);
  --ui-lm-muted: #9a9a9a;
  --ui-lm-ink: #171717;
  --ui-lm-label: var(--aui-muted, #8f8f8f);
  --ui-lm-dim: 0.75;
  --ui-lm-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-lm-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  container-type: inline-size;
  display: grid;
  gap: var(--ui-lm-row-gap);
  width: 100%;
  min-width: 0;
  font-family: var(--aui-font, "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  -webkit-font-smoothing: antialiased;
}
/* Narrow containers (phones): smaller logos, tighter gaps */
@container (max-width: 520px) {
  .ui-lm__row, .ui-lm__wrap { --ui-lm-h: 22px; --ui-lm-g: calc(var(--ui-lm-gap, 56px) * 0.62); }
}

.ui-lm__row {
  overflow: hidden;
  /* Vertical page scroll stays native; horizontal swipes scrub the strip */
  touch-action: pan-y;
  cursor: grab;
  user-select: none;
  -webkit-user-select: none;
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 var(--ui-lm-fade), #000 calc(100% - var(--ui-lm-fade)), transparent);
  mask-image: linear-gradient(90deg, transparent, #000 var(--ui-lm-fade), #000 calc(100% - var(--ui-lm-fade)), transparent);
  /* Room for focus rings so they aren't clipped */
  padding-block: 6px;
}
.ui-lm__row[data-dragging] { cursor: grabbing; }
.ui-lm__track {
  display: flex;
  width: max-content;
  will-change: transform;
}
.ui-lm__set,
.ui-lm__wrap {
  display: flex;
  align-items: center;
  margin: 0;
  padding: 0;
  list-style: none;
}
.ui-lm__set { flex: none; }
/* Every logo carries its gap on the right, so one set's width is exactly the wrap distance */
.ui-lm__item { flex: none; margin-inline-end: var(--ui-lm-g); }

.ui-lm__link {
  display: flex;
  align-items: center;
  gap: calc(var(--ui-lm-h) * 0.32);
  border-radius: 8px;
  color: var(--ui-lm-muted);
  text-decoration: none;
  transition: color 260ms var(--ui-lm-ease), opacity 260ms var(--ui-lm-ease), filter 260ms var(--ui-lm-ease);
  -webkit-user-drag: none;
}
.ui-lm[data-labels="below"] .ui-lm__link { flex-direction: column; gap: 8px; }
.ui-lm:focus-visible { outline: 2px solid var(--ui-lm-focus); outline-offset: -2px; }
.ui-lm__link:focus-visible { outline: 2px solid var(--ui-lm-focus); outline-offset: 2px; }

/* Consistent optical height: every mark fills the same box, nudged by its own scale */
.ui-lm__mark {
  display: grid;
  place-items: center;
  height: var(--ui-lm-h);
  transition: color 260ms var(--ui-lm-ease);
}
.ui-lm__mark > svg,
.ui-lm__mark > img {
  display: block;
  height: calc(var(--ui-lm-h) * var(--ui-lm-scale, 1));
  width: auto;
  max-width: calc(var(--ui-lm-h) * 5);
  pointer-events: none;
}
.ui-lm__name {
  /* A long company name ends in an ellipsis; the full name is in the title */
  max-width: calc(var(--ui-lm-h) * 9);
  overflow: hidden;
  font-size: calc(var(--ui-lm-h) * 0.68);
  font-weight: 600;
  letter-spacing: -0.025em;
  line-height: 1.15;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.ui-lm__tile {
  display: grid;
  place-items: center;
  width: var(--ui-lm-h);
  height: var(--ui-lm-h);
  border-radius: calc(var(--ui-lm-h) * 0.26);
  background: color-mix(in srgb, currentColor 14%, transparent);
  font-size: calc(var(--ui-lm-h) * 0.5);
  font-weight: 600;
  line-height: 1;
}
.ui-lm[data-labels="below"] .ui-lm__name {
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0;
  color: var(--ui-lm-label);
}
.ui-lm__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}

/* Grayscale: muted marks, images without colour – the hovered logo lifts to its brand colour */
.ui-lm[data-grayscale] .ui-lm__mark > img { filter: grayscale(1); opacity: 0.6; transition: filter 260ms var(--ui-lm-ease), opacity 260ms var(--ui-lm-ease); }
.ui-lm:not([data-grayscale]) .ui-lm__mark { color: var(--ui-lm-brand, var(--ui-lm-ink)); }
.ui-lm:not([data-grayscale]) .ui-lm__link { color: var(--ui-lm-ink); }
@media (hover: hover) {
  .ui-lm__link:hover,
  .ui-lm__link:focus-visible { color: var(--ui-lm-ink); }
  .ui-lm[data-grayscale] .ui-lm__link:hover .ui-lm__mark,
  .ui-lm[data-grayscale] .ui-lm__link:focus-visible .ui-lm__mark { color: var(--ui-lm-brand, var(--ui-lm-ink)); }
  .ui-lm[data-grayscale] .ui-lm__link:hover img { filter: none; opacity: 1; }
  /* Full colour: the others step back a little while one is hovered */
  .ui-lm:not([data-grayscale]) .ui-lm__set:has(.ui-lm__link:hover) .ui-lm__link:not(:hover) { opacity: var(--ui-lm-dim); }
  /* No colour flicker under the pointer while scrubbing */
  .ui-lm[data-grayscale] .ui-lm__row[data-dragging] .ui-lm__link { color: var(--ui-lm-muted); }
  .ui-lm[data-grayscale] .ui-lm__row[data-dragging] .ui-lm__mark { color: inherit; }
}

/* Reduced motion: a static, centred, wrapping row */
.ui-lm__wrap {
  flex-wrap: wrap;
  justify-content: center;
  row-gap: calc(var(--ui-lm-g) * 0.5);
  padding-inline: 8px;
}
.ui-lm__wrap .ui-lm__item { margin-inline: calc(var(--ui-lm-g) * 0.5); }

@media (hover: none) and (pointer: coarse) {
  /* Bigger touch targets for linked logos */
  a.ui-lm__link { min-height: 40px; }
}
@media (prefers-reduced-motion: reduce) {
  .ui-lm__link, .ui-lm__mark, .ui-lm__mark > img { transition: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-lm {
  --ui-lm-muted: #7a7a82;
  --ui-lm-ink: #ededed;
  --ui-lm-label: var(--aui-muted, #8b8b92);
  --ui-lm-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;te("a",Object.freeze(Object.defineProperty({__proto__:null,LogoMarquee:wt},Symbol.toStringTag,{value:"Module"})));function yt({label:t,hint:i,error:l,prefix:r,suffix:o,size:C="md",optional:h=!1,clearable:j=!1,copyable:_=!1,counter:y=!1,onClear:b,onKeyDown:w,className:N,inputClassName:m,id:z,type:O="text",value:S,defaultValue:H,onChange:K,disabled:E,readOnly:W,maxLength:U,ref:D,"aria-describedby":g,...T}){const A=a.useId(),P=z??`${A}-input`,q=`${A}-message`,B=`${A}-count`,F=a.useRef(null),[Q,Z]=a.useState(String(H??"")),s=S!=null?String(S):Q,f=O==="password",[v,n]=a.useState(!1),[p,I]=a.useState(!1),u=a.useRef(0);a.useEffect(()=>()=>window.clearTimeout(u.current),[]);const d=!!l||T["aria-invalid"]===!0||T["aria-invalid"]==="true",x=ye(l)?l:ye(i)?i:null,L=y&&typeof U=="number",V=t==null&&!T["aria-label"]&&!T["aria-labelledby"]&&typeof T.placeholder=="string"?T.placeholder:void 0;a.useEffect(()=>{const $=F.current?.form;if(!$||S!==void 0)return;const J=()=>window.setTimeout(()=>Z(F.current?.value??""));return $.addEventListener("reset",J),()=>$.removeEventListener("reset",J)},[S]);const X=j&&!E&&!W&&s.length>0,R=jt.includes(C)?C:"md",G=()=>{const $=F.current;$&&(Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value")?.set?.call($,""),$.dispatchEvent(new Event("input",{bubbles:!0})),$.focus(),b?.())},k=async()=>{try{await navigator.clipboard.writeText(s)}catch{F.current?.select();return}I(!0),window.clearTimeout(u.current),u.current=window.setTimeout(()=>I(!1),1600)};return e.jsxs("div",{className:["ui-tfc",N].filter(Boolean).join(" "),"data-size":R,"data-invalid":d||void 0,"data-disabled":E||void 0,"data-readonly":W||void 0,children:[e.jsx("style",{href:"ui-text-field-clean",precedence:"default",children:Tt}),t!=null&&e.jsxs("div",{className:"ui-tfc__head",children:[e.jsx("label",{className:"ui-tfc__label",htmlFor:P,children:t}),h&&e.jsx("span",{className:"ui-tfc__optional",children:"Optional"})]}),e.jsxs("div",{className:"ui-tfc__box",onPointerDown:$=>{$.target===F.current||$.target.closest("button")||($.preventDefault(),F.current?.focus())},children:[r!=null&&e.jsx("span",{className:"ui-tfc__affix","data-side":"start",children:typeof r=="string"?e.jsx("span",{className:"ui-tfc__affix-text",children:r}):r}),e.jsx("input",{...T,ref:$=>{F.current=$,typeof D=="function"?D($):D&&(D.current=$)},id:P,className:["ui-tfc__input",m].filter(Boolean).join(" "),type:f&&v?"text":O,value:S,defaultValue:H,disabled:E,readOnly:W,maxLength:U,"aria-label":T["aria-label"]??V,"aria-invalid":d||void 0,"aria-describedby":[g,x?q:null,L?B:null].filter(Boolean).join(" ")||void 0,dir:T.dir??"auto","data-revealed":f?v?"true":"false":void 0,onKeyDown:$=>{$.key==="Escape"&&X&&($.preventDefault(),G()),w?.($)},onChange:$=>{S===void 0&&Z($.target.value),K?.($)}}),o!=null&&e.jsx("span",{className:"ui-tfc__affix","data-side":"end",children:o}),X&&e.jsx("button",{type:"button",className:"ui-tfc__action","aria-label":"Clear",tabIndex:-1,onClick:G,children:e.jsx(Nt,{})}),f&&!E&&e.jsx("button",{type:"button",className:"ui-tfc__action","aria-label":v?"Hide password":"Show password","aria-pressed":v,onClick:()=>n($=>!$),children:e.jsx("span",{className:"ui-tfc__swap",children:v?e.jsx(Ct,{}):e.jsx(St,{})},v?"hide":"show")}),_&&e.jsx("button",{type:"button",className:"ui-tfc__action","data-copied":p||void 0,"aria-label":p?"Copied":"Copy",onClick:k,disabled:E||!s,children:e.jsx("span",{className:"ui-tfc__swap",children:p?e.jsx(Mt,{}):e.jsx(zt,{})},p?"done":"copy")}),_&&e.jsx("span",{className:"ui-tfc__sr",role:"status",children:p?"Copied":""})]}),(x||L)&&e.jsxs("div",{className:"ui-tfc__foot",children:[e.jsx("p",{className:"ui-tfc__message",id:q,dir:"auto","aria-live":ye(l)?"polite":void 0,children:x},ye(l)?"error":"hint"),L&&e.jsxs("span",{className:"ui-tfc__count",id:B,"data-full":s.length===U||void 0,"data-over":s.length>U||void 0,children:[s.length,"/",U]})]})]})}const jt=["sm","md","lg"],ye=t=>t!=null&&typeof t!="boolean"&&t!=="";function Nt(){return e.jsx("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"currentColor","aria-hidden":"true",children:e.jsx("path",{d:"M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm3.53 12.22a.75.75 0 1 1-1.06 1.06L12 13.06l-2.47 2.47a.75.75 0 0 1-1.06-1.06L10.94 12 8.47 9.53a.75.75 0 0 1 1.06-1.06L12 10.94l2.47-2.47a.75.75 0 1 1 1.06 1.06L13.06 12l2.47 2.47Z"})})}function St(){return e.jsxs("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[e.jsx("path",{d:"M21.544 11.045C21.848 11.471 22 11.685 22 12c0 .316-.152.529-.456.955C20.178 14.871 16.689 19 12 19c-4.69 0-8.178-4.13-9.544-6.045C2.152 12.529 2 12.315 2 12c0-.316.152-.529.456-.955C3.822 9.129 7.311 5 12 5c4.69 0 8.178 4.13 9.544 6.045Z"}),e.jsx("path",{d:"M15 12a3 3 0 1 0-6 0 3 3 0 0 0 6 0Z"})]})}function Ct(){return e.jsxs("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[e.jsx("path",{d:"M19.439 15.439c.996-.91 1.719-1.82 2.105-2.36.304-.426.456-.64.456-.955 0-.316-.152-.529-.456-.955C20.178 9.253 16.689 5.124 12 5.124c-.908 0-1.77.155-2.582.418M6.74 6.869c-2.09 1.267-3.6 3.083-4.284 4.04-.304.426-.456.64-.456.955 0 .316.152.529.456.955C3.822 14.735 7.311 18.864 12 18.864c2.008 0 3.786-.757 5.26-1.746"}),e.jsx("path",{d:"M9.858 10a2.98 2.98 0 0 0-.858 2.124 3 3 0 0 0 5.124 2.12M3 3l18 18"})]})}function zt(){return e.jsxs("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[e.jsx("path",{d:"M9 15c0-2.828 0-4.243.879-5.121C10.757 9 12.172 9 15 9h1c2.828 0 4.243 0 5.121.879C22 10.757 22 12.172 22 15v1c0 2.828 0 4.243-.879 5.121C20.243 22 18.828 22 16 22h-1c-2.828 0-4.243 0-5.121-.879C9 20.243 9 18.828 9 16v-1Z"}),e.jsx("path",{d:"M17 9c-.003-2.957-.047-4.489-.908-5.538a4 4 0 0 0-.554-.554C14.43 2 12.788 2 9.5 2c-3.287 0-4.931 0-6.038.908a4 4 0 0 0-.554.554C2 4.57 2 6.212 2 9.5c0 3.287 0 4.931.908 6.038a4 4 0 0 0 .554.554c1.05.86 2.58.906 5.538.908"})]})}function Mt(){return e.jsx("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:e.jsx("path",{className:"ui-tfc__check",d:"M5 12.5 9.5 17 19 7",pathLength:1})})}const Tt=`
/* Colors and motion as variables – override them on .ui-tfc (see Theming in the docs) */
.ui-tfc {
  --ui-tfc-title: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-tfc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-tfc-muted: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-tfc-subtle: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-tfc-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.3));
  --ui-tfc-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-tfc-surface: var(--aui-surface, #ffffff);
  --ui-tfc-wash: rgba(0, 0, 0, 0.04);
  --ui-tfc-readonly: rgba(0, 0, 0, 0.02);
  --ui-tfc-shadow: 0 0 0 0.5px var(--aui-border, rgba(0, 0, 0, 0.08)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-tfc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.13)), 0 1px 1px -1px rgba(0, 0, 0, 0.12), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  --ui-tfc-shadow-focus: 0 0 0 1px var(--aui-border-strong, rgba(0, 0, 0, 0.28)), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  --ui-tfc-danger: var(--aui-danger, #c4320a);
  --ui-tfc-danger-edge: color-mix(in srgb, var(--aui-red, #f04438) 55%, transparent);
  --ui-tfc-danger-edge-focus: rgba(229, 72, 77, 0.8);
  --ui-tfc-success: var(--aui-success, #1e8a4f);
  --ui-tfc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-tfc-ease: cubic-bezier(0.22, 1, 0.36, 1);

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
  color: var(--ui-tfc-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-tfc[data-size="sm"] { --h: 28px; --px: 8px; --fs: 13px; --radius: calc(var(--aui-radius, 7px) - 1px); }
.ui-tfc[data-size="lg"] { --h: 36px; --px: 12px; --fs: 14px; --radius: calc(var(--aui-radius, 7px) + 1px); }
/* Touch screens: a comfortable tap height, and 16px text so iOS doesn't zoom in on focus */
@media (pointer: coarse) {
  .ui-tfc { --fs: 16px; }
  .ui-tfc[data-size="sm"] { --h: 34px; }
  .ui-tfc[data-size="md"] { --h: 38px; }
  .ui-tfc[data-size="lg"] { --h: 40px; }
}

.ui-tfc__head { display: flex; align-items: baseline; gap: 6px; min-width: 0; }
.ui-tfc__label { min-width: 0; font-weight: 500; color: var(--ui-tfc-title); overflow-wrap: anywhere; cursor: default; }
.ui-tfc__optional { flex: none; font-size: 12px; line-height: 16px; color: var(--ui-tfc-subtle); }

/* The box: white, a hairline shadow as its edge; hover and focus only make that edge firmer */
.ui-tfc__box {
  display: flex;
  align-items: center;
  gap: 6px;
  box-sizing: border-box;
  height: var(--h);
  min-width: 0;
  padding-block: 0;
  padding-inline: var(--px) calc(var(--px) - 4px);
  border-radius: var(--radius);
  background: var(--ui-tfc-surface);
  box-shadow: var(--ui-tfc-shadow);
  cursor: text;
  transition: box-shadow 140ms ease, background-color 140ms ease;
}
/* Without a button at the end, both sides sit at the same distance */
.ui-tfc__box:not(:has(.ui-tfc__action)) { padding-inline-end: var(--px); }
.ui-tfc__box:hover { box-shadow: var(--ui-tfc-shadow-hover); }
.ui-tfc__box:focus-within { box-shadow: var(--ui-tfc-shadow-focus); }
.ui-tfc[data-invalid] .ui-tfc__box { box-shadow: 0 0 0 1px var(--ui-tfc-danger-edge), 0 1px 2px 0 rgba(0, 0, 0, 0.05); }
.ui-tfc[data-invalid] .ui-tfc__box:focus-within { box-shadow: 0 0 0 1px var(--ui-tfc-danger-edge-focus), 0 1px 2px 0 rgba(0, 0, 0, 0.05); }
.ui-tfc[data-readonly] .ui-tfc__box { background: var(--ui-tfc-readonly); box-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.08); cursor: default; }
.ui-tfc[data-disabled] .ui-tfc__box { background: var(--ui-tfc-readonly); box-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06); cursor: not-allowed; }
.ui-tfc[data-disabled] { opacity: 0.55; }
.ui-tfc[data-invalid] .ui-tfc__box { animation: ui-tfc-nudge 320ms var(--ui-tfc-ease); }

.ui-tfc__input {
  flex: 1;
  min-width: 0;
  height: 100%;
  margin: 0;
  padding: 0;
  border: 0;
  outline: 0;
  background: transparent;
  font: inherit;
  font-size: var(--fs);
  color: var(--ui-tfc-ink);
  text-overflow: ellipsis;
  -webkit-appearance: none;
  appearance: none;
}
/* Next to a prefix or suffix the value keeps at least 6em – they shrink first */
.ui-tfc__box:has(> .ui-tfc__affix) .ui-tfc__input { flex: 1 0 6em; min-width: 6em; }
.ui-tfc__input::placeholder { color: var(--ui-tfc-faint); opacity: 1; }
.ui-tfc__input:disabled { cursor: not-allowed; }
.ui-tfc__input[type="search"]::-webkit-search-cancel-button { display: none; }
.ui-tfc__input[type="number"] { -moz-appearance: textfield; font-variant-numeric: tabular-nums; }
.ui-tfc__input[type="number"]::-webkit-inner-spin-button,
.ui-tfc__input[type="number"]::-webkit-outer-spin-button { -webkit-appearance: none; margin: 0; }
/* Revealing a password: the characters come out of a short blur */
.ui-tfc__input[data-revealed] { animation: ui-tfc-reveal 260ms var(--ui-tfc-ease); }
.ui-tfc__input[data-revealed="false"] { animation-name: ui-tfc-reveal-hide; }

/* Prefix and suffix: quiet text or an icon inside the box */
.ui-tfc__affix {
  display: inline-flex;
  flex: 0 1 auto;
  align-items: center;
  min-width: 0;
  max-width: 70%;
  font-size: var(--fs);
  color: var(--ui-tfc-subtle);
  white-space: nowrap;
  user-select: none;
  overflow: hidden;
  text-overflow: ellipsis;
}
/* Text right against the value, as if it were part of it ("https://" + "acme") */
.ui-tfc__affix[data-side="start"] { margin-inline-end: -6px; }
.ui-tfc__affix[data-side="end"] { max-width: 40%; margin-inline-start: -6px; }
/* A long prefix loses its start: "…/workspaces/" stays next to the value */
.ui-tfc__affix-text { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ui-tfc__affix[data-side="start"]:dir(ltr) .ui-tfc__affix-text { direction: rtl; text-align: left; }
.ui-tfc__affix[data-side="start"]:dir(ltr) .ui-tfc__affix-text::after { content: "\\200E"; }
/* An icon keeps its distance */
.ui-tfc__affix[data-side]:has(> svg) { margin: 0; color: var(--ui-tfc-icon); }
.ui-tfc__affix > svg { display: block; width: 16px; height: 16px; flex: none; }

/* Clear, reveal and copy: small ghost buttons at the end */
.ui-tfc__action {
  display: grid;
  place-items: center;
  flex: none;
  width: calc(var(--h) - 8px);
  height: calc(var(--h) - 8px);
  position: relative;
  max-width: 26px;
  max-height: 26px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 5px;
  background: transparent;
  color: var(--ui-tfc-icon);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 140ms ease, color 140ms ease;
}
.ui-tfc__action + .ui-tfc__action { margin-left: -4px; }
/* Touch screens: bigger buttons and a hit area that reaches past them */
@media (pointer: coarse) {
  .ui-tfc__action { width: 32px; height: 32px; max-width: none; max-height: none; }
  .ui-tfc__action::before { content: ""; position: absolute; inset: -4px; }
}
.ui-tfc__action:hover:not(:disabled) { background: var(--ui-tfc-wash); color: var(--ui-tfc-ink); }
.ui-tfc__action:focus-visible { outline: 2px solid var(--ui-tfc-focus); outline-offset: -2px; }
.ui-tfc__action:disabled { opacity: 0.4; cursor: default; }
.ui-tfc__action[data-copied] { color: var(--ui-tfc-success); }
.ui-tfc__action svg { display: block; }
.ui-tfc__swap { display: grid; animation: ui-tfc-swap 280ms var(--ui-tfc-ease); }
.ui-tfc__check { stroke-dasharray: 1; animation: ui-tfc-draw 320ms 60ms var(--ui-tfc-ease) both; }

/* Under the field: the hint, or the error in its place, and the count */
.ui-tfc__foot { display: flex; align-items: flex-start; gap: 12px; min-width: 0; }
.ui-tfc__message {
  flex: 1;
  min-width: 0;
  margin: 0;
  font-size: 12px;
  line-height: 16px;
  color: var(--ui-tfc-subtle);
  overflow-wrap: anywhere;
  animation: ui-tfc-message 260ms var(--ui-tfc-ease);
}
.ui-tfc[data-invalid] .ui-tfc__message { color: var(--ui-tfc-danger); }
.ui-tfc__count { flex: none; margin-left: auto; font-size: 12px; line-height: 16px; font-variant-numeric: tabular-nums; color: var(--ui-tfc-faint); transition: color 140ms ease; }
.ui-tfc__count[data-over] { color: var(--ui-tfc-danger); }
.ui-tfc__sr { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }
.ui-tfc__count[data-full] { color: var(--ui-tfc-muted); }

@keyframes ui-tfc-nudge {
  30% { transform: translateX(-3px); }
  65% { transform: translateX(2px); }
}
@keyframes ui-tfc-message {
  from { opacity: 0; transform: translateY(-3px); filter: blur(2px); }
}
@keyframes ui-tfc-reveal {
  from { filter: blur(4px); opacity: 0.4; }
}
@keyframes ui-tfc-reveal-hide {
  from { filter: blur(3px); opacity: 0.5; }
}
@keyframes ui-tfc-swap {
  from { opacity: 0; transform: scale(0.6); filter: blur(2px); }
}
@keyframes ui-tfc-draw {
  from { stroke-dashoffset: 1; }
  to { stroke-dashoffset: 0; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-tfc *, .ui-tfc[data-invalid] .ui-tfc__box { animation-duration: 1ms !important; }
  .ui-tfc__box { transition-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tfc {
  --ui-tfc-title: var(--aui-ink, rgba(255, 255, 255, 0.92));
  --ui-tfc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-tfc-muted: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-tfc-subtle: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-tfc-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.3));
  --ui-tfc-icon: var(--aui-muted, rgba(255, 255, 255, 0.5));
  --ui-tfc-surface: var(--aui-surface, #1c1c1e);
  --ui-tfc-wash: rgba(255, 255, 255, 0.07);
  --ui-tfc-readonly: rgba(255, 255, 255, 0.03);
  --ui-tfc-shadow: 0 0 0 0.5px var(--aui-border, rgba(255, 255, 255, 0.14)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-tfc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.2)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-tfc-shadow-focus: 0 0 0 1px var(--aui-border-strong, rgba(255, 255, 255, 0.3)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-tfc-danger: var(--aui-danger, #ff8a7a);
  --ui-tfc-danger-edge: color-mix(in srgb, var(--aui-red, #ff6b5f) 50%, transparent);
  --ui-tfc-danger-edge-focus: rgba(255, 99, 105, 0.75);
  --ui-tfc-success: var(--aui-success, #7dcf9f);
  --ui-tfc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
:where(.dark, [data-theme="dark"]) .ui-tfc[data-readonly] .ui-tfc__box,
:where(.dark, [data-theme="dark"]) .ui-tfc[data-disabled] .ui-tfc__box { box-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.12); }
`;te("t",Object.freeze(Object.defineProperty({__proto__:null,TextField:yt},Symbol.toStringTag,{value:"Module"})));function $t({label:t,hint:i,error:l,prefix:r,suffix:o,size:C="md",optional:h=!1,clearable:j=!1,copyable:_=!1,counter:y=!1,onClear:b,onKeyDown:w,className:N,inputClassName:m,id:z,type:O="text",value:S,defaultValue:H,onChange:K,disabled:E,readOnly:W,maxLength:U,ref:D,"aria-describedby":g,...T}){const A=a.useId(),P=z??`${A}-input`,q=`${A}-message`,B=`${A}-count`,F=a.useRef(null),[Q,Z]=a.useState(String(H??"")),s=S!=null?String(S):Q,f=O==="password",[v,n]=a.useState(!1),[p,I]=a.useState(!1),u=a.useRef(0);a.useEffect(()=>()=>window.clearTimeout(u.current),[]);const d=!!l||T["aria-invalid"]===!0||T["aria-invalid"]==="true",x=je(l)?l:je(i)?i:null,L=y&&typeof U=="number",V=t==null&&!T["aria-label"]&&!T["aria-labelledby"]&&typeof T.placeholder=="string"?T.placeholder:void 0;a.useEffect(()=>{const $=F.current?.form;if(!$||S!==void 0)return;const J=()=>window.setTimeout(()=>Z(F.current?.value??""));return $.addEventListener("reset",J),()=>$.removeEventListener("reset",J)},[S]);const X=j&&!E&&!W&&s.length>0,R=It.includes(C)?C:"md",G=()=>{const $=F.current;$&&(Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value")?.set?.call($,""),$.dispatchEvent(new Event("input",{bubbles:!0})),$.focus(),b?.())},k=async()=>{try{await navigator.clipboard.writeText(s)}catch{F.current?.select();return}I(!0),window.clearTimeout(u.current),u.current=window.setTimeout(()=>I(!1),1600)};return e.jsxs("div",{className:["ui-tf",N].filter(Boolean).join(" "),"data-size":R,"data-invalid":d||void 0,"data-disabled":E||void 0,"data-readonly":W||void 0,children:[e.jsx("style",{href:"ui-text-field",precedence:"default",children:Ot}),t!=null&&e.jsxs("div",{className:"ui-tf__head",children:[e.jsx("label",{className:"ui-tf__label",htmlFor:P,children:t}),h&&e.jsx("span",{className:"ui-tf__optional",children:"Optional"})]}),e.jsxs("div",{className:"ui-tf__box",onPointerDown:$=>{$.target===F.current||$.target.closest("button")||($.preventDefault(),F.current?.focus())},children:[r!=null&&e.jsx("span",{className:"ui-tf__affix","data-side":"start",children:typeof r=="string"?e.jsx("span",{className:"ui-tf__affix-text",children:r}):r}),e.jsx("input",{...T,ref:$=>{F.current=$,typeof D=="function"?D($):D&&(D.current=$)},id:P,className:["ui-tf__input",m].filter(Boolean).join(" "),type:f&&v?"text":O,value:S,defaultValue:H,disabled:E,readOnly:W,maxLength:U,"aria-label":T["aria-label"]??V,"aria-invalid":d||void 0,"aria-describedby":[g,x?q:null,L?B:null].filter(Boolean).join(" ")||void 0,dir:T.dir??"auto","data-revealed":f?v?"true":"false":void 0,onKeyDown:$=>{$.key==="Escape"&&X&&($.preventDefault(),G()),w?.($)},onChange:$=>{S===void 0&&Z($.target.value),K?.($)}}),o!=null&&e.jsx("span",{className:"ui-tf__affix","data-side":"end",children:o}),X&&e.jsx("button",{type:"button",className:"ui-tf__action","aria-label":"Clear",tabIndex:-1,onClick:G,children:e.jsx(Lt,{})}),f&&!E&&e.jsx("button",{type:"button",className:"ui-tf__action","aria-label":v?"Hide password":"Show password","aria-pressed":v,onClick:()=>n($=>!$),children:e.jsx("span",{className:"ui-tf__swap",children:v?e.jsx(At,{}):e.jsx(Et,{})},v?"hide":"show")}),_&&e.jsx("button",{type:"button",className:"ui-tf__action","data-copied":p||void 0,"aria-label":p?"Copied":"Copy",onClick:k,disabled:E||!s,children:e.jsx("span",{className:"ui-tf__swap",children:p?e.jsx(Rt,{}):e.jsx(Dt,{})},p?"done":"copy")}),_&&e.jsx("span",{className:"ui-tf__sr",role:"status",children:p?"Copied":""})]}),(x||L)&&e.jsxs("div",{className:"ui-tf__foot",children:[e.jsx("p",{className:"ui-tf__message",id:q,dir:"auto","aria-live":je(l)?"polite":void 0,children:x},je(l)?"error":"hint"),L&&e.jsxs("span",{className:"ui-tf__count",id:B,"data-full":s.length===U||void 0,"data-over":s.length>U||void 0,children:[s.length,"/",U]})]})]})}const It=["sm","md","lg"],je=t=>t!=null&&typeof t!="boolean"&&t!=="";function Lt(){return e.jsx("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"currentColor","aria-hidden":"true",children:e.jsx("path",{d:"M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm3.53 12.22a.75.75 0 1 1-1.06 1.06L12 13.06l-2.47 2.47a.75.75 0 0 1-1.06-1.06L10.94 12 8.47 9.53a.75.75 0 0 1 1.06-1.06L12 10.94l2.47-2.47a.75.75 0 1 1 1.06 1.06L13.06 12l2.47 2.47Z"})})}function Et(){return e.jsxs("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[e.jsx("path",{d:"M21.544 11.045C21.848 11.471 22 11.685 22 12c0 .316-.152.529-.456.955C20.178 14.871 16.689 19 12 19c-4.69 0-8.178-4.13-9.544-6.045C2.152 12.529 2 12.315 2 12c0-.316.152-.529.456-.955C3.822 9.129 7.311 5 12 5c4.69 0 8.178 4.13 9.544 6.045Z"}),e.jsx("path",{d:"M15 12a3 3 0 1 0-6 0 3 3 0 0 0 6 0Z"})]})}function At(){return e.jsxs("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[e.jsx("path",{d:"M19.439 15.439c.996-.91 1.719-1.82 2.105-2.36.304-.426.456-.64.456-.955 0-.316-.152-.529-.456-.955C20.178 9.253 16.689 5.124 12 5.124c-.908 0-1.77.155-2.582.418M6.74 6.869c-2.09 1.267-3.6 3.083-4.284 4.04-.304.426-.456.64-.456.955 0 .316.152.529.456.955C3.822 14.735 7.311 18.864 12 18.864c2.008 0 3.786-.757 5.26-1.746"}),e.jsx("path",{d:"M9.858 10a2.98 2.98 0 0 0-.858 2.124 3 3 0 0 0 5.124 2.12M3 3l18 18"})]})}function Dt(){return e.jsxs("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[e.jsx("path",{d:"M9 15c0-2.828 0-4.243.879-5.121C10.757 9 12.172 9 15 9h1c2.828 0 4.243 0 5.121.879C22 10.757 22 12.172 22 15v1c0 2.828 0 4.243-.879 5.121C20.243 22 18.828 22 16 22h-1c-2.828 0-4.243 0-5.121-.879C9 20.243 9 18.828 9 16v-1Z"}),e.jsx("path",{d:"M17 9c-.003-2.957-.047-4.489-.908-5.538a4 4 0 0 0-.554-.554C14.43 2 12.788 2 9.5 2c-3.287 0-4.931 0-6.038.908a4 4 0 0 0-.554.554C2 4.57 2 6.212 2 9.5c0 3.287 0 4.931.908 6.038a4 4 0 0 0 .554.554c1.05.86 2.58.906 5.538.908"})]})}function Rt(){return e.jsx("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:e.jsx("path",{className:"ui-tf__check",d:"M5 12.5 9.5 17 19 7",pathLength:1})})}const Ot=`
/* Colors and motion as variables – override them on .ui-tf (see Theming in the docs) */
.ui-tf {
  --ui-tf-ink: var(--aui-ink, #171717);
  --ui-tf-text: #404040;
  --ui-tf-muted: var(--aui-muted, #8f8f8f);
  --ui-tf-faint: var(--aui-placeholder, #b5b5b5);
  --ui-tf-surface: var(--aui-surface, #ffffff);
  --ui-tf-line: var(--aui-border, #e6e6e8);
  --ui-tf-edge: var(--aui-border-strong, #d4d4d8);
  --ui-tf-edge-focus: var(--aui-border-strong, #b4b4bb);
  --ui-tf-wash: #f4f4f5;
  --ui-tf-readonly: #fafafa;
  --ui-tf-danger: var(--aui-danger, #c4320a);
  --ui-tf-danger-edge: #ff8a7a;
  --ui-tf-danger-edge-focus: #f04438;
  --ui-tf-danger-wash: color-mix(in srgb, var(--aui-red, #f04438) 4%, transparent);
  --ui-tf-success: var(--aui-success, #1e8a4f);
  --ui-tf-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-tf-ease: cubic-bezier(0.22, 1, 0.36, 1);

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
  color: var(--ui-tf-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-tf[data-size="sm"] { --h: 32px; --px: 10px; --fs: 13px; --radius: calc(var(--aui-radius, 10px) - 1px); }
.ui-tf[data-size="lg"] { --h: 40px; --px: 14px; --fs: 14px; --radius: calc(var(--aui-radius, 10px) + 2px); }
/* Touch screens: a comfortable tap height, and 16px text so iOS doesn't zoom in on focus */
@media (pointer: coarse) {
  .ui-tf { --fs: 16px; }
  .ui-tf[data-size="sm"] { --h: 36px; }
  .ui-tf[data-size="md"] { --h: 40px; }
  .ui-tf[data-size="lg"] { --h: 44px; }
}

.ui-tf__head { display: flex; align-items: baseline; gap: 6px; min-width: 0; padding: 0 2px; }
.ui-tf__label { min-width: 0; font-size: 13px; font-weight: 500; color: var(--ui-tf-ink); overflow-wrap: anywhere; cursor: default; }
.ui-tf__optional { flex: none; font-size: 12px; line-height: 16px; color: var(--ui-tf-muted); }

/* The box: white with a 1px gray edge; hover and focus only darken that edge */
.ui-tf__box {
  display: flex;
  align-items: center;
  gap: 6px;
  box-sizing: border-box;
  height: var(--h);
  min-width: 0;
  padding-block: 0;
  padding-inline: var(--px) calc(var(--px) - 6px);
  border-radius: var(--radius);
  background: var(--ui-tf-surface);
  box-shadow: 0 0 0 1px var(--ui-tf-line), 0 1px 2px rgba(0, 0, 0, 0.04);
  cursor: text;
  transition: box-shadow 160ms ease, background-color 160ms ease;
}
.ui-tf__box:not(:has(.ui-tf__action)) { padding-inline-end: var(--px); }
.ui-tf__box:hover { box-shadow: 0 0 0 1px var(--ui-tf-edge), 0 1px 2px rgba(0, 0, 0, 0.04); }
.ui-tf__box:focus-within { box-shadow: 0 0 0 1px var(--ui-tf-edge-focus), 0 1px 2px rgba(0, 0, 0, 0.04); }
.ui-tf[data-invalid] .ui-tf__box { background: var(--ui-tf-danger-wash); box-shadow: 0 0 0 1px var(--ui-tf-danger-edge), 0 1px 2px rgba(0, 0, 0, 0.04); animation: ui-tf-nudge 320ms var(--ui-tf-ease); }
.ui-tf[data-invalid] .ui-tf__box:focus-within { box-shadow: 0 0 0 1px var(--ui-tf-danger-edge-focus), 0 1px 2px rgba(0, 0, 0, 0.04); }
.ui-tf[data-readonly] .ui-tf__box { background: var(--ui-tf-readonly); box-shadow: 0 0 0 1px var(--ui-tf-line); cursor: default; }
.ui-tf[data-disabled] .ui-tf__box { background: var(--ui-tf-readonly); box-shadow: 0 0 0 1px var(--ui-tf-line); cursor: not-allowed; }
.ui-tf[data-disabled] { opacity: 0.55; }

.ui-tf__input {
  flex: 1;
  min-width: 0;
  height: 100%;
  margin: 0;
  padding: 0;
  border: 0;
  outline: 0;
  background: transparent;
  font: inherit;
  font-size: var(--fs);
  color: var(--ui-tf-ink);
  text-overflow: ellipsis;
  -webkit-appearance: none;
  appearance: none;
}
/* Next to a prefix or suffix the value keeps at least 6em – they shrink first */
.ui-tf__box:has(> .ui-tf__affix) .ui-tf__input { flex: 1 0 6em; min-width: 6em; }
.ui-tf__input::placeholder { color: var(--ui-tf-faint); opacity: 1; }
.ui-tf__input:disabled { cursor: not-allowed; }
.ui-tf__input[type="search"]::-webkit-search-cancel-button { display: none; }
.ui-tf__input[type="number"] { -moz-appearance: textfield; font-variant-numeric: tabular-nums; }
.ui-tf__input[type="number"]::-webkit-inner-spin-button,
.ui-tf__input[type="number"]::-webkit-outer-spin-button { -webkit-appearance: none; margin: 0; }
/* Revealing a password: the characters come out of a short blur */
.ui-tf__input[data-revealed] { animation: ui-tf-reveal 260ms var(--ui-tf-ease); }
.ui-tf__input[data-revealed="false"] { animation-name: ui-tf-reveal-hide; }

/* Prefix and suffix: quiet text or an icon inside the box */
.ui-tf__affix {
  display: inline-flex;
  flex: 0 1 auto;
  align-items: center;
  min-width: 0;
  max-width: 70%;
  font-size: var(--fs);
  color: var(--ui-tf-muted);
  white-space: nowrap;
  user-select: none;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ui-tf__affix[data-side="start"] { margin-inline-end: -6px; }
.ui-tf__affix[data-side="end"] { max-width: 40%; margin-inline-start: -6px; }
/* A long prefix loses its start: "…/workspaces/" stays next to the value */
.ui-tf__affix-text { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ui-tf__affix[data-side="start"]:dir(ltr) .ui-tf__affix-text { direction: rtl; text-align: left; }
.ui-tf__affix[data-side="start"]:dir(ltr) .ui-tf__affix-text::after { content: "\\200E"; }
.ui-tf__affix[data-side]:has(> svg) { margin: 0; color: var(--ui-tf-muted); }
.ui-tf__affix > svg { display: block; width: 16px; height: 16px; flex: none; }

/* Clear, reveal and copy: small buttons at the end */
.ui-tf__action {
  display: grid;
  place-items: center;
  flex: none;
  width: calc(var(--h) - 10px);
  height: calc(var(--h) - 10px);
  position: relative;
  max-width: 28px;
  max-height: 28px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 7px;
  background: transparent;
  color: var(--ui-tf-muted);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 140ms ease, color 140ms ease;
}
.ui-tf__action + .ui-tf__action { margin-left: -4px; }
/* Touch screens: bigger buttons and a hit area that reaches past them */
@media (pointer: coarse) {
  .ui-tf__action { width: 32px; height: 32px; max-width: none; max-height: none; }
  .ui-tf__action::before { content: ""; position: absolute; inset: -4px; }
}
.ui-tf__action:hover:not(:disabled) { background: var(--ui-tf-wash); color: var(--ui-tf-ink); }
.ui-tf__action:focus-visible { outline: 2px solid var(--ui-tf-focus); outline-offset: -2px; }
.ui-tf__action:disabled { opacity: 0.4; cursor: default; }
.ui-tf__action[data-copied] { color: var(--ui-tf-success); }
.ui-tf__action svg { display: block; }
.ui-tf__swap { display: grid; animation: ui-tf-swap 280ms var(--ui-tf-ease); }
.ui-tf__check { stroke-dasharray: 1; animation: ui-tf-draw 320ms 60ms var(--ui-tf-ease) both; }

/* Under the field: the hint, or the error in its place, and the count */
.ui-tf__foot { display: flex; align-items: flex-start; gap: 12px; min-width: 0; padding: 0 2px; }
.ui-tf__message {
  flex: 1;
  min-width: 0;
  margin: 0;
  font-size: 12.5px;
  line-height: 17px;
  color: var(--ui-tf-muted);
  overflow-wrap: anywhere;
  animation: ui-tf-message 260ms var(--ui-tf-ease);
}
.ui-tf[data-invalid] .ui-tf__message { color: var(--ui-tf-danger); }
.ui-tf__count { flex: none; margin-left: auto; font-size: 12px; line-height: 17px; font-variant-numeric: tabular-nums; color: var(--ui-tf-faint); transition: color 140ms ease; }
.ui-tf__count[data-over] { color: var(--ui-tf-danger); }
.ui-tf__sr { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }
.ui-tf__count[data-full] { color: var(--ui-tf-text); }

@keyframes ui-tf-nudge {
  30% { transform: translateX(-3px); }
  65% { transform: translateX(2px); }
}
@keyframes ui-tf-message {
  from { opacity: 0; transform: translateY(-3px); filter: blur(2px); }
}
@keyframes ui-tf-reveal {
  from { filter: blur(4px); opacity: 0.4; }
}
@keyframes ui-tf-reveal-hide {
  from { filter: blur(3px); opacity: 0.5; }
}
@keyframes ui-tf-swap {
  from { opacity: 0; transform: scale(0.6); filter: blur(2px); }
}
@keyframes ui-tf-draw {
  from { stroke-dashoffset: 1; }
  to { stroke-dashoffset: 0; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-tf *, .ui-tf[data-invalid] .ui-tf__box { animation-duration: 1ms !important; }
  .ui-tf__box { transition-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tf {
  --ui-tf-ink: var(--aui-ink, #ededed);
  --ui-tf-text: #c8c8cc;
  --ui-tf-muted: var(--aui-muted, #8b8b92);
  --ui-tf-faint: var(--aui-placeholder, #5c5c63);
  --ui-tf-surface: var(--aui-surface, #19191b);
  --ui-tf-line: var(--aui-border, #2a2a2e);
  --ui-tf-edge: var(--aui-border-strong, #3a3a40);
  --ui-tf-edge-focus: var(--aui-border-strong, #4e4e55);
  --ui-tf-wash: #26262a;
  --ui-tf-readonly: #151517;
  --ui-tf-danger: var(--aui-danger, #ff8a7a);
  --ui-tf-danger-edge: color-mix(in srgb, var(--aui-red, #ff6b5f) 45%, transparent);
  --ui-tf-danger-edge-focus: rgba(255, 99, 105, 0.75);
  --ui-tf-danger-wash: color-mix(in srgb, var(--aui-red, #ff6b5f) 6%, transparent);
  --ui-tf-success: var(--aui-success, #7dcf9f);
  --ui-tf-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;te("b",Object.freeze(Object.defineProperty({__proto__:null,TextField:$t},Symbol.toStringTag,{value:"Module"})));const Oe=1440,Pe=t=>String(t).padStart(2,"0"),Ne=t=>{const i=typeof t=="string"?t.trim().match(/^(\d{1,2}):(\d{2})(?::\d{2}(?:\.\d+)?)?$/):null;if(!i)return null;const l=Number(i[1]),r=Number(i[2]);return l<24&&r<60?l*60+r:null},Be=t=>`${Pe(Math.floor(t/60))}:${Pe(t%60)}`,ge=t=>t.toLowerCase().replace(/[.\s\u00a0\u202f]/g,""),Pt=[1632,1776,2406,2534,2662,2790,2918,3046,3174,3302,3430,3664,3792,3872,4160,6112,6160,65296],Me=t=>t.replace(/\p{Nd}/gu,i=>{const l=i.codePointAt(0),r=Pt.find(o=>l>=o&&l<=o+9);return r==null?i:String(l-r)});function Bt(t){if(t)try{return Intl.getCanonicalLocales(t)[0]}catch{return}}function Fe(t,i,l){const r=Me(t).trim().toLowerCase();if(!r)return null;let o="",C="",h,j=0;const _=r.match(/^(\D*?)\s*(\d{1,2})(?:\s*[:.h]\s*(\d{2}))?\s*(\D*)$/),y=_?null:r.match(/^(\D*?)\s*(\d{3,4})\s*(\D*)$/);if(_)[,o,,,C]=_,h=Number(_[2]),j=_[3]?Number(_[3]):0;else if(y)[,o,,C]=y,h=Number(y[2].slice(0,-2)),j=Number(y[2].slice(-2));else return null;const b=ge(o),w=ge(C);if(b&&w)return null;const N=b||w,m=N?i.has(N)?"am":l.has(N)?"pm":void 0:null;if(m===void 0||j>59)return null;if(m){if(h<1||h>12)return null;h=h%12+(m==="pm"?12:0)}else if(h===24&&j===0)h=0;else if(h>23)return null;return h*60+j}function Ft({value:t,defaultValue:i=null,onChange:l,step:r=15,min:o,max:C,hourCycle:h,locale:j,placeholder:_,label:y,hint:b,error:w,optional:N=!1,size:m="md",disabled:z=!1,name:O,required:S,id:H,className:K,"aria-label":E,ref:W}){const U=a.useId(),D=H??`${U}-input`,g=`${U}-list`,T=`${U}-label`,A=`${U}-message`,P=c=>`${U}-option-${c}`,q=Bt(j),{format:B,am:F,pm:Q}=a.useMemo(()=>{const c=h===12||h===24?h===12:/h1[12]/.test(new Intl.DateTimeFormat(q,{hour:"numeric"}).resolvedOptions().hourCycle??""),M=new Intl.DateTimeFormat(q,{hour:c?"numeric":"2-digit",minute:"2-digit",hourCycle:c?"h12":"h23"}),Y=re=>{const de=new Intl.DateTimeFormat(q,{hour:"numeric",hourCycle:"h12"}).formatToParts(new Date(2e3,0,1,re)).find(Re=>Re.type==="dayPeriod");return de?ge(de.value):""};return{format:re=>M.format(new Date(2e3,0,1,Math.floor(re/60),re%60)),am:new Set(["a","am",Y(1)].filter(Boolean)),pm:new Set(["p","pm",Y(13)].filter(Boolean))}},[q,h]),Z=Number.isFinite(r)?Math.min(Oe,Math.max(1,Math.round(r))):15,s=Ne(o)??0,f=Ne(C),v=f!=null&&f>=s?f:Oe-1,n=a.useMemo(()=>{const c=[];for(let M=s;M<=v;M+=Z)c.push(M);return c},[s,v,Z]),[p,I]=a.useState(()=>Ne(i)),u=t!==void 0?Ne(t):p,d=u!=null?B(u):"",[x,L]=a.useState(d),[V,X]=a.useState(!1),[R,G]=a.useState(!1),[k,$]=a.useState(-1),[J,pe]=a.useState(null),ie=a.useRef(!1),ee=a.useRef(!1),fe=a.useRef(null),se=a.useRef(null),ce=a.useRef(null),$e=V?x:d,xe=!!w,he=Se(w)?w:Se(b)?b:null,Ie=Ut.includes(m)?m:"md",be=c=>{const M=n.findIndex(Y=>Y>=c);return M<0?n.length-1:M},Le=()=>{const c=new Date;return c.getHours()*60+c.getMinutes()},le=c=>{if(z||!n.length)return;const M=u!=null?n.indexOf(u):-1;$(M>=0?M:be(u??Le())),ie.current=!1,ee.current=!0,G(!0)},ae=()=>{G(!1),pe(null)},me=c=>{t===void 0&&I(c),c!==u&&l?.(c==null?null:Be(c)),X(!1)},_e=c=>{c<0||c>=n.length||(me(n[c]),ae())},we=()=>{if(!V)return;const c=x.trim()?Fe(x,F,Q):null;x.trim()?c!=null&&c>=s&&c<=v?me(c):X(!1):me(null)},Ee=c=>{if(L(c),X(!0),ie.current=!1,!n.length)return;const M=c.trim()?Fe(c,F,Q):null,Y=ge(Me(c)),re=M!=null?be(M):Y?n.findIndex(de=>ge(Me(B(de))).startsWith(Y)):-1;R||(ee.current=!0,G(!0)),re>=0&&$(re)};a.useLayoutEffect(()=>{const c=ce.current;if(!R||!c)return;"showPopover"in c&&!c.matches(":popover-open")&&c.showPopover();const M=Y=>{Y?.type==="scroll"&&Y.target instanceof Node&&c.contains(Y.target)||se.current&&Wt(c,se.current)};return M(),window.addEventListener("resize",M),window.addEventListener("scroll",M,!0),()=>{window.removeEventListener("resize",M),window.removeEventListener("scroll",M,!0),"hidePopover"in c&&c.isConnected&&c.matches(":popover-open")&&c.hidePopover()}},[R]),a.useLayoutEffect(()=>{if(!R||k<0)return;const c=ce.current,M=c?.querySelector(`[data-index="${k}"]`);!c||!M||(pe({top:M.offsetTop,height:M.offsetHeight}),ee.current?(c.scrollTop=M.offsetTop-(c.clientHeight-M.offsetHeight)/2,ee.current=!1):M.scrollIntoView({block:"nearest"}))},[k,R]),a.useEffect(()=>{if(!R)return;const c=M=>{const Y=M.target;se.current?.contains(Y)||ce.current?.contains(Y)||ae()};return document.addEventListener("pointerdown",c,!0),()=>document.removeEventListener("pointerdown",c,!0)},[R]);const ue=c=>{if(!R)return le();ie.current=!0,$(M=>Math.min(n.length-1,Math.max(0,(M<0?0:M)+c)))},Ae=c=>{if(z)return;const M=Math.max(1,Math.round(60/Z));switch(c.key){case"ArrowDown":c.preventDefault(),c.altKey&&!R?le():ue(1);break;case"ArrowUp":c.preventDefault(),ue(-1);break;case"PageDown":if(!R)return;c.preventDefault(),ue(M);break;case"PageUp":if(!R)return;c.preventDefault(),ue(-M);break;case"Enter":R&&ie.current&&k>=0?(c.preventDefault(),_e(k)):(V||R)&&(c.preventDefault(),we(),ae());break;case"Escape":R?(c.preventDefault(),c.stopPropagation(),ae()):V&&(c.preventDefault(),X(!1));break;case"Tab":ae();break}},De=_??B(540);return e.jsxs("div",{className:["ui-tpkc",K].filter(Boolean).join(" "),"data-size":Ie,"data-open":R||void 0,"data-invalid":xe||void 0,"data-disabled":z||void 0,children:[e.jsx("style",{href:"ui-time-picker-clean",precedence:"default",children:Kt}),y!=null&&e.jsxs("div",{className:"ui-tpkc__head",children:[e.jsx("label",{className:"ui-tpkc__label",id:T,htmlFor:D,children:y}),N&&e.jsx("span",{className:"ui-tpkc__optional",children:"Optional"})]}),e.jsxs("div",{ref:se,className:"ui-tpkc__box",onClick:()=>fe.current?.focus(),children:[e.jsx("span",{className:"ui-tpkc__icon","aria-hidden":"true",children:e.jsx(Ht,{})}),e.jsx("input",{ref:c=>{fe.current=c,typeof W=="function"?W(c):W&&(W.current=c)},id:D,className:"ui-tpkc__input",type:"text",role:"combobox",inputMode:"text",autoComplete:"off",autoCorrect:"off",spellCheck:!1,"aria-autocomplete":"list","aria-expanded":R,"aria-controls":g,"aria-activedescendant":R&&k>=0?P(k):void 0,"aria-label":E,"aria-describedby":he?A:void 0,"aria-invalid":xe||void 0,"aria-required":S||void 0,placeholder:De,disabled:z,value:$e,onChange:c=>Ee(c.target.value),onKeyDown:Ae,onPointerDown:()=>!R&&le(),onBlur:()=>{we(),ae()}}),e.jsx("button",{type:"button",className:"ui-tpkc__toggle",tabIndex:-1,"aria-label":R?"Hide times":"Show times",disabled:z,onPointerDown:c=>c.preventDefault(),onClick:c=>{c.stopPropagation(),fe.current?.focus(),R?ae():le()},children:e.jsx(qt,{})})]}),O&&e.jsx("input",{type:"hidden",name:O,value:u!=null?Be(u):""}),R&&e.jsxs("div",{ref:ce,id:g,className:"ui-tpkc__list",role:"listbox","aria-labelledby":y!=null?T:void 0,"aria-label":y==null?E??"Times":void 0,popover:"manual",children:[J&&e.jsx("span",{className:"ui-tpkc__glow","aria-hidden":"true",style:{transform:`translateY(${J.top}px)`,height:J.height}}),n.map((c,M)=>e.jsxs("div",{id:P(M),className:"ui-tpkc__option",role:"option","data-index":M,"aria-selected":c===u,"data-active":M===k||void 0,onPointerMove:()=>{ie.current=!0,M!==k&&$(M)},onPointerDown:Y=>Y.preventDefault(),onClick:()=>_e(M),children:[e.jsx("span",{className:"ui-tpkc__time",children:B(c)}),e.jsx("span",{className:"ui-tpkc__check","aria-hidden":"true",children:c===u&&e.jsx(Vt,{})})]},c))]}),he&&e.jsx("p",{className:"ui-tpkc__message",id:A,"aria-live":Se(w)?"polite":void 0,children:he},Se(w)?"error":"hint")]})}const Ut=["sm","md","lg"],Se=t=>t!=null&&typeof t!="boolean"&&t!=="";function Wt(t,i){const l=i.getBoundingClientRect(),r=4,o=8,C=document.documentElement.clientWidth||window.innerWidth,h=window.innerHeight,j=Math.min(Math.max(l.width,120),C-2*o);t.style.width=`${j}px`;const _=Math.min(t.scrollHeight,264),y=h-l.bottom-r-o,b=l.top-r-o,w=y<Math.min(_,160)&&b>y,N=Math.max(120,Math.min(264,w?b:y));t.style.maxHeight=`${N}px`;const m=Math.min(_,N);t.style.left=`${Math.round(Math.min(Math.max(o,l.left),C-o-j))}px`,t.style.top=`${Math.round(w?l.top-r-m:l.bottom+r)}px`,t.toggleAttribute("data-up",w)}function Ht(){return e.jsxs("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[e.jsx("circle",{cx:"12",cy:"12",r:"10"}),e.jsx("path",{d:"M12 8V12L14 14"})]})}function qt(){return e.jsx("svg",{viewBox:"0 0 24 24",width:"14",height:"14",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:e.jsx("path",{d:"M18 9C18 9 13.58 15 12 15C10.42 15 6 9 6 9"})})}function Vt(){return e.jsx("svg",{viewBox:"0 0 24 24",width:"14",height:"14",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:e.jsx("path",{className:"ui-tpkc__tick",d:"M5 14L8.5 17.5L19 6.5",pathLength:1})})}const Kt=`
/* Colors and motion as variables – override them on .ui-tpkc (see Theming in the docs) */
.ui-tpkc {
  --ui-tpkc-title: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-tpkc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-tpkc-subtle: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-tpkc-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.3));
  --ui-tpkc-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-tpkc-surface: var(--aui-surface, #ffffff);
  --ui-tpkc-menu: var(--aui-overlay, var(--aui-surface, #ffffff));
  --ui-tpkc-glow: rgba(0, 0, 0, 0.045);
  --ui-tpkc-readonly: rgba(0, 0, 0, 0.02);
  --ui-tpkc-shadow: 0 0 0 0.5px var(--aui-border, rgba(0, 0, 0, 0.08)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-tpkc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.13)), 0 1px 1px -1px rgba(0, 0, 0, 0.12), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  --ui-tpkc-edge-focus: 0 0 0 1px var(--aui-border-strong, rgba(0, 0, 0, 0.28)), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  --ui-tpkc-shadow-menu: var(--aui-shadow-popover, 0 0 0 0.5px rgba(0, 0, 0, 0.08), 0 8px 24px -6px rgba(0, 0, 0, 0.14), 0 2px 6px -2px rgba(0, 0, 0, 0.06));
  --ui-tpkc-danger: var(--aui-danger, #c4320a);
  --ui-tpkc-danger-edge: color-mix(in srgb, var(--aui-red, #f04438) 55%, transparent);
  --ui-tpkc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-tpkc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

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
  color: var(--ui-tpkc-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-tpkc[data-size="sm"] { --h: 28px; --px: 8px; --radius: calc(var(--aui-radius, 7px) - 1px); }
.ui-tpkc[data-size="lg"] { --h: 36px; --px: 12px; --fs: 14px; --radius: calc(var(--aui-radius, 7px) + 1px); }
/* Touch screens: a comfortable tap height, and 16px text so iOS doesn't zoom in on focus */
@media (pointer: coarse) {
  .ui-tpkc { --fs: 16px; }
  .ui-tpkc[data-size="sm"] { --h: 34px; }
  .ui-tpkc[data-size="md"] { --h: 38px; }
  .ui-tpkc[data-size="lg"] { --h: 40px; }
}
.ui-tpkc *, .ui-tpkc *::before, .ui-tpkc *::after { box-sizing: border-box; }

.ui-tpkc__head { display: flex; align-items: baseline; gap: 6px; min-width: 0; }
.ui-tpkc__label { min-width: 0; font-weight: 500; color: var(--ui-tpkc-title); overflow-wrap: anywhere; cursor: default; }
.ui-tpkc__optional { flex: none; font-size: 12px; line-height: 16px; color: var(--ui-tpkc-subtle); }

/* The field: white, a hairline edge that firms up on hover and while typing – no ring on a text field */
.ui-tpkc__box {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  height: var(--h);
  min-width: 0;
  padding: 0 calc(var(--px) - 6px) 0 var(--px);
  border-radius: var(--radius);
  background: var(--ui-tpkc-surface);
  box-shadow: var(--ui-tpkc-shadow);
  cursor: text;
  transition: box-shadow 140ms ease, background-color 140ms ease;
}
.ui-tpkc__box:hover { box-shadow: var(--ui-tpkc-shadow-hover); }
.ui-tpkc__box:focus-within, .ui-tpkc[data-open] .ui-tpkc__box { box-shadow: var(--ui-tpkc-edge-focus); }
.ui-tpkc[data-invalid] .ui-tpkc__box { box-shadow: 0 0 0 1px var(--ui-tpkc-danger-edge), 0 1px 2px 0 rgba(0, 0, 0, 0.05); }
.ui-tpkc[data-disabled] .ui-tpkc__box { background: var(--ui-tpkc-readonly); box-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06); cursor: not-allowed; }
.ui-tpkc[data-disabled] { opacity: 0.55; }
.ui-tpkc__icon { display: grid; flex: none; place-items: center; width: 16px; height: 16px; color: var(--ui-tpkc-icon); }
.ui-tpkc__icon svg { display: block; }
.ui-tpkc__input {
  flex: 1;
  width: 100%;
  min-width: 0;
  height: 100%;
  margin: 0;
  padding: 0;
  border: 0;
  outline: none;
  background: none;
  font: inherit;
  font-size: var(--fs);
  font-variant-numeric: tabular-nums;
  color: var(--ui-tpkc-ink);
  text-overflow: ellipsis;
}
.ui-tpkc__input::placeholder { color: var(--ui-tpkc-faint); opacity: 1; }
.ui-tpkc__input:disabled { cursor: not-allowed; }
.ui-tpkc__toggle {
  display: grid;
  flex: none;
  place-items: center;
  width: 24px;
  height: 24px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 5px;
  background: none;
  color: var(--ui-tpkc-icon);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 120ms ease, color 120ms ease;
}
.ui-tpkc__toggle svg { display: block; transition: transform 240ms var(--ui-tpkc-ease); }
.ui-tpkc__toggle:hover:not(:disabled) { background: var(--ui-tpkc-glow); color: var(--ui-tpkc-ink); }
.ui-tpkc__toggle:focus-visible { outline: 2px solid var(--ui-tpkc-focus); outline-offset: -2px; }
.ui-tpkc__toggle:disabled { cursor: not-allowed; }
.ui-tpkc[data-open] .ui-tpkc__toggle svg { transform: rotate(180deg); }

/* The list: a white card in the top layer, at the field's edge */
.ui-tpkc__list {
  position: fixed;
  inset: auto;
  z-index: 1000;
  margin: 0;
  padding: 4px;
  border: 0;
  border-radius: 10px;
  background: var(--ui-tpkc-menu);
  box-shadow: var(--ui-tpkc-shadow-menu);
  color: var(--ui-tpkc-ink);
  font: inherit;
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
  transform-origin: top center;
  animation: ui-tpkc-in 200ms var(--ui-tpkc-ease) both;
}
.ui-tpkc__list[data-up] { transform-origin: bottom center; animation-name: ui-tpkc-in-up; }
.ui-tpkc__list::backdrop { display: none; }

/* One soft highlight that glides between the rows */
.ui-tpkc__glow {
  position: absolute;
  top: 0;
  left: 4px;
  right: 4px;
  border-radius: 6px;
  background: var(--ui-tpkc-glow);
  pointer-events: none;
  transition: transform 160ms var(--ui-tpkc-ease), height 160ms var(--ui-tpkc-ease);
}

.ui-tpkc__option {
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
  height: 32px;
  padding: 0 8px;
  border-radius: 6px;
  font-size: 13px;
  line-height: 20px;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  cursor: pointer;
  user-select: none;
}
.ui-tpkc__time { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.ui-tpkc__option[aria-selected="true"] .ui-tpkc__time { font-weight: 500; }
.ui-tpkc__check { display: grid; flex: none; place-items: center; width: 16px; height: 16px; color: var(--ui-tpkc-ink); }
.ui-tpkc__check svg { display: block; }
.ui-tpkc__tick { stroke-dasharray: 1; animation: ui-tpkc-draw 280ms 40ms var(--ui-tpkc-ease) both; }
@media (pointer: coarse) {
  .ui-tpkc__option { height: 40px; font-size: 15px; }
  .ui-tpkc__toggle { width: 32px; height: 32px; }
}

.ui-tpkc__message { margin: 0; font-size: 12px; line-height: 16px; color: var(--ui-tpkc-subtle); overflow-wrap: anywhere; animation: ui-tpkc-message 260ms var(--ui-tpkc-ease); }
.ui-tpkc[data-invalid] .ui-tpkc__message { color: var(--ui-tpkc-danger); }

@keyframes ui-tpkc-in { from { opacity: 0; transform: translateY(-4px) scale(0.98); } }
@keyframes ui-tpkc-in-up { from { opacity: 0; transform: translateY(4px) scale(0.98); } }
@keyframes ui-tpkc-draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
@keyframes ui-tpkc-message { from { opacity: 0; transform: translateY(-3px); filter: blur(2px); } }

@media (prefers-reduced-motion: reduce) {
  .ui-tpkc *, .ui-tpkc *::before, .ui-tpkc *::after { animation-duration: 1ms !important; transition-duration: 1ms !important; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tpkc {
  --ui-tpkc-title: var(--aui-ink, rgba(255, 255, 255, 0.92));
  --ui-tpkc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-tpkc-subtle: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-tpkc-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.3));
  --ui-tpkc-icon: var(--aui-muted, rgba(255, 255, 255, 0.5));
  --ui-tpkc-surface: var(--aui-surface, #1c1c1e);
  --ui-tpkc-menu: var(--aui-overlay, var(--aui-surface, #1f1f22));
  --ui-tpkc-glow: rgba(255, 255, 255, 0.07);
  --ui-tpkc-readonly: rgba(255, 255, 255, 0.03);
  --ui-tpkc-shadow: 0 0 0 0.5px var(--aui-border, rgba(255, 255, 255, 0.14)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-tpkc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.2)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-tpkc-edge-focus: 0 0 0 1px var(--aui-border-strong, rgba(255, 255, 255, 0.3)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-tpkc-shadow-menu: var(--aui-shadow-popover, 0 0 0 0.5px rgba(255, 255, 255, 0.12), 0 12px 32px -8px rgba(0, 0, 0, 0.6));
  --ui-tpkc-danger: var(--aui-danger, #ff8a7a);
  --ui-tpkc-danger-edge: color-mix(in srgb, var(--aui-red, #ff6b5f) 50%, transparent);
  --ui-tpkc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  color-scheme: dark;
}
:where(.dark, [data-theme="dark"]) .ui-tpkc[data-disabled] .ui-tpkc__box { box-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.12); }
`;te("c",Object.freeze(Object.defineProperty({__proto__:null,TimePicker:Ft},Symbol.toStringTag,{value:"Module"})));const Ue=1440,We=t=>String(t).padStart(2,"0"),Ce=t=>{const i=typeof t=="string"?t.trim().match(/^(\d{1,2}):(\d{2})(?::\d{2}(?:\.\d+)?)?$/):null;if(!i)return null;const l=Number(i[1]),r=Number(i[2]);return l<24&&r<60?l*60+r:null},He=t=>`${We(Math.floor(t/60))}:${We(t%60)}`,ve=t=>t.toLowerCase().replace(/[.\s\u00a0\u202f]/g,""),Xt=[1632,1776,2406,2534,2662,2790,2918,3046,3174,3302,3430,3664,3792,3872,4160,6112,6160,65296],Te=t=>t.replace(/\p{Nd}/gu,i=>{const l=i.codePointAt(0),r=Xt.find(o=>l>=o&&l<=o+9);return r==null?i:String(l-r)});function Gt(t){if(t)try{return Intl.getCanonicalLocales(t)[0]}catch{return}}function qe(t,i,l){const r=Te(t).trim().toLowerCase();if(!r)return null;let o="",C="",h,j=0;const _=r.match(/^(\D*?)\s*(\d{1,2})(?:\s*[:.h]\s*(\d{2}))?\s*(\D*)$/),y=_?null:r.match(/^(\D*?)\s*(\d{3,4})\s*(\D*)$/);if(_)[,o,,,C]=_,h=Number(_[2]),j=_[3]?Number(_[3]):0;else if(y)[,o,,C]=y,h=Number(y[2].slice(0,-2)),j=Number(y[2].slice(-2));else return null;const b=ve(o),w=ve(C);if(b&&w)return null;const N=b||w,m=N?i.has(N)?"am":l.has(N)?"pm":void 0:null;if(m===void 0||j>59)return null;if(m){if(h<1||h>12)return null;h=h%12+(m==="pm"?12:0)}else if(h===24&&j===0)h=0;else if(h>23)return null;return h*60+j}function Yt({value:t,defaultValue:i=null,onChange:l,step:r=15,min:o,max:C,hourCycle:h,locale:j,placeholder:_,label:y,hint:b,error:w,optional:N=!1,size:m="md",disabled:z=!1,name:O,required:S,id:H,className:K,"aria-label":E,ref:W}){const U=a.useId(),D=H??`${U}-input`,g=`${U}-list`,T=`${U}-label`,A=`${U}-message`,P=c=>`${U}-option-${c}`,q=Gt(j),{format:B,am:F,pm:Q}=a.useMemo(()=>{const c=h===12||h===24?h===12:/h1[12]/.test(new Intl.DateTimeFormat(q,{hour:"numeric"}).resolvedOptions().hourCycle??""),M=new Intl.DateTimeFormat(q,{hour:c?"numeric":"2-digit",minute:"2-digit",hourCycle:c?"h12":"h23"}),Y=re=>{const de=new Intl.DateTimeFormat(q,{hour:"numeric",hourCycle:"h12"}).formatToParts(new Date(2e3,0,1,re)).find(Re=>Re.type==="dayPeriod");return de?ve(de.value):""};return{format:re=>M.format(new Date(2e3,0,1,Math.floor(re/60),re%60)),am:new Set(["a","am",Y(1)].filter(Boolean)),pm:new Set(["p","pm",Y(13)].filter(Boolean))}},[q,h]),Z=Number.isFinite(r)?Math.min(Ue,Math.max(1,Math.round(r))):15,s=Ce(o)??0,f=Ce(C),v=f!=null&&f>=s?f:Ue-1,n=a.useMemo(()=>{const c=[];for(let M=s;M<=v;M+=Z)c.push(M);return c},[s,v,Z]),[p,I]=a.useState(()=>Ce(i)),u=t!==void 0?Ce(t):p,d=u!=null?B(u):"",[x,L]=a.useState(d),[V,X]=a.useState(!1),[R,G]=a.useState(!1),[k,$]=a.useState(-1),[J,pe]=a.useState(null),ie=a.useRef(!1),ee=a.useRef(!1),fe=a.useRef(null),se=a.useRef(null),ce=a.useRef(null),$e=V?x:d,xe=!!w,he=ze(w)?w:ze(b)?b:null,Ie=Zt.includes(m)?m:"md",be=c=>{const M=n.findIndex(Y=>Y>=c);return M<0?n.length-1:M},Le=()=>{const c=new Date;return c.getHours()*60+c.getMinutes()},le=c=>{if(z||!n.length)return;const M=u!=null?n.indexOf(u):-1;$(M>=0?M:be(u??Le())),ie.current=!1,ee.current=!0,G(!0)},ae=()=>{G(!1),pe(null)},me=c=>{t===void 0&&I(c),c!==u&&l?.(c==null?null:He(c)),X(!1)},_e=c=>{c<0||c>=n.length||(me(n[c]),ae())},we=()=>{if(!V)return;const c=x.trim()?qe(x,F,Q):null;x.trim()?c!=null&&c>=s&&c<=v?me(c):X(!1):me(null)},Ee=c=>{if(L(c),X(!0),ie.current=!1,!n.length)return;const M=c.trim()?qe(c,F,Q):null,Y=ve(Te(c)),re=M!=null?be(M):Y?n.findIndex(de=>ve(Te(B(de))).startsWith(Y)):-1;R||(ee.current=!0,G(!0)),re>=0&&$(re)};a.useLayoutEffect(()=>{const c=ce.current;if(!R||!c)return;"showPopover"in c&&!c.matches(":popover-open")&&c.showPopover();const M=Y=>{Y?.type==="scroll"&&Y.target instanceof Node&&c.contains(Y.target)||se.current&&Jt(c,se.current)};return M(),window.addEventListener("resize",M),window.addEventListener("scroll",M,!0),()=>{window.removeEventListener("resize",M),window.removeEventListener("scroll",M,!0),"hidePopover"in c&&c.isConnected&&c.matches(":popover-open")&&c.hidePopover()}},[R]),a.useLayoutEffect(()=>{if(!R||k<0)return;const c=ce.current,M=c?.querySelector(`[data-index="${k}"]`);!c||!M||(pe({top:M.offsetTop,height:M.offsetHeight}),ee.current?(c.scrollTop=M.offsetTop-(c.clientHeight-M.offsetHeight)/2,ee.current=!1):M.scrollIntoView({block:"nearest"}))},[k,R]),a.useEffect(()=>{if(!R)return;const c=M=>{const Y=M.target;se.current?.contains(Y)||ce.current?.contains(Y)||ae()};return document.addEventListener("pointerdown",c,!0),()=>document.removeEventListener("pointerdown",c,!0)},[R]);const ue=c=>{if(!R)return le();ie.current=!0,$(M=>Math.min(n.length-1,Math.max(0,(M<0?0:M)+c)))},Ae=c=>{if(z)return;const M=Math.max(1,Math.round(60/Z));switch(c.key){case"ArrowDown":c.preventDefault(),c.altKey&&!R?le():ue(1);break;case"ArrowUp":c.preventDefault(),ue(-1);break;case"PageDown":if(!R)return;c.preventDefault(),ue(M);break;case"PageUp":if(!R)return;c.preventDefault(),ue(-M);break;case"Enter":R&&ie.current&&k>=0?(c.preventDefault(),_e(k)):(V||R)&&(c.preventDefault(),we(),ae());break;case"Escape":R?(c.preventDefault(),c.stopPropagation(),ae()):V&&(c.preventDefault(),X(!1));break;case"Tab":ae();break}},De=_??B(540);return e.jsxs("div",{className:["ui-tpk",K].filter(Boolean).join(" "),"data-size":Ie,"data-open":R||void 0,"data-invalid":xe||void 0,"data-disabled":z||void 0,children:[e.jsx("style",{href:"ui-time-picker",precedence:"default",children:ii}),y!=null&&e.jsxs("div",{className:"ui-tpk__head",children:[e.jsx("label",{className:"ui-tpk__label",id:T,htmlFor:D,children:y}),N&&e.jsx("span",{className:"ui-tpk__optional",children:"Optional"})]}),e.jsxs("div",{ref:se,className:"ui-tpk__box",onClick:()=>fe.current?.focus(),children:[e.jsx("span",{className:"ui-tpk__icon","aria-hidden":"true",children:e.jsx(Qt,{})}),e.jsx("input",{ref:c=>{fe.current=c,typeof W=="function"?W(c):W&&(W.current=c)},id:D,className:"ui-tpk__input",type:"text",role:"combobox",inputMode:"text",autoComplete:"off",autoCorrect:"off",spellCheck:!1,"aria-autocomplete":"list","aria-expanded":R,"aria-controls":g,"aria-activedescendant":R&&k>=0?P(k):void 0,"aria-label":E,"aria-describedby":he?A:void 0,"aria-invalid":xe||void 0,"aria-required":S||void 0,placeholder:De,disabled:z,value:$e,onChange:c=>Ee(c.target.value),onKeyDown:Ae,onPointerDown:()=>!R&&le(),onBlur:()=>{we(),ae()}}),e.jsx("button",{type:"button",className:"ui-tpk__toggle",tabIndex:-1,"aria-label":R?"Hide times":"Show times",disabled:z,onPointerDown:c=>c.preventDefault(),onClick:c=>{c.stopPropagation(),fe.current?.focus(),R?ae():le()},children:e.jsx(ei,{})})]}),O&&e.jsx("input",{type:"hidden",name:O,value:u!=null?He(u):""}),R&&e.jsxs("div",{ref:ce,id:g,className:"ui-tpk__list",role:"listbox","aria-labelledby":y!=null?T:void 0,"aria-label":y==null?E??"Times":void 0,popover:"manual",children:[J&&e.jsx("span",{className:"ui-tpk__glow","aria-hidden":"true",style:{transform:`translateY(${J.top}px)`,height:J.height}}),n.map((c,M)=>e.jsxs("div",{id:P(M),className:"ui-tpk__option",role:"option","data-index":M,"aria-selected":c===u,"data-active":M===k||void 0,onPointerMove:()=>{ie.current=!0,M!==k&&$(M)},onPointerDown:Y=>Y.preventDefault(),onClick:()=>_e(M),children:[e.jsx("span",{className:"ui-tpk__time",children:B(c)}),e.jsx("span",{className:"ui-tpk__check","aria-hidden":"true",children:c===u&&e.jsx(ti,{})})]},c))]}),he&&e.jsx("p",{className:"ui-tpk__message",id:A,"aria-live":ze(w)?"polite":void 0,children:he},ze(w)?"error":"hint")]})}const Zt=["sm","md","lg"],ze=t=>t!=null&&typeof t!="boolean"&&t!=="";function Jt(t,i){const l=i.getBoundingClientRect(),r=4,o=8,C=document.documentElement.clientWidth||window.innerWidth,h=window.innerHeight,j=Math.min(Math.max(l.width,120),C-2*o);t.style.width=`${j}px`;const _=Math.min(t.scrollHeight,264),y=h-l.bottom-r-o,b=l.top-r-o,w=y<Math.min(_,160)&&b>y,N=Math.max(120,Math.min(264,w?b:y));t.style.maxHeight=`${N}px`;const m=Math.min(_,N);t.style.left=`${Math.round(Math.min(Math.max(o,l.left),C-o-j))}px`,t.style.top=`${Math.round(w?l.top-r-m:l.bottom+r)}px`,t.toggleAttribute("data-up",w)}function Qt(){return e.jsxs("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[e.jsx("circle",{cx:"12",cy:"12",r:"10"}),e.jsx("path",{d:"M12 8V12L14 14"})]})}function ei(){return e.jsx("svg",{viewBox:"0 0 24 24",width:"14",height:"14",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:e.jsx("path",{d:"M18 9C18 9 13.58 15 12 15C10.42 15 6 9 6 9"})})}function ti(){return e.jsx("svg",{viewBox:"0 0 24 24",width:"14",height:"14",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:e.jsx("path",{className:"ui-tpk__tick",d:"M5 14L8.5 17.5L19 6.5",pathLength:1})})}const ii=`
/* Colors and motion as variables – override them on .ui-tpk (see Theming in the docs) */
.ui-tpk {
  --ui-tpk-title: var(--aui-ink, #171717);
  --ui-tpk-ink: var(--aui-ink, #171717);
  --ui-tpk-subtle: var(--aui-muted, #8f8f8f);
  --ui-tpk-faint: var(--aui-placeholder, #b5b5b5);
  --ui-tpk-icon: var(--aui-muted, #8f8f8f);
  --ui-tpk-surface: var(--aui-surface, #ffffff);
  --ui-tpk-menu: var(--aui-overlay, var(--aui-surface, #ffffff));
  --ui-tpk-line: var(--aui-border, #e6e6e8);
  --ui-tpk-edge: var(--aui-border-strong, #d4d4d8);
  --ui-tpk-edge-focus: var(--aui-border-strong, #b4b4bb);
  --ui-tpk-glow: #f4f4f5;
  --ui-tpk-readonly: #fafafa;
  --ui-tpk-shadow-menu: var(--aui-shadow-popover, 0 0 0 1px rgba(0, 0, 0, 0.06), 0 18px 40px -12px rgba(0, 0, 0, 0.18), 0 4px 12px -4px rgba(0, 0, 0, 0.06));
  --ui-tpk-danger: var(--aui-danger, #c4320a);
  --ui-tpk-danger-edge: #ff8a7a;
  --ui-tpk-danger-wash: color-mix(in srgb, var(--aui-red, #f04438) 4%, transparent);
  --ui-tpk-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-tpk-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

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
  color: var(--ui-tpk-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-tpk[data-size="sm"] { --h: 32px; --px: 10px; --fs: 13px; --radius: calc(var(--aui-radius, 10px) - 1px); }
.ui-tpk[data-size="lg"] { --h: 40px; --px: 14px; --fs: 14px; --radius: calc(var(--aui-radius, 10px) + 2px); }
/* Touch screens: a comfortable tap height, and 16px text so iOS doesn't zoom in on focus */
@media (pointer: coarse) {
  .ui-tpk { --fs: 16px; }
  .ui-tpk[data-size="sm"] { --h: 36px; }
  .ui-tpk[data-size="md"] { --h: 40px; }
  .ui-tpk[data-size="lg"] { --h: 44px; }
}
.ui-tpk *, .ui-tpk *::before, .ui-tpk *::after { box-sizing: border-box; }

.ui-tpk__head { display: flex; align-items: baseline; gap: 6px; min-width: 0; padding: 0 2px; }
.ui-tpk__label { min-width: 0; font-size: 13px; font-weight: 500; color: var(--ui-tpk-title); overflow-wrap: anywhere; cursor: default; }
.ui-tpk__optional { flex: none; font-size: 12px; line-height: 16px; color: var(--ui-tpk-subtle); }

/* The field: white with a 1px gray edge; hover and typing only darken that edge – no ring on a text field */
.ui-tpk__box {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  height: var(--h);
  min-width: 0;
  padding: 0 calc(var(--px) - 6px) 0 var(--px);
  border-radius: var(--radius);
  background: var(--ui-tpk-surface);
  box-shadow: 0 0 0 1px var(--ui-tpk-line), 0 1px 2px rgba(0, 0, 0, 0.04);
  cursor: text;
  transition: box-shadow 160ms ease, background-color 160ms ease;
}
.ui-tpk__box:hover { box-shadow: 0 0 0 1px var(--ui-tpk-edge), 0 1px 2px rgba(0, 0, 0, 0.04); }
.ui-tpk__box:focus-within, .ui-tpk[data-open] .ui-tpk__box { box-shadow: 0 0 0 1px var(--ui-tpk-edge-focus), 0 1px 2px rgba(0, 0, 0, 0.04); }
.ui-tpk[data-invalid] .ui-tpk__box { background: var(--ui-tpk-danger-wash); box-shadow: 0 0 0 1px var(--ui-tpk-danger-edge), 0 1px 2px rgba(0, 0, 0, 0.04); }
.ui-tpk[data-disabled] .ui-tpk__box { background: var(--ui-tpk-readonly); box-shadow: 0 0 0 1px var(--ui-tpk-line); cursor: not-allowed; }
.ui-tpk[data-disabled] { opacity: 0.55; }
.ui-tpk__icon { display: grid; flex: none; place-items: center; width: 16px; height: 16px; color: var(--ui-tpk-icon); }
.ui-tpk__icon svg { display: block; }
.ui-tpk__input {
  flex: 1;
  width: 100%;
  min-width: 0;
  height: 100%;
  margin: 0;
  padding: 0;
  border: 0;
  outline: none;
  background: none;
  font: inherit;
  font-size: var(--fs);
  font-variant-numeric: tabular-nums;
  color: var(--ui-tpk-ink);
  text-overflow: ellipsis;
}
.ui-tpk__input::placeholder { color: var(--ui-tpk-faint); opacity: 1; }
.ui-tpk__input:disabled { cursor: not-allowed; }
.ui-tpk__toggle {
  display: grid;
  flex: none;
  place-items: center;
  width: 26px;
  height: 26px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 7px;
  background: none;
  color: var(--ui-tpk-icon);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 140ms ease, color 140ms ease;
}
.ui-tpk__toggle svg { display: block; transition: transform 240ms var(--ui-tpk-ease); }
.ui-tpk__toggle:hover:not(:disabled) { background: var(--ui-tpk-glow); color: var(--ui-tpk-ink); }
.ui-tpk__toggle:focus-visible { outline: 2px solid var(--ui-tpk-focus); outline-offset: -2px; }
.ui-tpk__toggle:disabled { cursor: not-allowed; }
.ui-tpk[data-open] .ui-tpk__toggle svg { transform: rotate(180deg); }

/* The list: a white card in the top layer, at the field's edge */
.ui-tpk__list {
  position: fixed;
  inset: auto;
  z-index: 1000;
  margin: 0;
  padding: 5px;
  border: 0;
  border-radius: 14px;
  background: var(--ui-tpk-menu);
  box-shadow: var(--ui-tpk-shadow-menu);
  color: var(--ui-tpk-ink);
  font: inherit;
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
  transform-origin: top center;
  animation: ui-tpk-in 200ms var(--ui-tpk-ease) both;
}
.ui-tpk__list[data-up] { transform-origin: bottom center; animation-name: ui-tpk-in-up; }
.ui-tpk__list::backdrop { display: none; }

/* One soft highlight that glides between the rows */
.ui-tpk__glow {
  position: absolute;
  top: 0;
  left: 5px;
  right: 5px;
  border-radius: 9px;
  background: var(--ui-tpk-glow);
  pointer-events: none;
  transition: transform 180ms var(--ui-tpk-ease), height 180ms var(--ui-tpk-ease);
}

.ui-tpk__option {
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
  height: 34px;
  padding: 0 10px;
  border-radius: 9px;
  font-size: 13.5px;
  line-height: 20px;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  cursor: pointer;
  user-select: none;
}
.ui-tpk__time { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.ui-tpk__option[aria-selected="true"] .ui-tpk__time { font-weight: 500; }
.ui-tpk__check { display: grid; flex: none; place-items: center; width: 16px; height: 16px; color: var(--ui-tpk-ink); }
.ui-tpk__check svg { display: block; }
.ui-tpk__tick { stroke-dasharray: 1; animation: ui-tpk-draw 280ms 40ms var(--ui-tpk-ease) both; }
@media (pointer: coarse) {
  .ui-tpk__option { height: 40px; font-size: 15px; }
  .ui-tpk__toggle { width: 34px; height: 34px; }
}

.ui-tpk__message { margin: 0; padding: 0 2px; font-size: 12.5px; line-height: 17px; color: var(--ui-tpk-subtle); overflow-wrap: anywhere; animation: ui-tpk-message 260ms var(--ui-tpk-ease); }
.ui-tpk[data-invalid] .ui-tpk__message { color: var(--ui-tpk-danger); }

@keyframes ui-tpk-in { from { opacity: 0; transform: translateY(-4px) scale(0.98); } }
@keyframes ui-tpk-in-up { from { opacity: 0; transform: translateY(4px) scale(0.98); } }
@keyframes ui-tpk-draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
@keyframes ui-tpk-message { from { opacity: 0; transform: translateY(-3px); filter: blur(2px); } }

@media (prefers-reduced-motion: reduce) {
  .ui-tpk *, .ui-tpk *::before, .ui-tpk *::after { animation-duration: 1ms !important; transition-duration: 1ms !important; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tpk {
  --ui-tpk-title: var(--aui-ink, #ededed);
  --ui-tpk-ink: var(--aui-ink, #ededed);
  --ui-tpk-subtle: var(--aui-muted, #8b8b92);
  --ui-tpk-faint: var(--aui-placeholder, #5c5c63);
  --ui-tpk-icon: var(--aui-muted, #8b8b92);
  --ui-tpk-surface: var(--aui-surface, #19191b);
  --ui-tpk-menu: var(--aui-overlay, var(--aui-surface, #19191b));
  --ui-tpk-line: var(--aui-border, #2a2a2e);
  --ui-tpk-edge: var(--aui-border-strong, #3a3a40);
  --ui-tpk-edge-focus: var(--aui-border-strong, #4e4e55);
  --ui-tpk-glow: #26262a;
  --ui-tpk-readonly: #151517;
  --ui-tpk-shadow-menu: var(--aui-shadow-popover, 0 0 0 1px rgba(255, 255, 255, 0.06), 0 18px 40px -12px rgba(0, 0, 0, 0.6));
  --ui-tpk-danger: var(--aui-danger, #ff8a7a);
  --ui-tpk-danger-edge: color-mix(in srgb, var(--aui-red, #ff6b5f) 45%, transparent);
  --ui-tpk-danger-wash: color-mix(in srgb, var(--aui-red, #ff6b5f) 6%, transparent);
  --ui-tpk-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  color-scheme: dark;
}
`;te("d",Object.freeze(Object.defineProperty({__proto__:null,TimePicker:Yt},Symbol.toStringTag,{value:"Module"})));function ai({title:t="Tips",tips:i,onClose:l,closeLabel:r="Close",className:o}){const[C,h]=a.useState(new Set),j=new Map,_=i.map(b=>{const w=j.get(b.id)??0;return j.set(b.id,w+1),{tip:b,key:w?`${b.id}#${w}`:b.id}}),y=_.filter(b=>C.has(b.key)).length;return e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-tips-panel-clean",precedence:"default",children:oi}),e.jsxs("section",{className:["ui-tpc",o].filter(Boolean).join(" "),"aria-label":t,children:[e.jsxs("header",{className:"ui-tpc__head",children:[e.jsx("h3",{className:"ui-tpc__title",dir:"auto",children:t}),e.jsxs("span",{className:"ui-tpc__count","aria-live":"polite",children:[Ve.format(y),"/",Ve.format(i.length)," done"]})]}),e.jsx("div",{className:"ui-tpc__body",children:e.jsx("ul",{className:"ui-tpc__grid",children:_.map(({tip:b,key:w},N)=>{const m=C.has(w);return e.jsxs("li",{className:"ui-tpc__tip","data-done":m||void 0,style:{animationDelay:`${80+Math.min(N,12)*50}ms`},children:[e.jsx("p",{className:"ui-tpc__tip-title",dir:"auto",children:b.title}),e.jsx("p",{className:"ui-tpc__tip-text",dir:"auto",children:b.description}),m?e.jsxs("span",{className:"ui-tpc__done",role:"status",children:[e.jsx(ni,{}),b.doneLabel??"Done"]}):e.jsx("button",{type:"button",className:["ui-tpc__btn",b.primary&&"ui-tpc__btn--primary"].filter(Boolean).join(" "),onClick:()=>{h(z=>new Set(z).add(w)),b.onAction?.()},children:b.action})]},w)})})}),l&&e.jsx("footer",{className:"ui-tpc__foot",children:e.jsx("button",{type:"button",className:"ui-tpc__btn",onClick:l,children:r})})]})]})}const Ve=new Intl.NumberFormat("en"),ri=({children:t})=>e.jsx("kbd",{className:"ui-tpc__kbd",children:t}),ni=()=>e.jsxs("svg",{viewBox:"0 0 16 16",width:"16",height:"16","aria-hidden":"true",children:[e.jsx("circle",{cx:"8",cy:"8",r:"6.5",fill:"currentColor"}),e.jsx("path",{d:"m5.6 8.1 1.7 1.7 3.2-3.4",fill:"none",stroke:"#fff",strokeWidth:"1.3",strokeLinecap:"round",strokeLinejoin:"round"})]}),oi=`
/* Colors and motion as variables – override them on .ui-tpc */
.ui-tpc {
  --ui-tpc-card: var(--aui-surface, #ffffff);
  --ui-tpc-strong: var(--aui-ink, #000000);
  --ui-tpc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-tpc-text: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-tpc-muted: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-tpc-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-tpc-wash: var(--aui-subtle, rgba(0, 0, 0, 0.015));
  --ui-tpc-hover: rgba(0, 0, 0, 0.03);
  --ui-tpc-ok: var(--aui-success, #1e8a4f);
  --ui-tpc-primary: var(--aui-primary, rgba(0, 0, 0, 0.88));
  --ui-tpc-primary-hover: rgba(0, 0, 0, 0.8);
  --ui-tpc-on-primary: var(--aui-on-primary, #fcfcfc);
  /* Strokes are shadows: a 0.5px hairline plus a soft lift */
  --ui-tpc-shadow: var(--aui-shadow-card, 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05));
  --ui-tpc-shadow-hover: 0 0 0 0.5px rgba(0, 0, 0, 0.1), 0 1px 1px -1px rgba(0, 0, 0, 0.12), 0 1px 3px 0 rgba(0, 0, 0, 0.07);
  --ui-tpc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  /* Height of the tip list before it scrolls */
  --ui-tpc-max-height: 420px;
  --ui-tpc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 760px;
  /* One white card – the edge is a shadow, not a border */
  border-radius: var(--aui-radius-lg, 10px);
  background: var(--ui-tpc-card);
  box-shadow: var(--ui-tpc-shadow);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  color: var(--ui-tpc-ink);
  text-align: left;
  -webkit-font-smoothing: antialiased;
}
.ui-tpc *, .ui-tpc *::before, .ui-tpc *::after { box-sizing: border-box; }
:where(.ui-tpc) button { margin: 0; padding: 0; border: 0; background: none; font: inherit; color: inherit; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.ui-tpc button:focus-visible { outline: 2px solid var(--ui-tpc-focus); outline-offset: 2px; }
:where(.ui-tpc) svg { display: block; flex: none; }

/* ----- Head ----- */
.ui-tpc__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 16px;
  border-bottom: 0.5px solid var(--ui-tpc-line);
}
.ui-tpc__title {
  min-width: 0;
  margin: 0;
  overflow-wrap: anywhere;
  font-size: 15px;
  font-weight: 500;
  line-height: 24px;
  color: var(--ui-tpc-strong);
}
.ui-tpc__count {
  flex: none;
  font-size: 12px;
  line-height: 16px;
  font-variant-numeric: tabular-nums;
  color: var(--ui-tpc-muted);
  white-space: nowrap;
}

/* ----- The tip list: the only part that scrolls ----- */
.ui-tpc__body {
  container-type: inline-size;
  max-height: var(--ui-tpc-max-height);
  overflow-y: auto;
  scrollbar-width: thin;
}
.ui-tpc__grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
  margin: 0;
  padding: 12px;
  list-style: none;
}
@container (max-width: 560px) { .ui-tpc__grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@container (max-width: 380px) { .ui-tpc__grid { grid-template-columns: minmax(0, 1fr); } }

/* Each tip is a quiet tile: a hairline drawn as an inset shadow */
.ui-tpc__tip {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 12px;
  border-radius: calc(var(--aui-radius-lg, 10px) - 2px);
  box-shadow: inset 0 0 0 0.5px var(--ui-tpc-line);
  animation: ui-tpc-in 480ms var(--ui-tpc-ease) both;
  transition: background-color 260ms ease;
}
.ui-tpc__tip[data-done] { background: var(--ui-tpc-wash); }
/* Tips are shrink-to-fit flex items – max-width keeps long words and URLs inside the tile */
.ui-tpc__tip-title {
  max-width: 100%;
  margin: 0;
  overflow-wrap: anywhere;
  text-align: start;
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  color: var(--ui-tpc-strong);
}
.ui-tpc__tip-text {
  flex: 1;
  max-width: 100%;
  overflow-wrap: anywhere;
  white-space: pre-line;
  text-align: start;
  margin: 2px 0 12px;
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-tpc-text);
}
.ui-tpc__kbd {
  display: inline-grid;
  place-items: center;
  min-width: 20px;
  height: 18px;
  padding: 0 5px;
  border-radius: var(--aui-radius-sm, 5px);
  background: var(--ui-tpc-card);
  box-shadow: var(--ui-tpc-shadow);
  font-family: inherit;
  font-size: 11px;
  font-weight: 500;
  line-height: 1;
  color: var(--ui-tpc-ink);
  vertical-align: 1px;
}

/* Secondary: white with the card shadow */
/* A long label wraps inside the tile instead of leaving it; one line stays 28px */
.ui-tpc__btn {
  display: inline-flex;
  align-items: center;
  max-width: 100%;
  min-height: 28px;
  padding: 4px 10px;
  border-radius: calc(var(--aui-radius, 7px) - 1px);
  background: var(--ui-tpc-card);
  box-shadow: var(--ui-tpc-shadow);
  font-size: 13px !important;
  font-weight: 500;
  line-height: 20px;
  color: var(--ui-tpc-strong);
  text-align: start;
  overflow-wrap: anywhere;
  transition: box-shadow 140ms ease, background-color 140ms ease, transform 160ms var(--ui-tpc-ease);
}
.ui-tpc__btn:hover { box-shadow: var(--ui-tpc-shadow-hover); }
.ui-tpc__btn:active { transform: scale(0.98); }
/* Primary: the dark chip */
.ui-tpc__btn--primary {
  background: var(--ui-tpc-primary);
  box-shadow: none;
  color: var(--ui-tpc-on-primary);
}
.ui-tpc__btn--primary:hover { background: var(--ui-tpc-primary-hover); box-shadow: none; }

.ui-tpc__done {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  max-width: 100%;
  min-height: 28px;
  overflow-wrap: anywhere;
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  color: var(--ui-tpc-ok);
  animation: ui-tpc-pop 360ms var(--ui-tpc-ease);
}

/* ----- The last row inside the card ----- */
.ui-tpc__foot {
  display: flex;
  justify-content: flex-end;
  padding: 8px;
  border-top: 0.5px solid var(--ui-tpc-line);
}

@keyframes ui-tpc-in {
  from { opacity: 0; transform: translateY(4px); }
}
@keyframes ui-tpc-pop {
  from { opacity: 0; transform: scale(0.94); }
}

@media (pointer: coarse) {
  .ui-tpc__btn, .ui-tpc__done { min-height: 34px; }
}
@media (prefers-reduced-motion: reduce) {
  .ui-tpc__tip, .ui-tpc__done { animation: none; }
  .ui-tpc__tip, .ui-tpc__btn { transition: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tpc {
  --ui-tpc-card: var(--aui-surface, #1c1c1e);
  --ui-tpc-strong: var(--aui-ink, #ffffff);
  --ui-tpc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-tpc-text: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-tpc-muted: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-tpc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-tpc-wash: var(--aui-subtle, rgba(255, 255, 255, 0.03));
  --ui-tpc-hover: rgba(255, 255, 255, 0.04);
  --ui-tpc-ok: var(--aui-green, #5fc88a);
  --ui-tpc-primary: var(--aui-primary, rgba(255, 255, 255, 0.9));
  --ui-tpc-primary-hover: rgba(255, 255, 255, 0.8);
  --ui-tpc-on-primary: var(--aui-on-primary, #1c1c1e);
  --ui-tpc-shadow: var(--aui-shadow-card, 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.4));
  --ui-tpc-shadow-hover: 0 0 0 0.5px rgba(255, 255, 255, 0.16), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-tpc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  color-scheme: dark;
}
:where(.dark, [data-theme="dark"]) .ui-tpc__btn:not(.ui-tpc__btn--primary) { background: var(--aui-surface, #232326); }
`;te("e",Object.freeze(Object.defineProperty({__proto__:null,Kbd:ri,TipsPanel:ai},Symbol.toStringTag,{value:"Module"})));function si({title:t="Tips",tips:i,onClose:l,closeLabel:r="Close",className:o}){const[C,h]=a.useState(new Set),j=new Map,_=i.map(b=>{const w=j.get(b.id)??0;return j.set(b.id,w+1),{tip:b,key:w?`${b.id}#${w}`:b.id}}),y=_.filter(b=>C.has(b.key)).length;return e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-tips-panel",precedence:"default",children:ui}),e.jsxs("section",{className:["ui-tp",o].filter(Boolean).join(" "),"aria-label":t,children:[e.jsxs("header",{className:"ui-tp__head",children:[e.jsx("h3",{className:"ui-tp__title",dir:"auto",children:t}),e.jsxs("span",{className:"ui-tp__count","aria-live":"polite",children:[Ke.format(y),"/",Ke.format(i.length)," done"]})]}),e.jsx("div",{className:"ui-tp__card",children:e.jsx("ul",{className:"ui-tp__grid",children:_.map(({tip:b,key:w},N)=>{const m=C.has(w);return e.jsxs("li",{className:"ui-tp__tip","data-done":m||void 0,style:{animationDelay:`${80+Math.min(N,12)*50}ms`},children:[e.jsx("p",{className:"ui-tp__tip-title",dir:"auto",children:b.title}),e.jsx("p",{className:"ui-tp__tip-text",dir:"auto",children:b.description}),m?e.jsxs("span",{className:"ui-tp__done",role:"status",children:[e.jsx(li,{}),b.doneLabel??"Done"]}):e.jsx("button",{type:"button",className:["ui-tp__btn",b.primary&&"ui-tp__btn--primary"].filter(Boolean).join(" "),onClick:()=>{h(z=>new Set(z).add(w)),b.onAction?.()},children:b.action})]},w)})})}),l&&e.jsx("footer",{className:"ui-tp__foot",children:e.jsx("button",{type:"button",className:"ui-tp__btn",onClick:l,children:r})})]})]})}const Ke=new Intl.NumberFormat("en"),ci=({children:t})=>e.jsx("kbd",{className:"ui-tp__kbd",children:t}),li=()=>e.jsxs("svg",{viewBox:"0 0 16 16",width:"16",height:"16","aria-hidden":"true",children:[e.jsx("circle",{cx:"8",cy:"8",r:"7",fill:"currentColor"}),e.jsx("path",{d:"m5 8.2 2 2 4-4.2",fill:"none",stroke:"#fff",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round"})]}),ui=`
.ui-tp {
  --ui-tp-tray: var(--aui-subtle, #f0f0f0);
  --ui-tp-card: var(--aui-surface, #ffffff);
  --ui-tp-line: var(--aui-border, #ececec);
  --ui-tp-ink: var(--aui-ink, #171717);
  --ui-tp-muted: var(--aui-muted, #737373);
  --ui-tp-ok: var(--aui-blue, #4fb0fe);
  --ui-tp-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  /* Height of the tip list before it scrolls */
  --ui-tp-max-height: 420px;
  --ui-tp-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  box-sizing: border-box;
  width: 100%;
  max-width: 760px;
  /* Like the Chat Composer: a gray tray with heading and footer, the white card sits on top of it */
  background: var(--ui-tp-tray);
  /* The gray tray frames the white card on every side */
  padding: 6px;
  border-radius: calc(var(--aui-radius-lg, 16px) + 6px);
  font-family: var(--aui-font, "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  color: var(--ui-tp-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-tp *, .ui-tp *::before, .ui-tp *::after { box-sizing: border-box; }
.ui-tp button { margin: 0; font: inherit; cursor: pointer; }
.ui-tp button:focus-visible { outline: 2px solid var(--ui-tp-focus); outline-offset: 2px; }

.ui-tp__head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  padding: 13px 20px 12px;
}
.ui-tp__title {
  min-width: 0;
  margin: 0;
  overflow-wrap: anywhere;
  font-size: 16px;
  font-weight: 600;
  line-height: 22px;
  letter-spacing: -0.01em;
}
.ui-tp__count {
  flex: none;
  font-size: 13px;
  font-variant-numeric: tabular-nums;
  color: var(--ui-tp-muted);
}

.ui-tp__card {
  container-type: inline-size;
  max-height: var(--ui-tp-max-height);
  overflow-y: auto;
  scrollbar-width: thin;
  background: var(--ui-tp-card);
  border: 1px solid var(--aui-border, #e5e5e5);
  border-radius: var(--aui-radius-lg, 16px);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);
}
.ui-tp__grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
  margin: 0;
  padding: 14px;
  list-style: none;
}
@container (max-width: 560px) { .ui-tp__grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@container (max-width: 380px) { .ui-tp__grid { grid-template-columns: minmax(0, 1fr); } }

.ui-tp__tip {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 16px 16px 14px;
  border: 1px solid var(--ui-tp-line);
  border-radius: calc(var(--aui-radius-lg, 16px) - 2px);
  animation: ui-tp-in 480ms var(--ui-tp-ease) both;
  transition: background-color 260ms ease, border-color 260ms ease;
}
.ui-tp__tip[data-done] { background: var(--aui-subtle, #fafafa); }
/* Tips are shrink-to-fit flex items – max-width keeps long words and URLs inside the tile */
.ui-tp__tip-title {
  max-width: 100%;
  margin: 0;
  overflow-wrap: anywhere;
  text-align: start;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
}
.ui-tp__tip-text {
  flex: 1;
  max-width: 100%;
  overflow-wrap: anywhere;
  white-space: pre-line;
  text-align: start;
  margin: 6px 0 14px;
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-tp-muted);
}
.ui-tp__kbd {
  display: inline-grid;
  place-items: center;
  min-width: 20px;
  height: 20px;
  padding: 0 5px;
  border-radius: calc(var(--aui-radius-sm, 7px) - 1px);
  background: var(--aui-surface, #fff);
  box-shadow: 0 0 0 1px var(--aui-border, #e5e5e5), 0 1px 0 var(--aui-border, #e5e5e5);
  font-family: inherit;
  font-size: 11px;
  font-weight: 500;
  line-height: 1;
  color: var(--ui-tp-ink);
  vertical-align: 1px;
}

/* A long label wraps inside the tile instead of leaving it; one line stays 30px */
.ui-tp__btn {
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
  color: var(--ui-tp-ink);
  text-align: start;
  overflow-wrap: anywhere;
  transition: background-color 160ms ease, transform 160ms ease;
}
.ui-tp__btn:hover { background: #f7f7f7; }
.ui-tp__btn:active { transform: scale(0.98); }
.ui-tp__btn--primary {
  background: linear-gradient(#323137, #201e25);
  box-shadow: 0 0 0 1px #0d0d0d, 0 2px 4px rgba(0, 0, 0, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.12);
  color: #fff;
}
.ui-tp__btn--primary:hover { background: linear-gradient(#3b3a41, #26242b); }

.ui-tp__done {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  max-width: 100%;
  min-height: 30px;
  overflow-wrap: anywhere;
  font-size: 13px;
  font-weight: 500;
  color: var(--ui-tp-ok);
  animation: ui-tp-pop 360ms var(--ui-tp-ease);
}

.ui-tp__foot { padding: 8px 10px 10px; }
.ui-tp:not(:has(.ui-tp__foot)) { padding-bottom: 8px; }

@keyframes ui-tp-in {
  from { opacity: 0; transform: translateY(4px); }
}
@keyframes ui-tp-pop {
  from { opacity: 0; transform: scale(0.94); }
}
@media (prefers-reduced-motion: reduce) {
  .ui-tp__tip, .ui-tp__done { animation: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tp {
  --ui-tp-tray: var(--aui-subtle, #161618);
  --ui-tp-card: var(--aui-surface, #232326);
  --ui-tp-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-tp-ink: var(--aui-ink, #ededed);
  --ui-tp-muted: var(--aui-muted, #8f8f8f);
  --ui-tp-ok: var(--aui-blue, #4fb0fe);
  --ui-tp-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
:where(.dark, [data-theme="dark"]) .ui-tp__card {
  border-color: var(--aui-border, rgba(255, 255, 255, 0.08));
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.4);
  color-scheme: dark;
}
:where(.dark, [data-theme="dark"]) .ui-tp__tip[data-done] { background: var(--aui-subtle, #2a2a2d); }
:where(.dark, [data-theme="dark"]) .ui-tp__kbd {
  background: var(--aui-surface, #2a2a2d);
  box-shadow: 0 0 0 1px var(--aui-border, rgba(255, 255, 255, 0.1)), 0 1px 0 var(--aui-border, rgba(255, 255, 255, 0.1));
}
:where(.dark, [data-theme="dark"]) .ui-tp__btn {
  background: var(--aui-surface, #2a2a2d);
  box-shadow: 0 0 0 1px var(--aui-border, rgba(255, 255, 255, 0.1)), 0 1px 2px rgba(0, 0, 0, 0.4);
}
:where(.dark, [data-theme="dark"]) .ui-tp__btn:hover { background: #313135; }
/* The dark primary button inverts, like on the site */
:where(.dark, [data-theme="dark"]) .ui-tp__btn--primary {
  background: linear-gradient(#f4f4f5, #e4e4e7);
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.6), 0 2px 4px rgba(0, 0, 0, 0.3), inset 0 1px 0 #ffffff;
  color: #121213;
}
:where(.dark, [data-theme="dark"]) .ui-tp__btn--primary:hover { background: linear-gradient(#ffffff, #ececef); }
`;te("f",Object.freeze(Object.defineProperty({__proto__:null,Kbd:ci,TipsPanel:si},Symbol.toStringTag,{value:"Module"})));function di(t){const{items:i,size:l="md",variant:r="buttons",disabled:o=!1,"aria-label":C,"aria-labelledby":h,className:j}=t,_=t.type==="single",y=a.useMemo(()=>{const g=new Set;return(Array.isArray(i)?i:[]).filter(T=>!T||T.value==null||g.has(String(T.value))?!1:(g.add(String(T.value)),!0))},[i]),b=l==="sm"||l==="lg"?l:"md",w=r==="tray"?"tray":"buttons",[N,m]=a.useState(()=>Xe(t.defaultValue)),z=t.value!==void 0,O=z?Xe(t.value):N,S=a.useRef(null),[H,K]=a.useState(null),E=g=>{const T=y.find(q=>q.value===g);if(!T||T.disabled||o)return;const A=O.includes(g),P=_?A?[]:[g]:y.map(q=>q.value).filter(q=>q===g?!A:O.includes(q));z||m(P),t.type==="single"?t.onChange?.(P[0]??null):t.onChange?.(P)},W=y.filter(g=>!g.disabled&&!o),U=W.find(g=>g.value===H)?.value??W.find(g=>O.includes(g.value))?.value??W[0]?.value,D=g=>{if(!W.length||g.altKey||g.ctrlKey||g.metaKey)return;const T=Array.from(S.current?.querySelectorAll(":scope > .ui-tglc__item:not(:disabled)")??[]),A=T.indexOf(document.activeElement);if(A<0)return;const P=S.current?getComputedStyle(S.current).direction==="rtl":!1,q=P?"ArrowLeft":"ArrowRight",B=P?"ArrowRight":"ArrowLeft";let F=-1;g.key===q||g.key==="ArrowDown"?F=(A+1)%T.length:g.key===B||g.key==="ArrowUp"?F=(A-1+T.length)%T.length:g.key==="Home"?F=0:g.key==="End"&&(F=T.length-1),!(F<0)&&(g.preventDefault(),T[F].focus())};return e.jsxs("div",{ref:S,role:"group","aria-label":C,"aria-labelledby":h,"aria-disabled":o||void 0,className:["ui-tglc",j].filter(Boolean).join(" "),"data-size":b,"data-variant":w,"data-disabled":o||void 0,onKeyDown:D,children:[e.jsx("style",{href:"ui-toggle-group-clean",precedence:"default",children:pi}),y.map(g=>{const T=O.includes(g.value),A=g.label??(g.icon?null:String(g.value)),P=A==null;return e.jsxs("button",{type:"button",className:"ui-tglc__item","aria-pressed":T,"aria-label":g.ariaLabel,title:P?g.ariaLabel:void 0,"data-icon-only":P||void 0,disabled:g.disabled||o,tabIndex:g.value===U?0:-1,onFocus:()=>K(g.value),onClick:()=>E(g.value),children:[g.icon!=null&&e.jsx("span",{className:"ui-tglc__icon","aria-hidden":"true",children:g.icon}),A!=null&&e.jsx("span",{className:"ui-tglc__label",dir:"auto",children:A})]},String(g.value))})]})}function Xe(t){return Array.isArray(t)?t.filter(i=>i!=null):t==null?[]:[t]}const pi=`
/* Colors as variables – override them on .ui-tglc (see Theming in the docs) */
.ui-tglc {
  --ui-tglc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-tglc-text: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-tglc-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-tglc-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-tglc-wash: var(--aui-subtle, rgba(0, 0, 0, 0.03));
  --ui-tglc-fill: rgba(0, 0, 0, 0.06);
  --ui-tglc-track: var(--aui-subtle, rgba(0, 0, 0, 0.04));
  --ui-tglc-card: var(--aui-surface, #ffffff);
  --ui-tglc-card-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-tglc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-tglc-ease: cubic-bezier(0.25, 0.9, 0.3, 1);
  /* Size: md – 28px chips, 4px 10px */
  --ui-tglc-h: 28px;
  --ui-tglc-px: 10px;
  --ui-tglc-fs: 13px;
  --ui-tglc-lh: 20px;
  --ui-tglc-icon-size: 16px;
  --ui-tglc-gap: 8px;
  --ui-tglc-pad: 2px;
  --ui-tglc-r: var(--aui-radius, 6px);

  box-sizing: border-box;
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--ui-tglc-gap);
  max-width: 100%;
  min-width: 0;
  vertical-align: middle;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: var(--ui-tglc-fs);
  font-weight: 500;
  line-height: var(--ui-tglc-lh);
  color: var(--ui-tglc-text);
  -webkit-font-smoothing: antialiased;
}
.ui-tglc[data-size="sm"] { --ui-tglc-h: 24px; --ui-tglc-px: 8px; --ui-tglc-fs: 12px; --ui-tglc-lh: 16px; --ui-tglc-icon-size: 14px; --ui-tglc-gap: 6px; }
.ui-tglc[data-size="lg"] { --ui-tglc-h: 32px; --ui-tglc-px: 12px; }
.ui-tglc[data-disabled] { opacity: 0.5; }
.ui-tglc *, .ui-tglc *::before, .ui-tglc *::after { box-sizing: border-box; }
/* Nothing to show – no empty track */
.ui-tglc:not(:has(> .ui-tglc__item)) { display: none; }

/* An item: the fill is its own layer, so it can grow in from the middle */
.ui-tglc__item {
  position: relative;
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  gap: 6px;
  max-width: 100%;
  min-width: var(--ui-tglc-h);
  height: var(--ui-tglc-h);
  margin: 0;
  padding: 0 var(--ui-tglc-px);
  border: 0;
  border-radius: var(--ui-tglc-r);
  background: transparent;
  color: inherit;
  font: inherit;
  white-space: nowrap;
  cursor: pointer;
  -webkit-user-select: none;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition: color 90ms ease, background-color 90ms ease, transform 160ms var(--ui-tglc-ease);
}
.ui-tglc__item::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: var(--ui-tglc-fill);
  opacity: 0;
  transform: scale(0.88);
  pointer-events: none;
  transition: opacity 120ms ease, transform 200ms var(--ui-tglc-ease);
}
.ui-tglc__item[aria-pressed="true"] { color: var(--ui-tglc-ink); }
.ui-tglc__item[aria-pressed="true"]::before { opacity: 1; transform: none; }
.ui-tglc__item[data-icon-only] { padding: 0; width: var(--ui-tglc-h); }
.ui-tglc__item:active:not(:disabled) { transform: scale(0.96); }
.ui-tglc__item:disabled { opacity: 0.4; cursor: not-allowed; }
.ui-tglc[data-disabled] .ui-tglc__item:disabled { opacity: 1; }
.ui-tglc__item:focus-visible { outline: 2px solid var(--ui-tglc-focus); outline-offset: 2px; }
@media (hover: hover) {
  .ui-tglc__item:not([aria-pressed="true"]):not(:disabled):hover { background-color: var(--ui-tglc-wash); color: var(--ui-tglc-ink); }
}

.ui-tglc__icon, .ui-tglc__label { position: relative; z-index: 1; }
.ui-tglc__icon { display: grid; flex: none; place-items: center; width: var(--ui-tglc-icon-size); height: var(--ui-tglc-icon-size); overflow: hidden; color: var(--ui-tglc-icon); transition: color 90ms ease; }
.ui-tglc__icon svg, .ui-tglc__icon img { display: block; width: 100%; height: 100%; object-fit: contain; }
.ui-tglc__item[aria-pressed="true"] .ui-tglc__icon { color: var(--ui-tglc-ink); }
@media (hover: hover) {
  .ui-tglc__item:not(:disabled):hover .ui-tglc__icon { color: var(--ui-tglc-ink); }
}
/* Long labels end in … instead of pushing the row wider than its container */
.ui-tglc__label { min-width: 0; overflow: hidden; text-overflow: ellipsis; }

/* Buttons (default): separate chips with a hairline; many of them wrap onto the next line */
.ui-tglc[data-variant="buttons"] .ui-tglc__item { box-shadow: inset 0 0 0 0.5px var(--ui-tglc-line); }

/* Tray: a compact light-gray track; pressed items are raised in white */
.ui-tglc[data-variant="tray"] {
  flex-wrap: nowrap;
  gap: 0;
  padding: var(--ui-tglc-pad);
  overflow-x: auto;
  border-radius: calc(var(--ui-tglc-r) + var(--ui-tglc-pad));
  background: var(--ui-tglc-track);
  scrollbar-width: none;
}
.ui-tglc[data-variant="tray"]::-webkit-scrollbar { display: none; }
.ui-tglc[data-variant="tray"] .ui-tglc__item { --ui-tglc-h-in: calc(var(--ui-tglc-h) - var(--ui-tglc-pad) * 2); height: var(--ui-tglc-h-in); min-width: var(--ui-tglc-h-in); }
.ui-tglc[data-variant="tray"] .ui-tglc__item[data-icon-only] { width: var(--ui-tglc-h-in); }
.ui-tglc[data-variant="tray"] .ui-tglc__item::before { background: var(--ui-tglc-card); box-shadow: var(--ui-tglc-card-shadow); }
.ui-tglc[data-variant="tray"] .ui-tglc__item:focus-visible { outline-offset: -2px; }
@media (hover: hover) {
  .ui-tglc[data-variant="tray"] .ui-tglc__item:not([aria-pressed="true"]):not(:disabled):hover { background-color: transparent; }
}

/* Touch screens: every item at least 36px tall */
@media (pointer: coarse) {
  .ui-tglc[data-size] { --ui-tglc-h: 36px; }
  .ui-tglc[data-size="lg"] { --ui-tglc-h: 40px; }
  .ui-tglc[data-variant="tray"][data-size] { --ui-tglc-h: 40px; }
}
@media (prefers-reduced-motion: reduce) {
  .ui-tglc__item, .ui-tglc__item::before, .ui-tglc__icon { transition: none; }
  .ui-tglc__item:active:not(:disabled) { transform: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tglc {
  --ui-tglc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-tglc-text: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-tglc-icon: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-tglc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-tglc-wash: var(--aui-subtle, rgba(255, 255, 255, 0.04));
  --ui-tglc-fill: rgba(255, 255, 255, 0.08);
  --ui-tglc-track: var(--aui-subtle, rgba(255, 255, 255, 0.05));
  --ui-tglc-card: var(--aui-surface, #2c2c2f);
  --ui-tglc-card-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px rgba(0, 0, 0, 0.4);
  --ui-tglc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;te("g",Object.freeze(Object.defineProperty({__proto__:null,ToggleGroup:di},Symbol.toStringTag,{value:"Module"})));function fi(t){const{items:i,size:l="md",variant:r="tray",disabled:o=!1,"aria-label":C,"aria-labelledby":h,className:j}=t,_=t.type==="single",y=a.useMemo(()=>{const g=new Set;return(Array.isArray(i)?i:[]).filter(T=>!T||T.value==null||g.has(String(T.value))?!1:(g.add(String(T.value)),!0))},[i]),b=l==="sm"||l==="lg"?l:"md",w=r==="buttons"?"buttons":"tray",[N,m]=a.useState(()=>Ge(t.defaultValue)),z=t.value!==void 0,O=z?Ge(t.value):N,S=a.useRef(null),[H,K]=a.useState(null),E=g=>{const T=y.find(q=>q.value===g);if(!T||T.disabled||o)return;const A=O.includes(g),P=_?A?[]:[g]:y.map(q=>q.value).filter(q=>q===g?!A:O.includes(q));z||m(P),t.type==="single"?t.onChange?.(P[0]??null):t.onChange?.(P)},W=y.filter(g=>!g.disabled&&!o),U=W.find(g=>g.value===H)?.value??W.find(g=>O.includes(g.value))?.value??W[0]?.value,D=g=>{if(!W.length||g.altKey||g.ctrlKey||g.metaKey)return;const T=Array.from(S.current?.querySelectorAll(":scope > .ui-tgl__item:not(:disabled)")??[]),A=T.indexOf(document.activeElement);if(A<0)return;const P=S.current?getComputedStyle(S.current).direction==="rtl":!1,q=P?"ArrowLeft":"ArrowRight",B=P?"ArrowRight":"ArrowLeft";let F=-1;g.key===q||g.key==="ArrowDown"?F=(A+1)%T.length:g.key===B||g.key==="ArrowUp"?F=(A-1+T.length)%T.length:g.key==="Home"?F=0:g.key==="End"&&(F=T.length-1),!(F<0)&&(g.preventDefault(),T[F].focus())};return e.jsxs("div",{ref:S,role:"group","aria-label":C,"aria-labelledby":h,"aria-disabled":o||void 0,className:["ui-tgl",j].filter(Boolean).join(" "),"data-size":b,"data-variant":w,"data-disabled":o||void 0,onKeyDown:D,children:[e.jsx("style",{href:"ui-toggle-group",precedence:"default",children:hi}),y.map(g=>{const T=O.includes(g.value),A=g.label??(g.icon?null:String(g.value)),P=A==null;return e.jsxs("button",{type:"button",className:"ui-tgl__item","aria-pressed":T,"aria-label":g.ariaLabel,title:P?g.ariaLabel:void 0,"data-icon-only":P||void 0,disabled:g.disabled||o,tabIndex:g.value===U?0:-1,onFocus:()=>K(g.value),onClick:()=>E(g.value),children:[g.icon!=null&&e.jsx("span",{className:"ui-tgl__icon","aria-hidden":"true",children:g.icon}),A!=null&&e.jsx("span",{className:"ui-tgl__label",dir:"auto",children:A})]},String(g.value))})]})}function Ge(t){return Array.isArray(t)?t.filter(i=>i!=null):t==null?[]:[t]}const hi=`
/* Colors as variables – override them on .ui-tgl (see Theming in the docs) */
.ui-tgl {
  --ui-tgl-tray: var(--aui-subtle, #f0f0f0);
  --ui-tgl-pill: var(--aui-surface, #ffffff);
  --ui-tgl-pill-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.08), 0 1px 2px rgba(0, 0, 0, 0.08), 0 2px 8px -2px rgba(0, 0, 0, 0.06);
  --ui-tgl-line: var(--aui-border, #e5e5e5);
  --ui-tgl-line-strong: #d4d4d4;
  --ui-tgl-chip: var(--aui-surface, #ffffff);
  --ui-tgl-fill: #f0f0f0;
  --ui-tgl-wash: rgba(0, 0, 0, 0.04);
  --ui-tgl-ink: var(--aui-ink, #171717);
  --ui-tgl-text: var(--aui-muted, #737373);
  --ui-tgl-hover-text: var(--aui-ink, #404040);
  --ui-tgl-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-tgl-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  /* Size: md */
  --ui-tgl-h: 30px;
  --ui-tgl-px: 12px;
  --ui-tgl-fs: 13.5px;
  --ui-tgl-icon-size: 15px;
  --ui-tgl-gap: 8px;
  --ui-tgl-pad: 3px;
  --ui-tgl-r: calc(var(--aui-radius, 10px) + 1px);

  box-sizing: border-box;
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--ui-tgl-gap);
  max-width: 100%;
  min-width: 0;
  vertical-align: middle;
  font-family: var(--aui-font, "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: var(--ui-tgl-fs);
  font-weight: 500;
  line-height: 20px;
  color: var(--ui-tgl-text);
  -webkit-font-smoothing: antialiased;
}
.ui-tgl[data-size="sm"] { --ui-tgl-h: 26px; --ui-tgl-px: 10px; --ui-tgl-fs: 12.5px; --ui-tgl-icon-size: 14px; --ui-tgl-gap: 6px; --ui-tgl-pad: 2px; --ui-tgl-r: calc(var(--aui-radius, 10px) - 1px); }
.ui-tgl[data-size="lg"] { --ui-tgl-h: 36px; --ui-tgl-px: 16px; --ui-tgl-fs: 14px; --ui-tgl-icon-size: 16px; --ui-tgl-pad: 4px; --ui-tgl-r: calc(var(--aui-radius, 10px) + 3px); }
.ui-tgl[data-disabled] { opacity: 0.5; }
.ui-tgl *, .ui-tgl *::before, .ui-tgl *::after { box-sizing: border-box; }
/* Nothing to show – no empty track */
.ui-tgl:not(:has(> .ui-tgl__item)) { display: none; }

/* An item: the pressed fill is its own layer, so it can grow in from the middle */
.ui-tgl__item {
  position: relative;
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  gap: 6px;
  max-width: 100%;
  min-width: var(--ui-tgl-h);
  height: var(--ui-tgl-h);
  margin: 0;
  padding: 0 var(--ui-tgl-px);
  border: 0;
  border-radius: calc(var(--ui-tgl-r) - var(--ui-tgl-pad));
  background: transparent;
  color: inherit;
  font: inherit;
  white-space: nowrap;
  cursor: pointer;
  -webkit-user-select: none;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition: color 200ms ease, background-color 160ms ease, box-shadow 160ms ease, transform 200ms var(--ui-tgl-ease);
}
.ui-tgl__item::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: var(--ui-tgl-pill);
  box-shadow: var(--ui-tgl-pill-shadow);
  opacity: 0;
  transform: scale(0.86);
  pointer-events: none;
  transition: opacity 160ms ease, transform 320ms var(--ui-tgl-ease);
}
.ui-tgl__item[aria-pressed="true"] { color: var(--ui-tgl-ink); }
.ui-tgl__item[aria-pressed="true"]::before { opacity: 1; transform: none; }
.ui-tgl__item[data-icon-only] { padding: 0; width: var(--ui-tgl-h); }
.ui-tgl__item:active:not(:disabled) { transform: scale(0.96); }
.ui-tgl__item:disabled { opacity: 0.4; cursor: not-allowed; }
.ui-tgl[data-disabled] .ui-tgl__item:disabled { opacity: 1; }
.ui-tgl__item:focus-visible { outline: 2px solid var(--ui-tgl-focus); outline-offset: 2px; }
@media (hover: hover) {
  .ui-tgl__item:not([aria-pressed="true"]):not(:disabled):hover { color: var(--ui-tgl-hover-text); }
}

.ui-tgl__icon, .ui-tgl__label { position: relative; z-index: 1; }
.ui-tgl__icon { display: grid; flex: none; place-items: center; width: var(--ui-tgl-icon-size); height: var(--ui-tgl-icon-size); overflow: hidden; }
.ui-tgl__icon svg, .ui-tgl__icon img { display: block; width: 100%; height: 100%; object-fit: contain; }
/* Long labels end in … instead of pushing the row wider than its container */
.ui-tgl__label { min-width: 0; overflow: hidden; text-overflow: ellipsis; }

/* Tray (default): the light-gray track of the Segmented Control; it scrolls sideways if it doesn't fit */
.ui-tgl[data-variant="tray"] {
  flex-wrap: nowrap;
  gap: 0;
  padding: var(--ui-tgl-pad);
  overflow-x: auto;
  border-radius: var(--ui-tgl-r);
  background: var(--ui-tgl-tray);
  scrollbar-width: none;
}
.ui-tgl[data-variant="tray"]::-webkit-scrollbar { display: none; }
.ui-tgl[data-variant="tray"] .ui-tgl__item:focus-visible { outline-offset: -2px; }

/* Buttons: separate white chips with an edge; pressed ones sink into a gray fill. Many of them wrap */
.ui-tgl[data-variant="buttons"] .ui-tgl__item {
  border-radius: calc(var(--ui-tgl-r) - 2px);
  background: var(--ui-tgl-chip);
  box-shadow: inset 0 0 0 1px var(--ui-tgl-line), 0 1px 2px rgba(0, 0, 0, 0.04);
}
.ui-tgl[data-variant="buttons"] .ui-tgl__item::before { background: var(--ui-tgl-fill); box-shadow: inset 0 0 0 1px var(--ui-tgl-line-strong); }
.ui-tgl[data-variant="buttons"] .ui-tgl__item[aria-pressed="true"] { box-shadow: none; }
@media (hover: hover) {
  .ui-tgl[data-variant="buttons"] .ui-tgl__item:not([aria-pressed="true"]):not(:disabled):hover { background: var(--aui-subtle, #fafafa); box-shadow: inset 0 0 0 1px var(--ui-tgl-line-strong), 0 1px 2px rgba(0, 0, 0, 0.04); }
}

/* Touch screens: every item at least 36px tall */
@media (pointer: coarse) {
  .ui-tgl[data-size] { --ui-tgl-h: 36px; }
  .ui-tgl[data-size="lg"] { --ui-tgl-h: 40px; }
}
@media (prefers-reduced-motion: reduce) {
  .ui-tgl__item, .ui-tgl__item::before { transition: none; }
  .ui-tgl__item:active:not(:disabled) { transform: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tgl {
  --ui-tgl-tray: var(--aui-subtle, #111113);
  --ui-tgl-pill: var(--aui-surface, #26262a);
  --ui-tgl-pill-shadow: 0 0 0 1px rgba(255, 255, 255, 0.06), 0 1px 2px rgba(0, 0, 0, 0.4);
  --ui-tgl-line: var(--aui-border, #2a2a2e);
  --ui-tgl-line-strong: #3a3a3f;
  --ui-tgl-chip: var(--aui-surface, #161618);
  --ui-tgl-fill: #26262a;
  --ui-tgl-wash: rgba(255, 255, 255, 0.05);
  --ui-tgl-ink: var(--aui-ink, #ededed);
  --ui-tgl-text: var(--aui-muted, #8b8b92);
  --ui-tgl-hover-text: var(--aui-ink, #c8c8cc);
  --ui-tgl-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
:where(.dark, [data-theme="dark"]) .ui-tgl[data-variant="buttons"] .ui-tgl__item { box-shadow: inset 0 0 0 1px var(--ui-tgl-line); }
`;te("h",Object.freeze(Object.defineProperty({__proto__:null,ToggleGroup:fi},Symbol.toStringTag,{value:"Module"})));function mi({name:t,summary:i,icon:l,status:r,args:o,result:C,error:h,startedAt:j,duration:_,defaultOpen:y=!1,open:b,onOpenChange:w,openOnError:N=!0,onRetry:m,maxCodeHeight:z=220,className:O}){const S=a.useId(),[H,K]=a.useState(y),E=b??H,W=B=>{b===void 0&&K(B),w?.(B)},[U,D]=a.useState(r),[g,T]=a.useState(!1);r!==U&&(D(r),b===void 0&&N&&(r==="error"&&!H?(K(!0),T(!0)):U==="error"&&g&&(K(!1),T(!1))));const A=tt(r==="running",j,!1),P=r==="running"?A??0:_??A,q=r==="running"?`${t} running`:r==="success"?`${t} finished`:`${t} failed${h?`: ${h}`:""}`;return e.jsxs("div",{className:["ui-tclc",O].filter(Boolean).join(" "),"data-status":r,"data-open":E||void 0,children:[e.jsx("style",{href:"ui-tool-call-clean",precedence:"default",children:at}),e.jsx("span",{className:"ui-tclc-sr",role:"status","aria-live":"polite",children:q}),e.jsxs("button",{type:"button",className:"ui-tclc__head","aria-expanded":E,"aria-controls":`${S}-body`,onClick:()=>{T(!1),W(!E)},children:[e.jsx("span",{className:"ui-tclc__icon","aria-hidden":"true",children:l??e.jsx(et,{})}),e.jsxs("span",{className:"ui-tclc__main",children:[e.jsx("code",{className:"ui-tclc__name",title:t,children:t}),i!=null&&e.jsx("span",{className:"ui-tclc__summary",dir:"auto",title:typeof i=="string"?i:void 0,children:i})]}),e.jsxs("span",{className:"ui-tclc__status",children:[r==="running"&&e.jsx(xi,{}),r==="success"&&e.jsxs("svg",{className:"ui-tclc__ok",viewBox:"0 0 16 16","aria-hidden":"true",children:[e.jsx("circle",{cx:"8",cy:"8",r:"7"}),e.jsx("path",{d:"M5.1 8.2 7.1 10.1 10.9 6",pathLength:1})]}),r==="error"&&e.jsx(Je,{}),e.jsx("span",{className:"ui-tclc__time",children:r==="error"?"Failed":P!=null?it(P,r==="running"):null})]},r),e.jsx(Qe,{})]}),e.jsx("div",{className:"ui-tclc__body",id:`${S}-body`,inert:!E,children:e.jsx("div",{className:"ui-tclc__clip",children:e.jsxs("div",{className:"ui-tclc__sections",children:[r==="error"&&e.jsxs("div",{className:"ui-tclc__error",children:[e.jsx(Je,{}),e.jsx("p",{className:"ui-tclc__error-text",dir:"auto",children:h??"The tool call failed."}),m&&e.jsxs("button",{type:"button",className:"ui-tclc__retry",onClick:m,children:[e.jsxs("svg",{viewBox:"0 0 16 16","aria-hidden":"true",children:[e.jsx("path",{d:"M2.75 8a5.25 5.25 0 1 0 1.6-3.77"}),e.jsx("path",{d:"M2.5 2.5v2.75h2.75"})]}),"Retry"]})]}),o!==void 0&&e.jsx(Ze,{label:"Arguments",value:o,cap:z}),C!==void 0?e.jsx(Ze,{label:"Result",value:C,cap:z}):r==="running"?e.jsxs("div",{className:"ui-tclc__section",children:[e.jsx("div",{className:"ui-tclc__section-head",children:e.jsx("span",{className:"ui-tclc__label",children:"Result"})}),e.jsx("p",{className:"ui-tclc__pending",children:"Waiting for result…"})]}):null,o===void 0&&C===void 0&&r==="success"&&e.jsx("p",{className:"ui-tclc__pending",children:"No arguments or result."})]})})})]})}function gi({children:t,label:i,runningLabel:l="Using tools…",duration:r,defaultOpen:o=!1,open:C,onOpenChange:h,className:j}){const _=a.useId(),[y,b]=a.useState(o),w=C??y,N=a.Children.toArray(t).filter(a.isValidElement).map(D=>D.props),m=N.some(D=>D.status==="running"),z=N.filter(D=>D.status==="error").length,O=N.reduce((D,g)=>g.status==="running"&&g.startedAt!=null&&(D==null||g.startedAt<D)?g.startedAt:D,void 0),S=tt(m,O,!0),H=N.length&&N.every(D=>D.duration!=null)?N.reduce((D,g)=>D+(g.duration??0),0):null,K=m?S:r??H??S,E=`Used ${N.length.toLocaleString("en-US")} ${N.length===1?"tool":"tools"}`,W=m?l:i??E,U=N.slice(-3);return e.jsxs("div",{className:["ui-tclc-group",j].filter(Boolean).join(" "),"data-running":m||void 0,"data-open":w||void 0,children:[e.jsx("style",{href:"ui-tool-call-clean",precedence:"default",children:at}),e.jsx("span",{className:"ui-tclc-sr",role:"status","aria-live":"polite",children:m?l:`${E}${z?`, ${z} failed`:""}`}),e.jsxs("button",{type:"button",className:"ui-tclc-group__head","aria-expanded":w,"aria-controls":`${_}-list`,onClick:()=>{C===void 0&&b(!w),h?.(!w)},children:[e.jsx("span",{className:"ui-tclc-group__stack","aria-hidden":"true",children:U.map((D,g)=>e.jsx("span",{className:"ui-tclc__icon",children:D.icon??e.jsx(et,{})},N.length-U.length+g))}),e.jsxs("span",{className:"ui-tclc-group__title",children:[e.jsx("span",{className:m?"ui-tclc-group__label ui-tclc__shine":"ui-tclc-group__label","data-text":W,children:W}),!m&&z>0&&e.jsxs("span",{className:"ui-tclc-group__failed",children:["· ",z," failed"]}),K!=null&&e.jsxs("span",{className:"ui-tclc-group__time",children:["· ",it(K,m)]})]},m?"busy":"done"),e.jsx(Qe,{})]}),e.jsx("div",{className:"ui-tclc__body",id:`${_}-list`,inert:!w,children:e.jsx("div",{className:"ui-tclc__clip",children:e.jsx("div",{className:"ui-tclc-group__list",children:t})})})]})}const Ye=640;function Ze({label:t,value:i,cap:l}){const{text:r,json:o}=bi(i),C=a.useRef(null),[h,j]=a.useState(!1),[_,y]=a.useState(0);a.useLayoutEffect(()=>{const w=C.current,N=w?.firstElementChild;if(!w||!N)return;const m=()=>y(w.scrollHeight);m();const z=new ResizeObserver(m);return z.observe(N),()=>z.disconnect()},[r]);const b=_>l+24;return e.jsxs("div",{className:"ui-tclc__section",children:[e.jsxs("div",{className:"ui-tclc__section-head",children:[e.jsx("span",{className:"ui-tclc__label",children:t}),e.jsx(vi,{text:r,label:t.toLowerCase()})]}),e.jsx("pre",{ref:C,className:"ui-tclc__code","data-capped":b&&!h||void 0,"data-scroll":b&&h&&_>Ye||void 0,style:b?{maxHeight:h?Math.min(_,Ye):l}:void 0,children:e.jsx("code",{children:o?wi(r):r})}),b&&e.jsx("button",{type:"button",className:"ui-tclc__more","aria-expanded":h,onClick:()=>j(!h),children:h?"Show less":"Show all"})]})}function vi({text:t,label:i}){const[l,r]=a.useState(!1);return a.useEffect(()=>{if(!l)return;const o=window.setTimeout(()=>r(!1),1400);return()=>window.clearTimeout(o)},[l]),e.jsxs("button",{type:"button",className:"ui-tclc__copy","data-copied":l||void 0,"aria-label":l?"Copied":`Copy ${i}`,title:l?"Copied":`Copy ${i}`,onClick:()=>ki(t).then(o=>o&&r(!0)),children:[e.jsxs("svg",{className:"ui-tclc__copy-icon",viewBox:"0 0 16 16","aria-hidden":"true",children:[e.jsx("rect",{x:"5.5",y:"5.5",width:"8.5",height:"8.5",rx:"2"}),e.jsx("path",{d:"M10.5 3.75v-.25A1.5 1.5 0 0 0 9 2H3.5A1.5 1.5 0 0 0 2 3.5V9a1.5 1.5 0 0 0 1.5 1.5h.25"})]}),e.jsx("svg",{className:"ui-tclc__copy-done",viewBox:"0 0 16 16","aria-hidden":"true",children:e.jsx("path",{d:"M3.5 8.4 6.6 11.3 12.5 4.9",pathLength:1})})]})}function xi(){return e.jsxs("svg",{className:"ui-tclc__spinner",viewBox:"0 0 16 16","aria-hidden":"true",children:[e.jsx("circle",{cx:"8",cy:"8",r:"6"}),e.jsx("path",{d:"M8 2a6 6 0 0 1 6 6"})]})}function Je(){return e.jsxs("svg",{className:"ui-tclc__err",viewBox:"0 0 16 16","aria-hidden":"true",children:[e.jsx("circle",{cx:"8",cy:"8",r:"7"}),e.jsx("path",{d:"M8 4.9v3.5M8 10.9v.1"})]})}function Qe(){return e.jsx("svg",{className:"ui-tclc__chevron",viewBox:"0 0 12 12","aria-hidden":"true",children:e.jsx("path",{d:"M3.5 5.25 6 7.75l2.5-2.5"})})}function et(){return e.jsx("svg",{viewBox:"0 0 16 16",children:e.jsx("path",{d:"M10.2 2.4a3.5 3.5 0 0 0-4.3 4.6L2.6 10.3a1.4 1.4 0 0 0 2 2L7.9 9a3.5 3.5 0 0 0 4.6-4.3l-2 2-1.6-.4-.4-1.6 1.7-2.3Z"})})}function tt(t,i,l){const r=a.useRef(null),o=a.useRef(0),[C,h]=a.useState(null);return a.useEffect(()=>{if(!t){r.current!==null&&(o.current+=Date.now()-r.current,r.current=null,h(o.current));return}l||(o.current=0),r.current=i??Date.now();const j=()=>h(o.current+Date.now()-(r.current??Date.now()));j();const _=window.setInterval(j,100);return()=>window.clearInterval(_)},[t,i,l]),C}function it(t,i){if(!i&&t<1e3)return`${Math.max(1,Math.round(t))}ms`;if(t<6e4)return`${(Math.floor(t/100)/10).toFixed(1)}s`;const l=Math.floor(t/1e3);if(l<3600)return`${Math.floor(l/60)}m ${String(l%60).padStart(2,"0")}s`;const r=Math.floor(l/3600);return r<24?`${r}h ${String(Math.floor(l/60)%60).padStart(2,"0")}m`:`${Math.floor(r/24)}d ${r%24}h`}function bi(t){if(typeof t=="string"){const i=t.trim();if(i.startsWith("{")||i.startsWith("["))try{return{text:JSON.stringify(JSON.parse(i),null,2),json:!0}}catch{}return{text:t,json:!1}}try{const i=JSON.stringify(t,null,2);return i===void 0?{text:String(t),json:!1}:{text:i,json:!0}}catch{return{text:String(t),json:!1}}}const _i=/("(?:[^"\\]|\\.)*")(\s*:)?|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?/g;function wi(t){const i=[],l=new RegExp(_i.source,"g");let r=0,o;for(;o=l.exec(t);){if(o.index>r&&i.push(t.slice(r,o.index)),o[1]&&o[2])i.push(e.jsx("span",{className:"ui-tclc__t-key",children:o[1]},o.index),o[2]);else{const C=o[1]?"str":/^[tfn]/.test(o[0])?"lit":"num";i.push(e.jsx("span",{className:`ui-tclc__t-${C}`,children:o[0]},o.index))}r=o.index+o[0].length}return r<t.length&&i.push(t.slice(r)),i}async function ki(t){try{return await navigator.clipboard.writeText(t),!0}catch{const i=document.createElement("textarea");i.value=t,i.style.cssText="position:fixed;opacity:0",document.body.appendChild(i),i.select();const l=document.execCommand("copy");return i.remove(),l}}const at=`
/* Colors and motion as variables – override them on .ui-tclc / .ui-tclc-group */
.ui-tclc,
.ui-tclc-group {
  --ui-tclc-card: #ffffff;
  --ui-tclc-strong: var(--aui-ink, #000000);
  --ui-tclc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-tclc-text: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-tclc-muted: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-tclc-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.27));
  --ui-tclc-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-tclc-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-tclc-wash: var(--aui-subtle, rgba(0, 0, 0, 0.03));
  --ui-tclc-wash-big: var(--aui-subtle, rgba(0, 0, 0, 0.015));
  /* The code panel: a 2% black frame, kept opaque so the fade of capped blocks can end on it */
  --ui-tclc-code: #fafafa;
  --ui-tclc-accent: rgba(0, 96, 226, 0.765);
  --ui-tclc-red: var(--aui-red, #f04438);
  --ui-tclc-red-bg: color-mix(in srgb, var(--aui-red, #f04438) 4%, transparent);
  --ui-tclc-red-line: color-mix(in srgb, var(--aui-red, #f04438) 14%, transparent);
  --ui-tclc-key: rgba(0, 0, 0, 0.88);
  --ui-tclc-str: color-mix(in srgb, var(--aui-cyan, #14b3f0) 90%, transparent);
  --ui-tclc-num: var(--aui-warning, #b25e00);
  --ui-tclc-lit: var(--aui-purple, #a651f0);
  --ui-tclc-shine: rgba(255, 255, 255, 0.82);
  /* Strokes are shadows: a 0.5px hairline plus a soft lift */
  --ui-tclc-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-tclc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-tclc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  --ui-tclc-mono: var(--aui-font-mono, ui-monospace, "SF Mono", Menlo, monospace);
  box-sizing: border-box;
  container-type: inline-size;
  min-width: 0;
  color: var(--ui-tclc-ink);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  -webkit-font-smoothing: antialiased;
}
.ui-tclc *,
.ui-tclc-group * { box-sizing: border-box; }

.ui-tclc {
  position: relative;
  border-radius: var(--aui-radius-lg, 10px);
  background: var(--aui-surface, var(--ui-tclc-card));
  box-shadow: var(--aui-shadow-card, var(--ui-tclc-shadow));
}
.ui-tclc-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

/* Header row: icon, name + summary, status, chevron – everything truncates before it overflows */
.ui-tclc__head {
  all: unset;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  min-height: 44px;
  padding: 0 14px;
  border-radius: var(--aui-radius-lg, 10px);
  cursor: pointer;
  transition: background-color 160ms ease, border-radius 0ms linear 380ms;
}
.ui-tclc[data-open] .ui-tclc__head {
  border-radius: var(--aui-radius-lg, 10px) var(--aui-radius-lg, 10px) 0 0;
  transition: background-color 160ms ease;
}
.ui-tclc__head:focus-visible,
.ui-tclc-group__head:focus-visible,
.ui-tclc__copy:focus-visible,
.ui-tclc__more:focus-visible,
.ui-tclc__retry:focus-visible {
  outline: 2px solid var(--ui-tclc-focus);
  outline-offset: 2px;
}
@media (hover: hover) {
  .ui-tclc__head:hover { background: var(--ui-tclc-wash-big); }
  .ui-tclc__head:hover .ui-tclc__chevron { stroke: var(--ui-tclc-ink); }
  .ui-tclc-group__head:hover { background: var(--ui-tclc-wash); color: var(--ui-tclc-ink); }
  .ui-tclc__copy:hover { background: var(--ui-tclc-wash-big); color: var(--ui-tclc-ink); }
  .ui-tclc__more:hover { color: var(--ui-tclc-ink); }
  .ui-tclc__retry:hover { background: var(--ui-tclc-wash-big); }
}

/* The tool's icon: a plain 16px glyph, no tile */
.ui-tclc__icon {
  display: grid;
  place-items: center;
  flex: none;
  width: 16px;
  height: 16px;
  color: var(--ui-tclc-icon);
}
.ui-tclc__icon > svg { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 1.4; stroke-linecap: round; stroke-linejoin: round; }

.ui-tclc__main {
  display: flex;
  align-items: baseline;
  gap: 8px;
  flex: 1;
  min-width: 0;
}
.ui-tclc__name {
  flex: 0 1 auto;
  max-width: 55%;
  overflow: hidden;
  color: var(--ui-tclc-strong);
  font-family: var(--ui-tclc-mono);
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.ui-tclc__summary {
  flex: 1 1 0;
  min-width: 0;
  overflow: hidden;
  color: var(--ui-tclc-text);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.ui-tclc__status {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex: none;
  color: var(--ui-tclc-muted);
  font-size: 12px;
  line-height: 16px;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  animation: ui-tclc-in 360ms var(--ui-tclc-ease) backwards;
}
.ui-tclc[data-status="error"] .ui-tclc__status { color: var(--ui-tclc-red); font-weight: 500; }
.ui-tclc__status > svg { width: 14px; height: 14px; flex: none; fill: none; stroke-linecap: round; stroke-linejoin: round; }
.ui-tclc__spinner circle { stroke: var(--ui-tclc-line); stroke-width: 1.6; }
.ui-tclc__spinner path { stroke: var(--ui-tclc-accent); stroke-width: 1.6; }
.ui-tclc__spinner { animation: ui-tclc-spin 800ms linear infinite; }
/* Done: a solid blue dot whose white check draws itself */
.ui-tclc__ok { animation: ui-tclc-pop 460ms cubic-bezier(0.34, 1.56, 0.64, 1) both; }
.ui-tclc__ok circle { fill: var(--ui-tclc-accent); }
.ui-tclc__ok path { stroke: #fff; stroke-width: 1.5; stroke-dasharray: 1; stroke-dashoffset: 1; animation: ui-tclc-draw 360ms var(--ui-tclc-ease) 160ms forwards; }
.ui-tclc__err circle { fill: var(--ui-tclc-red); }
.ui-tclc__err path { stroke: #fff; stroke-width: 1.6; stroke-linecap: round; }

.ui-tclc__chevron {
  flex: none;
  width: 12px;
  height: 12px;
  fill: none;
  stroke: var(--ui-tclc-icon);
  stroke-width: 1.2;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: transform 360ms var(--ui-tclc-ease), stroke 160ms ease;
}
.ui-tclc[data-open] > .ui-tclc__head .ui-tclc__chevron,
.ui-tclc-group[data-open] > .ui-tclc-group__head .ui-tclc__chevron { transform: rotate(180deg); }

/* Body: grows from 0fr to 1fr, so the height animates without measuring */
.ui-tclc__body {
  display: grid;
  grid-template-rows: 0fr;
  opacity: 0;
  transition: grid-template-rows 380ms var(--ui-tclc-ease), opacity 240ms ease;
}
.ui-tclc[data-open] > .ui-tclc__body,
.ui-tclc-group[data-open] > .ui-tclc__body {
  grid-template-rows: 1fr;
  opacity: 1;
}
.ui-tclc__clip { min-height: 0; overflow: hidden; }
.ui-tclc__sections {
  display: grid;
  gap: 14px;
  padding: 12px 14px 14px;
  border-top: 0.5px solid var(--ui-tclc-line);
}

.ui-tclc__section { display: grid; gap: 6px; min-width: 0; }
.ui-tclc__section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-height: 28px;
}
/* Tiny uppercase labels: "ARGUMENTS", "RESULT" */
.ui-tclc__label {
  color: var(--ui-tclc-muted);
  font-size: 10px;
  line-height: 16px;
  font-weight: 500;
  letter-spacing: 0.5px;
  text-transform: uppercase;
}
.ui-tclc__pending { margin: 0; color: var(--ui-tclc-muted); font-size: 12px; line-height: 16px; }

/* Copy: a small white icon button with the card's hairline */
.ui-tclc__copy {
  all: unset;
  position: relative;
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  background: var(--aui-surface, var(--ui-tclc-card));
  box-shadow: var(--ui-tclc-shadow);
  color: var(--ui-tclc-icon);
  cursor: pointer;
  transition: background-color 160ms ease, color 160ms ease;
}
.ui-tclc__copy svg {
  position: absolute;
  width: 16px;
  height: 16px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.4;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: opacity 200ms ease, transform 320ms var(--ui-tclc-ease), filter 200ms ease;
}
.ui-tclc__copy-icon rect { fill: currentColor; stroke: none; }
.ui-tclc__copy-done { opacity: 0; transform: scale(0.6); filter: blur(2px); stroke-width: 1.7; }
.ui-tclc__copy[data-copied] { color: var(--ui-tclc-accent); }
.ui-tclc__copy[data-copied] .ui-tclc__copy-icon { opacity: 0; transform: scale(0.6); filter: blur(2px); }
.ui-tclc__copy[data-copied] .ui-tclc__copy-done { opacity: 1; transform: none; filter: none; }

/* Code: a faint panel with a 0.5px frame; wraps instead of scrolling sideways, capped blocks fade out */
.ui-tclc__code {
  position: relative;
  margin: 0;
  padding: 10px 12px;
  overflow: hidden;
  border-radius: calc(var(--aui-radius-sm, 5px) + 3px);
  background: var(--ui-tclc-code);
  box-shadow: inset 0 0 0 0.5px var(--ui-tclc-line);
  color: var(--ui-tclc-muted);
  font-family: var(--ui-tclc-mono);
  font-size: 12px;
  line-height: 20px;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  tab-size: 2;
  transition: max-height 420ms var(--ui-tclc-ease);
}
.ui-tclc__code code { display: block; font: inherit; }
.ui-tclc__code::after {
  content: "";
  position: absolute;
  left: 0.5px;
  right: 0.5px;
  bottom: 0.5px;
  height: 56px;
  border-radius: 0 0 calc(var(--aui-radius-sm, 5px) + 2.5px) calc(var(--aui-radius-sm, 5px) + 2.5px);
  background: linear-gradient(to bottom, transparent, var(--ui-tclc-code));
  opacity: 0;
  transition: opacity 240ms ease;
  pointer-events: none;
}
.ui-tclc__code[data-capped]::after { opacity: 1; }
.ui-tclc__code[data-scroll] { overflow-y: auto; overscroll-behavior: contain; }
.ui-tclc__t-key { color: var(--ui-tclc-key); }
.ui-tclc__t-str { color: var(--ui-tclc-str); }
.ui-tclc__t-num { color: var(--ui-tclc-num); }
.ui-tclc__t-lit { color: var(--ui-tclc-lit); }

.ui-tclc__more {
  all: unset;
  justify-self: start;
  padding: 2px 4px;
  margin-left: -4px;
  border-radius: 6px;
  color: var(--ui-tclc-text);
  font-size: 12px;
  line-height: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: color 160ms ease;
}

/* Error: the message on a faint red panel and an optional white Retry button */
.ui-tclc__error {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  padding: 8px 8px 8px 12px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 3px);
  background: var(--ui-tclc-red-bg);
  box-shadow: inset 0 0 0 0.5px var(--ui-tclc-red-line);
}
.ui-tclc__error > .ui-tclc__err { flex: none; align-self: flex-start; width: 16px; height: 16px; margin-top: 6px; }
.ui-tclc__error-text {
  flex: 1;
  min-width: 0;
  /* A stack trace stops at 10 lines and scrolls, so Retry and the arguments stay close */
  max-height: 200px;
  margin: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  white-space: pre-line;
  color: var(--ui-tclc-red);
  font-size: 13px;
  line-height: 20px;
  overflow-wrap: anywhere;
}
.ui-tclc__retry {
  all: unset;
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex: none;
  height: 28px;
  padding: 0 10px 0 6px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  background: var(--aui-surface, var(--ui-tclc-card));
  box-shadow: var(--ui-tclc-shadow);
  color: var(--ui-tclc-strong);
  font-size: 13px;
  line-height: 20px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 160ms ease;
}
.ui-tclc__retry svg { width: 16px; height: 16px; fill: none; stroke: var(--ui-tclc-icon); stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; }
.ui-tclc__retry:active svg { transform: rotate(-60deg); transition: transform 200ms var(--ui-tclc-ease); }

/* Group: one quiet line with the tool icons stacked on small white tiles, the cards below */
.ui-tclc-group { display: grid; }
.ui-tclc-group__head {
  all: unset;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 8px;
  justify-self: start;
  max-width: 100%;
  min-height: 32px;
  margin-left: -6px;
  padding: 4px 10px 4px 6px;
  border-radius: calc(var(--aui-radius, 7px) + 1px);
  color: var(--ui-tclc-ink);
  cursor: pointer;
  transition: background-color 160ms ease, color 160ms ease;
}
.ui-tclc-group__stack { display: flex; flex: none; padding: 0.5px; }
.ui-tclc-group__stack .ui-tclc__icon {
  width: 22px;
  height: 22px;
  border-radius: 6px;
  background: var(--ui-tclc-card);
  box-shadow: var(--ui-tclc-shadow);
  animation: ui-tclc-pop 420ms var(--ui-tclc-ease) both;
}
.ui-tclc-group__stack .ui-tclc__icon + .ui-tclc__icon { margin-left: -4px; }
.ui-tclc-group__stack .ui-tclc__icon > svg { width: 12px; height: 12px; stroke-width: 1.5; }
.ui-tclc-group__title {
  display: flex;
  align-items: baseline;
  gap: 6px;
  min-width: 0;
  white-space: nowrap;
  animation: ui-tclc-in 360ms var(--ui-tclc-ease) backwards;
}
.ui-tclc-group__label {
  position: relative;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  color: inherit;
  font-weight: 500;
}
.ui-tclc-group__label.ui-tclc__shine { color: var(--ui-tclc-muted); }
.ui-tclc-group__failed { flex: none; color: var(--ui-tclc-red); }
.ui-tclc-group__time { flex: none; color: var(--ui-tclc-faint); font-variant-numeric: tabular-nums; }
.ui-tclc-group__list { display: grid; gap: 8px; padding: 6px 0 2px; }

/* A soft light sweeping over "Using tools…" */
.ui-tclc__shine::after {
  content: attr(data-text);
  content: attr(data-text) / "";
  position: absolute;
  inset: 0;
  white-space: nowrap;
  color: transparent;
  background: linear-gradient(90deg, transparent 38%, var(--ui-tclc-shine) 50%, transparent 62%) 100% 0 / 300% 100% no-repeat;
  -webkit-background-clip: text;
  background-clip: text;
  animation: ui-tclc-sweep 1.8s linear infinite;
  pointer-events: none;
}

@keyframes ui-tclc-in {
  from { opacity: 0; transform: translateY(3px); filter: blur(2px); }
  to { opacity: 1; transform: none; filter: none; }
}
@keyframes ui-tclc-pop {
  from { opacity: 0; transform: scale(0.6); }
  to { opacity: 1; transform: none; }
}
@keyframes ui-tclc-spin { to { transform: rotate(360deg); } }
@keyframes ui-tclc-draw { to { stroke-dashoffset: 0; } }
@keyframes ui-tclc-sweep {
  from { background-position: 100% 0; }
  to { background-position: 0% 0; }
}

/* Narrow (phones): a little less padding, the summary gives way first */
@container (max-width: 360px) {
  .ui-tclc__head { gap: 8px; padding: 0 12px; }
  .ui-tclc__sections { padding: 12px 12px 12px; }
}
/* Touch screens: bigger tap targets */
@media (pointer: coarse) {
  .ui-tclc__head { min-height: 52px; }
}
@media (prefers-reduced-motion: reduce) {
  .ui-tclc *,
  .ui-tclc-group *,
  .ui-tclc *::after,
  .ui-tclc-group *::after {
    animation-duration: 1ms !important;
    animation-delay: 0ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 1ms !important;
  }
  .ui-tclc__shine::after { display: none; }
  .ui-tclc__ok path { stroke-dashoffset: 0; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tclc,
:where(.dark, [data-theme="dark"]) .ui-tclc-group {
  --ui-tclc-card: #1c1c1e;
  --ui-tclc-strong: var(--aui-ink, #ffffff);
  --ui-tclc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-tclc-text: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-tclc-muted: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-tclc-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.3));
  --ui-tclc-icon: var(--aui-muted, rgba(255, 255, 255, 0.5));
  --ui-tclc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-tclc-wash: var(--aui-subtle, rgba(255, 255, 255, 0.04));
  --ui-tclc-wash-big: var(--aui-subtle, rgba(255, 255, 255, 0.025));
  --ui-tclc-code: #212123;
  --ui-tclc-accent: var(--aui-blue, #4fb0fe);
  --ui-tclc-red: var(--aui-danger, #ff8a7a);
  --ui-tclc-red-bg: color-mix(in srgb, var(--aui-red, #ff6b5f) 7%, transparent);
  --ui-tclc-red-line: color-mix(in srgb, var(--aui-red, #ff6b5f) 18%, transparent);
  --ui-tclc-key: rgba(255, 255, 255, 0.9);
  --ui-tclc-str: var(--aui-cyan, #5cc6ee);
  --ui-tclc-num: var(--aui-orange, #f2a15c);
  --ui-tclc-lit: #cfaff5;
  --ui-tclc-shine: #ffffff;
  --ui-tclc-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-tclc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;te("i",Object.freeze(Object.defineProperty({__proto__:null,ToolCallCard:mi,ToolCallGroup:gi},Symbol.toStringTag,{value:"Module"})));function yi({name:t,summary:i,icon:l,status:r,args:o,result:C,error:h,startedAt:j,duration:_,defaultOpen:y=!1,open:b,onOpenChange:w,openOnError:N=!0,onRetry:m,maxCodeHeight:z=220,className:O}){const S=a.useId(),[H,K]=a.useState(y),E=b??H,W=B=>{b===void 0&&K(B),w?.(B)},[U,D]=a.useState(r),[g,T]=a.useState(!1);r!==U&&(D(r),b===void 0&&N&&(r==="error"&&!H?(K(!0),T(!0)):U==="error"&&g&&(K(!1),T(!1))));const A=lt(r==="running",j,!1),P=r==="running"?A??0:_??A,q=r==="running"?`${t} running`:r==="success"?`${t} finished`:`${t} failed${h?`: ${h}`:""}`;return e.jsxs("div",{className:["ui-tcl",O].filter(Boolean).join(" "),"data-status":r,"data-open":E||void 0,children:[e.jsx("style",{href:"ui-tool-call",precedence:"default",children:dt}),e.jsx("span",{className:"ui-tcl-sr",role:"status","aria-live":"polite",children:q}),e.jsxs("button",{type:"button",className:"ui-tcl__head","aria-expanded":E,"aria-controls":`${S}-body`,onClick:()=>{T(!1),W(!E)},children:[e.jsx("span",{className:"ui-tcl__icon","aria-hidden":"true",children:l??e.jsx(ct,{})}),e.jsxs("span",{className:"ui-tcl__main",children:[e.jsx("code",{className:"ui-tcl__name",title:t,children:t}),i!=null&&e.jsx("span",{className:"ui-tcl__summary",dir:"auto",title:typeof i=="string"?i:void 0,children:i})]}),e.jsxs("span",{className:"ui-tcl__status",children:[r==="running"&&e.jsx(Si,{}),r==="success"&&e.jsx("svg",{className:"ui-tcl__ok",viewBox:"0 0 16 16","aria-hidden":"true",children:e.jsx("path",{d:"M3.5 8.4 6.6 11.3 12.5 4.9",pathLength:1})}),r==="error"&&e.jsx(ot,{}),e.jsx("span",{className:"ui-tcl__time",children:r==="error"?"Failed":P!=null?ut(P,r==="running"):null})]},r),e.jsx(st,{})]}),e.jsx("div",{className:"ui-tcl__body",id:`${S}-body`,inert:!E,children:e.jsx("div",{className:"ui-tcl__clip",children:e.jsxs("div",{className:"ui-tcl__sections",children:[r==="error"&&e.jsxs("div",{className:"ui-tcl__error",children:[e.jsx(ot,{}),e.jsx("p",{className:"ui-tcl__error-text",dir:"auto",children:h??"The tool call failed."}),m&&e.jsxs("button",{type:"button",className:"ui-tcl__retry",onClick:m,children:[e.jsxs("svg",{viewBox:"0 0 16 16","aria-hidden":"true",children:[e.jsx("path",{d:"M2.75 8a5.25 5.25 0 1 0 1.6-3.77"}),e.jsx("path",{d:"M2.5 2.5v2.75h2.75"})]}),"Retry"]})]}),o!==void 0&&e.jsx(nt,{label:"Arguments",value:o,cap:z}),C!==void 0?e.jsx(nt,{label:"Result",value:C,cap:z}):r==="running"?e.jsxs("div",{className:"ui-tcl__section",children:[e.jsx("div",{className:"ui-tcl__section-head",children:e.jsx("span",{className:"ui-tcl__label",children:"Result"})}),e.jsx("p",{className:"ui-tcl__pending",children:"Waiting for result…"})]}):null,o===void 0&&C===void 0&&r==="success"&&e.jsx("p",{className:"ui-tcl__pending",children:"No arguments or result."})]})})})]})}function ji({children:t,label:i,runningLabel:l="Using tools…",duration:r,defaultOpen:o=!1,open:C,onOpenChange:h,className:j}){const _=a.useId(),[y,b]=a.useState(o),w=C??y,N=a.Children.toArray(t).filter(a.isValidElement).map(D=>D.props),m=N.some(D=>D.status==="running"),z=N.filter(D=>D.status==="error").length,O=N.reduce((D,g)=>g.status==="running"&&g.startedAt!=null&&(D==null||g.startedAt<D)?g.startedAt:D,void 0),S=lt(m,O,!0),H=N.length&&N.every(D=>D.duration!=null)?N.reduce((D,g)=>D+(g.duration??0),0):null,K=m?S:r??H??S,E=`Used ${N.length.toLocaleString("en-US")} ${N.length===1?"tool":"tools"}`,W=m?l:i??E,U=N.slice(-3);return e.jsxs("div",{className:["ui-tcl-group",j].filter(Boolean).join(" "),"data-running":m||void 0,"data-open":w||void 0,children:[e.jsx("style",{href:"ui-tool-call",precedence:"default",children:dt}),e.jsx("span",{className:"ui-tcl-sr",role:"status","aria-live":"polite",children:m?l:`${E}${z?`, ${z} failed`:""}`}),e.jsxs("button",{type:"button",className:"ui-tcl-group__head","aria-expanded":w,"aria-controls":`${_}-list`,onClick:()=>{C===void 0&&b(!w),h?.(!w)},children:[e.jsx("span",{className:"ui-tcl-group__stack","aria-hidden":"true",children:U.map((D,g)=>e.jsx("span",{className:"ui-tcl__icon",children:D.icon??e.jsx(ct,{})},N.length-U.length+g))}),e.jsxs("span",{className:"ui-tcl-group__title",children:[e.jsx("span",{className:m?"ui-tcl-group__label ui-tcl__shine":"ui-tcl-group__label","data-text":W,children:W}),!m&&z>0&&e.jsxs("span",{className:"ui-tcl-group__failed",children:["· ",z," failed"]}),K!=null&&e.jsxs("span",{className:"ui-tcl-group__time",children:["· ",ut(K,m)]})]},m?"busy":"done"),e.jsx(st,{})]}),e.jsx("div",{className:"ui-tcl__body",id:`${_}-list`,inert:!w,children:e.jsx("div",{className:"ui-tcl__clip",children:e.jsx("div",{className:"ui-tcl-group__list",children:t})})})]})}const rt=640;function nt({label:t,value:i,cap:l}){const{text:r,json:o}=Ci(i),C=a.useRef(null),[h,j]=a.useState(!1),[_,y]=a.useState(0);a.useLayoutEffect(()=>{const w=C.current,N=w?.firstElementChild;if(!w||!N)return;const m=()=>y(w.scrollHeight);m();const z=new ResizeObserver(m);return z.observe(N),()=>z.disconnect()},[r]);const b=_>l+24;return e.jsxs("div",{className:"ui-tcl__section",children:[e.jsxs("div",{className:"ui-tcl__section-head",children:[e.jsx("span",{className:"ui-tcl__label",children:t}),e.jsx(Ni,{text:r,label:t.toLowerCase()})]}),e.jsx("pre",{ref:C,className:"ui-tcl__code","data-capped":b&&!h||void 0,"data-scroll":b&&h&&_>rt||void 0,style:b?{maxHeight:h?Math.min(_,rt):l}:void 0,children:e.jsx("code",{children:o?Mi(r):r})}),b&&e.jsx("button",{type:"button",className:"ui-tcl__more","aria-expanded":h,onClick:()=>j(!h),children:h?"Show less":"Show all"})]})}function Ni({text:t,label:i}){const[l,r]=a.useState(!1);return a.useEffect(()=>{if(!l)return;const o=window.setTimeout(()=>r(!1),1400);return()=>window.clearTimeout(o)},[l]),e.jsxs("button",{type:"button",className:"ui-tcl__copy","data-copied":l||void 0,"aria-label":l?"Copied":`Copy ${i}`,title:l?"Copied":`Copy ${i}`,onClick:()=>Ti(t).then(o=>o&&r(!0)),children:[e.jsxs("svg",{className:"ui-tcl__copy-icon",viewBox:"0 0 16 16","aria-hidden":"true",children:[e.jsx("rect",{x:"5.25",y:"5.25",width:"8",height:"8",rx:"2"}),e.jsx("path",{d:"M10.75 5.25v-1a1.5 1.5 0 0 0-1.5-1.5h-4.5a2 2 0 0 0-2 2v4.5a1.5 1.5 0 0 0 1.5 1.5h1"})]}),e.jsx("svg",{className:"ui-tcl__copy-done",viewBox:"0 0 16 16","aria-hidden":"true",children:e.jsx("path",{d:"M3.5 8.4 6.6 11.3 12.5 4.9",pathLength:1})})]})}function Si(){return e.jsxs("svg",{className:"ui-tcl__spinner",viewBox:"0 0 16 16","aria-hidden":"true",children:[e.jsx("circle",{cx:"8",cy:"8",r:"5.75"}),e.jsx("path",{d:"M8 2.25a5.75 5.75 0 0 1 5.75 5.75"})]})}function ot(){return e.jsxs("svg",{className:"ui-tcl__err",viewBox:"0 0 16 16","aria-hidden":"true",children:[e.jsx("circle",{cx:"8",cy:"8",r:"6"}),e.jsx("path",{d:"M8 5v3.4M8 10.9v.1"})]})}function st(){return e.jsx("svg",{className:"ui-tcl__chevron",viewBox:"0 0 16 16","aria-hidden":"true",children:e.jsx("path",{d:"M4.5 6.25 8 9.75l3.5-3.5"})})}function ct(){return e.jsx("svg",{viewBox:"0 0 16 16",children:e.jsx("path",{d:"M10.2 2.4a3.5 3.5 0 0 0-4.3 4.6L2.6 10.3a1.4 1.4 0 0 0 2 2L7.9 9a3.5 3.5 0 0 0 4.6-4.3l-2 2-1.6-.4-.4-1.6 1.7-2.3Z"})})}function lt(t,i,l){const r=a.useRef(null),o=a.useRef(0),[C,h]=a.useState(null);return a.useEffect(()=>{if(!t){r.current!==null&&(o.current+=Date.now()-r.current,r.current=null,h(o.current));return}l||(o.current=0),r.current=i??Date.now();const j=()=>h(o.current+Date.now()-(r.current??Date.now()));j();const _=window.setInterval(j,100);return()=>window.clearInterval(_)},[t,i,l]),C}function ut(t,i){if(!i&&t<1e3)return`${Math.max(1,Math.round(t))}ms`;if(t<6e4)return`${(Math.floor(t/100)/10).toFixed(1)}s`;const l=Math.floor(t/1e3);if(l<3600)return`${Math.floor(l/60)}m ${String(l%60).padStart(2,"0")}s`;const r=Math.floor(l/3600);return r<24?`${r}h ${String(Math.floor(l/60)%60).padStart(2,"0")}m`:`${Math.floor(r/24)}d ${r%24}h`}function Ci(t){if(typeof t=="string"){const i=t.trim();if(i.startsWith("{")||i.startsWith("["))try{return{text:JSON.stringify(JSON.parse(i),null,2),json:!0}}catch{}return{text:t,json:!1}}try{const i=JSON.stringify(t,null,2);return i===void 0?{text:String(t),json:!1}:{text:i,json:!0}}catch{return{text:String(t),json:!1}}}const zi=/("(?:[^"\\]|\\.)*")(\s*:)?|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?/g;function Mi(t){const i=[],l=new RegExp(zi.source,"g");let r=0,o;for(;o=l.exec(t);){if(o.index>r&&i.push(t.slice(r,o.index)),o[1]&&o[2])i.push(e.jsx("span",{className:"ui-tcl__t-key",children:o[1]},o.index),o[2]);else{const C=o[1]?"str":/^[tfn]/.test(o[0])?"lit":"num";i.push(e.jsx("span",{className:`ui-tcl__t-${C}`,children:o[0]},o.index))}r=o.index+o[0].length}return r<t.length&&i.push(t.slice(r)),i}async function Ti(t){try{return await navigator.clipboard.writeText(t),!0}catch{const i=document.createElement("textarea");i.value=t,i.style.cssText="position:fixed;opacity:0",document.body.appendChild(i),i.select();const l=document.execCommand("copy");return i.remove(),l}}const dt=`
.ui-tcl,
.ui-tcl-group {
  --ui-tcl-ink: var(--aui-ink, #171717);
  --ui-tcl-text: var(--aui-muted, #6b6b6b);
  --ui-tcl-muted: var(--aui-muted, #8a8a8a);
  --ui-tcl-bg: var(--aui-surface, #ffffff);
  --ui-tcl-line: var(--aui-border, #e7e7e7);
  --ui-tcl-hover: var(--aui-subtle, #fafafa);
  --ui-tcl-tile: #f5f5f5;
  --ui-tcl-code: #fafafa;
  --ui-tcl-ring: #ffffff;
  --ui-tcl-red: var(--aui-danger, #c4320a);
  --ui-tcl-red-bg: color-mix(in srgb, var(--aui-red, #f04438) 6%, transparent);
  --ui-tcl-red-line: color-mix(in srgb, var(--aui-red, #f04438) 16%, transparent);
  --ui-tcl-key: #171717;
  --ui-tcl-str: #0b8576;
  --ui-tcl-num: var(--aui-warning, #b25e00);
  --ui-tcl-lit: #8a35d6;
  --ui-tcl-shine: rgba(255, 255, 255, 0.82);
  --ui-tcl-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-tcl-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  --ui-tcl-mono: var(--aui-font-mono, ui-monospace, "SF Mono", Menlo, monospace);
  box-sizing: border-box;
  min-width: 0;
  color: var(--ui-tcl-text);
  font-family: var(--aui-font, "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13.5px;
  line-height: 1.4;
  letter-spacing: -0.006em;
  -webkit-font-smoothing: antialiased;
}
.ui-tcl *,
.ui-tcl-group * { box-sizing: border-box; }

.ui-tcl {
  position: relative;
  border-radius: calc(var(--aui-radius-lg, 16px) - 4px);
  background: var(--ui-tcl-bg);
  box-shadow: var(--aui-shadow-card, inset 0 0 0 1px var(--ui-tcl-line), 0 1px 2px rgba(0, 0, 0, 0.04));
}
.ui-tcl-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

/* Header: icon, name + summary, status, chevron – everything truncates before it overflows */
.ui-tcl__head {
  all: unset;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  min-height: 44px;
  padding: 8px 10px 8px 9px;
  border-radius: calc(var(--aui-radius-lg, 16px) - 4px);
  cursor: pointer;
  transition: background-color 160ms ease;
}
.ui-tcl[data-open] .ui-tcl__head { border-radius: calc(var(--aui-radius-lg, 16px) - 4px) calc(var(--aui-radius-lg, 16px) - 4px) 0 0; }
.ui-tcl__head:focus-visible,
.ui-tcl-group__head:focus-visible,
.ui-tcl__copy:focus-visible,
.ui-tcl__more:focus-visible,
.ui-tcl__retry:focus-visible {
  outline: 2px solid var(--ui-tcl-focus);
  outline-offset: 2px;
}
@media (hover: hover) {
  .ui-tcl__head:hover { background: var(--ui-tcl-hover); }
  .ui-tcl-group__head:hover { background: var(--ui-tcl-hover); color: var(--ui-tcl-ink); }
  .ui-tcl__copy:hover { background: var(--ui-tcl-hover); color: var(--ui-tcl-ink); }
  .ui-tcl__more:hover { color: var(--ui-tcl-ink); }
  .ui-tcl__retry:hover { background: var(--ui-tcl-hover); }
}

.ui-tcl__icon {
  display: grid;
  place-items: center;
  flex: none;
  width: 26px;
  height: 26px;
  border-radius: 7px;
  background: var(--ui-tcl-tile);
  box-shadow: inset 0 0 0 1px var(--ui-tcl-line);
  color: var(--ui-tcl-ink);
}
.ui-tcl__icon > svg { width: 14px; height: 14px; fill: none; stroke: currentColor; stroke-width: 1.4; stroke-linecap: round; stroke-linejoin: round; }

.ui-tcl__main {
  display: flex;
  align-items: baseline;
  gap: 8px;
  flex: 1;
  min-width: 0;
}
.ui-tcl__name {
  flex: 0 1 auto;
  max-width: 55%;
  overflow: hidden;
  color: var(--ui-tcl-ink);
  font-family: var(--ui-tcl-mono);
  font-size: 12.5px;
  font-weight: 500;
  letter-spacing: 0;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.ui-tcl__summary {
  flex: 1 1 0;
  min-width: 0;
  overflow: hidden;
  color: var(--ui-tcl-text);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.ui-tcl__status {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex: none;
  color: var(--ui-tcl-muted);
  font-size: 12.5px;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  animation: ui-tcl-in 360ms var(--ui-tcl-ease) backwards;
}
.ui-tcl[data-status="error"] .ui-tcl__status { color: var(--ui-tcl-red); }
.ui-tcl__status > svg { width: 14px; height: 14px; flex: none; fill: none; stroke-linecap: round; stroke-linejoin: round; }
.ui-tcl__spinner circle { stroke: currentColor; stroke-width: 1.6; opacity: 0.22; }
.ui-tcl__spinner path { stroke: var(--ui-tcl-ink); stroke-width: 1.6; }
.ui-tcl__spinner { animation: ui-tcl-spin 800ms linear infinite; }
.ui-tcl__ok { stroke: var(--ui-tcl-ink); stroke-width: 1.8; }
.ui-tcl__ok path { stroke-dasharray: 1; stroke-dashoffset: 1; animation: ui-tcl-draw 360ms var(--ui-tcl-ease) 80ms forwards; }
.ui-tcl__err { stroke: var(--ui-tcl-red); stroke-width: 1.5; }

.ui-tcl__chevron {
  flex: none;
  width: 14px;
  height: 14px;
  fill: none;
  stroke: var(--ui-tcl-muted);
  stroke-width: 1.5;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: transform 360ms var(--ui-tcl-ease);
}
.ui-tcl[data-open] > .ui-tcl__head .ui-tcl__chevron,
.ui-tcl-group[data-open] > .ui-tcl-group__head .ui-tcl__chevron { transform: rotate(180deg); }

/* Body: grows from 0fr to 1fr, so the height animates without measuring */
.ui-tcl__body {
  display: grid;
  grid-template-rows: 0fr;
  opacity: 0;
  transition: grid-template-rows 380ms var(--ui-tcl-ease), opacity 240ms ease;
}
.ui-tcl[data-open] > .ui-tcl__body,
.ui-tcl-group[data-open] > .ui-tcl__body {
  grid-template-rows: 1fr;
  opacity: 1;
}
.ui-tcl__clip { min-height: 0; overflow: hidden; }
.ui-tcl__sections {
  display: grid;
  gap: 12px;
  padding: 12px;
  border-top: 1px solid var(--ui-tcl-line);
}

.ui-tcl__section { display: grid; gap: 6px; min-width: 0; }
.ui-tcl__section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-height: 24px;
}
.ui-tcl__label { color: var(--ui-tcl-muted); font-size: 12px; font-weight: 500; }
.ui-tcl__pending { margin: 0; color: var(--ui-tcl-muted); font-size: 12.5px; }

.ui-tcl__copy {
  all: unset;
  position: relative;
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  border-radius: calc(var(--aui-radius-sm, 7px) - 1px);
  color: var(--ui-tcl-muted);
  cursor: pointer;
  transition: background-color 160ms ease, color 160ms ease;
}
.ui-tcl__copy svg {
  position: absolute;
  width: 14px;
  height: 14px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.4;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: opacity 200ms ease, transform 320ms var(--ui-tcl-ease), filter 200ms ease;
}
.ui-tcl__copy-done { opacity: 0; transform: scale(0.6); filter: blur(2px); stroke-width: 1.7; }
.ui-tcl__copy[data-copied] { color: var(--ui-tcl-ink); }
.ui-tcl__copy[data-copied] .ui-tcl__copy-icon { opacity: 0; transform: scale(0.6); filter: blur(2px); }
.ui-tcl__copy[data-copied] .ui-tcl__copy-done { opacity: 1; transform: none; filter: none; }

/* Code: wraps instead of scrolling sideways; capped blocks fade out at the bottom */
.ui-tcl__code {
  position: relative;
  margin: 0;
  padding: 10px 12px;
  overflow: hidden;
  border-radius: calc(var(--aui-radius-sm, 7px) + 1px);
  background: var(--ui-tcl-code);
  box-shadow: inset 0 0 0 1px var(--ui-tcl-line);
  color: var(--ui-tcl-muted);
  font-family: var(--ui-tcl-mono);
  font-size: 12px;
  line-height: 1.6;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  tab-size: 2;
  transition: max-height 420ms var(--ui-tcl-ease);
}
.ui-tcl__code code { display: block; font: inherit; }
.ui-tcl__code::after {
  content: "";
  position: absolute;
  left: 1px;
  right: 1px;
  bottom: 1px;
  height: 56px;
  border-radius: 0 0 var(--aui-radius-sm, 7px) var(--aui-radius-sm, 7px);
  background: linear-gradient(to bottom, transparent, var(--ui-tcl-code));
  opacity: 0;
  transition: opacity 240ms ease;
  pointer-events: none;
}
.ui-tcl__code[data-capped]::after { opacity: 1; }
.ui-tcl__code[data-scroll] { overflow-y: auto; overscroll-behavior: contain; }
.ui-tcl__t-key { color: var(--ui-tcl-key); }
.ui-tcl__t-str { color: var(--ui-tcl-str); }
.ui-tcl__t-num { color: var(--ui-tcl-num); }
.ui-tcl__t-lit { color: var(--ui-tcl-lit); }

.ui-tcl__more {
  all: unset;
  justify-self: start;
  padding: 2px 4px;
  margin-left: -4px;
  border-radius: 5px;
  color: var(--ui-tcl-text);
  font-size: 12.5px;
  font-weight: 500;
  cursor: pointer;
  transition: color 160ms ease;
}

/* Error: the message and an optional retry */
.ui-tcl__error {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 9px 10px 9px 11px;
  border-radius: calc(var(--aui-radius-sm, 7px) + 1px);
  background: var(--ui-tcl-red-bg);
  box-shadow: inset 0 0 0 1px var(--ui-tcl-red-line);
}
.ui-tcl__error > .ui-tcl__err { flex: none; width: 14px; height: 14px; margin-top: 2px; fill: none; stroke-linecap: round; }
.ui-tcl__error-text {
  flex: 1;
  min-width: 0;
  max-height: 200px;
  margin: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  white-space: pre-line;
  color: var(--ui-tcl-red);
  font-size: 13px;
  line-height: 1.45;
  overflow-wrap: anywhere;
}
.ui-tcl__retry {
  all: unset;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  flex: none;
  height: 26px;
  margin: -3px 0;
  padding: 0 10px 0 8px;
  border-radius: var(--aui-radius-sm, 7px);
  background: var(--ui-tcl-bg);
  box-shadow: inset 0 0 0 1px var(--ui-tcl-line), 0 1px 2px rgba(0, 0, 0, 0.04);
  color: var(--ui-tcl-ink);
  font-size: 12.5px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 160ms ease;
}
.ui-tcl__retry svg { width: 13px; height: 13px; fill: none; stroke: currentColor; stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; }
.ui-tcl__retry:active svg { transform: rotate(-60deg); transition: transform 200ms var(--ui-tcl-ease); }

/* Group: one quiet line with the tool icons stacked, the cards below */
.ui-tcl-group { display: grid; }
.ui-tcl-group__head {
  all: unset;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 9px;
  justify-self: start;
  max-width: 100%;
  min-height: 36px;
  padding: 4px 10px 4px 5px;
  border-radius: var(--aui-radius, 10px);
  color: var(--ui-tcl-text);
  cursor: pointer;
  transition: background-color 160ms ease, color 160ms ease;
}
.ui-tcl-group__stack { display: flex; flex: none; }
.ui-tcl-group__stack .ui-tcl__icon {
  width: 24px;
  height: 24px;
  border-radius: 7px;
  box-shadow: inset 0 0 0 1px var(--ui-tcl-line), 0 0 0 2px var(--ui-tcl-ring);
  animation: ui-tcl-pop 420ms var(--ui-tcl-ease) both;
}
.ui-tcl-group__stack .ui-tcl__icon + .ui-tcl__icon { margin-left: -5px; }
.ui-tcl-group__stack .ui-tcl__icon > svg { width: 13px; height: 13px; }
.ui-tcl-group__title {
  display: flex;
  align-items: baseline;
  gap: 5px;
  min-width: 0;
  white-space: nowrap;
  animation: ui-tcl-in 360ms var(--ui-tcl-ease) backwards;
}
.ui-tcl-group__label {
  position: relative;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  color: inherit;
  font-weight: 500;
}
.ui-tcl-group__failed { flex: none; color: var(--ui-tcl-red); }
.ui-tcl-group__time { flex: none; color: var(--ui-tcl-muted); font-variant-numeric: tabular-nums; }
.ui-tcl-group__list { display: grid; gap: 8px; padding-top: 8px; }

/* A soft light sweeping over "Using tools…" */
.ui-tcl__shine::after {
  content: attr(data-text);
  content: attr(data-text) / "";
  position: absolute;
  inset: 0;
  white-space: nowrap;
  color: transparent;
  background: linear-gradient(90deg, transparent 38%, var(--ui-tcl-shine) 50%, transparent 62%) 100% 0 / 300% 100% no-repeat;
  -webkit-background-clip: text;
  background-clip: text;
  animation: ui-tcl-sweep 1.8s linear infinite;
  pointer-events: none;
}

@keyframes ui-tcl-in {
  from { opacity: 0; transform: translateY(3px); filter: blur(2px); }
  to { opacity: 1; transform: none; filter: none; }
}
@keyframes ui-tcl-pop {
  from { opacity: 0; transform: scale(0.6); }
  to { opacity: 1; transform: none; }
}
@keyframes ui-tcl-spin { to { transform: rotate(360deg); } }
@keyframes ui-tcl-draw { to { stroke-dashoffset: 0; } }
@keyframes ui-tcl-sweep {
  from { background-position: 100% 0; }
  to { background-position: 0% 0; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-tcl *,
  .ui-tcl-group *,
  .ui-tcl *::after,
  .ui-tcl-group *::after {
    animation-duration: 1ms !important;
    animation-delay: 0ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 1ms !important;
  }
  .ui-tcl__shine::after { display: none; }
  .ui-tcl__ok path { stroke-dashoffset: 0; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tcl,
:where(.dark, [data-theme="dark"]) .ui-tcl-group {
  --ui-tcl-ink: var(--aui-ink, #ededed);
  --ui-tcl-text: var(--aui-muted, #a1a1a1);
  --ui-tcl-muted: var(--aui-muted, #7c7c7c);
  --ui-tcl-bg: var(--aui-surface, #161618);
  --ui-tcl-line: var(--aui-border, rgba(255, 255, 255, 0.1));
  --ui-tcl-hover: var(--aui-subtle, rgba(255, 255, 255, 0.035));
  --ui-tcl-tile: #1d1d20;
  --ui-tcl-code: #1d1d20;
  --ui-tcl-ring: #161618;
  --ui-tcl-red: var(--aui-danger, #ff8a7a);
  --ui-tcl-red-bg: color-mix(in srgb, var(--aui-red, #ff6b5f) 8%, transparent);
  --ui-tcl-red-line: color-mix(in srgb, var(--aui-red, #ff6b5f) 20%, transparent);
  --ui-tcl-key: #ededed;
  --ui-tcl-str: var(--aui-teal, #4fc3b4);
  --ui-tcl-num: var(--aui-orange, #f2a15c);
  --ui-tcl-lit: #cfaef5;
  --ui-tcl-shine: rgba(255, 255, 255, 0.95);
  --ui-tcl-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
:where(.dark, [data-theme="dark"]) .ui-tcl { box-shadow: var(--aui-shadow-card, inset 0 0 0 1px var(--ui-tcl-line)); }
`;te("j",Object.freeze(Object.defineProperty({__proto__:null,ToolCallCard:yi,ToolCallGroup:ji},Symbol.toStringTag,{value:"Module"})));const $i=300,Ii=120,ne={current:null,warmUntil:0};function Li({content:t,shortcut:i,children:l,side:r="top",align:o="center",offset:C=6,delay:h=500,disabled:j,open:_,onOpenChange:y,className:b}){const w=a.useId(),N=`${w}-tip`,m=`${w}-keys`,z=a.useRef(null),O=a.useRef(null),S=a.useRef(0),H=a.useRef(!1),[K,E]=a.useState(!1),[W,U]=a.useState(!1),[D,g]=a.useState(!1),T=t==null||typeof t=="boolean"||t==="",A=!j&&!T&&(_??K),P=a.useRef(()=>{});P.current=n=>{window.clearTimeout(S.current),_===void 0&&E(n),n!==A&&y?.(n)};const q=a.useRef({close:()=>P.current(!1)}),B=n=>{window.clearTimeout(S.current);const p=z.current;if(j||T||H.current||!p||p.getAttribute("aria-expanded")==="true")return;const I=ne.current&&ne.current!==q.current||Date.now()<ne.warmUntil;n||I?(U(!!I),P.current(!0)):S.current=window.setTimeout(()=>{U(!1),P.current(!0)},Math.max(0,h))},F=(n=!1)=>{window.clearTimeout(S.current),n?S.current=window.setTimeout(()=>P.current(!1),Ii):P.current(!1)};if(a.useEffect(()=>{if(!A)return;const n=q.current;ne.current&&ne.current!==n&&ne.current.close(),ne.current=n;const p=z.current,I=(p?.getAttribute("aria-label")||p?.textContent||"").trim();return g(typeof t=="string"&&t.trim()===I),()=>{ne.current===n&&(ne.current=null,ne.warmUntil=Date.now()+$i)}},[A]),a.useEffect(()=>()=>window.clearTimeout(S.current),[]),a.useLayoutEffect(()=>{const n=O.current;if(!A||!n)return;Ei(n);const p=()=>{const u=z.current;u&&Di(n,u,r,o,C)};p(),window.addEventListener("resize",p),window.addEventListener("scroll",p,!0);const I=typeof ResizeObserver>"u"?null:new ResizeObserver(p);return I?.observe(n),()=>{window.removeEventListener("resize",p),window.removeEventListener("scroll",p,!0),I?.disconnect(),Ai(n)}},[A,r,o,C]),a.useEffect(()=>{if(!A)return;const n=p=>{p.key!=="Escape"||p.defaultPrevented||(p.preventDefault(),p.stopPropagation(),H.current=!0,P.current(!1))};return window.addEventListener("keydown",n,!0),()=>window.removeEventListener("keydown",n,!0)},[A]),!a.isValidElement(l))return e.jsx(e.Fragment,{children:l});const Q=l.props,Z=(n,p)=>Q[n]?.(p),s=(n,p)=>I=>{Z(n,I),I.defaultPrevented||p(I)},f=[Q["aria-describedby"],A&&(D?i?m:null:N)].filter(Boolean).join(" ")||void 0,v=a.cloneElement(l,{ref:n=>{z.current=n;const p=Q.ref;typeof p=="function"?p(n):p&&(p.current=n)},"aria-describedby":f,onPointerEnter:s("onPointerEnter",n=>{n.pointerType!=="touch"&&B(!1)}),onPointerLeave:s("onPointerLeave",n=>{H.current=!1,n.pointerType!=="touch"&&F(!0)}),onPointerDown:s("onPointerDown",()=>{H.current=!0,F()}),onClick:s("onClick",()=>{H.current=!0,F()}),onFocus:s("onFocus",n=>{let p=!0;try{p=n.currentTarget.matches(":focus-visible")}catch{}p&&B(!0)}),onBlur:s("onBlur",()=>{H.current=!1,F()})});return e.jsxs(e.Fragment,{children:[v,A&&e.jsxs("span",{ref:O,id:N,role:"tooltip",className:["ui-tipc",b].filter(Boolean).join(" "),popover:"manual","data-side":r,"data-instant":W||void 0,onPointerEnter:()=>window.clearTimeout(S.current),onPointerLeave:()=>F(!0),children:[e.jsx("style",{href:"ui-tooltip-clean",precedence:"default",children:Ri}),e.jsx("span",{className:"ui-tipc__text",dir:"auto",children:t}),i&&e.jsx("kbd",{className:"ui-tipc__keys",id:m,children:i})]})]})}function Ei(t){"showPopover"in t&&!t.matches(":popover-open")&&t.showPopover()}function Ai(t){"hidePopover"in t&&t.isConnected&&t.matches(":popover-open")&&t.hidePopover()}function Di(t,i,l,r,o){const h=i.getBoundingClientRect(),j=document.documentElement.clientWidth||window.innerWidth,_=window.innerHeight,y=t.offsetWidth,b=t.offsetHeight,w={bottom:_-h.bottom-o-8,top:h.top-o-8,right:j-h.right-o-8,left:h.left-o-8},N={top:"bottom",bottom:"top",left:"right",right:"left"};let m=l;w[m]<(m==="top"||m==="bottom"?b:y)&&w[N[m]]>w[m]&&(m=N[m]),(m==="left"||m==="right")&&w[m]<y&&(m=w.top>=b||w.top>=w.bottom?"top":"bottom");const z=getComputedStyle(i).direction==="rtl",O=(m==="top"||m==="bottom")&&z&&r!=="center"?r==="start"?"end":"start":r;let S,H;m==="top"||m==="bottom"?(S=m==="bottom"?h.bottom+o:h.top-o-b,H=O==="start"?h.left:O==="end"?h.right-y:h.left+h.width/2-y/2,H=Math.min(Math.max(8,H),j-8-y)):(H=m==="right"?h.right+o:h.left-o-y,S=O==="start"?h.top:O==="end"?h.bottom-b:h.top+h.height/2-b/2,S=Math.min(Math.max(8,S),Math.max(8,_-8-b))),t.style.top=`${Math.round(S)}px`,t.style.left=`${Math.round(H)}px`,t.dataset.side=m}const Ri=`
/* Colors and motion as variables – override them on .ui-tipc (see Theming in the docs) */
.ui-tipc {
  --ui-tipc-bg: rgba(24, 24, 27, 0.92);
  --ui-tipc-ink: #fcfcfc;
  --ui-tipc-muted: rgba(255, 255, 255, 0.6);
  --ui-tipc-shadow: 0 4px 12px -4px rgba(0, 0, 0, 0.24);
  --ui-tipc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

  /* A small dark label in the top layer – it fits its text and wraps at 240px */
  position: fixed;
  inset: auto;
  z-index: 1001;
  display: flex;
  align-items: baseline;
  gap: 6px;
  box-sizing: border-box;
  width: max-content;
  max-width: min(240px, calc(100vw - 16px));
  margin: 0;
  padding: 4px 8px;
  border: 0;
  border-radius: var(--aui-radius, 6px);
  background: var(--ui-tipc-bg);
  -webkit-backdrop-filter: blur(8px);
  backdrop-filter: blur(8px);
  box-shadow: var(--ui-tipc-shadow);
  color: var(--ui-tipc-ink);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 12px;
  line-height: 16px;
  font-weight: 500;
  text-align: start;
  white-space: normal;
  overflow: visible;
  -webkit-font-smoothing: antialiased;
  animation: ui-tipc-in 140ms var(--ui-tipc-ease) both;
}
.ui-tipc::backdrop { display: none; }
.ui-tipc__text { min-width: 0; overflow-wrap: anywhere; }
/* The shortcut: quieter, never broken across lines */
.ui-tipc__keys {
  flex: none;
  margin: 0;
  font: inherit;
  font-feature-settings: "tnum";
  letter-spacing: 0.02em;
  color: var(--ui-tipc-muted);
  white-space: nowrap;
}

/* It drifts in 2px from the trigger's side; a neighbour in the skip-delay window shows at once */
.ui-tipc[data-side="bottom"] { animation-name: ui-tipc-in-down; }
.ui-tipc[data-side="left"] { animation-name: ui-tipc-in-left; }
.ui-tipc[data-side="right"] { animation-name: ui-tipc-in-right; }
.ui-tipc[data-instant] { animation: none; }
@keyframes ui-tipc-in { from { opacity: 0; transform: translateY(2px); } }
@keyframes ui-tipc-in-down { from { opacity: 0; transform: translateY(-2px); } }
@keyframes ui-tipc-in-left { from { opacity: 0; transform: translateX(2px); } }
@keyframes ui-tipc-in-right { from { opacity: 0; transform: translateX(-2px); } }

/* Touch screens (a tablet with a mouse or pen): a little larger type */
@media (pointer: coarse) {
  .ui-tipc { padding: 5px 9px; font-size: 13px; line-height: 18px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-tipc { animation: none; }
}

/* Dark mode: a light label – follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tipc {
  --ui-tipc-bg: rgba(250, 250, 250, 0.94);
  --ui-tipc-ink: #111113;
  --ui-tipc-muted: rgba(0, 0, 0, 0.5);
  --ui-tipc-shadow: 0 4px 12px -4px rgba(0, 0, 0, 0.6);
  color-scheme: dark;
}
`;te("k",Object.freeze(Object.defineProperty({__proto__:null,Tooltip:Li},Symbol.toStringTag,{value:"Module"})));const Oi=300,Pi=120,oe={current:null,warmUntil:0};function Bi({content:t,shortcut:i,children:l,side:r="top",align:o="center",offset:C=6,delay:h=500,disabled:j,open:_,onOpenChange:y,className:b}){const w=a.useId(),N=`${w}-tip`,m=`${w}-keys`,z=a.useRef(null),O=a.useRef(null),S=a.useRef(0),H=a.useRef(!1),[K,E]=a.useState(!1),[W,U]=a.useState(!1),[D,g]=a.useState(!1),T=t==null||typeof t=="boolean"||t==="",A=!j&&!T&&(_??K),P=a.useRef(()=>{});P.current=n=>{window.clearTimeout(S.current),_===void 0&&E(n),n!==A&&y?.(n)};const q=a.useRef({close:()=>P.current(!1)}),B=n=>{window.clearTimeout(S.current);const p=z.current;if(j||T||H.current||!p||p.getAttribute("aria-expanded")==="true")return;const I=oe.current&&oe.current!==q.current||Date.now()<oe.warmUntil;n||I?(U(!!I),P.current(!0)):S.current=window.setTimeout(()=>{U(!1),P.current(!0)},Math.max(0,h))},F=(n=!1)=>{window.clearTimeout(S.current),n?S.current=window.setTimeout(()=>P.current(!1),Pi):P.current(!1)};if(a.useEffect(()=>{if(!A)return;const n=q.current;oe.current&&oe.current!==n&&oe.current.close(),oe.current=n;const p=z.current,I=(p?.getAttribute("aria-label")||p?.textContent||"").trim();return g(typeof t=="string"&&t.trim()===I),()=>{oe.current===n&&(oe.current=null,oe.warmUntil=Date.now()+Oi)}},[A]),a.useEffect(()=>()=>window.clearTimeout(S.current),[]),a.useLayoutEffect(()=>{const n=O.current;if(!A||!n)return;Fi(n);const p=()=>{const u=z.current;u&&Wi(n,u,r,o,C)};p(),window.addEventListener("resize",p),window.addEventListener("scroll",p,!0);const I=typeof ResizeObserver>"u"?null:new ResizeObserver(p);return I?.observe(n),()=>{window.removeEventListener("resize",p),window.removeEventListener("scroll",p,!0),I?.disconnect(),Ui(n)}},[A,r,o,C]),a.useEffect(()=>{if(!A)return;const n=p=>{p.key!=="Escape"||p.defaultPrevented||(p.preventDefault(),p.stopPropagation(),H.current=!0,P.current(!1))};return window.addEventListener("keydown",n,!0),()=>window.removeEventListener("keydown",n,!0)},[A]),!a.isValidElement(l))return e.jsx(e.Fragment,{children:l});const Q=l.props,Z=(n,p)=>Q[n]?.(p),s=(n,p)=>I=>{Z(n,I),I.defaultPrevented||p(I)},f=[Q["aria-describedby"],A&&(D?i?m:null:N)].filter(Boolean).join(" ")||void 0,v=a.cloneElement(l,{ref:n=>{z.current=n;const p=Q.ref;typeof p=="function"?p(n):p&&(p.current=n)},"aria-describedby":f,onPointerEnter:s("onPointerEnter",n=>{n.pointerType!=="touch"&&B(!1)}),onPointerLeave:s("onPointerLeave",n=>{H.current=!1,n.pointerType!=="touch"&&F(!0)}),onPointerDown:s("onPointerDown",()=>{H.current=!0,F()}),onClick:s("onClick",()=>{H.current=!0,F()}),onFocus:s("onFocus",n=>{let p=!0;try{p=n.currentTarget.matches(":focus-visible")}catch{}p&&B(!0)}),onBlur:s("onBlur",()=>{H.current=!1,F()})});return e.jsxs(e.Fragment,{children:[v,A&&e.jsxs("span",{ref:O,id:N,role:"tooltip",className:["ui-tip",b].filter(Boolean).join(" "),popover:"manual","data-side":r,"data-instant":W||void 0,onPointerEnter:()=>window.clearTimeout(S.current),onPointerLeave:()=>F(!0),children:[e.jsx("style",{href:"ui-tooltip",precedence:"default",children:Hi}),e.jsx("span",{className:"ui-tip__text",dir:"auto",children:t}),i&&e.jsx("kbd",{className:"ui-tip__keys",id:m,children:i})]})]})}function Fi(t){"showPopover"in t&&!t.matches(":popover-open")&&t.showPopover()}function Ui(t){"hidePopover"in t&&t.isConnected&&t.matches(":popover-open")&&t.hidePopover()}function Wi(t,i,l,r,o){const h=i.getBoundingClientRect(),j=document.documentElement.clientWidth||window.innerWidth,_=window.innerHeight,y=t.offsetWidth,b=t.offsetHeight,w={bottom:_-h.bottom-o-8,top:h.top-o-8,right:j-h.right-o-8,left:h.left-o-8},N={top:"bottom",bottom:"top",left:"right",right:"left"};let m=l;w[m]<(m==="top"||m==="bottom"?b:y)&&w[N[m]]>w[m]&&(m=N[m]),(m==="left"||m==="right")&&w[m]<y&&(m=w.top>=b||w.top>=w.bottom?"top":"bottom");const z=getComputedStyle(i).direction==="rtl",O=(m==="top"||m==="bottom")&&z&&r!=="center"?r==="start"?"end":"start":r;let S,H;m==="top"||m==="bottom"?(S=m==="bottom"?h.bottom+o:h.top-o-b,H=O==="start"?h.left:O==="end"?h.right-y:h.left+h.width/2-y/2,H=Math.min(Math.max(8,H),j-8-y)):(H=m==="right"?h.right+o:h.left-o-y,S=O==="start"?h.top:O==="end"?h.bottom-b:h.top+h.height/2-b/2,S=Math.min(Math.max(8,S),Math.max(8,_-8-b))),t.style.top=`${Math.round(S)}px`,t.style.left=`${Math.round(H)}px`,t.dataset.side=m}const Hi=`
/* Colors and motion as variables – override them on .ui-tip (see Theming in the docs) */
.ui-tip {
  --ui-tip-bg: #171717;
  --ui-tip-ink: #ffffff;
  --ui-tip-muted: rgba(255, 255, 255, 0.72);
  --ui-tip-key: rgba(255, 255, 255, 0.14);
  --ui-tip-shadow: 0 8px 20px -8px rgba(0, 0, 0, 0.32), 0 2px 6px -2px rgba(0, 0, 0, 0.12);
  --ui-tip-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

  /* A small dark label in the top layer – it fits its text and wraps at 240px */
  position: fixed;
  inset: auto;
  z-index: 1001;
  display: flex;
  align-items: center;
  gap: 8px;
  box-sizing: border-box;
  width: max-content;
  max-width: min(240px, calc(100vw - 16px));
  margin: 0;
  padding: 5px 9px;
  border: 0;
  border-radius: var(--aui-radius-sm, 8px);
  background: var(--ui-tip-bg);
  box-shadow: var(--ui-tip-shadow);
  color: var(--ui-tip-ink);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 12.5px;
  line-height: 18px;
  font-weight: 500;
  letter-spacing: -0.005em;
  text-align: start;
  white-space: normal;
  overflow: visible;
  -webkit-font-smoothing: antialiased;
  animation: ui-tip-in 160ms var(--ui-tip-ease) both;
}
.ui-tip::backdrop { display: none; }
.ui-tip__text { min-width: 0; overflow-wrap: anywhere; }
/* The shortcut: a small key chip, never broken across lines */
.ui-tip__keys {
  flex: none;
  align-self: center;
  margin: 0 -3px 0 0;
  padding: 0 5px;
  border-radius: 4px;
  background: var(--ui-tip-key);
  font: inherit;
  font-size: 11px;
  line-height: 16px;
  font-feature-settings: "tnum";
  letter-spacing: 0.02em;
  color: var(--ui-tip-muted);
  white-space: nowrap;
}

/* It drifts in 3px from the trigger's side; a neighbour in the skip-delay window shows at once */
.ui-tip[data-side="bottom"] { animation-name: ui-tip-in-down; }
.ui-tip[data-side="left"] { animation-name: ui-tip-in-left; }
.ui-tip[data-side="right"] { animation-name: ui-tip-in-right; }
.ui-tip[data-instant] { animation: none; }
@keyframes ui-tip-in { from { opacity: 0; transform: translateY(3px); } }
@keyframes ui-tip-in-down { from { opacity: 0; transform: translateY(-3px); } }
@keyframes ui-tip-in-left { from { opacity: 0; transform: translateX(3px); } }
@keyframes ui-tip-in-right { from { opacity: 0; transform: translateX(-3px); } }

/* Touch screens (a tablet with a mouse or pen): a little larger type */
@media (pointer: coarse) {
  .ui-tip { padding: 6px 10px; font-size: 13.5px; line-height: 20px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-tip { animation: none; }
}

/* Dark mode: a light label – follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tip {
  --ui-tip-bg: #fafafa;
  --ui-tip-ink: #171717;
  --ui-tip-muted: rgba(0, 0, 0, 0.6);
  --ui-tip-key: rgba(0, 0, 0, 0.07);
  --ui-tip-shadow: 0 8px 20px -8px rgba(0, 0, 0, 0.7), 0 0 0 1px rgba(255, 255, 255, 0.06);
  color-scheme: dark;
}
`;te("m",Object.freeze(Object.defineProperty({__proto__:null,Tooltip:Bi},Symbol.toStringTag,{value:"Module"})));function qi({items:t,expanded:i,defaultExpanded:l,onExpandedChange:r,selected:o,defaultSelected:C=null,onSelect:h,guides:j=!0,emptyText:_="Empty","aria-label":y,"aria-labelledby":b,className:w}){const N=a.useId(),m=a.useRef(null),z=a.useRef(new Map),{roots:O,byId:S}=a.useMemo(()=>Vi(t),[t]),[H,K]=a.useState(()=>Array.isArray(l)?l:[]),E=i!==void 0?Array.isArray(i)?i:[]:H,W=a.useMemo(()=>new Set(E.map(String)),[E]),[U,D]=a.useState(C),g=o!==void 0?o:U,[T,A]=a.useState(null),P=a.useRef(new Set),q=a.useMemo(()=>{const u=[],d=x=>{for(const L of x)u.push(L),L.kids&&W.has(L.id)&&d(L.kids)};return d(O),u},[O,W]),B=q.filter(u=>!u.node.disabled),F=(u,d)=>{if(W.has(u)===d)return;const x=d?[...E,u]:E.filter(L=>String(L)!==u);i===void 0&&K(x),r?.(x)},Q=u=>{const d=u.filter(L=>!W.has(L));if(!d.length)return;const x=[...E,...d];i===void 0&&K(x),r?.(x)},Z=u=>{u.node.disabled||(o===void 0&&D(u.id),h?.(u.id,u.node))},s=u=>{u&&z.current.get(u)?.focus()},f=(B.find(u=>u.id===T)??B.find(u=>u.id===g)??B[0])?.id;a.useEffect(()=>{const u=document.activeElement;if(!u||!m.current?.contains(u)||u.getAttribute("role")!=="treeitem")return;let d=u.dataset.id;const x=new Set(q.map(L=>L.id));if(!(d&&x.has(d))){for(;d&&!x.has(d);)d=S.get(d)?.parent;d&&s(d)}},[q,S]);const v=a.useRef({text:"",at:0}),n=(u,d)=>{const x=Date.now(),L=v.current;L.text=x-L.at>700?u:L.text+u,L.at=x;const V=L.text.toLocaleLowerCase(),X=[...V].every(k=>k===V[0]),R=X?V[0]:V,G=X?d+1:d;for(let k=0;k<B.length;k++){const $=B[(G+k+B.length)%B.length];if(String($.node.label??"").trimStart().toLocaleLowerCase().startsWith(R))return s($.id)}},p=u=>{const d=u.target;if(d.getAttribute("role")!=="treeitem"||u.ctrlKey||u.metaKey||u.altKey)return;const x=S.get(d.dataset.id??"");if(!x)return;const L=B.indexOf(x),V=m.current?getComputedStyle(m.current).direction==="rtl":!1,X=V?"ArrowLeft":"ArrowRight",R=V?"ArrowRight":"ArrowLeft",G=x.kids!==null&&W.has(x.id);let k=!0;switch(u.key){case"ArrowDown":s(B[L+1]?.id);break;case"ArrowUp":s(L>0?B[L-1].id:void 0);break;case"Home":s(B[0]?.id);break;case"End":s(B[B.length-1]?.id);break;case X:x.kids&&!x.node.disabled&&(G?s(x.kids.find($=>!$.node.disabled)?.id):F(x.id,!0));break;case R:G?F(x.id,!1):s(x.parent??void 0);break;case"Enter":Z(x),x.kids&&!x.node.disabled&&F(x.id,!G);break;case" ":Z(x);break;case"*":{const $=x.parent?S.get(x.parent)?.kids??[]:O;Q($.filter(J=>J.kids&&!J.node.disabled).map(J=>J.id));break}default:u.key.length===1&&/\S/.test(u.key)?n(u.key,L):k=!1}k&&u.preventDefault()},I=u=>u.map(d=>{const x=d.kids!==null,L=x&&W.has(d.id);L&&P.current.add(d.id);const V=!!d.node.disabled,X=`${N}-l${d.n}`,R=`${N}-m${d.n}`,G=L&&d.node.openIcon!=null?d.node.openIcon:d.node.icon;return e.jsxs("li",{ref:k=>{k?z.current.set(d.id,k):z.current.delete(d.id)},role:"treeitem",className:"ui-tvc__item","data-id":d.id,"aria-level":d.depth+1,"aria-posinset":d.pos,"aria-setsize":d.size,"aria-expanded":x?L:void 0,"aria-selected":d.id===g,"aria-disabled":V||void 0,"aria-labelledby":X,"aria-describedby":d.node.meta!=null?R:void 0,tabIndex:d.id===f?0:-1,onFocus:k=>{k.target===k.currentTarget&&A(d.id)},children:[e.jsxs("div",{className:"ui-tvc__row",style:{"--ui-tvc-d":d.depth},onMouseDown:V?k=>k.preventDefault():void 0,onClick:()=>{V||(Z(d),x&&F(d.id,!L))},children:[e.jsx("span",{className:"ui-tvc__chev","aria-hidden":"true",onClick:x?k=>{k.stopPropagation(),V||F(d.id,!L)}:void 0,children:x&&e.jsx(Ki,{})}),G!=null&&e.jsx("span",{className:"ui-tvc__icon","aria-hidden":"true",children:G}),e.jsx("span",{className:"ui-tvc__label",id:X,dir:"auto",title:d.node.label,children:d.node.label}),d.node.meta!=null&&e.jsx("span",{className:"ui-tvc__meta",id:R,dir:"auto",children:d.node.meta})]}),x&&e.jsx("div",{className:"ui-tvc__fold","data-open":L||void 0,children:e.jsx("ul",{role:"group",className:"ui-tvc__group",style:{"--ui-tvc-d":d.depth+1},children:(L||P.current.has(d.id))&&(d.kids.length?I(d.kids):e.jsx("li",{role:"none",className:"ui-tvc__empty",style:{"--ui-tvc-d":d.depth+1},children:_}))})})]},d.id)});return e.jsxs("ul",{ref:m,role:"tree","aria-label":y,"aria-labelledby":b,className:["ui-tvc",w].filter(Boolean).join(" "),"data-guides":j||void 0,onKeyDown:p,children:[e.jsx("style",{href:"ui-tree-view-clean",precedence:"default",children:Xi}),I(O)]})}function Vi(t){const i=new Map;let l=0;const r=(o,C,h)=>{const j=[];for(const _ of Array.isArray(o)?o:[]){if(!_||_.id==null)continue;const y=String(_.id);if(i.has(y))continue;const b={node:_,id:y,n:l++,depth:C,parent:h,pos:0,size:0,kids:null};i.set(y,b),j.push(b)}return j.forEach((_,y)=>{_.pos=y+1,_.size=j.length,_.kids=Array.isArray(_.node.children)?r(_.node.children,C+1,_.id):null}),j};return{roots:r(t,0,null),byId:i}}const Ki=()=>e.jsx("svg",{width:"12",height:"12",viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:e.jsx("path",{d:"M9 6c0 0 6 4.42 6 6s-6 6-6 6",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})}),Xi=`
/* Colors and motion as variables – override them on .ui-tvc (see Theming in the docs) */
.ui-tvc {
  --ui-tvc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-tvc-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-tvc-meta: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-tvc-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.27));
  --ui-tvc-wash: rgba(0, 0, 0, 0.03);
  --ui-tvc-fill: rgba(0, 0, 0, 0.06);
  --ui-tvc-guide: rgba(0, 0, 0, 0.07);
  --ui-tvc-guide-on: rgba(0, 0, 0, 0.2);
  --ui-tvc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-tvc-ease: var(--aui-ease, cubic-bezier(0.25, 0.9, 0.3, 1));
  /* Sizes: 28px rows, 16px per level */
  --ui-tvc-h: 28px;
  --ui-tvc-pad: 6px;
  --ui-tvc-indent: 16px;
  --ui-tvc-chev: 16px;
  --ui-tvc-r: var(--aui-radius, 6px);

  display: block;
  box-sizing: border-box;
  min-width: 0;
  margin: 0;
  padding: 0;
  list-style: none;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  font-weight: 400;
  line-height: 20px;
  color: var(--ui-tvc-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-tvc *, .ui-tvc *::before, .ui-tvc *::after { box-sizing: border-box; }
.ui-tvc__group { position: relative; min-height: 0; margin: 0; padding: 0; list-style: none; overflow: hidden; }
.ui-tvc__item { display: block; margin: 0; padding: 0; }

/* A row: chevron, glyph, name, meta – one fixed height; deeper levels indent (at most to 45% of the width) */
.ui-tvc__row {
  display: flex;
  align-items: center;
  gap: 4px;
  height: var(--ui-tvc-h);
  padding-inline: calc(var(--ui-tvc-pad) + min(var(--ui-tvc-d, 0) * var(--ui-tvc-indent), 45%)) var(--ui-tvc-pad);
  overflow: hidden;
  border-radius: var(--ui-tvc-r);
  cursor: pointer;
  -webkit-user-select: none;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 90ms ease;
}
.ui-tvc__item[aria-selected="true"] > .ui-tvc__row { background: var(--ui-tvc-fill); }
@media (hover: hover) {
  .ui-tvc__item:not([aria-selected="true"]):not([aria-disabled="true"]) > .ui-tvc__row:hover { background: var(--ui-tvc-wash); }
  .ui-tvc__row:hover .ui-tvc__chev { color: var(--ui-tvc-meta); }
}
.ui-tvc__item[aria-disabled="true"] > .ui-tvc__row { opacity: 0.4; cursor: not-allowed; }

/* The ring sits on the row, inside it – never around the open branch below */
.ui-tvc__item:focus { outline: none; }
.ui-tvc__item:focus-visible > .ui-tvc__row { outline: 2px solid var(--ui-tvc-focus); outline-offset: -2px; }

.ui-tvc__chev {
  display: grid;
  flex: none;
  place-items: center;
  width: var(--ui-tvc-chev);
  height: var(--ui-tvc-chev);
  color: var(--ui-tvc-faint);
  transition: transform 200ms var(--ui-tvc-ease), color 90ms ease;
}
.ui-tvc__chev svg { display: block; }
.ui-tvc__chev:dir(rtl) svg { transform: scaleX(-1); }
.ui-tvc__item[aria-expanded="true"] > .ui-tvc__row > .ui-tvc__chev { transform: rotate(90deg); }
.ui-tvc__item[aria-expanded="true"] > .ui-tvc__row > .ui-tvc__chev:dir(rtl) { transform: rotate(-90deg); }

.ui-tvc__icon { display: grid; flex: none; place-items: center; width: 16px; height: 16px; margin-inline-end: 4px; overflow: hidden; color: var(--ui-tvc-icon); }
.ui-tvc__icon svg, .ui-tvc__icon img { display: block; width: 100%; height: 100%; object-fit: contain; }
.ui-tvc__item[aria-selected="true"] > .ui-tvc__row .ui-tvc__icon { color: var(--ui-tvc-ink); }

/* Long names end in … – the full name on hover */
.ui-tvc__label { flex: 1 1 auto; min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.ui-tvc__meta {
  flex: none;
  max-width: 45%;
  margin-inline-start: 8px;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  font-size: 12px;
  line-height: 16px;
  color: var(--ui-tvc-meta);
  font-variant-numeric: tabular-nums;
}

/* A branch grows and shrinks in height; closed, its rows are hidden from the keyboard and screen readers too */
.ui-tvc__fold {
  display: grid;
  grid-template-rows: 0fr;
  visibility: hidden;
  transition: grid-template-rows 220ms var(--ui-tvc-ease), visibility 0s linear 220ms;
}
.ui-tvc__fold[data-open] { grid-template-rows: 1fr; visibility: visible; transition: grid-template-rows 220ms var(--ui-tvc-ease), visibility 0s; }

/* Guides: a thin line under each open branch's chevron – darker where the selected row is */
.ui-tvc[data-guides] .ui-tvc__group::before {
  content: "";
  position: absolute;
  top: 2px;
  bottom: 2px;
  inset-inline-start: calc(var(--ui-tvc-pad) + min((var(--ui-tvc-d) - 1) * var(--ui-tvc-indent), 45%) + var(--ui-tvc-chev) / 2 - 0.5px);
  width: 1px;
  background: var(--ui-tvc-guide);
  pointer-events: none;
  transition: background-color 160ms ease;
}
.ui-tvc[data-guides] .ui-tvc__group:has(> .ui-tvc__item[aria-selected="true"])::before { background: var(--ui-tvc-guide-on); }

.ui-tvc__empty {
  display: flex;
  align-items: center;
  height: var(--ui-tvc-h);
  padding-inline: calc(var(--ui-tvc-pad) + min(var(--ui-tvc-d, 0) * var(--ui-tvc-indent), 45%) + var(--ui-tvc-chev) + 4px) var(--ui-tvc-pad);
  font-size: 12px;
  color: var(--ui-tvc-faint);
  white-space: nowrap;
}

/* Touch screens: rows at least 36px tall */
@media (pointer: coarse) {
  .ui-tvc { --ui-tvc-h: 36px; --ui-tvc-indent: 18px; }
}
@media (prefers-reduced-motion: reduce) {
  .ui-tvc__row, .ui-tvc__chev, .ui-tvc__fold, .ui-tvc__fold[data-open], .ui-tvc[data-guides] .ui-tvc__group::before { transition: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tvc {
  --ui-tvc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-tvc-icon: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-tvc-meta: var(--aui-muted, rgba(255, 255, 255, 0.45));
  --ui-tvc-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.28));
  --ui-tvc-wash: rgba(255, 255, 255, 0.04);
  --ui-tvc-fill: rgba(255, 255, 255, 0.08);
  --ui-tvc-guide: rgba(255, 255, 255, 0.08);
  --ui-tvc-guide-on: rgba(255, 255, 255, 0.24);
  --ui-tvc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;te("n",Object.freeze(Object.defineProperty({__proto__:null,TreeView:qi},Symbol.toStringTag,{value:"Module"})));function Gi({items:t,expanded:i,defaultExpanded:l,onExpandedChange:r,selected:o,defaultSelected:C=null,onSelect:h,guides:j=!0,emptyText:_="Empty","aria-label":y,"aria-labelledby":b,className:w}){const N=a.useId(),m=a.useRef(null),z=a.useRef(new Map),{roots:O,byId:S}=a.useMemo(()=>Yi(t),[t]),[H,K]=a.useState(()=>Array.isArray(l)?l:[]),E=i!==void 0?Array.isArray(i)?i:[]:H,W=a.useMemo(()=>new Set(E.map(String)),[E]),[U,D]=a.useState(C),g=o!==void 0?o:U,[T,A]=a.useState(null),P=a.useRef(new Set),q=a.useMemo(()=>{const u=[],d=x=>{for(const L of x)u.push(L),L.kids&&W.has(L.id)&&d(L.kids)};return d(O),u},[O,W]),B=q.filter(u=>!u.node.disabled),F=(u,d)=>{if(W.has(u)===d)return;const x=d?[...E,u]:E.filter(L=>String(L)!==u);i===void 0&&K(x),r?.(x)},Q=u=>{const d=u.filter(L=>!W.has(L));if(!d.length)return;const x=[...E,...d];i===void 0&&K(x),r?.(x)},Z=u=>{u.node.disabled||(o===void 0&&D(u.id),h?.(u.id,u.node))},s=u=>{u&&z.current.get(u)?.focus()},f=(B.find(u=>u.id===T)??B.find(u=>u.id===g)??B[0])?.id;a.useEffect(()=>{const u=document.activeElement;if(!u||!m.current?.contains(u)||u.getAttribute("role")!=="treeitem")return;let d=u.dataset.id;const x=new Set(q.map(L=>L.id));if(!(d&&x.has(d))){for(;d&&!x.has(d);)d=S.get(d)?.parent;d&&s(d)}},[q,S]);const v=a.useRef({text:"",at:0}),n=(u,d)=>{const x=Date.now(),L=v.current;L.text=x-L.at>700?u:L.text+u,L.at=x;const V=L.text.toLocaleLowerCase(),X=[...V].every(k=>k===V[0]),R=X?V[0]:V,G=X?d+1:d;for(let k=0;k<B.length;k++){const $=B[(G+k+B.length)%B.length];if(String($.node.label??"").trimStart().toLocaleLowerCase().startsWith(R))return s($.id)}},p=u=>{const d=u.target;if(d.getAttribute("role")!=="treeitem"||u.ctrlKey||u.metaKey||u.altKey)return;const x=S.get(d.dataset.id??"");if(!x)return;const L=B.indexOf(x),V=m.current?getComputedStyle(m.current).direction==="rtl":!1,X=V?"ArrowLeft":"ArrowRight",R=V?"ArrowRight":"ArrowLeft",G=x.kids!==null&&W.has(x.id);let k=!0;switch(u.key){case"ArrowDown":s(B[L+1]?.id);break;case"ArrowUp":s(L>0?B[L-1].id:void 0);break;case"Home":s(B[0]?.id);break;case"End":s(B[B.length-1]?.id);break;case X:x.kids&&!x.node.disabled&&(G?s(x.kids.find($=>!$.node.disabled)?.id):F(x.id,!0));break;case R:G?F(x.id,!1):s(x.parent??void 0);break;case"Enter":Z(x),x.kids&&!x.node.disabled&&F(x.id,!G);break;case" ":Z(x);break;case"*":{const $=x.parent?S.get(x.parent)?.kids??[]:O;Q($.filter(J=>J.kids&&!J.node.disabled).map(J=>J.id));break}default:u.key.length===1&&/\S/.test(u.key)?n(u.key,L):k=!1}k&&u.preventDefault()},I=u=>u.map(d=>{const x=d.kids!==null,L=x&&W.has(d.id);L&&P.current.add(d.id);const V=!!d.node.disabled,X=`${N}-l${d.n}`,R=`${N}-m${d.n}`,G=L&&d.node.openIcon!=null?d.node.openIcon:d.node.icon;return e.jsxs("li",{ref:k=>{k?z.current.set(d.id,k):z.current.delete(d.id)},role:"treeitem",className:"ui-tv__item","data-id":d.id,"aria-level":d.depth+1,"aria-posinset":d.pos,"aria-setsize":d.size,"aria-expanded":x?L:void 0,"aria-selected":d.id===g,"aria-disabled":V||void 0,"aria-labelledby":X,"aria-describedby":d.node.meta!=null?R:void 0,tabIndex:d.id===f?0:-1,onFocus:k=>{k.target===k.currentTarget&&A(d.id)},children:[e.jsxs("div",{className:"ui-tv__row",style:{"--ui-tv-d":d.depth},onMouseDown:V?k=>k.preventDefault():void 0,onClick:()=>{V||(Z(d),x&&F(d.id,!L))},children:[e.jsx("span",{className:"ui-tv__chev","aria-hidden":"true",onClick:x?k=>{k.stopPropagation(),V||F(d.id,!L)}:void 0,children:x&&e.jsx(Zi,{})}),G!=null&&e.jsx("span",{className:"ui-tv__icon","aria-hidden":"true",children:G}),e.jsx("span",{className:"ui-tv__label",id:X,dir:"auto",title:d.node.label,children:d.node.label}),d.node.meta!=null&&e.jsx("span",{className:"ui-tv__meta",id:R,dir:"auto",children:d.node.meta})]}),x&&e.jsx("div",{className:"ui-tv__fold","data-open":L||void 0,children:e.jsx("ul",{role:"group",className:"ui-tv__group",style:{"--ui-tv-d":d.depth+1},children:(L||P.current.has(d.id))&&(d.kids.length?I(d.kids):e.jsx("li",{role:"none",className:"ui-tv__empty",style:{"--ui-tv-d":d.depth+1},children:_}))})})]},d.id)});return e.jsxs("ul",{ref:m,role:"tree","aria-label":y,"aria-labelledby":b,className:["ui-tv",w].filter(Boolean).join(" "),"data-guides":j||void 0,onKeyDown:p,children:[e.jsx("style",{href:"ui-tree-view",precedence:"default",children:Ji}),I(O)]})}function Yi(t){const i=new Map;let l=0;const r=(o,C,h)=>{const j=[];for(const _ of Array.isArray(o)?o:[]){if(!_||_.id==null)continue;const y=String(_.id);if(i.has(y))continue;const b={node:_,id:y,n:l++,depth:C,parent:h,pos:0,size:0,kids:null};i.set(y,b),j.push(b)}return j.forEach((_,y)=>{_.pos=y+1,_.size=j.length,_.kids=Array.isArray(_.node.children)?r(_.node.children,C+1,_.id):null}),j};return{roots:r(t,0,null),byId:i}}const Zi=()=>e.jsx("svg",{width:"12",height:"12",viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:e.jsx("path",{d:"M9 6c0 0 6 4.42 6 6s-6 6-6 6",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})}),Ji=`
/* Colors and motion as variables – override them on .ui-tv (see Theming in the docs) */
.ui-tv {
  --ui-tv-ink: var(--aui-ink, #171717);
  --ui-tv-text: var(--aui-ink, #262626);
  --ui-tv-icon: var(--aui-muted, #8f8f8f);
  --ui-tv-meta: var(--aui-muted, #8f8f8f);
  --ui-tv-faint: var(--aui-placeholder, #a3a3a3);
  --ui-tv-wash: #f4f4f5;
  --ui-tv-fill: #ededed;
  --ui-tv-guide: var(--aui-border, #ececec);
  --ui-tv-guide-on: #c8c8c8;
  --ui-tv-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-tv-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  /* Sizes: 32px rows, 18px per level */
  --ui-tv-h: 32px;
  --ui-tv-pad: 8px;
  --ui-tv-indent: 18px;
  --ui-tv-chev: 16px;
  --ui-tv-r: calc(var(--aui-radius-sm, 5px) + 3px);

  display: block;
  box-sizing: border-box;
  min-width: 0;
  margin: 0;
  padding: 0;
  list-style: none;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13.5px;
  font-weight: 400;
  line-height: 20px;
  color: var(--ui-tv-text);
  -webkit-font-smoothing: antialiased;
}
.ui-tv *, .ui-tv *::before, .ui-tv *::after { box-sizing: border-box; }
.ui-tv__group { position: relative; min-height: 0; margin: 0; padding: 0; list-style: none; overflow: hidden; }
.ui-tv__item { display: block; margin: 0; padding: 0; }

/* A row: chevron, glyph, name, meta – one fixed height; deeper levels indent (at most to 45% of the width) */
.ui-tv__row {
  display: flex;
  align-items: center;
  gap: 5px;
  height: var(--ui-tv-h);
  padding-inline: calc(var(--ui-tv-pad) + min(var(--ui-tv-d, 0) * var(--ui-tv-indent), 45%)) var(--ui-tv-pad);
  overflow: hidden;
  border-radius: var(--ui-tv-r);
  cursor: pointer;
  -webkit-user-select: none;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 90ms ease;
}
.ui-tv__item[aria-selected="true"] > .ui-tv__row { background: var(--ui-tv-fill); color: var(--ui-tv-ink); }
.ui-tv__item[aria-selected="true"] > .ui-tv__row .ui-tv__label { font-weight: 500; }
@media (hover: hover) {
  .ui-tv__item:not([aria-selected="true"]):not([aria-disabled="true"]) > .ui-tv__row:hover { background: var(--ui-tv-wash); }
  .ui-tv__row:hover .ui-tv__chev { color: var(--ui-tv-meta); }
}
.ui-tv__item[aria-disabled="true"] > .ui-tv__row { opacity: 0.4; cursor: not-allowed; }

/* The ring sits on the row, inside it – never around the open branch below */
.ui-tv__item:focus { outline: none; }
.ui-tv__item:focus-visible > .ui-tv__row { outline: 2px solid var(--ui-tv-focus); outline-offset: -2px; }

.ui-tv__chev {
  display: grid;
  flex: none;
  place-items: center;
  width: var(--ui-tv-chev);
  height: var(--ui-tv-chev);
  color: var(--ui-tv-faint);
  transition: transform 200ms var(--ui-tv-ease), color 90ms ease;
}
.ui-tv__chev svg { display: block; width: 14px; height: 14px; }
.ui-tv__chev:dir(rtl) svg { transform: scaleX(-1); }
.ui-tv__item[aria-expanded="true"] > .ui-tv__row > .ui-tv__chev { transform: rotate(90deg); }
.ui-tv__item[aria-expanded="true"] > .ui-tv__row > .ui-tv__chev:dir(rtl) { transform: rotate(-90deg); }

.ui-tv__icon { display: grid; flex: none; place-items: center; width: 16px; height: 16px; margin-inline-end: 4px; overflow: hidden; color: var(--ui-tv-icon); }
.ui-tv__icon svg, .ui-tv__icon img { display: block; width: 100%; height: 100%; object-fit: contain; }
.ui-tv__item[aria-selected="true"] > .ui-tv__row .ui-tv__icon { color: var(--ui-tv-ink); }

/* Long names end in … – the full name on hover */
.ui-tv__label { flex: 1 1 auto; min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.ui-tv__meta {
  flex: none;
  max-width: 45%;
  margin-inline-start: 8px;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  font-size: 12.5px;
  line-height: 16px;
  color: var(--ui-tv-meta);
  font-variant-numeric: tabular-nums;
}

/* A branch grows and shrinks in height; closed, its rows are hidden from the keyboard and screen readers too */
.ui-tv__fold {
  display: grid;
  grid-template-rows: 0fr;
  visibility: hidden;
  transition: grid-template-rows 220ms var(--ui-tv-ease), visibility 0s linear 220ms;
}
.ui-tv__fold[data-open] { grid-template-rows: 1fr; visibility: visible; transition: grid-template-rows 220ms var(--ui-tv-ease), visibility 0s; }

/* Guides: a thin line under each open branch's chevron – darker where the selected row is */
.ui-tv[data-guides] .ui-tv__group::before {
  content: "";
  position: absolute;
  top: 2px;
  bottom: 2px;
  inset-inline-start: calc(var(--ui-tv-pad) + min((var(--ui-tv-d) - 1) * var(--ui-tv-indent), 45%) + var(--ui-tv-chev) / 2 - 0.5px);
  width: 1px;
  background: var(--ui-tv-guide);
  pointer-events: none;
  transition: background-color 160ms ease;
}
.ui-tv[data-guides] .ui-tv__group:has(> .ui-tv__item[aria-selected="true"])::before { background: var(--ui-tv-guide-on); }

.ui-tv__empty {
  display: flex;
  align-items: center;
  height: var(--ui-tv-h);
  padding-inline: calc(var(--ui-tv-pad) + min(var(--ui-tv-d, 0) * var(--ui-tv-indent), 45%) + var(--ui-tv-chev) + 5px) var(--ui-tv-pad);
  font-size: 12.5px;
  color: var(--ui-tv-faint);
  white-space: nowrap;
}

/* Touch screens: rows at least 40px tall */
@media (pointer: coarse) {
  .ui-tv { --ui-tv-h: 40px; --ui-tv-indent: 20px; }
}
@media (prefers-reduced-motion: reduce) {
  .ui-tv__row, .ui-tv__chev, .ui-tv__fold, .ui-tv__fold[data-open], .ui-tv[data-guides] .ui-tv__group::before { transition: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tv {
  --ui-tv-ink: var(--aui-ink, #ededed);
  --ui-tv-text: var(--aui-ink, #e4e4e7);
  --ui-tv-icon: var(--aui-muted, #8b8b92);
  --ui-tv-meta: var(--aui-muted, #8b8b92);
  --ui-tv-faint: var(--aui-placeholder, #5c5c63);
  --ui-tv-wash: rgba(255, 255, 255, 0.05);
  --ui-tv-fill: #26262a;
  --ui-tv-guide: var(--aui-border, #2a2a2e);
  --ui-tv-guide-on: #4a4a50;
  --ui-tv-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;te("o",Object.freeze(Object.defineProperty({__proto__:null,TreeView:Gi},Symbol.toStringTag,{value:"Module"})))})}}));
