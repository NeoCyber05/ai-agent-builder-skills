System.register(["./runtime.js"],(function(Q,qt){"use strict";var s,e;return{setters:[be=>{s=be.r,e=be.j}],execute:(function(){const be=["0s","-7.33s","-14.66s"];function lt({className:a,label:l="A Grok tile with data nodes orbiting around it"}){const r="ui-eo"+s.useId().replace(/[^a-zA-Z0-9_-]/g,"");return e.jsxs("div",{className:["ui-eo",a].filter(Boolean).join(" "),role:"img","aria-label":l,children:[e.jsx("style",{href:"ui-enrichment-orbit",precedence:"default",children:nt}),e.jsxs("svg",{className:"ui-eo-art",viewBox:"0 0 320 240","aria-hidden":"true",children:[e.jsxs("defs",{children:[e.jsxs("filter",{id:`${r}-tile`,x:"-30%",y:"-30%",width:"160%",height:"160%",children:[e.jsx("feGaussianBlur",{in:"SourceAlpha",stdDeviation:"4",result:"dropBlur"}),e.jsx("feOffset",{in:"dropBlur",dx:"0",dy:"3",result:"dropOffset"}),e.jsx("feFlood",{className:"ui-eo-drop",floodColor:"#000000",floodOpacity:"0.06",result:"dropColor"}),e.jsx("feComposite",{in:"dropColor",in2:"dropOffset",operator:"in",result:"dropShadow"}),e.jsx("feOffset",{in:"SourceAlpha",dx:"0",dy:"-4",result:"alphaUp"}),e.jsx("feComposite",{in:"SourceAlpha",in2:"alphaUp",operator:"out",result:"sliver"}),e.jsx("feFlood",{className:"ui-eo-sliver",floodColor:"#EAECEF",floodOpacity:"1",result:"innerColor"}),e.jsx("feComposite",{in:"innerColor",in2:"sliver",operator:"in",result:"innerShadow"}),e.jsxs("feMerge",{children:[e.jsx("feMergeNode",{in:"dropShadow"}),e.jsx("feMergeNode",{in:"SourceGraphic"}),e.jsx("feMergeNode",{in:"innerShadow"})]})]}),e.jsxs("filter",{id:`${r}-node`,x:"-60%",y:"-60%",width:"220%",height:"220%",children:[e.jsx("feGaussianBlur",{in:"SourceAlpha",stdDeviation:"2.5",result:"dropBlur"}),e.jsx("feOffset",{in:"dropBlur",dx:"0",dy:"2",result:"dropOffset"}),e.jsx("feFlood",{className:"ui-eo-drop",floodColor:"#000000",floodOpacity:"0.07",result:"dropColor"}),e.jsx("feComposite",{in:"dropColor",in2:"dropOffset",operator:"in",result:"dropShadow"}),e.jsx("feOffset",{in:"SourceAlpha",dx:"0",dy:"-3",result:"alphaUp"}),e.jsx("feComposite",{in:"SourceAlpha",in2:"alphaUp",operator:"out",result:"sliver"}),e.jsx("feFlood",{className:"ui-eo-sliver",floodColor:"#EAECEF",floodOpacity:"1",result:"innerColor"}),e.jsx("feComposite",{in:"innerColor",in2:"sliver",operator:"in",result:"innerShadow"}),e.jsxs("feMerge",{children:[e.jsx("feMergeNode",{in:"dropShadow"}),e.jsx("feMergeNode",{in:"SourceGraphic"}),e.jsx("feMergeNode",{in:"innerShadow"})]})]}),e.jsxs("linearGradient",{id:`${r}-comet`,children:[e.jsx("stop",{offset:"0%",stopColor:"#FF6B5C",stopOpacity:"0"}),e.jsx("stop",{offset:"22%",stopColor:"#FFB89E",stopOpacity:"0.9"}),e.jsx("stop",{offset:"50%",stopColor:"#C8A8E5",stopOpacity:"0.9"}),e.jsx("stop",{offset:"78%",stopColor:"#A8B5FF",stopOpacity:"0.9"}),e.jsx("stop",{offset:"100%",stopColor:"#A8B5FF",stopOpacity:"0"})]})]}),e.jsxs("g",{className:"ui-eo-rings",fill:"none",stroke:"#E4E7EC",strokeWidth:"1.2",children:[e.jsx("circle",{cx:"160",cy:"120",r:"56",strokeOpacity:"0.45"}),e.jsx("circle",{cx:"160",cy:"120",r:"80"})]}),e.jsx("g",{className:"ui-eo-spin",children:e.jsx("path",{fill:"none",stroke:`url(#${r}-comet)`,strokeWidth:"1.6",strokeLinecap:"round",d:"M114.1 54.5 A80 80 0 0 1 205.9 54.5"})}),e.jsx("g",{className:"ui-eo-spin ui-eo-reverse",children:e.jsx("path",{fill:"none",stroke:`url(#${r}-comet)`,strokeWidth:"1.6",strokeLinecap:"round",d:"M120.4 80.4 A56 56 0 0 1 199.6 80.4"})}),e.jsx("rect",{className:"ui-eo-tile",x:"134",y:"94",width:"52",height:"52",rx:"12",fill:"#FFFFFF",stroke:"#E4E7EC",strokeWidth:"0.5",filter:`url(#${r}-tile)`}),e.jsx(ct,{x:147,y:107,size:26}),be.map(y=>e.jsx("g",{className:"ui-eo-orbit",style:{animationDelay:y},children:e.jsxs("g",{className:"ui-eo-upright",style:{animationDelay:y},children:[e.jsx("circle",{className:"ui-eo-tile",cx:"160",cy:"40",r:"17",fill:"#FFFFFF",stroke:"#E4E7EC",strokeWidth:"0.5",filter:`url(#${r}-node)`}),e.jsx("g",{transform:"translate(154 34) scale(0.0288)",className:"ui-eo-icon",fill:"#6B6F76",fillOpacity:"0.55",children:e.jsx("path",{d:"M278 88C278 115.614 300.386 138 328 138H366C393.614 138 416 160.386 416 188V228C416 255.614 393.614 278 366 278H328C300.386 278 278 300.386 278 328V366C278 393.614 255.614 416 228 416H188C160.386 416 138 393.614 138 366V328C138 300.386 115.614 278 88 278H50C22.3858 278 0 255.614 0 228V188C0 160.386 22.3858 138 50 138H88C115.614 138 138 115.614 138 88V50C138 22.3858 160.386 0 188 0H228C255.614 0 278 22.3858 278 50V88ZM140 226C140 253.614 162.386 276 190 276H226C253.614 276 276 253.614 276 226V190C276 162.386 253.614 140 226 140H190C162.386 140 140 162.386 140 190V226Z"})})]})},y))]})]})}const nt=`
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
`,ct=({x:a,y:l,size:r})=>e.jsxs("svg",{x:a,y:l,width:r,height:r,viewBox:"0 0 33.4 32",overflow:"visible",children:[e.jsx("path",{className:"ui-eo-mark",fill:"#171717",d:"M12.8734 20.5407L23.9549 12.3506C24.4982 11.9491 25.2747 12.1057 25.5336 12.7294C26.896 16.0185 26.2873 19.9712 23.5766 22.6851C20.866 25.3989 17.0944 25.9941 13.6471 24.6386L9.88123 26.3843C15.2826 30.0806 21.8416 29.1665 25.9403 25.0601C29.1914 21.8051 30.1983 17.3683 29.2568 13.3673L29.2653 13.3758C27.9 7.49809 29.601 5.14871 33.0853 0.344576C33.1677 0.230667 33.2502 0.116757 33.3327 0L28.7476 4.59055V4.57631L12.8706 20.5436"}),e.jsx("path",{className:"ui-eo-mark",fill:"#171717",d:"M10.5867 22.5312C6.70979 18.8234 7.37821 13.0852 10.6862 9.77618C13.1323 7.3271 17.14 6.32755 20.6385 7.79698L24.3959 6.05986C23.719 5.57005 22.8514 5.04322 21.8559 4.67301C17.3562 2.81914 11.969 3.7418 8.31115 7.40114C4.79271 10.9238 3.68626 16.3402 5.58628 20.9621C7.0056 24.4164 4.67893 26.8597 2.3352 29.3259C1.50465 30.2001 0.67126 31.0744 0 31.9999L10.5838 22.534"})]});Q("e",Object.freeze(Object.defineProperty({__proto__:null,EnrichmentOrbit:lt},Symbol.toStringTag,{value:"Module"})));const ut=[{cx:115,cy:93,r:43},{cx:163,cy:111,r:39},{cx:156,cy:155,r:31},{cx:107,cy:155,r:35},{cx:72,cy:126,r:34}],Ee={x:80,y:100,width:80,height:65},L={y:106,w:18,h:31,left:96.5,right:127.5},fe=120,ze=120,dt=180,Le=[{x:0,y:0},{x:-1,y:.05},{x:1,y:-.05},{x:0,y:0},{x:.65,y:-.55},{x:-.7,y:.35}],ue=(a,l,r)=>`translate(${a} ${l}) ${r} translate(${-a} ${-l})`,ye=({offset:a,color:l,opacity:r})=>e.jsx("stop",{offset:a,style:{stopColor:`var(--ui-fc-${l})`,stopOpacity:r}});function ht({background:a=!0,color:l="blue",followPointer:r=!0,className:y,label:E="A frosted white cloud with eyes that floats, looks around and blinks"}){const v=s.useId().replace(/[^a-zA-Z0-9_-]/g,""),t=h=>`fc${v}-${h}`,d=s.useRef(null),m=s.useRef(null),w=s.useRef(null),k=s.useRef(null),S=s.useRef(null),z=s.useRef(null),Z=s.useRef(null),O=s.useRef(null);s.useEffect(()=>{const h=d.current;if(!h)return;const $=window.matchMedia("(prefers-reduced-motion: reduce)").matches,n={x:0,y:0,vx:0,vy:0},x={x:0,y:0},M={p:0,v:0};let P=!1,W=1.2,ee=1.8,V=-1,te=!1,ie=-1,N=0,G=0,g=0;const H=(i,o=.16)=>i<0||i>o?1:1-.9*Math.sin(i/o*Math.PI),I=()=>{const i=$?0:Math.sin(g*1.1)*5,o=$?0:Math.sin(g*1.1+Math.PI/2)*.012,T=1+o-M.p*.12,le=1-o+M.p*.1;m.current?.setAttribute("transform",`translate(0 ${i.toFixed(2)}) ${ue(fe,dt,`scale(${le.toFixed(4)} ${T.toFixed(4)})`)}`),w.current?.setAttribute("transform",`translate(${(n.x*4).toFixed(2)} ${(n.y*2).toFixed(2)}) ${ue(fe,ze,`rotate(${(n.x*2.5).toFixed(2)}) scale(${(1-Math.abs(n.x)*.025).toFixed(4)} 1)`)}`),k.current?.setAttribute("transform",`translate(${(n.x*12).toFixed(2)} ${(n.y*7).toFixed(2)})`),Z.current?.setAttribute("transform",`translate(${(-n.x*7).toFixed(2)} ${(-n.y*3).toFixed(2)})`);const K=V<0?1:Math.min(H(g-V),te?H(g-V-.26):1),ne=H(g-ie,.34),J=L.y+L.h/2;S.current?.setAttribute("transform",ue(L.left+L.w/2,J,`scale(1 ${K.toFixed(3)})`)),z.current?.setAttribute("transform",ue(L.right+L.w/2,J,`scale(1 ${Math.min(K,ne).toFixed(3)})`));const U=(i+5)/10;O.current?.setAttribute("transform",ue(fe,210,`scale(${(1-U*.12).toFixed(3)} 1)`)),O.current?.setAttribute("opacity",(.34-U*.1).toFixed(3))},Y=i=>{const o=Math.min(.05,(i-(G||i))/1e3);if(G=i,g+=o,!P&&g>W){const T=Le[Math.floor(Math.random()*Le.length)];x.x=T.x,x.y=T.y,W=g+1.4+Math.random()*2.2}g>ee&&(V=g,te=Math.random()<.25,ee=g+2.4+Math.random()*3),n.vx+=((x.x-n.x)*70-n.vx*13)*o,n.vy+=((x.y-n.y)*70-n.vy*13)*o,n.x+=n.vx*o,n.y+=n.vy*o,M.v+=(-M.p*220-M.v*9)*o,M.p+=M.v*o,I(),N=requestAnimationFrame(Y)},q=()=>{N||$||(G=0,N=requestAnimationFrame(Y))},X=()=>{cancelAnimationFrame(N),N=0},se=new IntersectionObserver(([i])=>i.isIntersecting?q():X());se.observe(h);const oe=i=>{if(!r)return;const o=h.getBoundingClientRect();P=!0,x.x=Math.max(-1,Math.min(1,((i.clientX-o.left)/o.width-.5)*2.4)),x.y=Math.max(-1,Math.min(1,((i.clientY-o.top)/o.height-.5)*2.4))},re=()=>{P=!1,x.x=0,x.y=0,W=g+1.2},f=()=>{M.p=.9,M.v=0,ie=g+.12,$&&(q(),window.setTimeout(X,1200))};return h.addEventListener("pointermove",oe),h.addEventListener("pointerleave",re),h.addEventListener("pointerdown",f),I(),()=>{X(),se.disconnect(),h.removeEventListener("pointermove",oe),h.removeEventListener("pointerleave",re),h.removeEventListener("pointerdown",f)}},[r]);const _=ut.map((h,$)=>e.jsx("circle",{...h},$)),F=(h,$,n)=>{const x={x:h,y:L.y,width:L.w,height:L.h,rx:L.w/2};return e.jsxs("g",{ref:$,children:[e.jsx("rect",{...x,x:h-1.5,y:L.y-1,width:L.w+3,height:L.h+3,rx:L.w/2+1.5,className:"ui-fc__eye-drop",filter:`url(#${t("edge")})`}),e.jsx("rect",{...x,fill:`url(#${t("hole")})`}),e.jsx("clipPath",{id:t(`clip-${n}`),children:e.jsx("rect",{...x})}),e.jsx("rect",{...x,y:L.y+2.5,className:"ui-fc__eye-shade",fill:"none",strokeWidth:"5",filter:`url(#${t("edge")})`,clipPath:`url(#${t(`clip-${n}`)})`})]})};return e.jsxs("div",{ref:d,className:["ui-fc",y].filter(Boolean).join(" "),"data-bg":a||void 0,"data-color":l,role:"img","aria-label":E,children:[e.jsx("style",{href:"ui-frost-cloud",precedence:"default",children:ft}),e.jsxs("svg",{viewBox:"0 0 240 240","aria-hidden":"true",children:[e.jsxs("defs",{children:[e.jsxs("filter",{id:t("goo"),x:"0",y:"0",width:"240",height:"240",filterUnits:"userSpaceOnUse",children:[e.jsx("feGaussianBlur",{stdDeviation:"3.5"}),e.jsx("feColorMatrix",{values:"1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 28 -12"})]}),e.jsx("filter",{id:t("soft"),x:"0",y:"0",width:"240",height:"240",filterUnits:"userSpaceOnUse",children:e.jsx("feGaussianBlur",{stdDeviation:"12"})}),e.jsx("filter",{id:t("halo"),x:"0",y:"0",width:"240",height:"240",filterUnits:"userSpaceOnUse",children:e.jsx("feGaussianBlur",{stdDeviation:"9"})}),e.jsx("filter",{id:t("edge"),x:"0",y:"0",width:"240",height:"240",filterUnits:"userSpaceOnUse",children:e.jsx("feGaussianBlur",{stdDeviation:"1.6"})}),e.jsx("filter",{id:t("shade"),x:"0",y:"0",width:"240",height:"240",filterUnits:"userSpaceOnUse",children:e.jsx("feGaussianBlur",{stdDeviation:"5"})}),e.jsxs("g",{id:t("shape"),filter:`url(#${t("goo")})`,children:[_,e.jsx("rect",{...Ee})]}),e.jsx("mask",{id:t("mask"),maskUnits:"userSpaceOnUse",x:"0",y:"0",width:"240",height:"240",children:e.jsx("use",{href:`#${t("shape")}`,fill:"#fff"})}),e.jsxs("linearGradient",{id:t("frost"),x1:"0",y1:"50",x2:"0",y2:"192",gradientUnits:"userSpaceOnUse",children:[e.jsx(ye,{offset:0,color:"white"}),e.jsx(ye,{offset:1,color:"frost",opacity:.97})]}),e.jsxs("linearGradient",{id:t("hole"),x1:"0",y1:"0",x2:"0",y2:"1",children:[e.jsx(ye,{offset:0,color:"hole-1"}),e.jsx(ye,{offset:1,color:"hole-2"})]})]}),e.jsx("ellipse",{ref:O,className:"ui-fc__shadow",cx:fe,cy:"210",rx:"54",ry:"7",filter:`url(#${t("shade")})`}),e.jsx("g",{ref:m,children:e.jsxs("g",{ref:w,children:[e.jsx("use",{href:`#${t("shape")}`,className:"ui-fc__halo",filter:`url(#${t("halo")})`}),e.jsx("use",{href:`#${t("shape")}`,className:"ui-fc__edge",filter:`url(#${t("edge")})`}),e.jsxs("g",{mask:`url(#${t("mask")})`,children:[e.jsx("rect",{width:"240",height:"240",fill:`url(#${t("frost")})`}),e.jsxs("g",{filter:`url(#${t("soft")})`,className:"ui-fc__tint",transform:`translate(-6 18) ${ue(fe,ze,"scale(0.84 0.78)")}`,children:[_,e.jsx("rect",{...Ee})]}),e.jsx("ellipse",{ref:Z,cx:"108",cy:"78",rx:"34",ry:"14",fill:"#fff",opacity:"0.75",filter:`url(#${t("shade")})`})]}),e.jsxs("g",{ref:k,children:[F(L.left,S,"l"),F(L.right,z,"r")]})]})})]})]})}const ft=`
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
`;Q("f",Object.freeze(Object.defineProperty({__proto__:null,FrostCloud:ht},Symbol.toStringTag,{value:"Module"})));const pt=360;function gt({className:a,label:l="A chat with three unanswered messages marked as read"}){const r=s.useRef(null),[y,E]=s.useState(0),[v,t]=s.useState(!1);return s.useEffect(()=>{const d=r.current;if(!d)return;const m=new IntersectionObserver(([w])=>{w.isIntersecting&&(t(!0),m.disconnect())},{threshold:.35});return m.observe(d),()=>m.disconnect()},[]),s.useEffect(()=>{const d=r.current;if(!d)return;const m=()=>E(d.clientWidth/pt);m();const w=new ResizeObserver(m);return w.observe(d),()=>w.disconnect()},[]),e.jsxs("div",{ref:r,className:["ui-gc",a].filter(Boolean).join(" "),role:"img","aria-label":l,children:[e.jsx("style",{href:"ui-ghosted-chat",precedence:"default",children:mt}),e.jsx("div",{className:"ui-gc-stage","aria-hidden":"true","data-play":v||void 0,style:{transform:`scale(${y})`,visibility:y>0?"visible":"hidden"},children:e.jsxs("div",{className:"ui-gc-content",children:[e.jsx("span",{className:"ui-gc-status",children:"No new messages"}),e.jsxs("div",{className:"ui-gc-bubbles",children:[e.jsx("div",{className:"ui-gc-bubble",children:e.jsx("span",{children:"Hi team!"})}),e.jsx("div",{className:"ui-gc-bubble",children:e.jsx("span",{children:"Are you by any chance looking for a recruiter?"})}),e.jsx("div",{className:"ui-gc-bubble ui-gc-bubble-last",children:e.jsx("span",{className:"ui-gc-alert",children:"Hello?"})}),e.jsx("span",{className:"ui-gc-read",children:"Read"})]}),e.jsx("div",{className:"ui-gc-bubble ui-gc-reply",children:e.jsx("span",{children:"👎"})})]})})]})}const mt=`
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
`;Q("g",Object.freeze(Object.defineProperty({__proto__:null,GhostedChat:gt},Symbol.toStringTag,{value:"Module"})));const xt=[{cx:115,cy:93,r:43},{cx:163,cy:111,r:39},{cx:156,cy:155,r:31},{cx:107,cy:155,r:35},{cx:72,cy:126,r:34}],Se={x:80,y:100,width:80,height:65},R={y:106,w:18,h:31,left:96.5,right:127.5},pe=120,Ne=120,bt=180,Oe=[{x:0,y:0},{x:-1,y:.05},{x:1,y:-.05},{x:0,y:0},{x:.65,y:-.55},{x:-.7,y:.35}],de=(a,l,r)=>`translate(${a} ${l}) ${r} translate(${-a} ${-l})`,ae=({offset:a,color:l,opacity:r})=>e.jsx("stop",{offset:a,style:{stopColor:`var(--ui-glw-${l})`,stopOpacity:r}});function yt({background:a=!0,color:l="orange",followPointer:r=!0,className:y,label:E="A glowing cloud with eyes that floats, looks around and blinks"}){const v=s.useId().replace(/[^a-zA-Z0-9_-]/g,""),t=h=>`gc${v}-${h}`,d=s.useRef(null),m=s.useRef(null),w=s.useRef(null),k=s.useRef(null),S=s.useRef(null),z=s.useRef(null),Z=s.useRef(null),O=s.useRef(null);s.useEffect(()=>{const h=d.current;if(!h)return;const $=window.matchMedia("(prefers-reduced-motion: reduce)").matches,n={x:0,y:0,vx:0,vy:0},x={x:0,y:0},M={p:0,v:0};let P=!1,W=1.2,ee=1.8,V=-1,te=!1,ie=-1,N=0,G=0,g=0;const H=(i,o=.16)=>i<0||i>o?1:1-.9*Math.sin(i/o*Math.PI),I=()=>{const i=$?0:Math.sin(g*1.1)*5,o=$?0:Math.sin(g*1.1+Math.PI/2)*.012,T=1+o-M.p*.12,le=1-o+M.p*.1;m.current?.setAttribute("transform",`translate(0 ${i.toFixed(2)}) ${de(pe,bt,`scale(${le.toFixed(4)} ${T.toFixed(4)})`)}`),w.current?.setAttribute("transform",`translate(${(n.x*4).toFixed(2)} ${(n.y*2).toFixed(2)}) ${de(pe,Ne,`rotate(${(n.x*2.5).toFixed(2)}) scale(${(1-Math.abs(n.x)*.025).toFixed(4)} 1)`)}`),k.current?.setAttribute("transform",`translate(${(n.x*12).toFixed(2)} ${(n.y*7).toFixed(2)})`),Z.current?.setAttribute("transform",`translate(${(-n.x*7).toFixed(2)} ${(-n.y*3).toFixed(2)})`);const K=V<0?1:Math.min(H(g-V),te?H(g-V-.26):1),ne=H(g-ie,.34),J=R.y+R.h/2;S.current?.setAttribute("transform",de(R.left+R.w/2,J,`scale(1 ${K.toFixed(3)})`)),z.current?.setAttribute("transform",de(R.right+R.w/2,J,`scale(1 ${Math.min(K,ne).toFixed(3)})`));const U=(i+5)/10;O.current?.setAttribute("transform",de(pe,210,`scale(${(1-U*.12).toFixed(3)} 1)`)),O.current?.setAttribute("opacity",(.34-U*.1).toFixed(3))},Y=i=>{const o=Math.min(.05,(i-(G||i))/1e3);if(G=i,g+=o,!P&&g>W){const T=Oe[Math.floor(Math.random()*Oe.length)];x.x=T.x,x.y=T.y,W=g+1.4+Math.random()*2.2}g>ee&&(V=g,te=Math.random()<.25,ee=g+2.4+Math.random()*3),n.vx+=((x.x-n.x)*70-n.vx*13)*o,n.vy+=((x.y-n.y)*70-n.vy*13)*o,n.x+=n.vx*o,n.y+=n.vy*o,M.v+=(-M.p*220-M.v*9)*o,M.p+=M.v*o,I(),N=requestAnimationFrame(Y)},q=()=>{N||$||(G=0,N=requestAnimationFrame(Y))},X=()=>{cancelAnimationFrame(N),N=0},se=new IntersectionObserver(([i])=>i.isIntersecting?q():X());se.observe(h);const oe=i=>{if(!r)return;const o=h.getBoundingClientRect();P=!0,x.x=Math.max(-1,Math.min(1,((i.clientX-o.left)/o.width-.5)*2.4)),x.y=Math.max(-1,Math.min(1,((i.clientY-o.top)/o.height-.5)*2.4))},re=()=>{P=!1,x.x=0,x.y=0,W=g+1.2},f=()=>{M.p=.9,M.v=0,ie=g+.12,$&&(q(),window.setTimeout(X,1200))};return h.addEventListener("pointermove",oe),h.addEventListener("pointerleave",re),h.addEventListener("pointerdown",f),I(),()=>{X(),se.disconnect(),h.removeEventListener("pointermove",oe),h.removeEventListener("pointerleave",re),h.removeEventListener("pointerdown",f)}},[r]);const _=xt.map((h,$)=>e.jsx("circle",{...h},$)),F=(h,$,n)=>{const x={x:h,y:R.y,width:R.w,height:R.h,rx:R.w/2};return e.jsxs("g",{ref:$,children:[e.jsx("rect",{...x,fill:`url(#${t("eye")})`}),e.jsx("clipPath",{id:t(`clip-${n}`),children:e.jsx("rect",{...x})}),e.jsx("rect",{...x,y:R.y+2.5,className:"ui-glw__eye-shade",fill:"none",strokeWidth:"5",filter:`url(#${t("edge")})`,clipPath:`url(#${t(`clip-${n}`)})`})]})};return e.jsxs("div",{ref:d,className:["ui-glw",y].filter(Boolean).join(" "),"data-bg":a||void 0,"data-color":l,role:"img","aria-label":E,children:[e.jsx("style",{href:"ui-glow-cloud",precedence:"default",children:vt}),e.jsxs("svg",{viewBox:"0 0 240 240","aria-hidden":"true",children:[e.jsxs("defs",{children:[e.jsxs("filter",{id:t("goo"),x:"0",y:"0",width:"240",height:"240",filterUnits:"userSpaceOnUse",children:[e.jsx("feGaussianBlur",{stdDeviation:"3.5"}),e.jsx("feColorMatrix",{values:"1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 28 -12"})]}),e.jsx("filter",{id:t("soft"),x:"0",y:"0",width:"240",height:"240",filterUnits:"userSpaceOnUse",children:e.jsx("feGaussianBlur",{stdDeviation:"7"})}),e.jsx("filter",{id:t("halo"),x:"0",y:"0",width:"240",height:"240",filterUnits:"userSpaceOnUse",children:e.jsx("feGaussianBlur",{stdDeviation:"9"})}),e.jsx("filter",{id:t("edge"),x:"0",y:"0",width:"240",height:"240",filterUnits:"userSpaceOnUse",children:e.jsx("feGaussianBlur",{stdDeviation:"1.6"})}),e.jsx("filter",{id:t("shade"),x:"0",y:"0",width:"240",height:"240",filterUnits:"userSpaceOnUse",children:e.jsx("feGaussianBlur",{stdDeviation:"5"})}),e.jsxs("g",{id:t("shape"),filter:`url(#${t("goo")})`,children:[_,e.jsx("rect",{...Se})]}),e.jsx("mask",{id:t("mask"),maskUnits:"userSpaceOnUse",x:"0",y:"0",width:"240",height:"240",children:e.jsx("use",{href:`#${t("shape")}`,fill:"#fff"})}),e.jsxs("linearGradient",{id:t("rim"),x1:"0",y1:"56",x2:"0",y2:"182",gradientUnits:"userSpaceOnUse",children:[e.jsx(ae,{offset:0,color:"rim"}),e.jsx(ae,{offset:1,color:"white"})]}),e.jsxs("radialGradient",{id:t("body"),cx:"120",cy:"108",r:"78",gradientUnits:"userSpaceOnUse",children:[e.jsx(ae,{offset:0,color:"body-1"}),e.jsx(ae,{offset:.6,color:"body-2"}),e.jsx(ae,{offset:1,color:"body-3"})]}),e.jsxs("linearGradient",{id:t("eye"),x1:"0",y1:"0",x2:"0",y2:"1",children:[e.jsx(ae,{offset:0,color:"white"}),e.jsx(ae,{offset:1,color:"eye"})]})]}),e.jsx("ellipse",{ref:O,className:"ui-glw__shadow",cx:pe,cy:"210",rx:"54",ry:"7",filter:`url(#${t("shade")})`}),e.jsx("g",{ref:m,children:e.jsxs("g",{ref:w,children:[e.jsx("use",{href:`#${t("shape")}`,className:"ui-glw__halo",filter:`url(#${t("halo")})`}),e.jsx("use",{href:`#${t("shape")}`,className:"ui-glw__edge",filter:`url(#${t("edge")})`}),e.jsxs("g",{mask:`url(#${t("mask")})`,children:[e.jsx("rect",{width:"240",height:"240",fill:`url(#${t("rim")})`}),e.jsxs("g",{filter:`url(#${t("soft")})`,fill:`url(#${t("body")})`,transform:`translate(0 2) ${de(pe,Ne,"scale(0.9 0.87)")}`,children:[_,e.jsx("rect",{...Se})]}),e.jsx("ellipse",{ref:Z,cx:"104",cy:"80",rx:"30",ry:"12",fill:"#fff",opacity:"0.32",filter:`url(#${t("shade")})`})]}),e.jsxs("g",{ref:k,children:[F(R.left,S,"l"),F(R.right,z,"r")]})]})})]})]})}const vt=`
/* Palette as variables – blue, or red-orange via data-color="orange" */
.ui-glw {
  --ui-glw-sky-top: #2475ea;
  --ui-glw-sky-bottom: #4ac8f5;
  --ui-glw-sky-light: rgba(110, 225, 255, 0.55);
  --ui-glw-white: #ffffff;
  --ui-glw-rim: #f4fcff;
  --ui-glw-body-1: #06a3ff;
  --ui-glw-body-2: #18b2ff;
  --ui-glw-body-3: #58cdff;
  --ui-glw-eye: #cdeeff;
  --ui-glw-eye-shade: rgba(30, 140, 230, 0.3);
  --ui-glw-halo: rgba(30, 150, 255, 0.2);
  --ui-glw-edge: rgba(20, 120, 240, 0.4);
  --ui-glw-shadow: rgba(10, 90, 200, 0.55);
  --ui-glw-ground: rgba(10, 80, 190, 0.4);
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
.ui-glw[data-color="orange"] {
  --ui-glw-sky-top: #e94135;
  --ui-glw-sky-bottom: #fa9842;
  --ui-glw-sky-light: rgba(255, 205, 150, 0.5);
  --ui-glw-rim: #fff9f5;
  --ui-glw-body-1: #f45434;
  --ui-glw-body-2: #fa7342;
  --ui-glw-body-3: #ffb175;
  --ui-glw-eye: #ffe8db;
  --ui-glw-eye-shade: rgba(230, 90, 50, 0.3);
  --ui-glw-halo: rgba(240, 100, 60, 0.2);
  --ui-glw-edge: rgba(220, 80, 40, 0.4);
  --ui-glw-shadow: rgba(170, 50, 20, 0.5);
  --ui-glw-ground: rgba(150, 30, 10, 0.36);
}
.ui-glw svg { display: block; width: 100%; max-width: 320px; overflow: visible; }
.ui-glw__halo { fill: var(--ui-glw-halo); }
.ui-glw__edge { fill: var(--ui-glw-edge); }
.ui-glw__shadow { fill: var(--ui-glw-shadow); }
.ui-glw__eye-shade { stroke: var(--ui-glw-eye-shade); }

/* The sky: darker at the top, lighter at the bottom, a brighter patch behind the cloud – fills the whole box */
.ui-glw[data-bg] {
  --ui-glw-halo: rgba(255, 255, 255, 0.55);
  --ui-glw-edge: rgba(255, 255, 255, 0.3);
  --ui-glw-shadow: var(--ui-glw-ground);
  background:
    radial-gradient(60% 55% at 62% 42%, var(--ui-glw-sky-light), transparent 70%),
    linear-gradient(180deg, var(--ui-glw-sky-top), var(--ui-glw-sky-bottom));
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> – a deeper sky */
:where(.dark, [data-theme="dark"]) .ui-glw {
  --ui-glw-sky-top: #1659c8;
  --ui-glw-sky-bottom: #2aa6e6;
  --ui-glw-sky-light: rgba(90, 205, 255, 0.45);
  --ui-glw-ground: rgba(5, 50, 140, 0.5);
}
:where(.dark, [data-theme="dark"]) .ui-glw[data-color="orange"] {
  --ui-glw-sky-top: #bf2722;
  --ui-glw-sky-bottom: #ed701d;
  --ui-glw-sky-light: rgba(255, 175, 120, 0.42);
  --ui-glw-ground: rgba(110, 15, 5, 0.5);
}
:where(.dark, [data-theme="dark"]) .ui-glw:not([data-bg]) {
  --ui-glw-halo: rgba(255, 255, 255, 0.35);
  --ui-glw-edge: rgba(255, 255, 255, 0.25);
}
`;Q("a",Object.freeze(Object.defineProperty({__proto__:null,GlowCloud:yt},Symbol.toStringTag,{value:"Module"})));const Fe=1500,Be=280,Re=1500,Ve=460,wt=1400,Ge="cubic-bezier(0.22, 1, 0.36, 1)",jt=a=>1-(1-a)**5,kt=a=>-(Math.cos(Math.PI*a)-1)/2,Te=typeof window>"u"?s.useEffect:s.useLayoutEffect;function _t({left:a=Ue,right:l=De,center:r=Ft,className:y,label:E}){!a.length&&!l.length&&(a=Ue,l=De);const v="ui-ibm"+s.useId().replace(/[^a-zA-Z0-9_-]/g,""),t=[...a,...l],d=t.length,m=a.length,[w,k]=s.useState(()=>new Set),[S,z]=s.useState(null),[Z,O]=s.useState(null),[_,F]=s.useState(!1),[h,$]=s.useState(""),n=s.useRef(null),x=s.useRef(null),M=s.useRef(null),P=s.useRef(null),W=s.useRef(null),ee=s.useRef(null),V=s.useRef(null),te=s.useRef([]),ie=s.useRef([]),N=s.useRef([]),G=s.useRef([]),g=s.useRef([]),H=s.useRef(0),I=s.useRef(w);I.current=w;const Y=d-w.size,q=Y===0?"All paused":_?"Syncing…":`${Y} connected`;Te(()=>{const f=n.current,i=x.current,o=M.current,T=P.current;if(!f||!i||!o||!T)return;const le=window.matchMedia("(prefers-reduced-motion: reduce)").matches;let K=[],ne=[],J=[],U=0,ve=null,$e=null;const Ke=[],It=c=>({x:c.offsetLeft+c.offsetWidth/2,y:c.offsetTop+c.offsetHeight/2}),Je=(c,u,p)=>{if(p){const j=(c.y+u.y)/2;return[c.x,c.y,c.x,j,u.x,j,u.x,u.y]}const A=(c.x+u.x)/2;return[c.x,c.y,A,c.y,A,u.y,u.x,u.y]},Qe=c=>{K=c,c.forEach((u,p)=>{const A=`M${u[0]} ${u[1]}C${u[2]} ${u[3]} ${u[4]} ${u[5]} ${u[6]} ${u[7]}`,j=N.current[p];j&&(j.setAttribute("d",A),G.current[p]?.querySelectorAll("path").forEach(C=>C.setAttribute("d",A)),Ke[p]=j.getTotalLength())})},et=()=>{o.setAttribute("viewBox",`0 0 ${f.clientWidth} ${f.clientHeight}`);const c=getComputedStyle(i).getPropertyValue("--ui-ibm-stack").trim()==="1",u=[...te.current.slice(0,d),T];if(u.some(C=>!C))return;const p=u.map(C=>It(C)),A=p[d],j=p.slice(0,d).map((C,b)=>b<m?Je(C,A,c):Je(A,C,c));ve&&$e!==null&&c!==$e&&!le?(u.forEach((C,b)=>{const B=ve[b].x-p[b].x,ce=ve[b].y-p[b].y;(B||ce)&&C.animate([{transform:`translate(${B}px, ${ce}px)`},{transform:"none"}],{duration:Ve,easing:Ge})}),ne=K.length===d?K:j,J=j,U=performance.now(),rt()):U?J=j:Qe(j),ve=p,$e=c},we=Array(d).fill(null);let me=[],je=0,tt=0,Me=0,ke=!1,_e=!1,xe=0;const Ae=c=>{we[c]=null;const u=G.current[c];u&&(u.style.opacity="0")},Pt=c=>c?.animate([{opacity:0,transform:"scale(0.96)"},{opacity:1,transform:"scale(1)",offset:.3},{opacity:0,transform:"scale(1.14)"}],{duration:760,easing:"ease-out"}),Wt=c=>{const u=Array.from({length:m},(b,B)=>B).filter(b=>!I.current.has(b)),p=Array.from({length:d-m},(b,B)=>m+B).filter(b=>!I.current.has(b));if(!u.length&&!p.length){je=c+Re;return}const A=c,j=u.length?A+Fe:A;me=[...u.map((b,B)=>({beam:b,at:A+B*Be})),...p.map((b,B)=>({beam:b,at:j+B*Be}))];const C=Math.max(...me.map(b=>b.at))+Fe;tt=u.length?j:A,Me=C,je=C+Re},Yt=(c,u)=>{const p=N.current[c],A=G.current[c],j=g.current[c];if(!p||!A||!j)return;const C=Ke[c]||0,b=Math.min(84,C*.42),B=kt(u)*(C+b);A.querySelectorAll("path").forEach(ot=>{ot.style.strokeDasharray=`${b} ${C+b}`,ot.style.strokeDashoffset=`${b-B}`});const ce=p.getPointAtLength(Math.max(0,Math.min(C,B-b))),Ce=p.getPointAtLength(Math.max(0,Math.min(C,B)));j.setAttribute("x1",`${ce.x}`),j.setAttribute("y1",`${ce.y}`),j.setAttribute("x2",`${Ce.x+(Ce.x===ce.x&&Ce.y===ce.y?.01:0)}`),j.setAttribute("y2",`${Ce.y}`),A.style.opacity="1"},it=c=>{if(xe=0,U){const u=Math.min(1,(c-U)/Ve),p=jt(u);Qe(J.map((A,j)=>A.map((C,b)=>(ne[j]?.[b]??C)+(C-(ne[j]?.[b]??C))*p))),u>=1&&(U=0)}if(_e&&!le){c>=je&&Wt(c),me=me.filter(p=>p.at>c?!0:(!I.current.has(p.beam)&&we[p.beam]===null&&(we[p.beam]=p.at),!1));for(let p=0;p<d;p++){const A=we[p];if(A===null)continue;if(I.current.has(p)){Ae(p);continue}const j=(c-A)/Fe;if(j>=1){Ae(p),Pt(p<m?W.current:ie.current[p]);continue}Yt(p,j)}const u=c>=tt&&c<Me;u!==ke&&(ke=u,F(u))}(U||_e&&!le)&&(xe=requestAnimationFrame(it))},rt=()=>{xe||(xe=requestAnimationFrame(it))};et();const at=new ResizeObserver(et);at.observe(f);const st=typeof IntersectionObserver>"u"?null:new IntersectionObserver(([c])=>{if(_e=c.isIntersecting,_e)je=performance.now()+400,rt();else{me=[];for(let u=0;u<d;u++)Ae(u);Me=0,ke&&F(ke=!1)}});return st?.observe(f),()=>{at.disconnect(),st?.disconnect(),cancelAnimationFrame(xe)}},[d,m]),Te(()=>{const f=ee.current,i=V.current;f&&i&&(f.style.width=`${i.offsetWidth}px`)},[q]),s.useEffect(()=>()=>window.clearTimeout(H.current),[]);const X=f=>{const i=!w.has(f),o=new Set(w);i?o.add(f):o.delete(f),k(o),$(`${t[f].name} ${i?"paused":"connected"}. ${d-o.size} of ${d} connected.`),O(f),window.clearTimeout(H.current),H.current=window.setTimeout(()=>O(null),wt)},se=f=>i=>{i.pointerType==="mouse"&&z(f)},oe=f=>i=>{i.currentTarget.matches(":focus-visible")&&z(f)},re=(f,i)=>e.jsxs("button",{ref:o=>{te.current[i]=o},type:"button",className:"ui-ibm__tool","aria-pressed":!w.has(i),"aria-label":`${f.name}, ${w.has(i)?"paused":"connected"}`,"data-off":w.has(i)||void 0,"data-tip":S===i||Z===i||void 0,onClick:()=>X(i),onPointerEnter:se(i),onPointerLeave:()=>z(null),onFocus:oe(i),onBlur:()=>z(null),children:[e.jsx("span",{className:"ui-ibm__ring",ref:o=>{ie.current[i]=o}}),e.jsx("span",{className:"ui-ibm__logo","aria-hidden":"true",children:f.logo}),e.jsxs("span",{className:"ui-ibm__tip","aria-hidden":"true",children:[f.name,w.has(i)&&e.jsx("span",{className:"ui-ibm__tip-state",children:" · Paused"})]})]},i);return e.jsxs("div",{ref:n,className:["ui-ibm",y].filter(Boolean).join(" "),role:"group","aria-label":E??`${r.name} connected to ${t.map(f=>f.name).join(", ")}`,"data-focus":S!==null||void 0,children:[e.jsx("style",{href:"ui-integration-beam",precedence:"default",children:$t}),e.jsxs("svg",{ref:M,className:"ui-ibm__beams","aria-hidden":"true",children:[e.jsxs("defs",{children:[e.jsx("filter",{id:`${v}-blur`,filterUnits:"userSpaceOnUse",x:"-100",y:"-100",width:"10000",height:"10000",children:e.jsx("feGaussianBlur",{stdDeviation:"3"})}),t.map((f,i)=>e.jsxs("linearGradient",{id:`${v}-g${i}`,gradientUnits:"userSpaceOnUse",ref:o=>{g.current[i]=o},children:[e.jsx("stop",{offset:"0",className:"ui-ibm__stop-tail"}),e.jsx("stop",{offset:"0.6",className:"ui-ibm__stop-mid"}),e.jsx("stop",{offset:"1",className:"ui-ibm__stop-head"})]},i))]}),t.map((f,i)=>e.jsx("path",{className:"ui-ibm__line","data-off":w.has(i)||void 0,"data-focus":S===i||void 0,ref:o=>{N.current[i]=o}},i)),t.map((f,i)=>e.jsxs("g",{className:"ui-ibm__pulse","data-focus":S===i||void 0,ref:o=>{G.current[i]=o},children:[e.jsx("path",{className:"ui-ibm__glow",stroke:`url(#${v}-g${i})`,filter:`url(#${v}-blur)`}),e.jsx("path",{className:"ui-ibm__core",stroke:`url(#${v}-g${i})`})]},i))]}),e.jsxs("div",{ref:x,className:"ui-ibm__scene",children:[e.jsx("div",{className:"ui-ibm__group ui-ibm__group--in",children:a.map((f,i)=>re(f,i))}),e.jsxs("div",{ref:P,className:"ui-ibm__center","data-syncing":_&&Y>0||void 0,children:[e.jsx("span",{className:"ui-ibm__ring ui-ibm__ring--center",ref:W}),e.jsx("span",{className:"ui-ibm__mark","aria-hidden":"true",children:r.logo??e.jsx(Ct,{})}),e.jsx("span",{ref:ee,className:"ui-ibm__chip",children:e.jsxs("span",{ref:V,className:"ui-ibm__chip-inner",children:[e.jsx("span",{className:"ui-ibm__dot","data-idle":Y===0||void 0}),e.jsx("span",{className:"ui-ibm__status",children:q},q)]})})]}),e.jsx("div",{className:"ui-ibm__group ui-ibm__group--out",children:l.map((f,i)=>re(f,m+i))})]}),e.jsx("span",{className:"ui-ibm__sr","aria-live":"polite",children:h})]})}function Ct(){const a="M24 24C17.6 19.6 16.4 9.4 24 3.5C31.6 9.4 30.4 19.6 24 24Z";return e.jsxs("svg",{viewBox:"0 0 48 48","aria-hidden":"true",children:[e.jsx("g",{opacity:"0.36",children:[45,135,225,315].map(l=>e.jsx("path",{d:a,transform:`rotate(${l} 24 24)`},l))}),[0,90,180,270].map(l=>e.jsx("path",{d:a,transform:`rotate(${l} 24 24)`},l))]})}const he=({children:a})=>e.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:a}),Ft={name:"Acme"},Ue=[{name:"Slack",logo:e.jsx(he,{children:e.jsx("svg",{x:"2",y:"2",width:"20",height:"20",viewBox:"0 0 2447.6 2452.5",children:e.jsxs("g",{clipRule:"evenodd",fillRule:"evenodd",children:[e.jsx("path",{d:"m897.4 0c-135.3.1-244.8 109.9-244.7 245.2-.1 135.3 109.5 245.1 244.8 245.2h244.8v-245.1c.1-135.3-109.5-245.1-244.9-245.3.1 0 .1 0 0 0m0 654h-652.6c-135.3.1-244.9 109.9-244.8 245.2-.2 135.3 109.4 245.1 244.7 245.3h652.7c135.3-.1 244.9-109.9 244.8-245.2.1-135.4-109.5-245.2-244.8-245.3z",fill:"#36c5f0"}),e.jsx("path",{d:"m2447.6 899.2c.1-135.3-109.5-245.1-244.8-245.2-135.3.1-244.9 109.9-244.8 245.2v245.3h244.8c135.3-.1 244.9-109.9 244.8-245.3zm-652.7 0v-654c.1-135.2-109.4-245-244.7-245.2-135.3.1-244.9 109.9-244.8 245.2v654c-.2 135.3 109.4 245.1 244.7 245.3 135.3-.1 244.9-109.9 244.8-245.3z",fill:"#2eb67d"}),e.jsx("path",{d:"m1550.1 2452.5c135.3-.1 244.9-109.9 244.8-245.2.1-135.3-109.5-245.1-244.8-245.2h-244.8v245.2c-.1 135.2 109.5 245 244.8 245.2zm0-654.1h652.7c135.3-.1 244.9-109.9 244.8-245.2.2-135.3-109.4-245.1-244.7-245.3h-652.7c-135.3.1-244.9 109.9-244.8 245.2-.1 135.4 109.4 245.2 244.7 245.3z",fill:"#ecb22e"}),e.jsx("path",{d:"m0 1553.2c-.1 135.3 109.5 245.1 244.8 245.2 135.3-.1 244.9-109.9 244.8-245.2v-245.2h-244.8c-135.3.1-244.9 109.9-244.8 245.2zm652.7 0v654c-.2 135.3 109.4 245.1 244.7 245.3 135.3-.1 244.9-109.9 244.8-245.2v-653.9c.2-135.3-109.4-245.1-244.7-245.3-135.4 0-244.9 109.8-244.8 245.1 0 0 0 .1 0 0",fill:"#e01e5a"})]})})})},{name:"Notion",logo:e.jsx(he,{children:e.jsx("path",{fill:"currentColor",d:"M4.459 4.208c.746.606 1.026.56 2.428.466l13.215-.793c.28 0 .047-.28-.046-.326L17.86 1.968c-.42-.326-.981-.7-2.055-.607L3.01 2.295c-.466.046-.56.28-.374.466zm.793 3.08v13.904c0 .747.373 1.027 1.214.98l14.523-.84c.841-.046.935-.56.935-1.167V6.354c0-.606-.233-.933-.748-.887l-15.177.887c-.56.047-.747.327-.747.933zm14.337.745c.093.42 0 .84-.42.888l-.7.14v10.264c-.608.327-1.168.514-1.635.514-.748 0-.935-.234-1.495-.933l-4.577-7.186v6.952L12.21 19s0 .84-1.168.84l-3.222.186c-.093-.186 0-.653.327-.746l.84-.233V9.854L7.822 9.76c-.094-.42.14-1.026.793-1.073l3.456-.233 4.764 7.279v-6.44l-1.215-.139c-.093-.514.28-.887.747-.933zM1.936 1.035l13.31-.98c1.634-.14 2.055-.047 3.082.7l4.249 2.986c.7.513.934.653.934 1.213v16.378c0 1.026-.373 1.634-1.68 1.726l-15.458.934c-.98.047-1.448-.093-1.962-.747l-3.129-4.06c-.56-.747-.793-1.306-.793-1.96V2.667c0-.839.374-1.54 1.447-1.632z"})})},{name:"Gmail",logo:e.jsx(he,{children:e.jsx("svg",{x:"2",y:"2",width:"20",height:"20",viewBox:"0 49.4 512 399.42",children:e.jsxs("g",{fill:"none",fillRule:"evenodd",children:[e.jsxs("g",{fillRule:"nonzero",children:[e.jsx("path",{fill:"#4285f4",d:"M34.91 448.818h81.454V251L0 163.727V413.91c0 19.287 15.622 34.91 34.91 34.91z"}),e.jsx("path",{fill:"#34a853",d:"M395.636 448.818h81.455c19.287 0 34.909-15.622 34.909-34.909V163.727L395.636 251z"}),e.jsx("path",{fill:"#fbbc04",d:"M395.636 99.727V251L512 163.727v-46.545c0-43.142-49.25-67.782-83.782-41.891z"})]}),e.jsx("path",{fill:"#ea4335",d:"M116.364 251V99.727L256 204.455 395.636 99.727V251L256 355.727z"}),e.jsx("path",{fill:"#c5221f",fillRule:"nonzero",d:"M0 117.182v46.545L116.364 251V99.727L83.782 75.291C49.25 49.4 0 74.04 0 117.18z"})]})})})}],De=[{name:"HubSpot",logo:e.jsx(he,{children:e.jsx("path",{fill:"#FF7A59",d:"M18.164 7.93V5.084a2.198 2.198 0 001.267-1.978v-.067A2.2 2.2 0 0017.238.845h-.067a2.2 2.2 0 00-2.193 2.193v.067a2.196 2.196 0 001.252 1.973l.013.006v2.852a6.22 6.22 0 00-2.969 1.31l.012-.01-7.828-6.095A2.497 2.497 0 104.3 4.656l-.012.006 7.697 5.991a6.176 6.176 0 00-1.038 3.446c0 1.343.425 2.588 1.147 3.607l-.013-.02-2.342 2.343a1.968 1.968 0 00-.58-.095h-.002a2.033 2.033 0 102.033 2.033 1.978 1.978 0 00-.1-.595l.005.014 2.317-2.317a6.247 6.247 0 104.782-11.134l-.036-.005zm-.964 9.378a3.206 3.206 0 113.215-3.207v.002a3.206 3.206 0 01-3.207 3.207z"})})},{name:"Linear",logo:e.jsx(he,{children:e.jsx("path",{fill:"#5E6AD2",d:"M2.886 4.18A11.982 11.982 0 0 1 11.99 0C18.624 0 24 5.376 24 12.009c0 3.64-1.62 6.903-4.18 9.105L2.887 4.18ZM1.817 5.626l16.556 16.556c-.524.33-1.075.62-1.65.866L.951 7.277c.247-.575.537-1.126.866-1.65ZM.322 9.163l14.515 14.515c-.71.172-1.443.282-2.195.322L0 11.358a12 12 0 0 1 .322-2.195Zm-.17 4.862 9.823 9.824a12.02 12.02 0 0 1-9.824-9.824Z"})})},{name:"Google Drive",logo:e.jsx(he,{children:e.jsxs("svg",{x:"1",y:"2",width:"22",height:"20",viewBox:"0 0 87.3 78",children:[e.jsx("path",{d:"m6.6 66.85 3.85 6.65c.8 1.4 1.95 2.5 3.3 3.3l13.75-23.8h-27.5c0 1.55.4 3.1 1.2 4.5z",fill:"#0066da"}),e.jsx("path",{d:"m43.65 25-13.75-23.8c-1.35.8-2.5 1.9-3.3 3.3l-25.4 44a9.06 9.06 0 0 0 -1.2 4.5h27.5z",fill:"#00ac47"}),e.jsx("path",{d:"m73.55 76.8c1.35-.8 2.5-1.9 3.3-3.3l1.6-2.75 7.65-13.25c.8-1.4 1.2-2.95 1.2-4.5h-27.502l5.852 11.5z",fill:"#ea4335"}),e.jsx("path",{d:"m43.65 25 13.75-23.8c-1.35-.8-2.9-1.2-4.5-1.2h-18.5c-1.6 0-3.15.45-4.5 1.2z",fill:"#00832d"}),e.jsx("path",{d:"m59.8 53h-32.3l-13.75 23.8c1.35.8 2.9 1.2 4.5 1.2h50.8c1.6 0 3.15-.45 4.5-1.2z",fill:"#2684fc"}),e.jsx("path",{d:"m73.4 26.5-12.7-22c-.8-1.4-1.95-2.5-3.3-3.3l-13.75 23.8 16.15 28h27.45c0-1.55-.4-3.1-1.2-4.5z",fill:"#ffba00"})]})})}],$t=`
.ui-ibm {
  --ui-ibm-ink: #171717;
  --ui-ibm-text: #404040;
  --ui-ibm-muted: #8f8f8f;
  --ui-ibm-faint: #b5b5b5;
  --ui-ibm-line: #e2e2e2;
  --ui-ibm-line-hi: #a9c0ff;
  --ui-ibm-card: #ffffff;
  --ui-ibm-tray: #f0f0f0;
  --ui-ibm-accent: #2f6bff;
  /* Pulse: clear tail, accent body, a pale tip that reads as light */
  --ui-ibm-pulse: #2f6bff;
  --ui-ibm-tip-color: #b9cdff;
  --ui-ibm-ring: rgba(47, 107, 255, 0.2);
  --ui-ibm-glow: rgba(47, 107, 255, 0.26);
  --ui-ibm-hub: #171717;
  --ui-ibm-hub-mark: #ffffff;
  --ui-ibm-hub-edge: rgba(0, 0, 0, 0.9);
  --ui-ibm-tooltip: #171717;
  --ui-ibm-tooltip-text: #ffffff;
  --ui-ibm-shadow: 0 0 0 1px rgba(0, 0, 0, 0.07), 0 1px 2px rgba(0, 0, 0, 0.04), 0 8px 18px -10px rgba(0, 0, 0, 0.18);
  --ui-ibm-focus: rgba(23, 23, 23, 0.22);
  --ui-ibm-ease: ${Ge};
  position: relative;
  width: 100%;
  container-type: inline-size;
  font-family: Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
  font-size: 13px;
  color: var(--ui-ibm-text);
  -webkit-tap-highlight-color: transparent;
}
.ui-ibm *, .ui-ibm *::before, .ui-ibm *::after { box-sizing: border-box; }

/* ---------- Beams ---------- */

/* Absolute, so it paints below the (positioned) tiles */
.ui-ibm__beams {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  pointer-events: none;
}
.ui-ibm__line {
  fill: none;
  stroke: var(--ui-ibm-line);
  stroke-width: 1.5;
  stroke-linecap: round;
  transition: stroke 300ms var(--ui-ibm-ease), opacity 300ms var(--ui-ibm-ease);
}
.ui-ibm__line[data-off] { stroke: var(--ui-ibm-faint); stroke-dasharray: 2 5; opacity: 0.75; }
.ui-ibm[data-focus] .ui-ibm__line:not([data-focus]) { opacity: 0.35; }
.ui-ibm__line[data-focus]:not([data-off]) { stroke: var(--ui-ibm-line-hi); }

.ui-ibm__pulse { opacity: 0; transition: opacity 240ms ease; }
.ui-ibm__pulse path { fill: none; stroke-linecap: round; transition: opacity 300ms var(--ui-ibm-ease); }
.ui-ibm__core { stroke-width: 2; }
.ui-ibm__glow { stroke-width: 6; opacity: 0.45; }
.ui-ibm[data-focus] .ui-ibm__pulse:not([data-focus]) path { opacity: 0.25; }
.ui-ibm__pulse[data-focus] .ui-ibm__glow { opacity: 0.7; }
.ui-ibm__stop-tail { stop-color: var(--ui-ibm-pulse); stop-opacity: 0; }
.ui-ibm__stop-mid { stop-color: var(--ui-ibm-pulse); stop-opacity: 0.9; }
.ui-ibm__stop-head { stop-color: var(--ui-ibm-tip-color); stop-opacity: 1; }

/* ---------- Layout: side by side, stacked on narrow widths ---------- */

.ui-ibm__scene {
  --ui-ibm-stack: 0;
  display: grid;
  grid-template-columns: auto minmax(40px, 1fr) auto minmax(40px, 1fr) auto;
  grid-template-areas: "in . hub . out";
  align-items: center;
  padding: 6px 0;
}
.ui-ibm__group { display: flex; flex-direction: column; gap: 26px; }
.ui-ibm__group--in { grid-area: in; }
.ui-ibm__group--out { grid-area: out; }

/* ---------- Tools ---------- */

.ui-ibm__tool {
  position: relative;
  display: grid;
  place-items: center;
  width: 60px;
  height: 60px;
  padding: 0;
  border: 0;
  border-radius: 18px;
  background: var(--ui-ibm-card);
  box-shadow: var(--ui-ibm-shadow);
  color: var(--ui-ibm-ink);
  font: inherit;
  cursor: pointer;
  transition: background-color 300ms var(--ui-ibm-ease), box-shadow 300ms var(--ui-ibm-ease);
}
.ui-ibm__tool:focus-visible { outline: 2px solid var(--ui-ibm-focus); outline-offset: 3px; }
.ui-ibm__logo {
  display: grid;
  width: 28px;
  height: 28px;
  transition: transform 300ms var(--ui-ibm-ease), filter 300ms var(--ui-ibm-ease), opacity 300ms var(--ui-ibm-ease);
}
.ui-ibm__logo > svg { width: 100%; height: 100%; }
@media (hover: hover) {
  .ui-ibm__tool:hover .ui-ibm__logo { transform: scale(1.08); }
}
.ui-ibm__tool[data-off] { background: var(--ui-ibm-tray); }
.ui-ibm__tool[data-off] .ui-ibm__logo { filter: grayscale(1); opacity: 0.4; }

/* Arrival glow – played with the Web Animations API */
.ui-ibm__ring {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  box-shadow: 0 0 0 3px var(--ui-ibm-ring), 0 0 22px 2px var(--ui-ibm-glow);
  opacity: 0;
  pointer-events: none;
}

/* Tooltip: points toward the centre, so it never leaves the scene */
.ui-ibm__tip {
  --ui-ibm-tip-from: translate(-4px, -50%);
  position: absolute;
  z-index: 3;
  top: 50%;
  left: calc(100% + 10px);
  padding: 5px 9px;
  border-radius: 8px;
  background: var(--ui-ibm-tooltip);
  color: var(--ui-ibm-tooltip-text);
  font-size: 12px;
  font-weight: 500;
  line-height: 16px;
  white-space: nowrap;
  pointer-events: none;
  opacity: 0;
  transform: var(--ui-ibm-tip-from);
  transition: opacity 180ms ease, transform 260ms var(--ui-ibm-ease);
}
.ui-ibm__group--out .ui-ibm__tip { --ui-ibm-tip-from: translate(4px, -50%); left: auto; right: calc(100% + 10px); }
.ui-ibm__tip-state { opacity: 0.6; font-weight: 400; }
.ui-ibm__tool[data-tip] .ui-ibm__tip { opacity: 1; transform: translate(0, -50%); }

/* ---------- Centre ---------- */

.ui-ibm__center {
  grid-area: hub;
  position: relative;
  display: grid;
  place-items: center;
  width: 80px;
  height: 80px;
  border-radius: 24px;
  background: var(--ui-ibm-hub);
  box-shadow: 0 0 0 1px var(--ui-ibm-hub-edge), inset 0 1px 0 rgba(255, 255, 255, 0.12), 0 14px 28px -12px rgba(0, 0, 0, 0.38);
  color: var(--ui-ibm-hub-mark);
}
.ui-ibm__mark { display: grid; width: 36px; height: 36px; fill: currentColor; }
.ui-ibm__mark > svg { width: 100%; height: 100%; }
.ui-ibm__ring--center { inset: -1px; }

/* Status chip under the hub – absolute, so the hub itself stays centred on the beams */
.ui-ibm__chip {
  position: absolute;
  top: calc(100% + 12px);
  left: 50%;
  translate: -50% 0;
  display: block;
  height: 26px;
  overflow: hidden;
  border-radius: 999px;
  background: var(--ui-ibm-card);
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.07), 0 1px 2px rgba(0, 0, 0, 0.04);
  transition: width 320ms var(--ui-ibm-ease);
}
.ui-ibm__chip-inner {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  width: max-content;
  height: 26px;
  padding: 0 11px 0 10px;
  font-size: 12px;
  font-weight: 500;
  color: var(--ui-ibm-text);
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}
.ui-ibm__status { display: inline-block; animation: ui-ibm-in 320ms var(--ui-ibm-ease) both; }
.ui-ibm__dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--ui-ibm-accent);
  transition: background-color 300ms ease;
}
.ui-ibm__dot[data-idle] { background: var(--ui-ibm-faint); }
.ui-ibm__center[data-syncing] .ui-ibm__dot { animation: ui-ibm-breathe 1.1s ease-in-out infinite; }

.ui-ibm__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

@keyframes ui-ibm-in { from { opacity: 0; transform: translateY(6px); filter: blur(2px); } to { opacity: 1; transform: none; filter: none; } }
@keyframes ui-ibm-breathe { 50% { box-shadow: 0 0 0 3px var(--ui-ibm-ring); } }

/* Narrow: senders above, receivers below, vertical beams */
@container (max-width: 459px) {
  .ui-ibm__scene {
    --ui-ibm-stack: 1;
    grid-template-columns: 1fr;
    grid-template-areas: "in" "hub" "out";
    justify-items: center;
    row-gap: 78px;
    padding: 0 0 4px;
  }
  /* Many tools in a row: the tiles get smaller (down to 36px) instead of running past the edge */
  .ui-ibm__group { flex-direction: row; justify-content: center; width: 100%; gap: clamp(8px, 4cqw, 34px); }
  .ui-ibm__tool { flex: 0 1 56px; width: auto; min-width: 36px; height: auto; aspect-ratio: 1; border-radius: 17px; }
  .ui-ibm__center { width: 76px; height: 76px; border-radius: 23px; }
  /* Tooltips sit between the rows; the outer tools align theirs to their edge */
  .ui-ibm__tip,
  .ui-ibm__group--out .ui-ibm__tip {
    --ui-ibm-tip-from: translate(-50%, -4px);
    top: calc(100% + 8px);
    right: auto;
    left: 50%;
  }
  .ui-ibm__group--out .ui-ibm__tip { --ui-ibm-tip-from: translate(-50%, 4px); top: auto; bottom: calc(100% + 8px); }
  .ui-ibm__tool[data-tip] .ui-ibm__tip { transform: translate(-50%, 0); }
  .ui-ibm__tool:first-child .ui-ibm__tip { left: 0; translate: 50% 0; }
  .ui-ibm__tool:last-child .ui-ibm__tip { left: 100%; translate: -50% 0; }
}

/* Touch: the tiles are already 56px+; tooltips are shown after a tap instead of on hover */
@media (hover: none) and (pointer: coarse) {
  .ui-ibm__tool { min-width: 44px; min-height: 44px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-ibm__line, .ui-ibm__tool, .ui-ibm__logo, .ui-ibm__tip, .ui-ibm__chip, .ui-ibm__dot { transition: none; }
  .ui-ibm__status, .ui-ibm__center[data-syncing] .ui-ibm__dot { animation: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-ibm {
  --ui-ibm-ink: #ededed;
  --ui-ibm-text: #c8c8cc;
  --ui-ibm-muted: #8b8b92;
  --ui-ibm-faint: #5c5c63;
  --ui-ibm-line: #2e2e33;
  --ui-ibm-line-hi: #4b5f9e;
  --ui-ibm-card: #19191b;
  --ui-ibm-tray: #111113;
  --ui-ibm-accent: #6d8bff;
  --ui-ibm-pulse: #6d8bff;
  --ui-ibm-tip-color: #ffffff;
  --ui-ibm-ring: rgba(109, 139, 255, 0.24);
  --ui-ibm-glow: rgba(109, 139, 255, 0.3);
  --ui-ibm-hub: #26262a;
  --ui-ibm-hub-mark: #ffffff;
  --ui-ibm-hub-edge: rgba(255, 255, 255, 0.12);
  --ui-ibm-tooltip: #ededed;
  --ui-ibm-tooltip-text: #111113;
  --ui-ibm-shadow: 0 0 0 1px #2a2a2e, 0 1px 2px rgba(0, 0, 0, 0.3), 0 8px 18px -10px rgba(0, 0, 0, 0.6);
  --ui-ibm-focus: rgba(255, 255, 255, 0.3);
}
:where(.dark, [data-theme="dark"]) .ui-ibm__chip { box-shadow: 0 0 0 1px #2a2a2e, 0 1px 2px rgba(0, 0, 0, 0.3); }
`;Q("i",Object.freeze(Object.defineProperty({__proto__:null,IntegrationBeam:_t},Symbol.toStringTag,{value:"Module"})));const ge=160,Ze=280,He=a=>a*ge+80;function Mt(a){const l=He(a)/2;return[a-2,a,a-2].flatMap((r,y)=>Array.from({length:r},(E,v)=>{const t=l+(v-(r-1)/2)*ge,d=Ze+(y-1)*ge,m=Math.hypot((t-l)/ge,(d-Ze)/ge);return{x:t,y:d,center:y===1&&v===(r-1)/2,d:m}}))}function At({logos:a=Ie,mark:l,columns:r=9,className:y,label:E}){const v=a.length?a:Ie,t=Mt(r),d=t.filter(k=>!k.center).length,m=v.slice(0,d);let w=0;return e.jsxs("div",{className:["ui-ig",y].filter(Boolean).join(" "),style:r===9?void 0:{"--ui-ig-w":He(r)},role:"img","aria-label":E??`Integrates with ${m.map(k=>k.name).join(", ")}`,children:[e.jsx("style",{href:"ui-integration-grid",precedence:"default",children:zt}),t.map((k,S)=>{if(k.center)return e.jsx("span",{className:"ui-ig-tile ui-ig-tile--center",style:{"--x":k.x,"--y":k.y},"aria-hidden":"true",children:l??e.jsx(Et,{})},S);const z=v[w++%v.length],Z=Math.max(.22,.64-.095*k.d),O=Math.max(.35,1-.16*k.d);return e.jsx("span",{className:"ui-ig-tile",style:{"--x":k.x,"--y":k.y,"--ui-ig-a":Z.toFixed(3),"--ui-ig-k":O.toFixed(3),...z.color?{"--ui-ig-c":z.color}:null,...z.darkColor?{"--ui-ig-cd":z.darkColor}:null},"aria-hidden":"true",children:e.jsx("svg",{className:"ui-ig-logo",viewBox:"0 0 24 24","aria-hidden":"true",children:e.jsx("path",{d:z.path})})},S)})]})}function Et(){const a="M24 24C17.6 19.6 16.4 9.4 24 3.5C31.6 9.4 30.4 19.6 24 24Z";return e.jsxs("svg",{className:"ui-ig-mark",viewBox:"0 0 48 48","aria-hidden":"true",children:[e.jsx("g",{className:"ui-ig-mark-soft",children:[45,135,225,315].map(l=>e.jsx("path",{d:a,transform:`rotate(${l} 24 24)`},l))}),[0,90,180,270].map(l=>e.jsx("path",{d:a,transform:`rotate(${l} 24 24)`},l)),e.jsx("circle",{className:"ui-ig-mark-core",cx:"24",cy:"24",r:"3.4"})]})}const Ie=[{name:"Notion",path:"M4.459 4.208c.746.606 1.026.56 2.428.466l13.215-.793c.28 0 .047-.28-.046-.326L17.86 1.968c-.42-.326-.981-.7-2.055-.607L3.01 2.295c-.466.046-.56.28-.374.466zm.793 3.08v13.904c0 .747.373 1.027 1.214.98l14.523-.84c.841-.046.935-.56.935-1.167V6.354c0-.606-.233-.933-.748-.887l-15.177.887c-.56.047-.747.327-.747.933zm14.337.745c.093.42 0 .84-.42.888l-.7.14v10.264c-.608.327-1.168.514-1.635.514-.748 0-.935-.234-1.495-.933l-4.577-7.186v6.952L12.21 19s0 .84-1.168.84l-3.222.186c-.093-.186 0-.653.327-.746l.84-.233V9.854L7.822 9.76c-.094-.42.14-1.026.793-1.073l3.456-.233 4.764 7.279v-6.44l-1.215-.139c-.093-.514.28-.887.747-.933zM1.936 1.035l13.31-.98c1.634-.14 2.055-.047 3.082.7l4.249 2.986c.7.513.934.653.934 1.213v16.378c0 1.026-.373 1.634-1.68 1.726l-15.458.934c-.98.047-1.448-.093-1.962-.747l-3.129-4.06c-.56-.747-.793-1.306-.793-1.96V2.667c0-.839.374-1.54 1.447-1.632z"},{name:"Stripe",color:"#635BFF",path:"M13.976 9.15c-2.172-.806-3.356-1.426-3.356-2.409 0-.831.683-1.305 1.901-1.305 2.227 0 4.515.858 6.09 1.631l.89-5.494C18.252.975 15.697 0 12.165 0 9.667 0 7.589.654 6.104 1.872 4.56 3.147 3.757 4.992 3.757 7.218c0 4.039 2.467 5.76 6.476 7.219 2.585.92 3.445 1.574 3.445 2.583 0 .98-.84 1.545-2.354 1.545-1.875 0-4.965-.921-6.99-2.109l-.9 5.555C5.175 22.99 8.385 24 11.714 24c2.641 0 4.843-.624 6.328-1.813 1.664-1.305 2.525-3.236 2.525-5.732 0-4.128-2.524-5.851-6.594-7.305h.003z"},{name:"Figma",color:"#F24E1E",path:"M15.852 8.981h-4.588V0h4.588c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.491-4.49 4.491zM12.735 7.51h3.117c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-3.117V7.51zm0 1.471H8.148c-2.476 0-4.49-2.014-4.49-4.49S5.672 0 8.148 0h4.588v8.981zm-4.587-7.51c-1.665 0-3.019 1.355-3.019 3.019s1.354 3.02 3.019 3.02h3.117V1.471H8.148zm4.587 15.019H8.148c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h4.588v8.98zM8.148 8.981c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h3.117V8.981H8.148zM8.172 24c-2.489 0-4.515-2.014-4.515-4.49s2.014-4.49 4.49-4.49h4.588v4.441c0 2.503-2.047 4.539-4.563 4.539zm-.024-7.51a3.023 3.023 0 0 0-3.019 3.019c0 1.665 1.365 3.019 3.044 3.019 1.705 0 3.093-1.376 3.093-3.068v-2.97H8.148zm7.704 0h-.098c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h.098c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.49-4.49 4.49zm-.097-7.509c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h.098c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-.098z"},{name:"Linear",color:"#5E6AD2",path:"M2.886 4.18A11.982 11.982 0 0 1 11.99 0C18.624 0 24 5.376 24 12.009c0 3.64-1.62 6.903-4.18 9.105L2.887 4.18ZM1.817 5.626l16.556 16.556c-.524.33-1.075.62-1.65.866L.951 7.277c.247-.575.537-1.126.866-1.65ZM.322 9.163l14.515 14.515c-.71.172-1.443.282-2.195.322L0 11.358a12 12 0 0 1 .322-2.195Zm-.17 4.862 9.823 9.824a12.02 12.02 0 0 1-9.824-9.824Z"},{name:"HubSpot",color:"#FF7A59",path:"M18.164 7.93V5.084a2.198 2.198 0 001.267-1.978v-.067A2.2 2.2 0 0017.238.845h-.067a2.2 2.2 0 00-2.193 2.193v.067a2.196 2.196 0 001.252 1.973l.013.006v2.852a6.22 6.22 0 00-2.969 1.31l.012-.01-7.828-6.095A2.497 2.497 0 104.3 4.656l-.012.006 7.697 5.991a6.176 6.176 0 00-1.038 3.446c0 1.343.425 2.588 1.147 3.607l-.013-.02-2.342 2.343a1.968 1.968 0 00-.58-.095h-.002a2.033 2.033 0 102.033 2.033 1.978 1.978 0 00-.1-.595l.005.014 2.317-2.317a6.247 6.247 0 104.782-11.134l-.036-.005zm-.964 9.378a3.206 3.206 0 113.215-3.207v.002a3.206 3.206 0 01-3.207 3.207z"},{name:"Dropbox",color:"#0061FF",path:"M6 1.807L0 5.629l6 3.822 6.001-3.822L6 1.807zM18 1.807l-6 3.822 6 3.822 6-3.822-6-3.822zM0 13.274l6 3.822 6.001-3.822L6 9.452l-6 3.822zM18 9.452l-6 3.822 6 3.822 6-3.822-6-3.822zM6 18.371l6.001 3.822 6-3.822-6-3.822L6 18.371z"},{name:"Jira",color:"#0052CC",path:"M11.571 11.513H0a5.218 5.218 0 0 0 5.232 5.215h2.13v2.057A5.215 5.215 0 0 0 12.575 24V12.518a1.005 1.005 0 0 0-1.005-1.005zm5.723-5.756H5.736a5.215 5.215 0 0 0 5.215 5.214h2.129v2.058a5.218 5.218 0 0 0 5.215 5.214V6.758a1.001 1.001 0 0 0-1.001-1.001zM23.013 0H11.455a5.215 5.215 0 0 0 5.215 5.215h2.129v2.057A5.215 5.215 0 0 0 24 12.483V1.005A1.001 1.001 0 0 0 23.013 0Z"},{name:"Shopify",color:"#7AB55C",path:"M15.337 23.979l7.216-1.561s-2.604-17.613-2.625-17.73c-.018-.116-.114-.192-.211-.192s-1.929-.136-1.929-.136-1.275-1.274-1.439-1.411c-.045-.037-.075-.057-.121-.074l-.914 21.104h.023zM11.71 11.305s-.81-.424-1.774-.424c-1.447 0-1.504.906-1.504 1.141 0 1.232 3.24 1.715 3.24 4.629 0 2.295-1.44 3.76-3.406 3.76-2.354 0-3.54-1.465-3.54-1.465l.646-2.086s1.245 1.066 2.28 1.066c.675 0 .975-.545.975-.932 0-1.619-2.654-1.694-2.654-4.359-.034-2.237 1.571-4.416 4.827-4.416 1.257 0 1.875.361 1.875.361l-.945 2.715-.02.01zM11.17.83c.136 0 .271.038.405.135-.984.465-2.064 1.639-2.508 3.992-.656.213-1.293.405-1.889.578C7.697 3.75 8.951.84 11.17.84V.83zm1.235 2.949v.135c-.754.232-1.583.484-2.394.736.466-1.777 1.333-2.645 2.085-2.971.193.501.309 1.176.309 2.1zm.539-2.234c.694.074 1.141.867 1.429 1.755-.349.114-.735.231-1.158.366v-.252c0-.752-.096-1.371-.271-1.871v.002zm2.992 1.289c-.02 0-.06.021-.078.021s-.289.075-.714.21c-.423-1.233-1.176-2.37-2.508-2.37h-.115C12.135.209 11.669 0 11.265 0 8.159 0 6.675 3.877 6.21 5.846c-1.194.365-2.063.636-2.16.674-.675.213-.694.232-.772.87-.075.462-1.83 14.063-1.83 14.063L15.009 24l.927-21.166z"},{name:"Zapier",color:"#FF4F00",path:"M4.157 0A4.151 4.151 0 0 0 0 4.161v15.678A4.151 4.151 0 0 0 4.157 24h15.682A4.152 4.152 0 0 0 24 19.839V4.161A4.152 4.152 0 0 0 19.839 0H4.157Zm10.61 8.761h.03a.577.577 0 0 1 .23.038.585.585 0 0 1 .201.124.63.63 0 0 1 .162.431.612.612 0 0 1-.162.435.58.58 0 0 1-.201.128.58.58 0 0 1-.23.042.529.529 0 0 1-.235-.042.585.585 0 0 1-.332-.328.559.559 0 0 1-.038-.235.613.613 0 0 1 .17-.431.59.59 0 0 1 .405-.162Zm2.853 1.572c.03.004.061.004.095.004.325-.011.646.064.937.219.238.144.431.355.552.609.128.279.189.582.185.888v.193a2 2 0 0 1 0 .219h-2.498c.003.227.075.45.204.642a.78.78 0 0 0 .646.265.714.714 0 0 0 .484-.136.642.642 0 0 0 .23-.318l.915.257a1.398 1.398 0 0 1-.28.537c-.14.159-.321.284-.521.355a2.234 2.234 0 0 1-.836.136 1.923 1.923 0 0 1-1.001-.245 1.618 1.618 0 0 1-.665-.703 2.221 2.221 0 0 1-.227-1.036 1.95 1.95 0 0 1 .48-1.398 1.9 1.9 0 0 1 1.3-.488Zm-9.607.023c.162.004.325.026.48.079.207.065.4.174.563.314.26.302.393.692.366 1.088v2.276H8.53l-.109-.711h-.065c-.064.163-.155.31-.272.439a1.122 1.122 0 0 1-.374.264 1.023 1.023 0 0 1-.453.083 1.334 1.334 0 0 1-.866-.264.965.965 0 0 1-.329-.801.993.993 0 0 1 .076-.431 1.02 1.02 0 0 1 .242-.363 1.478 1.478 0 0 1 1.043-.303h.952v-.181a.696.696 0 0 0-.136-.454.553.553 0 0 0-.438-.154.695.695 0 0 0-.378.086.48.48 0 0 0-.193.254l-.99-.144a1.26 1.26 0 0 1 .257-.563c.14-.174.321-.302.533-.378.261-.091.54-.136.82-.129.053-.003.106-.007.163-.007Zm4.384.007c.174 0 .347.038.506.114.182.083.34.211.458.374.257.423.377.911.351 1.406a2.53 2.53 0 0 1-.355 1.448 1.148 1.148 0 0 1-1.009.517c-.204 0-.401-.045-.582-.136a1.052 1.052 0 0 1-.48-.457 1.298 1.298 0 0 1-.114-.234h-.045l.004 1.784h-1.059v-4.713h.904l.117.805h.057c.068-.208.177-.401.328-.56a1.129 1.129 0 0 1 .843-.344h.076v-.004Zm7.559.084h.903l.113.805h.053a1.37 1.37 0 0 1 .235-.484.813.813 0 0 1 .313-.242.82.82 0 0 1 .39-.076h.234v1.051h-.401a.662.662 0 0 0-.313.008.623.623 0 0 0-.272.155.663.663 0 0 0-.174.26.683.683 0 0 0-.027.314v1.875h-1.054v-3.666Zm-17.515.003h3.262v.896L3.73 13.104l.034.113h1.973l.042.9H2.4v-.9l1.931-1.754-.045-.117H2.441v-.896Zm11.815 0h1.055v3.659h-1.055V10.45Zm3.443.684.019.016a.69.69 0 0 0-.351.045.756.756 0 0 0-.287.204c-.11.155-.174.336-.189.522h1.545c-.034-.526-.257-.787-.74-.787h.003Zm-5.718.163c-.026 0-.057 0-.083.004a.78.78 0 0 0-.31.053.746.746 0 0 0-.257.189 1.016 1.016 0 0 0-.204.695v.064c-.015.257.057.507.204.711a.634.634 0 0 0 .253.196.638.638 0 0 0 .314.061.644.644 0 0 0 .578-.265c.14-.223.204-.48.189-.74a1.216 1.216 0 0 0-.181-.711.677.677 0 0 0-.503-.257Zm-4.509 1.266a.464.464 0 0 0-.268.102.373.373 0 0 0-.114.276c0 .053.008.106.027.155a.375.375 0 0 0 .087.132.576.576 0 0 0 .397.11v.004a.863.863 0 0 0 .563-.182.573.573 0 0 0 .211-.457v-.14h-.903Z"},{name:"Airtable",color:"#18BFFF",path:"M11.992 1.966c-.434 0-.87.086-1.28.257L1.779 5.917c-.503.208-.49.908.012 1.116l8.982 3.558a3.266 3.266 0 0 0 2.454 0l8.982-3.558c.503-.196.503-.908.012-1.116l-8.957-3.694a3.255 3.255 0 0 0-1.272-.257zM23.4 8.056a.589.589 0 0 0-.222.045l-10.012 3.877a.612.612 0 0 0-.38.564v8.896a.6.6 0 0 0 .821.552L23.62 18.1a.583.583 0 0 0 .38-.551V8.653a.6.6 0 0 0-.6-.596zM.676 8.095a.644.644 0 0 0-.48.19C.086 8.396 0 8.53 0 8.69v8.355c0 .442.515.737.908.54l6.27-3.006.307-.147 2.969-1.436c.466-.22.43-.908-.061-1.092L.883 8.138a.57.57 0 0 0-.207-.044z"},{name:"Slack",color:"#4A154B",darkColor:"var(--ui-ig-ink)",path:"M5.042 15.165a2.528 2.528 0 0 1-2.52 2.523A2.528 2.528 0 0 1 0 15.165a2.527 2.527 0 0 1 2.522-2.52h2.52v2.52zM6.313 15.165a2.527 2.527 0 0 1 2.521-2.52 2.527 2.527 0 0 1 2.521 2.52v6.313A2.528 2.528 0 0 1 8.834 24a2.528 2.528 0 0 1-2.521-2.522v-6.313zM8.834 5.042a2.528 2.528 0 0 1-2.521-2.52A2.528 2.528 0 0 1 8.834 0a2.528 2.528 0 0 1 2.521 2.522v2.52H8.834zM8.834 6.313a2.528 2.528 0 0 1 2.521 2.521 2.528 2.528 0 0 1-2.521 2.521H2.522A2.528 2.528 0 0 1 0 8.834a2.528 2.528 0 0 1 2.522-2.521h6.312zM18.956 8.834a2.528 2.528 0 0 1 2.522-2.521A2.528 2.528 0 0 1 24 8.834a2.528 2.528 0 0 1-2.522 2.521h-2.522V8.834zM17.688 8.834a2.528 2.528 0 0 1-2.523 2.521 2.527 2.527 0 0 1-2.52-2.521V2.522A2.527 2.527 0 0 1 15.165 0a2.528 2.528 0 0 1 2.523 2.522v6.312zM15.165 18.956a2.528 2.528 0 0 1 2.523 2.522A2.528 2.528 0 0 1 15.165 24a2.527 2.527 0 0 1-2.52-2.522v-2.522h2.52zM15.165 17.688a2.527 2.527 0 0 1-2.52-2.523 2.526 2.526 0 0 1 2.52-2.52h6.313A2.527 2.527 0 0 1 24 15.165a2.528 2.528 0 0 1-2.522 2.523h-6.313z"},{name:"GitHub",path:"M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"},{name:"Google Drive",color:"#4285F4",path:"M12.01 1.485c-2.082 0-3.754.02-3.743.047.01.02 1.708 3.001 3.774 6.62l3.76 6.574h3.76c2.081 0 3.753-.02 3.742-.047-.005-.02-1.708-3.001-3.775-6.62l-3.76-6.574zm-4.76 1.73a789.828 789.861 0 0 0-3.63 6.319L0 15.868l1.89 3.298 1.885 3.297 3.62-6.335 3.618-6.33-1.88-3.287C8.1 4.704 7.255 3.22 7.25 3.214zm2.259 12.653-.203.348c-.114.198-.96 1.672-1.88 3.287a423.93 423.948 0 0 1-1.698 2.97c-.01.026 3.24.042 7.222.042h7.244l1.796-3.157c.992-1.734 1.85-3.23 1.906-3.323l.104-.167h-7.249z"},{name:"Gmail",color:"#EA4335",path:"M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z"},{name:"Asana",color:"#F06A6A",path:"M18.78 12.653c-2.882 0-5.22 2.336-5.22 5.22s2.338 5.22 5.22 5.22 5.22-2.34 5.22-5.22-2.336-5.22-5.22-5.22zm-13.56 0c-2.88 0-5.22 2.337-5.22 5.22s2.338 5.22 5.22 5.22 5.22-2.338 5.22-5.22-2.336-5.22-5.22-5.22zm12-6.525c0 2.883-2.337 5.22-5.22 5.22-2.882 0-5.22-2.337-5.22-5.22 0-2.88 2.338-5.22 5.22-5.22 2.883 0 5.22 2.34 5.22 5.22z"},{name:"Trello",color:"#0052CC",path:"M21.147 0H2.853A2.86 2.86 0 000 2.853v18.294A2.86 2.86 0 002.853 24h18.294A2.86 2.86 0 0024 21.147V2.853A2.86 2.86 0 0021.147 0zM10.34 17.287a.953.953 0 01-.953.953h-4a.954.954 0 01-.954-.953V5.38a.953.953 0 01.954-.953h4a.954.954 0 01.953.953zm9.233-5.467a.944.944 0 01-.953.947h-4a.947.947 0 01-.953-.947V5.38a.953.953 0 01.953-.953h4a.954.954 0 01.953.953z"},{name:"Discord",color:"#5865F2",path:"M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z"},{name:"Salesforce",color:"#00A1E0",path:"M10.006 5.415a4.195 4.195 0 013.045-1.306c1.56 0 2.954.9 3.69 2.205.63-.3 1.35-.45 2.1-.45 2.85 0 5.159 2.34 5.159 5.22s-2.31 5.22-5.176 5.22c-.345 0-.69-.044-1.02-.104a3.75 3.75 0 01-3.3 1.95c-.6 0-1.155-.15-1.65-.375A4.314 4.314 0 018.88 20.4a4.302 4.302 0 01-4.05-2.82c-.27.062-.54.076-.825.076-2.204 0-4.005-1.8-4.005-4.05 0-1.5.811-2.805 2.01-3.51-.255-.57-.39-1.2-.39-1.846 0-2.58 2.1-4.65 4.65-4.65 1.53 0 2.85.705 3.72 1.8"},{name:"Loom",color:"#625DF5",path:"M24 10.665h-7.018l6.078-3.509-1.335-2.312-6.078 3.509 3.508-6.077L16.843.94l-3.508 6.077V0h-2.67v7.018L7.156.94 4.844 2.275l3.509 6.077-6.078-3.508L.94 7.156l6.078 3.509H0v2.67h7.017L.94 16.844l1.335 2.313 6.077-3.508-3.509 6.077 2.312 1.335 3.509-6.078V24h2.67v-7.017l3.508 6.077 2.312-1.335-3.509-6.078 6.078 3.509 1.335-2.313-6.077-3.508h7.017v-2.67H24zm-12 4.966a3.645 3.645 0 1 1 0-7.29 3.645 3.645 0 0 1 0 7.29z"},{name:"Intercom",path:"M21 0H3C1.343 0 0 1.343 0 3v18c0 1.658 1.343 3 3 3h18c1.658 0 3-1.342 3-3V3c0-1.657-1.342-3-3-3zm-5.801 4.399c0-.44.36-.8.802-.8.44 0 .8.36.8.8v10.688c0 .442-.36.801-.8.801-.443 0-.802-.359-.802-.801V4.399zM11.2 3.994c0-.44.357-.799.8-.799s.8.359.8.799v11.602c0 .44-.357.8-.8.8s-.8-.36-.8-.8V3.994zm-4 .405c0-.44.359-.8.799-.8.443 0 .802.36.802.8v10.688c0 .442-.36.801-.802.801-.44 0-.799-.359-.799-.801V4.399zM3.199 6c0-.442.36-.8.802-.8.44 0 .799.358.799.8v7.195c0 .441-.359.8-.799.8-.443 0-.802-.36-.802-.8V6zM20.52 18.202c-.123.105-3.086 2.593-8.52 2.593-5.433 0-8.397-2.486-8.521-2.593-.335-.288-.375-.792-.086-1.128.285-.334.79-.375 1.125-.09.047.041 2.693 2.211 7.481 2.211 4.848 0 7.456-2.186 7.479-2.207.334-.289.839-.25 1.128.086.289.336.25.84-.086 1.128zm.281-5.007c0 .441-.36.8-.801.8-.441 0-.801-.36-.801-.8V6c0-.442.361-.8.801-.8.441 0 .801.357.801.8v7.195z"},{name:"Webflow",color:"#146EF5",path:"m24 4.515-7.658 14.97H9.149l3.205-6.204h-.144C9.566 16.713 5.621 18.973 0 19.485v-6.118s3.596-.213 5.71-2.435H0V4.515h6.417v5.278l.144-.001 2.622-5.277h4.854v5.244h.144l2.72-5.244H24Z"},{name:"Calendly",color:"#006BFF",path:"M19.655 14.262c.281 0 .557.023.828.064 0 .005-.005.01-.005.014-.105.267-.234.534-.381.786l-1.219 2.106c-1.112 1.936-3.177 3.127-5.411 3.127h-2.432c-2.23 0-4.294-1.191-5.412-3.127l-1.218-2.106a6.251 6.251 0 0 1 0-6.252l1.218-2.106C6.736 4.832 8.8 3.641 11.035 3.641h2.432c2.23 0 4.294 1.191 5.411 3.127l1.219 2.106c.147.252.271.519.381.786 0 .004.005.009.005.014-.267.041-.543.064-.828.064-1.816 0-2.501-.607-3.291-1.306-.764-.676-1.711-1.517-3.44-1.517h-1.029c-1.251 0-2.387.455-3.2 1.278-.796.805-1.233 1.904-1.233 3.099v1.411c0 1.196.437 2.295 1.233 3.099.813.823 1.949 1.278 3.2 1.278h1.034c1.729 0 2.676-.841 3.439-1.517.791-.703 1.471-1.306 3.287-1.301Zm.005-3.237c.399 0 .794-.036 1.179-.11-.002-.004-.002-.01-.002-.014-.073-.414-.193-.823-.349-1.218.731-.12 1.407-.396 1.986-.819 0-.004-.005-.013-.005-.018-.331-1.085-.832-2.101-1.489-3.03-.649-.915-1.435-1.719-2.331-2.395-1.867-1.398-4.088-2.138-6.428-2.138-1.448 0-2.855.28-4.175.841-1.273.543-2.423 1.315-3.407 2.299S2.878 6.552 2.341 7.83c-.557 1.324-.842 2.726-.842 4.175 0 1.448.281 2.855.842 4.174.542 1.274 1.314 2.423 2.298 3.407s2.129 1.761 3.407 2.299c1.324.556 2.727.841 4.175.841 2.34 0 4.561-.74 6.428-2.137a10.815 10.815 0 0 0 2.331-2.396c.652-.929 1.158-1.949 1.489-3.03 0-.004.005-.014.005-.018-.579-.423-1.255-.699-1.986-.819.161-.395.276-.804.349-1.218.005-.009.005-.014.005-.023.869.166 1.692.506 2.404 1.035.685.505.552 1.075.446 1.416C22.184 20.437 17.619 24 12.221 24c-6.625 0-12-5.375-12-12s5.37-12 12-12c5.398 0 9.963 3.563 11.471 8.464.106.341.239.915-.446 1.421-.717.529-1.535.873-2.404 1.034.128.716.128 1.45 0 2.166-.387-.074-.782-.11-1.182-.11-4.184 0-3.968 2.823-6.736 2.823h-1.029c-1.899 0-3.15-1.357-3.15-3.095v-1.411c0-1.738 1.251-3.094 3.15-3.094h1.034c2.768 0 2.552 2.823 6.731 2.827Z"}],zt=`
.ui-ig {
  /* 1 unit of the layout grid – 1520 × 560 with 9 columns, narrower with fewer */
  --u: calc(100cqw / var(--ui-ig-w, 1520));
  --ui-ig-ink: #0a0a0a;
  /* Tile fill as RGB channels, so each tile can set its own opacity */
  --ui-ig-tile: 255 255 255;
  --ui-ig-border: 0 0 0;
  --ui-ig-border-a: 0.15;
  --ui-ig-shadow-a: 1;
  --ui-ig-center: #ffffff;
  --ui-ig-center-border: rgba(0, 0, 0, 0.14);
  --ui-ig-center-shadow: 0 calc(16 * var(--u)) calc(18 * var(--u)) calc(-12 * var(--u)) rgba(0, 0, 0, 0.14);
  --ui-ig-ease: cubic-bezier(0.22, 1, 0.36, 1);
  position: relative;
  width: 100%;
  aspect-ratio: var(--ui-ig-w, 1520) / 560;
  container-type: inline-size;
}
.ui-ig *, .ui-ig *::before, .ui-ig *::after { box-sizing: border-box; }

/* ---------- Tiles ---------- */

.ui-ig-tile {
  --s: 140;
  position: absolute;
  left: calc((var(--x) - var(--s) / 2) * var(--u));
  top: calc((var(--y) - var(--s) / 2) * var(--u));
  width: calc(var(--s) * var(--u));
  height: calc(var(--s) * var(--u));
  display: grid;
  place-items: center;
  border-radius: calc(22 * var(--u));
  background: rgb(var(--ui-ig-tile) / var(--ui-ig-a));
  box-shadow:
    inset 0 0 0 calc(1 * var(--u)) rgb(var(--ui-ig-border) / calc(var(--ui-ig-border-a) * (0.7 + 0.3 * var(--ui-ig-k)))),
    /* Only below the tile: a negative spread keeps it from showing left, right and above */
    0 calc(12 * var(--u)) calc(14 * var(--u)) calc(-10 * var(--u)) rgb(0 0 0 / calc(0.06 * (0.65 + 0.35 * var(--ui-ig-k)) * var(--ui-ig-shadow-a)));
  transition: transform 0.35s var(--ui-ig-ease), background-color 0.35s var(--ui-ig-ease), box-shadow 0.35s var(--ui-ig-ease);
}
/* Hover: the tile stays put and turns fully white, its logo grows a little from the centre */
.ui-ig-tile:not(.ui-ig-tile--center):hover { --ui-ig-a: 1; }
.ui-ig-tile:hover .ui-ig-logo { transform: scale(1.18); }

.ui-ig-logo {
  width: calc(52 * var(--u));
  height: calc(52 * var(--u));
  fill: var(--ui-ig-c, var(--ui-ig-ink));
  transition: transform 0.35s var(--ui-ig-ease);
}

/* The centre: larger, pure white, a stronger shadow and the product mark */
.ui-ig-tile--center {
  --s: 168;
  z-index: 1;
  border-radius: calc(28 * var(--u));
  background: var(--ui-ig-center);
  box-shadow: inset 0 0 0 calc(1 * var(--u)) var(--ui-ig-center-border), var(--ui-ig-center-shadow);
  color: var(--ui-ig-ink);
}
.ui-ig-mark {
  width: calc(68 * var(--u));
  height: calc(68 * var(--u));
  fill: var(--ui-ig-ink);
}
.ui-ig-mark-soft { opacity: 0.32; }
.ui-ig-mark-core { fill: var(--ui-ig-center); }

@media (prefers-reduced-motion: reduce) {
  .ui-ig-tile { transition: none; }
  .ui-ig-logo { transition: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-ig {
  --ui-ig-ink: #ededed;
  --ui-ig-tile: 35 35 38;
  --ui-ig-border: 255 255 255;
  --ui-ig-border-a: 0.1;
  --ui-ig-shadow-a: 4;
  --ui-ig-center: #2a2a2d;
  --ui-ig-center-border: rgba(255, 255, 255, 0.16);
  --ui-ig-center-shadow: 0 calc(16 * var(--u)) calc(18 * var(--u)) calc(-12 * var(--u)) rgba(0, 0, 0, 0.5);
}
:where(.dark, [data-theme="dark"]) .ui-ig-logo { fill: var(--ui-ig-cd, var(--ui-ig-c, var(--ui-ig-ink))); }
`;Q("b",Object.freeze(Object.defineProperty({__proto__:null,IntegrationGrid:At},Symbol.toStringTag,{value:"Module"})));const Pe=[{title:"Triggered by events",hint:"Webhooks",icon:"bolt"},{title:"Grounded in your data",hint:"Context",icon:"database"},{title:"Connected to your apps",hint:"APIs",icon:"plug"},{title:"Works with any model",hint:"Routing",icon:"spark"},{title:"Traced at every step",hint:"Logs",icon:"pulse"}],D=104,Lt=26,We=34,St=24,Ye=9,Nt=168,Ot=109;function Bt({items:a=Pe,defaultIndex:l=0,interval:r=2600,onChange:y,className:E}){const v="ui-lyr"+s.useId().replace(/[^a-zA-Z0-9_-]/g,""),t=(a.length?a:Pe).slice(0,5),[d,m]=s.useState(Math.min(l,t.length-1)),[w,k]=s.useState(!1),S=s.useRef(!1);s.useEffect(()=>{if(w||S.current||t.length<2||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;const _=window.setInterval(()=>m(F=>(F+1)%t.length),r);return()=>window.clearInterval(_)},[w,r,t.length]);const z=_=>{S.current=!0,m(_),y?.(_)},Z=t.length-1,O=_=>Ot+_*Lt-(_<d?We+St:_===d&&d<Z?We:0);return e.jsxs("div",{className:["ui-lyr",E].filter(Boolean).join(" "),onMouseEnter:()=>k(!0),onMouseLeave:()=>k(!1),onFocus:()=>k(!0),onBlur:()=>k(!1),children:[e.jsx("style",{href:"ui-layer-stack",precedence:"default",children:Vt}),e.jsxs("svg",{className:"ui-lyr-stack",viewBox:"0 0 600 400","aria-hidden":"true",children:[e.jsx("defs",{children:e.jsx("filter",{id:`${v}-glow`,x:"-60%",y:"-120%",width:"220%",height:"340%",children:e.jsx("feGaussianBlur",{stdDeviation:"14"})})}),t.map((_,F)=>e.jsxs("g",{className:"ui-lyr-layer","data-active":F===d?"":void 0,"data-above":F<d?"":void 0,style:{transform:`translate(${Nt}px, ${O(F)}px)`},children:[e.jsx("ellipse",{className:"ui-lyr-glow",cx:0,cy:D/2+Ye+18,rx:70,ry:24,filter:`url(#${v}-glow)`}),e.jsxs("g",{transform:`translate(0 ${Ye}) matrix(1 0.5 -1 0.5 0 0)`,children:[e.jsx("rect",{className:"ui-lyr-side",width:D,height:D,rx:9}),e.jsx("rect",{className:"ui-lyr-side-on",width:D,height:D,rx:9})]}),e.jsxs("g",{transform:"matrix(1 0.5 -1 0.5 0 0)",children:[e.jsx("rect",{className:"ui-lyr-face",width:D,height:D,rx:9}),e.jsx("rect",{className:"ui-lyr-face-on",width:D,height:D,rx:9}),e.jsx("g",{className:"ui-lyr-icon",transform:`translate(${D/2-18} ${D/2-18}) scale(1.5)`,children:Rt[_.icon??"bolt"]})]})]},F)).reverse()]}),e.jsxs("div",{className:"ui-lyr-menu",role:"tablist","aria-label":"Layers","aria-orientation":"vertical",children:[e.jsx("span",{className:"ui-lyr-pill","aria-hidden":"true",style:{transform:`translateY(calc(${d} * var(--ui-lyr-row)))`}}),t.map((_,F)=>e.jsxs("button",{type:"button",role:"tab","aria-selected":F===d,tabIndex:F===d?0:-1,className:"ui-lyr-row",onClick:()=>z(F),onKeyDown:h=>{const $=h.key==="ArrowDown"?F+1:h.key==="ArrowUp"?F-1:null;if($===null)return;h.preventDefault();const n=($+t.length)%t.length;z(n),h.currentTarget.parentElement?.children[n+1]?.focus()},children:[e.jsx("span",{className:"ui-lyr-title",children:_.title}),_.hint&&e.jsx("span",{className:"ui-lyr-hint",children:_.hint})]},F))]})]})}const Rt={bolt:e.jsx("path",{d:"M13 3 5 13.5h6L10 21l8-10.5h-6L13 3Z"}),database:e.jsxs(e.Fragment,{children:[e.jsx("ellipse",{cx:"12",cy:"6",rx:"7",ry:"3"}),e.jsx("path",{d:"M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3"})]}),plug:e.jsx("path",{d:"M9 3v5M15 3v5M6.5 8h11v3a5.5 5.5 0 0 1-11 0V8ZM12 16.5V21"}),spark:e.jsx("path",{d:"M12 3c.6 4.6 2.4 6.4 7 7-4.6.6-6.4 2.4-7 7-.6-4.6-2.4-6.4-7-7 4.6-.6 6.4-2.4 7-7ZM18.5 15.5c.2 1.5.8 2.1 2.3 2.3-1.5.2-2.1.8-2.3 2.3-.2-1.5-.8-2.1-2.3-2.3 1.5-.2 2.1-.8 2.3-2.3Z"}),pulse:e.jsx("path",{d:"M3 12h4l2.5-6 5 12 2.5-6h4"})},Vt=`
.ui-lyr {
  /* 1 unit of the 600 × 400 layout grid */
  --u: calc(100cqw / 600);
  --ui-lyr-row: calc(52 * var(--u));
  /* The accent blue used across the library */
  --ui-lyr-accent: #2f6bff;
  --ui-lyr-accent-deep: #2557d9;
  --ui-lyr-tint: #e9f0ff;
  --ui-lyr-glow: rgba(47, 107, 255, 0.28);
  --ui-lyr-face: rgba(255, 255, 255, 0.6);
  --ui-lyr-edge: rgba(10, 10, 10, 0.11);
  --ui-lyr-side: #ececef;
  --ui-lyr-face-above: rgba(255, 255, 255, 0.3);
  --ui-lyr-side-above: rgba(236, 236, 239, 0.55);
  --ui-lyr-panel: #f5f5f5;
  --ui-lyr-pill: #ffffff;
  --ui-lyr-pill-ring: #e5e5e5;
  --ui-lyr-text: #171717;
  --ui-lyr-muted: #8f8f8f;
  --ui-lyr-ease: cubic-bezier(0.65, 0, 0.25, 1);
  position: relative;
  width: 100%;
  aspect-ratio: 3 / 2;
  container-type: inline-size;
  font-family: "Inter", ui-sans-serif, system-ui, -apple-system, sans-serif;
  -webkit-font-smoothing: antialiased;
}
.ui-lyr *, .ui-lyr *::before, .ui-lyr *::after { box-sizing: border-box; }

/* ---------- Stack ---------- */

.ui-lyr-stack { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.ui-lyr-layer { transition: transform 560ms var(--ui-lyr-ease); }
.ui-lyr-glow {
  fill: var(--ui-lyr-glow);
  opacity: 0;
  transition: opacity 420ms ease;
}
.ui-lyr-layer[data-active] .ui-lyr-glow { opacity: 1; }
.ui-lyr-side-on {
  fill: var(--ui-lyr-accent-deep);
  opacity: 0;
  transition: opacity 360ms ease;
}
.ui-lyr-side {
  fill: var(--ui-lyr-side);
  stroke: var(--ui-lyr-edge);
  stroke-width: 1;
  vector-effect: non-scaling-stroke;
  transition: fill 360ms ease, stroke 360ms ease;
}
.ui-lyr-face {
  fill: var(--ui-lyr-face);
  stroke: var(--ui-lyr-edge);
  stroke-width: 1;
  vector-effect: non-scaling-stroke;
  transition: fill 360ms ease, stroke 360ms ease;
}
.ui-lyr-face-on {
  fill: var(--ui-lyr-tint);
  stroke: var(--ui-lyr-accent);
  opacity: 0;
  stroke-width: 1.6;
  vector-effect: non-scaling-stroke;
  transition: opacity 360ms ease;
}
.ui-lyr-icon {
  fill: none;
  stroke: var(--ui-lyr-accent);
  stroke-width: 1.5;
  stroke-linecap: round;
  stroke-linejoin: round;
  opacity: 0;
  transition: opacity 300ms ease;
}
/* Layers above the chosen one turn more glassy, so its color shows through */
.ui-lyr-layer[data-above] .ui-lyr-face { fill: var(--ui-lyr-face-above); }
.ui-lyr-layer[data-above] .ui-lyr-side { fill: var(--ui-lyr-side-above); }
.ui-lyr-layer[data-active] .ui-lyr-side-on { opacity: 1; }
.ui-lyr-layer[data-active] .ui-lyr-face-on { opacity: 1; }
.ui-lyr-layer[data-active] .ui-lyr-icon { opacity: 1; transition-delay: 120ms; }

/* ---------- Menu ---------- */

.ui-lyr-menu {
  position: absolute;
  left: calc(326 * var(--u));
  top: 50%;
  width: calc(248 * var(--u));
  padding: calc(8 * var(--u));
  transform: translateY(-50%);
  border-radius: calc(18 * var(--u));
  background: var(--ui-lyr-panel);
}
/* White card that glides behind the chosen row */
.ui-lyr-pill {
  position: absolute;
  left: calc(8 * var(--u));
  right: calc(8 * var(--u));
  top: calc(8 * var(--u));
  height: var(--ui-lyr-row);
  border-radius: calc(12 * var(--u));
  background: var(--ui-lyr-pill);
  box-shadow: 0 0 0 1px var(--ui-lyr-pill-ring), 0 1px 2px rgba(0, 0, 0, 0.05);
  transition: transform 460ms var(--ui-lyr-ease);
}
.ui-lyr-row {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: calc(10 * var(--u));
  width: 100%;
  height: var(--ui-lyr-row);
  margin: 0;
  padding: 0 calc(14 * var(--u));
  border: 0;
  border-radius: calc(12 * var(--u));
  background: transparent;
  font: inherit;
  text-align: left;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}
.ui-lyr-row:focus-visible { outline: 2px solid var(--ui-lyr-accent); outline-offset: -2px; }
.ui-lyr-title {
  flex: 0 1 auto;
  min-width: 0;
  overflow: hidden;
  font-size: calc(14 * var(--u));
  font-weight: 500;
  line-height: 1.3;
  letter-spacing: -0.01em;
  white-space: nowrap;
  text-overflow: ellipsis;
  color: var(--ui-lyr-text);
  transition: color 300ms ease;
}
.ui-lyr-hint {
  /* The title comes first – the hint gives way and ends in … */
  flex: 0 10000 auto;
  min-width: 0;
  max-width: 45%;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  font-size: calc(12 * var(--u));
  line-height: 1.3;
  color: var(--ui-lyr-muted);
}
.ui-lyr-row[aria-selected="true"] .ui-lyr-title { color: var(--ui-lyr-accent); }

@media (prefers-reduced-motion: reduce) {
  .ui-lyr-layer, .ui-lyr-glow, .ui-lyr-pill { transition: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-lyr {
  --ui-lyr-accent: #6b95ff;
  --ui-lyr-accent-deep: #2f6bff;
  --ui-lyr-tint: #1f2c4d;
  --ui-lyr-glow: rgba(47, 107, 255, 0.3);
  --ui-lyr-face: rgba(255, 255, 255, 0.04);
  --ui-lyr-edge: rgba(255, 255, 255, 0.13);
  --ui-lyr-side: #26262a;
  --ui-lyr-face-above: rgba(255, 255, 255, 0.025);
  --ui-lyr-side-above: rgba(38, 38, 42, 0.5);
  --ui-lyr-panel: #161618;
  --ui-lyr-pill: #232326;
  --ui-lyr-pill-ring: rgba(255, 255, 255, 0.08);
  --ui-lyr-text: #ededed;
  --ui-lyr-muted: #8f8f8f;
}
`;Q("l",Object.freeze(Object.defineProperty({__proto__:null,LayerStack:Bt},Symbol.toStringTag,{value:"Module"})));const qe=[["tl",67,27,117,77],["tr",203,27,203,77],["bl",67,163,117,163],["br",203,163,203,163]];function Gt({className:a,label:l="A ChatGPT tile connected to Gmail and Grok, surrounded by empty tiles"}){const r=Xe(),y=Tt();return e.jsxs("div",{className:["ui-ls",a].filter(Boolean).join(" "),role:"img","aria-label":l,children:[e.jsx("style",{href:"ui-lead-sourcing",precedence:"default",children:Dt}),e.jsxs("svg",{className:"ui-ls-art",viewBox:"0 0 320 240","aria-hidden":"true",children:[e.jsxs("defs",{children:[e.jsxs("filter",{id:`${r}-tile`,x:"-30%",y:"-30%",width:"160%",height:"160%",children:[e.jsx("feGaussianBlur",{in:"SourceAlpha",stdDeviation:"4",result:"dropBlur"}),e.jsx("feOffset",{in:"dropBlur",dx:"0",dy:"3",result:"dropOffset"}),e.jsx("feFlood",{className:"ui-ls-drop",floodColor:"#000000",floodOpacity:"0.06",result:"dropColor"}),e.jsx("feComposite",{in:"dropColor",in2:"dropOffset",operator:"in",result:"dropShadow"}),e.jsx("feOffset",{in:"SourceAlpha",dx:"0",dy:"-4",result:"alphaUp"}),e.jsx("feComposite",{in:"SourceAlpha",in2:"alphaUp",operator:"out",result:"bottomSliver"}),e.jsx("feFlood",{className:"ui-ls-sliver",floodColor:"#EAECEF",floodOpacity:"1",result:"innerColor"}),e.jsx("feComposite",{in:"innerColor",in2:"bottomSliver",operator:"in",result:"innerShadow"}),e.jsxs("feMerge",{children:[e.jsx("feMergeNode",{in:"dropShadow"}),e.jsx("feMergeNode",{in:"SourceGraphic"}),e.jsx("feMergeNode",{in:"innerShadow"})]})]}),e.jsx("filter",{id:`${r}-blur`,x:"-100%",y:"-300%",width:"300%",height:"700%",children:e.jsx("feGaussianBlur",{stdDeviation:"10"})}),e.jsxs("linearGradient",{id:`${r}-blob`,x1:"0%",y1:"0%",x2:"100%",y2:"0%",children:[e.jsx("stop",{offset:"0%",stopColor:"#FFA0AB",stopOpacity:"0.6"}),e.jsx("stop",{offset:"33%",stopColor:"#FFB89E",stopOpacity:"0.6"}),e.jsx("stop",{offset:"66%",stopColor:"#C8A8E5",stopOpacity:"0.6"}),e.jsx("stop",{offset:"100%",stopColor:"#A8B5FF",stopOpacity:"0.6"})]}),e.jsxs("linearGradient",{id:`${r}-edge`,x1:"0%",y1:"0%",x2:"100%",y2:"0%",children:[e.jsx("stop",{className:"ui-ls-gray",offset:"0%",stopColor:"#E4E7EC"}),e.jsx("stop",{offset:"18%",stopColor:"#FFB5BC"}),e.jsx("stop",{offset:"40%",stopColor:"#FFC5AB"}),e.jsx("stop",{offset:"60%",stopColor:"#D5BBEF"}),e.jsx("stop",{offset:"82%",stopColor:"#B5C0FF"}),e.jsx("stop",{className:"ui-ls-gray",offset:"100%",stopColor:"#E4E7EC"})]}),e.jsxs("linearGradient",{id:`${r}-shine`,gradientUnits:"userSpaceOnUse",x1:"-195",y1:"120",x2:"195",y2:"120",children:[e.jsx("stop",{className:"ui-ls-gray",offset:"0%",stopColor:"#E4E7EC"}),e.jsx("stop",{className:"ui-ls-gray",offset:"43%",stopColor:"#E4E7EC"}),e.jsx("stop",{offset:"46%",stopColor:"#FF6B5C"}),e.jsx("stop",{offset:"48%",stopColor:"#FFB89E"}),e.jsx("stop",{offset:"50%",stopColor:"#C8A8E5"}),e.jsx("stop",{offset:"52%",stopColor:"#A8B5FF"}),e.jsx("stop",{className:"ui-ls-gray",offset:"56%",stopColor:"#E4E7EC"}),e.jsx("stop",{className:"ui-ls-gray",offset:"100%",stopColor:"#E4E7EC"}),!y&&e.jsxs(e.Fragment,{children:[e.jsx("animate",{attributeName:"x1",values:"-195;125;125",keyTimes:"0;0.3;1",dur:"3.6s",repeatCount:"indefinite"}),e.jsx("animate",{attributeName:"x2",values:"195;515;515",keyTimes:"0;0.3;1",dur:"3.6s",repeatCount:"indefinite"})]})]}),qe.map(([E,v,t,d,m])=>e.jsxs("g",{children:[e.jsxs("radialGradient",{id:`${r}-fade-${E}`,gradientUnits:"userSpaceOnUse",cx:d,cy:m,r:"78",children:[e.jsx("stop",{offset:"0%",stopColor:"#FFFFFF"}),e.jsx("stop",{offset:"38%",stopColor:"#FFFFFF"}),e.jsx("stop",{offset:"100%",stopColor:"#000000"})]}),e.jsx("mask",{id:`${r}-mask-${E}`,maskUnits:"userSpaceOnUse",x:v-16,y:t-16,width:"82",height:"88",children:e.jsx("rect",{x:v-16,y:t-16,width:"82",height:"88",fill:`url(#${r}-fade-${E})`})})]},E)),e.jsxs("linearGradient",{id:`${r}-ends`,gradientUnits:"userSpaceOnUse",x1:"25",y1:"120",x2:"295",y2:"120",children:[e.jsx("stop",{offset:"0%",stopColor:"#000000"}),e.jsx("stop",{offset:"22%",stopColor:"#FFFFFF"}),e.jsx("stop",{offset:"78%",stopColor:"#FFFFFF"}),e.jsx("stop",{offset:"100%",stopColor:"#000000"})]}),e.jsx("mask",{id:`${r}-ends-mask`,maskUnits:"userSpaceOnUse",x:"20",y:"115",width:"280",height:"10",children:e.jsx("rect",{x:"20",y:"115",width:"280",height:"10",fill:`url(#${r}-ends)`})})]}),e.jsx("ellipse",{cx:"160",cy:"152",rx:"22",ry:"8",fill:`url(#${r}-blob)`,filter:`url(#${r}-blur)`}),e.jsx("line",{x1:"25",y1:"120",x2:"295",y2:"120",stroke:`url(#${r}-shine)`,strokeWidth:"1.5",mask:`url(#${r}-ends-mask)`}),e.jsx("rect",{x:"45",y:"95",width:"50",height:"50",rx:"10",className:"ui-ls-tile",fill:"#FFFFFF",stroke:"#E4E7EC",strokeWidth:"0.5",filter:`url(#${r}-tile)`}),e.jsx(Ut,{x:58,y:110.45,width:24}),e.jsx("rect",{x:"225",y:"95",width:"50",height:"50",rx:"10",className:"ui-ls-tile",fill:"#FFFFFF",stroke:"#E4E7EC",strokeWidth:"0.5",filter:`url(#${r}-tile)`}),e.jsx(Ht,{x:238,y:107,size:26}),qe.map(([E,v,t])=>e.jsx("g",{mask:`url(#${r}-mask-${E})`,children:e.jsx("rect",{x:v,y:t,width:"50",height:"50",rx:"10",className:"ui-ls-tile",fill:"#FFFFFF",stroke:"#E4E7EC",strokeWidth:"0.5",filter:`url(#${r}-tile)`})},E)),e.jsx("rect",{x:"128",y:"88",width:"64",height:"64",rx:"14",className:"ui-ls-tile",fill:"#FFFFFF",stroke:"#E4E7EC",strokeWidth:"0.5",filter:`url(#${r}-tile)`}),e.jsx("path",{d:"M128 138 A 14 14 0 0 0 142 152 L178 152 A 14 14 0 0 0 192 138",fill:"none",stroke:`url(#${r}-edge)`,strokeWidth:"0.5"}),e.jsx(Zt,{x:146,y:106,size:28})]})]})}const Xe=()=>"ui-ls"+s.useId().replace(/[^a-zA-Z0-9_-]/g,"");function Tt(){return s.useSyncExternalStore(a=>{const l=matchMedia("(prefers-reduced-motion: reduce)");return l.addEventListener("change",a),()=>l.removeEventListener("change",a)},()=>matchMedia("(prefers-reduced-motion: reduce)").matches,()=>!1)}const Ut=({x:a,y:l,width:r})=>{const y=Xe();return e.jsxs("svg",{x:a,y:l,width:r,height:r*44.8722/56.4108,viewBox:"0 0 56.4108 44.8722",fill:"none",children:[e.jsx("path",{d:"M44.2255 5.76727H56.4051V41.0239C56.4051 43.148 54.683 44.8701 52.5589 44.8701H46.1486C45.8961 44.8701 45.646 44.8204 45.4127 44.7237C45.1794 44.6271 44.9674 44.4854 44.7888 44.3069C44.6102 44.1283 44.4686 43.9163 44.3719 43.683C44.2753 43.4497 44.2255 43.1996 44.2255 42.947V5.76727Z",fill:`url(#${y}-0)`}),e.jsx("path",{d:"M12.1796 5.76727H0V41.0239C0 43.148 1.72213 44.8701 3.84618 44.8701H10.2565C10.509 44.8701 10.7591 44.8204 10.9924 44.7237C11.2257 44.6271 11.4377 44.4854 11.6163 44.3069C11.7949 44.1283 11.9365 43.9163 12.0332 43.683C12.1298 43.4497 12.1796 43.1996 12.1796 42.947V5.76727Z",fill:"#FC413D"}),e.jsx("path",{d:"M10.0085 1.42778C7.43377 -0.736342 3.5924 -0.403647 1.42828 2.17105C-0.735843 4.74543 -0.403148 8.58681 2.17155 10.7512L26.5557 31.2479C27.0178 31.6362 27.602 31.8492 28.2056 31.8492C28.8091 31.8492 29.3934 31.6362 29.8554 31.2479L54.2396 10.7509C56.814 8.58681 57.1467 4.74543 54.9825 2.17073C52.8184 -0.403648 48.977 -0.736342 46.4027 1.42778L28.2054 16.724L10.0085 1.42778Z",fill:`url(#${y}-1)`}),e.jsxs("defs",{children:[e.jsxs("linearGradient",{id:`${y}-0`,x1:"50.3153",y1:"5.76727",x2:"50.3153",y2:"44.8701",gradientUnits:"userSpaceOnUse",children:[e.jsx("stop",{stopColor:"#60D673"}),e.jsx("stop",{offset:"0.17",stopColor:"#42C868"}),e.jsx("stop",{offset:"0.39",stopColor:"#0EBC5F"}),e.jsx("stop",{offset:"0.62",stopColor:"#00A9BB"}),e.jsx("stop",{offset:"0.86",stopColor:"#3C90FF"}),e.jsx("stop",{offset:"1",stopColor:"#3186FF"})]}),e.jsxs("linearGradient",{id:`${y}-1`,x1:"6.04194e-05",y1:"6.45153",x2:"56.4107",y2:"6.45153",gradientUnits:"userSpaceOnUse",children:[e.jsx("stop",{offset:"0.08",stopColor:"#FF63A0"}),e.jsx("stop",{offset:"0.3",stopColor:"#FC413D"}),e.jsx("stop",{offset:"0.5",stopColor:"#FC413D"}),e.jsx("stop",{offset:"0.65",stopColor:"#FC413D"}),e.jsx("stop",{offset:"0.72",stopColor:"#FC5C30"}),e.jsx("stop",{offset:"0.86",stopColor:"#FEB10C"}),e.jsx("stop",{offset:"0.91",stopColor:"#FEC700"}),e.jsx("stop",{offset:"0.96",stopColor:"#FFDB0F"})]})]})]})},Dt=`
.ui-ls {
  position: relative;
  width: 100%;
  aspect-ratio: 3 / 2;
  overflow: hidden;
}
.ui-ls-art {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-ls-tile { fill: #232326; stroke: rgba(255, 255, 255, 0.08); }
:where(.dark, [data-theme="dark"]) .ui-ls-drop { flood-opacity: 0.4; }
:where(.dark, [data-theme="dark"]) .ui-ls-sliver { flood-color: #1a1a1c; }
:where(.dark, [data-theme="dark"]) .ui-ls-gray { stop-color: #3a3a3f; }
:where(.dark, [data-theme="dark"]) .ui-ls-mark { fill: #ededed; }
`,Zt=({x:a,y:l,size:r})=>e.jsx("svg",{x:a,y:l,width:r,height:r,viewBox:"0 0 68.614 68.002",overflow:"visible",children:e.jsx("path",{className:"ui-ls-mark",fill:"#171717",d:"M26.3166 24.7525V18.2923C26.3166 17.7482 26.5208 17.3401 26.9966 17.0684L39.9853 9.5882C41.7533 8.56821 43.8615 8.09244 46.0372 8.09244C54.1973 8.09244 59.3658 14.4167 59.3658 21.1486C59.3658 21.6245 59.3658 22.1686 59.2976 22.7127L45.8331 14.8243C45.0172 14.3486 44.2009 14.3486 43.385 14.8243L26.3166 24.7525ZM56.6454 49.9134V34.4766C56.6454 33.5244 56.2371 32.8444 55.4213 32.3685L38.3529 22.4403L43.9291 19.244C44.405 18.9723 44.8131 18.9723 45.289 19.244L58.2776 26.7242C62.018 28.9005 64.5338 33.5244 64.5338 38.0122C64.5338 43.1802 61.4739 47.9406 56.6454 49.9128V49.9134ZM22.3045 36.3131L16.7284 33.0492C16.2526 32.7775 16.0484 32.3692 16.0484 31.8251V16.8649C16.0484 9.58891 21.6245 4.08038 29.1729 4.08038C32.0293 4.08038 34.6809 5.03262 36.9255 6.7326L23.5292 14.485C22.7134 14.9608 22.3052 15.6408 22.3052 16.5932V36.3137L22.3045 36.3131ZM34.307 43.2491L26.3166 38.7611V29.2412L34.307 24.7532L42.2968 29.2412V38.7611L34.307 43.2491ZM39.4411 63.9219C36.5848 63.9219 33.9333 62.9697 31.6886 61.2699L45.0848 53.5173C45.9007 53.0415 46.3089 52.3615 46.3089 51.4091V31.6886L51.9533 34.9525C52.4291 35.2242 52.6333 35.6324 52.6333 36.1766V51.1369C52.6333 58.4128 46.9889 63.9214 39.4411 63.9214V63.9219ZM23.3245 48.7576L10.3358 41.2775C6.59541 39.1011 4.07967 34.4773 4.07967 29.9894C4.07967 24.7532 7.2078 20.0612 12.0356 18.0889V33.5933C12.0356 34.5455 12.4439 35.2255 13.2597 35.7014L30.2605 45.5613L24.6844 48.7576C24.2086 49.0293 23.8003 49.0293 23.3245 48.7576ZM22.5769 59.9099C14.8926 59.9099 9.24834 54.1297 9.24834 46.9895C9.24834 46.4454 9.31651 45.9013 9.38411 45.3572L22.7804 53.1097C23.5962 53.5856 24.4127 53.5856 25.2284 53.1097L42.2968 43.2498V49.71C42.2968 50.2541 42.0927 50.6622 41.6168 50.9339L28.6283 58.4141C26.8601 59.4341 24.752 59.9099 22.5762 59.9099H22.5769ZM39.4411 68.0017C47.6694 68.0017 54.5372 62.1538 56.1019 54.4013C63.718 52.4291 68.6141 45.2889 68.6141 38.0129C68.6141 33.2526 66.5743 28.6288 62.9021 25.2966C63.2421 23.8685 63.4462 22.4403 63.4462 21.0129C63.4462 11.2887 55.5578 4.01207 46.4454 4.01207C44.6098 4.01207 42.8416 4.28375 41.0735 4.89614C38.0129 1.90392 33.7968 0 29.1729 0C20.9447 0 14.0769 5.84782 12.5122 13.6003C4.89614 15.5725 0 22.7127 0 29.9887C0 34.749 2.03983 39.3728 5.71204 42.705C5.37205 44.1331 5.16797 45.5613 5.16797 46.9889C5.16797 56.713 13.0563 63.9895 22.1686 63.9895C24.0044 63.9895 25.7725 63.7179 27.5407 63.1055C30.6005 66.0977 34.8166 68.0017 39.4411 68.0017Z"})}),Ht=({x:a,y:l,size:r})=>e.jsxs("svg",{x:a,y:l,width:r,height:r,viewBox:"0 0 33.4 32",overflow:"visible",children:[e.jsx("path",{className:"ui-ls-mark",fill:"#171717",d:"M12.8734 20.5407L23.9549 12.3506C24.4982 11.9491 25.2747 12.1057 25.5336 12.7294C26.896 16.0185 26.2873 19.9712 23.5766 22.6851C20.866 25.3989 17.0944 25.9941 13.6471 24.6386L9.88123 26.3843C15.2826 30.0806 21.8416 29.1665 25.9403 25.0601C29.1914 21.8051 30.1983 17.3683 29.2568 13.3673L29.2653 13.3758C27.9 7.49809 29.601 5.14871 33.0853 0.344576C33.1677 0.230667 33.2502 0.116757 33.3327 0L28.7476 4.59055V4.57631L12.8706 20.5436"}),e.jsx("path",{className:"ui-ls-mark",fill:"#171717",d:"M10.5867 22.5312C6.70979 18.8234 7.37821 13.0852 10.6862 9.77618C13.1323 7.3271 17.14 6.32755 20.6385 7.79698L24.3959 6.05986C23.719 5.57005 22.8514 5.04322 21.8559 4.67301C17.3562 2.81914 11.969 3.7418 8.31115 7.40114C4.79271 10.9238 3.68626 16.3402 5.58628 20.9621C7.0056 24.4164 4.67893 26.8597 2.3352 29.3259C1.50465 30.2001 0.67126 31.0744 0 31.9999L10.5838 22.534"})]});Q("c",Object.freeze(Object.defineProperty({__proto__:null,LeadSourcing:Gt},Symbol.toStringTag,{value:"Module"})))})}}));
