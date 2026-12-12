System.register(["./runtime.js"],(function(k,me){"use strict";var n,e,O;return{setters:[N=>{n=N.r,e=N.j,O=N.R}],execute:(function(){const N=["#44adff","#b282ff","#f451a5","#ffad4f","#3bcbba","#65d593","#f77961","#8e97ff"];function Q({i:t=0}){return e.jsx("span",{className:"mark",style:{color:N[t%N.length]}})}const W=[["Checkout agent","set up the plans in","Pro · Team","9:15 AM"],["Copy agent","drafted the plan copy in","Pricing copy","9:15 AM"],["Builder","created","PricingTable.tsx","9:17 AM"],["Checkout agent","added Stripe checkout to","checkout.ts","9:18 AM"],["Copy agent","left a note","","9:19 AM"],["Builder","merged both into","PR #482","9:20 AM"],["Builder","ran the tests","4 of 12 failed","9:21 AM"],["Builder","asks to retry","Stripe Elements","9:22 AM"]];function Z(){const[t,o]=n.useState(-1),[i,r]=n.useState("");return e.jsxs("div",{className:"local-agent-activity-log",children:[e.jsx("style",{children:Y}),e.jsxs("div",{className:"surface",children:[e.jsxs("div",{className:"line head",children:[e.jsx("b",{children:"Activity"}),e.jsx("span",{className:"fade",children:"Ship the pricing page"}),e.jsx("small",{className:"end",children:i||"Working"})]}),e.jsx("div",{className:"rail",children:W.map(([s,a,u,h],c)=>e.jsxs(O.Fragment,{children:[c===6&&e.jsx("div",{className:"fade",style:{marginLeft:"3em"},children:"Test"}),e.jsxs("button",{type:"button",className:"line item",onClick:()=>o(t===c?-1:c),children:[e.jsx("span",{className:"point",children:"•"}),e.jsx(Q,{i:[1,2,0,1,2,0,0,0][c]}),e.jsxs("span",{className:"fill",children:[e.jsx("b",{children:s})," ",e.jsx("span",{className:"fade",children:a})," ",u&&e.jsx("span",{className:"chip",children:u})," ",c===2&&"+184"," ",c===3&&"+62 −8"]}),e.jsx("small",{children:h})]}),c===4&&e.jsxs("div",{className:"panel",children:["Keep the annual toggle – ",e.jsx("span",{className:"blue",children:"@maya"})," ","asked for it last week – and put the savings right next to it."]}),t===c&&e.jsx("div",{className:"panel",children:["Monthly and annual plans","Benefit copy for two plans","184 lines added","62 additions, 8 removals","Maya · Product review","Checkout + Copy → Builder","8 passed, 4 failed","Retry using the Elements integration"][c]})]},a))}),e.jsx("div",{className:"line",children:i?e.jsxs("button",{type:"button",onClick:()=>r(""),children:[i," · Reset"]}):e.jsxs(e.Fragment,{children:[e.jsx("button",{type:"button",className:"end",onClick:()=>r("Declined"),children:"Not now"}),e.jsx("button",{type:"button",className:"cta",onClick:()=>r("Approved"),children:"Approve"})]})})]})]})}const Y='.local-agent-activity-log { width:100%; max-width:618px; margin:auto; container-type:inline-size; font:500 14px/1.4 "Inter Variable",Inter,Arial,sans-serif; letter-spacing:-.022em;color:#ececef; color-scheme:dark;text-align:left; --line:#343438;--shade:#2b2b2e;--gray:#a0a0a6;--blue:#57b3ff; --green:#64d991;--orange:#ffb347;--red:#f37077; *{box-sizing:border-box; min-width:0} .surface{background:#1d1d20; border-radius:1em;padding:1em;border:1px solid #29292d;overflow-wrap:anywhere} button,input,select,textarea{font:inherit;letter-spacing:inherit;color:inherit;border:none;background:transparent;padding:0;text-align:inherit} button,select{cursor:pointer;border-radius:.45em} button:enabled:hover,button[aria-pressed=true]{background-color:#ffffff12;color:white} button:disabled{opacity:.52} button:focus-visible,input:focus-visible{outline:2px solid var(--blue)} input:not([type=checkbox]),textarea,select{background:var(--shade); padding:.45em .7em; border-radius:.5em} svg{flex-shrink:0} b,strong{font-weight:620} small{font-size:.87em;color:var(--gray)} .line{display:flex; align-items:center;gap:.6em} .fill{flex:1} .end{margin-left:auto} .fade{color:var(--gray)} .blue{color:var(--blue)} .chip,code,kbd{display:inline-flex;align-items:center;gap:.4em;padding:.2em .5em;border-radius:.4em;background:var(--shade);font-size:.88em} .cta,.cta:enabled:hover{background:#f2f2f3;color:#151518;padding:.5em .85em;font-weight:600} .panel{background:#232326;padding:.85em;border:1px solid #29292d;border-radius:.8em} .item{width:100%;padding:.45em .2em} .head{margin-bottom:.85em} .meter i{display:block;height:100%;border-radius:inherit} .cols{display:grid;grid-template-columns:repeat(var(--columns,3),minmax(0,1fr));gap:.8em} .mark{display:inline-block;flex-shrink:0;width:.68em;height:.68em;border-radius:2px;background:currentColor} @container (max-width:440px){ .surface{font-size:min(14px,4cqw);padding:.8em} .line{gap:.4em} .cols{gap:.4em} } .rail{position:relative;} .rail:before{content:"";position:absolute;left:.58em;top:1em;bottom:1em;border-left:1px solid #398cc7;pointer-events:none}.rail .point{display:grid;place-items:center;width:1.25em;height:1.25em;border-radius:50%;flex:none;background:#203d55;color:#64baff;z-index:1}.rail .pending{background:#1d1d20;border:1px dashed #838388}.rail{max-height:28em;overflow:auto}.rail .panel{margin:.5em 4em}.rail .item{padding:.8em .1em}.rail:after{content:"";position:absolute;top:0;left:1em;border-right:1px solid var(--blue);height:19em;border-radius:0 0 1em 0;width:.8em;pointer-events:none}.point{margin-right:1em} }';k("a",Object.freeze(Object.defineProperty({__proto__:null,default:Z},Symbol.toStringTag,{value:"Module"})));const E="M40 0H290Q330 0 330 40V318Q330 338 344 348L364 362Q380 372 380 396V480Q380 520 340 520H40Q0 520 0 480V40Q0 0 40 0Z",V=[78,180,140,175,126,168,110],T=`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 380 520' preserveAspectRatio='none'><path d='${E}'/></svg>`)}") 0 0 / 100% 100% no-repeat`;function K({className:t,label:o="Blue folder on its side, with three documents peeking out behind a frosted front pocket"}){const i="ui-sf"+n.useId().replace(/[^a-zA-Z0-9_-]/g,"");return e.jsxs("div",{className:["ui-sf",t].filter(Boolean).join(" "),role:"img","aria-label":o,children:[e.jsx("style",{href:"ui-side-folder",precedence:"default",children:H}),e.jsxs("div",{className:"ui-sf-icon","aria-hidden":"true",children:[e.jsxs("svg",{className:"ui-sf-layer ui-sf-back",viewBox:"0 0 440 520",children:[e.jsx("defs",{children:e.jsxs("filter",{id:`${i}-hl`,x:"-10%",y:"-10%",width:"120%",height:"120%",children:[e.jsx("feGaussianBlur",{in:"SourceAlpha",stdDeviation:"4",result:"blur"}),e.jsx("feOffset",{in:"blur",dy:"3",result:"offset"}),e.jsx("feComposite",{in:"blur",in2:"offset",operator:"arithmetic",k2:"1",k3:"-1",result:"diff"}),e.jsx("feFlood",{floodColor:"#fff",floodOpacity:"0.65"}),e.jsx("feComposite",{in2:"diff",operator:"in",result:"light"}),e.jsx("feComposite",{in:"light",in2:"SourceAlpha",operator:"in"})]})}),e.jsx("rect",{x:"0",y:"18",width:"440",height:"486",rx:"36",fill:"#5bb7ea"}),e.jsx("rect",{x:"0",y:"18",width:"440",height:"486",rx:"36",fill:"#000",filter:`url(#${i}-hl)`})]}),e.jsxs("svg",{className:"ui-sf-layer",viewBox:"0 0 440 520",children:[e.jsxs("defs",{children:[e.jsxs("linearGradient",{id:`${i}-paper`,x1:"0",y1:"0",x2:"0",y2:"1",children:[e.jsx("stop",{offset:"0%",stopColor:"#fff"}),e.jsx("stop",{offset:"100%",stopColor:"#eaf2f8"})]}),e.jsxs("symbol",{id:`${i}-doc`,overflow:"visible",children:[e.jsx("rect",{x:"0.6",y:"0.6",width:"278.8",height:"348.8",rx:"19.4",fill:`url(#${i}-paper)`,stroke:"rgba(0,0,0,0.12)",strokeWidth:"1.2"}),V.map((r,s)=>e.jsx("rect",{x:"30",y:87+s*28,width:r,height:"9",rx:"4.5",fill:"rgba(0,0,0,0.12)"},s))]})]}),e.jsxs("g",{transform:"scale(1.15)",children:[e.jsx("use",{className:"ui-sf-doc ui-sf-doc--top",href:`#${i}-doc`}),e.jsx("use",{className:"ui-sf-doc ui-sf-doc--bottom",href:`#${i}-doc`}),e.jsx("use",{className:"ui-sf-doc ui-sf-doc--middle",href:`#${i}-doc`})]})]}),e.jsx("div",{className:"ui-sf-front",children:e.jsx("svg",{viewBox:"0 0 380 520",children:e.jsx("path",{d:E,fill:"none",stroke:"rgba(255,255,255,0.3)",strokeWidth:"4"})})})]})]})}const H=`
.ui-sf {
  --ui-sf-ease: cubic-bezier(0.2, 0.85, 0.25, 1);
  position: relative;
  width: 100%;
  aspect-ratio: 3 / 2;
  overflow: hidden;
  container-type: inline-size;
}

/* The folder is drawn on a 440 × 520 grid; cqw keeps every detail in proportion */
.ui-sf-icon {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 37%;
  aspect-ratio: 440 / 520;
  container-type: inline-size;
  perspective: 260cqw;
  perspective-origin: 40% 50%;
  transform: translate(-50%, -50%);
  transition: transform 0.6s var(--ui-sf-ease);
}
.ui-sf-icon:hover { transform: translate(-50%, -50%) scale(1.03); }

.ui-sf-layer { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.ui-sf-back {
  filter:
    drop-shadow(0 5.4cqw 6.4cqw rgba(60, 130, 180, 0.28))
    drop-shadow(0 1.8cqw 2.7cqw rgba(60, 130, 180, 0.16))
    drop-shadow(0 0.45cqw 0.9cqw rgba(60, 130, 180, 0.1));
}

/* Documents, in the 1.15 scaled space of the stack */
.ui-sf-doc {
  transform-box: fill-box;
  transform-origin: center;
  filter: drop-shadow(0 3px 4px rgba(0, 30, 60, 0.18));
  transition: transform 0.55s var(--ui-sf-ease);
}
.ui-sf-doc--top    { transform: translate(83px, 43px) rotate(3deg); }
.ui-sf-doc--bottom { transform: translate(78px, 68px) rotate(4deg); }
.ui-sf-doc--middle { transform: translate(73px, 56px) rotate(-2deg); }
.ui-sf-icon:hover .ui-sf-doc--top    { transform: translate(100px, 35px) rotate(6deg); }
.ui-sf-icon:hover .ui-sf-doc--bottom { transform: translate(93px, 75px) rotate(7deg); }
.ui-sf-icon:hover .ui-sf-doc--middle { transform: translate(95px, 54px) rotate(0deg); }

/* Pocket: hinged on its left edge, it swings its right edge towards you on hover */
.ui-sf-front {
  position: absolute;
  left: 0;
  top: 0;
  width: 86.3636%;
  height: 100%;
  -webkit-mask: ${T};
  mask: ${T};
  background:
    linear-gradient(180deg, rgba(0, 40, 75, 0) 76%, rgba(0, 40, 75, 0.26) 100%),
    linear-gradient(160deg, rgba(132, 214, 248, 0.45) 0%, rgba(69, 170, 220, 0.45) 100%);
  -webkit-backdrop-filter: blur(4.5cqw) saturate(1.1);
  backdrop-filter: blur(4.5cqw) saturate(1.1);
  transform-origin: 0 50%;
  transition: transform 0.6s var(--ui-sf-ease);
}
.ui-sf-front svg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
.ui-sf-icon:hover .ui-sf-front { transform: translateZ(3cqw) rotateY(-12deg); }

@media (prefers-reduced-motion: reduce) {
  .ui-sf-icon, .ui-sf-doc, .ui-sf-front { transition: none; }
}
`;k("s",Object.freeze(Object.defineProperty({__proto__:null,SideFolder:K},Symbol.toStringTag,{value:"Module"})));const R=[{n:1,x:30,y:68},{n:2,x:125,y:56},{n:3,x:220,y:44}];function J({className:t,label:o="Three overlapping browser windows full of placeholder content"}){const i="ui-to"+n.useId().replace(/[^a-zA-Z0-9_-]/g,"");return e.jsxs("div",{className:["ui-to",t].filter(Boolean).join(" "),role:"img","aria-label":o,children:[e.jsx("style",{href:"ui-tab-overload",precedence:"default",children:U}),e.jsxs("svg",{className:"ui-to-art",viewBox:"0 0 360 240","aria-hidden":"true",children:[e.jsxs("defs",{children:[e.jsxs("linearGradient",{id:`${i}-blob-h`,x1:"0%",y1:"0%",x2:"100%",y2:"0%",children:[e.jsx("stop",{offset:"0%",stopColor:"#FFB89E",stopOpacity:"0.3"}),e.jsx("stop",{offset:"50%",stopColor:"#C8A8E5",stopOpacity:"0.3"}),e.jsx("stop",{offset:"100%",stopColor:"#A8B5FF",stopOpacity:"0.3"})]}),e.jsxs("linearGradient",{id:`${i}-blob-v`,x1:"0%",y1:"100%",x2:"0%",y2:"0%",children:[e.jsx("stop",{offset:"0%",stopColor:"#FF6B5C",stopOpacity:"0.3"}),e.jsx("stop",{offset:"100%",stopColor:"#FFB89E",stopOpacity:"0.3"})]}),e.jsx("filter",{id:`${i}-blur`,x:"-200%",y:"-200%",width:"500%",height:"500%",children:e.jsx("feGaussianBlur",{stdDeviation:"12"})}),e.jsxs("linearGradient",{id:`${i}-stroke`,x1:"100%",y1:"0%",x2:"0%",y2:"100%",children:[e.jsx("stop",{offset:"0%",stopColor:"#B5C0FF"}),e.jsx("stop",{offset:"40%",stopColor:"#D5BBEF"}),e.jsx("stop",{offset:"75%",stopColor:"#FFC5AB"}),e.jsx("stop",{offset:"100%",stopColor:"#FFB5BC"})]})]}),R.map(({n:r,x:s,y:a})=>e.jsxs("g",{children:[e.jsxs("g",{className:`ui-to-blobs ui-to-blobs-${r}`,children:[e.jsx("ellipse",{cx:s+70,cy:a+8,rx:"90",ry:"14",fill:`url(#${i}-blob-h)`,filter:`url(#${i}-blur)`}),e.jsx("ellipse",{cx:s+8,cy:a+96,rx:"14",ry:"90",fill:`url(#${i}-blob-v)`,filter:`url(#${i}-blur)`})]}),e.jsxs("g",{className:`ui-to-tab ui-to-tab-${r}`,transform:`translate(${s} ${a})`,children:[e.jsx("rect",{className:"ui-to-frame",width:"380",height:"300",rx:"6",fill:"#F4F5F7",stroke:"#E4E7EC",strokeWidth:"0.7"}),e.jsx("circle",{className:"ui-to-dot",cx:"14",cy:"14",r:"3",fill:"#CCCCCC"}),e.jsx("circle",{className:"ui-to-dot",cx:"24",cy:"14",r:"3",fill:"#CCCCCC"}),e.jsx("circle",{className:"ui-to-dot",cx:"34",cy:"14",r:"3",fill:"#CCCCCC"}),e.jsx("rect",{className:"ui-to-page",x:"4",y:"24",width:"372",height:"272",rx:"5",fill:"#FFFFFF",stroke:"#E4E7EC",strokeWidth:"0.7"})]}),e.jsxs("g",{className:`ui-to-content ui-to-content-${r}`,transform:`translate(${s} ${a})`,children:[e.jsx("rect",{className:"ui-to-bar",x:"12",y:"36",width:"30",height:"30",rx:"4",fill:"#EFF1F4"}),e.jsx("rect",{className:"ui-to-bar",x:"52",y:"38",width:"100",height:"6",rx:"2",fill:"#EFF1F4"}),e.jsx("rect",{className:"ui-to-bar",x:"52",y:"46",width:"100",height:"6",rx:"2",fill:"#EFF1F4"}),e.jsx("rect",{className:"ui-to-bar",x:"52",y:"54",width:"35",height:"6",rx:"2",fill:"#EFF1F4"}),e.jsx("rect",{className:"ui-to-bar",x:"12",y:"72",width:"140",height:"6",rx:"2",fill:"#EFF1F4"}),e.jsx("rect",{className:"ui-to-bar",x:"12",y:"80",width:"140",height:"6",rx:"2",fill:"#EFF1F4"}),e.jsx("rect",{className:"ui-to-bar",x:"12",y:"88",width:"55",height:"6",rx:"2",fill:"#EFF1F4"})]})]},r)),R.map(({n:r,x:s,y:a})=>e.jsxs("g",{className:`ui-to-front ui-to-front-${r}`,children:[e.jsx("circle",{cx:s+14,cy:a+14,r:"3",fill:"#FF6B5C"}),e.jsx("circle",{cx:s+24,cy:a+14,r:"3",fill:"#FFB89E"}),e.jsx("circle",{cx:s+34,cy:a+14,r:"3",fill:"#A8B5FF"}),e.jsx("path",{d:`M ${s} 240 L ${s} ${a+6} A 6 6 0 0 1 ${s+6} ${a} L ${r===3?360:s+95} ${a}`,fill:"none",stroke:`url(#${i}-stroke)`,strokeWidth:"0.8"})]},r))]})]})}const U=`
.ui-to {
  position: relative;
  width: 100%;
  aspect-ratio: 3 / 2;
  overflow: hidden;
  /* Fade out towards the right and bottom edge */
  -webkit-mask-image:
    linear-gradient(to right, #000 70%, transparent 100%),
    linear-gradient(to bottom, #000 70%, transparent 100%);
  -webkit-mask-composite: source-in;
  mask-image:
    linear-gradient(to right, #000 70%, transparent 100%),
    linear-gradient(to bottom, #000 70%, transparent 100%);
  mask-composite: intersect;
}
.ui-to-art {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
}

/* Placeholder blocks shimmer softly */
.ui-to-bar { animation: ui-to-shimmer 2.4s ease-in-out infinite; }
@keyframes ui-to-shimmer {
  0%, 100% { fill: #EFF1F4; }
  50% { fill: #DDE1E5; }
}

/* The highlight follows the hovered window; the front window is active by default */
.ui-to-blobs,
.ui-to-front {
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.3s ease;
}
.ui-to-content {
  opacity: 0.2;
  pointer-events: none;
  transition: opacity 0.3s ease;
}
.ui-to-blobs-3,
.ui-to-front-3,
.ui-to-content-3 { opacity: 1; }

.ui-to-art:has(.ui-to-tab-1:hover) .ui-to-blobs-1,
.ui-to-art:has(.ui-to-tab-1:hover) .ui-to-front-1,
.ui-to-art:has(.ui-to-tab-1:hover) .ui-to-content-1,
.ui-to-art:has(.ui-to-tab-2:hover) .ui-to-blobs-2,
.ui-to-art:has(.ui-to-tab-2:hover) .ui-to-front-2,
.ui-to-art:has(.ui-to-tab-2:hover) .ui-to-content-2 { opacity: 1; }

.ui-to-art:has(.ui-to-tab-1:hover, .ui-to-tab-2:hover) .ui-to-blobs-3,
.ui-to-art:has(.ui-to-tab-1:hover, .ui-to-tab-2:hover) .ui-to-front-3 { opacity: 0; }
.ui-to-art:has(.ui-to-tab-1:hover, .ui-to-tab-2:hover) .ui-to-content-3 { opacity: 0.2; }

@media (prefers-reduced-motion: reduce) {
  .ui-to-bar { animation: none; }
  .ui-to-blobs, .ui-to-front, .ui-to-content { transition: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-to-frame { fill: #1b1b1d; stroke: rgba(255, 255, 255, 0.1); }
:where(.dark, [data-theme="dark"]) .ui-to-dot { fill: #3a3a3f; }
:where(.dark, [data-theme="dark"]) .ui-to-page { fill: #232326; stroke: rgba(255, 255, 255, 0.08); }
:where(.dark, [data-theme="dark"]) .ui-to-bar { fill: #2e2e32; }
@media (prefers-reduced-motion: no-preference) {
  :where(.dark, [data-theme="dark"]) .ui-to-bar { animation-name: ui-to-shimmer-dark; }
}
@keyframes ui-to-shimmer-dark {
  0%, 100% { fill: #2e2e32; }
  50% { fill: #3a3a3f; }
}
`;k("t",Object.freeze(Object.defineProperty({__proto__:null,TabOverload:J},Symbol.toStringTag,{value:"Module"})));function X({avatars:t,className:o,label:i}){const r="ui-ti"+n.useId().replace(/[^a-zA-Z0-9_-]/g,""),[s,a,u]=t,h=t.map((c,y)=>c.name??`Teammate ${y+1}`);return e.jsxs("div",{className:["ui-ti",o].filter(Boolean).join(" "),role:"img","aria-label":i??`${h[0]} and ${h[1]} are connected; ${h[2]} is dragged into the empty slot and joins the team`,children:[e.jsx("style",{href:"ui-team-invite",precedence:"default",children:ee}),e.jsxs("svg",{className:"ui-ti-lines",viewBox:"0 0 600 400","aria-hidden":"true",children:[e.jsx("defs",{children:e.jsxs("linearGradient",{id:`${r}-line`,x1:"0",y1:"0",x2:"1",y2:"0",children:[e.jsx("stop",{offset:"0%",className:"ui-ti-stop-a"}),e.jsx("stop",{offset:"100%",className:"ui-ti-stop-b"})]})}),e.jsx("path",{className:"ui-ti-line",d:"M162 159C214 159 222 105 258 105",stroke:`url(#${r}-line)`}),e.jsx("path",{className:"ui-ti-line ui-ti-line--dashed",d:"M162 159C214 165 214 245 248 245"}),e.jsx("path",{className:"ui-ti-line ui-ti-line--joined",d:"M162 159C214 165 214 245 248 245",pathLength:1,stroke:`url(#${r}-line)`}),e.jsxs("g",{className:"ui-ti-slot",children:[e.jsx("circle",{className:"ui-ti-line ui-ti-line--slot",cx:"290",cy:"245",r:"40"}),e.jsx("path",{className:"ui-ti-plus",d:"M290 234v22M279 245h22"})]})]}),e.jsx(z,{className:"ui-ti-node--a",avatar:s,online:!0}),e.jsx(z,{className:"ui-ti-node--b",avatar:a,online:!0}),e.jsxs("div",{className:"ui-ti-drag","aria-hidden":"true",children:[e.jsx(z,{className:"ui-ti-node--c",avatar:u,online:!0}),e.jsx("svg",{className:"ui-ti-cursor",viewBox:"-2.186 -0.256 18.514 22.277","aria-hidden":"true",children:e.jsx("path",{transform:"rotate(21.37)",d:"M13.92 4.07c1.69.66 3.03 1.18 3.94 1.68.46.25.87.53 1.16.86.31.35.51.79.48 1.29-.03.51-.27.92-.62 1.23-.33.3-.77.53-1.25.74-.96.4-2.36.78-4.12 1.26-.56.15-.98.27-1.26.37-.26.1-.38.18-.47.27-.09.09-.17.21-.27.47-.1.28-.22.7-.37 1.26-.48 1.76-.86 3.16-1.26 4.12-.2.49-.44.93-.74 1.25-.32.35-.72.6-1.23.62-.51.03-.94-.17-1.29-.48-.33-.29-.61-.7-.86-1.16-.5-.91-1.02-2.25-1.68-3.94L1.66 7.76C.96 5.99.41 4.59.16 3.51-.09 2.44-.12 1.39.63.63 1.39-.12 2.44-.09 3.51.16c1.08.25 2.48.8 4.25 1.5l6.16 2.41Z"})})]})]})}function z({avatar:t,online:o,className:i}){return e.jsxs("div",{className:`ui-ti-node ${i}`,"aria-hidden":"true",children:[e.jsx("span",{className:"ui-ti-face",children:e.jsx("img",{src:t.src,alt:"",draggable:!1})}),o&&e.jsx("span",{className:"ui-ti-dot"})]})}const ee=`
.ui-ti {
  /* 1 unit of the 600 × 400 layout grid */
  --u: calc(100cqw / 600);
  --ui-ti-bubble: #ffffff;
  --ui-ti-bubble-ring: rgba(10, 10, 10, 0.06);
  --ui-ti-face: #eef0f4;
  /* Same gray as the lines in Outreach Branches */
  --ui-ti-line-a: #e4e7ec;
  --ui-ti-line-b: #e4e7ec;
  --ui-ti-dash: #e4e7ec;
  --ui-ti-plus: #c4c4c4;
  --ui-ti-online: #34c46a;
  /* Ring around the status dot: mostly white with a hint of the green, fully opaque */
  --ui-ti-dot-ring: #e2f6e9;
  --ui-ti-dot-edge: rgba(52, 196, 106, 0.1);
  --ui-ti-cursor: #141b34;
  --ui-ti-shadow: 0 calc(10 * var(--u)) calc(24 * var(--u)) rgba(0, 0, 0, 0.07), 0 calc(2 * var(--u)) calc(5 * var(--u)) rgba(0, 0, 0, 0.05);
  --ui-ti-lift: 0 calc(18 * var(--u)) calc(34 * var(--u)) rgba(0, 0, 0, 0.12), 0 calc(3 * var(--u)) calc(8 * var(--u)) rgba(0, 0, 0, 0.06);
  --ui-ti-loop: 4.4s;
  --ui-ti-ease: cubic-bezier(0.7, 0, 0.25, 1);
  position: relative;
  width: 100%;
  aspect-ratio: 3 / 2;
  overflow: hidden;
  container-type: inline-size;
}
.ui-ti *, .ui-ti *::before, .ui-ti *::after { box-sizing: border-box; }

.ui-ti-lines { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.ui-ti-stop-a { stop-color: var(--ui-ti-line-a); }
.ui-ti-stop-b { stop-color: var(--ui-ti-line-b); }
.ui-ti-line { fill: none; stroke-width: 2.4; stroke-linecap: round; }
.ui-ti-line--dashed {
  stroke: var(--ui-ti-dash);
  stroke-dasharray: 6 7.23;
  animation: ui-ti-dashed var(--ui-ti-loop) linear infinite;
}
.ui-ti-line--slot {
  stroke: var(--ui-ti-dash);
  stroke-dasharray: 6 7.23;
}
.ui-ti-line--joined {
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  animation: ui-ti-joined var(--ui-ti-loop) linear infinite;
}

/* ---------- Nodes ---------- */

.ui-ti-node {
  position: absolute;
  width: calc(84 * var(--u));
  height: calc(84 * var(--u));
  margin: calc(-42 * var(--u)) 0 0 calc(-42 * var(--u));
  padding: calc(5 * var(--u));
  border-radius: 50%;
  background: var(--ui-ti-bubble);
  box-shadow: inset 0 0 0 calc(1 * var(--u)) var(--ui-ti-bubble-ring), var(--ui-ti-shadow);
}
.ui-ti-node--a { left: calc(120 * var(--u)); top: calc(159 * var(--u)); }
.ui-ti-node--b { left: calc(300 * var(--u)); top: calc(105 * var(--u)); }
.ui-ti-face {
  display: block;
  width: 100%;
  height: 100%;
  overflow: hidden;
  border-radius: 50%;
  background: var(--ui-ti-face);
}
.ui-ti-face img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  user-select: none;
}
/* Status: a bright green dot in a thick, pale green ring with a faint 10% halo outside */
.ui-ti-dot {
  position: absolute;
  right: calc(1 * var(--u));
  bottom: calc(3 * var(--u));
  width: calc(24 * var(--u));
  height: calc(24 * var(--u));
  border: calc(7 * var(--u)) solid var(--ui-ti-dot-ring);
  border-radius: 50%;
  background: var(--ui-ti-online);
  box-shadow: 0 0 0 calc(2 * var(--u)) var(--ui-ti-dot-edge);
}

/* ---------- Empty slot ---------- */

.ui-ti-slot {
  transform-box: fill-box;
  transform-origin: center;
  animation: ui-ti-slot var(--ui-ti-loop) linear infinite;
}
.ui-ti-plus { fill: none; stroke: var(--ui-ti-plus); stroke-width: 1.8; stroke-linecap: round; }

/* ---------- The invite being dragged in ---------- */

/* Starts on the right and is carried to the slot (290, 245) */
.ui-ti-drag {
  position: absolute;
  left: calc(456 * var(--u));
  top: calc(281 * var(--u));
  animation: ui-ti-drag var(--ui-ti-loop) infinite;
}
.ui-ti-node--c {
  left: 0;
  top: 0;
  animation: ui-ti-lift var(--ui-ti-loop) infinite;
}
.ui-ti-node--c .ui-ti-dot { animation: ui-ti-online var(--ui-ti-loop) infinite; }
/* The pointer rests on the photo: its tip at (+16, +14) from the avatar's centre (the tip is 11.8% / 1.15% into the image) */
.ui-ti-cursor {
  position: absolute;
  left: calc(11.28 * var(--u));
  top: calc(13.45 * var(--u));
  width: calc(40 * var(--u));
  height: calc(48.13 * var(--u));
  overflow: visible;
  transform-origin: calc(4.72 * var(--u)) calc(0.55 * var(--u));
  filter: drop-shadow(0 calc(3 * var(--u)) calc(7 * var(--u)) rgba(0, 0, 0, 0.16));
  animation: ui-ti-cursor var(--ui-ti-loop) infinite;
}
.ui-ti-cursor path {
  fill: var(--ui-ti-cursor);
  stroke: #fff;
  stroke-width: 1.7;
  stroke-linejoin: round;
  paint-order: stroke;
}

/*
 * One loop:
 *   (4.4 s)
 *   0–12%   rest on the right          12–16% pick up (lift)
 *   16–42%  carried to the slot        42–48% drop, settle
 *   48–54%  line draws solid, dot pops 54–62% cursor lets go and drifts off
 *   62–88%  hold the finished team     88–100% fade back to the start
 */
@keyframes ui-ti-drag {
  0%, 16% { transform: translate(0, 0); opacity: 1; animation-timing-function: var(--ui-ti-ease); }
  42%, 88% { transform: translate(calc(-166 * var(--u)), calc(-36 * var(--u))); opacity: 1; }
  94% { transform: translate(calc(-166 * var(--u)), calc(-36 * var(--u))); opacity: 0; }
  95% { transform: translate(0, 0); opacity: 0; }
  100% { transform: translate(0, 0); opacity: 1; }
}
@keyframes ui-ti-lift {
  0%, 12% { transform: scale(1); box-shadow: inset 0 0 0 calc(1 * var(--u)) var(--ui-ti-bubble-ring), var(--ui-ti-shadow); animation-timing-function: var(--ui-ti-ease); }
  16%, 40% { transform: scale(1.07); box-shadow: inset 0 0 0 calc(1 * var(--u)) var(--ui-ti-bubble-ring), var(--ui-ti-lift); animation-timing-function: var(--ui-ti-ease); }
  46%, 100% { transform: scale(1); box-shadow: inset 0 0 0 calc(1 * var(--u)) var(--ui-ti-bubble-ring), var(--ui-ti-shadow); }
}
@keyframes ui-ti-online {
  0%, 48% { transform: scale(0); }
  52% { transform: scale(1.25); }
  56%, 100% { transform: scale(1); }
}
@keyframes ui-ti-cursor {
  0%, 11% { transform: translate(0, 0) scale(1); opacity: 1; animation-timing-function: cubic-bezier(0.22, 1, 0.36, 1); }
  14%, 42% { transform: translate(0, 0) scale(0.86); opacity: 1; animation-timing-function: cubic-bezier(0.22, 1, 0.36, 1); }
  47% { transform: translate(0, 0) scale(1); opacity: 1; animation-timing-function: var(--ui-ti-ease); }
  62%, 88% { transform: translate(calc(70 * var(--u)), calc(44 * var(--u))) scale(1); opacity: 0; }
  95% { transform: translate(calc(20 * var(--u)), calc(14 * var(--u))) scale(1); opacity: 0; }
  100% { transform: translate(0, 0) scale(1); opacity: 1; }
}
@keyframes ui-ti-slot {
  0%, 30% { opacity: 1; transform: scale(1); animation-timing-function: var(--ui-ti-ease); }
  42%, 90% { opacity: 0; transform: scale(1.12); }
  100% { opacity: 1; transform: scale(1); }
}
@keyframes ui-ti-dashed {
  0%, 46% { opacity: 1; }
  50%, 92% { opacity: 0; }
  100% { opacity: 1; }
}
@keyframes ui-ti-joined {
  0%, 44% { stroke-dashoffset: 1; opacity: 1; }
  54%, 88% { stroke-dashoffset: 0; opacity: 1; }
  94%, 100% { stroke-dashoffset: 0; opacity: 0; }
}

/* Reduced motion: a still frame of the waiting state */
@media (prefers-reduced-motion: reduce) {
  .ui-ti-drag, .ui-ti-node--c, .ui-ti-node--c .ui-ti-dot, .ui-ti-cursor, .ui-ti-slot,
  .ui-ti-line--dashed, .ui-ti-line--joined { animation: none; }
  .ui-ti-node--c .ui-ti-dot { transform: scale(0); }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-ti {
  --ui-ti-bubble: #232326;
  --ui-ti-bubble-ring: rgba(255, 255, 255, 0.08);
  --ui-ti-face: #2e2e33;
  --ui-ti-line-a: rgba(255, 255, 255, 0.14);
  --ui-ti-line-b: rgba(255, 255, 255, 0.14);
  --ui-ti-dash: rgba(255, 255, 255, 0.14);
  --ui-ti-plus: #5c5c61;
  --ui-ti-online: #3fd17a;
  --ui-ti-dot-ring: #24392c;
  --ui-ti-dot-edge: rgba(63, 209, 122, 0.12);
  --ui-ti-shadow: 0 calc(10 * var(--u)) calc(24 * var(--u)) rgba(0, 0, 0, 0.4), 0 calc(2 * var(--u)) calc(5 * var(--u)) rgba(0, 0, 0, 0.3);
  --ui-ti-lift: 0 calc(18 * var(--u)) calc(34 * var(--u)) rgba(0, 0, 0, 0.5), 0 calc(3 * var(--u)) calc(8 * var(--u)) rgba(0, 0, 0, 0.3);
}
`;k("b",Object.freeze(Object.defineProperty({__proto__:null,TeamInvite:X},Symbol.toStringTag,{value:"Module"})));const I={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0],diagonal:[-1,1]};function te({children:t,size:o=48,color:i,speed:r=3,direction:s="diagonal",reveal:a=!0,fade:u=70,className:h}){const c=n.useRef(null),[y,d]=n.useState(!a);n.useEffect(()=>{if(!a)return d(!0);const g=c.current;if(!g||typeof IntersectionObserver>"u"||window.matchMedia("(prefers-reduced-motion: reduce)").matches){d(!0);return}const b=new IntersectionObserver(w=>{w.some(S=>S.isIntersecting)&&(d(!0),b.disconnect())},{threshold:.2});return b.observe(g),()=>b.disconnect()},[a]);const[x,_]=I[s]??I.diagonal,m={"--ui-gb-size":`${o}px`,"--ui-gb-dx":`${x*o}px`,"--ui-gb-dy":`${_*o}px`,"--ui-gb-speed":`${Math.max(r,0)}s`,"--ui-gb-fade":`${u}%`,...i?{"--ui-gb-line":i}:{}};return e.jsxs("div",{ref:c,className:["ui-gb",h].filter(Boolean).join(" "),style:m,"data-reveal":a?"":void 0,"data-shown":y?"":void 0,"data-static":r>0?void 0:"",children:[e.jsx("style",{href:"ui-grid-background",precedence:"default",children:ie}),e.jsx("div",{className:"ui-gb-grid","aria-hidden":"true",children:e.jsx("div",{className:"ui-gb-reveal",children:e.jsx("div",{className:"ui-gb-lines"})})}),e.jsx("div",{className:"ui-gb-content",children:t})]})}const ie=`
@property --ui-gb-r {
  syntax: "<percentage>";
  inherits: false;
  initial-value: 0%;
}

.ui-gb {
  --ui-gb-color: rgba(0, 0, 0, 0.07);
  --ui-gb-ease: cubic-bezier(0.22, 1, 0.36, 1);
  position: relative;
  isolation: isolate;
  overflow: hidden;
}

/* Edge fade: a still radial mask, so the drifting lines dissolve towards the sides */
.ui-gb-grid {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  -webkit-mask-image: radial-gradient(ellipse at center, #000 20%, transparent var(--ui-gb-fade));
  mask-image: radial-gradient(ellipse at center, #000 20%, transparent var(--ui-gb-fade));
}

/* Reveal: a circle from the center grows until it reaches the corners */
.ui-gb-reveal {
  position: absolute;
  inset: 0;
  overflow: hidden;
}
.ui-gb[data-reveal] .ui-gb-reveal {
  --ui-gb-r: 0%;
  -webkit-mask-image: radial-gradient(circle farthest-corner at center, #000 var(--ui-gb-r), transparent calc(var(--ui-gb-r) + 12%));
  mask-image: radial-gradient(circle farthest-corner at center, #000 var(--ui-gb-r), transparent calc(var(--ui-gb-r) + 12%));
}
.ui-gb[data-reveal][data-shown] .ui-gb-reveal {
  animation: ui-gb-reveal 1.6s var(--ui-gb-ease) forwards;
}

/* The lines: one cell larger on every side, so a shift by one cell loops seamlessly */
.ui-gb-lines {
  position: absolute;
  inset: calc(var(--ui-gb-size) * -1);
  background-image:
    linear-gradient(to right, var(--ui-gb-line, var(--ui-gb-color)) 1px, transparent 1px),
    linear-gradient(to bottom, var(--ui-gb-line, var(--ui-gb-color)) 1px, transparent 1px);
  background-size: var(--ui-gb-size) var(--ui-gb-size);
  animation: ui-gb-drift var(--ui-gb-speed) linear infinite;
}
.ui-gb[data-static] .ui-gb-lines {
  animation: none;
}

.ui-gb-content {
  position: relative;
  z-index: 1;
  height: 100%;
}

@keyframes ui-gb-drift {
  from { transform: translate3d(0, 0, 0); }
  to { transform: translate3d(var(--ui-gb-dx), var(--ui-gb-dy), 0); }
}
@keyframes ui-gb-reveal {
  from { --ui-gb-r: 0%; }
  to { --ui-gb-r: 100%; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-gb-lines { animation: none; }
  .ui-gb[data-reveal] .ui-gb-reveal { -webkit-mask-image: none; mask-image: none; animation: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-gb {
  --ui-gb-color: rgba(255, 255, 255, 0.07);
}
`;k("g",Object.freeze(Object.defineProperty({__proto__:null,GridBackground:te},Symbol.toStringTag,{value:"Module"})));function re(t){const o=Array.from(t),i=[];let r=0,s=0;for(let a=o.length-1;a>=0;a--){const u=o[a];u>="0"&&u<="9"?i.unshift({key:`d${r++}`,digit:u.charCodeAt(0)-48}):i.unshift({key:`s${s++}`,char:u})}return i}const A=t=>(t%10+10)%10,ae=t=>1-Math.pow(1-t,4),q=(t,o)=>{t.style.transform=`translateY(${-A(o)/11*100}%)`};function oe({value:t,format:o,locale:i,duration:r=900,delay:s=0,className:a}){const u=JSON.stringify(o??{}),h=n.useMemo(()=>Number.isFinite(t)?new Intl.NumberFormat(i,o).format(t):"–",[t,i,u]),c=n.useMemo(()=>re(h),[h]),y=n.useRef(null),d=n.useRef(new Map),x=n.useRef(new Map),_=n.useRef(0),m=n.useRef(!0),g=n.useRef(!1),b=n.useRef(new Set),w=n.useRef(new Set),[S,L]=n.useState(!1),M=new Set(c.filter(l=>"digit"in l).map(l=>l.key));for(const l of M)g.current&&!w.current.has(l)&&b.current.add(l);for(const l of b.current)M.has(l)||b.current.delete(l);return w.current=M,n.useEffect(()=>{g.current=!0;const l=y.current;if(!l||typeof IntersectionObserver>"u"){L(!0);return}let v=0;const j=new IntersectionObserver(([$])=>{$.isIntersecting&&(j.disconnect(),v=window.setTimeout(()=>L(!0),s))},{threshold:.3});return j.observe(l),()=>{j.disconnect(),clearTimeout(v)}},[]),n.useEffect(()=>{if(!S)return;t!==_.current&&(m.current=t>_.current),_.current=t;const l=window.matchMedia("(prefers-reduced-motion: reduce)").matches,v=new Set;for(const p of c){if(!("digit"in p))continue;v.add(p.key);const f=d.current.get(p.key)??{pos:0,from:0,to:0},F=m.current?A(p.digit-f.pos):-A(f.pos-p.digit);f.from=f.pos,f.to=f.pos+F,l&&(f.pos=f.from=f.to),d.current.set(p.key,f)}for(const p of d.current.keys())v.has(p)||d.current.delete(p);const j=()=>{for(const[p,f]of d.current){const F=x.current.get(p);F&&q(F,f.pos)}};if(l)return j();let $=0;const he=performance.now(),G=p=>{const f=Math.min(1,(p-he)/r),F=ae(f);for(const B of d.current.values())B.pos=B.from+(B.to-B.from)*F;j(),f<1&&($=requestAnimationFrame(G))};return $=requestAnimationFrame(G),()=>cancelAnimationFrame($)},[c,S,t,r]),e.jsxs(e.Fragment,{children:[e.jsx("style",{href:"ui-number-ticker",precedence:"default",children:se}),e.jsxs("span",{ref:y,className:["ui-nt",a].filter(Boolean).join(" "),"aria-live":"polite",children:[e.jsx("span",{className:"ui-nt__sr",children:h}),e.jsx("span",{className:"ui-nt__track","aria-hidden":"true",children:c.map(l=>"digit"in l?e.jsx("span",{className:"ui-nt__col","data-enter":b.current.has(l.key)||void 0,children:e.jsx("span",{className:"ui-nt__stack",ref:v=>{if(v)return x.current.set(l.key,v),q(v,d.current.get(l.key)?.pos??0),()=>{x.current.get(l.key)===v&&x.current.delete(l.key)}},children:[0,1,2,3,4,5,6,7,8,9,0].map((v,j)=>e.jsx("span",{className:"ui-nt__cell",children:v},j))})},l.key):e.jsx("span",{className:"ui-nt__static",children:l.char},l.key))})]})]})}const se=`
.ui-nt {
  --ui-nt-lh: 1.15em;
  --ui-nt-ease: cubic-bezier(0.22, 1, 0.36, 1);
  position: relative;
  display: inline-flex;
  line-height: var(--ui-nt-lh);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.ui-nt__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
}
.ui-nt__track {
  display: inline-flex;
  align-items: flex-start;
  height: var(--ui-nt-lh);
  line-height: var(--ui-nt-lh);
}
.ui-nt__col {
  display: inline-block;
  height: var(--ui-nt-lh);
  overflow: hidden;
  /* Soft top and bottom edges while digits pass through */
  -webkit-mask-image: linear-gradient(transparent, #000 14%, #000 86%, transparent);
  mask-image: linear-gradient(transparent, #000 14%, #000 86%, transparent);
}
.ui-nt__col[data-enter] { animation: ui-nt-in 450ms var(--ui-nt-ease) both; }
.ui-nt__stack {
  display: flex;
  flex-direction: column;
  will-change: transform;
}
.ui-nt__cell,
.ui-nt__static {
  display: block;
  height: var(--ui-nt-lh);
  text-align: center;
}
.ui-nt__static { white-space: pre; }

@keyframes ui-nt-in {
  from { opacity: 0; transform: translateY(-35%); }
}
@media (prefers-reduced-motion: reduce) {
  .ui-nt__col[data-enter] { animation: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html>.
   The ticker inherits its color, so nothing needs to change here. */
:where(.dark, [data-theme="dark"]) .ui-nt {
  --ui-nt-lh: 1.15em;
}
`;k("n",Object.freeze(Object.defineProperty({__proto__:null,NumberTicker:oe},Symbol.toStringTag,{value:"Module"})));const C=t=>typeof t=="number"?`${t}px`:t,P=()=>e.jsx("style",{href:"ui-shimmer-loader",precedence:"default",children:ce});function ne({width:t,height:o,radius:i,circle:r,className:s,style:a}){const u=C(t);return e.jsxs(e.Fragment,{children:[e.jsx(P,{}),e.jsx("span",{className:["ui-shm",s].filter(Boolean).join(" "),"aria-hidden":"true",style:{flexShrink:r||typeof t=="number"?0:void 0,width:u,height:r?u??C(o):C(o),borderRadius:r?"50%":C(i),...a}})]})}function le({children:t,duration:o=2,className:i}){return e.jsxs(e.Fragment,{children:[e.jsx(P,{}),e.jsx("span",{className:["ui-shm-text",i].filter(Boolean).join(" "),style:{"--ui-shm-text-dur":`${o}s`},children:t})]})}const ce=`
.ui-shm,
.ui-shm-text {
  --ui-shm-base: #ececec;
  --ui-shm-glow: rgba(255, 255, 255, 0.9);
  --ui-shm-text: #a3a3a3;
  --ui-shm-text-glow: #ffffff;
  --ui-shm-dur: 2.2s;
}

/* Skeleton: one fixed gradient for the whole viewport, so all blocks sweep together */
.ui-shm {
  display: block;
  /* Fixed sizes keep their size in a row; a % width shrinks to the room that's left */
  flex: 0 1 auto;
  min-width: 0;
  width: 100%;
  height: 12px;
  max-width: 100%;
  border-radius: 6px;
  background-color: var(--ui-shm-base);
  background-image: linear-gradient(
    100deg,
    transparent 0%,
    transparent 30%,
    var(--ui-shm-glow) 50%,
    transparent 70%,
    transparent 100%
  );
  background-size: 150vw 100%;
  background-repeat: repeat-x;
  background-attachment: fixed;
  animation: ui-shm-sweep var(--ui-shm-dur) linear infinite;
}
@keyframes ui-shm-sweep {
  from { background-position: -50vw 0; }
  to { background-position: 100vw 0; }
}

/* Text: a highlight band runs through the letters */
.ui-shm-text {
  display: inline-block;
  color: var(--ui-shm-text);
  background-image: linear-gradient(
    90deg,
    var(--ui-shm-text) 0%,
    var(--ui-shm-text) 40%,
    var(--ui-shm-text-glow) 50%,
    var(--ui-shm-text) 60%,
    var(--ui-shm-text) 100%
  );
  background-size: 300% 100%;
  background-position: 100% 0;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: ui-shm-text var(--ui-shm-text-dur, 2s) linear infinite;
}
@keyframes ui-shm-text {
  from { background-position: 100% 0; }
  to { background-position: 0% 0; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-shm { animation: none; background-image: none; }
  .ui-shm-text { animation: none; background-image: none; -webkit-text-fill-color: currentColor; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-shm,
:where(.dark, [data-theme="dark"]) .ui-shm-text {
  --ui-shm-base: #2f2f33;
  --ui-shm-glow: rgba(255, 255, 255, 0.08);
  --ui-shm-text: #6e6e73;
  --ui-shm-text-glow: #f5f5f5;
}
`;k("c",Object.freeze(Object.defineProperty({__proto__:null,ShimmerText:le,Skeleton:ne},Symbol.toStringTag,{value:"Module"})));const D=typeof Intl<"u"&&"Segmenter"in Intl?new Intl.Segmenter(void 0,{granularity:"grapheme"}):null,ue=t=>D?Array.from(D.segment(t),o=>o.segment):Array.from(t);function de({text:t,by:o="word",stagger:i=40,delay:r=0,duration:s=700,as:a="p",once:u=!0,className:h}){const c=n.useRef(null),[y,d]=n.useState(!1);n.useEffect(()=>{const m=c.current;if(!m||typeof IntersectionObserver>"u")return d(!0);const g=new IntersectionObserver(b=>{for(const w of b)w.isIntersecting?(d(!0),u&&g.disconnect()):u||d(!1)},{threshold:0});return g.observe(m),()=>g.disconnect()},[u]);let x=0;const _=t.split(/(\s+)/).map((m,g)=>m===""?null:/^\s+$/.test(m)?m:o==="word"?e.jsx("span",{className:"ui-trv__p",style:{"--ui-trv-i":x++},children:m},g):e.jsx("span",{className:"ui-trv__w",children:ue(m).map((b,w)=>e.jsx("span",{className:"ui-trv__p",style:{"--ui-trv-i":x++},children:b},w))},g));return e.jsxs(a,{ref:c,className:["ui-trv",h].filter(Boolean).join(" "),"data-shown":y?"":void 0,style:{"--ui-trv-stagger":`${i}ms`,"--ui-trv-delay":`${r}ms`,"--ui-trv-duration":`${s}ms`},children:[e.jsx("style",{href:"ui-text-reveal",precedence:"default",children:fe}),e.jsx("span",{className:"ui-trv__sr",children:t}),e.jsx("span",{"aria-hidden":"true",children:_})]})}const fe=`
.ui-trv {
  --ui-trv-blur: 8px;
  --ui-trv-rise: 0.35em;
  --ui-trv-ease: cubic-bezier(0.2, 0.7, 0.2, 1);
}
.ui-trv__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
}
.ui-trv__w {
  display: inline-block;
  max-width: 100%;
  white-space: nowrap;
}
/* A word longer than the line breaks inside instead of running past it */
.ui-trv__p, .ui-trv__w { overflow-wrap: anywhere; }
.ui-trv__w:has(> .ui-trv__p) { white-space: normal; }
.ui-trv__p {
  display: inline-block;
  opacity: 0;
  filter: blur(var(--ui-trv-blur));
  transform: translateY(var(--ui-trv-rise));
  will-change: opacity, filter, transform;
}
.ui-trv[data-shown] .ui-trv__p {
  animation: ui-trv-in var(--ui-trv-duration) var(--ui-trv-ease) both;
  animation-delay: calc(var(--ui-trv-delay) + var(--ui-trv-i) * var(--ui-trv-stagger));
}
@keyframes ui-trv-in {
  from {
    opacity: 0;
    filter: blur(var(--ui-trv-blur));
    transform: translateY(var(--ui-trv-rise));
  }
  to {
    opacity: 1;
    filter: blur(0);
    transform: none;
  }
}

/* Reduced motion: the text is simply there */
@media (prefers-reduced-motion: reduce) {
  .ui-trv .ui-trv__p,
  .ui-trv[data-shown] .ui-trv__p {
    opacity: 1;
    filter: none;
    transform: none;
    animation: none;
  }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html>.
   The text takes its color from the parent, so only the blur softens a touch on dark backgrounds */
:where(.dark, [data-theme="dark"]) .ui-trv {
  --ui-trv-blur: 6px;
}
`;k("d",Object.freeze(Object.defineProperty({__proto__:null,TextReveal:de},Symbol.toStringTag,{value:"Module"})))})}}));
