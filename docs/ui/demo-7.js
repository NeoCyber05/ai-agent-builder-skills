System.register(["./runtime.js"],(function(t1,Ce){"use strict";var n,e;return{setters:[d1=>{n=d1.r,e=d1.j}],execute:(function(){function d1(t){const a=t.trim();return a?((typeof Intl<"u"&&"Segmenter"in Intl?new Intl.Segmenter(void 0,{granularity:"grapheme"}).segment(a)[Symbol.iterator]().next().value?.segment:Array.from(a)[0])??"?").toLocaleUpperCase():"?"}function W1({logo:t,named:a}){const[h,l]=n.useState(!1),m=t.svg??(t.src&&!h?e.jsx("img",{src:t.src,alt:"",draggable:!1,onError:()=>l(!0)}):null);return!m&&a?null:e.jsx("span",{className:"ui-lmc__mark","aria-hidden":"true",children:m??e.jsx("span",{className:"ui-lmc__tile",children:d1(t.name)})})}const V1=(t,a)=>a>0?(t%a+a)%a:0,X1=(t,a,h)=>Math.min(h,Math.max(a,t));function Y1({logos:t,speed:a=40,direction:h="left",rows:l=1,gap:m=56,pauseOnHover:I=!0,grayscale:g=!0,labels:$="none",label:L="Logos of companies using the product",className:R}){const k=n.useRef(null),N=n.useRef([]),C=n.useRef([]),x=n.useRef([]),E=n.useRef([]),O=n.useRef(!1),M=n.useRef(!1),[T,P]=n.useState([]),[S,D]=n.useState(!1),q=l===2&&t.length>1?[{logos:t.filter((i,o)=>o%2===0),dir:h==="left"?1:-1},{logos:t.filter((i,o)=>o%2===1),dir:h==="left"?-1:1}]:[{logos:t,dir:h==="left"?1:-1}],j=n.useRef({speed:a,pauseOnHover:I,split:q});j.current={speed:a,pauseOnHover:I,split:q},n.useEffect(()=>{const i=window.matchMedia("(prefers-reduced-motion: reduce)"),o=()=>D(i.matches);return o(),i.addEventListener("change",o),()=>i.removeEventListener("change",o)},[]),n.useEffect(()=>{if(S)return;const i=()=>{const c=q.map((r,s)=>{const y=C.current[s],u=x.current[s];if(!y||!u)return 2;const d=y.getBoundingClientRect().width,v=E.current[s]??={x:s*d*.5,v:0,w:d,drag:null,seek:0};return v.w>0&&d>0&&v.w!==d&&(v.x=v.x/v.w*d),v.w=d,d>0?Math.ceil(u.clientWidth/d)+1:2});P(r=>r.length===c.length&&r.every((s,y)=>s===c[y])?r:c)};i();const o=new ResizeObserver(i);for(const c of[...C.current,...x.current])c&&o.observe(c);return()=>o.disconnect()},[S,q.length,t,m,$]),n.useEffect(()=>{const i=k.current;if(S||!i)return;let o=0,c=0,r=!1;const s=u=>{const d=c?Math.min(.05,(u-c)/1e3):0;c=u;const{speed:v,pauseOnHover:b,split:X}=j.current,Y=b&&(O.current||M.current);X.forEach((Q,K)=>{const A=E.current[K],_=N.current[K];if(!(!A||!_||A.w<=0)){if(!A.drag){const z=Y?0:v*Q.dir,Z=Math.abs(A.v-z)>Math.max(120,v*2)?.55:Y?.32:.7;if(A.v+=(z-A.v)*(1-Math.exp(-d/Z)),A.x+=A.v*d,A.seek){const J=A.seek*(1-Math.exp(-d/.12));A.x+=J,A.seek=Math.abs(A.seek-J)<.5?0:A.seek-J}}A.x=V1(A.x,A.w),_.style.transform=`translate3d(${-A.x}px, 0, 0)`}}),o=r?requestAnimationFrame(s):0},y=new IntersectionObserver(([u])=>{r=u.isIntersecting,r&&!o&&(c=0,o=requestAnimationFrame(s))});return y.observe(i),()=>{y.disconnect(),cancelAnimationFrame(o)}},[S]);const B=i=>o=>{const c=E.current[i];!c||o.pointerType==="mouse"&&o.button!==0||(c.drag={id:o.pointerId,lastX:o.clientX,lastT:o.timeStamp,moved:0,captured:!1},c.v=0)},H=i=>o=>{const c=E.current[i],r=c?.drag;if(!c||!r||r.id!==o.pointerId)return;const s=o.clientX-r.lastX,y=Math.max(1,o.timeStamp-r.lastT)/1e3;r.moved+=Math.abs(s),!r.captured&&r.moved>4&&(r.captured=!0,o.currentTarget.setPointerCapture(o.pointerId),o.currentTarget.setAttribute("data-dragging","")),c.x-=s,c.v=c.v*.6+-s/y*.4,r.lastX=o.clientX,r.lastT=o.timeStamp},U=i=>o=>{const c=E.current[i],r=c?.drag;if(!(!c||!r||r.id!==o.pointerId)&&(o.timeStamp-r.lastT>80&&(c.v=0),c.v=X1(c.v,-2400,2400),c.drag=null,o.currentTarget.removeAttribute("data-dragging"),r.captured)){const s=o.currentTarget,y=u=>{u.preventDefault(),u.stopPropagation()};s.addEventListener("click",y,{capture:!0,once:!0}),setTimeout(()=>s.removeEventListener("click",y,{capture:!0}),0)}},W=i=>o=>{const c=E.current[i],r=x.current[i];if(S||!c||!r)return;const s=r.getBoundingClientRect(),y=o.currentTarget.getBoundingClientRect(),u=Math.min(96,s.width*.15);y.left<s.left+u?c.seek=y.left-(s.left+u):y.right>s.right-u&&(c.seek=y.right-(s.right-u))},G=(i,o,c,r)=>{const s=e.jsxs(e.Fragment,{children:[e.jsx(W1,{logo:i,named:$!=="none"}),$!=="none"?e.jsx("span",{className:"ui-lmc__name",title:i.name,children:i.name}):e.jsx("span",{className:"ui-lmc__sr",children:i.name})]});return e.jsx("li",{className:"ui-lmc__item",style:{"--ui-lmc-brand":i.color,"--ui-lmc-scale":i.scale},children:i.href?e.jsx("a",{className:"ui-lmc__link",href:i.href,draggable:!1,tabIndex:c?void 0:-1,onFocus:c?W(o):void 0,children:s}):e.jsx("span",{className:"ui-lmc__link",children:s})},`${r}-${i.name}`)},F=t.some(i=>i.href),w=i=>{if(i.key!=="ArrowLeft"&&i.key!=="ArrowRight")return;const o=i.key==="ArrowLeft";if(i.target instanceof HTMLAnchorElement){const c=Array.from(i.target.closest("ul")?.querySelectorAll("a[href]")??[]),r=c[c.indexOf(i.target)+(o?-1:1)];r&&(i.preventDefault(),r.focus());return}if(!(S||i.target!==i.currentTarget)){i.preventDefault();for(const c of E.current)c&&(c.seek+=o?-160:160)}};if(t.length===0)return null;const f={"--ui-lmc-gap":`${m}px`},p=["ui-lmc",R].filter(Boolean).join(" ");return e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-logo-marquee-clean",precedence:"default",children:G1}),e.jsx("div",{ref:k,className:p,style:f,role:"region","aria-label":L,tabIndex:!F&&!S?0:void 0,onKeyDown:w,"data-labels":$,"data-grayscale":g||void 0,"data-static":S||void 0,onPointerEnter:i=>{i.pointerType!=="touch"&&(O.current=!0)},onPointerLeave:()=>O.current=!1,onFocus:i=>M.current=i.target.matches(":focus-visible"),onBlur:i=>{i.currentTarget.contains(i.relatedTarget)||(M.current=!1)},children:S?e.jsx("ul",{className:"ui-lmc__wrap",children:t.map((i,o)=>G(i,0,!0,o))}):q.map((i,o)=>e.jsx("div",{ref:c=>{x.current[o]=c},className:"ui-lmc__row",onPointerDown:B(o),onPointerMove:H(o),onPointerUp:U(o),onPointerCancel:U(o),children:e.jsx("div",{ref:c=>{N.current[o]=c},className:"ui-lmc__track",children:Array.from({length:Math.max(2,T[o]??2)},(c,r)=>e.jsx("ul",{ref:r===0?s=>{C.current[o]=s}:void 0,className:"ui-lmc__set","aria-hidden":r>0||void 0,inert:r>0||void 0,children:i.logos.map((s,y)=>G(s,o,r===0,y))},r))})},o))})]})}const G1=`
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
`;t1("l",Object.freeze(Object.defineProperty({__proto__:null,LogoMarquee:Y1},Symbol.toStringTag,{value:"Module"})));function K1(t){const a=t.trim();return a?((typeof Intl<"u"&&"Segmenter"in Intl?new Intl.Segmenter(void 0,{granularity:"grapheme"}).segment(a)[Symbol.iterator]().next().value?.segment:Array.from(a)[0])??"?").toLocaleUpperCase():"?"}function Z1({logo:t,named:a}){const[h,l]=n.useState(!1),m=t.svg??(t.src&&!h?e.jsx("img",{src:t.src,alt:"",draggable:!1,onError:()=>l(!0)}):null);return!m&&a?null:e.jsx("span",{className:"ui-lm__mark","aria-hidden":"true",children:m??e.jsx("span",{className:"ui-lm__tile",children:K1(t.name)})})}const J1=(t,a)=>a>0?(t%a+a)%a:0,Q1=(t,a,h)=>Math.min(h,Math.max(a,t));function e2({logos:t,speed:a=40,direction:h="left",rows:l=1,gap:m=56,pauseOnHover:I=!0,grayscale:g=!0,labels:$="none",label:L="Logos of companies using the product",className:R}){const k=n.useRef(null),N=n.useRef([]),C=n.useRef([]),x=n.useRef([]),E=n.useRef([]),O=n.useRef(!1),M=n.useRef(!1),[T,P]=n.useState([]),[S,D]=n.useState(!1),q=l===2&&t.length>1?[{logos:t.filter((i,o)=>o%2===0),dir:h==="left"?1:-1},{logos:t.filter((i,o)=>o%2===1),dir:h==="left"?-1:1}]:[{logos:t,dir:h==="left"?1:-1}],j=n.useRef({speed:a,pauseOnHover:I,split:q});j.current={speed:a,pauseOnHover:I,split:q},n.useEffect(()=>{const i=window.matchMedia("(prefers-reduced-motion: reduce)"),o=()=>D(i.matches);return o(),i.addEventListener("change",o),()=>i.removeEventListener("change",o)},[]),n.useEffect(()=>{if(S)return;const i=()=>{const c=q.map((r,s)=>{const y=C.current[s],u=x.current[s];if(!y||!u)return 2;const d=y.getBoundingClientRect().width,v=E.current[s]??={x:s*d*.5,v:0,w:d,drag:null,seek:0};return v.w>0&&d>0&&v.w!==d&&(v.x=v.x/v.w*d),v.w=d,d>0?Math.ceil(u.clientWidth/d)+1:2});P(r=>r.length===c.length&&r.every((s,y)=>s===c[y])?r:c)};i();const o=new ResizeObserver(i);for(const c of[...C.current,...x.current])c&&o.observe(c);return()=>o.disconnect()},[S,q.length,t,m,$]),n.useEffect(()=>{const i=k.current;if(S||!i)return;let o=0,c=0,r=!1;const s=u=>{const d=c?Math.min(.05,(u-c)/1e3):0;c=u;const{speed:v,pauseOnHover:b,split:X}=j.current,Y=b&&(O.current||M.current);X.forEach((Q,K)=>{const A=E.current[K],_=N.current[K];if(!(!A||!_||A.w<=0)){if(!A.drag){const z=Y?0:v*Q.dir,Z=Math.abs(A.v-z)>Math.max(120,v*2)?.55:Y?.32:.7;if(A.v+=(z-A.v)*(1-Math.exp(-d/Z)),A.x+=A.v*d,A.seek){const J=A.seek*(1-Math.exp(-d/.12));A.x+=J,A.seek=Math.abs(A.seek-J)<.5?0:A.seek-J}}A.x=J1(A.x,A.w),_.style.transform=`translate3d(${-A.x}px, 0, 0)`}}),o=r?requestAnimationFrame(s):0},y=new IntersectionObserver(([u])=>{r=u.isIntersecting,r&&!o&&(c=0,o=requestAnimationFrame(s))});return y.observe(i),()=>{y.disconnect(),cancelAnimationFrame(o)}},[S]);const B=i=>o=>{const c=E.current[i];!c||o.pointerType==="mouse"&&o.button!==0||(c.drag={id:o.pointerId,lastX:o.clientX,lastT:o.timeStamp,moved:0,captured:!1},c.v=0)},H=i=>o=>{const c=E.current[i],r=c?.drag;if(!c||!r||r.id!==o.pointerId)return;const s=o.clientX-r.lastX,y=Math.max(1,o.timeStamp-r.lastT)/1e3;r.moved+=Math.abs(s),!r.captured&&r.moved>4&&(r.captured=!0,o.currentTarget.setPointerCapture(o.pointerId),o.currentTarget.setAttribute("data-dragging","")),c.x-=s,c.v=c.v*.6+-s/y*.4,r.lastX=o.clientX,r.lastT=o.timeStamp},U=i=>o=>{const c=E.current[i],r=c?.drag;if(!(!c||!r||r.id!==o.pointerId)&&(o.timeStamp-r.lastT>80&&(c.v=0),c.v=Q1(c.v,-2400,2400),c.drag=null,o.currentTarget.removeAttribute("data-dragging"),r.captured)){const s=o.currentTarget,y=u=>{u.preventDefault(),u.stopPropagation()};s.addEventListener("click",y,{capture:!0,once:!0}),setTimeout(()=>s.removeEventListener("click",y,{capture:!0}),0)}},W=i=>o=>{const c=E.current[i],r=x.current[i];if(S||!c||!r)return;const s=r.getBoundingClientRect(),y=o.currentTarget.getBoundingClientRect(),u=Math.min(96,s.width*.15);y.left<s.left+u?c.seek=y.left-(s.left+u):y.right>s.right-u&&(c.seek=y.right-(s.right-u))},G=(i,o,c,r)=>{const s=e.jsxs(e.Fragment,{children:[e.jsx(Z1,{logo:i,named:$!=="none"}),$!=="none"?e.jsx("span",{className:"ui-lm__name",title:i.name,children:i.name}):e.jsx("span",{className:"ui-lm__sr",children:i.name})]});return e.jsx("li",{className:"ui-lm__item",style:{"--ui-lm-brand":i.color,"--ui-lm-scale":i.scale},children:i.href?e.jsx("a",{className:"ui-lm__link",href:i.href,draggable:!1,tabIndex:c?void 0:-1,onFocus:c?W(o):void 0,children:s}):e.jsx("span",{className:"ui-lm__link",children:s})},`${r}-${i.name}`)},F=t.some(i=>i.href),w=i=>{if(i.key!=="ArrowLeft"&&i.key!=="ArrowRight")return;const o=i.key==="ArrowLeft";if(i.target instanceof HTMLAnchorElement){const c=Array.from(i.target.closest("ul")?.querySelectorAll("a[href]")??[]),r=c[c.indexOf(i.target)+(o?-1:1)];r&&(i.preventDefault(),r.focus());return}if(!(S||i.target!==i.currentTarget)){i.preventDefault();for(const c of E.current)c&&(c.seek+=o?-160:160)}};if(t.length===0)return null;const f={"--ui-lm-gap":`${m}px`},p=["ui-lm",R].filter(Boolean).join(" ");return e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-logo-marquee",precedence:"default",children:t2}),e.jsx("div",{ref:k,className:p,style:f,role:"region","aria-label":L,tabIndex:!F&&!S?0:void 0,onKeyDown:w,"data-labels":$,"data-grayscale":g||void 0,"data-static":S||void 0,onPointerEnter:i=>{i.pointerType!=="touch"&&(O.current=!0)},onPointerLeave:()=>O.current=!1,onFocus:i=>M.current=i.target.matches(":focus-visible"),onBlur:i=>{i.currentTarget.contains(i.relatedTarget)||(M.current=!1)},children:S?e.jsx("ul",{className:"ui-lm__wrap",children:t.map((i,o)=>G(i,0,!0,o))}):q.map((i,o)=>e.jsx("div",{ref:c=>{x.current[o]=c},className:"ui-lm__row",onPointerDown:B(o),onPointerMove:H(o),onPointerUp:U(o),onPointerCancel:U(o),children:e.jsx("div",{ref:c=>{N.current[o]=c},className:"ui-lm__track",children:Array.from({length:Math.max(2,T[o]??2)},(c,r)=>e.jsx("ul",{ref:r===0?s=>{C.current[o]=s}:void 0,className:"ui-lm__set","aria-hidden":r>0||void 0,inert:r>0||void 0,children:i.logos.map((s,y)=>G(s,o,r===0,y))},r))})},o))})]})}const t2=`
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
`;t1("a",Object.freeze(Object.defineProperty({__proto__:null,LogoMarquee:e2},Symbol.toStringTag,{value:"Module"})));const i2=[1,-.84,1.12],a2=[0,.42,.18],r2=(t,a)=>a>0?(t%a+a)%a:0,f1=(t,a,h)=>Math.min(h,Math.max(a,t)),n2=t=>(typeof Intl.Segmenter=="function"?new Intl.Segmenter().segment(t)[Symbol.iterator]().next().value?.segment:Array.from(t)[0])??"",o2=/^(jr|sr|i{1,3}|iv|v|vi|phd|md|esq)\.?,?$/i,s2=t=>{const a=t.split(/\s+/).filter(Boolean),h=a.filter(g=>/^\p{L}/u.test(g)),l=h.length?h:a,m=l.length>1?l.filter((g,$)=>$===0||!o2.test(g)):l;return(m.length>1?[m[0],m[m.length-1]]:m).map(g=>n2(g).toUpperCase()).join("")||"?"},h1=t=>{const a=t.currentTarget,h=a.scrollWidth>a.clientWidth+1||a.scrollHeight>a.clientHeight+1;a.title=h?a.textContent??"":""};function c2({src:t,name:a}){const[h,l]=n.useState(null);return t&&h!==t?e.jsx("img",{className:"ui-twc__avatar",src:t,alt:"",width:32,height:32,loading:"lazy",decoding:"async",draggable:!1,onError:()=>l(t)}):e.jsx("span",{className:"ui-twc__avatar ui-twc__avatar--initials","aria-hidden":"true",children:s2(a)})}const l2=(t,a)=>Math.min(a,t>=740?3:t>=480?2:1);function u2({items:t,columns:a=3,speed:h=28,pauseOnHover:l=!0,label:m="What customers say",className:I}){const g=n.useRef(null),$=n.useRef([]),L=n.useRef([]),R=n.useRef([]),k=n.useRef([]),N=n.useRef([]),C=n.useRef([]),x=n.useRef([]),[E,O]=n.useState(a),M=Math.max(1,Math.min(E,t.length)),[T,P]=n.useState([]),[S,D]=n.useState(!1),q=Array.from({length:M},(w,f)=>t.filter((p,i)=>i%M===f)),j=n.useRef({speed:h,pauseOnHover:l,count:M});j.current={speed:h,pauseOnHover:l,count:M},n.useEffect(()=>{const w=window.matchMedia("(prefers-reduced-motion: reduce)"),f=()=>D(w.matches);return f(),w.addEventListener("change",f),()=>w.removeEventListener("change",f)},[]),n.useLayoutEffect(()=>{const w=g.current;if(!w)return;const f=()=>O(l2(w.clientWidth,a));f();const p=new ResizeObserver(f);return p.observe(w),()=>p.disconnect()},[a]),n.useEffect(()=>{if(S)return;const w=()=>{const p=q.map((i,o)=>{const c=R.current[o],r=$.current[o];if(!c||!r)return 2;const s=r.getBoundingClientRect().height/(r.offsetHeight||1)||1,y=c.getBoundingClientRect().height/s,u=k.current[o]??={y:y*(a2[o]??0),v:0,h:y,drag:null,seek:0};return u.h>0&&y>0&&u.h!==y&&(u.y=u.y/u.h*y),u.h=y,y>0?Math.min(12,Math.ceil(r.clientHeight/y)+1):2});k.current.length=q.length,P(i=>i.length===p.length&&i.every((o,c)=>o===p[c])?i:p)};w();const f=new ResizeObserver(w);for(const p of[...R.current.slice(0,M),...$.current.slice(0,M)])p&&f.observe(p);return()=>f.disconnect()},[S,M,t]),n.useEffect(()=>{const w=g.current;if(S||!w)return;let f=0,p=0,i=!1;const o=r=>{const s=p?Math.min(.05,(r-p)/1e3):0;p=r;const{speed:y,pauseOnHover:u,count:d}=j.current;for(let v=0;v<d;v++){const b=k.current[v],X=L.current[v];if(!b||!X||b.h<=0)continue;const Y=d===1?1:i2[v%3],Q=C.current[v]||x.current[v]||u&&N.current[v];if(!b.drag){const K=Q?0:y*Y,_=Math.abs(b.v-K)>Math.max(120,y*2)?.55:Q?.32:.7;if(b.v+=(K-b.v)*(1-Math.exp(-s/_)),b.y+=b.v*s,b.seek){const z=b.seek*(1-Math.exp(-s/.12));b.y+=z,b.seek=Math.abs(b.seek-z)<.5?0:b.seek-z}}b.y=x.current[v]?f1(b.y,-b.h,b.h*2):r2(b.y,b.h),X.style.transform=`translate3d(0, ${-(b.h+b.y)}px, 0)`}f=i?requestAnimationFrame(o):0},c=new IntersectionObserver(([r])=>{i=r.isIntersecting,i&&!f&&(p=0,f=requestAnimationFrame(o))});return c.observe(w),()=>{c.disconnect(),cancelAnimationFrame(f)}},[S]);const B=w=>f=>{const p=k.current[w];if(p){if(f.pointerType==="touch"){C.current[w]=!0;return}f.button===0&&(p.drag={id:f.pointerId,lastY:f.clientY,lastT:f.timeStamp,moved:0,captured:!1},p.v=0)}},H=w=>f=>{const p=k.current[w],i=p?.drag;if(!p||!i||i.id!==f.pointerId)return;const o=f.currentTarget,c=o.getBoundingClientRect().height/(o.offsetHeight||1)||1,r=(f.clientY-i.lastY)/c,s=Math.max(1,f.timeStamp-i.lastT)/1e3;i.moved+=Math.abs(r),!i.captured&&i.moved>4&&(i.captured=!0,o.setPointerCapture(f.pointerId),o.setAttribute("data-dragging","")),p.y-=r,p.v=p.v*.6+-r/s*.4,i.lastY=f.clientY,i.lastT=f.timeStamp},U=w=>f=>{C.current[w]=!1;const p=k.current[w],i=p?.drag;if(!(!p||!i||i.id!==f.pointerId)&&(f.timeStamp-i.lastT>80&&(p.v=0),p.v=f1(p.v,-2400,2400),p.drag=null,f.currentTarget.removeAttribute("data-dragging"),i.captured)){const o=f.currentTarget,c=r=>{r.preventDefault(),r.stopPropagation()};o.addEventListener("click",c,{capture:!0,once:!0}),setTimeout(()=>o.removeEventListener("click",c,{capture:!0}),0)}},W=w=>f=>{const p=k.current[w],i=$.current[w];if(S||!p||!i||p.h<=0||!f.currentTarget.matches(":focus-visible"))return;const c=f.currentTarget.parentElement.offsetTop,r=f.currentTarget.offsetHeight,s=i.clientHeight,y=Math.min(56,s*.12);p.y=[p.y-p.h,p.y,p.y+p.h].reduce((d,v)=>Math.abs(c-v-s/2)<Math.abs(c-d-s/2)?v:d);const u=c-p.y;r>s-y*2||u<y?p.seek=u-y:u+r>s-y?p.seek=u+r-(s-y):p.seek=0},G=(w,f,p,i)=>{const o=[w.role?.trim(),w.company?.trim()].filter(Boolean).join(" · "),c=w.rating?f1(Math.round(w.rating),1,5):0;return e.jsx("li",{className:"ui-twc__item",children:e.jsxs("figure",{className:"ui-twc__card",tabIndex:p?0:void 0,onFocus:p?W(f):void 0,children:[c&&Number.isFinite(c)?e.jsx("div",{className:"ui-twc__stars",role:"img","aria-label":`Rated ${c} out of 5`,children:Array.from({length:5},(r,s)=>e.jsx("svg",{viewBox:"0 0 16 16","aria-hidden":"true","data-on":s<c||void 0,children:e.jsx("path",{d:"M8 1.6l1.9 3.95 4.35.6-3.17 3.03.78 4.32L8 11.43 4.14 13.5l.78-4.32L1.75 6.15l4.35-.6L8 1.6z"})},s))}):null,w.quote.trim()&&e.jsx("blockquote",{className:"ui-twc__quote",children:e.jsx("p",{dir:"auto",onPointerEnter:h1,children:w.quote.trim()})}),e.jsxs("figcaption",{className:"ui-twc__who",children:[e.jsx(c2,{src:w.avatar,name:w.name}),e.jsxs("span",{className:"ui-twc__id",children:[e.jsxs("span",{className:"ui-twc__name",children:[e.jsx("span",{className:"ui-twc__name-text",dir:"auto",onPointerEnter:h1,children:w.name.trim()}),w.verified?e.jsxs("svg",{className:"ui-twc__verified",viewBox:"0 0 16 16",role:"img","aria-label":"Verified customer",children:[e.jsx("circle",{cx:"8",cy:"8",r:"7"}),e.jsx("path",{d:"M5.2 8.1l1.9 1.9 3.7-3.8",fill:"none",stroke:"var(--ui-twc-card)",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round"})]}):null]}),o?e.jsx("span",{className:"ui-twc__meta",dir:"auto",onPointerEnter:h1,children:o}):null]})]})]})},i)},F=["ui-twc",I].filter(Boolean).join(" ");return e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-testimonial-wall-clean",precedence:"default",children:d2}),e.jsxs("div",{ref:g,className:F,role:"region","aria-label":m,"data-cols":M,"data-static":S||void 0,style:{"--ui-twc-cols":M},"data-empty":t.length===0||void 0,children:[t.length===0&&e.jsx("p",{className:"ui-twc__empty",children:"No quotes yet"}),t.length>0&&q.map((w,f)=>S?e.jsx("div",{className:"ui-twc__col",children:e.jsx("ul",{className:"ui-twc__set",children:w.map((p,i)=>G(p,f,!0,String(i)))})},f):e.jsx("div",{ref:p=>{$.current[f]=p},className:"ui-twc__col",onPointerEnter:p=>{p.pointerType!=="touch"&&(N.current[f]=!0)},onPointerLeave:()=>N.current[f]=!1,onPointerDown:B(f),onPointerMove:H(f),onPointerUp:U(f),onPointerCancel:U(f),onFocus:p=>x.current[f]=p.target.matches(":focus-visible"),onBlur:p=>{p.currentTarget.contains(p.relatedTarget)||(x.current[f]=!1)},children:e.jsx("div",{ref:p=>{L.current[f]=p},className:"ui-twc__track",style:{transform:`translate3d(0, ${-((k.current[f]?.h??0)+(k.current[f]?.y??0))}px, 0)`},children:Array.from({length:1+Math.max(2,T[f]??2)},(p,i)=>{const o=i===1;return e.jsx("ul",{ref:o?c=>{R.current[f]=c}:void 0,className:"ui-twc__set","aria-hidden":!o||void 0,inert:!o||void 0,children:w.map((c,r)=>G(c,f,o,`${i}-${r}`))},o?"real":i)})})},f))]})]})}const d2=`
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
`;t1("t",Object.freeze(Object.defineProperty({__proto__:null,TestimonialWall:u2},Symbol.toStringTag,{value:"Module"})));const m2=[1,-.84,1.12],p2=[0,.42,.18],f2=(t,a)=>a>0?(t%a+a)%a:0,g1=(t,a,h)=>Math.min(h,Math.max(a,t)),h2=t=>(typeof Intl.Segmenter=="function"?new Intl.Segmenter().segment(t)[Symbol.iterator]().next().value?.segment:Array.from(t)[0])??"",g2=/^(jr|sr|i{1,3}|iv|v|vi|phd|md|esq)\.?,?$/i,v2=t=>{const a=t.split(/\s+/).filter(Boolean),h=a.filter(g=>/^\p{L}/u.test(g)),l=h.length?h:a,m=l.length>1?l.filter((g,$)=>$===0||!g2.test(g)):l;return(m.length>1?[m[0],m[m.length-1]]:m).map(g=>h2(g).toUpperCase()).join("")||"?"},v1=t=>{const a=t.currentTarget,h=a.scrollWidth>a.clientWidth+1||a.scrollHeight>a.clientHeight+1;a.title=h?a.textContent??"":""};function x2({src:t,name:a}){const[h,l]=n.useState(null);return t&&h!==t?e.jsx("img",{className:"ui-tw__avatar",src:t,alt:"",width:36,height:36,loading:"lazy",decoding:"async",draggable:!1,onError:()=>l(t)}):e.jsx("span",{className:"ui-tw__avatar ui-tw__avatar--initials","aria-hidden":"true",children:v2(a)})}const w2=(t,a)=>Math.min(a,t>=740?3:t>=480?2:1);function _2({items:t,columns:a=3,speed:h=28,pauseOnHover:l=!0,label:m="What customers say",className:I}){const g=n.useRef(null),$=n.useRef([]),L=n.useRef([]),R=n.useRef([]),k=n.useRef([]),N=n.useRef([]),C=n.useRef([]),x=n.useRef([]),[E,O]=n.useState(a),M=Math.max(1,Math.min(E,t.length)),[T,P]=n.useState([]),[S,D]=n.useState(!1),q=Array.from({length:M},(w,f)=>t.filter((p,i)=>i%M===f)),j=n.useRef({speed:h,pauseOnHover:l,count:M});j.current={speed:h,pauseOnHover:l,count:M},n.useEffect(()=>{const w=window.matchMedia("(prefers-reduced-motion: reduce)"),f=()=>D(w.matches);return f(),w.addEventListener("change",f),()=>w.removeEventListener("change",f)},[]),n.useLayoutEffect(()=>{const w=g.current;if(!w)return;const f=()=>O(w2(w.clientWidth,a));f();const p=new ResizeObserver(f);return p.observe(w),()=>p.disconnect()},[a]),n.useEffect(()=>{if(S)return;const w=()=>{const p=q.map((i,o)=>{const c=R.current[o],r=$.current[o];if(!c||!r)return 2;const s=r.getBoundingClientRect().height/(r.offsetHeight||1)||1,y=c.getBoundingClientRect().height/s,u=k.current[o]??={y:y*(p2[o]??0),v:0,h:y,drag:null,seek:0};return u.h>0&&y>0&&u.h!==y&&(u.y=u.y/u.h*y),u.h=y,y>0?Math.min(12,Math.ceil(r.clientHeight/y)+1):2});k.current.length=q.length,P(i=>i.length===p.length&&i.every((o,c)=>o===p[c])?i:p)};w();const f=new ResizeObserver(w);for(const p of[...R.current.slice(0,M),...$.current.slice(0,M)])p&&f.observe(p);return()=>f.disconnect()},[S,M,t]),n.useEffect(()=>{const w=g.current;if(S||!w)return;let f=0,p=0,i=!1;const o=r=>{const s=p?Math.min(.05,(r-p)/1e3):0;p=r;const{speed:y,pauseOnHover:u,count:d}=j.current;for(let v=0;v<d;v++){const b=k.current[v],X=L.current[v];if(!b||!X||b.h<=0)continue;const Y=d===1?1:m2[v%3],Q=C.current[v]||x.current[v]||u&&N.current[v];if(!b.drag){const K=Q?0:y*Y,_=Math.abs(b.v-K)>Math.max(120,y*2)?.55:Q?.32:.7;if(b.v+=(K-b.v)*(1-Math.exp(-s/_)),b.y+=b.v*s,b.seek){const z=b.seek*(1-Math.exp(-s/.12));b.y+=z,b.seek=Math.abs(b.seek-z)<.5?0:b.seek-z}}b.y=x.current[v]?g1(b.y,-b.h,b.h*2):f2(b.y,b.h),X.style.transform=`translate3d(0, ${-(b.h+b.y)}px, 0)`}f=i?requestAnimationFrame(o):0},c=new IntersectionObserver(([r])=>{i=r.isIntersecting,i&&!f&&(p=0,f=requestAnimationFrame(o))});return c.observe(w),()=>{c.disconnect(),cancelAnimationFrame(f)}},[S]);const B=w=>f=>{const p=k.current[w];if(p){if(f.pointerType==="touch"){C.current[w]=!0;return}f.button===0&&(p.drag={id:f.pointerId,lastY:f.clientY,lastT:f.timeStamp,moved:0,captured:!1},p.v=0)}},H=w=>f=>{const p=k.current[w],i=p?.drag;if(!p||!i||i.id!==f.pointerId)return;const o=f.currentTarget,c=o.getBoundingClientRect().height/(o.offsetHeight||1)||1,r=(f.clientY-i.lastY)/c,s=Math.max(1,f.timeStamp-i.lastT)/1e3;i.moved+=Math.abs(r),!i.captured&&i.moved>4&&(i.captured=!0,o.setPointerCapture(f.pointerId),o.setAttribute("data-dragging","")),p.y-=r,p.v=p.v*.6+-r/s*.4,i.lastY=f.clientY,i.lastT=f.timeStamp},U=w=>f=>{C.current[w]=!1;const p=k.current[w],i=p?.drag;if(!(!p||!i||i.id!==f.pointerId)&&(f.timeStamp-i.lastT>80&&(p.v=0),p.v=g1(p.v,-2400,2400),p.drag=null,f.currentTarget.removeAttribute("data-dragging"),i.captured)){const o=f.currentTarget,c=r=>{r.preventDefault(),r.stopPropagation()};o.addEventListener("click",c,{capture:!0,once:!0}),setTimeout(()=>o.removeEventListener("click",c,{capture:!0}),0)}},W=w=>f=>{const p=k.current[w],i=$.current[w];if(S||!p||!i||p.h<=0||!f.currentTarget.matches(":focus-visible"))return;const c=f.currentTarget.parentElement.offsetTop,r=f.currentTarget.offsetHeight,s=i.clientHeight,y=Math.min(56,s*.12);p.y=[p.y-p.h,p.y,p.y+p.h].reduce((d,v)=>Math.abs(c-v-s/2)<Math.abs(c-d-s/2)?v:d);const u=c-p.y;r>s-y*2||u<y?p.seek=u-y:u+r>s-y?p.seek=u+r-(s-y):p.seek=0},G=(w,f,p,i)=>{const o=[w.role?.trim(),w.company?.trim()].filter(Boolean).join(" · "),c=w.rating?g1(Math.round(w.rating),1,5):0;return e.jsx("li",{className:"ui-tw__item",children:e.jsxs("figure",{className:"ui-tw__card",tabIndex:p?0:void 0,onFocus:p?W(f):void 0,children:[c&&Number.isFinite(c)?e.jsx("div",{className:"ui-tw__stars",role:"img","aria-label":`Rated ${c} out of 5`,children:Array.from({length:5},(r,s)=>e.jsx("svg",{viewBox:"0 0 16 16","aria-hidden":"true","data-on":s<c||void 0,children:e.jsx("path",{d:"M8 1.6l1.9 3.95 4.35.6-3.17 3.03.78 4.32L8 11.43 4.14 13.5l.78-4.32L1.75 6.15l4.35-.6L8 1.6z"})},s))}):null,w.quote.trim()&&e.jsx("blockquote",{className:"ui-tw__quote",children:e.jsx("p",{dir:"auto",onPointerEnter:v1,children:w.quote.trim()})}),e.jsxs("figcaption",{className:"ui-tw__who",children:[e.jsx(x2,{src:w.avatar,name:w.name}),e.jsxs("span",{className:"ui-tw__id",children:[e.jsxs("span",{className:"ui-tw__name",children:[e.jsx("span",{className:"ui-tw__name-text",dir:"auto",onPointerEnter:v1,children:w.name.trim()}),w.verified?e.jsxs("svg",{className:"ui-tw__verified",viewBox:"0 0 16 16",role:"img","aria-label":"Verified customer",children:[e.jsx("circle",{cx:"8",cy:"8",r:"7"}),e.jsx("path",{d:"M5.2 8.1l1.9 1.9 3.7-3.8",fill:"none",stroke:"var(--ui-tw-card)",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round"})]}):null]}),o?e.jsx("span",{className:"ui-tw__meta",dir:"auto",onPointerEnter:v1,children:o}):null]})]})]})},i)},F=["ui-tw",I].filter(Boolean).join(" ");return e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-testimonial-wall",precedence:"default",children:b2}),e.jsxs("div",{ref:g,className:F,role:"region","aria-label":m,"data-cols":M,"data-static":S||void 0,style:{"--ui-tw-cols":M},"data-empty":t.length===0||void 0,children:[t.length===0&&e.jsx("p",{className:"ui-tw__empty",children:"No quotes yet"}),t.length>0&&q.map((w,f)=>S?e.jsx("div",{className:"ui-tw__col",children:e.jsx("ul",{className:"ui-tw__set",children:w.map((p,i)=>G(p,f,!0,String(i)))})},f):e.jsx("div",{ref:p=>{$.current[f]=p},className:"ui-tw__col",onPointerEnter:p=>{p.pointerType!=="touch"&&(N.current[f]=!0)},onPointerLeave:()=>N.current[f]=!1,onPointerDown:B(f),onPointerMove:H(f),onPointerUp:U(f),onPointerCancel:U(f),onFocus:p=>x.current[f]=p.target.matches(":focus-visible"),onBlur:p=>{p.currentTarget.contains(p.relatedTarget)||(x.current[f]=!1)},children:e.jsx("div",{ref:p=>{L.current[f]=p},className:"ui-tw__track",style:{transform:`translate3d(0, ${-((k.current[f]?.h??0)+(k.current[f]?.y??0))}px, 0)`},children:Array.from({length:1+Math.max(2,T[f]??2)},(p,i)=>{const o=i===1;return e.jsx("ul",{ref:o?c=>{R.current[f]=c}:void 0,className:"ui-tw__set","aria-hidden":!o||void 0,inert:!o||void 0,children:w.map((c,r)=>G(c,f,o,`${i}-${r}`))},o?"real":i)})})},f))]})]})}const b2=`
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
`;t1("b",Object.freeze(Object.defineProperty({__proto__:null,TestimonialWall:_2},Symbol.toStringTag,{value:"Module"})));function y2({name:t,summary:a,icon:h,status:l,args:m,result:I,error:g,startedAt:$,duration:L,defaultOpen:R=!1,open:k,onOpenChange:N,openOnError:C=!0,onRetry:x,maxCodeHeight:E=220,className:O}){const M=n.useId(),[T,P]=n.useState(R),S=k??T,D=F=>{k===void 0&&P(F),N?.(F)},[q,j]=n.useState(l),[B,H]=n.useState(!1);l!==q&&(j(l),k===void 0&&C&&(l==="error"&&!T?(P(!0),H(!0)):q==="error"&&B&&(P(!1),H(!1))));const U=z1(l==="running",$,!1),W=l==="running"?U??0:L??U,G=l==="running"?`${t} running`:l==="success"?`${t} finished`:`${t} failed${g?`: ${g}`:""}`;return e.jsxs("div",{className:["ui-tclc",O].filter(Boolean).join(" "),"data-status":l,"data-open":S||void 0,children:[e.jsx("style",{href:"ui-tool-call-clean",precedence:"default",children:M1}),e.jsx("span",{className:"ui-tclc-sr",role:"status","aria-live":"polite",children:G}),e.jsxs("button",{type:"button",className:"ui-tclc__head","aria-expanded":S,"aria-controls":`${M}-body`,onClick:()=>{H(!1),D(!S)},children:[e.jsx("span",{className:"ui-tclc__icon","aria-hidden":"true",children:h??e.jsx(L1,{})}),e.jsxs("span",{className:"ui-tclc__main",children:[e.jsx("code",{className:"ui-tclc__name",title:t,children:t}),a!=null&&e.jsx("span",{className:"ui-tclc__summary",dir:"auto",title:typeof a=="string"?a:void 0,children:a})]}),e.jsxs("span",{className:"ui-tclc__status",children:[l==="running"&&e.jsx(z2,{}),l==="success"&&e.jsxs("svg",{className:"ui-tclc__ok",viewBox:"0 0 16 16","aria-hidden":"true",children:[e.jsx("circle",{cx:"8",cy:"8",r:"7"}),e.jsx("path",{d:"M5.1 8.2 7.1 10.1 10.9 6",pathLength:1})]}),l==="error"&&e.jsx(y1,{}),e.jsx("span",{className:"ui-tclc__time",children:l==="error"?"Failed":W!=null?j1(W,l==="running"):null})]},l),e.jsx(k1,{})]}),e.jsx("div",{className:"ui-tclc__body",id:`${M}-body`,inert:!S,children:e.jsx("div",{className:"ui-tclc__clip",children:e.jsxs("div",{className:"ui-tclc__sections",children:[l==="error"&&e.jsxs("div",{className:"ui-tclc__error",children:[e.jsx(y1,{}),e.jsx("p",{className:"ui-tclc__error-text",dir:"auto",children:g??"The tool call failed."}),x&&e.jsxs("button",{type:"button",className:"ui-tclc__retry",onClick:x,children:[e.jsxs("svg",{viewBox:"0 0 16 16","aria-hidden":"true",children:[e.jsx("path",{d:"M2.75 8a5.25 5.25 0 1 0 1.6-3.77"}),e.jsx("path",{d:"M2.5 2.5v2.75h2.75"})]}),"Retry"]})]}),m!==void 0&&e.jsx(b1,{label:"Arguments",value:m,cap:E}),I!==void 0?e.jsx(b1,{label:"Result",value:I,cap:E}):l==="running"?e.jsxs("div",{className:"ui-tclc__section",children:[e.jsx("div",{className:"ui-tclc__section-head",children:e.jsx("span",{className:"ui-tclc__label",children:"Result"})}),e.jsx("p",{className:"ui-tclc__pending",children:"Waiting for result…"})]}):null,m===void 0&&I===void 0&&l==="success"&&e.jsx("p",{className:"ui-tclc__pending",children:"No arguments or result."})]})})})]})}function k2({children:t,label:a,runningLabel:h="Using tools…",duration:l,defaultOpen:m=!1,open:I,onOpenChange:g,className:$}){const L=n.useId(),[R,k]=n.useState(m),N=I??R,C=n.Children.toArray(t).filter(n.isValidElement).map(j=>j.props),x=C.some(j=>j.status==="running"),E=C.filter(j=>j.status==="error").length,O=C.reduce((j,B)=>B.status==="running"&&B.startedAt!=null&&(j==null||B.startedAt<j)?B.startedAt:j,void 0),M=z1(x,O,!0),T=C.length&&C.every(j=>j.duration!=null)?C.reduce((j,B)=>j+(B.duration??0),0):null,P=x?M:l??T??M,S=`Used ${C.length.toLocaleString("en-US")} ${C.length===1?"tool":"tools"}`,D=x?h:a??S,q=C.slice(-3);return e.jsxs("div",{className:["ui-tclc-group",$].filter(Boolean).join(" "),"data-running":x||void 0,"data-open":N||void 0,children:[e.jsx("style",{href:"ui-tool-call-clean",precedence:"default",children:M1}),e.jsx("span",{className:"ui-tclc-sr",role:"status","aria-live":"polite",children:x?h:`${S}${E?`, ${E} failed`:""}`}),e.jsxs("button",{type:"button",className:"ui-tclc-group__head","aria-expanded":N,"aria-controls":`${L}-list`,onClick:()=>{I===void 0&&k(!N),g?.(!N)},children:[e.jsx("span",{className:"ui-tclc-group__stack","aria-hidden":"true",children:q.map((j,B)=>e.jsx("span",{className:"ui-tclc__icon",children:j.icon??e.jsx(L1,{})},C.length-q.length+B))}),e.jsxs("span",{className:"ui-tclc-group__title",children:[e.jsx("span",{className:x?"ui-tclc-group__label ui-tclc__shine":"ui-tclc-group__label","data-text":D,children:D}),!x&&E>0&&e.jsxs("span",{className:"ui-tclc-group__failed",children:["· ",E," failed"]}),P!=null&&e.jsxs("span",{className:"ui-tclc-group__time",children:["· ",j1(P,x)]})]},x?"busy":"done"),e.jsx(k1,{})]}),e.jsx("div",{className:"ui-tclc__body",id:`${L}-list`,inert:!N,children:e.jsx("div",{className:"ui-tclc__clip",children:e.jsx("div",{className:"ui-tclc-group__list",children:t})})})]})}const _1=640;function b1({label:t,value:a,cap:h}){const{text:l,json:m}=j2(a),I=n.useRef(null),[g,$]=n.useState(!1),[L,R]=n.useState(0);n.useLayoutEffect(()=>{const N=I.current,C=N?.firstElementChild;if(!N||!C)return;const x=()=>R(N.scrollHeight);x();const E=new ResizeObserver(x);return E.observe(C),()=>E.disconnect()},[l]);const k=L>h+24;return e.jsxs("div",{className:"ui-tclc__section",children:[e.jsxs("div",{className:"ui-tclc__section-head",children:[e.jsx("span",{className:"ui-tclc__label",children:t}),e.jsx(L2,{text:l,label:t.toLowerCase()})]}),e.jsx("pre",{ref:I,className:"ui-tclc__code","data-capped":k&&!g||void 0,"data-scroll":k&&g&&L>_1||void 0,style:k?{maxHeight:g?Math.min(L,_1):h}:void 0,children:e.jsx("code",{children:m?N2(l):l})}),k&&e.jsx("button",{type:"button",className:"ui-tclc__more","aria-expanded":g,onClick:()=>$(!g),children:g?"Show less":"Show all"})]})}function L2({text:t,label:a}){const[h,l]=n.useState(!1);return n.useEffect(()=>{if(!h)return;const m=window.setTimeout(()=>l(!1),1400);return()=>window.clearTimeout(m)},[h]),e.jsxs("button",{type:"button",className:"ui-tclc__copy","data-copied":h||void 0,"aria-label":h?"Copied":`Copy ${a}`,title:h?"Copied":`Copy ${a}`,onClick:()=>S2(t).then(m=>m&&l(!0)),children:[e.jsxs("svg",{className:"ui-tclc__copy-icon",viewBox:"0 0 16 16","aria-hidden":"true",children:[e.jsx("rect",{x:"5.5",y:"5.5",width:"8.5",height:"8.5",rx:"2"}),e.jsx("path",{d:"M10.5 3.75v-.25A1.5 1.5 0 0 0 9 2H3.5A1.5 1.5 0 0 0 2 3.5V9a1.5 1.5 0 0 0 1.5 1.5h.25"})]}),e.jsx("svg",{className:"ui-tclc__copy-done",viewBox:"0 0 16 16","aria-hidden":"true",children:e.jsx("path",{d:"M3.5 8.4 6.6 11.3 12.5 4.9",pathLength:1})})]})}function z2(){return e.jsxs("svg",{className:"ui-tclc__spinner",viewBox:"0 0 16 16","aria-hidden":"true",children:[e.jsx("circle",{cx:"8",cy:"8",r:"6"}),e.jsx("path",{d:"M8 2a6 6 0 0 1 6 6"})]})}function y1(){return e.jsxs("svg",{className:"ui-tclc__err",viewBox:"0 0 16 16","aria-hidden":"true",children:[e.jsx("circle",{cx:"8",cy:"8",r:"7"}),e.jsx("path",{d:"M8 4.9v3.5M8 10.9v.1"})]})}function k1(){return e.jsx("svg",{className:"ui-tclc__chevron",viewBox:"0 0 12 12","aria-hidden":"true",children:e.jsx("path",{d:"M3.5 5.25 6 7.75l2.5-2.5"})})}function L1(){return e.jsx("svg",{viewBox:"0 0 16 16",children:e.jsx("path",{d:"M10.2 2.4a3.5 3.5 0 0 0-4.3 4.6L2.6 10.3a1.4 1.4 0 0 0 2 2L7.9 9a3.5 3.5 0 0 0 4.6-4.3l-2 2-1.6-.4-.4-1.6 1.7-2.3Z"})})}function z1(t,a,h){const l=n.useRef(null),m=n.useRef(0),[I,g]=n.useState(null);return n.useEffect(()=>{if(!t){l.current!==null&&(m.current+=Date.now()-l.current,l.current=null,g(m.current));return}h||(m.current=0),l.current=a??Date.now();const $=()=>g(m.current+Date.now()-(l.current??Date.now()));$();const L=window.setInterval($,100);return()=>window.clearInterval(L)},[t,a,h]),I}function j1(t,a){if(!a&&t<1e3)return`${Math.max(1,Math.round(t))}ms`;if(t<6e4)return`${(Math.floor(t/100)/10).toFixed(1)}s`;const h=Math.floor(t/1e3);if(h<3600)return`${Math.floor(h/60)}m ${String(h%60).padStart(2,"0")}s`;const l=Math.floor(h/3600);return l<24?`${l}h ${String(Math.floor(h/60)%60).padStart(2,"0")}m`:`${Math.floor(l/24)}d ${l%24}h`}function j2(t){if(typeof t=="string"){const a=t.trim();if(a.startsWith("{")||a.startsWith("["))try{return{text:JSON.stringify(JSON.parse(a),null,2),json:!0}}catch{}return{text:t,json:!1}}try{const a=JSON.stringify(t,null,2);return a===void 0?{text:String(t),json:!1}:{text:a,json:!0}}catch{return{text:String(t),json:!1}}}const M2=/("(?:[^"\\]|\\.)*")(\s*:)?|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?/g;function N2(t){const a=[],h=new RegExp(M2.source,"g");let l=0,m;for(;m=h.exec(t);){if(m.index>l&&a.push(t.slice(l,m.index)),m[1]&&m[2])a.push(e.jsx("span",{className:"ui-tclc__t-key",children:m[1]},m.index),m[2]);else{const I=m[1]?"str":/^[tfn]/.test(m[0])?"lit":"num";a.push(e.jsx("span",{className:`ui-tclc__t-${I}`,children:m[0]},m.index))}l=m.index+m[0].length}return l<t.length&&a.push(t.slice(l)),a}async function S2(t){try{return await navigator.clipboard.writeText(t),!0}catch{const a=document.createElement("textarea");a.value=t,a.style.cssText="position:fixed;opacity:0",document.body.appendChild(a),a.select();const h=document.execCommand("copy");return a.remove(),h}}const M1=`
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
`;t1("c",Object.freeze(Object.defineProperty({__proto__:null,ToolCallCard:y2,ToolCallGroup:k2},Symbol.toStringTag,{value:"Module"})));function T2({name:t,summary:a,icon:h,status:l,args:m,result:I,error:g,startedAt:$,duration:L,defaultOpen:R=!1,open:k,onOpenChange:N,openOnError:C=!0,onRetry:x,maxCodeHeight:E=220,className:O}){const M=n.useId(),[T,P]=n.useState(R),S=k??T,D=F=>{k===void 0&&P(F),N?.(F)},[q,j]=n.useState(l),[B,H]=n.useState(!1);l!==q&&(j(l),k===void 0&&C&&(l==="error"&&!T?(P(!0),H(!0)):q==="error"&&B&&(P(!1),H(!1))));const U=A1(l==="running",$,!1),W=l==="running"?U??0:L??U,G=l==="running"?`${t} running`:l==="success"?`${t} finished`:`${t} failed${g?`: ${g}`:""}`;return e.jsxs("div",{className:["ui-tcl",O].filter(Boolean).join(" "),"data-status":l,"data-open":S||void 0,children:[e.jsx("style",{href:"ui-tool-call",precedence:"default",children:R1}),e.jsx("span",{className:"ui-tcl-sr",role:"status","aria-live":"polite",children:G}),e.jsxs("button",{type:"button",className:"ui-tcl__head","aria-expanded":S,"aria-controls":`${M}-body`,onClick:()=>{H(!1),D(!S)},children:[e.jsx("span",{className:"ui-tcl__icon","aria-hidden":"true",children:h??e.jsx($1,{})}),e.jsxs("span",{className:"ui-tcl__main",children:[e.jsx("code",{className:"ui-tcl__name",title:t,children:t}),a!=null&&e.jsx("span",{className:"ui-tcl__summary",dir:"auto",title:typeof a=="string"?a:void 0,children:a})]}),e.jsxs("span",{className:"ui-tcl__status",children:[l==="running"&&e.jsx(A2,{}),l==="success"&&e.jsx("svg",{className:"ui-tcl__ok",viewBox:"0 0 16 16","aria-hidden":"true",children:e.jsx("path",{d:"M3.5 8.4 6.6 11.3 12.5 4.9",pathLength:1})}),l==="error"&&e.jsx(T1,{}),e.jsx("span",{className:"ui-tcl__time",children:l==="error"?"Failed":W!=null?E1(W,l==="running"):null})]},l),e.jsx(C1,{})]}),e.jsx("div",{className:"ui-tcl__body",id:`${M}-body`,inert:!S,children:e.jsx("div",{className:"ui-tcl__clip",children:e.jsxs("div",{className:"ui-tcl__sections",children:[l==="error"&&e.jsxs("div",{className:"ui-tcl__error",children:[e.jsx(T1,{}),e.jsx("p",{className:"ui-tcl__error-text",dir:"auto",children:g??"The tool call failed."}),x&&e.jsxs("button",{type:"button",className:"ui-tcl__retry",onClick:x,children:[e.jsxs("svg",{viewBox:"0 0 16 16","aria-hidden":"true",children:[e.jsx("path",{d:"M2.75 8a5.25 5.25 0 1 0 1.6-3.77"}),e.jsx("path",{d:"M2.5 2.5v2.75h2.75"})]}),"Retry"]})]}),m!==void 0&&e.jsx(S1,{label:"Arguments",value:m,cap:E}),I!==void 0?e.jsx(S1,{label:"Result",value:I,cap:E}):l==="running"?e.jsxs("div",{className:"ui-tcl__section",children:[e.jsx("div",{className:"ui-tcl__section-head",children:e.jsx("span",{className:"ui-tcl__label",children:"Result"})}),e.jsx("p",{className:"ui-tcl__pending",children:"Waiting for result…"})]}):null,m===void 0&&I===void 0&&l==="success"&&e.jsx("p",{className:"ui-tcl__pending",children:"No arguments or result."})]})})})]})}function C2({children:t,label:a,runningLabel:h="Using tools…",duration:l,defaultOpen:m=!1,open:I,onOpenChange:g,className:$}){const L=n.useId(),[R,k]=n.useState(m),N=I??R,C=n.Children.toArray(t).filter(n.isValidElement).map(j=>j.props),x=C.some(j=>j.status==="running"),E=C.filter(j=>j.status==="error").length,O=C.reduce((j,B)=>B.status==="running"&&B.startedAt!=null&&(j==null||B.startedAt<j)?B.startedAt:j,void 0),M=A1(x,O,!0),T=C.length&&C.every(j=>j.duration!=null)?C.reduce((j,B)=>j+(B.duration??0),0):null,P=x?M:l??T??M,S=`Used ${C.length.toLocaleString("en-US")} ${C.length===1?"tool":"tools"}`,D=x?h:a??S,q=C.slice(-3);return e.jsxs("div",{className:["ui-tcl-group",$].filter(Boolean).join(" "),"data-running":x||void 0,"data-open":N||void 0,children:[e.jsx("style",{href:"ui-tool-call",precedence:"default",children:R1}),e.jsx("span",{className:"ui-tcl-sr",role:"status","aria-live":"polite",children:x?h:`${S}${E?`, ${E} failed`:""}`}),e.jsxs("button",{type:"button",className:"ui-tcl-group__head","aria-expanded":N,"aria-controls":`${L}-list`,onClick:()=>{I===void 0&&k(!N),g?.(!N)},children:[e.jsx("span",{className:"ui-tcl-group__stack","aria-hidden":"true",children:q.map((j,B)=>e.jsx("span",{className:"ui-tcl__icon",children:j.icon??e.jsx($1,{})},C.length-q.length+B))}),e.jsxs("span",{className:"ui-tcl-group__title",children:[e.jsx("span",{className:x?"ui-tcl-group__label ui-tcl__shine":"ui-tcl-group__label","data-text":D,children:D}),!x&&E>0&&e.jsxs("span",{className:"ui-tcl-group__failed",children:["· ",E," failed"]}),P!=null&&e.jsxs("span",{className:"ui-tcl-group__time",children:["· ",E1(P,x)]})]},x?"busy":"done"),e.jsx(C1,{})]}),e.jsx("div",{className:"ui-tcl__body",id:`${L}-list`,inert:!N,children:e.jsx("div",{className:"ui-tcl__clip",children:e.jsx("div",{className:"ui-tcl-group__list",children:t})})})]})}const N1=640;function S1({label:t,value:a,cap:h}){const{text:l,json:m}=E2(a),I=n.useRef(null),[g,$]=n.useState(!1),[L,R]=n.useState(0);n.useLayoutEffect(()=>{const N=I.current,C=N?.firstElementChild;if(!N||!C)return;const x=()=>R(N.scrollHeight);x();const E=new ResizeObserver(x);return E.observe(C),()=>E.disconnect()},[l]);const k=L>h+24;return e.jsxs("div",{className:"ui-tcl__section",children:[e.jsxs("div",{className:"ui-tcl__section-head",children:[e.jsx("span",{className:"ui-tcl__label",children:t}),e.jsx($2,{text:l,label:t.toLowerCase()})]}),e.jsx("pre",{ref:I,className:"ui-tcl__code","data-capped":k&&!g||void 0,"data-scroll":k&&g&&L>N1||void 0,style:k?{maxHeight:g?Math.min(L,N1):h}:void 0,children:e.jsx("code",{children:m?I2(l):l})}),k&&e.jsx("button",{type:"button",className:"ui-tcl__more","aria-expanded":g,onClick:()=>$(!g),children:g?"Show less":"Show all"})]})}function $2({text:t,label:a}){const[h,l]=n.useState(!1);return n.useEffect(()=>{if(!h)return;const m=window.setTimeout(()=>l(!1),1400);return()=>window.clearTimeout(m)},[h]),e.jsxs("button",{type:"button",className:"ui-tcl__copy","data-copied":h||void 0,"aria-label":h?"Copied":`Copy ${a}`,title:h?"Copied":`Copy ${a}`,onClick:()=>F2(t).then(m=>m&&l(!0)),children:[e.jsxs("svg",{className:"ui-tcl__copy-icon",viewBox:"0 0 16 16","aria-hidden":"true",children:[e.jsx("rect",{x:"5.25",y:"5.25",width:"8",height:"8",rx:"2"}),e.jsx("path",{d:"M10.75 5.25v-1a1.5 1.5 0 0 0-1.5-1.5h-4.5a2 2 0 0 0-2 2v4.5a1.5 1.5 0 0 0 1.5 1.5h1"})]}),e.jsx("svg",{className:"ui-tcl__copy-done",viewBox:"0 0 16 16","aria-hidden":"true",children:e.jsx("path",{d:"M3.5 8.4 6.6 11.3 12.5 4.9",pathLength:1})})]})}function A2(){return e.jsxs("svg",{className:"ui-tcl__spinner",viewBox:"0 0 16 16","aria-hidden":"true",children:[e.jsx("circle",{cx:"8",cy:"8",r:"5.75"}),e.jsx("path",{d:"M8 2.25a5.75 5.75 0 0 1 5.75 5.75"})]})}function T1(){return e.jsxs("svg",{className:"ui-tcl__err",viewBox:"0 0 16 16","aria-hidden":"true",children:[e.jsx("circle",{cx:"8",cy:"8",r:"6"}),e.jsx("path",{d:"M8 5v3.4M8 10.9v.1"})]})}function C1(){return e.jsx("svg",{className:"ui-tcl__chevron",viewBox:"0 0 16 16","aria-hidden":"true",children:e.jsx("path",{d:"M4.5 6.25 8 9.75l3.5-3.5"})})}function $1(){return e.jsx("svg",{viewBox:"0 0 16 16",children:e.jsx("path",{d:"M10.2 2.4a3.5 3.5 0 0 0-4.3 4.6L2.6 10.3a1.4 1.4 0 0 0 2 2L7.9 9a3.5 3.5 0 0 0 4.6-4.3l-2 2-1.6-.4-.4-1.6 1.7-2.3Z"})})}function A1(t,a,h){const l=n.useRef(null),m=n.useRef(0),[I,g]=n.useState(null);return n.useEffect(()=>{if(!t){l.current!==null&&(m.current+=Date.now()-l.current,l.current=null,g(m.current));return}h||(m.current=0),l.current=a??Date.now();const $=()=>g(m.current+Date.now()-(l.current??Date.now()));$();const L=window.setInterval($,100);return()=>window.clearInterval(L)},[t,a,h]),I}function E1(t,a){if(!a&&t<1e3)return`${Math.max(1,Math.round(t))}ms`;if(t<6e4)return`${(Math.floor(t/100)/10).toFixed(1)}s`;const h=Math.floor(t/1e3);if(h<3600)return`${Math.floor(h/60)}m ${String(h%60).padStart(2,"0")}s`;const l=Math.floor(h/3600);return l<24?`${l}h ${String(Math.floor(h/60)%60).padStart(2,"0")}m`:`${Math.floor(l/24)}d ${l%24}h`}function E2(t){if(typeof t=="string"){const a=t.trim();if(a.startsWith("{")||a.startsWith("["))try{return{text:JSON.stringify(JSON.parse(a),null,2),json:!0}}catch{}return{text:t,json:!1}}try{const a=JSON.stringify(t,null,2);return a===void 0?{text:String(t),json:!1}:{text:a,json:!0}}catch{return{text:String(t),json:!1}}}const R2=/("(?:[^"\\]|\\.)*")(\s*:)?|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?/g;function I2(t){const a=[],h=new RegExp(R2.source,"g");let l=0,m;for(;m=h.exec(t);){if(m.index>l&&a.push(t.slice(l,m.index)),m[1]&&m[2])a.push(e.jsx("span",{className:"ui-tcl__t-key",children:m[1]},m.index),m[2]);else{const I=m[1]?"str":/^[tfn]/.test(m[0])?"lit":"num";a.push(e.jsx("span",{className:`ui-tcl__t-${I}`,children:m[0]},m.index))}l=m.index+m[0].length}return l<t.length&&a.push(t.slice(l)),a}async function F2(t){try{return await navigator.clipboard.writeText(t),!0}catch{const a=document.createElement("textarea");a.value=t,a.style.cssText="position:fixed;opacity:0",document.body.appendChild(a),a.select();const h=document.execCommand("copy");return a.remove(),h}}const R1=`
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
`;t1("d",Object.freeze(Object.defineProperty({__proto__:null,ToolCallCard:T2,ToolCallGroup:C2},Symbol.toStringTag,{value:"Module"})));const O2=300,B2=120,i1={current:null,warmUntil:0};function D2({content:t,shortcut:a,children:h,side:l="top",align:m="center",offset:I=6,delay:g=500,disabled:$,open:L,onOpenChange:R,className:k}){const N=n.useId(),C=`${N}-tip`,x=`${N}-keys`,E=n.useRef(null),O=n.useRef(null),M=n.useRef(0),T=n.useRef(!1),[P,S]=n.useState(!1),[D,q]=n.useState(!1),[j,B]=n.useState(!1),H=t==null||typeof t=="boolean"||t==="",U=!$&&!H&&(L??P),W=n.useRef(()=>{});W.current=r=>{window.clearTimeout(M.current),L===void 0&&S(r),r!==U&&R?.(r)};const G=n.useRef({close:()=>W.current(!1)}),F=r=>{window.clearTimeout(M.current);const s=E.current;if($||H||T.current||!s||s.getAttribute("aria-expanded")==="true")return;const y=i1.current&&i1.current!==G.current||Date.now()<i1.warmUntil;r||y?(q(!!y),W.current(!0)):M.current=window.setTimeout(()=>{q(!1),W.current(!0)},Math.max(0,g))},w=(r=!1)=>{window.clearTimeout(M.current),r?M.current=window.setTimeout(()=>W.current(!1),B2):W.current(!1)};if(n.useEffect(()=>{if(!U)return;const r=G.current;i1.current&&i1.current!==r&&i1.current.close(),i1.current=r;const s=E.current,y=(s?.getAttribute("aria-label")||s?.textContent||"").trim();return B(typeof t=="string"&&t.trim()===y),()=>{i1.current===r&&(i1.current=null,i1.warmUntil=Date.now()+O2)}},[U]),n.useEffect(()=>()=>window.clearTimeout(M.current),[]),n.useLayoutEffect(()=>{const r=O.current;if(!U||!r)return;P2(r);const s=()=>{const u=E.current;u&&U2(r,u,l,m,I)};s(),window.addEventListener("resize",s),window.addEventListener("scroll",s,!0);const y=typeof ResizeObserver>"u"?null:new ResizeObserver(s);return y?.observe(r),()=>{window.removeEventListener("resize",s),window.removeEventListener("scroll",s,!0),y?.disconnect(),q2(r)}},[U,l,m,I]),n.useEffect(()=>{if(!U)return;const r=s=>{s.key!=="Escape"||s.defaultPrevented||(s.preventDefault(),s.stopPropagation(),T.current=!0,W.current(!1))};return window.addEventListener("keydown",r,!0),()=>window.removeEventListener("keydown",r,!0)},[U]),!n.isValidElement(h))return e.jsx(e.Fragment,{children:h});const f=h.props,p=(r,s)=>f[r]?.(s),i=(r,s)=>y=>{p(r,y),y.defaultPrevented||s(y)},o=[f["aria-describedby"],U&&(j?a?x:null:C)].filter(Boolean).join(" ")||void 0,c=n.cloneElement(h,{ref:r=>{E.current=r;const s=f.ref;typeof s=="function"?s(r):s&&(s.current=r)},"aria-describedby":o,onPointerEnter:i("onPointerEnter",r=>{r.pointerType!=="touch"&&F(!1)}),onPointerLeave:i("onPointerLeave",r=>{T.current=!1,r.pointerType!=="touch"&&w(!0)}),onPointerDown:i("onPointerDown",()=>{T.current=!0,w()}),onClick:i("onClick",()=>{T.current=!0,w()}),onFocus:i("onFocus",r=>{let s=!0;try{s=r.currentTarget.matches(":focus-visible")}catch{}s&&F(!0)}),onBlur:i("onBlur",()=>{T.current=!1,w()})});return e.jsxs(e.Fragment,{children:[c,U&&e.jsxs("span",{ref:O,id:C,role:"tooltip",className:["ui-tipc",k].filter(Boolean).join(" "),popover:"manual","data-side":l,"data-instant":D||void 0,onPointerEnter:()=>window.clearTimeout(M.current),onPointerLeave:()=>w(!0),children:[e.jsx("style",{href:"ui-tooltip-clean",precedence:"default",children:H2}),e.jsx("span",{className:"ui-tipc__text",dir:"auto",children:t}),a&&e.jsx("kbd",{className:"ui-tipc__keys",id:x,children:a})]})]})}function P2(t){"showPopover"in t&&!t.matches(":popover-open")&&t.showPopover()}function q2(t){"hidePopover"in t&&t.isConnected&&t.matches(":popover-open")&&t.hidePopover()}function U2(t,a,h,l,m){const g=a.getBoundingClientRect(),$=document.documentElement.clientWidth||window.innerWidth,L=window.innerHeight,R=t.offsetWidth,k=t.offsetHeight,N={bottom:L-g.bottom-m-8,top:g.top-m-8,right:$-g.right-m-8,left:g.left-m-8},C={top:"bottom",bottom:"top",left:"right",right:"left"};let x=h;N[x]<(x==="top"||x==="bottom"?k:R)&&N[C[x]]>N[x]&&(x=C[x]),(x==="left"||x==="right")&&N[x]<R&&(x=N.top>=k||N.top>=N.bottom?"top":"bottom");const E=getComputedStyle(a).direction==="rtl",O=(x==="top"||x==="bottom")&&E&&l!=="center"?l==="start"?"end":"start":l;let M,T;x==="top"||x==="bottom"?(M=x==="bottom"?g.bottom+m:g.top-m-k,T=O==="start"?g.left:O==="end"?g.right-R:g.left+g.width/2-R/2,T=Math.min(Math.max(8,T),$-8-R)):(T=x==="right"?g.right+m:g.left-m-R,M=O==="start"?g.top:O==="end"?g.bottom-k:g.top+g.height/2-k/2,M=Math.min(Math.max(8,M),Math.max(8,L-8-k))),t.style.top=`${Math.round(M)}px`,t.style.left=`${Math.round(T)}px`,t.dataset.side=x}const H2=`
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
`;t1("e",Object.freeze(Object.defineProperty({__proto__:null,Tooltip:D2},Symbol.toStringTag,{value:"Module"})));const W2=300,V2=120,a1={current:null,warmUntil:0};function X2({content:t,shortcut:a,children:h,side:l="top",align:m="center",offset:I=6,delay:g=500,disabled:$,open:L,onOpenChange:R,className:k}){const N=n.useId(),C=`${N}-tip`,x=`${N}-keys`,E=n.useRef(null),O=n.useRef(null),M=n.useRef(0),T=n.useRef(!1),[P,S]=n.useState(!1),[D,q]=n.useState(!1),[j,B]=n.useState(!1),H=t==null||typeof t=="boolean"||t==="",U=!$&&!H&&(L??P),W=n.useRef(()=>{});W.current=r=>{window.clearTimeout(M.current),L===void 0&&S(r),r!==U&&R?.(r)};const G=n.useRef({close:()=>W.current(!1)}),F=r=>{window.clearTimeout(M.current);const s=E.current;if($||H||T.current||!s||s.getAttribute("aria-expanded")==="true")return;const y=a1.current&&a1.current!==G.current||Date.now()<a1.warmUntil;r||y?(q(!!y),W.current(!0)):M.current=window.setTimeout(()=>{q(!1),W.current(!0)},Math.max(0,g))},w=(r=!1)=>{window.clearTimeout(M.current),r?M.current=window.setTimeout(()=>W.current(!1),V2):W.current(!1)};if(n.useEffect(()=>{if(!U)return;const r=G.current;a1.current&&a1.current!==r&&a1.current.close(),a1.current=r;const s=E.current,y=(s?.getAttribute("aria-label")||s?.textContent||"").trim();return B(typeof t=="string"&&t.trim()===y),()=>{a1.current===r&&(a1.current=null,a1.warmUntil=Date.now()+W2)}},[U]),n.useEffect(()=>()=>window.clearTimeout(M.current),[]),n.useLayoutEffect(()=>{const r=O.current;if(!U||!r)return;Y2(r);const s=()=>{const u=E.current;u&&K2(r,u,l,m,I)};s(),window.addEventListener("resize",s),window.addEventListener("scroll",s,!0);const y=typeof ResizeObserver>"u"?null:new ResizeObserver(s);return y?.observe(r),()=>{window.removeEventListener("resize",s),window.removeEventListener("scroll",s,!0),y?.disconnect(),G2(r)}},[U,l,m,I]),n.useEffect(()=>{if(!U)return;const r=s=>{s.key!=="Escape"||s.defaultPrevented||(s.preventDefault(),s.stopPropagation(),T.current=!0,W.current(!1))};return window.addEventListener("keydown",r,!0),()=>window.removeEventListener("keydown",r,!0)},[U]),!n.isValidElement(h))return e.jsx(e.Fragment,{children:h});const f=h.props,p=(r,s)=>f[r]?.(s),i=(r,s)=>y=>{p(r,y),y.defaultPrevented||s(y)},o=[f["aria-describedby"],U&&(j?a?x:null:C)].filter(Boolean).join(" ")||void 0,c=n.cloneElement(h,{ref:r=>{E.current=r;const s=f.ref;typeof s=="function"?s(r):s&&(s.current=r)},"aria-describedby":o,onPointerEnter:i("onPointerEnter",r=>{r.pointerType!=="touch"&&F(!1)}),onPointerLeave:i("onPointerLeave",r=>{T.current=!1,r.pointerType!=="touch"&&w(!0)}),onPointerDown:i("onPointerDown",()=>{T.current=!0,w()}),onClick:i("onClick",()=>{T.current=!0,w()}),onFocus:i("onFocus",r=>{let s=!0;try{s=r.currentTarget.matches(":focus-visible")}catch{}s&&F(!0)}),onBlur:i("onBlur",()=>{T.current=!1,w()})});return e.jsxs(e.Fragment,{children:[c,U&&e.jsxs("span",{ref:O,id:C,role:"tooltip",className:["ui-tip",k].filter(Boolean).join(" "),popover:"manual","data-side":l,"data-instant":D||void 0,onPointerEnter:()=>window.clearTimeout(M.current),onPointerLeave:()=>w(!0),children:[e.jsx("style",{href:"ui-tooltip",precedence:"default",children:Z2}),e.jsx("span",{className:"ui-tip__text",dir:"auto",children:t}),a&&e.jsx("kbd",{className:"ui-tip__keys",id:x,children:a})]})]})}function Y2(t){"showPopover"in t&&!t.matches(":popover-open")&&t.showPopover()}function G2(t){"hidePopover"in t&&t.isConnected&&t.matches(":popover-open")&&t.hidePopover()}function K2(t,a,h,l,m){const g=a.getBoundingClientRect(),$=document.documentElement.clientWidth||window.innerWidth,L=window.innerHeight,R=t.offsetWidth,k=t.offsetHeight,N={bottom:L-g.bottom-m-8,top:g.top-m-8,right:$-g.right-m-8,left:g.left-m-8},C={top:"bottom",bottom:"top",left:"right",right:"left"};let x=h;N[x]<(x==="top"||x==="bottom"?k:R)&&N[C[x]]>N[x]&&(x=C[x]),(x==="left"||x==="right")&&N[x]<R&&(x=N.top>=k||N.top>=N.bottom?"top":"bottom");const E=getComputedStyle(a).direction==="rtl",O=(x==="top"||x==="bottom")&&E&&l!=="center"?l==="start"?"end":"start":l;let M,T;x==="top"||x==="bottom"?(M=x==="bottom"?g.bottom+m:g.top-m-k,T=O==="start"?g.left:O==="end"?g.right-R:g.left+g.width/2-R/2,T=Math.min(Math.max(8,T),$-8-R)):(T=x==="right"?g.right+m:g.left-m-R,M=O==="start"?g.top:O==="end"?g.bottom-k:g.top+g.height/2-k/2,M=Math.min(Math.max(8,M),Math.max(8,L-8-k))),t.style.top=`${Math.round(M)}px`,t.style.left=`${Math.round(T)}px`,t.dataset.side=x}const Z2=`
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
`;t1("f",Object.freeze(Object.defineProperty({__proto__:null,Tooltip:X2},Symbol.toStringTag,{value:"Module"})));function J2({items:t,expanded:a,defaultExpanded:h,onExpandedChange:l,selected:m,defaultSelected:I=null,onSelect:g,guides:$=!0,emptyText:L="Empty","aria-label":R,"aria-labelledby":k,className:N}){const C=n.useId(),x=n.useRef(null),E=n.useRef(new Map),{roots:O,byId:M}=n.useMemo(()=>Q2(t),[t]),[T,P]=n.useState(()=>Array.isArray(h)?h:[]),S=a!==void 0?Array.isArray(a)?a:[]:T,D=n.useMemo(()=>new Set(S.map(String)),[S]),[q,j]=n.useState(I),B=m!==void 0?m:q,[H,U]=n.useState(null),W=n.useRef(new Set),G=n.useMemo(()=>{const u=[],d=v=>{for(const b of v)u.push(b),b.kids&&D.has(b.id)&&d(b.kids)};return d(O),u},[O,D]),F=G.filter(u=>!u.node.disabled),w=(u,d)=>{if(D.has(u)===d)return;const v=d?[...S,u]:S.filter(b=>String(b)!==u);a===void 0&&P(v),l?.(v)},f=u=>{const d=u.filter(b=>!D.has(b));if(!d.length)return;const v=[...S,...d];a===void 0&&P(v),l?.(v)},p=u=>{u.node.disabled||(m===void 0&&j(u.id),g?.(u.id,u.node))},i=u=>{u&&E.current.get(u)?.focus()},o=(F.find(u=>u.id===H)??F.find(u=>u.id===B)??F[0])?.id;n.useEffect(()=>{const u=document.activeElement;if(!u||!x.current?.contains(u)||u.getAttribute("role")!=="treeitem")return;let d=u.dataset.id;const v=new Set(G.map(b=>b.id));if(!(d&&v.has(d))){for(;d&&!v.has(d);)d=M.get(d)?.parent;d&&i(d)}},[G,M]);const c=n.useRef({text:"",at:0}),r=(u,d)=>{const v=Date.now(),b=c.current;b.text=v-b.at>700?u:b.text+u,b.at=v;const X=b.text.toLocaleLowerCase(),Y=[...X].every(A=>A===X[0]),Q=Y?X[0]:X,K=Y?d+1:d;for(let A=0;A<F.length;A++){const _=F[(K+A+F.length)%F.length];if(String(_.node.label??"").trimStart().toLocaleLowerCase().startsWith(Q))return i(_.id)}},s=u=>{const d=u.target;if(d.getAttribute("role")!=="treeitem"||u.ctrlKey||u.metaKey||u.altKey)return;const v=M.get(d.dataset.id??"");if(!v)return;const b=F.indexOf(v),X=x.current?getComputedStyle(x.current).direction==="rtl":!1,Y=X?"ArrowLeft":"ArrowRight",Q=X?"ArrowRight":"ArrowLeft",K=v.kids!==null&&D.has(v.id);let A=!0;switch(u.key){case"ArrowDown":i(F[b+1]?.id);break;case"ArrowUp":i(b>0?F[b-1].id:void 0);break;case"Home":i(F[0]?.id);break;case"End":i(F[F.length-1]?.id);break;case Y:v.kids&&!v.node.disabled&&(K?i(v.kids.find(_=>!_.node.disabled)?.id):w(v.id,!0));break;case Q:K?w(v.id,!1):i(v.parent??void 0);break;case"Enter":p(v),v.kids&&!v.node.disabled&&w(v.id,!K);break;case" ":p(v);break;case"*":{const _=v.parent?M.get(v.parent)?.kids??[]:O;f(_.filter(z=>z.kids&&!z.node.disabled).map(z=>z.id));break}default:u.key.length===1&&/\S/.test(u.key)?r(u.key,b):A=!1}A&&u.preventDefault()},y=u=>u.map(d=>{const v=d.kids!==null,b=v&&D.has(d.id);b&&W.current.add(d.id);const X=!!d.node.disabled,Y=`${C}-l${d.n}`,Q=`${C}-m${d.n}`,K=b&&d.node.openIcon!=null?d.node.openIcon:d.node.icon;return e.jsxs("li",{ref:A=>{A?E.current.set(d.id,A):E.current.delete(d.id)},role:"treeitem",className:"ui-tvc__item","data-id":d.id,"aria-level":d.depth+1,"aria-posinset":d.pos,"aria-setsize":d.size,"aria-expanded":v?b:void 0,"aria-selected":d.id===B,"aria-disabled":X||void 0,"aria-labelledby":Y,"aria-describedby":d.node.meta!=null?Q:void 0,tabIndex:d.id===o?0:-1,onFocus:A=>{A.target===A.currentTarget&&U(d.id)},children:[e.jsxs("div",{className:"ui-tvc__row",style:{"--ui-tvc-d":d.depth},onMouseDown:X?A=>A.preventDefault():void 0,onClick:()=>{X||(p(d),v&&w(d.id,!b))},children:[e.jsx("span",{className:"ui-tvc__chev","aria-hidden":"true",onClick:v?A=>{A.stopPropagation(),X||w(d.id,!b)}:void 0,children:v&&e.jsx(ee,{})}),K!=null&&e.jsx("span",{className:"ui-tvc__icon","aria-hidden":"true",children:K}),e.jsx("span",{className:"ui-tvc__label",id:Y,dir:"auto",title:d.node.label,children:d.node.label}),d.node.meta!=null&&e.jsx("span",{className:"ui-tvc__meta",id:Q,dir:"auto",children:d.node.meta})]}),v&&e.jsx("div",{className:"ui-tvc__fold","data-open":b||void 0,children:e.jsx("ul",{role:"group",className:"ui-tvc__group",style:{"--ui-tvc-d":d.depth+1},children:(b||W.current.has(d.id))&&(d.kids.length?y(d.kids):e.jsx("li",{role:"none",className:"ui-tvc__empty",style:{"--ui-tvc-d":d.depth+1},children:L}))})})]},d.id)});return e.jsxs("ul",{ref:x,role:"tree","aria-label":R,"aria-labelledby":k,className:["ui-tvc",N].filter(Boolean).join(" "),"data-guides":$||void 0,onKeyDown:s,children:[e.jsx("style",{href:"ui-tree-view-clean",precedence:"default",children:te}),y(O)]})}function Q2(t){const a=new Map;let h=0;const l=(m,I,g)=>{const $=[];for(const L of Array.isArray(m)?m:[]){if(!L||L.id==null)continue;const R=String(L.id);if(a.has(R))continue;const k={node:L,id:R,n:h++,depth:I,parent:g,pos:0,size:0,kids:null};a.set(R,k),$.push(k)}return $.forEach((L,R)=>{L.pos=R+1,L.size=$.length,L.kids=Array.isArray(L.node.children)?l(L.node.children,I+1,L.id):null}),$};return{roots:l(t,0,null),byId:a}}const ee=()=>e.jsx("svg",{width:"12",height:"12",viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:e.jsx("path",{d:"M9 6c0 0 6 4.42 6 6s-6 6-6 6",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})}),te=`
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
`;t1("g",Object.freeze(Object.defineProperty({__proto__:null,TreeView:J2},Symbol.toStringTag,{value:"Module"})));function ie({items:t,expanded:a,defaultExpanded:h,onExpandedChange:l,selected:m,defaultSelected:I=null,onSelect:g,guides:$=!0,emptyText:L="Empty","aria-label":R,"aria-labelledby":k,className:N}){const C=n.useId(),x=n.useRef(null),E=n.useRef(new Map),{roots:O,byId:M}=n.useMemo(()=>ae(t),[t]),[T,P]=n.useState(()=>Array.isArray(h)?h:[]),S=a!==void 0?Array.isArray(a)?a:[]:T,D=n.useMemo(()=>new Set(S.map(String)),[S]),[q,j]=n.useState(I),B=m!==void 0?m:q,[H,U]=n.useState(null),W=n.useRef(new Set),G=n.useMemo(()=>{const u=[],d=v=>{for(const b of v)u.push(b),b.kids&&D.has(b.id)&&d(b.kids)};return d(O),u},[O,D]),F=G.filter(u=>!u.node.disabled),w=(u,d)=>{if(D.has(u)===d)return;const v=d?[...S,u]:S.filter(b=>String(b)!==u);a===void 0&&P(v),l?.(v)},f=u=>{const d=u.filter(b=>!D.has(b));if(!d.length)return;const v=[...S,...d];a===void 0&&P(v),l?.(v)},p=u=>{u.node.disabled||(m===void 0&&j(u.id),g?.(u.id,u.node))},i=u=>{u&&E.current.get(u)?.focus()},o=(F.find(u=>u.id===H)??F.find(u=>u.id===B)??F[0])?.id;n.useEffect(()=>{const u=document.activeElement;if(!u||!x.current?.contains(u)||u.getAttribute("role")!=="treeitem")return;let d=u.dataset.id;const v=new Set(G.map(b=>b.id));if(!(d&&v.has(d))){for(;d&&!v.has(d);)d=M.get(d)?.parent;d&&i(d)}},[G,M]);const c=n.useRef({text:"",at:0}),r=(u,d)=>{const v=Date.now(),b=c.current;b.text=v-b.at>700?u:b.text+u,b.at=v;const X=b.text.toLocaleLowerCase(),Y=[...X].every(A=>A===X[0]),Q=Y?X[0]:X,K=Y?d+1:d;for(let A=0;A<F.length;A++){const _=F[(K+A+F.length)%F.length];if(String(_.node.label??"").trimStart().toLocaleLowerCase().startsWith(Q))return i(_.id)}},s=u=>{const d=u.target;if(d.getAttribute("role")!=="treeitem"||u.ctrlKey||u.metaKey||u.altKey)return;const v=M.get(d.dataset.id??"");if(!v)return;const b=F.indexOf(v),X=x.current?getComputedStyle(x.current).direction==="rtl":!1,Y=X?"ArrowLeft":"ArrowRight",Q=X?"ArrowRight":"ArrowLeft",K=v.kids!==null&&D.has(v.id);let A=!0;switch(u.key){case"ArrowDown":i(F[b+1]?.id);break;case"ArrowUp":i(b>0?F[b-1].id:void 0);break;case"Home":i(F[0]?.id);break;case"End":i(F[F.length-1]?.id);break;case Y:v.kids&&!v.node.disabled&&(K?i(v.kids.find(_=>!_.node.disabled)?.id):w(v.id,!0));break;case Q:K?w(v.id,!1):i(v.parent??void 0);break;case"Enter":p(v),v.kids&&!v.node.disabled&&w(v.id,!K);break;case" ":p(v);break;case"*":{const _=v.parent?M.get(v.parent)?.kids??[]:O;f(_.filter(z=>z.kids&&!z.node.disabled).map(z=>z.id));break}default:u.key.length===1&&/\S/.test(u.key)?r(u.key,b):A=!1}A&&u.preventDefault()},y=u=>u.map(d=>{const v=d.kids!==null,b=v&&D.has(d.id);b&&W.current.add(d.id);const X=!!d.node.disabled,Y=`${C}-l${d.n}`,Q=`${C}-m${d.n}`,K=b&&d.node.openIcon!=null?d.node.openIcon:d.node.icon;return e.jsxs("li",{ref:A=>{A?E.current.set(d.id,A):E.current.delete(d.id)},role:"treeitem",className:"ui-tv__item","data-id":d.id,"aria-level":d.depth+1,"aria-posinset":d.pos,"aria-setsize":d.size,"aria-expanded":v?b:void 0,"aria-selected":d.id===B,"aria-disabled":X||void 0,"aria-labelledby":Y,"aria-describedby":d.node.meta!=null?Q:void 0,tabIndex:d.id===o?0:-1,onFocus:A=>{A.target===A.currentTarget&&U(d.id)},children:[e.jsxs("div",{className:"ui-tv__row",style:{"--ui-tv-d":d.depth},onMouseDown:X?A=>A.preventDefault():void 0,onClick:()=>{X||(p(d),v&&w(d.id,!b))},children:[e.jsx("span",{className:"ui-tv__chev","aria-hidden":"true",onClick:v?A=>{A.stopPropagation(),X||w(d.id,!b)}:void 0,children:v&&e.jsx(re,{})}),K!=null&&e.jsx("span",{className:"ui-tv__icon","aria-hidden":"true",children:K}),e.jsx("span",{className:"ui-tv__label",id:Y,dir:"auto",title:d.node.label,children:d.node.label}),d.node.meta!=null&&e.jsx("span",{className:"ui-tv__meta",id:Q,dir:"auto",children:d.node.meta})]}),v&&e.jsx("div",{className:"ui-tv__fold","data-open":b||void 0,children:e.jsx("ul",{role:"group",className:"ui-tv__group",style:{"--ui-tv-d":d.depth+1},children:(b||W.current.has(d.id))&&(d.kids.length?y(d.kids):e.jsx("li",{role:"none",className:"ui-tv__empty",style:{"--ui-tv-d":d.depth+1},children:L}))})})]},d.id)});return e.jsxs("ul",{ref:x,role:"tree","aria-label":R,"aria-labelledby":k,className:["ui-tv",N].filter(Boolean).join(" "),"data-guides":$||void 0,onKeyDown:s,children:[e.jsx("style",{href:"ui-tree-view",precedence:"default",children:ne}),y(O)]})}function ae(t){const a=new Map;let h=0;const l=(m,I,g)=>{const $=[];for(const L of Array.isArray(m)?m:[]){if(!L||L.id==null)continue;const R=String(L.id);if(a.has(R))continue;const k={node:L,id:R,n:h++,depth:I,parent:g,pos:0,size:0,kids:null};a.set(R,k),$.push(k)}return $.forEach((L,R)=>{L.pos=R+1,L.size=$.length,L.kids=Array.isArray(L.node.children)?l(L.node.children,I+1,L.id):null}),$};return{roots:l(t,0,null),byId:a}}const re=()=>e.jsx("svg",{width:"12",height:"12",viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:e.jsx("path",{d:"M9 6c0 0 6 4.42 6 6s-6 6-6 6",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})}),ne=`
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
`;t1("h",Object.freeze(Object.defineProperty({__proto__:null,TreeView:ie},Symbol.toStringTag,{value:"Module"})));const I1=22,x1=420,F1=700,oe=160,O1=2600,se=600;function ce({prompt:t="Build a team to work my inbound pipeline",members:a,className:h,label:l}){const m="ui-atm"+n.useId().replace(/[^a-zA-Z0-9_-]/g,""),[I,g]=n.useState(0),[$,L]=n.useState("typing");n.useEffect(()=>{if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){g(t.length),L("team");return}const k=[],N=(x,E)=>k.push(window.setTimeout(x,E)),C=()=>{L("typing"),g(0);for(let O=1;O<=t.length;O++)N(()=>g(O),500+O*I1);const x=500+t.length*I1;N(()=>L("sent"),x+x1),N(()=>L("team"),x+x1+F1*.55);const E=x+x1+F1+oe*3+500;N(()=>L("reset"),E+O1),N(C,E+O1+se)};return C(),()=>k.forEach(x=>window.clearTimeout(x))},[t]);const R=["M300 110C300 162 102 152 102 196","M300 110V196","M300 110C300 162 498 152 498 196"];return e.jsxs("div",{className:["ui-atm",h].filter(Boolean).join(" "),"data-phase":$,role:"img","aria-label":l??`A prompt – “${t}” – builds a team of three agents: ${a.map(k=>k.role).join(", ")}`,children:[e.jsx("style",{href:"ui-agent-team",precedence:"default",children:ue}),e.jsxs("svg",{className:"ui-atm-lines",viewBox:"0 0 600 400","aria-hidden":"true",children:[e.jsx("defs",{children:R.map((k,N)=>e.jsx("mask",{id:`${m}-reveal-${N}`,maskUnits:"userSpaceOnUse",x:"0",y:"0",width:"600",height:"400",children:e.jsx("path",{className:"ui-atm-reveal",d:k,pathLength:1})},N))}),R.map((k,N)=>e.jsx("path",{className:"ui-atm-line",d:k,mask:`url(#${m}-reveal-${N})`},N))]}),e.jsx("div",{className:"ui-atm-halo","aria-hidden":"true"}),e.jsxs("div",{className:"ui-atm-prompt","aria-hidden":"true",children:[e.jsx("span",{className:"ui-atm-text",children:e.jsxs("bdi",{className:"ui-atm-typed",children:[t.slice(0,I),e.jsx("span",{className:"ui-atm-caret"})]})}),e.jsx("span",{className:"ui-atm-send",children:e.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:e.jsx("path",{d:"M12 18.5v-13M6.5 11 12 5.5l5.5 5.5"})})})]}),a.map((k,N)=>e.jsxs("div",{className:"ui-atm-agent",style:{left:`calc(${102+N*198} * var(--u))`,"--i":N},"aria-hidden":"true",children:[e.jsxs("div",{className:"ui-atm-node",children:[e.jsx("span",{className:"ui-atm-face",children:e.jsx("img",{src:k.avatar,alt:"",draggable:!1})}),e.jsx("span",{className:"ui-atm-dot"})]}),e.jsxs("div",{className:"ui-atm-role",children:[k.tools&&k.tools.length>0&&e.jsx("span",{className:"ui-atm-tools",children:k.tools.slice(0,2).map(C=>e.jsx("span",{className:"ui-atm-tool",children:le[C]},C))}),e.jsx("span",{children:k.role})]})]},N))]})}const s1=({children:t})=>e.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:t}),le={linkedin:e.jsx(s1,{children:e.jsx("svg",{x:"2",y:"2",width:"20",height:"20",viewBox:"0 0 256 256",children:e.jsx("path",{d:"M218.123 218.127h-37.931v-59.403c0-14.165-.253-32.4-19.728-32.4-19.756 0-22.779 15.434-22.779 31.369v60.43h-37.93V95.967h36.413v16.694h.51a39.907 39.907 0 0 1 35.928-19.733c38.445 0 45.533 25.288 45.533 58.186l-.016 67.013ZM56.955 79.27c-12.157.002-22.014-9.852-22.016-22.009-.002-12.157 9.851-22.014 22.008-22.016 12.157-.003 22.014 9.851 22.016 22.008A22.013 22.013 0 0 1 56.955 79.27m18.966 138.858H37.95V95.967h37.97v122.16ZM237.033.018H18.89C8.58-.098.125 8.161-.001 18.471v219.053c.122 10.315 8.576 18.582 18.89 18.474h218.144c10.336.128 18.823-8.139 18.966-18.474V18.454c-.147-10.33-8.635-18.588-18.966-18.453",fill:"#0A66C2"})})}),hubspot:e.jsx(s1,{children:e.jsx("path",{fill:"#FF7A59",d:"M18.164 7.93V5.084a2.198 2.198 0 001.267-1.978v-.067A2.2 2.2 0 0017.238.845h-.067a2.2 2.2 0 00-2.193 2.193v.067a2.196 2.196 0 001.252 1.973l.013.006v2.852a6.22 6.22 0 00-2.969 1.31l.012-.01-7.828-6.095A2.497 2.497 0 104.3 4.656l-.012.006 7.697 5.991a6.176 6.176 0 00-1.038 3.446c0 1.343.425 2.588 1.147 3.607l-.013-.02-2.342 2.343a1.968 1.968 0 00-.58-.095h-.002a2.033 2.033 0 102.033 2.033 1.978 1.978 0 00-.1-.595l.005.014 2.317-2.317a6.247 6.247 0 104.782-11.134l-.036-.005zm-.964 9.378a3.206 3.206 0 113.215-3.207v.002a3.206 3.206 0 01-3.207 3.207z"})}),slack:e.jsx(s1,{children:e.jsx("svg",{x:"2",y:"2",width:"20",height:"20",viewBox:"0 0 2447.6 2452.5",children:e.jsxs("g",{clipRule:"evenodd",fillRule:"evenodd",children:[e.jsx("path",{d:"m897.4 0c-135.3.1-244.8 109.9-244.7 245.2-.1 135.3 109.5 245.1 244.8 245.2h244.8v-245.1c.1-135.3-109.5-245.1-244.9-245.3.1 0 .1 0 0 0m0 654h-652.6c-135.3.1-244.9 109.9-244.8 245.2-.2 135.3 109.4 245.1 244.7 245.3h652.7c135.3-.1 244.9-109.9 244.8-245.2.1-135.4-109.5-245.2-244.8-245.3z",fill:"#36c5f0"}),e.jsx("path",{d:"m2447.6 899.2c.1-135.3-109.5-245.1-244.8-245.2-135.3.1-244.9 109.9-244.8 245.2v245.3h244.8c135.3-.1 244.9-109.9 244.8-245.3zm-652.7 0v-654c.1-135.2-109.4-245-244.7-245.2-135.3.1-244.9 109.9-244.8 245.2v654c-.2 135.3 109.4 245.1 244.7 245.3 135.3-.1 244.9-109.9 244.8-245.3z",fill:"#2eb67d"}),e.jsx("path",{d:"m1550.1 2452.5c135.3-.1 244.9-109.9 244.8-245.2.1-135.3-109.5-245.1-244.8-245.2h-244.8v245.2c-.1 135.2 109.5 245 244.8 245.2zm0-654.1h652.7c135.3-.1 244.9-109.9 244.8-245.2.2-135.3-109.4-245.1-244.7-245.3h-652.7c-135.3.1-244.9 109.9-244.8 245.2-.1 135.4 109.4 245.2 244.7 245.3z",fill:"#ecb22e"}),e.jsx("path",{d:"m0 1553.2c-.1 135.3 109.5 245.1 244.8 245.2 135.3-.1 244.9-109.9 244.8-245.2v-245.2h-244.8c-135.3.1-244.9 109.9-244.8 245.2zm652.7 0v654c-.2 135.3 109.4 245.1 244.7 245.3 135.3-.1 244.9-109.9 244.8-245.2v-653.9c.2-135.3-109.4-245.1-244.7-245.3-135.4 0-244.9 109.8-244.8 245.1 0 0 0 .1 0 0",fill:"#e01e5a"})]})})}),gmail:e.jsx(s1,{children:e.jsx("svg",{x:"2",y:"2",width:"20",height:"20",viewBox:"0 49.4 512 399.42",children:e.jsxs("g",{fill:"none",fillRule:"evenodd",children:[e.jsxs("g",{fillRule:"nonzero",children:[e.jsx("path",{fill:"#4285f4",d:"M34.91 448.818h81.454V251L0 163.727V413.91c0 19.287 15.622 34.91 34.91 34.91z"}),e.jsx("path",{fill:"#34a853",d:"M395.636 448.818h81.455c19.287 0 34.909-15.622 34.909-34.909V163.727L395.636 251z"}),e.jsx("path",{fill:"#fbbc04",d:"M395.636 99.727V251L512 163.727v-46.545c0-43.142-49.25-67.782-83.782-41.891z"})]}),e.jsx("path",{fill:"#ea4335",d:"M116.364 251V99.727L256 204.455 395.636 99.727V251L256 355.727z"}),e.jsx("path",{fill:"#c5221f",fillRule:"nonzero",d:"M0 117.182v46.545L116.364 251V99.727L83.782 75.291C49.25 49.4 0 74.04 0 117.18z"})]})})}),salesforce:e.jsx(s1,{children:e.jsxs("svg",{x:"1",y:"1",width:"22",height:"22",viewBox:".5 .5 999 699.242",children:[e.jsx("path",{fill:"#00A1E0",d:"M416.224 76.763c32.219-33.57 77.074-54.391 126.682-54.391 65.946 0 123.48 36.772 154.12 91.361 26.626-11.896 56.098-18.514 87.106-18.514 118.94 0 215.368 97.268 215.368 217.247 0 119.993-96.428 217.261-215.368 217.261a213.735 213.735 0 0 1-42.422-4.227c-26.981 48.128-78.397 80.646-137.412 80.646-24.705 0-48.072-5.706-68.877-15.853-27.352 64.337-91.077 109.448-165.348 109.448-77.344 0-143.261-48.939-168.563-117.574-11.057 2.348-22.513 3.572-34.268 3.572C75.155 585.74.5 510.317.5 417.262c0-62.359 33.542-116.807 83.378-145.937-10.26-23.608-15.967-49.665-15.967-77.06C67.911 87.25 154.79.5 261.948.5c62.914 0 118.827 29.913 154.276 76.263"}),e.jsx("path",{fill:"#FFF",d:"M145.196 363.11c-.626 1.637.228 1.979.427 2.263 1.878 1.366 3.786 2.349 5.707 3.444 10.189 5.407 19.81 6.986 29.871 6.986 20.492 0 33.214-10.9 33.214-28.447v-.341c0-16.224-14.358-22.115-27.835-26.37l-1.75-.569c-10.161-3.302-18.927-6.147-18.927-12.836v-.355c0-5.721 5.123-9.934 13.064-9.934 8.823 0 19.297 2.932 26.042 6.66 0 0 1.978 1.281 2.704-.64.398-1.025 3.814-10.218 4.17-11.214.384-1.082-.299-1.879-.996-2.306-7.699-4.682-18.344-7.884-29.358-7.884l-2.049.014c-18.756 0-31.848 11.328-31.848 27.565v.342c0 17.119 14.444 22.669 27.978 26.54l2.177.669c9.862 3.031 18.358 5.635 18.358 12.58v.342c0 6.347-5.521 11.071-14.43 11.071-3.458 0-14.487-.071-26.398-7.6-1.438-.84-2.277-1.451-3.387-2.12-.583-.37-2.049-1.011-2.689.925l-4.045 11.215zm299.998 0c-.626 1.637.228 1.979.427 2.263 1.878 1.366 3.786 2.349 5.706 3.444 10.189 5.407 19.811 6.986 29.871 6.986 20.492 0 33.215-10.9 33.215-28.447v-.341c0-16.224-14.359-22.115-27.836-26.37l-1.75-.569c-10.161-3.302-18.928-6.147-18.928-12.836v-.355c0-5.721 5.123-9.934 13.064-9.934 8.823 0 19.297 2.932 26.043 6.66 0 0 1.978 1.281 2.703-.64.398-1.025 3.814-10.218 4.17-11.214.385-1.082-.299-1.879-.996-2.306-7.699-4.682-18.344-7.884-29.358-7.884l-2.05.014c-18.756 0-31.848 11.328-31.848 27.565v.342c0 17.119 14.444 22.669 27.978 26.54l2.177.669c9.862 3.031 18.373 5.635 18.373 12.58v.342c0 6.347-5.536 11.071-14.445 11.071-3.457 0-14.486-.071-26.397-7.6-1.438-.84-2.291-1.423-3.372-2.12-.371-.242-2.107-.911-2.705.925l-4.042 11.215zm204.801-34.37c0 9.919-1.85 17.731-5.493 23.253-3.601 5.465-9.051 8.126-16.649 8.126-7.613 0-13.035-2.647-16.579-8.126-3.587-5.507-5.407-13.334-5.407-23.253 0-9.904 1.82-17.703 5.407-23.168 3.544-5.407 8.966-8.04 16.579-8.04 7.599 0 13.049 2.633 16.664 8.04 3.629 5.464 5.478 13.263 5.478 23.168m17.106-18.386c-1.68-5.679-4.298-10.688-7.784-14.857-3.487-4.184-7.898-7.542-13.136-9.99-5.223-2.433-11.398-3.671-18.328-3.671-6.945 0-13.121 1.238-18.344 3.671-5.237 2.448-9.648 5.807-13.149 9.99-3.472 4.184-6.091 9.193-7.784 14.857-1.665 5.649-2.505 11.825-2.505 18.386s.84 12.751 2.505 18.386c1.693 5.664 4.298 10.674 7.799 14.857 3.486 4.184 7.912 7.528 13.135 9.904 5.236 2.377 11.398 3.586 18.344 3.586 6.93 0 13.092-1.209 18.328-3.586 5.223-2.376 9.648-5.721 13.136-9.904 3.486-4.17 6.104-9.179 7.784-14.857 1.68-5.649 2.519-11.84 2.519-18.386s-.841-12.737-2.52-18.386m140.467 47.116c-.569-1.665-2.177-1.039-2.177-1.039-2.49.954-5.138 1.836-7.955 2.277-2.861.44-6.006.669-9.379.669-8.281 0-14.856-2.462-19.566-7.329-4.725-4.867-7.372-12.736-7.344-23.381.029-9.691 2.362-16.978 6.561-22.527 4.17-5.521 10.517-8.354 18.984-8.354 7.059 0 12.438.811 18.072 2.59 0 0 1.352.583 1.992-1.181 1.494-4.156 2.604-7.13 4.198-11.698.456-1.295-.654-1.85-1.053-2.007-2.22-.868-7.457-2.276-11.413-2.874-3.7-.569-8.026-.868-12.836-.868-7.188 0-13.591 1.224-19.069 3.672-5.465 2.433-10.104 5.791-13.775 9.976-3.672 4.184-6.461 9.192-8.325 14.856-1.85 5.649-2.789 11.854-2.789 18.415 0 14.188 3.828 25.657 11.385 34.054 7.57 8.425 18.941 12.708 33.77 12.708 8.766 0 17.76-1.778 24.221-4.326 0 0 1.238-.598.697-2.034l-4.199-11.599zm29.929-38.232c.811-5.507 2.334-10.09 4.682-13.661 3.544-5.422 8.951-8.396 16.551-8.396s12.623 2.988 16.223 8.396c2.391 3.571 3.43 8.354 3.843 13.661h-41.299zm57.592-12.111c-1.451-5.479-5.052-11.015-7.414-13.548-3.729-4.013-7.371-6.816-10.986-8.382-4.725-2.021-10.389-3.358-16.593-3.358-7.229 0-13.79 1.21-19.112 3.714-5.336 2.505-9.818 5.921-13.334 10.176-3.516 4.24-6.162 9.292-7.842 15.027-1.693 5.707-2.547 11.926-2.547 18.485 0 6.675.883 12.894 2.633 18.486 1.765 5.636 4.582 10.602 8.396 14.714 3.799 4.142 8.695 7.387 14.558 9.648 5.821 2.249 12.894 3.416 21.019 3.401 16.722-.057 25.53-3.785 29.159-5.792.641-.355 1.253-.981.483-2.774l-3.785-10.603c-.568-1.579-2.177-.996-2.177-.996-4.142 1.537-10.032 4.298-23.766 4.27-8.979-.014-15.64-2.661-19.81-6.803-4.283-4.24-6.375-10.474-6.745-19.268l57.905.057s1.522-.028 1.68-1.509c.057-.624 1.993-11.895-1.722-24.945m-521.327 12.111c.825-5.507 2.334-10.09 4.682-13.661 3.543-5.422 8.951-8.396 16.55-8.396s12.623 2.988 16.237 8.396c2.376 3.571 3.415 8.354 3.828 13.661h-41.297zm57.577-12.111c-1.451-5.479-5.037-11.015-7.399-13.548-3.729-4.013-7.372-6.816-10.986-8.382-4.725-2.021-10.388-3.358-16.593-3.358-7.215 0-13.79 1.21-19.112 3.714-5.336 2.505-9.819 5.921-13.334 10.176-3.515 4.24-6.162 9.292-7.841 15.027-1.679 5.707-2.547 11.926-2.547 18.485 0 6.675.882 12.894 2.633 18.486 1.765 5.636 4.583 10.602 8.396 14.714 3.8 4.142 8.695 7.387 14.558 9.648 5.821 2.249 12.893 3.416 21.019 3.401 16.721-.057 25.53-3.785 29.159-5.792.641-.355 1.252-.981.484-2.774l-3.771-10.603c-.584-1.579-2.191-.996-2.191-.996-4.141 1.537-10.019 4.298-23.78 4.27-8.965-.014-15.625-2.661-19.795-6.803-4.284-4.24-6.375-10.474-6.746-19.268l57.905.057s1.522-.028 1.679-1.509c.055-.624 1.99-11.895-1.738-24.945m-182.738 50.026c-2.263-1.808-2.576-2.263-3.344-3.43-1.139-1.779-1.722-4.312-1.722-7.528 0-5.095 1.679-8.752 5.166-11.214-.042.015 4.981-4.34 16.792-4.184 8.296.114 15.71 1.338 15.71 1.338v26.327h.014s-7.357 1.579-15.639 2.077c-11.783.712-17.02-3.4-16.977-3.386m23.039-40.686c-2.348-.171-5.394-.271-9.037-.271-4.966 0-9.762.626-14.259 1.836-4.525 1.209-8.595 3.103-12.096 5.606a27.927 27.927 0 0 0-8.396 9.549c-2.049 3.814-3.088 8.311-3.088 13.349 0 5.123.882 9.577 2.647 13.221 1.765 3.657 4.312 6.702 7.556 9.051 3.216 2.348 7.187 4.069 11.797 5.108 4.54 1.039 9.691 1.565 15.327 1.565 5.934 0 11.854-.483 17.589-1.466 5.678-.968 12.651-2.377 14.586-2.817a146.25 146.25 0 0 0 4.056-1.039c1.438-.355 1.324-1.893 1.324-1.893l-.029-52.952c0-11.613-3.102-20.223-9.207-25.559-6.077-5.322-15.028-8.013-26.597-8.013-4.341 0-11.328.599-15.512 1.438 0 0-12.651 2.448-17.86 6.518 0 0-1.138.712-.512 2.306l4.099 11.015c.512 1.423 1.893.939 1.893.939s.441-.171.954-.47c11.143-6.062 25.231-5.877 25.231-5.877 6.262 0 11.072 1.252 14.316 3.742 3.159 2.419 4.767 6.076 4.767 13.789v2.448c-4.981-.711-9.549-1.123-9.549-1.123m467.029-29.836c.44-1.31-.484-1.936-.869-2.078-.981-.384-5.905-1.423-9.705-1.665-7.271-.441-11.312.783-14.928 2.405-3.586 1.622-7.57 4.24-9.791 7.215v-7.044c0-.982-.697-1.765-1.665-1.765h-14.843c-.967 0-1.664.782-1.664 1.765v86.366c0 .968.797 1.765 1.764 1.765h15.213a1.76 1.76 0 0 0 1.75-1.765v-43.147c0-5.792.641-11.569 1.922-15.198 1.252-3.587 2.96-6.461 5.066-8.525 2.12-2.049 4.525-3.486 7.158-4.297 2.689-.826 5.663-1.096 7.77-1.096 3.031 0 6.361.782 6.361.782 1.109.128 1.736-.555 2.105-1.565.997-2.647 3.815-10.574 4.356-12.153"}),e.jsx("path",{fill:"#FFF",d:"M595.874 246.603c-1.85-.569-3.529-.954-5.721-1.366-2.221-.398-4.867-.598-7.869-.598-10.475 0-18.729 2.96-24.52 8.794-5.764 5.807-9.678 14.644-11.642 26.271l-.712 3.913h-13.148s-1.594-.057-1.936 1.68l-2.148 12.053c-.157 1.139.342 1.864 1.878 1.864h12.794l-12.979 72.463c-1.011 5.835-2.178 10.631-3.473 14.273-1.267 3.587-2.504 6.276-4.041 8.24-1.48 1.879-2.875 3.273-5.295 4.084-1.992.669-4.297.982-6.816.982-1.395 0-3.258-.229-4.639-.513-1.366-.271-2.092-.569-3.131-1.011 0 0-1.494-.568-2.092.926-.47 1.238-3.885 10.615-4.298 11.769-.398 1.152.171 2.049.896 2.319 1.708.598 2.974.996 5.294 1.551 3.217.755 5.934.797 8.481.797 5.322 0 10.189-.754 14.217-2.205 4.042-1.466 7.57-4.014 10.701-7.457 3.373-3.729 5.493-7.628 7.515-12.964 2.006-5.266 3.729-11.812 5.094-19.439l13.05-73.815h19.069s1.607.057 1.936-1.693l2.162-12.039c.143-1.152-.341-1.864-1.893-1.864h-18.514c.1-.412.939-6.931 3.06-13.063.911-2.604 2.618-4.725 4.056-6.177 1.424-1.423 3.06-2.433 4.854-3.017 1.835-.598 3.928-.882 6.219-.882 1.736 0 3.457.199 4.752.469 1.793.385 2.49.584 2.961.727 1.893.569 2.148.014 2.519-.896l4.426-12.153c.455-1.312-.669-1.867-1.067-2.023m-258.68 125.231c0 .968-.697 1.751-1.665 1.751h-15.355c-.968 0-1.651-.783-1.651-1.751v-123.58c0-.967.683-1.75 1.651-1.75h15.355c.968 0 1.665.783 1.665 1.75v123.58z"})]})})},ue=`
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
`;t1("i",Object.freeze(Object.defineProperty({__proto__:null,AgentTeam:ce},Symbol.toStringTag,{value:"Module"})));const de=7,w1=110;function me({items:t,index:a,defaultIndex:h,onIndexChange:l,onSelect:m,itemWidth:I=280,itemHeight:g=280,angle:$=50,reflection:L=!0,caption:R=!0,renderCaption:k,controls:N=!0,ticks:C=!0,sound:x=!1,"aria-label":E="Cover flow",className:O}){const M=t.length,T=Math.max(M-1,0),S=(_=>Math.min(Math.max(_,0),T))(a??h??Math.floor(T/2)),[D,q]=n.useState(S),[j,B]=n.useState(1),[H,U]=n.useState(1),W=n.useRef(null),G=n.useRef([]),F=n.useRef({pos:S,target:S,vel:0,raf:0,last:0,active:S}),w=n.useRef({angle:$,scale:H,itemWidth:I,onIndexChange:l,sound:x,count:M});w.current={angle:$,scale:H,itemWidth:I,onIndexChange:l,sound:x,count:M};const f=n.useRef(!1);n.useEffect(()=>{const _=window.matchMedia("(prefers-reduced-motion: reduce)");f.current=_.matches;const z=()=>f.current=_.matches;return _.addEventListener("change",z),()=>_.removeEventListener("change",z)},[]);const p=n.useRef(null),i=()=>{const _=p.current;if(!_||_.state!=="running")return;const z=_.currentTime,V=_.createOscillator(),Z=_.createGain();V.type="triangle",V.frequency.setValueAtTime(2200,z),V.frequency.exponentialRampToValueAtTime(900,z+.03),Z.gain.setValueAtTime(1e-4,z),Z.gain.exponentialRampToValueAtTime(.05,z+.004),Z.gain.exponentialRampToValueAtTime(1e-4,z+.045),V.connect(Z).connect(_.destination),V.start(z),V.stop(z+.05)},o=()=>{if(!w.current.sound)return;const _=window.AudioContext??window.webkitAudioContext;!p.current&&_&&(p.current=new _),p.current?.state==="suspended"&&p.current.resume()};n.useEffect(()=>()=>{p.current?.close()},[]);const c=n.useCallback(()=>{const{pos:_}=F.current,{angle:z,scale:V,itemWidth:Z}=w.current,J=Z*.78*V,e1=Z*.27*V,m1=Z*.7*V;G.current.forEach((o1,Ne)=>{if(!o1)return;const p1=Ne-_,l1=Math.abs(p1);if(l1>de+1){o1.style.visibility="hidden";return}const u1=Math.min(l1,1),H1=Math.sign(p1),Se=H1*(u1*J+Math.max(l1-1,0)*e1);o1.style.visibility="";const Te=1-u1*.08-Math.min(Math.max(l1-1,0),4)*.015;o1.style.transform=`translate3d(${Se}px, 0, ${-u1*m1}px) rotateY(${-H1*u1*z}deg) scale(${Te.toFixed(4)})`,o1.style.zIndex=String(1e3-Math.round(l1*10)),o1.style.setProperty("--ui-cf-t",u1.toFixed(3)),o1.style.setProperty("--ui-cf-d",Math.min(Math.max(p1,-1.5),1.5).toFixed(3)),o1.dataset.side=p1<0?"left":"right"});const r1=Math.round(Math.min(Math.max(_,0),w.current.count-1));r1!==F.current.active&&(B(r1>F.current.active?1:-1),F.current.active=r1,q(r1),w.current.onIndexChange?.(r1),i())},[]),r=n.useCallback(()=>{const _=F.current;if(_.raf)return;_.last=performance.now();const z=V=>{const Z=Math.min(V-_.last,32)/1e3;_.last=V;const J=190,e1=2*Math.sqrt(J)*.92;if(_.vel+=(J*(_.target-_.pos)-e1*_.vel)*Z,_.pos+=_.vel*Z,Math.abs(_.target-_.pos)<6e-4&&Math.abs(_.vel)<.002){_.pos=_.target,_.vel=0,_.raf=0,c();return}c(),_.raf=requestAnimationFrame(z)};_.raf=requestAnimationFrame(z)},[c]),s=n.useCallback(_=>{const z=F.current;z.target=Math.min(Math.max(Math.round(_),0),w.current.count-1),f.current?(z.pos=z.target,z.vel=0,c()):r()},[c,r]);n.useEffect(()=>()=>cancelAnimationFrame(F.current.raf),[]),n.useEffect(()=>{a!==void 0&&a!==Math.round(F.current.target)&&s(a)},[a,s]),n.useEffect(()=>{F.current.target>T?s(T):c()},[T,s,c]),n.useLayoutEffect(()=>{const _=W.current;if(!_)return;const z=()=>U(Math.min(1,Math.max(.5,_.clientWidth/(I*3.2))));z();const V=new ResizeObserver(z);return V.observe(_),()=>V.disconnect()},[I]),n.useLayoutEffect(c);const y=n.useRef(0);n.useEffect(()=>{const _=W.current;if(!_)return;const z=V=>{const Z=V.shiftKey&&!V.deltaX?V.deltaY:V.deltaX;if(Math.abs(Z)<=Math.abs(V.deltaY)&&!V.shiftKey)return;V.preventDefault(),o();const J=F.current,e1=w1*w.current.scale*1.4;J.target=Math.min(Math.max(J.target+Z/e1,-.35),w.current.count-1+.35),r(),window.clearTimeout(y.current),y.current=window.setTimeout(()=>s(J.target+Math.sign(Z)*.3),110)};return _.addEventListener("wheel",z,{passive:!1}),()=>{_.removeEventListener("wheel",z),window.clearTimeout(y.current)}},[r,s]);const u=n.useRef(null),d=_=>{if(_.button!==0)return;o();const z=_.target.closest("[data-cf-index]");u.current={id:_.pointerId,x:_.clientX,from:F.current.pos,moved:!1,hit:z?Number(z.dataset.cfIndex):null,samples:[{x:_.clientX,t:performance.now()}]}},v=_=>{const z=u.current;if(!z||z.id!==_.pointerId)return;const V=_.clientX-z.x;if(!z.moved){if(Math.abs(V)<6)return;z.moved=!0,_.currentTarget.setPointerCapture(_.pointerId),_.currentTarget.dataset.dragging=""}const Z=F.current;cancelAnimationFrame(Z.raf),Z.raf=0;let J=z.from-V/(w1*w.current.scale);const e1=w.current.count-1;J<0&&(J=J*.3),J>e1&&(J=e1+(J-e1)*.3),Z.pos=Z.target=J,Z.vel=0,z.samples.push({x:_.clientX,t:performance.now()}),z.samples.length>6&&z.samples.shift(),c()},b=_=>{const z=u.current;if(!z||z.id!==_.pointerId)return;if(u.current=null,delete _.currentTarget.dataset.dragging,!z.moved){if(z.hit===null)return;z.hit===Math.round(F.current.target)?m?.(t[z.hit],z.hit):s(z.hit);return}const V=z.samples[0],Z=z.samples[z.samples.length-1],J=Math.max(Z.t-V.t,1),e1=-((Z.x-V.x)/J)*1e3/(w1*w.current.scale),m1=F.current;m1.vel=f.current?0:e1;let r1=Math.round(m1.pos+e1*.18);Math.abs(e1)>.8&&r1===Math.round(z.from)&&(r1+=Math.sign(e1)),s(r1)},X=_=>{const z=Math.round(F.current.target),V={ArrowLeft:z-1,ArrowRight:z+1,Home:0,End:T};_.key in V?(_.preventDefault(),o(),s(V[_.key])):(_.key==="Enter"||_.key===" ")&&m&&_.target===_.currentTarget&&(_.preventDefault(),m(t[z],z))},Y=t[D],Q=Math.round(I*H),K=Math.round(g*H),A=(_,z=!1)=>e.jsx("div",{className:"ui-cf__media",children:_.cover??(_.image?e.jsx("img",{src:_.image,alt:z?"":_.alt??_.title??"",draggable:!1,loading:"lazy",decoding:"async",onError:V=>V.currentTarget.style.visibility="hidden"}):null)});return e.jsxs("div",{className:["ui-cf",O].filter(Boolean).join(" "),style:{"--ui-cf-w":`${Q}px`,"--ui-cf-h":`${K}px`},"data-reflection":L||void 0,children:[e.jsx("style",{href:"ui-cover-flow",precedence:"default",children:pe}),e.jsx("div",{ref:W,className:"ui-cf__viewport",role:"region","aria-roledescription":"carousel","aria-label":E,tabIndex:0,onKeyDown:X,onPointerDown:d,onPointerMove:v,onPointerUp:b,onPointerCancel:b,"data-selectable":m?"":void 0,children:e.jsx("div",{className:"ui-cf__stage",style:{perspective:`${Math.round(1e3*H)}px`},children:t.map((_,z)=>e.jsxs("div",{ref:V=>{G.current[z]=V},className:"ui-cf__item","data-cf-index":z,"data-active":z===D||void 0,role:"group","aria-roledescription":"slide","aria-label":`${z+1} of ${M}${_.title?`: ${_.title}`:""}`,"aria-hidden":z!==D||void 0,children:[e.jsx("div",{className:"ui-cf__ground","aria-hidden":"true"}),e.jsx("div",{className:"ui-cf__card",children:A(_)}),L&&e.jsx("div",{className:"ui-cf__reflection","aria-hidden":"true",inert:!0,children:e.jsx("div",{className:"ui-cf__card",children:A(_,!0)})})]},_.id))})}),(R||N||C)&&e.jsxs("div",{className:"ui-cf__footer",children:[e.jsxs("div",{className:"ui-cf__row",children:[N&&e.jsx("button",{type:"button",className:"ui-cf__nav","aria-label":"Previous",disabled:D===0,onClick:()=>s(Math.round(F.current.target)-1),children:e.jsx("svg",{viewBox:"0 0 16 16","aria-hidden":"true",children:e.jsx("path",{d:"M10 3.5 5.5 8l4.5 4.5"})})}),R&&e.jsx("div",{className:"ui-cf__caption","aria-live":"polite",children:e.jsx("div",{className:"ui-cf__caption-in","data-dir":j>0?"next":"prev",children:Y&&(k?k(Y,D):e.jsxs(e.Fragment,{children:[Y.title&&e.jsx("div",{className:"ui-cf__title",children:Y.title}),Y.subtitle&&e.jsx("div",{className:"ui-cf__subtitle",children:Y.subtitle})]}))},Y?.id)}),N&&e.jsx("button",{type:"button",className:"ui-cf__nav","aria-label":"Next",disabled:D===T,onClick:()=>s(Math.round(F.current.target)+1),children:e.jsx("svg",{viewBox:"0 0 16 16","aria-hidden":"true",children:e.jsx("path",{d:"M6 3.5 10.5 8 6 12.5"})})})]}),C&&M>15&&e.jsxs("div",{className:"ui-cf__counter","aria-hidden":"true",children:[D+1," / ",M]}),C&&M>1&&M<=15&&e.jsx("div",{className:"ui-cf__ticks",children:t.map((_,z)=>e.jsx("button",{type:"button",tabIndex:-1,className:"ui-cf__tick","aria-label":`Show ${_.title??`cover ${z+1}`}`,"aria-current":z===D||void 0,onClick:()=>s(z)},_.id))})]})]})}const pe=`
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
`;t1("j",Object.freeze(Object.defineProperty({__proto__:null,CoverFlow:me},Symbol.toStringTag,{value:"Module"})));const n1=[{value:"dach",name:"DACH",label:"Map of the DACH region: Germany, Austria and Switzerland"},{value:"us",name:"United States",label:"Map of the United States"},{value:"cn",name:"China",label:"Map of China"},{value:"in",name:"India",label:"Map of India"},{value:"br",name:"Brazil",label:"Map of Brazil"},{value:"jp",name:"Japan",label:"Map of Japan"}];function fe({region:t,defaultRegion:a="dach",onRegionChange:h,showSwitcher:l=!0,className:m,label:I}){const g="ui-rd"+n.useId().replace(/[^a-zA-Z0-9_-]/g,""),$=n.useRef(null),[L,R]=n.useState(a),k=t??L,N=n1.find(T=>T.value===k)??n1[0],C=T=>{t===void 0&&R(T),T!==k&&h?.(T)},[x,E]=n.useState([{key:0,region:k,phase:"idle"}]);n.useEffect(()=>{E(T=>{const P=T[T.length-1];return P.region===k?T:[...T.map(S=>({...S,phase:"exit"})),{key:P.key+1,region:k,phase:"enter"}]})},[k]),n.useEffect(()=>{if(!x.some(P=>P.phase==="exit"))return;const T=setTimeout(()=>E(P=>P.filter(S=>S.phase!=="exit")),480);return()=>clearTimeout(T)},[x]);const[O,M]=n.useState(1);return n.useEffect(()=>{const T=$.current;if(!T)return;const P=()=>M(Math.min(1,Math.max(.62,T.clientWidth/540)));P();const S=new ResizeObserver(P);return S.observe(T),()=>S.disconnect()},[]),e.jsxs("div",{ref:$,className:["ui-rd",m].filter(Boolean).join(" "),style:{"--ui-rd-s":O},children:[e.jsx("style",{href:"ui-region-dach",precedence:"default",children:Me}),e.jsx("div",{className:"ui-rd-map",role:"img","aria-label":typeof I=="function"?I(k):I??N.label,children:e.jsxs("svg",{className:"ui-rd-art",viewBox:"0 0 540 440","aria-hidden":"true",children:[e.jsxs("defs",{children:[e.jsx("filter",{id:`${g}-shadow`,x:"-15%",y:"-15%",width:"130%",height:"130%",children:e.jsx("feDropShadow",{className:"ui-rd-drop",dx:"0",dy:"3",stdDeviation:"3.5",floodColor:"#1F2128",floodOpacity:"0.07"})}),e.jsxs("linearGradient",{id:`${g}-shine`,gradientUnits:"userSpaceOnUse",x1:"0",y1:"0",x2:"540",y2:"220",children:[e.jsx("stop",{offset:"0%",stopColor:"#FFA0AB"}),e.jsx("stop",{offset:"33%",stopColor:"#FFB89E"}),e.jsx("stop",{offset:"66%",stopColor:"#C8A8E5"}),e.jsx("stop",{offset:"100%",stopColor:"#A8B5FF"})]}),e.jsx("filter",{id:`${g}-blur`,x:"-20%",y:"-20%",width:"140%",height:"140%",children:e.jsx("feGaussianBlur",{stdDeviation:"4"})})]}),x.map(T=>e.jsx(he,{id:`${g}-${T.key}`,shared:g,region:T.region,phase:T.phase},T.key))]})}),l&&e.jsx(ge,{value:k,onChange:C})]})}function he({id:t,shared:a,region:h,phase:l}){const m=je[h],[I,g,$]=m.fade;return e.jsxs("g",{className:"ui-rd-layer","data-phase":l,children:[e.jsxs("defs",{children:[e.jsxs("mask",{id:`${t}-outside`,maskUnits:"userSpaceOnUse",x:"0",y:"0",width:"540",height:"440",children:[e.jsx("rect",{x:"0",y:"0",width:"540",height:"440",fill:"#FFFFFF"}),m.land.map((L,R)=>e.jsx("path",{d:L,fill:"#000000"},R))]}),e.jsxs("radialGradient",{id:`${t}-fade`,cx:I,cy:g,r:$,gradientUnits:"userSpaceOnUse",children:[e.jsx("stop",{offset:"0%",stopColor:"#FFFFFF",stopOpacity:"0.9"}),e.jsx("stop",{offset:"65%",stopColor:"#FFFFFF",stopOpacity:"0.6"}),e.jsx("stop",{offset:"90%",stopColor:"#FFFFFF",stopOpacity:"0.18"}),e.jsx("stop",{offset:"100%",stopColor:"#FFFFFF",stopOpacity:"0"})]}),e.jsx("mask",{id:`${t}-neighbors`,maskUnits:"userSpaceOnUse",x:"0",y:"0",width:"540",height:"440",children:e.jsx("rect",{x:"0",y:"0",width:"540",height:"440",fill:`url(#${t}-fade)`})})]}),e.jsx("g",{mask:`url(#${t}-neighbors)`,className:"ui-rd-neighbors",fill:"none",stroke:"#A6ABB3",strokeWidth:"0.7",strokeLinejoin:"round",strokeLinecap:"round",children:m.neighbors.map((L,R)=>e.jsx("path",{d:L},R))}),e.jsx("g",{className:"ui-rd-land",filter:`url(#${a}-shadow)`,fill:"#F8F8F8",stroke:"#D6D9DE",strokeWidth:"0.9",strokeLinejoin:"round",children:m.land.map((L,R)=>e.jsx("path",{d:L},R))}),e.jsxs("g",{fill:"none",stroke:`url(#${a}-shine)`,strokeLinecap:"round",strokeLinejoin:"round",children:[e.jsx("path",{className:"ui-rd-band",d:m.perimeter,pathLength:1e3,strokeWidth:"6",strokeDasharray:"180 820",filter:`url(#${a}-blur)`,mask:`url(#${t}-outside)`,opacity:"0.45"}),e.jsx("path",{className:"ui-rd-band",d:m.perimeter,pathLength:1e3,strokeWidth:"1.4",strokeDasharray:"200 800",opacity:"0.32"}),e.jsx("path",{className:"ui-rd-band ui-rd-band--1",d:m.perimeter,pathLength:1e3,strokeWidth:"1.4",strokeDasharray:"140 860",strokeDashoffset:"-30",opacity:"0.55"}),e.jsx("path",{className:"ui-rd-band ui-rd-band--2",d:m.perimeter,pathLength:1e3,strokeWidth:"1.4",strokeDasharray:"80 920",strokeDashoffset:"-60"})]})]})}function ge({value:t,onChange:a}){const h="ui-rd-menu"+n.useId().replace(/[^a-zA-Z0-9_-]/g,""),l=n.useRef(null),m=n.useRef(null),I=n.useRef([]),[g,$]=n.useState(!1),[L,R]=n.useState(0),[k,N]=n.useState({w:0,h:0}),[C,x]=n.useState({y:0,h:0,glide:!1}),[E,O]=n.useState(!1),M=n.useRef(!1),T=Math.max(0,n1.findIndex(j=>j.value===t));n.useLayoutEffect(()=>{const j=l.current;j&&N({w:j.offsetWidth,h:j.offsetHeight})},[t,g]);const P=()=>{R(T),O(!1),$(!0)},S=j=>{$(!1),j&&l.current?.focus()},D=j=>{a(n1[j].value),S(!0)};n.useEffect(()=>{g&&m.current?.focus({preventScroll:!0})},[g]),n.useLayoutEffect(()=>{const j=I.current[L];j&&x({y:j.offsetTop,h:j.offsetHeight,glide:M.current&&E}),M.current=E},[L,g,E]),n.useEffect(()=>{if(!g)return;const j=B=>{const H=B.target;m.current?.contains(H)||l.current?.contains(H)||S(!1)};return document.addEventListener("pointerdown",j),()=>document.removeEventListener("pointerdown",j)},[g]);const q=j=>{const B=n1.length-1,H={ArrowDown:Math.min(B,L+1),ArrowUp:Math.max(0,L-1),Home:0,End:B};j.key in H?(j.preventDefault(),R(H[j.key]),O(!0)):j.key==="Enter"||j.key===" "?(j.preventDefault(),D(L)):j.key==="Escape"?(j.preventDefault(),j.stopPropagation(),S(!0)):j.key==="Tab"&&S(!1)};return e.jsxs("div",{className:"ui-rd-switch",children:[e.jsxs("button",{ref:l,type:"button",className:"ui-rd-trigger","aria-haspopup":"listbox","aria-expanded":g,"aria-controls":`${h}-list`,"aria-label":`Region: ${n1[T].name}`,onClick:()=>g?S(!1):P(),onKeyDown:j=>{(j.key==="ArrowDown"||j.key==="ArrowUp")&&(j.preventDefault(),P())},children:[e.jsx("span",{children:n1[T].name}),e.jsx(ve,{})]}),e.jsx("div",{className:"ui-rd-menu","data-open":g,style:{"--from-w":`${k.w}px`,"--from-h":`${k.h}px`},inert:!g,children:e.jsxs("div",{ref:m,id:`${h}-list`,className:"ui-rd-panel",role:"listbox",tabIndex:-1,"aria-label":"Select a region","aria-activedescendant":`${h}-${L}`,onKeyDown:q,onPointerLeave:()=>O(!1),children:[e.jsx("span",{className:"ui-rd-fill","aria-hidden":"true","data-glide":C.glide,style:{transform:`translateY(${C.y}px)`,height:C.h,opacity:E?1:0}}),n1.map((j,B)=>e.jsxs("div",{ref:H=>{I.current[B]=H},id:`${h}-${B}`,role:"option","aria-selected":B===T,className:"ui-rd-option",onPointerEnter:()=>{R(B),O(!0)},onClick:()=>D(B),children:[e.jsx("span",{className:"ui-rd-option-name",children:j.name}),e.jsx("span",{className:"ui-rd-check","aria-hidden":"true",children:e.jsx(xe,{})})]},j.value))]})})]})}const ve=()=>e.jsx("svg",{className:"ui-rd-chevron",viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:e.jsx("path",{d:"M18 9.00005C18 9.00005 13.5811 15 12 15C10.4188 15 6 9 6 9",className:"ui-rd-chevron-ink",stroke:"#737373",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})}),xe=()=>e.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.75,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:e.jsx("path",{d:"M5 14L8.5 17.5L19 6.5"})}),c1=t=>t.slice(0,t.indexOf("z")+1),we=["M224.98 12.00L225.49 29.46L254.61 39.99L254.30 56.03L283.60 47.55L299.80 35.17L332.34 53.01L345.94 67.40L352.68 90.40L344.64 102.46L355.10 118.56L362.23 142.73L359.99 158.31L371.80 187.16L358.94 191.88L351.34 186.69L344.12 195.29L323.42 204.04L312.72 215.30L291.78 225.14L296.83 238.57L299.88 257.62L314.58 268.48L330.85 287.91L320.69 308.74L310.34 314.48L314.42 343.92L311.74 351.60L302.75 342.35L288.94 340.96L268.34 349.07L242.92 347.14L238.82 359.07L224.24 346.52L215.54 349.01L184.66 335.19L178.75 345.01L154.24 344.69L157.89 312.50L172.46 281.56L130.94 273.23L117.34 261.40L118.97 241.59L113.21 231.39L116.49 200.85L111.64 153.50L128.95 153.48L136.26 136.48L143.44 95.10L138.05 79.82L143.68 70.25L167.76 67.80L173.11 77.76L192.68 55.48L186.09 38.55L184.77 12.92L206.54 18.88L224.98 12.00Z","M215.54 349.01L216.66 357.03L212.25 368.09L225.29 376.32L239.99 377.54L237.70 396.07L225.01 403.69L203.69 398.03L197.45 416.25L183.72 417.69L178.73 410.53L162.57 425.85L148.68 428.00L136.28 418.32L126.38 398.51L112.62 405.59L113.05 385.13L134.12 359.73L133.20 348.25L146.32 352.41L154.24 344.69L178.75 345.01L184.66 335.19L215.54 349.01Z","M428.36 321.97L426.17 340.43L409.94 340.52L415.52 350.31L405.96 379.40L400.46 387.03L375.26 388.16L360.72 398.41L336.92 394.91L295.71 383.24L289.28 367.52L260.80 375.37L257.45 383.97L239.99 377.54L225.29 376.32L212.25 368.09L216.66 357.03L215.54 349.01L224.24 346.52L238.82 359.07L242.92 347.14L268.34 349.07L288.94 340.96L302.75 342.35L311.74 351.60L314.42 343.92L310.34 314.48L320.69 308.74L330.85 287.91L352.26 302.45L368.47 283.97L378.61 280.59L400.98 294.38L414.51 292.04L427.80 300.57L425.48 306.31L428.36 321.97Z"],_e=["M42.47 220.05L62.58 241.35L77.37 237.83L102.58 258.43L109.02 262.36L117.34 261.40L130.94 273.23L172.46 281.56L157.89 312.50L154.24 344.69L146.32 352.41L133.20 348.25L134.12 359.73L113.05 385.13L112.62 405.59L126.38 398.51L136.28 418.32L135.09 431.09L143.57 448.06L133.58 461.82L141.00 496.78L156.62 502.52L153.33 522.13L127.22 547.66L70.39 535.42L28.42 550.08L25.12 577.30L-8.28 583.15L-40.71 562.71L-51.18 572.48L-104.23 551.95L-115.71 534.38L-100.81 507.27L-95.32 417.25L-125.06 369.83L-146.31 346.96L-190.35 329.58L-193.25 296.63L-155.89 286.80L-107.50 298.43L-116.64 247.28L-89.43 266.66L-22.34 231.43L-13.69 194.40L11.51 185.27L15.68 201.16L29.08 201.91L42.47 220.05Z","M114.11 78.55L138.05 79.82L143.44 95.10L136.26 136.48L128.95 153.48L111.64 153.50L116.49 200.85L100.65 190.30L82.41 170.52L55.70 179.91L34.60 176.36L49.45 163.94L74.68 97.46L114.11 78.55Z","M34.60 176.36L55.70 179.91L82.41 170.52L100.65 190.30L116.49 200.85L113.21 231.39L105.70 233.09L102.58 258.43L77.37 237.83L62.58 241.35L42.47 220.05L29.08 201.91L15.68 201.16L11.51 185.27L34.60 176.36Z","M371.80 187.16L359.99 158.31L362.23 142.73L355.10 118.56L344.64 102.46L352.68 90.40L345.94 67.40L365.63 54.13L410.60 33.24L446.89 17.95L475.65 25.58L477.82 36.60L505.61 37.17L541.10 42.30L594.09 41.62L608.87 46.46L615.79 60.38L617.04 80.37L625.03 97.56L624.86 115.57L607.58 124.79L616.47 145.73L617.02 165.85L631.51 205.30L628.42 217.97L614.12 223.23L587.96 260.82L595.39 281.12L589.10 278.49L561.72 261.12L540.98 267.50L527.37 262.86L510.35 272.55L495.81 256.53L483.97 262.66L482.34 259.94L469.08 237.69L447.66 234.96L444.92 220.81L425.16 215.75L420.86 227.42L405.20 218.08L407.00 205.64L385.46 201.71L371.80 187.16Z","M427.80 300.57L414.51 292.04L400.98 294.38L378.61 280.59L368.47 283.97L352.26 302.45L330.85 287.91L314.58 268.48L299.88 257.62L296.83 238.57L291.78 225.14L312.72 215.30L323.42 204.04L344.12 195.29L351.34 186.69L358.94 191.88L371.80 187.16L385.46 201.71L407.00 205.64L405.20 218.08L420.86 227.42L425.16 215.75L444.92 220.81L447.66 234.96L469.08 237.69L482.34 259.94L473.75 259.99L469.28 268.13L462.67 270.09L460.78 280.37L455.27 282.52L454.49 286.72L444.65 291.40L431.88 290.63L427.80 300.57Z","M482.34 259.94L483.97 262.66L495.81 256.53L510.35 272.55L527.37 262.86L540.98 267.50L561.72 261.12L589.10 278.49L581.11 290.25L575.49 308.47L569.34 313.09L538.48 299.36L529.03 302.11L522.28 312.74L508.75 318.39L505.63 315.50L491.60 322.51L480.15 323.85L477.83 332.93L453.64 338.46L443.02 333.54L428.36 321.97L425.48 306.31L427.80 300.57L431.88 290.63L444.65 291.40L454.49 286.72L455.27 282.52L460.78 280.37L462.67 270.09L469.28 268.13L473.75 259.99L482.34 259.94Z","M405.96 379.40L415.52 350.31L409.94 340.52L426.17 340.43L428.36 321.97L443.02 333.54L453.64 338.46L477.83 332.93L480.15 323.85L491.60 322.51L505.63 315.50L508.75 318.39L522.28 312.74L529.03 302.11L538.48 299.36L569.34 313.09L575.49 308.47L591.48 320.76L593.49 332.87L575.89 342.35L562.26 372.99L544.84 403.64L521.73 412.16L503.75 410.16L481.67 422.04L470.90 428.79L447.10 420.10L425.56 400.72L416.40 395.16L410.80 379.90L405.96 379.40Z","M336.92 394.91L360.72 398.41L375.26 388.16L400.46 387.03L405.96 379.40L410.80 379.90L416.40 395.16L393.46 407.16L390.66 425.42L380.65 430.04L380.75 442.67L369.44 441.79L359.64 434.42L354.37 442.04L334.28 440.50L340.70 436.40L333.80 417.16L336.92 394.91Z","M295.71 383.24L336.92 394.91L333.80 417.16L340.70 436.40L317.76 429.82L294.33 445.86L295.93 468.29L292.40 481.16L301.84 504.17L328.86 526.92L343.35 564.28L375.42 600.70L398.00 600.42L405.02 610.40L396.94 619.41L422.75 635.74L443.90 649.41L468.61 672.97L471.60 681.41L466.21 697.59L450.22 676.50L425.18 669.06L413.06 698.29L433.88 715.04L430.46 738.62L418.43 741.30L403.04 780.06L391.02 783.54L391.13 769.72L397.01 745.49L403.28 735.83L392.02 709.65L383.23 686.86L371.27 681.23L362.76 661.73L344.24 653.51L331.78 635.35L310.45 632.42L287.94 612.02L261.58 582.61L241.99 556.58L233.00 511.91L218.66 506.66L195.22 491.74L181.95 497.85L165.30 518.82L153.33 522.13L156.62 502.52L141.00 496.78L133.58 461.82L143.57 448.06L135.09 431.09L136.28 418.32L148.68 428.00L162.57 425.85L178.73 410.53L183.72 417.69L197.45 416.25L203.69 398.03L225.01 403.69L237.70 396.07L239.99 377.54L257.45 383.97L260.80 375.37L289.28 367.52L295.71 383.24Z","M253.52 -54.67L246.48 -37.63L237.89 -42.54L217.15 -10.00L224.98 12.00L206.54 18.88L184.77 12.92L173.07 -12.16L172.19 -58.35L177.00 -70.55L185.26 -84.11L210.65 -86.91L220.77 -99.38L243.95 -112.13L242.97 -88.89L234.44 -74.17L237.89 -61.51L253.52 -54.67Z"],be="M224.98 12.00L225.49 29.46L254.61 39.99L254.30 56.03L283.60 47.55L299.80 35.17L332.34 53.01L345.94 67.40L352.68 90.40L344.64 102.46L355.10 118.56L362.23 142.73L359.99 158.31L371.80 187.16L358.94 191.88L351.34 186.69L344.12 195.29L323.42 204.04L312.72 215.30L291.78 225.14L296.83 238.57L299.88 257.62L314.58 268.48L330.85 287.91L352.26 302.45L368.47 283.97L378.61 280.59L400.98 294.38L414.51 292.04L427.80 300.57L425.48 306.31L428.36 321.97L426.17 340.43L409.94 340.52L415.52 350.31L405.96 379.40L400.46 387.03L375.26 388.16L360.72 398.41L336.92 394.91L295.71 383.24L289.28 367.52L260.80 375.37L257.45 383.97L239.99 377.54L237.70 396.07L225.01 403.69L203.69 398.03L197.45 416.25L183.72 417.69L178.73 410.53L162.57 425.85L148.68 428.00L136.28 418.32L126.38 398.51L112.62 405.59L113.05 385.13L134.12 359.73L133.20 348.25L146.32 352.41L154.24 344.69L157.89 312.50L172.46 281.56L130.94 273.23L117.34 261.40L118.97 241.59L113.21 231.39L116.49 200.85L111.64 153.50L128.95 153.48L136.26 136.48L143.44 95.10L138.05 79.82L143.68 70.25L167.76 67.80L173.11 77.76L192.68 55.48L186.09 38.55L184.77 12.92L206.54 18.88Z",B1="M463.3 109.2l 2.4-.7 3.5-1 3.5-1.1 3.4-1.1 3.5-1.1 3.5-1.1 3.5-1.1 3.4-1.2 0-2.6 .4-1.3 1.2 0 1-1 .7-.6 .8 .7 .3-.8-.1-1.2 .8-.6-.5-.8 .3-2.1 .8-1.1 .1-1.3 .3-1 .1-1-.7-1.4-.2-1.2-.2-1.3 .2-1.3 .5-1.5-.4-1.6-.4-1.8 .5-2 .6-2.2 .3-1.3 .5-2.4 .4-1.6 .2-.8 .2-.9 .8-.1 .8 0 .3 1.1 .5 .7 1.1 .4 .9-.2 1-1.1 1.3-.9 .7-.7 1-.8 1.4 .4 1.8 .8 1.4 .6 .7 1.8 .8 1.8 .8 2 .6 1.4 .7 1.9 .7 1.5 .8 2 .5 1.1 .3 .9 .3 .9 .3 .9 1 .4 1.1 .2 .9-.3 .9 .4-.1 .8 .1 .8 .7 .7 .1 .9 1 1 .9 .4 .6-.8 .9 0 .5 .9 .7 1.1 .3 1.4 .8-.1-.5 2.8-1.6 .3-.5 .8-.8 .5 0 .9-1 .5-.9 .3 0 1.7-.7 .9-.8-.2-.8-.5-.8 .1-.4 .7-.8 .4-.5 1.4 .4 .9-.8 .2-1.1 0-.3-1.3-.8 .1-.2-1.5-.3 1.3-.7 1 .4 1-.1 2.5 .3 .9-.3 .9-.6 .9-1 .2-.6 .8-.4 .9-.5-.7-.1 1.1-.6-.6-.4 1.4-.8-.5 .5 1.3-1.1 .5-.6-.6-.7 .5-.7 1.2-.4 1.4 .8 .4-.7 2.2-.8 2-.2 3-.5 1 .2 1.7 0 1.6 .8 1.1 1 .4 .8 0-.9 1.4-.7 1.2-.3 1-.6 1.5 2.3 .2 .8 .2 1.8 1.9 1 1 .9 1.6 1 .3 1.2-.1 1.2-1 1-1.1-1.4-1.5-1.1-.8 2.1 .6 1 1.8 .5 1.1-1 .8-2.8 1.7-.5 .7-1.4 1.1-.2-.8-.6-1.3-2 2.9-.9 .5-.6 .8-.9-1.7 .1-1.5-.8 1.2-.9-.8 0 .8-.3 1 .5 2.3-.4 1.1-1.9 1.3-1.5 .3-1.2 .6-1.6 1-1 0-.8 .8-3.3 1.1-1.4 1.1-1.2 .9-3.1 3-.6 .9-.6 1.4-.5 .7-.6 .9-.2-1.7-.2-1.9-.5-1.3-1-.8 .8 1.3 .6 1.7 .1 1-.3 2.2-.6 1.1-.5 .7-.2 1.6 .4 .9 1.8-.2 .9 .1 .3 .9 .2 1 0 1 .1 1.3 .3 1.9 .2 1.7-.6-2.5-.3 .8 .2 2.7-.3 1.6-.4 1.2-.8 0 .4 .8 0 1.3-.7 .7-.6 .9-.1 1.1-.7 3-1 1.1-.3-1.4-.2-1.2-.8-.3-.8-.1-.8 .2-1.1-.7-1.3-.3-2.1-1.5-.4-1.3 .1-1.5 .3-1.1 .5-.7 1.7-1 .2-.9-.5 .7-1.3 .7-.6 .6-.4 .8-.1 .9-.6 1.1 .5 1.1 .2 .9 .7 .8 1.4 1.2 .8 2.3 1.2 1.3 1.6 1.5 1.1 .3 .1 1.9-.4 .7 .7-.4 1 1 .2 1-.1 .8-.4-.7-.1 1.7-.6 .9-.2 1.6-.4 1-.9 5.9 .3 .9-1 .8-.5 .7-.3 2.4-.3 2-.6-.6-.5-2.3 .1-3 .5-1.9 .5-1 .1-1.8-1.8 .3 0-.8 .1-.8-.7-.5-.8-.2 .3-1.3-.2-1.2-.6 .8-.7 .4-1 0-1-.3-.8-.8-.4-.7-.1-1.4 1.4-.4 1.1-.2-2-.9-1.2-.5-.3 .9 0-1.4 1.1-.8-.4-.7-1.3 .4-.1-1.3 1.2-.1 .2-1.2-.7 .4-.6-1.5 .4-1.8 .6-.8 .9-.2 .9-.4-1.3-.1 .7-.9-.8-1.3-.9 .5 .1 1.2-.4 1-.8-.1-.1 1-.8-.5 0 1-.2 1-1.6 .2 1.1 1.2 .9 .9-1.2 .4 .5 .7 .4 .7 .1 1.3 .1 1.3 1 2.5 .6 .6 .9 1.1-1.2-.1-1.7-1.4-.5-.8 .3 .9 .5 1 2.8 1.7 .6 .8 .6 1.3-.7-.4-.7-.4-1.4-.4-1.8 0-1.4-1.3 .1 1.3-.7-.6-.8-1-1.3 .9-.8 .1-.3-1.1 .5-2.2 .7-.9 .1-.9-.5-1.4 .2 1.5-.3 .8-.5 .7-.7 1.1 0 1 .1 1.7 .9 .5 1.1-.7 2.5 1.7 2.6 .1 1.1 .3 1 .8 1.2 .3 1.1 .7 0 1.2 .1 1-1.1 .9-4.2-2.4-1.9-1.6-1.4-.6 1.8 1.3 1 1 1.7 1.3 1 .4 1 .9 .7 .4 1.9 .2-.5 .7 1.1 .2 .3 .8 .1 .9-1.4 0 .4 1-1.4 .3-2.7-1.9 1.9 1.9 1.3 .6 1.1 .2 .9 .6 .7 1.1-1 1-1.2-.7-1.2-.6-.5-.9-3.9-.3-2.4 .4 2.6 .2 .9 .3 1.6 .2 1-.1 .7 1.4 1.5 .8 .4 .7 .9-.1 1.3-1.2 1 0 1.4-.1 1 1.7 .9 1.2 2.6 4.9 3 3.8 .4 .7-2.8-3-1.3-1.9-1.7-3.4-.4-.7-.2 .8-.1 1.3 1 .9 .9 1.3 .9 1.8-.8-.6-.8-.2-1.1-.1-1-.3 .3 .8 .1 .9-.8-.1-.9 .6-.7 1.1-1.2 1-1.3-.4-.6-.9-.4-.9 .2 1.2 .5 1.2 .1 .9 1.2-.1 1-.4 1.4-.3 .9-.4 1.9-.6 .4 1.1 .1 1.2 .2 1.2 .7-.6-.3-2.2 1-1.1 1 .5 .7 1.6 .1 1.6-1.5 2.2-1 1.9-1.6 .6-1.3-.1-.9 .2-.7-1.2-.9-.1 0 1-1 .6-1.5-.1-1.7-.4 .8 .7 4.1 .7 1 .5-.4 .8-.2 .9 .1 1-1.3 1.4-.9 0-2.5-1.3 1.4 1.4 .9 .4 1.6 0 2.7-1.3 1.1 .4-.5 1.4-.6 1-1 .3-.8 .5-.8 .8-.9 .3-1.6 .4-.8 .1-.9 1.4-1.1 .2-.5-.9 0 1.4 .5 .7-1.1 1.3-1.1 1.5-.8 1.1-.8 1.9 0 1.3-.1 1.5-.3-1.7-.6-1.1 .3 2.2-.2 1.2-4 .8-1.6 .9-2.3 2.5-.6 1-1.6 3.6-.2 2.2-.6-.8-.1-1.2-.3 1.2 .8 1.6-1.6 2.1-.7 .4-.9 .5-.1 1.2-1 1.3-.6 .7-1.4 0 .6 .9-.3 .8-.8 .8-.9 .6-1.1 .4-1.2 1.2-1.1 0-1.1 0-.7 .4 1.2 .3 .7 .5 .1 .9-.8 1-1-1.2-.5 .9-1.2-1.2 .2 1 .5 .8 .7 .5-.3 1.4-.9 .5 0 1.1-.4 1.2-1.1 .9-.5 .7 .2 1.1-.9 .9 .5 1.1-.7 .5 .8 .5-.3 .8-.6 1.4-.9 .4 1.2 .9-.7 1.3-.8-.2-.1 1 .2 1.4-.1 1.3 0 1.4 .3 .9 .7 1 1.5 4.5 .8 1.5 1.7 4.1 2.2 3.9 3.1 4.7 4.6 5.4 .6 .8-.3 .8-.1 .8 .2 1.2 .3 1.1 .7 1.3 1.2 1.9-2.3-3.1-.4-1.8-.3-2.5-.3 1 0 .9-.9-.9 .2-1.5-.9-.5-.3-1.3-.3 1.3 .5 .9 .8 2.1 .9 1.3 .6 1 6.7 11.2 1.3 1.3 .6 1.1 .8 2.2 .6 2.9 .1 5.6 .5 3.7-.9 1.4-.6 1.7 0 2.4-.2 1.3-1.1 1.5-.8 .1-1.9 1.4-1.4 0-1.7 .8-1.1 .2-.8-1 .2-1.1 2.1 .7-.3-1-.9-.2-2.4-2.7-1.6-1.6-.4-1.2-2.4-.3-1.8-.9-1.4-1.8-1.1-3.5-.8-.2 .1-1.7 .6-1.3-.9 .9-.4 1.1-.8 .1-.7-1.8-.2-2.3 .4-1-.9 .1-.8 .5 .2 .8-.8 .4-1.4-.8-1.2-1.4-2.6-3.9-1.2-1 .8-.5 1-2.1 .8-1.4 .3-.8-.7-.8-.8 .5-.7-.9-1.1 .1 .6 .7 .4 1.5-.4 .8-.9 .3-.8-.7-.5-.8 .3-5.1 .5-3.2-.4-3.6-.3-1.4-1.5-1.9-6.4-4-5.2-5.2-4.1-1.6-2.8 .9-.6 1.2 .1 .9-.8 .1-1 .3-2.5 2-1 .1-.8 .5-2.2 .8-1.4 .6-1.2-1-.1-.9 .4 .7 .8 .2-.6-1.4-1.8-1-2.1-1.6 .7-.4-.7-.4 .5-1.3-1.4 .7 0 1-1.2-.5-3.6-1-3.1-.4 2.3-.7 1.2 .2-.5-.7-1-.2-1.3 .3-.8-.1-.8 .5-.7 .6-.8 .4-3.1 .8-2.5 .7 .8-.8 1.4-.6 .2-1-.5-.8-.7 1-1.1-.3 0 1-.7 .9-2.3 1.5 .3-.9-.8 0-1 1.5-4.1 .9 1.1-.5 1.2-.5-.4-.7-.5-.7-.8-.4-.1-1.4-.4-.8-.8-.8-.5 1.7-.2 1.9-1.4 .8-1.1 0-3.7 .7-1.4-.5-.9 0-1.6 .7-1.8 .7-1.1-.1-1.2 1.7-1.5 .9-4.1-1-1-.9-.9-.1-1.1-.1-1 1.4-.8 1.8 1.5 .8 1.2 .4 1.9-.6 1.1-.9 .9-.1 .7-.7 .8 .3-.4 .9-.7 .5 .5 1.4 1.3 .2 .6-1.3 .7-.8 1 .1 .1 .8 .5 .7 .1 1-1 .8-.8 .2-.6 .7-.7 .5-.6 .9 .6 1 1.1 .5 .8 .8 3 .8 1.5 .9 1.2 .4 0 .8-1 .7-.4 1.1-.9-.8-1 1.2-.3-.9-1.1-1.5-.9-.6-1.2-.5-1.1 0-.8-.2-.4-1-3.8-1.2 .7 .9 .7 1.5-.3 1.2-.1 .8-1.1 1.1-1.2-1.8-.9-.5-1.3 .1-.9 .5-.9 1.6-.8 .3-2.8-.6-3.3-.9 .6-.6 .9 .1-1.1-1.7-.1-1.3-.9 .7-2.1-.4-1.8-2.2-1.7 .1-.8-1.1-1.4 .6-1.1 1.3 .8 1-2.1 .9-4.5-.2-1.4-.4-1.8-.8-2.5-.7-1.2-.1-1.1 .3-3.4 .2-1.4 .7-.7-1.1 .8-.5 .4-.8-.3-.8-1.5 2.1 .7 1.1-2.3 .8-5.2 2.6-1.9 1.3 2.4-2.1-.8-.3-1.4 .5 0-1.5-.2-1.2-1 .1-.6 .9-1-.4-.1 2.3 .7 .9 .6 1.1-1.4 1.4-1.3 1.2-.1 1.1-1.3 1.5-1.3 .9-2.9 2-.8 .4-1.3 1-1.9 .7-1.7 1.1 .5-.7 1.3-1-1.1 .2-1.8-.4-1.1 .1-.8 .8-.9-.7-.6-.8 .7 2.8 1.1 .4-.7 .6-.8 .5-1.3 .4-1.1-1-.2 1.3-.1 1.2-.9 .8-.5-.8-.9 .8-.9 .1-.7 .7 1.4 .1-.4 1.3-1.1 1.4-.9 .3-1.4-.2 1 2.5-.9 3.2-.7 1.1-.9 .2-1.8-1-1-.8 .9 2.2 2.3 .6 .1 .8-.4 1.5-.5 1 .4 .8 .4 1.8 .3 .9 .4 2.6 .4 1.1 2.2 4 .8 .5 0 .9-1.6 .2-.8 .7-1 0-1.7-1.2-2.4-.7-3.2-.2-2.2-.6-1.2-.9-1.2-.5-1.3-.2-1.1-.4-.8-.8-1.2-.5-1.6-.3-1.1-.6-.7-1.4-.7-2.5-.8-1.5-1.5-2 0-1.6-.2-.8-.5-.7 .2-1.4 0-.8-.2-1-1-1.2-1.8-1.1-1.5-1.8-1.2-2.3-1.2-1.5-1.2-.9-.8-1.1-.5-1.3 .1-.9-.8-1.4-1.6-2.6-.9-1.9-.2-1.2-1.1-1.5-1.8-1.7-1-1.1-.3-.8-2.8-2.2-.8-1.4-1.4-.4-.7-.5-2 .3-2.6-.3-1.9-.4-1.1-.6-.8 0-.5 .8-1 .4-1.5 .1-1.4 1.3-1.2 2.5-.5 1.6-.2 1.2-1.5 1-.8 1.1-.9 .5-1-.1-1.8-.9-2.5-1.9-2-1.1-1.5-.5-1.3-.9-1.1-1.2-1.1-.8-.9-.5-1.1-1.4-1.1-2.3-.6-1.7 .1-1.8-1.4-4-.8-1.8-.6-.8-1.3-1-1.8-1.3-2.5-2.3-3-3.5-2.1-2.1-1.3-.8-1.1-1.3-.8-1.7-.9-1.2-2.5-.3-2.4-.2-2.3-.2-2.3-.3-2.4-.2-2.3-.2-2.4-.3-2.3-.2-.1 1.4-.2 1.4-.1 1.4-.2 1.4-3.7-.4-3.8-.4-3.8-.4-3.8-.4-3.8-.4-3.7-.5-3.8-.5-3.7-.4-4.9-2.6-4.8-2.5-4.7-2.6-4.8-2.6-4.7-2.6-4.8-2.7-4.6-2.7-4.7-2.7 .6-.6 1-1.7-1.2-.1-3-.3-3.1-.3-3-.2-3-.3-3-.3-3-.3-3-.3-3-.4 .1-1.4-1-.4 0-1.9 .3-.8 .1-.8-.2-2.1-1.1-2.8-2.7-3.7-1.5-1.3-1-1.6-.8-.5-1-.3-1.5-.2 .5-1.4-.8-2.2-.9-.4-2.4-.4-2.9-1.8-.8-.9-.1-1.2-1.2-1.3-1.7-1.5-1.2 0-1.3-.5-1.9-1.2-1.1-.3-2.3-.4-.8-.3-.6-1.1-.8-.7 .4-1 .2-1.1 .3-2.5 .7-1.5-.6-1.2-1.3-1-.1-.9 .5-1-.2-.9-1.1-1-.7-1.8-1.2-1.2-.3-1.6-.7-1.1-.1-.9-1.2-3.3-1.6-2.7 0-1.3 .4-1.8 1.1-.8 .6-.9 .2-.8-.4-1.9-2.6-1.4-1.5-3.3 .4-2-.3-2.4 .3-1.3 .3-1.5 1.2 .1-.3 1.7 .5 .9 .6 .6 .4 .9 .8 .5-.3-.9 0-1.1-.3-1.5-.5-.9 0-1.4-.3-.9 .8-.4 1-.2 1.3 .2 3.5 1.2 .8-.2 1 .4-.8-.6-1.2-.3-1.3-.2-.9-.9-1.7 .3-1.5-1.3-1.5-.1-.6 1.9-.1 1.5-1-.8-.8-.6-.6-.7-.8-1.3-1.3 .1 .6-1.2 .4-1.6 .6 1.5-.1-1-.5-1.2-.6-2.5-1.3-1.5-.8-2-1.8-3.6 .5-2.6 0-3.4 .9-1.7 .3-1.3 .1-2-.2-1.2-1.2-3.5-1.4-2.5 .1-1.6 .3-1.5 .9-1.2 .7-1.2 .8-.3 .4-.9 1.1-1.6 .6-2.3 1.5-2.6 .2-.9 .2-2.1 0-1.3-.5-1.1 .7-1.1 .3-1.2-.7-2.1 .2-2.3 .2-1 .8-2.4 0-1.2-.3-2 .9-1.4 .6-.8 2.2-3.7 1.6-.6-.9-.1 1-1.5 .8-1.2 2-4.8 1.4-3.3 .7-1 .2-1.2 .7-1.5 .4-1.6 3.3-7.3 .1-.9 .7-1.2 .8-3.3 1.2-3.6 0-1 2.4 1.2 1.4-.1 .7 1.1 1.6 .5-1.3-1.3-.3-.8-1.5-.4-2.1-.6-1.4-.6 .6-1 .4-1.5 .5-1.4-.1 1.1 .2 1.3 .7-1.2 .7-1.4-.4-.8-.8-.7 .2-1.6 2.5-.5-1-.6-.9-1-.5 1 .1-.8 .2-.9 .2-1.6-.1-2.6 .5-3.3-.2-1.7-.8-1.9 0-.9 .4-2.3 .7-1.5 .2-1.2 1.9 1.6 1.7 1.4 .5 .7 .8 .7 5.2 2.2 1.2-.1 .8 1.2 .9 .3 1.3-.4-.2 .8 0 .8 .2 1.1-1.5 2.1-2.9 1.7-1.1 1.2-.3 .9 .9 .2 1-.3-.8-.1-.2-.8 1.1-1.1 .7-.4 1-.4 1.2-1 1.1-.6 .4-1 .3 1.4-1.2 1-.3 1.2-.1 1.1-.1 .9-.8 2-.9-.6-.9 1.1 .1-1.5-1 .3-1 1.2 .4 .7 .9 .1 .8 .7 1-.5 .9-1.2 1.1-.1 .8-.6 .4-2 .3-.9 0-.9 .4-.9 .2-.9 .8-.8 1.1-1.1-.3-1.1-.3-1.2-.2 1-.8-.8 0-.9 .7-.6 .3-1.4-.6-.9-.3-.9 .9 .3 .5-.8 .4-1.4 .1-1.1-.8-.3-.3-1.3 .1-1.8 .8 .2 3.3 1 3.4 .9 3.3 1 3.4 .9 3.3 .9 3.4 .9 3.4 .9 3.4 .8 3.4 .8 3.4 .9 3.4 .8 3.4 .8 3.4 .7 3.4 .8 3.5 .7 3.4 .7 3.4 .7 3.5 .7 3.4 .6 3.5 .7 3.4 .6 3.5 .6 3.4 .6 3.5 .6 3.5 .5 3.5 .6 3.4 .5 3.5 .5 3.5 .5 3.5 .4 3.5 .5 3.5 .4 3.5 .4 3.5 .4 3.5 .4 3.5 .4 3.5 .3 3.5 .3 3.5 .3 3.5 .3 3.6 .3 3.5 .3 3.5 .2 3.5 .2 3.5 .2 3.6 .2 3.5 .2 3.5 .1 3.6 .2 3.5 .1 3.5 .1 3.5 0 3.6 .1 3.5 0 3.5 .1 3.6 0 3.5 0 3.5-.1 3.6 0 3.5-.1 3.5 0 3.5-.1 3.6-.2 3.5-.1 2-.1-.1-2.6-.1-2.1 1.8 .2 .7 .5 .2 2.3 .4 1.5 .9 1.7 .3 1.1 2.3 .8 2.9 .4 1.8 .5 .4 .7 .9 .3 1.2-.3 .8-.3 .6-.8 1-.2 .9 0 .8 0 1.9 .6 .9 .3 1.3 .8 1.1 1.2 .5 1 .9-.7 1-.2 1.5 .4 1.3 1.2 1.9 1 1.1 .5 1.1-.1 1.4-.7 1.3-1.3 1.1-.3 1.1 .9 1.6 .1 2.4-.1 1.9-.4 1 1.2 .8 .2 1-.4 1.9 0 .8 0 1.5-.5 .7-.4 .9-.7 1.3-1 2.2-1.6 1.9-.7 1.9 .7 1.6 .7 2.2 .9 2.3 1 2.5 1.1 2.7 1.1 2.2 .9 1.6 .7 2.5 1 1.7 .7 1.8 .8 1.8 .7 1.8 .7 1.8 .8 1.8 .7 1.9 .7 .7 1.6 .6 1.6 1.2 1 1.1 .9 .9-.7 .9-.4 1.1-.6 .7 .5-.1 .8 .5 .8 .2 1 .3 .8 .7 .9 .6 .7 1.8-.6 .8-.4 1.3 .6 .7 .7-.6 2.4 1.8 .8 2.1 .9 2.6 1 1.5 .6 2 .9 .7 1.7 .6 1.5 .7 2 .8 2 .8 2.1 .8 2.2 .9 2.4 .8 2.1 .8 2.3 1.2 3-.3 1.3-.5 2.8-.4 2.6 0 4.3-.2 1.5-.7 1-.8 1-.8 1.5-1.2 .9-.7 1.2-.1 1.4 .4 2.1 1.4 1.5 1.6 .8 1.8 .6 2.3-.4 1.9-1.7 1.9-1.8 1.7-1.6 2-1.9 1.8-1.7 2.2-1 3-1.3 3.7-1.6 1.7-1.4 2.2-1.7 2.5-2 2.2-1.8 1.1-.9 .6-1 0-.9-.7-.5-.6-.9-.9-2.6-1.6-2.1 1.4-1.1 1.2-1 .9-.8 2.3-.6 2.1-.5 3-.7 2.5-.6 2.9-.7 1.6-.5 2.3-.6 .5-2.2 .5-1.9 .6-1.9 1.4-2.5 .5-1.3 .9-1 1.1-1 .3-.8 2.5-4.7 1.4-2.1 1.3-1.3 1.1-.7 .8-.2zM31.7-30l-1.2 1-1.8 .8-.9 .5-1.6-1.2 .2-1.1zm465.6 182.5l-.4 1 1-.5 1.2-1.6 .9-.6 .8 .2 .8-.7 .8-.5-3.2 3.3-.8 .5-.9 1-1 .7-.7 .4-3.4 2.7-3.7 1.8-1.3 .5-1.1 .7 .7-.9-.8-.2-.3 .8-.7 .4-.2-1.3 .7-1.6 1-.8 .4-.7 .6-.6 1.1-.5 .9-.6 .9 0 .8-.4 1.3-.8 1.8-.7 1.7-.8 .6-.6 1.2-1.7 .8-.6-1 1.8zm23.2-53.4l-.9 .5 .2 .9-1-.2-.3-.9 .2-1 .9-.4 .7 .7zm-36.6 63.6l-.4-1.1 .7-.8 .4 .8zm29.6-20.8l-2.3 1.4 .5-1.7 1.5-.1zm-6.9 .8l-.9 .6 0-1.3 0-.8zm12-1l-2.3 .5 1.1-.8 .2-.9 .8 .8zm-33.1 82.2l-1.1-.9 .8 .3zm2.8 7.4l-1.3 .7 1.2-1.2-.1-2.6-.2-1.2-.8-1.9 1 1.9 .3 1.5 .1 2.2zm-2.2 1.2l-1.6 1.4 .8-1zm-5.6 8.6l .4-1.6 1.3-2.4-.7 1.7zm-39.1 114.1l-1.1 .3-.9-1.1 .8 .8zm21 12.9l-1.9 2.7 .9-2 .7-1.1 .4-.8-.1-.8 .8-.7zm-132.8-37.2l-2.4-.8 .8-.9 1.4 .4 .4 .8zm-57.1 22.7l .3-1 1-1.8 .7 .4-.9 .9zm2.8-3.2l .9-1 1.8-1.4 1.1-.5-1.4 1.3zm-6.4 10.8l-.4 .7 .1-1.1 .9-2.4 1.8-3.3 .8-.5-2.1 3.5zm25.2-23.9l 1.8-1.8 .4-.7-.4 1.1zm-23 38.1l-1.1-2.1-1.6-6.1-.1-3.5 .2-1.3 .5 5 1.7 6.2zm-240.3-124.6l-1.4-.4 .9-.3zm6.6 12.1l-1.1-.3-.1-.8 .9 .3zm10.2 7.3l-1.3-.4-.3-1.3-.5-1.1 .8 .8 1 1.7zm-14.5-17.4l-1.2-.3-.6-1.4 1.9 .3 .6 .7zm2.1-1.6l 1.9 1.1 1.2-.1-2.7 .5-.7-.5-.1-1zm13.7 12.1l .4 1-1.5-.4-.3-1.3-.6-.8 1.7 1zm7.4-198.4l-.8-.1-.4 .8-.6-.6 .9-.9zm-2.5 1.5l-1-.4 .1-1 1 .9zm2.2 5.2l-.1 1.7 1.1 .9-.6 .7-.4-1-.6-.8 .2-1.2-.5-.8-.2-.9 1.1-1.2 .8 .2 0 .8-1.4 .3 .6 .7zm431.3 101.3l-.6 2.2 .6-3.1zm-5.2 25.2l .4-2.6 .3-2.3 .1-.8 .1 1.6-.3 1.5zm-29.5 178.1l-1.1-.8 1.2 .4zm3.2-1.4l-1 .2 2.2-1zm-16.6-77l 0 3.1-.3-1-.2-1zm10.9 79.5l-.1-1.1 .5 .9zm10.1-36.2l .3 .9-1.3-1.9-1.8-3.1-1.1-2.4 .6 .6 .6 1.3zm-99.2-15.8l-.5 .8 .4-1zm3-6.6l-1.1 0-.7-.5 1.7 .3zm5.2-1.1l-.9 .4-1.4 .1 1.9-.7zm-12.2 3.5l-1.3 .4 .7-.7 .9-.8zm4.6 3l-.1-1.5-.6-1.6 .5 .7 .2 .8zm42.8-3.4l-1.1 .6-1.2-.1 .8-.2 1.8-.8 .6-.6 .8-.3zm-349.8-239.4l-1.1 .2 .3-.8 .4-.7zm.5-13.6l-.7-.5 .4-1 .4 1.3z",ye="M461.5 441.9l 2.8-.5-1.6 1.2-1.5 .3zm15.7-7.4l-1.6 .8 1.2-.9zM568.3 386.1l-2 .2 1.7-1zm-2.7-.3l-1.8-.4 1.5 .2zm-5.1 1.4l 2.2 0-1.6 1.1zM316.2 470l 4.1-.4 4.1-.6 1.4-.7 3.3-2 3.3-.5 2.9-.5 1.2 1.3 1 1.6 2.5 .1 1.9-1.3 1.9-1.2-.5-1.8-.5-1.6-1.2 1 3.6-2.8 2.1-1.6 2.4-2.7 .3-4.7 2.1-2.5 0-3.9-.1-1.9-.2-2.2 .2-1.9 1-3.8 1.9-1.6 3.4-1.9 11.8-3.2 1.5-.6 1.8-1.3 3.9-.7 1.4-.8 4.2 .4 3.6 .5 2.7 0-1.7-1.1 2-.6 2.1-.4 1.6 1.4 1.4 2.7 .2 2.9-.4 1.5-.6 1.4-1.4 2.1-1.8 1.7-2.1 3.7-.4 1.7 .7 2.4-1.7 1.7-1.1 1.9 2.2 .6 .5 1.5-1.7 1-.2 1.6 1.2-.9-.3 3.4-.4 3.2-.8 1.8-.2 2.7-.9 2.3-1.4-2-1.3-.9 .3-2.6-2.2 .3-.7 2.7-2.2 .7-1.4 2.4-1.6 2.9zm-121.3 0l-1.7-2.3-2.5-2.6-1.6-1.1-2.7-1.4-1.5-1-2.4-.9-3.9-2.2-1.2-1.7-.7-1.6-2-1.9-2.2-3.5-.9-3.2-1.1-2 1.6-1.3 1.9 0 1.5-.8-.7-2.2-2-.4 1.3-1.8 1.2-1.2 1-2.7 0-1.6-2.2-3.1-1-2.6-1.3-2.2 .3-4.2-1.5-3.8-1.7-2-3.2-3.8-1.8-1.8-1.7-3.3-1.8-2.2-2.2-3.6-1.6-1.8-7.4-6.4 2.6 1.7 .3-1.6-1.8-.4-1.6-.5-1.5-1.1-.6-2.2-2-2.6-.7-1.4 1.5 .9-2.5-2.4-3.5-2.7-.8-2.1-2.8 .4 1.9-2.5-1.5 .6-2.2 .3-2-1.9-.1-3.8 1-1.2 1-1.3 1.8 .1-1-1.4-.5-2.3-2.1-2.5-2.2 0-1.6-1.1-.6-1.5-.2-1.9-3.8-2.1-2-2.3-.7-1.7-.4-2.6 .6-1.7-1.8-1.8-1.9 .1-2-1.2-1.6-2.1-1.7-3.7-2.2-1.3-1.4-2.5-.6-1.4-1.3-2-1.1-1.7-.3-3.2-1.6-1.3 0-2.4-1.5-2.5-.6-2-.7-1.6 0-1.8-.4-2.3-1.1-2.8-.8-1.9-.4-1.9 .5-1.7-.1-1.5 1-1.5-1.4-.9-3-1.2-1.4-.9 .1-1.6-1.2-1.3-1.8-1.2-1.7 1.2-1.8-.8-2.7-2.8-1.5-.8-2.2-2 .8 1.5 .2 1.9-.8 1.3-1.1 4.7 .9 2.7 .2 2.5-.1 1.8 .4 1.5-.7 3.4 .6 2.8 1.4 1.9 2.1 2.4 1 1.8 2.3 2.5 2.4 4.7 .2 2.3 1.8 .9 1.2 1.1 .8 3.8 1.4 .9 .8 1.5 .6 1.9 .1 2.7-.1 2.2 1.8 2.3 2.2 2.1 .3 2.2 .8 2.2 1.9 1.6 1 3.2 0 2 1 1.5-.4-2.4 .4-1.5 2.3 2.5 .1 1.6 .6 2.3 .5 1.9 .6 1.8-.2 2.4 .2 1.9 1.4 2.9 1.3 2.1 1 3.6 1.4 2 .6 1.7-.7 2.4 .3 4.2 1.2 1.7 1.4 .6 1.2-1.4 3.3 2 1.4 2 .8 1.3 1 1.8 .2 1.8 1.9 1 .9 1.6-.7 3.2-2.2 1.5-1.2 1.1-2.4 .9-1.8-1.7-.7-4.3-1-2.4-3.7-3.2-1.3-1.9-1.4-1.3-1.5-1.9-4.1-3.4-1.6-1.6-1.1-1.6-1.5-.4-2.5-3.7-.4-2.6 1-3.4 .5-2.1-.5-1.8 .1-1.7-.3-1.9-1.9-4.1-1.5-1-1.5-.7-3.6-4-.9-1.8 0-2.9-1.6 1.7-1.7-.3-2 .6-1.5-2.1-.8-1.3-1.7-.6-1-1.7-2.4-1-1.2-1-.3-2-2.1-2.4-1.3-1.8-1.4-1.2 2-.9 2.8 1.1 2.2-.4 1.4 1.8 1.7 .8-1-2.1-.8-1.4 2.4-3.3 .9-2.5-.7-2.4-1.6-1.8-3.2-5.2-1.9-2.7-1.1-1.5-1.8-.9-1.4-1.6-2.4-2.3-1-1.2-.5-2.4-.1-1.9 .2-2.8-1.7-1.7-.1-1.9 .3-1.8-2.3-3.8 .2-2-1-3.2-1.3-2-.2-2.6 .8-1.8-2-2.3-.3-2.7-1-1.5-.4-3.1 3 .4 3 .3 3 .3 3 .3 3 .3 3 .2 3.1 .3 3 .3 .2 1.8 4.1 3.3 4.6 2.7 4.8 2.7 4.7 2.6 4.8 2.6 4.7 2.6 4.8 2.5 4.9 2.6 3.7 .4 3.8 .5 3.7 .5 3.8 .4 3.8 .4 3.8 .4 3.8 .4 3.7 .4 .3-2.8 .3-2.8 2.3 .2 2.4 .3 2.3 .2 2.4 .2 2.3 .3 2.3 .2 2.4 .2 2.3 .2 1.1 1.3 .8 1.7 1.1 1.3 1.3 .8 2.1 2.1 3 3.5 2.5 2.3 1.8 1.3 1.3 1 1.4 2.6 1.4 4-.1 1.8 .6 1.7 1.1 2.3 1.1 1.4 2 1.3 1.1 1.2 1.3 .9 1.5 .5 2 1.1 2.5 1.9 1.8 .9 1.9-.4 1.6-1.8 .9-1.5 .5-1.6 1.2-2.5 1.4-1.3 1.5-.1 1.5-1.2 1.9 .6 1.9 .4 2.6 .3 1.6 0 1.9 .2 1.4 1.8 2.8 2.2 1.3 1.9 1.8 1.7 1.1 1.5 1.1 3.1 1.6 2.6 .8 1.4 .4 2.2 2 2 1.2 1.5 1.2 2.3 1.5 1.8 1.8 1.1 1 1.2 .2 1.8 .3 2.1 0 1.9 1.7 2.5 .8 1.5 .7 2.4 .7 1.5 2.7 .9 2 1.3 2.4 .6 2.4 1.4 2.2 .6 3.2 .2 2.4 .7 1.7 1.2 1.8-.7 1.6-.2-.2 2.5-.7 2.1-2.2 4.5-1 2.7-1.7 7.8-.5 5.2-.1 2.4-.4 6 .2 4.5-.8 2-.4 2 .9 4.2 .2 2.2 2.2 3.7 1.2 1.2 1.5 1.1 .3 2.2-.9 2.1-.2-2.4-.4-1.8-1.6-1.9-1.9-3.2 1.4 5.2 1.4 1.5 2 4.7 1.9 3.7 1 2.3 5 5.2 3.1 3.9 1.1 3.7 1 2.7 2 1.8 1.7 1.7 .9 1.9 1.7 1.1-1.8-.5 1.3 1.2 2.4 .7-1.2-.9 2 .5 4.6 .1 2 1.5 2.7 .6zm199.3-30.1l-.7-2.2 1.7-1.1zm-288 19.1l-1.7-.8 1.5 0zm-11.4-131.6l-3.3-3.8-.7-1.5 .2-2 1.7 1.4 .2 1.9 1.8 .8 0 2.1zm-23.7 8.6l-2-.8 1.3-1.3 .1-1.5 1 2.3zm34-6.5l-1.2 2.8-2.4-1.3 .9-4 2.2-.6 .2 1.5zm-65.5-10.8l-1.3-2.4 1.4 1.1zm299.2 146.8l-1.6 .1 2.7-1.4zm-213.4-72.1l-.9-2.3 1.1 1.9zm-12.4-25l-1.4 1.9 .5-2.3zm-9 19.3l-3.4-2.2 1.8 .2zm-3.9-2.4l-1-1.5-.4-1.5 .1-2.3 1.2-4.1-1 4.9 .6 2.1 .5 1.9zM511.5 443.2l 1.5 .2 1.6-.1 2.7 .6 5.6 .7 1.7 1.9-1.9 1.8-2.6 .1-1.8-.1-1.3 .8-1.6 1-1.7 2.1-2.1-1-3.7 .5-2.4-1.1-1.5-.5-1.1-1.3-3.1 0-.6-1.5 1.1-1.5 1.5-.3 1.8-1.1 5.7-.8zM570 431.7l-2.3 .7-1.4 1-1.4 .6-4.8 .7-2.7 .1-1.5 .4-1.5 .7-1.9 1.8-1.9 .2-2.7-.9-2.8-.3-.2-3.5 1.7-.9 1.5-.1 1.6 .1 3.4-.5 9.2-1 1.5-.1 1.3-1.4 2.8-1.3 .5-1.7-1.6-.4-2.4-1.3-2.3-1.7 0-2.2 .3-2.7-2-.5-2.4-.5-3.1 .5-1.6-.6 1.1-2.1 2.1-1.2 2.7-1 2.9-.4 2.5 .4 2.6 .2 2.8-.6zm-7.1-5.2l-3.2 .7-2.7-.7 1.2-1.2 3.1 .5zM449.6 395.7l 3.1 0 2.4-.6 2.2 .5 1.9-.7 4.1-1 1.3 .9 2.2 .5 2.3-.5 2.5 .4 1.6-.4 1.9 1.4 1.8 1.8 2.4 1.1 2.1 .4 3.3-.8 1.5 .1 7.7 1.6 2.3 1.3 1.4 .6 2.8 .7 1.6-.2-1.2-1.1 3 1.1 1.6 .7-1.5 1.1 1.6 1.3 1.5-1.7 2.2 1.1 1 1.5 1.6-.7 2.1 .6 3.5-.3 2.3 .7 2.1-.3 2-.4 1.7 1.1 .3 1.9-1.5 .7 2.7 .6 2.1-.3 1.4-.6 3.1-.2 2.8 .6 3 1.7 1.5 .3 1.8-.4 1.3 .9-.6 1.6-2.2 1.1-2.5 .9-2.3 1.3-1.7 1.3-1.8-.5-1.4 1.8-3 .8-2.6-.3-4.6 .7-4.1 1.4-3 .9-2.5 1.2-2.5 .5-2.8 1.1-3 .7 1.5-3.2 3.5-3.6 1-1.6-1.3-1.7-2.1-1-2.8 .5-3.1 .4-1.6 .3-1.5-.3-2.6-1.6-1.8-.7-1.6-3.3-1.6-2.4-2.3-.9-4.1 1.7-2 0-6.7-.7-2.8-.5-2.2-.9-1.1-1.1-1.2-.9-5.4 1.9-1.9-.7-1-1.5-.2 1.6-1.5 .8-5.5-.2-1.9-.8-1.5-1 3.6-1.6 .5-1.7-1.8-.7-10.4 1.5-1.2 1.4-1.6 1.3-1 1.3-1.9 1.9-2.1 1.8-1.8 .2-3 .7-.8 2.6-1.6 .8-3.4 2.3-.8-1.6-1.5 .3-1.7 1.2 2.6-2.7 1.9-.4-.4-2.7 0-1.6 .8-1.3 1.7-2 9.4-5.9 6.7-2.1 3.4-2 2.8-.9zm50.1 5.5l-1.9-.1-1.3-1 1.7-.3 1.7 0zm-4.8-3.3l-1.8 0-1.3-1 2.1 0zm-7.5-1.8l 1.6 0 1.6-.5-2 1.4-1.6-.2zm9.5 3.4l-1.6-.1-.1-1.7 1.4 .8zm-53 17.3l-3.2 2.2-2.6 .1-1.5-1.3 1.6 .3-.7-3 .8-2 2.8-.1 1.7 1.6 .9 1.6zm35.1-20.4l-2.1-.1-1.4-1 3.1 1zM10.6-26.2l 1.9 1.2 .4 2.2-1.1 1.5-3.1 .4 2.5 1.2 .9-1.3 1.2-2.1 1.6 0 2.1-.5-.6 1.5-1.9 1.7-1.1 1.2-.9 1.4-1.2 2.4-1.2 1.1-2.7-.1-1.8-1.9 1.4-.7-.3-1.5-.9-1.9 .2-3 .5-1.7 1.5-2.5zm.8 13.5l 0 2.4-2 1.1-.2 1.7 1.6 1.4-1.6 1 .3 1.9 .9 1.3 .3 1.5-1.3 1.4-.9-1.6-.1-2.3-.9-2.4-.8-3.3-.4-1.8 1.4-1.2-1.8-1.8 2.6-.1 2.2-.1zm19.4 42.9l 3.1 2.8 3.5 2 2.4 1.8 1.6 .8 1 1.8 .1 2 .8 3.8 .5 1.7 0 2.7 1 1.7 3 2.6 1.2 1.4 .6 1.6 .2 2.3 .4 1.8 .1 3.3 .9-1.2 .3 3.2-1.8 .2-3.5-.9-1.3-1.1-1.8-1.5-2.1-1.8-1.1-1.1-1.6-2 2.3-1.9 1.4-1.2 .6-1.5-1 1.4-2.7 .3-2.4-.1-1.2-1.6-1.1-1.2 1.9-.6-.9-1.3-1.3-.8 .9-1.3-1.7-.8-1.8-1-.7-1.5 3.6-.2-1.4-.7-1.1-1.1-.5-2.3-1.4-1.4-1.8 .2-.2-1.6 .5-1.6-1.5 0-1.7-1.7-1.6-.1 1-1.9 .2-2 2.1 .3 .8 1.3 .3-1.7-1.3-1.4-1.4 1-1.4-.6-1-1.9 .1-1.8 2.3-.7 2.7 1.5zm251.6-60.2l 0 1.8 .4-1.8 8.2 0 .9 2.1 .7 1.8 .9 2.8 2.1 4.5 .6 1.8-.2 1.5-.7 2.1-1.2 1.5 1.9-1.4 1.5-.1 1.9-.6 5.9-2.8 1.5-.3 2.1 .2 1.8 .7 2 1 2.1 .7 3.2 .5 2.8 .4 2.1 1.4 1.8 1.2 1.4 .7 1.4 .7 1.6 1.4 2.8 3.2 2.1 .7 2.7 .4 4.1 1.2 1.8 .4 2.3 .4 2.2 1.1 1.3 1.2 1.6 .8-.5 3.3 .8-1.8 1.9-1.1 1.6 .1 2.4-.7 1.8-.5 3.1-.2 3.4 0 1.5-.5 1.6 .7 1.6-.3 1.5 .7 1.8 2.4 0 4.8 0 1.6 .7 2.1 1.2 1.1 1.3 2.2 .5 1.8 0 1.6 1.1 3-.1 2-.2 1.8 1.1 1.7 1.6 1.1 1.7 1.7 2.6 2.3-.1 1.8 1.7 .8 1.7 1.1 2.8 .9 2.5 1.7 1.3 1.4 1.1 1.6 .8 1.6-1.4 1.9-.9 2 1.1-1.1 1.2-1.8 1.6-.5 2.5 .5 3.1 2.3 2 1.2 1.2 1.2-1.3-1.7-1.9-1.3-1.2-1.5-.1-2 .4-1.5 .3-1.6 1.4-1 1.4 .9 1.4 1 1.1 1.9 .2-1.7 .6-1.6-2.7-2.4 .3-1.6 .1-1.5 1.2-2.6 .3-1.6-.7-1.7-1-1.5-1.2-.9-.8-1.6-.3-1.7-1.6-1.5-.9-1.9-1-2.4-.9-1.7-1-1.8 .4-1.6-.9-1.3-1.7-1.5-.8-1.4-1.4-1.2-1.1-1.7-.9-1.2 3.9-4.6 2.6-2.4 1.9-2.3 1.3-1.4 .9-1.7 1.9-3.2 .6-1.6 .8-2.9 .7-1.9 .4-1.5-.3-3.3-.5-1.7-.7-2.5 160.2-1.3-1 2.8-1.3 4.2-2.3 1-2.7 2.3-1 2.1-1.5 1.3-1.5 .9-.1 1.8-.9 4.9-.1 1.5-.8 2-.4 2.9-1 1.6-.8 2.8-2.4 1.5-2.6 1.2-2.2 2-3.3 2.9-1.4-.7-2.5 .6-1.6 .3-2.7 .9-1.5 .9-1.4 .6-3 1.9-2.2 .2-2 1.6-2.6 .6-2.4 1.6-2.4 .7-4 2.3-1.6 .2-.7 1.6-1.8 .7-1.1 1.1-.9 1.7-1.1 1.4-.2 5.5 .6 1.9-.3 1.5-4.7 3.2-1.4 1.3-.5 1.6-1.2 1.7-1.4 3-1.1 3.9-.2 2.6-.8 2.1-1.3 1.4-2.2-.3-3.4-.1-5.3 .7 1.7 .5 2.7-.7 3.3 .3 1.5 0 2 .7 .2 1.9 0 1.7-1.6 5-.8 1.4-.8 4.1-1.6 2.4-.8 1.3-.6 2-2.5 2.2-2 .8-.9 1.3-1.2 1.1-2.8 4.5-2.1 1.8-.8 2.1-.5 2.4-.9 2.5-1.9 .9-1 2.3-3.3 1.4 3 .4-.4 1.6-1.8 2.1-2.2 3.3-2.3 1.1-1.3 1.3-1.4 2.1-2.4 4.3-1.5 2.2-1 1.8-1.8 3-.6 1.9-.5 1.9-.5 2.2-2.3 .6-1.6 .5-2.9 .7-2.5 .6-3 .7-2.1 .5-2.3 .6-2.1 1.8-1.4 1.1 1.2 1.5 .8 2.8 1.1 1.3 .7 1.4-1.7 1.9-2.2 1.8-2.5 2-2.2 1.7-1.7 1.4-3.7 1.6-3 1.3-2.2 1-1.8 1.7-2 1.9-1.7 1.6-1.9 1.8-1.9 1.7-2.3 .4-1.8-.6-1.6-.8-1.4-1.5-.4-2.1 .3-2.1 1.7-1.4 .8-1.5 1.5-2 .2-1.5 0-3.6 .4-3.3 .5-2.8-.9-4.3-.8-2.3-.8-2.1-.9-2.4-.8-2.2-.8-2.1-.8-2-.7-2-.6-1.5-.7-1.7-2-.9-1.5-.6-2.6-1-2.1-.9-1.8-.8 .6-2.4-1.6-1.3-2.4 1-1.9-1.6-.5-1.8-.4-1.6-1.8 .1-1.3 1-1.6-.8-1.2-1-.6-1.6-.7-1.6-1.9-.7-1.8-.7-1.8-.8-1.8-.7-1.8-.7-1.8-.8-1.7-.7-1.8-.8-2.3-.9-2.2-.9-2.7-1.1-2.5-1.1-2.3-1-1.6-.6-2.2-1-1.9-.7-1.9 .7-2.2 1.6-1.3 1-1.6 1.1-1.5 .5-2.7 0-1.8 .2-1-1.2-1.9 .4-2.4 .1-1.6-.1-2.2-.6-1.3 1.3-1.4 .7-2.2-.4-1.9-1-1.3-1.2-1.5-.4-1.4 .9-1.4-1.9-2-1.1-2.3-.8-2.2-.1-1.6 1-2 .6-1.3-1-1.8-.5-2.9-.4-1.8-.4-.8-1.5-.9-1.7-.4-1.5-.2-1.7-2.5-1.3 .1 2.1 .1 2.6-2 .1-3.5 .1-3.6 .2-3.5 .1-3.5 0-3.5 .1-3.6 0-3.5 .1-3.5 0-3.6 0-3.5-.1-3.5 0-3.6-.1-3.5 0-3.5-.1-3.5-.1-3.6-.2-3.5-.1-3.5-.2-3.6-.2-3.5-.2-3.5-.2-3.5-.2-3.5-.3-3.6-.3-3.5-.3-3.5-.3-3.5-.3-3.5-.3-3.5-.4-3.5-.4-3.5-.4-3.5-.4-3.5-.4-3.5-.5-3.5-.4-3.5-.5-3.5-.5-3.4-.5-3.5-.6-3.5-.5-3.5-.6-3.4-.6-3.5-.6-3.4-.6-3.5-.7-3.4-.6-3.5-.7-3.4-.7-3.4-.7-3.5-.7-3.4-.8-3.4-.7-3.4-.8-3.4-.8-3.4-.9-3.4-.8-3.4-.8-3.4-.9-3.4-.9-3.3-.9-3.4-.9-3.3-1-3.4-.9-3.3-1-1.6-1.5-1.4 .8 .4-1.7-.5-1.5 2.2-.3 .9-1.2-2.5 0 .6-3.1-1.4 1.3-1.5 .3-2.4-1.8-.9-1.8 .8-1.6 .8 1.6 1.9 .3-1.5-.8-.2-1.6 .7-2.2 1.4-1-.8-1.6 .1 1.6-1.2 1-1.2 1.2-2 .4-1.4-.9-1.1-2.4-.1-1.5-.4-2.6-.3-1.6 1.5-1.8 1.2-1.4 .5-1.9-1.2 1.7-1.5 1.6-3.2-.9 .2-1.9-1.3 1.7-1.6-.9-1.9-.4-2.2-1.2 1.6-.7 1.5-.1-2.2-.8 .4-1.7 0-2.1-3.8-.4-2.1-1.1-.9-1.3-.7-1.6 0-2.5 1.3-1.7 2.4-1.6 3.5 .5 1.8 .3-2-1-2.3-.7-2.3 1.1-1.6-1.1 .5-2.2 2-2.2 .5-2.6 2.2-.6 2.7-.3 1.1 1.8 .3 1.5 .6 1.9-.4-2.3-.9-2.3 0-1.8 2.2-1.3 .8-1.4-1.3 1.3-4.6 2.3-1.5-.1-2.2 1.5-1.6 2.2-1.6 1.6 .4-2.7-.4-2.4 3.1-1 .5-1.7-1.8 .5 1.6-2.9 1.4-1.9-1.6-.9 .5-4.1-.4-1.6-1.1-1.6-1.2-1 .2-2.2 1.8-1.4 .1 1.8 1.8 2.6 1.5 .1 1.3 1 .7 2.3-.4-2.5-1.5-1.2-1.5-.8-.3-2.3 .6-1.4 1.6-.2-2.3-.7-3.1 1.3-1.1 1.9-2.2 .9-1.2 .9-.9-2.6 .1-1.9-1.8-2.2 1.3-2.4 1.6-.9 .8-1.4 2.1 0 1.5-.3-1.9-.7-1.5 0-.9-1.6-.1-2.1 .9-1.3 .9-1.2 2.3-1.4 2.6-2.5zm287.6 84.9l 0 1.5 0 1.7 0 1.9-2.3-.1-2.2-2.8-.6-1.4-.1-1.6 .5-2.2 0-5 0-2.1 .8-3 1.4-1.1 2 2.4 .5 2 0 7.7-1.6 2.8 1.1-1.1zm0 11.2l-1.2 1-2.2 3-1.5 1.6-1.4 2-1.7 1.6-1.7 1.8-1.8 1.9-2 .7 .6 1.7-1.4 1.1-1.9-.9-.8 2-1.9 0 .5 1.6 .5 1.6-.5 1.7-1 2.7-.6 1.6-1.2 3.3-1.6 1.5 .4 1.5-1.8 .7-1.5 .5-1.6-1.7-1.6-.5-3-2.4-.7-3.8 .9-3.1-1.6 2.5 .4-1.9 1.6-1.9 1.6-1.9-1.5 1.2 4.5-7.9 .9-1.2 2-1.9 1.3 1 2.4 .6-1-1.3 2.6-3.4 2.2-1.2-1.6-.3-2.3 1.2-1.5 .3-1.9 1.1-2.2 .7-.7 1.5-1.6 0 .2-1.5 1.3-2.7 .6-2.1-1.6-.8-.8 3.5-1.7 2-1.4 1.6-1.4 2.5-2.2 2.5-2.2-.3 .2-1.5-.9 1.5 .9 1.2-1.2 1.7-2.7 1.8-1.6 .5-1.7 0-1.6-.1-1.9 0-.4-1.6-1-1.3-.6-1.4-1.5 .2-1.5-.5-.3-1.5-1.1-2.3-.8-2-.7-1.5-.7-1.9-.6-1.4-.8-2-.8-1.8-.7-1.8-1.4-.6-1.8-.8-2.1-.3-1 1.4-1.3 .9-1.5 1.3-1.5-.4-.8-1.8-1.6 .1-.4 1.7-.4 1.6-.5 2.4-.9 3.5-.5 2 .4 1.8 .4 1.6-.5 1.5 0 2.6 .5 2.2 0 2.4-.9 2.4-.3 2.1-.5 2-1.5 1.3-2.2 1-.4 3.9-3.4 1.2-3.5 1.1-3.5 1.1-3.5 1.1-3.4 1.1-3.5 1.1-3.5 1-2 .6 2.6-3.2 1.7-1.2 1.8-2.6 1.6-.9 0-2.2 .3-2.3 .5-1.6 .2-2.1 1-1.5 1.8-1.6 1.3-2.7 1.7-1.8 .6-1.7 1.4-1.5 1.7-.9 1.6-1.4 1.3-.9 1.7-1.9 3-3.5 .7-1.4 .6-2.5 .8-1.5 .9-3.7 .9-3.1 .2-2 .9-1.4 1.4-3.7 .9-1.5 1.5-1.9 1.6-2.9 2.2-2.3 1.8-2.5 2.8-2.6 3.1-3.5 2.7-2.3 2.1-1.1 2.4-1.6 5.5-1.4 2.4 .2 3.2 1.1 1.1 1.2-2.5 .6 2.8 .9 .7 1.7 0 1.8-1.8 1.6-.2 2-1.1 1.5-1.6 2.6-1.6 .6-2.6-.1-1.7-.4-.7 1.6-1.8 .8-2.5 2.1 1.8-1.4 2.1 .2 3.1-.2 2.5 1.9 1.5-.5 .6-1.4 2.2-2 2.9 .4-.3 2.3 .6 2.6-.6 2.2-1.1 2.3 2.2-.7 1.7-.4 .3 2.3 1.7 1.9 2 1.8 1.1 1.7 1.4 1 2.7-.9 2.6-.4-.3 2.2 1.7 .1 1.9 .6 1.4-.9 1.5 .2 2.1-.6 1.6-.6 1.8-.3 2.3 .6 1.5-2.3 1.2-2.5 1.5 1.5 2.1 0 1.7-.9 2.2 1.4-.8 2zm0-49.2l-2.7 1.6 .1-1.6 .8-2.2 .6 1.6zm0-1.7l-.6-3.3-.2-2.7zm0-8.8l-1.4-1.4 0-1.7 1.4-.7zm0-4.7l-1.3-.9-.8-4.9-.5-2.4-.7-3.5-.1-1.8-.4-1.5 .6-1.6-.2-2.2-.1-2.8-.5-2 .7-2.2 1.4-2.2 .6-1.6zm-24.9 19.9l-3 1.7-2.7 .4-2 .5-2 .2-4.8-.3-1.6-1.2-2.2-.7-4.9-.2 .8-2 3.8-.8 3.7-.8 1.7-.2 2 0 2.1 .2 4.9 .7 2.9 .4 1.8 1.2zm-.3 37.7l .5-1.6 2-.1 1.6-.1 2.6-.8 1.8-1.1 2.1-1.4 1.9-1 .7 1.6-.7 1.4-1.2 1.6 .8 2.1-1.2 1.5-1.8-.6-1-1.4-.9-1.3-1.2 1.7-2.7 1.7-1.7-.4-1.6-1-2.1 .7-.7-1.6-2.6 0-.4-1.6 .3-2 .9-2.7 .9 1.7-.1 2 2.2 1 .7 1.5zm-155.3-32.5l-2.1 .3-2.8-.6-3.9-.5-1.8-.8 .7-1.7 4-1.6 1.6 0 2.2 1.6 1.3 1.2 .8 1.6zm2.5-44.6l-.5-1.7 0-1.7 1.1 1.7zm-1.2-1.3l-.3 2.7 0 2.4-.6-3.1-1.1 2.8-1.2 1.1 0-2.8-1.4 2.3-1.3 .9 .7-3 .8-1.9 .3-2.1-.3-1.5 .6 2.6-.1 1.6 .8-1.3 0-2.4-.3-1.8 1.3 .8 1.4 .9zm-6.8 2.5l .2-1.9 1.4-1.8-.1 1.7zm-358.2-.7l-1.6 .9-.9-1.7 1.3-1.3 1.2 1zm-1.5 10.4l-1.2-3-1-2.4 .5-1.8 1.3 1.7 1.1 2 .3 2.8zm3.5-20.8l 2.7-1.3-.9 1.4-1.6 .3zm4.3 27l-1.3 3.9-1.3 1.8-.9 1.2-.1-1.9 .4-1.6 .9-1.9-1.5 .7-.5-2.3 .1-1.9 1.1-1.3 1.1-1.6 1.9 1.5zm16.9 51.9l-1.4-1.2-.8-1.5 1.6 .7zm-18.7-7.2l-1.7-2.1 .6-1.4 1.6 .9-.1 1.8zm13.2-2.1l-.4-3 1.2-1.1 .5 1.5-.5 1.9zm-16.3-38.6l-1-1.7-.1-1.7 1.5 1.4zm2.2 15l-.9-2.4 1.5-.5 0 1.6zm1.3-12.2l .3-2 .7-1.7 1.7-.5-1.5 2.7-.9 1.3zm-2-10.6l-.5-1.5 1.1-1.2zm22.8 66.8l-.5-2.4 .7 2zm503.2-19.3l-.9-1.6 1.2-3 .9-1.2-.8 2.5-.4 1.7zm-22.8 2l-.1 1.9-.4-1.5zm-60.7 55.7l-1.8 .5-1.4 .8 1.8-2.2 .8-2.1 .5 2zm-85.6-123.5l-.9-1.4 1 1.2zm16.5 57l-1.7 .1 1.6-2 .3 1.7zm-349.6 26.7l-1.1-1.1-.6-2.2 1.1 2.2zm-7.7-17.7l .4-1.8 .3 1.5zM374.8 470l 1.7-3 .7-2 1.8-.6 .3 1.5 2.7-.2 .7 1.5-.5 2.8zm9.7 0l .5-2.2-.2 2.2zM494.8 372.7l-.9 1.3 1.5-1 1.4 2.7 .1 3.1-2.2 .4-.7-1.6-.9-1.8-2.1-1.8 1.7-.9 1.5-.7zm1-21.5l-1.4-.9 .6-2.2-.3-1.7-.1-1.7-.5-1.7-3.6-2.8-3.3 0-1.6 .4 1.6-.8 2.9-.3 2.1 1.6 1.3 .8 2.6 1.1 .8 2.3-1.2 1.5 .4 3.6zm58.5 46.3l-1 3-2.6 1.2-2.9 .9-.4-1.6 1.3-2 2.6-.2 1.8-1.1 .6-1.6zm-61.5-30.2l .3 1.5 .3 1.5-1.4 1.5-1.6 1.4-1.3-1.3-1.5-.6-2.3-1.3 2.1-.8 .1-3.4-1-3.4 2.1 .2 1 1.6 1.9 2.2zm-12.8-23.2l 2.1-.2 2.3-.6 1.6-.8-3 2.1-2.9 1.6-1.5 1.1-1.5 0-2.4-1.6 2.3 .9 1.6-1.3 .1-1.8zm16.5 18.4l-2.1 .5 2.2-1.4zm42.3 19.2l-2 .7-1-1.4 1.6 .6zm-7.5-15.5l-.6 1.6-.6-1.8zm7.2 22.2l .6-1.6 1-1.6 .9-1.5-1.1-1.7 1.3-1 .6 2.3-1.1 2.7-1.2 1zm-35.3-33.6l 2.1 1 1.6 .1 2 1.4 1.4 3.6-.1 1.7-1.5-.2 .7-2 .1-2.3-1.6-1-1.2-.9-1.5 0-1.6-.8-1.7 .5 .3-1.7zm15.8 22.5l-3.6-.9 1.8 .2zm10.6 4.6l-1.9-1.8-1.9-.1-.4-1.9-1.7-2.2-1.1-1.3 1.9 1.5 2 3.3 1.6 .4zm-8.4-14.8l-1.7 1.2 .4-1.8-2.6-2.2-2.1-1.6 2.9 1.9zm29.8 15.2l 2.5-.2-1.7 .7-2 .4zm3.8 11l-1.4 1 .4-1.5z",D1="M330.8 391.7l-.7-.6-1.2-.9-1.7 .4-1.8 .3-1.3-.1-.9-1.1-1 0-1.2-.9-.7-1.1-.8-.2-1.5-.7-1 0-.4-1.7-.1-1.2-.7-.9-.6-.8 .1-1.2 .3-.8 1.3-.8 .3-.8 .4-.8-1.6-1.1-.9-.3-1 .2-1.1 .4-1-.1-.7-.9-1.2-.2-.8 0-1 .6-1.3-.5-.9-.7-1.6-.4-.6-1.2-1.5-1.4-.8-.4-.9 .7-2 1-.9 .4-.9 .7-.1 1-.2 1.2-1.1 1-1.2 0-2.2 1.4-.8-.1-.6-.7-1-.3-1 .5-.4 1-.2 .9-.8 .6-3-2.6-.7 .4-.5 1.4-1.8-1.7-.9 .5-.8 .9-.6 1-.7 .5-.7 .6-.8-.2-.6-.7-.5-.7-1.1-.7-1.3-.6-.9-.4-.9 0-.6 1-.7 1.1-.8 .9-.6 .6-.9 0-1.6-.3-1.1 .6-.8-1.2-1 .3-.5 1.5-.6 .6-.1 1.3 .1 1.2 .3 .8 1 1.2 .5 1.2 0 1.9-.1 .8-.2 1.6 0 .9 .9 .9-.9 .9-1.1-.3-.9-.6-1 0-1.8 .5-.7-1.1 0-1.2-.1-1.5-.6-.6-.1-1.5-1.2-.4-2 .9-1.7 1.6-.8 .4-1.7-.2-1-.2-1.4 .4-.8-.3-.6-.9 .2-1.1-1.3-.5-.4-.7 0-1.6 .2-1-1.4-.7-2.4-.6-2.2-.3-.9 .1-1.1-.3-.2-.8 .3-1 .5-1 1-1.4 .1-1 0-1.1 .5-1.6 .9-1.1 .4-.9-.8-.7-.8-.4-1.3-.1-1.7-.4-2-.8 .2-1.3 .1-.8-.7-1.2 .2-1.6-.4-1.3-1.1-1.2 .3-1.4 1.4-1.4-2.6 .1-.9-.5-1.4-.1-1.6 0-2 .4-2 .8-.8 .6-.8 .3-1.3-.2 .1-.9 1.4-1.5 .2-1.1-.3-1-.5-1.3-.9-.8 .1-1.6 .6-1.6 .9-.5 .8-.5-.3-1.1 .1-.8 .6-1.3 .6-1.1 1 .3 1-.6 .6-.6 .4-.8 .5-1.7 1.6 .1 1.1-1.2 .8-1.2 .9-.4 1.1-.4-.6-1.6-.3-.8 1.1-.7 .1-1.8 .5-1.5 .3-1.7 .1-1.3 0-1 0-1.1-.1-1.9-.3-1.7 .1-2.6-.2-1.7-1.4-1-1 .1-.7 1.1-.7-.7-.3-.8-1-3.5-.1-1-.1-1-.7-.8-.9-1.2-.6-.6-1 0-.7-1.3-.9-.6-1 .6-.8 1.1-.8 1.1-2.1-1.1-.7-.4-1 .3-1.4-.3-1.8-1.2-2.2 .4-.7 .4-.8-.6 .5-.9 .8-1.2 1.9-1.7-.2-.8-.7-1.5-.3-1-.9 .2-1.9 1.2-.3-2 1.5-.8 .7-.5-1-.5-.9-1.6-.9-.8-1.5 .5-1.9 .7-2 1.1-.2 .8-.8 .9-1.4-.1-1.3-.7-1.4-.7-2.3-.5-.3-.9-1.1-.8-1.6 1-1.8 .7-1 .9-.9 .8-1 .1-.5 1.1-.8 .6-1.5 .7-1 .4-3 .1-1.1 .1-1.1 1.5-.5 1-.9 .8-1.7 .9-1.8 .8-.7 .9 .3 .8-1.5 1.1-1.4 .5-1.4-.2-1.2 .1-1.9 .7-1.5-.4-1.1-.3-.8 0 .3-1.9-1.4-.8-1.3-.6-.8-.8-1.3 .4-.8 .5-1.1-.3-2.4-1.2-.9-.2-1.5-.1-1.2-.3 .1-1 0-.8-1.2-.6-1.1-.4-1.2-.3-.9 .1-.8 .3-.8 .7-1 .2-1.2 .4-1.7 1.5-1.4 1.3-1.2 1.2-.8 1.2-.8 .8-.9 .5-.8 1.6-1.1-1.5 0-1.1 1.1-2.6 .4-1.2-.3-1.6-1.7-1.2-.9 .2-1.1 .4-1.6 .3-1.4 0-.4 .8-.8-.2-.9-.3-2.6 .4-1.3-.2-.9-.1-1.7-.3-1.5-.4-1-1.3-.8-.5-.9-.5-.8-.5-.5-.9-.8-.2-1.2 1.4-1.1 .2-.8-.5-.9-.9-.3-.8-1-.1-.2 1-.9 .8-.6-1-.5-1.8-.7-1.1-.7-.8-2.7-.5-1.9-.5-.8-.4 .3-2 .5-.9-.8-.6-2.2 .3-.9-.5-.7-.6-1.8-1.9-.5-.7-.8-.9-.7-.7-.3-1.5-.2-1.4-.2-.8-.7-.5-.7-.5-1.6 .3-1.2 .2-.9-.1-.9-1.6-.8-1.7-.9-1.6-.6-.8-1.4-.3-1.4-1.1-1.7-2.1-1.3-1.6-2.2-1.9-.5-.7-.3-1.6-.3-1.1-1.7-.7-2-.8-2.3 .1-2.1 2.4-.9 .4-1-.9-.3-.9 0-.8-1-.9-1-1.1-.5-.7-.6-.6-1.7-1.1-1.3-.9-.6-.7 .4-.8 0-.9-1-.5-1.2-1.6-1-1.2-1.2-.3-1 0-.6-.7-.8-1-1-2.4-.7-2.1-.9-.4-.6 .9-1.2 0-.9-.2 .4-1.5 .3-1.3 .6-.7-.7-1.6 .2-.8 .5-.8 .3-.8-.4-.8-1.1-2.6-.2-1.1 .2-1.1 0-.9-.1-.9 1.3 0 1 .2 .9 .5 .1 1.1 .5 .8 .6 .8 1.4 0 .8-.8 .9-.1 .7-2.3 0-1.2 .4-1.6-.4-.7 .1-1.3 .2-1.3-.7-1-.5-.8-.5-1.1-.4-.9 .3-1.8 .4-1.8 0-.9 .1-1.5 .4-.8 1.9-.7 .6-.7-.1-1.1-1.3-1.5-.6-1-1.3-.8-1.5-1-.4-2.1-.2-2.1-.2-2.4-.2-1.4 .9-2.2-.8-.5-.9 0-1.1-.6-1.3-.3-1.1-.3-1.2-.8-1.7-1-1.7-1.2-.8-.8-1-1.1-.4-.7 .2-1.3-1.6 .1-1.3 0-.8-.5 0-1.5-.7-.7-.6-.9 .4-.9 1.2-2.6 0-.9 .1-.8-.2-1-.6-1.3-.8-.8-.7-.5-1.1 .1-.2-2-1.7-1.6-.7-.4-1-.1-.8-.4-.6-.6-1.3-.7-.8-.5-.8-1.2 1.9-.6 1.1-.1 .7 .5 1 .5 1.2-.3 .8-.4 .5-1.2-.6-1.1-.5-.7 .4-1.3 .5-.9 .1-1.8 0-1.4-.2-.9 .2-1 .2-.9 1-1.3-.4-1.4-1.6-1.6-1.7-1.3-.8-.2-1.2 .2-.6 .6-1.2-.7-.4-1.8 .1-1.4 .1-.8 1-.4-.1-1.2-.2-.9-.2-1.6 .4-.7 .5-1 .8-.5 1 0 1-.8 .3-1.6 0-1.1 .7-.7 .8-.9 .7-.6 .8-.1 1.3 .2 1.6 0 2.1-1 1.5-.2 .6-1 .8-.6 .9 .9 .9 .2 1.2 .1 2.8-.9 .3 1.4-.3 2.2 1.7 .9 1.3-.5 1.3 .4 1-.4 .2 1 .8-.2 .9-.4 1.2-1.2 .6-.9 .4-.8 .9-.7 1.5-1.5 .8-.3 2.2 .9 .8 .2 2.4 .9 1.2 0 .9-.1 1.1 .3 1.4 .1 2.5-1.7 .5-1 1.7-.6 1.9-.6 3.8-.9 1.4-.4 1.8 0 2.4-.3 .9-.9 3.2 .4 .3-1.1 .3-.8 .4-.7 0-1.5 .1-1.4 .2-1.2 .7-1.1 2.1-.9 1 0-.5-.9-.5-.8 1.3-.8 1.1-.2 .9 .6 .4-1.2 0-.8-.3-1 .5-.7 0-1.7-.1-1.5-.1-2.5-.3-1.9 .1-1.5 .4-1.7 .2-1.3 .5-1.2 .5-.8 .7-.5-.4-1.1-.7-.7-1-.2-1.1-.1-.7-1 .8-.8 1.1-.5 1.4 .1 1.5-.1 .9-.1 1 0 1.1 .2 2.1 .1 2.5-.3 2.3-.2 .8-.2 .4 1.5 .5 .7 .9 .4 1.1-.1 1.2 0 .8 .9 .9 .6 .8-.9 .4-.8 .3-.9-.1-.8-1-.6-.8-.8 .1-.8 .5-.8 1-1.4 1.2-2 .8-1.7 1.7-2.3 1.5-2.4 2.3-3.5 .4-.7 .4-1.2 .8-.6 2.3 1.7 1.3 1.1 1.3 .8 1.4 .6 .8 .1 1.7 .2 1.4 .5 1 .3 .3 1.3 .8 .4 1.4-.5 .8-.4 1.1-.6 1 0 1 0 1-1.2 .8-.6 .3-1-.2-1.8 .4-2.9 .2-1.9 .6-1.5 .8-1.6 .8-1.1 .6-.7 2.4 0 1.6-.1 .9-.2 .8 0 1.7-1.2 .6-.6 .6-1.8 0-.9 .3-.8 1.2-.7 1.3 0 1.3 .3 1.3 .6 .8-.4 1.2-.1 1.1 0-.1 1 .2 .9-.6 .6-.7 .6 .5 1.1 .8 .5 .7 .8-.5 .7-.4 .9 1.2 .7 1.1 .6 .6 .9 .7 .4 .2 .8-.1 1.1 .7 .7 1 .9 .9 .8 1 .9 1.7-.2 1.1 .1 1 1.6 .5 .7 .8 .5 1.1-.6 .6 1.1 .8 1.2 .9 .5 .1 .9 .4 1.1 .1 1.2 0 .9 .4 1.4 .4 1.3 .4 1.2 1.1 .7 .2 .9 .4 1.6-.1 1 .1 1.1-.8 1.9-.5 .7 0 1.7 .2 .9 0 .8-1.1 1.1-.9 .7-.9 1.3-.5 1.5 0 1.4 .3 1.2 .6 1.3 0 .8 1.5 0 1.2 1 .7 .4 1 0 1.1 .7 1.2 .3 .9 .1 1.4 .2 1.1 .5 2 .5 1.3 .2 1.7-.1 1 .3 2.9 .7 1.8 .7 1 .6 .7 .9 .8 1.3 .7 .6 1.9 .5 1.2 1.6 1 .7 1.6 1.5 1.2 .7 1.4 .6 2.5 0-.1 .9-.3 1 0 .8 1.1 .7 .7 1.1 .7 2.7 1 3.3 .1 1.3 .3 .8 1.3 1.3 .7 1 1 1.1 .3 .9 0 1.2 2.2 .2 1.8-.1 3.1-.1 4.3 .9 4.4 .9 3.9 .7 1.9 .3 4.3 .8 2.5-.6 1.9-.5 .9 .1 3.6 .8 2.1 .3 2.7 .5 1.9 .2 1.5 .1 1.4 .4 1.8 2.4 .8 .9 1.5 .7 3.5 .8 2 .4 2.3 .6 1.5 .8 1.7 .9 2.2 1.2 2.4-.5 2.7-.6 1.6-.4 0 2.5 2.4 .2 1.8 .4 1.1-.7 .7-.9 1-.4 1.7-1 2.9-1.7 3.8-1.7 1.7-.9 1.4-.7 1.8-.5 1.6-.2 1.6-.4 3.8-.8 2.7-.4 .9-.3 1.4 0 1.8 0 1.2 .1 1.5-.2 2.2-.3 1.7-.1 .9-.2 1.2-.7 .9-.6 1.3-.7 1.6-.7 1.1-.7 .7-.4 .9-.4 .5-.8 .4-.7 .8-1.1 .6-1 1-1.5 .5-.7 .8-1.1 1.4-.7 2.1-1.1 .8-.3 .7-.9 .5-.7 1.3-.8 .4-.8-.6-1.4-1.8-1.7-.8-.7-.7-.9-.4-.9-.8-1 .5-1.7 .4-1.9 .4-1.8 .4-.9 .5-.8 1-1.2 1.1-.3 2.1 0 1 0 .7 .4 .9 1 1 .3 2.8 .6 1.2 0 .9 0 1.3 .1 1 .1 1.3-1 .9-.9 1.1-.7 1-1.4 .8-.8 .9-1.1 .5-.9 .1-1.1 .9-.6 .8-.2 1.5 .3 1.9-.4 2.1-.6 .8-.4 1.1-.3 .7-1 1-1.2 .7-.7 1.2-.9 0-1.2 .1-1.4 .5-1.6 .6-.8 .4-.7 .3-.9 .9-.5 .6-.8 1.6 0 1.3-.2 .9-.1 .5-1 .1-1.2 1.1-.8 .7 .4 1 .2 1.1-1.4 1.1-.7 1.8-.9 2.1 0 1.1-.2 .4-.7 1.3-.1 .7 .4 1.1 .4 1.4 0 1-.3 1.2 0 .9-.4 .8-.7-.1-1.3-.1-.8-1.1-1.2-.5-1.2-1.5-1.3-2-1.5-.7-.4-.6-.6-1-.6-.6-1-1-.4-1.6-.4-.7-.6-1.2-1.2-2.5-.2-.8-.2-.8 .2-1.5 .5-1 1.2-.7 1.3-.6 .9-.5 .8-1.5-.5-1.1-.6-.9-.2-1.6-.2-.8 .2-1 .5-1 .1-1.1 0-1.1 .9-.5 1-.7 .4-.7-.5-.9-.6-.8-.8-.6-.7-.6-2.1 .8-.7 1-.9-.1-1.1-.2-1.2 0-1.4 .8-1.4 .3-1.1 .3-1.9 .3-1.2 .3-1.5 .8-2.9 .8-3.3 .4-1.7 1.7 .8 1 .3 1.8 .5 1.7-.1 1.8 .6 .9 .1 2.3-2.4 1.6-2.1 2-1.7 1.6-.5 1.1-.6 .7-.7 .2-1.1-.1-1.4-.5-.8-.8-.1 .2-1.3 0-.9 .3-.9 .5-.9 .2-.9-.1-1 .3-1 .5-1.1 .3-.9-.1-.8 .2-1.1 .7-1.9 .2-2.1 .9-1.6 1.6-1.8 .8-1.6 .2-1.5-.3-1.2-.8-.9-.4-1.1 .1-1.1-.5-.8-1-.3-1.1 0-1.3 .6-.8-.2-.3-.9 .1-.9 .7-.7 1.1-1.7 1.4-2.7 1.5-1.6 2.8-1 2.1-1.2 2.1-1.2 1.5-.8 1.3 .1 1.5-.5 1.3-.6 1.1-.9 1-.3 .9 .1 .9-.2 1.2-.1 2 .7 1.2 .3 1 0 .7 .6 .8 .3 1.2-.1 1.4 .6 .8-1 1.8-.1 1.6 .6 .9 .2 1.1 .2 .2 .8 .8 .3 1.4 .7 .9 .5 .1 1 .4 .8 .9 .1 .8 .9 .7 .4 .5 1 .7 .9 .7 .8 .4 1 .7 1.1 1.4 1.3 .6 .8 .2 1.1 .9 .5 .5 1 .6 .8 .4 1.2 .7 .9 1.4 1.8 1.8 1.4 1.1 1.1 .6 .9 .2 .8 .1 1.1 .6 1.1 2.2 1 0 1.7 .2 1.1 .4 1.1 .6 .7 .8 .3 .8 .8 .9 .3 1.5 .2 1.7-.4 1.9-1 1.2-.4 .8 .5 .5 .8 .9-.1 1.2 .5 .8-.3 1 0 .7-.7 1 .6 1.1 .2 1.1 .6 2.6 1.9 1.5 .5 1.2 0 1.4-.4 .8 .8 0 1.1 .2 .9 1.2 1 .8 .4 .8 .9 .2 .9-.1 1.6 .6 1.2 1.2 .7 .8 .7 .4 .9 .8 .6 .9-.3 1.2-.9 1.1-.2 .8 .2 1.7-.5 2.4-1.3 1.6-.7 .8-.1 .4-.8 0-1.5 .2-.8 1.1-.8 .7-1.3 .7-.7 1.1-.4 1.2-.4 .6-.6 .4-1.1 .9-1.1 2.1-1.9 .9-.4 .9-.2 .9 .1 1 .4 .5 1.1-.2 .9 0 .8 1.3 1.4 .6 .6 .8 .8 0 1.2-.3 1.3-.4 1.1-.7 .4-.6 1-.4 1.1 .7 1.1 .1 1.5 0 1.1 .2 1.1 .5 1.9 0 1.3-.2 1.5 .4 .7 .4 1 .2 1-.5 1 .2 1.4 0 1.4-.5 .9-.1 1.1 .1 1.2 .4 1.1-.8 .9-.6 1 .1 2.1 .3 1.2 .5 .9-.5 .9-.4 .7-.9-.1-.9 0-1.5 0-1.5 .1-1.6 0-.9 0-1.3-.1-.7-.5-.5 1.3-.5 1.4-.5 1.7-1.4 1.4-1.3 .7-.5 1 .5 1 .8 .9 1.2 1.9 2.5 4.1-.1 .8 .8 3.4 .5 1.5 .5 .8 .7 .5 .2 1.1 0 .9 .2 1.4-.3 1 .2 1.3-.3 1-1 .5-1.1 .7-1 .6-.6 .6-.3 1.1 .9 0 .9 1-1.1 .2-.9-.3-.7-.5-1-1.9-1-.3-.7-.5-.8 .3-.9 .4 .1 .8-.1 1.5 .4 1.9 .2 1.5-.6 .6-.7 .9-.9-.3-.8 .5-.5 1.3 .2 1.1-.7 1.1-.7 1.1-.9 .7-1.6 .6-1.6 .6-1 .1-1.2 .5-.8 .5 .2 1 .6 .6 .6 .7 .6 .6 .8 .3 .6 1-.4 1.7-.5 .7-1.1-.5-.8 .1-1.8 .7-.9 .1-1.4 0-1.3 0-.8 0-.6-.7-.8-.7-.6-.6-1-.2-.7 1-.7 .5-.6 .8-.1 1.7 .1 1.2-.6 1-.4 1.3-.4 1.1-.7 .9-.3 1.3-.5 1-.9 .4-.7 .4-.7 .5-.2 .8-.7 .6-.8 1.2-.8 .4-1 .8-.8 .8-.4 1-.9 .3-.8 1.1-.3 .8-1.6 2-.6 1.1 .1 1.2-.6 1-1.1 1.3-2.9 .9-1.1-.5-.3 1.2-.8 .4-1.1 .3-.9 1.1-1.6 .5-.5 .7-1 .5-3.7 3.5-.7 1.3-.7 1.5-.5 .8-.9 .9-.9 .7-1.2 .1 .2 1.2-1.2 1-1.6 .6-.6 .6-1.1-.4-.4-1.1 .7-.5 3.8-2.6-.7-1.2 .9-1.7-2.2 .1-1.4 .3-.6-.8-.5-1 1-1.1 .9-.3-.6-1.3 .2-1.1 2.1-1.7 .4-1.2 .7-1.1 1.3-2.9 .3-1.7-1-1-.5-.9-2.8-1.3-.5-1.4-.3 1.2-1.3 .6-3.7 .1-.7 .8-.5 1.2-.5 .8-.6 .6-.4 .8-1.7 4.5-.9 .5-4 3.2-2 1.4-1.5 2-.4 1.1-.3 1.2 0 1.8-1.2 2.4-1.1 .8-1.3 .3-1.1 0-1.3 .9-1.4 .8-1.5-1.2-1-.3-1.5 .7-.6 .7-1 3.5-.2 1.9 1.3 2.9 1.2 1.1 2.4 1.1 4.9 .3 1-.6 1.1-.2 1.4 .8 1.1 1.4 .2 1.1 .7 1.1-.7 .9-.1 1.7 .3 1.8 1.7 1.3 1.7 .4 1.4-.1 2.7-.8 1-1.3-.3-1.1 2.2-2.1 1.1-1.7-.4-.7 3.8-2.4 2.9 .8 1.7 1.1 1.6-.1 1.2 .6 1.3 .3 1.5-.2 1.4-.1 .6-1.2 1.1 .7 1.6 .2 1.4-.3 .9-.4 0 1.3 .5 1.5-.6 .6-.4 .9 .8 .7-.4 1.1-.8 1.1-1 0-.5-.8-1.4-.2-1.1 .3-2 1.8-2.1 1.6-2.2 1.3-.7 .8-1.6 0-.7 .4 .9 .7 .3 1-1.1 .1-.6 1.4 .4 2-1.4 .9-1 .9-.7-.6 0-.9-1.5 .1-.5 .7 .9 1.4 1 .2-.6 .7-1.3 1.1-.4 1.5-.6 .6-.7 1-.8 .5-.8 1.5-.5 1.4-.8 .8-.3 2.3-1.1 1.3-.2 1.9 .5 1.1 1.4-.2 .8 .3 1.7 1.2 1.8 .7 1.9 .2 2.4 1.1 .7 .4 .7 1.1 1.6 3.3 1 1.6 .2 .8 1.3 1.5 1.6 2.7 1.7 2.3 .6 1.9-.3 1 .2 1.1 1.5 .9 3.1 .7 1.1 .7 .4 1.9 1 .8 1.9 .5 .8 .5 1 .9 .3 .9 .4 1.3-1 .2-.8 0-3.4-1.1-.8 .1-1.1 .5-1.7 0-2.1-1.5-1.3-.4-1.4 0-2.9 2.1-.8 0-.6 .6 1.6 .1 1.4-.8 1.3-1 2.1 0 .5 .7 .5 1.1 1.6 .5 1.1 .1 1.6 .8 1.7 1.4 3.3 1.3 1.5 1.5 .6 1.1 .7 1.6-.9 .7-.9 .2-1.4 .6-.9 .7-.9 1.2-2.7 2.2-.4 1.1-.3 .9-.6 .6-2-.1-1.7 .4-1.8 1.5 1.1 .2 1.3-.8 1.6 1.7 2.6-.8 2.2-2.1 1-.2 .8 .1 1 .5 2.9 2.3 1.3 .1 1.4 .4 1.4 0-1.6 1.4-1.8 2.6-.9 .7-.6 .8 1.8-.7 1.1-1.3 1.1-.2 .5 1.3 .2 4.1-1.4-.8-.8-.2-1.7 .5-.7 1.4 .8 0 1.6 .9-.1 1.2-1 0 1.3 .7-.1 1-1 .8-.3 .9 .8 1.2 1 1.6 .2 .9-1.1-.2-1.3 1.3-.8 .3-.8-1.3-1.1 .8-.4 1.6-.5 1.5-1.4 .6 .3 .8-1.1 2.4 0 1.3-.7 .8 .6 1-.1 .8-.5 1.2-.6 .8-.7 1.3-.9 .9-1.1 2.6-.2 1.3 0 1.2-1 1.2-.9-.2-.2-.8-.8-1.2-.9 1-1.4-.5 .6 1.2 1.1 .6 .7 .6 .6 1 .6 .9-.7 .9-.9 .9-1.1 1.4-1 1-.9 .2-1.5-.4-1 0 1.5 1.5 .8 .1 .8-.2 .8-.7 1.2-.2 .4 1-.2 1.1-.4 1.5 0 1.3 1.1 1.6-.2 .8-1-.3-.9-.5-.8 .3-.8-.1-.8 .3 0 1.1 .8 .5 .6 .7-2.7 .5-1 1.3 .6 1.3-.3 1-.9 .3-1.1 .9 0 .8-.2 1.9-.9 .5-1.6 0-1.1 .6-1.1-.5-1.1 .1-.7 .9 .1 .9-.8 .2-.9 .1 .4 .9 1.6-.1 .5 1.5-1.4 1.8-.6 1.2-1 .1-.6 .9-.3 1.3-1.7 .1 0 .8-.2 1.8-.8-.1-.2-.8-1 .9-.8 .7-1.2-.2-1.3-.1-.3 2.3-1 .9-1.3 .5 .8 .8-1.1 .8-.4 2.5-.5 .8-1.3 .2-1-.4-.4 .8-1.5 .6-2.1 1.2-1-.1-1.2-.2-.9 .4-.5 1.3-1.2 .1-1.1-.5-1-.4-1.1 .6-.7 .9-1 .4-.6 .8-1.1 0-.5-1.2-1.2 .6-.4 .9 .2 1-1.5-.4-.9 0-.7 .6-.8-.2-1 .3-.8 .5-.9-.1-1.2-.7-.9-1.4-1-.7-.8-1.8-.2-1.2-.8-.2-.7 .6 .1 1.3-1.2 .4 1.2 1.3 .6 1.1 .8 1 .2 2.2 .3 1.1-.2 .9-.7 .4-1.2 .5-1 .9-1.2 .3-.7-1.5-.8 1.1-.1 2.1-.8 .7-1.1-.6-.8 .6-.7 .5-.7 1-1-.4-.9-.6 .1-.9-.8-.2 .5 2-.9 .8-1.2-.2-.8-.4-1-.3-.9 0-.1 .8-.6 .7-1 .1-.6 .8-1.1 1.1-2.2 .5-.8 .6-1.1 0-.8 .2-.9-.3-.6 1-1.2 .5-1.2 .2-1.2 1.3-.9 .7-1.1 0-.4-1.1-.3 .9-.2 .9-1.9 1.6-.3 1.1 .3 .9 2 .2 .1 .9-.6 1 2.3 1.6-.3 1-.3 .8-1.1 .8-2.4 .5-2-.2-.6-.8 1-.5-.4-.8-1-.3-.8-1.2 .2-1-.5-.8-.9-1 .1-2-.3-.9 .8-1.2 .1-1.2 1.5-.5 .1-1.2-1.1 0-.8-.8-.8 .4-1-1.6-.8-.2 .3 1.8-1.1 .7-1 .4-1.3 .1-.8 .3-.6-.7 0-1.2-.8-.3-1.1 .1-.8-.1-.8 .1-1.1-1-.9-1 0-1-1.3 .1 .1 .8 .2 1 .3 .8-.8 .7-.7-.8-.8 .7-.6 .8-1.1 0-.8 .4zm104.8-43.9l-.9 .7-.1-1.1 .8 .2zm24.7-85.4l-.8 .4-2.6-.5-1.9-.7-1.3-1.1 1-.6 1.2 .2 .4 .7 .9 .4 2.4 .6zm7.1 16.5l-1.4-.2-1.3 .1-.7-1.3 1.3-.3 1.8 .5zm-.6 3.4l-.9-.3 .8 .1zm-15.9 52l-.7 .7-.6-.9-.2-1.1 .8-.8 .7 .6-.2 1zm-94 60.7l 1.4 0-.1 1.3-.9-.4-.9 .2-.8-.3zm103.9-92.9l-.8 .4-.5-.8 .6-.9 .6 .6zm-71.6 70.7l-.9-.2-.7-.7 1.3 .4zm-7 14.4l-.7-.7 .3-.8 .8-.4-.4 .8zm-1.6-.3l-1 .3 1-1.1zm-17.6 20.1l .9 1.2 .4 1.3 .2 1.2-1.1 .9-.9 .4-1.8 3.1-.4 1-.4 .9-.4 1.8-.3 1.9-.8 1.3-1.2 .4-1.4 1.2-1.1 .8-.3 1-2.2 .4-.6 .6-.6 1-1.2 .5-.8 .1-1.3-.6-2.4-.4-1.7-.4-1.2-.5-2.5-1.2-.4-2.4-.4-1.3-.1-4.5 .5-.8 1-1 1.2-.8 1.7-1.6 1.2-.7 1-1.1-1.1 0 .5-.9 .9-.7 1.2 .1 1-.2 .7-.8 .8-.2 2.7 .1 1.9-.5 .9-.7 1.9 0 .6 .7 0-1 2.1 .8-.1-1.1 .7-.7 1.1 .8 .7 .4z",ke="M328 470l .1-2.7-.5-1.8 1.2-1.6 .7-1.6-1-1.5-2.6-1.8-1.2-1.3-.8-1.3 2.1-1.4-.1-1.7-1.5-.7-1.7-1.5-1.6-.8-.9-1.8-1.7 .7-1.2-1.6-.7-2.4-.4-1.5-1.9-2.1-3.7-3-1.1-1.2-1.4-1.3-1.7-2.1-.5-1.7-1.5-1.9-2-.9-1.2-1.1-.9-1.2 .6-1.9-1.6-1.3-3.1-.8-2.2-1.4-4.5-2.9-2.1-.8 1.3-1.8 .2-1.6 .8-1.3 4.6 .7 2.1-1.6 .8-1.7 1.2-1.3-.5-1.7-2-.4-.9-1.9-2.5-.5 1-1.2 1.1-1.4-1.4-.9-1.2-1-1.6-1.1-1.6-.3-1.8 1-1.8 1.6-1.7-.2-3.7-1.2-3.5-4.1-.2-1.5 .4-1.9 .6-1.4-1.2-1.2-1.6 .8-.9-2.2-1.3-1.2-2-2.5-1.3-1.2 0-1.5 1.4-1.5 1-1.8 2.1 .1 2.4 1.3 1.1 1.4 1.5-.4 1.3-1.5 1.2-1.5 1.8 1.9 1-1.5 3.7 2.2 1-1.5 1.4-1.5 1.6 1 2.4-1.1 1.8-.2 1.3-2.2 1-1.7 2.9-1.4 1.7-.3 1.5 1.4 2.2 1.6 1.6 1.2 1.6-.6 1.6 0 1.1 1.1 2.1-.3 1.9 .1 1.6 1.1-.7 1.6-1.3 .8-.4 2 1.1 1.2 .3 1.7 0 1.8 2.3 .2 1.4 .6 1.9 2 1.9 1.1 3.1-.2 1.7-.4 1.2 .9-2.1 1.9-1.9 .8-1.6 1.7-.2 1.6-2 1.3-1.5-.5-1.5 .5-1.7-.5 .2 2.2-1.9 3.2 .2 1.6-1.8 2.1-2.5 2.5-2 .7-1.7 4-.3 2.3-.7 2.9-1 1.8 1.2 2.1 .9 1.5 .9 1.6 2 2 1.9 1.1 1.9 1.8 1 1.2-.1 2.5 2.9 3.9 2.1 1.6 2.2 1.8 .8 1.8 1.9 1.1 2.2 1.6 2 1.6 1.3 1.9 1.7-.3 2 1.9 1.3 1.4 1.4 1.7 2.1 3.2 1.1 1.1 1.7 1.1 1 2.1 .5 2 1 2.2 .8 2.8zm-1-74.8l-1.6 1.4-.1-1.6zm-6 5.5l-1.3-.8 1.6 0zM-30 72l 2 1.2 2.3 .4 1.9-.2 1.2 1.2 .4 2.2 .8 2 .6 2.4 .1 1.9 0 2.5 1.9-.2-.4 2.3-.9 1.6-.7 1.4-1 1.6-1.1 2.4 .9 1.6 2.2 1.1-.9 2.9-.3 1.5-.7 3.1-.3 2 2.4 1.4 1.5 .5 2.4 .8 1.6 .6 1.6 .6 .3 1.8-.9 2.2 .2 1.8 1.5 2 1.6 .1 .5-1.9 1.3-1.2 2.2-1.1 2.1-.9 1.6-1.4 1.9-.1 2.1-.9 2.1-.1 1.5 0 2.9-1.3 2-.9 1.5 .8 1.2-.9 2.1-.2 1.5 .5-1.5 1.6-1.6 0-1.5 1-1.6 .3-1.3 .9-2.7 .8 1.2 2 1.9 .6 .2 2.6 1.2 1.3 1.8 1.4 1.4 .6 1-2.3 1.5 .3 .6-1.5 .9 1.3 .3 1.5 .3 1.7 1.5 .7-.4 1.7 1.5 .3 1.4 2.5 1.6 .8 2.3 1.3-3.6 .9-1.8 .9-1.4-1.1-.7 1.6-1.5-.9-1.9 .7-1.3 .8-2 .4-1.1-1.1-.9-1.2-2.3-.8-1.7-.2-2.1-.4-.4-1.7-1.1-1.1 2.2-1.4 1.6-.7 0-1.6 .1-1.5-.6-1.6-1.4 .8-1.9 .5-3.4 .4-1.8-1.8-1.7-.1-.9 1.3-.8 3-.8 1.3-2.4-1.3-2.6-.5 2 1.4-1.5 .7 .1 1.6-1.7 .1-1.8 2-1.4 .7-1.6-.9-2.5-1.6-1.4-.9-1.6 .1-1.4 .6-1.6 2.2 1.7 1.9-.1 1.7 1.5 1 1.7 1-1.7 2.9-.6 2.3 .6 2.5 .3 1.7-1.1 1.3-1.4 .8-2.2 1.7-1.9 1.2-.9 1.2zm37.6 63.2l-1.6-.6 .3-1.7 2.1 .6-.7 1.6zM226 470l-1.2-1.8-.9-1.3-.4-1.9-.2-1.9 1.2-1.4 1.9-.8 1.2-2.3 .1-2.3 .3-1.9 2.8-2.6 .8-1.3-2.2-.2-1-2.4-.7-1.4-.5-2.9-2.3-2.9-2.1-2.7-1.4-1.9-1.4-1.7-.9-1.4 .4-1.5-.8-2.7-.6-1.5-1.6-.8-.7-1.5 1.5 0 1.7-.6 .6-4.2 1.2-2.1-.1-1.6 .4-2.2 1.1-1.4 1.1-1.7 2.4 .8 1.5 .1 4.2-.8 1.7 .1 1.2-3 1.3-.8 1.6 .4 1.8-.3 .5-1.6 1.6-.6 1.5-.2 1.3-.9 2.5 1.3 1.5-.6 1.8 1.6 1.1 1.2-.3 1.5-1.3 2.7 1.2 2.3 2.5 .5 1.8-.9 2.7 .3 .4 2.9 .9 2.7-.7 3.3-.7 2-1.1 1.5 .8 2.2 0 1.6-1.6 3.9-1.1 2.4 1.5 .8 2.8-1.2 1.3-1 1.6-1.1 1.5-.8 .9-1.6 1.9-.5 1.8-1.5 1.4 .7 1.3 1.2 2.2 .9 .7 1.5 2.1-1.2 2-.5 1.1-1.7 1.2-1.3 1-1.7 2.2-.1 1.5 .4 1.8 .7 1.7 0 1.2 1.1 1.6 2.6 1.4 1.9 1.2 1.3 1.2 1 2.2 1.7 .9 1.8-.6 2.5-.2 2.1 .1 2.7 .8 2 1.5 1.4 1.1 2 3.2 1.4 .5 1.6 1 1.2 1.8 .9-.1 2.4-1.1 1.4-.2 2.7 .6 2.1-.4 3.1zM-30 151.3l .9-1.2 1.9-1.2 2.2-1.7 1.4-.8 1.1-1.3-.3-1.7-.6-2.5 .6-2.3 1.7-2-1-1.8-1.6-.5-.2-1.7-1.8-1.8 1.4-2.9 1.4-.6 1.6-.1 1.4 .9 1.2 .9 1.7 1 1.7 .4 1.6-1.6 1.4-.7 1.2-1 1.2-.9-1.9-1.5 2.9-.1 2 1.3 1.2-1.3 .2-2.9 1.5-1.4 1.7 .1 .7 1.4 3.3 .1 2.8-.4 1.1-1.3 1.2 1.9-.1 1.5 .1 1.6-1.7 .7-1.8 .7 .7 1.8 .1 1.5 2.4 .6-1.7 .7-1.4 1.1-1.2-1.1-1.2-1.1-1.3-1.4-2.5-.8-2.1-.1-1 1.5-1.3-.8-1.1 1.4-.4 1.9-.5 1.6 2.6 .4 2.8 1.3 1.5 .5 2.1 .6 1.7 .8 .3 2 2.2 .9 1.3-.8 2 0 1.4 .7 .9 1.7-.2 1.7 2.4 .3 .9 1.4 2-.2 1.8 .2 2.5 1 1.9 .7 2 0 2.2 .2-.2 1.9-.2 2.3 .5 1.5-1.2 1-.2 2.2 .4 1.8 1.8 .1 2 0 1.7 1.3 1.6 1.6-.6 2.7-.4 1.9 .2 2.3-.1 1.8-1 1.8 1.2 2.2-1.3 1.6-1.5-.4-1.1-1.7-1.8-.6-1.5-.7-1.9 .5-3.1 .1 .4-1.7-1.7-1.8-2.6 0-3.1 .6-1.5 .7-1.4 1.3-2.7-.4-2 .3-2.3 .9-1.5 .4-1.6-1.1 .1-3.5 .8-2.9 .9-1.7 .8-1.8 1.1-2 .6-1.5-1.5-.2 .6-3.1-.1-1.7-1.2-1.8-1.3-1-2.6 .5-1.4 1.3-1.3 1-2 .9-.6 2-1.3 1.8-1.7-.5-1.2-1-1.6-.4-2.2 .5-.7 2.2-1.2 1.3-1.4-.7-.6-1.6-.9-1.2-1.8 .1-1.8 .4-1.5 0-1.6 .9-1.8 .1zm33.3-16.9l-1.5-.6 1.5 .4zM467.6 364.4l-.8 2.9 .2 2.7-.1 2.5-1.8-.9-1.3-3-1.5-1.3-1.9-.9-1.1-1.8-1.2-2.7-.9-1.3 .1-2.4-.3-2.6 .1-2.1 3.6-9.5 1-2.1 1.2-2.2 1.1-2.7 3.1-2 1.3-1.6 1.9 .8 1.8 .5 1 1.4-.8 1.9 .4 2-.4 4.2-.7 1.9-.1 3.2-.3 2.3-.1 2.8-.4 3-.7 2.5-1.1 2.4zM488.5 181.8l-.1-1.6 1.2-2.6 .8-1.8 1.2-1 3.1-.9 1.7-.6 1.5-.2 1.6-.8 .9-2.5 3.9 3 2.9 2.7 2.4 1.9 3.7 3.8 1.3 2.2 .5 1.5 1 1.9 .6 3.1 0 1.8 .6 2 .9 1.4 1.2 3.5 0 2.2-.2 2.1-.6 2-1.8 1.5-1.7 .5-2.5 .6-.1 2.1-1.5 .6-1.6 .2-2.1 .2-1.8 .9 1.1 1.4-.7 1.4-1.4-1.5-.9 1.4 1.1 1.1-.5 1.7-2-.1 .5-1.5-2 1.2-.7 2.2-1.5-.5-1 1.5-1.4-.7-1.6-.8-.6-1.4 2.1-.2 .2-1.6-1.5 .4-1.5-2.3-.1-2 .2-2.9 1.1-1.6-.5-1.6 .9-2.1-.9-1.5-1.8-1.4-.4-1.9-.4-1.6-1.1-2.3-2.2 .7-.7-2.1 1-1.2 1.8-1.2 2 .3 1.1 1.2 .6-1.5-2.1-1.4-.5-2.2-1.1-1.1-.8-1.5-1.3-1.6zm27 28.6l-2 .3 .7-2.5zm-6 1.5l-1.3 1.2-1-1.4 1.8-.5zm-15.3 9.1l-.5-1.8 1.5 .1zm-6.6-38.4l .3 1.5-1.7-1.6zm10.4 51.1l-1.5-.3 1-2.3 3-1.8 2-.1 .2 2-1.3 1.1zM.4-30l-1.8 .9-1.5 .3-1.6-.5-1.7 .3-1.8 .3 .9 1.8 0 1.8 .7 1.6 1.5 2 1.7 2.3 .5 1.8-1.4 1.8-1.2 1.3-1.2 1.1-1.5 .3-2.2-.2-2.1-.7-1.2-.9-.8-1.7-.7-1.4-1.6 1.1-1.8 1-1.6-.2 .3-1.6-1.5-1.3-1.4-1.4-.2-2.6-.5-3.1-1.8-1.1-1.8-.8-1.4 .8-1.5-.4-.2-2.6zm487.8 0l-1.1 1.1-.8 2.4 1 2.3 4.3 .1 2.2-1.3 2-.8 1.8-.1 .7 2.3 1.2 3.2 .4 1.5 .9 1.2 1.6-1.2 .5-2.5-1.5-.7 .9-2.3 1.7-.8-.2 1.8 1.6 1.6 .7 3.1-.8 1.3 2.9-.4 2.3-3.1-.2-2.3 1.6 .5-.2 1.9-.2 2 1.3-1.2 0-2.2-1.2-3.3-1-1.8 2.3-1 2.3-1.3 4.9 0 2.4 2 3.2 1.3 2.4 .1 2.2 1 1.9 1-.3 2.5-2.2 0 2.3 1.4 2.5 2.1 .4 2.6 2.1 1.1 1.5 2.1 .7 1.4-.4 2.8-.7 1.7 .6 2.4 0 2.4 .9 1.9 .4 3.1 1.1 2.8 2.6 4.1 .7 2.6 1.1 1.4 1 1.7 .8 3.1 .4 2 .7 1.8 .4 2.7 1 2.8-.1 2.6-.9 2.3-.5 2.9-.6 1.4-.1 3.3 .1 3.2-1.3 4.7 .2 2.1 0 1.9 .6 2.3-.3 3.8-.8 4.5-1.1 4.1-.9 3.5-1.5 3.4-.6 2.7-.3 2.1-.9 2.3 0 2.2-1.5 2.1-.8 5.3 .2 1.7-1.1 2.2-.2 2.1-1.3 1.7-1.1 2.1-3.1 4.2-.7 1.5-1.9 2.1-2.7 1.8-1.9 1.1-1.8-.2-1.5-.5-1.9 .2-1.3 .8-1.1-4-1.9 2.1-.8-1.7-1.5 .8-1.3 3.6-.3 2.2-.7 1.7-1.5 1.2-2.2 .3 1.1 1.5-.1 2.4-1.9-1.2-.4-1.7-1.5-.4 .9-1.7 1.6-1 1.5-.8 .1-1.9 .1-2.8-.2-2-1.2-1.3-.5-1.5-.8-3.4-2.4-4.9-.8-1.3-1.2-1.5-.3-1.6 1.4-.8 1.4-1.3 .6-1.4 .1-1.5 .7-1.5 1.6 .2 1.6 0 1.6 0 1.5-.1 1.5 0 1.8 .1 .9-1.6-.8-2.1-.1-2.1 .9-1.3 .1-1.7-.2-2 .7-1.9-.4-1.5 .7-1.6-.6-2-.2-2.2-.5-2.9-.2-2.5-.1-1.5-.5-1.8 .8-1.4 1.1-1.5 .2-2.1-1.3-1.8-1.3-1.4 .2-1.7-1.5-1.5-1.8 .1-3 2.3-1.3 2.2-1.8 1-1.8 1.1-1.3 2-.7 2.4-1.2 .9-1.6 .7-2.4 1.3-1.7 .5-1.9 0-1.2 .9-1.7-.3-1.2-1.6-1.8-1.9 .1-1.6-.7-1.4-1.9-1.6-.6-2.2-2.2-.4-2.7-.5-2.6-1.9-1.7-.6-1.5-.8-1.7 .7-2-.2-1.4-.7-2-.1-1.9 1-1.7 .4-1.5-.2-1.7-1.1-1.4-1-.6-2.2 0-1.7-1.6-.6-.9-1.3-.6-2.1-1.7-2-1.8-1.4-1.1-1.1-1-1.6-.7-1.6-.8-1.4-1.1-1.6-2-2.1-1.1-2.1-1-1.6-1.6-1.5-1.7-1-.4-1.6-1.7-1.4-1.5-.3-1-1.2-2.8-.6-1.8 .1-2.2 .4-2-.2-1.3-.9-1.6 0-2-.7-1.7 .2-2.3 .3-2.4 1.5-1.5 .5-2.8 .7-2.1 1.2-2.1 1.2-2.8 1-1.5 1.6-1.4 2.7-1.1 1.7-.8 1.6 1.1 1.1 2.4-.6 1.5 1.1 .3 2.2 1.1 2.1-.2 1.5-.8 1.6-1.6 1.8-.9 1.6-.2 2.1-.7 1.9-.1 1.9-.8 2-.2 2-.7 1.8-.3 1.8 .6 1.4 .6 2.2-.9 1.8-2.7 1.1-2 1.7-1.6 2.1-1.9 2.3-3.1-.6-1.7 .1-1.8-.5-2.7-1.1-2.7-1.3-1.6-.2-1.4 .9-1.4 1-2.2 .1-2.7-1.5-1.8-1.2-1.6-.5-2.1 .2-2.2 .9-1.2 1.3-2.1 1.3-1.7 1.7-1.4 2.3-1.2 1.5-1.5 .9-1.5-.2-2.9 1.6-1.8 .4-1.9 .5-1.8 .4-3.6 2.4-2.2 0-1.6-.2-2.4 .3-1.9-.3-1.7-.2-2.2-.6-2.4 .1-2.2 .3-1.7-.7-1.5-1.4-1.4-.7-.8-1.6 0-2.1-2.4-.6-2.1 .1-1.5-.5-1.6-1.8-1.8-1.2-2.5 0-2.1-.1-1.5-.8-2.5-.3-2-.2-1.2 .9-3 .6-1.6 .4-1.5 1-1.4 .7-1.6-.1-1.7 .3-1.5-.5-1.4-.9-2.7-.8-2.3-1.5-1.5-.9-.2-2-.6-2.1-.2-1.7-.3-1.8-.2-1.6-2.1-.8-1.8-.6-1.9-.1-1.6-.9-2.6-1.3-1.7-.8-1.7-.1-2.2-.4-1.3-1.4-2.2-.6-1.6-1-1.5-1.2-1.2 1.6-1.3 1.7-2.1 .8-.9 1.5-1.5 1.4-1 1.9-.8 2.5 .5 1.9 .4 2.1 1 1.6 .8 1.7-.7 2.2-.8 1.7-1.3 .8-1.6 .5-1.5 1.1-1.4 1-1.6-.3-1-1.5-2-.4-1.5-.2-1.5 .1-1.4-1.1-1.5-.2-2.5 .3-1.8-.2-1.6 0-1.2-1.4-1.5-.1-1.5-1.2-.9-2-.2-2.4-1.4-.9-2-.2-2.1-.5-1.7-.4-1.8-.6-.3-1.5-1.6 .6-1.7-.8-.8-1.3-1.4 1.7-1.7-.2-1.9 .1-1.5 1-1.5 .9-2.1 .2-1.8 .9-1.5 1-2.2 .3-2 .4-1.2 1.2-1.7 .2-1.1 1.2-.6 1.4-1.5 .7-1.5 0-1.7 1.1-1.9 0-1.4-.6-1.6-.2-1.7 .8-1.1 1.7-1.7 .3-1.8 .1-2 .1-.3-1.5-1.6-1.2-.9-2.4-1.1-1.2 1-1.3-2.4 .2-1.5 .8-1.6 .2-3.6-2-1.5-.2-.7-1.9-.6-1.8 .3-1.9-2.3-2.2-1.4-.7-.9-2.5-.2-2-.6-2.2-1.3-1.6-2.2-1.8-1.9 0-2.5 .2-1.4 1.1-2.1-.2-1.7 0-2.2-1.2-2.1-.3 .2-1.5-1.9-1.4 .8-2.2-1.1-1.4-1.2-.9-1.6 .5-1.2 1.1-.5 1.6-1.6 0-1.3 .9-1-2-.3-2.6-.3-2.7-1-6.1-.4-2.3-.7-3.9-.6-3.5-.7-3.8-.4-2.1-.5-2.3-.5-1.5-1.1-1.7-1.5-2.6-1.4-2.3-1-1.8-.3-2.1 1.6 .1 1.6-1.6-1.5-.8-1.9-.2-3 .8-1.6 .1-1.5-.2-2.2 1.6-1.7 .3-2.2 0-2 .6-.9 1.5-.9-1.3-2-1.2-1.5 0-1.6 .7-.6-1.8 1.7-2 2.3-.6 .5-1.5-2.2 .4-1.6-.8-.7-1.8-1.6-1-.9 1.4-.6-1.8 0-1.9-1.5-.1-2.6-.3-2.2-.7-1.2-1.1 1.1-1.5 .9-1.8 .7-1.9 .3-2.9 .5-2zm55.2 0l 1.5 1.9 1.6 2.7 .8 1.8 .3 2.3 1.5 2.7 1 1.4 1.8 1.7 1.1 1.6 1.5 .7 1.1 1.7 6.2 7.3 1.8 2.1 3.7 3.2 1.9 2.1 .8 4.6-3.4 1.8-1.3 1.9 .7 3.3 1.7 8.1 .4 2.1 .9 2.1 .8 1.5 .2 9.2-1.1-2.3-2-3-.5-1.8-.2-2.5-2.2-4-1.7-1.7-1.8-1.4-1.2-3.6-1.3-3.8-.4-1.5-.5-1.5-3.5-6.8-2.2-2.8-1.3-2.8-.6-2.7-1.3-2.3-1.8-1.8-2.5-1.4-1.5-.6-1.5-1.9-1.9-3.5-.5-2.1-1.3-3.9-1.3-2.6-2-2.9 .1-1.6 2.4-.6zM513.2 470l .4-2.1-1.6 .4-1.9 .3-2.7-.9-1.4-1.8-1.2-1.4-3.8-2.1-1.4-1.4-2.3-1.5-1 1.2 .4 1.8 1.3 1.4 1.1 2.8-1.9 .2-1.5-2.4-2.4-1.3-1.6-1.3-3.5-1.2-1.5 .5-1.5 1.1-.4 1.6-2.6 1.2-2.3-.9-2-1.2-2.2 1.3-.4-2.1-.3-2.1 3.1-4 0-1.8-1.7-1-1.9-.3-.4 2.5 0 1.8-1.9-.3-1.5-1.9-.9-1.3-1.5-.3-.8-2.8-1.1-2.4-1.4-5.5-1-1.2-.8-3.3 1.8-.1 2.3 1.6 1.6-.1 1.2-1.4-1-2.6-.6-2.7 .8-3.7-.1-1.5-.3-2-.1-1.9-1-2.2 .9-6.1 .6-2.5 0-1.6 2.2-1.5 2.5-.5 2.2 .2 3.9 1.5 2.9 .4 2-.7 .9-2 1.8 .7 .2 1.9-1 2.1 .2 3.5 .5 2 .9 1.5 1.4 .7 .8 1.8 1.1 1.2-.4 2.8-1.6 4.7-.7 3-1.7 .6-1.9 1.3-1.9 2 .1 1.7 .1 1.8-.8 1.4-.7 1.7 .5 1.7 1.4 2.3 1.6 2.1-.1 2.4 1.8 3.7 1.4 1.7 2.6 .9 1.5-.1 .6-1.4-.6-1.4 1.5-1.3 2.6-1.1 1.5 .2 2.1 .7 1.8 2.3 .1 1.9 1.9 .1 .6-2.3 3.7-.2 2.1 .3-2.2 1.9 .3 2 1.2 .9 1.5 1.6-.2 1.8 1.9-.2 1.8 .5 .7 2.6zm11.5 0l 2.7-.9 1.8 .9zm-50.2 0l-1.6-.8 1.3-1.4 2.1-.1 2.9-.5 1.9 .7 2.3 .1 2 1.8zm15.7-5.1l 2.4 .5-.5 2.3-2 .2-.8-1.5 .4-1.7zm15 5.1l-1.6-1.2-1.2-1 3 1.7zm11.9-11l-1.8 1.5-1.5-.6 .5-2.2-.2-2.1 .9-1.3 1.1 1.2 1.3 2.1zm-27.5-10.7l .2 2.8-.8 1.3-.3-1.6-1.4-1.6 1.6-1.3zM-30 205.9l 2.3-.3 1.8-.4 .3-2-.2-2.1-1.2-3.9 1.6-1.3 2 1.6 1.3 .9 2.1 .7 1.8 .3 2-.1 .9-1.6 .7-1.9-.6-1.6 1.2-1 2-1.5 1.6-1 1.9-1.1 1.4-1.1-.1-1.9 .8-1.3 0-1.7 .1-1.5-.1-2.1-1.1-1.8 1.4-1.6 1.8-.9 1.8-1.1 1.9 0 2.9-.8 1.7-.6 1.6 .1 1.9-.1 3.2 .8 3.6 .9 2.8 .8 1.3 .9 2.6 .3 2.4-.3 1.6-.1 1.9 1.3 1.8 .5 2.2 1.6 .1 2.1 2.1 .7 1.2 1.4 .4 1.7-.1 1.7-.7 2.3-.9 1.2 1.1 1.2 .2 1.9 2.1 .5 1.6-.1 .2 2 1.1 2.2 .2 1.7 .3 2.4 .2 1.7-1.9 1.5-1.6 .6-1.7 .9-4-.3-2.2-.1-2.3 .7-2.2-1.1-1.5-1.2-2.6-1.4-1.3-.8-1.6-1-2.4-1.3-2.5 .2-2 1.2-1.3 1.4 .9 1.4-.4 1.7 1.1 2 .5 1.6-2.2 .5-.5 1.8 .8 1.3-.6 1.8-1.6 1.2 .7 2.2 1.1 1.3 0 1.7 1.1 1.5 1.5 .6-.6 1.6 .8 2.1 1.8 .5 2 1.7 .3 2-2 .7-4.1 .7-2.1 .9-.7 3.4-1.2 2.8-.4 1.5-.8 1.8-1.8 .3-1.5 1-2.7 2.2-1.4 1-.2 2.1-1.5 1.1-1.6 .2-2 .1-2 1.8-1.1 1.7-1.9 2.3-2.6 2.5-3.6 1.2-3.1 .8-1.6 1.7-1 1.4-2.9 2.1-1 1.2zM500.9 168.4l-.7 2.7-1.2 1.6-2.2 .6-1.7 .4-2.5 .7-1.7 .8-.9 1.5-1 2.6-.4 1.9-2.7 .1-1.3 .9-2.4 .1-1.8-.9-1.1 2.3-1 1.2-1.4-1-2 0 .4-1.9-1.8-.1-1.9 .2 .5-1.6 .1-3 2.4-2.8 1.6-.5-1.9-.3-1.5-1.2 1-5.2-.7-1.5-2.1-1.3-2.9-.7-1.3 1.1-1.6-1.5-1.5-.6-.6-1.4 .4-2.3 1.6-2 1.1-1.9 1.3-1.3 1.8-1.6 1.6-1.6 .9-1.4 1.4-.9 1.4-1.4 1-2.2 .8-2.4 .5-2.2 .1-1.7 .9-1.3 1.6-.9 1.4 1.1 1.9 1 2.1-.2 1.5 .1 1.8-.7 1.9 .4 .8-1.7-.5-1.7-1.4-.9-1.2-1.3 .6-1.5 2.2-.6 1.6-.6 1.6-.6 1.6-1.8 .6-1.7 .4-1.8 1.7-.2 1.2-1.1-.1-1.9-.4-1.9 .1-1.5 1.2-1.2 1.9 .3 .6 1.6 1.3 1 1.7 .6 1.1 1.1 .7 1.5-1.6 .2-.8 1.3-.7 1.6-1 1.6-.4 2.4-.8 2.8 1.3 2.1 .5 3.1 .9 2-2.6 3.3-1.1 3.1-1.2 1.1-1.6 1.8-.4 1.6-1.4 1.7-2.2 1.3-1.6 2.1-2.1 1.9 .4 2.5 .4 2.2-.9 1.2 1.3 1 1.8 .2 3 1.9 1.6 .5 2.1 1.1zM127.8 308.8l .2 1.5-1.1 1.9-.7 1.7-.8 3.1 1 2.5 .2 2.4-.7 1.5-.8 1.7-2.1-.4-2.2 .1-2.2-.6-2.5-.1-1.1-1.9-2.9 .7-2.1-1-1.3-.9-1.6-.8-2.3-1-1.6 .3-1.3-1.5-1.2-1.7-2.9 .6-1.2-1.4-2-1.3-2.3-1.8 0-1.9-1.5-2-2.3-1.4-1.2-.9-2.1 .2-1.5 .2-1.9-1.1-1.6-.2-1.8 .1-1.4-.8-3.1-1.5-.2-1.8-2.3-.5-1.4-1.3-1.5-1.6-1.5-.7-1.8-.6-2.4-2.3-1.4-1.6-.8-1.5-1.6-1.8-2.2-2.1-1.4-1.6-1.7 0-1.6-1.7-1.2-1.5 .5-1.9 1.1-1.2 1.3-2 1.2-2.7 1.2-1.6 1.8-1.6 1.5-.8 1.6-1.1 1.6-.3 1 1.9 1.5-.3 2.1-2.4 2.3-.1 2 .8 1.7 .7 .5 2.1 2.8 3.2 1.3 1.6 1.7 2.1 1.4 1.1 2 1.1 .9 1.6 .8 1.7 .9 1.6 2.1-.1 1.6-.3 1.4 1 .4 2.2 .3 1.5 1.5 1.6 2.1 2.1 1.3 1.4 2.7-.1 .3 1.5-.3 2 2.7 .9 2.7 .5 1.4 1.9 .5 1.8 1.3 .9 .4-1.7 1.3 .9 1.7 1.4 1.7-1.5 1.6 .4 1.1 1.1 1.7 1 1 1.3 1.5 .4 1.7 .3 1.6 .3 2.5-.4 1.6 .3zM165.5 67.5l 1.7-.3 1.1-1.7 1.7-.8 1.6 .2 1.4 .6 1.3-.8 1.4 .7 1.3-1.3 1.7-.1 1.5-.5 .3-2.1 1.8-.3 1.1-1.1 1.7-.3 2.3-.8 1.5-.3 1.7-.9 2.4-.7 1.7-.6 1.5-.9 2.5-.6 1.7 .2 1-1.6 1.2 1.2 1.3 1 1.4-1 .9 1.7 1.4 .7 2.1 .3 2.1 .5 2 .2 1.4 .9 .2 2.4 .6 1.6 1 1.7 1.5-.1 1.4 .6 2.2 .9 1.8 .2 1.7-.6 1.7 .3 1.5 .6 1.7 .6 1.8 .2 2 .4 1 1.5 1.6 .3 1.4-1 1.5-1.1 1.6-.5 1.3-.8 .8-1.7 .7-2.2-.3-1.5-1.3-1.1-.4-2-.6-1.4 .5-2.5 .5-2.1 1.2-1.4 1.3-1.7 2.7-1.7 1-1.2 .7-1.8 1.7 .5 2.2 1.4 2.2 .6 1.3 1.4 2.2 .4 1.7 .1 1.7 .8 1.4 .7 2.2 1.1 1.8 .5 2.5 .6 2.1 .8 .2 1.6 .3 1.8 .2 1.7 .3 1.5 .1 1.6 1.3 1.2 1.6 1.6 2.6 1 1.9 1.1 2.4 .7 1.7-.3 1.6 .1 1.4-.7 1.5-1 1.6-.4 2.1-.5 1.5-.6 2.6-.2 2.5 .3 1.5 .8 2.1 .1 1.5-.2 2.1 .9 1.5 1.8 1.5 1 2.9-.1 2.1 .3 .3 2.4 .8 1.6 1.4 .7 1.5 1.4 1.7 .7 2.2-.3 2.4-.1 1.6 .3 2.3 .5 1.9 .3 1.5 .3 1.7-.7 1.6 .8 4.1-2.3 1.6-.6 2.2-.8 1.5-.3 3.2-1.5 2.3-.1 1.5-.9 1.2-1.5 1.4-2.3 1.7-1.7 2.1-1.3 1.2-1.3 1.5-1 2 .1 2.4 .3 1.8 1.2 1.5 1.1 2.4 .4 1.5-.4 2.3-1.6 1.6 .2 1.6 .4 .7 2.6-.8 3.3-.8 2.9-.3 1.5-.6 2.4-.3 1.8-.8 1.4 .2 2.6-.9 2-.2 2.8 1.4 1.5 1.6 1.1 1.2-1.4 1.7-1.1 1.5 .1 1.8-.7 1.6 .2 2 .8 1.3 .8 1.3-2 1.2-2.3 1.6-.4 2-.3 1.9-.2 1.8 1.6 1.6 .9 1.7 .5 .9 1.3 1.3 .9 2.1 1.6 1.6 1 1 1.8 1.1 1.2 .2 2.1-1.7 1.1-2.2 .3-2.5-.4-1.6-.6-1.4 1-1.9 .3-1.8 .6-1.8 .9-1.1 1.4-1.7-.6-1.2 2-1.4 1.1-2.3 0-1.2 1-1.2 1.4-1 1.5-.5 1.6 .1 1.9-.8 1.4-1.3 .9-1 1.2-1.8 1.3-2.5 .9-2.3 .5-1.5-.3-1.7 .8-.6 2-1.7 1.9-1 1.4-2 1.6-1.3 1-2.3-.2-2.1 0-2.8-.6-1.9-1.3-1.7-.4-2.1 0-2.1 1.5-.9 1.7-.4 1.8-.4 1.9-.5 1.7 1.2 1.9 1.5 1.6 1.3 1.1 .9 1.3-.2 1.5-1.3 .8-1.2 1.6-2.9 1.4-1.4 .7-1.3 1.8-1 1.5-1.4 2.1-.9 1.5-1.6 .8-2.7 1.4-2.2 1.3-2.1 .9-1.7 .1-2.2 .3-1.5 .2-3-.1-2.3 .3-2.2 .3-4.3 .9-1.6 .4-1.6 .2-1.8 .5-1.4 .7-1.7 .9-3.8 1.7-2.5 1.5-2.1 1.2-1.7 1.3-2.2 .2-3.1-.1 0-2.5-1.6 .4-2.7 .6-2.4 .5-2.2-1.2-1.7-.9-1.5-.8-2.3-.6-2-.4-3.5-.8-1.5-.7-2.2-2.9-1.8-.8-1.5-.1-1.9-.2-2.7-.5-2.1-.3-3.6-.8-2.8 .4-2.5 .6-4.3-.8-1.9-.3-3.9-.7-4.4-.9-4.3-.9-3.1 .1-1.8 .1-2 .1-.2-1.5-1.3-2-2-2.3-.4-2.1-1-3.3-.6-2.2-.8-1.6-1.1-1.5 .5-1.7-2.6-.2-1.4-.6-2.8-2.2-2.2-2.3-1.9-.5-1.5-1.9-1.7-1.5-1.8-.7-2.9-.7-2.7-.2-3.3-.7-2.5-.7-2.1-.4-2.1-.7-1.3-1.1-1.8-.2-.9-2.2-.5-1.9 .7-2.2 .9-1.3 1.6-1.3 .2-2.2 0-1.7 1.2-2.2 0-1.5-.3-2.6-1.3-1.6-.8-2.5-.4-2.3-.3-1.8-1.2-1.9-.8-1.8-1.7 .1-1.3-1.2-1-1.6-2.2 .3-1.6-1.1-1.9-1.7-.6-1.8-.9-1.2-1.7-1.5-1.2-1 .9-1.3-1.5-1.3-.3-1.5 .9-1.2zM325.9 470l-20.4 0 .2-2.4 .1-2.2-.5-2.4 .9-1.8 .7-1.9-.9-1.7-1.8-1 0-1.8-2.9-1.1-1.4-1.6-2.3-2.6-.8-2-.1-2.7 .2-2.1 .6-2.5-.9-1.8-2.2-1.7-1.2-1-1.2-1.3-1.4-1.9-1.6-2.6-1.2-1.1-1.7 0-1.8-.7-1.5-.4-2.2 .1-1 1.7-1.2 1.3-1.1 1.7-2 .5-1.5 1-1.3-1.3-2.2-.9-1.3-1.2-1.4-.7-1.8 1.5-1.9 .5-.9 1.6-1.4 .7-1.7 1.2-1.3 1-1.5 1.4-2.3-.5 .6-2.9 1.2-2.7 .5-2.1-.6-1.5 .1-2 1.4-2.9 .7-2.1-.6-2.6 0-3.1-2.8-1.5-1.7 .8-2 .4-2.2-1.7 .6-2.8 .9-2.2-1.2-1.7-1.2-1.7-1.6 1.2 .2-3.6 .7-1.5 1.8-1.1 1.7 .1-.3-1.9 1.3-1.5 1.1-2.1 1.9-.5 1.6-1.2 1.4 1 .1 1.8 2.4 0 1.5 .3 1.5 .6 0-1.8 .2-2.5 .1-2.7-1.5-2.4-.4-1.5-.4-1.6 1.3-1.7 1.3-.9 1.9 .6 1.6 .3 .9 1.5 1.3 1.2 1.5 1.7 1.5 1.4 .5 1.5 1.1 1.1 .9-1.4 1.4 1.4-.5 2-.4 1.9 .2 1.5 2.3 3.5 3.9 1.3 1.9 .9 1.6-1.3 2.8-1.5 1.6 .3 1.6 1.1 1.2 1 1.4 .9-1.1 1.4-1.2 1 2.7 .7 .6 1.7 1.5 .1 1.3 1.5-.9 1.5-1.1 2.2-1.7 1.5-3.6-.7-2.1 .1 0 2.2-1.4 1.4 .8 1.5 4.8 2.7 1.9 1.4 4.2 1.4 1.7 .9-.7 1.7 .9 1.8 1.2 1.1 1.4 .6 1.3 1.2 .9 1.8 1.1 2 2.4 2.3 1.1 1.2 3 2.2 1.8 2.3 1.1 1.4 .3 2.6 1 1.2 1.2 .9 1.7 .6 1.2 .9 2.5 1.9 1.5 .7 .1 1.7-1.9 1 .6 1.7 1.2 1.3 1.4 1 1.8 1.7-.3 2.2-1.2 1.6 .5 1.8-.5 1.7zM7 130.6l 3 .6 1.4 1.5 1.1 1.1 1.6-.5 1.7-.7 1.4-.7 1.6 1.1 .7-1.6 1.5 .8 1.8-.4 3.5-.9-1.2-1.2-2.1-1-.7-1.7-1.5-1.2-.5-1.9-1.5-.7-.3-1.7-.3-1.5-.3-1.6-1.2 1.8-1.5-.3-1 2.3-1.4-.6-1.4-1.1-1.6-1.6 .2-1.6-2-1-1-1.4 2.2-2 1.3-.9 1.6-.3 1.4-.9 1.7-.1 1.9-.3-1-1.9-.1-1.7 1.8-1.4 1.9-1.2 2.1 .4 1.9 .1 3 1.8 2.6 2 1.5 1 2.9 2.4 1.3 1.8 .8-1.9 2.7-4.1 1.5-.5 1.5-.1 1.8-.1 2.1 .9 1.5 2 1.2 1.4 1.5 1.4 2.3 1.5 2 1 1.7-1 3.3 1.2 2.2 .8 3.7 .4 2 1.4 1.8 .6 2.7 .9 1.6 .9 2.1 .5 1.9 .6 1.9 1.4 2 .9 .8 1.4 1 1.7 1.6 1.5 1.5 .6 1.8 2.1 .8 1.5-.1 1.6-2.9-.3-1.5 1-2.4 .3-1.8 0-5.2 1.3-1.9 .6-1.7 .6-3 2.7-2.5-.4-2.1 .1-2.4-.9-2.3-1.1-1.5 .3-1.5 1.5-1.3 1.5-1.3 1.5-1.4 1-1.5-.7-1.8-.1-2.9-.1 .2-2.5-3.1-.5-2.1-.3-1.5-.6-.3 1.5-2 0-2.1 1-1.6 0-1.9-.2-1.7 1.6-.7 1.8-.3 1.6-2 .8-2-.7-2.2 .3-2.4-.6-2.4-1.2-2.5-.3-1.3 1-1-1.5-2.4-.4 0-1.9-1.4-.9 .1-1.5-2-.2-1.8-.1-2.6 .3-.8-2.5-1.7-.8-1.5-.5-2.1-.6-1.5-.6-2.5-.7-.9-2 .4-1.9 1.1-1.4 1.1 1.1 .7-1.5 2.6-.2 1.8 .1 2 2.1 1.2 1.1 .9 1.3 1.7-1.3 1.9 0zm.6 4.6l .8-1.7-1.2-1.7-.7 1.6 .6 1.7zM-30-28.1l 1.7 1.1 1.4-.8 1.8 .8 1.8 1.1 .5 1.7 .1 3.3 1 1.6 2 1.8-.3 1.6 1.6 .2 1.8-1 1.6-1.1 .7 1.4 .8 1.7 1.2 .9 2.1 .7 2.2 .2 1.5-.3 1.2-1.1 1.2-1.3 1.4-1.8-.5-1.8-1.7-1.7-1.5-2.6-.7-1.6 0-1.8-.9-1.3 1.8-.8 1.7-.3 1.6 .5 1.5-.3 1.6-.5 74.1-.4-.5 2.2-.3 2.9-.7 1.9-.9 1.8-1.1 1.5 1.2 1.1 2.2 .7 1.5 0 1.7-.4 .8 1.9-.3 1.5 1.6-.3 1.9 1 .7 1.8 1.6 .8 1.6-.4 .1 1.5-2.3 .6-1.7 2-.1 1.7 2.3-.6 1.5 0 2 1.2 .9 1.3 .9-1.5 2-.6 1.6-.4 2.3 .1 1.7-1 2-.4 1.6-.1 2-.5 2.6-.1 2-.5-1.3 2.6-1.9-.2-.2 1.5 1.3 2.8 1.4 2.3 1.5 2.6 1.1 1.7 .5 1.5 .5 2.3 .4 2.1 .7 3.8 .6 3.5 .7 3.9 .4 2.3 .8 4.7 .5 4.1 .3 2.6 .3 2.2 2-1.1 1.6 0 .5-1.6 1.2-1.1 1.6-.5 1.2 .9 1.1 1.4-.9 1.4 1.5 1 .5 1.8 .9 1.2 2.2 .3 1.8 1 2 .3 1.7-.7 1.8-.4 1.9-.6 2.8 1.3 1.7 1.7 .5 1.8 .8 2-.1 2.7 1.6 1.2 2.1 1.9 .9 1.2 0 2.2 .6 2 1.9 1 2.6 1.1 1.5 .9 1.6-.6 2-1 1.6-.2-1.2 1.4 1.1 1.7 .7 2 1.2 1.2 .9 1.2-1.9 .1-1.9 .3-.9 1.2-.6 2.7-1.7 1.6-2.3 .4-1.6 .1-1.7-.2-1.3 .9-1.6 2.7-.6 1.5-.2 1.9-.2 2.2 0 1.8-.3 1.7-1.3 1.5-1.5 .3-2.1 .6-2.2 .9-.8-1.3-2.7-1.2-1.7-.2-2.2-.7-1.3-.8-1.3-1.1-1.7-1.3-1.8 1.4-2.7 4.2-1.5 2.4-1.7 2.3-.8 1.7-1.2 2-1 1.4-.6 1.6 1.8 1.4-.2 1.7-.8 1.4-1.7-1-1.6-.2-1.5 0-1-2-3.5-.1-2.5 .3-1.5 .1-1.7-.4-1.9 .1-1.5 .1-2.5 .4-.1 1.8 2.1 .3 1.3 1.1-.9 1.2-1 2-.4 2.5-.3 2 .3 1.9 .1 2.5 .1 1.5 0 1.7-.2 1.7-.1 1.8-2.3-.2-1.3 .8 1.1 1.3-2.7 .7-1.1 1.2-.3 1.7-.1 2.9-1.4-.7-.9-1.6-2.4-1.1-1.6-1.5-1-1.7-.8-1.4-2-.9-1.9-1.4-1.9-.6-2.1-.5-1.6-.9-2.3-.8-2.2-.7-1.2-1.1-3.3-.5-3.4-1-2.2-.8-2.4 .5-2.4-.9-2.3-1.5-1.5-1.4-1.2-1.4-1.5-2-1.3-.8-1.9-.5-2.2 .6-1.5 .5-2.1 3-.8 3.3-1.1-1.1-3.2-2.3-1.1-1.6-2.6-2.2-3.3-2-1.8-.1-2.8-.5-1.9 1.2-1.2 1.1-1.4 1-.8 1.3-1.9 .5-1.5-.2-1.5 .1-2.6 1.5-2.9 .4-2.1 .1-1.6 .5-1.5 .4-1.9 .4-1.3 1.5-2.6 1-2 1.3-.6 1.9-1.8 .4-1.5-2-.2-1.8 1.2-1.6-.5-1.5-1.3-1-2-1.1-2.4-.8-1.5-.5-1.8-.6-.5-1.9 .6-2.7 .6-2.8 .6-1.7-.9-1.8-2.4-1.2 1-2 1.6-2.9 .7-1.4 .9-1.6 1.3-2.4-1.9 .2-.9-1.2-.1-3.1-.6-2.4-.8-2-.4-2.2-1.2-1.2-1.9 .2-1.5 .1-1.6-1zM551.4 182.4l-1.6 .2 .5-1.6zm-5.5 74l-1.7 .5-.9-1.2 2.4-.8zm2.7-2.4l-.7-1.9 0-2.7 .9 1.6zm-13.5-18.2l-1.2-1 0-1.5 1.1-1.2 .9 2.1zm-12.8-19.2l-1.2-2.1 1.4 .8zm.3-2.9l-1-1.7 .6-2.1 .6 1.5-.5 1.7zm-2 19.5l 1.7-.2-.2 1.5zm45.4-34.6l-1.5 .3 1.5-.8zm-41.8 32.9l-.8-1.3 .3-2 1 1.3zm25.3-20.8l 1.5-.3-1.2 1.1zm-8.6 6.8l 1.8-.2 1.7-1.5 1.5 .7-.4 2.1-.4 1.6 1.7-.3 1.6-.5 .1 1.7 1 1.4 1 1.3-1.5 3.5-.2 1.6 0 1.7-.1 2.5 .1 2.9 .6 2.3-.3 3.4-1.9 .1 .2 2.2-1.4 2.1-1.7 1.7 .2-1.8-.5-2.5-1-1.5 .4-1.8-1.5-.2-.4 2 .3 1.9 1.3 1.2-3 .9-2-1.2 1.3-.8-.2-1.8-1.3-1.2-.9-2.4-.4-1.5 1.4-2 .8-3.1 .3-2-1-1.2-1.8-2.1-1-1.4-1.6-.5-.1 2 .6 1.8 1.7 0-.1 1.6-1.6-.4-1.7 .8-.6 1.4-1.1-1.6-1.5-1.4-.3-1.5 1.9 1.5 1.6 .1-1-1.4-1.5-.8-1.5-.8-.9-1.6 2.2-.3 .2-2 1.2-.9 1.6-1.4 1.1-1.9 1.5-2.6 1.5-.5 2 1.1zm29.1-10.4l-1 2.3-.3 2.3-2.5-.4-2.7 .1-3 2.9-.3 3.5-.9 1.4 .2 1.7-1.3 1.6-1.5 .3 .2-1.8-2 .5-1.1-1.4 .1-1.5-1.2-1.5-2.8 .8 1.4-2 1.6-2.5 1-2.2 0-1.5 .4-1.5 1.1-1.2 1.8 1.4 1.4-1 1.5-.5 1-1.5-.8-1.9 1.7-1.4 2-1.3 2.9 .3 2.5-.5 .6 1.9zm0-12.4l-1.6-.4-2.3 .9-1.8 1.2-1.1 1.8-1.4 1.7-1.7 .7-1.6 1.2-2 1.7-1.6 .7-1.9 1.6-2.3 .3-2 .2 0 3.6 .1 2.3-4.1-1.3-2.5 1.1-1.9 1.5-1.7-.4-1.2 .9-1.1-3.1 .6-1.8 2.3-.7 1.2-1.3 1.1-2.1 1.8-1.9 1.3-2.5 1.3-2 .9-1.9 1.3-2.2 .3-1.5 1.6-1.7 1.9-1.2 2.2 .5 1.9-1.3 2.2-.5 2.8-1.5 1.8-1.7 3.5-1.7 2.2-1.8 1.1 1.5zm-72 141.8l-.3 1.9-1.7-.6 1.9-2.1zm-3.7 3.5l-2.1 .4 .7-1.7 1.7 .3zm14.8-8.6l-1.7 .6-.1-1.7 1.3 .8zm23.7-28.2l-1 1.5-1.5 1.5-.2 1.5-.9 1.2-.2 1.9-.6-2.4 .4-1.7 1-1.6-.5-1.5 1.5 .2 1.3-2.1zm4.5-13.9l-1.4-1.1 1.5 .5zm3.1-6.7l-1.6 .6 0-1.9 1.3-.8 1-1.3-.3 2.3zM-30 269.7l 1.8-2.1 2.2-1.4 1.7-2.1 .9-1.3 3.8-1.2 3-.6 3.2-3.1 1.5-1.8 1.5-2.2 1.1-1.6 2.9-.3 1.6-.2 1.5-1.1-.1-1.6 1.7-1.5 2.7-2.2 1.5-1 1.8-.3 1.4-.9-.6-1.6 1.6-2.9 0-3 1.6-1.7 4.6-1 1.9 0 1.1-1.4-1.6-2.2-2.8-1.3-.8-2.1 .6-1.6-1.5-.6-1.5-1 .6-2-1.3-1.5-.8-1.6 1.7-1.8 .6-1.8-.8-1.3 .5-1.8 2.2-.5-.5-1.6-1.4-.6 .8-1.8-1-2 .9-1.7 1.5-1.5 2.1-.2 2.9 .8 2.4 1.4 1.3 .8 1.5 .6 2.6 2 2.2 1.1 1.5-.3 1.9-.7 3.9 .1 2.3 .3 1.1-1.1 2.2-.4 2-1.6 2.7-.8 1.5-.5 2.4-.8 1.8 .6-.6 2 .1 2.1 .2 2.4 .2 2.1 .4 2.1 1.5 1 1.3 .8 1.4 1.9 .6 1.7-2.5 1.4-.5 2.3-.4 2.7-.3 1.8 .8 1.5 .9 1.9 .2 1.7 .3 2-.4 1.6-.5 2.8-1.9 1.6-2-.8-.6-1.9-1.9-.7-1.2 .9-.2 2 1.3 3.7 .1 1.6-.7 1.6 .7 1.6-1.1 1.5-.2 1.7 1.5 .3 1.6-.7 1.2 2.5 .7 1.8 1.1 1.6 1.6 .7 1.8 1 1.6 2.1 1 1.4 .2 1.5 1.3 .9 1.7 1.1 1.1 1.3 2 2-1.6 .8-1.9 1.2-1.5 .8-1.8 1.6-1.2 1.6-.9 1.5-.8 2.5-1.9 1.9-.6 1.4 1.3 2 1.6 1.7 1.7 0 1.1 1.4 1.5 1.3 2.3 2.1 1.1 2.2 1.4 1.6 1.3 1.3 1.9 1.7 1.9 .1 2.1 2.1 1.4 1.3 1.8 .2 .7 2.1 1.9 1 2.6 1.3 1.5 .2 1.9-.1 1.9 1.1 1.5-.2 2.1-.2 1.2 .9 2.3 1.4 1.5 1.4-.2 1.9 2.5 2.4 1.4 .9 .9 1.3 2.7 .2 1.9 0 .6 2.3 2.7 .3 2.3 1 1.6 .8 1.3 .9 1.4 .9 3.4-.8 .6 1.5 1.8 1.2 2.4-.2 2.4 .1 2.4 .9 1.5-2.1 .7-1.5-.2-2.4-.9-2 .7-3.6 .7-1.7 1.1-1.9-.2-1.5 1.8-.8 1.6-.3 1.6-.7 1.7 .9 .5 1.6-.2 1.6-1.1 2.6 .6 2-1 1.5 .6 1.9 .6 1.6 1.2 .9 2.9 .6 2.1 .9 1.5 1.2 2.4 .2 1.8-.1 1.4-1 2.1 .3 1.6 1 2.4 .3 2.8 .1 1.6 .3 1.5-.7 2.4 1.1 1.8-.4 1.5 .2 .9-1.3-.6-1.5 1.1-2.1-.8-1.9-2.5-.2-1.3-1.5 .5-2 2 .1 1.5 .4 1.4-.8 1.5-.2 1.6 .4 2.6-1.1 .1-1.7 2.4-1.3 1.7-.9 1.4-1.8 1.1-1.5 4.1-.2 2.5-1.1 1.2-1.1 2-1.5 2.8-1.6 1.6-1 1.3 1.4 2 .9 1.8 .6 2 .9 1.5-1 2.2-1.9 1.9-.7 1.5-.5 1.4 2.1 1.5 .2-1.7 1.5-.5 1.7 2.1-.5 1.9 2.3-1.7 2.5-.8 1.5 2.7 .3 1.7 1.2 2 .4 1.7 .1 1.4 1.3 0 1.7 .3 1.7-1.9 1-2.1 1.5-.9 1.2 .2 1.7 1.8 3.3-1.5 .2-1.5-1.9-5.3-.2-2.2 .5-1.7 1.9-1.8 .9-2.9 2-1.7 .9-1.9 .7-.8 1.3-.1 3.2 .5 1.5-1 1.3-.6 2-1.5 1.8-2.1 1.4-1.1 1.5-.2 1.5 1.4 1.1-.6 1.9-.9 1.8-1.1 1.4-1.1 1.3-1.2 2.1-1 2.3-.6 1.5-1.1 1.1-2.2-1-1.8-.9-2 .2-1.4-1.3 0 3.4 .1 2.8-.3 2.1-.5 2.4-1.3 1.2-1.6 2.2-.5 1.9 .6 3.2-.2 1.5-1.5 .8-.7 1.5-2-1.3-1.6 .9-.6-4.6-.2-3.2-.5-1.6-.7-2.9 .1-2-.2-2.9-.3-2.2-2.1-.2-1.3 .8-1.7 2.6-.5 1.6-.2 1.8-1.5 .7-1.4-2-1.6 .2-.4-3.1-.7-2.5 .5-2 .6-1.8 1.2-.9 2-.6 1.6-1 1.9 .4 1-1.6 1.6-.5 1.6-3.3 .5-2.2 1.6 .6 0-1.9-1.6-1.3-1.6-.9-2.9-.2-3-.1-1.9-.6-2.6-.3-3.2-.2-1.8-.4-3-.6-2.5-1.1-1.4-.6 0-3.1 .1-3.2-.5-3.9-1.3 1-1.4 .8-1.8-.8-1.6-2.2-.2-2-1.1 1.3-2.1-.7-1.2-1.9-1.8-1.9 0 1.6-.8 1.3-1.7 1.3-1.3 1.7-.6 1.4 1.6 1.3 1 1.2 .7 1.6 1.3 1.1 1.8 .3 .3 1.5 1.2 1-1.4 1.1-1.5-.2-2.3-.4-1.1 2.4-2 .2-1.7 2.1 .1 1.9 1.4 1.3 1.6 1 2.5 1.1 .7 1.7-.6 2.1-1 1.9-.8 1.6 .5 1.5 1 1.4-.6 1.6 1.9 1.2-.7 1.9 .3 2.3 0 1.8 .3 2 .5 2.8-.2 2.1-.4 1.7-.1 2.1-1 1.2-1-1.3-1.3 1.6-.4-1.8 .8-3-.9-1.4-1.1 3.1-.1 2-1.5 .3-1.3-1.4-2 .7-.1-1.9 1.2-2.5-.8-2.3-1.3-2 .5 2 1.5 1.2-1.3 1.2-1.4 1.8-1.4 1-1.6 .6-5.2 .4-2.9 1.6-1.1 1.3-.4 1.5 .4 1.6 .1 2.6-1.4 2.2-.9 1.2-3.1 2.3-1.6 1.7-1.3-.8 .2 1.6-4.8 .7-3.1 .6 .1-2-3.5 .7-1.1 1.4 2.3-.3-1.8 1.6-5.4 3.5-1.1 1.7-2.9 2.6-3.4 2.7-6.1 2.7-3.4 2.7-2.3 1.6-2.6 1.2-4.4 1.3-2.8 1.5-1.1 1.6 .6 1.9-1.5 2.3-1.4 .6-4.3 .9-3.8-1.2-2 .8-1.6 3.1-1.8 1.4-1.9 .1-1.1-1.6-3.6 .3-3.9 4.6-.9 2.7 0 3.2 .4 2.6-.3 2.6-.9 1.4 .1 1.8 .6 2.4-.1 2 .4 2.4-.7-1.5-.6-1.4-1.2 1 2.2 2.4-1.8 8.2-1.4 2.5-1.4 1.5-1.3 1.4-46.6 0zM394.4 375.6l 1.8-.8 1.1 1.2-.1 1.8-2.5-.6-1.5-.5zm.1 3.5l-1.6 0 2-1.5zM220.5 470l-.5-1.5-1-2.4 0-3.7-.2-2.7-.5-5.1-1.3-1.6 .7-2.6 0-2.3 1.1-1.2-2.5 .3-1.8-1.7-1.3-2.6-.3-1.9-1.1-1.7-1.1-1.3-1.2-1-.1 2.2 .5 2-1.2 2.7-2.2 2.3-2.1 .6-1.6-1.2-.3-1.9-.2 1.5 .9 2.2-2.2 1-1.4 .9-2.8 .7-1 2.1-1.5 1.5-1.9 1.1-.8-1.8 .5-2.4-1.5 2.4-1.6 .3-1.6 .1-.4-1.8 .2-1.9-1.3 1.8-1.5 .7 0-1.8 .4-2 .5-1.7-1.5 1.1-1.1 1.1-2.3 1.8-.8-1.4 .9-4.4 1-1.3 .6-2.5 1-2.9 1.1-1.9 .5-2.9-.2-1.5-.7-1.5-.4-4.3-1.6-3.6-.9-2.6-.7-1.4-.4-3.4 .2-1.6-1.3 1.5 .2 1.8-1.8 .2-2-2.8-1-2.1 2.4 1.3 1.8 .1 1.3-1.8-1.6-1.2-.8-1.3-1.5-1.6 1.1-1.5-2.8-1.3-2-.9-.7 1.9-2-2.2 1.1-1.1-.1-2.3-2.2 2.4-.3-1.5 .2-1.5-1.1-1.8-.3 3-1.1-2.1-2.3-3.1-.6-1.7-.3-1.6-.6-2.4 .3-1.7 1.4-.8 1.4 1.1 1 1.2 .4-2.3 .1-1.6 .3-3.8 1.1-1.7 1.8 1.2 1.9-1.3 1.5-.8 .2-1.5-.5-2.2-.1-1.9 1.1-2.1 1.6-1.2 1.2-3.5 .3-2.1 .2-1.7-.8-4 1.5 .6 1.9-.1 2.3 1 1.5 .6 1.8-.7 .6-1.5 1-2.3 .9-1.7 1.4-1.7 1.1-1.4 .9-1.8 .6-1.9-1.4-1.1 .2-1.5 1.1-1.5 2.1-1.4 1.5-1.8 .3-1.6 1.3-1.4-.5-1.8-.1-1.8 .6-1.9 1.2-1.3 2.8-1.1 2.9-2 1.8-.9 1.7-1.9 2.2-.5 4-.4 2.1 2 1.5 .9-1.1-3.9-.2-1.7 .9-1.2 2.1-1.5 1.6-.7 0-2 .3-1.5 1.2-1.5 1.2-1.7 1.5 .6 1.1 1.3 2.1 1.8 .8 1.8 1.1 4.5 1 1.5 1.1-1.3 1.5 .7 .7 2.1 0 2 .2 2.3 .1 1.9 0 2.1-.4 3-.5 1.5-.1 1.8-.8 1.5 .6 1.6-2 .8-1.5 2.2-1.7-.2-.8 2-1 1.4-2 .3-1.2 2.4 .2 1.9-1.7 1-.6 1.6-.1 1.6 1.4 1.4 .3 1.7-1.6 2.6 1.2 1.1 1.6-.9 2-.8 2-.4 1.6 0 2.1 .3 2.1-.1-.7 1.7 .3 2.1 .9 1.8-.2 1.6 .6 2 1.8 2.1 1.7 .4 2.1 .5 .9 1.3-1.4 1.4-.5 1.6-.1 2.1-1 1.4-.8 2 1.3 1.1 3.1 .2 2.4 .6 1.4 .7-.3 1.9 1.1 1.6 .8 2 2.5 .2 2 .5 1.5-.5 1.7-1.6 2-.9 1.4 1.8-2.4 2.4-1.9 .5-1.1 2.1-1.3 1.5 .9 1.3-1.4 .7-1.8 .1-1.6 2.3-.7 2.5-1.9-.6-1.9 .8-1.5 .2-1.9-.6 .4 2-1.1 1.1-2.2-.4-1.8 .4-.6 2.4-1.2 1-4.2 .6-2.2 0-1.9-.9-1.4 1.1-1.9 2.1-.4 2.2 .1 1.6-1.1 1.4 .3 4.3-2 .9-2 0 .5 1.8 1.6 .8 .6 1.5 .7 1.5-.4 2.3 1 1.8 1.4 1.7 1.4 1.9 1.2 1.6 2.8 3.1 .4 2.7 .9 1.9 1 2.7 2-.9 .2 2.1-3.1 2-.5 3.1-.1 2.3 .1 1.8-2.7 1.3-1.6 .7 .1 2.6 .4 1.9 .9 1.3 1.2 1.8zm-38.1-18.5l .3-1.5 1.2-1.4-.5 2.1zm34.5-1.2l-1-2.4 1.3 .8zm-41.3-30.4l-1.2-1-.8-1.3 2.8 .3-.4 1.6zm-1.1-13.8l .1 1.5-.9-1.5zm2.1 3.9l 1.2 1.1 1.2 .9-1.5 1.1-.8-1.4-.4-1.5zM162.9 314.9l-.7 1.6 .6 1.4 1.9 .9 1.9 1-.3 1.7-.5 1.5 .6 1.9-1.8 .5-1.6 .1-2.4 0-2.3-.1-1.6-.3-2.8-.1-2.4-.3-1.6-1-2.1-.3-1.4 1-1.8 .1-1.8 0-1.6-.4-1.3-1.2-3.2-.6-2.2-1.6-.6-1.6-.8-1.5 1.6-1.1 .9-1.8 1.7-1.3 2-2.4 1.4-1.3 1.7-1.5 2.2-.6 1.6-1 2.1 .2 2.3 1-.3 1.6 2.9 .6 2.7 .9 1.7 .8 1.6-.9 1.3 .8 2.3 1 .1 1.8zM129.4 375.7l .2-2.1-.5-2.8-.3-1.8 0-2-.3-2.3 1-1.6-2-1 .4-2.1-1-1.4-.5-1.5 .8-1.6 1-1.9 .6-2.1-.7-1.7-1.5-.4-1.5-1.5-1.9-.6-1.1-1.8 1.7-3.1 1.7 .6 1.8-3.2 2.3 .4 1.5 .2 1.4-.7-1.2-1.4-.3-1.5-1.8-.3-1.3-1.1-.7-1.6-1-1.2-1.5-.8 .5-1.9 1.3-1.7 1.7-1.3 .8-1.3-.6-1.6 1.5 .8 1.4 2.1 1.4 1.4 1.5-.2-.1-1.5 1.4 1.4 .6 2.4 1.7 1.4 1.8 .3 .6-2 2.1 3.1-.4 4.3-.6 2.1 2 1.6 2.5 1.1 1.8 .6 1.9 .1 4.3 .5 2.6 .3 1.9 .6 3 .1 2.9 .2 1.6 .9 1.6 1.3 1.1 1.4-2.5-.2-.7 2.3-1.1 2.1-1.3 1.2-1.2 1.2-1.8 .4-1.8 .9-1.8-.1-1.9 1.8-.6 1.8-.5 2 .7 2.5 .4 3.1 1-1.2 .9 2.2 1.9 .6 .9-2.3 .5-1.6 1.5-1.2 .3-2.4 2.1-.1 1.5 2.7 .3 2-.2 2.9 .1 1.6 .9 2.3 .2 2.4 .1 5.5-.1 5-.1 1.6 .3 1.9-1.7-.8-1.4-1.1-1.4 .8-.3 1.7 .6 1.7 .1 1.5 .3 1.6-1.2-2.3-1.3-2.3-.1-3.9 .1-1.9-.8-2.4-.4-3.2 .2-1.8-1.2-1.1-1.8-3.7-.4-2-1.9 1.5-1.8 1.1-2.2 0-1.1-1.6-1.4-3.6 .2-2.9-.2-1.9 .1-1.7-.7 1.8-1.5-.3-1.5-.4 1.2 1.1 2 1.4-.1 1.5-1.5 .8 .8 1.8-1.5 1.5 .6 1.5 .8 2.4-.3 1.9-2.7 2.1-.9 1.6-1.5 .8-.7-1.8 1.7-2-1.6 .5-1.5-.4 0-2.2 1.1-1.7-1.6 1.8-.3 2.2-1.2 1.9-1.4 1-.7-2.1-.3-3.3-.1 2.7-.8 2.4-2 1-1.7-2.1 0-1.7zm22.2 1.9l-.3-4 .6 1.9zm4.6-1.9l-1.5-1.2 .6-1.5 .6 1.5zm-8.6 2.4l-1.9 .2 1.1-3 0-2.5-.8-1.6-.4-1.9 1.7 .5 .5 2 1.2 1.9-.8 3.7zm11.8 8l-.8-2.4 1 1.3zM-30 157.6l 1.5-.3 1.9-.7 1.5 0 1.8-.4 1.6-.1 1.1 1.2 .6 1.6 1.4 .7 1.2-1.3 .7-2.2 2.2-.5 1.6 .4 1.2 1 1.7 .5 1.3-1.8 0-1.5 1.4-.7 2.5-1.7 1.4-1.3 2.6-.5 1.3 1 1.2 1.8 .1 1.7-1.1 1.7 1.4 1.4 0 1.7-1.1 2-.8 1.8-.9 1.7-.7 1.6-.3 3.4 .6 2 2.6 .1 2.3-.9 2-.3 2.7 .4 1.4-1.3 1.5-.7 3.1-.6 1.7-.1 1.8 .8 .5 1.6 1.8 1.2 2 0 1.9-.4 1.3 .8 1.7 .9 .8 1.7-1.6-.9-2.9 .4 .7 1.5-3.2 .9-1.5 .4-2.1-1.5-3.1-.9-2.5-.7-3.1-.6-2.1-.4-2 .1-1.5-.1-2.7 1.2-1.6 .7-2.1-.1-2.8 1.6-1.5 1 .9 1.6 .3 1.5 0 2.9 0 1.7-.8 1.3 .1 1.5-1.4 1.5-1.9 1.1-1.6 1-1.3 .8-1.4 1.1 .1 2.2-.7 1.9-.9 1.6-2 .1-1.8-.3-2.1-.7-1.3-.9-2-1.6-1.6 1.3 .9 2.6 .5 3.4-.3 2-1.8 .4-1.8 .4zM40 204.5l-.2-1.7-.3-2.4-.2-1.7 2.4 .9 1.7 1 1.9 1 1.7 .4-1.6 .8-1.5 .5-2.7 .8z",P1="M226.2 64.2l 2.1 1.4 4.2 .5-1 2 .3 1.1-.7 .5 .9 .3 2.4 3.4-2.1 2.7-1.4-.8-.4 .8-2.1 .9-.4 1.4-1.6 .3-2-1.6-.4-2.4-1.3 .8-2.9 .4 .8 1.8 0 2.6 3.4 3.7-.9 2.7 1.7 2.3-1.4 1.4 .7 .9-.2 1.9 2.1 .6 1.8-2.7 .8 .3 1.2 1.5 2 4.3 2.1 1.2 1.9-.6 1.4 .4 2.5 2.4 1.2-.2 .8 .9-.7 .8 .2 1.6 5 1.4 5 3.4-1 .5-.7-.3-1.8 2.6-1.7 .9-1.2 2-1.3 .7 .2 2.1-2.1 2.7 .9 1.5-.3 1.5-.5-.2 0 1.2-1 .3-.4 1.8-.8 .9 0 1.1 2.4 1.4 1.2 1.5 1 0 1 .9 0-1.3 .8-.3 2.8 2.2 1.1 .3 .4 .8 3.3 1 1.6 3.3 1.2-.5 1 1.3 4.8 3 2.1-.9 4.7 3.2 3.4-.3 1 2.7 4.7 .6 1.9 1.6 1-.8 .3-1.2 2.5 .1 3.3 1.5 .3-.4-.5-.9 2.1-.1 1.3-1.1 2.2 1.9 4 .8 .7 1.4-.1 2.5 2.2 .2 2.6 2.2 1.8-.2 .4 1.3 1.2 .3 4-1.8 1.2 .7 .2 2 1.5 1.2 2.2-1.4 2.4 .9 1-.4 5.6 2.5 1.3-.4 2.6-2.2 1 2.4 1.4-.1 1 .8 1.4-1.2 2.2 .6 3.5-1.4 1.8 1.2 .7-1.2 .9-4.2-.3-1.6-2.5-3.4 .7-3-.3-2.4 1.4-4 0-1-.9-1.1 3.4-1 2.5-1.9 2.7 1.2 .8 2.1-1.1 4.6 .5 1.7 1.6 1.3-1.4 1.1-.5 1.3 1.3 .7 .4 2.1 .7-.6 .4 .9 1.1 0 1 1.2 3-.7 1.3 .7 1.8 .1 .4 1 2.6 0 .2-.5 3.6-.5 .5-1.2 2.1-1.1 3.1 1.4 1.6 .1 4.2-.9 3 .2 1.4-1.5 .7 0 .6 .9 2.3-.3 1.4-.9 .8 .7 .1-1.1 1 .4 1.2-.7-.2-1.5-1.2-1.7 1-2.5-1.6-2.3-3.1 .4-1.6-.9-.5-1.2 .6-2.3-1-.9 3.3 .3 .6 1.1 1.1-.1 3.3-2.2 .9 1 1-1.1 .5 .5 1.7-.6 1.8-2.1-1.3-.9 .4-1.1 3.4-2.4 2.7-1.1-.4-1.3 1.4-2.6 1.4-1.1 5.9-.7 .5-2.4 3-1.6 1-1.4-1-.9 .1-.7 2.6-1.3 .9-1.5 1.3 .3 1 1.6 2.6-.1 4.8 1.1 1.4-.7 .1-2 .5-.5 1.9 .1 .1-1.7 .6-.3 .9 .3 3.2-1 1.4 1.6 1.3-.6-.1 1.3-1.7 1.3 .6 2.3 1.9-1.6 1.1 .4 2.3 3.8-1.2 .5-1.9 4 .9 .5 2.2-1.3 1.9 0 3.3 1.1 1.7-.8 2.8 1.8-.1 1.7 1 1.3-.1 1.5-1.4 .1-3.8 4.7 .5 2.2 3.2 3.3 .4 1.3-1 .1-2.3-.9-.3-1-2-1.4-1.4 .3-.8 1-4.5 1-1.4 1.2-1 2.1-1.6 .9-.8 1.5-.9 .4-.5 .9-1 .2-.8 1.7-1.8 1-.7-.2-.9 .9-.8 2 .3 2.6 .8 1.2 .1 1.3 .9 .7-1.7 2 .4 2.6-1.6 2.6-2.9 2.7-.4 2.8 1.8 .7 .5 1.5-1.2 4.4-.8 .4-2.2 5.5-1.4 6.9-2.9-.9-1.3 .2-1.3-.8-3.2 .9-1.2-1.5-.8 .2 1.3 4.5 .8 .8 0 7.8-1.1 1.8-1.3-.6-.4 .4 .6 2.1-1.1 1.6 0 1.2 1.9 5.9-.6 .5 .3 .6-1.6-.1-.3 2.9-.9-.2-.3 .9-.7-1.2-2.1-1.3-.2 1.9-.9 .7-1.9-10-1.1-2.4-1-.7-.6-6-1.6-3.4 0-1.4-.8 .9-.6-1.1-1.6 1.4-1.3-1.1 .5 3.2-1.5 1.5-.7 1.8 .8 2.6-1 1.4-1.5 .8-.8-.6-1-2.6-1-1-.4 .5 .3 2.3-.7-.5-.7-3.5-2.2-3.7 .5-.6-.6-.7 1-1.6-.2-1.1 .6-1.2 .9-.2 .1-1.4 2.8-.2 .5-1.7 1 .9 .3-1.3 1.9 .9 .1-2.6 .9 .3-.4-.8 1.5-.1 .5-.5-.1-1.6 .6-.7 .6-3.1-.3-1.6 2.1 .6 1.2-.5 0-.9-2.5-1.8-3.5-1.2-3.8 .5-1.1 .7-1-.4-1.6 .4-2.6-.7-5.1 1.3-2.5-.2-3.3 .6-5.9-1.7-1.1 .3-.4-1.3 .3-3.6-.9-2.5 .4-2.4-.9-.6-.6-1.6-.8-.2-.1-.8-1.1 1.2 .6 .3-.5 .5 .6 .1-.7 1.7-.8-.5-1.9 .1-2.8-1.9-.8-1.9 .4-.6-.8-.7-1.3-.7-.6 .8 1.5 1.1 .2 .9-1.8-.5-.6 .8-1-.9-1 .5 .5-1-.8-1.2-3.2-1.6-.3-1.1-.8 2.3 1.9 .1 .5 1.4-.8-.1-1.1 1.2-.1 .9-2 1.2-.9 3.3 .2 1.1 .6 .7 1.6-.3 3.7 3.9 1.8 .4 1.2-.7 1.1 2.4 1.8 .5-.6 1.7-6.1 .1-.1 1.9-1.2 2.6-1 0-.5-.9-1.1 .5 .4 .9-1.1 1.4-.3 1.5 .8 .6 .5 1.4 4.8 2.3 2 .2 .3-.7 1 .7 .2 1-.8 .9 0 1 .7 .6 0 1.6-1.7 1.1-.3 3 2.4 2.3 .7-.4-.8 3.4 3.4 .5-1.2 1.9-.1 1.4 1.5 1.7-.4 1.5 .7 2.2-.3 .5 .6 .2 .7 3.4 1 1.8-.5 1 .5 2-.7 .5-1.1-1-.3 .2 1.6 1.6 1 3.2-1 .3-1.5-.6-.5-1.6 .1 1.8-.7 .3 0-1-.1 1.7-1.1 0-.4-3.7 .7-2.5-.7-.8 .6-.8-.8 .7 .5 .6-.4 1.3-.8 .1 .2-3.7-1 5.1 .1 1.1 .7-.2 .2 .4-.6 2.8-.5-.3-.3 .8-.3-.5 .4-3.3-.7-2.2-.2 4.6-.8 .4-.1-1.4-.8-.2 .3 .9-.5 .6-.3-2.1-.5-.5 .8 3.2-.7 .2-1-1.4 .3-1.8-1-2.3 .9-1.8-.4-1.2-2.5-.9-1.4-2.5 .9 2.5 2.2 .8 .4 1.2-1.5 1.1-.6 2.4-1.9 1.8-1.6 1.1-6.4 1.8-3.6 3.4-.9 2.2 .1 1.3 1.8 3.7-1.1 .5 1.4 .3 .2 .6-.8 .2 .8 .3 .6-.4-3.7 3.1-.3 1.7 .9-.3 0-.7 .2 .3-1.4 1.8 .8-.3-3.4 2-1.2 2.3 .4 .3-2.8-.8-.8-1.1 .2 1 2.8 1.4-1.4 .8-10.2 3.9-.7-.5 1.9-.7-.1-1.8-1.8-.2-2.2 1.7-2 3.6 .3 .7 1.4-1.1-.6-.4 .7-.4 0-.7 .8 .2 1.1-.7-.1 1-1.2 .3 .6 .3 3.1-1.7-5.1 3.2-5 5.1-.7-.3 .1 1 .5-.3-.5 1-4 5.6-2.3 1.6 .3 .3 1-.7-2.6 2.5-.4 1.1-4.5 2.4-3.9 3.4-.3-.3 0 .8-1.4 2.1-.6 .4-.7-.3 .7 .7-1.1 .4 .4 .6-10.2 5.6-2.1 2.3-.8 1.9 .2 .6 1.2 .3-.1-1.6 .3 .7-.4 3.2-.3 1-.4-.2 .3 .6-7.3 3.7-2.7-.6-1.9 .4-.1-.6-2 .8-1.5 5-2 1.8 .2 .9-1.4-1-.2-2.5-.1 1.9-1.1 2.5-.4-2.3-1.4-.3-3.8 1.5-1.5 1.4-.9 2.8-1.6 2.7-.5 3 .7 5.3 1 1.5-.5 .5 .7 0-.3 3.1-.6 1.2-1.1 .7 1.2-.3 .2 2.8 1.4 3.2-.4 1.5 1.3 3.5-2.4-4-.1 1.5-.5-1-.6 1 .9 1.7 2.8 1 .1 3.2-2 9.3-1.2 2.4-2.1 2 .9-.4-2 3.1-1 3.5-.5 2.7 .9 2.7-.9 .1-1.1 1.1 1.2-.9 1 .3 .3 14.6-.8 .3-2.3-.8-.2 .2 2 .8-2.8-.6 .4-.6-2.6 .2-1.6 1-.7 1.2 .6 1.8-4.1 5.1-1 2.7 .7 1.3 1.6 1.2 3.7-.3 .1 1.1 1.4 1.1-2.2-1.2-4.2-.4-8.1 2.4-3.2 3-.3 1.8 .7-.2-1.4 1.5 .2 2.3-1 1.8-4 2.4-2.5 .6-.4 .8-.8 .1-2.8-.8-4.3-3.4-6.2-7.7 1-.1-.6-.3 1.1-.3-.3-.3 .5-.3-1.2 .1-.3 .7 .1-.6-.6 .7-.9-2.4 .3-.8-.2 .3-.7-1.3 .4 1.4-1.1-2.5-1.6-8.8 .6 .3-.4 .3 .4 .9 .4-.5 .3 2.5-.2-2.2 .5 .6 .5 1.9-.5 2.2 1.4 .4 .6-.5-1.3-.5-.2-3.8-1.5-1.9-.5-1.8-.5-.2 .5 1.8-.8-1.6-.1-1 .9-.9-.6-.4 0 1-.6-.3-3.1-7.7 .3-.4-.7-.8-2-7.3-1.8-1.6-1.3-3.4-2.5-2.5-.2-.5 1.3 .2-.1-.7-1.3 .1-.2-.7 .6 0-.3-.4-.6 .4 .2 .6-1.1-.8-.7-3.1-.5 .3-3.6-8.5 1.5-.7-1.6 .2-1.6-7.3-.3-3.5 1-.3-.6-.8-.4 .7-.6-2.5-1.5-2.8-.9-2.9 1.1-.1-1.2-.8-.8-2.9 .5 .7 .5-.2-.9-1.4-.3 .7-.5-.1-.1-.8 .6-.4-.8 0-.3-1.5-.8 0-1.3-1.1 1.9-1.1-.3-.3-1.3 .7-1-1.1-.1-1.1-1.5-1.2 .7-1-.9-2.7-1.5-.9 2.5 .5-2.3-1.1 1-1.2-1.3 .5-.4-1.1 .3-.8 1.1-.4-1.6 .5-1.5-3.6-1.4-1.7 .3-.4-.8-.5 .5-1.8-.6 1-1-3.6 .3-.4-1-1.9 .1-.4 .9 .6-.8-1.1 .8-.2-.7-.1-.4-1.7 .1-3.4-.4-.7 .3-.7-1.1-3.2 .9 .3-1-1.5 .1-1.2-.6-1.1 1-.4-1.1-.6 .1-1.6-1.4-3.9 .5-.7-.4 .3-.3-.4-.2-1.8-.5-.4 .2-.9 1.4 .9 .1 .6 .2-1.2-1-.2-1-1.1 0-2.3 .5-.1 .9 .9-.7-1.2-.7-.1-.6-1.7 .1-1.5 .9-.5 .9 1.3 .3-1.1-.4-.8-1.2-.4 1.1-.7-.3-.3 1.4-.6-.9 .2-.2-2.3-.5 1.8-.6 .5-.2-.3-.7 1.5-.3-.7-.4 .1 .8-1.5 0-1.6-.5 .1 .7-1.3-.8 .7 .2-1.5 2.5 .4 1 1.1-.8-1.2-2.4-.6-.5-.7-.1-1.4 1.7-.6-1.1 0-.7-.8 .1 .9-.4-.3-.3-2.7 .5 .3 .1-1-.7 .4-.3-1.3 1.5-6.1 2-3.4 .3-2.8 .6-.4-.3-.9-.5 .2 .3-.8-.9 .4 .4-.9-.3-.4 .7-.7-.8 .1-.7-.8 1-.3-.5-1.2-1.4 .8 .2-1.3-.6 .9-.7-.1 1.6-1.3-1.1-1.1-.4 .3-.3-1.3 .8-.2-1.1-.4 2.4-.8-.1-.4-2 .8 .5-1 2.7-2 .9 0 3.2-1.5-2.7 .9-4.9 .1 .3-2.6 2.3-1.9-2.5 1-.5-.9 1.1-3 .8-.2 1.4 .7 .9-.9 1.3 .2 .1-.7-2.1 .3-2.4-.7-1.4 .7 0-.5-.9 .1 .1-1.5-1 1.4-1.1-.6-1.2 .2 .6 .4 .6-.4 0 .6 .8 .2-.1 2.1-1.8 1.4-.9-.5 .4 .4-.7 0 .3 .5-1 0 1.7 .3 .1 1.2-1.4-.9 .5 .9-1.2-.4-.2 .8 2.2 .2 1.6 2.5-1.1 2.5-1.6 1.7-.1 1.5-4.6 2.2-2.8 .7-1.2 1.2-4.3 1.4-2.1 .7-3.1-.4-5.1-3.2-3.5-3.4-2.9-4.6-4.6-4.8-.4-1.3-.7 .1-2.8-3.2-1.9-3.2 .7-1.7 1.2-.8-.1 1.1 1.7-.1-.5 1.2 .5 .8 3.5-.7 .6-.6-.1-.8 1.2 1.3 1.2-.6 .5-1 .7 .9 2.4-1.5 2.7-.1 2.8-4.7 1.7-.9 .1-1.8-.4-.4-.9 .8-.2 1.8-1.2 0-.8-.9-.2 .5-.8 .1-.4-.6 0 .9-3.9 .7-1.6 1.5-1.7-.4-4.8-1.6-6.3-4.4-1-1.4 .3-.6-.9 .1 .2-.8 .6-.1-1.1-.7 .2-.8-.7 .3-.1-.6-.5-.1 .8-.9-.5-.5 0 .6-.4 .1 .1-1.7 1 .1-.2-.6 2.7-2 2-.7-2.4 .4-.5 .7-2.3 .8-1.4 1.6-2.3-.5 1.7-.6-.8-.5 0-1.1-.5 .2 1.5-2.4 .4 .4 .6-.8 .1 .4 4.8 0 .7-5.1 .6 .1 .4 1.4 .9-1.2 .7 1 1.4-.3 1.2 .5 5 .1 1.9 1.6 3.2 .3 1.1-.4 .7-1.4 4.1-1.1 1.9-.2-.1 2.1 2.3 .7 1.3-.3-.1-.6 1-.8 1 .2 1.2-.7-1.3-.9-.2-1.6 1.5-1.3-1.7-3.8-.6-3.1-2.3-3.5 .3-3.9-.8-.5-1.4 .4-2.7-.5-1.7-2.7-.5-1.6 1.3-3.1 .4-4.3-1.2-1-3-.1-3.7-2.4-.4-1.1 1.2-4.3 6.2-5.9 1.6-3.2 3.1-2.6 1.5-.3 .9 .4 1.1 1.2 .8 2.8 1.4 .6 5.1-1.7 4.1-.1 3.9-1 .6-2.4 3.2-2.9 1.5-4 1.3-1.7 7.3-3.5 4.1-6.7 1.9-5.4 4.6-1.5 2.6-1.8-1-2.6 2.5-2.1 .2-1.1 1.2-.8 2-3.1 1 .1 3.2-2.6-1.4-.5-.3-.8 1.5-3.9-1.4-3.6 .8-1.6 1.8-1.7 1 .2 .6-1.1 1.5-.1 1.1-.9 1.6 .2 .2-.5 1.2-.3 .9-1.5-1.5-1.7-2.4-1.3-4-.2-.6-1.7 .7-3.5-1.2 1.2-2.7-.3-.3-.8-4.3-2.9-1.6-.1-2.1-1.6 .5-.8-.9-.8 .1-2.1 .8-2.1-.7-1.3 .3-3.9-.6-1.4-.3-3.6-.8-1.6 .7-2.5 2.1 0 1.1-2.7 3.6-1.5 1.1-1.7-.4-.7 .7-.6-3.5-2-1 .2-.3-2 1.2-1.2-.1-1-4.1-.6-1.1-.8-2-1.8 .4-1.4-.7-.7-2.4-.1-1 .4-3.1-1.1 1-1.5-.6-1.2 .6-2 1.4-.3 2.2-1.4 .3-1.1 1-.1 1.3-1.7-.1-1.4 3.9-.5 2.9 .8 2.3 0 .1-.8-1.8-1.2-.1-.6 3.6 1.2 1.1-1.1 1.2 0 2.3-1.3 1.2 .6 .1-.8 1.3-.4 1.8 .9 .5 1.2 .8-.9 2-.1 2.9 1.4 .5 2.4 1.6-.5 1.7 .6 1.6 1.5 1.1 2.5 1.9 .3 1 1.5 1.7 .2 .9 1.3 2.2 .4 1 1.2 .2 2.8 .6 .7 1.9 .6 .9 1.1 3 .4 .8 1.1 .6-.2 .5 2.5 1.6 .3 1.1-.6 1.5 .3 .8-1.1 1.7 .3 2-2.1 4.5-2.2 3.5-.4 1.8 .7 .7-.7-.1-.8 1.2-.5 5.1 2.5 1.6 .2 1.4-.8 1.3 2.3 2 1 .5 1.8-.5 .4-2.7 10.8-2.1 .2-.6 1.3-1.3 .6 .1 1.5-2.2-.2 .3 3.1-.7 .3 .1 1.1-1.1 1.2-3.1-.1-2.7 .6 1.2 4.9-1.3 .1zm191.3 273.4l .4 .3-.4 2.9-.7 .5-.3-.8-.3 .3 .3 1.3-.7-.1-.3 1 1.2 .6 .7 4.8-.7 1.5-.6-.5-.6 .4 1 1.2-.5 .4 .3 1.5-1.7 1.9 .5 .6-.7 .8 .1 1.4 .2-.8 .6 .5-.4 2.7-1 .9 .2 .5 .5-1 .4 .2-.5 2.4-1.3-1.3 .2-.6-1.2-1.1 0-1.4-.6-.4 .5-1.1 .7 .8 .1-3.7 .5-1.3 .5-.1 .2 .7 .8-.5-.5-.8 .5-.5-1.1-.8-.2-3.3 .8-1-.7-1.9 .8-.8 .3-2.1-.4-.2 .6-1.8-.3-2.8 1.2-2.9 1.2-.5 .7 2.4-1.3 .9zm17 86.4l-.1 3-.6 .2-.3 .8-1.1-2.4-.9-1.1-.8 0-.1-1.5 .4-.9 1.8-1 .8 .5zm-21.2 -50.7l .2 1.3-.7 .8 .5 .6-.5 .8-2.1 .1 .4-1.5-.6-.5-.1-1.6 .7-1 1.3-.7zm-69.4 -148.8l 1.1-2.4 .1 3.4-1.2-.1zm83.1 187.1l .4 1.2-1.4-.1-.7-.9 .8-1zm-9.5 -17.1l .4 1.2-.4 .5-1-.2-.4-1 .6-.8zm14.1 24.9l-1.5 1.7-.4-.7 1.4-2zm-3.2 -9l-.7 .6 .4-1-.7-.1-.3-1.1 .7-1.1zm-14.4 -46.2l 0 .7-1.1-.1 .5-1.9 .8 .7zm4.6 -8.1l .1 .9-1.5-1.1 .9-.8zm-67.3 -135.1l .4 .2-.2 1.7-.8-.5zm-98.8 89.2l .2 .5-.5 .3-1.1-1 .3-.5zm170.2 97.8l .5 .4-.9-.1-.6-.6 .2-1.3zm-9.2 -65.6l-.6 2.5-.1-2.3zm-58.9 -117l .6 .6-.7 .4-.4-.7 .1-.5z",Le="M536.2 486.4l-2.3-5.1 1.1-1.4 2.3-.2 3.9 3.3 1.8 4.2 4.5 .1 5.4 3.2 1.5 4.9 3.2 2.7 6.3 .3 2.2 1.6-57.7 0-3.4-6.4 1.6-1.1-1-1.8-.9 .5-2.3-2.5-8.4-3.8-2.9 .1-1.3-1.7-1.1-6.2-2.8-.8-7.8-9.6-5.7-.7-4.2-4.4-9.2-6.4-5.5-8.6 0-4 3-1.4 2.5 .2 3.9 1.2 3 2.8 4.5 .6 7.8-1.5 3.7 1.4 4.1-1.8 5.6 4.4 1.5 4.6 3.9 1.3 .1 3-1.2 1.6 1.1-1.1 .7 1.3 5.3 1.7 1.8 2.5 13.7 6.1 3.4 2.9 .6 4.7-.5-1.3 1.1-.5 1.1 2.6-.1-1.8 1.2-.7 3.4 5.6 5.5 2.7zm33.6 12.7l .1 .9-2.2 0 .9-1.9zm2.6 -2.5l-.9 1.8-1-2.9zm4.3 -1.7l .5 1.2-1.5-.9zm1.9 -2.2l-.1 .9-1.4-.6zm-7 .7l-1.4 .1-.2-1.3 .8-.4zm-5.3 3.7l-.5 1.5-1.7-1.1-4.7 .7-2.2-1 1.3-1.3-.6-2.1 .9-.5 1.1 1.6 2.2-.3zm1 -2l .6 .9-1.1 .4-4.3-2.1-2.3 .4 2.4-2.3zm14 -5.1l-.6 2.5-2.7-.8 1.7-1.9zm7.1 -.1l .2 2.4-1.2 1.5-2.1-1.5 .4-1.4-2.4 1-.8-.9 1.5-1.7 3.2-1zm-30.5 2l .1 3.8-1.3 .7-2-2.1-.5-4.1zm.3 -1.7l-.2 1.3-2.2-1.7-3.3-.5-1.3-1.8 6.4 .6zm-55.4 2l .4 .7-2.1-.3zm44 -10.3l .9 1.4-.7 2.5-3.1 .9-1.5-2.2 .2-1.9 3.2-1.6zm-61.5 5.6l 0 1.6-3.2-2.2 2.5-.5zm-12.1 -2.6l-2 1-3.9-2.7-3.9-.7-1.4-2.4 1.1-.3 .1-1.3 1.8 .3-.4 .9 3.5 1.2-.3 1.2 .7-.5zm-21.2 -44.1l-.7 .9-.7-1.2zm3.1 -2.8l 0 1.6-1.8-1.5zm128.4 58.1l-1.2-.9 1-.4zm-.9 -2.3l-.6 1.2-1.2-2zm-97.9 6.2l-2.7-2 2.7-.4 1.3-1.8 1.9 .8 2.8 3.4zm63.3 -77.5l 3.7 .6 2.8 3.9 7.4 4.5 6.5 8.7 1.2 7-1.7 7.9 2.2 3.2 0 8.4 2.9 3.1 1.8 .1 2.8 4 4.8 9.2 .5 3.7-2.3 .3-.8-1.5 1.2-1-1.3 .7-1.3-1.8 .8 2.7-4.4 .6-2 1.2-.4 1.6-2.2-3.4-9.6-3.3-2.3-2.5-5.5-1.8-2.5-1.9-1.7 .2-1.4-2.5-7-2.8 1.1-2.3-1.3-3.7-3.8-4.4-3.4-1.9 .5-1-2-.2-.1-1.4 2.3-.8-3.5-1.5-1-2.1 .9-3.5-.8-.7 1-.9-.9 .1 .1-1.8-3.8-3.6 .9-1.9-1.4-8.3-.5-2.8-3.3-4.8 .1-4.4 1.5-.2 1.7 2.2 3.4 .7 1.4-.8 1.6 3.4 3.4-.6 .3 4.3-1.4 2.3 2.3 2 1.6-2.5 4.1-2.2 1.7 1.8 1.9 .1 3.2-5.4zm33 44.6l-.1 1-1.1-.3 .4-2.1zm-56.6 -30.2l-.1 2.6-1.4 .1-.3-2.6zm-6.5 -12.1l-2.2 1.7-1.4-2.3 2.7-.8zm-66.3 -302.4l-3.3-1.9-1.2 .9-3.3-1.1-5 .8 2.9-5.2-2.1-3.1-1.1-.4-1.9 1.6-.6-2.3 2-2.4-1.5 .4-1.4-1.6-4.7 1-.1 1.7-1.9-.1-.6 2.5-1.4 .7-7.4-1-2.3-1.9-3.5 2.8 .9 1.6-4 3-.5 2.4-5.9 .7-1.4 1.1-1 3.9-6.1 3.5-.4 1.1 1.3 .9-1.8 2.1-3.2 1.2-.9-1-4.4 2.3-3.1-1.5-.2-1.4-4.3-1.6-2.7 2.1-4.9-1.4-2.3 .4 1.2-2.3-6.5-1.1-7.2 4.7-5.4 7.7 .5 2.7-1.3 .4-2.1-3 1.1-4.4-.6-2.1-2.7-1.4-5.9 2.6 .1 1.2-3.5-.4-1.3 1.5-4.4 .3-.1-.7-2.6 .5-6-3.6-1.6 .1-1.4 2.8-2.9-1.2-.6-2.1-1.1 1.2 .7 2.1-1.6 .6-3.9-6.1-.9 1.2-6.2-.3 .4-4.3-1.3-.5-2.9 1.4-4.6-2.5-3.1-2.8-1.6-4.4-2.1-.3-3.3 1.9-1.5-.3-4.4-6-1.3 .6-2.8-1.1-3.7-3.6-4.8-1.8-1-3.8-5.6-1.1-1.2 1.3-1.5-.6-.4 3-1.6 2.1-1.5-.1-1.5-3.3-4.6-2.8-5-1.4 .6-2.3-.9-1-3.9-2.3-3.1 .3-2.1-1.2-3.2-5.8-.8-.3-1.8 2.7-2.1-.6-.5-2.8 1.4-1.4-1.7-2.3 .9-2.7-3.4-3.7-.8-4.2 3.9-1.5 .7 2.5 2 1.6 4.5-3.4 1.4 .8 2.1-2.7-3.3-3.7 1.4-3.6-4.2-.5-2.1-1.4-.2-3.3 1.3-.1-1.4-4.4 .6-.9 5.4-.1 1.7-2.6-.3-3.1 2.2 .2-.1-1.5 1.9-1.9 2.1-.2 3.1-11.1-.4-1.9-2-1-1.3-2.3-3 .6-4.7-2.5-2.2 2-5.3-.3-6.5 4.3-6.7 .8-.5-2.5-1.4-.9-5.8-2.1-1.8-4.7-7.7-3.7-2.7-4-3.3-.1-.8-2.7-2.8-1.2-2.6 1.1-.8-1.5-3.1-.3-1.6-2 4.1-1.7 1.8 1 3.2-2.2-2.9-2.9 .9-2.3-1.7-4.4 .6-5.4-5.3-3-2.3-.1-1.1 1.9-2.5-1.1-1.1-3.8 1.7-1.4-2.2-3.7 .5-2.9 2.3-.3 1-1.6-.8-3.2 2.1-3.2 3.5-.3 4.2-3.2 1.7 .2-.1-2.6 3.8 1.1 4-2.5 1.1 4.8 6.2-1.9 .8 1.3 3.3-3.5 2.7-5.5 13-.2 3-3.1 .1-1.5 3.2-2.1 11.6-4.8 1-1.7 4.1-.4 0-4.1 359 0 0 253.2-1.6 .6 1.3 .7-1.3 1 .2-.8-3.1-1.9-5.2 1.9-1.3-1.5-3.6-.6-.2-1.7-3.7-.4-.7 .8-.7-3.7-2.2-2.7 2.3-5.7-4-1.1-2.7 1.6-1.9-1.4-3.2 1.7-4.2-1.5-3.9-3.7-.9 1.8-3.9 2-.7 1.3 .7 2.2-1.3 1.7-1.8 .1-2.3 2.6-1.6-1.7-1.8 .8-1 4.3-4.6-3.4-1.2 3.3-2.9-2.5-2.8 5.7-7.7-3.6-2.4 5.5-2.9 0-1.4 1.2-2.5-1.1-1.7 3.6 4.9 8.2-.7 .9 .2 3.5 1.6 1.1-.7 1.4-3.2-1-3.4 1.3-3.2-7.8-5.3 5.1-3.6-.4-2.2 1.7-1.1-1.5 .5-1.5-2.6-.6-.7-4.6-10.3-.1 2-5.1-1.1-3.4 1-2.8 1.6-.2-.8-1.8-2.2-.7-1.3 1.2-4.7-1.1-.1-3.2-1.6-1.6 .8-1.2-1-2-1.7-.3-.4-2.3 2.2-2.9-3.4 1.4-6 .5-5.6 4.3-1.5-1.1 2.2-3.2-1.5-3.9-1.7-.2-.2-4 2.7-1.9-1.3-2.9 1-2.6 1.4 .3 1.5-1.7 .6-4.4 2.2 .5 1.8-4.1 2.2-.7-2.2-3.3 1.8-1.2-.9-1 .2-7.8-2.7-11.1-3.2-.8-.1 1.9-1 .4-3.2-5.8-.2-2.4-3.1-2.6-1.6 .3-1.5-2.1-1.7 0-.5 3.3zm-83.3 10.8l 2.3-.4 4.9 1.4 2.7-2.1 4.5 1.8-.8 1.3 1 .9-.2 3.3 1.7 1.1 3.7-.1 1 2-1 2.8 1.4 2.9-2.2 .3-.1 1.1-.8-.7-3.7 1.2-1.3-.9-1.4 1.5-7.2 .7-4.7-1.5-2.6 2.3-3.8 1-6.1-1.8-3 .7-2.5-2.1-.7 .6-1.4-3.7 2.9-1.9-.5-2.7 6.6-9 4.1-2.8 3.8-.9 .9 1.3 3.7 .1zm-426.4 18.8l .8 1-1.4 .6zm-.5 -10.7l 2.1-2.5-.1 .8 2.4 .3-1.2-.3 1.1-2.2 1.6 .7-1.4 1 1 .7-.4 1.2-1.7-.7-.1 .9 1.6 .4-1.2 .7 .6 1.4-2.9 4.1-1.5-.9 1.3-4.7zm1.1 15.9l 1.7 7.2 5.4 8.8 13.8 7 3.7 .3 1.7 1.6 7.6 15.2 3.9 1.8-.8 3.3-7.4 10.3-7 4.4-5.5 8.5-1.1 .7-3-1.1 1.2-2.5-.7-.5-5.2 4.3-3.2 7.2 .6 10.3-1.8 .8-6.4-.6 0-85.4zm22.4 66.2l .4 1.7-4.5 4.2 .4-2.8 3.7-4.1zm176.2 -257.8l-3.6 .2-.9-2-1.6-.5 .1-1.5 4.6-3.3-1.3-.6 .8-.4-3-3.5-1.5 2.2-6.3 2.8-3.6-2.3-.8 2.5-1.2 .3 .3 5.2-7.6-.2 3.7 .6 .5 1-2.2-.2 .8 2.8-1.2-1.5 .2 1.4-.6 .8-1.2-.5-1.7 4.1-8.5-1.9-2.6 .9-2 4.3 3.2 1.5 .1 2 4.4 .6 .6 1.9-1.3 .7-.5 3.5 2.7 5.3-6.9 8.5-1.1 4.6-2.9-1.6-2.9 1.1-2.4-3.1-5.7-.5 2.5-8.4-7.6-4.7-3.1 .1-12.5-12-2.1 0-14.2-15-1.2-1.9 .1-5.9-1.6-1.2-1-3.2-.6-5.9-3-2.7-3.2 1.3-3.1-1.3 59.4 0 .8 8.8 12.8 .7 1.8 2.6-1.9 2.9 4.6 3.6 1.7-.2 0-4.3 5.4-3.6 .4-2.3 3.9-1 2.6-2.5 3.1-.4 5-4.3 7.7 0-2.4 .7-.5 1.5-1.8 .3-5.6 4.7 2.9 1.8 2.4-.7 .7 3.3 4.2 2.1 .4-1.1 .6 1.1 1.5-.1 .3-3 1.8 .4 1.1-3 1.7 5 3.1 .3-.2 2.6 1.9-.9 3.3 3 5.1 1.1-4 1.8-1.9 2.1-2.8-1.5 .2 3-2.3-1.1-2.4 1.8 .5 1.1-1.9-.2-1.5 1.3-.7-1.6-1.3 .7-2.7-1.9zm2.1 2.8l .8 0-.6 2.2-2.2-.1 0-3.6zm97.8 -28.4l-.3 1.9-1.7-1.9-102 0-5 4.3-3.1 .4-2.6 2.5-4 1-.3 2.3-5.4 3.6 0 4.3-1.7 .2-4.6-3.6 1.9-2.9-1.8-2.6-12.8-.7-.9-8.3zm-99.9 25.6l-3.3 1.6-2.3 2.6 .7-1.7-5.3-2.9-5.4 .7-.5 2.8-1 .3-.9-1.4-1 2.2 .2 4.4 9 .2 .8-.9 .2 1.4 2.8-.9 1.5 .6 1.4 2.7 2.3 0 1.4-1.6 4.1-1.1 .4 2.2 2.4 .3-.1 2.4 3.4-1.1 1.8 2.6 1.9-2.1 8.5 .4 4.8-1.2-.2 3.5 2.2 3.3-1.7 1.4 1.3 4 2.3 .9 1.1-1.9 2.3 .1 5.4 3.1-.7 5.3 1.7 4.4-1 1.8 3 3.4-1.1 1.2-2.1 1-2.5-2.3-3.8-.6-6.9 2.6-1.3-.7 1.9-2.2-5-.8-5.9 3.1-1.7 2.6-4.5 .6-5 3.4-2.1 0-2.1-5.4 2.8-11.4-3.7-.7 1.5-4.4-4.3-3.4-3.2 .7-2.5 3.8-3.5 2.2 .9 3.4-1.6 2.2-2.6-1.3-4.3 .1-1.8 1.7 .3 3.1-1.5 1.5-4.5-3.4 .2 .8-.8-.8-.3 1.1-1.6-.5-4.6 2-.2 1.3-3.1 .8-2.4-2.7 .9-4.9 4.3-5.8 1.4-.5 1.6-3.5-2.7-4.8 .5-3.5 1.3-.7-.6-1.9-4.4-.6-.1-2-3.2-1.5 1.2-3.5 3.4-1.7 8.5 1.9 1.7-4.1 1.2 .5 .6-.8-.2-1.4 1.2 1.5-.8-2.8 2.2 .2-.5-1-3.7-.6 7.6 .2-.3-5.2 1.2-.3 .8-2.5 3.6 2.3 6.3-2.8 1.1-2.1 3.9 4.4-4.6 3.3-.1 1.5 1.6 .5 .9 2zm-5.4 4.5l 2.2 1-1.4 .7zm464.3 301l-3.8-2-.4-1.6-1.1 1.8-1-.1-2.1-2.8-.9-4.6-1.5 .2-2.3-3.8-1.2 .6-6.8-4.8-4.4-6.5-1.2 .6-2.9-1.7-1.5-1.9 .9-2.5-1-1-5.3-.5-12.1-5.2 2.7-3.1-1.6-2.6 2.9-.9 5.1 .6 2-3-.5-1.6 1.9-1.7-.9-2.4-3.3 0 0-1.8-4.2-.7 2.7-3.5-7.3-3.3-3.6 2.3-1 2.9-3.3-1.7-4.1 .1-5-4.9 1.5-4.9-.7-2.2-1.2 .7-.7-1.8-.4 2.3-1.2 .5-1.3-3.3-7-6 1.2-.4 2.4-5.5 7.5 3.6 3.1-5.7 2.8 2.5 1.2-3.3 4.6 3.4 1-4.3 1.8-.8 1.6 1.7 2.3-2.6 1.8-.1 1.3-1.7-.7-2.2 .7-1.3 3.9-2 1.1-1.9 3.7 3.8 4.2 1.5 3.2-1.7 1.9 1.4 2.7-1.6 4 1.1-2.3 5.7 2.2 2.7 .7 3.7 .7-.8 3.7 .4 .2 1.7 3.6 .6 1.3 1.5 5.2-1.9 3.1 1.9-.7 .8-.4-1.2-1.8 .5 .4 .8-2 2.8-2.3 0 .3 4.3-2 1.7-1.7 0 .8-1.3-1.5 .4-.1 1.2-2-.2 1.4 .9-.9 .6-1.3-1.8-1.9 .4 1.6 .9-.5 .9 1.8 2.7-2.7 .7 .6 .9-1.2 1 .8-.3-.5 1.7 .9-.3 .4 2.4-1.3-.2 1.1 .9-2.3 .7-2.1 3.6-.8 .6-.2-1-1.6 1.9-1.4 4.9 1 4.6-1.9 4.4 2.5 4.4 .2-1.3 5.1 6.2 2.4 .4 1.3 1.8 .9-1.1 1.6 2.2-1 1.2 1.2 2.3-2.9-.4 3 .8 4.1 4.2 5 2.7 1.6 2.2-.7 .8 1.1-.5 0 98.2-2.3-1.5 2.3 2.1 0 5.8-5.9-4 5.8 5.7 .1 2.6-8.3 4.7-5.2 7.9-4.7 1.4 2.7-2.3-1.5 .4 .8-1.6-2 .2-.2-13.1 .3-1.7 2.1-1.5 .9 1-.3-1.4-4.9-3.1-2 1.5-1.6-3.7-1 .1 1.4-1.7 3.9-.7 2.6-3-1-2.3 .7-1 3.4 1 1.1-2 4.5-1.5 2 2.4 .6-1.1 3.4 1.3-.6-4.1-4.6-2.6-.3-3.5-.9-.8 1.8-.9 .8-2 5.8 .4-1.1-4 1.4-.2zm-29.8 89.6l .1 5.2-3.2-4.7 2-1.5zm18.7 -154.1l-.1 1.5-2-1.6zm-3.2 -.5l .7 1.2-1.5-.7 0-1.1zm8.4 -3.7l-.1 1.4-1.3 .7zm.1 -2.8l-2.2 2.7 .4-3.3zm5.8 133.3l-1.4 .2 1 4.2-5.7-.6-.8 2-1.8 .9 .9 .8 .3 3.5 4.6 2.6 .6 4.1-3.4-1.3-.6 1.1-2.4-2.4-4.1 1.5-1.1 2-3.4-1-.7 1 .7 2.6-2.8 3-3.4 .4-.9 1.7-3.4-1.7-4.1 .4-1.2-1.4-.4 2.3-2.4 1.1-2-1.5 .7-1.7 1.6-.4-.7-4.5-2.4-1.1-1 4.2-1.7-.5-1.2 1.2-1.3-.8-.9-4 1.2-1.3-1.4-1.9 1.5 .1-2.1-2.3-1.1 .9 1.1-1.2-1 0 .2-.9 1.2-.6-1.3 .4-1.4-1.4 1.2 3.5-4.2-7.5 .4-4.3-4.2-2.9-.3-4.5-2.6-3.6-.6-3.7 3.7-1.5-.9-.8 1.9-1.6 2.5-6.6 8.8-4.9 3.5 .9 3.7-1.5 4.9-.2 3.1-1.6 2.6 .4 1.3 2.2 1.5-2.2 2.5 3 2.4-1.2 3 .6 2.3 2 2.3-.3 .8-2.1-2.9-4 2.6-.5 .5-1.9 2.5-.1 1-2 4.6 3.3zm-40.9 24.3l-.1 .9-1.2-1.1zm-4.4 -8.3l-.2 1.5-.6-2zm-611.9 -201.1l .9 1.7-1.2 7.7-2.5 1.6 0-14.9 1.4-2.6 1.1 0-1.2 5.6zm580.1 47.5l 7 6 1.3 3.3 1.2-.5 .4-2.3 .7 1.8 1.2-.7 .7 2.2-1.5 4.9 5 4.9 4.1-.1 3.3 1.7 1-2.9 3.6-2.3 7.3 3.3-2.7 3.5 4.2 .7 0 1.8 3.3 0 .9 2.4-1.9 1.7 .5 1.6-2 3-5.1-.6-2.9 .9 1.6 2.6-2.7 3.1 12.1 5.2 5.3 .5 1 1-.9 2.5 1.5 1.9 2.9 1.7 1.2-.6 4.4 6.5 6.8 4.8 1.2-.6 2.3 3.8 1.5-.2 .9 4.6 2.1 2.8 1 .1 1.1-1.8 1.9 2.9 2.2 .4 .1 28.2-4.6-3.3-1 2-2.5 .1-.5 1.9-2.6 .5 2.9 4-.8 2.1-2.3 .3-2.3-2-3-.6-2.4 1.2-2.2-1.9-.3-1.1 2.9-1.6 1-2.2-.7-3.1 1-3.1-2.2-1.7 1.3-2.2-1.3-.9 1.5-1.5 0-3.6-3.2-1.1-.9-1.6 .6-1.4-5-.7-.8-2.1-3.8-2.8-1.2-6.9 .2-5.4-8-5.7-4.5-5.8-1.5 .8-7.6-.8-.8 1.1 .9 .8-1.6 .8-1.1 4-2.4 .6-1.9 2.6-1.2-.2-.2-1.6-7.2-2.6-1.9 2.8-1.6-.3-.5 2.4-4.1 3.2-2.9 4.3-3.4-1.1 1-4.6 1.8-2.7-.6-3.8-1.8-1.2 2.3-3.6-.6-3.1 1.1-2.2-2.7-4.7 .8-2.6-5-.2-1.4 2.1-3.6-.1-1.7-2.9 1.4-6.3-3-2.7-2.2 2.4-.9-1.6 1.5-5.9 4.7-2.3-1.8-.2 1.9-6.1 1.5-.3 3.5-3.9 2 5 3.2-1.4 3.3 .8 .6-1.2-1.6-1.3 .5-4.2-4.9-8.2 2-3.8 1.8 1.3 1.8-1.2zm-282.2 -253.4l .3 2.2-4.1 .4-1 1.7-4.9 1.3-9.9 5.6-.1 1.5-3 3.1-13 .2-2.7 5.5-3.3 3.5-.8-1.3-6.2 1.9-1.1-4.8-4 2.5-3.8-1.1 .1 2.6-1.7-.2-4.2 3.2-4 .6-1.7 3.1 .9 3-1.2 1.7-3.8-.2-3.4 1.4-7.1-.7-2.2 .5-1.1 1.9-1.8-2.6-3.4 1.1 .1-2.4-2.4-.3-.4-2.2-4.1 1.1-1.4 1.6-2.3 0-1.4-2.7-1.5-.6-2.8 .9-.2-1.4-2.5 1-7.5-.7 0-4 1-2.2 .9 1.4 1-.3 .5-2.8 5.4-.7 5.3 2.9-.7 1.7 2.3-2.6 6.6-2.6 2.7 1.9 1.3-.7 .5 1.7 1.7-1.4 1.9 .2-.5-1.1 1.6-1.4 3.4 .4-.5-2.7 2.8 1.5 1.9-2.1 4-1.8-5.1-1.1-3.3-3-1.9 .9 .2-2.6-3.1-.3-1.7-5-1.1 3-1.8-.4-.3 3-1.5 .1-.6-1.1-.4 1.1-4.2-2.1-.7-3.3-2.4 .7-2.9-1.8 5.6-4.7 1.8-.3 .5-1.5 2.4-.7 94.3 0zm-300.7 42.7l 10.3 .3-4.5 .1 4.1 1.7 .8-7.4 3.1 .9 5.1-.5 1.8-.9 1.5-3.1 7.1-3.1 8.5 1.8 2.9-2.1 6.3 2.2 1.7-1 .9 4.6 8.1 4.1 .3 1.6 1.5 .9 4.9 0 5.1 3.2 .7 4.8 5.6 3.5 2.5 5.9 9.1 1.4-.6 7.2-1.4 2 1 1.3-.3 4.8-2.7 3.5-1.6 6.4-1.8 2.2-3.1 1.3 1.7 3.1-2.8-.3-2.1 2.1-1.1 7 4.4 2.4-5.2 5.7 1.2 11.8-1.8 10.5 9.8 3.1 .9 5.3-.6 2.3-13.5 12.2 4.8 7.6 1.7 7.4 3.3 5.1 5.7 2.7 1.9 2.8 2.3 0-.8 10.6-1.3 3.1 1.8 1 3.5-.2 1.5 2.2-1.1 .6 0 2.7-1.9 3.3-4.8-.8-4.2 .6-1.7 .6-.6 2-1.7-.4-3.9 1.6-1.7 5.5-1.3 .6-1.4 6.7-3 2.8-9.3-4.3-.6-2.6-2.1 .7 .7 1.4-2.2-1.6-.9 .7-3.8-.7-5.3-2.6-5.1 .1-2.5-2.8-4.8-1.4-3.2 .5-2.2-2.5-2.5 .4 .1-1.5-5.2-1.4-1.2-4.6 .7-1.1-1-3.7 .1-8.5-1.2-.3-.4-1.9-6.1-2-6.9 1.7zm5.5 143.8l .7 .8-2.9 2-1.8 .9-1.5-.5 0-3.4 1.4 .9zm607.2 216.7l-5-7.5-.1 2.5-4-1.4-.6-1.4 1.1-1.2-.8 .8 0-1.6-1.3 .1 .5 1.5-2.6-3.1-.7 .1 .8 1.3-4.3-2.8-4.5 2.2-4.5-.5-1.4 1.3-1.7-.5 .7-12.2-4.3 .4-1.2-1.3-.4 1.5-3.8 .5-3.9 3.4 2.2 3.3-1.4 5.8 1.5 6.5-5 12.9-.2 6.6-1 .1-2.3 5 .8 2.3-1.8 .4 1.5 1.5-1.2 2 .2 4.5 2.9 5.2-1.1 .9 .3 1.5 2.7 .2 1.1-1.4 4.4-.7 2.3 9.5 2.6 2.7-.3-1.7 .7 .1 1.5 2.4 3.2 11.5 2.1 3.7-2.1-.8-.8-4.1-1.6 .7 0-3.6-2 1.2 .8 2.8 3.8 4.5 1.7 0 .3-1.1 2.7 3 2.7 1.1 5.5-.6-.9-1 3.9 1.2 3.2 4.3 4.4 2.9 0 2.3-3.2 5.4-1.9-.1-1.7-1.8-4.1 2.2-1.8 2.4-2.1-1.9 1.4-2.3-.3-4.3-3.4 .6-1.6-3.4-1.4 .8-3.4-.7-1.9-2.2-1.3 .2-.3 3.6-6.5-5.4 .6-3.5-2.7-.7 .5-2.6-.7 1.1-.7-1.1-.4 1.6-1.3-.5-1.5-4-2.3-1.8-.5 1.1-.8-.3 .3-2.9-2.3-1.5-2 .6-1.2-3.8-1 .4 .3-1.4-3 1.2 .1 2.4-2.1-.9-1.3-6.9 2-4.6-.8 .2 .7-.7-1-1.8 1.5-5 1-.3-1-.5 2.8-9.1 0-6.2 5.7-7 2.6-7.5 2.2-3.1-1.8-2.8 .2-1.6-1.2 .3-1.2-6.2-2.6-1.7-2.2-4.3-.1-1.8 1.1-1-2.2-8.8-2.3-2.8-5.6-3.5-4.6-5.5-1.5-4.1 1.3-2.7 1.5 .3 .1-1.5 2-.2-1.1-9.7 3.3-1.3 .9-4-1-1.2-2 2.9-3.4-5.8 .5-2.4-11.1-10-1.3-1.9 .8-2-2-4.6-1.9 .5-2.2-3.5 2.2 .6 3-1.6-1.8-4.7 1.8-2.9-1.1-3.9 .8-2.5 2-1.3-.1-2.3 3 1.6 3.8-.7 3.4-2.3 1.2 .7 1.2-1.2 .5-4.1 2.9 .2 2.6-1.7-1.5-3 3.1 .6 3.4-2.5 3.1 2.5 2.2-2.4 3.1 2.9-1.5 6.1 1.7 2.9 3.6 .1 1.4-2.1 5 .2-.8 2.6 2.7 4.7-1.1 2.2 .6 3.1-2.3 3.6 1.8 1.2 .6 3.8-1.8 2.7-.7 4.7 3.1 1 2.9-4.3 4.1-3.2 .5-2.4 1.6 .3 1.9-2.8 7.2 2.6 .2 1.6 1.2 .2 1.9-2.6 2.4-.6 1.1-4 1.6-.8-.8-1.2 1.8-1.1 6.3 1.2 1.7-.8 7.2 8.2 4.9 2.7 1.3 12.7 3.9 3 .8 2.1 5 .7-.6 1.4 .9 1.6 3.2 1.1 0 3.6-1.5 1.5 1.3 .9-1.3 2.2 2.2 1.7-1 3.1 .7 3.1-1 2.2-4.4 3.8-1.3-2.2-2.8-.4-2.9 1.6-4.9 .2-3.7 1.5-3.5-.9-6.3 2.8-2.7 2.3-2.3 6.4-1.9 1.6 .9 .8-3.5 1.1 .4 4.1 2.6 3.6 .3 4.5 4.2 2.9-.6 3.7zm-38.1 77.9l-1-.8 .6-2.1zm-18.6 -17.4l-1.6 2-.5-5.8 2.2 1.3zm20.9 -26.3l 0 1.8-1.5 .8-.5-2zm-.7 -2.8l .9 1.7-1.5-.6zm31.7 -31.6l .6 2-.9-.5zm-2.7 -4.4l .6 1-2 .2-.8-2.4zm-143.1 -124.1l 1.1-2.6 2.8 2.5 1.1-.5 .4-3.1 1.6 .1 .3-1.1-1.9-7.1 1.1-1.6-.5-2.4 2.3-.2 .5-4.2-.1-4.7-1.9-5.5 1.8 1.5 3.2-.9 5.5 1.5 1.4-6.9 4.2-10.3-.5-1.5-1.8-.7 .4-2.8 4.5-5.3-.4-2.6 1.7-2-1.8-3.2 .6-4.8 3.3-1.5 8-8.9 6.7-2.3 2.3 2.4 3.3 .8-4.1-6.8 3.8-4.7 1.4-.1-.8-4.5 1.4-1.4 .7-3.5 7.7 4.6 .2 2.4 3.2 5.8 1-.4 .1-1.9 3.5 1.1 2.8 13.2-.6 5.4 .9 1-1.8 1.2 2.3 3.1-.9 1.1-1.4-.2-1.6 3.9-2.4-.3-.6 4.4-1.5 1.7-1.4-.3-1 2.6 1.3 2.9-2.7 1.9 .2 4 1.7 .2 1.5 3.9-2.2 3.2 1.5 1.1 5.6-4.3 6-.5 3.4-1.4-2.2 2.9 .4 2.3 1.7 .3 1 2-.8 1.2 1.6 1.6 .1 3.2 4.7 1.1 1.3-1.2 2.2 .7 .8 1.8-1.6 .2-1 2.8 1.1 3.4-2 5.1 10.3 .1 .7 4.6 2.6 .6-.4 1.8 1.4 1.3 1.8-1.8 3.6 .4 5.3-5.1 1.5 2-1.8 3.2-3.3 1.9-1.9 6.1 1.8 .2-3.6 1.2-1.7 2.1-.8 5.5-2.3-1.5-3.4 2.5-3.1-.6 1.5 3-2.6 1.7-2.9-.2-.5 4.1-1.2 1.2-1.2-.7-3.4 2.3-3.8 .7-3-1.6 .1 2.3-2 1.3-.8 2.5 1.1 3.9-1.8 2.9 1.8 4.7-3 1.6-2.2-.6 2.2 3.5 1.9-.5 2 4.6-.8 2 1.3 1.9 11.1 10-.5 2.4 3.4 5.8 2-2.9 1 1.2-.9 4-3.3 1.3 1.1 9.7-2 .2-.1 1.5-1.5-.3-1.3 2.7 1.5 4.1 4.6 5.5 5.6 3.5 2.3 2.8 2.2 8.8-1.1 1 .1 1.8 2.2 4.3 2.6 1.7 1.2 6.2 1.2-.3-.2 1.6 1.8 2.8-2.2 3.1-2.6 7.5-5.5 6.6 .1 4.8-2.4 5.4-2-10 1 .2 1.2-2.4-.7-.4 1.7-.8-.9-2.8 1.2-2.1-1-1.5 1-1.1-.8-2.6 2.1-1-1.6-.6 .3-1.4-1.7 2.5-1.1-1.5 1.3-1.2-2.1 .2 2.2-1.9-1.4-1.8 .9-1.6-2.3 .2 2.2-1.7-1.5-1 1.3-1.3-1.2-.5 .7-2.5-1.1-.5-1-5.8-5.2-6.9-1.1-4.8 0 7.5-1.7-6.5 .4-2.3-3.6-6.5 .7-1 1.2 .9-1.2-2-1.3 1.2-.9-2.1-2.2-13.4-2.4-2.9 .3-5.9 1.3-1.3-4.8 1.6-3.1-5.8-.5-2.3 1.3-.4-1.7 .5-3.8-4.9-.7 1 1.3 .9-.7 1.6 1.1 2.5-2.5 6.7-3.1 1.7-2.4-1.4-.7-2.2 .7-.9-1.5 .8 2.5 4.8-2.6 1.6-1.6-.8 1 1-3.4 2.7-1.1-1-.5 4-3 3.5-1.7-.1 .5-5.8-1.6 5.3-1.2-.4-.6-2.8 1.6-1.5-1.2-.3-1 4.9-2.5 .5 .6-.9-.9-1.3 1.1-1.4-.9-1.1 1.5-1.9-1.7 1.4 .3 1.7-1.7 2.7-1.7-.7 2.3-3.6-2.8 3.4 1.3-2.7 .3-5.7-.8-.1-.3 3.9-.1-1.2-1.4 .9-1 3.2-2.4 1.6-.2-7.8 .9-.4 .2-5 1-.7-.4-3.3 1.1-.2 0-1.8 .6 .3-.8-3.7 .8 .1-2.8-6 .5-1.2-1.1-2.3-1.3-.1 1.2-.9-4.1-5.5 1.7-.3-1.8-1.6-1.5 .2-.3-7.4-.2 2.6-.7 .9-.9-.6 1.3 3.1-.6 1.6-3.5-2-2.9-4.1 .8-1.5 3.9 2.4 1.8-2.3-.1-1.1-3.5-2 .8-1.7-.5 1-.2-1.2-1.9 .8 1.5-3.1-2 .9-.9-1.6-1.3 .6-.6-1.7-.2 .9-.4-1-.8 .8-1.9-.5 1.6 3.4-1.8-1.9 1 2.5-3-4.3 1.9-1.3-1.6 .9 .6-5.7-2.2 6.3-1.3-1.4 2.1-1.4-1.7-2.3-.7 .6-2.1-3.3 1.8 6.1-5.1-5.8-3.3-8.2 1.7-2.4 2.7 1.2 .8 1.5 .7-.5zm90 159.4l-2 3.1-.2-1.6zm-1.5 -.9l-.2-1 .9 .3-.6 1.8zm.3 -10.1l-.1 2-.9-2.5-1.7 .1 1.2-1.5zm-1 -13.5l .4 4-1.3 1zm3.5 -.5l .3 3.8-1.4-.3-1.1-3zm.7 -2.4l .8 .4-2.4 .9-.8-3.1zm-7.7 -4.7l-.8 1.4-.8-.5 .1-.9 1.2 .1 .3-1zm5.1 -3.7l 0 1.7-1.9 2-.2-5 1.6 2.1zm-2.9 -6.8l .3 2.4-1.1-3.4 .2-.8zm-49.9 -34.9l-.2 2-1-.1zm-2.5 -3.8l-.3 2.1-2.8 3.6-.3-2.2zm38.6 -6.9l-.3 3-1.6-3.3 .8-1 1.2 .3zm-53.8 -28.1l 0 1.6-1.1 .2-2.4-2.5 1.8-.7 1.6 .4zm2.3 -8.9l-2.1 2.2-2.3-2.9 1-1zm-21.2 -34.2l 1.5 9.7-.7 .5-.8-1.5-2.7-1.2-1.7 2.4 2.5 7.7-5.6-9.4 .7-3.8-.5 .8-.1-2-1.1 .2 .5-1.4-2.1-4 .9-3.5-1.3 2.7-1.8-4-3-3 .2-2-1.9 3.1-1.8-.3 1.1 1.1-.6 1.4-1.5 .1-1.1-1.8 .4 1.3-1.2 .1-4.6-6.4-.7-5.4 1.3-1.3-1.3 .8 0-1.7-1.8 .5 1.4 .5-.2 2.2-3.9-.7 4.8 2.8-.3 2.1-1.6 .5 1.4 2.2-2 2 1.6 .6-.5 3.1 1-1.3 1.2 1.5-.4 3.8-1.8 1.7-.4-2.8-1.1 6.2-2.3 .5 .3-1.4-1.2 1 2.4-4.5-2.4 2.8 .1-2.4-1.4 2.3-1-3.8 1.5-3.1-1.7 1.1 .3 4.6-1 .3 1.3 2.6-2.2 .9-.9-1.3 .9 1.9-1.4 1.3-.9-1.5 .8-7.4-.9 5-1-4.3 .3 7.2-1.2 .6-.4-3.2-.5 4.2-1.1 .4-4.4-12.3 0-4.2-1.5-1.7 1.3-3.3-3.4-.5 .8-3.4-3.1-1.9 .3-3 1.7-1.1-.1-5.1-3.3-.2-4.8-2.3-1.3-2 1-3.8 2.6 .4 1.3-4.5 6.1-.1 .6-1.7-1.8-.5-1.1-2.4-3 .3-3.7-3.9-2.2-.4 .7-4.4 4-3.2-.5-1.4-1.9-.1 .8-2.3 3.5 2.7 .3 2.2 4.4 .1-1.7-2 .6-.8 1.3 .7 1.2 3.2 2.8 1.9 2.7 .4 1.1-3.8 2.4 3.2 .6 9.8 7 1.4 10.9-1.7 5.2 .7 4.9-1.2 6 3-1.2 1.4-2.1-.6-.8 7-2.5 1.1-.1 2.6-1.9-.9-.3 1.3-1-.9-.5 1.7-2.8 .2-2.4 5.5 3 8.5 .7 .5 .1-2.8 2.8 4.2 2.5-2.2-.8-2.6 2.2-3.3-.5-3.2 1.3 1.1 1.6-1.4 .6 1.1 .8-.9zm-8 3.7l .7 3.3-1.2 .7-.6-3.4 .5 .5zm-.8 -1.4l-.5 2-.2-2.3zm-18.9 -1l .7 .9-.8 1.1zm1.4 -.3l-.7-.3 1.5-1.2zm7.5 -4.8l .6 1.8-2 2 .4-4.2zm3.8 -3.5l 1.3 2.5-1.4-.7zm-8.6 1.9l .9 .8 0 3.6-2.2 2.8 .1-5.4-1.9-3 .1-2.2 .9-.5zm-2.2 -4.8l-1.5 2.1-.9-.8 .2-1.3zm.2 -1.5l-2.1-.1 .9-.9zm-199.1 -192.3l-.1 .8-1.6-.5-4.2 2.3-4.4-1.3-12.1 .4-4.6 1.3-4.7 2.9 0 1.2-1.9-1-.7 1.8-4.7 3.6 3.1 3.7 1.4 5.2-1.2 1.7 1.1 1.7-2.2 3.2-4.8 3.5-.3 1.6-1.3 .3 1.8 2.6-1.1 4.2-6.4 1.1-7.4-1.6-.4 1.2 1.1 2.5 1.8 .7 1.6 5.7-3.8 2.4-6 .9-.4 2.4-1.3 1.1 .5 1.7-2.6 2.5 .2 7.4-3.5 3.4-2.8 .8-1.3-2.6-2-.8-1.1 .5 1.4 .4-.5 .4-4.1-1.7-2.3 2.4-4.9 1.1 .3 1.7 1.9 .4-.2 .8-5.1 1.3-3.7-.7-.9-1.2-3.1 1.4-2.1 2.8-2.3 .6-3.1 11.9 1.3 1.5-2 1.6-14.4 2.6-6.7-1.2-3.8 .8-1.2 1.2-6-2.3-13.3-.4-18.5-8.9 13.5-12.2 .6-2.3-.9-5.3-9.8-3.1 1.8-10.5-1.2-11.8 5.2-5.7-4.4-2.4 1.1-7 2.1-2.1 2.8 .3-1.7-3.1 3.1-1.3 1.8-2.2 1.5-6.1 2.8-4.8 3.3 3.2 4.5 .5 2.2 2.4 .2 2.2 2-1.7 2.9 .8 4.8-2 .3-2.6 1.7-.8-.9-2.4 3.7 .3 5.5-1.5 1.7 .6 .4-1.5 5-1.7 5.1-11.3 3.4-1.2 5.3 .2 3.1-4.1 5.4 4 8 .1 2.4 3.1 2.9-1.1 2.6 1 .1 1.7 2.5 2.8 7.8-4.2 1.6 .5 .3-1.1 .8 .8-.2-.8 4.4 3.4 1.6-1.3-.4-3.1 1.6-1.8 4.6-.2 2.6 1.3 1.6-2.2-.9-3.4 3.5-2.2 2.5-3.8 3.2-.7 4.3 3.4-1.5 4.4 3.7 .7-2.8 11.4 2.1 5.4 2.1 0 5-3.4 4.5-.6 1.7-2.6 5.9-3.1 5 .8-1.9 2.2 1.3 .7 6.9-2.6 3.8 .6 2.5 2.3-1.8-1-4.1 1.7zm-151.3 5.4l .3-3.8-1-1.3 1.4-2 .6-7.2-9.1-1.4-2.5-5.9-5.6-3.5-.7-4.8-5.1-3.2-4.9 0-1.5-.9-.3-1.6-8.1-4.1-.8-4.6-1.8 1-6.3-2.2-2.9 2.1-8.2-1.9-7.4 3.2-1.5 3.1-1.8 .9-5.1 .5-3.1-.9 3.3-16.5 3.1-5-2.4-2.9 .9-2.2-1 2.1-.2-2.3-.6 .5 .5-2.2-4.3-.8-.4 2.3-.1-3.2 3-3.2-1.1 1.8 3.4 1.6 .3-.8 1.6 .5-1.4-2.7-1.4 .1 .1-1.7 2.8-2.3-1.7-.9-1.5 .6-3.4-2 .2 4.2-1.6-4.3 95.9 .6 2.6 3.7 0 4.3 1 3.2 1.6 1.2-.1 5.9 1.2 1.9 14.2 15 2.1 0 12.5 12 3.1-.1 7.8 5.4-1.7 2.2-.3 4.6-1.1 1.6-3.3-1-4-3.3-3.1 4.1-5.3-.2-3.1 1-5.4 11.5-5 1.7-.4 1.5-1.7-.6-5.5 1.5-3.7-.3 .9 2.4-1.7 .8-.3 2.6-4.8 2-2.9-.8-2 1.7-.2-2.2-2.2-2.4-4.5-.5zm313.4 120.4l .6 1.2-1.8 9.4 2.8 4.8-1.2 5.1-.8 .6-1.4-1.3-3.5 1.4-2.2-.6-1.4 1.2-2.4-.7-1-2.4-3.9 2.6-5.6-2.5-3.4-.5-2.2 1.4-3.1-3.9-5 1.5-.4-1.3-1.8 .2-2.6-2.2-2.4-.3-.4-3.8-4-.8-2.2-1.9-3.4 1.2 .2 1.3-5.8-1.6-1.3 2-1.9-1.6-4.7-.6-1-2.7-3.4 .3-4.7-3.2-2.1 .9-5.8-4.3-1.2 .5-1.6-3.3-7.6-4.3-.8 1.6-2-.9-3.7-3.8 2.8-4.2-.6-3 2.1-2.7-.2-2.1 6.2-6.4 1.5 .3 1.1 2.4 1.5 .1 1.6-2.1 .4-3 1.5 .6 1.2-1.3 5.8 1.2 .8 3.7 4.8 1.8 3.7 3.6 2.8 1.1 1.3-.6 4.4 6 1.5 .3 3.3-1.9 2.1 .3 1.6 4.4 3.1 2.8 4.6 2.5 2.9-1.4 1.3 .5-.4 4.3 6.2 .3 .9-1.2 3.7 6 1.8-.5-.7-2.1 1.1-1.2 .6 2.1 2.9 1.2 1.4-2.8 1.3-.1 6.3 3.6 7.1-.1 1.3-1.5zm-171.6 -124.4l 1.8 2.6-9.1-.3-1.2 3.1-4.9 2.9-1 4.7 3.1 1.1 3.4-.3 .3 2.1 2 1.8 5.2 1.4-.8 4.2 4.5 1.8-1.4 3-3.6 1.5-1.1 2.7-2.1 0-.7 2.5 1.7 6.6-.1 11 8.3 5.4 2.7 .3 1.2-1.2-.1 5.2 4 .2 3.9 3-.9 1.5-5.6 1.6-3.4 2.6-.8 1.6 1.4 3.6-1.5 3.9 1.7 1.3-4.2 2.5-5.9 7.1 1 2.6-7.2 3.3-6 12.1-7.3 3.5-2.8 5.7-3.2 2.9-.6 2.4-13.1 2.8-1.4-.6-1.9-4-2.4-.1-10.9 11.7-.8 5.4 3.7 2.4 4.2 1.1-1.7 7.4 .5 1.6 1.7 2.7 4.9 .6-.3 3.9 4.6 10.4-1.5 1.3 1.5 2.5-4.4 2.2-2.3-.7 .1-2.1-1.9 .2-4.1 1.1-1.8 1.8-3.2-.3-1.9-1.6-7.6-.3-.7-1-.9 1.2-1-1.5-.7 5.1-5-.4-2 1.6-.3-.9-.3 3-1.1-.5 .6-1.3-1-1.8-.2 2.4-1.8-2.2-.4 1.4-1.4-.6-.1 .7-1.1-.2 .4-1.8-.6 1.1-1.6-.7 .9-2.5-2.4-.4-.6-2.8 1.1-.8-1.1-.4-.8-3.2 .9 0-1.3-.4 1.5-1.8-3.5-1.6-4-.3 1.5-4.7-3.9-6.7-2.2 .2-1.5 1.6 3.1-.8 1.9 1.2-.1 1.1-2.9-1.3-7.7 1-3.2-1-3.1 1.1-5.1-1-1.4 2.1-.9-1.5-1.7 .3-4.1-1.9 .9-1.5-1.3-.2-.9 .4 .9 1.1-6.1-1-1.4 .9 .3 1.4-12-2.4-2.5 1.2 .3 1-1.5-.4 .7-1.1-1.9-.7-1.2 .7 .4 .8-4.7 .6 1-2.3-2.4-.5 1.9-7.8 1.3-.6 1.7-5.5 3.9-1.6 1.7 .4 .6-2 1.7-.6 4.2-.6 4.8 .8 1.9-3.3 0-2.7 1.1-.6-1.5-2.2-3.5 .2-1.8-1 1.3-3.1 .8-10.6-2.3 0-1.9-2.8-5.7-2.7-3.3-5.1-1.7-7.4-4.8-7.6 18.5 8.9 13.3 .4 6 2.3 1.2-1.2 3.8-.8 6.7 1.2 14.4-2.6 2-1.6-1.3-1.5 3.1-11.9 2.3-.6 2.1-2.8 3.1-1.4 .9 1.2 3.7 .7 5.1-1.3 .2-.8-1.9-.4-.3-1.7 4.9-1.1 2.3-2.4 4.1 1.7 .5-.4-1.4-.4 1.1-.5 2 .8 1.3 2.6 2.8-.8 3.5-3.4-.2-7.4 2.6-2.5-.5-1.7 1.3-1.1 .4-2.4 6-.9 3.8-2.4-1.6-5.7-1.8-.7-1.1-2.5 .6-1.4 7.2 1.8 6.4-1.1 1.1-4.2-1.8-2.6 1.3-.3 .3-1.6 4.8-3.5 2.2-3.2-1.1-1.7 1.1-1.4-.1-2-2.3-5.5-2-1.4 .7-1.4 4-2.5 .7-1.8 1.9 1 0-1.2 5.2-3.1 4.8-1.2zm98 417.4l-1.3 6.7-6.3 5.7-10.4 3.9-5.4-1.4-1.6-1.5-3.2-9.3-2.4-19.5 1.2-1.8-.7 4.6 1.4 .2-.4-3.2 2.1-7.1-.5-2.7 1.8-1.2 .8-2.3-.7-2.8 2-1.2-2-1.7 3.2 2 4.6 .1-9.1-3.3-.7-1.1 .8-.7 2.1 0 4.5 3.3-4.2-3.1 1.5-.3 8 7.6 .2 1.8 1.7 1.7-1.1-.3 .5 1.4 .9-.6 3.6 4.6 .2 1.4-1.6 .7 3.2 .2 1.2 4.9-.6-.9-.1 .8 2.3 1.9 2.1 3.7-1.6 .1 2.2 1.4 .3 2.3 1.2 .6zm-30.3 -27.3l 1.7 0 1 1.4zm2.5 -7.5l-.2-2 1.3 1.9zm340.4 90.7l-1.6 2-2.8-.4 .9-1.6zm-430.3 -17.8l-.5 1.1-1.1-.4z",q1="M135.3 56.8l 2.8 2.4 2 1.8 .9 .5 1.7 0 1.4-.3 1.4-.8 1.3-.9 1-.4 1.6 .5 .4 .9-.4 1 1 .6 .7-1.1 .5-.9 1-.7 1-1 .7-.9 .9-.6 1.2-.7 1-.4 .9 0 .7-.5 .9-.8 .6-.7 1.3-.2 1.1-.1 1-.8 1-1 .5-1.6 .3-1.5 .7-.5 1.4-.3 1.7-.8 1.2-.8 1.2-.2 .7-1 .3-1.2-.2-.8-2.1-.2-1.4 .1-2.3-.2-1.1-.3 0-1 .2-1-.3-1.4-1.1-2.1-.9-2.2-.1-1.4 .1-1.6 0-1.1-.6-.7-3.1-2.5-1.1-1.2-.3-.8-1.3-1.5 1-.5 1.2 1.2 .9 .2 3-.1 1 .4 .9 1.4 1.7 .4 1.8-.1 1-.1 1.4 .5 1.6-.6 .9 .2 1.7 1.8 1 .7 .8 1 1.2-.1 1-.8 .2-2.9 .4-.8 1-.3 .7-.5 .8-.6 3.5 .4 3.5-1.1 2.9-1 .8-1.3 1.2-.3 1-.9 1.9 .1 1-.4 1.1-1.6 .8-.5 1-.5 1.2-1.3 .3-1-.3-1-.5-.8-.7-.4 1-.2 .8 .2 1.2 .1 1.4-.2 1-.6 1.1 .2 .6 1 1 .6-.1 1-.2 .9-.1 1-.1 .8-.4 .8-.6 .7 .2 .9 1.6 .1 1.4 .3 .9 .6 .5 .7-.4 1.3 .5 .7 .7 1.5 .7 .6-.2 .8-1 1.5-.6 .9-1.4 .9 .2 1.3 .1 1.2-.5 .7-.8 2.1-.2 1-.3 2.4 0 .9 .4 1 .8 2.4 1.4 1 .1 1.6 0 1.7 .1 .9 .8 .4 0 1 1.4 .5 .6 .7 1.1 1.1 .7 .6 .9 1 1.4 .3 1.4 .4 .6 .6 1 .5 1-.5 1.3-.4 1-.1 .1-1.6 1.2-.5 .4-.8 .8-.2 1.2 .3 .9 .3 .8-.2 .3-1.2 1.2-.2 .8-.4 1.2 0 1 0 1-.8 1-1.4 1-.6 1.4-.2 .7-.4 .9 .8 .8 .2 1.4 .4 1.6-.4 .8-.1 1 0 1.5 0 1.7 .4 2.2 .4 1-.4 .1-1-.5-1.3-.6-.6-.6-.9-.6-.6 1-.7 .5-1.4 1.1 0 1.7 .9 .8-.1 3-.3 1-.6 1.1-.5 .8 .1 1.1-.6 .9 1 .8 .6 .9-.2 .7 .6 .5 .8 1.2 .3 1.2 1 1.5 .5 1.4 .2 .9-.1 1.5-.9 .8-.5 .8-.7 .7 .4 1.8 .5 1.4-.2 .8-.5 .8 .3 .4 .7 .8 .2 1 .1 .8 .2 1.1-.3 1.4-1.1 .9-.5 .5-.7 .7-1.1 .3-1.2 1.1-2.3 .6-1.2 .5-.8 0-.8 .9-1.2 1.2-1.4 .5-.9 1.2-2.1 .6-.9 .7-1 .8-1.1 .4-.7 .9-.5 1.4-2 .1-.8 .9-.1 1.5 1 1.1 1.4 1.6 4.5 .2 4.1 .7 2.2 1.8 4.6 .1 .8 .3 1 .5 1.1 .7 1.8-.4 .8 1.1 .3 .4 1.2 .4 .7 .8 1.1 1.7 .3 1.3 .2 1.4 .6 1.1 .7 .8 2.6-.3 1.6 .1 1.1-1.6 1.2-2.7 2.3-.5 .9-1.3 1.2-1.3 2.3-1.9 2.1-.6 .6-1 .1-2.1 2-2 .6-.1 1-1.2 2.3-1 1.2-2.2 2.7-.2 1 0 1.8-1.1 1-1.1 .7-.1 1.5-.9 .8-2.3-.4-3.5 1.6-1.2 .4 3.8 .1 1.3 .9 2.6-.6 3.3-2 1.2-.5 2.5-1.3 1.1-1 1.8-1.1 1.5-1 .6 .7-.9 1.2 .8 1.2 .2 .9 .4 2 1.2 1.6-.1 1.3 1.1 .9 2 1.8 1.5-1 .9-.2 1.9-.7 1 .4 2 .6 1.5-.6 2.9-1.4-.9 2.5-.7 2.4-.5 .9-.5 2.6-.5 .7-.4 .7 1.2-.6 .7-1 .5-1.7 2.2-4.6 2.3-.9 3.1-3.6 1.2 0 .7 .9 .8 .5 .1-1 1.1-.4-1.1-.5-.3-1.2 .8-1-.5-.9 1.6-1.1-.2-.9 .6-.7 .7-.7 .8-.3 .6-.9 1.2 .6 .8-.8 .9-.3 .8 .5 .8 .1 1-.5 1 .9 .3-1.1 1.8 0 .8 .4 .8 .7 1.1 .1 .9-.1 1.4 .4 1.8 1.5 1.3 .9 1 .4 1.1 .1 1.1-.1 .1 .8 .8 .2 1-.2 .8 .9 2 .8 1.5 1 .9-.1 1.1 .3 1.1 2.2 .2 1.7 1-1 .6-1.3 1.1-.4 1.7 1.4 1 .9 1.1 .7-.6 .7 1.4-.6 .6 1.1 .5 1.1 .1 1.1-.5 .7-.9 1.2-1 .4 .6 .6 1.3-1 .7-.4 .8-.2 .5 1.1 .1 1-1.5 .4 0 .8-.7 1-.3 1.1-.3 .9-.9 4.1 1 0 2-2.1 .7-2.2 .8-2.1 .8-.7 1.4 .3-.1 1.1-.9 1.1 0 1.2 1.9-1.8 .9-.6 2.2-.7 2.9 0 .2-1 .7-.4 1.5 .2 3.2 .9 1.1 .7 1.6 .7 .9 .8 3.7 1.5 2.7 .2 1.3-.6 1.6 .8 .9 .7 1.7 .5 1.7 .3 1.4-.5 3.4-.1 4.3-.6 2.5 .2 2.9 .7 2 1.4 1.7 .8 1.1 .8 1.6 .8 3.6 2.2 1.2 1.3 2.2 1.7 2.3 .8 1.1 1.7 1 .9 2.2 3 2.7 2.1 1.7 2.1 3.4 1.5 1.3 2.2 2.3 .4 1 .3 1.2 1 1.7 .6 2.1-.1 2.4 .3 1.9-.4 4.6 1.1 .7 .4 .8 1 1.6 3.5 .8 3.8 .4 3 1.1 2.3 .4 4.3 .5 1.3 0 1.1 .5 3.1-.1 1.2-.5 1.4 0 1.1-.4 1.3 .4 1.3 0 1.1-.6 1.3-1 3.4-2.3 5.5-2.1 3.2-2.8 3.2-1.9 1.6-1.3-.2 .4 1-.4 .7-1.9 2.4-1.9 1.5-1.9 2.8-2.6 1-1.4 .8-1.9 1.5-1.7 2.4-1 .1 0 1.3-1.5 2 0-1.2-1.3 1.3 .2 1.1-.7 1.7-2.5 4.7-3 3.9-.8 1.2-2.4 2.7-1.8 1.2-1-.2-.1-2.1-1.3-1.3-1 1.1-1.1 .4 .6 .6-.6 2-.1 1.2-1.3 1.3-.8 1-.4 1.2-.4 1.2 .9-.1 0 .9-.4 1-.1 2.5 .2 1.2 .5-1-1.4 7 .3 3.1 0 3.4 .3 3.4 .4 3-1 3.7-1.2 3.3-.8 2.8-.6 3-.5 1.4-.3 1.5 .3 3.6-1.3 2.1-1.4 .7-.8 .7-1.8 2.8-1.2 4.1-.2 2.2 .1 4.7-.5 1.9-.6 1.2-.6 .8-1.7 .9-1.6 2.4-.8 2.5-1 .9-.3 1.4-.9 1.5-2.1 2.2-1.4 .6-.7 .6-.5 1.3-1.4 2.2-1.1 2.8 .2 1 .1 3.5-.2 .8-1.3 .9-4.6 1.5-1.3 .6-3 2.8-.1 1.7-.1 1.1-.6 1.1-.8-.1-4.5-.2-2.5 .2-1.3-.1-1.1-.7 .2-1.5-.9-.5-.9 .7 .3 .9-.2 1.2-1.5 .1-1.6 .4-2 .2-1.7 .3-.7-.6 .8-.2 1 .2 1.2-.3-1.8-1.2-1.9 .3-1 .7-2.2-.2-2.7 .5-.4 1.6 1 .7-1 .7-2.9 .4-2.7 2-1.1 .2-1 .9-.4 1.2-2-.5-1.8 0-1.2 .2-6.7 3.2-2.4 1.3-2.7 2.7-4.6 2.9-2.4 1.8-.8 .5-.8 .4 .8 .3-.2 1.1-1 .7-1.8 1.9 .2-1.2-.9 0-1.2-.4-.3 1.4-1.3 .4-.8-.1-.9-.7 .4 1.3 1.8 .3 1 .9-1.5 2.3-1.2 .2 .9 1-.5 2.6-1 .5 .1 1.3 .4 1.8-.2 1-.1 1 .6 1.8 .1 2 .3 1.4-.4 .7 .2 1.2-.7 2 .2 2.8-.2 2.7-.3 1.4-.5 1-1 1.4-.1 1.4-2.1 1.3-2.5 1.8-2.2 2.1-2.4 3-2.9 4.6-2.6 6.6-3.1 5-1.3 1.7-1.6 2-2.2 2.4-2.9 2.3-3.2 2-1.1 1-1.1 1.3-.1-1.5-.1-1.5 1.6 .4 .8-.8 1.1-.2 2.2-2.2 1.7-.9 .9-1.4 .2-.8 0-1.6 1.7-.2 .1-.9 .3-1.1 1.6-1 .8-1.1-.2-2.9 .9 .3 .7-1.5-.9-.8-2.7 1.4-.9-.1-.1-1.1-1.3-.6-.5-.9-.6-.9 0 1.1 .1 1.1 1.1 1.3-.8 1-.4 1.3 0 1.7-.7-.8-.2 1.8-.8 .7 0 1.5-2.4 2-2 1-.6 1.6-.3 1.2-.9 1-.7 2 0 .8 .2 1.3 .4 .8-.6 .6-.8 1.1-.7 1.2-1.5 4.6-1.4 2.7-1 1.4-1.4 1.4-4.1 3.6-.9-.3-.6-.6 0-1.6 0-3.5 .4-1.1 .8-.6 .8-.9 .9-1.1 .8-.9-1-1.2-1.2-.4-1.2-.9-1-1-.5-1.1-.4-1.2-.4-.9-.6-.6-1-.9-1.7-.6-1.2-.5-1.3-1.1-1-1.3-.6-.8-3.4-1.6-1.3-1.2-1.3 0-.7-.5-.6-.9-.5-1-.8-.9-1-.9-.9 .2-1 1-1.1 .9-1.2 .1-.1-.9 .1-1.7-1-1.2-.7-1-2.2-1.8-3-2.7-1.1-.9-1 0-.9 .1-.8 .4-.6 1.3-1.8 .2-1.6-.2-.6-.8 1.9-1.6 .8-1.1 .1-.8 .7-.8 1.3-.8 1.3-1.3 1.6-1.9 .9-1.4 .3-.9 .6-.7 .9-.5 .8-1 .6-1.5 .9-1.3 1.2-.9 .6-.8 .4-.9 .8-.5 .1-.8 .8-.1 1.2 .2-.1-.8-.4-1.1 1.4-.9 1-.3 .6-.6 .7-.9 .9-.6 1.4-.3 .3-.8 1.1-.5 .5-1 .6-1.1 1.1-.1 1-.7 1.3-.2 1.5-.4 1.2-1.4 .8-.2 1.8-1.2 .9-.4 .7-1.5 .4-1.1-.1-.8-.1-1.5 .2-2.3 .1-1 .4-.7-.8-2.2-.7-1.3-.5-2.2-.2-.9-1.2-.9-1-.4-.9-.1-1.2 .4-1.1 .6-.9-.5-.8 0 0-1.5 1.4-2.3 .3-1.1 .2-2.7 1-3.6 .3-2.4-.4-1.1 0-.8 .7-.8-1.2-.8-.7-.8-.9-.5-1-.4-.9 .4-.9 .4-1.1 .7-1.6 .5-1 .2-1-.1-.8-.2-.7-1.3 0-.8-.2-1.1-.6-.6-.3-1.1 .3-1.2-.4-1-.1-1.8-.6-1.3 0-.8-.4-1.5 .3-.8-.2-1.2-1.1-1.2 0-1.1-1-1.1-1.5-.2-1.9 0-.9-.6-.8-.5-.4-.9-1.3 .1-.5 .9-1.2 .5-.8 .4-1.6 .1-.9-.3-1.1-.3-1-.2-.9 .2-1.5-.2-.9-.1-.8-.5-.8-.3-.9 .4-1.4-.3-.3-1.1 .5-1-.2-1.2 .3-1.1-.2-1.1-.2-1.1 .4-.8 .1-1.2 .3-1.1 .3-2.2-.4-.8-.2-.8-.3-.8-.1-.9-.8-1-.1-1.4-.6-.8-.7-1-.4-1.3 .9-.6 1.1-.8 1-.7-1.8-1.5-1-.9 .6-1.3 .9-2.2 .9-2.1 .7-1.6 .9-.4-.1-.9-.1-2.5 .9-2.7 .6-2.1 .7-.5-.9-1.2-.8-1.9-1.3-2.9-.1-1.1-1.2-.4-.9-.2-2.2-1.6-1.5-.8-.8-2.2-.4-1.8-.3-2.2 1.3-2.3-.1-.9 .1-1.3-.8 .3-.8 .2-4.7-.1-5-.1-4 0-3.6-.1-.2-1.4-.2-2.5-.2-1.7-.3-2.8-1.5-1.7-1.6-1.9 1.3-.5 1.3-.1-.4-5.1-.8-2.1-.3-.9-.7-.7-.2-.9 .5-.9 .2-.9-.2-.8-.4-.8-.5-.8-.9-.5-1.4-.8-2-1.1-1.7-.7-3.6 .5-1 .2-2.9-.1-.9-.5-.7-.7-1.6-1.7-.3-.9-1.5-.1-1-.1-1.8-.7-1.7-.7-.8 0-.8-.4-1.3-1.1-.9-1-.3-.9-1.2 0-.7 .5-1-.3-1.3-.7-.8-.6-1.6-.7-1-.1-1.5 .7-1.3-.2-2.1-.1-1.7-.5-.7-1.1-.4-.9-1-.4-.9-.6-1-.9-1.4-.5-.8-.3-.4-1.4-.7-1.1-.8 .3-.2-1.3-1.1-1.4-.5-.8 0-.8-.5-.8-.3-1.1 .2-.8 .4-.9-.1-1.5-.8-1.9-.5-1.3-.1-.9 .5-1.2 .8-1.6 .1-1.1-.3-1.3-.1-1-.1-1.5-.7-.9-1 .3-.6 .7-.9 .2-.7-.4-2.3 .2-3.5 .6-1.5 .5-.8 .3-1 .2-1.6 .9-3.8 3.3-.8 .5-1 .1-1.4 .8-1.6 1.4-.9 1-.5 1-1.2-.2-1.7 .2-.8 .4-.8 .9-1.1 1.6-1.3 1-1.1 .5-1.2 .6-1.1 .2-.6-.8-2.3-.4-2.4-.3-2.4 .1-1.3 .1-1 0-1.7-.1-1.3 0-1 .7-1.6 .8-1.3 .2-1.1-.3-.9-.8-1.1 .7-.1-1.8-.2-2.8-.1-2.4-.1-2-.1-2.3-.1-1.6 .7-1.3-.4-.9 .1-.8 .4-1.2-1 .5-1.2 1.1-1.2 1.1-.9 1.1-.7 .6-.8 .4-1.2 1.3-1 .3-2.8 .4-2.9 .2-2.7 .1-.4-1-.9-1.4-.1-.9-.7-1.4-1.5-.6-1.5-.4-2.2-.3-2.1 .1-2 .2 1.1-1.7 1.2-1.6-.2-1.4-1-1.2-.6-.7-.9-1-1.1-.6-.6-.9-.1-1-.8-.5-1.3-.8-.3-1-.4-1.1-.4-.8-.9-.9-.6-.9 .6-.8-.6-.8-1.4-1-.9-.7 .2-.9-.1-.9 .7-.5 .9-.5 .9-.4-.5-1.4-.6-1 .3-1.2 .8-1.5 1.9-1.9 1.8-1.2 .9-.2 .7-.4 .4-1.4-.5-1.5-.4-1.1-.1-1.4 .4-1.1 .9-1.6 .9-1.7 .1-1.6 .4-2.1 .2-1.1 0-.9 2-.7 1-.7 1.4-1.2 1.2-1.3 .9-.5 1.9-1.3 1-.8 1.4-.8 1.9-.3 1.5-.2 .9-.4 1.2-.2 .9-.5 1 0 1.8-.5 .6-.6 .5-.8 .6-.6 .9-.2 .9 0 1.1 0 1.3-.3 .7 .5 1.1 1.1 1.2-.2 .8 .4 .9-.4 .2-1.1 .3-2.2 .6-3.7 .4-3.3 .6-3.7 .6-3.8 .6-3.9 .5-3.1 .4-2.7 .3-1.7 .4-2.2 .2-1.9 0-1-.4-.9-.5-1.1-.7-.9-.3-.9-.4-.8 .3-.8-.2-1-.6-.7-.9-.3-.9-.7-1-.7-1.3-1.3-.3-2.2 0-1.9 .1-2.8 0-1.4 1.4-.2 1.2-.2 .9-.5 .9-.2 .8-.4 1-.4 .8 .7 1 .1 1 .2 .3-.9 .1-1-.3-1-.7-1.3-1.1-.5-.8 .4-.9-.2-1-.1-1.1 .2-.9-.2-.5-2.5 0-2.5 0-1.8 1.1-.3 1-.1 .7-.4 1.2 .1 .8 .3 .8 .1 2.1-.1 2.3-.1 2.5-.1 2.5-.1 2.2-.1-.2-1.3 .4-1.2 .9 0 .6 1 .5 .7 1 .4 1.3-.5 1.1-1.4 1.1-1.3 1.2-.8 1-.1 .9 .9 1.2 1.9 .9 1.5 .4 1 0 2.3 0 2zm185.8 13.3l 1 .1 1.4-.2 .9-.5 1.1-.1 1.1 .1 3.5 .6 2.2 .2 1.5 .4 .7 .9-.5 1-.4 .9-.4 1.4-.5 1.5-.3 1-.6 1-.8 1.2-.9 .7-.6 .6 .4 1.1-1.4 1.6-1.1 .4-1.5-1.1-.3 1.5-1.5 .4-.7-.4-1.1-.5-.2 1.3-.7 .8-1.7 .5-1.8 0-1-.5-1.1 .4-2.4 0-1.2 .5-1.7-1.1-.7-2-.6-1.5-.4-1.4 .4-1.2 1.4 .2 0-.8-1.2 0-.8-.7-.1-1.1 .1-2.3 .7-1.2 0-1.2 .3-1.1 .5-1 2-1.2 2.3-.4zm51.4 247.2l-.9 .5-1 .2 .5-1 .8 0zm-45.2 33.5l-.7-1.2 1.2-1.3 .1 1.6-.4 .7zm33.6-25.9l-1.5 .4 1.2-2.2 .6 1.1zm15.1-224.8l-1.1 1 .4-1.2-.2-.8 .9-1.3 .2 .9zm57.3 111.6l .7-1.3 .2-1 .7 1.1zm-1.9 4l-.7 .5-.5-.8 1.2-.5zm-59.4-133.1l-.7 .5-.3-1.1 1 .1zm-52.1-17.8l-1.1 2.8-.8 .3-1 .1-1.2-.7-1.8 0-.7-1.1 .8-1 1.6 0 2.7-.8zm-6-17.9l-1.1 .5-1.2-1.5 .2-1 .8-.4 .8 .3 .6 1.7zm-3.9 22.1l-3 2.1-.9-.7-.1-.8 .3-.9 1.7-.6 .8-.1 1 .2zm13-.1l-2.8 .3-1.3-.5 1.3-1.2 1.1-.5 1.1-.2 1.1 .3 .2 1.2zm-10.5-2.8l-.2 1.6-2-.7 .2-1.6 .9-.4 .8-.9 .3-1 0-1.4 .8-.3 .1 2.2 .1 1.3zm2.9-2.7l-1.2 .4-.1-1.7 1.7-.9 .9 .1 0 .8zm-18.1 19.5l-1.2 .2 1.5-2.7 1.3-1.2 .1-2.5 1.4-2.2 1.3-.9 1.8-.2 1 1.3-1.2 3.8-2.1 2-1.8 1.4zm30.5 282.4l-.7 .5 .3-2.5 .3-.9 .9-1 0 1.8-.9 1.5z",ze="M201.3-30l-2 1.2 1.3-1.1zm-2.6 3.7l .6-2 .2 1.7zm-116.5-3.7l 1.5 1.4 .2 2.1 1.2 .9 3.5-.9 2.3-2.5 108.2-1-1 1.3-.5 1.7-.9 2.3-4.7 1.4 1.9 .9 1.4 1 2.9-.9 1.9-.9 4.1 .3 1.5-.9 1.9 .1 1.6 .7 2 2.5-1.5 1.3-.7 1.4-1.6 .7-1.8 1.5-1.8 .5-1 1.7-1.3 1.2 1.1 1.8-.1 1.7 1.8 .4 1.5 .3-.8 2.1-2.1 .9-1.4 1-1.7-.2-1.4 .7-1.5 .3-.4 2 .5 3.2-1.8 1.7-1 1.2 2.4 2.8 2.3 2.5 2.3 2.5 1.2 1.2 0 2-1.2 1.3-1.8 1-1.1 1.6-2.2 .4-1.7 .8-2 1.6-2.9 1-2.8 .8-3.5-.3-1.5 .8-1.7 .8-.6 3.7-2.2 .9-1.8-1.7-1.7-1.8-2.5 .4-2.4-.4-1.8 .1-1.7-.4-.9-1.4-4-.3-1.5-1-1.6 .1 1.3 1.5 1.4 2 3.1 2.5 .6 1.8-.1 1.6 1 3.6 1.1 2.1 .1 2.4 1.1 1.3 2.3 .2 3.5 .1-.1 2-1.9 1.2-2.9 1.6-1.7 .5-.7 1.8-.5 1.6-2 1.8-2 .1-1.9 1.7-1.6 .5-2.2 1.1-1.6 1.5-2 1.7-1.2 2-.6-1.6-1.3-1.4-1.7 .4-1.3 .9-1.4 .8-2.6 .5-1.4-.7-2-1.8-2.8-2.4-.6-2.5-.5-1.5-.8-2.4-.9-1.9-.3-1.5-.6-1.4-.4-1.6-1.5-1.4-1.5-1.2-.9-1.2-1.6-.4 2.7-3.9 1.7-1.5 .1-1.5-1.7-2.4-1.7-1.8-.8-2.4-.7-2.1-.1-1.8-.5-2.2 .5-2.9 .1-2.2-.2-1.5 1.4-1.9 .7-2.8 .6-1.4 1.5-2.1-.5-1.6-2.6-1.1-2.2 .6-2.2 .5-3.6 .6-2.8 0-2.2-.3-1.6 .2-1.9 .9-1.7-.2-1.7-2-1.6-1.8-1.7-2.2-2-2.5-1.8 0-2.2-.6-2-.7-1.6 .1-2.2 .9-2.2 .2-2.5-.3-1.8-.1-2 .4-2.1-.2-1.5-2.3-1.5-1.5-1.5-.6-.4-1.7 .1-1.5 .3-2.3 1-1.3-.3-2.1-1.4-2.2-1.4-1.4-.6-2.4-.7-2.7-1.7-.3-1-1.2-1.5 .7-1.5 .3 .5-1.6 .8-1.4zM281 428l-1.5 2.9-1.9 2.4-2.4 2.9-1.4 1.6-1.8 .6-4.8 2.2-1.8-.4-2.4-.9-2.8-.3-1.7 .4-2.3 1.1-2.4-.5-4.3-1.9-2.9-2.3-3.4 .1-2.5 .3-1.3-1.8-2.3-2-1.9-2-.4-2 .1-2.2 .5-2.7 1.1-1.4 1.1-1.7-.4-2.2-.4-2 .3-2.6-.5-1.5 0-2 .5-1.7 .8-1.6-.1-1.6 .5-2.5 .6-2-.2-1.8 .6-2.4-.3-2.3 1.1-1.2 .6-1.7 2.5 .6 1.6 0 .8-1.5 1.7-.5 2.1 .9 3 2.7 2.2 1.8 1.3 1.6 .3 2.3 1.3 .8 1.6-1.3 1.4-.8 1.8 1.8 .8 1.4 1.8 1.4 1.8 .8 2.9 1 1.1 1.4 1 1.3 1.3 1.1 2.3 .8 1.6 1.2 1 1.5 .9 2.3 2.2 1.9 1.9 1-.5 1.5-1.7 2-1.2 1.7 0 3.5 0 1.6zM272.2 10.4l-1.8 1.8-1.4 1.9-.3 1.8 .4 1.6 0 2.2 .3 1.6 .5 1.7 1.3 2.9 1.5 1.4 .8 1.5 .3 1.9-1.9 2.9 .2 2-.3 1.8-2.2 3.8-1.5 1.3-1.7-.1-1.7-.9-1.2-1.2-1.6 .2-1.9 .4-4 .9-2.5-.8-1.4 1.1-1.2 1 1.2 1.5 1.2 1.2-.2 1.7-3.2 0-1.7-.4-1.5-.5-2-.7-1.2-2-1.2-1.8-.7-1.4-.7-1.5-1.1-1.7-.7-1.9-.6-1.7-.1-2-1.5-.2-1.9 .1-.5-1.6-2-1.7-.8-1.9-1.3-1.5-.3-1.8 1.2-1.9 .5-1.7 .6-1.7-.7-1.6 1.2-1.2 1.6-.8 2.6 0 1.1-1.1 1.1-1.2-1.2-1.3 .7-1.6 1.2-1.7 .4-2 1.5-1.7 5.4 .5 2.5 .6 3.2 .9 1.2-1.8 1.9-.2 3 .3 2.4-.4 3.4 0 5.2 .8 2.3 .6 1.1 1.4-.5 2.4zM103.4 117l-1.7 .7-2-.4-2.3-.7-2 0-1.5 .8-1.1 1.4-1.8 .5-1.9 .5-2.1 .6-1.5 .2-1.9 .3-1.4 .8-2.9 2.1-2.1 1.8-1.4 1.2-2.4 1.1-.8 2.3-.4 2.1-.1 1.6-.9 1.7-.9 1.6-.7 1.9 .8 1.7 .5 1.5-1.1 1.8-2.7 1.4-1.9 1.9-.8 1.5-.1 1.8 .8 1.3-1.3 1.1-1 1.2 .2 1.7 1.4 1.3 1 1.4 .5 1.6 .9 1.3 .7 1.6 1.3 1.3 .9 1.5 1.7 1.5 1.5 1.7 1 1.2-1 3-1.1 1.7 2-.2 2.1-.1 2.2 .3 1.5 .4 1.5 .6 .7 1.4 1 1.6 0 1.7 3.1-.1 2.9-.2 2.8-.4 2.2-1.6 1.5-1 1.6-1.6 1.4-1.3 1.3-.9-.5 2 .1 1.6-.3 2.2 .1 2.3 .1 2 .1 2.4 .2 2.8 .1 1.8 2 .1 1.7 .3 2.3-1 2.3-.7 1.7 .1 2.5 2.2 1 1.7 1.2 1.9 1 1.5 1.4 2.4 1.3 2 1.3 2.1 1.5 2.4-.6 2.1-1.7 1.5-.4 1.6 .3 4.5-.3 2.3 .1 2 .6 2.1 .9 1.3-.7 1.5-.3 1.6-1.4 1.8-.9 1.5-1 1.4 0 1.9 2.1 2.4-.6 1.5-1.5 3 2.5 5.8 1.8 .6 2.1 .9-1.6 1.4 .1 2.3-1.7 1.5-1.7 2.6-1.2 1.2-1.1 1.1 .7 1.4 .7 1.8-1.7 1.7-1.6 .6 .7 2.1-.2 2.2-2.1 2.1-2.2 .6-2.1-.3-3.6-2.2-1.3-1.3-4.2-2.4-.9-2.8-1.5-1.2-2.5-.9-2.1-1.3-1.5-.6-1.7-1.2-1.1-1.1-4.5-1.4-1.7-.9-3.3-1.2-1.4-.8-3.4-.8-4.6-2.8-2.3-.7-2-1.3-5.9-2.7-2-2.4-1.3-.8-1.6-2-2.2-1.1-2.1-1.5-.9-1.5-1.5-1.8-1.7-1.8-.3-2.1 .3-1.6 .4-3.2-.5-1.5-2.3-2.7-.9-1.3-.7-1.7-2.4-3.1-.9-1.9-1.8-1.3-1.8-1.5-.1-1.5-.9-2.8-1-1.4-3.6-2.4-.5-2.9-.9-1.9-4.2-6-1.1-1.8-1.2-3-.9-1.7-1.2-3-1.5-2.2-1.1-2-1.1-2.4-2-3.6-1-2-1.7-1.7-1.7-1.2-3.2-5.3-2-3.8-1.6-1.7-1-1.3-1.3-1.3-7.5-3.4-2.7-1.5-1.4-1.9 .8-1.5 1.7 .1 .4-2.3-.7-1.7-2.5-3.2 .5-1.6-1-1.5-1.1-1.2-.1-4.9 3.8-5.2 .9-1.7 1.5-1.2 1.5-1.6 1.7-1.4 .9 1.4 .4 1.5 .5 2.4-1.2 1.5-2 .2 .1 1.7 1.5 .4-.9 1.5 1.6 .7 1-1.2 2.4 .7 1.8 .8 1.7-.4 1.3 .9 .7 2.4 1.4 1.7 1.5 .2 1.6 0 1.2-1.3 0-1.6 1.7-1.5 .8-1.5 0-2.3 .7-2.4 .7-1.5 .7-1.5 .2-2 .5-1.8 1.6 .5 0-1.5 1.2-1.6 1.3-1.9 2.8-1.7 1.6-.6 1.5-.7 2.1-.9 2.9-1.3 2.1-1 1.8-1.5 1.5-1.2 1.2-1 1.6-1.3 2-2.8 1.5-1.9 1-1.4 1.3-3.2 .6-2.7 .4-1.6 1.5 .3-.2-2.8 .1-1.7-1.7-1.4-.7-1.8-1.5-.9 1.6-.1 2-.6 1.6-.7 1.4 1 1.8 .5 1.5 1.3 1.5 1 1.5 1.5 .7 2 .8 1.7 2.4 1 1.4 1 1.3 .9 1.5 .3 1 1.6 .9 1.4 0 1.7 1.6 .9 1.6 .4 .6 1.9-.1 1.6 1 1.7 1.4 .8 2.4-.1 2.3-.1 2.1 0 1.7-.4 1.6-.6 1.3-1.2 2-.6 1.9 1 2.1 .5 1.9-1.1 1.6-.4 2.8 1.3 1.4 .7 1.7 .7 1.9 1.2 1.6 .5-.5 2.3-1.5 2.4-1.3 2.3-2 3.5-1.2 2 2.2 .8 1.6-.6 1.5 .6 .8 1.8 1.6 1.1zM232.4 284.3l .7 1.7 1 1.4 .2 2.1 .9 1.6 .8 2 0 1.5-.6 1.8-.5 2 .3 1.7-.2 1.6-.1 1.8 .1 1.5 1.9 0 2 .7 1.7 .2 1.6-.1 2.1 .5 1.8 .2 1.5-.4 1.4-1 1.6-.5 1.2 1.4 2.1 .6 1.6 .2 1.6 1.1 .5 1.9 .8 1.6-.2 1.6 .3 1.5 .7 2.4 .4 1.7-.2 1.8 1 2.2 .2 1.7 2.3 .7 2-.5 1.7-.9 1.4-.6 2.3 .7 1.9 1.6-.7 1.6 .1 3.5-1 3.6-.3 2.1-.2 1.7-1.4 2.3 0 1.5-.1 4.6-.4 3.2-.7 2.4-1.3 1.4-1.2 1.5-1.2 1.3-2 .5-1.4 1.5-.9 1.9-1.2 1.3-2.3-.9-2 0-1.4 1.3-1.2 1.2-1.7-.9-1.9 .2-1.6-.5-4 0-4.1-1.1-3.5-.4-4.1 .5-.3-1.9 1.1-1.1 1.4-1.5 1-1.7 .5-1.5-.2-2.3 .6-1.4 1.8-2.1 .7-1.6 .8-1.3 1.4-2 .6-1.4-.9-1.5-1.7-2-1.4-.9-1.8-.7-1.6 0-1.2-.9-3-1-4.6-2.3-1.9-1.1-2.4-2-2.9-1.7-2.2-.9-1.5 .1-2.4-.4-3.3-1.1-2-1-1.8-2.1-2-.9-1.7-1.5-2.4-1.4-1.3-1.2-1.5-2-1.6-2.7-1.7-1.8-1.7-.9-1.1-1.2 .6-2.6 .8-3.1 .7-3.2 .9-3.7-.1-2.7-.1-2.7 1.4-2.4 1-1.6 .9-1.6 .9-2.7 .5-1.7 2.5-.6 4.2-1 2-.5 4.5-1.1 4.4-1.1 4.8-.2 4.5-.2 3.6 2.1 2.8 1.7 3 1.7 .5 2zM-30-26.2l 2.1 1.2 .3 2.4 1.5 .1-.6 1.8 1.7 .9 1.9-.3 0-1.7 1.9 .9 1.7 2 2 .4 1.6-.1 3.8-1.3 1.8-1.6 5.8-2.3 1.6-1.5 2.7-1.6 1.6-1.4 2.3 .2 1.5 .4 2 .1 3.3 .7 2 .2 4.4 1.7 2.6 1.7 1.3 1.9 3.4 2.3-1.2 1.8 1 1.5 1 1.8 .7 1.6-.8 1.4-.9 1.8-1.9 2-1.7-1.2-.4 1.7-1.7 3.4-2.8-3.3-2.1-3.8-.4-1.7 1.8-.9 .8-2.2 2.4 1 2 1-2.6-2-.9-1.8-1.3 1.1-1.6-.9-.4 1.5-1-2.9-1.6-1.2-1.9-1-2.4-1.6-1.7-.2-2 .3-1.2 1-1.5 .8-.7 1.6-4 4.1-2.6 .8-1 1.7 1 1.5 1 1.5 1.9 1.9 .6 1.8-2.9 1-1.6 1.7-2.4 .7-1.9 .1-.7-2.3-1.1-3-.3-2-1.2 1.1-.2 1.5-1.8 0-3.1-3.5-1.9-1.6-2.5-.5-1.4-.8-3.1 .4zm38.1 12l-.7-1.7 1.3 .9zm-28.7 11.7l-1.7-.3-.9-1.4 1.2-1.4 .3 1.5zM201.2 12.7l-2.3-2.5-2.3-2.5-2.2-2.4 .8-1.6 1.5-1.3 .1-2.3-.5-2.1 1-1.4 1.8-.2 2.4-.4 1.4-1 2.1-.9 .8-1.6-1.5-.8-1.8-.4 .1-1.7-1.1-1.4 1.3-1.6 1-1.7 1.8-.5 1.8-1.5 1.6-.7 .7-1.4 1.5-1-2-2.8 1.9 1.8 1.9 .1 2 1.1 2.9 1.9 4.2 3.5 1.2 1.4 2 2.2 .3 3.8-1.1 2.1-.3 1.6 0 2 1.2-2.4 .9-1.3 2.6 .2 2.1 .4 2 2 2 1.6 2.9 1.8 1.2 1 .6 3.1-.4 3.5-.9 2 .6 1.4-.8 1.5-1.1 1.1-1.7 0-1.5 .1-1.5 .8-.6 1.5 .3 2.1-.6 1.4-.9 2.3-.2 2.5 1.3 1.5 .8 1.9 1.2 1 .7 1.7 1.8 .7 2-.2 .3 1.7 .6 2.2 .3 1.7 1.1 1.1 .8 1.4 .8 1.7 .7 1.4 1.3 2.2 1.5 1 1.5 .8-2.2 .3-1.6 .4-1.9-.4-1.2-1-1.6 .6-1.5 .6-1 1.4-2 .8-2 .4-1.3 1-1.6 .6-1.5-.6-1.2 1-1 1.5-2.1 .7-1.5 .9-1.6-1.1-2.8-.7-1.2-1.4-1.5-1.3-1.3-.9-1.1-1.5-.5-2.8-.1-1.6-1.4-1-.8-2.4-.4-1.9 .3-2.4 1-3.1 .4-1.9 1.2-2.2 1.3-1.7 .5-1.5-1.4-2.1-.1-2-1.4-1.3-2.3-.3-.3-1.7 .5-1.6 .3-1.9-.9-1.6-1.7-1.2-1.8 .5-1.8 .2zM267.2 42.7l 1.5-.9 2.4-3.2 .8-1.8-.2-2.8 1.5-2.3 .7-1.8-.9-1.9-1.2-1.4-1.7-2.3-.5-1.6-.5-2.4 .2-1.7-.5-1.7 0-1.8 1.6-2.9 1.8-1.8 1.8-3.4 1.6-1.1 4.2 2.3 2 .2 4 1.3 1.5 1.6 3.3 2.7 1.8 .8-.4 1.8 2.9 .6 1 2.2-.4 1.7 .9-1.8 1-1.2 1.4 3.7 .5 1.6-1.3 1.5-1.2 1.8-1.2 1.3-1.3 2.7-1.3 1.9-1.3 1.6-.5 1.6-1.7 3.5-1 2.3-1.4 1.2-1.4 1.1-1.9 .1-1.6 0-1.1-1.5-1.9 1-1.8-.5-1.6-.2-1.3 .9-1.5 .9-1.6-.1-2.2-.5-1.2-1zM45.9 75.1l-2 .6-1.6-.3 1.5 1.3 .7 1.8 1.7 1.4-.1 1.7 .4 2.7-1.7-.2-.4 1.6-.6 2.7-.5 2.4-1.8 2.2-1.5 1.9-2 2.8-1.6 1.3-1.2 1-1.5 1.2-1.8 1.5-2.1 1-2.9 1.3-2.1 .9-1.5 .7-1.6 .6-2 .9-2.1 2.7-1.2 1.6 0 1.5-1.4-1-.7 2.3-.2 2-.7 1.5-.7 1.5-.7 2.4-.3 1.5 .1 1.5-1.8 1.7-.5 1.7-1.2 1.8-1.6 0-1.5-.2-1.4-1.7-.7-2.4-1.3-.9-1.7 .4-1.8-.8-1.8-.9-1.6 1.4-1.9 .3 1.2-2.5-1.5-.4-.1-1.7 2-.2 1.1-1.2-.5-1.8-.2-1.7-.4-1.7 1.1-1.2 1.4-1.2 1-1.6 .9-3.5 .9-2.2-1-2.4-.3-2.1-.3 2.9-1.1 1.8-.3-2.5-1.2 2-1.2 1.3-2.1 0-2.6-2.3-1.6-.4-1.2-1.2 1.9-1.8 0-1.6-.9-3.3 .3-2.8-1.2-3.2 2.8-2.2 1.2-2.5 1.5-.7-1.2-2 1.5-3.1 1.9-1.9 .9-1.8 .2-2.8-.4-2-.4-2.1 1.9-1 1.7-1.4 2.9-1 2.5-.7 3.4-1.3 .4-2.8 1.3 1 1.6 1.2 2.9 2 1.5 .7 1.5 .7 2.2 .7 1.6 .3 1.6 1.3 1.1 2.5 1.4 .6 1.9-.1 2.1 .9 1.6 .2 1.7-.1 1.9-.4 .4-1.5 3.4 .4 2 2 2.8 .8 1.6 1zm-50 34.6l-1.5 .4 .2-2.1 1-1.3 1.5-.4 0 1.6zM68.8-30l-1.3 2.1-.8 1.4 1.8-.1 1.5-.7 1 1.2 1.7 .3 .7 2.7 .6 2.4 1.4 1.4 1.1 1.1 .6 2.5-1 2-.1 1.7-.3 2.1 .4 1.7 1.5 .6 1.5 1.5 .7 1.6 2.1 1.1 2.8-.6 1.8 .1 2.5 .3 2.2-.2 2.2-.9 1.6-.1 2 .7 2.2 .6 1.8 0 2 2.5 1.7 2.2 1.6 1.8 1.6 1.9 1.8 .3 1.9-.9 1.6-.2 2.2 .3 2.8 0 3.6-.6 2.2-.5 2.2-.6 1.7 .5 1.1 1.2-.1 2.1-1.7 2.4-.1 1.6-1.6 2-.2 2.6-.1 2.2-.5 2.9 0 1.6 .7 1.4 .1 1.9 1.3 3.6 1.2 1.4 2.2 2.8-.1 1.5-1.7 1.5-3.4 3.3 1.7 .9 1.1 1.2 1.9 1.3 1.5 1.4 .4 1.6 .6 1.4 .3 1.5 .9 1.9 .7 1.5 .6 2.4 .4 1.8-1.8 1.3-.3-2.4 0-2.3-1.3-2.5-1.2-1.9-1.5-.9-1.6 .9-1.1 1.3-1.1 1.4-1.8 .5-1.6-2.1-1.3 1.2 .9 1.3-2.9 .1-2.5 .1-2.5 .1-2.3 .1-2.1 .1-1.6-.4-1.9 .3-1.6 .4-.5 1.8 0 2.5 0 2.7 2.5-.2 1.5 .1 1.7 0 1.3 1.6 .4 1.5-1 1.4-1.5-.3-1.8-.3-1.7 .6-1.4 .6-2.1 .3-.1 4.2 0 1.9 0 1.6 1.6 1.9 1.9 1.4 1.5 1-.1 1.8 .7 1.7 1.2 1.3 .4 1.6-.2 2.9-.4 2.2-.3 1.7-.4 2.7-.5 3.1-.6 3.9-.6 3.8-.6 3.7-.4 3.3-.6 3.7-.3 2.2-1.6-1.1-1.6-2.2-1.5-.6-1.6 .6-1.9-.7 .9-2.1 2-3.5 1.3-2.3 1.5-2.4 .8-1.5-1.9-1.3-1.3-.8-1.6-.7-1.5-.5-2.9-1.9-2.1 .4-1.9 1.1-1.6-.4-2.4-1.1-2 .6-1.3 1.2-1.6 .6-1.7 .4-2.1 0-1.7-.3-1.6 .6-1.9-.7-1.8-.5 .3-2.2-.7-2.1-.9-1.2-1.9-.2-.6-2.2-.9-1.4-1-1.6-1.5-.3-1.3-.9-1.4-1-2-.5-1-1.3-.4-1.7-1-1.8-1.7-1.5-1.5-.7-1.4-1-1.8-.8-1.3-.8-3 .1-1.6-1-1.7-.2-2.1-1.6-3.2-1.9-1.5 .7-.8 1.7-2-.3-1.6 .3-1.8-.4-1.7-.4-2.5-.4-.8-2.6-1.9-.8-1.9-1-2.2-.7-1.5-.7-1.5-.7-2.1-1.6-1.8-.8-1.5-1.6-2.1-1.9 .7-1.5 1.7-1.1 2.3 .7 .2-1.7-.8-1.4 .1-2.7 .9-1.4 2-.5 2.3-.4 1.4-1 .9-1.5 1.3-1 1.1-1.1-.2-1.7 1.8-1.4 1.1-2.1 1-1.5 2.6-4.9-1.5 .6-.3-1.9-1.2 1.1-.8-2-.8-1.3 1.7-1.6 .4-2.2 .1-2.1-.6-3.1 .1-1.5-.5-2.2-1.4-1.2 2.3-1.6-.2-3.5-1.3-1.9 1.2-3.6-.8-2-1.7-1.5-.8-1.3-1.2-1.9-.2-3.3 .6-2.5 1.6 1.1 2.9-1.7 .7-2.2 .8-1.4-.7-1.6-1-1.8-1-1.5 1-1.6 1.3 1.5 1.4 1 1.4 1.6 1 1.2-.4 1.7 1.5 .4 .2-4.1-.4-1.7-1.1-1.1 1.3-.8 5.7-4 1.5-3 1.2-1.1 1.3-.8 1.6 .1 1.6-1.4zM51.8 442l-1.5 .4 1.6-.9zm56.1 28l-.1-1.9 1-1.8 .6-1.6 0-4.4 1.3-2.5-.7-1.8 .8-1.5 .7-2.3 1.2-1.7 0-1.9 .6-3.3-.1-2.1-.2-2.7 .4-1.6 .6-2.2 1.2-1.9-.7-2.3-.2-1.5-.8-2 1.2-1.5 .8-3.4-.2-2.9-1.1-1.8-.8-4.3-.9-3.2-1.3-3.4-.2-1.9-.9-2.4-.2-4.6 2.1-2.2 .2-2.3-.1-3-.4-2.2-1.8-2.5-.8-2.9 1.1-1.7 .7-3 .6-1.4-.1-3.4 .3-2.7 1-2.2-.1-3.3 .5-3.9 .5-3.9 0-1.9 0-2.1 0-2.5-.8-1.4 .2-3.4 1.2-1.9 .2-2.3-1.6-4.1-.4-4.8 .2-2.2-.3-1.7 .1-2.1 .6-1.4-1.2-1.7-.9-1.2 0-2.1 1-1.6 .9-2.1 .4-3.2 0-3.9 .2-2.4 .1-3.6 .3-1.6-.1-1.5-1.7-6.7-.2-2.1 .1-3.3-.4-4.6-.7-2-1-3.7-1.1-4.7-.2-2.5-.4-2.1 1.7-.9 2.5-1.5 1-2.4-.5-2.2 1.4-1.5 1.7-1.7 1.8 2.8 .5 1.8 2.4 1-.2 1.7 .6 1.6 .5 2.1 .9 2.8 .2 1.6 1.2 1.3 1.9 1.5 1.5 1-.1 2.4-1.1 1.8 1.3 1.4-.1 2-1.5 .6 .9 2.3-.4 1.6 2.6 1.6-.6 1.7 .5 1.6 2.4 2.1 1.3 1.8 .1 1.5 .3 1.9 .9 1.4 .5 2.4 1.4 2.3 1 3.1 .1 2.5 .9 1.4 2.3 .2 2.2-.5 1.6-.5 2 1.8-.6 2.7-.9 4.2-.7 3.3-2.3 2.1-3 1.6-1.5 .8-1.9 1-.9 1.2-1.3 1.5-.3 2.3 1.3 1.6 .3 1.6-1.3 3 .7 2.5 1.6 4.3-.8 2.3-.4 1.6 1.3 2.6 1.2 1.4 .7 1.7-1.9 1.4-1.6 .3-1.5 1.6-.4 1.8-.8 1.8-.5 1.9-.3 2-1.4 1.6-.7 1.4-1.8 2.5-.2 1.6-.2 2.4-.3 2.9-1.5 2.3 .6 3.1 .8 2.3 .1 2.7 1.2 1.6-.8 2-1.8 .2-.2 1.6-.4 1.9-.2 1.7 .2 1.6-.5 1.5-1.1 1.2-.1 2.2 .1 1.5 1.6 2.7 1.6 .7-.5 1.9 .7 1.9 1.1 1.6 .7 2 .9 1.9 .9 1.6-.4 1.8 1 1.5 1.8-.1 .2 2-.1 2.8 .4 2.1 .4 1.6 .3 1.5-1.7 .9-.2 1.5-.8 1.6-.4 1.7-.2 2-.1 2.4-1.3 1.2 1.2 1.3 .5 1.5 .7 2.6 .1 2.1-.2 1.7-1.2 1-.8 1.4-1.4 1-1.1 1.2-.2 1.8-.4 1.7 .9 2zM115.9 260.4l-.7-1.8-.7-1.4 1.1-1.1 1.2-1.2 1-1.6 1.3-1.7 .8-1.9 1-1.7-1.3-1.8-1.5-.3-2.4-4.7 .6-3.7 1.2-1.8-1.7-2.1-.6-1.6 .9-1.6 .4-1.6 1.1-1.4 1-2.3 1.3-1.1-.8-1.7-1-2.5-.1-2 .3-2.3-.3-4.5 .4-1.6 1.2-1 .8-1.9-1.2-3.1-1.3-2.1-1.3-2-1.4-2.4-1-1.5-1.2-1.9-1-1.7-1.5-2.2 3.7-.2 2.4 .3 1.6 .1 1.3 1.1 2.3-.8 2-1 1.5-2.1 1.6-1.3 1.7-.2 1.7-.8 2.5-2.4 1.4-.8 1.8-.6 3.8-3.3 1.6-.9 1.8-.5 1.5-.5 3.5-.6 2.3-.2 1.6 .2 1.2-1 1.4 1.7-.1 1.7 .2 2.4-.8 1.6-.4 2.1 1.3 3.2 .1 1.5-.6 1.7 .6 1.4 .7 2.1 1.1 1.4 1.6 1.9 .5 1.6 1.7 .5 1.5 1.2 1.9 1 1.1 2 1.7 .5 2.1 .1 2.8-.5 2.1 .5 1.3 .9 2.3 1 1.4-.7 1.1 1.7 1.9 1.5 1.6 .4 1.7 .7 1.8 .7 1.9-.1 .9 1.2 1.6 1.7 1.6 1.2 2.3-.1 1.6 0 3-.4 2.3 .6 2 1.1 1.4 .8 1.4 1.3 .6 1.6-.7 1.8 .9 1.6 .7 2.5 .8 5.6-3.2 .2 2.2 2.3 1.5 1.7 .3 2.8 .2 1.7 .2 2.5 3.8 1.5 4 0 5 .1 4.3 .1 1.7-.5 .3 2.2-1.2 1.7 .2 2.8 .4 1.8 .3 1.7 2 1.3 2.2 1.6 1.6 0 .6 1.7 1.3 2.9 .8 1.9 .9 1.2-1.3 2.6-.9 2.7-.5 2 .7 1.4-1.6 2-.9 2.1-.9 2.2 .4 2.2 1.8 1.5-1.6 .9-1.4 1.2 .2-1.8-.3-1.6-3.2-2.1-2.8-1.7-3.6-2.1-4.5 .2-4.8 .2-4.4 1.1-4.5 1.1-2 .5-4.2 1-2.5 .6-.5 1.7-.9 2.7-.9 1.6-1 1.6-1.4 2.4 .1 2.7 .1 2.7-.9 3.7-.7 3.2-.8 3.1-.4 2.1-2-1.4-4.5-.3-4.1 .2-1.8 .1-2.5 3.9-.7 1.4-.7 3.3-1.5-2.2-1-2.2-.9-1.5-1.5-.5-2.4-.6-4.9 .1-2 .3-1.8-.9-2.1-1.4-1.6-.8-.5 1.6-.7 1.9-2.7 1.1-1.1 1.5-2.1 1.9-.5 1.6-.9 1.4-1.9 1-2.2 .5-2.1 0-1.1-1.6-.1-2.5-.8-1.7-.7-2.9-1.2-2.1-1.1-2.5-.3-1.9-.1-1.5-1.3-1.8-1.4-1.9-1.4-.9 .6-2.4-2.2-1.4-.3-1.7-.4-2 1.2-1.2 .3-1.5-1.5-1.7 1.1-2 1-1.5-1.7-1.3-1.5-1.4-1.9-1.4-.6-2.2-.6-1.7-.6-2.4-.4-1.6-.7-1.4-1.5-1.9-.9-2-1.5-1.6zM125.7 470l-.9-2 .4-1.7 .2-1.8 1.1-1.2 1.4-1 .8-1.4 1.2-1 .2-1.7-.1-2.1-.6-1.7-.6-1.6-.9-1.5 1-1.8 .1-2.4 .3-1.6 .3-2.1 .8-1.6 .2-1.5 1.5-.6-.1-1.8-.4-1.6-.4-2.1 .1-2.8-.2-2-1.8 .1-1-1.5 .4-1.8-.9-1.6-.9-1.9-.1-1.6-1-1.6-1-1.4 .2-1.6-.6-1.5-2.1-2.2-.7-2.4 .1-2.2 1.1-1.2 .5-1.5-.2-1.6 .2-1.7 .4-1.9 .2-1.6 1.8-.2 .4-1.6-.8-1.3 .1-2.2-1-3.5-.7-2.3 .9-2 1-4-.1-1.5 .5-2.5 1-1.4 1-1.4 1.2-2.2 .8-1.4 .7-3 .8-1.8 .4-1.8 .9-1.5 1.7 .2 1.7-1.1 .6-1.9-1.8-2.1-1.1-1.6-.1-1.7 1.3-2.3-1.4-4.3-1.1-2.7 .3-2.7 1.3-1.3-.9-2.1-1.1-1.8 .9-1.7 1.3-1.6 2.3-1.7 1.5-.8 3-1.6 2-1 1-4.4 .9-4.2 .6-2.7-2-1.8 1.2-1.9 .5-1.6 1.8-1.1 .4-1.6 2.3-1.3 1.8-1.2 .5-2.5 1.5 0 2.5 1.9 1.8 .9 1.7-.3 4.5-.1 2.2 .3 2.4 .8 .9 1.5 1 2.2 .8 1.9 1-1.7 1.1-2.7 1.4-3.2 1.5-.8 5.5-.2 4.2-.2 1.1 1.7 1.2 1 2.6 1.8 1.7 1.8 1.6 2.7 1.5 2 1.3 1.2 1.3 .9 1.7 1 3.1 1.9 1.3 1.1 2.5 2 3.3 1.1 2.4 .4 1.5-.1 2.2 .9 2.9 1.7 1.8 1.3 2.5 1.8 4.6 2.3 2 .5 1.6 1.2 2.2 .2 1.8 .7 1.4 .9 1.7 2 .9 1.5-.6 1.4-1.2 1.1-1 2.2-.7 1.6-1.3 .9-.7 1.4-.4 2.3 .2 1.6-.8 1.5-1.5 1.6-1 1.8-.9 1.2 4.6 .7 3.5 .4 4.1 1.1 2.7 .4 2.3-.3 1.5 .5 2-.1 1.9-.5 1.4-1.3 2 0 1.6 1 1.5-.7 .3-1.6 1.4-1.5 2.3-1.2 1.2-1.2 1.2-.9 1.3-1.2 1.4-3.6 .4-3.2 .1-4.6 1.7 .5 1.9-.6 1.6 0 1.3 .8 1.3 3.3 1.5 2.9-.5 2.3-.2 2.3 .1 1.5-.3 1.9-.7 1.5-2 1.3-1.5 .5-1.2 1.4-1.5 .4-1.8 .7-1.6 .3-.7 1.7-1.5 .9-1.7 1.1-1.6 1.5-1.6 .9-1.4 .9 .6 1.5-1.8 .1-1.2 1.5-1 1.7-1.2 .9-.9 1.3-.6 1.5-1.7 1.5-.9 1.6-.9 1.4-1.6 1.9-1.3 1.3-1.3 .8-.8 1.6-2.3 2.2-.7 1.7-1.7 2.1 .3 2.3 .1 1.6-.5 1.8-.2 1.7-1.2 2.4 .5 1.7-.4 2-1.1 1.1 .1 1.9 .5 2.1-.7 2.4 .5 5.1-1.2 1.3-1.3 2.2-.6 4 .9 2.5 .5 1.7-.1 2-.2 2.1 1.8 2.4 4.7 2.1 2 1.3 2.3 1.7 1.2 1.8 .2 1.5-1.7 2.3-.1 1.9 1.1 2.5 1.7 1.6 2.9 .4 .9 4.1-.5 2.3-2.9 5.2-2.3 2.8z",U1="M394.2 96.6l 3.4-.8-.4 3.1-.1 3.2 .4 5.2 .3 2.4 .6 2.2 1.3 1.6 1.7 1.1 2.5 3.6 1.5 4.5 1 2.2 .7 2.3 .3 1.1 .1 1-.1 1.5 .2 1.1-.1 3.8-.9 4.3 0 2.2-.9 .4-.5 1.1-1 .9-.8 .1-.6 1.6-.3 1.1-.7 1-.4 1.1-.4 2.7 0 2.7-.6 2-1.6 .5-1.8 .1-2.3 .9-2.2 4-.5 2 .1 2 .6 2.6 .8 2.5 .7 4.7-.3 7.2-.5 2.3-1.1 1.6-.9 .8-.7 .9-.9 2.3-1.6 4.8-.1 1.2 0 1.2-.4 1.6-.2 1.5 .3 1.8 .6 1.7 2.4 4.3 .9 1.2 1.1 1.2-3.8 1.4-.7 .6-2.3 2.6-.6 2.4 .1 2.5-.4 1-.6 .8-.7 .6-2.5 1.3-1.7 1.2-1.6 1.9-.6 1-1.3-.3-.8-.9 .7-1.1-.2-1.2 .3-3.3-.4-1.3 1.3-1 .5-1.6 1.4-1.3 .9-1.2 .2-.9-.9-.9-.9-.7-1.3 0-1.3 .2-.7 1-.3 1.3 0 1.1-1.9 1.8 .3 1.8 .6 .9 .7 .4-1.1 2.2-1.9-1.9-1.5-1.1-1.9 0-1.8 .5-1.5 1.4-.5 1.1-.2 1.2 .1 2.9-.5 2.4-1.2 2.1-.5 .8-1.4 1.4-1 .2-.8-.6-.5-1 .7-3.6-.1-2 1.6-1.1-1.4-1.4-1.6-.6-2.4 .8-.6 .9-.5 1.2-1.2 1.4-1.5 1.4-1.5 2.4-1.1 2.8-3.5-.9-1.9-.2-2 0-3.4-.3-3.8 .6-4.3 1 .2-.8 3.6-1.6-.2-1.4-.9-.1-2.1 .3-1.1-.1-.4-1-.8-.4-.3 2.3-1.2-.3 .3-1.4-.5-2.2 0-1.4 .7-1.1-.7-.5-.9 .2-1 .5-.9 .8-1.9 3.9-.8 2.3 1.4 1.8 3.8 2.6 .6 .6 0 1.1-.5 1.2-1 .5-4.2 .8-3.6 1.6-1.1 1.6-3.4 6.4-2.7 4.4-3.8 1.4-4.1-1.4-.9-1.6-.8-1.9-1.5-1.7-1.3-1.9-.7-2.3 .2-3.5-.6-2.2 .6-.6 2.3-1.2 .7-.7 1.3-1.7 .5-1 .1-1.4-1-.8-2.7 0-2.6 .4-1.8-.7-2.4-1.8-.8-.4-2.5-.2-1.9 .3-1.9 .5-1.9 .2-3 2.3-1.8 1.3-1.6 .6-3.3 0-1.8 .4-1.7 .6-2.4 .8-2.1 .8-1.2 .8-2-.7-4.2 1.3-2 .1-2.1-.9-1.8-1.5-1.8 .5-1.4 1.9-.8 4-.8 1.7-.4 2.1-.9-.4-5.3-4.2-4.9 .3-1.2 .2-1.4 .7-1.5 .3-1.4-.7-1.3-1-1.3 .2-1.3 .5-.1-5.8 .3-.8 .9-.9 .9-.9 2.2-.1 2.1 .4 1.6-.3 1.4-1 1.5-1.6 1.6-1.2 2.2-.9 2.1-1.1 1.9-1.6 1.8-1.7 1.6-1.3 1.8-1.1 2.7-2.5 3.6-2.9 1.4-2.2 .8-.6 3-1.1 3.9-.8 1.8 .2 1.7 2 1.1-.2 .9-.5 2.1-.2 2 .4 2 .1 2-.2 3.9-.5 2.1-.7 2-.9 7-.5 4.9-1.6 .8 .1 .7 .4 0 1.3-.6 1.4 .6 .8 .9 .6 4.6 .2 1.3 .4 1.9-.9 1.8-1.2 1.9-1.5 1.3-1.7-1.1-2.2-.2-2.3 1-2.6 1.5-2.2 1.8-1.3 1.6-1.4 3.2-4.3 2.4-3.4 .9-4.3-.4-5 2-3.7 1.9-.6 3.9-1.8 1.9-.4 .3 1.7-3 3.1-1.8 1.3-1 .4-.9 .6-.4 1.1 1.5 1.8 .4 1.4-.1 1.3 0 1.2 1.8 1.3 2 .4 .8 0 3-3.5 7-2.8 3.2-1.8 1.8-.5 1.6-.9 3.7-3.6 1.3-1.6 1.2-1.8 1.1-2.1 .7-2.3 1-1.4 5.8-3.5 1.8-1.8 .6-.9 .7-2.6 .4-2.7 .7-2.1 .9-2 1.2-2 1.4-1.9 .8-1.9 1.1-4.6 .5-2.5 .4-.9 .6-.8 .5-1 .3-1.1 .2-1.1 .2-3.3-.3-2.5-.9-2.1-.8-.6-.9 0-1.3 .2-1.1-.8 .2-.8 1.2-.2 .7-.4 .5-.8 .9-2.3 .6-2.6 0-1.1-.8-2-.7-2.4 0-1.3 .6-1.6 .9-1.2 .9-.3 .9-.1 .8-.5 .8-.7 .4-.8 .7-2.1 .2-1.2-.5-3.1 .4-.9 .6-.6 .9 .4 .8 0 1.1-.1 .9 .3 .3 .8 .7 5.3 .4 .8 .7 .5 .8-.1 .7-.9 .4-1.1 .9-.3 2.9 1.1 1-.9 .5-1.3 .6-2.3-.4-2.2-.8-.7-1.2 .8-4.8 1.6 0-2.4 .7-3.5 .5-1.1 .6-.6 1.8 .6 .8 .3zm-125.1 104.7l-.8 .8-1.4-.4-.7-1.1 .3-1.2 1.5-.9 1.3 2zm81.5-31.4l-1.5 .1 .5-.7 .1-.9 .6-1.5-1.3-.5 .1-1.7 .9-1.7 2.5-2.7 .7 .7-.7 2.7-.2 1 2 .2-1.3 3.3zm-56.9 71.4l-1.9 1.7-1.6-.2-.7-.8-.3-.9 1.6-1.5 1.3-2.1 1.2-.9 1-.5-1 3zm-78 78.1l-2.1 .3-1-.5-.9-2.6 2-1.4 2.5 1.7zm6.1-2.3l-1.6 .2 .1-1.2 1.3-2.6 .3-1.9 1.3-2.4 .9-.7 .3 .8-.6 3-1.3 2.2zm-12.7-38.3l-1.5 .6-.6-1.1 1-.9-.6-1.1 1-2.5-.1-1.1 2.7-.2 .4 1.1-.1 3.1zm-10.7-39.7l-1.1 .8-.4-1.3 .8-3.6 2 .9-.1 1.1zm2.3-4.5l-.5 1-1.1-.8-.4-.7 1.3-3 0-1.2 2.3-1.9 .4 .7-.2 2.3-1.9 2.3zm-14.9 30.8l 1.5 .4 .8 0 1.1 1.8 .2 .9-1.2 0-1.4 1.1-.9-.5-.7-1.2zm28.7 9.8l-1.5 0-.9-.9 2.3-1.2 1.6 .3-.8 1.2zm174.1-259.1l-.5 1.4-.8-2-.3-2 1.3 .3 .2 1zm3.4 4.2l-1 .2-1.2-.8-.2-1 .8-.9 .9 .3 .8 1zm-24.8 62.6l-1.1-1.5 .3-.9 .9-.5 1-.2-.7 2.8zm-83.2 154.1l-1.7 1.2-.2-.9-.8-.6 2.4-.7zm85.7-4.2l-.2 .9-.9-.2-.4-1.7 1-.1zm-176.9 32.1l-.8-1.7 .3-1 1.6-3.2 .1 1.4 .4 1.3-.1 1.2zm7.7-7.1l-1.2 .8-.9-.1 .9-1 .9-2 1.3-.4-.6 1.4zm6.1-10.3l-1.3 .8-.8-.8 .5-1.8 1.3 .2zm47.3-4.3l-.5 .8-1.5-.3 .7-.7 .4-.8 .6 .8zm-5.4 3.2l .7 .8 2-.2-.4 .8-.8 .7-1.6-.6-1-.1 0-1.1zm-46.6 43.5l-.1-1.2 1.5-1.3 .1 .9zm220.5 106.2l-1.5-2.1 .9 .2 .9 1.2zm7.4-357.4l 1.9 0 .8-.2 1.4 .2 5.8 2.7 1.7 .3 1.8-.1 1.2-.4 .9-.9 3.1-4 3.2-3.7 .5 1.1-.2 1-1.2 3.3-1.4 4.3-.2 2.1 .8 2.1 1.2 1.6 1.1 2.3 1.3 3.2 1.4 .2 .8 0 1.3-1.1 1.2-1.3 1.2-.3 1.2 .1-1.6 1-1.3 1.2-1.1 2.1-2 .4-.8 .2-1.7 1-1.4 1.1-1.4 1.2-1.5 .8-1.7 .2-2.6 1.2-1.7 .2-3.2-.6-1.5 .3-3.3 2.2-2.9 2.9-2.5 3.2-2 3.8-.8 2-.4 2.1 0 1.4-.1 1.4-.4 1-.7 .8-1.9-.3-3.2-1.8-6.1-2.5-6.6-4.1-3.7-2-6.6 1-6.2 4.4-3.1-3.1-1.2-1.1-1.4-.3-1 .1-1 .2-1.4 1.5-.5 1.1-.4 1.2 0 .9 .2 .8 1.4 1.8 1.7 1.4 2.3 .1 .8 .1 2.8 2.8 3.1 2.5 .7 .8-1.1 1-1.2 .5-1.4-.1-1.4-.3-2.4-1-1 1-1.5 2-.8 2.1-.7 1-1.7 1.4-1.9 .7-.9-.2-.8-.8-.4-.9-.3-1.2 .4-2.4 .8-2.2 .4-2.3-.9-3.1-2.5-2.4-1-1.8-.2-2.2 0-1.2 .4-2.8 .5-1.4 .8-.4 1-.3 1.5-1 1.6-1.4 1.5-1.5 1.5-1.8 .7-2-1.4-2.3-.3-1.4 .2-1.4 1.3-.7 1.5 .5 3 1.8 2.6 .2 2.7 .3 1.6-.1 .8-.3 1.1-1.7 .4-2.1-.3-2.6-.1-2.7 .6-2.2 2.1-3.6 .6-2 0-5 .7-2.2 .5-2.3 .1-4.8-1.1-4.5-1.1-2.2-1.1-2.1 .1-2 .7-1.9 .2-1.1 1.5-.5 .7-.4 .7-.9 .8-.6 1.2 1.4 2.4 2.2 3.7 3.9 4.5 6 2.8 2.8 2.9 2.6 3.3 2.6 3.5 2.3 2.1 .9 1.7 1.8zm-200.2 213.5l 2.3 .8 .9 .1 .9-.2 1.5-.8 1.4-.5 1 .4 .8 .8 .4 1-.3 1-1.7 2.2-1.5 2.3 3.1 .6 3 .2-.8 1.4-.1 1.3 .9 .7 .7 .8-.3 .8-.4 .7 1.5 1.2-.1 .8-.5 .7-4.5 4.9-1.4 2.5-.9 2.8-1 2-.6 2.1-.7 2.3-.9 2.4 .2 2.2-.4 2.1-2.5 5.3-1.5-.2-1.9-.8-1.1 0-.8 1.2 1 2.5-3.6 2.7-3.9 1.8 0-1 1-1.2 1.2-2.9-.2-2.3-.9-3 0-1.1 1.3-.4 .4-1.3-.3-.8-1.1-.3-1-.1-.8 1-1.1 2-.6 2.1 .1 1.2 .3 1 1.3 1.8-.5 1-.6 .8-4.7-2.1-1-.3-.9-.4-.7-2.5 2-.4 .8-1 .5-2.2-.8-2-.7-.8-.6-.8 .5-1.6-.1-2.1 .2-2.9 2.2-.8 1.4-1.5 1.3-1.6 1.9-3 1.6-3.2-1.3-.3-1.1-.7 1.3-1.5-.2-2-1.6-2.5-.9-3-1.5-1.4-.8-.5-1.1 .6-.9 .7 .7 2-.2 1.6 0 1.7 .8 .1 1-.3 .8 .3 .3 .9 .1 1.1-.4 1.1-.8 .5-.9-.1-.8-.7-.7-.9-1.6-.6-1.8 .9-1.9 1.9-1.5 .9 .8-1.4 .4-1.7-.6-1.2-1.5-2-.2-1.1-.1-1.4 .4-1.3 1.6 1.7 .8 1.9 1.1 1 1.6 .1-1-2.9-.4-.7-1.6-1.4-2.1-2.2-1.3-1.2 .6-2.1 .9-.4 3.1 1.2 .3-1.1-.5-1.3 1.7-.8 2.6-.6 1.1-1.1 2.5-.2 1.6-.6 1.3-2 .4-1 .6-1 3.2-1.3 .8-.2 2 .3 1.9 1.1 .9 2 .6 2.2zm54.4-10.6l 2.3 1 2.4-.2-.1 3.7 .2 1.3 .7 1.1-.4 1.6 1.1 .6-3.3 1.8-3 2.4-1.3 1.6-1.1 1.7-.7 1.9-.5 2-.9-.9-2.7-3.3-1.8-1-2.8-.6-.9 .1-6 2.8-.9 2.2-1.8 3.3-.8 1.1-.8 .3-.7 .5-.8 2.9-1.9 1.7-1.1-.1-1.9-.5-.9 .2 1.3-2.8-1.8-.4-1.9-.1 .1-1.8-1-1.1 .9-1.4 0-1.1 .8-1.4-.1-.8-1.1-.3-.7-.6 .3-2-2.2 .1-3.4 1.4-.9 0 1.4-1.1 3-1.3 1.4-.8 3-2.3 1.8-1.1 1.1-2 .4-1.2 .7-1.1 .6-1.7 .9-.5 1.7-1.5 .9 .2 1 1.9 1.3 1.5 1-.1 1.8-.6 .9-.2 2.1 .2 1.8-.8 .9-1 .3-1.3-.6-2.3 .9 .3 .8-.1 2.1-1.3 2.1-.8 2.1-.1 2.4 .9zm-192.8 182.5l-1.4 3.1-.9 .3-1-.4-.7-1.9 .8-.6 .8 .5 .8 0 1.9-2.4zm-7.9 3.8l-1.2 .1-1.4-.5-1.3-.3 1.5-1 .1-.9 3.3 1.1zm29.7-5.7l-1.7 .4-1.6-.5 .5-2.8 .8 1.4 1.2 .8zm55-33l-1.8 .7-.8 1.1-1.6 .2-1.7 1.4-1.6 .2-.1 1.2 .6 1.1-1 .1-1.2 1.2-.2 .9 .4 .8-1.5 1.4-1.5-.1 0-1.2 .3-.9 1.5-2.1 .2-2.6 1.2-.1 2.6-2 .4-.7-.9-.8 .1-.9 1.8 .1 .6 .7 1.3-.3 .5-.9 1.9-1.5 .9-1.7 1.2 1.6-.5 1.8zm15.1-20.5l-.8 .3-.9-.6-.2-2.3 .6-1.1 .8-.2 .5 2.1 .4 .9zm8.9-9.2l-1.7 1.6-1.5-1.7-1.9-1.2 1-.1 .6-1 1.4-.8 2.6-.5 .8 0 1-.6 .7-.9 1.7-.7 .4 1-.1 .8-1.3 .3-1.3 .9-1.2 1.2-1 .4zm-2.5 1.9l-1.6 0-.6-1.9 1.2 .4zm187.4-94.8l-1.1-.4 0-1 1.6 .6z",je={dach:{land:we,neighbors:_e,perimeter:be,fade:[260,220,220]},us:{land:[B1],neighbors:[ye],perimeter:c1(B1),fade:[270,220,240]},cn:{land:[D1],neighbors:[ke],perimeter:c1(D1),fade:[270,220,240]},in:{land:[P1],neighbors:[Le],perimeter:c1(P1),fade:[270,220,240]},br:{land:[q1],neighbors:[ze],perimeter:c1(q1),fade:[270,220,240]},jp:{land:[U1],neighbors:["M25.8 453.3l-1.5 2.2-1.2 2.3-.8 2.3-.2 2.5-.6 2.1-.7 2.1-1.8-.9-.8-1.7 .2-2.6-1-3.3-2-3-1.6-1.2-1.1-1.5-.6-1.8-.5-1.9-.8-5.4-.9-2.6 .4-2.4 .9-1.8 .6-1.8 .1-2.7 .5-2.5 11.5-15 2.8-2.9 1.7-1.4 1.4-1.6 1.4-2.2 1.8-1.8 6.2-1.6 1.8-1.6 2.7-.1 1.4 2.2 2.8 2 1.1 2.9-1.6 1.4-.8 1.3-.3 1.5-.1 2.2-.2 2.2-2.3 4.7-2.2 2.9-.7 1.4-1.1 3.8-1.6 3.8-1.5 4.7-2.1 4.9-1.2 1.9-1.3 1.9-3 3.4zm-42.3-46.9l .6 1.5-2.9-.2zM162.6 160.4l .9-2.7 1.5-1.1 2.3-2.3 1.1-1.3 1.3-1.3 1.4-.7 3.3-.2 3.7 .6 3.4 0 2.5 .7 2.2 .1 2.2-.9 2-3.1 1.2-1.6 3.5 9.2 3.2 6.2 2.8 4.6 3.8 8.6 1 4.5-.2 2.7 .5 3.8-.8 2.1-.2 3.4-.4 1.7-.9 3.7 0 3 1.7 .4 .7 2-1.8 5.1-1.4 3.8-1.7 3.2-2.2 2.9-2.4 1-1.6 .3-3.1-.1-2.5-.8-2.2 .2-1.7 1.6 .3 1.7-1.1 1.1-1.8-.9-2-.3-1.7-2.4-2.9 .9-2.6-.1-1.3 1.2 1.4 2.4-2 1.7-.9-1.7-.6-1.6-2 .2-.4 1.6 1.2 2.5-1.4 1.4-1.5 1.6-2.3-1.9 1.6-2.2 .1-1.9-4 2.6-2.6 3.1-1.5-1.3-3.3 1.5-.7 1.7-1-2.4-2.5-3.6-.9-1.9 2.7-.1 1.6 .2 .5-1.6-1.9-1.2-.1-2.2-.9-2.5-.4-2.3 1.3-1.1 .8-1.9 1.4-2.7 2.2-1.4-1.4-1.7 1.1-1.1 3-1.7 .9-2-1.6-1.3 .9-1.7-1.3-2-.8-1.4 .4-3.5 .4-1.8-.4-3.3 0-2.2-1.7 .6-2.5-1-.9-1.9 1.1-1.9 2.4-1.5 2.3-.7 1.5-.1 1.6 1.4 1.6 .5 .6 2.2 2.1-1.1-1.3-1.5-1-2.8-.5-1.9 1-2-1.2-2.5-.3-2.9-.7-1.5-.4-2zm28.1 64.2l-1.7 1.1-2-1.9 1.3-2.2 1.5-1.4zm-11.3-1.2l-.3 1.9-1.8-1.3-1.6-1.2 1.5-2 1.9 1zm-31.4 5.4l-1.6-.6 1.9-2.7 2 0-.5 2.4zm12.7-67.7l-.4 2.7-1.4-.6-.5-3.1 2 0zm-12.8 60.3l-1.6-1.3-.9-1.8 1.3-.8 1.3 1.9zm82.8-48.4l-1.6-.1 1.5-1.4zm-83.7 79.3l-1.5 0-.9-1.5 .6-1.7 2.5-1.6 6.2-1.1 3.4 1.1 .3 1.5-1.2 2-2.9 1.1-2.2 .4zM360.5-30l-2.3 5.3-5.7 6.7-.7 1.6-.5 1.8-1.4 2.9-.8 4.1-1.7 1.7-1.5 4.3-4.7 6.5-1.2 2.3-3.7 3.6-4 5-5 4.5-1 1.8-1.9 2.1-2.1 3.1-3.1 3.1-.7 2.2-1 1.4-2.3 1-1.6 1.3-5.2 8.1-.7 1.4-3.5 4.3-2 3.2-3.2 1.9-3.4 2.7-8.2 4.8-2.3 1.8-4.5 2.2-1.9 0-3.9 1.1-2.6 1.2-1.5-.6-.8-1.8-2 .2-2.2-1.8-2 0-1.4-.8-2.7 .3 .9-7.2-.2-1.5-1.2 1.3-3.2 2.4-2.5 .3 .6-1.5 1.8-2.1-3.2 .3-1.2 1-3.4 4-2 3.4-1.6 .9-.8 1.5-1.4 1.3-2-.5-4-.9 1 3.2-1.9 3.9-1.1-1.1-1.3-2.2 .6-1.8-.8-2.3-1.4-.6 1.2-1.5 3.5-.9 2.2-.4 2.1-.2 1.2-1.4 .2-1.7 1.5-2 .7-2.3 .6-1.6 .4-1.9-1-1.6 .2-2.9 1-7.2-.6-9.5-.3-2.6-1-3.3-.1-1.9 1.5-1.2 2.1-.1 3.3-1 2-1.9 1.3-2.4 2.2-1.9 1.6 .7 2.2 1.1 1.5 .6 2.6 1 2.6 .9 1.7 .7 2.4 .8 1.4 .7 2.7-1.9-.2-1.8 .4-2 1.2-3.5 1.2-1 2.5-1.1 .3-2 .6-2.1 1-1.7 1.5-1.2 1-2.2-.1-1.5 1.9-1.6 .7-1.7 .3-2.5 1.2-3.7 1-1.9 .3-3 .5-1.8 1.1-2.4 .8-2.5-.2-2.2 1.4-1.5 1.7-1.2 2.2-.8 2.2-2.6zm48.1 0l 1.3 2 1.7 1.1 1.2 1.4 1 1.9 1.5 4.5 1.4 3.1 2 .6 1.9 .2 1.5 4.3 .8 3.4-.7 3.6-.2 2.4-.6 1.8-.4-3.9-.9-2.8-.4-2.3-1.1-1.6-3.4-.5-3-.1-1.3-1.3-1.6-.8-2.1 1.6-.9 1.9-.7 1.9-.5 2.1-1.1 5.6-.7 1.8-.9 1.8-1.8-1.9-.5-1.5-.3-1.7-1.5-5.6 .2-5 1.7-6.9 .3-2.3-.4-2.1-.6-2-.5-4zm129.5 0l-1.5 1.8-1.5-.6 1.9-1.1zm-27.4 29.3l-2 1.3 1.1-5.3 1.7-.9 1.9-3.3 4.3-4.3 3.3-.6-3.8 4.6-.3 1.6-1.7 2-2.2 1.7zm-14.5 8.5l-2.5 1.8-2.1 .9-3.2 3.3-1.2 1.8-1.7 .9-1.9-.2-.5 1.9-3.7 4.7-1.3 2.7-1.5 .6-2.6 2.9 .3-2.3 2.6-3.3 0-2.2 1.1-1.9 2.4-2.1 1.6-2.6 1.3-.8 1.4-2.1 1.5-.9-.3-1.5 .5-1.8 2.2 2.3 3.7-.9 3.6-4.5 1.2-.9 1.6 0 .1 2 .1 1.8zm-23.4 34.9l-1.5 .2 2.9-2.7zm-9-14.5l 2.3 1.2 3-.6-.6 1.4-2.9 2.2-1.8 .5-3.4 3.6-1.9 3.6-2.4 2.1-.2 3.7-1.8-1.3-.3-1.5 3.1-4.1 1.1-1.6 1.3-2.6 1.1-1.7 2-4.8zM192.2 146.3l-1.8 1.9-1.1 2.1-2 1.6-3.3 .2-1.9-.3-3.2-.5-4.5-.5-2 0-2.7 .9-1.3 1.3-1.1 1.3-2.3 2.3-1.5 1.1-.2 1.8-1.6 .4-3-2-2.8 .7-1.6 1.6-.7-2.7-1.8-.3-2.4-2.7-1.7 1.2-1.7 1.9-2.4 1.4-1.9-2.5-3.2-1.2-1.7-1.3 3.6-1.7-3-1.3-1.3-.8-2.1-.1 1.9-2.4 .4-2.3 1.8-2.6 1.7-1.3 4.1-1.7 1.8-.1 2.1 .2-1.9-1.5-1.9-.2-1.9-1.5 5.1-9.3-.2-2.9 .1-2-2.7-1.6-4.4-3-1.3-1.4-1 2.1-1.6 .5-.2-2.1-.5-1.6-2.1-1.9-.1-2.7 .5-2.1 1.7-1.4 3.9-2.3 1.1-1.1 2.1-1.3 1.7 .1 1.3-1.5 1.9-.6 2.1-.9 1.6-.1 2.1-1.4 1.7-.5 1.5-1.6 2.3-.3 1.8 0 1.4-1.2 1.4-2 1.9-1 1.3-1.6 1.5-1.8 1.7-1.3 .7-2 .8-1.9 2.1-1.8 2.3-.9 1.7-.2 1.5 1.8 .8 1.8 .6 1.6 3.5 1.4 1.5 .2 2.4 1.1 3.6 0 1.9 1.1 1.4 .7 1.9-2.2 .7-2-1.4-2.1-.6-1.4-.6-1.6-.5-2.3 2-1 2.3-.1 1.7 .5 3.1 .1 1.9-.2 2.6 .3 2.5-1.9 2-1.4 .5-1.9 1.6-1.9 1.7-.3 1.4 1.2 1.3-.9 1.8-.7 .6-2.6 .6-2 1.4-3.7 .4-1.5 1.8 0 1.5 .1 .9 1.3 1.4 1-.2 2.6 1.4 2.4 1.3 1.2 1.4 2.2 .8 1.3 .5 1.9-1.4 .6-1.7-.4-2.2 1.7-2.3 2.2-1.8 .9-2.4 2.8-.9 1.8-1.9 1.8-1.4 2.2-.2 2.1 1 2.2-.1 1.8-1.1 3.6 .1 3.9-.7 1.4-5.9 2.2-1.5 1.2-2.4 3.3-2.7 1-1.7 1.3-2.3 .6-1.7 2.3-1.6 1.2-1.9 .7-1.5 .9-3.1-.3-2.3 .6-1.7 1.8-4.9 1.9-.8 1.6 0 2.8-.2 2-.6 1.7-1.6-.1-.8 1.5 0 1.8 1.5 .8 1.3 .8 1.8 .6 1.2 1 2.6 4.1 2.2 1.9 1.8 1.6 1.1 1.5zM38.8-30l-1 2.3-1.5 .8-2.7 .6-2.5 1.3-1.9 1.2-2-.2-1.5 .1-3.2-.3-4.2-.7-2.2-1.5-2.6-.1-1.2 1.3-1.8 1.9-2.4 1.3-1.9 .8-1.6 1.2-2.4 .6-3 1.1-1.7 .8-2-.5-2.7-1.4-3.3-1.3-4.3-2.8-1.3-1.2-.7-2.2-.9-1.3-1.7-.6-2.4-.7zm-64.3 0l-1.8 .9-1.4 1.1-1.2 1.1-.1-3.1zM-20.7 406.1l-1.8 .7 .4-1.9zm87.2-129.5l-1.5 .4-4.2-2.5-2.8-2.5-1.5-2.6 2-.5 2 1.3 1.1 1.8 4.2 3.2zm2.9 32.1l-2.3-1.1-2.3-.6-.5-2.8 2.4 .5 2.8 1.9zm-3 5.5l-1.4-1.2 1.4 .7zm-54.3 78.1l-1.5 .7-.6-1.8 .2-2 1.7-1 .9 1.5-.8 1.6zm33.5-48.6l-1.6 .2-.4-1.5 1.5-1.2zm-75.6-370.5l 1.3-1.2 1.4-1.1 1.8-.9 3 0 3.1 1.2 1.7 .6 .9 1.3 .7 2.2 1.3 1.2 4.3 2.8 1.9 .8 3.4 1.6 1.7 .9 2.7-.9 2.1-.9 2.4-.4 2.5-1.6 1.9-.8 2.4-1.3 1.3-1.1 1-1.7 2-.5 3.5 1.7 3.5 .6 3.9 .4 1.5-.1 2 .2 1.9-1.2 2.5-1.3 1.7-.6 2.5-.8 1-1.9 259.9-.4-1.4 1.8-1.6 1.5-2 .3-1.7 1.5-.9 1.9 .5 2.7-1.8 2.9-.7 2-.4 3.4-1 1.9-1.4 2.3 .3 2.7-.6 2.4-1.7 1.2-.6 2.4-1 2.2-1.5 1.2-1 1.7-.6 2.1-.3 2-1.9 1-1.8 1.1-1.2 3.5-.4 2 .2 1.8-1.6 1.1-1.8 .5-2.3-.9-2.5-1-2.6-.9-2.6-1-1.5-.6-2.2-1.1-1.6-.7-.9 1.2-2 2-2 2.4-3.2 1.4-2.8 .3-1.5 1.2 .1 1.9 .7 2 .6 3.9 1.3 8.2-1.8 7.4-.1 2.7 .3 1.6 .6 2.4-.9 2.4-.7 2.3-1.1 1.5-.6 2.2-1.2 1.4-2.1 .2-2.2 .4-2.2 .3-2 1 .9 1.7 .8 2.3-2-.4-1.3-1.2-1.4-2.4 .2-2.6-1.4-1-.9-1.3-1.5-.1-1.8 0-.4 1.5-1.2 2.3-.8 3.4-.6 2.6-1.8 .7-1.3 .9-1.4-1.2-1.7 .3-1.6 1.9-.5 1.9-2 1.4-1.9 1.3-1.9 .5-3.2 0-3.1-.1-1.7-.5-2.3 .1-1.7 .3-.4 1.8 1.2 2.8 .6 1.4 1.4 2.1-.7 2-1 1.4-1.4 .7-1.4-1.4-5-.3-1.7-.5-2.2-.8-2.2-1-1.9-1-.6-1.8-.9-2.2-1.5-.9-1.9 1-3 1.3-1.3 2.8-.7 2-1.7 1.3-1.5 1.8-1.3 1.6-1.9 1-1.4 2-1.4 1.2-1.8 0-2.3 .3-1.3 1.2-1.9 .9-2.1 1.4-1.6 .1-2.1 .9-1.9 .6-1.3 1.5-1.7-.1-2.1 1.3-1.1 1.1-3.9 2.3-1.7 1.4-.7 2-1.7 1.4-2.7 1.3-5.4-.5-1.5-1.4-1.4 1.8-3.6-.1-2.1 1.2-3.1-.2-1.3 .9-1.9 .1-8.6 3.5-2 1.7-2 2-1.4 1-2.1 .8-2 .6-1.9-.6-.5 2.3-2.6 .8-3.2-.1-1.4 .6-1.6-1.2 .2-2.2 2.5-.4 7-1.9-.4-2.4 2.5-2.2-3.7-1.2-2.4-.5-.6-1.7-.2-1.9 2.4-1.2 1.8 0-.2-2.5 .9-1.7 4.8-1.4 1.4-1.7 2-1.5 4-3.9 1.5-2.7-.9-2.3-.3-1.8-3.6-3.9 .1-2.7-1.4 1.8-2.7 .2-6.1-2.3-1.6 .9-1.6 1.7-1.5 1.1-2.6 1.5-5.8 6.3-1.8 .3-8.7 2.8-4.3 .9-3.7 2.4-1.4 1.7-1.4 1.8-1.1 3-3.6 3.1-2.2 .7-2.5-.3-1.9-.8-2.6 .7-2.9 .4-1.7-3-1.5-1-2.8 .1-1.5 .9-3.9 5.1-1.6 3 .3 5.7 1.3 2.6 3.3 3.5 7.8 3.5 2-.2 2.1 .4 1.9 2.1 .7 3.1-.2 1.9 .4 2.4-1.8 .9-1.1 2.8-.7 3.3 2 3.1 2.5 1.9 2.5 .7 5 .4 2.4-1.6 .3-2 4.9-2.1 2.9-2.1-.1-1.5 7.8-1.4 4.3 3 2.2 3 2.6 .9 1.7 1.6 1.9 1.5 2.8 .6 2.3 .6 1.8-1.5 1.5 1.8 2.5 1.5 2.5 .3 1.7-.1-.8 2.2-.2 2.8-2.6 1.9 1 1.5-1.3 1.6-2.1 1.4-1.6-.6-.3-1.7-2.3-1.3-2-.1-4.6 1.8-4.4 1.3-4.6 .8-1.6 .7-2.7-1-.3 2-.1 1.9-1.9-.6-1.9 2.1-.6 3.5-2.9 .7-2.2 .7-.8-1.3 .5-1.5-2.5-.8-1.3 .9 .6 2.8 1.5 1-1.3 .8-2.8 1-1.7 2.2-1.3 .8-1.9 1.2-1.6 .3-2.2 2-1.8 2-1.8 .8-1.9 3.6-2.6 1.6-1.4 3.1 .2 2.2 2.4 .4 3.2 4.2 2.7 2.3 3 1.5 3.4 3.3 1 1.2 .5 2.3 .6 6.4 .7 3.2-.1 1.7 1.3 3.3 1.1 5.5 1.5 4.8-.1 3.6-1.1 1.5-.2 2 1.9 2.4 4.8 3.1 1.5 2-.5 3.3 1.3 2 2.8 2 1.1 1.4 1.2 2.1 .1 1.7-.2 2.4-1.8-.3-6.5-4.3-3.5-.3-2.8-1.1-2.6-3.8-2.1-1.4-2.2-.9-6.2 1.8-1.9-.3 1.8 1.5 2.8-.4 2.8-.9 3.5 1.3 .7 3.6 2.4 1.8 1.9 1 2.2 2.3 2 3.3 4.8 4.2 1.7 3.6 .5 2.2 .3 3-2 .6-1.6-.1-2.6 0-2.1 .7-2.2 1.5-5.7 2-1.4 1.6-.9 1.4-1.4 .6-3.3-1.3-3.1-.5-3.8 1.5 1.7 1 2.7-.7 1.8 3.9 4.8 .3 4.9-2.2 1.6 .3 1.4 .7 1.4 1.4 3.5 5.7 2.3 .9 2.1 1.6 2.3 .8-3.3 1.4-4.6 3.3-1.9 .6-1.4 .9 3.3 0 2.6-1.5 2.1 .3 .1 2.4-1.9 7.1-2-2.3-2.3-.6-2.1-.3-1.8 1.9 3.4 3-.7 1.9-1.7-.6 1.9 2-.8 1.5-2.2 .8-.9 1.4 .7 2.6 .7 3.3-.1 1.5-1.6-.9-3.1 1.4-2.1-2.7-2.2 .7-1.5 2.5-1.7 2.2-2.7 .1 .1 1.6-3.2 3.4-.7 2.1-1.5 .9 .4 2.1-.6 1.4-1.5 1.7-1.4 1-1.8 1.8-2.1 .8-3.1 3.8-1.1 2-.5 2.2-2.4 1.3-1.5-.7 .2-1.5-.9-1.3 .4-2.2-1.2 1.3-2.2 .2-.6 2.5 1.5 .5 .9 1.5 .5 2 .6 1.8-1.7 1.2-2 .9-2.7 1.8-2.1 1.1-1.6-.3-2.3-1.5-1.7-.6 1.8 3.4 2.7 .9 1.7-.9 2.1 .5 .3 1.9-.9 1.8-1.6 2.3-.5 2.1 1 3.4-.8 1.3-1.5-1.1-1.2-1.3-1.5 0-1.4-.7-1.5 0-.5 1.9 1.1 1.3 .6 1.6-4.7-.7-2.4 1.6 .4 2.6-1.1 1.3-1.7 .1-2.2 .8-.1 2.2-1.6 2.3-1.8 .5-2.7-1-2.2 .2-1.6-1.5-2-.4-1.5 1.1-.4 1.6-2-.4-.6 1.6 2.6 .9 .1 2.8-3.2 2.2-1.5 1.7-1.5-.3z"],perimeter:c1(U1),fade:[270,220,240]}},Me=`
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
`;t1("r",Object.freeze(Object.defineProperty({__proto__:null,RegionDach:fe},Symbol.toStringTag,{value:"Module"})))})}}));
